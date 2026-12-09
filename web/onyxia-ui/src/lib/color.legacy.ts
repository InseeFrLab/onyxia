import { alpha } from "@mui/material/styles";
import type { PaletteBase } from "./color.js";

export type LegacyPalette = ReturnType<typeof createLegacyPalette>;

export function createLegacyPalette(palette: PaletteBase) {
    return {
        focus: {
            main: palette.accent.primary["primary-600"],
            light: palette.accent.primary["primary-400"],
            light2: palette.accent.primary["primary-200"],
            get mainAlpha20() {
                return alpha(this.main, 0.2);
            },
            get mainAlpha10() {
                return alpha(this.main, 0.1);
            },
        },
        dark: {
            main: palette.neutral["neutral-950"],
            light: palette.neutral["neutral-900"],
            greyVariant1: palette.neutral["neutral-1000"],
            greyVariant2: palette.neutral["neutral-800"],
            greyVariant3: palette.neutral["neutral-600"],
            greyVariant4: palette.neutral["neutral-400"],
            greyVariant5: palette.neutral["neutral-300"],
        },
        light: {
            main: palette.neutral["neutral-100"],
            light: palette.neutral["neutral-50"],
            greyVariant1: palette.neutral["neutral-200"],
            greyVariant2: palette.neutral["neutral-200"],
            greyVariant3: palette.neutral["neutral-400"],
            greyVariant4: palette.neutral["neutral-600"],
            greyVariant5: palette.neutral["neutral-600"],
        },
        redError: {
            main: palette.alert.danger["danger-700"],
            light: palette.alert.danger["danger-50"],
        },
        greenSuccess: {
            main: palette.alert.success["success-500"],
            light: palette.alert.success["success-50"],
        },
        orangeWarning: {
            main: palette.alert.warning["warning-500"],
            light: palette.alert.warning["warning-50"],
        },
        blueInfo: {
            main: palette.alert.info["info-600"],
            light: palette.alert.info["info-50"],
        },
    } as const;
}

export type LegacyColorUseCases = ReturnType<typeof createLegacyColorUseCases>;

export function createLegacyColorUseCases(params: {
    isDarkModeEnabled: boolean;
    legacyPalette: LegacyPalette;
}) {
    const { isDarkModeEnabled, legacyPalette } = params;

    return {
        typography: {
            textPrimary:
                legacyPalette[isDarkModeEnabled ? "light" : "dark"].main,
            textSecondary:
                legacyPalette[isDarkModeEnabled ? "dark" : "light"]
                    .greyVariant5,
            textTertiary:
                legacyPalette[isDarkModeEnabled ? "dark" : "light"]
                    .greyVariant4,
            textDisabled:
                legacyPalette[isDarkModeEnabled ? "dark" : "light"]
                    .greyVariant3,
            textFocus:
                legacyPalette.focus[isDarkModeEnabled ? "light" : "main"],
        },
        buttons: {
            actionHoverPrimary:
                legacyPalette.focus[isDarkModeEnabled ? "light" : "main"],
            actionHoverSecondary: isDarkModeEnabled
                ? legacyPalette.light.light
                : legacyPalette.dark.main,
            actionHoverTernary: legacyPalette.light.main,
            actionSelected: isDarkModeEnabled
                ? legacyPalette.dark.light
                : legacyPalette.light.greyVariant1,
            actionActive:
                legacyPalette.focus[isDarkModeEnabled ? "light" : "main"],
            actionDisabledBackground:
                legacyPalette[isDarkModeEnabled ? "dark" : "light"]
                    .greyVariant1,
        },
        surfaces: {
            background:
                legacyPalette[isDarkModeEnabled ? "dark" : "light"].main,
            surface1: legacyPalette[isDarkModeEnabled ? "dark" : "light"].light,
            surface2:
                legacyPalette[isDarkModeEnabled ? "dark" : "light"]
                    .greyVariant1,
            surface3:
                legacyPalette[isDarkModeEnabled ? "dark" : "light"]
                    .greyVariant2,
            surfaceFocus1: legacyPalette.focus.mainAlpha10,
            surfaceFocus2: legacyPalette.focus.mainAlpha20,
        },
        alertSeverity: {
            error: {
                main: legacyPalette.redError.main,
                background: isDarkModeEnabled
                    ? alpha(legacyPalette.redError.main, 0.2)
                    : legacyPalette.redError.light,
            },
            success: {
                main: legacyPalette.greenSuccess.main,
                background: isDarkModeEnabled
                    ? alpha(legacyPalette.greenSuccess.main, 0.2)
                    : legacyPalette.greenSuccess.light,
            },
            warning: {
                main: legacyPalette.orangeWarning.main,
                background: isDarkModeEnabled
                    ? alpha(legacyPalette.orangeWarning.main, 0.2)
                    : legacyPalette.orangeWarning.light,
            },
            info: {
                main: legacyPalette.blueInfo.main,
                background: isDarkModeEnabled
                    ? alpha(legacyPalette.blueInfo.main, 0.2)
                    : legacyPalette.blueInfo.light,
            },
        },
    };
}
