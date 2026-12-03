import { beforeEach, describe, expect, it, vi } from "vitest";
import { createCore, createUsecaseActions } from "clean-architecture";
import { Deferred } from "evt/tools/Deferred";
import { assert } from "tsafe/assert";
import type { State as RootState } from "core/bootstrap";
import type { S3Client } from "core/ports/S3Client";
import { parseS3Uri, type S3Uri } from "core/tools/S3Uri";
import * as s3MoveDialogUiController from "./index";
import { selectors } from "./selectors";
import { thunks } from "./thunks";

const mocks = vi.hoisted(() => ({ getS3Client: vi.fn(), moveOrCopy: vi.fn() }));
let profile:
    | {
          profileName: string;
          bookmarks: { displayName: string; s3Uri: S3Uri; isReadonly: boolean }[];
      }
    | undefined;

vi.mock("core/usecases/s3ProfilesManagement", () => ({
    selectors: {
        ambientS3Profile: (root: { s3ProfilesManagement: typeof profile }) =>
            root.s3ProfilesManagement
    },
    protectedThunks: {
        getS3Client:
            ({ profileName }: { profileName: string }) =>
            () =>
                mocks.getS3Client(profileName)
    }
}));
vi.mock("core/usecases/s3ExplorerUiController", () => ({
    protectedThunks: { moveOrCopy: (params: unknown) => () => mocks.moveOrCopy(params) }
}));

const uri = (value: string) => parseS3Uri({ value, delimiter: "/" });
function directory(value: string): S3Uri.TerminatedByDelimiter {
    const result = uri(value);
    assert(result.isDelimiterTerminated);
    return result;
}
function success(prefixes: string[] = []): S3Client.ListObjectsReturn.Success {
    return { isSuccess: true, prefixes: prefixes.map(directory), objects: [] };
}

beforeEach(() => {
    vi.clearAllMocks();
    profile = {
        profileName: "default",
        bookmarks: [
            {
                displayName: "Personal Bucket",
                s3Uri: uri("s3://bucket/"),
                isReadonly: true
            },
            {
                displayName: "Archive",
                s3Uri: uri("s3://bucket/archive/"),
                isReadonly: false
            },
            {
                displayName: "A file",
                s3Uri: uri("s3://bucket/file.csv"),
                isReadonly: false
            },
            { displayName: "Other bucket", s3Uri: uri("s3://other/"), isReadonly: true }
        ]
    };
});

function setup(s3Uris = [uri("s3://bucket/incoming/file.csv")]) {
    const listObjects = vi.fn<S3Client["listObjects"]>().mockResolvedValue(success());
    mocks.getS3Client.mockReset().mockResolvedValue({ listObjects });
    assert(profile !== undefined);
    const profiles = createUsecaseActions({
        name: "s3ProfilesManagement",
        initialState: profile,
        reducers: {
            profileChanged: (
                _state,
                { payload }: { payload: NonNullable<typeof profile> }
            ) => payload
        }
    });
    const store = createCore({
        context: {},
        usecases: {
            s3MoveDialogUiController,
            s3ProfilesManagement: {
                ...profiles,
                thunks: {},
                selectors: {}
            }
        }
    });
    const dispatch = store.dispatch as unknown as Parameters<
        ReturnType<typeof thunks.load>
    >[0];
    const closed = vi.fn();
    store.core.evts.evtS3MoveDialogUiController.attach(closed);
    const mainView = () => selectors.mainView(store.getState() as unknown as RootState);
    const view = () => {
        const result = mainView();
        assert(result !== undefined);
        return result;
    };
    const navigate = async (target: string) => {
        dispatch(thunks.navigate({ directory: target }));
        await vi.waitFor(() => expect(view().isLoading).toBe(false));
    };
    dispatch(thunks.load({ s3Uris }));
    const changeProfile = (nextProfile: NonNullable<typeof profile>) =>
        store.dispatch(profiles.actions.profileChanged(nextProfile));
    return {
        store,
        dispatch,
        view,
        mainView,
        listObjects,
        closed,
        navigate,
        changeProfile
    };
}

