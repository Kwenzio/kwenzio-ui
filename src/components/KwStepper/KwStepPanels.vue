<script setup lang="ts">
import StepPanels, { type StepPanelsProps, type StepPanelsSlots } from "primevue/steppanels";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { stepPanelsSections, type KwStepPanelsProps, type KwStepPanelsSection } from "./types";

// PrimeVue props are not declared at runtime: they fall through to <StepPanels>
const props = defineProps<KwStepPanelsProps>();
const slots = defineSlots<Partial<StepPanelsSlots>>();

const pt = useWrapperPT<KwStepPanelsSection, StepPanelsProps, Record<string, never>>("stepPanels", () => props.pt, stepPanelsSections);
</script>

<template>
  <StepPanels unstyled :pt="pt">
    <template v-if="slots.default" #default><slot /></template>
  </StepPanels>
</template>
