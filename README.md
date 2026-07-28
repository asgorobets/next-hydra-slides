# Next Hydra presentation

Slidev deck introducing Next Hydra, its composable-commerce goals, architectural decisions, and end-to-end Registration demo.

The deck is currently a 22-slide, code-driven architecture story. It follows one product experience through server composition, typed GraphQL contracts, provider translation, domain policy, validated commands, typed failures, durable workflows, and coordinated multi-app delivery. Next Hydra is revealed as one executable realization of those decisions before the demo.

## Run

```bash
pnpm install
pnpm run dev
```

Open http://127.0.0.1:3030.

## Verify

```bash
pnpm run typecheck
pnpm run build
```

## Reusable material

The existing Effect demos under `demos/` and `snippets/` are intentionally retained for the type-safety and errors-as-values section.
