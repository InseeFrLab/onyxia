import { createTheme as createMuiTheme } from "@mui/material/styles";
// cf https://mui.com/x/react-data-grid/getting-started/#typescript
import type {} from "@mui/x-data-grid/themeAugmentation";
import {
    type ColorPalette,
    type ColorUseCases,
    colorPalette_default,
    createColorUseCases,
} from "./color.js";
import {
    type ColorPaletteLegacy,
    type ColorUseCasesLegacy,
    colorPaletteLegacy_default,
    createColorUseCasesLegacy,
    convertColorPalette_currentToLegacy,
    convertColorPalette_legacyToCurrent,
} from "./color.legacy.js";
import {
    type Typography,
    createTypography,
    createMuiTypographyOptions,
    DEFAULT_ROOT_FONT_SIZE_IN_PX,
} from "./typography.js";
import { breakpointValues, DEFAULT_BREAKPOINT_NAME } from "./breakpoints.js";
import {
    type LegacyTypography,
    createLegacyTypography,
} from "./typography.legacy.js";
import { createMuiPaletteOptions } from "./color.js";
import { shadows } from "./shadows.js";
import {
    type Spacing,
    createSpacing,
    createMuiSpacingOptions,
} from "./spacing.js";
import { type Sizing, createSizing } from "./sizing.js";
import { type LegacySpacing, createLegacySpacing } from "./spacing.legacy.js";
import type { GetIconSizeInPx } from "./icon.js";
import { defaultGetIconSizeInPx, getIconSizesInPxByName } from "./icon.js";
import { legacyBreakpointValues } from "./breakpoints.legacy.js";
import type { Theme as MuiTheme } from "@mui/material";
import type { IconSizeName } from "./icon.js";
import { useContext, createContext } from "react";
import { memoize } from "../tools/memoize.js";
import { type GridRowClassNameParams } from "@mui/x-data-grid";
import type { DeepPartial } from "../tools/DeepPartial.js";
import { mergeDeep } from "../tools/mergeDeep.js";

export type Theme = {
    isDarkModeEnabled: boolean;
    colors: {
        palette: ColorPalette;
        useCases: ColorUseCases;
        getUseCases: (params: { isDarkModeEnabled: boolean }) => ColorUseCases;
    };
    breakpointValues: typeof breakpointValues;
    typography: Typography;
    shadows: typeof shadows;
    spacing: Spacing;
    sizing: Sizing;
    muiTheme: MuiTheme;
    iconSizesInPxByName: Record<IconSizeName, number>;
    windowInnerWidth: number;
    legacy: {
        colors: {
            palette: ColorPaletteLegacy;
            useCases: ColorUseCasesLegacy;
            getUseCases: (params: {
                isDarkModeEnabled: boolean;
            }) => ColorUseCasesLegacy;
        };
        typography: LegacyTypography;
        spacing: LegacySpacing;
        breakpointValues: typeof legacyBreakpointValues;
    };
};

export type ParamsOfCreateThemeFactory = {
    fontFamilies: Record<Typography.FontFamilyName, string>;
    responsiveness?: {
        /** default: true */
        toRootFontSize?: boolean;
        /** default: true */
        toScreenSize?: boolean;
    };
    colorPaletteOverride?:
        | DeepPartial<ColorPalette>
        | {
              isLegacy: true;
              colorPaletteLegacyOverride: DeepPartial<ColorPaletteLegacy>;
          }
        | ((params: { isDarkModeEnabled: boolean }) =>
              | DeepPartial<ColorPalette>
              | {
                    isLegacy: true;
                    colorPaletteLegacyOverride: DeepPartial<ColorPaletteLegacy>;
                }
              | undefined);
    getIconSizeInPx?: GetIconSizeInPx;
};

