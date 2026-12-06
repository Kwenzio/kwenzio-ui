import type { KwAvatarPassThrough } from "./types";

const avatarSize = (size: string | undefined): string =>
  size === "large"
    ? "size-kw-7 text-kw-body-lg"
    : size === "xlarge"
      ? "size-kw-8 text-kw-h3"
      : "size-kw-6 text-kw-body-sm";

// the default KwAvatar styles
export const avatarPreset: KwAvatarPassThrough = {
  root: ({ props }) => ({
    class: [
      "inline-flex shrink-0 items-center justify-center overflow-hidden bg-kw-surface font-kw-body font-semibold text-kw-fg",
      avatarSize(props.size),
      props.shape === "circle" ? "rounded-kw-pill" : "rounded-kw-md",
    ],
  }),
  icon: { class: "size-[1em]" },
  image: { class: "size-full object-cover" },
};
