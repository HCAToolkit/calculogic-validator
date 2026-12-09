# Calculogic File Naming Master List (V1.2)

## Document Status

- **Document Type:** Canonical Naming Specification
- **Status:** Active (Incremental Adoption)
- **Version:** V1.2
- **Effective Scope:** New files, renamed files, refactored/split files, generator-produced files targeting canonical naming
- **Adoption Mode:** Incremental (legacy exceptions allowed until touched/replaced)
- **Owner:** Calculogic Architecture / Repo Naming Contract
- **Primary Audience:** Maintainers, contributors, tooling authors, validators, AI-assisted refactor workflows
- **Last Reviewed:** 2026-02-22
- **Review Trigger:** When adding/changing canonical roles, validator behavior, provenance normalization, or exception policy

## Related Documents

- **Validator / Naming Check Script Spec:** `doc/ConventionRoutines/NamingValidatorSpec.md`
- **Validator Suite Contracts / Modes:** `doc/ConventionRoutines/ValidatorSuite-Contracts-And-Modes.md`
- **Provenance Token Spec (NL/C):** Deferred as a separate spec; this document is currently the source for filename normalization rules.
- **Architecture / Module Boundary Docs:**
  - `doc/ConventionRoutines/CCS.md`
  - `doc/ConventionRoutines/CCPP.md`
  - `doc/ConventionRoutines/General-NL-Skeletons.md`
  - `doc/ConventionRoutines/NL-First-Workflow.md`
- **Health Check / Reconciliation Docs (naming-related findings):** Deferred until a naming-focused pass is published under `doc/HealthChecks/...`.

## Change Control Rules

- Changes to canonical roles **must** update:
  - Role Registry
  - Normalization Rules for Provenance Tokens (NL/C)
  - Validation Rules / validator registry
  - Examples and Non-Examples (if impacted)
- Changes to exception handling **must** update:
  - Allowed Special Cases and Reserved Filenames
  - Validator Rollout Guidance (if enforcement behavior changes)
- Prefer additive, explicit changes over silent wording tweaks that alter meaning.

## Purpose

Define a canonical, explicit, parseable naming system for code files so that:

- humans can understand file purpose immediately
- AI/devs can follow consistent patterns
- validators can parse filenames deterministically
- future exporters/checkers can generate and verify files reliably

This spec is intentionally explicit and semantic (no guessing/inference required).

---

## Table of Contents

