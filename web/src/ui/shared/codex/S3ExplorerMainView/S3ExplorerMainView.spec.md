# Intent

`S3ExplorerMainView` is the main listing surface for an S3 prefix.

Its primary purpose is to display and interact with the content of a storage location in a table-like explorer view.

The component focuses on:

- listing S3 items
- navigating through prefixes
- sorting visible items
- selecting one or many items
- exposing row-level and bulk actions

It does not own share, download, or prefix policy side effects such as generating
HTTP URLs, opening share dialogs, opening browser tabs, or applying S3 policies.
Those actions are forwarded to the parent.

`S3ExplorerMainView` does not display the current S3 URI context itself.  
This context is handled by surrounding components such as:

- `S3UriBar`
- `S3BookmarksBar`
- `S3SelectionActionBar`

# Props

```ts
import type { NonPostableEvt } from "evt";
import type { S3Uri } from "core/tools/S3Uri";

export type S3ExplorerMainViewProps = {
    className?: string;

    isListing: boolean;
    listedPrefix: { s3Uri: S3Uri } & (
        | {
              isErrored: true;
              errorCase: "access denied" | "no such bucket" | "CORS error";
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
```

# General Structure

This component acts as the main wrapper for the S3 listing area.

It is composed of three vertical zones:

1. Optional selection action bar area
2. Listing header row
3. Listing body

The component does not implement its own bulk action toolbar.
When one or more rows are selected, it must render the dedicated S3SelectionActionBar component above the list instead of redefining those actions locally.

Visual hierarchy:

```ts
S3UriBar
S3BookmarksBar (optional)
S3SelectionActionBar (only when selection > 0)
S3ExplorerMainView
```

# Listing Model

The component renders two types of items:

- prefix items
- object items

These two item types are displayed in the same list.

### Visual distinction

| Type   | Icon                                      | Meaning             |
| :----- | :---------------------------------------- | :------------------ |
| Prefix | Folder                                    | Navigable container |
| Object | Icon selected from the basename extension | Stored file/data    |

# Rendering rules

For each item in `listedPrefix.items`, the component renders one row.

Each row contains:

- selection checkbox
- item icon
- item label
- metadata columns
- contextual row actions

# Ordering

- Prefix items must always appear before object items.
- Sorting is applied within each group.
- Sorting must remain stable.

# Selection Model

Selection is an internal UI concern of `S3ExplorerMainView`.

The component manages row selection state in order to drive:

- selected row styles
- header checkbox state
- mounting of `S3SelectionActionBar`

### Selection rules

- Click on checkbox → toggles row selection
- Click on row → may select row depending on implementation choice
- `Ctrl` / `Cmd` click → toggles row in selection
- `Shift` click → selects a range
- Header checkbox → selects or clears all visible selectable rows

When `listedPrefix.isErrored === false` and `listedPrefix.isFullyQualifiedUri === true`, the listed location represents exactly one object:

- `listedPrefix.items.length === 1`
- `listedPrefix.items[0].type === "object"`

In this state, the single object row is automatically selected. The row cannot be unselected through the row click behavior, the row checkbox, the header checkbox, or the selection action bar.

The automatic selection is also persisted into the normal selection state. When the user navigates back from a fully qualified object view to a parent listing that contains the same object, that object remains selected in the parent list.

### Selection Action Bar integration

When: `selectedItems.length > 0`

The component renders `S3SelectionActionBar` above the list.

`S3ExplorerMainView` is responsible for deriving and passing:

- `selectionCount`
- `download`
- `copyS3Uri`
- `delete`
- `bookmark`
- `share`
- `requestFiles`
- `accessPolicy`
- `onClear`

When `onBookmark` is undefined, the bookmark action object remains present for a single actionable item, with its callback set to undefined.

When `listedPrefix.isFullyQualifiedUri === true`, `onClear` must be passed as `undefined` so the selection action bar does not expose a clear-selection control.

It must pass `undefined` for selection action objects that do not make sense
for the current selection:

- download is available when every selected item is not deleting and does not
  have an unfinished upload progress state
- share is available for one selected object or one prefix whose
  `shouldShowShareAction` is `true`
- request files is available for one selected prefix whose
  `shouldShowRequestFilesAction` is `true`
- make public is available when the selected prefix has
  `publicAccessAction === "make public"`
- make private is available when the selected prefix has
  `publicAccessAction === "make private"`
- copy S3 URI is available only for one selected item
- delete is available when at least one item is selected

The visual and interaction behavior of this bar is defined in the dedicated `S3SelectionActionBar` spec and must not be redefined here.

Share, download, and prefix policy actions are intent callbacks only.
`S3ExplorerMainView` must not generate direct download URLs, render a
share-link dialog, or apply S3 policies itself.

# Row interactions

### Navigation

Rows representing navigable items must support navigation through `onNavigate`.

