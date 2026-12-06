import type { KwIconFieldPassThrough } from "./types";

// the default KwIconField styles. A KwInputIcon before the field is at the
// start, a KwInputIcon after the field is at the end. The field gets room
// for the icon: a gap, a 1em icon and a gap
export const iconFieldPreset: KwIconFieldPassThrough = {
  root: {
    class: [
      "relative",
      "[&>[data-kw-name=input-icon]:first-child]:start-kw-3",
      "[&>[data-kw-name=input-icon]:last-child]:end-kw-3",
      "[&>[data-kw-name=input-icon]:first-child~*]:ps-[calc(var(--spacing-kw-3)*2+1em)]",
      "[&>*:has(+[data-kw-name=input-icon]:last-child)]:pe-[calc(var(--spacing-kw-3)*2+1em)]",
    ],
  },
};
