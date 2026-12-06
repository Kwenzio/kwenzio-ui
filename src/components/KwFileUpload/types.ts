import type { VNode } from "vue";
import type { FileUploadProps, FileUploadSlots, FileUploadState } from "primevue/fileupload";
import type { PassThrough, PTAttrs, PTContext } from "../../utils/pt";

/**
 * All PrimeVue FileUpload props, except its styling props: `pt` is the Kwenzio
 * `pt`, and the wrapper is always unstyled (`dt` works only in styled mode).
 */
export interface KwFileUploadProps
  extends /* @vue-ignore */ Omit<FileUploadProps, "pt" | "ptOptions" | "unstyled" | "dt"> {
  /** local Pass Through options. They add to the global options */
  pt?: KwFileUploadPassThrough;
}

/** elements `pt` can style. The names are PrimeVue's */
export const fileUploadSections = [
  "root",
  "input",
  "header",
  "content",
  "file",
  "fileThumbnail",
  "fileInfo",
  "fileName",
  "fileSize",
  "fileActions",
  "empty",
  "basicContent",
] as const;

export type KwFileUploadSection = (typeof fileUploadSections)[number];

/** context for function-form `pt`: PrimeVue's resolved props and its state */
export type KwFileUploadContext = PTContext<FileUploadProps, FileUploadState>;

export type KwFileUploadPassThrough = PassThrough<KwFileUploadSection, KwFileUploadContext>;

/** the FileUpload slots. KwFileUpload gives Lucide icons by default */
export interface KwFileUploadSlots
  extends Omit<FileUploadSlots, "chooseicon" | "uploadicon" | "cancelicon" | "fileremoveicon"> {
  /** custom icon of the choose button. Bind the scope to get the styles */
  chooseicon(scope: PTAttrs): VNode[];
  /** custom icon of the upload button. Bind the scope to get the styles */
  uploadicon(scope: PTAttrs): VNode[];
  /** custom icon of the cancel button. Bind the scope to get the styles */
  cancelicon(scope: PTAttrs): VNode[];
  /** custom icon of the remove button of a file. Bind the scope to get the styles */
  fileremoveicon(scope: { file: File; index: number } & PTAttrs): VNode[];
}

// register the component in the global PT configuration
declare module "../../config" {
  interface KwenzioGlobalPT {
    fileUpload?: KwFileUploadPassThrough;
  }
}
