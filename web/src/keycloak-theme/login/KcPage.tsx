import { lazy } from "react";
import type { ClassKey } from "keycloakify/login";
import { useThemedImageUrl } from "onyxia-ui/ThemedImage";
import type { KcContext } from "./KcContext";
import { useI18n } from "./i18n";
import { tss } from "tss";
import { env } from "env";

const DefaultTemplate = lazy(() => import("keycloakify/login/Template"));
const Template = lazy(() => import("./Template"));
const DefaultPage = lazy(() => import("keycloakify/login/DefaultPage"));
const UserProfileFormFields = lazy(() => import("./UserProfileFormFields"));
const DefaultUserProfileFormFields = lazy(
    () => import("keycloakify/login/UserProfileFormFields")
);
const Terms = lazy(() => import("./pages/Terms"));
const Register = lazy(() => import("./pages/Register"));
const Login = lazy(() => import("./pages/Login"));
const IdpReviewUserProfile = lazy(() => import("./pages/IdpReviewUserProfile"));

type Props = {
    kcContext: KcContext;
};

export default function KcApp(props: Props) {
    const { kcContext } = props;

    //kcContext.realm.internationalizationEnabled = false;

    const backgroundUrl = useThemedImageUrl(env.BACKGROUND_ASSET);

    const { classes: defaultPageClasses, cx } = useStyles({
        backgroundUrl
    });

    const { i18n } = useI18n({ kcContext });

    switch (kcContext.pageId) {
        case "login.ftl":
            return (
                <Login
                    kcContext={kcContext}
                    i18n={i18n}
                    Template={Template}
                    doUseDefaultCss={false}
                />
            );
        case "register.ftl":
            return (
                <Register
                    kcContext={kcContext}
                    i18n={i18n}
                    UserProfileFormFields={UserProfileFormFields}
                    doMakeUserConfirmPassword={doMakeUserConfirmPassword}
                    Template={Template}
                    doUseDefaultCss={false}
                />
            );
        case "terms.ftl":
            return (
                <Terms
                    kcContext={kcContext}
                    i18n={i18n}
                    Template={Template}
                    doUseDefaultCss={false}
                />
            );
        case "idp-review-user-profile.ftl":
            return (
                <IdpReviewUserProfile
                    kcContext={kcContext}
                    i18n={i18n}
                    UserProfileFormFields={UserProfileFormFields}
                    Template={Template}
                    doMakeUserConfirmPassword={doMakeUserConfirmPassword}
                    doUseDefaultCss={false}
                />
            );
        default:
            //setBrowserColorSchemeToLight();
            return (
                <DefaultPage
                    kcContext={kcContext}
                    i18n={i18n}
                    Template={DefaultTemplate}
                    doUseDefaultCss={true}
                    UserProfileFormFields={DefaultUserProfileFormFields}
                    doMakeUserConfirmPassword={doMakeUserConfirmPassword}
                    classes={{
                        ...defaultPageClasses,
                        kcFormCardClass: cx(defaultPageClasses.kcFormCardClass, "card-pf")
                    }}
                />
            );
    }
}

const doMakeUserConfirmPassword = false;

const useStyles = tss
    .withName({ KcApp })
    .withParams<{ backgroundUrl: string | undefined }>()
    .withNestedSelectors<"kcHeaderWrapperClass">()
    .create(
        ({ theme, backgroundUrl, classes }) =>
            ({
                kcHtmlClass: {
                    ":root": {
                        colorScheme: "light"
                    },
                    "*": {
                        color: `${theme.legacy.colors.getUseCases({ isDarkModeEnabled: false }).typography.textPrimary}`
                    },
                    "& .kcLabelClass": {
                        color: `${theme.legacy.colors.getUseCases({ isDarkModeEnabled: false }).typography.textPrimary} !important`
                    },
                    "& .kcFormOptionsWrapperClass": {
                        "& span": {
                            color: `${theme.legacy.colors.getUseCases({ isDarkModeEnabled: false }).typography.textPrimary} !important`
                        }
                    },
                    /*
                    "& .kcButtonClass:hover": {
                        "outline": `2px solid ${theme.legacy.colors.useCases.typography.textFocus}`,
                    },
                    */
                    background: `${theme.legacy.colors.useCases.surfaces.background}`,
                    "& a": {
                        color: `${theme.legacy.colors.useCases.typography.textFocus}`
                    },
                    "& label": {
                        fontSize: 14,
                        color: theme.legacy.colors.palette.light.greyVariant3,
                        fontWeight: "normal"
                    },
                    [`& .${classes.kcHeaderWrapperClass}`]: {
                        visibility: "hidden"
                    },
                    "& #kc-info-message > p:last-child": {
                        marginTop: theme.legacy.spacing(5)
                    }
                },
                kcBodyClass: {
                    "&&": {
                        ...(backgroundUrl === undefined
                            ? undefined
                            : {
                                  backgroundImage: `url(${backgroundUrl})`,
                                  backgroundSize: "auto 60%",
                                  backgroundPosition: "center",
                                  backgroundRepeat: "no-repeat"
                              })
                    }
                },
                kcLocaleWrapperClass: {
                    //visibility: "hidden"
                    display: "none"
                },
                kcFormHeaderClass: {
                    "&& h1": {
                        ...theme.legacy.typography.variants["page heading"].style,
                        color: theme.legacy.colors.palette.dark.main
                    }
                },
                kcFormCardClass: {
                    borderRadius: 10,
                    borderColor: theme.legacy.colors.useCases.typography.textFocus
                },
                kcButtonPrimaryClass: {
                    backgroundColor: "unset",
                    backgroundImage: "unset",
                    borderColor: `${theme.legacy.colors.useCases.typography.textFocus}`,
                    borderWidth: "2px",
                    borderRadius: `20px`,
                    borderStyle: "solid",
                    color: theme.legacy.colors.useCases.typography.textFocus,
                    textTransform: "uppercase",
                    "&:hover:not(:active)": {
                        backgroundColor:
                            theme.legacy.colors.useCases.typography.textFocus,
                        color: theme.legacy.colors.palette.light.greyVariant1
                    }
                },
                kcInputClass: {
                    borderRadius: "unset",
                    border: "unset",
                    boxShadow: "unset",
                    borderBottom: `1px solid ${theme.legacy.colors.useCases.typography.textTertiary}`,
                    "&:focus": {
                        borderColor: "unset",
                        borderBottom: `1px solid ${theme.legacy.colors.useCases.typography.textFocus}`,
                        outline: "none"
                    },
                    color: `${theme.legacy.colors.getUseCases({ isDarkModeEnabled: false }).typography.textPrimary} !important`
                },
                kcHeaderWrapperClass: {},
                kcAlertClass: {
                    marginBottom: theme.legacy.spacing(6)
                }
            }) as const satisfies { [key in ClassKey]?: unknown }
    );
