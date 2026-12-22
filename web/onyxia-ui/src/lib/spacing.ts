import { assert, type Equals, objectFromEntries, capitalize } from "tsafe";
import {
    figmaVariablesCollections as figmaVariablesCollections_breakpoints,
    getViewPortCategory,
} from "./breakpoints.js";
import { fixedPxToRem, remToPx } from "./typography.js";

/**
 * Source table for the Figma Design System's "spacing" collection
 * (VariableCollectionId:1:697). Numeric token names select a step in the scale;
 * the scale-large, scale-medium, and scale-small modes select its viewport size.
 * Spacing and typography share the categories defined in breakpoints.ts.
 *
 * Humans and agents: inspect the live collection through the Figma MCP before
 * synchronizing. Copy every token in every mode; do not infer missing values
 * from a multiplier or from the neighboring tokens. Keep the public Spacing.Name
 * union aligned with the table. Read Figma only; edit it only when requested.
 *
 * @see https://www.figma.com/design/7VNDA9zdl8qDVPIwsGNzyO/Design-System
 */
namespace figmaVariableCollections {
    /**
     * Figma variable <n> in mode scale-<category> maps to spacing[n][category].
     * For example, variable "5" in scale-medium -> spacing[5].medium = 16.
     * The current Figma names are "0" through "12", without a "spacing-" prefix.
     * These are unscaled pixel measurements at a 16px root font size; the step
     * number is a token name, not a pixel value or a multiple of a fixed unit.
     *
     * Agents: read all values in collection VariableCollectionId:1:697, including
     * repeated values across steps and modes. Preserve fractional measurements;
     * if a value becomes an alias, follow it to its numeric value in that mode.
     * Update Spacing.Name if tokens are added, removed, or renamed. If viewport
     * modes change, synchronize ViewportCategory and its aliases in breakpoints.ts
     * with this table and typography.ts; do not duplicate breakpoint pixels here.
     *
     * @see https://www.figma.com/design/7VNDA9zdl8qDVPIwsGNzyO/Design-System
     */
    export const spacing = {
        0: {
            large: 0,
            medium: 0,
            small: 0,
        },
        1: {
            large: 4,
            medium: 4,
            small: 4,
        },
        2: {
            large: 8,
            medium: 8,
            small: 8,
        },
        3: {
            large: 12,
            medium: 12,
            small: 8,
        },
        4: {
            large: 16,
            medium: 12,
            small: 12,
        },
        5: {
            large: 24,
            medium: 16,
            small: 12,
        },
        6: {
            large: 32,
            medium: 24,
            small: 16,
        },
        7: {
            large: 40,
            medium: 32,
            small: 24,
        },
        8: {
            large: 48,
            medium: 40,
            small: 32,
        },
        9: {
            large: 56,
            medium: 48,
            small: 40,
        },
        10: {
            large: 64,
            medium: 56,
            small: 48,
        },
        11: {
            large: 72,
            medium: 64,
            small: 56,
        },
        12: {
            large: 80,
            medium: 72,
            small: 64,
        },
    } as const satisfies Record<
        number,
        Record<figmaVariablesCollections_breakpoints.ViewportCategory, number>
    >;

    /** Numeric names of the live Figma spacing variables, derived from the table. */
    export type SpacingName = keyof typeof spacing;
}

/**
 * Responsive spacing tokens for the current viewport and root font size.
 * Call with a token name to get a number of pixels for CSS-in-JS. Axis helpers
 * return CSS property objects, resolving token names to px and passing CSS
 * strings through unchanged.
 *
 * @example
 * const style = {
 *     gap: theme.spacing(3),
 *     ...theme.spacing.leftRight("padding", 5),
 *     ...theme.spacing.topBottom("margin", "auto"),
 * };
 */
export type Spacing = {
    /** Resolve a Figma token to a number of pixels, rather than a CSS string. */
    (spacingName: Spacing.Name): number;
    /** Set paddingLeft/paddingRight or marginLeft/marginRight to the same value. */
    leftRight<Kind extends "padding" | "margin">(
        kind: Kind,
        spacingNameOrCssString: Spacing.Name | string,
    ): Record<`${Kind}${"Left" | "Right"}`, string>;
    /** Set paddingTop/paddingBottom or marginTop/marginBottom to the same value. */
    topBottom<Kind extends "padding" | "margin">(
        kind: Kind,
        spacingNameOrCssString: Spacing.Name | string,
    ): Record<`${Kind}${"Top" | "Bottom"}`, string>;
};

export namespace Spacing {
    /**
     * Public numeric token names corresponding to Figma's "spacing" variables.
     * Update this union with figmaVariableCollections.spacing during each sync;
     * the equality assertion below catches omitted or obsolete token names.
     * Fractional factors and values outside the scale are not token names.
     *
     * @see https://www.figma.com/design/7VNDA9zdl8qDVPIwsGNzyO/Design-System
     */
    export type Name = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
    assert<Equals<Name, figmaVariableCollections.SpacingName>>();
}

