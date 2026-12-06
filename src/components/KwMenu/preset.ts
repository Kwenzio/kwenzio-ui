import * as menu from "../../theme/menu";
import type { KwMenuPassThrough } from "./types";

// the default KwMenu styles. The item state is in the `pt` context
export const menuPreset: KwMenuPassThrough = {
  root: ({ props }) => ({ class: [menu.menuPanel, props.popup ? menu.popupMenu : ""] }),
  list: { class: menu.menuList },
  submenuLabel: { class: "px-kw-3 pt-kw-2 pb-kw-1 text-kw-body-sm font-semibold text-kw-fg-muted" },
  item: ({ state }) => ({ class: menu.menuItem(state) }),
  itemContent: ({ state }) => ({ class: menu.menuItemContent(state) }),
  itemLink: { class: menu.menuItemLink },
  itemIcon: { class: menu.menuItemIcon },
  itemLabel: { class: "flex-1" },
  separator: { class: menu.menuSeparator },
  start: { class: menu.menuStartEnd },
  end: { class: menu.menuStartEnd },
};
