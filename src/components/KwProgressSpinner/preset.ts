import type { KwProgressSpinnerPassThrough } from "./types";

// the default KwProgressSpinner styles
export const progressSpinnerPreset: KwProgressSpinnerPassThrough = {
  root: { class: "relative inline-block size-kw-7" },
  // unstyled mode removes PrimeVue's animation
  spin: { class: "size-full animate-spin" },
  // a part of the circle, so the rotation shows
  circle: { class: "stroke-kw-primary [stroke-dasharray:90_150] [stroke-linecap:round]" },
};
