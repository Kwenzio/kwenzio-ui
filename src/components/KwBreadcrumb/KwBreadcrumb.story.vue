<script setup lang="ts">
import { House } from "@lucide/vue";
import KwBreadcrumb from "./KwBreadcrumb.vue";

const box = "flex flex-col items-start gap-kw-4 bg-kw-bg p-kw-8 font-kw-body text-kw-fg";
const home = { label: "Home", url: "#" };
const model = [{ label: "Projects", url: "#" }, { label: "Kwenzio", url: "#" }, { label: "Settings" }];
const iconHome = { label: "Home", icon: "house", url: "#" };
</script>

<template>
  <Story title="KwBreadcrumb">
    <Variant title="Basic">
      <div :class="box">
        <KwBreadcrumb :home="home" :model="model" />
        <KwBreadcrumb :model="model" />
      </div>
    </Variant>

    <Variant title="Icons and separator">
      <div :class="box">
        <!-- the home icon is content: it comes from the itemicon slot -->
        <KwBreadcrumb :home="iconHome" :model="model">
          <template #itemicon="{ item }"><House v-if="item.icon === 'house'" aria-hidden="true" /></template>
        </KwBreadcrumb>
        <KwBreadcrumb :home="home" :model="model">
          <template #separator><span aria-hidden="true">/</span></template>
        </KwBreadcrumb>
      </div>
    </Variant>

    <Variant title="RTL">
      <div dir="rtl" :class="box">
        <KwBreadcrumb :home="{ label: 'الرئيسية', url: '#' }" :model="[{ label: 'المشاريع', url: '#' }, { label: 'الإعدادات' }]" />
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwBreadcrumb :home="home" :model="model" />
    </Variant>
  </Story>
</template>
