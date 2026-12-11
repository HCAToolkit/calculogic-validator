# Coordinated Organization Clarification: addressing, concerns and authored structure

## Summary

This audit supplements the #209 investigation (stages 1–6 and the synthesis, `semantic-organization-investigation-synthesis.audit.md`). It responds to an owner clarification: CCS, CSCS, CCPP and Structural Addressing serve one system for organizing meaningful encapsulations across concerns, representations and levels of depth. The investigation examined them mostly one at a time.

For each point in the clarification, it records:
- what repository sources already establish;
- what the investigation underrepresented;
- which conclusions need a qualification.

**Status:**
- **Audit snapshot.** It changes no convention, contract, registry, runtime behavior, report shape or consumer repository.
- **Findings** are Informative. **Questions** (§16) are Draft-Assumptions (`DocumentContentClassificationConvention-V1.md`).
- **No new mechanisms.** It adopts no addressing grammar, correspondence algorithm, offset or namespace mechanism, plugin contract, exporter model or annotation requirement. Addresses quoted from the owner's examples are `Illustrative`.
- **Living-document ideas are cited, not adopted.** Statements from the Interface (Builder) Living Doc keep the doc's own maturity labels and are not decisions, directions or implemented behavior (§1).
- **Deferred decisions stay open.** D1–D6, O3–O11 and all #217 entries stay open. It records evidence for them.

**Main results:**
- **The owner's addressing model is already recorded, in the addressing documents rather than in the investigation's framing (§2).**
  - The draft grammar states "same foundation, different scope" across comments, NL, docs and future JSON or engine projections.
  - The intent note records one foundation across codebase, NL and Builder, and an address that continues from a file into its contents.
  - The shared contract keeps a file-anchored pair as a candidate form.

  Measured: the owner's `A.C.1` for `scripts/sync-mediapipe-wasm.mjs` is exactly the address the implemented `tree-codebase` producer assigns to that file in MotionLab. Stage 5 read the script only under the Proposed `code-file` profile, with neutral ordinals, and didn't connect it to that continuation.
- **Two cross-concern patterns appear in the conventions. They may describe different levels or representations rather than competing models (§3).**
  - Pattern A, in the draft grammar: one structure index shared across concerns, behind a fixed concern slot. Each concern's sequence has gaps where a structure has no content in that concern.
  - Pattern B, in CCPP and the NL skeleton: each concern numbered on its own, with the configuration id (`cfg-…`) on section headers and atomic comments.

  The owner's stated model is continuous sequences per concern, with correspondence and offsets derived. Its sequence shape matches Pattern B, and it needs a shared ordered organization to derive from. Fixed concern slots in a configuration record, continuous sequences in each concern file, membership keys and the shared organization can coexist. A configuration id carries membership. It does not establish atomic correspondence, shared order or nested relationships. Choosing A or B does not resolve the correspondence problem.
- **The Interface (Builder) Living Doc holds ideas for that shared order, some labeled "established intent", none adopted; the repository's conventions state none of them (§3.3).**
  - Within a Configuration, the authored Build order is canonical, and each concern view "projects that one structure".
  - An entity's "relative position" must be identical in every tab where it appears.
  - Across a project, the MVP Enneagram example orders configurations by owning concern.
  - The doc explicitly defers "whether per-concern sequences are stored or derived", which is the owner's offset question.

  CCPP still requires section headers "in NL order", and no repository convention says what defines the order of configurations across a project.
- **"Build order is canonical" may express a broader candidate principle: each configuration has an organizing structure suited to its responsibility, and its other concerns correspond to it (§4.3).** CCS already makes Build the default structural source "for any UI configuration", with a fallback to the highest present non-style concern. That is evidence for the principle, not an adoption of it. Configurations without Build, project-level organization and documents stay open.
- **Stage 5's "source order stays the addressing authority" holds within the `code-file` profile, and needs a scope qualification (§4).** It is that profile's ordering authority for physical occurrences. It is not the authority over how a configuration is organized: CCS already names the NL skeleton as the ordering source, and authored organization exists before generated code. At least two ordering layers are in play. The relation between them is ordering coherence under contract §9.
- **The investigation followed one direction: from existing code to recovered organization (§4.2).** Stage 1–2 chose this deliberately, so that code-to-JSON wouldn't dictate the model. The owner's architecture also runs the other way: definitions are authored and organized first, then expressed as code, JSON and documents. The model has to support both directions. That is a qualification of scope, not a reversal of findings.
- **Hierarchy and graph coexist, and relationship endpoints don't all sit in one addressed snapshot (§5).** In MotionLab, the script, `package.json` and the runtime consumer are tracked occurrences (`A.C.1`, `A.8`, `A.D.F.B.A.3`). The generated `public/mediapipe-wasm` is git-ignored and has no occurrence, and the package files sit in `node_modules`. Relationships can also attach below statement level, for example to one argument of `cpSync`. Stage 5 recorded argument-level reference evidence, but not where a relationship belongs as an organizing question.
- **What counts in a sequence, and what is carried alongside it, is undecided in the repository (§6).** Content between counted items varies along independent dimensions: its origin (authored, supplied by a definition, generated by a representation, derived), its role (atomic component, auxiliary content, relationship information) and whether it is counted. An exporter-generated comment is both generated and auxiliary. The living doc settles one case for its MVP: exporter auto-writes "are not atoms". No repository source classifies the rest.
- **The catalog ids in use have no established canonical vocabulary. Extensibility is owner intent, not demonstrated catalog governance (§7).** The React App's atomic comments use 94 distinct `Catalog:` ids across 27 namespace prefixes, with no declared vocabulary. Only two of them (`layout.group`, `layout.stack`) are among the living doc's 22 MVP core ids. The living doc reserves a `plugin::` ID prefix and describes plugin-registered atomic templates. A plugin may add a representation, extend a definition, add a definition, or add semantic knowledge the catalog did not anticipate. The Linguistic Foundation and the addressing profiles are precedents for a shared model whose content is contributed by profiles. A definition namespace, an occurrence address and a relationship are three different things.
- **Counting per parent bounds how far renumbering reaches. It does not establish correspondence (§9).** On the reference script, inserting an import moves 8 of 9 positions under one flat counter and 2 of 9 under the owner's per-configuration nesting. Counting scope, reference-resolution scope, semantic encapsulation and correspondence scope are different things. Nesting is one candidate contributor to the scoped reasoning the owner described, not the solution. In a nested example with differences above and below an occurrence, matching child ordinals do not show matching parents or matching components.
- **Addressing depth is chosen per application (§10).** MotionLab, the Validator and React App sources, the Builder and the Doc Engine each need different depths of the same organization.
- **Formatting styles are marker strategies, and the Doc Engine keeps identity, hierarchy and links apart without positions (§11).** `I. / A. / i. / •` render ordinals per level, as contract §6 defines markers. The React App's Doc Engine has namespaced `contentId`s, heading-level `anchorId`s, parent and child ids, and typed links, but no positional address. That is the `nl-document` gap (D2).
- **Option shape is recorded; option meaning is not (§12).** The living doc's MVP catalog types each property and its allowed values. Nothing records what each choice means or changes, its constraints, nested expressions or relationships between options. Measured: Node's `cpSync` and Python's `copytree` share an intent but differ in options and in whether "create the folder, then copy" works. Shared intent does not establish equivalent semantics or require one shared definition. One definition with per-language representations is one possibility. Separate definitions and new semantic knowledge are others.
- **Meaning, terminology, expression and position have different owners, and they have to cooperate (§13).** The Linguistic Foundation already stands apart from Naming, and owns natural-language lexical identity, not the meaning of programming constructs. Lexical identity, terminology scoping, language constructs, upstream API semantics, configurable definitions, NL descriptions and occurrence positions connect through explicit references, without any one owning the others.
- **The Builder, plugins, export and Headless Engine draw on the same foundations (§14).** In the living doc, export generates comments from `meta` and `lineage`; CCPP asks developers to write them. These are the two directions of one concept.
- **Several inputs a bounded delegated task needs are supported by implemented deterministic capabilities (§15):** a file's location, role and placement. Ownership boundaries are recorded in authored prose (`AGENTS.md`), not derived. Membership, dependents, documentation correspondence and cross-concern counterparts are prose or future. Existing foundation questions explain several of delegation's needs. Whether those foundations suffice is unverified.
- **The pieces exist, but no document states how they compose (§8).** This is the synthesis gap the owner identified. It falls under O2 (adopted: the overarching conceptual model belongs to Calculogic Architecture) and O8 (owner of the shared explanation of the reference scenario).

## 1. Sources, revisions and method

