<script setup lang="ts">
import { ref } from "vue";
import KwMultiSelect from "./KwMultiSelect.vue";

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
const picked = ref();
const chips = ref([cities[0], cities[1]]);
const grouped = ref();
const states = ref(["Lagos"]);
</script>

<template>
  <Story title="KwMultiSelect">
    <Variant title="Basic">
      <div :class="box">
        <label for="ms-city" class="text-kw-body-sm font-semibold">Cities</label>
        <KwMultiSelect v-model="picked" input-id="ms-city" :options="cities" option-label="name" option-disabled="disabled" placeholder="Select cities" class="w-72" />
      </div>
    </Variant>

    <Variant title="Chips, filter, clear">
      <div :class="box">
        <KwMultiSelect v-model="chips" :options="cities" option-label="name" display="chip" filter show-clear placeholder="Select cities" aria-label="Cities" class="w-80" />
        <KwMultiSelect v-model="grouped" :options="groups" option-label="name" option-group-label="label" option-group-children="items" placeholder="Grouped" aria-label="Grouped cities" class="w-72" />
      </div>
    </Variant>

    <Variant title="States">
      <div :class="box">
        <KwMultiSelect v-model="states" :options="['Lagos', 'Accra']" size="small" aria-label="Small" class="w-72" />
        <KwMultiSelect v-model="states" :options="['Lagos', 'Accra']" size="large" aria-label="Large" class="w-72" />
        <KwMultiSelect :options="['Lagos']" variant="filled" placeholder="Filled" aria-label="Filled" class="w-72" />
        <KwMultiSelect :options="['Lagos']" invalid placeholder="Invalid" aria-label="Invalid" class="w-72" />
        <KwMultiSelect :options="['Lagos']" disabled placeholder="Disabled" aria-label="Disabled" class="w-72" />
        <KwMultiSelect :options="['Lagos']" loading placeholder="Loading" aria-label="Loading" class="w-72" />
        <KwMultiSelect :options="['Lagos']" fluid placeholder="Fluid" aria-label="Fluid" />
      </div>
    </Variant>

    <Variant title="RTL">
      <div dir="rtl" :class="box">
        <KwMultiSelect v-model="chips" :options="cities" option-label="name" display="chip" show-clear placeholder="اختر مدنًا" aria-label="مدن" class="w-80" />
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwMultiSelect v-model="picked" :options="cities" option-label="name" filter placeholder="Select cities" aria-label="Cities" />
    </Variant>
  </Story>
</template>
