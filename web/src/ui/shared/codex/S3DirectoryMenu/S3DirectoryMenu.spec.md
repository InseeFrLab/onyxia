# S3DirectoryMenu

## Purpose

A popup for the actions available on the current S3 directory. It follows the
Figma directory-menu layout while reusing the application's icons, typography,
surface colors, and shadows in both light and dark themes.

## Contract

- `className?: string` styles the menu paper and takes precedence over internal styles.
- `id: string` identifies the menu list.
- `labelledBy: string` identifies the breadcrumb button that labels the menu.
- `anchorEl: HTMLElement | null` positions the popup below the current breadcrumb;
  `null` closes it. The popup is portalled so the bar cannot clip it.
- `onClose: () => void` requests dismissal. The parent controls the anchor.
- `actionGroups: S3DirectoryMenuAction[][]` supplies translated actions in display
  order. Each action has a stable, unique `id`, `label`, existing `Icon`-compatible
  `icon`, and `onClick: (() => void) | undefined`. A submenu item instead supplies
  `actions: S3DirectoryMenuAction[]`; nesting is limited to one level.

## Rendering and interaction

- Empty groups and submenus are omitted. A divider separates consecutive nonempty groups;
  there are no leading, trailing, or doubled dividers.
- An undefined callback displays a disabled item. Omitted actions do not appear.
- Activating an enabled item requests closure, then calls its callback exactly once.
- Opening or dismissing the menu never invokes an action.
- Escape, Tab, and outside clicks dismiss the popup. Keyboard arrows and typeahead
  navigate enabled items; Enter/Space activate them. Focus returns to the anchor
  when dismissed, using MUI's menu behavior.
- A submenu has a folder icon and trailing chevron. Hover, click, Enter, Space, or
  ArrowRight opens it beside its parent item. It flips to fit the viewport.
  ArrowLeft or Escape returns focus to the parent item; Tab closes both menus.
  Selecting a submenu action closes both menus and invokes its callback once.
  Keyboard opening focuses the first enabled child and skips disabled children.
- Rows have a leading 16px icon, a text label, rounded hover/focus styling, and a
  minimum height of 32px. The 300px-wide paper has 8px padding, a 12px radius, and
  fits within the viewport; long translated labels wrap.

## Ownership and integration

The component owns no S3 operations, clipboard writes, policy decisions, routing,
or dialogs. `S3UriBar` supplies these groups in order: copy/bookmark,
policy/share, Organize (create folder/move/rename/duplicate), upload/request files,
download, and delete. The parent owns ZIP downloads and deletion confirmation.
Unavailable share/request/policy actions are absent; read-only bookmarks and
disabled upload/create actions remain disabled. Bucket roots omit move, rename,
duplicate, and delete.

Only Copy S3 URI, bookmark, and Edit S3 URI remain in the trailing toolbar.
Access policy, create folder, upload, request files, and share are available in
this menu. `S3UriBar` owns the trigger and closes this menu when its URI, editing
mode, or copy-feedback display changes.

## Stories

- `Default`: existing directory actions and no unimplemented actions.
- `PublicAndBookmarked`: current policy and bookmark labels/icons.
- `RestrictedActions`: disabled actions, omitted groups, and dividers.
- `KeyboardNavigation`: opening, disabled-item skipping, Escape, and focus restoration.
- `SelectAction`: one callback invocation and closure.
