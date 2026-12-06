<script setup lang="ts">
import Step, { type StepProps, type StepSlots, type StepContext } from "primevue/step";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { stepSections, type KwStepProps, type KwStepSection } from "./types";

// PrimeVue props are not declared at runtime: they fall through to <Step>
const props = defineProps<KwStepProps>();
const slots = defineSlots<Partial<StepSlots>>();

const pt = useWrapperPT<KwStepSection, StepProps, StepContext>("step", () => props.pt, stepSections);
</script>

<template>
  <Step unstyled :pt="pt">
    <template v-if="slots.default" #default="scope"><slot v-bind="scope" /></template>
  </Step>
</template>
