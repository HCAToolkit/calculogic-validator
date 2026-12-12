# Validation Scope Proposal: declared artifact provenance and slice applicability

**Issue:** #225 (#192 investigation area 4)
**Status:** Proposed contract, for independent review. The recommended decisions (§10) remain proposals pending final review and owner adoption. Runtime implementation is not authorized until the proposal is approved.
**Classification:** `Informative` (`DocumentContentClassificationConvention-V1.md`). The contracts it would amend keep their authority until an approved slice changes them.
**Revisions:** Validator `main` at `65378e1`; Calculogic MotionLab at `0c15bfe` (working copy); Calculogic React App at `d955ca3` (fresh clone).

## Summary

The Validator decides which files its slices evaluate through suite-owned scope mechanics, each slice's candidate policy, and name-based directory exclusions. A consumer cannot state that a path is generated output. As a result, generated files reach Naming and Tree in MotionLab, and generated output changes the structural addresses of authored files depending on whether a build has run (§3).

Structural Addressing is not at fault here: it correctly addresses the population it is given. The question is which population a structural interpretation should be given, and it is answered before addressing, not by complicating the addressing mechanism.

The proposal keeps two questions apart:
- **What an artifact is.** A consumer declares a repository fact: this path is an artifact materialized by tooling. The declaration classifies; it does not exclude.
- **Whether a check evaluates it.** Each slice owns an applicability policy that says which declared origins its current checks evaluate. Naming and Tree would not evaluate `generated` artifacts. A future slice may evaluate exactly those.

How a declaration is handled:
- **One meaning, shared.** Suite core validates and normalizes declarations once, and owns the deterministic rule for which paths a declaration covers.
- **Applied to each slice's own population.** Each slice applies that rule to the population its existing collection already produces. Naming and Tree collect different populations today, so the same declaration can cover different paths for each. Its meaning does not change.
- **Reported compactly.** Each slice reports each declaration once, with precisely defined fields, rather than once per file.

Recommended first shape (§7):
- an optional validator config key `artifacts`, a list of `{ path, origin }` declarations, normalized into path order;
- one origin value, `generated`, describing local materialization; further values only by contract amendment;
- exact, case-sensitive repository-relative paths with segment boundaries, no patterns;
- one report record per declaration per slice.

With no declarations, behavior and report bytes are unchanged apart from the nondeterministic fields listed in §9. Eight decision points are listed for review (§10). Nothing here changes a convention, a registry, Structural Addressing, get-tree, or any existing exclusion list.

## 1. Sources and method

- **Code read** at `65378e1`:
  - `src/core/suite-scoped-snapshot-input.logic.mjs`;
  - `src/core/validator-candidate-collection.logic.mjs`, `validator-candidate-policy.logic.mjs` and `.contracts.mjs`;
  - `src/core/scoped-target-paths.logic.mjs`;
  - `naming/src/naming-validator.wiring.mjs`;
  - `tree/src/tree-structure-advisor.wiring.mjs`, `tree-structure-advisor.logic.mjs`;
  - `scripts/addressing-get-tree.host.mjs`;
  - `src/core/validator-registry.knowledge.mjs`;
  - `src/core/config/validator-config.logic.mjs`;
  - `src/core/validator-report-meta.logic.mjs` (`computeConfigDigest`).
- **Contracts read:**
  - `ValidatorSuite-Contracts-And-Modes.md` §6 (scope boundary, §6.5 guardrail, §6.6 scoped snapshot helper);
  - `ValidatorReportSchema-V0_1.md` §4 and §6 (`scopeExclusions`);
  - `doc/ValidatorSpecs/validator-config.spec.md`;
  - `doc/ValidatorSpecs/suite-owned/registry-lifecycle-builtin-custom.spec.md` §10 (configuration never carries registry records).
- **Earlier decisions on candidate collection:**
  - `validator-candidate-collection-slice-applicability-ownership.audit.md` (suite owns candidate mechanics, slices own applicability);
  - `validator-candidate-policy-value-authority-reassessment.audit.md` (candidate-policy values stay Naming-owned).
