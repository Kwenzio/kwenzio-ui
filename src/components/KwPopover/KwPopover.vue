<script setup lang="ts">
import Popover, { type PopoverMethods, type PopoverProps, type PopoverSlots, type PopoverState } from "primevue/popover";
import { useTemplateRef } from "vue";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { popoverSections, type KwPopoverProps, type KwPopoverSection } from "./types";

// PrimeVue props are not declared at runtime: they fall through to <Popover>
const props = defineProps<KwPopoverProps>();
// Partial: each slot is optional, so `v-if` can test it
const slots = defineSlots<Partial<PopoverSlots>>();

const pt = useWrapperPT<KwPopoverSection, PopoverProps, PopoverState>("popover", () => props.pt, popoverSections);

// the user opens and closes the popover with these methods, through a template ref
const popover = useTemplateRef<PopoverMethods>("popover");
defineExpose<PopoverMethods>({
  toggle: (event, target) => popover.value?.toggle(event, target),
  show: (event, target) => popover.value?.show(event, target),
  hide: () => popover.value?.hide(),
  alignOverlay: () => popover.value?.alignOverlay(),
});
</script>

<template>
  <Popover ref="popover" unstyled :pt="pt">
    <!-- forward only the slots that the user gives. Each slot has its own scope type -->
    <template v-if="slots.default" #default><slot /></template>
    <template v-if="slots.container" #container="scope"><slot name="container" v-bind="scope" /></template>
  </Popover>
</template>
