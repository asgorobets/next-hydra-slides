import { createServer } from "node:http";
import { createServer as createProbeServer } from "node:net";
import { env } from "node:process";
import { NodeHttpServer, NodeRuntime } from "@effect/platform-node";
import * as Sentry from "@sentry/effect/server";
import { Context, Effect, Layer, Ref, Schema } from "effect";
import * as Logger from "effect/Logger";
import * as Tracer from "effect/Tracer";
import {
	HttpEffect,
	HttpRouter,
	HttpServerResponse,
} from "effect/unstable/http";
import {
	HttpApi,
	HttpApiBuilder,
	HttpApiEndpoint,
	HttpApiGroup,
	HttpApiMiddleware,
	HttpApiScalar,
	HttpApiSchema,
	OpenApi,
} from "effect/unstable/httpapi";

const CartId = Schema.String.check(
	Schema.isPattern(/^cart_[a-z0-9-]+$/, {
		message: "CartId must look like cart_abc123",
	}),
).pipe(
	Schema.annotate({
		description: "Opaque cart identifier stored in an HttpOnly cookie",
		examples: ["cart_demo-1"],
	}),
	Schema.brand("CartId"),
);
type CartId = typeof CartId.Type;

const Sku = Schema.String.check(
	Schema.isPattern(/^sku_[a-z0-9-]+$/, {
		message: "Sku must look like sku_abc123",
	}),
).pipe(
	Schema.annotate({
		description: "Catalog SKU accepted by the commerce system",
		examples: ["sku_coffee-mug"],
	}),
	Schema.brand("Sku"),
);
type Sku = typeof Sku.Type;

const Quantity = Schema.Int.check(
	Schema.isBetween(
		{ minimum: 1, maximum: 20 },
		{
			message: "Quantity must be an integer from 1 to 20",
		},
	),
).pipe(
	Schema.annotate({
		description: "Number of units to add to the cart",
		examples: [2],
	}),
	Schema.brand("Quantity"),
);
type Quantity = typeof Quantity.Type;

const SlowQuerySku = Sku.make("sku_slow-query");
const NetworkSku = Sku.make("sku_network");
const SoldOutSku = Sku.make("sku_sold-out");
const isSpotlightEnabled = env.SENTRY_SPOTLIGHT === "1";
const defaultHost = env.HOST ?? "127.0.0.1";
const defaultPort = 3000;

const isAddressInUse = (error: unknown) =>
	typeof error === "object" &&
	error !== null &&
	"code" in error &&
	(error as { readonly code?: unknown }).code === "EADDRINUSE";

const isPortAvailable = (host: string, port: number) =>
	new Promise<boolean>((resolve, reject) => {
		const server = createProbeServer();

		server.once("error", (error) => {
			if (isAddressInUse(error)) {
				resolve(false);
				return;
			}

			reject(error);
		});

		server.once("listening", () => {
			server.close((error) => {
				if (error) {
					reject(error);
					return;
				}

				resolve(true);
			});
		});

		server.listen({ host, port });
	});

const findAvailablePort = async (host: string, startPort: number) => {
	for (let port = startPort; port <= 65_535; port += 1) {
		if (await isPortAvailable(host, port)) {
			return port;
		}
	}

	throw new Error(`No available port found starting from ${startPort}`);
};

const parsePort = (value: string) => {
	const port = Number(value);

	if (!Number.isInteger(port) || port < 1 || port > 65_535) {
		throw new Error(`PORT must be an integer from 1 to 65535, received ${value}`);
	}

	return port;
};

const selectedPort =
	env.PORT === undefined
		? await findAvailablePort(defaultHost, defaultPort)
		: parsePort(env.PORT);

if (env.PORT === undefined && selectedPort !== defaultPort) {
	console.log(`Port ${defaultPort} is busy; using ${selectedPort}.`);
}

console.log(`Cart demo docs: http://${defaultHost}:${selectedPort}/docs`);

const SentryLive = isSpotlightEnabled
	? Layer.mergeAll(
			Sentry.effectLayer({
				dsn: "https://spotlight@local/0",
				enableLogs: true,
				tracesSampleRate: 1.0,
			}),
			Layer.succeed(Tracer.Tracer, Sentry.SentryEffectTracer),
			Logger.layer([
				Logger.defaultLogger,
				Logger.tracerLogger,
				Sentry.SentryEffectLogger,
			]),
		)
	: Layer.empty;

