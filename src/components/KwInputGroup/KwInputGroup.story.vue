<script setup lang="ts">
import { AtSign, Search } from "@lucide/vue";
import KwButton from "../KwButton/KwButton.vue";
import KwInputNumber from "../KwInputNumber/KwInputNumber.vue";
import KwInputText from "../KwInputText/KwInputText.vue";
import KwInputGroup from "./KwInputGroup.vue";
import KwInputGroupAddon from "./KwInputGroupAddon.vue";

const box = "flex max-w-md flex-col gap-kw-3 bg-kw-bg p-kw-4 font-kw-body text-kw-fg";
</script>

<template>
  <Story title="KwInputGroup">
    <Variant title="Basic">
      <div :class="box">
        <KwInputGroup>
          <KwInputGroupAddon><AtSign aria-hidden="true" /></KwInputGroupAddon>
          <KwInputText aria-label="Username" placeholder="Username" />
        </KwInputGroup>
        <KwInputGroup>
          <KwInputGroupAddon>https://</KwInputGroupAddon>
          <KwInputText aria-label="Website" placeholder="example" />
          <KwInputGroupAddon>.com</KwInputGroupAddon>
        </KwInputGroup>
        <KwInputGroup>
          <KwInputGroupAddon>$</KwInputGroupAddon>
          <KwInputNumber aria-label="Price" placeholder="Price" />
          <KwInputGroupAddon>.00</KwInputGroupAddon>
        </KwInputGroup>
      </div>
    </Variant>

    <Variant title="Button">
      <div :class="box">
        <KwInputGroup>
          <KwInputText aria-label="Search" placeholder="Search" />
          <KwButton aria-label="Search">
            <template #icon><Search class="size-4" aria-hidden="true" /></template>
          </KwButton>
        </KwInputGroup>
      </div>
    </Variant>

    <Variant title="Pass Through">
      <div :class="box">
        <KwInputGroup>
          <KwInputGroupAddon :pt="{ root: { class: 'bg-kw-primary! text-kw-on-primary! border-kw-primary!' } }">@</KwInputGroupAddon>
          <KwInputText aria-label="Username" placeholder="Username" />
        </KwInputGroup>
      </div>
    </Variant>

    <Variant title="RTL">
      <div dir="rtl" :class="box">
        <KwInputGroup>
          <KwInputGroupAddon>https://</KwInputGroupAddon>
          <KwInputText aria-label="الموقع" />
          <KwInputGroupAddon>.com</KwInputGroupAddon>
        </KwInputGroup>
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwInputGroup>
        <KwInputGroupAddon>@</KwInputGroupAddon>
        <KwInputText aria-label="Username" />
      </KwInputGroup>
    </Variant>
  </Story>
</template>
