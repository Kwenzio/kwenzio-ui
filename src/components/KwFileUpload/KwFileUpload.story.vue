<script setup lang="ts">
import type { FileUploadUploaderEvent } from "primevue/fileupload";
import KwFileUpload from "./KwFileUpload.vue";

const box = "flex flex-col items-start gap-kw-4 bg-kw-bg p-kw-8 font-kw-body text-kw-fg";
// the story sends nothing: a real app sends the files to its server here
const upload = (event: FileUploadUploaderEvent) => console.info("upload", event.files);
</script>

<template>
  <Story title="KwFileUpload">
    <Variant title="Advanced">
      <div :class="box">
        <KwFileUpload name="files" multiple accept="image/*" :max-file-size="1000000" custom-upload :pt="{ root: { class: 'w-full max-w-xl' } }" @uploader="upload">
          <template #empty>Drag and drop images here.</template>
        </KwFileUpload>
      </div>
    </Variant>

    <Variant title="Basic">
      <div :class="box">
        <KwFileUpload mode="basic" name="file" accept="image/*" custom-upload @uploader="upload" />
        <KwFileUpload mode="basic" name="file" choose-label="Browse" auto custom-upload @uploader="upload" />
      </div>
    </Variant>

    <Variant title="Disabled">
      <div :class="box">
        <KwFileUpload name="files" disabled :pt="{ root: { class: 'w-full max-w-xl' } }">
          <template #empty>Uploads are off.</template>
        </KwFileUpload>
      </div>
    </Variant>

    <Variant title="RTL">
      <div dir="rtl" :class="box">
        <KwFileUpload name="files" multiple custom-upload :pt="{ root: { class: 'w-full max-w-xl' } }" @uploader="upload">
          <template #empty>اسحب الملفات وأفلتها هنا.</template>
        </KwFileUpload>
      </div>
    </Variant>

    <Variant title="Unstyled">
      <KwFileUpload name="files" multiple custom-upload @uploader="upload">
        <template #empty>Drag and drop files here.</template>
      </KwFileUpload>
    </Variant>
  </Story>
</template>
