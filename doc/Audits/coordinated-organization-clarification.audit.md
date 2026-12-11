# Coordinated Organization Clarification: addressing, concerns and authored structure

## Summary

This audit supplements the #209 investigation (stages 1–6 and the synthesis, `semantic-organization-investigation-synthesis.audit.md`). It responds to an owner clarification: CCS, CSCS, CCPP and Structural Addressing serve one system for organizing meaningful encapsulations across concerns, representations and levels of depth. The investigation examined them mostly one at a time.

For each point in the clarification, it records:
- what repository sources already establish;
- what the investigation underrepresented;
- which conclusions need a qualification.

**Status:**
- **Audit snapshot.** It changes no convention, contract, registry, runtime behavior, report shape or consumer repository.
- **Findings** are Informative. **Questions** (§9) are Draft-Assumptions (`DocumentContentClassificationConvention-V1.md`).
- **No new mechanisms.** It adopts no addressing grammar, correspondence algorithm, offset or namespace mechanism, plugin contract, exporter model or annotation requirement. Addresses quoted from the owner's examples are `Illustrative`.
- **Living-document ideas are cited, not adopted.** Statements from the Interface (Builder) Living Doc keep the doc's own maturity labels and are not decisions, directions or implemented behavior (§1).
- **Deferred decisions stay open.** D1–D6, O3–O11 and all #217 entries stay open. It records evidence for them.

**Main results:**
- **The owner's addressing model is already recorded, in the addressing documents rather than in the investigation's framing (§2).**
  - The draft grammar states "same foundation, different scope" across comments, NL, docs and future JSON or engine projections.
  - The intent note records one foundation across codebase, NL and Builder, and an address that continues from a file into its contents.
  - The shared contract keeps a file-anchored pair as a candidate form.

  Measured: the owner's `A.C.1` for `scripts/sync-mediapipe-wasm.mjs` is exactly the address the implemented `tree-codebase` producer assigns to that file in MotionLab. Stage 5 read the script only under the Proposed `code-file` profile, with neutral ordinals, and didn't connect it to that continuation.
- **Two cross-concern correspondence models already coexist, and neither is stated as the system's model (§3).**
  - The draft grammar shares one structure index across concerns, behind a fixed concern slot. No offsets arise, but each concern's sequence has gaps where a structure has no content in that concern.
  - CCPP and the NL skeleton number each concern on its own and carry the configuration id (`cfg-…`) on section headers and atomic comments. Correspondence across concern files goes through that id, not through position.

  The owner's stated model is continuous sequences per concern, with correspondence and offsets derived. It matches the second model's sequence shape, and it needs a shared ordered organization to derive from.
- **The Interface (Builder) Living Doc holds ideas for that shared order, some labeled "established intent", none adopted; the repository's conventions state none of them (§3.3).**
  - Within a Configuration, the authored Build order is canonical, and each concern view "projects that one structure".
  - An entity's "relative position" must be identical in every tab where it appears.
  - Across a project, the MVP Enneagram example orders configurations by owning concern.
  - The doc explicitly defers "whether per-concern sequences are stored or derived", which is the owner's offset question.

  CCPP still requires section headers "in NL order", and no repository convention says what defines the order of configurations across a project.
