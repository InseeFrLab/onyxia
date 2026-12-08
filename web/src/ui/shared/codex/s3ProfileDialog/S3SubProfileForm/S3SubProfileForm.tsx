import { useEffect, useState } from "react";
import Input from "@mui/material/Input";
import Autocomplete from "@mui/material/Autocomplete";
import Dialog from "@mui/material/Dialog";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import CircularProgress from "@mui/material/CircularProgress";
import { Button } from "onyxia-ui/Button";
import { IconButton } from "onyxia-ui/IconButton";
import { Icon } from "onyxia-ui/Icon";
import { Text } from "onyxia-ui/Text";
import { getIconUrlByName } from "lazy-icons";
import {
    declareComponentKeys,
    useResolveLocalizedString,
    useTranslation,
    type LocalizedString
} from "ui/i18n";
import { tss } from "tss";

export type Access = "read" | "read-write";

export type ParentAccess = "checking" | "accessible" | "not accessible";

export type ProfileNameError = "is required" | "profile name already used";

export type PolicyError =
    | "no permission"
    | "invalid json"
    | "missing statement"
    | "policy too long";

export type NewGrantError = "invalid location" | "location already added";

export type ListSubFoldersResult =
    | { isSuccess: true; s3UriStrs: string[] }
    | { isSuccess: false };

export type Props = {
    className?: string;

    mode: "create" | "edit";

    parentProfileName: string;

    profileName: {
        value: string;
        onChange: (newValue: string) => void;
        errorMessage: ProfileNameError | undefined;
    };

    grants: {
        s3UriStr: string;
        displayName: LocalizedString | undefined;
        access: Access;
        parentAccess: ParentAccess;
    }[];
    onGrantAccessChange: (params: { grantIndex: number; access: Access }) => void;
    onRemoveGrant: (params: { grantIndex: number }) => void;

    canReadEverything: {
        value: boolean;
        onChange: (newValue: boolean) => void;
    };

    newGrant: {
        onChange: (newValue: string) => void;
        errorMessage: NewGrantError | undefined;
        isAddable: boolean;
        /** s3UriStr undefined: add the location being typed */
        onAdd: (params: { s3UriStr: string | undefined }) => void;
    };

    /** Bookmarks of the parent profile, also used as roots of the folder picker */
    suggestions: {
        s3UriStr: string;
        displayName: LocalizedString | undefined;
    }[];

    onListSubFolders: (params: { s3UriStr: string }) => Promise<ListSubFoldersResult>;

    policy: {
        isCustom: boolean;
        json: string;
        length: number;
        maxLength: number;
        errorMessage: PolicyError | undefined;
        /** undefined: go back to the policy generated from the simple mode */
        onCustomJsonChange: (newValue: string | undefined) => void;
    };

    onSubmit: (() => void) | undefined;

    onCancel: () => void;
};

type LocationOption = {
    s3UriStr: string;
    displayName: LocalizedString | undefined;
    /** The location being typed, not one of the suggestions */
    isTyped: boolean;
};

