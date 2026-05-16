# Blocks & shadcn CLI (primitives vs sections)

This monorepo separates **low-level UI** (`@workspace/ui`) from **composed sections** (`@workspace/blocks`). The [shadcn/ui CLI](https://ui.shadcn.com/docs/cli) and third-party registries (e.g. [shadcn/studio](https://shadcnstudio.com)) install into the right place via **which `components.json` you pass** with **`-c`**.

## Primitives (buttons, card, carousel, …)

Always land in **`packages/ui`** when you point the CLI at an app whose `components.json` maps the `ui` alias to `@workspace/ui/components` (all apps in this repo do).

```bash
pnpm dlx shadcn@latest add card -c apps/web
```

Typical import:

```tsx
import { Card } from "@workspace/ui/components/card";
```

## Composed blocks: one app vs everyone

| Goal | Use `-c` | Where files go | Import in apps |
|------|----------|----------------|----------------|
| **Single client / one Next app** | `apps/<slug>` (e.g. `apps/gilles-technics`) | That app’s `components/…` (plus shared primitives in `packages/ui`) | `@/components/…` or relative paths under that app |
| **Shared by several apps** | `packages/blocks` | `packages/blocks/src/components/…` | `import { … } from "@workspace/blocks"` (re-export from [`packages/blocks/src/index.ts`](../packages/blocks/src/index.ts)) |

### App-only block

```bash
pnpm dlx shadcn@latest add @ss-blocks/some-block -c apps/gilles-technics
```

Use when the layout is **not** reused elsewhere.

### Monorepo-wide block

```bash
pnpm dlx shadcn@latest add @ss-blocks/some-block -c packages/blocks
```

Then:

1. Run **`pnpm install`** if the CLI added npm dependencies.
2. **Re-export** the public component(s) from `packages/blocks/src/index.ts` so consumers only import `@workspace/blocks`.
3. If the registry also ships a **demo route** (`registry:page` → `app/...`), the CLI may create **`packages/blocks/app/...`**. That folder is **not** a deployable Next app—**delete it** or move the example into a real app under `apps/<name>/app/...`.

## Third-party registries (shadcn/studio)

Namespaces like `@ss-blocks` / `@shadcn-studio` must be listed in the **`components.json`** for the target you pass to **`-c`**.

This repo already adds them on:

- [`apps/web/components.json`](../apps/web/components.json) (and other apps as needed)
- [`packages/blocks/components.json`](../packages/blocks/components.json)

See [shadcn/ui: namespaced registries](https://ui.shadcn.com/docs/registry/namespace) and [Shadcn Studio CLI](https://shadcnstudio.com/docs/getting-started/how-to-use-shadcn-cli).

Free blocks index: [shadcnstudio.com/blocks/free](https://shadcnstudio.com/blocks/free).

## What’s already in `@workspace/blocks`

Besides hand-written sections (`HeroSplit`, `FeatureGrid`, …), shared studio-style blocks can live under:

`packages/blocks/src/components/shadcn-studio/blocks/...`

Import from the package root:

```tsx
import { TestimonialsComponent18, type TestimonialItem } from "@workspace/blocks";
```

## Requirements

- Apps that render `@workspace/blocks` need **`@workspace/blocks`** in `dependencies` and **`transpilePackages`** including `@workspace/blocks` (already set on generated apps).
- Tailwind scans **`packages/blocks`** via `@source` in [`packages/ui/src/styles/globals.css`](../packages/ui/src/styles/globals.css).
