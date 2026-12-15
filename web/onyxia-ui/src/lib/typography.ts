import type { TypographyOptions as MuiTypographyOptions } from "@mui/material/styles/createTypography";
import { breakpointsValues } from "./breakpoints.js";
import { objectKeys } from "tsafe/objectKeys";

const srcRecord = {
    "display heading": {
        htmlComponent: "h1",
        fontWeight: 700,
        sizes: {
            xl: {
                fontSizeRem: 2.8,
                lineHeightRem: 3.25,
            },
            lg: {
                fontSizeRem: 2.25,
                lineHeightRem: 2.5,
            },
            sm: {
                fontSizeRem: 1.75,
                lineHeightRem: 2.5,
            },
        },
    },
    "page heading": {
        htmlComponent: "h2",
        fontWeight: 700,
        sizes: {
            xl: {
                fontSizeRem: 2.25,
                lineHeightRem: 2.5,
            },
            lg: {
                fontSizeRem: 1.75,
                lineHeightRem: 2.25,
            },
            sm: {
                fontSizeRem: 1.125,
                lineHeightRem: 1.25,
            },
        },
    },
    subtitle: {
        htmlComponent: "h3",
        fontWeight: 400,
        sizes: {
            xl: {
                fontSizeRem: 1.75,
                lineHeightRem: 2.25,
            },
            lg: {
                fontSizeRem: 1.5,
                lineHeightRem: 2,
            },
            sm: {
                fontSizeRem: 1,
                lineHeightRem: 1.475,
            },
        },
    },
    "section heading": {
        htmlComponent: "h4",
        fontWeight: 700,
        sizes: {
            xl: {
                fontSizeRem: 1.5,
                lineHeightRem: 2,
            },
            lg: {
                fontSizeRem: 1.25,
                lineHeightRem: 1.7,
            },
            sm: {
                fontSizeRem: 0.875,
                lineHeightRem: 1.28,
            },
        },
    },
    "object heading": {
        htmlComponent: "h5",
        fontWeight: 600,
        sizes: {
            xl: {
                fontSizeRem: 1.25,
                lineHeightRem: 1.7,
            },
            lg: {
                fontSizeRem: 1.125,
                lineHeightRem: 1.25,
            },
            sm: {
                fontSizeRem: 0.875,
                lineHeightRem: 1.28,
            },
        },
    },
    "navigation label": {
        htmlComponent: "h5",
        fontWeight: 500,
        sizes: {
            xl: {
                fontSizeRem: 1.25,
                lineHeightRem: 1.7,
            },
            lg: {
                fontSizeRem: 1.125,
                lineHeightRem: 1.25,
            },
            sm: {
                fontSizeRem: 0.875,
                lineHeightRem: 1.28,
            },
        },
    },
    "label 1": {
        htmlComponent: "h6",
        fontWeight: 500,
        sizes: {
            xl: {
                fontSizeRem: 1,
                lineHeightRem: 1.475,
            },
            lg: {
                fontSizeRem: 0.875,
                lineHeightRem: 1.28,
            },
            sm: {
                fontSizeRem: 0.75,
                lineHeightRem: 1,
            },
        },
    },
    "label 2": {
        htmlComponent: "h6",
        fontWeight: 500,
        sizes: {
            xl: {
                fontSizeRem: 0.875,
                lineHeightRem: 1.28,
            },
            lg: {
                fontSizeRem: 0.75,
                lineHeightRem: 1,
            },
            sm: {
                fontSizeRem: 0.625,
                lineHeightRem: 0.69,
            },
        },
    },
    "body 1": {
        htmlComponent: "p",
        fontWeight: 400,
        sizes: {
            xl: {
                fontSizeRem: 1,
                lineHeightRem: 1.475,
            },
            lg: {
                fontSizeRem: 0.875,
                lineHeightRem: 1.28,
            },
            sm: {
                fontSizeRem: 0.75,
                lineHeightRem: 1,
            },
        },
    },
    "body 2": {
        htmlComponent: "p",
        fontWeight: 400,
        sizes: {
            xl: {
                fontSizeRem: 0.875,
                lineHeightRem: 1.28,
            },
            lg: {
                fontSizeRem: 0.75,
                lineHeightRem: 1,
            },
            sm: {
                fontSizeRem: 0.625,
                lineHeightRem: 0.69,
            },
        },
    },
    "body 3": {
        htmlComponent: "p",
        fontWeight: 400,
        sizes: {
            xl: {
                fontSizeRem: 0.875,
                lineHeightRem: 1.28,
            },
            lg: {
                fontSizeRem: 0.75,
                lineHeightRem: 1,
            },
            sm: {
                fontSizeRem: 0.625,
                lineHeightRem: 0.69,
            },
        },
    },
    caption: {
        htmlComponent: "p",
        fontWeight: 400,
        sizes: {
            xl: {
                fontSizeRem: 0.75,
                lineHeightRem: 1,
            },
            lg: {
                fontSizeRem: 0.625,
                lineHeightRem: 0.69,
            },
            sm: {
                fontSizeRem: 0.45,
                lineHeightRem: 0.75,
            },
        },
    },
} satisfies Record<
    string,
    {
        htmlComponent: keyof HTMLElementTagNameMap;
        fontWeight: 400 | 500 | 600 | 700;
        sizes: Record<
            "xl" | "lg" | "sm",
            {
                fontSizeRem: number;
                lineHeightRem: number;
            }
        >;
    }
