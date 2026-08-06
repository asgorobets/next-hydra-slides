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
layout: section
title: The guardrails we chose to put back
---

# Demo.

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
title: Helpful errors start as typed outcomes
class: typed-outcome-slide
---

# Design every outcome.

```tsx {1-7|9-18}
export type RegistrationFormResult =
  | { readonly status: "submitted"; readonly registrationId: string }
  | InvalidFormActionResult<
      RegistrationFormFieldPath,
      RegistrationFormFieldErrorCode,
      RegistrationFormValidationErrorCode
    >

const result = await submit(values)

switch (result.status) {
  case "submitted":
    return
  case "invalid":
    setReactHookFormActionErrors(form, result, actionErrorMessages)
    return
  default:
    result satisfies never
}
```

<div class="typed-outcome-caption">
  Closed outcome <span>→</span> exhaustive handling <span>→</span> useful recovery
</div>

<!--
This is the actual Registration form contract and exhaustive UI handling.

A production contract defines what can happen, not only what success looks
like. Adding another result state forces the UI to decide how customers recover.
-->

---
layout: two-cols-header
title: Turborepo distributes the model coherently
class: tiny-code
---

# The monorepo is the distribution system.

::left::

## Product surface

```text
apps/
  web
  api
  email
  storybook
  docs

packages/
  registration
  commerce
  cms
  design-system
  observability
  testing
```

::right::

## Feedback graph

```json
{
  "tasks": {
    "build": {
      "dependsOn": [
        "^build",
        "typecheck",
        "test"
      ],
      "outputs": [".next/**"]
    },
    "typecheck": {
      "dependsOn": ["^typecheck"]
    },
    "test": {
      "dependsOn": ["^test"]
    }
  }
}
```

<!--
The product language serves several applications. Apps are the things we ship.
Packages carry shared capabilities, contracts, policies, provider adapters, and
tests.

Turbo executes the dependency graph already expressed by the architecture.
-->

---
layout: default
title: One change. One feedback graph.
---

<div class="text-sm font-black tracking-[0.28em] text-blue-700">TURBOREPO PROOF</div>

# Change a shared contract. Follow the impact.

<div class="mt-14 grid grid-cols-[auto_auto_1fr_auto_auto] items-center gap-8">
  <div class="font-mono text-[32px] font-black text-blue-700">CHANGE</div>
  <div class="text-4xl text-blue-300">→</div>
  <div class="grid grid-cols-3 gap-5 text-center font-mono text-[20px] font-bold">
    <div class="rounded-xl border border-blue-200 bg-blue-50 p-4">typecheck</div>
    <div class="rounded-xl border border-blue-200 bg-blue-50 p-4">test</div>
    <div class="rounded-xl border border-blue-200 bg-blue-50 p-4">build</div>
  </div>
  <div class="text-4xl text-blue-300">→</div>
  <div class="font-mono text-[32px] font-black">SHIP</div>
</div>

<div v-click class="mt-11 grid grid-cols-2 gap-5 font-mono text-[17px]">
  <div class="rounded-xl border border-blue-200 bg-blue-50 p-5">
    pnpm turbo typecheck --filter=web
  </div>
  <div class="rounded-xl border border-blue-200 bg-blue-50 p-5">
    pnpm turbo build --affected
  </div>
</div>

<div v-click class="mt-8 text-center text-xl font-bold text-blue-700">
  Atomic change. Scoped proof. Cached work.
</div>

<!--
Demonstrate a shared contract change and show which applications are affected.
The important outcome is fast proof across the whole product, not a lesson in
Turbo flags.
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
