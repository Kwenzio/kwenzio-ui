import type { DividerProps } from "primevue/divider";
import type { KwDividerPassThrough } from "./types";

// the lines are ::before and ::after, so the content sits between them
const horizontal = (p: Readonly<DividerProps>): string[] => [
  "my-kw-4 flex w-full items-center before:flex-1 before:border-t before:border-kw-border after:flex-1 after:border-t after:border-kw-border",
  // left and right are the start and end sides, so RTL works
  p.align === "left" ? "before:max-w-kw-4" : p.align === "right" ? "after:max-w-kw-4" : "",
];

const vertical = (p: Readonly<DividerProps>): string[] => [
  "mx-kw-4 flex min-h-kw-5 flex-col items-center self-stretch before:flex-1 before:border-s before:border-kw-border after:flex-1 after:border-s after:border-kw-border",
  p.align === "top" ? "before:max-h-kw-4" : p.align === "bottom" ? "after:max-h-kw-4" : "",
];

const lineStyle = (type: string | undefined): string =>
  type === "dashed"
    ? "before:border-dashed after:border-dashed"
    : type === "dotted"
      ? "before:border-dotted after:border-dotted"
      : "";

// the default KwDivider styles
export const dividerPreset: KwDividerPassThrough = {
  root: ({ props }) => ({
    class: [
      "font-kw-body text-kw-body-sm text-kw-fg-muted",
      props.layout === "vertical" ? vertical(props) : horizontal(props),
      lineStyle(props.type),
    ],
  }),
  content: ({ props }) => ({
    class: props.layout === "vertical" ? "py-kw-2" : "px-kw-2",
  }),
};
