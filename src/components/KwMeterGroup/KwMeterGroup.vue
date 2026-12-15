<script setup lang="ts">
import MeterGroup, { type MeterGroupContext, type MeterGroupProps, type MeterGroupSlots, type MeterItem } from "primevue/metergroup";
import { h, useAttrs } from "vue";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { attrValue, hasAttr } from "../../utils/attrs";
import type { PTAttrs } from "../../utils/pt";
import { meterGroupSections, type KwMeterGroupProps, type KwMeterGroupSection } from "./types";

// the render function passes the attributes to <MeterGroup> itself
defineOptions({ inheritAttrs: false });

// PrimeVue props are not declared at runtime: they are in the attributes
const props = defineProps<KwMeterGroupProps>();
const slots = defineSlots<Partial<MeterGroupSlots>>();
const attrs = useAttrs();

// PrimeVue's aria-valuenow is a percent, but min and max are the user's values.
// So the range is 0 to 100, and the text says "%". PrimeVue puts pt after
// the attributes, so an aria-valuetext from the user stays
const meterRange = (): PTAttrs => {
  const items = (attrValue(attrs, "value") ?? []) as MeterItem[];
  const min = Number(attrValue(attrs, "min") ?? 0);
  const max = Number(attrValue(attrs, "max") ?? 100);
  const total = items.reduce((sum, item) => sum + item.value, 0);
  const percent = Math.round(Math.min(100, Math.max(0, ((total - min) / (max - min)) * 100)));
  return {
    "aria-valuemin": 0,
    "aria-valuemax": 100,
    ...(hasAttr(attrs, "ariaValuetext") ? {} : { "aria-valuetext": `${percent}%` }),
  };
};

const pt = useWrapperPT<KwMeterGroupSection, MeterGroupProps, Partial<MeterGroupContext>>(
  "meterGroup",
  () => props.pt,
  meterGroupSections,
  { root: meterRange },
);

// the slots have different scopes, so a render function forwards them, not a template v-for
const render = () => h(MeterGroup, { ...attrs, unstyled: true, pt }, { ...(slots as MeterGroupSlots) });
</script>

<template>
  <component :is="render" />
</template>
