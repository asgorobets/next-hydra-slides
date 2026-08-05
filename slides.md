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

<div class="absolute left-16 top-[154px] z-10 max-w-[820px]">
  <div class="text-sm font-extrabold tracking-[0.32em] text-[#8ea4ff]">
    NEXT HYDRA
  </div>

  <h1 class="mt-7 !max-w-[790px] !text-[72px] !font-bold !leading-[0.96] !tracking-[-0.035em] !text-white">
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
Timing: 0:00–2:00

Open on the vibe-coded storefront, not on this slide if the live demo is ready.
Let the audience inspect it and guess how long it took.

Do not reveal the technology immediately. The question creates the premise for
the rest of the talk.
-->

---
layout: statement
---

<div class="mt-8 text-3xl">
  Built in minutes
</div>

<div v-click class="mt-8 text-3xl">
  Vibe-coded with <a href="https://go.asgorobets.com/titan" target="_blank">v0.dev</a>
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
layout: image
image: assets/composable-capabilities.png
backgroundSize: contain
title: Composable changes the optimization
---

<!--
Timing: 13:00–14:30

A suite gives us one platform containing all of these capabilities. Composable changes what we optimize for.

Contentstack owns editorial content. commercetools owns the transactional commerce model. Algolia owns search and product discovery. Our internal systems remain the source of truth for inventory and order management.

We are no longer choosing one platform. We are choosing the best owner for each capability.

Do not present composability as inherently better. It trades suite coherence for provider choice and independent evolution.

Transition: This is the promise businesses are buying—the ability to keep changing those choices as the business changes.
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
class: no-footer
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
Hold on the first image: the business has a new digital experience to deliver, and someone has to turn that ambition into a production system.

[click] The providers supply excellent individual pieces. They do not supply the cross-provider architecture, operating model, or instruction manual.

This is where the composable tax begins: making independent capabilities behave like one coherent product.

Transition: And the pile of pieces is only the starting point. This is what you are actually expected to build.
-->

---
layout: default
title: Now build the castle
class: no-footer
---

<div class="flex h-full flex-col items-center justify-center pb-6">
  <div class="mb-3 text-sm font-extrabold uppercase tracking-[0.28em] text-cyan-300">
    The target
  </div>

  <h1 class="m-0 max-w-4xl text-center text-5xl font-black leading-[1.04]">
    Now build the castle.
  </h1>

  <div class="mt-10 flex h-64 w-[78%] flex-col items-center justify-center rounded-[2rem] border-2 border-dashed border-cyan-300/45 bg-white/[0.035] text-center shadow-[0_24px_80px_rgba(0,0,0,0.28)]">
    <div class="text-xs font-extrabold uppercase tracking-[0.3em] text-cyan-300/75">
      Visual placeholder
    </div>
    <div class="mt-4 text-3xl font-bold text-white/90">
      A giant, interconnected LEGO castle
    </div>
    <div class="mt-3 text-lg text-white/55">
      One experience · many dependent pieces · no instruction manual
    </div>
  </div>
</div>

<!--
The pile of pieces is not the outcome. The outcome is a complex digital experience where every tower, bridge, and doorway has to work together.

The individual pieces may be excellent. But someone still has to decide how the whole castle fits, how it changes, and how it stays standing.

This slide is a visual placeholder. Replace it later with the giant LEGO castle image.

Transition: Before I can assemble any of it, I have to make the first set of technology choices. Where do I start?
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

<!--
This is the first feeling composable creates: choice.

I can choose the framework, the rendering model, the CMS, the commerce engine, and the integration approach. But those choices are not independent. Every bet changes the shape of the system I will own.

The joke is that these names are not even choices on the same axis. React is a UI library. Next.js is an application framework. Drupal can be a CMS or a platform. The providers solve different parts of the problem.

The promise is freedom to choose. The tax is that I now own the consequences of all those choices working together.

Transition: Gartner has a name for what happens when an organization makes all these bets before it is ready to own the system.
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

