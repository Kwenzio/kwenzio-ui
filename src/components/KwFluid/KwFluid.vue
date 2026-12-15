<script setup lang="ts">
import Fluid, { type FluidProps, type FluidSlots } from "primevue/fluid";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { fluidSections, type KwFluidProps, type KwFluidSection } from "./types";

// PrimeVue props are not declared at runtime: they fall through to <Fluid>
const props = defineProps<KwFluidProps>();
const slots = defineSlots<FluidSlots>();

// the slots that the user gives. A function, not computed: slots are not reactive
const slotNames = () => Object.keys(slots) as (keyof FluidSlots)[];

const pt = useWrapperPT<KwFluidSection, FluidProps, Record<string, never>>("fluid", () => props.pt, fluidSections);
</script>

<template>
  <Fluid unstyled :pt="pt">
    <template v-for="name in slotNames()" #[name]>
      <slot :name="name" />
    </template>
  </Fluid>
</template>
