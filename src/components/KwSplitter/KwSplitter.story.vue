<script setup lang="ts">
import { ref } from "vue";
import KwSplitter from "./KwSplitter.vue";
import KwSplitterPanel from "./KwSplitterPanel.vue";

const box = "flex max-w-2xl flex-col gap-kw-4 bg-kw-bg p-kw-4";
const content = "flex h-full items-center justify-center p-kw-4";
const sizes = ref<number[]>([]);
</script>

<template>
  <Story title="KwSplitter">
    <Variant title="Basic">
      <!-- Tab to the handle, then use the arrow keys, Home and End -->
      <div :class="box">
        <KwSplitter class="h-48" @resizeend="sizes = $event.sizes">
          <KwSplitterPanel :class="content">Conversations</KwSplitterPanel>
          <KwSplitterPanel :class="content">Messages</KwSplitterPanel>
        </KwSplitter>
        <span class="font-kw-body text-kw-body-sm text-kw-fg-muted">
          Sizes: {{ sizes.map((size) => Math.round(size)).join(" / ") || "not resized yet" }}
        </span>
      </div>
    </Variant>

    <Variant title="Sizes and minSize">
      <div :class="box">
        <KwSplitter class="h-48">
          <KwSplitterPanel :size="20" :min-size="10" :class="content">20%, min 10%</KwSplitterPanel>
          <KwSplitterPanel :size="50" :min-size="30" :class="content">50%, min 30%</KwSplitterPanel>
          <KwSplitterPanel :size="30" :min-size="10" :class="content">30%, min 10%</KwSplitterPanel>
        </KwSplitter>
      </div>
    </Variant>

    <Variant title="Vertical">
      <div :class="box">
        <KwSplitter layout="vertical" class="h-80">
          <KwSplitterPanel :class="content">Editor</KwSplitterPanel>
          <KwSplitterPanel :class="content">Console</KwSplitterPanel>
        </KwSplitter>
      </div>
    </Variant>

    <Variant title="Nested">
      <div :class="box">
        <KwSplitter class="h-80">
          <KwSplitterPanel :size="30" :class="content">Files</KwSplitterPanel>
          <KwSplitterPanel :size="70">
            <KwSplitter layout="vertical">
              <KwSplitterPanel :class="content">Editor</KwSplitterPanel>
              <KwSplitterPanel :class="content">Console</KwSplitterPanel>
            </KwSplitter>
          </KwSplitterPanel>
        </KwSplitter>
      </div>
    </Variant>

    <Variant title="Pass Through">
      <div :class="box">
        <KwSplitter
          class="h-48"
          :gutter-size="8"
          :pt="{ root: { class: 'bg-kw-bg!' }, gutterHandle: { 'aria-label': 'Resize the chat' } }"
        >
          <KwSplitterPanel :class="content">Page</KwSplitterPanel>
          <KwSplitterPanel :class="content">Assistant</KwSplitterPanel>
        </KwSplitter>
      </div>
    </Variant>

    <Variant title="RTL">
      <div dir="rtl" :class="box">
        <KwSplitter class="h-48">
          <KwSplitterPanel :size="30" :class="content">المحادثات</KwSplitterPanel>
          <KwSplitterPanel :size="70" :class="content">الرسائل</KwSplitterPanel>
        </KwSplitter>
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwSplitter style="display: flex; height: 8rem">
        <KwSplitterPanel>Conversations</KwSplitterPanel>
        <KwSplitterPanel>Messages</KwSplitterPanel>
      </KwSplitter>
    </Variant>
  </Story>
</template>
