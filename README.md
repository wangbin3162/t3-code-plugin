# T3 Code custom web frontend

A custom T3 Code web frontend with a context usage ring in the composer controls row.

## What is in the repository

- `dist/` — the built frontend, committed so the T3 Code desktop app can load it directly.
- `apps/custom-web/` — the customized frontend source, tracked in this repository.
- `t3-fork/` — the local upstream T3 Code clone. It is not committed; the build syncs `apps/custom-web` into it.
- `AGENTS.md` — build, load, and upstream sync instructions.
- `CONTEXT_USAGE_RING.md` — what changed and why.
- `LICENSE`, `TRADEMARK.md` — upstream license and trademark notice.

## Build

```sh
rsync -a --delete --exclude node_modules --exclude dist apps/custom-web/ t3-fork/apps/custom-web/
cd t3-fork
vp i --prefer-offline -- --allow-unused-patches
cd apps/custom-web
vp build
rsync -a --delete --exclude '*.map' dist/ ../../../dist/
```

The first three steps copy the tracked source into the local upstream clone, install its workspace dependencies, and build. The last step writes the result to this repository's `dist/`.

## Load it

1. Keep the installed T3 Code desktop app running.
2. Open `View → Use Custom Frontend…`.
3. Enter the absolute path to this repository's `dist/`.
4. Use `View → Restore Bundled Frontend` to switch back.

## Upstream

Update the local `t3-fork` clone to a new tag, compare `t3-fork/apps/web` with `apps/custom-web`, merge only the needed changes into `apps/custom-web`, then rebuild `dist/`. See [AGENTS.md](./AGENTS.md) for the exact steps.

T3 Code is MIT licensed. See [LICENSE](./LICENSE) and [TRADEMARK.md](./TRADEMARK.md).
