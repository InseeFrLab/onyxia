# Onyxia UI playground

A Vite 8 + React 19 app for developing the local `onyxia-ui` package. Its scripts,
split TypeScript configs and Oxlint configuration follow the Vite React TypeScript
template. Use Node.js 20.19+ or 22.12+ (including newer supported versions).

Install workspace dependencies with `pnpm install` from `web/`, then run:

```sh
cd web/onyxia-ui
pnpm run playground
```

Edit `playground/src/App.tsx` to try components. The app links the parent package
using `workspace:*` and enables its `onyxia-source` export condition in Vite and
TypeScript. Changes to the library source appear live without building or linking
the package manually. React and the shared styling dependencies are deduplicated.

From this directory, `pnpm build` checks types and builds the app, `pnpm lint`
runs Oxlint, and `pnpm preview` serves the production build.
