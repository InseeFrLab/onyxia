import {
    forwardRef,
    useEffect,
    useMemo,
    useState,
    memo,
    type SVGProps,
} from "react";
import memoize from "memoizee";
import { symToStr } from "tsafe/symToStr";
import {
    LazySvg,
    fetchSvgAsHTMLElement,
    type LazySvgProps,
} from "../../../tools/LazySvg.js";
import { tss, useStyles as useTheme } from "../../../lib/tss.js";
import { assert, type Equals } from "tsafe/assert";
import {
    type ThemedAssetUrl,
    useResolveThemedAssetUrl,
    resolveThemedAssetUrl,
} from "../../../lib/ThemedAssetUrl.js";
import type { Theme } from "../../../lib/theme.js";

type SvgTheme = Pick<Theme, "isDarkModeEnabled"> & {
    colors: Pick<Theme["colors"], "palette" | "useCases">;
    legacy: {
        colors: Pick<Theme["legacy"]["colors"], "palette" | "useCases">;
    };
};

/**
 * SVG element props plus a URL, optionally with separate light/dark assets.
 * Children come from the fetched SVG; color classes are described on ThemedSvg.
 *
 * @example
 * const props: ThemedSvgProps = {
 *     svgUrl: { light: "/logo-light.svg", dark: "/logo-dark.svg" },
 *     width: 120,
 *     "aria-label": "Logo",
 * };
 * <ThemedSvg {...props} />
 */
export type ThemedSvgProps = Omit<SVGProps<SVGSVGElement>, "ref"> & {
    svgUrl: ThemedAssetUrl;
};

assert<Equals<Omit<ThemedSvgProps, "svgUrl">, Omit<LazySvgProps, "svgUrl">>>();

/**
 * Fetches an SVG and renders it inline, recoloring its root and descendants.
 *
 * Color classes resolve dynamically against the theme, at any nesting depth:
 * fill:theme.colors.useCases.surface['surface-primary']
 * stroke:theme.colors.palette.accent.primary["primary-600"]
 *
 * Dot notation and quoted bracket notation can be mixed; paths cannot contain
 * whitespace. Paths are read as properties, never evaluated as JavaScript.
 * Unresolved paths leave the SVG's fallback colors unchanged.
 *
 * Existing onyxia-fill/stroke-palette/useCases-* classes continue to resolve
 * against theme.legacy.colors. A modern class takes precedence over a legacy
 * class for the same attribute on the same element.
 *
 * @example
 * // In /logo.svg:
 * // <svg class="onyxia-fill-useCases-typography-textFocus" fill="#FF562C">...</svg>
 * <ThemedSvg svgUrl="/logo.svg" width={120} />
 *
 * @example
 * // In /panel.svg:
 * // <path class="fill:theme.colors.useCases.surface['surface-primary']" ... />
 * <ThemedSvg
 *     svgUrl={{ light: "/panel.svg", dark: "/panel-dark.svg" }}
 *     aria-label="Panel"
 * />
 */
export const ThemedSvg = memo(
    forwardRef<SVGSVGElement, ThemedSvgProps>((props, ref) => {
        const { className, svgUrl, ...rest } = props;
        const { resolveThemedAssetUrl } = useResolveThemedAssetUrl();
        const resolvedUrl = resolveThemedAssetUrl(svgUrl);
        const [asset, setAsset] = useState<
            { url: string; classNames: string[] } | undefined
        >();

        useEffect(() => {
            let isActive = true;

            // LazySvg uses the same fetch cache, so this does not fetch twice.
            fetchSvgAsHTMLElement(resolvedUrl)
                .then(svg => {
                    if (isActive && svg !== undefined) {
                        setAsset({
                            url: resolvedUrl,
                            classNames: getSvgClassNames(svg),
                        });
                    }
                })
                .catch(error => {
                    if (isActive) {
                        console.warn(String(error));
                    }
                });

            return () => {
                isActive = false;
            };
        }, [resolvedUrl]);

        const classNames = useMemo(
            () => [
                ...(asset?.url === resolvedUrl ? asset.classNames : []),
                ...(className?.split(/\s+/).filter(Boolean) ?? []),
            ],
            [asset, resolvedUrl, className],
        );
        const { classes, cx } = useStyles({ classNames });

        return (
            <LazySvg
                {...rest}
                ref={ref}
                svgUrl={resolvedUrl}
                className={cx(classes.root, className)}
            />
        );
    }),
);

