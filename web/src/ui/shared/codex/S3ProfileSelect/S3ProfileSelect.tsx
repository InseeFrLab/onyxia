import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { tss } from "tss";
import { Icon } from "onyxia-ui/Icon";
import { getIconUrlByName } from "lazy-icons";
import { useClickAway } from "powerhooks/useClickAway";
import { declareComponentKeys, useTranslation } from "ui/i18n";

export type S3ProfileSelectProps = {
    className?: string;
    /** Assert at least one profile */
    availableProfileNames: string[];
    selectedProfile: {
        /** Assert match one of the  availableProfiles */
        name: string;
        url: string;
        isReadonly: boolean;
    };

    onSelectedProfileChange: (params: { profileName: string }) => void;

    /** Opens the settings/details view for the currently selected profile */
    onEditProfile: () => void;

    onCreateNewProfile: (() => void) | undefined;
};

export function S3ProfileSelect(props: S3ProfileSelectProps) {
    const {
        className,
        availableProfileNames,
        selectedProfile,
        onSelectedProfileChange,
        onEditProfile,
        onCreateNewProfile
    } = props;

    const { classes, cx } = useStyles();
    const { t } = useTranslation({ S3ProfileSelect });
    const [isOpen, setIsOpen] = useState(false);
    const [isTriggerHover, setIsTriggerHover] = useState(false);
    const rootRef = useRef<HTMLDivElement | null>(null);
    const listRef = useRef<HTMLDivElement | null>(null);
    const focusFirstOnOpenRef = useRef(false);

    useClickAway({
        ref: rootRef,
        onClickAway: () => setIsOpen(false)
    });

    useEffect(() => {
        if (!isOpen) {
            return;
        }

        if (!focusFirstOnOpenRef.current) {
            return;
        }

        focusFirstOnOpenRef.current = false;

        const firstItem =
            listRef.current?.querySelector<HTMLButtonElement>('[data-index="0"]');
        firstItem?.focus();
    }, [isOpen, availableProfileNames.length]);

    const toggleDropdown = () => setIsOpen(open => !open);

    const handleTriggerKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            toggleDropdown();
        }

        if (event.key === "ArrowDown") {
            event.preventDefault();
            if (isOpen) {
                const firstItem =
                    listRef.current?.querySelector<HTMLButtonElement>('[data-index="0"]');
                firstItem?.focus();
                return;
            }

            focusFirstOnOpenRef.current = true;
            setIsOpen(true);
        }

        if (event.key === "Escape") {
            if (isOpen) {
                event.preventDefault();
                setIsOpen(false);
            }
        }
    };

    const handleSelectProfile = (profileName: string) => {
        setIsOpen(false);

        if (profileName === selectedProfile.name) {
            return;
        }

        onSelectedProfileChange({ profileName });
    };

    return (
        <div className={cx(classes.root, className)} ref={rootRef}>
            <div
                className={cx(
                    classes.triggerRow,
                    isTriggerHover && classes.triggerRowHover,
                    isOpen && classes.triggerRowOpen
                )}
                onMouseEnter={() => setIsTriggerHover(true)}
                onMouseLeave={() => setIsTriggerHover(false)}
            >
                <div
                    className={classes.trigger}
                    role="button"
                    tabIndex={0}
                    aria-label={t("select s3 profile aria label")}
                    aria-haspopup="listbox"
                    aria-expanded={isOpen}
                    onClick={toggleDropdown}
                    onKeyDown={handleTriggerKeyDown}
                >
                    <span className={classes.triggerMain}>
                        <span
                            className={classes.triggerLabel}
                            title={selectedProfile.name}
                        >
                            {selectedProfile.name}
                        </span>
                        <Icon
                            className={cx(classes.chevron, isOpen && classes.chevronOpen)}
                            icon={getIconUrlByName("ExpandMore")}
                            size="extra small"
                        />
                    </span>
                </div>
                <button
                    type="button"
                    className={classes.editButton}
                    onClick={onEditProfile}
                    aria-label={t("profile settings aria label")}
                >
                    <Icon icon={getIconUrlByName("Settings")} size="extra small" />
                </button>
            </div>

            {isOpen && (
                <div
                    className={classes.dropdown}
                    role="listbox"
                    aria-label={t("s3 profiles aria label")}
                    onKeyDown={event => {
                        if (event.key !== "Escape") {
                            return;
                        }
                        event.preventDefault();
                        setIsOpen(false);
                    }}
                >
                    <div className={classes.list} ref={listRef}>
                        {availableProfileNames.map((profileName, index) => {
                            const isSelected = profileName === selectedProfile.name;

                            return (
                                <button
                                    type="button"
                                    key={profileName}
                                    data-index={index}
                                    className={cx(
                                        classes.profileRow,
                                        isSelected && classes.profileRowSelected
                                    )}
                                    onClick={() => handleSelectProfile(profileName)}
                                    role="option"
                                    aria-selected={isSelected}
                                >
                                    <span
                                        className={classes.profileName}
                                        title={profileName}
                                    >
                                        {profileName}
                                    </span>
                                    {isSelected && (
                                        <span className={classes.iconSlot}>
                                            <Icon
                                                className={classes.checkIcon}
                                                icon={getIconUrlByName("Check")}
                                                size="extra small"
                                            />
                                        </span>
                                    )}
                                </button>
                            );
                        })}
                    </div>
                    {onCreateNewProfile !== undefined && (
                        <>
                            <div className={classes.divider} />
                            <button
                                type="button"
                                className={classes.createRow}
                                onClick={() => {
                                    setIsOpen(false);
                                    onCreateNewProfile();
                                }}
                            >
                                <Icon
                                    className={classes.createIcon}
                                    icon={getIconUrlByName("Add")}
                                    size="small"
                                />
                                <span className={classes.createLabel}>
                                    {t("new s3 profile")}
                                </span>
                            </button>
                        </>
                    )}
                </div>
            )}
        </div>
    );
}

