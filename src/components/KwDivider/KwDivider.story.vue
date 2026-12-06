<script setup lang="ts">
import KwDivider from "./KwDivider.vue";

const box = "bg-kw-bg p-kw-4 font-kw-body text-kw-fg";
</script>

<template>
  <Story title="KwDivider">
    <Variant title="Horizontal">
      <div :class="box">
        <p>Above</p>
        <KwDivider />
        <p>Below</p>
        <KwDivider>or</KwDivider>
        <KwDivider align="left">Start</KwDivider>
        <KwDivider align="right" type="dashed">End</KwDivider>
        <KwDivider type="dotted" />
      </div>
    </Variant>

    <Variant title="Vertical">
      <div :class="[box, 'flex h-40']">
        <span>One</span>
        <KwDivider layout="vertical" />
        <span>Two</span>
        <KwDivider layout="vertical">or</KwDivider>
        <span>Three</span>
      </div>
    </Variant>

    <Variant title="RTL">
      <div dir="rtl" :class="box">
        <KwDivider align="left">البداية</KwDivider>
      </div>
    </Variant>

    <Variant title="Unstyled">
      <p>Above</p>
      <KwDivider>or</KwDivider>
      <p>Below</p>
    </Variant>
  </Story>
</template>