<div class="mt-6 grid grid-cols-4 gap-3 text-center">
  <div class="col-span-4 rounded-lg border border-emerald-300/50 bg-emerald-300/10 p-3">
    Cached product shell
  </div>
  <div class="col-span-2 rounded-lg border border-blue-300/50 bg-blue-300/10 p-5">
    Product media<br><span class="text-sm opacity-70">cached content</span>
  </div>
  <div class="rounded-lg border border-violet-300/50 bg-violet-300/10 p-5">
    Price<br><span class="text-sm opacity-70">market + customer</span>
  </div>
  <div class="rounded-lg border border-amber-300/50 bg-amber-300/10 p-5">
    Account<br><span class="text-sm opacity-70">authenticated</span>
  </div>
  <div class="col-span-3 rounded-lg border border-white/20 p-4">
    Description and merchandising content
  </div>
  <div class="rounded-lg border border-rose-300/50 bg-rose-300/10 p-4">
    Inventory<br><span class="text-sm opacity-70">dynamic</span>
  </div>
</div>

<div v-click class="mt-4 text-center text-[26px] font-semibold text-cyan-200">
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

<div class="mt-11 grid grid-cols-5 border-y border-white/20 py-8 text-center">
  <div class="px-4">
    <div class="font-mono text-sm font-black text-yellow-300">01</div>
    <div class="mt-3 text-[23px] font-semibold leading-tight">React Server<br>Components</div>
  </div>
  <div class="border-l border-white/20 px-4">
    <div class="font-mono text-sm font-black text-yellow-300">02</div>
    <div class="mt-3 text-[23px] font-semibold leading-tight">Client<br>React</div>
  </div>
  <div class="border-l border-white/20 px-4">
    <div class="font-mono text-sm font-black text-yellow-300">03</div>
    <div class="mt-3 text-[23px] font-semibold leading-tight">Suspense &<br>streaming</div>
  </div>
  <div class="border-l border-white/20 px-4">
    <div class="font-mono text-sm font-black text-yellow-300">04</div>
    <div class="mt-3 text-[23px] font-semibold leading-tight">Server<br>Actions</div>
  </div>
  <div class="border-l border-white/20 px-4">
    <div class="font-mono text-sm font-black text-yellow-300">05</div>
    <div class="mt-3 text-[23px] font-semibold leading-tight">Cache<br>Components</div>
  </div>
</div>

<div v-click class="mt-10 text-center text-3xl">
  React composes UI, data, mutations, and rendering.
</div>

<div v-click class="mt-5 text-center text-xl text-white/65">
  Next.js supplies one full-stack programming model for that composition.
</div>

<!--
Timing: 24:00–25:30

This is why Next.js was chosen. Avoid turning the talk into an API reference for
cacheLife, cacheTag, or Server Actions.
-->

---
layout: default
title: One experience became many
class: no-footer dark-canvas
---

<div class="absolute inset-0 overflow-hidden bg-[#08006a]">
  <img src="/assets/frontend-prototype.png" class="absolute inset-y-0 left-0 h-full w-[58%] object-cover object-left-top" />
  <div class="absolute inset-y-0 left-0 w-[64%] bg-gradient-to-r from-transparent via-[#08006a]/20 to-[#08006a]"></div>
  <div class="absolute inset-y-0 right-0 w-[45%] bg-[#08006a]"></div>
  <div class="absolute inset-y-0 left-0 z-20 w-[6px] bg-yellow-400"></div>
</div>

<div class="absolute left-[61%] top-20 z-10 w-[34%]">
  <div class="text-sm font-black tracking-[0.26em] text-yellow-300">ONE EXPERIENCE</div>
  <div class="mt-3 text-[56px] font-black leading-[0.93]">became<br>many.</div>

  <div class="mt-8 space-y-3 text-xl">
    <div class="flex items-center gap-5 border-b border-white/20 pb-3"><span class="font-mono text-yellow-300">01</span><span>Storefront</span></div>
    <div v-click class="flex items-center gap-5 border-b border-white/20 pb-3"><span class="font-mono text-white/65">02</span><span>Dealer portal</span></div>
    <div v-click class="flex items-center gap-5 border-b border-white/20 pb-3"><span class="font-mono text-white/65">03</span><span>Customer account</span></div>
    <div v-click class="flex items-center gap-5 border-b border-white/20 pb-3"><span class="font-mono text-white/65">04</span><span>Whatever comes next</span></div>
  </div>
</div>

<!--
The Next.js demo explains why I chose the programming model. It does not answer the next product problem.

