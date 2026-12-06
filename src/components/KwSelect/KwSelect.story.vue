<script setup lang="ts">
import { ref } from "vue";
import KwSelect from "./KwSelect.vue";

const box = "flex flex-col items-start gap-kw-4 bg-kw-bg p-kw-8 font-kw-body text-kw-fg";
const cities = [
  { name: "Nairobi", code: "NBO" },
  { name: "Lagos", code: "LOS" },
  { name: "Accra", code: "ACC" },
  { name: "Kigali", code: "KGL" },
  { name: "Cairo", code: "CAI", disabled: true },
];
const groups = [
  { label: "East Africa", items: [{ name: "Nairobi" }, { name: "Kigali" }] },
  { label: "West Africa", items: [{ name: "Lagos" }, { name: "Accra" }] },
];
const city = ref();
const filtered = ref();
const grouped = ref();
const states = ref("Lagos");
</script>

<template>
  <Story title="KwSelect">
    <Variant title="Basic">
      <div :class="box">
        <label for="s-city" class="text-kw-body-sm font-semibold">City</label>
        <KwSelect v-model="city" input-id="s-city" :options="cities" option-label="name" option-disabled="disabled" placeholder="Select a city" class="w-64" />
      </div>
    </Variant>

    <Variant title="Filter, clear, checkmark">
      <div :class="box">
        <KwSelect v-model="filtered" :options="cities" option-label="name" filter show-clear checkmark placeholder="Select a city" aria-label="City" class="w-64" />
        <KwSelect v-model="grouped" :options="groups" option-label="name" option-group-label="label" option-group-children="items" placeholder="Grouped" aria-label="Grouped city" class="w-64" />
      </div>
    </Variant>

    <Variant title="States">
      <div :class="box">
        <KwSelect v-model="states" :options="['Lagos', 'Accra']" size="small" aria-label="Small" class="w-64" />
        <KwSelect v-model="states" :options="['Lagos', 'Accra']" size="large" aria-label="Large" class="w-64" />
        <KwSelect :options="['Lagos']" variant="filled" placeholder="Filled" aria-label="Filled" class="w-64" />
        <KwSelect :options="['Lagos']" invalid placeholder="Invalid" aria-label="Invalid" class="w-64" />
        <KwSelect :options="['Lagos']" disabled placeholder="Disabled" aria-label="Disabled" class="w-64" />
        <KwSelect :options="['Lagos']" loading placeholder="Loading" aria-label="Loading" class="w-64" />
        <KwSelect :options="['Lagos']" fluid placeholder="Fluid" aria-label="Fluid" />
      </div>
    </Variant>

    <Variant title="RTL">
      <div dir="rtl" :class="box">
        <KwSelect v-model="filtered" :options="cities" option-label="name" show-clear placeholder="اختر مدينة" aria-label="مدينة" class="w-64" />
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwSelect v-model="city" :options="cities" option-label="name" filter placeholder="Select a city" aria-label="City" />
    </Variant>
  </Story>
</template>