- **Population measurement.** The suite's own entry points were called directly on each repository at scope `repo`: `prepareNamingValidatorInputs` and `prepareTreeStructureAdvisorInputs`. Each collected path was compared with `git ls-files` (tracked) and `git ls-files --others --ignored --exclude-standard` (ignored). Git was used only to describe the measurement, never as a scope rule (§11).
- **Behavior probes** in a scratch repository with `package.json`, `src/alpha.logic.ts`, `assets/blob.wasm` and an empty `src/emptydir/`:
  - `validate:naming --scope=repo --target=assets`: report with 0 files scanned, no findings, exit 0.
  - `validate:tree --scope=repo --target=assets`: exit 0, with `TREE_UNEXPECTED_TOP_LEVEL_FOLDER` for `assets`. At `--scope=app` the top-level check emits nothing.
  - Tree's addressed snapshot for the same repository: `src/emptydir` has no occurrence. Folders are addressed only through the files under them.
- **Limitations.**
  - The Validator and the React App were measured as clean checkouts with no build output; their results in a built state were not measured.
  - MotionLab was measured once, in a built state (after its `prebuild` script and a build).
  - All runs were on Linux, with a case-sensitive file system.

## 2. Current mechanics

| Mechanism | Owner | Applies to | What it excludes | Consumer can change it |
|---|---|---|---|---|
| Scope profiles (`includeRoots`, `includeRootFiles`) | Suite core (§6.1–6.2) | Every slice | Everything outside the selected scope | Through a Custom suite registry set |
| Nested-entry membership (#56) | Suite core (§6.6) | Every slice | Non-regular entries and unsafe symlinks, recorded in `scopeExclusions` with a reason; directory symlinks are not followed | No |
| Naming walk exclusions | Naming registry `walk-exclusions` | Naming | Folders named `.git`, `.vite`, `coverage`, `dist` or `node_modules` at any depth; dot folders | Through a Custom Naming registry set; names only |
| Naming candidate policy (`reportableExtensions`, `reportableRootFiles`) | Naming values, suite-core contract | Naming | Files whose extension or root name is not reportable (for example `.wasm`) | Through a Custom Naming registry set |
| Tree walk exclusions | Hard-coded in Tree wiring | Tree | Folders named `.git`, `.next`, `.reports`, `.turbo`, `.yarn`, `coverage`, `dist` or `node_modules`; dot folders | No |
| Tree top-level folder scan | Hard-coded in Tree wiring | `TREE_UNEXPECTED_TOP_LEVEL_FOLDER`, emitted at scope `repo` only | Only `.git`, `node_modules` and dot folders. It reads the repository root directly, outside scope collection, walk exclusions and targets | No |
| get-tree walk | Hard-coded in `scripts/addressing-get-tree.host.mjs` | `addressing:get-tree` (scope `validator` only) | Folders named `.git`, `node_modules`, `.reports`, `dist`, `build`, `coverage` | No; takes no config |

Observations:
- **Four different name lists.** Each decides by folder name at any depth, which is a heuristic, not a declaration. They predate this proposal and are kept unchanged (§11).
- **Populations differ by design.** Naming's and Tree's collections share scope and nested-entry membership, but differ in walk exclusions and candidate policy. Tree's top-level scan is a third, separate population.
- **Folders are derived.** Tree's addressed snapshot derives folders from selected files. A folder with no selected file below it has no occurrence, whether it is empty or all its files were left out.
- **`scopeExclusions` are per-entry and reason-coded.** They record entries the walk could not safely read. They are not a place for repository facts about origin.
- **Config is run input.** It may shape evidence (`linguisticProfile`, config spec §10.2). It never carries registry records.
- **The config digest preserves array order.** `configDigest` is the SHA-256 of the normalized config under a stable stringify. That sorts object keys and keeps array order, so two configs that differ only in the order of an array have different digests.

## 3. Measured evidence

| Repository | State | Naming candidates | of which ignored | Tree selected paths | of which ignored | Tree top-level folders |
|---|---|---|---|---|---|---|
| Validator `65378e1` | Clean checkout | 525 | 0 | 528 | 0 | 9, all tracked |
| React App `d955ca3` | Fresh clone | 140 | 0 | 146 | 0 | 6, all tracked |
| MotionLab `0c15bfe` | Built working copy | 112 | 2 | 126 | 4 | `bridge`, `dist`, `docs`, `public`, `scripts`, `src` |

In the built MotionLab working copy:
- **Generated files are evaluated.**
  - The 2 Naming candidates are the two `.js` files in `public/mediapipe-wasm/`. Both are reported `NAMING_MISSING_ROLE`.
  - Tree's 4 also include the two `.wasm` files.
  - That folder is materialized by `scripts/sync-mediapipe-wasm.mjs`, which copies it from the installed `@mediapipe/tasks-vision` package (the conceptual model's §7.1 example).
- **Generated output changes authored addresses.**
  - `git ls-files public` lists nothing: in this checkout, `public/` exists only because of the generated folder.
  - With it present, the addressed snapshot gives `bridge` `A`, `docs` `B`, `public` `C`, `scripts` `D` and `src` `E`, so the authored script is `D.1` (`A.D.1` from the repository root).
  - #221 measured the same file at `A.C.1` on tracked files.
  - Structural Addressing is consistent in both cases; it addressed two different populations.
- **`dist/` is flagged.** Both walks skip it by name, but the top-level scan reports it as `TREE_UNEXPECTED_TOP_LEVEL_FOLDER`.

The other two MotionLab #6 findings, `bridge/` and the tool-required filenames, are not origin questions and stay out of scope (§11).

## 4. Dimensions kept separate

| Dimension | Question | In this proposal |
|---|---|---|
| Materialization (origin, as declared) | How did the artifact come to be at this repository location: written here, or produced or copied there by tooling? | Declared by the consumer, from a bounded vocabulary (§7.2) |
| Upstream source | Where did its content come from: this repository, an installed package, another system? | Not modeled; deferred (§10) |
| Content ownership | Who is responsible for its content? | Not established by a declaration |
| Responsibility | What is it for? | Not modeled; Naming's role semantics are unchanged |
| Representation | What form is it in: source, binary, bundle? | Not modeled; candidate policies already filter by extension |
| Validation applicability | Does a given check evaluate it? | Decided per slice by its applicability policy (§7.4), never by origin alone |

For the MediaPipe example, the dimensions come apart clearly:

| Dimension | `public/mediapipe-wasm` |
|---|---|
| Materialization | Copied into place by `scripts/sync-mediapipe-wasm.mjs`: `generated` |
| Upstream source | The installed `@mediapipe/tasks-vision` package |
| Content ownership | Not established by the declaration |
| Responsibility | A runtime dependency served to the app |
| Validation applicability | Decided by each slice |

The conceptual model treats origin as knowledge that should be explicit and kept distinguishable from authored content (§3.8, §3.9). A declaration is explicitly authored knowledge about materialization. Nothing in this proposal infers it.

Consequences:
- **Origin is not an exclusion rule.** A `generated` declaration removes the artifact from a slice only because that slice's policy says its current checks do not evaluate generated artifacts.
- **Relationships stay reachable.** A later capability that checks generated artifacts, the relationship between a producer and its output, or the correspondence between authored and generated representations can read the same declarations and evaluate those paths.

## 5. Ownership boundaries

| Party | Owns | Does not own |
|---|---|---|
| Consumer | Its declarations: which paths are artifacts of which origin | Any slice's applicability |
| Suite core | Declaration knowledge: validating and normalizing declarations once per run; the deterministic coverage rule (§7.3); the shared helper both existing collection paths call; the report record shape | Any slice's population or applicability |
| Naming | Its candidate population (unchanged); its applicability policy | Declaration semantics, coverage rule |
| Tree | Its structural population and top-level scan (unchanged); its applicability policy, applied to both | Same as Naming |
| Structural Addressing | Unchanged: it addresses the occurrences Tree supplies | Any knowledge of origin |
| get-tree | Unchanged | — |
| Future slices | Their own applicability policies | — |

This follows the §6.5 guardrail: suite scope answers which paths are in play and what is declared about them; slices answer what those paths mean and whether they apply.

It needs no shared inventory and no new traversal. A slice applies the shared coverage rule to its own collected population. The same declaration has one meaning everywhere, even where slices see different subsets of the repository. If a later slice needs a combined view, the shared rule and the normalized declarations are its extraction point.

## 6. Where declarations live: options

| Option | For | Against | Assessment |
|---|---|---|---|
| **A. Validator config key** | Already the consumer's run input; strict schema; covered by `configDigest`, so provenance comes for free; precedent for an evidence-shaping key (§10.2); no new discovery mechanism | Applies only when a run passes `--config`, so consumer scripts must pass it | **Recommended** |
| B. Scope profile field (`excludeRoots`) | Reuses suite scope selection | Turns a repository fact into a scope rule, the conflation §4 avoids; must be repeated in every profile; needs a Custom suite registry set | Not recommended |
| C. A suite registry | Lifecycle, digests, Custom editing | Registries hold policy data, not facts about one repository; adopting a Custom set means copying the whole Builtin set (lifecycle spec), which is heavy for a consumer that needs two lines | Not recommended |
| D. A dedicated repository file found automatically | Applies to every run without flags | A new implicit discovery mechanism; the Validator discovers no input today | Not recommended now |

## 7. Proposed contract

### 7.1 Declaration (validator config)

```json
{
  "version": "0.1",
  "artifacts": [
    { "path": "dist", "origin": "generated" },
    { "path": "public/mediapipe-wasm", "origin": "generated" }
  ]
}
```

- `artifacts`: optional array of declaration objects.
- Each declaration has exactly `path` and `origin`. Unknown fields are rejected, so later fields are added only by contract amendment.
- `origin`: one value from §7.2.

**Path rules.** Every rule is checked at config validation; a violation is invalid config (§7.6).

| Case | Rule |
|---|---|
| Form | Repository-relative, `/`-separated segments; at least one segment |
| Rejected forms | Empty string; absolute paths (leading `/`); Windows forms (`\`, drive letters such as `C:`, UNC `//`); `.` or `..` segments; empty segments (`a//b`); a trailing `/`; leading or trailing whitespace |
| Pattern characters | `*`, `?`, `[`, `]`, `{` and `}` are rejected. No glob matching |
| Normalization | None beyond the checks above: the declared string is the path. The Validator never rewrites a declaration into a different path |
| Case | Case-sensitive. A declaration matches only the spelling the walk collected; on a case-insensitive file system a different-case declaration matches nothing |
| Segment boundaries | A declaration covers the path itself and paths under it by whole segments: `dist` covers `dist` and `dist/a.js`, never `dist-old` or `distribution/x` |
| Files and directories | A declaration may name a file or a directory; a directory covers every descendant |
| Absent paths | Valid. Generated output is often absent in a fresh clone |
| Duplicates and overlaps | Rejected: no two declarations may name the same path, and no declaration may lie under another (`dist` with `dist/cache`). The check compares declared strings by segments, so it is deterministic and needs no file system |
| Symlinks | Matched lexically against collected paths, which keep their lexical spelling (§6.6). Existing safety rules are unchanged: an unsafe or directory symlink is excluded and recorded in `scopeExclusions` whether or not it is declared, and a declaration never causes a symlink to be followed |

**Absent versus empty.**
- **No `artifacts` key.** Behavior and reports exactly as today.
- **`"artifacts": []`.** Valid, and semantically the same as no declarations: findings, counts, addresses and evidence are identical, and no `artifactDeclarations` field is emitted. Following the existing normalization rule that a provided key is retained (config spec §6), the empty array stays in the normalized config, so `configDigest` differs from a config without the key.

### 7.2 Origin vocabulary

Initial vocabulary: `generated`.

`generated` describes **how the artifact is materialized at the declared repository location**: produced or copied there by a tool or script, rather than written by hand there. It covers build output (`dist`) and files copied into place from elsewhere (`public/mediapipe-wasm`, copied from an installed package).

It does not establish:
- who created the original content;
- the upstream source;
- content ownership;
- the artifact's semantic responsibility.

`generated` is the only value this slice proposes. Other classification needs may arise later; "vendored" and "external" are illustrations of such needs, not presumed values of `origin`. They may not belong to the same dimension: an artifact can be materialized locally by tooling and also have an external upstream source, as `public/mediapipe-wasm` does. A later amendment would first investigate what each need means, then add it to `origin` only if it describes materialization, and otherwise as its own field. It would not create mutually exclusive categories that mix independent dimensions.

Fields recording producer or upstream source are deferred (§10). Adding them later refines a declaration without changing what `generated` means.

### 7.3 Coverage and its application to slice populations

- **Validated once.** Declarations are validated with the rest of the config, before any traversal.
- **One coverage rule.** Suite core owns one deterministic rule: a population path is covered by a declaration when it equals the declared path or lies under it by whole segments (§7.1). No path is covered by two declarations, because overlaps are rejected.
- **Applied to each slice's own population.** The rule is applied where each slice's existing collection already runs, to the population that collection already produces:
  - scope;
  - nested-entry membership;
  - the slice's walk exclusions;
  - Naming's candidate policy;
  - target selection.

  The populations are not unified, and existing collection behavior is unchanged. A declaration covering a walk-excluded folder covers nothing in that slice's population, which is the correct reading: that slice never collected it.
- **Nothing is pruned.** Collection traverses exactly as today. Declared paths are identified after collection, which keeps every match inspectable and the existing collection untouched. Pruning traversal is not part of this slice.
- **Applicability follows coverage.** After coverage, the slice's applicability policy (§7.4) decides which covered paths stay in the population it evaluates. Covered paths remain identifiable as declared, so a slice that evaluates `generated` keeps them with their declaration.
- **Deterministic.** Normalized declarations are sorted by path (§7.6). Coverage does not depend on filesystem or declaration order.

The stages stay distinct, and each answers its own question:

| Stage | Question | Owner |
|---|---|---|
| Scope | Which roots and root files are in play | Suite core |
| Nested-entry membership | Which entries can be safely read | Suite core |
| Walk exclusions | Which folder names the slice skips | The slice (values) |
| Candidate policy | Which files the slice is about (Naming) | Naming (values), suite core (mechanics) |
| Target selection | Which paths this run selects | Suite core |
| Declaration coverage | Which selected paths are declared, and as what | Suite core |
| Origin applicability | Which declared origins the slice evaluates | The slice |

**Two logical populations.** The stages define two populations per slice and run:
- **The selected population:** what the slice's existing collection and target selection produce today, before any declaration is considered. Declaration coverage is computed on this population, and `matchedPaths` counts covered paths in it (§7.5).
- **The evaluated population:** the selected population minus covered paths whose origin the slice does not evaluate. This is what the slice's checks receive.

These are logical definitions, not an execution order, a storage requirement or a shared inventory. For the evaluated population alone, the filters commute: in the shared helper today, for example, target filtering runs before Naming's candidate filtering. Provenance, however, is defined on the selected population, so the implementation must count covered paths before origin applicability removes them. That count is taken as paths are removed; it does not require reconstructing them later.

### 7.4 Slice applicability

Each slice states, in its own contract and as slice-owned knowledge in code, which declared origins its current checks evaluate.

| Slice | Evaluates undeclared paths | Evaluates `generated` | Applies to |
|---|---|---|---|
| Naming | Yes | No | Its candidate population |
| Tree | Yes | No | Its selected paths, hence its addressed snapshot and evidence; and its top-level folder scan (below) |

The table is proposed behavior under the new declaration mechanism, not current behavior: no declaration mechanism exists yet, so today Naming and Tree evaluate every collected path. A slice that later evaluates generated artifacts declares so in its own contract. The applicability policy is not a registry and not consumer-configurable: what a slice's checks mean is the slice's decision (SD5).

**Ancestors are never classified.** A declaration covers its path and descendants only. Declaring `public/mediapipe-wasm` does not make `public/` generated.
- **When an ancestor still appears.** If `public/` holds any applicable file, for example an authored `public/index.html`, that file stays in the population, so `public` keeps its occurrence and authored children keep theirs.
- **When an ancestor disappears.** If every file under `public/` is covered, `public` disappears from the addressed snapshot. That follows from existing snapshot construction, which derives folders from files (§2), exactly as for an empty folder today. It is not inherited classification, and nothing about `public` is reported as declared.

**Tree's top-level scan.**
- **What is omitted.** The scan omits a top-level directory only when that directory's own path is declared with an origin Tree does not evaluate. `dist` declared: `dist` is not reported as unexpected.
- **Ancestors stay.** A top-level directory that merely contains declared paths (`public`, with `public/mediapipe-wasm` declared) is still scanned and judged by the known-shape policy as today.
- **Unchanged otherwise.** The scan still runs only at scope `repo`, still ignores targets, and still reads the repository root. Bringing it under scope collection is a separate question (§11).

**Entry points.**
- **Affected:** the Naming and Tree validators through `validate:naming`, `validate:tree` and `validate:all`, the CLIs that accept `--config`. Tree's addressed snapshot follows its selected paths.
- **Not affected:**
  - `addressing:get-tree`, which has its own walk and takes no config;
  - Structural Addressing's producer, profiles and grammar;
  - the registry lifecycle commands.

### 7.5 Provenance in reports

- **Placement.** Each slice report envelope, and the matching runner `validators[]` entry's `meta`, gains an optional `artifactDeclarations` field. It is emitted only when the config holds at least one declaration.
- **Content.** One record per declaration, sorted by path:

  | Field | Meaning |
  |---|---|
  | `path`, `origin` | The normalized declaration |
  | `evaluated` | The slice's applicability for this origin. It states the slice's policy. It does not state that any path was encountered, evaluated or left out |
  | `matchedPaths` | The number of paths in the slice's selected population for this run (§7.3) that the declaration covers: after scope, nested-entry membership, the slice's walk exclusions, its candidate policy (Naming) and target selection, and before origin applicability. When `evaluated` is `false`, these are the paths this run left out of the evaluated population because of the declaration |
  | `topLevelFolder` (Tree only, emitted only when `true`) | The top-level scan found this declared directory and omitted it |

- **What a zero means.** `matchedPaths: 0` states only that no path in that population was covered. It does not establish that the declared path is absent. It may also mean that:
  - the path lies outside the scope or target;
  - a walk exclusion skips it;
  - the candidate policy skips its contents;
  - the path is a symlink the walk does not follow.
- **No per-file records.** A declaration is reported once, whatever it covers.
- **Not mixed with `scopeExclusions`.** Those remain per-entry records of unsafe or non-regular entries (#56). Declarations are repository facts with their own provenance.
- **No findings of its own.** A declaration never creates a finding. Findings, counts and exit policy change only through the population each slice evaluates (§8).

Example for the built MotionLab working copy's Naming report at scope `repo`, no target, with the §7.1 config (expected, not measured):

```json
"artifactDeclarations": [
  { "path": "dist", "origin": "generated", "evaluated": false, "matchedPaths": 0 },
  { "path": "public/mediapipe-wasm", "origin": "generated", "evaluated": false, "matchedPaths": 2 }
]
```

Here `dist` has 0 because Naming's walk already skips it, not because it is absent. Tree's record for `dist` would carry `"matchedPaths": 0` and `"topLevelFolder": true`.

### 7.6 Normalization, digest and compatibility

- **Validation failures.** Invalid declarations fail like any other invalid config (config spec §8): stderr diagnostic, exit code 1, no report.
- **Normalization.** `artifacts` is retained when provided, with its declarations sorted by `path`. Each declaration keeps exactly `path` and `origin`.
- **Sort order.** Paths are compared as strings of UTF-16 code units, the ordering of JavaScript's `<` operator and of `Array.prototype.sort` without a comparator. It is locale-independent and case-sensitive, matching the case-sensitive path semantics (§7.1). This rule applies to artifact declarations only; the Validator's existing `localeCompare`-based orderings elsewhere are unchanged.
- **Digest.** `configDigest` keeps its existing contract: a digest of the normalized config. Because normalization sorts declarations, two configs that differ only in declaration order normalize identically, so their digests and reports are identical. This is a normalization rule of the new key, stated in the config spec. The digest computation, and its array-order behavior for any other key, are unchanged (SD8).
- **Two different guarantees.**
  - **Semantic determinism:** the same set of declarations gives the same findings, counts, addresses, evidence and `artifactDeclarations`. That holds regardless of how sorting is decided.
  - **Byte-identical provenance:** an identical `configDigest`. That holds across declaration order only because of the sorting rule.
- **No `artifacts` key.** No change in findings, counts, addresses, evidence, exit codes or report bytes, apart from the nondeterministic fields in §9.
- **`artifacts` present, including `[]`:** `configDigest` changes, as for any config change (config spec §10.3).
- **Schema.** `src/validator-config.schema.json` gains the key, so the package's schema file changes. Package distribution is otherwise unchanged.
- **Existing exclusions.** Naming's walk-exclusions registry, Tree's built-in walk list, Tree's top-level exclusions and get-tree's walk list are untouched. A declaration adds to them and never re-includes what they exclude.
- **Unaffected:** registry records, the registry lifecycle, scope profiles and Structural Addressing contracts.

### 7.7 Targets

Declarations are written once, relative to the repository root. They are never relative to a target, so a consumer does not rewrite them to validate a nested directory.

| Case | Behavior |
|---|---|
| Target outside every declared path | Unchanged; each record reports the covered paths the target selects, usually 0 |
| Target containing a declared path (`--target=public`) | Covered paths under the target are left out; authored paths under it are validated |
| Target inside a declared, non-evaluated path (`--target=public/mediapipe-wasm`) | The slice's evaluated population is empty, as for a target with no candidates today. The record reports the covered paths in the selected population. Zero evaluated files does not mean an empty findings list: **Naming** gives 0 files scanned and no file findings, while **Tree** still runs its target-independent top-level scan at scope `repo` and may report repository-level findings (§1 probe: `--target=assets` with 0 selected candidates still reported `TREE_UNEXPECTED_TOP_LEVEL_FOLDER` for `assets`). Exit codes follow the existing exit policy applied to the complete report |
| Several or overlapping targets | Target selection is unchanged; coverage and applicability apply to the population it selects |
| Tree's top-level scan with a target | Unchanged: the scan ignores targets, so a declared top-level directory is omitted whatever the target |

## 8. Downstream effects to verify (MotionLab)

Two kinds of figures are kept apart here:
- **Measured:** the built working copy at `0c15bfe` without declarations.
- **Expected:** after implementation, with the §7.1 config, at scope `repo` and no target.

They are intended consequences of a changed population, to be verified, not treated as regressions:

| Effect | Measured, no declarations | Expected, with declarations |
|---|---|---|
| Naming candidates | 112 | 110 |
| Naming `NAMING_MISSING_ROLE` (legacy-exception) | 63 | 61 |
| Tree selected paths | 126 | 122 |
| `public` in Tree's addressed snapshot | Present, `C` | Absent in this checkout, because no other file lies under `public/` |
| Addresses of `scripts` and `src` | `D`, `E` | `C`, `D`; the script is `A.C.1` |
| `TREE_UNEXPECTED_TOP_LEVEL_FOLDER` | `bridge`, `dist` | `bridge` |
| Tree Stage 2 and Stage 3 evidence | — | Any change listed and explained in the implementation PR |

The expected script address equals #221's tracked-only measurement in this case only because MotionLab's `public/` holds no tracked file. That is not an invariant. Declarations make addresses independent of declared output; they do not make them equal to a tracked-only tree, which can differ for other reasons (for example untracked authored files). The top-level scan still sees `public` as a folder in this working tree. It was not flagged before and is not affected.

## 9. Acceptance criteria for the implementation slice

1. **Unchanged without declarations.** Old and new code produce identical output on this repository at `main`, the React App, MotionLab and existing fixtures.

   Excluded, by exact path only: `startedAt`, `endedAt`, `durationMs`, `sourceSnapshot.gitHeadSha`, and `sourceSnapshot.diagnostics.{isDirty,changedCount,untrackedCount}`, the same set as #128.
2. **MotionLab with declarations.**
   - The two generated-file Naming findings and the `dist` top-level finding are gone.
   - Each §8 effect is verified against a fresh measurement.
   - Any other change is identified and explained.
3. **Tests**, each with a named fixture:
   - declaration order, including identical `configDigest` across orders;
   - absent key versus `[]`;
   - an absent declared path;
   - segment boundaries (`dist` against `dist-old`);
   - every rejected path form in §7.1, including Windows forms, patterns and overlaps;
   - case mismatch;
   - nested, overlapping and fully declared targets;
   - a target wholly inside a declared, non-evaluated directory at scope `repo`, with an undeclared, unexpected top-level folder elsewhere. Naming reports 0 files and no findings. Tree reports 0 selected paths but still reports the top-level finding. Exit codes follow the existing policy for each complete report;
   - mixed authored and generated children under one folder;
   - a declaration covering an already walk-excluded folder;
   - a declared symlink;
   - a test-only applicability policy that evaluates `generated` and keeps the declared paths. This proves coverage does not drop them.
4. **Provenance.**
   - One record per declaration, with the §7.5 field semantics.
   - No per-file records.
   - No change to `scopeExclusions`.
5. **No inference.** No use of Git tracking, `.gitignore`, folder-name heuristics or consumer-specific roots for declarations.
6. **Entry points.** `addressing:get-tree`, Structural Addressing and registry commands are unchanged.
7. **Contracts amended in the same slice:**
   - `ValidatorSuite-Contracts-And-Modes.md` §6.6;
   - `validator-config.spec.md`, with a new section;
   - `ValidatorReportSchema-V0_1.md` §4 and §6;
   - the Naming and Tree specs' applicability statements.
8. **Checks.** `npm test` passes, and `validate:naming` and `validate:tree` are unchanged on this repository.

## 10. Decision points for review

The recommendations below incorporate the independent review of `7bb91b8`. They remain proposals pending final review and owner adoption.

| Id | Decision | Recommendation | Alternatives |
|---|---|---|---|
| SD1 | Where declarations live | Validator config (§6, A) | Registry, scope profile, discovered file |
| SD2 | Initial origin vocabulary | `generated` only, meaning local materialization (§7.2). Later classification needs are investigated first and kept as independent dimensions where they are | Add further values now, without a consumer or an investigated meaning |
| SD3 | Path matching | Exact, case-sensitive, repository-relative paths with whole-segment coverage and the §7.1 rejections | Glob patterns; case-insensitive matching |
| SD4 | Overlapping declarations | Rejected | Allowed, with the longest path winning |
| SD5 | Where applicability is recorded | Slice-owned knowledge in code, stated in each slice's contract; not consumer-configurable | A slice registry, editable in a Custom set |
| SD6 | Report shape | `artifactDeclarations`, one record per declaration per slice, with the §7.5 field semantics | A suite-level record only; per-file records |
| SD7 | Tree's top-level scan | Omits a top-level directory only when its own path is declared with an origin Tree does not evaluate; ancestors and targets as in §7.4 and §7.7 | Leave the scan unchanged |
| SD8 | Declaration order and `configDigest` | Normalization sorts declarations by path, comparing UTF-16 code units (locale-independent, case-sensitive), so order affects neither results nor digest | Keep declaration order in the normalized config: results stay identical, but the digest varies with order |

Deferred, not decided here: optional fields recording an artifact's producer or upstream source (for example `scripts/sync-mediapipe-wasm.mjs` as producer and `@mediapipe/tasks-vision` as source of `public/mediapipe-wasm`). They would make the producer-to-output relationship explicit for later relationship validation. Adding them is additive under §7.1's closed object and does not change what `generated` means.

## 11. Out of scope

- **No inferred scope.** Git tracking, `.gitignore`, generated-file heuristics and consumer-specific roots are not used as declarations or scope rules.
- **Existing exclusions are kept.** Unifying the four name lists in §2, or bringing Tree's top-level scan under scope collection, is a separate decision.
- **`bridge/` and known top-level folders**, which #192 keeps from growing per application.
- **Tool-required filenames** (`AGENTS.md`, `CLAUDE.md`), a Naming special-case question under #192.
- **No addressing changes.** No origin-aware addressing or counting, no change to Structural Addressing's ownership, profiles or grammar, and no D1–D6 or O5 decision. Addresses change in §8 only because the population changes.
- **No checks on declared artifacts themselves**, such as artifact availability or producer relationships. The proposal keeps them possible; it does not implement them.
- **No consumer changes.** MotionLab's adoption is a separate, later slice.

## 12. Verification of this proposal

```bash
npm test
npm run validate:tree
npm run validate:naming
```

The measurements in §3 used the suite's own entry points (`prepareNamingValidatorInputs`, `prepareTreeStructureAdvisorInputs`) at scope `repo`, with Git listings used only to describe the measured paths. The behavior probes in §1 used the Validator's CLIs on a scratch repository. The "expected" column in §8 and the example in §7.5 are not measured, because no declaration mechanism exists yet.

## 13. Revisions

- **Revision 1** (`7bb91b8`). First proposal.
- **Revision 2.** Responds to the independent review of `7bb91b8`:
  - §5 and §7.3 separate shared declaration knowledge and its coverage rule from the slice populations it is applied to, state that no traversal is pruned, and tabulate the stages.
  - §4 and §7.2 define `generated` as local materialization, separate from upstream source and ownership.
  - §7.5 defines `evaluated`, `matchedPaths` (population and stage) and `topLevelFolder`, and what a zero does not establish.
  - §7.6 and SD8 cover how declaration order interacts with `configDigest`.
  - §7.1 defines absent versus empty, and tabulates path rules: segment boundaries, platform forms, case, overlaps, symlinks.
  - §7.7 covers targets.
  - §7.4 separates declared directories from ancestors that disappear from a derived snapshot, restricts the top-level scan's omission to declared directories, and lists affected and unaffected entry points.
  - §2 adds get-tree's walk list and the derived-folder and digest observations; §1 adds the behavior probes and measurement limitations; §8 separates measured from expected and drops the tracked-only address as an invariant.
  - §9 expands the tests.
- **Revision 3.** Responds to the independent review of `ce66c12`:
  - §7.3 and §7.5 define the selected population (existing collection and target selection; where coverage and `matchedPaths` are computed) and the evaluated population (after origin applicability), as logical populations, not an execution order or inventory.
  - §7.7 and §9 distinguish zero evaluated files from an empty findings list: Tree's target-independent top-level scan can still report at scope `repo`, and exit codes follow the existing policy for the complete report. A fixture is added.
  - §7.2 and SD2 keep `generated` as the only proposed value and treat other classification needs as illustrations, possibly of independent dimensions.
  - §7.6 and SD8 name the sort comparison: UTF-16 code units, locale-independent and case-sensitive, for artifact declarations only.
  - §7.4 marks its applicability table as proposed behavior.
