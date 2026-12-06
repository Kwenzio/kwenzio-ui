import { focusRing } from "../../theme/focus";
import type {
  KwAccordionContentPassThrough,
  KwAccordionHeaderPassThrough,
  KwAccordionPanelPassThrough,
  KwAccordionPassThrough,
} from "./types";

// the default styles of the KwAccordion parts. A line separates the panels
export const accordionPreset: KwAccordionPassThrough = {
  root: { class: "flex flex-col font-kw-body text-kw-body text-kw-fg" },
};

export const accordionPanelPreset: KwAccordionPanelPassThrough = {
  root: { class: "border-b border-kw-border data-[p-disabled=true]:opacity-50" },
};

// the header is a <button>. PrimeVue disables it in a disabled panel
export const accordionHeaderPreset: KwAccordionHeaderPassThrough = {
  root: {
    class: [
      "my-kw-1 flex w-full cursor-pointer items-center justify-between gap-kw-2 rounded-kw-sm border-0 bg-transparent px-kw-2 py-kw-3",
      "text-start font-kw-body text-kw-body font-medium text-kw-fg transition-colors",
      "enabled:hover:bg-kw-surface disabled:cursor-not-allowed",
      focusRing,
    ],
  },
  toggleicon: { class: "size-[1.125em] shrink-0 text-kw-fg-muted" },
};

export const accordionContentPreset: KwAccordionContentPassThrough = {
  content: { class: "px-kw-2 pb-kw-4" },
};