| Source | Revision | Use |
|---|---|---|
| `doc/ConventionRoutines/DeterministicStructuralAddressingSpec-Draft.md` | `896ac82` | Host and concern-slot grammar; "same foundation, different scope" (§3.9) |
| `doc/ValidatorSpecs/structural-addressing-shared-contract.spec.md` | `896ac82` | Profiles, domains, identity kinds, NL↔Code checks, D1–D6 |
| `doc/ValidatorSpecs/cross-cutting/structural-addressing-intent-and-reconciliation.note.md` | `896ac82` | Intended shared foundation; continuation into file contents; conceptual scopes |
| `CCS.md`, `CSCS.md`, `CCPP.md`, `General-NL-Skeletons.md` | `896ac82` | Concern model, separation rules, comment protocol, skeleton numbering |
| `doc/ValidatorSpecs/linguistic-foundation-shared-contract.spec.md` | `896ac82` | Precedent: shared model with profile-owned content |
| Stage 1–6 audits and the synthesis | `896ac82` | The conclusions examined |
| HCAToolkit/calculogic-motionlab, tracked files | `202447b` | Reference script; `tree-codebase` addresses |
| HCAToolkit/Calculogic_React_App `src/`, `doc/Architecture/ConfigurationArchitectureSummary.md` | `d955ca3` | `Catalog:` ids in practice; historical configuration and Mad Lib model |
| Owner clarification relayed with the #220 review (2026-12-11) | — | The owner's model, examples and corrections [Owner] |
| Reviewer's summary of an earlier owner discussion (5 November), quoted in that relay | summary only | The owner connected CCPP's addressing foundations to folders, files, headings, encapsulations and nested atomic components, and compared them to the Builder's collections, projects and configurations [Owner, as summarized] |
| "Interface (Builder) Living Doc – Calculogic", 192-page export supplied by the owner (2026-12-11) | as supplied | The intended Builder model: Universal Foundation §0.6; Configuration Architecture §2.1; Architectural Clarification (October 2026) §2–§3; JSON Prototyping Kit §2, §3, §7; Programming Primitives & Constructs §1, §2, §4, §6–§8; MVP Atomic Catalog V1.0.0 §1–§3; MVP Enneagram Goal, NL and JSON views [Owner] |

**Classification of the living doc.** HCAToolkit's organization profile (`HCAToolkit/.github`, `profile/README.md` at `fb9b5ee`) defines living documents. They "bring together evolving ideas, conceptual models, and research, alongside more developed design notes and specifications". They retain ideas that are relevant, might become useful or "are still uncertain". "An idea appearing in a living document is not necessarily an active direction, an approved decision, or an implemented feature."

The shared contract (§3.2) likewise treats the living documents as "context, not repository authority", and they never override a repository specification. This audit therefore:
- cites each statement with the maturity the doc itself gives it: "established intent", "Deferred", "Finalized", "Potentially for later", an MVP example, or unlabeled;
- marks every such citation [Owner, living doc], with section names and page numbers of the supplied export;
- treats none of them as adopted, current or binding.

Where a living-doc statement differs from a repository source or from the owner's later clarification, both are recorded and neither is chosen.

**Not available.**
- The 5 November discussion itself was not available. Its one-sentence summary was, and its content is already recorded in the intent note (§2) and used in §10–§11.
- The Vision document and the Validator living document are not in any examined repository and were not supplied. Nothing here depends on them beyond what the intent note and contract already record. If the owner supplies them, a targeted review of the sections on the original architectural motivation and on how the capabilities interact would follow, keeping their maturity labels.

Classifications follow the earlier audits: [Convention], [Implementation], [Owner], [Unresolved], [Target]. Method and commands are in §18.

## 2. What the repository already establishes about one organizing foundation

| Owner's point | Already recorded | Where |
|---|---|---|
| Addressing is one foundation applied in different mediums | "The deterministic sequence model is shared across: code comments (CCPP atomic annotations), NL skeleton references, docs/examples, future JSON/engine projections. Semantics are consistent, while storage and display context differ." | Draft §3.9 [Convention] |
| Codebase, NL and Builder use different portions of one hierarchy | Codebase: folders, files, headings, encapsulations. NL: document, headings, sections, nested content. Builder: tabs or containers, nested elements, Atomic Components | Intent note §3 [Draft-Assumption] |
| An address continues from repository structure into a file | "Continuing an address from a file into its contents … uppercase-and-number segments for repository structure and lowercase segments for internal structure. Those forms are candidates only." | Intent note §3; contract §7.3 pair `naming-projection.logic.mjs:C:A.B.1.a.a.a.1` and `…logic.md:NL:A.B.1.a.a.a.1` [Illustrative] |
| Collections, Projects and Configurations are levels of one hierarchy | A Collection, Project or Configuration "can be described by the levels it reaches"; membership "comes from explicit relationships" | Intent note §5 [Illustrative] |
| Code and documentation share coordinates | Distinct domains (`C:`, `NL:`) even when coordinates match; identical coordinates never establish correspondence by themselves | Contract §7.1, §7.3 [Contract] |

**Measured.** Under the implemented `tree-codebase` producer, MotionLab's tracked files at `202447b` address as follows. The repository root is `A`. Its folders are `bridge` `A.A`, `docs` `A.B`, `scripts` `A.C` and `src` `A.D`. Files are numbered per parent: `package.json` is `A.8` and `scripts/sync-mediapipe-wasm.mjs` is `A.C.1` [Implementation].

The owner's example is therefore the implemented repository profile continued into the file:
- `A.C.1`: the file;
- `A.C.1.a`–`c`: its three configurations;
- `A.C.1.a.1`–`3`, and so on: their atomic components.

This is the same pattern as the contract's candidate pair. The internal segments are `Illustrative`: their meaning, counting and serialization are D1–D3.

**Underrepresented.** Stage 5 §7 addressed the script as nine statements, with neutral ordinals under the Proposed `code-file` profile. It didn't connect the script to the continuation that the intent note and the contract already record. The owner's reading is configurations that contain atomic components inside an addressed file. It is a different structure from a flat statement list, though one that can be put in correspondence with it (§4).

## 3. Cross-concern correspondence: two existing patterns

### 3.1 The patterns in the conventions

| | Pattern A: shared structure index, fixed concern slot | Pattern B: per-concern sequences, keyed by configuration |
|---|---|---|
| Source | Draft §4.3, §7: `<Host>.<structure>.<concern>.<node…>`; concern slot `3`–`8` "is always a fixed positional slot" | NL skeleton: each concern section numbers its own atoms (`3.1` Containers, `3.2.n` Subcontainers, `3.3.n` Primitives; Logic `5.2.1`–`5.2.5`). CCPP §3.2: "Section headers for each configuration in NL order", each naming `cfg-id`. CCPP §3.3: each atomic comment names `cfg-id` |
| What corresponds across concerns | The structure index: `A.2.3` (Build) and `A.2.5` (Logic) belong to structure `2` | The configuration id: the Build and Logic section headers for `cfg-q-motivations` |
| Absent concern | No address exists for that slot; the structure index stays | No section header for that configuration in that concern file |
| Sequence per concern file | Has gaps where a structure lacks that concern | Continuous |
| Offsets | Don't arise | Arise between per-concern positions, and are explained by the shared key and order |

Classification: both are [Convention]. The draft grammar is authoritative within its closed scope (contract §7.4). CCPP governs bracket tokens. Their mapping is D2 [Unresolved].

**Not necessarily competing.** The two patterns are observed in different documents. They may describe different levels or representations of one organization rather than two answers to one question:

| Level | What it holds | Pattern it resembles |
|---|---|---|
| Project organization | Ordered configurations, each with its responsibility and the concerns it uses | Neither: no repository convention defines it (§3.2) |
| A configuration's record | Every concern present at a fixed position, populated or empty (the living doc's MVP JSON, §3.3) | A |
| A concern file or tab | A continuous sequence of that concern's occurrences | B |
| Correspondence knowledge | Membership, relative order, scope, references, absent concerns, relationships | Neither alone |

A configuration id carries membership. It doesn't establish which nested component in one concern corresponds to which in another, what order they share, or how nested parts relate. So choosing Pattern A or Pattern B does not settle correspondence [Unresolved]. The rest of this audit uses "pattern" for both.

### 3.2 The owner's model against the two

The owner's correction: sequences don't skip letters or numbers because something is absent. Each concern keeps a continuous sequence, and the system has to reason about where the offsets start, above and below an occurrence, "whether offsets or something like a namespace" [Owner].

