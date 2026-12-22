import { assert, type Equals, objectKeys } from "tsafe";
import type { TypographyOptions as MuiTypographyOptions } from "@mui/material/styles/createTypography";

import {
    figmaVariablesCollections as figmaVariablesCollections_breakpoints,
    getViewPortCategory,
} from "./breakpoints.js";

/**
 * Source tables for the Figma Design System's "font-family", "font-weight", and
 * "font-typography" collections. The latter is the typography-variant collection
 * (VariableCollectionId:10:1124); check its identity if it is renamed "typography".
 *
 * Agents: inspect the live collections through the Figma MCP before each sync.
 * Preserve font-family aliases as semantic names, map weights through their
 * numeric values, and map scale-<category> modes to viewport-category keys.
 * Variant paths and every mode's measurements come from Figma; HTML defaults
 * currently belong to code. Corresponding public Typography unions must agree
 * with these tables.
 *
 * @see https://www.figma.com/design/7VNDA9zdl8qDVPIwsGNzyO/Design-System
 */
namespace figmaVariablesCollections {
    /**
     * Exact variable names in Figma's "font-family" collection
     * (VariableCollectionId:10:1185). A typography font-family alias references
     * one of these names; its actual typeface depends on the collection's brand
     * mode, not the typography viewport category.
     *
     * Agents: synchronize these keys and Typography.FontFamilyName, preserving
     * alias identity even if multiple names resolve to the same typeface.
     * Concrete CSS font families are supplied by the consumer via fontFamilies.
     * @see https://www.figma.com/design/7VNDA9zdl8qDVPIwsGNzyO/Design-System
     */
    export type FontFamilyName = "primary" | "secondary";

    /**
     * Exact variable names in Figma's "font-weight" collection
     * (VariableCollectionId:977:13), including the spelling "semi-bold".
     *
     * Agents: keep this union, fontWeightValues, and typography weight references
     * aligned. The variant path "label/md/semibold" retains its own Figma spelling;
     * its font-weight value uses the semantic name "semi-bold".
     * @see https://www.figma.com/design/7VNDA9zdl8qDVPIwsGNzyO/Design-System
     */
    export type FontWeightName = "normal" | "medium" | "semi-bold" | "bold";

    /**
     * Figma "font-weight" collection, default mode:
     * <name> -> fontWeightValues[<name>], a numeric CSS font weight.
     *
     * Agents: copy the current numeric values and update FontWeightName and
     * Typography.FontWeight together. Typography variables may contain either
     * aliases to this collection or literal numbers; map both to the matching
     * FontWeightName instead of guessing from a variant's name.
     * @see https://www.figma.com/design/7VNDA9zdl8qDVPIwsGNzyO/Design-System
     */
    export const fontWeightValues = {
        normal: 400,
        medium: 500,
        "semi-bold": 600,
        bold: 700,
    } as const satisfies Record<FontWeightName, number>;

