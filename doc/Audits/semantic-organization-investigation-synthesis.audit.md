# Semantic Organization Investigation Synthesis: findings, open decisions and candidate follow-ups for #209

## Status

- **Synthesis of an audit series.** It restates findings from the five #209 audits and adds no new measurement. Where a finding here and its source audit differ, the source audit governs.
- **Findings** are Informative, with each source audit's classifications ([Convention], [Implementation], [Owner], [Unresolved], [Target]).
- **Open decisions, candidate follow-ups and the proposed disposition** are Draft-Assumptions (`DocumentContentClassificationConvention-V1.md`). None is authorized by this document.
- It changes no convention, registry, runtime behavior, package, pin or consumer repository. All #209 non-goals stand. The shared addressing contract's Deferred decisions (D1–D6) stay open.

## 1. The investigation

calculogic-validator#209 asked how Calculogic's conventions can make the implicit semantic organization, responsibilities and relationships in authored software explicit, inspectable, configurable and reusable, beyond the UI configurations where the conventions grew. It ran in five read-only stages:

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
- Role meaning is held in the master list and in Naming's Builtin registry, which disagree on `adapter`'s status without a check (stage 6 §4) [Implementation].
- The Builtin/Custom registry lifecycle already separates canonical meaning, Builtin policy, consumer-owned Custom values and consumer adoption (stage 6 §5) [Implementation].
- Pointers, identical copies and a divergent React App set coexist; only pointers are checked (stage 6 §6, §8) [Implementation].
- The packaged addressing draft ships without its governing contract (stage 6 §7) [Implementation].

**One pattern recurs across the stages: declare knowledge once at its ownership boundary, derive instances deterministically, and keep judgment with its owner.** It appears in Naming and Tree registries, registry reference edges, `tree-codebase` addressing, Tree's B2 check and the registry lifecycle (stage 3 §6, stage 5 §6, stage 6 §5) [Implementation]. Whether it generalizes to configuration relationships and documentation is a study question (stage 3 §9 question 6) [Unresolved].

## 3. Open owner decisions

Grouped by subject, with the audit that raised each. Decisions marked **root** unblock others.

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
| Ordering and addressing | Which code order CCS's order rule governs; D1 inputs (counting rule, reference evidence, observed versus written positions); D2 inputs (CCPP mapping) | stage 5 §11 q1–q3 | D1, D2 owners (#128) |
| Endpoints | Declared reference forms for relationship sections, or resolution rules in a check | stage 5 §11 q4 | O1 for skeleton ownership |
| Naming | Whether role meanings and Builtin definitions need an alignment check (O11) | stage 6 §12 | — |
| Semantic knowledge | Where Calculogic's interpretation of API and tool semantics would be owned, with its evidence and version scope | stage 4 §9 q5; stage 6 §10 | a consumer need |

## 4. Separately scoped candidates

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
| Naming | `adapter` alignment | stage 6 §13.7 |
| Profile inputs (#128) | `code-file` counting rule, granularity and reference evidence, when the first code-file slice opens | stage 5 §11 q1; stage 4 §9 q4 |
| Convention decisions (#192) | Non-UI applicability, membership and role questions | stage 1–2 §8; stage 3 §9 |

Not warranted by the investigation: a parser, an addressing or marker grammar, annotation requirements or retrofits, a semantic registry, a relationship model or taxonomy, a checking or comparison capability, code-to-JSON conversion, a shared conventions repository or package, a synchronization service, or document migration.

## 5. Proposed disposition of #209

Draft-Assumption, for the owner after independent review of this synthesis.

- **Deliverables.** #209 asked for an audit (stages 1–5 cover the areas and the reference scenario at three levels), a documentation-ownership proposal (stage 6 §11–§12, including where the overarching model could live) and proposed follow-up slices (stage 6 §13 and §4 above). On that reading, the investigation's deliverables are complete.
- **Routing.** Findings on roles and naming go to #192; findings on addressing go to the shared addressing contract and #128, as #209 specified.
- **Next decision.** O1, the semantic owner of the general conventions, is the root of the ownership decisions. The identity, relationship, representation and addressing decisions in §3 don't depend on it.
- **Closure.** #209 stays open until this synthesis and the proposed disposition have been reviewed. Closing it would not decide any open question; each follow-up would be tracked in its own issue.
