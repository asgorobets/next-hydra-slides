---
theme: default
title: "Suite DX. Composable freedom."
author: "Alexei Gorobet"
layout: cover
colorSchema: dark
highlighter: shiki
lineNumbers: true
twoslash: true
transition: fade
fonts:
  sans: Inter
  mono: JetBrains Mono
defaults:
  layout: default
---

# Composable without the tax.

<div class="mt-6 max-w-4xl text-2xl leading-snug opacity-65">
Inside next-hydra.dev, the open-source reference stack for production-grade commerce
</div>

<!--
The goal is not composability for its own sake.

We want the integrated development experience of a suite and the product freedom of best-of-breed providers. The talk follows the architectural work required to hold both sides of that promise.
-->

---

# Why commerce suites won

<div class="module-spread">
  <div class="module-center">
    <small>ONE COMMERCE CAPABILITY</small>
    <strong>Magento module</strong>
    <span>one extension and lifecycle model</span>
  </div>
  <div class="module-arrow">↓</div>
  <div class="module-surfaces">
    <span>Storefront</span><span>Admin</span><span>Database</span>
    <span>Services</span><span>Events</span><span>Other modules</span>
  </div>
</div>

<div class="artifact-note">The module is horizontal because the feature can participate in the whole platform.</div>

<!--
Magento is modular. That is precisely why it won.

A module can deliver a complete commerce capability through storefront, admin, persistence, services, events and other modules. The framework supplies the extension points, integration model and lifecycle instead of asking every product team to invent them.
-->

---

# The platform also becomes the shape of every change

<div class="change-funnel">
  <div class="change-intent">
    <small>PRODUCT INTENT</small>
    <strong>Change how purchasing works</strong>
  </div>
  <div class="change-arrow">↓ through framework primitives</div>
  <div class="change-obligations">
    <span>data model</span><span>dependency injection</span><span>service contracts</span>
    <span>module wiring</span><span>backend</span><span>frontend</span>
  </div>
</div>

<div class="agent-loop">
  <small>FEEDBACK LOOP</small>
  <strong>Understand the platform → wire the complete slice → run it → discover whether the product idea works</strong>
</div>

<div class="artifact-note danger-note">Powerful extension points are difficult to trace when the product needs to move differently from the platform.</div>

<!--
This is the other side of the same strength. The framework's primitives participate in maintenance, upgrades and every product change.

It also affects agent-assisted development. An agent cannot safely experiment with a storefront interaction when the real change also requires discovering a data model, DI registration, backend service and several module hooks before it can get feedback.
-->

---

# Composable flips the responsibility

<div class="choice-grid compact-choice-grid">
  <div class="choice-card suite-card">
    <div class="choice-title">Suite</div>
    <div class="responsibility-stack">
      <span><b>Platform</b> commerce primitives + integration model</span>
      <span><b>Team</b> product configuration + extensions</span>
    </div>
    <div class="choice-owner">Coherence is inherited</div>
  </div>
  <div class="choice-arrow">→</div>
  <div class="choice-card composable-card">
    <div class="choice-title">Composable</div>
    <div class="responsibility-stack">
      <span><b>Providers</b> CMS + Commerce + Auth + Search</span>
      <span><b>Team</b> architecture that makes them one product</span>
    </div>
    <div class="choice-owner">Coherence becomes product code</div>
  </div>
</div>

<div class="gain-loss">
  <span><b>GAIN</b> provider choice · independent evolution · product freedom</span>
  <span><b>LOSE</b> one model · one runtime · one extension lifecycle</span>
</div>

<!--
Composable does not remove the platform. It moves responsibility for building the product platform to us.

We gain the freedom to choose technologies that match the product. We lose the shared integration model that made the suite productive.
-->

---

# Next.js is the first primitive—not a commerce framework

