import type { KwTooltipPassThrough } from "./types";

// the default tooltip styles: the page colors, inverted. PrimeVue puts the
// position in `data-p-position` on the root, and places the arrow with inline styles
export const tooltipPreset: KwTooltipPassThrough = {
  root: {
    class: [
      "group absolute max-w-xs",
      "data-[p-position=top]:py-kw-1 data-[p-position=bottom]:py-kw-1 data-[p-position=left]:px-kw-1 data-[p-position=right]:px-kw-1",
    ],
  },
  text: {
    class: "rounded-kw-sm bg-kw-fg px-kw-2 py-kw-1 font-kw-body text-kw-body-sm break-words whitespace-pre-line text-kw-bg shadow-kw-md",
  },
  // a turned square. Its center is on the edge of the text box
  arrow: {
    class: [
      "absolute size-2 rotate-45 bg-kw-fg",
      "group-data-[p-position=top]:-translate-x-1/2 group-data-[p-position=bottom]:-translate-x-1/2",
      "group-data-[p-position=left]:-translate-y-1/2 group-data-[p-position=right]:-translate-y-1/2",
    ],
  },
};
