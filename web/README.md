<p align="center">
    🖥&nbsp;&nbsp;<strong><em>The Web Application</em></strong>&nbsp;&nbsp;🖥️
    <br>
    <br>
    <strong>Interested in Contributing?</strong> Take a look at <a href="https://docs.onyxia.sh/contributors-doc/onyxia">our technical documentation</a>
    <br>
    <br>
</p>

## Overview

This repository contains the source code for the Docker image [inseefrlab/onyxia-web](https://hub.docker.com/r/inseefrlab/onyxia-web).

## Development

Use Node.js 22 or newer and pnpm 10.34.9 (pinned in `package.json`). With Corepack installed, run `corepack enable`, then:

```bash
cd web
pnpm install
pnpm dev
```

`web/` is a pnpm workspace containing the app, `onyxia-ui`, and its test app. There is one shared `pnpm-lock.yaml`. Run `pnpm install` after changing any workspace's dependencies; CI uses `pnpm install --frozen-lockfile`.

The app imports `onyxia-ui` directly from its local TypeScript source using the `onyxia-source` export condition. Component edits refresh the running app; changes to theme initialization may reload the page. App production builds also use the local source, so no UI publication or separate library watcher is needed.

```bash
pnpm test
pnpm build
pnpm --filter onyxia-ui build
pnpm --filter onyxia-ui start-test-app
```

The UI test app retains Create React App and consumes the library's compiled package exports, including fonts and SVGs. `start-test-app` builds the library before starting it.

The `type-route` patch is applied by pnpm during installation. To update it, use `pnpm patch type-route@1.1.0`, edit the extracted package, then run `pnpm patch-commit` with the printed directory.

## Architecture

`onyxia-web` is a Vite Single Page Application (SPA) that runs entirely in the user's browser and is delivered as static files.

## Project Structure

- **UI Layer:** This project utilizes React, but solely as a UI library. The React-specific code is isolated to [src/ui](./src/ui).
- **Core Logic:** The bulk of the application's functionality resides in [src/core](./src/core). Importantly, the core logic is entirely agnostic to React.

## Run the Docker image locally

```bash
docker build -t inseefrlab/onyxia-web:main .
docker run -it -p 8083:8080 --env ONYXIA_API_URL='https://datalab.sspcloud.fr/api' inseefrlab/onyxia-web:main
```

Navigate to http://localhost:8083 in your browser.
