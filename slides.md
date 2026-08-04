---
theme: default
title: "Composable without the tax"
info: |
  NextHydra and the return of the single programming model.
  A reference architecture for production-grade composable commerce.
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
  sans: Inter
  mono: JetBrains Mono
defaults:
  layout: default
---

Composable without the tax

Alexei Gorobet
Director of Engineering @ JAKALA

---
layout: image-right
image: assets/frontend-prototype.png
backgroundSize: contain
---
# How long do you think this took to build?

<!--
Timing: 0:00–2:00

Open on the vibe-coded storefront, not on this slide if the live demo is ready.
Let the audience inspect it and guess how long it took.

Do not reveal the technology immediately. The question creates the premise for
the rest of the talk.
-->

---
layout: image-right
image: assets/frontend-prototype-with-chat.png
backgroundSize: contain
---
# How long do you think this took to build?

<div class="mt-8 text-3xl">
  Minutes
</div>

<div v-click class="mt-8 text-3xl">
  Vibe-coded with <a href="https://v0.dev">v0.dev</a>
</div>

<div v-click class="mt-10 text-2xl text-amber-300">
  And the UI is not the difficult part.
</div>
<!--
Timing: 2:00–4:00

The conclusion is not that AI is impressive. The conclusion is that the cost
of producing a plausible UI has collapsed.

Transition: If UI is becoming cheap, what still makes a product expensive?
-->

---
layout: image
image: assets/product-iceberg.png
backgroundSize: contain
title: The product iceberg
---

<!--
Timing: 4:00–8:00

The UI is only the tip of the iceberg

The product is everything below the waterline: the parts that make a plausible
UI safe to operate and evolve.
-->

---
layout: cover
class: text-center
---

# Composable without the tax.

<div class="mt-10 opacity-65">
  Production-grade digital commerce with provider freedom
</div>

<!--
Timing: 8:00–8:30

Reveal the actual title only after establishing the problem.
-->

---
layout: statement
---

# Suites did more than bundle features.

<div v-click class="mt-10 text-3xl text-cyan-200">
  They supplied an architect.
</div>

<!--
Timing: 8:30–10:00

Drupal and Magento communities spent years deciding how content, extensions,
permissions, storage, UI, events, and operations should fit together.

The suite's hidden product was coherence.
-->

---
layout: image
image: assets/the-drupal-way.png
backgroundSize: contain
title: The Drupal way
---

<!--
Timing: 10:00–11:30

The developer is not inventing how the theme connects to content, permissions,
storage, or extension points. They are programming the product in a shared
language.
-->

---
layout: image
image: assets/the-magento-way.png
backgroundSize: contain
title: The Magento way
---

<!--
Timing: 11:30–13:00

This is intentionally simplified for a Drupal audience. The point is that
Drupal was not alone: other mature platforms also delivered a deeply integrated
programming model.
-->

---
layout: default
---

# Composable changes the optimization

<div class="mt-10 grid grid-cols-5 gap-4 text-center">
  <div class="rounded-xl border border-violet-300/50 p-5">CMS</div>
  <div class="rounded-xl border border-blue-300/50 p-5">Commerce</div>
  <div class="rounded-xl border border-emerald-300/50 p-5">Identity</div>
  <div class="rounded-xl border border-amber-300/50 p-5">Marketing</div>
  <div class="rounded-xl border border-rose-300/50 p-5">Search</div>
  <div class="rounded-xl border border-rose-300/50 p-5">Analytics</div>
</div>

<div v-click class="mt-12 text-center text-3xl">
  Choose the best capability for each job.
</div>

<div v-click class="mt-7 text-center text-2xl text-amber-300">
  But who makes them one product?
</div>

<!--
Timing: 13:00–14:30

Do not present composability as inherently better. It trades suite coherence
for provider choice and independent evolution.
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
Timing: 14:30–15:00

This is the promise businesses are buying: option value.

Choose the capability that fits today. Replace or evolve it tomorrow. Let content, commerce, search, and identity move at different speeds without committing the whole digital foundation to one vendor ecosystem.

The promise is not “more vendors.” It is the freedom to keep choosing the best fit as the business changes.

Source: Predicts 2024: Composable Modularity Shapes the New Digital Foundation
https://www.gartner.com/en/documents/5083331

Transition: But that freedom has an organizational prerequisite.
-->

