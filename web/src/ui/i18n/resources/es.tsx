import MuiLink from "@mui/material/Link";
import { Markdown } from "ui/shared/Markdown";
import type { Translations } from "../types";
import { Icon } from "onyxia-ui/Icon";
import { getIconUrlByName } from "lazy-icons";
import { capitalize } from "tsafe/capitalize";
import { MaybeLink } from "ui/shared/MaybeLink";

export const translations: Translations<"es"> = {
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
        profile: "Perfil",
        git: "Git",
        k8sCodeSnippets: "Kubernetes",
        "user-interface": "Preferencias de interfaz",
        text1: "Mi cuenta",
        text2: "Accede a tu diversa información de cuenta.",
        text3: "Configura tus nombres de usuario, correos electrónicos, contraseñas y tokens de acceso personal directamente conectados a tus servicios.",
        "personal tokens tooltip":
            "Contraseñas que se generan para ti y que tienen un período de validez determinado",
        vault: "Vault",
        ai: "IA"
    },
    AccountProfileTab: {
        "account id": "Identificador de cuenta",
        "account id helper":
            "Tus identificadores intangibles vinculados a la identidad que utilizas para iniciar sesión en la plataforma",
        "user id": "ID de usuario",
        email: "Correo electrónico",
        "account management": "Gestión de cuenta"
    },
    UserProfileForm: {
        "customizable profile": "Perfil personalizable",
        "customizable profile helper":
            "Información útil para la configuración automática de sus servicios",
        save: "Guardar",
        restore: "Restaurar"
    },
    ConfirmNavigationDialog: {
        "you have unsaved changes": "¡Tienes cambios sin guardar!",
        cancel: "Cancelar",
        "continue without saving": "Continuar sin guardar"
    },
    AccountGitTab: {
        "no git forges":
            "Todavía no hay ningún proveedor Git. Añada su cuenta de gitlab.com, github.com u otra forja para clonar y hacer push desde sus servicios.",
        "add git forge": "Añadir un nuevo perfil Git personalizado",
        "git forges title": "Perfiles Git",
        "unreadable config title": "No se puede leer su configuración de Git",
        "unreadable config":
            "Su configuración de Git guardada está dañada. Restablecerla elimina sus tokens de acceso personal guardados y los proveedores que añadió.",
        "reset config": "Restablecer",
        "loading failed title": "Proveedores Git no disponibles",
        "loading failed": "No se pudieron cargar sus proveedores Git.",
        retry: "Reintentar",
        "git profiles subtitle":
            "Conecte y gestione sus cuentas Git para acceder a sus repositorios al lanzar servicios. Puede ser necesario autenticarse de nuevo al iniciar una nueva sesión."
    },
    AddGitForgeDialog: {
        "bitbucket token hint":
            "Cree un token de API con ámbitos para Bitbucket, con read:user:bitbucket, read:workspace:bitbucket, read:repository:bitbucket y write:repository:bitbucket.",
        title: "Añadir un nuevo perfil Git",
        close: "Cerrar",
        intro: ({ forgeName }) =>
            `Su token se verifica con ${forgeName} y luego se transmite a sus servicios para que puedan clonar y hacer push.`,
        "forge section title": "Proveedor Git",
        "forge section subtitle": "Elija el proveedor donde se aloja su trabajo.",
        "create a token": ({ forgeName }) => `Generar un token en ${forgeName}`,
        "forgejo cors hint":
            "La instancia debe aceptar las peticiones de origen cruzado ([cors] ENABLED = true en su configuración).",
        "display name": "Definir un nombre personalizado",
        "personal access token": "Token de acceso personal",
        "personal access token hint":
            "Necesita acceso de lectura a su perfil y de lectura y escritura a sus repositorios.",
        "error title": "No se pudo añadir el proveedor",
        "invalid url": "URL no válida, por ejemplo https://gitlab.com",
        "already configured": "Este proveedor ya está en su lista.",
        "personal access token rejected":
            "El proveedor rechazó este token, compruébelo junto con sus permisos.",
        "forge unreachable":
            "No se pudo contactar con el proveedor. Compruebe la URL y el tipo; una instancia Forgejo debe permitir CORS.",
        "save failed":
            "El token fue aceptado pero no se pudo guardar, inténtelo de nuevo.",
        cancel: "Cancelar",
        checking: "Comprobando…",
        "personal access token required":
            "Cambiar de proveedor o de URL requiere un nuevo token.",
        "manage title": "Gestionar perfiles Git",
        "forge selector aria label": "Perfil Git",
        "custom profile": "Perfil Git personalizado",
        "provided by your organization": "Proporcionado por su organización",
        "delete profile": "Eliminar perfil",
        "remove token": "Eliminar token",
        "save changes": "Guardar cambios",
        "forge placeholder": "Por ejemplo: GitLab",
        "instance label": "Instancia Git",
        "self-hosted instance": "Instancia autoalojada",
        "url placeholder": "Introduzca la URL de su servidor Git.",
        "token placeholder": "Pegue su token de acceso",
        authenticate: "Autenticarse"
    },
    ConfirmGitForgeRemovalDialog: {
        "dialog title": ({ forgeName }) => `¿Eliminar ${forgeName}?`,
        "dialog body": ({ forgeName }) =>
            `El proveedor y su token guardado se eliminan. El token sigue existiendo en ${forgeName}: revóquelo allí si ya no lo necesita.`,
        cancel: "Cancelar",
        "remove forge": "Eliminar"
    },
    GitForgeCard: {
        "token expires on": ({ date }) => `El token caduca el ${date}`,
        "token expires soon": ({ date }) =>
            `Tu token caduca pronto, el ${date}: reemplázalo para evitar interrupciones.`,
        "added by you": "Perfil Git personalizado",
        "remove forge failed": "No se pudo eliminar el proveedor.",
        "add a token": "Añadir token de acceso",
        "personal access token rejected": "Su token de acceso ya no es válido.",
        "session expired": "Su sesión ha caducado, vuelva a iniciar sesión.",
        "loading failed": "No se pudo contactar con el proveedor.",
        "sign in": "Iniciar sesión",
        "sign in again": "Reconectar",
        "sign out": "Cerrar sesión",
        "popup blocked":
            "La ventana de inicio de sesión fue bloqueada: permita las ventanas emergentes para este sitio e inténtelo de nuevo.",
        "sign in cancelled": "La ventana de inicio de sesión se cerró antes de terminar.",
        "sign in denied": "El acceso fue denegado en el proveedor.",
        "sign in failed": "El inicio de sesión falló.",
        "sign out failed": "El cierre de sesión falló.",
        "revoke on forge": ({ forgeName }) =>
            `Su cuenta de ${forgeName} está desconectada. Para revocar completamente su acceso, vaya a sus aplicaciones autorizadas en ${forgeName}:`,
        "grant scope conflict": ({ forgeName }) =>
            `Ya existe una autorización en ${forgeName} con otros permisos.`,
        "revoke previous grant": ({ forgeName }) =>
            `Revoque esa autorización en ${forgeName} y vuelva a iniciar sesión:`,
        "authorized applications": "aplicaciones autorizadas",
        checking: "Comprobando…",
        replace: "Reemplazar el token de acceso",
        cancel: "Cancelar",
        "remove failed": "No se pudo quitar el token.",
        "token rejected": "El proveedor rechazó este token, no se guardó nada.",
        "token check failed": "No se pudo comprobar el token, inténtelo de nuevo.",
        "provided by your organization": "Proporcionado por su organización",
        "connected as": "Conectado como:",
        "server url": "URL del servidor:",
        "not connected": "No conectado.",
        manage: "Gestionar",
        "chip connected": "Conectado",
        "chip connection required": "Conexión necesaria",
        "chip reconnect required": "Reconexión necesaria",
        "chip connection error": "Error de conexión",
        "chip sign in required": "Inicio de sesión necesario",
        "no account connected": "Ninguna cuenta conectada.",
        "no account": "Ninguna cuenta.",
        "new access token": "Nuevo token de acceso de su forja",
        "access token": "Token de acceso",
        "generate a new token": "Generar un nuevo token",
        "confirm access token": "Confirmar el token de acceso"
    },
    AccountKubernetesTab: {
        "credentials section title": "Conéctate al clúster de Kubernetes",
        "credentials section helper":
            "Credenciales para interactuar directamente con el servidor API de Kubernetes.",
        "init script section title": "Script de Shell",
        "init script section helper": ({ installKubectlUrl }) => (
            <>
                Este script permite usar kubectl o helm en tu máquina local. <br />
                Para usarlo, simplemente{" "}
                <MuiLink href={installKubectlUrl} target="_blank">
                    instala kubectl en tu máquina
                </MuiLink>{" "}
                y ejecuta el script copiándolo y pegándolo en tu terminal.
                <br />
                Después de hacerlo, puedes confirmar que funciona ejecutando el
                comando&nbsp;
                <code>kubectl get pods</code> o <code>helm list</code>
            </>
        ),
        "expires in": ({ howMuchTime }) =>
            `Estas credenciales son válidas por los próximos ${howMuchTime}`
    },
    AccountAiTab: {
        "ai providers title": "Proveedores de IA",
        "default model": "Elegir un modelo predeterminado",
        retry: "Reintentar",
        "provided by organization": "Proporcionado por su organización",
        manage: "Gestionar",
        "custom providers section title": "Proveedores de IA personalizados",
        "add custom ai provider": "Añadir un proveedor de IA personalizado",
        "save failed": "No se pudieron guardar los cambios.",
        "save failed details":
            "Sus cambios se conservan en esta página. Inténtelo de nuevo en un momento.",
        "gateway error": "No se pudo inicializar la pasarela de IA.",
        "gateway error details": "Compruebe su conexión e inténtelo de nuevo.",
        "unreadable config title": "No se puede leer su configuración de IA.",
        "unreadable config":
            "Al restablecerla se eliminan sus proveedores personalizados, claves API y selecciones de modelos.",
        "reset config": "Restablecer mi configuración de IA"
    },
    ConfirmCustomProviderDeletionDialog: {
        "dialog title": "Eliminar este proveedor de IA personalizado",
        "dialog body":
            "Esto eliminará permanentemente el proveedor y las credenciales almacenadas en tu navegador. Esta acción no se puede deshacer.",
        cancel: "Cancelar",
        "delete provider": "Eliminar proveedor"
    },
    ProviderValueField: {
        copy: "Copiar",
        copied: "Copiado"
    },
    ProviderCard: {
        connected: "Conectado",
        "setup required": "Configuración requerida",
        "connection error": "Error de conexión"
    },
    ModelsSelection: {
        "model label": "Modelo",
        "no models available": "No hay modelos disponibles",
        "no matching models": "Ningún modelo coincide",
        "deselect all": "Deseleccionar todo",
        "more models": ({ count }) => `+${count} modelos`
    },
    ManageProvidersDialog: {
        "dialog title": "Gestionar proveedores",
        "close aria label": "Cerrar",
        "provider selector aria label": "Proveedor",
        "documentation title": "Documentación",
        "connection details title": "Detalles de conexión",
        "connection details helper":
            "Consulta y gestiona cómo se conecta Onyxia a este proveedor.",
        "manage models title": "Gestionar modelos",
        "manage models helper": "Elige los modelos disponibles en tus servicios.",
        "api base url": "URL base de la API",
        "api key": "Clave API",
        "refresh credentials": "Actualizar credenciales",
        "test connection": "Probar la conexión",
        "delete provider": "Eliminar proveedor",
        cancel: "Cancelar",
        "save changes": "Guardar cambios",
        "save failed": "No se pudieron guardar los cambios.",
        "save failed details":
            "Sus cambios se conservan en esta página. Inténtelo de nuevo en un momento.",
        "api-key not provided": "Se requiere una clave API.",
        "api-key not provided details":
            "Este proveedor necesita su propia clave API antes de poder usarse.",
        "connection failed": "Error de conexión.",
        "connection failed details": "Compruebe sus credenciales o el endpoint."
    },
    CustomProviderFormDialog: {
        "invalid name": "Elija un nombre de proveedor único sin barra (/).",
        "invalid api base": "Introduzca una URL HTTP(S) válida.",
        "deepseek provider option": "DeepSeek",
        "add custom provider title": "Proveedores de IA personalizados",
        "custom provider section title": "Proveedores de IA personalizados",
        "custom provider label field": "Etiqueta",
        "custom provider type field": "Protocolo API",
        "openai provider option": "OpenAI (nativo)",
        "openai compatible provider option": "Compatible con OpenAI",
        "mistral provider option": "Mistral (nativo)",
        "anthropic provider option": "Anthropic (nativo)",
        "credentials section title": "Credenciales del proveedor",
        "credentials section subtitle":
            "Introduzca sus credenciales. Se almacenarán en su navegador.",
        "custom provider api base field": "URL base de la API",
        "custom provider api key field": "Clave API",
        "verification section title": "Verificar y cargar modelos",
        "verification section subtitle":
            "Verifique sus credenciales y descubra automáticamente los modelos disponibles.",
        "provider test": "Probar conexión",
        "provider testing": "Probando conexión...",
        "provider test success": "Conexión exitosa. El proveedor está listo para usar.",
        "provider save": "Añadir",
        "provider cancel": "Cancelar",
        "close aria label": "Cerrar",
        "submission error": "No se pudo guardar este proveedor.",
        "submission error details": "Inténtelo de nuevo en un momento.",
        "provider test error": "Error de conexión.",
        "provider test error details": "Compruebe sus credenciales o el endpoint."
    },
    AccountVaultTab: {
        "credentials section title": "Credenciales de Vault",
        "credentials section helper": ({ vaultDocHref, mySecretLink }) => (
            <>
                <MuiLink href={vaultDocHref} target="_blank">
                    Vault
                </MuiLink>{" "}
                es el sistema donde &nbsp;
                <MuiLink {...mySecretLink}>tus secretos</MuiLink> se almacenan.
            </>
        ),
        "init script section title": "Usar vault desde tu terminal",
        "init script section helper": ({ vaultCliDocLink }) => (
            <>
                Descarga o copia las variables <code>ENV</code> que configuran tu{" "}
                <MuiLink href={vaultCliDocLink} target="_blank">
                    Vault CLI local
                </MuiLink>
            </>
        ),
        "expires in": ({ howMuchTime }) => `El token expira ${howMuchTime}`
    },
    AccountUserInterfaceTab: {
        title: "Preferencias de la interfaz",
        "enable dark mode": "Activar modo oscuro",
        "dark mode helper": "Tema de interfaz de baja luz con fondo de color oscuro.",
        "enable beta": "Activar modo beta",
        "beta mode helper":
            "Para configuraciones y características avanzadas de la plataforma.",
        "enable dev mode": "Activar modo desarrollador",
        "dev mode helper":
            "Habilita funciones que están siendo desarrolladas actualmente",
        "Enable command bar": "Barra de comandos",
        "Enable command bar helper": ({ imgUrl }) => (
            <>
                La{" "}
                <MuiLink href={imgUrl} target="_blank">
                    barra de comandos
                </MuiLink>{" "}
                te da información sobre los comandos ejecutados en tu nombre cuando
                interactúas con la interfaz de usuario.
            </>
        )
    },
    SettingField: {
        "copy tooltip": "Copiar al portapapeles",
        language: "Cambiar idioma",
        "service password": "Contraseña predeterminada del servicio",
        "service password helper text": ({ groupProjectName }) => (
            <>
                Esta es la contraseña predeterminada utilizada para proteger tus servicios
                en ejecución. <br />
                Cuando inicias un servicio, el campo de contraseña de la pestaña de
                seguridad se llena previamente con esta contraseña. <br />
                Hacer clic en el{" "}
                <Icon size="extra small" icon={getIconUrlByName("Refresh")} /> ícono
                generará una nueva contraseña aleatoria. Sin embargo, ten en cuenta que no
                actualizará la contraseña para los servicios que están actualmente en
                ejecución. <br />
                La contraseña del servicio es la que Onyxia te hace copiar en tu
                portapapeles antes de acceder a un servicio en ejecución. <br />
                {groupProjectName !== undefined && (
                    <>
                        Ten en cuenta que esta contraseña se comparte entre todos los
                        miembros del proyecto ({groupProjectName}).
                    </>
                )}
            </>
        ),
        "not yet defined": "Aún no definido",
        "reset helper dialogs": "Restablecer ventanas de instrucciones",
        reset: "Restablecer",
        "reset helper dialogs helper text":
            "Restablecer ventanas de mensajes que se han solicitado no mostrar nuevamente"
    },
    ConfirmBucketCreationAttemptDialog: {
        "bucket does not exist title": ({ bucket }) => `El bucket ${bucket} no existe`,
        "bucket does not exist body": "¿Quieres intentar crearlo ahora?",
        no: "No",
        yes: "Sí",
        "success title": "Éxito",
        "failed title": "Error",
        "success body": ({ bucket }) => `Bucket ${bucket} creado correctamente.`,
        "failed body": ({ bucket }) => `No se pudo crear ${bucket}.`,
        ok: "Ok"
    },
    ConfirmOverwriteDialog: {
        "dialog title": "El archivo ya existe",
        "dialog body": "¿Desea sobrescribir el archivo existente?",
        "no, keep the existing file": "No, conservar el archivo existente",
        "yes, overwrite": "Sí, sobrescribir"
    },
    ConfirmCustomS3ConfigDeletionDialog: {
        "dialog title": "¿Confirmar la eliminación de la configuración S3 personalizada?",
        cancel: "Cancelar",
        yes: "Sí"
    },
    DisplayErrorDialog: {
        error: "Error",
        ok: "Ok"
    },
    S3Explorer: {
        "page header title": "Almacenamiento de datos",
        "no profile title": "Conecta tu almacenamiento de objetos",
        "no profile description":
            "Crea un perfil S3 para conectarte a tu almacenamiento y explorar tus archivos.",
        "create profile": "Crear perfil",
        back: "Atrás",
        refresh: "Actualizar",
        upload: "Subir",
        "create new folder": "Crear nueva carpeta",
        "download file": "Descargar archivo"
    },
    S3FileRequest: {
        "page title": "Subir los archivos solicitados",
        "page description":
            "Alguien ha compartido este enlace seguro para que puedas enviar archivos directamente a su espacio de almacenamiento.",
        "s3 server destination": "Estás subiendo archivos a este servidor S3:",
        "s3 location destination": "En esta ubicación:",
        "expires on": ({ date }) => `Este enlace caduca el ${date}`,
        "link expired": "Este enlace de subida ha caducado",
        "link expired description":
            "Pide a la persona que compartió el enlace que cree uno nuevo.",
        "drop files": "Arrastra y suelta tus archivos aquí",
        "drop files active": "Suelta los archivos para subirlos",
        "drop files hint": "La subida comienza en cuanto seleccionas los archivos.",
        "choose files": "Elegir archivos",
        "all files uploaded": "Tus archivos se han enviado",
        "all files uploaded description":
            "Puedes cerrar esta página o añadir más archivos mientras el enlace sea válido.",
        "uploads title": "Tus subidas",
        uploading: ({ percent }) => `Subiendo · ${percent}%`,
        uploaded: "Subido",
        "upload failed": "Error al subir",
        "cancel upload": "Cancelar subida",
        "retry upload": "Reintentar subida"
    },
    S3ShareObjectDialogContainer: {
        "dialog title": "Compartir objeto"
    },
    S3FileRequestCreationDialogContainer: {
        "dialog title": "Solicitar archivos"
    },
    S3SharePrefixDialogContainer: {
        "dialog title": "Compartir carpeta"
    },
    S3BookmarksBar: {
        "s3 bookmarks aria label": "Marcadores S3",
        "show more bookmarks": "Mostrar más marcadores"
    },
    S3BookmarkItem: {
        "open bookmark": "Abrir marcador",
        "open bucket": "Abrir bucket",
        "bookmark actions": "Acciones del marcador",
        rename: "Renombrar",
        delete: "Eliminar",
        "rename bookmark": "Renombrar marcador",
        "delete bookmark": "Eliminar marcador"
    },
    S3BookmarksEntryPointList: {
        "s3 bookmark entry points aria label": "Entradas de marcadores S3",
        bookmarks: "Marcadores",
        "no bookmarks yet": "Aún no hay marcadores.",
        "storage locations": "Ubicaciones de almacenamiento"
    },
    S3DialogCopyField: {
        "generating url": "Generando URL...",
        copy: "Copiar",
        copied: "Copiado"
    },
    S3DialogItemSummary: {
        public: "Público"
    },
    S3ProfileSelect: {
        "select s3 profile aria label": "Seleccionar perfil S3",
        "profile settings aria label": "Configuración del perfil",
        "s3 profiles aria label": "Perfiles S3",
        "new s3 profile": "Nuevo perfil S3"
    },
    S3SelectionActionBar: {
        duplicate: undefined,
        "move to": undefined,
        rename: undefined,
        "more actions": "Más acciones",
        "request files": "Solicitar archivos",
        download: "Descargar",
        delete: "Eliminar",
        "copy s3 uri": "Copiar URI S3",
        copied: "Copiado",
        "copy s3 uri tooltip": ({ s3UriStr }) => `Copiar "${s3UriStr}"`,
        "add to bookmarks": "Añadir a marcadores",
        "delete from bookmarks": "Eliminar de marcadores",
        share: "Compartir",
        "make public": "Hacer público",
        "make private": "Hacer privado",
        "one selected": "1 seleccionado",
        "many selected": ({ count }) => `${count} seleccionados`,
        "clear selection": "Limpiar selección"
    },
    ConfirmAbortUploadDialog: {
        "dialog title": "¿Cancelar subida?",
        "dialog body": "La subida no se ha completado. ¿Quieres cancelarla?",
        "continue upload": "Continuar subida",
        "cancel upload": "Cancelar subida"
    },
    S3Uploads: {
        "uploading count": ({ count }) =>
            `Subiendo ${count} elemento${count === 1 ? "" : "s"}...`,
        "upload count": ({ count }) => `${count} subida${count === 1 ? "" : "s"}`,
        "expand uploads": "Expandir subidas",
        "collapse uploads": "Contraer subidas",
        "close uploads": "Cerrar subidas",
        "uploading status": "Subiendo...",
        completed: "Completado",
        error: "Error",
        "uploaded size of total size": ({ uploadedSize, totalSize }) =>
            `${uploadedSize} de ${totalSize}`,
        of: "de",
        "open uploaded directory": "Abrir directorio subido",
        "cancel upload": "Cancelar subida",
        "retry upload": "Reintentar subida"
    },
    CustomNoRowsOverlay: {
        "no rows": "Sin filas"
    },
    DataTextEditor: {
        "not a valid format": ({ format }) => `No es un formato válido: ${format}`,
        format: "Formato",
        "all defaults": "Todos los valores predeterminados",
        schema: "Esquema"
    },
    JsonSchemaDialog: {
        "json schema": "Esquema JSON",
        ok: "Ok"
    },
    GitRepositoryFormField: {
        "connect a forge to use your repositories":
            "Conecta un proveedor Git para usar tus repositorios:",
        "connect another forge": "Conectar también:",
        "fix in account": "Corregir en Mi cuenta",
        "mode forges": "Mis repositorios",
        "mode url": "URL de Git",
        "repository placeholder": "Repositorios o URL Git",
        "repository url": "URL del repositorio",
        "url anonymous":
            "No está en un proveedor Git conectado: se clona sin autenticación, el repositorio debe ser público.",
        "url with credentials":
            "Quite el usuario y el token de la url: se guardarían con la configuración de lanzamiento. Conecte el proveedor Git en su lugar.",
        "more repositories": "Mostrar más repositorios",
        branch: "Rama",
        "no branch found": "No se encontró ninguna rama, se usará la escrita",
        "no branch suggestion":
            "Sin sugerencias para este repositorio, escriba la rama o déjela vacía para la rama por defecto.",
        "recent repositories": "Repositorios activos recientemente, seleccione uno",
        "matching repositories": "Repositorios coincidentes, seleccione uno",
        "no repository found": "No se encontró ningún repositorio",
        "search failed":
            "No se pudieron listar los repositorios, verifique la conexión en Mi cuenta > Git.",
        "forge not connected":
            "Este repositorio está en un proveedor Git al que no está conectado: el servicio no tendrá credenciales para él.",
        "no forge connected": "Ningún proveedor Git conectado.",
        "connect a forge": "Conectar uno en Mi cuenta",
        optional: "Opcional",
        "repositories unavailable": "Repositorios no disponibles",
        "repositories unavailable hint":
            "Vuelva a conectarse o cambie de perfil Git para cargar sus repositorios.",
        "git profile": "Perfil Git",
        search: "Buscar",
        "connected as": ({ username }) => `Conectado como @${username}`,
        "sign in": "Iniciar sesión",
        reconnect: "Reconectar",
        "try again": "Reintentar",
        "open account": "Abrir Mi cuenta",
        manage: "Gestionar",
        "connect your account title": "Conecte su cuenta Git",
        "connect your account": "Inicie sesión para explorar y elegir sus repositorios.",
        "connect your account with a token":
            "Añada un token de acceso personal en Mi cuenta para explorar sus repositorios.",
        "reconnect title": ({ forgeName }) => `Reconectar con ${forgeName}`,
        "session ended": ({ forgeName }) =>
            `Su sesión de ${forgeName} ha terminado. Vuelva a conectarse para acceder a sus repositorios.`,
        "authentication failed": "Error de autenticación",
        "clear repository": "Borrar el repositorio",
        "select a branch": "Seleccionar una rama"
    },
    SelectFormField: {
        "empty string": "(Cadena vacía)"
    },
    CreateOrRenameBookmarkDialog: {
        "dialog title": "Nombre del marcador",
        "add dialog title": "Añadir esta ubicación a los marcadores",
        "rename dialog title": "Renombrar marcador",
        "dialog subtitle":
            "Guarda esta ubicación S3 para acceder a ella más rápido más tarde.",
        "bookmarkName textField label": "Nombre",
        "bookmarkName textField empty error":
            "El nombre del marcador no puede estar vacío",
        "copy s3 uri aria label": "Copiar URI S3",
        cancel: "Cancelar",
        ok: "Ok",
        "add to bookmarks": "Añadir a marcadores",
        "rename bookmark": "Renombrar marcador"
    },
    DirectoryCreationDialog: {
        "dialog title": "Crear una carpeta",
        "dialog subtitle": "Crear un prefijo similar a una carpeta en esta ubicación",
        "dialog body":
            "S3 no almacena las carpetas como objetos reales. Esta acción solo abre un nuevo segmento de prefijo desde la ubicación actual, para que puedas subir objetos allí. La carpeta aparecerá cuando exista al menos un objeto con ese prefijo; las carpetas vacías no existen en S3.",
        "folderName textField label": "Nombre de la carpeta",
        "folderName textField empty error":
            "El nombre de la carpeta no puede estar vacío",
        "folderName textField duplicate error": "El nombre de la carpeta ya existe",
        cancel: "Cancelar",
        "create folder": "Crear carpeta"
    },
    MakePrefixPublicDialog: {
        "dialog title": "Hacer público el prefijo",
        "make public dialog title": "¿Hacer público este prefijo?",
        "make private dialog title": "¿Hacer privado este prefijo?",
        "make public dialog body main":
            "Todos los archivos de este prefijo serán accesibles para cualquier persona con un enlace, incluido el contenido actual y futuro.",
        "make public dialog body alternative":
            "Para compartir archivos específicos o limitar el acceso en el tiempo, crea un enlace de uso compartido en su lugar.",
        "make private dialog body main":
            "Todos los archivos de este prefijo son accesibles para cualquier persona con un enlace, incluido el contenido actual y futuro. Al hacer privado este prefijo se elimina el acceso público.",
        "make private dialog body alternative":
            "Para compartir archivos específicos o limitar el acceso en el tiempo, crea un enlace de uso compartido en su lugar.",
        "dialog body": ({ s3Uri, s3UriClassName }) => (
            <>
                Estás a punto de hacer público{" "}
                <span className={s3UriClassName}>{s3Uri}</span>. Cualquiera podrá listar y
                descargar todos los objetos actuales y futuros de este prefijo.
                <br />
                <br />
                Los enlaces de descarga que compartas para objetos de este prefijo nunca
                expirarán.
            </>
        ),
        cancel: "Cancelar",
        "make public": "Hacer público",
        "make private": "Hacer privado"
    },
    S3ExplorerMainView: {
        duplicate: undefined,
        "move to": undefined,
        rename: undefined,
        "more actions": "Más acciones",
        "request files": "Solicitar archivos",
        "create prefix dialog title": "Crear prefijo",
        "create prefix dialog subtitle":
            "Crea un nuevo prefijo dentro de la ubicación S3 actual.",
        "prefix name field label": "Nombre del prefijo",
        "prefix name empty error": "El nombre del prefijo no puede estar vacío.",
        cancel: "Cancelar",
        "create prefix": "Crear prefijo",
        "delete selection dialog title": "Eliminar selección",
        "delete selection dialog subtitle":
            "Esta acción elimina permanentemente los elementos seleccionados.",
        "delete selection dialog body": ({ count }) =>
            `Estás a punto de eliminar ${count} elemento${count > 1 ? "s" : ""} seleccionado${count > 1 ? "s" : ""}. Eliminar un prefijo también elimina todo su contenido.`,
        delete: "Eliminar",
        share: "Compartir",
        download: "Descargar",
        "copy s3 uri": "Copiar URI S3",
        copied: "Copiado",
        "copy s3 uri tooltip": ({ s3UriStr }) => `Copiar "${s3UriStr}"`,
        "add to bookmarks": "Añadir a marcadores",
        "delete from bookmarks": "Eliminar de marcadores",
        "make public": "Hacer público",
        "make private": "Hacer privado",
        folder: "Carpeta",
        object: "Objeto",
        "folder is public": "La carpeta es pública",
        "folder is private": "La carpeta es privada",
        today: "Hoy",
        yesterday: "Ayer",
        "access denied": "Acceso denegado",
        "bucket not found": "Bucket no encontrado",
        "CORS error": "Error de CORS",
        error: "Error",
        "access denied description": "No tienes permiso para listar esta ubicación S3.",
        "bucket not found description":
            "El bucket solicitado no existe o no es accesible con el perfil actual.",
        "CORS error description": ({ bucket, origin }) =>
            `No se puede acceder al bucket «${bucket}» desde ${origin}. Es posible que la política CORS del bucket no permita solicitudes desde este sitio web. Actualiza la configuración CORS de S3 para permitir este origen e inténtalo de nuevo.`,
        "select item": ({ itemName }) => `Seleccionar ${itemName}`,
        "select all items": "Seleccionar todos los elementos",
        public: "Público",
        deleting: "Eliminando...",
        uploading: "Subiendo",
        "drag and drop to import files": "Arrastra y suelta para importar archivos",
        "go back": "Volver",
        "no objects found": "No se encontraron objetos",
        "no objects found description": ({ s3UriStr }) =>
            `No hay objetos cuya clave empiece por "${s3UriStr}".`,
        "this prefix is empty": "Este prefijo está vacío",
        "empty prefix description":
            "Sube archivos o crea una carpeta para empezar a llenar esta ubicación.",
        "empty prefix upload description": "Elige cómo quieres añadir archivos aquí.",
        "upload files": "Subir archivos",
        "upload files from device description":
            "Selecciona archivos de tu ordenador para subirlos aquí.",
        "create upload link": "Crear enlace de subida",
        "create upload link description":
            "Genera un enlace para compartir que permita a otra persona subir archivos aquí.",
        "drop files here hint":
            "Suelta archivos en cualquier lugar de esta zona para subirlos.",
        "new folder": "Nueva carpeta",
        name: "Nombre",
        "last modified": "Última modificación",
        size: "Tamaño"
    },
    S3ShareObjectDialog: {
        "generating public URL": "Generando URL pública...",
        "copy public URL aria label": "Copiar URL pública",
        "signed URL with limited validity period":
            "URL firmada con periodo de validez limitado",
        "signed link validity aria label": "Duración de validez del enlace firmado",
        "generating signed URL": "Generando URL firmada...",
        "copy signed URL aria label": "Copiar URL firmada",
        "public sharing note":
            "Cualquier persona con la URL puede acceder a este objeto. El enlace nunca expira porque el objeto está dentro de un prefijo público.",
        "signed URL expiration note":
            "Para compartir una URL que no expire, haz público uno de los prefijos superiores de este objeto.",
        "validity duration one hour": "1 hora",
        "validity duration one day": "1 día",
        "validity duration one week": "1 semana",
        "selected duration": "la duración seleccionada"
    },
    S3FileRequestCreationDialog: {
        description:
            "Comparte este enlace con cualquier persona, incluso con alguien sin cuenta en esta instancia de Onyxia, para que pueda subir archivos desde su ordenador directamente a esta carpeta.",
        "overwrite warning":
            "Los archivos subidos mediante este enlace se guardan directamente en esta carpeta. Si un archivo subido tiene el mismo nombre y la misma ruta que un archivo existente, se reemplazará el archivo existente.",
        "create empty folder instead": "Crear una carpeta vacía en su lugar",
        "link settings": "Configuración del enlace",
        "link expires after": "El enlace caduca después de",
        "link validity aria label": "Duración de validez del enlace de subida",
        "maximum size per file": "Tamaño máximo por archivo",
        "maximum file size aria label": "Tamaño máximo por archivo subido",
        "upload link": "Enlace de subida",
        "generating upload link": "Generando enlace de subida...",
        "copy upload link aria label": "Copiar enlace de subida",
        "generation failed": "No se ha podido generar el enlace de subida.",
        retry: "Reintentar",
        "security note":
            "Cualquier persona que tenga este enlace puede subir archivos a esta carpeta hasta que caduque. El enlace no permite ver ni descargar los archivos existentes. Sin embargo, un archivo subido reemplazará a uno existente si tiene el mismo nombre y la misma ruta.",
        "validity duration one hour": "1 hora",
        "validity duration one day": "1 día",
        "validity duration one week": "1 semana",
        "no limit": "Sin límite"
    },
    S3SharePrefixDialog: {
        "copy folder URL aria label": "Copiar URL de la carpeta",
        "public sharing note":
            "Cualquier persona que tenga este enlace puede abrir esta carpeta, incluso sin una cuenta. El enlace está disponible porque esta carpeta o uno de sus descendientes se ha hecho público."
    },
    S3ProfileDialog: {
        "edit sub profile title": "Editar subperfil",
        "create sub profile title": "Crear un subperfil",
        "detail title": "Detalle del perfil S3",
        "create title": "Nuevo perfil S3 personalizado",
        "edit title": "Editar perfil S3 personalizado",
        "close aria label": "Cerrar diálogo de perfil S3"
    },
    S3ProfileDetails: {
        "read everything": "Leer todo lo que el perfil padre puede leer",
        "custom policy": "Política JSON personalizada",
        "sub profile": "Subperfil",
        "sub profile title": "Subperfil restringido",
        "sub profile subtitle":
            "Cree un perfil con el mismo rol pero con acceso limitado a algunas ubicaciones, por ejemplo para dar credenciales restringidas a un servicio o a un agente de IA.",
        "create sub profile": "Crear un subperfil",
        "permissions title": "Permisos",
        "permissions subtitle": ({ parentProfileName }) =>
            `Restringido a estas ubicaciones, derivado del perfil "${parentProfileName}".`,
        read: "Lectura",
        "read-write": "Lectura y escritura",
        "read only": "Solo lectura",
        custom: "Personalizado",
        edit: "Editar",
        delete: "Eliminar",
        "connection details title": "Detalles de conexión",
        "connection details subtitle":
            "Usa estos valores al configurar clientes S3 fuera del explorador.",
        "endpoint url label": "URL del endpoint",
        "default region label": "Región predeterminada",
        "access credentials title": "Credenciales de acceso",
        "access credentials anonymous subtitle":
            "Este perfil no expone credenciales. Usa acceso S3 anónimo cuando el bucket de destino lo permita.",
        "access credentials subtitle":
            "Copia el valor requerido por el cliente que estás configurando.",
        "access key id label": "ID de clave de acceso",
        "secret access key label": "Clave de acceso secreta",
        "session token label": "Token de sesión",
        "environment variable": "Variable de entorno",
        "no expiration": "No se anuncia tiempo de expiración para estas credenciales.",
        expires: ({ expirationTime }) => `Expira el ${expirationTime}.`,
        renewing: "Renovando...",
        "renew tokens": "Renovar tokens",
        "init script title":
            "Para acceder a tu almacenamiento fuera de los servicios Datalab",
        "init script subtitle":
            "Descarga o copia el script de inicialización en el lenguaje de programación que prefieras.",
        "technology aria label": "Tecnología",
        download: "Descargar",
        "select s3 profile aria label": "Seleccionar perfil S3",
        "s3 profiles aria label": "Perfiles S3",
        "new s3 profile": "Nuevo perfil S3",
        "copy aria label": ({ what }) => `Copiar ${what}`,
        copied: "Copiado",
        copy: "Copiar"
    },
    S3SubProfileForm: {
        "is required": "Este campo es obligatorio.",
        "profile name already used": "Este nombre de perfil ya está en uso.",
        "no permission": "Conceda acceso a al menos una ubicación.",
        "invalid json": "JSON no válido.",
        "missing statement": 'La política debe contener un array "Statement" no vacío.',
        "policy too long": "La política supera el tamaño máximo aceptado por STS.",
        "invalid location": "Formato esperado: s3://bucket/ruta/",
        "location already added": "Esta ubicación ya está en la lista.",
        read: "Lectura",
        "read-write": "Lectura y escritura",
        "profile title": "Perfil",
        "profile subtitle": ({ parentProfileName }) =>
            `Versión restringida del perfil "${parentProfileName}". Nunca puede tener más permisos que su perfil padre.`,
        "profile name label": "Nombre del perfil",
        "profile name locked":
            "El nombre no se puede cambiar, identifica los marcadores de este perfil.",
        "permissions title": "Permisos",
        "permissions subtitle": "Todo lo que no figura aquí está denegado.",
        "reset to simple mode": "Volver al modo simple (descarta sus cambios)",
        "read everything title": "Leer todo lo que el perfil padre puede leer",
        "parent access denied": ({ parentProfileName }) =>
            `"${parentProfileName}" no tiene acceso a esta ubicación, este permiso no tendrá efecto.`,
        "access aria label": ({ location }) => `Acceso a ${location}`,
        "remove location aria label": ({ location }) => `Quitar ${location}`,
        "new location placeholder": "s3://bucket/ruta/ o elija un marcador",
        browse: "Explorar…",
        "policy editor description":
            "Política de sesión de AWS IAM. Se cruza con los permisos del perfil padre: solo puede restringirlos.",
        "policy editor generated notice":
            "Generada desde el modo simple, edítela para pasar a una política personalizada.",
        "valid policy": "Política válida",
        "policy length": ({ length, maxLength }) => `${length} / ${maxLength} caracteres`,
        "edit warning": ({ profileName }) =>
            `Los servicios ya lanzados con "${profileName}" conservan sus permisos anteriores hasta que caduquen sus credenciales.`,
        back: "Volver",
        "save anyway": "Guardar de todos modos",
        cancel: "Cancelar",
        "create sub profile": "Crear subperfil",
        "save changes": "Guardar cambios",
        "picker title": "Elegir una carpeta",
        "picker subtitle": ({ parentProfileName }) =>
            `Navegando con los permisos de "${parentProfileName}".`,
        "picker root": "Marcadores",
        "picker no sub folder": "Sin subcarpetas.",
        "picker error": "No se puede listar esta carpeta.",
        "picker select": "Elegir esta carpeta",
        "policy json label": "Política de sesión (JSON)",
        "add location": ({ location }) => `Añadir ${location}`,
        "simple mode": "Simple",
        "advanced mode": "JSON (avanzado)",
        "custom policy notice":
            "Este subperfil usa una política JSON personalizada que no se puede mostrar como lista de ubicaciones."
    },
    S3ProfileForm: {
        "must be an url": "Introduce una URL válida.",
        "is required": "Este campo es obligatorio.",
        "not a valid access key id": "Introduce un ID de clave de acceso válido.",
        "profile name already used": "Este nombre de perfil ya está en uso.",
        "connection details title": "Detalles de conexión",
        "connection details subtitle":
            "Define el nombre del perfil y el endpoint S3 usados por el explorador.",
        "profile name label": "Nombre del perfil",
        "s3 service url label": "URL del servicio S3",
        "s3 service url helper": "Ejemplo: https://minio.lab.example.net",
        "default region label": "Región predeterminada",
        "default region helper": "Ejemplo: eu-west-1, si no estás seguro, déjalo vacío",
        "url style title": "Estilo de URL",
        "url style subtitle":
            "Especifica cómo tu servidor S3 formatea la URL para descargar archivos.",
        "path style": "Estilo de ruta",
        "virtual hosted style": "Estilo virtual-hosted",
        example: "Ejemplo",
        "account credentials title": "Credenciales de cuenta",
        "account credentials subtitle":
            "Elige si este perfil usa acceso anónimo o credenciales explícitas.",
        "anonymous access": "Acceso anónimo",
        "access key id label": "ID de clave de acceso",
        "access key id helper": "Ejemplo: ASIAIOSFODNN7EXAMPLE",
        "secret access key label": "Clave de acceso secreta",
        "secret access key helper": "Ejemplo: wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY",
        "session token label": "Token de sesión",
        "session token helper":
            "Opcional. Déjalo vacío si tus credenciales no incluyen un token de sesión.",
        cancel: "Cancelar",
        "save configuration": "Guardar configuración",
        "create profile": "Crear perfil"
    },
    MySecrets: {
        "page title - my secrets": "Mis Secretos",
        "what this page is used for - my secrets":
            "Aquí se pueden definir variables que serán accesibles en tus servicios en forma de variables de entorno.",
        "learn more - my files": "Para saber más sobre la gestión de archivos,",
        "help content": ({ accountTabLink, docHref }) => (
            <>
                Lee{" "}
                <MuiLink href={docHref} target="_blank">
                    nuestra documentación
                </MuiLink>
                . &nbsp;
                <MuiLink {...accountTabLink}>
                    Configura tu Vault CLI local
                </MuiLink>.
            </>
        )
    },
    SecretsExplorerItem: {
        description: "descripción"
    },
    SecretsExplorerButtonBar: {
        secret: "secreto",
        rename: "renombrar",
        delete: "eliminar",
        "create secret": "Crear secreto",
        "copy path": "Usar en un servicio",
        "create new empty directory": "Crear directorio",
        refresh: "refrescar",
        "create what": ({ what }) => `Crear ${what}`,
        new: "Nuevo"
    },
    SecretsExplorerItems: {
        "empty directory": "Este directorio está vacío"
    },
    SecretsExplorer: {
        file: "archivo",
        secret: "secreto",
        create: "crear",
        cancel: "cancelar",
        delete: "eliminar",
        "do not display again": "No mostrar de nuevo",

        "untitled what": ({ what }) => `sin_título_${what}`,
        directory: "carpeta",
        "deletion dialog title": ({ deleteWhat }) => `¿Eliminar un ${deleteWhat} ?`,
        "deletion dialog body": ({
            deleteWhat
        }) => `Estás a punto de eliminar ${deleteWhat}.
            Esta acción no se puede revertir.`,
        "already a directory with this name": "Ya existe una carpeta con este nombre",
        "can't be empty": "No puede estar vacío",
        "new directory": "Nueva carpeta"
    },
    MySecretsEditor: {
        "do not display again": "No mostrar de nuevo",
        "add an entry": "Agregar una nueva variable",
        "environnement variable default name": "NUEVA_VAR",
        "table of secret": "tabla de secreto",

        "key column name": "Nombre de la variable",
        "value column name": "Valor",
        "unavailable key": "Ya utilizado",
        "invalid key empty string": "Nombre requerido",
        "invalid key _ not valid": "No puede ser solo _",
        "invalid key start with digit": "No puede empezar con un dígito",
        "invalid key invalid character": "Carácter inválido",
        "use this secret": `Usar en servicios`,
        "use secret dialog title": "Usar en un servicio",
        "use secret dialog subtitle": "Se ha copiado la ruta del secreto",
        "use secret dialog body": `
                Cuando inicies un servicio (RStudio, Jupyter, etc.) ve a la
                pestaña de secretos y pega la ruta del secreto proporcionada para este
                propósito.
                Los valores se inyectarán como variables de entorno.
            `,
        "use secret dialog ok": "Entendido"
    },
    MySecretsEditorRow: {
        "key input desc": "Nombre de la variable de entorno",
        "value input desc": "Valor de la variable de entorno"
    },
    Header: {
        login: "Iniciar sesión",
        logout: "Cerrar sesión",
        region: "Región"
    },
    ProjectSelect: {
        project: "Proyecto"
    },
    LeftBar: {
        reduce: "Reducir",
        home: "Inicio",
        account: "Mi cuenta",
        catalog: "Catálogo de servicios",
        myServices: "Mis servicios",
        mySecrets: "Mis secretos",
        "divider: services features": "Funciones de los servicios",
        "divider: external services features": "Funciones de los servicios externos",
        "divider: onyxia instance specific features":
            "Funciones específicas de la instancia de Onyxia",
        dataExplorer: "Explorador de datos",
        dataCollection: "Explorador de colecciones",
        s3Explorer: "Almacenamiento de datos",
        sqlOlapShell: "SQL Olap Shell"
    },
    AutoLogoutCountdown: {
        "are you still there": "¿Sigues ahí?",
        "you'll soon be automatically logged out":
            "Serás desconectado automáticamente pronto."
    },
    Page404: {
        "not found": "Página no encontrada"
    },
    PortraitModeUnsupported: {
        instructions:
            "Para usar esta aplicación en tu teléfono, por favor activa el sensor de rotación y gira tu teléfono."
    },
    MaybeAcknowledgeConfigVolatilityDialog: {
        "dialog title": "Ten en cuenta que las configuraciones son volátiles",
        "dialog body": `Esta instancia de Onyxia no implementa ningún mecanismo de persistencia para almacenar configuraciones. 
            Todas las configuraciones se almacenan en el almacenamiento local del navegador. Esto significa que si borras el almacenamiento local 
            del navegador o cambias de navegador, perderás todas tus configuraciones.`,
        "do not show next time": "No mostrar este mensaje de nuevo",
        cancel: "Cancelar",
        "I understand": "Entiendo"
    },
    Home: {
        "title authenticated": ({ userFirstname }) => `¡Bienvenido ${userFirstname}!`,
        title: "Bienvenido al datalab de Onyxia",
        "new user": "¿Eres nuevo en el datalab?",
        login: "Iniciar sesión",
        subtitle:
            "¡Trabaja con Python o R, disfruta de toda la potencia de cálculo que necesitas!",
        cardTitle1: "Un entorno ergonómico y servicios bajo demanda",
        cardTitle2: "Una comunidad activa y entusiasta a tu servicio",
        cardTitle3: "Almacenamiento de datos rápido, flexible y en línea",
        cardText1:
            "Analiza datos, realiza cálculos distribuidos y aprovecha un amplio catálogo de servicios. Reserva la potencia de cálculo que necesites.",
        cardText2:
            "Utiliza y comparte los recursos disponibles para ti: tutoriales, formación y canales de intercambio.",
        cardText3:
            "Para acceder fácilmente a tus datos y a los que se ponen a tu disposición desde tus programas: implementación de la API de S3",
        cardButton1: "Consultar el catálogo",
        cardButton2: "Unirse a la comunidad",
        cardButton3: "Consultar los datos"
    },
    Catalog: {
        header: "Catálogo de servicios",
        "no result found": ({ forWhat }) =>
            `No se encontraron resultados para ${forWhat}`,
        "search results": "Resultado de la búsqueda",
        search: "Buscar",
        "title all catalog": "Todos"
    },
    CatalogChartCard: {
        launch: "Iniciar",
        "learn more": "Saber más"
    },
    CatalogNoSearchMatches: {
        "no service found": "No se encontraron servicios",
        "no result found": ({ forWhat }) =>
            `No se encontraron resultados para ${forWhat}`,
        "check spelling":
            "Por favor, verifica la ortografía o intenta ampliar tu búsqueda.",
        "go back": "Volver a los servicios principales"
    },
    Launcher: {
        sources: ({
            helmChartName,
            helmChartRepositoryName,
            labeledHelmChartSourceUrls
        }) => (
            <>
                El chart de Helm{" "}
                {
                    <MaybeLink href={labeledHelmChartSourceUrls.helmChartSourceUrl}>
                        {helmChartName}
                    </MaybeLink>
                }{" "}
                pertenece al repositorio de charts de Helm{" "}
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
                        Está basado en la imagen de Docker{" "}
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
        "download as script": "Descargar como script",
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
            >{`Hemos diseñado la barra de comandos para empoderarte y que tengas el control sobre tus implementaciones de Kubernetes. 
    Aquí tienes lo que necesitas saber:
    
    #### ¿Qué son esos Comandos Helm?  
    
    Estos comandos son exactamente los comandos Helm que la API de Onyxia ejecutará en tu nombre en tu espacio de nombres de Kubernetes.  
    Esto te permite saber qué está sucediendo detrás de escena cuando interactúas con la interfaz de usuario.  
    
    #### Actualizaciones en tiempo real  
    
    A medida que interactúas con la interfaz de usuario, los comandos Helm se actualizarán automáticamente para reflejar lo que estás haciendo.  
    
    #### ¿Por qué debería importarme?  
    
    - **Transparencia:** Creemos que tienes derecho a saber qué acciones se están realizando en tu entorno.  
    - **Aprendizaje:** Comprender estos comandos puede proporcionar una visión de Kubernetes y Helm, profundizando tus conocimientos.  
    - **Ejecución manual:** Puedes copiar y pegar esos comandos en un terminal con acceso de escritura a Kubernetes, lo que te permite lanzar el servicio manualmente.  
    
    #### ¿Cómo puedo ejecutar esos comandos manualmente?  
    
    ${k8CredentialsHref === undefined ? "" : "Hay dos formas de ejecutar estos comandos:  "}  
    
    ${
        k8CredentialsHref === undefined
            ? ""
            : `
    - **Terminal local:** Ve a [\`Mi cuenta -> Kubernetes\`](${k8CredentialsHref}).  
      Aquí encontrarás las credenciales que te permiten ejecutar comandos en tu espacio de nombres de Kubernetes desde tu terminal local.  
    `
    }
    
    - Si esta instancia de Onyxia cuenta con servicios VSCode o Jupyter, puedes abrir un terminal dentro de estos servicios y ejecutar comandos allí.  
      Para comandos constructivos o destructivos necesitarás lanzar tu servicio con el rol de Kubernetes \`admin\` o \`edit\`.  
    
    Al ejecutar el comando manualmente, aún podrás ver el servicio en la página [\`Mis servicios\`](${myServicesHref}) como si se hubiera lanzado a través de la interfaz de usuario.  
    
    Puedes desactivar la barra de comandos en la [\`Mi cuenta -> Preferencias de interfaz\`](${interfacePreferenceHref}).
    
    ¡Siéntete libre de explorar y tomar el control de tus implementaciones de Kubernetes!
            `}</Markdown>
        ),
        form: "Formulario",
        editor: "Editor de texto"
    },
    AcknowledgeSharingOfConfigConfirmDialog: {
        "acknowledge sharing of config confirm dialog title":
            "Ten en cuenta que las configuraciones se comparten",
        "acknowledge sharing of config confirm dialog subtitle": ({ groupProjectName }) =>
            `Si guardas esta configuración, todos los miembros del proyecto ${groupProjectName} podrán lanzarla.`,
        "acknowledge sharing of config confirm dialog body": `Aunque Onyxia no haya inyectado automáticamente ninguna información personal, ten en cuenta no compartir ninguna información sensible en la configuración compartida y restaurable.`,
        cancel: "Cancelar",
        "i understand, proceed": "Entiendo, proceder"
    },
    AutoLaunchDisabledDialog: {
        "auto launch disabled dialog title":
            "Función de inicio automático desactivada en esta instancia de Onyxia",
        "auto launch disabled dialog body": (
            <>
                <b>ADVERTENCIA</b>: Alguien podría intentar engañarte para que lances un
                servicio que podría comprometer la integridad de tu espacio de nombres.
                <br />
                Por favor, revisa cuidadosamente la configuración del servicio antes de
                lanzarlo.
                <br />
                Si tienes alguna duda, por favor contacta a tu administrador.
            </>
        ),
        ok: "Ok"
    },
    FormFieldWrapper: {
        "reset to default": "Restablecer a los valores predeterminados"
    },
    ConfigurationTopLevelGroup: {
        global: "global",
        miscellaneous: "Varios",
        "Configuration that applies to all charts":
            "Configuración que se aplica a todos los gráficos",
        "Top level configuration values": "Valores de configuración de nivel superior"
    },
    YamlCodeBlockFormField: {
        "not an array": "Se espera un arreglo",
        "not an object": "Se espera un objeto",
        "not valid yaml": "YAML/JSON no válido"
    },
    TextFormField: {
        "not matching pattern": ({ pattern }) => `No coincide con el patrón ${pattern}`,
        "toggle password visibility": "Alternar la visibilidad de la contraseña",
        loading: "Cargando..."
    },
    FormFieldGroupComponent: {
        add: "Añadir"
    },
    AutoInjectSwitch: {
        tooltip: ({ isAutoInjected }) => (
            <>
                Si está activado, esta configuración se inyectará automáticamente en tus
                servicios. Aun así, puedes añadirla manualmente al iniciar un servicio,
                incluso si esta opción permanece desactivada.
                <br />
                <br />
                Estado actual:{" "}
                <strong>{isAutoInjected ? "activado" : "desactivado"}</strong>
            </>
        )
    },
    NumberFormField: {
        "below minimum": ({ minimum }) => `Debe ser mayor o igual a ${minimum}`,
        "not a number": "No es un número",
        "not an integer": "No es un número entero"
    },
    NoLongerBookmarkedDialog: {
        "no longer bookmarked dialog title": "Tus cambios no se guardarán",
        "no longer bookmarked dialog body":
            "Haz clic en el icono de marcador nuevamente para actualizar tu configuración guardada",
        ok: "Ok"
    },
    GitCredentialsErrorDialog: {
        title: "No se pudieron obtener las credenciales Git del servicio",
        "popup blocked": ({ forgeName }) =>
            `Tu navegador bloqueó la ventana de autorización de ${forgeName}. Permite las ventanas emergentes para este sitio y vuelve a lanzar el servicio.`,
        "authorization cancelled": ({ forgeName }) =>
            `Se canceló la autorización de ${forgeName}. Vuelve a lanzar el servicio para intentarlo de nuevo.`,
        "authorization denied": ({ forgeName }) =>
            `${forgeName} rechazó la autorización.`,
        "sign in required": ({ forgeName }) =>
            `Tu sesión de ${forgeName} ha caducado. Vuelve a iniciar sesión en Mi cuenta → Git y lanza el servicio de nuevo.`,
        "request failed": ({ forgeName }) =>
            `La solicitud a ${forgeName} falló, no se lanzó nada.`,
        ok: "Ok"
    },
    MyService: {
        "page title": ({ helmReleaseFriendlyName }) =>
            `Monitoreo de ${helmReleaseFriendlyName}`
    },
    PodLogsTab: {
        "not necessarily first logs":
            "Estos no son necesariamente los primeros registros, los registros más antiguos podrían haber sido eliminados",
        "new logs are displayed in realtime":
            "Los nuevos registros se muestran en tiempo real",
        follow: "Seguir"
    },
    MyServiceButtonBar: {
        back: "Volver",
        "external monitoring": "Monitoreo externo",
        "helm values": "Valores de Helm",
        reduce: "Reducir",
        modify: "Modificar"
    },
    LauncherMainCard: {
        "friendly name": "Nombre amigable",
        launch: "Lanzar",
        upgrade: "Actualizar",
        "problem with": "Problema con:",
        cancel: "Cancelar",
        "copy auto launch url": "Copiar URL de lanzamiento automático",
        "copy auto launch url helper": ({ chartName }) =>
            `Copia la URL que permitirá a cualquier usuario de esta instancia de Onyxia lanzar un ${chartName} en esta configuración en su espacio de nombres`,
        "share the service": "Compartir el servicio",
        "share the service - explain":
            "Haz que el servicio sea accesible para los miembros del grupo",
        "restore all default": "Restaurar todas las configuraciones predeterminadas",
        "bookmark button": ({ isBookmarked }) =>
            `${isBookmarked ? "Eliminar" : "Guardar"} configuración`,
        "bookmark button tooltip": ({ myServicesSavedConfigsExtendedLink }) => (
            <>
                Las configuraciones guardadas se pueden lanzar rápidamente desde la
                página&nbsp;
                <MuiLink {...myServicesSavedConfigsExtendedLink} target="_blank">
                    Mis Servicios
                </MuiLink>
            </>
        ),
        "version select label": "Versión",
        "version select helper text": ({
            helmCharName,
            helmRepositoryName,
            labeledHelmChartSourceUrls
        }) => (
            <>
                Versión del&nbsp;
                {
                    <MaybeLink href={labeledHelmChartSourceUrls.helmChartSourceUrl}>
                        {helmCharName}
                    </MaybeLink>
                }{" "}
                chart de Helm perteneciente al{" "}
                {
                    <>
                        <MaybeLink
                            href={labeledHelmChartSourceUrls.helmChartRepositorySourceUrl}
                        >
                            {helmRepositoryName}
                        </MaybeLink>{" "}
                        repositorio de charts de Helm.
                    </>
                }
            </>
        ),
        "save changes": "Guardar cambios",
        "copied to clipboard": "¡Copiado al portapapeles!",
        "s3 configuration": "Configuración de S3",
        "s3 configuration - explain": ({ projectS3ConfigLink }) => (
            <>
                Configuración de S3 para usar en este servicio.{" "}
                <MuiLink {...projectS3ConfigLink}>Configuración de S3</MuiLink>.
            </>
        )
    },
    Footer: {
        "terms of service": "Términos de servicio",
        "change language": "Cambiar idioma",
        "dark mode switch": "Activar modo oscuro"
    },
    MyServices: {
        text1: "Mis Servicios",
        text2: "Acceda a sus servicios en ejecución",
        text3: "Los servicios deben cerrarse tan pronto como deje de usarlos activamente.",
        "running services": "Servicios en ejecución"
    },
    ClusterEventsDialog: {
        title: "Eventos",
        subtitle: (
            <>
                Eventos del espacio de nombres de Kubernetes, es un flujo de eventos en
                tiempo real de <code>kubectl get events</code>
            </>
        ),
        close: "Cerrar"
    },
    MyServicesConfirmDeleteDialog: {
        "confirm delete title": "¿Estás seguro?",
        "confirm delete subtitle":
            "Asegúrate de que tus servicios estén listos para ser eliminados",
        "confirm delete body shared services":
            "Ten en cuenta que algunos de tus servicios se comparten con otros miembros del proyecto.",
        "confirm delete body":
            "No olvides subir tu código a GitHub o GitLab antes de terminar tus servicios.",
        cancel: "Cancelar",
        confirm: "Sí, eliminar"
    },
    MyServicesButtonBar: {
        refresh: "Actualizar",
        launch: "Nuevo servicio",
        trash: "Eliminar todo",
        "trash my own": "Eliminar todos mis servicios",
        events: "Eventos"
    },
    MyServicesCard: {
        service: "Servicio",
        "running since": "Iniciado: ",
        open: "Abrir",
        readme: "leerme",
        "reminder to delete services": "Recuerda eliminar tus servicios.",
        status: "Estado",
        "container starting": "Iniciando contenedor",
        failed: "Fallido",
        "suspend service tooltip": "Suspender el servicio y liberar recursos",
        "modify service tooltip": "Modificar el servicio",
        "resume service tooltip": "Reanudar el servicio",
        suspended: "Suspendido",
        suspending: "Suspendiendo",
        "share tooltip - belong to someone else": ({
            projectName,
            ownerUsername,
            focusColor
        }) => (
            <>
                Este servicio se comparte entre los miembros del proyecto{" "}
                <span style={{ color: focusColor }}>{projectName}</span>
                por <span style={{ color: focusColor }}>{ownerUsername}</span>.
            </>
        ),
        "share tooltip - belong to you, shared": ({ projectName, focusColor }) => (
            <>
                Este servicio se comparte entre los miembros del proyecto{" "}
                <span style={{ color: focusColor }}>{projectName}</span>. Haga clic para
                dejar de compartir.
            </>
        ),
        "share tooltip - belong to you, not shared": ({ projectName, focusColor }) => (
            <>
                Solo usted puede acceder a este servicio. Haga clic para compartirlo con
                los miembros del proyecto{" "}
                <span style={{ color: focusColor }}>{projectName}</span>.
            </>
        )
    },
    MyServicesRestorableConfigOptions: {
        edit: "Editar",
        "copy link": "Copiar enlace URL",
        "remove bookmark": "Eliminar",
        "move down": "Mover hacia abajo",
        "move up": "Mover hacia arriba",
        "move to top": "Mover al principio",
        "move to bottom": "Mover al final"
    },
    MyServicesRestorableConfig: {
        edit: "Editar",
        launch: "Lanzar"
    },
    MyServicesRestorableConfigs: {
        saved: "Guardado",
        expand: "Expandir"
    },
    ReadmeDialog: {
        ok: "ok",
        return: "Volver"
    },
    CopyOpenButton: {
        "first copy the password": "Haz clic para copiar la contraseña...",
        "open the service": "Abrir el servicio 🚀"
    },
    MyServicesCards: {
        "running services": "Servicios en ejecución"
    },
    NoRunningService: {
        "launch one": "Haz clic aquí para lanzar uno",
        "no services running": "No tienes ningún servicio en ejecución"
    },
    CircularUsage: {
        max: "Máx.",
        used: "Usado",
        "quota card title": ({ what, isLimit }) => {
            const whatTranslated = (() => {
                switch (what) {
                    case "memory":
                        return "RAM";
                    case "cpu":
                        return "CPU";
                    case "storage":
                        return "Almacenamiento";
                    case "count/pod":
                        return "Pods de Kubernetes";
                    case "nvidia.com/gpu":
                        return "GPUs Nvidia";
                    default:
                        return capitalize(what);
                }
            })();

            return `${whatTranslated} - ${isLimit ? "Límite" : "Solicitado"}`;
        }
    },
    Quotas: {
        "show more": "Ver más",
        "resource usage quotas": "Cuotas de uso de recursos",
        "current resource usage is reasonable": "El uso actual de recursos es razonable."
    },
    DataExplorer: {
        "page header title": "Explorador de datos",
        "page header help title":
            "¡Previsualiza tus archivos Parquet y CSV directamente desde tu navegador!",
        "page header help content": ({ demoParquetFileLink }) => (
            <>
                Simplemente pasa la URL de un archivo de datos con <code>https://</code> o{" "}
                <code>s3://</code> para previsualizarlo.
                <br />
                El archivo no se descarga completamente; su contenido se transmite
                mientras navegas por las páginas.
                <br />
                Puedes compartir un enlace permanente al archivo o incluso a una fila
                específica del archivo copiando la URL de la barra de direcciones.
                <br />
                ¿No estás seguro por dónde empezar? ¡Prueba este{" "}
                <MuiLink {...demoParquetFileLink}>
                    archivo de demostración
                </MuiLink>!
            </>
        ),
        column: "columna",
        density: "densidad",
        "download file": "Descargar archivo",
        "resize table": "Redimensionar",
        "unsupported file type": ({ supportedFileTypes }) =>
            `Formato de datos no compatible. Los tipos compatibles son: ${supportedFileTypes.join(", ")}.`,
        "no s3 client":
            "No hay cliente S3 configurado. Ve a la configuración para habilitar uno en el explorador.",
        "unsupported protocol":
            "URL no compatible. Los protocolos admitidos son https:// y s3://.",
        "https fetch error": "No se pudo obtener el archivo HTTPS.",
        "query error": "Error de consulta en DuckDB."
    },
    UrlInput: {
        load: "Cargar",
        reset: "Vaciar",
        "data source": "Fuente de datos"
    },
    CommandBar: {
        ok: "Aceptar"
    },
    formattedDate: {
        past1: ({ divisorKey }) => {
            switch (divisorKey) {
                case "now":
                    return "justo ahora";
                case "second":
                    return "hace un segundo";
                case "minute":
                    return "hace un minuto";
                case "hour":
                    return "hace una hora";
                case "day":
                    return "ayer";
                case "week":
                    return "la semana pasada";
                case "month":
                    return "el mes pasado";
                case "year":
                    return "el año pasado";
            }
        },
        pastN: ({ divisorKey }) => {
            switch (divisorKey) {
                case "now":
                    return "justo ahora";
                case "second":
                    return "hace # segundos";
                case "minute":
                    return "hace # minutos";
                case "hour":
                    return "hace # horas";
                case "day":
                    return "hace # días";
                case "week":
                    return "hace # semanas";
                case "month":
                    return "hace # meses";
                case "year":
                    return "hace # años";
            }
        },
        future1: ({ divisorKey }) => {
            switch (divisorKey) {
                case "now":
                    return "justo ahora";
                case "second":
                    return "en un segundo";
                case "minute":
                    return "en un minuto";
                case "hour":
                    return "en una hora";
                case "day":
                    return "en un día";
                case "week":
                    return "en una semana";
                case "month":
                    return "en un mes";
                case "year":
                    return "en un año";
            }
        },
        futureN: ({ divisorKey }) => {
            switch (divisorKey) {
                case "now":
                    return "justo ahora";
                case "second":
                    return "en # segundos";
                case "minute":
                    return "en # minutos";
                case "hour":
                    return "en # horas";
                case "day":
                    return "en # días";
                case "week":
                    return "en # semanas";
                case "month":
                    return "en # meses";
                case "year":
                    return "en # años";
            }
        },
        singular: ({ divisorKey }) => {
            switch (divisorKey) {
                case "second":
                    return "1 segundo";
                case "minute":
                    return "1 minuto";
                case "hour":
                    return "1 hora";
                case "day":
                    return "1 día";
                case "week":
                    return "1 semana";
                case "month":
                    return "1 mes";
                case "year":
                    return "1 año";
            }
        },
        plural: ({ divisorKey }) => {
            switch (divisorKey) {
                case "second":
                    return "# segundos";
                case "minute":
                    return "# minutos";
                case "hour":
                    return "# horas";
                case "day":
                    return "# días";
                case "week":
                    return "# semanas";
                case "month":
                    return "# meses";
                case "year":
                    return "# años";
            }
        }
    },
    CopyToClipboardIconButton: {
        "copied to clipboard": "¡Copiado!",
        "copy to clipboard": "Copiar al portapapeles"
    },
    CustomDataGrid: {
        "empty directory": "Este directorio está vacío",
        "label rows count": ({ count }) => {
            const plural = count > 1 ? "s" : "";
            return `${count} elemento${plural} seleccionado${plural}`;
        },
        "label rows per page": "Elementos por página"
    },
    CustomDataGridToolbarDensitySelector: {
        toolbarDensity: "Densidad",
        toolbarDensityStandard: "Estándar",
        toolbarDensityComfortable: "Cómodo",
        toolbarDensityCompact: "Compacto"
    },
    CustomDataGridToolbarColumnsButton: {
        toolbarColumnsLabel: "Columnas"
    },
    DatasetCard: {
        publishedOn: "Publicado el",
        datasetPage: "Página del conjunto de datos",
        license: "Licencia:",
        format: "Formato",
        size: "Tamaño",
        distributions: "Distribuciones",
        visualize: "Visualizar",
        unknown: "Desconocido"
    },
    DataCollection: {
        "page header help title":
            "Introduce simplemente la URL https:// de tu esquema DCAT JSON-LD",
        "page header title": "Catálogo de datos",
        "page header help content": ({ demoCatalogLink }) => (
            <>
                Introduce simplemente la URL <code>https://</code> de un catálogo de datos
                para previsualizarlo.
                <br />
                ¿No sabes por dónde empezar? ¡Prueba este{" "}
                <MuiLink {...demoCatalogLink}>catálogo de demostración</MuiLink>!
            </>
        ),
        "https fetch error": "No se pudo obtener el recurso HTTPS.",
        "invalid json response": "La respuesta no es un JSON válido.",
        "json-ld compact error": "No se pudo compactar la respuesta JSON-LD.",
        "json-ld frame error": "No se pudo crear el frame de la respuesta JSON-LD.",
        "datasets parsing error":
            "No se pudieron analizar los conjuntos de datos del catálogo."
    },
    S3UriBar: {
        organize: "Organizar",
        download: "Descargar",
        delete: "Eliminar",
        duplicate: undefined,
        "move to": undefined,
        rename: undefined,
        explore: "Explorar..",
        "copy s3 uri": "Copiar URI S3",
        copied: "Copiado",
        "copied uri": ({ s3Uri }) => `URI copiado: ${s3Uri}`,
        "add to bookmarks": "Añadir a marcadores",
        "delete from bookmarks": "Eliminar de marcadores",
        "pinned storage location": "Ubicación de almacenamiento fijada",
        share: "Compartir",
        "request files": "Solicitar archivos",
        "make public": "Hacer público",
        "make private": "Hacer privado",
        "edit s3 uri": "Editar URI S3",
        prefix: "Prefijo",
        "admin bookmark": "Marcador de administración",
        bookmark: "Marcador",
        object: "Objeto",
        public: "Público",
        "go to s3 uri": ({ s3Uri, isPublic }) =>
            `${isPublic ? "Público. " : ""}Ir a ${s3Uri}`,
        "s3 uri": "S3 URI",
        "edit from s3 root": "Editar desde la raíz S3",
        "edit object key": "Editar clave del objeto",
        "object key": "Clave del objeto",
        "upload files": "Subir archivos",
        "create new folder": "Crear nueva carpeta",
        "directory actions": ({ s3Uri, isPublic }) =>
            `${isPublic ? "Público. " : ""}Acciones de la carpeta ${s3Uri}`,
        listing: "Listando..."
    }
};
