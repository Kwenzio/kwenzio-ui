<script setup lang="ts">
import { ChevronDown, LoaderCircle, X } from "@lucide/vue";
import AutoComplete, { type AutoCompleteProps, type AutoCompleteSlots, type AutoCompleteState } from "primevue/autocomplete";
import type { ChipProps, ChipState } from "primevue/chip";
import type { InputTextContext, InputTextProps } from "primevue/inputtext";
import { h, useAttrs } from "vue";
import { clearIconSlot, iconSlot } from "../../composables/iconSlots";
import { useWrapperPT, withSectionAttrs } from "../../composables/useWrapperPT";
import { hasAttr } from "../../utils/attrs";
import { chipSections, type KwChipSection } from "../KwChip/types";
import { inputTextSections, type KwInputTextSection } from "../KwInputText/types";
import {
  autoCompleteSections,
  type KwAutoCompleteProps,
  type KwAutoCompleteSection,
  type KwAutoCompleteSlots,
} from "./types";

// the render function passes the attributes to <AutoComplete> itself
defineOptions({ inheritAttrs: false });

// PrimeVue props, events and v-model are not declared at runtime: they are in the attributes
const props = defineProps<KwAutoCompleteProps>();
const slots = defineSlots<Partial<KwAutoCompleteSlots>>();
const attrs = useAttrs();

// PrimeVue gives the dropdown button no name. A user's pt can replace this one
const { pt: autoCompletePT, sectionAttrs } = withSectionAttrs(
  useWrapperPT<KwAutoCompleteSection, AutoCompleteProps, AutoCompleteState>("autoComplete", () => props.pt, autoCompleteSections, {
    dropdown: () => ({ "aria-label": "Show options" }),
  }),
);
// the input (single mode) and the chips (multiple mode) get the KwInputText and
// KwChip presets and global pt. `peer` lets the icons after the input move
// ← and → move a focus to the chips: PrimeVue marks it with data-p-focused
const chip = withSectionAttrs(
  useWrapperPT<KwChipSection, ChipProps, ChipState>("chip", () => undefined, chipSections, {
    root: () => ({ class: "data-[p-focused=true]:outline-2 data-[p-focused=true]:outline-offset-2 data-[p-focused=true]:outline-kw-focus" }),
  }),
);
const pt = {
  ...autoCompletePT,
  pcInputText: useWrapperPT<KwInputTextSection, InputTextProps, InputTextContext>("inputText", () => undefined, inputTextSections, {
    root: () => ({ class: "peer flex-1 data-[p-has-dropdown=true]:rounded-e-none" }),
  }),
  pcChip: chip.pt,
};

// the user's slots and the Lucide defaults. The slots have different scopes,
// so a render function forwards them, not a template v-for
const loaderProp = hasAttr(attrs, "loadingIcon") || hasAttr(attrs, "loader");
const render = () =>
  h(AutoComplete, { ...attrs, unstyled: true, pt }, {
    ...(slots as AutoCompleteSlots),
    clearicon: clearIconSlot(slots.clearicon, false, () => sectionAttrs("clearIcon"), X),
    dropdownicon: iconSlot(slots.dropdownicon, hasAttr(attrs, "dropdownIcon"), () => sectionAttrs("dropdownIcon"), ChevronDown),
    // the user's `loader` slot wins over this one
    loadingicon: iconSlot(slots.loadingicon, loaderProp, () => sectionAttrs("loader"), LoaderCircle),
    // PrimeVue gives the chip no default remove icon. Lucide's X removes the value
    removetokenicon:
      slots.removetokenicon ??
      (hasAttr(attrs, "removeTokenIcon") || hasAttr(attrs, "chipIcon")
        ? undefined
        : (scope: Parameters<AutoCompleteSlots["removetokenicon"]>[0]) =>
            h(X, { ...chip.sectionAttrs("removeIcon"), onClick: (event: Event) => scope.removeCallback(event, scope.index) })),
  });
</script>

<template>
  <component :is="render" />
</template>
