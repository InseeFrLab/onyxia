# S3FileOperationDestinationDialog

## Intent

A core-independent view of the move destination browser, matching the Figma move dialog.

## Contract

The caller supplies the complete view model: bookmark groups, directory rows, breadcrumbs, input values and validity, loading and error states, and action availability. Callbacks are synchronous interaction signals. The component performs no fetching, navigation state management, or destination validation. `className` overrides the root styling.

`MoveDialog` initializes `s3MoveDialogUiController` through its loader, subscribes to `mainView`, and forwards signals to its thunks. The controller owns the behavior below and delegates confirmed transfers to `s3ExplorerUiController`. Same-bucket selections move; a selection crossing a bucket boundary copies every item without deleting any source. The dialog title, confirmation button, conflict dialogs, and progress panel reflect this mode. Confirmation labels use the singular for one item and plural otherwise.

## Behavior

- Start with directory bookmarks from all buckets in the active profile, grouped into bookmarks and storage locations. Home returns to this entry point.
- Navigate through folder rows, parent-folder controls, or clickable breadcrumbs.
- Edit a complete S3 URI in any bucket; Enter or Go applies it.
- Preserve literal S3 key characters, repeated delimiters, spaces, and percent signs.
- Disable confirmation while editing, loading, creating a prefix, listing an inaccessible destination, or targeting a source itself/its descendants.
- Ignore responses from obsolete directory requests and requests resolved after closing.
- Show loading, empty, and error states, with a retry action.
- Create new prefixes virtually, matching the explorer's existing directory convention. Objects are created only when the operation runs.
- Folder creation rejects empty names, duplicate directory names, and path separators.
- Keep the folder-name guidance visible while the form is open. It uses neutral text for empty or valid names and turns red for a path separator or an existing directory. Empty names still disable Create. The guidance occupies the same space in every validation state.
- Close and Escape cancel without invoking `onConfirm`.

## Storybook

Bookmark entry point, loading, empty, error, long paths, folder navigation, URI editing, invalid destinations, and prefix creation. Interaction stories verify emitted signals and disabled states. Core tests cover filtering, validation, asynchronous requests, and workflow transitions.
