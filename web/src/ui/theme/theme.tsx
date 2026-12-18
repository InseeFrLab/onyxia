/* eslint-disable react-refresh/only-export-components */
import { createOnyxiaUi, defaultSpacingConfig, defaultGetIconSizeInPx } from "onyxia-ui";
import { getColorPaletteOverride } from "./colorPalette";
import { env } from "env";
import { loadThemedFavicon as loadThemedFavicon_base } from "./loadThemedFavicon";
import { Evt } from "evt";
import { CacheProvider } from "@emotion/react";
import { pluginSystemInitTheme } from "pluginSystem";
import { targetWindowInnerWidth } from "ui/theme/targetWindowInnerWidth";
import { isStorybook } from "ui/tools/isStorybook";
import { css, cx, emotionCache } from "./emotionCache";

const { OnyxiaUi: OnyxiaUiWithoutEmotionCache, evtTheme } = createOnyxiaUi({
    fontFamilies: {
        primary: `'${env.FONT.fontFamily}'`,
        secondary: "monospace"
    },
    // Keep typography at XL sizes regardless of viewport width or screen-scaler.
    responsiveness: {
        adaptFontSizeToScreenSize: false,
        fontSizeProportionalToRootFontSize: true
    },
    colorPaletteOverride: getColorPaletteOverride,
    splashScreenParams: isStorybook
        ? undefined
        : {
              assetUrl: env.SPLASHSCREEN_LOGO,
              assetScaleFactor: env.SPLASHSCREEN_LOGO_SCALE_FACTOR,
              minimumDisplayDuration: 0
          },
    getIconSizeInPx: params =>
        defaultGetIconSizeInPx({ ...params, windowInnerWidth: targetWindowInnerWidth }),
    spacingConfig: params =>
        defaultSpacingConfig({
            ...params,
            windowInnerWidth: targetWindowInnerWidth
        })
});

export { evtTheme };

pluginSystemInitTheme({
    evtTheme: Evt.loosenType(evtTheme),
    css,
    cx
});

export function OnyxiaUi(props: { children: React.ReactNode; darkMode?: boolean }) {
    const { children, darkMode } = props;
    return (
        <CacheProvider value={emotionCache}>
            <OnyxiaUiWithoutEmotionCache darkMode={darkMode ?? env.DARK_MODE}>
                {children}
            </OnyxiaUiWithoutEmotionCache>
        </CacheProvider>
    );
}

export const loadThemedFavicon = () =>
    loadThemedFavicon_base({ evtTheme: Evt.loosenType(evtTheme) });
