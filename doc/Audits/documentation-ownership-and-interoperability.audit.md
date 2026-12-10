# Documentation Ownership and Interoperability Audit: where each kind of Calculogic knowledge lives, who governs it, and how others use it

## Summary

This is the fifth report of the investigation in calculogic-validator#209. It covers stage 6, documentation ownership and interoperability (#209 "Documentation ownership", area 8, and deliverables 2 and 3). It builds on the stage 1–2 audit (`semantic-organization-foundations.audit.md`, PR #210), the stage 3 audit (`relationships-and-evidence.audit.md`, PR #211), the stage 4 audit (`representation-granularity.audit.md`, PR #212) and the stage 5 audit (`deterministic-reasoning-and-addressing.audit.md`, PR #213).

It asks four questions of existing evidence:
- Which kinds of Calculogic knowledge exist in the three repositories, and which ownership claims are made for each?
- Where is each kind stored, distributed, versioned, consumed and enforced, and where do those differ from who owns its meaning?
- Which copies, pointers, pins, registries and checks keep the repositories consistent today, and what do they not cover?
- Which ownership decisions does the evidence support, how independent are they, and in what order would they need to be made?

**Status:**
- **Audit snapshot.** It changes no convention document, registry, runtime behavior, package contents, pin or consumer repository. It migrates no documentation, establishes no canonical authority and transfers no existing contract ownership.
- **Findings** are Informative.
- **Candidate owners, decision dimensions, decisions and slices** (§11–§13) are Draft-Assumptions (`DocumentContentClassificationConvention-V1.md`): investigation outputs for the owner to decide, not approved changes.
- It adds no shared package, repository, registry, synchronization mechanism or interoperability implementation. All earlier non-goals stand, and the shared addressing contract's Deferred decisions (D1–D6) stay open.

**Main results:**
- **Ownership has several separable dimensions, and today's claims address different ones.** Semantic ownership, physical storage, implementation, distribution, versioning, consumption and enforcement are distinct (§2). The Validator's own `AGENTS.md` and `README.md` claim authority for **Validator implementation and package/development documentation**. The claim that the Validator owns **the conventions' meaning** is made by the React App's pointer stubs ("validator-owned"), by MotionLab's `AGENTS.md` and by #209 distinction 6. No explicit owner statement was found in eight of the nine general convention documents examined. The ninth, the naming master list, names "Calculogic Architecture / Repo Naming Contract" (§3).
- **"Calculogic Architecture" is existing evidence for a conceptual owner distinct from the Validator product.** It is one header line, not an ownership decision. A conceptual owner would not need its own repository, package or runtime (§3, §11).
- **Convention meaning and its operational implementation are already separated, down to individual facts.** The Validator's `AGENTS.md` treats the owning canonical spec as semantic authority and the registry as policy data implementing it. The naming master list goes further: its "Semantic authority and synchronization" table names one owner per taxonomy fact. Role meaning is owned by the list's entry, with the registry's `definition` field a dependent copy; runtime eligibility is owned by the resolved Naming registry set; semantic maturity by the list's status line. `adapter` ("optional future" in the list, `active` in the Builtin registry) is a documented legacy exception to the list's eligibility gate, not an unexplained contradiction. The future Builder could generate files using the naming convention without the Validator's runtime, so meaning and evaluation are separable consumers' needs (§4).
- **The Builtin/Custom registry lifecycle is an existing, implemented ownership separation.** Consumers own their Custom policy values and adoption decisions; the Validator owns lifecycle mechanics and validation of supplied policy; slices own registry meaning. A consumer's Custom policy doesn't redefine canonical meaning, and canonical meaning doesn't make Builtin policy mandatory (§5).
- **Three consistency patterns coexist, and one mechanism checks one of them.** Pointers with pinned links (CCS, CCPP, moved Validator NL), byte-identical copies (skeleton, NL-first workflow, CSCS), and a third set of short, divergent top-level documents in the React App. The React App's `check:validator-pin` verifies the pinned links and the installation record. No synchronization mechanism was identified for the copies or the divergent set. No reference matching the inspected search patterns was found to the divergent set; its status, authority and consumers are unknown (§6, §8).
- **Pins select a revision and allow its installation to be checked.** The React App pins `65b0394` (33 commits behind Validator `main`) and MotionLab `bee8c3a` (12 behind). Under the current pinned-package workflow, convention text and Validator runtime arrive together; that is a property of the workflow, not a requirement. Documentation version, runtime interpretation and consumer adoption are three separate compatibility questions (§7).
- **The packaged addressing draft ships without the shared contract that scopes it.** This bears on correct interpretation of a document consumers already receive, independently of implementing D1/D2 (§7).
- **No explicit shared ownership declaration was identified** for the overarching conceptual model, the reference scenario, shared development governance, or Calculogic's interpretation of upstream API and tool semantics (§10).
- **Ownership is better decided as independent dimensions than as bundled options.** Semantic owner, organization, physical home, distribution, versioning and extraction can be decided separately. For example, Calculogic Architecture as semantic owner, the Validator repository as physical home, separately classified sections, and the existing package and pins for distribution and versioning, would need no new infrastructure and would keep later extraction open (§11).

