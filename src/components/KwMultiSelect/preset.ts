import { fieldBox, fieldSize } from "../../theme/field";
import * as list from "../../theme/list";
import type { KwMultiSelectPassThrough } from "./types";

// the default KwMultiSelect styles. The root looks like a field. With
// `display="chip"`, the label holds the chips. The checkboxes show the selection
export const multiSelectPreset: KwMultiSelectPassThrough = {
  root: { class: fieldBox },
  labelContainer: { class: "min-w-0 flex-1 overflow-hidden" },
  label: {
    class: [
      "truncate",
      fieldSize,
      // `data-p` has placeholder when no option is selected, and has-chip when it shows chips
      "data-[p~=placeholder]:text-kw-fg-muted data-[p~=disabled]:cursor-not-allowed",
      "data-[p~=has-chip]:flex data-[p~=has-chip]:flex-wrap data-[p~=has-chip]:gap-kw-1 data-[p~=has-chip]:py-kw-1! data-[p~=has-chip]:ps-kw-1!",
    ],
  },
  chipItem: { class: "inline-flex" },
  clearIcon: { class: "me-kw-2 size-[1em] shrink-0 cursor-pointer text-kw-fg-muted hover:text-kw-fg" },
  dropdown: { class: "flex shrink-0 items-center pe-kw-3 text-kw-fg-muted" },
  dropdownIcon: { class: "size-[1em]" },
  loadingIcon: { class: "size-[1em] animate-spin" },
  overlay: { class: list.overlayPanel },
  // the "select all" checkbox, then the search field
  header: { class: [list.filterHeader, "flex items-center gap-kw-2 [&>[data-kw-name=icon-field]]:flex-1"] },
  filterIcon: { class: "size-[1em]" },
  listContainer: { class: list.listContainer },
  list: { class: list.list },
  optionGroup: { class: list.optionGroup },
  option: { class: list.checkOption },
  optionLabel: { class: "truncate" },
  emptyMessage: { class: list.emptyMessage },
};
