import { Markdown } from "./index.js";
import { sectionName } from "../../tools/storybook/sectionName.js";
import { getStoryFactory } from "../../tools/storybook/getStory.js";

const { meta, getStory } = getStoryFactory({
    sectionName,
    wrappedComponent: { Markdown },
    defaultWidth: 500,
});

export default meta;

export const DefaultView = getStory({
    children: `# This is a title  
This is a paragraph with [a link](https://www.example.com)  
`,
});

export const InlineView = getStory({
    inline: true,
    children: `Hello [with a link](https://www.example.com) world`,
});

export const AccordionView = getStory({
    children: `
<details>
  <summary>Click to expand</summary>
  This is the hidden content inside the details tag.
</details>
`,
});
