# Naming Validator Spec (V0.1.7)

## Purpose and Scope

This document defines the V0.1.7 filename naming validator slice for deterministic automation.

## Suite Contract Alignment

This naming slice follows the shared suite contract in [`ValidatorSuite-Contracts-And-Modes.md`](./ValidatorSuite-Contracts-And-Modes.md): Calculogic Validator is modular, configurable, policy-driven, and report-first by default. Mode policy changes exit behavior and optional fix execution, not detection.

Naming scope handling explicitly inherits the suite-owned scope boundary contract from [`ValidatorSuite-Contracts-And-Modes.md`](./ValidatorSuite-Contracts-And-Modes.md): suite scope profiles select which paths are in play, then naming applies naming-local interpretation to those in-scope paths.

V0.1.7 scope is intentionally narrow:

- filename validation only
- report mode only
- deterministic findings output
- deterministic scope profiles for migration planning
- no rename enforcement

Out of scope for V0.1.7:

- structural addressing validation
- NL↔Code numbering/parity validation
- provenance token consistency checks
- auto-fix or rename execution
- broad migration/cleanup enforcement

## Version labeling note

Subsection version tags (for example `(V0.1.2)`) reflect the last material change for that subsection; the document version reflects the overall spec revision.

## Source-of-Truth References

Primary naming authority:

- `doc/ConventionRoutines/FileNamingMasterList-V1_1.md`
- Role categories, role status values, role semantics, provisional-role policy, and category↔surface governance policy are authoritative in the `Role Registry Master List V1` section of `doc/ConventionRoutines/FileNamingMasterList-V1_1.md`.

Supporting workflow alignment:

- `doc/ConventionRoutines/NL-First-Workflow.md`
- `doc/ConventionRoutines/CCS.md`
- `doc/ConventionRoutines/CCPP.md`

## Canonical Filename Contract (V0.1.2)

Canonical grammar:

- `<semantic-name>.<role>.<ext>`

Recognized compound format suffixes in V0.1.2:

- `module.css`

Filename grammar is unchanged from V0.1.1.

## Role Registry Metadata (V0.1.2)

V0.1.2 uses a structured role registry with metadata:
Taxonomy semantics (role meanings, category meanings, status vocabulary, change control) are owned by `FileNamingMasterList-V1_1.md`. The runtime role inventory and each role's runtime category and status are owned by the resolved Naming registry set (Builtin or Custom; `doc/ValidatorSpecs/suite-owned/registry-lifecycle-builtin-custom.spec.md`), not by this spec or the master list.

