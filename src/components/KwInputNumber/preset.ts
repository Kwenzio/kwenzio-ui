import type { InputNumberProps } from "primevue/inputnumber";
import type { KwInputNumberPassThrough } from "./types";

// the room at the end of the input for the stacked buttons and the clear icon.
// `!` wins over the size padding of the input, which has a stronger selector
const inputEnd = (props: InputNumberProps) => {
  const stacked = props.showButtons && props.buttonLayout === "stacked";
  const clear = props.showClear && props.buttonLayout !== "vertical";
  if (stacked && clear) return "[&>input]:pe-[calc(3em+var(--spacing-kw-3)*2)]!";
  if (stacked) return "[&>input]:pe-[calc(2em+var(--spacing-kw-3))]!";
  if (clear) return "[&>input]:pe-[calc(1em+var(--spacing-kw-3)*2)]!";
  return "";
};

// the input joins the buttons: no corners on the sides that touch them
const inputJoin = (props: InputNumberProps) => {
  if (!props.showButtons) return "";
  if (props.buttonLayout === "horizontal") return "[&>input]:rounded-none [&>input]:text-center";
  if (props.buttonLayout === "vertical") return "[&>input]:rounded-none [&>input]:text-center";
  return "";
};

// buttons of the horizontal and vertical layouts: they join the input
const sideButton = "border border-kw-border-strong bg-kw-surface";
const button = (props: InputNumberProps, increment: boolean) => {
  if (props.buttonLayout === "horizontal")
    return [sideButton, "w-[2.5em]", increment ? "rounded-e-kw-md border-s-0" : "order-first rounded-s-kw-md border-e-0"];
  if (props.buttonLayout === "vertical")
    return [sideButton, "py-kw-1", increment ? "order-first rounded-t-kw-md border-b-0" : "rounded-b-kw-md border-t-0"];
  // stacked: 2 half buttons in the end of the input
  return ["flex-1", increment ? "rounded-se-kw-md" : "rounded-ee-kw-md"];
};

const buttonBase =
  "m-0 flex cursor-pointer items-center justify-center p-0 text-kw-fg-muted transition-colors enabled:hover:bg-kw-surface enabled:hover:text-kw-fg disabled:cursor-not-allowed disabled:opacity-50";

// the default KwInputNumber styles. The input has the KwInputText styles
export const inputNumberPreset: KwInputNumberPassThrough = {
  root: ({ props }) => ({
    class: [
      "relative inline-flex align-middle font-kw-body text-kw-body data-[p~=small]:text-kw-body-sm data-[p~=large]:text-kw-body-lg",
      "data-[p~=fluid]:flex data-[p~=fluid]:w-full [&>input]:min-w-0 [&>input]:flex-1",
      props.showButtons && props.buttonLayout === "vertical" ? "flex-col" : "",
      inputEnd(props),
      inputJoin(props),
    ],
  }),
  clearIcon: ({ props }) => ({
    class: [
      "absolute top-1/2 size-[1em] -translate-y-1/2 cursor-pointer text-kw-fg-muted hover:text-kw-fg",
      props.showButtons && props.buttonLayout === "stacked"
        ? "end-[calc(2em+var(--spacing-kw-3))]"
        : props.showButtons && props.buttonLayout === "horizontal"
          ? "end-[calc(2.5em+var(--spacing-kw-3))]"
          : "end-kw-3",
    ],
  }),
  buttonGroup: {
    class: "absolute inset-y-px end-px flex w-[2em] flex-col overflow-hidden rounded-e-kw-md border-s border-kw-border-strong",
  },
  incrementButton: ({ props }) => ({ class: [buttonBase, button(props, true)] }),
  decrementButton: ({ props }) => ({ class: [buttonBase, button(props, false)] }),
  incrementIcon: { class: "size-[1em]" },
  decrementIcon: { class: "size-[1em]" },
};
