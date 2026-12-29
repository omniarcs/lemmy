# Changelog

## [Unreleased]

### Changed

- Lemmy’s CLI, chat and bridge now agree on Zod 4 tool definitions. Existing tools still accept the same inputs.

## [1.0.11] - 2025-07-16

### Fixed

- Fixed Claude Code executable search to properly handle different installation methods and paths
- Removed unnecessary refactor.md file from the package

### Added

- Added `--trace` flag to spy on Claude Code ↔ Anthropic communication for debugging purposes
- Added `--version` flag to display the current version

### Changed

- Updated package version to 1.0.11
- Enhanced README documentation with trace mode examples

## Previous versions

See git history for changes prior to v1.0.11
