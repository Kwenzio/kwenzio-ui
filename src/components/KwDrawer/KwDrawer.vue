<script setup lang="ts">
import Drawer, { type DrawerProps, type DrawerState } from "primevue/drawer";
import type { ButtonContext, ButtonProps } from "primevue/button";
import { X } from "@lucide/vue";
import { useAttrs, useId } from "vue";
import { useWrapperPT, withSectionAttrs } from "../../composables/useWrapperPT";
import { hasAttr } from "../../utils/attrs";
import { buttonSections, type KwButtonSection } from "../KwButton/types";
import { drawerSections, type KwDrawerProps, type KwDrawerSection, type KwDrawerSlots } from "./types";

// PrimeVue props are not declared at runtime: they fall through to <Drawer>
const props = defineProps<KwDrawerProps>();
// Partial: each slot is optional, so `v-if` can test it
const slots = defineSlots<Partial<KwDrawerSlots>>();

// the close button gets the KwButton preset and the global `button` pt
const closeButton = withSectionAttrs(
  useWrapperPT<KwButtonSection, ButtonProps, ButtonContext>("button", () => undefined, buttonSections),
);

const attrs = useAttrs();
// PrimeVue does not link the dialog to its title. With a `header`, the title names it
const titleId = useId();
const pt = {
  ...useWrapperPT<KwDrawerSection, DrawerProps, DrawerState>("drawer", () => props.pt, drawerSections, {
    root: () => (hasAttr(attrs, "header") ? { "aria-labelledby": titleId } : {}),
    title: () => ({ id: titleId }),
  }),
  pcCloseButton: closeButton.pt,
};
</script>

<template>
  <Drawer unstyled :pt="pt">
    <!-- forward only the slots that the user gives. Each slot has its own scope type -->
    <template v-if="slots.default" #default><slot /></template>
    <template v-if="slots.header" #header="scope"><slot name="header" v-bind="scope" /></template>
    <template v-if="slots.footer" #footer><slot name="footer" /></template>
    <template v-if="slots.container" #container="scope"><slot name="container" v-bind="scope" /></template>
    <template v-if="slots.closebutton" #closebutton="scope"><slot name="closebutton" v-bind="scope" /></template>
    <template v-if="slots.closeicon" #closeicon><slot name="closeicon" v-bind="closeButton.sectionAttrs('icon')" /></template>
    <!-- the default: Lucide's icon, unless the user gives PrimeVue's `closeIcon` class -->
    <template v-else-if="!hasAttr(attrs, 'closeIcon')" #closeicon><X v-bind="closeButton.sectionAttrs('icon')" /></template>
  </Drawer>
</template>