## 1. Sources, revisions and method

| Source | Revision | Use |
|---|---|---|
| HCAToolkit/calculogic-validator: `AGENTS.md`, `README.md`, `package.json`, `doc/`, `test/package-documentation.test.mjs`, `naming/src/registries/_builtin/roles.registry.json`, `doc/ValidatorSpecs/suite-owned/registry-lifecycle-builtin-custom.spec.md` | `f5f68c2` (`main`) | Ownership statements, package contents, documents, registry lifecycle |
| The Validator at the consumers' pins | `65b0394`, `bee8c3a` | What each consumer installs |
| HCAToolkit/Calculogic_React_App: `AGENTS.md`, `package.json`, `doc/`, `scripts/validator-pin/`, `calculogic-doc-engine/` | `d955ca3` | Consumer ownership statements, pointers, copies, pin check, embedded package |
| HCAToolkit/calculogic-motionlab: `AGENTS.md`, `CLAUDE.md`, `README.md`, `docs/ARCHITECTURE.md`, `package.json` | `0c8a8ea` (`main`) | Consumer ownership statements and pin |
| The four earlier #209 audits and #209 itself | as merged | Prior findings, distinctions, non-goals |

Classifications follow the earlier audits: [Convention], [Implementation], [Owner], [Unresolved], [Target], and [Draft-Assumption] for investigation outputs. "Owner" means owner-stated philosophy.

Method: document headers and authority statements were read by hand. Copies were compared by Git blob hash. Package contents come from `npm pack --dry-run`. Commands and limits are in §15. The React App checkout is shallow, so the history of its documents was not examined.

## 2. Knowledge kinds, ownership dimensions and compatibility

### 2.1 Knowledge kinds

These are investigation lenses, not a proposed taxonomy [Draft-Assumption].

| Kind | What it holds | Examples found |
|---|---|---|
| Domain-general Calculogic principles | Meaning that applies to any code or document | "Configuration is semantic, not a file" (CCS §1); purity, directional dependencies (stage 5 §9) |
| Canonical conventions | Rules with a defined scope and authority | CCS, CCPP, the NL skeleton, the NL-first workflow, the file naming master list, document classification, terminology scoping |
| Repository-specific architecture and implementation contracts | How one repository is built and what it promises | Validator suite, report and profile contracts; the React App's doc-engine ownership map; MotionLab's `ARCHITECTURE.md` and clip format |
| Consumer-specific interpretation and enforcement | How a tool or repository applies a convention | Naming's and Tree's registries and policies; Custom registry sets; MotionLab's three-layer application rule (`AGENTS.md` §5) |
| Reusable semantic knowledge | Meaning known once and applied to many instances | Calculogic's interpretation of API and tool semantics (stage 4 §6.3, stage 5 §7); registry reference-edge types (stage 3 §6) |
| Derived documentation and projections | Views produced from an authoritative source | Validator reports and their regenerated examples; a future code-to-JSON form (stage 4 §8) |
| Historical evidence and planning context | What was true or intended at a point in time | Audits, health checks, compliance baselines, extraction plans, `ConfigurationArchitectureSummary.md` |

Development governance (roles, review, branching, documentation-first work) is a further kind that all three repositories hold (§10). Individual documents can hold more than one kind: CCS has general principles and React-specific definitions (§9).

### 2.2 Ownership dimensions

| Dimension | Question | Can differ from semantic ownership? |
|---|---|---|
| **Semantic ownership** | Who decides what the knowledge means and when it changes? | — |
| **Organization** | How is it classified and grouped, and at what granularity (document, section)? | Yes |
| **Physical storage** | Which repository holds the canonical text? | Yes: the React App `AGENTS.md` says the installation path "does not decide the conceptual ownership" [Convention] |
| **Implementation ownership** | Who builds the code that applies it? | Yes: the Validator implements Naming and Tree checks of conventions |
| **Distribution** | How does it reach other repositories? | Yes: the Validator README says the `files` list "does not decide which documents are authoritative" [Convention] |
| **Versioning** | Which revision does a consumer select, and how? | Yes: pins select a Validator commit, which today carries both (§7) |
| **Consumption** | Who reads and applies it? | Yes: all three repositories, and potentially the Builder |
| **Enforcement** | Who checks it, and who judges the result? | Yes: Naming and Tree judge under their own policies (stage 5 §6) |

