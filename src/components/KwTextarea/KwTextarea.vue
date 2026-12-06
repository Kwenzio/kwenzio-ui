<script setup lang="ts">
import Textarea, { type TextareaContext, type TextareaProps } from "primevue/textarea";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { textareaSections, type KwTextareaProps, type KwTextareaSection } from "./types";

// PrimeVue props (also `modelValue`) are not declared at runtime: they fall through to <Textarea>
const props = defineProps<KwTextareaProps>();

// Textarea has no slots, so the wrapper forwards none
const pt = useWrapperPT<KwTextareaSection, TextareaProps, TextareaContext>("textarea", () => props.pt, textareaSections);
</script>

<template>
  <Textarea unstyled :pt="pt" />
</template>