<div class="primitive-map">
  <div class="primitive-column next-column">
    <small>NEXT.JS GIVES US</small>
    <span>Routes</span><span>React Server Components</span><span>Server Actions</span>
    <span>Caching + streaming</span><span>Functions</span><span>Deployment boundaries</span>
  </div>
  <div class="primitive-join">+</div>
  <div class="primitive-column provider-column">
    <small>PROVIDERS GIVE US</small>
    <span>Content</span><span>Catalog</span><span>Pricing</span>
    <span>Inventory</span><span>Identity</span><span>Search</span>
  </div>
  <div class="primitive-join">=</div>
  <div class="primitive-answer">
    <small>WE MUST DESIGN</small>
    <strong>The product platform</strong>
    <span>composition · contracts · domain meaning · failures · workflows</span>
  </div>
</div>

<div class="artifact-note">Next.js supplies clear application boundaries. Commerce architecture remains our decision.</div>

<!--
Next.js is intentionally excellent at websites and applications, not at being a commerce platform.

Headless Commerce and CMS systems give us their domains. Our job is to blend them into something maintainable without first recreating fifteen years of platform development.
-->

---
class: pdp-composition-slide
---

# The product page we need to compose

<PdpComposition />

<div class="artifact-note danger-note"><b>Requirement map:</b> this CMS split and cache/stream strategy is not the current PDP data path.</div>

<!--
This picture is the architectural requirement, not evidence that Next Hydra already implements it.

The current PDP reads Commerce data. It does not yet compose CMS content into this route, and getProductBySlug is not separately caching stable identity while streaming price and inventory.
-->

---
class: tiny-code naive-pdp-slide
---

# First pass: get the content and the product

<div class="repo-path proposed-path">apps/web/.../product/[slug]/page.tsx · first pass</div>

```tsx {1-4|6-9|11-16|all}
export default async function ProductPage({ params }: PageProps) {
  const { slug, locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()

  const [promotions, product] = await Promise.all([
    getPromotions({ slug, locale }),
    productService.getProductBySlug(slug, locale),
  ])
  if (!product) notFound()

  return (
    <ProductPageView
      promotions={promotions}
      product={product}
    />
  )
}
```

<div class="integration-load"><span>CMS promotions</span><b>+</b><span>Commerce product</span><b>→</b><span>one page</span></div>

<!--
This is the obvious first implementation: the route needs promotional content and a product, so it asks both systems in parallel and renders the page.

getProductBySlug is checked in. Next Hydra currently exposes cached CMS PageQuery, LandingPage and HeroSection rather than getPromotions. getPromotions is the small PDP-facing CMS query we would add over those existing fields.
-->

---
class: tiny-code service-slide
---

# But “the product” depends on the store

<div class="repo-path">commerce/lib/product/product.service.ts · checked in</div>

```ts {1-3|5-10|12-15|17|all}
async function getProductBySlug(slug: string, locale: Locale) {
  const ctx = await storeService.getStoreContextByLocale(locale)

  const projection = await productRepo.getProductProjectionBySlug(slug, {
    locale: ctx.locale,
    currency: ctx.currency,
    distributionChannelId: ctx.distributionChannelId,
    supplyChannelIds: ctx.supplyChannelIds,
  })
  if (!projection) return null

  const selections = await storeRepo.getProductSelectionsForProducts(
    ctx.storeKey,
    [readFragment(productPageFragment, projection).id],
  )

  return reshapeProductPage(projection, locale, selections)
}
```

<div class="integration-load store-facts">
  <span><b>currency</b> price</span><span><b>distribution channel</b> price</span>
  <span><b>supply channels</b> inventory</span><span><b>store key</b> product selections</span>
</div>

<!--
This is the checked-in getProductBySlug flow.

The slug alone is not enough. Locale resolves a store context. That context chooses currency, distribution channel, supply channels and store key. Product selections then decide which variants belong in this store. Availability is calculated from the inventory returned for those supply channels.
-->

---
class: tiny-code provider-leak-slide
---

# Soon the route speaks both provider languages

<div class="repo-path proposed-path">what the first pass grows into</div>

```tsx {1-5|7-12|all}
return <ProductPageView
  promotionTitle={cms.components?.[0]?.hero_section?.title ?? ""}
  promotionImage={
    cms.components?.[0]?.hero_section?.imageConnection.edges?.[0]?.node?.url
  }

  productTitle={commerce.name ?? ""}
  productImages={commerce.masterVariant.images}
  variants={commerce.allVariants}
  price={commerce.masterVariant.price}
  availability={commerce.masterVariant.availability}
/>
```

