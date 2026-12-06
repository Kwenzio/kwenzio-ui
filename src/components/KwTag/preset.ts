import { severityFill, toSeverity } from "../../theme/severity";
import type { KwTagPassThrough } from "./types";

// the default KwTag styles
export const tagPreset: KwTagPassThrough = {
  root: ({ props }) => ({
    class: [
      "inline-flex items-center gap-kw-1 border px-kw-2 py-kw-1 font-kw-body text-kw-body-xs font-semibold leading-none",
      props.rounded ? "rounded-kw-pill" : "rounded-kw-sm",
      severityFill[toSeverity(props.severity)],
    ],
  }),
  icon: { class: "size-[1em] shrink-0" },
};
