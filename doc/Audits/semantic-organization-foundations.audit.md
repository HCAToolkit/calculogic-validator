# Semantic Organization Foundations Audit: terminology, authority, identity, boundaries and composition

## Summary

This is the first report of the investigation in calculogic-validator#209 (semantic organization across Calculogic, cross-referenced from #192). It covers the first two of the proposed stages:
1. terminology and semantic identity
2. configuration boundaries and composition

Relationships and evidence, representation granularity, deterministic reasoning and addressing, and documentation ownership are later stages (§9). They are touched here only where a stage 1–2 finding depends on them.

**Status:**
- **Audit snapshot.** It changes no convention document, registry, runtime behavior, report shape or consumer repository.
- **Findings** are Informative: they record what the sources say and what the repositories do.
- **Questions and candidate slices** (§8) are Draft-Assumptions (`DocumentContentClassificationConvention-V1.md`). Each needs an owner decision and its own bounded slice. None is a proposed canonical change yet.

**Main results:**
- Configurations outside UI code are observed practice. Five Validator configurations, one React App configuration and one React App shell organize suites, a script and a dev environment, and the Validator's own text calls one of them a "non-UI suite configuration". The canonical text covers a configuration without Build only as a "rare" fallback. One non-UI shell does declare a Build concern, so "non-UI" and "no Build" aren't the same thing (§4).
- Absent concerns are represented in four forms. Only two of them keep the full 1–10 section structure, which CCS and the NL skeleton require (§4.2).
- Configurations include host and contract files, which aren't among the six concerns. Concern, file role, hierarchical type and membership are separate dimensions (§4.3).
- `cfg-id` is an observed stable identifier carrier: it was kept when NL documents moved between repositories and when part of the React App was extracted into a package (§3). Reading it as definition identity is a candidate interpretation, not an established contract.
- Some convention documents have one owner with pointer stubs elsewhere. Others exist as identical copies in two repositories (§2).
- The NL skeleton already gives configurations places to state interactions, dependencies, shared references and parent integration. What doesn't exist is a typed, domain-general relationship model (§5).
- The #209 snapshot understated non-UI practice (Corrections).

## 1. Sources, revisions and authority

| Source | Revision | Authority in this audit |
|---|---|---|
| Validator `doc/ConventionRoutines/`: `CCS.md`, `CCPP.md`, `General-NL-Skeletons.md`, `NL-First-Workflow.md`, `TerminologyScoping-Conventions-V1.md`, `DocumentContentClassificationConvention-V1.md` | `bee8c3a` | Canonical conventions |
| `doc/ValidatorSpecs/structural-addressing-shared-contract.spec.md` | `bee8c3a` | Canonical for addressing terms. Its Proposed and Deferred items stay open |
| Validator `doc/ValidatorSpecs/nl-config/*.md` and source files | `bee8c3a` | Evidence of practice, not authority |
| HCAToolkit/Calculogic_React_App: `AGENTS.md`, `doc/ConventionRoutines/`, `doc/nl-config/`, `doc/nl-shell/`, `doc/nl-doc-engine/`, `src/`, `scripts/` | `d955ca3` | Originating consumer. Its own policies (`NL-SplitMigrationAndNumberingPolicy.md`) are authority for its own documents; everything else is evidence of practice |
| React App `doc/Architecture/ConfigurationArchitectureSummary.md` | `d955ca3` | Historical and intended model. Not current behavior: the Builder (`src/tabs/build/`) has catalog panels with placeholder content and no configuration data model |
| HCAToolkit/calculogic-motionlab `AGENTS.md` §5, `docs/conventions/motionlab-files.inventory.md` | `0c15bfe` | Independent consumer. Its owner-attributed statements are owner-stated philosophy |
| #209, Background and reference scenario | issue text | Owner-stated philosophy, and one owner-inspired illustrative reading |

Every claim below carries one of the five classifications that #209 defines:
- **[Convention]**: established convention
- **[Implementation]**: current implementation reality
- **[Owner]**: owner-stated philosophy
- **[Unresolved]**: unresolved decision
- **[Target]**: target capability

A finding may hold several claims. Evidence is cited apart from its classification: a historical document cited for a [Target] claim isn't evidence of an [Implementation] claim.

