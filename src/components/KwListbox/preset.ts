import * as list from "../../theme/list";
import type { KwListboxPassThrough } from "./types";

// the focus is on the inner role="listbox": the ring goes around the whole box
const listFocusRing =
  "has-[[role=listbox]:focus-visible]:outline-2 has-[[role=listbox]:focus-visible]:outline-offset-2 has-[[role=listbox]:focus-visible]:outline-kw-focus";

// the default KwListbox styles: a bordered box with the shared option list.
// `data-p` on the root has invalid and disabled
export const listboxPreset: KwListboxPassThrough = {
  root: {
    class: [
      "box-border overflow-hidden rounded-kw-md border border-kw-border-strong bg-kw-bg font-kw-body text-kw-body text-kw-fg",
      listFocusRing,
      "data-[p~=invalid]:border-kw-error data-[p~=disabled]:cursor-not-allowed data-[p~=disabled]:opacity-50",
    ],
  },
  header: { class: list.filterHeader },
  filterIcon: { class: "size-[1em]" },
  listContainer: { class: list.listContainer },
  list: { class: [list.list, "outline-none"] },
  optionGroup: { class: list.optionGroup },
  option: { class: list.option },
  optionCheckIcon: { class: "size-[1em] shrink-0" },
  optionBlankIcon: { class: "size-[1em] shrink-0" },
  emptyMessage: { class: list.emptyMessage },
};