- **Sequence shape.** This matches Pattern B, not a literal reading of Pattern A at the configuration level [Owner; Convention].
- **What correspondence needs at the configuration level.** Correspondence between configurations is derivable without authoring offsets when three things are known: membership (which configuration each per-concern item belongs to), the shared order of those configurations, and which concerns each configuration has. Offsets are then a consequence of the organization, as the reviewer noted. Pattern B already carries membership as the `cfg-id`, and CCS §2's Concern Entry carries "Concerns present" [Convention]. A membership key is one candidate contributor to the namespace-like scope the owner describes. It doesn't settle correspondence inside a configuration (§9).
- **The missing piece in the repository is the shared order.** Within one configuration, the NL skeleton is the ordering source (CCS §1). Across configurations, CCPP requires "NL order", but no repository convention defines it. The skeleton header has a `Project:` field, which stage 1–2 §2.2 found nearly unused. CCS §5 defines nested versus sibling configurations, but not their sequence [Convention; Unresolved]. The living doc states this order (§3.3).
- **Nesting multiplies the question.** Pattern B's key is per configuration. Corresponding nested encapsulations inside one configuration, across concern files, rely on NL section numbers (CCPP's bracket tokens). Stage 5 §3 found those many-to-one in the Validator (192 of 212 comments share a token) and nearly one-to-one in the React App [Implementation].

### 3.3 What the Interface (Builder) Living Doc holds on order and correspondence

All rows are [Owner, living doc]. The maturity column is the doc's own label.

| Idea | Doc section (export page) | Maturity in the doc |
|---|---|---|
| "Within a Configuration, the sequence order is authoritative across all concerns. If an atomic or container appears in multiple tabs, its relative position must be identical everywhere." Downstream concerns "cannot reorder or reshape" Build | Universal Foundation §0.6, Spatial Synchronization (Engine Rule) (p. 3) | Unlabeled; part of the "Universal Foundation" |
| "The canonical sequence is the authored Build order. Each concern view projects that one structure rather than owning an independent order." | Architectural Clarification §3 (p. 14) | "Established intent, with deferred details" |
| "Whether per-concern sequences are stored or derived" | Architectural Clarification §3 (p. 14) | Deferred |
| "Visual order in Build is the canonical sequence across all concerns and exports"; "Cross-tab sync: the same ref must maintain relative position wherever it appears" | Programming Primitives & Constructs §2, invariant 2 (p. 32); JSON Prototyping Kit §7 (p. 30) | "Non-negotiable" invariant in a draft spec; kit rule |
| "The visual order of components inside each Configuration defines the compilation order across all concern files" | Configuration Architecture §2.1 (pp. 8–9) | Section headed "Finalized" |
| A Configuration's elements "may be distributed across multiple files and concerns"; it "does not require one file per concern, nor does each file necessarily belong to only one Configuration". Membership is explicit; "matching positions across files do not by themselves establish" it | Architectural Clarification §2–§3 (pp. 13–14) | Established intent |
| Persistent, namespaced IDs survive moves. "A structural position, such as a Validator-style address, is a separate, derived coordinate" | Architectural Clarification §3 (p. 14) | Established intent; the final ID format is Deferred |
| Each Configuration JSON carries all six concern keys, each with a `sequence`, "with only the owning concern(s) populated". The project lists Build-owned configurations, then Workflow-owned, then Knowledge-owned, then Results-owned | MVP Enneagram Goal, JSON view (pp. 164, 187) | MVP example |

Reading:
- **The doc holds an answer to §3.2's missing piece, at idea level.** Within a configuration, order is authored, with Build as the reference. Each concern's sequence keeps the same relative order. Across a project, the MVP example orders configurations by owning concern. The repository's conventions carry none of this beyond CCS's "NL skeleton as the ordering source" and its no-Build fallback [Convention; Owner, living doc].
- **"Relative position" fits the owner's offset model.** Identical relative order across tabs, with per-concern sequences that are continuous, implies derived offsets, not identical ordinals. "Stored or derived" is the doc's open form of that question.
- **The JSON example looks like Pattern A.** It keeps every concern key present, even when empty, so the concern position is fixed. The owner's clarification looks like Pattern B: continuous per-concern sequences. Both may hold at different levels (§3.1): concern presence fixed in the record, sequences per concern. That is a reading, not a reconciliation [Unresolved].
- **The doc's strongest rule conflicts with observed practice.** "Relative position must be identical everywhere" is not met by stage 5 §4's legitimate code orders (parts before the whole; related declarations kept together). Read as a rule about the authored, Build-anchored sequence, it holds. Read as a rule about each file's physical order, it doesn't. This is the same two-layer distinction as §4.1, and the doc doesn't say which it means [Unresolved].
- **Some configurations have no Build at all**, like the MVP's Workflow-, Knowledge- and Results-owned configurations. For them, "Build order is canonical" needs the project-level ordering or CCS's fallback. Neither repository source nor the doc states how the two combine [Unresolved]. §4.3 examines whether the Build rule expresses a broader principle.

No mechanism is chosen here. Offsets, namespaces, explicit keys and containment rules may each contribute. The point is that both conventions already embody partial answers, so a future decision is a reconciliation, not a design from nothing.

## 4. Ordering authority: physical order and authored organization

### 4.1 Qualifying stage 5 §4

Stage 5 §4 concluded: "Source order stays the addressing authority." Its evidence and its scope:
- Contract §6.1 makes ordering authority a per-profile declaration. §5.2 proposes source order for `code-file` [Convention, Proposed].
- The stage 5 sentence continues: a comparison in composition order "would be a separate correspondence or ordering-coherence question … It would not replace the profile's source-order authority" [Convention].

**Qualification.** Read the conclusion as: *source order is the `code-file` profile's ordering authority for addressing physical occurrences in one file.* It doesn't say, and shouldn't be read as saying, that physical order governs how a configuration is organized:
- CCS §1 names the NL skeleton as "the canonical top-down order for all concerns" [Convention].
- In the Builder, organization is authored before any code exists. A generated file's source order is then a projection of it [Owner; Target].
- The draft grammar positions concern-structured material by structure and concern slot, not by line order [Convention].

So there are at least two ordering layers, each with its own authority:

| Layer | Authority | Status |
|---|---|---|
| Authored organization: project, configurations, concerns, encapsulations | NL skeleton within a configuration (CCS); undefined across configurations (§3.2); the Builder's authored order [Target] | Partly convention, partly unresolved |
| A representation's physical order: a code file, a CSS file, a document | That representation's profile (contract §6.1) | `tree-codebase` Current; others Proposed or Deferred |

How the two relate is ordering coherence (contract §9.1). It is evaluated "under an explicit correspondence and ordering contract" (§9.2). Stage 5's three patterns (parts before the whole, related declarations kept together, a container token recurring) are cases where the layers diverge in legitimate code. They are not evidence that either layer is wrong [Implementation].

### 4.2 Direction of interpretation

| Direction | Covered by the investigation | Example |
|---|---|---|
| Recover: existing representation → observed structure → proposed and declared organization | Stages 3–5, especially stage 5 §8 (proposal, declaration, checking) | Def-use evidence proposes a path-resolution group; a declaration makes it authoritative |
| Author: definitions → configured occurrences with organization → generated representations | Recorded only as Target; stage 1–2 §3 deliberately kept code-to-JSON from dictating the model | The Builder composes atomic components from definitions; an exporter writes code with its own added structure (§6) |

The stage 1–2 choice still stands: no Builder data model exists, so designing its lifecycle now would rest on historical and owner sources alone. The qualification is that the conceptual model must not be written as recovery-only. Stage 5 §8's "declaration" step is where the two directions meet. A declared organization is authoritative whether it was inferred first or authored first. Checking it against derived evidence works the same way in both cases.

### 4.3 Organizing authority by responsibility: a candidate reading

The living doc states a Build rule: "The canonical sequence is the authored Build order" (§3.3). Read on its own, the rule makes the model Build-centric. That may reflect the MVP being a UI application.

**Candidate interpretation, not established:** each configuration has an organizing structure suited to its responsibility, and its other concerns keep a meaningful correspondence to it.

| Case | Organizing structure under this reading | Evidence | Status |
|---|---|---|---|
| UI configuration | Build | CCS §1 "Structure Source and Fallbacks": "Build is the default structural source for any UI configuration or shell"; living doc §0.6 and Architectural Clarification §3 | [Convention] for UI; [Owner, living doc] |
| Configuration without Build | The highest present non-style concern (Logic → Knowledge → Results) | CCS fallback: "if a configuration has no Build (e.g. a pure data concern), use the highest present non-style concern as the mental ordering source", marked "rare" | [Convention], as a fallback, not as a general principle |
| Document | Its outline or content organization | Doc Engine hierarchy (§11); living doc's docs-as-data idea, marked "Later" | [Unresolved] |
| Project of several configurations | Collections, configurations and their relationships | MVP ordering by owning concern (§3.3) | [Owner, living doc: MVP]; [Unresolved] |

