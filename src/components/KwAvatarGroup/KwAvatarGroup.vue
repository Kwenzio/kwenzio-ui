<script setup lang="ts">
import AvatarGroup, { type AvatarGroupProps, type AvatarGroupSlots } from "primevue/avatargroup";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { avatarGroupSections, type KwAvatarGroupProps, type KwAvatarGroupSection } from "./types";

// PrimeVue props are not declared at runtime: they fall through to <AvatarGroup>
const props = defineProps<KwAvatarGroupProps>();
const slots = defineSlots<AvatarGroupSlots>();

// the slots that the user gives. A function, not computed: slots are not reactive
const slotNames = () => Object.keys(slots) as (keyof AvatarGroupSlots)[];

const pt = useWrapperPT<KwAvatarGroupSection, AvatarGroupProps, Record<string, never>>("avatarGroup", () => props.pt, avatarGroupSections);
</script>

<template>
  <AvatarGroup unstyled :pt="pt">
    <!-- forward only the slots that the user gives. They have no scope -->
    <template v-for="name in slotNames()" #[name]>
      <slot :name="name" />
    </template>
  </AvatarGroup>
</template>
