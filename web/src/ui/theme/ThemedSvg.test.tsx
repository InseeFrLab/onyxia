// @vitest-environment jsdom
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createThemedSvg } from "../../../onyxia-ui/src/components/internal/ThemedSvg";
import { ThemedImage, getThemedImageUrl, useThemedImageUrl } from "onyxia-ui/ThemedImage";
import { colorPalette_default, createColorUseCases } from "onyxia-ui/lib/color";
import {
    colorPaletteLegacy_default,
    createColorUseCasesLegacy
} from "onyxia-ui/lib/color.legacy";
import { mergeDeep } from "onyxia-ui/tools-mergeDeep";
import { fetchSvgAsHTMLElement } from "onyxia-ui/tools-LazySvg";
import type { Theme } from "onyxia-ui";
import logo from "../../../public/logo.svg?raw";
import { Evt } from "evt";
import { loadThemedFavicon } from "./loadThemedFavicon";

vi.mock("env", () => ({ env: { FAVICON: "/favicon.svg" } }));

const context = vi.hoisted(() => ({
    theme: undefined as Theme | undefined,
    reactContext: undefined as React.Context<Theme | undefined> | undefined
}));
vi.mock("onyxia-ui/lib/theme", async () => {
    const { createContext, useContext } = await import("react");
    context.reactContext = createContext<Theme | undefined>(undefined);
    return { useTheme: () => useContext(context.reactContext!) };
});
vi.mock("onyxia-ui/lib/darkMode", () => ({
    useDarkMode: () => ({
        isDarkModeEnabled: context.theme?.isDarkModeEnabled ?? false
    })
}));

function makeTheme(isDarkModeEnabled = false): Theme {
    const palette = JSON.parse(JSON.stringify(colorPalette_default));
    const legacyPalette = mergeDeep(colorPaletteLegacy_default, {});
    return {
        isDarkModeEnabled,
        colors: {
            palette,
            useCases: createColorUseCases({ colorPalette: palette, isDarkModeEnabled })
        },
        legacy: {
            colors: {
                palette: legacyPalette,
                useCases: createColorUseCasesLegacy({
                    colorPaletteLegacy: legacyPalette,
                    isDarkModeEnabled
                })
            }
        }
    } as Theme;
}

function svgUrl(contents: string) {
    return "data:image/svg+xml," + encodeURIComponent(contents);
}

function image(contents: string) {
    return svgUrl('<svg xmlns="http://www.w3.org/2000/svg">' + contents + "</svg>");
}

async function readBlob(blob: Blob): Promise<SVGSVGElement> {
    const text = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = reject;
        reader.readAsText(blob);
    });
    return new DOMParser().parseFromString(text, "image/svg+xml")
        .documentElement as unknown as SVGSVGElement;
}

