import { focusRing } from "../../theme/focus";
import type { KwPaginatorPassThrough } from "./types";

// the page buttons: first, previous, the page numbers, next, last
const pageButton = [
  "box-border inline-flex h-9 min-w-9 cursor-pointer items-center justify-center rounded-kw-md border-0 bg-transparent px-kw-2",
  "font-kw-body text-kw-body text-kw-fg-muted transition-colors",
  "disabled:cursor-not-allowed disabled:opacity-50",
  focusRing,
].join(" ");

const hover = "enabled:hover:bg-kw-surface enabled:hover:text-kw-fg";

// the default KwPaginator styles. The current page is filled
export const paginatorPreset: KwPaginatorPassThrough = {
  paginatorContainer: { class: "font-kw-body text-kw-fg" },
  root: { class: "flex flex-wrap items-center justify-center gap-kw-2 px-kw-4 py-kw-2" },
  content: { class: "flex flex-wrap items-center justify-center gap-kw-1" },
  contentStart: { class: "me-auto" },
  contentEnd: { class: "ms-auto" },
  first: { class: [pageButton, hover] },
  firstIcon: { class: "size-[1.125em]" },
  prev: { class: [pageButton, hover] },
  prevIcon: { class: "size-[1.125em]" },
  next: { class: [pageButton, hover] },
  nextIcon: { class: "size-[1.125em]" },
  last: { class: [pageButton, hover] },
  lastIcon: { class: "size-[1.125em]" },
  pages: { class: "flex items-center gap-kw-1" },
  page: {
    class: [
      pageButton,
      "data-[p-active=true]:bg-kw-primary data-[p-active=true]:text-kw-on-primary data-[p-active=true]:hover:bg-kw-primary-hover",
      "not-data-[p-active=true]:hover:bg-kw-surface not-data-[p-active=true]:hover:text-kw-fg",
    ],
  },
  current: { class: "px-kw-2 text-kw-body-sm text-kw-fg-muted" },
};