Consuming, interpreting or enforcing a convention does not by itself establish ownership of its meaning. That principle is stated for storage and distribution in the repositories' own documents [Convention]. It is applied here to the other dimensions as an investigation interpretation [Draft-Assumption].

### 2.3 Three kinds of compatibility

| Compatibility | Question | Today |
|---|---|---|
| Documentation version | Which convention revision is the consumer reading? | the pinned package's text, or a pinned link in a pointer |
| Runtime interpretation | Which meanings and rules does the installed Validator implement? | the pinned package's code and Builtin registries |
| Consumer adoption | Which conventions and policies has the consumer chosen to apply? | the consumer's `AGENTS.md`, its use of Builtin or Custom registries, and its scope choices |

A single package co-distributes the first two from the same selected revision. That facilitates compatibility but does not by itself establish that their contents agree semantically; that is a property of the content, not of the package. The third is the consumer's own decision (§5) [Implementation, Draft-Assumption].

## 3. Ownership declarations in use

| Source | What it claims | Dimension | Classification |
|---|---|---|---|
| Validator `AGENTS.md` | "the authoritative source for Validator implementation and for Validator package/development documentation" | implementation, product documentation | [Convention] |
| Validator `AGENTS.md`, registries section | "Treat the owning canonical spec as semantic authority and the owning registry as policy data implementing that authority"; the master list is "the canonical authority for filename grammar, role taxonomy, category/status vocabulary" | semantic vs policy data | [Convention] |
| Validator `README.md` | "the **authoritative source for Validator implementation**"; packaging "does not decide which documents are authoritative; that is determined by each document's own content and status" | implementation; distribution ≠ authority | [Convention] |
| React App `doc/ConventionRoutines/CCS.md`, `CCPP.md` | "Canonical source (validator-owned)", linked at the pinned commit | semantic (CCS, CCPP only) | [Convention] |
| React App `AGENTS.md` | installed location "does not decide the conceptual ownership of the conventions, which is unchanged by this location" | storage ≠ semantic | [Convention] |
| MotionLab `AGENTS.md` §2 | the Validator repository "owns the Calculogic conventions … and the Validator implementation"; MotionLab is "a consumer … not an authority" | semantic and implementation | [Convention] |
| MotionLab `docs/ARCHITECTURE.md` | "the authoritative implementation of the Calculogic naming and structure conventions" | implementation | [Convention] |
| `FileNamingMasterList-V1_1.md` header | "Owner: Calculogic Architecture / Repo Naming Contract" | semantic, named apart from the Validator | [Convention] |
| Validator docs index | the master list is a "canonical contract (cross-slice naming authority)" | product classification | [Convention] |
| #209 distinction 6 and its ownership table | "The Validator owns shared convention meaning"; the overarching model is "**Open**" | semantic (proposed) | [Unresolved]: "Proposed authority (current understanding)" |
| CCS, CCPP, CSCS, General-NL-Skeletons, NL-First-Workflow, DocumentContentClassification, TerminologyScoping, the addressing draft | no explicit statement of their own owner (searched for owner, owned by, ownership) | — | [Implementation] |

Reading:
- The Validator's own authority statements are scoped to its implementation and product documentation, and its `AGENTS.md` separates semantic authority (the canonical spec) from policy data (the registry). The broader claim that the Validator owns the conventions' meaning comes from consumers and from #209's proposed table [Implementation].
- MotionLab's two documents use different scopes: semantic ownership in `AGENTS.md`, implementation authority in `ARCHITECTURE.md`. They don't contradict each other, but they don't say the same thing [Implementation].
- **"Calculogic Architecture"** in the master list's header names an owner that is neither the Validator nor a consumer. It is evidence that a conceptual owner distinct from the Validator product has been named at least once. It doesn't establish what that owner covers, whether it was meant for the master list only, or that an overarching decision has been made [Implementation, Unresolved].
- Whether the general conventions' meaning belongs to the Validator, to a Calculogic Architecture boundary or elsewhere is not settled by any document that owns that decision. It stays #209's open question [Unresolved].

## 4. Convention meaning versus operational implementation

Three questions about one naming role, each with a different candidate owner:

| Question | Example | Where it is answered today | Candidate owner |
|---|---|---|---|
| What does the role mean? | the responsibility a `logic` file represents | master list "Role Semantics Definitions" (meaning, purpose, non-goals, category, status) | shared convention owner [Unresolved] |
| How is the role recognized and evaluated? | parsing `<semantic-name>.<role>.<ext>`, rule application, findings | `NamingValidatorSpec.md`, Naming runtime, Builtin registries | Validator (Naming) [Convention] |
| How does a repository apply it? | MotionLab's file inventory and rename policy | consumer documents | consumer [Convention] |

