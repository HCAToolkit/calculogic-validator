# Semantic Organization Investigation Synthesis: findings, open decisions and candidate follow-ups for #209

## Status

- **Synthesis of an audit series.** It restates findings from the five #209 audits, which record six stages, and adds no new measurement. Where a finding here and its source audit differ, the source audit governs.
- **Findings** are Informative, with each source audit's classifications ([Convention], [Implementation], [Owner], [Unresolved], [Target]).
- **Open decisions, candidate follow-ups and the proposed disposition** are Draft-Assumptions (`DocumentContentClassificationConvention-V1.md`). None is authorized by this document.
- It changes no convention, registry, runtime behavior, package, pin or consumer repository. All #209 non-goals stand. The shared addressing contract's Deferred decisions (D1–D6) stay open.

## 1. The investigation

calculogic-validator#209 asked how Calculogic's conventions can make the implicit semantic organization, responsibilities and relationships in authored software explicit, inspectable, configurable and reusable, beyond the UI configurations where the conventions grew. It ran in six read-only stages, recorded in five audits (stages 1 and 2 share one):

| Stage | Audit | PR |
|---|---|---|
| 1–2 Semantic foundations | `semantic-organization-foundations.audit.md` | #210 |
| 3 Relationships and evidence | `relationships-and-evidence.audit.md` | #211 |
| 4 Representation granularity | `representation-granularity.audit.md` | #212 |
| 5 Deterministic reasoning and addressing | `deterministic-reasoning-and-addressing.audit.md` | #213 |
| 6 Documentation ownership and interoperability | `documentation-ownership-and-interoperability.audit.md` | #214 |

The reference scenario, MotionLab's `scripts/sync-mediapipe-wasm.mjs`, was used throughout as a test case, not as a definition of scope.

## 2. Established findings

Each line summarizes findings of the cited audit; classifications are those audits'.

**The configuration model already reaches beyond UI, in practice and in principle.**
- Non-UI configurations exist in both the Validator and the React App, and the canonical text treats a configuration without Build only as a rare fallback (stage 1–2 §4) [Implementation, Convention].
- Concern, file role, hierarchical type and membership are separate dimensions (stage 1–2 §4.3) [Implementation].
- `cfg-id` is an observed stable identifier carrier across moves and an extraction; reading it as definition identity is a candidate interpretation (stage 1–2 §3) [Implementation, Unresolved].
- Several CCS first principles read as domain-general, with UI- or React-specific definitions. This is an investigation reading where CCS doesn't state it (stage 5 §9) [Convention, Owner].

**Relationships are already stated; what's missing is a declared, typed model for configurations.**
- NL documents state many relationship meanings in prose, including negative dependencies, complete importer lists and delegated ownership (stage 3 §3) [Implementation].
- Authored statements compared with the direct import graph were informative in both directions, including one undefined term and one NL-to-code identifier drift (stage 3 §5) [Implementation].
- Registry reference edges are an existing typed, declared relationship model: type declared once, instances derived deterministically, meaning kept with the owning slice, observation kept apart from judgment (stage 3 §6) [Implementation].
- Relationship knowledge comes from code, from owned semantic rules, from developer intent and from declared constraints. The design question is which knowledge is made explicit once so that instances can be recovered (stage 3 §8) [Unresolved].

**Representation density is a separate decision from semantic applicability.**
- One organization is represented at different densities across files and repositories (stage 4 §2, §4) [Implementation].
- No runtime consumer of file headers or atomic comments was identified in the inspected Validator scope; review is the only synchronization found (stage 4 §3) [Implementation].
- In the React App, 97 atomic comments show candidate NL-section drift under the stage 4 method (stage 4 §4.2) [Implementation].
- Redundant authorship and useful repeated representation are different; the evidence favors reducing independent authorship, not representations (stage 4 §7) [Implementation].

**Positions, references and order need explicit contracts before they can be checked.**
- CCPP bracket tokens locate NL sections; structural addresses locate occurrences. In the Validator the tokens are many-to-one (192 of 212 comments share a token) (stage 5 §3) [Implementation].
- Source order and NL order differ in legitimate code, in three patterns; source order stays the addressing authority and other comparisons need explicit contracts (stage 5 §4) [Implementation, Convention].
- Plain lookup cannot determine whether relationship endpoints are valid; each written form needs its resolution rule (stage 5 §5) [Implementation].
- Reference evidence (binding, callee, arguments, dependencies) supports correspondence without establishing identity (stage 5 §7) [Implementation].
- A grouping can be proposed deterministically only under a declared selection rule, and checking a declared group's structure is not semantic or behavioral verification (stage 5 §8) [Implementation, Target].

