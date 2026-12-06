<script setup lang="ts">
import ToggleSwitch, { type ToggleSwitchContext, type ToggleSwitchProps, type ToggleSwitchSlots } from "primevue/toggleswitch";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { toggleSwitchSections, type KwToggleSwitchProps, type KwToggleSwitchSection } from "./types";

// PrimeVue props, events and v-model are not declared at runtime: they fall through to <ToggleSwitch>
const props = defineProps<KwToggleSwitchProps>();
const slots = defineSlots<ToggleSwitchSlots>();

// the slots that the user gives. A function, not computed: slots are not reactive
const slotNames = () => Object.keys(slots) as (keyof ToggleSwitchSlots)[];

const pt = useWrapperPT<KwToggleSwitchSection, ToggleSwitchProps, ToggleSwitchContext>(
  "toggleSwitch",
  () => props.pt,
  toggleSwitchSections,
);
</script>

<template>
  <ToggleSwitch unstyled :pt="pt">
    <template v-for="name in slotNames()" #[name]="scope">
      <slot :name="name" v-bind="scope" />
    </template>
  </ToggleSwitch>
</template>
