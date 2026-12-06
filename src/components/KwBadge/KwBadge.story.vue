<script setup lang="ts">
import KwButton from "../KwButton/KwButton.vue";
import KwBadge from "./KwBadge.vue";

const row = "flex flex-wrap items-center gap-kw-3 bg-kw-bg p-kw-4";
const severities = [undefined, "secondary", "success", "info", "warn", "danger", "contrast"] as const;
</script>

<template>
  <Story title="KwBadge">
    <Variant title="Severities">
      <div :class="row">
        <KwBadge v-for="s in severities" :key="s ?? 'primary'" :value="s ?? 'primary'" :severity="s" />
      </div>
    </Variant>

    <Variant title="Sizes and shapes">
      <div :class="row">
        <KwBadge value="2" size="small" />
        <KwBadge value="2" />
        <KwBadge value="2" size="large" />
        <KwBadge value="2" size="xlarge" />
        <KwBadge value="99+" />
        <!-- no value: a dot -->
        <KwBadge severity="danger" />
      </div>
    </Variant>

    <Variant title="In a button">
      <div :class="row">
        <KwButton label="Inbox" badge="3" />
        <KwButton label="Alerts" badge="12" badge-severity="danger" severity="secondary" />
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwBadge value="3" />
      <KwBadge value="New" severity="success" />
    </Variant>
  </Story>
</template>
