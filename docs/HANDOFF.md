# Handing a project to a client

Goal: they receive a **standalone git repository** with only their Next.js app and the minimal shared packages (typically `@workspace/ui` and, if used, `@workspace/blocks`), plus shared eslint/tsconfig — not your entire private studio with other clients.

If their app imports **`@workspace/blocks`**, `turbo prune` keeps that package in the export graph automatically (no extra flags). Shared vs app-only blocks is covered in [BLOCKS.md](./BLOCKS.md).

## Recommended: `turbo prune`

From the **monorepo root**, after `pnpm install` and a green `pnpm build`:

```bash
pnpm exec turbo prune web --out-dir=out-export
```

Replace `web` with the **exact `name` field** from that app’s [`package.json`](../apps/web/package.json) (e.g. `acme-marketing` if you scaffolded that slug).

This writes `out-export/` containing:

- a trimmed `package.json` and `pnpm-lock.yaml` for the subgraph,
- only the packages that app depends on.

Inside the export:

```bash
cd out-export
pnpm install
pnpm exec turbo run build
```

(Optional) Run `pnpm lint` and `pnpm typecheck` from the **original** repo root before pruning; the same scripts should work inside the pruned tree.

### Push to the client’s GitHub

1. Initialize git in `out-export` (or copy its contents into their empty repo).
2. Commit and push to **their** remote.
3. Attach deployment notes (Vercel project linked to that repo, env vars, domain).

## README for the client bundle

Copy [`docs/templates/CLIENT_README.md`](templates/CLIENT_README.md) into the pruned repo as `README.md`, then fill placeholders (app name, Node version, deploy target).

## Flattening to a single-folder Next app

Some clients want **one** Next project with no `packages/*`. That requires a one-off script (moving `packages/ui` sources into `components/ui`, rewriting imports, collapsing configs). Defer until you have a concrete request; `turbo prune` covers most handoffs.
