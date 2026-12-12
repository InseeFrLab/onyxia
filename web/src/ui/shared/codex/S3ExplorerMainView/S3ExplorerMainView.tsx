import {
    memo,
    useEffect,
    useId,
    useMemo,
    useRef,
    useState,
    type ChangeEvent,
    type DragEvent,
    type MouseEvent,
    type Dispatch,
    type MutableRefObject,
    type SetStateAction
} from "react";
import { useVirtualizer } from "@tanstack/react-virtual";
import { useCallbackFactory } from "powerhooks/useCallbackFactory";
import { useConstCallback } from "powerhooks/useConstCallback";
import bytes from "bytes";
import LinearProgress from "@mui/material/LinearProgress";
import Checkbox from "@mui/material/Checkbox";
import MuiTooltip from "@mui/material/Tooltip";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Divider from "@mui/material/Divider";
import StarIcon from "@mui/icons-material/Star";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import { alpha } from "@mui/material/styles";
import { assert, type Equals } from "tsafe/assert";
import { tss } from "tss";
import { Button } from "onyxia-ui/Button";
import { Dialog } from "onyxia-ui/Dialog";
import { Icon, type IconProps } from "onyxia-ui/Icon";
import { IconButton } from "onyxia-ui/IconButton";
import { Tooltip } from "onyxia-ui/Tooltip";
import { getIconUrlByName } from "lazy-icons";
import { type S3Uri, stringifyS3Uri } from "core/tools/S3Uri";
import { setS3ObjectsDragData } from "./s3ObjectsDragData";
import { getS3UrisToDrag } from "./getS3UrisToDrag";
import { S3SelectionActionBar } from "ui/shared/codex/S3SelectionActionBar";
import {
    S3DialogItemSummary,
    S3DialogTextInput,
    useS3DialogClasses
} from "ui/shared/codex/S3DialogPrimitives";
import { declareComponentKeys, useTranslation } from "ui/i18n";
import type { NonPostableEvt } from "evt";
import { useEvt } from "evt/hooks/useEvt";
import { evtS3Uri_preSelected } from "./preSelectedS3Uri";
import { copyToClipboard } from "ui/tools/copyToClipboard";
import { useFormattedRelativeDate } from "ui/shared/formattedDate";
import { getS3ObjectIconUrl } from "ui/shared/codex/getS3ObjectIconUrl";
import type { S3Client } from "core/ports/S3Client";
import {
    getFilesToUploadFromDataTransfer,
    getFilesToUploadFromFiles,
    getHasDraggedFiles,
    type FileToUpload
} from "ui/shared/codex/getFilesToUploadFromDataTransfer";

export type S3ExplorerMainViewProps = {
    className?: string;

    isListing: boolean;

    listedPrefix: { s3Uri: S3Uri } & (
        | {
              isErrored: true;
              error: S3Client.ListObjectsReturn.Error;
          }
        | {
              isErrored: false;
              items: S3ExplorerMainViewProps.Item[];
              isFullyQualifiedUri: boolean;
          }
    );

    profileNameForSharing: string | undefined;

    canRequestFilesIfEmpty: boolean;

    onNavigate: (params: { s3Uri: S3Uri }) => void;

    onNavigateBack: () => void;

    onPutObjects: (params: {
        files: {
            relativePathSegments: string[];
            fileBasename: string;
            blob: Blob;
        }[];
    }) => void;

    onCreateDirectory: (params: { prefixSegment: string }) => void;

    onDelete: (params: { s3Uris: S3Uri[] }) => void;
    onDuplicate?: (params: { s3Uris: S3Uri[] }) => void;
    onMove?: (params: { s3Uris: S3Uri[] }) => void;
    onRename?: (params: { s3Uri: S3Uri }) => void;

    onDownload: (params: { s3Uris: S3Uri[] }) => void;

    onShareObject: (params: { s3Uri: S3Uri.NonTerminatedByDelimiter }) => void;

    onSharePrefix: (params: {
        s3Uri: S3Uri.TerminatedByDelimiter;
        anonymousProfileName: string;
    }) => void;

    onRequestFiles: (params: { s3Uri: S3Uri.TerminatedByDelimiter }) => void;

    onBookmark: ((params: { s3Uri: S3Uri }) => void) | undefined;

    onDisplayCopyFeedback: (params: { s3Uri: S3Uri }) => void;

    bookmarkedS3Uris: S3Uri[];

    onChangePrefixPolicy: (params: {
        action: "make public" | "undo make public";
        s3Uri: S3Uri.TerminatedByDelimiter;
    }) => void;

    evtAction: NonPostableEvt<"CHOSE FILES TO UPLOAD">;

    isUploadDisabled: boolean;
};

export namespace S3ExplorerMainViewProps {
    export type Item = Item.PrefixSegment | Item.Object;

    export namespace Item {
        type Common = {
            uploadProgressPercent: number | undefined;
            isDeleting: boolean;
            displayName: string;
        };

        export type PrefixSegment = Common & {
            type: "prefix segment";
            s3Uri: S3Uri.TerminatedByDelimiter;
            publicAccessAction: "make public" | "make private" | undefined;
            shouldShowShareAction: boolean;
            shouldShowRequestFilesAction: boolean;
        };

        export type Object = Common & {
            type: "object";
            s3Uri: S3Uri.NonTerminatedByDelimiter;
            size: number;
            lastModified: number;
        };
    }
}

const S3_EXPLORER_ROW_ESTIMATED_HEIGHT = 58;
const S3_EXPLORER_ITEM_ICON_SIZE_FACTOR = 4 / 3;

