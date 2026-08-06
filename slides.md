---
theme: default
title: "Composable without the tax"
info: |
  Own the experience. Operate the product. Orchestrate the ecosystem.
  Next-Hydra as a reusable foundation for production-grade composable products.
author: "Alexei Gorobet"
layout: intro
colorSchema: dark
highlighter: shiki
lineNumbers: true
twoslash: true
duration: 60min
timer: countdown
transition: fade
fonts:
  sans: Raleway
  serif: Merriweather
  mono: JetBrains Mono
defaults:
  layout: default
---

<div class="absolute inset-0 overflow-hidden bg-[#020043]">
  <div aria-hidden="true" class="absolute -right-[118px] top-[76px] h-[470px] w-[410px] bg-[#2440f0]" style="clip-path: polygon(25% 6.7%, 75% 6.7%, 100% 50%, 75% 93.3%, 25% 93.3%, 0 50%)">
    <div class="absolute inset-[7px] bg-[#020043]" style="clip-path: inherit"></div>
  </div>
  <div aria-hidden="true" class="absolute right-[28px] top-[328px] h-[350px] w-[304px] bg-white" style="clip-path: polygon(25% 6.7%, 75% 6.7%, 100% 50%, 75% 93.3%, 25% 93.3%, 0 50%)">
    <div class="absolute inset-[6px] bg-[#020043]" style="clip-path: inherit"></div>
  </div>
  <div aria-hidden="true" class="absolute right-[168px] top-[106px] h-[116px] w-[102px] bg-[#dc3224]" style="clip-path: polygon(25% 6.7%, 75% 6.7%, 100% 50%, 75% 93.3%, 25% 93.3%, 0 50%)"></div>
</div>

<div class="absolute left-16 top-[132px] z-10 max-w-[840px]">
  <h1 class="!max-w-[820px] !text-[72px] !font-bold !leading-[0.96] !tracking-[-0.035em] !text-white">
    Composable<br>without the tax.
  </h1>

  <div class="mt-9 h-[5px] w-24 bg-[#dc3224]"></div>

  <div class="mt-9 text-2xl font-semibold text-white">
    Alexei Gorobet
  </div>
  <div class="mt-1 text-lg text-white/65">
    Director of Engineering @ JAKALA
  </div>
</div>

---
layout: intro
---

# Alexei Gorobet

## About me

<div class="mb-5">
<ul>
 <li v-click>15 years building digital experiences</li>
 <li v-click>Solution architecture is my passion</li>
 <li v-click>Engineering is my craft</li>
</ul>
</div>

### Socials
X: <a href="https://x.com/asgorobets">@asgorobets</a>
Github: <a href="https://github.com/asgorobets/">asgorobets</a>

---
layout: statement
---

# Let's start with a demo

<a class="text-xl" href="http://titanmach.vercel.app/" target="_blank">Demo</a>

<!--
Open the vibe-coded storefront. Let the audience inspect it before revealing
how it was made.

The demo is the proof for Own: putting a convincing experience online is no
longer the hard part.
-->

---
layout: statement
title: "Own answers: can we launch it?"
---

<div class="text-sm font-black tracking-[0.3em] text-cyan-200">OWN</div>

# Built in minutes.

<div v-click class="mt-8 text-3xl">
  Vibe-coded with <a href="https://go.asgorobets.com/titan" target="_blank">v0.dev</a>
</div>

<div v-click class="mt-10 text-2xl text-amber-300">
  Launching a site is easy. Running it is not.
</div>

<!--
Own answers: can we launch it?

Wix, SaaS storefronts, templates, AI-generated applications, and a React
deployment all collapse the barrier to presence. That is valuable: fast launch,
low initial investment, direct control, immediate proof.

But ownership proves only that the experience exists.
-->

---
layout: image
image: assets/product-iceberg.png
backgroundSize: contain
title: The product iceberg
---

<!--
The visible interface is the tip. Operating the product means owning everything
below the waterline: learning, reliability, security, accessibility, safe
releases, observability, content, commerce, and customer data.
-->

---
layout: default
title: "Operate answers: can the business run it?"
---

<div class="text-sm font-black tracking-[0.28em] text-blue-700">OPERATE</div>

# Operating needs a system and process.

<div class="mt-10 grid grid-cols-5 gap-3 text-center text-[17px] font-bold">
  <div class="rounded-xl border border-blue-200 bg-blue-50 p-4">Content<br>entry</div>
  <div class="rounded-xl border border-blue-200 bg-blue-50 p-4">Editorial<br>workflows</div>
  <div class="rounded-xl border border-blue-200 bg-blue-50 p-4">Catalog<br>management</div>
  <div class="rounded-xl border border-blue-200 bg-blue-50 p-4">Change<br>management</div>
  <div class="rounded-xl border border-blue-200 bg-blue-50 p-4">Production<br>reliability</div>
</div>

<div v-click class="mt-12 text-center text-[27px] font-semibold text-blue-700">
  A business cannot run the product from source code alone.
</div>

<!--
Own was straightforward: the experience exists and we control it.

Operate begins when other people need to run it every day. Editors need content
entry and approvals. Merchandisers need catalog tools. Engineering needs safe
change, repeatable releases, and reliability.
-->

---
layout: statement
title: The original operating system for the site
---

# The early web answer was a purpose-built tool.

