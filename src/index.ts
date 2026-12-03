// Global configuration
export { KwenzioUI, KwenzioConfigKey, useKwenzioConfig } from "./config";
export type {
  KwenzioConfig,
  KwenzioGlobalPT,
  KwenzioComponentName,
} from "./config";

// Pass Through types, for writing typed presets
export type { PassThrough, PTSection, PTAttrs, PTContext } from "./utils/pt";
