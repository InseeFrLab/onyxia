<p align="center">
    <img src="https://user-images.githubusercontent.com/6702424/120405033-efe83900-c347-11eb-9a7c-7b680c26a18c.png">  
</p>
<p align="center">
    <i>The Onyxia UI toolkit</i><br>
    <br>
    <br>
    <img src="https://github.com/InseeFrLab/onyxia/actions/workflows/ci.yaml/badge.svg">
    <img src="https://img.shields.io/bundlephobia/minzip/onyxia-ui">
    <img src="https://img.shields.io/npm/dw/onyxia-ui">
    <img src="https://img.shields.io/npm/l/onyxia-ui">
</p>
<p align="center">
  <a href="https://inseefrlab.github.io/onyxia-ui/">Documentation</a>
</p>

This project is a React UI toolkit that implement a design system created for [Onyxia](https://onyxia.sh) by [Marc Hufschmitt](http://marchufschmitt.fr/).

This project provide [some custom components](https://inseefrlab.github.io/onyxia-ui/?path=/story/sandbox-alert--vue-no-title) but you can also use
any [MUI component](https://mui.com/) they will be automatically styled to fit the design system.

-   Optimized for typescript, theme customization without module augmentation.
-   Built in support for the dark mode.
-   If you want to diverge from the Onyxia Design system, the theme is customizable, you can for example change the fonts and the colors.
-   Provide splash screen that hide the screen when needed.
-   Perfect for building white label Web APP: The theme and assets, icons can be configured at runtime.

Disclaimer: `onyxia-ui` is specifically designed to build SPA (Vite projects) and is not SSR compatible (Not compatible with Next).

# Eco-system

-   [tss-react](https://tss-react.dev): Mandatory, the styling solution used by `onyxia-ui`.
-   [@mui/material](https://mui.com/): Mandatory, onyxia-ui is built on top of MUI.
-   [gitlanding](https://github.com/thieryw/gitlanding): Optional, a component library to create landing pages with `onyxia-ui`.
-   [mui-icons-material-lazy](https://github.com/InseeFrLab/mui-icons-material-lazy): Optional, Enable lazy loading of Material icons (if you don't know at build time which icons you will need).
-   [screen-scaler](https://github.com/garronej/screen-scaler): Optional, if you don't have time to make your app responsive.

# Showcase

## [datalab.sspcloud.fr](https://datalab.sspcloud.fr/catalog/inseefrlab-helm-charts-datascience)

<p align="center">
  <img src="https://user-images.githubusercontent.com/6702424/136545513-f623d8c7-260d-4d93-a01e-2dc5af6ad473.gif"/>
</p>

## [datalab.sspcloud.fr with "France" palette](https://datalab.sspcloud.fr/?FONT=%7B%20%0A%20%20fontFamily%3A%20%22Marianne%22%2C%20%0A%20%20dirUrl%3A%20%22%25PUBLIC_URL%25%2Ffonts%2FMarianne%22%2C%20%0A%20%20%22400%22%3A%20%22Marianne-Regular.woff2%22%2C%0A%20%20%22400-italic%22%3A%20%22Marianne-Regular_Italic.woff2%22%2C%0A%20%20%22500%22%3A%20%22Marianne-Medium.woff2%22%2C%0A%20%20%22700%22%3A%20%22Marianne-Bold.woff2%22%2C%0A%20%20%22700-italic%22%3A%20%22Marianne-Bold_Italic.woff2%22%0A%7D%0A&PALETTE_OVERRIDE=%7B%0A%20%20focus%3A%20%7B%0A%20%20%20%20main%3A%20%22%23000091%22%2C%0A%20%20%20%20light%3A%20%22%239A9AFF%22%2C%0A%20%20%20%20light2%3A%20%22%23E5E5F4%22%0A%20%20%7D%2C%0A%20%20dark%3A%20%7B%0A%20%20%20%20main%3A%20%22%232A2A2A%22%2C%0A%20%20%20%20light%3A%20%22%23383838%22%2C%0A%20%20%20%20greyVariant1%3A%20%22%23161616%22%2C%0A%20%20%20%20greyVariant2%3A%20%22%239C9C9C%22%2C%0A%20%20%20%20greyVariant3%3A%20%22%23CECECE%22%2C%0A%20%20%20%20greyVariant4%3A%20%22%23E5E5E5%22%0A%20%20%7D%2C%0A%20%20light%3A%20%7B%0A%20%20%20%20main%3A%20%22%23F1F0EB%22%2C%0A%20%20%20%20light%3A%20%22%23FDFDFC%22%2C%0A%20%20%20%20greyVariant1%3A%20%22%23E6E6E6%22%2C%0A%20%20%20%20greyVariant2%3A%20%22%23C9C9C9%22%2C%0A%20%20%20%20greyVariant3%3A%20%22%239E9E9E%22%2C%0A%20%20%20%20greyVariant4%3A%20%22%23747474%22%0A%20%20%7D%0A%7D%0A)

<p align="center">
    <img src="https://user-images.githubusercontent.com/6702424/139843650-8907ac5b-9fde-41ce-9c7d-9df9e10ce3e1.png" />
    <img src="https://user-images.githubusercontent.com/6702424/139843848-8fe5d132-5cd2-4840-8719-e6d5929b07d3.png" />
</p>

## [datalab.sspcloud.fr with "Ultraviolet" palette](https://datalab.sspcloud.fr/?FONT=%7B%20%0A%20%20fontFamily%3A%20%22Geist%22%2C%20%0A%20%20dirUrl%3A%20%22%25PUBLIC_URL%25%2Ffonts%2FGeist%22%2C%20%0A%20%20%22400%22%3A%20%22Geist-Regular.woff2%22%2C%0A%20%20%22500%22%3A%20%22Geist-Medium.woff2%22%2C%0A%20%20%22600%22%3A%20%22Geist-SemiBold.woff2%22%2C%0A%20%20%22700%22%3A%20%22Geist-Bold.woff2%22%0A%7D%0A&PALETTE_OVERRIDE=%7B%0A%20%20focus%3A%20%7B%0A%20%20%20%20main%3A%20%22%23067A76%22%2C%0A%20%20%20%20light%3A%20%22%230AD6CF%22%2C%0A%20%20%20%20light2%3A%20%22%23AEE4E3%22%0A%20%20%7D%2C%0A%20%20dark%3A%20%7B%0A%20%20%20%20main%3A%20%22%232D1C3A%22%2C%0A%20%20%20%20light%3A%20%22%234A3957%22%2C%0A%20%20%20%20greyVariant1%3A%20%22%2322122E%22%2C%0A%20%20%20%20greyVariant2%3A%20%22%23493E51%22%2C%0A%20%20%20%20greyVariant3%3A%20%22%23918A98%22%2C%0A%20%20%20%20greyVariant4%3A%20%22%23C0B8C6%22%0A%20%20%7D%2C%0A%20%20light%3A%20%7B%0A%20%20%20%20main%3A%20%22%23F7F5F4%22%2C%0A%20%20%20%20light%3A%20%22%23FDFDFC%22%2C%0A%20%20%20%20greyVariant1%3A%20%22%23E6E6E6%22%2C%0A%20%20%20%20greyVariant2%3A%20%22%23C9C9C9%22%2C%0A%20%20%20%20greyVariant3%3A%20%22%239E9E9E%22%2C%0A%20%20%20%20greyVariant4%3A%20%22%23747474%22%0A%20%20%7D%0A%7D%0A)

<p align="center">
    <img src="https://user-images.githubusercontent.com/6702424/139844196-0079858c-6778-4569-a7f8-409f1ce9652d.png" />
    <img src="https://user-images.githubusercontent.com/6702424/139844260-b4948b34-eca1-4d5b-a5c9-e856500fe921.png" />
</p>

# Usage

`yarn add onyxia-ui @mui/material @emotion/react @emotion/styled tss-react`

The easer way to get started is to checkout this demo repository: [onyxia-ui + gilanding starter](https://github.com/garronej/gitlanding-demo).

You can see more advanced examples here: [test app of this repo](https://github.com/InseeFrLab/onyxia/tree/main/web/onyxia-ui/test-app).

# Contributing and publishing

The source of `onyxia-ui` lives in [`InseeFrLab/onyxia`](https://github.com/InseeFrLab/onyxia/tree/main/web/onyxia-ui). Its npm name and versioning remain independent of the Onyxia app and Helm chart.

From `web/`, run `pnpm install` and `pnpm dev` to develop UI changes in Onyxia. No linking script or prior library build is needed. For the standalone Vite playground, run `pnpm run playground` from `web/onyxia-ui`; it also uses the library source directly with live updates. The older CRA demo remains available through `pnpm --filter onyxia-ui start-test-app`. To build the npm package, use `pnpm --filter onyxia-ui build` or `pnpm --filter onyxia-ui pack`.

Import theme APIs from `onyxia-ui`, legacy components from paths such as `onyxia-ui/legacy-Button`, current components from `onyxia-ui/Markdown` or `onyxia-ui/ThemedImage`, and tools from paths such as `onyxia-ui/tools-LazySvg`. Font assets remain available through `onyxia-ui/assets/fonts/WorkSans/font.css`. The app explicitly enables the `onyxia-source` condition; normal package consumers receive compiled files from `dist/`.

Each public component lives in its own folder under `src/legacy-components/` or `src/components/`, with an `index.ts` barrel and a colocated `Component.story.tsx`. Shared Storybook helpers and documentation live in `src/tools/storybook/` and are excluded from the published package. Run `pnpm --filter onyxia-ui storybook` to browse the stories. The test app has not yet been migrated to these new imports.

After this migration establishes the version baseline, increasing this package's `version` and merging into `main` publishes it after the web checks succeed. Prerelease versions use npm's `next` dist-tag. The workflow creates an `onyxia-ui-v<version>` GitHub release with `make_latest: false`, keeping the Latest designation on the Onyxia release. Editing UI source without changing the version does not publish.

Before the first release, configure the npm trusted publisher for the `onyxia-ui` package with repository `InseeFrLab/onyxia` and workflow `publish-onyxia-ui.yaml`. Archive the old repository after the first successful publication from this one.
