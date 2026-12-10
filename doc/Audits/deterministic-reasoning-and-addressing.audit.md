# Deterministic Reasoning and Addressing Audit: position, order, reference and checks

## Summary

This is the fourth report of the investigation in calculogic-validator#209. It covers stage 5, deterministic reasoning and addressing (#209 areas 6 and 7). It builds on the stage 1–2 audit (`semantic-organization-foundations.audit.md`, PR #210), the stage 3 audit (`relationships-and-evidence.audit.md`, PR #211) and the stage 4 audit (`representation-granularity.audit.md`, PR #212).

It asks four questions of existing evidence:
- Which kinds of position evidence exist today, and what does each one locate?
- Which order does a correspondence or ordering check compare against?
- Can the endpoints that authored statements name be resolved deterministically?
- Which organizing knowledge is already declared once and applied deterministically, and how does inferred knowledge become declared?

**Status:**
- **Audit snapshot.** It changes no convention document, registry, runtime behavior, report shape or consumer repository.
- **Findings** are Informative.
- **Questions** (§11) are Draft-Assumptions (`DocumentContentClassificationConvention-V1.md`).
- It adds no parser, addressing grammar, marker grammar, annotation requirement, semantic registry or relationship model. Its addresses are `Illustrative` neutral ordinals, not a candidate grammar. It decides none of the shared contract's Deferred decisions (D1–D6); it records evidence for them.

**Main results:**
- **Two kinds of position evidence are in use, and they locate different things.** CCPP bracket tokens locate an NL section. A structural address locates an occurrence in one source. In the Validator, 192 of 211 counted atomic comments share a token with at least one other comment (up to 31 on one token), so the token cannot also serve as an occurrence position there. In the React App the tokens are almost one-to-one (143 of 151 used once). No atomic comment in either repository carries CCPP's optional `Structural Address` line (§3).
- **Source order and NL order differ in legitimate code, so an ordering check needs an explicit ordering contract.** CCS requires code to follow NL order. Within each file, the bracket tokens never decrease in 53 of 56 Validator files and 16 of 23 React App files. All 10 exceptions were inspected:
  - in 5, parts are declared before the whole that composes them: declaration order, not composition order
  - in 3, related declarations are kept together
  - in 2, a container's token recurs later in its body

  One React App file uses two numbering schemes, and names one atom under two tokens. Whether these are deviations or cases the rule should accommodate is not judged here (§4).
- **Endpoints in relationship sections are written in several reference forms.** Of the path-like endpoints in the NL relationship sections (§2.3, §9.3), 12 of 26 resolve by plain lookup in the Validator and 3 of 9 in the React App. Every one that doesn't was explained by its form: a glob, a placeholder, a prefix from the embedded era, a path relative to a context the text names, another repository, or a package or install-time path. Most other endpoints are identifiers or terms (56 and 9), which need binding resolution or a declared vocabulary. A lookup check without declared reference forms would report these as missing (§5).
- **The Validator already applies one pattern repeatedly: declare the knowledge once, derive each instance, keep observation apart from judgment.** Naming roles, Tree placement policy, registry reference edges and `tree-codebase` addressing all follow it. Tree's B2 source-path check is an implemented comparison of two independently sourced values. It rejects mismatches and records permitted omissions as unverified (§6).
- **In the reference script, a code-file reading recovers statements, their order and their def-use links. It does not recover the meaning of a grouping.** The choice of counting rule changes how many positions an insertion moves: 8 of 9 under one counter across statement kinds, 2 of 9 with a counter per kind. Named declarations offer a file-scoped entity reference; anonymous statements have only their position (§7).
- **Inferred knowledge can become declared knowledge, then be checked against derived evidence.** A def-use analysis can propose the script's path-resolution group deterministically. Its meaning ("resolve synchronization paths") is declared. Once declared, whether it still holds can be checked rather than inferred again (§8).
- **Most CCS first principles are domain-general in intent, with UI-specific definitions.** CCS's own fallback for configurations without Build is the existing hook for non-UI code. CCS gives two different folder roots for configuration code: `src/configs/` under Folder Mapping, `builder/configs/` under Locality (§9).

## 1. Sources, revisions and method

