import type { StorybookConfig } from "@storybook/react-vite";

const config: StorybookConfig = {
    stories: ["../src/tools/storybook/**/*.mdx", "../src/**/*.story.@(ts|tsx)"],
    addons: [
        "@storybook/addon-links",
        "@storybook/addon-docs",
        "storybook-dark-mode",
    ],
    framework: {
        name: "@storybook/react-vite",
        options: {},
    },
    staticDirs: ["./static"],
    async viteFinal(config) {
        const { mergeConfig, defaultClientConditions } = await import("vite");

        return mergeConfig(config, {
            resolve: {
                conditions: ["onyxia-source", ...defaultClientConditions],
                dedupe: [
                    "react",
                    "react-dom",
                    "@emotion/react",
                    "@emotion/styled",
                    "@emotion/cache",
                ],
            },
        });
    },
};

export default config;
