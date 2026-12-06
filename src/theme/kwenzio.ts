import type { KwenzioGlobalPT } from "../config";
import { badgePreset } from "../components/KwBadge/preset";
import { buttonPreset } from "../components/KwButton/preset";
import { emptyStatePreset } from "../components/KwEmptyState/preset";

// Kwenzio styles for Kwenzio components, applied through global PT.
// Each preset lives in its component folder
export const kwenzioPT: KwenzioGlobalPT = {
  badge: badgePreset,
  button: buttonPreset,
  emptyState: emptyStatePreset,
};
