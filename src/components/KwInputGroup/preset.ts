import type { KwInputGroupAddonPassThrough, KwInputGroupPassThrough } from "./types";

// the default KwInputGroup styles. The parts join in one row: only the first
// and the last have round corners, also on an input inside a part (InputNumber,
// Password). A focused part is above its neighbors, so its ring shows
export const inputGroupPreset: KwInputGroupPassThrough = {
  root: {
    class: [
      "flex w-full items-stretch",
      "[&>*]:rounded-none [&>*:first-child]:rounded-s-kw-md [&>*:last-child]:rounded-e-kw-md",
      "[&>*:not(:first-child)_input]:rounded-s-none [&>*:not(:last-child)_input]:rounded-e-none",
      "[&>*:not(:first-child)]:-ms-px",
      "[&>[data-kw-name=input-text]]:flex-1 [&>[data-kw-name=input-number]]:flex-1 [&>[data-kw-name=password]]:flex-1",
      "[&>[data-kw-name=input-mask]]:flex-1 [&>[data-kw-name=select]]:flex-1 [&>[data-kw-name=icon-field]]:flex-1",
      "[&>*:focus-visible]:z-1 [&>*:has(:focus-visible)]:z-1",
    ],
  },
};

// an addon looks like the field border, with the surface color
export const inputGroupAddonPreset: KwInputGroupAddonPassThrough = {
  root: {
    class: [
      "box-border flex min-w-10 shrink-0 items-center justify-center border border-kw-border-strong bg-kw-surface px-kw-3",
      "font-kw-body text-kw-body text-kw-fg-muted [&_svg]:size-[1.125em]",
    ],
  },
};