**The master list assigns each taxonomy fact one owner** ("Semantic authority and synchronization", at `f5f68c2`) [Convention]:

| Fact | Owner | Dependent copies |
|---|---|---|
| Role meaning | the role's entry in Role Semantics Definitions | the list's usage-guidance sections; the `definition` field of the Naming roles registry |
| Runtime eligibility | the resolved Naming registry set (`NamingValidatorSpec.md`) | none |
| Semantic maturity and lifecycle intent | the entry's Status line; for roles without an entry, their placement under Planned role lanes or Optional / Future Roles | none |
| Runtime category of a role | the resolved Naming category-role perspective registry | none |

Its "Validator taxonomy compatibility" section adds that the list "owns taxonomy semantics" and "does not own the runtime role inventory", and that "taxonomy validity is a governance judgment, separate from runtime eligibility" [Convention].

Observed against that table [Implementation]:
- Of the 63 roles in Naming's Builtin `roles.registry.json`, 62 have an entry in Role Semantics Definitions. The registry's `definition` fields summarize the entries in other words; for `logic` the list says "computational or behavioral implementation for a specific target", the registry "Role for computational or behavioral implementation: computation, transformation, behavior, state, decisions, and response". That is a dependent copy as the table describes.
- The remaining role, `adapter`, is listed under "Optional / Future Roles (Semantics Not Yet Documented)", while the registry gives it `status: "active"`. The two statuses describe different facts: lifecycle intent in the list, runtime eligibility in the registry. The list says a role listed there "that the Builtin registry already admits is a legacy exception to the eligibility gate", and records such exceptions as documentation debt. The difference is a documented exception, not an unexplained disagreement between equivalent fields.
- No test was found that compares registry definitions with the entries they copy. Whether one is wanted, and whether it should recognize the documented exception boundaries, is open (O11) [Unresolved].

Reading:
- The Validator's `AGENTS.md` (canonical spec as semantic authority, registry as policy data) and the master list's fact-level owner table already express the separation this audit examines, for one convention [Convention]. They are existing precedent for the broader ownership question, not a new model.
- Fields that look comparable can carry different meanings: `status` in the list and `status` in the registry answer different questions. Comparing them would need the authority table, not just the field names [Implementation].
- The same split can apply to structural addressing: a broader conceptual need for identifying and organizing nested occurrences, and Structural Addressing's deterministic profile contracts and mechanics, which the shared contract already assigns to Structural Addressing [Convention for the second; Draft-Assumption for the first].
- A future Builder that generates files named by the convention would consume the role meanings and grammar, not necessarily the Validator's parser or registries [Target]. That is a consumer of meaning without the Validator's runtime, and an argument for keeping meaning citable apart from evaluation [Draft-Assumption].
- Existing contract ownership stays as it is: the master list's authority, Naming's runtime and registries, and Structural Addressing's contracts [Convention].

## 5. Builtin and Custom registry policy as interoperability evidence

