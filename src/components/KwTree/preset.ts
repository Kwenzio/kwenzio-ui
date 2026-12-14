import type { KwTreePassThrough } from "./types";

// the focus is on the node (role="treeitem"): the ring goes around its content row
const nodeFocusRing =
  "[[role=treeitem]:focus-visible>&]:outline-2 [[role=treeitem]:focus-visible>&]:outline-offset-2 [[role=treeitem]:focus-visible>&]:outline-kw-focus";

// a selected row is filled with the primary color. In checkbox mode the checkbox shows the selection
const selectedFill =
  "data-[p-selected=true]:not-has-[[data-kw-name=checkbox]]:bg-kw-primary data-[p-selected=true]:not-has-[[data-kw-name=checkbox]]:text-kw-on-primary";

// the default KwTree styles. PrimeVue puts the row state in data-p-selected and
// data-p-selectable, and data-p-leaf on the toggle button
export const treePreset: KwTreePassThrough = {
  root: { class: "relative flex flex-col gap-kw-2 font-kw-body text-kw-body text-kw-fg" },
  mask: { class: "absolute inset-0 z-10 flex items-center justify-center bg-kw-bg/60" },
  loadingIcon: { class: "size-8 animate-spin text-kw-primary" },
  filterIcon: { class: "size-[1em]" },
  // room for the focus ring: overflow-auto clips the outline of the edge nodes
  wrapper: { class: "overflow-auto p-1" },
  rootChildren: { class: "m-0 flex list-none flex-col gap-px p-0" },
  node: { class: "outline-none" },
  nodeContent: {
    class: [
      "flex items-center gap-kw-1 rounded-kw-md px-kw-2 py-kw-1 transition-colors",
      "data-[p-selectable=true]:cursor-pointer data-[p-selectable=true]:hover:bg-kw-surface",
      selectedFill,
      nodeFocusRing,
    ],
  },
  nodeToggleButton: {
    class:
      "inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-kw-sm border-0 bg-transparent p-0 text-current opacity-70 hover:opacity-100 data-[p-leaf=true]:invisible",
  },
  nodeToggleIcon: { class: "size-4" },
  nodeIcon: { class: "shrink-0 opacity-70 empty:hidden" },
  nodeLabel: { class: "min-w-0" },
  nodeChildren: { class: "m-0 mt-px flex list-none flex-col gap-px p-0 ps-kw-5" },
  dropPoint: { class: "h-0.5 rounded-kw-pill bg-kw-primary" },
  emptyMessage: { class: "px-kw-2 py-kw-3 text-kw-fg-muted" },
};
