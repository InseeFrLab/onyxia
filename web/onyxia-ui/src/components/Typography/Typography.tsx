import {
    memo,
    forwardRef,
    createElement,
    type ComponentProps,
    type ReactNode,
    type HTMLAttributes,
    type RefAttributes,
} from "react";
import { assert, type Equals } from "tsafe/assert";
import { objectKeys } from "tsafe/objectKeys";
import { tss } from "../../lib/tss.js";
import type * as t from "../../lib/typography.js";

export type TypographyProps = {
    className?: string;
    typo: t.Typography.UseCaseName;
    children: ReactNode;
    htmlComponent?: keyof HTMLElementTagNameMap;
    componentProps?: ComponentProps<keyof HTMLElementTagNameMap>;
    fixedSize?: {
        content: string;
        fontWeight: number;
    };
};

/**
 * Renders a responsive typography use case with its default HTML element.
 * Color is inherited; customize it with a class from your theme-aware styles.
 * Use `htmlComponent` to change semantics without changing the typography.
 *
 * `fixedSize` reserves space for the supplied content and font weight using an
 * invisible pseudo-element, so changing a label need not shift its neighbors.
 * Equivalent `fixedSize` objects are compared by value when memoizing renders.
 *
 * @example
 * <Typography typo="heading/xl" htmlComponent="h1">My page</Typography>
 * <Typography typo="copy/md" className={classes.secondary}>Description</Typography>
 * <Typography typo="button/md" fixedSize={{ content: "Saving…", fontWeight: 700 }}>
 *     {isSaving ? "Saving…" : "Save"}
 * </Typography>
 */
export const Typography = memo(
    forwardRef<HTMLElement, TypographyProps>((props, ref) => {
        const {
            className,
            children,
            typo,
            htmlComponent,
            componentProps = {},
            fixedSize,
            ...rest
        } = props;

        assert<Equals<typeof rest, {}>>();

        const { classes, cx, theme } = useStyles({ typo, fixedSize });

        return createElement<
            HTMLAttributes<HTMLElement> & RefAttributes<HTMLElement>
        >(
            htmlComponent ?? theme.typography.useCases[typo].htmlComponent,
            {
                ...componentProps,
                className: cx(
                    classes.root,
                    componentProps.className,
                    className,
                ),
                ref,
                ...rest,
            },
            children,
        );
    }),
    (previous, next) => {
        const { fixedSize: previousFixedSize, ...previousRest } = previous;
        const { fixedSize: nextFixedSize, ...nextRest } = next;

        // Keep React's shallow comparison for everything else, including callbacks.
        return (
            (Object.is(previousFixedSize, nextFixedSize) ||
                (previousFixedSize !== undefined &&
                    nextFixedSize !== undefined &&
                    Object.is(
                        previousFixedSize.content,
                        nextFixedSize.content,
                    ) &&
                    Object.is(
                        previousFixedSize.fontWeight,
                        nextFixedSize.fontWeight,
                    ))) &&
            objectKeys(previousRest).length === objectKeys(nextRest).length &&
            objectKeys(previousRest).every(
                key =>
                    Object.prototype.hasOwnProperty.call(nextRest, key) &&
                    Object.is(previousRest[key], nextRest[key]),
            )
        );
    },
);

Typography.displayName = "Typography";

const useStyles = tss
    .withName("Typography")
    .withParams<Pick<TypographyProps, "typo" | "fixedSize">>()
    .create(({ theme, typo, fixedSize }) => ({
        root: {
            ...theme.typography.useCases[typo].style,
            padding: 0,
            margin: 0,
            ...(fixedSize === undefined
                ? {}
                : {
                      display: "inline-flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "space-between",
                      "&::after": {
                          content: JSON.stringify(fixedSize.content),
                          height: 0,
                          visibility: "hidden",
                          overflow: "hidden",
                          userSelect: "none",
                          pointerEvents: "none",
                          fontWeight: fixedSize.fontWeight,
                          "@media speech": { display: "none" },
                      },
                  }),
        },
    }));
