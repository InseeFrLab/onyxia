# S3SubProfileForm

`S3SubProfileForm` is a controlled, presentational component for creating an S3 sub-profile:
a profile that assumes the same STS role as its parent but with a session policy restricting
access to a subset of locations.

## Responsibilities

- Render the name of the parent profile the sub-profile is derived from.
- Render an editable profile name field.
- Render one row per candidate location (the parent's bookmarks) with a segmented control
  to pick `none`, `read` or `read-write`.
- Resolve localized display names; show the S3 URI as secondary text when a display name is set.
- Forward every change through `profileName.onChange` and `onAccessChange`.
- Show the profile name error only after the field lost focus or after an invalid submit.
- Show `"too many locations"` immediately; show `"no location selected"` only after an invalid submit.
- Keep the submit button enabled initially when `onSubmit` is undefined; after an invalid submit,
  disable it until the parent provides `onSubmit`.

## Non-Responsibilities

- It does not validate values nor build the IAM policy.
- It does not persist the sub-profile.