    /**
     * Figma "font-typography" collection (VariableCollectionId:10:1124):
     * <use-case>/<property> in mode scale-<category> maps to
     * typographyUseCases[<use-case>][<category>][<property>].
     * For example, display/lg/font-size in scale-small -> ["display/lg"].small["font-size"].
     * Variant-size segments such as lg/sm are preserved; they are not viewport modes.
     *
     * Agents: read every use case and all three modes through the Figma MCP.
     * Keep font-family aliases as FontFamilyName keys, and translate numeric or
     * aliased font weights through fontWeightValues. Store font-size and line-height
     * as unscaled Figma pixel measurements. Preserve fractional measurements and
     * unusual proportions; normalize only floating-point noise within 0.000001px
     * (for example 27.200000762939453 -> 27.2).
     *
     * Current source naming exceptions:
     * - font-weight-medium and font-weight-semi-bold both map to "font-weight".
     * - copy/md-mono/mono-font-size maps to that use case's "font-size".
     * - label/md/bold and label/md/semibold define only a weight override.
     *   Their Figma text styles bind font-family, font-size, and line-height to
     *   label/md/default/<property>; repeat those shared values for each viewport category.
     *   Recheck these style bindings if the designer changes those variants.
     *
     * "html-component" is not yet a Figma variable. These are code-chosen defaults:
     * display -> h1; heading xl/lg/md/sm -> h2/h3/h4/h5; copy (including mono) -> p;
     * label and button text -> span, so they can be used inside actual controls.
     * Keep each use case's tag stable across viewport categories. Preserve these
     * defaults during token-only syncs until explicit HTML semantics exist in Figma.
     *
     * After adding, removing, or renaming a use case, update Typography.UseCaseName
     * and Typography.HtmlComponent so their equality checks still match this table.
     * @see https://www.figma.com/design/7VNDA9zdl8qDVPIwsGNzyO/Design-System
     */
    export const typographyUseCases = {
        "display/lg": {
            large: {
                "font-family": "primary",
                "font-weight": "bold",
                "font-size": 86,
                "line-height": 84,
                "html-component": "h1",
            },
            medium: {
                "font-family": "primary",
                "font-weight": "bold",
                "font-size": 64,
                "line-height": 60,
                "html-component": "h1",
            },
            small: {
                "font-family": "primary",
                "font-weight": "bold",
                "font-size": 48,
                "line-height": 40,
                "html-component": "h1",
            },
        },
        "display/sm": {
            large: {
                "font-family": "primary",
                "font-weight": "bold",
                "font-size": 45,
                "line-height": 52,
                "html-component": "h1",
            },
            medium: {
                "font-family": "primary",
                "font-weight": "bold",
                "font-size": 40,
                "line-height": 48,
                "html-component": "h1",
            },
            small: {
                "font-family": "primary",
                "font-weight": "bold",
                "font-size": 32,
                "line-height": 40,
                "html-component": "h1",
            },
        },
        "heading/xl": {
            large: {
                "font-family": "primary",
                "font-weight": "bold",
                "font-size": 36,
                "line-height": 40,
                "html-component": "h2",
            },
            medium: {
                "font-family": "primary",
                "font-weight": "bold",
                "font-size": 32,
                "line-height": 38,
                "html-component": "h2",
            },
            small: {
                "font-family": "primary",
                "font-weight": "bold",
                "font-size": 28,
                "line-height": 36,
                "html-component": "h2",
            },
        },
        "heading/lg": {
            large: {
                "font-family": "primary",
                "font-weight": "semi-bold",
                "font-size": 28,
                "line-height": 36,
                "html-component": "h3",
            },
            medium: {
                "font-family": "primary",
                "font-weight": "semi-bold",
                "font-size": 24,
                "line-height": 32,
                "html-component": "h3",
            },
            small: {
                "font-family": "primary",
                "font-weight": "semi-bold",
                "font-size": 18,
                "line-height": 25.5,
                "html-component": "h3",
            },
        },
        "heading/md": {
            large: {
                "font-family": "primary",
                "font-weight": "semi-bold",
                "font-size": 24,
                "line-height": 32,
                "html-component": "h4",
            },
            medium: {
                "font-family": "primary",
                "font-weight": "semi-bold",
                "font-size": 18,
                "line-height": 25.5,
                "html-component": "h4",
            },
            small: {
                "font-family": "primary",
                "font-weight": "semi-bold",
                "font-size": 16,
                "line-height": 23.6,
                "html-component": "h4",
            },
        },
        "heading/sm": {
            large: {
                "font-family": "primary",
                "font-weight": "semi-bold",
                "font-size": 20,
                "line-height": 27.2,
                "html-component": "h5",
            },
            medium: {
                "font-family": "primary",
                "font-weight": "semi-bold",
                "font-size": 16,
                "line-height": 23.6,
                "html-component": "h5",
            },
            small: {
                "font-family": "primary",
                "font-weight": "semi-bold",
                "font-size": 14,
                "line-height": 20.5,
                "html-component": "h5",
            },
        },
        "label/xl": {
            large: {
                "font-family": "primary",
                "font-weight": "medium",
                "font-size": 20,
                "line-height": 27.2,
                "html-component": "span",
            },
            medium: {
                "font-family": "primary",
                "font-weight": "medium",
                "font-size": 16,
                "line-height": 23.6,
                "html-component": "span",
            },
            small: {
                "font-family": "primary",
                "font-weight": "medium",
                "font-size": 14,
                "line-height": 20.5,
                "html-component": "span",
            },
        },
        "label/lg": {
            large: {
                "font-family": "primary",
                "font-weight": "medium",
                "font-size": 18,
                "line-height": 25.5,
                "html-component": "span",
            },
            medium: {
                "font-family": "primary",
                "font-weight": "medium",
                "font-size": 16,
                "line-height": 23.6,
                "html-component": "span",
            },
            small: {
                "font-family": "primary",
                "font-weight": "medium",
                "font-size": 14,
                "line-height": 20.5,
                "html-component": "span",
            },
        },
        "label/md/default": {
            large: {
                "font-family": "primary",
                "font-weight": "medium",
                "font-size": 16,
                "line-height": 23.6,
                "html-component": "span",
            },
            medium: {
                "font-family": "primary",
                "font-weight": "medium",
                "font-size": 14,
                "line-height": 20.5,
                "html-component": "span",
            },
            small: {
                "font-family": "primary",
                "font-weight": "medium",
                "font-size": 12,
                "line-height": 16,
                "html-component": "span",
            },
        },
        "label/md/bold": {
            large: {
                "font-family": "primary",
                "font-weight": "bold",
                "font-size": 16,
                "line-height": 23.6,
                "html-component": "span",
            },
            medium: {
                "font-family": "primary",
                "font-weight": "bold",
                "font-size": 14,
                "line-height": 20.5,
                "html-component": "span",
            },
            small: {
                "font-family": "primary",
                "font-weight": "bold",
                "font-size": 12,
                "line-height": 16,
                "html-component": "span",
            },
        },
        "label/md/semibold": {
            large: {
                "font-family": "primary",
                "font-weight": "semi-bold",
                "font-size": 16,
                "line-height": 23.6,
                "html-component": "span",
            },
            medium: {
                "font-family": "primary",
                "font-weight": "semi-bold",
                "font-size": 14,
                "line-height": 20.5,
                "html-component": "span",
            },
            small: {
                "font-family": "primary",
                "font-weight": "semi-bold",
                "font-size": 12,
                "line-height": 16,
                "html-component": "span",
            },
        },
        "label/sm": {
            large: {
                "font-family": "primary",
                "font-weight": "medium",
                "font-size": 14,
                "line-height": 20.5,
                "html-component": "span",
            },
            medium: {
                "font-family": "primary",
                "font-weight": "medium",
                "font-size": 12,
                "line-height": 16,
                "html-component": "span",
            },
            small: {
                "font-family": "primary",
                "font-weight": "medium",
                "font-size": 12,
                "line-height": 14,
                "html-component": "span",
            },
        },
        "label/xs": {
            large: {
                "font-family": "primary",
                "font-weight": "medium",
                "font-size": 12,
                "line-height": 16,
                "html-component": "span",
            },
            medium: {
                "font-family": "primary",
                "font-weight": "medium",
                "font-size": 12,
                "line-height": 16,
                "html-component": "span",
            },
            small: {
                "font-family": "primary",
                "font-weight": "medium",
                "font-size": 12,
                "line-height": 12,
                "html-component": "span",
            },
        },
        "copy/lg": {
            large: {
                "font-family": "primary",
                "font-weight": "normal",
                "font-size": 20,
                "line-height": 27.2,
                "html-component": "p",
            },
            medium: {
                "font-family": "primary",
                "font-weight": "normal",
                "font-size": 18,
                "line-height": 25.5,
                "html-component": "p",
            },
            small: {
                "font-family": "primary",
                "font-weight": "normal",
                "font-size": 16,
                "line-height": 23.6,
                "html-component": "p",
            },
        },
        "copy/md": {
            large: {
                "font-family": "primary",
                "font-weight": "normal",
                "font-size": 16,
                "line-height": 23.6,
                "html-component": "p",
            },
            medium: {
                "font-family": "primary",
                "font-weight": "normal",
                "font-size": 14,
                "line-height": 20.5,
                "html-component": "p",
            },
            small: {
                "font-family": "primary",
                "font-weight": "normal",
                "font-size": 12,
                "line-height": 16,
                "html-component": "p",
            },
        },
        "copy/sm": {
            large: {
                "font-family": "primary",
                "font-weight": "normal",
                "font-size": 14,
                "line-height": 20.5,
                "html-component": "p",
            },
            medium: {
                "font-family": "primary",
                "font-weight": "normal",
                "font-size": 12,
                "line-height": 16,
                "html-component": "p",
            },
            small: {
                "font-family": "primary",
                "font-weight": "normal",
                "font-size": 12,
                "line-height": 14,
                "html-component": "p",
            },
        },
        "copy/xs": {
            large: {
                "font-family": "primary",
                "font-weight": "normal",
                "font-size": 12,
                "line-height": 16,
                "html-component": "p",
            },
            medium: {
                "font-family": "primary",
                "font-weight": "normal",
                "font-size": 12,
                "line-height": 16,
                "html-component": "p",
            },
            small: {
                "font-family": "primary",
                "font-weight": "normal",
                "font-size": 12,
                "line-height": 12,
                "html-component": "p",
            },
        },
        "copy/md-mono": {
            large: {
                "font-family": "secondary",
                "font-weight": "semi-bold",
                "font-size": 16,
                "line-height": 23.5,
                "html-component": "p",
            },
            medium: {
                "font-family": "secondary",
                "font-weight": "semi-bold",
                "font-size": 14,
                "line-height": 20.5,
                "html-component": "p",
            },
            small: {
                "font-family": "secondary",
                "font-weight": "semi-bold",
                "font-size": 12,
                "line-height": 16,
                "html-component": "p",
            },
        },
        "copy/sm-mono": {
            large: {
                "font-family": "secondary",
                "font-weight": "normal",
                "font-size": 14,
                "line-height": 20.5,
                "html-component": "p",
            },
            medium: {
                "font-family": "secondary",
                "font-weight": "normal",
                "font-size": 12,
                "line-height": 16,
                "html-component": "p",
            },
            small: {
                "font-family": "secondary",
                "font-weight": "normal",
                "font-size": 12,
                "line-height": 12,
                "html-component": "p",
            },
        },
        "copy/xs-mono": {
            large: {
                "font-family": "secondary",
                "font-weight": "normal",
                "font-size": 12,
                "line-height": 16,
                "html-component": "p",
            },
            medium: {
                "font-family": "secondary",
                "font-weight": "normal",
                "font-size": 12,
                "line-height": 16,
                "html-component": "p",
            },
            small: {
                "font-family": "secondary",
                "font-weight": "normal",
                "font-size": 12,
                "line-height": 12,
                "html-component": "p",
            },
        },
        "button/lg": {
            large: {
                "font-family": "primary",
                "font-weight": "semi-bold",
                "font-size": 16,
                "line-height": 23.6,
                "html-component": "span",
            },
            medium: {
                "font-family": "primary",
                "font-weight": "semi-bold",
                "font-size": 14,
                "line-height": 20.5,
                "html-component": "span",
            },
            small: {
                "font-family": "primary",
                "font-weight": "semi-bold",
                "font-size": 12,
                "line-height": 16,
                "html-component": "span",
            },
        },
        "button/md": {
            large: {
                "font-family": "primary",
                "font-weight": "semi-bold",
                "font-size": 14,
                "line-height": 20.5,
                "html-component": "span",
            },
            medium: {
                "font-family": "primary",
                "font-weight": "semi-bold",
                "font-size": 12,
                "line-height": 16,
                "html-component": "span",
            },
            small: {
                "font-family": "primary",
                "font-weight": "semi-bold",
                "font-size": 12,
                "line-height": 14,
                "html-component": "span",
            },
        },
        "button/xs": {
            large: {
                "font-family": "primary",
                "font-weight": "semi-bold",
                "font-size": 12,
                "line-height": 16,
                "html-component": "span",
            },
            medium: {
                "font-family": "primary",
                "font-weight": "semi-bold",
                "font-size": 12,
                "line-height": 16,
                "html-component": "span",
            },
            small: {
                "font-family": "primary",
                "font-weight": "semi-bold",
                "font-size": 12,
                "line-height": 12,
                "html-component": "span",
            },
        },
    } as const satisfies Record<
        string,
        Record<
            figmaVariablesCollections_breakpoints.ViewportCategory,
            {
                "font-family": FontFamilyName;
                "font-weight": FontWeightName;
                "font-size": number;
                "line-height": number;
                "html-component": keyof HTMLElementTagNameMap;
            }
        >
    >;
}

