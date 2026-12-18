<p align="center">
    <img src="https://user-images.githubusercontent.com/6702424/120405033-efe83900-c347-11eb-9a7c-7b680c26a18c.png" alt="Onyxia UI">
</p>

# Onyxia UI

The React and TypeScript UI toolkit for [Onyxia](https://onyxia.sh).
It provides themed components, customizable colors and typography, dark mode,
themed assets, and splash screens.

`OnyxiaUi` automatically themes MUI components to match the design system. New
Onyxia UI components will be implemented with [Base UI](https://base-ui.com/),
while retaining compatibility with MUI.

Designed for client-rendered SPAs such as Vite apps. React 18 and 19 are supported;
server-side rendering is not supported.

## Getting started

Use the **[playground](./playground/)** as the setup tutorial. It is a working
Vite + React + TypeScript app that uses the local `onyxia-ui` package.

From the root of the Onyxia repository:

```sh
cd web
pnpm install
cd onyxia-ui
pnpm run playground
```

The install runs the playground's `postinstall` script to generate its Material
icon assets. Edits to the app or the library source appear live without a library
build or a manual linking step.

Follow the playground files in this order:

1. [src/ui-toolkit.ts](./playground/src/ui-toolkit.ts): create `OnyxiaUi`, configure typography
   and the splash screen, and set up typed styles and lazy Material icons.
2. [src/main.tsx](./playground/src/main.tsx): wrap the app with `OnyxiaUi` and handle
   lazy loading with a Suspense fallback.
3. [src/App/App.tsx](./playground/src/App/App.tsx): use theme tokens, MUI and Onyxia UI
   components, switch dark mode, and control splash screens.
4. [index.html](./playground/index.html): load fonts and set the initial background
   and color scheme before the JavaScript app starts.

See the [playground README](./playground/README.md) for its build, lint and preview
commands. Reusable font and SVG resources are available in [res/](./res/).

## Using the package in another app

In an existing React TypeScript app, install the toolkit and its styling stack:

```sh
pnpm add onyxia-ui @mui/material@^6 @emotion/react @emotion/styled tss-react
```

Keep `react`, `react-dom`, `@types/react` and `@types/react-dom` on matching major
versions. `@types/react` is a required peer dependency. Follow the playground's
provider, theme and asset setup when integrating the package.

Theme APIs come from the package root. Components and tools have their own entry
points:

```tsx
import { createOnyxiaUi, useTheme, useDarkMode } from "onyxia-ui";
import { Icon } from "onyxia-ui/Icon";
import { Markdown } from "onyxia-ui/Markdown";
import { ThemedImage } from "onyxia-ui/ThemedImage";
import { Typography } from "onyxia-ui/Typography";
import { Button } from "onyxia-ui/legacy-Button";
import { LazySvg } from "onyxia-ui/tools-LazySvg";
```

MUI components use the theme supplied by `OnyxiaUi`. Customize your app through
`createOnyxiaUi` and use `useTheme` to access colors, spacing and typography.

## Developing the library

The package source lives in this repository and is published independently as
`onyxia-ui` on npm.

-   [src/lib/](./src/lib/): theme creation, tokens and theme hooks.
-   [src/components/](./src/components/): current components.
-   [src/legacy-components/](./src/legacy-components/): compatibility components,
    exposed through `onyxia-ui/legacy-*` imports.
-   [src/tools/](./src/tools/): utilities, exposed through `onyxia-ui/tools-*` imports.

Each public component has its own directory with an `index.ts`, implementation
and colocated `Component.story.tsx`.

Implementation details such as the SVG renderer live in
[src/components/internal/](./src/components/internal/) and have no public entry
points. Use `ThemedImage` for both SVG and raster assets; the
[playground tutorial](./playground/README.md#theme-aware-svg-assets) explains the
SVG classes that bind fill and stroke colors to the theme.

From `web/onyxia-ui`:

```sh
pnpm run playground
pnpm run storybook
pnpm run build-storybook
pnpm run build
pnpm pack
```

The playground enables the `onyxia-source` export condition in Vite and TypeScript
so it consumes library source directly. Normal package consumers use the compiled
files in `dist/`.

Both this package and `web/` use Storybook 10 with Vite. `pnpm run storybook`
starts the development server; `pnpm run build-storybook` writes the static site to
`storybook-static/`.

## Publishing

Increase the version in [package.json](./package.json) and merge into `main` to
trigger the [publishing workflow](../../.github/workflows/publish-onyxia-ui.yaml).
Source changes without a version bump do not publish a new package.

Prereleases use npm's `next` dist-tag. Package releases use GitHub tags of the form
`onyxia-ui-v<version>` and do not replace the main Onyxia release as Latest.
