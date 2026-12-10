# Documentation Ownership and Interoperability Audit: where each kind of Calculogic knowledge lives, who governs it, and how others use it

## Summary

This is the fifth report of the investigation in calculogic-validator#209. It covers stage 6, documentation ownership and interoperability (#209 "Documentation ownership", area 8, and deliverables 2 and 3). It builds on the stage 1–2 audit (`semantic-organization-foundations.audit.md`, PR #210), the stage 3 audit (`relationships-and-evidence.audit.md`, PR #211), the stage 4 audit (`representation-granularity.audit.md`, PR #212) and the stage 5 audit (`deterministic-reasoning-and-addressing.audit.md`, PR #213).

It asks four questions of existing evidence:
- Which kinds of Calculogic knowledge exist in the three repositories, and which ownership claims are made for each?
- Where is each kind stored, distributed, consumed and enforced, and where do those differ from who owns its meaning?
- Which copies, pointers, pins and checks keep the repositories consistent today, and what do they not cover?
- Which ownership options does the evidence support, which decisions are open, and in what order would they need to be made?

**Status:**
- **Audit snapshot.** It changes no convention document, registry, runtime behavior, package contents, pin or consumer repository. It migrates no documentation and establishes no canonical authority.
- **Findings** are Informative.
- **Options, decisions and slices** (§9–§11) are Draft-Assumptions (`DocumentContentClassificationConvention-V1.md`): investigation outputs for the owner to decide, not approved changes.
- It adds no shared package, repository, registry, synchronization mechanism or interoperability implementation. All earlier non-goals stand, and the shared addressing contract's Deferred decisions (D1–D6) stay open.

