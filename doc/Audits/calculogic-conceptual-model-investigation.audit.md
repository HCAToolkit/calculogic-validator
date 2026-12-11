# Calculogic Conceptual Model Investigation: living documents, foundations and cooperating responsibilities

## Summary

This audit is the investigation that comes before the O2 conceptual model. O2 (calculogic-validator#217, owner decision O1/O2) places the overarching Calculogic conceptual model under Calculogic Architecture, maintained as documentation in this repository. The O3/O4 decision asks for that model as "the next separately scoped proposal", synthesizing "the cooperating conventions and capabilities, grounded in the original architectural vision, relevant living documents and completed investigations".

This audit reads the seven owner living documents at a pinned revision, together with this repository's conventions, capability contracts, adopted decisions (O1–O4) and the #209 and #221 investigations. It records:
- the motivations and foundations the documents share;
- the principles that recur at different scales, kept apart from the mechanisms that realize them;
- how capabilities cooperate, kept apart from what each depends on;
- concrete Builder examples that connect the high-level statements to the problems Calculogic addresses;
- why development is sequenced the way it is;
- where the documents differ from each other or from this repository, and what kind of difference each is;
- what the O2 conceptual model has to cover.

**Status:**
- **Audit snapshot.** It changes no convention, contract, registry, runtime behavior, report shape, living document or consumer repository.
- **Findings** are Informative. **Questions** (§14) and the **coverage requirements** (§15) are Draft-Assumptions (`DocumentContentClassificationConvention-V1.md`).
- **This is not the conceptual model.** The maintained O2 model is a later artifact, reviewed separately. Nothing here adopts a term, structure, mechanism, dependency or ownership assignment.
- **Living-document content is cited, not adopted.** Each statement keeps the maturity its own document gives it ("established intent", "Deferred", "hypothesis", "MVP", "living draft", and so on). Repetition across documents is not treated as authority (§2.3).
- **Parallels are not equivalences.** Where this audit notes that two capabilities share a principle, it does not claim they share a mechanism, a contract or a dependency.
- **Differences are recorded, not reconciled (§13).** Their identifiers are `DISC-01` onward, so they cannot be confused with Structural Addressing's deferred decisions D1–D6.
- **Deferred decisions stay open.** D1–D6, O5–O11, question 7 of #220 §6 and the questions routed from #221 stay open.

**Main results:**
- **The documents share one founding idea (§4).** The Vision Summary states it most directly: "A composable ecosystem in which systems can be created, structured, executed, inspected, searched, related, validated, and explained through compatible models of identity, order, relationships, and meaning." The six agnostic concerns are framed as perspectives on a system, from Systems Theory, not as file types or tabs.
- **Shared principles recur across independently owned mechanisms (§5.1).** Shared knowledge is owned independently; its applicability can be constrained explicitly; consumers interpret it for their own responsibilities; new knowledge can be contributed without redefining existing knowledge. Language profiles, addressing profiles, plugin adapters, concept domains and technology bindings each reflect some of these principles. They are analogous, not equivalent: selecting from defined options is a different act from contributing a construct no foundation defined. Whether a common pattern or mechanism is warranted is open (Q1).
- **Four other principles recur across documents (§5.2–§5.5):**
  - identity is separate from position;
  - a derived view does not acquire authority over the source facts it projects, although it may own representation-specific information;
  - membership, nesting and correspondence are different relationships;
  - concern, hierarchical level, representation and language are independent axes.
- **Cooperation does not imply dependency (§7).** The documents describe capabilities that cooperate. Few required dependencies between them are established. Structural Addressing can locate occurrences without understanding their meaning; the Linguistic Foundation can define lexical identity without addressed occurrences. Independent ownership and extraction do not require the absence of dependencies: they require explicit, bounded, appropriately directed ones, on a reusable capability rather than on an entire product (§9).
- **Shared activities are not shared ownership (§6).** Several capabilities validate, interpret or retrieve, each with its own bounded responsibility: the Validator evaluates codebase organization, the Engine evaluates configuration validity on IR, the Builder enforces authoring constraints. Knowledge as a concern, linguistic knowledge, governed concepts and persisted domain knowledge are four related uses of knowledge, not four homes of one responsibility.
- **The Builder's own design shows the concepts working together (§8).** Generic atomic templates are cloned into domain-specific instances with lineage. Typed option sets back Mad-Lib sentences whose blanks map one to one to JSON fields. Cross-concern links are generated with an origin and stay reversible. The exporter writes structure that is never modeled as atoms. In the Enneagram project, every configuration is owned by one concern, and the same project is given as an NL view and a JSON view.
- **The sequencing rationale is explicit and conditional throughout (§10).** The codebase comes first because it is the harder environment. Transfer to the platform is "a hypothesis, not a guarantee". Compatible evidence contracts "may be more valuable" than reused discovery algorithms; they are a promising transfer boundary, not an exclusive mechanism.
- **Thirteen differences are recorded and classified (§13).** Some are contradictions, such as the copied "Repository: Interface" scope declarations and the three differing living-document Universal Foundation §0 preambles despite their own alignment clause. Others are scope differences, terminology differences, unresolved alternatives or differences between intent and implementation, and may coexist. Terminology differences are recorded with their scope and perspective; they do not presume that every concept needs one universal term.

## 1. Context and authority

| Source | Role in this audit | Authority |
|---|---|---|
| O1/O2 (#217 comment 7608517570) | Calculogic Architecture owns the shared conceptual model; O2 keeps it in this repository initially | Adopted owner decision |
| O3/O4 (#217 comment 7617416744) | Classification dimensions (owner, responsibility, applicability, content type, authority relationship, declaration granularity); Calculogic Architecture owns the relationships between conventions and capabilities without owning their contracts (#220 §3.5); asks for the O2 model next | Adopted owner decision |
| #209 investigation (stages 1–6 and synthesis) | Semantic organization findings, evidence model, representation granularity | Informative audit |
| #221 (`coordinated-organization-clarification.audit.md`) | Two ordering layers, the four scopes, content dimensions, four kinds of contribution, organizing structure per responsibility (candidate) | Informative audit |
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
| **Interface** | `Interface (Builder) Living Doc - Calculogic  (1).md` | 6,921 | Universal Foundation §0 (incl. §0.6); Codebase-Mapped Configuration Hierarchy (388–421); "What is Calculogic" (553–600); **Programming Primitives & Constructs Specification (957–1260)**; **MVP Atomic Catalog V1.0.0 (1536–1998)**; **JSON Rules & Structural Requirements (1999–2315)**; **Linking, Hierarchy, and Conflict Resolution (2316–2482)**; UI/UX summary passages on Mad-Lib editing views and templates (2483–2780); **MVP Enneagram Goal: NL view (5125–5816)** and **JSON view (5817 onward)**, read through representative configurations | Mixed: "Finalized" configuration architecture, "established intent", "Deferred", "Normative" entity definitions, "Living draft" JSON rules, MVP catalogs; consolidates former separate documents |
| **Engine** | `Engine & API Living Doc - Calculogic  (1).md` | 1,307 | §0, §1 scope (83), §11 Foundational Consistency (442), document boundaries (469), engine overview phases (≈495–760), core pipeline (1190) | Planning; phased |
| **Plugins** | `Plugins & Adapters Living Doc - Calculogic  (1).md` | 1,018 | §0, §1 scope (83), vocabulary, plugin outline (486–500), Repository Responsibilities (532), Python manifest (≈740–790), nesting and portability (≈800–860), single-concept summary (981) | Planning; illustrative manifests |
| **Doc Engine** | `Calculogic Living Doc_ Documentation Engine + Governed Search Ecosystem (Non-AI) (1).md` | 583 | Purpose and constraints (1–60), data model (60–100), concept system (110–160), principles | Design document |
| **Database** | `Calculogic Database Living Document (1).md` | 707 | Purpose, data concepts, cross-domain links (158–168), search index (180–186), governance, modularity, closing (578–590) | v0.1 design |

**Coverage limits.** The documents were read by section, not line by line. The Interface sections in bold above were examined directly; the Enneagram views were read through representative configurations (Configurations 1, 2 and 8 in both views) and the full list of configurations. Validator LD content after line 6224 was not used, per the owner's note there. Sections not examined may hold further evidence, and the findings below could change in light of it.

### 2.3 Method

- **Synthesis, not summary.** The documents were read for the concepts they share and the relationships between them. Sections §4–§12 are organized by concept, not by document.
- **No exclusive ownership assumed.** A concept described in one capability's document was checked for appearances elsewhere before being associated with that capability.
- **Principles kept apart from mechanisms.** A shared principle is recorded as such; the mechanism each capability uses keeps its own owner and contract.
- **Cooperation kept apart from dependency (§7).**
- **Activities kept apart from responsibilities (§6),** using the O3 dimensions.
- **Six source layers kept apart** (§3): original and evolving intent; exploratory concepts and proposed designs; established conventions and contracts; implemented functionality; adopted owner decisions; unresolved questions.
- **No authority from repetition.** Several documents share copied preambles (DISC-01, DISC-02). Text that appears in four documents counts as one statement.
- **Differences recorded and classified as found (§13).**

## 3. Source layers

| Layer | Where it lives | Example | How this audit uses it |
|---|---|---|---|
| Original and evolving intent | Vision; Interface "What is Calculogic"; the Universal Foundation §0; Database closing principles | "deterministic encapsulation system"; Systems Theory framing | Grounds the motivation (§4). Not binding |
| Exploratory concepts and proposed designs | Validator LD §4.5–§4.6; Interface catalogs, JSON rules and linking; Engine phases; Plugins manifests; Doc Engine and Database data models | `newAgnostics` manifest field; manifestation linking; `cross_domain_links.confidence` | Evidence for principles, examples and open questions. Not binding |
| Established conventions and contracts | CCS, CSCS, CCPP, NL skeletons, Structural Addressing shared contract, Linguistic Foundation shared contract, bridge contracts | CCS hierarchical types; LF lexical identity | The repository's current authority, as each document classifies itself |
| Implemented functionality | Validator runtime: Naming, Tree, `tree-codebase` addressing producer, LF `english` profile | Tree S3.10 lexical evidence | Measured behavior. Narrower than the vision by design |
| Adopted owner decisions | O1–O4 on #217 | Calculogic Architecture owns the conceptual relationships | Binding scope for this audit |
| Unresolved questions | D1–D6, O5–O11, #220 §6 Q7, #221 §16, living-document "Deferred" items | "whether per-concern sequences are stored or derived" | Routed in §14, not resolved |

## 4. Original motivations and shared foundations

### 4.1 The founding statement

The Vision §13 states the central insight: "A composable ecosystem in which systems can be created, structured, executed, inspected, searched, related, validated, and explained through compatible models of identity, order, relationships, and meaning" (Vision line 468).

The verbs correspond to activities the other documents describe. "Primary" is the document that describes the activity most fully, not an owner.

| Verb | Primary document | Also present in |
|---|---|---|
| created, structured | Interface (Builder authoring) | Plugins (atom catalogs), Validator LD (registries) |
| executed | Engine (runtime) | Interface "What is Calculogic" (line 582), Plugins (runtime adapters) |
| inspected, validated | Validator LD, Vision | Engine (validation gate, scope safety), Interface (validation modes, authoring constraints) |
| searched | Doc Engine, Database | Vision §7 (search principle) |
| related | Database (`cross_domain_links`), Doc Engine (concept relations) | Interface (cross-concern links), Validator LD (bridges), #209 relationships audit |
| explained | Interface (teaching system), Vision §9 | Doc Engine (process discovery) |

The Vision says "compatible" models, not one shared model. The four nouns (identity, order, relationships, meaning) correspond to the four areas this repository has investigated: occurrence identity, ordering and addressing, relationships and evidence, and semantic organization (#209).

### 4.2 Systems Theory and concerns as perspectives

- Vision §5 ("The six agnostic concerns", lines 184–186) and §9 (line 306) trace the concerns to Systems Theory: Build, BuildStyle, Logic, Knowledge, Results and ResultsStyle are perspectives on any system, not file categories. [Owner intent]
- The Validator LD gives each core concern a system meaning: build → structure, logic → behavior, knowledge → reference, results → output, with the two style concerns as a presentation overlay. [Owner intent, Validator LD opening model]
- The Interface's Architectural Clarification §1 says the same from the authoring side: "The interface exposes an appropriate perspective of the system. It does not define every underlying structural or semantic capability." Four tabs present six concerns; "These are two levels, not a contradiction" (Interface lines 392–395). [Established intent]
- The Programming Primitives invariant states the separation in the same terms: "Build defines what exists; View defines how it looks; Logic defines how it behaves; Knowledge defines what it knows; Results defines what it produces" (Interface ≈ line 1008). [Non-negotiable invariant in that document]
- The repository's `agnostic-core-meanings-and-style-inheritance.audit.md` already records the core meanings. The living documents add that the concerns are meant to apply beyond UI, to any system a plugin can describe.

### 4.3 Determinism and symbolic reasoning

- The Interface calls Calculogic "a deterministic encapsulation system" and a teaching system (line 553). [Owner intent]
- The Doc Engine's core constraint: "No LLMs, no embeddings/vector search, no machine learning required. Classical IR + rules only" (Doc Engine line 5). [Design constraint for that capability]
- Vision §9: "These capabilities could appear AI-like without requiring machine learning or generative AI" (line 324). [Owner intent, hedged]
- The Engine: "IR is the single source of truth, and exports are pure functions of IR" (Engine line 697). [Planning]
- The Interface: cross-concern link behavior "must be deterministic and traceable (origin, lineage)" (≈ line 1185). [Normative within that document]

Determinism is a shared foundation, stated as a constraint for the Doc Engine and as a design property elsewhere. It is not stated as an ecosystem-wide constraint, and the Database's storage design allows a vector column (DISC-05); §13 records why that may be a scope difference.

### 4.4 Evidence-driven development

- Vision §11 ("Vision-guided, evidence-driven progression") and §10 keep vision and evidence apart: the vision directs, evidence decides what is built.
- Vision §9 says reliable composition "requires well-defined, versioned evidence contracts, provenance, uncertainty handling, and safeguards against circular justification", and states an evidence-dependency invariant: within one evaluation, evidence and conclusions flow through declared, one-way dependencies (lines 330–332).
- This repository's conventions already work this way (Current/Contract/Proposed/Deferred labels; measured versus illustrative examples). The living documents state the same discipline as a philosophy to preserve.

## 5. Principles that recur at different scales

### 5.1 Shared principles and analogous mechanisms

Several capabilities share knowledge through a foundation, constrain where it applies, and let consumers use it. The mechanisms are independently owned and do different things.

| Capability | What is shared | How applicability is constrained | Who uses it | What contribution looks like | Source |
|---|---|---|---|---|---|
| Linguistic Foundation | Reusable option spaces and promoted option identities | Language profiles choose which options are supported ("English is a profile") | Slices use profile-resolved options | A profile supports options; new option identities are promoted | Validator LD §4.6, lines 4588, 4743; LF contract §5 |
| Structural Addressing | One addressing contract | Profiles define occurrence types, ordering authority and markers | Validator slices; Builder exports (future) | A new profile | Validator LD §4.5 (3938, 4467); shared contract |
| Plugins and adapters | Agnostic atom catalog and agnostic types | Adapters realize existing types per target; target variants; most-restrictive portability | Interface (`capabilities.ui`), Engine (`ir`, `adapters`) | `adapters` realize existing types; `newAgnostics` introduce types no catalog defined; `nonAgnostics` declare language-specific constructs | Plugins lines 490, 743, 770, 836 |
| Builder catalog | Atomic templates with typed props and option sets | Core/required versus extended/optional tiers, "turned on" as Calculogic matures | Configurations, through cloned instances | Templates are official, user-made, or nominated to become official | Interface 1536–1998, 2771–2773 |
| Doc Engine concept system | Governed concepts (`conceptId`, aliases, related concepts) | Domains and governance | Deterministic search and ranking | Governed additions to the concept system | Doc Engine lines 118–152 |
| Concern organization | Six agnostic concern meanings | Scoped technology bindings (React/TypeScript in CCS) | Configuration representations | A new binding for a language or medium | Universal Foundation §0; CCS; O4's three tiers |

**Principles the mechanisms share** (each mechanism reflects some, not necessarily all):
- shared knowledge is independently owned;
- applicability can be constrained explicitly;
- consumers interpret shared knowledge for their own responsibilities;
- new knowledge can be contributed without redefining existing knowledge.

**Where the mechanisms differ:**
- **Selecting is not introducing.** A language profile selects among options the foundation defines. A plugin's `newAgnostics` entry introduces a construct no foundation defined; a nominated user template may become official catalog content. The second kind of act changes what the shared knowledge is; the first does not.
- **Realizing is not interpreting.** An adapter realizes an existing agnostic type in a target language. An addressing profile defines how occurrences in one representation are counted and ordered. A Doc Engine domain scopes governed concepts. These have related purposes; they are not the same operation.
- **Vocabulary does not settle equivalence.** "Profile", "adapter", "target variant", "domain", "tier" and "binding" are separate terms in separate documents, and this audit does not treat them as synonyms.
- **Implementation status differs.** The repository implements two of these mechanisms (Structural Addressing profiles; Linguistic Foundation profiles). The others exist as designs.
- **O4 is consistent with the principles** (CCS's general principles, UI configurations and React/TypeScript binding separate shared knowledge from a constrained application of it). That consistency does not make O4 an instance of a common mechanism.

Whether these warrant a named common pattern, or a shared mechanism, is open (Q1). No common mechanism or implementation is proposed.

### 5.2 Identity is separate from position

- Interface Architectural Clarification §3: "Entities have persistent, namespaced IDs that survive moves. A structural position, such as a Validator-style address, is a separate, derived coordinate that changes when the entity moves" (line 416). [Established intent]
- Interface Programming Primitives §4: namespaced ID rules (`atom::`, `node::`, `ctr::`, `sub::`, `kb::`) with reserved prefixes and collision policies (≈ lines 1034–1050). [Normative within that document]
- Interface JSON Rules §2: cloned instances get a new ID and retain `originId` pointing to the template (≈ lines 2030–2050). [Living draft]
- Engine: namespaced IDs and `originId` cloning. [Planning]
- Doc Engine: stable `docId` plus `anchorId` (line 64). [Design]
- Validator LD Cross-Profile Clarification §4, "Kinds of identity" (line 4510). [Planning]
- Vision §3: "Structural identity and semantic correspondence should remain separate" (line 119).
- Repository: the Structural Addressing shared contract (`structural-addressing-shared-contract.spec.md`) keeps an occurrence's address apart from what it means or corresponds to.

Every document that discusses identity separates it from position. The documents differ on identifier vocabulary (DISC-04, DISC-07, DISC-11) but not on the principle.

### 5.3 Derived views do not acquire authority over their sources

- Vision §7: "Structural Addressing makes occurrences precisely locatable. Indexing and retrieval make them searchable. Linguistic and semantic capabilities help determine relevance" (line 262); the search index is a projection, not an authority (line 268).
- Interface §3: "Each concern view projects that one structure rather than owning an independent order" (line 414).
- Interface editing views: the Mad-Lib, guided-code and JSON views "are just lenses over the same JSON; switching views never diverges the data" (line 2759).
- Engine: exports are pure functions of IR (line 697).
- Validator LD: canonical truth versus derived views; policy truth versus observed evidence (opening model).

The principle holds at five scales: search over occurrences, concern views over a configuration, editing views over a manifest, exported code over IR, and reports over registries. It is about the source facts. A projection may still own information specific to its representation, such as a view's layout, an index's ranking data, an exporter's boilerplate (§8.5) or a report's presentation, without becoming the authority over what it projects.

### 5.4 Membership, nesting and correspondence are different relationships

- Vision §5, "Three relationships that must remain distinct" (line 177): configuration identity across concerns, nesting within one concern's representation, and correspondence between representations.
- Interface §3: "Configuration membership is an explicit relationship. Matching positions across files do not by themselves establish that elements belong to the same Configuration."
- Interface Linking: links "never create structure; they synchronize semantics across concerns" (line 1184), which keeps cross-concern correspondence apart from nesting.
- #221 §3 reaches the same result from the repository's side: a configuration id carries membership and does not establish atomic correspondence, shared order or nesting.

The owner's intent (Vision), the Builder design (Interface) and the repository investigation (#221) agree here. This is the strongest point of agreement across source layers found in this audit.

### 5.5 Independent axes

- Vision §5 keeps the concern axis independent of the representation axis (code, NL, JSON, documentation).
- CCS makes concern and hierarchical type independent axes ("you can have a Logic Container, a Build Primitive, a ResultsStyle Primitive", CCS line 26).
- Plugins nesting rules: the Container/Subcontainer distinction "applies across ALL concerns" and "is about encapsulation capability, not concern type" (Plugins ≈ line 536).

At least three axes are kept independent across the documents: concern, hierarchical level and representation. Language or medium is a fourth, constrained per capability (§5.1).

## 6. Activities and responsibilities

The approved plan names seven activities. Several capabilities perform each. Using the O3 dimensions, a shared **activity** is not a shared **responsibility**: each capability owns a bounded responsibility within the activity.

| Activity | Distinct responsibilities described (illustrative, by document) | Repository status |
|---|---|---|
| **Authoring** | Builder: authoring configurations as IR through the visual builder and synchronized views (Interface; "the Builder is the IR editor", Engine line 503). Plugins: contributing UI capabilities and atoms. Codebase authoring: NL-First Workflow, NL skeletons, CCPP | Conventions for codebase authoring. No Builder |
| **Interpretation** | Validator slices: interpreting codebase evidence (Validator LD). LF: resolving lexical identity under a profile. Engine and Builder: resolving references by scope (inner → outer → global Knowledge, Engine line 655; Interface resolution rules, line 1192). Doc Engine: deterministic query interpretation | Naming, Tree and LF implemented |
| **Validation** | Validator: evaluating codebase organization. Engine: evaluating configuration validity on IR before export ("IR validator", Engine line 503). Builder: enforcing authoring constraints through draft, strict and import modes (Interface ≈ line 1210) and tab rules | Validator implemented for codebases. No platform validation |
| **Execution** | Engine: running configurations (DISC-03 records two descriptions). Plugins: runtime adapters binding IR to executable behavior (≈ line 532) | None in this repository |
| **Persistence** | Database: domains, artifacts, knowledge and social data. Engine: IR storage. Doc Engine: documents and anchors | None |
| **Representation** | Exporters and export/codegen adapters: IR to artifacts. Structural Addressing profiles: representations as addressable forms. Builder editing views: the same manifest as Mad-Lib, guided code or JSON. Metadata emitted as comments | Addressing contract for `tree-codebase`; others Proposed |
| **Retrieval** | Doc Engine: governing document discovery. Database: access to stored information. Vision §7: addressing, indexing and linguistic relevance cooperating in search | None |

Findings:
- **Validation is several responsibilities.** The Validator evaluates codebase organization, the Engine evaluates IR, the Builder enforces authoring constraints. The Vision connects the first two through the dogfooding loop and the Platform Export Compatibility Guardrail: the Validator "must not need platform IR"; import is deferred (Validator LD line 4007). The responsibilities are distinct; DISC-08 records the shared vocabulary.
- **Scope is described by more than one capability.** The Engine's and the Builder's inner → outer resolution and #221's four scopes (counting, reference resolution, semantic encapsulation, correspondence) describe scope for execution, authoring and analysis respectively. The resolution chains correspond to #221's reference-resolution scope. That correspondence is conceptual; no shared mechanism is implied.
- **Four uses of knowledge.** Knowledge as a concern (what a configuration knows: "reusable data, lexicons, schemas, and constraint definitions", Interface line 2189); linguistic knowledge (LF); governed concepts and terminology (Doc Engine); persisted domain knowledge (Database). They are related and may cooperate. They are not four implementations of one responsibility. No document states how they relate (Q3).
- **Ordering has more than one source, at different layers.** The Builder's authored Build order (Interface lines 414, 1006), Structural Addressing's per-profile ordering authority (Validator LD 4492–4500, which names "Builder (future): the canonical authored sequence"), and CCS's NL-skeleton ordering. #221 §4 recorded two ordering layers; the living documents locate the authored layer in the Builder for the platform, as CCS does in the NL skeleton for the codebase.
- **The documents' own boundaries.** The Engine document states the division (line 469 onward): Interface = how authors build and what the editor guarantees; Engine/API = how the AST runs, stores and reports; Plugins = how third parties extend. The Validator, Doc Engine and Database documents are outside that statement.

## 7. Knowledge, structure, addressing, definitions and relationships: cooperation and dependency

The approved plan asks how these interact. The documents describe capabilities that cooperate. This section separates kinds of relation so that cooperation is not read as dependency.

**Relation kinds used here:**
- **Conceptual cooperation:** the documents describe the two working together for some purpose.
- **Applicable input:** one can supply input the other uses when present.
- **Required dependency:** one cannot do its job without the other. Recorded only where a source states it.
- **Optional dependency:** one can use the other but works without it.
- **Implementation contract:** a repository contract that defines the boundary.

| Area | What it provides | Can be used without | Documents |
|---|---|---|---|
| Structural organization | Containment and ordering (Collection → Project → Configuration → Container → Subcontainer → Atomic Component) | Concern organization: containment and ordering are defined per hierarchical level, and the concern is an independent axis (§5.5) | Interface 398–406, 957–1260; Plugins nesting rules; CCS |
| Structural Addressing | Position and location of occurrences, per profile | Linguistic or semantic meaning of what it locates | Validator LD §4.5; Vision §3; shared contract |
| Identity | Identification and continuity, independent of position | Positional addresses (§5.2) | Interface §3, 1030–1050, 2030–2050; Engine; Doc Engine |
| Configurable definitions | Atomic templates, typed props and option sets, agnostic types, plugin manifests, registries | Not established. A new definition (`newAgnostics`, e.g. `logic.context_manager`) still uses an existing concern (Logic); no cited source shows a definition that introduces or bypasses a concern category | Interface 1536–1998, 1999–2315; Plugins; Validator LD registries |
| Linguistic knowledge | Lexical identity and language options | Addressed occurrences: lexical identity can be defined and resolved for any word form | Validator LD §4.6; LF contract |
| Semantic definitions | Meaning, behavior and constraints | Natural-language expression: meaning can be defined structurally (Knowledge tables, constraint definitions) | Interface Knowledge tab rules (2189); Doc Engine; Database |
| Relationships | Membership, nesting, correspondence, cross-concern links, cross-domain links, bridges | Positional addresses: links in the Interface and Database designs use persistent IDs | Vision §5; Interface 1170–1190, 2316–2482; Database 158–168; #209 |

**Observed relations between areas** (relation kind in brackets):

| From | To | Relation | Basis |
|---|---|---|---|
| Occurrences located by another capability | Linguistic Foundation | [Applicable input] Word forms from located occurrences can be resolved; today Naming supplies the tokens of file and folder occurrences, attached through the occurrence identity tuple, not through Structural Addressing | LF contract §8; [Implementation contract] the Naming bridge contract §4.7, §6.4 |
| Linguistic knowledge | Semantic definitions | [Conceptual cooperation] Linguistic capabilities "help determine relevance" in retrieval | Vision line 262 |
| Identity | Relationships | [Applicable input] Links reference persistent IDs (`kb::…`, `atom::…`) | Interface 1136–1190; Database 158–168 |
| Structural organization | Structural Addressing | [Conceptual cooperation] Addressing describes positions within an organization; the Vision's staged depths follow the hierarchy | Vision §3; Interface 398–406 |
| Configurable definitions | Structural organization | [Conceptual cooperation] Definitions are placed within containers; containers establish scope for them | Interface 1053–1130 |
| Concern organization | Structural organization | [Conceptual cooperation] Each concern of a configuration references "the same container/component IDs" (Interface line 2149) | Interface JSON Rules §7 |
| Validator | Builder output | [Optional dependency, future] Exported code is codebase input; the guardrail keeps platform IR out of the Validator | Validator LD 4007; Vision §10 |

No required dependency between these areas is established by the documents examined. That is not a claim that they must stay free of dependencies. Independent usefulness (the Linguistic Foundation in an application that does not address structure; Structural Addressing without understanding meaning) is compatible with explicit, bounded dependencies where a consumer needs them. Application-specific composition happens through explicitly established relationships and contracts.

Further observations:
- **Vision §3's staged addressing depth parallels the Interface hierarchy.** "Between" (domain namespaces between file level and in-file) and "Future" (nested encapsulations, Builder atoms) parallel Project/Configuration and Container/Subcontainer/Atomic Component. Neither document draws the parallel.
- **The Interface maps the hierarchy to the codebase** (Configuration = related Containers across files and concerns; Container = top-level encapsulation within a file). #221's finding that a configuration spans files and concerns agrees.
- **The Vision's codebase ↔ platform mapping:** projects correspond to files plus their relationships; programming primitives correspond to plugin-provided atoms. The Plugins Python manifest and the Interface's Programming Primitives concept table (Primitive ↔ Atom, Construct ↔ Container, Inner Scope ↔ Subcontainer) illustrate the second half.

## 8. Concrete evidence from the Builder design

The Interface's Programming Primitives, MVP Atomic Catalog, JSON Rules, Linking and MVP Enneagram sections show how the high-level statements were meant to operate. All are design material at the maturity each section states.

### 8.1 Reusable definitions and configured instances

- **Templates are generic; instances carry domain meaning.** "Atomic Components are the smallest reusable building blocks. They contain no domain-specific meaning — only structure and behavior potential" (line 2010). A template "must be generic and reusable (e.g., a slider with min/max, but not what it measures)" and "must be defined once and cloned into Configurations" (line 2026).
- **Cloning keeps lineage.** A clone gets a new ID, keeps `originId` pointing to its `atomic::` template, and never reuses the template prefix (JSON Rules §2). An Atom instance records `"originId": "template::ui.slider@1.3.0"` with a version (≈ line 1070).
- **Configurations are templates too.** "All atomic components and Configurations exist as templates": official (read-only), user-made, or nominated to become official (line 2771–2773). Documentation clones with the configuration.

This is the definition/instance distinction in concrete form: identity of the definition (template ID, version), identity of the instance (clone ID), and a lineage relation between them.

### 8.2 Configurable properties and option meanings

- **Catalog entries declare typed props and option sets.** `ui.text.as` is an enum of `p`, `span`, `h1`–`h6`; `ui.button.variant` is `solid`, `ghost` or `link`; `ui.select.options` is a list of value/label pairs (lines 1612–1720).
- **Mad-Lib sentences are a view over those fields.** The Natural Language view shows "Human-readable sentences with blanks/dropdowns for any customizable part (labels, ranges, operators, conditions, colors). Every blank maps 1:1 to a JSON field" (lines 2749–2751), e.g. "Show a slider labeled [ ] with range [ ]–[ ]".
- **Options carry meaning beyond their value.** Choosing `h1` for `ui.text.as` changes heading level and document structure, not only a string; choosing a rating range changes what Logic can compute. The catalog records the option set; it does not record what each option means.
- **Several kinds of knowledge take part in one configured option,** each with its own owner (illustrative, using `ui.text.as = h1`):
  - the reusable definition declares the configurable property, its supported options and its constraints (the catalog);
  - the upstream language or technology defines what the option actually means (HTML defines a level-one heading);
  - linguistic knowledge supports the human-readable expression of the choice (the Mad-Lib sentence);
  - configuration Knowledge may supply domain-specific data or constraints;
  - the Builder presents the choice and records the configured value.
- **The Linguistic Foundation's option spaces are a parallel, not an owner.** Its "option spaces and promoted option identities" (Validator LD 4588) reflect related principles (§5.1) from the language side. That parallel does not make it the owner of programming-option semantics, and no expansion of its current contract is implied. How these kinds of knowledge cooperate, and where particular facts belong, is Q10.

### 8.3 Nested encapsulation and scope

- **Containers cannot nest in Containers; Subcontainers nest to any depth; Atoms are leaves** (Programming Primitives §1; Plugins nesting rules).
- **Containers establish lexical scope and bindings; Subcontainers inherit and may override** (§5.2–§5.3, ≈ lines 1080–1130). Rule inheritance applies container rules to children, with component overrides (Linking §3).
- **Generated structure inside authored structure.** "A lone atomic dropped directly onto the root canvas auto-wraps into a generated sub-container", stored as `"autoWrapped": true` (line 2386).

### 8.4 Cross-concern relationships and correspondence

- **Every concern references the same structure.** "Each tab references the same container/component IDs; they attach scoped data rather than duplicate structure" (line 2149). The per-configuration IR keys Build, BuildStyle, Logic, Knowledge, Results and ResultsStyle sections against the same IDs and anchors (≈ lines 1136–1168).
- **Manifestation linking.** Some properties in one concern manifest as artifacts in another: `required: true` in Build creates a validation rule in Logic; a Knowledge format declaration creates a Logic validator; deleting the linked rule clears the Build property (Linking §1). Links are bi-directional and record their origin (`"origin": "auto"`), with manual entries marked separately.
- **Authority under conflict.** "The Build tab is authoritative for structure." "If no Build data is present (e.g., for logic-only exports or external integrations), the Logic tab becomes the authoritative structural source" (lines 2360–2363). This matches CCS's fallback for the structural source, and is evidence for #221 §4.3's candidate (organizing structure per responsibility). It does not adopt it.

### 8.5 Authored versus generated structure

- **The exporter writes structure that is not modeled.** "These are not atoms. The engine just does them automatically based on file type": imports, component shells, module shells, CSS headers (lines 1540–1542).
- **Auto-manifested rules are generated but visible**, tagged "auto-linked", and manual rules take precedence (Linking §1).
- **Metadata becomes comments.** `meta.title`, `meta.description` and `meta.provenance` are rendered as inline comments at export (line 2658).

Three kinds of content therefore appear in exported code: authored content, generated content derived from authored content, and boilerplate the exporter always writes. #221's content dimensions (origin, role, counting eligibility) apply to all three; the Builder documents give concrete cases of each.

### 8.6 Extending definitions and introducing new ones

- **Catalog tiers.** The MVP catalog is the "Core / required" subset; extras (`ui.image`, `style.var`, `logic.route`, `kb.schema`, `kb.ref`, `system.anchor`, `system.doc-block`, …) are "Extended / optional", turned on "as Calculogic matures" (lines 1929–1998).
- **Cross-configuration and cross-project reuse** is a "Future Consideration": `dependencies` with `ref`, `usage` and `onConflict`, with future checks for cross-links, permissions, circular dependencies and broken references (JSON Rules §6, line 2119).
- **Knowledge references are namespaced and version-lockable** (`kb::<scope>::<type>::<key>`, `lockedVersion`; JSON Rules §4).
- **Plugins** add the cases of §5.1: realizing existing types, introducing new agnostic types, declaring language-specific constructs.

Mapped to #221 §7's four kinds of contribution, the cited evidence shows some, not all:
- **new representations:** adapters implementing existing constructs in another language;
- **new definitions:** `newAgnostics` (e.g. a context manager), catalog extras, nominated templates;
- **definition extensions:** catalog extras that add properties or options to existing definitions, in part;
- **new semantic knowledge:** Knowledge entries can carry it; the plugin manifest does not show it.

A fifth possibility, an extension to the organizational classifications themselves (a category the current concerns do not anticipate), is part of the owner's broader extensibility intent. None of the cited sources demonstrates it: `logic.context_manager` and `logic.async_function` are new definitions within the existing Logic concern. The four kinds above do not require the fifth. The documents do not describe how a contribution is governed into the shared catalog (Q5).

### 8.7 A whole project: the MVP Enneagram

- **Twenty configurations, each owned by one concern.** Configurations 1–7 are Build-owned (intro, five questions, calculate button); 8–9 Workflow-owned (engine, collapsible behavior); 10–17 Knowledge-owned (questions and cores, motivations, fears, desires, weaknesses, strengths, types, Jungian functions, intro copy); 18–20 Results-owned (header, summary, deep breakdown) (Interface 5125–5816).
- **Every configuration lists all six concerns,** with the owning concern populated and the others empty or referencing other configurations. `cfg-enneagramEngine` has empty Build and BuildStyle; `cfg-q-motivations` has Build, BuildStyle, Workflow and Knowledge references, and empty Results.
- **Configurations reference each other.** Questions reference `knowledge_questionsAndCores.Q1` and `knowledge_motivations.options`; the engine references the Knowledge configurations; a shared `blueWords` highlighter is used across questions (line 5253).
- **Nested encapsulation in practice.** `cfg-q-motivations` has a root, a prompt atom, and Subcontainers M1–M9, each with a checkbox, a rating dropdown and a label.
- **Two representations of one project.** The NL view and the JSON view describe the same twenty configurations; the JSON view states its "Concern key order: Build → BuildStyle → Workflow → Knowledge → Results → ResultsStyle" (line 5819) and gives each concern a `sequence`.

What the example shows:
- an organizing structure per configuration that follows its owning concern, in the same project — direct evidence bearing on #221 §4.3 and #220 §6 Q7, which stay open;
- configurations whose owning concern is not Build, so "Build order is canonical" cannot by itself order them;
- a project-level order that groups configurations by owning concern (Build, Workflow, Knowledge, Results), already noted in #221 §3.3;
- an NL representation and a JSON representation that correspond configuration by configuration, which is the correspondence problem in its authored form.

## 9. Modularity and independent repositories

- **Repository scope declarations.** The Interface, Engine and Plugins documents each begin with "§1 Repo Scope Declaration". The Engine and Plugins copies say "Repository: Interface" (line 83 in both). DISC-01.
- **§11 Foundational Consistency Clause** (Engine line 442): changes to the Universal Foundation §0 require alignment across repositories. The three living-document §0 preambles are not aligned with each other, and the repository's CCS differs from them as well (DISC-02).
- **Plugins in separate repositories.** "Repo Guidance: separate repos for plugins; core vs. community; version locks" (Plugins line 496). Distribution through a registry with semver and deprecation (line 498).
- **Database modularity.** Feature flags and optional modules; governance through panels; "Good faith is the first step" (Database lines 578–590).
- **Validator extraction path.** "Suite-level concepts should remain separable... so the validator can later support additional slices, plugins, hosts, doc-engine checks, and headless-engine validation" (Validator LD lines 25, 534).
- **Repository practice.** The Validator, MotionLab and React App are separate repositories today. O2 keeps the conceptual model here "initially", leaving room for extraction.

Modularity is a shared foundation in intent. The documents agree that capabilities live in separate repositories with declared scope. Independent ownership and extraction do not require a capability to be free of dependencies. They require controlled coupling: explicit, bounded, directionally appropriate dependencies on independently reusable capabilities, through contracts. A dependency on a reusable capability is different from a dependency on an entire product and its unrelated responsibilities. For example, a future headless engine could reuse a capability developed in the Validator through an explicit contract without depending on the Validator product (illustrative; no package architecture is proposed). CSCS's coupling and dependency-direction rules (`CSCS.md` core rules 2–4) express the same concern at the code level. The documents do not say which repository owns cross-repository concepts; O1/O2 answers that for the conceptual model only.

## 10. Development sequencing

| Statement | Source | Maturity |
|---|---|---|
| The Validator is the early proving ground | Vision §1 | Owner intent |
| The codebase comes first because it is the more difficult environment; a builder "may eventually have an easier starting point because it can store many of those relationships explicitly" | Vision §10, lines 334–344 | Owner reasoning |
| Transfer is "a hypothesis, not a guarantee that all codebase reasoning will transfer unchanged" | Vision line 346 | Explicit hypothesis |
| Transfer principle: "Reusable evidence contracts may be more valuable than reusing every discovery algorithm" | Vision line 348 | Owner reasoning, hedged |
| Keep observations and discovery distinct from accepted evidence, interpretation and conclusions, with provenance and uncertainty preserved; evidence contracts declare versions and how consumers handle unsupported versions | Vision line 350 | Owner direction |
| Reliable composition needs versioned evidence contracts, provenance, uncertainty handling and safeguards against circular justification | Vision lines 330–332 | Owner direction |
| Whether a mechanism is extracted "remains a decision for an actual consumer and verified integration requirements" | Vision line 350 | Owner direction |
| Dogfooding loop: Builder → Engine/Exporters → codebases → Validator → feedback | Vision §10 ("The dogfooding loop", line 352) | Owner intent |
| Platform Export Compatibility Guardrail: the Validator must not need platform IR; import is deferred | Validator LD line 4007 | Planning guardrail |
| Builder (future) is the canonical authored sequence | Validator LD line 4500 | Planning |

Findings:
- **Why the Validator precedes the headless engine.** The documents give the reason indirectly: codebases make relationships implicit, so recovering them is harder; reasoning proven there may transfer to an environment where the relationships are explicit. The Vision presents this as a hypothesis. No document gives a dated sequence for the Engine. Validator LD line 534 lists "headless-engine validation" as a future consumer.
- **Compatible evidence contracts are a promising transfer boundary, not the only one.** The Vision's example: the Validator may infer a relationship from names, annotations and lineage; a builder may record it during authoring; if both supply compatible, source-attributed evidence, a shared reasoning capability could consume it. The Vision does not rule out reusing algorithms, registries, addressing mechanisms, interpretation routines or other foundations. It leaves each extraction to an actual consumer and verified integration requirements. This fits the repository's existing separation of producers, bridge sections and consumers (`ValidatorBridgeContracts.md`), without making that separation the only path.
- **Evidence discipline travels with any transfer.** Versioning, provenance, uncertainty, independent testing and safeguards against circular justification are stated as conditions for reliable composition, whatever is reused.
- **The dogfooding loop makes the Validator a possible consumer of Builder output.** The Platform Export Guardrail keeps that optional: exported code must remain valid codebase input without the Validator reading IR.
- **#221 §4.2 recorded that the investigation ran one way** (code → recovered organization). The sequencing explains why: the codebase direction comes first by design. The model must still cover both directions (§15).

## 11. Extensibility across languages, mediums, domains and contributed knowledge

| Axis | Mechanism in the documents | Source | Repository status |
|---|---|---|---|
| Natural languages | Language profiles; "English is a profile" | Validator LD 4743; LF contract §5 | `english` profile Current |
| Programming languages | Adapters, `newAgnostics`, `nonAgnostics`; most-restrictive portability rule with target variants | Plugins 743–836 | None |
| Mediums and representations | Structural Addressing profiles; export/codegen adapters; Builder editing views | Validator LD §4.5; Plugins ≈532; Interface 2749–2759 | `tree-codebase` Current; others Proposed |
| Domains | Database domains; Doc Engine concept domains; Knowledge scopes (`kb::<scope>::…`) | Database ≈115; Doc Engine; Interface JSON Rules §4 | None |
| Contributed knowledge | Community artifacts and knowledge, panels, governance, cross-domain links; nominated templates | Database; Interface 2771–2773 | None |
| Catalog growth | Core and extended catalog tiers | Interface 1929–1998 | None |
| Technology bindings | CCS React/TypeScript tier | CCS; O4 | Established; binding ownership by responsibility (O3) |

The Plugins manifest bears on #221 §16 question 5 (definition namespace and extension): a plugin may implement existing agnostic types (`adapters`), propose new agnostic types (`newAgnostics`, e.g. `logic.context_manager`, `logic.async_function`), or declare language-specific constructs that are not agnostic (`nonAgnostics`, e.g. `logic.decorator_stack`). #221 §7 recorded four kinds of contribution: a new representation, a definition extension, a new definition, and new semantic knowledge. `adapters` corresponds to a new representation and `newAgnostics` to a new definition. `nonAgnostics` is a definition the plugin declares as language-specific, a case #221 does not name. The Builder's catalog tiers and nominated templates add definition extensions and new definitions from the authoring side (§8.6). How a contribution becomes part of the shared catalog is not described (Q5).

## 12. Relation to this repository's investigations and decisions

| Repository finding | Living-document evidence | Relation |
|---|---|---|
| #221 §3: configuration id carries membership, not correspondence | Vision §5 three relationships; Interface §3; links "never create structure" | Agrees |
| #221 §4: two ordering layers (authored organization, physical order) | Interface §3 and invariant 2 (authored Build order); Validator LD Cross-Profile ordering authority | Agrees; living documents locate the authored layer in the Builder |
| #221 §4.3: organizing structure per responsibility (candidate) | Linking: Build authoritative for structure, Logic authoritative when no Build data; Enneagram configurations owned by Build, Workflow, Knowledge or Results | Evidence consistent with the candidate; still open (#220 §6 Q7) |
| #221 §6: content dimensions (origin, role, counting eligibility) | Exporter auto-write layer; auto-manifested rules; auto-wrapped subcontainers; metadata as comments (§8.5) | Concrete cases of each origin |
| #221 §9: four scopes | Engine and Interface resolution chains (inner → outer → global) | Correspond to reference resolution; no shared mechanism implied |
| #221 §7, §12, §14: four kinds of contribution | Plugins manifest; Builder catalog tiers and template nomination | Illustrated in part (§8.6, §11) |
| #209: evidence model, source attribution | Vision transfer principle; evidence-dependency invariant | Agrees; Vision states it as an ecosystem principle |
| #209 representation granularity | Interface hierarchy table with codebase counterparts; Programming Primitives concept table | Adds a platform-side hierarchy the investigation did not have |
| LF contract (lexical identity) | Validator LD §4.6 option spaces and agnostic coordination concepts | Living document broader (DISC-06) |
| Structural Addressing shared contract (profiles) | Validator LD §4.5 profiles; Vision §3 staged depth | Agrees on structure; Vision's depth stages are not in the contract |
| O3: technology bindings owned by responsibility | Plugins: target implementations under capability adapters | Consistent |
| O3 classification dimensions | Activities versus responsibilities (§6) | Applied in this audit |
| O4: CCS three tiers | Shared principles of §5.1 | Consistent with the principles; not an instance of a common mechanism |
| #220 §3.5: Calculogic Architecture owns relationships between conventions and capabilities | No living document assigns that ownership | O1–O3 fill a gap the documents leave |

## 13. Differences between sources (recorded, not reconciled)

**Kinds of difference:**
- **Contradiction:** the sources cannot both hold as written.
- **Scope difference:** the sources describe different capabilities or scopes and may both hold.
- **Terminology difference:** the same concept, or closely related concepts, named differently.
- **Design evolution:** a later or earlier design state; which is current is not stated.
- **Unresolved alternative:** two designs that may be alternatives or complementary.
- **Intent versus implementation:** a living-document intent differs from what the repository implements or contracts.

Some differences carry more than one possible kind; each is recorded with every kind that fits, since choosing one would reconcile the sources.

| ID | Difference | Possible kinds | Sources | Effect on O2 |
|---|---|---|---|---|
| DISC-01 | Engine and Plugins documents both declare "Repository: Interface" in §1 and title §2 "General Concerns (Interface Repository)"; the preamble was copied | Contradiction | Engine line 83; Plugins line 83 | Repository scope of those documents cannot be taken from their own declarations |
| DISC-02 | The three living-document Universal Foundation §0 preambles differ from each other, and from the repository's CCS, which is compared with them but is not a §0 text: Interface §0.3 gives a linear flow Build → BuildStyle → Logic → Knowledge → Results → ResultsStyle (line 43); Engine and Plugins give Build → (Style/Logic) → Results with "Knowledge informs all"; CCS has a different edge set; §0.1's canonical flow places Knowledge after Logic yet says it informs all; only Interface has §0.6 Spatial Synchronization (line 75). The §11 clause (Engine line 442) requires multi-repo alignment | Among the three preambles: contradiction (against the §11 clause), possibly design evolution. Against CCS: intent versus convention, or scope difference | Interface, Engine, Plugins §0; CCS | The concern flow the model inherits is not settled |
| DISC-03 | Runtime model: "a sandboxed JavaScript environment that runs the exported code" versus an engine that validates and interprets IR, with exports as pure functions of IR | Unresolved alternative (alternative or complementary execution paths); possibly design evolution | Interface line 582; Engine lines 503, 697; Plugins runtime adapters | Whether execution consumes IR, exports, or both is open |
| DISC-04 | Document identifier: Doc Engine `docId`; the React App's documentation code uses `contentId` | Terminology difference, design evolution, or distinct identities | Doc Engine line 64; React App at `d955ca3` | Identifier vocabulary differs between design and implementation |
| DISC-05 | Search: Database `text_for_search (fulltext column / vector)`; Doc Engine forbids embeddings and vector search | Scope difference (storage capability versus one consumer's retrieval constraint); possibly contradiction if determinism is ecosystem-wide | Database line 185; Doc Engine lines 5, 53 | Whether determinism is an ecosystem constraint or a per-capability one is open |
| DISC-06 | Linguistic Foundation scope: living document describes reusable option spaces, profile-selected options and cautious agnostic coordination concepts (entity, action, containment, membership, hierarchy, composition, dependency, …); the repository contract is Stage 1 lexical identity | Intent versus implementation (intended future scope) | Validator LD §4.6 (4547–4760); LF contract §2 | The model must say whether the broader scope is a later stage or a separate capability |
| DISC-07 | Atom / Atomic Component / Primitive (CCS uses Primitive); `atomic::` template IDs (JSON Rules) versus `template::` origin IDs and `atom::` instance IDs (Programming Primitives) | Terminology difference; design evolution | Interface 1034–1070, 2010–2050; CCS | The model must record which terms are scoped to which perspective or capability (`TerminologyScoping-Conventions-V1.md`). Different terms may be legitimate; universal one-term normalization or a new alias mechanism is not presumed |
| DISC-08 | "Engine = IR validator" and the Validator are both described as validating | Scope difference (distinct validation responsibilities, §6) | Engine line 503; Validator LD 4007; Vision §10 | The model must keep IR validation and codebase validation distinct |
| DISC-09 | Database relationships carry numeric `confidence (0–1)`; the repository's evidence model carries attributed evidence and resolution status | Scope difference (possibly discovery ranking versus validation evidence) | Database line 167; #209 | Whether and how the two relate is open (Q6) |
| DISC-10 | Configuration as a Container: "a Configuration is itself a top-level Container" (JSON Rules §3, line 2068; Enneagram configurations have `"type": "Container"`); versus `Configuration.sequence → Containers only` and "Containers cannot be nested in other Containers" (Plugins; Programming Primitives §1); versus a "Form Root Container" with Configurations as children (Linking §3 diagram) | Unresolved alternative; possibly perspectives, as the Interface's clarification suggests for "module", "component-like unit" and "top-level Container" (≈ line 410) | Interface 410, 979, 2068, 2370–2385, 5125–5135; Plugins ≈536 | The model must state the Configuration–Container relation or record it as open |
| DISC-11 | Configuration as "Module" (concept table, Plugins "Configuration (Module)") versus "Configuration is not like a module in programming. It's like a concern-separated component" (line 998) | Terminology difference; design evolution | Interface 979–998; Plugins | Same as DISC-07 |
| DISC-12 | "Workflow" versus "Logic": the Enneagram views and Plugins §0 say Workflow ("Logic (Workflow)"); the Engine §0, CCS and most Interface sections say Logic | Terminology difference | Interface 5125 onward, 5819; Plugins §0; Engine §0; CCS | Same as DISC-07 |
| DISC-13 | The Knowledge concern "holds reusable data, lexicons, schemas, and constraint definitions" (line 2189); lexical knowledge is also the Linguistic Foundation's subject | Scope difference (a configuration's knowledge versus a shared linguistic capability); relation unstated | Interface 2189; LF contract | Part of Q3 |

## 14. Open questions, routed

| # | Question | Route |
|---|---|---|
| Q1 | Do the shared principles of §5.1 warrant a named common pattern in the model, or a shared mechanism, or neither? How should the model distinguish selecting existing knowledge from contributing new knowledge? | O2 model proposal |
| Q2 | Which §0 text (DISC-02) is the reference for the concern flow, and who reconciles the others? | Owner; §11 clause |
| Q3 | How do Knowledge as a concern, linguistic knowledge, governed concepts and persisted domain knowledge relate (DISC-13)? | O2 model proposal; LF owner for DISC-06 |
| Q4 | Does execution consume IR, exported code, or both (DISC-03)? | Engine owner; not this repository |
| Q5 | How does a contribution (a `newAgnostics` entry, a nominated template, a catalog extra) become part of the shared catalog, and who governs it? | Plugins and Builder owners; relates to #221 §16 Q5 and O10 |
| Q6 | How do numeric confidence and attributed evidence relate (DISC-09)? | O2 model proposal; Database owner |
| Q7 | Organizing structure for configurations without Build, for projects and for documents (§8.4, §8.7) | Stays with #220 §6 Q7 |
| Q8 | Are Vision §3's staged addressing depths part of the Structural Addressing contract's roadmap? | Structural Addressing owner; D1–D6 stay open |
| Q9 | Stored or derived per-concern sequences | Stays Deferred (Interface §3); #221 routing |
| Q10 | How do reusable definition properties and constraints, upstream language or API semantics, linguistic expression, domain-specific Knowledge and configured values cooperate for a configurable option, and where does each particular fact belong (§8.2)? No single owner is presumed | O2 model proposal; catalog, LF and Builder owners for their own parts |
| Q11 | What is the Configuration–Container relation (DISC-10)? | Builder owner; O2 model records the answer or the open state |

## 15. What the O2 conceptual model must cover

These are coverage requirements drawn from the findings, not content for the model. [Draft-Assumption]

1. **Founding statement and source layers.** Start from the central insight (§4.1) and keep the six source layers (§3) visible, so intent, design, contract, implementation and decision are never merged.
2. **Concerns as perspectives** on any system, with the independent axes: concern, hierarchical level, representation, and language or medium (§4.2, §5.5).
3. **The encapsulation hierarchy** in both its platform and codebase forms (§7, §8.3), without choosing identifier formats (Deferred) or settling DISC-10.
4. **Shared principles, separately owned mechanisms** (§5.1). State the principles the capabilities share; keep each mechanism with its owner and contract; distinguish selecting or realizing existing knowledge from contributing new knowledge; keep Q1 open.
5. **The other recurring principles** (§5.2–§5.5): identity separate from position; projections without authority over their source facts, while owning representation-specific information; three distinct relationships; independent axes.
6. **Cooperation without universal dependency, and controlled coupling** (§7, §9). Describe how capabilities cooperate, naming the relation kind; record only the required dependencies a source establishes; preserve each capability's independent usefulness and extraction path. Allow explicit, bounded, directionally appropriate dependencies on reusable capabilities, and distinguish them from dependency on a whole product. This is a defining property of the model.
7. **Activities and responsibilities** (§6). Show each shared activity with the distinct, bounded responsibilities within it, using the O3 dimensions, including the separate validation responsibilities (DISC-08) and the four uses of knowledge.
8. **Concrete examples** (§8). Connect the high-level statements to the Builder's definitions and instances, option sets, nesting, cross-concern links, authored versus generated content, extension, and a whole project.
9. **Both directions** between authored organization and recovered organization (§10, #221 §4.2).
10. **Sequencing and transfer, conditional throughout** (§10): the codebase-first rationale as a hypothesis; compatible evidence contracts as a promising boundary; reuse of other foundations left to actual consumers and verified requirements; the evidence discipline; the guardrail; the dogfooding loop.
11. **Extensibility axes** (§11) and where each is implemented, proposed or only envisioned, distinguishing new representations, new definitions, definition extensions, new semantic knowledge and extensions to organizational classifications, and which of these current evidence demonstrates (§8.6).
12. **Cooperating knowledge for configurable options** (§8.2, Q10), without presuming one owner.
13. **Relationships between conventions and capabilities** (#220 §3.5, adopted under O3), without taking over capability contracts.
14. **Differences and open questions** carried forward by reference (§13, §14), with their kinds, not resolved inside the model. Terminology is recorded with its scope; legitimate differences in perspective are kept.

## 16. Non-goals

This audit does not:
- adopt, rename or reconcile any concept, term, flow or identifier;
- establish a dependency, a common mechanism or a new semantic ownership;
- modify a convention, contract, living document or consumer;
- propose an implementation, extraction, plugin contract, search design or runtime model;
- resolve D1–D6, O5–O11, #220 §6 Q7, #221 §16 or any Deferred living-document item;
- produce the O2 conceptual model.

## 17. Revision

- **Revision 1.** Initial investigation from the seven living documents at `2eeae0a`, with O1–O4, #209, #220 and #221.
- **Revision 2.** Responds to the independent review of `ce17e40`:
  - §5.1 separates shared principles from analogous, independently owned mechanisms, and distinguishes selecting existing knowledge from contributing new knowledge; Q1 stays open.
  - §7 replaces the "Depends on" column with relation kinds (conceptual cooperation, applicable input, required, optional, implementation contract) and records that no required dependency between the areas is established.
  - §6 distinguishes shared activities from distinct responsibilities, using the O3 dimensions, and records four uses of knowledge instead of "four homes".
  - §10 keeps the transfer rationale conditional throughout and does not rule out other reuse.
  - §13 classifies each difference by kind and renames the identifiers to `DISC-01` onward; DISC-09 to DISC-13 are new, including those found in the newly examined sections.
  - New §8 records direct examination of the Interface's Programming Primitives, MVP Atomic Catalog, JSON Rules, Linking and MVP Enneagram sections.
  - §2.2 records the added coverage and removes the earlier prediction about unexamined sections.
  - §14 adds Q10 and Q11; §15 carries the distinctions into the coverage requirements.
- **Revision 3.** Responds to the independent review of `c22da9d`:
  - §9 and the summary: independent ownership and extraction allow explicit, bounded, directionally appropriate dependencies; dependency on a reusable capability is distinguished from dependency on a whole product.
  - §7, §8.6 and §11: `newAgnostics` examples are new definitions within the existing Logic concern; five kinds of extension are distinguished, and the evidence is attributed only to the kinds it shows.
  - §8.2 and Q10: the kinds of knowledge in a configured option are distinguished, the Linguistic Foundation's option spaces are recorded as a parallel and not an owner, and Q10 asks how they cooperate.
  - §5.3: projections do not acquire authority over source facts but may own representation-specific information.
  - DISC-02 separates the three living-document §0 preambles from CCS; DISC-07 keeps terminology scoping instead of presuming normalization.
  - §15 carries these qualifications.
