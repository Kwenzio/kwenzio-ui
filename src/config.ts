import { inject, type InjectionKey, type Plugin } from "vue";

// global pass through options, keyed by component name
// an interface so it can be extended from other modules via declaration merging
export interface KwenzioGlobalPT {}

// all components registered in {@link KwenzioGlobalPT}.
export type KwenzioComponentName = keyof KwenzioGlobalPT & string;

export interface KwenzioConfig {
  // pass through options for all instances of a component
  pt?: KwenzioGlobalPT;
}

export const KwenzioConfigKey: InjectionKey<KwenzioConfig> = Symbol("kwenzio-config");

// shared, frozen fallback for components that don't have a global configuration provided
const defaultConfig: KwenzioConfig = Object.freeze({});


 // install global configuration.
export const KwenzioUI: Plugin<[KwenzioConfig?]> = {
  install(app, config = {}) {
    app.provide(KwenzioConfigKey, config);
  },
};

// read global configuration.
// return an empty default if plugin isn't installed
export function useKwenzioConfig(): KwenzioConfig {
  return inject(KwenzioConfigKey, defaultConfig);
}
