<script setup lang="ts">
import KwButton from "../KwButton/KwButton.vue";
import { vKwTooltip } from "./vKwTooltip";

const box = "flex flex-wrap items-center justify-center gap-kw-4 bg-kw-bg p-kw-8 font-kw-body text-kw-fg";
</script>

<template>
  <Story title="vKwTooltip">
    <Variant title="Positions">
      <div :class="box">
        <KwButton v-kw-tooltip.top="'Tooltip on top'" label="Top" severity="secondary" />
        <KwButton v-kw-tooltip.right="'Tooltip on the right'" label="Right" severity="secondary" />
        <KwButton v-kw-tooltip.bottom="'Tooltip at the bottom'" label="Bottom" severity="secondary" />
        <KwButton v-kw-tooltip.left="'Tooltip on the left'" label="Left" severity="secondary" />
      </div>
    </Variant>

    <Variant title="Options">
      <div :class="box">
        <KwButton v-kw-tooltip="{ value: 'Shows after 500 ms', showDelay: 500 }" label="Delay" severity="secondary" />
        <KwButton
          v-kw-tooltip.bottom="{ value: 'A long tooltip text wraps to more lines, so it stays easy to read.', autoHide: false }"
          label="Long text"
          severity="secondary"
        />
        <KwButton v-kw-tooltip.focus="'Shows on focus'" label="On focus" severity="secondary" />
      </div>
    </Variant>

    <Variant title="Styled with pt">
      <div :class="box">
        <KwButton v-kw-tooltip="{ value: 'Primary tooltip', pt: { text: { class: 'bg-kw-primary! text-kw-on-primary!' }, arrow: { class: 'bg-kw-primary!' } } }" label="Primary" />
      </div>
    </Variant>

    <Variant title="Unstyled">
      <button v-kw-tooltip="'Tooltip text'" type="button">Hover me</button>
    </Variant>
  </Story>
</template>
