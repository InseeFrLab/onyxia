import { useEffect, useId, useState } from "react";
import Input from "@mui/material/Input";
import { Button } from "onyxia-ui/Button";
import { Text } from "onyxia-ui/Text";
import {
    declareComponentKeys,
    useResolveLocalizedString,
    useTranslation,
    type LocalizedString
} from "ui/i18n";
import { tss } from "tss";

export type Access = "none" | "read" | "read-write";

export type ErrorId =
    | "is required"
    | "profile name already used"
    | "no location selected"
    | "too many locations";

const accesses = ["none", "read", "read-write"] as const satisfies readonly Access[];

export type Props = {
    className?: string;

    parentProfileName: string;

    profileName: {
        value: string;
        onChange: (newValue: string) => void;
        errorMessage: ErrorId | undefined;
    };

    locations: {
        s3UriStr: string;
        displayName: LocalizedString | undefined;
        access: Access;
    }[];

    onAccessChange: (params: { locationIndex: number; access: Access }) => void;

    locationsErrorMessage: ErrorId | undefined;

    onSubmit: (() => void) | undefined;

    onCancel: () => void;
};

export function S3SubProfileForm(props: Props) {
    const {
        className,
        parentProfileName,
        profileName,
        locations,
        onAccessChange,
        locationsErrorMessage,
        onSubmit,
        onCancel
    } = props;

    const { t } = useTranslation({ S3SubProfileForm });
    const { classes, cx } = useStyles();
    const { resolveLocalizedString } = useResolveLocalizedString();

    const inputId = useId();
    const [hasProfileNameLostFocus, setHasProfileNameLostFocus] = useState(false);
    const [hasSubmittedInvalidForm, setHasSubmittedInvalidForm] = useState(false);
    const [profileNameBeingTyped, setProfileNameBeingTyped] = useState(profileName.value);

    useEffect(() => {
        setProfileNameBeingTyped(profileName.value);
    }, [profileName.value]);

    useEffect(() => {
        if (onSubmit === undefined) {
            return;
        }

        setHasSubmittedInvalidForm(false);
    }, [onSubmit]);

    const profileNameError =
        (hasProfileNameLostFocus || hasSubmittedInvalidForm) &&
        profileName.errorMessage !== undefined
            ? t(profileName.errorMessage)
            : undefined;

    const locationsError =
        locationsErrorMessage === undefined
            ? undefined
            : locationsErrorMessage === "too many locations" || hasSubmittedInvalidForm
              ? t(locationsErrorMessage)
              : undefined;

    return (
        <form
            className={cx(classes.root, className)}
            onSubmit={event => {
                event.preventDefault();

                if (onSubmit === undefined) {
                    setHasSubmittedInvalidForm(true);
                    return;
                }

                onSubmit();
            }}
            noValidate={true}
        >
            <div className={classes.body}>
                <section className={classes.section}>
                    <div className={classes.heading}>
                        <Text typo="object heading">{t("profile title")}</Text>
                        <Text typo="body 2" className={classes.secondary}>
                            {t("profile subtitle", { parentProfileName })}
                        </Text>
                    </div>

                    <div className={classes.field}>
                        <Input
                            id={inputId}
                            className={classes.input}
                            value={profileNameBeingTyped}
                            placeholder={t("profile name label")}
                            onChange={event => {
                                setProfileNameBeingTyped(event.target.value);
                                profileName.onChange(event.target.value);
                            }}
                            onBlur={() => setHasProfileNameLostFocus(true)}
                            error={profileNameError !== undefined}
                            fullWidth={true}
                            disableUnderline={true}
                            autoComplete="off"
                            inputProps={{ "aria-label": t("profile name label") }}
                        />
                        {profileNameError !== undefined && (
                            <Text typo="body 2" className={classes.error}>
                                {profileNameError}
                            </Text>
                        )}
                    </div>
                </section>

                <section className={classes.section}>
                    <div className={classes.heading}>
                        <Text typo="object heading">{t("permissions title")}</Text>
                        <Text typo="body 2" className={classes.secondary}>
                            {t("permissions subtitle")}
                        </Text>
                    </div>

                    {locations.length === 0 ? (
                        <Text typo="body 1" className={classes.secondary}>
                            {t("no bookmark")}
                        </Text>
                    ) : (
                        <ul className={classes.locations}>
                            {locations.map((location, locationIndex) => (
                                <li key={location.s3UriStr} className={classes.location}>
                                    <div className={classes.locationText}>
                                        <Text typo="label 1" className={classes.ellipsis}>
                                            {location.displayName === undefined
                                                ? location.s3UriStr
                                                : resolveLocalizedString(
                                                      location.displayName
                                                  )}
                                        </Text>
                                        {location.displayName !== undefined && (
                                            <Text
                                                typo="body 2"
                                                className={cx(
                                                    classes.secondary,
                                                    classes.ellipsis
                                                )}
                                            >
                                                {location.s3UriStr}
                                            </Text>
                                        )}
                                    </div>
                                    <div
                                        className={classes.segmented}
                                        role="radiogroup"
                                        aria-label={t("access aria label", {
                                            location: location.s3UriStr
                                        })}
                                    >
                                        {accesses.map(access => (
                                            <button
                                                key={access}
                                                type="button"
                                                role="radio"
                                                aria-checked={location.access === access}
                                                className={cx(
                                                    classes.segment,
                                                    location.access === access &&
                                                        classes.segmentSelected
                                                )}
                                                onClick={() =>
                                                    onAccessChange({
                                                        locationIndex,
                                                        access
                                                    })
                                                }
                                            >
                                                {t(access)}
                                            </button>
                                        ))}
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}

                    {locationsError !== undefined && (
                        <Text typo="body 2" className={classes.error}>
                            {locationsError}
                        </Text>
                    )}
                </section>
            </div>

            <div className={classes.actions}>
                <Button
                    variant="secondary"
                    onClick={event => {
                        event.preventDefault();
                        onCancel();
                    }}
                >
                    {t("cancel")}
                </Button>
                <Button
                    type="submit"
                    variant="primary"
                    disabled={onSubmit === undefined && hasSubmittedInvalidForm}
                >
                    {t("create sub profile")}
                </Button>
            </div>
        </form>
    );
}

const useStyles = tss.withName({ S3SubProfileForm }).create(({ theme }) => ({
    root: {
        height: "100%",
        minHeight: 0,
        display: "flex",
        flexDirection: "column",
        minWidth: 0,
        color: theme.colors.useCases.typography.textPrimary
    },
    body: {
        flex: 1,
        minHeight: 0,
        overflowY: "auto",
        display: "flex",
        flexDirection: "column",
        minWidth: 0
    },
    section: {
        display: "flex",
        flexDirection: "column",
        gap: theme.spacing(2.5),
        minWidth: 0,
        paddingBottom: theme.spacing(4),
        borderBottom: `1px solid ${theme.colors.useCases.surfaces.surface2}`,
        "& + &": {
            marginTop: theme.spacing(4)
        },
        "&:last-child": {
            paddingBottom: 0,
            borderBottom: "none"
        }
    },
    heading: {
        display: "flex",
        flexDirection: "column",
        gap: theme.spacing(0.5)
    },
    secondary: {
        color: theme.colors.useCases.typography.textSecondary
    },
    field: {
        display: "flex",
        flexDirection: "column",
        gap: theme.spacing(2)
    },
    input: {
        color: theme.colors.useCases.typography.textPrimary,
        minHeight: 52,
        borderRadius: 12,
        border: "2px solid transparent",
        backgroundColor: theme.colors.useCases.surfaces.background,
        "&:hover": {
            backgroundColor: theme.colors.useCases.surfaces.surface2
        },
        "&.Mui-focused": {
            borderColor: theme.colors.useCases.typography.textFocus
        },
        "&.Mui-error": {
            borderColor: theme.colors.useCases.alertSeverity.error.main
        },
        "& .MuiInputBase-input": {
            ...theme.typography.variants["body 1"].style,
            padding: `${theme.spacing(1.5)}px ${theme.spacing(2)}px`,
            "&::placeholder": {
                color: theme.colors.useCases.typography.textSecondary,
                opacity: 1
            }
        }
    },
    error: {
        color: theme.colors.useCases.alertSeverity.error.main
    },
    locations: {
        listStyle: "none",
        margin: 0,
        padding: 0,
        display: "flex",
        flexDirection: "column",
        gap: theme.spacing(1)
    },
    location: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: theme.spacing(2),
        padding: `${theme.spacing(1.5)}px ${theme.spacing(2)}px`,
        borderRadius: 8,
        backgroundColor: theme.colors.useCases.surfaces.background
    },
    locationText: {
        display: "flex",
        flexDirection: "column",
        gap: theme.spacing(0.5),
        minWidth: 0
    },
    ellipsis: {
        overflow: "hidden",
        textOverflow: "ellipsis",
        whiteSpace: "nowrap"
    },
    segmented: {
        flex: "none",
        display: "flex",
        padding: 2,
        borderRadius: 8,
        backgroundColor: theme.colors.useCases.surfaces.surface2
    },
    segment: {
        ...theme.typography.variants["label 2"].style,
        border: "none",
        cursor: "pointer",
        padding: `${theme.spacing(1)}px ${theme.spacing(1.5)}px`,
        borderRadius: 6,
        color: theme.colors.useCases.typography.textSecondary,
        backgroundColor: "transparent",
        "&:hover": {
            color: theme.colors.useCases.typography.textPrimary
        }
    },
    segmentSelected: {
        color: theme.colors.useCases.typography.textPrimary,
        backgroundColor: theme.colors.useCases.surfaces.surface1,
        boxShadow: theme.shadows[1]
    },
    actions: {
        flex: "none",
        display: "flex",
        justifyContent: "flex-end",
        alignItems: "center",
        gap: theme.spacing(2),
        paddingTop: theme.spacing(2.5),
        marginTop: theme.spacing(2),
        borderTop: `1px solid ${theme.colors.useCases.surfaces.surface2}`
    }
}));

const { i18n } = declareComponentKeys<
    | ErrorId
    | Access
    | "profile title"
    | { K: "profile subtitle"; P: { parentProfileName: string }; R: string }
    | "profile name label"
    | "permissions title"
    | "permissions subtitle"
    | "no bookmark"
    | { K: "access aria label"; P: { location: string }; R: string }
    | "cancel"
    | "create sub profile"
>()({
    S3SubProfileForm
});
export type I18n = typeof i18n;
