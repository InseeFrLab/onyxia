import { createOnyxiaUi, defaultGetTypographyDesc } from "onyxia-ui";
import logoSvgUrl from "./assets/logo.svg?url";

export const {} = createOnyxiaUi({
    getTypographyDesc: params => ({
        ...defaultGetTypographyDesc(params),
        fontFamily: '"Work Sans", sans-serif',
    }),
    splashScreenParams: {
        assetUrl: logoSvgUrl,
        minimumDisplayDuration: 0,
    },
});
