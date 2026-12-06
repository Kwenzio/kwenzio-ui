<script setup lang="ts">
// a local placeholder image, so the playground loads nothing from other sites
const banner = "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 640 240%22%3E%3Cdefs%3E%3ClinearGradient id=%22g%22 x1=%220%22 y1=%220%22 x2=%221%22 y2=%221%22%3E%3Cstop offset=%220%22 stop-color=%22%232c2c54%22/%3E%3Cstop offset=%221%22 stop-color=%22%23880c3f%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width=%22640%22 height=%22240%22 fill=%22url%28%23g%29%22/%3E%3C/svg%3E";
import KwButton from "../KwButton/KwButton.vue";
import KwCard from "./KwCard.vue";
</script>

<template>
  <Story title="KwCard">
    <Variant title="Basic">
      <div class="bg-kw-bg p-kw-4">
        <KwCard class="max-w-sm">
          <template #title>Pro plan</template>
          <template #subtitle>Billed monthly</template>
          <template #content>
            <p class="m-0">Unlimited projects, priority support and audit logs.</p>
          </template>
          <template #footer>
            <KwButton label="Upgrade" />
            <KwButton label="Compare" variant="text" severity="secondary" />
          </template>
        </KwCard>
      </div>
    </Variant>

    <Variant title="With header">
      <div class="bg-kw-bg p-kw-4">
        <KwCard class="max-w-sm">
          <template #header>
            <img alt="" :src="banner" class="block w-full" />
          </template>
          <template #title>Team workspace</template>
          <template #content><p class="m-0">Share projects with your team.</p></template>
        </KwCard>
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwCard>
        <template #title>Pro plan</template>
        <template #content>Unlimited projects.</template>
      </KwCard>
    </Variant>
  </Story>
</template>
