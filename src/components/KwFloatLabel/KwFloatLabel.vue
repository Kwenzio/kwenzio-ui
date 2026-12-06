<script setup lang="ts">
import FloatLabel, { type FloatLabelProps, type FloatLabelSlots } from "primevue/floatlabel";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { floatLabelSections, type KwFloatLabelProps, type KwFloatLabelSection } from "./types";

// PrimeVue props are not declared at runtime: they fall through to <FloatLabel>
const props = defineProps<KwFloatLabelProps>();
const slots = defineSlots<FloatLabelSlots>();

// the slots that the user gives. A function, not computed: slots are not reactive
const slotNames = () => Object.keys(slots) as (keyof FloatLabelSlots)[];

const pt = useWrapperPT<KwFloatLabelSection, FloatLabelProps, Record<string, never>>("floatLabel", () => props.pt, floatLabelSections);
</script>

<template>
  <FloatLabel unstyled :pt="pt">
    <!-- forward only the slots that the user gives. They have no scope -->
    <template v-for="name in slotNames()" #[name]>
      <slot :name="name" />
    </template>
  </FloatLabel>
</template>