<div class="mt-10 grid grid-cols-2 gap-5 text-left">
  <div class="rounded-2xl border border-white/20 bg-white/5 p-6">
    <div class="text-sm font-black tracking-[0.22em] text-cyan-300">CMS</div>
    <div class="mt-3 text-2xl font-bold">Content, publishing, permissions, extensions</div>
  </div>
  <div class="rounded-2xl border border-white/20 bg-white/5 p-6">
    <div class="text-sm font-black tracking-[0.22em] text-amber-300">COMMERCE PLATFORM</div>
    <div class="mt-3 text-2xl font-bold">Catalog, pricing, checkout, orders, operations</div>
  </div>
</div>

<!--
The first operating model came packaged with the application. A CMS made a
content site operable. A commerce platform made a store operable. The suite
supplied the primitives and the rules for how they worked together.
-->

---
layout: default
title: Customer expectations expanded the experience
---

# Then “the experience” stopped meaning “the website.”

<div class="mt-10 grid grid-cols-3 gap-5">
  <div class="rounded-2xl border border-violet-200 bg-violet-50 p-6">
    <div class="text-sm font-black tracking-[0.2em] text-violet-700">RELEVANCE</div>
    <div class="mt-4 text-2xl font-bold">Personalized to me and my context</div>
  </div>
  <div class="rounded-2xl border border-blue-200 bg-blue-50 p-6">
    <div class="text-sm font-black tracking-[0.2em] text-blue-700">CONTINUITY</div>
    <div class="mt-4 text-2xl font-bold">Consistent across every channel</div>
  </div>
  <div class="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
    <div class="text-sm font-black tracking-[0.2em] text-emerald-700">LEARNING</div>
    <div class="mt-4 text-2xl font-bold">Improved through feedback loops</div>
  </div>
</div>

<!--
Customers now expect recognition, relevance, and continuity wherever they meet
the brand. The product also has to observe those journeys, learn from them, and
improve. That is the full operating loop.
-->

---
layout: default
title: From website platform to DXP
---

# New capabilities need new approach.

<div class="mt-9 flex flex-wrap justify-center gap-3 text-lg font-bold">
  <span class="rounded-full border border-blue-200 bg-blue-50 px-5 py-3">Content</span>
  <span class="rounded-full border border-blue-200 bg-blue-50 px-5 py-3">Commerce</span>
  <span class="rounded-full border border-blue-200 bg-blue-50 px-5 py-3">Customer data</span>
  <span class="rounded-full border border-blue-200 bg-blue-50 px-5 py-3">Analytics</span>
  <span class="rounded-full border border-blue-200 bg-blue-50 px-5 py-3">Journeys</span>
  <span class="rounded-full border border-blue-200 bg-blue-50 px-5 py-3">Personalization</span>
  <span class="rounded-full border border-blue-200 bg-blue-50 px-5 py-3">Channels</span>
</div>

<div class="mt-9 text-center text-4xl font-black text-blue-700">↓</div>

<div v-click class="mt-5 text-center text-[34px] font-black">
  Digital Experience Platform
</div>

<!--
A DXP is not merely a CMS with more menu items. It coordinates content,
commerce, customer context, measurement, journeys, and personalization across
channels so the organization can close the loop.
-->

---
layout: default
title: CMS products expanded into DXP suites
---

# The market reacted and gave us a DXP.

<div class="mt-10 grid grid-cols-2 gap-6 text-center">
  <div class="rounded-2xl border border-blue-200 bg-blue-50 p-7">
    <div class="text-3xl font-black">Drupal</div>
    <div class="my-4 text-3xl text-blue-500">→</div>
    <div class="text-3xl font-black text-blue-700">Acquia DXP</div>
  </div>
  <div class="rounded-2xl border border-red-200 bg-red-50 p-7">
    <div class="text-3xl font-black">Magento</div>
    <div class="my-4 text-3xl text-red-500">→</div>
    <div class="text-3xl font-black text-red-700">Adobe Experience Cloud</div>
  </div>
</div>

<!--
The market response was consolidation. Drupal became the center of Acquia's
DXP; Magento became Adobe Commerce inside Adobe Experience Cloud. The buyer
could acquire the broader operating model from one ecosystem.
-->

---
layout: default
title: The suite bargain
---

# Traditional DXP suites supply coherence—inside their ecosystem.

<div class="mt-9 grid grid-cols-2 gap-6">
  <div class="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
    <div class="text-sm font-black tracking-[0.22em] text-emerald-700">WHAT THE SUITE PROVIDES</div>
    <div class="mt-4 space-y-3 text-xl font-bold">
      <div>Shared data and content models</div>
      <div>Connected workflows</div>
      <div>Integrated capabilities</div>
    </div>
  </div>
  <div class="rounded-2xl border border-amber-200 bg-amber-50 p-6">
    <div class="text-sm font-black tracking-[0.22em] text-amber-700">WHAT THE SUITE DECIDES</div>
    <div class="mt-4 space-y-3 text-xl font-bold">
      <div>How capabilities connect</div>
      <div>Which products fit the model</div>
      <div>How quickly the platform evolves</div>
    </div>
  </div>
</div>

<div v-click class="mt-8 text-center text-[25px] font-black text-blue-700">
  This works while the vendor roadmap matches your business roadmap.
</div>

<!--
The suite gives the organization a coherent operating model. That same model
also decides how capabilities integrate, which products fit naturally, and how
fast the platform changes. This is a good bargain while the vendor roadmap
matches the business roadmap. The tension starts when they diverge.
-->

---
layout: statement
---
# Enter Composable DXP

---
layout: image
image: assets/composable-capabilities.png
backgroundSize: contain
title: Businesses asked for greater flexibility
---

