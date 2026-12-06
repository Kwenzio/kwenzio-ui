<script setup lang="ts">
import Tab, { type TabProps, type TabSlots, type TabContext } from "primevue/tab";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { tabSections, type KwTabProps, type KwTabSection } from "./types";

// PrimeVue props are not declared at runtime: they fall through to <Tab>
const props = defineProps<KwTabProps>();
const slots = defineSlots<Partial<TabSlots>>();

const pt = useWrapperPT<KwTabSection, TabProps, TabContext>("tab", () => props.pt, tabSections);
</script>

<template>
  <Tab :value="props.value" unstyled :pt="pt">
    <template v-if="slots.default" #default><slot /></template>
  </Tab>
</template>
