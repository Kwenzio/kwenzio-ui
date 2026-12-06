<script setup lang="ts">
import IconField, { type IconFieldProps, type IconFieldSlots } from "primevue/iconfield";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { iconFieldSections, type KwIconFieldProps, type KwIconFieldSection } from "./types";

// PrimeVue props are not declared at runtime: they fall through to <IconField>
const props = defineProps<KwIconFieldProps>();
const slots = defineSlots<IconFieldSlots>();

// the slots that the user gives. A function, not computed: slots are not reactive
const slotNames = () => Object.keys(slots) as (keyof IconFieldSlots)[];

const pt = useWrapperPT<KwIconFieldSection, IconFieldProps, Record<string, never>>("iconField", () => props.pt, iconFieldSections);
</script>

<template>
  <IconField unstyled :pt="pt">
    <!-- forward only the slots that the user gives. They have no scope -->
    <template v-for="name in slotNames()" #[name]>
      <slot :name="name" />
    </template>
  </IconField>
</template>