<div class="absolute right-5 top-40 w-[230px] rounded-2xl">
  <div class="mt-3 text-[22px] font-black leading-tight" style="color: #ffffff">
    Packaged Business Capabilities
  </div>
</div>

<!--
Composable changes the optimization. Instead of accepting one roadmap for the
whole DXP, the organization can choose the best owner for each capability and
let those capabilities evolve independently.

The hexagons are Packaged Business Capabilities: independently useful business
functions exposed through clear contracts. The colors show that those
capabilities can come from different providers or internal systems.

That flexibility is the need. Now the analyst promise has context.
-->

---
layout: quote
title: "The promise: business agility"
---

# “Composable modularity remains a growing architecture and investment objective for tech buyers, as it serves the increasingly urgent demand for greater business agility.”

<div class="mt-9 text-xl opacity-65">
  Gartner research by Yefim Natis and coauthors · 2024
</div>

<!--
The promise is option value: choose the capability that fits today and retain
the ability to change tomorrow.

Source: Predicts 2024: Composable Modularity Shapes the New Digital Foundation
https://www.gartner.com/en/documents/5083331
-->

---
layout: statement
title: The cost of composability
---

# Welp.

<div class="mt-8 text-3xl text-cyan-200">
  Composable gives us the flexibility.
</div>

<div v-click class="mt-12 text-[42px] font-black text-amber-300">
  What does it cost?
</div>

<!--
The Gartner quote makes the case for flexibility. Now ask the question the
architecture team has to answer: if we stop buying coherence from one suite,
where does that responsibility go?
-->

---
layout: image
image: assets/spagetti-composable.png
backgroundSize: contain
title: The experience layer inherits the integration tax
---

<!--
Integrating every provider directly in every channel is the quickest route to a
spaghetti DXP. Provider lock-in may be reduced, but contracts, reliability,
security, observability, and coordinated change now belong to the organization.
-->

---
layout: quote
title: "The warning: composable regret"
---

<h1 class="!max-w-[980px] !text-[39px] !leading-[1.16]">
  “Organizations that try to adopt composable commerce without first building the required digital maturity may experience failure and ‘composable regret.’”
</h1>

<div class="mt-9 text-xl opacity-65">
  Gartner research by Mike Lowndes · 2024
</div>

<!--
Composable regret is not proof that modularity was the wrong goal. It appears
when an organization buys the architecture before building the capability to
operate it.

Source: Quick Answer: Is Your Organization Ready for Composable Commerce?
https://www.gartner.com/en/documents/5946207
-->

---
layout: statement
class: dark-canvas
---

# Why composable teams may struggle?

---
layout: image
image: /assets/the-drupal-way.png
title: "Drupal Architect"
class: dark-canvas
---

<!--
Some people in this room are used to being Drupal architects. That is real
architecture, but the platform already decided how content, permissions,
storage, extension points, cache, and operations fit together. You worked
inside a shared programming model.
-->

---
layout: image
image: /assets/the-magento-way.png
title: "Magento"
class: dark-canvas
---


<!--
Magento architects also made serious design decisions, but inside one vertical
platform model. Catalog, checkout, extension points, service contracts, events,
configuration, and operations arrived with a known shape.
-->

---
layout: default
title: "You are the architect"
class: dark-canvas
---

<div class="grid h-full grid-cols-2 items-start gap-7 pt-2">
  <div class="flex flex-col gap-4">
    <h2 class="text-2xl font-semibold leading-tight">
      This is you, tasked to deliver<br>
      this new digital experience.
    </h2>
    <img
      src="/assets/composable-architect.png"
      alt="A software architect ready to deliver a new digital experience"
      class="w-full rounded-2xl border border-white/15 object-cover shadow-2xl"
    >
  </div>

  <div v-click class="flex flex-col gap-4">
    <h2 class="text-2xl font-semibold leading-tight">
      These are the pieces to put together—<br>
    </h2>
    <img
      src="/assets/composable-architect-no-instructions.png"
      alt="The same architect standing over a pile of building bricks without instructions"
      class="w-full rounded-2xl border border-white/15 object-cover shadow-2xl"
    >
  </div>
</div>

<div v-click class="text-center">
  <h2 class="text-2xl font-semibold text-blue-700">
    One problem: There is no instruction manual
  </h2>
</div>

<!--
[click] Composable does not remove the architect. It changes who employs them:
you. Providers supply excellent pieces, but not the cross-provider architecture,
operating model, or instruction manual.
-->

---
layout: image
image: assets/composable-castle.png
backgroundSize: cover
title: "Architect Composable"
class: image-overlay-dark
---

<div class="absolute inset-0 bg-gradient-to-r from-[#020043]/90 via-[#020043]/30 to-transparent"></div>

<div class="absolute left-14 top-14 max-w-[520px]">
  <div class="mt-4 text-[64px] font-black leading-[0.95] text-white drop-shadow-2xl">
    Composable<br>architect.
  </div>
  <div class="mt-7 text-[28px] font-bold leading-tight text-amber-300 drop-shadow-xl">
    Now build a castle.
  </div>
</div>

<!--
Composable does not remove the architect. It removes the shared instruction
manual. Every provider supplies a good piece; you decide the boundaries,
contracts, workflows, reliability, and change model that make the whole castle
work together.
-->

---
layout: image
image: assets/place-your-bets.png
backgroundSize: cover
title: Where do I start?
class: image-overlay-dark
---