**Main results:**
- **Ownership has at least six dimensions, and today's claims address different ones.** Semantic ownership, physical storage, implementation ownership, distribution, consumption and enforcement are separate (§2). The Validator's own `AGENTS.md` and `README.md` claim authority for **Validator implementation and package/development documentation**. The claim that the Validator owns **the conventions' meaning** is made by the React App's pointer stubs ("validator-owned"), by MotionLab's `AGENTS.md` ("owns the Calculogic conventions") and by #209 distinction 6. MotionLab's own `ARCHITECTURE.md` uses the narrower "authoritative implementation" wording. None of the eight general convention documents examined states its own owner; `FileNamingMasterList-V1_1.md` names "Calculogic Architecture / Repo Naming Contract" (§3).
- **The Validator package distributes two kinds of document together.** Of the 18 shipped `doc/ConventionRoutines/` documents, 9 are Calculogic-general conventions and 9 are Validator product contracts, under this audit's reading. The Validator's README already states that packaging "does not decide which documents are authoritative". The Validator docs index classifies the product contracts but lists only 2 of the 9 general conventions (§3, §5).
- **Storage and scope diverge.** Documents stored in the Validator carry React App–specific content: CCS's folder mapping (`src/configs/…`, `.tsx`) and the addressing draft's closed "React App Scope v1" decisions. A general convention's physical home doesn't make its content domain-general, and its content doesn't make the React App its owner (§7).
- **Three consistency patterns coexist, and one mechanism checks one of them.** Pointers with pinned links (CCS, CCPP, moved Validator NL), byte-identical copies with no pointer (skeleton, NL-first workflow, CSCS), and a third set of short, divergent top-level documents in the React App (`doc/CCPP.md`, `doc/CSCS.md`, `doc/General-NL-Skeletons.md`, `doc/NL-First-Workflow.md`) that no index links to. The React App's `check:validator-pin` verifies the pinned links and the installation record. Nothing checks the identical copies or the divergent set (§4, §6).
- **Pins give each consumer its own version, by design.** The React App pins `65b0394` (33 commits behind Validator `main`) and MotionLab `bee8c3a` (12 behind). The five core convention documents are byte-identical at both pins and on `main`. `FileNamingMasterList-V1_1.md` has changed since the React App's pin, so the two consumers read different naming lists (§5).
- **A subordinate document ships without its governing contract.** The packaged addressing draft names the shared addressing contract as its governing model. The contract is not packaged, and the package test classifies that reference as development-only. A consumer reading only the package sees the draft without the contract that scopes it (§5).
- **Several knowledge kinds have no owner today:** the overarching conceptual model, the reference scenario, shared development governance (MotionLab's `AGENTS.md` Part A is written to "later move into a shared convention"), and reusable semantic knowledge such as API and tool semantics (§8).
- **Ownership options for the general conventions and the overarching model range from recording the status quo to a separate shared home.** The evidence supports deciding semantic ownership first and distribution second. A separately classified lane inside the Validator repository is the smallest option that makes semantic ownership explicit without new infrastructure. A separate repository or package is an extraction path for later, not a current need (§9).

## 1. Sources, revisions and method

| Source | Revision | Use |
|---|---|---|
| HCAToolkit/calculogic-validator: `AGENTS.md`, `README.md`, `package.json`, `doc/`, `test/package-documentation.test.mjs` | `f5f68c2` (`main`) | Ownership statements, package contents, documents |
| The Validator at the consumers' pins | `65b0394`, `bee8c3a` | What each consumer installs |
| HCAToolkit/Calculogic_React_App: `AGENTS.md`, `package.json`, `doc/`, `scripts/validator-pin/`, `calculogic-doc-engine/` | `d955ca3` | Consumer ownership statements, pointers, copies, pin check, embedded package |
| HCAToolkit/calculogic-motionlab: `AGENTS.md`, `CLAUDE.md`, `README.md`, `docs/ARCHITECTURE.md`, `package.json` | `0c8a8ea` (`main`) | Consumer ownership statements and pin |
| The four earlier #209 audits and #209 itself | as merged | Prior findings, distinctions, non-goals |

Classifications follow the earlier audits: [Convention], [Implementation], [Owner], [Unresolved], [Target], and [Draft-Assumption] for investigation outputs. "Owner" means owner-stated philosophy.

Method: document headers and authority statements were read by hand. Copies were compared by Git blob hash. Package contents come from `npm pack --dry-run`. Commands and limits are in §13. The React App checkout is shallow, so the history of its documents was not examined.

## 2. Knowledge kinds and ownership dimensions

### 2.1 Knowledge kinds

These are investigation lenses, not a proposed taxonomy [Draft-Assumption].

| Kind | What it holds | Examples found |
|---|---|---|
| Domain-general Calculogic principles | Meaning that applies to any code or document | "Configuration is semantic, not a file" (CCS §1); purity, directional dependencies (stage 5 §9) |
| Canonical conventions | Rules with a defined scope and authority | CCS, CCPP, the NL skeleton, the NL-first workflow, the file naming master list, document classification, terminology scoping |
| Repository-specific architecture and implementation contracts | How one repository is built and what it promises | Validator suite and report contracts; the React App's doc-engine ownership map; MotionLab's `ARCHITECTURE.md` and clip format |
| Consumer-specific interpretation and enforcement | How a tool or repository applies a convention | Naming's and Tree's registries and policies; MotionLab's three-layer application rule (`AGENTS.md` §5) |
| Reusable semantic knowledge | Meaning known once and applied to many instances | API and tool semantics (stage 4 §6.3, stage 5 §7); registry reference-edge types (stage 3 §6) |
| Derived documentation and projections | Views produced from an authoritative source | Validator reports and their regenerated examples; a future code-to-JSON form (stage 4 §8) |
| Historical evidence and planning context | What was true or intended at a point in time | Audits, health checks, compliance baselines, extraction plans, `ConfigurationArchitectureSummary.md` |

Development governance (roles, review, branching, documentation-first work) is a further kind that all three repositories hold (§8).

### 2.2 Ownership dimensions

| Dimension | Question | Can differ from semantic ownership? |
|---|---|---|
| **Semantic ownership** | Who decides what the knowledge means and when it changes? | — |
| **Physical storage** | Which repository holds the canonical text? | Yes: the React App `AGENTS.md` says the installation path "does not decide the conceptual ownership" [Convention] |
| **Implementation ownership** | Who builds the code that applies it? | Yes: the Validator implements Naming and Tree checks of conventions |
| **Distribution** | How does it reach other repositories? | Yes: the Validator README says the `files` list "does not decide which documents are authoritative" [Convention] |
| **Consumption** | Who reads and applies it? | Yes: all three repositories |
| **Enforcement** | Who checks it, and who judges the result? | Yes: Naming and Tree judge under their own policies (stage 5 §6) |

Consuming, interpreting or enforcing a convention does not by itself establish ownership of its meaning. That principle is already stated for storage and distribution in the repositories' own documents [Convention]. It is applied here to the other dimensions as an investigation interpretation [Draft-Assumption].

## 3. Ownership declarations in use

| Source | What it claims | Dimension | Classification |
|---|---|---|---|
| Validator `AGENTS.md` | "the authoritative source for Validator implementation and for Validator package/development documentation" | implementation, product documentation | [Convention] |
| Validator `README.md` | "the **authoritative source for Validator implementation**"; packaging "does not decide which documents are authoritative; that is determined by each document's own content and status" | implementation; distribution ≠ authority | [Convention] |
| React App `doc/ConventionRoutines/CCS.md`, `CCPP.md` | "Canonical source (validator-owned)", linked at the pinned commit | semantic (CCS, CCPP only) | [Convention] |
| React App `AGENTS.md` | installed location "does not decide the conceptual ownership of the conventions, which is unchanged by this location" | storage ≠ semantic | [Convention] |
| MotionLab `AGENTS.md` §2 | the Validator repository "owns the Calculogic conventions … and the Validator implementation"; MotionLab is "a consumer … not an authority" | semantic and implementation | [Convention] |
| MotionLab `docs/ARCHITECTURE.md` | "the authoritative implementation of the Calculogic naming and structure conventions" | implementation | [Convention] |
| `FileNamingMasterList-V1_1.md` header | "Owner: Calculogic Architecture / Repo Naming Contract" | semantic, named apart from the Validator | [Convention] |
| Validator docs index | the master list is a "canonical contract (cross-slice naming authority)" in the Validator's own taxonomy | product contract | [Convention] |
| #209 distinction 6 and its ownership table | "The Validator owns shared convention meaning"; the overarching model is "**Open**" | semantic (proposed) | [Unresolved]: "Proposed authority (current understanding)" |
| CCS, CCPP, CSCS, General-NL-Skeletons, NL-First-Workflow, DocumentContentClassification, TerminologyScoping, the addressing draft | no statement of their own owner (searched for owner, owned by, ownership) | — | [Implementation] |

Reading:
- The Validator's own authority statements are scoped to its implementation and product documentation. The broader claim that it owns the conventions' meaning comes from consumers and from #209's proposed table [Implementation].
- MotionLab's two documents use different scopes: semantic ownership in `AGENTS.md`, implementation authority in `ARCHITECTURE.md`. They don't contradict each other, but they don't say the same thing [Implementation].
- The naming master list is the one document that is both a general convention (it names an owner other than the Validator) and the Naming slice's policy source (the Validator index classifies it as its own contract). It is the clearest case where semantic ownership and enforcement sit in one text [Implementation, Unresolved].
- Whether the Validator should own the general conventions' meaning is not established by any document that owns that decision. It stays #209's open question [Unresolved].

## 4. Copies, pointers and divergent documents

Stage 1–2 §2.1 found two patterns. This stage re-checked them at current revisions and found a third.

| Document set | Validator | React App | MotionLab | Relation |
|---|---|---|---|---|
| CCS, CCPP | full text (blob `a6a90c45`, `a49f2c34`) | `doc/ConventionRoutines/` pointer stubs (10, 11 lines) linking the pinned commit | reads the installed package | **Pointer**, single text |
| General-NL-Skeletons, NL-First-Workflow, CSCS | full text | `doc/ConventionRoutines/` copies, byte-identical (`ed23b3ec`, `72e2b37c`, `22f9c3ac`) | reads the installed package | **Identical copies**, no pointer, no owner statement |
| React App top-level `doc/CCPP.md`, `doc/CSCS.md`, `doc/General-NL-Skeletons.md`, `doc/NL-First-Workflow.md` | — | 8–18 line summaries with different content | — | **Divergent set**, no status label |
| `NL-SplitMigrationAndNumberingPolicy.md`, `StatusVocabularyRegistry-V1.md` | — | full text | — | React App–owned conventions |
| Validator NL for Naming, Tree, Runner | full text | pointers ("Canonical path moved to") | — | **Pointer**, moved |

The divergent set [Implementation]:
- `doc/CSCS.md` is titled "CCS (Concern Separation & Coupling Standard)". The Validator's `CSCS.md` is "Concern Separation & Coupling Strategy", and CCS is the "Calculogic Concern System". Three expansions now share two acronyms.
- `doc/CCPP.md` expands CCPP as "Concern/Code Provenance Policy"; the canonical CCPP is the "Comment & Provenance Protocol".
- `doc/General-NL-Skeletons.md` defines change skeletons ("Goal and scope … Validation checks") unrelated to the canonical 1–10 configuration skeleton.
- `doc/README.md` links only the `ConventionRoutines/` versions, and no tracked Markdown, script or test was found that links the top-level files. Their status (historical, superseded or still in use) is not stated [Unresolved]. They are React App–owned either way.

Reading:
- The identical copies are consistent today. Their consistency is coincidental: no rule names an owner, and no check compares them. The skeleton's own "Changing This Doc" rule lists the companion documents to update in the same repository, not the copy in the other [Implementation].
- The React App reads its local skeleton and NL-first copies (`AGENTS.md` items 4–5); MotionLab reads the Validator's packaged ones. The same convention reaches the two consumers by different paths [Implementation].
- The divergent set is a case where a document's name implies a canonical convention but its text is a different, unlabeled one. Under the classification convention it would need a label, such as Historical, before it could be told apart [Convention, Unresolved].

## 5. Distribution and pins

**What the package ships.** `npm pack --dry-run` at `f5f68c2` lists 259 files, of which 20 are Markdown: `README.md`, `doc/ValidatorSpecs/validator-config.spec.md` and 18 `doc/ConventionRoutines/` documents. The `files` list excludes `*.audit.md`, `*.inventory.md` and `*.note.md` [Implementation].

| Shipped `doc/ConventionRoutines/` documents | Count | Reading |
|---|---|---|
| CCS, CCPP, CSCS, General-NL-Skeletons, NL-First-Workflow, FileNamingMasterList, DocumentContentClassification, TerminologyScoping, DeterministicStructuralAddressingSpec-Draft | 9 | Calculogic-general conventions |
| NamingValidatorSpec, ValidatorBridgeContracts, ValidatorHelperAreas, ValidatorLoaderConverterRuntimeOwnership, ValidatorReportSchema, ValidatorRuleIds, ValidatorSliceAndReportFormula, ValidatorSuite-Contracts-And-Modes, ValidatorSuiteOwnedSharedHelpers | 9 | Validator product contracts |

The split is this audit's reading, not a classification any document makes [Draft-Assumption]. TerminologyScoping describes itself as reducing ambiguity "in validator-facing and convention-heavy documentation", so it sits on the boundary.

**What the Validator docs index covers.** The index classifies the product contracts and slice specs. Of the nine general conventions it lists two: the naming master list (as a Validator contract) and the addressing draft. CCS, CCPP, CSCS, the skeleton, the NL-first workflow, document classification and terminology scoping are not in it [Implementation].

**What is referenced but not shipped.** `test/package-documentation.test.mjs` classifies every reference from a shipped document to an unshipped file as illustrative, external, development-only or runtime-value, and fails on an unreviewed one [Implementation]. One classification bears on authority: the addressing draft names `doc/ValidatorSpecs/structural-addressing-shared-contract.spec.md` as its governing shared model, and that reference is classified **development-only**. Under contract §7.4 the draft is authoritative only within its closed scope and the contract governs cross-profile concepts [Convention]. A consumer reading the package receives the scoped document without the one that scopes it. Whether consumers need the contract is a distribution decision, not settled here [Unresolved].

**Pins.**

| Consumer | Pin | Behind Validator `main` | Core five documents | `FileNamingMasterList-V1_1.md` |
|---|---|---|---|---|
| React App | `65b0394` (2026-11-09) | 33 commits | identical to `main` | changed since the pin (+114/−34 lines) |
| MotionLab | `bee8c3a` (2026-12-08) | 12 commits | identical to `main` | identical to `main` |

Reading:
- Pinning makes each consumer's convention version explicit and reproducible. Divergence between consumers is the expected result of independent pins, not drift [Implementation].
- Because conventions and Validator code ship in one package, a consumer that wants a newer convention text must also take the newer Validator, and the reverse. That coupling is a property of the current distribution, not of the conventions' meaning [Implementation].
- The `@calculogic/report-capture` package, pinned by the React App, and the embedded `@calculogic/doc-engine` are further distributed Calculogic packages. They were inspected only where their documents point at conventions (§7).

## 6. Synchronization mechanisms

| Mechanism | Where | Checks | Doesn't check |
|---|---|---|---|
| `npm run check:validator-pin` (`cfg-validatorPinConsistency`, React App #713) | React App, offline, tested | the declared pin in `package.json` and the lockfile; every registered pinned link targets the declared commit and an existing file; the installed record matches the pin; no unregistered pinned link exists in any tracked file | the identical copies; the divergent set; document content |
| MotionLab `AGENTS.md` §3 manual check | MotionLab, by hand ("MotionLab has no script for this") | the same pin and installation records | document content |
| `test/package-documentation.test.mjs` | Validator, in its test suite | every reference from a shipped document to an unshipped file is reviewed and classified | consumers' copies or pointers |
| Pointer stubs and moved-NL pointers | React App | redirect a reader to the single text | — |
| The skeleton's "Changing This Doc" rule | Validator and the React App copy | a human rule to update companion documents in the same repository | the other repository's copy |

No CI workflow directory exists in any of the three repositories at these revisions; the checks run when invoked [Implementation].

Reading:
- The pin check is a deterministic, owned mechanism with a declared registry (`validator-pin-links.knowledge.mjs`) and explicit packaged and unpackaged classes. It is an existing pattern that could cover more of the consistency surface if owners decide to use it, for example for pointers that replace the identical copies [Implementation, Draft-Assumption].
- The identical copies are the one cross-repository consistency relationship with neither a pointer nor a check [Implementation].

## 7. Storage versus scope: host-specific content and host-relative paths

| Document (stored in) | Content scoped to another repository | Classification |
|---|---|---|
| CCS (Validator) | Folder mapping `src/configs/<configId>/<ConfigName>.build.tsx`, CSS modules, React hooks; Locality's `builder/configs/` (stage 5 §9) | [Convention]; UI- and React-specific definitions in a document whose first principles read as general |
| DeterministicStructuralAddressingSpec-Draft (Validator) | §10.1 "Current Draft v1 Decisions (React App Scope)"; leading-zero and host-token rules "in this React App Scope v1 draft" | [Convention]; closed scope stated |
| NamingValidatorSpec (Validator) | names convenience scripts "defined in Calculogic_React_App" | [Implementation] |
| CCPP (Validator) | catalog authority "unresolved" in "the examined Validator and React app repositories" | [Convention] |
| doc-engine `doc/Standards/README.md` (React App, in a package planned for extraction) | lists `doc/ConventionRoutines/General-NL-Skeletons.md` and `NL-First-Workflow.md` as canonical: host-relative paths that would not resolve from an extracted package | [Implementation] |
| `NL-First-Workflow.md` (Validator) | `doc/nl-config/`, `doc/nl-shell/` paths that the README says are relative to the repository applying the convention | [Convention]; the README states the path rule |

Reading:
- The addressing draft states its React App scope explicitly. CCS doesn't separate its general principles from its React mapping in the same way; stage 5 §9 recorded which principles read as general [Convention, Unresolved].
- The Validator README's path rule (Validator-file paths are package-relative; applying-repository paths are relative to that repository) is an existing, explicit resolution rule for one interoperability problem. It is the kind of declared reference form stage 5 §5 found missing elsewhere [Convention].
- The doc-engine's references would need a pointer target that survives extraction. `DocEngineExtractionPlan.md` describes moving the engine to its own repository; it doesn't address these references [Implementation, Target].

## 8. Knowledge kinds without a declared owner

| Kind | Where it lives today | Evidence |
|---|---|---|
| The overarching conceptual model (configurations, relationships, representations as a whole) | #209 body; the five #209 audits; CCS §1; `ConfigurationArchitectureSummary.md` (React App, historical and intended) | #209 records it as **Open** [Unresolved] |
| The reference scenario | #209 body; worked in the stage 3–5 audits; the script itself in MotionLab | #209: "One owner, still to be decided" [Unresolved] |
| Shared development governance | each repository's `AGENTS.md`; MotionLab Part A says its sections "could later move into a shared convention without rewording" | duplicated in substance (roles, docs-first, `Refs #`, no push to `main`, independent review); no shared home [Implementation, Unresolved] |
| Reusable semantic knowledge (API, language and tool semantics) | stated per finding in audits (`cpSync`, npm lifecycle, Vite `public/`) | stage 4 §6.3, stage 5 §7: owned rules are a knowledge source; no document owns any of them [Unresolved] |
| Catalog vocabulary | — | CCPP: "Its authority remains unresolved" [Convention] |
| The NL-skeleton companion policy for split documents | skeleton (both repositories) and React App `NL-SplitMigrationAndNumberingPolicy.md` | two related texts, one shared and one React App–owned [Implementation] |

Code-to-JSON and Builder interoperability (#209 area 8) remains a target capability [Target]. Stage 4 §8 found that consumers need different projections of the same knowledge, and that projections can be composed from authoritative sources at their ownership boundaries without a central store. What a code-to-JSON form would need from documentation ownership follows from that: each piece of knowledge it projects needs one owned, citable source. Today the general conventions have a storage home and a distribution path but, as §3 shows, no self-declared semantic owner [Implementation, Target].

## 9. Ownership options

Options per knowledge kind. Each is a Draft-Assumption for the owner, not a recommendation that establishes authority. "Cost" is the investigation's reading of what each would require.

### 9.1 Calculogic-general conventions and the overarching model

| Option | What it means | Evidence for | Evidence against | Cost |
|---|---|---|---|---|
| **A. Record the status quo** | The Validator repository owns the conventions' meaning, as consumers already state | Consumers already read them from the package; CCS and CCPP stubs say "validator-owned"; one pinned, tested path exists | The Validator's own statements scope its authority to implementation (§3); product contracts and general conventions ship and are indexed as one set (§5); enforcement and meaning share one text for naming | One owner decision, then labels |
| **B. A separate conventions lane inside the Validator repository** | Same storage and distribution; general conventions classified apart from Validator product contracts, with their semantic owner stated in each document and in the index | Separates meaning from enforcement without new infrastructure; matches the README's "distribution ≠ authority"; keeps the one pinned path | Still couples convention versions to Validator releases (§5) | Docs-only: classification, owner statements, an index section |
| **C. A separate shared repository or package** | General conventions move out; the Validator becomes one consumer and enforcer among others | Clean extraction path; independent versioning; the doc-engine extraction plan is a precedent | A new pin, a new sync surface and a new release process for three consumers; no current consumer need found that B doesn't meet | High; MotionLab `AGENTS.md` §8 rules out speculative infrastructure before a concrete need |
| **D. Split by kind** | General principles and the overarching model in one owned home; operational conventions (naming, addressing) stay with the Validator as their enforcer | Reflects that the naming list and addressing contracts are tied to their implementation | Needs a boundary rule for each document; CCS mixes both today (§7) | Medium; depends on deciding which CCS content is general |

Reading: the evidence supports deciding semantic ownership before distribution. B is the smallest option that makes semantic ownership explicit and leaves C open as a later extraction path. A and B differ mainly in whether the general conventions are classified apart; D can follow B if the boundary becomes clear [Draft-Assumption].

### 9.2 Other kinds

| Kind | Options | Evidence |
|---|---|---|
| Identical copies (skeleton, NL-first, CSCS) | pointer with a pinned link, registered in the React App's pin check; or a copy with a byte-equality check | The pointer pattern is established for CCS and CCPP and already checked (§6). Either needs the semantic owner from 9.1 first |
| React App top-level divergent set | label as Historical; retire; or keep with a status | React App–owned; independent of 9.1 |
| Reference scenario | a document in the owner of the overarching model; or MotionLab, which owns the script, with each repository explaining it from its own responsibility (#209) | Depends on 9.1 |
| Shared development governance | stay per repository; or a shared governance document that each `AGENTS.md` cites | MotionLab Part A is written to move without rewording; depends on whether governance is a Calculogic convention |
| Shared addressing contract distribution | keep development-only; or ship it, since the shipped draft defers to it | Depends on whether a consumer applies addressing beyond the draft's closed scope (D1, D2) |
| Reusable semantic knowledge | stay inside audits as evidence; or an owned knowledge source per domain when a check needs it | No consumer needs it yet; stage 3–5 findings are the requirement record |

## 10. Unresolved decisions and their dependencies

| Id | Decision | Owner | Depends on |
|---|---|---|---|
| O1 | Semantic owner of the Calculogic-general conventions (9.1) | project owner | — |
| O2 | Home of the overarching conceptual model | project owner | O1 |
| O3 | Pointer or checked copy for the skeleton, NL-first workflow and CSCS | owner of O1's choice, with the React App for its side | O1 |
| O4 | Which CCS content is general and which is UI- or React-specific (stage 5 §9) | CCS's owner | O1 |
| O5 | Whether the package ships the shared addressing contract | Validator | D1/D2 progress, or a consumer need |
| O6 | Status of the React App's top-level divergent set | React App | — |
| O7 | Owner of the reference scenario | project owner | O2 |
| O8 | Whether shared development governance becomes a Calculogic convention, and where | project owner | O1 |
| O9 | Whether conventions and Validator code keep one release (§5) | Validator, with consumers | O1; only relevant to option C |

O1 is the root. O5 and O6 are independent and can be decided at any time.

## 11. Proportionate follow-up slices

Each needs its own owner decision and task. None is authorized by this audit [Draft-Assumption].

1. **React App: status of the top-level divergent documents (O6).** Docs-only, React App–owned. Label or retire; no other repository involved.
2. **Owner decision record for O1 and O2.** A short decision, not a document migration. It unblocks slices 3–5.
3. **Validator: classify the general conventions (after O1).** Owner statements in each general convention and a section in the Validator docs index. Docs-only; no package change.
4. **React App: replace the identical copies (after O3).** Pointer stubs and registry entries in the existing pin check. Uses an existing mechanism; no new infrastructure.
5. **Reference-scenario document (after O7).** One owned text that the other repositories cite.
6. **Distribution review (O5)** when a `code-file` or `nl-document` slice opens, or a consumer applies addressing outside the draft's closed scope.
7. **Doc-engine references (§7)** as part of the doc-engine extraction, when it is scheduled.

Not warranted now: a shared conventions repository or package, a convention registry, a synchronization service, document migration, or any change to convention content.

## 12. Not covered

- **Document history.** The React App checkout is shallow; when and why the divergent set was created was not examined.
- **`@calculogic/report-capture`** and the doc-engine beyond their references to conventions.
- **Content equivalence.** Copies were compared by blob hash only; the divergent set was read, not compared clause by clause.
- **Every document's owner.** Owner statements were searched in the general conventions and the repositories' `AGENTS.md`, `README.md` and `ARCHITECTURE.md`, not in every document.
- **Code-to-JSON requirements** beyond stage 4 §8.
- **Whether any option in §9 is preferable** beyond the evidence listed; that is the owner's decision.

## 13. Verification

Commands run at the revisions in §1. Scratch checkouts and scripts live outside the repositories.

**§4: copies.** Blob hashes in each checkout and at each pin:

```bash
git hash-object doc/ConventionRoutines/<doc>.md
git rev-parse <pin>:doc/ConventionRoutines/<doc>.md
```

References to the React App top-level set (none found):

```bash
grep -rn --include=*.md --include=*.mjs --include=*.ts --include=*.json -E "doc/(CCPP|CSCS|General-NL-Skeletons|NL-First-Workflow)\.md" . --exclude-dir=node_modules
```

**§3: owner statements.**

```bash
grep -ciE '\bowner\b|owned by|validator-owned|ownership' doc/ConventionRoutines/<doc>.md
```

Matches were read; none states the document's own owner.

**§5: package contents and pins.**

```bash
npm pack --dry-run --json
git rev-list --count <pin>..origin/main
git diff --stat <pin> origin/main -- doc/ConventionRoutines doc/ValidatorSpecs/validator-config.spec.md README.md
```

**§6: mechanisms.** Read: React App `scripts/validator-pin/`, `doc/nl-config/cfg-validatorPinConsistency.md`; Validator `test/package-documentation.test.mjs`; `.github/` absent in all three repositories.

**Repository checks.** The results of `npm test`, `npm run validate:tree` and `npm run validate:naming` are recorded in the PR.
