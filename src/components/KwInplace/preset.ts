import { focusRing } from "../../theme/focus";
import type { KwInplacePassThrough } from "./types";

// the default KwInplace styles: the display looks like text until hover, as a
// text button does. The content keeps the layout of the user's own fields
export const inplacePreset: KwInplacePassThrough = {
  root: { class: "font-kw-body text-kw-body text-kw-fg" },
  display: {
    class: [
      "inline-flex cursor-pointer items-center gap-kw-2 rounded-kw-sm px-kw-2 py-kw-1 transition-colors hover:bg-kw-surface",
      "data-[p-disabled=true]:cursor-not-allowed data-[p-disabled=true]:opacity-50 data-[p-disabled=true]:hover:bg-transparent",
      focusRing,
    ],
  },
  content: { class: "inline-flex items-center gap-kw-2" },
};