<div class="absolute inset-0 bg-gradient-to-b from-[#07152e]/25 via-transparent to-[#07152e]/20"></div>

<div class="absolute left-12 top-10 max-w-[420px]">
  <div class="text-[3.25rem] font-black leading-none tracking-[-0.04em] text-white drop-shadow-2xl">
    Where do I start?
  </div>
  <div class="mt-3 text-xl font-bold uppercase tracking-[0.18em] text-cyan-300 drop-shadow-xl">
    Place your bets.
  </div>
</div>

<div class="absolute inset-x-6 bottom-[4.7rem] grid grid-cols-6 gap-2.5">
  <div class="rotate-[-7deg] rounded-xl border border-cyan-200/65 bg-[#07152e]/90 px-2 py-3 text-center text-lg font-black text-white shadow-2xl backdrop-blur-sm">Next.js</div>
  <div class="rotate-[-4deg] rounded-xl border border-cyan-200/65 bg-[#07152e]/90 px-2 py-3 text-center text-lg font-black text-white shadow-2xl backdrop-blur-sm">React</div>
  <div class="rotate-[-1deg] rounded-xl border border-cyan-200/65 bg-[#07152e]/90 px-2 py-3 text-center text-lg font-black text-white shadow-2xl backdrop-blur-sm">Drupal</div>
  <div class="rotate-[1deg] rounded-xl border border-cyan-200/65 bg-[#07152e]/90 px-2 py-3 text-center text-base font-black text-white shadow-2xl backdrop-blur-sm">commercetools</div>
  <div class="rotate-[4deg] rounded-xl border border-cyan-200/65 bg-[#07152e]/90 px-2 py-3 text-center text-lg font-black text-white shadow-2xl backdrop-blur-sm">Contentful</div>
  <div class="rotate-[7deg] rounded-xl border border-cyan-200/65 bg-[#07152e]/90 px-2 py-3 text-center text-base font-black text-white shadow-2xl backdrop-blur-sm">Contentstack</div>
</div>

<div
  v-click
  class="pointer-events-none absolute bottom-[3.7rem] left-[3rem] z-20 w-[340px] -rotate-3 drop-shadow-[0_18px_22px_rgba(0,0,0,0.7)]"
>
  <img
    src="/assets/bet-chip-stacks.png"
    alt="Casino chips placed as bets on Next.js and React"
    class="w-[100px]"
  >
</div>
<div
  v-click
  class="pointer-events-none absolute bottom-[3.7rem] left-[12rem] z-20 w-[340px] -rotate-3 drop-shadow-[0_18px_22px_rgba(0,0,0,0.7)]"
>
  <img
    src="/assets/bet-chip-stacks.png"
    alt="Casino chips placed as bets on Next.js and React"
    class="w-[100px]"
  >
</div>

<!--
These names are not even choices on the same axis. Every bet changes the shape
of the system we will own.

[click] And for this product, these are the first bets: Next.js and React.

The promise is freedom to choose. The tax is owning the consequences of all
those choices working together.
-->

---
layout: image
image: assets/organized-composable.png
backgroundSize: contain
title: The North Star
---

<!--
We start with the North Star, the guide, the idea, we want to build a digital experience that spans multiple providers, model the domain and the business rule of our product, introduce a way of working that will make our teams productive (guardrails) and be deliberate about provider boundaries

Infra providers: Email, Analytics, Observability, i18n, Payment may span all domains
Capabilities that enable product features are deliberately packed into a domain and business process modules, cms, commerce, authentication.
Translation layers between them.
-->


---
layout: default
title: The experience layer
---

# Starting with the "experience layer"

<div class="mt-10 grid grid-cols-3 gap-5">
  <div class="rounded-2xl border border-violet-200 bg-violet-50 p-6">
    <div class="text-sm font-black tracking-[0.2em] text-violet-700">Rendering</div>
    <div class="mt-4 text-2xl font-bold">What will push pixels to the screen</div>
  </div>
  <div v-click class="rounded-2xl border border-blue-200 bg-blue-50 p-6">
    <div class="text-sm font-black tracking-[0.2em] text-blue-700">Integration</div>
    <div class="mt-4 text-2xl font-bold">How to pull in data sources?</div>
  </div>
  <div v-click class="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
    <div class="text-sm font-black tracking-[0.2em] text-emerald-700">Composition</div>
    <div class="mt-4 text-2xl font-bold">How to not make a mess</div>
  </div>
</div>  

<!--
Each of the problems we show a solution in the demo

Rendering - we pick React as end to end programming model with great way to interleave server and client work, I will show streaming and suspense, Next.js with caching and ISR / PPR / Cache Components

Integration - picking the language to speak with your backend, we introduce GraphQL with gql.tada for end to end type-safety. Did I meantion I like Typescript?

Composition - show how collocating queries with components helps package our feature for future reuse or for safe modification.

We can also show here how we introduce a Design System package that helps with composition across experiences
-->


---
layout: section
title: Experience layer demo
---

# Demo.


---
layout: default
title: The domain core
---

# Design your domain model

<div class="mt-10 grid grid-cols-3 gap-5">
  <div class="rounded-2xl border border-violet-200 bg-violet-50 p-6">
    <div class="text-sm font-black tracking-[0.2em] text-violet-700">Models and schemas</div>
    <div class="mt-4 text-2xl font-bold">Parse inputs with schemas</div>
  </div>
  <div v-click class="rounded-2xl border border-blue-200 bg-blue-50 p-6">
    <div class="text-sm font-black tracking-[0.2em] text-blue-700">Typed errors</div>
    <div class="mt-4 text-2xl font-bold">Define possible outcomes including errors</div>
  </div>
  <div v-click class="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
    <div class="text-sm font-black tracking-[0.2em] text-emerald-700">Adapters</div>
    <div class="mt-4 text-2xl font-bold">Keep provider models outside your domain</div>
  </div>
