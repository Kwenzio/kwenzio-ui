<script setup lang="ts">
import { Check, ChevronDown, LoaderCircle, Search, X } from "@lucide/vue";
import type { CheckboxContext, CheckboxProps } from "primevue/checkbox";
import type { ChipProps, ChipState } from "primevue/chip";
import MultiSelect, { type MultiSelectProps, type MultiSelectSlots, type MultiSelectState } from "primevue/multiselect";
import { h, useAttrs } from "vue";
import { clearIconSlot, iconSlot } from "../../composables/iconSlots";
import { useFilterPT } from "../../composables/useFilterPT";
import { useWrapperPT, withSectionAttrs } from "../../composables/useWrapperPT";
import { hasAttr } from "../../utils/attrs";
import { checkboxSections, type KwCheckboxSection } from "../KwCheckbox/types";
import { chipSections, type KwChipSection } from "../KwChip/types";
import {
  multiSelectSections,
  type KwMultiSelectProps,
  type KwMultiSelectSection,
  type KwMultiSelectSlots,
} from "./types";

// the render function passes the attributes to <MultiSelect> itself
defineOptions({ inheritAttrs: false });

// PrimeVue props, events and v-model are not declared at runtime: they are in the attributes
const props = defineProps<KwMultiSelectProps>();
const slots = defineSlots<Partial<KwMultiSelectSlots>>();
const attrs = useAttrs();

// PrimeVue gives the icon slots no pt attributes, so the Lucide icons get them here
const { pt: multiSelectPT, sectionAttrs } = withSectionAttrs(
  useWrapperPT<KwMultiSelectSection, MultiSelectProps, MultiSelectState>("multiSelect", () => props.pt, multiSelectSections),
);
// the inner checkboxes and chips get the KwCheckbox and KwChip presets and global pt.
// Each renders its root before its icon, so sectionAttrs gives that one's icon attributes
const checkbox = (internal?: { input: () => Record<string, string> }) =>
  withSectionAttrs(
    useWrapperPT<KwCheckboxSection, CheckboxProps, CheckboxContext>("checkbox", () => undefined, checkboxSections, internal),
  );
const headerCheckbox = checkbox();
// the option has aria-selected, so its checkbox only repeats it for the eyes
const optionCheckbox = checkbox({ input: () => ({ "aria-hidden": "true" }) });
const chip = withSectionAttrs(useWrapperPT<KwChipSection, ChipProps, ChipState>("chip", () => undefined, chipSections));

const pt = {
  ...multiSelectPT,
  ...useFilterPT(attrs),
  pcHeaderCheckbox: headerCheckbox.pt,
  pcOptionCheckbox: optionCheckbox.pt,
  pcChip: chip.pt,
};

// Lucide's check in a checked checkbox, unless the user gives PrimeVue's `checkboxIcon` class
const checkIcon = (box: ReturnType<typeof checkbox>) =>
  hasAttr(attrs, "checkboxIcon") ? undefined : (scope: { checked: boolean }) => (scope.checked ? h(Check, box.sectionAttrs("icon")) : null);

// the user's slots and the Lucide defaults. The slots have different scopes,
// so a render function forwards them, not a template v-for
const render = () =>
  h(MultiSelect, { ...attrs, unstyled: true, pt }, {
    ...(slots as MultiSelectSlots),
    clearicon: clearIconSlot(slots.clearicon, hasAttr(attrs, "clearIcon"), () => sectionAttrs("clearIcon"), X),
    dropdownicon: iconSlot(slots.dropdownicon, hasAttr(attrs, "dropdownIcon"), () => sectionAttrs("dropdownIcon"), ChevronDown),
    loadingicon: iconSlot(slots.loadingicon, hasAttr(attrs, "loadingIcon"), () => sectionAttrs("loadingIcon"), LoaderCircle),
    filtericon: iconSlot(slots.filtericon, hasAttr(attrs, "filterIcon"), () => sectionAttrs("filterIcon"), Search),
    headercheckboxicon: slots.headercheckboxicon ?? checkIcon(headerCheckbox),
    itemcheckboxicon: slots.itemcheckboxicon ?? checkIcon(optionCheckbox),
    // PrimeVue gives the chip no default remove icon. Lucide's X removes the value
    removetokenicon:
      slots.removetokenicon ??
      (hasAttr(attrs, "removeTokenIcon") || hasAttr(attrs, "chipIcon")
        ? undefined
        : (scope: Parameters<MultiSelectSlots["removetokenicon"]>[0]) =>
            h(X, { ...chip.sectionAttrs("removeIcon"), onClick: (event: Event) => scope.removeCallback(event, scope.item) })),
  });
</script>

<template>
  <component :is="render" />
</template>