With one website, almost any code organization works. Then the business asks for a dealer portal, an account experience, a campaign site, or a new channel.

They serve different users, but they should still feel like the same company.

Transition: What should we actually share?
-->

---
layout: default
title: Share the experience, not the website
class: no-footer dark-canvas
---

<div class="absolute inset-0 overflow-hidden bg-black">
  <img src="/assets/frontend-prototype.png" class="h-full w-full scale-105 object-cover opacity-25 blur-[1px]" />
  <div class="absolute inset-0 bg-gradient-to-b from-black/55 via-black/70 to-black"></div>
  <div class="absolute inset-y-0 left-0 z-20 w-[6px] bg-yellow-400"></div>
</div>

<div class="absolute inset-x-20 top-24 z-10 text-center">
  <div class="text-sm font-black tracking-[0.28em] text-yellow-300">WHAT DO WE SHARE?</div>
  <div class="mt-5 text-[68px] font-black leading-[0.98]">The experience.</div>
  <div class="mt-2 text-[46px] font-bold leading-none text-white/55">Not the website.</div>

  <div v-click class="mx-auto mt-12 max-w-[920px] text-2xl text-white/75">
    Navigation <span class="mx-3 text-yellow-300">·</span> Product cards <span class="mx-3 text-yellow-300">·</span> Forms <span class="mx-3 text-yellow-300">·</span> Accessibility
  </div>

  <div v-click class="mx-auto mt-9 inline-block border-y border-yellow-300 px-12 py-3 text-3xl font-black tracking-[0.18em] text-yellow-300">
    DESIGN SYSTEM
  </div>
</div>

<!--
I do not want to copy the storefront. I want to reuse how our product looks and behaves: navigation, buttons, forms, product cards, accessibility, and brand rules.

That is the job of the design system. It is not a warehouse of generic components. It is the shared experience across all of our channels.

Transition: But a screen needs more than shared UI.
-->

---
layout: default
title: One screen, four systems
class: no-footer dark-canvas
---

<div class="absolute inset-0 overflow-hidden bg-black">
  <img src="/assets/product-page.png" class="absolute inset-y-0 left-0 h-full w-[72%] object-cover object-left" />
  <div class="absolute inset-y-0 left-0 w-[76%] bg-gradient-to-r from-black/75 via-transparent to-black"></div>
  <div class="absolute inset-y-0 right-0 w-[42%] bg-black"></div>
  <div class="absolute inset-y-0 left-0 z-20 w-[6px] bg-yellow-400"></div>
</div>

<div class="absolute left-20 top-20 z-10">
  <div class="text-sm font-black tracking-[0.26em] text-yellow-300">COMPOSABLE IN PRACTICE</div>
  <div class="mt-3 text-[62px] font-black leading-[0.98]">One<br>screen.</div>
</div>

<div class="absolute right-16 top-24 z-10 w-[360px]">
  <div class="text-sm font-black tracking-[0.26em] text-yellow-300">FOUR SYSTEMS</div>
  <div class="mt-9 space-y-5 text-2xl font-bold">
    <div class="border-b border-white/20 pb-3">CMS</div>
    <div v-click class="border-b border-white/20 pb-3">Commerce</div>
    <div v-click class="border-b border-white/20 pb-3">Identity</div>
    <div v-click class="border-b border-white/20 pb-3">Search</div>
  </div>
</div>

<!--
A page is not delivered by one system.

Content comes from the CMS. Products and prices come from commerce. The signed-in customer comes from identity. Search supplies discovery.

Each experience combines those systems differently. This is where composable becomes concrete.

Transition: The first integration is easy. The second reveals the cost.
-->

---
layout: default
title: Copy the screen. Copy the coupling.
---

<div class="absolute right-10 top-24 text-[150px] font-black leading-none text-white/[0.035]">COPY</div>

<div class="text-sm font-black tracking-[0.26em] text-yellow-300">THE SECOND EXPERIENCE</div>
<div class="mt-3 text-[54px] font-black leading-none">Copy the screen.<br><span class="text-white/55">Copy the coupling.</span></div>