export function createThemeFactory(params: ParamsOfCreateThemeFactory) {
    const {
        fontFamilies,
        colorPaletteOverride,
        getIconSizeInPx = defaultGetIconSizeInPx,
        responsiveness: {
            toRootFontSize: responsiveness_toRootFontSize = true,
            toScreenSize: responsiveness_toScreenSize = true,
        } = {},
    } = params;

    const getColorPalettes = (params: {
        isDarkModeEnabled: boolean;
    }): {
        isTruthSourceLegacy: boolean;
        colorPaletteLegacy: ColorPaletteLegacy;
        colorPalette: ColorPalette;
    } => {
        const value_default = {
            isTruthSourceLegacy: false,
            colorPalette: colorPalette_default,
            colorPaletteLegacy: colorPaletteLegacy_default,
        };

        if (colorPaletteOverride === undefined) {
            return value_default;
        }

        const { isDarkModeEnabled } = params;

        const value = (() => {
            if (typeof colorPaletteOverride === "function") {
                return colorPaletteOverride({ isDarkModeEnabled });
            }

            return colorPaletteOverride;
        })();

        if (value === undefined) {
            return value_default;
        }

        if ("isLegacy" in value) {
            const { colorPaletteLegacyOverride } = value;

            const colorPaletteLegacy = mergeDeep(
                colorPaletteLegacy_default,
                colorPaletteLegacyOverride,
            );

            return {
                isTruthSourceLegacy: true,
                colorPaletteLegacy,
                colorPalette: convertColorPalette_legacyToCurrent({
                    colorPaletteLegacy,
                }),
            };
        }

        const colorPalette = mergeDeep(colorPalette_default, value);

        return {
            isTruthSourceLegacy: false,
            colorPalette,
            colorPaletteLegacy: convertColorPalette_currentToLegacy({
                colorPalette,
            }),
        };
    };

    function createTheme(params: {
        isDarkModeEnabled: boolean;
        windowInnerWidth: number;
        rootFontSizePx: number;
    }): Theme {
        const { isDarkModeEnabled, windowInnerWidth, rootFontSizePx } = params;

        const windowInnerWith_maybeFixed = responsiveness_toScreenSize
            ? windowInnerWidth
            : breakpointValues[DEFAULT_BREAKPOINT_NAME];

        const rootFontSize_maybeFixed = responsiveness_toRootFontSize
            ? rootFontSizePx
            : DEFAULT_ROOT_FONT_SIZE_IN_PX;

        const legacyTypography = createLegacyTypography({
            fontFamily: fontFamilies.primary,
            windowInnerWidth: windowInnerWith_maybeFixed,
            rootFontSizePx: rootFontSize_maybeFixed,
        });

        const getColorPalettes_memoized = memoize(
            (isDarkModeEnabled: boolean) =>
                getColorPalettes({ isDarkModeEnabled }),
        );

        const createColorUseCases_memoized = memoize(
            (isDarkModeEnabled: boolean) =>
                createColorUseCases({
                    colorPalette:
                        getColorPalettes_memoized(isDarkModeEnabled)
                            .colorPalette,
                    isDarkModeEnabled,
                }),
        );

        const createColorUseCasesLegacy_memoized = memoize(
            (isDarkModeEnabled: boolean) =>
                createColorUseCasesLegacy({
                    colorPaletteLegacy:
                        getColorPalettes_memoized(isDarkModeEnabled)
                            .colorPaletteLegacy,
                    isDarkModeEnabled,
                }),
        );

        const colorPalettes = getColorPalettes_memoized(isDarkModeEnabled);

        const colorUseCases = createColorUseCases_memoized(isDarkModeEnabled);
        const colorUseCasesLegacy =
            createColorUseCasesLegacy_memoized(isDarkModeEnabled);
        const spacing = createSpacing({
            windowInnerWidth: windowInnerWith_maybeFixed,
            currentRootFontSizePx: rootFontSize_maybeFixed,
        });

        const theme_withoutMui: Omit<Theme, "muiTheme"> = {
            isDarkModeEnabled,
            colors: {
                palette: colorPalettes.colorPalette,
                useCases: colorUseCases,
                getUseCases: ({ isDarkModeEnabled }) =>
                    createColorUseCases_memoized(isDarkModeEnabled),
            },
            breakpointValues,
            legacy: {
                colors: {
                    palette: colorPalettes.colorPaletteLegacy,
                    useCases: colorUseCasesLegacy,
                    getUseCases: ({ isDarkModeEnabled }) =>
                        createColorUseCasesLegacy_memoized(isDarkModeEnabled),
                },
                typography: legacyTypography,
                spacing: createLegacySpacing({
                    windowInnerWidth,
                    rootFontSizePx,
                }),
                breakpointValues: legacyBreakpointValues,
            },
            typography: createTypography({
                fontFamilies,
                windowInnerWidth: windowInnerWith_maybeFixed,
                currentRootFontSizePx: rootFontSize_maybeFixed,
            }),
            shadows,
            spacing,
            sizing: createSizing({
                currentRootFontSizePx: rootFontSize_maybeFixed,
                windowInnerWidth: windowInnerWith_maybeFixed,
            }),
            iconSizesInPxByName: getIconSizesInPxByName({
                getIconSizeInPx,
                windowInnerWidth,
                rootFontSizePx,
            }),
            windowInnerWidth,
        };

        return {
            ...theme_withoutMui,
            muiTheme: themeToMuiTheme({
                theme: theme_withoutMui,
                isLegacyColorPaletteTheSourceOfTruth:
                    colorPalettes.isTruthSourceLegacy,
            }),
        };
    }

    return {
        createTheme,
    };
}

