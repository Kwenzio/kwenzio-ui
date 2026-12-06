import type { KwProgressBarPassThrough } from "./types";

// the default KwProgressBar styles
export const progressBarPreset: KwProgressBarPassThrough = {
  root: ({ props }) => ({
    class: [
      "relative flex h-kw-4 w-full overflow-hidden rounded-kw-pill bg-kw-border font-kw-body",
      // the slide goes left to right: flip it in RTL
      props.mode === "indeterminate" ? "rtl:-scale-x-100" : "",
    ],
  }),
  value: ({ props }) => ({
    class: [
      "flex h-full items-center justify-end rounded-kw-pill bg-kw-primary",
      props.mode === "indeterminate"
        ? "w-2/5 animate-kw-indeterminate motion-reduce:w-full motion-reduce:animate-none"
        : "transition-[width] duration-500",
    ],
  }),
  label: { class: "px-kw-2 text-kw-body-xs font-semibold leading-none text-kw-on-primary" },
};
