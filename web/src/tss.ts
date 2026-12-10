import { createTss } from "tss-react";
import { useTheme } from "onyxia-ui";
import type { Theme } from "ui/theme";

export const { tss } = createTss({
    useContext: function useContext() {
        const theme = useTheme<Theme>();
        const themeExt = {
            limeGreen: {
                main: "#BAFF29",
                light: "#E2FFA6"
            }
        };
        return { theme, themeExt };
    }
});

export const useStyles = tss.create({});
