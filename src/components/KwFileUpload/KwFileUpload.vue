<script setup lang="ts">
import { Plus, Upload, X } from "@lucide/vue";
import type { BadgeProps } from "primevue/badge";
import type { ButtonContext, ButtonProps } from "primevue/button";
import FileUpload, { type FileUploadProps, type FileUploadSlots, type FileUploadState } from "primevue/fileupload";
import type { MessageProps, MessageState } from "primevue/message";
import type { ProgressBarProps } from "primevue/progressbar";
import { h, useAttrs, type VNode } from "vue";
import { iconSlot } from "../../composables/iconSlots";
import { useWrapperPT, withSectionAttrs } from "../../composables/useWrapperPT";
import { hasAttr } from "../../utils/attrs";
import { badgeSections, type KwBadgeSection } from "../KwBadge/types";
import { buttonSections, type KwButtonSection } from "../KwButton/types";
import { messageSections, type KwMessageSection } from "../KwMessage/types";
import { progressBarSections, type KwProgressBarSection } from "../KwProgressBar/types";
import { fileUploadSections, type KwFileUploadProps, type KwFileUploadSection, type KwFileUploadSlots } from "./types";

type NoState = Record<string, never>;

// the render function passes the attributes to <FileUpload> itself
defineOptions({ inheritAttrs: false });

// PrimeVue props, events and v-model are not declared at runtime: they are in the attributes
const props = defineProps<KwFileUploadProps>();
const slots = defineSlots<Partial<KwFileUploadSlots>>();
const attrs = useAttrs();

// the choose button opens the file input, so `hidden` hides it with no CSS.
// The file name is next to the thumbnail, so the thumbnail is decorative
const fileUploadPT = useWrapperPT<KwFileUploadSection, FileUploadProps, FileUploadState>("fileUpload", () => props.pt, fileUploadSections, {
  input: () => ({ hidden: true }),
  fileThumbnail: () => ({ alt: "" }),
});
// the inner buttons get the KwButton preset and the global `button` pt. Each
// renders its root before its icon, so sectionAttrs gives that button's icon attributes
const button = (internal = {}) =>
  withSectionAttrs(useWrapperPT<KwButtonSection, ButtonProps, ButtonContext>("button", () => undefined, buttonSections, internal));
const chooseButton = button();
const uploadButton = button();
const cancelButton = button();
// PrimeVue gives the remove button no name
const removeButton = button({ root: () => ({ "aria-label": "Remove" }) });

const pt = {
  ...fileUploadPT,
  pcChooseButton: chooseButton.pt,
  pcUploadButton: uploadButton.pt,
  pcCancelButton: cancelButton.pt,
  pcFileRemoveButton: removeButton.pt,
  pcFileBadge: useWrapperPT<KwBadgeSection, BadgeProps, NoState>("badge", () => undefined, badgeSections),
  // PrimeVue 4 reads `pcProgressbar`, not the typed `pcProgressBar`
  pcProgressbar: useWrapperPT<KwProgressBarSection, ProgressBarProps, NoState>("progressBar", () => undefined, progressBarSections, {
    root: () => ({ "aria-label": "Upload progress" }),
  }),
  pcMessage: useWrapperPT<KwMessageSection, MessageProps, MessageState>("message", () => undefined, messageSections),
};

type RemoveScope = { file: File; index: number };
// PrimeVue renders this slot as a component: its scope is the props
const fileremoveicon = slots.fileremoveicon
  ? (scope: RemoveScope): VNode[] => slots.fileremoveicon!({ ...scope, ...removeButton.sectionAttrs("icon") })
  : () => h(X, removeButton.sectionAttrs("icon"));

// the user's slots and the Lucide defaults. The slots have different scopes,
// so a render function forwards them, not a template v-for
const render = () =>
  h(FileUpload, { ...attrs, unstyled: true, pt }, {
    ...(slots as FileUploadSlots),
    chooseicon: iconSlot(slots.chooseicon, hasAttr(attrs, "chooseIcon"), () => chooseButton.sectionAttrs("icon"), Plus),
    uploadicon: iconSlot(slots.uploadicon, hasAttr(attrs, "uploadIcon"), () => uploadButton.sectionAttrs("icon"), Upload),
    cancelicon: iconSlot(slots.cancelicon, hasAttr(attrs, "cancelIcon"), () => cancelButton.sectionAttrs("icon"), X),
    fileremoveicon,
  });
</script>

<template>
  <component :is="render" />
</template>