<div class="mt-14 grid grid-cols-[1fr_auto_1fr_auto_1fr] items-end gap-7">
  <div>
    <div class="font-mono text-[72px] font-black leading-none text-yellow-300">01</div>
    <div class="mt-3 text-xl font-bold">Storefront</div>
    <div class="mt-1 text-sm text-white/50">one provider integration</div>
  </div>
  <div class="pb-8 text-4xl text-white/25">→</div>
  <div v-click>
    <div class="font-mono text-[72px] font-black leading-none">02</div>
    <div class="mt-3 text-xl font-bold">Portal</div>
    <div class="mt-1 text-sm text-white/50">integration copied</div>
  </div>
  <div v-click class="pb-8 text-4xl text-white/25">→</div>
  <div v-click>
    <div class="font-mono text-[72px] font-black leading-none text-rose-300">04</div>
    <div class="mt-3 text-xl font-bold">Next channels</div>
    <div class="mt-1 text-sm text-rose-200/70">four places to repair</div>
  </div>
</div>

<div v-click class="mt-10 border-l-4 border-rose-400 pl-5 text-2xl font-bold text-rose-200">One CMS change. Four repairs.</div>

<!--
For the first website, wiring Contentstack directly into the page feels efficient.

Then the second experience needs the same hero. Do we copy the query, the image mapping, and the link mapping? When the CMS model changes, how many screens do we repair?

Transition: We do not need a universal provider API. We need one place where provider-shaped data becomes product-shaped data.
-->

---
layout: default
title: Translate once. Render everywhere.
class: no-footer dark-canvas
---

<div class="absolute inset-0 overflow-hidden bg-[#08006a]">
  <div class="absolute inset-y-0 left-0 w-[49%] bg-[#050044]"></div>
  <img src="/assets/frontend-prototype.png" class="absolute inset-y-0 right-0 h-full w-[51%] object-cover object-center" />
  <div class="absolute inset-y-0 right-0 w-[51%] bg-gradient-to-r from-[#08006a]/65 via-transparent to-transparent"></div>
  <div class="absolute inset-y-0 left-0 z-20 w-[6px] bg-yellow-400"></div>
  <div class="absolute bottom-0 left-[49%] top-0 z-10 w-px bg-yellow-300/80"></div>
</div>

<div class="absolute left-16 top-16 z-10 w-[405px]">
  <div class="text-sm font-black tracking-[0.25em] text-yellow-300">PROVIDER CODE</div>
  <div class="mt-3 text-[52px] font-black leading-[0.96]">Translate<br>once.</div>

  <div class="mt-8 rounded-lg border border-yellow-300/30 bg-[#08006a]/95 p-4 font-mono text-[12px] leading-6">
    <span class="text-violet-300">const</span> data = readFragment(...)<br>
    <span class="text-violet-300">const</span> image = getNodesFromConnection(...)<br><br>
    <span class="text-violet-300">return</span> &lt;HeroSectionComponent<br>
    &nbsp;&nbsp;image={image}<br>
    &nbsp;&nbsp;ctaLinks={getLinkProps(data.cta)}<br>
    &nbsp;&nbsp;title={data.title ?? ""}<br>
    /&gt;
  </div>
</div>

<div class="absolute bottom-[74px] right-0 z-10 w-[51%] bg-[#08006a]/94 px-10 py-6 text-right">
  <div class="text-sm font-black tracking-[0.25em] text-yellow-300">SHARED PRODUCT UI</div>
  <div class="mt-2 text-[42px] font-black leading-none text-white">Render everywhere.</div>
</div>

<div v-click class="absolute left-[49%] top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 rotate-90 whitespace-nowrap bg-yellow-300 px-4 py-2 text-xs font-black tracking-[0.12em] text-black">
  CHANGE STOPS HERE
</div>

<!--
This is the practical split, using the real Hero adapter code.

The code on the left speaks Contentstack. It owns the fragment, reads provider output, and translates images, links, and rich text.

The UI on the right receives normal props and decides how the hero looks.

Replacing a provider is never free. We are not pretending we can swap Contentstack tomorrow with one configuration change. We are making sure a Contentstack change does not rewrite every hero, page, and experience.

Transition: Now let us see how this fits into the whole application.
-->

---
layout: image
image: assets/rendering-models.png
backgroundSize: contain
title: Composition moves into the application
---

<!--
Drupal and Magento put composition inside the platform.

