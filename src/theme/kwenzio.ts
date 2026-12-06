import type { KwenzioGlobalPT } from "../config";
import { avatarGroupPreset } from "../components/KwAvatarGroup/preset";
import { avatarPreset } from "../components/KwAvatar/preset";
import { badgePreset } from "../components/KwBadge/preset";
import { buttonPreset } from "../components/KwButton/preset";
import { chipPreset } from "../components/KwChip/preset";
import { emptyStatePreset } from "../components/KwEmptyState/preset";
import { tagPreset } from "../components/KwTag/preset";

// Kwenzio styles for Kwenzio components, applied through global PT.
// Each preset lives in its component folder
export const kwenzioPT: KwenzioGlobalPT = {
  avatar: avatarPreset,
  avatarGroup: avatarGroupPreset,
  badge: badgePreset,
  button: buttonPreset,
  chip: chipPreset,
  emptyState: emptyStatePreset,
  tag: tagPreset,
};
