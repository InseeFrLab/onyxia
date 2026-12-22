# Onyxia UI playground

A Vite 8 + React 19 app for developing the local `onyxia-ui` package. Its scripts,
split TypeScript configs and Oxlint configuration follow the Vite React TypeScript
template. Use Node.js 20.19+ or 22.12+ (including newer supported versions).

This app is also the setup tutorial for consumers of `onyxia-ui`. Follow the steps
below when integrating the library into your own SPA.

## Running the playground

From the root of the Onyxia repository:

```sh
cd web
pnpm install
cd onyxia-ui
pnpm run playground
```

The install runs the playground's `postinstall` script, including icon generation.
No separate setup command is needed before starting the playground.

## 1. Load and configure fonts

**Loading fonts is the responsibility of the consuming app.** Setting a font
family in the theme does not download the font or declare its `@font-face` rules.

Sample font files and stylesheets are provided in [../res/fonts/](../res/fonts/).
Copy the fonts you need into your app's `public/` directory, as shown in
[public/fonts/WorkSans/](./public/fonts/WorkSans/) and
[public/fonts/IBMPlexMono/](./public/fonts/IBMPlexMono/).

We recommend loading the font stylesheet in the HTML `<head>` so loading starts
before the app's JavaScript runs. See [index.html](./index.html), which also
preloads the font files:

```html
<link rel="stylesheet" href="/fonts/WorkSans/font.css" />
<link rel="stylesheet" href="/fonts/IBMPlexMono/font.css" />
```

Then tell `onyxia-ui` which font family to use in [src/ui-toolkit.ts](./src/ui-toolkit.ts):

```tsx
createOnyxiaUi({
    fontFamilies: {
        primary: '"Work Sans", sans-serif',
        secondary: '"IBM Plex Mono", monospace',
    },
    // Other theme and splash screen options...
});
```

The family name must match the one declared in your font stylesheet. Both font
loading and theme configuration are needed.

## 2. Apply the color scheme before JavaScript loads

CSS-in-JS styles are applied after the app's JavaScript loads and runs. Without an
early background color, this can cause a white flash, especially in dark mode.

**Copy the inline `<script>` from
[../res/early-color-scheme.html](../res/early-color-scheme.html) into your app's
HTML `<head>`.** Copy the script, rather than the sample file's surrounding HTML.
[index.html](./index.html) shows where it belongs. Keep it inline so it runs
before the app bundle is downloaded and evaluated.

If you customize the theme, update `BACKGROUND_COLOR_WHEN_DARK_MODE` and
`BACKGROUND_COLOR_WHEN_LIGHT_MODE` in the script to match
`theme.colors.getUseCases({ isDarkModeEnabled }).backgrounds.background` for each
mode. With the default theme, these correspond to `neutral-950` and `neutral-100`,
respectively.

## 3. Dismiss the root splash screen when the app is ready

The playground configures a splash screen in [src/ui-toolkit.ts](./src/ui-toolkit.ts) and
wraps the app with `OnyxiaUi` in [src/main.tsx](./src/main.tsx).

**When using this splash screen setup, calling `hideRootSplashScreen()` when the
app is ready is mandatory. Without that call, the splash screen stays visible
forever.** Rendering the app does not automatically dismiss it.

See [src/App/App.tsx](./src/App/App.tsx):

```tsx
const { hideRootSplashScreen } = useSplashScreen();

useEffect(() => {
    hideRootSplashScreen();
}, []);
```

This example dismisses it after the app mounts. If your app needs asynchronous
initialization, call it once that initialization is complete and the app can be
shown. Use `showSplashScreen()` and `hideSplashScreen()` for subsequent loading
states; they serve a different purpose from dismissing the initial root splash
screen.

## 4. Use the theme as the tss-react context

`onyxia-ui` is designed to be used alongside `tss-react`, with the theme object
provided through its styling context. [src/ui-toolkit.ts](./src/ui-toolkit.ts) uses
the typed `useTheme()` hook to create the app's styling API:

```tsx
export const { tss } = createTss({
    useContext() {
        return { theme: useTheme() };
    },
});
```

Import this `tss` instance into components so their styles use the app's typed
colors, spacing and typography:

```tsx
const useStyles = tss.create(({ theme }) => ({
    root: {
        padding: theme.spacing(3),
        backgroundColor: theme.colors.useCases.surface["surface-primary"],
        color: theme.colors.useCases.contents["content-primary"],
    },
}));
```

Call `useStyles()` inside a component rendered under `OnyxiaUi`, then apply
`classes.root` to its element. See [src/App/DarkModeDemo.tsx](./src/App/DarkModeDemo.tsx) for reading
`theme.isDarkModeEnabled` from this context, and
[src/App/ResponsiveDesignDemo.tsx](./src/App/ResponsiveDesignDemo.tsx) for styles
that adapt to `theme.windowInnerWidth`.