Two other kinds of label appear and are not claim classifications:
- **Evidence status** of the source itself: Proposed and Deferred (the addressing contract's own status vocabulary), and historical (`ConfigurationArchitectureSummary.md`).
- **Observed practice** versus **verified compliance**. This audit observes what documents and files do. Where it says whether a practice complies with a convention, it says so explicitly; otherwise compliance is not claimed.

## 2. Terminology and authority boundaries

### 2.1 Where each document is owned

| Document | Validator | React App | Relation |
|---|---|---|---|
| `CCS.md`, `CCPP.md` | full text (187 and 275 lines) | 10 and 11 line pointer stubs | Stubs name the Validator copy the "Canonical source (validator-owned)". **Single owner** [Convention] |
| `General-NL-Skeletons.md`, `NL-First-Workflow.md`, `CSCS.md` | full text | full text | **Byte-identical copies**, with no pointer either way. Each repository's `AGENTS.md` lists its own local copy as required reading |
| `TerminologyScoping-Conventions-V1.md`, `DocumentContentClassificationConvention-V1.md`, structural addressing | yes | read from the installed package | Validator-owned |
| `NL-SplitMigrationAndNumberingPolicy.md`, `StatusVocabularyRegistry-V1.md` | no | yes | React App-owned |
| `ConfigurationArchitectureSummary.md` | no | yes | The only document that describes configured instances, cloning and sharing (§3) |
| `cfg-namingValidator`, `cfg-treeStructureAdvisor`, `cfg-validatorRunner` NL documents | full text | 7-line pointers ("Canonical path moved to") | Moved, single owner [Implementation] |
| Doc-engine NL (`cfg-contentResolver`, `cfg-providerRegistry`, `cfg-contentNodeSchema`) | — | "host stubs that point to canonical package NL docs under `calculogic-doc-engine/doc/NL/`" | Package-owned definitions with host stubs. `cfg-contentDrawer` is "host-owned" [Implementation] |

Assessment:
- Two ownership patterns coexist: single owner with pointers (CCS, CCPP, moved configurations), and identical copies (skeletons, NL-first workflow, CSCS). Copies can drift apart without either repository noticing. Nothing does that today [Implementation].
- The React App `AGENTS.md` states that reading conventions from the installed package "describes where the documents are installed; it does not decide the conceptual ownership of the conventions, which is unchanged by this location". So installation location doesn't establish ownership [Convention]. It doesn't make ownership undecided either: CCS and CCPP name their owner explicitly. Ownership has to be checked per document. For the identical copies, no document states an owner [Unresolved]. #209 separately records the owner of the overarching model as Open.
- The pointer pattern is an established, consistent mechanism. It is the obvious candidate for the skeleton copies, but adopting it is a documentation-ownership decision for stage 6 [Unresolved].

### 2.2 Terms and their senses

| Term | Defining source | Senses found |
|---|---|---|
| **Configuration** | CCS §1: "Configuration is semantic, not a file"; skeleton: "a semantic module, not a file" [Convention] | (a) a semantic module spanning up to six concerns [Convention]; (b) "a user-defined blueprint … reused and cloned without altering the original" (`ConfigurationArchitectureSummary.md`) [Target, historical source]; (c) the NL document itself: "This document is an instance of the Configuration-Level NL Skeleton" (`cfg-appFrame.md`, `cfg-buildSurface.md`) [Implementation]. Sense (c) names a representation, not the configuration |
| **Shell / ProjectShell** | skeleton: "still a Configuration in the semantic sense, but … global and persistent" [Convention] | Used for UI chrome (`shell-globalHeader`) and for a dev environment (`shell-devcontainerBaseline`) [Implementation] |
| **Concern** | CCS: Build, BuildStyle, Logic, Knowledge, Results, ResultsStyle [Convention] | Also used as a file role and as a label in atomic comments (see #192 Finding B) |
| **Atomic Component** (atom) | skeleton: every atom has a concern and a hierarchical type; "Most atoms belong to exactly one configuration" [Convention] | React App summary: "The smallest UI or logic primitive (such as HTML inputs, CSS properties, or JavaScript functions)" [Target, historical]. Addressing contract `code-file` domain lists "Atomic Components" beside Containers and Subcontainers, "at a declared granularity" [Proposed] |
| **Hierarchical type** | skeleton: Container, Subcontainer, Primitive [Convention] | In code, the type field of atomic comments also holds role labels. CCPP §3.3.1 records this as "observed legacy practice" (counts in §6) |
| **Catalog** | CCPP: "a catalog identity, not a role label" [Convention] | "No canonical catalog vocabulary or ownership definition was identified … Its authority remains unresolved" [Unresolved]. The skeleton's shell catalog bases (`layout.group`, `ui.input`) are the only examples |
| **Project** | skeleton header `Project: [Project Name] ([project-id])` [Convention] | Used once across the 20 configuration and shell NL documents checked (5 Validator, 15 React App): `Project: Calculogic Validator (calculogic-validator)`, where the project is a repository [Implementation]. Project-level bundles (`src/projects/<projectId>/`) exist only as a "may" in the skeleton [Target] |
| **Type** (configuration type) | skeleton header, "e.g. Question Block / Section / Interaction" [Convention] | Used once (`Type: Configuration`). The examples come from the form-and-quiz framing |
| **Occurrence, profile, address path** | addressing contract §4.1: an address path "is a position, not an identity" [Convention] | Only `tree-codebase` is Current; `code-file` and `nl-document` are Proposed |

Assessment:
- "Configuration" has one canonical meaning and two other uses: a historical, intended product sense (b) and a habit of naming the document by the thing it describes (c). Sense (b) isn't a conflict: a user-defined blueprint can be a configured instance of the semantic model. It belongs to identity (§3), not to the definition.
- "Atomic Component" is canonical in the skeleton. The React App summary's examples (HTML inputs, CSS properties, functions) are illustrations of granularity, not a definition. Granularity is stage 4.
- The skeleton header fields (`Project`, `Type`, `Scope`, `Passes`) are nearly unused in practice. Their examples come from the form-builder framing. What the header should carry for non-UI configurations is open [Unresolved].

## 3. Semantic identity

#209 distinguishes five kinds of identity. The addressing contract (§8) distinguishes four. Neither list is canonical for the other's purpose.

| #209 kind | Addressing contract §8 | What exists today |
|---|---|---|
| **Definition identity** | Entity reference / persistent identity ("persistence across renames and moves is Deferred") | `cfg-id` and `shell-id` in NL titles, code headers (`Configuration: cfg-registryLifecycle`) and atomic comments [Convention, Implementation]. Catalog ids for atoms [Convention; authority Unresolved]. Atom titles in atomic comments, such as `"buildRegistryLifecycleStatus"` [Implementation] |
| **Configured instance identity** | none | Described only in `ConfigurationArchitectureSummary.md`: blueprints that are "reused and cloned", "Builder entity IDs" intended to survive moves [Target, historical source]. Nothing implemented: the Builder has placeholder panels [Implementation] |
| **Structural occurrence** | Structural position: occurrence and address path, "a position, not an identity" [Convention] | `tree-codebase` addresses [Implementation]. NL section numbers such as `[7.2]` are CCPP markers. Mapping them to `nl-document` addresses is Deferred (D2) [Unresolved] |
| **Physical artifact** | (outside §8; snapshot identity is Deferred) | File paths, `Source NL:` header paths, repository and package locations [Implementation] |
| **Derived / provenance** | Relationship: "matching addresses never establish a relationship; a relationship is explicit" [Convention] | CCPP §3.7 provenance; NL split "provenance continuity"; adoption notes such as `cfg-validatorRunner`'s "adopted from … at `2738b32`" [Convention, Implementation]. Clone, fork, merge and "officialization" are intended only [Target, historical source] |

Evidence that `cfg-id` is a stable identifier carrier across the migrations observed [Implementation]:
- **Move between repositories.** `cfg-namingValidator`, `cfg-treeStructureAdvisor` and `cfg-validatorRunner` kept their ids when their NL documents moved from the React App to the Validator. The React App kept pointers under the same ids.
- **Extraction into a package.** Code headers for `cfg-contentResolver` point to two different NL paths: `calculogic-doc-engine/doc/NL/cfg-contentResolver.md` (in `src/content/providers/docs.logic.ts`) and `doc/nl-doc-engine/cfg-contentResolver.md` (two other files). The id is the same; the physical artifact differs.
- **One configuration, many documents.** `cfg-buildSurface` plans to split one NL document into several (`cfg-buildSurface-<semantic-slice>.md`) "while preserving section/provenance continuity". One definition would then have several representations.

Assessment:
- `cfg-id` is an observed stable identifier carrier. That it identifies the semantic definition is a candidate interpretation: the evidence shows the token was kept through these migrations, not what it identifies in every case or what rules govern it [Unresolved]. Two configurations in different repositories could today use the same id without any check noticing.
- An identity contract has several dimensions. The evidence touches some of them and settles none:

  | Dimension | Question | Evidence here |
  |---|---|---|
  | Identifier | What token names the configuration? | `cfg-id`, `shell-id` |
  | Namespace | Within what scope is it unique? | None stated |
  | Definition | What semantic unit does it identify? | Candidate: the configuration, independent of documents and files |
  | Revision | How are changes to that definition represented? | `0.0 Version` sections, free text |
  | Occurrence | Where does it appear? | NL documents, code headers, atomic comments; addressing occurrences are the addressing contract's |
  | Provenance | What did it originate from? | Adoption and pointer notes, free text |

  A later identity decision should keep these dimensions separable. Structural Addressing keeps authority over its own identity and occurrence contracts, including the Deferred persistence of identity across renames and moves.
- The two lists of identity kinds are compatible. The addressing contract's list is narrower because it serves addressing. #209's "physical artifact" and "configured instance" kinds have no counterpart there, and they don't need one in an addressing contract. A cross-domain identity vocabulary would have to say which list is primary [Unresolved].
- Configured instance identity is a conceptual distinction that doesn't depend on the Builder: a configuration used, cloned or shared in another place is not the same thing as its definition. Only the detailed lifecycle (clone, fork, merge, officialization) depends on a Builder data model that doesn't exist, and can wait. Designing that lifecycle now would rest on the historical summary alone. This matches #209's caution that the future code-to-JSON capability should not dictate the model.

## 4. Configuration boundaries outside UI code

### 4.1 Non-UI configurations in practice

| Configuration | Repository | What it organizes |
|---|---|---|
| `cfg-registryLifecycle` | Validator | Registry lifecycle suite. §1.4: "Logic, Knowledge and Results. There is no Build, BuildStyle or ResultsStyle concern; this is a non-UI suite configuration" |
| `cfg-linguisticFoundation` | Validator | Linguistic foundation module |
| `cfg-namingValidator`, `cfg-treeStructureAdvisor`, `cfg-validatorRunner` | Validator | Validator suites and runner |
| `cfg-validatorPinConsistency` | React App | A Node script (`scripts/validator-pin/`) |
| `shell-devcontainerBaseline` | React App | The development container. It declares a Build concern: Primitives `[3.3.1] "Devcontainer Image Baseline"`, `[3.3.2] "Post-create Tool Bootstrap"`, `[3.3.3] "Standalone Validator Checkout Bootstrap"`, and BuildStyle "Not applicable" |

Source files carrying a configuration header: 56 of 308 Validator `.mjs` files, all from these five configurations. The 56 files with atomic comments are, counted separately, the same 56 files (§10) [Implementation].

The canonical text covers this case only as a fallback. CCS "Structure Source and Fallbacks" (line 52): "Fallback (rare): if a configuration has no Build (e.g. a pure data concern), use the highest present non-style concern as the mental ordering source (Logic → Knowledge → Results)" [Convention].

Assessment:
- Non-UI configurations are observed practice in two repositories. Whether each one follows the fallback was not verified: none of their documents says it uses the fallback's ordering source.
- "Non-UI" doesn't mean "no Build". `shell-devcontainerBaseline` expresses the structure of a dev environment as Build Primitives. `cfg-registryLifecycle` declares no Build. So the open question is wider than the fallback: in a non-UI domain, is structure represented by Build, by another concern, by a file role such as `host` or `wiring`, or by a separate structural model [Unresolved]? This should be investigated before any non-UI profile replaces the "rare" fallback.
- The fallback gives an ordering source only. It doesn't say how a non-UI configuration declares its boundary, its absent concerns or its files outside the six concerns [Unresolved]. MotionLab `AGENTS.md` §5 calls operationalizing the machinery in other domains "open". That remains true canonically, but there is precedent to study first.

### 4.2 Absent concerns: four forms

Two canonical statements apply [Convention]:
- The skeleton: "Section numbers (1–10) and concern ordering are considered stable contracts."
- CCS (line 11): the canonical section layout and numbering "is defined in `General-NL-Skeletons.md` and every configuration or shell document must follow it exactly."

| Form | Where | Numbers of remaining sections preserved | Full 1–10 structure kept |
|---|---|---|---|
| Section kept, text "Not present." | `cfg-linguisticFoundation` §3, §4, §8 | Yes | Yes |
| Section kept, "Not applicable", with a reason and a pointer to §1.4 | `cfg-registryLifecycle` §3, §4, §8 | Yes | Yes |
| Section omitted; the remaining sections keep their numbers (§5, §6, §7, §9) | `cfg-validatorPinConsistency` | Yes | No |
| Contract-style outline (Purpose, Inputs, Contract, Deferred Behavior) | `cfg-namingValidator`, `cfg-treeStructureAdvisor`, `cfg-validatorRunner`. `cfg-validatorRunner` says it is "supporting implementation guidance … not the canonical contract source" | No | No |

Assessment:
- Preserving the numbers of the remaining sections is not the same as following the complete 1–10 structure. The first two forms keep the structure. The third keeps numbering but not the structure; whether omission is a permitted variation or a departure from the template is not established, and this audit does not decide it [Unresolved].
- The fourth form raises a separate applicability question: whether every `cfg-` document must follow the skeleton, or whether a contract-style supporting document is a different document type [Unresolved]. It bears on identity: two document types under one id prefix make "the NL document of a configuration" ambiguous.
- Practice is recorded here as observed. It doesn't establish an exception to the canonical template.

### 4.3 Files outside the six concerns

- `cfg-registryLifecycle` maps `registry-lifecycle.contracts.mjs` to §6.3 (Knowledge) in its Assembly [Implementation].
- `cfg-validatorPinConsistency` lists `check-validator-pin.host.mjs` ("CLI host") and `validator-pin-inputs.host.mjs` ("input host") in its §9 Assembly beside its Logic and Knowledge files. No concern section owns them [Implementation].
- #192 Finding C (`host`, `wiring` and `logic`) already treats the role boundary.

Assessment: these files take part in a configuration without being one of its six concerns. That keeps four organizing dimensions apart, which are related but not interchangeable:

| Dimension | Question | Owner today |
|---|---|---|
| Concern | What kind of responsibility is expressed? | CCS |
| File role | What responsibility does this artifact primarily own? | `FileNamingMasterList-V1_1.md` |
| Hierarchical type | How is an atomic component encapsulated? | General NL Skeletons |
| Membership | How does an artifact or component participate in a configuration? | Not defined. Expressed only through Assembly sections (§9) and code headers |

A contract file can belong to a configuration without `contracts` becoming a seventh concern, and a host can assemble a configuration without being one of its atomic components. How membership is expressed is open [Unresolved], and is where stages 2 and 3 meet.

## 5. Composition

| Mechanism | Status | Note |
|---|---|---|
| **Nested vs sibling** (CCS §5) | [Convention] | Defined through Build anchors: a nested configuration "attaches to specific anchors owned by a parent configuration" and "cannot operate meaningfully without that parent structure". "Promote from nested → sibling when a feature gains its own structure, reuse, or lifecycle" |
| **Atoms belong to one configuration; some Knowledge/System atoms are project-global** (skeleton) | [Convention] | Project-global atoms are "documented separately". No such document was found |
| **ProjectShell** | [Convention, Implementation] | A global, persistent configuration wrapping others |
| **`Scope:` header** ("Local to page / shared / referenced by others") | [Convention] | A reuse hint. Used once, as free text |
| **Cross-repository ownership** (doc-engine host stubs, moved configuration pointers) | [Implementation] | Definition owned in one place, consumed or referenced in another |
| **One configuration across several documents** (Build Surface NL split) | [Implementation, planned] | A representation split, not composition. Mentioned to keep the two apart |
| **Project-level bundles** (`src/projects/<projectId>/Project.build.tsx`) and per-configuration folders (`src/configs/<configId>/`) | [Target] | Neither folder exists in the React App |
| **Shareable configurations, clones, recommended companions** | [Owner], [Target, historical source] | Owner-stated in #209 and in the React App summary ("sharing, cloning, and officialization"). Nothing implemented |
| **Relationship sections in the NL skeleton** | [Convention] | §1.3 interactions with other configurations ("It interacts with other configurations by […]"), §2.3 Dependencies, §6.3 Shared / Global Reference, §9.3 Integration (parent integration pattern). Natural-language fields, not typed |
| **Explicit relationships** | [Convention] | Addressing contract §8: "matching addresses never establish a relationship; a relationship is explicit" |

Assessment:
- The canonical nesting criterion is UI-specific because it is defined through anchors. The promotion criterion (structure, reuse, lifecycle) is domain-general. For non-UI code there is no canonical way to say that one configuration is part of another, so the decomposition in the #209 reference scenario (the MediaPipe script as three configurations) can't yet be stated in convention terms. That reading stays owner-inspired and illustrative.
- Relationships between configurations already have places in the skeleton: interactions (§1.3), dependencies (§2.3), shared references (§6.3) and parent integration (§9.3). They are natural-language documentation fields. The gap is an established, typed, domain-general relationship model (uses, requires, recommends, part of), not the absence of any way to express relationships [Unresolved]. Stage 3 starts from these sections as evidence. The addressing contract already requires relationships to be explicit.
- "Shared" appears in three different senses that should stay apart: a shared definition (one owner, many consumers: the pointer and stub pattern), a project-global atom, and a user-shared configured instance (the Builder vision).

## 6. Granularity already varies (recorded for stage 4)

| | Validator | React App |
|---|---|---|
| Files with atomic comments | 56 of 308 `.mjs` | 23 files (`src/`, `scripts/`) |
| Type field of atomic comments | Primitive 116, Derived 37, Workflow 29, Container 27, Knowledge 2. Subcontainer 0 | Primitive 114, Container 22, Subcontainer 22, Variation 2 |
| No `Configuration:` header and no atomic comments; a free-form opening comment names the NL contract (`// Contract: doc/nl-config/cfg-validatorPinConsistency.md.`) | — | `cfg-validatorPinConsistency` script files |

In the Validator, 68 of 211 atomic comments put a role or concern label in the hierarchical-type field. In the React App, all but 2 use a hierarchical type. CCPP §3.3.1 already records the role-label practice without judging it, so this audit only measures it [Implementation].

## 7. Cross-source alignment

| Topic | Validator conventions | Addressing contract | React App | MotionLab | #209 owner philosophy |
|---|---|---|---|---|---|
| Configuration is semantic | yes | — | yes; also the blueprint sense | yes, attributed to the owner | yes, for any code |
| Non-UI configurations | "rare" fallback for no Build | — | observed (script, dev environment with Build) | no formally declared NL configurations; "open" | central |
| Definition identity | `cfg-id` in templates | entity reference; persistence Deferred | `cfg-id` survives moves | — | — |
| Instance identity | — | — | intended (clones, forks) | — | shareable configurations |
| Composition | nesting through anchors | relationships explicit | intended sharing | — | companions, relationships |

## 8. Where further investigation or a convention decision is warranted

Draft-Assumptions: investigation outputs, not approved convention changes. Each would be its own issue or slice under #209, and none changes anything until the owner decides. The order is the recommended one.

1. **Stage 3, relationships and evidence (read-only).** Membership (§4.3), dependency, composition and ownership, and declared versus derived relationships. Starts from the skeleton's relationship sections (§5) and uses the existing identifiers as they are, without formalizing their semantics first.
2. **Stage 4, representation granularity (read-only).** What each consumer needs represented.
3. **Bounded configuration identity decision.** Informed by stages 3 and 4, and keeping the dimensions in §3 separable. Not a prerequisite for continuing the investigation.
4. **Non-UI applicability.** How Build, other concerns, file roles and membership express structure outside UI code (§4.1, §4.3), and which absent-concern form the template requires (§4.2). Reuse existing mechanisms rather than define a parallel model. Depends on #192 Finding C.
5. **`cfg-` document types.** Whether contract-style supporting documents are a separate document type, and whether they keep the `cfg-` prefix.
6. **Ownership of the copied documents.** Whether the skeleton, NL-first workflow and CSCS follow the pointer pattern used for CCS and CCPP, or stay copies with a sync check (stage 6).
7. **Skeleton header fields.** What `Project`, `Type` and `Scope` mean outside the form-builder framing, or whether they stay optional.

Not warranted yet: the detailed lifecycle of configured instances (clones, forks, sharing), and any code-to-JSON requirement.

## 9. Not covered

- Stage 3, relationships and evidence: kinds of relationships, membership, and the difference between relationships authored by a developer and those discoverable through parsing and binding resolution.
- Stage 4, representation granularity, beyond the counts in §6.
- Stage 5, deterministic reasoning and addressing: `code-file` and `nl-document` profiles, CCPP marker mapping.
- Stage 6, documentation ownership and interoperability, beyond §2.1.
- MotionLab beyond its `AGENTS.md` statements. It has no formally declared NL configurations under the current machinery, so it contributes owner philosophy and consumer questions, not documented practice. Its code can still be read semantically as configurations; that reading is stage 3–4 material.

## 10. Verification

Commands run from each repository root at the revisions in §1.

```bash
# Validator: configuration headers and atomic comments in source
D="src naming tree structural-addressing linguistic-foundation bin scripts"
find $D -name '*.mjs' | wc -l                                                     # 308
grep -rlE '^ \* Configuration: cfg-|^// Configuration: cfg-' $D --include=*.mjs | sort > headers.txt     # 56 files with a configuration header
grep -rlE '\[[0-9]+(\.[0-9]+)+\] cfg-[A-Za-z]+ ·' $D --include=*.mjs | sort > atomic.txt                # 56 files with atomic comments
comm -3 headers.txt atomic.txt                                                    # empty: the same 56 files
grep -rhoE '\[[0-9.]+\] cfg-[A-Za-z]+ · [A-Za-z]+' $D --include=*.mjs | awk -F'· ' '{print $2}' | sort | uniq -c   # 211 comments
```

```bash
# React App: the same counts over src/ and scripts/
grep -rlE '\[[0-9]+(\.[0-9]+)+\] (cfg|shell)-' src scripts | wc -l                 # 23
grep -rlE 'Configuration: (cfg|shell)-' scripts                                   # none: the pin scripts carry no configuration header
grep -rhoE '\[[0-9.]+\] (cfg|shell)-[A-Za-z]+ · [A-Za-z]+' src scripts | awk -F'· ' '{print $2}' | sort | uniq -c
grep -rn 'Source NL:' src | grep cfg-contentResolver
```

```bash
# Copies versus pointer stubs (Validator checkout V, React App checkout R)
for f in CCS.md CCPP.md CSCS.md General-NL-Skeletons.md NL-First-Workflow.md; do diff -q V/doc/ConventionRoutines/$f R/doc/ConventionRoutines/$f; done
```

Section outlines (§4.2) were read with `grep -nE '^## ' <document>`. Quoted text was checked against the files at the listed revisions. Revised after review: identity wording and dimensions (§3), non-UI Build (§4.1), template compliance (§4.2), membership (§4.3), existing relationship sections (§5), MotionLab wording, evidence status labels (§1), and the order of §8.

## Corrections

- The source table in #209 (snapshot when the issue was written) says the conventions grew in the React App "where they organize UI configurations and shells", and that the configuration is "operationalized through six UI concerns". That describes the canonical text, not practice: §4.1 shows established non-UI configurations in the Validator and the React App. MotionLab `AGENTS.md` §5 describes the documents as covering "mainly … UI configurations and shells", which is accurate for the canonical text, and calls other domains "open". It doesn't mention the existing non-UI precedents. Neither text needs an urgent change; this audit records the precedents so later stages start from them.