<div class="ownership-gain provider-changes">
  <span><b>CMS field changes</b> edit the route and UI</span>
  <span><b>Commerce projection changes</b> edit the route and UI</span>
</div>

<!--
This code is illustrative, but the names are taken from the checked-in CMS PageQuery, HeroSection fragment and Commerce ProductPage fragment.

The route is now aware of Contentstack modular-block fields and Commercetools projection fields. Those shapes start leaking into components and tests. A provider change is no longer contained to the provider integration.
-->

---
class: tiny-code domain-boundary-slide
---

# Stop provider data at the module boundary

<div class="code-compare">
  <div>
    <div class="repo-path">packages/cms · shape content for the page</div>

```ts
type PromotionContent = {
  title: string
  image?: Image
}

function toPromotionContent(entry): PromotionContent {
  return {
    title: entry.title ?? "",
    image: firstImage(entry.imageConnection),
  }
}
```
  </div>
  <div>
    <div class="repo-path">packages/commerce · checked-in mapper</div>

```ts
const product: ProductDetailsDTO = reshapeProductPage(
  projection,
  locale,
  productSelections,
)
```
  </div>
</div>

```tsx {1-5|7-9|all}
const page = await loadProductPage({ slug, locale })
if (!page) notFound()

return <ProductPageView promotion={page.promotion} product={page.product} />
```

<div class="artifact-note"><b>CMS owns CMS fields. Commerce owns Commerce fields. The route composes our models.</b></div>

<!--
The Commerce side already does this: reshapeProductPage converts a Commercetools ProductProjection into ProductDetailsDTO after applying store product selections. The CMS promotion mapper is the matching boundary we would add for the PDP.

The route now composes product concepts instead of knowing how either provider stores them. That is the domain boundary in plain terms: provider names and field layouts stop before the route and UI.
-->

---
class: tiny-code
---

# The giant integration script appears on “Add to cart”

<div class="repo-path">commerce/actions/add-to-cart.ts</div>

<div class="code-compare action-excerpts">
  <div>

```ts {1-4|6-13|all}
let cart: Cart | null = null

const cartResult = await getCartForContext(ctx)
if (isOk(cartResult)) cart = cartResult.data.cart

if (!cart) {
  const created = await cartService.createCart({ locale: ctx.locale })
  if (isOk(created)) {
    cart = created.data
    if (cart) await setAnonymousCartId(cart.id, ctx.locale)
  }
}

if (!cart) return Err(domainError("UNKNOWN", "Failed to create cart"))
```
  </div>
  <div>

```ts {1-5|7-12|all}
const updated = await cartService.addItemToCart({
  id: cart.id, version: cart.version, productId, quantity,
  variantId: Number.parseInt(variantId, 10), locale: ctx.locale,
})

if (!isOk(updated))
  return Err(domainError("UNKNOWN", "Failed to add item to cart"))

const issues = await validateCartPolicies({
  cart: updated.data, locale: ctx.locale,
})

return Ok({ cart: updated.data, currency: ctx.currency, issues })
```
  </div>
</div>

<div class="artifact-note danger-note">Boundary + cart lifecycle + provider mutation + cookies + policy + failure translation.</div>

<!--
This is the repository's real integration boundary. It works, and it has already accumulated several reasons to change.

The next slides apply the same rule as the PDP: keep input, product rules, provider calls and UI errors from becoming one inseparable script.
-->

---
class: tiny-code
---

# Next Hydra already validates and returns errors as values

<div class="code-compare">
  <div>
    <div class="repo-path">commerce/contracts/actions/add-to-cart.ts</div>

```ts
export const addToCartInputSchema = z.object({
  productId: z.string(),
  variantId: z.string(),
  quantity: z.number().min(1),
})

export type AddToCartInput = z.infer<
  typeof addToCartInputSchema
>
```
  </div>
  <div>
    <div class="repo-path">commerce/lib/utils/errors.ts</div>

