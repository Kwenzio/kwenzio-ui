<script setup lang="ts">
import RadioButton, { type RadioButtonContext, type RadioButtonProps } from "primevue/radiobutton";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { radioButtonSections, type KwRadioButtonProps, type KwRadioButtonSection } from "./types";

// PrimeVue props, events and v-model are not declared at runtime: they fall through to <RadioButton>
const props = defineProps<KwRadioButtonProps>();

const pt = useWrapperPT<KwRadioButtonSection, RadioButtonProps, RadioButtonContext>(
  "radioButton",
  () => props.pt,
  radioButtonSections,
);
</script>

<template>
  <!-- RadioButton has no slots -->
  <RadioButton unstyled :pt="pt" />
</template>