With Next.js, composition moves into the application. React can combine UI, data, streaming, and mutations without giving up server rendering.

Transition: Once composition lives in our application, we need a clear way to keep provider details from spreading through it.
-->

---
layout: image
image: assets/rendering-layers.png
backgroundSize: contain
title: This is our UI architecture
---

<!--
Now we can name the jobs the audience has already seen.

The experience decides what appears on the page. Provider components get and translate CMS or commerce data. The design system renders the shared product UI.

The Product Collection is the best example: the editor chooses it in the CMS, commerce supplies the products, and the design system decides how they look.

Transition: We also want provider changes to fail in the smallest possible place.
-->

---
layout: default
title: Break one place. Not every screen.
---

<div class="text-sm font-black tracking-[0.26em] text-yellow-300">PLAN FOR CHANGE</div>
<div class="mt-3 text-[62px] font-black leading-[0.96]">Break one place.<br><span class="text-white/45">Not every screen.</span></div>

<div class="mt-14 flex items-center gap-6 whitespace-nowrap text-xl font-bold">
  <div class="text-yellow-300">CMS schema</div>
  <div class="text-white/25">→</div>
  <div class="relative border-b-2 border-rose-400 pb-2">
    typed fragment
    <div v-click class="absolute -right-5 -top-8 text-6xl font-black text-rose-400">×</div>
  </div>
  <div class="text-white/25">→</div>
  <div class="text-white/65">translator → shared UI → every experience</div>
</div>

<div v-click class="mt-14 max-w-[900px] border-l-4 border-yellow-300 pl-6 text-3xl font-bold leading-tight">
  TypeScript points to the repair<br><span class="text-white/55">before users ever see the break.</span>
</div>

<!--
This is the practical payoff of the typed GraphQL fragment.

When a CMS field changes, the compiler points to the query or translation that no longer works. We repair the provider-facing component before the change reaches every screen.

This is not abstraction for its own sake. It gives provider change a clear stopping point.

Transition: Let us prove it with one real experience change.
-->

---
layout: default
title: Demo I — Change one field. Follow the feature.
---

<div class="text-sm font-black tracking-[0.28em] text-yellow-300">DEMO I</div>
<div class="mt-3 text-[58px] font-black leading-[0.98]">Change one field.<br><span class="text-white/50">Follow the feature.</span></div>

<div class="mt-16 flex items-center justify-between font-mono text-[18px] font-bold">
  <span>LandingPage</span>
  <span class="text-yellow-300">→</span>
  <span>ComponentRenderer</span>
  <span class="text-yellow-300">→</span>
  <span>Hero adapter</span>
  <span class="text-yellow-300">→</span>
  <span>Shared Hero</span>
</div>

<div v-click class="mt-14 border-y border-white/20 py-5 text-center text-2xl font-bold">
  break <span class="mx-4 text-yellow-300">→</span> compiler points <span class="mx-4 text-yellow-300">→</span> repair <span class="mx-4 text-yellow-300">→</span> typecheck
</div>

<div v-click class="mt-9 text-center font-mono text-lg text-white/55">pnpm turbo typecheck --filter=web</div>

<!--
Follow one feature through the real code:
- packages/cms/components/pages/landing-page.tsx
- packages/cms/components/component-renderer.tsx
- packages/cms/components/blocks/hero-section.tsx
- packages/design-system/components/cms/blocks/hero-section.tsx

Start with the rendered landing page. Trace the Hero from the CMS fragment, through the translation, into ordinary design-system props.

Then show DynamicProductCollection: the CMS supplies the heading and category, commerce supplies products, and the shared ProductCollection renders them.

Break one GraphQL field, show the TypeScript diagnostic, restore it, and run the scoped Turbo type-check.

After the demo say: This looked like one UI change. It crossed the CMS, commerce, shared UI, website, and tests. Now the question is not only where the files live. It is how many people and repositories must coordinate to ship the change.

Transition: This is where Conway's Law matters.
-->

---
layout: default
title: Parse, don’t validate.
class: dark-canvas
---

<div class="absolute inset-0 overflow-hidden bg-[#08006a]">
  <div class="absolute -right-32 -top-40 h-[520px] w-[520px] rounded-full bg-yellow-300/10 blur-3xl"></div>
  <div class="absolute bottom-0 left-0 h-[7px] w-full bg-yellow-300"></div>
