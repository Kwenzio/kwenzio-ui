import { focusRing } from "../../theme/focus";
import type {
  KwTabListPassThrough,
  KwTabPanelPassThrough,
  KwTabPanelsPassThrough,
  KwTabPassThrough,
  KwTabsPassThrough,
} from "./types";

// the tab list scrolls, so the ring is inside the tab: the list does not clip it
const insetFocusRing = "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-kw-focus";

// the scroll buttons sit over the start and the end of the list
const scrollButton = [
  "absolute top-0 z-10 flex h-full w-10 cursor-pointer items-center justify-center border-0 bg-kw-bg text-kw-fg-muted hover:text-kw-fg",
  "[&_svg]:size-[1.125em]",
  insetFocusRing,
].join(" ");

// the default styles of the KwTabs parts
export const tabsPreset: KwTabsPassThrough = {
  root: { class: "flex flex-col font-kw-body text-kw-body text-kw-fg" },
};

// PrimeVue sets the `left` and `width` of the active bar under the active tab
export const tabListPreset: KwTabListPassThrough = {
  root: { class: "relative flex" },
  prevButton: { class: [scrollButton, "start-0"] },
  nextButton: { class: [scrollButton, "end-0"] },
  content: { class: "flex-1 overflow-x-auto [scrollbar-width:none]" },
  tabList: { class: "relative flex border-b border-kw-border" },
  activeBar: { class: "absolute -bottom-px h-0.5 bg-kw-primary transition-[left,width] duration-200" },
};

export const tabPreset: KwTabPassThrough = {
  root: {
    class: [
      "flex shrink-0 cursor-pointer items-center gap-kw-2 border-0 bg-transparent px-kw-4 py-kw-3 whitespace-nowrap",
      "font-kw-body text-kw-body font-medium text-kw-fg-muted transition-colors",
      "enabled:hover:text-kw-fg data-[p-active=true]:text-kw-fg",
      "disabled:cursor-not-allowed disabled:opacity-50",
      insetFocusRing,
    ],
  },
};

export const tabPanelsPreset: KwTabPanelsPassThrough = {
  root: { class: "py-kw-4" },
};

// a panel can get keyboard focus (tabindex 0)
export const tabPanelPreset: KwTabPanelPassThrough = {
  root: { class: ["rounded-kw-sm", focusRing] },
};
