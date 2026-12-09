import {
    createTheme as createMuiTheme,
    unstable_createMuiStrictModeTheme,
} from "@mui/material/styles";
// cf https://mui.com/x/react-data-grid/getting-started/#typescript
import type {} from "@mui/x-data-grid/themeAugmentation";
import {
    type PaletteBase,
    ColorUseCases,
    paletteBase,
    createColorUseCases,
} from "./color.js";
import {
    type LegacyPalette,
    type LegacyColorUseCases,
    createLegacyPalette,
    createLegacyColorUseCases,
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
import { alpha } from "@mui/material/styles";
import { type GridRowClassNameParams } from "@mui/x-data-grid";

export type Theme<
    Palette extends PaletteBase = PaletteBase,
    CustomTypographyVariantName extends string = never,
> = {
    isDarkModeEnabled: boolean;
    colors: {
        palette: Palette;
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
            palette: LegacyPalette;
            useCases: LegacyColorUseCases;
            getUseCases: (params: {
                isDarkModeEnabled: boolean;
            }) => LegacyColorUseCases;
        };
    };
};

export type ParamsOfCreateThemeFactory<
    Palette extends PaletteBase,
    CustomTypographyVariantName extends string,
> = {
    palette?: Palette | ((params: { isDarkModeEnabled: boolean }) => Palette);
    isReactStrictModeEnabled?: boolean;
    getTypographyDesc?: GetTypographyDesc<CustomTypographyVariantName>;
    spacingConfig?: SpacingConfig;
    getIconSizeInPx?: GetIconSizeInPx;
};

export function createThemeFactory<
    Palette extends PaletteBase = PaletteBase,
    CustomTypographyVariantName extends string = never,
>(params: ParamsOfCreateThemeFactory<Palette, CustomTypographyVariantName>) {
    const {
        //palette_params = defaultPalette as NonNullable<(typeof params)["palette"]>,
        palette: palette_params,
        getTypographyDesc = defaultGetTypographyDesc as NonNullable<
            (typeof params)["getTypographyDesc"]
        >,
        isReactStrictModeEnabled = false,
        spacingConfig = defaultSpacingConfig,
        getIconSizeInPx = defaultGetIconSizeInPx,
    } = params;

    const getPalette = (params: { isDarkModeEnabled: boolean }): Palette => {
        if (palette_params === undefined) {
            // @ts-expect-error
            return paletteBase;
        }

        const { isDarkModeEnabled } = params;

        if (typeof palette_params === "function") {
            return palette_params({ isDarkModeEnabled });
        }

        return palette_params;
    };

    function createTheme(params: {
        isDarkModeEnabled: boolean;
        windowInnerWidth: number;
        rootFontSizePx: number;
    }): Theme<Palette, CustomTypographyVariantName> {
        const { isDarkModeEnabled, windowInnerWidth, rootFontSizePx } = params;

        const typographyDesc = getTypographyDesc({
            windowInnerWidth,
            rootFontSizePx,
        });

        const getPalette_memoized = memoize((isDarkModeEnabled: boolean) =>
            getPalette({ isDarkModeEnabled }),
        );

        const createColorUseCases_memoized = memoize(
            (isDarkModeEnabled: boolean) =>
                createColorUseCases({
                    palette: getPalette_memoized(isDarkModeEnabled),
                    isDarkModeEnabled,
                }),
        );

        const createLegacyPalette_memoized = memoize(
            (isDarkModeEnabled: boolean) =>
                createLegacyPalette(getPalette_memoized(isDarkModeEnabled)),
        );

        const createLegacyColorUseCases_memoized = memoize(
            (isDarkModeEnabled: boolean) =>
                createLegacyColorUseCases({
                    isDarkModeEnabled,
                    legacyPalette:
                        createLegacyPalette_memoized(isDarkModeEnabled),
                }),
        );

        const palette = getPalette_memoized(isDarkModeEnabled);
        const colorUseCases = createColorUseCases_memoized(isDarkModeEnabled);
        const legacyPalette = createLegacyPalette_memoized(isDarkModeEnabled);
        const legacyColorUseCase =
            createLegacyColorUseCases_memoized(isDarkModeEnabled);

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
                palette,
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
                                    backgroundColor: alpha(
                                        legacyColorUseCase.typography.textFocus,
                                        0.6,
                                    ),
                                },
                                "&.Mui-selected": {
                                    backgroundColor: alpha(
                                        legacyColorUseCase.typography.textFocus,
                                        0.2,
                                    ),
                                },
                            };

                            return {
                                "&.even": {
                                    backgroundColor:
                                        legacyColorUseCase.surfaces.surface2,
                                    ...hoveredAndSelected,
                                },
                                "&.odd": {
                                    backgroundColor:
                                        legacyColorUseCase.surfaces.background,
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
                palette,
                useCases: colorUseCases,
                getUseCases: ({ isDarkModeEnabled }) =>
                    createColorUseCases_memoized(isDarkModeEnabled),
            },
            legacy: {
                colors: {
                    palette: legacyPalette,
                    useCases: legacyColorUseCase,
                    getUseCases: ({ isDarkModeEnabled }) =>
                        createLegacyColorUseCases_memoized(isDarkModeEnabled),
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
            // Storybook MDX is unrelyable, sometime the components gets rendered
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
        palette: JSON.parse(
            JSON.stringify(paletteBase).replace(
                /"#[^"]"/g,
                `"${createLegacyPalette(paletteBase).redError.main}"`,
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
