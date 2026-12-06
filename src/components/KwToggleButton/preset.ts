import { fieldSize } from "../../theme/field";
import { focusRing } from "../../theme/focus";
import type { KwToggleButtonPassThrough } from "./types";

// the default KwToggleButton styles. It has the size of a field. When it is
// on (aria-pressed), it fills with the primary color
export const toggleButtonPreset: KwToggleButtonPassThrough = {
  root: ({ state }) => ({
    class: [
      "m-0 inline-flex cursor-pointer items-center justify-center rounded-kw-md border font-kw-body font-semibold transition-colors",
      fieldSize,
      focusRing,
      state.active
        ? "border-kw-primary bg-kw-primary text-kw-on-primary enabled:hover:border-kw-primary-hover enabled:hover:bg-kw-primary-hover"
        : "border-kw-border-strong bg-kw-bg text-kw-fg enabled:hover:bg-kw-surface",
      "data-[p~=invalid]:border-kw-error",
      "disabled:cursor-not-allowed disabled:opacity-50",
    ],
  }),
  content: { class: "inline-flex items-center gap-kw-2" },
  icon: { class: "shrink-0" },
};