The suite-owned registry lifecycle (`registry-lifecycle-builtin-custom.spec.md`, Normative, implemented) states its ownership in its header: "suite-owned lifecycle mechanics; slice-owned registry meaning". A consumer can create a complete Custom set, compare it three ways with its Baseline and the current Builtin, decide each change (`keep-custom`, `take-builtin`, `merge-fields`), migrate shapes, export and import portable sets, preview a candidate, and choose the active set with `use custom` or `use builtin` (README, Issue #41) [Implementation].

| Knowledge or behavior | Authority boundary today | Classification |
|---|---|---|
| Canonical meaning of a convention (for example a role) | the canonical spec (§4); its semantic owner is the open question | [Convention, Unresolved] |
| Builtin registry values | the owning slice, as policy data implementing the spec | [Convention] |
| Registry schema, lifecycle and migration mechanics | the suite (mechanics) and the owning slice (shape, meaning, migration path) | [Convention] |
| Custom registry values | the consumer, in `.calculogic/registries/custom/` of its repository | [Implementation] |
| Whether a consumer adopts a Builtin change | the consumer, through explicit decisions | [Implementation] |
| Whether supplied policy is complete, compatible and valid | the Validator, which refuses an invalid active Custom set | [Implementation] |

Reading:
- A consumer's Custom policy changes how the Validator evaluates that consumer's files. It doesn't redefine the canonical convention: the Validator's `AGENTS.md` says consumer configuration must not "silently become policy", and the spec remains semantic authority [Convention].
- Canonical meaning doesn't make the Builtin set mandatory. Choosing Custom, and accepting or declining each upstream change, are consumer decisions the Validator already supports [Implementation].
- This is the third adoption layer of §2.3, already implemented for registry policy. It is existing evidence of ownership separation, not a proposal for another registry system [Implementation].

## 6. Copies, pointers and divergent documents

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
- `doc/README.md` links only the `ConventionRoutines/` versions. No reference matching the inspected search patterns (§15) was found in tracked Markdown, `.mjs`, `.ts` or `.json` files. Relative references in other forms, and discovery by browsing (including by AI assistants), remain possible. Their historical intent, status and authority are not stated [Unresolved]. They are React App–owned either way.

Reading:
- The identical copies are equal today; that is observed. No synchronization mechanism or rule naming an owner was identified. Whether they were kept equal intentionally in the past is not known. The skeleton's own "Changing This Doc" rule lists the companion documents to update in the same repository, not the copy in the other [Implementation].
- The React App reads its local skeleton and NL-first copies (`AGENTS.md` items 4–5); MotionLab reads the Validator's packaged ones. The same convention reaches the two consumers by different paths [Implementation].
- The divergent set is a case where a document's name implies a canonical convention but its text is different and unlabeled. Before labeling, relocating or retiring it, its status, authority and known consumers need to be established [Convention, Unresolved].

## 7. Distribution, versioning and pins

**What the package ships.** `npm pack --dry-run` at `f5f68c2` lists 259 files, of which 20 are Markdown: `README.md`, `doc/ValidatorSpecs/validator-config.spec.md` and 18 `doc/ConventionRoutines/` documents. The `files` list excludes `*.audit.md`, `*.inventory.md` and `*.note.md` [Implementation].

| Shipped `doc/ConventionRoutines/` documents | Count | Preliminary scope classification |
|---|---|---|
| CCS, CCPP, CSCS, General-NL-Skeletons, NL-First-Workflow, FileNamingMasterList, DocumentContentClassification, TerminologyScoping, DeterministicStructuralAddressingSpec-Draft | 9 | Calculogic-general conventions |
| NamingValidatorSpec, ValidatorBridgeContracts, ValidatorHelperAreas, ValidatorLoaderConverterRuntimeOwnership, ValidatorReportSchema, ValidatorRuleIds, ValidatorSliceAndReportFormula, ValidatorSuite-Contracts-And-Modes, ValidatorSuiteOwnedSharedHelpers | 9 | Validator product contracts |

The split is this investigation's preliminary, document-level classification, not one any document makes [Draft-Assumption]. Individual documents hold mixed scopes: CCS has general principles and React-specific definitions (§9); the master list is a general convention and the Naming slice's semantic authority; TerminologyScoping addresses "validator-facing and convention-heavy documentation". A document-level split shouldn't prevent finer-grained ownership later.

**What the Validator docs index covers.** The index classifies the product contracts and slice specs. Of the nine general conventions it lists two: the naming master list (as a Validator contract) and the addressing draft. CCS, CCPP, CSCS, the skeleton, the NL-first workflow, document classification and terminology scoping are not in it [Implementation].

**What is referenced but not shipped.** `test/package-documentation.test.mjs` classifies every reference from a shipped document to an unshipped file as illustrative, external, development-only or runtime-value, and fails on an unreviewed one [Implementation]. That establishes that each reference was reviewed. It doesn't establish that the shipped set is sufficient for correct interpretation. One classification bears on interpretation: the addressing draft names `doc/ValidatorSpecs/structural-addressing-shared-contract.spec.md` as its governing shared model, and that reference is classified **development-only**. Under contract §7.4 the draft is authoritative only within its closed scope and the contract governs cross-profile concepts [Convention]. A consumer reading the package receives the scoped document without the one that states its scope and limits. That need exists today, for a document already distributed, independently of a consumer implementing a new addressing capability [Unresolved].

**Pins.**

| Consumer | Pin | Behind Validator `main` | Core five documents | `FileNamingMasterList-V1_1.md` |
|---|---|---|---|---|
| React App | `65b0394` (2026-11-09) | 33 commits | identical to `main` | changed since the pin (+114/−34 lines) |
| MotionLab | `bee8c3a` (2026-12-08) | 12 commits | identical to `main` | identical to `main` |

Reading:
- A pin selects one Validator revision, and the React App's check (and MotionLab's manual check) confirm that the installation came from it. That establishes the selected artifact and its installation provenance, not every aspect of runtime reproducibility [Implementation].
- Divergence between consumers is the expected result of independent pins, not drift [Implementation].
- **Under the current pinned-package workflow**, a consumer that wants a newer convention text takes the newer Validator with it, and the reverse. That is a property of the workflow, not a requirement: a consumer could reference an independently pinned documentation revision, for example through a pinned link, without upgrading its runtime. Doing so would separate documentation version from runtime interpretation (§2.3), which the single package currently delivers from one revision; it does not by itself establish that they agree (§2.3) [Implementation, Draft-Assumption].
- The `@calculogic/report-capture` package, pinned by the React App, and the embedded `@calculogic/doc-engine` are further distributed Calculogic packages. They were inspected only where their documents point at conventions (§9).

