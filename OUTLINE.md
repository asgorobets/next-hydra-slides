Journey with Typescript

# Background with next-hydra and ecommerce project needs

1. Started Next.js project, framework has no opinions about implementation, started rolling my own architecture:
  - Strict Typescript
  - Result types
  - Domain entities
  - Repositories / Services

Topics:
- Typed errors and defects

2. Result types are cool, but what about the network boundary?

- Result types internally, seams and Zod at boundary
- What about converting errors to messages in UI?

Topics:
- Schema

3. Services
- Testable business logic separately from retrieval (repo and service patterns)
- What worked, what didn't
- Mocking loses Types
- Inability to test with one service mocked and other services real

Topics: 
- Services and Layers
- Layers merging and runtime

4. Developer experience
- Branded types
- Composability (declarative retry, Effect.all, concurrency)
- Scopes
- Tooling (LSP, vitest)