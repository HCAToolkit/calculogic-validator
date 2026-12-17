# Validator Docs Index

Purpose: quick routing map for validator documentation so readers can distinguish canonical contracts from drafts and implementation notes.

Current `ValidatorSpecs` layout note: root-level files remain the stable canonical/shared entrypoints, while ownership-specialized supporting docs now live under `naming-owned/`, `tree-owned/`, `cross-cutting/`, and `suite-owned/`. Use the root entrypoints first, then drop into the ownership lane that matches the task.

Authority labels used in this index:

- **Canonical contract**: suite-wide normative contract; controls runtime-facing semantics within stated scope.
- **Canonical slice spec**: slice-owned normative behavior/spec authority.
- **Bounded normative supporting spec**: active normative/spec guidance for a bounded lane; non-primary authority that must defer to canonical contracts/slice specs.
- **Supporting implementation guidance**: implementation context only; does not redefine runtime authority.
- **Draft**: governance-in-progress or scoped draft assumptions; non-final authority outside explicitly closed scope.
- **Audit**: snapshot verification artifact; records findings at a point in time.
- **Transitional inventory**: migration/routing context; not runtime/spec authority.

## 1) Canonical contract (suite-wide)

- `doc/ConventionRoutines/ValidatorSuite-Contracts-And-Modes.md`
  **Authority:** canonical contract. **Intended use:** first-read suite authority for report-first semantics, mode vocabulary, report envelope, and exit-policy framing.

- `doc/ConventionRoutines/ValidatorReportSchema-V0_1.md`
  **Authority:** canonical contract. **Intended use:** normative schema for validator JSON output envelopes (slice + runner), including deterministic field/order expectations.

- `doc/ConventionRoutines/ValidatorRuleIds-Contract.md`
  **Authority:** canonical contract. **Intended use:** normative rule-ID contract for stable finding IDs and `ruleRef` linkage.

- `doc/ConventionRoutines/ValidatorHelperAreas-And-Reuse-Conventions.md`
  **Authority:** canonical contract. **Intended use:** normative helper ownership/reuse boundaries for validator helper surfaces.

## 2) Canonical contract (config)

- `doc/ValidatorSpecs/validator-config.spec.md`
  **Authority:** canonical contract. **Intended use:** normative config semantics (report-only input, strict schema/validation, normalization, retired registry-record surfaces, CLI `--config` behavior).

## 3) Canonical slice specs

- `doc/ConventionRoutines/FileNamingMasterList-V1_1.md`
  **Authority:** canonical contract (cross-slice naming authority). **Intended use:** normative source for filename grammar, role/category/status vocabulary, exception policy, and naming change-control.

- `doc/ConventionRoutines/NamingValidatorSpec.md`
  **Authority:** canonical slice spec (naming). **Intended use:** normative naming-slice behavior/spec for scope profiles, classification contract, report details, and strict-exit behavior.

- `doc/ValidatorSpecs/tree-structure-advisor-validator.spec.md`
  **Authority:** canonical slice spec (tree). **Intended use:** normative tree-slice runtime/spec behavior for diagnostics and snapshot-driven structure checks.

## 4) Non-canonical implementation/spec guidance

### 4.1 Bounded normative supporting specs

- `doc/ValidatorSpecs/filename-case-and-interpretation-contract.md`
  **Authority:** bounded normative supporting spec. **Intended use:** shared filename interpretation/case-policy contract lane for cross-slice alignment; defer primary runtime authority to suite contract + slice specs.

- `doc/ValidatorSpecs/naming-owned/naming-semantic-name-and-role-disambiguation.spec.md`
  **Authority:** bounded normative supporting spec. **Intended use:** naming semantic-name vs role-token disambiguation interpretation guidance; supports implementation and modeling without replacing canonical slice authority.

- `doc/ValidatorSpecs/naming-owned/naming-semantic-family-and-interpretation.spec.md`
  **Authority:** bounded normative supporting spec. **Intended use:** active documentation-first semantic-family modeling tranche for naming interpretation; runtime behavior remains governed by canonical authorities unless implemented.

- `doc/ValidatorSpecs/cross-cutting/naming-bridge-occurrence-identity-contract.spec.md`
  **Authority:** bounded normative supporting spec. **Intended use:** cross-cutting bridge occurrence identity and enrichment eligibility contract for envelope shape, identity tuple, existing optional v1 context/compatibility fields, approved/deferred/rejected future fields, ownership boundaries, versioning, and migration/fallback rules; read before the Naming-owned bridge observation rules.

- `doc/ValidatorSpecs/naming-owned/naming-address-attached-bridge-observation-rules.spec.md`
  **Authority:** bounded normative supporting spec. **Intended use:** Naming-owned address-attached bridge observation rules for attaching semantic observations to occurrence identity without emitting Tree conclusions; not current runtime truth.