export type Typography = {
    currentRootFontSizePx: number;
    fontFamilies: Record<Typography.FontFamilyName, string>;
    useCases: Record<Typography.UseCaseName, Typography.UseCase>;
};

export namespace Typography {
    export type FontFamilyName = "primary" | "secondary";
    assert<Equals<FontFamilyName, figmaVariablesCollections.FontFamilyName>>;

    export type UseCaseName =
        | "display/lg"
        | "display/sm"
        | "heading/xl"
        | "heading/lg"
        | "heading/md"
        | "heading/sm"
        | "label/xl"
        | "label/lg"
        | "label/md/default"
        | "label/md/bold"
        | "label/md/semibold"
        | "label/sm"
        | "label/xs"
        | "copy/lg"
        | "copy/md"
        | "copy/sm"
        | "copy/xs"
        | "copy/md-mono"
        | "copy/sm-mono"
        | "copy/xs-mono"
        | "button/lg"
        | "button/md"
        | "button/xs";
    assert<
        Equals<
            UseCaseName,
            keyof typeof figmaVariablesCollections.typographyUseCases
        >
    >;

    export type HtmlComponent = "h1" | "h2" | "h3" | "h4" | "h5" | "p" | "span";
    assert<
        Equals<
            HtmlComponent,
            (typeof figmaVariablesCollections.typographyUseCases)[UseCaseName][figmaVariablesCollections_breakpoints.ViewportCategory]["html-component"]
        >
    >;