</div>

---
layout: two-cols-header
title: Parse intent and derive authority
class: smaller-code parse-intent-slide
---

# Parse the intent. Derive the authority.

::left::

<div class="text-sm font-black tracking-[0.2em] text-violet-700">1. Define your model constraints</div>

```ts {1-4|6-9}
const Quantity = z.number()
  .int({ message: "Quantity must be a whole number" })
  .min(1, { message: "Quantity must be at least 1" })
  .max(20, { message: "Quantity cannot exceed 20" })

const AddToCartInput = z.object({
  sku: z.string().min(1),
  quantity: Quantity,
})
```

<p class="parse-intent-caption">
  The customer chooses the SKU and a bounded quantity.
</p>

::right::

<div class="text-sm font-black tracking-[0.2em] text-blue-700">2. Parse, don't trust</div>

```ts {1-6|8-10|12-16}
export async function addToCart(raw: unknown) {
  const parsed = AddToCartInput.safeParse(raw)

  if (!parsed.success) {
    return { status: "invalid", issues: parsed.error.issues }
  }

  const input = parsed.data
  const session = await getCurrentSession()
  const product = await catalog.getSellableVariant(input.sku)

  return cart.addLineItem(session.cartId, {
    sku: product.sku,
    quantity: input.quantity,
  })
}
```

<p class="parse-intent-caption">
  The server derives cart, customer, price, currency, and availability.
</p>

<!--
Zod and async/await are deliberate here. This example is hypothetical, and the
lesson is the trust boundary rather than Effect's execution model. The same
design applies when the production implementation uses Effect Schema.

An add-to-cart button looks harmless, but the action behind it is a public
mutation boundary. The caller can skip our UI and submit quantity 50,000, a
different cart ID, or a made-up unit price.

The schema parses unknown input into the smallest command the customer is
allowed to express: which SKU and how many. Everything authoritative comes
from trusted context or a provider lookup: cart ownership from the session,
product and canonical pricing from the catalog, and availability from commerce.

Parsing proves that something has the shape of a CartId or SKU. It does not
prove ownership or authorization. Those remain explicit domain checks.

This also sets up the next slides: malformed input, ProductUnavailable, and
CommerceUnavailable are different outcomes with different recovery paths.
-->

---
layout: statement
title: Happy path blindness
---

<div class="text-sm font-black tracking-[0.3em] text-cyan-200">HAPPY PATH BLINDNESS</div>

# The input is valid.

<div v-click class="mt-10 text-[42px] font-black leading-tight text-amber-300">
  What happens when the product is not available in this market?
</div>

<!--
Parsing closes one failure path: malformed input. It does not guarantee that
the business operation can succeed.

The SKU can be structurally valid and exist globally while still being outside
the current market's assortment. That is not another schema error, and it
should not collapse into a generic 500. It is an expected domain outcome the
application must model and help the customer recover from.
-->

---
layout: default
title: Promise rejection erases the reason
class: typed-outcome-slide
---

# A rejected Promise erases the reason.

```ts {1-4|5-8|10-14} twoslash
// @strict: true
type Product = { readonly id: string }
declare const commerce: {
  readonly products: {
    readonly get: (input: { sku: string; market: string }) => Promise<Product>
  }
}
declare const sku: string
declare const market: string
// ---cut---
async function getSellableProduct(sku: string, market: string) {
  try {
    const product = await commerce.products.get({ sku, market })
    return product
  } catch (error) {
    return undefined
  }
}

const product = await getSellableProduct(sku, market)

if (!product) {
  alert("Something went wrong")
}
```

<div class="typed-outcome-caption">
  Not sold here? <span>·</span> Timeout? <span>·</span> Provider rejected? <span>·</span> The UI cannot tell.
</div>

<!--
The provider call returns a typed value when it resolves, but TypeScript does
not describe what a Promise may reject with. Under strict catch-variable rules,
error is unknown; hover it to show the audience. The provider could reject with
an Error, an SDK response, a string, or something else entirely.

Returning undefined throws that context away and collapses distinct outcomes:
the product is not sold in this market, the request timed out, authentication
failed, or the provider returned an unexpected response. The UI cannot choose
a useful recovery path, so the only safe message left is "Something went wrong."

The next slide shows the information an error needs before the application can
explain what happened and help the customer recover.
-->

---
layout: full
title: Error states help users recover
---

<div class="h-full w-full bg-[#dfe5eb] flex items-center justify-center">
  <img src="/assets/error-best-practices.jpeg" class="h-full w-full object-contain" alt="An error message annotated with what happened, why it happened, reassurance, recovery, and a way out">
</div>

<!--
The customer-facing consequence of typed failure states: the application can
say what happened, preserve what succeeded, and offer a recovery path.
-->

---
layout: default
title: Errors become part of the contract
class: typed-outcome-slide
---

# Model every outcome.

