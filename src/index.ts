// Global configuration
export { KwenzioUI, KwenzioConfigKey, useKwenzioConfig } from "./config";
export type {
  KwenzioConfig,
  KwenzioGlobalPT,
  KwenzioComponentName,
  KwenzioPrimeVueOptions,
} from "./config";

// Kwenzio presets. KwenzioUI applies them, unless `unstyled: true`
export { primevuePT } from "./theme/primevue";
export { kwenzioPT } from "./theme/kwenzio";

// Components
export { default as KwAvatar } from "./components/KwAvatar/KwAvatar.vue";
export type {
  KwAvatarProps,
  KwAvatarSection,
  KwAvatarContext,
  KwAvatarPassThrough,
  KwAvatarSlots,
} from "./components/KwAvatar/types";

export { default as KwAvatarGroup } from "./components/KwAvatarGroup/KwAvatarGroup.vue";
export type {
  KwAvatarGroupProps,
  KwAvatarGroupSection,
  KwAvatarGroupContext,
  KwAvatarGroupPassThrough,
} from "./components/KwAvatarGroup/types";

export { default as KwBadge } from "./components/KwBadge/KwBadge.vue";
export type {
  KwBadgeProps,
  KwBadgeSection,
  KwBadgeContext,
  KwBadgePassThrough,
} from "./components/KwBadge/types";

export { default as KwButton } from "./components/KwButton/KwButton.vue";
export type {
  KwButtonProps,
  KwButtonSection,
  KwButtonContext,
  KwButtonPassThrough,
} from "./components/KwButton/types";

export { default as KwChip } from "./components/KwChip/KwChip.vue";
export type {
  KwChipProps,
  KwChipSection,
  KwChipContext,
  KwChipPassThrough,
  KwChipSlots,
} from "./components/KwChip/types";

export { default as KwEmptyState } from "./components/KwEmptyState/KwEmptyState.vue";
export type {
  KwEmptyStateProps,
  KwEmptyStateSection,
  KwEmptyStateContext,
  KwEmptyStatePassThrough,
} from "./components/KwEmptyState/types";

export { default as KwTag } from "./components/KwTag/KwTag.vue";
export type {
  KwTagProps,
  KwTagSection,
  KwTagContext,
  KwTagPassThrough,
  KwTagSlots,
} from "./components/KwTag/types";

// Pass Through types, for writing typed presets
export type { PassThrough, PTSection, PTAttrs, PTContext } from "./utils/pt";