| Source | Revision | Use |
|---|---|---|
| `doc/ValidatorSpecs/structural-addressing-shared-contract.spec.md` | `40b8134` | Canonical shared addressing model; profiles, identity kinds, NL↔Code checks, D1–D6 |
| `doc/ValidatorSpecs/cross-cutting/structural-addressing-intent-and-reconciliation.note.md` | `40b8134` | Informative: observed and declared position evidence; CCPP's place in the architecture |
| `doc/ConventionRoutines/DeterministicStructuralAddressingSpec-Draft.md` | `40b8134` | Authoritative within its own closed scope (contract §7.4) |
| `doc/ConventionRoutines/CCPP.md`, `CCS.md`, `General-NL-Skeletons.md` | `40b8134` | Canonical comment, concern and skeleton conventions |
| Validator source, registries and `nl-config/*.md` | `40b8134` | Evidence of practice |
| HCAToolkit/Calculogic_React_App `src/`, `scripts/`, `doc/` | `d955ca3` | Evidence of practice |
| HCAToolkit/calculogic-motionlab `scripts/sync-mediapipe-wasm.mjs`, `AGENTS.md` | `33a28e6` | Reference scenario; consumer evidence |

Classifications follow the earlier audits: [Convention], [Implementation], [Owner], [Unresolved], [Target]. Evidence kinds follow #209 distinction 2: syntactic, language-semantic, convention-derived, developer-declared, inferred.

Measurements use line patterns, not a JavaScript or TypeScript parser. Their scripts and limits are in §13.

## 2. The four questions as lenses

| Lens | Question | Owner of the answer today |
|---|---|---|
| Position | What does a marker or address locate, and in which source? | Structural Addressing for occurrence positions (contract §3, §10); CCPP for NL section references |
| Order | Which sequence does a check compare: source, declaration, composition, or NL? | Each profile's ordering authority (contract §6.1); CCS for the NL-to-code order rule |
| Reference | How does a written endpoint resolve to an occurrence, file, configuration or package? | Not owned as one question. Tree owns its source-path policy (B2); Naming owns filename interpretation |
| Derivation and judgment | What is declared, what is derived, and who decides whether a result is acceptable? | The owning slice (contract §10; stage 3 §6) |

These are investigation lenses, not schema fields.

## 3. Position evidence: NL section references and occurrence addresses

The intent note §4 separates **observed** position (computed from the actual hierarchy) from **declared** position (written into the source) [Convention, Informative]. CCPP's bracket token is a declared position, but of an **NL section**, not of a code occurrence. CCPP says so directly: "Atomic-comment requirement remains NL-section-based", and a structural address is an optional supplementary line [Convention].

| Measure (source files with atomic comments) | Validator | React App |
|---|---|---|
| Files; atomic comments | 56; 211 | 23; 160 |
| Distinct (configuration, token) pairs | 48 | 151 |
| Tokens used by exactly one comment | 19 | 143 |
| Comments on a token shared with another comment | 192 | 17 |
| Most comments on one token | 31 | 3 |
| Comments carrying `Structural Address (Draft, optional)` | 0 | 0 |

The Validator counts repeat stage 4 §4 (211 comments, 48 sections). The pattern misses one comment with a two-word configuration name (§13). A rerun with the configuration field widened gives 212 comments in 57 files, 49 tokens, 20 used once, and 54 of 57 files monotone. The shared-token figures (192 comments, at most 31 on one token) and the 4 decreases do not change. The sharing distribution and the React App counts are new here.

Reading:
- In the Validator, the token is a **many-to-one reference** from code to a coarser NL section. Many code annotations can reference one section, which the intent note §6 also states [Implementation, Convention]. The token cannot double as an occurrence position for those comments without losing information.
- In the React App, it is almost one-to-one. There it looks like an atom address, which is why its drift (stage 4 §4.2) reads as position drift. It is still a declared NL reference, governed by CCPP [Implementation].
- Mapping CCPP tokens to an `nl-document` profile (D2) and addressing code occurrences (`code-file`, D1) are therefore **two different coordinate systems**. A correspondence between them is a relationship, which the contract says matching coordinates never establish (§8, §9.2) [Convention]. Whether the link between an NL section and its code occurrences should be declared on the code side, the NL side, or derived is stage 4 §9 question 3 [Unresolved].
- The optional `Structural Address` line is unused in both repositories. There is no in-file declared occurrence position to reconcile today [Implementation].

