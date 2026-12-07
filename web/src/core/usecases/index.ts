import * as aiProvidersManagements from "./aiProvidersManagements";
import * as aiAccountUiController from "./aiAccountUiController";
import * as aiProviderFormUiController from "./aiProviderFormUiController";
import * as gitForgesManagement from "./gitForgesManagement";
import * as gitAccountUiController from "./gitAccountUiController";
import * as gitRepositoryFieldUiController from "./gitRepositoryFieldUiController";
import * as autoLogoutCountdown from "./autoLogoutCountdown";
import * as catalog from "./catalog";
import * as clusterEventsMonitor from "./clusterEventsMonitor";
import * as deploymentRegionManagement from "./deploymentRegionManagement";
import * as secretExplorer from "./secretExplorer";
import * as launcher from "./launcher";
import * as podLogs from "./podLogs";
import * as restorableConfigManagement from "./restorableConfigManagement";
import * as serviceDetails from "./serviceDetails";
import * as serviceManagement from "./serviceManagement";
import * as userAuthentication from "./userAuthentication";
import * as userProfileForm from "./userProfileForm";
import * as userConfigs from "./userConfigs";
import * as secretsEditor from "./secretsEditor";
import * as s3ProfilesDetailsUiController from "./s3ProfilesDetailsUiController";
import * as k8sCodeSnippets from "./k8sCodeSnippets";
import * as vaultCredentials from "./vaultCredentials";
import * as sqlOlapShell from "./sqlOlapShell";
import * as dataExplorer from "./dataExplorer";
import * as projectManagement from "./projectManagement";
import * as viewQuotas from "./viewQuotas";
import * as dataCollection from "./dataCollection";
import * as s3ProfilesManagement from "./s3ProfilesManagement";
import * as s3ShareObjectUiController from "./s3ShareObjectUiController";
import * as s3ProfilesCreationUiController from "./s3ProfilesCreationUiController";
import * as s3SubProfileCreationUiController from "./s3SubProfileCreationUiController";
import * as s3ExplorerUiController from "./s3ExplorerUiController";
import * as s3FileRequestUiController from "./s3FileRequestUiController";
import * as s3FileRequestCreationUiController from "./s3FileRequestCreationUiController";
import * as s3MoveDialogUiController from "./s3MoveDialogUiController";

export const usecases = {
    aiProvidersManagements,
    aiAccountUiController,
    aiProviderFormUiController,
    gitForgesManagement,
    gitAccountUiController,
    gitRepositoryFieldUiController,
    autoLogoutCountdown,
    catalog,
    clusterEventsMonitor,
    deploymentRegionManagement,
    secretExplorer,
    launcher,
    podLogs,
    restorableConfigManagement,
    serviceDetails,
    serviceManagement,
    userAuthentication,
    userProfileForm,
    userConfigs,
    secretsEditor,
    s3ProfilesDetailsUiController,
    k8sCodeSnippets,
    vaultCredentials,
    sqlOlapShell,
    dataExplorer,
    projectManagement,
    viewQuotas,
    dataCollection,
    s3ProfilesManagement,
    s3ShareObjectUiController,
    s3ProfilesCreationUiController,
    s3SubProfileCreationUiController,
    s3ExplorerUiController,
    s3FileRequestUiController,
    s3FileRequestCreationUiController,
    s3MoveDialogUiController
};
