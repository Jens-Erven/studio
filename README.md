# Studio monorepo

Next.js (**16**), **Tailwind CSS v4**, **shadcn/ui** in a Turborepo + pnpm workspace. Inner packages use the `@workspace/*` scope (`ui`, `blocks`, shared configs).

## Quick start

```bash
pnpm install
pnpm dev
```

Runs all `dev` tasks; target one app:

```bash
pnpm exec turbo run dev --filter=web
```

## Docs

| Doc | Purpose |
|-----|---------|
| [apps/README.md](apps/README.md) | Per-client apps, naming, Turbo filters |
| [docs/BLOCKS.md](docs/BLOCKS.md) | shadcn / shadcn.studio blocks: **one app** vs **`packages/blocks`** for all apps |
| [docs/THEMING.md](docs/THEMING.md) | tweakcn / `brand.css` layered on `globals.css` |
| [docs/HANDOFF.md](docs/HANDOFF.md) | **`turbo prune`** export → client-owned repo |

Handoff README template for the client archive: [docs/templates/CLIENT_README.md](docs/templates/CLIENT_README.md).

## Packages

- **`packages/ui`** — shadcn components, [`globals.css`](packages/ui/src/styles/globals.css), PostCSS preset (`@workspace/ui/postcss.config`).
- **`packages/blocks`** — reusable marketing sections built from `@workspace/ui` (Hero, feature grid, shared studio blocks). See [docs/BLOCKS.md](docs/BLOCKS.md).

## Scaffold a new client app

```bash
pnpm scaffold:client -- acme-marketing
pnpm install
pnpm exec turbo run dev --filter=acme-marketing
```

## Adding shadcn primitives

Run from repo root (_example_ installs into the UI package):

```bash
pnpm dlx shadcn@latest add card -c apps/web
```

## Adding blocks (one app vs shared)

- **One app:** `pnpm dlx shadcn@latest add @ss-blocks/<name> -c apps/<your-app>`
- **All apps:** `pnpm dlx shadcn@latest add @ss-blocks/<name> -c packages/blocks` then re-export from `packages/blocks/src/index.ts`

Details: [docs/BLOCKS.md](docs/BLOCKS.md).

```tsx
import { Button } from "@workspace/ui/components/button";
import { HeroSplit, TestimonialsComponent18 } from "@workspace/blocks";
```

## Commands

```bash
pnpm lint
pnpm typecheck
pnpm build
```
