// the shared look of the menus: Menu and TieredMenu. Internal. PrimeVue gives
// the item state (focused, active, disabled) in the `pt` context
export const menuPanel =
  "box-border min-w-48 rounded-kw-md border border-kw-border bg-kw-bg p-kw-1 font-kw-body text-kw-body text-kw-fg";

// a popup menu floats over the page. PrimeVue sets `top` and `left`
export const popupMenu = "absolute mt-kw-1 shadow-kw-md";

// the list has keyboard focus: the focused item shows it (aria-activedescendant)
export const menuList = "m-0 flex list-none flex-col gap-px p-0 outline-none";

export const menuItem = (state: { disabled?: boolean }): string =>
  state.disabled ? "cursor-not-allowed opacity-50" : "";

// the focused item (keyboard or mouse) and the item with an open submenu are filled
export const menuItemContent = (state: { focused?: boolean; active?: boolean; disabled?: boolean }): string[] => [
  "rounded-kw-sm text-kw-fg transition-colors",
  state.disabled ? "" : "cursor-pointer",
  state.focused || state.active ? "bg-kw-surface" : "",
];

// the slot icons get no pt attributes, so the link sizes them
export const menuItemLink =
  "flex items-center gap-kw-2 px-kw-3 py-kw-2 text-inherit no-underline [&_svg]:size-[1.125em] [&_svg]:shrink-0 [&_svg]:text-kw-fg-muted";

export const menuItemIcon = "size-[1.125em] shrink-0 text-kw-fg-muted";

export const menuSeparator = "my-kw-1 border-t border-kw-border";

export const menuStartEnd = "px-kw-3 py-kw-2";
