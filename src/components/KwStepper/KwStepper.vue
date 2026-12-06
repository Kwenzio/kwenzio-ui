<script setup lang="ts">
import Stepper, { type StepperProps, type StepperSlots, type StepperState } from "primevue/stepper";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { stepperSections, type KwStepperProps, type KwStepperSection } from "./types";

// PrimeVue props and v-model are not declared at runtime: they fall through to <Stepper>
const props = defineProps<KwStepperProps>();
const slots = defineSlots<Partial<StepperSlots>>();

// `separator` styles the line between 2 steps. PrimeVue reads it from the Stepper `pt`
const pt = useWrapperPT<KwStepperSection, StepperProps, StepperState>("stepper", () => props.pt, stepperSections);
</script>

<template>
  <Stepper unstyled :pt="pt">
    <template v-if="slots.start" #start><slot name="start" /></template>
    <template v-if="slots.default" #default><slot /></template>
    <template v-if="slots.end" #end><slot name="end" /></template>
  </Stepper>
</template>
