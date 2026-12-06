<script setup lang="ts">
import StepList, { type StepListProps, type StepListSlots } from "primevue/steplist";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { stepListSections, type KwStepListProps, type KwStepListSection } from "./types";

// PrimeVue props are not declared at runtime: they fall through to <StepList>
const props = defineProps<KwStepListProps>();
const slots = defineSlots<Partial<StepListSlots>>();

const pt = useWrapperPT<KwStepListSection, StepListProps, Record<string, never>>("stepList", () => props.pt, stepListSections);
</script>

<template>
  <StepList unstyled :pt="pt">
    <template v-if="slots.default" #default><slot /></template>
  </StepList>
</template>
