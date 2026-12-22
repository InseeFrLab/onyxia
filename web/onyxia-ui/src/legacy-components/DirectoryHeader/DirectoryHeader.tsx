import type { ReactNode } from "react";
import { tss } from "../../lib/tss.js";
import { Text } from "../Text/Text.js";
import { memo } from "react";
import { pxToNumber } from "../../tools/pxToNumber.js";
import { IconButton } from "../IconButton/IconButton.js";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";

/**
 * image:
 *
 * If you pass an <Avatar /> (always square) make sure to set width and height: 100%
 *
 * If it's an SVG define the CSS as follow
 * Put "100%" on the BIGGER dimension and "unset" on the other. (You can tell by the viewBox)
 *
 * e.g:
 *
 * -----
 * |   |
 * |   |
 * |   |
 * -----
 *
 * "height": "100%",
 * "width": "unset"
 *
 * It's ok to set padding (top bottom) to configure the spacing with the divider.
 *
 */
export type Props = {
    className?: string;
    image: ReactNode;
    title: ReactNode;
    subtitle?: ReactNode;
    onGoBack(): void;
    classes?: Partial<ReturnType<typeof useStyles>["classes"]>;
};

export const DirectoryHeader = memo((props: Props) => {
    const { className, image, title, subtitle, onGoBack } = props;

    const { classes, cx } = useStyles({
        classesOverrides: props.classes,
    });

    return (
        <div className={cx(classes.root, className)}>
            <div>
                <IconButton
                    size="large"
                    icon={ChevronLeftIcon}
                    onClick={onGoBack}
                />
            </div>
            <div className={classes.imageWrapper}>{image}</div>
            <div>
                <Text typo="object heading">{title}</Text>
                {subtitle !== undefined && (
                    <Text typo="caption" className={classes.subtitle}>
                        {subtitle}
                    </Text>
                )}
            </div>
        </div>
    );
});

const useStyles = tss.withName({ DirectoryHeader }).create(({ theme }) => ({
    root: {
        display: "flex",
        alignItems: "center",
        borderBottom: `1px solid ${theme.legacy.colors.useCases.typography.textTertiary}`,
    },
    imageWrapper: {
        margin: theme.legacy.spacing({ topBottom: 4, rightLeft: 3 }),
        marginLeft: theme.legacy.spacing(1),
        ...(() => {
            const height =
                pxToNumber(
                    theme.legacy.typography.variants["object heading"].style
                        .lineHeight,
                ) +
                pxToNumber(
                    theme.legacy.typography.variants["caption"].style
                        .lineHeight,
                ) +
                theme.legacy.spacing(2);

            return {
                width: height,
                height,
            };
        })(),
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
    },
    subtitle: {
        marginTop: theme.legacy.spacing(2),
        color: theme.legacy.colors.useCases.typography.textSecondary,
        textTransform: "capitalize",
    },
}));
