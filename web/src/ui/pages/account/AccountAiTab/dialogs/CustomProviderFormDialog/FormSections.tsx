import { alpha } from "@mui/material/styles";
import { getIconUrlByName } from "lazy-icons";
import { Button } from "onyxia-ui/legacy-Button";
import { CircularProgress } from "onyxia-ui/legacy-CircularProgress";
import { Text } from "onyxia-ui/legacy-Text";
import type { ReactNode } from "react";
import { tss } from "tss";
import { useTranslation } from "ui/i18n";
import { ModelsSelection } from "../../shared/ModelsSelection";
import { providerTypeLogoUrl } from "core/usecases/aiProvidersManagements/decoupledLogic";
import { FormSelectField, FormTextField } from "../../shared/FormFields";
import { AiAlert } from "../../shared/AiAlert";
import type {
    CreateDialogView,
    ModelsField
} from "core/usecases/aiProviderFormUiController";
import type { AiConfig } from "core/ports/OnyxiaApi/AiConfig";

export function ProviderSection(props: {
    name: string;
    protocol: string;
    supportedProtocols: readonly AiConfig.SupportedAiProviderType[];
    onNameChange: (value: string) => void;
    onProtocolChange: (value: AiConfig.SupportedAiProviderType) => void;
    nameError?: string;
}) {
    const {
        name,
        protocol,
        supportedProtocols,
        onNameChange,
        onProtocolChange,
        nameError
    } = props;
    const { t } = useTranslation("CustomProviderFormDialog");

    const protocolOptions = (
        [
            { value: "deepseek", label: t("deepseek provider option") },
            { value: "openai", label: t("openai provider option") },
            {
                value: "openai-compatible",
                label: t("openai compatible provider option")
            },
            { value: "mistral", label: t("mistral provider option") },
            { value: "anthropic", label: t("anthropic provider option") }
        ] satisfies { value: AiConfig.SupportedAiProviderType; label: string }[]
    )
        .filter(({ value }) => supportedProtocols.includes(value))
        .map(option => ({ ...option, iconUrl: providerTypeLogoUrl[option.value] }));

    return (
        <FormSection title={t("custom provider section title")}>
            <FormSelectField
                label={t("custom provider type field")}
                value={protocol}
                onChange={value => {
                    const protocol = supportedProtocols.find(
                        protocol => protocol === value
                    );

                    if (protocol === undefined) {
                        return;
                    }

                    onProtocolChange(protocol);
                }}
                options={protocolOptions}
            />
            <FormTextField
                label={t("custom provider label field")}
                value={name}
                onChange={onNameChange}
                autoComplete="off"
                errorMessage={nameError}
            />
        </FormSection>
    );
}

export function CredentialsSection(props: {
    apiBase: string;
    apiKey: string;
    onFieldChange: (key: "apiBase" | "apiKey", value: string) => void;
    apiBaseError?: string;
    onApiBaseBlur?: () => void;
}) {
    const { apiBase, apiKey, onFieldChange, apiBaseError, onApiBaseBlur } = props;
    const { t } = useTranslation("CustomProviderFormDialog");

    return (
        <FormSection
            title={t("credentials section title")}
            subtitle={t("credentials section subtitle")}
        >
            <FormTextField
                label={t("custom provider api base field")}
                value={apiBase}
                onChange={value => onFieldChange("apiBase", value)}
                autoComplete="url"
                errorMessage={apiBaseError}
                onBlur={onApiBaseBlur}
            />
            <FormTextField
                label={t("custom provider api key field")}
                value={apiKey}
                onChange={value => onFieldChange("apiKey", value)}
                autoComplete="off"
                isSensitive={true}
            />
        </FormSection>
    );
}

export function VerificationSection(props: {
    connectionTest: CreateDialogView.Open["connectionTest"];
    models: ModelsField;
    onTest: () => void;
    onSelectedModelsChange: (models: string[]) => void;
}) {
    const { connectionTest, models, onTest, onSelectedModelsChange } = props;
    const { t } = useTranslation("CustomProviderFormDialog");
    const { classes, theme } = useStyles();

    return (
        <FormSection
            title={t("verification section title")}
            subtitle={t("verification section subtitle")}
            action={
                <Button
                    variant="ternary"
                    className={classes.testButton}
                    startIcon={getIconUrlByName("NetworkCheck")}
                    disabled={!connectionTest.canTest}
                    onClick={onTest}
                >
                    {t("provider test")}
                </Button>
            }
        >
            <ModelsSelection
                models={models.available}
                selectedModels={models.selected}
                disabled={models.isDisabled}
                onSelectedModelsChange={onSelectedModelsChange}
            />

            {connectionTest.state === "testing" && (
                <div className={classes.testingMessage} role="status">
                    <CircularProgress size={theme.legacy.spacing(3)} />
                    <Text typo="label 1">{t("provider testing")}</Text>
                </div>
            )}

            {connectionTest.state === "succeeded" && (
                <SuccessMessage>{t("provider test success")}</SuccessMessage>
            )}

            {connectionTest.state === "failed" && (
                <AiAlert
                    title={t("provider test error")}
                    message={t("provider test error details")}
                />
            )}
        </FormSection>
    );
}

