import type { KwPanelPassThrough } from "./types";

// the default KwPanel styles: a box like KwCard, with a header row. The
// toggle button gets the KwButton styles (text, rounded, secondary)
export const panelPreset: KwPanelPassThrough = {
  root: {
    class: "overflow-hidden rounded-kw-lg border border-kw-border bg-kw-surface font-kw-body text-kw-body text-kw-fg",
  },
  header: { class: "flex items-center justify-between gap-kw-2 px-kw-5 py-kw-3 data-[p~=toggleable]:py-kw-2" },
  title: { class: "font-kw-display text-kw-h3 font-semibold" },
  headerActions: { class: "ms-auto flex items-center gap-kw-1 [&_svg]:size-[1.125em]" },
  content: { class: "px-kw-5 pb-kw-5" },
  footer: { class: "flex flex-wrap gap-kw-2 px-kw-5 pb-kw-5" },
};
