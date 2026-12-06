<script setup lang="ts">
import type { ToastMessageOptions } from "primevue/toast";
import { defineComponent, h, type PropType } from "vue";
import KwButton from "../KwButton/KwButton.vue";
import KwToast from "./KwToast.vue";
import { useKwToast } from "./useKwToast";

const box = "flex flex-wrap items-center gap-kw-4 bg-kw-bg p-kw-8 font-kw-body text-kw-fg";
type Severity = NonNullable<ToastMessageOptions["severity"]>;

// buttons that show a message. useKwToast() runs only when the variant
// renders: Histoire collects the stories with no plugin
const ShowButtons = defineComponent({
  props: {
    group: { type: String, required: true },
    severities: { type: Array as PropType<Severity[]>, required: true },
    plain: Boolean,
  },
  setup(props) {
    const toast = useKwToast();
    const show = (severity: Severity) =>
      toast.add({ severity, summary: `A ${severity} message`, detail: "The detail text of the message.", life: 5000, group: props.group });
    return () =>
      props.severities.map((s) =>
        props.plain
          ? h("button", { type: "button", onClick: () => show(s) }, s)
          : h(KwButton, { label: s, severity: "secondary", onClick: () => show(s) }),
      );
  },
});
</script>

<template>
  <Story title="KwToast">
    <Variant title="Severities">
      <div :class="box">
        <ShowButtons group="story" :severities="['info', 'success', 'warn', 'error', 'secondary', 'contrast']" />
        <KwToast group="story" />
      </div>
    </Variant>

    <Variant title="Bottom center">
      <div :class="box">
        <ShowButtons group="bottom" :severities="['success']" />
        <KwToast group="bottom" position="bottom-center" />
      </div>
    </Variant>

    <Variant title="RTL">
      <div dir="rtl" :class="box">
        <ShowButtons group="rtl" :severities="['info']" />
        <KwToast group="rtl" position="top-left" dir="rtl" />
      </div>
    </Variant>

    <Variant title="Unstyled">
      <ShowButtons group="plain" :severities="['info']" plain />
      <KwToast group="plain" />
    </Variant>
  </Story>
</template>
