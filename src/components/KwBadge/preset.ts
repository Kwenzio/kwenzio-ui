import { severityFill, toSeverity } from "../../theme/severity";
import type { KwBadgePassThrough } from "./types";

const badgeSize = (size: string | null | undefined): string =>
  size === "small"
    ? "h-kw-4 min-w-kw-4 text-kw-body-xs"
    : size === "large"
      ? "h-kw-6 min-w-kw-6 px-kw-2 text-kw-body-sm"
      : size === "xlarge"
        ? "h-kw-7 min-w-kw-7 px-kw-3 text-kw-body"
        : "h-kw-5 min-w-kw-5 text-kw-body-xs";

// the default KwBadge styles
export const badgePreset: KwBadgePassThrough = {
  root: ({ props }) => ({
    class: [
      "inline-flex shrink-0 items-center justify-center rounded-kw-pill px-kw-1 font-kw-body font-semibold leading-none",
      badgeSize(props.size),
      severityFill[toSeverity(props.severity)],
      // one character: a circle. No value: a small dot
      "data-[p~=circle]:px-0 data-[p~=empty]:size-kw-2 data-[p~=empty]:min-w-0 data-[p~=empty]:p-0",
    ],
  }),
};
