import * as menu from "../../theme/menu";
import type { KwTieredMenuPassThrough } from "./types";

// the default KwTieredMenu styles. The item state is in the `pt` context.
// PrimeVue shows a submenu with an inline `display`, and sets its position
export const tieredMenuPreset: KwTieredMenuPassThrough = {
  root: ({ props }) => ({ class: [menu.menuPanel, props.popup ? menu.popupMenu : ""] }),
  rootList: { class: menu.menuList },
  item: ({ state }) => ({ class: ["relative", menu.menuItem(state)] }),
  itemContent: ({ state }) => ({ class: menu.menuItemContent(state) }),
  itemLink: { class: menu.menuItemLink },
  itemIcon: { class: menu.menuItemIcon },
  itemLabel: { class: "flex-1" },
  submenuIcon: { class: "ms-auto size-[1em] shrink-0 text-kw-fg-muted" },
  separator: { class: menu.menuSeparator },
  submenu: { class: [menu.menuPanel, menu.menuList, "absolute z-10 shadow-kw-md"] },
  start: { class: menu.menuStartEnd },
  end: { class: menu.menuStartEnd },
};