class AddToCartPayload extends Schema.Class<AddToCartPayload>(
	"AddToCartPayload",
)({
	sku: Sku,
	quantity: Quantity,
}) {}

class CartLine extends Schema.Class<CartLine>("CartLine")({
	sku: Sku,
	quantity: Quantity,
}) {}

class CartView extends Schema.Class<CartView>("CartView")({
	id: CartId,
	items: Schema.Array(CartLine),
	itemCount: Schema.Int,
}) {}

class InvalidCartCookie extends Schema.TaggedErrorClass<InvalidCartCookie>()(
	"InvalidCartCookie",
	{
		cookie: Schema.String,
		reason: Schema.String,
	},
	{ httpApiStatus: 400 },
) {}

class InvalidRequest extends Schema.TaggedErrorClass<InvalidRequest>()(
	"InvalidRequest",
	{
		message: Schema.String,
	},
) {}

class SchemaErrorHandler extends HttpApiMiddleware.Service<SchemaErrorHandler>()(
	"demo/SchemaErrorHandler",
	{
		error: InvalidRequest.pipe(HttpApiSchema.status(422)),
	},
) {}

class ProductUnavailable extends Schema.TaggedErrorClass<ProductUnavailable>()(
	"ProductUnavailable",
	{
		sku: Sku,
		requested: Quantity,
		available: Schema.Int,
	},
	{ httpApiStatus: 409 },
) {}

class CommerceUnavailable extends Schema.TaggedErrorClass<CommerceUnavailable>()(
	"CommerceUnavailable",
	{
		operation: Schema.Union([
			Schema.Literal("createCart"),
			Schema.Literal("addLineItem"),
		]),
		reason: Schema.String,
	},
	{ httpApiStatus: 503 },
) {}

const selectAvailableQuantity = (sku: Sku) =>
	Effect.gen(function* () {
		const delayMillis = sku === SlowQuerySku ? 1_200 : 35;

		yield* Effect.annotateCurrentSpan({
			"db.system.name": "postgresql",
			"db.namespace": "commerce",
			"db.query.text": "select available from inventory where sku = $1",
			"commerce.sku": sku,
			"demo.delay_ms": delayMillis,
		});

		if (sku === SlowQuerySku) {
			yield* Effect.logWarning("simulating slow inventory query", {
				sku,
				delayMillis,
			});
		}

		yield* Effect.sleep(`${delayMillis} millis`);

		return sku === SoldOutSku ? 0 : 100;
	}).pipe(
		Effect.withSpan("sql.inventory.select_available_quantity", {
			attributes: {
				"db.operation.name": "select",
				"db.collection.name": "inventory",
			},
		}),
	);

const persistCart = (cart: CartView) =>
	Effect.sleep("25 millis").pipe(
		Effect.asVoid,
		Effect.withSpan("cart.persist"),
		Effect.annotateSpans({
			"commerce.cart_id": cart.id,
			"commerce.item_count": cart.itemCount,
		}),
	);

class CartService extends Context.Service<
	CartService,
	{
		readonly addToCart: (
			cartId: CartId | undefined,
			input: AddToCartPayload,
		) => Effect.Effect<CartView, ProductUnavailable | CommerceUnavailable>;
	}
