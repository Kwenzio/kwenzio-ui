import { focusRing } from "../../theme/focus";
import type { KwBreadcrumbPassThrough } from "./types";

// the default KwBreadcrumb styles. The last item is the current page
export const breadcrumbPreset: KwBreadcrumbPassThrough = {
  root: { class: "font-kw-body text-kw-body-sm" },
  list: { class: "m-0 flex list-none flex-wrap items-center gap-kw-2 p-0" },
  item: { class: "flex items-center" },
  itemLink: {
    class: [
      "flex items-center gap-kw-1 rounded-kw-sm text-kw-fg-muted no-underline transition-colors hover:text-kw-fg",
      "in-[li:last-child]:text-kw-fg aria-[current=page]:text-kw-fg aria-[current=page]:font-medium",
      // the slot icons get no pt attributes, so the link sizes them
      "[&_svg]:size-[1.125em] [&_svg]:shrink-0",
      focusRing,
    ],
  },
  itemIcon: { class: "size-[1.125em] shrink-0" },
  separator: { class: "flex items-center text-kw-fg-muted" },
  separatorIcon: { class: "size-[1em]" },
};
