import type { CreateEvt } from "core/bootstrap";
import { Evt } from "evt";
import * as s3ProfilesManagement from "core/usecases/s3ProfilesManagement";
import { name } from "./state";
import { privateSelectors } from "./selectors";
import { thunks, privateThunks } from "./thunks";

export const createEvt = (({ evtAction, dispatch, getState }) => {
    const evt = Evt.create<void>();

    evtAction.attach(action => {
        if (action.usecaseName === name) {
            switch (action.actionName) {
                case "closed":
                    evt.post();
                    return;
                case "directoryChanged":
                    void dispatch(privateThunks.listDirectory());
                    return;
            }
        }

        const state = privateSelectors.state(getState());
        if (
            state.stateDescription === "open" &&
            s3ProfilesManagement.selectors.ambientS3Profile(getState())?.profileName !==
                state.profileName
        ) {
            dispatch(thunks.close());
        }
    });

    return evt;
}) satisfies CreateEvt;
