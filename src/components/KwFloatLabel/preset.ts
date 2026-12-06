import type { KwFloatLabelPassThrough } from "./types";

// the label is on the field, as a placeholder. Over a textarea, it is at the top line
const label = [
  "relative block",
  "[&>label]:pointer-events-none [&>label]:absolute [&>label]:start-kw-3 [&>label]:top-1/2 [&>label]:-translate-y-1/2",
  "[&>label]:font-kw-body [&>label]:text-kw-body [&>label]:leading-none [&>label]:text-kw-fg-muted",
  "[&>label]:transition-all [&>label]:duration-200 motion-reduce:[&>label]:transition-none",
  "has-[>textarea]:[&>label]:top-kw-3 has-[>textarea]:[&>label]:translate-y-0",
  "has-[:focus]:[&>label]:text-kw-primary has-[[data-p~=invalid]]:[&>label]:text-kw-error",
];

// the label floats when the field has focus or a value. Vue keeps the `value`
// attribute of an input or a textarea the same as its value
const over = [
  "has-[:focus,:autofill,[value]:not([value=''])]:[&>label]:top-0",
  "has-[:focus,:autofill,[value]:not([value=''])]:[&>label]:-translate-y-full",
  "has-[:focus,:autofill,[value]:not([value=''])]:[&>label]:pb-kw-1",
  "has-[:focus,:autofill,[value]:not([value=''])]:[&>label]:text-kw-body-xs",
];

// "in": the field is taller, and the label floats to its top line
const inside = [
  "[&_input]:pt-kw-5 [&_input]:pb-kw-1 [&_textarea]:pt-kw-5",
  "has-[:focus,:autofill,[value]:not([value=''])]:[&>label]:top-kw-2",
  "has-[:focus,:autofill,[value]:not([value=''])]:[&>label]:translate-y-0",
  "has-[:focus,:autofill,[value]:not([value=''])]:[&>label]:text-kw-body-xs",
];

// "on": the label floats onto the border, with the page color behind it
const on = [
  "has-[:focus,:autofill,[value]:not([value=''])]:[&>label]:top-0",
  "has-[:focus,:autofill,[value]:not([value=''])]:[&>label]:-translate-y-1/2",
  "has-[:focus,:autofill,[value]:not([value=''])]:[&>label]:start-kw-2",
  "has-[:focus,:autofill,[value]:not([value=''])]:[&>label]:bg-kw-bg",
  "has-[:focus,:autofill,[value]:not([value=''])]:[&>label]:px-kw-1",
  "has-[:focus,:autofill,[value]:not([value=''])]:[&>label]:text-kw-body-xs",
];

// the default KwFloatLabel styles
export const floatLabelPreset: KwFloatLabelPassThrough = {
  root: ({ props }) => ({
    class: [label, props.variant === "in" ? inside : props.variant === "on" ? on : over],
  }),
};
