<script setup lang="ts">
import { useTemplateRef } from "vue";
import KwButton from "../KwButton/KwButton.vue";
import KwPopover from "./KwPopover.vue";

const box = "flex flex-wrap items-center gap-kw-4 bg-kw-bg p-kw-8 font-kw-body text-kw-fg";
const share = useTemplateRef<InstanceType<typeof KwPopover>>("share");
const styled = useTemplateRef<InstanceType<typeof KwPopover>>("styled");
const unstyled = useTemplateRef<InstanceType<typeof KwPopover>>("unstyled");
</script>

<template>
  <Story title="KwPopover">
    <Variant title="Basic">
      <div :class="box">
        <KwButton label="Share" severity="secondary" @click="share?.toggle($event)" />
        <KwPopover ref="share" aria-label="Share">
          <p class="m-0 mb-kw-2 font-semibold">Share this project</p>
          <p class="m-0 text-kw-body-sm text-kw-fg-muted">People with the link can view it.</p>
        </KwPopover>
      </div>
    </Variant>

    <Variant title="Styled with pt">
      <div :class="box">
        <KwButton label="Details" @click="styled?.toggle($event)" />
        <KwPopover ref="styled" aria-label="Details" :pt="{ root: { class: 'border-kw-primary!' }, content: { class: 'p-kw-2!' } }">
          A popover with a primary border.
        </KwPopover>
      </div>
    </Variant>

    <Variant title="Unstyled">
      <button type="button" @click="unstyled?.toggle($event)">Open</button>
      <KwPopover ref="unstyled" aria-label="Popover">Popover content</KwPopover>
    </Variant>
  </Story>
</template>