## 5. Load icons at runtime

The `Icon` component is designed to work with
[mui-icons-material-lazy](https://github.com/InseeFrLab/mui-icons-material-lazy).
It makes the Material icon catalog available as static SVG assets and loads only
the icons needed at runtime, instead of bundling the whole catalog into your
JavaScript. This is especially useful when configuration determines which icons
to display and their names are not known at build time.

Add `mui-icons-material-lazy` to your app and include
`mui-icons-material-lazy postinstall` in its `postinstall` script. The playground
already does this in [package.json](./package.json). A normal `pnpm install`
generates the SVG assets in `public/mui-icons-material/`.

[src/ui-toolkit.ts](./src/ui-toolkit.ts) exports URL helpers configured with Vite's base URL:

```tsx
export const { getIconUrl, getIconUrlByName } = createGetIconUrl({
    BASE_URL: import.meta.env.BASE_URL,
});
```

Use those helpers with `Icon`, as in [src/App/IconDemo.tsx](./src/App/IconDemo.tsx):

```tsx
<Icon icon={getIconUrlByName("Rocket")} />
```

For a name supplied by runtime configuration, use `getIconUrl(name)` and provide
a fallback such as `getIconUrlByName("Rocket")` if it returns `undefined`.

## Source imports and demos

The `~/` alias points to `src/` in both Vite and TypeScript. Import the app's
styling and icon helpers with `import { tss } from "~/ui-toolkit"`, for example.

The app lives in [src/App/](./src/App/). Its `index.ts` re-exports `App`, while
[App.tsx](./src/App/App.tsx) composes the demos and dismisses the root splash
screen once the lazy-loaded app is ready.

| Demo                                                           | What it shows                                                                                                                   |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| [ResponsiveDesignDemo.tsx](./src/App/ResponsiveDesignDemo.tsx) | Use `theme.breakpointValues` and a `tss.create` closure over `theme.windowInnerWidth` to change the grid without media queries. |
| [TypographyDemo.tsx](./src/App/TypographyDemo.tsx)             | Select responsive typography use cases, inherit or customize color, choose HTML semantics and reserve a fixed label size.       |
| [DarkModeDemo.tsx](./src/App/DarkModeDemo.tsx)                 | Read the mode from the tss theme context; get only the setter from `useDarkMode`.                                               |
| [SplashScreenDemo.tsx](./src/App/SplashScreenDemo.tsx)         | Show a temporary loading overlay and clean up its timer and splash screen when loading ends or the demo unmounts.               |
| [IconDemo.tsx](./src/App/IconDemo.tsx)                         | Select an icon name at runtime and render its SVG in different sizes.                                                           |
| [MarkdownDemo.tsx](./src/App/MarkdownDemo.tsx)                 | Render rich Markdown, a code block and inline content.                                                                          |
| [ThemedImageDemo.tsx](./src/App/ThemedImageDemo.tsx)           | Switch light/dark assets and apply SVG fill/stroke classes using semantic colors or palette tokens.                             |

## Theme-aware SVG assets

Use `ThemedImage` for both SVG and raster images. The SVG renderer is an internal
implementation detail; there is no public `onyxia-ui/ThemedSvg` entry point.

The [ThemedImage demo](./src/App/ThemedImageDemo.tsx) combines light/dark asset
selection with an SVG whose individual shapes reference theme tokens. Open the
[sample SVG](./src/assets/theme-tokens.svg) to see the classes in context:

```xml
<circle fill="#FE5634"
    class="fill:theme.colors.useCases.contents['content-focus']" />
<path stroke="#FE3711"
    class="stroke:theme.colors.palette.accent.primary['primary-500']" />
```

The format is `<fill|stroke>:theme.colors.<useCases|palette>.<path>`. Put these
classes on the SVG root or any descendant. Paths support dot notation and quoted
brackets at any nesting depth; class names must not contain whitespace. Colors
update with the theme. Missing or invalid paths leave the asset's fallback fill
or stroke unchanged.

Legacy `onyxia-fill-*` and `onyxia-stroke-*` classes remain supported against the
legacy theme colors. A modern class takes precedence when both target the same
property on the same element.

For image URLs outside a component, use `getThemedImageUrl({ url, theme })` from
`onyxia-ui/ThemedImage`. It returns an SVG Blob URL with the theme colors applied,
or the resolved original URL for a raster image. Revoke returned Blob URLs when
finished with them. In React, `useThemedImageUrl` manages this cleanup for you.

## Developing and building

Edit a demo under `playground/src/App/` to try components. The app links the parent package
using `workspace:*` and enables its `onyxia-source` export condition in Vite and
TypeScript. Changes to the library source appear live without building or linking
the package manually. React and the shared styling dependencies are deduplicated.

From this directory, `pnpm build` checks types and builds the app, `pnpm lint`
runs Oxlint, and `pnpm preview` serves the production build.
