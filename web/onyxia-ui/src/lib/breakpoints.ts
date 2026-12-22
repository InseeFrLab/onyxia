import { objectKeys, assert } from "tsafe";

/**
 * Code mirror of the Figma Design System's "breakpoint" variable collection
 * (VariableCollectionId:972:2): numeric breakpoint/<name> tokens and the
 * breakpoint/viewport-scale/<category>/min-width aliases.
 *
 * Agents: read the live collection through the Figma MCP before synchronizing.
 * Preserve the distinction between layout breakpoints and the three viewport
 * categories used by typography. Update the corresponding names, values, and
 * alias targets together when the designer changes this collection.
 *
 * @see https://www.figma.com/design/7VNDA9zdl8qDVPIwsGNzyO/Design-System
 */
export namespace figmaVariablesCollections {
    /**
     * Names after the "breakpoint/" prefix of the numeric threshold variables in
     * Figma's "breakpoint" collection. Exclude viewport-scale/<category>/min-width tokens:
     * they are aliases into these thresholds, not additional breakpoint names.
     *
     * Agents: keep this union and breakpointValues aligned with the live tokens.
     * @see https://www.figma.com/design/7VNDA9zdl8qDVPIwsGNzyO/Design-System
     */
    export type BreakpointName =
        | "base"
        | "xs"
        | "sm"
        | "md"
        | "lg"
        | "xl"
        | "xxl";

    /**
     * Figma "breakpoint" collection, default mode:
     * breakpoint/<name> -> breakpointValues[<name>], in viewport pixels.
     *
     * Agents: copy the numeric thresholds from Figma, including base = 0.
     * A threshold is the inclusive minimum width; its range ends immediately
     * before the next threshold. Keep BreakpointName and the aliases below in sync.
     * @see https://www.figma.com/design/7VNDA9zdl8qDVPIwsGNzyO/Design-System
     */
    export const breakpointValues = {
        base: 0,
        xs: 300,
        sm: 600,
        md: 900,
        lg: 1200,
        xl: 1600,
        xxl: 1920,
    } satisfies Record<BreakpointName, number>;

    /**
     * Responsive categories named by Figma's
     * breakpoint/viewport-scale/<category>/min-width variables.
     * Typography modes scale-small, scale-medium, and scale-large map to small,
     * medium, and large. These categories are independent of variant names such
     * as "display/lg": that variant has a definition in every viewport category.
     *
     * Agents: update this union, the minimum-width mapping, and every typography
     * use case together if the designer adds, removes, or renames a category.
     * @see https://www.figma.com/design/7VNDA9zdl8qDVPIwsGNzyO/Design-System
     */
    export type ViewportCategory = "small" | "medium" | "large";

    /**
     * Figma "breakpoint" collection, default mode:
     * breakpoint/viewport-scale/<category>/min-width -> the name of its aliased
     * breakpoint/<name> token. Keep the alias name rather than duplicating pixels.
     *
     * Agents: follow each VARIABLE_ALIAS through the MCP when synchronizing.
     * Select the category with the greatest minimum width <= the viewport width.
     * Currently: small [0, 1200), medium [1200, 1600), large [1600, infinity).
     * @see https://www.figma.com/design/7VNDA9zdl8qDVPIwsGNzyO/Design-System
     */
    export const viewPortCategoryMinWidths = {
        small: "base",
        medium: "lg",
        large: "xl",
    } satisfies Record<ViewportCategory, BreakpointName>;
}

export function getViewPortCategory(params: {
    windowInnerWidth: number;
}): figmaVariablesCollections.ViewportCategory {
    const { windowInnerWidth } = params;

    const { viewPortCategoryMinWidths, breakpointValues } =
        figmaVariablesCollections;

    let selectedCategory:
        | figmaVariablesCollections.ViewportCategory
        | undefined;
    let selectedMinWidth = -Infinity;

    for (const category of objectKeys(viewPortCategoryMinWidths)) {
        const minWidth = breakpointValues[viewPortCategoryMinWidths[category]];

        if (minWidth <= windowInnerWidth && minWidth > selectedMinWidth) {
            selectedCategory = category;
            selectedMinWidth = minWidth;
        }
    }

    assert(selectedCategory !== undefined);

    return selectedCategory;
}

export const breakpointValues = figmaVariablesCollections.breakpointValues;

/** When responsiveness is disabled */
export const DEFAULT_BREAKPOINT_NAME =
    "xl" satisfies figmaVariablesCollections.BreakpointName;
