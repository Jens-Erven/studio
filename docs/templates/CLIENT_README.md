# `<PROJECT_NAME>`

Next.js application generated from the Studio monorepo (`turbo prune`). Shared **primitives** live in `packages/ui`; composed **sections** (hero, testimonials, grids, …) live in `packages/blocks` and are imported with `from "@workspace/blocks"` when this project opted into shared blocks.

## Requirements

- Node.js `>=20`
- [pnpm](https://pnpm.io) `9.x` (see root `package.json` `packageManager`)

## Setup

```bash
pnpm install
pnpm exec turbo run dev --filter=<APP_PACKAGE_NAME>
```

Replace `<APP_PACKAGE_NAME>` with this app’s `package.json` `name` field.

## Build

```bash
pnpm exec turbo run build
```

Artifacts: Next.js output under `apps/<APP_FOLDER>/.next` (app folder name matches your package layout in this export).

## Theme

Client-specific tokens live under the app’s `styles/brand.css` (imported after `@workspace/ui/globals.css`). Regenerate with tweakcn and paste OKLCH variables there.

## Environment

Copy `.env.example` to `.env.local` where applicable and document every variable for your hosting provider.

---

_Maintainer note: fill `<PROJECT_NAME>`, `<APP_PACKAGE_NAME>`, and deployment steps before delivery._
