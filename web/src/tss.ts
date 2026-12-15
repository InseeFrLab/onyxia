import { createTss } from "tss-react";
import { useTheme } from "onyxia-ui";

export const { tss } = createTss({
    useContext: function useContext() {
        const theme = useTheme();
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