describe("S3 move dialog", () => {
    it("loads all directory bookmarks without listing a directory", () => {
        const s = setup();
        expect(s.view()).toMatchObject({
            directory: undefined,
            itemCount: 1,
            canConfirm: false,
            isLoading: false,
            isForbiddenDestination: false
        });
        expect(s.view().bookmarkGroups).toEqual([
            {
                type: "bookmarks",
                items: [
                    {
                        displayName: "Archive",
                        uri: "s3://bucket/archive/",
                        isReadonly: false
                    }
                ]
            },
            {
                type: "storage locations",
                items: [
                    {
                        displayName: "Personal Bucket",
                        uri: "s3://bucket/",
                        isReadonly: true
                    },
                    {
                        displayName: "Other bucket",
                        uri: "s3://other/",
                        isReadonly: true
                    }
                ]
            }
        ]);
        expect(s.listObjects).not.toHaveBeenCalled();
        s.dispatch(thunks.confirm());
        expect(mocks.moveOrCopy).not.toHaveBeenCalled();
    });

    it("shows all directory bookmarks for a selection from one bucket", async () => {
        const sources = [uri("s3://bucket/file"), uri("s3://bucket/another-file")];
        const s = setup(sources);
        expect(
            s.view().bookmarkGroups.flatMap(group => group.items.map(item => item.uri))
        ).toEqual(["s3://bucket/archive/", "s3://bucket/", "s3://other/"]);
        await s.navigate("s3://other/archive/");
        expect(s.view().canConfirm).toBe(true);
        s.dispatch(thunks.confirm());
        expect(mocks.moveOrCopy).toHaveBeenCalledWith({
            s3Uris: sources,
            destinationS3Uri: directory("s3://other/archive/"),
            doDeleteSource: false
        });
    });

    it("publishes loading and then sorted folders, breadcrumbs, and confirmation state", async () => {
        const s = setup();
        const response = new Deferred<S3Client.ListObjectsReturn>();
        s.listObjects.mockReturnValueOnce(response.pr);
        s.dispatch(thunks.navigate({ directory: "s3://bucket/archive/" }));
        expect(s.view()).toMatchObject({
            directory: "s3://bucket/archive/",
            isLoading: true,
            canConfirm: false
        });
        await vi.waitFor(() =>
            expect(s.listObjects).toHaveBeenCalledWith({
                s3Uri: directory("s3://bucket/archive/")
            })
        );
        expect(mocks.getS3Client).toHaveBeenCalledWith("default");
        response.resolve(success(["s3://bucket/archive/z/", "s3://bucket/archive/a/"]));
        await vi.waitFor(() => expect(s.view().isLoading).toBe(false));
        expect(s.view()).toMatchObject({
            directories: [
                { name: "a", uri: "s3://bucket/archive/a/" },
                { name: "z", uri: "s3://bucket/archive/z/" }
            ],
            breadcrumbs: [
                { label: "bucket", uri: "s3://bucket/" },
                { label: "archive", uri: "s3://bucket/archive/" }
            ],
            parentDirectory: "s3://bucket/",
            canConfirm: true
        });
    });

    it.each(["known", "exception"])(
        "reports a %s listing error and retries through state",
        async failure => {
            const s = setup();
            if (failure === "known")
                s.listObjects.mockResolvedValueOnce({
                    isSuccess: false,
                    isKnownError: true,
                    errorCase: "access denied"
                });
            else s.listObjects.mockRejectedValueOnce(new Error("access denied"));
            await s.navigate("s3://bucket/archive/");
            expect(s.view().listingError).toContain("access denied");
            expect(s.view().canConfirm).toBe(false);
            s.dispatch(thunks.confirm());
            expect(mocks.moveOrCopy).not.toHaveBeenCalled();
            s.dispatch(thunks.retryListing());
            expect(s.view()).toMatchObject({ isLoading: true, listingError: undefined });
            await vi.waitFor(() => expect(s.view().canConfirm).toBe(true));
        }
    );

    it("reports credential failures reactively", async () => {
        const s = setup();
        mocks.getS3Client.mockRejectedValueOnce(new Error("credentials expired"));
        await s.navigate("s3://bucket/archive/");
        expect(s.view().listingError).toBe("credentials expired");
        expect(s.listObjects).not.toHaveBeenCalled();
    });

    it("ignores a stale response after navigating to a different directory", async () => {
        const s = setup();
        const old = new Deferred<S3Client.ListObjectsReturn>();
        const current = new Deferred<S3Client.ListObjectsReturn>();
        s.listObjects.mockReturnValueOnce(old.pr).mockReturnValueOnce(current.pr);
        s.dispatch(thunks.navigate({ directory: "s3://bucket/old/" }));
        await vi.waitFor(() => expect(s.listObjects).toHaveBeenCalledTimes(1));
        s.dispatch(thunks.navigate({ directory: "s3://bucket/current/" }));
        await vi.waitFor(() => expect(s.listObjects).toHaveBeenCalledTimes(2));
        current.resolve(success(["s3://bucket/current/keep/"]));
        await vi.waitFor(() => expect(s.view().isLoading).toBe(false));
        old.resolve(success(["s3://bucket/old/stale/"]));
        await Promise.resolve();
        expect(s.view()).toMatchObject({
            directory: "s3://bucket/current/",
            directories: [{ name: "keep" }],
            listingError: undefined
        });
    });

    it("returns to bookmarks and ignores a pending directory error", async () => {
        const s = setup();
        const response = new Deferred<S3Client.ListObjectsReturn>();
        s.listObjects.mockReturnValueOnce(response.pr);
        s.dispatch(thunks.navigate({ directory: "s3://bucket/archive/" }));
        await vi.waitFor(() => expect(s.listObjects).toHaveBeenCalledTimes(1));
        s.dispatch(thunks.navigate({ directory: undefined }));
        response.resolve({
            isSuccess: false,
            isKnownError: true,
            errorCase: "access denied"
        });
        await Promise.resolve();
        expect(s.view()).toMatchObject({
            directory: undefined,
            isLoading: false,
            listingError: undefined,
            canConfirm: false
        });
    });

    it.each([true, false])(
        "invalidates pending requests when loading a new dialog (close first: %s)",
        async closeFirst => {
            const s = setup();
            const response = new Deferred<S3Client.ListObjectsReturn>();
            s.listObjects.mockReturnValueOnce(response.pr);
            s.dispatch(thunks.navigate({ directory: "s3://bucket/archive/" }));
            await vi.waitFor(() => expect(s.listObjects).toHaveBeenCalledTimes(1));
            if (closeFirst) {
                s.dispatch(thunks.close());
                expect(s.mainView()).toBeUndefined();
                await vi.waitFor(() => expect(s.closed).toHaveBeenCalledTimes(1));
            }
            s.dispatch(thunks.load({ s3Uris: [uri("s3://bucket/another-file")] }));
            response.resolve(success(["s3://bucket/archive/stale/"]));
            await Promise.resolve();
            expect(s.view()).toMatchObject({
                directory: undefined,
                directories: [],
                pathInput: undefined,
                newFolderName: undefined
            });
        }
    );

    it("does not start a listing if the dialog closes while acquiring the client", async () => {
        const s = setup();
        const client = new Deferred<{ listObjects: S3Client["listObjects"] }>();
        mocks.getS3Client.mockReturnValueOnce(client.pr);
        s.dispatch(thunks.navigate({ directory: "s3://bucket/archive/" }));
        s.dispatch(thunks.close());
        client.resolve({ listObjects: s.listObjects });
        await Promise.resolve();
        expect(s.listObjects).not.toHaveBeenCalled();
    });

    it("closes on a profile change and never confirms against the new profile", async () => {
        const s = setup();
        await s.navigate("s3://bucket/archive/");
        assert(profile !== undefined);
        profile = { ...profile, profileName: "other" };
        s.changeProfile(profile);
        s.dispatch(thunks.confirm());
        expect(mocks.moveOrCopy).not.toHaveBeenCalled();
        expect(s.mainView()).toBeUndefined();
        await vi.waitFor(() => expect(s.closed).toHaveBeenCalledTimes(1));
    });

    it.each(["s3://bucket/archive/", "s3://other/archive/"])(
        "confirms target %s once with the correct source-deletion flag and closes",
        async target => {
            const sources = [uri("s3://bucket/incoming/file.csv")];
            const s = setup(sources);
            await s.navigate(target);
            expect(s.view().doDeleteSource).toBe(target.startsWith("s3://bucket/"));
            s.dispatch(thunks.confirm());
            s.dispatch(thunks.confirm());
            expect(mocks.moveOrCopy).toHaveBeenCalledTimes(1);
            expect(mocks.moveOrCopy).toHaveBeenCalledWith({
                s3Uris: sources,
                destinationS3Uri: directory(target),
                doDeleteSource: target.startsWith("s3://bucket/")
            });
            await vi.waitFor(() => expect(s.closed).toHaveBeenCalledTimes(1));
            expect(s.mainView()).toBeUndefined();
        }
    );

    it.each(["s3://bucket/foo/", "s3://bucket/foo/child/", "s3://bucket/"])(
        "rejects self or recursive directory target %s",
        async target => {
            const s = setup([uri("s3://bucket/foo/")]);
            await s.navigate(target);
            expect(s.view()).toMatchObject({
                isForbiddenDestination: true,
                canConfirm: false
            });
            s.dispatch(thunks.confirm());
            expect(mocks.moveOrCopy).not.toHaveBeenCalled();
        }
    );

    it("rejects the current parent but allows the same key in another bucket", async () => {
        const s = setup();
        await s.navigate("s3://bucket/incoming/");
        expect(s.view()).toMatchObject({
            isForbiddenDestination: true,
            canConfirm: false
        });
        await s.navigate("s3://other/incoming/");
        expect(s.view()).toMatchObject({
            directory: "s3://other/incoming/",
            isForbiddenDestination: false,
            canConfirm: true
        });
        expect(s.listObjects).toHaveBeenCalledTimes(2);
        s.dispatch(thunks.navigate({ directory: "https://bucket/incoming/" }));
        s.dispatch(thunks.navigate({ directory: "s3://other/file.txt" }));
        expect(s.view().directory).toBe("s3://other/incoming/");
        expect(s.listObjects).toHaveBeenCalledTimes(2);
    });

    it("validates typed paths in the core and preserves literal S3 key segments", async () => {
        const s = setup();
        await s.navigate("s3://bucket/archive/");
        s.dispatch(thunks.startPathEditing());
        expect(s.view()).toMatchObject({
            pathInput: { value: "s3://bucket/archive/", isValid: true },
            canConfirm: false
        });
        for (const value of ["bad path", "s3://bad bucket/archive/"]) {
            s.dispatch(thunks.changePathInput({ value }));
            expect(s.view().pathInput?.isValid).toBe(false);
            s.dispatch(thunks.submitPathInput());
        }
        expect(s.listObjects).toHaveBeenCalledTimes(1);
        s.dispatch(thunks.changePathInput({ value: "s3://other/a//b%2F#?" }));
        s.dispatch(thunks.submitPathInput());
        await vi.waitFor(() => expect(s.view().isLoading).toBe(false));
        expect(s.view()).toMatchObject({
            directory: "s3://other/a//b%2F#?/",
            pathInput: undefined,
            canConfirm: true
        });
    });

    it("validates and retains draft prefixes while navigating, without creating S3 objects", async () => {
        const s = setup();
        s.listObjects.mockImplementation(async ({ s3Uri }) =>
            s3Uri.keySegments.length === 1
                ? success(["s3://bucket/archive/existing/"])
                : success()
        );
        await s.navigate("s3://bucket/archive/");
        s.dispatch(thunks.startDirectoryCreation());
        expect(s.view()).toMatchObject({
            newFolderName: { value: "", isValid: false, hasError: false },
            canConfirm: false
        });
        for (const [value, hasError] of [
            ["", false],
            ["   ", false],
            ["existing", true],
            ["bad/name", true]
        ] as const) {
            s.dispatch(thunks.changeNewFolderName({ value }));
            expect(s.view().newFolderName).toEqual({ value, isValid: false, hasError });
            s.dispatch(thunks.createDirectory());
            expect(s.view().directory).toBe("s3://bucket/archive/");
        }
        s.dispatch(thunks.changeNewFolderName({ value: " new-folder " }));
        expect(s.view().newFolderName).toMatchObject({ isValid: true, hasError: false });
        s.dispatch(thunks.createDirectory());
        await vi.waitFor(() => expect(s.view().isLoading).toBe(false));
        expect(s.view()).toMatchObject({
            directory: "s3://bucket/archive/new-folder/",
            newFolderName: undefined
        });
        await s.navigate("s3://bucket/archive/");
        expect(s.view().directories.map(folder => folder.name)).toEqual([
            "existing",
            "new-folder"
        ]);
        s.dispatch(thunks.startDirectoryCreation());
        s.dispatch(thunks.changeNewFolderName({ value: "new-folder" }));
        expect(s.view().newFolderName).toMatchObject({ isValid: false, hasError: true });
        s.dispatch(thunks.cancelDirectoryCreation());
        expect(s.view().newFolderName).toBeUndefined();
        expect(mocks.moveOrCopy).not.toHaveBeenCalled();
        s.dispatch(thunks.load({ s3Uris: [uri("s3://bucket/incoming/file.csv")] }));
        await s.navigate("s3://bucket/archive/");
        expect(s.view().directories.map(folder => folder.name)).toEqual(["existing"]);
    });
});
