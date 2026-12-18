import { describe, expect, it } from "vitest";
import { createTypography } from "onyxia-ui/lib/typography";
import {
    createLegacyTypography,
    createMuiTypographyOptions
} from "../../../onyxia-ui/src/lib/typography.legacy";
import { createThemeFactory } from "onyxia-ui/lib/theme";
import { targetWindowInnerWidth } from "./targetWindowInnerWidth";

describe("typography", () => {
    it("provides CSS lineHeight values, including the corrected XL display heading", () => {
        const typography = createLegacyTypography({
            fontFamily: "Work Sans",
            windowInnerWidth: targetWindowInnerWidth,
            rootFontSizePx: 16
        });

        for (const { style } of Object.values(typography.variants)) {
            expect(style.lineHeight).toMatch(/^\d+(\.\d+)?px$/);
            expect(style).not.toHaveProperty("lightHeight");
        }
        expect(typography.variants["display heading"].style.lineHeight).toBe("52px");

        const muiTypography = createMuiTypographyOptions({
            legacyTypography: typography
        });
        expect(muiTypography.fontFamily).toBe("Work Sans");
        expect(muiTypography.h1).toHaveProperty("lineHeight", "52px");
    });

    it("responds to the supplied viewport and root font size", () => {
        const create = (windowInnerWidth: number, rootFontSizePx = 16) =>
            createLegacyTypography({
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

describe("current typography", () => {
    const fontFamilies = { primary: '"Work Sans", sans-serif', secondary: "monospace" };
    const create = (windowInnerWidth: number, currentRootFontSizePx = 16) =>
        createTypography({ fontFamilies, windowInnerWidth, currentRootFontSizePx });

    it("selects the viewport scale at its inclusive boundaries", () => {
        expect(create(1199).useCases["heading/xl"].style.fontSize).toBe("28px");
        expect(create(1200).useCases["heading/xl"].style.fontSize).toBe("32px");
        expect(create(1599).useCases["heading/xl"].style.fontSize).toBe("32px");
        expect(create(1600).useCases["heading/xl"].style.fontSize).toBe("36px");
    });

    it("resolves configured families and preserves fractional rem values", () => {
        const typography = create(1920);
        expect(typography.useCases["heading/xl"].style.fontFamily).toBe(
            fontFamilies.primary
        );
        expect(typography.useCases["copy/md-mono"].style.fontFamily).toBe(
            fontFamilies.secondary
        );
        expect(typography.useCases["display/sm"].style.fontSize).toBe("45px");
        expect(create(1920, 20).useCases["display/sm"].style.fontSize).toBe("56.25px");
        for (const { style } of Object.values(typography.useCases)) {
            expect(parseFloat(style.fontSize)).toBeGreaterThan(0);
            expect(parseFloat(style.lineHeight)).toBeGreaterThan(0);
        }
    });

    it("keeps legacy thresholds independent of the new viewport categories", () => {
        const create = (windowInnerWidth: number) =>
            createLegacyTypography({
                fontFamily: fontFamilies.primary,
                windowInnerWidth,
                rootFontSizePx: 16
            });
        expect(create(1279).variants["page heading"].style.fontSize).toBe("18px");
        expect(create(1280).variants["page heading"].style.fontSize).toBe("28px");
        expect(create(1919).variants["page heading"].style.fontSize).toBe("28px");
        expect(create(1920).variants["page heading"].style.fontSize).toBe("36px");
    });

    it("can fix both typography systems at their largest scale while retaining root scaling", () => {
        const { createTheme } = createThemeFactory({
            fontFamilies,
            responsiveness: {
                adaptFontSizeToScreenSize: false,
                fontSizeProportionalToRootFontSize: true
            }
        });
        const theme = createTheme({
            isDarkModeEnabled: false,
            windowInnerWidth: 500,
            rootFontSizePx: 20
        });
        expect(theme.windowInnerWidth).toBe(500);
        expect(theme.typography.useCases["heading/xl"].style.fontSize).toBe("45px");
        expect(theme.legacy.typography.variants["page heading"].style.fontSize).toBe(
            "45px"
        );
        expect(theme.muiTheme.breakpoints.values.xl).toBe(1920);
    });

    it("can disable root font scaling without disabling viewport adaptation", () => {
        const { createTheme } = createThemeFactory({
            fontFamilies,
            responsiveness: { fontSizeProportionalToRootFontSize: false }
        });
        const theme = createTheme({
            isDarkModeEnabled: false,
            windowInnerWidth: 500,
            rootFontSizePx: 20
        });
        expect(theme.typography.currentRootFontSizePx).toBe(16);
        expect(theme.typography.useCases["heading/xl"].style.fontSize).toBe("28px");
        expect(theme.legacy.typography.rootFontSizePx).toBe(16);
    });
});
