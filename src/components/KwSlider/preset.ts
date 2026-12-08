import { focusRing } from "../../theme/focus";
import type { KwSliderPassThrough } from "./types";

// a handle is centered on its position. PrimeVue sets the position inline:
// inset-inline-start (horizontal, so RTL works) or bottom (vertical)
const handle = [
  "absolute box-border size-5 cursor-grab rounded-full border-2 border-kw-primary bg-kw-bg transition-transform",
  "data-[p~=horizontal]:top-1/2 data-[p~=horizontal]:-ms-2.5 data-[p~=horizontal]:-translate-y-1/2",
  "data-[p~=vertical]:inset-x-0 data-[p~=vertical]:mx-auto data-[p~=vertical]:-mb-2.5",
  "hover:scale-110 active:cursor-grabbing",
  focusRing,
].join(" ");

// the default KwSlider styles. The root is the track, the range is the
// filled part. PrimeVue puts the orientation in `data-p`
export const sliderPreset: KwSliderPassThrough = {
  root: ({ props }) => ({
    class: [
      "relative rounded-kw-pill bg-kw-border",
      "data-[p~=horizontal]:h-1.5 data-[p~=horizontal]:w-full data-[p~=vertical]:h-56 data-[p~=vertical]:w-1.5",
      props.disabled ? "pointer-events-none opacity-50" : "cursor-pointer",
    ],
  }),
  range: {
    class: [
      "absolute block rounded-kw-pill bg-kw-primary",
      "data-[p~=horizontal]:inset-y-0 data-[p~=horizontal]:start-0 data-[p~=vertical]:inset-x-0 data-[p~=vertical]:bottom-0",
    ],
  },
  handle: { class: handle },
  startHandler: { class: handle },
  endHandler: { class: handle },
};
