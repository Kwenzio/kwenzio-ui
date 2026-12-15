<script setup lang="ts">
import KwInputText from "../KwInputText/KwInputText.vue";
import KwPassword from "../KwPassword/KwPassword.vue";
import KwFluid from "./KwFluid.vue";

const box = "max-w-md bg-kw-bg p-kw-4 font-kw-body text-kw-fg";
</script>

<template>
  <Story title="KwFluid">
    <Variant title="Basic">
      <!-- each field inside fills the width. `fluid: false` opts one out -->
      <div :class="box">
        <KwFluid class="flex flex-col items-start gap-kw-3">
          <KwInputText aria-label="Name" placeholder="Name" />
          <KwPassword aria-label="Password" placeholder="Password" :feedback="false" toggle-mask />
          <KwInputText aria-label="Code" placeholder="Not fluid" :fluid="false" />
        </KwFluid>
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwFluid>
        <KwInputText aria-label="Name" placeholder="Name" />
      </KwFluid>
    </Variant>
  </Story>
</template>
