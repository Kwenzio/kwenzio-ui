import type { KwenzioGlobalPT } from "../config";

// Kwenzio styles for Kwenzio components, applied through global PT
export const kwenzioPT: KwenzioGlobalPT = {
  emptyState: {
    root: { class: "flex flex-col items-center gap-kw-3 p-kw-6 text-center font-kw-body" },
    icon: { class: "flex text-kw-fg-muted" },
    // m-0: the same look with or without Tailwind's Preflight reset
    title: { class: "m-0 font-kw-display text-kw-h3 font-semibold text-kw-fg" },
    description: { class: "m-0 max-w-prose text-kw-body text-kw-fg-muted" },
    actions: { class: "mt-kw-2 flex flex-wrap justify-center gap-kw-2" },
  },
};