## 4. Order: source order, declaration order and composition order

CCS: "Code in all concern files must follow this order and mirror the same numbering in comments" and, under Monotonic Diffs, changes "must appear in the same top-down order when you read each file" [Convention]. The shared contract requires ordering coherence to be evaluated "under an explicit correspondence and ordering contract" (§9.2 rule 2) [Convention].

Measured: within each file, whether the bracket tokens, read in source order and compared as numeric tuples, never decrease.

| | Validator | React App |
|---|---|---|
| Files whose tokens never decrease | 53 of 56 | 16 of 23 |
| Adjacent comment pairs; pairs that decrease | 155; 4 | 137; 17 |

All 10 files with a decrease were inspected. They fall into three patterns:

| Pattern | Files |
|---|---|
| **Parts declared before the whole that composes or uses them** | Validator `src/core/config/validator-linguistic-profile.logic.mjs`: `[4.2]` (`describeRequest`) before the `[2.2]` container. React App `src/App.tsx`: `[3.2]` and `[3.3]` before the `[3.1]` container. `src/tabs/build/build-surface.build.tsx`: primitives `[3.3.1]`–`[3.3.3]` and subcontainer `[3.2.6]` before the `[3.1.2]` container; inside the container the comments follow composition order. `src/components/GlobalHeaderShell/global-header-shell.build.tsx`. `src/tabs/build/buildSurfacePersistence.ts`: the `[5.2.6]` reporter before the `[5.2.4]` effect |
| **Related declarations kept together** | Validator `src/core/registry-lifecycle/registry-lifecycle-resolution.logic.mjs`: alternating `[5.2.5]` and `[7.1]` by subject. `linguistic-foundation/src/registries/linguistic-foundation-language-profile-registry.logic.mjs`: `[5.2.2]` between `[5.2.1]` primitives. React App `global-header-shell.knowledge.ts`: each schema (`[6.1.x]`) next to its catalog (`[6.2.x]`) |
| **A container's token recurring later in its body** | React App `src/components/ContentDrawer/ContentDrawer.tsx` (`[3.1]` at a second return, then `[3.2]` inside it); `global-header-shell.results.tsx` (`[7.1]` on the container and again on a row inside it) |

In `global-header-shell.build.tsx`, top-level declarations use one sequence (`[3.3.6]`, `[3.3.5]`, …, `[3.1.1]`). The JSX inside the frame uses a second, flat sequence (`[3.2]` to `[3.13]`). "Brand Tagline" appears as both `[3.3.4]` and `[3.6]`.

Reading:
- Code has at least two meaningful orders: **declaration order** (what the language or style puts first) and **composition order** (how parts nest or are called). NL follows the composition hierarchy. A check that compares tokens with source order reports the first pattern even where the composition agrees [Implementation].
- The other two patterns are about grouping and reuse of a token, not order: subject grouping places related declarations together across NL sections, and a recurring container token marks a second place in the same container's body [Implementation].
- Composition order is recoverable for some constructs: JSX nesting and call sites are syntactic or language-semantic evidence (stage 3 §8). Declaration order is the file's source order, which is what the `code-file` profile proposes as its ordering authority (contract §5.2) [Convention, Proposed].
- **Not judged here:** whether these files deviate from CCS, or whether CCS's order rule should name which code order it governs [Unresolved]. Under contract §9.2, such a check would report unresolved correspondence, not a mismatch, unless an ordering contract says which order applies.

## 5. Reference: how authored endpoints resolve

Stage 3 §5 compared three relationship statements with the import graph by hand. A deterministic check would first have to resolve each statement's endpoints. This section measures how endpoints are written in the NL relationship sections: §2.3 (dependencies) and §9.3 (parent integration).

Method: every backticked token and bare `cfg-`/`shell-` id in those sections. A path-like token resolves if it exists relative to the repository root or the document. A configuration id resolves if a document of that name exists.