>()("demo/CartService") {
	static readonly layer = Layer.effect(
		CartService,
		Effect.gen(function* () {
			const carts = new Map<CartId, CartView>();
			const nextCartId = yield* Ref.make(1);

			const addToCart = Effect.fn("CartService.addToCart")(function* (
				cartId: CartId | undefined,
				input: AddToCartPayload,
			) {
				yield* Effect.annotateCurrentSpan({
					"commerce.cart_id": cartId ?? "new",
					"commerce.sku": input.sku,
					"commerce.quantity": input.quantity,
				});

				if (input.sku === NetworkSku) {
					return yield* new CommerceUnavailable({
						operation: "addLineItem",
						reason: "Simulated commerce gateway timeout",
					});
				}

				const available = yield* selectAvailableQuantity(input.sku);

				if (available < input.quantity) {
					return yield* new ProductUnavailable({
						sku: input.sku,
						requested: input.quantity,
						available,
					});
				}

				const id =
					cartId ??
					CartId.make(
						`cart_demo-${yield* Ref.getAndUpdate(nextCartId, (n) => n + 1)}`,
					);
				const existing = carts.get(id);
				const currentItems = existing?.items ?? [];
				const items = [
					...currentItems,
					new CartLine({
						sku: input.sku,
						quantity: input.quantity,
					}),
				];
				const cart = new CartView({
					id,
					items,
					itemCount: items.reduce((total, item) => total + item.quantity, 0),
				});

				carts.set(id, cart);
				yield* persistCart(cart);
				return cart;
			});

			return CartService.of({ addToCart });
		}),
	);
}

const decodeCartCookie = (cookie: string | undefined) =>
	cookie === undefined
		? Effect.succeed(undefined)
		: Schema.decodeUnknownEffect(CartId)(cookie).pipe(
				Effect.mapError(
					(error) =>
						new InvalidCartCookie({
							cookie,
							reason: error.message,
						}),
				),
			);

const SchemaErrorHandlerLive = HttpApiMiddleware.layerSchemaErrorTransform(
	SchemaErrorHandler,
	(schemaError) =>
		Effect.fail(
			new InvalidRequest({
				message: `${schemaError.kind}: ${schemaError.cause.message}`,
			}),
		),
);

const CartApi = HttpApi.make("cart-demo")
	.add(
		HttpApiGroup.make("cart")
			.add(
				HttpApiEndpoint.post("addToCart", "/items", {
					payload: AddToCartPayload,
					success: CartView,
					error: [InvalidCartCookie, ProductUnavailable, CommerceUnavailable],
				})
					.middleware(SchemaErrorHandler)
					.annotate(OpenApi.Summary, "Add an item to the current cart"),
			)
			.prefix("/cart")
			.annotate(OpenApi.Description, "Shopping cart endpoints"),
	)
	.annotateMerge(
		OpenApi.annotations({
			title: "Effect Cart Boundary Demo",
			version: "0.1.0",
			description:
				"JSON and cookies are decoded into branded domain types before the cart service runs.",
		}),
	);

const CartApiLive = HttpApiBuilder.group(
	CartApi,
	"cart",
	Effect.fn(function* (handlers) {
		const cartService = yield* CartService;

		return handlers.handle(
			"addToCart",
			Effect.fn(function* (ctx) {
				return yield* Effect.gen(function* () {
					yield* Effect.annotateCurrentSpan({
						"http.request.method": "POST",
						"http.route": "/cart/items",
						"commerce.sku": ctx.payload.sku,
						"commerce.quantity": ctx.payload.quantity,
					});

					const cartId = yield* decodeCartCookie(ctx.request.cookies.cartId);
					const cart = yield* cartService.addToCart(cartId, ctx.payload);

					yield* HttpEffect.appendPreResponseHandler((_request, response) =>
						Effect.succeed(
							HttpServerResponse.setHeader(
								HttpServerResponse.setCookieUnsafe(
									response,
									"cartId",
									cart.id,
									{
										httpOnly: true,
										path: "/",
										sameSite: "lax",
									},
								),
								"x-demo-cart-id",
								cart.id,
							),
						),
					);

					return cart;
				}).pipe(Effect.withSpan("POST /cart/items"));
			}),
		);
	}),
).pipe(Layer.provide([CartService.layer]));

const ServerLive = HttpApiBuilder.layer(CartApi, {
	openapiPath: "/openapi.json",
}).pipe(
	Layer.provide(CartApiLive),
	Layer.provide(SchemaErrorHandlerLive),
	Layer.provide(HttpApiScalar.layer(CartApi, { path: "/docs" })),
	HttpRouter.serve,
	Layer.provide(
		NodeHttpServer.layer(createServer, {
			host: defaultHost,
			port: selectedPort,
		}),
	),
	Layer.provide(SentryLive),
);

Layer.launch(ServerLive).pipe(NodeRuntime.runMain);
