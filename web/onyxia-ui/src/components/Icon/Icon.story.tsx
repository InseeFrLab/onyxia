import { Icon } from "./Icon.js";
import { getStoryFactory } from "../../tools/storybook/getStory.js";
import { customIcons } from "../../tools/storybook/theme.js";
import HomeIcon from "@mui/icons-material/Home";
import HelpIcon from "@mui/icons-material/Help";
import { id } from "tsafe/id";

const icons = [
    HomeIcon,
    HelpIcon,
    customIcons.tourSvgUrl,
    customIcons.servicesSvgUrl,
] as const;

const { meta, getStory } = getStoryFactory({
    wrappedComponent: { Icon },
    argTypes: {
        icon: {
            options: icons,
            control: { type: "radio" },
        },
        size: {
            options: ["extra small", "small", "default", "medium", "large"],
            control: { type: "radio" },
        },
    },
});

export default { ...meta, title: "components/Icon" };

export const Home = getStory({
    icon: icons[0],
    size: "default",
});
