<script setup lang="ts">
import type { ConfirmationOptions } from "primevue/confirmationoptions";
import { TriangleAlert } from "@lucide/vue";
import { defineComponent, h, type PropType } from "vue";
import KwButton from "../KwButton/KwButton.vue";
import KwConfirmDialog from "./KwConfirmDialog.vue";
import { useKwConfirm } from "./useKwConfirm";

const box = "flex flex-wrap items-center gap-kw-4 bg-kw-bg p-kw-8 font-kw-body text-kw-fg";

// a button that asks for a confirmation. useKwConfirm() runs only when the
// variant renders: Histoire collects the stories with no plugin
const AskButton = defineComponent({
  props: {
    label: { type: String, required: true },
    options: { type: Object as PropType<ConfirmationOptions>, required: true },
    plain: Boolean,
  },
  setup(props) {
    const confirm = useKwConfirm();
    const ask = () => confirm.require(props.options);
    return () =>
      props.plain
        ? h("button", { type: "button", onClick: ask }, props.label)
        : h(KwButton, { label: props.label, severity: "danger", onClick: ask });
  },
});

const remove: ConfirmationOptions = {
  group: "story",
  header: "Delete project?",
  message: "This deletes the project and all its files. You cannot undo this.",
  rejectProps: { label: "Cancel", severity: "secondary", variant: "text" },
  acceptProps: { label: "Delete", severity: "danger" },
};
const leave: ConfirmationOptions = { group: "plain", header: "Leave the page?", message: "Your changes are not saved." };
</script>

<template>
  <Story title="KwConfirmDialog">
    <Variant title="Basic">
      <div :class="box">
        <AskButton label="Delete project" :options="remove" />
        <KwConfirmDialog group="story">
          <template #icon><TriangleAlert class="size-6 shrink-0 text-kw-error" /></template>
        </KwConfirmDialog>
      </div>
    </Variant>

    <Variant title="Unstyled">
      <AskButton label="Leave" :options="leave" plain />
      <KwConfirmDialog group="plain" />
    </Variant>
  </Story>
</template>
