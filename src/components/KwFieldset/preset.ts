import { focusRing } from "../../theme/focus";
import type { KwFieldsetPassThrough } from "./types";

// the default KwFieldset styles. The legend sits on the top border. With
// `toggleable`, the legend holds a <button> with the icon and the label
export const fieldsetPreset: KwFieldsetPassThrough = {
  // a collapsed fieldset is only its border and legend: less space at the bottom
  root: ({ state }) => ({
    class: [
      "m-0 min-w-0 rounded-kw-lg border border-kw-border px-kw-5 pt-kw-1 font-kw-body text-kw-body text-kw-fg",
      state.d_collapsed ? "pb-kw-2" : "pb-kw-5",
    ],
  }),
  legend: { class: "px-kw-2 data-[p~=toggleable]:px-kw-1" },
  legendLabel: { class: "font-semibold" },
  toggleButton: {
    class: [
      "flex cursor-pointer items-center gap-kw-2 rounded-kw-sm border-0 bg-transparent px-kw-2 py-kw-1",
      "font-kw-body text-kw-body text-kw-fg transition-colors hover:bg-kw-surface",
      focusRing,
    ],
  },
  toggleIcon: { class: "size-[1.125em] shrink-0 text-kw-fg-muted" },
};
