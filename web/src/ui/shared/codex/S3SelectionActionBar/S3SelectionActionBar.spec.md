# Intent

`S3SelectionActionBar` is the contextual action bar displayed when one or more items are selected in the S3 storage list.

Its primary purpose is to expose the actions that the parent component declares available for the current selection.

The component reflects the selection count and derives action labels/icons from the action object state, but does not manage selection state or infer which actions make sense for the selected S3 items.

# Props

```ts
type S3SelectionActionBarProps = {
    className?: string;

    selectionCount: number;

    /** Function to clear the selection and hide the selection action bar. Undefined when the selection is locked. */
    onClear: (() => void) | undefined;

    download:
        | {
              callback: () => void;
          }
        | undefined;

    delete:
        | {
              callback: () => void;
          }
        | undefined;

    copyS3Uri:
        | {
              s3UriStr: string;
          }
        | undefined;

    bookmark:
        | {
              callback: (() => void) | undefined;
              isBookmarked: boolean;
          }
        | undefined;

    share:
        | {
              callback: () => void;
          }
        | undefined;

    accessPolicy:
        | {
              callback: () => void;
              isPublic: boolean;
          }
        | undefined;
};
```

# General Structure

This component acts as a presentational wrapper for selection-based actions related to the S3 storage list.

It is displayed only when at least one item is selected.

The component is composed of two main areas:

A left section displaying the selection summary

A section displaying the available actions, aligned to the left of the bar

The layout is horizontal and must remain on a single line.

The bookmark action remains visible but disabled when its `callback` is undefined.

# Rendering rules

The component is rendered only when:

```ts
selectionCount > 0;
```

The parent is expected to mount it only when there is a selection. If `selectionCount` is `0`, the component renders nothing.

### Selection summary

The left part of the component displays the number of selected items.

Examples:

- `1 selected`
- `2 selected`

The selection summary is displayed inside a pill container.

A close icon is displayed on the left side of the pill only when `onClear` is defined.

### Close interaction

When `onClear` is defined, clicking the close icon triggers: `onClear()`

When `onClear` is `undefined`, the selection is locked and the component must not render a clear-selection button or expose any equivalent way to unselect from this bar.

### Actions rendering

Actions are displayed on the right side of the bar.

Each action is rendered as:

```ts
[ icon ] label
```

The component does not inspect selected S3 URIs or decide action availability from selection shape.

Each action button is rendered only when its action object prop is defined.

### Overflow menu

- Keep the existing action order: Download, Delete, Copy S3 URI, Bookmark, Share,
  Request files, Access policy. Filter out undefined action objects before counting.
- Show at most five action buttons inline. A defined but disabled action still
  occupies its position. The selection summary/clear control is separate from this limit.
- With five or fewer actions, show all of them and no overflow trigger.
- With more than five actions, append an icon-only `MoreVert` button labelled
  `More actions`. Only the remaining actions appear in its popup, in the same order.
- Overflow rows reuse the existing labels, icons, state, availability, and callbacks.
  Selecting an enabled item closes the popup and invokes its callback exactly once.
- The rounded popup opens below the three-dot button, uses the existing S3 menu
  surfaces, typography, padding, and shadows, and stays inside the viewport.
- The trigger exposes `aria-haspopup="menu"`, `aria-expanded`, and `aria-controls`.
  Pointer activation, Enter, Space, and ArrowDown open it; arrow keys navigate;
  Enter/Space activate an item. Escape, Tab, and outside clicks dismiss it and
  restore focus through MUI's menu behavior.
- Close the popup when the selection count, single-selection URI, or set of
  overflow actions changes. A cleared selection renders neither the bar nor its popup.
- The component's props and parent callbacks are unchanged.

Stories cover the five-action boundary, six and seven actions, callback dispatch,
disabled bookmarks, locked selection, keyboard navigation, and focus restoration.

### Optional actions

- Download → rendered when `download !== undefined`
- Delete → rendered when `delete !== undefined`
- Copy S3 URI → rendered when `copyS3Uri !== undefined`
- Bookmark → rendered when `bookmark !== undefined`
- Share → rendered when `share !== undefined`
- Request files → rendered when `requestFiles !== undefined`
- Access policy → rendered when `accessPolicy !== undefined`

