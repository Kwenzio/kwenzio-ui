<script setup lang="ts">
import { Search } from "@lucide/vue";
import Listbox, { type ListboxProps, type ListboxSlots, type ListboxState } from "primevue/listbox";
import { h, useAttrs } from "vue";
import { iconSlot } from "../../composables/iconSlots";
import { useFilterPT } from "../../composables/useFilterPT";
import { useWrapperPT, withSectionAttrs } from "../../composables/useWrapperPT";
import { hasAttr } from "../../utils/attrs";
import { listboxSections, type KwListboxProps, type KwListboxSection, type KwListboxSlots } from "./types";

// the render function passes the attributes to <Listbox> itself
defineOptions({ inheritAttrs: false });

// PrimeVue props, events and v-model are not declared at runtime: they are in the attributes
const props = defineProps<KwListboxProps>();
const slots = defineSlots<Partial<KwListboxSlots>>();
const attrs = useAttrs();

// PrimeVue gives the filter icon slot no pt attributes, so the Lucide icon gets them here
const { pt: listboxPT, sectionAttrs } = withSectionAttrs(
  useWrapperPT<KwListboxSection, ListboxProps, ListboxState>("listbox", () => props.pt, listboxSections),
);
const pt = { ...listboxPT, ...useFilterPT(attrs) };

// the user's slots and the Lucide default. The filter icon slot has another
// scope, so a render function forwards the slots, not a template v-for
const render = () =>
  h(Listbox, { ...attrs, unstyled: true, pt }, {
    ...(slots as ListboxSlots),
    filtericon: iconSlot(slots.filtericon, hasAttr(attrs, "filterIcon"), () => sectionAttrs("filterIcon"), Search),
  });
</script>

<template>
  <component :is="render" />
</template>
