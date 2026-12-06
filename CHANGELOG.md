# Changelog

All notable changes to kwenzio-ui are listed here. The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

Until version 1.0, a minor version can have breaking changes. Each breaking change is listed under **Breaking**.

## [0.0.1] - 2026-12-06

The first release.

### Added

- The `KwenzioUI` plugin. It installs PrimeVue in unstyled mode with the Kwenzio presets. Options: `pt`, `primevue` and `unstyled`.
- `useKwenzioConfig()` and `KwenzioConfigKey`, to read the active configuration.
- The `KwEmptyState` component, with the `icon`, `description` and `actions` slots.
- `kwenzio-ui/theme.css`: the design tokens, for dark mode and light mode.
- The `kwenzioPT` and `primevuePT` presets. `primevuePT` is empty for now.
- The Pass Through types: `KwenzioGlobalPT`, `PassThrough`, `PTSection`, `PTAttrs` and `PTContext`.

[0.0.1]: https://github.com/Kwenzio/kwenzio-ui/releases/tag/v0.0.1
