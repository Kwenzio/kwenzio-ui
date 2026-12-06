<script setup lang="ts">
import KwMessage from "./KwMessage.vue";

const box = "flex max-w-lg flex-col gap-kw-3 bg-kw-bg p-kw-4";
const severities = ["success", "info", "warn", "error", "secondary", "contrast"] as const;
</script>

<template>
  <Story title="KwMessage">
    <Variant title="Severities">
      <div :class="box">
        <KwMessage v-for="s in severities" :key="s" :severity="s">Severity: {{ s }}.</KwMessage>
      </div>
    </Variant>

    <Variant title="Variants and sizes">
      <div :class="box">
        <KwMessage severity="info" variant="outlined">Outlined</KwMessage>
        <KwMessage severity="info" variant="simple">Simple</KwMessage>
        <KwMessage severity="success" size="small">Small</KwMessage>
        <KwMessage severity="success" size="large">Large</KwMessage>
      </div>
    </Variant>

    <Variant title="Icon and close">
      <div :class="box">
        <KwMessage severity="warn" closable>
          <template #icon="scope">
            <svg v-bind="scope" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l3 7h7l-5.5 4.5 2 7.5-6.5-4.5-6.5 4.5 2-7.5L2 9h7z" /></svg>
          </template>
          Your trial ends in 3 days.
        </KwMessage>
      </div>
    </Variant>

    <Variant title="RTL">
      <div dir="rtl" :class="box">
        <KwMessage severity="success" closable>تم الحفظ.</KwMessage>
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwMessage severity="error" closable>Save failed.</KwMessage>
    </Variant>
  </Story>
</template>
