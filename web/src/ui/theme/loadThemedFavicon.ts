import { getThemedSvgAsBlobUrl } from "onyxia-ui/ThemedSvg";
import { env } from "env";
import { resolveThemedAssetUrl } from "onyxia-ui/lib/ThemedAssetUrl";
import { assert } from "tsafe/assert";
import type { StatefulReadonlyEvt } from "evt";
import type { Theme } from "./theme";
import { onlyIfChanged } from "evt/operators/onlyIfChanged";

export async function loadThemedFavicon(params: {
    evtTheme: StatefulReadonlyEvt<Theme>;
}) {
    const { evtTheme } = params;
    let requestId = 0;
    let ownedBlobUrl: string | undefined;

    evtTheme
        .pipe(() => [
            {
                isDarkModeEnabled: evtTheme.state.isDarkModeEnabled,
                colors: {
                    palette: evtTheme.state.colors.palette,
                    useCases: evtTheme.state.colors.useCases
                },
                legacy: {
                    colors: {
                        palette: evtTheme.state.legacy.colors.palette,
                        useCases: evtTheme.state.legacy.colors.useCases
                    }
                }
            }
        ])
        .pipe(onlyIfChanged())
        .attach(async theme => {
            const { isDarkModeEnabled } = theme;
            const currentRequestId = ++requestId;
            const faviconUrl = resolveThemedAssetUrl({
                isDarkModeEnabled,
                themedAssetUrl: env.FAVICON
            });

            const link = document.createElement("link");

            link.rel = "icon";

            const linkProps = await (async (): Promise<
                { type: string; href: string } | undefined
            > => {
                const extension = faviconUrl.split("?")[0].split(".").pop();

                if (extension !== "svg") {
                    assert(
                        extension !== undefined && ["png", "ico"].includes(extension),
                        "Expect a png or ico favicon"
                    );

                    return {
                        type: `image/${extension}`,
                        href: faviconUrl
                    };
                }

                let dataUrl: string;

                try {
                    dataUrl = await getThemedSvgAsBlobUrl({
                        svgUrl: faviconUrl,
                        theme
                    });
                } catch (error) {
                    console.warn(`Failed to fetch favicon ${String(error)}`);
                    return undefined;
                }

                return {
                    type: "image/svg+xml",
                    href: dataUrl
                };
            })();

            if (linkProps === undefined) {
                return;
            }

            const blobUrl =
                linkProps.type === "image/svg+xml" ? linkProps.href : undefined;
            if (currentRequestId !== requestId) {
                if (blobUrl !== undefined) {
                    URL.revokeObjectURL(blobUrl);
                }
                return;
            }

            Object.assign(link, linkProps);

            {
                const existingLink = document.querySelector("link[rel*='icon']");

                if (existingLink) {
                    existingLink.remove();
                }
            }

            document.getElementsByTagName("head")[0].prepend(link);
            if (ownedBlobUrl !== undefined) {
                URL.revokeObjectURL(ownedBlobUrl);
            }
            ownedBlobUrl = blobUrl;
        });
}
