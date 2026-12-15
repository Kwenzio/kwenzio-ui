import { focusWithinRing } from "../../theme/focus";
import type { KwRatingPassThrough } from "./types";

// the default KwRating styles. Each option holds a hidden radio input and its
// star. PrimeVue puts active, readonly and disabled in the option's `data-p`
export const ratingPreset: KwRatingPassThrough = {
  root: { class: "inline-flex items-center gap-kw-1 data-[p~=disabled]:opacity-50" },
  option: {
    class: [
      "relative inline-flex cursor-pointer rounded-kw-sm text-kw-fg-muted transition-colors",
      "data-[p~=active]:text-kw-primary not-data-[p~=readonly]:not-data-[p~=disabled]:hover:text-kw-primary-hover",
      "data-[p~=readonly]:cursor-default data-[p~=disabled]:cursor-not-allowed",
      focusWithinRing,
    ],
  },
  onIcon: { class: "size-[1.25em] fill-current" },
  offIcon: { class: "size-[1.25em]" },
  // the radio inputs: hidden, but a screen reader and the keyboard use them
  hiddenOptionInputContainer: { class: "sr-only" },
};
