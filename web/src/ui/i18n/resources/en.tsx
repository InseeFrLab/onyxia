import MuiLink from "@mui/material/Link";
import { Markdown } from "ui/shared/Markdown";
import type { Translations } from "../types";
import { Icon } from "onyxia-ui/Icon";
import { getIconUrlByName } from "lazy-icons";
import { capitalize } from "tsafe/capitalize";
import { MaybeLink } from "ui/shared/MaybeLink";

export const translations: Translations<"en"> = {
    S3FileOperationDestinationDialog: {
        "copy title": ({ count }) => `Copy ${count} item${count === 1 ? "" : "s"} to…`,
        "copy items": ({ count }) => `Copy item${count === 1 ? "" : "s"}`,
        "move title": ({ count }) => `Move ${count} item${count === 1 ? "" : "s"} to…`,
        bookmarks: "Bookmarks",
        "storage locations": "Storage locations",
        "choose storage location": "Choose a storage location",
        "back to bookmarks": "Back to bookmarks",
        "no available bookmarks": "No bookmarked directories.",
        "destination path": "Destination path",
        "edit path": "Edit destination path",
        go: "Go",
        "invalid path": "Enter an S3 directory, for example s3://bucket/folder/.",
        "invalid destination":
            "Choose a different destination. An item cannot be moved onto itself or inside its own directory.",
        loading: "Loading folders…",
        retry: "Retry",
        "parent folder": "Go to parent folder",
        "empty directory": "No subfolders. You can use this destination.",
        "folder name": "New folder name",
        "invalid folder name": "Enter a unique, nonempty name without a path separator.",
        create: "Create",
        "create folder": "Create new prefix",
        cancel: "Cancel",
        "move items": ({ count }) => `Move item${count === 1 ? "" : "s"}`
    },
    S3RenameDialog: {
        "rename folder": "Rename directory",
        "rename file": "Rename file",
        "new name": "New name",
        "invalid name": "Enter a nonempty name without a path separator.",
        cancel: "Cancel",
        rename: "Rename"
    },
    S3FileOperationConflictDialog: {
        "directory exists": "A directory already exists at this destination",
        "object exists": "A file already exists at this destination",
        "merge explanation":
            "Merge these directories? Files with the same paths will be overwritten. Other destination files will be kept.",
        "overwrite explanation":
            "Overwrite the existing file with the source file, or skip it to keep the existing file?",
        source: "Source",
        destination: "Destination",
        "skipped sources remain":
            "Skipped files and directories will remain at their source.",
        "remember directories":
            "Remember my choice for remaining directory conflicts in this operation",
        "remember objects":
            "Remember my choice for remaining file conflicts in this operation",
        "cancel all": "Cancel all",
        skip: "Skip (keep existing)",
        merge: "Merge",
        overwrite: "Overwrite"
    },
    S3FileOperations: {
        copy: "Copy",
        "file operations": "File operations",
        expand: "Expand operations",
        collapse: "Collapse operations",
        close: "Close operations",
        duplicate: "Duplicate",
        move: "Move",
        rename: "Rename",
        listing: "Preparing and checking conflicts…",
        copying: "Copying…",
        deleting: "Removing source files…",
        completed: "Completed",
        errored: "Failed",
        canceled: "Canceled",
        progress: "Operation progress",
        "object count": ({ completed, total }) => `${completed} / ${total} files`,
        "cancel operation": ({ name }) => `Cancel operation for ${name}`,
        errors: ({ count }) => `${count} error${count === 1 ? "" : "s"}`,
        "cancel all title": "Cancel ongoing operations?",
        "cancel all body":
            "Completed duplicates, moves, and renames will be kept. Canceling does not undo changes already made.",
        continue: "Continue operations",
        "cancel all": "Cancel all"
    },

    Account: {
        profile: "Profile",
        git: "Git",
        k8sCodeSnippets: "Kubernetes",
        "user-interface": "Interface preferences",
        text1: "My account",
        text2: "Access your different account information.",
        text3: "Configure your usernames, emails, passwords and personal access tokens directly connected to your services.",
        "personal tokens tooltip":
            "Password that are generated for you and that have a given validity period",
        vault: "Vault",
        ai: "AI"
    },
    AccountProfileTab: {
        "account id": "Account identifier",
        "account id helper":
            "Your intangible identifiers linked to the identity you use to log in to the platform",
        "user id": "User ID",
        email: "Email",
        "account management": "Account management"
    },
    UserProfileForm: {
        "customizable profile": "Customizable profile",
        "customizable profile helper":
            "Useful information for the automatic configuration of your services",
        save: "Save",
        restore: "Restore"
    },
    ConfirmNavigationDialog: {
        "you have unsaved changes": "You have unsaved changes!",
        cancel: "Cancel",
        "continue without saving": "Continue without saving"
    },
    AccountGitTab: {
        "no git forges":
            "No Git forge yet. Add your account on gitlab.com, github.com or another forge to clone and push from your services.",
        "add git forge": "Add a new custom Git profile",
        "git forges title": "Git profiles",
        "unreadable config title": "Your Git settings can't be read",
        "unreadable config":
            "Your saved Git settings are corrupted. Resetting them removes your saved personal access tokens and the forges you added.",
        "reset config": "Reset",
        "loading failed title": "Git forges unavailable",
        "loading failed": "Your Git forges could not be loaded.",
        retry: "Retry",
        "git profiles subtitle":
            "Connect and manage your Git accounts to access your repositories when launching services. Authentication may be required again when starting a new session."
    },
    AddGitForgeDialog: {
        "bitbucket token hint":
            "Create an API token with scopes for Bitbucket, with read:user:bitbucket, read:workspace:bitbucket, read:repository:bitbucket and write:repository:bitbucket.",
        title: "Add a new Git profile",
        close: "Close",
        intro: ({ forgeName }) =>
            `Your token is checked with ${forgeName}, then handed over to your services so that they can clone and push.`,
        "forge section title": "Git forge",
        "forge section subtitle": "Choose the forge where your work is hosted.",
        "create a token": ({ forgeName }) => `Generate a token on ${forgeName}`,
        "forgejo cors hint":
            "The instance must allow cross-origin requests ([cors] ENABLED = true in its configuration).",
        "display name": "Define a custom name",
        "personal access token": "Personal access token",
        "personal access token hint":
            "It needs read access to your profile and read and write access to your repositories.",
        "error title": "The forge could not be added",
        "invalid url": "Not a valid URL, e.g. https://gitlab.com",
        "already configured": "This forge is already in your list.",
        "personal access token rejected":
            "The forge refused this token, check it and its scopes.",
        "forge unreachable":
            "The forge could not be reached. Check the URL and the type; a Forgejo instance must allow CORS.",
        "save failed": "The token was accepted but could not be saved, try again.",
        cancel: "Cancel",
        checking: "Checking…",
        "personal access token required":
            "Changing the forge or its URL requires a new token.",
        "manage title": "Manage Git profiles",
        "forge selector aria label": "Git profile",
        "custom profile": "Custom Git profile",
        "provided by your organization": "Provided by your organization",
        "delete profile": "Delete profile",
        "remove token": "Remove token",
        "save changes": "Save changes",
        "forge placeholder": "For example: GitLab",
        "instance label": "Git instance",
        "self-hosted instance": "Self-hosted instance",
        "url placeholder": "Enter the URL of your Git server.",
        "token placeholder": "Paste your access token",
        authenticate: "Authenticate"
    },
    ConfirmGitForgeRemovalDialog: {
        "dialog title": ({ forgeName }) => `Remove ${forgeName}?`,
        "dialog body": ({ forgeName }) =>
            `The forge and your saved token are removed. The token itself still exists on ${forgeName}: revoke it there if you no longer need it.`,
        cancel: "Cancel",
        "remove forge": "Remove"
    },
    GitForgeCard: {
        "token expires on": ({ date }) => `Token expires on ${date}`,
        "token expires soon": ({ date }) =>
            `Your token expires soon, on ${date}: replace it to avoid any interruption.`,
        "added by you": "Custom Git profile",
        "remove forge failed": "The forge could not be removed.",
        "add a token": "Add access token",
        "personal access token rejected": "Your access token is no longer valid.",
        "session expired": "Your session has expired, sign in again.",
        "loading failed": "The forge could not be reached.",
        "sign in": "Sign in",
        "sign in again": "Reconnect",
        "sign out": "Sign out",
        "popup blocked":
            "The sign in window was blocked: allow popups for this site and try again.",
        "sign in cancelled": "The sign in window was closed before completion.",
        "sign in denied": "Access was denied on the forge.",
        "sign in failed": "Sign in failed.",
        "sign out failed": "Sign out failed.",
        "revoke on forge": ({ forgeName }) =>
            `Your ${forgeName} account is disconnected. To fully revoke its access on ${forgeName}, open your`,
        "grant scope conflict": ({ forgeName }) =>
            `An authorization already exists on ${forgeName} with other permissions.`,
        "revoke previous grant": ({ forgeName }) =>
            `Revoke that authorization on ${forgeName}, then sign in again:`,
        "authorized applications": "authorized applications",
        checking: "Checking…",
        replace: "Replace access token",
        cancel: "Cancel",
        "remove failed": "The token could not be removed.",
        "token rejected": "This token was rejected by the forge, nothing was saved.",
        "token check failed": "The token could not be checked, try again.",
        "provided by your organization": "Provided by your organization",
        "connected as": "Connected as:",
        "server url": "Server URL:",
        "not connected": "Not connected.",
        manage: "Manage",
        "chip connected": "Connected",
        "chip connection required": "Connection required",
        "chip reconnect required": "Reconnect required",
        "chip connection error": "Connection error",
        "chip sign in required": "Sign in required",
        "no account connected": "No account connected.",
        "no account": "No account.",
        "new access token": "New access token with your forge",
        "access token": "Access token",
        "generate a new token": "Generate a new token",
        "confirm access token": "Confirm access token"
    },
    AccountKubernetesTab: {
        "credentials section title": "Connect to the Kubernetes cluster",
        "credentials section helper":
            "Credentials to interact directly with the Kubernetes API server.",
        "init script section title": "Shell script",
        "init script section helper": ({ installKubectlUrl }) => (
            <>
                This script enables to use kubectl or helm on your local machine. <br />
                To use it simply{" "}
                <MuiLink href={installKubectlUrl} target="_blank">
                    install kubectl on your machine
                </MuiLink>{" "}
                and run the script by copy pasting it in your terminal.
                <br />
                After doing so you you can confirm that it works by running the
                command&nbsp;
                <code>kubectl get pods</code> or <code>helm list</code>
            </>
        ),
        "expires in": ({ howMuchTime }) =>
            `These credentials are valid for the next ${howMuchTime}`
    },
    AccountAiTab: {
        "ai providers title": "AI Providers",
        "default model": "Choose a default model",
        retry: "Retry",
        "provided by organization": "Provided by your organization",
        manage: "Manage",
        "custom providers section title": "Custom AI providers",
        "add custom ai provider": "Add a new custom AI provider",
        "save failed": "Unable to save your changes.",
        "save failed details":
            "Your changes are kept on this page. Try again in a moment.",
        "gateway error": "Unable to initialize the AI gateway.",
        "gateway error details": "Check your connection and try again.",
        "unreadable config title": "Your AI configuration can't be read.",
        "unreadable config":
            "Resetting it deletes your custom providers, API keys and model selections.",
        "reset config": "Reset my AI configuration"
    },
    ConfirmCustomProviderDeletionDialog: {
        "dialog title": "Delete this Custom AI Provider",
        "dialog body":
            "This will permanently remove the provider and its stored credentials from your browser. This action cannot be undone.",
        cancel: "Cancel",
        "delete provider": "Delete provider"
    },
    ProviderValueField: {
        copy: "Copy",
        copied: "Copied"
    },
    ProviderCard: {
        connected: "Connected",
        "setup required": "Setup required",
        "connection error": "Connection error"
    },
    ModelsSelection: {
        "model label": "Selected models",
        "no models available": "No models available",
        "no matching models": "No matching models",
        "deselect all": "Deselect all",
        "more models": ({ count }) => `+${count} Models`
    },
    ManageProvidersDialog: {
        "dialog title": "Manage providers",
        "close aria label": "Close",
        "provider selector aria label": "Provider",
        "documentation title": "Documentation",
        "connection details title": "Connection details",
        "connection details helper":
            "View and manage how Onyxia connects to this provider.",
        "manage models title": "Manage models",
        "manage models helper": "Choose the models available in your services.",
        "api base url": "API Base URL",
        "api key": "API Key",
        "refresh credentials": "Refresh credentials",
        "test connection": "Test connection",
        "delete provider": "Delete provider",
        cancel: "Cancel",
        "save changes": "Save changes",
        "save failed": "Unable to save your changes.",
        "save failed details":
            "Your changes are kept on this page. Try again in a moment.",
        "api-key not provided": "API key required.",
        "api-key not provided details":
            "This provider needs your own API key before it can be used.",
        "connection failed": "Connection failed.",
        "connection failed details": "Please check your credentials or endpoint."
    },
    CustomProviderFormDialog: {
        "invalid name": "Choose a unique provider name without a slash (/).",
        "invalid api base": "Enter a valid HTTP(S) URL.",
        "deepseek provider option": "DeepSeek",
        "add custom provider title": "Add a new custom AI provider",
        "custom provider section title": "Configure AI provider",
        "custom provider label field": "Define a custom name",
        "custom provider type field": "Provider API",
        "openai provider option": "OpenAI (native)",
        "openai compatible provider option": "OpenAI-compatible",
        "mistral provider option": "Mistral (native)",
        "anthropic provider option": "Anthropic (native)",
        "credentials section title": "Provider Credentials",
        "credentials section subtitle":
            "Enter your credentials to save them with your account settings. Leave the API key empty if the provider requires no authentication.",
        "custom provider api base field": "API Base URL",
        "custom provider api key field": "API Key",
        "verification section title": "Verify & Load Models",
        "verification section subtitle":
            "Verify your credentials and automatically discover the available models.",
        "provider test": "Test connection",
        "provider testing": "Testing connection...",
        "provider test success": "Connection successful. Your provider is ready to use.",
        "provider save": "Add Custom AI Providers",
        "provider cancel": "Cancel",
        "close aria label": "Close",
        "submission error": "Unable to save this provider.",
        "submission error details": "Please try again in a moment.",
        "provider test error": "Connection failed.",
        "provider test error details": "Please check your credentials or endpoint."
    },
    AccountVaultTab: {
        "credentials section title": "Vault credentials",
        "credentials section helper": ({ vaultDocHref, mySecretLink }) => (
            <>
                <MuiLink href={vaultDocHref} target="_blank">
                    Vault
                </MuiLink>{" "}
                is the system where &nbsp;
                <MuiLink {...mySecretLink}>your secrets</MuiLink> are stored.
            </>
        ),
        "init script section title": "Use vault from your terminal",
        "init script section helper": ({ vaultCliDocLink }) => (
            <>
                Download or copy the <code>ENV</code> variables that configures your local{" "}
                <MuiLink href={vaultCliDocLink} target="_blank">
                    Vault CLI
                </MuiLink>
            </>
        ),
        "expires in": ({ howMuchTime }) => `The token expires ${howMuchTime}`
    },
    AccountUserInterfaceTab: {
        title: "Interface preferences",
        "enable dark mode": "Enable dark mode",
        "dark mode helper": "Low light interface theme with dark colored background.",
        "enable beta": "Enable beta-test mode",
        "beta mode helper": "For advanced platform configurations and features.",
        "enable dev mode": "Enable developer mode",
        "dev mode helper": "Enable features that are currently being developed",
        "Enable command bar": "Command bar",
        "Enable command bar helper": ({ imgUrl }) => (
            <>
                The{" "}
                <MuiLink href={imgUrl} target="_blank">
                    command bar
                </MuiLink>{" "}
                gives you insight on the commands ran on your behalf when you interact
                with the UI.
            </>
        )
    },
    SettingField: {
        "copy tooltip": "Copy in clipboard",
        language: "Change language",
        "service password": "Default service password",
        "service password helper text": ({ groupProjectName }) => (
            <>
                This is the default password used to protect your running services. <br />
                When you launch a service, the security tab's password field is pre-filled
                with this password. <br />
                Clicking on the{" "}
                <Icon size="extra small" icon={getIconUrlByName("Refresh")} /> icon will
                generate a new random password. However, be aware that it will not update
                the password for services that are currently running. <br />
                The service password is what Onyxia makes you to copy to your clipboard
                before accessing a running service. <br />
                {groupProjectName !== undefined && (
                    <>
                        Please note that this password is shared among all members of the
                        project ({groupProjectName}).
                    </>
                )}
            </>
        ),
        "not yet defined": "Not yet defined",
        "reset helper dialogs": "Reset instructions windows",
        reset: "Reset",
        "reset helper dialogs helper text":
            "Reset message windows that have been requested not to be shown again"
    },
    ConfirmBucketCreationAttemptDialog: {
        "bucket does not exist title": ({ bucket }) =>
            `The ${bucket} bucket does not exist`,
        "bucket does not exist body": "Do you want to attempt creating it now?",
        no: "No",
        yes: "Yes",
        "success title": "Success",
        "failed title": "Failed",
        "success body": ({ bucket }) => `Bucket ${bucket} successfully created.`,
        "failed body": ({ bucket }) => `Failed to create ${bucket}.`,
        ok: "Ok"
    },
    ConfirmOverwriteDialog: {
        "dialog title": "File already exists",
        "dialog body": "Do you want to overwrite the existing file?",
        "no, keep the existing file": "No, keep the existing file",
        "yes, overwrite": "Yes, overwrite"
    },
    ConfirmCustomS3ConfigDeletionDialog: {
        "dialog title": "Confirm deletion of custom S3 config?",
        cancel: "Cancel",
        yes: "Yes"
    },
    DisplayErrorDialog: {
        error: "Error",
        ok: "Ok"
    },
    CreateOrRenameBookmarkDialog: {
        "dialog title": "Bookmark Name",
        "add dialog title": "Add this location to bookmarks",
        "rename dialog title": "Rename bookmark",
        "dialog subtitle": "Save this S3 location so you can access it faster later.",
        "bookmarkName textField label": "Name",
        "bookmarkName textField empty error": "Bookmark name can't be empty",
        "copy s3 uri aria label": "Copy S3 URI",
        cancel: "Cancel",
        ok: "Ok",
        "add to bookmarks": "Add to bookmarks",
        "rename bookmark": "Rename bookmark"
    },
    DirectoryCreationDialog: {
        "dialog title": "Create a folder",
        "dialog subtitle": "Create a folder-like prefix at this location",
        "dialog body":
            "S3 does not store folders as real objects. This action only opens a new prefix segment from the current location, so you can upload objects under it. The folder will appear once at least one object exists with that prefix; empty folders do not exist in S3.",
        "folderName textField label": "Folder name",
        "folderName textField empty error": "Folder name can't be empty",
        "folderName textField duplicate error": "Folder name already exists",
        cancel: "Cancel",
        "create folder": "Create folder"
    },
    MakePrefixPublicDialog: {
        "dialog title": "Make prefix public",
        "make public dialog title": "Make this prefix public?",
        "make private dialog title": "Make this prefix private?",
        "make public dialog body main":
            "All files in this prefix will be accessible to anyone with a link, including current and future content.",
        "make public dialog body alternative":
            "To share specific files or limit access over time, create a sharing link instead.",
        "make private dialog body main":
            "All files in this prefix are accessible to anyone with a link, including current and future content. Making this prefix private removes public access.",
        "make private dialog body alternative":
            "To share specific files or limit access over time, create a sharing link instead.",
        "dialog body": ({ s3Uri, s3UriClassName }) => (
            <>
                You&apos;re about to make <span className={s3UriClassName}>{s3Uri}</span>{" "}
                public. Anyone will be able to list and download all current and future
                objects in this prefix.
                <br />
                <br />
                Download links you share for objects in this prefix will never expire.
            </>
        ),
        cancel: "Cancel",
        "make public": "Make public",
        "make private": "Make private"
    },
    S3ExplorerMainView: {
        duplicate: "Duplicate",
        "move to": "Move to…",
        rename: "Rename",
        "more actions": "More actions",
        "create prefix dialog title": "Create prefix",
        "create prefix dialog subtitle":
            "Create a new prefix inside the current S3 location.",
        "prefix name field label": "Prefix name",
        "prefix name empty error": "Prefix name cannot be empty.",
        cancel: "Cancel",
        "create prefix": "Create prefix",
        "delete selection dialog title": "Delete selection",
        "delete selection dialog subtitle":
            "This action permanently deletes the selected items.",
        "delete selection dialog body": ({ count }) =>
            `You are about to delete ${count} selected item${count > 1 ? "s" : ""}. Deleting a prefix also deletes everything inside it.`,
        delete: "Delete",
        share: "Share",
        "request files": "Request files",
        download: "Download",
        "copy s3 uri": "Copy S3 URI",
        copied: "Copied",
        "copy s3 uri tooltip": ({ s3UriStr }) => `Copy "${s3UriStr}"`,
        "add to bookmarks": "Add to bookmarks",
        "delete from bookmarks": "Delete from bookmarks",
        "make public": "Make public",
        "make private": "Make private",
        folder: "Folder",
        object: "Object",
        "folder is public": "Folder is public",
        "folder is private": "Folder is private",
        today: "Today",
        yesterday: "Yesterday",
        "access denied": "Access denied",
        "bucket not found": "Bucket not found",
        "CORS error": "CORS error",
        error: "Error",
        "access denied description":
            "You do not have permission to list this S3 location.",
        "bucket not found description":
            "The requested bucket does not exist or is not reachable with the current profile.",
        "CORS error description": ({ bucket, origin }) =>
            `Cannot access bucket "${bucket}" from ${origin}. The bucket’s CORS policy may not allow requests from this website. Update the S3 CORS configuration to allow this origin, then try again.`,
        "select item": ({ itemName }) => `Select ${itemName}`,
        "select all items": "Select all items",
        public: "Public",
        deleting: "Deleting...",
        uploading: "Uploading",
        "drag and drop to import files": "Drag and drop to import files",
        "go back": "Go back",
        "no objects found": "No objects found",
        "no objects found description": ({ s3UriStr }) =>
            `There are no objects whose key starts with "${s3UriStr}".`,
        "this prefix is empty": "This prefix is empty",
        "empty prefix description":
            "Upload files or create a folder to start populating this location.",
        "empty prefix upload description": "Choose how files should be added here.",
        "upload files": "Upload files",
        "upload files from device description":
            "Select files from your computer to upload here.",
        "create upload link": "Create upload link",
        "create upload link description":
            "Generate a shareable link that lets someone else upload files here.",
        "drop files here hint": "Drop files anywhere in this area to upload them.",
        "new folder": "New folder",
        name: "Name",
        "last modified": "Last modified",
        size: "Size"
    },
    S3ShareObjectDialog: {
        "generating public URL": "Generating public URL...",
        "copy public URL aria label": "Copy public URL",
        "signed URL with limited validity period":
            "Signed URL with limited validity period",
        "signed link validity aria label": "Signed link validity duration",
        "generating signed URL": "Generating signed URL...",
        "copy signed URL aria label": "Copy signed URL",
        "public sharing note":
            "Anyone with the URL can access this object. The link never expires because the object is inside a public prefix.",
        "signed URL expiration note":
            "To share a URL that does not expire, make one of this object's parent prefixes public.",
        "validity duration one hour": "1 hour",
        "validity duration one day": "1 day",
        "validity duration one week": "1 week",
        "selected duration": "the selected duration"
    },
    S3FileRequestCreationDialog: {
        description:
            "Share this link with anyone, even someone without an account on this Onyxia instance, to let them upload files from their computer directly to this folder.",
        "overwrite warning":
            "Files uploaded through this link are saved directly in this folder. If an uploaded file has the same name and path as an existing file, the existing file will be replaced.",
        "create empty folder instead": "Create an empty folder instead",
        "link settings": "Link settings",
        "link expires after": "Link expires after",
        "link validity aria label": "Upload link validity duration",
        "maximum size per file": "Maximum size per file",
        "maximum file size aria label": "Maximum size per uploaded file",
        "upload link": "Upload link",
        "generating upload link": "Generating upload link...",
        "copy upload link aria label": "Copy upload link",
        "generation failed": "The upload link could not be generated.",
        retry: "Retry",
        "security note":
            "Anyone with this link can upload files to this folder until it expires. The link does not allow them to view or download existing files. However, an uploaded file will replace an existing file if it has the same name and path.",
        "validity duration one hour": "1 hour",
        "validity duration one day": "1 day",
        "validity duration one week": "1 week",
        "no limit": "No limit"
    },
    S3SharePrefixDialog: {
        "copy folder URL aria label": "Copy folder URL",
        "public sharing note":
            "Anyone with this link can open this folder, even without an account. This link is available because this folder or one of its descendants has been made public."
    },
    S3Explorer: {
        "page header title": "Data Storage",
        "no profile title": "Connect your object storage",
        "no profile description":
            "Create an S3 profile to connect to your storage and start exploring your files.",
        "create profile": "Create Profile",
        back: "Back",
        refresh: "Refresh",
        upload: "Upload",
        "create new folder": "Create new folder",
        "download file": "Download file"
    },
    S3FileRequest: {
        "page title": "Upload requested files",
        "page description":
            "Someone shared this secure link so you can send files directly to their storage space.",
        "s3 server destination": "You are uploading on this S3 server:",
        "s3 location destination": "At this location:",
        "expires on": ({ date }) => `This link expires on ${date}`,
        "link expired": "This upload link has expired",
        "link expired description":
            "Ask the person who shared it with you to create a new link.",
        "drop files": "Drag and drop your files here",
        "drop files active": "Drop your files to upload them",
        "drop files hint": "Files start uploading as soon as you select them.",
        "choose files": "Choose files",
        "all files uploaded": "Your files have been sent",
        "all files uploaded description":
            "You can close this page or add more files while the link is valid.",
        "uploads title": "Your uploads",
        uploading: ({ percent }) => `Uploading · ${percent}%`,
        uploaded: "Uploaded",
        "upload failed": "Upload failed",
        "cancel upload": "Cancel upload",
        "retry upload": "Retry upload"
    },
    S3ShareObjectDialogContainer: {
        "dialog title": "Share object"
    },
    S3FileRequestCreationDialogContainer: {
        "dialog title": "Request files"
    },
    S3SharePrefixDialogContainer: {
        "dialog title": "Share folder"
    },
    S3BookmarksBar: {
        "s3 bookmarks aria label": "S3 bookmarks",
        "show more bookmarks": "Show more bookmarks"
    },
    S3BookmarkItem: {
        "open bookmark": "Open bookmark",
        "open bucket": "Open bucket",
        "bookmark actions": "Bookmark actions",
        rename: "Rename",
        delete: "Delete",
        "rename bookmark": "Rename bookmark",
        "delete bookmark": "Delete bookmark"
    },
    S3BookmarksEntryPointList: {
        "s3 bookmark entry points aria label": "S3 bookmark entry points",
        bookmarks: "Bookmarks",
        "no bookmarks yet": "No bookmarks yet.",
        "storage locations": "Storage locations"
    },
    S3DialogCopyField: {
        "generating url": "Generating URL...",
        copy: "Copy",
        copied: "Copied"
    },
    S3DialogItemSummary: {
        public: "Public"
    },
    S3ProfileSelect: {
        "select s3 profile aria label": "Select S3 profile",
        "profile settings aria label": "Profile settings",
        "s3 profiles aria label": "S3 profiles",
        "new s3 profile": "New S3 Profile"
    },
    S3SelectionActionBar: {
        duplicate: "Duplicate",
        "move to": "Move to…",
        rename: "Rename",
        "more actions": "More actions",
        download: "Download",
        delete: "Delete",
        "copy s3 uri": "Copy S3 URI",
        copied: "Copied",
        "copy s3 uri tooltip": ({ s3UriStr }) => `Copy "${s3UriStr}"`,
        "add to bookmarks": "Add to bookmarks",
        "delete from bookmarks": "Delete from bookmarks",
        share: "Share",
        "request files": "Request files",
        "make public": "Make public",
        "make private": "Make private",
        "one selected": "1 selected",
        "many selected": ({ count }) => `${count} selected`,
        "clear selection": "Clear selection"
    },
    ConfirmAbortUploadDialog: {
        "dialog title": "Cancel Upload?",
        "dialog body":
            "Your upload is not complete. Would you like to cancel the upload?",
        "continue upload": "Continue Upload",
        "cancel upload": "Cancel Upload"
    },
    S3Uploads: {
        "uploading count": ({ count }) =>
            `Uploading ${count} item${count === 1 ? "" : "s"}...`,
        "upload count": ({ count }) => `${count} upload${count === 1 ? "" : "s"}`,
        "expand uploads": "Expand uploads",
        "collapse uploads": "Collapse uploads",
        "close uploads": "Close uploads",
        "uploading status": "Uploading...",
        completed: "Completed",
        error: "Error",
        "uploaded size of total size": ({ uploadedSize, totalSize }) =>
            `${uploadedSize} of ${totalSize}`,
        of: "of",
        "open uploaded directory": "Open uploaded directory",
        "cancel upload": "Cancel upload",
        "retry upload": "Retry upload"
    },
    S3ProfileDialog: {
        "edit sub profile title": "Edit sub-profile",
        "create sub profile title": "Create a sub-profile",
        "detail title": "S3 Profile Detail",
        "create title": "New Custom S3 Profile",
        "edit title": "Edit Custom S3 Profile",
        "close aria label": "Close S3 profile dialog"
    },
    S3ProfileDetails: {
        "read everything": "Read everything the parent can read",
        "custom policy": "Custom JSON policy",
        "sub profile": "Sub-profile",
        "sub profile title": "Restricted sub-profile",
        "sub profile subtitle":
            "Create a profile with the same role but access limited to some locations, e.g. to hand restricted credentials to a service or an AI agent.",
        "create sub profile": "Create a sub-profile",
        "permissions title": "Permissions",
        "permissions subtitle": ({ parentProfileName }) =>
            `Restricted to these locations, derived from the profile "${parentProfileName}".`,
        read: "Read",
        "read-write": "Read & write",
        "read only": "Read-only",
        custom: "Custom",
        edit: "Edit",
        delete: "Delete",
        "connection details title": "Connection details",
        "connection details subtitle":
            "Use these values when configuring S3 clients outside the explorer.",
        "endpoint url label": "Endpoint URL",
        "default region label": "Default region",
        "access credentials title": "Access credentials",
        "access credentials anonymous subtitle":
            "This profile does not expose credentials. Use anonymous S3 access where the target bucket allows it.",
        "access credentials subtitle":
            "Copy the value required by the client you are configuring.",
        "access key id label": "Access key ID",
        "secret access key label": "Secret access key",
        "session token label": "Session token",
        "environment variable": "Environment variable",
        "no expiration": "No expiration time is advertised for these credentials.",
        expires: ({ expirationTime }) => `Expires ${expirationTime}.`,
        renewing: "Renewing...",
        "renew tokens": "Renew tokens",
        "init script title": "To access your storage outside of datalab services",
        "init script subtitle":
            "Download or copy the init script in the programming language of your choice.",
        "technology aria label": "Technology",
        download: "Download",
        "select s3 profile aria label": "Select S3 profile",
        "s3 profiles aria label": "S3 profiles",
        "new s3 profile": "New S3 Profile",
        "copy aria label": ({ what }) => `Copy ${what}`,
        copied: "Copied",
        copy: "Copy"
    },
    S3SubProfileForm: {
        "is required": "This field is required.",
        "profile name already used": "This profile name is already used.",
        "no permission": "Grant access to at least one location.",
        "invalid json": "Invalid JSON.",
        "missing statement": 'The policy must contain a non-empty "Statement" array.',
        "policy too long": "The policy exceeds the maximum size accepted by STS.",
        "invalid location": "Expected format: s3://bucket/path/",
        "location already added": "This location is already in the list.",
        read: "Read",
        "read-write": "Read & write",
        "profile title": "Profile",
        "profile subtitle": ({ parentProfileName }) =>
            `Restricted version of the profile "${parentProfileName}". It can never have more rights than its parent.`,
        "profile name label": "Profile name",
        "profile name locked":
            "The name can't be changed, it identifies the bookmarks of this profile.",
        "permissions title": "Permissions",
        "permissions subtitle": "Everything not listed here is denied.",
        "reset to simple mode": "Reset to simple mode (discards your changes)",
        "read everything title": "Read everything the parent can read",
        "parent access denied": ({ parentProfileName }) =>
            `"${parentProfileName}" can't access this location, this permission will have no effect.`,
        "access aria label": ({ location }) => `Access to ${location}`,
        "remove location aria label": ({ location }) => `Remove ${location}`,
        "new location placeholder": "s3://bucket/path/ or pick a bookmark",
        browse: "Browse…",
        "policy editor description":
            "AWS IAM session policy. It is intersected with the permissions of the parent profile: it can only restrict them.",
        "policy editor generated notice":
            "Generated from the simple mode, edit it to switch to a custom policy.",
        "valid policy": "Valid policy",
        "policy length": ({ length, maxLength }) => `${length} / ${maxLength} characters`,
        "edit warning": ({ profileName }) =>
            `Services already launched with "${profileName}" keep their previous permissions until their credentials expire.`,
        back: "Back",
        "save anyway": "Save anyway",
        cancel: "Cancel",
        "create sub profile": "Create sub-profile",
        "save changes": "Save changes",
        "picker title": "Pick a folder",
        "picker subtitle": ({ parentProfileName }) =>
            `Browsing with the permissions of "${parentProfileName}".`,
        "picker root": "Bookmarks",
        "picker no sub folder": "No sub-folder.",
        "picker error": "This folder can't be listed.",
        "picker select": "Select this folder",
        "policy json label": "Session policy (JSON)",
        "add location": ({ location }) => `Add ${location}`,
        "simple mode": "Simple",
        "advanced mode": "JSON (advanced)",
        "custom policy notice":
            "This sub-profile uses a custom JSON policy that can't be shown as a list of locations."
    },
    S3ProfileForm: {
        "must be an url": "Enter a valid URL.",
        "is required": "This field is required.",
        "not a valid access key id": "Enter a valid access key ID.",
        "profile name already used": "This profile name is already used.",
        "connection details title": "Connection details",
        "connection details subtitle":
            "Define the profile name and S3 endpoint used by the explorer.",
        "profile name label": "Profile name",
        "s3 service url label": "URL of the S3 service",
        "s3 service url helper": "Example: https://minio.lab.example.net",
        "default region label": "Default region",
        "default region helper": "Example: eu-west-1, if not sure, leave empty",
        "url style title": "URL style",
        "url style subtitle":
            "Specify how your S3 server formats the URL for downloading files.",
        "path style": "Path style",
        "virtual hosted style": "Virtual-hosted style",
        example: "Example",
        "account credentials title": "Account credentials",
        "account credentials subtitle":
            "Choose whether this profile uses anonymous access or explicit credentials.",
        "anonymous access": "Anonymous access",
        "access key id label": "Access Key ID",
        "access key id helper": "Example: ASIAIOSFODNN7EXAMPLE",
        "secret access key label": "Secret Access Key",
        "secret access key helper": "Example: wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY",
        "session token label": "Session Token",
        "session token helper":
            "Optional. Leave empty when your credentials do not include a session token.",
        cancel: "Cancel",
        "save configuration": "Save Configuration",
        "create profile": "Create Profile"
    },
    MySecrets: {
        "page title - my secrets": "My Secrets",
        "what this page is used for - my secrets":
            "Here can be defined variables that will be accessible in your services under the form of environnement variables.",
        "learn more - my files": "To learn more about file management,",
        "help content": ({ accountTabLink, docHref }) => (
            <>
                Read{" "}
                <MuiLink href={docHref} target="_blank">
                    our documentation
                </MuiLink>
                . &nbsp;
                <MuiLink {...accountTabLink}>
                    Configure your local Vault CLI
                </MuiLink>.
            </>
        )
    },
    SecretsExplorerItem: {
        description: "description"
    },
    SecretsExplorerButtonBar: {
        secret: "secret",
        rename: "rename",
        delete: "delete",
        "create secret": "Create secret",
        "copy path": "Use in a service",
        "create new empty directory": "create new empty directory",
        refresh: "refresh",
        "create what": ({ what }) => `Create ${what}`,
        new: "New"
    },

    SecretsExplorerItems: {
        "empty directory": "This directory is empty"
    },
    SecretsExplorer: {
        file: "file",
        secret: "secret",
        create: "create",
        cancel: "cancel",
        delete: "delete",
        "do not display again": "Don't display again",

        "untitled what": ({ what }) => `untitled_${what}`,
        directory: "folder",
        "deletion dialog title": ({ deleteWhat }) => `Delete a ${deleteWhat} ?`,
        "deletion dialog body": ({
            deleteWhat
        }) => `You are about to delete ${deleteWhat}.
            This action can't be reverted.`,
        "already a directory with this name":
            "There is already a directory with this name",
        "can't be empty": "Can't be empty",
        "new directory": "New directory"
    },
    MySecretsEditor: {
        "do not display again": "Don't display again",
        "add an entry": "Add a new variable",
        "environnement variable default name": "NEW_VAR",
        "table of secret": "table of secret",

        "key column name": "Variable name",
        "value column name": "Value",
        "unavailable key": "Already used",
        "invalid key empty string": "Name required",
        "invalid key _ not valid": "Can't be just _",
        "invalid key start with digit": "Can't start with a digit",
        "invalid key invalid character": "Invalid character",
        "use this secret": `Use in services`,
        "use secret dialog title": "Use in a service",
        "use secret dialog subtitle": "The path of the secret have been copied",
        "use secret dialog body": `
                When you launch a service (RStudio, Jupyter, ect) go to the
                secret tab and and paste the path of the secret provided for this 
                purpose.
                The values will be injected as environnement variable.
            `,
        "use secret dialog ok": "Got it"
    },
    MySecretsEditorRow: {
        "key input desc": "Environnement variable name",
        "value input desc": "Environnement variable value"
    },
    Header: {
        login: "Login",
        logout: "Logout",
        region: "Region"
    },
    ProjectSelect: {
        project: "Project"
    },
    LeftBar: {
        reduce: "Reduce",
        home: "Home",
        account: "My account",
        catalog: "Service catalog",
        myServices: "My Services",
        mySecrets: "My Secrets",
        "divider: services features": "Services features",
        "divider: external services features": "External services features",
        "divider: onyxia instance specific features": "Onyxia instance specific features",
        dataExplorer: "Data Explorer",
        dataCollection: "Data Collection",
        s3Explorer: "Data Storage",
        sqlOlapShell: "SQL Olap Shell"
    },
    AutoLogoutCountdown: {
        "are you still there": "Are you still there?",
        "you'll soon be automatically logged out":
            "You'll soon be automatically logged out."
    },
    Page404: {
        "not found": "Page not found"
    },
    PortraitModeUnsupported: {
        instructions:
            "To use this app on your phone please enable the rotation sensor and turn your phone."
    },
    MaybeAcknowledgeConfigVolatilityDialog: {
        "dialog title": "Be aware, configurations are volatile",
        "dialog body": `This Onyxia instance does not implement any persistence mechanism for storing configurations. 
            All configurations are stored in the browser's local storage. This means that if you clear your browser's local 
            storage or change your browser, you will lose all your configurations.`,
        "do not show next time": "Don't show this message again",
        cancel: "Cancel",
        "I understand": "I understand"
    },
    Home: {
        "title authenticated": ({ userFirstname }) => `Welcome ${userFirstname}!`,
        title: "Welcome to the Onyxia datalab",
        "new user": "New to the datalab?",
        login: "Login",
        subtitle: "Work with Python or R, enjoy all the computing power you need!",
        cardTitle1: "An ergonomic environment and on-demand services",
        cardTitle2: "An active and enthusiastic community at your service",
        cardTitle3: "Fast, flexible and online data storage",
        cardText1:
            "Analyze data, perform distributed computing and take advantage of a large catalog of services. Reserve the computing power you need.",
        cardText2:
            "Use and share the resources available to you: tutorials, training and exchange channels.",
        cardText3:
            "To easily access your data and those made available to you from your programs - S3 API implementation",
        cardButton1: "Consult the catalog",
        cardButton2: "Join the community",
        cardButton3: "Consult the data"
    },
    Catalog: {
        header: "Service catalog",
        "no result found": ({ forWhat }) => `No result found for ${forWhat}`,
        "search results": "Search result",
        search: "Search",
        "title all catalog": "All"
    },
    CatalogChartCard: {
        launch: "Launch",
        "learn more": "Learn more"
    },
    CatalogNoSearchMatches: {
        "no service found": "No service found",
        "no result found": ({ forWhat }) => `No result found for ${forWhat}`,
        "check spelling": "Please check your spelling or try widening your search.",
        "go back": "Back to main services"
    },
    Launcher: {
        sources: ({
            helmChartName,
            helmChartRepositoryName,
            labeledHelmChartSourceUrls
        }) => (
            <>
                The Helm chart{" "}
                {
                    <MaybeLink href={labeledHelmChartSourceUrls.helmChartSourceUrl}>
                        {helmChartName}
                    </MaybeLink>
                }{" "}
                belongs to the Helm chart repository{" "}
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
                        It is based on the Docker image{" "}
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
        "download as script": "Download as script",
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
            >{`We've designed the command bar to empower you to take control over your Kubernetes deployments. 
Here's what you need to know:

#### What are those Helm Commands?  

Theses commands are the exact Helm command that Onyxia API will execute on your behalf in your Kubernetes namespace.  
This enables you to know what's happening behind the scenes when you interact with the UI.  

#### Real-time Updates  

As you interact with the UI, the Helm commands will automatically update to reflect what you are doing.  

#### Why Should I Care?  

- **Transparency:** We believe you have the right to know what actions are being performed in your environment.  
- **Learning:** Understanding these commands can provide insight into Kubernetes and Helm, deepening your knowledge.  
- **Manual Execution:** You can copy and paste those commands into a terminal with write-access to Kubernetes, allowing you to launch the service manually.  

#### How Can I Run Those Commands Manually?  

${k8CredentialsHref === undefined ? "" : "There are two ways to run theses commands:  "}  

${
    k8CredentialsHref === undefined
        ? ""
        : `
- **Local Terminal:** Go to [\`My Account -> Kubernetes tab\`](${k8CredentialsHref}).  
  Here, you will find the credentials that allow you to run commands in your Kubernetes namespace from your local terminal.  
`
}

- If this instance of onyxia features services VSCode or Jupyter you can open a terminal within theses services and run command there.  
  For constructive or destructive commands you will need to launch your service with Kubernetes role \`admin\` or \`edit\`.  

By executing the command manually, you will still be able to see the service in the [\`MyServices\`](${myServicesHref}) page as if it was launched via the UI.  

You can disable the command bar in the [\`My Account -> Interface preference tab\`](${interfacePreferenceHref}).

Feel free to explore and take charge of your Kubernetes deployments!  
        `}</Markdown>
        ),
        form: "Form",
        editor: "Text Editor"
    },
    AcknowledgeSharingOfConfigConfirmDialog: {
        "acknowledge sharing of config confirm dialog title":
            "Be aware, configurations are shared",
        "acknowledge sharing of config confirm dialog subtitle": ({
            groupProjectName
        }) => `If you save
        this configuration every member of the project ${groupProjectName} will be able to launch it.`,
        "acknowledge sharing of config confirm dialog body": `Although no personal information have been automatically injected 
        by Onyxia, be aware not to share any sensitive information shared restorable configuration.`,
        cancel: "Cancel",
        "i understand, proceed": "I understand, proceed"
    },
    AutoLaunchDisabledDialog: {
        "auto launch disabled dialog title":
            "Auto launch feature disabled on this Onyxia instance",
        "auto launch disabled dialog body": (
            <>
                <b>WARNING</b>: Someone might be trying to trick you into launching a
                service that might compromise your namespace integrity.
                <br />
                Please carefully review the service configuration before launching it.
                <br />
                If you have any doubt, please contact your administrator.
            </>
        ),
        ok: "Ok"
    },
    NoLongerBookmarkedDialog: {
        "no longer bookmarked dialog title": "Your changes wont be saved",
        "no longer bookmarked dialog body":
            "Click on the bookmark icon again to update your saved configuration",
        ok: "Ok"
    },
    GitCredentialsErrorDialog: {
        title: "Couldn't get the Git credentials of the service",
        "popup blocked": ({ forgeName }) =>
            `Your browser blocked the ${forgeName} authorization window. Allow popups for this site, then launch the service again.`,
        "authorization cancelled": ({ forgeName }) =>
            `The ${forgeName} authorization was cancelled. Launch the service again to retry.`,
        "authorization denied": ({ forgeName }) =>
            `${forgeName} refused the authorization.`,
        "sign in required": ({ forgeName }) =>
            `Your ${forgeName} session has expired. Sign in again in My account → Git, then launch the service again.`,
        "request failed": ({ forgeName }) =>
            `The request to ${forgeName} failed, nothing was launched.`,
        ok: "Ok"
    },
    FormFieldWrapper: {
        "reset to default": "Reset to default"
    },
    ConfigurationTopLevelGroup: {
        miscellaneous: "Miscellaneous",
        global: "global",
        "Configuration that applies to all charts":
            "Configuration that applies to all charts",
        "Top level configuration values": "Top level configuration values"
    },
    YamlCodeBlockFormField: {
        "not an array": "An array is expected",
        "not an object": "An object is expected",
        "not valid yaml": "Invalid YAML/JSON"
    },
    TextFormField: {
        "not matching pattern": ({ pattern }) => `Does not match the pattern ${pattern}`,
        "toggle password visibility": "Toggle password visibility",
        loading: "Loading..."
    },
    GitRepositoryFormField: {
        "connect a forge to use your repositories":
            "Connect a Git forge to use your repositories:",
        "connect another forge": "Also connect:",
        "fix in account": "Fix in My account",
        "mode forges": "My repositories",
        "mode url": "Git URL",
        "repository placeholder": "Repositories or Git URL",
        "repository url": "Repository URL",
        "url anonymous":
            "Not on a connected Git forge: cloned without authentication, the repository must be public.",
        "url with credentials":
            "Remove the username and token from the url: they would be saved with the launch configuration. Connect the Git forge instead.",
        "more repositories": "Show more repositories",
        branch: "Branch",
        "no branch found": "No branch found, the one typed is used",
        "no branch suggestion":
            "No suggestion for this repository, type the branch or leave it empty for the default one.",
        "recent repositories": "Recently active repositories, select one",
        "matching repositories": "Matching repositories, select one",
        "no repository found": "No repository found",
        "search failed":
            "The repositories could not be listed, check the connection in My account > Git.",
        "forge not connected":
            "This repository is on a Git forge you aren't connected to: the service won't have credentials for it.",
        "no forge connected": "No Git forge connected.",
        "connect a forge": "Connect one in My account",
        optional: "Optional",
        "repositories unavailable": "Repositories unavailable",
        "repositories unavailable hint":
            "Reconnect or change Git profile to load your repositories.",
        "git profile": "Git profile",
        search: "Search",
        "connected as": ({ username }) => `Connected as @${username}`,
        "sign in": "Sign in",
        reconnect: "Reconnect",
        "try again": "Try again",
        "open account": "Open My account",
        manage: "Manage",
        "connect your account title": "Connect your Git account",
        "connect your account": "Sign in to browse and select your repositories.",
        "connect your account with a token":
            "Add a personal access token in My account to browse your repositories.",
        "reconnect title": ({ forgeName }) => `Reconnect to ${forgeName}`,
        "session ended": ({ forgeName }) =>
            `Your ${forgeName} session has ended. Reconnect to access your repositories.`,
        "authentication failed": "Authentication failed",
        "clear repository": "Clear the repository",
        "select a branch": "Select a branch"
    },
    SelectFormField: {
        "empty string": "(Empty string)"
    },
    FormFieldGroupComponent: {
        add: "Add"
    },
    AutoInjectSwitch: {
        tooltip: ({ isAutoInjected }) => (
            <>
                If enabled, this configuration will be automatically injected into your
                services. You can still manually add it later when launching a service,
                even if this is left disabled.
                <br />
                <br />
                Current state: <strong>{isAutoInjected ? "enabled" : "disabled"}</strong>
            </>
        )
    },
    NumberFormField: {
        "below minimum": ({ minimum }) => `Must be greater than or equal to ${minimum}`,
        "not a number": "Not a number",
        "not an integer": "Not an integer"
    },
    MyService: {
        "page title": ({ helmReleaseFriendlyName }) =>
            `${helmReleaseFriendlyName} Monitoring`
    },
    PodLogsTab: {
        "not necessarily first logs":
            "This is not necessarily the first logs, older logs might have been flushed",
        "new logs are displayed in realtime": "New logs are displayed in realtime",
        follow: "Follow"
    },
    MyServiceButtonBar: {
        back: "Back",
        "external monitoring": "External monitoring",
        "helm values": "Helm Values",
        reduce: "Reduce",
        modify: "Modify"
    },
    LauncherMainCard: {
        "friendly name": "Friendly name",
        launch: "Launch",
        upgrade: "Upgrade",
        "problem with": "Problem with:",
        cancel: "Cancel",
        "copy auto launch url": "Copy auto launch URL",
        "copy auto launch url helper": ({
            chartName
        }) => `Copy the URL that will enable any user of this Onyxia instance to 
            launch a ${chartName} in this configuration on their namespace`,
        "share the service": "Share the service",
        "share the service - explain": "Make the service accessible to the group members",
        "restore all default": "Restore default configurations",
        "bookmark button": ({ isBookmarked }) =>
            `${isBookmarked ? "Delete" : "Save"} configuration`,
        "bookmark button tooltip": ({ myServicesSavedConfigsExtendedLink }) => (
            <>
                Saved configurations can be quickly relaunched from the&nbsp;
                <MuiLink {...myServicesSavedConfigsExtendedLink} target="_blank">
                    My Services
                </MuiLink>{" "}
                page
            </>
        ),
        "version select label": "Version",
        "version select helper text": ({
            helmCharName,
            helmRepositoryName,
            labeledHelmChartSourceUrls
        }) => (
            <>
                Version of the{" "}
                {
                    <MaybeLink href={labeledHelmChartSourceUrls.helmChartSourceUrl}>
                        {helmCharName}
                    </MaybeLink>
                }{" "}
                Helm chart that belongs to the{" "}
                {
                    <>
                        <MaybeLink
                            href={labeledHelmChartSourceUrls.helmChartRepositorySourceUrl}
                        >
                            {helmRepositoryName}
                        </MaybeLink>{" "}
                        Helm chart repository.
                    </>
                }
            </>
        ),
        "save changes": "Save changes",
        "copied to clipboard": "Copied to clipboard!",
        "s3 configuration": "S3 configuration",
        "s3 configuration - explain": ({ projectS3ConfigLink }) => (
            <>
                S3 configuration to use for this service.{" "}
                <MuiLink {...projectS3ConfigLink}>S3 Configuration</MuiLink>.
            </>
        )
    },
    Footer: {
        "terms of service": "Terms of service",
        "change language": "Change language",
        "dark mode switch": "Dark mode switch"
    },
    MyServices: {
        text1: "My Services",
        text2: "Access your running services",
        text3: "Services are supposed to be shut down as soon as you stop using them actively.",
        "running services": "Running services"
    },
    ClusterEventsDialog: {
        title: "Events",
        subtitle: (
            <>
                Kubernetes namespace's events, it's a real-time feed of{" "}
                <code>kubectl get events</code>
            </>
        ),
        close: "Close"
    },
    MyServicesConfirmDeleteDialog: {
        "confirm delete title": "Are you sure?",
        "confirm delete subtitle": "Make sure your service are ready to be deleted",
        "confirm delete body shared services":
            "Be mindful that some of your services are shared with the other project member.",
        "confirm delete body":
            "Don't forget to push your code on GitHub or GitLab before terminating your services",
        cancel: "cancel",
        confirm: "Yes, delete"
    },
    MyServicesButtonBar: {
        refresh: "Refresh",
        launch: "New service",
        trash: "Delete all",
        "trash my own": "Delete all my services",
        events: "Events"
    },
    MyServicesCard: {
        service: "Service",
        "running since": "Started: ",
        open: "Open",
        readme: "readme",
        "reminder to delete services": "Remember to delete your services.",
        status: "Status",
        "container starting": "Container starting",
        failed: "Failed",
        "suspend service tooltip": "Suspend the service and release resources",
        "modify service tooltip": "Modify the service",
        "resume service tooltip": "Resume the service",
        suspended: "Suspended",
        suspending: "Suspending",
        "share tooltip - belong to someone else": ({
            projectName,
            ownerUsername,
            focusColor
        }) => (
            <>
                This service is shared among{" "}
                <span style={{ color: focusColor }}>{projectName}</span>'s project members
                by <span style={{ color: focusColor }}>{ownerUsername}</span>.
            </>
        ),
        "share tooltip - belong to you, shared": ({ projectName, focusColor }) => (
            <>
                This service is shared among{" "}
                <span style={{ color: focusColor }}>{projectName}</span>'s project
                members. Click to stop sharing.
            </>
        ),
        "share tooltip - belong to you, not shared": ({ projectName, focusColor }) => (
            <>
                Only you can access this service. Click to share it with{" "}
                <span style={{ color: focusColor }}>{projectName}</span>'s project
                members.
            </>
        )
    },
    MyServicesRestorableConfigOptions: {
        edit: "Edit",
        "copy link": "Copy URL link",
        "remove bookmark": "Delete",
        "move down": "Move down",
        "move to bottom": "Move to bottom",
        "move to top": "Move to top",
        "move up": "Move up"
    },
    MyServicesRestorableConfig: {
        edit: "Edit",
        launch: "Launch"
    },
    MyServicesRestorableConfigs: {
        saved: "Saved",
        expand: "Expand"
    },
    ReadmeDialog: {
        ok: "ok",
        return: "Return"
    },
    CopyOpenButton: {
        "first copy the password": "Click to copy the password...",
        "open the service": "Open the service 🚀"
    },
    MyServicesCards: {
        "running services": "Running services"
    },
    NoRunningService: {
        "launch one": "Click here to launch one",
        "no services running": "You don't have any service running"
    },
    CircularUsage: {
        max: "Max",
        used: "Used",
        "quota card title": ({ what, isLimit }) => {
            const whatTranslated = (() => {
                switch (what) {
                    case "memory":
                        return "RAM";
                    case "cpu":
                        return "CPU";
                    case "storage":
                        return "Storage";
                    case "count/pod":
                        return "Kubernetes pods";
                    case "nvidia.com/gpu":
                        return "Nvidia GPUs";
                    default:
                        return capitalize(what);
                }
            })();

            return `${whatTranslated} - ${isLimit ? "Limit" : "Requested"}`;
        }
    },
    Quotas: {
        "show more": "Show more",
        "resource usage quotas": "Resource usage quotas",
        "current resource usage is reasonable":
            "Your current resource usage is reasonable."
    },
    DataExplorer: {
        "page header title": "Data Explorer",
        "page header help title":
            "Preview your Parquet and CSV files right from your browser!",
        "page header help content": ({ demoParquetFileLink }) => (
            <>
                Simply pass the <code>https://</code> or <code>s3://</code> URL of a data
                file to preview it.
                <br />
                The file isn't fully downloaded; its content is streamed as you navigate
                through the pages.
                <br />
                You can share a permalink to the file or even to a specific row of the
                file by copying the URL from the address bar.
                <br />
                Not sure where to start? Try this{" "}
                <MuiLink {...demoParquetFileLink}>demo file</MuiLink>!
            </>
        ),
        column: "column",
        density: "density",
        "download file": "Download file",
        "resize table": "Resize",
        "unsupported file type": ({ supportedFileTypes }) =>
            `Unsupported data format. Supported types are: ${supportedFileTypes.join(", ")}.`,
        "no s3 client":
            "No S3 client configured. Go to settings to enable one for the explorer.",
        "unsupported protocol":
            "Unsupported URL. Supported protocols are https:// and s3://.",
        "https fetch error": "Unable to fetch the HTTPS file.",
        "query error": "DuckDB query error."
    },
    UrlInput: {
        load: "Load",
        reset: "Reset",
        "data source": "Data source"
    },
    CommandBar: {
        ok: "Ok"
    },
    formattedDate: {
        past1: ({ divisorKey }) => {
            switch (divisorKey) {
                case "now":
                    return "just now";
                case "second":
                    return "a second ago";
                case "minute":
                    return "a minute ago";
                case "hour":
                    return "an hour ago";
                case "day":
                    return "yesterday";
                case "week":
                    return "last week";
                case "month":
                    return "last month";
                case "year":
                    return "last year";
            }
        },
        pastN: ({ divisorKey }) => {
            switch (divisorKey) {
                case "now":
                    return "just now";
                case "second":
                    return "# seconds ago";
                case "minute":
                    return "# minutes ago";
                case "hour":
                    return "# hours ago";
                case "day":
                    return "# days ago";
                case "week":
                    return "# weeks ago";
                case "month":
                    return "# months ago";
                case "year":
                    return "# years ago";
            }
        },
        future1: ({ divisorKey }) => {
            switch (divisorKey) {
                case "now":
                    return "just now";
                case "second":
                    return "in a second";
                case "minute":
                    return "in a minute";
                case "hour":
                    return "in an hour";
                case "day":
                    return "in a day";
                case "week":
                    return "in a week";
                case "month":
                    return "in a month";
                case "year":
                    return "in a year";
            }
        },
        futureN: ({ divisorKey }) => {
            switch (divisorKey) {
                case "now":
                    return "just now";
                case "second":
                    return "in # seconds";
                case "minute":
                    return "in # minutes";
                case "hour":
                    return "in # hours";
                case "day":
                    return "in # days";
                case "week":
                    return "in # weeks";
                case "month":
                    return "in # months";
                case "year":
                    return "in # years";
            }
        },
        singular: ({ divisorKey }) => {
            switch (divisorKey) {
                case "second":
                    return "1 second";
                case "minute":
                    return "1 minute";
                case "hour":
                    return "1 hour";
                case "day":
                    return "1 day";
                case "week":
                    return "1 week";
                case "month":
                    return "1 month";
                case "year":
                    return "1 year";
            }
        },
        plural: ({ divisorKey }) => {
            switch (divisorKey) {
                case "second":
                    return "# seconds";
                case "minute":
                    return "# minutes";
                case "hour":
                    return "# hours";
                case "day":
                    return "# days";
                case "week":
                    return "# weeks";
                case "month":
                    return "# months";
                case "year":
                    return "# years";
            }
        }
    },
    CopyToClipboardIconButton: {
        "copied to clipboard": "Copied!",
        "copy to clipboard": "Copy to clipboard"
    },
    CustomDataGrid: {
        "empty directory": "This directory is empty",
        "label rows count": ({ count }) => {
            const plural = count > 1 ? "s" : "";
            return `${count} item${plural} selected`;
        },
        "label rows per page": "Items per page"
    },
    CustomNoRowsOverlay: {
        "no rows": "No rows"
    },
    CustomDataGridToolbarDensitySelector: {
        toolbarDensity: "Density",
        toolbarDensityStandard: "Standard",
        toolbarDensityComfortable: "Comfortable",
        toolbarDensityCompact: "Compact"
    },
    CustomDataGridToolbarColumnsButton: {
        toolbarColumnsLabel: "Columns"
    },
    DatasetCard: {
        publishedOn: "Published on",
        datasetPage: "Dataset page",
        license: "License:",
        format: "Format",
        size: "Size",
        distributions: "Distributions",
        visualize: "Visualize",
        unknown: "Unknown"
    },
    DataCollection: {
        "page header help title":
            "Simply enter the https:// URL of your DCAT JSON-LD schema",
        "page header title": "Data catalog",
        "page header help content": ({ demoCatalogLink }) => (
            <>
                Just enter the <code>https://</code> URL of a data catalog to preview it.
                <br />
                Not sure where to start? Try this{" "}
                <MuiLink {...demoCatalogLink}>demo catalog</MuiLink>!
            </>
        ),
        "https fetch error": "Unable to fetch the HTTPS resource.",
        "invalid json response": "The response is not valid JSON.",
        "json-ld compact error": "Failed to compact the JSON-LD response.",
        "json-ld frame error": "Failed to frame the JSON-LD response.",
        "datasets parsing error": "Unable to parse datasets from the catalog."
    },
    DataTextEditor: {
        "not a valid format": ({ format }) => `Not a valid ${format}`,
        format: "Format",
        "all defaults": "All defaults",
        schema: "Schema"
    },
    JsonSchemaDialog: {
        "json schema": "JSON Schema",
        ok: "Ok"
    },
    S3UriBar: {
        organize: "Organize",
        download: "Download",
        delete: "Delete",
        duplicate: "Duplicate",
        "move to": "Move to…",
        rename: "Rename",
        explore: "Explore..",
        "copy s3 uri": "Copy S3 URI",
        copied: "Copied",
        "copied uri": ({ s3Uri }) => `Copied URI: ${s3Uri}`,
        "add to bookmarks": "Add to bookmarks",
        "delete from bookmarks": "Delete from bookmarks",
        "pinned storage location": "Pinned storage location",
        share: "Share",
        "request files": "Request files",
        "make public": "Make public",
        "make private": "Make private",
        "edit s3 uri": "Edit S3 URI",
        prefix: "Prefix",
        "admin bookmark": "Admin bookmark",
        bookmark: "Bookmark",
        object: "Object",
        public: "Public",
        "go to s3 uri": ({ s3Uri, isPublic }) =>
            `${isPublic ? "Public. " : ""}Go to ${s3Uri}`,
        "s3 uri": "S3 URI",
        "edit from s3 root": "Edit from S3 root",
        "edit object key": "Edit object key",
        "object key": "Object key",
        "upload files": "Upload files",
        "create new folder": "Create new folder",
        "directory actions": ({ s3Uri, isPublic }) =>
            `${isPublic ? "Public. " : ""}Directory actions for ${s3Uri}`,
        listing: "Listing..."
    }
};
