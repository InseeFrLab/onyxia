import type { ComponentProps } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import HelpIcon from "@mui/icons-material/Help";
import { OnyxiaUi } from "../../theme.js";
import { Button } from "../../../../legacy-components/Button/Button.js";
import { useTheme } from "../../../../lib/index.js";

type ButtonProps = ComponentProps<typeof Button>;

function ButtonExample(props: ButtonProps) {
    const theme = useTheme();

    return (
        <div style={{ padding: theme.spacing(4) }}>
            <Button {...props} />
        </div>
    );
}

const meta = {
    title: "Documentation/Components/Button",
    component: Button,
    args: { href: "#", children: "Button text" },
    render: args => (
        <>
            {[false, true].map(darkMode => (
                <OnyxiaUi key={String(darkMode)} darkMode={darkMode}>
                    <ButtonExample {...args} />
                </OnyxiaUi>
            ))}
        </>
    ),
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const PrimaryButton: Story = {
    name: "Primary button",
    args: { variant: "primary" },
};

export const SecondaryButton: Story = {
    name: "Secondary button",
    args: { variant: "secondary" },
};

export const TernaryButton: Story = {
    name: "Ternary button",
    args: { variant: "ternary" },
};

export const DisabledStatus: Story = {
    name: "Disabled status",
    args: { disabled: true },
};

export const ButtonWithRightIcon: Story = {
    name: "Button with right icon",
    args: { endIcon: HelpIcon },
};

export const ButtonWithLeftIcon: Story = {
    name: "Button with left icon",
    args: { startIcon: HelpIcon },
};