>;

export type Typography = {
    rootFontSizePx: number;
    fontFamily: string;
    variants: Record<
        Typography.VariantName,
        {
            htmlComponent: Typography.HtmlComponent;
            style: Typography.Style;
        }
    >;
};

export namespace Typography {
    export type VariantName = keyof typeof srcRecord;
    export type HtmlComponent =
        (typeof srcRecord)[keyof typeof srcRecord]["htmlComponent"];
    export type FontWeight =
        (typeof srcRecord)[keyof typeof srcRecord]["fontWeight"];
    export type Style = {
        fontWeight: FontWeight;
        fontSize: `${number}px`;
        lineHeight: `${number}px`;
    };
}

function getScreenSizeName(
    windowInnerWidth: number,
): keyof (typeof srcRecord)[keyof typeof srcRecord]["sizes"] {
    if (windowInnerWidth >= breakpointsValues.xl) {
        return "xl";
    }

    if (windowInnerWidth >= breakpointsValues.lg) {
        return "lg";
    }

    return "sm";
}

export function createTypography(params: {
    fontFamily: string;
    windowInnerWidth: number;
    rootFontSizePx: number;
}): Typography {
    const { fontFamily, windowInnerWidth, rootFontSizePx } = params;

    const remToPx = (valueRem: number): `${number}px` =>
        `${valueRem * rootFontSizePx}px`;

    const typography: Typography = {
        fontFamily,
        rootFontSizePx,
        variants: {} as any,
    };

    objectKeys(srcRecord).forEach(
        variantName =>
            (typography.variants[variantName] = {
                htmlComponent: srcRecord[variantName].htmlComponent,
                style: (() => {
                    const { fontSizeRem, lineHeightRem } =
                        srcRecord[variantName].sizes[
                            getScreenSizeName(windowInnerWidth)
                        ];

                    return {
                        fontWeight: srcRecord[variantName].fontWeight,
                        fontSize: remToPx(fontSizeRem),
                        lineHeight: remToPx(lineHeightRem),
                    };
                })(),
            }),
    );

    return typography;
}

export function createMuiTypographyOptions(params: {
    typography: Typography;
}): MuiTypographyOptions {
    const { typography } = params;
    return {
        fontFamily: typography.fontFamily,
        fontWeightRegular: 400 satisfies Typography.FontWeight,
        fontWeightMedium: 500 satisfies Typography.FontWeight,
        h1: typography.variants["display heading"].style,
        h2: typography.variants["page heading"].style,
        h3: typography.variants["subtitle"].style,
        h4: typography.variants["section heading"].style,
        h5: typography.variants["object heading"].style,
        h6: typography.variants["navigation label"].style,
        subtitle1: typography.variants["label 1"].style,
        subtitle2: typography.variants["body 2"].style,
        body1: typography.variants["body 1"].style,
        body2: typography.variants["body 2"].style,
        caption: typography.variants["caption"].style,
        button: typography.variants["label 1"].style,
    };
}
