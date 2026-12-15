<script setup lang="ts">
import Toolbar, { type ToolbarProps, type ToolbarSlots } from "primevue/toolbar";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { toolbarSections, type KwToolbarProps, type KwToolbarSection } from "./types";

// PrimeVue props are not declared at runtime: they fall through to <Toolbar>
const props = defineProps<KwToolbarProps>();
const slots = defineSlots<Partial<ToolbarSlots>>();

// the slots that the user gives. A function, not computed: slots are not reactive
const slotNames = () => Object.keys(slots) as (keyof ToolbarSlots)[];

const pt = useWrapperPT<KwToolbarSection, ToolbarProps, Record<string, never>>("toolbar", () => props.pt, toolbarSections);
</script>

<template>
  <Toolbar unstyled :pt="pt">
    <!-- forward only the slots that the user gives. They have no scope -->
    <template v-for="name in slotNames()" #[name]>
      <slot :name="name" />
    </template>
  </Toolbar>
</template>
