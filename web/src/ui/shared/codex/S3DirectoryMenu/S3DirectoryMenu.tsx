import { useEffect, useRef, useState, type MouseEvent } from "react";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import MenuList from "@mui/material/MenuList";
import Paper from "@mui/material/Paper";
import Popper from "@mui/material/Popper";
import Divider from "@mui/material/Divider";
import { Icon, type IconProps } from "onyxia-ui/Icon";
import { getIconUrlByName } from "lazy-icons";
import { tss } from "tss";

export type S3DirectoryMenuAction = {
    id: string;
    label: string;
    icon: IconProps["icon"];
    /** Undefined callbacks keep an existing action visible, but disabled. */
    onClick: (() => void) | undefined;
    actions?: never;
};

export type S3DirectoryMenuSubmenu = {
    id: string;
    label: string;
    icon: IconProps["icon"];
    actions: S3DirectoryMenuAction[];
    onClick?: never;
};

export type S3DirectoryMenuProps = {
    className?: string;
    id: string;
    labelledBy: string;
    anchorEl: HTMLElement | null;
    onClose: () => void;
    /** Already translated actions, grouped in display order. Empty groups and submenus are omitted. */
    actionGroups: (S3DirectoryMenuAction | S3DirectoryMenuSubmenu)[][];
};

export function S3DirectoryMenu(props: S3DirectoryMenuProps) {
    const { className, id, labelledBy, anchorEl, onClose, actionGroups } = props;
    const { classes, cx } = useStyles();
    const updateSubmenuPosition = useRef<(() => void) | undefined>(undefined);
    const [submenu, setSubmenu] = useState<
        | {
              id: string;
              anchorEl: HTMLElement;
              shouldFocus: boolean;
          }
        | undefined
    >(undefined);

    useEffect(() => setSubmenu(undefined), [anchorEl]);

    const submenuActions = actionGroups
        .flat()
        .find(action => action.id === submenu?.id)?.actions;
    const isSubmenuOpen =
        anchorEl !== null &&
        submenu !== undefined &&
        submenuActions !== undefined &&
        submenuActions.length > 0;
    const submenuId = `${id}-submenu`;
    const submenuTriggerId = (actionId: string) => `${id}-${actionId}`;

    const close = () => {
        setSubmenu(undefined);
        onClose();
    };
    const openSubmenu = (
        actionId: string,
        anchorEl: HTMLElement,
        shouldFocus: boolean
    ) => {
        setSubmenu({ id: actionId, anchorEl, shouldFocus });
    };
    const closeSubmenuOnHover = (event: MouseEvent<HTMLLIElement>) => {
        if (submenu === undefined) return;
        setSubmenu(undefined);
        event.currentTarget.focus();
    };
    const renderAction = (action: S3DirectoryMenuAction, isInMainMenu: boolean) => (
        <MenuItem
            key={action.id}
            className={classes.item}
            disabled={action.onClick === undefined}
            onMouseEnter={isInMainMenu ? closeSubmenuOnHover : undefined}
            onFocus={isInMainMenu ? () => setSubmenu(undefined) : undefined}
            onClick={() => {
                close();
                action.onClick?.();
            }}
        >
            <Icon className={classes.icon} icon={action.icon} />
            {action.label}
        </MenuItem>
    );

    return (
        <>
            <Menu
                open={anchorEl !== null}
                anchorEl={anchorEl}
                onClose={close}
                disableEnforceFocus={isSubmenuOpen}
                anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
                transformOrigin={{ vertical: "top", horizontal: "left" }}
                slotProps={{
                    paper: { className: cx(classes.root, className) },
                    // The anchor moves while the parent menu scales in.
                    transition: { onEntered: () => updateSubmenuPosition.current?.() }
                }}
                MenuListProps={{
                    id,
                    "aria-labelledby": labelledBy,
                    className: classes.list
                }}
            >
                {actionGroups
                    .map(group =>
                        group.filter(
                            action =>
                                action.actions === undefined || action.actions.length > 0
                        )
                    )
                    .filter(group => group.length > 0)
                    .flatMap((group, groupIndex) => [
                        ...(groupIndex === 0
                            ? []
                            : [
                                  <Divider
                                      key={`divider-${groupIndex}`}
                                      component="li"
                                      className={classes.divider}
                                  />
                              ]),
                        ...group.map(action =>
                            action.actions === undefined ? (
                                renderAction(action, true)
                            ) : (
                                <MenuItem
                                    key={action.id}
                                    id={submenuTriggerId(action.id)}
                                    className={classes.item}
                                    aria-haspopup="menu"
                                    aria-expanded={
                                        isSubmenuOpen && submenu.id === action.id
                                    }
                                    aria-controls={
                                        isSubmenuOpen && submenu.id === action.id
                                            ? submenuId
                                            : undefined
                                    }
                                    onMouseEnter={event =>
                                        openSubmenu(action.id, event.currentTarget, false)
                                    }
                                    onClick={event =>
                                        openSubmenu(action.id, event.currentTarget, true)
                                    }
                                    onKeyDown={event => {
                                        if (event.key !== "ArrowRight") return;
                                        event.preventDefault();
                                        event.stopPropagation();
                                        openSubmenu(action.id, event.currentTarget, true);
                                    }}
                                >
                                    <Icon className={classes.icon} icon={action.icon} />
                                    {action.label}
                                    <Icon
                                        className={cx(classes.icon, classes.chevron)}
                                        icon={getIconUrlByName("ChevronRight")}
                                    />
                                </MenuItem>
                            )
                        )
                    ])}
            </Menu>
            {isSubmenuOpen && (
                <Popper
                    open
                    anchorEl={submenu.anchorEl}
                    popperRef={instance => {
                        updateSubmenuPosition.current = instance?.forceUpdate;
                    }}
                    placement="right-start"
                    modifiers={[
                        { name: "offset", options: { offset: [0, 8] } },
                        { name: "flip", options: { fallbackPlacements: ["left-start"] } },
                        {
                            name: "preventOverflow",
                            options: { altAxis: true, tether: false }
                        }
                    ]}
                    sx={theme => ({ zIndex: theme.zIndex.modal + 1 })}
                >
                    <Paper className={cx(classes.root, classes.submenuPaper, className)}>
                        <MenuList
                            id={submenuId}
                            aria-labelledby={submenuTriggerId(submenu.id)}
                            className={classes.list}
                            autoFocus={
                                submenu.shouldFocus &&
                                submenuActions.every(
                                    action => action.onClick === undefined
                                )
                            }
                            autoFocusItem={submenu.shouldFocus}
                            onKeyDown={event => {
                                event.stopPropagation();
                                if (event.key === "ArrowLeft" || event.key === "Escape") {
                                    event.preventDefault();
                                    setSubmenu(undefined);
                                    submenu.anchorEl.focus();
                                } else if (event.key === "Tab") {
                                    event.preventDefault();
                                    close();
                                }
                            }}
                        >
                            {submenuActions.map(action => renderAction(action, false))}
                        </MenuList>
                    </Paper>
                </Popper>
            )}
        </>
    );
}

