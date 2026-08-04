---
theme: default
title: "Composable without the tax"
info: |
  NextHydra and the return of the single programming model.
  A reference architecture for production-grade composable commerce.
author: "Alexei Gorobet"
layout: cover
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
layout: intro
---
Alexei Gorobet
Director of Engineering @ JAKALA


---
layout: image

# the image source
image: assets/product-page.png
---

---
layout: image

# the image source
image: assets/rendering-models.png
---

---
layout: image

# the image source
image: assets/domain-modeling.png
---

---
layout: image

# the image source
image: assets/error-best-practices.jpeg
---

# How long do you think this took to build?

<div class="mt-10 text-xl opacity-70">
  A complete, polished commerce storefront
</div>

<!--
Timing: 0:00–2:00

Open on the vibe-coded storefront, not on this slide if the live demo is ready.
Let the audience inspect it and guess how long it took.

Do not reveal the technology immediately. The question creates the premise for
the rest of the talk.
-->

---
layout: statement
---

# Minutes.

<div v-click class="mt-8 text-3xl">
  Vibe-coded with Vite.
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
layout: default
---

# The product iceberg

<div class="mt-6 flex justify-center">
  <div class="rounded-xl border border-cyan-300 bg-cyan-300/15 px-18 py-5 text-3xl font-bold">
    UI
  </div>
</div>

<div class="my-5 flex items-center gap-4 text-sm uppercase tracking-widest opacity-60">
  <div class="h-px flex-1 bg-cyan-200"></div>
  <span>production starts here</span>
  <div class="h-px flex-1 bg-cyan-200"></div>
</div>

<div class="grid grid-cols-4 gap-3 text-center text-sm">
  <div class="rounded-lg border border-white/15 p-3">Product requirements</div>
  <div class="rounded-lg border border-white/15 p-3">Data modeling</div>
  <div class="rounded-lg border border-white/15 p-3">Authentication</div>
  <div class="rounded-lg border border-white/15 p-3">Authorization</div>
  <div class="rounded-lg border border-white/15 p-3">Security</div>
  <div class="rounded-lg border border-white/15 p-3">Transactions</div>
  <div class="rounded-lg border border-white/15 p-3">Migrations</div>
  <div class="rounded-lg border border-white/15 p-3">Workflows</div>
  <div class="rounded-lg border border-white/15 p-3">Caching & rendering</div>
  <div class="rounded-lg border border-white/15 p-3">Observability</div>
  <div class="rounded-lg border border-white/15 p-3">Testing</div>
  <div class="rounded-lg border border-white/15 p-3">Operations</div>
</div>

<!--
Timing: 4:00–8:00

Use the generated iceberg visual here later if desired. This schematic keeps
the deck runnable without external assets.

The product is everything below the waterline: the parts that make a plausible
UI safe to operate and evolve.
-->

---
layout: cover
class: text-center
---

# Composable without the tax.

## NextHydra and the return of the single programming model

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
layout: default
---

# The Drupal way

```mermaid {theme: 'neutral', scale: 0.72}
flowchart LR
  Drupal["Drupal programming model"]
  Content["Content & fields"]
  Theme["Theme & rendering"]
  Modules["Modules"]
  Permissions["Users & permissions"]
  Storage["Storage & migrations"]
  Events["Hooks & events"]
  Operations["Cron & queues"]

  Drupal --- Content
  Drupal --- Theme
  Drupal --- Modules
  Drupal --- Permissions
  Drupal --- Storage
  Drupal --- Events
  Drupal --- Operations
```

<div class="mt-3 text-center text-xl text-cyan-200">
  One extension model. One vocabulary. One expected way to proceed.
</div>

<!--
Timing: 10:00–11:30

The developer is not inventing how the theme connects to content, permissions,
storage, or extension points. They are programming the product in a shared
language.
-->

---
layout: default
---

# Magento reached the same comfort differently

```mermaid {theme: 'neutral', scale: 0.7}
flowchart TB
  Capability["Business capability / extension"]
  Storefront["Storefront"]
  Admin["Admin UI"]
  Services["Services & dependency injection"]
  Domain["Domain events & workflows"]
  Persistence["Persistence & schema"]

  Capability --> Storefront
  Capability --> Admin
  Capability --> Services
  Capability --> Domain
  Capability --> Persistence
```

<div class="mt-3 text-center text-xl text-cyan-200">
  A capability travels vertically through one integrated platform.
</div>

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
  <div class="rounded-xl border border-amber-300/50 p-5">Email</div>
  <div class="rounded-xl border border-rose-300/50 p-5">Observability</div>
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
layout: default
---

# The experience layer inherits the integration tax