- [Purpose](#purpose)
- [Scope and Adoption Policy (V1.2)](#scope-and-adoption-policy-v12)
  - [Scope (what this applies to)](#scope-what-this-applies-to)
  - [Legacy file reality (important)](#legacy-file-reality-important)
  - [Adoption rule](#adoption-rule)
- [NL Split Refactor Naming Guidance (Incremental, Semantic-First)](#nl-split-refactor-naming-guidance-incremental-semantic-first)
  - [Where numbering should live for NL split workflows](#where-numbering-should-live-for-nl-split-workflows)
  - [NL Split Examples and Non-Examples](#nl-split-examples-and-non-examples)
  - [Visual pattern recognition without filename churn](#visual-pattern-recognition-without-filename-churn)
- [Core Filename Grammar](#core-filename-grammar)
  - [Canonical pattern](#canonical-pattern)
  - [Examples](#examples)
- [Segment Definitions](#segment-definitions)
  - [`semantic-name`](#semantic-name)
  - [`role`](#role)
  - [`ext`](#ext)
  - [Concern vs Role vs Format (Important)](#concern-vs-role-vs-format-important)
  - [Concern (CCS meaning)](#concern-CCS-meaning)
  - [Filename role (this document)](#filename-role-this-document)
  - [Extension/format (implementation detail)](#extensionformat-implementation-detail)
- [Delimiter Rules](#delimiter-rules)
  - [Use `-` for semantic words](#use---for-semantic-words)
  - [Use `.` for role suffix separation](#use--for-role-suffix-separation)
- [Role Registry Master List V1](#role-registry-master-list-v1)
  - [Role Category Registry](#role-category-registry)
    - [Surface Registry (deterministic set)](#surface-registry-deterministic-set)
    - [Role Categories (deterministic set)](#role-categories-deterministic-set)
    - [Category ↔ Surface Allowance Matrix (governance)](#category--surface-allowance-matrix-governance)
    - [Role Status Values (deterministic vocabulary)](#role-status-values-deterministic-vocabulary)
    - [Role Change-Control Rules](#role-change-control-rules)
    - [Agnostic Core Meanings (deterministic set)](#agnostic-core-meanings-deterministic-set)
    - [Role meaning assignments and style inheritance](#role-meaning-assignments-and-style-inheritance)
    - [Semantic authority and synchronization](#semantic-authority-and-synchronization)
    - [Validator taxonomy compatibility (naming slice)](#validator-taxonomy-compatibility-naming-slice)
    - [Governance validity rule (taxonomy)](#governance-validity-rule-taxonomy)
  - [Role Semantics Definitions](#role-semantics-definitions)
    - [Active Roles](#active-roles)
    - [Deprecated Roles](#deprecated-roles)
    - [Provisional Roles (Documented, Not Finalized)](#provisional-roles-documented-not-finalized)
    - [Planned role lanes (semantics not yet documented)](#planned-role-lanes-semantics-not-yet-documented)
    - [Unregistered role candidates](#unregistered-role-candidates)
  - [Role Decision Rubric](#role-decision-rubric)
  - [Primary Concern Roles](#primary-concern-roles)
    - [`build`](#build)
    - [`build-style`](#build-style)
    - [`logic`](#logic)
    - [`knowledge`](#knowledge)
    - [`results`](#results)
    - [`results-style`](#results-style)
  - [Structural / Composition Roles](#structural--composition-roles)
    - [`host`](#host)
  - [Integration / Support Roles](#integration--support-roles)
    - [`wiring`](#wiring)
    - [`contracts`](#contracts)
  - [Optional / Future Roles (Semantics Not Yet Documented)](#optional--future-roles-semantics-not-yet-documented)
    - [`adapter` (optional future)](#adapter-optional-future)
    - [`registry` (optional future)](#registry-optional-future)
    - [`selector` (optional future, use carefully)](#selector-optional-future-use-carefully)
- [Legacy Migration and Rename Policy (V1.2)](#legacy-migration-and-rename-policy-v12)
  - [Do not mass-rename by default](#do-not-mass-rename-by-default)
  - [Rename when it is justified](#rename-when-it-is-justified)
  - [Commit hygiene for renames](#commit-hygiene-for-renames)
  - [Superseding legacy names](#superseding-legacy-names)
- [Semantic Naming Rules Master List V1](#semantic-naming-rules-master-list-v1)
  - [Rule 1 — File names must be explicit](#rule-1--file-names-must-be-explicit)
  - [Rule 2 — Prefer concrete target names](#rule-2--prefer-concrete-target-names)
  - [Rule 3 — Subparts belong in semantic-name](#rule-3--subparts-belong-in-semantic-name)
  - [Rule 4 — Avoid generic semantic names unless scoped](#rule-4--avoid-generic-semantic-names-unless-scoped)
  - [Rule 5 — One file, one primary role](#rule-5--one-file-one-primary-role)
- [Filename Parsing Rules V1](#filename-parsing-rules-v1)
  - [Parsing assumptions](#parsing-assumptions)
  - [CSS Modules parsing example (important)](#css-modules-parsing-example-important)
- [Normalization Rules for Provenance Tokens (NL/C)](#normalization-rules-for-provenance-tokens-nlc)
  - [Filename → Token role normalization](#filename--token-role-normalization)
  - [Filename semantic-name → Token file key normalization](#filename-semantic-name--token-file-key-normalization)
  - [Canonical token format](#canonical-token-format)
- [Examples and Non-Examples](#examples-and-non-examples)
  - [Good examples](#good-examples)
  - [Bad examples](#bad-examples)
- [Validation Rules V1 (for future script/test)](#validation-rules-v1-for-future-scripttest)
- [Change Policy V1](#change-policy-v1)
- [Validator Rollout Guidance (V1.2)](#validator-rollout-guidance-v12)
  - [Recommended validator modes](#recommended-validator-modes)
  - [Important](#important)
- [Suggested Initial Active Role Set](#suggested-initial-active-role-set)
- [Role to Extension Guidance (Recommended, Non-Binding) (V1.2)](#role-to-extension-guidance-recommended-non-binding-v12)
  - [Recommended patterns](#recommended-patterns)
  - [Notes](#notes)
- [Allowed Special Cases and Reserved Filenames (V1.2)](#allowed-special-cases-and-reserved-filenames-v12)
  - [1) Barrel files](#1-barrel-files)
  - [2) Framework / tool required filenames](#2-framework--tool-required-filenames)
  - [3) Route / entrypoint convention files (if applicable)](#3-route--entrypoint-convention-files-if-applicable)
  - [4) Test files (if/when covered by separate test naming spec)](#4-test-files-ifwhen-covered-by-separate-test-naming-spec)
  - [5) Type declaration and ambient files](#5-type-declaration-and-ambient-files)
- [Rename Impact Checklist (V1.2)](#rename-impact-checklist-v12)
  - [Required checks](#required-checks)
  - [Sanity checks](#sanity-checks)

---

## Scope and Adoption Policy (V1.2)

This document defines the canonical naming contract for Calculogic code files.

### Scope (what this applies to)

This spec applies to:

- all new files
- all renamed files
- files that are split/refactored as part of architecture work
- files introduced by tooling/generators that target the canonical pattern

### Legacy file reality (important)

Existing files that predate this spec may not follow the canonical pattern yet.

That is allowed temporarily.

Legacy files should be treated as:

- allowed legacy exceptions until touched by meaningful refactor work
- candidates for migration during targeted cleanup passes
- subject to this spec once renamed/replaced

### Adoption rule

Do not block progress solely because unrelated legacy filenames do not match this spec.

Apply this spec incrementally and deliberately.

---

## NL Split Refactor Naming Guidance (Incremental, Semantic-First)

For NL documentation split migrations (for example, evolving `cfg-buildSurface.md` into semantic split docs):

- Prefer **stable semantic filenames** that describe enduring responsibility/scope.
- Avoid churn-prone positional filename numbering schemes that require renaming when slice order changes.
- Keep migration ordering/continuity in NL content structures (headings, mapping tables, provenance tokens, and optional manifests/index docs).

### Where numbering should live for NL split workflows

Use numbering/provenance continuity in:

- section headings and migrated atom references,
- legacy-to-canonical mapping tables,
- provenance tokens and migration status rows,
- optional manifest/index views for scanability.

Do **not** require positional filename prefixes solely to preserve order.

### NL Split Examples and Non-Examples

**Examples (preferred semantic stability):**

- `cfg-buildSurface-layoutAndAnchors.md`
- `cfg-buildSurface-panelStateAndPersistence.md`
- `cfg-buildSurface-previewAndInspectorFlows.md`

**Non-examples (positional churn risk):**

- `01-cfg-buildSurface.md`, `02-cfg-buildSurface.md`, `03-cfg-buildSurface.md`
- `cfg-buildSurface-part1.md`, `cfg-buildSurface-part2.md` when parts are expected to reorder over time

### Visual pattern recognition without filename churn

When visual ordering is needed, prefer a manifest/index document that lists semantic files in desired reading order instead of encoding order into filenames.

## Core Filename Grammar

### Canonical pattern

`<semantic-name>.<role>.<ext>`

Where `<ext>` may be a simple extension (e.g. `ts`, `tsx`, `css`) or a recognized compound format suffix (e.g. `module.css`).

### Examples

- `leftpanel.host.tsx`
- `leftpanel-tab-selector.wiring.ts`
- `canvas-dropzone.logic.ts`
- `buildsurface-layout.build.tsx`
- `rightpanel.results-style.css`
- `buildsurface.build-style.module.css`

---

## Segment Definitions

### `semantic-name`

**What it means:**  
The target and/or subtarget the file is about (what the file is for).

**Rules:**

- uses kebab-case
- should be explicit and descriptive
- should identify the UI section, feature area, or subpart
- may include multiple semantic segments joined by `-`

**Examples:**

- `leftpanel`
- `leftpanel-tab-selector`
- `buildsurface-panel-layout`
- `canvas-dropzone`
- `rightpanel-inspector`

**Non-examples:**

- `helpers`
- `utils`
- `stuff`
- `misc`
- `temp`

### `role`

**What it means:**  
The canonical architectural purpose of the file (what role the file plays).

**Rules:**

- uses a value from the Role Registry
- role is always the final segment before extension
- role is separated from semantic-name with a `.`

**Examples:**

- `host`
- `wiring`
- `build`
- `logic`
- `build-style`

### `ext`

**What it means:**  
The file extension / implementation format/language.

**Examples:**

- `ts`
- `tsx`
- `css`
- `module.css` _(CSS Modules format)_

**Notes:**

- extension/format does not define architecture role
- role naming is separate and explicit (never inferred from extension alone)
- `module` in `.module.css` means **CSS Modules file format** (tooling-scoped CSS), **not** a Calculogic concern/role/module type
- treat `.module.css` as an implementation-format detail, not a canonical filename role

---

## Concern vs Role vs Format (Important)

This document uses **role** for filename classification.  
That is related to, but not always identical to, CCS concern naming.

### Concern (CCS meaning)

A **concern** is an architectural responsibility category in the Calculogic concern system (CCS), such as:

- `build`
- `build-style`
- `logic`
- `knowledge`
- `results`
- `results-style`

These describe the primary kind of responsibility a file/module handles.

### Filename role (this document)

A **filename role** is the canonical role segment used in `<semantic-name>.<role>.<ext>`.

Some filename roles map directly to CCS concerns (for example `build`, `logic`, `results-style`).

Other filename roles are **structural/support roles** and are not additional CCS concerns, such as:

- `host`
- `wiring`
- `contracts`

These roles describe composition/support responsibilities in the naming system.

### Extension/format (implementation detail)

The extension/format describes how a file is implemented, not what architectural role it serves.

Examples:

- `ts`
- `tsx`
- `css`
- `module.css` _(CSS Modules format)_

Examples of the split:

- `buildsurface.build-style.module.css`
  - `build-style` = filename role (concern-aligned)
  - `module.css` = implementation format (CSS Modules)
- `content-resolution.contracts.ts`
  - `contracts` = filename role (support role)
  - `ts` = implementation format

  ***

## Delimiter Rules

### Use `-` for semantic words

Use hyphens inside the semantic name.

- ✅ `leftpanel-tab-selector`
- ✅ `canvas-dropzone`
- ❌ `leftpaneltabselector` (harder to read)
- ❌ `leftpanel_tab_selector` (not preferred unless repo standard changes)

### Use `.` for role suffix separation

<a id="role-suffix-separation-rule-important"></a>

Use a dot to separate semantic-name from role.

- ✅ `leftpanel-selector.wiring.ts`
- ✅ `leftpanel.host.tsx`
- ❌ `leftpanel-selector-wiring.ts` (ambiguous role vs semantic segment)

---

## Role Registry Master List V1

This is the canonical role list for filenames.  
(You can expand later through a change process.)

### Role Category Registry

### Surface Registry (deterministic set)

Surface is a taxonomy class for how an artifact is consumed. Surface is governance metadata in this master list; it is not yet enforced by the naming validator runtime.

All taxonomy entries that declare surface constraints MUST use one or more values from the bounded list below.

- `runtime`: shipped/executed product code.
- `tooling`: developer automation (build/lint/codegen/CLIs/migrations).
- `quality`: tests/fixtures/mocks/benchmarks.
- `docs`: human-facing documentation artifacts.
- `data`: structured payload artifacts consumed by runtime/tooling/quality.
- `config`: configuration artifacts.
- `ops`: operational/infrastructure artifacts.
- `generated`: machine-generated outputs.
- `vendor`: third-party/vendored code/assets.
- `experimental`: prototypes/spikes with relaxed rules.
- `examples`: demos/tutorial sample code.
- `assets`: non-code static assets.

Surface change-control notes:

- Surface additions/removals MUST be documented in this section before use in policy/validator logic.
- `generated`, `vendor`, `experimental`, and `examples` are governance-important for exception policy but are not role-assignment targets by default.
- Surface-aware validity remains governance-first until naming runtime adds explicit surface classification inputs.

#### Role Categories (deterministic set)

Every role entry in [Role Semantics Definitions](#role-semantics-definitions) MUST declare one intended category from the bounded list below.

- `concern-core`: core Calculogic concern roles that represent primary concern responsibilities.
- `concern-style`: style-partner concern roles dedicated to visual/layout styling concerns.
- `surface-system`: runtime system surface composition/entry routing roles.
- `architecture-support`: architecture support/wiring/composition/contract boundary roles.
- `data-model`: shape/model boundary roles.
- `configuration`: configuration/settings/environment roles.
- `operations-support`: operational/deploy/infra support roles.
- `observability`: logging/telemetry roles.
- `security`: auth/crypto/secrets-loader boundary roles.
- `localization`: i18n/locale roles.
- `build-system`: build/packaging system roles.
- `migration`: migration roles.
- `performance`: performance-focused roles.
- `concurrency`: worker/concurrency roles.
- `persistence`: storage/cache roles.
- `networking`: transport/network boundary roles.
- `documentation`: documentation-only filename roles (spec/policy/workflow/plan/audit/healthcheck/inventory/note).
- `indexing-registry`: stable indexing/catalog/registry/anchor/identifier-style roles (organized reference collections; a state-oriented record of existing artifacts is the `documentation` role `inventory`).
- `integration-adapter`: adapter/mapper/resolver boundary translation roles (member-role semantics not yet documented in this master list).
- `quality-support`: quality artifact roles (test/fixture/mock/benchmark).
- `deprecated`: historical role segments retained for detection and migration guidance.

#### Category ↔ Surface Allowance Matrix (governance)

The table below is canonical taxonomy policy for allowed category/surface pairings. Runtime validation of this matrix is deferred.

- `concern-core` → `runtime`
- `concern-style` → `runtime`
- `surface-system` → `runtime`
- `architecture-support` → `runtime`, `tooling`, `quality`
- `indexing-registry` → `runtime`, `tooling`, `quality`, `data`
- `integration-adapter` → `runtime`, `tooling`, `quality`
- `data-model` → `runtime`, `tooling`, `quality`, `data`
- `configuration` → `runtime`, `tooling`, `config`
- `operations-support` → `ops`, `tooling`
- `observability` → `runtime`, `tooling`, `ops`
- `security` → `runtime`, `tooling`, `ops`
- `localization` → `runtime`, `data`
- `build-system` → `tooling`, `ops`, `config`
- `migration` → `tooling`, `ops`, `quality`
- `performance` → `runtime`, `tooling`, `quality`
- `concurrency` → `runtime`, `tooling`
- `persistence` → `runtime`, `tooling`, `quality`
- `networking` → `runtime`, `tooling`, `quality`
- `documentation` → `docs`
- `quality-support` → `quality`
- `deprecated` → all surfaces (detection/migration only)

#### Role Status Values (deterministic vocabulary)

Every role entry in [Role Semantics Definitions](#role-semantics-definitions) MUST declare one status from the bounded list below.

Status values are scoped to entries in this master list. They describe semantic and lifecycle intent; they do not determine runtime eligibility, which the resolved Naming registry set determines (`NamingValidatorSpec.md`, Role Registry Metadata). A role that the runtime admits but that has no entry in Role Semantics Definitions has no status here, and its runtime admission does not imply `active`.

- `active`: current role whose semantics are established in this document.
- `deprecated`: historical role retained for detection, migration, or compatibility guidance; new filenames should not use it.
- `provisional`: current role whose semantics are documented here but not finalized; it carries a finalization plan.

#### Role Change-Control Rules

- A role segment MUST have an entry in Role Semantics Definitions (category, status, and semantics) before it becomes runtime-eligible in the Builtin registry. This gate applies prospectively: roles that the Builtin registry already admits without an entry are legacy exceptions (see Documentation debt below). Their runtime use is not invalidated; each is reconciled by adding an entry (`active` or `provisional`) or by a separate registry decision.
- Provisional roles MUST include a finalization plan note describing what evidence/conditions would make the role `active` versus removed/renamed.
- Deprecated roles MUST include a deprecation note and migration intent (manual migration intent is acceptable; no automatic mapping promise required).
- Role meaning changes MUST update the semantics definition block in this document first, then any downstream validator/spec references. A change to a registry `definition` that alters a role's meaning is a role meaning change.
- Agnostic core meaning changes MUST update [Agnostic Core Meanings](#agnostic-core-meanings-deterministic-set) first, then the agnostic-core-meanings registry. Adding, splitting, renaming or removing a meaning additionally requires the reasoning need that justifies it (granularity rule below).

#### Agnostic Core Meanings (deterministic set)

Agnostic core meanings are a small vocabulary for the kind of contribution a role makes, independent of its category and its name. They are coarser than roles: several roles share a meaning, and one role can carry several.

**Granularity rule.** A meaning is added or split only when a reasoning need requires the distinction. A distinction that the roles already express stays at the role level. For example, `host` and `wiring` both carry `structure`, and their ownership difference is stated in their role entries. The meaning layer does not repeat the role vocabulary.

| Meaning | Central concept | Definition |
| --- | --- | --- |
| `structure` | Organization and relationships | Composition, arrangement, assembly, and relationships of parts within a whole. |
| `behavior` | Operations and activity | Actions, computations, transformations, decisions, responses, state transitions, and other operational activity. |
| `reference` | Established information | Declarative meaning, static knowledge, reusable facts, or domain reference content. |
| `output` | Deliverable information | Preparation and delivery of derived information or results for consumption. |
| `presentation` | Treatment of what is surfaced | Arrangement, formatting, and treatment of information, capabilities, or deliverables to support perception and usability. |

Notes:

- `behavior` covers computation because computation and behavior both describe what an artifact does, rather than what it contains, declares, delivers or presents.
- `output` covers both preparing derived information and delivering it, including surfacing it through an output surface such as a rendered readout.
- `presentation` is the treatment of something being surfaced. It is broader than visual styling: console formatting and accessible formatting are also `presentation`.
- Role entries use "presenting" in its everyday sense. When the `results` entry speaks of presenting readouts, it means delivering them through an output surface, which is `output`. Three aspects stay distinct: output preparation and output presentation are owned by `results` (`output`), and presentation styling by `results-style` (its `presentation` overlay).

**Ownership.** The meanings and the role meaning assignments are owned by the Naming slice: both registries are Naming inventory registries. Another slice that needs them reaches them through a declared bridge (`registry-lifecycle-builtin-custom.spec.md`, §9.4). None exists at this revision.

#### Role meaning assignments and style inheritance

The resolved Naming category-role perspective assigns each role its `agnosticCoreMeanings`, a non-empty list. Meaning lists are sets: order and duplicates carry no meaning, and comparisons treat them as sets.

A perspective entry with `inheritsFrom` is a derived role: it takes its parent's meanings as `baseMeanings` and adds `overlayMeanings`. For a derived role with base B and overlay O:

1. **Base equals parent.** B equals the parent role's `agnosticCoreMeanings`.
2. **Union.** The role's `agnosticCoreMeanings` equals B together with O.
3. **Overlay adds.** O is non-empty and shares no meaning with B: an overlay contributes at least one meaning the base lacks, rather than restating one.
4. **Depth one.** The parent role does not itself declare `inheritsFrom`. This excludes chains and cycles, including a role inheriting from itself.

A derived role declares `baseMeanings`, `overlayMeanings` and `agnosticCoreMeanings`. Roles without `inheritsFrom` are not subject to these rules.

Depth one is a deliberate bound of the current model, not a claim that deeper inheritance is semantically invalid. It keeps inheritance resolution non-recursive and Custom validation simple, which the current derived roles need. A future reasoning need could justify deeper inheritance through a deliberate revision of this section.

These rules describe registry validity for every resolved set, Builtin or Custom.

Current derived roles:

| Role | Parent | Base | Overlay |
| --- | --- | --- | --- |
| `build-style` | `concern-core` / `build` | `structure` | `presentation` |
| `results-style` | `concern-core` / `results` | `output` | `presentation` |

**Enforcement.** Naming's registry-set validation (`validateNamingRegistrySet`), which the registry lifecycle runs for every registry root, enforces rules 1–4 together with the meaning and parent references (calculogic-validator#197). A Custom set that breaks a rule is reported as an invalid Custom issue. While it is inactive it never blocks a run. While it is active, runs are blocked until it is repaired or the Builtin set is selected. Lifecycle edits stay possible, because an edit is refused only for failures it introduces. Validation reports one failure per registry, the first it reaches, so other failures in the same registry stay hidden until it is fixed. An edit that repairs only the reported failure exposes the next one, and `edit` refuses it as introduced. Two recovery paths exist. Through commands, `edit-check` names each exposed failure in turn, and one edit document that repairs every failure in the registry is applied atomically. Alternatively, Custom files may be edited directly as JSON (`registry-lifecycle-builtin-custom.spec.md`), with `registry:status` reporting the next failure after each fix. This limitation predates the inheritance rules and applies to every Naming registry check. A broader improvement is tracked separately (calculogic-validator#206).

#### Semantic authority and synchronization

Each taxonomy fact has one owner. Other places that state the fact are dependent copies.

| Fact | Owner | Dependent copies |
| --- | --- | --- |
| Role meaning | The role's entry in [Role Semantics Definitions](#role-semantics-definitions) | The usage-guidance sections later in this document (Primary Concern Roles, Structural / Composition Roles, Integration / Support Roles, Optional / Future Roles); the `definition` field of the Naming roles registry |
| Intended category of a role | The entry's **Category** line | none |
| Runtime category of a role | The resolved Naming category-role perspective registry | none |
| Runtime eligibility | The resolved Naming registry set (`NamingValidatorSpec.md`, Role Registry Metadata) | none |
| Semantic maturity and lifecycle intent | The entry's **Status** line and finalization or deprecation notes; for roles without an entry, their placement under Planned role lanes or Optional / Future Roles | none |
| Category meaning | [Role Categories](#role-categories-deterministic-set) | The `definition` field of the Naming categories registry |
| Agnostic core meaning | [Agnostic Core Meanings](#agnostic-core-meanings-deterministic-set) | The `definition` field of the Naming agnostic-core-meanings registry |
| Rules for role meaning assignments and inheritance | [Role meaning assignments and style inheritance](#role-meaning-assignments-and-style-inheritance) | none |
| Runtime meaning assignment of a role | The resolved Naming category-role perspective registry | none |

Rules for dependent copies:

- Usage-guidance sections add guidance and examples. They never define a different meaning; where one differs from the Role Semantics Definitions entry, the entry governs and the guidance is corrected.
- A registry `definition` is a runtime-carried summary of the meaning defined here. It must be implied by that meaning and does not define meaning of its own. This applies to role, category and agnostic core meaning definitions alike.
- The runtime category of a role that has an entry here should equal the entry's intended category.

Synchronization:

- Semantic changes originate in this document. Registry changes implement approved intent.
- A mismatch between this document and the registry is first classified as one of: an approved semantic decision not yet implemented in the registry; outdated documentation; or an unintended runtime divergence. It is then resolved by an owner decision. Neither side overrides the other automatically.
- No automated synchronization check exists; mismatches are found by review.
- Role candidates recorded outside this document (for example in Naming notes) are transitional. Their decisions are carried into this document ([Unregistered role candidates](#unregistered-role-candidates)); the original record remains as historical context.

Documentation debt and open reconciliation items (at this revision):

- Legacy exceptions to the eligibility gate: every role that the Builtin registry admits and that appears here only under Planned role lanes or Optional / Future Roles, without an entry in Role Semantics Definitions.
- Role registry summaries: the Builtin roles registry's `definition` fields for `logic` and `results` are implied by their entries but incomplete: they do not name computation and readout presentation. A data-only alignment follows (calculogic-validator#201).
- Role registry alignment (resolved): the Builtin registry places `host` under `architecture-support`, and its `definition` fields for `host`, `build`, `contracts` and `healthcheck` summarize the entries below (calculogic-validator#162, B3).

#### Validator taxonomy compatibility (naming slice)

- This master list defines the full intended taxonomy, including richer categories and explicit category↔surface policy.
- This master list owns taxonomy semantics. It does not own the runtime role inventory: which roles and categories the naming validator runtime recognizes, and with which status, is determined by the resolved Naming registry set (Builtin or Custom). Runtime eligibility requires both category-role perspective membership and `active` status; see `NamingValidatorSpec.md` (Role Registry Metadata) for current runtime behavior.
- Where a per-role entry, planned-lane, or optional-future label in this master list differs from the role's runtime category or eligibility, the difference is classified and reconciled under [Semantic authority and synchronization](#semantic-authority-and-synchronization); it is not a statement of runtime behavior.
- Surface-aware validation is not runtime-enforced in the naming slice yet.
- Adoption path for runtime compatibility:
  - a consumer adds or changes roles by editing its complete Custom registry set (registry lifecycle, #41), not through config
  - treat category↔surface rules as governance/semantic intent until runtime handling expands

#### Governance validity rule (taxonomy)

A role usage is taxonomy-valid iff:

1. the role has an entry in Role Semantics Definitions with `status: active`; and
2. the role's intended category allows the file surface according to the category↔surface matrix above.

Taxonomy validity is a governance judgment, separate from runtime eligibility: a `provisional` role, or an admitted role without an entry, can be runtime-eligible without being taxonomy-valid.

Runtime note: V0.1.7 naming validation currently enforces role recognition/status via runtime registry rules and does not yet enforce surface-based validity.

### Role Semantics Definitions

Each role below has an explicit deterministic definition: meaning, purpose/use-cases, non-goals, category, and status.

#### Active Roles

##### `build`

- **Meaning:** local UI structure/content construction for a specific target.
- **Purpose / use-cases:**
  - section-level UI composition
  - local structure construction within one section for a specific semantic target
- **Non-goals / misuse examples:**
  - not top-level placement/orchestration across sibling sections, or assembly of a unit's parts (use `host`)
  - not generic integration glue (use `wiring`)
  - not the derived readouts supplied within its structure (use `results`)
- **Category:** `concern-core`
- **Status:** `active`

##### `logic`

- **Meaning:** computational or behavioral implementation for a specific target.
- **Purpose / use-cases:**
  - deterministic calculations and transformations
  - algorithmic processing and decision-making
  - event handling and interaction behavior
  - state transitions and lifecycle behavior
  - local behavior orchestration: sequencing behavior within an implementation (arranging the parts that form a unit is `host` coordination)
- **Non-goals / misuse examples:**
  - not static reference/config payloads (use `knowledge`)
  - not contract-boundary parsing/shape guard files (use `contracts`)
  - not composition of a unit's parts (use `host`) or integration glue between modules (use `wiring`)
  - not result-layer preparation of computed outputs for their consumers (use `results`); computing those outputs is `logic`
- **Boundary note:** classification follows the file's primary responsibility, not its implementation shape. Whether the implementation is pure or stateful, synchronous or asynchronous, does not decide the role. Computation and behavior share this role and one agnostic core meaning, `behavior` ([Agnostic Core Meanings](#agnostic-core-meanings-deterministic-set)). Parsing or guarding the terms of a cross-participant agreement belongs to `contracts`. Other parsing may belong to `logic` when computational or behavioral implementation is the primary responsibility.
- **Category:** `concern-core`
- **Status:** `active`

##### `knowledge`

- **Meaning:** static knowledge/config/schema/reference data for a target.
- **Purpose / use-cases:**
  - constants and maps
  - static definitions that support build/logic/results concerns
- **Non-goals / misuse examples:**
  - not behavior workflows/state transitions (use `logic`)
  - not a misc dumping ground for unrelated constants
- **Category:** `concern-core`
- **Status:** `active`

##### `results`

- **Meaning:** preparation and presentation of derived outputs and readouts for a specific target.
- **Purpose / use-cases:**
  - organizing computed or derived values into consumer-ready readouts (summaries, counts, scores, result-friendly structures)
  - presenting readouts through an output surface (lists, tables, overlays, graphs, debug panels), including render-level result composition when UI-facing
  - preparing readouts that are consumed without being displayed (for example by a diagnostics or tool interface)
- **Non-goals / misuse examples:**
  - not the computation that produces the underlying values (use `logic`)
  - not general interaction workflows (use `logic`)
  - not establishing a region's structure or anchors (use `build`)
  - not visual styling declarations (use `results-style`)
- **Boundary note:** producing an output does not by itself establish a `results` responsibility, since nearly every computation produces output; `results` applies when preparing or presenting derived information for its consumers is the primary responsibility. In CCS-governed UI, Build establishes the structural homes and anchors and Results supplies readouts within them, without creating or reordering that structure (`CCS.md`). The distinction from `build` and `logic` is responsibility, not implementation technology: emitting JSX does not make a file `build`, and imperative drawing does not make it `logic`. Preparing and delivering readouts is the agnostic core meaning `output`; their visual or formatting treatment is the `presentation` overlay that `results-style` adds ([Role meaning assignments and style inheritance](#role-meaning-assignments-and-style-inheritance)).
- **Category:** `concern-core`
- **Status:** `active`

##### `build-style`

- **Meaning:** style/layout rules paired to build concern structure.
- **Purpose / use-cases:**
  - visual and layout styling of build concern structure
  - build concern style partner files
- **Non-goals / misuse examples:**
  - not results concern output styling (use `results-style`)
  - not runtime behavior or state transitions
- **Category:** `concern-style`
- **Status:** `active`

##### `results-style`

- **Meaning:** style/layout rules paired to results concern outputs.
- **Purpose / use-cases:**
  - visual and formatting treatment of results concern output
  - result-specific display styling
- **Non-goals / misuse examples:**
  - not build concern layout/style files (use `build-style`)
  - not data shaping or behavior logic (use `results` / `logic`)
  - not rendering or composing the readouts themselves (use `results`)
- **Category:** `concern-style`
- **Status:** `active`

##### `host`

- **Meaning:** composition host for a bounded structural or executable unit: it owns the assembly, placement, initialization, or coordination of the parts that form the unit, without owning those parts' internal responsibilities.
- **Purpose / use-cases:**
  - assembling and placing sibling sections or panels in a UI shell, and defining their structural layout relationships
  - assembling and starting an executable unit (for example a command, script, or validator run) from its parts
- **Non-goals / misuse examples:**
  - not local section implementation detail files (`build`)
  - not connection glue between components without ownership of the unit's overall composition (`wiring`)
  - not executable behavior itself (`logic`)
  - not a file that only exposes or forwards an entry into the unit without composing it (`entry`)
  - not the definition of a command-line interaction surface (`cli`)
- **Boundary note:** the distinctions above are behavioral, not based on file extension or folder location. Existing filenames that do not match this meaning (for example single-line re-export files using `host`) are not renamed by this definition; they follow the legacy rename policy. The distinction from `wiring` is ownership: `host` owns the composition of the unit (which parts form it, their construction and initialization, and its starting point), while `wiring` owns the connection and integration relationships between parts and may take part in a composition without owning it. Coordination here is the unit-level arrangement of its parts, not the behavior those parts implement (`logic`). Statefulness, size and internal step coordination do not decide among `host`, `wiring` and `logic`.
- **Category:** `architecture-support`
- **Status:** `active`

##### `wiring`

- **Meaning:** integration glue for a target: it owns the connection and integration relationships between modules, contracts, adapters, or other parts.
- **Purpose / use-cases:**
  - dependency hookups, bindings, and registrations between parts
  - adapter attachment and shared integration setup that reduces repetition
  - connecting parts within a composition it takes part in, without owning the unit's composition
- **Non-goals / misuse examples:**
  - not ownership of a bounded unit's composition: which parts form it, their construction and initialization, and its starting point (`host`)
  - not the computational or behavioral implementation of the parts it connects (`logic`)
  - not a mixed junk drawer with unclear ownership
  - not replacing clear concern files where concern ownership is explicit
- **Boundary note:** the difference from `host` is not whether a file performs assembly-related operations, but whether it owns the assembled unit or the relationships through which the unit's parts connect. `wiring` may take part in composition (for example by registering providers or binding parts within a unit a host composes) without owning that composition. Statefulness, size and internal step coordination do not decide among `host`, `wiring` and `logic`. Existing filenames that do not match this meaning (for example unit composition roots named `wiring`) are not renamed by this definition; they follow the legacy rename policy.
- **Category:** `architecture-support`
- **Status:** `active`

##### `spec`

- **Meaning:** canonical specification/contract documentation for a defined scope.
- **Purpose / use-cases:**
  - definitive behavioral/structural specs used as implementation references
  - bounded contracts expressed in documentation form
- **Non-goals / misuse examples:**
  - not governance rules or mandates (use `policy`)
  - not procedural step-by-step routines (use `workflow`)
- **Category:** `documentation`
- **Status:** `active`

##### `policy`

- **Meaning:** governance and rule-setting documentation that defines must/should decisions.
- **Purpose / use-cases:**
  - coding/process policy statements
  - stable decision rules and constraints for contributors
- **Non-goals / misuse examples:**
  - not implementation planning timelines (use `plan`)
  - not one-off findings snapshots (use `audit`)
- **Category:** `documentation`
- **Status:** `active`

##### `workflow`

- **Meaning:** procedural documentation for repeatable routines and sequences.
- **Purpose / use-cases:**
  - step-by-step operational runbooks
  - recurring contributor workflows
- **Non-goals / misuse examples:**
  - not normative governance requirements (use `policy`)
  - not canonical behavior contracts (use `spec`)
- **Category:** `documentation`
- **Status:** `active`

##### `plan`

- **Meaning:** forward-looking planning documents for intended future work.
- **Purpose / use-cases:**
  - roadmap slices and planned implementation phases
  - scoped intent docs for upcoming changes
- **Non-goals / misuse examples:**
  - not completed-state verification records (use `audit`/`healthcheck`)
  - not normative rules for all contributors (use `policy`)
- **Category:** `documentation`
- **Status:** `active`

##### `audit`

- **Meaning:** point-in-time audit/reconciliation findings for a defined scope.
- **Purpose / use-cases:**
  - one-off conformance checks
  - reconciliation snapshots and discrepancy reports
- **Non-goals / misuse examples:**
  - not recurring routine status tracking (use `healthcheck`)
  - not future intent planning (use `plan`)
- **Category:** `documentation`
- **Status:** `active`

##### `healthcheck`

- **Meaning:** recurring health/status check documentation for operational visibility.
- **Purpose / use-cases:**
  - periodic status checks with repeated cadence
  - lightweight system/process health reporting
- **Non-goals / misuse examples:**
  - not one-off deep-dive reconciliations (use `audit`)
  - not step-by-step runbook procedures (use `workflow`)
- **Boundary note:** the recurring cadence is what distinguishes `healthcheck` from `audit`.
- **Category:** `documentation`
- **Status:** `active`

##### `inventory`

- **Meaning:** state-oriented documentation of a bounded set of existing artifacts: what exists, and its migration, classification, or cleanup status.
- **Purpose / use-cases:**
  - documentation maps and reorganization inventories
  - compatibility or transitional-state records
  - cleanup-target lists for an existing scope
- **Non-goals / misuse examples:**
  - not policy, formal specification, or procedure (`policy`, `spec`, `workflow`)
  - not findings or judgments about a scope (`audit`)
  - not intended future work (`plan`)
  - not an organized reference collection for lookup or discovery (`catalog`)
- **Boundary note:** `inventory` records the state of what exists; `catalog` organizes items for reference. The distinction is the artifact's responsibility, not whether it is Markdown or machine-readable.
- **Category:** `documentation`
- **Status:** `active`

##### `note`

- **Meaning:** bounded explanatory documentation that records context, rationale, or observations for a specific target.
- **Purpose / use-cases:**
  - implementation or design context that clarifies other documents
  - recorded observations and rationale for a bounded topic
- **Non-goals / misuse examples:**
  - not authoritative for policy, specification, procedure, audit findings, or planned work (`policy`, `spec`, `workflow`, `audit`, `plan`)
  - not the place where a governance decision takes effect; decisions recorded in a note are carried into their owning document (for role candidates, this master list)
- **Category:** `documentation`
- **Status:** `active`

##### `contracts`

- **Meaning:** an agreement between participants (modules, persisted payloads, or consumers), including its versions, shared identifiers and vocabularies, expectations, and associated enforcement such as parsing, normalization, and guards.
- **Purpose / use-cases:**
  - contract-level input/output expectations and versioned payload shapes
  - version/shape guard logic and normalization contracts
  - shared version identifiers or outcome vocabularies that other modules depend on as part of the agreement
- **Non-goals / misuse examples:**
  - not general runtime interaction behavior (`logic`)
  - not static reference metadata that is not part of a cross-participant agreement (`knowledge`)
  - not the declarative shape and constraints of a data structure owned as its own artifact (`schema`)
  - not standalone type declarations and relationships (`types`)
- **Boundary note:** the distinction from `schema` and `types` is what the artifact owns, not whether it contains enforcement code. A contract may be purely declarative, and a schema may participate directly in validation.
- **Category:** `architecture-support`
- **Status:** `active`

#### Deprecated Roles

##### `view`

- **Meaning:** historical pre-current concern split role term.
- **Purpose / use-cases:**
  - retained only for detection and migration guidance.
- **Non-goals / misuse examples:**
  - not valid for new canonical naming decisions
  - not auto-mapped by policy to current roles
- **Category:** `deprecated`
- **Status:** `deprecated`
- **Deprecation note:** historical pre-current concern split; manual migration required.
- **Migration intent:** migrate case-by-case to current active role taxonomy based on real responsibility.

#### Provisional Roles (Documented, Not Finalized)

##### `ids`

- **Meaning:** stable identifier constants/tokens/key sets for a specific semantic target.
- **Purpose / use-cases:**
  - canonical ID/token collections
  - stable key lists used by registries/inventories/lookup boundaries
- **Non-goals / misuse examples:**
  - not a general constants dumping ground
  - not behavior logic, orchestration, or runtime resolution flows
- **Category:** `indexing-registry`
- **Status:** `provisional`
- **Finalization plan note:** promote to `active` only if repository usage stabilizes around consistent identifier-set semantics and validator-distinguishable checks; otherwise merge intent back into `knowledge`.

##### `anchor`

- **Meaning:** stable anchor/address tokens for deterministic addressing.
- **Purpose / use-cases:**
  - document/content anchor tokens
  - structured addressing identifiers used as durable references
- **Non-goals / misuse examples:**
  - not free-form URL utilities
  - not general routing/flow logic
- **Category:** `indexing-registry`
- **Status:** `provisional`
- **Finalization plan note:** promote to `active` when anchor/address semantics remain stable across multiple targets and produce clear validator value; otherwise fold into `knowledge`/`contracts` by responsibility.

##### `catalog`

- **Meaning:** organized reference collection of items for a bounded target, structured for lookup or discovery.
- **Purpose / use-cases:**
  - explicit reference listings
  - listing/index surfaces without resolution execution
- **Non-goals / misuse examples:**
  - not resolution/orchestration logic
  - not adapter glue or contracts parsing
  - not a state-oriented record of existing artifacts and their migration or cleanup status (`inventory`)
- **Category:** `indexing-registry`
- **Status:** `provisional`
- **Finalization plan note:** promote to `active` when reference-collection usage is stable and distinguishable from `knowledge` plus `wiring` (and from `inventory`); otherwise keep as semantic-name term under existing active roles.

##### `provider`

- **Meaning:** provisional placeholder only; term is currently polysemous and not yet single-meaning.
- **Purpose / use-cases:**
  - none finalized; requires one locked semantic definition before activation.
- **Non-goals / misuse examples:**
  - not to be used as a generic dependency-injection, data-source, context wrapper, or service label catch-all
  - not to be used for new canonical naming decisions without explicit role-finalization note
- **Category:** `integration-adapter` _(provisional category assignment pending final meaning lock)_
- **Status:** `provisional`
- **Finalization plan note:** before activation, this document MUST define a single intended meaning and boundary; if no single meaning converges, remove/rename instead of activating.

##### `cli`

- **Meaning:** the command-line interaction surface of a bounded tool: its argument and flag vocabulary, usage text, and command dispatch.
- **Purpose / use-cases:**
  - definitions of a tool's commands, flags, and usage output
- **Non-goals / misuse examples:**
  - not the file that assembles and starts the executable unit (`host`)
  - not the behavior the commands perform (`logic`)
  - not a file that only exposes or forwards an entry (`entry`)
- **Category:** `architecture-support`
- **Status:** `provisional`
- **Open boundary question:** no file currently uses `cli` as its role segment. Current practice places executable entry files under `host` and command-line behavior in `.logic` files inside `cli` folders, so it is not yet shown that `cli` adds a responsibility distinct from `host` plus `logic`.
- **Finalization plan note:** promote to `active` when repository usage establishes files whose primary responsibility is the command-line interaction surface, distinguishable from `host` and `logic`; otherwise remove the role and keep command-line meaning in folder names and semantic names.

##### `boundary`

- **Meaning:** an enforcement point at a module, package, or integration boundary: what may cross the boundary, such as a public export surface or access and import guards.
- **Purpose / use-cases:**
  - files whose primary responsibility is defining or protecting what crosses a boundary
- **Non-goals / misuse examples:**
  - not the shape or terms of what crosses the boundary (`contracts`)
  - not connection glue between components (`wiring`)
  - not a file that only exposes or forwards an entry (`entry`)
- **Category:** `architecture-support`
- **Status:** `provisional`
- **Open boundary question:** no file currently uses `boundary` as its role segment, so this meaning is a proposed interpretation of the registry definition, not one confirmed by usage.
- **Finalization plan note:** promote to `active` when repository usage shows boundary-enforcement files distinguishable from `contracts`, `wiring`, and `entry`; otherwise remove the role or fold its intent into `contracts`.

#### Planned role lanes (semantics not yet documented)

The roles below are planned taxonomy lanes whose semantics are not yet documented in Role Semantics Definitions. Listing a role here states its intended category only; it does not state runtime eligibility, which the resolved registry determines. Some of these roles are already admitted by the Builtin registry; they are legacy exceptions to the eligibility gate (see [Role Change-Control Rules](#role-change-control-rules)).

- `surface-system`: `entry`, `router`
- `indexing-registry`: `manifest`, `index`, `tokens`
- `integration-adapter`: `mapper`, `resolver`, `client`, `gateway`
- `data-model`: `types`, `schema`, `dto`
- `configuration`: `config`, `settings`, `env`
- `operations-support`: `deploy`, `infra`, `monitoring`
- `observability`: `logging`, `telemetry`
- `security`: `auth`, `crypto`, `secrets` (loaders/placeholders only; no secret material)
- `localization`: `i18n`, `locale`
- `build-system`: `buildsys`, `packaging`
- `migration`: `migration`
- `performance`: `perf`
- `concurrency`: `worker`
- `persistence`: `storage`, `cache`
- `networking`: `transport`
- `quality-support`: `test`, `fixture`, `mock`, `benchmark`

Documentation rule for this set: each role must receive a full semantics block (meaning/use-cases/non-goals/category/status) before it can move from planned candidate to `active` or `provisional` in this document. Runtime eligibility is a separate registry decision, governed by the eligibility gate in Role Change-Control Rules.

#### Unregistered role candidates

Role segments considered but not registered. They have no runtime eligibility and no entry in Role Semantics Definitions. These records carry forward candidate decisions first recorded in Naming notes; the original notes remain as historical context.

##### `constants` (candidate; do not activate yet)

- **Reason it came up:** Structural Addressing V0 needed centralized exported values for profile ids, bridge output ids, render view ids, marker strategies, formats, and defaults.
- **Possible meaning:** reusable immutable symbolic values used across implementation files.
- **Concerns:**
  - may describe implementation shape rather than dominant responsibility
  - may overlap with `knowledge`, `config`, `ids`, `tokens`, `registry`, and `settings`
  - could become a dumping-ground role if activated too early
- **Current decision:** do not add `constants` as a role yet. Prefer the role whose responsibility is clearer:
  - `knowledge` for static/declarative reference data
  - `contracts` for shared values that are part of a cross-participant agreement
  - `config` for configurable options/setup policy (planned lane)
  - `ids` for stable identifiers (provisional)
  - `tokens` for reusable lexical/design/semantic symbols (planned lane)
  - `registry` for canonical registered data (optional/future section)
  - `settings` for behavior-tuning values (planned lane)

### Role Decision Rubric

Use this rubric before creating a new role segment:

- **Stable meaning across the repo:** the role means the same thing in all intended contexts.
- **Predictable usage patterns:** maintainers can reliably predict when to use/not use it.
- **Validator value:** deterministic checks can be written that add signal beyond existing roles.
- **Non-duplication:** role is not duplicative with existing roles/categories.

Non-binding mapping guidance:

- indexing/registry-like responsibilities often overlap with `knowledge` constants or `wiring` inventories.
- define the boundary explicitly in role semantics first; avoid guessing in validator behavior.

### Primary Concern Roles

#### `build`

**Purpose:**  
Defines local UI structure/content construction for a specific section/component.

**Use when:**

- the file builds/render-structures a local section
- it contains the section’s primary UI composition (not top-level orchestration)

**Do not use when:**

- the file’s main job is arranging multiple sibling sections (use `host`)
- the file is mostly shared integration/wiring (use `wiring`)
- the file supplies derived readouts within a region's structure (use `results`)

#### `build-style`

**Purpose:**  
Defines style concerns tied to the build layer (layout/visual styling for built UI).

**Use when:**

- styling is specific to the build-layer section
- visual/layout rules are separated from build structure for clarity

**Do not use when:**

- styling is for results-layer output (use `results-style`)
- file contains behavior logic (use `logic`)

#### `logic`

**Purpose:**  
Defines computational or behavioral implementation for a semantic target. Meaning: see the `logic` entry in Role Semantics Definitions.

**Use when:**

- calculations, transformations, algorithms, decision-making
- event handling, state transitions, interaction logic, lifecycle behavior
- orchestration of local behavior (not structural layout composition)

**Do not use when:**

- file is primarily static config/reference data (use `knowledge`)
- file is mainly shared cross-file integration setup (use `wiring`)
- file's primary responsibility is parsing or guarding the terms of a contract (use `contracts`)

#### `knowledge`

**Purpose:**  
Defines static knowledge/config/schema/reference data used by a section.

**Use when:**

- constants, schema-like data, configuration maps, static definitions
- reference metadata that supports build/logic/results

**Do not use when:**

- values are computed dynamically as behavior logic (use `logic`)
- file becomes a catch-all misc dump

#### `results`

**Purpose:**  
Defines preparation and presentation of derived outputs and readouts. Meaning: see the `results` entry in Role Semantics Definitions.

**Use when:**

- shaping, mapping or summarizing derived data into consumer-ready readouts
- presenting readouts, including render-level result composition when UI-facing

**Do not use when:**

- the file computes the underlying values (`logic`)
- behavior belongs to general interaction logic (`logic`)
- the file establishes a region's structure and anchors (`build`)
- file is strictly visual styling for results (`results-style`)

#### `results-style`

**Purpose:**  
Defines style concerns for the visual treatment of results-layer output.

**Use when:**

- styling is specific to results rendering/output views

**Do not use when:**

- styling is for general build layer (`build-style`)
- file contains non-style logic

---

## Legacy Migration and Rename Policy (V1.2)

This section prevents unnecessary churn while still moving the repo toward canonical naming.

### Do not mass-rename by default

Do not mass-rename files only for style consistency unless the pass is explicitly a naming migration / reconciliation / validator rollout pass.

Mass renames create noise and make diffs harder to review.

### Rename when it is justified

Renaming is recommended when one or more of the following is true:

- the file is being substantially edited
- the file is being split (especially a large / mixed-concern file)
- the file’s responsibility is being clarified into a canonical role
- a new architecture boundary is being established
- the rename is needed for validator compatibility / provenance consistency

### Commit hygiene for renames

**Preferred practice:**

- keep rename-only commits isolated when practical
- if rename + refactor must be combined, document the reason clearly in commit/PR notes
- update related NL docs in the same pass when filename references are part of the contract

### Superseding legacy names

When a legacy file is replaced by canonical files:

- prefer small, explicit replacements
- document the replacement mapping in PR notes or reconciliation docs
- preserve semantic intent (do not rename into ambiguity)

---

## Structural / Composition Roles

#### `host`

**Purpose:**  
Composes a bounded structural or executable unit: assembles, places, initializes, or coordinates its parts.  
This is the “main file” concept (canonical name). Meaning: see the `host` entry in Role Semantics Definitions.

**Use when:**

- file places panels/sections in overall layout
- file mounts/assembles subparts
- file defines where sections go structurally
- file assembles and starts an executable unit (command, script, validator run) from its parts

**Do not use when:**

- file is mostly local section rendering details (`build`)
- file owns connection and integration relationships between parts rather than the unit's composition (`wiring`)
- file only exposes or forwards an entry into the unit (`entry`)
- file mainly implements the behavior being run, including a stateful lifecycle, however much it coordinates internally (`logic`)

**Examples:**

- `buildsurface.host.tsx` (UI shell host)
- `leftpanel.host.tsx` (for nested subpanels)
- `validate-naming.host.mjs` (executable composition root)

---

## Integration / Support Roles

#### `wiring`

**Purpose:**  
Owns connection and integration relationships between modules, contracts, adapters, or other parts, reducing repeated connection code.  
This is the “glue file” concept (canonical name). Meaning: see the `wiring` entry in Role Semantics Definitions.

**Use when:**

- connecting modules together
- registry hookups
- adapter attachment
- shared integration setup
- reducing repeated connection code in concern files

**Do not use when:**

- file owns the composition of a bounded unit: which parts form it, their construction and initialization, and its starting point (`host`)
- file becomes a generic junk drawer
- the logic belongs clearly to one concern file (`logic`, `build`, etc.)
- the file has no explicit target/semantic name

**Examples:**

- `leftpanel-tab-selector.wiring.ts`
- `buildsurface-panel-layout.wiring.ts`

#### `contracts`

**Purpose:**  
Defines contract-level shapes, parsing/validation boundaries, normalization contracts, versioned payload expectations, and contract-safe adapters/helpers for a specific semantic target.

**Use when:**

- defining stable input/output shape contracts
- parsing/normalizing persisted payloads into known shapes
- version/shape guard logic is the file’s primary responsibility
- contract behavior should be protected by unit/contract tests
- file holds shared version identifiers or outcome vocabularies that other modules depend on as part of the agreement

**Do not use when:**

- file is primarily general runtime interaction behavior (`logic`)
- file is static reference/config metadata that is not part of a cross-participant agreement (`knowledge`)
- file owns the declarative shape and constraints of a data structure as its own artifact (`schema`), or standalone type declarations (`types`)
- file becomes a mixed “helpers + contracts + wiring” dump

**Examples:**

- `buildsurface-persistence.contracts.ts`
- `content-resolution.contracts.ts`

---

## Optional / Future Roles (Semantics Not Yet Documented)

These are placeholders whose semantics are not yet documented in Role Semantics Definitions. Listing a role here does not state runtime eligibility, which the resolved registry determines; a role listed here that the Builtin registry already admits is a legacy exception to the eligibility gate (see Role Change-Control Rules). Do not add new runtime eligibility for these roles until they receive an entry in Role Semantics Definitions.

#### `adapter` (optional future)

**Purpose:**  
Boundary translation between systems/contracts (if you want a more specific role than `wiring`).

#### `registry` (optional future)

**Purpose:**  
Dedicated registration/index mapping file (if this becomes common enough to deserve its own role).

#### `selector` (optional future, use carefully)

**Purpose:**  
Only promote to role if selector files become a stable cross-repo category.

**Current recommendation:** keep `selector` as part of `semantic-name`, not a role.

---

## Semantic Naming Rules Master List V1

### Rule 1 — File names must be explicit

The `semantic-name` should clearly identify what the file is for.

- ✅ `leftpanel-tab-selector.wiring.ts`
- ✅ `rightpanel-inspector.logic.ts`
- ❌ `helpers.ts`
- ❌ `miscLogic.ts`

### Rule 2 — Prefer concrete target names

Use names tied to UI/feature structure.

Examples of strong targets:

- `buildsurface`
- `leftpanel`
- `canvas`
- `rightpanel`
- `inspector`
- `dropzone`
- `tab-selector`

### Rule 3 — Subparts belong in semantic-name

Subparts like `selector`, `layout`, `registry`, `actions`, `mapper`, `viewport`, `breakpoint`, and `theme` are semantic descriptors unless promoted to canonical roles later.

- ✅ `leftpanel-selector.wiring.ts`
- ✅ `canvas-viewport.logic.ts`
- ✅ `buildsurface-breakpoint.logic.ts`
- ✅ `buildsurface-theme.knowledge.ts`

This is an examples/clarification update only; no role policy change is introduced by these examples.

### Rule 4 — Avoid generic semantic names unless scoped

If you need a “helper-like” file, make the target and purpose explicit.

- ✅ `leftpanel-formatting.wiring.ts`
- ✅ `buildsurface-panel-map.wiring.ts`
- ❌ `helpers.wiring.ts`
- ❌ `utils.ts`

### Rule 5 — One file, one primary role

A file can support adjacent concerns, but its filename role should reflect its primary responsibility.

If responsibility is split, refactor.

---

## Filename Parsing Rules V1

Given a filename:

`leftpanel-tab-selector.wiring.ts`

Parse as:

- `semantic-name = leftpanel-tab-selector`
- `role = wiring`
- `ext = ts`

### Parsing assumptions

- role is the last canonical role segment before the extension/format segment
- semantic-name is everything before the role segment
- semantic-name may contain `-`
- role must match the role registry
- extension/format may be a simple extension (e.g. `ts`, `tsx`, `css`) or a recognized compound format (e.g. `module.css`)

### CSS Modules parsing example (important)

Given:

`buildsurface.build-style.module.css`

Parse as:

- `semantic-name = buildsurface`
- `role = build-style`
- `ext/format = module.css` _(CSS Modules format)_

`module` in `module.css` is **not** a filename role and is **not** a Calculogic concern.

---

## Normalization Rules for Provenance Tokens (NL/C)

This bridges filenames to your canonical token format.

### Filename → Token role normalization

- `build` → `Build`
- `build-style` → `BuildStyle`
- `logic` → `Logic`
- `knowledge` → `Knowledge`
- `results` → `Results`
- `results-style` → `ResultsStyle`
- `host` → `Host`
- `wiring` → `Wiring`
- `contracts` → `Contracts`

### Filename semantic-name → Token file key normalization

Convert kebab-case semantic-name to PascalCase.

**Examples:**

- `leftpanel` → `LeftPanel`
- `leftpanel-tab-selector` → `LeftPanelTabSelector`
- `buildsurface-panel-layout` → `BuildSurfacePanelLayout`

### Canonical token format

- `NL::LeftPanelTabSelector.Wiring::1.2.3`
- `C::LeftPanelTabSelector.Wiring::1.2.3`

---

## Examples and Non-Examples

### Good examples

- `buildsurface.host.tsx`
- `leftpanel.host.tsx`
- `canvas.host.tsx`
- `rightpanel.host.tsx`
- `leftpanel-tab-selector.wiring.ts`
- `leftpanel-build-sources.wiring.ts`
- `canvas-dropzone.logic.ts`
- `buildsurface-persistence.contracts.ts`
- `buildsurface-breakpoint.logic.ts`
- `buildsurface-theme.knowledge.ts`
- `rightpanel-inspector.build.tsx`
- `rightpanel.results-style.css`
- `rightpanel.results-style.module.css`

### Bad examples

- `helpers.ts` (no explicit target, no explicit role)
- `misc.ts` (ambiguous)
- `leftpanel-selector-wiring.ts` (role not clearly separated)
- `PanelStuff.tsx` (vague and inconsistent)
- `leftpanel.logic-helper.ts` (multiple roles implied; unclear primary role)
- `contracts.ts` (no explicit semantic target)

---

## Validation Rules V1 (for future script/test)

A validator should be able to enforce:

1. Filename matches the canonical pattern (`<semantic-name>.<role>.<ext>`), including recognized compound format suffixes (e.g. `.module.css`)
2. `semantic-name` uses kebab-case
3. `role` is in canonical role registry
4. No banned generic filenames unless explicitly scoped/allowed
5. Role suffix is dot-separated (not hyphen-appended)
6. _(Optional)_ role-to-extension constraints if you define them later
7. _(Optional)_ filename ↔ provenance token consistency checks

---

## Change Policy V1

To add a new canonical role:

1. Define role name
2. Add summary description
3. Define “use when” and “do not use when”
4. Add examples
5. Add normalization mapping for provenance tokens
6. Update validator role registry

This prevents silent drift and synonym sprawl (`glue`, `helper`, `wiring`, `adapter` all being used interchangeably).

When adding a new role, explicitly classify whether it is a concern-aligned role or a structural/support role.

---

## Validator Rollout Guidance (V1.2)

Validation should support incremental adoption.

Mode semantics are centralized in `doc/ConventionRoutines/ValidatorSuite-Contracts-And-Modes.md` (`report`, `soft-fail`, `hard-fail`, `correct`, `replace`).

Report-first remains the default adoption posture; enforcement should be introduced incrementally, and report-mode exit behavior is policy-driven per the suite contract.

### Recommended validator modes

1. **Report mode (initial)**
   - report non-canonical filenames
   - classify findings as:
     - canonical
     - legacy-exception
     - allowed-special-case
     - invalid/ambiguous

2. **Soft fail mode (targeted folders)**
   - enforce canonical naming only in selected folders or for changed files

3. **Hard fail mode (mature adoption)**
   - enforce canonical naming for all in-scope code files
   - preserve exception allowlist for framework/tool/barrel cases

### Important

A validator should not force renames of:

- framework-required filenames
- barrel files used as folder export boundaries
- explicitly documented legacy exceptions during phased migration

---

## Suggested Initial Active Role Set

If you want a minimal active set to start:

- `host`
- `wiring`
- `contracts`
- `build`
- `build-style`
- `logic`
- `knowledge`
- `results`
- `results-style`

That gives you:

- your concern system
- your composition files
- your integration support files

without introducing extra role clutter too early.

This is already a usable foundation for:

- repo docs
- AI instructions
- a filename validator
- NL/C provenance token checks

---

## Role to Extension Guidance (Recommended, Non-Binding) (V1.2)

Role defines purpose. Extension/format defines implementation language/runtime surface.

This section is guidance only (not a hard validation rule unless explicitly promoted later).

### Recommended patterns

- `*.host.tsx`
  - UI composition root for a semantic surface: owns which sub-sections form it
  - may orchestrate sub-sections and structural layout relationships

- `*.wiring.ts` or `*.wiring.tsx`
  - connection and integration relationships between parts
  - provider hookups, adapter attachment, registration, bindings, dependency linking
  - may take part in a composition without owning it (owning a unit's composition is `host`)

- `*.build.tsx`
  - UI build/render composition for a semantic surface/component
  - primarily structure assembly: regions, anchors and local content (not deep behavior logic, and not derived readouts, which are `results`)

- `*.build-style.css` or `*.build-style.module.css`
  - default style formats for build-layer style concerns
  - prefer CSS / CSS Modules for framework-agnostic and portable style separation
  - `.module.css` indicates CSS Modules format (tooling-scoped CSS), not a Calculogic role

- `*.logic.ts`
  - computation and transformations (pure or stateful), algorithms, state transforms, reducers, selectors, behavioral helpers
  - parsing whose primary responsibility is computational or behavioral (contract-boundary parsing and shape guards are `contracts`)
  - avoid UI rendering concerns where possible

- `*.contracts.ts`
  - contract definitions, parsers, guards, normalization boundaries, version/shape checks
  - use when contract responsibility is primary and should remain stable/testable
  - avoid turning `contracts` files into generic helper dumps

- `*.knowledge.ts`
  - static config/schema/registry/meta definitions used by the semantic surface
  - canonical constants, descriptors, definitions, metadata

- `*.results.tsx` or `*.results.ts`
  - preparation of derived outputs: shaping, mapping, summarizing for consumers
  - presentation of readouts; may include render-level result composition if UI-facing
  - not the computation behind the values (`logic`)

- `*.results-style.css` or `*.results-style.module.css`
  - default style formats for results-layer styling
  - prefer CSS / CSS Modules unless a documented subsystem pattern requires otherwise
  - `.module.css` indicates CSS Modules format (tooling-scoped CSS), not a Calculogic role

### Notes

- Some roles may validly use either `.ts` or `.tsx` depending on whether JSX is required.
- Current repo default for style concerns should be treated as **CSS / CSS Modules** unless a specific subsystem/tooling pattern explicitly documents TS/TSX style-role files.
- TS/TSX style-role files (e.g. `*.build-style.ts`, `*.results-style.tsx`) are allowed only when intentionally adopted for a documented pattern (e.g. style tokens/helpers or framework-specific styling systems).
- Validators should treat role as canonical and extension/format as implementation detail unless stricter enforcement is introduced later.

---

## Allowed Special Cases and Reserved Filenames (V1.2)

Not every file in a repo can or should use `<semantic-name>.<role>.<ext>`.

These are allowed exceptions.

### 1) Barrel files

**Examples:**

- `index.ts`
- `index.tsx`

**Use when:**

- the file exists only to re-export module contents
- the file acts as a folder boundary export surface

**Rules:**

- keep barrel files export-focused
- do not let barrel files become hidden logic sinks
- if a barrel accumulates behavior, split behavior into canonical role files

### 2) Framework / tool required filenames

**Examples (generic):**

- framework config files
- build tool configs
- linter configs
- test runner configs
- environment declaration files

**Rules:**

- external ecosystem conventions override this spec for required filenames
- use canonical naming inside app/module code even when root/tool files are exception names

### 3) Route / entrypoint convention files (if applicable)

If a framework requires route/entry names, those names are allowed as exceptions.

**Rules:**

- keep framework-required names minimal
- move real logic into canonical role files wherever practical

### 4) Test files (if/when covered by separate test naming spec)

Until a dedicated test naming spec exists:

- tests may follow current repo test conventions (e.g. `*.test.mjs`, `*.test.ts`, `*.test.tsx`)
- prefer semantic references in test filenames when possible
- do not force production role suffixes into test files unless the repo adopts that rule intentionally

### 5) Type declaration and ambient files

**Examples:**

- `*.d.ts`

Allowed as implementation-specific exceptions.

---

## Rename Impact Checklist (V1.2)

When renaming a file to canonical format, verify all impacted references and contracts.

### Required checks

- imports updated (relative and aliased)
- exports/barrel exports updated
- dynamic imports / lazy imports updated
- tests updated (paths and references)
- story/demo/example references updated (if present)
- docs / NL references updated where filenames are contract-relevant
- provenance tokens / normalized filename references updated (if filename-derived)
- script/validator snapshots or expected outputs updated (if applicable)

### Sanity checks

- no duplicate old/new file remains by mistake
- no stale import path compiles only due to editor cache
- semantic-name remains correct after rename (not just role suffix changed)