```ts
export type ActionResult<T, E extends object = object> =
  | { ok: true; data: T }
  | { ok: false; error: DomainError<E> }

export const Ok = <T>(data: T) => ({ ok: true, data })
export const Err = <E extends object>(error: DomainError<E>) =>
  ({ ok: false, error })
```
  </div>
</div>

<div class="boundary-lanes">
  <span>Zod decodes input</span><span>next-safe-action owns transport</span><span>ActionResult owns expected output</span>
  <b>Current limitation: several distinct failures still become UNKNOWN</b>
</div>

<!--
This is not a slide claiming the repository has no contracts. It already has runtime schemas and a discriminated result.

The next architectural pressure is precision: which failures belong to the use case, and which provider failures should be translated before reaching the UI?
-->

---
class: story-code
---

# Business rules already have a policy seam

<div class="repo-path">commerce/lib/cart/policy/cart-policy.types.ts</div>

```ts
export type CartPolicy = {
  readonly name: string
  readonly description: string
  validate: (context: PolicyValidationContext) => Promise<PolicyViolation[]>
  appliesTo: (context: PolicyValidationContext) => boolean
}

export type PolicyViolation = {
  policyName: string
  violationType: string
  message: string
  affectedItems?: LineItemReference[]
  metadata?: Record<string, unknown>
}
```

<div class="fact-equation">
  <span>cart state</span><b>is provider/application data</b>
  <span>policy violation</span><b>is product meaning</b>
</div>

<div class="artifact-note">Deepening means moving one responsibility at a time—not rebuilding every package up front.</div>

<!--
CartPolicyService selects applicable policies, runs them concurrently, and returns violations through ActionResult.

It is still Promise-based, mutable, and catches thrown policy failures. That is useful evidence of an architecture in evolution rather than a polished fictional end state.
-->

---
class: tiny-code effect-slide compact-effect-slide
---

# Registration shows the deeper architecture already in the repo

<div class="repo-path">registration/programs/registration-intake.ts</div>

```ts {1-9|11-17|all}
export const submitRegistrationForReview = Effect.fn(
  "submitRegistrationForReview"
)(function* (input): Effect.fn.Return<
  AwaitingApprovalRegistration,
  RegistrationIntakeValidationError | RegistrationCreateError,
  CommerceAccounts | IdentityUsers | RegistrationMarketPolicy
    | RegistrationQueries | Registrations | VatValidator
> {
  yield* checkRegistrationEligibility(input.details)

  const registrations = yield* Registrations
  return yield* registrations.createAwaitingApproval({
    details: input.details,
  })
})
```

<div class="effect-rails">
  <span><b>A</b> success value</span><span><b>E</b> declared errors</span><span><b>R</b> required capabilities</span>
</div>

<!--
The eligibility program immediately above this code runs the five checked-in checks concurrently and constructs tagged reasons: duplicateEmail, invalidVatId, and unsupportedRegistrationCountry.

This is the architecture accepted in ADR 0003 for new domain modules. We are not pretending Commerce has already migrated to it.
-->

---
class: tiny-code
---

# The application chooses the providers

<div class="repo-path">apps/api/lib/registration/runtime.ts</div>

```ts {1-4|5-9|10-14|all}
export const registrationLayer = Registrations.layerStorage.pipe(
  Layer.provide(registrationStorageLayer),
  Layer.provideMerge(layerCommercetoolsRegistrationQueries({
    container: REGISTRATION_CONTAINER,
  })),
  Layer.provideMerge(layerCommercetoolsCommerceAccounts),
  Layer.provideMerge(identityUsersLayerWorkos),
  Layer.provideMerge(invitationsLayerWorkos),
  Layer.provideMerge(RegistrationMarketPolicy.layerDefault),
  Layer.provideMerge(VatValidator.layerMemoryFrom({
    invalidVatIds: ["INVALID-VAT", "VAT-INVALID", "000"],
  })),
  Layer.provideMerge(registrationEmailsLayer),
  Layer.provideMerge(sentryEffectTelemetryLayer),
)
```

<div class="provider-strip">
  <span>Commercetools</span><span>WorkOS</span><span>Resend</span><span>Sentry</span><span>Memory VAT</span>
</div>

