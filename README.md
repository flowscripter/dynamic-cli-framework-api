# dynamic-cli-framework-api

[![version](https://raw.githubusercontent.com/flowscripter/dynamic-cli-framework-api/badges/version.svg)](https://github.com/flowscripter/dynamic-cli-framework-api/releases)
[![build](https://github.com/flowscripter/dynamic-cli-framework-api/actions/workflows/release-bun-library.yml/badge.svg?branch=main)](https://github.com/flowscripter/dynamic-cli-framework-api/actions/workflows/release-bun-library.yml)
[![coverage](https://raw.githubusercontent.com/flowscripter/dynamic-cli-framework-api/badges/coverage.svg)](https://github.com/flowscripter/dynamic-cli-framework-api/actions/workflows/release-bun-library.yml?query=branch%3Amain)
[![docs](https://raw.githubusercontent.com/flowscripter/dynamic-cli-framework-api/badges/docs.svg)](https://flowscripter.github.io/dynamic-cli-framework-api/index.html)
[![license](https://raw.githubusercontent.com/flowscripter/dynamic-cli-framework-api/badges/license.svg)](https://github.com/flowscripter/dynamic-cli-framework-api/blob/main/LICENSE)

> API for the [dynamic-cli-framework](https://github.com/flowscripter/dynamic-cli-framework)

## Usage

Plugin authors should depend on this package (not the full
`@flowscripter/dynamic-cli-framework`) as a `peerDependency`:

```jsonc
{
  "peerDependencies": {
    "@flowscripter/dynamic-cli-framework-api": "*",
  },
}
```

Key exports:

- `createCLIPlugin` - scaffolding helper to build a `CLIPlugin` from a `CommandFactory` and/or `ServiceProviderFactory`.
- `CommandFactory`, `ServiceProviderFactory` - extension interfaces implemented by a plugin.
- `Command`, `SubCommand`, `GlobalCommand`, `GroupCommand` - command types.
- `Context`, `CLIConfig` - runtime context passed to commands.
- Core service interfaces and their `*_SERVICE_ID` identifiers (`PrinterService`, `TableGeneratorService`, `SyntaxHighlighterService`, `ConfigurationService`, etc.) used to look up services via `Context`.
- `StartupService`/`StartupTask`, `ShutdownService`/`ShutdownTask` - priority-ordered registration of work to run once during CLI startup/shutdown, via `registerTask({id, priority, run})` on either.

See [dynamic-cli-framework](https://github.com/flowscripter/dynamic-cli-framework)
for the runnable framework and its concrete service implementations.

## API

Link to auto-generated API docs:

[API Documentation](https://flowscripter.github.io/dynamic-cli-framework-api/index.html)

# Development

Install dependencies:

`bun install`

Build (produces `dist/` for Node.js and TypeScript consumers; Bun uses raw source directly):

`bun run build`

Format:

`bunx oxfmt`

Lint:

`bunx oxlint index.ts src/ tests/`

Generate HTML API documentation:

`bunx typedoc index.ts`

## Design Records

- [Architecture decision records](design/adr/) for decisions specific to this repo
- [Change specs and plans](design/changes/) from the agentic development workflow

## License

MIT © Flowscripter
