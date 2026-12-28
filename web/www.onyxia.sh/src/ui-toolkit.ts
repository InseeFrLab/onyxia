import { createOnyxiaUi, useTheme } from "onyxia-ui";
import logoSvgUrl from "#/assets/logo.svg?url";
import { createTss } from "tss-react";
import { createGetIconUrl } from "mui-icons-material-lazy";

export const { OnyxiaUi } = createOnyxiaUi({
    fontFamilies: {
        primary: '"Funnel Display", sans-serif',
        secondary: '"IBM Plex Mono", monospace'
    }
    /*
    splashScreenParams: {
        assetUrl: logoSvgUrl,
        minimumDisplayDuration: 0,
        fadeOutDuration: 0
    }
    */
});

export const { tss } = createTss({
    useContext() {
        const theme = useTheme();
        return { theme };
    }
});

export const useStyles = tss.create({});

export const { getIconUrl, getIconUrlByName } = createGetIconUrl({
    BASE_URL: import.meta.env.BASE_URL
});
