# Changelog

## 1.1.3

- Try guided schema validation in Studio. Catalog controls fit narrow screens and documentation searches ignore surrounding spaces.

## 1.1.2

- Keep the latest text visible in the catalog search box while earlier searches finish in order.

## 1.1.1

- Update the test runner to Playwright 1.65.1. Enable both WebMCP and WebMCPTesting for native tests and pass object inputs to the bundled headless Chromium 159.0.8154.6. Other 159 builds remain blocked.
- Show the measured object-input targets and both required features in `latch doctor` and the local console. Match the consumer browser installation instructions to the runner.
- Keep schema 1 and the existing input forms for earlier targets. A rejected native call is never retried with another input form.

## 1.1.0

- Deliver the previously unreleased TypeScript 7.0.2 validator, explicit compiler selection and version reporting, while retaining the TypeScript 5.9.3 fallback and TypeScript 6 binding parser. The exact native compiler API and filesystem observation limits remain documented.
- Reject `noCheck: true` and preserve observed compiler/project inputs through validation before generation or application. Keep configuration/ownership schema 1 and existing source conflict/rollback protections.
- Deliver the measured Chromium 156 object-input native target without adding unmeasured browser versions or mutation retries. Verify package consumers with TypeScript 5.9 and 7 across the four platform release gates.
- Align the six-package delivery at 1.1.0, preserve immutable v1.0.2 assets, and clarify the Node 22.12 checkout/Vite build minimum separately from the prebuilt CLI Node 22 runtime contract. Correct current Studio parity wording while retaining dated history.
- Label the console's static native API/flag requirements separately from its recorded browser and Handler/native test results.

## 1.0.2

- Reject an updated binding that omits a required precondition, preserving the previous working binding.

## 1.0.1

- Keep project-file reads tied to the checked descriptor and reject a swapped path before generating or applying an integration.
- Keep CI handler requests on the fixed loopback test server even when example fixture data supplies another URL.
- Verify the exact release tag before publishing the six matching package archives.

## 1.0.0

2026-10-06

- Establish the v1 stability contract for CLI commands, schema 1 contracts/ownership and typed React/Vite integration.
- Distribute all six matching prebuilt MIT packages with verified SHA256 checksums through gated main-branch release automation.
- Support the measured Chrome 155 object-input native API, while selecting the previously measured JSON-string form for Chrome/Chromium 153 and 154 without retrying mutations.
- Upgrade valid 0.1.0 ownership manifests through regeneration while retaining source hashes and rollback checks.
- Patch the transitive source-map-js advisory to 1.2.2 without changing React or Vite.

## 0.1.0 — 2026-09-08

- Initial local release: bounded runtime contracts, explicit React/exported bindings, Chrome document adapter, deterministic generation, type compilation, install diff, apply/rollback protection and AST source suggestions.
- Local console with project status, contracts, evidence, proposed changes and runnable regression reports.
- Handler, visible UI and native verification lanes with structured assertions and nonzero failure/blocked exits.
- Original catalog and documentation fixtures, intentional regression reproduction and local package artifacts.
- Configuration v1, maintenance and compatibility policies. No package publication or open-source license selection.
