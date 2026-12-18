// @vitest-environment jsdom
import { act, createRef } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Typography, type TypographyProps } from "onyxia-ui/Typography";
import { Text } from "onyxia-ui/legacy-Text";
import { createThemeFactory, themeContext } from "onyxia-ui/lib/theme";
import type { Theme } from "onyxia-ui";

const { readTheme } = vi.hoisted(() => ({ readTheme: vi.fn() }));

vi.mock("onyxia-ui/lib/theme", async importOriginal => {
    const actual = await importOriginal<typeof import("onyxia-ui/lib/theme")>();
    return {
        ...actual,
        useTheme() {
            readTheme();
            return actual.useTheme();
        }
    };
});

const { createTheme } = createThemeFactory({
    fontFamilies: { primary: "Test Sans", secondary: "Test Mono" }
});

describe("Typography", () => {
    let container: HTMLDivElement;
    let root: Root;
    let theme: Theme;

    beforeEach(() => {
        Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true });
        container = document.createElement("div");
        document.body.appendChild(container);
        root = createRoot(container);
        theme = createTheme({
            isDarkModeEnabled: false,
            windowInnerWidth: 1920,
            rootFontSizePx: 16
        });
        readTheme.mockClear();
    });

    afterEach(() => {
        act(() => root.unmount());
        container.remove();
    });

    function render(props: Partial<TypographyProps> = {}) {
        act(() =>
            root.render(
                <themeContext.Provider value={theme}>
                    <Typography typo="heading/xl" {...props}>
                        Hello
                    </Typography>
                </themeContext.Provider>
            )
        );
        return container.firstElementChild as HTMLElement;
    }

    it("uses the theme's styles and default semantic element", () => {
        const element = render();
        expect(element.tagName).toBe("H2");
        expect(getComputedStyle(element).fontSize).toBe("36px");
        expect(getComputedStyle(element).fontFamily).toBe("Test Sans");
    });

    it("forwards refs and component props while retaining generated and supplied classes", () => {
        const ref = createRef<HTMLElement>();
        const onClick = vi.fn();
        act(() =>
            root.render(
                <themeContext.Provider value={theme}>
                    <Typography
                        ref={ref}
                        typo="heading/xl"
                        htmlComponent="a"
                        className="consumer"
                        componentProps={{ href: "#target", className: "extra", onClick }}
                    >
                        Go
                    </Typography>
                </themeContext.Provider>
            )
        );
        const element = container.querySelector("a")!;
        expect(ref.current).toBe(element);
        expect(element.getAttribute("href")).toBe("#target");
        expect(element.classList.contains("consumer")).toBe(true);
        expect(element.classList.contains("extra")).toBe(true);
        element.click();
        expect(onClick).toHaveBeenCalledOnce();
    });

    it("skips rendering when an equivalent fixedSize object is recreated", () => {
        render({ fixedSize: { content: "Saving…", fontWeight: 700 } });
        readTheme.mockClear();
        render({ fixedSize: { content: "Saving…", fontWeight: 700 } });
        expect(readTheme).not.toHaveBeenCalled();

        render({ fixedSize: { content: "Saving changes…", fontWeight: 700 } });
        expect(readTheme).toHaveBeenCalled();
        readTheme.mockClear();
        render({ fixedSize: { content: "Saving changes…", fontWeight: 600 } });
        expect(readTheme).toHaveBeenCalled();
        expect(getComputedStyle(container.firstElementChild!).display).toBe(
            "inline-flex"
        );

        expect(getComputedStyle(render()).display).not.toBe("inline-flex");
    });

    it("updates styles when theme context changes despite equal props", () => {
        render();
        theme = createTheme({
            isDarkModeEnabled: false,
            windowInnerWidth: 500,
            rootFontSizePx: 20
        });
        const element = render();
        expect(getComputedStyle(element).fontSize).toBe("35px");
    });

    it("does not retain stale callbacks when other props change", () => {
        const first = vi.fn();
        const second = vi.fn();
        render({ componentProps: { onClick: first } }).click();
        render({ componentProps: { onClick: second } }).click();
        expect(first).toHaveBeenCalledOnce();
        expect(second).toHaveBeenCalledOnce();
    });

    it("keeps legacy Text variants and color props working", () => {
        act(() =>
            root.render(
                <themeContext.Provider value={theme}>
                    <Text typo="page heading" color="focus">
                        Legacy heading
                    </Text>
                </themeContext.Provider>
            )
        );
        const element = container.querySelector("h2")!;
        expect(getComputedStyle(element).fontSize).toBe("36px");
        const expected = document.createElement("span");
        expected.style.color = theme.legacy.colors.useCases.typography.textFocus;
        expect(getComputedStyle(element).color).toBe(expected.style.color);
    });
});
