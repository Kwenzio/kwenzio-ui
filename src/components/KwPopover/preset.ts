import type { KwPopoverPassThrough } from "./types";

// the default KwPopover styles. PrimeVue sets `top` and `left`. The margin
// keeps a gap to the target: above the target when PrimeVue flips it
export const popoverPreset: KwPopoverPassThrough = {
  root: {
    class: [
      "absolute mt-kw-2 data-[p-popover-flipped=true]:-mt-kw-2",
      "box-border rounded-kw-md border border-kw-border bg-kw-bg text-kw-fg shadow-kw-md",
      "font-kw-body text-kw-body",
    ],
  },
  content: { class: "p-kw-4" },
};
