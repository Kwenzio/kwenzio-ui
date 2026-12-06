<script setup lang="ts">
import KwSkeleton from "./KwSkeleton.vue";
</script>

<template>
  <Story title="KwSkeleton">
    <Variant title="Card placeholder">
      <div class="flex max-w-sm flex-col gap-kw-3 bg-kw-bg p-kw-4">
        <div class="flex items-center gap-kw-3">
          <KwSkeleton shape="circle" size="3rem" />
          <div class="flex flex-1 flex-col gap-kw-2">
            <KwSkeleton width="60%" />
            <KwSkeleton width="40%" />
          </div>
        </div>
        <KwSkeleton height="8rem" />
      </div>
    </Variant>

    <Variant title="No animation">
      <div class="bg-kw-bg p-kw-4">
        <KwSkeleton animation="none" width="12rem" />
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwSkeleton width="12rem" />
    </Variant>
  </Story>
</template>
