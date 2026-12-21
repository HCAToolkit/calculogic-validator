# Validator Config Spec (V0.1)

Status: **Canonical**

## Report-only note (current behavior)

The naming validator remains **report-first** for detection and findings emission. Supplying validator config adds report metadata (`configDigest`) and may enable strict exit semantics via `strictExit`. It does **not** enable fix execution or broader mode selection.

## Registry records are not configuration (Issue #41)

Configuration never carries registry records (`doc/ValidatorSpecs/suite-owned/registry-lifecycle-builtin-custom.spec.md` §10). Registry customization lives in the consumer's complete Custom registry set (`calculogic-validator-registry init-custom`, then edit `.calculogic/registries/custom/`).

#41 slice 2 retired Naming's record-carrying config surfaces. There is no overlay compatibility bridge:
- `naming.roles.add` and `naming.reportableExtensions.add`: edit Naming's roles, category-role-perspective and reportable-extensions registries in the Custom set instead;
- the hard-coded role `category` enum: categories are validated against the resolved registry set;
- `naming.caseRules`: edit Naming's case-rules registry in the Custom set instead.

A config that still contains a `naming` key is rejected (§8).

## 1) Purpose

This spec defines the canonical validator config contract for current suite runtime behavior: a strict, deterministic run input that controls strict exit semantics and makes reports reproducible through `configDigest`.

## 2) Versioning

- Required field: `version`
- Required value: `"0.1"`
- Contract source: `VALIDATOR_CONFIG_VERSION` in `src/core/config/validator-config.contracts.mjs`

Any other version value is invalid.

## 3) Schema

Canonical JSON Schema file:

- `src/validator-config.schema.json`, relative to the Validator package root. In a consuming repository it is installed at `node_modules/@calculogic/validator/src/validator-config.schema.json`.

Schema and runtime validation are aligned:

- Unknown keys are rejected.
- Root `$schema` is allowed as an editor/tooling hint and is ignored by runtime normalization.

## 4) Allowed keys (current)

Allowed root keys:

