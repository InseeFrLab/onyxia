import { alpha } from "@mui/material/styles";
import type { PaletteOptions as MuiPaletteOptions } from "@mui/material/styles/createPalette.js";
import {
    createLegacyPalette,
    createLegacyColorUseCases,
} from "./color.legacy.js";

/**
 * Source of truth: Figma Design System, Variables > colors-palettes, mode "onyxia".
 * https://www.figma.com/design/7VNDA9zdl8qDVPIwsGNzyO/Design-System
 *
 * Agents: read the current variables through the Figma MCP before synchronizing.
 * Map colors-palette/<group>/<token> to this object's nested groups and token keys,
 * preserving names and exact color values. Other brand modes are separate palettes.
 * Keep semantic aliases in createColorUseCases aligned when tokens change, and
 * update early-color-scheme.html when changing the values marked below.
 */
export const paletteBase = {
    neutral: {
        "neutral-50": "#F6F7F9",
        // NOTE: If this value is ever changed, update web/onyxia-ui/early-color-scheme.html
        "neutral-100": "#ECEEF2",
        "neutral-200": "#E2E5EB",
        "neutral-300": "#CBD2DD",
        "neutral-400": "#B0BCCD",
        "neutral-500": "#6A7A91",
        "neutral-600": "#516078",
        "neutral-700": "#465267",
        "neutral-800": "#3A4352",
        "neutral-900": "#2E333F",
        // NOTE: If this value is ever changed, update web/onyxia-ui/early-color-scheme.html
        "neutral-950": "#22262F",
        "neutral-1000": "#1C1F27",
    },
    accent: {
        primary: {
            "primary-50": "#FFF3F0",
            "primary-100": "#FFDCD4",
            "primary-200": "#FFB9AA",
            "primary-300": "#FE8067",
            "primary-400": "#FE5634",
            "primary-500": "#FE3711",
            "primary-600": "#D9270C",
            "primary-700": "#B21E07",
            "primary-800": "#8D1907",
            "primary-900": "#5C1005",
            "primary-950": "#2B0702",
        },
        secondary: {
            "secondary-50": "#F8FFE5",
            "secondary-100": "#EFFFC7",
            "secondary-200": "#DFFF95",
            "secondary-300": "#D3FF75",
            "secondary-400": "#B1F625",
            "secondary-500": "#92DD05",
            "secondary-600": "#70B100",
            "secondary-700": "#548605",
            "secondary-800": "#44690B",
            "secondary-900": "#3A590E",
            "secondary-950": "#1C3201",
        },
    },
    alert: {
        success: {
            "success-50": "#F1FDF0",
            "success-100": "#DEFCDC",
            "success-200": "#BFF7BB",
            "success-300": "#8CEF86",
            "success-400": "#60E059",
            "success-500": "#2BC423",
            "success-600": "#1EA217",
            "success-700": "#1A8015",
            "success-800": "#196516",
            "success-900": "#155314",
            "success-950": "#052E05",
        },
        danger: {
            "danger-50": "#FFF1F1",
            "danger-100": "#FFDFDF",
            "danger-200": "#FFC4C4",
            "danger-300": "#FF9C9C",
            "danger-400": "#FF6262",
            "danger-500": "#FF3131",
            "danger-600": "#F01212",
            "danger-700": "#CC0B0B",
            "danger-800": "#A70D0D",
            "danger-900": "#8A1212",
            "danger-950": "#4B0404",
        },
        warning: {
            "warning-50": "#FFFAEA",
            "warning-100": "#FFF2C5",
            "warning-200": "#FFE385",
            "warning-300": "#FFCE46",
            "warning-400": "#FFB81B",
            "warning-500": "#FF9800",
            "warning-600": "#E27200",
            "warning-700": "#BB4C02",
            "warning-800": "#983A08",
            "warning-900": "#7C300B",
            "warning-950": "#481700",
        },
        info: {
            "info-50": "#EEFAFF",
            "info-100": "#DAF3FF",
            "info-200": "#BDEAFF",
            "info-300": "#8FDFFF",
            "info-400": "#5ACCFF",
            "info-500": "#34B1FD",
            "info-600": "#2196F3",
            "info-700": "#167CDF",
            "info-800": "#1863B5",
            "info-900": "#1A548E",
            "info-950": "#153456",
        },
    },
};

export type PaletteBase = typeof paletteBase;
export type ColorUseCases = ReturnType<typeof createColorUseCases>;

/**
 * Source of truth: Figma Design System, Variables > colors-usecases, modes "light"
 * and "dark": https://www.figma.com/design/7VNDA9zdl8qDVPIwsGNzyO/Design-System
 *
 * Agents: read the current variables through the Figma MCP before synchronizing.
 * Map usecases/<group>/<token> to this function's nested groups and token keys.
 * Preserve each mode's palette aliases and opacity, using alpha() where specified.
 * Resolve aliases against the supplied palette so custom brands remain supported.
 * Verify light/dark behavior and custom palettes after changing the mappings.
 * If the background mapping changes, update the comment in early-color-scheme.html.
 */
