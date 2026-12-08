<script setup lang="ts">
import type { InputTextContext, InputTextProps } from "primevue/inputtext";
import InputMask, { type InputMaskContext, type InputMaskProps, type InputMaskSlots } from "primevue/inputmask";
import { mergeProps } from "vue";
import { useWrapperPT, type PrimeVuePTOptions } from "../../composables/useWrapperPT";
import { inputTextSections, type KwInputTextSection } from "../KwInputText/types";
import { inputMaskSections, type KwInputMaskProps, type KwInputMaskSection } from "./types";

// PrimeVue props, events and v-model are not declared at runtime: they fall through to <InputMask>
const props = defineProps<KwInputMaskProps>();
defineSlots<InputMaskSlots>();

const maskPT = useWrapperPT<KwInputMaskSection, InputMaskProps, InputMaskContext>("inputMask", () => props.pt, inputMaskSections);
const inputTextPT = useWrapperPT<KwInputTextSection, InputTextProps, InputTextContext>("inputText", () => undefined, inputTextSections);

// the root is a PrimeVue InputText, but PrimeVue 4.5.5 does not call the
// function-form `pcInputText` pt. So the root gets the KwInputText styles here
const pt = {
  root: (options: PrimeVuePTOptions<InputMaskProps, InputMaskContext>) =>
    mergeProps(inputTextPT.root({ props: options.props as InputTextProps }), maskPT.root(options)),
};
</script>

<template>
  <InputMask unstyled :pt="pt" />
</template>
