import { field, fieldSize } from "../../theme/field";
import type { KwInputTextPassThrough } from "./types";

// the default KwInputText styles: the shared field look
export const inputTextPreset: KwInputTextPassThrough = {
  root: { class: [field, fieldSize] },
};
