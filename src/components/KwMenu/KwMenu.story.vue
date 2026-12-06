<script setup lang="ts">
import { LogOut, Settings, User } from "@lucide/vue";
import { ref, type Component } from "vue";
import KwButton from "../KwButton/KwButton.vue";
import KwMenu from "./KwMenu.vue";

const box = "flex flex-col items-start gap-kw-4 bg-kw-bg p-kw-8 font-kw-body text-kw-fg";
const icons: Record<string, Component> = { user: User, settings: Settings, logout: LogOut };
const model = [
  {
    label: "Account",
    items: [
      { label: "Profile", icon: "user" },
      { label: "Settings", icon: "settings" },
      { label: "Billing", disabled: true },
    ],
  },
  { separator: true },
  { label: "Session", items: [{ label: "Sign out", icon: "logout" }] },
];
const plain = [{ label: "Rename" }, { label: "Duplicate" }, { separator: true }, { label: "Delete" }];
const menu = ref<InstanceType<typeof KwMenu>>();
</script>

<template>
  <Story title="KwMenu">
    <Variant title="Basic">
      <div :class="box">
        <KwMenu :model="model" aria-label="Account">
          <template #itemicon="{ item }"><component :is="icons[item.icon!]" v-if="item.icon" /></template>
        </KwMenu>
      </div>
    </Variant>

    <Variant title="Popup">
      <div :class="box">
        <KwButton label="Actions" aria-haspopup="true" aria-controls="story-menu" @click="menu?.toggle($event)" />
        <KwMenu id="story-menu" ref="menu" :model="plain" popup />
      </div>
    </Variant>

    <Variant title="RTL">
      <div dir="rtl" :class="box">
        <KwMenu :model="[{ label: 'تعديل' }, { label: 'نسخ' }, { separator: true }, { label: 'حذف' }]" aria-label="الإجراءات" />
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwMenu :model="model" aria-label="Account" />
    </Variant>
  </Story>
</template>
