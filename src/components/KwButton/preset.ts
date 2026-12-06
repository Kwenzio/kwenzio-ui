import type { ButtonProps } from "primevue/button";
import { focusRing } from "../../theme/focus";
import {
  severityBorder,
  severityFill,
  severityFillHover,
  severityText,
  toSeverity,
  type Severity,
} from "../../theme/severity";
import type { KwButtonPassThrough } from "./types";

// KwButton: PrimeVue's variant props, reduced to one look and one severity
type ButtonLook = "filled" | "outlined" | "text" | "link";

const buttonLook = (p: Readonly<ButtonProps>): ButtonLook =>
  p.link || p.variant === "link"
    ? "link"
    : p.text || p.variant === "text"
      ? "text"
      : p.outlined || p.variant === "outlined"
        ? "outlined"
        : "filled";

const buttonColors = (look: ButtonLook, s: Severity): string[] =>
  look === "filled"
    ? [severityFill[s]]
    : look === "outlined"
      ? ["bg-transparent", severityBorder[s], severityText[s]]
      : look === "text"
        ? ["border-transparent bg-transparent", severityText[s]]
        : [
            "border-transparent bg-transparent underline-offset-4",
            s === "primary" ? "text-kw-link" : severityText[s],
          ];

// hover only when enabled
const buttonHover = (look: ButtonLook, s: Severity): string =>
  look === "filled"
    ? severityFillHover[s]
    : look === "link"
      ? "hover:underline"
      : "hover:bg-kw-surface";

// icon-only: the same padding on all sides, so the button is square
const buttonSize = (size: string | undefined): string =>
  size === "small"
    ? "gap-kw-1 px-kw-3 py-kw-1 text-kw-body-sm data-[p~=icon-only]:px-kw-1"
    : size === "large"
      ? "gap-kw-2 px-kw-5 py-kw-3 text-kw-body-lg data-[p~=icon-only]:px-kw-3"
      : "gap-kw-2 px-kw-4 py-kw-2 text-kw-body data-[p~=icon-only]:px-kw-2";

// PrimeVue renders the icon before the label: reverse for right and bottom
const buttonDirection = (iconPos: string | undefined): string =>
  iconPos === "right"
    ? "flex-row-reverse"
    : iconPos === "top"
      ? "flex-col"
      : iconPos === "bottom"
        ? "flex-col-reverse"
        : "flex-row";

// the default KwButton styles
export const buttonPreset: KwButtonPassThrough = {
  root: ({ props, state }) => {
    const look = buttonLook(props);
    const severity = toSeverity(props.severity);
    return {
      class: [
        // m-0, no-underline: same look with or without Preflight
        "m-0 inline-flex items-center justify-center border font-kw-body font-semibold leading-tight no-underline transition-colors select-none",
        focusRing,
        buttonSize(props.size),
        buttonDirection(props.iconPos),
        props.rounded ? "rounded-kw-pill" : "rounded-kw-md",
        buttonColors(look, severity),
        props.fluid ? "w-full" : "",
        props.raised ? "shadow-kw-sm" : "",
        state.disabled
          ? "cursor-not-allowed opacity-50"
          : ["cursor-pointer active:translate-y-px", buttonHover(look, severity)],
      ],
    };
  },
  // unstyled mode removes PrimeVue's spin animation
  loadingIcon: { class: "size-[1em] shrink-0 animate-spin" },
  icon: { class: "shrink-0" },
};