---
layout: default
title: "You are the architect"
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
    <h2 class="text-2xl font-semibold leading-tight text-amber-200">
      These are the pieces to put together—<br>
      but there is no instruction manual.
    </h2>
    <img
      src="/assets/composable-architect-no-instructions.png"
      alt="The same architect standing over a pile of building bricks without instructions"
      class="w-full rounded-2xl border border-white/15 object-cover shadow-2xl"
    >
  </div>
</div>

<!--
Hold on the first image: the business has a new digital experience to deliver,
and someone has to turn that ambition into a production system.

[click] The providers supply excellent individual pieces. They do not supply
the cross-provider architecture, operating model, or instruction manual.

This is where the composable tax begins: making independent capabilities behave
like one coherent product.

Transition: Gartner has a name for what happens when the organization is not
ready to own that responsibility.
-->

---
layout: quote
title: "The warning: composable regret"
---

# “Organizations that try to adopt composable commerce without first building the required digital maturity may experience failure and ‘composable regret.’”

<div class="mt-9 text-xl opacity-65">
  Gartner research by Mike Lowndes · 2024
</div>

<!--
Timing: 15:00–15:30

Composable regret is not proof that modularity was the wrong goal. It appears when an organization buys the architecture before building the capability to operate it.

Provider lock-in may be reduced, but integration, contracts, reliability, security, observability, and coordinated change now belong to your teams.

Source: Quick Answer: Is Your Organization Ready for Composable Commerce?
https://www.gartner.com/en/documents/5946207

Transition: This is what insufficient coherence looks like in practice.
-->

---
layout: image
image: assets/spagetti-composable.png
backgroundSize: contain
title: The experience layer inherits the integration tax
---

<!--
Timing: 15:30–16:00

The so-called frontend becomes an experience and integration layer. It must now
answer the production questions previously answered by the platform.
-->
---

# How do we win?

<!--

Give some background about how you're thinking of the ideal model, what you have to build. Introduce the north star
-->

---
layout: image
image: assets/organized-composable.png
backgroundSize: contain
title: The North Star
---

<!--
Timing: 16:00–17:30

The product model and business capabilities are central. Providers are
infrastructure at explicit boundaries.

Transition: What development model makes that product center real?
-->

---
layout: two-cols-header
---

# Conway's Law is an architectural input

::left::

## Many autonomous teams

<div class="mt-6 rounded-xl border border-white/20 p-5">
  Team boundaries<br>
  ↓<br>
  Service boundaries<br>
  ↓<br>
  Repository boundaries
</div>

::right::

## One full-stack product team

<div class="mt-6 rounded-xl border border-cyan-300/50 bg-cyan-300/10 p-5">
  Customer journey<br>
  ↓<br>
  Product capabilities<br>
  ↓<br>
  One source graph
</div>

<div class="col-span-2 mt-6 text-center text-xl opacity-75">
  Systems tend to mirror the communication structures that create them.
</div>

<!--
Timing: 17:30–19:00

This is not an argument that microservices are wrong. They optimize autonomy
for organizations made of autonomous teams.

Microservices describe runtime boundaries. Polyrepos describe source ownership.
One does not require the other.
-->

---
layout: two-cols-header
---

# The product is the unit of change

::left::

```text
apps/
  web
  api
  email
  storybook
  docs

packages/
  cms
  commerce
  registration
  design-system
  commerce-commercetools
  auth-workos
  observability
```

::right::

<div class="mt-5 text-2xl">
  One product
</div>

<v-clicks>

- Multiple experiences
- Multiple deployables
- Explicit package boundaries
- Shared contracts and tests
- One navigable change graph

</v-clicks>

<div v-click class="mt-8 text-xl text-cyan-200">
  Distributed infrastructure does not require distributed product ownership.
</div>

<!--
Timing: 19:00–20:30

This is the monorepo pitch. It is not merely shared code.

A product team can change UI, API, domain behavior, provider adapters, and tests
as one coherent feature. The same topology gives coding agents the contracts and
feedback needed to work across those boundaries safely.
-->

---
layout: two-cols-header
---

# Make the architecture executable

::left::

```json {2-5}
{
  "build": {
    "dependsOn": ["^build", "typecheck", "test"]
  }
}
```

::right::

## Turborepo supplies the feedback graph

<v-clicks>

- Order tasks by package dependency
- Validate the packages a change reaches
- Cache work that has already been proven
- Give local development and CI one task model

