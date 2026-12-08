# S3SubProfileForm

`S3SubProfileForm` is a controlled, presentational component for creating or editing an S3
sub-profile: a profile that assumes the same STS role as its parent but with a session policy
restricting what it can access.

## Responsibilities

- Render the name of the parent profile the sub-profile is derived from.
- Render the profile name field; in `edit` mode it is disabled (the name identifies the bookmarks).
- Offer a `Simple` / `JSON (advanced)` switch in the permissions header.
- Simple tab:
    - a "read everything the parent can read" checkbox;
    - the list of granted locations, each with a `read` / `read-write` segmented control and a
      remove button;
    - a single combobox to add a location: it suggests the parent's bookmarks, offers
      "Add <typed path>" when the typed path is valid (`newGrant.isAddable`), adds on Enter
      (without submitting the form), and has a folder icon opening a picker rooted at those
      bookmarks.
- JSON tab: a textarea with the session policy, a validity message and a `length / maxLength`
  counter. Editing it turns the policy into a custom one.
- When the policy is custom, the Simple tab only shows a notice with a "Reset to simple mode"
  action (`policy.onCustomJsonChange(undefined)`). A custom policy opens on the JSON tab.
- Warn on a grant the parent can't access (`parentAccess: "not accessible"`); nothing is shown
  while it is being checked.
- Show the profile name error only after the field lost focus or after an invalid submit.
- Show `"policy too long"` immediately; show `"no permission"` only after an invalid submit.
- In `edit` mode, ask for confirmation before submitting: services already launched keep their
  previous permissions until their credentials expire.
- Keep the submit button enabled initially when `onSubmit` is undefined; after an invalid submit,
  disable it until the parent provides `onSubmit`.

## Non-Responsibilities

- It does not validate values, parse locations nor build the IAM policy.
- It does not list folders itself, it calls `onListSubFolders`.
- It does not persist the sub-profile.
