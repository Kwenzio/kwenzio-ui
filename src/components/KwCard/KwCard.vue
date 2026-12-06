<script setup lang="ts">
import Card, { type CardProps, type CardSlots } from "primevue/card";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { cardSections, type KwCardProps, type KwCardSection } from "./types";

// PrimeVue props are not declared at runtime: they fall through to <Card>
const props = defineProps<KwCardProps>();
const slots = defineSlots<CardSlots>();

// the slots that the user gives. A function, not computed: slots are not reactive
const slotNames = () => Object.keys(slots) as (keyof CardSlots)[];

const pt = useWrapperPT<KwCardSection, CardProps, Record<string, never>>("card", () => props.pt, cardSections);
</script>

<template>
  <Card unstyled :pt="pt">
    <!-- forward only the slots that the user gives. They have no scope -->
    <template v-for="name in slotNames()" #[name]>
      <slot :name="name" />
    </template>
  </Card>
</template>