</v-clicks>

<div class="col-span-2 mt-8 text-center text-2xl text-cyan-200">
  Turborepo is not the architecture. It executes the architecture.
</div>

<!--
Timing: 20:30–21:30

Do not teach Turbo flags. Establish the role it plays, then prove it during the
demos with scoped type-checking and tests.
-->

---
layout: section
---

# Part I

## Composing the Experience

<div class="mt-8 opacity-65">
  Rendering · composition · typed data boundaries
</div>

<!--
Timing: 21:30–22:00
-->

---
layout: default
---

# A page is not static or dynamic

<div class="mt-7 grid grid-cols-4 gap-4 text-center">
  <div class="col-span-4 rounded-xl border border-emerald-300/50 bg-emerald-300/10 p-4">
    Cached product shell
  </div>
  <div class="col-span-2 rounded-xl border border-blue-300/50 bg-blue-300/10 p-7">
    Product media<br><span class="text-sm opacity-65">cached content</span>
  </div>
  <div class="rounded-xl border border-violet-300/50 bg-violet-300/10 p-7">
    Price<br><span class="text-sm opacity-65">market + customer</span>
  </div>
  <div class="rounded-xl border border-amber-300/50 bg-amber-300/10 p-7">
    Account<br><span class="text-sm opacity-65">authenticated</span>
  </div>
  <div class="col-span-3 rounded-xl border border-white/20 p-5">
    Description and merchandising content
  </div>
  <div class="rounded-xl border border-rose-300/50 bg-rose-300/10 p-5">
    Inventory<br><span class="text-sm opacity-65">dynamic</span>
  </div>
</div>

<div v-click class="mt-6 text-center text-2xl text-cyan-200">
  Each component has its own lifetime.
</div>

<!--
Timing: 22:00–24:00

The next slide makes these lifetimes concrete on one product page.

Break the misconception that a React application must be a client-rendered
popcorn UI. Show the outcome first; explain the primitives next.
-->

---
layout: image
image: assets/product-page.png
backgroundSize: contain
title: Component lifetimes on a product page
---

<!--
Walk the audience from the prerendered shell through the dynamic holes, then
finish on the mutation and targeted refresh path.
-->

---
layout: default
---

# One programming model across the page

<div class="mt-10 grid grid-cols-5 gap-3 text-center">
  <div class="rounded-xl border border-cyan-300/50 p-5">React Server<br>Components</div>
  <div class="rounded-xl border border-cyan-300/50 p-5">Client<br>React</div>
  <div class="rounded-xl border border-cyan-300/50 p-5">Suspense &<br>streaming</div>
  <div class="rounded-xl border border-cyan-300/50 p-5">Server<br>Actions</div>
  <div class="rounded-xl border border-cyan-300/50 p-5">Cache<br>Components</div>
</div>

<div v-click class="mt-12 text-center text-3xl">
  React composes UI, data, mutations, and rendering boundaries.
</div>

<div v-click class="mt-7 text-center text-xl opacity-70">
  Next.js restores an opinionated full-stack model around that composition.
</div>

<!--
Timing: 24:00–25:30

This is why Next.js was chosen. Avoid turning the talk into an API reference for
cacheLife, cacheTag, or Server Actions.
-->

---
layout: image
image: assets/rendering-models.png
backgroundSize: contain
title: Where does composition happen?
---

<!--
Use the Drupal side as familiar ground, then show that composition moves into
the application without giving up caching, streaming, or mutations.
-->

---
layout: image
image: assets/rendering-layers.png
backgroundSize: contain
title: Structured content becomes product UI
---

<!--
Timing: 25:30–27:30

The CMS component is not necessarily the UI component. The adapter declares
its data, reads provider output, and maps it into stable design-system props.

The dynamic product collection shows that CMS and commerce can coexist in one
React tree without becoming the same domain.
-->

---
layout: default
---

# Make the content boundary executable

<div class="mt-9 grid grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] items-center gap-3 text-center text-sm">
  <div class="rounded-xl border border-white/20 p-5">CMS GraphQL<br>schema</div>
  <div class="text-2xl text-cyan-200">→</div>
  <div class="rounded-xl border border-white/20 p-5">Typed component<br>fragment</div>
  <div class="text-2xl text-cyan-200">→</div>
  <div class="rounded-xl border border-white/20 p-5">Mapping<br>adapter</div>
  <div class="text-2xl text-cyan-200">→</div>
  <div class="rounded-xl border border-cyan-300/50 bg-cyan-300/10 p-5">Design-system<br>props</div>