export function createColorUseCases(params: {
    isDarkModeEnabled: boolean;
    palette: PaletteBase;
}) {
    const { isDarkModeEnabled, palette } = params;

    return {
        backgrounds: {
            // NOTE: If this mapping is ever changed, update the comment in web/onyxia-ui/early-color-scheme.html
            background: isDarkModeEnabled
                ? palette.neutral["neutral-950"]
                : palette.neutral["neutral-100"],
        },
        contents: {
            "content-primary": isDarkModeEnabled
                ? palette.neutral["neutral-100"]
                : palette.neutral["neutral-950"],
            "content-secondary": isDarkModeEnabled
                ? palette.neutral["neutral-300"]
                : palette.neutral["neutral-800"],
            "content-tertiary": isDarkModeEnabled
                ? palette.neutral["neutral-400"]
                : palette.neutral["neutral-600"],
            "content-decoration": isDarkModeEnabled
                ? palette.neutral["neutral-700"]
                : palette.neutral["neutral-300"],
            "content-disabled": isDarkModeEnabled
                ? palette.neutral["neutral-500"]
                : palette.neutral["neutral-400"],
            "content-inverse": isDarkModeEnabled
                ? palette.neutral["neutral-950"]
                : palette.neutral["neutral-100"],
            "content-focus": isDarkModeEnabled
                ? palette.accent.primary["primary-400"]
                : palette.accent.primary["primary-600"],
            "content-color-secondary": isDarkModeEnabled
                ? palette.accent.secondary["secondary-400"]
                : palette.accent.secondary["secondary-600"],
            "content-success": isDarkModeEnabled
                ? palette.alert.success["success-400"]
                : palette.alert.success["success-600"],
            "content-danger": isDarkModeEnabled
                ? palette.alert.danger["danger-400"]
                : palette.alert.danger["danger-600"],
            "content-warning": isDarkModeEnabled
                ? palette.alert.warning["warning-400"]
                : palette.alert.warning["warning-600"],
            "content-info": isDarkModeEnabled
                ? palette.alert.info["info-500"]
                : palette.alert.info["info-600"],
        },
        surface: {
            "surface-primary": isDarkModeEnabled
                ? palette.neutral["neutral-900"]
                : palette.neutral["neutral-50"],
            "surface-secondary": isDarkModeEnabled
                ? palette.neutral["neutral-950"]
                : palette.neutral["neutral-100"],
            "surface-tertiary": isDarkModeEnabled
                ? palette.neutral["neutral-1000"]
                : palette.neutral["neutral-200"],
            "surface-hover": isDarkModeEnabled
                ? palette.neutral["neutral-800"]
                : palette.neutral["neutral-300"],
            "surface-focus-primary": alpha(
                palette.accent.primary["primary-500"],
                0.1,
            ),
            "surface-selected-primary": alpha(
                palette.accent.primary["primary-500"],
                0.2,
            ),
            "surface-focus-secondary": alpha(
                palette.accent.secondary["secondary-500"],
                0.1,
            ),
            "surface-selected-secondary": alpha(
                palette.accent.secondary["secondary-500"],
                0.2,
            ),
            "surface-contrast-success": alpha(
                palette.alert.success["success-500"],
                0.2,
            ),
            "surface-contrast-danger": alpha(
                palette.alert.danger["danger-500"],
                0.2,
            ),
            "surface-contrast-warning": alpha(
                palette.alert.warning["warning-500"],
                0.2,
            ),
            "surface-contrast-info": alpha(palette.alert.info["info-500"], 0.2),
            "surface-action-primary": isDarkModeEnabled
                ? palette.accent.primary["primary-400"]
                : palette.accent.primary["primary-600"],
            "surface-action-primary-hover": isDarkModeEnabled
                ? palette.accent.primary["primary-300"]
                : palette.accent.primary["primary-500"],
            "surface-action-primary-pressed": isDarkModeEnabled
                ? palette.accent.primary["primary-200"]
                : palette.accent.primary["primary-400"],
            "surface-action-secondary": isDarkModeEnabled
                ? palette.neutral["neutral-100"]
                : palette.neutral["neutral-900"],
            "surface-action-secondary-hover": isDarkModeEnabled
                ? palette.neutral["neutral-300"]
                : palette.neutral["neutral-1000"],
            "surface-action-secondary-pressed": isDarkModeEnabled
                ? palette.neutral["neutral-200"]
                : palette.neutral["neutral-800"],
            "surface-action-success": isDarkModeEnabled
                ? palette.alert.success["success-400"]
                : palette.alert.success["success-500"],
            "surface-action-danger": isDarkModeEnabled
                ? palette.alert.danger["danger-400"]
                : palette.alert.danger["danger-500"],
            "surface-action-warning": isDarkModeEnabled
                ? palette.alert.warning["warning-400"]
                : palette.alert.warning["warning-500"],
            "surface-action-info": isDarkModeEnabled
                ? palette.alert.info["info-400"]
                : palette.alert.info["info-500"],
        },
        borders: {
            "border-neutral-primary": isDarkModeEnabled
                ? palette.neutral["neutral-800"]
                : palette.neutral["neutral-200"],
            "border-secondary": isDarkModeEnabled
                ? palette.neutral["neutral-600"]
                : palette.neutral["neutral-400"],
            "border-neutral-high": isDarkModeEnabled
                ? palette.neutral["neutral-300"]
                : palette.neutral["neutral-700"],
            "border-focus": isDarkModeEnabled
                ? palette.accent.primary["primary-400"]
                : palette.accent.primary["primary-500"],
            "border-focus-low": alpha(
                palette.accent.primary["primary-500"],
                0.2,
            ),
            "border-success": isDarkModeEnabled
                ? palette.alert.success["success-400"]
                : palette.alert.success["success-500"],
            "border-danger": isDarkModeEnabled
                ? palette.alert.danger["danger-400"]
                : palette.alert.danger["danger-500"],
            "border-warning": isDarkModeEnabled
                ? palette.alert.warning["warning-400"]
                : palette.alert.warning["warning-500"],
            "border-info": isDarkModeEnabled
                ? palette.alert.info["info-400"]
                : palette.alert.info["info-500"],
        },
        overlay: {
            default: alpha(
                isDarkModeEnabled
                    ? palette.neutral["neutral-1000"]
                    : palette.neutral["neutral-100"],
                isDarkModeEnabled ? 0.85 : 0.7,
            ),
        },
        shadow: {
            "shadow-color-1": alpha(
                palette.neutral["neutral-1000"],
                isDarkModeEnabled ? 0.25 : 0.05,
            ),
            "shadow-color-2": alpha(
                palette.neutral["neutral-1000"],
                isDarkModeEnabled ? 0.35 : 0.1,
            ),
            "shadow-color-3": alpha(
                palette.neutral["neutral-1000"],
                isDarkModeEnabled ? 0.5 : 0.15,
            ),
            "shadow-color-4": alpha(
                palette.neutral["neutral-1000"],
                isDarkModeEnabled ? 0.85 : 0.2,
            ),
        },
    };
}

