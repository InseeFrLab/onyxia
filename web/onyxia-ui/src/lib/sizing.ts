import { assert, type Equals } from "tsafe";
import {
    figmaVariablesCollections as figmaVariablesCollections_breakpoints,
    getViewPortCategory,
} from "./breakpoints.js";
import { fixedPxToRem, remToPx } from "./typography.js";

/**
 * Mirrors the Figma Design System's "sizing" collection
 * (VariableCollectionId:10:12495). Sizing controls element dimensions.
 * The separate "spacing" collection supplies gaps, padding and margins.
 *
 * Before syncing, read the live collection through the Figma MCP. Check every
 * token in every mode, including repeated values. Only edit Figma if asked.
 *
 * @see https://www.figma.com/design/7VNDA9zdl8qDVPIwsGNzyO/Design-System
 */
namespace figmaVariableCollections {
    /**
     * Map size/<name> in scale-<category> to sizing[name][category].
     * Strip "size/" and convert numeric names to numbers. For example,
     * size/5 in scale-small maps to sizing[5].small = 14. Keep "full" as
     * a string key with its own pixel values in each mode.
     *
     * Copy the Figma values in pixels at a 16px root font size. Preserve
     * fractions and resolve aliases in the corresponding mode. Never derive
     * dimensions from spacing tokens or a multiplier. If modes change, check
     * ViewportCategory in breakpoints.ts, spacing.ts and typography.ts together.
     *
     * @see https://www.figma.com/design/7VNDA9zdl8qDVPIwsGNzyO/Design-System
     */
    export const sizing = {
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
            small: 12,
        },
        4: {
            large: 16,
            medium: 12,
            small: 12,
        },
        5: {
            large: 20,
            medium: 16,
            small: 14,
        },
        6: {
            large: 24,
            medium: 20,
            small: 16,
        },
        7: {
            large: 32,
            medium: 24,
            small: 20,
        },
        8: {
            large: 40,
            medium: 32,
            small: 24,
        },
        9: {
            large: 48,
            medium: 40,
            small: 32,
        },
        10: {
            large: 56,
            medium: 48,
            small: 40,
        },
        11: {
            large: 64,
            medium: 56,
            small: 48,
        },
        12: {
            large: 72,
            medium: 64,
            small: 56,
        },
        13: {
            large: 80,
            medium: 72,
            small: 64,
        },
        full: {
            large: 120,
            medium: 80,
            small: 72,
        },
    } as const satisfies Record<
        number | "full",
        Record<figmaVariablesCollections_breakpoints.ViewportCategory, number>
    >;

    /** Token names derived from the Figma sizing table. */
    export type SizingName = keyof typeof sizing;
}

/**
 * Resolve a Figma size to pixels for the current viewport and root font size.
 * Even "full" returns a pixel dimension. Use CSS "100%" to fill a container.
 *
 * @example
 * const style = {
 *     width: theme.sizing(8),
 *     height: theme.sizing(8),
 *     marginRight: theme.spacing(3),
 * };
 */
export type Sizing = (sizingName: Sizing.Name) => number;

export namespace Sizing {
    /**
     * Public names of the Figma size/ variables. When adding, renaming or
     * removing tokens, update this union, the table and the playground selector.
     * The assertion below checks that the public names match the table.
     *
     * @see https://www.figma.com/design/7VNDA9zdl8qDVPIwsGNzyO/Design-System
     */
    export type Name =
        | 1
        | 2
        | 3
        | 4
        | 5
        | 6
        | 7
        | 8
        | 9
        | 10
        | 11
        | 12
        | 13
        | "full";
    assert<Equals<Name, figmaVariableCollections.SizingName>>();
}

function sizingNameToValuePx(params: {
    sizingName: Sizing.Name;
    currentRootFontSizePx: number;
    windowInnerWidth: number;
}): number {
    const { sizingName, currentRootFontSizePx, windowInnerWidth } = params;

    const fixedPx =
        figmaVariableCollections.sizing[sizingName][
            getViewPortCategory({ windowInnerWidth })
        ];

    return remToPx({
        currentRootFontSizePx,
        valueRem: fixedPxToRem(fixedPx),
    });
}

/**
 * Create the sizing function for one viewport width and root font size.
 * The theme factory supplies the same effective values as for spacing.
 * getViewPortCategory selects the Figma mode, then the shared typography
 * helpers scale from the 16px reference and truncate to whole pixels.
 *
 * After syncing, check every token at a 16px root against the three Figma
 * modes. Verify both sides of each breakpoint and a custom root font size.
 *
 * @example
 * const sizing = createSizing({ windowInnerWidth: 1400, currentRootFontSizePx: 16 });
 * sizing(5); // 16
 * sizing("full"); // 80
 */
export function createSizing(params: {
    currentRootFontSizePx: number;
    windowInnerWidth: number;
}): Sizing {
    const { currentRootFontSizePx, windowInnerWidth } = params;

    function sizing(sizingName: Sizing.Name) {
        return sizingNameToValuePx({
            sizingName,
            windowInnerWidth,
            currentRootFontSizePx,
        });
    }

    return sizing;
}