```ts {1-5|7-14|15-19} twoslash
// @strict: true
// @errors: 1360
// ---cut---
type AddToCartResult =
  | { status: "added"; cartId: string }
  | { status: "cart-expired" }
  | { status: "unauthorized" }
  | { status: "product-unavailable"; market: string }

function messageFor(result: AddToCartResult): string {
  switch (result.status) {
    case "added":
      return "Added to cart"
    case "cart-expired":
      return "Your cart expired. Start a new cart."
    case "unauthorized":
      return "Please sign in again."
    default:
      result satisfies never
      return "Something went wrong"
  }
}
```

<div class="typed-outcome-caption">
  Closed union <span>→</span> forgotten branch <span>→</span> TypeScript names it
</div>

<!--
This is plain TypeScript: errors as values do not belong to any one library.
The add-to-cart operation can return success, an expired cart caused by stale
session state, an unauthorized result after logout, or a product that is not
sold in the current market.

The switch deliberately forgets product-unavailable. In the default branch,
hover result to show the remaining narrowed type. The `satisfies never` line
turns that forgotten outcome into a compiler error. Once we add the missing
case, result narrows to never and the error disappears.

Effect expresses the same contract as a typed error channel and gives us tools
such as catchTag and match, but the principle is broader: make expected failures
part of the return type so every caller must decide how the user recovers.
-->

---
layout: two-cols-header
title: Translate providers into the domain
class: smaller-code provider-boundary-slide
---

# Keep provider details at the edge.

<p class="provider-boundary-lede">
  Not because we plan to switch. Because the product needs its own language.
</p>

::left::

<div class="text-sm font-black tracking-[0.2em] text-violet-700">PROVIDER OUTPUT → DOMAIN OUTPUT</div>

```ts {1-8|10-14|16-23}
type CtCart = {
  id: string
  lineItems: CtLineItem[]
  totalPrice: {
    centAmount: number
    currencyCode: string
  }
}

type Cart = {
  id: CartId
  lines: readonly CartLine[]
  total: Money
}

function toCart(source: CtCart): Cart {
  return {
    id: CartId.parse(source.id),
    lines: source.lineItems.map(toCartLine),
    total: toMoney(source.totalPrice),
  }
}
```

<p class="provider-boundary-caption">
  <code>toCart</code> is a projection. Provider fields stop here.
</p>

::right::

<div class="text-sm font-black tracking-[0.2em] text-blue-700">PROVIDER OUTCOME → DOMAIN OUTCOME</div>

```ts {1-3|5-11|13-16}
type ProductLookupError =
  | { _tag: "ProductUnavailable"; market: Market }
  | { _tag: "CommerceUnavailable"; cause: unknown }

function toProductLookupError(
  error: unknown,
  market: Market,
): ProductLookupError {
  if (isCtNotFound(error)) {
    return { _tag: "ProductUnavailable", market }
  }

  return {
    _tag: "CommerceUnavailable",
    cause: error,
  }
}
```

<p class="provider-boundary-caption">
  HTTP status codes stop here too. The domain receives meaning.
</p>

<!--
Provider independence is not a prediction that we will replace CommerceTools.
It is a clarity mechanism. When provider fields leak into the core, every
business rule and every test has to understand the provider's vocabulary.

The boundary translates both tracks. `toCart` projects a CommerceTools-shaped
cart into the product's Cart. This is also the right seam for rules such as
parsing centAmount into a branded domain value so cents cannot be confused
with dollars.

The error adapter performs contextual translation. A 404 from this product
lookup means ProductUnavailable in this market. Another endpoint may assign a
different meaning to 404, so HTTP codes should not escape as universal domain
rules. Unexpected failures become CommerceUnavailable while retaining the
unknown cause for diagnostics.

Domain tests now construct Cart and ProductLookupError directly. Only adapter
tests need CommerceTools fixtures or knowledge of its response fields.
-->

---
layout: two-cols-header
title: Dependency injection makes the boundary testable
class: smaller-code dependency-injection-slide
---

# Pass the capability in.

<p class="dependency-injection-lede">
  The seam creates testability. A container can assemble it later.
</p>

::left::

<div class="text-sm font-black tracking-[0.2em] text-violet-700">CONSTRUCTOR INJECTION</div>

```ts
interface Commerce {
  addLineItem(
    input: AddToCartInput,
  ): Promise<AddToCartResult>
}

class AddToCart {
  constructor(
    private readonly commerce: Commerce,
  ) {}

  execute(input: AddToCartInput) {
    return this.commerce.addLineItem(input)
  }
}

const subject = new AddToCart(fakeCommerce)
const result = await subject.execute(input)
```

<p class="dependency-injection-caption">
  A unit test passes a tiny fake with domain-shaped data.
</p>

::right::

<div class="text-sm font-black tracking-[0.2em] text-blue-700">CONTAINER WIRING · TSYRINGE</div>

```ts
import {
  container,
  inject,
  injectable,
} from "tsyringe"

const COMMERCE = Symbol("Commerce")

@injectable()
class AddToCart {
  constructor(
    @inject(COMMERCE)
    private readonly commerce: Commerce,
  ) {}
}

container.register<Commerce>(COMMERCE, {
  useClass: CommercetoolsCommerce,
})

const addToCart = container.resolve(AddToCart)
```

<p class="dependency-injection-caption">
  Production wiring stays outside the workflow.
</p>

<!--
The useful idea is ordinary dependency injection: AddToCart receives the
capability it needs instead of importing or constructing a CommerceTools
client. Some people call this poor man's DI, but the constructor argument is
the important architectural seam.

The test provides fakeCommerce and works only with domain inputs and outcomes.
It does not mock an SDK chain, reproduce provider response objects, or know
which HTTP code means ProductUnavailable.

