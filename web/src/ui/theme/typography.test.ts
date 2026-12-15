import { describe, expect, it } from "vitest";
import { createTypography, createMuiTypographyOptions } from "onyxia-ui/lib/typography";
import { targetWindowInnerWidth } from "./targetWindowInnerWidth";

describe("typography", () => {
    it("provides CSS lineHeight values, including the corrected XL display heading", () => {
        const typography = createTypography({
            fontFamily: "Work Sans",
            windowInnerWidth: targetWindowInnerWidth,
            rootFontSizePx: 16
        });

        for (const { style } of Object.values(typography.variants)) {
            expect(style.lineHeight).toMatch(/^\d+(\.\d+)?px$/);
            expect(style).not.toHaveProperty("lightHeight");
        }
        expect(typography.variants["display heading"].style.lineHeight).toBe("52px");

        const muiTypography = createMuiTypographyOptions({ typography });
        expect(muiTypography.fontFamily).toBe("Work Sans");
        expect(muiTypography.h1).toHaveProperty("lineHeight", "52px");
    });

    it("responds to the supplied viewport and root font size", () => {
        const create = (windowInnerWidth: number, rootFontSizePx = 16) =>
            createTypography({
                fontFamily: "Work Sans",
                windowInnerWidth,
                rootFontSizePx
            });

        expect(create(targetWindowInnerWidth).variants["body 1"].style.fontSize).toBe(
            "16px"
        );
        expect(create(500).variants["body 1"].style.fontSize).toBe("12px");
        expect(create(targetWindowInnerWidth, 20).variants["body 1"].style.fontSize).toBe(
            "20px"
        );
    });
});