- **Stage 5's "source order stays the addressing authority" holds within the `code-file` profile, and needs a scope qualification (§4).** It is that profile's ordering authority for physical occurrences. It is not the authority over how a configuration is organized: CCS already names the NL skeleton as the ordering source, and authored organization exists before generated code. At least two ordering layers are in play. The relation between them is ordering coherence under contract §9.
- **The investigation followed one direction: from existing code to recovered organization (§4.2).** Stage 1–2 chose this deliberately, so that code-to-JSON wouldn't dictate the model. The owner's architecture also runs the other way: definitions are authored and organized first, then expressed as code, JSON and documents. The model has to support both directions. That is a qualification of scope, not a reversal of findings.
- **Hierarchy and graph coexist, and relationship endpoints don't all sit in one addressed snapshot (§5).** In MotionLab, the script, `package.json` and the runtime consumer are tracked occurrences (`A.C.1`, `A.8`, `A.D.F.B.A.3`). The generated `public/mediapipe-wasm` is git-ignored and has no occurrence, and the package files sit in `node_modules`. Relationships can also attach below statement level, for example to one argument of `cpSync`. Stage 5 recorded argument-level reference evidence, but not where a relationship belongs as an organizing question.
- **What counts in a sequence, and what is carried alongside it, is undecided in the repository (§6).** Content that is authored, supplied by a definition, introduced by a representation (generated) or derived can sit between counted items. The living doc settles one case for its MVP: exporter auto-writes "are not atoms". No repository source classifies the rest.
- **The definition vocabulary is open-ended in practice, and the repository has precedents for a core model with contributed content (§7).** The React App's atomic comments use 94 distinct `Catalog:` ids across 27 namespace prefixes, with no declared vocabulary. Only two of them (`layout.group`, `layout.stack`) are among the living doc's 22 MVP core ids. The living doc reserves a `plugin::` ID prefix and describes plugin-registered atomic templates. The Linguistic Foundation and the addressing profiles each own a shared model while profiles supply content. A definition namespace, an occurrence address and a relationship are three different things.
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
| "Interface (Builder) Living Doc – Calculogic", 192-page export supplied by the owner (2026-12-11) | as supplied | The intended Builder model: Universal Foundation §0.6; Configuration Architecture §2.1; Architectural Clarification (October 2026) §2–§3; JSON Prototyping Kit §2, §3, §7; Programming Primitives & Constructs §1, §2, §4, §6–§8; MVP Atomic Catalog V1.0.0 §1–§3; MVP Enneagram Goal, NL and JSON views [Owner] |

**Classification of the living doc.** HCAToolkit's organization profile (`HCAToolkit/.github`, `profile/README.md` at `fb9b5ee`) defines living documents. They "bring together evolving ideas, conceptual models, and research, alongside more developed design notes and specifications". They retain ideas that are relevant, might become useful or "are still uncertain". "An idea appearing in a living document is not necessarily an active direction, an approved decision, or an implemented feature."

The shared contract (§3.2) likewise treats the living documents as "context, not repository authority", and they never override a repository specification. This audit therefore:
- cites each statement with the maturity the doc itself gives it: "established intent", "Deferred", "Finalized", "Potentially for later", an MVP example, or unlabeled;
- marks every such citation [Owner, living doc], with section names and page numbers of the supplied export;
- treats none of them as adopted, current or binding.

Where a living-doc statement differs from a repository source or from the owner's later clarification, both are recorded and neither is chosen.

**Not read.** The Vision document and the Validator living document are not in any examined repository. Nothing here depends on them beyond what the intent note and contract already record.

Classifications follow the earlier audits: [Convention], [Implementation], [Owner], [Unresolved], [Target]. Method and commands are in §11.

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

## 3. Cross-concern correspondence: two existing models

### 3.1 The models in the conventions

| | Model A: shared structure index, fixed concern slot | Model B: per-concern sequences, keyed by configuration |
|---|---|---|
| Source | Draft §4.3, §7: `<Host>.<structure>.<concern>.<node…>`; concern slot `3`–`8` "is always a fixed positional slot" | NL skeleton: each concern section numbers its own atoms (`3.1` Containers, `3.2.n` Subcontainers, `3.3.n` Primitives; Logic `5.2.1`–`5.2.5`). CCPP §3.2: "Section headers for each configuration in NL order", each naming `cfg-id`. CCPP §3.3: each atomic comment names `cfg-id` |
| What corresponds across concerns | The structure index: `A.2.3` (Build) and `A.2.5` (Logic) belong to structure `2` | The configuration id: the Build and Logic section headers for `cfg-q-motivations` |
| Absent concern | No address exists for that slot; the structure index stays | No section header for that configuration in that concern file |
| Sequence per concern file | Has gaps where a structure lacks that concern | Continuous |
| Offsets | Don't arise | Arise between per-concern positions, and are explained by the shared key and order |

