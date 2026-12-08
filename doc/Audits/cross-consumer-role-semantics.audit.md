# Cross-Consumer Role Semantics Audit: `logic`, `results`, and composition roles

## Summary

This is the first bounded investigation under calculogic-validator#192 (cross-consumer convention alignment). It compares three filename roles across the convention documents, the Naming registries and three repositories:
- `logic` and pure computation (MotionLab inventory question V1)
- `results` as a CCS concern versus a filename role
- the boundary between `host`, `wiring` and `logic` for stateful runtime components (V2)

**Status:**
- **Audit snapshot.** It changes no convention document, registry, runtime behavior, finding, report shape or consumer repository.
- **Findings** are Informative: they record what the sources say.
- **Proposals** are Draft-Assumptions (`DocumentContentClassificationConvention-V1.md`). Each needs an owner decision and its own bounded slice before anything changes.

**Recommended outcome: no new role is needed for any of the three questions**, subject to owner decisions. In each case the governing role definition (Role Semantics Definitions in `FileNamingMasterList-V1_1.md`) is narrower or less precise than other parts of the same document:
- the usage guidance
- the Role to Extension Guidance
- CCS, the concern system the roles come from
- the repositories' actual practice

These are semantic-clarification and synchronization questions, not vocabulary gaps.

## 1. Sources and authority

| Source | Authority in this audit |
|---|---|
| `FileNamingMasterList-V1_1.md`, Role Semantics Definitions | Semantic authority for role meaning |
| Same document, usage-guidance sections and Role to Extension Guidance | Dependent guidance. Under its "Semantic authority and synchronization" rules, guidance "never define[s] a different meaning; where one differs … the entry governs and the guidance is corrected" |
| `CCS.md`, `General-NL-Skeletons.md` | Canonical concern system for UI configurations and shells. The master list states that some filename roles "map directly to CCS concerns" |
| `naming/src/registries/_builtin/roles.registry.json`, `agnostic-core-meanings.registry.json`, `category-role-perspective.registry.json` | Runtime eligibility and runtime-carried definition summaries. They must be implied by the semantic entry |
| This repository's own files (`65b0394`) | Evidence of practice, not authority |
| HCAToolkit/Calculogic_React_App (`d955ca3`) | Originating consumer; evidence of practice, not authority (see `AGENTS.md`) |
| HCAToolkit/calculogic-motionlab (`dc0d9db`), `docs/conventions/motionlab-files.inventory.md` | Independent consumer; its candidate roles are Draft-Assumptions |

No single repository's usage is treated as establishing canonical meaning.

## 2. Finding A: `logic` and pure computation (V1)

### What the sources say

| Source | Wording |
|---|---|
| Role entry (governs) | "interaction/state/behavior logic for a specific target"; use cases "event handling and transitions", "local behavior orchestration" |
| Usage guidance, `logic` | "event handling, state transitions, interaction logic" |
| Role to Extension Guidance, `*.logic.ts` | "**pure logic, state transforms, reducers, selectors, parsing, guards, behavioral helpers**" |
| CCS, Purity per Concern | "Logic – interaction, workflows, state, derived flags; no DOM, no CSS" |
| Registry `definition` | "Role for behavior, state, decisions, and response." |
| Agnostic core meaning of `logic` | `behavior`: "Actions, responses, decisions, state, and change over time." |

### Practice

- **This repository** uses `logic` for pure, deterministic computation: runtime converters (`naming-runtime-converters.logic.mjs`), projections, registry migration transforms (specified as "a deterministic, pure function" in `registry-lifecycle-builtin-custom.spec.md`), and Linguistic Foundation resolution and comparison ("pure functions over the result", `cfg-linguisticFoundation.md`). 163 of its non-test files carry the `logic` role.
- **Calculogic React App:** its `logic` files hold UI behavior: state, breakpoints, pane sizing and persistence, and request resolution.
- **MotionLab:** its open cases are vector and quaternion math, the hand-pose solver, anatomy reconstruction, coordinate retargeting, and encoders.

### Assessment

