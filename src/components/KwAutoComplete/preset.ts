import { fieldBox, fieldButton, fieldEndIcon } from "../../theme/field";
import * as list from "../../theme/list";
import type { KwAutoCompletePassThrough } from "./types";

// the default KwAutoComplete styles. One value: the input has the KwInputText
// styles. Many values (`multiple`): the list of chips looks like a field
export const autoCompletePreset: KwAutoCompletePassThrough = {
  root: { class: "relative inline-flex data-[p~=fluid]:flex data-[p~=fluid]:w-full" },
  inputMultiple: {
    class: [
      fieldBox,
      "peer flex-1 cursor-text! list-none flex-wrap gap-kw-1 p-kw-1 data-[p-has-dropdown=true]:rounded-e-none",
    ],
  },
  chipItem: { class: "inline-flex" },
  inputChip: { class: "flex min-w-16 flex-1" },
  input: { class: "w-full min-w-0 border-0 bg-transparent px-kw-2 py-kw-1 text-kw-fg outline-none placeholder:text-kw-fg-muted" },
  loader: { class: [fieldEndIcon, "animate-spin"] },
  clearIcon: { class: [fieldEndIcon, "pointer-events-auto cursor-pointer hover:text-kw-fg"] },
  dropdown: { class: fieldButton },
  dropdownIcon: { class: "size-[1em]" },
  overlay: { class: list.overlayPanel },
  listContainer: { class: list.listContainer },
  list: { class: list.list },
  optionGroup: { class: list.optionGroup },
  option: { class: list.option },
  emptyMessage: { class: list.emptyMessage },
};
