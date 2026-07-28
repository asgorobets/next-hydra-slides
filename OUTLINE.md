# Suite DX. Composable freedom.

Working subtitle: **How Next Hydra turns provider choice into a product platform**

## Promise

We want the integrated developer experience of a commerce suite without requiring every product decision to follow one commerce platform's technology and lifecycle.

The presentation follows the architectural pressure created by that promise. It begins with the value of traditional commerce frameworks, moves into the responsibility composable architecture transfers to the product team, and then traces how Next Hydra answers that pressure in checked-in code.

## Presentation rule

- Treat Magento fairly: it is modular, and its horizontal modules are powerful.
- Show the suite/composable decision as a trade, not a maturity ladder.
- Use checked-in Next Hydra code for implementation claims.
- Label requirement maps and possible future decompositions explicitly.
- Use compiler or runtime evidence when discussing type safety and boundaries.
- Leave utility inventory and framework teaching to the demo.

## Slide sequence

### Act I — Why composable creates an architecture problem

1. **Suite DX. Composable freedom.**
   The goal is not composability by itself. We want the integrated development experience of a suite and the product freedom of best-of-breed providers.

2. **Why commerce suites won**
   A Magento module can participate horizontally in storefront, admin, persistence, services, events, and other modules through one extension and lifecycle model.

3. **The platform also becomes the shape of every change**
   The same framework primitives participate in maintenance, upgrades, product work, and the agent feedback loop. A local product experiment can require understanding the complete framework slice before it can run.

4. **Composable flips the responsibility**
   Provider choice and independent evolution are gained. One model, runtime, and extension lifecycle are lost. The product team now owns the integration architecture.

5. **Next.js is the first primitive—not a commerce framework**
   Next.js provides routes, RSC, Server Actions, caching, streaming, functions, and deployment boundaries. CMS, Commerce, Identity, and Search provide domain capabilities. The missing product platform is ours to design.

### Act II — Build one product page and watch the problems appear

6. **The product page we need to compose**
   Use the annotated PDP as a requirement map for CMS/Commerce ownership and cache/stream volatility. State explicitly that this is not the current PDP data path.

7. **First pass: get the content and the product**
   In the route, fetch CMS promotions and the Commerce product by slug in parallel, then render one page. `getProductBySlug` is checked in; `getPromotions` is the small PDP query we would expose over the existing CMS PageQuery and HeroSection fields.

8. **But “the product” depends on the store**
   Show the checked-in `getProductBySlug`: locale resolves store context; currency and distribution channel choose the price; supply channels choose inventory; store key and product selections decide which variants belong in this store.

9. **Soon the route speaks both provider languages**
   Use the actual CMS PageQuery/HeroSection and Commerce ProductPage field names to show what happens if raw provider results reach the route and UI. A provider field change now edits product code outside that integration.

10. **Stop provider data at the module boundary**
    CMS turns CMS fields into `PromotionContent`. Commerce already turns a Commercetools projection into `ProductDetailsDTO` with `reshapeProductPage`. The route composes those two models without knowing either provider's storage shape.

### Act III — Commands expose deeper application pressure

11. **The giant integration script appears on Add to cart**
    Use the actual Server Action: boundary schema, store context, cart lookup/creation, cookie, mutation, policies, failure translation, and response presentation accumulate in one function.

12. **Next Hydra already validates and returns errors as values**
    Show the real Zod contract, next-safe-action boundary, and `ActionResult`. Be honest that several distinct failures still collapse into `UNKNOWN`.

13. **Business rules already have a policy seam**
    Show the real `CartPolicy`, validation context, and violations. Deepening proceeds responsibility by responsibility instead of requiring an up-front rewrite.

14. **Registration shows the deeper architecture already in the repo**
    Use the real Effect program to show success, typed failures, and required capabilities. Registration is evidence of the ADR-backed direction; Commerce is not presented as already migrated.

15. **The application chooses the providers**
    Use the actual `registrationLayer`: Commercetools, WorkOS, Resend, Sentry, market policy, and VAT validation are assembled in `apps/api`, outside the domain program.

16. **When the request ends, the workflow keeps the process alive**
    Use the checked-in registration workflow and approval/invitation hooks. Effect programs own decisions and capabilities; durable workflow owns waits and resumption.

### Act IV — Show the resulting platform

17. **The monorepo holds an architecture in evolution**
    Show real app boundaries, the established Commerce service/repository/mapper architecture, the newer Registration Effect architecture, provider packages, Turborepo, and Vercel primitives.

18. **Demo: trace one change through the boundaries**
    Read path: PDP route → service → GraphQL → mapper → UI. Write path: contract → action → policy → result. Program path: Effect → capabilities → Layer. Time path: workflow step → approval hook → invitation hook.

## Details intentionally left to the demo

- gql.tada editor diagnostics and query evolution;
- Effect language-service output and more detailed error handling;
- better-result, tRPC, and oRPC alternatives;
- HTTP adapters and Server Action presentation mapping;
- observability, tests, package utilities, and provider inventory;
- possible future separation such as domain-only Commerce plus Next.js and provider adapters.

## Closing line

> Compose providers at the edge. Keep product code ours.
