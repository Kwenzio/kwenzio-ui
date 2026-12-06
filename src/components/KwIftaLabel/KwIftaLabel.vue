<script setup lang="ts">
import IftaLabel, { type IftaLabelProps, type IftaLabelSlots } from "primevue/iftalabel";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { iftaLabelSections, type KwIftaLabelProps, type KwIftaLabelSection } from "./types";

// PrimeVue props are not declared at runtime: they fall through to <IftaLabel>
const props = defineProps<KwIftaLabelProps>();
const slots = defineSlots<IftaLabelSlots>();

// the slots that the user gives. A function, not computed: slots are not reactive
const slotNames = () => Object.keys(slots) as (keyof IftaLabelSlots)[];

const pt = useWrapperPT<KwIftaLabelSection, IftaLabelProps, Record<string, never>>("iftaLabel", () => props.pt, iftaLabelSections);
</script>

<template>
  <IftaLabel unstyled :pt="pt">
    <!-- forward only the slots that the user gives. They have no scope -->
    <template v-for="name in slotNames()" #[name]>
      <slot :name="name" />
    </template>
  </IftaLabel>
</template>