</div>

<div class="absolute left-16 top-14 z-10 text-sm font-black tracking-[0.28em] text-yellow-300">
  TYPE SAFETY AT THE BOUNDARY
</div>

<div class="absolute left-16 top-28 z-10 w-[980px]">
  <div class="text-[64px] font-black leading-[0.96] tracking-[-0.035em]">
    Parse, don’t validate.
  </div>

  <div class="mt-12 border-l-4 border-yellow-300 pl-8 text-[32px] font-semibold leading-[1.22] text-white/85">
    “The difference between <span class="text-white">validation</span> and
    <span class="text-white underline decoration-[#ff1a31] decoration-4 underline-offset-6">parsing</span><br>
    lies almost entirely in how information<br>
    is preserved.”
  </div>
</div>

<div class="absolute bottom-16 left-16 z-10 flex items-end gap-5">
  <div class="h-12 w-12 rounded-full border border-yellow-300/60 bg-yellow-300/10 text-center text-2xl font-black leading-[48px] text-white">AK</div>
  <div>
    <div class="text-lg font-bold text-white">Alexis King</div>
    <div class="mt-1 text-sm text-white/55"><em>Parse, don’t validate</em> · November 5, 2019</div>
    <div class="mt-1 font-mono text-[12px] text-yellow-300/75">lexi-lambda.github.io/blog/2019/11/05/parse-don-t-validate/</div>
  </div>
</div>

<!--
We often say validation, but a yes-or-no answer is not the real goal.

The goal is to turn less-structured, untrusted input into a more precise value and preserve what we learned. A schema gives us that value—or a structured failure—at the boundary.

Zod does this for server-action inputs. Effect Schema does it for form, HTTP, provider, and persisted data. Once parsing succeeds, the rest of the product works with trusted values instead of repeating defensive checks.

Source: Alexis King, “Parse, don’t validate,” November 5, 2019.
https://lexi-lambda.github.io/blog/2019/11/05/parse-don-t-validate/

Transition: We now know how code can preserve knowledge across a boundary. The next question is whether our team and repository structure make those boundaries easy to maintain.
-->

---
layout: default
title: "Conway's Law: code follows communication"
---

<div class="text-sm font-black tracking-[0.26em] text-yellow-300">CONWAY’S LAW</div>
<div class="mt-3 text-[54px] font-black leading-none">Code follows communication.</div>

<div class="mt-16 grid grid-cols-[1fr_1px_1fr] gap-14">
  <div class="text-white/45">
    <div class="text-sm font-black tracking-[0.2em]">MANY AUTONOMOUS TEAMS</div>
    <div class="mt-8 text-[46px] font-black leading-[1.05]">many owners<br>many repos</div>
    <div class="mt-6 text-lg">Optimize for independent change.</div>
  </div>
  <div class="bg-white/15"></div>
  <div v-click>
    <div class="text-sm font-black tracking-[0.2em] text-yellow-300">ONE PRODUCT TEAM</div>
    <div class="mt-8 text-[46px] font-black leading-[1.05]">one journey<br><span class="text-yellow-300">one source graph</span></div>
    <div class="mt-6 text-lg text-white/65">Runtime can be distributed.<br>Product ownership does not have to be.</div>
  </div>
</div>

<!--
This is not an argument that microservices are wrong. They are useful when separate teams need separate ownership.

But one full-stack product team is changing the CMS integration, commerce integration, shared UI, application, and tests together.

The code should make that whole change easy to see and prove.

Runtime services can still be distributed. Product ownership does not have to be.
-->

---
layout: default
title: The product is the unit of change
---

<div class="text-sm font-black tracking-[0.26em] text-yellow-300">MONOREPO</div>
<div class="mt-3 text-[58px] font-black leading-[0.98]">One product.<br><span class="text-white/45">One change graph.</span></div>

