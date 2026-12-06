<script setup lang="ts">
// a local placeholder photo, so the playground loads nothing from other sites
const photo = "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 96 96%22%3E%3Cdefs%3E%3ClinearGradient id=%22g%22 x1=%220%22 y1=%220%22 x2=%221%22 y2=%221%22%3E%3Cstop offset=%220%22 stop-color=%22%23f6ad86%22/%3E%3Cstop offset=%221%22 stop-color=%22%23b4baf4%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width=%2296%22 height=%2296%22 fill=%22url%28%23g%29%22/%3E%3Ccircle cx=%2248%22 cy=%2238%22 r=%2216%22 fill=%22%232c2c54%22/%3E%3Cpath d=%22M16 96a32 28 0 0 1 64 0z%22 fill=%22%232c2c54%22/%3E%3C/svg%3E";
import KwAvatar from "./KwAvatar.vue";

const row = "flex flex-wrap items-center gap-kw-3 bg-kw-bg p-kw-4";
</script>

<template>
  <Story title="KwAvatar">
    <Variant title="Label, image and icon">
      <div :class="row">
        <KwAvatar label="JD" aria-label="Jane Doe" />
        <KwAvatar :image="photo" aria-label="Jane Doe" />
        <KwAvatar aria-label="Favorite">
          <template #icon="scope">
            <svg v-bind="scope" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2l3 7h7l-5.5 4.5 2 7.5-6.5-4.5-6.5 4.5 2-7.5L2 9h7z" /></svg>
          </template>
        </KwAvatar>
      </div>
    </Variant>

    <Variant title="Sizes and shapes">
      <div :class="row">
        <KwAvatar label="JD" />
        <KwAvatar label="JD" size="large" />
        <KwAvatar label="JD" size="xlarge" />
        <KwAvatar label="JD" shape="circle" />
        <KwAvatar label="JD" size="large" shape="circle" />
        <KwAvatar label="JD" size="xlarge" shape="circle" />
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwAvatar label="JD" />
    </Variant>
  </Story>
</template>
