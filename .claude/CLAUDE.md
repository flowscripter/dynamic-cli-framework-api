## Notes

- No tests directory; checks are `npx tsc --noEmit`, `bun fmt --check`, `bun lint --max-warnings=0 index.ts src/` (warnings fail the check), format with `bun fmt`, `bun run build`.
- `UpgradeService.checkForUpgrade()` / `upgrade()` take only `installMethod?` since 5.0.0 (PR #35); OS/arch overrides were removed (dynamic-cli-framework#225).
- README badges (version, coverage, docs, license) are SVGs on the orphan `badges` branch, written by the release workflow. With no tests the coverage badge shows `n/a` and the org default coverage gate passes.
- README symbol names link to the typedoc pages. After changing exported names or README prose, run `bunx typedoc index.ts` then the `--fix` command in the "API Doc Links" section of the `.github` README.
- `prettier` and `highlight.js` are optional `peerDependencies` (the published `.d.ts` files import their types) and also `devDependencies` for the local build. `bun update --latest` only bumps the `devDependencies` range, so update the peer range by hand when it should move too, e.g. for a new major version.
- `UpgradeService.upgradeCommandSpecified?` (optional, read-only) tells startup tasks whether the arguments select the upgrade command, so the banner can skip its upgrade hint (dynamic-cli-framework#305).
- `PluginService.refresh()` (since 5.4.0, dynamic-cli-framework-api#74): add-only rescan of the install folder that registers new command and service provider extensions; upgrade and uninstall still need a restart. Only `dynamic-cli-framework` implements `PluginService`.