<div class="artifact-note">The program names capabilities. <code>apps/api</code> decides how to satisfy them.</div>

<!--
This is the concrete dependency-injection and swappable-provider story.

The domain program does not import WorkOS or Commercetools. The app runtime assembles those choices, along with policy, email, validation and telemetry.
-->

---
class: tiny-code workflow-slide
---

# When the request ends, the workflow keeps the process alive

<div class="repo-path">apps/api/workflows/register-company.ts</div>

<div class="code-compare workflow-excerpts">
  <div>

```ts {1-3|5-9|all}
"use workflow"

await notifyAwaitingApprovalStep(input)

const decision = await createHook<RegistrationWorkflowDecision>({
  token: getRegistrationApprovalHookToken(input.registrationId),
})

if (decision.decision === "approved") {
  const registration = await approveRegistrationStep(input, decision)
  await notifyApprovedStep(input)
}
```
  </div>
  <div>

```ts {1-6|8-15|all}
const invitationId = registration.invitationId
if (!invitationId)
  throw new Error(
    "Approved registration is missing an invitation id",
  )

const invitationEvent = await createHook<RegistrationInvitationEvent>({
  token: getRegistrationInvitationHookToken(
    invitationId,
  ),
})

if (invitationEvent.event === "accepted")
  return await acceptInvitationStep(
    input,
    invitationId,
    invitationEvent,
    {
      firstName: registration.contactFirstName,
      lastName: registration.contactLastName,
    },
  )
```
  </div>
</div>

<div class="workflow-ownership">
  <span><b>Effect programs</b>decisions, capabilities, expected failures</span>
  <span><b>Workflow</b>waits, checkpoints, resumption across requests</span>
</div>

<!--
The exact checked-in implementation also wraps every step in tracing annotations, provides registrationLayer, and runs the Effect at the workflow-step boundary.

Durable workflow complements the domain model by owning time. It does not replace domain decisions.
-->

---

# The monorepo holds an architecture in evolution

<div class="hydra-map">
  <div class="hydra-column">
    <small>APPLICATION BOUNDARIES</small>
    <span>apps/web</span><span>apps/api</span><span>apps/email</span><span>apps/storybook</span>
  </div>
  <div class="hydra-flow">→</div>
  <div class="hydra-column wide-column">
    <small>DOMAIN SLICES</small>
    <span>commerce: service / repo / mapper</span><span>cms: queries + rendered blocks</span><span>registration: Effect programs</span><span>design-system: shared UI</span>
  </div>
  <div class="hydra-flow">→</div>
  <div class="hydra-column">
    <small>PROVIDER PACKAGES</small>
    <span>auth-workos</span><span>auth-clerk</span><span>email</span><span>observability</span>
  </div>
</div>

<div class="platform-support">
  <span><b>Next.js + RSC</b>compose and stream</span>
  <span><b>Vercel Functions + Workflows</b>serve and resume</span>
  <span><b>Turborepo + Vercel Projects</b>coordinate the change graph</span>
</div>

<!--
Next Hydra contains both the established Commerce architecture and the newer Effect-first Registration architecture. That is a more credible story than claiming every package already has ideal domain/provider separation.

Vercel fits the runtime shape: RSC for composition, functions for boundaries, workflows for durable time, projects and Turborepo for multiple apps.

The monorepo is the change boundary. Packages make architectural direction visible.
-->

---

# Demo: trace one change through the boundaries

<div class="demo-agenda">
  <div><small>READ</small><strong>PDP route → service → GraphQL → mapper → UI</strong></div>
  <div><small>WRITE</small><strong>Zod contract → addToCart → cart policy → ActionResult</strong></div>
  <div><small>PROGRAM</small><strong>Registration Effect → capabilities → provider Layer</strong></div>
  <div><small>TIME</small><strong>Workflow step → approval hook → invitation hook</strong></div>
</div>

<div class="closing-line">Compose providers at the edge. Keep product code ours.</div>

<!--
The introduction ends here. The demo can carry gql.tada errors, Effect language-service output, HTTP boundaries, observability, tests, utilities, and package details without forcing every tool into its own slide.
-->
