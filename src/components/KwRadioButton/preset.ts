import { choiceInput, choiceRoot } from "../../theme/choice";
import { peerFocusRing } from "../../theme/focus";
import type { KwRadioButtonPassThrough } from "./types";

// the default KwRadioButton styles. When checked, the circle fills and a dot shows
export const radioButtonPreset: KwRadioButtonPassThrough = {
  root: { class: [choiceRoot, "size-[1.25em]"] },
  input: { class: choiceInput },
  box: {
    class: [
      "flex size-full items-center justify-center rounded-full border transition-colors",
      peerFocusRing,
      "data-[p~=checked]:border-kw-primary data-[p~=checked]:bg-kw-primary data-[p~=checked]:peer-enabled:peer-hover:bg-kw-primary-hover",
      "not-data-[p~=checked]:border-kw-border-strong not-data-[p~=checked]:bg-kw-bg not-data-[p~=checked]:data-[p~=filled]:bg-kw-surface",
      "not-data-[p~=checked]:not-data-[p~=invalid]:peer-enabled:peer-hover:border-kw-fg-muted",
      "data-[p~=invalid]:border-kw-error",
    ],
  },
  icon: {
    class: "size-2/5 scale-0 rounded-full bg-kw-on-primary transition-transform data-[p~=checked]:scale-100 motion-reduce:transition-none",
  },
};
