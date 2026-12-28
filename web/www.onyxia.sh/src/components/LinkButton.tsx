import type { ReactNode } from "react";
import { Typography } from "onyxia-ui/Typography";
import { tss } from "#/ui-toolkit";

type Props = {
    className?: string;
    href: string;
    /** Default: "primary" */
    variant?: "primary" | "secondary";
    children: ReactNode;
};

/** A link that looks like a button. Links to other sites open in a new tab. */
export function LinkButton(props: Props) {
    const { className, href, variant = "primary", children } = props;
    const { classes, cx } = useStyles({ variant });

    const isExternal = /^https?:\/\//.test(href);

    return (
        <a
            className={cx(classes.root, className)}
            href={href}
            {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
            <Typography typo="button/md" htmlComponent="span">
                {children}
            </Typography>
        </a>
    );
}

const useStyles = tss
    .withName({ LinkButton })
    .withParams<{ variant: "primary" | "secondary" }>()
    .create(({ theme, variant }) => {
        const { surface, contents, borders } = theme.colors.useCases;

        return {
            root: {
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                textDecoration: "none",
                borderRadius: theme.spacing(2),
                ...theme.spacing.topBottom("padding", 3),
                ...theme.spacing.leftRight("padding", 5),
                border: "1px solid transparent",
                ...(() => {
                    switch (variant) {
                        case "primary":
                            return {
                                backgroundColor: surface["surface-action-primary"],
                                color: contents["content-inverse"],
                                "&:hover": {
                                    backgroundColor:
                                        surface["surface-action-primary-hover"]
                                },
                                "&:active": {
                                    backgroundColor:
                                        surface["surface-action-primary-pressed"]
                                }
                            };
                        case "secondary":
                            return {
                                backgroundColor: "transparent",
                                color: contents["content-primary"],
                                borderColor: borders["border-neutral-high"],
                                "&:hover": {
                                    backgroundColor: surface["surface-hover"]
                                }
                            };
                    }
                })(),
                "&:focus-visible": {
                    outline: `2px solid ${borders["border-focus"]}`,
                    outlineOffset: 2
                }
            }
        };
    });
