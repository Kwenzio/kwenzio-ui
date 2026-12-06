<script setup lang="ts">
import { ref } from "vue";
import KwListbox from "./KwListbox.vue";

const box = "flex flex-col items-start gap-kw-4 bg-kw-bg p-kw-8 font-kw-body text-kw-fg";
const cities = [
  { name: "Nairobi", code: "NBO" },
  { name: "Lagos", code: "LOS" },
  { name: "Accra", code: "ACC" },
  { name: "Kigali", code: "KGL" },
  { name: "Cairo", code: "CAI", disabled: true },
];
const one = ref();
const many = ref();
const checked = ref("Lagos");
</script>

<template>
  <Story title="KwListbox">
    <Variant title="Basic">
      <div :class="box">
        <span id="lb-city" class="text-kw-body-sm font-semibold">City</span>
        <KwListbox v-model="one" :options="cities" option-label="name" option-disabled="disabled" aria-labelledby="lb-city" class="w-64" />
      </div>
    </Variant>

    <Variant title="Multiple, filter, checkmark">
      <div :class="box">
        <KwListbox v-model="many" :options="cities" option-label="name" multiple filter aria-label="Cities" class="w-64" />
        <KwListbox v-model="checked" :options="['Nairobi', 'Lagos', 'Accra']" checkmark aria-label="City" class="w-64" />
      </div>
    </Variant>

    <Variant title="States">
      <div :class="box">
        <KwListbox :options="['Nairobi', 'Lagos']" invalid aria-label="Invalid" class="w-64" />
        <KwListbox :options="['Nairobi', 'Lagos']" disabled aria-label="Disabled" class="w-64" />
        <KwListbox :options="[]" aria-label="Empty" class="w-64" />
      </div>
    </Variant>

    <Variant title="RTL">
      <div dir="rtl" :class="box">
        <KwListbox v-model="checked" :options="['Nairobi', 'Lagos', 'Accra']" checkmark filter aria-label="مدينة" class="w-64" />
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwListbox v-model="one" :options="cities" option-label="name" filter aria-label="City" />
    </Variant>
  </Story>
</template>
