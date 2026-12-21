import type { SplitterProps } from "primevue/splitter";
import { focusRing } from "../../theme/focus";
import type { KwSplitterPanelPassThrough, KwSplitterPassThrough } from "./types";

const vertical = (p: Readonly<SplitterProps>): boolean => p.layout === "vertical";

// a splitter inside a panel fills it, with no second border
const nested = [
  "[[data-kw-name=splitter-panel]>&]:h-full",
  "[[data-kw-name=splitter-panel]>&]:rounded-none",
  "[[data-kw-name=splitter-panel]>&]:border-0",
];

// the default KwSplitter styles. PrimeVue sets the gutter size and the panel sizes inline
export const splitterPreset: KwSplitterPassThrough = {
  root: ({ props }) => ({
    class: [
      "flex overflow-hidden rounded-kw-lg border border-kw-border bg-kw-surface font-kw-body text-kw-body text-kw-fg",
      "data-[p-resizing=true]:select-none",
      vertical(props) ? "flex-col" : "flex-row",
      nested,
    ],
  }),
  gutter: ({ props }) => ({
    class: [
      "flex shrink-0 grow-0 items-center justify-center bg-kw-border transition-colors",
      "hover:bg-kw-border-strong data-[p-gutter-resizing=true]:bg-kw-primary",
      vertical(props) ? "cursor-row-resize" : "cursor-col-resize",
    ],
  }),
  gutterHandle: ({ props }) => ({
    class: ["rounded-kw-pill bg-kw-fg-muted", vertical(props) ? "w-6" : "h-6", focusRing],
  }),
};

export const splitterPanelPreset: KwSplitterPanelPassThrough = {
  root: { class: "grow overflow-hidden" },
};
