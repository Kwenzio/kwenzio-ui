import type { KwenzioGlobalPT } from "../config";
import { avatarGroupPreset } from "../components/KwAvatarGroup/preset";
import { avatarPreset } from "../components/KwAvatar/preset";
import { badgePreset } from "../components/KwBadge/preset";
import { buttonPreset } from "../components/KwButton/preset";
import { cardPreset } from "../components/KwCard/preset";
import { chipPreset } from "../components/KwChip/preset";
import { dividerPreset } from "../components/KwDivider/preset";
import { emptyStatePreset } from "../components/KwEmptyState/preset";
import { messagePreset } from "../components/KwMessage/preset";
import { progressBarPreset } from "../components/KwProgressBar/preset";
import { progressSpinnerPreset } from "../components/KwProgressSpinner/preset";
import { skeletonPreset } from "../components/KwSkeleton/preset";
import { tagPreset } from "../components/KwTag/preset";

// Kwenzio styles for Kwenzio components, applied through global PT.
// Each preset lives in its component folder
export const kwenzioPT: KwenzioGlobalPT = {
  avatar: avatarPreset,
  avatarGroup: avatarGroupPreset,
  badge: badgePreset,
  button: buttonPreset,
  card: cardPreset,
  chip: chipPreset,
  divider: dividerPreset,
  emptyState: emptyStatePreset,
  message: messagePreset,
  progressBar: progressBarPreset,
  progressSpinner: progressSpinnerPreset,
  skeleton: skeletonPreset,
  tag: tagPreset,
};
