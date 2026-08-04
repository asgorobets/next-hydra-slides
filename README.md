# Next Hydra presentation

Slidev deck introducing Next Hydra, its composable-commerce goals, architectural decisions, and end-to-end Registration demo.

The deck is currently a 22-slide, code-driven architecture story. It follows one product experience through server composition, typed GraphQL contracts, provider translation, domain policy, validated commands, typed failures, durable workflows, and coordinated multi-app delivery. Next Hydra is revealed as one executable realization of those decisions before the demo.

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
