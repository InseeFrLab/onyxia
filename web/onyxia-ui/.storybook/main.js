const { dirname } = require("node:path");
const packagePath = name => dirname(require.resolve(`${name}/package.json`));

module.exports = {
    stories: [
        "../src/tools/storybook/**/*.stories.mdx",
        "../src/**/*.story.@(ts|tsx)",
    ],
    addons: [
        packagePath("@storybook/addon-links"),
        packagePath("@storybook/addon-essentials"),
        {
            name: packagePath("@storybook/preset-create-react-app"),
            options: { scriptsPackageName: "react-scripts" },
        },
        packagePath("storybook-dark-mode"),
    ],
    webpackFinal: config => {
        config.resolve.extensionAlias = {
            ...config.resolve.extensionAlias,
            ".js": [".js", ".ts", ".tsx"],
        };
        return config;
    },
    core: {
        builder: "webpack5",
    },
};
