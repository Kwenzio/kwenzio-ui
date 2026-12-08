import { focusRing } from "../../theme/focus";
import { overlayPanel } from "../../theme/list";
import type { KwPasswordContextProps, KwPasswordPassThrough } from "./types";

// the room at the end of the input for the toggle and the clear icon.
// `!` wins over the size padding of the input, which has a stronger selector
const inputEnd = (props: KwPasswordContextProps) => {
  if (props.toggleMask && props.showClear) return "[&>input]:pe-[calc(2em+var(--spacing-kw-3)*3)]!";
  if (props.toggleMask || props.showClear) return "[&>input]:pe-[calc(1em+var(--spacing-kw-3)*2)]!";
  return "";
};

const endIcon = "absolute top-1/2 size-[1em] -translate-y-1/2 cursor-pointer text-kw-fg-muted hover:text-kw-fg";

// the toggle is a button (see KwPassword.vue), so it gets the focus ring
const toggle = { class: [endIcon, "end-kw-3 rounded-kw-sm", focusRing] };

// the default KwPassword styles. The input has the KwInputText styles. The
// overlay shows the strength: PrimeVue puts weak, medium or strong in the bar's `data-p`
export const passwordPreset: KwPasswordPassThrough = {
  root: ({ props }) => ({
    class: [
      "relative inline-flex align-middle font-kw-body data-[p~=fluid]:flex data-[p~=fluid]:w-full",
      "[&>input]:min-w-0 [&>input]:flex-1",
      props.size === "small" ? "text-kw-body-sm" : props.size === "large" ? "text-kw-body-lg" : "text-kw-body",
      inputEnd(props),
    ],
  }),
  maskIcon: toggle,
  unmaskIcon: toggle,
  clearIcon: ({ props }) => ({
    class: [endIcon, props.toggleMask ? "end-[calc(1em+var(--spacing-kw-3)*2)]" : "end-kw-3"],
  }),
  overlay: { class: [overlayPanel, "p-kw-3"] },
  content: { class: "flex flex-col gap-kw-2" },
  meter: { class: "h-1.5 overflow-hidden rounded-kw-pill bg-kw-border" },
  meterLabel: {
    class: "h-full rounded-kw-pill transition-[width] data-[p~=weak]:bg-kw-error data-[p~=medium]:bg-kw-warning data-[p~=strong]:bg-kw-success",
  },
  meterText: { class: "text-kw-body-sm text-kw-fg-muted" },
  // the live region that reads the strength: only for screen readers
  hiddenAccesible: { class: "sr-only" },
};