<div class="mt-14 grid grid-cols-2 gap-16">
  <div>
    <div class="border-b border-white/20 pb-3 text-sm font-black tracking-[0.2em] text-white/45">WHAT SHIPS</div>
    <div class="mt-6 text-[30px] font-bold leading-[1.55]">web · api · email<br>storybook · docs</div>
  </div>
  <div v-click>
    <div class="border-b border-yellow-300/50 pb-3 text-sm font-black tracking-[0.2em] text-yellow-300">WHAT THE PRODUCT SHARES</div>
    <div class="mt-6 text-[30px] font-bold leading-[1.55]">CMS · commerce · registration<br>design system · provider adapters</div>
  </div>
</div>

<!--
This is the monorepo pitch. It is not merely shared code.

A product team can change UI, API, product behavior, provider integrations, and tests as one coherent feature.

Apps are the things we run and ship. Packages are the product knowledge and integrations they share.

Distributed infrastructure does not require distributed product ownership.
-->

---
layout: default
title: One change. One feedback graph.
---

<div class="text-sm font-black tracking-[0.26em] text-yellow-300">TURBOREPO</div>
<div class="mt-3 text-[58px] font-black leading-[0.98]">One change.<br><span class="text-white/45">One feedback graph.</span></div>

<div class="mt-16 grid grid-cols-[auto_auto_1fr_auto_auto] items-center gap-8">
  <div class="font-mono text-[34px] font-black text-yellow-300">CHANGE</div>
  <div class="text-4xl text-white/25">→</div>
  <div class="grid grid-cols-3 gap-6 text-center font-mono text-[22px] font-bold">
    <div>^build</div>
    <div>typecheck</div>
    <div>test</div>
  </div>
  <div class="text-4xl text-white/25">→</div>
  <div class="font-mono text-[34px] font-black">BUILD</div>
</div>

<div class="mt-10 text-center font-mono text-lg text-white/45">"dependsOn": ["^build", "typecheck", "test"]</div>

<div v-click class="mt-10 border-t border-white/20 pt-6 text-center text-2xl font-bold">Follow the package graph. Reuse work that already passed.</div>

<!--
Do not teach Turbo flags here.

The architecture already says which packages depend on which. Turbo follows that graph to order upstream builds, type-checks, tests, and the final build.

Caching reuses work that has already been proven.

Turbo is not the architecture. It executes the architecture.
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
class: contract-slide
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

<div class="absolute bottom-20 left-20 right-20 border-t border-yellow-300/55 pt-4 text-center text-2xl font-semibold text-cyan-200">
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
layout: default
title: Helpful errors start as typed outcomes
class: typed-outcome-slide
---

# Helpful errors start as typed outcomes

<div class="mt-1 text-xl text-[#555577]">
  Map each expected failure to a message the customer can act on.
</div>

```ts twoslash {1-7|9-13|15-16}
import { Data } from "effect"

class EmailInUse extends Data.TaggedError("EmailInUse") {}
class CompanyExists extends Data.TaggedError("CompanyExists") {}
class ServiceUnavailable extends Data.TaggedError("ServiceUnavailable") {}

type RegistrationFailure = EmailInUse | CompanyExists | ServiceUnavailable

const messages = {
  EmailInUse: "Sign in with this email to continue.",
  CompanyExists: "Ask an administrator to invite you.",
  ServiceUnavailable: "Try again in a few minutes.",
} satisfies Record<RegistrationFailure["_tag"], string>

declare const failure: RegistrationFailure
const message = messages[failure._tag]
//    ^?
```

<div class="typed-outcome-caption">
  Typed failure <span>→</span> intentional message <span>→</span> useful recovery
</div>

<!--
The previous slide showed the anatomy of a useful error message. This is
where that specificity comes from.

These are expected product outcomes, not arbitrary exception strings. Effect's
tagged error classes give the UI a closed union of possible registration
failures.

The typed lookup table requires intentional copy for every tag. If we add
another failure mode, TypeScript points to this map until we decide what the
customer should see.

Walk the code in three beats: define the outcomes, map every tag, then point
to the inferred message type.

Transition: typed outcomes describe what can happen. The process still needs
capabilities that can produce those outcomes.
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