**Ownership of meaning, storage, distribution, versioning and enforcement are separable, and today's claims address different ones.**
- The Validator's own statements scope its authority to implementation and product documentation; consumers and #209 state the broader claim (stage 6 §3) [Implementation].
- "Calculogic Architecture" is named once as an owner, in the master list's header (stage 6 §3) [Implementation].
- The master list's owner table already gives role meaning and runtime eligibility different owners: the Role Semantics Definitions entry owns meaning, and the resolved Naming registry set owns eligibility. `adapter` is admitted at runtime without a definitions entry; the list documents roles like it as legacy exceptions to its eligibility gate. The observed difference is a documented exception between two facts, not an unexplained disagreement. No check compares the registry's dependent copies with the entries they copy (stage 6 §4) [Convention, Implementation].
- The Builtin/Custom registry lifecycle already separates canonical meaning, Builtin policy, consumer-owned Custom values and consumer adoption (stage 6 §5) [Implementation].
- Pointers, identical copies and a divergent React App set coexist; only pointers are checked (stage 6 §6, §8) [Implementation].
- The package co-distributes the conventions and their implementation from the same selected revision. That facilitates compatibility; it doesn't by itself establish that their contents agree (stage 6 §2.3, §7) [Implementation].
- The packaged addressing draft ships without its governing contract (stage 6 §7) [Implementation].

**One pattern recurs across the stages: declare knowledge once at its ownership boundary, derive instances deterministically, and keep judgment with its owner.** It appears in Naming and Tree registries, registry reference edges, `tree-codebase` addressing, Tree's B2 check and the registry lifecycle (stage 3 §6, stage 5 §6, stage 6 §5) [Implementation]. Whether it generalizes to configuration relationships and documentation is a study question (stage 3 §9 question 6) [Unresolved].

## 3. Area 4: shareable configurations and configurable patterns

#209 area 4 asked how configurations could be shared, composed and parameterized. Each topic below separates what the audits established from owner philosophy, unresolved questions and target capabilities. This is a summary of the source audits' findings; it doesn't propose a composition model, and the decisions it points to are in §5.

