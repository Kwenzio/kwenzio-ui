<script setup lang="ts">
import { ref } from "vue";
import KwButton from "../KwButton/KwButton.vue";
import KwDrawer from "./KwDrawer.vue";

const box = "flex flex-wrap items-center gap-kw-4 bg-kw-bg p-kw-8 font-kw-body text-kw-fg";
const positions = ["left", "right", "top", "bottom", "full"] as const;
const open = ref<string | null>(null);
const rtl = ref(false);
const unstyled = ref(false);
</script>

<template>
  <Story title="KwDrawer">
    <Variant title="Positions">
      <div :class="box">
        <KwButton v-for="p in positions" :key="p" :label="p" severity="secondary" @click="open = p" />
        <KwDrawer
          v-for="p in positions"
          :key="p"
          :visible="open === p"
          :position="p"
          header="Filters"
          @update:visible="open = null"
        >
          <p class="m-0 text-kw-fg-muted">Drawer at the {{ p }} position.</p>
          <template #footer>
            <KwButton label="Apply" fluid @click="open = null" />
          </template>
        </KwDrawer>
      </div>
    </Variant>

    <Variant title="RTL">
      <div dir="rtl" :class="box">
        <KwButton label="فتح" @click="rtl = true" />
        <KwDrawer v-model:visible="rtl" dir="rtl" header="عنوان">محتوى</KwDrawer>
      </div>
    </Variant>

    <Variant title="Unstyled">
      <button type="button" @click="unstyled = true">Open</button>
      <KwDrawer v-model:visible="unstyled" header="Drawer">Drawer content</KwDrawer>
    </Variant>
  </Story>
</template>
