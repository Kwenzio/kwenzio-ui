import { focusRing } from "../../theme/focus";
import type { KwChipPassThrough } from "./types";

// the default KwChip styles
export const chipPreset: KwChipPassThrough = {
  root: {
    class:
      "inline-flex items-center gap-kw-2 rounded-kw-pill border border-kw-border bg-kw-surface px-kw-3 py-kw-1 font-kw-body text-kw-body-sm text-kw-fg",
  },
  // the image fills the start of the chip
  image: { class: "-ms-kw-2 size-kw-5 rounded-kw-pill object-cover" },
  icon: { class: "size-[1em] shrink-0" },
  label: { class: "leading-tight" },
  removeIcon: {
    class: [
      "size-[1em] shrink-0 cursor-pointer rounded-kw-pill text-kw-fg-muted transition-colors hover:text-kw-fg",
      focusRing,
    ],
  },
};
