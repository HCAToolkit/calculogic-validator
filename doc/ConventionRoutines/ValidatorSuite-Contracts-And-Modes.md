# Validator Suite Contracts and Modes

Status labeling note for this document:

- **Canonical** sections are current suite contract behavior/boundary.
- **Current implementation policy** sections describe currently shipped runtime policy.
- Any explicit future wording is planning guidance only and does not imply currently shipped behavior.

## 1) Identity and Vocabulary (Canonical)

Calculogic Validator is a modular, configurable, policy-driven validator suite. **Current implementation policy** is report-mode execution with policy-derived exit behavior. Shared suite mode vocabulary also includes deferred policy/fix modes (`soft-fail`, `hard-fail`, `correct`, `replace`) as canonical contract terms, but those modes are not yet implemented as executable runtime modes.

Canonical terms:

- **Modular**: the suite is slice-based (for example naming, tree, structural-addressing), and slices can evolve independently while sharing common contracts.
- **Configurable / customizable**: adopters can tune resolved config profiles, scope roots, registries, thresholds, and allowlists without changing the core suite model.
- **Extensible / pluggable**: new validator slices and rules can be added through registry/runner composition without rewriting existing slices.
- **Policy-driven**: mode/policy controls exit behavior and optional fix-plan execution; mode does not redefine what is detected.
- **Report-first**: every slice defaults to `report`, producing deterministic findings output before any enforcement or fix behavior is enabled.

## 2) Shared Mode Matrix (Canonical)

Suite-wide policies over the same findings:

- `report`: report findings first; exit behavior may still be policy-driven.
- `soft-fail`: deferred/planning-only mode label for threshold/gate-based failure policy.
- `hard-fail`: deferred/planning-only mode label for deterministic hard-fail policy.
- `correct`: deferred/planning-only mode label for explicitly allowed safe fix-plan execution.
- `replace`: deferred/planning-only mode label for explicitly allowed structural fix-plan execution.

Normative rule:

- **Modes must not change detection.** For identical inputs and config, the finding set is identical across modes. Modes only change:
  1. exit code policy, and
  2. whether a deterministic fix plan is executed.

## 3) Report-first does not imply exit 0 (Canonical)

Report-first means findings are emitted deterministically before enforcement/fixes. It does **not** require a success exit code. Exit behavior may still be policy-driven (for example, to keep CI visibility) without changing detection or report ordering.

## 4) Shared CLI report emission contract (Canonical)

For successful validator report runs across suite CLIs (`validate:naming`, `validate:tree`, `validate:all`):

- Emit structured report JSON to `stdout`.
- Set report-derived exit status via `process.exitCode` after report emission.
- Reserve `stderr` for usage and runtime/config errors.

This keeps report capture deterministic while preserving explicit invalid-usage and explicit-failure behavior.

Implementation note: suite CLI scripts should reuse suite-core helpers in `src/core/cli/` (for example `validator-cli-runner.logic.mjs`, `validator-cli-output.logic.mjs`, `validator-cli-usage.logic.mjs`, `validator-cli-targets.logic.mjs`, and `validator-cli-scopes.logic.mjs`) for shared runner-style CLI orchestration, report emission, usage/error output flow, and repeatable `--target` parsing rather than duplicating ad hoc CLI scaffolding. `validator-cli-runner.logic.mjs` is the bounded suite-core orchestration helper for runner-style CLIs that currently has multiple real consumers (`validate:all` and `validate:tree`) and should not be treated as a generic CLI catch-all area. This suite-core CLI helper area is intentionally discoverable for current and future validator slices.

For helper-area ownership and reuse routing across suite-core and slice-owned semantic areas, see [`ValidatorHelperAreas-And-Reuse-Conventions.md`](./ValidatorHelperAreas-And-Reuse-Conventions.md).
For canonical loader → converter → runtime ownership boundaries (including what belongs to policy-data loaders/converters vs engine runtime mechanics), see [`ValidatorLoaderConverterRuntimeOwnership-Contract.md`](./ValidatorLoaderConverterRuntimeOwnership-Contract.md).

## 5) Current exit-code policy (as implemented today)

Current implementation policy:

- any `warn` findings => exit `2`
- when no `warn` findings exist, effective strict mode with any `legacy-exception` findings => exit `1`
- otherwise => exit `0`
- invalid CLI usage => exit `1`

Strictness resolution in current implementation:

- `validate:naming`: effective strict mode is enabled by CLI `--strict` or config `strictExit=true`.
- `validate:all`: effective strict mode is enabled by CLI `--strict`.
- `validate:tree`: does not currently expose strict-mode toggling.

This is the current implementation policy and may later be generalized under suite modes (`soft-fail` / `hard-fail` / `correct` / `replace`), while detection remains unchanged.

## 6) Suite-owned scope boundary contract (Canonical)

This section defines a bounded ownership contract for scope vocabulary and scoped input selection.

### 6.1 Scope vocabulary is suite-owned

Current canonical suite scope names are:

- `repo`
- `app`
- `docs`
- `validator`
- `system`