TSyringe is one possible assembly mechanism. It chooses the production adapter
at the composition root. The container does not create provider independence;
the domain-shaped Commerce interface and the translation boundary do. This is
about explicit dependencies and focused tests, not speculative provider swaps.
-->

---
layout: statement
title: Effect carries the three tracks
class: effect-bet-slide
---

<div class="effect-bet-kicker">ONE OF OUR BETS</div>

# Three ideas. One type.

<div class="effect-signature">
  Effect&lt;<span>A</span>, <span>E</span>, <span>R</span>&gt;
</div>

<div class="effect-type-legend">
  <div v-click>
    <strong>A</strong>
    <span>success value</span>
  </div>
  <div v-click>
    <strong>E</strong>
    <span>expected failures</span>
  </div>
  <div v-click>
    <strong>R</strong>
    <span>required services</span>
  </div>
</div>

<p v-click class="effect-bet-summary">
  Schemas shape the values. Typed outcomes name failure. Dependency injection makes requirements explicit.
</p>

<!--
We have arrived at one of the project's bets: Effect. Do not go deeper into the
library on this slide. The audience already understands the three independent
ideas, so the Effect type is now a compact way to name them together.

A is the successful value, such as Cart. E is the closed set of expected
failures, such as ProductUnavailable or CartExpired. R is the services the
operation requires, such as Commerce.

Effect does not invent schemas, errors as values, or dependency injection. Our
bet is that carrying all three tracks in one composable type gives the project
a coherent programming model. Then move on.
-->

---
layout: default
title: One domain, three experiences
class: domain-distribution-slide
---

<div class="domain-distribution-kicker">THE DOMAIN IS DESIGNED</div>

# One domain. Three experiences.

<p class="domain-distribution-lede">
  We built the guardrails once. Every experience should use them.
</p>

<div class="domain-consumers">
  <div>
    <span>WEBSITE</span>
    <strong>Customer</strong>
    <code>addToCart()</code>
  </div>
  <div>
    <span>BACK OFFICE</span>
    <strong>Associate</strong>
    <code>addToCart()</code>
  </div>
  <div>
    <span>MOBILE API</span>
    <strong>Mobile customer</strong>
    <code>addToCart()</code>
  </div>
</div>

<div class="domain-consumer-arrows" aria-hidden="true">
  <span>↓</span>
  <span>↓</span>
  <span>↓</span>
</div>

<div class="shared-domain-core">
  <strong>packages/commerce</strong>
  <span>schemas · outcomes · provider boundaries</span>
</div>

<div v-click class="domain-distribution-question">
  How does every experience get the same guarded domain?
</div>

<!--
Add to cart begins on the website, but the capability does not belong to the
website. A back-office associate may need to create or update a customer's
cart. A mobile application will call the same capability through an API.

If each experience rebuilds the workflow, the guardrails immediately drift:
different quantity rules, different unavailable-product behavior, and direct
provider calls in whichever app shipped last.

We already did the hard design work. The schema, typed outcomes, domain Cart,
and provider translations should become a shared product capability. Each
experience supplies its own delivery mechanism, but all three execute the same
domain operation.

That leaves a distribution question: how do we make the guarded domain easy to
consume from every experience? Put the applications and their domain packages
in one repository with explicit dependency edges.
-->

---
layout: default
title: The repository becomes a graph
class: turborepo-graph-slide
---

<div class="turborepo-graph-kicker">MONOREPO</div>

# The repository becomes a graph.

<p class="turborepo-graph-lede">
  Applications are the deployable edges. Domain packages are the shared center.
</p>

<div class="turborepo-graph-artwork">
  <img
    src="/assets/turborepo-package-graph.png"
    alt="Turborepo task graph connecting application tasks through a shared package"
  >
</div>

<div class="turborepo-graph-caption">
  Apps consume packages. Turborepo follows the edges.
</div>

<a class="turborepo-graph-source" href="https://vercel.com/blog/finishing-turborepos-migration-from-go-to-rust">
  Source: Vercel · Turborepo package and task graph
</a>

<!--
The monorepo is what makes the shared domain directly accessible. The web,
back-office, and API applications are independently deployable packages, while
packages/commerce owns the model and workflow they consume.

Turborepo is not the architecture. It reads the package graph created by those
dependencies and combines it with the task graph in turbo.json. That gives us
one executable feedback graph for build, typecheck, and test.

Keep the tooling explanation brief and move into the demo. If useful, show
`pnpm turbo build --affected`: Turbo compares the current branch through Git
and selects affected packages. The same graph gives it dependency-aware task
ordering and lets unchanged work come from cache.

The demo point is not a caching lesson. Change the shared commerce contract and
show that the repository can identify the experiences and checks touched by
that change.

Artwork source: Vercel's Turborepo migration article. Turborepo's current docs
describe the Package Graph as workspace dependency relationships and the Task
Graph as the configured relationships between tasks.
-->

---
layout: image
image: assets/durable-workflow.png
backgroundSize: contain
title: Important processes outlive the request
---

<!--
Registration crosses a customer, reviewer, identity provider, commerce
provider, email provider, multiple requests, and potentially multiple days.

No one provider owns the complete business process.
-->

---
layout: default
title: The workflow preserves business intent
class: workflow-code-slide
---

# The workflow is the company registration process.

<div class="workflow-beats">
  <span>Notify</span><i>→</i><span>Wait</span><i>→</i><span>Decide</span><i>→</i><span>Provision</span><i>→</i><span>Wait</span><i>→</i><span>Link</span>
