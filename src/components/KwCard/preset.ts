import type { KwCardPassThrough } from "./types";

// the default KwCard styles
export const cardPreset: KwCardPassThrough = {
  root: {
    class:
      "flex flex-col overflow-hidden rounded-kw-lg border border-kw-border bg-kw-surface font-kw-body text-kw-body text-kw-fg shadow-kw-sm",
  },
  body: { class: "flex flex-col gap-kw-4 p-kw-5" },
  caption: { class: "flex flex-col gap-kw-1" },
  title: { class: "font-kw-display text-kw-h3 font-semibold" },
  subtitle: { class: "text-kw-body-sm text-kw-fg-muted" },
  footer: { class: "flex flex-wrap gap-kw-2" },
};
