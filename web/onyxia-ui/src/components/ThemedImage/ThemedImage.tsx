import {
    ThemedSvg,
    getThemedSvgAsBlobUrl,
    useThemedSvgAsBlobUrl,
} from "../internal/ThemedSvg/ThemedSvg.js";
import {
    type ThemedAssetUrl,
    resolveThemedAssetUrl,
    useResolveThemedAssetUrl,
} from "../../lib/ThemedAssetUrl.js";

type Props = {
    className?: string;
    url: ThemedAssetUrl;
    alt?: string;
};

function getIsSvg(url: string) {
    return (
        url.split("?")[0].endsWith(".svg") || url.startsWith("data:image/svg")
    );
}

/**
 * Renders an image from one URL or a light/dark URL pair. SVGs are rendered inline
 * and recolored using classes on their root or descendants:
 * `fill:theme.colors.useCases.contents['content-focus']`
 * `stroke:theme.colors.palette.accent.primary['primary-500']`
 *
 * Both fill and stroke support any nested path under theme.colors.useCases or
 * theme.colors.palette. Dot notation and quoted bracket notation can be mixed;
 * paths must not contain whitespace. Missing paths preserve the SVG's fallback
 * colors. Legacy onyxia-fill/stroke-* classes remain supported.
 *
 * @example
 * <ThemedImage url={{ light: "/day.svg", dark: "/night.svg" }} alt="Landscape" />
 *
 * @example
 * // In /logo.svg: <path class="fill:theme.colors.useCases.contents['content-focus']" ... />
 * <ThemedImage url="/logo.svg" alt="Logo" />
 */
export function ThemedImage(props: Props) {
    const { className, alt = "" } = props;

    const { resolveThemedAssetUrl } = useResolveThemedAssetUrl();

    const url = resolveThemedAssetUrl(props.url);

    return getIsSvg(url) ? (
        <ThemedSvg svgUrl={url} className={className} />
    ) : (
        <img src={url} alt={alt} className={className} />
    );
}

/**
 * Resolves a light/dark image URL outside React. For SVGs, applies theme color
 * classes and returns a Blob URL; other image URLs are returned unchanged.
 * The caller owns any returned Blob URL and must revoke it when no longer used.
 * Use useThemedImageUrl in React to manage that lifetime automatically.
 *
 * @example
 * const url = await getThemedImageUrl({ url: "/logo.svg", theme });
 * image.src = url;
 * // After replacing/removing the image:
 * if (url.startsWith("blob:")) URL.revokeObjectURL(url);
 */
export async function getThemedImageUrl(params: {
    url: ThemedAssetUrl;
    theme: Parameters<typeof getThemedSvgAsBlobUrl>[0]["theme"];
}): Promise<string> {
    const { theme } = params;
    const url = resolveThemedAssetUrl({
        themedAssetUrl: params.url,
        isDarkModeEnabled: theme.isDarkModeEnabled,
    });

    return getIsSvg(url) ? getThemedSvgAsBlobUrl({ svgUrl: url, theme }) : url;
}

/**
 * Resolves an image URL for the active theme, including recoloring SVGs as Blob
 * URLs. Revokes generated Blob URLs when the asset/theme changes or on unmount.
 * Returns undefined while an SVG loads or when no asset is provided.
 *
 * @example
 * const url = useThemedImageUrl({ light: "/day.svg", dark: "/night.svg" });
 * return <img src={url} alt="Landscape" />;
 */
export function useThemedImageUrl(
    themedAssetUrl: ThemedAssetUrl | undefined,
): string | undefined {
    const { resolveThemedAssetUrl } = useResolveThemedAssetUrl();

    const url =
        themedAssetUrl === undefined
            ? undefined
            : resolveThemedAssetUrl(themedAssetUrl);

    const svgDataUrl = useThemedSvgAsBlobUrl(
        url === undefined ? undefined : getIsSvg(url) ? url : undefined,
    );

    return url === undefined ? undefined : getIsSvg(url) ? svgDataUrl : url;
}
