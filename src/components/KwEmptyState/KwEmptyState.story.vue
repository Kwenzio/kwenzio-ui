<script setup lang="ts">
import KwEmptyState from "./KwEmptyState.vue";

// story-only demo button: slot content, so it may have its own classes
const button =
  "cursor-pointer rounded-kw-md bg-kw-primary px-kw-4 py-kw-2 font-kw-body text-kw-body-sm text-kw-on-primary hover:bg-kw-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-kw-focus";
</script>

<template>
  <Story title="KwEmptyState">
    <Variant title="Default">
      <div class="bg-kw-bg p-kw-4">
        <KwEmptyState
          title="No invoices yet"
          description="Invoices that you create show here."
        >
          <template #icon>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M5 4h14l2 9v7H3v-7z" />
              <path d="M3 13h5l2 3h4l2-3h5" />
            </svg>
          </template>
          <template #actions>
            <button type="button" :class="button">Create invoice</button>
          </template>
        </KwEmptyState>
      </div>
    </Variant>

    <Variant title="With link in description">
      <div class="bg-kw-bg p-kw-4">
        <KwEmptyState title="No results" :heading-level="3">
          <template #icon>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
              <circle cx="11" cy="11" r="7" />
              <path d="m16 16 5 5" />
            </svg>
          </template>
          <template #description>
            Try another search, or
            <a href="#" class="text-kw-link underline">clear the filters</a>.
          </template>
        </KwEmptyState>
      </div>
    </Variant>

    <Variant title="Custom pt">
      <div class="bg-kw-bg p-kw-4">
        <KwEmptyState
          title="Nothing to review"
          description="New requests show here."
          :pt="{
            root: { class: 'rounded-kw-lg border border-dashed border-kw-border' },
            // add classes that the preset does not set: a second color class would conflict
            title: { class: 'uppercase tracking-wide' },
          }"
        />
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwEmptyState
        title="No invoices yet"
        description="Invoices that you create show here."
      >
        <template #icon>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M5 4h14l2 9v7H3v-7z" />
            <path d="M3 13h5l2 3h4l2-3h5" />
          </svg>
        </template>
        <template #actions>
          <button type="button">Create invoice</button>
        </template>
      </KwEmptyState>
    </Variant>
  </Story>
</template>