| | Validator (5 documents) | React App (15 documents) |
|---|---|---|
| Sections found (§2.3; §9.3) | 5; 2 | 7; 4 |
| Path-like endpoints that resolve by lookup | 12 | 3 |
| Path-like endpoints that don't | 14 | 6 |
| Configuration ids that resolve | none named | 10 of 10 |
| Other tokens: identifiers, function names, terms, literals | 56 | 9 |

Every path-like endpoint that doesn't resolve was classified by its form:

| Form | Validator | React App | Example |
|---|---|---|---|
| Glob | 2 | 0 | `linguistic-foundation/src/**` |
| Placeholder | 3 | 0 | `<validator development root>/src/index.mjs` |
| Prefix from the embedded era | 2 | 0 | `calculogic-validator/src/` |
| Relative to a context the text names | 7 | 1 | `core/`, `registries/`, `index.mjs` "relative to that suite-core root"; a path inside another repository |
| Another repository | 0 | 1 | `HCAToolkit/calculogic-report-capture` |
| Package or install-time path | 0 | 4 | `@calculogic/doc-engine`; `node_modules/.package-lock.json` (no `node_modules` in this checkout) |

Some context-relative tokens are matching literals rather than endpoints. `quality/docs/examples/fixtures` names surfaces to suppress. Of the five suite-core carve-outs, four exist under `src/`; `compat/` does not. A carve-out list can name what to exclude if present, but the text doesn't say whether that is the intent.

Reading:
- No unresolved endpoint was found to be a broken reference. Each needs a **resolution rule for its form**: glob expansion, a placeholder binding, a named context root, a repository or package namespace, or an installed tree [Implementation].
- Most endpoints are not paths at all: identifiers, binding names and terms. They need binding resolution (language-semantic evidence) or a declared vocabulary, such as "internals" in stage 3 §5.2 [Implementation, Unresolved].
- Resolution is a separate step from checking the relationship. It decides which occurrence an endpoint denotes, before any check of whether the stated relationship holds. Tree's B2 policy is one implemented, owned resolution rule, for one form: repository-relative paths under an explicit lexical policy (contract §8) [Implementation].

## 6. Organizing knowledge the Validator already declares and applies deterministically

| Knowledge | Declared once in | Derived for each instance by | Judgment owned by |
|---|---|---|---|
| Filename roles, categories, case rules, special cases | Naming registries (13 builtin files, `naming/src/registries/_builtin/`) | Naming's parser, per filename | Naming finding policy (`finding-policy.registry.json`) |
| Structural homes, folder kinds, placement policy | Tree registries (13 builtin files, `tree/src/registries/_builtin/`) | Tree's evaluation of addressed occurrences | Tree (advisory findings) |
| Registry reference edges | The edge type, declared by the owning slice (stage 3 §6) | The slice's resolver, from each payload | The owning slice. "An unresolved reference is a fact about the data, not a verdict" |
| Repository positions | The `tree-codebase` profile: ordering, counting, markers (contract §5.2) | The producer, per snapshot; byte-identical for the same input (§4.3) | None: Structural Addressing owns no meaning (§10) |
| Correspondence of a supplied path with an addressed occurrence | Tree's B2 lexical policy (contract §8; Tree spec S1.2) | Per record at Naming intake | Tree. Mismatches are rejected per record; "permitted omissions" are recorded "as unverified" |
| Run scope, exit policy | Suite registries (`src/registries/_builtin/`) | The runner, per run | Suite core |

Reading:
- The pattern is the one stage 3 §8 described for registry edges, applied repeatedly: **declare once, derive instances deterministically, keep observation apart from judgment, keep meaning with the owner** [Implementation].
- B2 is the closest implemented analogue of checking authored information against derived evidence. Two independently sourced values (a supplied path and the path the tuple resolves to) are compared under an explicit policy. The result distinguishes accepted, rejected and unverified. It does not replace identity, and it changes no addresses [Implementation].
- All of these operate on repository files and registry data. None reads in-file structure: there is no `code-file` or `nl-document` profile, and no comment consumer (stage 4 §3) [Implementation].

## 7. Reference scenario under a code-file reading

The MotionLab script at `33a28e6`, read at statement granularity, in source order. Ordinals are `Illustrative` neutral positions, not a marker grammar (D1 is Deferred). The leading file comment is not counted; whether comments are occurrences is a granularity decision.

