import { createTss } from "tss-react";
import { useTheme } from "onyxia-ui";

export const { tss } = createTss({
    useContext: function useContext() {
        const theme = useTheme();
        return { theme };
    }
});

export const useStyles = tss.create({});
