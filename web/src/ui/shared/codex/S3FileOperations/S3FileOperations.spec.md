# S3FileOperations

## Intent

A core-independent progress panel for current and finished rename, duplicate, move, and cross-bucket copy operations, using the Figma compact tracking panel as a reference.

## Contract

Receives operation rows with names, destination strings, phases, optional totals/percentages, byte counts, and errors. Callbacks cancel an operation or dismiss finished operations. No core state or hooks are imported. `className` controls positioning.

`getDestinationLink` supplies a routing-library link for each destination and profile. The destination URI is rendered with `MuiLink`, while the profile label remains plain text. The page constructs the link with `routes.s3Explorer`.

## Behavior

- Render nothing when there are no operations.
- Show preparation/conflict checks with indeterminate progress until totals are known.
- Show copying, source deletion, completed, failed, and canceled phases explicitly. Copy percentages are not network download progress.
- Show byte totals and completed-object counts when available.
- Keep errors inspectable and long names/paths available through titles.
- Collapse/expand the list without affecting execution.
- Cancel an individual running operation through its callback.
- Closing with ongoing work asks for confirmation, explaining that cancellation does not undo completed changes.
- Closing finished work dismisses it directly.
- Page integration stacks the panel with uploads and keeps feedback mounted across route changes.

## Storybook

Preparation, duplication, copying, deletion, completion, partial failures, mixed operations, cancellation, close confirmation, and collapse/expand.

## Move destination picker

- Start on bookmark cards, with no destination selected and no folder listing request.
- `s3MoveDialogUiController` filters the active profile's bookmarks to directory URIs, including all buckets. Selected sources belong to the same bucket.
- Selecting a bookmark opens its directory. Users can choose that directory, browse its children or parents, or return to bookmarks with the Home button.
- Keep the confirmation disabled until a valid directory is selected. The dialog compares the destination bucket with the source bucket and passes `doDeleteSource` to `protectedThunks.moveOrCopy`. Use Move within the source bucket and Copy to another bucket, keeping the sources. Use the singular label for one item and the plural for multiple items. Retain the checks against moving onto the source or inside a source directory.
- Manual path entry accepts any bucket in the active profile. Show an empty state when no directory bookmarks exist.
- The UI loader initializes the controller. Its `mainView` supplies bookmark groups, breadcrumbs, directories, input values, validation, loading/error state, and button availability.
- UI callbacks only signal controller thunks. The shared component has no asynchronous props, fetching effects, navigation state, or destination validation logic.
- The controller owns requests and draft prefixes, ignores responses from superseded requests or closed dialogs, and closes on profile changes. Confirmation delegates to the existing explorer move thunk.
- Storybook uses view-model snapshots and callback assertions. Workflow and concurrency behavior are covered by the controller's core tests.
