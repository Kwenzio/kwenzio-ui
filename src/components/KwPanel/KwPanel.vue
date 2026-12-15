<script setup lang="ts">
import { Minus, Plus } from "@lucide/vue";
import type { ButtonContext, ButtonProps } from "primevue/button";
import Panel, { type PanelProps, type PanelState } from "primevue/panel";
import { useWrapperPT, withSectionAttrs } from "../../composables/useWrapperPT";
import { buttonSections, type KwButtonSection } from "../KwButton/types";
import { panelSections, type KwPanelProps, type KwPanelSection, type KwPanelSlots } from "./types";

// PrimeVue props, events and v-model are not declared at runtime: they fall through to <Panel>
const props = defineProps<KwPanelProps>();
// Partial: each slot is optional, so `v-if` can test it
const slots = defineSlots<Partial<KwPanelSlots>>();

// the toggle button gets the KwButton preset and the global `button` pt.
// Its sectionAttrs give the Lucide icon the `icon` section
const toggleButton = withSectionAttrs(
  useWrapperPT<KwButtonSection, ButtonProps, ButtonContext>("button", () => undefined, buttonSections),
);

const pt = {
  ...useWrapperPT<KwPanelSection, PanelProps, PanelState>("panel", () => props.pt, panelSections),
  pcToggleButton: toggleButton.pt,
};
</script>

<template>
  <Panel unstyled :pt="pt">
    <!-- forward only the slots that the user gives. Each slot has its own scope type -->
    <template v-if="slots.default" #default><slot /></template>
    <template v-if="slots.header" #header="scope"><slot name="header" v-bind="scope" /></template>
    <template v-if="slots.icons" #icons><slot name="icons" /></template>
    <template v-if="slots.togglebutton" #togglebutton="scope"><slot name="togglebutton" v-bind="scope" /></template>
    <template v-if="slots.footer" #footer><slot name="footer" /></template>
    <!-- the toggle icon: the user's slot (2 names), else Lucide's Plus and Minus -->
    <template v-if="slots.toggleicon || slots.togglericon" #toggleicon="{ collapsed }">
      <slot :name="slots.toggleicon ? 'toggleicon' : 'togglericon'" v-bind="{ collapsed, ...toggleButton.sectionAttrs('icon') }" />
    </template>
    <template v-else #toggleicon="{ collapsed }">
      <component :is="collapsed ? Plus : Minus" v-bind="toggleButton.sectionAttrs('icon')" />
    </template>
  </Panel>
</template>