**Classification:** semantic clarification. The vocabulary is not missing anything.
- The Role to Extension Guidance and this repository's practice already treat pure computation as `logic`.
- The governing entry and CCS are written from a UI viewpoint (interaction, workflows, no DOM or CSS) and neither includes it nor excludes it.
- The registry summary ("behavior, state, decisions, and response") is already more agnostic than the entry. "Decisions" covers algorithmic choices, but "computation" or "transformation" is not named.

**Proposal P1 (Draft-Assumption):** clarify the `logic` entry so it covers computational as well as interactive behavior. A candidate wording, from the reviewer on #192:

> Defines computational or behavioral implementation for a semantic target: deterministic calculations and transformations, algorithmic processing and decision-making, interaction behavior and event handling, state transitions and lifecycle behavior, and local behavioral orchestration. Excludes responsibilities more specifically owned by another role (static knowledge, structural composition, integration wiring, contract-level validation, results-layer preparation). Classification follows the primary responsibility, not whether the implementation is pure, stateful, synchronous or asynchronous.

**Related precision point:** the extension guidance lists "parsing, guards" under `logic`, while the `contracts` entry owns "contract-boundary parsing/shape guard files". A clarified entry should keep the line the `contracts` entry already draws:
- parsing or guarding the terms of an agreement belongs to `contracts`
- other parsing belongs to `logic`

**Separate question, not proposed here:** whether the agnostic core meaning `behavior` should name computation or transformation, or whether computation needs a meaning of its own. Agnostic meanings are registry policy shared by every role in the category-role perspective, so this belongs in its own slice, after P1.

## 3. Finding B: `results`, concern versus filename role

### What the sources say

| Source | Wording |
|---|---|
| Role entry (governs) | "result-layer output shaping/mapping/preparation"; use cases "transforming domain/app data into result-friendly structures", "rendering-oriented output preparation in the results concern" |
| Usage guidance, `results` | "result shaping, result mapping, or result-layer output preparation" |
| Role to Extension Guidance, `*.results.tsx` / `*.results.ts` | "result shaping, mapping, **presentation assembly** for result output; may include **render-level result composition** if UI-facing" |
| CCS, Purity per Concern | "Results – derived outputs / readouts; no structure creation beyond what Build defines" |
| CCS, Decision Rules | "Counters, scores, derived summaries → Results"; "Results Is 'Where Data Ends': once you are just showing derived information (e.g., state summaries, counts, debug), it belongs in Results / ResultsStyle" |
| CCS, Folder Mapping | `.results.ts`, "or `.results.tsx` when JSX is emitted" |
| `General-NL-Skeletons.md` §7 | "What this configuration renders as 'results' (e.g. summary lines, scores, lists)" |
| Registry `definition` | "Role for output shaping and consumer-ready result modeling." |
| Agnostic core meaning of `results` | `output` only: "Consumer-ready result shaping." `presentation` is attached only to `build-style`, `results-style`, `cli` and the deprecated `view` |

### Practice

- **Calculogic React App:** `global-header-shell.results.tsx` renders a read-only diagnostic panel ("Render optional debug panel mirroring live header state"). It sits beside `global-header-shell.build.tsx`, `.logic.ts`, `.knowledge.ts`, `.build.css` and `.results.css`. One semantic target is decomposed by concern, as CCS's configuration model describes.
- **MotionLab** has three kinds of file here:
  - **Pure preparation:** `handInspection.ts`, `landmarkInspection.ts`, `vmcOutputStatus.ts`.
  - **Components that are mostly readouts:**
    - `HandMotionView.tsx`: joint-angle tables and state labels.
    - `StatusLine.tsx`: counters, timings and status text, plus one dismiss control.
    - `drawObservations.ts`: a canvas overlay of observed landmarks.
  - **Components that mix responsibilities:**
    - `InspectorPanel.tsx`: tab state and freeze sampling (Logic), tab and panel structure (Build), readouts (Results).
    - `LandmarkViewer.tsx`: subscription and animation-loop lifecycle (Logic), one canvas element (Build), drawing delegated to the overlay (Results).

  MotionLab's inventory followed the entry's narrower reading and classified all its components as `build`.

### Assessment