function spacingNameToValuePx(params: {
    spacingName: Spacing.Name;
    currentRootFontSizePx: number;
    windowInnerWidth: number;
}): number {
    const { spacingName, currentRootFontSizePx, windowInnerWidth } = params;

    const fixedPx =
        figmaVariableCollections.spacing[spacingName][
            getViewPortCategory({ windowInnerWidth })
        ];

    return remToPx({
        currentRootFontSizePx,
        valueRem: fixedPxToRem(fixedPx),
    });
}

/**
 * Creates spacing for one viewport/root-font-size snapshot. Recreate it when
 * either changes; createThemeFactory already does this for theme.spacing.
 *
 * The category comes from getViewPortCategory in breakpoints.ts (currently
 * small below 1200px, medium from 1200px, large from 1600px). A Figma pixel value
 * is converted to rem against the shared 16px reference, then to pixels against
 * currentRootFontSizePx, using the same conversion and integer truncation as
 * typography. Pass the fixed viewport/root values chosen by the theme when
 * responsiveness is disabled; do not add separate scaling rules here.
 *
 * Agents: synchronize the source table rather than changing this lookup to fit
 * new measurements. Verify all modes, breakpoint boundaries, root-size scaling,
 * and the numeric/CSS-string forms of both axis helpers after a sync.
 *
 * @example
 * const spacing = createSpacing({ windowInnerWidth: 1400, currentRootFontSizePx: 16 });
 * spacing(5); // 16
 * spacing.leftRight("padding", 5); // { paddingLeft: "16px", paddingRight: "16px" }
 * spacing.topBottom("margin", "auto"); // { marginTop: "auto", marginBottom: "auto" }
 *
 * @see https://www.figma.com/design/7VNDA9zdl8qDVPIwsGNzyO/Design-System
 */
export function createSpacing(params: {
    currentRootFontSizePx: number;
    windowInnerWidth: number;
}): Spacing {
    const { currentRootFontSizePx, windowInnerWidth } = params;

    function spacing(spacingName: Spacing.Name) {
        return spacingNameToValuePx({
            spacingName,
            windowInnerWidth,
            currentRootFontSizePx,
        });
    }

    spacing.leftRight = <Kind extends "padding" | "margin">(
        kind: Kind,
        spacingNameOrCssString: Spacing.Name | string,
    ) => {
        const cssString =
            typeof spacingNameOrCssString === "string"
                ? spacingNameOrCssString
                : `${spacingNameToValuePx({
                      spacingName: spacingNameOrCssString,
                      windowInnerWidth,
                      currentRootFontSizePx,
                  })}px`;

        const record = objectFromEntries(
            (["left", "right"] as const).map(dir => [
                `${kind}${capitalize(dir)}` as const,
                cssString,
            ]),
        );

        return record;
    };

    spacing.topBottom = <Kind extends "padding" | "margin">(
        kind: Kind,
        spacingNameOrCssString: Spacing.Name | string,
    ) => {
        const cssString =
            typeof spacingNameOrCssString === "string"
                ? spacingNameOrCssString
                : `${spacingNameToValuePx({
                      spacingName: spacingNameOrCssString,
                      windowInnerWidth,
                      currentRootFontSizePx,
                  })}px`;

        const record = objectFromEntries(
            (["top", "bottom"] as const).map(dir => [
                `${kind}${capitalize(dir)}` as const,
                cssString,
            ]),
        );

        return record;
    };

    return spacing;
}

/**
 * Adapts the resolved Figma spacing scale to MUI's spacing transformation.
 * Integer token names use their exact spacing values; fractional steps are
 * linearly interpolated, negative values mirror the positive scale, and values
 * beyond the largest token are clamped. CSS strings pass through unchanged.
 * These are MUI compatibility rules, not additional Figma tokens.
 *
 * MUI calls this callback for each argument and handles adding px units and
 * joining shorthand values. Derive the largest token from the source table so
 * this adapter needs no separate update when the scale grows.
 *
 * @example
 * const spacing = createSpacing({ windowInnerWidth: 1920, currentRootFontSizePx: 16 });
 * const muiTheme = createMuiTheme({ spacing: createMuiSpacingOptions({ spacing }) });
 * muiTheme.spacing(3, 5); // "12px 24px"
 * muiTheme.spacing(-2.5); // "-10px"
 * muiTheme.spacing(3, "auto"); // "12px auto"
 */
export function createMuiSpacingOptions(params: {
    spacing: Spacing;
}): (value: number | string) => number | string {
    const { spacing } = params;

    const maxName = Math.max(
        ...Object.keys(figmaVariableCollections.spacing).map(Number),
    );

    return value => {
        if (typeof value === "string") {
            return value;
        }

        const position = Math.min(Math.abs(value), maxName);
        const lower = Math.floor(position) as Spacing.Name;
        const upper = Math.ceil(position) as Spacing.Name;

        const distance =
            spacing(lower) +
            (spacing(upper) - spacing(lower)) * (position - lower);

        return Math.sign(value) * distance;
    };
}
