import { choiceInput, choiceRoot } from "../../theme/choice";
import { peerFocusRing } from "../../theme/focus";
import type { KwCheckboxPassThrough } from "./types";

// the default KwCheckbox styles. Checked and indeterminate fill the box
export const checkboxPreset: KwCheckboxPassThrough = {
  root: { class: [choiceRoot, "size-[1.25em]"] },
  input: { class: choiceInput },
  box: ({ state }) => ({
    class: [
      "flex size-full items-center justify-center rounded-kw-sm border transition-colors",
      peerFocusRing,
      state.checked || state.indeterminate
        ? "border-kw-primary bg-kw-primary text-kw-on-primary peer-enabled:peer-hover:border-kw-primary-hover peer-enabled:peer-hover:bg-kw-primary-hover"
        : "border-kw-border-strong bg-kw-bg data-[p~=filled]:bg-kw-surface not-data-[p~=invalid]:peer-enabled:peer-hover:border-kw-fg-muted",
      "data-[p~=invalid]:border-kw-error",
    ],
  }),
  icon: { class: "size-3/4 stroke-3" },
};