These names are suite-owned vocabulary and should stay consistent across suite docs, slice specs, and runner/composed-validator docs.

### 6.2 Scope selection is suite-owned

Suite scope profiles own the shared scope-selection boundary, including:

- `includeRoots`
- `includeRootFiles`
- shared scope intent

Slice validators should start from this suite-owned scope selection layer instead of redefining base path collection locally.

### 6.3 Slice-local meaning remains slice-owned

After suite scope selection, each slice owns interpretation semantics for in-scope paths.

Examples:

- naming decides what in-scope paths mean for naming analysis
- tree decides what in-scope paths mean for tree analysis

Scope selection defines which paths are in play; it does not dictate slice interpretation semantics.

### 6.4 Cross-slice validators use the same boundary

Cross-slice validators should begin from the same suite-scoped snapshot/input boundary used by slices.

Cross-slice composition logic may add additional composition rules after scope selection, but should not fork basic scope semantics unless explicitly documented as a suite contract extension.

### 6.5 Guardrail

Scope selection is not a dumping ground for slice heuristics.

- suite scope answers: "which paths are in play"
- slice or cross-slice logic answers: "what those paths mean"

### 6.6 Shared scoped snapshot/input helper boundary

Status: Canonical suite boundary contract (current runtime/shared ownership truth)

Suite-core owns a shared scoped snapshot/input helper boundary for suite scope profiles.

Helper ownership includes:

- reading suite scope profiles
- applying `includeRoots`
- applying `includeRootFiles`
- scope-root containment before traversal: every declared `includeRoots` and `includeRootFiles` entry must resolve by realpath inside the validation target. An entry that does not exist contributes no paths. An entry that is a symlink resolving inside the target is allowed. An entry that escapes the target, dangles, cannot be resolved or cannot be inspected (any error other than not-found) is a scope error that stops the run before any traversal, like an invalid or unavailable scope; it is never silently dropped and never yields a partial result. A contained symlinked scope root is followed, under its own lexical spelling, by every slice: Naming no longer skips it (#57). Naming and Tree therefore share scope membership; their candidate sets still differ by each slice's candidate policy. Two declared roots that reach the same physical files (possible only with a Custom scope profile) select those files under both spellings; that occurrence-identity question is not settled here
- nested-entry membership (#56): below a scope root, an entry is a candidate only when it is positively established as a contained regular file: a regular file, or a symlink that resolves inside the target to a regular file (collected under its own lexical path). Every other nested entry is excluded, never read and never traversed, and recorded with one reason: `escaping-symlink` (resolves outside the target), `unresolvable-symlink` (cannot be resolved or inspected: dangling, a looping chain, or a permission or I/O error), `directory-symlink` (resolves inside the target to a directory, which is not followed), or `non-regular-entry` (a FIFO, socket or device, or a contained symlink to one). A symlink whose name a directory walk rule excludes (walk-excluded names, dot directories) is skipped without a record unless it resolves to a contained regular file, as the directory of that name would be. Declared scope roots keep the rule above: an explicit internal symlinked scope root is followed by every slice (#57). Exclusion records follow the same target interpretation as selected paths (an entry's location is its real parent directory plus its own name; a file target selects only its own location), and a slice candidate policy reports only entries that would otherwise have been its candidates. Reports carry them as `scopeExclusions` (`ValidatorReportSchema-V0_1.md` §4, §6): repo-relative path and reason only, never a symlink destination or file content; findings, counts and exit policy are unaffected
- `--target` matching by real path: targets and collected paths are compared by realpath, so a target written through an internal symlink, or as the physical path behind a symlinked scope root, selects the same paths. Reported target descriptors use the selected paths' spelling: each matched selected path contributes its shortest lexical ancestor that resolves inside the target (for example `src`, not the physical `packages/app-src` behind it, or the file itself when only a renamed file symlink reaches the target), so every selected path sits under a descriptor and consumers that relate targets to selected paths, such as Tree structural addressing, see one spelling. A target that matched nothing keeps its written spelling
- normalized path collection
- optional target filtering
- deterministic sort/dedupe for selected path sets

Guardrail: the helper does not own slice meaning. Slice runtimes remain responsible for interpreting in-scope paths.

Cross-slice validators should start from this shared scoped snapshot/input layer before applying cross-slice interpretation rules.

#### 6.6.1 Artifact declarations: coverage and slice applicability (calculogic-validator#225)

Status: Canonical suite boundary contract (current runtime). Adopted with SD1–SD8 on #225; design record: the validation-scope proposal merged through calculogic-validator#226.

A consumer may declare artifact paths in validator config (`artifacts`, `validator-config.spec.md` §11). A declaration is a repository fact: the artifact at that path has an `origin`. It is not a scope rule and not an exclusion: it never changes what scope, nested-entry membership, walk exclusions, candidate policy or target selection select.

Ownership:

| Party | Owns |
|---|---|
| Consumer | Its declarations |
| Suite core | Validating and normalizing declarations once per run, with the rest of the config; the origin vocabulary; the one coverage rule below; the shared helper that applies it (`src/core/artifact-declarations.logic.mjs`); the report record shape |
| Each slice | Its own population, collected exactly as before; its applicability policy: which declared origins its checks evaluate. The policy is slice-owned knowledge in code and in the slice's own contract, not a registry and not consumer-configurable |

Coverage and populations:

- **One coverage rule.** A path is covered by a declaration when it equals the declared path or lies under it by whole segments. Matching is lexical and case-sensitive. Declarations never overlap, so at most one covers a path.
- **Applied to each slice's own population.** No shared inventory is built and nothing is pruned during traversal. Each slice applies the rule to the population its existing collection produced.
- **Two logical populations per slice and run.**
  - The **selected population** is what the slice's collection and target selection produce, before any declaration is considered: after scope, nested-entry membership, the slice's walk exclusions, its candidate policy (Naming) and target selection. Coverage and the reported `matchedPaths` count are computed on it.
  - The **evaluated population** is the selected population minus covered paths whose origin the slice does not evaluate. The slice's checks receive only this population.
- **A declaration covering a walk-excluded folder** covers nothing in that slice's population: that slice never collected it.
- **Symlinks** are matched by their collected lexical path. Nested-entry membership is unchanged: a declaration never causes a symlink to be followed, and an excluded entry is recorded in `scopeExclusions` whether or not it is declared.
- **Ancestors are never classified.** A declaration covers its path and descendants only. A folder that merely contains declared paths keeps its occurrence while any evaluated path lies under it; it disappears only when every path under it is left out, because folders are derived from selected files.
- **Targets.** Declarations are written relative to the repository root, never to a target. A target wholly inside a declared, non-evaluated path gives the slice an empty evaluated population; a slice may still report repository-level findings that do not depend on that population (Tree's top-level scan). Exit codes follow the existing exit policy applied to the complete report.

Current applicability policies:

| Slice | Evaluates undeclared paths | Evaluates `generated` | Applies to |
|---|---|---|---|
| Naming | Yes | No | Its candidate population |
| Tree | Yes | No | Its selected paths, hence its addressed snapshot and evidence; its top-level folder scan, which omits a top-level directory only when that directory's own path is declared with an origin Tree does not evaluate |

Reports carry one `artifactDeclarations` record per declaration and slice (`ValidatorReportSchema-V0_1.md` §4, §6), separate from `scopeExclusions`. A declaration never creates a finding.

Unaffected: `addressing:get-tree` (its own walk; it takes no config), Structural Addressing's producer, profiles and grammar, the registry lifecycle and scope profiles.


### 6.7 Validator development context for `validator` scope (Canonical)

The `validator` scope is a validator owner/development capability. It is context-aware and is available only when the runtime can resolve a validator development root for the current command context. It is not an alias for `repo`, is not the package installation directory, is not `node_modules`, and is unavailable by default in ordinary installed consumers.

Suite-core distinguishes three independently owned locations:

1. **Package root**: physical location of the `@calculogic/validator` runtime code.
2. **Target repository root**: repository the command validates.
3. **Validator development root**: optional owner/development checkout or subtree whose contents are eligible for `validator` scope.

Current runtime truth for required contexts:

- embedded React-app development
  - package root: `<target>/calculogic-validator`
  - target root: `<target>`
  - validator development root: `<target>/calculogic-validator`
- standalone validator development
  - package root: `<target>`
  - target root: `<target>`
  - validator development root: `<target>`
- ordinary installed consumer
  - package root: `<target>/node_modules/@calculogic/validator` or another external installed location
  - target root: `<target>`
  - validator development root: absent by default

Context resolution uses the package-root and target-root relationship for these current contexts. If that relationship is insufficient for a later context, the suite should stop and model that context explicitly rather than guessing from documentation files, arbitrary sibling directory names, or `node_modules` path substrings.

Intentional non-goal for this slice: this contract does not introduce a general user-facing configuration file or CLI flag for declaring arbitrary validator development roots.

## 7) Shared report-envelope boundary (Canonical + transitional/current mapping)

Suite-level envelope authority is intentionally minimal here. Primary schema authority is [`ValidatorReportSchema-V0_1.md`](./ValidatorReportSchema-V0_1.md).

Canonical suite-level boundary:

- successful report runs emit structured JSON to `stdout`
- envelope includes validator identity, report mode, reproducibility metadata, timing metadata, and deterministic findings payloads
- runner envelope (`validatorId: "runner"`) composes deterministic per-slice entries under `validators[]`

Current implementation mapping note:

- current emitted config digest field is `configDigest`
- `validatorVersion` is emitted as a transitional compatibility alias with `toolVersion`
- envelope-level fix-plan arrays are deferred/planning only and are not currently emitted

`sourceSnapshot` remains reproducibility metadata only (`source`, optional git ref/sha and diagnostics), not semantic finding content.

## 8) Shared Determinism Rules (Canonical)

All slices should follow these deterministic rules:

- Normalize report paths to `/` separators.
- Use stable ordering for findings and summary derivations.
- Use explicit include/exclude sets per scope profile.
- Same inputs (repo snapshot, args, resolved config) => same report.