ThemedSvg.displayName = symToStr({ ThemedSvg });

/**
 * Creates a reusable ThemedSvg component with a fixed URL or light/dark URL pair.
 * Repeated calls with the same argument reuse the component. SVG props and refs
 * are forwarded, and both modern and legacy color classes are supported.
 *
 * @example
 * const Logo = createThemedSvg("/logo.svg");
 * // Inside a component:
 * <Logo width={120} aria-label="Logo" />
 */
export const createThemedSvg = memoize((svgUrl: ThemedAssetUrl) => {
    const ThemedSvgWithUrl = forwardRef<
        SVGSVGElement,
        Omit<ThemedSvgProps, "svgUrl">
    >((props, ref) => <ThemedSvg {...props} svgUrl={svgUrl} ref={ref} />);

    ThemedSvgWithUrl.displayName = symToStr({ ThemedSvg });
    return ThemedSvgWithUrl;
});

const useStyles = tss
    .withParams<{ classNames: string[] }>()
    .withName({ ThemedSvg })
    .create(({ theme, classNames }) => ({
        root: Object.fromEntries(
            getClassesAndColors({ theme, classNames }).map(
                ({ className, color, attributeName }) => {
                    // Quoted attribute selectors keep colons, dots, brackets and
                    // quotes literal, without depending on CSS.escape().
                    const selector =
                        '[class~="' +
                        className.replace(/\\/g, "\\\\").replace(/"/g, '\\"') +
                        '"]';
                    return [
                        "&" + selector + ", & " + selector,
                        { [attributeName]: color },
                    ];
                },
            ),
        ),
    }));

function getSvgClassNames(svg: Element): string[] {
    return [
        ...new Set(
            [svg, ...Array.from(svg.querySelectorAll("[class]"))].flatMap(
                element => Array.from(element.classList),
            ),
        ),
    ];
}

function getClassesAndColors(params: {
    theme: SvgTheme;
    classNames: string[];
}): {
    className: string;
    color: string;
    attributeName: "fill" | "stroke";
}[] {
    const { theme, classNames } = params;
    const legacyColors = new Map<string, string>();

    // Build legacy names from the actual object, including extensions/getters.
    // Ancestor tracking also allows shared groups without following cycles.
    const visit = (
        value: unknown,
        path: string[],
        ancestors: Set<object>,
    ): void => {
        if (typeof value === "string") {
            legacyColors.set(path.join("-"), value);
            return;
        }
        if (
            value === null ||
            typeof value !== "object" ||
            ancestors.has(value)
        ) {
            return;
        }
        ancestors.add(value);
        for (const [key, child] of Object.entries(value)) {
            visit(child, [...path, key], ancestors);
        }
        ancestors.delete(value);
    };

    for (const kind of ["palette", "useCases"] as const) {
        visit(theme.legacy.colors[kind], [kind], new Set());
    }

    return (
        [...new Set(classNames)]
            // CSS source order and Blob updates use the same precedence.
            .sort((a, b) => {
                const priority =
                    Number(!a.startsWith("onyxia-")) -
                    Number(!b.startsWith("onyxia-"));
                return priority || (a < b ? -1 : a > b ? 1 : 0);
            })
            .flatMap(className => {
                const legacy =
                    /^onyxia-(fill|stroke)-((?:palette|useCases)-.+)$/.exec(
                        className,
                    );
                const modern =
                    /^(fill|stroke):theme\.colors\.(palette|useCases)(?=\.|\[)/.exec(
                        className,
                    );
                const attributeName = (modern?.[1] ?? legacy?.[1]) as
                    | "fill"
                    | "stroke"
                    | undefined;
                const color =
                    modern !== null
                        ? readColorPath(
                              theme.colors[modern[2] as "palette" | "useCases"],
                              className.slice(modern[0].length),
                          )
                        : legacy !== null
                        ? legacyColors.get(legacy[2])
                        : undefined;

                return attributeName === undefined || color === undefined
                    ? []
                    : [{ className, color, attributeName }];
            })
    );
}

function readColorPath(root: unknown, path: string): string | undefined {
    const part =
        /\.([A-Za-z_$][\w$]*)|\['((?:[^'\\]|\\['\\])*)'\]|\["((?:[^"\\]|\\["\\])*)"\]/y;
    let value = root;

    while (part.lastIndex < path.length) {
        const match = part.exec(path);
        if (match === null || value === null || typeof value !== "object") {
            return undefined;
        }
        const key =
            match[1] ?? (match[2] ?? match[3]).replace(/\\(['"\\])/g, "$1");
        if (!Object.prototype.hasOwnProperty.call(value, key)) {
            return undefined;
        }
        value = (value as Record<string, unknown>)[key];
    }

    return typeof value === "string" ? value : undefined;
}

/**
 * Fetches an SVG, applies modern and legacy theme classes, and returns a Blob URL.
 * Pass the theme so legacy classes use its original legacy colors and modern
 * classes use its current colors. The cached source SVG is never modified.
 *
 * The caller owns the returned URL and must revoke it when no longer needed.
 * Use useThemedSvgAsBlobUrl in React to manage that lifetime automatically.
 *
 * @example
 * const url = await getThemedSvgAsBlobUrl({ svgUrl: "/logo.svg", theme });
 * image.src = url;
 * // After removing/replacing the image:
 * URL.revokeObjectURL(url);
 */
export async function getThemedSvgAsBlobUrl(params: {
    svgUrl: ThemedAssetUrl;
    theme: SvgTheme;
}): Promise<string> {
    const { svgUrl, theme } = params;
    const resolvedUrl = resolveThemedAssetUrl({
        themedAssetUrl: svgUrl,
        isDarkModeEnabled: theme.isDarkModeEnabled,
    });
    const cachedSvg = await fetchSvgAsHTMLElement(resolvedUrl);
    if (cachedSvg === undefined) {
        throw new Error("Failed to fetch svg at url: " + resolvedUrl);
    }

    const svg = cachedSvg.cloneNode(true) as SVGSVGElement;
    const rules = getClassesAndColors({
        theme,
        classNames: getSvgClassNames(svg),
    });

    for (const element of [svg, ...Array.from(svg.querySelectorAll("*"))]) {
        for (const { className, color, attributeName } of rules) {
            if (element.classList.contains(className)) {
                element.setAttribute(attributeName, color);
            }
        }
    }

    return URL.createObjectURL(
        new Blob([new XMLSerializer().serializeToString(svg)], {
            type: "image/svg+xml",
        }),
    );
}

/**
 * Returns a themed SVG Blob URL once loaded, or undefined while loading, on
 * failure, or when no URL is supplied. Updates on URL, mode and color changes.
 * Replaced, abandoned and unmounted Blob URLs are revoked automatically;
 * consumers must not revoke the returned URL themselves.
 *
 * @example
 * function LogoImage() {
 *     const src = useThemedSvgAsBlobUrl("/logo.svg");
 *     return src === undefined ? null : <img src={src} alt="Logo" />;
 * }
 */
export function useThemedSvgAsBlobUrl(svgUrl: ThemedAssetUrl | undefined) {
    const {
        theme: {
            isDarkModeEnabled,
            colors: { palette, useCases },
            legacy: {
                colors: { palette: legacyPalette, useCases: legacyUseCases },
            },
        },
    } = useTheme();
    const theme = useMemo(
        () => ({
            isDarkModeEnabled,
            colors: { palette, useCases },
            legacy: {
                colors: { palette: legacyPalette, useCases: legacyUseCases },
            },
        }),
        [isDarkModeEnabled, palette, useCases, legacyPalette, legacyUseCases],
    );
    const resolvedUrl =
        svgUrl === undefined
            ? undefined
            : resolveThemedAssetUrl({
                  themedAssetUrl: svgUrl,
                  isDarkModeEnabled,
              });
    const [state, setState] = useState<
        { svgUrl: string; theme: SvgTheme; blobUrl: string } | undefined
    >();

    useEffect(() => {
        if (resolvedUrl === undefined) {
            return;
        }
        let isActive = true;
        let ownedUrl: string | undefined;

        getThemedSvgAsBlobUrl({ svgUrl: resolvedUrl, theme })
            .then(blobUrl => {
                if (!isActive) {
                    URL.revokeObjectURL(blobUrl);
                    return;
                }
                ownedUrl = blobUrl;
                setState({ svgUrl: resolvedUrl, theme, blobUrl });
            })
            .catch(error => {
                if (isActive) {
                    console.warn(String(error));
                }
            });

        return () => {
            isActive = false;
            if (ownedUrl !== undefined) {
                URL.revokeObjectURL(ownedUrl);
            }
        };
    }, [resolvedUrl, theme]);

    return state !== undefined &&
        state.svgUrl === resolvedUrl &&
        state.theme === theme
        ? state.blobUrl
        : undefined;
}