function themeToMuiTheme(params: {
    theme: Omit<Theme, "muiTheme">;
    isLegacyColorPaletteTheSourceOfTruth: boolean;
}): MuiTheme {
    const { theme, isLegacyColorPaletteTheSourceOfTruth } = params;

    return createMuiTheme({
        typography: createMuiTypographyOptions({
            typography: theme.typography,
        }),
        palette: createMuiPaletteOptions({
            isDarkModeEnabled: theme.isDarkModeEnabled,
            ...(isLegacyColorPaletteTheSourceOfTruth
                ? {
                      isLegacyColorPalette: true,
                      colorPaletteLegacy: theme.legacy.colors.palette,
                  }
                : {
                      isLegacyColorPalette: false,
                      colorPalette: theme.colors.palette,
                  }),
        }),
        spacing: createMuiSpacingOptions({ spacing: theme.spacing }),
        breakpoints: {
            values: { xs: 0, ...legacyBreakpointValues },
        },
        components: {
            MuiLink: {
                defaultProps: {
                    underline: "hover",
                },
            },
            MuiDataGrid: {
                styleOverrides: {
                    root: (() => {
                        const set = new WeakSet<
                            (params: GridRowClassNameParams) => string
                        >();

                        const borderNone = {
                            border: "none",
                            "--DataGrid-rowBorderColor": "transparent",
                        };

                        return (params: {
                            ownerState?: {
                                getRowClassName?: (
                                    params: GridRowClassNameParams,
                                ) => string;
                            };
                        }) => {
                            const { ownerState } = params;

                            if (ownerState === undefined) {
                                return borderNone;
                            }

                            if (
                                ownerState.getRowClassName === undefined ||
                                !set.has(ownerState.getRowClassName)
                            ) {
                                const originalGetRowClassName =
                                    ownerState.getRowClassName;

                                ownerState.getRowClassName = params => {
                                    const { indexRelativeToCurrentPage } =
                                        params;

                                    const parityClassName =
                                        indexRelativeToCurrentPage % 2 === 0
                                            ? "even"
                                            : "odd";

                                    const className =
                                        originalGetRowClassName?.(params);

                                    return className === undefined
                                        ? parityClassName
                                        : `${parityClassName} ${className}`;
                                };

                                set.add(ownerState.getRowClassName);
                            }
                            return borderNone;
                        };
                    })(),
                    row: () => {
                        const hoveredAndSelected = {
                            "&.Mui-hovered": {
                                backgroundColor:
                                    theme.colors.useCases.surface[
                                        "surface-hover"
                                    ],
                            },
                            "&.Mui-selected": {
                                backgroundColor:
                                    theme.colors.useCases.surface[
                                        "surface-selected-primary"
                                    ],
                            },
                        };

                        return {
                            "&.even": {
                                backgroundColor:
                                    theme.colors.useCases.surface[
                                        "surface-tertiary"
                                    ],
                                ...hoveredAndSelected,
                            },
                            "&.odd": {
                                backgroundColor:
                                    theme.colors.useCases.backgrounds
                                        .background,
                                ...hoveredAndSelected,
                            },
                        };
                    },
                    cell: {
                        border: "none",
                    },
                    withBorderColor: {
                        borderColor: "transparent",
                    },
                },
            },
        },
    });
}

export const themeContext = createContext<Theme | undefined>(undefined);

export function useTheme(): Theme {
    const theme = useContext(themeContext);

    if (theme === undefined) {
        // If storybook
        if ("__STORYBOOK_ADDONS" in window) {
            // Storybook MDX is unreliable, sometime the components gets rendered
            // without the decorator
            return getAllRedTheme();
        }

        throw new Error(
            "Your app should be wrapped into <OnyxiaUi />. Cannot useTheme() here.",
        );
    }

    return theme;
}

const getAllRedTheme = memoize(() => {
    const { createTheme } = createThemeFactory({
        fontFamilies: {
            primary: "sans-serif",
            secondary: "sans-serif",
        },
        colorPaletteOverride: JSON.parse(
            JSON.stringify(colorPalette_default).replace(
                /"#[^"]"/g,
                `"${colorPaletteLegacy_default.redError.main}"`,
            ),
        ),
    });

    const theme = createTheme({
        isDarkModeEnabled: false,
        windowInnerWidth: window.innerWidth,
        rootFontSizePx: 16,
    });

    return theme;
});
