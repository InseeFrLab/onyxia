import type { Translations } from "../types";
import MuiLink from "@mui/material/Link";
import { Markdown } from "ui/shared/Markdown";
import { Icon } from "onyxia-ui/Icon";
import { getIconUrlByName } from "lazy-icons";
import { capitalize } from "tsafe/capitalize";
import { MaybeLink } from "ui/shared/MaybeLink";

export const translations: Translations<"nl"> = {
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
        profile: "Profiel",
        git: "Git",
        k8sCodeSnippets: "Verbinding met Kubernetes",
        "user-interface": "Interfacemodi",
        text1: "Mijn account",
        text2: "Toegang tot uw accountgegevens.",
        text3: "Uw gebruikersnamen, e-mails, wachtwoorden en persoonlijke toegangstokens die direct verbonden zijn aan uw diensten configureren.",
        "personal tokens tooltip": 'Of "token" in het Engels.',
        vault: "Vault",
        ai: "AI"
    },
    AccountProfileTab: {
        "account id": "Account-ID",
        "account id helper":
            "Je ontastbare identificaties die gekoppeld zijn aan de identiteit waarmee je inlogt op het platform",
        "user id": "Gebruikers-ID",
        email: "E-mail",
        "account management": "Accountbeheer"
    },
    UserProfileForm: {
        "customizable profile": "Aanpasbaar profiel",
        "customizable profile helper":
            "Nuttige informatie voor de automatische configuratie van uw diensten",
        save: "Opslaan",
        restore: "Herstellen"
    },
    ConfirmNavigationDialog: {
        "you have unsaved changes": "Je hebt niet-opgeslagen wijzigingen!",
        cancel: "Annuleren",
        "continue without saving": "Doorgaan zonder op te slaan"
    },
    AccountGitTab: {
        "no git forges":
            "Nog geen Git-forge. Voeg je account op gitlab.com, github.com of een andere forge toe om vanuit je services te clonen en te pushen.",
        "add git forge": "Een nieuw eigen Git-profiel toevoegen",
        "git forges title": "Git-profielen",
        "unreadable config title": "Uw Git-instellingen zijn onleesbaar",
        "unreadable config":
            "Uw opgeslagen Git-instellingen zijn beschadigd. Herstellen verwijdert uw opgeslagen persoonlijke toegangstokens en de forges die u hebt toegevoegd.",
        "reset config": "Herstellen",
        "loading failed title": "Git-forges niet beschikbaar",
        "loading failed": "Uw Git-forges konden niet worden geladen.",
        retry: "Opnieuw proberen",
        "git profiles subtitle":
            "Verbind en beheer je Git-accounts om bij het starten van services toegang te hebben tot je repository's. Bij een nieuwe sessie kan opnieuw aanmelden nodig zijn."
    },
    AddGitForgeDialog: {
        "bitbucket token hint":
            "Maak een API-token met scopes voor Bitbucket aan, met read:user:bitbucket, read:workspace:bitbucket, read:repository:bitbucket en write:repository:bitbucket.",
        title: "Nieuw Git-profiel toevoegen",
        close: "Sluiten",
        intro: ({ forgeName }) =>
            `Je token wordt gecontroleerd bij ${forgeName} en daarna doorgegeven aan je services zodat ze kunnen clonen en pushen.`,
        "forge section title": "Git-forge",
        "forge section subtitle": "Kies de forge waar je werk wordt gehost.",
        "create a token": ({ forgeName }) => `Token aanmaken op ${forgeName}`,
        "forgejo cors hint":
            "De instantie moet cross-origin-verzoeken toestaan ([cors] ENABLED = true in de configuratie).",
        "display name": "Eigen naam opgeven",
        "personal access token": "Persoonlijk toegangstoken",
        "personal access token hint":
            "Het heeft leestoegang tot je profiel nodig en lees- en schrijftoegang tot je repositories.",
        "error title": "De forge kon niet worden toegevoegd",
        "invalid url": "Geen geldige URL, bijv. https://gitlab.com",
        "already configured": "Deze forge staat al in je lijst.",
        "personal access token rejected":
            "De forge heeft dit token geweigerd, controleer het en de rechten ervan.",
        "forge unreachable":
            "De forge is niet bereikbaar. Controleer de URL en het type; een Forgejo-instantie moet CORS toestaan.",
        "save failed":
            "Het token is geaccepteerd maar kon niet worden opgeslagen, probeer het opnieuw.",
        cancel: "Annuleren",
        checking: "Controleren…",
        "personal access token required":
            "Een andere forge of URL vereist een nieuw token.",
        "manage title": "Git-profielen beheren",
        "forge selector aria label": "Git-profiel",
        "custom profile": "Eigen Git-profiel",
        "provided by your organization": "Aangeboden door je organisatie",
        "delete profile": "Profiel verwijderen",
        "remove token": "Token verwijderen",
        "save changes": "Wijzigingen opslaan",
        "forge placeholder": "Bijvoorbeeld: GitLab",
        "instance label": "Git-instantie",
        "self-hosted instance": "Zelfgehoste instantie",
        "url placeholder": "Voer de URL van je Git-server in.",
        "token placeholder": "Plak je toegangstoken",
        authenticate: "Authenticeren"
    },
    ConfirmGitForgeRemovalDialog: {
        "dialog title": ({ forgeName }) => `${forgeName} verwijderen?`,
        "dialog body": ({ forgeName }) =>
            `De forge en je opgeslagen token worden verwijderd. Het token zelf bestaat nog op ${forgeName}: trek het daar in als je het niet meer nodig hebt.`,
        cancel: "Annuleren",
        "remove forge": "Verwijderen"
    },
    GitForgeCard: {
        "token expires on": ({ date }) => `Het token verloopt op ${date}`,
        "token expires soon": ({ date }) =>
            `Je token verloopt binnenkort, op ${date}: vervang het om onderbrekingen te voorkomen.`,
        "added by you": "Eigen Git-profiel",
        "remove forge failed": "De forge kon niet worden verwijderd.",
        "add a token": "Toegangstoken toevoegen",
        "personal access token rejected": "Je toegangstoken is niet meer geldig.",
        "session expired": "Uw sessie is verlopen, meld u opnieuw aan.",
        "loading failed": "De forge kon niet worden bereikt.",
        "sign in": "Aanmelden",
        "sign in again": "Opnieuw verbinden",
        "sign out": "Afmelden",
        "popup blocked":
            "Het aanmeldvenster is geblokkeerd: sta pop-ups toe voor deze site en probeer het opnieuw.",
        "sign in cancelled": "Het aanmeldvenster is gesloten voordat het klaar was.",
        "sign in denied": "De toegang is geweigerd door de forge.",
        "sign in failed": "Aanmelden mislukt.",
        "sign out failed": "Afmelden mislukt.",
        "revoke on forge": ({ forgeName }) =>
            `Uw ${forgeName}-account is losgekoppeld. Om de toegang volledig in te trekken, gaat u naar uw geautoriseerde applicaties op ${forgeName}:`,
        "grant scope conflict": ({ forgeName }) =>
            `Er bestaat al een autorisatie op ${forgeName} met andere rechten.`,
        "revoke previous grant": ({ forgeName }) =>
            `Trek die autorisatie in op ${forgeName} en meld u daarna opnieuw aan:`,
        "authorized applications": "geautoriseerde applicaties",
        checking: "Controleren…",
        replace: "Toegangstoken vervangen",
        cancel: "Annuleren",
        "remove failed": "Het token kon niet worden verwijderd.",
        "token rejected": "Dit token is geweigerd door de forge, er is niets opgeslagen.",
        "token check failed":
            "Het token kon niet worden gecontroleerd, probeer het opnieuw.",
        "provided by your organization": "Aangeboden door je organisatie",
        "connected as": "Verbonden als:",
        "server url": "Server-URL:",
        "not connected": "Niet verbonden.",
        manage: "Beheren",
        "chip connected": "Verbonden",
        "chip connection required": "Verbinding vereist",
        "chip reconnect required": "Opnieuw verbinden vereist",
        "chip connection error": "Verbindingsfout",
        "chip sign in required": "Aanmelding vereist",
        "no account connected": "Geen account verbonden.",
        "no account": "Geen account.",
        "new access token": "Nieuw toegangstoken van je forge",
        "access token": "Toegangstoken",
        "generate a new token": "Een nieuw token genereren",
        "confirm access token": "Toegangstoken bevestigen"
    },
    AccountKubernetesTab: {
        "credentials section title": "Verbind met de Kubernetes-cluster",
        "credentials section helper":
            "Inloggegevens om direct te communiceren met de Kubernetes API-server.",
        "init script section title": "Shell-script",
        "init script section helper": ({ installKubectlUrl }) => (
            <>
                Dit script maakt het mogelijk om kubectl of helm op je lokale machine te
                gebruiken. <br />
                Om het te gebruiken,{" "}
                <MuiLink href={installKubectlUrl} target="_blank">
                    installeer gewoon kubectl op je machine
                </MuiLink>{" "}
                en voer het script uit door het te kopiëren en plakken in je terminal.
                <br />
                Nadat je dit hebt gedaan, kun je bevestigen dat het werkt door het
                commando&nbsp;
                <code>kubectl get pods</code> of <code>helm list</code> uit te voeren
            </>
        ),
        "expires in": ({ howMuchTime }) =>
            `Deze inloggegevens zijn geldig voor de komende ${howMuchTime}`
    },
    AccountAiTab: {
        "ai providers title": "AI-providers",
        "default model": "Kies een standaardmodel",
        retry: "Opnieuw proberen",
        "provided by organization": "Aangeboden door uw organisatie",
        manage: "Beheren",
        "custom providers section title": "Aangepaste AI-providers",
        "add custom ai provider": "Aangepaste AI-provider toevoegen",
        "save failed": "Kan uw wijzigingen niet opslaan.",
        "save failed details":
            "Uw wijzigingen blijven op deze pagina bewaard. Probeer het zo opnieuw.",
        "gateway error": "Kan de AI-gateway niet initialiseren.",
        "gateway error details": "Controleer uw verbinding en probeer het opnieuw.",
        "unreadable config title": "Uw AI-configuratie kan niet worden gelezen.",
        "unreadable config":
            "Opnieuw instellen verwijdert uw eigen providers, API-sleutels en modelselecties.",
        "reset config": "Mijn AI-configuratie opnieuw instellen"
    },
    ConfirmCustomProviderDeletionDialog: {
        "dialog title": "Deze aangepaste AI-provider verwijderen",
        "dialog body":
            "Hiermee worden de provider en de in je browser opgeslagen inloggegevens permanent verwijderd. Deze actie kan niet ongedaan worden gemaakt.",
        cancel: "Annuleren",
        "delete provider": "Provider verwijderen"
    },
    ProviderValueField: {
        copy: "Kopiëren",
        copied: "Gekopieerd"
    },
    ProviderCard: {
        connected: "Verbonden",
        "setup required": "Configuratie vereist",
        "connection error": "Verbindingsfout"
    },
    ModelsSelection: {
        "model label": "Model",
        "no models available": "Geen modellen beschikbaar",
        "no matching models": "Geen overeenkomende modellen",
        "deselect all": "Alles deselecteren",
        "more models": ({ count }) => `+${count} modellen`
    },
    ManageProvidersDialog: {
        "dialog title": "Providers beheren",
        "close aria label": "Sluiten",
        "provider selector aria label": "Provider",
        "documentation title": "Documentatie",
        "connection details title": "Verbindingsgegevens",
        "connection details helper":
            "Bekijk en beheer hoe Onyxia verbinding maakt met deze provider.",
        "manage models title": "Modellen beheren",
        "manage models helper": "Kies de modellen die beschikbaar zijn in je diensten.",
        "api base url": "API-basis-URL",
        "api key": "API-sleutel",
        "refresh credentials": "Inloggegevens vernieuwen",
        "test connection": "Verbinding testen",
        "delete provider": "Provider verwijderen",
        cancel: "Annuleren",
        "save changes": "Wijzigingen opslaan",
        "save failed": "Kan uw wijzigingen niet opslaan.",
        "save failed details":
            "Uw wijzigingen blijven op deze pagina bewaard. Probeer het zo opnieuw.",
        "api-key not provided": "API-sleutel vereist.",
        "api-key not provided details":
            "Deze provider heeft uw eigen API-sleutel nodig voordat hij gebruikt kan worden.",
        "connection failed": "Verbinding mislukt.",
        "connection failed details": "Controleer uw inloggegevens of het endpoint."
    },
    CustomProviderFormDialog: {
        "invalid name": "Kies een unieke providernaam zonder schuine streep (/).",
        "invalid api base": "Voer een geldige HTTP(S)-URL in.",
        "deepseek provider option": "DeepSeek",
        "add custom provider title": "Aangepaste AI-providers",
        "custom provider section title": "Aangepaste AI-providers",
        "custom provider label field": "Label",
        "custom provider type field": "API-protocol",
        "openai provider option": "OpenAI (native)",
        "openai compatible provider option": "OpenAI-compatibel",
        "mistral provider option": "Mistral (native)",
        "anthropic provider option": "Anthropic (native)",
        "credentials section title": "Providerreferenties",
        "credentials section subtitle":
            "Voer uw referenties in. Ze worden in uw browser opgeslagen.",
        "custom provider api base field": "API-basis-URL",
        "custom provider api key field": "API-sleutel",
        "verification section title": "Modellen verifiëren en laden",
        "verification section subtitle":
            "Verifieer uw referenties en ontdek automatisch de beschikbare modellen.",
        "provider test": "Verbinding testen",
        "provider testing": "Verbinding testen...",
        "provider test success":
            "Verbinding geslaagd. De provider is klaar voor gebruik.",
        "provider save": "Toevoegen",
        "provider cancel": "Annuleren",
        "close aria label": "Sluiten",
        "submission error": "Kan deze provider niet opslaan.",
        "submission error details": "Probeer het zo opnieuw.",
        "provider test error": "Verbinding mislukt.",
        "provider test error details": "Controleer uw inloggegevens of het endpoint."
    },
    AccountVaultTab: {
        "credentials section title": "Gebrukersnamen Vault",
        "credentials section helper": ({ vaultDocHref, mySecretLink }) => (
            <>
                <MuiLink href={vaultDocHref} target="_blank">
                    Vault
                </MuiLink>{" "}
                is het systeem waarin &nbsp;
                <MuiLink {...mySecretLink}>uw geheimen</MuiLink> worden opgeslagen.
            </>
        ),
        "init script section title": "Vault gebruiken vanuit uw terminal",
        "init script section helper": ({ vaultCliDocLink }) => (
            <>
                Download of kopieer de <code>ENV</code> -om uw{" "}
                <MuiLink href={vaultCliDocLink} target="_blank">
                    lokale Vault CLI
                </MuiLink>{" "}
                in te stellen.
            </>
        ),
        "expires in": ({ howMuchTime }) => `Het token vervalt in ${howMuchTime}`
    },
    AccountUserInterfaceTab: {
        title: "De interfacemodus configureren",
        "enable dark mode": "Donkere modus activeren",
        "dark mode helper":
            "Thema van de interface met weinig licht en donkere achtergrond.",
        "enable beta": "Modus beta-tester activeren",
        "beta mode helper":
            "Voor geavanceerde configuratie en functionaliteiten van het platform.",
        "enable dev mode": "Modus ontwikkelaar activeren",
        "dev mode helper": "Functionaliteiten in ontwikkeling activeren",
        "Enable command bar": "Schakel opdrachtbalk in",
        "Enable command bar helper": ({ imgUrl }) => (
            <>
                De{" "}
                <MuiLink href={imgUrl} target="_blank">
                    opdrachtbalk
                </MuiLink>{" "}
                geeft je inzicht in de commando's die namens jou worden uitgevoerd wanneer
                je met de UI interageert.
            </>
        )
    },
    SettingField: {
        "copy tooltip": "Kopiëren naar klembord",
        language: "Taal wijzigen",
        "service password": "Standaard service wachtwoord",
        "service password helper text": ({ groupProjectName }) => (
            <>
                Dit is het standaardwachtwoord dat wordt gebruikt om uw draaiende diensten
                te beschermen. <br />
                Wanneer u een dienst start, wordt het wachtwoordveld in het
                beveiligingstabblad automatisch ingevuld met dit wachtwoord. <br />
                Door te klikken op het{" "}
                <Icon size="extra small" icon={getIconUrlByName("Refresh")} /> icoon wordt
                een nieuw willekeurig wachtwoord gegenereerd. Wees u er echter van bewust
                dat het niet het wachtwoord voor diensten die al draaien zal bijwerken.{" "}
                <br />
                Het service wachtwoord is wat Onyxia u laat kopiëren naar uw klembord
                voordat u toegang krijgt tot een draaiende dienst. <br />
                {groupProjectName !== undefined && (
                    <>
                        Let op: dit wachtwoord wordt gedeeld met alle leden van het
                        project ({groupProjectName}).
                    </>
                )}
            </>
        ),
        "not yet defined": "Niet gedefinieerd",
        "reset helper dialogs": "Instructievensters opnieuw initialiseren",
        reset: "Opnieuw initialiseren",
        "reset helper dialogs helper text":
            "De berichtvensters waarvan u heeft gevraagd ze niet meer weer te geven, opnieuw initialiseren"
    },
    ConfirmBucketCreationAttemptDialog: {
        "bucket does not exist title": ({ bucket }) => `De bucket ${bucket} bestaat niet`,
        "bucket does not exist body": "Wil je proberen hem nu aan te maken?",
        no: "Nee",
        yes: "Ja",
        "success title": "Gelukt",
        "failed title": "Mislukt",
        "success body": ({ bucket }) => `Bucket ${bucket} is succesvol aangemaakt.`,
        "failed body": ({ bucket }) => `Aanmaken van ${bucket} is mislukt.`,
        ok: "Ok"
    },
    ConfirmOverwriteDialog: {
        "dialog title": "Bestand bestaat al",
        "dialog body": "Wil je het bestaande bestand overschrijven?",
        "no, keep the existing file": "Nee, bestaand bestand behouden",
        "yes, overwrite": "Ja, overschrijven"
    },
    ConfirmCustomS3ConfigDeletionDialog: {
        "dialog title": "Verwijderen van aangepaste S3-configuratie bevestigen?",
        cancel: "Annuleren",
        yes: "Ja"
    },
    DisplayErrorDialog: {
        error: "Fout",
        ok: "Ok"
    },
    S3Explorer: {
        "page header title": "Gegevensopslag",
        "no profile title": "Verbind je objectopslag",
        "no profile description":
            "Maak een S3-profiel om verbinding te maken met je opslag en je bestanden te verkennen.",
        "create profile": "Profiel maken",
        back: "Terug",
        refresh: "Vernieuwen",
        upload: "Uploaden",
        "create new folder": "Nieuwe map maken",
        "download file": "bestand downloaden"
    },
    S3FileRequest: {
        "page title": "Gevraagde bestanden uploaden",
        "page description":
            "Iemand heeft deze beveiligde link gedeeld, zodat je bestanden rechtstreeks naar diens opslagruimte kunt sturen.",
        "s3 server destination": "Je uploadt naar deze S3-server:",
        "s3 location destination": "Op deze locatie:",
        "expires on": ({ date }) => `Deze link verloopt op ${date}`,
        "link expired": "Deze uploadlink is verlopen",
        "link expired description":
            "Vraag de persoon die de link met je heeft gedeeld om een nieuwe link te maken.",
        "drop files": "Sleep je bestanden hierheen",
        "drop files active": "Zet je bestanden neer om ze te uploaden",
        "drop files hint": "Het uploaden begint zodra je de bestanden selecteert.",
        "choose files": "Bestanden kiezen",
        "all files uploaded": "Je bestanden zijn verzonden",
        "all files uploaded description":
            "Je kunt deze pagina sluiten of meer bestanden toevoegen zolang de link geldig is.",
        "uploads title": "Je uploads",
        uploading: ({ percent }) => `Uploaden · ${percent}%`,
        uploaded: "Geüpload",
        "upload failed": "Upload mislukt",
        "cancel upload": "Upload annuleren",
        "retry upload": "Upload opnieuw proberen"
    },
    S3ShareObjectDialogContainer: {
        "dialog title": "Object delen"
    },
    S3FileRequestCreationDialogContainer: {
        "dialog title": "Bestanden aanvragen"
    },
    S3SharePrefixDialogContainer: {
        "dialog title": "Map delen"
    },
    S3BookmarksBar: {
        "s3 bookmarks aria label": "S3-bladwijzers",
        "show more bookmarks": "Meer bladwijzers tonen"
    },
    S3BookmarkItem: {
        "open bookmark": "Bladwijzer openen",
        "open bucket": "Bucket openen",
        "bookmark actions": "Bladwijzeracties",
        rename: "Naam wijzigen",
        delete: "Verwijderen",
        "rename bookmark": "Bladwijzer hernoemen",
        "delete bookmark": "Bladwijzer verwijderen"
    },
    S3BookmarksEntryPointList: {
        "s3 bookmark entry points aria label": "S3-bladwijzeringangen",
        bookmarks: "Bladwijzers",
        "no bookmarks yet": "Nog geen bladwijzers.",
        "storage locations": "Opslaglocaties"
    },
    S3DialogCopyField: {
        "generating url": "URL wordt gegenereerd...",
        copy: "Kopiëren",
        copied: "Gekopieerd"
    },
    S3DialogItemSummary: {
        public: "Openbaar"
    },
    S3ProfileSelect: {
        "select s3 profile aria label": "S3-profiel selecteren",
        "profile settings aria label": "Profielinstellingen",
        "s3 profiles aria label": "S3-profielen",
        "new s3 profile": "Nieuw S3-profiel"
    },
    S3SelectionActionBar: {
        duplicate: undefined,
        "move to": undefined,
        rename: undefined,
        "more actions": "Meer acties",
        "request files": "Bestanden aanvragen",
        download: "Downloaden",
        delete: "Verwijderen",
        "copy s3 uri": "S3-URI kopiëren",
        copied: "Gekopieerd",
        "copy s3 uri tooltip": ({ s3UriStr }) => `Kopiëren "${s3UriStr}"`,
        "add to bookmarks": "Toevoegen aan bladwijzers",
        "delete from bookmarks": "Verwijderen uit bladwijzers",
        share: "Delen",
        "make public": "Openbaar maken",
        "make private": "Privé maken",
        "one selected": "1 geselecteerd",
        "many selected": ({ count }) => `${count} geselecteerd`,
        "clear selection": "Selectie wissen"
    },
    ConfirmAbortUploadDialog: {
        "dialog title": "Upload annuleren?",
        "dialog body": "Je upload is nog niet voltooid. Wil je de upload annuleren?",
        "continue upload": "Upload voortzetten",
        "cancel upload": "Upload annuleren"
    },
    S3Uploads: {
        "uploading count": ({ count }) =>
            `Bezig met uploaden van ${count} item${count === 1 ? "" : "s"}...`,
        "upload count": ({ count }) => `${count} upload${count === 1 ? "" : "s"}`,
        "expand uploads": "Uploads uitklappen",
        "collapse uploads": "Uploads inklappen",
        "close uploads": "Uploads sluiten",
        "uploading status": "Bezig met uploaden...",
        completed: "Voltooid",
        error: "Fout",
        "uploaded size of total size": ({ uploadedSize, totalSize }) =>
            `${uploadedSize} van ${totalSize}`,
        of: "van",
        "open uploaded directory": "Geüploade map openen",
        "cancel upload": "Upload annuleren",
        "retry upload": "Upload opnieuw proberen"
    },
    CustomNoRowsOverlay: {
        "no rows": "Geen rijen"
    },
    DataTextEditor: {
        "not a valid format": ({ format }) => `Geen geldige indeling: ${format}`,
        format: "Indeling",
        "all defaults": "Alle standaardwaarden",
        schema: "Schema"
    },
    JsonSchemaDialog: {
        "json schema": "JSON-schema",
        ok: "Ok"
    },
    GitRepositoryFormField: {
        "connect a forge to use your repositories":
            "Verbind een Git-forge om je repositories te gebruiken:",
        "connect another forge": "Ook verbinden:",
        "fix in account": "Oplossen in Mijn account",
        "mode forges": "Mijn repository's",
        "mode url": "Git-URL",
        "repository placeholder": "Repositories of Git-URL",
        "repository url": "Repository-URL",
        "url anonymous":
            "Niet op een verbonden Git-forge: gekloond zonder authenticatie, de repository moet openbaar zijn.",
        "url with credentials":
            "Verwijder de gebruikersnaam en het token uit de url: ze zouden met de startconfiguratie worden opgeslagen. Verbind in plaats daarvan de Git-forge.",
        "more repositories": "Meer repositories tonen",
        branch: "Branch",
        "no branch found": "Geen branch gevonden, de ingevoerde wordt gebruikt",
        "no branch suggestion":
            "Geen suggesties voor deze repository, typ de branch of laat leeg voor de standaardbranch.",
        "recent repositories": "Recent actieve repositories, selecteer er een",
        "matching repositories": "Overeenkomende repositories, selecteer er een",
        "no repository found": "Geen repository gevonden",
        "search failed":
            "De repositories konden niet worden opgehaald, controleer de verbinding in Mijn account > Git.",
        "forge not connected":
            "Deze repository staat op een Git-forge waarmee u niet verbonden bent: de dienst heeft er geen inloggegevens voor.",
        "no forge connected": "Geen Git-forge verbonden.",
        "connect a forge": "Verbind er een in Mijn account",
        optional: "Optioneel",
        "repositories unavailable": "Repository's niet beschikbaar",
        "repositories unavailable hint":
            "Maak opnieuw verbinding of kies een ander Git-profiel om je repositories te laden.",
        "git profile": "Git-profiel",
        search: "Zoeken",
        "connected as": ({ username }) => `Verbonden als @${username}`,
        "sign in": "Aanmelden",
        reconnect: "Opnieuw verbinden",
        "try again": "Opnieuw proberen",
        "open account": "Mijn account openen",
        manage: "Beheren",
        "connect your account title": "Verbind je Git-account",
        "connect your account":
            "Meld je aan om je repositories te bekijken en te kiezen.",
        "connect your account with a token":
            "Voeg een persoonlijk toegangstoken toe in Mijn account om je repositories te bekijken.",
        "reconnect title": ({ forgeName }) => `Opnieuw verbinden met ${forgeName}`,
        "session ended": ({ forgeName }) =>
            `Je ${forgeName}-sessie is verlopen. Maak opnieuw verbinding om je repositories te openen.`,
        "authentication failed": "Authenticatie mislukt",
        "clear repository": "Repository wissen",
        "select a branch": "Kies een branch"
    },
    SelectFormField: {
        "empty string": "(Lege tekenreeks)"
    },
    CreateOrRenameBookmarkDialog: {
        "dialog title": "Bladwijzernaam",
        "add dialog title": "Deze locatie aan bladwijzers toevoegen",
        "rename dialog title": "Bladwijzer hernoemen",
        "dialog subtitle": "Sla deze S3-locatie op zodat je er later sneller bij kunt.",
        "bookmarkName textField label": "Naam",
        "bookmarkName textField empty error": "De bladwijzernaam mag niet leeg zijn",
        "copy s3 uri aria label": "S3-URI kopiëren",
        cancel: "Annuleren",
        ok: "Ok",
        "add to bookmarks": "Aan bladwijzers toevoegen",
        "rename bookmark": "Bladwijzer hernoemen"
    },
    DirectoryCreationDialog: {
        "dialog title": "Map aanmaken",
        "dialog subtitle": "Maak een mapachtig prefix aan op deze locatie",
        "dialog body":
            "S3 slaat mappen niet op als echte objecten. Deze actie opent alleen een nieuw prefixsegment vanaf de huidige locatie, zodat je er objecten onder kunt uploaden. De map verschijnt zodra er minstens één object met dit prefix bestaat; lege mappen bestaan niet in S3.",
        "folderName textField label": "Mapnaam",
        "folderName textField empty error": "De mapnaam mag niet leeg zijn",
        "folderName textField duplicate error": "De mapnaam bestaat al",
        cancel: "Annuleren",
        "create folder": "Map aanmaken"
    },
    MakePrefixPublicDialog: {
        "dialog title": "Prefix openbaar maken",
        "make public dialog title": "Deze prefix openbaar maken?",
        "make private dialog title": "Deze prefix privé maken?",
        "make public dialog body main":
            "Alle bestanden in deze prefix zijn toegankelijk voor iedereen met een link, inclusief huidige en toekomstige inhoud.",
        "make public dialog body alternative":
            "Maak in plaats daarvan een deellink als je specifieke bestanden wilt delen of toegang in de tijd wilt beperken.",
        "make private dialog body main":
            "Alle bestanden in deze prefix zijn toegankelijk voor iedereen met een link, inclusief huidige en toekomstige inhoud. Door deze prefix privé te maken wordt openbare toegang verwijderd.",
        "make private dialog body alternative":
            "Maak in plaats daarvan een deellink als je specifieke bestanden wilt delen of toegang in de tijd wilt beperken.",
        "dialog body": ({ s3Uri, s3UriClassName }) => (
            <>
                Je staat op het punt <span className={s3UriClassName}>{s3Uri}</span>{" "}
                openbaar te maken. Iedereen kan alle huidige en toekomstige objecten in
                deze prefix weergeven en downloaden.
                <br />
                <br />
                Downloadlinks die je deelt voor objecten in deze prefix verlopen nooit.
            </>
        ),
        cancel: "Annuleren",
        "make public": "Openbaar maken",
        "make private": "Privé maken"
    },
    S3ExplorerMainView: {
        duplicate: undefined,
        "move to": undefined,
        rename: undefined,
        "more actions": "Meer acties",
        "request files": "Bestanden aanvragen",
        "create prefix dialog title": "Prefix aanmaken",
        "create prefix dialog subtitle":
            "Maak een nieuwe prefix aan binnen de huidige S3-locatie.",
        "prefix name field label": "Prefixnaam",
        "prefix name empty error": "De prefixnaam mag niet leeg zijn.",
        cancel: "Annuleren",
        "create prefix": "Prefix aanmaken",
        "delete selection dialog title": "Selectie verwijderen",
        "delete selection dialog subtitle":
            "Deze actie verwijdert de geselecteerde items permanent.",
        "delete selection dialog body": ({ count }) =>
            `Je staat op het punt ${count} geselecteerd${count > 1 ? "e items" : " item"} te verwijderen. Het verwijderen van een prefix verwijdert ook alles erin.`,
        delete: "Verwijderen",
        share: "Delen",
        download: "Downloaden",
        "copy s3 uri": "S3-URI kopiëren",
        copied: "Gekopieerd",
        "copy s3 uri tooltip": ({ s3UriStr }) => `Kopiëren "${s3UriStr}"`,
        "add to bookmarks": "Aan bladwijzers toevoegen",
        "delete from bookmarks": "Uit bladwijzers verwijderen",
        "make public": "Openbaar maken",
        "make private": "Privé maken",
        folder: "Map",
        object: "Object",
        "folder is public": "Map is openbaar",
        "folder is private": "Map is privé",
        today: "Vandaag",
        yesterday: "Gisteren",
        "access denied": "Toegang geweigerd",
        "bucket not found": "Bucket niet gevonden",
        "CORS error": "CORS-fout",
        error: "Fout",
        "access denied description":
            "Je hebt geen toestemming om deze S3-locatie weer te geven.",
        "bucket not found description":
            "De gevraagde bucket bestaat niet of is niet bereikbaar met het huidige profiel.",
        "CORS error description": ({ bucket, origin }) =>
            `Bucket '${bucket}' is niet toegankelijk vanaf ${origin}. Het CORS-beleid van de bucket staat mogelijk geen verzoeken van deze website toe. Werk de S3-CORS-configuratie bij om deze oorsprong toe te staan en probeer het opnieuw.`,
        "select item": ({ itemName }) => `Selecteer ${itemName}`,
        "select all items": "Alle items selecteren",
        public: "Openbaar",
        deleting: "Bezig met verwijderen...",
        uploading: "Bezig met uploaden",
        "drag and drop to import files": "Sleep bestanden hierheen om ze te importeren",
        "go back": "Terug",
        "no objects found": "Geen objecten gevonden",
        "no objects found description": ({ s3UriStr }) =>
            `Er zijn geen objecten waarvan de sleutel begint met "${s3UriStr}".`,
        "this prefix is empty": "Deze prefix is leeg",
        "empty prefix description":
            "Upload bestanden of maak een map om deze locatie te vullen.",
        "empty prefix upload description":
            "Kies hoe bestanden hier moeten worden toegevoegd.",
        "upload files": "Bestanden uploaden",
        "upload files from device description":
            "Selecteer bestanden op je computer om ze hier te uploaden.",
        "create upload link": "Uploadlink maken",
        "create upload link description":
            "Maak een deelbare link waarmee iemand anders hier bestanden kan uploaden.",
        "drop files here hint": "Sleep bestanden ergens in dit gebied om ze te uploaden.",
        "new folder": "Nieuwe map",
        name: "Naam",
        "last modified": "Laatst gewijzigd",
        size: "Grootte"
    },
    S3ShareObjectDialog: {
        "generating public URL": "Openbare URL genereren...",
        "copy public URL aria label": "Openbare URL kopiëren",
        "signed URL with limited validity period":
            "Ondertekende URL met beperkte geldigheidsduur",
        "signed link validity aria label": "Geldigheidsduur van de ondertekende link",
        "generating signed URL": "Ondertekende URL genereren...",
        "copy signed URL aria label": "Ondertekende URL kopiëren",
        "public sharing note":
            "Iedereen met de URL heeft toegang tot dit object. De link verloopt nooit omdat het object in een openbare prefix staat.",
        "signed URL expiration note":
            "Maak een bovenliggende prefix van dit object openbaar om een URL te delen die niet verloopt.",
        "validity duration one hour": "1 uur",
        "validity duration one day": "1 dag",
        "validity duration one week": "1 week",
        "selected duration": "de geselecteerde duur"
    },
    S3FileRequestCreationDialog: {
        description:
            "Deel deze link met iedereen, ook met iemand zonder account op deze Onyxia-instantie, zodat diegene bestanden vanaf een computer rechtstreeks naar deze map kan uploaden.",
        "overwrite warning":
            "Bestanden die via deze link worden geüpload, worden rechtstreeks in deze map opgeslagen. Als een geüpload bestand dezelfde naam en hetzelfde pad heeft als een bestaand bestand, wordt het bestaande bestand vervangen.",
        "create empty folder instead": "Maak in plaats daarvan een lege map",
        "link settings": "Linkinstellingen",
        "link expires after": "Link verloopt na",
        "link validity aria label": "Geldigheidsduur van de uploadlink",
        "maximum size per file": "Maximale grootte per bestand",
        "maximum file size aria label": "Maximale grootte per geüpload bestand",
        "upload link": "Uploadlink",
        "generating upload link": "Uploadlink genereren...",
        "copy upload link aria label": "Uploadlink kopiëren",
        "generation failed": "De uploadlink kon niet worden gegenereerd.",
        retry: "Opnieuw proberen",
        "security note":
            "Iedereen met deze link kan bestanden naar deze map uploaden totdat de link verloopt. De link geeft geen toegang om bestaande bestanden te bekijken of te downloaden. Een geüpload bestand vervangt echter een bestaand bestand als de naam en het pad hetzelfde zijn.",
        "validity duration one hour": "1 uur",
        "validity duration one day": "1 dag",
        "validity duration one week": "1 week",
        "no limit": "Geen limiet"
    },
    S3SharePrefixDialog: {
        "copy folder URL aria label": "Map-URL kopiëren",
        "public sharing note":
            "Iedereen met deze link kan deze map openen, ook zonder account. Deze link is beschikbaar omdat deze map of een onderliggend item openbaar is gemaakt."
    },
    S3ProfileDialog: {
        "edit sub profile title": "Subprofiel bewerken",
        "create sub profile title": "Subprofiel aanmaken",
        "detail title": "S3-profielgegevens",
        "create title": "Nieuw aangepast S3-profiel",
        "edit title": "Aangepast S3-profiel bewerken",
        "close aria label": "S3-profielvenster sluiten"
    },
    S3ProfileDetails: {
        "read everything": "Alles lezen wat het bovenliggende profiel kan lezen",
        "custom policy": "Aangepaste JSON-policy",
        "sub profile": "Subprofiel",
        "sub profile title": "Beperkt subprofiel",
        "sub profile subtitle":
            "Maak een profiel met dezelfde rol maar met toegang tot slechts enkele locaties, bijvoorbeeld om beperkte inloggegevens aan een dienst of AI-agent te geven.",
        "create sub profile": "Subprofiel aanmaken",
        "permissions title": "Rechten",
        "permissions subtitle": ({ parentProfileName }) =>
            `Beperkt tot deze locaties, afgeleid van het profiel "${parentProfileName}".`,
        read: "Lezen",
        "read-write": "Lezen & schrijven",
        "read only": "Alleen-lezen",
        custom: "Aangepast",
        edit: "Bewerken",
        delete: "Verwijderen",
        "connection details title": "Verbindingsgegevens",
        "connection details subtitle":
            "Gebruik deze waarden bij het configureren van S3-clients buiten de explorer.",
        "endpoint url label": "Endpoint-URL",
        "default region label": "Standaardregio",
        "access credentials title": "Toegangsgegevens",
        "access credentials anonymous subtitle":
            "Dit profiel stelt geen inloggegevens beschikbaar. Gebruik anonieme S3-toegang wanneer de doelbucket dit toestaat.",
        "access credentials subtitle":
            "Kopieer de waarde die vereist is door de client die je configureert.",
        "access key id label": "Access key ID",
        "secret access key label": "Secret access key",
        "session token label": "Sessietoken",
        "environment variable": "Omgevingsvariabele",
        "no expiration": "Er is geen vervaltijd opgegeven voor deze inloggegevens.",
        expires: ({ expirationTime }) => `Verloopt op ${expirationTime}.`,
        renewing: "Vernieuwen...",
        "renew tokens": "Tokens vernieuwen",
        "init script title": "Toegang tot je opslag buiten Datalab-services",
        "init script subtitle":
            "Download of kopieer het initialisatiescript in de programmeertaal van je keuze.",
        "technology aria label": "Technologie",
        download: "Downloaden",
        "select s3 profile aria label": "S3-profiel selecteren",
        "s3 profiles aria label": "S3-profielen",
        "new s3 profile": "Nieuw S3-profiel",
        "copy aria label": ({ what }) => `${what} kopiëren`,
        copied: "Gekopieerd",
        copy: "Kopiëren"
    },
    S3SubProfileForm: {
        "is required": "Dit veld is verplicht.",
        "profile name already used": "Deze profielnaam is al in gebruik.",
        "no permission": "Geef toegang tot ten minste één locatie.",
        "invalid json": "Ongeldige JSON.",
        "missing statement": 'De policy moet een niet-lege "Statement"-array bevatten.',
        "policy too long":
            "De policy overschrijdt de maximale grootte die STS accepteert.",
        "invalid location": "Verwacht formaat: s3://bucket/pad/",
        "location already added": "Deze locatie staat al in de lijst.",
        read: "Lezen",
        "read-write": "Lezen & schrijven",
        "profile title": "Profiel",
        "profile subtitle": ({ parentProfileName }) =>
            `Beperkte versie van het profiel "${parentProfileName}". Het kan nooit meer rechten hebben dan het bovenliggende profiel.`,
        "profile name label": "Profielnaam",
        "profile name locked":
            "De naam kan niet worden gewijzigd, hij identificeert de bladwijzers van dit profiel.",
        "permissions title": "Rechten",
        "permissions subtitle": "Alles wat hier niet staat, wordt geweigerd.",
        "reset to simple mode": "Terug naar eenvoudige modus (verwerpt uw wijzigingen)",
        "read everything title": "Alles lezen wat het bovenliggende profiel kan lezen",
        "parent access denied": ({ parentProfileName }) =>
            `"${parentProfileName}" heeft geen toegang tot deze locatie, dit recht heeft geen effect.`,
        "access aria label": ({ location }) => `Toegang tot ${location}`,
        "remove location aria label": ({ location }) => `${location} verwijderen`,
        "new location placeholder": "s3://bucket/pad/ of kies een bladwijzer",
        browse: "Bladeren…",
        "policy editor description":
            "AWS IAM-sessiepolicy. Deze wordt gecombineerd met de rechten van het bovenliggende profiel: ze kan die alleen beperken.",
        "policy editor generated notice":
            "Gegenereerd vanuit de eenvoudige modus, bewerk haar om over te schakelen naar een aangepaste policy.",
        "valid policy": "Geldige policy",
        "policy length": ({ length, maxLength }) => `${length} / ${maxLength} tekens`,
        "edit warning": ({ profileName }) =>
            `Services die al met "${profileName}" zijn gestart, behouden hun vorige rechten tot hun inloggegevens verlopen.`,
        back: "Terug",
        "save anyway": "Toch opslaan",
        cancel: "Annuleren",
        "create sub profile": "Subprofiel aanmaken",
        "save changes": "Wijzigingen opslaan",
        "picker title": "Kies een map",
        "picker subtitle": ({ parentProfileName }) =>
            `Bladeren met de rechten van "${parentProfileName}".`,
        "picker root": "Bladwijzers",
        "picker no sub folder": "Geen submap.",
        "picker error": "Deze map kan niet worden weergegeven.",
        "picker select": "Deze map kiezen",
        "policy json label": "Sessiepolicy (JSON)",
        "add location": ({ location }) => `${location} toevoegen`,
        "simple mode": "Eenvoudig",
        "advanced mode": "JSON (geavanceerd)",
        "custom policy notice":
            "Dit subprofiel gebruikt een aangepaste JSON-policy die niet als lijst van locaties kan worden weergegeven."
    },
    S3ProfileForm: {
        "must be an url": "Voer een geldige URL in.",
        "is required": "Dit veld is verplicht.",
        "not a valid access key id": "Voer een geldige access key ID in.",
        "profile name already used": "Deze profielnaam is al in gebruik.",
        "connection details title": "Verbindingsgegevens",
        "connection details subtitle":
            "Definieer de profielnaam en het S3-endpoint dat door de explorer wordt gebruikt.",
        "profile name label": "Profielnaam",
        "s3 service url label": "URL van de S3-service",
        "s3 service url helper": "Voorbeeld: https://minio.lab.example.net",
        "default region label": "Standaardregio",
        "default region helper": "Voorbeeld: eu-west-1, laat leeg bij twijfel",
        "url style title": "URL-stijl",
        "url style subtitle":
            "Geef aan hoe je S3-server de URL voor het downloaden van bestanden opmaakt.",
        "path style": "Padstijl",
        "virtual hosted style": "Virtual-hosted stijl",
        example: "Voorbeeld",
        "account credentials title": "Accountgegevens",
        "account credentials subtitle":
            "Kies of dit profiel anonieme toegang of expliciete inloggegevens gebruikt.",
        "anonymous access": "Anonieme toegang",
        "access key id label": "Access key ID",
        "access key id helper": "Voorbeeld: ASIAIOSFODNN7EXAMPLE",
        "secret access key label": "Secret access key",
        "secret access key helper": "Voorbeeld: wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY",
        "session token label": "Sessietoken",
        "session token helper":
            "Optioneel. Laat leeg wanneer je inloggegevens geen sessietoken bevatten.",
        cancel: "Annuleren",
        "save configuration": "Configuratie opslaan",
        "create profile": "Profiel aanmaken"
    },
    MySecrets: {
        "page title - my secrets": "My Secrets",
        "what this page is used for - my secrets":
            "Sla hier geheimen op die toegankelijk zullen zijn als omgevingsvariabelen in uw diensten.",
        "learn more - my files": "Voor meer informatie over het gebruik van opslag S3,",
        "help content": ({ accountTabLink, docHref }) => (
            <>
                Lezen{" "}
                <MuiLink href={docHref} target="_blank">
                    onze documentatie
                </MuiLink>
                . &nbsp;
                <MuiLink {...accountTabLink}>
                    Uw lokale Vault CLI instellen
                </MuiLink>.
            </>
        )
    },
    SecretsExplorerItem: {
        description: "beschrijving"
    },
    SecretsExplorerButtonBar: {
        secret: "geheim",
        rename: "hernoemen",
        delete: "verwijderen",
        "create secret": "Nieuw geheim",
        "copy path": "Gebruiken binnen de dienst",
        "create new empty directory": "Nieuwe map",
        refresh: "vernieuwen",
        "create what": ({ what }) => `Nieuw ${what}`,
        new: "Nieuw"
    },
    SecretsExplorer: {
        file: "bestand",
        secret: "geheim",
        cancel: "annuleren",
        delete: "verwijderen",
        "do not display again": "Niet meer weergeven",
        "untitled what": ({ what }) => `${what}_naamloos`,
        directory: "map",
        "deletion dialog title": ({ deleteWhat }) => `Een ${deleteWhat} verwijderen ?`,
        "deletion dialog body": ({ deleteWhat }) => `
            Je staat op het punt om een ${deleteWhat} te verwijderen. 
            Deze actie zal resulteren in het mogelijke verlies van de gegevens gekoppeld aan deze ${deleteWhat}.
            `,
        "already a directory with this name": "Er bestaat al een map met deze naam",
        "can't be empty": "Kan niet leeg zijn",
        create: "Creëren",
        "new directory": "Nieuwe map"
    },
    SecretsExplorerItems: {
        "empty directory": "Deze bestandenlijst is leeg"
    },
    MySecretsEditor: {
        "do not display again": "Niet meer weergeven",
        "add an entry": "Een variabele toevoegen",
        "environnement variable default name": "NIEUWE_OMGVAR",
        "table of secret": "tabel met geheimen",

        "key column name": "Naam van de variabele",
        "value column name": "Waarde",
        "unavailable key": "Reeds gebruikt",
        "invalid key empty string": "Een naam is vereist",
        "invalid key _ not valid": "Kan niet juist zijn _",
        "invalid key start with digit": "Mag niet beginnen met een getal",
        "invalid key invalid character": "Ongeldig teken",
        "use this secret": "Gebruiken binnen een dienst",

        "use secret dialog title": "Gebruiken binnen een dienst",
        "use secret dialog subtitle": "Het pad van het geheim werd gekopieerd.",
        "use secret dialog body": `
                Als u een dienst start (RStudio, Jupyter), gaat u 
                in het tabblad 'VAULT' en plakt u het pad van het geheim in het daarvoor bestemde veld.
                Uw sleutelwaarden zullen beschikbaar zijn als omgevingsvariabelen.
            `,
        "use secret dialog ok": "Ik heb het begrepen"
    },
    MySecretsEditorRow: {
        "key input desc": "Naam van de omgevingsvariabele",
        "value input desc": "Waarde van de omgevingsvariabele"
    },
    Header: {
        login: "Inloggen",
        logout: "Uitloggen",
        region: "Regio"
    },
    ProjectSelect: {
        project: "Project"
    },
    LeftBar: {
        reduce: "Verkleinen",
        home: "Onthaal",
        account: "Mijn account",
        catalog: "Catalogus van de diensten",
        myServices: "Mijn diensten",
        mySecrets: "Mijn geheimen",
        "divider: services features": "Functionaliteiten met betrekking tot de diensten",
        "divider: external services features":
            "Functionaliteiten met betrekking tot de externe diensten",
        "divider: onyxia instance specific features":
            "Functionaliteiten die specifiek zijn voor deze instantie van Onyxia",
        dataExplorer: "Data Verkenner",
        dataCollection: "Collecties Verkenner",
        s3Explorer: "Gegevensopslag",
        sqlOlapShell: "SQL OLAP Shell"
    },
    AutoLogoutCountdown: {
        "are you still there": "Ben je er nog?",
        "you'll soon be automatically logged out":
            "Je wordt binnenkort automatisch uitgelogd."
    },
    Page404: {
        "not found": "Pagina niet gevonden"
    },
    PortraitModeUnsupported: {
        instructions:
            "Om deze applicatie op uw mobiele telefoon te gebruiken, activeert u de rotatiesensor en draait u uw telefoon."
    },
    MaybeAcknowledgeConfigVolatilityDialog: {
        "dialog title": "Wees ervan bewust, configuraties zijn vluchtig",
        "dialog body": `Deze Onyxia-instantie implementeert geen enkel persistentiemechanisme voor het opslaan van configuraties. 
            Alle configuraties worden opgeslagen in de lokale opslag van de browser. Dit betekent dat als u de lokale opslag van uw browser wist 
            of van browser wisselt, u al uw configuraties zult verliezen.`,
        "do not show next time": "Toon dit bericht niet meer",
        cancel: "Annuleren",
        "I understand": "Ik begrijp het"
    },
    Home: {
        "title authenticated": ({ userFirstname }) => `Welkom ${userFirstname}!`,
        title: "Welkom in het datalab",
        login: "Inloggen",
        "new user": "Nieuwe gebruiker van het datalab ?",
        subtitle: "Werk met Python of R en krijg de kracht die je nodig hebt !",
        cardTitle1: "Een ergonomische omgeving en diensten op aanvraag",
        cardTitle2: "Een actieve en enthousiaste gemeenschap die naar u luistert",
        cardTitle3: "Snelle, flexibele, online opslagplaats van gegevens",
        cardText1:
            "Analyseer gegevens, voer gedistribueerde berekeningen uit en geniet van een brede waaier aan diensten. Reserveer de rekencapaciteit die u nodig hebt.",
        cardText2:
            "Profiteer van de beschikbare bronnen en deel deze met anderen:  handleidingen, opleidingen en uitwisselingskanalen.",
        cardText3:
            "Om gemakkelijk toegang te krijgen tot uw gegevens en gegevens die u ter beschikking worden gesteld vanuit uw programma's - Implementatie API S3",
        cardButton1: "De catalogus raadplegen",
        cardButton2: "Lid worden van de gemeenschap",
        cardButton3: "Gegevens raadplegen"
    },
    Catalog: {
        header: "Catalogus van de diensten",
        "no result found": ({ forWhat }) => `Geen resultaat gevonden voor ${forWhat}`,
        "search results": "Resultaten van de zoekopdracht",
        search: "Zoeken",
        "title all catalog": "Alle"
    },
    CatalogChartCard: {
        launch: "Opstarten",
        "learn more": "Meer weten ?"
    },
    CatalogNoSearchMatches: {
        "no service found": "Dienst niet gevonden",
        "no result found": ({ forWhat }) => `Geen resultaat gevonden voor ${forWhat}`,
        "check spelling": `Controleer of de naam van de dienst correct is gespeld
            of probeer uw zoekopdracht uit te breiden.`,
        "go back": "Terug naar de voornaamste diensten"
    },
    Launcher: {
        sources: ({
            helmChartName,
            helmChartRepositoryName,
            labeledHelmChartSourceUrls
        }) => (
            <>
                De Helm-chart{" "}
                {
                    <MaybeLink href={labeledHelmChartSourceUrls.helmChartSourceUrl}>
                        {helmChartName}
                    </MaybeLink>
                }{" "}
                behoort tot de Helm-chart repository{" "}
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
                        Het is gebaseerd op de Docker-afbeelding{" "}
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
        "download as script": "Downloaden als script",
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
            >{`We hebben de commandobalk ontworpen om jou volledige controle te geven over je Kubernetes-implementaties.
Hier is wat je moet weten:

#### Wat zijn die Helm-opdrachten?

Deze opdrachten zijn de exacte Helm-opdrachten die de Onyxia API namens jou zal uitvoeren in je Kubernetes-namespace.
Dit stelt je in staat om te begrijpen wat er achter de schermen gebeurt wanneer je met de UI omgaat.

#### Real-time updates

Als je met de UI omgaat, zullen de Helm-opdrachten automatisch bijwerken om te weerspiegelen wat je doet.

#### Waarom zou ik hierom geven?

- **Transparantie:** We geloven dat je het recht hebt om te weten welke acties worden uitgevoerd in jouw omgeving.
- **Leren:** Inzicht in deze opdrachten kan je meer kennis geven over Kubernetes en Helm.
- **Handmatige uitvoering:** Je kunt deze opdrachten kopiëren en plakken in een terminal met schrijftoegang tot Kubernetes, zodat je de service handmatig kunt starten.

#### Hoe kan ik deze opdrachten handmatig uitvoeren?

${
    k8CredentialsHref === undefined
        ? ""
        : "Er zijn twee manieren om deze opdrachten uit te voeren:  "
}

${
    k8CredentialsHref === undefined
        ? ""
        : `
- **Lokale terminal:** Ga naar [\`Mijn account -> Kubernetes-tabblad\`](${k8CredentialsHref}).
  Hier vind je de inloggegevens waarmee je opdrachten in je Kubernetes-namespace kunt uitvoeren vanaf je lokale terminal.
`
}

- Als deze Onyxia-instantie diensten zoals VSCode of Jupyter aanbiedt, kun je een terminal openen binnen deze diensten en daar de opdrachten uitvoeren.
  Voor constructieve of destructieve opdrachten moet je jouw service starten met de Kubernetes-rol \`admin\` of \`edit\`.

Door de opdracht handmatig uit te voeren, kun je de service nog steeds zien op de [\`Mijn Diensten\`](${myServicesHref}) pagina alsof het via de UI was gestart.

Je kunt de commandobalk uitschakelen in het tabblad [\`Mijn Account -> Interface voorkeur\`](${interfacePreferenceHref}).

Voel je vrij om te verkennen en de controle over je Kubernetes-implementaties te nemen!
        `}</Markdown>
        ),
        form: "Formulier",
        editor: "Teksteditor"
    },
    AcknowledgeSharingOfConfigConfirmDialog: {
        "acknowledge sharing of config confirm dialog title":
            "Wees bewust, configuraties worden gedeeld",
        "acknowledge sharing of config confirm dialog subtitle": ({
            groupProjectName
        }) => `Als je
        deze configuratie opslaat, zal elk lid van het project ${groupProjectName} in staat zijn om het te starten.`,
        "acknowledge sharing of config confirm dialog body": `Hoewel er geen persoonlijke informatie automatisch is ingevoegd
        door Onyxia, wees voorzichtig om geen gevoelige informatie te delen in de herstelbare configuratie.`,
        cancel: "Annuleren",
        "i understand, proceed": "Ik begrijp het, ga verder"
    },
    AutoLaunchDisabledDialog: {
        ok: "Ok",
        "auto launch disabled dialog title": "Deze dienst uitvoeren kan gevaarlijk zijn",
        "auto launch disabled dialog body": (
            <>
                <b>WAARSCHUWING</b>: Iemand zou kunnen proberen je te misleiden om een
                dienst te starten die de integriteit van je namespace in gevaar kan
                brengen.
                <br />
                Controleer de configuratie van de dienst zorgvuldig voordat je deze start.
                <br />
                Als je twijfels hebt, neem dan contact op met je beheerder.
            </>
        )
    },
    FormFieldWrapper: {
        "reset to default": "Terugzetten naar standaardwaarden"
    },
    ConfigurationTopLevelGroup: {
        global: "global",
        miscellaneous: "Diverse",
        "Configuration that applies to all charts":
            "Configuratie die op alle grafieken van toepassing is",
        "Top level configuration values": "Configuratiewaarden op het hoogste niveau"
    },
    YamlCodeBlockFormField: {
        "not an array": "Een array wordt verwacht",
        "not an object": "Een object wordt verwacht",
        "not valid yaml": "Ongeldige YAML/JSON"
    },
    TextFormField: {
        "not matching pattern": ({ pattern }) =>
            `Komt niet overeen met het patroon ${pattern}`,
        "toggle password visibility": "Wachtwoordzichtbaarheid wisselen",
        loading: "Laden..."
    },
    FormFieldGroupComponent: {
        add: "Toevoegen"
    },
    AutoInjectSwitch: {
        tooltip: ({ isAutoInjected }) => (
            <>
                Indien ingeschakeld, wordt deze configuratie automatisch geïnjecteerd in
                je services. Je kunt deze alsnog handmatig toevoegen bij het starten van
                een service, zelfs als deze optie is uitgeschakeld.
                <br />
                <br />
                Huidige status:{" "}
                <strong>{isAutoInjected ? "ingeschakeld" : "uitgeschakeld"}</strong>
            </>
        )
    },
    NumberFormField: {
        "below minimum": ({ minimum }) => `Moet groter dan of gelijk aan ${minimum} zijn`,
        "not a number": "Geen getal",
        "not an integer": "Geen geheel getal"
    },
    NoLongerBookmarkedDialog: {
        "no longer bookmarked dialog title": "Niet opgeslagen wijzigingen",
        "no longer bookmarked dialog body":
            "Klik opnieuw op het symbool van de bladwijzer om de opgeslagen configuratie bij te werken.",
        ok: "Ok"
    },
    GitCredentialsErrorDialog: {
        title: "De Git-inloggegevens van de dienst konden niet worden opgehaald",
        "popup blocked": ({ forgeName }) =>
            `Je browser heeft het autorisatievenster van ${forgeName} geblokkeerd. Sta pop-ups toe voor deze site en start de dienst opnieuw.`,
        "authorization cancelled": ({ forgeName }) =>
            `De autorisatie bij ${forgeName} is geannuleerd. Start de dienst opnieuw om het nog eens te proberen.`,
        "authorization denied": ({ forgeName }) =>
            `${forgeName} heeft de autorisatie geweigerd.`,
        "sign in required": ({ forgeName }) =>
            `Je ${forgeName}-sessie is verlopen. Meld je opnieuw aan in Mijn account → Git en start de dienst opnieuw.`,
        "request failed": ({ forgeName }) =>
            `Het verzoek aan ${forgeName} is mislukt, er is niets gestart.`,
        ok: "Ok"
    },
    MyService: {
        "page title": ({ helmReleaseFriendlyName }) =>
            `${helmReleaseFriendlyName} Monitoring`
    },
    PodLogsTab: {
        "not necessarily first logs":
            "Dit zijn niet noodzakelijkerwijs de eerste logs, oudere logs kunnen zijn verwijderd",
        "new logs are displayed in realtime":
            "Nieuwe logs worden in realtime weergegeven",
        follow: "Volgen"
    },
    MyServiceButtonBar: {
        back: "Terug",
        "external monitoring": "Externe monitoring",
        "helm values": "Helm waarden",
        reduce: "Verminderen",
        modify: "Wijzigen"
    },
    LauncherMainCard: {
        "friendly name": "Gepersonaliseerde naam",
        launch: "Opstarten",
        upgrade: "Upgraden",
        "problem with": "Probleem met:",
        cancel: "Annuleren",
        "copy auto launch url": "URL voor automatisch starten kopiëren",
        "copy auto launch url helper": ({
            chartName
        }) => `Kopieer de URL waarmee elke gebruiker van deze Onyxia-instantie 
            een ${chartName} in deze configuratie in hun namespace kan starten`,
        "share the service": "De dienst delen",
        "share the service - explain":
            "De dienst beschikbaar maken voor de medewerkers van de groep",
        "restore all default": "Configuraties opnieuw initialiseren",
        "bookmark button": ({ isBookmarked }) =>
            `${isBookmarked ? "Verwijderen" : "Opslaan"} configuratie`,
        "bookmark button tooltip": ({ myServicesSavedConfigsExtendedLink }) => (
            <>
                Opgeslagen configuraties kunnen snel opnieuw worden gestart vanaf de
                pagina&nbsp;
                <MuiLink {...myServicesSavedConfigsExtendedLink} target="_blank">
                    Mijn Diensten
                </MuiLink>
            </>
        ),
        "version select label": "Versie",
        "version select helper text": ({
            helmCharName,
            helmRepositoryName,
            labeledHelmChartSourceUrls
        }) => (
            <>
                Versie van de helm-chart{" "}
                {
                    <MaybeLink href={labeledHelmChartSourceUrls.helmChartSourceUrl}>
                        {helmCharName}
                    </MaybeLink>
                }{" "}
                die behoort tot de helm-chart repository{" "}
                {
                    <MaybeLink
                        href={labeledHelmChartSourceUrls.helmChartRepositorySourceUrl}
                    >
                        {helmRepositoryName}
                    </MaybeLink>
                }
                .
            </>
        ),
        "save changes": "Wijzigingen opslaan",
        "copied to clipboard": "Gekopieerd naar klembord!",
        "s3 configuration": "S3-configuratie",
        "s3 configuration - explain": ({ projectS3ConfigLink }) => (
            <>
                S3-configuratie die voor deze dienst gebruikt wordt.{" "}
                <MuiLink {...projectS3ConfigLink}>S3-configuratie</MuiLink>.
            </>
        )
    },
    Footer: {
        "terms of service": "Gebruiksvoorwaarden",
        "change language": "Taal wijzigen",
        "dark mode switch": "Schakelaar voor donkere modus"
    },
    MyServices: {
        text1: "Mijn diensten",
        text2: "Snel uw verschillende diensten in uitvoering starten, bekijken en beheren.",
        text3: "We raden u aan uw diensten te verwijderen na elke werksessie.",
        "running services": "Diensten in uitvoering"
    },
    ClusterEventsDialog: {
        title: "Evenementen",
        subtitle: (
            <>
                Evenementen van de Kubernetes namespace, het is een realtime feed van{" "}
                <code>kubectl get events</code>
            </>
        ),
        close: "Sluiten"
    },
    MyServicesConfirmDeleteDialog: {
        "confirm delete title": "Bent u zeker?",
        "confirm delete subtitle":
            "Zorg ervoor dat uw diensten geen onopgeslagen werk bevatten.",
        "confirm delete body":
            "Vergeet niet om uw code naar GitHub of GitLab te pushen voordat u verder gaat.",
        "confirm delete body shared services":
            "Opgelet, sommige van uw diensten worden gedeeld met andere projectleden.",
        cancel: "Annuleren",
        confirm: "Ja, verwijderen"
    },
    MyServicesButtonBar: {
        refresh: "Vernieuwen",
        launch: "Nieuwe dienst",
        trash: "Alles verwijderen",
        "trash my own": "Al mijn diensten verwijderen",
        events: "Gebeurtenissen"
    },
    MyServicesCard: {
        service: "Dienst",
        "running since": "Gestart: ",
        open: "openen",
        readme: "readme",
        "reminder to delete services":
            "Vergeet niet uw diensten te verwijderen na gebruik.",
        status: "Status",
        "container starting": "Container start",
        failed: "Mislukt",
        "suspend service tooltip": "Onderbreek de dienst en bevrijd de middelen",
        "modify service tooltip": "De dienst wijzigen",
        "resume service tooltip": "Hervat de dienst",
        suspended: "Opgeschort",
        suspending: "Opschorten",
        "share tooltip - belong to someone else": ({
            projectName,
            ownerUsername,
            focusColor
        }) => (
            <>
                Deze dienst wordt gedeeld onder de projectleden van{" "}
                <span style={{ color: focusColor }}>{projectName}</span>
                door <span style={{ color: focusColor }}>{ownerUsername}</span>.
            </>
        ),
        "share tooltip - belong to you, shared": ({ projectName, focusColor }) => (
            <>
                Deze dienst wordt gedeeld onder de projectleden van{" "}
                <span style={{ color: focusColor }}>{projectName}</span>. Klik om te
                stoppen met delen.
            </>
        ),
        "share tooltip - belong to you, not shared": ({ projectName, focusColor }) => (
            <>
                Alleen jij hebt toegang tot deze dienst. Klik om het te delen met de
                projectleden van <span style={{ color: focusColor }}>{projectName}</span>.
            </>
        )
    },
    MyServicesRestorableConfigOptions: {
        edit: "Wijzigen",
        "copy link": "URL kopiëren",
        "remove bookmark": "Verwijderen",
        "move down": "Verplaats omlaag",
        "move up": "Verplaats omhoog",
        "move to top": "Verplaats helemaal naar boven",
        "move to bottom": "Verplaats helemaal naar beneden"
    },
    MyServicesRestorableConfig: {
        edit: "Wijzigen",
        launch: "Opstarten"
    },
    MyServicesRestorableConfigs: {
        saved: "Opgeslagen",
        expand: "Uitbreiden"
    },
    ReadmeDialog: {
        ok: "ok",
        return: "Terug"
    },
    CopyOpenButton: {
        "first copy the password": "Klik om het wachtwoord te kopiëren...",
        "open the service": "De dienst openen 🚀"
    },
    MyServicesCards: {
        "running services": "Diensten in uitvoering"
    },
    NoRunningService: {
        "launch one": "Klik hier om er een te starten",
        "no services running": "You don't have any service running"
    },
    CircularUsage: {
        max: "Max",
        used: "Gebruikt",
        "quota card title": ({ what, isLimit }) => {
            const whatTranslated = (() => {
                switch (what) {
                    case "memory":
                        return "RAM";
                    case "cpu":
                        return "CPU";
                    case "storage":
                        return "Opslag";
                    case "count/pod":
                        return "Kubernetes pods";
                    case "nvidia.com/gpu":
                        return "Nvidia GPU's";
                    default:
                        return capitalize(what);
                }
            })();

            return `${whatTranslated} - ${isLimit ? "Limiet" : "Aangevraagd"}`;
        }
    },
    Quotas: {
        "show more": "Meer tonen",
        "resource usage quotas": "Quota's voor het gebruik van middelen",
        "current resource usage is reasonable":
            "Uw huidig gebruik van middelen is redelijk."
    },
    DataExplorer: {
        "page header title": "Data Verkenner",
        "page header help title":
            "Bekijk uw Parquet en CSV-bestanden direct vanuit uw browser!",
        "page header help content": ({ demoParquetFileLink }) => (
            <>
                Voer gewoon de <code>https://</code> of <code>s3://</code> URL van een
                databestand in om een voorvertoning te krijgen.
                <br />
                Het bestand wordt niet volledig gedownload; de inhoud ervan wordt
                gestreamd terwijl u door de pagina's navigeert.
                <br />
                U kunt een permanente link naar het bestand of zelfs naar een specifieke
                rij van het bestand delen door de URL uit de adresbalk te kopiëren.
                <br />
                Weet u niet waar u moet beginnen? Probeer dit{" "}
                <MuiLink {...demoParquetFileLink}>demobestand</MuiLink>!
            </>
        ),
        column: "kolom",
        density: "dichtheid",
        "download file": "bestand downloaden",
        "resize table": "Formaat wijzigen",
        "unsupported file type": ({ supportedFileTypes }) =>
            `Niet-ondersteund gegevensformaat. Ondersteunde typen zijn: ${supportedFileTypes.join(", ")}.`,
        "no s3 client":
            "Geen S3-client geconfigureerd. Ga naar instellingen om er een voor de verkenner in te schakelen.",
        "unsupported protocol":
            "Niet-ondersteunde URL. Ondersteunde protocollen zijn https:// en s3://.",
        "https fetch error": "Kan HTTPS-bestand niet ophalen.",
        "query error": "DuckDB-queryfout."
    },
    UrlInput: {
        load: "Laden",
        reset: "Leegmaken",
        "data source": "Gegevensbron"
    },
    CommandBar: {
        ok: "ok"
    },
    formattedDate: {
        past1: ({ divisorKey }) => {
            switch (divisorKey) {
                case "now":
                    return "zojuist";
                case "second":
                    return "een seconde geleden";
                case "minute":
                    return "een minuut geleden";
                case "hour":
                    return "een uur geleden";
                case "day":
                    return "gisteren";
                case "week":
                    return "vorige week";
                case "month":
                    return "vorige maand";
                case "year":
                    return "vorig jaar";
            }
        },
        pastN: ({ divisorKey }) => {
            switch (divisorKey) {
                case "now":
                    return "zojuist";
                case "second":
                    return "# seconden geleden";
                case "minute":
                    return "# minuten geleden";
                case "hour":
                    return "# uren geleden";
                case "day":
                    return "# dagen geleden";
                case "week":
                    return "# weken geleden";
                case "month":
                    return "# maanden geleden";
                case "year":
                    return "# jaar geleden";
            }
        },
        future1: ({ divisorKey }) => {
            switch (divisorKey) {
                case "now":
                    return "zojuist";
                case "second":
                    return "over een seconde";
                case "minute":
                    return "over een minuut";
                case "hour":
                    return "over een uur";
                case "day":
                    return "morgen";
                case "week":
                    return "volgende week";
                case "month":
                    return "volgende maand";
                case "year":
                    return "volgend jaar";
            }
        },
        futureN: ({ divisorKey }) => {
            switch (divisorKey) {
                case "now":
                    return "zojuist";
                case "second":
                    return "over # seconden";
                case "minute":
                    return "over # minuten";
                case "hour":
                    return "over # uren";
                case "day":
                    return "over # dagen";
                case "week":
                    return "over # weken";
                case "month":
                    return "over # maanden";
                case "year":
                    return "over # jaar";
            }
        },
        singular: ({ divisorKey }) => {
            switch (divisorKey) {
                case "second":
                    return "1 seconde";
                case "minute":
                    return "1 minuut";
                case "hour":
                    return "1 uur";
                case "day":
                    return "1 dag";
                case "week":
                    return "1 week";
                case "month":
                    return "1 maand";
                case "year":
                    return "1 jaar";
            }
        },
        plural: ({ divisorKey }) => {
            switch (divisorKey) {
                case "second":
                    return "# seconden";
                case "minute":
                    return "# minuten";
                case "hour":
                    return "# uren";
                case "day":
                    return "# dagen";
                case "week":
                    return "# weken";
                case "month":
                    return "# maanden";
                case "year":
                    return "# jaren";
            }
        }
    },
    CopyToClipboardIconButton: {
        "copied to clipboard": "Gekopieerd!",
        "copy to clipboard": "Kopiëren naar klembord"
    },
    CustomDataGridToolbarDensitySelector: {
        toolbarDensity: "Dichtheid",
        toolbarDensityStandard: "Standaard",
        toolbarDensityComfortable: "Comfortabel",
        toolbarDensityCompact: "Compact"
    },
    CustomDataGridToolbarColumnsButton: {
        toolbarColumnsLabel: "Kolommen"
    },
    CustomDataGrid: {
        "empty directory": "Deze map is leeg",
        "label rows count": ({ count }) => {
            const plural = count > 1 ? "en" : "";
            return `${count} item${plural} geselecteerd`;
        },
        "label rows per page": "Items per pagina"
    },
    DatasetCard: {
        publishedOn: "Gepubliceerd op",
        datasetPage: "Datasetpagina",
        license: "Licentie:",
        format: "Formaat",
        size: "Grootte",
        distributions: "Distributies",
        visualize: "Visualiseren",
        unknown: "Onbekend"
    },
    DataCollection: {
        "page header help title":
            "Voer gewoon de https://-URL van je DCAT JSON-LD-schema in",
        "page header title": "Datacatalogus",
        "page header help content": ({ demoCatalogLink }) => (
            <>
                Voer eenvoudig de <code>https://</code>-URL van een datacatalogus in om
                een voorbeeld te bekijken.
                <br />
                Weet je niet waar je moet beginnen? Probeer deze{" "}
                <MuiLink {...demoCatalogLink}>democatalogus</MuiLink>!
            </>
        ),
        "https fetch error": "De HTTPS-resource kon niet worden opgehaald.",
        "invalid json response": "De response is geen geldige JSON.",
        "json-ld compact error": "De JSON-LD-response kon niet worden gecompacteerd.",
        "json-ld frame error": "De JSON-LD-response kon niet worden geframed.",
        "datasets parsing error":
            "De datasets uit de catalogus konden niet worden geparseerd."
    },
    S3UriBar: {
        organize: "Ordenen",
        download: "Downloaden",
        delete: "Verwijderen",
        duplicate: undefined,
        "move to": undefined,
        rename: undefined,
        explore: "Verkennen..",
        "copy s3 uri": "S3-URI kopiëren",
        copied: "Gekopieerd",
        "copied uri": ({ s3Uri }) => `Gekopieerde URI: ${s3Uri}`,
        "add to bookmarks": "Aan bladwijzers toevoegen",
        "delete from bookmarks": "Uit bladwijzers verwijderen",
        "pinned storage location": "Vastgezette opslaglocatie",
        share: "Delen",
        "request files": "Bestanden aanvragen",
        "make public": "Openbaar maken",
        "make private": "Privé maken",
        "edit s3 uri": "S3-URI bewerken",
        prefix: "Prefix",
        "admin bookmark": "Beheerbladwijzer",
        bookmark: "Bladwijzer",
        object: "Object",
        public: "Openbaar",
        "go to s3 uri": ({ s3Uri, isPublic }) =>
            `${isPublic ? "Openbaar. " : ""}Ga naar ${s3Uri}`,
        "s3 uri": "S3 URI",
        "edit from s3 root": "Bewerken vanaf S3-root",
        "edit object key": "Objectsleutel bewerken",
        "object key": "Objectsleutel",
        "upload files": "Bestanden uploaden",
        "create new folder": "Nieuwe map maken",
        "directory actions": ({ s3Uri, isPublic }) =>
            `${isPublic ? "Openbaar. " : ""}Mapacties voor ${s3Uri}`,
        listing: "Lijst wordt geladen..."
    }
};