function FormSection(props: {
    title: string;
    subtitle?: string;
    action?: ReactNode;
    children: ReactNode;
}) {
    const { title, subtitle, action, children } = props;
    const { classes, cx } = useStyles();

    return (
        <section
            className={cx(
                classes.section,
                action !== undefined && classes.sectionWithAction
            )}
        >
            <div className={classes.headingRow}>
                <SectionHeading title={title} subtitle={subtitle} />
                {action}
            </div>
            <div
                className={cx(
                    classes.fields,
                    action !== undefined && classes.sectionWithAction
                )}
            >
                {children}
            </div>
        </section>
    );
}

function SectionHeading(props: { title: string; subtitle: string | undefined }) {
    const { title, subtitle } = props;
    const { classes } = useStyles_SectionHeading();

    return (
        <div className={classes.root}>
            <Text typo="object heading">{title}</Text>
            {subtitle !== undefined && (
                <Text typo="body 1" color="secondary">
                    {subtitle}
                </Text>
            )}
        </div>
    );
}

function SuccessMessage(props: { children: ReactNode }) {
    const { children } = props;
    const { classes } = useStyles_SuccessMessage();

    return (
        <div className={classes.root} role="status">
            <span className={classes.dot} />
            <Text typo="label 1">{children}</Text>
        </div>
    );
}

const useStyles = tss
    .withName({ CustomProviderFormSections: FormSection })
    .create(({ theme }) => ({
        section: {
            display: "flex",
            flexDirection: "column",
            gap: theme.legacy.spacing(2.5),
            paddingBottom: theme.legacy.spacing(4),
            borderBottom: `1px solid ${theme.legacy.colors.useCases.surfaces.surface2}`,
            "&:last-child": {
                borderBottom: "none",
                paddingBottom: 0
            }
        },
        fields: {
            display: "flex",
            flexDirection: "column",
            gap: theme.legacy.spacing(3)
        },
        sectionWithAction: {
            gap: theme.legacy.spacing(4)
        },
        headingRow: {
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: theme.legacy.spacing(6)
        },
        testButton: {
            flex: "none",
            ...theme.legacy.typography.variants["label 2"].style,
            borderWidth: 0,
            padding: `${theme.legacy.spacing(1)}px ${theme.legacy.spacing(2.5)}px`,
            // Figma's `surface-action-secondary`: the inverse of the current surface
            backgroundColor: theme.legacy.colors.useCases.typography.textPrimary,
            color: theme.legacy.colors.useCases.surfaces.background,
            "&:hover": {
                backgroundColor: theme.legacy.colors.useCases.typography.textPrimary,
                color: theme.legacy.colors.useCases.surfaces.background
            },
            "& .MuiButton-startIcon": {
                marginLeft: 0,
                marginRight: theme.legacy.spacing(1)
            },
            "& .MuiButton-startIcon > *": {
                width: theme.legacy.spacing(3),
                height: theme.legacy.spacing(3)
            },
            "&.Mui-disabled": {
                backgroundColor: theme.legacy.colors.useCases.typography.textPrimary,
                color: theme.legacy.colors.useCases.surfaces.background,
                opacity: 0.3
            }
        },
        testingMessage: {
            display: "flex",
            alignItems: "center",
            gap: theme.legacy.spacing(2),
            padding: `${theme.legacy.spacing(2)}px ${theme.legacy.spacing(3)}px`
        }
    }));

const useStyles_SectionHeading = tss.withName({ SectionHeading }).create(({ theme }) => ({
    root: {
        minWidth: 0,
        flex: 1,
        display: "flex",
        flexDirection: "column",
        gap: theme.legacy.spacing(1)
    }
}));

const useStyles_SuccessMessage = tss.withName({ SuccessMessage }).create(({ theme }) => ({
    root: {
        display: "flex",
        alignItems: "center",
        gap: theme.legacy.spacing(2),
        padding: `${theme.legacy.spacing(2)}px ${theme.legacy.spacing(3)}px`,
        borderRadius: theme.legacy.spacing(2),
        boxSizing: "border-box",
        color: theme.legacy.colors.useCases.typography.textPrimary,
        backgroundColor: alpha(
            theme.legacy.colors.useCases.alertSeverity.success.main,
            0.2
        )
    },
    dot: {
        flex: "none",
        width: theme.legacy.spacing(3),
        height: theme.legacy.spacing(3),
        borderRadius: "50%",
        backgroundColor: theme.legacy.colors.useCases.alertSeverity.success.main
    }
}));