- `doc/ValidatorSpecs/cross-cutting/registry-model-and-slice-interaction.spec.md`
  **Authority:** bounded normative supporting spec. **Intended use:** suite-level registry model/interaction constraints for implementation design and ownership boundaries; defer primary runtime authority to canonical contracts/slice specs.

- `doc/ValidatorSpecs/suite-owned/registry-lifecycle-builtin-custom.spec.md`
  **Authority:** bounded normative supporting spec (accepted; implemented through slice 3 and the original scope of #60). **Intended use:** suite-level Builtin/Custom registry lifecycle contract (#41): complete registry sets, active-set selection, Baseline and user-controlled inheritance, whole-set resolution, provenance and lifecycle commands. Evolved from the former registry customization draft. §14 records current runtime reality; the advanced management surface (#60) is implemented, and its deferred extensions (#78, #79, #80) and the cross-slice compatibility check (#61) are follow-ons, not current runtime truth.

- `doc/ConventionRoutines/ValidatorSliceAndReportFormula.md`
  **Authority:** bounded normative supporting spec. **Intended use:** concise normative formula/checklist for validator slice integration, suite-core usage, report behavior, bridge relationships, evidence-vs-policy separation, registry metadata, and command/docs/test expectations; defer primary runtime authority to suite contract + slice specs.

- `doc/ConventionRoutines/ValidatorBridgeContracts.md`
  **Authority:** bounded normative supporting spec. **Intended use:** current bridge-contract expectations for Naming -> Tree and Addressing -> Tree ownership boundaries, bridge ids, provider/consumer responsibilities, registry metadata expectations, and no-silent-rederivation tests; defer primary runtime authority to suite contract + slice specs.

- `doc/ValidatorSpecs/structural-addressing-tree-codebase-validation-input.spec.md`
  **Authority:** bounded normative supporting spec. **Intended use:** Addressing-owned validation input adapter contract for the `tree-codebase` profile (#45). It turns suite-core selected paths, include roots and targets into the declared (uncollapsed) and effective (collapsed) root sets and the node tree Structural Addressing addresses. Tree wiring consumes it since #45.

- `doc/ValidatorSpecs/tree-owned/tree-structural-vocabulary-and-root-classification.spec.md`
  **Authority:** bounded normative supporting spec. **Intended use:** tree-owned structural vocabulary and root-classification modeling contract; supports tree interpretation work without replacing canonical tree runtime authority.

- `doc/ValidatorSpecs/tree-owned/tree-occurrence-model-and-addressing.spec.md`
  **Authority:** bounded normative supporting spec. **Intended use:** tree-owned occurrence/addressing modeling contract used for deterministic path-occurrence reasoning; no runtime authority change implied.

- `doc/ValidatorSpecs/tree-owned/tree-registry-definitions-and-relationships.spec.md`
  **Authority:** bounded normative supporting spec. **Intended use:** tree-owned interpretive registry definitions/relationships modeling contract that supports tree design work while deferring runtime authority to the canonical tree spec.

- `doc/ValidatorSpecs/tree-owned/tree-top-root-registry-transition-inventory.md`
  **Authority:** bounded normative supporting spec. **Intended use:** transition-scoped top-root registry contract for tree modeling/migration work; does not replace the canonical tree slice spec.

### 4.2 Supporting implementation guidance

- `doc/ValidatorSpecs/cross-cutting/structural-addressing-intent-and-reconciliation.note.md`
  **Authority:** supporting implementation guidance (informative, non-authoritative; defers to the shared contract). **Intended use:** preserve Structural Addressing architectural intent and reconciliation questions without adopting a grammar, changing contract authority, or authorizing implementation.

- `doc/ValidatorSpecs/nl-config/cfg-treeStructureAdvisor.md`
  **Authority:** supporting implementation guidance. **Intended use:** tree NL/config implementation context and sequencing notes; defer runtime authority to suite contract + tree slice spec.

- `doc/ValidatorSpecs/nl-config/cfg-namingValidator.md`
  **Authority:** supporting implementation guidance. **Intended use:** naming NL/config implementation context (scope modes, layout, health-check, config, and registry-source notes); defer normative behavior to the suite contract and naming slice spec.

- `doc/ValidatorSpecs/nl-config/cfg-validatorRunner.md`
  **Authority:** supporting implementation guidance. **Intended use:** runner and `validate-all` CLI implementation context; defer normative behavior to the suite contract.

- `doc/ValidatorSpecs/nl-config/cfg-registryLifecycle.md`
  **Authority:** supporting implementation guidance (partially implemented). **Intended use:** NL/config implementation guidance for the suite registry lifecycle (#41); defer normative behavior to the registry lifecycle spec.

### 4.3 Calculogic Architecture reference

- `doc/ConventionRoutines/calculogic-conceptual-model.note.md`
  **Authority:** adopted maintained reference under O2 (owner: Calculogic Architecture). Authoritative for the shared conceptual definitions and relationships it marks as [Model], within the O1–O3 boundary; informative for everything else, and restated conventions keep their own source's authority. **Intended use:** the overarching Calculogic conceptual model (#217, #222); read it for how capabilities, conventions and concerns relate before relying on any single slice document.

## 5) Transitional inventories / migration routing

- `doc/ValidatorSpecs/naming-owned/naming-documentation-map-and-reorg.inventory.md`
  **Authority:** transitional inventory. **Intended use:** naming-document routing/ownership guidance and bounded reorg context; does not define runtime behavior.

- `doc/ValidatorSpecs/tree-owned/tree-documentation-map-and-reorg-inventory.md`
  **Authority:** transitional inventory. **Intended use:** tree-document routing/ownership guidance and bounded reorg context; does not define runtime behavior.

- `doc/naming-compatibility.inventory.md`
  **Authority:** transitional inventory. **Intended use:** naming runtime compatibility/migration tracking; does not define runtime behavior or naming-spec authority.

## 6) Drafts

- `doc/ConventionRoutines/DeterministicStructuralAddressingSpec-Draft.md`
  **Authority:** draft. **Intended use:** structural-addressing modeling guidance while governance decisions remain in progress.

- `doc/ValidatorSpecs/suite-owned/compat-shim.policy.md`
  **Authority:** draft. **Intended use:** draft policy for time-bounded compat shims during refactor staging; does not establish canonical runtime behavior by itself.

## 7) Audits (snapshot artifacts)

- `doc/Audits/current-validator-shim.audit.md`
  **Authority:** audit snapshot. **Intended use:** earlier shim audit context for pre/post-hardening transition.

- `doc/Audits/post-hardening-validator-shim.audit.md`
  **Authority:** audit snapshot. **Intended use:** post-hardening shim re-audit vs `validate:tree -- --scope=validator`.

- `doc/Audits/final-state-validator-shim-verification.audit.md`
  **Authority:** audit snapshot. **Intended use:** final-state verification audit after detector-noise cleanup.

- `doc/Audits/validator-missing-role-decision-lanes.audit.md`
  **Authority:** audit snapshot. **Intended use:** bounded ownership-first inventory for remaining validator-scope missing-role findings before the next rename tranche.

- `doc/Audits/validator-repeatable-slice-infrastructure.audit.md`
  **Authority:** audit snapshot. **Intended use:** docs-only audit of repeatable suite-core validator-slice infrastructure, hardening status, registry-worthy metadata, command/report alignment, and recommended first implementation slice under #585.

- `doc/Audits/validator-slice-formula-alignment.audit.md`
  **Authority:** audit snapshot. **Intended use:** docs-only audit of Naming, Tree, and Structural Addressing / Addressing alignment against the validator slice/report formula, including immediate, near-term, deferred, and not-worth-it-yet follow-up recommendations.

- `doc/Audits/naming-tree-suite-core-usage-alignment.audit.md`
  **Authority:** audit snapshot. **Intended use:** docs-only audit of current Naming and Tree suite-core usage alignment against the validator slice/report/bridge formula, including classified suite-core mechanics, registry metadata, report/capture, command/bin/package-surface, bridge, deferred Tree reasoning, and deferred Addressing gaps.

- `doc/Audits/address-keyed-join-helper-ownership-and-extraction.audit.md`
  **Authority:** audit snapshot. **Intended use:** Slice 8 ownership and extraction audit for address-keyed Naming-to-Tree join helpers, including Tree policy boundaries, Addressing-provider candidacy, suite-core non-extraction decisions, and narrowly scoped follow-up guidance.

- `doc/Audits/addressing-backed-naming-tree-bridge-enrichment-surfaces.audit.md`
  **Authority:** audit snapshot. **Intended use:** Slice 1 docs-only audit and contract-planning artifact for Addressing-backed Naming bridge enrichment and later Tree consumption, including current Addressing, Naming bridge, Tree intake/join surfaces, neutral context allowances, ownership boundaries, unresolved contract questions, and recommended follow-up.

- `doc/Audits/package-consumption-and-dev-link-readiness.audit.md`
  **Authority:** audit snapshot. **Intended use:** standalone package-consumption and dev-link readiness evidence covering packed artifacts, pinned Git, local-folder installs, npm link, update/unlink/relink workflows, root-context behavior, blocker classification, and the current-stage workflow recommendation.

- `doc/Audits/tree-structural-addressing-comparison.audit.md`
  **Authority:** audit snapshot. **Intended use:** comparison-only evidence (#40) of Tree's private addressed snapshot against the shared Structural Addressing `tree-codebase` output, with classified differences (equivalent, intentional membership, defects), real-repository results, and migration requirements for the Addressing → Tree convergence under #39.

- `doc/Audits/cross-consumer-role-semantics.audit.md`
  **Authority:** audit snapshot. **Intended use:** first cross-consumer investigation under #192, comparing the `logic`, `results`, `host` and `wiring` role definitions with their usage guidance, CCS, the Naming registries and practice in this repository, Calculogic React App and MotionLab; records clarification proposals P1–P3 as draft assumptions, with no convention, registry or runtime change.
- `doc/Audits/agnostic-core-meanings-and-style-inheritance.audit.md`
  **Authority:** audit snapshot. **Intended use:** decision record for #197, evaluating whether the agnostic core meanings and the concern-style inheritance model still represent `logic`, `results` and the style roles after #198–#200; records recommendations R1–R5 (definition refinements, the overlay rules and a governing meanings section) as draft assumptions, with no convention, registry or runtime change.

- `doc/Audits/semantic-organization-foundations.audit.md`
  **Authority:** audit snapshot. **Intended use:** #209 stages 1–2 (#210): configuration terminology and senses, semantic identity kinds, configuration boundaries outside UI code, and composition mechanisms; informative findings with questions as draft assumptions, no convention change.
- `doc/Audits/relationships-and-evidence.audit.md`
  **Authority:** audit snapshot. **Intended use:** #209 stage 3 (#211): relationship expression in the NL skeleton, membership carriers, authored statements against the import graph, registry reference edges as an existing typed relationship model, and the kinds of evidence behind relationships; no convention change.
- `doc/Audits/representation-granularity.audit.md`
  **Authority:** audit snapshot. **Intended use:** #209 stage 4 (#212): representation carriers and density, atomic-comment content and drift, when each form pays for itself, and the projections different consumers need; no annotation requirement or representation schema.
- `doc/Audits/deterministic-reasoning-and-addressing.audit.md`
  **Authority:** audit snapshot. **Intended use:** #209 stage 5 (#213): position, order and reference evidence, endpoint resolution rules, organizing knowledge the Validator already applies deterministically, and CCS, NL skeleton and CCPP across domains; D1–D6 stay open.
- `doc/Audits/documentation-ownership-and-interoperability.audit.md`
  **Authority:** audit snapshot. **Intended use:** #209 stage 6 (#214): ownership dimensions, convention meaning versus operational implementation, copies, distribution, versioning and pins; decisions O1–O11 and follow-up slices as draft assumptions, with no authority transfer.
- `doc/Audits/semantic-organization-investigation-synthesis.audit.md`
  **Authority:** audit snapshot. **Intended use:** concluding synthesis of #209 (#216): established findings across the six stages, areas 4 and 8, an index of open owner decisions (the source audits' decision records govern), and the routing to #192, #128 and #217.
- `doc/Audits/calculogic-architecture-ownership-proposal.audit.md`
  **Authority:** audit snapshot (Draft-Assumption proposal record; not itself a decision). **Intended use:** proposal P1 and P2 for O1 and O2 from #217 (#218): Calculogic Architecture as a logical semantic ownership boundary, its scope, inclusion criteria, exclusions and alternatives. Any owner decision on O1 and O2 is recorded separately in #217.
- `doc/Audits/calculogic-architecture-convention-boundaries-proposal.audit.md`
  **Authority:** audit snapshot (Draft-Assumption proposal record; not itself a decision). **Intended use:** proposal for O3 and O4 from #217 (#220): which conventions fall inside the Calculogic Architecture boundary and their intended applicability. O3 and O4 stay open until the owner records a decision in #217.
- `doc/Audits/coordinated-organization-clarification.audit.md`
  **Authority:** audit snapshot. **Intended use:** supplement to the #209 investigation (#221): how CCS, CSCS, CCPP and Structural Addressing serve one system for organizing encapsulations across concerns, representations and depth; records what the sources establish, what the investigation underrepresented and which conclusions need qualifying, with open questions and no convention change.
- `doc/Audits/calculogic-conceptual-model-investigation.audit.md`
  **Authority:** audit snapshot. **Intended use:** investigation before the O2 conceptual model (#222): the owner living documents read at a pinned revision, with shared foundations, recurring principles, cooperating capabilities, Builder examples and development sequencing; evidence base for `doc/ConventionRoutines/calculogic-conceptual-model.note.md`.
- `doc/Audits/validation-scope-artifact-declarations-proposal.audit.md`
  **Authority:** audit snapshot (proposed contract for review; not adopted). **Intended use:** #225 (#192 investigation area 4): declared artifact provenance and slice applicability so generated output stays out of Naming and Tree; runtime implementation is not authorized until the proposal is approved.

## 8) Maintenance note

- When adding a new validator doc, classify it in this index using one of the authority labels above.
- If a document changes authority level (for example draft -> canonical slice spec), update this index in the same change set.
