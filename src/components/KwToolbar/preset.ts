import type { KwToolbarPassThrough } from "./types";

// the default KwToolbar styles: one row with 3 groups. The start group is at
// the start, the end group at the end. The rows wrap on a narrow screen
const group = "flex flex-wrap items-center gap-kw-2";

export const toolbarPreset: KwToolbarPassThrough = {
  root: {
    class: "flex flex-wrap items-center justify-between gap-kw-2 rounded-kw-lg border border-kw-border bg-kw-surface p-kw-3 font-kw-body text-kw-body text-kw-fg",
  },
  start: { class: group },
  center: { class: group },
  end: { class: group },
};
