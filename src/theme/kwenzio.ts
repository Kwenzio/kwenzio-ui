import type { KwenzioGlobalPT } from "../config";
import { buttonPreset } from "../components/KwButton/preset";
import { emptyStatePreset } from "../components/KwEmptyState/preset";

// Kwenzio styles for Kwenzio components, applied through global PT.
// Each preset lives in its component folder
export const kwenzioPT: KwenzioGlobalPT = {
  button: buttonPreset,
  emptyState: emptyStatePreset,
};
