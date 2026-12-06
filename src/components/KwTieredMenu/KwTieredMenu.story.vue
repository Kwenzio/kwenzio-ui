<script setup lang="ts">
import { ref } from "vue";
import KwButton from "../KwButton/KwButton.vue";
import KwTieredMenu from "./KwTieredMenu.vue";

const box = "flex flex-col items-start gap-kw-4 bg-kw-bg p-kw-8 font-kw-body text-kw-fg";
const model = [
  {
    label: "File",
    items: [{ label: "New", items: [{ label: "Document" }, { label: "Spreadsheet" }] }, { label: "Open" }],
  },
  { label: "Edit", items: [{ label: "Undo" }, { label: "Redo", disabled: true }] },
  { separator: true },
  { label: "Share" },
];
const menu = ref<InstanceType<typeof KwTieredMenu>>();
</script>

<template>
  <Story title="KwTieredMenu">
    <Variant title="Basic">
      <div :class="box">
        <KwTieredMenu :model="model" aria-label="Main" />
      </div>
    </Variant>

    <Variant title="Popup">
      <div :class="box">
        <KwButton label="Menu" aria-haspopup="true" aria-controls="story-tiered" @click="menu?.toggle($event)" />
        <KwTieredMenu id="story-tiered" ref="menu" :model="model" popup />
      </div>
    </Variant>

    <Variant title="RTL">
      <div dir="rtl" :class="box">
        <KwTieredMenu :model="[{ label: 'ملف', items: [{ label: 'جديد' }, { label: 'فتح' }] }, { label: 'مشاركة' }]" aria-label="القائمة" />
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwTieredMenu :model="model" aria-label="Main" />
    </Variant>
  </Story>
</template>