Classification: both are [Convention]. The draft grammar is authoritative within its closed scope (contract §7.4). CCPP governs bracket tokens. Their mapping is D2 [Unresolved].

### 3.2 The owner's model against the two

The owner's correction: sequences don't skip letters or numbers because something is absent. Each concern keeps a continuous sequence, and the system has to reason about where the offsets start, above and below an occurrence, "whether offsets or something like a namespace" [Owner].

- **Sequence shape.** This matches Model B, not a literal reading of Model A at the configuration level [Owner; Convention].
- **What correspondence needs.** Correspondence is derivable without authoring offsets when three things are known: membership (which configuration each per-concern item belongs to), the shared order of those configurations, and which concerns each configuration has. Offsets are then a consequence of the organization, as the reviewer noted. Model B already carries membership as the `cfg-id`, which acts as the namespace the owner describes. CCS §2's Concern Entry carries "Concerns present" [Convention].
- **The missing piece in the repository is the shared order.** Within one configuration, the NL skeleton is the ordering source (CCS §1). Across configurations, CCPP requires "NL order", but no repository convention defines it. The skeleton header has a `Project:` field, which stage 1–2 §2.2 found nearly unused. CCS §5 defines nested versus sibling configurations, but not their sequence [Convention; Unresolved]. The living doc states this order (§3.3).
- **Nesting multiplies the question.** Model B's key is per configuration. Corresponding nested encapsulations inside one configuration, across concern files, rely on NL section numbers (CCPP's bracket tokens). Stage 5 §3 found those many-to-one in the Validator (192 of 212 comments share a token) and nearly one-to-one in the React App [Implementation].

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
- **The JSON example looks like Model A.** It keeps every concern key present, even when empty, so the concern position is fixed. The owner's clarification looks like Model B: continuous per-concern sequences. Both may hold at different layers: concern presence fixed in the record, sequences per concern. That is a reading, not a reconciliation [Unresolved].
- **The doc's strongest rule conflicts with observed practice.** "Relative position must be identical everywhere" is not met by stage 5 §4's legitimate code orders (parts before the whole; related declarations kept together). Read as a rule about the authored, Build-anchored sequence, it holds. Read as a rule about each file's physical order, it doesn't. This is the same two-layer distinction as §4.1, and the doc doesn't say which it means [Unresolved].
- **Some configurations have no Build at all**, like the MVP's Workflow-, Knowledge- and Results-owned configurations. For them, "Build order is canonical" needs the project-level ordering or CCS's fallback. Neither repository source nor the doc states how the two combine [Unresolved].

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

| Kind of content | Example | Source |
|---|---|---|
| Authored atomic component | `cpSync(from, to, { recursive: true })` as "Copy files" | Owner's example |
| Definition-supplied structure | What an ES module import is, once per definition | Stage 4 §6.4 [Target] |
| Representation-introduced (generated) structure | Exporter-written React imports, stylesheet imports, component or module shells | MVP Atomic Catalog V1.0.0 §1, "Exporter auto-write layer": "These are not atoms … you never model them in the catalog" (p. 47) [Owner, living doc: MVP] |
| Auxiliary content | File header, section headers, CCPP atomic comments, the script's leading comment, dependency and provenance notes | CCPP §3; stage 5 §7 didn't count the leading comment ("a granularity decision") |
| Derived content | Values or links computed from other occurrences | Stage 3 §8 |

Reading:
- **No source decides which kinds take a position in a sequence.** The draft grammar has no slot for auxiliary content. The contract leaves occurrence types to each profile (§5.1). Stage 5 named comments as a granularity decision [Convention; Unresolved].
- **It bears directly on correspondence.** An authored Builder sequence (Heading, Description, Form, Button) and its exported file (imports, shell, then the four components) contain different occurrences. Positions can't align unless the system knows which kind each occurrence is [Owner; Unresolved].
- **The same construct can be a different kind in different applications.** In one application a React import is generated. In another it may be an authored, configurable component. The kind is a property of how an application models the construct, not of its syntax [Owner].

