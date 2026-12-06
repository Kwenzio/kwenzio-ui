import { focusRing } from "../../theme/focus";
import { severityBorder, severityText, toSeverity } from "../../theme/severity";
import type { KwToastPassThrough } from "./types";

// a message with no severity is info, as in PrimeVue
const severityOf = (severity: string | undefined) => toSeverity(severity ?? "info");

// the default KwToast styles. PrimeVue sets `position: fixed` and the place
// of the root. `data-p` has the position. A centered root moves back by half
export const toastPreset: KwToastPassThrough = {
  root: {
    class: [
      "box-border w-sm max-w-[calc(100%-40px)]",
      "data-[p~=top-center]:-translate-x-1/2 data-[p~=bottom-center]:-translate-x-1/2 data-[p~=center]:-translate-1/2",
    ],
  },
  message: ({ props }) => ({
    class: [
      // PrimeVue puts the messages in a transition div: the margin is the gap
      "mb-kw-2 last:mb-0 rounded-kw-md border border-s-4 bg-kw-bg font-kw-body text-kw-body text-kw-fg shadow-kw-lg",
      severityBorder[severityOf(props.message?.severity)],
    ],
  }),
  messageContent: { class: "flex items-start gap-kw-3 p-kw-4" },
  messageIcon: ({ props }) => ({
    class: ["mt-px size-[1.25em] shrink-0", severityText[severityOf(props.message?.severity)]],
  }),
  messageText: { class: "flex min-w-0 flex-1 flex-col gap-kw-1" },
  summary: { class: "font-semibold" },
  detail: { class: "text-kw-body-sm text-kw-fg-muted" },
  buttonContainer: { class: "-me-kw-2 -mt-kw-2 shrink-0" },
  closeButton: {
    class: [
      "inline-flex cursor-pointer items-center justify-center rounded-kw-sm border-0 bg-transparent p-kw-1 text-kw-fg-muted transition-colors hover:bg-kw-surface hover:text-kw-fg",
      focusRing,
    ],
  },
  closeIcon: { class: "size-[1em]" },
};
