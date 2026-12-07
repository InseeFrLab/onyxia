import {
    createUsecaseActions,
    createObjectThatThrowsIfAccessed
} from "clean-architecture";
import { id } from "tsafe/id";
import type { S3Uri } from "core/tools/S3Uri";
import type { LocalizedString } from "core/ports/OnyxiaApi";

export type Access = "none" | "read" | "read-write";

export type State = {
    parentProfileName: string;
    profileName: string;
    candidates: State.Candidate[];
};

export namespace State {
    export type Candidate = {
        s3Uri: S3Uri;
        displayName: LocalizedString | undefined;
        access: Access;
    };
}

export const name = "s3SubProfileCreationUiController";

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
        accessChanged: (
            state,
            { payload }: { payload: { candidateIndex: number; access: Access } }
        ) => {
            const { candidateIndex, access } = payload;

            const candidate = state.candidates[candidateIndex];

            if (candidate === undefined) {
                return;
            }

            candidate.access = access;
        }
    }
});