</div>

```ts {1-8|10-17|19-27}
export async function registerCompanyWorkflow(
  input: RegistrationWorkflowInput
) {
  "use workflow"

  await notifyAwaitingApprovalStep(input)

  const decision = await createHook<RegistrationWorkflowDecision>({
    token: getRegistrationApprovalHookToken(input.registrationId),
  })

  if (decision.decision !== "approved") {
    const registration = await rejectRegistrationStep(input, decision)
    await notifyRejectedStep(input)
    return registration
  }

  const registration = await approveRegistrationStep(input, decision)
  await notifyApprovedStep(input)

  const invitation = await createHook<RegistrationInvitationEvent>({
    token: getRegistrationInvitationHookToken(registration.invitationId),
  })

  return invitation.event === "accepted"
    ? acceptInvitationStep(input, registration.invitationId, invitation)
    : registration
}
```

<!--
This is condensed from apps/api/workflows/register-company.ts.

The hook is a durable wait, not a worker sleeping. Temporary execution failure
can retry. Business rejection follows a typed branch. Repeated execution must
remain safe through domain idempotency.
-->

---
layout: two-cols-header
title: Demo II — A process that outlives the request
---

# Fail it. Resume it. Inspect it.

::left::

## Run the process

<ol class="!mt-5 !list-none space-y-3 !pl-0 text-[23px] leading-tight">
  <li class="!m-0 flex gap-4"><span class="w-8 shrink-0 font-mono text-blue-700">01</span><span>Submit a registration</span></li>
  <li class="!m-0 flex gap-4"><span class="w-8 shrink-0 font-mono text-blue-700">02</span><span>Observe the approval wait</span></li>
  <li class="!m-0 flex gap-4"><span class="w-8 shrink-0 font-mono text-blue-700">03</span><span>Approve as the reviewer</span></li>
  <li class="!m-0 flex gap-4"><span class="w-8 shrink-0 font-mono text-blue-700">04</span><span>Interrupt a provider step</span></li>
  <li class="!m-0 flex gap-4"><span class="w-8 shrink-0 font-mono text-blue-700">05</span><span>Retry and resume safely</span></li>
  <li class="!m-0 flex gap-4"><span class="w-8 shrink-0 font-mono text-blue-700">06</span><span>Inspect the final state</span></li>
</ol>

::right::

## Inspect the architecture

```text
packages/registration/programs/
  registration-onboarding.ts

apps/api/workflows/
  register-company.ts

apps/api/lib/registration/
  runtime.ts
```

<div class="mt-4 border-l-4 border-blue-600 pl-4 text-base text-slate-600">
  Business failure: branch · provider failure: retry · partial completion: resume · repeated execution: idempotent
</div>

<!--
Keep a recording of the complete workflow as fallback.

The demo closes the guardrail sequence: business intent remains visible and
recoverable across systems, time, and failure.
-->

---
layout: default
title: "Orchestrate answers: can we execute consistently across the ecosystem?"
class: dark-canvas
---

<div class="text-sm font-black tracking-[0.3em] text-cyan-200">ORCHESTRATE</div>

# Central decisions become reusable.<br>Local experiences remain adaptable.

<div class="mt-10 grid grid-cols-5 gap-3 text-center text-sm font-black">
  <div class="rounded-xl border border-white/25 bg-white/5 p-3">Web</div>
  <div class="rounded-xl border border-white/25 bg-white/5 p-3">Mobile</div>
  <div class="rounded-xl border border-white/25 bg-white/5 p-3">Admin</div>
  <div class="rounded-xl border border-white/25 bg-white/5 p-3">Partner portal</div>
  <div class="rounded-xl border border-white/25 bg-white/5 p-3">Campaigns</div>
</div>

<div class="my-4 text-center text-3xl text-cyan-200">↓</div>

<div class="rounded-2xl border-2 border-blue-300 bg-blue-400/10 p-5 text-center text-xl font-black">
  Shared domain capabilities · policies · contracts · workflows · design system
</div>

<div class="my-4 text-center text-3xl text-cyan-200">↓</div>

<div class="grid grid-cols-5 gap-3 text-center text-sm font-black">
  <div class="rounded-xl border border-white/20 bg-white/5 p-3">CMS</div>
  <div class="rounded-xl border border-white/20 bg-white/5 p-3">Commerce</div>
  <div class="rounded-xl border border-white/20 bg-white/5 p-3">Identity</div>
  <div class="rounded-xl border border-white/20 bg-white/5 p-3">Payments</div>
  <div class="rounded-xl border border-white/20 bg-white/5 p-3">Analytics</div>
</div>

<!--
Only now define the third stage fully.

Orchestration is the ability to apply shared capabilities, policies, and
processes across channels, teams, and providers without forcing every
experience to become identical.
-->

---
layout: image
image: assets/organized-composable.png
backgroundSize: contain
title: Next-Hydra
---

<!--
Next-Hydra supplies a reusable foundation: shared domain capabilities, explicit
provider boundaries, consistent contracts and outcomes, production workflows,
central policies with local flexibility, and one development model.
-->

---
layout: end
class: text-center
---

# Own the experience.

# Operate the product.

# Orchestrate the ecosystem.

<div class="mt-10 text-xl opacity-65">
  <a href="https://next-hydra.dev">next-hydra.dev</a>
</div>

<!--
Closing thesis:

Next-Hydra gives you the framework to orchestrate experiences on your terms—
your code, your architecture, and your technology choices.
-->
