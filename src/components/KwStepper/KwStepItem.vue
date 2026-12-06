<script setup lang="ts">
import StepItem, { type StepItemProps, type StepItemSlots } from "primevue/stepitem";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { stepItemSections, type KwStepItemProps, type KwStepItemSection } from "./types";

// PrimeVue props are not declared at runtime: they fall through to <StepItem>
const props = defineProps<KwStepItemProps>();
const slots = defineSlots<Partial<StepItemSlots>>();

const pt = useWrapperPT<KwStepItemSection, StepItemProps, Record<string, never>>("stepItem", () => props.pt, stepItemSections);
</script>

<template>
  <StepItem unstyled :pt="pt">
    <template v-if="slots.default" #default><slot /></template>
  </StepItem>
</template>
