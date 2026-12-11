# Calculogic Conceptual Model

**Owner:** Calculogic Architecture (logical semantic ownership boundary, O1)
**Stewardship:** maintainers of the Validator repository host, review and keep this document consistent. Stewardship does not decide meaning on the Validator product's behalf (O1/O2 proposal §3).
**Status:** Adopted maintained reference under O2: the owner adopted the overarching conceptual model reviewed at `d859888` and merged at `ce3afb3`, and its maintenance approach (§14) (#217 comment 7637098992).
**Classification:** Authoritative for the shared conceptual definitions and relationships it presents as [Model], within the O1–O3 boundary; `Informative` for everything else (`DocumentContentClassificationConvention-V1.md`). Statements that restate an established convention, contract or decision keep the authority of their source, and the source governs (§1.3). Referenced intent, exploratory designs, illustrative examples and investigation findings keep their own classifications (§1.4).
**Evidence base:** `doc/Audits/calculogic-conceptual-model-investigation.audit.md` (#222), the seven owner living documents, O1–O4, #209, #220, #221, and the conventions and contracts cited inline, at the revisions in §15.
**Last reviewed:** 2026-12-11.

## 1. About this document

### 1.1 Purpose and audience

This document explains what Calculogic is, the ideas it is built on, how its capabilities cooperate, and why they are organized the way they are. It is written for developers and agents who need the whole picture before working on any one part. It should be readable without first reading the living documents or the investigations behind it; every section points to them for evidence.

It synthesizes. It does not settle open design questions. Where the sources leave something open, this document says so and links the question (§13).

### 1.2 Reading aids

Statements carry short tags that say what kind of source supports them. The tags are editorial aids for this document. They are not a classification convention, they add no annotation requirement to any other document, and they do not replace the O3 dimensions (owner, responsibility, applicability, content type, authority relationship, declaration granularity) or `DocumentContentClassificationConvention-V1.md`.

| Tag | What it marks | What it does not mean |
|---|---|---|
| **[Implemented]** | Behavior observed in a repository at the revision in §15, with the evidence named (code, tests, a contract's Current section) | Verification against later commits; a requirement |
| **[Established]** | A requirement or definition stated by an existing convention or contract, as that document classifies itself | That every part of that document is in force (its own labels govern) |
| **[Decided]** | An adopted owner decision on #217 | A decision on anything the decision left open |
| **[Finding]** | An `Informative` finding of a completed investigation (#209, #221, #222) | An established convention or a decision |
| **[Intent]** | Evidence of owner intent in a living document, at the maturity that document gives it | Operational authority; it guides design but binds nothing until adopted |
| **[Exploratory]** | A proposed design in a living document | A commitment to that design |
| **[Open]** | An unresolved question, routed in §13 | — |
| **[Model]** | This document's own synthesis: a relationship drawn across sources that no single source states | Meaning beyond the O1–O3 boundary, or authority over any source it draws on (§1.4) |

How to use them:
- A statement may carry more than one tag when several kinds of source support it, or when it combines, say, an implemented behavior with an owner intent about where it leads. The tags then apply to the parts they name.
- Implementation and contract are different: an [Implemented] statement reports what the code was observed to do; an [Established] contract statement says what it is required to do. Where both apply, both are given.
- Status labels used inside particular documents keep their own scope. For example, the Structural Addressing and Linguistic Foundation contracts label each rule Current, Contract, Proposed or Deferred (each contract's §1). Those labels are quoted as those contracts use them; they are not applied to other documents.
- Examples are `Illustrative` unless marked **measured**.

### 1.3 Precedence

- Where this document and a cited source differ on a fact the source owns, the source governs, and this document is corrected.
- A statement repeated in several living documents is still one statement. Repetition is not authority.
- A parallel drawn here between two capabilities is a parallel of principle. It is not a claim that they share a mechanism, a contract or a dependency.

### 1.4 What this document owns

[Decided] O1 makes Calculogic Architecture the semantic owner of the shared Calculogic conceptual model and of explicitly scoped shared conventions. O2 places the model in the Validator repository initially. O3 gives Calculogic Architecture the shared conceptual relationships between conventions and capabilities, without their capability contracts or implementation.

[Decided] The owner adopted this document as the maintained O2 reference (#217 comment 7637098992). It is the authoritative statement of the shared conceptual definitions and relationships it presents as [Model], within the O1–O3 boundary. That is the responsibility Calculogic Architecture already holds; adoption gives it a maintained text. Adoption does not:
- transfer authority over any capability contract (Structural Addressing, Linguistic Foundation, bridge contracts, Naming and Tree specifications), runtime mechanism, registry or consumer policy;
- turn [Intent], [Exploratory] or [Finding] statements, or Illustrative examples, into requirements; they keep their existing classifications;
- change any convention's text, which keeps its own owner declaration until the separately scoped declaration slices (#220 §8);
- resolve any [Open] question or deferred decision.

Capability-specific facts stay `Informative` here in every case: this document reports them and the owning capability governs them.

This document changes no convention, contract, registry, runtime behavior, package distribution or consumer. It establishes no dependency, mechanism or ownership beyond O1–O4.

## 2. What Calculogic is

### 2.1 The founding idea

[Intent] Calculogic is a composable ecosystem "in which systems can be created, structured, executed, inspected, searched, related, validated, and explained through compatible models of identity, order, relationships, and meaning" (Vision §13).

Three words in that sentence carry the architecture:
- **systems:** Calculogic is about systems in general, not only user interfaces or one programming language;
- **compatible:** the capabilities share compatible models, not one shared implementation;
- **identity, order, relationships, meaning:** the four subjects every capability touches in some way.

### 2.2 Where it came from

- [Established] Calculogic grew from earlier work on structured character-development tools: forms, quizzes, scoring and reusable, configurable logic. As those needs grew beyond that use case, it evolved into a builder for configuration-driven workflows (React App `README.md`).
- [Intent] It was conceived as a deterministic, no-code way to build forms, quizzes and logical systems: authors assemble configurations from reusable atomic components and configure behavior through fill-in-the-blank ("Mad-Lib") sentences instead of code (Interface, "What is Calculogic" and UI/UX summary). It is also meant as a teaching system: its views expose the programming concepts underneath.
- [Intent] It is described as "a deterministic encapsulation system" (Interface).
- [Intent] Its organizing concerns come from Systems Theory: Build, BuildStyle, Logic, Knowledge, Results and ResultsStyle are perspectives from which any system can be described (Vision §5, §9).
- [Established] The conventions that made a codebase's naming, structure and organization explicit grew inside the Calculogic React app. The Validator was extracted from it to check them deterministically and to be owned independently (Validator `README.md`, "Origin and purpose").

### 2.3 What it is meant to become

[Intent] An ecosystem of independently owned capabilities: a Builder for authoring, an Engine that validates, runs and exports what is authored, plugins and adapters that extend it to other languages and mediums, a Validator that inspects codebases, a Database for persisted and community-contributed knowledge, and a Documentation Engine for governed, deterministic retrieval (§5). [Intent] It should be able to seem intelligent without machine learning: "These capabilities could appear AI-like without requiring machine learning or generative AI" (Vision §9).

### 2.4 Why one ecosystem: the central synthesis

[Model] Grounded in the owner's intent (§2.1–§2.3) and the completed investigations (#209, #221, #222), this document states the following as the central explanation of Calculogic. Proposed in #223 and adopted by the owner (#217 comment 7637098992), it is the shared definition of Calculogic's purpose within the O1–O3 boundary.

> **Calculogic seeks to make the implicit organization, meaning, relationships and reasoning involved in constructing and understanding systems explicit, inspectable, configurable and reusable.**
>
> Its capabilities apply that shared understanding to different responsibilities: authoring systems, interpreting existing systems, validating their organization, executing configurations, representing them across languages and mediums, and discovering relevant information.
>
> These applications do not require identical representations or implementations. They require compatible ways of expressing and interpreting the knowledge relevant to their responsibilities.

What this explains [Model]:

- **Why the foundations belong together.** Any system — a form, a script, a library, a document — has an organization (what contains what, in what order), parts with identities, relationships between parts, meaning (what each part is for and what constrains it), and names and words that express that meaning. When these stay implicit, every reader reconstructs them, and every tool guesses. Calculogic's foundations each make one of them explicit:

| What is usually implicit | Foundation that makes it explicit | Section |
|---|---|---|
| Which perspective a part belongs to | Concerns | §3.1 |
| What contains what | Encapsulation hierarchy | §3.2 |
| Where something is | Structural Addressing | §3.4 |
| What something is, across moves | Identity | §3.4 |
| How parts relate | Membership, nesting, correspondence and other relationships | §3.5 |
| What a reusable part is and how it can be configured | Definitions, instances and options | §3.6 |
| What words and names refer to | Linguistic knowledge | §3.7 |
| What something means and what constrains it | Knowledge and semantic definitions | §3.7 |
| How sure a conclusion is, and why | Evidence and provenance | §3.9 |

  No single foundation is enough. An address without meaning locates a part but cannot say what it is for; meaning without identity cannot follow the part when it moves; relationships without organization cannot say at which level they hold. The foundations are useful separately, and become explanatory together (§7.1).

- **Why the Builder and the Validator belong to the same ecosystem.** They face the same knowledge from opposite directions. The Builder is meant to let an author state organization, meaning and relationships explicitly while constructing a system. The Validator is meant to recover organization, meaning and relationships from a codebase where they were left implicit, and to check them against what was intended. Both need compatible ways to express the same kinds of knowledge, even though their mechanisms differ (§9). Today the direction is only partly realized: [Implemented] at `8283000` the Validator addresses files and folders, interprets filenames through Naming and lexical identity through the Linguistic Foundation, and evaluates repository structure through Tree; recovering a codebase's semantic organization and relationships is [Intent] (§5.1, §7.1).

- **Explicit does not mean manually authored.** [Model] Making implicit knowledge explicit is not a requirement to write every relevant fact down. Some facts are authored, some are derived deterministically, some follow from reusable knowledge, some need evidence-supported inference, and some stay unresolved (§3.9). The aim is to author each piece of knowledge once, where it belongs, so that individual facts can be derived wherever it applies. That reduces repeated reasoning without adding documentation overhead, and keeps every conclusion inspectable, attributed and deterministic.

- **Why the other capabilities fit.** The Engine is meant to apply that knowledge to execution and to representation in target languages. Plugins and adapters are meant to extend it to new languages, constructs and mediums. The Documentation Engine is meant to apply it to discovery. The Database is meant to persist and share it, including knowledge contributed by others. These are planned responsibilities; §5.1 records what exists today. Each owns a different responsibility; they cooperate because what they express is compatible, not because they share one implementation (§5).

- **Why determinism and explicitness matter.** Knowledge that is explicit and deterministically interpreted can be inspected, explained, reused and trusted by people and by agents. That is the sense in which the ecosystem can seem intelligent without machine learning (§3.9).

## 3. Foundations

### 3.1 Concerns are perspectives on a system

- [Established] Six concerns separate responsibilities: Build (structure), BuildStyle (presentation of structure), Logic (behavior), Knowledge (reference information), Results (output) and ResultsStyle (presentation of output) (CCS). [Finding] Their agnostic-core meanings are recorded in `agnostic-core-meanings-and-style-inheritance.audit.md`.
- [Intent] "Build defines what exists; View defines how it looks; Logic defines how it behaves; Knowledge defines what it knows; Results defines what it produces; ResultsStyle defines how outputs look" (Interface, Programming Primitives invariant 3).
- [Intent] The concerns are perspectives, not file types. A repository may implement them with any file types; the conceptual boundaries stay the same (Universal Foundation §0). The Builder shows four tabs for six concerns: "These are two levels, not a contradiction" (Interface, Architectural Clarification §1).
- [Model] Because they are perspectives on systems, the concerns are meant to apply wherever a system can be described, not only to web UI.

[Open] The exact flow between concerns differs across sources (#222 DISC-02).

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

- [Established] Configurations hold Containers, Subcontainers and Primitives in each concern (CCS hierarchical types).
- [Intent] Containers do not nest in Containers; Subcontainers nest to any depth; atomic components are leaves (Interface, Programming Primitives §1; Plugins nesting rules).
- [Intent] Containers establish lexical scope and bindings; Subcontainers inherit and may override (Interface, Programming Primitives §5).
- [Intent] A configuration is a logical unit, not a file: in a codebase its elements can sit in several files and concerns while sharing an explicit configuration identity (Interface, Architectural Clarification §2). [Finding] #221 §3 reaches the same reading.
- [Open] Whether a Configuration is itself a top-level Container, or holds Containers, is stated both ways (#222 DISC-10, Q11).

### 3.3 Independent axes

[Model] Four axes describe anything Calculogic organizes. Each can vary without the others:

| Axis | Values | Sources |
|---|---|---|
| Concern | Build, BuildStyle, Logic, Knowledge, Results, ResultsStyle | [Established] CCS; [Intent] Universal Foundation §0 |
| Hierarchical level | Collection … Atomic Component | [Established] CCS ("a Logic Container, a Build Primitive, a ResultsStyle Primitive"); [Intent] Interface |
| Representation | Code, NL document, JSON, Mad-Lib sentences, generated comments | [Intent] Vision §5; Interface editing views |
| Language or medium | English; TypeScript/React; Python; … | [Implemented] LF `english` profile; [Decided] O4 binding tier; [Exploratory] Plugins adapters |

[Intent] The Container/Subcontainer distinction "applies across ALL concerns" and "is about encapsulation capability, not concern type" (Plugins).

### 3.4 Identity, position and order

**Identity is separate from position.**
- [Intent] "Entities have persistent, namespaced IDs that survive moves. A structural position, such as a Validator-style address, is a separate, derived coordinate that changes when the entity moves" (Interface, Architectural Clarification §3).
- [Established] Structural Addressing owns profiles, occurrence records, ordering, counting and markers, not "meaning, placement, correctness, terminology" (`structural-addressing-shared-contract.spec.md` §10), and keeps identity and correspondence apart from addresses (§8–§9).

**There is more than one layer of order.**
- [Intent] In the Builder, "the canonical sequence is the authored Build order. Each concern view projects that one structure rather than owning an independent order" (Interface, Architectural Clarification §3).
- [Established] In a codebase, the NL skeleton is the ordering source for a configuration's sections (CCPP §1: comments mirror the NL skeleton order), and Build is the default structural source for UI configurations, with a fallback to the highest present non-style concern (CCS, "Structure Source and Fallbacks").
- [Established] Each addressing profile declares its own ordering authority (`structural-addressing-shared-contract.spec.md` §6.1).
- [Finding] At least two layers are in play: the authored organization of a configuration, and the physical order of occurrences in a representation (#221 §4). [Model] Their coherence is a correspondence question, not a conflict.

[Open] Whether each concern's sequence is stored or derived (#222 Q9). [Open] Which structure organizes configurations without Build, projects and documents (#220 §6 Q7). The Builder's design makes Logic the structural source when Build data is absent, and its sample project gives each configuration an owning concern (§7.2), but no general rule is adopted.

### 3.5 Three relationships that stay distinct

[Intent] "Three relationships that must remain distinct" (Vision §5):

| Relationship | What it says | What it does not say |
|---|---|---|
| **Membership** | These elements belong to the same configuration | That they correspond atom to atom, or share an order |
| **Nesting** | This element is inside that one, within one concern's representation | Anything about other concerns or representations |
| **Correspondence** | This element in one representation is the counterpart of that element in another | That they belong together organizationally |

- [Intent] "Configuration membership is an explicit relationship. Matching positions across files do not by themselves establish that elements belong to the same Configuration" (Interface, Architectural Clarification §3).
- [Established] The NL↔Code checks of the Structural Addressing contract keep correspondence separate from addressing (`structural-addressing-shared-contract.spec.md` §9).
- [Finding] The Vision, the Builder design and #221 §3 agree on this distinction independently (#222 §5.4).

Other relationships build on these: cross-concern links in the Builder (§7.2), cross-domain links in the Database, relationships beyond a file (§7.1), and attributed relationships and bridges in the Validator ([Finding] #209; [Established] `ValidatorBridgeContracts.md`).

### 3.6 Definitions, instances and contributions

- [Intent] Reusable definitions are generic. "Atomic Components are the smallest reusable building blocks. They contain no domain-specific meaning — only structure and behavior potential" (Interface, JSON Rules §1).
- [Intent] Instances carry the domain meaning. A definition is cloned into a configuration; the clone gets its own ID and keeps an `originId` pointing to its versioned template (Interface, JSON Rules §2; Programming Primitives §5.1).
- [Intent] Definitions declare configurable properties and their option sets, for example a text element's `as` option: `p`, `span`, `h1`–`h6` (Interface, MVP Atomic Catalog).
- [Intent] Configurations are templates too: official, user-made, or nominated to become official (Interface, templates).

[Finding] Knowledge can grow in five independently variable ways. Current evidence shows some, not all (#222 §8.6):

| Kind of extension | Illustrative example | Evidence in the sources |
|---|---|---|
| New representation | An existing construct implemented in Python | Plugins `adapters` |
| New definition | A context manager (`logic.context_manager`) | Plugins `newAgnostics`; catalog extras; nominated templates |
| Definition extension | More properties or options for an existing definition | Catalog extras, in part |
| New semantic knowledge | Resource-lifecycle constraints | Knowledge entries can carry it; the plugin manifest does not show it |
| New organizational classification | A category the current concerns do not anticipate | Owner's broader intent; not demonstrated |

A new definition such as a context manager still lives in the existing Logic concern; the first four kinds do not require the fifth. Which kinds a given capability supports, and in which combinations, is that capability's decision. [Open] How a contribution is governed into a shared catalog (#222 Q5; #221 §16 Q5).

### 3.7 Knowledge, meaning and language

[Finding] "Knowledge" appears in four related uses. They may cooperate. They are not four implementations of one responsibility (#222 §6):

| Use | What it is | Who holds it |
|---|---|---|
| Knowledge as a concern | What a configuration knows: "reusable data, lexicons, schemas, and constraint definitions" (Interface, JSON Rules §7) | Each configuration |
| Linguistic knowledge | Lexical identity of word forms under a language profile | Linguistic Foundation ([Established] contract; [Implemented] Stage 1, `english`) |
| Governed concepts and terminology | Concepts, aliases and relations used for retrieval | Documentation Engine ([Exploratory]) |
| Persisted domain knowledge | Community-contributed artifacts and knowledge across domains | Database ([Exploratory]) |

[Open] How they relate (#222 Q3, DISC-13).

**Several kinds of knowledge take part in one configured option** (Illustrative; [Finding] #222 §8.2, #221 §13). A text atom configured as a level-one heading draws on:
- the reusable definition, which declares the property `as` and its supported options;
- the upstream language or API, which defines what the option means (HTML defines a level-one heading that contributes to document structure);
- linguistic knowledge, which supports the human-readable expression of the choice ("Display text as Heading 1");
- configuration Knowledge, which may add domain data or constraints;
- the Builder, which presents the choice and records the configured value.

[Model] Each kind has its own owner. The Linguistic Foundation's option spaces are a parallel of principle on the language side, not the owner of programming-option semantics; no expansion of its contract is implied. [Open] Where each particular fact belongs (#222 Q10).

### 3.8 One source, many representations

[Model] Calculogic keeps one source for each fact and derives views of it. A derived view does not acquire authority over the facts it projects. It may own information specific to its representation, such as layout, ranking data, exporter boilerplate or report presentation.

| Source | Derived views | Support |
|---|---|---|
| A configuration's authored structure | Each concern's view | [Intent] Interface, Architectural Clarification §3 |
| The configuration manifest | Mad-Lib, guided-code and JSON views ("lenses over the same JSON") | [Intent] Interface, editing views |
| IR | Exported code ("exports are pure functions of IR") | [Exploratory] Engine |
| Addressed occurrences | Search indexes ("a projection, not an authority") | [Intent] Vision §7 |
| Registries and evidence | Reports | [Established] Validator report and loader/converter/runtime contracts |

[Intent] Generated content stays distinguishable from authored content: the exporter writes boilerplate that is never modeled as atoms; auto-manifested rules are tagged with their origin; metadata becomes comments in exported code (Interface, MVP Atomic Catalog §1, Linking §1). [Finding] #221 §6 records the corresponding content dimensions: origin, role and counting eligibility.

### 3.9 Evidence, determinism and the absence of machine learning

**Evidence.**
- [Intent] "Reliable composition requires well-defined, versioned evidence contracts, provenance, uncertainty handling, and safeguards against circular justification." Within one evaluation, evidence and conclusions flow through declared, one-way dependencies (Vision §9).
- [Intent] Observations and discovery stay distinct from accepted evidence, interpretation and conclusions; evidence contracts declare their versions and how consumers handle unsupported versions (Vision §10).
- [Established] The Structural Addressing and Linguistic Foundation contracts label each rule Current, Contract, Proposed or Deferred, and mark examples illustrative or measured (each contract's §1).

**Where a piece of knowledge comes from.** [Model] Knowledge reaches a conclusion by different routes. Distinguishing them keeps provenance visible and shows which facts need authoring at all. This is an explanatory distinction grounded in #209 stage 3 (`relationships-and-evidence.audit.md` §8, "Where relationship knowledge comes from"), not an evidence classification contract:

| Origin | What it means | Example |
|---|---|---|
| Explicitly authored | Someone stated it | A CCPP header declaring a file's configuration membership |
| Deterministically derived | It follows from the source under a known contract | A file's address under the `tree-codebase` profile; an import relationship; statement order |
| Interpreted through reusable knowledge | It follows from the source plus knowledge owned elsewhere: language semantics, API contracts, conventions, domain rules | What `recursive: true` means for `cpSync`; that `predev` runs before `dev` |
| Inferred from evidence | It is a conclusion supported, but not entailed, by attributed evidence | Whether several statements form one meaningful encapsulation |
| Unresolved | The evidence does not settle it | Competing interpretations of a grouping or membership |

Not every recovered fact needs inference, and not every implicit relationship needs to be authored. #209 stage 3 also records that an inferred conclusion becomes authoritative only when it is declared, after which it need not be inferred again.

**Determinism** is a property: the same inputs produce the same outputs.
- [Established] Validator runs are report-first; registries hold policy data, converters produce deterministic runtime-ready structures, and runtime derives findings in stable order (`ValidatorSuite-Contracts-And-Modes.md`; `ValidatorLoaderConverterRuntimeOwnership-Contract.md`). [Implemented] The test suite at the revision in §15 exercises this behavior.
- [Intent] Engine exports are "pure functions of IR"; cross-concern links in the Builder "must be deterministic and traceable" (Engine; Interface).

**The absence of machine learning** is a separate constraint: a system can be deterministic and still use learned models, or avoid them and still behave nondeterministically.
- [Intent] The Documentation Engine states it explicitly: "No LLMs, no embeddings/vector search, no machine learning required. Classical IR + rules only."
- [Intent] The Vision states the ecosystem-level aspiration more softly: AI-like capabilities "without requiring machine learning or generative AI" (Vision §9).
- [Open] Whether either property is an ecosystem-wide constraint or a per-capability one (#222 DISC-05: the Database's design allows a vector column).

## 4. Recurring principles

[Model] Some principles recur in independently owned capabilities. Recognizing them helps a developer move between capabilities; it does not make their mechanisms the same.

### 4.1 Shared knowledge, constrained applicability, independent consumers

| Capability | What is shared | How applicability is constrained | Support |
|---|---|---|---|
| Linguistic Foundation | Lexical identities; in intent, reusable option spaces | Language profiles ("English is a profile") | [Established] contract; [Implemented] Stage 1, `english`; [Intent] option spaces |
| Structural Addressing | One addressing contract | Profiles declare occurrence types, ordering authority and markers | [Established] contract; [Implemented] `tree-codebase`; `code-file` and `nl-document` Proposed in the contract |
| Plugins and adapters | Agnostic atom catalog and types | Adapters per target; target variants; most-restrictive portability | [Exploratory] |
| Builder catalog | Atomic templates with typed props | Core and extended tiers | [Exploratory] |
| Documentation Engine | Governed concepts | Domains and governance | [Exploratory] |
| Concern organization | Six concern meanings | Technology bindings (CCS's React and TypeScript tier) | [Decided] O4 three tiers |

[Finding] The principles they share (#222 §5.1):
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

| Capability | Responsibility it owns | What exists today | What is planned |
|---|---|---|---|
| **Builder (Interface)** | Authoring configurations; the authoring constraints the editor guarantees | [Implemented] A UI prototype in the React App at `d955ca3`: a global header shell with Build, Logic, Knowledge and Results tabs and mode controls, a Build workspace with resizable, persisted panels, and a content drawer (React App `README.md`, "Features (Current)") | [Intent]/[Exploratory] The general configuration authoring architecture: catalogs, cloning, cross-concern links, Mad-Lib views, IR (Interface living document). Not implemented |
| **Engine and API** | Validating configurations on IR, running them, exporting them to targets | Nothing | [Exploratory] Engine & API living document |
| **Plugins and adapters** | Extending catalogs, runtimes and exporters to other languages and mediums | Nothing | [Exploratory] Plugins & Adapters living document; separate plugin repositories in intent |
| **Validator** | Inspecting codebase organization through a modular slice suite | [Implemented] Naming and Tree slices, suite core, package and CLI (this repository at `8283000`) | [Intent] Further slices, hosts, documentation checks, headless-engine validation (Validator LD) |
| **Structural Addressing** | Deterministic addresses for occurrences, per profile | [Established] shared contract; [Implemented] `tree-codebase` profile | `code-file`, `nl-document` Proposed in the contract |
| **Linguistic Foundation** | Lexical identity under language profiles | [Established] shared contract; [Implemented] Stage 1 with the `english` profile | [Intent] Option spaces and agnostic coordination concepts (Validator LD §4.6; #222 DISC-06) |
| **Documentation Engine** | Governed, deterministic document discovery | [Implemented] `@calculogic/doc-engine` in the React App at `d955ca3`: a content provider registry and parsing of namespaced content references, which the app's content drawer uses to resolve `docs:<id>` payloads (`calculogic-doc-engine/README.md`; React App `README.md`) | [Exploratory] The governed discovery ecosystem: typed artifacts, governed concepts, deterministic ranking (Documentation Engine living document) |
| **Database** | Persisting domains, artifacts, knowledge and community contributions | Nothing | [Exploratory] v0.1 design |
| **Calculogic Architecture** | The shared conceptual model and the relationships between conventions and capabilities | [Decided] O1–O3; the scoped conventions; this document, adopted (#217 comment 7637098992) | Separately scoped refinements |

[Intent] The living documents state their own boundaries: "Interface doc = how authors build and what the editor guarantees"; Engine/API = how the AST runs, stores and reports; Plugins = how third parties extend. [Finding] Two scope declarations in those documents were copied and name the wrong repository (#222 DISC-01).

### 5.2 Shared activities, distinct responsibilities

[Finding] Several capabilities perform, or are meant to perform, the same kind of activity. Each owns a bounded responsibility within it (#222 §6, using the O3 dimensions). The table states responsibilities as their sources define them; most are planned, and §5.1 records what exists today:

| Activity | Distinct responsibilities |
|---|---|
| Authoring | Builder authors configurations; plugins contribute definitions; on the codebase side, the NL-First Workflow, NL skeletons and CCPP govern authored organization |
| Interpretation | Validator slices interpret codebase evidence; the Linguistic Foundation resolves lexical identity; the Engine and Builder resolve references by scope (inner → outer); the Documentation Engine interprets queries |
| Validation | Validator evaluates codebase organization; Engine evaluates configuration validity on IR before export; Builder enforces authoring constraints (draft, strict and import modes) |
| Execution | Engine runs configurations; runtime adapters bind IR to executable behavior |
| Persistence | Database stores domains, artifacts and knowledge; Engine stores IR; Documentation Engine stores documents and anchors |
| Representation | Exporters produce artifacts from IR; addressing profiles make representations addressable; Builder views present one manifest several ways |
| Retrieval | Documentation Engine governs document discovery; Database provides access to stored information |

The Validator and the Engine both validate, against different inputs and for different purposes. That is two responsibilities, not one shared between them (#222 DISC-08).

### 5.3 How capabilities cooperate

[Finding] A relationship between two capabilities can be described along several dimensions at once (#222 §7):

| Dimension | Question it answers |
|---|---|
| Conceptual cooperation | Do they work together toward some purpose? |
| Input | Can one supply input the other uses when present? |
| Dependency | Does one need the other: required, optional, or not at all? |
| Implementation contract | Is the boundary defined by a repository contract? |

These are not alternatives. One relationship can be cooperative, carry input, be optional and be governed by a contract all at once. Example: [Implemented] the Linguistic Foundation's lexical identities reach Tree as input through Naming's bridge, governed by the bridge contract, and Tree works without them when no profile is active (LF contract §8, §9.2).

Each capability is useful on its own:
- [Established] Structural Addressing does not own meaning (shared contract §10).
- [Established] The Linguistic Foundation resolves the lexical identity of word forms, whatever supplies them (LF contract §2).
- [Intent] Relationships reference persistent identities rather than positional addresses (Interface cross-concern links; Database cross-domain links).

**Controlled coupling, not dependency-free design.** [Model] Independent ownership and extraction do not require a capability to have no dependencies. They require explicit, bounded, directionally appropriate dependencies on independently reusable capabilities, through contracts. A dependency on a reusable capability is different from a dependency on a whole product and its unrelated responsibilities. A future headless engine, for example, could reuse a capability developed in the Validator through an explicit contract without depending on the Validator product (Illustrative; no package architecture is proposed). [Established] CSCS states the same concern for code: prefer composition over cross-layer coupling, keep dependency direction one-way, avoid cycles (`CSCS.md` core rules 2–4).

### 5.4 Three flows

**Inspecting a codebase.**
1. [Implemented] Tree collects a repository's folders and files, and the `tree-codebase` profile addresses them (`A`, `A.C`, `A.C.1`, …).
2. [Implemented] Naming interprets each filename into semantic tokens, role and category under its registries.
3. [Implemented] With a language profile active, the Linguistic Foundation attaches lexical identities to Naming's tokens, and the bridge carries them to Tree (LF contract §8).
4. [Implemented] Tree interprets the addressed structure with Naming's evidence and reports findings. It uses lexeme comparison in one bounded place: `same-lexeme` extends positional lineage expression beside exact label equality, and ambiguous or unknown evidence never counts against anything (LF contract §9.2).
5. [Established] The contract labels the in-file profiles (`code-file`, `nl-document`) Proposed, and NL↔Code correspondence has defined boundaries but no implementation (Structural Addressing contract §5.2, §9).

**Authoring and exporting a configuration.**
1. [Intent] An author builds a configuration in the Builder: atoms cloned from templates, organized into Containers and Subcontainers, each concern attached to the same structure.
2. [Exploratory] The Engine validates the IR and exports code, writing boilerplate and metadata comments.
3. [Intent] The exported code is a codebase, so the Validator can inspect it without reading IR (Platform Export Compatibility Guardrail, Validator LD §4.5). This is the dogfooding loop (§9).

**Finding something.**
[Intent] "Structural Addressing makes occurrences precisely locatable. Indexing and retrieval make them searchable. Linguistic and semantic capabilities help determine relevance" (Vision §7). Each contributes its own responsibility; the index is a projection of the others.

## 6. Modularity and extraction

- [Intent] Capabilities live in separate repositories with declared scope; plugins in their own repositories, with core and community distinguished and versions locked (Plugins).
- [Intent] The Database is modular through optional features and governed through panels (Database).
- [Intent] Validator suite concepts stay separable so the suite can later serve other slices, plugins, hosts, documentation-engine checks and headless-engine validation (Validator LD, opening model).
- [Established] The Validator was extracted from the React app for independent ownership (`README.md`). [Implemented] The React App's documentation core was likewise extracted into the `@calculogic/doc-engine` package within that repository (`calculogic-doc-engine/README.md`, at `d955ca3`).
- [Decided] Extraction of Calculogic Architecture's documents is deferred until justified; they can move as a set later without re-deciding meaning (O1/O2, adopting the #218 proposal §3, §9).
- [Intent] "Whether any particular mechanism should be extracted remains a decision for an actual consumer and verified integration requirements" (Vision §10).

[Model] Modularity is what the independence in §5.3 is for. A capability that is useful on its own, with explicit and bounded dependencies, can be maintained, versioned and extracted on its own.

## 7. Concrete examples

### 7.1 A codebase script, understood at several levels

The script `scripts/sync-mediapipe-wasm.mjs` in Calculogic MotionLab copies MediaPipe's WebAssembly runtime into `public/` so the app can serve it locally. #221 used it as the reference scenario. This section follows it through the foundations.

**What is measured.** [Implemented] Under the `tree-codebase` producer, MotionLab's tracked files at `202447b` address from the repository root `A`: `scripts` is `A.C`, the script is `A.C.1`, `package.json` is `A.8`, and `src/perception/providers/mediapipe/visionRuntime.ts` is `A.D.F.B.A.3` (#221 §2, §5, **measured**). That is everything the current producer contributes: it locates files and folders.

**Its internal organization** (Illustrative; the owner's reading in #221 §2). Continuing the address into the file:

```text
A.C.1      sync-mediapipe-wasm.mjs
A.C.1.a    importing what it needs
A.C.1.a.1    filesystem operations  (cpSync, mkdirSync from node:fs)
A.C.1.a.2    path operations        (dirname, join from node:path)
A.C.1.a.3    URL conversion         (fileURLToPath from node:url)
A.C.1.b    resolving file paths
A.C.1.b.1    repository root
A.C.1.b.2    source directory       (from: node_modules/@mediapipe/tasks-vision/wasm)
A.C.1.b.3    destination directory  (to: public/mediapipe-wasm)
A.C.1.c    performing the operation
A.C.1.c.1    create the destination directory
A.C.1.c.2    copy the files
A.C.1.c.3    report completion
```

The lowercase segments are `Illustrative`. Their meaning, counting and serialization are Structural Addressing's deferred decisions D1–D3, and no in-file profile is implemented. Each group (`a`, `b`, `c`) is a semantic encapsulation; each numbered entry is treated as atomic at this level.

**Knowledge about one atom.** [Finding] For `A.C.1.c.2`, "copy the files", several independently owned kinds of knowledge apply (#221 §13):

| Kind of knowledge | For this atom | Who holds it |
|---|---|---|
| Semantic responsibility | Copy filesystem resources | A reusable definition (catalog or plugin); authority unresolved |
| Configurable option and its meaning | `recursive: true` copies a directory with its contents | Defined upstream by Node's `node:fs` documentation; not yet modeled within Calculogic |
| Language construct | A function call | The language (upstream) |
| API | `cpSync` from `node:fs` | The API (upstream). A language can offer several APIs or implementations of related behavior (`node:fs` alone has `cpSync`, `cp` and `copyFileSync`); Python's `shutil.copytree` is related but not equivalent (#221 §12) |
| Natural-language description | "Copy the wasm runtime into `public/`" | NL documentation, under terminology scoping |
| Words | "copy", "files" as lexemes | Linguistic Foundation |
| Position | `A.C.1.c.2` | Structural Addressing |

**Relationships inside the file.** [Finding] `cpSync`'s callee relates to the `node:fs` import (`a.1`); its first argument relates to `from` (`b.2`); its second to `to` (`b.3`) (#221 §5). Relationships can attach below the level of a statement.

**Relationships beyond the file.** [Finding] (#221 §5)

| Endpoint | Relationship | Addressed today |
|---|---|---|
| `package.json` | Runs the script before `dev` and `build` (`predev`, `prebuild`) | `A.8` |
| `visionRuntime.ts` | Loads the copied files at runtime (`${BASE_URL}mediapipe-wasm`) | `A.D.F.B.A.3` |
| `public/mediapipe-wasm/` | The script's generated output | No: git-ignored |
| `node_modules/@mediapipe/tasks-vision/wasm` | The script's source | No: installed, outside the tracked tree |
| `node:fs`, `node:path`, `node:url` | Imported platform modules | No: outside the repository |

**Order at several layers.** [Finding] The npm lifecycle runs the script before the dev server; the file creates the directory before copying; the runtime needs the files before loading them. Each layer's order has its own authority: npm, the code, the API (#221 §5).

**What the script does, what the API requires, and what the application needs.** [Finding] The directory-then-copy order shows why these must stay separate (#209 stage 3 §7, stage 4 §6.3; #221 §5, §12):

| Layer | What is known | Origin (§3.9) |
|---|---|---|
| The script's explicit organization | It calls `mkdirSync(to, { recursive: true })`, then `cpSync(from, to, { recursive: true })`. That is its source order | Derived from the code |
| API behavior | Observed on Node 22.23.5: recursive `cpSync` created a missing nested destination by itself. Node's documented API contract was not checked | Experiment, version-scoped |
| Semantic necessity | Under that observation, the `mkdirSync` call is not required by `cpSync` and may be redundant. The order is the script's choice, not an API prerequisite | Interpreted through API knowledge |
| Application requirement | The runtime needs the copied files at `public/mediapipe-wasm` before `visionRuntime.ts` loads them | Derived from the two literals with Vite `public/` knowledge |

Whether `mkdirSync` must precede `cpSync` is a fact about `node:fs`, not about this script; authored once with its evidence and version scope, it would apply to every call site. The same sequence is not portable as a sequence: in Python, `os.makedirs` followed by `shutil.copytree` fails unless `dirs_exist_ok=True` (#221 §12). No change to the script is implied.

**How the foundations cooperate here** [Model]:

| Foundation | Contribution to understanding this script |
|---|---|
| Structural organization | Groups the statements into meaningful encapsulations: imports, paths, operations |
| Structural Addressing | Locates the file today, and could locate its parts at supported levels |
| Configurable definitions | Say what "copy files" is, generically, and which options it has |
| Semantic knowledge | Says what the operation does and what constrains it: whether the destination must already exist (not on the Node version tested), what `recursive` changes, and that the runtime depends on the result. Upstream documentation is the authority for API facts; Calculogic does not model them yet |
| Linguistic knowledge | Relates "copy" in names, comments and descriptions to one lexeme, so explanations and search line up |
| Relationships | Connect the script to the build tooling that runs it, the package it copies from, the artifact it generates, and the runtime code that consumes it |
| Validation | Evaluates applicable expectations against the available evidence, for example that the generated location the script writes matches the one the runtime reads |

**Why this matters** [Model; intended outcomes, not implemented capabilities]. Made explicit in this way, the same knowledge could support:
- **comprehension:** a developer or agent sees what the script is for, how it is organized and what depends on it, without reverse-engineering it;
- **bounded delegation:** a change to the script can be handed off with its relevant context (its encapsulation, its relationships, its constraints) instead of the whole repository;
- **impact analysis:** changing the destination path visibly affects `visionRuntime.ts` and the ignored output folder;
- **less repeated reasoning:** relationships recovered once are recorded with their evidence, instead of being rediscovered by every reader; facts that can be derived or interpreted (§3.9) need not be authored at all.

Of the knowledge in this section, the file and folder addresses are derived today; the script's file-level purpose is authored in its header; the internal grouping is the owner's illustrative reading, which a tool would have to infer or someone would have to declare; the API facts are interpreted through upstream knowledge or experiment. None of this is implemented beyond the repository-level addresses. No new addressing grammar or semantic mechanism is proposed here.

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

Compared with §7.1 [Model]: the Builder is meant to record explicitly what the Validator would have to recover. The Enneagram's configurations, owning concerns and links are stated by the author. For the script, some knowledge can be derived from code (imports, arguments, order), some interpreted through API knowledge, and some, such as its encapsulations, would have to be inferred or declared (§3.9). That is the difference in direction behind §2.4 and §9.

### 7.3 A configured option

See §3.7: one `h1` choice draws on a definition, upstream semantics, linguistic expression, configuration Knowledge and the configured value, each with its own owner. §7.1 shows the same split for `cpSync`'s `recursive` option.

### 7.4 A plugin

[Exploratory] A Python plugin manifest declares (Plugins):
- `adapters`: Python implementations of existing agnostic types — new representations;
- `newAgnostics`, such as `logic.context_manager` and `logic.async_function` — new definitions within the existing Logic concern;
- `nonAgnostics`, such as `logic.decorator_stack` — constructs the plugin declares as language-specific.

[Intent] Where a construct nests in some languages and not others, the agnostic classification uses the most restrictive interpretation, with target-specific variants (Plugins, portability).

## 8. Extensibility

| Axis | How it extends | Support |
|---|---|---|
| Natural languages | Language profiles | [Implemented] `english` |
| Programming languages | Adapters, new definitions, language-specific constructs | [Exploratory] |
| Representations and mediums | Addressing profiles; exporters; Builder views | [Implemented] `tree-codebase`; other profiles Proposed in the contract; exporters and views [Exploratory] |
| Domains | Database domains; concept domains; Knowledge scopes (`kb::<scope>::…`) | [Exploratory] |
| Contributed knowledge | Community contributions; nominated templates | [Exploratory] |
| Catalog growth | Core and extended tiers | [Exploratory] |
| Technology bindings | Per-binding ownership by responsibility | [Decided] O3, O4 |

[Finding] The five kinds of extension in §3.6 are independent possibilities. Which of them apply on a given axis, and in which combinations, depends on the capability and on evidence; the sources demonstrate some combinations and not others.

## 9. Development sequencing

- [Intent] The Validator is the early proving ground (Vision §1).
- [Intent] The codebase comes first because it is the harder environment: a codebase leaves relationships implicit, so they must be recovered. A builder "may eventually have an easier starting point because it can store many of those relationships explicitly" (Vision §10).
- [Intent] Transfer from the codebase to the platform is "a hypothesis, not a guarantee that all codebase reasoning will transfer unchanged" (Vision §10).
- [Intent] "Reusable evidence contracts may be more valuable than reusing every discovery algorithm." The Validator may infer a relationship from names, annotations and lineage; a builder may record it during authoring; if both supply compatible, source-attributed evidence, one reasoning capability could consume either (Vision §10).
- [Model] Compatible evidence contracts are therefore a promising transfer boundary, not the only one. Reuse of algorithms, registries, addressing, interpretation routines or other foundations stays possible where an actual consumer and verified integration requirements justify it. Whatever is reused carries the evidence discipline of §3.9.
- [Intent] The dogfooding loop: Builder → Engine and exporters → codebases → Validator → feedback (Vision §10). The Platform Export Compatibility Guardrail keeps the Validator from needing platform IR; importing IR is deferred (Validator LD §4.5).
- [Finding] Calculogic works in both directions: from authored organization to code (Builder, NL-first), and, as the Validator's intended direction, from code back to recovered organization. The investigations so far ran mostly in the second direction, by design (#221 §4.2).

## 10. Calculogic Architecture and the conventions

### 10.1 Decisions that frame the conventions

[Decided] Under O3, convention content is classified on independent dimensions: owner, responsibility, applicability, content type, authority relationship and declaration granularity. Technology bindings are owned by the responsibility they govern. Under O4, CCS content is recorded in three tiers: general principles, UI configurations, and the React and TypeScript binding. Calculogic Architecture owns the shared conceptual relationships between conventions and capabilities (#220 §3.5).

### 10.2 Each convention's role

| Convention | What it contributes |
|---|---|
| CCS | Separates responsibilities into concerns and hierarchical types; names the structural source |
| CSCS | Constrains coupling and the direction of dependencies between concerns and modules |
| General NL Skeletons | Expresses a configuration's authored organization and intent, section by section, in a stable template |
| NL-First Workflow | Puts that authored organization before code: NL first, then implementation |
| CCPP | Carries the authored organization and provenance into code as structured comments that mirror the NL skeleton |
| Deterministic Structural Addressing draft and the shared addressing contract | Make occurrences deterministically locatable, within declared profiles and scopes |
| File Naming Master List, with the Naming slice | Makes a file's role and semantic name explicit in its filename, and interprets it |
| Linguistic Foundation contract | Relates the words in names and text to shared lexical identities |
| Document Content Classification and Terminology Scoping | Mark how authoritative a statement is and which meaning a term has in which scope |

Each convention's own text governs its content.

### 10.3 How they cooperate around one configuration

[Model] Follow one configuration from intent to interpretation, using the React App's global header shell. [Implemented] At `d955ca3` it has an NL document (`doc/nl-shell/shell-globalHeader.md`) and concern files such as `src/components/GlobalHeaderShell/global-header-shell.build.tsx`, whose CCPP file header names its configuration (`shell-globalHeader`), its concern, its source NL document and its responsibility. The walkthrough generalizes from that example; it does not audit the shell's compliance.

1. **Intent and organization are written first.** Under the NL-First Workflow, the configuration starts as an NL document following the General NL Skeleton: what it is responsible for, which concerns it uses, its Containers, Subcontainers and Primitives in each concern, in authored order. This is the configuration's authored organization (§3.4), expressed in natural language.
2. **Responsibilities are separated.** CCS decides which concern each part belongs to — structure in Build, behavior in Logic, text in Knowledge, presentation in the style concerns — and Build is the structural source for this UI configuration.
3. **Coupling is constrained.** CSCS keeps each concern file focused and dependencies flowing one way, so the separation CCS describes holds in code.
4. **Files are named for what they are.** The File Naming Master List gives each concern file a semantic name and a role (`global-header-shell.build.tsx`, `global-header-shell.logic.ts`). The name and its placement supply evidence of the file's role, its concern and its semantic responsibility, and suggest possible relationships with similarly named files. They do not by themselves establish configuration membership: [Finding] in the Validator, physical placement does not decide membership, and a missing header establishes only that membership is not declared through that carrier (#209 stage 3 §4).
5. **Organization travels into code.** CCPP puts a file header and section headers in each concern file, keyed to the configuration and mirroring the NL skeleton's order and section numbers, with provenance pointing back to the NL document. The file header is where membership is explicitly declared; the NL document's assembly section can list participants that are not members. Membership, nesting and correspondence remain distinct (§3.5): a configuration key carries membership, not atomic correspondence or shared order (#221 §3.1).
6. **Occurrences become locatable.** Structural Addressing assigns each file and folder a deterministic address today; the draft grammar and Proposed in-file profiles describe how addresses could continue into the file.
7. **Names become interpretable.** [Implemented] The Naming slice reads each filename's semantic tokens and role; the Linguistic Foundation can relate their words to shared lexemes.
8. **Parts of the organization can be checked.** [Implemented] At `8283000`, Validator slices evaluate filenames (Naming) and repository structure (Tree) against applicable expectations, with attributed evidence. [Intent] No slice yet reads CCPP headers, NL documents, configuration membership or NL↔code correspondence; checking those is planned, not current.
9. **Meaning and scope stay explicit.** Document Content Classification marks which statements bind; Terminology Scoping keeps a term's meaning tied to its scope.

What this shows [Model]:
- **One organization, several expressions.** The NL document, the concern files, the CCPP comments, the filenames and the addresses all express parts of the same configuration's organization. Each convention owns one expression or one constraint; none owns the whole.
- **Knowledge that would otherwise stay implicit becomes explicit, and potentially checkable.** Without these conventions, the configuration's responsibilities, order and relationships would live only in its author's head. With them, a reader or an agent can find them, and a validator could check them as slices for them are built; today only the naming and structural parts are checked (step 8).
- **Cooperation, not a pipeline.** The steps describe how the conventions relate conceptually. They are not a required processing order and not a dependency graph: Naming works without CCPP comments, addresses exist without NL documents, and each convention is useful alone (§5.3).
- **The same pattern as the Builder.** In the Builder, the author states the configuration's organization directly (§7.2). In a codebase, the conventions are how that organization is stated and kept recoverable. This is the codebase side of §2.4.

Owner declarations, index changes and wording updates for these conventions are separately scoped follow-ups (#220 §8).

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

## 12. Calculogic Architecture's responsibilities in this document

[Model] Summarizing §1.4 and §10 for maintainers:

| Content | Owner | Status in this document |
|---|---|---|
| Shared conceptual definitions and relationships ([Model]) | Calculogic Architecture | Authoritative within O1–O3, adopted (#217 comment 7637098992) |
| Restated conventions ([Established]) | Each convention, until its owner declaration says otherwise | Reported |
| Capability contracts and behavior ([Established], [Implemented]) | Each capability | Reported; the capability governs |
| Owner intent and designs ([Intent], [Exploratory]) | The owner, in the living documents | Evidence; not requirements |
| Investigation findings ([Finding]) | The audits | Informative evidence |
| Decisions ([Decided]) | The owner, on #217 | Restated |

## 13. Open questions

This document references open questions; it does not resolve them.

| Area | Questions | Where tracked |
|---|---|---|
| Common patterns | Whether the principles of §4.1 warrant a named pattern or mechanism | #222 Q1 |
| Concern flow | Which §0 text is the reference; the three living-document preambles differ, and CCS differs from them | #222 Q2, DISC-02 |
| Knowledge | How the four uses relate; where option-level facts belong | #222 Q3, Q10, DISC-13 |
| Execution | Whether execution consumes IR, exported code, or both | #222 Q4, DISC-03 |
| Contributions | How contributions are governed into shared catalogs | #222 Q5; #221 §16 Q5; O10 |
| Evidence and ranking | How numeric confidence relates to attributed evidence | #222 Q6, DISC-09 |
| Determinism and ML | Whether determinism and the non-ML constraint are ecosystem-wide | #222 DISC-05 |
| Organizing structure | For configurations without Build, projects and documents | #220 §6 Q7; #222 Q7 |
| Order | Stored or derived per-concern sequences | #222 Q9 |
| Addressing | Staged addressing depths; in-file segments; cross-domain serialization and other deferred decisions | #222 Q8; Structural Addressing D1–D6 |
| Configuration | Configuration as Container, or holding Containers | #222 Q11, DISC-10 |
| Governance and versioning | O5–O11 | #217 |

## 14. Maintenance

[Decided] The owner adopted this maintenance approach (#217 comment 7637098992):
- **Who.** Calculogic Architecture owns the meaning; the Validator repository's maintainers provide its initial stewardship of the text. A change records whether it changes shared meaning or only explanatory wording.
- **When to revise.** When an owner decision adopts, changes or closes something this document cites; when a cited convention or capability contract changes; when implementation evidence changes; when the owner's living documents change in a way that affects an [Intent] or [Exploratory] statement; when an [Open] question is resolved; when an [Implemented] statement is re-verified at a new revision.
- **How.** One bounded change per pull request, with independent review. Cite sources at pinned revisions (§15). Preserve source authority, implementation maturity and unresolved questions: promoting a statement's tag, for example from [Intent] to [Established], requires the source that establishes it.
- **Location and role.** The `note` role and this initial location are accepted. This file sits with the general conventions, as the adopted P2 proposed ("alongside the general conventions"), without moving any existing document. Its filename role is `note` (`FileNamingMasterList-V1_1.md`): bounded explanatory documentation recording context and rationale, which matches its explanatory content. Its final place in the documentation index and folder layout, and any later change of role, remain separately scoped decisions, belonging to the separately scoped index, layout and documentation-organization slices (O3/O4 directions 3 and 6).
- **Distribution.** The package distribution remains unchanged: the `note` suffix keeps this file out of `@calculogic/validator` (`README.md`, "Packaged documentation"). Shipping it would be a separate distribution decision, because it cites audits and living documents the package does not contain.
- **Extraction.** Deferred until justified (O1/O2).

## 15. Sources and revisions

| Source | Revision reviewed |
|---|---|
| This repository: conventions, contracts, audits (#209, #218, #220, #221, #222), `README.md`, and the test suite behind [Implemented] Validator statements | `calculogic-validator` `8283000` (`main` after #222 merged) |
| O1/O2 and O3/O4 owner decisions | #217 comments 7608517570 and 7617416744 |
| Vision; Validator LD; Interface (Builder); Engine & API; Plugins & Adapters; Database; Documentation Engine living documents | `HCAToolkit/Calculogic-Living-Document` `2eeae0a`; sections and lines in #222 §2.2 |
| Calculogic MotionLab (§7.1) | `202447b`, as measured in #221 |
| Calculogic React App: `README.md`, `calculogic-doc-engine/README.md`, the global header shell's NL document and concern files (§2.2, §5.1, §6, §10.3) | `d955ca3` |

A statement's evidence holds at the revision listed. Later revisions of these sources are not implied to agree until the statement is re-verified.

## 16. Revision

- **Revision 1.** First version, proposed for independent review under O2.
- **Revision 2.** Responds to the independent review of `44eea3a`:
  - §2.4 adds the central synthesis: making implicit organization, meaning, relationships and reasoning explicit, inspectable, configurable and reusable, and why the capabilities are applications of compatible knowledge.
  - §7.1 follows the MotionLab script through its measured addresses, illustrative internal encapsulations, knowledge about one atom, relationships inside and beyond the file, ordering layers, cooperating foundations and intended benefits.
  - §10.3 follows one configuration through the conventions, as cooperation rather than a pipeline.
  - §1.2 recasts the tags as editorial aids, allows several per statement, separates implementation from contract and owner intent from authority, adds [Finding], and scopes the Current/Contract/Proposed/Deferred labels to the contracts that use them; §1.4 and §12 state what adoption would make authoritative.
  - §5.1 distinguishes the React App's UI prototype and `@calculogic/doc-engine` from the planned Builder and governed discovery ecosystem; §5.3 treats relation kinds as dimensions; §8 no longer applies all five kinds of extension to every axis; §3.9 separates determinism from the non-ML constraint; §15 pins every source revision.
- **Revision 3.** Responds to the independent review of `bca66b5`:
  - §7.1 separates the script's explicit `mkdirSync`-then-`cpSync` order from the API's behavior (observed on Node 22.23.5: recursive `cpSync` creates a missing destination; the documented contract was not checked), semantic necessity and the application's artifact requirement; removes "one representation per language"; distinguishes knowledge not yet modeled in Calculogic from authoritative upstream knowledge.
  - §2.4 and §3.9 distinguish explicitly authored, deterministically derived, interpreted, inferred and unresolved knowledge, without introducing an evidence classification contract; §2.4, §7.1 and §7.2 separate the Validator's implemented interpretation from its intended semantic and relationship recovery.
  - §10.3 states that naming and placement supply evidence of role, concern and possible relationships but do not establish configuration membership, keeps membership, nesting and correspondence distinct, and states which parts of the configuration's organization the Validator checks today.
  - §2.4, §5.2 and §9 qualify planned responsibilities so they do not read as implemented behavior.
- **Adoption.** Records the owner's adoption (#217 comment 7637098992) of the model reviewed at `d859888` and merged at `ce3afb3` (#223), and of its maintenance approach. Updates the header's status and classification, the [Model] row of §1.2, §1.4, §2.4, the Calculogic Architecture row of §5.1, the [Model] row of §12, and §14 from Draft-Assumption to [Decided]. No other content changes: intent, exploratory designs, illustrative examples and findings keep their classifications; the `note` role, location, package distribution and capability contracts are unchanged.
