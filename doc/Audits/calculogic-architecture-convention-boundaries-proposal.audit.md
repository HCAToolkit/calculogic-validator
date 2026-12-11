# Calculogic Architecture Convention Boundaries Proposal: O3 and O4 for owner review

## Status

- **Proposal for owner review (#217).** Every proposal here is a Draft-Assumption (`DocumentContentClassificationConvention-V1.md`). Nothing is adopted; O3 and O4 stay open until the owner records a decision in #217.
- **Basis.** The owner adopted P1 and P2 of `calculogic-architecture-ownership-proposal.audit.md` in #217: Calculogic Architecture is the logical semantic ownership boundary for the shared conceptual model and explicitly scoped shared conventions, under that proposal's inclusion criteria (§4.3) and authority boundaries (§5).
- **Evidence.** The nine documents of stage 6's preliminary general set, read section by section on `main` at `896ac82`, and the stage 5 §9 reading of CCS. Stage 6 and stage 5 govern where a finding differs.
- It changes no document, convention, owner statement, index entry, registry, runtime behavior, package, pin or consumer repository. Each change it implies is a separately scoped follow-up (§7).

## 1. The two decisions

| Id | Decision (stage 6 §12) | Owner | Depends on |
|---|---|---|---|
| O3 | Organization: document- or section-level classification of the general conventions and Validator product contracts | O1's owner, with the Validator for its contracts | O1 (adopted) |
| O4 | Which CCS content is general and which is UI- or React-specific | CCS's owner | O1 (adopted) |

## 2. Findings that shape the answer

- **Whole documents rarely have one owner.** Of the nine documents, four hold content for more than one owner or applicability (CCS, CCPP, the NL skeleton, the master list), and one belongs mainly to another owner (the addressing draft) [Implementation].
- **Fact-level ownership already exists.** The master list's "Semantic authority and synchronization" table gives each taxonomy fact one owner and lists its dependent copies; its "Validator taxonomy compatibility" section states that the list "owns taxonomy semantics" and "does not own the runtime role inventory" [Convention].
- **One owner statement exists.** The master list's status block reads "Owner: Calculogic Architecture / Repo Naming Contract". None of the other eight declares an owner (stage 6 §3) [Implementation].
- **The addressing draft already scopes itself.** It is "authoritative for its own host/concern-slot grammar within its declared and closed scope", and the shared contract does not supersede it [Convention].
- **CCS states its general principles in UI and React terms.** Stage 5 §9 read most first principles as general in intent with UI-specific definitions; folder mapping is React- and TypeScript-specific; Locality's `builder/configs/` and Folder Mapping's `src/configs/` differ within the document [Convention, Unresolved].
- **Two file layouts disagree.** The NL skeleton's §9.1 layout is `/src/configs/[config-id]/[ConfigName]/[ConfigName].build-style.module.css` and siblings; CCS Folder Mapping is `src/configs/<configId>/<ConfigName>.build.module.css` and siblings. They differ in the extra `[ConfigName]/` folder and in the style-file role (`build-style` against `build`). Neither document refers to the other's layout [Convention, Unresolved].

## 3. Proposed organization (O3)

### 3.1 Granularity

Ownership is declared at the coarsest level that is true:

1. **Document level** where everything in a document has one owner and one applicability.
2. **Section level** where a document holds sections with different owners or applicability.
3. **Fact level** where one section holds facts with different owners. The master list's owner table is the model; no other document needs it today.

A document is not assigned to Calculogic Architecture as a whole because most of it is shared meaning.

### 3.2 Classes

| Class | Meaning | Owner |
|---|---|---|
| **Shared, broad** | Shared meaning with no domain restriction stated | Calculogic Architecture |
| **Shared, scoped** | Shared meaning with declared applicability, such as UI configurations | Calculogic Architecture, with the scope stated |
| **Technology binding** | How shared meaning maps onto a particular language, framework or file layout | open (§5, question 1); proposed: Calculogic Architecture, scoped to that technology |
| **Capability contract or guidance** | How a capability parses, evaluates, enforces or rolls out a convention | that capability, such as Naming |
| **Other owner** | Content another owner already holds | that owner, such as Structural Addressing |
| **Dependent copy** | A restatement of meaning owned elsewhere | follows its source; the master list's dependent-copy rules apply |

Examples, templates and change-control text follow the owner of the content they illustrate or govern.

### 3.3 Declaration form

Proposed, for the follow-up slice to settle: reuse the master list's existing form, an `Owner:` line in the document's status block, and add one line per section that has a different owner or a scope, such as "Owner: Validator (Naming)" or "Scope: UI configurations". Fact-level tables are added only where a section needs them. The docs index records the owner beside the authority label.

### 3.4 Section map of the general set

| Document | Section or content | Class | Owner |
|---|---|---|---|
| **CCS** | see §4 | mixed | §4 |
| **CCPP** | §1–§3 comment types, required fields, provenance; §5 NL alignment; §6 do and don't; §8 maintenance; §9 review checklist | shared, broad | Calculogic Architecture |
| | §4 language and mapping (comment syntax per language; concern-to-file mapping) | technology binding | §5 q1 |
| | §7 examples | illustrative | follows §3 and §5 |
| | §10 addressing cross-reference | dependent reference | grammar: Structural Addressing; the token-to-address mapping stays D2 (#128) |
| **CSCS** | whole document | shared, broad | Calculogic Architecture |
| **General NL Skeletons** | template contract: the 1–10 structure and numbering; sections 1, 2, 9.3 and 10.1; semantic notes; split-migration policy and provenance continuity | shared, broad | Calculogic Architecture |
| | 9.1 file structure and 9.2 `index.ts` assembly ("Implementation pattern only") | technology binding | §5 q1 |
| | 10.2 export checklist (breakpoints, accessibility) | shared, scoped: UI configurations | Calculogic Architecture |
| | concern sections 3–8 (Build through ResultsStyle) | shared, scoped: UI configurations | Calculogic Architecture; non-UI form is #192 |
| | addressing and numbering notes | dependent reference | grammar: Structural Addressing |
| | paths such as `doc/nl-config/` | host-relative path | stage 6 §9; unchanged |
| **NL-First Workflow** | NL precedence over code; the generation order | shared, scoped: configuration work | Calculogic Architecture |
| | the paths and the AI checklist's file names | host-relative | stage 6 §9 |
| **Document Content Classification** | whole document | shared, broad | Calculogic Architecture |
| **Terminology Scoping** | `canonical_*` terms; usage guidance | shared, broad | Calculogic Architecture |
| | `address_host` | shared term for another owner's concept | Calculogic Architecture names the term; Structural Addressing owns the grammar it refers to |
| | `ui_host_surface`, `host_owner` | shared, scoped: UI host composition | Calculogic Architecture |
| **Addressing draft** | grammar, host letters, concern slots, nesting, examples, deferred decisions | other owner | Structural Addressing, React App scope, as the draft states; O5 unchanged |
| | the conceptual need to locate nested occurrences | shared, broad | Calculogic Architecture (stage 6 §11.2); no text in the draft moves |
| **Naming master list** | status block, purpose, scope and adoption policy, legacy migration and rename policy, filename grammar, segment definitions, concern versus role versus format, delimiter rules, role and category taxonomy, agnostic core meanings, role semantics, decision rubric, semantic naming rules, parsing rules as convention, provenance-token normalization, examples, allowed special cases, rename impact checklist | shared, broad | Calculogic Architecture (already stated) |
| | Validation Rules V1; Validator Rollout Guidance | capability guidance | Validator (Naming), dependent on the list's meaning |
| | Suggested Initial Active Role Set | adoption guidance | Validator (Naming), as Builtin policy advice; each consumer decides adoption |
| | Role to Extension Guidance ("Recommended, Non-Binding") | technology binding | §5 q1 |
| | runtime category, runtime eligibility, runtime meaning assignment | capability fact | the resolved Naming registry set, as the list's owner table already states |
| | Change Control Rules; Change Policy V1 | procedure spanning both | follows the owner table: semantic changes originate in the list, registry changes implement them |

Validator product contracts (suite contracts, report schema, rule ids, helper areas, config spec, slice specs) are not in the general set and stay Validator-owned without change.

## 4. CCS: general, UI-scoped and React-specific content (O4)

Three tiers, following stage 5 §9.

| Tier | CCS content | Class |
|---|---|---|
| **General principles** | Configuration is semantic, not a file; NL skeleton as the ordering source; concerns and hierarchical types are orthogonal; purity per concern (the principle); directional dependencies; locality (the principle); monotonic diffs; §2 configuration definition template; §3 atomic components; §4 "Knowledge is guidance, not behavior", "Results is where data ends", "Use the NL hierarchy to split or merge"; §5 promotion criterion (structure, reuse, lifecycle); §6 change management | shared, broad |
| **UI configurations** | the six concerns as defined (DOM, CSS, state); Build as the structural source and the fallback order; anchors are stable; §4 "Structure vs interaction vs readout", "No structure in non-structural concerns"; §5 nesting through Build anchors | shared, scoped: UI configurations |
| **React and TypeScript binding** | Folder Mapping (`src/configs/<configId>/<ConfigName>.build.tsx` and siblings, CSS modules, `.logic.tsx` for React hooks); Locality's folder paths | technology binding (§5 q1) |

Notes:
- **Reach beyond UI.** Stage 5 §9 recorded that where CCS doesn't state a principle applies beyond UI, general applicability is an investigation reading or owner philosophy. Classifying a principle as shared, broad records the owner's intended applicability; it doesn't by itself define how the principle applies to non-UI code. That definition stays with #192 (non-UI applicability).
- **The UI tier is not product-owned.** Under the adopted inclusion criteria, bounded applicability doesn't make a convention product-owned (ownership proposal §4.3).
- **Locality, Folder Mapping and the skeleton layout.** `builder/configs/`, `src/configs/` and the skeleton's §9.1 layout stay unreconciled. Under this proposal the wording question belongs to Calculogic Architecture as the owner of both documents and is settled in its own wording slice; this proposal doesn't choose one.

## 5. Open questions for the owner

1. **Technology bindings.** Who owns how shared meaning maps onto a technology: CCS Folder Mapping, the skeleton's §9.1–§9.2, CCPP §4, the master list's role-to-extension guidance? Options: (a) Calculogic Architecture, scoped to the technology; (b) the consumer that uses that technology, today the React App; (c) per binding. Proposed: (a), because the bindings say how the shared concern model is laid out in files, the Builder would generate files to them, and the Validator's naming guidance refers to them; none is React App product behavior. A binding stays explicitly scoped and can sit beside bindings for other technologies.
2. **Declaration form.** Is the `Owner:` and `Scope:` line form (§3.3) acceptable, or should section ownership live in the docs index only?
3. **Docs index.** Should the general conventions get their own index section, or an owner column beside the existing authority labels?
4. **NL-First Workflow and governance.** The workflow defines NL precedence (shared meaning) and also reads as a working procedure. Classifying it as a scoped shared convention leaves O10 (shared development governance) to decide the procedure side.
5. **Terminology Scoping's UI terms.** Keep `ui_host_surface` and `host_owner` in the shared document with a declared scope, or move their definitions to the React App's architecture documents later (a migration, separately scoped)?

## 6. What does not change

- No document text, owner line, section marker or index entry is added by this proposal.
- The master list's owner table, its dependent-copy rules and O11 stay as they are.
- Structural Addressing keeps the addressing draft and the shared contract; D1–D6 and O5 stay open and unchanged.
- Validator product contracts, Naming and Tree specs and registries keep their owners.
- Consumer repositories, their pointer wording and their copies (O6, O7) are untouched.

## 7. Follow-up slices if adopted

Each needs its own scope and review. None is authorized here.

1. **Owner declarations (Validator repository, docs-only).** Add the `Owner:` and section `Scope:` lines to the nine documents as decided, without changing their rules.
2. **Docs index.** Classify the general conventions and record their owners (question 3).
3. **CCS and skeleton wording.** Reconcile Locality, Folder Mapping and the skeleton's §9.1 layout, and mark the three tiers in CCS's text.
4. **Consumer wording.** Update "validator-owned" pointer text in the React App and MotionLab, each in its own repository (owner question 5 of the ownership proposal).
5. **O7.** Pointer or checked copy for the React App's identical copies, now unblocked by O1.

## 8. Verification

Section boundaries were read with `grep -nE '^#{1,3} '` on each document in `doc/ConventionRoutines/` at `896ac82`. Quoted text was checked at that revision: the master list's status block, "Semantic authority and synchronization" and "Validator taxonomy compatibility" sections; the addressing draft's §1–§2 scope note; CCS §1–§4; CCPP §1, §4, §5 and §10; the NL skeleton's opening notes and §9–§10; NL-First Workflow §0–§1; Document Content Classification §1–§3; Terminology Scoping §1–§5.
