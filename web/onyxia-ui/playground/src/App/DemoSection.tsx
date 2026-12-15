import type { ReactNode } from "react";
import { tss } from "~/ui-toolkit";

export function DemoSection(props: {
    id: string;
    title: string;
    description: string;
    children: ReactNode;
}) {
    const { id, title, description, children } = props;
    const { classes } = useStyles();

    return (
        <section
            id={id}
            aria-labelledby={`${id}-title`}
            className={classes.root}
        >
            <h2 id={`${id}-title`} className={classes.title}>
                {title}
            </h2>
            <p className={classes.description}>{description}</p>
            {children}
        </section>
    );
}

const useStyles = tss.withName({ DemoSection }).create(({ theme }) => ({
    root: {
        minWidth: 0,
        padding: theme.spacing(4),
        borderRadius: theme.spacing(2),
        border: `1px solid ${theme.colors.useCases.borders["border-neutral-primary"]}`,
        backgroundColor: theme.colors.useCases.surface["surface-primary"],
    },
    title: {
        ...theme.typography.variants["section heading"].style,
        margin: 0,
    },
    description: {
        ...theme.typography.variants["body 1"].style,
        marginTop: theme.spacing(2),
        marginBottom: theme.spacing(3),
        color: theme.colors.useCases.contents["content-secondary"],
    },
}));
