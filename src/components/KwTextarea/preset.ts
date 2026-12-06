import { field, fieldSize } from "../../theme/field";
import type { KwTextareaPassThrough } from "./types";

// the default KwTextarea styles: the shared field look.
// With autoResize, PrimeVue sets the height, so the user cannot resize it
export const textareaPreset: KwTextareaPassThrough = {
  root: ({ props }) => ({
    class: [field, fieldSize, "block", props.autoResize ? "resize-none overflow-hidden" : "resize-y"],
  }),
};