**Classification:** semantic clarification. The governing entry also looks narrower than the concern it maps to.
- In CCS, Results is the readout concern: it covers both preparing derived information and showing it.
- The Role to Extension Guidance already says so ("presentation assembly", "render-level result composition").
- The entry and the registry summary read as preparation only.
- The agnostic perspective gives `results` only `output` ("result shaping"), though the CCS concern also surfaces readouts.

Implementation technology does not decide the role, as the master list's "Concern vs Role vs Format" section already says: JSX does not make a file `build`, and imperative canvas drawing does not make it `logic`.

**Proposal P2 (Draft-Assumption):** clarify the `results` entry to cover both preparing and presenting derived outputs and readouts:
- **Preparation:** shaping, mapping and summarizing.
- **Presentation:** rendering readouts in any medium.
- **Constraint:** in CCS-governed UI, Results attaches to structure established by Build and does not create or reorder it.
- **The line against `build`:** responsibility, not technology. Owning a region's structure and anchors is `build`; showing derived information is `results`.

**Separate question, not proposed here:** whether the agnostic perspective for `results` should include `presentation` as well as `output`. It is registry policy, so it belongs in a separate slice after P2.

**Consumer note (informative, for MotionLab to decide; nothing to apply wholesale):**

| File | Reading under P2 |
|---|---|
| `handInspection.ts`, `landmarkInspection.ts`, `vmcOutputStatus.ts` | `results` (preparation), as already inventoried |
| `HandMotionView.tsx`, `StatusLine.tsx`, `drawObservations.ts` | `results` probable (presentation of readouts) |
| `InspectorPanel.tsx`, `LandmarkViewer.tsx` | Mixed. These are decomposition candidates in CCS's own pattern (one semantic target, several concern files), not candidates for reclassifying the whole component |
| `ControlBar.tsx` | `build`, unchanged |

**Scope note:** CCS is written for UI configurations and shells. It says nothing about non-UI code such as math libraries, process entry points or network bridges. For roles that map to CCS concerns, the agnostic statement has to come from the master list entry, which is one more reason the entries, not CCS, carry the clarifications.

## 4. Finding C: `host`, `wiring` and `logic` (V2)

### What the sources say

| Source | Wording |
|---|---|
| `host` entry (governs) | "composition host for a bounded structural or executable unit: it owns the assembly, placement, initialization, or coordination of the parts that form the unit, without owning those parts' internal responsibilities." Excludes a file that only exposes or forwards an entry (`entry`). Boundary note: existing single-line re-export `host` files are legacy |
| `wiring` entry (governs) | "integration glue connecting modules/contracts/adapters for a target"; "dependency hookups and module composition" |
| Role to Extension Guidance, `*.wiring.ts` | "composition/integration wiring; provider hookups, adapters, **orchestration, assembly**, registration, dependency linking" |
| Registry `definition`s | host: "assemble, place, initialize, or coordinate the parts of a bounded structural or executable unit"; wiring: "connecting modules, dependencies, or system parts" |

The overlap sits in the wiring entry's use case "module composition" and the wiring extension guidance's "orchestration, assembly". The `host` entry now defines both of these as composition.

### Practice

- **This repository:**
  - The two slice composition roots, `naming/src/naming-validator.wiring.mjs` (260 lines) and `tree/src/tree-structure-advisor.wiring.mjs` (448 lines), prepare inputs, resolve registries and run their slice. Both carry `wiring`.
  - Each slice's `host` file is a one-line re-export of its wiring file. That is the legacy case the host boundary note describes, which the current definition would call `entry`.
  - `linguistic-foundation.wiring.mjs` is headed "Concern File: Logic" and "Composes the prepared foundation: load …, convert …, and select the active one". That composition is the `host` meaning.
  - Several executable `host` files under `scripts/` hold substantial behavior inline, for example `addressing-get-tree.host.mjs` (377 lines).
- **Calculogic React App:** `GlobalHeaderShell/index.tsx`, under the barrel special-case name, "Wire[s] logic bindings to build/results concerns". Its `global-header-shell.logic.ts` "Orchestrate[s] header state … and bindings for build/results concerns".
- **MotionLab:** `PerceptionApp`, `PerceptionPipeline`, `ClipRecorder`, the frame sources and the bridge server and relay all hold state across frames, and several of them also coordinate other parts.

