# Onyxia UI playground

A Vite + React app for developing the local `onyxia-ui` package.

Install workspace dependencies with `pnpm install` from `web/`, then run:

```sh
cd web/onyxia-ui
pnpm run playground
```

Edit `playground/src/App.tsx` to try components. The app links the parent package
using `workspace:*` and enables its `onyxia-source` export condition in Vite and
TypeScript. Changes to the library source appear live without building or linking
the package manually. React and the shared styling dependencies are deduplicated.

From this directory, `pnpm build` checks types and builds the app; `pnpm preview`
serves that build.
