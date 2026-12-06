<script setup lang="ts">
import Toast, { type ToastMessageOptions, type ToastProps, type ToastState } from "primevue/toast";
import { CircleCheck, CircleX, Info, TriangleAlert, X } from "@lucide/vue";
import { useAttrs, type Component } from "vue";
import { useWrapperPT } from "../../composables/useWrapperPT";
import { attrValue, hasAttr } from "../../utils/attrs";
import type { PTAttrs } from "../../utils/pt";
import { toastSections, type KwToastProps, type KwToastSection, type KwToastSlots } from "./types";

// PrimeVue props are not declared at runtime: they fall through to <Toast>
const props = defineProps<KwToastProps>();
// Partial: each slot is optional, so `v-if` can test it
const slots = defineSlots<Partial<KwToastSlots>>();

type ToastPTProps = ToastProps & { message?: ToastMessageOptions };
const base = useWrapperPT<KwToastSection, ToastPTProps, ToastState>("toast", () => props.pt, toastSections);
// the icon slot gets no message. So the icon section also gives the
// severity. The slots remove it before they bind the scope
const pt = {
  ...base,
  messageIcon: (options: Parameters<typeof base.messageIcon>[0]) => ({
    ...base.messageIcon(options),
    severity: options.props.message?.severity ?? "info",
  }),
};

const attrs = useAttrs();
const severityIcons: Record<string, Component> = { info: Info, success: CircleCheck, warn: TriangleAlert, error: CircleX };

// PrimeVue's icon-class prop for this severity, for example `infoIcon`
const iconClass = (severity: string) => attrValue(attrs, `${severity}Icon`);

// the scope without the severity, and the severity
const split = (scope: PTAttrs) => {
  const { severity, ...rest } = scope;
  return { severity: String(severity), rest };
};
</script>

<template>
  <Toast unstyled :pt="pt">
    <!-- forward only the slots that the user gives. Each slot has its own scope type -->
    <template v-if="slots.message" #message="scope"><slot name="message" v-bind="scope" /></template>
    <template v-if="slots.container" #container="scope"><slot name="container" v-bind="scope" /></template>
    <template v-if="slots.messageicon" #messageicon="scope"><slot name="messageicon" v-bind="split(scope).rest" /></template>
    <template v-else-if="slots.icon" #icon="scope"><slot name="icon" v-bind="split(scope).rest" /></template>
    <!-- the default: a Lucide icon for each severity, or PrimeVue's icon-class prop -->
    <template v-else #messageicon="scope">
      <span v-if="iconClass(split(scope).severity)" v-bind="split(scope).rest" :class="[split(scope).rest.class, iconClass(split(scope).severity)]" />
      <component :is="severityIcons[split(scope).severity]" v-else-if="severityIcons[split(scope).severity]" v-bind="split(scope).rest" />
    </template>
    <template v-if="slots.closeicon" #closeicon="scope"><slot name="closeicon" v-bind="scope" /></template>
    <template v-else-if="!hasAttr(attrs, 'closeIcon')" #closeicon="scope"><X v-bind="scope" /></template>
  </Toast>
</template>