describe("themed SVGs", () => {
    let container: HTMLDivElement;
    let root: Root;
    let blobs: Map<string, Blob>;
    let createObjectURL: ReturnType<typeof vi.fn>;
    let revokeObjectURL: ReturnType<typeof vi.fn>;

    beforeEach(() => {
        context.theme = makeTheme();
        container = document.createElement("div");
        document.body.append(container);
        root = createRoot(container);
        blobs = new Map();
        createObjectURL = vi.fn((blob: Blob) => {
            const url = "blob:test-" + blobs.size;
            blobs.set(url, blob);
            return url;
        });
        revokeObjectURL = vi.fn();
        vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
        vi.stubGlobal(
            "URL",
            class extends URL {
                static createObjectURL = createObjectURL;
                static revokeObjectURL = revokeObjectURL;
            }
        );
    });

    afterEach(async () => {
        await act(async () => root.unmount());
        container.remove();
        document.querySelectorAll("link[rel='icon']").forEach(link => link.remove());
        vi.unstubAllGlobals();
    });

    async function render(element: React.ReactNode) {
        const Provider = context.reactContext!.Provider;
        await act(async () =>
            root.render(<Provider value={context.theme}>{element}</Provider>)
        );
    }

    async function convert(url: string, theme = context.theme!) {
        const result = await getThemedImageUrl({ url, theme });
        return readBlob(blobs.get(result)!);
    }

    it("resolves raster assets through the public image API without fetching or creating Blobs", async () => {
        const fetchSpy = vi.fn();
        vi.stubGlobal("fetch", fetchSpy);
        const url = { light: "/day.png", dark: "/night.png" };
        expect(await getThemedImageUrl({ url, theme: context.theme! })).toBe("/day.png");
        await render(<ThemedImage url={url} alt="Landscape" />);
        expect(container.querySelector("img")!.getAttribute("src")).toBe("/day.png");
        expect(container.querySelector("img")!.alt).toBe("Landscape");

        context.theme = makeTheme(true);
        expect(await getThemedImageUrl({ url, theme: context.theme })).toBe("/night.png");
        await render(<ThemedImage url={url} alt="Landscape" />);
        expect(container.querySelector("img")!.getAttribute("src")).toBe("/night.png");
        expect(fetchSpy).not.toHaveBeenCalled();
        expect(createObjectURL).not.toHaveBeenCalled();
    });

    it("keeps the existing logo class bound to the original legacy focus color", async () => {
        const theme = context.theme!;
        theme.colors.useCases.contents["content-focus"] = "#112233";
        theme.legacy.colors.useCases.typography.textFocus = "#445566";
        const url = svgUrl(logo);

        await render(<ThemedImage url={url} />);
        expect(getComputedStyle(container.querySelector("svg")!).fill).toBe("#445566");
        expect((await convert(url)).getAttribute("fill")).toBe("#445566");

        context.theme = makeTheme(true);
        await render(<ThemedImage url={url} />);
        expect(getComputedStyle(container.querySelector("svg")!).fill).toBe(
            context.theme.legacy.colors.useCases.typography.textFocus
        );
    });

    it("resolves modern dot/bracket paths and stroke classes identically in CSS and Blobs", async () => {
        const theme = context.theme!;
        Object.assign(theme.colors.palette, {
            "future.group": { deep: { "not-a-token": "#123456" } }
        });
        const url = image(
            '<path id="a" class="fill:theme.colors.useCases.surface[\'surface-primary\']"/>' +
                '<path id="b" class=\'stroke:theme.colors.palette["future.group"].deep["not-a-token"]\'/>'
        );

        await render(<ThemedImage url={url} />);
        const result = await convert(url);
        expect(getComputedStyle(container.querySelector("#a")!).fill).toBe(
            theme.colors.useCases.surface["surface-primary"]
        );
        expect(result.querySelector("#a")!.getAttribute("fill")).toBe(
            theme.colors.useCases.surface["surface-primary"]
        );
        expect(getComputedStyle(container.querySelector("#b")!).stroke).toBe("#123456");
        expect(result.querySelector("#b")!.getAttribute("stroke")).toBe("#123456");

        context.theme = makeTheme(true);
        Object.assign(context.theme.colors.palette, {
            "future.group": { deep: { "not-a-token": "#654321" } }
        });
        await render(<ThemedImage url={url} />);
        expect(getComputedStyle(container.querySelector("#b")!).stroke).toBe("#654321");
    });

    it("matches complete class tokens, ignores invalid paths and preserves fallback colors", async () => {
        const url = image(
            '<path id="a" fill="#abcdef" class="onyxia-fill-useCases-typography-textFocus-extra"/>' +
                '<path id="b" fill="#abcdef" class="fill:theme.colors.palette.missing"/>' +
                '<path id="c" fill="#abcdef" class="fill:theme.colors.palette.constructor.name"/>' +
                '<path id="d" fill="#abcdef" class="fill:theme.colors.palette.neutral[\'neutral-50\']junk"/>'
        );
        const result = await convert(url);
        for (const element of Array.from(result.children)) {
            expect(element.getAttribute("fill")).toBe("#abcdef");
        }
    });

    it("supports new nested legacy extensions without listing token names", async () => {
        const theme = context.theme!;
        Object.assign(theme.legacy.colors.palette, {
            extension: { nested: { color: "#123456" } }
        });
        const result = await convert(
            image('<path class="onyxia-stroke-palette-extension-nested-color"/>')
        );
        expect(result.firstElementChild!.getAttribute("stroke")).toBe("#123456");
    });

    it("gives modern classes precedence and never recolors the cached source", async () => {
        const url = image(
            '<path fill="#abcdef" class="fill:theme.colors.useCases.surface[\'surface-primary\'] onyxia-fill-palette-focus-main"/>'
        );
        const source = await fetchSvgAsHTMLElement(url);
        const original = source!.outerHTML;
        await render(<ThemedImage url={url} />);
        const light = await convert(url);
        expect(light.firstElementChild!.getAttribute("fill")).toBe(
            context.theme!.colors.useCases.surface["surface-primary"]
        );
        expect(getComputedStyle(container.querySelector("path")!).fill).toBe(
            light.firstElementChild!.getAttribute("fill")
        );
        const dark = await convert(url, makeTheme(true));
        expect(dark.firstElementChild!.getAttribute("fill")).not.toBe(
            light.firstElementChild!.getAttribute("fill")
        );
        expect(source!.outerHTML).toBe(original);
    });

    it("makes factory components apply theme colors and forward SVG props and refs", async () => {
        const url = svgUrl(logo);
        const Logo = createThemedSvg(url);
        expect(createThemedSvg(url)).toBe(Logo);
        const ref = { current: null as SVGSVGElement | null };
        await render(<Logo width={120} aria-label="Logo" ref={ref} />);
        expect(ref.current).toBe(container.querySelector("svg"));
        expect(ref.current!.getAttribute("width")).toBe("120");
        expect(getComputedStyle(ref.current!).fill).toBe(
            context.theme!.legacy.colors.useCases.typography.textFocus
        );
    });

    it("resolves light/dark asset URLs and applies classes on the SVG root", async () => {
        const light = svgUrl(logo);
        const dark = svgUrl(logo.replace("#FF562C", "#abcdef"));
        const url = await getThemedImageUrl({
            url: { light, dark },
            theme: makeTheme(true)
        });
        expect((await readBlob(blobs.get(url)!)).getAttribute("fill")).toBe(
            makeTheme(true).legacy.colors.useCases.typography.textFocus
        );
    });

    it("updates Blob hooks on asset/theme changes and revokes URLs on replacement and unmount", async () => {
        function Preview({ url }: { url?: string }) {
            const src = useThemedImageUrl(url);
            return <img src={src} alt="Preview" />;
        }
        const first = svgUrl(logo);
        await render(<Preview url={first} />);
        const firstBlob = container.querySelector("img")!.getAttribute("src");
        expect(firstBlob).toMatch(/^blob:/);

        context.theme = makeTheme(true);
        await render(<Preview url={first} />);
        expect(revokeObjectURL).toHaveBeenCalledWith(firstBlob);
        const secondBlob = container.querySelector("img")!.getAttribute("src");
        expect(secondBlob).not.toBe(firstBlob);

        await render(<Preview url={image('<path fill="#123456"/>')} />);
        expect(revokeObjectURL).toHaveBeenCalledWith(secondBlob);
        const thirdBlob = container.querySelector("img")!.getAttribute("src");
        expect(thirdBlob).not.toBe(secondBlob);

        await render(<Preview />);
        expect(container.querySelector("img")!.hasAttribute("src")).toBe(false);
        expect(revokeObjectURL).toHaveBeenCalledWith(thirdBlob);

        await render(<Preview url={first} />);
        const lastBlob = container.querySelector("img")!.getAttribute("src");
        await render(null);
        expect(revokeObjectURL).toHaveBeenCalledWith(lastBlob);
    });

    it("revokes Blob URLs produced after the consuming hook has unmounted", async () => {
        let finishFetch: (response: { text: () => Promise<string> }) => void;
        vi.stubGlobal(
            "fetch",
            vi.fn(
                () =>
                    new Promise(resolve => {
                        finishFetch = resolve;
                    })
            )
        );
        function Preview() {
            const src = useThemedImageUrl("/pending.svg");
            return <img src={src} alt="Preview" />;
        }
        await render(<Preview />);
        expect(createObjectURL).not.toHaveBeenCalled();
        await render(null);
        await act(async () => finishFetch!({ text: async () => logo }));
        expect(createObjectURL).toHaveBeenCalledTimes(1);
        expect(revokeObjectURL).toHaveBeenCalledWith("blob:test-0");
    });

    it("keeps favicons on the legacy theme and revokes superseded favicon URLs", async () => {
        vi.stubGlobal(
            "fetch",
            vi.fn(async () => ({ text: async () => logo }))
        );
        const evtTheme = Evt.create(makeTheme());
        await act(async () => {
            await loadThemedFavicon({ evtTheme });
        });
        const firstUrl = document
            .querySelector("link[rel='icon']")!
            .getAttribute("href")!;
        expect((await readBlob(blobs.get(firstUrl)!)).getAttribute("fill")).toBe(
            evtTheme.state.legacy.colors.useCases.typography.textFocus
        );

        await act(async () => {
            evtTheme.post(makeTheme(true));
        });
        const nextUrl = document.querySelector("link[rel='icon']")!.getAttribute("href")!;
        expect(nextUrl).not.toBe(firstUrl);
        expect(revokeObjectURL).toHaveBeenCalledWith(firstUrl);
        expect((await readBlob(blobs.get(nextUrl)!)).getAttribute("fill")).toBe(
            evtTheme.state.legacy.colors.useCases.typography.textFocus
        );
    });
});
