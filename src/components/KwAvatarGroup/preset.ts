import type { KwAvatarGroupPassThrough } from "./types";

// the default KwAvatarGroup styles: the avatars overlap, with a ring
// in the page color between them
export const avatarGroupPreset: KwAvatarGroupPassThrough = {
  root: {
    class: "flex items-center *:-ms-kw-3 *:border-2 *:border-kw-bg *:first:ms-0",
  },
};
