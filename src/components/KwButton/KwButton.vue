<script setup lang="ts">
import Button, {
  type ButtonPassThroughMethodOptions,
  type ButtonPassThroughOptions,
  type ButtonSlots,
} from "primevue/button";
import { usePassThroughMerge } from "../../composables/usePassThrough";
import type { KwButtonContext, KwButtonProps, KwButtonSection } from "./types";

// PrimeVue props are not declared at runtime: they fall through to <Button>
const props = defineProps<KwButtonProps>();
const slots = defineSlots<ButtonSlots>();

// the slots that the user gives. A function, not computed: slots are not reactive
const slotNames = () => Object.keys(slots) as (keyof ButtonSlots)[];

const merge = usePassThroughMerge<KwButtonSection, KwButtonContext>(
  "button",
  () => props.pt,
);

// PrimeVue calls each section at each render, with its resolved props & state
const section =
  (name: KwButtonSection) => (options: ButtonPassThroughMethodOptions<unknown>) =>
    merge(name, { props: options.props, state: options.context });

const pt: ButtonPassThroughOptions = {
  root: section("root"),
  loadingIcon: section("loadingIcon"),
  icon: section("icon"),
  label: section("label"),
};
</script>

<template>
  <Button unstyled :pt="pt">
    <!-- forward only the slots that the user gives -->
    <template v-for="name in slotNames()" #[name]="scope">
      <slot :name="name" v-bind="scope ?? {}" />
    </template>
  </Button>
</template>
