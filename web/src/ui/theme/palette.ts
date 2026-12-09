import {
    paletteBase,
    createLegacyPalette,
    type LegacyPalette,
    type PaletteBase
} from "onyxia-ui";
import { env } from "env";
import { mergeDeep } from "ui/tools/mergeDeep";

export function getPalette(params: { isDarkModeEnabled: boolean }) {
    const { isDarkModeEnabled } = params;

    const palette: PaletteBase = (() => {
        const doesUseLegacyEnv = [
            env.PALETTE_OVERRIDE,
            env.PALETTE_OVERRIDE_LIGHT,
            env.PALETTE_OVERRIDE_DARK
        ].some(o => Object.keys(o).length !== 0);

        const doesUseCurrentEnv = [
            env.COLOR_PALETTE_OVERRIDE,
            env.COLOR_PALETTE_OVERRIDE_LIGHT,
            env.COLOR_PALETTE_OVERRIDE_DARK
        ].some(o => Object.keys(o).length !== 0);

        if (doesUseCurrentEnv && doesUseCurrentEnv) {
            throw new Error(
                `Cannot use simultaneously PALETTE_OVERRIDE and COLOR_PALETTE_OVERRIDE`
            );
        }

        if (doesUseLegacyEnv) {
            return legacyPaletteToNewPalette(getPalette_legacy({ isDarkModeEnabled }));
        }

        if (doesUseLegacyEnv) {
            return getPalette_current({ isDarkModeEnabled });
        }

        return paletteBase;
    })();

    return {
        ...paletteExtension,
        ...palette
    };
}

function legacyPaletteToNewPalette(legacyPalette: LegacyPalette): PaletteBase {
    const {
        light,
        dark,
        focus,
        greenSuccess,
        blueInfo,
        orangeWarning,
        redError,
        ...rest
    } = legacyPalette;

    // Several legacy fields share a new neutral token. Prefer an override to the
    // default; conflicting overrides use the first candidate (dark fields first).
    const getNeutralColor = (defaultColor: string, ...candidates: string[]) =>
        candidates.find(color => color !== defaultColor) ?? defaultColor;

    const palette: PaletteBase = {
        ...paletteBase,
        ...rest,
        accent: {
            ...paletteBase.accent,
            primary: {
                ...paletteBase.accent.primary,
                "primary-200": focus.light2,
                "primary-400": focus.light,
                "primary-600": focus.main
            }
        },
        neutral: {
            ...paletteBase.neutral,
            "neutral-50": light.light,
            "neutral-100": light.main,
            "neutral-200": getNeutralColor(
                paletteBase.neutral["neutral-200"],
                light.greyVariant1,
                light.greyVariant2
            ),
            "neutral-300": dark.greyVariant5,
            "neutral-400": getNeutralColor(
                paletteBase.neutral["neutral-400"],
                dark.greyVariant4,
                light.greyVariant3
            ),
            "neutral-600": getNeutralColor(
                paletteBase.neutral["neutral-600"],
                dark.greyVariant3,
                light.greyVariant4,
                light.greyVariant5
            ),
            "neutral-800": dark.greyVariant2,
            "neutral-900": dark.light,
            "neutral-950": dark.main,
            "neutral-1000": dark.greyVariant1
        },
        alert: {
            ...paletteBase.alert,
            success: {
                ...paletteBase.alert.success,
                "success-50": greenSuccess.light,
                "success-500": greenSuccess.main
            },
            danger: {
                ...paletteBase.alert.danger,
                "danger-50": redError.light,
                "danger-700": redError.main
            },
            warning: {
                ...paletteBase.alert.warning,
                "warning-50": orangeWarning.light,
                "warning-500": orangeWarning.main
            },
            info: {
                ...paletteBase.alert.info,
                "info-50": blueInfo.light,
                "info-600": blueInfo.main
            }
        }
    };

    return palette;
}

const paletteExtension = {
    limeGreen: {
        main: "#BAFF29",
        light: "#E2FFA6"
    }
};

function getPalette_current(params: { isDarkModeEnabled: boolean }) {
    const { isDarkModeEnabled } = params;

    return mergeDeep(
        paletteBase,
        mergeDeep(
            env.COLOR_PALETTE_OVERRIDE,
            isDarkModeEnabled
                ? env.COLOR_PALETTE_OVERRIDE_DARK
                : env.COLOR_PALETTE_OVERRIDE_LIGHT
        )
    );
}

function getPalette_legacy(params: { isDarkModeEnabled: boolean }): LegacyPalette {
    const { isDarkModeEnabled } = params;

    return mergeDeep(
        createLegacyPalette(paletteBase),
        mergeDeep(
            env.PALETTE_OVERRIDE,
            isDarkModeEnabled ? env.PALETTE_OVERRIDE_DARK : env.PALETTE_OVERRIDE_LIGHT
        )
    );
}
