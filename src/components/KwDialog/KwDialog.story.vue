<script setup lang="ts">
import { ref } from "vue";
import KwButton from "../KwButton/KwButton.vue";
import KwInputText from "../KwInputText/KwInputText.vue";
import KwDialog from "./KwDialog.vue";

const box = "flex flex-wrap items-center gap-kw-4 bg-kw-bg p-kw-8 font-kw-body text-kw-fg";
const basic = ref(false);
const maximizable = ref(false);
const rtl = ref(false);
const unstyled = ref(false);
</script>

<template>
  <Story title="KwDialog">
    <Variant title="Basic">
      <div :class="box">
        <KwButton label="Edit profile" @click="basic = true" />
        <KwDialog v-model:visible="basic" modal header="Edit profile" class="w-md">
          <p class="m-0 mb-kw-4 text-kw-fg-muted">Update your name.</p>
          <label for="dialog-name" class="mb-kw-1 block text-kw-body-sm font-semibold">Name</label>
          <KwInputText id="dialog-name" fluid />
          <template #footer>
            <KwButton label="Cancel" severity="secondary" variant="text" @click="basic = false" />
            <KwButton label="Save" @click="basic = false" />
          </template>
        </KwDialog>
      </div>
    </Variant>

    <Variant title="Maximizable">
      <div :class="box">
        <KwButton label="Open report" severity="secondary" @click="maximizable = true" />
        <KwDialog v-model:visible="maximizable" modal maximizable header="Monthly report" class="w-lg">
          <p v-for="n in 12" :key="n" class="m-0 mb-kw-2">Line {{ n }} of the report.</p>
        </KwDialog>
      </div>
    </Variant>

    <Variant title="RTL">
      <div dir="rtl" :class="box">
        <KwButton label="فتح" @click="rtl = true" />
        <KwDialog v-model:visible="rtl" dir="rtl" modal maximizable header="عنوان" class="w-md">
          <p class="m-0">محتوى مربع الحوار.</p>
        </KwDialog>
      </div>
    </Variant>

    <Variant title="Unstyled">
      <button type="button" @click="unstyled = true">Open</button>
      <KwDialog v-model:visible="unstyled" modal header="Dialog">Dialog content</KwDialog>
    </Variant>
  </Story>
</template>
