import { tss } from "../../lib/tss.js";
import { memo } from "react";
import MuiCircularProgress from "@mui/material/CircularProgress";

export type CircularProgressProps = {
    className?: string;
    size?: string | number;
    color?: "primary" | "textPrimary";
};

export const CircularProgress = memo((props: CircularProgressProps) => {
    const { className, size = 40, color = "primary" } = props;

    const { classes, cx } = useStyles({ color });

    return (
        <MuiCircularProgress
            color={color === "textPrimary" ? undefined : color}
            className={cx(classes.root, className)}
            size={size}
        />
    );
});

const useStyles = tss
    .withName({ CircularProgress })
    .withParams<Pick<Required<CircularProgressProps>, "color">>()
    .create(({ theme, color }) => ({
        root: {
            color:
                color !== "textPrimary"
                    ? undefined
                    : theme.legacy.colors.useCases.typography.textPrimary,
        },
    }));
