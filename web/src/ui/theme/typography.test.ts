import { describe, expect, it } from "vitest";
import { createTheme as createMuiTheme } from "@mui/material/styles";
import type { Variant as MuiTypographyVariant } from "@mui/material/styles/createTypography";
import {
    createTypography,
    createMuiTypographyOptions,
    type Typography
} from "../../../onyxia-ui/src/lib/typography";
import { createLegacyTypography } from "../../../onyxia-ui/src/lib/typography.legacy";
import { createThemeFactory } from "../../../onyxia-ui/src/lib/theme";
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

    it("resolves configured families and uses the shared pixel truncation", () => {
        const typography = create(1920);
        expect(typography.useCases["heading/xl"].style.fontFamily).toBe(
            fontFamilies.primary
        );
        expect(typography.useCases["copy/md-mono"].style.fontFamily).toBe(
            fontFamilies.secondary
        );
        expect(typography.useCases["display/sm"].style.fontSize).toBe("45px");
        expect(create(1920, 20).useCases["display/sm"].style.fontSize).toBe("56px");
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

    it("can fix current typography at its largest scale while retaining root scaling", () => {
        const { createTheme } = createThemeFactory({
            fontFamilies,
            responsiveness: {
                toScreenSize: false,
                toRootFontSize: true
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
            "35px"
        );
        expect(theme.muiTheme.breakpoints.values.xl).toBe(1920);
    });

    it("can disable root font scaling without disabling viewport adaptation", () => {
        const { createTheme } = createThemeFactory({
            fontFamilies,
            responsiveness: { toRootFontSize: false }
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

describe("MUI typography mapping", () => {
    const fontFamilies = { primary: "Test Sans", secondary: "Test Mono" };
    const useCaseByVariant = {
        h1: "display/lg",
        h2: "display/sm",
        h3: "heading/xl",
        h4: "heading/lg",
        h5: "heading/md",
        h6: "heading/sm",
        subtitle1: "label/lg",
        subtitle2: "label/md/default",
        body1: "copy/md",
        body2: "copy/sm",
        caption: "copy/xs",
        button: "button/md",
        overline: "label/xs"
    } as const satisfies Record<MuiTypographyVariant, Typography.UseCaseName>;

    it.each([500, 1400, 1920])(
        "maps every MUI variant at viewport width %s",
        windowInnerWidth => {
            const typography = createTypography({
                fontFamilies,
                windowInnerWidth,
                currentRootFontSizePx: 20
            });
            const muiTypography = createMuiTypographyOptions({ typography });
            for (const [variant, useCase] of Object.entries(useCaseByVariant)) {
                expect(muiTypography[variant as MuiTypographyVariant]).toEqual(
                    typography.useCases[useCase].style
                );
            }
            expect(muiTypography.fontFamily).toBe(fontFamilies.primary);
            expect(muiTypography.fontWeightLight).toBe(400);
            expect(muiTypography.fontWeightRegular).toBe(400);
            expect(muiTypography.fontWeightMedium).toBe(500);
            expect(muiTypography.fontWeightBold).toBe(700);
        }
    );

    it("clears MUI's default uppercase and Roboto letter spacing", () => {
        const typography = createTypography({
            fontFamilies: {
                ...fontFamilies,
                primary: '"Roboto", "Helvetica", "Arial", sans-serif'
            },
            windowInnerWidth: 1920,
            currentRootFontSizePx: 16
        });
        const muiTypography = createMuiTheme({
            typography: createMuiTypographyOptions({ typography })
        }).typography;
        expect(muiTypography.button.textTransform).toBe("none");
        expect(muiTypography.overline.textTransform).toBe("none");
        expect(muiTypography.h1.letterSpacing).toBe("normal");
        expect(muiTypography.button.letterSpacing).toBe("normal");
    });

    it("builds MUI from the same current typography instance exposed on the theme", () => {
        const { createTheme } = createThemeFactory({ fontFamilies });
        for (const windowInnerWidth of [500, 1400, 1920]) {
            const theme = createTheme({
                isDarkModeEnabled: false,
                windowInnerWidth,
                rootFontSizePx: 20
            });
            for (const [variant, useCase] of Object.entries(useCaseByVariant)) {
                expect(
                    theme.muiTheme.typography[variant as MuiTypographyVariant]
                ).toMatchObject(theme.typography.useCases[useCase].style);
            }
        }
    });
});
