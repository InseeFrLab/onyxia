import * as React from "react";
import type { Meta, ReactRenderer } from "@storybook/react";
import type { AnnotatedStoryFn, InputType } from "storybook/internal/types";
import { useMemo } from "react";
import { useTheme } from "../../lib/index.js";
import { id } from "tsafe/id";
import { GlobalStyles } from "tss-react";
import { useWindowInnerSize } from "powerhooks/useWindowInnerSize";
import type { ReactComponent } from "../ReactComponent.js";
import { OnyxiaUi } from "./theme.js";
import { Text } from "../../legacy-components/Text/Text.js";
import { getIsDarkModeEnabledOsDefault } from "../getIsDarkModeEnabledOsDefault.js";
import { assert, type Equals, is } from "tsafe/assert";

export function getStoryFactory<Props extends Record<string, any>>(params: {
    wrappedComponent: Record<string, ReactComponent<Props>>;
    /** https://storybook.js.org/docs/react/essentials/controls */
    argTypes?: Partial<Record<keyof Props, InputType>>;
    defaultWidth?: number;
}) {
    const { wrappedComponent, argTypes = {}, defaultWidth } = params;

    const Component: any = Object.entries(wrappedComponent).map(
        ([, component]) => component,
    )[0];

    function ScreenSize() {
        const { windowInnerWidth } = useWindowInnerSize();
        const { breakpointValues } = useTheme();

        const range = useMemo(() => {
            if (windowInnerWidth >= breakpointValues["xl"]) {
                return "xl-∞";
            }

            if (windowInnerWidth >= breakpointValues["lg"]) {
                return "lg-xl";
            }

            if (windowInnerWidth >= breakpointValues["md"]) {
                return "md-lg";
            }

            if (windowInnerWidth >= breakpointValues["sm"]) {
                return "sm-md";
            }

            return "0-sm";
        }, [windowInnerWidth, breakpointValues]);

        return (
            <Text typo="body 1">
                {windowInnerWidth}px width: {range}
            </Text>
        );
    }

    type ReservedProps = {
        darkMode: boolean;
        width: number;
    };

    const reservedPropsName = ["darkMode", "width"] as const;

    assert<Equals<keyof ReservedProps, (typeof reservedPropsName)[number]>>();

    const Template: AnnotatedStoryFn<
        ReactRenderer,
        Props & ReservedProps
    > = props => {
        const { darkMode, width, ...componentProps } = props;

        assert(
            Object.keys(componentProps).every(
                key => !id<readonly string[]>(reservedPropsName).includes(key),
            ),
        );
        assert(is<Props>(componentProps));

        return (
            <OnyxiaUi darkMode={darkMode}>
                <ContextualizedTemplate
                    width={width}
                    componentProps={componentProps}
                />
            </OnyxiaUi>
        );
    };

    const ContextualizedTemplate = ({
        width,
        componentProps,
    }: {
        componentProps: Props;
        width: number;
    }) => {
        const theme = useTheme();

        return (
            <>
                <GlobalStyles
                    styles={{
                        body: {
                            padding: `0 !important`,
                            backgroundColor: `${theme.legacy.colors.useCases.surfaces.surface1} !important`,
                        },
                        ".MuiScopedCssBaseline-root": {
                            padding: theme.spacing(4),
                        },
                    }}
                />
                <ScreenSize />
                <div
                    style={{
                        width: width || undefined,
                        border: `1px dashed ${theme.legacy.colors.useCases.typography.textTertiary}`,
                        display: "inline-block",
                    }}
                >
                    <Component {...componentProps} />
                </div>
            </>
        );
    };

    function getStory(props: Props): typeof Template {
        const out = Template.bind({});

        out.args = {
            darkMode: getIsDarkModeEnabledOsDefault(),
            width: defaultWidth ?? 0,
            ...props,
        };

        return out;
    }

    return {
        meta: id<Meta>({
            component: Component,
            argTypes: {
                width: {
                    control: {
                        type: "range",
                        min: 0,
                        max: 1920,
                        step: 1,
                    },
                },
                ...argTypes,
            },
        }),
        getStory,
    };
}

export function logCallbacks<T extends string>(
    propertyNames: readonly T[],
): Record<T, () => void> {
    const out: Record<T, () => void> = id<Record<string, never>>({});

    propertyNames.forEach(
        propertyName =>
            (out[propertyName] = console.log.bind(console, propertyName)),
    );

    return out;
}
