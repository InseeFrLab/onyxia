import type { ReactNode } from "react";
import { tss } from "#/ui-toolkit";

type Props = {
    className?: string;
    id?: string;
    children: ReactNode;
};

/** A top level block of a page: centered, with the page's max width and side padding. */
export function PageSection(props: Props) {
    const { className, id, children } = props;
    const { classes, cx } = useStyles();

    return (
        <section id={id} className={cx(classes.root, className)}>
            {children}
        </section>
    );
}

const useStyles = tss.withName({ PageSection }).create(({ theme }) => ({
    root: {
        boxSizing: "border-box",
        width: "100%",
        maxWidth: 1250,
        margin: "0 auto",
        ...theme.spacing.leftRight("padding", 6),
        ...theme.spacing.topBottom("padding", 10)
    }
}));
