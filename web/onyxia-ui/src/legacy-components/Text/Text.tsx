import { memo, forwardRef, createElement, type ComponentProps } from "react";
import { assert, type Equals } from "tsafe/assert";
import { tss } from "../../lib/tss.js";
import { symToStr } from "tsafe/symToStr";
import type { LegacyTypography } from "../../lib/typography.legacy.js";

export type TextProps = {
    className?: string;
    typo: LegacyTypography.VariantName;
    color?: "primary" | "secondary" | "disabled" | "focus";
    children: React.ReactNode;
    htmlComponent?: keyof HTMLElementTagNameMap;
    componentProps?: ComponentProps<keyof HTMLElementTagNameMap>;

    fixedSize_enabled?: boolean;
    fixedSize_content?: string;
    fixedSize_fontWeight?: number;
};

export const Text = memo(
    forwardRef<any, TextProps>((props, ref) => {
        const {
            className,
            children,
            typo,
            color = "primary",
            htmlComponent,
            componentProps = {},
            fixedSize_enabled = false,
            fixedSize_content,
            fixedSize_fontWeight,
            //For the forwarding, rest should be empty (typewise)
            ...rest
        } = props;

        //For the forwarding, rest should be empty (typewise),
        assert<Equals<typeof rest, {}>>();

        const { classes, cx, theme } = useStyles({
            typo,
            color,
            fixedSize_enabled,
            fixedSize_content,
            fixedSize_fontWeight,
            children:
                typeof children === "string" ? (children as string) : undefined,
        });

        return createElement(
            htmlComponent ??
                theme.legacy.typography.variants[typo].htmlComponent,
            {
                className: cx(classes.root, className),
                ref,
                ...componentProps,
                ...rest,
            },
            children,
        );
    }),
);

Text.displayName = symToStr({ Text });

const useStyles = tss
    //.withName({ Text })
    .withParams<
        {
            color: NonNullable<TextProps["color"]>;
            children: string | undefined;
        } & Pick<
            TextProps,
            | "typo"
            | "fixedSize_enabled"
            | "fixedSize_content"
            | "fixedSize_fontWeight"
        >
    >()
    .create(
        ({
            theme,
            typo,
            color,
            fixedSize_enabled,
            fixedSize_fontWeight,
            fixedSize_content,
            children,
        }) => ({
            root: {
                ...theme.legacy.typography.variants[typo].style,
                color: theme.legacy.colors.useCases.typography[
                    (() => {
                        switch (color) {
                            case "primary":
                                return "textPrimary";
                            case "secondary":
                                return "textSecondary";
                            case "disabled":
                                return "textDisabled";
                            case "focus":
                                return "textFocus";
                        }
                    })()
                ],
                padding: 0,
                margin: 0,
                ...(!fixedSize_enabled
                    ? {}
                    : {
                          display: "inline-flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "space-between",
                          "&::after": {
                              content: fixedSize_content
                                  ? `"${fixedSize_content}"`
                                  : (assert(children !== undefined),
                                    `"${children}_"`),
                              height: 0,
                              visibility: "hidden",
                              overflow: "hidden",
                              userSelect: "none",
                              pointerEvents: "none",
                              fontWeight: fixedSize_fontWeight,
                              "@media speech": {
                                  display: "none",
                              },
                          },
                      }),
            },
        }),
    );