| Ordinal | Statement | Kind | Defines | Uses |
|---|---|---|---|---|
| 1 | `import { cpSync, mkdirSync } from "node:fs"` | import | `cpSync`, `mkdirSync` | |
| 2 | `import { dirname, join } from "node:path"` | import | `dirname`, `join` | |
| 3 | `import { fileURLToPath } from "node:url"` | import | `fileURLToPath` | |
| 4 | `const root = join(dirname(fileURLToPath(import.meta.url)), "..")` | declaration | `root` | `join`, `dirname`, `fileURLToPath` |
| 5 | `const from = join(root, "node_modules", …)` | declaration | `from` | `join`, `root` |
| 6 | `const to = join(root, "public", "mediapipe-wasm")` | declaration | `to` | `join`, `root` |
| 7 | `mkdirSync(to, { recursive: true })` | call | | `mkdirSync`, `to` |
| 8 | `cpSync(from, to, { recursive: true })` | call | | `cpSync`, `from`, `to` |
| 9 | ``console.log(`MediaPipe wasm synced to ${to}`)`` | call | | `console`, `to` |

**What is recoverable without authoring** [Implementation]:
- statements, their kinds and their order (syntactic);
- the def-use links (language-semantic, within one file);
- that statements 4–6 form a connected chain from the imports to the calls.

**What is not recoverable:**
- that 4–6 mean "resolve synchronization paths";
- that 9 reports rather than executes;
- that the script belongs in `predev`/`prebuild` for the reason it does.