## 7. Definitions, vocabulary and extension

**In practice.** The React App's atomic comments at `d955ca3` carry 174 `Catalog:` references in 24 files: 94 distinct ids, all dotted, under 27 namespace prefixes. Examples are `layout.shell`, `navigation.tab`, `state.mutation` and `diagnostics.readout`. The Validator's sources carry none. CCPP §3.3.1 records that no canonical catalog vocabulary or ownership definition was identified, and that "its authority remains unresolved" [Implementation; Convention]. CCPP's and NL-First Workflow's examples use `layout.group`. The living doc's MVP core catalog lists 22 ids, such as `ui.text`, `layout.group`, `logic.if`, `logic.on` and `kb.map`. Two of them, `layout.group` and `layout.stack`, occur in the React App's comments. It marks a further set (`meta.comment`, `system.anchor`, `system.doc-block`, …) as "Extended / optional" (MVP Atomic Catalog §2–§3, pp. 49–56) [Owner, living doc: MVP].

The living doc also sketches namespaced ID patterns (`atom::{type}::{slug}`, `kb::{scope}::{type}::{key}`), with reserved prefixes `sys::`, `engine::` and `plugin::` (Programming Primitives & Constructs §4, p. 33). It names plugins that "register components and behaviors", and an atomic palette that is "plugin-backed" while Configurations are "DB-backed" (pp. 20, 187–188). The final ID format is Deferred in the same doc [Owner, living doc].

**Precedents for an open model:**

| Precedent | Shared model owned by | Content owned by | Consumers own |
|---|---|---|---|
| Linguistic Foundation | the foundation: identity mechanics, resolution and ambiguity vocabularies, the profile contract | language profiles: their lexicon content | every interpretation of what they receive |
| Structural Addressing | the shared contract: occurrences, ordering, counting, markers, identity kinds | each profile: its occurrence types, ordering authority and markers | meaning, placement, correctness |

Both let new content arrive without the core knowing it in advance [Contract].

The owner's plugin architecture needs the same property, with more variety. A plugin may:
- extend an existing definition;
- add a representation of a definition in another language, where the operations genuinely correspond;
- add a definition that fits nothing in the MVP catalog [Owner].

Whether either precedent fits is not evaluated here.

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

## 9. Qualifications and questions

**Qualifications to completed findings** (wording only; no measurement changes):