Three things stay separate:
- **Established convention:** CCS's Build default for UI configurations and its no-Build fallback.
- **The living doc's stated rule:** authored Build order is canonical. It is "established intent, with deferred details" and is not adopted.
- **The candidate principle:** an organizing structure per responsibility. It is a reading of the first two, not a replacement rule.

CCS's fallback is evidence for the principle but doesn't settle it. It names a "mental ordering source", it is "rare", and it says nothing about documents or projects. How the principle would apply to configurations without Build, to project-level organization and to other representations stays open [Unresolved]. No rule is finalized here.

## 5. Hierarchy and graph in the reference scenario

The file's internal hierarchy is one view. Its relationships cross that hierarchy and leave the addressed snapshot:

| Endpoint | Relationship (stage 3 §7) | Addressed occurrence at `202447b` |
|---|---|---|
| `scripts/sync-mediapipe-wasm.mjs` | the script | `A.C.1` |
| `package.json` | runs it before `dev` and `build` (`predev`, `prebuild`) | `A.8` |
| `src/perception/providers/mediapipe/visionRuntime.ts` | consumes the served files (`${BASE_URL}mediapipe-wasm`) | `A.D.F.B.A.3` |
| `public/mediapipe-wasm/` | the script's output | none: git-ignored and generated |
| `node_modules/@mediapipe/tasks-vision/wasm` | the script's source | none: installed and outside the tracked tree |
| Node built-ins `node:fs`, `node:path`, `node:url` | imports | none: outside the repository |

