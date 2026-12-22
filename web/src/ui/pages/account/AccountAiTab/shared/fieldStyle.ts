import type { Theme } from "onyxia-ui";

/**
 * The look shared by every field of the AI providers tab (Figma's "CodeFrame").
 * No height is set: it follows from the padding and the line height of the content.
 */
export function getFieldStyle(params: { theme: Theme }) {
    const { theme } = params;

    return {
        frame: {
            boxSizing: "border-box",
            borderRadius: theme.legacy.spacing(2),
            border: "2px solid transparent",
            backgroundColor: theme.legacy.colors.useCases.surfaces.background,
            color: theme.legacy.colors.useCases.typography.textPrimary,
            transition: "background-color 160ms ease, border-color 160ms ease"
        },
        padding: {
            paddingTop: theme.legacy.spacing(2),
            paddingBottom: theme.legacy.spacing(2),
            paddingLeft: theme.legacy.spacing(2.5),
            paddingRight: theme.legacy.spacing(2.5)
        },
        frame_hover: {
            backgroundColor: theme.legacy.colors.useCases.surfaces.surface2
        },
        frame_focused: {
            borderColor: theme.legacy.colors.useCases.buttons.actionActive
        },
        frame_error: {
            borderColor: theme.legacy.colors.useCases.alertSeverity.error.main
        },
        frame_readOnly: {
            // NOTE: Not surface2: in dark mode it is darker than the card, the border would not show
            borderColor: theme.legacy.colors.useCases.surfaces.surface3,
            backgroundColor: "transparent"
        },
        /**
         * For a button or a chip inside a field: it overlaps the padding of the field
         * instead of making it taller, so that every field has the height of a line.
         */
        embeddedControl: {
            marginTop: -theme.legacy.spacing(2),
            marginBottom: -theme.legacy.spacing(2)
        },
        placeholder: {
            ...theme.legacy.typography.variants["body 1"].style,
            color: theme.legacy.colors.useCases.typography.textSecondary,
            opacity: 1
        },
        /** The dropdown of a select or an autocomplete */
        menuPaper: {
            marginTop: theme.legacy.spacing(1),
            borderRadius: theme.legacy.spacing(2.5),
            backgroundColor: theme.legacy.colors.useCases.surfaces.surface1,
            backgroundImage: "none",
            boxShadow: theme.shadows[2]
        },
        /** A pill, whatever its height */
        pill: {
            borderRadius: 9999
        }
    } as const;
}
