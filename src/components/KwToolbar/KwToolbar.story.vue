<script setup lang="ts">
import { Download, Plus, Search } from "@lucide/vue";
import KwButton from "../KwButton/KwButton.vue";
import KwIconField from "../KwIconField/KwIconField.vue";
import KwInputIcon from "../KwInputIcon/KwInputIcon.vue";
import KwInputText from "../KwInputText/KwInputText.vue";
import KwToolbar from "./KwToolbar.vue";

const box = "bg-kw-bg p-kw-4";
</script>

<template>
  <Story title="KwToolbar">
    <Variant title="Basic">
      <div :class="box">
        <KwToolbar aria-label="Files">
          <template #start>
            <KwButton label="New">
              <template #icon="scope"><Plus v-bind="scope" aria-hidden="true" /></template>
            </KwButton>
            <KwButton label="Upload" severity="secondary" outlined />
          </template>
          <template #center>
            <KwIconField>
              <KwInputIcon><Search aria-hidden="true" /></KwInputIcon>
              <KwInputText aria-label="Search files" placeholder="Search" />
            </KwIconField>
          </template>
          <template #end>
            <KwButton aria-label="Export" severity="secondary" text>
              <template #icon="scope"><Download v-bind="scope" aria-hidden="true" /></template>
            </KwButton>
          </template>
        </KwToolbar>
      </div>
    </Variant>

    <Variant title="Pass Through">
      <div :class="box">
        <KwToolbar aria-label="Selection" :pt="{ root: { class: 'bg-kw-bg! shadow-kw-sm' }, center: { class: 'font-semibold' } }">
          <template #start><KwButton label="Archive" severity="secondary" outlined /></template>
          <template #center>3 selected</template>
          <template #end><KwButton label="Delete" severity="danger" /></template>
        </KwToolbar>
      </div>
    </Variant>

    <Variant title="RTL">
      <div dir="rtl" :class="box">
        <KwToolbar aria-label="الملفات">
          <template #start><KwButton label="جديد" /></template>
          <template #end><KwButton label="تصدير" severity="secondary" outlined /></template>
        </KwToolbar>
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwToolbar aria-label="Files">
        <template #start><button type="button">New</button></template>
        <template #end><button type="button">Export</button></template>
      </KwToolbar>
    </Variant>
  </Story>
</template>
