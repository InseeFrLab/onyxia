# onyxia-ui test app

This standalone Create React App demo is part of the `web/` pnpm workspace. It exercises the library's built package exports, fonts, SVGs, theme customization, dialogs, and dark mode.

From `web/`:

```bash
pnpm install
pnpm --filter onyxia-ui start-test-app
```

This builds the library, then starts the demo. To build it for production:

```bash
pnpm --filter onyxia-ui build
pnpm --filter spa build
```

For live library development in Onyxia, use `pnpm dev` from `web/`; that app consumes UI source directly. The standalone demo consumes compiled output, so rebuild the library after changing it.