const useStyles = tss.withName({ S3ProfileSelect }).create(({ theme }) => {
    const labelStyle = theme.legacy.typography.variants["label 1"].style;

    return {
        root: {
            width: "fit-content",
            position: "relative",
            maxWidth: 350,
            flex: "0 1 auto"
        },
        triggerRow: {
            display: "flex",
            alignItems: "center",
            gap: theme.legacy.spacing(1),
            padding: theme.legacy.spacing(1.5),
            minHeight: 56,
            borderRadius: 16,
            backgroundColor: theme.legacy.colors.useCases.surfaces.surface1,
            transition: "background-color 120ms ease, box-shadow 120ms ease",
            boxSizing: "border-box",
            width: "100%"
        },
        triggerRowHover: {
            boxShadow: theme.shadows[4]
        },
        triggerRowOpen: {
            boxShadow: theme.shadows[4]
        },
        trigger: {
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-start",
            minWidth: 0,
            cursor: "pointer",
            border: "none",
            background: "transparent",
            padding: theme.legacy.spacing(1.5),
            textAlign: "left",
            color: theme.legacy.colors.useCases.typography.textPrimary,
            "&:focus": {
                outline: "none"
            }
        },
        triggerMain: {
            display: "flex",
            alignItems: "center",
            gap: theme.legacy.spacing(1),
            minWidth: 0
        },
        triggerLabel: {
            ...labelStyle,
            fontWeight: 500,
            color: theme.legacy.colors.useCases.typography.textPrimary,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            minWidth: 0,
            maxWidth: "100%"
        },
        chevron: {
            color: theme.legacy.colors.useCases.typography.textPrimary,
            transition: "transform 120ms ease",
            flexShrink: 0
        },
        chevronOpen: {
            transform: "rotate(180deg)"
        },
        editButton: {
            border: "none",
            backgroundColor: theme.legacy.colors.useCases.surfaces.surface2,
            color: theme.legacy.colors.useCases.typography.textPrimary,
            width: 40,
            height: 40,
            borderRadius: 12,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            flexShrink: 0,
            transition: "background-color 120ms ease, opacity 120ms ease",
            "&:hover": {
                backgroundColor: theme.legacy.colors.useCases.surfaces.surface3
            }
        },
        dropdown: {
            position: "absolute",
            top: `calc(100% + ${theme.legacy.spacing(1.5)}px)`,
            left: 0,
            width: "100%",
            minWidth: 300,
            zIndex: theme.muiTheme.zIndex.modal,
            display: "flex",
            flexDirection: "column",
            gap: theme.legacy.spacing(1.5),
            padding: theme.legacy.spacing(1.5),
            borderRadius: 12,
            backgroundColor: theme.legacy.colors.useCases.surfaces.surface1,
            boxShadow: theme.shadows[3],
            boxSizing: "border-box"
        },
        divider: {
            width: "100%",
            height: 1,
            backgroundColor: theme.legacy.colors.useCases.surfaces.surface2
        },
        list: {
            display: "flex",
            flexDirection: "column",
            gap: theme.legacy.spacing(0.5)
        },
        profileRow: {
            border: "none",
            width: "100%",
            textAlign: "left",
            padding: theme.legacy.spacing(1),
            paddingLeft: theme.legacy.spacing(4),
            borderRadius: 10,
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-start",
            gap: theme.legacy.spacing(1.5),
            cursor: "pointer",
            minHeight: 44,
            backgroundColor: theme.legacy.colors.useCases.surfaces.surface1,
            color: theme.legacy.colors.useCases.typography.textPrimary,
            transition: "background-color 120ms ease",
            minWidth: 0,
            overflow: "hidden",
            "&:hover": {
                backgroundColor: theme.legacy.colors.useCases.surfaces.surface2
            }
        },
        profileRowSelected: {
            backgroundColor: theme.legacy.colors.palette.focus.mainAlpha10,
            "&:hover": {
                backgroundColor: theme.legacy.colors.palette.focus.mainAlpha20
            }
        },
        profileName: {
            ...labelStyle,
            color: theme.legacy.colors.useCases.typography.textPrimary,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            minWidth: 0,
            flex: 1
        },
        iconSlot: {
            width: 28,
            height: 28,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0
        },
        checkIcon: {
            color: theme.legacy.colors.useCases.typography.textPrimary
        },
        createRow: {
            border: "none",
            width: "100%",
            textAlign: "left",
            padding: theme.legacy.spacing(1),
            paddingLeft: theme.legacy.spacing(3),
            borderRadius: 10,
            display: "flex",
            alignItems: "center",
            gap: theme.legacy.spacing(1),
            cursor: "pointer",
            minHeight: 44,
            backgroundColor: theme.legacy.colors.useCases.surfaces.surface1,
            color: theme.legacy.colors.useCases.typography.textPrimary,
            transition: "background-color 120ms ease",
            minWidth: 0,
            overflow: "hidden",
            "&:hover": {
                backgroundColor: theme.legacy.colors.useCases.surfaces.surface2
            }
        },
        createLabel: {
            ...labelStyle,
            color: theme.legacy.colors.useCases.typography.textPrimary,
            minWidth: 0,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis"
        },
        createIcon: {
            color: theme.legacy.colors.useCases.typography.textPrimary
        }
    };
});

const { i18n } = declareComponentKeys<
    | "select s3 profile aria label"
    | "profile settings aria label"
    | "s3 profiles aria label"
    | "new s3 profile"
>()({ S3ProfileSelect });
export type I18n = typeof i18n;
