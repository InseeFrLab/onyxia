import { Markdown } from "onyxia-ui/Markdown";
import { DemoSection } from "./DemoSection";

const markdown = [
    "### Theme-aware Markdown",
    "",
    "Text, **emphasis**, [links](https://onyxia.sh), and code all follow the theme.",
    "",
    "- Colors adapt to dark mode.",
    "- Code blocks load syntax highlighting on demand.",
    "",
    "```tsx",
    'import { Markdown } from "onyxia-ui/Markdown";',
    "",
    '<Markdown>{"Hello **Onyxia**"}</Markdown>',
    "```",
].join("\n");

export function MarkdownDemo() {
    return (
        <DemoSection
            id="markdown"
            title="Markdown"
            description="Render rich content with the app's typography and colors, or use inline mode inside an existing paragraph."
        >
            <Markdown>{markdown}</Markdown>
            <p>
                Inline example:{" "}
                <Markdown inline>{"**Bold text** and `inline code`."}</Markdown>
            </p>
        </DemoSection>
    );
}
