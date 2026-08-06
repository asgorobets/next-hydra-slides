# Next Hydra presentation

Slidev deck introducing Next Hydra, its composable-commerce goals, architectural decisions, and end-to-end Registration demo.

The deck is a 45-slide, code-driven architecture story organized around three
stages: owning an experience, operating it as a product, and orchestrating it
across channels, teams, and providers. Own establishes how cheap presence has
become; Operate grows from purpose-built CMS and commerce platforms into DXP
suites; composability then transfers cross-provider coherence to the product
team. The technical body demonstrates the guardrails Next-Hydra deliberately
puts back.

The presentation preserves its visual and comic narrative beats while using
current Next-Hydra code for Next.js composition, TypeScript and GraphQL
contracts, runtime schemas, domain capabilities, typed outcomes, Effect,
Turborepo, and durable workflows.

## Run

```bash
pnpm install
pnpm run dev
```

Open http://127.0.0.1:3030.

## Slidev MCP

The running dev server exposes Slidev's MCP tools at
`http://localhost:3030/__mcp`. Project-scoped configuration for Codex and Cursor
is included in `.codex/config.toml` and `.cursor/mcp.json`.

Start the dev server, then restart Codex or Cursor so the client discovers the
server. Cursor may also ask you to approve the project MCP server.

## Verify

```bash
pnpm run typecheck
pnpm run build
```

## Reusable material

The existing Effect demos under `demos/` and `snippets/` are intentionally retained for the type-safety and errors-as-values section.
