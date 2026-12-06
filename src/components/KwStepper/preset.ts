import { focusRing } from "../../theme/focus";
import type {
  KwStepItemPassThrough,
  KwStepListPassThrough,
  KwStepPanelPassThrough,
  KwStepPanelsPassThrough,
  KwStepPassThrough,
  KwStepperPassThrough,
} from "./types";

// the default styles of the KwStepper parts. PrimeVue puts the step state in
// `data-p`: active, completed, disabled, readonly (linear) and vertical
export const stepperPreset: KwStepperPassThrough = {
  root: { class: "flex flex-col gap-kw-2 font-kw-body text-kw-body text-kw-fg" },
  // horizontal: the line after a step. Vertical: the line next to a panel, under the number
  separator: {
    class: [
      "bg-kw-border data-[p~=completed]:bg-kw-primary",
      "not-data-[p~=vertical]:h-0.5 not-data-[p~=vertical]:flex-1",
      "data-[p~=vertical]:ms-[calc(var(--spacing-kw-1)+--spacing(4)-1px)] data-[p~=vertical]:w-0.5 data-[p~=vertical]:shrink-0",
    ],
  },
};

export const stepListPreset: KwStepListPassThrough = {
  root: { class: "flex items-center gap-kw-2" },
};

export const stepPreset: KwStepPassThrough = {
  root: { class: "flex flex-1 items-center gap-kw-2 last:flex-none data-[p~=vertical]:flex-none" },
  header: {
    class: [
      "flex cursor-pointer items-center gap-kw-2 rounded-kw-md border-0 bg-transparent p-kw-1",
      "font-kw-body text-kw-body text-kw-fg-muted transition-colors enabled:hover:text-kw-fg",
      "disabled:cursor-not-allowed",
      focusRing,
    ],
  },
  number: {
    class: [
      "box-border flex size-8 shrink-0 items-center justify-center rounded-full border-2 border-kw-border bg-kw-bg",
      "text-kw-body-sm font-semibold text-kw-fg-muted",
      "data-[p~=completed]:border-kw-primary data-[p~=completed]:text-kw-primary",
      "data-[p~=active]:border-kw-primary data-[p~=active]:bg-kw-primary data-[p~=active]:text-kw-on-primary",
    ],
  },
  title: { class: "font-medium whitespace-nowrap data-[p~=active]:text-kw-fg" },
};

export const stepPanelsPreset: KwStepPanelsPassThrough = {
  root: { class: "py-kw-2" },
};

// vertical: the panel is under its step, with the separator line at the start
export const stepPanelPreset: KwStepPanelPassThrough = {
  contentWrapper: { class: "flex gap-kw-4" },
  content: { class: "flex-1 py-kw-2 data-[p~=vertical]:ps-kw-3" },
};

export const stepItemPreset: KwStepItemPassThrough = {
  root: { class: "flex flex-col" },
};
