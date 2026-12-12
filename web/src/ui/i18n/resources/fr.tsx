import type { Translations } from "../types";
import MuiLink from "@mui/material/Link";
import { Markdown } from "ui/shared/Markdown";
import { Icon } from "onyxia-ui/Icon";
import { getIconUrlByName } from "lazy-icons";
import { capitalize } from "tsafe/capitalize";
import { MaybeLink } from "ui/shared/MaybeLink";

export const translations: Translations<"fr"> = {
    S3FileOperationDestinationDialog: {
        "copy title": ({ count }) =>
            `Copier ${count} élément${count === 1 ? "" : "s"} vers…`,
        "copy items": ({ count }) =>
            count === 1 ? "Copier l'élément" : "Copier les éléments",
        "move title": ({ count }) =>
            `Déplacer ${count} élément${count === 1 ? "" : "s"} vers…`,
        bookmarks: "Favoris",
        "storage locations": "Emplacements de stockage",
        "choose storage location": "Choisissez un emplacement de stockage",
        "back to bookmarks": "Retour aux favoris",
        "no available bookmarks": "Aucun répertoire en favori.",
        "destination path": "Chemin de destination",
        "edit path": "Modifier le chemin de destination",
        go: "Ouvrir",
        "invalid path": "Saisissez un répertoire S3, par exemple s3://bucket/dossier/.",
        "invalid destination":
            "Choisissez une autre destination. Un élément ne peut pas être déplacé sur lui-même ou dans son propre répertoire.",
        loading: "Chargement des dossiers…",
        retry: "Réessayer",
        "parent folder": "Dossier parent",
        "empty directory": "Aucun sous-dossier. Vous pouvez utiliser cette destination.",
        "folder name": "Nom du nouveau dossier",
        "invalid folder name":
            "Saisissez un nom unique et non vide, sans séparateur de chemin.",
        create: "Créer",
        "create folder": "Créer un préfixe",
        cancel: "Annuler",
        "move items": ({ count }) =>
            count === 1 ? "Déplacer l'élément" : "Déplacer les éléments"
    },
    S3RenameDialog: {
        "rename folder": "Renommer le répertoire",
        "rename file": "Renommer le fichier",
        "new name": "Nouveau nom",
        "invalid name": "Saisissez un nom non vide, sans séparateur de chemin.",
        cancel: "Annuler",
        rename: "Renommer"
    },
    S3FileOperationConflictDialog: {
        "directory exists": "Un répertoire existe déjà à cette destination",
        "object exists": "Un fichier existe déjà à cette destination",
        "merge explanation":
            "Fusionner ces répertoires ? Les fichiers de même chemin seront écrasés. Les autres fichiers à destination seront conservés.",
        "overwrite explanation":
            "Écraser le fichier existant avec le fichier source, ou ignorer pour conserver le fichier existant ?",
        source: "Source",
        destination: "Destination",
        "skipped sources remain":
            "Les éléments ignorés seront conservés à leur emplacement source.",
        "remember directories":
            "Mémoriser mon choix pour les prochains conflits de répertoires de cette opération",
        "remember objects":
            "Mémoriser mon choix pour les prochains conflits de fichiers de cette opération",
        "cancel all": "Tout annuler",
        skip: "Ignorer (conserver l’existant)",
        merge: "Fusionner",
        overwrite: "Écraser"
    },
    S3FileOperations: {
        copy: "Copie",
        "file operations": "Opérations sur les fichiers",
        expand: "Développer les opérations",
        collapse: "Réduire les opérations",
        close: "Fermer les opérations",
        duplicate: "Duplication",
        move: "Déplacement",
        rename: "Renommage",
        listing: "Préparation et vérification des conflits…",
        copying: "Copie en cours…",
        deleting: "Suppression des fichiers sources…",
        completed: "Terminé",
        errored: "Échec",
        canceled: "Annulé",
        progress: "Progression de l’opération",
        "object count": ({ completed, total }) => `${completed} / ${total} fichiers`,
        "cancel operation": ({ name }) => `Annuler l’opération pour ${name}`,
        errors: ({ count }) => `${count} erreur${count === 1 ? "" : "s"}`,
        "cancel all title": "Annuler les opérations en cours ?",
        "cancel all body":
            "Les duplications, déplacements et renommages terminés seront conservés. L’annulation ne supprime pas les modifications déjà effectuées.",
        continue: "Continuer les opérations",
        "cancel all": "Tout annuler"
    },

    /* spell-checker: disable */
    Account: {
        profile: "Profil",
        git: "Git",
        k8sCodeSnippets: "Connexion à Kubernetes",
        "user-interface": "Modes d'interface",
        text1: "Mon compte",
        text2: "Accédez à vos différentes informations de compte.",
        text3: "Configurez vos identifiants, e-mails, mots de passe et jetons d'accès personnels directement connectés à vos services.",
        "personal tokens tooltip": 'Ou en anglais "token".',
        vault: "Vault",
        ai: "IA"
    },
    AccountProfileTab: {
        "account id": "Identifiant de compte",
        "account id helper":
            "Vos identifiants intangibles liés à l'identité que vous utilisez pour vous connecter à la plateforme",
        "user id": "ID utilisateur",
        email: "Email",
        "account management": "Gestion du compte"
    },
    UserProfileForm: {
        "customizable profile": "Profil personnalisable",
        "customizable profile helper":
            "Informations utiles à la configuration automatique de vos services",
        save: "Enregistrer",
        restore: "Restaurer"
    },
    ConfirmNavigationDialog: {
        "you have unsaved changes": "Vous avez des modifications non enregistrées !",
        cancel: "Annuler",
        "continue without saving": "Continuer sans enregistrer"
    },
    AccountGitTab: {
        "no git forges":
            "Aucune forge pour l'instant. Ajoutez votre compte gitlab.com, github.com ou une autre forge pour cloner et pousser depuis vos services.",
        "add git forge": "Ajouter un profil Git personnalisé",
        "git forges title": "Profils Git",
        "unreadable config title": "Vos paramètres Git sont illisibles",
        "unreadable config":
            "Vos paramètres Git enregistrés sont corrompus. Les réinitialiser supprime vos tokens d'accès personnels et les forges que vous avez ajoutées.",
        "reset config": "Réinitialiser",
        "loading failed title": "Forges Git indisponibles",
        "loading failed": "Vos forges Git n'ont pas pu être chargées.",
        retry: "Réessayer",
        "git profiles subtitle":
            "Connectez et gérez vos comptes Git pour accéder à vos dépôts au lancement des services. Une nouvelle authentification peut être nécessaire au début d'une nouvelle session."
    },
    AddGitForgeDialog: {
        "bitbucket token hint":
            "Créez un token d'API avec scopes pour Bitbucket, avec read:user:bitbucket, read:workspace:bitbucket, read:repository:bitbucket et write:repository:bitbucket.",
        title: "Ajouter un nouveau profil Git",
        close: "Fermer",
        intro: ({ forgeName }) =>
            `Votre token est vérifié auprès de ${forgeName}, puis transmis à vos services pour qu'ils puissent cloner et pousser.`,
        "forge section title": "Forge Git",
        "forge section subtitle": "Choisissez la forge qui héberge votre travail.",
        "create a token": ({ forgeName }) => `Générer un token sur ${forgeName}`,
        "forgejo cors hint":
            "L'instance doit accepter les requêtes cross-origin ([cors] ENABLED = true dans sa configuration).",
        "display name": "Définir un nom personnalisé",
        "personal access token": "Token d'accès personnel",
        "personal access token hint":
            "Il doit pouvoir lire votre profil, et lire et écrire dans vos dépôts.",
        "error title": "La forge n'a pas pu être ajoutée",
        "invalid url": "URL non valide, par exemple https://gitlab.com",
        "already configured": "Cette forge est déjà dans votre liste.",
        "personal access token rejected":
            "La forge a refusé ce token, vérifiez-le ainsi que ses droits.",
        "forge unreachable":
            "La forge n'a pas pu être jointe. Vérifiez l'URL et le type ; une instance Forgejo doit autoriser CORS.",
        "save failed":
            "Le token a été accepté mais n'a pas pu être enregistré, réessayez.",
        cancel: "Annuler",
        checking: "Vérification…",
        "personal access token required":
            "Changer de forge ou d'URL demande un nouveau jeton.",
        "manage title": "Gérer les profils Git",
        "forge selector aria label": "Profil Git",
        "custom profile": "Profil Git personnalisé",
        "provided by your organization": "Fournie par votre organisation",
        "delete profile": "Supprimer le profil",
        "remove token": "Supprimer le jeton",
        "save changes": "Enregistrer les modifications",
        "forge placeholder": "Par exemple : GitLab",
        "instance label": "Instance Git",
        "self-hosted instance": "Instance auto-hébergée",
        "url placeholder": "Saisissez l'URL de votre serveur Git.",
        "token placeholder": "Collez votre token d'accès",
        authenticate: "S'authentifier"
    },
    ConfirmGitForgeRemovalDialog: {
        "dialog title": ({ forgeName }) => `Supprimer ${forgeName} ?`,
        "dialog body": ({ forgeName }) =>
            `La forge et votre token enregistré sont retirés. Le token existe toujours sur ${forgeName} : révoquez-le là-bas si vous n'en avez plus besoin.`,
        cancel: "Annuler",
        "remove forge": "Supprimer"
    },
    GitForgeCard: {
        "token expires on": ({ date }) => `Le token expire le ${date}`,
        "token expires soon": ({ date }) =>
            `Votre token expire bientôt, le ${date} : remplacez-le pour éviter toute interruption.`,
        "added by you": "Profil Git personnalisé",
        "remove forge failed": "La forge n'a pas pu être supprimée.",
        "add a token": "Ajouter un jeton d'accès",
        "personal access token rejected": "Votre jeton d'accès n'est plus valide.",
        "session expired": "Votre session a expiré, reconnectez-vous.",
        "loading failed": "La forge n'a pas pu être jointe.",
        "sign in": "Se connecter",
        "sign in again": "Se reconnecter",
        "sign out": "Se déconnecter",
        "popup blocked":
            "La fenêtre de connexion a été bloquée : autorisez les popups pour ce site et réessayez.",
        "sign in cancelled": "La fenêtre de connexion a été fermée avant la fin.",
        "sign in denied": "L'accès a été refusé sur la forge.",
        "sign in failed": "La connexion a échoué.",
        "sign out failed": "La déconnexion a échoué.",
        "revoke on forge": ({ forgeName }) =>
            `Votre compte ${forgeName} est déconnecté. Pour révoquer complètement son accès sur ${forgeName}, ouvrez vos`,
        "grant scope conflict": ({ forgeName }) =>
            `Une autorisation existe déjà sur ${forgeName} avec d'autres droits.`,
        "revoke previous grant": ({ forgeName }) =>
            `Révoquez cette autorisation sur ${forgeName}, puis reconnectez-vous :`,
        "authorized applications": "applications autorisées",
        checking: "Vérification…",
        replace: "Remplacer le jeton d'accès",
        cancel: "Annuler",
        "remove failed": "Le token n'a pas pu être retiré.",
        "token rejected": "Ce token a été refusé par la forge, rien n'a été enregistré.",
        "token check failed": "Le token n'a pas pu être vérifié, réessayez.",
        "provided by your organization": "Fournie par votre organisation",
        "connected as": "Connecté en tant que :",
        "server url": "URL du serveur :",
        "not connected": "Non connecté.",
        manage: "Gérer",
        "chip connected": "Connecté",
        "chip connection required": "Connexion requise",
        "chip reconnect required": "Reconnexion requise",
        "chip connection error": "Erreur de connexion",
        "chip sign in required": "Authentification requise",
        "no account connected": "Aucun compte connecté.",
        "no account": "Aucun compte.",
        "new access token": "Nouveau jeton d'accès de votre forge",
        "access token": "Jeton d'accès",
        "generate a new token": "Générer un nouveau jeton",
        "confirm access token": "Confirmer le jeton d'accès"
    },
    AccountKubernetesTab: {
        "credentials section title": "Connection au cluster Kubernetes",
        "credentials section helper":
            "Identifiants pour interagir directement avec le serveur d'API Kubernetes.",
        "init script section title": "Script Shell",
        "init script section helper": ({ installKubectlUrl }) => (
            <>
                Ce script permet d'utiliser kubectl ou helm sur votre machine locale.{" "}
                <br />
                Pour l'utiliser,{" "}
                <MuiLink href={installKubectlUrl} target="_blank">
                    installez simplement kubectl sur votre machine
                </MuiLink>{" "}
                et exécutez le script en le copiant-collant dans votre terminal.
                <br />
                Après avoir fait cela, vous pouvez confirmer que cela fonctionne en
                exécutant la commande&nbsp;
                <code>kubectl get pods</code> ou <code>helm list</code>
            </>
        ),
        "expires in": ({ howMuchTime }) =>
            `Ces identifiants sont valables pour les ${howMuchTime} prochaines`
    },
    AccountAiTab: {
        "ai providers title": "Fournisseurs d'IA",
        "default model": "Choisir un modèle par défaut",
        retry: "Réessayer",
        "provided by organization": "Fourni par votre organisation",
        manage: "Gérer",
        "custom providers section title": "Providers IA personnalisés",
        "add custom ai provider": "Ajouter un provider IA personnalisé",
        "save failed": "Impossible d’enregistrer les modifications.",
        "save failed details":
            "Vos modifications sont conservées sur cette page. Réessayez dans un instant.",
        "gateway error": "Impossible d'initialiser la passerelle IA.",
        "gateway error details": "Vérifiez votre connexion puis réessayez.",
        "unreadable config title": "Votre configuration IA est illisible.",
        "unreadable config":
            "La réinitialiser supprime vos providers personnalisés, vos clés API et vos sélections de modèles.",
        "reset config": "Réinitialiser ma configuration IA"
    },
    ConfirmCustomProviderDeletionDialog: {
        "dialog title": "Supprimer ce fournisseur d’IA personnalisé",
        "dialog body":
            "Cette action supprimera définitivement le fournisseur et les identifiants enregistrés dans votre navigateur. Cette action est irréversible.",
        cancel: "Annuler",
        "delete provider": "Supprimer le fournisseur"
    },
    ProviderValueField: {
        copy: "Copier",
        copied: "Copié"
    },
    ProviderCard: {
        connected: "Connecté",
        "setup required": "Configuration requise",
        "connection error": "Erreur de connexion"
    },
    ModelsSelection: {
        "model label": "Modèles présélectionnés",
        "no models available": "Aucun modèle disponible",
        "no matching models": "Aucun modèle correspondant",
        "deselect all": "Tout désélectionner",
        "more models": ({ count }) => `+${count} modèles`
    },
    ManageProvidersDialog: {
        "dialog title": "Gérer les providers",
        "close aria label": "Fermer",
        "provider selector aria label": "Provider",
        "documentation title": "Documentation",
        "connection details title": "Détails de connexion",
        "connection details helper":
            "Consultez et gérez la manière dont Onyxia se connecte à ce provider.",
        "manage models title": "Gérer les modèles",
        "manage models helper": "Choisissez les modèles disponibles dans vos services.",
        "api base url": "URL de base de l'API",
        "api key": "Clé API",
        "refresh credentials": "Rafraîchir les identifiants",
        "test connection": "Tester la connexion",
        "delete provider": "Supprimer le provider",
        cancel: "Annuler",
        "save changes": "Enregistrer les modifications",
        "save failed": "Impossible d’enregistrer les modifications.",
        "save failed details":
            "Vos modifications sont conservées sur cette page. Réessayez dans un instant.",
        "api-key not provided": "Clé API requise.",
        "api-key not provided details":
            "Ce provider nécessite votre propre clé API avant de pouvoir être utilisé.",
        "connection failed": "Échec de la connexion.",
        "connection failed details": "Vérifiez vos identifiants ou l’URL de l’API."
    },
    CustomProviderFormDialog: {
        "invalid name": "Choisissez un nom de provider unique, sans barre oblique (/).",
        "invalid api base": "Saisissez une URL HTTP(S) valide.",
        "deepseek provider option": "DeepSeek",
        "add custom provider title": "Ajouter un provider IA personnalisé",
        "custom provider section title": "Configurer le provider IA",
        "custom provider label field": "Nom",
        "custom provider type field": "API du provider",
        "openai provider option": "OpenAI (natif)",
        "openai compatible provider option": "Compatible OpenAI",
        "mistral provider option": "Mistral (natif)",
        "anthropic provider option": "Anthropic (natif)",
        "credentials section title": "Identifiants du provider",
        "credentials section subtitle":
            "Saisissez vos identifiants pour les enregistrer dans les paramètres de votre compte. Laissez la clé API vide si le provider ne nécessite pas d’authentification.",
        "custom provider api base field": "URL de base de l'API",
        "custom provider api key field": "Clé API",
        "verification section title": "Vérifier et charger les modèles",
        "verification section subtitle":
            "Vérifiez vos identifiants et découvrez automatiquement les modèles disponibles.",
        "provider test": "Tester la connexion",
        "provider testing": "Test de la connexion...",
        "provider test success": "Connexion réussie. Votre provider est prêt à l'emploi.",
        "provider save": "Ajouter",
        "provider cancel": "Annuler",
        "close aria label": "Fermer",
        "submission error": "Impossible d’enregistrer ce provider.",
        "submission error details": "Réessayez dans un instant.",
        "provider test error": "Échec de la connexion.",
        "provider test error details": "Vérifiez vos identifiants ou l’URL de l’API."
    },
    AccountVaultTab: {
        "credentials section title": "Identifiants Vault",
        "credentials section helper": ({ vaultDocHref, mySecretLink }) => (
            <>
                <MuiLink href={vaultDocHref} target="_blank">
                    Vault
                </MuiLink>{" "}
                est le système où &nbsp;
                <MuiLink {...mySecretLink}>vos secrets</MuiLink> sont enregistrés.
            </>
        ),
        "init script section title": "Utiliser Vault depuis votre terminal",
        "init script section helper": ({ vaultCliDocLink }) => (
            <>
                Télécharger ou copier les variables d'<code>ENV</code> pour configurer
                votre{" "}
                <MuiLink href={vaultCliDocLink} target="_blank">
                    Vault CLI
                </MuiLink>{" "}
                local.
            </>
        ),
        "expires in": ({ howMuchTime }) => `Le token expire ${howMuchTime}`
    },
    AccountUserInterfaceTab: {
        title: "Configurer le mode d'interface",
        "enable dark mode": "Activer le mode sombre",
        "dark mode helper":
            "Thème de l'interface à faible luminosité avec un fond de couleur sombre.",
        "enable beta": "Activer le mode béta-testeur",
        "beta mode helper":
            "Pour des configurations et fonctionnalités avancées de la plateforme.",
        "enable dev mode": "Activer le mode développeur",
        "dev mode helper": "Activer les fonctionnalités en cours de développement",
        "Enable command bar": "Activer la barre de commande",
        "Enable command bar helper": ({ imgUrl }) => (
            <>
                La{" "}
                <MuiLink href={imgUrl} target="_blank">
                    barre de commande
                </MuiLink>{" "}
                vous donne un aperçu des commandes exécutées en votre nom lorsque vous
                interagissez avec l'interface utilisateur.
            </>
        )
    },
    SettingField: {
        "copy tooltip": "Copier dans le presse-papier",
        language: "Changer la langue",
        "service password": "Mot de passe par défault des services",
        "service password helper text": ({ groupProjectName }) => (
            <>
                Ceci est le mot de passe par défaut utilisé pour protéger vos services en
                cours d'exécution. <br />
                Lorsque vous lancez un service, le champ de mot de passe dans l'onglet
                sécurité est pré-rempli avec ce mot de passe. <br />
                Cliquer sur l'icône{" "}
                <Icon size="extra small" icon={getIconUrlByName("Refresh")} /> générera un
                nouveau mot de passe aléatoire. Cependant, soyez conscient que cela ne
                mettra pas à jour le mot de passe pour les services qui sont déjà en cours
                d'exécution. <br />
                Le mot de passe du service est ce qu'Onyxia vous fait copier dans votre
                presse-papiers avant d'accéder à un service en cours d'exécution. <br />
                {groupProjectName !== undefined && (
                    <>
                        Veuillez noter que ce mot de passe est partagé parmi tous les
                        membres du projet ({groupProjectName}).
                    </>
                )}
            </>
        ),
        "not yet defined": "Non définie",
        "reset helper dialogs": "Réinitialiser les fenêtres d'instructions",
        reset: "Réinitialiser",
        "reset helper dialogs helper text":
            "Réinitialiser les fenêtres de messages que vous avez demandé de ne plus afficher"
    },
    ConfirmBucketCreationAttemptDialog: {
        "bucket does not exist title": ({ bucket }) => `Le bucket ${bucket} n'existe pas`,
        "bucket does not exist body": "Voulez-vous tenter de le créer maintenant ?",
        no: "Non",
        yes: "Oui",
        "success title": "Succès",
        "failed title": "Échec",
        "success body": ({ bucket }) => `Bucket ${bucket} créé avec succès.`,
        "failed body": ({ bucket }) => `Échec de la création de ${bucket}.`,
        ok: "Ok"
    },
    ConfirmOverwriteDialog: {
        "dialog title": "Le fichier existe déjà",
        "dialog body": "Voulez-vous écraser le fichier existant ?",
        "no, keep the existing file": "Non, conserver le fichier existant",
        "yes, overwrite": "Oui, écraser"
    },
    ConfirmCustomS3ConfigDeletionDialog: {
        "dialog title": "Confirmer la suppression de la configuration S3 personnalisée ?",
        cancel: "Annuler",
        yes: "Oui"
    },
    DisplayErrorDialog: {
        error: "Erreur",
        ok: "Ok"
    },
    S3Explorer: {
        "page header title": "Stockage de données",
        "no profile title": "Connectez votre stockage objet",
        "no profile description":
            "Créez un profil S3 pour vous connecter à votre stockage et parcourir vos fichiers.",
        "create profile": "Créer un profil",
        back: "Retour",
        refresh: "Actualiser",
        upload: "Téléverser",
        "create new folder": "Créer un nouveau dossier",
        "download file": "télécharger le fichier"
    },
    S3FileRequest: {
        "page title": "Envoyer les fichiers demandés",
        "page description":
            "Une personne a partagé ce lien sécurisé afin que vous puissiez envoyer des fichiers directement dans son espace de stockage.",
        "s3 server destination": "Vous envoyez des fichiers sur ce serveur S3 :",
        "s3 location destination": "À cet emplacement :",
        "expires on": ({ date }) => `Ce lien expire le ${date}`,
        "link expired": "Ce lien d’envoi a expiré",
        "link expired description":
            "Demandez à la personne qui vous l’a transmis de créer un nouveau lien.",
        "drop files": "Glissez-déposez vos fichiers ici",
        "drop files active": "Déposez vos fichiers pour les envoyer",
        "drop files hint": "L’envoi commence dès que vous sélectionnez les fichiers.",
        "choose files": "Choisir des fichiers",
        "all files uploaded": "Vos fichiers ont bien été envoyés",
        "all files uploaded description":
            "Vous pouvez fermer cette page ou ajouter d’autres fichiers tant que le lien reste valide.",
        "uploads title": "Vos envois",
        uploading: ({ percent }) => `Envoi en cours · ${percent} %`,
        uploaded: "Envoyé",
        "upload failed": "Échec de l’envoi",
        "cancel upload": "Annuler l’envoi",
        "retry upload": "Réessayer"
    },
    S3ShareObjectDialogContainer: {
        "dialog title": "Partager l'objet"
    },
    S3FileRequestCreationDialogContainer: {
        "dialog title": "Demander des fichiers"
    },
    S3SharePrefixDialogContainer: {
        "dialog title": "Partager le dossier"
    },
    S3BookmarksBar: {
        "s3 bookmarks aria label": "Favoris S3",
        "show more bookmarks": "Afficher plus de favoris"
    },
    S3BookmarkItem: {
        "open bookmark": "Ouvrir le favori",
        "open bucket": "Ouvrir le bucket",
        "bookmark actions": "Actions du favori",
        rename: "Renommer",
        delete: "Supprimer",
        "rename bookmark": "Renommer le favori",
        "delete bookmark": "Supprimer le favori"
    },
    S3BookmarksEntryPointList: {
        "s3 bookmark entry points aria label": "Points d’entrée des favoris S3",
        bookmarks: "Favoris",
        "no bookmarks yet": "Aucun favori pour le moment.",
        "storage locations": "Emplacements de stockage"
    },
    S3DialogCopyField: {
        "generating url": "Génération de l'URL...",
        copy: "Copier",
        copied: "Copié"
    },
    S3DialogItemSummary: {
        public: "Public"
    },
    S3ProfileSelect: {
        "select s3 profile aria label": "Sélectionner le profil S3",
        "profile settings aria label": "Paramètres du profil",
        "s3 profiles aria label": "Profils S3",
        "new s3 profile": "Nouveau profil S3"
    },
    S3SelectionActionBar: {
        duplicate: "Dupliquer",
        "move to": "Déplacer vers…",
        rename: "Renommer",
        "more actions": "Plus d’actions",
        download: "Télécharger",
        delete: "Supprimer",
        "copy s3 uri": "Copier l'URI S3",
        copied: "Copié",
        "copy s3 uri tooltip": ({ s3UriStr }) => `Copier "${s3UriStr}"`,
        "add to bookmarks": "Ajouter aux favoris",
        "delete from bookmarks": "Supprimer des favoris",
        share: "Partager",
        "request files": "Demander des fichiers",
        "make public": "Rendre public",
        "make private": "Rendre privé",
        "one selected": "1 sélectionné",
        "many selected": ({ count }) => `${count} sélectionnés`,
        "clear selection": "Effacer la sélection"
    },
    ConfirmAbortUploadDialog: {
        "dialog title": "Annuler le téléversement ?",
        "dialog body": "Votre téléversement n'est pas terminé. Voulez-vous l'annuler ?",
        "continue upload": "Continuer le téléversement",
        "cancel upload": "Annuler le téléversement"
    },
    S3Uploads: {
        "uploading count": ({ count }) =>
            `Téléversement de ${count} élément${count === 1 ? "" : "s"}...`,
        "upload count": ({ count }) => `${count} téléversement${count === 1 ? "" : "s"}`,
        "expand uploads": "Développer les téléversements",
        "collapse uploads": "Réduire les téléversements",
        "close uploads": "Fermer les téléversements",
        "uploading status": "Téléversement...",
        completed: "Terminé",
        error: "Erreur",
        "uploaded size of total size": ({ uploadedSize, totalSize }) =>
            `${uploadedSize} sur ${totalSize}`,
        of: "sur",
        "open uploaded directory": "Ouvrir le répertoire téléversé",
        "cancel upload": "Annuler le téléversement",
        "retry upload": "Réessayer le téléversement"
    },
    CustomNoRowsOverlay: {
        "no rows": "Aucune ligne"
    },
    DataTextEditor: {
        "not a valid format": ({ format }) => `Format invalide : ${format}`,
        format: "Format",
        "all defaults": "Toutes les valeurs par défaut",
        schema: "Schéma"
    },
    JsonSchemaDialog: {
        "json schema": "Schéma JSON",
        ok: "Ok"
    },
    GitRepositoryFormField: {
        "connect a forge to use your repositories":
            "Connectez un fournisseur Git pour utiliser vos dépôts :",
        "connect another forge": "Connecter aussi :",
        "fix in account": "Corriger dans Mon compte",
        "mode forges": "Mes dépôts",
        "mode url": "URL Git",
        "repository placeholder": "Dépôts ou URL Git",
        "repository url": "URL du dépôt",
        "url anonymous":
            "Pas sur une forge connectée : cloné sans authentification, le dépôt doit être public.",
        "url with credentials":
            "Retirez l'identifiant et le jeton de l'url : ils seraient enregistrés avec la configuration de lancement. Connectez plutôt la forge.",
        "more repositories": "Afficher plus de dépôts",
        branch: "Branche",
        "no branch found": "Aucune branche trouvée, celle saisie sera utilisée",
        "no branch suggestion":
            "Pas de suggestion pour ce dépôt, saisissez la branche ou laissez vide pour celle par défaut.",
        "recent repositories": "Dépôts récemment actifs, sélectionnez-en un",
        "matching repositories": "Dépôts correspondants, sélectionnez-en un",
        "no repository found": "Aucun dépôt trouvé",
        "search failed":
            "Les dépôts n'ont pas pu être listés, vérifiez la connexion dans Mon compte > Git.",
        "forge not connected":
            "Ce dépôt est sur une forge à laquelle vous n'êtes pas connecté : le service n'aura pas d'identifiants pour lui.",
        "no forge connected": "Aucune forge Git connectée.",
        "connect a forge": "En connecter une dans Mon compte",
        optional: "Facultatif",
        "repositories unavailable": "Dépôts indisponibles",
        "repositories unavailable hint":
            "Reconnectez-vous ou changez de profil Git pour charger vos dépôts.",
        "git profile": "Profil Git",
        search: "Rechercher",
        "connected as": ({ username }) => `Connecté en tant que @${username}`,
        "sign in": "Se connecter",
        reconnect: "Se reconnecter",
        "try again": "Réessayer",
        "open account": "Ouvrir Mon compte",
        manage: "Gérer",
        "connect your account title": "Connectez votre compte Git",
        "connect your account": "Connectez-vous pour parcourir et choisir vos dépôts.",
        "connect your account with a token":
            "Ajoutez un token d'accès personnel dans Mon compte pour parcourir vos dépôts.",
        "reconnect title": ({ forgeName }) => `Reconnectez-vous à ${forgeName}`,
        "session ended": ({ forgeName }) =>
            `Votre session ${forgeName} a expiré. Reconnectez-vous pour accéder à vos dépôts.`,
        "authentication failed": "Échec de l'authentification",
        "clear repository": "Effacer le dépôt",
        "select a branch": "Choisir une branche"
    },
    SelectFormField: {
        "empty string": "(Chaîne vide)"
    },
    CreateOrRenameBookmarkDialog: {
        "dialog title": "Nom du signet",
        "add dialog title": "Ajouter cet emplacement aux signets",
        "rename dialog title": "Renommer le signet",
        "dialog subtitle":
            "Enregistrez cet emplacement S3 pour y accéder plus rapidement plus tard.",
        "bookmarkName textField label": "Nom",
        "bookmarkName textField empty error": "Le nom du signet ne peut pas être vide",
        "copy s3 uri aria label": "Copier l'URI S3",
        cancel: "Annuler",
        ok: "Ok",
        "add to bookmarks": "Ajouter aux signets",
        "rename bookmark": "Renommer le signet"
    },
    DirectoryCreationDialog: {
        "dialog title": "Créer un dossier",
        "dialog subtitle": "Créer un préfixe de type dossier à cet emplacement",
        "dialog body":
            "S3 ne stocke pas les dossiers comme de vrais objets. Cette action ouvre seulement un nouveau segment de préfixe depuis l'emplacement actuel, afin que vous puissiez y téléverser des objets. Le dossier apparaîtra dès qu'au moins un objet existera avec ce préfixe ; les dossiers vides n'existent pas dans S3.",
        "folderName textField label": "Nom du dossier",
        "folderName textField empty error": "Le nom du dossier ne peut pas être vide",
        "folderName textField duplicate error": "Le nom du dossier existe déjà",
        cancel: "Annuler",
        "create folder": "Créer le dossier"
    },
    MakePrefixPublicDialog: {
        "dialog title": "Rendre le préfixe public",
        "make public dialog title": "Rendre ce préfixe public ?",
        "make private dialog title": "Rendre ce préfixe privé ?",
        "make public dialog body main":
            "Tous les fichiers de ce préfixe seront accessibles à toute personne disposant d'un lien, y compris le contenu actuel et futur.",
        "make public dialog body alternative":
            "Pour partager des fichiers précis ou limiter l'accès dans le temps, créez plutôt un lien de partage.",
        "make private dialog body main":
            "Tous les fichiers de ce préfixe sont accessibles à toute personne disposant d'un lien, y compris le contenu actuel et futur. Rendre ce préfixe privé supprime l'accès public.",
        "make private dialog body alternative":
            "Pour partager des fichiers précis ou limiter l'accès dans le temps, créez plutôt un lien de partage.",
        "dialog body": ({ s3Uri, s3UriClassName }) => (
            <>
                Vous êtes sur le point de rendre{" "}
                <span className={s3UriClassName}>{s3Uri}</span> public. Tout le monde
                pourra lister et télécharger tous les objets actuels et futurs de ce
                préfixe.
                <br />
                <br />
                Les liens de téléchargement que vous partagez pour les objets de ce
                préfixe n&apos;expireront jamais.
            </>
        ),
        cancel: "Annuler",
        "make public": "Rendre public",
        "make private": "Rendre privé"
    },
    S3ExplorerMainView: {
        duplicate: "Dupliquer",
        "move to": "Déplacer vers…",
        rename: "Renommer",
        "more actions": "Plus d’actions",
        "create prefix dialog title": "Créer un préfixe",
        "create prefix dialog subtitle":
            "Créer un nouveau préfixe dans l'emplacement S3 actuel.",
        "prefix name field label": "Nom du préfixe",
        "prefix name empty error": "Le nom du préfixe ne peut pas être vide.",
        cancel: "Annuler",
        "create prefix": "Créer le préfixe",
        "delete selection dialog title": "Supprimer la sélection",
        "delete selection dialog subtitle":
            "Cette action supprime définitivement les éléments sélectionnés.",
        "delete selection dialog body": ({ count }) =>
            `Vous êtes sur le point de supprimer ${count} élément${count > 1 ? "s" : ""} sélectionné${count > 1 ? "s" : ""}. Supprimer un préfixe supprime aussi tout son contenu.`,
        delete: "Supprimer",
        share: "Partager",
        "request files": "Demander des fichiers",
        download: "Télécharger",
        "copy s3 uri": "Copier l'URI S3",
        copied: "Copié",
        "copy s3 uri tooltip": ({ s3UriStr }) => `Copier "${s3UriStr}"`,
        "add to bookmarks": "Ajouter aux favoris",
        "delete from bookmarks": "Supprimer des favoris",
        "make public": "Rendre public",
        "make private": "Rendre privé",
        folder: "Dossier",
        object: "Objet",
        "folder is public": "Le dossier est public",
        "folder is private": "Le dossier est privé",
        today: "Aujourd'hui",
        yesterday: "Hier",
        "access denied": "Accès refusé",
        "bucket not found": "Bucket introuvable",
        "CORS error": "Erreur CORS",
        error: "Erreur",
        "access denied description":
            "Vous n'avez pas l'autorisation de lister cet emplacement S3.",
        "bucket not found description":
            "Le bucket demandé n'existe pas ou n'est pas accessible avec le profil actuel.",
        "CORS error description": ({ bucket, origin }) =>
            `Impossible d’accéder au bucket « ${bucket} » depuis ${origin}. La politique CORS du bucket n’autorise peut-être pas les requêtes provenant de ce site. Modifiez la configuration CORS S3 pour autoriser cette origine, puis réessayez.`,
        "select item": ({ itemName }) => `Sélectionner ${itemName}`,
        "select all items": "Sélectionner tous les éléments",
        public: "Public",
        deleting: "Suppression...",
        uploading: "Téléversement",
        "drag and drop to import files": "Glissez-déposez pour importer des fichiers",
        "go back": "Retour",
        "no objects found": "Aucun objet trouvé",
        "no objects found description": ({ s3UriStr }) =>
            `Aucun objet n'a une clé qui commence par "${s3UriStr}".`,
        "this prefix is empty": "Ce préfixe est vide",
        "empty prefix description":
            "Téléversez des fichiers ou créez un dossier pour commencer à remplir cet emplacement.",
        "empty prefix upload description": "Choisissez comment ajouter des fichiers ici.",
        "upload files": "Téléverser des fichiers",
        "upload files from device description":
            "Sélectionnez sur votre ordinateur les fichiers à téléverser ici.",
        "create upload link": "Créer un lien de téléversement",
        "create upload link description":
            "Générez un lien à partager pour permettre à une autre personne de téléverser des fichiers ici.",
        "drop files here hint":
            "Déposez des fichiers n'importe où dans cette zone pour les téléverser.",
        "new folder": "Nouveau dossier",
        name: "Nom",
        "last modified": "Dernière modification",
        size: "Taille"
    },
    S3ShareObjectDialog: {
        "generating public URL": "Génération de l'URL publique...",
        "copy public URL aria label": "Copier l'URL publique",
        "signed URL with limited validity period":
            "URL signée avec durée de validité limitée",
        "signed link validity aria label": "Durée de validité du lien signé",
        "generating signed URL": "Génération de l'URL signée...",
        "copy signed URL aria label": "Copier l'URL signée",
        "public sharing note":
            "Toute personne disposant de l'URL peut accéder à cet objet. Le lien n'expire jamais car l'objet se trouve dans un préfixe public.",
        "signed URL expiration note":
            "Pour partager une URL qui n'expire pas, rendez public l'un des préfixes parents de cet objet.",
        "validity duration one hour": "1 heure",
        "validity duration one day": "1 jour",
        "validity duration one week": "1 semaine",
        "selected duration": "la durée sélectionnée"
    },
    S3FileRequestCreationDialog: {
        description:
            "Partagez ce lien avec n’importe qui, même une personne sans compte sur cette instance Onyxia, pour lui permettre de téléverser des fichiers depuis son ordinateur directement dans ce dossier.",
        "overwrite warning":
            "Les fichiers téléversés via ce lien sont enregistrés directement dans ce dossier. Si un fichier téléversé a le même nom et le même chemin qu’un fichier existant, ce dernier sera remplacé.",
        "create empty folder instead": "Créer plutôt un dossier vide",
        "link settings": "Paramètres du lien",
        "link expires after": "Expiration du lien",
        "link validity aria label": "Durée de validité du lien de téléversement",
        "maximum size per file": "Taille maximale par fichier",
        "maximum file size aria label": "Taille maximale par fichier téléversé",
        "upload link": "Lien de téléversement",
        "generating upload link": "Génération du lien de téléversement...",
        "copy upload link aria label": "Copier le lien de téléversement",
        "generation failed": "Le lien de téléversement n’a pas pu être généré.",
        retry: "Réessayer",
        "security note":
            "Toute personne disposant de ce lien peut téléverser des fichiers dans ce dossier jusqu’à son expiration. Le lien ne permet pas de voir ni de télécharger les fichiers existants. Toutefois, un fichier téléversé remplacera un fichier existant s’il a le même nom et le même chemin.",
        "validity duration one hour": "1 heure",
        "validity duration one day": "1 jour",
        "validity duration one week": "1 semaine",
        "no limit": "Aucune limite"
    },
    S3SharePrefixDialog: {
        "copy folder URL aria label": "Copier l'URL du dossier",
        "public sharing note":
            "Toute personne disposant de ce lien peut ouvrir ce dossier, même sans compte. Ce lien est disponible car ce dossier ou l'un de ses descendants a été rendu public."
    },
    S3ProfileDialog: {
        "edit sub profile title": "Modifier le sous-profil",
        "create sub profile title": "Créer un sous-profil",
        "detail title": "Détail du profil S3",
        "create title": "Nouveau profil S3 personnalisé",
        "edit title": "Modifier le profil S3 personnalisé",
        "close aria label": "Fermer la fenêtre de profil S3"
    },
    S3ProfileDetails: {
        "read everything": "Lecture de tout ce que le parent peut lire",
        "custom policy": "Policy JSON personnalisée",
        "sub profile": "Sous-profil",
        "sub profile title": "Sous-profil restreint",
        "sub profile subtitle":
            "Créez un profil avec le même rôle mais un accès limité à certains emplacements, par exemple pour fournir des identifiants restreints à un service ou à un agent IA.",
        "create sub profile": "Créer un sous-profil",
        "permissions title": "Permissions",
        "permissions subtitle": ({ parentProfileName }) =>
            `Restreint à ces emplacements, dérivé du profil "${parentProfileName}".`,
        read: "Lecture",
        "read-write": "Lecture et écriture",
        "read only": "Lecture seule",
        custom: "Personnalisé",
        edit: "Modifier",
        delete: "Supprimer",
        "connection details title": "Détails de connexion",
        "connection details subtitle":
            "Utilisez ces valeurs pour configurer des clients S3 en dehors de l'explorateur.",
        "endpoint url label": "URL du point d'accès",
        "default region label": "Région par défaut",
        "access credentials title": "Identifiants d'accès",
        "access credentials anonymous subtitle":
            "Ce profil n'expose pas d'identifiants. Utilisez l'accès S3 anonyme lorsque le bucket cible l'autorise.",
        "access credentials subtitle":
            "Copiez la valeur requise par le client que vous configurez.",
        "access key id label": "Access key ID",
        "secret access key label": "Secret access key",
        "session token label": "Jeton de session",
        "environment variable": "Variable d'environnement",
        "no expiration": "Aucune date d'expiration n'est fournie pour ces identifiants.",
        expires: ({ expirationTime }) => `Expire le ${expirationTime}.`,
        renewing: "Renouvellement...",
        "renew tokens": "Renouveler les jetons",
        "init script title": "Pour accéder à votre stockage hors des services Datalab",
        "init script subtitle":
            "Téléchargez ou copiez le script d'initialisation dans le langage de programmation de votre choix.",
        "technology aria label": "Technologie",
        download: "Télécharger",
        "select s3 profile aria label": "Sélectionner un profil S3",
        "s3 profiles aria label": "Profils S3",
        "new s3 profile": "Nouveau profil S3",
        "copy aria label": ({ what }) => `Copier ${what}`,
        copied: "Copié",
        copy: "Copier"
    },
    S3SubProfileForm: {
        "is required": "Ce champ est obligatoire.",
        "profile name already used": "Ce nom de profil est déjà utilisé.",
        "no permission": "Donnez accès à au moins un emplacement.",
        "invalid json": "JSON invalide.",
        "missing statement": 'La policy doit contenir un tableau "Statement" non vide.',
        "policy too long": "La policy dépasse la taille maximale acceptée par STS.",
        "invalid location": "Format attendu : s3://bucket/chemin/",
        "location already added": "Cet emplacement est déjà dans la liste.",
        read: "Lecture",
        "read-write": "Lecture et écriture",
        "profile title": "Profil",
        "profile subtitle": ({ parentProfileName }) =>
            `Version restreinte du profil "${parentProfileName}". Il ne peut jamais avoir plus de droits que son parent.`,
        "profile name label": "Nom du profil",
        "profile name locked":
            "Le nom ne peut pas être modifié, il identifie les favoris de ce profil.",
        "permissions title": "Permissions",
        "permissions subtitle": "Tout ce qui n'est pas listé ici est refusé.",
        "reset to simple mode": "Revenir au mode simple (perd vos modifications)",
        "read everything title": "Lire tout ce que le parent peut lire",
        "parent access denied": ({ parentProfileName }) =>
            `"${parentProfileName}" n'a pas accès à cet emplacement, cette permission n'aura aucun effet.`,
        "access aria label": ({ location }) => `Accès à ${location}`,
        "remove location aria label": ({ location }) => `Retirer ${location}`,
        "new location placeholder": "s3://bucket/chemin/ ou choisissez un favori",
        browse: "Parcourir…",
        "policy editor description":
            "Session policy AWS IAM. Elle est croisée avec les permissions du profil parent : elle ne peut que les restreindre.",
        "policy editor generated notice":
            "Générée depuis le mode simple, modifiez-la pour passer à une policy personnalisée.",
        "valid policy": "Policy valide",
        "policy length": ({ length, maxLength }) => `${length} / ${maxLength} caractères`,
        "edit warning": ({ profileName }) =>
            `Les services déjà lancés avec "${profileName}" gardent leurs anciennes permissions jusqu'à l'expiration de leurs identifiants.`,
        back: "Retour",
        "save anyway": "Enregistrer quand même",
        cancel: "Annuler",
        "create sub profile": "Créer le sous-profil",
        "save changes": "Enregistrer",
        "picker title": "Choisir un dossier",
        "picker subtitle": ({ parentProfileName }) =>
            `Navigation avec les permissions de "${parentProfileName}".`,
        "picker root": "Favoris",
        "picker no sub folder": "Aucun sous-dossier.",
        "picker error": "Impossible de lister ce dossier.",
        "picker select": "Choisir ce dossier",
        "policy json label": "Session policy (JSON)",
        "add location": ({ location }) => `Ajouter ${location}`,
        "simple mode": "Simple",
        "advanced mode": "JSON (avancé)",
        "custom policy notice":
            "Ce sous-profil utilise une policy JSON personnalisée qui ne peut pas être affichée sous forme de liste d'emplacements."
    },
    S3ProfileForm: {
        "must be an url": "Saisissez une URL valide.",
        "is required": "Ce champ est obligatoire.",
        "not a valid access key id": "Saisissez un identifiant de clé d'accès valide.",
        "profile name already used": "Ce nom de profil est déjà utilisé.",
        "connection details title": "Détails de connexion",
        "connection details subtitle":
            "Définissez le nom du profil et le point d'accès S3 utilisés par l'explorateur.",
        "profile name label": "Nom du profil",
        "s3 service url label": "URL du service S3",
        "s3 service url helper": "Exemple : https://minio.lab.example.net",
        "default region label": "Région par défaut",
        "default region helper": "Exemple : eu-west-1, laissez vide en cas de doute",
        "url style title": "Style d'URL",
        "url style subtitle":
            "Indiquez comment votre serveur S3 forme les URL de téléchargement.",
        "path style": "Style chemin",
        "virtual hosted style": "Style hôte virtuel",
        example: "Exemple",
        "account credentials title": "Identifiants du compte",
        "account credentials subtitle":
            "Choisissez si ce profil utilise un accès anonyme ou des identifiants explicites.",
        "anonymous access": "Accès anonyme",
        "access key id label": "Access Key ID",
        "access key id helper": "Exemple : ASIAIOSFODNN7EXAMPLE",
        "secret access key label": "Secret Access Key",
        "secret access key helper": "Exemple : wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY",
        "session token label": "Jeton de session",
        "session token helper":
            "Optionnel. Laissez vide si vos identifiants n'incluent pas de jeton de session.",
        cancel: "Annuler",
        "save configuration": "Enregistrer la configuration",
        "create profile": "Créer le profil"
    },
    MySecrets: {
        "page title - my secrets": "My Secrets",
        "what this page is used for - my secrets":
            "Stockez ici des secrets qui seront accessibles sous forme de variables d'environnement dans vos services.",
        "learn more - my files": "Pour en savoir plus sur l'utilisation du stockage S3,",
        "help content": ({ accountTabLink, docHref }) => (
            <>
                Lire{" "}
                <MuiLink href={docHref} target="_blank">
                    notre documentation
                </MuiLink>
                . &nbsp;
                <MuiLink {...accountTabLink}>
                    Configurer votre Vault CLI local
                </MuiLink>.
            </>
        )
    },
    SecretsExplorerItem: {
        description: "description"
    },
    SecretsExplorerButtonBar: {
        secret: "secret",
        rename: "renommer",
        delete: "supprimer",
        "create secret": "Nouveau secret",
        "copy path": "Utiliser dans le service",
        "create new empty directory": "Nouveau dossier",
        refresh: "rafraîchir",
        "create what": ({ what }) => `Nouveau ${what}`,
        new: "Nouveau"
    },
    SecretsExplorer: {
        file: "fichier",
        secret: "secret",
        cancel: "annuler",
        delete: "supprimer",
        "do not display again": "Ne plus afficher",
        "untitled what": ({ what }) => `${what}_sans_nom`,
        directory: "dossier",
        "deletion dialog title": ({ deleteWhat }) => `Supprimer un ${deleteWhat} ?`,
        "deletion dialog body": ({ deleteWhat }) => `
            Vous êtes sur le point de supprimer un ${deleteWhat}. 
            Cette action entraînera la perte potentielle des données liées à ce ${deleteWhat}.
            `,
        "already a directory with this name": "Il y a déjà un dossier avec ce nom",
        "can't be empty": "Ne peut être vide",
        create: "Créer",
        "new directory": "Nouveau dossier"
    },
    SecretsExplorerItems: {
        "empty directory": "Ce répertoire est vide"
    },
    MySecretsEditor: {
        "do not display again": "Ne plus afficher",
        "add an entry": "Ajouter une variable",
        "environnement variable default name": "NOUVELLE_VARENV",
        "table of secret": "table de secrets",

        "key column name": "Nom de la variable",
        "value column name": "Valeur",
        "unavailable key": "Déjà utilisé",
        "invalid key empty string": "Un nom est requis",
        "invalid key _ not valid": "Ne peut pas être juste _",
        "invalid key start with digit": "Ne doit pas commencer par un chiffre",
        "invalid key invalid character": "Caractère non valide",
        "use this secret": "Utiliser dans un service",

        "use secret dialog title": "Utiliser dans un service",
        "use secret dialog subtitle": "Le chemin du secret a été copié.",
        "use secret dialog body": `
                Au moment de lancer un service (RStudio, Jupyter), rendez-vous
                dans l'onglet 'VAULT' et collez le chemin du secret dans le champ prévu à cet effet.
                Vos clefs valeurs seront disponibles sous forme de variables d'environnement.
            `,
        "use secret dialog ok": "J'ai compris"
    },
    MySecretsEditorRow: {
        "key input desc": "Nom de la variable d'environnement",
        "value input desc": "Valeur de la variable d'environnement"
    },
    Header: {
        login: "Connexion",
        logout: "Déconnexion",
        region: "Région"
    },
    ProjectSelect: {
        project: "Projet"
    },
    LeftBar: {
        reduce: "Réduire",
        home: "Accueil",
        account: "Mon compte",
        catalog: "Catalogue de services",
        myServices: "Mes services",
        mySecrets: "Mes secrets",
        "divider: services features": "Fonctionnalités relative aux services",
        "divider: external services features":
            "Fonctionnalités relative aux services externes",
        "divider: onyxia instance specific features":
            "Fonctionnalités spécifiques à cette instance d'Onyxia",
        dataExplorer: "Explorateur de Données",
        dataCollection: "Explorateur de Collections",
        s3Explorer: "Stockage de données",
        sqlOlapShell: "Coquille SQL OLAP"
    },
    AutoLogoutCountdown: {
        "are you still there": "Êtes-vous toujours là ?",
        "you'll soon be automatically logged out":
            "Vous serez bientôt déconnecté automatiquement."
    },
    Page404: {
        "not found": "Page non trouvée"
    },
    PortraitModeUnsupported: {
        instructions:
            "Pour utiliser cette application depuis votre mobile, veuillez activer le capteur de rotation et tourner votre téléphone."
    },
    MaybeAcknowledgeConfigVolatilityDialog: {
        "dialog title": "Attention, les configurations sont volatiles",
        "dialog body": `Cette instance Onyxia n'implémente aucun mécanisme de persistance pour stocker les configurations. 
            Toutes les configurations sont stockées dans le stockage local du navigateur. Cela signifie que si vous effacez le 
            stockage local de votre navigateur ou changez de navigateur, vous perdrez toutes vos configurations.`,
        "do not show next time": "Ne plus afficher ce message",
        cancel: "Annuler",
        "I understand": "Je comprends"
    },
    Home: {
        "title authenticated": ({ userFirstname }) => `Bienvenue ${userFirstname}!`,
        title: "Bienvenue sur le datalab",
        login: "Connexion",
        "new user": "Nouvel utilisateur du datalab ?",
        subtitle:
            "Travaillez avec Python ou R et disposez de la puissance dont vous avez besoin !",
        cardTitle1: "Un environnement ergonomique et des services à la demande",
        cardTitle2: "Une communauté active et enthousiaste à votre écoute",
        cardTitle3: "Un espace de stockage de données rapide, flexible et en ligne",
        cardText1:
            "Analysez les données, faites du calcul distribué et profitez d'un large catalogue de services. Réservez la puissance de calcul dont vous avez besoin.",
        cardText2:
            "Profitez et partagez des ressources mises à votre disposition : tutoriels, formations et canaux d'échanges.",
        cardText3:
            "Pour accéder facilement à vos données et à celles mises à votre disposition depuis vos programmes - Implémentation API S3",
        cardButton1: "Consulter le catalogue",
        cardButton2: "Rejoindre la communauté",
        cardButton3: "Consulter des données"
    },
    Catalog: {
        header: "Catalogue de services",
        "no result found": ({ forWhat }) => `Aucun résultat trouvé pour ${forWhat}`,
        "search results": "Résultats de la recherche",
        search: "Rechercher",
        "title all catalog": "Tous"
    },
    CatalogChartCard: {
        launch: "Lancer",
        "learn more": "En savoir plus"
    },
    CatalogNoSearchMatches: {
        "no service found": "Service non trouvé",
        "no result found": ({ forWhat }) => `Aucun résultat trouvé pour ${forWhat}`,
        "check spelling": `Vérifiez que le nom du service est correctement 
            orthographié ou essayez d'élargir votre recherche.`,
        "go back": "Retourner aux principaux services"
    },
    Launcher: {
        sources: ({
            helmChartName,
            helmChartRepositoryName,
            labeledHelmChartSourceUrls
        }) => (
            <>
                Le chart Helm{" "}
                {
                    <MaybeLink href={labeledHelmChartSourceUrls.helmChartSourceUrl}>
                        {helmChartName}
                    </MaybeLink>
                }{" "}
                appartient au dépôt de charts Helm{" "}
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
                        Il est basé sur l'image Docker{" "}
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
        "download as script": "Télécharger le script",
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
            >{`Nous avons conçu la barre de commande pour vous permettre de prendre le contrôle de vos déploiements Kubernetes.
Voici ce que vous devez savoir :

#### Quelles sont ces commandes Helm ?

Ces commandes sont les commandes Helm exactes que l'API Onyxia exécutera en votre nom dans votre espace de noms Kubernetes.
Cela vous permet de savoir ce qui se passe en coulisse lorsque vous interagissez avec l'interface utilisateur.

#### Mises à jour en temps réel

Lorsque vous interagissez avec l'interface utilisateur, les commandes Helm se mettront à jour automatiquement pour refléter ce que vous faites.

#### Pourquoi devrais-je m'en soucier ?

- **Transparence :** Nous croyons que vous avez le droit de savoir quelles actions sont effectuées dans votre environnement.
- **Apprentissage :** Comprendre ces commandes peut fournir des informations sur Kubernetes et Helm, approfondissant ainsi vos connaissances.
- **Exécution manuelle :** Vous pouvez copier et coller ces commandes dans un terminal ayant un accès en écriture à Kubernetes, ce qui vous permet de lancer le service manuellement.

#### Comment puis-je exécuter ces commandes manuellement ?

${
    k8CredentialsHref === undefined
        ? ""
        : "Il y a deux façons d'exécuter ces commandes :  "
}

${
    k8CredentialsHref === undefined
        ? ""
        : `
- **Terminal local :** Allez dans [\`Mon compte -> Onglet Kubernetes\`](${k8CredentialsHref}).
  Ici, vous trouverez les informations d'identification qui vous permettent d'exécuter des commandes dans votre espace de noms Kubernetes depuis votre terminal local.
`
}

- Si cette instance d'Onyxia propose des services comme VSCode ou Jupyter, vous pouvez ouvrir un terminal au sein de ces services et y exécuter des commandes.
  Pour des commandes constructives ou destructives, vous devrez lancer votre service avec le rôle Kubernetes \`admin\` ou \`edit\`.

En exécutant la commande manuellement, vous pourrez toujours voir le service dans l'onglet [\`Mes Services\`](${myServicesHref}) comme si celui-ci avait été lancé via l'interface utilisateur.

Vous pouvez désactiver la barre de commande dans l'onglet [\`Mon compte -> Préférences d'interface\`](${interfacePreferenceHref}).

N'hésitez pas à explorer et à prendre en main vos déploiements Kubernetes !
        `}</Markdown>
        ),
        form: "Formulaire",
        editor: "Éditeur de texte"
    },
    AcknowledgeSharingOfConfigConfirmDialog: {
        "acknowledge sharing of config confirm dialog title":
            "Soyez conscient, les configurations sont partagées",
        "acknowledge sharing of config confirm dialog subtitle": ({
            groupProjectName
        }) => `Si vous enregistrez
        cette configuration, chaque membre du projet ${groupProjectName} pourra la lancer.`,
        "acknowledge sharing of config confirm dialog body": `Bien qu'aucune information personnelle n'ait été automatiquement injectée
        par Onyxia, soyez prudent de ne pas partager d'informations sensibles dans la configuration restaurable.`,
        cancel: "Annuler",
        "i understand, proceed": "Je comprends, continuer"
    },
    AutoLaunchDisabledDialog: {
        "auto launch disabled dialog title": "Lancement automatique désactivé",
        "auto launch disabled dialog body": (
            <>
                <b>ATTENTION</b>: Quelqu'un pourrait essayer de vous tromper en lançant un
                service qui pourrait compromettre l'intégrité de votre namespace.
                <br />
                Veuillez examiner attentivement la configuration du service avant de le
                lancer.
                <br />
                En cas de doute, veuillez contacter votre administrateur.
            </>
        ),
        ok: "Ok"
    },
    FormFieldWrapper: {
        "reset to default": "Réinitialiser à la valeur par défaut"
    },
    ConfigurationTopLevelGroup: {
        global: "global",
        miscellaneous: "Divers",
        "Configuration that applies to all charts":
            "Configurations qui s'appliquent à tous les charts",
        "Top level configuration values": "Configuration racine"
    },
    YamlCodeBlockFormField: {
        "not an array": "Un tableau est attendu",
        "not an object": "Un objet est attendu",
        "not valid yaml": "YAML/JSON invalide"
    },
    TextFormField: {
        "not matching pattern": ({ pattern }) => `Ne correspond pas au motif ${pattern}`,
        "toggle password visibility": "Basculer la visibilité du mot de passe",
        loading: "Chargement..."
    },
    FormFieldGroupComponent: {
        add: "Ajouter"
    },
    AutoInjectSwitch: {
        tooltip: ({ isAutoInjected }) => (
            <>
                Si activé, cette configuration sera automatiquement injectée dans vos
                services. Vous pouvez tout de même l’ajouter manuellement lors du
                lancement d’un service, même si cette option reste désactivée.
                <br />
                <br />
                État actuel : <strong>{isAutoInjected ? "activé" : "désactivé"}</strong>
            </>
        )
    },
    NumberFormField: {
        "below minimum": ({ minimum }) => `Doit être supérieur ou égal à ${minimum}`,
        "not a number": "Pas un nombre",
        "not an integer": "Pas un entier"
    },
    NoLongerBookmarkedDialog: {
        "no longer bookmarked dialog title": "Changements non enregistrés",
        "no longer bookmarked dialog body":
            "Cliquer une nouvelle fois sur le symbole marque-page pour mettre à jour votre configuration enregistrée.",
        ok: "Ok"
    },
    GitCredentialsErrorDialog: {
        title: "Impossible d'obtenir les identifiants Git du service",
        "popup blocked": ({ forgeName }) =>
            `Le navigateur a bloqué la fenêtre d'autorisation de ${forgeName}. Autorisez les popups pour ce site, puis relancez le service.`,
        "authorization cancelled": ({ forgeName }) =>
            `L'autorisation de ${forgeName} a été annulée. Relancez le service pour réessayer.`,
        "authorization denied": ({ forgeName }) =>
            `${forgeName} a refusé l'autorisation.`,
        "sign in required": ({ forgeName }) =>
            `Votre session ${forgeName} a expiré. Reconnectez-vous dans Mon compte → Git, puis relancez le service.`,
        "request failed": ({ forgeName }) =>
            `La requête à ${forgeName} a échoué, rien n'a été lancé.`,
        ok: "Ok"
    },
    MyService: {
        "page title": ({ helmReleaseFriendlyName }) =>
            `${helmReleaseFriendlyName} Surveillance`
    },
    PodLogsTab: {
        "not necessarily first logs":
            "Ce ne sont pas nécessairement les premiers journaux, les journaux plus anciens peuvent avoir été effacés",
        "new logs are displayed in realtime":
            "Les nouveaux journaux sont affichés en temps réel",
        follow: "Suivre"
    },
    MyServiceButtonBar: {
        back: "Retour",
        "external monitoring": "Surveillance externe",
        "helm values": "Valeurs de Helm",
        reduce: "Réduire",
        modify: "Modifier"
    },
    LauncherMainCard: {
        "friendly name": "Nom personnalisé",
        launch: "Lancer",
        upgrade: "Mettre à jour",
        "problem with": "Problème avec :",
        cancel: "Annuler",
        "copy auto launch url": "Copier l'URL de lancement automatique",
        "copy auto launch url helper": ({
            chartName
        }) => `Copier l'URL qui permettra à tout utilisateur de cette instance Onyxia de 
            lancer un ${chartName} dans cette configuration dans leur namespace`,
        "share the service": "Partager le service",
        "share the service - explain":
            "Rendre accessible le service aux collaborateurs du groupe",
        "restore all default": "Réinitialiser les configurations",
        "bookmark button": ({ isBookmarked }) =>
            `${isBookmarked ? "Supprimer" : "Enregistrer"} la configuration`,
        "bookmark button tooltip": ({ myServicesSavedConfigsExtendedLink }) => (
            <>
                Les configurations enregistrées peuvent être relancer rapidement depuis la
                page&nbsp;
                <MuiLink {...myServicesSavedConfigsExtendedLink} target="_blank">
                    Mes Services
                </MuiLink>
            </>
        ),
        "version select label": "Version",
        "version select helper text": ({
            helmCharName,
            helmRepositoryName,
            labeledHelmChartSourceUrls
        }) => (
            <>
                Version du helm chart{" "}
                {
                    <MaybeLink href={labeledHelmChartSourceUrls.helmChartSourceUrl}>
                        {helmCharName}
                    </MaybeLink>
                }{" "}
                qui appartient au dépôt de helm charts{" "}
                {
                    <>
                        <MaybeLink
                            href={labeledHelmChartSourceUrls.helmChartRepositorySourceUrl}
                        >
                            {helmRepositoryName}
                        </MaybeLink>
                        .
                    </>
                }
            </>
        ),
        "save changes": "Enregistrer les modifications",
        "copied to clipboard": "Copié dans le presse-papiers !",
        "s3 configuration": "Configuration S3",
        "s3 configuration - explain": ({ projectS3ConfigLink }) => (
            <>
                Configuration S3 à utiliser pour ce service.{" "}
                <MuiLink {...projectS3ConfigLink}>Configuration S3</MuiLink>.
            </>
        )
    },
    Footer: {
        "terms of service": "Conditions d'utilisation",
        "change language": "Changer la langue",
        "dark mode switch": "Interrupteur pour le mode sombre"
    },
    MyServices: {
        text1: "Mes services",
        text2: "Lancer, visualiser et gérer rapidement vos différents services en cours d'exécution.",
        text3: "Il est recommandé de supprimer vos services après chaque session de travail.",
        "running services": "Services en cours"
    },
    ClusterEventsDialog: {
        title: "Événements",
        subtitle: (
            <>
                Les événements du namespace Kubernetes, il s'agit d'un flux en temps réel
                de <code>kubectl get events</code>
            </>
        ),
        close: "Fermer"
    },
    MyServicesConfirmDeleteDialog: {
        "confirm delete title": "Êtes-vous sûr?",
        "confirm delete subtitle":
            "Assurez-vous que vos services ne contiennent pas de travail non sauvegardé.",
        "confirm delete body":
            "N'oubliez pas de pusher votre code sur GitHub ou GitLab avant de continuer.",
        "confirm delete body shared services":
            "Attention, certains de vos services sont partagés aux autres membres du projet.",
        cancel: "Annuler",
        confirm: "Oui, supprimer"
    },
    MyServicesButtonBar: {
        refresh: "Rafraîchir",
        launch: "Nouveau service",
        trash: "Supprimer tous",
        "trash my own": "Supprimer tous mes services",
        events: "Événements"
    },
    MyServicesCard: {
        service: "Service",
        "running since": "Démarré : ",
        open: "ouvrir",
        readme: "readme",
        "reminder to delete services":
            "Rappelez-vous de supprimer vos services après utilisation.",
        status: "Statut",
        "container starting": "Démarrage du conteneur",
        failed: "Échoué",
        "suspend service tooltip": "Suspendre le service et libérer les ressources",
        "modify service tooltip": "Modifier le service",
        "resume service tooltip": "Reprendre le service",
        suspended: "Suspendu",
        suspending: "En suspension",
        "share tooltip - belong to someone else": ({
            projectName,
            ownerUsername,
            focusColor
        }) => (
            <>
                Ce service est partagé parmi les membres du projet{" "}
                <span style={{ color: focusColor }}>{projectName}</span>
                par <span style={{ color: focusColor }}>{ownerUsername}</span>.
            </>
        ),
        "share tooltip - belong to you, shared": ({ projectName, focusColor }) => (
            <>
                Ce service est partagé parmi les membres du projet{" "}
                <span style={{ color: focusColor }}>{projectName}</span>. Cliquez pour
                arrêter le partage.
            </>
        ),
        "share tooltip - belong to you, not shared": ({ projectName, focusColor }) => (
            <>
                Vous seul pouvez accéder à ce service. Cliquez pour le partager avec les
                membres du projet <span style={{ color: focusColor }}>{projectName}</span>
                .
            </>
        )
    },
    MyServicesRestorableConfigOptions: {
        edit: "Modifier",
        "copy link": "Copier l'URL",
        "remove bookmark": "Supprimer",
        "move down": "Déplacer vers le bas",
        "move up": "Déplacer vers le haut",
        "move to top": "Déplacer tout en haut",
        "move to bottom": "Déplacer tout en bas"
    },
    MyServicesRestorableConfig: {
        edit: "Modifier",
        launch: "Lancer"
    },
    MyServicesRestorableConfigs: {
        saved: "Enregistrés",
        expand: "Développer"
    },
    ReadmeDialog: {
        ok: "ok",
        return: "Retour"
    },
    CopyOpenButton: {
        "first copy the password": "Cliquez pour copier le mot de passe...",
        "open the service": "Ouvrir le service 🚀"
    },
    MyServicesCards: {
        "running services": "Services en cours"
    },
    NoRunningService: {
        "launch one": "Clickez ici pour en lancer un",
        "no services running":
            "Vous n'avez actuellement aucun service en cours d'exécution"
    },
    CircularUsage: {
        max: "Max",
        used: "Utilisé",
        "quota card title": ({ what, isLimit }) => {
            const whatTranslated = (() => {
                switch (what) {
                    case "memory":
                        return "RAM";
                    case "cpu":
                        return "CPU";
                    case "storage":
                        return "Stockage";
                    case "count/pod":
                        return "Pods Kubernetes";
                    case "nvidia.com/gpu":
                        return "GPUs Nvidia";
                    default:
                        return capitalize(what);
                }
            })();

            return `${whatTranslated} - ${isLimit ? "Limite" : "Demandé"}`;
        }
    },
    Quotas: {
        "show more": "Afficher plus",
        "resource usage quotas": "Quotas d'utilisation des ressources",
        "current resource usage is reasonable":
            "Votre utilisation actuelle des ressources est raisonnable."
    },
    DataExplorer: {
        "page header title": "Explorateur de Données",
        "page header help title":
            "Prévisualisez vos fichiers Parquet et CSV directement depuis votre navigateur !",
        "page header help content": ({ demoParquetFileLink }) => (
            <>
                Entrez simplement l'URL <code>https://</code> ou <code>s3://</code> d'un
                fichier de données pour le prévisualiser.
                <br />
                Le fichier n'est pas entièrement téléchargé ; son contenu est diffusé au
                fur et à mesure que vous naviguez à travers les pages.
                <br />
                Vous pouvez partager un permalien vers le fichier ou même vers une ligne
                spécifique du fichier en copiant l'URL de la barre d'adresse.
                <br />
                Vous ne savez pas par où commencer ? Essayez ce{" "}
                <MuiLink {...demoParquetFileLink}>
                    fichier de démonstration
                </MuiLink> !
            </>
        ),
        column: "colonne",
        density: "densité",
        "download file": "télécharger le fichier",
        "resize table": "Redimensionner",
        "unsupported file type": ({ supportedFileTypes }) =>
            `Format de données non pris en charge. Les types pris en charge sont : ${supportedFileTypes.join(", ")}.`,
        "no s3 client":
            "Aucun client S3 configuré. Allez dans les paramètres pour en activer un pour l’explorateur.",
        "unsupported protocol":
            "URL non prise en charge. Les protocoles supportés sont https:// et s3://.",
        "https fetch error": "Impossible de récupérer le fichier HTTPS.",
        "query error": "Erreur de requête DuckDB."
    },
    UrlInput: {
        load: "Charger",
        reset: "Vider",
        "data source": "Source de données"
    },
    CommandBar: {
        ok: "ok"
    },
    formattedDate: {
        past1: ({ divisorKey }) => {
            switch (divisorKey) {
                case "now":
                    return "à l'instant";
                case "second":
                    return "il y a une seconde";
                case "minute":
                    return "il y a une minute";
                case "hour":
                    return "il y a une heure";
                case "day":
                    return "hier";
                case "week":
                    return "la semaine dernière";
                case "month":
                    return "le mois dernier";
                case "year":
                    return "l'année dernière";
            }
        },
        pastN: ({ divisorKey }) => {
            switch (divisorKey) {
                case "now":
                    return "à l'instant";
                case "second":
                    return "il y a # secondes";
                case "minute":
                    return "il y a # minutes";
                case "hour":
                    return "il y a # heures";
                case "day":
                    return "il y a # jours";
                case "week":
                    return "il y a # semaines";
                case "month":
                    return "il y a # mois";
                case "year":
                    return "il y a # ans";
            }
        },
        future1: ({ divisorKey }) => {
            switch (divisorKey) {
                case "now":
                    return "à l'instant";
                case "second":
                    return "dans une seconde";
                case "minute":
                    return "dans une minute";
                case "hour":
                    return "dans une heure";
                case "day":
                    return "demain";
                case "week":
                    return "la semaine prochaine";
                case "month":
                    return "le mois prochain";
                case "year":
                    return "l'année prochaine";
            }
        },
        futureN: ({ divisorKey }) => {
            switch (divisorKey) {
                case "now":
                    return "à l'instant";
                case "second":
                    return "dans # secondes";
                case "minute":
                    return "dans # minutes";
                case "hour":
                    return "dans # heures";
                case "day":
                    return "dans # jours";
                case "week":
                    return "dans # semaines";
                case "month":
                    return "dans # mois";
                case "year":
                    return "dans # ans";
            }
        },
        singular: ({ divisorKey }) => {
            switch (divisorKey) {
                case "second":
                    return "1 seconde";
                case "minute":
                    return "1 minute";
                case "hour":
                    return "1 heure";
                case "day":
                    return "1 jour";
                case "week":
                    return "1 semaine";
                case "month":
                    return "1 mois";
                case "year":
                    return "1 an";
            }
        },
        plural: ({ divisorKey }) => {
            switch (divisorKey) {
                case "second":
                    return "# secondes";
                case "minute":
                    return "# minutes";
                case "hour":
                    return "# heures";
                case "day":
                    return "# jours";
                case "week":
                    return "# semaines";
                case "month":
                    return "# mois";
                case "year":
                    return "# ans";
            }
        }
    },
    CopyToClipboardIconButton: {
        "copied to clipboard": "Copié !",
        "copy to clipboard": "Copier dans le presse-papiers"
    },
    CustomDataGridToolbarDensitySelector: {
        toolbarDensity: "Densité",
        toolbarDensityStandard: "Standard",
        toolbarDensityComfortable: "Confortable",
        toolbarDensityCompact: "Compact"
    },
    CustomDataGridToolbarColumnsButton: {
        toolbarColumnsLabel: "Colonnes"
    },
    CustomDataGrid: {
        "empty directory": "Ce répertoire est vide",
        "label rows count": ({ count }) => {
            const plural = count > 1 ? "s" : "";
            return `${count} élément${plural} sélectionnée${plural}`;
        },
        "label rows per page": "Éléments par page"
    },
    DatasetCard: {
        publishedOn: "Publié le",
        datasetPage: "Page du jeu de données",
        license: "Licence :",
        format: "Format",
        size: "Taille",
        distributions: "Distributions",
        visualize: "Visualiser",
        unknown: "Inconnu"
    },
    DataCollection: {
        "page header help title":
            "Entrez simplement l'URL https:// de votre schema jsonld dcat",
        "page header title": "Catalogue de données",
        "page header help content": ({ demoCatalogLink }) => (
            <>
                Entrez simplement l'URL <code>https://</code> d'un catalogue de données
                pour le prévisualiser.
                <br />
                Vous ne savez pas par où commencer ? Essayez ce{" "}
                <MuiLink {...demoCatalogLink}>catalogue de démonstration</MuiLink> !
            </>
        ),
        "https fetch error": "Impossible de récupérer la ressource HTTPS.",
        "invalid json response": "La réponse n'est pas un JSON valide.",
        "json-ld compact error": "Impossible de compacter la réponse JSON-LD.",
        "json-ld frame error": "Impossible de structurer la réponse JSON-LD.",
        "datasets parsing error":
            "Impossible d'analyser les jeux de données du catalogue."
    },
    S3UriBar: {
        organize: "Organiser",
        download: "Télécharger",
        delete: "Supprimer",
        duplicate: "Dupliquer",
        "move to": "Déplacer vers…",
        rename: "Renommer",
        explore: "Explorer..",
        "copy s3 uri": "Copier l'URI S3",
        copied: "Copié",
        "copied uri": ({ s3Uri }) => `URI copié : ${s3Uri}`,
        "add to bookmarks": "Ajouter aux favoris",
        "delete from bookmarks": "Supprimer des favoris",
        "pinned storage location": "Emplacement de stockage épinglé",
        share: "Partager",
        "request files": "Demander des fichiers",
        "make public": "Rendre public",
        "make private": "Rendre privé",
        "edit s3 uri": "Modifier l'URI S3",
        prefix: "Préfixe",
        "admin bookmark": "Favori administrateur",
        bookmark: "Favori",
        object: "Objet",
        public: "Public",
        "go to s3 uri": ({ s3Uri, isPublic }) =>
            `${isPublic ? "Public. " : ""}Aller à ${s3Uri}`,
        "s3 uri": "S3 URI",
        "edit from s3 root": "Modifier depuis la racine S3",
        "edit object key": "Modifier la clé de l'objet",
        "object key": "Clé de l'objet",
        "upload files": "Téléverser des fichiers",
        "create new folder": "Créer un nouveau dossier",
        "directory actions": ({ s3Uri, isPublic }) =>
            `${isPublic ? "Public. " : ""}Actions du dossier ${s3Uri}`,
        listing: "Chargement de la liste..."
    }
};
