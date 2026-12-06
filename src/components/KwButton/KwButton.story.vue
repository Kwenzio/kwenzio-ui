<script setup lang="ts">
import KwButton from "./KwButton.vue";

const row = "flex flex-wrap items-center gap-kw-3 bg-kw-bg p-kw-4";
const severities = [undefined, "secondary", "success", "info", "warn", "danger", "help", "contrast"] as const;
</script>

<template>
  <Story title="KwButton">
    <Variant title="Severities">
      <div :class="row">
        <KwButton v-for="s in severities" :key="s ?? 'primary'" :label="s ?? 'primary'" :severity="s" />
      </div>
    </Variant>

    <Variant title="Outlined, text and link">
      <div v-for="look in ['outlined', 'text', 'link'] as const" :key="look" :class="row">
        <KwButton
          v-for="s in severities"
          :key="s ?? 'primary'"
          :label="`${look} ${s ?? 'primary'}`"
          :severity="s"
          :variant="look"
        />
      </div>
    </Variant>

    <Variant title="Sizes and shapes">
      <div :class="row">
        <KwButton label="Small" size="small" />
        <KwButton label="Normal" />
        <KwButton label="Large" size="large" />
        <KwButton label="Rounded" rounded />
        <KwButton label="Raised" raised />
      </div>
      <div :class="row">
        <KwButton label="Fluid" fluid />
      </div>
    </Variant>

    <Variant title="States">
      <div :class="row">
        <KwButton label="Disabled" disabled />
        <KwButton label="Disabled outlined" variant="outlined" disabled />
        <KwButton label="Loading" loading />
      </div>
    </Variant>

    <Variant title="Icons">
      <div :class="row">
        <KwButton label="Add">
          <template #icon="scope">
            <svg v-bind="scope" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </template>
        </KwButton>
        <KwButton label="Next" icon-pos="right">
          <template #icon="scope">
            <svg v-bind="scope" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </template>
        </KwButton>
        <KwButton aria-label="Add" severity="secondary">
          <template #icon="scope">
            <svg v-bind="scope" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </template>
        </KwButton>
      </div>
    </Variant>

    <Variant title="RTL">
      <!-- the icon is at the start: on the right in RTL -->
      <div dir="rtl" :class="row">
        <KwButton label="إضافة">
          <template #icon="scope">
            <svg v-bind="scope" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </template>
        </KwButton>
        <KwButton label="التالي" icon-pos="right" variant="outlined">
          <!-- a direction icon flips in RTL -->
          <template #icon="scope">
            <svg v-bind="scope" class="rtl:-scale-x-100" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </template>
        </KwButton>
      </div>
    </Variant>

    <Variant title="Custom pt">
      <div :class="row">
        <!-- add classes for properties that the preset does not set -->
        <KwButton label="Uppercase" :pt="{ root: { class: 'uppercase tracking-wide' } }" />
        <!-- function form: PrimeVue's props and state -->
        <KwButton
          label="Bold when small"
          size="small"
          :pt="{ label: ({ props }) => ({ class: props.size === 'small' ? 'font-bold' : '' }) }"
        />
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwButton label="Save" />
      <KwButton label="Disabled" disabled />
      <KwButton label="Loading" loading />
    </Variant>
  </Story>
</template>
