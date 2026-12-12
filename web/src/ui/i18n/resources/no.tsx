import MuiLink from "@mui/material/Link";
import type { Translations } from "../types";
import { Markdown } from "ui/shared/Markdown";
import { Icon } from "onyxia-ui/Icon";
import { getIconUrlByName } from "lazy-icons";
import { capitalize } from "tsafe/capitalize";
import { MaybeLink } from "ui/shared/MaybeLink";

export const translations: Translations<"no"> = {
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
        k8sCodeSnippets: "Kubernetes",
        "user-interface": "Grensesnittspreferanser",
        text1: "Min konto",
        text2: "Få tilgang til ulik kontoinformasjon.",
        text3: "Konfigurer brukernavn, e-postadresser, passord og personlige tilgangstokens direkte tilkoblet tjenestene dine.",
        "personal tokens tooltip":
            "Passord som genereres for deg og har en gitt gyldighetsperiode",
        vault: "Vault",
        ai: "KI"
    },
    AccountProfileTab: {
        "account id": "Kontoidentifikator",
        "account id helper":
            "Dine immaterielle identifikatorer knyttet til identiteten du bruker for å logge inn på plattformen",
        "user id": "Bruker-ID",
        email: "E-post",
        "account management": "Kontoadministrasjon"
    },
    UserProfileForm: {
        "customizable profile": "Tilpassbar profil",
        "customizable profile helper":
            "Nyttig informasjon for automatisk konfigurasjon av tjenestene dine",
        save: "Lagre",
        restore: "Gjenopprett"
    },
    ConfirmNavigationDialog: {
        "you have unsaved changes": "Du har ulagrede endringer!",
        cancel: "Avbryt",
        "continue without saving": "Fortsett uten å lagre"
    },
    AccountGitTab: {
        "no git forges":
            "Ingen Git-leverandør ennå. Legg til kontoen din på gitlab.com, github.com eller en annen forge for å klone og pushe fra tjenestene dine.",
        "add git forge": "Legg til en ny egendefinert Git-profil",
        "git forges title": "Git-profiler",
        "unreadable config title": "Git-innstillingene dine kan ikke leses",
        "unreadable config":
            "De lagrede Git-innstillingene dine er ødelagt. Tilbakestilling fjerner de lagrede personlige tilgangstokenene og leverandørene du har lagt til.",
        "reset config": "Tilbakestill",
        "loading failed title": "Git-leverandører utilgjengelige",
        "loading failed": "Git-leverandørene dine kunne ikke lastes inn.",
        retry: "Prøv igjen",
        "git profiles subtitle":
            "Koble til og administrer Git-kontoene dine for å få tilgang til repositoriene dine når du starter tjenester. Ny autentisering kan kreves ved start av en ny økt."
    },
    AddGitForgeDialog: {
        "bitbucket token hint":
            "Opprett et API-token med omfang for Bitbucket, med read:user:bitbucket, read:workspace:bitbucket, read:repository:bitbucket og write:repository:bitbucket.",
        title: "Legg til en ny Git-profil",
        close: "Lukk",
        intro: ({ forgeName }) =>
            `Tokenet ditt sjekkes hos ${forgeName} og gis deretter videre til tjenestene dine slik at de kan klone og pushe.`,
        "forge section title": "Git-leverandør",
        "forge section subtitle": "Velg leverandøren der arbeidet ditt ligger.",
        "create a token": ({ forgeName }) => `Generer et token på ${forgeName}`,
        "forgejo cors hint":
            "Instansen må tillate kryssopprinnelsesforespørsler ([cors] ENABLED = true i konfigurasjonen).",
        "display name": "Angi et eget navn",
        "personal access token": "Personlig tilgangstoken",
        "personal access token hint":
            "Det trenger lesetilgang til profilen din og lese- og skrivetilgang til repositoriene dine.",
        "error title": "Leverandøren kunne ikke legges til",
        "invalid url": "Ikke en gyldig URL, f.eks. https://gitlab.com",
        "already configured": "Denne leverandøren er allerede i listen din.",
        "personal access token rejected":
            "Leverandøren avviste dette tokenet, kontroller det og rettighetene.",
        "forge unreachable":
            "Leverandøren kunne ikke nås. Kontroller URL-en og typen; en Forgejo-instans må tillate CORS.",
        "save failed": "Tokenet ble godtatt, men kunne ikke lagres, prøv igjen.",
        cancel: "Avbryt",
        checking: "Kontrollerer…",
        "personal access token required":
            "Bytte av leverandør eller URL krever et nytt token.",
        "manage title": "Administrer Git-profiler",
        "forge selector aria label": "Git-profil",
        "custom profile": "Egendefinert Git-profil",
        "provided by your organization": "Levert av organisasjonen din",
        "delete profile": "Slett profil",
        "remove token": "Fjern token",
        "save changes": "Lagre endringer",
        "forge placeholder": "For eksempel: GitLab",
        "instance label": "Git-instans",
        "self-hosted instance": "Selvhostet instans",
        "url placeholder": "Skriv inn URL-en til Git-serveren din.",
        "token placeholder": "Lim inn tilgangstokenet ditt",
        authenticate: "Autentiser"
    },
    ConfirmGitForgeRemovalDialog: {
        "dialog title": ({ forgeName }) => `Fjerne ${forgeName}?`,
        "dialog body": ({ forgeName }) =>
            `Leverandøren og det lagrede tokenet ditt fjernes. Selve tokenet finnes fortsatt på ${forgeName}: tilbakekall det der hvis du ikke lenger trenger det.`,
        cancel: "Avbryt",
        "remove forge": "Fjern"
    },
    GitForgeCard: {
        "token expires on": ({ date }) => `Tokenet utløper ${date}`,
        "token expires soon": ({ date }) =>
            `Tokenet ditt utløper snart, ${date}: bytt det ut for å unngå avbrudd.`,
        "added by you": "Egendefinert Git-profil",
        "remove forge failed": "Leverandøren kunne ikke fjernes.",
        "add a token": "Legg til tilgangstoken",
        "personal access token rejected": "Tilgangstokenet ditt er ikke lenger gyldig.",
        "session expired": "Økten din har utløpt, logg inn på nytt.",
        "loading failed": "Leverandøren kunne ikke nås.",
        "sign in": "Logg inn",
        "sign in again": "Koble til på nytt",
        "sign out": "Logg ut",
        "popup blocked":
            "Innloggingsvinduet ble blokkert: tillat popup-vinduer for dette nettstedet og prøv igjen.",
        "sign in cancelled": "Innloggingsvinduet ble lukket før det var ferdig.",
        "sign in denied": "Tilgang ble nektet hos leverandøren.",
        "sign in failed": "Innlogging mislyktes.",
        "sign out failed": "Utlogging mislyktes.",
        "revoke on forge": ({ forgeName }) =>
            `${forgeName}-kontoen din er koblet fra. For å trekke tilbake tilgangen helt, gå til de autoriserte applikasjonene dine på ${forgeName}:`,
        "grant scope conflict": ({ forgeName }) =>
            `Det finnes allerede en autorisasjon på ${forgeName} med andre tillatelser.`,
        "revoke previous grant": ({ forgeName }) =>
            `Trekk tilbake den autorisasjonen på ${forgeName}, og logg deretter inn på nytt:`,
        "authorized applications": "autoriserte applikasjoner",
        checking: "Sjekker…",
        replace: "Erstatt tilgangstoken",
        cancel: "Avbryt",
        "remove failed": "Tokenet kunne ikke fjernes.",
        "token rejected":
            "Dette tokenet ble avvist av leverandøren, ingenting ble lagret.",
        "token check failed": "Tokenet kunne ikke sjekkes, prøv igjen.",
        "provided by your organization": "Levert av organisasjonen din",
        "connected as": "Tilkoblet som:",
        "server url": "Server-URL:",
        "not connected": "Ikke tilkoblet.",
        manage: "Administrer",
        "chip connected": "Tilkoblet",
        "chip connection required": "Tilkobling kreves",
        "chip reconnect required": "Ny tilkobling kreves",
        "chip connection error": "Tilkoblingsfeil",
        "chip sign in required": "Innlogging kreves",
        "no account connected": "Ingen konto tilkoblet.",
        "no account": "Ingen konto.",
        "new access token": "Nytt tilgangstoken fra din forge",
        "access token": "Tilgangstoken",
        "generate a new token": "Generer et nytt token",
        "confirm access token": "Bekreft tilgangstoken"
    },
    AccountKubernetesTab: {
        "credentials section title": "Koble til Kubernetes-klusteret",
        "credentials section helper":
            "Legitimasjon for å direkte samhandle med Kubernetes API-serveren.",
        "init script section title": "Shell-skript",
        "init script section helper": ({ installKubectlUrl }) => (
            <>
                Dette skriptet gjør det mulig å bruke kubectl eller helm på din lokale
                maskin. <br />
                For å bruke det,{" "}
                <MuiLink href={installKubectlUrl} target="_blank">
                    installer kubectl på maskinen din
                </MuiLink>{" "}
                og kjør skriptet ved å kopiere og lime det inn i terminalen din.
                <br />
                Etter å ha gjort dette kan du bekrefte at det fungerer ved å kjøre
                kommandoen&nbsp;
                <code>kubectl get pods</code> eller <code>helm list</code>
            </>
        ),
        "expires in": ({ howMuchTime }) =>
            `Disse legitimasjonene er gyldige for de neste ${howMuchTime}`
    },
    AccountAiTab: {
        "ai providers title": "KI-leverandører",
        "default model": "Velg en standardmodell",
        retry: "Prøv igjen",
        "provided by organization": "Levert av organisasjonen din",
        manage: "Administrer",
        "custom providers section title": "Tilpassede AI-leverandører",
        "add custom ai provider": "Legg til tilpasset AI-leverandør",
        "save failed": "Kunne ikke lagre endringene.",
        "save failed details":
            "Endringene dine beholdes på denne siden. Prøv igjen om litt.",
        "gateway error": "Kunne ikke initialisere AI-gatewayen.",
        "gateway error details": "Sjekk tilkoblingen din og prøv igjen.",
        "unreadable config title": "AI-konfigurasjonen din kan ikke leses.",
        "unreadable config":
            "Tilbakestilling sletter dine egne leverandører, API-nøkler og modellvalg.",
        "reset config": "Tilbakestill AI-konfigurasjonen min"
    },
    ConfirmCustomProviderDeletionDialog: {
        "dialog title": "Slett denne egendefinerte KI-leverandøren",
        "dialog body":
            "Dette fjerner leverandøren og den lagrede påloggingsinformasjonen permanent fra nettleseren. Handlingen kan ikke angres.",
        cancel: "Avbryt",
        "delete provider": "Slett leverandør"
    },
    ProviderValueField: {
        copy: "Kopier",
        copied: "Kopiert"
    },
    ProviderCard: {
        connected: "Tilkoblet",
        "setup required": "Oppsett kreves",
        "connection error": "Tilkoblingsfeil"
    },
    ModelsSelection: {
        "model label": "Modell",
        "no models available": "Ingen modeller tilgjengelig",
        "no matching models": "Ingen samsvarende modeller",
        "deselect all": "Fjern alle valg",
        "more models": ({ count }) => `+${count} modeller`
    },
    ManageProvidersDialog: {
        "dialog title": "Administrer leverandører",
        "close aria label": "Lukk",
        "provider selector aria label": "Leverandør",
        "documentation title": "Dokumentasjon",
        "connection details title": "Tilkoblingsdetaljer",
        "connection details helper":
            "Vis og administrer hvordan Onyxia kobler til denne leverandøren.",
        "manage models title": "Administrer modeller",
        "manage models helper": "Velg modellene som er tilgjengelige i tjenestene dine.",
        "api base url": "API-grunn-URL",
        "api key": "API-nøkkel",
        "refresh credentials": "Oppdater legitimasjon",
        "test connection": "Test tilkoblingen",
        "delete provider": "Slett leverandør",
        cancel: "Avbryt",
        "save changes": "Lagre endringer",
        "save failed": "Kunne ikke lagre endringene.",
        "save failed details":
            "Endringene dine beholdes på denne siden. Prøv igjen om litt.",
        "api-key not provided": "API-nøkkel kreves.",
        "api-key not provided details":
            "Denne leverandøren trenger din egen API-nøkkel før den kan brukes.",
        "connection failed": "Tilkoblingen mislyktes.",
        "connection failed details":
            "Kontroller påloggingsinformasjonen eller endepunktet."
    },
    CustomProviderFormDialog: {
        "invalid name": "Velg et unikt leverandørnavn uten skråstrek (/).",
        "invalid api base": "Skriv inn en gyldig HTTP(S)-URL.",
        "deepseek provider option": "DeepSeek",
        "add custom provider title": "Tilpassede AI-leverandører",
        "custom provider section title": "Tilpassede AI-leverandører",
        "custom provider label field": "Etikett",
        "custom provider type field": "API-protokoll",
        "openai provider option": "OpenAI (native)",
        "openai compatible provider option": "OpenAI-kompatibel",
        "mistral provider option": "Mistral (native)",
        "anthropic provider option": "Anthropic (native)",
        "credentials section title": "Leverandørlegitimasjon",
        "credentials section subtitle":
            "Skriv inn legitimasjonen din. Den lagres i nettleseren.",
        "custom provider api base field": "API-basis-URL",
        "custom provider api key field": "API-nøkkel",
        "verification section title": "Bekreft og last inn modeller",
        "verification section subtitle":
            "Bekreft legitimasjonen og finn tilgjengelige modeller automatisk.",
        "provider test": "Test tilkobling",
        "provider testing": "Tester tilkobling...",
        "provider test success": "Tilkobling vellykket. Leverandøren er klar til bruk.",
        "provider save": "Legg til",
        "provider cancel": "Avbryt",
        "close aria label": "Lukk",
        "submission error": "Kunne ikke lagre denne leverandøren.",
        "submission error details": "Prøv igjen om litt.",
        "provider test error": "Tilkoblingen mislyktes.",
        "provider test error details":
            "Kontroller påloggingsinformasjonen eller endepunktet."
    },
    AccountVaultTab: {
        "credentials section title": "Vault credentials",
        "credentials section helper": ({ vaultDocHref, mySecretLink }) => (
            <>
                <MuiLink href={vaultDocHref} target="_blank">
                    Vault
                </MuiLink>{" "}
                is the system where &nbsp;
                <MuiLink {...mySecretLink}>dine hemmeligheter</MuiLink> er lagret.
            </>
        ),
        "init script section title": "Bruk vault fra terminalen din",
        "init script section helper": ({ vaultCliDocLink }) => (
            <>
                Last ned eller kopier <code>ENV</code> variabler som konfigurerer din
                lokale{" "}
                <MuiLink href={vaultCliDocLink} target="_blank">
                    Vault CLI
                </MuiLink>
            </>
        ),
        "expires in": ({ howMuchTime }) => `Token går ut om ${howMuchTime}`
    },
    AccountUserInterfaceTab: {
        title: "Grensesnittspreferanser",
        "enable dark mode": "Skru på mørk modus",
        "dark mode helper": "Lavlys-grensesnittstema med mørk bakgrunn.",
        "enable beta": "Aktiver beta-testmodus",
        "beta mode helper": "For avanserte plattformkonfigurasjoner og funksjoner.",
        "enable dev mode": "Aktiver utviklermodus",
        "dev mode helper": "Aktiver funksjoner som for øyeblikket er under utvikling",
        "Enable command bar": "Aktiver kommandolinjen",
        "Enable command bar helper": ({ imgUrl }) => (
            <>
                <MuiLink href={imgUrl} target="_blank">
                    Kommandolinjen
                </MuiLink>{" "}
                gir deg innsikt i kommandoene som kjøres på dine vegne når du samhandler
                med brukergrensesnittet.
            </>
        )
    },
    SettingField: {
        "copy tooltip": "Kopier til utklippstavlen",
        language: "Bytt språk",
        "service password": "Standard servicepassord",
        "service password helper text": ({ groupProjectName }) => (
            <>
                Dette er standardpassordet som brukes for å beskytte dine kjørende
                tjenester. <br />
                Når du starter en tjeneste, blir passordfeltet i sikkerhetsfanen
                forhåndsutfylt med dette passordet. <br />
                Ved å klikke på{" "}
                <Icon size="extra small" icon={getIconUrlByName("Refresh")} /> ikonet vil
                generere et nytt tilfeldig passord. Vær imidlertid oppmerksom på at det
                ikke vil oppdatere passordet for tjenester som allerede kjører. <br />
                Tjenestepassordet er det Onyxia får deg til å kopiere til utklippstavlen
                din før du får tilgang til en kjørende tjeneste. <br />
                {groupProjectName !== undefined && (
                    <>
                        Vær oppmerksom på at dette passordet deles blant alle medlemmer av
                        prosjektet ({groupProjectName}).
                    </>
                )}
            </>
        ),
        "not yet defined": "Ikke definert ennå",
        "reset helper dialogs": "Tilbakestill instruksjonsvinduer",
        reset: "Tilbakestill",
        "reset helper dialogs helper text":
            "Tilbakestill meldingsvinduer som er bedt om å ikke vises igjen"
    },
    ConfirmBucketCreationAttemptDialog: {
        "bucket does not exist title": ({ bucket }) => `Bucket ${bucket} finnes ikke`,
        "bucket does not exist body": "Vil du prøve å opprette den nå?",
        no: "Nei",
        yes: "Ja",
        "success title": "Vellykket",
        "failed title": "Feilet",
        "success body": ({ bucket }) => `Bucket ${bucket} ble opprettet.`,
        "failed body": ({ bucket }) => `Kunne ikke opprette ${bucket}.`,
        ok: "Ok"
    },
    ConfirmOverwriteDialog: {
        "dialog title": "Filen finnes allerede",
        "dialog body": "Vil du overskrive den eksisterende filen?",
        "no, keep the existing file": "Nei, behold den eksisterende filen",
        "yes, overwrite": "Ja, overskriv"
    },
    ConfirmCustomS3ConfigDeletionDialog: {
        "dialog title": "Bekreft sletting av egendefinert S3-konfigurasjon?",
        cancel: "Avbryt",
        yes: "Ja"
    },
    DisplayErrorDialog: {
        error: "Feil",
        ok: "Ok"
    },
    S3Explorer: {
        "page header title": "Datalagring",
        "no profile title": "Koble til objektlagringen din",
        "no profile description":
            "Opprett en S3-profil for å koble til lagringen og utforske filene dine.",
        "create profile": "Opprett profil",
        back: "Tilbake",
        refresh: "Oppdater",
        upload: "Last opp",
        "create new folder": "Opprett ny mappe",
        "download file": "last ned fil"
    },
    S3FileRequest: {
        "page title": "Last opp forespurte filer",
        "page description":
            "Noen har delt denne sikre lenken slik at du kan sende filer direkte til lagringsområdet deres.",
        "s3 server destination": "Du laster opp til denne S3-serveren:",
        "s3 location destination": "På denne plasseringen:",
        "expires on": ({ date }) => `Denne lenken utløper ${date}`,
        "link expired": "Denne opplastingslenken har utløpt",
        "link expired description":
            "Be personen som delte lenken med deg, om å opprette en ny lenke.",
        "drop files": "Dra og slipp filene dine her",
        "drop files active": "Slipp filene for å laste dem opp",
        "drop files hint": "Opplastingen starter så snart du velger filene.",
        "choose files": "Velg filer",
        "all files uploaded": "Filene dine er sendt",
        "all files uploaded description":
            "Du kan lukke denne siden eller legge til flere filer så lenge lenken er gyldig.",
        "uploads title": "Opplastingene dine",
        uploading: ({ percent }) => `Laster opp · ${percent} %`,
        uploaded: "Lastet opp",
        "upload failed": "Opplastingen mislyktes",
        "cancel upload": "Avbryt opplasting",
        "retry upload": "Prøv opplastingen på nytt"
    },
    S3ShareObjectDialogContainer: {
        "dialog title": "Del objekt"
    },
    S3FileRequestCreationDialogContainer: {
        "dialog title": "Be om filer"
    },
    S3SharePrefixDialogContainer: {
        "dialog title": "Del mappe"
    },
    S3BookmarksBar: {
        "s3 bookmarks aria label": "S3-bokmerker",
        "show more bookmarks": "Vis flere bokmerker"
    },
    S3BookmarkItem: {
        "open bookmark": "Åpne bokmerke",
        "open bucket": "Åpne bucket",
        "bookmark actions": "Bokmerkehandlinger",
        rename: "Gi nytt navn",
        delete: "Slett",
        "rename bookmark": "Gi bokmerke nytt navn",
        "delete bookmark": "Slett bokmerke"
    },
    S3BookmarksEntryPointList: {
        "s3 bookmark entry points aria label": "S3-bokmerkeinnganger",
        bookmarks: "Bokmerker",
        "no bookmarks yet": "Ingen bokmerker ennå.",
        "storage locations": "Lagringssteder"
    },
    S3DialogCopyField: {
        "generating url": "Genererer URL...",
        copy: "Kopier",
        copied: "Kopiert"
    },
    S3DialogItemSummary: {
        public: "Offentlig"
    },
    S3ProfileSelect: {
        "select s3 profile aria label": "Velg S3-profil",
        "profile settings aria label": "Profilinnstillinger",
        "s3 profiles aria label": "S3-profiler",
        "new s3 profile": "Ny S3-profil"
    },
    S3SelectionActionBar: {
        duplicate: undefined,
        "move to": undefined,
        rename: undefined,
        "more actions": "Flere handlinger",
        "request files": "Be om filer",
        download: "Last ned",
        delete: "Slett",
        "copy s3 uri": "Kopier S3-URI",
        copied: "Kopiert",
        "copy s3 uri tooltip": ({ s3UriStr }) => `Kopier "${s3UriStr}"`,
        "add to bookmarks": "Legg til i bokmerker",
        "delete from bookmarks": "Fjern fra bokmerker",
        share: "Del",
        "make public": "Gjør offentlig",
        "make private": "Gjør privat",
        "one selected": "1 valgt",
        "many selected": ({ count }) => `${count} valgt`,
        "clear selection": "Fjern valg"
    },
    ConfirmAbortUploadDialog: {
        "dialog title": "Avbryte opplasting?",
        "dialog body": "Opplastingen er ikke fullført. Vil du avbryte opplastingen?",
        "continue upload": "Fortsett opplasting",
        "cancel upload": "Avbryt opplasting"
    },
    S3Uploads: {
        "uploading count": ({ count }) =>
            `Laster opp ${count} element${count === 1 ? "" : "er"}...`,
        "upload count": ({ count }) => `${count} opplasting${count === 1 ? "" : "er"}`,
        "expand uploads": "Utvid opplastinger",
        "collapse uploads": "Skjul opplastinger",
        "close uploads": "Lukk opplastinger",
        "uploading status": "Laster opp...",
        completed: "Fullført",
        error: "Feil",
        "uploaded size of total size": ({ uploadedSize, totalSize }) =>
            `${uploadedSize} av ${totalSize}`,
        of: "av",
        "open uploaded directory": "Åpne opplastet mappe",
        "cancel upload": "Avbryt opplasting",
        "retry upload": "Prøv opplasting på nytt"
    },
    CustomNoRowsOverlay: {
        "no rows": "Ingen rader"
    },
    DataTextEditor: {
        "not a valid format": ({ format }) => `Ikke gyldig format: ${format}`,
        format: "Format",
        "all defaults": "Alle standardverdier",
        schema: "Skjema"
    },
    JsonSchemaDialog: {
        "json schema": "JSON-skjema",
        ok: "Ok"
    },
    GitRepositoryFormField: {
        "connect a forge to use your repositories":
            "Koble til en Git-leverandør for å bruke depotene dine:",
        "connect another forge": "Koble også til:",
        "fix in account": "Rett opp i Min konto",
        "mode forges": "Mine repositorier",
        "mode url": "Git-URL",
        "repository placeholder": "Repositorier eller Git-URL",
        "repository url": "Repository-URL",
        "url anonymous":
            "Ikke på en tilkoblet Git-leverandør: klonet uten autentisering, repositoryet må være offentlig.",
        "url with credentials":
            "Fjern brukernavn og token fra url-en: de ville blitt lagret med oppstartskonfigurasjonen. Koble til Git-leverandøren i stedet.",
        "more repositories": "Vis flere repositoryer",
        branch: "Gren",
        "no branch found": "Ingen gren funnet, den som er skrevet inn brukes",
        "no branch suggestion":
            "Ingen forslag for dette repositoryet, skriv inn grenen eller la feltet stå tomt for standardgrenen.",
        "recent repositories": "Nylig aktive repositoryer, velg ett",
        "matching repositories": "Samsvarende repositoryer, velg ett",
        "no repository found": "Ingen repository funnet",
        "search failed":
            "Repositoryene kunne ikke listes, sjekk tilkoblingen under Min konto > Git.",
        "forge not connected":
            "Dette repositoryet er på en Git-leverandør du ikke er koblet til: tjenesten vil ikke ha legitimasjon for det.",
        "no forge connected": "Ingen Git-leverandør tilkoblet.",
        "connect a forge": "Koble til en under Min konto",
        optional: "Valgfritt",
        "repositories unavailable": "Repositorier utilgjengelige",
        "repositories unavailable hint":
            "Koble til på nytt eller bytt Git-profil for å laste inn repositoriene dine.",
        "git profile": "Git-profil",
        search: "Søk",
        "connected as": ({ username }) => `Tilkoblet som @${username}`,
        "sign in": "Logg inn",
        reconnect: "Koble til på nytt",
        "try again": "Prøv igjen",
        "open account": "Åpne Min konto",
        manage: "Administrer",
        "connect your account title": "Koble til Git-kontoen din",
        "connect your account": "Logg inn for å bla gjennom og velge repositoriene dine.",
        "connect your account with a token":
            "Legg til et personlig tilgangstoken i Min konto for å bla gjennom repositoriene dine.",
        "reconnect title": ({ forgeName }) => `Koble til ${forgeName} på nytt`,
        "session ended": ({ forgeName }) =>
            `${forgeName}-økten din er utløpt. Koble til på nytt for å få tilgang til repositoriene dine.`,
        "authentication failed": "Autentisering mislyktes",
        "clear repository": "Fjern repositoriet",
        "select a branch": "Velg en gren"
    },
    SelectFormField: {
        "empty string": "(Tom streng)"
    },
    CreateOrRenameBookmarkDialog: {
        "dialog title": "Bokmerkenavn",
        "add dialog title": "Legg denne plasseringen til i bokmerker",
        "rename dialog title": "Gi bokmerke nytt navn",
        "dialog subtitle":
            "Lagre denne S3-plasseringen slik at du finner den raskere senere.",
        "bookmarkName textField label": "Navn",
        "bookmarkName textField empty error": "Bokmerkenavnet kan ikke være tomt",
        "copy s3 uri aria label": "Kopier S3-URI",
        cancel: "Avbryt",
        ok: "Ok",
        "add to bookmarks": "Legg til i bokmerker",
        "rename bookmark": "Gi bokmerke nytt navn"
    },
    DirectoryCreationDialog: {
        "dialog title": "Opprett en mappe",
        "dialog subtitle": "Opprett et mappelignende prefiks på denne plasseringen",
        "dialog body":
            "S3 lagrer ikke mapper som ekte objekter. Denne handlingen åpner bare et nytt prefikssegment fra den gjeldende plasseringen, slik at du kan laste opp objekter under det. Mappen vises når det finnes minst ett objekt med dette prefikset; tomme mapper finnes ikke i S3.",
        "folderName textField label": "Mappenavn",
        "folderName textField empty error": "Mappenavnet kan ikke være tomt",
        "folderName textField duplicate error": "Mappenavnet finnes allerede",
        cancel: "Avbryt",
        "create folder": "Opprett mappe"
    },
    MakePrefixPublicDialog: {
        "dialog title": "Gjør prefikset offentlig",
        "make public dialog title": "Gjør dette prefikset offentlig?",
        "make private dialog title": "Gjør dette prefikset privat?",
        "make public dialog body main":
            "Alle filer i dette prefikset blir tilgjengelige for alle med en lenke, inkludert nåværende og fremtidig innhold.",
        "make public dialog body alternative":
            "Hvis du vil dele bestemte filer eller begrense tilgang over tid, kan du opprette en delingslenke i stedet.",
        "make private dialog body main":
            "Alle filer i dette prefikset er tilgjengelige for alle med en lenke, inkludert nåværende og fremtidig innhold. Når prefikset gjøres privat, fjernes offentlig tilgang.",
        "make private dialog body alternative":
            "Hvis du vil dele bestemte filer eller begrense tilgang over tid, kan du opprette en delingslenke i stedet.",
        "dialog body": ({ s3Uri, s3UriClassName }) => (
            <>
                Du er i ferd med å gjøre <span className={s3UriClassName}>{s3Uri}</span>{" "}
                offentlig. Alle kan liste opp og laste ned alle nåværende og fremtidige
                objekter i dette prefikset.
                <br />
                <br />
                Nedlastingslenker du deler for objekter i dette prefikset, utløper aldri.
            </>
        ),
        cancel: "Avbryt",
        "make public": "Gjør offentlig",
        "make private": "Gjør privat"
    },
    S3ExplorerMainView: {
        duplicate: undefined,
        "move to": undefined,
        rename: undefined,
        "more actions": "Flere handlinger",
        "request files": "Be om filer",
        "create prefix dialog title": "Opprett prefiks",
        "create prefix dialog subtitle":
            "Opprett et nytt prefiks i gjeldende S3-plassering.",
        "prefix name field label": "Prefiksnavn",
        "prefix name empty error": "Prefiksnavnet kan ikke være tomt.",
        cancel: "Avbryt",
        "create prefix": "Opprett prefiks",
        "delete selection dialog title": "Slett utvalg",
        "delete selection dialog subtitle":
            "Denne handlingen sletter de valgte elementene permanent.",
        "delete selection dialog body": ({ count }) =>
            `Du er i ferd med å slette ${count} valgt${count > 1 ? "e elementer" : " element"}. Hvis du sletter et prefiks, slettes også alt innholdet i det.`,
        delete: "Slett",
        share: "Del",
        download: "Last ned",
        "copy s3 uri": "Kopier S3-URI",
        copied: "Kopiert",
        "copy s3 uri tooltip": ({ s3UriStr }) => `Kopier "${s3UriStr}"`,
        "add to bookmarks": "Legg til i bokmerker",
        "delete from bookmarks": "Slett fra bokmerker",
        "make public": "Gjør offentlig",
        "make private": "Gjør privat",
        folder: "Mappe",
        object: "Objekt",
        "folder is public": "Mappen er offentlig",
        "folder is private": "Mappen er privat",
        today: "I dag",
        yesterday: "I går",
        "access denied": "Tilgang nektet",
        "bucket not found": "Bucket ikke funnet",
        "CORS error": "CORS-feil",
        error: "Feil",
        "access denied description":
            "Du har ikke tillatelse til å vise denne S3-plasseringen.",
        "bucket not found description":
            "Den forespurte bucket-en finnes ikke eller er ikke tilgjengelig med gjeldende profil.",
        "CORS error description": ({ bucket, origin }) =>
            `Kan ikke få tilgang til bucketen «${bucket}» fra ${origin}. Bucketens CORS-policy tillater kanskje ikke forespørsler fra dette nettstedet. Oppdater S3 CORS-konfigurasjonen for å tillate denne opprinnelsen, og prøv på nytt.`,
        "select item": ({ itemName }) => `Velg ${itemName}`,
        "select all items": "Velg alle elementer",
        public: "Offentlig",
        deleting: "Sletter...",
        uploading: "Laster opp",
        "drag and drop to import files": "Dra og slipp for å importere filer",
        "go back": "Gå tilbake",
        "no objects found": "Ingen objekter funnet",
        "no objects found description": ({ s3UriStr }) =>
            `Det finnes ingen objekter med nøkkel som starter med "${s3UriStr}".`,
        "this prefix is empty": "Dette prefikset er tomt",
        "empty prefix description":
            "Last opp filer eller opprett en mappe for å begynne å fylle denne plasseringen.",
        "empty prefix upload description": "Velg hvordan filer skal legges til her.",
        "upload files": "Last opp filer",
        "upload files from device description":
            "Velg filer fra datamaskinen din for å laste dem opp her.",
        "create upload link": "Opprett opplastingslenke",
        "create upload link description":
            "Lag en delbar lenke som lar en annen person laste opp filer her.",
        "drop files here hint":
            "Slipp filer hvor som helst i dette området for å laste dem opp.",
        "new folder": "Ny mappe",
        name: "Navn",
        "last modified": "Sist endret",
        size: "Størrelse"
    },
    S3ShareObjectDialog: {
        "generating public URL": "Genererer offentlig URL...",
        "copy public URL aria label": "Kopier offentlig URL",
        "signed URL with limited validity period":
            "Signert URL med begrenset gyldighetsperiode",
        "signed link validity aria label": "Gyldighetsperiode for signert lenke",
        "generating signed URL": "Genererer signert URL...",
        "copy signed URL aria label": "Kopier signert URL",
        "public sharing note":
            "Alle med URL-en kan få tilgang til dette objektet. Lenken utløper aldri fordi objektet ligger i et offentlig prefiks.",
        "signed URL expiration note":
            "For å dele en URL som ikke utløper, gjør et av de overordnede prefiksene til dette objektet offentlig.",
        "validity duration one hour": "1 time",
        "validity duration one day": "1 dag",
        "validity duration one week": "1 uke",
        "selected duration": "den valgte varigheten"
    },
    S3FileRequestCreationDialog: {
        description:
            "Del denne lenken med hvem som helst, også personer uten konto på denne Onyxia-instansen, slik at de kan laste opp filer fra datamaskinen sin direkte til denne mappen.",
        "overwrite warning":
            "Filer som lastes opp via denne lenken, lagres direkte i denne mappen. Hvis en opplastet fil har samme navn og bane som en eksisterende fil, blir den eksisterende filen erstattet.",
        "create empty folder instead": "Opprett en tom mappe i stedet",
        "link settings": "Lenkeinnstillinger",
        "link expires after": "Lenken utløper etter",
        "link validity aria label": "Opplastingslenkens gyldighet",
        "maximum size per file": "Maksimal størrelse per fil",
        "maximum file size aria label": "Maksimal størrelse per opplastet fil",
        "upload link": "Opplastingslenke",
        "generating upload link": "Genererer opplastingslenke...",
        "copy upload link aria label": "Kopier opplastingslenke",
        "generation failed": "Opplastingslenken kunne ikke genereres.",
        retry: "Prøv igjen",
        "security note":
            "Alle med denne lenken kan laste opp filer til mappen frem til lenken utløper. Lenken gir ikke tilgang til å vise eller laste ned eksisterende filer. En opplastet fil erstatter imidlertid en eksisterende fil hvis de har samme navn og bane.",
        "validity duration one hour": "1 time",
        "validity duration one day": "1 dag",
        "validity duration one week": "1 uke",
        "no limit": "Ingen grense"
    },
    S3SharePrefixDialog: {
        "copy folder URL aria label": "Kopier mappe-URL",
        "public sharing note":
            "Alle med denne lenken kan åpne mappen, også uten en konto. Lenken er tilgjengelig fordi mappen eller et av elementene under den er gjort offentlig."
    },
    S3ProfileDialog: {
        "edit sub profile title": "Rediger underprofil",
        "create sub profile title": "Opprett en underprofil",
        "detail title": "S3-profildetaljer",
        "create title": "Ny egendefinert S3-profil",
        "edit title": "Rediger egendefinert S3-profil",
        "close aria label": "Lukk S3-profildialog"
    },
    S3ProfileDetails: {
        "read everything": "Les alt som overordnet profil kan lese",
        "custom policy": "Egendefinert JSON-policy",
        "sub profile": "Underprofil",
        "sub profile title": "Begrenset underprofil",
        "sub profile subtitle":
            "Opprett en profil med samme rolle, men med tilgang kun til enkelte plasseringer, f.eks. for å gi begrensede legitimasjoner til en tjeneste eller en KI-agent.",
        "create sub profile": "Opprett en underprofil",
        "permissions title": "Tillatelser",
        "permissions subtitle": ({ parentProfileName }) =>
            `Begrenset til disse plasseringene, avledet fra profilen "${parentProfileName}".`,
        read: "Les",
        "read-write": "Les og skriv",
        "read only": "Skrivebeskyttet",
        custom: "Egendefinert",
        edit: "Rediger",
        delete: "Slett",
        "connection details title": "Tilkoblingsdetaljer",
        "connection details subtitle":
            "Bruk disse verdiene når du konfigurerer S3-klienter utenfor utforskeren.",
        "endpoint url label": "Endepunkt-URL",
        "default region label": "Standardregion",
        "access credentials title": "Tilgangslegitimasjon",
        "access credentials anonymous subtitle":
            "Denne profilen viser ikke legitimasjon. Bruk anonym S3-tilgang der målbøtten tillater det.",
        "access credentials subtitle":
            "Kopier verdien som kreves av klienten du konfigurerer.",
        "access key id label": "Tilgangsnøkkel-ID",
        "secret access key label": "Hemmelig tilgangsnøkkel",
        "session token label": "Økt-token",
        "environment variable": "Miljøvariabel",
        "no expiration": "Ingen utløpstid er annonsert for denne legitimasjonen.",
        expires: ({ expirationTime }) => `Utløper ${expirationTime}.`,
        renewing: "Fornyer...",
        "renew tokens": "Forny tokens",
        "init script title": "For å få tilgang til lagringen utenfor Datalab-tjenester",
        "init script subtitle":
            "Last ned eller kopier init-skriptet i programmeringsspråket du ønsker.",
        "technology aria label": "Teknologi",
        download: "Last ned",
        "select s3 profile aria label": "Velg S3-profil",
        "s3 profiles aria label": "S3-profiler",
        "new s3 profile": "Ny S3-profil",
        "copy aria label": ({ what }) => `Kopier ${what}`,
        copied: "Kopiert",
        copy: "Kopier"
    },
    S3SubProfileForm: {
        "is required": "Dette feltet er obligatorisk.",
        "profile name already used": "Dette profilnavnet er allerede i bruk.",
        "no permission": "Gi tilgang til minst én plassering.",
        "invalid json": "Ugyldig JSON.",
        "missing statement": 'Policyen må inneholde en ikke-tom "Statement"-liste.',
        "policy too long": "Policyen overskrider maksimal størrelse som STS godtar.",
        "invalid location": "Forventet format: s3://bucket/sti/",
        "location already added": "Denne plasseringen er allerede i listen.",
        read: "Les",
        "read-write": "Les og skriv",
        "profile title": "Profil",
        "profile subtitle": ({ parentProfileName }) =>
            `Begrenset versjon av profilen "${parentProfileName}". Den kan aldri ha flere rettigheter enn overordnet profil.`,
        "profile name label": "Profilnavn",
        "profile name locked":
            "Navnet kan ikke endres, det identifiserer bokmerkene til denne profilen.",
        "permissions title": "Tillatelser",
        "permissions subtitle": "Alt som ikke er oppført her, nektes.",
        "reset to simple mode": "Tilbake til enkel modus (forkaster endringene)",
        "read everything title": "Les alt som overordnet profil kan lese",
        "parent access denied": ({ parentProfileName }) =>
            `"${parentProfileName}" har ikke tilgang til denne plasseringen, denne tillatelsen har ingen effekt.`,
        "access aria label": ({ location }) => `Tilgang til ${location}`,
        "remove location aria label": ({ location }) => `Fjern ${location}`,
        "new location placeholder": "s3://bucket/sti/ eller velg et bokmerke",
        browse: "Bla gjennom…",
        "policy editor description":
            "AWS IAM-sesjonspolicy. Den kombineres med tillatelsene til overordnet profil: den kan bare begrense dem.",
        "policy editor generated notice":
            "Generert fra enkel modus, rediger den for å bytte til en egendefinert policy.",
        "valid policy": "Gyldig policy",
        "policy length": ({ length, maxLength }) => `${length} / ${maxLength} tegn`,
        "edit warning": ({ profileName }) =>
            `Tjenester som allerede er startet med "${profileName}" beholder sine tidligere tillatelser til legitimasjonen utløper.`,
        back: "Tilbake",
        "save anyway": "Lagre likevel",
        cancel: "Avbryt",
        "create sub profile": "Opprett underprofil",
        "save changes": "Lagre endringer",
        "picker title": "Velg en mappe",
        "picker subtitle": ({ parentProfileName }) =>
            `Blar med tillatelsene til "${parentProfileName}".`,
        "picker root": "Bokmerker",
        "picker no sub folder": "Ingen undermappe.",
        "picker error": "Denne mappen kan ikke listes.",
        "picker select": "Velg denne mappen",
        "policy json label": "Sesjonspolicy (JSON)",
        "add location": ({ location }) => `Legg til ${location}`,
        "simple mode": "Enkel",
        "advanced mode": "JSON (avansert)",
        "custom policy notice":
            "Denne underprofilen bruker en egendefinert JSON-policy som ikke kan vises som en liste over plasseringer."
    },
    S3ProfileForm: {
        "must be an url": "Skriv inn en gyldig URL.",
        "is required": "Dette feltet er obligatorisk.",
        "not a valid access key id": "Skriv inn en gyldig tilgangsnøkkel-ID.",
        "profile name already used": "Dette profilnavnet er allerede i bruk.",
        "connection details title": "Tilkoblingsdetaljer",
        "connection details subtitle":
            "Definer profilnavnet og S3-endepunktet som brukes av utforskeren.",
        "profile name label": "Profilnavn",
        "s3 service url label": "URL til S3-tjenesten",
        "s3 service url helper": "Eksempel: https://minio.lab.example.net",
        "default region label": "Standardregion",
        "default region helper": "Eksempel: eu-west-1, la stå tomt hvis du er usikker",
        "url style title": "URL-stil",
        "url style subtitle":
            "Angi hvordan S3-serveren formaterer URL-en for nedlasting av filer.",
        "path style": "Stistil",
        "virtual hosted style": "Virtual-hosted stil",
        example: "Eksempel",
        "account credentials title": "Kontolegitimasjon",
        "account credentials subtitle":
            "Velg om profilen bruker anonym tilgang eller eksplisitt legitimasjon.",
        "anonymous access": "Anonym tilgang",
        "access key id label": "Tilgangsnøkkel-ID",
        "access key id helper": "Eksempel: ASIAIOSFODNN7EXAMPLE",
        "secret access key label": "Hemmelig tilgangsnøkkel",
        "secret access key helper": "Eksempel: wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY",
        "session token label": "Økt-token",
        "session token helper":
            "Valgfritt. La stå tomt når legitimasjonen ikke inneholder et økt-token.",
        cancel: "Avbryt",
        "save configuration": "Lagre konfigurasjon",
        "create profile": "Opprett profil"
    },
    MySecrets: {
        "page title - my secrets": "Mine hemmeligheter",
        "what this page is used for - my secrets":
            "Her kan du definere variabler som vil være tilgjengelige i tjenestene dine som miljøvariabler.",
        "learn more - my files": "For å lære mer om filbehandling,",
        "help content": ({ accountTabLink, docHref }) => (
            <>
                Les{" "}
                <MuiLink href={docHref} target="_blank">
                    dokumentasjonen vår
                </MuiLink>
                . &nbsp;
                <MuiLink {...accountTabLink}>
                    Konfigurer den lokale Vault CLI-en din
                </MuiLink>
                .
            </>
        )
    },
    SecretsExplorerItem: {
        description: "beskrivelse"
    },
    SecretsExplorerButtonBar: {
        secret: "hemmelighet",
        rename: "gi nytt navn",
        delete: "slett",
        "create secret": "Opprett hemmelighet",
        "copy path": "Bruk i en tjeneste",
        "create new empty directory": "Opprett katalog",
        refresh: "oppdater",
        "create what": ({ what }) => `Opprett ${what}`,
        new: "Ny"
    },
    SecretsExplorerItems: {
        "empty directory": "Denne katalogen er tom"
    },
    SecretsExplorer: {
        file: "fil",
        secret: "hemmelighet",
        create: "opprett",
        cancel: "avbryt",
        delete: "slett",
        "do not display again": "Ikke vis igjen",

        "untitled what": ({ what }) => `uten_tittel_${what}`,
        directory: "mappe",
        "deletion dialog title": ({ deleteWhat }) => `Slett ${deleteWhat}?`,
        "deletion dialog body": ({ deleteWhat }) =>
            `Du er i ferd med å slette ${deleteWhat}.
      Denne handlingen kan ikke angres.`,
        "already a directory with this name":
            "Det finnes allerede en mappe med dette navnet",
        "can't be empty": "Kan ikke være tom",
        "new directory": "Ny katalog"
    },
    MySecretsEditor: {
        "do not display again": "Ikke vis igjen",
        "add an entry": "Legg til en ny variabel",
        "environnement variable default name": "NY_VAR",
        "table of secret": "hemmelighetstabell",

        "key column name": "Variabelnavn",
        "value column name": "Verdi",
        "unavailable key": "Allerede i bruk",
        "invalid key empty string": "Navn påkrevd",
        "invalid key _ not valid": "Kan ikke være bare _",
        "invalid key start with digit": "Kan ikke starte med et tall",
        "invalid key invalid character": "Ugyldig tegn",
        "use this secret": `Bruk i tjenester`,
        "use secret dialog title": "Bruk i en tjeneste",
        "use secret dialog subtitle": "Stien til hemmeligheten er kopiert",
        "use secret dialog body": `
      Når du starter en tjeneste (RStudio, Jupyter osv.), går du til
      hemmelighetsfanen og lim inn stien til hemmeligheten som er gitt for dette
      formålet.
      Verdiene blir injisert som miljøvariabler.
    `,
        "use secret dialog ok": "Forstått"
    },
    MySecretsEditorRow: {
        "key input desc": "Miljøvariabelnavn",
        "value input desc": "Miljøvariabelverdi"
    },
    Header: {
        login: "Logg inn",
        logout: "Logg ut",
        region: "Region"
    },
    ProjectSelect: {
        project: "Prosjekt"
    },
    LeftBar: {
        reduce: "Reduser",
        home: "Hjem",
        account: "Min konto",
        catalog: "Tjenestekatalog",
        myServices: "Mine tjenester",
        mySecrets: "Mine hemmeligheter",
        "divider: services features": "Tjenestefunksjoner",
        "divider: external services features": "Eksterne tjenestefunksjoner",
        "divider: onyxia instance specific features":
            "Onyxia-instansspesifikke funksjoner",
        dataExplorer: "Datautforsker",
        dataCollection: "Samlingseksplorer",
        s3Explorer: "Datalagring",
        sqlOlapShell: "SQL OLAP-Skall"
    },
    AutoLogoutCountdown: {
        "are you still there": "Er du fortsatt der?",
        "you'll soon be automatically logged out":
            "Du vil snart bli logget ut automatisk."
    },
    Page404: {
        "not found": "Side ikke funnet"
    },
    PortraitModeUnsupported: {
        instructions:
            "For å bruke denne appen på telefonen din, må du aktivere rotasjonssensoren og snu telefonen."
    },
    MaybeAcknowledgeConfigVolatilityDialog: {
        "dialog title": "Vær oppmerksom, konfigurasjoner er flyktige",
        "dialog body": `Denne Onyxia-instansen implementerer ikke noen persistensmekanisme for lagring av konfigurasjoner. 
            Alle konfigurasjoner lagres i nettleserens lokale lagring. Dette betyr at hvis du tømmer nettleserens lokale 
            lagring eller bytter nettleser, vil du miste alle dine konfigurasjoner.`,
        "do not show next time": "Ikke vis denne meldingen igjen",
        cancel: "Avbryt",
        "I understand": "Jeg forstår"
    },
    Home: {
        "title authenticated": ({ userFirstname }) => `Velkommen ${userFirstname}!`,
        title: "Velkommen til Onyxia datalab",
        "new user": "Ny på datalaben?",
        login: "Logg inn",
        subtitle: "Arbeid med Python eller R, nyt all databehandlingskraften du trenger!",
        cardTitle1: "Et ergonomisk miljø og behovstilpassede tjenester",
        cardTitle2: "Et aktivt og entusiastisk fellesskap til din tjeneste",
        cardTitle3: "Rask, fleksibel og nettbasert dataoppbevaring",
        cardText1:
            "Analyser data, utfør distribuert databehandling og dra nytte av en stor katalog med tjenester. Reserver den databehandlingskraften du trenger.",
        cardText2:
            "Bruk og del tilgjengelige ressurser: opplæringsprogrammer, opplæring og utvekslingskanaler.",
        cardText3:
            "Få enkel tilgang til dataene dine og de som er tilgjengelige for deg fra programmene dine - implementering av S3 API",
        cardButton1: "Se gjennom katalogen",
        cardButton2: "Bli med i fellesskapet",
        cardButton3: "Se på dataene"
    },
    Catalog: {
        header: "Tjenestekatalog",
        "no result found": ({ forWhat }) => `Ingen resultater funnet for ${forWhat}`,
        "search results": "Søkeresultat",
        search: "Søk",
        "title all catalog": "Alle"
    },
    CatalogChartCard: {
        launch: "Start",
        "learn more": "Lær mer"
    },
    CatalogNoSearchMatches: {
        "no service found": "Ingen tjeneste funnet",
        "no result found": ({ forWhat }) => `Ingen resultater funnet for ${forWhat}`,
        "check spelling": "Vennligst kontroller stavemåten eller prøv å utvide søket.",
        "go back": "Tilbake til hovedtjenester"
    },
    Launcher: {
        sources: ({
            helmChartName,
            helmChartRepositoryName,
            labeledHelmChartSourceUrls
        }) => (
            <>
                Du er i ferd med å starte{" "}
                {
                    <MaybeLink href={labeledHelmChartSourceUrls.helmChartSourceUrl}>
                        {helmChartName}
                    </MaybeLink>
                }{" "}
                fra tjenestekatalogen{" "}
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
                        Den er basert på Docker-malen{" "}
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
        "download as script": "Last ned som skript",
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
            >{`Vi har designet kommandolinjen for å gi deg full kontroll over tjenestene du kjører på Kubernetes.
Her er det du trenger å vite:

#### Hva er disse Helm-kommandoene?

Disse kommandoene er de Helm-kommandoene som Onyxia API vil utføre på dine vegne i ditt Kubernetes-navnerom.
Dette gir deg innsikt i hva som skjer i kulissene når du jobber med brukergrensesnittet.

#### Sanntidsoppdateringer

Når du bruker grensesnittet, vil Helm-kommandoene automatisk oppdatere seg for å reflektere hva du gjør.

#### Hvorfor bør jeg bry meg?

- **Gjennomsiktighet:** Vi mener du har rett til å vite hvilke handlinger som utføres i ditt miljø.
- **Læring:** Å forstå disse kommandoene kan gi innsikt i Kubernetes og Helm, og gi bedre kunnskap.
- **Manuell utførelse:** Du kan kopiere og lime inn disse kommandoene i en terminal med skrivetilgang til Kubernetes, som lar deg starte tjenesten manuelt.

#### Hvordan kan jeg kjøre disse kommandoene manuelt?

${
    k8CredentialsHref === undefined
        ? ""
        : "Det er to måter å kjøre disse kommandoene på:  "
}

${
    k8CredentialsHref === undefined
        ? ""
        : `
- **Lokal terminal:** Gå til [\`Min konto -> Kubernetes-fanen\`](${k8CredentialsHref}).
  Her vil du finne legitimasjonen som lar deg kjøre kommandoer i ditt Kubernetes-navnerom fra din lokale terminal.
`
}

- Hvis denne Onyxia-instansen har tjenester som VSCode eller Jupyter, kan du åpne en terminal innenfor disse tjenestene og kjøre kommandoer der.
  For konstruktive eller destruktive kommandoer må du starte tjenesten din med Kubernetes-rolle \`admin\` eller \`edit\`.

Ved å kjøre kommandoen manuelt, vil du fortsatt kunne se tjenesten i [\`Mine tjenester\`](${myServicesHref}) siden som om den var startet via brukergrensesnittet.

Du kan deaktivere kommandolinjen i [\`Min konto -> Grensesnitt preferanse-fanen\`](${interfacePreferenceHref}).

Utforsk gjerne og ta kontroll over tjenestene du kjører på Kubernetes!
        `}</Markdown>
        ),
        form: "Skjema",
        editor: "Teksteditor"
    },
    AcknowledgeSharingOfConfigConfirmDialog: {
        "acknowledge sharing of config confirm dialog title":
            "Vær oppmerksom, konfigurasjoner deles",
        "acknowledge sharing of config confirm dialog subtitle": ({
            groupProjectName
        }) => `Hvis du lagrer
        denne konfigurasjonen, vil hvert medlem av prosjektet ${groupProjectName} være i stand til å starte det.`,
        "acknowledge sharing of config confirm dialog body": `Selv om ingen personlig informasjon har blitt automatisk injisert
        av Onyxia, vær forsiktig så du ikke deler sensitiv informasjon i den gjenopprettbare konfigurasjonen.`,
        cancel: "Avbryt",
        "i understand, proceed": "Jeg forstår, fortsett"
    },
    AutoLaunchDisabledDialog: {
        ok: "Ok",
        "auto launch disabled dialog title": "Tjenesten er ikke startet",
        "auto launch disabled dialog body": (
            <>
                <b>ADVARSEL</b>: Noen kan prøve å lure deg til å starte en tjeneste som
                kan kompromittere integriteten til ditt namespace.
                <br />
                Vennligst gjennomgå tjenestekonfigurasjonen nøye før du starter den.
                <br />
                Hvis du er i tvil, vennligst kontakt din administrator.
            </>
        )
    },
    FormFieldWrapper: {
        "reset to default": "Tilbakestill til standard"
    },
    ConfigurationTopLevelGroup: {
        global: "global",
        miscellaneous: "Diverse",
        "Configuration that applies to all charts":
            "Konfigurasjon som gjelder for alle diagrammer",
        "Top level configuration values": "Konfigurasjonsverdier på toppnivå"
    },
    YamlCodeBlockFormField: {
        "not an array": "En matrise forventes",
        "not an object": "Et objekt forventes",
        "not valid yaml": "Ugyldig YAML/JSON"
    },
    TextFormField: {
        "not matching pattern": ({ pattern }) => `Matcher ikke mønsteret ${pattern}`,
        "toggle password visibility": "Bytt synlighet for passord",
        loading: "Laster..."
    },
    FormFieldGroupComponent: {
        add: "Legg til"
    },
    AutoInjectSwitch: {
        tooltip: ({ isAutoInjected }) => (
            <>
                Hvis aktivert, vil denne konfigurasjonen automatisk bli injisert i
                tjenestene dine. Du kan fortsatt legge den til manuelt når du starter en
                tjeneste, selv om dette er deaktivert.
                <br />
                <br />
                Nåværende status:{" "}
                <strong>{isAutoInjected ? "aktivert" : "deaktivert"}</strong>
            </>
        )
    },
    NumberFormField: {
        "below minimum": ({ minimum }) => `Må være større enn eller lik ${minimum}`,
        "not a number": "Ikke et tall",
        "not an integer": "Ikke et heltall"
    },
    NoLongerBookmarkedDialog: {
        "no longer bookmarked dialog title": "Endringene dine vil ikke bli lagret",
        "no longer bookmarked dialog body":
            "Klikk på bokmerkeikonet igjen for å oppdatere den lagrede konfigurasjonen din",
        ok: "Ok"
    },
    GitCredentialsErrorDialog: {
        title: "Kunne ikke hente Git-legitimasjonen til tjenesten",
        "popup blocked": ({ forgeName }) =>
            `Nettleseren blokkerte autorisasjonsvinduet til ${forgeName}. Tillat popup-vinduer for dette nettstedet, og start tjenesten på nytt.`,
        "authorization cancelled": ({ forgeName }) =>
            `Autorisasjonen hos ${forgeName} ble avbrutt. Start tjenesten på nytt for å prøve igjen.`,
        "authorization denied": ({ forgeName }) => `${forgeName} avslo autorisasjonen.`,
        "sign in required": ({ forgeName }) =>
            `${forgeName}-økten din har utløpt. Logg inn igjen under Min konto → Git, og start tjenesten på nytt.`,
        "request failed": ({ forgeName }) =>
            `Forespørselen til ${forgeName} mislyktes, ingenting ble startet.`,
        ok: "Ok"
    },
    MyService: {
        "page title": ({ helmReleaseFriendlyName }) =>
            `${helmReleaseFriendlyName} Overvåking`
    },
    PodLogsTab: {
        "not necessarily first logs":
            "Dette er ikke nødvendigvis de første loggene, eldre logger kan ha blitt fjernet",
        "new logs are displayed in realtime": "Nye logger vises i sanntid",
        follow: "Følg"
    },
    MyServiceButtonBar: {
        back: "Tilbake",
        "external monitoring": "Ekstern overvåkning",
        "helm values": "Helm-verdier",
        reduce: "Reduser",
        modify: "Endre"
    },
    LauncherMainCard: {
        "friendly name": "Vennlig navn",
        launch: "Start",
        upgrade: "Oppgrader",
        "problem with": "Problem med:",
        cancel: "Avbryt",
        "copy auto launch url": "Kopier URL for automatisk oppstart",
        "copy auto launch url helper": ({
            chartName
        }) => `Kopier URL-en som gjør at enhver bruker av denne Onyxia-instansen kan 
            starte en ${chartName} i denne konfigurasjonen i sitt namespace`,
        "share the service": "Del tjenesten",
        "share the service - explain":
            "Gjør tjenesten tilgjengelig for prosjektmedlemmene",
        "restore all default": "Gjenopprett standardkonfigurasjoner",
        "bookmark button": ({ isBookmarked }) =>
            `${isBookmarked ? "Fjern" : "Lagre"} konfigurasjon`,
        "bookmark button tooltip": ({ myServicesSavedConfigsExtendedLink }) => (
            <>
                Lagrede konfigurasjoner kan raskt startes på nytt fra siden&nbsp;
                <MuiLink {...myServicesSavedConfigsExtendedLink} target="_blank">
                    Mine Tjenester
                </MuiLink>
            </>
        ),
        "version select label": "Versjon",
        "version select helper text": ({
            helmCharName,
            helmRepositoryName,
            labeledHelmChartSourceUrls
        }) => (
            <>
                Versjon av Helm-malen{" "}
                {
                    <MaybeLink href={labeledHelmChartSourceUrls.helmChartSourceUrl}>
                        {helmCharName}
                    </MaybeLink>
                }{" "}
                som tilhører Helm-katalogen{" "}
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
        "save changes": "Lagre endringer",
        "copied to clipboard": "Kopiert til utklippstavlen!",
        "s3 configuration": "S3-konfigurasjon",
        "s3 configuration - explain": ({ projectS3ConfigLink }) => (
            <>
                S3-konfigurasjon som skal brukes for denne tjenesten.{" "}
                <MuiLink {...projectS3ConfigLink}>S3-konfigurasjon</MuiLink>.
            </>
        )
    },
    Footer: {
        "terms of service": "Vilkår for bruk",
        "change language": "Bytt språk",
        "dark mode switch": "Mørk modus"
    },
    MyServices: {
        text1: "Mine tjenester",
        text2: "Få tilgang til de kjørende tjenestene dine",
        text3: "Tjenestene skal avsluttes så snart du slutter å bruke dem aktivt.",
        "running services": "Kjørende tjenester"
    },
    ClusterEventsDialog: {
        title: "Hendelser",
        subtitle: (
            <>
                Hendelser i Kubernetes navneområde, det er en sanntidsstrøm av{" "}
                <code>kubectl get events</code>
            </>
        ),
        close: "Lukk"
    },
    MyServicesConfirmDeleteDialog: {
        "confirm delete title": "Er du sikker?",
        "confirm delete subtitle":
            "Forsikre deg om at tjenestene dine er klare til å bli slettet",
        "confirm delete body shared services":
            "Vær oppmerksom på at noen av tjenestene dine deles med de andre prosjektmedlemmene.",
        "confirm delete body":
            "Ikke glem å laste opp koden din på GitHub eller GitLab før du avslutter tjenestene dine",
        cancel: "Avbryt",
        confirm: "Ja, slett"
    },
    MyServicesButtonBar: {
        refresh: "Oppdater",
        launch: "Ny tjeneste",
        trash: "Slett alt",
        "trash my own": "Slett alle mine tjenester",
        events: "Hendelser"
    },
    MyServicesCard: {
        service: "Tjeneste",
        "running since": "Startet: ",
        open: "åpne",
        readme: "lesmeg",
        "reminder to delete services": "Husk å slette tjenestene dine.",
        status: "Status",
        "container starting": "Container starter",
        failed: "Mislyktes",
        "suspend service tooltip": "Pause tjenesten og frigjør ressurser",
        "modify service tooltip": "Endre tjenesten",
        "resume service tooltip": "Gjenoppta tjenesten",
        suspended: "Pauset",
        suspending: "Pauser",
        "share tooltip - belong to someone else": ({
            projectName,
            ownerUsername,
            focusColor
        }) => (
            <>
                Denne tjenesten deles blant prosjektdeltakerne i{" "}
                <span style={{ color: focusColor }}>{projectName}</span>
                av <span style={{ color: focusColor }}>{ownerUsername}</span>.
            </>
        ),
        "share tooltip - belong to you, shared": ({ projectName, focusColor }) => (
            <>
                Denne tjenesten deles blant prosjektdeltakerne i{" "}
                <span style={{ color: focusColor }}>{projectName}</span>. Klikk for å
                slutte å dele.
            </>
        ),
        "share tooltip - belong to you, not shared": ({ projectName, focusColor }) => (
            <>
                Bare du har tilgang til denne tjenesten. Klikk for å dele den med
                prosjektdeltakerne i{" "}
                <span style={{ color: focusColor }}>{projectName}</span>.
            </>
        )
    },
    MyServicesRestorableConfigOptions: {
        edit: "Rediger",
        "copy link": "Kopier URL-lenke",
        "remove bookmark": "Slett",
        "move down": "Flytt ned",
        "move up": "Flytt opp",
        "move to top": "Flytt helt til toppen",
        "move to bottom": "Flytt helt til bunnen"
    },
    MyServicesRestorableConfig: {
        edit: "Rediger",
        launch: "Start"
    },
    MyServicesRestorableConfigs: {
        saved: "Lagret",
        expand: "Utvid"
    },
    ReadmeDialog: {
        ok: "ok",
        return: "Gå tilbake"
    },
    CopyOpenButton: {
        "first copy the password": "Klikk for å kopiere passordet...",
        "open the service": "Åpne tjenesten 🚀"
    },
    MyServicesCards: {
        "running services": "Kjørende tjenester"
    },
    NoRunningService: {
        "launch one": "Klikk her for å starte en",
        "no services running": "Du har ingen kjørende tjenester"
    },
    CircularUsage: {
        max: "Maks",
        used: "Brukt",
        "quota card title": ({ what, isLimit }) => {
            const whatTranslated = (() => {
                switch (what) {
                    case "memory":
                        return "RAM";
                    case "cpu":
                        return "CPU";
                    case "storage":
                        return "Lagring";
                    case "count/pod":
                        return "Kubernetes-pods";
                    case "nvidia.com/gpu":
                        return "Nvidia GPU-er";
                    default:
                        return capitalize(what);
                }
            })();

            return `${whatTranslated} - ${isLimit ? "Grense" : "Anmodet"}`;
        }
    },
    Quotas: {
        "show more": "Vis mer",
        "resource usage quotas": "Kvoter for ressursbruk",
        "current resource usage is reasonable": "Ditt nåværende ressursbruk er rimelig."
    },
    DataExplorer: {
        "page header title": "Datautforsker",
        "page header help title":
            "Forhåndsvis dine Parquet og CSV-filer direkte fra nettleseren din!",
        "page header help content": ({ demoParquetFileLink }) => (
            <>
                Skriv inn URL-en <code>https://</code> eller <code>s3://</code> til en
                datafil for å forhåndsvise den.
                <br />
                Filen blir ikke lastet ned i sin helhet; innholdet blir strømmet etter
                hvert som du navigerer gjennom sidene.
                <br />
                Du kan dele en permanent lenke til filen, eller til og med til en
                spesifikk rad i filen, ved å kopiere URL-en fra adresselinjen.
                <br />
                Usikker på hvor du skal starte? Prøv denne{" "}
                <MuiLink {...demoParquetFileLink}>demofilen</MuiLink>!
            </>
        ),
        column: "kolonne",
        density: "tetthet",
        "download file": "last ned fil",
        "resize table": "Endre størrelse",
        "unsupported file type": ({ supportedFileTypes }) =>
            `Ikke støttet dataformat. Støttede typer er: ${supportedFileTypes.join(", ")}.`,
        "no s3 client":
            "Ingen S3-klient konfigurert. Gå til innstillinger for å aktivere en for utforskeren.",
        "unsupported protocol":
            "URL støttes ikke. Støttede protokoller er https:// og s3://.",
        "https fetch error": "Kunne ikke hente HTTPS-fil.",
        "query error": "DuckDB-spørringsfeil."
    },
    UrlInput: {
        load: "Last",
        reset: "Tøm",
        "data source": "Datakilde"
    },
    CommandBar: {
        ok: "ok"
    },
    formattedDate: {
        past1: ({ divisorKey }) => {
            switch (divisorKey) {
                case "now":
                    return "akkurat nå";
                case "second":
                    return "et sekund siden";
                case "minute":
                    return "et minutt siden";
                case "hour":
                    return "en time siden";
                case "day":
                    return "i går";
                case "week":
                    return "forrige uke";
                case "month":
                    return "forrige måned";
                case "year":
                    return "i fjor";
            }
        },
        pastN: ({ divisorKey }) => {
            switch (divisorKey) {
                case "now":
                    return "akkurat nå";
                case "second":
                    return "# sekunder siden";
                case "minute":
                    return "# minutter siden";
                case "hour":
                    return "# timer siden";
                case "day":
                    return "# dager siden";
                case "week":
                    return "# uker siden";
                case "month":
                    return "# måneder siden";
                case "year":
                    return "# år siden";
            }
        },
        future1: ({ divisorKey }) => {
            switch (divisorKey) {
                case "now":
                    return "akkurat nå";
                case "second":
                    return "om et sekund";
                case "minute":
                    return "om et minutt";
                case "hour":
                    return "om en time";
                case "day":
                    return "i morgen";
                case "week":
                    return "neste uke";
                case "month":
                    return "neste måned";
                case "year":
                    return "neste år";
            }
        },
        futureN: ({ divisorKey }) => {
            switch (divisorKey) {
                case "now":
                    return "akkurat nå";
                case "second":
                    return "om # sekunder";
                case "minute":
                    return "om # minutter";
                case "hour":
                    return "om # timer";
                case "day":
                    return "om # dager";
                case "week":
                    return "om # uker";
                case "month":
                    return "om # måneder";
                case "year":
                    return "om # år";
            }
        },
        singular: ({ divisorKey }) => {
            switch (divisorKey) {
                case "second":
                    return "1 sekund";
                case "minute":
                    return "1 minutt";
                case "hour":
                    return "1 time";
                case "day":
                    return "1 dag";
                case "week":
                    return "1 uke";
                case "month":
                    return "1 måned";
                case "year":
                    return "1 år";
            }
        },
        plural: ({ divisorKey }) => {
            switch (divisorKey) {
                case "second":
                    return "# sekunder";
                case "minute":
                    return "# minutter";
                case "hour":
                    return "# timer";
                case "day":
                    return "# dager";
                case "week":
                    return "# uker";
                case "month":
                    return "# måneder";
                case "year":
                    return "# år";
            }
        }
    },
    CopyToClipboardIconButton: {
        "copied to clipboard": "Kopiert!",
        "copy to clipboard": "Kopier til utklippstavlen"
    },
    CustomDataGrid: {
        "empty directory": "Denne mappen er tom",
        "label rows count": ({ count }) => {
            const plural = count > 1 ? "er" : "";
            return `${count} element${plural} valgt`;
        },
        "label rows per page": "Elementer per side"
    },
    CustomDataGridToolbarDensitySelector: {
        toolbarDensity: "Tetthet",
        toolbarDensityStandard: "Standard",
        toolbarDensityComfortable: "Komfortabel",
        toolbarDensityCompact: "Kompakt"
    },
    CustomDataGridToolbarColumnsButton: {
        toolbarColumnsLabel: "Kolonner"
    },
    DatasetCard: {
        publishedOn: "Publisert",
        datasetPage: "Datasett-side",
        license: "Lisens:",
        format: "Format",
        size: "Størrelse",
        distributions: "Distribusjoner",
        visualize: "Visualiser",
        unknown: "Ukjent"
    },
    DataCollection: {
        "page header help title":
            "Skriv bare inn https://-URL-en til DCAT JSON-LD-skjemaet ditt",
        "page header title": "Datakatalog",
        "page header help content": ({ demoCatalogLink }) => (
            <>
                Skriv ganske enkelt inn <code>https://</code>-URL-en til en datakatalog
                for å forhåndsvise den.
                <br />
                Usikker på hvor du skal begynne? Prøv denne{" "}
                <MuiLink {...demoCatalogLink}>demokatalogen</MuiLink>!
            </>
        ),
        "https fetch error": "Kunne ikke hente HTTPS-ressursen.",
        "invalid json response": "Svaret er ikke gyldig JSON.",
        "json-ld compact error": "Klarte ikke å komprimere JSON-LD-responsen.",
        "json-ld frame error": "Klarte ikke å frame JSON-LD-responsen.",
        "datasets parsing error": "Kunne ikke tolke datasett fra katalogen."
    },
    S3UriBar: {
        organize: "Organiser",
        download: "Last ned",
        delete: "Slett",
        duplicate: undefined,
        "move to": undefined,
        rename: undefined,
        explore: "Utforsk..",
        "copy s3 uri": "Kopier S3-URI",
        copied: "Kopiert",
        "copied uri": ({ s3Uri }) => `Kopiert URI: ${s3Uri}`,
        "add to bookmarks": "Legg til i bokmerker",
        "delete from bookmarks": "Slett fra bokmerker",
        "pinned storage location": "Festet lagringssted",
        share: "Del",
        "request files": "Be om filer",
        "make public": "Gjør offentlig",
        "make private": "Gjør privat",
        "edit s3 uri": "Rediger S3-URI",
        prefix: "Prefiks",
        "admin bookmark": "Admin-bokmerke",
        bookmark: "Bokmerke",
        object: "Objekt",
        public: "Offentlig",
        "go to s3 uri": ({ s3Uri, isPublic }) =>
            `${isPublic ? "Offentlig. " : ""}Gå til ${s3Uri}`,
        "s3 uri": "S3 URI",
        "edit from s3 root": "Rediger fra S3-rot",
        "edit object key": "Rediger objektnøkkel",
        "object key": "Objektnøkkel",
        "upload files": "Last opp filer",
        "create new folder": "Opprett ny mappe",
        "directory actions": ({ s3Uri, isPublic }) =>
            `${isPublic ? "Offentlig. " : ""}Mappehandlinger for ${s3Uri}`,
        listing: "Lister..."
    }
};
