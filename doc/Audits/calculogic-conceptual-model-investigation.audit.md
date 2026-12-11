# Calculogic Conceptual Model Investigation: living documents, foundations and cooperating responsibilities

## Summary

This audit is the investigation that comes before the O2 conceptual model. O2 (calculogic-validator#217, owner decision O1/O2) places the overarching Calculogic conceptual model under Calculogic Architecture, maintained as documentation in this repository. The O3/O4 decision asks for that model as "the next separately scoped proposal", synthesizing "the cooperating conventions and capabilities, grounded in the original architectural vision, relevant living documents and completed investigations".

This audit reads the seven owner living documents at a pinned revision, together with this repository's conventions, capability contracts, adopted decisions (O1–O4) and the #209 and #221 investigations. It records:
- the motivations and foundations the documents share;
- the patterns that recur at different scales;
- how responsibilities divide and cooperate across documents and repositories;
- why development is sequenced the way it is;
- where the documents disagree with each other or with this repository;
- what the O2 conceptual model has to cover.

**Status:**
- **Audit snapshot.** It changes no convention, contract, registry, runtime behavior, report shape, living document or consumer repository.
- **Findings** are Informative. **Questions** (§13) and the **coverage requirements** (§14) are Draft-Assumptions (`DocumentContentClassificationConvention-V1.md`).
- **This is not the conceptual model.** The maintained O2 model is a later artifact, reviewed separately. Nothing here adopts a term, structure, mechanism or ownership assignment.
- **Living-document content is cited, not adopted.** Each statement keeps the maturity its own document gives it ("established intent", "Deferred", "hypothesis", "MVP", and so on). Repetition across documents is not treated as authority (§2.3).
- **Discrepancies are recorded, not reconciled (§12).**
- **Deferred decisions stay open.** D1–D6, O5–O11, question 7 of #220 §6 and the questions routed from #221 stay open.

**Main results:**
- **The documents share one founding idea, stated at different scales (§4).** The Vision Summary states it most directly: "A composable ecosystem in which systems can be created, structured, executed, inspected, searched, related, validated, and explained through compatible models of identity, order, relationships, and meaning." The six agnostic concerns are framed as perspectives on a system, from Systems Theory, not as file types or tabs.
- **One structural pattern recurs at four or more scales (§5.1).** A shared foundation owns the reusable options. A profile, adapter or target selects what applies to one language, medium or representation. Consumers use only the resolved result. The pattern appears in the Linguistic Foundation, Structural Addressing, the plugin and adapter model, and the Doc Engine's governed concept system. None of the documents names the pattern or treats these as instances of one thing.
- **Three other principles recur across documents (§5.2–§5.4):**
  - identity is separate from position;
  - derived views are projections, never authorities;
  - membership, nesting and correspondence are different relationships.
- **Responsibilities are distinct but no responsibility belongs to one capability (§6).** Validation appears in the Engine's export gate, in the Validator, and in the Builder's authoring constraints. Ordering appears in the Builder's authored Build order, in Structural Addressing's per-profile ordering authority and in CCS. Knowledge appears as a concern, as the Linguistic Foundation, as the Doc Engine's concept system and as the Database's cross-domain links.
- **The sequencing rationale is explicit and conditional (§9).** The codebase comes first because it is the harder environment. Transfer to the platform is "a hypothesis, not a guarantee". The Vision Summary's transfer principle ("Reusable evidence contracts may be more valuable than reusing every discovery algorithm") describes the boundary along which transfer should happen.
- **Eight cross-document discrepancies are recorded (§12).** Two are structural: the Universal Foundation §0 differs across four documents, although its own §11 clause requires multi-repo alignment, and the Engine and Plugins documents carry a copied "Repository: Interface" scope declaration. One is architectural: the documents describe the engine both as running exported JavaScript and as interpreting IR.
- **The Validator living document's Linguistic Foundation section is broader than the repository's Linguistic Foundation contract (§12, D6).** The living document describes option spaces and cautious agnostic coordination concepts; the contract covers lexical identity only.

## 1. Context and authority

| Source | Role in this audit | Authority |
|---|---|---|
| O1/O2 (#217 comment 7608517570) | Calculogic Architecture owns the shared conceptual model; O2 keeps it in this repository initially | Adopted owner decision |
| O3/O4 (#217 comment 7617416744) | Classification dimensions; Calculogic Architecture owns the relationships between conventions and capabilities without owning their contracts (#220 §3.5); asks for the O2 model next | Adopted owner decision |
| #209 investigation (stages 1–6 and synthesis) | Semantic organization findings, evidence model, representation granularity | Informative audit |
| #221 (`coordinated-organization-clarification.audit.md`) | Two ordering layers, the four scopes, content dimensions, plugin contribution kinds, organizing structure per responsibility (candidate) | Informative audit |
| #220 (`calculogic-architecture-convention-boundaries-proposal.audit.md`) | Section map and relationship table adopted by O3/O4 | Adopted through O3/O4 |
| Conventions (`doc/ConventionRoutines/`) and capability contracts (`doc/ValidatorSpecs/`) | What this repository has established | As each document classifies itself |
| Seven living documents at `2eeae0a` (§2) | Original and evolving intent, exploratory designs | Owner intent at each document's own maturity; not adopted |

A living-document statement is evidence of intent. It becomes a convention, contract or decision only through the owner's separate adoption.

## 2. Sources and method

### 2.1 Pinned revision

All living-document citations refer to `HCAToolkit/Calculogic-Living-Document` at commit `2eeae0a` ("Add files via upload"), the state after the superseded files were removed (living-document PR #2, merged at `24f98be`) and the two Validator documents were added. Line numbers are those of the exported Markdown at that commit.

### 2.2 Inventory

| Short name | File | Lines | Sections read | Self-described maturity |
|---|---|---:|---|---|
| **Vision** | `Calculogic Validator — Vision, Architecture, and Development Strategy Summary.md` | 491 | All (§1–§13, final takeaway) | Consolidated summary; repeatedly marks items as hypotheses or possible directions |
| **Validator LD** | `Calculogic Validator Living document (2).md` | 7,972 | Opening model (1–160), agnostic-core meanings, §4.5 Structural Addressing (≈2795–4546) including the Platform Export Compatibility Guardrail (4007) and Cross-Profile Planning Clarification (4458–4546), §4.6 Linguistic Foundation (4547–4760), Future Ideas | Mostly a registry and planning blueprint; line 6224: "Everything after this is currently unimportant until said otherwise" |
| **Interface** | `Interface (Builder) Living Doc - Calculogic  (1).md` | 6,921 | Universal Foundation §0 (incl. §0.6), Codebase-Mapped Configuration Hierarchy (388–421), "What is Calculogic" (553–600), heading map, ID & Ordering Rules (951), Lineage & Meta-to-Comment (946) | Mixed: "finalized architecture", "established intent", "Deferred", MVP catalogs; consolidates former separate documents |
| **Engine** | `Engine & API Living Doc - Calculogic  (1).md` | 1,307 | §0, §1 scope (83), §11 Foundational Consistency (442), boundaries, engine overview phases (≈495–760), core pipeline (1190) | Planning; phased |
| **Plugins** | `Plugins & Adapters Living Doc - Calculogic  (1).md` | 1,018 | §0, §1 scope (83), vocabulary, plugin outline (486–500), Repository Responsibilities (532), Python manifest (≈740–790), nesting and portability (≈800–860), single-concept summary (981) | Planning; illustrative manifests |
| **Doc Engine** | `Calculogic Living Doc_ Documentation Engine + Governed Search Ecosystem (Non-AI) (1).md` | 583 | Purpose and constraints (1–60), data model (60–100), concept system (110–160), principles | Design document |
| **Database** | `Calculogic Database Living Document (1).md` | 707 | Purpose, data concepts, cross-domain links (158–168), search index (180–186), governance, modularity, closing (578–590) | v0.1 design |

**Coverage limits.** The Interface and Validator LD documents were read by section, not line by line. The Interface document's Programming Primitives, MVP Atomic Catalog, JSON Rules, Linking, Tab Guidance and MVP Enneagram parts were consulted through their headings and the passages other sections cite. Validator LD content after line 6224 was not used, per the owner's note there. A later reading of those parts may add evidence; it is unlikely to remove any finding below, because each finding cites the passages it rests on.

### 2.3 Method

- **Synthesis, not summary.** The documents were read for the concepts they share and the relationships between them. Sections §4–§11 are organized by concept, not by document.
- **No exclusive ownership assumed.** A concept described in one capability's document was checked for appearances elsewhere before being associated with that capability.
- **Six source layers kept apart** (§3): original and evolving intent; exploratory concepts and proposed designs; established conventions and contracts; implemented functionality; adopted owner decisions; unresolved questions.
- **No authority from repetition.** Several documents share copied preambles (§12, D1–D2). Text that appears in four documents counts as one statement.
- **Discrepancies recorded as found (§12).**

## 3. Source layers

| Layer | Where it lives | Example | How this audit uses it |
|---|---|---|---|
| Original and evolving intent | Vision; Interface "What is Calculogic"; the Universal Foundation §0; Database closing principles | "deterministic encapsulation system"; Systems Theory framing | Grounds the motivation (§4). Not binding |
| Exploratory concepts and proposed designs | Validator LD §4.5–§4.6; Engine phases; Plugins manifests; Doc Engine and Database data models | `newAgnostics` manifest field; `cross_domain_links.confidence` | Evidence for patterns and open questions. Not binding |
| Established conventions and contracts | CCS, CSCS, CCPP, NL skeletons, Structural Addressing shared contract, Linguistic Foundation shared contract, bridge contracts | CCS hierarchical types; LF lexical identity | The repository's current authority, as each document classifies itself |
| Implemented functionality | Validator runtime: Naming, Tree, `tree-codebase` addressing producer, LF `english` profile | Tree S3.10 lexical evidence | Measured behavior. Narrower than the vision by design |
| Adopted owner decisions | O1–O4 on #217 | Calculogic Architecture owns the conceptual relationships | Binding scope for this audit |
| Unresolved questions | D1–D6, O5–O11, #220 §6 Q7, #221 §16, living-document "Deferred" items | "whether per-concern sequences are stored or derived" | Routed in §13, not resolved |

## 4. Original motivations and shared foundations

### 4.1 The founding statement

The Vision §13 states the central insight: "A composable ecosystem in which systems can be created, structured, executed, inspected, searched, related, validated, and explained through compatible models of identity, order, relationships, and meaning" (Vision line 468).

The verbs map onto the capabilities the other documents describe:

| Verb | Primary document | Also present in |
|---|---|---|
| created, structured | Interface (Builder authoring) | Plugins (atom catalogs), Validator LD (registries) |
| executed | Engine (runtime) | Interface "What is Calculogic" (line 582), Plugins (runtime adapters) |
| inspected, validated | Validator LD, Vision | Engine (validation gate, scope safety), Interface (authoring constraints) |
| searched | Doc Engine, Database | Vision §7 (search principle) |
| related | Database (`cross_domain_links`), Doc Engine (concept relations) | Validator LD (bridges), #209 relationships audit |
| explained | Interface (teaching system), Vision §9 | Doc Engine (process discovery) |

The four nouns (identity, order, relationships, meaning) correspond to the four areas this repository has investigated: occurrence identity, ordering and addressing, relationships and evidence, and semantic organization (#209).

### 4.2 Systems Theory and concerns as perspectives

- Vision §5 ("The six agnostic concerns", lines 184–186) and §9 (line 306) trace the concerns to Systems Theory: Build, BuildStyle, Logic, Knowledge, Results and ResultsStyle are perspectives on any system, not file categories. [Owner intent]
- The Validator LD gives each core concern a system meaning: build → structure, logic → behavior, knowledge → reference, results → output, with the two style concerns as a presentation overlay. [Owner intent, Validator LD opening model]
- The Interface's Architectural Clarification §1 says the same from the authoring side: "The interface exposes an appropriate perspective of the system. It does not define every underlying structural or semantic capability." Four tabs present six concerns; "These are two levels, not a contradiction" (Interface lines 392–395). [Established intent]
- The repository's `agnostic-core-meanings-and-style-inheritance.audit.md` already records the core meanings. The living documents add that the concerns are meant to apply beyond UI, to any system a plugin can describe.

### 4.3 Determinism and symbolic reasoning

- The Interface calls Calculogic "a deterministic encapsulation system" and a teaching system (line 553). [Owner intent]
- The Doc Engine's core constraint: "No LLMs, no embeddings/vector search, no machine learning required. Classical IR + rules only" (Doc Engine line 5). [Design constraint for that capability]
- Vision §9: "These capabilities could appear AI-like without requiring machine learning or generative AI" (line 324). [Owner intent, hedged]
- The Engine: "IR is the single source of truth, and exports are pure functions of IR" (Engine line 697). [Planning]

Determinism is a shared foundation, stated as a constraint in the Doc Engine and as a design property elsewhere. The Database's search index allows a vector column (D5), so the constraint is not yet stated at the ecosystem level.

### 4.4 Evidence-driven development

- Vision §11 ("Vision-guided, evidence-driven progression") and §10 keep vision and evidence apart: the vision directs, evidence decides what is built.
- Vision §9 states an evidence-dependency invariant: within one evaluation, evidence and conclusions flow through declared, one-way dependencies, with "safeguards against circular justification" (lines 330–332).
- This repository's conventions already work this way (Current/Contract/Proposed/Deferred labels; measured versus illustrative examples). The living documents state the same discipline as a philosophy to preserve.

## 5. Principles that recur at different scales

### 5.1 Foundation → profile → consumer

| Scale | Shared foundation owns | Selection layer | Consumers use | Source |
|---|---|---|---|---|
| Language | Reusable option spaces and promoted option identities | Language profiles ("English is a profile") | Slices use profile-resolved options | Validator LD §4.6, line 4588 ("Linguistic Foundation owns reusable option spaces and promoted option identities. Profiles choose which options are supported..."), line 4743 |
| Structure | One addressing grammar | Profiles: `tree-codebase`, NL document, `code-file`, NL-to-Code comparison | Validator slices, Builder exports (future) | Validator LD §4.5 (Code-File Profile at 3938; Cross-Profile Clarification §1 "Foundations and interpreting slices", 4467); Structural Addressing shared contract |
| Language constructs | Agnostic atom catalog and agnostic types | Plugins with `adapters` (implement existing agnostic types), `newAgnostics`, `nonAgnostics`; target-specific variants | Interface (capabilities.ui), Engine (ir, adapters) | Plugins lines 743, 770, 836, 490 |
| Meaning and vocabulary | Governed concept system (`conceptId`, aliases, related concepts) | Domains and governance | Deterministic search and ranking | Doc Engine lines 118–152 |
| Concerns | Six agnostic concerns | Per-language or per-medium bindings (React/TypeScript in CCS) | Configurations | Universal Foundation §0; CCS; O4's three tiers |

Observations:
- **The pattern is the same; the vocabulary is not.** "Profile", "adapter", "target variant", "domain" and "binding" name the selection layer in different documents.
- **O4 already applies the pattern to conventions.** Its three CCS tiers (general principles, UI configurations, React and TypeScript binding) separate a shared foundation from a medium and a technology binding.
- **The repository's contracts implement the pattern twice** (Structural Addressing profiles; Linguistic Foundation profiles). The plugin, concept-system and concern-binding instances exist only as designs.
- **Whether these are one mechanism is open.** This audit records the parallel. It does not propose a shared implementation (§13, Q1).

### 5.2 Identity is separate from position

- Interface Architectural Clarification §3: "Entities have persistent, namespaced IDs that survive moves. A structural position, such as a Validator-style address, is a separate, derived coordinate that changes when the entity moves" (line 416). [Established intent]
- Engine: namespaced IDs (`atom::`, `ctr::`, `kb::`, `logic::`) and `originId` cloning. [Planning]
- Doc Engine: stable `docId` plus `anchorId` (line 64). [Design]
- Validator LD Cross-Profile Clarification §4, "Kinds of identity" (line 4510). [Planning]
- Vision §3: "Structural identity and semantic correspondence should remain separate" (line 119).
- Repository: the Structural Addressing shared contract (`structural-addressing-shared-contract.spec.md`) keeps an occurrence's address apart from what it means or corresponds to.

Every document that discusses identity separates it from position. The documents disagree on identifier vocabulary (D4, D7) but not on the principle.

### 5.3 Derived views are projections, not authorities

- Vision §7: "Structural Addressing makes occurrences precisely locatable. Indexing and retrieval make them searchable. Linguistic and semantic capabilities help determine relevance" (line 262); the search index is a projection, not an authority (line 268).
- Interface §3: "Each concern view projects that one structure rather than owning an independent order" (line 414).
- Engine: exports are pure functions of IR (line 697).
- Validator LD: canonical truth versus derived views; policy truth versus observed evidence (opening model).

The principle holds at four scales: search over occurrences, concern views over a configuration, exported code over IR, and reports over registries.

### 5.4 Membership, nesting and correspondence are different relationships

- Vision §5, "Three relationships that must remain distinct" (line 177): configuration identity across concerns, nesting within one concern's representation, and correspondence between representations.
- Interface §3: "Configuration membership is an explicit relationship. Matching positions across files do not by themselves establish that elements belong to the same Configuration."
- #221 §3 reaches the same result from the repository's side: a configuration id carries membership and does not establish atomic correspondence, shared order or nesting.

The owner's intent (Vision), the Builder design (Interface) and the repository investigation (#221) agree here. This is the strongest point of agreement across source layers found in this audit.

### 5.5 Concern axis independent of representation axis

- Vision §5 keeps the concern axis independent of the representation axis (code, NL, JSON, documentation).
- CCS makes concern and hierarchical type independent axes ("you can have a Logic Container, a Build Primitive, a ResultsStyle Primitive", CCS line 26).
- Plugins nesting rules: the Container/Subcontainer distinction "applies across ALL concerns" and "is about encapsulation capability, not concern type" (Plugins ≈ line 536).

At least three axes are kept independent across the documents: concern, hierarchical level and representation. Language or medium is a fourth, carried by profiles (§5.1).

## 6. Responsibilities: distinct, cooperating, not exclusive

The approved plan names seven responsibilities. The table records where each appears. "Primary" is the document that describes the responsibility most fully; it is not an ownership claim.

| Responsibility | Primary | Also performed or constrained by | Repository status |
|---|---|---|---|
| **Authoring** | Interface: "the Builder is the IR editor" (Engine line 503) | Plugins (`capabilities.ui`, atom catalogs); NL-First Workflow and NL skeletons on the codebase side | Conventions for codebase authoring (NL-First, CCPP, CCS). No Builder |
| **Interpretation** | Validator LD (slices interpret evidence), LF (profile resolution) | Engine scope resolution (inner → outer → global Knowledge, line 655); Doc Engine (deterministic query interpretation) | Naming, Tree and LF implemented |
| **Validation** | Validator LD and Vision | Engine: "IR validator + runtime + compiler" (line 503), validation gate before export, scope safety; Interface boundary checks (Engine §0 lines 419–430) | Validator implemented for codebases. No platform validation |
| **Execution** | Engine (runtime) | Plugins (runtime adapters, line ≈532); Interface "What is Calculogic" (D3) | None in this repository |
| **Persistence** | Database (domains, artifacts, knowledge, social data) | Engine (IR storage); Doc Engine (documents, anchors) | None |
| **Representation** | Engine and Plugins (export/codegen adapters) | Structural Addressing profiles (representations as addressable forms); NL skeletons; metadata emitted as comments (Engine) | Addressing contract for `tree-codebase`; others Proposed |
| **Retrieval** | Doc Engine, Database search | Vision §7 (Structural Addressing + indexing + linguistic relevance) | None |

Findings:
- **Validation is not owned by the Validator alone.** The Engine plans a validation gate on IR; the Validator validates codebases. Vision connects them through the dogfooding loop and the Platform Export Compatibility Guardrail: the Validator "must not need platform IR"; import is deferred (Validator LD line 4007). Two validators of different inputs, one evidence discipline. See D8.
- **Interpretation is distributed.** The Engine's scope resolution and #221's four scopes (counting, reference resolution, semantic encapsulation, correspondence) both describe scope, from execution and analysis respectively. The Engine's inner → outer → global Knowledge chain is a reference-resolution scope in #221's terms.
- **Knowledge has four homes.** It is a concern (Universal Foundation), a linguistic capability (LF), a governed concept system (Doc Engine) and community-contributed domain content (Database). No document states how these relate. §13, Q3.
- **Ordering has three sources.** The Builder's authored Build order (Interface line 414), Structural Addressing's per-profile ordering authority (Validator LD 4492–4500, which names "Builder (future): the canonical authored sequence"), and CCS's NL-skeleton ordering. #221 §4 recorded two ordering layers; the living documents confirm the authored layer belongs to the Builder in the platform and to the NL skeleton in the codebase.
- **The documents' own boundaries.** The Engine document states the division (line 469 onward): Interface = how authors build and what the editor guarantees; Engine/API = how the AST runs, stores and reports; Plugins = how third parties extend. That division covers three of the seven responsibilities. The Validator, Doc Engine and Database documents are outside it.

## 7. Semantic and linguistic knowledge, structure, addressing, definitions and relationships

The approved plan asks how these interact. The documents describe a layered cooperation, not a pipeline owned by one capability.

| Layer | What it provides | Documents | Depends on |
|---|---|---|---|
| Structural organization | Encapsulation hierarchy (Collection → Project → Configuration → Container → Subcontainer → Atomic Component) | Interface 398–406; Plugins nesting rules; CCS | Concerns (§4.2) |
| Addressing | Locatable occurrences within the hierarchy, per profile | Validator LD §4.5; Vision §3 (staged depth: current, between, next, future) | Structural organization |
| Identity | Persistent IDs independent of position | Interface §3; Engine; Doc Engine | Nothing positional (§5.2) |
| Configurable definitions | Atom catalogs, agnostic types, plugin manifests, registries | Plugins; Interface MVP Atomic Catalog; Validator LD registries | Concerns, hierarchy |
| Linguistic knowledge | Lexical identity, option spaces, profiles | Validator LD §4.6; LF contract | Addressing (occurrences to interpret) |
| Semantic knowledge | Concepts, aliases, related concepts, domains | Doc Engine; Database | Linguistic knowledge (surface forms to concepts) |
| Relationships | Membership, nesting, correspondence, cross-domain links, bridges | Vision §5; Database 158–168; #209 | Identity, addressing |

Observations:
- **Vision §3's staged addressing depth matches the Interface hierarchy.** "Between" (domain namespaces between file level and in-file) and "Future" (nested encapsulations, Builder atoms) correspond to Project/Configuration and Container/Subcontainer/Atomic Component. Neither document draws the correspondence.
- **The Interface maps the hierarchy to the codebase** (Configuration = related Containers across files and concerns; Container = top-level encapsulation within a file). #221's finding that a configuration spans files and concerns agrees.
- **The Vision's codebase ↔ platform mapping:** Projects correspond to files plus their relationships; programming primitives correspond to plugin-provided atoms. The Plugins document's Python manifest shows the second half concretely.
- **Relationships carry confidence in one design and evidence in another.** The Database's `cross_domain_links` carry a numeric `confidence (0–1)` (line 167). The repository's relationship and evidence model (#209) carries source-attributed evidence and resolution status, not a numeric score. D5.

## 8. Modularity and independent repositories

- **Repository scope declarations.** The Interface, Engine and Plugins documents each begin with "§1 Repo Scope Declaration". The Engine and Plugins copies say "Repository: Interface" (line 83 in both). D1.
- **§11 Foundational Consistency Clause** (Engine line 442): changes to the Universal Foundation §0 require alignment across repositories. The four current §0 texts are not aligned (D2).
- **Plugins in separate repositories.** "Repo Guidance: separate repos for plugins; core vs. community; version locks" (Plugins line 496). Distribution through a registry with semver and deprecation (line 498).
- **Database modularity.** Feature flags and optional modules; governance through panels; "Good faith is the first step" (Database lines 578–590).
- **Validator extraction path.** "Suite-level concepts should remain separable... so the validator can later support additional slices, plugins, hosts, doc-engine checks, and headless-engine validation" (Validator LD lines 25, 534).
- **Repository practice.** The Validator, MotionLab and React App are separate repositories today. O2 keeps the conceptual model here "initially", leaving room for extraction.

Modularity is a shared foundation in intent. The documents agree that capabilities live in separate repositories with declared scope. They do not say which repository owns cross-repository concepts; O1/O2 answers that for the conceptual model only.

## 9. Development sequencing

| Statement | Source | Maturity |
|---|---|---|
| The Validator is the early proving ground | Vision §1 | Owner intent |
| The codebase comes first because it is the more difficult environment; a builder "may eventually have an easier starting point because it can store many of those relationships explicitly" | Vision §10, lines 334–344 | Owner reasoning |
| Transfer is "a hypothesis, not a guarantee that all codebase reasoning will transfer unchanged" | Vision line 346 | Explicit hypothesis |
| Transfer principle: "Reusable evidence contracts may be more valuable than reusing every discovery algorithm" | Vision line 348 | Owner reasoning |
| Keep observations and discovery distinct from accepted evidence, interpretation and conclusions; evidence contracts declare versions | Vision line 350 | Owner direction |
| Dogfooding loop: Builder → Engine/Exporters → codebases → Validator → feedback | Vision §10 ("The dogfooding loop", line 352) | Owner intent |
| Platform Export Compatibility Guardrail: the Validator must not need platform IR; import is deferred | Validator LD line 4007 | Planning guardrail |
| Builder (future) is the canonical authored sequence | Validator LD line 4500 | Planning |
| Whether a mechanism is extracted "remains a decision for an actual consumer and verified integration requirements" | Vision line 350 | Owner direction |

Findings:
- **Why the Validator precedes the headless engine.** The documents give the reason indirectly: codebases make relationships implicit, so recovering them is harder; reasoning proven there should transfer to an environment where the relationships are explicit. No document gives a dated sequence for the Engine. Validator LD line 534 lists "headless-engine validation" as a future consumer.
- **The transfer boundary is the evidence contract.** Discovery differs (the Validator infers from names, annotations and lineage; the Builder records relationships during authoring). The contract that both feed is what transfers. This matches the repository's existing separation of producers, bridge sections and consumers (`ValidatorBridgeContracts.md`).
- **The dogfooding loop makes the Validator a consumer of Builder output.** That is why the Platform Export Guardrail exists: exported code must remain valid codebase input without the Validator reading IR.
- **#221 §4.2 recorded that the investigation ran one way** (code → recovered organization). The sequencing explains why: the codebase direction comes first by design. The model must still cover both directions (§14).

## 10. Extensibility across languages, mediums, domains and contributed knowledge

| Axis | Mechanism in the documents | Source | Repository status |
|---|---|---|---|
| Natural languages | Language profiles; "English is a profile" | Validator LD 4743; LF contract §5 | `english` profile Current |
| Programming languages | Adapters, `newAgnostics`, `nonAgnostics`; most-restrictive portability rule with target variants | Plugins 743–836 | None |
| Mediums and representations | Structural Addressing profiles; export/codegen adapters | Validator LD §4.5; Plugins ≈532 | `tree-codebase` Current; others Proposed |
| Domains | Database domains; Doc Engine concept domains | Database ≈115; Doc Engine | None |
| Contributed knowledge | Community artifacts and knowledge, panels, governance, cross-domain links | Database | None |
| Technology bindings | CCS React/TypeScript tier | CCS; O4 | Established; binding ownership by responsibility (O3) |

The Plugins manifest bears on #221 §16 question 5 (definition namespace and extension): a plugin may implement existing agnostic types (`adapters`), propose new agnostic types (`newAgnostics`, e.g. `logic.context_manager`, `logic.async_function`), or declare language-specific constructs that are not agnostic (`nonAgnostics`, e.g. `logic.decorator_stack`). #221 §7 recorded four kinds of contribution: a new representation, a definition extension, a new definition, and new semantic knowledge. `adapters` corresponds to a new representation and `newAgnostics` to a new definition. `nonAgnostics` is a definition the plugin declares as language-specific, a case #221 does not name. The manifest shows no definition extension or new semantic knowledge. How a `newAgnostics` proposal becomes part of the shared catalog is not described (§13, Q5; #221 §16 question 5).

## 11. Relation to this repository's investigations and decisions

| Repository finding | Living-document evidence | Relation |
|---|---|---|
| #221 §3: configuration id carries membership, not correspondence | Vision §5 three relationships; Interface §3 | Agrees |
| #221 §4: two ordering layers (authored organization, physical order) | Interface §3 authored Build order; Validator LD Cross-Profile §ordering authority | Agrees; living documents locate the authored layer in the Builder |
| #221 §4.3: organizing structure per responsibility (candidate) | Interface "Build order is canonical" applies within a Configuration; nothing for configurations without Build | Neither confirms nor refutes; still open (#220 §6 Q7) |
| #221 §9: four scopes | Engine scope resolution (inner → outer → global Knowledge) | Engine describes one of the four (reference resolution) |
| #221 §7, §12, §14: four kinds of contribution | Plugins manifest | Illustrates two kinds and adds a third case (§10) |
| #209: evidence model, source attribution | Vision transfer principle; evidence-dependency invariant | Agrees; Vision states it as ecosystem principle |
| #209 representation granularity | Interface hierarchy table with codebase counterparts | Adds a platform-side hierarchy the investigation did not have |
| LF contract (lexical identity) | Validator LD §4.6 option spaces and agnostic coordination concepts | Living document broader (D6) |
| Structural Addressing shared contract (profiles) | Validator LD §4.5 profiles; Vision §3 staged depth | Agrees on structure; Vision's depth stages are not in the contract |
| O3: technology bindings owned by responsibility | Plugins: target implementations under capability adapters | Consistent |
| O4: CCS three tiers | Foundation → profile → consumer pattern (§5.1) | O4 is one instance of the pattern |
| #220 §3.5: Calculogic Architecture owns relationships between conventions and capabilities | No living document assigns that ownership | O1–O3 fill a gap the documents leave |

## 12. Discrepancies (recorded, not reconciled)

| ID | Discrepancy | Sources | Effect on O2 |
|---|---|---|---|
| D1 | Engine and Plugins documents both declare "Repository: Interface" in §1 and title §2 "General Concerns (Interface Repository)"; the preamble was copied | Engine line 83; Plugins line 83 | Repository scope of those documents cannot be taken from their own declarations |
| D2 | Universal Foundation §0 differs: Interface §0.3 gives a linear flow Build → BuildStyle → Logic → Knowledge → Results → ResultsStyle (line 43); Engine and Plugins give Build → (Style/Logic) → Results with "Knowledge informs all"; CCS has a different edge set; §0.1's canonical flow places Knowledge after Logic yet says it informs all; only Interface has §0.6 Spatial Synchronization (line 75); Plugins says "Logic (Workflow)", Engine says "Logic". The §11 clause (Engine line 442) requires multi-repo alignment | Interface, Engine, Plugins §0; CCS | The concern flow the model inherits is not settled |
| D3 | Runtime model: "a sandboxed JavaScript environment that runs the exported code" versus an engine that validates and interprets IR, with exports as pure functions of IR | Interface line 582; Engine lines 503, 697; Plugins runtime adapters | Whether execution consumes IR or exports is open |
| D4 | Document identifier: Doc Engine `docId`; the React App's documentation code uses `contentId` | Doc Engine line 64; React App at `d955ca3` | Identifier vocabulary differs between design and implementation |
| D5 | Search: Database `text_for_search (fulltext column / vector)`; Doc Engine forbids embeddings and vector search. Database relationships use numeric `confidence (0–1)`; the repository's evidence model uses attributed evidence and status | Database lines 167, 185; Doc Engine lines 5, 53 | Determinism is not yet stated as an ecosystem constraint |
| D6 | Linguistic Foundation scope: living document describes reusable option spaces, profile-selected options and cautious agnostic coordination concepts (entity, action, containment, membership, hierarchy, composition, dependency, …); the repository contract is Stage 1 lexical identity | Validator LD §4.6 (4547–4760); LF contract §2 | The model must say whether the broader scope is intent, a later stage, or a separate capability |
| D7 | Terminology: Atom / Atomic Component / Primitive (CCS uses Primitive); Configuration described as "module", "component-like unit" and "top-level Container" (the Interface reconciles the last three as perspectives, line ≈410) | Interface; CCS; Plugins ("Configuration (Module)") | The model needs one term per concept, or a recorded alias map |
| D8 | "Engine = IR validator" and the Validator are both described as validating; their inputs and responsibilities differ and are connected only through the guardrail and the dogfooding loop | Engine line 503; Validator LD 4007; Vision §10 | The model must distinguish validation of IR from validation of codebases |

## 13. Open questions, routed

| # | Question | Route |
|---|---|---|
| Q1 | Is foundation → profile → consumer one architectural pattern to be named in the model, with each capability an instance, or a recurring shape only? | O2 model proposal |
| Q2 | Which §0 text (D2) is the reference for the concern flow, and who reconciles the others? | Owner; §11 clause |
| Q3 | How do Knowledge as concern, LF, the Doc Engine concept system and Database domain knowledge relate? | O2 model proposal; LF owner for D6 |
| Q4 | Does execution consume IR, exported code, or both (D3)? | Engine owner; not this repository |
| Q5 | How does a plugin's `newAgnostics` entry become part of the shared catalog, and who governs it? | Plugins owner; relates to #221 §16 Q5 and O10 |
| Q6 | Is numeric confidence compatible with the attributed-evidence model, or a separate ranking signal (D5)? | O2 model proposal; Database owner |
| Q7 | Organizing structure for configurations without Build, for projects and for documents | Stays with #220 §6 Q7 |
| Q8 | Are Vision §3's staged addressing depths part of the Structural Addressing contract's roadmap? | Structural Addressing owner; D1–D6 stay open |
| Q9 | Stored or derived per-concern sequences | Stays Deferred (Interface §3); #221 routing |

## 14. What the O2 conceptual model must cover

These are coverage requirements drawn from the findings, not content for the model. [Draft-Assumption]

1. **Founding statement and source layers.** Start from the central insight (§4.1) and keep the six source layers (§3) visible, so intent, design, contract, implementation and decision are never merged.
2. **Concerns as perspectives** on any system, with the independent axes: concern, hierarchical level, representation, and language or medium (§4.2, §5.5).
3. **The encapsulation hierarchy** in both its platform and codebase forms (§7), without choosing identifier formats (Deferred).
4. **The recurring principles** (§5): the foundation/profile/consumer pattern (with Q1 open), identity separate from position, projections not authorities, three distinct relationships.
5. **Responsibilities as cooperating, not exclusive** (§6): each with the capabilities that perform or constrain it, and the boundaries between them, including the two validators (D8).
6. **Both directions** between authored organization and recovered organization (§9, #221 §4.2).
7. **Sequencing and transfer**: evidence contracts as the transfer boundary; the guardrail; the dogfooding loop (§9).
8. **Extensibility axes** (§10) and where each is implemented, proposed or only envisioned.
9. **Relationships between conventions and capabilities** (#220 §3.5, adopted under O3), without taking over capability contracts.
10. **Discrepancies and open questions** carried forward by reference (§12, §13), not resolved inside the model.

## 15. Non-goals

This audit does not:
- adopt, rename or reconcile any concept, term, flow or identifier;
- modify a convention, contract, living document or consumer;
- propose an implementation, extraction, plugin contract, search design or runtime model;
- resolve D1–D6, O5–O11, #220 §6 Q7, #221 §16 or any Deferred living-document item;
- produce the O2 conceptual model.

## 16. Revision

- **Revision 1.** Initial investigation from the seven living documents at `2eeae0a`, with O1–O4, #209, #220 and #221.