<div class="mt-13 grid grid-cols-4 border-y border-white/20 py-8 text-center">
  <div class="px-5">
    <div class="font-mono text-sm font-black text-yellow-300">01</div>
    <div class="mt-4 text-2xl font-semibold">Durable<br>waits</div>
  </div>
  <div class="border-l border-white/20 px-5">
    <div class="font-mono text-sm font-black text-yellow-300">02</div>
    <div class="mt-4 text-2xl font-semibold">Webhook<br>resumes</div>
  </div>
  <div class="border-l border-white/20 px-5">
    <div class="font-mono text-sm font-black text-yellow-300">03</div>
    <div class="mt-4 text-2xl font-semibold">Retries</div>
  </div>
  <div class="border-l border-white/20 px-5">
    <div class="font-mono text-sm font-black text-yellow-300">04</div>
    <div class="mt-4 text-2xl font-semibold">Idempotency</div>
  </div>
</div>

<div v-click class="mt-11 text-center text-2xl">
  The workflow engine preserves execution.
</div>

<div v-click class="mt-4 text-center text-2xl font-semibold text-yellow-300">
  The business model makes repetition safe.
</div>

<!--
Timing: 42:30–44:00

Do not claim that workflow durability automatically creates idempotency. Show
that approval retry, reused commerce state, and duplicate invitation acceptance
are product behaviors with tests.
-->

---
layout: default
title: The workflow is the company registration process
class: workflow-code-slide
---

# The workflow is the company registration process

<div class="workflow-beats">
  <span>Create</span><i>→</i><span>Wait</span><i>→</i><span>Resume</span><i>→</i><span>Provision</span><i>→</i><span>Invite</span>
</div>

```ts {1-4|9-14|25-26|18-22}
const registration = await submitRegistrationForReview(input)
await start(registerCompanyWorkflow, [{
  registrationId: String(registration.id),
}])

export async function registerCompanyWorkflow(input: WorkflowInput) {
  "use workflow"

  await notifyAwaitingApprovalStep(input) // request received email

  const decision = await createHook<ApprovalDecision>({
    token: approvalToken(input.registrationId),
  }) // workflow suspends here

  if (decision.decision !== "approved")
    return rejectRegistrationStep(input, decision)

  const approved = await approveRegistrationStep(input, decision)
  // provisions commerce account + owner invitation

  await notifyApprovedStep(input) // email with invitation link
  return approved
}

// approval endpoint resumes the suspended workflow
await resumeHook(approvalToken(registrationId), decision)
```

<!--
This is a shortened slice of the production implementation across the API
handler, workflow, and registration onboarding program.

Walk it in the click order, not source order:

1. The request validates and creates an awaiting-approval Registration, then
starts the workflow. The request itself can finish.
2. The workflow sends the request-received notifications and awaits a typed
approval hook. Call this a durable wait, not a worker sleeping.
3. The approval endpoint calls resumeHook with the same deterministic token.
4. Execution continues. approveRegistrationStep provisions the Commerce account
and issues the owner invitation. notifyApprovedStep sends the approved email
with the invitation link.

The rejection branch is intentionally present but not the focus of this pass.

Production sources:
- apps/api/lib/registration/http.ts
- apps/api/app/registrations/[[...rest]]/route.ts
- apps/api/workflows/register-company.ts
- packages/registration/programs/registration-onboarding.ts

Transition: because these steps are named in the language of the business, the
same workflow gives us an observable business timeline.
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

<ol class="!mt-5 !list-none space-y-3 !pl-0 text-[25px] leading-tight">
  <li class="!m-0 flex gap-4"><span class="w-8 shrink-0 font-mono text-yellow-300">01</span><span>Submit a registration</span></li>
  <li class="!m-0 flex gap-4"><span class="w-8 shrink-0 font-mono text-yellow-300">02</span><span>Observe the approval wait</span></li>
  <li class="!m-0 flex gap-4"><span class="w-8 shrink-0 font-mono text-yellow-300">03</span><span>Approve as the reviewer</span></li>
  <li class="!m-0 flex gap-4"><span class="w-8 shrink-0 font-mono text-yellow-300">04</span><span>Observe provisioning</span></li>
  <li class="!m-0 flex gap-4"><span class="w-8 shrink-0 font-mono text-yellow-300">05</span><span>Resume through invitation acceptance</span></li>
  <li class="!m-0 flex gap-4"><span class="w-8 shrink-0 font-mono text-yellow-300">06</span><span>Inspect the final event log</span></li>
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

<div class="mt-4 border-l-4 border-yellow-300 pl-4 text-base text-white/65">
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
