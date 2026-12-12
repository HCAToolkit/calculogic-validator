# Validation Scope Proposal: declared artifact provenance and slice applicability

**Issue:** #225 (#192 investigation area 4)
**Status:** Proposed contract, for independent review. Runtime implementation is not authorized until this proposal is approved.
**Classification:** `Informative` (`DocumentContentClassificationConvention-V1.md`). The contracts it would amend keep their authority until an approved slice changes them.
**Revisions:** Validator `main` at `65378e1`; Calculogic MotionLab at `0c15bfe` (working copy); Calculogic React App at `d955ca3` (fresh clone).

## Summary

The Validator decides which files its slices evaluate through suite-owned scope mechanics, each slice's candidate policy, and name-based directory exclusions. A consumer cannot state that a path is generated output. As a result, generated files reach Naming and Tree in MotionLab, and generated output changes the structural addresses of authored files depending on whether a build has run (§3).

This proposal keeps two questions apart:
- **What an artifact is.** A consumer declares a repository fact: this path is an artifact of a stated origin. The declaration classifies; it does not exclude.
- **Whether a check evaluates it.** Each slice owns an applicability policy that says which declared origins its current checks evaluate. Naming and Tree would not evaluate `generated` artifacts. A future slice may evaluate exactly those.

Suite core owns the declaration contract and its resolution, so every slice works from the same resolved scope, and reports each applied declaration once, with counts, rather than once per file.

Recommended first shape (§7):
- an optional validator config key `artifacts`, a list of `{ path, origin }` declarations;
- one origin value, `generated`, with further values added only by contract amendment;
- exact repository-relative paths, no patterns;
- one report record per declaration per slice.

With no declarations, behavior and report bytes are unchanged apart from the nondeterministic fields listed in §9.

Seven decision points are listed for review (§10). Nothing here changes a convention, a registry, Structural Addressing, or any existing exclusion list.

## 1. Sources and method

- **Code read** at `65378e1`:
  - `src/core/suite-scoped-snapshot-input.logic.mjs`;
  - `src/core/validator-candidate-collection.logic.mjs`, `validator-candidate-policy.logic.mjs` and `.contracts.mjs`;
  - `src/core/scoped-target-paths.logic.mjs`;
  - `naming/src/naming-validator.wiring.mjs`;
  - `tree/src/tree-structure-advisor.wiring.mjs`;
  - `src/core/validator-registry.knowledge.mjs`;
  - `src/core/config/validator-config.logic.mjs`.
- **Contracts read:**
  - `ValidatorSuite-Contracts-And-Modes.md` §6 (scope boundary, §6.5 guardrail, §6.6 scoped snapshot helper);
  - `ValidatorReportSchema-V0_1.md` §4 and §6 (`scopeExclusions`);
  - `doc/ValidatorSpecs/validator-config.spec.md`;
  - `doc/ValidatorSpecs/suite-owned/registry-lifecycle-builtin-custom.spec.md` §10 (configuration never carries registry records).
- **Earlier decisions on candidate collection:**
  - `validator-candidate-collection-slice-applicability-ownership.audit.md` (suite owns candidate mechanics, slices own applicability);
  - `validator-candidate-policy-value-authority-reassessment.audit.md` (candidate-policy values stay Naming-owned).
- **Measurement.** The suite's own entry points were called directly on each repository at scope `repo`: `prepareNamingValidatorInputs` and `prepareTreeStructureAdvisorInputs`. Each collected path was compared with `git ls-files` (tracked) and `git ls-files --others --ignored --exclude-standard` (ignored). Git was used only to describe the measurement, never as a scope rule (§11).
- **Not varied.** The working-tree state of the Validator and the React App. Their results reflect a checkout with no build output.

## 2. Current mechanics