Reading:
- **Endpoints fall into kinds:** addressed occurrences in the same snapshot, generated artifacts, installed packages, and platform or runtime names. Stage 5 §5 found that a reference's written form tells you which resolution rule applies. This table adds that some endpoints have no occurrence in any current profile [Implementation].
- **Relationships can attach at levels finer than the file or the statement:**
  - `cpSync`'s callee relates to the `node:fs` import;
  - its first argument relates to `from` (owner's `A.C.1.b.2`);
  - its second argument relates to `to` (`A.C.1.b.3`).

  Stage 5 §7 recorded "reference evidence" per statement (callee and arguments) for correspondence. Where a relationship belongs, at which level of encapsulation and on which part, wasn't treated as an organizing question [Implementation; Unresolved].
- **Ordering spans layers:** the npm lifecycle orders the script before the dev server; the file orders `mkdirSync` before `cpSync`; the runtime requires the files to exist before it loads them. Stage 3 §7 found the `mkdirSync` ordering not required by `cpSync` on Node 22.23.5. Each layer's ordering has its own authority (npm, the code, the API) [Implementation].
- **The surface example is shallow.** Its imports, build-tool invocation and runtime consumer place it in a repository-wide graph. At repository scope, the hierarchy gives organized locations and the graph connects them. Neither replaces the other. This matches contract §8: a relationship is explicit and is never established by matching addresses [Contract].

## 6. What a counted sequence includes

The content between counted items varies along several independent dimensions. They are not one list of exclusive kinds:

| Dimension | Values | Example | Source |
|---|---|---|---|
| Origin: who or what produced it | Authored by the user or developer | `cpSync(from, to, { recursive: true })` as "Copy files" | Owner's example |
| | Supplied by a definition | What an ES module import is, once per definition | Stage 4 §6.4 [Target] |
| | Generated by a representation or exporter | Exporter-written React imports, stylesheet imports, component or module shells | MVP Atomic Catalog V1.0.0 §1, "Exporter auto-write layer": "These are not atoms … you never model them in the catalog" (p. 47) [Owner, living doc: MVP] |
| | Derived from other occurrences | Values or links computed from other occurrences | Stage 3 §8 |
| Content role: what it does in the organization | Atomic component | "Copy files" | Owner's example |
| | Auxiliary content | File header, section headers, CCPP atomic comments, the script's leading comment, provenance notes | CCPP §3 |
| | Relationship information | A declared dependency, a reference to another configuration | CCPP §3; owner's clarification |
| Counting eligibility: whether it takes a position in a sequence | Per profile; undecided | Stage 5 §7 didn't count the leading comment ("a granularity decision") | Contract §5.1 |

The dimensions combine. An exporter-generated comment is generated and auxiliary. A developer-written dependency declaration is authored and relationship information. A generated React import is generated and, in an application that exposes it, could also be an atomic component. Semantic responsibility (what the content means) is a further dimension, covered in §13.

Reading:
- **No source decides which combinations take a position in a sequence.** The draft grammar has no slot for auxiliary content. The contract leaves occurrence types to each profile (§5.1). Stage 5 named comments as a granularity decision [Convention; Unresolved].
- **It bears directly on correspondence.** An authored Builder sequence (Heading, Description, Form, Button) and its exported file (imports, shell, then the four components) contain different occurrences. Positions can't align unless the system knows each occurrence's origin and whether it counts [Owner; Unresolved].
- **The same construct can have a different origin and role in different applications.** In one application a React import is generated. In another it may be an authored, configurable component. That is a property of how an application models the construct, not of its syntax [Owner].

## 7. Definitions, vocabulary and extension

**In practice: no established canonical vocabulary.** The React App's atomic comments at `d955ca3` carry 174 `Catalog:` references in 24 files: 94 distinct ids, all dotted, under 27 namespace prefixes. Examples are `layout.shell`, `navigation.tab`, `state.mutation` and `diagnostics.readout`. The Validator's sources carry none. CCPP §3.3.1 records that no canonical catalog vocabulary or ownership definition was identified, and that "its authority remains unresolved" [Implementation; Convention]. CCPP's and NL-First Workflow's examples use `layout.group`. The living doc's MVP core catalog lists 22 ids, such as `ui.text`, `layout.group`, `logic.if`, `logic.on` and `kb.map`. Two of them, `layout.group` and `layout.stack`, occur in the React App's comments. It marks a further set (`meta.comment`, `system.anchor`, `system.doc-block`, …) as "Extended / optional" (MVP Atomic Catalog §2–§3, pp. 49–56) [Owner, living doc: MVP].

The living doc also sketches namespaced ID patterns (`atom::{type}::{slug}`, `kb::{scope}::{type}::{key}`), with reserved prefixes `sys::`, `engine::` and `plugin::` (Programming Primitives & Constructs §4, p. 33). It names plugins that "register components and behaviors", and an atomic palette that is "plugin-backed" while Configurations are "DB-backed" (pp. 21, 187–188). The final ID format is Deferred in the same doc [Owner, living doc].

**Precedents for an open model:**

| Precedent | Shared model owned by | Content owned by | Consumers own |
|---|---|---|---|
| Linguistic Foundation | the foundation: identity mechanics, resolution and ambiguity vocabularies, the profile contract | language profiles: their lexicon content | every interpretation of what they receive |
| Structural Addressing | the shared contract: occurrences, ordering, counting, markers, identity kinds | each profile: its occurrence types, ordering authority and markers | meaning, placement, correctness |

Both let new content arrive without the core knowing it in advance [Contract].

The owner's plugin architecture needs the same property, with more variety. A plugin may contribute [Owner; Illustrative, not a plugin contract]:
- **a new representation:** an existing definition expressed in another language, where the operations genuinely correspond;
- **a definition extension:** more properties, options or supported capabilities for an existing definition;
- **a new definition:** a distinct operation or component that fits nothing in the MVP catalog;
- **new semantic knowledge:** concepts, relationships or constraints the existing catalog did not anticipate.

The last one is the hardest case: the system has to take in knowledge that doesn't fit its initial model of programming constructs. Whether either precedent fits is not evaluated here.

The observed ids show a vocabulary in use without an established canonical authority. The open extension model is owner intent recorded in the living doc. Neither is implemented catalog governance. The MVP catalog is historical design evidence, not a closed vocabulary [Implementation; Owner, living doc].

**Distinctions to keep:**

| Concept | Answers | Example |
|---|---|---|
| Definition identity, under a definition namespace | which reusable definition | a catalog id such as `layout.group` |
| Configured occurrence position | where one use of it sits in one structure | owner's `A.C.1.c.2` |
| Relationship | how occurrences relate | `A.C.1.c.2`'s source argument uses `A.C.1.b.2` |
| Option semantics | what each configurable property and choice means and does | `recursive: true` copies directories with their contents |
| Representation | how it is written in one language or API | `cpSync(…)` in Node; a related but non-identical operation in Python |

Option-level semantics, the Mad Lib, is the least represented. Stage 4 §6.4 named "which values are meant to be configurable" and "which combinations are compatible" as Target knowledge for a configurable model. The React App's historical summary describes "natural-language Mad Libs" leading to JSON [Target, historical source]. No source models what each option means. Related constructs in different languages are not interchangeable: their options, constraints and behavior differ [Owner].

## 8. The combined system: what each piece contributes

| Piece | Contributes to the coordinated organization | Does not own |
|---|---|---|
| CCS | Concerns, hierarchical types, NL as the ordering source within a configuration, nested and sibling configurations, directional dependencies | Positions, provenance, cross-configuration order (§3.2) |
| CSCS | Single-concern files, composition over coupling, one-directional dependency flow, no circular dependencies between modules and docs | Concern definitions, order |
| CCPP | Expressing the organization in files: file header (configuration, concern file, source NL), section headers per configuration in NL order with `cfg-id`, atomic comments with NL section, hierarchical type, catalog id, optional draft address | Grammar of addresses; meaning of catalog ids |
| Draft grammar | Positions in concern-structured material: host, structure index, concern slot, nested node | Other profiles' segment meanings (contract §7.4) |
| Shared contract | Occurrences, profiles, domains, identity kinds, the four NL↔Code checks | Meaning, placement, correctness |
| Linguistic Foundation | Lexical identity across language profiles | Any slice's interpretation |

Each piece states its own boundary. None states how they compose:
- how a configuration's organization is established;
- how it is expressed in each concern file and document;
- how its occurrences are positioned in each representation;
- how they are put in correspondence;
- how relationships attach across the hierarchy.

This is the gap the owner identified. It belongs to the overarching conceptual model. O2 is adopted: Calculogic Architecture owns that model, kept as documentation in this repository. O8, the owner of the shared explanation of the reference scenario, is open. The reference scenario in this audit is a candidate input to it.

**Architectural modularity follows the same principles.** The owner keeps Calculogic's capabilities (Validator, Builder, plugin architecture, Headless Engine, Doc Engine, Structural Addressing, Linguistic Foundation) as separate responsibilities intended for their own repositories. That modularity applies encapsulation, separation of concerns and explicit relationships to the architecture itself [Owner]. It is consistent with O1's inclusion criteria, which keep capability ownership with capabilities. It needs no new decision here.

## 9. How far a change's offsets reach

The owner's point: a reasoner has to know where an offset starts and stops, above and below an occurrence, "whether offsets or something like a namespace" [Owner]. The repository already has rules that bound the reach.

| Rule | Source | What it bounds |
|---|---|---|
| Ordinals are counted per parent | Contract §6.2; `tree-codebase` counts "per parent, per type" (contract §5.2) | An insertion renumbers only later siblings in the same parent, and the descendants of those siblings. Ancestors, earlier siblings and other branches keep their positions |
| Host letters are "local namespace roots"; "identical numeric tails across hosts are non-conflicting"; "child-host internals remain child-owned" | Draft §5 rules 2–6 | A change inside a host can't shift positions in another host |
| Inner-to-outer resolution: local overrides, then parent container bindings, configuration bindings and Knowledge references, then read-only project globals. "Sibling mutation" and "implicit globals" are forbidden | Living doc, Programming Primitives & Constructs §8 (p. 37) [Owner, living doc] | The scope in which a name or reference is looked up |

**Measured on the reference script.** Insert one more import as the second statement:

| Counting | Positions that change |
|---|---|
| One counter across the file's nine statements (stage 5 §7) | 8 of 9 |
| The owner's nesting, counting per configuration (`a`, `b`, `c`), then per atom | 2 of 9 (`A.C.1.a.2` and `a.3` become `a.3` and `a.4`); `b`, `c` and the configuration addresses don't change |

Adding a declaration at the end of `b` moves 3 positions under the flat counter and none under the nesting. These match stage 5's per-kind counts only because, in this script, the configurations coincide with statement kinds. In general they would not [Implementation, Illustrative].

**Across concerns, the two patterns of §3 reach differently.** Insert a Logic-only configuration between two existing ones:
- **Pattern B** (per-concern sequences): only the Logic file's later section positions shift. Build, BuildStyle and the rest are unchanged.
- **Pattern A** (shared structure index): the new structure takes an index, so every later structure index shifts in every concern. Appending it at the end shifts nothing.

That is an illustration of the two rules, not a measurement of a repository [Illustrative].

Reading:
- **Counting per parent bounds renumbering, not correspondence.** Each encapsulation level that counts its own children limits how far a positional change propagates. It doesn't tell a reasoner which parent in one concern corresponds to which parent in another, or which child corresponds to which [Implementation].
- **Nesting is one candidate contributor to the owner's "something like a namespace", not the solution.** The owner's phrase covers more than one kind of scope, and they are distinct:

| Scope | Answers | Example | Source today |
|---|---|---|---|
| Counting scope | Which siblings an ordinal is counted among | Atoms numbered within `A.C.1.b` | Contract §6.2 (per parent) |
| Reference-resolution scope | Where a name or reference is looked up | `from` resolves to the declaration in `b` | Stage 5 §5; living doc's inner-to-outer resolution (§9 table) |
| Semantic encapsulation | What belongs together by meaning | "Resolving file paths" as one configuration | Authored or declared (stage 5 §8) |
| Correspondence scope | Which occurrences in two representations are counterparts | Build's Questions and Logic's Questions | No contract; D2, D5 |

  These often coincide in simple examples and need not in general [Unresolved].
- **Counting per parent is a contract rule today, but only `tree-codebase` implements it.** The `code-file` profile's counting rule is still D1, and stage 5 recorded its trade-offs [Contract; Deferred].

**Nested example with differences above and below** [Illustrative]. Two concerns of one project, each counted continuously:

```text
Build                      Logic
A.   Introduction          (none)
B.   Questions             A.   Questions
B.1    Prompt              A.1    Initialize state
B.2    First option        A.2    First option
B.3    Second option       A.3    Second option
B.4    Instructions        A.4    Validate selections
(none)                     B.   Scoring
C.   Submit                C.   Submit
```

- **Above Questions**, Introduction has no Logic. So Questions is B in Build and A in Logic.
- **Below Questions**, Scoring has no Build. So Submit is back to C in both, by coincidence. Submit's offset is not Questions' offset.
- **Inside Questions**, B.2 and A.2 are both "First option", so their ordinals match. B.1 Prompt and A.1 Initialize state also share an ordinal, but they are different components. So are B.4 and A.4. Matching child ordinals don't establish correspondence, and per-parent counting doesn't establish it either. Correspondence needs membership or identity knowledge at each level.
- **Outside the hierarchy**, Scoring reads the selections made in Questions, and Submit triggers Scoring. Those are relationships between configurations, not containment. In the reference script, `package.json` ordering the script before `dev` is the same kind: it crosses the file's hierarchy (§5).

No correspondence algorithm is proposed. The example only shows what a mechanism would have to account for.

## 10. Depth of addressing per application

The same organization can be addressed at different depths. Which depth fits is a choice per application [Owner]:

| Application | Depth that serves it | Evidence |
|---|---|---|
| MotionLab, ordinary development | The file (repository address) and its configurations, linked from NL documentation to code. Atomic addresses only where useful. Or comments only, with no addresses | Owner's clarification. MotionLab's `AGENTS.md` (§2–§3) says it "uses none of this machinery" today, and that operationalizing it in other domains "is open" [Implementation] |
| Validator and React App source | NL section tokens on atomic comments; no structural-address lines | Stage 5 §3: no atomic comment carries CCPP's optional address line [Implementation] |
| Builder | Every configured atomic occurrence, since users edit them one at a time | Living doc: an atomic component is "treated as atomic at the applicable level of interpretation" (Architectural Clarification §2, p. 14) [Owner, living doc] |
| Doc Engine | Documents, sections, headings and blocks (§11) | React App Doc Engine contracts [Implementation] |

Stage 4 §6.4's levels (file intent, semantic sections, atomic representation) are the same scale. The qualification in §16 applies: depth belongs to the application, not to the code.

## 11. Documents, formatting and the Doc Engine

**Formatting shows structure to readers.** An outline uses `I.`, `A.`, `i.`; nested lists use different bullets; documents use heading levels H1–H6. Each style shows a level of nesting and an order. The repository already has the matching concept:
- Contract §6: a **marker** renders an ordinal and "never replaces it". A marker strategy is per occurrence type and "must not carry type, order or meaning a consumer must decode".
- `tree-codebase` already renders folders as letters and files as numbers (contract §5.2).
- Draft §10.1 item 3 keeps one canonical notation; "any alternate human-friendly representation is non-canonical display".

So `I. / A. / i. / •` styles are marker strategies, one per level, over the same ordinals [Convention; Illustrative].

Heading levels are different. A heading's level states its depth by convention, but HTML and Markdown let a document skip levels. The draft forbids skipped levels "in lineage semantics" (§8 rule 5). An `nl-document` profile would have to say whether depth comes from heading level, from nesting or from both. That falls under D2 [Unresolved]. The living doc's MVP catalog treats the heading level as an option of one text atom: `ui.text` has `as` with values `p`, `span`, `h1`–`h6` (MVP Atomic Catalog §2, p. 49) [Owner, living doc: MVP].

**The Doc Engine contracts in the React App** (`doc/doc-engine/`, `d955ca3`):

| Concept | Doc Engine carrier | Counterpart in the shared model |
|---|---|---|
| Identity | `contentId`, a namespaced key such as `docs.builder.logic.overview`; `id` "stable across refresh when source is unchanged" | Entity reference (contract §8) |
| Location inside a document | `anchorId`, an "optional stable heading/block identifier" | Entity reference at section or block level, not a position |
| Hierarchy | `parentId`, `childIds`; `content.headings[]`, `blocks[]` | Containment |
| Graph | `relatedIds`, `links[]` with a `rel` type; the resolver reports "dangling links" without failing the batch | Explicit relationships; an unresolved reference is reported, not judged (stage 5 §6) |
| Retrieval by meaning | `meta.keywords[]`, `conceptIds[]`, `intentTags[]` | Semantic evidence, separate from position |
| Position | None: order is implied only by the order of `childIds` | `nl-document` profile, Proposed (contract §5.2; D2) |

Implementation: `contentId` and `anchorId` appear 23 times in the React App's `src`, for example in `src/content/providers/docs.logic.ts` [Implementation].

Reading:
- **The Doc Engine keeps identity, hierarchy and relationships apart and has no positional address.** That is the same separation the shared contract makes (§8). The missing piece is the counterpart of `tree-codebase` for documents [Implementation].
- **A link is a relationship, not a child.** A link to another document or anchor points across the hierarchy. It doesn't make the target a nested part of the source. The ContentNode schema keeps `relatedIds` apart from `childIds` [Implementation].
- **Search can use both kinds of key.** An address retrieves a located section ("section 3.2 of this document"). Concept ids and keywords retrieve by meaning. They answer different queries, and neither replaces the other [Implementation; Illustrative].
- **The living doc holds the idea of documentation as Calculogic data:** "Docs Projects", configurations as pages or topics, Knowledge holding the content, Results and ResultsStyle rendering it. It marks this "Later", with its own living doc and eventually its own repository (docs-engine planning section, pp. 143–145) [Owner, living doc: Later]. If adopted, documents would use the same organization as everything else, and their positions would come from the same foundation.

## 12. Configurable options and meaning across languages

**What the living doc records about options.** The MVP catalog defines each atom's properties with a type, allowed values and a default, plus events and accessibility requirements. Examples:
- `ui.text`: `as` is an enum `p`, `span`, `h1`–`h6`, default `p`;
- `ui.form`: `method` is `get` or `post`, default `get`;
- `logic.on`: `event` is `onChange`, `onClick` or `onSubmit`, default `onClick`; `target` is a reference; `do` is an action list marked "engine-specific".

Source: MVP Atomic Catalog §2, pp. 49–54 [Owner, living doc: MVP]. The JSON kit records where a choice came from (`origin: "ui:dropdown:checkbox"`), and the doc says exports "may include per-property comments when props originate from UI selections" (JSON Prototyping Kit §3, §6, pp. 24, 30) [Owner, living doc].

**What it doesn't record.** The catalog states the shape of an option, not the rest of what the owner's Mad Lib needs [Unresolved]:
- **Option meaning:** the difference between `as: "h1"` and `as: "p"` is document structure and accessibility; between `get` and `post`, how the data travels.
- **Behavioral effect:** what a choice changes when the configuration runs or is exported.
- **Constraints:** which values are valid together, and which require something else to exist.
- **Nested expressions:** `logic.on`'s `do` is an action list and `target` is a reference. A property can hold configured content of its own, not only a scalar.
- **Relationships between options:** in Python, whether `dirs_exist_ok` is needed depends on whether an earlier step created the folder (below).

No source models any of these.

**Measured: related operations in two unrelated languages are not interchangeable.** The script's "copy filesystem resources" step was compared with Python's nearest operation (scratch directories; Node `v22.23.5`, Python `3.13.18`):

| Behavior | Node `fs.cpSync(src, dest, { recursive: true })` | Python `shutil.copytree(src, dest)` |
|---|---|---|
| Copying a directory | Needs `recursive: true`. Without it: `ERR_FS_EISDIR` | Recursive by definition; no option |
| Destination already exists | Succeeds (merges) | Fails with `FileExistsError` unless `dirs_exist_ok=True` |
| Destination's parents missing | Created (stage 3 §7) | Created |

Reading:
- **The same intent has different options with different meanings.** `recursive` exists only in Node, and `dirs_exist_ok` has no direct Node option [Implementation].
- **Ordering constraints differ too.** In the script, `mkdirSync` before `cpSync` is harmless and not required (stage 3 §7). The same sequence in Python, `os.makedirs` then `copytree`, fails unless `dirs_exist_ok=True`. A "create the folder, then copy" pattern isn't portable as a sequence. Its correctness depends on each language's API semantics [Implementation].
- **Shared intent does not establish equivalent semantics or require one shared definition.** The four kinds of plugin contribution in §7 give different ways to model the comparison [Owner; Illustrative]:
  - **New representation:** one definition, "copy filesystem resources", with a representation per language. Each carries its own options, defaults, constraints and ordering requirements. This fits only where the operations genuinely correspond.
  - **Definition extension:** Python's "existing destination allowed" option added to the definition as a capability some representations support.
  - **New definition:** Node's merge-into-existing copy and Python's fresh-tree copy treated as two definitions, related but distinct.
  - **New semantic knowledge:** a relationship or constraint the catalog never had, such as "this step requires that the destination not exist".

  Which fits is a modeling decision for the definition's owner. This audit shows only that the comparison doesn't force the first.
- **The concepts hold across unrelated languages.** Imports, declarations, calls, blocks, scopes and modules exist in JavaScript, Python and most other languages. The living doc's concept table maps primitive → atom, construct or block → container, inner scope → subcontainer, with an owner note that a Configuration is "like a concern-separated component" and a Project "like a module" (Programming Primitives & Constructs §1, pp. 31–32) [Owner, living doc]. The shared contract's `code-file` profile declares its occurrence kinds without naming a language (contract §5.2). Each language's syntax and semantics stay with that language, the upstream authority in #220's technology-binding rule [Contract; Owner].

## 13. Meaning, terminology, expression and position

The conversation separated several kinds of knowledge about one atom. Each already has, or lacks, an owner:

| Kind of knowledge | Example (Copy files) | Owner today |
|---|---|---|
| Semantic responsibility | Copy filesystem resources | A reusable definition: catalog or plugin (§7), authority unresolved (CCPP §3.3.1) |
| Configurable property and option meaning | "Recursive" copies a directory with its contents | Not modeled anywhere (§12) |
| Language construct | A function call | The language (upstream) |
| API implementation | `cpSync` from `node:fs` | The API (upstream); a per-language representation |
| Natural-language description | "Copy the wasm runtime into `public/`" | NL documentation; terminology rules in `TerminologyScoping-Conventions-V1.md`; agreement checked by Lexical Coherence (future, contract §10) |
| Words in names and text | "copy", "files" as lexemes | Linguistic Foundation: lexical identity under a language profile |
| Structural occurrence | `A.C.1.c.2` | Structural Addressing |

Reading:
- **The Linguistic Foundation already stands apart from Naming.** It has its own shared contract and its own runtime under `linguistic-foundation/`. Its scope is the lexical identity of natural-language words, such as relating `rules` to `rule`. It doesn't own the meaning of programming constructs or APIs (Linguistic Foundation contract §2). It is the right home for the "terminology" row, not the "semantic responsibility" row [Contract; Implementation].
- **The rows are related but independently variable.** One responsibility can have several APIs, several descriptions and many occurrences. One word can name different responsibilities in different scopes, which is what Terminology Scoping governs. The table is evidence for the owner's point that these must stay distinguishable. It proposes no model [Unresolved].
- **How they would cooperate without merging.** Each row hands the next an explicit reference rather than taking over its content [Illustrative]:
  - The Linguistic Foundation can relate "copies" in a description to the lexeme "copy". That is lexical identity only.
  - Terminology Scoping decides what "copy" means in a given scope. That is a convention, not a Linguistic Foundation decision.
  - A reusable definition owns the responsibility "copy filesystem resources" and its option meanings (§12).
  - The language and the API own the semantics of a function call and of `cpSync`. Those stay upstream.
  - Structural Addressing locates the occurrence `A.C.1.c.2`. It doesn't say what it means.

  The Linguistic Foundation's contract stays as it is. Any extension, such as programming-language lexicons, would be scoped separately [Contract; Unresolved].

## 14. What the Builder, plugins and Headless Engine draw on

| Capability | What the living doc describes [Owner, living doc] | Foundation it depends on | Repository status |
|---|---|---|---|
| Builder | Authors configurations from atomic templates; "One IR … is the source of truth for all concerns" (Programming Primitives & Constructs §2) | Authored order and spatial synchronization (§3.3); identity; membership | No configuration data model; placeholder panels (stage 1–2 §1) |
| Plugin architecture | Plugins "register components and behaviors"; a plugin-backed atomic palette; reserved `plugin::` ID prefix (pp. 21, 33, 187–188) | Definition identity and namespaces (§7); option semantics (§12); a way to take in new representations, extended definitions, new definitions and new semantic knowledge (§7) | No plugin contract |
| Export | Ordered code plus comments generated from `meta` and `lineage` ("Lineage & Meta-to-Comment Rule", p. 30); "meta … provenance" fields "become inline code comments in each concern file" (p. 67); exporter auto-writes that are not atoms (p. 47) | Ordering coherence between authored and physical order (§4); counted versus carried content (§6) | None |
| Cross-concern links | "Links never create structure; they synchronize semantics across concerns"; forward and reverse behavior "deterministic and traceable (origin, lineage)"; "manifestation linking" (`required: true` creates a validation rule), with manual rules taking precedence (pp. 36, 68–69) | Explicit, typed relationships (contract §8); stage 3's registry reference edges are the closest implemented typed relationship | Registry edges only, in the Validator |
| Headless Engine | "A headless runtime that can execute the logic defined in the visual builder … a sandboxed JavaScript environment that runs the exported code" (p. 21); inner-to-outer resolution (§9) | Deterministic interpretation of the authored configuration: order, identity, reference resolution (stage 5 §5), scope | Deferred by the owner until the Validator's foundations mature [Owner] |
| Doc Engine | Documentation as Calculogic data (§11) | The same organization, applied to documents | React App contracts and implementation (§11) |

Reading:
- **The export direction generates what CCPP asks developers to write by hand.** The living doc emits comments from `meta` and `lineage` at export. CCPP asks developers to write file headers, section headers and atomic comments in code. These are the two directions of §4.2 applied to annotation: generated from authored structure in the Builder, authored in the code elsewhere. One concept can serve both, if what a comment carries is defined once [Owner, living doc; Convention].
- **Plugins extend knowledge, not only the palette.** A palette of plugin-registered atoms covers new definitions. The other three kinds of contribution (§7) also reach the Builder, export and the engine. A new representation changes what export writes. An extended definition changes what the Builder offers. New semantic knowledge changes what the engine and the Validator must interpret. The foundations have to accept all four without the core knowing them in advance [Owner; Unresolved].
- **The Headless Engine's dependence on the Validator is concrete.** It has to interpret an authored configuration deterministically: which item comes first, which reference resolves to what, which scope a name belongs to, and what is generated rather than authored. The Validator is developing each of these, in order: addressing and ordering authority (contract §6), reference resolution by form (stage 5 §5), identity kinds (contract §8), the separation of observation from judgment (stage 5 §6). That supports the owner's sequencing: Validator foundations first, engine later [Owner; Implementation].

## 15. Development delegation and impact reasoning

The owner's aim: a Validator that knows a codebase's organization can help a developer give an AI agent a bounded task, and can help check the result. The agent then doesn't have to rediscover the organization each time [Owner].

| What a bounded task needs | Available today | Evidence |
|---|---|---|
| Who owns the area, and what is out of scope | Authored, in prose: both repositories' `AGENTS.md` (owners, "one bounded purpose per pull request", non-goals as "hard boundaries") | Validator and MotionLab `AGENTS.md` [Implementation] |
| Which files make up the responsible configuration | Partly: configuration headers and NL §9 Assembly lists. 252 of 308 Validator source files carry no header | Stage 3 §4 [Implementation] |
| Where each file is, deterministically | Yes: `tree-codebase` addresses | Contract §5.2; §2 here [Implementation] |
| What a file is (role, placement) | Yes: Naming roles and Tree findings | Stage 5 §6 [Implementation] |
| What depends on it | No runtime capability. Stage 3 measured direct relative imports with a script; transitive, dynamic, package and non-import dependencies are out of reach | Stage 3 §1, §5 [Implementation] |
| Which documentation describes it, and whether that still matches | NL documents exist. NL↔Code correspondence checks are not current, and 12 of 26 Validator endpoints resolve by plain lookup | Contract §9.3; stage 5 §5 [Implementation] |
| Which other concerns need matching changes | The configuration key and NL order, as conventions; no checker | §3 [Convention] |
| Whether the change preserved the declared organization | Naming and Tree checks today. Membership, ordering and correspondence checks are future | Contract §9, §11 [Implementation; Target] |

Reading:
- **Several inputs are supported by implemented deterministic capabilities:** a file's location (`tree-codebase`), and its role and placement (Naming and Tree). No proportion of a task's needs was measured. Ownership boundaries are recorded in authored prose: `AGENTS.md` is readable by people and agents, but nothing derives or checks it. Membership beyond the headers, dependents, documentation correspondence and cross-concern counterparts are prose or future [Implementation].
- **Existing foundation questions explain several of delegation's needs:** membership (stage 3), dependency evidence (stage 3), correspondence (D2, D5) and ordering (§3–§4). Whether answering those would be enough for delegation is unverified. Delegation may surface needs of its own, so it is a consumer of these foundations and a test of whether they suffice [Implementation; Unresolved].
- **Limits.** Organizational knowledge reduces structural mistakes: wrong placement, missed counterparts, unintended coupling. It doesn't establish that behavior is correct. Stage 5 §8 makes the same distinction between structural checking and semantic or behavioral verification [Implementation].

## 16. Qualifications and questions

**Qualifications to completed findings** (wording only; no measurement changes):

| Finding | Qualification |
|---|---|
| Stage 5 §4, §10 item 4; synthesis line 48: "source order stays the addressing authority" | Scope it to the `code-file` profile's ordering of physical occurrences. Authored organization has its own ordering authority, and the two are related by ordering coherence (§4.1) |
| Stage 5 §7–§8: the script as nine statements; grouping recovered by proposal and declaration | That reading is one representation's structure. The owner's reading, configurations containing atomic components and continuing the repository address `A.C.1`, is a separate, authored structure that corresponds to it (§2, §4) |
| Stage 1–2 §3, §8: code-to-JSON should not dictate the model | Still holds. Read it together with: the model must support authoring as well as recovery (§4.2) |
| Stage 4 §6.4: Level 2 is the proportionate candidate for the script's current documentation | Still holds for MotionLab's documentation. Different applications use different depths of the same organization, from file-level NL-to-code references to full atomic authoring in the Builder (owner's clarification). Depth is a choice per application, not a property of the code [Owner] |

**Questions** [Draft-Assumption], each for its existing owner:
1. **Cross-configuration order.** What defines the order of configurations within a project, which CCPP's "NL order" assumes? The living doc's ideas are candidates: authored Build order, and ordering by owning concern in the MVP example (§3.3). CCS's owner, with O4. It is related to the skeleton `Project:` field (stage 1–2 question 7).
2. **Correspondence across concerns.** How do fixed concern slots, continuous per-concern sequences, membership keys and the shared organization relate at each level (§3.1)? What knowledge establishes correspondence below the configuration level, where a membership key isn't enough? This includes the living doc's Deferred "stored or derived" question, and which layer its "relative position must be identical" rule governs (§3.3). D2 and the draft grammar's deferred decisions (#128).
3. **Counted and carried content.** Which combinations of origin and role (§6) take positions in a sequence, per profile? D1 and D2 (#128).
4. **Relationship attachment.** At which levels, and on which parts of an occurrence, can relationships attach? With the relationship and identity decisions in synthesis §5.
5. **Definition namespace and extension.** What is the authority of catalog ids, and how do the four kinds of contribution (§7) join it, including semantic knowledge that fits no existing definition? It is linked to CCPP §3.3.1's unresolved `Catalog:` authority and to the plugin architecture. Not a Validator decision.
6. **The conceptual model's composition section.** The model needs a section stating how the pieces in §8 compose, in both directions. O2 (adopted) and O8.
7. **Scopes under nesting.** How do counting scope, reference-resolution scope, semantic encapsulation and correspondence scope relate, and which knowledge establishes correspondence between parents and between children when ordinals match by coincidence (§9)? D1, D2 and D5 (#128).
8. **Depth in documents.** Does an `nl-document` profile take depth from heading level, from nesting, or both, given that documents can skip heading levels (§11)? D2 (#128).
9. **Option meaning.** Who owns the meaning and effect of a definition's configurable options, separately from their type and allowed values (§12)? With question 5; not a Validator decision.
10. **What a comment carries.** Can the content of a CCPP comment be defined once, so the Builder can generate it from `meta` and developers can write it by hand (§14)? CCPP's owner; related to O4 and #220's CCPP rows.
11. **Organizing authority.** Does the living doc's Build-canonical rule express a broader principle, an organizing structure per configuration suited to its responsibility (§4.3)? How would it apply to configurations without Build, to project organization and to documents? CCS's owner, with O4 and question 1.
12. **Cooperation among meaning, terminology and position.** How do lexical identity, terminology scoping, language constructs, upstream API semantics, configurable definitions and occurrence positions reference each other without any one owning the rest (§13)? O2's conceptual model; the Linguistic Foundation's contract is unchanged.

**Routing.** This audit is the durable record of these qualifications and questions. Each is filed against an owner decision that already exists:

| Item | Existing owner decision or record |
|---|---|
| Qualifications to stage 5 and stage 1–2 (table above) | #209 synthesis; #128 for D1–D6 |
| Questions 1, 11 | O4 (#220) and CCS's owner |
| Questions 2, 3, 7, 8 | D1, D2, D5 under #128 |
| Question 4 | Synthesis §5 relationship and identity decisions |
| Questions 5, 9 | CCPP §3.3.1 `Catalog:` authority; the plugin architecture, outside the Validator |
| Questions 6, 12 | O2 (adopted) and O8 under #217 |
| Question 10 | CCPP's owner; O4 |

Posting these to #217 or #128, or into any owner decision, needs separate authorization.

**The conceptual model under O2 has to synthesize, not list.** It should state how CCS, CSCS, CCPP, Structural Addressing, the Linguistic Foundation and the capabilities cooperate (§8), grounded in the owner's living documents and architectural intent, not only in #209 and this audit. It must not reconstruct the vision from the part that is implemented today.

**Effect on #220 (O3/O4).** None of the questions changes who owns CCS, CSCS, CCPP or the addressing documents. The living doc's Universal Foundation §0.A calls the concern terms "metaphorical programming concerns — not literal framework layers or file types" (p. 1) [Owner, living doc]. That is evidence for O4's intended-applicability column, not an adopted rule.

The first question bears on O4: whether cross-configuration order is a general principle or UI-scoped. #220 already keeps NL ordering's code-order contract and the addressing decisions open.

#220 stays unchanged until this clarification completes review. Its O3/O4 proposal is then assessed against the final findings here.

## 17. Not covered

- Choosing a correspondence model, ordering contract, offset or namespace mechanism, or address grammar.
- A plugin, exporter, Headless Engine, Doc Engine or Builder data model.
- Designing delegation tooling, impact analysis or a dependency graph (§15 records what exists).
- Reading the Vision document or the Validator living document, which were not supplied, or the 5 November discussion itself, of which only a summary was available (§1). The Interface living doc was searched for the topics here, not reviewed whole.
- A correspondence algorithm, a replacement ordering rule, a plugin or extension contract, or any change to the Linguistic Foundation's contract.
- Changing any convention, the draft grammar, the shared contract or #220.

## 18. Verification

| Check | Command or method | Result |
|---|---|---|
| MotionLab addresses | `git -C calculogic-motionlab ls-files` at `202447b`, built into a folder/file tree and passed to `prepareTreeCodebaseAddressedSnapshot` (`structural-addressing/src/structural-addressing-tree-codebase.logic.mjs`) | Root `A`; `bridge` `A.A`, `docs` `A.B`, `scripts` `A.C`, `src` `A.D`; `package.json` `A.8`; script `A.C.1`; `visionRuntime.ts` `A.D.F.B.A.3`. Tracked files only: `public/`, `dist/` and `node_modules/` contribute no occurrences |
| `.gitignore` | read | `node_modules`, `dist`, `public/mediapipe-wasm` |
| Script relationships | `package.json` lines 7–10; `grep -rn mediapipe-wasm src` | `sync-wasm`, `predev`, `prebuild`; `visionRuntime.ts` lines 9 and 12 |
| `Catalog:` ids | `grep -rhoE "Catalog: [a-zA-Z][a-zA-Z0-9.-]*" src` in the React App at `d955ca3` | 174 uses in 24 files; 94 distinct; 27 prefixes; all dotted. Validator `*.mjs`: 0 |
| Living doc | `pdftotext -layout` on the supplied export; searched for order, sequence, address, namespace, plugin, exporter, catalog and Enneagram; sections cited were read in full | Pages computed from form feeds in the extracted text |
| Offset reach | Positions recounted by hand for an inserted import and an appended declaration, under one flat counter and under the owner's nesting | 8 of 9 versus 2 of 9; 3 versus 0 |
| Node and Python copy semantics | Scratch directories; Node `v22.23.5`: `cpSync` into an existing directory with `recursive: true`, and a directory without it. Python `3.13.18` (`-I`): `copytree` into an existing directory with and without `dirs_exist_ok`, and into a missing nested destination | Node: merges; `ERR_FS_EISDIR` without `recursive`. Python: `FileExistsError` without `dirs_exist_ok`; succeeds with it; creates missing parents |
| Doc Engine | `doc/doc-engine/ContentNode-Schema.md`, `Contracts.md`, `Provider-Resolver-Contract.md` read at `d955ca3`; `grep -rn "anchorId\|contentId" src` | 23 occurrences in `src` |
| Delegation evidence | Validator and MotionLab `AGENTS.md` read; stage 3 §1, §4, §5 | As cited in §15 |
| CCS structure source | `CCS.md` §1 "Structure Source and Fallbacks", read at `896ac82` | Build default "for any UI configuration or shell"; no-Build fallback quoted in §4.3 |
| Living-document definition | `HCAToolkit/.github` `profile/README.md` at `fb9b5ee`, lines 29–33 | Quoted in §1 |
| MVP catalog ids against React App ids | ids matched in the MVP core section against the React App's 94 | 22 MVP core ids; 2 shared (`layout.group`, `layout.stack`) |
| Convention text | read at `896ac82` | Draft §3.9, §4.3, §7; contract §5.2, §6.1, §7.1–§7.4, §8, §9; intent note §3, §5; CCS §1, §2, §5; CCPP §3.1–§3.3.1, §5; skeleton lines 105–155 |

`npm test`, `npm run validate:tree` and `npm run validate:naming` results for this branch are recorded in the pull request.

## 19. Revisions

- `746409c`: first version.
- `0d1fa53`: adds the Interface (Builder) Living Doc, classified per the organization's definition of living documents (§1). Adds §3.3. Replaces the [Owner, not verified here] marks for the exporter auto-write layer and the MVP catalog with citations. Adds living-doc candidates to questions 1 and 2, and the §0.A terminology note to the #220 paragraph. No finding was reversed.
- `92608bd`: adds §9–§15. They cover how far offsets reach, addressing depth per application, documents and the Doc Engine, option meaning across languages (with a measured Node and Python comparison), meaning versus terminology versus position, the capabilities that draw on the foundations, and development delegation. Adds questions 7–10. Renumbers the former §9–§12 to §16–§19. No finding was reversed.
- Revision 4, after the reviewer's review of `92608bd`:
  - Treats the two cross-concern models as patterns that may describe different levels, and states that a configuration id carries membership but not atomic correspondence (§3.1, §3.2).
  - Adds §4.3 on organizing authority by responsibility as a candidate reading.
  - Recasts §6's kinds of content as independent dimensions.
  - Carries the four kinds of plugin contribution through §7, §12 and §14, and lists what the Mad Lib needs beyond option shape.
  - Qualifies nesting as one contributor to scoped reasoning, separates four scopes, and adds a nested example with differences above and below (§9).
  - Adds how meaning, terminology and position cooperate (§13).
  - Removes the unmeasured "about half", and distinguishes ownership prose from implemented capabilities and delegation's needs from their sufficiency (§15).
  - Records the 5 November summary as available and the discussion itself as not (§1).
  - Adds questions 11–12, a routing table and the O2 synthesis requirement (§16).

  No measurement changed.
