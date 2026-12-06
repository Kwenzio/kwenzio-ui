<script setup lang="ts">
import InputText, { type InputTextContext, type InputTextProps } from "primevue/inputtext";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { inputTextSections, type KwInputTextProps, type KwInputTextSection } from "./types";

// PrimeVue props (also `modelValue`) are not declared at runtime: they fall through to <InputText>
const props = defineProps<KwInputTextProps>();

// InputText has no slots, so the wrapper forwards none
const pt = useWrapperPT<KwInputTextSection, InputTextProps, InputTextContext>("inputText", () => props.pt, inputTextSections);
</script>

<template>
  <InputText unstyled :pt="pt" />
</template>