| Topic | Established evidence | Owner philosophy | Unresolved | Target |
|---|---|---|---|---|
| **Reusable definition versus configured instance** | Definition identity has carriers today: `cfg-id` and `shell-id` in titles, headers and atomic comments. Configured instance identity has no counterpart in the addressing contract's §8 list and is described only in the React App's historical architecture summary (stage 1–2 §3) [Implementation, Target, historical source] | A configuration used, cloned or shared elsewhere is not the same thing as its definition; stage 1–2 §3 records this as a conceptual distinction that doesn't depend on the Builder [Owner] | The lifecycle of configured instances (clone, fork, merge, officialization); stage 1–2 §8 found it not yet warranted | "Builder entity IDs" intended to survive moves |
| **Composite and constituent configurations** | CCS §5 nests through Build anchors, which is UI-specific; its promotion criterion (structure, reuse, lifecycle) is domain-general. ProjectShell wraps others; definitions are owned in one repository and consumed in another (stage 1–2 §5) [Convention, Implementation] | The reference script read as three configurations; owner-inspired and illustrative (stage 1–2 §5) [Owner] | No canonical way to say a non-UI configuration is part of another; how membership is expressed, and membership versus participation (stage 1–2 §4.3; stage 3 §4, §9 q1) | Project-level bundles and per-configuration folders, neither of which exists in the React App (stage 1–2 §5) |
| **Parameterizing ordinary code constructs** (Mad Lib-style: a construct with fillable values) | A parser recovers an import's specifier and bindings. Which values are meant to be configurable, which components form a reusable unit and which combinations are compatible are not recoverable from the code and are not in today's comments (stage 4 §6.4) [Implementation] | Ordinary constructs, such as an import or a `cpSync` call, as reusable patterns with configurable values (#209 area 4) [Owner] | How much comes once from reusable semantic definitions (what an ES module import is) and how much needs configuration-specific intent (stage 4 §6.4) | Builder options: `cpSync`, `mkdirSync` as options; `node:fs` as a value (stage 4 §8) |
| **Composition, requirements, compatibility, recommendations, provenance** | The NL skeleton's relationship sections (§1.3, §2.3, §6.3, §9.3) carry relationships in prose; practice expresses more kinds than the template prompts. Necessity appears in prose ("Requires anchors from cfg-appFrame"). A recommendation has no representation anywhere. Provenance evidence supports intended shared origin, not coherence (stage 1–2 §5; stage 3 §3, §7) [Convention, Implementation]. "Shared" has three senses that stay apart: a shared definition, a project-global atom, a user-shared configured instance (stage 1–2 §5) | Recommended companions, sharing and officialization (#209; React App summary) [Owner] | A typed, domain-general relationship model (stage 1–2 §5); where necessity (required, compatible, recommended) is recorded so that a recommendation never becomes an implicit requirement (stage 3 §9 q4) | Sharing and recommendation in the Builder |

## 4. Area 8: code-to-JSON and Builder interoperability (target capability)

#209 area 8 is a target capability [Target]. Implementing it is a non-goal of #209 and is not authorized; the stages instead established what knowledge such a representation would draw on and where that knowledge comes from.

| Knowledge source | What it supplies | Where it stands today |
|---|---|---|
| **Source code** | Structure, bindings, expressions, current values | Recoverable by a parser (stage 4 §6.2, §6.4). Reference evidence such as binding, callee and arguments supports correspondence without establishing identity (stage 5 §7) [Implementation] |
| **Reusable semantic definitions** | Interpretation, constraints, configurable patterns | Calculogic's interpretation of API and tool semantics is stated per finding (for example `cpSync`, with its Node check); no document owns it and no consumer requirement for it was established (stage 4 §6.3; stage 6 §10) [Unresolved] |
| **Developer declarations** | Boundaries, responsibilities, intent | Authored only: NL documents, file headers and section comments. Not recoverable from code (stage 4 §6.2, §7) [Implementation] |
| **Structural addressing** | Occurrence positions | `tree-codebase` addresses exist; an address is "a position, not an identity". The `code-file` profile's inputs are D1, owned with #128 (stage 5 §3, §6) [Convention, Implementation] |
| **Identity contracts** | Correspondence across representations and edits | `cfg-id` is an observed carrier. Persistence across renames and moves is Deferred in the addressing contract. Per-atom identity is the one need code alone may not supply, and ties to the bounded identity decision (stage 1–2 §3, §8; stage 4 §8) [Implementation, Unresolved] |
| **Relationship knowledge** | Composition, dependencies, compatibility | Prose relationship sections; a derivable import graph; registry reference edges as an existing typed, declared model; no typed form for necessity (stage 3 §3, §5, §6) [Implementation, Unresolved] |

Findings that bear on it:
- Consumers need different projections of the same knowledge, and needs vary by task; authoring at the finest level any consumer could need would make every file carry requirements that don't exist yet (stage 4 §8) [Unresolved, Target].
- Projections can be composed from authoritative sources at their ownership boundaries without a central store, following the registry-edge and regenerated-report pattern (stage 4 §8) [Unresolved].
- Each piece of knowledge a code-to-JSON form or a Builder projects needs one owned, citable source that it can consume without the Validator's runtime (stage 6 §4, §10) [Implementation, Target].
- Its prerequisites are decisions already listed in §5: the identity decision, D1 inputs, and the ownership of reusable semantic knowledge.

## 5. Open owner decisions

This table is an index, grouped by subject. It doesn't replace the decision records in the source audits: stage 6 §12 (O1–O11, with owners and dependencies) and each audit's questions section govern, including any qualification shortened here. Decisions marked **root** unblock others.

| Subject | Decision | Raised in | Depends on |
|---|---|---|---|
| **Ownership (root)** | Semantic owner of the general conventions, including whether a Calculogic Architecture boundary is identified (O1); home of the overarching model (O2) | stage 6 §12 | — |
| Ownership | Organization of general conventions and product contracts (O3); CCS general versus specific content (O4); copies as pointers or checked copies (O7); development governance (O10); distribution and versioning (O9) | stage 6 §12; stage 1–2 §8 q6 | O1 |
| Ownership | Shared explanation of the reference scenario (O8) | stage 6 §11.3 | O2 |
| Independent, any time | React App divergent set: status, authority, consumers (O6); addressing-contract distribution (O5) | stage 6 §12 | — |
| Identity | A bounded configuration identity decision, keeping the dimensions separable; where the code-to-NL link lives; what relationship endpoints attach to | stage 1–2 §8 q3; stage 3 §9 q3; stage 4 §9 q3 | ownership not required |
| Non-UI applicability | How concerns, roles and membership express structure outside UI; absent-concern form; `cfg-` document types; skeleton header fields; relationship-section prompts | stage 1–2 §8 q4, q5, q7; stage 3 §9 q5 | #192 Finding C |
| Relationships | Membership versus participation; which relationship statements are checkable and what their terms mean; where necessity (required, compatible, recommended) is recorded | stage 3 §9 q1, q2, q4 | — |
| Representation | Atomic-comment fields by knowledge source (CCPP); React App section-identifier drift; who decides the level and whether levels mix deterministically | stage 4 §9 q1, q2, q4 | — |
| CCS wording | Locality's `builder/configs/` versus Folder Mapping's `src/configs/` in the same document; not decided by any audit | stage 5 §9, §11 q5; stage 6 §9, O4 | CCS's owner; O4 depends on O1 |
| Ordering and addressing | Which code order CCS's order rule governs; D1 inputs (counting rule, reference evidence, observed versus written positions); D2 inputs (CCPP mapping) | stage 5 §11 q1–q3 | D1, D2 owners (#128) |
| Endpoints | Declared reference forms for relationship sections, or resolution rules in a check | stage 5 §11 q4 | O1 for skeleton ownership |
| Naming | Whether `adapter` needs semantic finalization, whether its legacy exception remains appropriate, and whether a check of dependent copies is wanted that recognizes the list's documented authority and exception boundaries (O11) | stage 6 §4, §12 | the master list's owner, with Naming, under the list's existing owner table; O1 only if the list's semantic owner changes |
| Semantic knowledge | Where Calculogic's interpretation of API and tool semantics would be owned, with its evidence and version scope | stage 4 §9 q5; stage 6 §10 | a consumer need |

## 6. Separately scoped candidates

Candidates only. Each needs its own issue, owner decision and review. None is authorized here.

| Kind | Candidate | From |
|---|---|---|
| Decision record | O1 and O2 | stage 6 §13.1 |
| Documentation, React App | Investigate, then label, relocate or retire the divergent set | stage 6 §13.2 |
| Documentation, Validator | Classify general conventions apart from product contracts (after O1) | stage 6 §13.3 |
| Documentation, React App | Replace identical copies with checked pointers (after O1) | stage 6 §13.4 |
| Documentation | Proportionate shared foundations: overarching model and reference-scenario explanation (after O2) | stage 6 §13.5 |
| Distribution review | Addressing-contract distribution | stage 6 §13.6 |
| Synchronization finding, React App | Confirm the stage 4 drift matches by hand before any remediation | stage 4 §9 q2 |
| Naming (#192) | `adapter` semantic finalization, review of its legacy exception, and whether a dependent-copy check should exist (O11); no remediation presumed | stage 6 §13.7 |
| Profile inputs (#128) | `code-file` counting rule, granularity and reference evidence, when the first code-file slice opens | stage 5 §11 q1; stage 4 §9 q4 |
| Convention decisions (#192) | Non-UI applicability, membership and role questions | stage 1–2 §8; stage 3 §9 |

Not warranted by the investigation: a parser, an addressing or marker grammar, annotation requirements or retrofits, a semantic registry, a relationship model or taxonomy, a checking or comparison capability, code-to-JSON conversion, a shared conventions repository or package, a synchronization service, or document migration.

## 7. Proposed disposition of #209

Draft-Assumption, for the owner after independent review of this synthesis.

- **Deliverables.** #209 asked for an audit (stages 1–5 cover the areas and the reference scenario at three levels; §3 and §4 summarize areas 4 and 8), a documentation-ownership proposal (stage 6 §11–§12, including where the overarching model could live) and proposed follow-up slices (stage 6 §13 and §6 above). On that reading, the investigation's deliverables are complete.
- **Routing.**
  - Naming and role findings go to #192: O11, non-UI applicability of roles, and membership.
  - Addressing findings go to #128 and the existing addressing investigation: D1 and D2 inputs, the order rule, and endpoint resolution (stage 5 §11 q1–q4).
  - The other owner decisions (O1–O10, identity, relationships, representation, semantic knowledge and the CCS wording) go to a durable decision backlog or to separately scoped issues, opened when an owner takes a decision up.
  - No implementation issues are opened from this synthesis.
- **Next decision.** O1, the semantic owner of the general conventions, is the root of the ownership decisions. The identity, relationship, representation and addressing decisions in §5 don't depend on it.
- **Closure.** #209 can close as a completed investigation once this synthesis is approved and merged, provided the routing above exists. Closing it decides no open question; the source audits' decision records remain the reference for each.
