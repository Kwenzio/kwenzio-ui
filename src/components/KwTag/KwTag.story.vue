<script setup lang="ts">
import KwTag from "./KwTag.vue";

const row = "flex flex-wrap items-center gap-kw-3 bg-kw-bg p-kw-4";
const severities = [undefined, "secondary", "success", "info", "warn", "danger", "contrast"] as const;
</script>

<template>
  <Story title="KwTag">
    <Variant title="Severities">
      <div :class="row">
        <KwTag v-for="s in severities" :key="s ?? 'primary'" :value="s ?? 'primary'" :severity="s" />
      </div>
    </Variant>

    <Variant title="Rounded and icon">
      <div :class="row">
        <KwTag value="Rounded" rounded />
        <KwTag value="Featured" severity="warn">
          <template #icon="scope">
            <svg v-bind="scope" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l3 7h7l-5.5 4.5 2 7.5-6.5-4.5-6.5 4.5 2-7.5L2 9h7z" /></svg>
          </template>
        </KwTag>
      </div>
    </Variant>

    <Variant title="RTL">
      <div dir="rtl" :class="row">
        <KwTag value="جديد" severity="success">
          <template #icon="scope">
            <svg v-bind="scope" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l3 7h7l-5.5 4.5 2 7.5-6.5-4.5-6.5 4.5 2-7.5L2 9h7z" /></svg>
          </template>
        </KwTag>
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwTag value="New" />
    </Variant>
  </Story>
</template>
