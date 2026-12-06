<script setup lang="ts">
import type { AutoCompleteCompleteEvent } from "primevue/autocomplete";
import { ref } from "vue";
import KwAutoComplete from "./KwAutoComplete.vue";

const box = "flex flex-col items-start gap-kw-4 bg-kw-bg p-kw-8 font-kw-body text-kw-fg";
const cities = ["Accra", "Addis Ababa", "Cairo", "Dakar", "Kampala", "Kigali", "Lagos", "Nairobi"];
const suggestions = ref<string[]>([]);
// a real app can ask a server here
const search = (event: AutoCompleteCompleteEvent) => {
  const query = event.query.trim().toLowerCase();
  suggestions.value = query ? cities.filter((c) => c.toLowerCase().includes(query)) : [...cities];
};
const city = ref();
const withDropdown = ref();
const many = ref(["Kigali", "Lagos"]);
</script>

<template>
  <Story title="KwAutoComplete">
    <Variant title="Basic">
      <div :class="box">
        <label for="ac-city" class="text-kw-body-sm font-semibold">City</label>
        <KwAutoComplete v-model="city" input-id="ac-city" :suggestions="suggestions" placeholder="Type a city" class="w-72" @complete="search" />
      </div>
    </Variant>

    <Variant title="Dropdown, clear, multiple">
      <div :class="box">
        <KwAutoComplete v-model="withDropdown" :suggestions="suggestions" dropdown show-clear placeholder="Type or choose" aria-label="City" class="w-72" @complete="search" />
        <KwAutoComplete v-model="many" :suggestions="suggestions" multiple dropdown placeholder="Add cities" aria-label="Cities" class="w-80" @complete="search" />
      </div>
    </Variant>

    <Variant title="States">
      <div :class="box">
        <KwAutoComplete :suggestions="suggestions" size="small" placeholder="Small" aria-label="Small" class="w-72" @complete="search" />
        <KwAutoComplete :suggestions="suggestions" size="large" placeholder="Large" aria-label="Large" class="w-72" @complete="search" />
        <KwAutoComplete :suggestions="suggestions" variant="filled" placeholder="Filled" aria-label="Filled" class="w-72" @complete="search" />
        <KwAutoComplete :suggestions="suggestions" invalid dropdown placeholder="Invalid" aria-label="Invalid" class="w-72" @complete="search" />
        <KwAutoComplete :suggestions="suggestions" disabled dropdown placeholder="Disabled" aria-label="Disabled" class="w-72" @complete="search" />
        <KwAutoComplete :suggestions="suggestions" loading dropdown placeholder="Loading" aria-label="Loading" class="w-72" @complete="search" />
        <KwAutoComplete :model-value="['Lagos']" :suggestions="suggestions" multiple invalid placeholder="Invalid" aria-label="Invalid cities" class="w-72" @complete="search" />
        <KwAutoComplete :suggestions="suggestions" fluid dropdown placeholder="Fluid" aria-label="Fluid" @complete="search" />
      </div>
    </Variant>

    <Variant title="RTL">
      <div dir="rtl" :class="box">
        <KwAutoComplete v-model="withDropdown" :suggestions="suggestions" dropdown show-clear placeholder="اكتب مدينة" aria-label="مدينة" class="w-72" @complete="search" />
        <KwAutoComplete v-model="many" :suggestions="suggestions" multiple dropdown aria-label="مدن" class="w-80" @complete="search" />
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwAutoComplete v-model="withDropdown" :suggestions="suggestions" dropdown placeholder="Type a city" aria-label="City" @complete="search" />
    </Variant>
  </Story>
</template>