Clicking an enabled rendered action calls the matching action object's `callback`, except for Copy S3 URI. A bookmark whose callback is undefined is disabled and cannot be clicked.

Clicking Copy S3 URI copies `copyS3Uri.s3UriStr` to the clipboard by using `copyToClipboard(copyS3Uri.s3UriStr)`, then shows the copied confirmation state.

The parent component is responsible for passing `undefined` for actions that do not make sense for the current context, such as single-object-only or single-selection-only actions.
For Copy S3 URI, the parent provides only the URI string to copy; clipboard handling is owned by this component.

### Derived action labels

The parent must not pass labels for stateful actions.

- Copy S3 URI is labelled `Copy S3 URI`.
- Copy S3 URI displays a hover tooltip formatted as `Copy "<s3UriStr>"` and remains on one line when the value is long.
- After clicking Copy S3 URI, the component awaits the clipboard copy, then the tooltip displays a success-colored checkmark icon and the label `Copied` for a short confirmation period. The action button itself keeps the same icon and label to avoid layout shift.
- Bookmark is labelled `Add to bookmarks` when `bookmark.isBookmarked === false`.
- Bookmark is labelled `Delete from bookmarks` when `bookmark.isBookmarked === true`.
- Access policy is labelled `Make public` when `accessPolicy.isPublic === false`.
- Access policy is labelled `Make private` when `accessPolicy.isPublic === true`.

### Optional action icons

- Bookmark uses the `StarBorder` icon when `bookmark.isBookmarked === false`.
- Bookmark uses the `Star` icon when `bookmark.isBookmarked === true`.
- Access policy uses the `Public` icon when `accessPolicy.isPublic === false`.
- Access policy uses the `PublicOff` icon when `accessPolicy.isPublic === true`.

# Layout Rules

- The component is a horizontal container that spans the full width.
- The layout is displayed on a single line.
- The selection summary is left-aligned.
- The actions are left-aligned, with a noticeable gap from the selection summary.
- The actions are displayed in a single row with uniform spacing.

# Visual rules

## Container

The component is rendered as a full-width horizontal container.

- Border radius: `radius.full`
- Height: aligned with design token for toolbar height (same as S3UriBar / Bookmark bar rhythm)
- Padding: /

### Surface

- Background: `theme.legacy.colors.useCases.surfaces.surface1`

## Selection summary (left pill)

The selection summary is displayed inside a pill container.

### Layout

- Padding:
- Gap between icon and text: ` theme.spacing(2),`

### Surface

- Background: `theme.legacy.colors.useCases.surfaces.surfaceFocus1`

### Typography

- Font: theme.typography.variants["label 2"]
- Color: `theme.legacy.colors.useCases.typography.textPrimary`

### Icon (clear action)

- Icon size: `16px`
- Color: `text.primary`
- Hover:
    - Background: `theme.legacy.colors.useCases.surfaces.surfaceFocus1`
    - Cursor: pointer

---

## Actions (left section)

Each action is composed of:

```ts
[ icon ] label
```

### Layout

- Gap (icon → label): /
- Gap between actions: /

### Typography

- Font: theme.typography.variants["label 2"]
- Color: `theme.legacy.colors.useCases.typography.textPrimary`

### Icons

- Size: `24px`
- Color: `theme.legacy.colors.useCases.typography.textPrimary`

## Action states

### Default

- Background: transparent
- No border

### Hover

- Background: `theme.legacy.colors.useCases.surfaces.surface3`
- Border radius: `radius.full`

### Active (pressed)

- Background: `theme.legacy.colors.useCases.surfaces.surface3`
- Text & Color: `theme.legacy.colors.useCases.typography. textFocus`

## File operations

Optional callbacks expose Move to, Rename, and Duplicate in that order through the existing action menu. Duplicate uses the ControlPointDuplicate icon and immediately duplicates beside the source using an automatically generated name; it does not open a destination dialog. Copy S3 URI remains a separate clipboard action. Multi-selection supports duplicate/move; rename is offered only for one item. Existing action overflow limits remain unchanged. Bucket roots cannot be renamed, moved, or duplicated as a selected directory.
