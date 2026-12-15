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
[public/fonts/WorkSans/](./public/fonts/WorkSans/).

We recommend loading the font stylesheet in the HTML `<head>` so loading starts
before the app's JavaScript runs. See [index.html](./index.html), which also
preloads the font files:

```html
<link rel="stylesheet" href="/fonts/WorkSans/font.css" />
```

Then tell `onyxia-ui` which font family to use in [src/theme.ts](./src/theme.ts):

```tsx
createOnyxiaUi({
    getTypographyDesc: params => ({
        ...defaultGetTypographyDesc(params),
        fontFamily: '"Work Sans", sans-serif',
    }),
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

The playground configures a splash screen in [src/theme.ts](./src/theme.ts) and
wraps the app with `OnyxiaUi` in [src/main.tsx](./src/main.tsx).

**When using this splash screen setup, calling `hideRootSplashScreen()` when the
app is ready is mandatory. Without that call, the splash screen stays visible
forever.** Rendering the app does not automatically dismiss it.

See [src/App.tsx](./src/App.tsx):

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
provided through its styling context. [src/theme.ts](./src/theme.ts) derives a
`Theme` type from `createOnyxiaUi` and creates the app's styling API:

```tsx
export const { tss } = createTss({
    useContext() {
        return { theme: useTheme<Theme>() };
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
`classes.root` to its element. See [src/App.tsx](./src/App.tsx) for using `css`
directly with the same theme context.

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

[src/theme.ts](./src/theme.ts) exports URL helpers configured with Vite's base URL:

```tsx
export const { getIconUrl, getIconUrlByName } = createGetIconUrl({
    BASE_URL: import.meta.env.BASE_URL,
});
```

Use those helpers with `Icon`, as in [src/App.tsx](./src/App.tsx):

```tsx
<Icon icon={getIconUrlByName("Rocket")} />
```

For a name supplied by runtime configuration, use `getIconUrl(name)` and provide
a fallback such as `getIconUrlByName("Rocket")` if it returns `undefined`.

## Developing and building

Edit `playground/src/App.tsx` to try components. The app links the parent package
using `workspace:*` and enables its `onyxia-source` export condition in Vite and
TypeScript. Changes to the library source appear live without building or linking
the package manually. React and the shared styling dependencies are deduplicated.

From this directory, `pnpm build` checks types and builds the app, `pnpm lint`
runs Oxlint, and `pnpm preview` serves the production build.
