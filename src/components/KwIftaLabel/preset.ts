import type { KwIftaLabelPassThrough } from "./types";

// the default KwIftaLabel styles: the label is always at the top line in the
// field, and the field is taller to make room for it
export const iftaLabelPreset: KwIftaLabelPassThrough = {
  root: {
    class: [
      "relative block",
      "[&>label]:pointer-events-none [&>label]:absolute [&>label]:start-kw-3 [&>label]:top-kw-2",
      "[&>label]:font-kw-body [&>label]:text-kw-body-xs [&>label]:leading-none [&>label]:text-kw-fg-muted",
      "has-[:focus]:[&>label]:text-kw-primary has-[[data-p~=invalid]]:[&>label]:text-kw-error",
      "[&_input]:pt-kw-5 [&_input]:pb-kw-1 [&_textarea]:pt-kw-5",
    ],
  },
};
