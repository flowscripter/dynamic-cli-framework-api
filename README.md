# dynamic-cli-framework-api

[![version](https://raw.githubusercontent.com/flowscripter/dynamic-cli-framework-api/badges/version.svg)](https://github.com/flowscripter/dynamic-cli-framework-api/releases)
[![build](https://github.com/flowscripter/dynamic-cli-framework-api/actions/workflows/release-bun-library.yml/badge.svg?branch=main)](https://github.com/flowscripter/dynamic-cli-framework-api/actions/workflows/release-bun-library.yml?query=branch%3Amain+is%3Asuccess)
[![coverage](https://raw.githubusercontent.com/flowscripter/dynamic-cli-framework-api/badges/coverage.svg)](https://github.com/flowscripter/dynamic-cli-framework-api/blob/badges/coverage.md)
[![docs](https://raw.githubusercontent.com/flowscripter/dynamic-cli-framework-api/badges/docs.svg)](https://flowscripter.github.io/dynamic-cli-framework-api/index.html)
[![license](https://raw.githubusercontent.com/flowscripter/dynamic-cli-framework-api/badges/license.svg)](https://github.com/flowscripter/dynamic-cli-framework-api/blob/main/LICENSE)

> API for [dynamic-cli-framework](https://github.com/flowscripter/dynamic-cli-framework)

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

The parameter types of `registerSyntax` on [`PrettyPrinterService`](https://flowscripter.github.io/dynamic-cli-framework-api/interfaces/PrettyPrinterService.html) and
[`SyntaxHighlighterService`](https://flowscripter.github.io/dynamic-cli-framework-api/interfaces/SyntaxHighlighterService.html) come from `prettier` and `highlight.js`,
which are optional peer dependencies. Install them if you use either service, or if you typecheck
without `skipLibCheck`:

`bun add prettier highlight.js`

Key exports:

- [`createCLIPlugin`](https://flowscripter.github.io/dynamic-cli-framework-api/functions/createCLIPlugin.html) - scaffolding helper to build a [`CLIPlugin`](https://flowscripter.github.io/dynamic-cli-framework-api/interfaces/CLIPlugin.html) from a [`CommandFactory`](https://flowscripter.github.io/dynamic-cli-framework-api/interfaces/CommandFactory.html) and/or [`ServiceProviderFactory`](https://flowscripter.github.io/dynamic-cli-framework-api/interfaces/ServiceProviderFactory.html).
- [`CommandFactory`](https://flowscripter.github.io/dynamic-cli-framework-api/interfaces/CommandFactory.html), [`ServiceProviderFactory`](https://flowscripter.github.io/dynamic-cli-framework-api/interfaces/ServiceProviderFactory.html) - extension interfaces implemented by a plugin.
- [`Command`](https://flowscripter.github.io/dynamic-cli-framework-api/interfaces/Command.html), [`SubCommand`](https://flowscripter.github.io/dynamic-cli-framework-api/interfaces/SubCommand.html), [`GlobalCommand`](https://flowscripter.github.io/dynamic-cli-framework-api/interfaces/GlobalCommand.html), [`GroupCommand`](https://flowscripter.github.io/dynamic-cli-framework-api/interfaces/GroupCommand.html) - command types.
- [`Context`](https://flowscripter.github.io/dynamic-cli-framework-api/interfaces/Context.html), [`CLIConfig`](https://flowscripter.github.io/dynamic-cli-framework-api/interfaces/CLIConfig.html) - runtime context passed to commands.
- Core service interfaces and their `*_SERVICE_ID` identifiers ([`PrinterService`](https://flowscripter.github.io/dynamic-cli-framework-api/interfaces/PrinterService.html), [`TableGeneratorService`](https://flowscripter.github.io/dynamic-cli-framework-api/interfaces/TableGeneratorService.html), [`SyntaxHighlighterService`](https://flowscripter.github.io/dynamic-cli-framework-api/interfaces/SyntaxHighlighterService.html), [`ConfigurationService`](https://flowscripter.github.io/dynamic-cli-framework-api/interfaces/ConfigurationService.html), etc.) used to look up services via [`Context`](https://flowscripter.github.io/dynamic-cli-framework-api/interfaces/Context.html).
- [`StartupService`](https://flowscripter.github.io/dynamic-cli-framework-api/interfaces/StartupService.html)/[`StartupTask`](https://flowscripter.github.io/dynamic-cli-framework-api/interfaces/StartupTask.html), [`ShutdownService`](https://flowscripter.github.io/dynamic-cli-framework-api/interfaces/ShutdownService.html)/[`ShutdownTask`](https://flowscripter.github.io/dynamic-cli-framework-api/interfaces/ShutdownTask.html) - priority-ordered registration of work to run once during CLI startup/shutdown, via `registerTask({id, priority, run})` on either.

### Discriminated Complex Options

A [`ComplexOption`](https://flowscripter.github.io/dynamic-cli-framework-api/interfaces/ComplexOption.html) can set `discriminator` to the name of one of its properties. That
property's `allowableValues` each name another property of the option (a group), and the value
given selects exactly one group: the selected group is required and the others must be absent.
A group can be a simple option or a nested complex option. When prompted, the discriminator is
asked first and then only the selected group. On the command line the arguments can be given in
any order:

```typescript
const shape: ComplexOption = {
  name: "shape",
  type: ComplexValueTypeName.COMPLEX,
  discriminator: "kind",
  properties: [
    {
      name: "kind",
      type: ValueTypeName.STRING,
      allowableValues: ["circle", "rectangle"],
    },
    { name: "circle", type: ValueTypeName.NUMBER },
    {
      name: "rectangle",
      type: ComplexValueTypeName.COMPLEX,
      properties: [
        { name: "width", type: ValueTypeName.NUMBER },
        { name: "height", type: ValueTypeName.NUMBER },
      ],
    },
  ],
};
```

`--shape.rectangle.width=2 --shape.rectangle.height=3 --shape.kind=rectangle` is valid, while
`--shape.kind=circle --shape.rectangle.width=2` is rejected. See the `discriminator` TSDoc for
the full rules, including an empty `allowableValues` list.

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

`bun fmt`

Format check:

`bun fmt --check`

Lint (warnings fail the check):

`bun lint --max-warnings=0 index.ts src/`

Formatting and linting use Bun's built-in `bun fmt` and `bun lint` with their default style and rules. Lint warnings fail the check, as they do in CI.

Generate HTML API documentation:

`bunx typedoc index.ts`

## Design Records

- [Architecture decision records](design/adr/) for decisions specific to this repo
- [Change specs and plans](design/changes/) from the agentic development workflow

## License

MIT © Flowscripter
