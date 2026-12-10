import { alpha } from "@mui/material/styles";
import { colorPalette_default, type ColorPalette } from "./color.js";

export type ColorPaletteLegacy = typeof colorPaletteLegacy_default;

export const colorPaletteLegacy_default = {
    focus: {
        main: "#E92700",
        light: "#FF6C47",
        light2: "#FFC1A8",
        get mainAlpha20() {
            return alpha(this.main, 0.2);
        },
        get mainAlpha10() {
            return alpha(this.main, 0.1);
        },
    },
    dark: {
        main: "#22262F",
        light: "#2E333F",
        greyVariant1: "#1C1F27",
        greyVariant2: "#3A4352",
        greyVariant3: "#516078",
        greyVariant4: "#B0BCCD",
        greyVariant5: "#CBD2DD",
    },
    light: {
        main: "#ECEEF2",
        light: "#F6F7F9",
        greyVariant1: "#E2E5EB",
        greyVariant2: "#E2E5EB",
        greyVariant3: "#B0BCCD",
        greyVariant4: "#516078",
        greyVariant5: "#516078",
    },
    redError: {
        main: "#CC0B0B",
        light: "#FEECEB",
    },
    greenSuccess: {
        main: "#29CC2F",
        light: "#EEFAEE",
    },
    orangeWarning: {
        main: "#FF8800",
        light: "#FFF5E5",
    },
    blueInfo: {
        main: "#2196F3",
        light: "#E9F5FE",
    },
};

export function convertColorPalette_currentToLegacy(params: {
    colorPalette: ColorPalette;
}): ColorPaletteLegacy {
    const { colorPalette } = params;

    return {
        focus: {
            main: colorPalette.accent.primary["primary-600"],
            light: colorPalette.accent.primary["primary-400"],
            light2: colorPalette.accent.primary["primary-200"],
            get mainAlpha20() {
                return alpha(this.main, 0.2);
            },
            get mainAlpha10() {
                return alpha(this.main, 0.1);
            },
        },
        dark: {
            main: colorPalette.neutral["neutral-950"],
            light: colorPalette.neutral["neutral-900"],
            greyVariant1: colorPalette.neutral["neutral-1000"],
            greyVariant2: colorPalette.neutral["neutral-800"],
            greyVariant3: colorPalette.neutral["neutral-600"],
            greyVariant4: colorPalette.neutral["neutral-400"],
            greyVariant5: colorPalette.neutral["neutral-300"],
        },
        light: {
            main: colorPalette.neutral["neutral-100"],
            light: colorPalette.neutral["neutral-50"],
            greyVariant1: colorPalette.neutral["neutral-200"],
            greyVariant2: colorPalette.neutral["neutral-200"],
            greyVariant3: colorPalette.neutral["neutral-400"],
            greyVariant4: colorPalette.neutral["neutral-600"],
            greyVariant5: colorPalette.neutral["neutral-600"],
        },
        redError: {
            main: colorPalette.alert.danger["danger-700"],
            light: colorPalette.alert.danger["danger-50"],
        },
        greenSuccess: {
            main: colorPalette.alert.success["success-500"],
            light: colorPalette.alert.success["success-50"],
        },
        orangeWarning: {
            main: colorPalette.alert.warning["warning-500"],
            light: colorPalette.alert.warning["warning-50"],
        },
        blueInfo: {
            main: colorPalette.alert.info["info-600"],
            light: colorPalette.alert.info["info-50"],
        },
    } as const;
}

