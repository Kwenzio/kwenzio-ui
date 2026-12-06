import type { KwSelectButtonPassThrough } from "./types";

// the default KwSelectButton styles. The options (KwToggleButton) join in one
// row: only the first and the last have round corners
export const selectButtonPreset: KwSelectButtonPassThrough = {
  root: {
    class: [
      "inline-flex align-middle",
      "[&>button]:rounded-none [&>button:first-child]:rounded-s-kw-md [&>button:last-child]:rounded-e-kw-md",
      "[&>button:not(:first-child)]:-ms-px [&>button:focus-visible]:z-1",
      "data-[p~=invalid]:[&>button]:border-kw-error",
    ],
  },
};
