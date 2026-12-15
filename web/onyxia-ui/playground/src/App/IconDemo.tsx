import { useState } from "react";
import { Icon } from "onyxia-ui/Icon";
import { getIconUrl, getIconUrlByName, tss } from "~/ui-toolkit";
import { DemoSection } from "./DemoSection";

const iconNames = ["Rocket", "Home", "Search", "Settings", "Cloud"];

export function IconDemo() {
    const [iconName, setIconName] = useState("Rocket");
    const { classes } = useStyles();
    // The name is selected at runtime; no Material icon components are bundled here.
    const iconUrl = getIconUrl(iconName) ?? getIconUrlByName("Rocket");

    return (
        <DemoSection
            id="icon"
            title="Icon"
            description="Choose a Material icon by name. mui-icons-material-lazy provides its SVG URL, and Icon inherits the surrounding text color."
        >
            <label className={classes.label}>
                Icon name
                <select
                    className={classes.select}
                    value={iconName}
                    onChange={event => setIconName(event.target.value)}
                >
                    {iconNames.map(name => (
                        <option key={name}>{name}</option>
                    ))}
                </select>
            </label>
            <div className={classes.icons}>
                {(["small", "default", "large"] as const).map(size => (
                    <div className={classes.example} key={size}>
                        <Icon icon={iconUrl} size={size} />
                        <span>{size}</span>
                    </div>
                ))}
            </div>
        </DemoSection>
    );
}

const useStyles = tss.withName({ IconDemo }).create(({ theme }) => ({
    label: {
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: theme.spacing(3),
    },
    select: {
        font: "inherit",
        color: theme.colors.useCases.contents["content-primary"],
        backgroundColor: theme.colors.useCases.surface["surface-secondary"],
        border: `1px solid ${theme.colors.useCases.borders["border-neutral-primary"]}`,
        borderRadius: theme.spacing(1),
        padding: theme.spacing(2),
    },
    icons: {
        display: "flex",
        flexWrap: "wrap",
        gap: theme.spacing(5),
        marginTop: theme.spacing(4),
        color: theme.colors.useCases.contents["content-focus"],
    },
    example: {
        display: "flex",
        alignItems: "center",
        gap: theme.spacing(2),
    },
}));