```mermaid {theme: 'dark', scale: 0.64}
flowchart LR
  UX["Experience layer"]
  CMS["CMS"]
  Commerce["Commerce"]
  Auth["Identity"]
  Email["Email"]
  Payment["Payments"]
  Data["Shared data?"]
  Flags["Feature flags"]
  Obs["Observability"]

  UX <--> CMS
  UX <--> Commerce
  UX <--> Auth
  UX <--> Email
  UX <--> Payment
  UX <--> Data
  UX <--> Flags
  UX <--> Obs
  Auth -. identity mapping .-> Commerce
  Commerce -. events .-> Email
  Payment -. callbacks .-> Commerce
  CMS -. personalization .-> Flags
  Obs -. correlation .-> Auth
```

<div class="mt-2 text-center text-lg text-amber-300">
  Code organization · ownership · security · shared state · retries · tracing
</div>

<!--
Timing: 14:30–16:00

The so-called frontend becomes an experience and integration layer. It must now
answer the production questions previously answered by the platform.
-->

---
layout: default
---

# The North Star

```mermaid {theme: 'neutral', scale: 0.68}
flowchart TB
  subgraph Product["The product"]
    Experiences["Experiences"]
    Capabilities["Packaged business capabilities"]
    Model["Domain model"]
    Experiences --> Capabilities --> Model
  end

  CMS["CMS provider"] --> Capabilities
  Commerce["Commerce provider"] --> Capabilities
  Auth["Identity provider"] --> Capabilities
  Email["Email provider"] --> Capabilities
  Obs["Observability"] --> Capabilities
```

<div class="mt-3 text-center text-3xl text-cyan-200">
  Composable at the edges. Coherent at the center.
</div>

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

Use the generated PDP/PPR visual here later if desired.

Break the misconception that a React application must be a client-rendered
popcorn UI. Show the outcome first; explain the primitives next.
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
layout: default
---

# Structured content becomes product UI

```mermaid {theme: 'neutral', scale: 0.72}
flowchart LR
  Page["LandingPage"] --> Renderer["ComponentRenderer"]
  Renderer --> CMSAdapter["CMS block adapter"]
  CMSAdapter --> Hero["Design-system Hero"]
  Renderer --> CollectionAdapter["CMS collection adapter"]
  CollectionAdapter --> Products["Commerce ProductCollection"]
  CMS["Contentstack data"] --> CMSAdapter
  CMS --> CollectionAdapter
  Commerce["Commerce data"] --> Products
```

<div class="mt-4 text-center text-xl text-cyan-200">
  Provider-shaped content stops at the adapter boundary.
</div>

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

```mermaid {theme: 'neutral', scale: 0.75}
flowchart LR
  Schema["CMS GraphQL schema"] --> Fragment["Typed component fragment"]
  Fragment --> Adapter["Mapping adapter"]
  Adapter --> Props["Design-system props"]
  Props --> Pixels["Rendered component"]
```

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
layout: default
zoom: 0.82
---

# Registration is a shared business process

```mermaid {theme: 'neutral', scale: 0.72}
sequenceDiagram
  actor Customer
  participant Web
  participant Workflow
  actor Reviewer
  participant Commerce
  participant Identity
  participant Email

  Customer->>Web: Submit company registration
  Web->>Workflow: Start registration process
  Workflow->>Email: Notify reviewer
  Workflow-->>Workflow: Wait for approval
  Reviewer->>Workflow: Approve registration
  Workflow->>Commerce: Provision company account
  Workflow->>Identity: Create owner invitation
  Workflow->>Email: Send approval and invitation
  Workflow-->>Workflow: Wait for invitation event
  Identity->>Workflow: Resume via webhook
  Workflow->>Commerce: Link accepted identity
```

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
layout: default
---

# The process asks for capabilities

```mermaid {theme: 'neutral', scale: 0.68}
flowchart LR
  Process["Registration programs"]

  Process --> Registrations["Registrations"]
  Process --> Accounts["CommerceAccounts"]
  Process --> Invitations["Invitations"]
  Process --> Identities["IdentityUsers"]
  Process --> Emails["RegistrationEmails"]

  Registrations --> Store["Versioned storage"]
  Accounts --> CT["Commercetools"]
  Invitations --> WorkOS["WorkOS"]
  Identities --> WorkOS
  Emails --> Resend["Resend"]
```

<div class="mt-4 text-center text-xl text-cyan-200">
  The program declares what it needs. The application selects who provides it.
</div>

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

Use the generated workflow visual or a real workflow event log if available.
Keep Sentry and telemetry as supporting evidence, not a catalog of tools.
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
layout: default
---

# One feature crosses the whole product

```mermaid {theme: 'neutral', scale: 0.68}
flowchart LR
  Web["apps/web"] --> API["apps/api"]
  API --> Registration["packages/registration"]
  Registration --> Commerce["commerce adapter"]
  Registration --> Auth["identity adapter"]
  Registration --> Email["email adapter"]
  Registration --> Tests["domain + integration tests"]
  Turbo["Turborepo task graph"] -. validates .-> Web
  Turbo -. validates .-> API
  Turbo -. validates .-> Registration
```

<div class="mt-5 text-center text-2xl text-cyan-200">
  The customer journey—not the provider—is the unit of delivery.
</div>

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
