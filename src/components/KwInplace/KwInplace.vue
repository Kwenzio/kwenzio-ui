<script setup lang="ts">
import Inplace, { type InplaceProps, type InplaceSlots, type InplaceState } from "primevue/inplace";
import { nextTick, ref, useAttrs } from "vue";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { attrValue } from "../../utils/attrs";
import type { PTAttrs } from "../../utils/pt";
import { inplaceSections, type KwInplaceProps, type KwInplaceSection } from "./types";

// PrimeVue props, events and v-model are not declared at runtime: they fall through to <Inplace>
const props = defineProps<KwInplaceProps>();
// Partial: each slot is optional, so `v-if` can test it
const slots = defineSlots<Partial<InplaceSlots>>();
const attrs = useAttrs();

// PrimeVue's `close()` is a method of its instance. It sets the focus on the display again
const inplace = ref<{ $el: HTMLElement; close: (event: Event) => void }>();

// `<KwInplace disabled>` gives "" in the attributes, which PrimeVue reads as true
const disabled = () => {
  const value = attrValue(attrs, "disabled");
  return value === "" || Boolean(value);
};

// PrimeVue 4.5.5 opens the display button only with Enter, and keeps it in the
// tab order when it is disabled. Space opens it too, as for a native button
const displayButton = (): PTAttrs => ({
  ...(disabled() ? { tabindex: -1, "aria-disabled": true } : {}),
  onKeydown: (event: KeyboardEvent) => {
    if (event.key !== " ") return;
    event.preventDefault();
    (event.currentTarget as HTMLElement).click();
  },
});

// Escape closes, unless a child used it first (for example an open Select panel).
// It stops here, so a Dialog around the Inplace does not close too
const closeOnEscape = (): PTAttrs => ({
  onKeydown: (event: KeyboardEvent) => {
    if (event.key !== "Escape" || event.defaultPrevented) return;
    event.preventDefault();
    event.stopPropagation();
    inplace.value?.close(event);
  },
});

const pt = useWrapperPT<KwInplaceSection, InplaceProps, InplaceState>("inplace", () => props.pt, inplaceSections, {
  display: displayButton,
  content: closeOnEscape,
});

const focusable = "input, select, textarea, button, a[href], [tabindex]:not([tabindex='-1']), [contenteditable='true']";

// PrimeVue removes the focused display, so the focus goes to <body>.
// Move it to the first element in the content that can get the focus
const focusContent = async () => {
  await nextTick();
  const content = inplace.value?.$el.querySelector<HTMLElement>("[data-pc-section='content']");
  if (!content || content.contains(document.activeElement)) return;
  const target = Array.from(content.querySelectorAll<HTMLElement>(focusable)).find(
    (el) => !el.matches(":disabled") && el.tabIndex >= 0,
  );
  target?.focus();
};
</script>

<template>
  <Inplace ref="inplace" unstyled :pt="pt" @open="focusContent">
    <!-- forward only the slots that the user gives -->
    <template v-if="slots.display" #display><slot name="display" /></template>
    <template v-if="slots.content" #content="scope"><slot name="content" v-bind="scope" /></template>
  </Inplace>
</template>
