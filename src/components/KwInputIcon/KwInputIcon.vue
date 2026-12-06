<script setup lang="ts">
import InputIcon, { type InputIconProps, type InputIconSlots } from "primevue/inputicon";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { inputIconSections, type KwInputIconProps, type KwInputIconSection } from "./types";

// PrimeVue props are not declared at runtime: they fall through to <InputIcon>
const props = defineProps<KwInputIconProps>();
const slots = defineSlots<InputIconSlots>();

// the slots that the user gives. A function, not computed: slots are not reactive
const slotNames = () => Object.keys(slots) as (keyof InputIconSlots)[];

const pt = useWrapperPT<KwInputIconSection, InputIconProps, Record<string, never>>("inputIcon", () => props.pt, inputIconSections);
</script>

<template>
  <InputIcon unstyled :pt="pt">
    <!-- forward only the slots that the user gives. They have no scope -->
    <template v-for="name in slotNames()" #[name]>
      <slot :name="name" />
    </template>
  </InputIcon>
</template>
