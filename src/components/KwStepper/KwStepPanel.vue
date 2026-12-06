<script setup lang="ts">
import StepPanel, { type StepPanelProps, type StepPanelSlots } from "primevue/steppanel";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { stepPanelSections, type KwStepPanelProps, type KwStepPanelSection } from "./types";

// PrimeVue props are not declared at runtime: they fall through to <StepPanel>
const props = defineProps<KwStepPanelProps>();
const slots = defineSlots<Partial<StepPanelSlots>>();

const pt = useWrapperPT<KwStepPanelSection, StepPanelProps, Record<string, never>>("stepPanel", () => props.pt, stepPanelSections);
</script>

<template>
  <StepPanel unstyled :pt="pt">
    <template v-if="slots.default" #default="scope"><slot v-bind="scope" /></template>
  </StepPanel>
</template>
