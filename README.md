# Latch

[**Search the fictional catalog**](https://latch-studio.alx21.chatgpt.site/#example). With `{"query":"lamp"}`, `catalog.search` returns one **Arc desk lamp for $48**. Compare the result with the [React catalog](reports/screenshots/catalog-desktop.png). The Studio editor’s **Test samples** tab checks schema compatibility separately.

**[Open Latch Studio](https://latch-studio.alx21.chatgpt.site)** · [Documentation](docs/README.md) · [Try the examples](docs/quickstart.md)

Latch turns selected functions in an existing React/Vite application into typed WebMCP tools. You define a contract, connect a real handler, and verify its results and visible behavior as your application changes.

## Choose your starting point

| I want to…                                                 | Start here                                 |
| ---------------------------------------------------------- | ------------------------------------------ |
| Define contracts and download an integration in my browser | [Latch Studio guide](docs/studio.md)       |
| Try a working application before integrating my own        | [Example quickstart](docs/quickstart.md)   |
| Add Latch to an existing React/Vite application            | [Installation guide](docs/installation.md) |
| Understand bindings, schemas, and regression cases         | [Integration guide](docs/integration.md)   |
| Work on the CLI or runtime                                 | [Development guide](CONTRIBUTING.md)       |

## Start in your browser

1. **Define** a tool in [Latch Studio](https://latch-studio.alx21.chatgpt.site). Connect an exported function or React callback and define input and result schemas.
2. **Validate** the sample values against the schemas. This check does not run your handler.
3. Select **Download integration** to get the ZIP. It contains integration files only. To try the starter app, run the [two-command catalog demo](docs/studio.md#run-the-starter-example).

<details>
<summary>Set up the integration in your app</summary>

1. Extract the ZIP outside your app and open `INSTALL.md`.
2. Copy `latch.config.json` beside your app’s `package.json`. Follow the [installation guide](docs/installation.md) to install the six packages, add the mount marker, generate, review, and apply.
3. With the app running at `baseUrl`, run `pnpm exec latch test` from its root and check the Handler results.

</details>

No account or API key is required. Editing and generation happen in the browser. Use **Save draft** before closing the tab; drafts are not saved automatically. The downloaded `preview/` files are for review. The CLI generates the files and ownership record used for an actual installation.

## What is verified

| Check                             | What it establishes                                                                                                                    |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Studio contract and sample checks | Schemas and example values are valid. Your handler has not run.                                                                        |
| CLI `generate` and `check`        | Explicit mappings resolve and the generated integration passes Latch's bundled TypeScript checks using your application configuration. |
| Handler and UI tests              | The validated wrapper returns expected results and configured UI assertions pass against your running development app.                 |
| Native tests                      | A compatible browser registers, discovers, and invokes the tools, with cleanup checked where configured.                               |

Native WebMCP support is experimental. The measured targets include Chrome **155.0.8059.39** and Playwright's Chromium **156.0.8078.4** and **159.0.8154.6**, with object inputs to `document.modelContext.executeTool`. The runner launches native tests with `--enable-features=WebMCP,WebMCPTesting`. See the [current compatibility record](docs/compatibility-2026-11-24.md) for the measured API forms and scope. Native absence or blocked execution produces a failing check; ordinary application UI remains available when WebMCP is unsupported.

The [September compatibility record](docs/compatibility-2026-09-08.md), [September acceptance check](reports/acceptance-2026-09-19.md), and [October 2 verification](reports/verification-2026-10-02.json) retain their original Chrome 153/154 and Chromium 153 evidence. Run the [current verification commands](docs/ci.md) for the revision you are using.

## Requirements and distribution

The local CLI requires **Node 22+** and **pnpm 10.17.1+**. Building this checkout and its Vite examples requires Node 22.12 or later; the prebuilt CLI runtime keeps its Node 22+ contract. Integration targets an existing React, TypeScript, and Vite application. The [installation guide](docs/installation.md) lists tested versions and browser setup.

Version **1.1.0** uses six prebuilt package tarballs with checksums in the [GitHub release](https://github.com/agammann/latch/releases/tag/v1.1.0). The `@latch-local/*` names are local distribution identifiers; packages have not been published to a registry. The public Studio runs on OpenAI Sites. This repository contains the CLI, runtime, local console, examples, and release evidence; the Studio website source is maintained separately. Studio version 5 runtime downloads were verified against the six published v1.0.0 packages on October 7, 2026 (UTC); see the [delivered-release check](docs/studio.md#delivered-v1-release-check--october-7-2026-utc). The [v1 stability contract](docs/stability.md) covers the CLI, typed runtime contracts and React/Vite integration.

## Documentation and project status

[Documentation index](docs/README.md) · [Troubleshooting](docs/troubleshooting.md) · [Updates and removal](docs/maintenance.md) · [Release notes](RELEASE_NOTES.md) · [Changelog](CHANGELOG.md)

The [release reports](reports) record specific runs and browser versions. They are historical evidence, not a claim that every later revision has passed those checks. The [development guide](CONTRIBUTING.md) explains how to run current checks and keep native verification separate from ordinary Chromium tests.

## License

Latch source and packages are [MIT licensed](LICENSE), copyright 2026 agammann. See [third party notices](THIRD_PARTY_NOTICES.md) for bundled dependency terms.