Expected behavior:

- Prefix rows are navigable
- Object rows may be navigable depending on use case
- Double click may trigger navigation
- Clicking the item label may also trigger navigation

### Dragging rows out

Rows are draggable, so an object or a prefix can be dragged out of the explorer and dropped somewhere else — a text field, an editor, or an application embedding Onyxia.

Rules:

- A drag publishes the S3 URIs under both `text/plain` (newline separated) and `application/x-onyxia-s3-objects` (JSON). The plain text is what makes a drop onto an ordinary text field useful without the target knowing anything about Onyxia
- Dragging a row that is part of the selection drags the whole selection; dragging a row that is not drags that row alone and leaves the selection untouched
- Rows that are uploading or being deleted are not draggable, and are dropped from a multi-row drag rather than refusing it
- A drag that begins on the checkbox or a row action button belongs to that control and must not become a row drag
- The drag moves nothing. Only the URIs travel; no bytes are read and no object is modified

### Row actions

Each row can expose contextual actions on hover.

Typical row actions include:

- Share
- Make public
- Make private
- Download
- Copy S3 URI
- Delete
- Overflow menu
- Bookmark, rendered disabled when `onBookmark` is undefined
- Row action rules
- Actions appear on focus only when:
    - the row is selected, or
    - the row has keyboard focus
- Actions must not appear on non-selected rows without hover
- Actions must not shift the row layout when appearing
- Actions remain secondary compared to the bulk action bar
- Actions are hidden when not relevant for the row type

### Row action overflow

- Inline actions are Copy S3 URI, Bookmark for directories, and Share when
  available, in that order. Keep defined but disabled actions in their positions.
- A `MoreVert` icon button labelled `More actions` opens three groups separated
  by the same divider lines as the S3 URI bar menu:
    - Access policy, Bookmark for objects, Download, and Request files.
    - Move to, Rename, and Duplicate, in that order.
    - Delete.
- Omit undefined actions and empty groups, with dividers only between nonempty
  groups. Do not promote any menu action into the inline buttons.
- The popup preserves the actions' labels, icons, bookmark state, and callbacks.
  No additional S3 operations are introduced.
- Use the same rounded, themed popup appearance as the directory and selection
  action menus. Render it in a portal so the table cell and virtualized scroller
  cannot clip it.
- Opening, closing, or using the row menu must not select/deselect the row,
  navigate into it, or invoke another row's action. Enabled items close the menu
  and invoke their own callback exactly once.
- Keep the originating row's actions visible while its menu is open, including
  when focus or the pointer moves into the popup.
- The trigger exposes `aria-haspopup`, `aria-expanded`, and `aria-controls`.
  Enter, Space, and ArrowDown open it. Arrow keys navigate enabled menu items;
  Enter/Space activate them. Escape, Tab, and outside clicks dismiss it, with
  focus restored through MUI's menu behavior.
- Close the popup when the row URI or set of overflow actions changes, when row
  actions become hidden for multiple selection, or when virtualization unmounts
  the row. Updating upload/deletion state immediately updates disabled actions.
- Keep the existing row visibility, selection, copy tooltip/feedback, and
  confirmation-dialog behavior.

Stories cover folder/object overflow, callback URI routing without navigation or
selection changes, keyboard/focus behavior, read-only bookmarks, busy rows, and
the existing multiple-selection rule.

### Public access action

Rules:

- `publicAccessAction === "make public"` displays the `make public` action with
  the `Public` icon.
- `publicAccessAction === "make private"` displays the `make private` action with
  the `PublicOff` icon.
- `publicAccessAction === "make private"` also displays the `Public` marker next
  to the prefix name and in prefix summaries.
- `publicAccessAction === undefined` does not display a public access action.
- The component does not derive the effective public status of a prefix beyond
  these direct display instructions.

Clicking `make public` triggers:

```ts
onChangePrefixPolicy({
    action: "make public",
    s3Uri: item.s3Uri
});
```

Clicking `make private` triggers:

```ts
onChangePrefixPolicy({
    action: "undo make public",
    s3Uri: item.s3Uri
});
```

### Share

Share is available as a row action for object rows and prefix rows whose
`shouldShowShareAction` is `true`, provided that the item is not deleting and does
not have an unfinished upload progress state.

When a prefix has `shouldShowShareAction === true`, the component asserts that the
root-level `profileNameForSharing` is defined before invoking `onSharePrefix`.

Clicking Share triggers:

```ts
onShareObject({ s3Uri: item.s3Uri });

onSharePrefix({
    s3Uri: item.s3Uri,
    anonymousProfileName: profileNameForSharing
});
```

The resulting UI or side effect is owned by the caller.

### Request files

Request files is available as a row action for prefix rows whose
`shouldShowRequestFilesAction` is `true`, provided that the item is not deleting
and does not have an unfinished upload progress state.

