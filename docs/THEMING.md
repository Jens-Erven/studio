# Themes (Tailwind v4 + tweakcn)

Canonical design tokens live in [`packages/ui/src/styles/globals.css`](../packages/ui/src/styles/globals.css): `@theme inline`, `:root`, and `.dark` define the shadcn-compatible CSS variables the components expect.

## Per-client overrides

1. **Generate** a palette in [tweakcn](https://tweakcn.com) (or another OKLCH-friendly tool) targeting the same variable names shadcn uses (`--primary`, `--background`, `--radius`, sidebar tokens, charts, etc.).
2. **Paste** only the variable blocks into the **app’s** stylesheet, not into `packages/ui`, so each client stays isolated:
   - Prefer [`apps/<your-app>/styles/brand.css`](../apps/web/styles/brand.css).
3. **Import order** in `app/layout.tsx`:
   - `@workspace/ui/globals.css` first (base tokens + Tailwind),
   - then `./styles/brand.css` (overrides).

Higher specificity and later import means brand values win without forking the UI package.

## Shared reference

[`packages/ui/src/styles/themes/_example-brand.override.css`](../packages/ui/src/styles/themes/_example-brand.override.css) shows the shape of an override file (commented). Copy the pattern into a client `brand.css` when onboarding.

## Tailwind content

[`globals.css`](../packages/ui/src/styles/globals.css) uses `@source` to scan:

- all `apps/**/*.tsx` files,
- everything under `packages/ui`,
- everything under `packages/blocks`.

Adding a new workspace package with JSX means extending `@source` there if you introduce another package with Tailwind class names.