export function S3ExplorerMainView(props: S3ExplorerMainViewProps) {
    const {
        className,
        isListing,
        listedPrefix,
        profileNameForSharing,
        canRequestFilesIfEmpty,
        onNavigate,
        onNavigateBack,
        onPutObjects,
        onCreateDirectory,
        onDelete,
        onDuplicate,
        onMove,
        onRename,
        onDownload,
        onShareObject,
        onSharePrefix,
        onRequestFiles,
        onBookmark,
        bookmarkedS3Uris,
        onChangePrefixPolicy,
        evtAction,
        isUploadDisabled,
        onDisplayCopyFeedback
    } = props;

    const [sortState, setSortState] = useState<SortState>({
        key: "name",
        direction: "asc"
    });
    const [selectedItemKeys, setSelectedItemKeys] = useState<string[]>([]);
    const [isCreateDirectoryDialogOpen, setIsCreateDirectoryDialogOpen] = useState(false);
    const [deleteDialogState, setDeleteDialogState] = useState<
        DeleteDialogState | undefined
    >(undefined);
    const [isDragActive, setIsDragActive] = useState(false);

    const lastSelectedItemKeyRef = useRef<string | undefined>(undefined);
    const pendingPreSelectedS3UriRef = useRef<S3Uri.NonTerminatedByDelimiter | undefined>(
        undefined
    );
    const dragDepthRef = useRef(0);
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const tableBodyRef = useRef<HTMLTableSectionElement | null>(null);

    const { classes, cx } = useStyles({ isDragActive });
    const { t } = useTranslation({ S3ExplorerMainView });

    const listedPrefixItems = listedPrefix.isErrored ? undefined : listedPrefix.items;
    const isListedPrefixFullyQualifiedUri =
        !listedPrefix.isErrored && listedPrefix.isFullyQualifiedUri;

    const isUploadToListedPrefixDisabled =
        isUploadDisabled ||
        listedPrefix.isErrored ||
        !listedPrefix.s3Uri.isDelimiterTerminated;

    const openFilePicker = useConstCallback(() => {
        if (isUploadToListedPrefixDisabled) {
            return;
        }

        const input = fileInputRef.current;

        if (input === null) {
            return;
        }

        input.value = "";

        if (typeof input.showPicker === "function") {
            input.showPicker();
            return;
        }

        input.click();
    });

    useEvt(
        ctx =>
            evtAction.pipe(ctx).attach(
                action => action === "CHOSE FILES TO UPLOAD",
                () => {
                    openFilePicker();
                }
            ),
        [evtAction, openFilePicker]
    );

    useEffect(() => {
        if (listedPrefixItems === undefined) {
            setSelectedItemKeys([]);
            lastSelectedItemKeyRef.current = undefined;
            return;
        }

        const availableItemKeys = new Set(
            listedPrefixItems
                .filter(item => !item.isDeleting)
                .map(item => getItemKey(item))
        );

        setSelectedItemKeys(previouslySelectedItemKeys =>
            previouslySelectedItemKeys.filter(itemKey => availableItemKeys.has(itemKey))
        );

        if (
            lastSelectedItemKeyRef.current !== undefined &&
            !availableItemKeys.has(lastSelectedItemKeyRef.current)
        ) {
            lastSelectedItemKeyRef.current = undefined;
        }
    }, [listedPrefixItems]);

    useEvt(
        ctx =>
            evtS3Uri_preSelected.attach(ctx, s3Uri => {
                if (s3Uri === undefined) {
                    return;
                }

                pendingPreSelectedS3UriRef.current = s3Uri;
                evtS3Uri_preSelected.state = undefined;

                tryApplyPendingPreSelection({
                    isListing,
                    listedPrefix,
                    pendingPreSelectedS3UriRef,
                    lastSelectedItemKeyRef,
                    setSelectedItemKeys
                });
            }),
        [isListing, listedPrefix]
    );

    useEffect(() => {
        tryApplyPendingPreSelection({
            isListing,
            listedPrefix,
            pendingPreSelectedS3UriRef,
            lastSelectedItemKeyRef,
            setSelectedItemKeys
        });
    }, [isListing, listedPrefix]);

    useEffect(() => {
        if (!isUploadToListedPrefixDisabled) {
            return;
        }

        dragDepthRef.current = 0;
        setIsDragActive(false);
    }, [isUploadToListedPrefixDisabled]);

    const items = useMemo(
        () =>
            listedPrefixItems === undefined
                ? []
                : getSortedItems({
                      items: listedPrefixItems,
                      sortState
                  }),
        [listedPrefixItems, sortState]
    );

    const itemByKey = useMemo(
        () => new Map(items.map(item => [getItemKey(item), item] as const)),
        [items]
    );
    const itemVirtualizer = useVirtualizer<HTMLTableSectionElement, HTMLTableRowElement>({
        count: items.length,
        getScrollElement: () => tableBodyRef.current,
        estimateSize: () => S3_EXPLORER_ROW_ESTIMATED_HEIGHT,
        getItemKey: index => getItemKey(items[index]),
        overscan: 12,
        useAnimationFrameWithResizeObserver: true
    });
    const virtualRows = itemVirtualizer.getVirtualItems();

    const fullyQualifiedObject = useMemo(() => {
        if (!isListedPrefixFullyQualifiedUri) {
            return undefined;
        }

        assert(items.length === 1);

        const [item] = items;

        assert(item.type === "object");

        return item;
    }, [isListedPrefixFullyQualifiedUri, items]);

    const isSelectionLocked = fullyQualifiedObject !== undefined;
    const lockedSelectedItemKey =
        fullyQualifiedObject === undefined ? undefined : getItemKey(fullyQualifiedObject);

    useEffect(() => {
        if (lockedSelectedItemKey === undefined) {
            return;
        }

        setSelectedItemKeys(previouslySelectedItemKeys =>
            previouslySelectedItemKeys.length === 1 &&
            previouslySelectedItemKeys[0] === lockedSelectedItemKey
                ? previouslySelectedItemKeys
                : [lockedSelectedItemKey]
        );
        lastSelectedItemKeyRef.current = lockedSelectedItemKey;
    }, [lockedSelectedItemKey]);

    const selectableItems = useMemo(
        () => items.filter(item => !item.isDeleting),
        [items]
    );
    const selectableItemKeys = useMemo(
        () => selectableItems.map(item => getItemKey(item)),
        [selectableItems]
    );
    const selectedItemKeySet = useMemo(
        () =>
            new Set(
                lockedSelectedItemKey === undefined
                    ? selectedItemKeys
                    : [lockedSelectedItemKey]
            ),
        [lockedSelectedItemKey, selectedItemKeys]
    );
    const bookmarkedItemKeySet = useMemo(
        () => new Set(bookmarkedS3Uris.map(stringifyS3Uri)),
        [bookmarkedS3Uris]
    );
    const selectedItems = useMemo(
        () => items.filter(item => selectedItemKeySet.has(getItemKey(item))),
        [items, selectedItemKeySet]
    );
    const showRowActions = selectedItems.length <= 1;

    const isAllSelected = useMemo(
        () =>
            isSelectionLocked ||
            (selectableItemKeys.length > 0 &&
                selectableItemKeys.every(itemKey => selectedItemKeySet.has(itemKey))),
        [isSelectionLocked, selectableItemKeys, selectedItemKeySet]
    );
    const isSelectionIndeterminate =
        !isSelectionLocked &&
        !isAllSelected &&
        selectedItems.length > 0 &&
        selectableItems.length > 0;

    const selectedItemForSingleItemAction =
        selectedItems.length === 1 ? selectedItems[0] : undefined;
    const selectedPrefixForSingleItemAction =
        selectedItemForSingleItemAction?.type === "prefix segment"
            ? selectedItemForSingleItemAction
            : undefined;
    const selectedPrefixPublicAccessAction =
        selectedPrefixForSingleItemAction !== undefined &&
        getIsItemActionAvailable(selectedPrefixForSingleItemAction)
            ? selectedPrefixForSingleItemAction.publicAccessAction
            : undefined;

    const setSelectionToSingleItem = useConstCallback((itemKey: string) => {
        setSelectedItemKeys([itemKey]);
        lastSelectedItemKeyRef.current = itemKey;
    });

    const toggleSelectionForItem = useConstCallback((itemKey: string) => {
        setSelectedItemKeys(previouslySelectedItemKeys => {
            const nextSelectedItemKeys = previouslySelectedItemKeys.includes(itemKey)
                ? previouslySelectedItemKeys.filter(
                      selectedItemKey => selectedItemKey !== itemKey
                  )
                : [...previouslySelectedItemKeys, itemKey];

            return nextSelectedItemKeys;
        });

        lastSelectedItemKeyRef.current = itemKey;
    });

    const selectItemRange = useConstCallback((itemKey: string) => {
        const anchorItemKey = lastSelectedItemKeyRef.current;

        if (anchorItemKey === undefined) {
            setSelectionToSingleItem(itemKey);
            return;
        }

        const anchorIndex = selectableItemKeys.indexOf(anchorItemKey);
        const targetIndex = selectableItemKeys.indexOf(itemKey);

        if (anchorIndex === -1 || targetIndex === -1) {
            setSelectionToSingleItem(itemKey);
            return;
        }

        const [startIndex, endIndex] =
            anchorIndex <= targetIndex
                ? [anchorIndex, targetIndex]
                : [targetIndex, anchorIndex];

        setSelectedItemKeys(selectableItemKeys.slice(startIndex, endIndex + 1));
    });

    const onRowClickFactory = useCallbackFactory(
        ([itemKey]: [string], [event]: [MouseEvent<HTMLTableRowElement>]) => {
            if (getIsEventFromInteractiveRowElement(event)) {
                return;
            }

            const item = itemByKey.get(itemKey);

            if (item === undefined || item.isDeleting || isSelectionLocked) {
                return;
            }

            if (event.shiftKey) {
                selectItemRange(itemKey);
                return;
            }

            if (event.metaKey || event.ctrlKey) {
                toggleSelectionForItem(itemKey);
                return;
            }

            setSelectionToSingleItem(itemKey);
        }
    );

    const handleSortToggle = useConstCallback((key: SortState["key"]) => {
        setSortState(previousSortState => {
            if (previousSortState.key === key) {
                return {
                    ...previousSortState,
                    direction: previousSortState.direction === "asc" ? "desc" : "asc"
                };
            }

            return {
                key,
                direction: key === "name" ? "asc" : "desc"
            };
        });
    });

    const handleUploadFiles = useConstCallback((files: readonly File[]) => {
        if (isUploadToListedPrefixDisabled) {
            return;
        }

        if (files.length === 0) {
            return;
        }

        onPutObjects({
            files: getObjectsToUploadFromFiles(files)
        });
    });

    const handleDrop = useConstCallback(async (event: DragEvent<HTMLDivElement>) => {
        if (!getHasDraggedFiles(event.dataTransfer)) {
            return;
        }

        event.preventDefault();
        dragDepthRef.current = 0;
        setIsDragActive(false);

        if (isUploadToListedPrefixDisabled) {
            return;
        }

        const items = Array.from(event.dataTransfer.items);
        const files = Array.from(event.dataTransfer.files);

        const filesToUpload = await getFilesToUploadFromDataTransfer({
            items,
            files
        });

        if (filesToUpload.length === 0) {
            return;
        }

        onPutObjects({
            files: filesToUpload.map(getObjectToUpload)
        });
    });

    const handleItemDragStart = useConstCallback(
        (params: {
            event: DragEvent<HTMLTableRowElement>;
            item: S3ExplorerMainViewProps.Item;
        }) => {
            const { event, item } = params;

            // A drag begun on the checkbox or a row action button is that
            // control's own gesture, not a drag of the row.
            if (getIsEventFromInteractiveRowElement(event)) {
                event.preventDefault();
                return;
            }

            const s3Uris = getS3UrisToDrag({
                draggedItem: item,
                selectedItems,
                getIsDraggable: getIsItemActionAvailable,
                getItemKey
            });

            if (s3Uris === undefined) {
                event.preventDefault();
                return;
            }

            setS3ObjectsDragData({ dataTransfer: event.dataTransfer, s3Uris });

            // Nothing here consumes the drag, so the only honest effect to
            // advertise is "copy": the objects stay where they are.
            event.dataTransfer.effectAllowed = "copy";
        }
    );

    const handleFileInputChange = useConstCallback(
        (event: ChangeEvent<HTMLInputElement>) => {
            const files = Array.from(event.target.files ?? []);

            handleUploadFiles(files);

            event.target.value = "";
        }
    );

    const requestShareForItem = useConstCallback((item: S3ExplorerMainViewProps.Item) => {
        if (!getIsItemActionAvailable(item)) {
            return;
        }

        switch (item.type) {
            case "object":
                onShareObject({
                    s3Uri: item.s3Uri
                });
                return;
            case "prefix segment":
                if (!item.shouldShowShareAction) {
                    return;
                }

                assert(profileNameForSharing !== undefined);

                onSharePrefix({
                    s3Uri: item.s3Uri,
                    anonymousProfileName: profileNameForSharing
                });
                return;
        }
    });

    const requestPrefixPolicyChangeForItem = useConstCallback(
        (item: S3ExplorerMainViewProps.Item.PrefixSegment) => {
            if (!getIsItemActionAvailable(item)) {
                return;
            }

            const { publicAccessAction } = item;

            if (publicAccessAction === undefined) {
                return;
            }

            onChangePrefixPolicy({
                action:
                    publicAccessAction === "make private"
                        ? "undo make public"
                        : "make public",
                s3Uri: item.s3Uri
            });
        }
    );

    const requestFilesForPrefix = useConstCallback(
        (item: S3ExplorerMainViewProps.Item.PrefixSegment) => {
            if (!getIsItemActionAvailable(item) || !item.shouldShowRequestFilesAction) {
                return;
            }

            onRequestFiles({ s3Uri: item.s3Uri });
        }
    );

    const requestDownloadForItems = useConstCallback(
        (itemsToDownload: S3ExplorerMainViewProps.Item[]) => {
            const downloadableItems = itemsToDownload.filter(getIsItemActionAvailable);

            if (downloadableItems.length === 0) {
                return;
            }

            onDownload({
                s3Uris: downloadableItems.map(item => item.s3Uri)
            });
        }
    );

    const requestDeletionForItems = useConstCallback(
        (itemsToDelete: S3ExplorerMainViewProps.Item[]) => {
            if (itemsToDelete.length === 0) {
                return;
            }

            setDeleteDialogState({
                items: itemsToDelete
            });
        }
    );

    const requestBookmarkForItem = useConstCallback(
        (item: S3ExplorerMainViewProps.Item) => {
            assert(onBookmark !== undefined);
            assert(getIsItemActionAvailable(item));

            onBookmark({
                s3Uri: item.s3Uri
            });
        }
    );

    const clearSelection = useConstCallback(() => {
        setSelectedItemKeys([]);
        lastSelectedItemKeyRef.current = undefined;
    });

    const handleNavigate = useConstCallback((s3Uri: S3Uri) => {
        clearSelection();
        onNavigate({ s3Uri });
    });

    const onCheckboxChangeFactory = useCallbackFactory(([itemKey]: [string]) =>
        toggleSelectionForItem(itemKey)
    );

    const onNavigateFactory = useCallbackFactory(([itemKey]: [string]) => {
        const item = itemByKey.get(itemKey);

        if (item === undefined) {
            return;
        }

        handleNavigate(item.s3Uri);
    });

    const onDeleteFactory = useCallbackFactory(([itemKey]: [string]) => {
        const item = itemByKey.get(itemKey);

        if (item === undefined) {
            return;
        }

        requestDeletionForItems([item]);
    });

    const onShareFactory = useCallbackFactory(([itemKey]: [string]) => {
        const item = itemByKey.get(itemKey);

        if (item === undefined) {
            return;
        }

        requestShareForItem(item);
    });

    const onChangePrefixPolicyFactory = useCallbackFactory(([itemKey]: [string]) => {
        const item = itemByKey.get(itemKey);

        if (item === undefined || item.type !== "prefix segment") {
            return;
        }

        requestPrefixPolicyChangeForItem(item);
    });

    const onRequestFilesFactory = useCallbackFactory(([itemKey]: [string]) => {
        const item = itemByKey.get(itemKey);

        if (item === undefined || item.type !== "prefix segment") {
            return;
        }

        requestFilesForPrefix(item);
    });

    const onDownloadFactory = useCallbackFactory(([itemKey]: [string]) => {
        const item = itemByKey.get(itemKey);

        if (item === undefined) {
            return;
        }

        requestDownloadForItems([item]);
    });

    const onBookmarkFactory = useCallbackFactory(([itemKey]: [string]) => {
        const item = itemByKey.get(itemKey);

        if (item === undefined) {
            return;
        }

        requestBookmarkForItem(item);
    });

    const onDisplayCopyFeedbackConst = useConstCallback(onDisplayCopyFeedback);

    const selectAllVisibleItems = useConstCallback(() => {
        if (isSelectionLocked) {
            return;
        }

        if (isAllSelected) {
            clearSelection();
            return;
        }

        setSelectedItemKeys(selectableItemKeys);
    });

    const nameSortIndicator = getSortIndicatorProps({
        sortState,
        key: "name"
    });

    const sizeSortIndicator = getSortIndicatorProps({
        sortState,
        key: "size"
    });

    const lastModifiedSortIndicator = getSortIndicatorProps({
        sortState,
        key: "lastModified"
    });

    if (listedPrefix.isErrored) {
        return (
            <div className={cx(classes.root, className)}>
                <div className={classes.surface}>
                    <ErrorState
                        error={listedPrefix.error}
                        bucket={listedPrefix.s3Uri.bucket}
                    />
                </div>
            </div>
        );
    }

    return (
        <>
            <input
                ref={fileInputRef}
                type="file"
                hidden={true}
                multiple={true}
                onChange={handleFileInputChange}
            />

            <CreateDirectoryDialog
                open={isCreateDirectoryDialogOpen}
                onClose={() => setIsCreateDirectoryDialogOpen(false)}
                onSubmit={({ prefixSegment }) => {
                    setIsCreateDirectoryDialogOpen(false);
                    onCreateDirectory({ prefixSegment });
                }}
            />

            <DeleteSelectionDialog
                state={deleteDialogState}
                onClose={() => setDeleteDialogState(undefined)}
                onConfirm={() => {
                    assert(deleteDialogState !== undefined);

                    onDelete({
                        s3Uris: deleteDialogState.items.map(item => item.s3Uri)
                    });

                    setDeleteDialogState(undefined);
                    clearSelection();
                }}
            />

            <div className={cx(classes.root, className)} aria-busy={isListing}>
                <div className={classes.selectionBarSlot}>
                    {selectedItems.length > 0 && (
                        <S3SelectionActionBar
                            selectionCount={selectedItems.length}
                            duplicate={
                                onDuplicate === undefined ||
                                !selectedItems.every(getIsItemActionAvailable)
                                    ? undefined
                                    : {
                                          callback: () =>
                                              onDuplicate({
                                                  s3Uris: selectedItems.map(
                                                      item => item.s3Uri
                                                  )
                                              })
                                      }
                            }
                            move={
                                onMove === undefined ||
                                !selectedItems.every(getIsItemActionAvailable)
                                    ? undefined
                                    : {
                                          callback: () =>
                                              onMove({
                                                  s3Uris: selectedItems.map(
                                                      item => item.s3Uri
                                                  )
                                              })
                                      }
                            }
                            rename={
                                onRename === undefined ||
                                selectedItems.length !== 1 ||
                                !selectedItems.every(getIsItemActionAvailable)
                                    ? undefined
                                    : {
                                          callback: () =>
                                              onRename({ s3Uri: selectedItems[0].s3Uri })
                                      }
                            }
                            onClear={isSelectionLocked ? undefined : clearSelection}
                            download={
                                !selectedItems.every(getIsItemActionAvailable)
                                    ? undefined
                                    : {
                                          callback: () =>
                                              requestDownloadForItems(selectedItems)
                                      }
                            }
                            delete={{
                                callback: () => requestDeletionForItems(selectedItems)
                            }}
                            copyS3Uri={
                                selectedItemForSingleItemAction === undefined
                                    ? undefined
                                    : {
                                          s3UriStr: stringifyS3Uri(
                                              selectedItemForSingleItemAction.s3Uri
                                          ),
                                          callback: async () => {
                                              await copyToClipboard(
                                                  stringifyS3Uri(
                                                      selectedItemForSingleItemAction.s3Uri
                                                  )
                                              );

                                              onDisplayCopyFeedback({
                                                  s3Uri: selectedItemForSingleItemAction.s3Uri
                                              });
                                          }
                                      }
                            }
                            bookmark={
                                selectedItemForSingleItemAction === undefined ||
                                !getIsItemActionAvailable(selectedItemForSingleItemAction)
                                    ? undefined
                                    : {
                                          callback:
                                              onBookmark !== undefined
                                                  ? () =>
                                                        requestBookmarkForItem(
                                                            selectedItemForSingleItemAction
                                                        )
                                                  : undefined,
                                          isBookmarked: bookmarkedItemKeySet.has(
                                              stringifyS3Uri(
                                                  selectedItemForSingleItemAction.s3Uri
                                              )
                                          )
                                      }
                            }
                            share={
                                selectedItemForSingleItemAction === undefined ||
                                !getIsItemActionAvailable(
                                    selectedItemForSingleItemAction
                                ) ||
                                (selectedItemForSingleItemAction.type ===
                                    "prefix segment" &&
                                    !selectedItemForSingleItemAction.shouldShowShareAction)
                                    ? undefined
                                    : {
                                          callback: () =>
                                              requestShareForItem(
                                                  selectedItemForSingleItemAction
                                              )
                                      }
                            }
                            requestFiles={
                                selectedPrefixForSingleItemAction === undefined ||
                                !selectedPrefixForSingleItemAction.shouldShowRequestFilesAction ||
                                !getIsItemActionAvailable(
                                    selectedPrefixForSingleItemAction
                                )
                                    ? undefined
                                    : {
                                          callback: () =>
                                              requestFilesForPrefix(
                                                  selectedPrefixForSingleItemAction
                                              )
                                      }
                            }
                            accessPolicy={
                                selectedPrefixForSingleItemAction === undefined ||
                                selectedPrefixPublicAccessAction === undefined
                                    ? undefined
                                    : {
                                          callback: () =>
                                              requestPrefixPolicyChangeForItem(
                                                  selectedPrefixForSingleItemAction
                                              ),
                                          isPublic:
                                              selectedPrefixPublicAccessAction ===
                                              "make private"
                                      }
                            }
                        />
                    )}
                </div>

                <div
                    className={classes.surface}
                    onDragEnter={(event: DragEvent<HTMLDivElement>) => {
                        if (!getHasDraggedFiles(event.dataTransfer)) {
                            return;
                        }

                        event.preventDefault();

                        if (isUploadToListedPrefixDisabled) {
                            dragDepthRef.current = 0;
                            setIsDragActive(false);
                            return;
                        }

                        dragDepthRef.current += 1;
                        setIsDragActive(true);
                    }}
                    onDragOver={(event: DragEvent<HTMLDivElement>) => {
                        if (!getHasDraggedFiles(event.dataTransfer)) {
                            return;
                        }

                        event.preventDefault();

                        if (isUploadToListedPrefixDisabled) {
                            dragDepthRef.current = 0;
                            event.dataTransfer.dropEffect = "none";
                            setIsDragActive(false);
                            return;
                        }

                        event.dataTransfer.dropEffect = "copy";
                        setIsDragActive(true);
                    }}
                    onDragLeave={(event: DragEvent<HTMLDivElement>) => {
                        if (!getHasDraggedFiles(event.dataTransfer)) {
                            return;
                        }

                        event.preventDefault();

                        if (isUploadToListedPrefixDisabled) {
                            dragDepthRef.current = 0;
                            setIsDragActive(false);
                            return;
                        }

                        dragDepthRef.current = Math.max(0, dragDepthRef.current - 1);

                        if (dragDepthRef.current === 0) {
                            setIsDragActive(false);
                        }
                    }}
                    onDrop={handleDrop}
                >
                    {isListing && <LinearProgress className={classes.listingProgress} />}
                    {isDragActive && (
                        <div className={classes.dropOverlay}>
                            <div className={classes.dropOverlayFrame}>
                                <div className={classes.dropOverlayCard}>
                                    <div className={classes.dropOverlayIcon}>
                                        <Icon
                                            icon={getS3ObjectIconUrl("")}
                                            size="large"
                                        />
                                    </div>
                                    <div className={classes.dropOverlayTitle}>
                                        {t("drag and drop to import files")}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    <div className={classes.contentShell}>
                        {items.length === 0 ? (
                            !listedPrefix.s3Uri.isDelimiterTerminated ? (
                                <div className={classes.emptyState}>
                                    <div className={classes.emptyStateIcon}>
                                        <Icon
                                            icon={getS3ObjectIconUrl("")}
                                            size="large"
                                        />
                                    </div>
                                    <div className={classes.emptyStateTitle}>
                                        {t("no objects found")}
                                    </div>
                                    <div className={classes.emptyStateDescription}>
                                        {t("no objects found description", {
                                            s3UriStr: stringifyS3Uri(listedPrefix.s3Uri)
                                        })}
                                    </div>
                                    <div className={classes.emptyStateActions}>
                                        <Button
                                            variant="secondary"
                                            startIcon={getIconUrlByName("ArrowBack")}
                                            onClick={onNavigateBack}
                                        >
                                            {t("go back")}
                                        </Button>
                                    </div>
                                </div>
                            ) : (
                                <div className={classes.emptyState}>
                                    <div className={classes.emptyStateDropZone}>
                                        <div className={classes.emptyStateIcon}>
                                            <Icon
                                                icon={getIconUrlByName(
                                                    "UploadFileOutlined"
                                                )}
                                                size="large"
                                            />
                                        </div>
                                        <div className={classes.emptyStateTitle}>
                                            {t("this prefix is empty")}
                                        </div>
                                        <div className={classes.emptyStateDescription}>
                                            {t("empty prefix upload description")}
                                        </div>
                                        <div className={classes.emptyStateChoices}>
                                            <div className={classes.emptyStateChoice}>
                                                <Button
                                                    className={
                                                        classes.emptyStateChoiceButton
                                                    }
                                                    startIcon={getIconUrlByName(
                                                        "UploadFileOutlined"
                                                    )}
                                                    disabled={
                                                        isUploadToListedPrefixDisabled
                                                    }
                                                    onClick={openFilePicker}
                                                >
                                                    {t("upload files")}
                                                </Button>
                                                <div
                                                    className={
                                                        classes.emptyStateChoiceDescription
                                                    }
                                                >
                                                    {t(
                                                        "upload files from device description"
                                                    )}
                                                </div>
                                            </div>
                                            {canRequestFilesIfEmpty ? (
                                                <div className={classes.emptyStateChoice}>
                                                    <Button
                                                        className={
                                                            classes.emptyStateChoiceButton
                                                        }
                                                        variant="secondary"
                                                        startIcon={getIconUrlByName(
                                                            "DriveFolderUpload"
                                                        )}
                                                        onClick={() => {
                                                            assert(
                                                                listedPrefix.s3Uri
                                                                    .isDelimiterTerminated
                                                            );

                                                            onRequestFiles({
                                                                s3Uri: listedPrefix.s3Uri
                                                            });
                                                        }}
                                                    >
                                                        {t("create upload link")}
                                                    </Button>
                                                    <div
                                                        className={
                                                            classes.emptyStateChoiceDescription
                                                        }
                                                    >
                                                        {t(
                                                            "create upload link description"
                                                        )}
                                                    </div>
                                                </div>
                                            ) : null}
                                        </div>
                                        <div className={classes.emptyStateDropHint}>
                                            {t("drop files here hint")}
                                        </div>
                                        <div className={classes.emptyStateActions}>
                                            <Button
                                                variant="secondary"
                                                startIcon={getIconUrlByName("ArrowBack")}
                                                onClick={onNavigateBack}
                                            >
                                                {t("go back")}
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            )
                        ) : (
                            <div className={classes.tableScrollArea}>
                                <table className={classes.table}>
                                    <colgroup>
                                        <col className={classes.checkboxColumn} />
                                        <col className={classes.nameColumn} />
                                        <col className={classes.lastModifiedColumn} />
                                        <col className={classes.sizeColumn} />
                                    </colgroup>
                                    <thead>
                                        <tr className={classes.headerRow}>
                                            <th className={classes.checkboxHeaderCell}>
                                                <Checkbox
                                                    checked={isAllSelected}
                                                    indeterminate={
                                                        isSelectionIndeterminate
                                                    }
                                                    disabled={isSelectionLocked}
                                                    onChange={selectAllVisibleItems}
                                                    inputProps={{
                                                        "aria-label":
                                                            t("select all items")
                                                    }}
                                                />
                                            </th>
                                            <th
                                                className={classes.headerCell}
                                                aria-sort={nameSortIndicator.ariaSort}
                                            >
                                                <button
                                                    type="button"
                                                    className={classes.sortButton}
                                                    onClick={() =>
                                                        handleSortToggle("name")
                                                    }
                                                >
                                                    {t("name")}
                                                    <span
                                                        className={cx(
                                                            classes.sortDirection,
                                                            nameSortIndicator.isActive &&
                                                                classes.sortDirectionActive
                                                        )}
                                                    >
                                                        <Icon
                                                            icon={nameSortIndicator.icon}
                                                            size="small"
                                                        />
                                                    </span>
                                                </button>
                                            </th>
                                            <th
                                                className={classes.headerCell}
                                                aria-sort={
                                                    lastModifiedSortIndicator.ariaSort
                                                }
                                            >
                                                <button
                                                    type="button"
                                                    className={classes.sortButton}
                                                    onClick={() =>
                                                        handleSortToggle("lastModified")
                                                    }
                                                >
                                                    {t("last modified")}
                                                    <span
                                                        className={cx(
                                                            classes.sortDirection,
                                                            lastModifiedSortIndicator.isActive &&
                                                                classes.sortDirectionActive
                                                        )}
                                                    >
                                                        <Icon
                                                            icon={
                                                                lastModifiedSortIndicator.icon
                                                            }
                                                            size="small"
                                                        />
                                                    </span>
                                                </button>
                                            </th>
                                            <th
                                                className={cx(
                                                    classes.headerCell,
                                                    classes.sizeHeaderCell
                                                )}
                                                aria-sort={sizeSortIndicator.ariaSort}
                                            >
                                                <button
                                                    type="button"
                                                    className={classes.sortButton}
                                                    onClick={() =>
                                                        handleSortToggle("size")
                                                    }
                                                >
                                                    {t("size")}
                                                    <span
                                                        className={cx(
                                                            classes.sortDirection,
                                                            sizeSortIndicator.isActive &&
                                                                classes.sortDirectionActive
                                                        )}
                                                    >
                                                        <Icon
                                                            icon={sizeSortIndicator.icon}
                                                            size="small"
                                                        />
                                                    </span>
                                                </button>
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody ref={tableBodyRef}>
                                        <tr
                                            className={classes.virtualSpacerRow}
                                            aria-hidden={true}
                                            style={{
                                                height: itemVirtualizer.getTotalSize()
                                            }}
                                        >
                                            <td colSpan={4} />
                                        </tr>
                                        {virtualRows.map(virtualRow => {
                                            const item = items[virtualRow.index];
                                            const itemKey = getItemKey(item);

                                            return (
                                                <ItemRow
                                                    key={virtualRow.key}
                                                    item={item}
                                                    virtualIndex={virtualRow.index}
                                                    virtualStart={virtualRow.start}
                                                    measureElement={
                                                        itemVirtualizer.measureElement
                                                    }
                                                    isSelected={selectedItemKeySet.has(
                                                        itemKey
                                                    )}
                                                    isBookmarked={bookmarkedItemKeySet.has(
                                                        itemKey
                                                    )}
                                                    isStriped={virtualRow.index % 2 === 0}
                                                    showRowActions={showRowActions}
                                                    isSelectionLocked={isSelectionLocked}
                                                    onDragStart={handleItemDragStart}
                                                    onRowClick={onRowClickFactory(
                                                        itemKey
                                                    )}
                                                    onCheckboxChange={onCheckboxChangeFactory(
                                                        itemKey
                                                    )}
                                                    onNavigate={onNavigateFactory(
                                                        itemKey
                                                    )}
                                                    onDelete={onDeleteFactory(itemKey)}
                                                    onDuplicate={onDuplicate}
                                                    onMove={onMove}
                                                    onRename={onRename}
                                                    onShare={
                                                        item.type === "object" ||
                                                        item.shouldShowShareAction
                                                            ? onShareFactory(itemKey)
                                                            : undefined
                                                    }
                                                    onRequestFiles={
                                                        item.type === "prefix segment" &&
                                                        item.shouldShowRequestFilesAction
                                                            ? onRequestFilesFactory(
                                                                  itemKey
                                                              )
                                                            : undefined
                                                    }
                                                    onChangePrefixPolicy={
                                                        item.type === "prefix segment" &&
                                                        item.publicAccessAction !==
                                                            undefined
                                                            ? onChangePrefixPolicyFactory(
                                                                  itemKey
                                                              )
                                                            : undefined
                                                    }
                                                    onDownload={onDownloadFactory(
                                                        itemKey
                                                    )}
                                                    onBookmark={
                                                        onBookmark !== undefined &&
                                                        getIsItemActionAvailable(item)
                                                            ? onBookmarkFactory(itemKey)
                                                            : undefined
                                                    }
                                                    onDisplayCopyFeedback={
                                                        onDisplayCopyFeedbackConst
                                                    }
                                                />
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}

const useStyles = tss
    .withName({ S3ExplorerMainView })
    .withParams<{ isDragActive: boolean }>()
    .withNestedSelectors<"rowActions" | "itemIconWrapper">()
    .create(({ theme, classes, isDragActive }) => ({
        root: {
            display: "flex",
            flexDirection: "column",
            width: "100%",
            minWidth: 0,
            minHeight: 0
        },
        surface: {
            display: "flex",
            flexDirection: "column",
            width: "100%",
            minWidth: 0,
            flex: 1,
            minHeight: 0,
            borderRadius: 0,
            overflow: "hidden",
            position: "relative",
            zIndex: 0,
            backgroundColor: "transparent",
            boxSizing: "border-box"
        },
        listingProgress: {
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            zIndex: 3,
            pointerEvents: "none"
        },
        selectionBarSlot: {
            display: "flex",
            alignItems: "center",
            minHeight: theme.spacing(6),
            padding: `0 ${theme.spacing(2)}`,
            boxSizing: "border-box",
            marginBottom: theme.spacing(2)
        },
        contentShell: {
            position: "relative",
            backgroundColor: "transparent",
            flex: 1,
            minHeight: 0,
            display: "flex",
            flexDirection: "column"
        },
        dropOverlay: {
            position: "absolute",
            inset: 0,
            zIndex: 2,
            backgroundColor: alpha(theme.colors.useCases.surfaces.background, 0.6),
            backdropFilter: "blur(1px)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: theme.spacing(3)
        },
        dropOverlayFrame: {
            width: "100%",
            height: "100%",
            borderRadius: 24,
            border: `2px dashed ${theme.colors.useCases.typography.textFocus}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: theme.spacing(4),
            boxSizing: "border-box"
        },
        dropOverlayCard: {
            width: "min(440px, 100%)",
            borderRadius: 20,
            backgroundColor: theme.colors.useCases.surfaces.surface1,
            padding: theme.spacing(5),
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: theme.spacing(2),
            textAlign: "center"
        },
        dropOverlayIcon: {
            width: 56,
            height: 56,
            borderRadius: 18,
            backgroundColor: theme.colors.useCases.surfaces.surface2,
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
        },
        dropOverlayTitle: {
            ...theme.typography.variants["label 1"].style,
            color: theme.colors.useCases.typography.textPrimary
        },
        emptyState: {
            flex: 1,
            minHeight: 320,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: theme.spacing(4),
            gap: theme.spacing(1.5)
        },
        emptyStateDropZone: {
            width: "min(760px, 100%)",
            boxSizing: "border-box",
            borderRadius: 8,
            border: `2px dashed ${
                isDragActive
                    ? theme.colors.useCases.typography.textFocus
                    : theme.colors.useCases.surfaces.surface3
            }`,
            backgroundColor: isDragActive
                ? theme.colors.useCases.surfaces.surfaceFocus1
                : alpha(theme.colors.useCases.surfaces.surface1, 0.72),
            padding: theme.spacing(5),
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: theme.spacing(1.5),
            transition: "background-color 160ms ease, border-color 160ms ease"
        },
        emptyStateIcon: {
            width: 56,
            height: 56,
            borderRadius: 8,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: theme.colors.useCases.surfaces.surface2
        },
        emptyStateTitle: {
            ...theme.typography.variants["label 1"].style,
            color: theme.colors.useCases.typography.textPrimary
        },
        emptyStateDescription: {
            maxWidth: 520,
            color: theme.colors.useCases.typography.textSecondary,
            lineHeight: 1.6,
            overflowWrap: "anywhere"
        },
        emptyStateDropHint: {
            color: theme.colors.useCases.typography.textSecondary,
            marginTop: theme.spacing(2),
            fontStyle: "italic"
        },
        emptyStateChoices: {
            width: "min(660px, 100%)",
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: theme.spacing(3),
            marginTop: theme.spacing(1)
        },
        emptyStateChoice: {
            width: "min(318px, 100%)",
            flex: "1 1 300px",
            maxWidth: 318,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: theme.spacing(1)
        },
        emptyStateChoiceButton: {
            width: "100%",
            whiteSpace: "nowrap",
            "@media (max-width: 520px)": {
                whiteSpace: "normal"
            }
        },
        emptyStateChoiceDescription: {
            ...theme.typography.variants["body 2"].style,
            color: theme.colors.useCases.typography.textSecondary,
            lineHeight: 1.45
        },
        emptyStateActions: {
            display: "flex",
            alignItems: "center",
            gap: theme.spacing(1.5),
            flexWrap: "wrap",
            justifyContent: "center",
            marginTop: theme.spacing(1)
        },
        tableScrollArea: {
            overflow: "hidden",
            width: "100%",
            flex: "1 1 auto",
            minHeight: 0,
            display: "flex"
        },
        table: {
            width: "100%",
            height: "100%",
            minHeight: 0,
            display: "flex",
            flexDirection: "column",
            tableLayout: "fixed",
            borderCollapse: "separate",
            borderSpacing: 0,
            "& colgroup": {
                display: "none"
            },
            "& thead": {
                display: "block",
                flexShrink: 0,
                overflowY: "auto",
                overflowX: "hidden",
                scrollbarGutter: "stable",
                backgroundColor: theme.colors.useCases.surfaces.background
            },
            "& tbody": {
                display: "block",
                flex: "1 1 auto",
                minHeight: 0,
                position: "relative",
                overflowY: "auto",
                overflowX: "hidden",
                scrollbarGutter: "stable"
            }
        },
        virtualSpacerRow: {
            display: "block",
            width: "100%",
            pointerEvents: "none",
            "& td": {
                display: "block",
                height: "100%",
                padding: 0,
                border: 0
            }
        },
        checkboxColumn: {
            width: 68
        },
        nameColumn: {},
        sizeColumn: {
            width: 140
        },
        lastModifiedColumn: {
            width: 200
        },
        headerRow: {
            display: "grid",
            gridTemplateColumns: "68px minmax(0, 1fr) 200px 140px",
            width: "100%",
            backgroundColor: theme.colors.useCases.surfaces.background,
            "& th:last-of-type": {
                paddingRight: theme.spacing(3)
            }
        },
        checkboxHeaderCell: {
            width: 68,
            padding: `${theme.spacing(1.25)} ${theme.spacing(1.5)}`,
            textAlign: "left",
            display: "flex",
            alignItems: "center",
            boxSizing: "border-box",
            borderBottom: `1px solid ${theme.colors.useCases.surfaces.surface2}`,
            backgroundColor: theme.colors.useCases.surfaces.background,
            ...theme.typography.variants["label 1"].style,
            color: theme.colors.useCases.typography.textSecondary
        },
        headerCell: {
            padding: `${theme.spacing(1.25)} ${theme.spacing(1.5)}`,
            textAlign: "left",
            display: "flex",
            alignItems: "center",
            minWidth: 0,
            boxSizing: "border-box",
            borderBottom: `1px solid ${theme.colors.useCases.surfaces.surface2}`,
            backgroundColor: theme.colors.useCases.surfaces.background,
            ...theme.typography.variants["label 1"].style,
            color: theme.colors.useCases.typography.textSecondary
        },
        sizeHeaderCell: {},
        sortButton: {
            border: "none",
            background: "transparent",
            padding: 0,
            cursor: "pointer",
            display: "inline-flex",
            alignItems: "center",
            gap: theme.spacing(1),
            color: "inherit",
            ...theme.typography.variants["label 1"].style
        },
        sortDirection: {
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            minWidth: 18,
            color: theme.colors.useCases.typography.textSecondary,
            lineHeight: 0,
            flexShrink: 0
        },
        sortDirectionActive: {
            color: theme.colors.useCases.typography.textFocus
        },
        tableRow: {
            display: "grid",
            gridTemplateColumns: "68px minmax(0, 1fr) 200px 140px",
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            width: "100%",
            backgroundColor: "transparent",
            userSelect: "none",
            willChange: "transform",
            "& td": {
                borderBottom: `1px solid ${theme.colors.useCases.surfaces.surface2}`
            },
            "& td:last-of-type": {
                paddingRight: theme.spacing(3)
            },
            "&:hover": {
                backgroundColor: theme.colors.useCases.surfaces.surface3
            },
            [`&:hover .${classes.rowActions}`]: {
                opacity: 1,
                visibility: "visible",
                pointerEvents: "auto"
            },
            [`&:has(:focus-visible) .${classes.rowActions}`]: {
                opacity: 1,
                visibility: "visible",
                pointerEvents: "auto"
            }
        },
        tableRowStriped: {
            backgroundColor: theme.colors.useCases.surfaces.surface2
        },
        tableRowSelected: {
            backgroundColor: theme.colors.useCases.surfaces.surfaceFocus1,
            [`&:hover`]: {
                backgroundColor: theme.colors.useCases.surfaces.surfaceFocus1
            },
            [`& .${classes.itemIconWrapper}`]: {
                backgroundColor: theme.colors.useCases.surfaces.surfaceFocus2
            },
            [`& .${classes.rowActions}`]: {
                opacity: 1,
                visibility: "visible",
                pointerEvents: "auto"
            }
        },
        tableRowBusy: {
            opacity: 0.66
        },
        checkboxCell: {
            width: 68,
            padding: `${theme.spacing(1)} ${theme.spacing(1.5)}`,
            display: "flex",
            alignItems: "center",
            verticalAlign: "middle",
            boxSizing: "border-box"
        },
        nameCell: {
            padding: `${theme.spacing(1.25)} ${theme.spacing(1.5)}`,
            minWidth: 240,
            display: "flex",
            alignItems: "center",
            boxSizing: "border-box"
        },
        nameCellContent: {
            display: "flex",
            alignItems: "center",
            gap: theme.spacing(2),
            minWidth: 0,
            width: "100%"
        },
        metaCell: {
            padding: `${theme.spacing(1.25)} ${theme.spacing(1.5)}`,
            color: theme.colors.useCases.typography.textSecondary,
            whiteSpace: "nowrap",
            display: "flex",
            alignItems: "center",
            verticalAlign: "middle",
            boxSizing: "border-box",
            ...theme.typography.variants["body 2"].style
        },
        sizeCell: {},
        itemIdentity: {
            display: "flex",
            alignItems: "center",
            gap: theme.spacing(1.5),
            minWidth: 0,
            flex: 1
        },
        itemIconWrapper: {
            width: 32,
            height: 32,
            borderRadius: 8,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: theme.colors.useCases.surfaces.surface2,
            color: theme.colors.useCases.typography.textPrimary,
            flexShrink: 0,
            "& > svg": {
                width: `${S3_EXPLORER_ITEM_ICON_SIZE_FACTOR}em`,
                height: `${S3_EXPLORER_ITEM_ICON_SIZE_FACTOR}em`
            }
        },
        itemIconFolder: {
            color: theme.colors.useCases.typography.textFocus
        },
        itemNameBlock: {
            minWidth: 0,
            flex: 1
        },
        itemPrimaryRow: {
            display: "flex",
            alignItems: "center",
            gap: theme.spacing(1),
            minWidth: 0
        },
        itemNameButton: {
            ...theme.typography.variants["label 1"].style,
            display: "block",
            border: "none",
            background: "transparent",
            padding: 0,
            cursor: "pointer",
            color: theme.colors.useCases.typography.textPrimary,
            textAlign: "left",
            textDecoration: "none",
            textUnderlineOffset: 2,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
            minWidth: 0,
            flex: "0 1 auto",
            userSelect: "none",
            "&:hover:not(:disabled), &:focus-visible:not(:disabled)": {
                textDecoration: "underline"
            },
            "&:disabled": {
                cursor: "default",
                opacity: 0.72,
                textDecoration: "none"
            }
        },
        itemPublicTag: {
            display: "inline-flex",
            alignItems: "center",
            gap: theme.spacing(0.75),
            borderRadius: 999,
            ...theme.spacing.topBottom("padding", 1),
            ...theme.spacing.rightLeft("padding", 2),
            backgroundColor: theme.colors.useCases.surfaces.surfaceFocus2,
            color: theme.colors.useCases.typography.textPrimary,
            whiteSpace: "nowrap",
            flexShrink: 0,
            ...theme.typography.variants["body 2"].style,
            marginLeft: theme.spacing(2)
        },
        itemMetaRow: {
            display: "inline-flex",
            alignItems: "center",
            gap: theme.spacing(1),
            flexShrink: 0
        },
        statusPill: {
            display: "inline-flex",
            alignItems: "center",
            minHeight: 24,
            borderRadius: 999,
            ...theme.spacing.rightLeft("padding", 2),
            ...theme.spacing.rightLeft("margin", 2),
            fontSize: 12,
            fontWeight: 600,
            lineHeight: 1,
            whiteSpace: "nowrap",
            backgroundColor: theme.colors.useCases.surfaces.surface2,
            color: theme.colors.useCases.typography.textPrimary
        },
        statusPillWarning: {
            backgroundColor: theme.colors.useCases.surfaces.surface3
        },
        statusPillUploading: {
            gap: theme.spacing(0.5)
        },
        statusPillLabel: {
            display: "inline-block"
        },
        statusPillPercent: {
            display: "inline-block",
            minWidth: "4ch",
            textAlign: "right",
            fontVariantNumeric: "tabular-nums",
            fontFeatureSettings: '"tnum"'
        },
        inlineProgressTrack: {
            width: 96,
            height: 6,
            borderRadius: 999,
            backgroundColor: theme.colors.useCases.surfaces.surface2,
            overflow: "hidden",
            flexShrink: 0
        },
        inlineProgressFill: {
            height: "100%",
            borderRadius: 999,
            backgroundColor: theme.colors.useCases.typography.textFocus
        },
        rowActions: {
            display: "inline-flex",
            alignItems: "center",
            gap: theme.spacing(2),
            opacity: 0,
            visibility: "hidden",
            pointerEvents: "none",
            transition: "opacity 120ms ease",
            minWidth: 160,
            justifyContent: "flex-end",
            color: theme.colors.useCases.typography.textSecondary,
            flexShrink: 0,
            paddingRight: theme.spacing(4)
        },
        rowActionsOpen: {
            opacity: 1,
            visibility: "visible",
            pointerEvents: "auto"
        },
        rowMenuPaper: {
            marginTop: theme.spacing(1),
            width: 300,
            maxWidth: "calc(100vw - 32px)",
            borderRadius: 12,
            backgroundColor: theme.colors.useCases.surfaces.surface1,
            backgroundImage: "none",
            color: theme.colors.useCases.typography.textPrimary,
            boxShadow: theme.shadows[4]
        },
        rowMenuList: {
            display: "flex",
            flexDirection: "column",
            gap: theme.spacing(1),
            padding: theme.spacing(2)
        },
        rowMenuItem: {
            ...theme.typography.variants["label 1"].style,
            minHeight: 32,
            gap: theme.spacing(1),
            padding: `${theme.spacing(1)} ${theme.spacing(2)}`,
            borderRadius: 8,
            whiteSpace: "normal",
            "&:hover, &.Mui-focusVisible": {
                backgroundColor: theme.colors.useCases.surfaces.surface2
            }
        },
        rowMenuDivider: {
            "&.MuiDivider-root": {
                margin: 0,
                borderColor: theme.colors.useCases.surfaces.surface2
            }
        },
        rowMenuIcon: {
            width: 16,
            height: 16,
            flexShrink: 0
        },
        rowMenuIconActive: {
            color: theme.colors.useCases.typography.textFocus
        },
        rowActionButton: {
            border: "none",
            backgroundColor: "transparent",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            color: "inherit",
            borderRadius: 9999,
            padding: theme.spacing(0.5),
            width: 32,
            height: 32,
            "&:hover": {
                backgroundColor: theme.colors.useCases.surfaces.surface3
            },
            "&:active": {
                backgroundColor: theme.colors.useCases.surfaces.surface2
            },
            "&:disabled": {
                cursor: "default",
                opacity: 0.42
            }
        },
        rowActionButtonActive: {
            color: theme.colors.useCases.typography.textFocus,
            backgroundColor: theme.colors.useCases.surfaces.surfaceFocus2,
            "&:hover": {
                color: theme.colors.useCases.typography.textFocus,
                backgroundColor: theme.colors.useCases.surfaces.surfaceFocus2
            },
            "& .MuiSvgIcon-root, & svg, & img, & path": {
                color: theme.colors.useCases.typography.textFocus,
                fill: theme.colors.useCases.typography.textFocus
            }
        },
        inlineActionWrapper: {
            display: "inline-flex"
        },
        copiedTooltip: {
            display: "inline-flex",
            alignItems: "center",
            gap: theme.spacing(0.75),
            color: theme.colors.useCases.alertSeverity.success.main,
            lineHeight: 1
        },
        copiedTooltipIcon: {
            color: "currentColor",
            flexShrink: 0
        },
        tooltipText: {
            ...theme.typography.variants.caption.style,
            color: theme.colors.palette.light.light,
            display: "inline-flex",
            alignItems: "center",
            lineHeight: 1
        },
        tooltipBubble: {
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            minHeight: 0,
            padding: `${theme.spacing(1)} ${theme.spacing(1.5)}`,
            lineHeight: 1,
            boxSizing: "border-box",
            "& > *": {
                display: "inline-flex",
                alignItems: "center",
                lineHeight: 1
            }
        },
        copyTooltipBubble: {
            maxWidth: "calc(100vw - 32px)"
        },
        copyTooltip: {
            display: "inline-flex",
            alignItems: "baseline",
            gap: theme.spacing(0.75),
            maxWidth: "calc(100vw - 64px)",
            whiteSpace: "nowrap",
            overflowX: "auto",
            overflowY: "hidden"
        },
        errorState: {
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: theme.spacing(4),
            gap: theme.spacing(1.5),
            backgroundColor: theme.colors.useCases.surfaces.surface1,
            borderRadius: 20
        },
        errorIcon: {
            width: 56,
            height: 56,
            borderRadius: 18,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: theme.colors.useCases.surfaces.surface2
        },
        errorTitle: {
            ...theme.typography.variants["label 1"].style,
            color: theme.colors.useCases.typography.textPrimary
        },
        errorDescription: {
            maxWidth: 460,
            color: theme.colors.useCases.typography.textSecondary,
            lineHeight: 1.6
        }
    }));

const { i18n } = declareComponentKeys<
    | "duplicate"
    | "move to"
    | "rename"
    | "create prefix dialog title"
    | "create prefix dialog subtitle"
    | "prefix name field label"
    | "prefix name empty error"
    | "cancel"
    | "create prefix"
    | "delete selection dialog title"
    | "delete selection dialog subtitle"
    | { K: "delete selection dialog body"; P: { count: number }; R: string }
    | "delete"
    | "share"
    | "request files"
    | "more actions"
    | "download"
    | "copy s3 uri"
    | "copied"
    | { K: "copy s3 uri tooltip"; P: { s3UriStr: string }; R: string }
    | "add to bookmarks"
    | "delete from bookmarks"
    | "make public"
    | "make private"
    | "folder"
    | "object"
    | "folder is public"
    | "folder is private"
    | "today"
    | "yesterday"
    | "access denied"
    | "bucket not found"
    | "CORS error"
    | "error"
    | "access denied description"
    | "bucket not found description"
    | {
          K: "CORS error description";
          P: { bucket: string; origin: string };
          R: string;
      }
    | { K: "select item"; P: { itemName: string }; R: string }
    | "select all items"
    | "public"
    | "deleting"
    | "uploading"
    | "drag and drop to import files"
    | "go back"
    | "no objects found"
    | { K: "no objects found description"; P: { s3UriStr: string }; R: string }
    | "this prefix is empty"
    | "empty prefix description"
    | "empty prefix upload description"
    | "upload files"
    | "upload files from device description"
    | "create upload link"
    | "create upload link description"
    | "drop files here hint"
    | "new folder"
    | "name"
    | "last modified"
    | "size"
>()({ S3ExplorerMainView });
export type I18n = typeof i18n;

type SortState = {
    key: "name" | "size" | "lastModified";
    direction: "asc" | "desc";
};

export type DeleteDialogState = {
    items: (
        | Pick<
              S3ExplorerMainViewProps.Item.PrefixSegment,
              "type" | "s3Uri" | "displayName" | "publicAccessAction"
          >
        | Pick<S3ExplorerMainViewProps.Item.Object, "type" | "s3Uri" | "displayName">
    )[];
};

type PublicAccessAction = NonNullable<
    S3ExplorerMainViewProps.Item.PrefixSegment["publicAccessAction"]
>;

type ObjectToUpload = Parameters<
    S3ExplorerMainViewProps["onPutObjects"]
>[0]["files"][number];

function getItemKey(item: S3ExplorerMainViewProps.Item): string {
    return stringifyS3Uri(item.s3Uri);
}

function tryApplyPendingPreSelection(params: {
    isListing: boolean;
    listedPrefix: S3ExplorerMainViewProps["listedPrefix"];
    pendingPreSelectedS3UriRef: MutableRefObject<
        S3Uri.NonTerminatedByDelimiter | undefined
    >;
    lastSelectedItemKeyRef: MutableRefObject<string | undefined>;
    setSelectedItemKeys: Dispatch<SetStateAction<string[]>>;
}) {
    const {
        isListing,
        listedPrefix,
        pendingPreSelectedS3UriRef,
        lastSelectedItemKeyRef,
        setSelectedItemKeys
    } = params;

    if (listedPrefix.isErrored || isListing) {
        return;
    }

    const pendingPreSelectedS3Uri = pendingPreSelectedS3UriRef.current;

    if (pendingPreSelectedS3Uri === undefined) {
        return;
    }

    const preSelectedItemKey = stringifyS3Uri(pendingPreSelectedS3Uri);
    const hasMatchingItem = listedPrefix.items.some(
        item =>
            item.type === "object" &&
            !item.isDeleting &&
            getItemKey(item) === preSelectedItemKey
    );

    if (!hasMatchingItem) {
        return;
    }

    setSelectedItemKeys([preSelectedItemKey]);
    lastSelectedItemKeyRef.current = preSelectedItemKey;
    pendingPreSelectedS3UriRef.current = undefined;
}

function getObjectsToUploadFromFiles(files: readonly File[]): ObjectToUpload[] {
    return getFilesToUploadFromFiles(files).map(getObjectToUpload);
}

function getObjectToUpload(fileToUpload: FileToUpload): ObjectToUpload {
    return {
        relativePathSegments: fileToUpload.relativePathSegments,
        fileBasename: fileToUpload.file.name,
        blob: fileToUpload.file
    };
}

function getFormattedSize(size: number): string {
    return bytes(size) ?? `${size}B`;
}

function getProgressPercent(item: S3ExplorerMainViewProps.Item): number | undefined {
    if (item.uploadProgressPercent === undefined) {
        return undefined;
    }

    if (!Number.isFinite(item.uploadProgressPercent)) {
        return undefined;
    }

    return Math.max(0, Math.min(100, item.uploadProgressPercent));
}

function getIsItemActionAvailable(item: S3ExplorerMainViewProps.Item): boolean {
    if (item.isDeleting) {
        return false;
    }

    return getProgressPercent(item) === undefined;
}

function getPrefixPolicyActionLabel(
    action: PublicAccessAction,
    t: ReturnType<typeof useTranslation>["t"]
): string {
    return action === "make public" ? t("make public") : t("make private");
}

function getPrefixPolicyActionIconName(
    action: PublicAccessAction
): "Public" | "PublicOff" {
    return action === "make public" ? "Public" : "PublicOff";
}

function getSortedItems(params: {
    items: S3ExplorerMainViewProps.Item[];
    sortState: SortState;
}): S3ExplorerMainViewProps.Item[] {
    const { items, sortState } = params;

    return [...items].sort((a, b) => {
        if (a.type !== b.type) {
            return a.type === "prefix segment" ? -1 : 1;
        }

        if (a.type === "prefix segment" && b.type === "prefix segment") {
            return a.displayName.localeCompare(b.displayName);
        }

        assert(a.type === "object");
        assert(b.type === "object");

        const directionMultiplier = sortState.direction === "asc" ? 1 : -1;

        let comparison = 0;

        switch (sortState.key) {
            case "name":
                comparison = a.displayName.localeCompare(b.displayName);
                break;
            case "size":
                comparison = a.size - b.size;
                break;
            case "lastModified":
                comparison = a.lastModified - b.lastModified;
                break;
        }

        if (comparison === 0) {
            comparison = a.displayName.localeCompare(b.displayName);
        }

        return comparison * directionMultiplier;
    });
}

function getSortIndicatorProps(params: { sortState: SortState; key: SortState["key"] }) {
    const { sortState, key } = params;

    const isActive = sortState.key === key;

    return {
        isActive,
        ariaSort: isActive
            ? sortState.direction === "asc"
                ? "ascending"
                : "descending"
            : "none",
        icon: getIconUrlByName(
            !isActive
                ? "UnfoldMore"
                : sortState.direction === "asc"
                  ? "ArrowUpward"
                  : "ArrowDownward"
        )
    } as const;
}

function CreateDirectoryDialog(props: {
    open: boolean;
    onClose: () => void;
    onSubmit: (params: { prefixSegment: string }) => void;
}) {
    const { open, onClose, onSubmit } = props;
    const { t } = useTranslation({ S3ExplorerMainView });

    const [draft, setDraft] = useState("");
    const [isDraftValid, setIsDraftValid] = useState(false);

    useEffect(() => {
        if (!open) {
            return;
        }

        setDraft("");
        setIsDraftValid(false);
    }, [open]);

    const submit = () => {
        const trimmedDraft = draft.trim();

        if (trimmedDraft === "") {
            return;
        }

        onSubmit({
            prefixSegment: trimmedDraft
        });
    };

    return (
        <Dialog
            isOpen={open}
            onClose={onClose}
            title={t("create prefix dialog title")}
            subtitle={t("create prefix dialog subtitle")}
            body={
                open && (
                    <S3DialogTextInput
                        autoFocus={true}
                        label={t("prefix name field label")}
                        value={draft}
                        error={
                            !isDraftValid && draft !== ""
                                ? t("prefix name empty error")
                                : undefined
                        }
                        onChange={value => {
                            setDraft(value);
                            setIsDraftValid(value.trim() !== "");
                        }}
                        onEnterKeyDown={() => {
                            if (isDraftValid) {
                                submit();
                            }
                        }}
                    />
                )
            }
            buttons={
                <>
                    <Button variant="secondary" onClick={onClose}>
                        {t("cancel")}
                    </Button>
                    <Button
                        disabled={!isDraftValid}
                        onClick={isDraftValid ? submit : undefined}
                    >
                        {t("create prefix")}
                    </Button>
                </>
            }
        />
    );
}

export function DeleteSelectionDialog(props: {
    state: DeleteDialogState | undefined;
    onClose: () => void;
    onConfirm: () => void;
}) {
    const { state, onClose, onConfirm } = props;
    const { t } = useTranslation({ S3ExplorerMainView });
    const dialogClasses = useS3DialogClasses();
    const { classes } = useStyles_DeleteSelectionDialog();

    return (
        <Dialog
            isOpen={state !== undefined}
            onClose={onClose}
            className={dialogClasses.paper}
            maxWidth={false}
            muiDialogClasses={{ root: dialogClasses.overlayRoot }}
            title={t("delete selection dialog title")}
            subtitle={t("delete selection dialog subtitle")}
            classes={{
                title: dialogClasses.title,
                subtitle: dialogClasses.subtitle,
                body: dialogClasses.body,
                buttons: dialogClasses.buttons
            }}
            body={
                state !== undefined && (
                    <div className={classes.body}>
                        <div className={classes.description}>
                            {t("delete selection dialog body", {
                                count: state.items.length
                            })}
                        </div>
                        <div className={classes.itemList}>
                            {state.items.map(item => (
                                <S3DialogItemSummary
                                    key={stringifyS3Uri(item.s3Uri)}
                                    name={`${item.displayName}${
                                        item.type === "prefix segment" ? "/" : ""
                                    }`}
                                    icon={
                                        item.type === "prefix segment"
                                            ? "folder"
                                            : "object"
                                    }
                                    isPublic={
                                        item.type === "prefix segment" &&
                                        item.publicAccessAction === "make private"
                                    }
                                />
                            ))}
                        </div>
                    </div>
                )
            }
            buttons={
                <>
                    <Button variant="secondary" onClick={onClose}>
                        {t("cancel")}
                    </Button>
                    <Button startIcon={getIconUrlByName("Delete")} onClick={onConfirm}>
                        {t("delete")}
                    </Button>
                </>
            }
        />
    );
}

function ErrorState(props: {
    error: Extract<S3ExplorerMainViewProps["listedPrefix"], { isErrored: true }>["error"];
    bucket: string;
}) {
    const { error, bucket } = props;
    const { classes } = useStyles({
        isDragActive: false
    });
    const { t } = useTranslation({ S3ExplorerMainView });

    const { title, description } = (() => {
        if (!error.isKnownError) {
            return {
                title: t("error"),
                description: error.errorMessage
            };
        }

        switch (error.errorCase) {
            case "access denied":
                return {
                    title: t("access denied"),
                    description: t("access denied description")
                };
            case "no such bucket":
                return {
                    title: t("bucket not found"),
                    description: t("bucket not found description")
                };
            case "CORS error":
                return {
                    title: t("CORS error"),
                    description: t("CORS error description", {
                        bucket,
                        origin: location.origin
                    })
                };
            default:
                assert<Equals<typeof error.errorCase, never>>(false);
        }
    })();

    return (
        <div className={classes.errorState}>
            <div className={classes.errorIcon}>
                <Icon icon={getIconUrlByName("ErrorOutline")} size="large" />
            </div>
            <div className={classes.errorTitle}>{title}</div>
            <div className={classes.errorDescription}>{description}</div>
        </div>
    );
}

const useStyles_DeleteSelectionDialog = tss
    .withName({ DeleteSelectionDialog })
    .create(({ theme }) => ({
        body: {
            minWidth: 520,
            display: "flex",
            flexDirection: "column",
            gap: theme.spacing(3),
            color: theme.colors.useCases.typography.textPrimary
        },
        description: {
            lineHeight: 1.5
        },
        itemList: {
            display: "flex",
            flexDirection: "column",
            gap: theme.spacing(2),
            maxHeight: 240,
            overflow: "auto",
            minWidth: 0
        }
    }));

type ItemRowProps = {
    item: S3ExplorerMainViewProps.Item;
    virtualIndex: number;
    virtualStart: number;
    measureElement: (node: HTMLTableRowElement | null) => void;
    isSelected: boolean;
    isBookmarked: boolean;
    isStriped: boolean;
    showRowActions: boolean;
    isSelectionLocked: boolean;
    onDragStart: (params: {
        event: DragEvent<HTMLTableRowElement>;
        item: S3ExplorerMainViewProps.Item;
    }) => void;
    onRowClick: (event: MouseEvent<HTMLTableRowElement>) => void;
    onNavigate: () => void;
    onDelete: () => void;
    onDuplicate?: S3ExplorerMainViewProps["onDuplicate"];
    onMove?: S3ExplorerMainViewProps["onMove"];
    onRename?: S3ExplorerMainViewProps["onRename"];
    onShare: (() => void) | undefined;
    onRequestFiles: (() => void) | undefined;
    onChangePrefixPolicy: (() => void) | undefined;
    onDownload: (() => void) | undefined;
    onBookmark: (() => void) | undefined;
    onCheckboxChange: () => void;
    onDisplayCopyFeedback: (params: { s3Uri: S3Uri }) => void;
};

type ItemRowAction = {
    key: string;
    label: string;
    icon: IconProps["icon"];
    onClick: (() => void) | undefined;
    isActive?: boolean;
};

const ItemRow = memo(function ItemRow(props: ItemRowProps) {
    const {
        item,
        virtualIndex,
        virtualStart,
        measureElement,
        isSelected,
        isBookmarked,
        isStriped,
        showRowActions,
        isSelectionLocked,
        onDragStart,
        onRowClick,
        onNavigate,
        onDelete,
        onShare,
        onDuplicate,
        onMove,
        onRename,
        onRequestFiles,
        onChangePrefixPolicy,
        onDownload,
        onBookmark,
        onCheckboxChange,
        onDisplayCopyFeedback
    } = props;

    const progressPercent = getProgressPercent(item);
    const isUploading = progressPercent !== undefined && !item.isDeleting;
    const canNavigate = !item.isDeleting && !(item.type === "object" && isUploading);
    const isItemActionAvailable = getIsItemActionAvailable(item);
    const isDownloadAvailable = onDownload !== undefined && isItemActionAvailable;
    const isShareAvailable = onShare !== undefined && isItemActionAvailable;
    const isRequestFilesAvailable = onRequestFiles !== undefined && isItemActionAvailable;
    const prefixPolicyAction =
        item.type === "prefix segment" ? item.publicAccessAction : undefined;
    const isPrefixPolicyActionAvailable =
        onChangePrefixPolicy !== undefined && isItemActionAvailable;
    const isCopyAvailable = !item.isDeleting;
    const { t } = useTranslation({ S3ExplorerMainView });
    const s3UriStr = stringifyS3Uri(item.s3Uri);
    const [isS3UriCopied, setIsS3UriCopied] = useState(false);
    const [overflowAnchorEl, setOverflowAnchorEl] = useState<HTMLElement | null>(null);
    const overflowButtonId = useId();
    const overflowMenuId = useId();
    const itemKindLabelCapitalized =
        item.type === "prefix segment" ? t("folder") : t("object");
    const itemIconLabel =
        item.type === "prefix segment"
            ? item.publicAccessAction === "make private"
                ? t("folder is public")
                : t("folder is private")
            : itemKindLabelCapitalized;
    const itemDisplayTitle =
        item.type === "prefix segment" ? `${item.displayName}/` : item.displayName;

    const { classes, cx } = useStyles({
        isDragActive: false
    });

    useEffect(() => {
        setIsS3UriCopied(false);
    }, [s3UriStr]);

    useEffect(() => {
        if (!isS3UriCopied) {
            return;
        }

        const timeoutId = window.setTimeout(() => setIsS3UriCopied(false), 1400);

        return () => window.clearTimeout(timeoutId);
    }, [isS3UriCopied]);

    const bookmarkAction: ItemRowAction = {
        key: "bookmark",
        label: isBookmarked ? t("delete from bookmarks") : t("add to bookmarks"),
        icon: isBookmarked ? StarIcon : StarBorderIcon,
        isActive: isBookmarked,
        onClick: isItemActionAvailable ? onBookmark : undefined
    };
    const inlineActionCandidates: (ItemRowAction | undefined)[] = [
        {
            key: "copy",
            label: t("copy s3 uri"),
            icon: getIconUrlByName("ContentCopy"),
            onClick: !isCopyAvailable
                ? undefined
                : async () => {
                      await copyToClipboard(s3UriStr);
                      setIsS3UriCopied(true);
                      onDisplayCopyFeedback({ s3Uri: item.s3Uri });
                  }
        },
        item.type === "prefix segment" ? bookmarkAction : undefined,
        onShare === undefined
            ? undefined
            : {
                  key: "share",
                  label: t("share"),
                  icon: getIconUrlByName("Share"),
                  onClick: isShareAvailable ? onShare : undefined
              }
    ];
    const overflowActionCandidates: (ItemRowAction | undefined)[][] = [
        [
            prefixPolicyAction === undefined || onChangePrefixPolicy === undefined
                ? undefined
                : {
                      key: "access-policy",
                      label: getPrefixPolicyActionLabel(prefixPolicyAction, t),
                      icon: getIconUrlByName(
                          getPrefixPolicyActionIconName(prefixPolicyAction)
                      ),
                      onClick: isPrefixPolicyActionAvailable
                          ? onChangePrefixPolicy
                          : undefined
                  },
            item.type === "object" ? bookmarkAction : undefined,
            onDownload === undefined
                ? undefined
                : {
                      key: "download",
                      label: t("download"),
                      icon: getIconUrlByName("FileDownload"),
                      onClick: isDownloadAvailable ? onDownload : undefined
                  },
            onRequestFiles === undefined
                ? undefined
                : {
                      key: "request-files",
                      label: t("request files"),
                      icon: getIconUrlByName("DriveFolderUpload"),
                      onClick: isRequestFilesAvailable ? onRequestFiles : undefined
                  }
        ],
        [
            onMove === undefined
                ? undefined
                : {
                      key: "move-object",
                      label: t("move to"),
                      icon: getIconUrlByName("DriveFileMove"),
                      onClick: isItemActionAvailable
                          ? () => onMove({ s3Uris: [item.s3Uri] })
                          : undefined
                  },
            onRename === undefined
                ? undefined
                : {
                      key: "rename-object",
                      label: t("rename"),
                      icon: getIconUrlByName("DriveFileRenameOutline"),
                      onClick: isItemActionAvailable
                          ? () => onRename({ s3Uri: item.s3Uri })
                          : undefined
                  },
            onDuplicate === undefined
                ? undefined
                : {
                      key: "duplicate-object",
                      label: t("duplicate"),
                      icon: getIconUrlByName("ControlPointDuplicate"),
                      onClick: isItemActionAvailable
                          ? () => onDuplicate({ s3Uris: [item.s3Uri] })
                          : undefined
                  }
        ],
        [
            {
                key: "delete",
                label: t("delete"),
                icon: getIconUrlByName("Delete"),
                onClick: item.isDeleting ? undefined : onDelete
            }
        ]
    ];
    const visibleActions = inlineActionCandidates.filter(
        (action): action is ItemRowAction => action !== undefined
    );
    const overflowActionGroups = overflowActionCandidates
        .map(group =>
            group.filter((action): action is ItemRowAction => action !== undefined)
        )
        .filter(group => group.length > 0);
    const overflowActionKeys = overflowActionGroups
        .map(group => group.map(action => action.key).join("|"))
        .join("||");
    const isOverflowOpen =
        showRowActions && overflowAnchorEl !== null && overflowActionGroups.length > 0;

    useEffect(() => {
        setOverflowAnchorEl(null);
    }, [s3UriStr, showRowActions, overflowActionKeys]);

    return (
        <tr
            ref={measureElement}
            data-index={virtualIndex}
            style={{
                transform: `translateY(${virtualStart}px)`
            }}
            className={cx(
                classes.tableRow,
                isStriped && classes.tableRowStriped,
                isSelected && classes.tableRowSelected,
                item.isDeleting && classes.tableRowBusy
            )}
            draggable
            onDragStart={event => onDragStart({ event, item })}
            onClick={onRowClick}
            onDoubleClick={event => {
                if (getIsEventFromInteractiveRowElement(event)) {
                    return;
                }

                if (canNavigate) {
                    onNavigate();
                }
            }}
        >
            <td className={classes.checkboxCell}>
                <Checkbox
                    checked={isSelected}
                    disabled={item.isDeleting || isSelectionLocked}
                    onClick={event => {
                        event.stopPropagation();
                    }}
                    onDoubleClick={event => {
                        event.stopPropagation();
                    }}
                    onChange={event => {
                        event.stopPropagation();
                        onCheckboxChange();
                    }}
                    inputProps={{
                        "aria-label": t("select item", {
                            itemName: item.displayName
                        })
                    }}
                />
            </td>
            <td className={classes.nameCell}>
                <div className={classes.nameCellContent}>
                    <div className={classes.itemIdentity}>
                        <Tooltip title={itemIconLabel}>
                            <div
                                className={cx(
                                    classes.itemIconWrapper,
                                    item.type === "prefix segment" &&
                                        classes.itemIconFolder
                                )}
                                role="img"
                                aria-label={itemIconLabel}
                            >
                                <Icon
                                    icon={
                                        item.type === "prefix segment"
                                            ? getIconUrlByName("Folder")
                                            : getS3ObjectIconUrl(item.displayName)
                                    }
                                    size="small"
                                />
                            </div>
                        </Tooltip>
                        <div className={classes.itemNameBlock}>
                            <div className={classes.itemPrimaryRow}>
                                <button
                                    type="button"
                                    className={classes.itemNameButton}
                                    title={itemDisplayTitle}
                                    disabled={!canNavigate}
                                    data-s3-row-interactive="true"
                                    onClick={event => {
                                        event.stopPropagation();

                                        if (!canNavigate) {
                                            return;
                                        }

                                        onNavigate();
                                    }}
                                    onDoubleClick={event => {
                                        event.stopPropagation();
                                    }}
                                >
                                    {item.displayName}
                                </button>

                                {item.type === "prefix segment" &&
                                    item.publicAccessAction === "make private" && (
                                        <span className={classes.itemPublicTag}>
                                            <Icon
                                                icon={getIconUrlByName("Public")}
                                                size="extra small"
                                            />
                                            {t("public")}
                                        </span>
                                    )}

                                {(item.isDeleting || isUploading) && (
                                    <div className={classes.itemMetaRow}>
                                        {item.isDeleting && (
                                            <span
                                                className={cx(
                                                    classes.statusPill,
                                                    classes.statusPillWarning
                                                )}
                                            >
                                                {t("deleting")}
                                            </span>
                                        )}
                                        {isUploading && (
                                            <>
                                                <span
                                                    className={cx(
                                                        classes.statusPill,
                                                        classes.statusPillUploading
                                                    )}
                                                >
                                                    <span
                                                        className={
                                                            classes.statusPillLabel
                                                        }
                                                    >
                                                        {t("uploading")}
                                                    </span>
                                                    <span
                                                        className={
                                                            classes.statusPillPercent
                                                        }
                                                    >
                                                        {Math.round(progressPercent)}%
                                                    </span>
                                                </span>
                                                <div
                                                    className={
                                                        classes.inlineProgressTrack
                                                    }
                                                >
                                                    <div
                                                        className={
                                                            classes.inlineProgressFill
                                                        }
                                                        style={{
                                                            width: `${progressPercent}%`
                                                        }}
                                                    />
                                                </div>
                                            </>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                    <div
                        className={cx(
                            classes.rowActions,
                            isOverflowOpen && classes.rowActionsOpen
                        )}
                    >
                        {showRowActions && (
                            <>
                                {visibleActions.map(action => {
                                    const button = (
                                        <span
                                            className={classes.inlineActionWrapper}
                                            data-s3-row-interactive="true"
                                        >
                                            <IconButton
                                                className={cx(
                                                    classes.rowActionButton,
                                                    action.isActive &&
                                                        classes.rowActionButtonActive
                                                )}
                                                icon={action.icon}
                                                aria-label={action.label}
                                                disabled={action.onClick === undefined}
                                                onClick={event => {
                                                    event.stopPropagation();
                                                    action.onClick?.();
                                                }}
                                            />
                                        </span>
                                    );

                                    return action.key === "copy" ? (
                                        <MuiTooltip
                                            key={action.key}
                                            title={
                                                <span className={classes.tooltipText}>
                                                    {isS3UriCopied ? (
                                                        <span
                                                            className={
                                                                classes.copiedTooltip
                                                            }
                                                        >
                                                            <Icon
                                                                className={
                                                                    classes.copiedTooltipIcon
                                                                }
                                                                icon={getIconUrlByName(
                                                                    "Check"
                                                                )}
                                                                size="extra small"
                                                            />
                                                            {t("copied")}
                                                        </span>
                                                    ) : (
                                                        <span
                                                            className={
                                                                classes.copyTooltip
                                                            }
                                                        >
                                                            {t("copy s3 uri tooltip", {
                                                                s3UriStr
                                                            })}
                                                        </span>
                                                    )}
                                                </span>
                                            }
                                            classes={{
                                                tooltip: cx(
                                                    classes.tooltipBubble,
                                                    classes.copyTooltipBubble
                                                )
                                            }}
                                        >
                                            {button}
                                        </MuiTooltip>
                                    ) : (
                                        <Tooltip key={action.key} title={action.label}>
                                            {button}
                                        </Tooltip>
                                    );
                                })}
                                {overflowActionGroups.length > 0 && (
                                    <Tooltip title={t("more actions")}>
                                        <span
                                            className={classes.inlineActionWrapper}
                                            data-s3-row-interactive="true"
                                        >
                                            <button
                                                id={overflowButtonId}
                                                type="button"
                                                className={classes.rowActionButton}
                                                aria-label={t("more actions")}
                                                aria-haspopup="menu"
                                                aria-expanded={isOverflowOpen}
                                                aria-controls={
                                                    isOverflowOpen
                                                        ? overflowMenuId
                                                        : undefined
                                                }
                                                onClick={event => {
                                                    event.stopPropagation();
                                                    setOverflowAnchorEl(
                                                        event.currentTarget
                                                    );
                                                }}
                                                onDoubleClick={event =>
                                                    event.stopPropagation()
                                                }
                                                onKeyDown={event => {
                                                    if (event.key === "ArrowDown") {
                                                        event.preventDefault();
                                                        event.stopPropagation();
                                                        setOverflowAnchorEl(
                                                            event.currentTarget
                                                        );
                                                    }
                                                }}
                                            >
                                                <Icon
                                                    icon={getIconUrlByName("MoreVert")}
                                                    size="small"
                                                />
                                            </button>
                                        </span>
                                    </Tooltip>
                                )}
                            </>
                        )}
                        <Menu
                            open={isOverflowOpen}
                            anchorEl={overflowAnchorEl}
                            onClose={() => setOverflowAnchorEl(null)}
                            onClick={event => event.stopPropagation()}
                            onDoubleClick={event => event.stopPropagation()}
                            data-s3-row-interactive="true"
                            anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
                            transformOrigin={{ vertical: "top", horizontal: "left" }}
                            slotProps={{ paper: { className: classes.rowMenuPaper } }}
                            MenuListProps={{
                                id: overflowMenuId,
                                "aria-labelledby": overflowButtonId,
                                className: classes.rowMenuList
                            }}
                        >
                            {overflowActionGroups.flatMap((group, groupIndex) => [
                                ...(groupIndex === 0
                                    ? []
                                    : [
                                          <Divider
                                              key={`divider-${groupIndex}`}
                                              component="li"
                                              className={classes.rowMenuDivider}
                                          />
                                      ]),
                                ...group.map(action => (
                                    <MenuItem
                                        key={action.key}
                                        className={classes.rowMenuItem}
                                        disabled={action.onClick === undefined}
                                        onClick={event => {
                                            event.stopPropagation();
                                            setOverflowAnchorEl(null);
                                            action.onClick?.();
                                        }}
                                    >
                                        <Icon
                                            className={cx(
                                                classes.rowMenuIcon,
                                                action.isActive &&
                                                    classes.rowMenuIconActive
                                            )}
                                            icon={action.icon}
                                        />
                                        {action.label}
                                    </MenuItem>
                                ))
                            ])}
                        </Menu>
                    </div>
                </div>
            </td>
            <td className={classes.metaCell}>
                {item.type === "object" ? (
                    <FormattedLastModified time={item.lastModified} />
                ) : (
                    "\u00A0"
                )}
            </td>
            <td className={cx(classes.metaCell, classes.sizeCell)}>
                {item.type === "object" ? getFormattedSize(item.size) : t("folder")}
            </td>
        </tr>
    );
}, areItemRowPropsEqual);

const FormattedLastModified = memo(function FormattedLastModified(props: {
    time: number;
}) {
    const { time } = props;
    const formattedLastModified = useFormattedRelativeDate({ time });

    return <>{formattedLastModified}</>;
});

const interactiveRowElementSelector = [
    "button",
    "input",
    "select",
    "textarea",
    "a",
    "[role='button']",
    "[role='checkbox']",
    "[data-s3-row-interactive='true']"
].join(",");

function getIsEventFromInteractiveRowElement(event: MouseEvent<HTMLElement>): boolean {
    const { target } = event;

    return (
        target instanceof Element &&
        target.closest(interactiveRowElementSelector) !== null
    );
}

function areItemRowPropsEqual(
    previousProps: ItemRowProps,
    nextProps: ItemRowProps
): boolean {
    return (
        previousProps.isSelected === nextProps.isSelected &&
        previousProps.virtualIndex === nextProps.virtualIndex &&
        previousProps.virtualStart === nextProps.virtualStart &&
        previousProps.measureElement === nextProps.measureElement &&
        previousProps.isBookmarked === nextProps.isBookmarked &&
        previousProps.isStriped === nextProps.isStriped &&
        previousProps.showRowActions === nextProps.showRowActions &&
        previousProps.isSelectionLocked === nextProps.isSelectionLocked &&
        previousProps.onDragStart === nextProps.onDragStart &&
        previousProps.onRowClick === nextProps.onRowClick &&
        previousProps.onNavigate === nextProps.onNavigate &&
        previousProps.onDelete === nextProps.onDelete &&
        previousProps.onDuplicate === nextProps.onDuplicate &&
        previousProps.onMove === nextProps.onMove &&
        previousProps.onRename === nextProps.onRename &&
        previousProps.onShare === nextProps.onShare &&
        previousProps.onRequestFiles === nextProps.onRequestFiles &&
        previousProps.onChangePrefixPolicy === nextProps.onChangePrefixPolicy &&
        previousProps.onDownload === nextProps.onDownload &&
        previousProps.onBookmark === nextProps.onBookmark &&
        previousProps.onCheckboxChange === nextProps.onCheckboxChange &&
        previousProps.onDisplayCopyFeedback === nextProps.onDisplayCopyFeedback &&
        areItemsRenderEqual(previousProps.item, nextProps.item)
    );
}

function areItemsRenderEqual(
    previousItem: S3ExplorerMainViewProps.Item,
    nextItem: S3ExplorerMainViewProps.Item
): boolean {
    if (previousItem === nextItem) {
        return true;
    }

    if (
        previousItem.type !== nextItem.type ||
        previousItem.displayName !== nextItem.displayName ||
        previousItem.isDeleting !== nextItem.isDeleting ||
        previousItem.uploadProgressPercent !== nextItem.uploadProgressPercent ||
        getItemKey(previousItem) !== getItemKey(nextItem)
    ) {
        return false;
    }

    if (previousItem.type === "object") {
        return (
            nextItem.type === "object" &&
            previousItem.size === nextItem.size &&
            previousItem.lastModified === nextItem.lastModified
        );
    }

    return (
        nextItem.type === "prefix segment" &&
        previousItem.publicAccessAction === nextItem.publicAccessAction &&
        previousItem.shouldShowShareAction === nextItem.shouldShowShareAction &&
        previousItem.shouldShowRequestFilesAction ===
            nextItem.shouldShowRequestFilesAction
    );
}
