<script setup lang="ts">
import ProgressSpinner, { type ProgressSpinnerProps } from "primevue/progressspinner";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { progressSpinnerSections, type KwProgressSpinnerProps, type KwProgressSpinnerSection } from "./types";

// PrimeVue props are not declared at runtime: they fall through to <ProgressSpinner>
const props = defineProps<KwProgressSpinnerProps>();

const pt = useWrapperPT<KwProgressSpinnerSection, ProgressSpinnerProps, Record<string, never>>("progressSpinner", () => props.pt, progressSpinnerSections);
</script>

<template>
  <!-- ProgressSpinner has no slots -->
  <ProgressSpinner unstyled :pt="pt" />
</template>