export function createMuiPaletteOptions(params: {
    isDarkModeEnabled: boolean;
    palette: PaletteBase;
}): MuiPaletteOptions {
    const { isDarkModeEnabled, palette } = params;

    const legacyPalette = createLegacyPalette(palette);

    const legacyColorUseCases = createLegacyColorUseCases({
        legacyPalette,
        isDarkModeEnabled,
    });

    return {
        mode: isDarkModeEnabled ? "dark" : "light",
        primary: {
            main: legacyPalette.focus[isDarkModeEnabled ? "light" : "main"],
            light: legacyPalette.focus.light2,
        },
        secondary: {
            main: legacyColorUseCases.typography.textPrimary,
            light: legacyColorUseCases.typography.textSecondary,
        },
        error: {
            light: legacyColorUseCases.alertSeverity.error.background,
            main: legacyColorUseCases.alertSeverity.error.main,
            contrastText: legacyColorUseCases.typography.textPrimary,
        },
        success: {
            light: legacyColorUseCases.alertSeverity.success.background,
            main: legacyColorUseCases.alertSeverity.success.main,
            contrastText: legacyColorUseCases.typography.textPrimary,
        },
        info: {
            light: legacyColorUseCases.alertSeverity.info.background,
            main: legacyColorUseCases.alertSeverity.info.main,
            contrastText: legacyColorUseCases.typography.textPrimary,
        },
        warning: {
            light: legacyColorUseCases.alertSeverity.warning.background,
            main: legacyColorUseCases.alertSeverity.warning.main,
            contrastText: legacyColorUseCases.typography.textPrimary,
        },
        text: {
            primary: legacyColorUseCases.typography.textPrimary,
            secondary: legacyColorUseCases.typography.textSecondary,
            disabled: legacyColorUseCases.typography.textDisabled,
        },
        divider: legacyColorUseCases.buttons.actionDisabledBackground,
        background: {
            paper: legacyColorUseCases.surfaces.surface1,
            default: legacyColorUseCases.surfaces.background,
        },
        action: {
            active: legacyColorUseCases.buttons.actionActive,
            hover: legacyPalette.focus.light,
            selected: legacyColorUseCases.buttons.actionSelected,
            disabled: legacyColorUseCases.typography.textDisabled,
            disabledBackground:
                legacyColorUseCases.buttons.actionDisabledBackground,
            focus: legacyColorUseCases.typography.textFocus,
        },
    } as const;
}