const useStyles = tss.withName({ S3DirectoryMenu }).create(({ theme }) => ({
    root: {
        marginTop: theme.legacy.spacing(1),
        width: 300,
        maxWidth: "calc(100vw - 32px)",
        borderRadius: 12,
        backgroundColor: theme.legacy.colors.useCases.surfaces.surface1,
        backgroundImage: "none",
        color: theme.legacy.colors.useCases.typography.textPrimary,
        boxShadow: theme.shadows[4]
    },
    submenuPaper: { marginTop: 0 },
    chevron: { marginLeft: "auto" },
    list: {
        display: "flex",
        flexDirection: "column",
        gap: theme.legacy.spacing(1),
        padding: theme.legacy.spacing(2)
    },
    item: {
        ...theme.legacy.typography.variants["label 1"].style,
        minHeight: 32,
        gap: theme.legacy.spacing(1),
        padding: `${theme.legacy.spacing(1)} ${theme.legacy.spacing(2)}`,
        borderRadius: 8,
        whiteSpace: "normal",
        "&:hover, &.Mui-focusVisible": {
            backgroundColor: theme.legacy.colors.useCases.surfaces.surface2
        }
    },
    icon: {
        width: 16,
        height: 16,
        flexShrink: 0
    },
    divider: {
        "&.MuiDivider-root": {
            margin: 0,
            borderColor: theme.legacy.colors.useCases.surfaces.surface2
        }
    }
}));
