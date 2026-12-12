# Validator Report Schema (V0.1)

## 1) Purpose and Scope (Canonical)

This document is the **canonical current contract** for Calculogic Validator report JSON structure.

It defines both envelopes emitted in current runtime:

- **Slice Report** (single-slice CLI output, currently `validate:naming`)
- **Runner Report** (runner/composed output, currently `validate:all` and `validate:tree`)

## 2) Terms

- **Report Envelope**: top-level JSON object emitted by a validator command.
- **Slice**: one validator domain/module (for example `naming`, `tree-structure-advisor`).
- **Runner**: orchestrator that executes one or more slices and emits a multi-slice report.
- **Finding**: one deterministic diagnostic record produced by a slice.
- **Summary**: deterministic aggregate counts and rollups for findings.
- **SourceSnapshot**: reproducibility metadata about scanned source state.
- **Config Digest**: stable digest of resolved config used for the run.

## 3) Canonical current contract: SourceSnapshot

`sourceSnapshot` is target-context/reproducibility metadata for both Slice Reports and Runner Reports.

Current `sourceSnapshot` object fields:

- `source` (string; required when `sourceSnapshot` is emitted; current value: `"fs"`)
- `repositoryRoot` (string; optional): absolute filesystem path of the repository root / analyzed target root used to construct the source snapshot for this report. Current CLI/runtime report paths supply `cwd` to source-snapshot construction, so direct Naming CLI reports and runner reports currently emit this field. Lower-level callers that omit `cwd` may receive a snapshot without it. For installed package consumers, this identifies the consumer host repository being analyzed. It is machine-specific absolute-path metadata and is not a stable cross-machine identifier. It is not a repo-relative source path, validator package installation path, package-development-root declaration, semantic scope field, or replacement for `gitRef` / `gitHeadSha`.
- `gitRef` (string; optional; current value when available: `"HEAD"`)
- `gitHeadSha` (string; optional; emitted when git metadata is available)
- `diagnostics` (object; optional; emitted when git status diagnostics are available)
  - `diagnostics.isDirty` (boolean; required when `diagnostics` is emitted)
  - `diagnostics.changedCount` (number; required when `diagnostics` is emitted)
  - `diagnostics.untrackedCount` (number; required when `diagnostics` is emitted)

## 4) Canonical current contract: Slice Report Envelope

Current naming CLI output includes:

### Required fields (current implementation)

- `mode` (string; current value: `"report"`)
- `validatorId` (string; naming value: `"naming"`)
- `toolVersion` (string)
- `sourceSnapshot` (object)
- `startedAt` (ISO-8601 datetime string)
- `endedAt` (ISO-8601 datetime string)
- `durationMs` (number)
- `scope` (string)
- `totalFilesScanned` (number)
- `filters` (object)
- `scopeSummary` (object)
- `scopeContract` (object)
- `counts` (object; classification-bucket counts)
- `codeCounts` (object)
- `specialCaseTypeCounts` (object)
- `warningRoleStatusCounts` (object)
- `warningRoleCategoryCounts` (object)
- `familyRootCounts` (object; naming-observed derived family-root counts for this run)
- `familySubgroupCounts` (object; naming-observed derived family-subgroup counts for this run)
- `semanticFamilyCounts` (object; naming-observed derived semantic-family counts for this run)
- `findings` (array)

### Optional / transitional fields