- `role`
- `category` (one of the categories declared by the resolved categories registry; a role's runtime category is the category under which the `category-role-perspective` registry lists it)
- `status` (runtime-bounded: `active` | `deprecated`)
- `notes` (optional)

Runtime role eligibility (current behavior):

- The runtime role inventory is the set of roles listed in the resolved `category-role-perspective` registry, each with its status from the resolved `roles` registry; a set without a perspective registry uses the legacy grouped membership in the `roles` registry. A role entry in the `roles` registry that the perspective does not list is not part of the runtime inventory, whatever its status.
- A filename's role is eligible for canonical classification only when the role is in the runtime inventory **and** its status is `active`. Perspective membership and `active` status are both required; neither alone is sufficient.
- For a filename that parses into the canonical grammar and is not first classified as an allowed special case or a missing role, a role in the runtime inventory with status `deprecated` produces `NAMING_DEPRECATED_ROLE`, and a role outside the runtime inventory produces `NAMING_UNKNOWN_ROLE`.
- The categories registry may declare categories that no perspective role is listed under. A declared category with no listed role admits no filename.
- The current Builtin inventory is read from `naming/src/registries/_builtin/` (`categories.registry.json`, `category-role-perspective.registry.json`, `roles.registry.json`). This spec does not duplicate it.

Registry vocabulary vs Custom registries:

- The Builtin role registry is the runtime baseline used by naming validation.
- A consumer customizes roles by editing its complete Custom registry set, not through config (#41). Custom roles are validated against the Custom categories registry.
- `FileNamingMasterList-V1_1.md` remains the source-of-truth for taxonomy semantics; the resolved registry set is the source of runtime eligibility.

Governance taxonomy vs runtime behavior (explicit boundary):

- The master list also defines category↔surface allowance policy. V0.1.7 runtime does **not** enforce category↔surface validity yet.
- Governance status vocabulary includes `provisional`; runtime role classification in this slice remains bounded to active/deprecated handling for deterministic report behavior.
- `build-style` and `results-style` are listed under `concern-style` in the Builtin perspective, matching their master-list category.

Deprecated historical roles:

- `view` (`deprecated`, `deprecated`) — historical pre-current concern split term.

Semantic-name rules:

- kebab-case only for canonical filenames
- semantic name is everything before role segment

Parsing assumptions:

- role is the segment immediately before extension/format segment
- for `module.css`, role is the segment before `module`
- role suffix must be dot-separated (not hyphen-appended)

## Input Scope Profiles (V0.1.2)

V0.1.2 implements deterministic scope profiles selected by CLI, using suite-owned scope-profile runtime data.

Scope profile ownership model for this slice:

- suite-owned: scope vocabulary and shared path-selection boundary
- naming-owned: interpretation semantics for selected in-scope paths during naming analysis

This section documents naming consumption of shared suite scope profiles; it does not redefine suite scope semantics.

### Default scope

- default scope is `repo`

### `repo` scope

- repository-wide behavior
- includes all reportable files under repository root, excluding explicit walk exclusions (`.git`, `node_modules`, `dist`, `coverage`, `.vite`)

### `app` scope

- includes application-focused roots:
  - `src/`
  - `test/`
- excludes docs, validator, and system-only roots by profile definition

### `docs` scope

- includes docs-focused roots:
  - `doc/`
  - `docs/`
- includes selected root conventional docs currently limited to `README.md`

### `validator` scope

- includes the validator development root, resolved per `ValidatorSuite-Contracts-And-Modes.md` §6.7:
  - standalone Validator checkout: `.` (the checkout itself)
  - embedded development in a consuming repository: `calculogic-validator/`
  - ordinary installed consumer: no development root, so the scope is unavailable and the command fails with `validator-development-root-unavailable` (use `repo`, `app`, `docs` or `system`)

### `system` scope

- includes root tooling/system files:
  - `package.json`
  - `package-lock.json`
  - `tsconfig*.json`
  - `eslint.config.*`
  - `vite.config.*`

### Invalid scope behavior

- invalid scope values are treated as deterministic CLI usage errors
- CLI prints usage/help text and exits non-zero

## Scope Contract (V0.1.3)

Scope contract ownership model:

- suite-owned: canonical scope names and base input-selection boundary
- naming-owned: how selected paths are interpreted for naming findings/reporting

Supported scopes:

- `repo`
- `app`
- `docs`
- `validator`
- `system`

Default behavior:

- No `--scope` input is equivalent to `--scope=repo`.

Inclusion/exclusion summary:

- `repo`: all reportable files under repository root (minus explicit walker exclusions).
- `app`: includes `src/**` and `test/**`; excludes docs, validator, and system-only roots by profile definition.
- `docs`: includes `doc/**`, `docs/**`, and selected root conventional docs currently limited to `README.md`.
- `validator`: includes the validator development root (`.` in a standalone checkout, `calculogic-validator/**` in embedded development); unavailable in an ordinary installed consumer (see `ValidatorSuite-Contracts-And-Modes.md` §6.7).
- `system`: includes root tooling files (`package.json`, `package-lock.json`, `tsconfig*.json`, `eslint.config.*`, `vite.config.*`).

Invalid scope behavior:

- Unknown scope values are usage errors with non-zero exit and valid-scope usage text.

Guardrail:

- Scope profile behavior documented here is not a naming-specific reinvention of scope semantics.
- Naming documents slice-local interpretation after the shared suite scope boundary has selected paths.

## Validator Config Input (Report-only, V0.1.7)

Config reference: [`validator-config.spec.md`](../ValidatorSpecs/validator-config.spec.md).

Current naming behavior remains report-first in implementation. Passing `--config=<path>` does **not** enable fix execution or broader enforcement modes, but config may enable strict-exit semantics via `strictExit`.

Config carries no registry records (#41 slice 2). Its effects on Naming are strict exit semantics (`strictExit`), report metadata (`configDigest`) and artifact declarations (`artifacts`, below). The retired `naming.reportableExtensions.add`, `naming.roles.add` and `naming.caseRules` surfaces, and the `overlay-capabilities.registry.json` registry that bounded them, are gone; a config that still contains `naming` is rejected.

Naming registry inputs come from the run's resolved registry set (`doc/ValidatorSpecs/suite-owned/registry-lifecycle-builtin-custom.spec.md`): one Naming registry root, Builtin or the consumer's complete Custom set, chosen once per run by the suite registry lifecycle. Naming reads every registry from that root:

- reportable extensions and reportable root files
- roles, categories and the category-role perspective
- case rules, missing-role patterns, finding policy and summary buckets
- walk exclusions, special cases and folder-composition patterns

The resolved Naming root is the active set's: the package Builtin root, or `.calculogic/registries/custom/naming/` once a valid Custom set is activated with `registry:use custom` (#41 slice 3).

Config does not change detection mode/scope semantics and does not introduce enforcement/fix execution. Current exit policy remains policy-driven as documented in this spec.

### Artifact declarations (calculogic-validator#225)

Config reference: [`validator-config.spec.md`](../ValidatorSpecs/validator-config.spec.md) §11. Suite boundary: [`ValidatorSuite-Contracts-And-Modes.md`](./ValidatorSuite-Contracts-And-Modes.md) §6.6.1.

Naming's applicability policy, slice-owned knowledge in `naming/src/naming-artifact-applicability.knowledge.mjs`:

| Origin | Evaluated by Naming | Applies to |
|---|---|---|
| Undeclared paths | Yes | Naming's candidate population |
| `generated` | No | Naming's candidate population |

- Naming's checks judge filenames written by hand. A candidate covered by a `generated` declaration is left out of the population Naming classifies: it produces no finding, is not counted in `totalFilesScanned`, and is not staged to Tree through the Naming bridges.
- Coverage is computed on Naming's selected candidates: after scope, nested-entry membership, Naming's walk exclusions, its candidate policy and target selection. A declaration over a folder Naming's walk exclusions already skip covers no candidate.
- The report carries one `artifactDeclarations` record per declaration (`ValidatorReportSchema-V0_1.md` §4, §6). Declarations change no scope, no walk exclusion, no candidate policy and no `scopeExclusions` record.
- A target wholly inside a declared path gives 0 files scanned and no findings.
- A change to this policy is a change to this contract; it is not consumer-configurable.

## CLI Usage (V0.1.8)

From a consuming repository that has installed `@calculogic/validator`, use the public command:

- `npx --no-install calculogic-validate-naming` (defaults to `--scope=repo`)
- `npx --no-install calculogic-validate-naming --scope=app`
- `npx --no-install calculogic-validate-naming --scope=app --target src/buildsurface --target src/shared`
- `npx --no-install calculogic-validate-naming --scope=app --config=./path/to/validator-config.json`

From this Validator repository's root (Validator development), use the npm scripts:

- `npm run validate:naming` (defaults to `--scope=repo`)
- `npm run validate:naming -- --scope=repo`
- `npm run validate:naming -- --scope=app`
- `npm run validate:naming -- --scope=docs`
- `npm run validate:naming -- --scope=validator`
- `npm run validate:naming -- --scope=system`
- `npm run validate:naming -- --scope=app --target src/buildsurface`
- `npm run validate:naming -- --scope=app --target src/buildsurface --target src/shared`
- `npm run validate:naming -- --scope=app --config=./path/to/validator-config.json`
- `npm run validate:naming -- --scope=validator --target bin --target scripts` (likewise `--target naming`, `--target tree` or `--target doc`)
- `node bin/calculogic-validate-naming.host.mjs --scope=app --config=./path/to/validator-config.json` (direct host invocation)

`validate:naming:validator:entry`, `:naming`, `:tree` and `:doc` are convenience scripts defined in Calculogic_React_App, where they dispatch these `--scope=validator --target …` runs to a linked Validator checkout. They are not scripts of this repository.

npm argument forwarding note:

- npm requires a separator `--` to forward CLI flags to scripts.
- Wrong (now deterministic usage error): `npm run validate:naming --scope=app`, `npm run validate:all --scope=app`
- Right: `npm run validate:naming -- --scope=app`, `npm run validate:all -- --scope=app`
- The validator scripts fail fast with guidance when supported flags are detected in npm invocation metadata but not forwarded to script argv.

Validator-internal preset boundary (V0.1.8):

- validator-internal convenience scripts use `--scope=validator` plus explicit repeatable `--target` filters.
- these presets improve validator-internal workflow granularity without introducing additional built-in scope taxonomy.
- built-in scope vocabulary remains suite-owned and unchanged: `repo`, `app`, `docs`, `validator`, `system`.

## Targeted runs (developer convenience, V0.1.6)

Optional CLI filter flag:

- `--target <path>`
- `--target=<path>`
- repeatable; union semantics when provided multiple times

Path handling:

- accepts repo-relative or absolute paths
- target may be a file (exact path match) or directory (recursive descendants)
- normalization stores report metadata in repo-relative `/`-separated form

Filtering contract:

- target filtering is applied after canonical scope discovery
- selected scope remains authoritative and report `scope` remains unchanged
- non-existent target path is deterministic non-zero error
- existing targets that produce zero in-scope files produce valid empty report output

Report metadata additions:

- `filters.isFiltered` (boolean)
- `filters.targets` (sorted normalized target list, only when filtering is active)

## Classification Outputs

Stable classifications used by V0.1.2:

- `canonical`
- `allowed-special-case`
- `legacy-exception`
- `invalid-ambiguous`

Classification semantics are unchanged from V0.1.1. Scope profiles only change selected input paths.

Internal decision normalization (runtime implementation boundary):

- code-owned branching resolves stable outcome IDs (for example `canonical`, `unknown-role`, `deprecated-role`, `missing-role`)
- registry-owned finding policy maps each outcome ID to finding metadata vocabulary (`code`, `severity`, `classification`, `message`, `ruleRef`, optional `suggestedFix`)
- runtime behavior remains deterministic and output-equivalent while separating branch mechanics from policy metadata defaults

## Finding Schema

Each finding uses a stable object shape:

- `code` (string)
- `severity` (`info` | `warn`)
- `path` (normalized relative path)
- `classification` (classification enum)
- `message` (human-readable summary)
- `ruleRef` (spec/master-list rule reference)
- `suggestedFix` (optional)
- `details` (optional object)

Rule ID note (canonical linkage):

- naming currently emits `code` values (`NAMING_*`) as the stable finding identifiers
- map `code` to canonical `ruleId` for suite-wide contracts and future slice alignment
- canonical contract reference: [`ValidatorRuleIds-Contract.md`](./ValidatorRuleIds-Contract.md)

Report object includes (canonical current contract for naming slice output):

- `mode`
- `validatorId`
- `toolVersion` (plus transitional `validatorVersion` alias)
- `sourceSnapshot`
- `startedAt` / `endedAt` / `durationMs`
- `scope`
- `totalFilesScanned`
- `filters`
- `scopeSummary`
- `scopeContract`
- summary count objects (`counts`, `codeCounts`, `specialCaseTypeCounts`, `warningRoleStatusCounts`, `warningRoleCategoryCounts`, `familyRootCounts`, `familySubgroupCounts`, `semanticFamilyCounts`)
- `findings`

When `--config=<path>` is supplied, report metadata may include:

- `configDigest`

Registry provenance is always emitted (lifecycle spec §11):

- `registrySet`: set-level lifecycle facts for the run (`activeSet`, `customExists`, `customDiffers`, optional `basedOn` / `builtinDriftSinceBaseline`, `orphanRegistries`, `customIssues`, `resolvedSetDigest`)
- `registryProvenance`: `{ [registryId]: { source, digest } }` for every Naming registry
- transitional, deprecated for one transition: `registryState` and `registrySource` (both equal `registrySet.activeSet`) and `registryDigests` (`builtin`, `custom`, `resolved`; `custom` equals `builtin` when no valid Custom set exists)

### Semantic-family report surfaces (current emitted behavior)

Current naming runtime now emits bounded naming-owned semantic-family report surfaces in two layers:

- per-file derived details in `finding.details` when the semantic-name shape supports deterministic semantic-family interpretation, currently including `semanticTokens`, `semanticFamily`, `familyRoot`, `familySubgroup`, optional `ambiguityFlags`, optional `splitFamilyFlags`, and run-scoped `relatedSemanticNames` when another same-family peer is observed in the run
- run-level aggregate naming observations in the report envelope: `familyRootCounts`, `familySubgroupCounts`, and `semanticFamilyCounts`

Aggregate inclusion rule (explicit current runtime behavior):

- `familyRootCounts` uses canonical root evidence only: findings must be classified as `canonical` and carry naming-derived `semanticName` plus `familyRoot`
- `familySubgroupCounts`, `semanticFamilyCounts`, `relatedSemanticNames`, and split-family observation markers require singular family evidence: findings must be `canonical`, carry `semanticName` + `semanticFamily` + `familyRoot`, and must not carry the non-singular boundary marker `ambiguityFlags: ["family-boundary-heuristic"]`
- invalid, deprecated, missing-role, special-case, or other non-canonical findings never contribute semantic-family aggregates even if a caller manually injects similar-looking fields into `details`
- this keeps family-root observation available while preventing heuristic/non-singular family assignments from inflating family/subgroup peer evidence

Marker semantics (bounded, observational, non-policy):

- `ambiguityFlags` mark bounded cases where current deterministic interpretation required a heuristic family boundary choice; current runtime emits `family-boundary-heuristic` for connector-free semantic names with four or more tokens
- `splitFamilyFlags` mark bounded run-scoped divergence where one observed `familyRoot` maps to multiple observed `semanticFamily` values; current runtime emits `family-root-observed-multiple-families`
- `relatedSemanticNames` is retained and now means same-`semanticFamily` peer semantic names observed in the current run's singular canonical evidence set, sorted deterministically; it is not a registry declaration or a generic semantic-relatedness engine

Boundary clarifications:

- these are naming-owned observed report surfaces, not shared registry declarations
- aggregate counts represent what a naming run observed after canonical-evidence inclusion; they are not policy truth by themselves
- current runtime only emits these derived details when the semantic-name shape supports bounded deterministic interpretation; it does not force every filename to have family outputs
- tree may consume these naming-owned emitted surfaces through a bounded prepared-input bridge and must not re-derive semantic-family semantics from filenames locally
- later custom-registry work may review recurring observations as candidate evidence for additions, overlays, or pinning, but registry truth must still be declared through a separate policy/customization lane

### Naming→Tree semantic-family bridge contract (bounded cross-slice consumption)

Naming remains the sole owner of semantic-family derivation and validity interpretation. Tree may consume naming-emitted semantic-family evidence only through a bounded prepared-input projection, not by reading arbitrary naming runtime internals.

Canonical ownership split:

- naming owns semantic interpretation (`semanticName`, `familyRoot`, `semanticFamily`, optional `familySubgroup`, optional ambiguity/split markers) and naming-validity judgments
- tree owns structural advisories and recommendations derived from prepared structural + naming-owned evidence
- tree must not re-parse semantic names, infer family roots, or reproduce naming validity checks (`missing role`, `bad semantic case`, `deprecated role`, `role-hyphen ambiguity`)

Prepared bridge projection (small explicit surface):

- `path` (normalized repo-relative path)
- `semanticName`
- `familyRoot`
- `semanticFamily`
- optional `familySubgroup`
- optional `ambiguityFlags`
- optional `splitFamilyFlags`

This bridge is an intentionally narrow projection for advisory consumption. It is not a generic "pass the full naming report to tree" contract.

Additive occurrence bridge staging path (current implementation reality):

- naming can produce a versioned `naming-occurrence-bridge.v1` payload when a caller supplies an addressed occurrence namespace
- the occurrence bridge is produced from the existing path-keyed semantic-family projection and address-attaches observations only when namespace identifiers and matching occurrence identity are present
- missing or invalid namespace state remains visible through occurrence bridge diagnostics and produces empty address-attached observations for invalid namespace input
- the occurrence bridge preserves the current path-keyed compatibility field and does not carry tree-owned conclusion fields such as semantic-home, structural-home, folder-kind, placement, scatter, cluster, or drift conclusions
- tree consumption remains on the current path-keyed semantic-family bridge until a separate tree consumption slice changes that behavior
- naming may also project explicit folder-only `folder-semantic-structural-composition` observations when an addressed folder occurrence matches a Naming-owned folder-composition registry pattern; this current runtime truth is intentionally narrow and supplies `semanticQualifier`, `structuralRoleToken`, `folderCompositionKind`, token order, qualification, confidence, and provenance without Tree re-parsing the folder name
- `folder-semantic-structural-composition` observations are relationship input only; their `semanticQualifier`, `semanticName`, `semanticFamily`, and `familyRoot` fields do not assert semantic-home truth for the mixed folder occurrence
- naming may project separate explicit `folder-semantic-context` observations for supported ancestor folder occurrences; Tree may consume these only after Addressing attaches occurrence identity and must not replace them with raw ancestor folder names or path segments
- file occurrences with similar basenames are outside this folder-composition projection and must not receive composition observations
- a separately versioned `namingSemanticEvidenceEnrichment` section (`naming-semantic-evidence-enrichment.v1`) is contract-approved to carry `semanticTokens` and the role-fact group `role`, `roleCategory`, `roleStatus` for file observations (the cross-cutting Naming bridge occurrence identity contract, §4.4, §4.5 and §6.2; calculogic-validator#84). Current implementation reality since calculogic-validator#87: the Naming occurrence-bridge path emits it when a caller supplies an addressed occurrence namespace. Since calculogic-validator#95 the bridge payload Tree wiring builds internally on the runner path also carries it, built from the N1 source the runner stages, and Tree validates it at intake; no Tree finding or evidence model reads it yet. It is produced from a separate Naming-owned projection, so the prepared bridge projection fields listed above are unchanged by it
- a separately versioned `namingFolderLabelObservations` section (`naming-folder-label-observation.v1`) is contract-approved to describe each addressed folder's label as context-free lexical material: a parse outcome, label tokens and a lexical label root, or not-parsed reasons (the cross-cutting Naming bridge occurrence identity contract, §4.6 and §6.3, and the Naming semantic interpretation spec §13; calculogic-validator#89). Current implementation reality since calculogic-validator#91: the Naming occurrence-bridge path emits it when a caller supplies an addressed occurrence namespace. Since calculogic-validator#95 the bridge payload Tree wiring builds internally on the runner path also carries it, built with the folder-label interpreter the runner stages, and Tree validates it at intake; no Tree finding or evidence model reads it yet. It applies no filename family heuristic, emits no semantic family for folders, and asserts no semantic-home or ownership conclusion
- a separately versioned `namingTokenLexicalIdentities` section (`naming-token-lexical-identity.v1`) is contract-approved to present the Linguistic Foundation's lexical resolution of each token Naming supplies in the two sections above, under the run's active language profile (the cross-cutting Naming bridge occurrence identity contract, §4.7 and §6.4; calculogic-validator#150). Current implementation reality since calculogic-validator#150: the Naming occurrence-bridge path emits it when the run has an active language profile (validator config `linguisticProfile`), including in the bridge payload Tree wiring builds. Naming owns its production through a Naming projection invoked by the bridge payload producer, whose only lexical operation is the foundation's resolution of each supplied token; lexeme identity stays the foundation's. No Tree finding or evidence model reads it

Current runner production path (shipped behavior):

- the shared suite runner stages naming before tree whenever tree is selected in the run
- naming-owned projection is prepared from naming findings through a dedicated naming-owned bridge projection helper
- tree receives only Naming-owned staging values through tree wiring: `namingSemanticFamilyBridge.observations[]`, the semantic-evidence enrichment source records, and a folder-label interpreter; tree never receives raw naming runtime internals from runner staging
- `validate:naming` remains naming-only output
- `validate:tree` and `validate:all` now automatically include naming-produced bridge evidence for tree advisories through the shared runner path
- current implementation reality since calculogic-validator#95 (Tree slice spec "Folder-level semantic-home evidence, Stage 1", S1.1): the Naming-owned staging function `prepareNamingTreeStagingInputs` gives the runner the semantic-family bridge and the semantic-evidence enrichment source records, both prepared when it runs, and a folder-label interpreter bound to the case rules of the run's `registryResolution`, resolved on the interpreter's first call; the runner transports them unchanged, and Tree wiring passes the last two to the Naming-owned bridge payload producer. Naming remains the only producer and interpreter of both sections

### Special-case subtype metadata

V0.1.2 keeps top-level classification `allowed-special-case` and includes deterministic subtype metadata in `details.specialCaseType`:

- `ecosystem-required`: `package.json`, `package-lock.json`, `tsconfig*.json`, `vite.config.*`, `eslint.config.*`
- `barrel`: `index.ts`, `index.tsx`
- `test-convention`: `*.test.*`, `*.spec.*`
- `ambient-declaration`: `*.d.ts`
- `conventional-doc`: `README.md`

### Deprecated role metadata

When a canonical-like parse resolves to a known deprecated role (currently `view`):

- classification remains `invalid-ambiguous`
- code is `NAMING_DEPRECATED_ROLE`
- `details` includes parsed filename metadata plus:
  - `roleStatus: "deprecated"`
  - `roleCategory: "deprecated"`
  - optional `deprecationNote`
- validator does not auto-map deprecated role to modern roles (manual migration required)

## Finding / Error Codes (V0.1.2 current runtime set)

- `NAMING_CANONICAL`
- `NAMING_ALLOWED_SPECIAL_CASE`
- `NAMING_LEGACY_EXCEPTION`
- `NAMING_MISSING_ROLE`
- `NAMING_UNKNOWN_ROLE`
- `NAMING_DEPRECATED_ROLE`
- `NAMING_BAD_SEMANTIC_CASE`
- `NAMING_ROLE_HYPHEN_AMBIGUITY`

## Rollout Modes

Mode semantics are centralized in the suite-wide matrix in [`ValidatorSuite-Contracts-And-Modes.md`](./ValidatorSuite-Contracts-And-Modes.md).

Naming V0.1.7 currently implements:

- `report` only (slice behavior)
  - emits findings and summary deterministically before any enforcement/fix behavior
  - exit code is policy-driven in current implementation:
    - exit `2` when any finding has `severity="warn"`
    - when no warnings exist, `--strict` exits `1` when any finding has `classification="legacy-exception"`
    - otherwise exit `0`
  - invalid CLI usage (e.g., unknown `--scope`) exits `1`

`--strict` in this naming slice is an exit-policy modifier, not a separate detection mode. See [`ValidatorSuite-Contracts-And-Modes.md`](./ValidatorSuite-Contracts-And-Modes.md) for canonical policy framing.
When both CLI and config are present, CLI `--strict` has precedence for strict-exit resolution. Config-only strict exit is currently `strictExit=true` with no CLI `--strict` required.

Suite policy options are shared contracts but deferred for naming implementation:

- `soft-fail`
- `hard-fail`
- `correct`
- `replace`

## Allowed Special-Case Handling Rules

V0.1.2 recognizes these special cases:

- barrel files: `index.ts`, `index.tsx`
- framework/tool required names:
  - `package.json`
  - `package-lock.json`
  - `tsconfig*.json`
  - `vite.config.*`
  - `eslint.config.*`
- test files: `*.test.*`, `*.spec.*`
- ambient declarations: `*.d.ts`
- conventional docs: `README.md`

## Legacy Exception Handling Rules

For incremental adoption, V0.1.2 classifies non-canonical in-scope files as `legacy-exception` when they do not clearly claim canonical syntax.

A file is `invalid-ambiguous` instead of `legacy-exception` when it presents canonical intent but violates contract deterministically, including:

- missing-role candidate detection is bounded by normalized registry-backed patterns:
  - two-dot-segment form: `<semantic>.<ext>`
  - compound extension form: `<semantic>.module.css` (reported extension remains `module.css`)
- unknown role segment in canonical position
- deprecated role segment in canonical position
- semantic-name casing violation in canonical position
- hyphen-appended role ambiguity

## Determinism Requirements

- normalize path separators to `/`
- scope profile include sets are explicit
- deduplicate overlapping inclusions before classification
- sort findings by normalized path ascending
- stable classification and code assignment per filename
- deterministic summary breakdown ordering
- same scope + same repository state => identical counts and ordering

## Summary / Reporting Expectations by Scope

- `repo`: full baseline for complete repository migration visibility
- `app`: app-focused baseline to reduce non-app noise
- `docs`: docs-focused baseline for documentation naming profile visibility
- `validator`: validator-focused baseline for validator package and scripts
- `system`: root-tooling baseline for system-level configuration files

## Non-Goals (V0.1.2)

- changed-files mode (deferred)
- no automatic rename suggestions beyond optional textual hints
- no repository-wide rename migration
- no automatic suppression generation
- no cross-file semantic validation
- no role taxonomy expansion for `provider`/`catalog`/`ids`/`anchor` in this slice
- no surface-aware role validity enforcement yet (category↔surface matrix remains governance-only in this slice)
