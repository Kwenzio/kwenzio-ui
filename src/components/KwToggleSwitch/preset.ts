import { choiceInput, choiceRoot } from "../../theme/choice";
import { peerFocusRing } from "../../theme/focus";
import type { KwToggleSwitchPassThrough } from "./types";

// the default KwToggleSwitch styles. The handle moves with `start`, so it also
// moves the correct way in a right-to-left page
export const toggleSwitchPreset: KwToggleSwitchPassThrough = {
  root: { class: [choiceRoot, "h-[1.5em] w-[2.75em]"] },
  input: { class: choiceInput },
  slider: {
    class: [
      "absolute inset-0 rounded-kw-pill transition-colors",
      peerFocusRing,
      "bg-kw-fg-muted data-[p~=checked]:bg-kw-primary",
      "data-[p~=checked]:peer-enabled:peer-hover:bg-kw-primary-hover not-data-[p~=checked]:peer-enabled:peer-hover:bg-kw-fg",
      "data-[p~=invalid]:outline-1 data-[p~=invalid]:outline-kw-error",
    ],
  },
  handle: {
    class: [
      "absolute top-1/2 start-[0.1875em] flex size-[1.125em] -translate-y-1/2 items-center justify-center rounded-full bg-kw-bg text-kw-fg shadow-kw-sm",
      "transition-[inset-inline-start] motion-reduce:transition-none",
      "data-[p~=checked]:start-[calc(100%-1.3125em)]",
    ],
  },
};