- `validatorVersion` (string; currently emitted alongside `toolVersion`)
- `configDigest` (string; emitted when config is supplied)
- `scopeExclusions` (array; emitted only when at least one nested entry was excluded by suite-owned nested-entry membership, #56): `[{ path, reason }]`, sorted like selected paths, at most one record per path. `path` is the entry's repo-relative lexical path; `reason` is `escaping-symlink`, `unresolvable-symlink`, `directory-symlink` or `non-regular-entry`. It never carries a symlink destination, a resolved or absolute path, or file content, and it does not affect findings, counts or exit policy. Contract: `ValidatorSuite-Contracts-And-Modes.md` §6.6
- `artifactDeclarations` (array; calculogic-validator#225; emitted only when the run's config holds at least one artifact declaration, validator config spec §11): one record per declaration, sorted by `path` in UTF-16 code-unit order, whatever the declaration covers. Contract: `ValidatorSuite-Contracts-And-Modes.md` §6.6.1.

  | Field | Meaning |
  |---|---|
  | `path`, `origin` | The normalized declaration |
  | `evaluated` (boolean) | The slice's applicability policy for this origin. It states the policy; it does not state that any path was encountered, evaluated or left out |
  | `matchedPaths` (number) | The number of paths in the slice's selected population for this run that the declaration covers: after scope, nested-entry membership, the slice's walk exclusions, its candidate policy (Naming) and target selection, and before origin applicability. When `evaluated` is `false`, these are the paths the run left out of the evaluated population because of the declaration |
  | `topLevelFolder` (Tree only; emitted only as `true`) | Tree's top-level folder scan, which runs at scope `repo`, found this declared directory and omitted it |

  `matchedPaths: 0` states only that no path in that population was covered. It does not establish that the declared path is absent: the path may lie outside the scope or target, be skipped by a walk exclusion or the candidate policy, or be a symlink the walk does not follow. There are no per-file records. The field is kept apart from `scopeExclusions`, which it never changes, and it creates no finding. A config with `"artifacts": []` emits no field.
- `registrySet` (object; set-level registry lifecycle facts for the run: `activeSet`, `customExists`, `customDiffers`, optional `basedOn` and `builtinDriftSinceBaseline`, `orphanRegistries`, `customIssues`, `resolvedSetDigest`, `bridgeCompatibility`). `bridgeCompatibility` is the cross-slice compatibility of the run's resolved set (`set`, and per declared bridge `state` `compatible`, `gaps` or `unavailable`). `compatible` means the resolved registries agree on the bridge's vocabulary, not that any occurrence was interpreted; `unavailable` (including a side whose slice's validation was skipped, `not-validated`) is never compatibility.
- `registryProvenance` (object; `{ [registryId]: { source, digest } }` for every Naming registry)
- `registryState` (`"builtin" | "custom"`; derived, deprecated: equals `registrySet.activeSet`)
- `registrySource` (`"builtin" | "custom"`; derived, deprecated: equals `registrySet.activeSet`; the `config` value is retired)
- `registryDigests` (object `{ builtin, custom, resolved }`; derived, deprecated; `custom` equals `builtin` when no valid Custom set exists)

`registrySet` and `registryProvenance` are emitted from #41 slice 2. `registryState`, `registrySource` and `registryDigests` stay for one transition as fields derived from them.

`linguisticProfile` (object `{ profileId, profileVersion, lexiconDigest }`; calculogic-validator#150): present only in a report whose run has an active language profile (validator config spec §10), and absent otherwise, so a run without a selection keeps its exact report bytes.
Contract: `doc/ValidatorSpecs/suite-owned/registry-lifecycle-builtin-custom.spec.md` §11.

Slice-specific note (current naming emitted behavior):

- Naming now emits bounded semantic-family-derived per-file details inside `finding.details` when the semantic-name shape supports deterministic derivation. Current derived fields include `semanticTokens`, `semanticFamily`, `familyRoot`, `familySubgroup`, optional `ambiguityFlags`, optional `splitFamilyFlags`, and run-scoped `relatedSemanticNames` when observed.
- `relatedSemanticNames` means same-`semanticFamily` peer semantic names observed in the current run's singular canonical semantic-family evidence set; it is intentionally narrower than generic semantic relatedness.
- Naming now also emits `familyRootCounts`, `familySubgroupCounts`, and `semanticFamilyCounts` at the slice-report top level.
- Aggregate inclusion is explicit and tiered: `familyRootCounts` only uses `canonical` findings with naming-derived `semanticName` + `familyRoot`, while `familySubgroupCounts` and `semanticFamilyCounts` only use singular family evidence (`canonical` + `semanticName` + `semanticFamily` + `familyRoot` and no `family-boundary-heuristic` ambiguity marker).
- These aggregate fields and per-file markers are report observations rather than automatic registry/policy declarations.

## 5) Canonical current contract: Runner Report Envelope

Current runner output includes:

### Required fields

- `version` (string; current value from `CALCULOGIC_VALIDATOR_REPORT_VERSION`, currently `"0.1.0"`)
- `mode` (string; current value: `"report"`)
- `validatorId` (string; `"runner"`)
- `sourceSnapshot` (object)
- `startedAt` (ISO-8601 datetime string)
- `endedAt` (ISO-8601 datetime string)
- `durationMs` (number)
- `validators` (array of runner validator entries)

### Optional fields

- `scope` (string; emitted when scope is provided)
- `toolVersion` (string)
- `validatorVersion` (string; transitional/current compatibility field)
- `configDigest` (string)
- `registrySet` (object; same shape as the slice envelope field, §4)
- `registryProvenance` (object; `{ [registryId]: { source, digest } }` for the suite-core registries, `suite/exit-policy` and `suite/scope-profiles`)

`registrySet` and `registryProvenance` are emitted from #41 slice 2. Contract: `doc/ValidatorSpecs/suite-owned/registry-lifecycle-builtin-custom.spec.md` §11.

`linguisticProfile` (calculogic-validator#150): the same shape and presence rule as the slice envelope field (§4).

## 6) Canonical current contract: Runner `validators[]` Entry

Each entry includes:

- `id` (string; registry id)
- `validatorId` (string; slice id)
- `description` (string)
- `scope` (string)
- `totalFilesScanned` (number)
- `findings` (array)

Entry-level optional fields:

- `counts` (object)
- `meta` (object)
  - `meta.filters` (object; present when target filtering is active)
  - `meta.scopeExclusions` (array; present only when the slice's collection excluded at least one nested entry: the same records as the slice envelope's `scopeExclusions`, §4, for that slice's own collection and candidate policy)
  - `meta.artifactDeclarations` (array; present only when the run's config holds at least one artifact declaration: the same records as the slice envelope's `artifactDeclarations`, §4, computed on that slice's own selected population and applicability policy; Tree's records may carry `topLevelFolder`; calculogic-validator#225)
  - `meta.registry` (object; present when slice exposes registry metadata)
  - `meta.registryProvenance` (object; the slice's own registries, `{ [registryId]: { source, digest } }`; Naming from #41 slice 2, Tree from #41 slice 3)
  - `meta.semanticHomeReasoning` (object; Tree only, present when Tree prepared Semantic Home reasoning: `{ status, reason?, conformance, conformanceBinding?, registry?, governedCodes }`, Tree spec S2.12 B6; calculogic-validator#102)

Runner currently passes through deterministic slice summary fields in addition to `counts` (for example naming `codeCounts`, `familyRootCounts`, `familySubgroupCounts`, `semanticFamilyCounts`, and tree `codeCounts`).

## 7) Canonical current contract: Finding Object Baseline

Suite-wide minimum finding baseline in current runtime:

- `severity` (`info` | `warn`)
- `path` (normalized repo-relative path with `/` separators)
- `message` (string)
- `classification` (string)
- `ruleRef` (string)

Current/transitional identifier mapping:

- Naming and tree currently emit `code` as the stable finding identifier.
- Canonical suite rule-id authority remains `ValidatorRuleIds-Contract.md`.
- `ruleId` is deferred/planning for report payload migration; until then `code` is the current emitted identifier.

Optional fields currently emitted by slices:

- `details` (object)
- `suggestedFix` (string; naming policy metadata)

## 8) Determinism Rules (Canonical)

- Normalize reported file paths to `/` separators.
- Keep selected path sets deterministic via sort/dedupe before classification.
- Sort finding arrays deterministically in slice runtime output.
- Sort aggregate summary object keys deterministically where runtime emits sorted breakdowns.
- Same inputs + same resolved config => identical report payload.

## 9) Transitional/current mapping notes

- `validatorVersion` is a compatibility alias currently emitted alongside `toolVersion`.
- Runner and slice reports use `configDigest`; any `configFingerprint` wording is deferred/planning only.
- Fix-plan output fields (`suggestedFix[]`, `appliedFix[]` at envelope level) are deferred/planning only and are not part of the current emitted envelope.

## 10) Current generated examples (illustrative)

Classification: **Illustrative**

Current-runtime report examples are generated from live validator entrypoints and checked in to the Validator repository (they are not included in the installed package) at:

- `test/fixtures/report-examples/validate-naming.system.report.example.json`
- `test/fixtures/report-examples/validate-all.system.naming.report.example.json`

Refresh workflow (from this repository's root):

```bash
npm run report:examples:validator
```

`--out-dir=<path>` writes the examples somewhere else instead, for example `npm run report:examples:validator -- --out-dir=/tmp/examples`. The command prints `Wrote 2 report examples to <directory>` on success.

Normalization policy for these examples is intentionally bounded for deterministic repo artifacts:

- normalize `startedAt`, `endedAt`, and `durationMs`
- normalize `sourceSnapshot.repositoryRoot` because it is machine-specific absolute-path metadata
- normalize `sourceSnapshot.gitHeadSha`
- normalize `sourceSnapshot.diagnostics` dirty/changed counters

Contract-significant fields remain runtime-faithful (for example `mode`, `validatorId`, `toolVersion`/`validatorVersion`, summary and findings structures).
