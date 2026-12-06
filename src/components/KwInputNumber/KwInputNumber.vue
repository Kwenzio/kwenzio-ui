<script setup lang="ts">
import { ChevronDown, ChevronUp, X } from "@lucide/vue";
import type { InputTextContext, InputTextProps } from "primevue/inputtext";
import InputNumber, { type InputNumberProps, type InputNumberSlots, type InputNumberState } from "primevue/inputnumber";
import { h, useAttrs } from "vue";
import { useWrapperPT, withSectionAttrs } from "../../composables/useWrapperPT";
import { hasAttr } from "../../utils/attrs";
import { inputTextSections, type KwInputTextSection } from "../KwInputText/types";
import { inputNumberSections, type KwInputNumberProps, type KwInputNumberSection } from "./types";

// the render function passes the attributes to <InputNumber> itself
defineOptions({ inheritAttrs: false });

// PrimeVue props, events and v-model are not declared at runtime: they are in the attributes
const props = defineProps<KwInputNumberProps>();
const slots = defineSlots<InputNumberSlots>();
const attrs = useAttrs();

// PrimeVue gives the icon slots no pt attributes, so the Lucide icons get them here
const { pt: numberPT, sectionAttrs } = withSectionAttrs(
  useWrapperPT<KwInputNumberSection, InputNumberProps, InputNumberState>("inputNumber", () => props.pt, inputNumberSections),
);
const pt = {
  ...numberPT,
  // the inner InputText gets the KwInputText preset and the global `inputText` pt
  pcInputText: useWrapperPT<KwInputTextSection, InputTextProps, InputTextContext>("inputText", () => undefined, inputTextSections),
};

// Lucide's icon, unless the user gives a slot (2 names) or PrimeVue's icon class (2 names)
const lucideIcon = (kind: "increment" | "decrement") =>
  slots[`${kind}icon`] || slots[`${kind}buttonicon`] || hasAttr(attrs, `${kind}Icon`) || hasAttr(attrs, `${kind}ButtonIcon`)
    ? undefined
    : () => h(kind === "increment" ? ChevronUp : ChevronDown, sectionAttrs(`${kind}Icon`));

// the user's slots, and the Lucide defaults. The slots have different scopes,
// so a render function forwards them, not a template v-for
const render = () =>
  h(InputNumber, { ...attrs, unstyled: true, pt }, {
    ...slots,
    clearicon:
      slots.clearicon ??
      ((scope: Parameters<InputNumberSlots["clearicon"]>[0]) => h(X, { ...sectionAttrs("clearIcon"), onClick: scope.clearCallback })),
    incrementicon: lucideIcon("increment") ?? slots.incrementicon,
    decrementicon: lucideIcon("decrement") ?? slots.decrementicon,
  });
</script>

<template>
  <component :is="render" />
</template>
