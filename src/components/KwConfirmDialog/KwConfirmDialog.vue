<script setup lang="ts">
import ConfirmDialog, { type ConfirmDialogProps, type ConfirmDialogSlots, type ConfirmDialogState } from "primevue/confirmdialog";
import type { ButtonContext, ButtonProps } from "primevue/button";
import type { DialogProps, DialogState } from "primevue/dialog";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { buttonSections, type KwButtonSection } from "../KwButton/types";
import { confirmDialogSections, type KwConfirmDialogProps, type KwConfirmDialogSection } from "./types";

// PrimeVue props are not declared at runtime: they fall through to <ConfirmDialog>
const props = defineProps<KwConfirmDialogProps>();
// Partial: each slot is optional, so `v-if` can test it
const slots = defineSlots<Partial<ConfirmDialogSlots>>();

// the 3 buttons get the KwButton preset and the global `button` pt
const button = () => useWrapperPT<KwButtonSection, ButtonProps, ButtonContext>("button", () => undefined, buttonSections);

const pt = {
  ...useWrapperPT<KwConfirmDialogSection, ConfirmDialogProps | DialogProps, ConfirmDialogState | DialogState>(
    "confirmDialog",
    () => props.pt,
    confirmDialogSections,
  ),
  pcCloseButton: button(),
  pcRejectButton: button(),
  pcAcceptButton: button(),
};
</script>

<template>
  <ConfirmDialog unstyled :pt="pt">
    <!-- forward only the slots that the user gives. Each slot has its own scope type -->
    <template v-if="slots.message" #message="scope"><slot name="message" v-bind="scope" /></template>
    <template v-if="slots.icon" #icon="scope"><slot name="icon" v-bind="scope" /></template>
    <template v-if="slots.accepticon" #accepticon><slot name="accepticon" /></template>
    <template v-if="slots.rejecticon" #rejecticon><slot name="rejecticon" /></template>
    <template v-if="slots.container" #container="scope"><slot name="container" v-bind="scope" /></template>
  </ConfirmDialog>
</template>
