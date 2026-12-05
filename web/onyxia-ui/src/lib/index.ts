export type {
    PaletteBase,
    ColorUseCasesBase,
    CreateColorUseCase,
} from "./color.js";

export {
    defaultPalette,
    francePalette,
    ultravioletPalette,
    verdantPalette,
    createDefaultColorUseCases,
} from "./color.js";

export type {
    TypographyDesc,
    ComputedTypography,
    GetTypographyDesc,
} from "./typography.js";
export { defaultGetTypographyDesc } from "./typography.js";

export * from "./breakpoints.js";
export { breakpointsValues } from "./breakpoints.js";

export type { SpacingConfig, Spacing } from "./spacing.js";
export { defaultSpacingConfig } from "./spacing.js";

export type { IconSizeName, GetIconSizeInPx } from "./icon.js";
export { defaultGetIconSizeInPx } from "./icon.js";

export {
    type ThemedAssetUrl,
    resolveThemedAssetUrl,
    useResolveThemedAssetUrl,
} from "./ThemedAssetUrl.js";

export type { Theme } from "./theme.js";
export { useTheme } from "./theme.js";
export { useDarkMode } from "./darkMode.js";
export { createOnyxiaUi } from "./OnyxiaUi.js";
export { useSplashScreen } from "./SplashScreen.js";

export { pxToNumber } from "../tools/pxToNumber.js";
