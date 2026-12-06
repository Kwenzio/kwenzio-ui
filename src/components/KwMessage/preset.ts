import { focusRing } from "../../theme/focus";
import { severityBorder, severityText, toSeverity } from "../../theme/severity";
import type { MessageProps } from "primevue/message";
import type { KwMessagePassThrough } from "./types";

const messageSize = (p: Readonly<MessageProps>): string =>
  p.size === "small"
    ? "gap-kw-2 px-kw-2 py-kw-1 text-kw-body-sm"
    : p.size === "large"
      ? "gap-kw-3 px-kw-4 py-kw-3 text-kw-body-lg"
      : "gap-kw-2 px-kw-3 py-kw-2 text-kw-body";

// the default KwMessage styles. The icon has the status color, the text stays kw-fg
export const messagePreset: KwMessagePassThrough = {
  root: ({ props }) => ({
    class: [
      "rounded-kw-md font-kw-body text-kw-fg",
      props.variant === "simple"
        ? "border-0 bg-transparent"
        : ["border", severityBorder[toSeverity(props.severity)]],
      props.variant ? "bg-transparent" : "bg-kw-surface",
    ],
  }),
  content: ({ props }) => ({
    class: ["flex items-center", messageSize(props), props.variant === "simple" ? "px-0" : ""],
  }),
  icon: ({ props }) => ({
    class: ["size-[1.25em] shrink-0", severityText[toSeverity(props.severity)]],
  }),
  text: { class: "min-w-0 flex-1" },
  closeButton: {
    class: [
      "ms-auto inline-flex shrink-0 cursor-pointer items-center justify-center rounded-kw-sm border-0 bg-transparent p-kw-1 text-kw-fg-muted transition-colors hover:bg-kw-border hover:text-kw-fg",
      focusRing,
    ],
  },
  closeIcon: { class: "size-[1em]" },
};
