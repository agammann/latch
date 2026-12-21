# Install Latch in your React/Vite project

[Documentation index](README.md) · [Binding and contract reference](integration.md)

Use this guide after downloading an integration from Studio, or when configuring Latch directly in your application. Run the commands below from **your application's root**, unless a step explicitly says to use the Latch repository.

## Before you begin

You need Node 22.12 or later for the documented React/Vite workflow, pnpm 10.17.1+, and an existing React/TypeScript/Vite project that already builds. Keep React, React DOM, TypeScript, their type declarations, and Vite in that project's dependencies. Latch does not create an application or replace your build configuration.

The generator compiles against your `tsconfig.json` using a bundled compiler, not the compiler installed by your application. This checkout selects the bundled native TypeScript 7.0.2 when your project resolves exactly 7.0.2; otherwise it uses bundled TypeScript 5.9.3 and warns if the project's version differs or cannot be identified. TypeScript 7 validation uses an exact-pinned, unstable TypeScript API; binding discovery uses the TypeScript 6.0.2 parser. A custom build may use a different compiler even when the resolved package matches, so run your application's own type check after applying the integration. The v1.1.1 packages retain the compiler selection and version reporting introduced in v1.1.0. Older v1.0.2 packages predate those features. Remove `noCheck: true` or set it to `false`, including in inherited configurations, so semantic validation runs. This checkout rejects `noCheck: true` during generation, checking, and application; older v1.0.2 packages do not include that guard. Generated code uses `import.meta.env` and top level await; use Vite client types and an ES2022 or newer build target if your application's configuration requires those settings explicitly. Other frameworks and bundlers are not covered by this release.

If your application uses TypeScript 7.0.2 through a separate `tsgo` package while the `typescript` package resolves to another version, set `"typescriptCompiler": "7.0.2"` at the top level of `latch.config.json` to select Latch's bundled native validator. Check the reported `typescriptCompiler` and run the application's own type check; this option does not inspect or execute the application's `tsgo` binary and does not support other TypeScript 7 versions.

TypeScript 7 validation observes and rechecks filesystem inputs before changing generated files. It fails closed after 100,000 observations, 32 MiB of observation metadata, 32 MiB for one source file, 512 MiB of unique source contents, or 20,000 entries / 1 MiB of names in a directory. The compiler phase has a 60-second deadline; the final recheck has a 30-second budget checked between observations. One large or stalled observation can exceed that budget. The recheck detects changes to observed inputs but is not an atomic snapshot against other processes; avoid changing the project during validation. The CLI attempts to stop its compiler on catchable interrupts. An uncatchable termination, a host handler that exits immediately, or forced termination on Windows can leave the native compiler process behind.

## 1. Obtain the six packages

Choose one source:

1. **From GitHub:** download all six `latch-local-*-1.1.1.tgz` assets and `SHA256SUMS` from the [v1.1.1 release](https://github.com/agammann/latch/releases/tag/v1.1.1). Verify each tarball against SHA256SUMS before installing it. On PowerShell, use `Get-FileHash <tarball> -Algorithm SHA256`; on Linux, run `sha256sum -c SHA256SUMS` in the download directory.
2. **From this repository:** follow the checkout and dependency steps in the [example quickstart](quickstart.md), then run `pnpm build` and `pnpm pack:local` from the Latch repository root. The tarballs are written to `artifacts/`.

Studio is maintained separately. It displays the included runtime package version. Install all six tarballs from the same version; use the GitHub release or matching source checkout for the current v1.1.1 set. Dated Studio download checks are recorded in the Studio guide. Studio integration configurations use schema 1 and must still pass your installed CLI checks.

In your application, create `vendor/latch/` and copy all six tarballs into it. Keep the `.tgz` files intact; pnpm installs them directly. The following steps assume this directory structure:

```text
your-app/
  package.json
  pnpm-workspace.yaml
  tsconfig.json
  src/
  vendor/latch/
    latch-local-contracts-1.1.1.tgz
    latch-local-browser-1.1.1.tgz
    latch-local-runtime-1.1.1.tgz
    latch-local-react-1.1.1.tgz
    latch-local-test-1.1.1.tgz
    latch-local-cli-1.1.1.tgz
```

For a pnpm workspace, put the overrides in the workspace root's `pnpm-workspace.yaml` and resolve their paths relative to that root. Run package installation commands in the application package. The example above assumes a single application root.

## 2. Configure overrides before installation

Add these entries to your application's `pnpm-workspace.yaml`. If the file exists, merge the entries into its existing `overrides` mapping and preserve other settings. Otherwise create it with this content:

```yaml
overrides:
  '@latch-local/contracts': file:./vendor/latch/latch-local-contracts-1.1.1.tgz
  '@latch-local/browser': file:./vendor/latch/latch-local-browser-1.1.1.tgz
  '@latch-local/runtime': file:./vendor/latch/latch-local-runtime-1.1.1.tgz
  '@latch-local/react': file:./vendor/latch/latch-local-react-1.1.1.tgz
  '@latch-local/test': file:./vendor/latch/latch-local-test-1.1.1.tgz
  '@latch-local/cli': file:./vendor/latch/latch-local-cli-1.1.1.tgz
```

All six overrides are required because the packages depend on one another and are not published to a registry. Do not put these overrides only in `package.json`; pnpm 11 uses the workspace YAML settings. See the [pnpm settings reference](https://pnpm.io/settings).

Now install the browser dependencies and developer tools:

```sh
pnpm add --ignore-scripts ./vendor/latch/latch-local-contracts-1.1.1.tgz ./vendor/latch/latch-local-browser-1.1.1.tgz ./vendor/latch/latch-local-runtime-1.1.1.tgz ./vendor/latch/latch-local-react-1.1.1.tgz
pnpm add -D --ignore-scripts ./vendor/latch/latch-local-test-1.1.1.tgz ./vendor/latch/latch-local-cli-1.1.1.tgz
pnpm exec latch --version
```

The version command should print `1.1.1`. The Latch tarballs are prebuilt and need no installation scripts. These commands skip dependency lifecycle scripts for this installation; keep your existing application's build dependencies configured separately. This also avoids pnpm 11 stopping on an unapproved dependency build script. Retain the tarballs at their configured paths for future installs. Registry lookups for `@latch-local/*` usually mean an override is missing or points at the wrong directory.

## 3. Add your configuration and mount marker

**If you used Studio:** extract the integration ZIP, copy `latch.config.json` to your application root, and keep its `preview/` directory outside application source. Follow `INSTALL.md` for your specific mapping. Do not run `latch init` over the downloaded configuration.

**If you are starting manually:** run `pnpm exec latch init`, then fill in the configuration using the [integration guide](integration.md). Init creates empty tools and tests intentionally; that scaffold cannot pass validation until you add a real binding, contract, and regression case.

For either path, add exactly one `// @latch:mount` marker inside the owning React component, after any callbacks it needs and before conditional returns. The component's file must match `installation.file`. For React bindings, the callback must be in scope there. Use your actual handler name and source path, and replace sample expectations with results your application really returns.

## 4. Generate, review, and apply

From your application root:

```sh
pnpm exec latch inspect
pnpm exec latch generate
pnpm exec latch check
```

`inspect` only suggests source candidates; it does not change bindings. Successful generation reports that the integration was generated and type checked. Review `src/latch.generated/integration.ts` and `.latch/installation.diff`. Then apply the reviewed change:

```sh
pnpm exec latch apply
```

The installer adds the import and hook at your marker. Keep `.latch/manifest.json`: it records the source transition needed for safe updates and rollback. See [ownership and removal](maintenance.md) before editing generated files or changing callback bindings.

## 5. Start your app and run tests

Start your usual Vite development server in a separate terminal. Its origin must exactly match `baseUrl` in `latch.config.json`, including the hostname and port. For the default origin, an existing `dev` script that invokes Vite can be run as:

```sh
pnpm run dev --host 127.0.0.1 --port 5173 --strictPort
```

Test against the development server; the production build intentionally excludes the test bridge.

Choose a browser setup:

| Setup                                           | Configuration                                                                                        |
| ----------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| Installed Google Chrome, ordinary Handler tests | `"browser": { "channel": "chrome", "native": false }`                                                |
| Playwright Chromium, ordinary Handler tests     | Install Chromium as shown below, then set `"browser": { "channel": "chromium", "native": false }`    |
| Native WebMCP verification                      | Follow the separate [compatibility record](compatibility-2026-11-24.md) and configure a native test. |

For Chromium in a consumer application, add the CLI directly so `pnpm exec playwright` is available:

```sh
pnpm add -D --ignore-scripts playwright@1.65.1
pnpm exec playwright install chromium
```

Use `--with-deps chromium` on Linux when system dependencies are required. Then run:

```sh
pnpm exec latch test
```

Expect every configured case to pass with zero failures or blocked cases. Results are written to `.latch/report.json` and `.latch/report.txt`. A sample matching its schema in Studio does not guarantee this test will pass; the actual handler and expected result must agree.

Optionally run `pnpm exec latch dev` and open **http://127.0.0.1:4545** for the local console. Keep the application server running separately. Stop both processes with Ctrl+C when finished.

## Supported and measured versions

React's declared peer range is 18.2 through 19.x; the recorded release used React 19.2.4 and TypeScript 5.9.3. Windows verification used Node 24.19.0 and pnpm 11.19.0, including package installation and native browser tests. The [recorded Linux CI run](https://github.com/agammann/latch/actions/runs/34552048479) used Node 22 and pnpm 10.17.1. macOS remains unverified. Ordinary Linux Chromium tests do not establish native WebMCP compatibility.

For package internals and fresh consumer verification, see the [development guide](../CONTRIBUTING.md). For setup failures, see [Troubleshooting](troubleshooting.md).
