import { fieldBox, fieldSize } from "../../theme/field";
import * as list from "../../theme/list";
import type { KwSelectPassThrough } from "./types";

// the default KwSelect styles. The root looks like a field. The label has the
// field padding and size. The overlay is the shared option list
export const selectPreset: KwSelectPassThrough = {
  root: { class: fieldBox },
  label: {
    class: [
      "flex-1 truncate bg-transparent outline-none",
      fieldSize,
      // `data-p` has placeholder when no option is selected
      "data-[p~=placeholder]:text-kw-fg-muted data-[p~=disabled]:cursor-not-allowed",
    ],
  },
  clearIcon: { class: "me-kw-2 size-[1em] shrink-0 cursor-pointer text-kw-fg-muted hover:text-kw-fg" },
  dropdown: { class: "flex shrink-0 items-center pe-kw-3 text-kw-fg-muted" },
  dropdownIcon: { class: "size-[1em]" },
  loadingIcon: { class: "size-[1em] animate-spin" },
  overlay: { class: list.overlayPanel },
  header: { class: list.filterHeader },
  filterIcon: { class: "size-[1em]" },
  listContainer: { class: list.listContainer },
  list: { class: list.list },
  optionGroup: { class: list.optionGroup },
  option: { class: list.option },
  optionLabel: { class: "truncate" },
  optionCheckIcon: { class: "size-[1em] shrink-0" },
  optionBlankIcon: { class: "size-[1em] shrink-0" },
  emptyMessage: { class: list.emptyMessage },
};
