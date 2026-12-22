import type { ReactNode } from "react";
import { useState, memo } from "react";
import MuiDialog from "@mui/material/Dialog";
import { tss } from "../../lib/tss.js";
import { Text } from "../Text/Text.js";
import Checkbox from "@mui/material/Checkbox";
import { useConstCallback } from "powerhooks/useConstCallback";
import FormControlLabel from "@mui/material/FormControlLabel";
import { assert } from "tsafe/assert";
import type { DialogClasses as MuiDialogClasses } from "@mui/material/Dialog";
import { IconButton } from "../IconButton/IconButton.js";
import CloseIcon from "@mui/icons-material/Close";

/** To make the dialog fit content: "maxWidth": "unset" */
export type DialogProps = {
    className?: string;
    /** NOTE: If string, <Text typo="object heading" /> */
    title?: ReactNode;
    /** NOTE: If string, <Text typo="body 1" /> */
    subtitle?: ReactNode;
    /** NOTE: If string, <Text typo="body 2" /> */
    body?: ReactNode;
    buttons?: ReactNode;
    isOpen: boolean;
    onClose: () => void;
    onDoShowNextTimeValueChange?: (doShowNextTime: boolean) => void;
    doNotShowNextTimeText?: string;
    classes?: Partial<ReturnType<typeof useStyles>["classes"]>;
    /** https://mui.com/material-ui/api/dialog/ */
    muiDialogClasses?: Partial<MuiDialogClasses>;
    maxWidth?: "xs" | "sm" | "md" | "lg" | "xl" | false;
    fullWidth?: boolean;
    /** Default: false */
    showCloseButton?: boolean;
};

const labelledby = "alert-dialog-title";
const describedby = "alert-dialog-description";

export const Dialog = memo((props: DialogProps) => {
    const {
        className,
        title,
        subtitle,
        body,
        isOpen,
        buttons,
        onDoShowNextTimeValueChange,
        onClose,
        doNotShowNextTimeText = "Don't show next time",
        muiDialogClasses,
        maxWidth,
        fullWidth,
        showCloseButton = false,
    } = props;

    const { cx, classes } = useStyles({
        classesOverrides: props.classes,
        isOpen,
    });

    const [isChecked, setIsChecked] = useState(false);

    const onChange = useConstCallback(() => {
        const isCheckedNewValue = !isChecked;

        setIsChecked(isCheckedNewValue);

        assert(onDoShowNextTimeValueChange !== undefined);

        onDoShowNextTimeValueChange(!isCheckedNewValue);
    });

    const doRenderFooter =
        onDoShowNextTimeValueChange !== undefined || buttons !== undefined;

    return (
        <MuiDialog
            classes={{
                ...muiDialogClasses,
                paper: cx(muiDialogClasses?.paper, classes.root, className),
            }}
            open={isOpen}
            onClose={onClose}
            aria-labelledby={labelledby}
            aria-describedby={describedby}
            maxWidth={maxWidth}
            fullWidth={fullWidth}
        >
            {showCloseButton && (
                <IconButton
                    className={classes.closeButton}
                    icon={CloseIcon}
                    onClick={onClose}
                    aria-label="Close"
                />
            )}
            {title !== undefined &&
                (typeof title !== "string" ? (
                    <div className={classes.title}>{title}</div>
                ) : (
                    <Text
                        className={classes.title}
                        typo="object heading"
                        componentProps={{ id: labelledby }}
                    >
                        {title}
                    </Text>
                ))}
            {subtitle !== undefined &&
                (typeof subtitle !== "string" ? (
                    <div className={classes.subtitle}>{subtitle}</div>
                ) : (
                    <Text
                        className={classes.subtitle}
                        componentProps={{ id: describedby }}
                        typo="body 1"
                    >
                        {subtitle}
                    </Text>
                ))}
            {body !== undefined &&
                (typeof body !== "string" ? (
                    <div className={classes.body}>{body}</div>
                ) : (
                    <Text
                        className={classes.body}
                        htmlComponent="div"
                        typo="body 2"
                    >
                        {body}
                    </Text>
                ))}

            {doRenderFooter && (
                <div className={classes.buttons}>
                    {onDoShowNextTimeValueChange !== undefined && (
                        <div className={classes.showNextTimeCheckboxesWrapper}>
                            <FormControlLabel
                                control={
                                    <Checkbox
                                        checked={isChecked}
                                        onChange={onChange}
                                        name="checkedB"
                                        color="primary"
                                    />
                                }
                                label={doNotShowNextTimeText}
                            />
                        </div>
                    )}
                    {buttons}
                </div>
            )}
        </MuiDialog>
    );
});

const useStyles = tss
    .withName({ Dialog })
    .withParams<{
        isOpen: boolean;
    }>()
    .create(({ theme, isOpen }) => ({
        root: {
            backgroundColor: theme.legacy.colors.useCases.surfaces.surface1,
            backgroundImage: "unset",
            borderRadius: 5,
            padding: theme.legacy.spacing(4),
            ...theme.legacy.spacing.rightLeft("margin", 4),
            visibility: isOpen ? undefined : "hidden",
            position: "relative",
        },
        closeButton: {
            position: "absolute",
            top: theme.legacy.spacing(4) - theme.legacy.spacing(2),
            right: theme.legacy.spacing(4) - theme.legacy.spacing(2),
        },
        buttons: {
            display: "flex",
            marginTop: theme.legacy.spacing(4),
            "& .MuiButton-root": {
                marginLeft: theme.legacy.spacing(2),
            },
            alignItems: "center",
            justifyContent: "end",
        },
        showNextTimeCheckboxesWrapper: {
            flex: 1,
        },
        title: {
            marginBottom: theme.legacy.spacing(3),
        },
        subtitle: {
            marginBottom: theme.legacy.spacing(3),
        },
        body: {
            color: theme.legacy.colors.useCases.typography.textPrimary,
            overflow: "visible",
        },
    }));
