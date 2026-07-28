import { Brand, Context, Data, Effect, Layer } from "effect"

type CartId = Brand.Branded<string, "CartId">
const CartId = Brand.nominal<CartId>()

type Sku = Brand.Branded<string, "Sku">
const Sku = Brand.nominal<Sku>()

type AddToCartInput = {
  readonly sku: Sku
}

type Cart = {
  readonly id: CartId
  readonly items: ReadonlyArray<Sku>
}

class CommerceUnavailable extends Data.TaggedError("CommerceUnavailable")<{
  readonly operation: "getOrCreateCart" | "addLineItem"
}> {}

class CartCookieWriteFailed extends Data.TaggedError("CartCookieWriteFailed")<{
  readonly cartId: CartId
}> {}

class CartService extends Context.Service<CartService, {
  readonly getOrCreateCart: (
    cartId: CartId | undefined
  ) => Effect.Effect<Cart, CommerceUnavailable>
  readonly addLineItem: (
    cartId: CartId,
    sku: Sku
  ) => Effect.Effect<Cart, CommerceUnavailable>
}>()("CartService") {}

class CartCookie extends Context.Service<CartCookie, {
  readonly getCartId: Effect.Effect<CartId | undefined>
  readonly setCartId: (
    cartId: CartId
  ) => Effect.Effect<void, CartCookieWriteFailed>
}>()("CartCookie") {}

export const addToCart = Effect.fn("addToCart")(function*(input: AddToCartInput) {
  const cartService = yield* CartService
  const cartCookie = yield* CartCookie

  const cartId = yield* cartCookie.getCartId
  const cart = yield* cartService.getOrCreateCart(cartId)
  yield* cartCookie.setCartId(cart.id)
  return yield* cartService.addLineItem(cart.id, input.sku)
})

export const program = addToCart({
  sku: Sku("sku_123")
})

// Hover this value to show:
// Effect<Cart, CommerceUnavailable | CartCookieWriteFailed, CartService | CartCookie>
program

const CartCookieLive = Layer.succeed(CartCookie, {
  getCartId: Effect.succeed(undefined),
  setCartId: Effect.fn("CartCookie.setCartId")(function*(_cartId) {})
})

export const withCookieOnly = Effect.provide(program, CartCookieLive)

// Hover this value to show the remaining requirement:
// Effect<Cart, CommerceUnavailable | CartCookieWriteFailed, CartService>
withCookieOnly

const CartServiceLive = Layer.succeed(CartService, {
  getOrCreateCart: Effect.fn("CartService.getOrCreateCart")(function*(cartId) {
    return {
      id: cartId ?? CartId("cart_123"),
      items: []
    }
  }),
  addLineItem: Effect.fn("CartService.addLineItem")(function*(cartId, sku) {
    return {
      id: cartId,
      items: [sku]
    }
  })
})

export const runnable = Effect.provide(
  program,
  Layer.mergeAll(CartServiceLive, CartCookieLive)
)

Effect.runPromise(runnable)

// Live demo:
// 1. Uncomment the line below.
// 2. Hover the error or use the Effect LSP diagnostic.
// 3. It should point at the missing CartService requirement.
//
// Effect.runPromise(withCookieOnly)
