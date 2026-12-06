<script setup lang="ts">
import Divider, { type DividerProps, type DividerSlots } from "primevue/divider";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { dividerSections, type KwDividerProps, type KwDividerSection } from "./types";

// PrimeVue props are not declared at runtime: they fall through to <Divider>
const props = defineProps<KwDividerProps>();
const slots = defineSlots<DividerSlots>();

// the slots that the user gives. A function, not computed: slots are not reactive
const slotNames = () => Object.keys(slots) as (keyof DividerSlots)[];

const pt = useWrapperPT<KwDividerSection, DividerProps, Record<string, never>>("divider", () => props.pt, dividerSections);
</script>

<template>
  <Divider unstyled :pt="pt">
    <!-- forward only the slots that the user gives. They have no scope -->
    <template v-for="name in slotNames()" #[name]>
      <slot :name="name" />
    </template>
  </Divider>
</template>
