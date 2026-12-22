import { memo, useEffect, useState } from "react";
import { useTranslation } from "ui/i18n";
import { tss } from "tss";
import { getFieldStyle } from "../../shared/fieldStyle";
import { alpha } from "@mui/material/styles";
import { declareComponentKeys } from "i18nifty";
import { useConstCallback } from "powerhooks/useConstCallback";
import { IconButton } from "onyxia-ui/legacy-IconButton";
import { Button } from "onyxia-ui/legacy-Button";
import { Text } from "onyxia-ui/legacy-Text";
import { getIconUrlByName } from "lazy-icons";

export type Props = {
    label: string;
    value: string;
    onRequestCopy: () => void | Promise<void>;
    isSensitiveInformation?: boolean;
    /** Default "off" */
    autoComplete?: string;
    onChange?: (value: string) => void;
    onSave?: () => void | Promise<void>;
    saveLabel?: string;
    disabled?: boolean;
    errorMessage?: string;
};

export const ProviderValueField = memo((props: Props) => {
    const {
        label,
        value,
        onRequestCopy,
        isSensitiveInformation = false,
        autoComplete = "off",
        onChange,
        onSave,
        saveLabel,
        disabled = false,
        errorMessage
    } = props;

    const { classes, cx } = useStyles();
    const { t } = useTranslation({ ProviderValueField });
    const [isHidden, setIsHidden] = useState(isSensitiveInformation);
    const [isCopied, setIsCopied] = useState(false);

    useEffect(() => {
        setIsCopied(false);
    }, [value]);

    useEffect(() => {
        if (!isCopied) {
            return;
        }

        const timeoutId = window.setTimeout(() => setIsCopied(false), 1400);

        return () => window.clearTimeout(timeoutId);
    }, [isCopied]);

    const onToggleHidden = useConstCallback(() => setIsHidden(isHidden => !isHidden));
    const onCopy = useConstCallback(async () => {
        await onRequestCopy();
        setIsCopied(true);
    });

    const isEditable = onChange !== undefined;

    return (
        <form
            className={classes.root}
            onSubmit={event => {
                event.preventDefault();
                onSave?.();
            }}
        >
            <Text typo="label 1" color={isEditable ? "primary" : "secondary"}>
                {label}
            </Text>
            <div
                className={cx(
                    classes.codeFrame,
                    isEditable ? classes.codeFrameEditable : classes.codeFrameReadOnly,
                    errorMessage !== undefined && classes.codeFrameError,
                    isCopied && classes.codeFrameCopied
                )}
            >
                {isEditable ? (
                    <input
                        className={classes.codeFrameInput}
                        type={isHidden ? "password" : "text"}
                        value={value}
                        disabled={disabled}
                        onChange={event => onChange(event.target.value)}
                        autoComplete={autoComplete}
                        placeholder={label}
                        aria-label={label}
                    />
                ) : (
                    <Text typo="label 1" className={classes.codeFrameValue}>
                        {isHidden ? "•".repeat(Math.max(value.length, 30)) : value}
                    </Text>
                )}
                {isSensitiveInformation && (
                    <IconButton
                        icon={getIconUrlByName(isHidden ? "Visibility" : "VisibilityOff")}
                        className={classes.codeFrameIconButton}
                        onClick={onToggleHidden}
                        size="small"
                        disabled={disabled}
                    />
                )}
                <Button
                    variant="secondary"
                    startIcon={getIconUrlByName(isCopied ? "Check" : "ContentCopy")}
                    onClick={onCopy}
                    className={cx(
                        classes.codeFrameButton,
                        isCopied && classes.codeFrameButtonCopied
                    )}
                    disabled={disabled}
                >
                    {isCopied ? t("copied") : t("copy")}
                </Button>
                {onSave !== undefined && (
                    <Button
                        type="submit"
                        disabled={disabled}
                        className={cx(classes.codeFrameButton, classes.saveButton)}
                    >
                        {saveLabel}
                    </Button>
                )}
            </div>
            {errorMessage !== undefined && (
                <Text typo="caption" className={classes.errorMessage}>
                    {errorMessage}
                </Text>
            )}
        </form>
    );
});

const { i18n } = declareComponentKeys<"copy" | "copied">()({ ProviderValueField });
export type I18n = typeof i18n;

const useStyles = tss.withName({ ProviderValueField }).create(({ theme }) => {
    const fieldStyle = getFieldStyle({ theme });

    return {
        root: {
            display: "flex",
            flexDirection: "column",
            gap: theme.legacy.spacing(1)
        },
        codeFrame: {
            ...fieldStyle.frame,
            ...fieldStyle.padding,
            display: "flex",
            alignItems: "center",
            gap: theme.legacy.spacing(2.5),
            minWidth: 0
        },
        codeFrameEditable: {
            "&:hover": fieldStyle.frame_hover,
            "&:focus-within": fieldStyle.frame_focused
        },
        codeFrameReadOnly: fieldStyle.frame_readOnly,
        codeFrameError: {
            "&&": fieldStyle.frame_error
        },
        codeFrameCopied: {
            borderColor: alpha(
                theme.legacy.colors.useCases.alertSeverity.success.main,
                0.36
            ),
            backgroundColor: theme.legacy.colors.useCases.alertSeverity.success.background
        },
        codeFrameValue: {
            flex: 1,
            minWidth: 0,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
            color: theme.legacy.colors.useCases.typography.textPrimary
        },
        codeFrameInput: {
            flex: 1,
            minWidth: 0,
            border: 0,
            outline: 0,
            padding: 0,
            color: theme.legacy.colors.useCases.typography.textPrimary,
            backgroundColor: "transparent",
            ...theme.legacy.typography.variants["label 1"].style,
            "&::placeholder": fieldStyle.placeholder,
            "&:disabled": {
                color: theme.legacy.colors.useCases.typography.textDisabled
            }
        },
        codeFrameIconButton: fieldStyle.embeddedControl,
        codeFrameButton: {
            ...fieldStyle.embeddedControl,
            paddingTop: theme.legacy.spacing(0.5),
            paddingBottom: theme.legacy.spacing(0.5),
            flexShrink: 0
        },
        codeFrameButtonCopied: {
            "&&": {
                color: theme.legacy.colors.useCases.typography.textPrimary,
                backgroundColor: theme.legacy.colors.useCases.alertSeverity.success.main,
                borderColor: theme.legacy.colors.useCases.alertSeverity.success.main,
                "&:hover": {
                    backgroundColor:
                        theme.legacy.colors.useCases.alertSeverity.success.main
                }
            }
        },
        saveButton: {
            flexShrink: 0
        },
        errorMessage: {
            color: theme.legacy.colors.useCases.alertSeverity.error.main
        }
    };
});
