import type { ReactNode } from "react";
import { forwardRef, memo } from "react";
import { tss } from "../../lib/tss.js";
import { Button } from "../Button/Button.js";
import { symToStr } from "tsafe/symToStr";
import type { IconProps } from "../../components/Icon/Icon.js";

export type ButtonBarButtonProps =
    | ButtonBarButtonProps.Regular
    | ButtonBarButtonProps.Submit;

export namespace ButtonBarButtonProps {
    type Common = {
        className?: string;
        startIcon?: IconProps.Icon;
        disabled?: boolean;
        children: ReactNode;
    };

    export type Regular = Common & {
        onClick?: (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
        href?: string;
        /** Defaults to true if href is defined */
        doOpenNewTabIfHref?: boolean;
    };

    export type Submit = Common & {
        type: "submit";
    };
}

export const ButtonBarButton = memo(
    forwardRef<HTMLButtonElement, ButtonBarButtonProps>((props, ref) => {
        const { className, startIcon, disabled, children, ...rest } = props;

        const { classes, cx } = useStyles();

        return (
            <Button
                ref={ref} // Forwarding the ref to the Button component
                className={cx(classes.root, className)}
                variant="secondary"
                startIcon={startIcon}
                disabled={disabled}
                {...rest}
            >
                {children}
            </Button>
        );
    }),
);

ButtonBarButton.displayName = symToStr({ ButtonBarButton });

const useStyles = tss.withName({ ButtonBarButton }).create(({ theme }) => ({
    root: {
        backgroundColor: "transparent",
        borderRadius: "unset",
        borderColor: "transparent",
        transition: "none",
        "& > *": {
            transition: "none",
        },
        "&:hover": {
            color: theme.legacy.colors.useCases.typography.textPrimary,
            borderBottomColor:
                theme.legacy.colors.useCases.buttons.actionActive,
            boxSizing: "border-box",
            backgroundColor: "unset",
        },
        "&:active": {
            color: theme.legacy.colors.useCases.typography.textFocus,
        },
    },
}));
