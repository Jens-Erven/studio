# Apps in this monorepo

## Naming

Use one Next.js app per engagement or product surface:

- `{client}-{surface}` — e.g. `acme-marketing`, `acme-app`
- Keep `package.json` **`name`** identical to the folder name (required for `turbo prune --scope=...`).

Starter reference implementation: **`web`**. Copy it or scaffold a sibling app from the root:

```bash
pnpm scaffold:client -- acme-marketing
pnpm install
pnpm exec turbo run dev --filter=acme-marketing
```

## Turborepo filters

Common commands (from repo root):

```bash
# Dev one app
pnpm exec turbo run dev --filter=web

# Lint / typecheck / build the whole graph (default)
pnpm lint
pnpm typecheck
pnpm build

# Only an app and its workspace deps
pnpm exec turbo run build --filter=web...
```

The `...` suffix includes upstream workspace packages (`@workspace/ui`, `@workspace/blocks`, etc.).

## Environment

Each app keeps its own `.env.local` (gitignored). Ship an `.env.example` next to that app when handing a project to a client — see [docs/HANDOFF.md](../docs/HANDOFF.md).

## shadcn / blocks CLI (`-c`)

The **`-c`** flag selects which **`components.json`** drives install paths (Tailwind CSS entry, aliases, registries).

- **Primitives** (e.g. `card`): `pnpm dlx shadcn@latest add card -c apps/<this-app>` → files under `@workspace/ui` as configured.
- **Blocks only for this app:** use the same **`-c apps/<this-app>`** with a registry item (e.g. `@ss-blocks/...`).
- **Blocks for every app:** install with **`-c packages/blocks`** and import from `@workspace/blocks` — see [docs/BLOCKS.md](../docs/BLOCKS.md).
