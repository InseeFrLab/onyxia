import {
    createTheme as createMuiTheme,
    unstable_createMuiStrictModeTheme,
} from "@mui/material/styles";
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
import type { GetTypographyDesc } from "./typography.js";
import {
    defaultGetTypographyDesc,
    createMuiTypographyOptions,
    getComputedTypography,
} from "./typography.js";
import { createMuiPaletteOptions } from "./color.js";
import { shadows } from "./shadows.js";
import { defaultSpacingConfig } from "./spacing.js";
import type { SpacingConfig, Spacing } from "./spacing.js";
import type { GetIconSizeInPx } from "./icon.js";
import { defaultGetIconSizeInPx, getIconSizesInPxByName } from "./icon.js";
import { breakpointsValues } from "./breakpoints.js";
import { capitalize } from "tsafe/capitalize";
import type { Theme as MuiTheme } from "@mui/material";
import type { ComputedTypography } from "./typography.js";
import type { IconSizeName } from "./icon.js";
import { useContext, createContext } from "react";
import { memoize } from "../tools/memoize.js";
import { type GridRowClassNameParams } from "@mui/x-data-grid";
import type { DeepPartial } from "../tools/DeepPartial.js";
import { mergeDeep } from "../tools/mergeDeep.js";

export type Theme<CustomTypographyVariantName extends string = never> = {
    isDarkModeEnabled: boolean;
    colors: {
        palette: ColorPalette;
        useCases: ColorUseCases;
        getUseCases: (params: { isDarkModeEnabled: boolean }) => ColorUseCases;
    };
    typography: ComputedTypography<CustomTypographyVariantName>;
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
    };
};

export type ParamsOfCreateThemeFactory<
    CustomTypographyVariantName extends string,
> = {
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
    isReactStrictModeEnabled?: boolean;
    getTypographyDesc?: GetTypographyDesc<CustomTypographyVariantName>;
    spacingConfig?: SpacingConfig;
    getIconSizeInPx?: GetIconSizeInPx;
};

export function createThemeFactory<
    CustomTypographyVariantName extends string = never,
>(params: ParamsOfCreateThemeFactory<CustomTypographyVariantName>) {
    const {
        colorPaletteOverride,
        getTypographyDesc = defaultGetTypographyDesc as NonNullable<
            (typeof params)["getTypographyDesc"]
        >,
        isReactStrictModeEnabled = false,
        spacingConfig = defaultSpacingConfig,
        getIconSizeInPx = defaultGetIconSizeInPx,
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
    }): Theme<CustomTypographyVariantName> {
        const { isDarkModeEnabled, windowInnerWidth, rootFontSizePx } = params;

        const typographyDesc = getTypographyDesc({
            windowInnerWidth,
            rootFontSizePx,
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
                rootFontSizePx: typographyDesc.rootFontSizePx,
            });

        const muiTheme = (
            isReactStrictModeEnabled
                ? unstable_createMuiStrictModeTheme
                : createMuiTheme
        )({
            // https://material-ui.com/customization/palette/#using-a-color-object
            typography: createMuiTypographyOptions({
                typographyDesc,
            }),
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
                values: { xs: 0, ...breakpointsValues },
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
            colors: {
                palette: colorPalettes.colorPalette,
                useCases: colorUseCases,
                getUseCases: ({ isDarkModeEnabled }) =>
                    createColorUseCases_memoized(isDarkModeEnabled),
            },
            legacy: {
                colors: {
                    palette: colorPalettes.colorPaletteLegacy,
                    useCases: colorUseCasesLegacy,
                    getUseCases: ({ isDarkModeEnabled }) =>
                        createColorUseCasesLegacy_memoized(isDarkModeEnabled),
                },
            },
            typography: getComputedTypography({ typographyDesc }),
            isDarkModeEnabled,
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
                rootFontSizePx: typographyDesc.rootFontSizePx,
            }),
            windowInnerWidth,
        };
    }

    return {
        createTheme,
    };
}

export const themeContext = createContext<Theme | undefined>(undefined);

export function useTheme<T = Theme>(): T {
    const theme = useContext(themeContext);

    if (theme === undefined) {
        // If storybook
        if ("__STORYBOOK_ADDONS" in window) {
            // Storybook MDX is unreliable, sometime the components gets rendered
            // without the decorator
            return getAllRedTheme() as T;
        }

        throw new Error(
            "Your app should be wrapped into <OnyxiaUi />. Cannot useTheme() here.",
        );
    }

    return theme as T;
}

const getAllRedTheme = memoize(() => {
    const { createTheme } = createThemeFactory({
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
