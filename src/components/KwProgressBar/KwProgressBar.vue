<script setup lang="ts">
import ProgressBar, { type ProgressBarProps, type ProgressBarSlots } from "primevue/progressbar";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { progressBarSections, type KwProgressBarProps, type KwProgressBarSection } from "./types";

// PrimeVue props are not declared at runtime: they fall through to <ProgressBar>
const props = defineProps<KwProgressBarProps>();
const slots = defineSlots<ProgressBarSlots>();

// the slots that the user gives. A function, not computed: slots are not reactive
const slotNames = () => Object.keys(slots) as (keyof ProgressBarSlots)[];

const pt = useWrapperPT<KwProgressBarSection, ProgressBarProps, Record<string, never>>("progressBar", () => props.pt, progressBarSections);
</script>

<template>
  <ProgressBar unstyled :pt="pt">
    <!-- forward only the slots that the user gives. They have no scope -->
    <template v-for="name in slotNames()" #[name]>
      <slot :name="name" />
    </template>
  </ProgressBar>
</template>