- `version` (required, const `"0.1"`)
- `$schema` (optional string hint)
- `strictExit` (optional boolean; enables strict exit semantics)
- `linguisticProfile` (optional object `{ profileId, profileVersion? }`; selects the run's language profile, §10)
- `artifacts` (optional array of `{ path, origin }`; declares locally materialized artifacts, §11)

## 5) Strictness rules

- Unknown root keys are rejected.
- A `naming` key is rejected with a notice naming the Custom registry set as the customization path (§ "Registry records are not configuration").
- Root `$schema` is explicitly allowed as a hint key and is not retained in normalized config output.

## 6) Normalization rules (deterministic)

Runtime loading returns normalized config with deterministic shaping:

- Output always sets `version: "0.1"`.
- `strictExit` is retained only when provided.
- `linguisticProfile` is retained only when provided, with `profileVersion` only when provided (§10.3).
- `artifacts` is retained when provided, an empty array included, with its declarations sorted by `path` (§11.4).

## 7) Registry inputs

Config does not shape registry inputs. Each run resolves the active registry set once through the suite registry lifecycle and every slice reads that resolved set (lifecycle spec §6, §10).

## 8) CLI consumption (current implementation policy)

Config flag (exact form):

- `--config=<path>`

Current failure modes when config is supplied (each stops the run with no report, stderr output and exit code 1):

- cannot read file → error
- cannot parse JSON → error
- invalid config shape/content, including a retired `naming` surface → error

Current runtime support boundaries:

- `validate:naming`, `validate:all` and `validate:tree` load, validate and normalize config through the same contract.

When a valid config is supplied, emitted reports may include:

- `configDigest`

Strict-exit resolution uses existing exit-policy semantics:

- Effective strictness is `true` when CLI `--strict` is present.
- Otherwise, effective strictness is `true` when `config.strictExit === true`.
- Otherwise, effective strictness is `false`.
- Report JSON is emitted before exit code is derived/applied.

## 9) Valid examples

The examples show a config file at the root of a consuming repository that has installed `@calculogic/validator`, so `$schema` points into `node_modules`. In a config file inside this Validator repository, use `"$schema": "./src/validator-config.schema.json"` instead. `$schema` is an editor hint only; the runtime ignores it.

### 9.1 Minimal

```json
{
  "version": "0.1"
}
```

### 9.2 Strict exit via config

```json
{
  "$schema": "./node_modules/@calculogic/validator/src/validator-config.schema.json",
  "version": "0.1",
  "strictExit": true
}
```

## 10) Linguistic profile selection (calculogic-validator#150)

Contract-approved by the #150 contract slice; current runtime since its implementation slice. The schema file declares the key, the config loader runs stage 1 (§10.4), and every CLI runs stage 2 before any report is built.

### 10.1 Key

- `linguisticProfile` (optional object): `{ profileId, profileVersion? }`.
  - `profileId`: non-empty string, the language profile to activate for the run.
  - `profileVersion`: optional non-empty string. It pins the profile version; when it is absent, the registered version is used.
  - No other field is allowed.
- It is the run-level source of the Linguistic Foundation's explicit profile selection (Linguistic Foundation shared contract §5.3, calculogic-validator#146). It is the only way a run activates a profile. Nothing is inferred from the environment, the locale or the repository. With the key absent, no profile is active.

### 10.2 Purpose amendment

This is the first config key that shapes evidence: it decides which lexical identities the Naming bridge carries to Tree. The run stays report-first. The key adds no fix execution, mode selection, registry record or finding policy, and it changes no finding by itself.

### 10.3 `configDigest`

- `configDigest` covers the normalized config, so a config carrying `linguisticProfile` has a different `configDigest` from the same config without it. That change is expected and permitted.
- An equivalent run without a selection (no config, or a config without the key) is byte-identical to the same run before this key existed, `configDigest` included.
- Normalization keeps `linguisticProfile` only when provided, with `profileVersion` only when provided.

### 10.4 Validation and selection failures

Validation has two stages, in this order.

1. **Schema validation** checks the key's shape: an object with a non-empty string `profileId`, an optional non-empty string `profileVersion`, and no other field. It runs before any profile is resolved.
2. **Profile resolution** applies the well-formed selection to the registered profiles. The Linguistic Foundation decides whether the selection is valid and supplies the problem classification. The suite decides what that classification does to the run.

An explicitly requested evidence source never silently becomes optional, so every failure in either stage stops the run:

| Situation | Behavior |
|---|---|
| No `linguisticProfile` | Normal run; existing behavior preserved, including report bytes and `configDigest` |
| Malformed `linguisticProfile` (stage 1) | Stop: stderr diagnostic, exit code 1, no report |
| Well-formed, unregistered profile (stage 2) | Stop with `profile-not-registered`: stderr diagnostic, exit code 1, no report |
| Well-formed, version mismatch (stage 2) | Stop with `profile-version-mismatch`: stderr diagnostic, exit code 1, no report |
| Valid, registered profile | Continue with that profile active |
| Profile active, a token resolves `unknown` | Continue; `unknown` is a valid lexical evidence status, not a failure |

- **Diagnostics are actionable.** Every stopping diagnostic names the requested `profileId` and, when one was pinned, the requested `profileVersion`, together with the problem.
- **Same behavior in every CLI.** `validate:naming`, `validate:tree` and `validate:all` load the key through this contract and behave identically in every case above, including the order of the two stages. This holds even where a CLI's own output does not carry lexical evidence.
- A stage-1 failure is the same failure mode as any other invalid config content (§8).

## 11) Artifact declarations (calculogic-validator#225)

Current runtime. Adopted with SD1–SD8 on #225; design record: the validation-scope proposal merged through calculogic-validator#226. What declarations do in a run, and who owns which part, is the suite contract's §6.6.1 (`ValidatorSuite-Contracts-And-Modes.md`).

### 11.1 Key

```json
{
  "version": "0.1",
  "artifacts": [
    { "path": "dist", "origin": "generated" },
    { "path": "public/mediapipe-wasm", "origin": "generated" }
  ]
}
```

- `artifacts` (optional array): artifact declarations. Each is an object with exactly `path` and `origin`; any other field is rejected, so later fields are added only by contract amendment.
- A declaration states a repository fact. It is not a scope rule, an exclusion, a registry record or a finding policy, and it creates no finding.
- Declarations apply only to runs that pass `--config`. Nothing is inferred: Git tracking, `.gitignore`, folder-name heuristics and consumer-specific roots are never used as declarations.

### 11.2 Path rules

Every rule is checked when the config is loaded.

| Case | Rule |
|---|---|
| Form | Repository-relative, `/`-separated segments; at least one segment |
| Rejected forms | Empty string; absolute paths (leading `/`); Windows forms (`\`, drive letters such as `C:`, UNC `//`); `.` or `..` segments; empty segments (`a//b`); a trailing `/`; leading or trailing whitespace |
| Pattern characters | `*`, `?`, `[`, `]`, `{` and `}` are rejected. There is no glob matching |
| Normalization | None beyond the checks above: the declared string is the path |
| Case | Case-sensitive. A declaration matches only the spelling the walk collected |
| Segment boundaries | A declaration covers the path itself and paths under it by whole segments: `dist` covers `dist/a.js`, never `dist-old` or `distribution/x` |
| Files and directories | A declaration may name a file or a directory; a directory covers every descendant |
| Absent paths | Valid. Generated output is often absent in a fresh clone |
| Duplicates and overlaps | Rejected: no two declarations name the same path, and no declaration lies under another. The check compares declared strings by segments and needs no file system |

### 11.3 Origin vocabulary

- `generated` is the only value. It describes how the artifact is materialized at the declared repository location: produced or copied there by a tool or script, rather than written there by hand. It covers build output and files copied into place from an installed package.
- It does not establish who created the original content, the upstream source, content ownership or the artifact's semantic responsibility.
- Another value, or a field recording a producer or upstream source, is added only by contract amendment, after its meaning is investigated. A need that does not describe materialization becomes its own field, not a value of `origin`.

### 11.4 Normalization and `configDigest`

- Each declaration keeps exactly `path` and `origin`, and the declarations are sorted by `path`.
- **Sort order.** Paths are compared as strings of UTF-16 code units (JavaScript's `<`): locale-independent and case-sensitive. This rule applies to artifact declarations only; other orderings in the Validator are unchanged.
- **Digest.** `configDigest` keeps its contract: a digest of the normalized config. Two configs that differ only in declaration order normalize identically, so their digests and reports are identical. The digest computation, and its array-order behavior for any other key, are unchanged.
- **Absent versus empty.** Without the key, behavior and reports are exactly as before the key existed, `configDigest` included. `"artifacts": []` is valid and semantically the same as no declarations: findings, counts, addresses, evidence and report fields are identical and no `artifactDeclarations` field is emitted. The empty array is retained in the normalized config (§6), so `configDigest` differs from a config without the key.

### 11.5 Validation failures

An invalid `artifacts` value is invalid config (§8): stderr diagnostic, exit code 1, no report, in `validate:naming`, `validate:tree` and `validate:all` alike. Each diagnostic names the declaration by index and, where it is a string, its path, together with the rule it breaks; an overlap names both paths.

