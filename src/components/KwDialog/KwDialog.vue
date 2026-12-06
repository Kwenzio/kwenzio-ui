<script setup lang="ts">
import Dialog, { type DialogProps, type DialogState } from "primevue/dialog";
import type { ButtonContext, ButtonProps } from "primevue/button";
import { Maximize2, Minimize2, X } from "@lucide/vue";
import { useAttrs } from "vue";
import { useWrapperPT, withSectionAttrs } from "../../composables/useWrapperPT";
import { hasAttr } from "../../utils/attrs";
import { buttonSections, type KwButtonSection } from "../KwButton/types";
import { dialogSections, type KwDialogProps, type KwDialogSection, type KwDialogSlots } from "./types";

// PrimeVue props are not declared at runtime: they fall through to <Dialog>
const props = defineProps<KwDialogProps>();
// Partial: each slot is optional, so `v-if` can test it
const slots = defineSlots<Partial<KwDialogSlots>>();

const dialog = useWrapperPT<KwDialogSection, DialogProps, DialogState>("dialog", () => props.pt, dialogSections);
// PrimeVue calls `root` before the header buttons. Keep the state for the maximize button name
let maximized = false;

// the header buttons get the KwButton preset and the global `button` pt.
// Each has its own sectionAttrs, so the Lucide icon gets its `icon` section
const headerButton = (internal = {}) =>
  withSectionAttrs(
    useWrapperPT<KwButtonSection, ButtonProps, ButtonContext>("button", () => undefined, buttonSections, internal),
  );
const closeButton = headerButton();
// PrimeVue gives the maximize button no name. `maximizeButtonProps` can replace it
const maximizeButton = headerButton({ root: () => ({ "aria-label": maximized ? "Minimize" : "Maximize" }) });

const pt = {
  ...dialog,
  root: (options: Parameters<typeof dialog.root>[0]) => {
    maximized = Boolean(options.state?.maximized);
    return dialog.root(options);
  },
  pcCloseButton: closeButton.pt,
  pcMaximizeButton: maximizeButton.pt,
};

const attrs = useAttrs();
</script>

<template>
  <Dialog unstyled :pt="pt">
    <!-- forward only the slots that the user gives. Each slot has its own scope type -->
    <template v-if="slots.default" #default><slot /></template>
    <template v-if="slots.header" #header><slot name="header" /></template>
    <template v-if="slots.footer" #footer><slot name="footer" /></template>
    <template v-if="slots.container" #container="scope"><slot name="container" v-bind="scope" /></template>
    <template v-if="slots.closebutton" #closebutton="scope"><slot name="closebutton" v-bind="scope" /></template>
    <template v-if="slots.maximizebutton" #maximizebutton="scope"><slot name="maximizebutton" v-bind="scope" /></template>
    <template v-if="slots.closeicon" #closeicon><slot name="closeicon" v-bind="closeButton.sectionAttrs('icon')" /></template>
    <!-- the defaults: Lucide's icons, unless the user gives PrimeVue's icon-class props -->
    <template v-else-if="!hasAttr(attrs, 'closeIcon')" #closeicon><X v-bind="closeButton.sectionAttrs('icon')" /></template>
    <template v-if="slots.maximizeicon" #maximizeicon="{ maximized }">
      <slot name="maximizeicon" v-bind="{ maximized, ...maximizeButton.sectionAttrs('icon') }" />
    </template>
    <template v-else-if="!hasAttr(attrs, 'maximizeIcon') && !hasAttr(attrs, 'minimizeIcon')" #maximizeicon="{ maximized }">
      <component :is="maximized ? Minimize2 : Maximize2" v-bind="maximizeButton.sectionAttrs('icon')" />
    </template>
  </Dialog>
</template>