| Finding | Qualification |
|---|---|
| Stage 5 §4, §10 item 4; synthesis line 48: "source order stays the addressing authority" | Scope it to the `code-file` profile's ordering of physical occurrences. Authored organization has its own ordering authority, and the two are related by ordering coherence (§4.1) |
| Stage 5 §7–§8: the script as nine statements; grouping recovered by proposal and declaration | That reading is one representation's structure. The owner's reading, configurations containing atomic components and continuing the repository address `A.C.1`, is a separate, authored structure that corresponds to it (§2, §4) |
| Stage 1–2 §3, §8: code-to-JSON should not dictate the model | Still holds. Read it together with: the model must support authoring as well as recovery (§4.2) |
| Stage 4 §6.4: Level 2 is the proportionate candidate for the script's current documentation | Still holds for MotionLab's documentation. Different applications use different depths of the same organization, from file-level NL-to-code references to full atomic authoring in the Builder (owner's clarification). Depth is a choice per application, not a property of the code [Owner] |

**Questions** [Draft-Assumption], each for its existing owner:
1. **Cross-configuration order.** What defines the order of configurations within a project, which CCPP's "NL order" assumes? The living doc's ideas are candidates: authored Build order, and ordering by owning concern in the MVP example (§3.3). CCS's owner, with O4. It is related to the skeleton `Project:` field (stage 1–2 question 7).
2. **Correspondence model.** Should cross-concern correspondence follow Model A, Model B or a mapping between them (§3)? This includes the living doc's Deferred "stored or derived" question, and which layer its "relative position must be identical" rule governs (§3.3). D2 and the draft grammar's deferred decisions (#128).
3. **Counted and carried content.** Which kinds of content (§6) take positions in a sequence, per profile? D1 and D2 (#128).
4. **Relationship attachment.** At which levels, and on which parts of an occurrence, can relationships attach? With the relationship and identity decisions in synthesis §5.
5. **Definition namespace.** What is the authority of catalog ids, and how do contributed definitions join it? It is linked to CCPP §3.3.1's unresolved `Catalog:` authority and to the plugin architecture. Not a Validator decision.
6. **The conceptual model's composition section.** The model needs a section stating how the pieces in §8 compose, in both directions. O2 (adopted) and O8.

**Effect on #220 (O3/O4).** None of the questions changes who owns CCS, CSCS, CCPP or the addressing documents. The living doc's Universal Foundation §0.A calls the concern terms "metaphorical programming concerns — not literal framework layers or file types" (p. 1) [Owner, living doc]. That is evidence for O4's intended-applicability column, not an adopted rule.

The first question bears on O4: whether cross-configuration order is a general principle or UI-scoped. #220 already keeps NL ordering's code-order contract and the addressing decisions open.

The owner, with the reviewer, decides whether #220 should wait for this clarification or add a cross-reference to it.

## 10. Not covered

- Choosing a correspondence model, ordering contract, offset or namespace mechanism, or address grammar.
- A plugin, exporter, Headless Engine or Builder data model.
- Reading the Vision document or the Validator living document (§1). The Interface living doc was searched for the topics here, not reviewed whole.
- Changing any convention, the draft grammar, the shared contract or #220.

## 11. Verification

| Check | Command or method | Result |
|---|---|---|
| MotionLab addresses | `git -C calculogic-motionlab ls-files` at `202447b`, built into a folder/file tree and passed to `prepareTreeCodebaseAddressedSnapshot` (`structural-addressing/src/structural-addressing-tree-codebase.logic.mjs`) | Root `A`; `bridge` `A.A`, `docs` `A.B`, `scripts` `A.C`, `src` `A.D`; `package.json` `A.8`; script `A.C.1`; `visionRuntime.ts` `A.D.F.B.A.3`. Tracked files only: `public/`, `dist/` and `node_modules/` contribute no occurrences |
| `.gitignore` | read | `node_modules`, `dist`, `public/mediapipe-wasm` |
| Script relationships | `package.json` lines 7–10; `grep -rn mediapipe-wasm src` | `sync-wasm`, `predev`, `prebuild`; `visionRuntime.ts` lines 9 and 12 |
| `Catalog:` ids | `grep -rhoE "Catalog: [a-zA-Z][a-zA-Z0-9.-]*" src` in the React App at `d955ca3` | 174 uses in 24 files; 94 distinct; 27 prefixes; all dotted. Validator `*.mjs`: 0 |
| Living doc | `pdftotext -layout` on the supplied export; searched for order, sequence, address, namespace, plugin, exporter, catalog and Enneagram; sections cited were read in full | Pages computed from form feeds in the extracted text |
| Living-document definition | `HCAToolkit/.github` `profile/README.md` at `fb9b5ee`, lines 29–33 | Quoted in §1 |
| MVP catalog ids against React App ids | ids matched in the MVP core section against the React App's 94 | 22 MVP core ids; 2 shared (`layout.group`, `layout.stack`) |
| Convention text | read at `896ac82` | Draft §3.9, §4.3, §7; contract §5.2, §6.1, §7.1–§7.4, §8, §9; intent note §3, §5; CCS §1, §2, §5; CCPP §3.1–§3.3.1, §5; skeleton lines 105–155 |

`npm test`, `npm run validate:tree` and `npm run validate:naming` results for this branch are recorded in the pull request.

## 12. Revisions

- `746409c`: first version.
- Revision 2: adds the Interface (Builder) Living Doc, classified per the organization's definition of living documents (§1). Adds §3.3. Replaces the [Owner, not verified here] marks for the exporter auto-write layer and the MVP catalog with citations. Adds living-doc candidates to questions 1 and 2, and the §0.A terminology note to the #220 paragraph. No finding was reversed.