    export type FontWeight = 400 | 500 | 600 | 700;
    assert<
        Equals<
            FontWeight,
            (typeof figmaVariablesCollections.fontWeightValues)[figmaVariablesCollections.FontWeightName]
        >
    >;

    export type UseCase = {
        htmlComponent: Typography.HtmlComponent;
        style: Style;
    };

    export type Style = {
        fontFamily: string;
        fontWeight: FontWeight;
        fontSize: `${number}px`;
        lineHeight: `${number}px`;
    };
}

export const DEFAULT_ROOT_FONT_SIZE_IN_PX = 16;

export function fixedPxToRem(px: number): number {
    return px / DEFAULT_ROOT_FONT_SIZE_IN_PX;
}

export function remToPx(params: {
    valueRem: number;
    currentRootFontSizePx: number;
}): number {
    const { valueRem, currentRootFontSizePx } = params;
    return ~~(valueRem * currentRootFontSizePx);
}

function figmaUseCaseToUseCase(params: {
    useCase_figma: (typeof figmaVariablesCollections.typographyUseCases)[Typography.UseCaseName];
    fontFamilies: Record<Typography.FontFamilyName, string>;
    windowInnerWidth: number;
    currentRootFontSizePx: number;
}): Typography.UseCase {
    const {
        useCase_figma,
        fontFamilies,
        windowInnerWidth,
        currentRootFontSizePx,
    } = params;

    const o = useCase_figma[getViewPortCategory({ windowInnerWidth })];

    const fixedPxToPx = (fixedPx: number) =>
        remToPx({
            currentRootFontSizePx,
            valueRem: fixedPxToRem(fixedPx),
        });

    return {
        htmlComponent: o["html-component"],
        style: {
            fontFamily: fontFamilies[o["font-family"]],
            fontWeight:
                figmaVariablesCollections.fontWeightValues[o["font-weight"]],
            fontSize: `${fixedPxToPx(o["font-size"])}px`,
            lineHeight: `${fixedPxToPx(o["line-height"])}px`,
        },
    };
}

