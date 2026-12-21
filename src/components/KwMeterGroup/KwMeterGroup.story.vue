<script setup lang="ts">
import type { MeterItem } from "primevue/metergroup";
import KwMeterGroup from "./KwMeterGroup.vue";

const box = "flex max-w-lg flex-col gap-kw-6 bg-kw-bg p-kw-4";

const storage: MeterItem[] = [
  { label: "Apps", value: 16 },
  { label: "Messages", value: 8 },
  { label: "Media", value: 24 },
  { label: "System", value: 10 },
  { label: "Other", value: 6 },
];
// 7 items: the 6th and 7th start the colors again
const plans: MeterItem[] = [
  { label: "Free", value: 30 },
  { label: "Starter", value: 20 },
  { label: "Team", value: 15 },
  { label: "Business", value: 12 },
  { label: "Enterprise", value: 8 },
  { label: "Trial", value: 10 },
  { label: "Partner", value: 5 },
];
const quota: MeterItem[] = [
  { label: "Used", value: 72 },
  { label: "Reserved", value: 40 },
];
</script>

<template>
  <Story title="KwMeterGroup">
    <Variant title="Basic">
      <div :class="box">
        <KwMeterGroup :value="storage" aria-label="Storage" />
      </div>
    </Variant>

    <Variant title="Many items">
      <div :class="box">
        <KwMeterGroup :value="plans" aria-label="Customers by plan" />
      </div>
    </Variant>

    <Variant title="Min and max">
      <!-- 112 GB of 200 GB: the screen reader says 56% -->
      <div :class="box">
        <KwMeterGroup :value="quota" :max="200" aria-label="Disk, of 200 GB" />
      </div>
    </Variant>

    <Variant title="Labels">
      <div :class="box">
        <KwMeterGroup :value="storage" label-position="start" aria-label="Storage" />
        <KwMeterGroup :value="storage" label-orientation="vertical" aria-label="Storage" />
      </div>
    </Variant>

    <Variant title="Vertical">
      <div :class="box">
        <KwMeterGroup :value="storage" orientation="vertical" label-orientation="vertical" aria-label="Storage" />
      </div>
    </Variant>

    <Variant title="Custom colors">
      <!-- an item's own color wins over the chart colors -->
      <div :class="box">
        <KwMeterGroup
          :value="[
            { label: 'Paid', value: 60, color: 'var(--color-kw-success)' },
            { label: 'Overdue', value: 15, color: 'var(--color-kw-error)' },
          ]"
          aria-label="Invoices"
        />
      </div>
    </Variant>

    <Variant title="Pass Through">
      <div :class="box">
        <KwMeterGroup
          :value="storage"
          aria-label="Storage"
          :pt="{ meters: { class: 'h-kw-4!' }, labelText: { class: 'text-kw-fg-muted!' } }"
        />
      </div>
    </Variant>

    <Variant title="RTL">
      <div dir="rtl" :class="box">
        <KwMeterGroup
          :value="[
            { label: 'تطبيقات', value: 16 },
            { label: 'رسائل', value: 8 },
            { label: 'وسائط', value: 24 },
          ]"
          aria-label="التخزين"
        />
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwMeterGroup :value="storage" aria-label="Storage" />
    </Variant>
  </Story>
</template>