</div>

<div class="mt-8 grid grid-cols-2 gap-6">
  <div class="rounded-xl border border-white/20 p-5">
    <div class="font-bold">Schema changes</div>
    <div class="mt-2 opacity-70">Fields, nullability, unions, relationships</div>
  </div>
  <div class="rounded-xl border border-cyan-300/50 bg-cyan-300/10 p-5">
    <div class="font-bold">Compiler feedback</div>
    <div class="mt-2 opacity-70">The invalid query or mapping fails before production</div>
  </div>
</div>

<div v-click class="mt-6 text-center text-2xl text-cyan-200">
  Part I types the data contract.
</div>

<!--
Timing: 27:30–29:00

Present gql.tada as supporting evidence, not the slide subject. The production
promise is that authored content and rendered UI have a verifiable boundary.
-->

---
layout: two-cols-header
---

# Demo I — A typed experience change

::left::

## Follow the feature

1. Render the landing page or PDP
2. Trace `LandingPage`
3. Enter `ComponentRenderer`
4. Inspect one CMS adapter
5. Arrive at the design system

::right::

## Prove the boundary

1. Reveal an invalid GraphQL field
2. Show the TypeScript diagnostic
3. Restore the field
4. Run the scoped Turbo type-check

```bash
pnpm turbo typecheck --filter=web
```

<!--
Timing: 29:00–34:00

Useful paths:
- packages/cms/components/pages/landing-page.tsx
- packages/cms/components/component-renderer.tsx
- packages/cms/components/blocks/hero-section.tsx

Prewarm the Turbo cache before the talk. Keep a screenshot or recording of the
rendering outcome and compiler diagnostic as a fallback.
-->

---
layout: statement
---

# Rendering ends with a response.

<div v-click class="mt-10 text-4xl text-amber-300">
  Business processes do not.
</div>

<!--
Timing: 34:00–35:00

Part I describes a request that returns a page. Part II describes a process that
can continue across people, providers, requests, and days.
-->

---
layout: section
---

# Part II

## Orchestrating the Business Process

<div class="mt-8 opacity-65">
  Outcomes · capabilities · durability · observable state
</div>

<!--
Timing: 35:00–35:30
-->

---
layout: image
image: assets/durable-workflow.png
backgroundSize: contain
title: Registration is a shared business process
---

<!--
Timing: 35:30–38:00

Multiple actors, apps, and providers participate. None of those providers owns
the complete business process.

Ask: If no provider owns it, where does the process live?
-->

---
layout: statement
---

# The process belongs to the product.

<div v-click class="mt-10 text-3xl text-cyan-200">
  Not to the CMS. Not to commerce. Not to identity.
</div>

<div v-click class="mt-8 text-2xl opacity-75">
  Provider code fulfills capabilities at the boundary.
</div>

<!--
Timing: 38:00–39:00

This is the domain-center North Star applied to transactional behavior.
-->

---
layout: two-cols-header
---

# Type the behavior, not only the data

::left::

## Part I — Data contracts

- Schema fields
- Query results
- Adapter inputs
- Component props

::right::

## Part II — Behavioral contracts

- Valid states
- Expected outcomes
- Transition conflicts
- Operational failures
- Required capabilities

<div class="col-span-2 mt-8 text-center text-3xl text-cyan-200">
  Types protect the business process.
</div>

<!--
Timing: 39:00–40:30

This is why type safety appeared early and now returns with more significance.

Separate expected product outcomes from provider failures and unexpected
defects. Do not teach Effect error-channel syntax in detail.
-->

---
layout: full
title: Error states help users recover
---

<div class="h-full w-full bg-[#dfe5eb] flex items-center justify-center">
  <img src="/assets/error-best-practices.jpeg" class="h-full w-full object-contain" alt="An error message annotated with what happened, why it happened, reassurance, recovery, and a way out">
</div>

<!--
Use this as the customer-facing consequence of typed failure states: the
application can say what happened, preserve what succeeded, and offer recovery.
-->

---
layout: image
image: assets/domain-modeling.png
backgroundSize: contain
title: The process asks for capabilities
---

<!--
Timing: 40:30–42:30

This is dependency inversion at the useful level for this audience.

