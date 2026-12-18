import { createOnyxiaUi } from "onyxia-ui";
import { getColorPaletteOverride } from "ui/theme/colorPalette";
import { env } from "env";
import { loadThemedFavicon as loadThemedFavicon_base } from "ui/theme/loadThemedFavicon";
import { Evt } from "evt";

const { OnyxiaUi, evtTheme } = createOnyxiaUi({
    fontFamilies: {
        primary: `'${env.FONT.fontFamily}', 'Roboto', sans-serif`,
        secondary: "monospace"
    },
    responsiveness: {
        adaptFontSizeToScreenSize: false,
        fontSizeProportionalToRootFontSize: true
    },
    colorPaletteOverride: getColorPaletteOverride,
    splashScreenParams: undefined
});

export { OnyxiaUi };

export const loadThemedFavicon = () =>
    loadThemedFavicon_base({
        evtTheme: Evt.loosenType(evtTheme)
    });
