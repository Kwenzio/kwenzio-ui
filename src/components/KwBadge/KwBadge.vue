<script setup lang="ts">
import Badge, { type BadgeProps, type BadgeSlots } from "primevue/badge";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { badgeSections, type KwBadgeProps, type KwBadgeSection } from "./types";

// PrimeVue props are not declared at runtime: they fall through to <Badge>
const props = defineProps<KwBadgeProps>();
const slots = defineSlots<BadgeSlots>();

// the slots that the user gives. A function, not computed: slots are not reactive
const slotNames = () => Object.keys(slots) as (keyof BadgeSlots)[];

const pt = useWrapperPT<KwBadgeSection, BadgeProps, Record<string, never>>("badge", () => props.pt, badgeSections);
</script>

<template>
  <Badge unstyled :pt="pt">
    <!-- forward only the slots that the user gives. They have no scope -->
    <template v-for="name in slotNames()" #[name]>
      <slot :name="name" />
    </template>
  </Badge>
</template>
