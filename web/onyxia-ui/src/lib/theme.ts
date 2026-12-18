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
    DEFAULT_ROOT_FONT_SIZE_IN_PX,
} from "./typography.js";
import { breakpointValues } from "./breakpoints.js";
import {
    type LegacyTypography,
    createLegacyTypography,
    createMuiTypographyOptions,
} from "./typography.legacy.js";
import { createMuiPaletteOptions } from "./color.js";
import { shadows } from "./shadows.js";
import { defaultSpacingConfig } from "./spacing.js";
import type { SpacingConfig, Spacing } from "./spacing.js";
import type { GetIconSizeInPx } from "./icon.js";
import { defaultGetIconSizeInPx, getIconSizesInPxByName } from "./icon.js";
import { legacyBreakpointValues } from "./breakpoints.legacy.js";
import { capitalize } from "tsafe/capitalize";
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
        breakpointValues: typeof legacyBreakpointValues;
    };
};

export type ParamsOfCreateThemeFactory = {
    fontFamilies: Record<Typography.FontFamilyName, string>;
    responsiveness?: {
        /** default: true */
        adaptFontSizeToScreenSize?: boolean;
        /** default: true */
        fontSizeProportionalToRootFontSize: boolean;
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
    spacingConfig?: SpacingConfig;
    getIconSizeInPx?: GetIconSizeInPx;
};

export function createThemeFactory(params: ParamsOfCreateThemeFactory) {
    const {
        fontFamilies,
        colorPaletteOverride,
        spacingConfig = defaultSpacingConfig,
        getIconSizeInPx = defaultGetIconSizeInPx,
        responsiveness: {
            fontSizeProportionalToRootFontSize = true,
            adaptFontSizeToScreenSize = true,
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

        const windowInnerWith_typography = adaptFontSizeToScreenSize
            ? windowInnerWidth
            : breakpointValues.xl;

        const rootFontSize_typography = fontSizeProportionalToRootFontSize
            ? rootFontSizePx
            : DEFAULT_ROOT_FONT_SIZE_IN_PX;

        const legacyTypography = createLegacyTypography({
            fontFamily: fontFamilies.primary,
            windowInnerWidth: adaptFontSizeToScreenSize
                ? windowInnerWidth
                : legacyBreakpointValues.xl,
            rootFontSizePx: rootFontSize_typography,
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

        const spacingConfig_local = (
            factorOrExplicitNumberOfPx: number | `${number}px`,
        ) =>
            spacingConfig({
                factorOrExplicitNumberOfPx,
                windowInnerWidth,
                rootFontSizePx,
            });

        const muiTheme = createMuiTheme({
            typography: createMuiTypographyOptions({ legacyTypography }),
            palette: createMuiPaletteOptions({
                isDarkModeEnabled,
                ...(colorPalettes.isTruthSourceLegacy
                    ? {
                          isLegacyColorPalette: true,
                          colorPaletteLegacy: colorPalettes.colorPaletteLegacy,
                      }
                    : {
                          isLegacyColorPalette: false,
                          colorPalette: colorPalettes.colorPalette,
                      }),
            }),
            spacing: spacingConfig_local,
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
                                        colorUseCases.surface["surface-hover"],
                                },
                                "&.Mui-selected": {
                                    backgroundColor:
                                        colorUseCases.surface[
                                            "surface-selected-primary"
                                        ],
                                },
                            };

                            return {
                                "&.even": {
                                    backgroundColor:
                                        colorUseCases.surface[
                                            "surface-tertiary"
                                        ],
                                    ...hoveredAndSelected,
                                },
                                "&.odd": {
                                    backgroundColor:
                                        colorUseCases.backgrounds.background,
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

        return {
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
                breakpointValues: legacyBreakpointValues,
            },
            typography: createTypography({
                fontFamilies,
                windowInnerWidth: windowInnerWith_typography,
                currentRootFontSizePx: rootFontSize_typography,
            }),
            shadows,
            spacing: (() => {
                const toFinalValue = (value: number | string) =>
                    typeof value === "number"
                        ? `${spacingConfig_local(value)}px`
                        : value;

                const out = ((
                    valueOrObject:
                        | number
                        | Record<"topBottom" | "rightLeft", number | string>,
                ): string | number => {
                    if (typeof valueOrObject === "number") {
                        return spacingConfig_local(valueOrObject);
                    }

                    const { rightLeft, topBottom } = valueOrObject;

                    return [topBottom, rightLeft, topBottom, rightLeft]
                        .map(toFinalValue)
                        .join(" ");
                }) as any as Spacing;

                const f = (params: {
                    axis: "vertical" | "horizontal";
                    kind: "padding" | "margin";
                    value: number | string;
                }): Record<string, string> => {
                    const { axis, kind, value } = params;

                    const finalValue =
                        typeof value === "number"
                            ? `${spacingConfig_local(value)}px`
                            : value;

                    return Object.fromEntries(
                        (() => {
                            switch (axis) {
                                case "horizontal":
                                    return ["left", "right"];
                                case "vertical":
                                    return ["top", "bottom"];
                            }
                        })().map(direction => [
                            `${kind}${capitalize(direction)}`,
                            finalValue,
                        ]),
                    );
                };

                out.rightLeft = (kind, value) =>
                    f({ axis: "horizontal", kind, value });
                out.topBottom = (kind, value) =>
                    f({ axis: "vertical", kind, value });

                return out;
            })(),
            muiTheme,
            iconSizesInPxByName: getIconSizesInPxByName({
                getIconSizeInPx,
                windowInnerWidth,
                rootFontSizePx,
            }),
            windowInnerWidth,
        };
    }

    return {
        createTheme,
    };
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
