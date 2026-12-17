import { IconButton } from "./IconButton.js";
import {
    getStoryFactory,
    logCallbacks,
} from "../../tools/storybook/getStory.js";
import { customIcons } from "../../tools/storybook/theme.js";
import HelpIcon from "@mui/icons-material/Help";
import HomeIcon from "@mui/icons-material/Home";

const icons = [
    HomeIcon,
    HelpIcon,
    customIcons.tourSvgUrl,
    customIcons.servicesSvgUrl,
] as const;

const { meta, getStory } = getStoryFactory({
    wrappedComponent: { IconButton },
    argTypes: {
        icon: {
            options: icons,
            control: { type: "radio" },
        },
    },
});

export default { ...meta, title: "sandbox/IconButton" };

export const Vue = getStory({
    icon: icons[0],
    ...logCallbacks(["onClick"]),
});
