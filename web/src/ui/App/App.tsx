import { tss } from "tss";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { env, injectEnvsTransferableToKeycloakTheme } from "env";
import { triggerCoreBootstrap } from "core";
import { injectGlobalStatesInSearchParams } from "powerhooks/useGlobalState";
import { evtLang, useLang } from "ui/i18n";
import { PortraitModeUnsupported } from "ui/shared/PortraitModeUnsupported";
import { LeftBar } from "./LeftBar";
import { GlobalAlert } from "./GlobalAlert";
import { GlobalDialog } from "./GlobalDialog";
import { Main } from "./Main";
import { AutoLogoutCountdown } from "./AutoLogoutCountdown";
import { injectOnyxiaInstancePublicUrl } from "keycloak-theme/login/onyxiaInstancePublicUrl";
import { useDomRect } from "powerhooks/useDomRect";
import { evtIsScreenScalerOutOfBound } from "screen-scaler";
import { useRerenderOnStateChange } from "evt/hooks/useRerenderOnStateChange";
import { evtTheme } from "ui/theme";
import { Uploads } from "ui/pages/s3Explorer/Uploads";
import { FileOperations } from "ui/pages/s3Explorer/FileOperations";

triggerCoreBootstrap({
    onyxiaApiUrl: env.ONYXIA_API_URL,
    getCurrentLang: () => evtLang.state,
    transformBeforeRedirectForKeycloakTheme: ({ authorizationUrl }) => {
        authorizationUrl = injectOnyxiaInstancePublicUrl({
            authorizationUrl,
            onyxiaInstancePublicUrl: `${window.location.origin}${env.PUBLIC_URL}`
        });
        authorizationUrl = injectEnvsTransferableToKeycloakTheme(authorizationUrl);
        authorizationUrl = injectGlobalStatesInSearchParams(authorizationUrl);
        return authorizationUrl;
    },
    disablePersonalInfosInjectionInGroup: env.DISABLE_PERSONAL_INFOS_INJECTION_IN_GROUP,
    isCommandBarEnabledByDefault: !env.DISABLE_COMMAND_BAR,
    quotaWarningThresholdPercent: env.QUOTA_WARNING_THRESHOLD * 100,
    quotaCriticalThresholdPercent: env.QUOTA_CRITICAL_THRESHOLD * 100,
    isAuthGloballyRequired: env.AUTHENTICATION_GLOBALLY_REQUIRED,
    enableOidcDebugLogs: env.OIDC_DEBUG_LOGS,
    disableDisplayAllCatalog: env.DISABLE_DISPLAY_ALL_CATALOG,
    getIsDarkModeEnabled: () => evtTheme.state.isDarkModeEnabled,
    S3_envValue: env.S3,
    AI_envValue: env.AI,
    GIT_PROVIDERS_envValue: env.GIT_PROVIDERS,
    appUrl: `${window.location.origin}${env.PUBLIC_URL}/`,
    oidcSessionRestorationMethod: env.OIDC_SESSION_RESTORATION_METHOD
});

export function App() {
    useRerenderOnStateChange(evtIsScreenScalerOutOfBound);

    const {
        ref: globalAlertRef,
        domRect: { height: globalAlertHeight }
    } = useDomRect();
    const { classes } = useStyles({
        globalAlertHeight,
        isScreenScalerEnabled: evtIsScreenScalerOutOfBound.state !== undefined
    });

    const { lang } = useLang();

    if (evtIsScreenScalerOutOfBound.state === true) {
        return <PortraitModeUnsupported />;
    }

    return (
        <>
            <div key={lang} className={classes.root}>
                {env.GLOBAL_ALERT !== undefined && (
                    <GlobalAlert
                        ref={globalAlertRef}
                        className={classes.globalAlert}
                        severity={env.GLOBAL_ALERT.severity}
                        message={env.GLOBAL_ALERT.message}
                    />
                )}
                <GlobalDialog />
                <Header className={classes.header} />
                <section className={classes.betweenHeaderAndFooter}>
                    <LeftBar className={classes.leftBar} />
                    <Main className={classes.main} />
                </section>
                <Footer className={classes.footer} />
            </div>
            <div className={classes.transfers}>
                <Uploads />
                <FileOperations />
            </div>
            <AutoLogoutCountdown />
        </>
    );
}

const useStyles = tss
    .withName({ App })
    .withParams<{ globalAlertHeight: number; isScreenScalerEnabled: boolean }>()
    .create(({ theme, globalAlertHeight, isScreenScalerEnabled }) => {
        const footerHeight = 32;

        const rootRightLeftMargin = theme.spacing(4);

        return {
            transfers: {
                position: "fixed",
                bottom: theme.spacing(6),
                right: theme.spacing(4),
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-end",
                gap: theme.spacing(2),
                maxHeight: "calc(100vh - 160px)",
                overflowY: "auto",
                maxWidth: "calc(100vw - 32px)",
                zIndex: 1200
            },
            root: {
                height: isScreenScalerEnabled ? "100%" : "100vh",
                display: "flex",
                flexDirection: "column",
                margin: `0 ${rootRightLeftMargin}px`,
                position: "relative"
            },
            globalAlert: {
                position: "absolute",
                width: `calc(100% + 2*${rootRightLeftMargin}px)`,
                left: -rootRightLeftMargin
            },
            header: {
                marginTop:
                    globalAlertHeight === 0 ? 0 : globalAlertHeight + theme.spacing(2),
                paddingBottom: 0 //For the LeftBar shadow
            },
            betweenHeaderAndFooter: {
                flex: 1,
                overflow: "hidden",
                display: "flex",
                paddingTop: theme.spacing(2.3), //For the LeftBar shadow
                paddingBottom: footerHeight
            },
            footer: {
                height: footerHeight,
                position: "absolute",
                bottom: 0,
                width: "100%",
                background: "transparent"
            },
            leftBar: {
                height: "100%"
            },
            main: {
                height: "100%",
                flex: 1,
                //TODO: See if scroll delegation works if we put auto here instead of "hidden"
                paddingLeft: theme.spacing(4),
                overflow: "hidden"
            }
        };
    });
