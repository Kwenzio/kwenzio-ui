import type { ButtonProps } from "primevue/button";
import type { KwenzioGlobalPT } from "../config";
import { focusRing } from "./focus";

// KwButton: PrimeVue's variant props, reduced to one look and one tone
type ButtonLook = "filled" | "outlined" | "text" | "link";
type ButtonTone = "primary" | "secondary" | "danger";

const buttonLook = (p: Readonly<ButtonProps>): ButtonLook =>
  p.link || p.variant === "link"
    ? "link"
    : p.text || p.variant === "text"
      ? "text"
      : p.outlined || p.variant === "outlined"
        ? "outlined"
        : "filled";

// other severities use the primary tone until they get their own tokens
const buttonTone = (p: Readonly<ButtonProps>): ButtonTone =>
  p.severity === "secondary" ? "secondary" : p.severity === "danger" ? "danger" : "primary";

// one full class string per look and tone: Tailwind reads them as text
const buttonColors: Record<ButtonLook, Record<ButtonTone, string>> = {
  filled: {
    primary: "border-kw-primary bg-kw-primary text-kw-on-primary",
    secondary: "border-kw-border-strong bg-kw-surface text-kw-fg",
    danger: "border-kw-error bg-kw-error text-kw-bg",
  },
  outlined: {
    primary: "border-kw-primary bg-transparent text-kw-primary",
    secondary: "border-kw-border-strong bg-transparent text-kw-fg",
    danger: "border-kw-error bg-transparent text-kw-error",
  },
  text: {
    primary: "border-transparent bg-transparent text-kw-primary",
    secondary: "border-transparent bg-transparent text-kw-fg",
    danger: "border-transparent bg-transparent text-kw-error",
  },
  link: {
    primary: "border-transparent bg-transparent text-kw-link underline-offset-4",
    secondary: "border-transparent bg-transparent text-kw-fg underline-offset-4",
    danger: "border-transparent bg-transparent text-kw-error underline-offset-4",
  },
};

// hover only when enabled
const buttonHover: Record<ButtonLook, Record<ButtonTone, string>> = {
  filled: {
    primary: "hover:border-kw-primary-hover hover:bg-kw-primary-hover",
    secondary: "hover:bg-kw-border",
    danger: "hover:border-kw-error/85 hover:bg-kw-error/85",
  },
  outlined: {
    primary: "hover:bg-kw-surface",
    secondary: "hover:bg-kw-surface",
    danger: "hover:bg-kw-surface",
  },
  text: {
    primary: "hover:bg-kw-surface",
    secondary: "hover:bg-kw-surface",
    danger: "hover:bg-kw-surface",
  },
  link: {
    primary: "hover:underline",
    secondary: "hover:underline",
    danger: "hover:underline",
  },
};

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

// Kwenzio styles for Kwenzio components, applied through global PT
export const kwenzioPT: KwenzioGlobalPT = {
  emptyState: {
    root: { class: "flex flex-col items-center gap-kw-3 p-kw-6 text-center font-kw-body" },
    icon: { class: "flex text-kw-fg-muted" },
    // m-0: the same look with or without Tailwind's Preflight reset
    title: { class: "m-0 font-kw-display text-kw-h3 font-semibold text-kw-fg" },
    description: { class: "m-0 max-w-prose text-kw-body text-kw-fg-muted" },
    actions: { class: "mt-kw-2 flex flex-wrap justify-center gap-kw-2" },
  },
  button: {
    root: ({ props, state }) => {
      const look = buttonLook(props);
      const tone = buttonTone(props);
      return {
        class: [
          // m-0, no-underline: same look with or without Preflight
          "m-0 inline-flex items-center justify-center border font-kw-body font-semibold leading-tight no-underline transition-colors select-none",
          focusRing,
          buttonSize(props.size),
          buttonDirection(props.iconPos),
          props.rounded ? "rounded-kw-pill" : "rounded-kw-md",
          buttonColors[look][tone],
          props.fluid ? "w-full" : "",
          props.raised ? "shadow-md" : "",
          state.disabled
            ? "cursor-not-allowed opacity-50"
            : ["cursor-pointer active:translate-y-px", buttonHover[look][tone]],
        ],
      };
    },
    // unstyled mode removes PrimeVue's spin animation
    loadingIcon: { class: "size-[1em] shrink-0 animate-spin" },
    icon: { class: "shrink-0" },
  },
};