## 8. Synchronization mechanisms

| Mechanism | Where | Checks | Doesn't check |
|---|---|---|---|
| `npm run check:validator-pin` (`cfg-validatorPinConsistency`, React App #713) | React App, offline, tested | the declared pin in `package.json` and the lockfile; every registered pinned link targets the declared commit and an existing file; the installed record matches the pin; no unregistered pinned link exists in any tracked file | the identical copies; the divergent set; document content |
| MotionLab `AGENTS.md` §3 manual check | MotionLab, by hand ("MotionLab has no script for this") | the same pin and installation records | document content |
| `test/package-documentation.test.mjs` | Validator, in its test suite | every reference from a shipped document to an unshipped file is reviewed and classified | interpretive sufficiency; consumers' copies or pointers |
| Registry lifecycle `status`, `diff`, decisions and activation checks | Validator, per consumer | Custom versus Baseline versus Builtin; completeness, compatibility and validity of the active set (§5) | convention documents |
| Pointer stubs and moved-NL pointers | React App | redirect a reader to the single text | — |
| The skeleton's "Changing This Doc" rule | Validator and the React App copy | a human rule to update companion documents in the same repository | the other repository's copy |

No CI workflow directory exists in any of the three repositories at these revisions; the checks run when invoked [Implementation].

Reading:
- The pin check is a deterministic, owned mechanism with a declared registry (`validator-pin-links.knowledge.mjs`) and explicit packaged and unpackaged classes. It is an existing pattern that could cover more of the consistency surface if owners decide to use it, for example for pointers that replace the identical copies [Implementation, Draft-Assumption].
- No synchronization mechanism was identified for the identical copies [Implementation].

## 9. Storage versus scope: host-specific content and host-relative paths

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

## 10. Knowledge with no explicit shared ownership declaration

In the inspected sources, no explicit shared ownership declaration was identified for these. That doesn't mean nobody holds them.

| Kind | Where it lives today | Evidence |
|---|---|---|
| The overarching conceptual model (configurations, relationships, representations as a whole) | #209 body; the five #209 audits; CCS §1; `ConfigurationArchitectureSummary.md` (React App, historical and intended) | #209 records it as **Open** [Unresolved] |
| The reference scenario | #209 body; worked in the stage 3–5 audits; the script itself in MotionLab | #209: "One owner, still to be decided". Its parts have different candidate owners (§11.3) [Unresolved] |
| Shared development governance | each repository's `AGENTS.md`; MotionLab Part A says its sections "could later move into a shared convention without rewording" | similar in substance (roles, docs-first, `Refs #`, no push to `main`, independent review); no shared home [Implementation, Unresolved] |
| Calculogic's interpretation of API, language and tool semantics | stated per finding in audits (`cpSync`, npm lifecycle, Vite `public/`) | The APIs and tools are governed upstream by their own projects. What Calculogic holds is its interpretation of them, its evidence (for example the Node 22.23.5 `cpSync` check) and its reusable reasoning. No document owns that interpretation. No implemented consumer requirement for it was established by this investigation (stage 4 §6.3, stage 5 §7) [Unresolved] |
| Catalog vocabulary | — | CCPP: "Its authority remains unresolved" [Convention] |
| The NL-skeleton companion policy for split documents | skeleton (both repositories) and React App `NL-SplitMigrationAndNumberingPolicy.md` | two related texts, one shared and one React App–owned [Implementation] |

Code-to-JSON and Builder interoperability (#209 area 8) remains a target capability [Target]. Stage 4 §8 found that consumers need different projections of the same knowledge, and that projections can be composed from authoritative sources at their ownership boundaries without a central store. What a code-to-JSON form or a Builder would need from documentation ownership follows from that: each piece of knowledge it projects needs one owned, citable source, which it can consume without the Validator's runtime (§4) [Implementation, Target].

## 11. Ownership as independent decisions

Each row is a Draft-Assumption for the owner. None establishes authority.

### 11.1 Decision dimensions and candidate choices

| Dimension | Candidate choices | Evidence | Depends on |
|---|---|---|---|
| **Semantic owner** of the general conventions and the overarching model | a Calculogic Architecture boundary; the Validator; split by document or section | "Calculogic Architecture" in the master list header (§3); the Validator's own statements scope it to implementation (§3); the Builder may consume meaning without the runtime (§4) | — |
| **Organization** | none (status quo); separate classification of general conventions and product contracts; section-level classification within mixed documents | the 9/9 preliminary split (§7); mixed documents such as CCS and the master list (§4, §9); the docs index covers 2 of 9 | semantic owner |
| **Physical home** | Validator repository (status quo); another repository | the package and both pins already deliver from here (§7) | semantic owner; independent of it in principle |
| **Distribution** | existing `@calculogic/validator` package; plus pinned links for documents not shipped; a separate documentation package | the package test, the pin check's packaged and unpackaged classes (§7, §8) | physical home |
| **Versioning** | existing pinned commits (one revision for text and runtime); independent pins for documentation | the three compatibility kinds (§2.3); independent pins are possible without a separate repository (§7) | distribution |
| **Extraction** | none now; a separate documentation package or repository when justified | the doc-engine extraction plan is a precedent; no implemented consumer need for it was identified | all of the above |

These dimensions can be decided separately. An illustrative combination [Draft-Assumption]:

| Dimension | Illustrative choice |
|---|---|
| Semantic owner | Calculogic Architecture, as an explicitly identified conceptual boundary |
| Physical home | the Validator repository |
| Organization | general conventions classified separately from Validator product contracts |
| Distribution | the existing `@calculogic/validator` package |
| Versioning | the existing pinned Git commits |
| Extraction | a separate documentation package later, if justified |

That combination needs no new repository, package, runtime or infrastructure, and leaves extraction open. Extracting a capability (for example the Validator runtime) and extracting the knowledge that governs it are separate decisions [Draft-Assumption].

### 11.2 Convention meaning and operational contracts

| Knowledge | Candidate owner | Existing authority kept |
|---|---|---|
| What a naming role means; filename grammar as a convention | the semantic owner chosen in 11.1 | the master list stays the canonical text |
| How Naming parses and evaluates filenames; Builtin registries | Validator (Naming) | `NamingValidatorSpec.md`, Naming registries |
| A broader conceptual need to locate nested occurrences | the semantic owner chosen in 11.1 | — |
| Addressing profile contracts, grammar, mechanics | Structural Addressing | the shared contract |
| Custom policy, adoption | each consumer | the registry lifecycle (§5) |

No transfer of existing contract authority is implied [Draft-Assumption].

### 11.3 The reference scenario

| Artifact or knowledge | Candidate owner |
|---|---|
| The MediaPipe synchronization script and why MotionLab needs it | MotionLab |
| A general configuration-model illustration using the script | the semantic owner chosen in 11.1 |
| Its addressing interpretation | Structural Addressing |
| Validation examples based on it | Validator |
| A future configurable Builder representation | the Builder's owning capability |

One authoritative explanation of the shared scenario can reference a pinned revision of the script without owning or restating it, while each capability keeps its own interpretation [Draft-Assumption].

### 11.4 Other kinds

| Kind | Candidate choices | Evidence |
|---|---|---|
| Identical copies (skeleton, NL-first, CSCS) | pointer with a pinned link, registered in the React App's pin check; or a copy with a byte-equality check | The pointer pattern is established for CCS and CCPP and already checked (§8) |
| React App divergent set | establish status, authority and known consumers first; then label, relocate or retire | React App–owned; independent of 11.1 (§6) |
| Shared development governance | stay per repository; or a shared governance document each `AGENTS.md` cites | MotionLab Part A is written to move without rewording |
| Addressing-contract distribution | ship the contract; provide a pinned authoritative reference; or keep the current arrangement and state its limits in the shipped draft | interpretive sufficiency today (§7), independent of D1/D2 |
| Calculogic's interpretation of upstream semantics | stay as audit evidence; or an owned knowledge source per domain when a check needs it | no implemented consumer requirement established (§10) |

## 12. Unresolved decisions and their dependencies

| Id | Decision | Owner | Depends on |
|---|---|---|---|
| O1 | Semantic owner of the general conventions, including whether a Calculogic Architecture boundary is identified and what it covers | project owner | — |
| O2 | Home of the overarching conceptual model | project owner | O1 |
| O3 | Organization: document- or section-level classification of general conventions and product contracts | O1's owner, with the Validator for its contracts | O1 |
| O4 | Which CCS content is general and which is UI- or React-specific (stage 5 §9) | CCS's owner | O1 |
| O5 | Addressing-contract distribution for interpretive sufficiency | Validator, with Structural Addressing | — |
| O6 | Status, authority and known consumers of the React App divergent set | React App | — |
| O7 | Pointer or checked copy for the skeleton, NL-first workflow and CSCS | O1's owner, with the React App for its side | O1 |
| O8 | Owner of the shared explanation of the reference scenario | project owner | O2 |
| O9 | Distribution and versioning: whether documentation and runtime keep one pinned revision or gain independent pins | Validator, with consumers | O1; independent of physical extraction |
| O10 | Whether shared development governance becomes a Calculogic convention, and where | project owner | O1 |
| O11 | Whether `adapter` needs semantic finalization, whether its legacy exception remains appropriate, and whether a check of dependent copies is wanted that recognizes the list's documented authority and exception boundaries | master list's owner, with Naming | the list's existing owner table; O1 only if the list's semantic owner changes |

O1 is the root. O5 and O6 are independent and can be decided at any time.

## 13. Proportionate follow-up slices

Each needs its own owner decision and task. None is authorized by this audit [Draft-Assumption].

1. **Owner decision record for O1 and O2.** A short decision, not a document migration. It unblocks slices 3–6.
2. **React App: divergent documents (O6).** First establish their status, authority and known consumers; then decide whether to label, relocate or retire them. React App–owned.
3. **Validator: classify the general conventions (O3, after O1).** Owner statements and a section in the Validator docs index. Docs-only; no package change.
4. **React App: replace the identical copies (O7, after O1).** Pointer stubs and registry entries in the existing pin check.
5. **Proportionate shared foundations (after O2).** The overarching model and the reference-scenario explanation (O8), citing pinned revisions rather than restating them.
6. **Addressing-contract distribution review (O5).** Ship, link at a pin, or state the limitation. Independent of D1/D2.
7. **Naming: `adapter` and dependent copies (O11).** Semantic finalization of `adapter`, whether its documented legacy exception remains appropriate, and whether a dependent-copy check should exist. No remediation is presumed.
8. **Doc-engine references (§9)** as part of the doc-engine extraction, when it is scheduled.

Not warranted now: a shared conventions repository or package, a convention registry, a synchronization service, document migration, or any change to convention content.

## 14. Not covered

- **Document history.** The React App checkout is shallow; when and why the divergent set was created was not examined.
- **`@calculogic/report-capture`** and the doc-engine beyond their references to conventions.
- **Content equivalence.** Copies were compared by blob hash only; the divergent set was read, not compared clause by clause. Role definitions were compared for presence and status, and in one example for wording.
- **Every document's owner.** Owner statements were searched in the general conventions and the repositories' `AGENTS.md`, `README.md` and `ARCHITECTURE.md`, not in every document.
- **Consumers' Custom registry sets.** Whether any consumer has one was not checked; §5 describes the mechanism.
- **Code-to-JSON requirements** beyond stage 4 §8.
- **Whether any choice in §11 is preferable** beyond the evidence listed; that is the owner's decision.

## 15. Verification

Commands run at the revisions in §1. Scratch checkouts and scripts live outside the repositories.

**§6: copies.** Blob hashes in each checkout and at each pin:

```bash
git hash-object doc/ConventionRoutines/<doc>.md
git rev-parse <pin>:doc/ConventionRoutines/<doc>.md
```

References to the React App top-level set (none found; bounded to these patterns and file types):

```bash
grep -rn --include=*.md --include=*.mjs --include=*.ts --include=*.json -E "doc/(CCPP|CSCS|General-NL-Skeletons|NL-First-Workflow)\.md" . --exclude-dir=node_modules
```

**§3: owner statements.**

```bash
grep -ciE '\bowner\b|owned by|validator-owned|ownership' doc/ConventionRoutines/<doc>.md
```

Matches were read; none states the document's own owner.

**§4: role meanings.** A Python script read `naming/src/registries/_builtin/roles.registry.json` and checked, for each role, whether `` `<role>` `` occurs in the master list between "### Role Semantics Definitions" and "### Role Decision Rubric": 62 of 63. The remaining role, `adapter`, was then found by `grep -n adapter` at the "optional future" heading. The owner table, the eligibility-gate rule, the Optional / Future Roles note and the taxonomy compatibility section were read at `f5f68c2`. Tests were searched for references to the master list:

```bash
grep -rln "Role Semantics Definitions\|FileNamingMasterList" test naming/test
```

None compares registry definitions or statuses with it.

**§7: package contents and pins.**

```bash
npm pack --dry-run --json
git rev-list --count <pin>..origin/main
git diff --stat <pin> origin/main -- doc/ConventionRoutines doc/ValidatorSpecs/validator-config.spec.md README.md
```

**§5, §8: mechanisms.** Read: Validator `README.md` (registry commands), `doc/ValidatorSpecs/suite-owned/registry-lifecycle-builtin-custom.spec.md`, `test/package-documentation.test.mjs`; React App `scripts/validator-pin/`, `doc/nl-config/cfg-validatorPinConsistency.md`; `.github/` absent in all three repositories.

**Repository checks.** The results of `npm test`, `npm run validate:tree` and `npm run validate:naming` are recorded in the PR.