Effect supplies typed requirements and Layer-based composition in NextHydra,
but manual injection or another DI library could express the same principle.
The principle matters more than the mechanism.
-->

---
layout: default
---

# Some processes must outlive the request

<div class="mt-12 grid grid-cols-4 gap-4 text-center">
  <div class="rounded-xl border border-cyan-300/50 p-6">
    Durable waits
  </div>
  <div class="rounded-xl border border-cyan-300/50 p-6">
    Webhook resumes
  </div>
  <div class="rounded-xl border border-cyan-300/50 p-6">
    Retries
  </div>
  <div class="rounded-xl border border-cyan-300/50 p-6">
    Idempotency
  </div>
</div>

<div v-click class="mt-12 text-center text-2xl">
  The workflow engine preserves execution.
</div>

<div v-click class="mt-5 text-center text-2xl text-amber-300">
  The business model makes repetition safe.
</div>

<!--
Timing: 42:30–44:00

Do not claim that workflow durability automatically creates idempotency. Show
that approval retry, reused commerce state, and duplicate invitation acceptance
are product behaviors with tests.
-->

---
layout: two-cols-header
---

# Observable in the language of the business

::left::

```text
registration.submitted
registration.awaiting_approval
registration.approved
commerce_account.provisioned
invitation.issued
invitation.awaiting_acceptance
identity.linked
```

::right::

<div class="mt-4 text-2xl">
  An event log answers:
</div>

<v-clicks>

- What happened?
- What is waiting?
- Which actor owns the next step?
- Which provider failed?
- Can the process resume safely?

</v-clicks>

<!--
Timing: 44:00–45:00

The workflow visual has already established the event stream. Keep Sentry and
telemetry as supporting evidence, not a catalog of tools.
-->

---
layout: two-cols-header
---

# Demo II — A process that outlives the request

::left::

## Run the process

1. Submit a registration
2. Observe the approval wait
3. Approve as the reviewer
4. Observe provisioning
5. Resume through invitation acceptance
6. Inspect the final event log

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

<div class="mt-5 text-sm opacity-65">
  Finish with one retry or idempotency test—not a live provider failure.
</div>

<!--
Timing: 45:00–49:00

If the full invitation flow is too slow, simulate the webhook and narrate the
external handoff. Keep a recording of the complete workflow as a fallback.

Test evidence:
packages/registration/programs/registration-onboarding.test.ts
-->

---
layout: image
image: assets/organized-composable.png
backgroundSize: contain
title: One feature crosses the whole product
---

<!--
Timing: 49:00–50:00

This is the monorepo callback. The same feature crosses experiences, domain
logic, adapters, workflow code, and tests while remaining one navigable change.

Human and coding-agent contributors use the same compiler, task graph, and test
feedback.
-->

---
layout: statement
---

# Precomposed, not precommitted.

<div class="mt-10 text-2xl opacity-75">
  Source-owned defaults · explicit seams · one production path today
</div>

<div v-click class="mt-8 text-2xl text-cyan-200">
  Change providers by changing a boundary—not by rebuilding the architecture.
</div>

<!--
Timing: 50:00–51:00

NextHydra is not a universal abstraction service and does not ship every
possible provider adapter. It supplies a production-grade starting path and
shows where future provider changes belong.

The ShadCN analogy can be spoken here: you own the code, but the architecture is
already composed.
-->

---
layout: statement
---

# The tools are evidence.

<div class="mt-10 flex justify-center gap-6 text-xl opacity-75">
  <span>Next.js</span>
  <span>TypeScript</span>
  <span>GraphQL</span>
  <span>Effect</span>
  <span>Workflow</span>
  <span>Turborepo</span>
</div>

<div v-click class="mt-12 text-3xl text-cyan-200">
  Coherent product delivery is the product.
</div>

<!--
Timing: 51:00–51:30

None of these technologies is the thesis. Together they are repository-backed
evidence for a single product programming model.
-->

---
layout: end
class: text-center
---

# Composable at the edges.

# Coherent at the center.

<div class="mt-10 text-xl opacity-65">
  NextHydra
</div>

<!--
Timing: 51:30–52:00, then questions.

Return to the opening iceberg:
- AI made the visible UI cheap.
- Composable providers made capabilities selectable.
- NextHydra restores the architecture that lets a product team change those
  capabilities safely together.

Optional final line:
The point is not that these tools are individually magic. The point is that
someone has already made them speak one product language.
-->