export function S3SubProfileForm(props: Props) {
    const {
        className,
        mode,
        parentProfileName,
        profileName,
        grants,
        onGrantAccessChange,
        onRemoveGrant,
        canReadEverything,
        newGrant,
        suggestions,
        onListSubFolders,
        policy,
        onSubmit,
        onCancel
    } = props;

    const { t } = useTranslation({ S3SubProfileForm });
    const { classes, cx } = useStyles();
    const { resolveLocalizedString } = useResolveLocalizedString();

    // NOTE: The text fields are not controlled by the core state: useCoreState
    // publishes updates on the next animation frame, which would make React
    // move the caret to the end while typing.
    const [newGrantInput, setNewGrantInput] = useState("");

    const [tab, setTab] = useState<"simple" | "json">(
        policy.isCustom ? "json" : "simple"
    );
    const [hasProfileNameLostFocus, setHasProfileNameLostFocus] = useState(false);
    const [hasSubmittedInvalidForm, setHasSubmittedInvalidForm] = useState(false);
    const [isPickerOpen, setIsPickerOpen] = useState(false);
    const [isConfirmingSave, setIsConfirmingSave] = useState(false);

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

    const simpleModePolicyError = (() => {
        switch (policy.errorMessage) {
            case undefined:
            case "invalid json":
            case "missing statement":
                return undefined;
            case "no permission":
                return hasSubmittedInvalidForm ? t("no permission") : undefined;
            case "policy too long":
                return t("policy too long");
        }
    })();

    const getLocationLabel = (location: {
        s3UriStr: string;
        displayName: LocalizedString | undefined;
    }) =>
        location.displayName === undefined
            ? location.s3UriStr
            : resolveLocalizedString(location.displayName);

    const locationOptions = (() => {
        const query = newGrantInput.trim().toLowerCase();

        const options: LocationOption[] = suggestions
            .filter(
                suggestion =>
                    query === "" ||
                    suggestion.s3UriStr.toLowerCase().includes(query) ||
                    getLocationLabel(suggestion).toLowerCase().includes(query)
            )
            .map(suggestion => ({ ...suggestion, isTyped: false }));

        if (
            newGrant.isAddable &&
            !options.some(option => option.s3UriStr.toLowerCase() === query)
        ) {
            options.unshift({
                s3UriStr: newGrantInput.trim(),
                displayName: undefined,
                isTyped: true
            });
        }

        return options;
    })();

    return (
        <form
            className={cx(classes.root, className)}
            onSubmit={event => {
                event.preventDefault();

                if (onSubmit === undefined) {
                    setHasSubmittedInvalidForm(true);
                    return;
                }

                if (mode === "edit") {
                    setIsConfirmingSave(true);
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
                            className={classes.input}
                            defaultValue={profileName.value}
                            placeholder={t("profile name label")}
                            onChange={event => profileName.onChange(event.target.value)}
                            onBlur={() => setHasProfileNameLostFocus(true)}
                            error={profileNameError !== undefined}
                            disabled={mode === "edit"}
                            fullWidth={true}
                            disableUnderline={true}
                            autoComplete="off"
                            inputProps={{ "aria-label": t("profile name label") }}
                            endAdornment={
                                mode === "edit" ? (
                                    <Icon
                                        icon={getIconUrlByName("Lock")}
                                        size="small"
                                        className={classes.secondary}
                                    />
                                ) : undefined
                            }
                        />
                        {mode === "edit" && (
                            <Text typo="caption" className={classes.secondary}>
                                {t("profile name locked")}
                            </Text>
                        )}
                        {profileNameError !== undefined && (
                            <Text typo="body 2" className={classes.error}>
                                {profileNameError}
                            </Text>
                        )}
                    </div>
                </section>

                <section className={classes.section}>
                    <div className={classes.headingRow}>
                        <div className={classes.heading}>
                            <Text typo="object heading">{t("permissions title")}</Text>
                            <Text typo="body 2" className={classes.secondary}>
                                {t("permissions subtitle")}
                            </Text>
                        </div>
                        <div className={classes.segmented} role="tablist">
                            {(["simple", "json"] as const).map(tab_i => (
                                <button
                                    key={tab_i}
                                    type="button"
                                    role="tab"
                                    aria-selected={tab === tab_i}
                                    className={cx(
                                        classes.segment,
                                        tab === tab_i && classes.segmentSelected
                                    )}
                                    onClick={() => setTab(tab_i)}
                                >
                                    {tab_i === "simple"
                                        ? t("simple mode")
                                        : t("advanced mode")}
                                </button>
                            ))}
                        </div>
                    </div>

                    {tab === "simple" && policy.isCustom && (
                        <div className={classes.banner}>
                            <Icon icon={getIconUrlByName("Code")} size="small" />
                            <Text typo="body 2" className={classes.grow}>
                                {t("custom policy notice")}
                            </Text>
                            <Button
                                variant="ternary"
                                onClick={() => policy.onCustomJsonChange(undefined)}
                            >
                                {t("reset to simple mode")}
                            </Button>
                        </div>
                    )}

                    {tab === "simple" && !policy.isCustom && (
                        <>
                            <FormControlLabel
                                className={classes.readEverything}
                                control={
                                    <Checkbox
                                        size="small"
                                        checked={canReadEverything.value}
                                        onChange={event =>
                                            canReadEverything.onChange(
                                                event.target.checked
                                            )
                                        }
                                    />
                                }
                                label={
                                    <Text typo="body 1">
                                        {t("read everything title")}
                                    </Text>
                                }
                            />

                            {grants.length !== 0 && (
                                <ul className={classes.list}>
                                    {grants.map((grant, grantIndex) => (
                                        <li key={grant.s3UriStr} className={classes.item}>
                                            <Icon
                                                icon={getIconUrlByName("Folder")}
                                                className={classes.secondary}
                                            />
                                            <div className={classes.itemText}>
                                                <Text
                                                    typo="label 1"
                                                    className={classes.ellipsis}
                                                >
                                                    {getLocationLabel(grant)}
                                                </Text>
                                                {grant.displayName !== undefined && (
                                                    <Text
                                                        typo="body 2"
                                                        className={cx(
                                                            classes.secondary,
                                                            classes.ellipsis
                                                        )}
                                                    >
                                                        {grant.s3UriStr}
                                                    </Text>
                                                )}
                                                {grant.parentAccess ===
                                                    "not accessible" && (
                                                    <Text
                                                        typo="caption"
                                                        className={classes.warning}
                                                    >
                                                        {t("parent access denied", {
                                                            parentProfileName
                                                        })}
                                                    </Text>
                                                )}
                                            </div>
                                            <div
                                                className={classes.segmented}
                                                role="radiogroup"
                                                aria-label={t("access aria label", {
                                                    location: grant.s3UriStr
                                                })}
                                            >
                                                {(["read", "read-write"] as const).map(
                                                    access => (
                                                        <button
                                                            key={access}
                                                            type="button"
                                                            role="radio"
                                                            aria-checked={
                                                                grant.access === access
                                                            }
                                                            className={cx(
                                                                classes.segment,
                                                                grant.access === access &&
                                                                    classes.segmentSelected
                                                            )}
                                                            onClick={() =>
                                                                onGrantAccessChange({
                                                                    grantIndex,
                                                                    access
                                                                })
                                                            }
                                                        >
                                                            {t(access)}
                                                        </button>
                                                    )
                                                )}
                                            </div>
                                            <IconButton
                                                icon={getIconUrlByName("Delete")}
                                                size="small"
                                                aria-label={t(
                                                    "remove location aria label",
                                                    { location: grant.s3UriStr }
                                                )}
                                                onClick={() =>
                                                    onRemoveGrant({ grantIndex })
                                                }
                                            />
                                        </li>
                                    ))}
                                </ul>
                            )}

                            <Autocomplete<LocationOption, false, false, true>
                                freeSolo={true}
                                options={locationOptions}
                                filterOptions={options => options}
                                getOptionLabel={option =>
                                    typeof option === "string" ? option : option.s3UriStr
                                }
                                renderOption={(liProps, option) => (
                                    <li
                                        {...liProps}
                                        key={`${option.isTyped}${option.s3UriStr}`}
                                    >
                                        <div className={classes.option}>
                                            <Icon
                                                icon={getIconUrlByName(
                                                    option.isTyped ? "Add" : "Folder"
                                                )}
                                                size="small"
                                                className={classes.secondary}
                                            />
                                            <div className={classes.itemText}>
                                                <Text typo="label 1">
                                                    {option.isTyped
                                                        ? t("add location", {
                                                              location: option.s3UriStr
                                                          })
                                                        : getLocationLabel(option)}
                                                </Text>
                                                {option.displayName !== undefined && (
                                                    <Text
                                                        typo="body 2"
                                                        className={classes.secondary}
                                                    >
                                                        {option.s3UriStr}
                                                    </Text>
                                                )}
                                            </div>
                                        </div>
                                    </li>
                                )}
                                value={null}
                                inputValue={newGrantInput}
                                onInputChange={(_event, value, reason) => {
                                    if (reason === "reset") {
                                        return;
                                    }
                                    setNewGrantInput(value);
                                    newGrant.onChange(value);
                                }}
                                onChange={(_event, value) => {
                                    if (value === null) {
                                        return;
                                    }
                                    const isTyped =
                                        typeof value === "string" || value.isTyped;

                                    if (isTyped && !newGrant.isAddable) {
                                        return;
                                    }

                                    newGrant.onAdd({
                                        s3UriStr: isTyped ? undefined : value.s3UriStr
                                    });
                                    setNewGrantInput("");
                                }}
                                renderInput={params => (
                                    <div ref={params.InputProps.ref}>
                                        <Input
                                            inputProps={{
                                                ...params.inputProps,
                                                "aria-label": t(
                                                    "new location placeholder"
                                                )
                                            }}
                                            className={classes.input}
                                            placeholder={t("new location placeholder")}
                                            error={newGrant.errorMessage !== undefined}
                                            disableUnderline={true}
                                            fullWidth={true}
                                            autoComplete="off"
                                            onKeyDown={event => {
                                                // NOTE: Enter adds the location (handled by the
                                                // Autocomplete), it must not submit the form.
                                                if (event.key === "Enter") {
                                                    event.preventDefault();
                                                }
                                            }}
                                            endAdornment={
                                                <IconButton
                                                    icon={getIconUrlByName("FolderOpen")}
                                                    size="small"
                                                    aria-label={t("browse")}
                                                    disabled={suggestions.length === 0}
                                                    onClick={() => setIsPickerOpen(true)}
                                                />
                                            }
                                        />
                                    </div>
                                )}
                            />
                            {newGrant.errorMessage !== undefined && (
                                <Text typo="caption" className={classes.error}>
                                    {t(newGrant.errorMessage)}
                                </Text>
                            )}
                            {simpleModePolicyError !== undefined && (
                                <Text typo="body 2" className={classes.error}>
                                    {simpleModePolicyError}
                                </Text>
                            )}
                        </>
                    )}

                    {tab === "json" && (
                        <>
                            <Text typo="body 2" className={classes.secondary}>
                                {t("policy editor description")}
                                {!policy.isCustom &&
                                    ` ${t("policy editor generated notice")}`}
                            </Text>
                            <textarea
                                className={cx(
                                    classes.code,
                                    policy.errorMessage !== undefined &&
                                        policy.errorMessage !== "no permission" &&
                                        classes.codeError
                                )}
                                aria-label={t("policy json label")}
                                spellCheck={false}
                                // NOTE: Remounted on each tab switch, so it always
                                // starts from the current policy.
                                defaultValue={policy.json}
                                onChange={event =>
                                    policy.onCustomJsonChange(event.target.value)
                                }
                            />
                            <div className={classes.jsonFooter}>
                                <Text
                                    typo="caption"
                                    className={
                                        policy.errorMessage === undefined
                                            ? classes.secondary
                                            : classes.error
                                    }
                                >
                                    {policy.errorMessage === undefined
                                        ? t("valid policy")
                                        : t(policy.errorMessage)}
                                </Text>
                                <Text
                                    typo="caption"
                                    className={
                                        policy.length > policy.maxLength
                                            ? classes.error
                                            : classes.secondary
                                    }
                                >
                                    {t("policy length", {
                                        length: policy.length,
                                        maxLength: policy.maxLength
                                    })}
                                </Text>
                            </div>
                        </>
                    )}
                </section>
            </div>

            {isConfirmingSave && onSubmit !== undefined ? (
                <div className={classes.confirm} role="alert">
                    <Icon icon={getIconUrlByName("Warning")} size="small" />
                    <Text typo="body 2" className={classes.grow}>
                        {t("edit warning", { profileName: profileName.value })}
                    </Text>
                    <Button
                        variant="secondary"
                        onClick={() => setIsConfirmingSave(false)}
                    >
                        {t("back")}
                    </Button>
                    <Button variant="primary" onClick={onSubmit}>
                        {t("save anyway")}
                    </Button>
                </div>
            ) : (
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
                        {mode === "create" ? t("create sub profile") : t("save changes")}
                    </Button>
                </div>
            )}

            {isPickerOpen && (
                <FolderPicker
                    parentProfileName={parentProfileName}
                    roots={suggestions}
                    onListSubFolders={onListSubFolders}
                    onClose={() => setIsPickerOpen(false)}
                    onPick={s3UriStr => {
                        newGrant.onAdd({ s3UriStr });
                        setIsPickerOpen(false);
                    }}
                />
            )}
        </form>
    );
}

function FolderPicker(props: {
    parentProfileName: string;
    roots: { s3UriStr: string; displayName: LocalizedString | undefined }[];
    onListSubFolders: Props["onListSubFolders"];
    onClose: () => void;
    onPick: (s3UriStr: string) => void;
}) {
    const { parentProfileName, roots, onListSubFolders, onClose, onPick } = props;

    const { t } = useTranslation({ S3SubProfileForm });
    const { classes, cx } = useStyles();
    const { resolveLocalizedString } = useResolveLocalizedString();

    /** Path from a root (bookmark) to the current folder */
    const [path, setPath] = useState<string[]>([]);
    const [listing, setListing] = useState<
        | { state: "loading" }
        | { state: "loaded"; s3UriStrs: string[] }
        | { state: "error" }
        | undefined
    >(undefined);

    const current = path.at(-1);

    useEffect(() => {
        if (current === undefined) {
            setListing(undefined);
            return;
        }

        let isActive = true;

        setListing({ state: "loading" });

        onListSubFolders({ s3UriStr: current }).then(result => {
            if (!isActive) {
                return;
            }

            setListing(
                result.isSuccess
                    ? { state: "loaded", s3UriStrs: result.s3UriStrs }
                    : { state: "error" }
            );
        });

        return () => {
            isActive = false;
        };
    }, [current]);

    const items: { s3UriStr: string; label: string }[] =
        current === undefined
            ? roots.map(root => ({
                  s3UriStr: root.s3UriStr,
                  label:
                      root.displayName === undefined
                          ? root.s3UriStr
                          : resolveLocalizedString(root.displayName)
              }))
            : listing?.state === "loaded"
              ? listing.s3UriStrs.map(s3UriStr => ({
                    s3UriStr,
                    label: s3UriStr.slice(current.length)
                }))
              : [];

    return (
        <Dialog open={true} onClose={onClose} maxWidth="sm" fullWidth={true}>
            <div className={classes.picker}>
                <div className={classes.heading}>
                    <Text typo="object heading">{t("picker title")}</Text>
                    <Text typo="body 2" className={classes.secondary}>
                        {t("picker subtitle", { parentProfileName })}
                    </Text>
                </div>

                <div className={classes.crumbs}>
                    <button
                        type="button"
                        className={classes.crumb}
                        onClick={() => setPath([])}
                    >
                        {t("picker root")}
                    </button>
                    {path.map((s3UriStr, i) => (
                        <span key={s3UriStr}>
                            {" / "}
                            <button
                                type="button"
                                className={classes.crumb}
                                onClick={() => setPath(path.slice(0, i + 1))}
                            >
                                {i === 0 ? s3UriStr : s3UriStr.slice(path[i - 1].length)}
                            </button>
                        </span>
                    ))}
                </div>

                <ul className={cx(classes.list, classes.pickerList)}>
                    {listing?.state === "loading" && <CircularProgress size={20} />}
                    {listing?.state === "error" && (
                        <Text typo="body 2" className={classes.error}>
                            {t("picker error")}
                        </Text>
                    )}
                    {listing?.state === "loaded" && items.length === 0 && (
                        <Text typo="body 2" className={classes.secondary}>
                            {t("picker no sub folder")}
                        </Text>
                    )}
                    {items.map(item => (
                        <li key={item.s3UriStr}>
                            <button
                                type="button"
                                className={cx(classes.item, classes.pickerItem)}
                                onClick={() => setPath([...path, item.s3UriStr])}
                            >
                                <Icon
                                    icon={getIconUrlByName("Folder")}
                                    className={classes.secondary}
                                />
                                <Text
                                    typo="label 1"
                                    className={cx(classes.itemText, classes.ellipsis)}
                                >
                                    {item.label}
                                </Text>
                                <Icon
                                    icon={getIconUrlByName("ChevronRight")}
                                    size="small"
                                />
                            </button>
                        </li>
                    ))}
                </ul>

                <div className={classes.actions}>
                    <Button variant="secondary" onClick={onClose}>
                        {t("cancel")}
                    </Button>
                    <Button
                        variant="primary"
                        disabled={current === undefined}
                        onClick={() => {
                            if (current === undefined) {
                                return;
                            }
                            onPick(current);
                        }}
                    >
                        {t("picker select")}
                    </Button>
                </div>
            </div>
        </Dialog>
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
        gap: theme.spacing(2),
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
    error: {
        color: theme.colors.useCases.alertSeverity.error.main
    },
    warning: {
        color: theme.colors.useCases.alertSeverity.warning.main
    },
    grow: {
        flex: 1,
        minWidth: 0
    },
    field: {
        display: "flex",
        flexDirection: "column",
        gap: theme.spacing(1)
    },
    input: {
        color: theme.colors.useCases.typography.textPrimary,
        minHeight: 48,
        borderRadius: 12,
        border: "2px solid transparent",
        backgroundColor: theme.colors.useCases.surfaces.background,
        paddingRight: theme.spacing(1.5),
        "&:hover": {
            backgroundColor: theme.colors.useCases.surfaces.surface2
        },
        "&.Mui-focused": {
            borderColor: theme.colors.useCases.typography.textFocus
        },
        "&.Mui-error": {
            borderColor: theme.colors.useCases.alertSeverity.error.main
        },
        // NOTE: "&&&" to win over the padding Autocomplete sets on its input.
        "&&& .MuiInputBase-input": {
            ...theme.typography.variants["body 1"].style,
            padding: `${theme.spacing(1.5)}px ${theme.spacing(2)}px`,
            "&::placeholder": {
                color: theme.colors.useCases.typography.textSecondary,
                opacity: 1
            }
        }
    },
    readEverything: {
        marginLeft: -9,
        marginRight: 0
    },
    headingRow: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        gap: theme.spacing(2)
    },
    banner: {
        display: "flex",
        alignItems: "center",
        gap: theme.spacing(1.5),
        padding: theme.spacing(2),
        borderRadius: 8,
        backgroundColor: theme.colors.useCases.surfaces.background
    },
    option: {
        display: "flex",
        alignItems: "center",
        gap: theme.spacing(1.5),
        minWidth: 0
    },
    list: {
        listStyle: "none",
        margin: 0,
        padding: 0,
        display: "flex",
        flexDirection: "column",
        gap: theme.spacing(1)
    },
    item: {
        display: "flex",
        alignItems: "center",
        gap: theme.spacing(1.5),
        padding: `${theme.spacing(1.5)}px ${theme.spacing(2)}px`,
        borderRadius: 8,
        backgroundColor: theme.colors.useCases.surfaces.background
    },
    itemText: {
        flex: 1,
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
        whiteSpace: "nowrap",
        "&:hover": {
            color: theme.colors.useCases.typography.textPrimary
        }
    },
    segmentSelected: {
        color: theme.colors.useCases.typography.textPrimary,
        backgroundColor: theme.colors.useCases.surfaces.surface1,
        boxShadow: theme.shadows[1]
    },
    code: {
        fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
        fontSize: 13,
        lineHeight: 1.5,
        minHeight: 280,
        resize: "vertical",
        padding: theme.spacing(2),
        borderRadius: 8,
        border: "2px solid transparent",
        outline: "none",
        color: theme.colors.useCases.typography.textPrimary,
        backgroundColor: theme.colors.useCases.surfaces.background,
        "&:focus": {
            borderColor: theme.colors.useCases.typography.textFocus
        }
    },
    codeError: {
        borderColor: theme.colors.useCases.alertSeverity.error.main,
        "&:focus": {
            borderColor: theme.colors.useCases.alertSeverity.error.main
        }
    },
    jsonFooter: {
        display: "flex",
        justifyContent: "space-between",
        gap: theme.spacing(2)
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
    },
    confirm: {
        flex: "none",
        display: "flex",
        alignItems: "center",
        gap: theme.spacing(1.5),
        padding: theme.spacing(2),
        marginTop: theme.spacing(2),
        borderRadius: 8,
        color: theme.colors.useCases.alertSeverity.warning.main,
        backgroundColor: theme.colors.useCases.alertSeverity.warning.background
    },
    picker: {
        display: "flex",
        flexDirection: "column",
        gap: theme.spacing(2),
        padding: theme.spacing(4),
        color: theme.colors.useCases.typography.textPrimary,
        backgroundColor: theme.colors.useCases.surfaces.surface1
    },
    pickerList: {
        maxHeight: 360,
        overflowY: "auto"
    },
    pickerItem: {
        width: "100%",
        border: "none",
        cursor: "pointer",
        textAlign: "left",
        color: "inherit",
        "&:hover": {
            backgroundColor: theme.colors.useCases.surfaces.surface2
        }
    },
    crumbs: {
        ...theme.typography.variants["body 2"].style,
        overflowWrap: "anywhere"
    },
    crumb: {
        all: "unset",
        cursor: "pointer",
        color: theme.colors.useCases.typography.textFocus,
        "&:hover": {
            textDecoration: "underline"
        }
    }
}));

const { i18n } = declareComponentKeys<
    | ProfileNameError
    | PolicyError
    | NewGrantError
    | Access
    | "profile title"
    | { K: "profile subtitle"; P: { parentProfileName: string }; R: string }
    | "profile name label"
    | "profile name locked"
    | "permissions title"
    | "permissions subtitle"
    | "reset to simple mode"
    | "simple mode"
    | "advanced mode"
    | "custom policy notice"
    | "policy json label"
    | { K: "add location"; P: { location: string }; R: string }
    | "read everything title"
    | { K: "parent access denied"; P: { parentProfileName: string }; R: string }
    | { K: "access aria label"; P: { location: string }; R: string }
    | { K: "remove location aria label"; P: { location: string }; R: string }
    | "new location placeholder"
    | "browse"
    | "policy editor description"
    | "policy editor generated notice"
    | "valid policy"
    | { K: "policy length"; P: { length: number; maxLength: number }; R: string }
    | { K: "edit warning"; P: { profileName: string }; R: string }
    | "back"
    | "save anyway"
    | "cancel"
    | "create sub profile"
    | "save changes"
    | "picker title"
    | { K: "picker subtitle"; P: { parentProfileName: string }; R: string }
    | "picker root"
    | "picker no sub folder"
    | "picker error"
    | "picker select"
>()({
    S3SubProfileForm
});
export type I18n = typeof i18n;
