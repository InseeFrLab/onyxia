import {
    createUsecaseActions,
    createObjectThatThrowsIfAccessed
} from "clean-architecture";
import { id } from "tsafe/id";
import { same } from "evt/tools/inDepth/same";
import type { S3Uri } from "core/tools/S3Uri";
import type { LocalizedString } from "core/ports/OnyxiaApi";

export type Access = "read" | "read-write";

export type ParentAccess = "checking" | "accessible" | "not accessible";

export type State = {
    mode: "create" | "edit";
    parentProfileName: string;
    profileName: string;
    grants: State.Grant[];
    canReadEverything: boolean;
    customPolicyJson: string | undefined;
    newGrantInput: string;
    /** Bookmarks of the parent profile */
    suggestions: State.Suggestion[];
};

export namespace State {
    export type Suggestion = {
        s3Uri: S3Uri;
        displayName: LocalizedString | undefined;
    };

    export type Grant = Suggestion & {
        access: Access;
        parentAccess: ParentAccess;
    };
}

export const name = "s3SubProfileEditorUiController";

export const { reducer, actions } = createUsecaseActions({
    name,
    initialState: createObjectThatThrowsIfAccessed<State>(),
    reducers: {
        loaded: (_state, { payload }: { payload: State }) => id<State>(payload),
        profileNameChanged: (
            state,
            { payload }: { payload: { profileName: string } }
        ) => {
            state.profileName = payload.profileName;
        },
        newGrantInputChanged: (state, { payload }: { payload: { value: string } }) => {
            state.newGrantInput = payload.value;
        },
        grantAdded: (state, { payload }: { payload: { grant: State.Grant } }) => {
            state.grants.push(payload.grant);
            state.newGrantInput = "";
        },
        grantRemoved: (state, { payload }: { payload: { grantIndex: number } }) => {
            state.grants.splice(payload.grantIndex, 1);
        },
        grantAccessChanged: (
            state,
            { payload }: { payload: { grantIndex: number; access: Access } }
        ) => {
            const grant = state.grants[payload.grantIndex];

            if (grant === undefined) {
                return;
            }

            grant.access = payload.access;
        },
        parentAccessChecked: (
            state,
            { payload }: { payload: { s3Uri: S3Uri; parentAccess: ParentAccess } }
        ) => {
            const grant = state.grants.find(grant => same(grant.s3Uri, payload.s3Uri));

            if (grant === undefined) {
                return;
            }

            grant.parentAccess = payload.parentAccess;
        },
        canReadEverythingChanged: (
            state,
            { payload }: { payload: { canReadEverything: boolean } }
        ) => {
            state.canReadEverything = payload.canReadEverything;
        },
        customPolicyJsonChanged: (
            state,
            { payload }: { payload: { customPolicyJson: string | undefined } }
        ) => {
            state.customPolicyJson = payload.customPolicyJson;
        }
    }
});
