# Calculogic Architecture Convention Boundaries Proposal: O3 and O4 for owner review

## Status

- **Proposal for owner review (#217).** Every proposal here is a Draft-Assumption (`DocumentContentClassificationConvention-V1.md`). Nothing is adopted; O3 and O4 stay open until the owner records a decision in #217.
- **Basis.** The owner adopted P1 and P2 of `calculogic-architecture-ownership-proposal.audit.md` in #217: Calculogic Architecture is the logical semantic ownership boundary for the shared conceptual model and explicitly scoped shared conventions, under that proposal's inclusion criteria (§4.3) and authority boundaries (§5).
- **Evidence.** The nine documents of stage 6's preliminary general set, read section by section on `main` at `896ac82`, and the stage 5 §9 reading of CCS. Stage 6 and stage 5 govern where a finding differs. The supplementary clarification (`coordinated-organization-clarification.audit.md`, #221, merged at `d9e15bd`) is cited where it bears on a row; none of its questions is adopted or resolved here.
- It changes no document, convention, owner statement, index entry, registry, runtime behavior, package, pin or consumer repository, and it establishes no annotation requirement. It introduces no schema, registry or classification machinery: the dimensions below are ordinary table columns. Each change it implies is a separately scoped follow-up (§8).
- Revised after independent review (§10).

## 1. The two decisions

| Id | Decision (stage 6 §12) | Owner | Depends on |
|---|---|---|---|
| O3 | Organization: document- or section-level classification of the general conventions and Validator product contracts | O1's owner, with the Validator for its contracts | O1 (adopted) |
| O4 | Which CCS content is general and which is UI- or React-specific | CCS's owner | O1 (adopted) |

## 2. Findings that shape the answer

- **Documents mix owners, scopes and kinds of content.** Of the nine documents, five combine shared meaning with technology-specific material, procedures or other owners' content (CCS, CCPP, the NL skeleton, NL-First Workflow, the master list), and one belongs mainly to another owner (the addressing draft) [Implementation].
- **Fact-level ownership already exists.** The master list's "Semantic authority and synchronization" table gives each taxonomy fact one owner and names its dependent copies: the usage-guidance sections and the registry `definition` fields depend on the Role Semantics Definitions entries. Its "Validator taxonomy compatibility" section states that the list "owns taxonomy semantics" and "does not own the runtime role inventory" [Convention].
- **One owner statement exists.** The master list's status block reads "Owner: Calculogic Architecture / Repo Naming Contract". None of the other eight declares an owner (stage 6 §3) [Implementation].
- **Some authority is explicitly unresolved.** CCPP §3.3.1 is an "Informative clarification" that "adds no new requirement, field or syntax", and states that the `Catalog:` vocabulary's "authority remains unresolved" [Convention].
- **The addressing draft scopes itself.** It is "authoritative for its own host/concern-slot grammar within its declared and closed scope" [Convention].
- **CCS states general principles in UI and React terms.** Stage 5 §9 read most first principles as general in intent with UI-specific definitions [Convention, Unresolved].
- **The documented file layouts disagree** (§5) [Convention, Unresolved].
- **The conventions cooperate, and no document says how.** The clarification found the main gap is how CCS, CSCS, CCPP and Structural Addressing compose: how a configuration's organization is established, expressed in each concern file and document, positioned, put in correspondence and related (clarification §8, question 6) [Unresolved].

## 3. Proposed organization (O3)

### 3.1 Independent dimensions

Ownership is one of several things a classification records. They vary independently and are kept in separate columns.

| Dimension | Question | Values used here |
|---|---|---|
| **Owner** | Who decides what this content means? | Calculogic Architecture; a capability (Validator Naming, Structural Addressing, Builder); a consumer (React App, MotionLab); upstream; unresolved |
| **Responsibility** | What does the content govern? | shared conceptual model; shared convention; capability contract or guidance; product organization; working procedure; upstream semantics |
| **Applicability** | Where does it apply? | broad; or a named scope (UI configurations, configuration work, TypeScript and React, CSS) |
| **Content type** | What kind of text is it? | definition or rule; template; technology binding; procedure or checklist; example; reference to another document |
| **Authority relationship** | Is it the source, or does it depend on one? | authoritative; dependent copy of a named source; informative clarification; draft |
| **Declaration granularity** | At what level is the owner declared? | document; section; fact |

A technology binding, for example, can be shared, scoped to TypeScript, owned by Calculogic Architecture and restated as a dependent copy elsewhere, all at once.

### 3.2 Granularity

- Ownership is declared at the coarsest level that is accurate: a document, then a section, then a fact. The master list's owner table is the model for fact level.
- **Ownership and applicability need not share a granularity.** A document can have one owner and sections with different scopes; a scope difference alone doesn't call for a separate owner declaration.
- No document is assigned to Calculogic Architecture as a whole because most of it is shared meaning. Finer granularity is used only where a coarser classification would hide a material difference in owner, responsibility or authority.

### 3.3 Technology bindings: owner by responsibility

Technology specificity alone neither assigns a binding to Calculogic Architecture nor excludes it. The owner follows the responsibility the binding governs:

| A binding that… | Owner |
|---|---|
| defines how shared meaning is represented in a technology, for any Calculogic codebase using it, and meets the adopted inclusion criteria | Calculogic Architecture, scoped to that technology |
| places files or code within one product's own tree | that product (consumer) |
| defines how a capability interprets, checks or generates content | that capability |
| is the technology's own language or API semantics | its upstream project |

Examples: the mapping of concerns onto TypeScript and CSS file kinds, and comment syntax per language, are shared bindings. A product's folder placement belongs to the product. How Naming reads file extensions belongs to Naming. How a Builder generates TypeScript belongs to the Builder.

### 3.4 Section map

Rows are split only where a dimension differs materially. "CA" is Calculogic Architecture.

| Document | Content | Owner | Responsibility | Applicability | Content type | Authority |
|---|---|---|---|---|---|---|
| **CCS** | see §4 | | | | | |
| **CCPP** | §1 purpose; §2 comment types; §3 the atomic comment as a compressed NL projection anchored on an NL section number | CA | shared convention | configuration code | definition or rule | authoritative |
| | §3.1–§3.7 required fields and line formats | CA | shared convention | configuration code | rule | authoritative; classification adds no requirement. Whether a comment's content can be defined once, so the Builder generates it from `meta` and developers write it by hand, is clarification question 10; generating it stays the Builder's (§3.3) |
| | §3.3.1 annotation dimensions | CA | shared convention | configuration code | clarification | informative, as it states |
| | `Catalog:` vocabulary | **unresolved** | — | — | — | unresolved, as §3.3.1 states; this proposal doesn't assign it |
| | §4 comment syntax per language and concern-to-file mapping | CA | shared convention | named languages | technology binding | authoritative for syntax; the concern-to-file sentence restates CCS Folder Mapping |
| | §5 NL alignment; §6; §8; §9 | CA | shared convention | configuration code | rule, checklist | authoritative |
| | §7 examples (TS, CSS) | CA | shared convention | TypeScript, CSS | example | illustrative |
| | §10 addressing cross-reference | Structural Addressing for the grammar | — | — | reference | the token-to-address mapping stays D2 (#128) |
| **CSCS** | whole document | CA | shared convention | broad | rule, checklist | authoritative |
| **General NL Skeletons** (Configuration-Level and ProjectShell-Level alike) | 1–10 structure and numbering; the purpose, contracts, concern, assembly and passes sections as template slots | CA | shared convention | configuration work | template | authoritative. Sections 3–8 are fixed slots per concern with continuous sequences inside each; that is the clarification's two cross-concern patterns at different levels (§3.1). Their role in cross-concern correspondence stays D2 (#128) |
| | Semantic Notes: configuration as semantic module, atomic components, hierarchical types, orthogonality | CA | shared conceptual model | broad | definition | authoritative; restates CCS |
| | Semantic Notes: `src/configs/…`, `src/projects/…`, CSS-module file names | open (§5) | product organization or shared binding | TypeScript and React | technology binding | in the §5 reconciliation scope |
| | §2.1 "TypeScript Interfaces": the slot for the configuration's data model is shared; the TypeScript interface form is a binding | CA | shared convention | slot: broad; form: TypeScript | template; technology binding | authoritative |
| | §2.3 dependencies "UI libs", "Routing"; concern sections 3–8 | CA | shared convention | UI configurations | template | authoritative |
| | §9.1 file structure | open (§5) | product organization or shared binding | TypeScript and React | technology binding | in the §5 reconciliation scope |
| | §9.2 `index.ts` assembly | CA | shared convention | TypeScript and React | technology binding | authoritative |
| | §10.2 export checklist (breakpoints, accessibility) | CA | shared convention | UI configurations | checklist | authoritative |
| | addressing and numbering notes | Structural Addressing for the grammar | — | — | reference | draft-aligned |
| **NL-First Workflow** | NL precedence: no code that the NL skeleton doesn't describe first; NL updated before code | CA | shared convention | configuration work | rule | authoritative |
| | "Implementation reminder": concern-to-file kinds | CA | shared convention | TypeScript, CSS | technology binding | dependent copy of CCS Folder Mapping |
| | `doc/nl-config/`, `doc/nl-shell/`, `src/builder/...` | open (§5) | product organization | host repository | path | in the §5 reconciliation scope |
| | §0–§2 steps and enforcement checklist, addressed "For AI / You" | CA for the steps' convention content | working procedure | configuration work | procedure | whether it is shared development governance stays with O10 |
| **Document Content Classification** | whole document | CA | shared convention | broad | definition | authoritative |
| **Terminology Scoping** | `canonical_*` terms; usage guidance | CA | shared convention | broad | definition | authoritative |
| | `address_host` | CA for the term | shared convention | addressing | definition | the grammar it names stays Structural Addressing's |
| | `ui_host_surface`, `host_owner` | CA | shared convention | UI host composition | definition | kept with the other terms; bounded scope is no reason to move them |
| **Addressing draft** | grammar, host letters, concern slots, nesting, examples, deferred decisions | Structural Addressing | capability contract | React App scope, as it states | rule | authoritative within its scope; O5 unchanged |
| | the conceptual need to locate nested occurrences | CA | shared conceptual model | broad | — | no text in the draft moves (stage 6 §11.2) |
| **Naming master list** | status block, purpose, scope and adoption policy, filename grammar, segment definitions, concern versus role versus format, delimiter rules, role categories, surfaces, agnostic core meanings, meaning assignments, governance validity rule, semantic naming rules, parsing rules as convention, provenance-token normalization, allowed special cases | CA | shared convention | code files | definition or rule | authoritative |
| | Role Semantics Definitions entries | CA | shared convention | code files | definition | authoritative for role meaning, as the owner table states |
| | usage-guidance sections (Primary Concern, Structural / Composition, Integration / Support, Optional / Future Roles) | CA | shared convention | code files | guidance, examples | **dependent copy** of the entries; adds guidance, never meaning |
| | registry `definition` fields for roles, categories, agnostic core meanings | Naming | capability contract | runtime | summary | **dependent copy**, as the owner table states |
| | runtime category, runtime eligibility, runtime meaning assignment | Naming (resolved registry set) | capability contract | runtime | fact | authoritative, as the owner table states |
| | Validation Rules V1; Validator Rollout Guidance | Naming | capability guidance | Validator | guidance | depends on the list's meaning |
| | Suggested Initial Active Role Set | Naming | capability guidance | adoption | guidance | advice; each consumer decides adoption |
| | Role to Extension Guidance ("Recommended, Non-Binding") | CA | shared convention | named languages | technology binding | non-binding, as it states; Naming's reading of extensions is Naming's |
| | legacy migration and rename policy; rename impact checklist; examples | CA | shared convention | code files | procedure, example | authoritative; examples illustrative |
| | Change Control Rules; Change Policy V1 | CA, with Naming for registry steps | procedure spanning both | — | procedure | follows the owner table: semantic changes originate in the list, registry changes implement them |

Validator product contracts (suite contracts, report schema, rule ids, helper areas, config spec, slice specs) are not in the general set and stay Validator-owned without change.

### 3.5 Conventions and the relationships between them

Owning a convention or a capability contract is different from owning the conceptual relationship between conventions and capabilities.

| What is owned | Owner | Example |
|---|---|---|
| A convention's own content | Its owner in §3.4 | CCS's concern definitions; CCPP's comment fields |
| A capability's contract | The capability | Structural Addressing's profiles, grammar and D1–D6; the Linguistic Foundation's lexical-identity contract; Naming's runtime registry |
| The shared conceptual relationships between them | Calculogic Architecture, as part of the overarching conceptual model (O2, adopted) | How CCS's organization is expressed through CCPP and located by Structural Addressing; how a configuration's organization corresponds across concern files |

The section map assigns owners document by document and section by section. It doesn't define how the conventions compose. That explanation belongs to the conceptual model under O2, which can say how CCS and Structural Addressing cooperate without taking over Structural Addressing's contracts, or any other capability's. Owning the relationship gives Calculogic Architecture no authority over a capability's implementation or contract; each side keeps what §3.4 assigns it (clarification §8, §16) [Draft-Assumption].

### 3.6 Declaration form (recommended, not adopted)

Explicit owner declarations in the authoritative documents, reusing the master list's `Owner:` line. Section- or fact-level qualifications only where §3.2 calls for them. Scope declared separately from owner where applicability differs. The format is settled in the declarations slice (§8).

## 4. CCS: established content and intended applicability (O4)

Three tiers, following stage 5 §9. For the general tier, the established text and the broader intended applicability are recorded separately: adopting O4 records the intended scope and owner of each principle; it doesn't redefine how existing requirements apply to every codebase. How a principle applies to non-UI code stays with #192, and ordering and addressing contracts stay with Structural Addressing (D1–D6).

### 4.1 General principles

| Principle | Established today (CCS text) | Intended applicability (owner philosophy, not yet a rule) |
|---|---|---|
| Configuration is semantic, not a file | expressed through the six concerns and their files | a semantic module independent of how it is filed |
| NL skeleton as the ordering source | concern-indexed numbering 3–8; "the canonical top-down order for all concerns" within a configuration | Authored organization orders a configuration's content. Three qualifications from the clarification: stage 5's "source order stays the addressing authority" applies only to the `code-file` profile's physical occurrences; a configuration's authored organization and a file's physical order are separate layers with their own authority (§4.1); the order of configurations across a project is undefined (question 1). Which representation carries the authored organization depends on the application: the NL skeleton in codebase development, the authored configuration in the Builder. Neither is universally authoritative; the clarification records both directions, recovering and authoring (§4.2) |
| Organizing structure source | Build is "the default structural source for any UI configuration or shell"; without Build, "the highest present non-style concern" (CCS §1, "Structure Source and Fallbacks") | Candidate only, not intended applicability: each configuration has an organizing structure suited to its responsibility, with Build as the UI case (clarification §4.3, question 11). Not adopted; open question 7 below |
| Concerns and hierarchical types are orthogonal | the six concerns against Container, Subcontainer, Primitive | orthogonality of functional and structural axes |
| Purity per concern | DOM, CSS and state rules | each concern keeps to its own responsibility |
| Directional dependencies | Build → BuildStyle / Logic / ResultsStyle; Logic → Results; Knowledge depends on none | dependencies flow one way and never cycle; the concern edges are the UI instance |
| Locality | a configuration "lives in its folder" under a stated root | semantic cohesion; the folder arrangement is a binding (§4.3, §5) |
| Monotonic diffs | relies on NL order | changes stay additive and traceable |
| §2 definition template; §3 atomic components | concern-labelled fields and rules | the template and the atomic model |
| §4 "Knowledge is guidance, not behavior"; "Results is where data ends"; "Use the NL hierarchy to split or merge" | stated with UI examples | as stated |
| §5 promotion criterion (structure, reuse, lifecycle) | promote nested to sibling | as stated |
| §6 change management | NL first, then each concern in order; anchors preserved; per-PR acceptance | semantic consistency between NL and code is the principle; the NL-first sequence is the working procedure (O10 for its governance side) |

### 4.2 UI configurations (shared, scoped)

The six concerns as defined (DOM, CSS, state); Build as the structural source and the "Logic → Knowledge → Results" fallback, as stated (the candidate general form is in §4.1); stable anchors; §4 "Structure vs interaction vs readout" and "No structure in non-structural concerns"; §5 nesting through Build anchors. Bounded applicability doesn't make these product-owned (ownership proposal §4.3).

### 4.3 React and TypeScript binding

| Content | Classification |
|---|---|
| Folder Mapping's concern-to-file kinds (`.build.tsx` structure, CSS-module styles, `.logic.ts` or `.logic.tsx` for hooks, `.knowledge.ts`, `.results.ts`) | shared binding, CA, scoped to TypeScript and React (§3.3) |
| Folder Mapping's and Locality's folder roots | open: shared layout or product placement, decided in the reconciliation slice (§5) |

## 5. Layout reconciliation scope

Recorded as unresolved. This proposal selects no layout and changes no convention.

| Source | Configuration layout | Shell layout | Style file role |
|---|---|---|---|
| CCS Folder Mapping | `src/configs/<configId>/<ConfigName>.build.tsx` | `src/shells/<shellId>/<ShellName>.build.tsx` | `.build.module.css` (configs); `.build.css` (shells) |
| CCS Locality | "under `builder/configs/`" | "or `builder/shells/`" | — |
| NL skeleton, Semantic Notes | `src/configs/<configId>/<ConfigName>.build.tsx`; bundles in `src/projects/<projectId>/` | — | `.build-style.module.css` |
| NL skeleton §9.1, Configuration-Level | `/src/configs/[config-id]/[ConfigName]/` | — | `.build-style.module.css` |
| NL skeleton §9.1, ProjectShell-Level | — | `/src/shells/[shell-id]/[ShellName]/` | `.build-style.module.css` |
| NL-First Workflow | "concern files under `src/builder/...`" | — | — |

The differences are the root (`src/configs/`, `builder/configs/`, `src/builder/`), an extra per-configuration folder level, and the style-file role (`build` against `build-style`). The reconciliation slice compares them against the intended semantic organization, current consumer layouts and the naming master list's role rules, not against which document seems more authoritative.

## 6. Open questions for the owner

The recommended directions come from the independent review. They are for owner consideration, not adopted decisions.

| Question | Recommended direction |
|---|---|
| 1. Technology bindings | Owner per binding, by the responsibility it governs (§3.3) |
| 2. Owner declarations | Explicit declarations in authoritative documents, with section- or fact-level qualifications where needed, and scope declared separately (§3.6) |
| 3. Docs index | Group by responsibility, keeping owner and authority as separate information |
| 4. NL-First Workflow | Distinguish its shared principles from its working procedure; the procedure's governance stays with O10 |
| 5. Terminology Scoping | Keep the shared scoped terms together; don't migrate definitions because their applicability is bounded |
| 6. Folder roots | Decided in the reconciliation slice, with the shared-layout-or-product-placement question (§4.3) |
| 7. Organizing structure | Whether CCS's Build default and fallback express a general principle of an organizing structure per responsibility, and how it would apply to configurations without Build, project organization and documents. No direction recommended; recorded from clarification question 11, with question 1 on cross-configuration order. CCS's owner |

## 7. What does not change

- No document text, owner line, section marker or index entry is added by this proposal, and no annotation requirement is created or widened.
- The master list's owner table, its dependent-copy rules and O11 stay as they are.
- Structural Addressing keeps the addressing draft and the shared contract; D1–D6 and O5 stay open and unchanged.
- The `Catalog:` vocabulary's authority stays unresolved.
- The clarification's qualifications and questions stay open with their routed owners (clarification §16). This proposal resolves none of them, and it establishes no ordering rule, correspondence mechanism or authoritative representation.
- Validator product contracts, Naming and Tree specs and registries keep their owners.
- Consumer repositories, their pointer wording and their copies (O6, O7) are untouched. The adopted O1/O2 decision is unchanged.

## 8. Follow-up slices if adopted

Each needs its own scope and review. None is authorized here.

1. **Owner declarations (Validator repository, docs-only).** Add owner and scope declarations as decided, without changing any rule.
2. **Docs index.** Record owners and responsibilities for the general conventions.
3. **Layout reconciliation.** The §5 scope, including the folder-root question.
4. **CCS and skeleton wording.** Mark the tiers and separate established text from intended applicability, after #192's non-UI applicability decisions where they bear on it.
5. **Consumer wording.** Update "validator-owned" pointer text in the React App and MotionLab, each in its own repository.
6. **O7.** Pointer or checked copy for the React App's identical copies.

## 9. Verification

Section boundaries were read with `grep -nE '^#{1,4} '` on each document in `doc/ConventionRoutines/` at `896ac82`. Quoted text was checked at that revision: the master list's status block, "Semantic authority and synchronization" and "Validator taxonomy compatibility" sections; the addressing draft's §1–§2; CCS §1–§6; CCPP §1, §3.3, §3.3.1, §4, §5 and §10; the NL skeleton's opening notes, Semantic Notes, §2 and §9–§10 in both templates; NL-First Workflow in full; Document Content Classification §1–§3; Terminology Scoping §1–§5. Layout strings in §5 were taken from CCS lines 37–46 and 66–69, NL skeleton lines 48–53, 264–270 and 457–463, and NL-First Workflow line 27. The CCS §1 "Structure Source and Fallbacks" quotations in §4.1 were checked on `main` at `d9e15bd` (CCS lines 48–52, unchanged since `896ac82`). Clarification references are to `coordinated-organization-clarification.audit.md` at `d9e15bd`.

## 10. Revisions

Revised after independent review of `3f3ae1c`: the six combined classes replaced by independent dimensions (§3.1); ownership and applicability granularity separated (§3.2); technology bindings owned per binding by responsibility (§3.3); section map refined for CCPP §3 and the unresolved `Catalog:` authority, the skeleton's §2.1 and Semantic Notes in both templates, NL-First Workflow, and the master list's dependent copies (§3.4); CCS established text separated from intended applicability (§4); layout reconciliation scope widened to NL-First Workflow, the Semantic Notes and the ProjectShell layouts (§5); recommended directions added (§6).

Revised after the merged clarification (#221) and the reviewer's assessment of `e155571`:
- §4.1's ordering row records stage 5's `code-file` scope, the two ordering layers and the undefined cross-configuration order, and that the representation carrying authored organization depends on the application.
- §4.1 adds the organizing-structure row: CCS's established Build default and fallback, with the broader principle as a candidate only; §6 adds question 7.
- §2 and the new §3.5 separate ownership of conventions and capability contracts from ownership of the conceptual relationships between them, which belong to the O2 conceptual model.
- Cross-references on the NL skeleton numbering row (the two patterns at different levels, D2) and on CCPP §3.1–§3.7 (clarification question 10).
- Ownership assignments in §3.4 are unchanged. The former §3.5 is now §3.6.
