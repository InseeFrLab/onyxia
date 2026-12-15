import { createOnyxiaUi, useTheme, defaultGetTypographyDesc } from "onyxia-ui";
import logoSvgUrl from "~/assets/logo.svg?url";
import { createTss } from "tss-react";
import { createGetIconUrl } from "mui-icons-material-lazy";

export const { OnyxiaUi, ofTypeTheme } = createOnyxiaUi({
    getTypographyDesc: params => ({
        ...defaultGetTypographyDesc(params),
        fontFamily: '"Work Sans", sans-serif',
    }),
    splashScreenParams: {
        assetUrl: logoSvgUrl,
        minimumDisplayDuration: 0,
    },
});

export type Theme = typeof ofTypeTheme;

export const { tss } = createTss({
    useContext() {
        const theme = useTheme<Theme>();

        return { theme };
    },
});

export const useStyles = tss.create({});

export const { getIconUrl, getIconUrlByName } = createGetIconUrl({
    BASE_URL: import.meta.env.BASE_URL,
});
