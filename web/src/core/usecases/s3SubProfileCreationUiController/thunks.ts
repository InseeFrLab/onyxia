import type { Thunks } from "core/bootstrap";
import { actions, type Access, type State } from "./state";
import { privateSelectors } from "./selectors";
import { assert } from "tsafe/assert";
import * as s3ProfilesManagement from "core/usecases/s3ProfilesManagement";
import { same } from "evt/tools/inDepth/same";

export const thunks = {
    load:
        () =>
        (...args) => {
            const [dispatch, getState] = args;

            const s3Profile_parent =
                s3ProfilesManagement.selectors.ambientS3Profile(getState());

            assert(s3Profile_parent !== undefined);
            assert(s3Profile_parent.origin === "onyxia instance config (setup by admin)");
            assert(s3Profile_parent.paramsOfCreateS3Client.isStsEnabled);

            const candidates: State.Candidate[] = [];

            for (const bookmark of s3Profile_parent.bookmarks) {
                if (candidates.some(candidate => same(candidate.s3Uri, bookmark.s3Uri))) {
                    continue;
                }

                candidates.push({
                    s3Uri: bookmark.s3Uri,
                    displayName: bookmark.displayName,
                    access: "none"
                });
            }

            dispatch(
                actions.loaded({
                    parentProfileName: s3Profile_parent.profileName,
                    profileName: "",
                    candidates
                })
            );
        },
    changeProfileName:
        (params: { profileName: string }) =>
        (...args) => {
            const { profileName } = params;
            const [dispatch] = args;
            dispatch(actions.profileNameChanged({ profileName }));
        },
    changeAccess:
        (params: { locationIndex: number; access: Access }) =>
        (...args) => {
            const { locationIndex, access } = params;
            const [dispatch] = args;
            dispatch(actions.accessChanged({ candidateIndex: locationIndex, access }));
        },
    submit:
        () =>
        async (...args) => {
            const [dispatch, getState] = args;

            const s3SubProfile_vault =
                privateSelectors.submittableS3SubProfile_vault(getState());

            assert(s3SubProfile_vault !== undefined);

            await dispatch(
                s3ProfilesManagement.protectedThunks.createS3SubProfile({
                    s3SubProfile_vault: {
                        ...s3SubProfile_vault,
                        creationTime: Date.now()
                    }
                })
            );

            dispatch(
                s3ProfilesManagement.protectedThunks.changeAmbientProfile({
                    profileName: s3SubProfile_vault.profileName
                })
            );
        }
} satisfies Thunks;
