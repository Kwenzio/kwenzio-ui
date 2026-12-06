<script setup lang="ts">
import { ref } from "vue";
import KwToggleSwitch from "./KwToggleSwitch.vue";

const box = "flex flex-col gap-kw-3 bg-kw-bg p-kw-4 font-kw-body text-kw-body text-kw-fg";
const row = "flex items-center gap-kw-2";
const on = ref(true);
</script>

<template>
  <Story title="KwToggleSwitch">
    <Variant title="Basic">
      <div :class="box">
        <div :class="row">
          <KwToggleSwitch v-model="on" input-id="ts-notify" />
          <label for="ts-notify">Email notifications</label>
        </div>
        <span class="text-kw-body-sm text-kw-fg-muted">Value: {{ on }}</span>
      </div>
    </Variant>

    <Variant title="States">
      <div :class="box">
        <div :class="row"><KwToggleSwitch input-id="ts-s1" /><label for="ts-s1">Off</label></div>
        <div :class="row"><KwToggleSwitch input-id="ts-s2" :model-value="true" /><label for="ts-s2">On</label></div>
        <div :class="row"><KwToggleSwitch input-id="ts-s3" invalid /><label for="ts-s3">Invalid</label></div>
        <div :class="row"><KwToggleSwitch input-id="ts-s4" disabled /><label for="ts-s4">Disabled</label></div>
        <div :class="row"><KwToggleSwitch input-id="ts-s5" disabled :model-value="true" /><label for="ts-s5">Disabled, on</label></div>
      </div>
    </Variant>

    <Variant title="RTL">
      <div dir="rtl" :class="box">
        <div :class="row"><KwToggleSwitch input-id="ts-rtl1" /><label for="ts-rtl1">إيقاف</label></div>
        <div :class="row"><KwToggleSwitch input-id="ts-rtl2" :model-value="true" /><label for="ts-rtl2">تشغيل</label></div>
      </div>
    </Variant>

    <Variant title="Unstyled">
      <div>
        <KwToggleSwitch v-model="on" input-id="ts-plain" />
        <label for="ts-plain">Email notifications</label>
      </div>
    </Variant>
  </Story>
</template>
