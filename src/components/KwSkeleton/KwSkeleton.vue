<script setup lang="ts">
import Skeleton, { type SkeletonProps } from "primevue/skeleton";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { skeletonSections, type KwSkeletonProps, type KwSkeletonSection } from "./types";

// PrimeVue props are not declared at runtime: they fall through to <Skeleton>
const props = defineProps<KwSkeletonProps>();

const pt = useWrapperPT<KwSkeletonSection, SkeletonProps, Record<string, never>>("skeleton", () => props.pt, skeletonSections);
</script>

<template>
  <!-- Skeleton has no slots -->
  <Skeleton unstyled :pt="pt" />
</template>
