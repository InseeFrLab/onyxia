import { describe, expect, it } from "vitest";
import { assert, type Equals } from "tsafe";
import { createTheme as createMuiTheme } from "@mui/material/styles";
import {
    createSpacing,
    createMuiSpacingOptions,
    type Spacing
} from "../../../onyxia-ui/src/lib/spacing";
import { createThemeFactory } from "../../../onyxia-ui/src/lib/theme";

// Figma's spacing collection, verified through the MCP on 2026-12-22.
// Token order is 0 through 12. Refresh these fixtures when synchronizing Figma.
const valuesByCategory = {
    small: [0, 4, 8, 8, 12, 12, 16, 24, 32, 40, 48, 56, 64],
    medium: [0, 4, 8, 12, 12, 16, 24, 32, 40, 48, 56, 64, 72],
    large: [0, 4, 8, 12, 16, 24, 32, 40, 48, 56, 64, 72, 80]
} as const;

const tokenNames = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const;
assert<Equals<(typeof tokenNames)[number], Spacing.Name>>();

describe("responsive spacing", () => {
    it.each([
        [0, "small"],
        [1199.99, "small"],
        [1200, "medium"],
        [1599.99, "medium"],
        [1600, "large"],
        [2560, "large"]
    ] as const)("matches every Figma token at viewport width %s", (width, category) => {
        const spacing = createSpacing({
            windowInnerWidth: width,
            currentRootFontSizePx: 16
        });
        expect(tokenNames.map(name => spacing(name))).toEqual(valuesByCategory[category]);
    });

    it.each([500, 1400, 1920])(
        "scales spacing with the root font size at width %s",
        width => {
            const normal = createSpacing({
                windowInnerWidth: width,
                currentRootFontSizePx: 16
            });
            const enlarged = createSpacing({
                windowInnerWidth: width,
                currentRootFontSizePx: 20
            });
            for (const name of tokenNames) {
                expect(enlarged(name)).toBe(normal(name) * 1.25);
            }
        }
    );

    it("uses the same integer truncation as typography for fractional pixels", () => {
        const spacing = createSpacing({
            windowInnerWidth: 1400,
            currentRootFontSizePx: 17
        });
        expect(spacing(1)).toBe(4);
        expect(spacing(5)).toBe(17);
        expect(spacing(6)).toBe(25);
    });

    it("returns valid, precisely typed CSS properties for both axes", () => {
        const spacing = createSpacing({
            windowInnerWidth: 1400,
            currentRootFontSizePx: 20
        });
        const horizontal = spacing.leftRight("padding", 5);
        const vertical = spacing.topBottom("margin", 6);
        assert<
            Equals<typeof horizontal, { paddingLeft: string; paddingRight: string }>
        >();
        assert<Equals<typeof vertical, { marginTop: string; marginBottom: string }>>();
        expect(horizontal).toEqual({ paddingLeft: "20px", paddingRight: "20px" });
        expect(spacing.leftRight("margin", 0)).toEqual({
            marginLeft: "0px",
            marginRight: "0px"
        });
        expect(vertical).toEqual({ marginTop: "30px", marginBottom: "30px" });
        expect(spacing.topBottom("padding", 5)).toEqual({
            paddingTop: "20px",
            paddingBottom: "20px"
        });
    });

    it("passes CSS strings through without scaling them", () => {
        const spacing = createSpacing({
            windowInnerWidth: 1920,
            currentRootFontSizePx: 20
        });
        expect(spacing.leftRight("margin", "auto")).toEqual({
            marginLeft: "auto",
            marginRight: "auto"
        });
        expect(spacing.topBottom("padding", "calc(1rem + 2px)")).toEqual({
            paddingTop: "calc(1rem + 2px)",
            paddingBottom: "calc(1rem + 2px)"
        });
    });
});

describe("MUI spacing adapter", () => {
    const spacing = createSpacing({ windowInnerWidth: 1920, currentRootFontSizePx: 16 });
    const transform = createMuiSpacingOptions({ spacing });

    it("preserves every integer token", () => {
        for (const name of tokenNames) {
            expect(transform(name)).toBe(spacing(name));
        }
    });

    it("interpolates fractions and mirrors negative values", () => {
        expect(transform(0.5)).toBe(2);
        expect(transform(2.5)).toBe(10);
        expect(transform(3.25)).toBe(13);
        expect(transform(-3)).toBe(-12);
        expect(transform(-2.5)).toBe(-10);
    });

    it("clamps to the largest token while preserving the sign", () => {
        expect(transform(12)).toBe(80);
        expect(transform(12.5)).toBe(80);
        expect(transform(100)).toBe(80);
        expect(transform(-100)).toBe(-80);
    });

    it("passes CSS strings through unchanged", () => {
        expect(transform("auto")).toBe("auto");
        expect(transform("calc(100% - 1rem)")).toBe("calc(100% - 1rem)");
    });

    it("lets MUI supply defaults, pixel units and shorthand formatting", () => {
        const theme = createMuiTheme({ spacing: transform });
        expect(theme.spacing()).toBe("4px");
        expect(theme.spacing(0)).toBe("0px");
        expect(theme.spacing(3)).toBe("12px");
        expect(theme.spacing(3, 5)).toBe("12px 24px");
        expect(theme.spacing(1, 2, 3)).toBe("4px 8px 12px");
        expect(theme.spacing(1, 2, 3, 4)).toBe("4px 8px 12px 16px");
        expect(theme.spacing(-2.5, "auto")).toBe("-10px auto");
    });

    it("uses the theme's current viewport and root font size", () => {
        const { createTheme } = createThemeFactory({
            fontFamilies: { primary: "sans-serif", secondary: "monospace" }
        });
        const small = createTheme({
            isDarkModeEnabled: false,
            windowInnerWidth: 500,
            rootFontSizePx: 16
        });
        const medium = createTheme({
            isDarkModeEnabled: false,
            windowInnerWidth: 1400,
            rootFontSizePx: 20
        });
        const large = createTheme({
            isDarkModeEnabled: false,
            windowInnerWidth: 1920,
            rootFontSizePx: 16
        });

        expect(small.muiTheme.spacing(5)).toBe("12px");
        expect(medium.muiTheme.spacing(5)).toBe("20px");
        expect(medium.muiTheme.spacing(3.5)).toBe("15px");
        expect(large.muiTheme.spacing(5)).toBe("24px");
        for (const theme of [small, medium, large]) {
            for (const name of tokenNames) {
                expect(theme.muiTheme.spacing(name)).toBe(`${theme.spacing(name)}px`);
            }
        }
    });

    it("honors the theme's responsiveness switches", () => {
        const { createTheme } = createThemeFactory({
            fontFamilies: { primary: "sans-serif", secondary: "monospace" },
            responsiveness: { toRootFontSize: false, toScreenSize: false }
        });
        const theme = createTheme({
            isDarkModeEnabled: false,
            windowInnerWidth: 500,
            rootFontSizePx: 20
        });
        expect(theme.spacing(5)).toBe(24);
        expect(theme.muiTheme.spacing(5)).toBe("24px");
    });
});