export function createTypography(params: {
    fontFamilies: Record<Typography.FontFamilyName, string>;
    windowInnerWidth: number;
    currentRootFontSizePx: number;
}): Typography {
    const { fontFamilies, windowInnerWidth, currentRootFontSizePx } = params;

    const typography: Typography = {
        currentRootFontSizePx,
        fontFamilies,
        useCases: {} as any,
    };

    objectKeys(figmaVariablesCollections.typographyUseCases).forEach(
        useCaseName =>
            (typography.useCases[useCaseName] = figmaUseCaseToUseCase({
                useCase_figma:
                    figmaVariablesCollections.typographyUseCases[useCaseName],
                fontFamilies,
                currentRootFontSizePx,
                windowInnerWidth,
            })),
    );

    return typography;
}

/**
 * Maps the resolved typography use cases to MUI's standard variants.
 * MUI h1-h6 follow visual size order: display/lg, display/sm, then the four
 * heading sizes. These variant names select styles; they do not change the
 * default HTML elements of the Onyxia typography use cases.
 *
 * All measurements and font families are already resolved by createTypography;
 * do not scale them again here. Disable MUI's additional tracking and uppercase
 * defaults so its variants use the same typography as the Onyxia components.
 * There is no light font weight in the design system, so it uses normal.
 *
 * @example
 * const muiTheme = createMuiTheme({ typography: createMuiTypographyOptions({ typography }) });
 */
export function createMuiTypographyOptions(params: {
    typography: Typography;
}): MuiTypographyOptions {
    const { typography } = params;
    const { useCases, fontFamilies } = typography;
    const { fontWeightValues } = figmaVariablesCollections;

    return {
        fontFamily: fontFamilies.primary,
        fontWeightLight: fontWeightValues.normal,
        fontWeightRegular: fontWeightValues.normal,
        fontWeightMedium: fontWeightValues.medium,
        fontWeightBold: fontWeightValues.bold,
        allVariants: {
            letterSpacing: "normal",
            textTransform: "none",
        },
        h1: useCases["display/lg"].style,
        h2: useCases["display/sm"].style,
        h3: useCases["heading/xl"].style,
        h4: useCases["heading/lg"].style,
        h5: useCases["heading/md"].style,
        h6: useCases["heading/sm"].style,
        subtitle1: useCases["label/lg"].style,
        subtitle2: useCases["label/md/default"].style,
        body1: useCases["copy/md"].style,
        body2: useCases["copy/sm"].style,
        caption: useCases["copy/xs"].style,
        button: useCases["button/md"].style,
        overline: useCases["label/xs"].style,
    };
}
