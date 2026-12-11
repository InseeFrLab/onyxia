import type { Translations } from "../types";
import MuiLink from "@mui/material/Link";
import { Markdown } from "ui/shared/Markdown";
import { Icon } from "onyxia-ui/Icon";
import { getIconUrlByName } from "lazy-icons";
import { capitalize } from "tsafe/capitalize";
import { MaybeLink } from "ui/shared/MaybeLink";

export const translations: Translations<"de"> = {
    S3FileOperationDestinationDialog: {
        "copy title": undefined,
        "copy items": undefined,
        "move title": undefined,
        bookmarks: undefined,
        "storage locations": undefined,
        "choose storage location": undefined,
        "back to bookmarks": undefined,
        "no available bookmarks": undefined,
        "destination path": undefined,
        "edit path": undefined,
        go: undefined,
        "invalid path": undefined,
        "invalid destination": undefined,
        loading: undefined,
        retry: undefined,
        "parent folder": undefined,
        "empty directory": undefined,
        "folder name": undefined,
        "invalid folder name": undefined,
        create: undefined,
        "create folder": undefined,
        cancel: undefined,
        "move items": undefined
    },
    S3RenameDialog: {
        "rename folder": undefined,
        "rename file": undefined,
        "new name": undefined,
        "invalid name": undefined,
        cancel: undefined,
        rename: undefined
    },
    S3FileOperationConflictDialog: {
        "directory exists": undefined,
        "object exists": undefined,
        "merge explanation": undefined,
        "overwrite explanation": undefined,
        source: undefined,
        destination: undefined,
        "skipped sources remain": undefined,
        "remember directories": undefined,
        "remember objects": undefined,
        "cancel all": undefined,
        skip: undefined,
        merge: undefined,
        overwrite: undefined
    },
    S3FileOperations: {
        copy: undefined,
        "file operations": undefined,
        expand: undefined,
        collapse: undefined,
        close: undefined,
        duplicate: undefined,
        move: undefined,
        rename: undefined,
        listing: undefined,
        copying: undefined,
        deleting: undefined,
        completed: undefined,
        errored: undefined,
        canceled: undefined,
        progress: undefined,
        "object count": undefined,
        "cancel operation": undefined,
        errors: undefined,
        "cancel all title": undefined,
        "cancel all body": undefined,
        continue: undefined,
        "cancel all": undefined
    },
    /* spell-checker: disable */
    Account: {
        profile: "Profil",
        git: "Git",
        k8sCodeSnippets: "Verbindung zu Kubernetes",
        "user-interface": "Konfiguration der Benutzeroberfläche",
        text1: "Mein Konto",
        text2: "Greifen Sie auf Ihre verschiedenen Kontoinformationen zu.",
        text3: "Konfigurieren Sie Ihre persönlichen Logins, E-Mails, Passwörter und persönlichen Zugriffstoken, die direkt mit Ihren Diensten verbunden sind.",
        "personal tokens tooltip": 'Oder auf Englisch "Token".',
        vault: "Vault",
        ai: "KI"
    },
    AccountProfileTab: {
        "account id": "Kontoidentifikator",
        "account id helper":
            "Ihre immateriellen Kennungen, die mit der Identität verknüpft sind, mit der Sie sich auf der Plattform anmelden",
        "user id": "Benutzer-ID",
        email: "E-Mail",
        "account management": "Kontoverwaltung"
    },
    UserProfileForm: {
        "customizable profile": "Anpassbares Profil",
        "customizable profile helper":
            "Nützliche Informationen für die automatische Konfiguration Ihrer Dienste",
        save: "Speichern",
        restore: "Wiederherstellen"
    },
    ConfirmNavigationDialog: {
        "you have unsaved changes": "Sie haben ungespeicherte Änderungen!",
        cancel: "Abbrechen",
        "continue without saving": "Ohne Speichern fortfahren"
    },
    AccountGitTab: {
        "no git forges":
            "Noch kein Git-Anbieter. Fügen Sie Ihr Konto auf gitlab.com, github.com oder einer anderen Forge hinzu, um aus Ihren Diensten zu klonen und zu pushen.",
        "add git forge": "Neues eigenes Git-Profil hinzufügen",
        "git forges title": "Git-Profile",
        "unreadable config title": "Ihre Git-Einstellungen sind nicht lesbar",
        "unreadable config":
            "Ihre gespeicherten Git-Einstellungen sind beschädigt. Beim Zurücksetzen werden Ihre gespeicherten persönlichen Zugriffstoken und die von Ihnen hinzugefügten Anbieter entfernt.",
        "reset config": "Zurücksetzen",
        "loading failed title": "Git-Anbieter nicht verfügbar",
        "loading failed": "Ihre Git-Anbieter konnten nicht geladen werden.",
        retry: "Erneut versuchen",
        "git profiles subtitle":
            "Verbinden und verwalten Sie Ihre Git-Konten, um beim Starten von Diensten auf Ihre Repositorys zuzugreifen. Zu Beginn einer neuen Sitzung kann eine erneute Anmeldung erforderlich sein."
    },
    AddGitForgeDialog: {
        "bitbucket token hint":
            "Erstellen Sie ein API-Token mit Bereichen für Bitbucket, mit read:user:bitbucket, read:workspace:bitbucket, read:repository:bitbucket und write:repository:bitbucket.",
        title: "Neues Git-Profil hinzufügen",
        close: "Schließen",
        intro: ({ forgeName }) =>
            `Ihr Token wird bei ${forgeName} geprüft und dann an Ihre Dienste weitergegeben, damit sie klonen und pushen können.`,
        "forge section title": "Git-Anbieter",
        "forge section subtitle":
            "Wählen Sie den Anbieter, bei dem Ihre Arbeit gehostet wird.",
        "create a token": ({ forgeName }) => `Token auf ${forgeName} erstellen`,
        "forgejo cors hint":
            "Die Instanz muss Cross-Origin-Anfragen zulassen ([cors] ENABLED = true in ihrer Konfiguration).",
        "display name": "Eigenen Namen festlegen",
        "personal access token": "Persönliches Zugriffstoken",
        "personal access token hint":
            "Es benötigt Lesezugriff auf Ihr Profil sowie Lese- und Schreibzugriff auf Ihre Repositories.",
        "error title": "Der Anbieter konnte nicht hinzugefügt werden",
        "invalid url": "Keine gültige URL, z. B. https://gitlab.com",
        "already configured": "Dieser Anbieter ist bereits in Ihrer Liste.",
        "personal access token rejected":
            "Der Anbieter hat dieses Token abgelehnt, prüfen Sie es und seine Berechtigungen.",
        "forge unreachable":
            "Der Anbieter ist nicht erreichbar. Prüfen Sie URL und Typ; eine Forgejo-Instanz muss CORS erlauben.",
        "save failed":
            "Das Token wurde akzeptiert, konnte aber nicht gespeichert werden, versuchen Sie es erneut.",
        cancel: "Abbrechen",
        checking: "Wird geprüft…",
        "personal access token required":
            "Ein anderer Anbieter oder eine andere URL erfordert ein neues Token.",
        "manage title": "Git-Profile verwalten",
        "forge selector aria label": "Git-Profil",
        "custom profile": "Eigenes Git-Profil",
        "provided by your organization": "Von Ihrer Organisation bereitgestellt",
        "delete profile": "Profil löschen",
        "remove token": "Token entfernen",
        "save changes": "Änderungen speichern",
        "forge placeholder": "Zum Beispiel: GitLab",
        "instance label": "Git-Instanz",
        "self-hosted instance": "Selbst gehostete Instanz",
        "url placeholder": "Geben Sie die URL Ihres Git-Servers ein.",
        "token placeholder": "Fügen Sie Ihr Zugriffstoken ein",
        authenticate: "Authentifizieren"
    },
    ConfirmGitForgeRemovalDialog: {
        "dialog title": ({ forgeName }) => `${forgeName} entfernen?`,
        "dialog body": ({ forgeName }) =>
            `Der Anbieter und Ihr gespeichertes Token werden entfernt. Das Token selbst existiert weiterhin auf ${forgeName}: widerrufen Sie es dort, wenn Sie es nicht mehr benötigen.`,
        cancel: "Abbrechen",
        "remove forge": "Entfernen"
    },
    GitForgeCard: {
        "token expires on": ({ date }) => `Das Token läuft am ${date} ab`,
        "token expires soon": ({ date }) =>
            `Ihr Token läuft bald ab, am ${date}: Ersetzen Sie es, um Unterbrechungen zu vermeiden.`,
        "added by you": "Eigenes Git-Profil",
        "remove forge failed": "Der Anbieter konnte nicht entfernt werden.",
        "add a token": "Zugriffstoken hinzufügen",
        "personal access token rejected": "Ihr Zugriffstoken ist nicht mehr gültig.",
        "session expired": "Ihre Sitzung ist abgelaufen, melden Sie sich erneut an.",
        "loading failed": "Der Anbieter ist nicht erreichbar.",
        "sign in": "Anmelden",
        "sign in again": "Erneut verbinden",
        "sign out": "Abmelden",
        "popup blocked":
            "Das Anmeldefenster wurde blockiert: Erlauben Sie Pop-ups für diese Seite und versuchen Sie es erneut.",
        "sign in cancelled": "Das Anmeldefenster wurde vorzeitig geschlossen.",
        "sign in denied": "Der Zugriff wurde beim Anbieter verweigert.",
        "sign in failed": "Anmeldung fehlgeschlagen.",
        "sign out failed": "Abmeldung fehlgeschlagen.",
        "revoke on forge": ({ forgeName }) =>
            `Ihr ${forgeName}-Konto ist getrennt. Um den Zugriff vollständig zu widerrufen, öffnen Sie Ihre autorisierten Anwendungen auf ${forgeName}:`,
        "grant scope conflict": ({ forgeName }) =>
            `Auf ${forgeName} besteht bereits eine Autorisierung mit anderen Berechtigungen.`,
        "revoke previous grant": ({ forgeName }) =>
            `Widerrufen Sie diese Autorisierung auf ${forgeName} und melden Sie sich dann erneut an:`,
        "authorized applications": "autorisierte Anwendungen",
        checking: "Wird geprüft…",
        replace: "Zugriffstoken ersetzen",
        cancel: "Abbrechen",
        "remove failed": "Das Token konnte nicht entfernt werden.",
        "token rejected":
            "Dieses Token wurde vom Anbieter abgelehnt, nichts wurde gespeichert.",
        "token check failed":
            "Das Token konnte nicht geprüft werden, versuchen Sie es erneut.",
        "provided by your organization": "Von Ihrer Organisation bereitgestellt",
        "connected as": "Verbunden als:",
        "server url": "Server-URL:",
        "not connected": "Nicht verbunden.",
        manage: "Verwalten",
        "chip connected": "Verbunden",
        "chip connection required": "Verbindung erforderlich",
        "chip reconnect required": "Erneute Anmeldung erforderlich",
        "chip connection error": "Verbindungsfehler",
        "chip sign in required": "Anmeldung erforderlich",
        "no account connected": "Kein Konto verbunden.",
        "no account": "Kein Konto.",
        "new access token": "Neues Zugriffstoken Ihrer Forge",
        "access token": "Zugriffstoken",
        "generate a new token": "Neues Token erzeugen",
        "confirm access token": "Zugriffstoken bestätigen"
    },
    AccountKubernetesTab: {
        "credentials section title": "Verbindung zum Kubernetes-Cluster herstellen",
        "credentials section helper":
            "Anmeldedaten zur direkten Interaktion mit dem Kubernetes-API-Server.",
        "init script section title": "Shell-Skript",
        "init script section helper": ({ installKubectlUrl }) => (
            <>
                Dieses Skript ermöglicht die Verwendung von kubectl oder helm auf Ihrem
                lokalen Rechner. <br />
                Um es zu verwenden,{" "}
                <MuiLink href={installKubectlUrl} target="_blank">
                    installieren Sie einfach kubectl auf Ihrer Maschine
                </MuiLink>{" "}
                und führen Sie das Skript aus, indem Sie es in Ihr Terminal kopieren und
                einfügen.
                <br />
                Nachdem Sie dies getan haben, können Sie die Funktion mit den
                Befehlen&nbsp;
                <code>kubectl get pods</code> oder <code>helm list</code> bestätigen
            </>
        ),
        "expires in": ({ howMuchTime }) =>
            `Diese Anmeldedaten sind für die nächsten ${howMuchTime} gültig`
    },
    AccountAiTab: {
        "ai providers title": "KI-Anbieter",
        "default model": "Standardmodell auswählen",
        retry: "Erneut versuchen",
        "provided by organization": "Von Ihrer Organisation bereitgestellt",
        manage: "Verwalten",
        "custom providers section title": "Benutzerdefinierte KI-Anbieter",
        "add custom ai provider": "Benutzerdefinierten KI-Anbieter hinzufügen",
        "save failed": "Ihre Änderungen konnten nicht gespeichert werden.",
        "save failed details":
            "Ihre Änderungen bleiben auf dieser Seite erhalten. Versuchen Sie es gleich noch einmal.",
        "gateway error": "Das KI-Gateway konnte nicht initialisiert werden.",
        "gateway error details":
            "Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.",
        "unreadable config title": "Ihre KI-Konfiguration kann nicht gelesen werden.",
        "unreadable config":
            "Beim Zurücksetzen werden Ihre eigenen Anbieter, API-Schlüssel und Modellauswahlen gelöscht.",
        "reset config": "Meine KI-Konfiguration zurücksetzen"
    },
    ConfirmCustomProviderDeletionDialog: {
        "dialog title": "Diesen benutzerdefinierten KI-Anbieter löschen",
        "dialog body":
            "Dadurch werden der Anbieter und die im Browser gespeicherten Zugangsdaten dauerhaft gelöscht. Diese Aktion kann nicht rückgängig gemacht werden.",
        cancel: "Abbrechen",
        "delete provider": "Anbieter löschen"
    },
    ProviderValueField: {
        copy: "Kopieren",
        copied: "Kopiert"
    },
    ProviderCard: {
        connected: "Verbunden",
        "setup required": "Einrichtung erforderlich",
        "connection error": "Verbindungsfehler"
    },
    ModelsSelection: {
        "model label": "Modell",
        "no models available": "Keine Modelle verfügbar",
        "no matching models": "Keine passenden Modelle",
        "deselect all": "Alle abwählen",
        "more models": ({ count }) => `+${count} Modelle`
    },
    ManageProvidersDialog: {
        "dialog title": "Anbieter verwalten",
        "close aria label": "Schließen",
        "provider selector aria label": "Anbieter",
        "documentation title": "Dokumentation",
        "connection details title": "Verbindungsdetails",
        "connection details helper":
            "Anzeigen und verwalten, wie Onyxia eine Verbindung zu diesem Anbieter herstellt.",
        "manage models title": "Modelle verwalten",
        "manage models helper": "Wählen Sie die in Ihren Diensten verfügbaren Modelle.",
        "api base url": "API-Basis-URL",
        "api key": "API-Schlüssel",
        "refresh credentials": "Anmeldedaten aktualisieren",
        "test connection": "Verbindung testen",
        "delete provider": "Anbieter löschen",
        cancel: "Abbrechen",
        "save changes": "Änderungen speichern",
        "save failed": "Ihre Änderungen konnten nicht gespeichert werden.",
        "save failed details":
            "Ihre Änderungen bleiben auf dieser Seite erhalten. Versuchen Sie es gleich noch einmal.",
        "api-key not provided": "API-Schlüssel erforderlich.",
        "api-key not provided details":
            "Dieser Anbieter benötigt Ihren eigenen API-Schlüssel, bevor er verwendet werden kann.",
        "connection failed": "Verbindung fehlgeschlagen.",
        "connection failed details":
            "Bitte überprüfen Sie Ihre Zugangsdaten oder den Endpunkt."
    },
    CustomProviderFormDialog: {
        "invalid name":
            "Wählen Sie einen eindeutigen Anbieternamen ohne Schrägstrich (/).",
        "invalid api base": "Geben Sie eine gültige HTTP(S)-URL ein.",
        "deepseek provider option": "DeepSeek",
        "add custom provider title": "Benutzerdefinierte KI-Anbieter",
        "custom provider section title": "Benutzerdefinierte KI-Anbieter",
        "custom provider label field": "Name",
        "custom provider type field": "API-Protokoll",
        "openai provider option": "OpenAI (nativ)",
        "openai compatible provider option": "OpenAI-kompatibel",
        "mistral provider option": "Mistral (nativ)",
        "anthropic provider option": "Anthropic (nativ)",
        "credentials section title": "Anmeldedaten des Anbieters",
        "credentials section subtitle":
            "Geben Sie Ihre Anmeldedaten ein. Sie werden in Ihrem Browser gespeichert.",
        "custom provider api base field": "API-Basis-URL",
        "custom provider api key field": "API-Schlüssel",
        "verification section title": "Modelle prüfen und laden",
        "verification section subtitle":
            "Prüfen Sie Ihre Anmeldedaten und laden Sie automatisch die verfügbaren Modelle.",
        "provider test": "Verbindung testen",
        "provider testing": "Verbindung wird getestet...",
        "provider test success":
            "Verbindung erfolgreich. Der Anbieter ist einsatzbereit.",
        "provider save": "Hinzufügen",
        "provider cancel": "Abbrechen",
        "close aria label": "Schließen",
        "submission error": "Dieser Anbieter konnte nicht gespeichert werden.",
        "submission error details": "Bitte versuchen Sie es gleich noch einmal.",
        "provider test error": "Verbindung fehlgeschlagen.",
        "provider test error details":
            "Bitte überprüfen Sie Ihre Zugangsdaten oder den Endpunkt."
    },
    AccountVaultTab: {
        "credentials section title": "Vault-Anmeldeinformationen",
        "credentials section helper": ({ vaultDocHref, mySecretLink }) => (
            <>
                <MuiLink href={vaultDocHref} target="_blank">
                    Vault
                </MuiLink>{" "}
                ist das System, in dem &nbsp;
                <MuiLink {...mySecretLink}>ihre Geheimnisse</MuiLink> gespeichert sind.
            </>
        ),
        "init script section title": "Verwenden Sie Vault von Ihrem Terminal aus",
        "init script section helper": ({ vaultCliDocLink }) => (
            <>
                Laden Sie die <code>ENV</code>-Variablen herunter oder kopieren Sie sie,
                um ihre lokale{" "}
                <MuiLink href={vaultCliDocLink} target="_blank">
                    Vault CLI
                </MuiLink>{" "}
                zu konfigurieren.
            </>
        ),
        "expires in": ({ howMuchTime }) => `Das Token läuft in ${howMuchTime} ab`
    },
    AccountUserInterfaceTab: {
        title: "Konfiguration der Benutzeroberfläche",
        "enable dark mode": "Dunkelmodus aktivieren",
        "dark mode helper":
            "Benutzeroberfläche mit geringer Helligkeit und dunklem Hintergrund.",
        "enable beta": "Betatester-Modus aktivieren",
        "beta mode helper":
            "Für erweiterte Konfigurationen und Funktionen der Plattform.",
        "enable dev mode": "Entwickleroptionen aktivieren",
        "dev mode helper":
            "Aktivieren Sie die Funktionen, die sich noch in der Entwicklung befinden",
        "Enable command bar": "Befehlsleiste aktivieren",
        "Enable command bar helper": ({ imgUrl }) => (
            <>
                Die{" "}
                <MuiLink href={imgUrl} target="_blank">
                    Befehlsleiste
                </MuiLink>{" "}
                gibt Ihnen einen Einblick in die Befehle, die in Ihrem Namen ausgeführt
                werden, wenn Sie mit der Benutzeroberfläche interagieren.
            </>
        )
    },
    SettingField: {
        "copy tooltip": "In die Zwischenablage kopieren",
        language: "Sprache ändern",
        "service password": "Standarddienstpasswort",
        "service password helper text": ({ groupProjectName }) => (
            <>
                Dies ist das Standardpasswort, das verwendet wird, um Ihre laufenden
                Dienste zu schützen. <br />
                Wenn Sie einen Dienst starten, wird das Passwortfeld im Sicherheitstab
                automatisch mit diesem Passwort ausgefüllt. <br />
                Ein Klick auf das{" "}
                <Icon size="extra small" icon={getIconUrlByName("Refresh")} /> Symbol
                generiert ein neues zufälliges Passwort. Beachten Sie jedoch, dass es das
                Passwort für bereits laufende Dienste nicht aktualisiert. <br />
                Das Dienstpasswort ist das, was Onyxia Sie auffordert, in Ihre
                Zwischenablage zu kopieren, bevor Sie auf einen laufenden Dienst
                zugreifen. <br />
                {groupProjectName !== undefined && (
                    <>
                        Bitte beachten Sie, dass dieses Passwort unter allen Mitgliedern
                        des Projekts ({groupProjectName}) geteilt wird.
                    </>
                )}
            </>
        ),
        "not yet defined": "Noch nicht definiert",
        "reset helper dialogs": "Hilfsdialoge zurücksetzen",
        reset: "Zurücksetzen",
        "reset helper dialogs helper text":
            "Die Hilfsdialoge zurücksetzen, die Sie aufgefordert haben, nicht mehr anzuzeigen"
    },
    ConfirmBucketCreationAttemptDialog: {
        "bucket does not exist title": ({ bucket }) =>
            `Der Bucket ${bucket} existiert nicht`,
        "bucket does not exist body": "Möchten Sie jetzt versuchen, ihn zu erstellen?",
        no: "Nein",
        yes: "Ja",
        "success title": "Erfolg",
        "failed title": "Fehlgeschlagen",
        "success body": ({ bucket }) => `Bucket ${bucket} wurde erfolgreich erstellt.`,
        "failed body": ({ bucket }) => `Bucket ${bucket} konnte nicht erstellt werden.`,
        ok: "Ok"
    },
    ConfirmOverwriteDialog: {
        "dialog title": "Datei existiert bereits",
        "dialog body": "Möchten Sie die vorhandene Datei überschreiben?",
        "no, keep the existing file": "Nein, vorhandene Datei behalten",
        "yes, overwrite": "Ja, überschreiben"
    },
    ConfirmCustomS3ConfigDeletionDialog: {
        "dialog title": "Löschen der benutzerdefinierten S3-Konfiguration bestätigen?",
        cancel: "Abbrechen",
        yes: "Ja"
    },
    DisplayErrorDialog: {
        error: "Fehler",
        ok: "Ok"
    },
    S3Explorer: {
        "page header title": "Datenspeicher",
        "no profile title": "Objektspeicher verbinden",
        "no profile description":
            "Erstellen Sie ein S3-Profil, um Ihren Speicher zu verbinden und Ihre Dateien zu durchsuchen.",
        "create profile": "Profil erstellen",
        back: "Zurück",
        refresh: "Aktualisieren",
        upload: "Hochladen",
        "create new folder": "Neuen Ordner erstellen",
        "download file": "Datei herunterladen"
    },
    S3FileRequest: {
        "page title": "Angeforderte Dateien hochladen",
        "page description":
            "Jemand hat diesen sicheren Link mit Ihnen geteilt, damit Sie Dateien direkt an den zugehörigen Speicherplatz senden können.",
        "s3 server destination": "Sie laden auf diesen S3-Server hoch:",
        "s3 location destination": "An diesen Speicherort:",
        "expires on": ({ date }) => `Dieser Link läuft am ${date} ab`,
        "link expired": "Dieser Upload-Link ist abgelaufen",
        "link expired description":
            "Bitten Sie die Person, die den Link mit Ihnen geteilt hat, einen neuen Link zu erstellen.",
        "drop files": "Dateien hierher ziehen und ablegen",
        "drop files active": "Dateien zum Hochladen ablegen",
        "drop files hint": "Der Upload beginnt, sobald Sie die Dateien auswählen.",
        "choose files": "Dateien auswählen",
        "all files uploaded": "Ihre Dateien wurden gesendet",
        "all files uploaded description":
            "Sie können diese Seite schließen oder weitere Dateien hinzufügen, solange der Link gültig ist.",
        "uploads title": "Ihre Uploads",
        uploading: ({ percent }) => `Wird hochgeladen · ${percent} %`,
        uploaded: "Hochgeladen",
        "upload failed": "Upload fehlgeschlagen",
        "cancel upload": "Upload abbrechen",
        "retry upload": "Upload wiederholen"
    },
    S3ShareObjectDialogContainer: {
        "dialog title": "Objekt teilen"
    },
    S3FileRequestCreationDialogContainer: {
        "dialog title": "Dateien anfordern"
    },
    S3SharePrefixDialogContainer: {
        "dialog title": "Ordner teilen"
    },
    S3BookmarksBar: {
        "s3 bookmarks aria label": "S3-Lesezeichen",
        "show more bookmarks": "Weitere Lesezeichen anzeigen"
    },
    S3BookmarkItem: {
        "open bookmark": "Lesezeichen öffnen",
        "open bucket": "Bucket öffnen",
        "bookmark actions": "Lesezeichenaktionen",
        rename: "Umbenennen",
        delete: "Löschen",
        "rename bookmark": "Lesezeichen umbenennen",
        "delete bookmark": "Lesezeichen löschen"
    },
    S3BookmarksEntryPointList: {
        "s3 bookmark entry points aria label": "S3-Lesezeichen-Einstiegspunkte",
        bookmarks: "Lesezeichen",
        "no bookmarks yet": "Noch keine Lesezeichen.",
        "storage locations": "Speicherorte"
    },
    S3DialogCopyField: {
        "generating url": "URL wird generiert...",
        copy: "Kopieren",
        copied: "Kopiert"
    },
    S3DialogItemSummary: {
        public: "Öffentlich"
    },
    S3ProfileSelect: {
        "select s3 profile aria label": "S3-Profil auswählen",
        "profile settings aria label": "Profileinstellungen",
        "s3 profiles aria label": "S3-Profile",
        "new s3 profile": "Neues S3-Profil"
    },
    S3SelectionActionBar: {
        duplicate: undefined,
        "move to": undefined,
        rename: undefined,
        "more actions": "Weitere Aktionen",
        "request files": "Dateien anfordern",
        download: "Herunterladen",
        delete: "Löschen",
        "copy s3 uri": "S3-URI kopieren",
        copied: "Kopiert",
        "copy s3 uri tooltip": ({ s3UriStr }) => `Kopieren "${s3UriStr}"`,
        "add to bookmarks": "Zu Lesezeichen hinzufügen",
        "delete from bookmarks": "Aus Lesezeichen entfernen",
        share: "Teilen",
        "make public": "Öffentlich machen",
        "make private": "Privat machen",
        "one selected": "1 ausgewählt",
        "many selected": ({ count }) => `${count} ausgewählt`,
        "clear selection": "Auswahl aufheben"
    },
    ConfirmAbortUploadDialog: {
        "dialog title": "Upload abbrechen?",
        "dialog body":
            "Dein Upload ist noch nicht abgeschlossen. Möchtest du den Upload abbrechen?",
        "continue upload": "Upload fortsetzen",
        "cancel upload": "Upload abbrechen"
    },
    S3Uploads: {
        "uploading count": ({ count }) =>
            count === 1
                ? "1 Element wird hochgeladen..."
                : `${count} Elemente werden hochgeladen...`,
        "upload count": ({ count }) => `${count} Upload${count === 1 ? "" : "s"}`,
        "expand uploads": "Uploads erweitern",
        "collapse uploads": "Uploads einklappen",
        "close uploads": "Uploads schließen",
        "uploading status": "Wird hochgeladen...",
        completed: "Abgeschlossen",
        error: "Fehler",
        "uploaded size of total size": ({ uploadedSize, totalSize }) =>
            `${uploadedSize} von ${totalSize}`,
        of: "von",
        "open uploaded directory": "Hochgeladenes Verzeichnis öffnen",
        "cancel upload": "Upload abbrechen",
        "retry upload": "Upload erneut versuchen"
    },
    CustomNoRowsOverlay: {
        "no rows": "Keine Zeilen"
    },
    DataTextEditor: {
        "not a valid format": ({ format }) => `Kein gültiges Format: ${format}`,
        format: "Format",
        "all defaults": "Alle Standardwerte",
        schema: "Schema"
    },
    JsonSchemaDialog: {
        "json schema": "JSON-Schema",
        ok: "Ok"
    },
    GitRepositoryFormField: {
        "connect a forge to use your repositories":
            "Verbinden Sie einen Git-Anbieter, um Ihre Repositories zu nutzen:",
        "connect another forge": "Ebenfalls verbinden:",
        "fix in account": "In Mein Konto beheben",
        "mode forges": "Meine Repositorys",
        "mode url": "Git-URL",
        "repository placeholder": "Repositories oder Git-URL",
        "repository url": "Repository-URL",
        "url anonymous":
            "Nicht auf einem verbundenen Git-Anbieter: ohne Authentifizierung geklont, das Repository muss öffentlich sein.",
        "url with credentials":
            "Entfernen Sie Benutzername und Token aus der URL: Sie würden mit der Startkonfiguration gespeichert. Verbinden Sie stattdessen den Git-Anbieter.",
        "more repositories": "Weitere Repositories anzeigen",
        branch: "Branch",
        "no branch found": "Kein Branch gefunden, der eingegebene wird verwendet",
        "no branch suggestion":
            "Keine Vorschläge für dieses Repository, geben Sie den Branch ein oder lassen Sie das Feld für den Standard-Branch leer.",
        "recent repositories": "Zuletzt aktive Repositories, wählen Sie eines aus",
        "matching repositories": "Passende Repositories, wählen Sie eines aus",
        "no repository found": "Kein Repository gefunden",
        "search failed":
            "Die Repositories konnten nicht aufgelistet werden, prüfen Sie die Verbindung unter Mein Konto > Git.",
        "forge not connected":
            "Dieses Repository liegt bei einem Git-Anbieter, mit dem Sie nicht verbunden sind: der Dienst hat keine Zugangsdaten dafür.",
        "no forge connected": "Kein Git-Anbieter verbunden.",
        "connect a forge": "Einen unter Mein Konto verbinden",
        optional: "Optional",
        "repositories unavailable": "Repositorys nicht verfügbar",
        "repositories unavailable hint":
            "Melden Sie sich erneut an oder wechseln Sie das Git-Profil, um Ihre Repositories zu laden.",
        "git profile": "Git-Profil",
        search: "Suchen",
        "connected as": ({ username }) => `Angemeldet als @${username}`,
        "sign in": "Anmelden",
        reconnect: "Erneut verbinden",
        "try again": "Erneut versuchen",
        "open account": "Mein Konto öffnen",
        manage: "Verwalten",
        "connect your account title": "Verbinden Sie Ihr Git-Konto",
        "connect your account":
            "Melden Sie sich an, um Ihre Repositories zu durchsuchen und auszuwählen.",
        "connect your account with a token":
            "Fügen Sie in Mein Konto ein persönliches Zugriffstoken hinzu, um Ihre Repositories zu durchsuchen.",
        "reconnect title": ({ forgeName }) => `Erneut mit ${forgeName} verbinden`,
        "session ended": ({ forgeName }) =>
            `Ihre ${forgeName}-Sitzung ist abgelaufen. Verbinden Sie sich erneut, um auf Ihre Repositories zuzugreifen.`,
        "authentication failed": "Authentifizierung fehlgeschlagen",
        "clear repository": "Repository entfernen",
        "select a branch": "Branch auswählen"
    },
    SelectFormField: {
        "empty string": "(Leerer String)"
    },
    CreateOrRenameBookmarkDialog: {
        "dialog title": "Name des Lesezeichens",
        "add dialog title": "Diesen Speicherort zu Lesezeichen hinzufügen",
        "rename dialog title": "Lesezeichen umbenennen",
        "dialog subtitle":
            "Speichere diesen S3-Speicherort, um später schneller darauf zuzugreifen.",
        "bookmarkName textField label": "Name",
        "bookmarkName textField empty error":
            "Der Name des Lesezeichens darf nicht leer sein",
        "copy s3 uri aria label": "S3-URI kopieren",
        cancel: "Abbrechen",
        ok: "Ok",
        "add to bookmarks": "Zu Lesezeichen hinzufügen",
        "rename bookmark": "Lesezeichen umbenennen"
    },
    DirectoryCreationDialog: {
        "dialog title": "Ordner erstellen",
        "dialog subtitle": "Ein ordnerähnliches Präfix an diesem Speicherort erstellen",
        "dialog body":
            "S3 speichert Ordner nicht als echte Objekte. Diese Aktion öffnet nur ein neues Präfixsegment vom aktuellen Speicherort aus, damit Sie Objekte darunter hochladen können. Der Ordner erscheint, sobald mindestens ein Objekt mit diesem Präfix existiert; leere Ordner gibt es in S3 nicht.",
        "folderName textField label": "Ordnername",
        "folderName textField empty error": "Der Ordnername darf nicht leer sein",
        "folderName textField duplicate error": "Der Ordnername existiert bereits",
        cancel: "Abbrechen",
        "create folder": "Ordner erstellen"
    },
    MakePrefixPublicDialog: {
        "dialog title": "Präfix öffentlich machen",
        "make public dialog title": "Dieses Präfix öffentlich machen?",
        "make private dialog title": "Dieses Präfix privat machen?",
        "make public dialog body main":
            "Alle Dateien in diesem Präfix sind für alle Personen mit einem Link zugänglich, einschließlich aktueller und zukünftiger Inhalte.",
        "make public dialog body alternative":
            "Um bestimmte Dateien zu teilen oder den Zugriff zeitlich zu begrenzen, erstelle stattdessen einen Freigabelink.",
        "make private dialog body main":
            "Alle Dateien in diesem Präfix sind für alle Personen mit einem Link zugänglich, einschließlich aktueller und zukünftiger Inhalte. Wenn du dieses Präfix privat machst, wird der öffentliche Zugriff entfernt.",
        "make private dialog body alternative":
            "Um bestimmte Dateien zu teilen oder den Zugriff zeitlich zu begrenzen, erstelle stattdessen einen Freigabelink.",
        "dialog body": ({ s3Uri, s3UriClassName }) => (
            <>
                Sie sind dabei, <span className={s3UriClassName}>{s3Uri}</span> öffentlich
                zu machen. Alle können alle aktuellen und zukünftigen Objekte in diesem
                Präfix auflisten und herunterladen.
                <br />
                <br />
                Download-Links, die Sie für Objekte in diesem Präfix teilen, laufen nie
                ab.
            </>
        ),
        cancel: "Abbrechen",
        "make public": "Öffentlich machen",
        "make private": "Privat machen"
    },
    S3ExplorerMainView: {
        duplicate: undefined,
        "move to": undefined,
        rename: undefined,
        "more actions": "Weitere Aktionen",
        "request files": "Dateien anfordern",
        "create prefix dialog title": "Präfix erstellen",
        "create prefix dialog subtitle":
            "Erstelle ein neues Präfix im aktuellen S3-Speicherort.",
        "prefix name field label": "Präfixname",
        "prefix name empty error": "Der Präfixname darf nicht leer sein.",
        cancel: "Abbrechen",
        "create prefix": "Präfix erstellen",
        "delete selection dialog title": "Auswahl löschen",
        "delete selection dialog subtitle":
            "Diese Aktion löscht die ausgewählten Elemente dauerhaft.",
        "delete selection dialog body": ({ count }) =>
            `Du bist dabei, ${count} ausgewählte${count > 1 ? " Elemente" : "s Element"} zu löschen. Beim Löschen eines Präfixes wird auch alles darin gelöscht.`,
        delete: "Löschen",
        share: "Teilen",
        download: "Herunterladen",
        "copy s3 uri": "S3-URI kopieren",
        copied: "Kopiert",
        "copy s3 uri tooltip": ({ s3UriStr }) => `Kopieren "${s3UriStr}"`,
        "add to bookmarks": "Zu Lesezeichen hinzufügen",
        "delete from bookmarks": "Aus Lesezeichen entfernen",
        "make public": "Öffentlich machen",
        "make private": "Privat machen",
        folder: "Ordner",
        object: "Objekt",
        "folder is public": "Ordner ist öffentlich",
        "folder is private": "Ordner ist privat",
        today: "Heute",
        yesterday: "Gestern",
        "access denied": "Zugriff verweigert",
        "bucket not found": "Bucket nicht gefunden",
        "CORS error": "CORS-Fehler",
        error: "Fehler",
        "access denied description":
            "Du hast keine Berechtigung, diesen S3-Speicherort aufzulisten.",
        "bucket not found description":
            "Der angeforderte Bucket existiert nicht oder ist mit dem aktuellen Profil nicht erreichbar.",
        "CORS error description": ({ bucket, origin }) =>
            `Auf den Bucket „${bucket}“ kann von ${origin} aus nicht zugegriffen werden. Möglicherweise lässt die CORS-Richtlinie des Buckets keine Anfragen von dieser Website zu. Aktualisiere die S3-CORS-Konfiguration, um diesen Ursprung zuzulassen, und versuche es erneut.`,
        "select item": ({ itemName }) => `Auswählen: ${itemName}`,
        "select all items": "Alle Elemente auswählen",
        public: "Öffentlich",
        deleting: "Wird gelöscht...",
        uploading: "Wird hochgeladen",
        "drag and drop to import files": "Dateien per Drag-and-drop importieren",
        "go back": "Zurück",
        "no objects found": "Keine Objekte gefunden",
        "no objects found description": ({ s3UriStr }) =>
            `Es gibt keine Objekte, deren Schlüssel mit "${s3UriStr}" beginnt.`,
        "this prefix is empty": "Dieser Präfix ist leer",
        "empty prefix description":
            "Lade Dateien hoch oder erstelle einen Ordner, um diesen Speicherort zu befüllen.",
        "empty prefix upload description":
            "Wähle aus, wie Dateien hier hinzugefügt werden sollen.",
        "upload files": "Dateien hochladen",
        "upload files from device description":
            "Wähle Dateien auf deinem Computer aus, um sie hier hochzuladen.",
        "create upload link": "Upload-Link erstellen",
        "create upload link description":
            "Erstelle einen teilbaren Link, über den eine andere Person hier Dateien hochladen kann.",
        "drop files here hint":
            "Lege Dateien irgendwo in diesem Bereich ab, um sie hochzuladen.",
        "new folder": "Neuer Ordner",
        name: "Name",
        "last modified": "Zuletzt geändert",
        size: "Größe"
    },
    S3ShareObjectDialog: {
        "generating public URL": "Öffentliche URL wird erzeugt...",
        "copy public URL aria label": "Öffentliche URL kopieren",
        "signed URL with limited validity period":
            "Signierte URL mit begrenzter Gültigkeitsdauer",
        "signed link validity aria label": "Gültigkeitsdauer des signierten Links",
        "generating signed URL": "Signierte URL wird erzeugt...",
        "copy signed URL aria label": "Signierte URL kopieren",
        "public sharing note":
            "Jede Person mit der URL kann auf dieses Objekt zugreifen. Der Link läuft nie ab, da sich das Objekt in einem öffentlichen Präfix befindet.",
        "signed URL expiration note":
            "Um eine URL zu teilen, die nicht abläuft, mache eines der übergeordneten Präfixe dieses Objekts öffentlich.",
        "validity duration one hour": "1 Stunde",
        "validity duration one day": "1 Tag",
        "validity duration one week": "1 Woche",
        "selected duration": "die ausgewählte Dauer"
    },
    S3FileRequestCreationDialog: {
        description:
            "Teilen Sie diesen Link mit beliebigen Personen, auch mit Personen ohne Konto auf dieser Onyxia-Instanz, damit sie Dateien von ihrem Computer direkt in diesen Ordner hochladen können.",
        "overwrite warning":
            "Über diesen Link hochgeladene Dateien werden direkt in diesem Ordner gespeichert. Wenn eine hochgeladene Datei denselben Namen und Pfad wie eine vorhandene Datei hat, wird die vorhandene Datei ersetzt.",
        "create empty folder instead": "Stattdessen einen leeren Ordner erstellen",
        "link settings": "Linkeinstellungen",
        "link expires after": "Link läuft ab nach",
        "link validity aria label": "Gültigkeitsdauer des Upload-Links",
        "maximum size per file": "Maximale Größe pro Datei",
        "maximum file size aria label": "Maximale Größe pro hochgeladener Datei",
        "upload link": "Upload-Link",
        "generating upload link": "Upload-Link wird generiert...",
        "copy upload link aria label": "Upload-Link kopieren",
        "generation failed": "Der Upload-Link konnte nicht generiert werden.",
        retry: "Erneut versuchen",
        "security note":
            "Jede Person mit diesem Link kann bis zu dessen Ablauf Dateien in diesen Ordner hochladen. Der Link gewährt keinen Zugriff zum Anzeigen oder Herunterladen vorhandener Dateien. Eine hochgeladene Datei ersetzt jedoch eine vorhandene Datei, wenn Name und Pfad übereinstimmen.",
        "validity duration one hour": "1 Stunde",
        "validity duration one day": "1 Tag",
        "validity duration one week": "1 Woche",
        "no limit": "Keine Begrenzung"
    },
    S3SharePrefixDialog: {
        "copy folder URL aria label": "Ordner-URL kopieren",
        "public sharing note":
            "Jede Person mit diesem Link kann diesen Ordner auch ohne Konto öffnen. Dieser Link ist verfügbar, weil dieser Ordner oder eines seiner untergeordneten Elemente öffentlich gemacht wurde."
    },
    S3ProfileDialog: {
        "edit sub profile title": "Unterprofil bearbeiten",
        "create sub profile title": "Unterprofil erstellen",
        "detail title": "S3-Profildetails",
        "create title": "Neues benutzerdefiniertes S3-Profil",
        "edit title": "Benutzerdefiniertes S3-Profil bearbeiten",
        "close aria label": "S3-Profildialog schließen"
    },
    S3ProfileDetails: {
        "read everything": "Alles lesen, was das übergeordnete Profil lesen kann",
        "custom policy": "Benutzerdefinierte JSON-Policy",
        "sub profile": "Unterprofil",
        "sub profile title": "Eingeschränktes Unterprofil",
        "sub profile subtitle":
            "Erstellen Sie ein Profil mit derselben Rolle, aber mit Zugriff nur auf bestimmte Speicherorte, z. B. um einem Dienst oder KI-Agenten eingeschränkte Zugangsdaten zu geben.",
        "create sub profile": "Unterprofil erstellen",
        "permissions title": "Berechtigungen",
        "permissions subtitle": ({ parentProfileName }) =>
            `Auf diese Speicherorte beschränkt, abgeleitet vom Profil "${parentProfileName}".`,
        read: "Lesen",
        "read-write": "Lesen & Schreiben",
        "read only": "Schreibgeschützt",
        custom: "Benutzerdefiniert",
        edit: "Bearbeiten",
        delete: "Löschen",
        "connection details title": "Verbindungsdetails",
        "connection details subtitle":
            "Verwende diese Werte, wenn du S3-Clients außerhalb des Explorers konfigurierst.",
        "endpoint url label": "Endpunkt-URL",
        "default region label": "Standardregion",
        "access credentials title": "Zugriffsdaten",
        "access credentials anonymous subtitle":
            "Dieses Profil stellt keine Zugangsdaten bereit. Verwende anonymen S3-Zugriff, wenn der Ziel-Bucket dies erlaubt.",
        "access credentials subtitle":
            "Kopiere den Wert, den der Client benötigt, den du konfigurierst.",
        "access key id label": "Zugriffsschlüssel-ID",
        "secret access key label": "Geheimer Zugriffsschlüssel",
        "session token label": "Sitzungstoken",
        "environment variable": "Umgebungsvariable",
        "no expiration": "Für diese Zugangsdaten ist keine Ablaufzeit angegeben.",
        expires: ({ expirationTime }) => `Läuft ab am ${expirationTime}.`,
        renewing: "Wird erneuert...",
        "renew tokens": "Token erneuern",
        "init script title":
            "Auf deinen Speicher außerhalb von Datalab-Diensten zugreifen",
        "init script subtitle":
            "Lade das Initialisierungsskript in der Programmiersprache deiner Wahl herunter oder kopiere es.",
        "technology aria label": "Technologie",
        download: "Herunterladen",
        "select s3 profile aria label": "S3-Profil auswählen",
        "s3 profiles aria label": "S3-Profile",
        "new s3 profile": "Neues S3-Profil",
        "copy aria label": ({ what }) => `${what} kopieren`,
        copied: "Kopiert",
        copy: "Kopieren"
    },
    S3SubProfileForm: {
        "is required": "Dieses Feld ist erforderlich.",
        "profile name already used": "Dieser Profilname wird bereits verwendet.",
        "no permission": "Gewähren Sie Zugriff auf mindestens einen Speicherort.",
        "invalid json": "Ungültiges JSON.",
        "missing statement":
            'Die Policy muss ein nicht leeres "Statement"-Array enthalten.',
        "policy too long":
            "Die Policy überschreitet die von STS akzeptierte Maximalgröße.",
        "invalid location": "Erwartetes Format: s3://bucket/pfad/",
        "location already added": "Dieser Speicherort ist bereits in der Liste.",
        read: "Lesen",
        "read-write": "Lesen & Schreiben",
        "profile title": "Profil",
        "profile subtitle": ({ parentProfileName }) =>
            `Eingeschränkte Version des Profils "${parentProfileName}". Es kann nie mehr Rechte haben als sein übergeordnetes Profil.`,
        "profile name label": "Profilname",
        "profile name locked":
            "Der Name kann nicht geändert werden, er identifiziert die Lesezeichen dieses Profils.",
        "permissions title": "Berechtigungen",
        "permissions subtitle": "Alles, was hier nicht aufgeführt ist, wird verweigert.",
        "reset to simple mode":
            "Zum einfachen Modus zurückkehren (verwirft Ihre Änderungen)",
        "read everything title": "Alles lesen, was das übergeordnete Profil lesen kann",
        "parent access denied": ({ parentProfileName }) =>
            `"${parentProfileName}" hat keinen Zugriff auf diesen Speicherort, diese Berechtigung hat keine Wirkung.`,
        "access aria label": ({ location }) => `Zugriff auf ${location}`,
        "remove location aria label": ({ location }) => `${location} entfernen`,
        "new location placeholder": "s3://bucket/pfad/ oder Lesezeichen wählen",
        browse: "Durchsuchen…",
        "policy editor description":
            "AWS-IAM-Session-Policy. Sie wird mit den Berechtigungen des übergeordneten Profils geschnitten: Sie kann diese nur einschränken.",
        "policy editor generated notice":
            "Aus dem einfachen Modus generiert, bearbeiten Sie sie, um zu einer benutzerdefinierten Policy zu wechseln.",
        "valid policy": "Gültige Policy",
        "policy length": ({ length, maxLength }) => `${length} / ${maxLength} Zeichen`,
        "edit warning": ({ profileName }) =>
            `Bereits mit "${profileName}" gestartete Dienste behalten ihre bisherigen Berechtigungen, bis ihre Zugangsdaten ablaufen.`,
        back: "Zurück",
        "save anyway": "Trotzdem speichern",
        cancel: "Abbrechen",
        "create sub profile": "Unterprofil erstellen",
        "save changes": "Änderungen speichern",
        "picker title": "Ordner auswählen",
        "picker subtitle": ({ parentProfileName }) =>
            `Durchsuchen mit den Berechtigungen von "${parentProfileName}".`,
        "picker root": "Lesezeichen",
        "picker no sub folder": "Kein Unterordner.",
        "picker error": "Dieser Ordner kann nicht aufgelistet werden.",
        "picker select": "Diesen Ordner auswählen",
        "policy json label": "Session-Policy (JSON)",
        "add location": ({ location }) => `${location} hinzufügen`,
        "simple mode": "Einfach",
        "advanced mode": "JSON (erweitert)",
        "custom policy notice":
            "Dieses Unterprofil verwendet eine benutzerdefinierte JSON-Policy, die nicht als Liste von Speicherorten angezeigt werden kann."
    },
    S3ProfileForm: {
        "must be an url": "Gib eine gültige URL ein.",
        "is required": "Dieses Feld ist erforderlich.",
        "not a valid access key id": "Gib eine gültige Zugriffsschlüssel-ID ein.",
        "profile name already used": "Dieser Profilname wird bereits verwendet.",
        "connection details title": "Verbindungsdetails",
        "connection details subtitle":
            "Definiere den Profilnamen und den S3-Endpunkt, die vom Explorer verwendet werden.",
        "profile name label": "Profilname",
        "s3 service url label": "URL des S3-Dienstes",
        "s3 service url helper": "Beispiel: https://minio.lab.example.net",
        "default region label": "Standardregion",
        "default region helper": "Beispiel: eu-west-1, bei Unsicherheit leer lassen",
        "url style title": "URL-Stil",
        "url style subtitle":
            "Lege fest, wie dein S3-Server die URL zum Herunterladen von Dateien formatiert.",
        "path style": "Pfadstil",
        "virtual hosted style": "Virtual-Hosted-Stil",
        example: "Beispiel",
        "account credentials title": "Kontozugangsdaten",
        "account credentials subtitle":
            "Wähle aus, ob dieses Profil anonymen Zugriff oder explizite Zugangsdaten verwendet.",
        "anonymous access": "Anonymer Zugriff",
        "access key id label": "Zugriffsschlüssel-ID",
        "access key id helper": "Beispiel: ASIAIOSFODNN7EXAMPLE",
        "secret access key label": "Geheimer Zugriffsschlüssel",
        "secret access key helper": "Beispiel: wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY",
        "session token label": "Sitzungstoken",
        "session token helper":
            "Optional. Leer lassen, wenn deine Zugangsdaten kein Sitzungstoken enthalten.",
        cancel: "Abbrechen",
        "save configuration": "Konfiguration speichern",
        "create profile": "Profil erstellen"
    },
    MySecrets: {
        "page title - my secrets": "Meine Geheimnisse",
        "what this page is used for - my secrets":
            "Speichern Sie hier Geheimnisse, die in Form von Umgebungsvariablen in Ihren Diensten verfügbar sein werden.",
        "learn more - my files":
            "Erfahren Sie mehr über die Verwendung des S3-Speichers,",
        "help content": ({ accountTabLink, docHref }) => (
            <>
                Lesen Sie
                <MuiLink href={docHref} target="_blank">
                    unsere Dokumentation
                </MuiLink>
                . &nbsp;
                <MuiLink {...accountTabLink}>
                    Ihren lokalen Vault CLI konfigurieren
                </MuiLink>
                .
            </>
        )
    },
    SecretsExplorerItem: {
        description: "Beschreibung"
    },
    SecretsExplorerButtonBar: {
        secret: "Geheimnis",
        rename: "umbenennen",
        delete: "löschen",
        "create secret": "Neues Geheimnis",
        "copy path": "Im Dienst verwenden",
        "create new empty directory": "Neues Verzeichnis",
        refresh: "aktualisieren",
        "create what": ({ what }) => `Neu ${what}`,
        new: "Neu"
    },
    SecretsExplorer: {
        file: "Datei",
        secret: "Geheimnis",
        cancel: "abbrechen",
        delete: "löschen",
        "do not display again": "Nicht mehr anzeigen",
        "untitled what": ({ what }) => `${what}_namenlos`,
        directory: "Verzeichnis",
        "deletion dialog title": ({ deleteWhat }) => `Einen ${deleteWhat} löschen?`,
        "deletion dialog body": ({ deleteWhat }) => `
            Sie sind dabei, einen ${deleteWhat} zu löschen.
            Dies kann den potentiellen Verlust von Daten, die mit diesem ${deleteWhat} verbunden sind, zur Folge haben.
            `,
        "already a directory with this name":
            "Es gibt bereits ein Verzeichnis mit diesem Namen",
        "can't be empty": "Darf nicht leer sein",
        create: "Erstellen",
        "new directory": "Neues Verzeichnis"
    },
    SecretsExplorerItems: {
        "empty directory": "Dieses Verzeichnis ist leer"
    },
    MySecretsEditor: {
        "do not display again": "Nicht mehr anzeigen",
        "add an entry": "Einen Variable hinzufügen",
        "environnement variable default name": "NEUE_UMGEBUNGSVAR",
        "table of secret": "Geheimliste",
        "key column name": "Variablenname",
        "value column name": "Variablenwert",
        "unavailable key": "Bereits vergeben",
        "invalid key empty string": "Ein Name ist erforderlich",
        "invalid key _ not valid": "Darf nicht nur _ sein",
        "invalid key start with digit": "Darf nicht mit einer Zahl beginnen",
        "invalid key invalid character": "Ungültiges Zeichen",
        "use this secret": "In einem Service verwenden",
        "use secret dialog title": "In einem Service verwenden",
        "use secret dialog subtitle": "Der Pfad des Geheimnisses wurde kopiert.",
        "use secret dialog body": `
                Wenn Sie einen Service starten (RStudio, Jupyter), gehen Sie zum
                'VAULT'-Tab und fügen Sie den Pfad des Geheimnisses in das dafür vorgesehene Feld ein.
                Ihre Schlüsselwerte werden als Umgebungsvariablen verfügbar sein.
            `,
        "use secret dialog ok": "Verstanden"
    },
    MySecretsEditorRow: {
        "key input desc": "Name der Umgebungsvariable",
        "value input desc": "Wert der Umgebungsvariable"
    },
    Header: {
        login: "Login",
        logout: "Logout",
        region: "Region"
    },
    ProjectSelect: {
        project: "Projekt"
    },
    LeftBar: {
        reduce: "Reduzieren",
        home: "Startseite",
        account: "Mein Konto",
        catalog: "Servicekatalog",
        myServices: "Meine Dienste",
        mySecrets: "Meine Geheimnisse",
        "divider: services features": "Funktionen im Zusammenhang mit Diensten",
        "divider: external services features":
            "Funktionen im Zusammenhang mit externen Diensten",
        "divider: onyxia instance specific features":
            "Funktionen spezifisch für diese Onyxia-Instanz",
        dataExplorer: "Daten-Explorer",
        dataCollection: "Sammlungs-Explorer",
        s3Explorer: "Datenspeicher",
        sqlOlapShell: "SQL OLAP-Shell"
    },
    AutoLogoutCountdown: {
        "are you still there": "Sind Sie noch da?",
        "you'll soon be automatically logged out":
            "Sie werden bald automatisch abgemeldet."
    },
    Page404: {
        "not found": "Seite nicht gefunden"
    },
    PortraitModeUnsupported: {
        instructions:
            "Um diese App auf Ihrem Handy zu nutzen, aktivieren Sie bitte den Rotationssensor und drehen Sie Ihr Telefon."
    },
    MaybeAcknowledgeConfigVolatilityDialog: {
        "dialog title": "Beachten Sie, dass Konfigurationen flüchtig sind",
        "dialog body": `Diese Onyxia-Instanz implementiert keinen Persistenzmechanismus zum Speichern von Konfigurationen.
            Alle Konfigurationen werden im lokalen Speicher des Browsers gespeichert. Das bedeutet, dass Sie alle Ihre Konfigurationen verlieren werden, 
            wenn Sie den lokalen Speicher Ihres Browsers löschen oder Ihren Browser wechseln.`,
        "do not show next time": "Diese Nachricht nicht mehr anzeigen",
        cancel: "Abbrechen",
        "I understand": "Ich verstehe"
    },
    Home: {
        "title authenticated": ({ userFirstname }) => `Willkommen ${userFirstname}!`,
        title: "Willkommen im Datalab",
        login: "Login",
        "new user": "Neuer Datalab User?",
        subtitle:
            "Arbeiten Sie mit Python oder R und haben Sie die benötigte Rechenleistung!",
        cardTitle1: "Eine ergonomische Umgebung und Dienstleistungen auf Abruf",
        cardTitle2: "Eine aktive und begeisterte Gemeinschaft steht Ihnen zur Verfügung",
        cardTitle3:
            "Ein schneller, flexibler und online verfügbarer Datenspeicherbereich",
        cardText1:
            "Analysieren Sie Daten, führen Sie verteilte Berechnungen durch und nutzen Sie einen umfangreichen Katalog von Diensten. Reservieren Sie die benötigte Rechenleistung.",
        cardText2:
            "Nutzen und teilen Sie Ressourcen, die Ihnen zur Verfügung stehen: Tutorials, Trainings und Kommunikationskanäle.",
        cardText3:
            "Greifen Sie leicht auf Ihre Daten und die Ihnen zur Verfügung gestellten Daten von Ihren Programmen aus zu - S3 API-Implementierung.",
        cardButton1: "Katalog anschauen",
        cardButton2: "Der Community beitreten",
        cardButton3: "Daten anzeigen"
    },
    Catalog: {
        header: "Dienstkatalog",
        "no result found": ({ forWhat }) => `Keine Ergebnisse gefunden für ${forWhat}`,
        "search results": "Suchergebnisse",
        search: "Suchen",
        "title all catalog": "Alle"
    },
    CatalogChartCard: {
        launch: "Starten",
        "learn more": "Mehr erfahren"
    },
    CatalogNoSearchMatches: {
        "no service found": "Dienst nicht gefunden",
        "no result found": ({ forWhat }) => `Keine Ergebnisse gefunden für ${forWhat}`,
        "check spelling": `Überprüfen Sie die Schreibweise des Dienstnamens oder versuchen Sie, Ihre Suche zu erweitern.`,
        "go back": "Zurück zu den Hauptdiensten"
    },
    Launcher: {
        sources: ({
            helmChartName,
            helmChartRepositoryName,
            labeledHelmChartSourceUrls
        }) => (
            <>
                Das Helm-Chart{" "}
                {
                    <MaybeLink href={labeledHelmChartSourceUrls.helmChartSourceUrl}>
                        {helmChartName}
                    </MaybeLink>
                }{" "}
                gehört zum Helm-Chart-Repository{" "}
                {
                    <MaybeLink
                        href={labeledHelmChartSourceUrls.helmChartRepositorySourceUrl}
                    >
                        {helmChartRepositoryName}
                    </MaybeLink>
                }
                .
                {labeledHelmChartSourceUrls.dockerImageSourceUrl !== undefined && (
                    <>
                        {" "}
                        Es basiert auf dem Docker-Image{" "}
                        {
                            <MuiLink
                                href={labeledHelmChartSourceUrls.dockerImageSourceUrl}
                                target="_blank"
                            >
                                {helmChartName}
                            </MuiLink>
                        }
                        .
                    </>
                )}
            </>
        ),
        "download as script": "Als Skript herunterladen",
        "api logs help body": ({
            k8CredentialsHref,
            myServicesHref,
            interfacePreferenceHref
        }) => (
            <Markdown
                getLinkProps={({ href }) => {
                    const doOpensNewTab = (() => {
                        switch (href) {
                            case k8CredentialsHref:
                                return true;
                            case myServicesHref:
                                return true;
                            case interfacePreferenceHref:
                                return false;
                            default:
                                return false;
                        }
                    })();

                    return {
                        href,
                        ...(doOpensNewTab ? { target: "_blank", onClick: undefined } : {})
                    };
                }}
            >{`Wir haben die Befehlsleiste so gestaltet, dass Sie die Kontrolle über Ihre Kubernetes-Bereitstellungen übernehmen können.
Was Sie wissen müssen:

#### Was sind diese Helm-Befehle?

Diese Befehle sind die genauen Helm-Befehle, die die Onyxia-API in Ihrem Namen in Ihrem Kubernetes-Namespace ausführen wird.
Dies ermöglicht es Ihnen, zu verstehen, was im Hintergrund passiert, wenn Sie mit der Benutzeroberfläche interagieren.

#### Echtzeit-Aktualisierungen

Wenn Sie mit der Benutzeroberfläche interagieren, werden die Helm-Befehle automatisch aktualisiert, um widerzuspiegeln, was Sie tun.

#### Warum sollte mich das interessieren?

- **Transparenz:** Wir glauben, dass Sie das Recht haben zu wissen, welche Aktionen in Ihrer Umgebung durchgeführt werden.
- **Lernen:** Das Verstehen dieser Befehle kann Einblicke in Kubernetes und Helm geben und Ihr Wissen vertiefen.
- **Manuelle Ausführung:** Sie können diese Befehle in ein Terminal mit Schreibzugriff auf Kubernetes kopieren und einfügen, um den Dienst manuell zu starten.

#### Wie kann ich diese Befehle manuell ausführen?

${
    k8CredentialsHref === undefined
        ? ""
        : "Es gibt zwei Möglichkeiten, diese Befehle auszuführen:  "
}

${
    k8CredentialsHref === undefined
        ? ""
        : `
- **Lokales Terminal:** Gehen Sie zu [\`Mein Konto -> Kubernetes-Tab\`](${k8CredentialsHref}).
  Hier finden Sie die Anmeldeinformationen, die es Ihnen ermöglichen, Befehle in Ihrem Kubernetes-Namespace von Ihrem lokalen Terminal aus auszuführen.
`
}

- Wenn diese Onyxia-Instanz Dienste wie VSCode oder Jupyter anbietet, können Sie ein Terminal in diesen Diensten öffnen und dort Befehle ausführen.
  Für konstruktive oder destruktive Befehle müssen Sie Ihren Dienst mit der Kubernetes-Rolle \`admin\` oder \`edit\` starten.

Durch die manuelle Ausführung des Befehls können Sie den Dienst weiterhin auf der [\`Meine Dienste\`](${myServicesHref}) Seite sehen, als ob er über die Benutzeroberfläche gestartet wurde.

Sie können die Befehlsleiste im [\`Mein Konto -> Benutzeroberfläche Einstellungen Tab\`](${interfacePreferenceHref}) deaktivieren.

Fühlen Sie sich frei, Ihre Kubernetes-Bereitstellungen zu erkunden und die Kontrolle zu übernehmen!
        `}</Markdown>
        ),
        form: "Formular",
        editor: "Texteditor"
    },
    AcknowledgeSharingOfConfigConfirmDialog: {
        "acknowledge sharing of config confirm dialog title":
            "Beachten Sie, Konfigurationen werden geteilt",
        "acknowledge sharing of config confirm dialog subtitle": ({
            groupProjectName
        }) => `Wenn Sie diese Konfiguration speichern,
        wird jedes Mitglied des Projekts ${groupProjectName} in der Lage sein, es zu starten.`,
        "acknowledge sharing of config confirm dialog body": `Obwohl keine persönlichen Informationen automatisch von Onyxia eingefügt wurden,
        achten Sie darauf, keine sensiblen Informationen in der wiederherstellbaren Konfiguration zu teilen.`,
        cancel: "Abbrechen",
        "i understand, proceed": "Ich verstehe, fortfahren"
    },
    AutoLaunchDisabledDialog: {
        ok: "Ok",
        "auto launch disabled dialog title": "Automatisches Starten deaktiviert",
        "auto launch disabled dialog body": (
            <>
                <b>WARNUNG</b>: Möglicherweise versucht jemand, Sie dazu zu verleiten, ein
                zu starten Dienst, der die Integrität Ihres Namespace gefährden könnte.{" "}
                <br />
                Bitte überprüfen Sie die Dienstkonfiguration sorgfältig, bevor Sie sie
                starten. <br />
                Im Zweifelsfall wenden Sie sich bitte an Ihren Administrator.
            </>
        )
    },
    FormFieldWrapper: {
        "reset to default": "Zurücksetzen auf Standardwert"
    },
    ConfigurationTopLevelGroup: {
        global: "global",
        miscellaneous: "Verschiedenes",
        "Configuration that applies to all charts":
            "Konfiguration, die für alle Diagramme gilt",
        "Top level configuration values": "Konfigurationswerte auf oberster Ebene"
    },
    YamlCodeBlockFormField: {
        "not an array": "Ein Array wird erwartet",
        "not an object": "Ein Objekt wird erwartet",
        "not valid yaml": "Ungültiges YAML/JSON"
    },
    TextFormField: {
        "not matching pattern": ({ pattern }) => `Entspricht nicht dem Muster ${pattern}`,
        "toggle password visibility": "Passwortsichtbarkeit umschalten",
        loading: "Laden..."
    },
    FormFieldGroupComponent: {
        add: "Hinzufügen"
    },
    AutoInjectSwitch: {
        tooltip: ({ isAutoInjected }) => (
            <>
                Wenn aktiviert, wird diese Konfiguration automatisch in Ihre Dienste
                injiziert. Sie können sie trotzdem manuell hinzufügen, wenn Sie einen
                Dienst starten – auch wenn diese Option deaktiviert ist.
                <br />
                <br />
                Aktueller Status:{" "}
                <strong>{isAutoInjected ? "aktiviert" : "deaktiviert"}</strong>
            </>
        )
    },
    NumberFormField: {
        "below minimum": ({ minimum }) => `Muss größer oder gleich ${minimum} sein`,
        "not a number": "Keine Zahl",
        "not an integer": "Keine ganze Zahl"
    },
    NoLongerBookmarkedDialog: {
        "no longer bookmarked dialog title": "Nicht gespeicherte Änderungen",
        "no longer bookmarked dialog body":
            "Klicken Sie erneut auf das Lesezeichensymbol, um Ihre gespeicherte Konfiguration zu aktualisieren.",
        ok: "Ok"
    },
    GitCredentialsErrorDialog: {
        title: "Die Git-Zugangsdaten des Dienstes konnten nicht abgerufen werden",
        "popup blocked": ({ forgeName }) =>
            `Ihr Browser hat das Autorisierungsfenster von ${forgeName} blockiert. Erlauben Sie Pop-ups für diese Seite und starten Sie den Dienst erneut.`,
        "authorization cancelled": ({ forgeName }) =>
            `Die Autorisierung bei ${forgeName} wurde abgebrochen. Starten Sie den Dienst erneut, um es noch einmal zu versuchen.`,
        "authorization denied": ({ forgeName }) =>
            `${forgeName} hat die Autorisierung abgelehnt.`,
        "sign in required": ({ forgeName }) =>
            `Ihre ${forgeName}-Sitzung ist abgelaufen. Melden Sie sich unter Mein Konto → Git erneut an und starten Sie den Dienst erneut.`,
        "request failed": ({ forgeName }) =>
            `Die Anfrage an ${forgeName} ist fehlgeschlagen, es wurde nichts gestartet.`,
        ok: "Ok"
    },
    MyService: {
        "page title": ({ helmReleaseFriendlyName }) =>
            `${helmReleaseFriendlyName} Überwachung`
    },
    PodLogsTab: {
        "not necessarily first logs":
            "Dies sind nicht unbedingt die ersten Protokolle, ältere Protokolle könnten gelöscht worden sein",
        "new logs are displayed in realtime":
            "Neue Protokolle werden in Echtzeit angezeigt",
        follow: "Folgen"
    },
    MyServiceButtonBar: {
        back: "Zurück",
        "external monitoring": "Externes Monitoring",
        "helm values": "Helm-Werte",
        reduce: "Reduzieren",
        modify: "Ändern"
    },
    LauncherMainCard: {
        "friendly name": "Personalisierter Name",
        launch: "Starten",
        upgrade: "Aktualisieren",
        "problem with": "Problem mit:",
        cancel: "Abbrechen",
        "copy auto launch url": "URL für automatisches Starten kopieren",
        "copy auto launch url helper": ({
            chartName
        }) => `Kopieren Sie die URL, die es jedem Benutzer dieser Onyxia-Instanz ermöglicht, 
            ein ${chartName} in dieser Konfiguration in ihrem Namespace zu starten`,
        "share the service": "Den Dienst teilen",
        "share the service - explain":
            "Machen Sie den Dienst für Projektmitglieder zugänglich",
        "restore all default": "Konfigurationen zurücksetzen",
        "bookmark button": ({ isBookmarked }) =>
            `${isBookmarked ? "Entfernen" : "Speichern"} Konfiguration`,
        "bookmark button tooltip": ({ myServicesSavedConfigsExtendedLink }) => (
            <>
                Gespeicherte Konfigurationen können schnell von der Seite&nbsp;
                <MuiLink {...myServicesSavedConfigsExtendedLink} target="_blank">
                    Meine Dienste
                </MuiLink>{" "}
                neu gestartet werden
            </>
        ),
        "version select label": "Version",
        "version select helper text": ({
            helmCharName,
            helmRepositoryName,
            labeledHelmChartSourceUrls
        }) => (
            <>
                Version des Helm-Charts{" "}
                {
                    <MaybeLink href={labeledHelmChartSourceUrls.helmChartSourceUrl}>
                        {helmCharName}
                    </MaybeLink>
                }{" "}
                das zum Helm-Chart-Repository{" "}
                {
                    <MaybeLink
                        href={labeledHelmChartSourceUrls.helmChartRepositorySourceUrl}
                    >
                        {helmRepositoryName}
                    </MaybeLink>
                }{" "}
                gehört.
            </>
        ),
        "save changes": "Änderungen speichern",
        "copied to clipboard": "In die Zwischenablage kopiert!",
        "s3 configuration": "S3-Konfiguration",
        "s3 configuration - explain": ({ projectS3ConfigLink }) => (
            <>
                S3-Konfiguration, die für diesen Dienst verwendet werden soll.{" "}
                <MuiLink {...projectS3ConfigLink}>S3-Konfiguration</MuiLink>.
            </>
        )
    },
    Footer: {
        "terms of service": "Nutzungsbedingungen",
        "change language": "Sprache ändern",
        "dark mode switch": "Umschalter für den Dark Mode"
    },
    MyServices: {
        text1: "Meine Dienste",
        text2: "Starten, anzeigen und verwalten Sie schnell Ihre laufenden Dienste.",
        text3: "Es wird empfohlen, Ihre Dienste nach jeder Arbeitssitzung zu löschen.",
        "running services": "Laufende Dienste"
    },
    ClusterEventsDialog: {
        title: "Ereignisse",
        subtitle: (
            <>
                Ereignisse des Kubernetes-Namespace, es ist ein Echtzeit-Feed von{" "}
                <code>kubectl get events</code>
            </>
        ),
        close: "Schließen"
    },
    MyServicesConfirmDeleteDialog: {
        "confirm delete title": "Sind Sie sicher?",
        "confirm delete subtitle":
            "Stellen Sie sicher, dass Ihre Dienste keine nicht gespeicherte Arbeit enthalten.",
        "confirm delete body":
            "Vergessen Sie nicht, Ihren Code auf GitHub oder GitLab zu pushen, bevor Sie fortfahren.",
        "confirm delete body shared services":
            "Achtung, einige Ihrer Dienste sind für andere Projektmitglieder freigegeben.",
        cancel: "Abbrechen",
        confirm: "Ja, löschen"
    },
    MyServicesButtonBar: {
        refresh: "Aktualisieren",
        launch: "Neuer Dienst",
        trash: "Alle löschen",
        "trash my own": "Alle meine Dienste löschen",
        events: "Ereignisse"
    },
    MyServicesCard: {
        service: "Dienst",
        "running since": "Gestartet: ",
        open: "öffnen",
        readme: "readme",
        "reminder to delete services":
            "Denken Sie daran, Ihre Dienste nach Gebrauch zu löschen.",
        status: "Status",
        "container starting": "Container wird gestartet",
        failed: "Fehlgeschlagen",
        "suspend service tooltip": "Den Dienst unterbrechen und Ressourcen freigeben",
        "modify service tooltip": "Den Dienst ändern",
        "resume service tooltip": "Den Dienst fortsetzen",
        suspended: "Ausgesetzt",
        suspending: "Aussetzend",
        "share tooltip - belong to someone else": ({
            projectName,
            ownerUsername,
            focusColor
        }) => (
            <>
                Dieser Dienst wird unter den Mitgliedern des Projekts{" "}
                <span style={{ color: focusColor }}>{projectName}</span>
                von <span style={{ color: focusColor }}>{ownerUsername}</span> geteilt.
            </>
        ),
        "share tooltip - belong to you, shared": ({ projectName, focusColor }) => (
            <>
                Dieser Dienst wird unter den Mitgliedern des Projekts{" "}
                <span style={{ color: focusColor }}>{projectName}</span> geteilt. Klicken
                Sie, um die Freigabe zu beenden.
            </>
        ),
        "share tooltip - belong to you, not shared": ({ projectName, focusColor }) => (
            <>
                Nur Sie können auf diesen Dienst zugreifen. Klicken Sie, um ihn mit den
                Mitgliedern des Projekts{" "}
                <span style={{ color: focusColor }}>{projectName}</span> zu teilen.
            </>
        )
    },
    MyServicesRestorableConfigOptions: {
        edit: "Bearbeiten",
        "copy link": "URL kopieren",
        "remove bookmark": "Lesezeichen entfernen",
        "move down": "Nach unten verschieben",
        "move up": "Nach oben verschieben",
        "move to top": "Ganz nach oben verschieben",
        "move to bottom": "Ganz nach unten verschieben"
    },
    MyServicesRestorableConfig: {
        edit: "Bearbeiten",
        launch: "Starten"
    },
    MyServicesRestorableConfigs: {
        saved: "Gespeichert",
        expand: "Erweitern"
    },
    ReadmeDialog: {
        ok: "Ok",
        return: "Zurück"
    },
    CopyOpenButton: {
        "first copy the password": "Klicken Sie, um das Passwort zu kopieren...",
        "open the service": "Dienst öffnen 🚀"
    },
    MyServicesCards: {
        "running services": "Laufende Dienste"
    },
    NoRunningService: {
        "launch one": "Klicken Sie hier, um einen zu starten",
        "no services running": "Sie haben derzeit keine laufenden Dienste"
    },
    CircularUsage: {
        max: "Max",
        used: "Verwendet",
        "quota card title": ({ what, isLimit }) => {
            const whatTranslated = (() => {
                switch (what) {
                    case "memory":
                        return "RAM";
                    case "cpu":
                        return "CPU";
                    case "storage":
                        return "Speicher";
                    case "count/pod":
                        return "Kubernetes-Pods";
                    case "nvidia.com/gpu":
                        return "Nvidia-GPUs";
                    default:
                        return capitalize(what);
                }
            })();

            return `${whatTranslated} - ${isLimit ? "Limit" : "Angefordert"}`;
        }
    },
    Quotas: {
        "show more": "Mehr anzeigen",
        "resource usage quotas": "Ressourcennutzungsquoten",
        "current resource usage is reasonable":
            "Ihre aktuelle Ressourcennutzung ist angemessen."
    },
    DataExplorer: {
        "page header title": "Daten-Explorer",
        "page header help title":
            "Vorschau Ihrer Parquet- und CSV-Dateien direkt in Ihrem Browser!",
        "page header help content": ({ demoParquetFileLink }) => (
            <>
                Geben Sie einfach die <code>https://</code> oder <code>s3://</code> URL
                einer Daten-Datei ein, um sie zu betrachten.
                <br />
                Die Datei wird nicht vollständig heruntergeladen; ihr Inhalt wird
                gestreamt, während Sie durch die Seiten navigieren.
                <br />
                Sie können einen Permalink zur Datei oder sogar zu einer bestimmten Zeile
                der Datei teilen, indem Sie die URL aus der Adressleiste kopieren.
                <br />
                Nicht sicher, wo Sie anfangen sollen? Probieren Sie diese{" "}
                <MuiLink {...demoParquetFileLink}>Demodatei</MuiLink>!
            </>
        ),
        column: "Spalte",
        density: "Dichte",
        "download file": "Datei herunterladen",
        "resize table": "Größe ändern",
        "unsupported file type": ({ supportedFileTypes }) =>
            `Nicht unterstütztes Datenformat. Unterstützte Typen sind: ${supportedFileTypes.join(", ")}.`,
        "no s3 client":
            "Kein S3-Client konfiguriert. Gehe zu den Einstellungen, um einen für den Explorer zu aktivieren.",
        "unsupported protocol":
            "Nicht unterstützte URL. Unterstützte Protokolle sind https:// und s3://.",
        "https fetch error": "HTTPS-Datei konnte nicht abgerufen werden.",
        "query error": "DuckDB-Abfragefehler."
    },
    UrlInput: {
        load: "Laden",
        reset: "Leeren",
        "data source": "Datenquelle"
    },
    CommandBar: {
        ok: "Ok"
    },
    formattedDate: {
        past1: ({ divisorKey }) => {
            switch (divisorKey) {
                case "now":
                    return "gerade eben";
                case "second":
                    return "vor einer Sekunde";
                case "minute":
                    return "vor einer Minute";
                case "hour":
                    return "vor einer Stunde";
                case "day":
                    return "gestern";
                case "week":
                    return "letzte Woche";
                case "month":
                    return "letzten Monat";
                case "year":
                    return "letztes Jahr";
            }
        },
        pastN: ({ divisorKey }) => {
            switch (divisorKey) {
                case "now":
                    return "gerade eben";
                case "second":
                    return "vor # Sekunden";
                case "minute":
                    return "vor # Minuten";
                case "hour":
                    return "vor # Stunden";
                case "day":
                    return "vor # Tagen";
                case "week":
                    return "vor # Wochen";
                case "month":
                    return "vor # Monaten";
                case "year":
                    return "vor # Jahren";
            }
        },
        future1: ({ divisorKey }) => {
            switch (divisorKey) {
                case "now":
                    return "gerade eben";
                case "second":
                    return "in einer Sekunde";
                case "minute":
                    return "in einer Minute";
                case "hour":
                    return "in einer Stunde";
                case "day":
                    return "morgen";
                case "week":
                    return "nächste Woche";
                case "month":
                    return "nächsten Monat";
                case "year":
                    return "nächstes Jahr";
            }
        },
        futureN: ({ divisorKey }) => {
            switch (divisorKey) {
                case "now":
                    return "gerade eben";
                case "second":
                    return "in # Sekunden";
                case "minute":
                    return "in # Minuten";
                case "hour":
                    return "in # Stunden";
                case "day":
                    return "in # Tagen";
                case "week":
                    return "in # Wochen";
                case "month":
                    return "in # Monaten";
                case "year":
                    return "in # Jahren";
            }
        },
        singular: ({ divisorKey }) => {
            switch (divisorKey) {
                case "second":
                    return "1 Sekunde";
                case "minute":
                    return "1 Minute";
                case "hour":
                    return "1 Stunde";
                case "day":
                    return "1 Tag";
                case "week":
                    return "1 Woche";
                case "month":
                    return "1 Monat";
                case "year":
                    return "1 Jahr";
            }
        },
        plural: ({ divisorKey }) => {
            switch (divisorKey) {
                case "second":
                    return "# Sekunden";
                case "minute":
                    return "# Minuten";
                case "hour":
                    return "# Stunden";
                case "day":
                    return "# Tage";
                case "week":
                    return "# Wochen";
                case "month":
                    return "# Monate";
                case "year":
                    return "# Jahre";
            }
        }
    },
    CopyToClipboardIconButton: {
        "copied to clipboard": "Kopiert!",
        "copy to clipboard": "In die Zwischenablage kopieren"
    },
    CustomDataGrid: {
        "empty directory": "Dieses Verzeichnis ist leer",
        "label rows count": ({ count }) => {
            const plural = count > 1 ? "n" : "";
            return `${count} Element${plural} ausgewählt`;
        },
        "label rows per page": "Elemente pro Seite"
    },
    CustomDataGridToolbarDensitySelector: {
        toolbarDensity: "Dichte",
        toolbarDensityStandard: "Standard",
        toolbarDensityComfortable: "Bequem",
        toolbarDensityCompact: "Kompakt"
    },
    CustomDataGridToolbarColumnsButton: {
        toolbarColumnsLabel: "Spalten"
    },
    DatasetCard: {
        publishedOn: "Veröffentlicht am",
        datasetPage: "Datensatzseite",
        license: "Lizenz:",
        format: "Format",
        size: "Größe",
        distributions: "Distributionen",
        visualize: "Visualisieren",
        unknown: "Unbekannt"
    },
    DataCollection: {
        "page header help title":
            "Geben Sie einfach die https://-URL Ihres DCAT JSON-LD-Schemas ein",
        "page header title": "Datenkatalog",
        "page header help content": ({ demoCatalogLink }) => (
            <>
                Geben Sie einfach die <code>https://</code>-URL eines Datenkatalogs ein,
                um ihn in der Vorschau anzuzeigen.
                <br />
                Sie wissen nicht, wo Sie anfangen sollen? Probieren Sie diesen{" "}
                <MuiLink {...demoCatalogLink}>Demokatalog</MuiLink>!
            </>
        ),
        "https fetch error": "Die HTTPS-Ressource konnte nicht abgerufen werden.",
        "invalid json response": "Die Antwort ist kein gültiges JSON.",
        "json-ld compact error":
            "Die JSON-LD-Antwort konnte nicht kompakt verarbeitet werden.",
        "json-ld frame error": "Die JSON-LD-Antwort konnte nicht gerahmt werden.",
        "datasets parsing error":
            "Die Datensätze des Katalogs konnten nicht analysiert werden."
    },
    S3UriBar: {
        organize: "Organisieren",
        download: "Herunterladen",
        delete: "Löschen",
        duplicate: undefined,
        "move to": undefined,
        rename: undefined,
        explore: "Erkunden..",
        "copy s3 uri": "S3-URI kopieren",
        copied: "Kopiert",
        "copied uri": ({ s3Uri }) => `Kopierte URI: ${s3Uri}`,
        "add to bookmarks": "Zu Lesezeichen hinzufügen",
        "delete from bookmarks": "Aus Lesezeichen entfernen",
        "pinned storage location": "Angehefteter Speicherort",
        share: "Teilen",
        "request files": "Dateien anfordern",
        "make public": "Öffentlich machen",
        "make private": "Privat machen",
        "edit s3 uri": "S3-URI bearbeiten",
        prefix: "Präfix",
        "admin bookmark": "Admin-Lesezeichen",
        bookmark: "Lesezeichen",
        object: "Objekt",
        public: "Öffentlich",
        "go to s3 uri": ({ s3Uri, isPublic }) =>
            `${isPublic ? "Öffentlich. " : ""}Zu ${s3Uri} gehen`,
        "s3 uri": "S3 URI",
        "edit from s3 root": "Ab S3-Wurzel bearbeiten",
        "edit object key": "Objektschlüssel bearbeiten",
        "object key": "Objektschlüssel",
        "upload files": "Dateien hochladen",
        "create new folder": "Neuen Ordner erstellen",
        "directory actions": ({ s3Uri, isPublic }) =>
            `${isPublic ? "Öffentlich. " : ""}Ordneraktionen für ${s3Uri}`,
        listing: "Auflistung..."
    }
};