These are declared intent (#209 distinction 3). Stage 3 §7 found the `mkdirSync` ordering not required by `cpSync` (Node 22.23.5).

**Counting rule and stability under an insertion.** Insert one more import as the second statement:

| Counting rule | Existing statements whose position changes |
|---|---|
| One counter across all statement kinds (contract §6.2, Proposed for `code-file`) | 8 of 9 (ordinals 2–9) |
| One counter per kind, as `tree-codebase` counts folders and files separately | 2 of 9 (the later imports) |

Adding a declaration after statement 6 moves 3 positions (the calls) under one counter, and none under per-kind counters. One counter keeps source order in the address. Per-kind counters keep more positions stable under insertion, but need the occurrence type to disambiguate, as `tree-codebase` does (contract §6.2) [Implementation, as an input to D1].

**Entity references.** Named declarations (`root`, `from`, `to`) offer a file-scoped entity reference that survives reordering but not renaming. The calls have no name, so their position is the only reference they have. Under contract §8, every key states which edits it survives [Convention]. A code-file reading would need a different reference for named and anonymous occurrences [Unresolved].

**Written markers.** If positions were written into the file as markers, every insertion above would require rewriting them, or they would drift. Stage 4 §4.2 measured such drift for NL section tokens. Observed positions, recomputed from the source, don't drift; they change [Implementation].

## 8. From inferred to declared (#209 area 7)

#209 asks how inferred evidence, such as an AI-suggested grouping, can become a declared and inspectable decision, so that it is recorded once instead of inferred again.

The reference scenario separates three steps:
1. **Proposal.** A deterministic analysis can propose the group {4, 5, 6}, because it is a connected def-use chain between the imports and the calls. An AI assistant could propose the same group, with its own explanation. Either way the proposal is evidence, not authority (#209 distinction 2) [Implementation, Convention].
2. **Declaration.** Someone with authority names the group and its meaning ("resolve synchronization paths"). Only this step makes it authoritative. Where the declaration lives is open (stage 4 §9 question 3) [Unresolved].
3. **Checking.** After declaration, the question changes from "what belongs together?" to "does the declared group still hold?" That can be answered from derived evidence, for example whether the members still exist and are still connected. It doesn't require inferring the grouping again [Target].

This is the same split §6 found in the Validator: declared knowledge, derived instances, owned judgment. Existing practice already keeps proposals apart from decisions [Implementation]:
- MotionLab's file inventory: "its candidates are proposals until a rename is reviewed".
- Tree's findings are advisory.
- Naming's custom registries are an explicit, owned overlay on the builtin policy, not an inference.

How much organizing knowledge can be made deterministic is bounded by §5 and §7. Structure, order, def-use links and many endpoints are derivable with owned rules. Meaning, intended constraints and the purpose of a grouping are declared [Implementation, Unresolved].

## 9. CCS, the NL skeleton and CCPP across domains (#209 area 6)

| CCS first principle | Intent | Definition today | Classification |
|---|---|---|---|
| Configuration is semantic, not a file | Domain-general | Spans six UI concerns | [Convention]; reach beyond UI is [Owner] philosophy (#209) |
| NL skeleton as the ordering source | Domain-general | Concern-indexed numbering (3 Build … 8 ResultsStyle) | [Convention]; §4 shows which code order it governs is open |
| Concerns and hierarchical types are orthogonal | Orthogonality is general | The six concerns are UI concerns | [Convention] |
| Purity per concern | General principle | DOM, CSS and state definitions | [Convention]; absent concerns in non-UI code: stage 1–2 §4.2 |
| Folder mapping | UI- and React-specific | `src/configs/<configId>/<ConfigName>.build.tsx`, … | [Convention] |
| Structure source and fallbacks | Primary rule is UI (Build) | Fallback for no Build: "Logic → Knowledge → Results" | [Convention]; the existing hook for non-UI code |
| Anchors are stable | UI-specific (DOM anchors) | class, `data-anchor`, id | [Convention]; the general analogue would be stable entity references (contract §8) [Unresolved] |
| Directional dependencies | General principle | Concern-to-concern edges | [Convention] |
| Locality | General principle | "lives in its folder under `builder/configs/` or `builder/shells/`" | [Convention]; differs from Folder Mapping's `src/configs/`, `src/shells/` within the same document [Unresolved] |
| Monotonic diffs | General principle | Relies on NL order | [Convention]; same open order question as §4 |

**NL skeleton.** Stage 1–2 §4 found non-UI configurations already using the skeleton with absent concerns. This stage adds that its relationship sections name endpoints in several forms (§5). It does not reopen the skeleton's shape (no NL skeleton redesign is in scope) [Implementation].

**CCPP and a code-file profile.** CCPP's section header and atomic comment reference NL sections; a `code-file` profile would address code occurrences (§3). They are complementary inputs to the NL↔Code checks of contract §9: positional alignment on one side, declared correspondence on the other. Neither replaces the other. CCPP's own wording keeps NL section ids authoritative "for CCPP synchronization" [Convention]. How they map is D2 [Unresolved].

**The Deterministic Structural Addressing grammar** fixes concern slots by position (draft §7). It fits concern-structured material and doesn't determine how a function, loop or the reference script's statements are addressed (contract §7.4) [Convention]. The script has no concern structure to slot.

## 10. What a check of authored against derived evidence would need

Stage 3 §9 question 2 asked how such a check would work. From §3–§8, it would depend on these inputs, each owned separately. This is a list of prerequisites, not a design [Draft-Assumption]:
1. **A closed meaning for the authored statement.** "No dependency on Naming" is checkable; "slices never import lifecycle internals" is not until "internals" is defined (stage 3 §5.2).
2. **Declared reference forms for endpoints**, with a resolution rule per form (§5). Without them, a lookup reports false "missing" results.
3. **A stated evidence kind and coverage for the derived side.** For example, direct relative imports, with no transitive or dynamic dependencies (stage 3 §1).
4. **An explicit ordering contract** where order is compared: declaration or composition order (§4; contract §9.2).
5. **An observation vocabulary kept apart from judgment.** For example agrees, disagrees and not evaluable, which B2 already approximates with accepted, rejected and unverified (§6). Acceptability belongs to the owning policy.
6. **Position evidence never used alone.** Matching coordinates are evidence to investigate, not correspondence (contract §9.2 rule 1).

## 11. Where further investigation or a decision is warranted

Draft-Assumptions; investigation outputs, not approved changes.

1. **D1 inputs (`code-file`).** The counting-rule trade-off in §7. The difference between named and anonymous occurrences as entity references. Whether observed positions alone are enough, given that written markers drift (§7, stage 4 §4.2). For the profile's owner (#128) when the first code-file slice opens.
2. **D2 inputs (`nl-document`, CCPP mapping).** CCPP tokens are many-to-one in the Validator and almost one-to-one in the React App (§3). A mapping has to keep NL section references distinct from code occurrence positions.
3. **Which code order CCS's order rule governs.** Declaration or composition order, or both under different conditions (§4). For CCS's owner. It affects any ordering-coherence check (contract §9.2).
4. **Endpoint reference forms.** Whether relationship sections should use a small set of declared forms, or a check should carry resolution rules for the forms in use (§5). For the owners of `General-NL-Skeletons.md` and the comparison capability (D5).
5. **CCS Locality and Folder Mapping roots** (`builder/configs/` and `src/configs/`, §9). A wording question for CCS's owner. This audit doesn't decide which one is current.
6. **The proposal → declaration → check sequence (§8)** as a study question for the target capability. It doesn't establish where declarations live, or a registry for them.

Not warranted: a parser, an addressing or marker grammar, annotation requirements, a semantic registry, a relationship model, or a checking capability.

## 12. Not covered

- **Atomic-comment pattern.** The pattern requires a single-word configuration id. One Validator line of the same shape, `// [8] Structural Addressing · Primitive · …` in `structural-addressing/src/structural-addressing-profile-compatibility.logic.mjs`, has a two-word configuration name and is not counted. Stage 4's counts used the same pattern. The React App has none.
- **Parsing.** Atomic comments, statements and def-use links were read by line pattern and by hand, not with a JavaScript or TypeScript parser. JSX nesting was read by hand in the inspected files only.
- **Correspondence.** §4 compares token order with source order. It does not establish whether each comment's section describes its code.
- **Endpoint semantics.** §5 resolves endpoints by existence only. Whether a resolved endpoint is the one the text means, and whether the stated relationship holds, were not checked.
- **Other NL documents.** Only configuration and shell documents (`cfg-*.md`, `shell-*.md`) and only their §2.3 and §9.3 sections.
- **MotionLab beyond the reference script**, and doc-engine files outside the React App's `src/` and `scripts/`.
- **Stage 6:** documentation ownership and interoperability.

## 13. Verification

Commands run from each repository root at the revisions in §1. Scripts live outside the repositories.

**§3, §4: atomic-comment tokens.** `markers.py <root> <dirs>` reads `.mjs`, `.js`, `.ts`, `.tsx` and `.css` files under the given folders, in sorted order. It matches first lines with:

```
^\s*(?://|/\*|\{/\*)\s*\[([0-9.]+)\]\s*(\S+)\s*·\s*([^·]+?)\s*·\s*"([^"]+)"
```

It counts comments per (configuration, token). Within each file, it compares adjacent tokens as integer tuples. `(\S+)` admits only one-word configuration names. The rerun in §3 replaces it with `([^·]+?)`.

```bash
python3 -I markers.py <validator> src,naming,tree,structural-addressing,linguistic-foundation,bin,scripts
python3 -I markers.py <react-app> src,scripts
grep -rn "Structural Address (Draft" --include=*.mjs --include=*.ts --include=*.tsx --include=*.css <folders>
```

Results as in §3 and §4. The search for `Structural Address (Draft` found no line in either repository. A broader search for `Structural Address` matches only prose and headers about the subject.

**§5: endpoints.** `endpoints.py <root> doc` reads every `cfg-*.md` and `shell-*.md` under `doc/`. It takes the text of headings numbered `2.3` and `9.3` up to the next heading of the same or a higher level. It collects backticked tokens and bare `cfg-`/`shell-` ids. Tokens with no letter or digit are counted as other. A token with `/` or a source or document extension counts as path-like. It resolves if it exists relative to the repository root (after removing one leading `./`) or relative to the document's folder. Unresolved tokens are classified by form: `<` placeholder, `*` glob, `node_modules`/`packages[`/`@` package or install-time path, `Owner/repo` another repository, `calculogic-validator/` prefix from the embedded era, otherwise relative to a context. Every unresolved token was then read in its sentence. The form classifications in §5 come from that reading.

**§7: reference script.** Read directly: `git show 33a28e6:scripts/sync-mediapipe-wasm.mjs`. The insertion counts are positional arithmetic over the table.

**Repository checks.** The results of `npm test`, `npm run validate:tree` and `npm run validate:naming` are recorded in the PR.