| Mechanism | Owner | Applies to | What it excludes | Consumer can change it |
|---|---|---|---|---|
| Scope profiles (`includeRoots`, `includeRootFiles`) | Suite core (§6.1–6.2) | Every slice | Everything outside the selected scope | Through a Custom suite registry set |
| Nested-entry membership (#56) | Suite core (§6.6) | Every slice | Non-regular entries and unsafe symlinks, recorded in `scopeExclusions` with a reason | No |
| Naming walk exclusions | Naming registry `walk-exclusions` | Naming | Folders named `.git`, `.vite`, `coverage`, `dist` or `node_modules` at any depth; dot folders | Through a Custom Naming registry set; names only |
| Naming candidate policy (`reportableExtensions`, `reportableRootFiles`) | Naming values, suite-core contract | Naming | Files whose extension or root name is not reportable (for example `.wasm`) | Through a Custom Naming registry set |
| Tree walk exclusions | Hard-coded in Tree wiring | Tree | Folders named `.git`, `.next`, `.reports`, `.turbo`, `.yarn`, `coverage`, `dist` or `node_modules`; dot folders | No |
| Tree top-level folder scan | Hard-coded in Tree wiring | `TREE_UNEXPECTED_TOP_LEVEL_FOLDER` | Only `.git`, `node_modules` and dot folders. It reads the repository root directly, outside scope and walk exclusions | No |

Observations:
- **Three different name lists.** They decide by folder name at any depth, which is a heuristic, not a declaration. They predate this proposal and are kept unchanged (§11).
- **Tree's top-level scan is a separate population.** It is not derived from the scoped snapshot, so a folder both slices skip during the walk (`dist`) can still be flagged as an unexpected top-level folder.
- **`scopeExclusions` are per-entry and reason-coded.** They record entries the walk could not safely read. They are not a place for repository facts about origin.
- **Config is run input.** It may shape evidence (`linguisticProfile`, config spec §10.2). It never carries registry records.

## 3. Measured evidence

| Repository | Naming candidates | of which ignored | Tree selected paths | of which ignored | Tree top-level folders |
|---|---|---|---|---|---|
| Validator `65378e1` | 525 | 0 | 528 | 0 | 9, all tracked |
| React App `d955ca3`, fresh clone | 140 | 0 | 146 | 0 | 6, all tracked |
| MotionLab `0c15bfe`, working copy after `prebuild` and a build | 112 | 2 | 126 | 4 | `bridge`, `dist`, `docs`, `public`, `scripts`, `src` |

In MotionLab:
- **Generated files are evaluated.**
  - The 2 Naming candidates are the two `.js` files in `public/mediapipe-wasm/`. Both are reported `NAMING_MISSING_ROLE`.
  - Tree's 4 also include the two `.wasm` files.
  - That folder is the output of `scripts/sync-mediapipe-wasm.mjs`, the conceptual model's §7.1 example. It is copied from an installed package.
- **Generated output changes authored addresses.**
  - `git ls-files public` lists nothing: `public/` exists only because of the generated folder.
  - With it present, the addressed snapshot gives `bridge` `A`, `docs` `B`, `public` `C`, `scripts` `D` and `src` `E`, so the authored script is `D.1` (`A.D.1` from the repository root).
  - #221 measured the same file at `A.C.1` on tracked files. Addresses of authored files therefore depend on whether a build has run.
- **`dist/` is flagged.** Both walks skip it by name, but the top-level scan reports it as `TREE_UNEXPECTED_TOP_LEVEL_FOLDER`.

The other two MotionLab #6 findings, `bridge/` and the tool-required filenames, are not origin questions and stay out of scope (§11).

## 4. Dimensions kept separate

| Dimension | Question | In this proposal |
|---|---|---|
| Origin | Where did the artifact come from: written here, produced by a tool, copied from elsewhere? | Declared by the consumer, from a bounded vocabulary (§7.2) |
| Ownership | Who is responsible for its content? | Not modeled. A generated artifact's content is owned by its producer and source; nothing here records them |
| Responsibility | What is it for? | Not modeled; Naming's role semantics are unchanged |
| Representation | What form is it in: source, binary, bundle? | Not modeled; candidate policies already filter by extension |
| Validation eligibility | Does a given check evaluate it? | Decided per slice by its applicability policy (§7.4), never by origin alone |

The conceptual model treats origin as knowledge that should be explicit and kept distinguishable from authored content (§3.8, §3.9). A declaration is explicitly authored knowledge about origin. Nothing in this proposal infers origin.

Consequences:
- **Origin is not an exclusion rule.** A `generated` declaration removes the artifact from a slice only because that slice's policy says its current checks do not evaluate generated artifacts.
- **Relationships stay reachable.** A later capability that checks generated artifacts, the relationship between a producer and its output, or the correspondence between authored and generated representations can read the same declarations and evaluate those paths.

## 5. Ownership boundaries

| Party | Owns | Does not own |
|---|---|---|
| Consumer | Its declarations: which paths are artifacts of which origin | Any slice's applicability |
| Suite core | The declaration contract; validating, normalizing and resolving declarations against the collected population; exposing the resolved scope to every slice; reporting applied declarations | What a slice does with declared artifacts |
| Naming | Its applicability policy (which declared origins it evaluates); its candidate policy and walk exclusions, unchanged | Origin vocabulary, resolution mechanics |
| Tree | Its applicability policy, applied to both its walk population and its top-level folder scan; its known-shape policy, unchanged | Same as Naming |
| Structural Addressing | Unchanged: it addresses the occurrences Tree supplies | Any knowledge of origin |
| Future slices | Their own applicability policies | — |

This follows the §6.5 guardrail: suite scope answers which paths are in play and what is declared about them; slices answer what those paths mean and whether they apply.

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

- `artifacts`: optional array. When it is absent, behavior is exactly as today.
- Each entry is an object with exactly `path` and `origin`. Unknown fields are rejected, so fields can be added later only by contract amendment.
- **`path`:**
  - a repository-relative path in `/` form, naming one file or one directory;
  - a directory covers every descendant;
  - rejected: absolute paths, `.`, empty segments, `..`, a trailing `/`, and pattern characters (`*`, `?`, `[`, `]`, `{`, `}`);
  - matched lexically against the population's lexical paths, the spelling collected paths already keep (§6.6);
  - a path that exists only through a symlink matches only under the spelling the walk collected;
  - a declared path need not exist: generated output is often absent in a fresh clone, and an absent path is not an error.
- **`origin`:** one value from the contract's vocabulary (§7.2).
- **Uniqueness:** no two entries may name the same path, and no entry may lie inside another's directory. Each population path then has at most one declaration, and no precedence rule is needed.

### 7.2 Origin vocabulary

Initial vocabulary: `generated`, meaning the artifact is produced or materialized by a tool or script rather than written by hand in this repository. Both measured cases fit: `dist` is build output, and `public/mediapipe-wasm` is copied in by a script.

Further values, such as `vendored` or `external`, are added only by amendment, when a consumer needs one and a slice's policy has to distinguish it. No taxonomy is established beyond the values in use.

### 7.3 Resolution (suite core)

- **Validation.** Declarations are validated with the rest of the config, before any traversal, and failures stop the run as invalid config does (config spec §8): stderr diagnostic, exit code 1, no report.
- **Classification.** Resolution runs after scope collection, nested-entry membership and the slice's walk exclusions. It partitions the collected population into undeclared paths and paths covered by each declaration.
- **Nothing is dropped at this stage.** The resolved scope keeps the declared paths with their declaration, so a slice that evaluates them can use them. Whether to prune traversal of declared directories as an optimization is an implementation choice, allowed only where no slice in the run evaluates the declared origin.
- **Targets.** Resolution happens before target filtering, and targets apply to declared paths as to any others. A target inside a declared directory selects nothing for a slice that does not evaluate that origin. The declaration is still reported (§7.5).
- **Determinism.** Declarations are normalized and sorted by path. The partition does not depend on filesystem order.

### 7.4 Slice applicability

Each slice states, in its own contract and as slice-owned knowledge in code, which declared origins its current checks evaluate.

| Slice | Evaluates undeclared paths | Evaluates `generated` | Applies to |
|---|---|---|---|
| Naming | Yes | No | Its candidate set |
| Tree | Yes | No | Its selected paths, hence its addressed snapshot and evidence; its top-level folder scan, where a top-level directory wholly covered by a declaration Tree does not evaluate is not reported as unexpected |

The table records what Naming and Tree do now. A slice that later evaluates generated artifacts declares so in its own contract.

The applicability policy is not a registry and not consumer-configurable: it describes what a slice's checks mean, which is the slice's decision (§10, SD5).

### 7.5 Provenance in reports

- **Placement.** Each slice report envelope, and the matching runner `validators[]` entry's `meta`, gains an optional `artifactDeclarations` field. It is emitted only when the config declares at least one artifact.
- **Content.** One record per declaration, sorted by path: `{ "path", "origin", "evaluated", "matchedPaths" }`.
  - `evaluated` is whether the slice evaluates that origin.
  - `matchedPaths` is the number of the slice's in-scope population paths the declaration covers, after the slice's candidate policy and before target filtering.
  - Tree adds `"topLevelFolder": true` when its top-level scan omitted the declared directory.
- **No per-file records.** A declaration is reported once, whatever it covers. `matchedPaths: 0` records a declared path that is absent or already walk-excluded.
- **Not mixed with `scopeExclusions`.** Those remain per-entry records of unsafe or non-regular entries (#56). Declarations are repository facts with their own provenance.
- **Effect on findings.** Declarations never create findings themselves. Findings, counts and exit policy change only through the population each slice evaluates (§8).

Example for MotionLab's Naming report, with the §7.1 config:

```json
"artifactDeclarations": [
  { "path": "dist", "origin": "generated", "evaluated": false, "matchedPaths": 0 },
  { "path": "public/mediapipe-wasm", "origin": "generated", "evaluated": false, "matchedPaths": 2 }
]
```

### 7.6 Compatibility

- **No `artifacts` key:** no change in findings, counts, addresses, evidence, exit codes or report bytes, apart from the nondeterministic fields in §9.
- **`artifacts` present:** `configDigest` changes, as for any config change (config spec §10.3).
- **Schema:** `src/validator-config.schema.json` gains the key, so the package's schema file changes. Package distribution is otherwise unchanged.
- **Existing exclusions:** Naming's walk-exclusions registry, Tree's built-in walk list and Tree's top-level exclusions are untouched. A declaration adds to them and never re-includes what they exclude.
- **Unaffected:** registry records, the registry lifecycle, scope profiles and Structural Addressing contracts.

## 8. Expected downstream effects (MotionLab, with the §7.1 config)

These are intended consequences of a changed population, to be verified in the implementation, not treated as regressions:

| Effect | Without declarations | With declarations |
|---|---|---|
| Naming candidates | 112 | 110 |
| Naming `NAMING_MISSING_ROLE` (legacy-exception) | 63 | 61 |
| Tree selected paths | 126 | 122 |
| `public` in Tree's addressed snapshot | Present, `C` | Absent: no undeclared file remains under it |
| Addresses of `scripts` and `src` | `D`, `E` | `C`, `D`; the script is `A.C.1`, matching the tracked-only measurement (#221) |
| `TREE_UNEXPECTED_TOP_LEVEL_FOLDER` | `bridge`, `dist` | `bridge` |
| Tree Stage 2 and Stage 3 evidence | — | Any change listed and explained in the implementation PR |

The top-level scan still sees `public` as a folder in the working tree. It is not flagged before or after, so it is not affected.

## 9. Acceptance criteria for the implementation slice

1. **Unchanged without declarations.** Old and new code produce identical output on:
   - this repository at `main`;
   - the React App;
   - MotionLab;
   - existing fixtures.

   Excluded, by exact path only: `startedAt`, `endedAt`, `durationMs`, `sourceSnapshot.gitHeadSha`, and `sourceSnapshot.diagnostics.{isDirty,changedCount,untrackedCount}`, the same set as #128.
2. **MotionLab with declarations.**
   - The two generated-file Naming findings and the `dist` top-level finding are gone.
   - The effects in §8 are verified.
   - Any other change is identified and explained.
3. **Applicability enforced per slice.** A test-only applicability policy that evaluates `generated` sees the declared paths. This proves resolution does not drop them.
4. **Validation and determinism.**
   - Each invalid form in §7.1 stops the run as invalid config.
   - Declaration order does not change any output.
5. **Provenance.**
   - One record per declaration.
   - No per-file records.
   - No interaction with `scopeExclusions`.
6. **No inference.** No use of Git tracking, `.gitignore`, folder-name heuristics or consumer-specific roots for declarations.
7. **Contracts amended in the same slice:**
   - `ValidatorSuite-Contracts-And-Modes.md` §6.6;
   - `validator-config.spec.md`, with a new section;
   - `ValidatorReportSchema-V0_1.md` §4 and §6;
   - the Naming and Tree specs' applicability statements.
8. **Checks.** `npm test` passes, and `validate:naming` and `validate:tree` are unchanged on this repository.

## 10. Decision points for review

| Id | Decision | Recommendation | Alternatives |
|---|---|---|---|
| SD1 | Where declarations live | Validator config (§6, A) | Registry, scope profile, discovered file |
| SD2 | Initial origin vocabulary | `generated` only | Add `vendored` or `external` now, without a consumer |
| SD3 | Path matching | Exact repository-relative paths; directories cover descendants; no patterns | Glob patterns |
| SD4 | Overlapping declarations | Rejected | Allowed, with the longest path winning |
| SD5 | Where applicability is recorded | Slice-owned knowledge in code, stated in each slice's contract; not consumer-configurable | A slice registry, editable in a Custom set |
| SD6 | Report shape | `artifactDeclarations`, one record per declaration per slice, with `evaluated` and `matchedPaths` | A suite-level record only; per-file records |
| SD7 | Tree's top-level scan | Omits a top-level directory wholly covered by a declaration Tree does not evaluate | Leave the scan unchanged |

Deferred, not decided here: optional fields recording an artifact's producer or source (for example `scripts/sync-mediapipe-wasm.mjs` as producer of `public/mediapipe-wasm`). They would make the producer-to-output relationship explicit for later relationship validation. Adding them is additive under §7.1's closed object.

## 11. Out of scope

- **No inferred scope.** Git tracking, `.gitignore`, generated-file heuristics and consumer-specific roots are not used as declarations or scope rules.
- **Existing name-based exclusions are kept.** Unifying the three lists in §2 is a separate decision.
- **`bridge/` and known top-level folders**, which #192 keeps from growing per application.
- **Tool-required filenames** (`AGENTS.md`, `CLAUDE.md`), a Naming special-case question under #192.
- **No origin-aware addressing or counting**, and no Structural Addressing decision (D1–D6, O5). Addresses change in §8 only because the population changes.
- **No checks on declared artifacts themselves**, such as artifact availability or producer relationships. The proposal keeps them possible; it does not implement them.
- **No consumer changes.** MotionLab's adoption is a separate, later slice.

## 12. Verification of this proposal

```bash
npm test
npm run validate:tree
npm run validate:naming
```

Measurements in §3 and §8 used the suite's own entry points (`prepareNamingValidatorInputs`, `prepareTreeStructureAdvisorInputs`) at scope `repo`, with Git listings used only to describe the measured paths. The §8 "with declarations" column is expected, not measured: no declaration mechanism exists yet.
