# Calculogic Conceptual Model

**Owner:** Calculogic Architecture (logical semantic ownership boundary, O1)
**Stewardship:** maintainers of the Validator repository host, review and keep this document consistent. Stewardship does not decide meaning on the Validator product's behalf (O1/O2 proposal §3).
**Status:** Proposed maintained reference under O2 (calculogic-validator#217). It becomes the maintained overarching conceptual model when the owner adopts it. Until then, and after, it adopts nothing by itself (§1.3).
**Classification:** `Informative` as a whole (`DocumentContentClassificationConvention-V1.md`). Statements that restate an established convention, contract or decision keep the authority of their source, and the source governs (§1.2).
**Evidence base:** `doc/Audits/calculogic-conceptual-model-investigation.audit.md` (#222, merged at `8283000`), the seven owner living documents at `HCAToolkit/Calculogic-Living-Document` commit `2eeae0a`, O1–O4, #209, #220, #221, and the conventions and contracts cited inline.
**Last reviewed:** 2026-12-11.

## 1. About this document

### 1.1 Purpose and audience

This document explains what Calculogic is, the ideas it is built on, how its capabilities cooperate, and why they are organized the way they are. It is written for developers and agents who need the whole picture before working on any one part. It should be readable without first reading the living documents or the investigations behind it; every section points to them for evidence.

It synthesizes. It does not settle open design questions. Where the sources leave something open, this document says so and links the question (§12).

### 1.2 How to read a statement

Every substantive statement carries one tag. The tag says where the statement's authority comes from, not how important it is.

| Tag | Meaning | Authority |
|---|---|---|
| **[Implemented]** | True of a repository's `main` today, verified in code and tests by the cited contract | The cited contract |
| **[Established]** | Stated by an existing repository convention or contract, as that document classifies itself | The cited document |
| **[Decided]** | Adopted owner decision on #217 | The decision |
| **[Intent]** | Owner intent in a living document, at the maturity that document gives it | None until adopted |
| **[Exploratory]** | A proposed design in a living document | None until adopted |
| **[Open]** | Unresolved; routed in §12 | None |
| **[Model]** | This document's own synthesis: a relationship drawn across sources that no single source states | Informative; reviewable |

Rules:
- Where this document and a cited source differ on a source's own facts, the source governs, and this document is corrected.
- A statement repeated in several living documents is still one statement. Repetition is not authority.
- A parallel drawn here between two capabilities is a parallel of principle. It is not a claim that they share a mechanism, a contract or a dependency.
- Examples are `Illustrative` unless marked **measured**.

### 1.3 What this document owns and does not own

[Decided] O1 makes Calculogic Architecture the semantic owner of the shared Calculogic conceptual model and of explicitly scoped shared conventions. O2 places the model in the Validator repository initially. O3 gives Calculogic Architecture the shared conceptual relationships between conventions and capabilities, without their capability contracts or implementation.

Within that scope, this document is the place where the shared conceptual definitions and relationships are explained. It does not own:
- capability contracts (Structural Addressing, Linguistic Foundation, bridge contracts, Naming and Tree specifications);
- runtime mechanisms, registries or implementation;
- consumer policy;
- the meaning established in a convention, which stays with that convention until its owner declaration says otherwise (§8 of #220 remains separately scoped).

It changes no convention, contract, registry, runtime behavior or consumer. It establishes no dependency, mechanism or ownership beyond O1–O4, and it resolves no deferred decision.

## 2. What Calculogic is

### 2.1 The founding idea

[Intent] Calculogic is a composable ecosystem "in which systems can be created, structured, executed, inspected, searched, related, validated, and explained through compatible models of identity, order, relationships, and meaning" (Vision §13).

Three words in that sentence carry the architecture:
- **systems:** Calculogic is about systems in general, not only user interfaces or one programming language;
- **compatible:** the capabilities share compatible models, not one shared implementation;
- **identity, order, relationships, meaning:** the four subjects every capability touches in some way.

### 2.2 Where it came from

- [Intent] Calculogic began as a deterministic, no-code way to build forms, quizzes and logical systems, where authors assemble configurations from reusable atomic components and configure behavior through fill-in-the-blank ("Mad-Lib") sentences instead of code (Interface, "What is Calculogic" and UI/UX summary). It is also meant as a teaching system: its views expose the programming concepts underneath.
- [Intent] It is described as "a deterministic encapsulation system" (Interface). Determinism runs through the design: the same authored input yields the same structure, the same exports and the same conclusions.
- [Intent] Its organizing concerns come from Systems Theory: Build, BuildStyle, Logic, Knowledge, Results and ResultsStyle are perspectives from which any system can be described (Vision §5, §9).
- [Established] The conventions that made a codebase's naming, structure and organization explicit grew inside the Calculogic React app. The Validator was extracted from it to check them deterministically and to be owned independently (Validator `README.md`, "Origin and purpose").

### 2.3 What it is meant to become

[Intent] An ecosystem of independently owned capabilities: a Builder for authoring, an Engine that validates, runs and exports what is authored, plugins and adapters that extend it to other languages and mediums, a Validator that inspects codebases, a Database for persisted and community-contributed knowledge, and a Documentation Engine for governed, deterministic retrieval (§5). The capabilities should be useful on their own and cooperate through compatible knowledge and bounded contracts (§6).

[Intent] It should feel intelligent without machine learning: "These capabilities could appear AI-like without requiring machine learning or generative AI" (Vision §9). The reasoning is symbolic and explicit.

## 3. Foundations

### 3.1 Concerns are perspectives on a system

- [Established] Six concerns separate responsibilities: Build (structure), BuildStyle (presentation of structure), Logic (behavior), Knowledge (reference information), Results (output) and ResultsStyle (presentation of output) (CCS; `agnostic-core-meanings-and-style-inheritance.audit.md`).
- [Intent] "Build defines what exists; View defines how it looks; Logic defines how it behaves; Knowledge defines what it knows; Results defines what it produces; ResultsStyle defines how outputs look" (Interface, Programming Primitives invariant 3).
- [Intent] The concerns are perspectives, not file types. A repository may implement them with any file types; the conceptual boundaries stay the same (Universal Foundation §0). The Builder shows four tabs for six concerns: "These are two levels, not a contradiction" (Interface, Architectural Clarification §1).
- [Model] Because they are perspectives on systems, the concerns are meant to apply wherever a plugin can describe a system, not only to web UI.

The exact flow between concerns differs across the sources (#222 DISC-02) [Open].

### 3.2 The encapsulation hierarchy

[Intent] Calculogic organizes everything as nested encapsulations (Interface, Architectural Clarification §2):

| Level | Builder meaning | Codebase counterpart |
|---|---|---|
| Collection | Workspace of related projects | Repository or monorepo root |
| Project | Composed unit | A bounded organizational unit: folders, files and their responsibilities (package, application, feature) |
| Configuration | Concern-separated, reusable logical unit | Related containers and other elements, possibly across several files and concerns |
| Container | Scoped structure and ordering | A top-level encapsulation within a file |
| Subcontainer | Nested scope | A nested encapsulation; may nest recursively |
| Atomic Component | Reusable primitive | A programming primitive or structural unit treated as atomic at the applicable level |

Rules that recur across sources:
- [Established] Configurations hold Containers, Subcontainers and Primitives in each concern (CCS hierarchical types).
- [Intent] Containers do not nest in Containers; Subcontainers nest to any depth; atomic components are leaves (Interface, Programming Primitives §1; Plugins nesting rules).
- [Intent] Containers establish lexical scope and bindings; Subcontainers inherit and may override (Interface, Programming Primitives §5).
- [Open] Whether a Configuration is itself a top-level Container, or holds Containers, is stated both ways (#222 DISC-10, Q11). The Interface treats "module", "component-like unit" and "top-level Container" as perspectives on one thing.

[Intent] A configuration is a logical unit, not a file. In a codebase, its contributing elements can sit in several files and concerns while sharing an explicit configuration identity (Interface, Architectural Clarification §2; #221 §3).

### 3.3 Independent axes

[Model] Four axes describe anything Calculogic organizes. Each can vary without the others:

| Axis | Values | Sources |
|---|---|---|
| Concern | Build, BuildStyle, Logic, Knowledge, Results, ResultsStyle | CCS; Universal Foundation §0 |
| Hierarchical level | Collection … Atomic Component | CCS ("a Logic Container, a Build Primitive, a ResultsStyle Primitive"); Interface |
| Representation | Code, NL document, JSON, Mad-Lib sentences, generated comments | Vision §5; Interface editing views |
| Language or medium | English; TypeScript/React; Python; … | LF profiles; CCS binding tier; Plugins adapters |

[Intent] The Container/Subcontainer distinction "applies across ALL concerns" and "is about encapsulation capability, not concern type" (Plugins). [Intent] The concern axis is independent of the representation axis (Vision §5).

### 3.4 Identity, position and order

**Identity is separate from position.**
- [Intent] "Entities have persistent, namespaced IDs that survive moves. A structural position, such as a Validator-style address, is a separate, derived coordinate that changes when the entity moves" (Interface, Architectural Clarification §3).
- [Established] Structural Addressing locates occurrences and keeps that apart from what they mean or correspond to (`structural-addressing-shared-contract.spec.md` §8–§9).
- [Intent] "Structural identity and semantic correspondence should remain separate" (Vision §3).

**There is more than one layer of order.**
- [Intent] The authored order is canonical: in the Builder, "the canonical sequence is the authored Build order. Each concern view projects that one structure rather than owning an independent order" (Interface, Architectural Clarification §3).
- [Established] In a codebase, the NL skeleton is the ordering source for a configuration's sections (CCS; CCPP §1 "Mirrors the NL skeleton order"), and Build is the default structural source, with a fallback to the highest present non-style concern (CCS, "Structure Source and Fallbacks").
- [Established] Each addressing profile declares its own ordering authority for the occurrences it addresses (`structural-addressing-shared-contract.spec.md` §6.1).
- [Model] So at least two layers are in play: the authored organization of a configuration, and the physical order of occurrences in a given representation (#221 §4). Their coherence is a correspondence question, not a conflict.

[Open] Whether each concern's sequence is stored or derived (Interface, Deferred; #222 Q9). [Open] Which structure organizes configurations without Build, projects and documents (#220 §6 Q7; #222 Q7). The Builder's own design already makes Logic the structural source when Build data is absent, and its sample project gives each configuration an owning concern (§7.2), but no general rule is adopted.

### 3.5 Three relationships that stay distinct

[Intent] "Three relationships that must remain distinct" (Vision §5):

| Relationship | What it says | What it does not say |
|---|---|---|
| **Membership** | These elements belong to the same configuration (configuration identity across concerns) | That they correspond atom to atom, or share an order |
| **Nesting** | This element is inside that one, within one concern's representation | Anything about other concerns or representations |
| **Correspondence** | This element in one representation is the counterpart of that element in another | That they belong together organizationally |

- [Intent] "Configuration membership is an explicit relationship. Matching positions across files do not by themselves establish that elements belong to the same Configuration" (Interface, Architectural Clarification §3).
- [Established] The four NL↔Code checks in the Structural Addressing contract keep correspondence separate from addressing (`structural-addressing-shared-contract.spec.md` §9).
- [Model] The Vision, the Builder design and the repository investigation (#221 §3) agree on this distinction independently. It is the strongest agreement across source layers found so far (#222 §5.4).

Other relationships build on these: cross-concern links in the Builder (§7.2), cross-domain links in the Database (§5), and attributed relationships and bridges in the Validator (#209; `ValidatorBridgeContracts.md`).

### 3.6 Definitions, instances and contributions

- [Intent] Reusable definitions are generic. "Atomic Components are the smallest reusable building blocks. They contain no domain-specific meaning — only structure and behavior potential" (Interface, JSON Rules §1).
- [Intent] Instances carry the domain meaning. A definition is cloned into a configuration; the clone gets its own ID and keeps an `originId` pointing to its versioned template (Interface, JSON Rules §2; Programming Primitives §5.1).
- [Intent] Definitions declare configurable properties and their option sets (for example a text element's `as` option: `p`, `span`, `h1`–`h6`) (Interface, MVP Atomic Catalog).
- [Intent] Configurations are templates too: official, user-made, or nominated to become official (Interface, templates).

[Model] Knowledge can grow in five different ways. They vary independently, and current evidence shows some, not all (#222 §8.6):

| Kind of extension | Illustrative example | Evidence in the sources |
|---|---|---|
| New representation | An existing construct implemented in Python | Plugins `adapters` |
| New definition | A context manager (`logic.context_manager`) | Plugins `newAgnostics`; catalog extras; nominated templates |
| Definition extension | More properties or options for an existing definition | Catalog extras, in part |
| New semantic knowledge | Resource-lifecycle constraints | Knowledge entries can carry it; the plugin manifest does not show it |
| New organizational classification | A category the current concerns do not anticipate | Owner's broader intent; not demonstrated |

The first four do not require the fifth: a new definition such as a context manager still lives in the existing Logic concern. [Open] How a contribution is governed into the shared catalog (#222 Q5; #221 §16 Q5).

### 3.7 Four uses of knowledge

[Model] "Knowledge" appears in four related uses. They may cooperate. They are not four implementations of one responsibility (#222 §6):

| Use | What it is | Owner |
|---|---|---|
| Knowledge as a concern | What a configuration knows: "reusable data, lexicons, schemas, and constraint definitions" (Interface, JSON Rules §7) | Each configuration |
| Linguistic knowledge | Lexical identity of word forms under a language profile | Linguistic Foundation ([Implemented], `linguistic-foundation-shared-contract.spec.md`) |
| Governed concepts and terminology | Concepts, aliases and relations used for retrieval | Documentation Engine ([Exploratory]) |
| Persisted domain knowledge | Community-contributed artifacts and knowledge across domains | Database ([Exploratory]) |

[Open] How they relate (#222 Q3, DISC-13).

**One configured option draws on several kinds of knowledge** (Illustrative, #222 §8.2). Take a text atom configured as a level-one heading:
- the reusable definition declares the property `as` and its supported options;
- the upstream technology defines what the option means (HTML defines a level-one heading that contributes to document structure);
- linguistic knowledge supports the human-readable expression of the choice ("Display text as Heading 1");
- configuration Knowledge may add domain data or constraints;
- the Builder presents the choice and records the configured value.

[Model] Each kind has its own owner. The Linguistic Foundation's option spaces are a parallel of principle on the language side, not the owner of programming-option semantics; no expansion of its contract is implied. [Open] Where each particular fact belongs (#222 Q10).

### 3.8 One source, many representations

[Model] Calculogic keeps one source of each fact and derives views of it. A derived view does not acquire authority over the facts it projects. It may own information specific to its representation, such as layout, ranking data, exporter boilerplate or report presentation.

| Source | Derived views | Sources |
|---|---|---|
| A configuration's authored structure | Each concern's view | [Intent] Interface, Architectural Clarification §3 |
| The configuration manifest | Mad-Lib, guided-code and JSON views ("lenses over the same JSON") | [Intent] Interface, editing views |
| IR | Exported code ("exports are pure functions of IR") | [Exploratory] Engine |
| Addressed occurrences | Search indexes ("a projection, not an authority") | [Intent] Vision §7 |
| Registries and evidence | Reports | [Established] Validator registry and report contracts |

[Intent] Generated content is distinguishable from authored content: the exporter writes boilerplate that is never modeled as atoms; auto-manifested rules are tagged with their origin; metadata becomes comments in exported code (Interface, MVP Atomic Catalog §1, Linking §1, metadata emission). [Established] #221 §6 records the corresponding content dimensions: origin, role and counting eligibility.

### 3.9 Evidence and determinism

- [Intent] "Reliable composition requires well-defined, versioned evidence contracts, provenance, uncertainty handling, and safeguards against circular justification." Within one evaluation, evidence and conclusions flow through declared, one-way dependencies (Vision §9).
- [Intent] Observations and discovery stay distinct from accepted evidence, interpretation and conclusions; evidence contracts declare their versions and how consumers handle unsupported versions (Vision §10).
- [Established] The repository's documents mark every rule as Current, Contract, Proposed or Deferred, and examples as illustrative or measured (Structural Addressing and Linguistic Foundation contracts §1).
- [Implemented] Validator runs are deterministic and report-first: registries hold policy data, converters produce runtime-ready structures, runtime derives findings in stable order (`ValidatorLoaderConverterRuntimeOwnership-Contract.md`; `ValidatorSuite-Contracts-And-Modes.md`).
- [Intent] Determinism is stated as a hard constraint for the Documentation Engine ("No LLMs, no embeddings/vector search") and as a design property elsewhere. [Open] Whether it is an ecosystem-wide constraint (#222 DISC-05).

## 4. Recurring principles

[Model] Some principles recur in independently owned capabilities. Recognizing them helps a developer move between capabilities; it does not make their mechanisms the same.

### 4.1 Shared knowledge, constrained applicability, independent consumers

Each of these capabilities shares knowledge through a foundation, constrains where it applies, and lets consumers use it for their own responsibilities:

| Capability | What is shared | How applicability is constrained | Status |
|---|---|---|---|
| Linguistic Foundation | Lexical identities; in intent, reusable option spaces | Language profiles ("English is a profile") | [Implemented] lexical identity, `english` profile |
| Structural Addressing | One addressing contract | Profiles declare occurrence types, ordering authority and markers | [Implemented] `tree-codebase`; `code-file` and `nl-document` Proposed in the contract |
| Plugins and adapters | Agnostic atom catalog and types | Adapters per target; target variants; most-restrictive portability | [Exploratory] |
| Builder catalog | Atomic templates with typed props | Core and extended tiers | [Exploratory] |
| Documentation Engine | Governed concepts | Domains and governance | [Exploratory] |
| Concern organization | Six concern meanings | Technology bindings (CCS's React and TypeScript tier) | [Decided] O4 three tiers |

The principles they share:
- shared knowledge is owned independently;
- its applicability can be constrained explicitly;
- consumers interpret it for their own responsibilities;
- new knowledge can be contributed without redefining existing knowledge.

Where they differ:
- **Selecting is not introducing.** A language profile selects among options the foundation defines; a plugin's new definition introduces something no foundation defined.
- **Realizing is not interpreting.** An adapter realizes a type in a target language; an addressing profile defines how occurrences are counted and ordered; a domain scopes concepts.
- **Terms are scoped.** "Profile", "adapter", "target variant", "domain", "tier" and "binding" belong to their own capabilities (`TerminologyScoping-Conventions-V1.md`).

[Open] Whether these warrant a named common pattern or a shared mechanism (#222 Q1).

### 4.2 Other recurring principles

| Principle | Section |
|---|---|
| Identity is separate from position | §3.4 |
| Authored order is distinct from physical order | §3.4 |
| Membership, nesting and correspondence are different relationships | §3.5 |
| Generic definitions, domain-specific instances, recorded lineage | §3.6 |
| One source, many representations; projections do not own source facts | §3.8 |
| Evidence is attributed, versioned and acyclic | §3.9 |
| Concern, level, representation and language are independent axes | §3.3 |

## 5. Capabilities

### 5.1 Capability map

| Capability | Responsibility it owns | Where it lives | Status |
|---|---|---|---|
| **Builder (Interface)** | Authoring configurations; the authoring constraints the editor guarantees | Interface living document; the React App is today's host for its conventions | [Intent]/[Exploratory]; no Builder implemented |
| **Engine and API** | Validating configurations on IR, running them, exporting them to targets | Engine & API living document | [Exploratory] |
| **Plugins and adapters** | Extending catalogs, runtimes and exporters to other languages and mediums | Plugins & Adapters living document; separate plugin repositories in intent | [Exploratory] |
| **Validator** | Inspecting codebase organization: naming, structure, placement, through a modular slice suite | This repository | [Implemented] Naming, Tree |
| **Structural Addressing** | Deterministic addresses for occurrences, per profile | This repository (shared contract and runtime) | [Implemented] `tree-codebase` |
| **Linguistic Foundation** | Lexical identity under language profiles | This repository (shared contract and runtime) | [Implemented] Stage 1, `english` |
| **Database** | Persisting domains, artifacts, knowledge and community contributions | Database living document | [Exploratory] v0.1 |
| **Documentation Engine** | Governed, deterministic document discovery | Documentation Engine living document | [Exploratory] |
| **Calculogic Architecture** | The shared conceptual model and the relationships between conventions and capabilities | This document and the scoped conventions | [Decided] O1–O3 |

[Intent] The living documents state their own boundaries: "Interface doc = how authors build and what the editor guarantees"; Engine/API = how the AST runs, stores and reports; Plugins = how third parties extend (Engine document boundaries). Two scope declarations in those documents were copied and name the wrong repository (#222 DISC-01).

### 5.2 Shared activities, distinct responsibilities

[Model] Several capabilities perform the same kind of activity. Each owns a bounded responsibility within it (#222 §6; O3 dimensions):

| Activity | Distinct responsibilities |
|---|---|
| Authoring | Builder authors configurations; plugins contribute definitions; on the codebase side, NL-first workflow, NL skeletons and CCPP govern authored organization |
| Interpretation | Validator slices interpret codebase evidence; the Linguistic Foundation resolves lexical identity; the Engine and Builder resolve references by scope (inner → outer); the Documentation Engine interprets queries deterministically |
| Validation | Validator evaluates codebase organization; Engine evaluates configuration validity on IR before export; Builder enforces authoring constraints (draft, strict and import modes) |
| Execution | Engine runs configurations; runtime adapters bind IR to executable behavior |
| Persistence | Database stores domains, artifacts and knowledge; Engine stores IR; Documentation Engine stores documents and anchors |
| Representation | Exporters produce artifacts from IR; addressing profiles make representations addressable; Builder views present one manifest several ways |
| Retrieval | Documentation Engine governs document discovery; Database provides access to stored information |

The Validator and the Engine both validate, against different inputs and for different purposes. That is two responsibilities, not one shared between them (#222 DISC-08).

### 5.3 How capabilities cooperate

[Model] Capabilities cooperate without depending on each other by default. A relation between two capabilities is one of these kinds (#222 §7):

| Kind | Meaning |
|---|---|
| Conceptual cooperation | They work together toward some purpose |
| Applicable input | One can supply input the other uses when present |
| Required dependency | One cannot do its job without the other |
| Optional dependency | One can use the other but works without it |
| Implementation contract | A repository contract defines the boundary |

Each capability is useful on its own:
- [Established] Structural Addressing owns profiles, occurrence records, ordering, counting and markers, not "meaning, placement, correctness, terminology" (shared contract §10).
- [Established] The Linguistic Foundation resolves lexical identity for any word form, not only for addressed occurrences (LF contract §2).
- [Intent] Relationships reference persistent identities, not positional addresses (Interface cross-concern links; Database cross-domain links).

**Controlled coupling, not dependency-free design.** [Model] Independent ownership and extraction do not require a capability to have no dependencies. They require explicit, bounded, directionally appropriate dependencies on independently reusable capabilities, through contracts. A dependency on a reusable capability is different from a dependency on a whole product and its unrelated responsibilities. For example, a future headless engine could reuse a capability developed in the Validator through an explicit contract without depending on the Validator product (Illustrative; no package architecture is proposed). [Established] CSCS states the same concern for code: prefer composition over cross-layer coupling, keep dependency direction one-way, avoid cycles (`CSCS.md` core rules 2–4).

### 5.4 Three flows

[Model] Three flows show the capabilities cooperating. Each step names its status.

**Inspecting a codebase.**
1. [Implemented] Tree collects a repository's folders and files; the `tree-codebase` profile addresses them (`A`, `A.C`, `A.C.1`, …).
2. [Implemented] Naming interprets each filename into semantic tokens, role and category under its registries.
3. [Implemented] With a language profile active, the Linguistic Foundation attaches lexical identities to Naming's tokens, and the bridge carries them to Tree (LF contract §8).
4. [Implemented] Tree interprets the addressed structure with Naming's evidence and reports findings. It uses lexeme comparison in one bounded place: `same-lexeme` extends positional lineage expression beside exact label equality, and ambiguity or unknown evidence never counts against anything (LF contract §9.2).
5. [Established] The contract labels the in-file profiles (`code-file`, `nl-document`) Proposed, and NL↔Code correspondence has defined boundaries but no implementation (Structural Addressing contract §5.2, §9).

**Authoring and exporting a configuration.**
1. [Intent] An author builds a configuration in the Builder: atoms cloned from templates, organized into Containers and Subcontainers, each concern attached to the same structure.
2. [Exploratory] The Engine validates the IR and exports code, writing boilerplate and metadata comments.
3. [Intent] The exported code is a codebase, so the Validator can inspect it without reading IR (Platform Export Compatibility Guardrail, Validator LD §4.5). This is the dogfooding loop (§9).

**Finding something.**
[Intent] "Structural Addressing makes occurrences precisely locatable. Indexing and retrieval make them searchable. Linguistic and semantic capabilities help determine relevance" (Vision §7). Each of the three contributes its own responsibility; the index is a projection of the others.

## 6. Modularity and extraction

- [Intent] Capabilities live in separate repositories with declared scope; plugins in their own repositories, with core and community distinguished and versions locked (Plugins).
- [Intent] The Database is modular through optional features and governed through panels (Database).
- [Intent] Validator suite concepts stay separable so the suite can later serve other slices, plugins, hosts, documentation-engine checks and headless-engine validation (Validator LD, opening model).
- [Established] The Validator was extracted from the React app for independent ownership (`README.md`).
- [Decided] Extraction of Calculogic Architecture's documents is deferred until justified; they can move as a set later without re-deciding meaning (O1/O2 proposal §9).
- [Intent] "Whether any particular mechanism should be extracted remains a decision for an actual consumer and verified integration requirements" (Vision §10).

[Model] Modularity is what the independence in §5.3 is for. A capability that is useful on its own, with explicit and bounded dependencies, can be maintained, versioned and extracted on its own.

## 7. Concrete examples

### 7.1 A codebase

[Established] In a codebase, a configuration is documented first in an NL skeleton (`General-NL-Skeletons.md`), implemented in concern files under CCS, and annotated under CCPP so that comments mirror the NL skeleton's order and carry provenance.

**Measured** (#221 §2): the `tree-codebase` producer addresses MotionLab's tracked files at `202447b` from the repository root `A`. Its `scripts` folder is `A.C`, and `scripts/sync-mediapipe-wasm.mjs` is `A.C.1`, the address the owner had used for that file. The address locates the file; it does not say what the file means, which configuration it belongs to, or what it corresponds to elsewhere (§3.4, §3.5).

### 7.2 A Builder project: the MVP Enneagram

[Exploratory] The Interface living document describes one complete project, an Enneagram test, in two representations: an NL view and a JSON view (#222 §8.7).

- **Twenty configurations, each owned by one concern.** Seven Build-owned (intro, five questions, calculate button), two Workflow-owned (the rating engine, collapsible behavior), eight Knowledge-owned (questions, motivations, fears, desires, weaknesses, strengths, types, Jungian functions and intro copy), three Results-owned (header, summary, breakdown).
- **Every configuration lists all six concerns.** The owning concern is populated; the others are empty or reference other configurations. The engine has no Build at all.
- **Nesting.** The motivations question has a root, a prompt atom, and nine Subcontainers, each holding a checkbox, a rating dropdown and a label.
- **Cross-configuration references.** Questions reference Knowledge configurations for their text and options; the engine references the Knowledge tables; a shared highlighter is reused across questions.
- **Cross-concern links.** Marking a Build field required creates a validation rule in Logic, tagged with its origin; deleting the rule clears the property. When there is no Build data, Logic becomes the structural source (Interface, Linking §1–§2).

What it shows [Model]:
- membership (configuration), nesting (Subcontainers) and correspondence (NL view ↔ JSON view) at work together;
- configurations whose organizing concern is not Build, ordered at project level by owning concern — evidence for the open question of organizing structure per responsibility (#220 §6 Q7), not a rule;
- generated content (auto-linked rules) distinguishable from authored content.

### 7.3 A configured option

See §3.7: one `h1` choice draws on a definition, upstream semantics, linguistic expression, configuration Knowledge and the configured value, each with its own owner.

### 7.4 A plugin

[Exploratory] A Python plugin manifest declares (Plugins):
- `adapters`: Python implementations of existing agnostic types — a new representation;
- `newAgnostics`, such as `logic.context_manager` and `logic.async_function` — new definitions within the existing Logic concern;
- `nonAgnostics`, such as `logic.decorator_stack` — constructs the plugin declares as language-specific.

[Intent] Where a construct nests in some languages and not others, the agnostic classification uses the most restrictive interpretation, with target-specific variants (Plugins, portability).

## 8. Extensibility

| Axis | How it extends | Status |
|---|---|---|
| Natural languages | Language profiles | [Implemented] `english` |
| Programming languages | Adapters, new definitions, language-specific constructs | [Exploratory] |
| Representations and mediums | Addressing profiles; exporters; Builder views | [Implemented] `tree-codebase`; other profiles Proposed in the contract; exporters and views [Exploratory] |
| Domains | Database domains; concept domains; Knowledge scopes (`kb::<scope>::…`) | [Exploratory] |
| Contributed knowledge | Community contributions; nominated templates | [Exploratory] |
| Catalog growth | Core and extended tiers | [Exploratory] |
| Technology bindings | Per-binding ownership by responsibility | [Decided] O3, O4 |

[Model] The five kinds of extension in §3.6 apply on every axis. Which kinds a given capability supports is that capability's decision.

## 9. Development sequencing

- [Intent] The Validator is the early proving ground (Vision §1).
- [Intent] The codebase comes first because it is the harder environment: a codebase leaves relationships implicit, so they must be recovered. A builder "may eventually have an easier starting point because it can store many of those relationships explicitly" (Vision §10).
- [Intent] Transfer from the codebase to the platform is "a hypothesis, not a guarantee that all codebase reasoning will transfer unchanged" (Vision §10).
- [Intent] "Reusable evidence contracts may be more valuable than reusing every discovery algorithm." The Validator may infer a relationship from names, annotations and lineage; a builder may record it during authoring; if both supply compatible, source-attributed evidence, one reasoning capability could consume either (Vision §10).
- [Model] Compatible evidence contracts are therefore a promising transfer boundary, not the only one. Reuse of algorithms, registries, addressing, interpretation routines or other foundations stays possible where an actual consumer and verified integration requirements justify it. Whatever is reused carries the evidence discipline of §3.9.
- [Intent] The dogfooding loop: Builder → Engine and exporters → codebases → Validator → feedback (Vision §10). The Platform Export Compatibility Guardrail keeps the Validator from needing platform IR; importing IR is deferred (Validator LD §4.5).
- [Model] Calculogic works in both directions: from authored organization to code (Builder, NL-first), and from code back to recovered organization (Validator). The investigations so far ran mostly in the second direction, by design (#221 §4.2).

## 10. Calculogic Architecture and the conventions

[Decided] Under O3, convention content is classified on independent dimensions: owner, responsibility, applicability, content type, authority relationship and declaration granularity. Technology bindings are owned by the responsibility they govern. [Decided] Under O4, CCS content is recorded in three tiers: general principles, UI configurations, and the React and TypeScript binding.

[Decided] Calculogic Architecture owns the shared conceptual relationships between conventions and capabilities (#220 §3.5). In summary [Model]:

| Convention | Conceptual role in this model |
|---|---|
| CCS | Concerns, hierarchical types, structural source; §3.1–§3.4 |
| CSCS | Concern separation and coupling direction; §5.3 |
| CCPP | Authored organization projected into code comments, with provenance; §3.4, §7.1 |
| General NL Skeletons and NL-First Workflow | Authored organization of a configuration before code; §3.4, §9 |
| Document Content Classification and Terminology Scoping | How authority and scoped terms are marked; §1.2, §4.1 |
| File Naming Master List | Role semantics and filename grammar as convention; the Naming slice implements it |
| Deterministic Structural Addressing draft | A specialized grammar within its declared scope, under the shared addressing contract; §3.4 |

Each convention's own text governs its content. Owner declarations, index changes and wording updates are separately scoped follow-ups (#220 §8).

## 11. Terms

Terms are scoped (`TerminologyScoping-Conventions-V1.md`). Different terms in different capabilities can be legitimate perspectives; this list records them without normalizing them (#222 DISC-07, DISC-11, DISC-12).

| Term | Meaning here | Also called, and where |
|---|---|---|
| Concern | One of six perspectives on a system | "Tab" for the Builder's four visible tabs |
| Logic | The behavior concern | "Workflow" in the Enneagram views and Plugins §0 |
| Configuration | A concern-separated, reusable logical unit | "Module" (concept table, Plugins); "component-like unit"; "top-level Container" (JSON Rules) |
| Atomic Component | A reusable leaf element | "Atom" (Interface, Engine, Plugins); "Primitive" (CCS) |
| Container, Subcontainer | Top-level and nested encapsulations with scope | "Construct", "Inner Scope" (Programming Primitives concept table) |
| Occurrence | Something located in a representation | Structural Addressing contract |
| Profile | A declared, constrained application of a shared foundation | Scoped separately in Structural Addressing and the Linguistic Foundation |
| Template, instance | A reusable definition and its configured clone | `atomic::` and `template::` template IDs; clone IDs with `originId` |
| Projection | A view derived from a source | "View", "lens", "export", "index", "report" |

## 12. Open questions

This document references open questions; it does not resolve them.

| Area | Questions | Where tracked |
|---|---|---|
| Common patterns | Whether the principles of §4.1 warrant a named pattern or mechanism | #222 Q1 |
| Concern flow | Which §0 text is the reference; the three living-document preambles differ, and CCS differs from them | #222 Q2, DISC-02 |
| Knowledge | How the four uses relate; where option-level facts belong | #222 Q3, Q10, DISC-13 |
| Execution | Whether execution consumes IR, exported code, or both | #222 Q4, DISC-03 |
| Contributions | How contributions are governed into shared catalogs | #222 Q5; #221 §16 Q5; O10 |
| Evidence and ranking | How numeric confidence relates to attributed evidence | #222 Q6, DISC-09 |
| Organizing structure | For configurations without Build, projects and documents | #220 §6 Q7; #222 Q7 |
| Order | Stored or derived per-concern sequences | #222 Q9 |
| Addressing | Staged addressing depths; cross-domain serialization and other deferred decisions | #222 Q8; Structural Addressing D1–D6 |
| Configuration | Configuration as Container, or holding Containers | #222 Q11, DISC-10 |
| Governance and versioning | O5–O11 | #217 |

## 13. Maintenance

[Draft-Assumption] Until the owner decides otherwise:
- **Who.** Calculogic Architecture owns the meaning; the Validator repository's maintainers steward the text. A change records whether it changes shared meaning or only wording.
- **When to revise.** When an owner decision on #217 or a later issue adopts, changes or closes something this document cites; when a cited convention or contract changes; when the owner's living documents change in a way that affects a [Intent] or [Exploratory] statement; when an [Open] question is resolved.
- **How.** One bounded change per pull request, with independent review. Cite sources by pinned revision. Keep the tags of §1.2 accurate: promoting a statement from [Intent] or [Exploratory] to [Established] or [Decided] requires the source that establishes it.
- **Source pinning.** Living-document citations refer to `HCAToolkit/Calculogic-Living-Document` at `2eeae0a` until a revision updates the pin and rechecks the affected statements.
- **Location and role.** This file sits with the general conventions, as P2 proposed ("alongside the general conventions"), without moving any existing document. Its filename role is `note` (`FileNamingMasterList-V1_1.md`): bounded explanatory documentation recording context and rationale, which matches an `Informative` synthesis that defers to its sources. Its final place in the documentation index and folder layout belongs to the separately scoped index and layout slices (O3/O4 directions 3 and 6).
- **Distribution.** The `note` suffix keeps it out of the `@calculogic/validator` package (`README.md`, "Packaged documentation"). Shipping it would be a separate distribution decision: it cites audits and living documents the package does not contain, and each such reference would need review under that policy.

## 14. Sources

| Source | Revision |
|---|---|
| `doc/Audits/calculogic-conceptual-model-investigation.audit.md` (#222) | Merged at `8283000` |
| `doc/Audits/coordinated-organization-clarification.audit.md` (#221) | On `main` |
| `doc/Audits/calculogic-architecture-convention-boundaries-proposal.audit.md` (#220) | On `main` |
| `doc/Audits/calculogic-architecture-ownership-proposal.audit.md` (#218) | On `main` |
| `doc/Audits/semantic-organization-investigation-synthesis.audit.md` and stages (#209) | On `main` |
| O1/O2 and O3/O4 owner decisions | #217 comments 7608517570, 7617416744 |
| Vision; Validator LD; Interface (Builder); Engine & API; Plugins & Adapters; Database; Documentation Engine living documents | `HCAToolkit/Calculogic-Living-Document` at `2eeae0a`; sections and lines in #222 §2.2 |
| Conventions and contracts cited inline | On `main` |

## 15. Revision

- **Revision 1.** First version, proposed for independent review under O2.
