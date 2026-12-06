<script setup lang="ts">
import { ChevronDown, LoaderCircle, Search, X } from "@lucide/vue";
import Select, { type SelectProps, type SelectSlots, type SelectState } from "primevue/select";
import { h, useAttrs } from "vue";
import { clearIconSlot, iconSlot } from "../../composables/iconSlots";
import { useFilterPT } from "../../composables/useFilterPT";
import { useWrapperPT, withSectionAttrs } from "../../composables/useWrapperPT";
import { hasAttr } from "../../utils/attrs";
import { selectSections, type KwSelectProps, type KwSelectSection, type KwSelectSlots } from "./types";

// the render function passes the attributes to <Select> itself
defineOptions({ inheritAttrs: false });

// PrimeVue props, events and v-model are not declared at runtime: they are in the attributes
const props = defineProps<KwSelectProps>();
const slots = defineSlots<Partial<KwSelectSlots>>();
const attrs = useAttrs();

// PrimeVue gives the icon slots no pt attributes, so the Lucide icons get them here
const { pt: selectPT, sectionAttrs } = withSectionAttrs(
  useWrapperPT<KwSelectSection, SelectProps, SelectState>("select", () => props.pt, selectSections),
);
const pt = { ...selectPT, ...useFilterPT(attrs) };

// the user's slots and the Lucide defaults. The slots have different scopes,
// so a render function forwards them, not a template v-for
const render = () =>
  h(Select, { ...attrs, unstyled: true, pt }, {
    ...(slots as SelectSlots),
    clearicon: clearIconSlot(slots.clearicon, hasAttr(attrs, "clearIcon"), () => sectionAttrs("clearIcon"), X),
    dropdownicon: iconSlot(slots.dropdownicon, hasAttr(attrs, "dropdownIcon"), () => sectionAttrs("dropdownIcon"), ChevronDown),
    loadingicon: iconSlot(slots.loadingicon, hasAttr(attrs, "loadingIcon"), () => sectionAttrs("loadingIcon"), LoaderCircle),
    filtericon: iconSlot(slots.filtericon, hasAttr(attrs, "filterIcon"), () => sectionAttrs("filterIcon"), Search),
  });
</script>

<template>
  <component :is="render" />
</template>
