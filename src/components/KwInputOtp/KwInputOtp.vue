<script setup lang="ts">
import type { InputTextContext, InputTextProps } from "primevue/inputtext";
import InputOtp, { type InputOtpProps, type InputOtpSlots, type InputOtpState } from "primevue/inputotp";
import { onMounted, onUpdated, useTemplateRef } from "vue";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { inputTextSections, type KwInputTextSection } from "../KwInputText/types";
import { inputOtpSections, type KwInputOtpProps, type KwInputOtpSection } from "./types";

// PrimeVue props, events and v-model are not declared at runtime: they fall through to <InputOtp>
const props = defineProps<KwInputOtpProps>();
const slots = defineSlots<InputOtpSlots>();

// the slots that the user gives. A function, not computed: slots are not reactive
const slotNames = () => Object.keys(slots) as (keyof InputOtpSlots)[];

const pt = {
  // the root is a group. The user names it with aria-label or aria-labelledby
  ...useWrapperPT<KwInputOtpSection, InputOtpProps, InputOtpState>("inputOtp", () => props.pt, inputOtpSections, {
    root: () => ({ role: "group" }),
  }),
  // each inner input gets the KwInputText preset and the global `inputText` pt.
  // It is narrow, for one character
  pcInputText: useWrapperPT<KwInputTextSection, InputTextProps, InputTextContext>(
    "inputText",
    () => undefined,
    inputTextSections,
    { root: () => ({ class: "w-[2.5em] text-center" }) },
  ),
};

// PrimeVue gives the inputs no label, and `pt` does not get their index. So
// after each render, the default inputs get their number: "1", "2", ...
const otp = useTemplateRef<{ $el: HTMLElement }>("otp");
const numberInputs = () => {
  if ("default" in slots) return;
  otp.value?.$el.querySelectorAll("input").forEach((input, i) => input.setAttribute("aria-label", String(i + 1)));
};
onMounted(numberInputs);
onUpdated(numberInputs);
</script>

<template>
  <InputOtp ref="otp" unstyled :pt="pt">
    <template v-for="name in slotNames()" #[name]="scope">
      <slot :name="name" v-bind="scope" />
    </template>
  </InputOtp>
</template>