### Assessment

**Classification:** semantic clarification plus a guidance correction. Practice in this repository partly predates the current `host` definition (calculogic-validator#162), so the divergence there is legacy, not a defect.

**Proposal P3 (Draft-Assumption):** state the boundary by what a file owns:
- **`host`** composes a unit: it decides which parts form it, constructs and initializes them, and establishes the unit's starting point.
- **`wiring`** connects parts it does not compose: hookups, registrations, bindings and adapter attachment between independently owned responsibilities.
- **`logic`** implements behavior within one responsibility, including stateful lifecycles, queues and state machines.
- **Statefulness, size and coordination of internal steps are not criteria.** A recorder managing its write queue is `logic`; the file that constructs that recorder and connects it to a pipeline is `host` or `wiring`.

P3 also corrects the wiring entry's "module composition" use case and the wiring extension guidance's "orchestration, assembly" so they no longer overlap with the `host` meaning.

**Not proposed:** renaming this repository's `*.wiring.mjs` composition roots or its re-export `host` files. The rename policy applies: rename when a file is substantially edited or its responsibility is clarified, not for consistency alone.

## 5. Cross-source alignment

| Mismatch | Kind | Direction proposed |
|---|---|---|
| `logic` entry versus extension guidance and practice | Entry less complete than guidance and practice | Clarify the entry (P1); then check that the guidance is implied by it |
| `results` entry versus CCS, General-NL-Skeletons and extension guidance | Entry narrower than its originating concern | Clarify the entry (P2) |
| `wiring` entry and guidance versus the `host` entry | Overlapping use cases after the `host` definition was sharpened (#162) | Clarify the boundary and correct the guidance (P3) |
| Registry summaries for `logic` and `results` | Runtime summaries that must be implied by the entry | Re-check after P1 and P2; edit only if no longer implied |
| Agnostic perspectives for `logic` (`behavior`) and `results` (`output`) | Possibly too narrow for computation and readout presentation | Separate registry slice, after P1 and P2 |

Under the synchronization rules, the entry governs and guidance is corrected to match it. In these three cases the guidance records the broader meaning that practice already follows. The owner decision is therefore whether to clarify the entries (P1–P3) or to narrow the guidance and accept that existing files no longer match. This audit recommends clarifying the entries: it keeps current practice valid and adds no vocabulary.

## 6. Classification of the questions

| Question | Semantic clarification | New vocabulary | Incomplete operationalization | Consumer classification affected by governing guidance |
|---|---|---|---|---|
| V1 pure computation | yes (P1) | no | no | no |
| `results` concern versus role | yes (P2) | no; agnostic meaning open | no | yes: MotionLab display-component candidates, which followed the governing entry as written |
| V2 host, wiring and logic | yes (P3) | no | legacy names in this repository | open per file |

## 7. Recommended next slices (each its own issue under #192)

1. **P1:** `logic` entry clarification (master list only; registry summary checked for implication).
2. **P2:** `results` entry clarification (master list only, same check).
3. **P3:** `host`/`wiring`/`logic` boundary and the wiring guidance correction (master list only).
4. **After 1–3:** agnostic core meaning review for `behavior` and `output` (registry policy, with its own registry-shape checks).
5. **Consumer side, after 1–3 are decided:** MotionLab updates its inventory, and its `motion/math/` naming pilot resumes. That pilot is evidence for V1 and V6, not a ruling on them.

## 8. Not covered

- Other inventory questions under #192: V3 external boundaries and `adapter`, V4 representations, V5 test support, V6 semantic-name scoping, V7 folder names, V8 entry points and V10 command-line configuration.
- Changes to any document other than this audit and its index entry, any registry or runtime change, and any consumer change.

## Corrections

- **2026-12-08 (calculogic-validator#195), wording only; no finding changed.**
  - **§6:** the column "Consumer misclassification" is renamed "Consumer classification affected by governing guidance". MotionLab's inventory applied the `results` entry as it was written. The candidates were affected by the narrower governing definition, not by a misapplication of it.
  - **Summary:** "no new role is needed" is stated as the recommended outcome, subject to owner decisions, as the #193 review asked.
