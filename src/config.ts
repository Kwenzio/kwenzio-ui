import { inject, type InjectionKey, type Plugin } from "vue";

/**
 * Global Pass Through options, keyed by component name (camelCase).
 *
 * An interface, not a type, so it can be extended from other modules via
 * declaration merging: each component (and later each subpath entry such as
 * `kwenzio-ui/editor`) adds its own key without this file knowing about it.
 */
export interface KwenzioGlobalPT {}

/** Names of all components registered in {@link KwenzioGlobalPT}. */
export type KwenzioComponentName = keyof KwenzioGlobalPT & string;

export interface KwenzioConfig {
  /** Default Pass Through options applied to every instance of a component. */
  pt?: KwenzioGlobalPT;
}

export const KwenzioConfigKey: InjectionKey<KwenzioConfig> =
  Symbol("kwenzio-config");

/** Shared, frozen fallback so components work without the plugin installed. */
const defaultConfig: KwenzioConfig = Object.freeze({});

/**
 * Installs global configuration.
 *
 * @example
 * app.use(KwenzioUI, { pt: { emptyState: { root: { class: "p-8" } } } })
 */
export const KwenzioUI: Plugin<[KwenzioConfig?]> = {
  install(app, config = {}) {
    app.provide(KwenzioConfigKey, config);
  },
};

/**
 * Reads the global configuration. Returns an empty default when the plugin
 * isn't installed: components must work with zero setup.
 */
export function useKwenzioConfig(): KwenzioConfig {
  return inject(KwenzioConfigKey, defaultConfig);
}