export function convertColorPalette_legacyToCurrent(params: {
    colorPaletteLegacy: ColorPaletteLegacy;
}): ColorPalette {
    const {
        light,
        dark,
        focus,
        greenSuccess,
        blueInfo,
        orangeWarning,
        redError,
        ...rest
    } = params.colorPaletteLegacy;

    // This is a best-effort bridge for current components. Legacy consumers must
    // keep the original palette: several legacy fields share a current token.
    // Prefer customized values; conflicting overrides use the first candidate.
    const getNeutralColor = (defaultColor: string, ...candidates: string[]) =>
        candidates.find(color => color !== defaultColor) ?? defaultColor;

    return {
        ...colorPalette_default,
        ...rest,
        neutral: {
            ...colorPalette_default.neutral,
            "neutral-50": light.light,
            "neutral-100": light.main,
            "neutral-200": getNeutralColor(
                colorPalette_default.neutral["neutral-200"],
                light.greyVariant1,
                light.greyVariant2,
            ),
            "neutral-300": dark.greyVariant5,
            "neutral-400": getNeutralColor(
                colorPalette_default.neutral["neutral-400"],
                dark.greyVariant4,
                light.greyVariant3,
            ),
            "neutral-600": getNeutralColor(
                colorPalette_default.neutral["neutral-600"],
                dark.greyVariant3,
                light.greyVariant4,
                light.greyVariant5,
            ),
            "neutral-800": dark.greyVariant2,
            "neutral-900": dark.light,
            "neutral-950": dark.main,
            "neutral-1000": dark.greyVariant1,
        },
        accent: {
            ...colorPalette_default.accent,
            primary: {
                ...colorPalette_default.accent.primary,
                "primary-200": focus.light2,
                "primary-400": focus.light,
                "primary-600": focus.main,
            },
        },
        alert: {
            ...colorPalette_default.alert,
            success: {
                ...colorPalette_default.alert.success,
                "success-50": greenSuccess.light,
                "success-500": greenSuccess.main,
            },
            danger: {
                ...colorPalette_default.alert.danger,
                "danger-50": redError.light,
                "danger-700": redError.main,
            },
            warning: {
                ...colorPalette_default.alert.warning,
                "warning-50": orangeWarning.light,
                "warning-500": orangeWarning.main,
            },
            info: {
                ...colorPalette_default.alert.info,
                "info-50": blueInfo.light,
                "info-600": blueInfo.main,
            },
        },
    };
}

export type ColorUseCasesLegacy = ReturnType<typeof createColorUseCasesLegacy>;

export function createColorUseCasesLegacy(params: {
    isDarkModeEnabled: boolean;
    colorPaletteLegacy: ColorPaletteLegacy;
}) {
    const { isDarkModeEnabled, colorPaletteLegacy } = params;

    return {
        typography: {
            textPrimary:
                colorPaletteLegacy[isDarkModeEnabled ? "light" : "dark"].main,
            textSecondary:
                colorPaletteLegacy[isDarkModeEnabled ? "dark" : "light"]
                    .greyVariant5,
            textTertiary:
                colorPaletteLegacy[isDarkModeEnabled ? "dark" : "light"]
                    .greyVariant4,
            textDisabled:
                colorPaletteLegacy[isDarkModeEnabled ? "dark" : "light"]
                    .greyVariant3,
            textFocus:
                colorPaletteLegacy.focus[isDarkModeEnabled ? "light" : "main"],
        },
        buttons: {
            actionHoverPrimary:
                colorPaletteLegacy.focus[isDarkModeEnabled ? "light" : "main"],
            actionHoverSecondary: isDarkModeEnabled
                ? colorPaletteLegacy.light.light
                : colorPaletteLegacy.dark.main,
            actionHoverTernary: colorPaletteLegacy.light.main,
            actionSelected: isDarkModeEnabled
                ? colorPaletteLegacy.dark.light
                : colorPaletteLegacy.light.greyVariant1,
            actionActive:
                colorPaletteLegacy.focus[isDarkModeEnabled ? "light" : "main"],
            actionDisabledBackground:
                colorPaletteLegacy[isDarkModeEnabled ? "dark" : "light"]
                    .greyVariant1,
        },
        surfaces: {
            background:
                colorPaletteLegacy[isDarkModeEnabled ? "dark" : "light"].main,
            surface1:
                colorPaletteLegacy[isDarkModeEnabled ? "dark" : "light"].light,
            surface2:
                colorPaletteLegacy[isDarkModeEnabled ? "dark" : "light"]
                    .greyVariant1,
            surface3:
                colorPaletteLegacy[isDarkModeEnabled ? "dark" : "light"]
                    .greyVariant2,
            surfaceFocus1: colorPaletteLegacy.focus.mainAlpha10,
            surfaceFocus2: colorPaletteLegacy.focus.mainAlpha20,
        },
        alertSeverity: {
            error: {
                main: colorPaletteLegacy.redError.main,
                background: isDarkModeEnabled
                    ? alpha(colorPaletteLegacy.redError.main, 0.2)
                    : colorPaletteLegacy.redError.light,
            },
            success: {
                main: colorPaletteLegacy.greenSuccess.main,
                background: isDarkModeEnabled
                    ? alpha(colorPaletteLegacy.greenSuccess.main, 0.2)
                    : colorPaletteLegacy.greenSuccess.light,
            },
            warning: {
                main: colorPaletteLegacy.orangeWarning.main,
                background: isDarkModeEnabled
                    ? alpha(colorPaletteLegacy.orangeWarning.main, 0.2)
                    : colorPaletteLegacy.orangeWarning.light,
            },
            info: {
                main: colorPaletteLegacy.blueInfo.main,
                background: isDarkModeEnabled
                    ? alpha(colorPaletteLegacy.blueInfo.main, 0.2)
                    : colorPaletteLegacy.blueInfo.light,
            },
        },
    };
}