Clicking Request files triggers:

```ts
onRequestFiles({ s3Uri: item.s3Uri });
```

The callback is always present. `shouldShowRequestFilesAction`, rather than
callback optionality, controls whether the action is displayed.

### Download

Download is available for object and folder rows when the item is not deleting and
does not have an unfinished upload progress state.

Clicking Download triggers:

```ts
onDownload({ s3Uris: [item.s3Uri] });
```

The component must not create or open the HTTP object URL itself.

# Sorting

The listing supports sorting by column.

Supported sort keys:

- name
- last modified
- size

### Sorting rules

- Clicking a sortable header toggles sorting direction
- Prefix items remain grouped before objects
- Sorting must not break prefix-first grouping

# Create directory

The component can expose a way to create a directory.

This interaction:

- opens a local creation flow (dialog, inline input, or equivalent)
- forwards the resulting prefix segment through onCreateDirectory

The exact creation UI is not specified here and may be handled by a dedicated sub-component or later specification.

# Loading state

When: `isListing === true`

The component provides loading feedback.

Rules:

- Existing visible content may remain visible
- Loading must not block the whole interface
- The component should avoid large empty placeholders when content is already available

# Drag And Drop Overlay

When files are dragged over the explorer, the component may render an overlay to signal that dropping will import files into the currently visible location.

Rules:

- The overlay should confirm the import action
- The overlay should not repeat the current S3 URI or prefix label

# Empty Prefix

When the listed prefix is empty, present two distinct ways to add files:

- upload files from the current device through `onPutObjects`
- create a shareable upload link through `onRequestFiles`, when
  `canRequestFilesIfEmpty` is `true`

The upload-link action must pass the currently listed prefix to
`onRequestFiles`. Each action should include concise supporting text, while the
back action remains visually secondary. Do not render the upload-link choice
when `canRequestFilesIfEmpty` is `false`.

# Error state

When: `listedPrefix.isErrored === true`

The component renders a dedicated error state instead of the list.

Supported error cases:

- access denied
- no such bucket
- CORS error

No rows should be displayed in this state.

# Layout rules

### Container

- Full width
- Content-driven height
- No unnecessary empty vertical space
- Border radius aligned with surrounding storage surfaces

### Table structure

The listing is displayed as a structured table-like view with:

- one header row
- multiple content rows

Columns visible in the current UI:

- selection
- name
- last modified
- size

The header and rows must remain perfectly aligned.

# Visual rules

### Global surface

- Background: `theme.colors.useCases.surfaces.surface1`
- Border radius: `radius.xl` or equivalent large radius token
- No strong elevation
- Clean and neutral container

The component should visually blend with the storage page while remaining clearly structured.

### Header row

- Background: `transparent`
- Typography: `Label1`
- Color: `theme.colors.useCases.typography.secondary`
- Header labels aligned with row content
- Sort affordances displayed inline with labels

The header checkbox is always visible.

### Rows

#### Default

- Background: transparent
- Divider between rows: subtle separator line

#### Hover

Background: `theme.colors.useCases.surfaces.surface3`

#### Selected

Background: `theme.colors.useCases.surfaces.surfaceFocus1`
Checkbox uses accent.primary

The selected row style must visually align with the S3SelectionActionBar summary pill and accent family.

### Icons

#### Item icon container

The current UI introduces a soft rounded square container behind file/folder icons.

Rules:

- Small rounded container
- Background: `theme.colors.useCases.surfaces.surface2`
- Border radius: `8px`
- Fixed square size
- Icon centered inside
- Folder icon / extension-specific object icon
- Size: `4/3em` relative to the standard small icon size (`24px` to `32px` at
  the default scale)
- Folder color: `theme.colors.useCases.typography.textFocus`
- Object color: `theme.colors.useCases.typography.textPrimary`

### Typography

#### Item label

- Style: `theme.typography.variants["label 1"]`
- Color: `theme.colors.useCases.typography.primary`
- Single line
- Ellipsis if needed

#### Metadata

- Style: `theme.typography.variants["body 2"]`
- Color: `theme.colors.useCases.typography.secondary`
- Single line
- Right-aligned where relevant (e.g. size)

### Row actions

- Icon size: 16px
- Inline on the row
- Hidden by default
- Visible on hover or focus
- Hover background feedback: `theme.colors.useCases.surfaces.surface3`
- Must not dominate over item label and metadata

## File operations

Optional callbacks expose Move to, Rename, and Duplicate in that order through the existing action menu. Duplicate uses the ControlPointDuplicate icon and immediately duplicates beside the source using an automatically generated name; it does not open a destination dialog. Copy S3 URI remains a separate clipboard action. Multi-selection supports duplicate/move; rename is offered only for one item. Row actions follow the inline and dropdown placement described above. Bucket roots cannot be renamed, moved, or duplicated as a selected directory.
