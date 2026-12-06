import type { KwSkeletonPassThrough } from "./types";

// the default KwSkeleton styles. PrimeVue sets the size inline
export const skeletonPreset: KwSkeletonPassThrough = {
  root: ({ props }) => ({
    class: [
      "bg-kw-border",
      props.shape === "circle" ? "rounded-kw-pill" : "rounded-kw-md",
      props.animation === "none" ? "" : "animate-pulse motion-reduce:animate-none",
    ],
  }),
};
