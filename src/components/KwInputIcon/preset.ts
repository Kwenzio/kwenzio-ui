import type { KwInputIconPassThrough } from "./types";

// the default KwInputIcon styles: centered on the field, and it lets clicks
// go to the field. KwIconField sets the side
export const inputIconPreset: KwInputIconPassThrough = {
  root: {
    class: "pointer-events-none absolute top-1/2 z-1 inline-flex -translate-y-1/2 text-kw-fg-muted [&>svg]:size-[1em]",
  },
};
