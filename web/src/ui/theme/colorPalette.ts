import { type ColorPalette, type ColorPaletteLegacy } from "onyxia-ui";
import { env } from "env";
import { mergeDeep } from "ui/tools/mergeDeep";
import type { DeepPartial } from "core/tools/DeepPartial";

export function getColorPaletteOverride(params: {
    isDarkModeEnabled: boolean;
}):
    | DeepPartial<ColorPalette>
    | { isLegacy: true; colorPaletteLegacyOverride: DeepPartial<ColorPaletteLegacy> }
    | undefined {
    const { isDarkModeEnabled } = params;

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
        return {
            isLegacy: true,
            colorPaletteLegacyOverride: mergeDeep(
                env.PALETTE_OVERRIDE,
                isDarkModeEnabled ? env.PALETTE_OVERRIDE_DARK : env.PALETTE_OVERRIDE_LIGHT
            )
        };
    }

    if (doesUseLegacyEnv) {
        return mergeDeep(
            env.COLOR_PALETTE_OVERRIDE,
            isDarkModeEnabled
                ? env.COLOR_PALETTE_OVERRIDE_DARK
                : env.COLOR_PALETTE_OVERRIDE_LIGHT
        );
    }

    return undefined;
}
