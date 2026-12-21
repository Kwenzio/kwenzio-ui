import type { KwDataViewPassThrough } from "./types";

// the default KwDataView styles: a line between the header, the paginators, the
// items and the footer. The list and grid slots give the layout of the items
export const dataViewPreset: KwDataViewPassThrough = {
  root: { class: "flex flex-col divide-y divide-kw-border font-kw-body text-kw-body text-kw-fg" },
  header: { class: "px-kw-4 py-kw-3" },
  content: { class: "py-kw-2" },
  emptyMessage: { class: "px-kw-4 py-kw-6 text-center text-kw-fg-muted" },
  footer: { class: "px-kw-4 py-kw-3" },
};
