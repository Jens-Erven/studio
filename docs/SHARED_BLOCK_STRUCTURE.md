# Shared Block Structure Guide

This guide defines the default structure for reusable blocks in `@workspace/blocks`.

## Goal

Keep block code readable, scalable, and consistent across future components.

## Standard folder template

```txt
packages/blocks/src/components/own/
  <block-name>-01/
    index.tsx
    types.ts
    constants.ts                  # optional
    components/
      <child-name>/
        index.tsx
        types.ts
```

Example:

```txt
packages/blocks/src/components/own/featured-projects-01/
  index.tsx
  types.ts
  constants.ts
  components/
    featured-project-card/
      index.tsx
      types.ts
```

## Conventions

- **File naming**
  - Main block: `index.tsx`
  - Child component: `components/<child-name>/index.tsx`
  - Types: `types.ts` near the component they belong to
  - Reusable defaults: `constants.ts` (only when needed)
- **Symbol naming**
  - Components: `PascalCase`
  - Props: `<ComponentName>Props`
  - Data items: `<ComponentName>Item`
- **Exports**
  - Re-export all public block APIs from the block `index.tsx`
  - Re-export block entry points from `packages/blocks/src/index.ts`
  - Apps import only from `@workspace/blocks`

## Type ownership rules

- Put section-level types in block `types.ts`.
- Put child-only types in child `types.ts`.
- Do not place app-specific content types in `@workspace/blocks`; keep them in app `lib/content.ts`.

## Constants guidelines

Use `constants.ts` for:

- style presets (palettes, variants)
- fallback values
- reusable numeric limits

Avoid `constants.ts` when values are used only once.

## Build checklist for new shared blocks

1. Create block folder with `index.tsx` and `types.ts`.
2. Move repeated defaults into `constants.ts` when reused.
3. Extract non-trivial inner UI into child component folders.
4. Keep child types colocated with child components.
5. Export from block `index.tsx`.
6. Export from `packages/blocks/src/index.ts`.
7. Use block from app as thin wrapper + app-owned content object.

