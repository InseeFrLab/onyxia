import { assert, capitalize, objectFromEntries } from "tsafe";
import { legacyBreakpointValues } from "./breakpoints.legacy.js";

/**
 * The old Onyxia spacing API, retained for migrating existing styles.
 * Numeric calls return pixels; object calls return a four-value CSS shorthand.
 * Numeric helper arguments are factors, while CSS strings pass through unchanged.
 *
 * @example
 * theme.legacy.spacing(3);
 * theme.legacy.spacing({ topBottom: 2, rightLeft: "auto" });
 * theme.legacy.spacing.rightLeft("padding", 3);
 * theme.legacy.spacing.topBottom("margin", "1rem");
 */
export type LegacySpacing = {
    (factor: number): number;
    (params: Record<"topBottom" | "rightLeft", number | string>): string;
    rightLeft<Kind extends "padding" | "margin">(
        kind: Kind,
        value: number | string,
    ): Record<`${Kind}${"Left" | "Right"}`, string>;
    topBottom<Kind extends "padding" | "margin">(
        kind: Kind,
        value: number | string,
    ): Record<`${Kind}${"Top" | "Bottom"}`, string>;
};

// Original default scale in rem, indexed by factors 0 through 6.
const srcRecord = {
    sm: [0, 0.25, 0.25, 0.5, 1, 1, 1.5],
    lg: [0, 0.25, 0.5, 1, 1, 1.5, 2],
    xl: [0, 0.25, 0.5, 1, 1.5, 2, 2.5],
} as const;

/**
 * Reproduces the old repository's default spacing, without a configurable
 * SpacingConfig callback. Keep this compatibility scale independent of Figma.
 *
 * Compatibility details:
 * - Use legacy thresholds: small below 1280px, lg from 1280px, xl from 1920px.
 * - Every fractional factor uses the midpoint of its two neighboring integers,
 *   even for fractions other than .5. Do not replace this with interpolation.
 * - Above 6, use (factor - 5) times factor 6, without an upper limit.
 * - Multiply by the supplied root font size without rounding or truncation.
 * - Reject negative numeric factors, but pass CSS strings through in shorthands
 *   and axis helpers (including negative lengths, auto, and calc expressions).
 *
 * The old source split these rules between spacing.ts and the spacing wrapper
 * in theme.ts. Both now live here; theme.ts only supplies the actual viewport
 * and root font size, independently of the modern responsiveness switches.
 *
 * @example
 * const spacing = createLegacySpacing({ windowInnerWidth: 1920, rootFontSizePx: 16 });
 * spacing(3); // 16
 * spacing(3.1); // 20, the same result as spacing(3.9)
 * spacing(7); // 80
 * spacing({ topBottom: 2, rightLeft: "auto" }); // "8px auto 8px auto"
 *
 * @see https://github.com/InseeFrLab/onyxia-ui/blob/012879f84a7db2800842841bed8621c6bb7aaf5b/src/lib/spacing.ts
 * @see https://github.com/InseeFrLab/onyxia-ui/blob/012879f84a7db2800842841bed8621c6bb7aaf5b/src/lib/theme.ts
 */
export function createLegacySpacing(params: {
    windowInnerWidth: number;
    rootFontSizePx: number;
}): LegacySpacing {
    const { windowInnerWidth, rootFontSizePx } = params;

    const values = (() => {
        if (windowInnerWidth >= legacyBreakpointValues.xl) {
            return srcRecord.xl;
        }

        if (windowInnerWidth >= legacyBreakpointValues.lg) {
            return srcRecord.lg;
        }

        return srcRecord.sm;
    })();

    function factorToRem(factor: number): number {
        assert(factor >= 0, "factor must be positive");

        if (!Number.isInteger(factor)) {
            return (
                (factorToRem(Math.floor(factor)) +
                    factorToRem(Math.floor(factor) + 1)) /
                2
            );
        }

        if (factor > 6) {
            return (factor - 5) * factorToRem(6);
        }

        return values[factor];
    }

    const toCssValue = (value: number | string): string =>
        typeof value === "number" ? `${spacing(value)}px` : value;

    function spacing(factor: number): number;
    function spacing(
        params: Record<"topBottom" | "rightLeft", number | string>,
    ): string;
    function spacing(
        valueOrParams:
            | number
            | Record<"topBottom" | "rightLeft", number | string>,
    ): number | string {
        if (typeof valueOrParams === "number") {
            return rootFontSizePx * factorToRem(valueOrParams);
        }

        const { topBottom, rightLeft } = valueOrParams;

        return [topBottom, rightLeft, topBottom, rightLeft]
            .map(toCssValue)
            .join(" ");
    }

    spacing.rightLeft = <Kind extends "padding" | "margin">(
        kind: Kind,
        value: number | string,
    ) =>
        objectFromEntries(
            (["left", "right"] as const).map(direction => [
                `${kind}${capitalize(direction)}` as const,
                toCssValue(value),
            ]),
        );

    spacing.topBottom = <Kind extends "padding" | "margin">(
        kind: Kind,
        value: number | string,
    ) =>
        objectFromEntries(
            (["top", "bottom"] as const).map(direction => [
                `${kind}${capitalize(direction)}` as const,
                toCssValue(value),
            ]),
        );

    return spacing;
}
