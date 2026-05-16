# `@workspace/blocks`

Composed UI sections (marketing blocks, dashboards snippets, etc.) built on **`@workspace/ui`**.

Install **shared** registry blocks into this package from the repo root:

```bash
pnpm dlx shadcn@latest add @ss-blocks/<slug> -c packages/blocks
```

Re-export public components from **`src/index.ts`**. Full workflow, registries, and “one app vs everyone” rules: [**docs/BLOCKS.md**](../../docs/BLOCKS.md).
