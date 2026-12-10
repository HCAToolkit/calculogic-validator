# Representation Granularity Audit: what is authored, what is recoverable, and what each consumer needs

## Summary

This is the third report of the investigation in calculogic-validator#209. It covers stage 4, representation granularity, and builds on the stage 1–2 audit (`semantic-organization-foundations.audit.md`, PR #210) and the stage 3 audit (`relationships-and-evidence.audit.md`, PR #211).

It reads granularity through four independent lenses: semantic, authored representation, derivation and presentation. These are **investigation lenses, not proposed classifications**. It asks four questions of the existing evidence:
- What has to be authored?
- What can be recovered deterministically from code, manifests or other representations?
- What could reusable semantic knowledge (definitions, API and tool contracts, interpretation rules) supply once, instead of per instance?
- What does each consumer actually need represented?

**Status:**
- **Audit snapshot.** It changes no convention document, registry, runtime behavior, report shape or consumer repository. It requires no new annotation and retrofits none.
- **Findings** are Informative.
- **Questions** (§9) are Draft-Assumptions (`DocumentContentClassificationConvention-V1.md`). None proposes a convention change, an annotation requirement, a representation schema or code-to-JSON.

**Main results:**
- **The four lenses already diverge in practice.** One semantic organization is represented at different densities in different files and repositories. Semantic applicability and the degree of explicit representation are separate decisions (§2, §4).
- **No runtime consumer of file headers or atomic comments was identified in the inspected Validator scope** (§3, §11). They are machine-readable, since CCPP gives them a fixed form, but no known runtime currently consumes them. Their known consumers are developers and AI assistants, and the only synchronization mechanism found is review (CCPP §9 checklist). Registries, by contrast, are read by the runtime and checked mechanically for structure (§3).
- **Much of an atomic comment textually repeats a field held elsewhere.** Whether that repetition is redundant authorship or useful representation is a separate question (§7). In the Validator:
  - the configuration id repeats the file header in all 211 atomic comments
  - the quoted name equals the identifier declared on the next line in 139 (66%)
  - what only the comment carries is the link to an NL section, the hierarchical type and, in 33 comments, notes
- **The two repositories chose different granularity for the same convention:**
  - **Validator:** NL is coarser than code. 211 atomic comments point to 48 NL sections, up to 31 at one section.
  - **React App:** NL is atom-oriented in the inspected examples. 160 atomic comments reference 151 distinct section identifiers, 90 of which exist in NL, and the comment repeats the NL entry's number, type and name.
- **Drift was observed in repeated section identifiers that nothing checks.** In the React App, two overlapping measurements of candidate drift (textual matching, §10):
  - 107 atomic-comment names were found in an NL atom entry; 59 of those carry a different section identifier in code
  - 66 code section identifiers don't exist in the NL document
  - 28 comments are in both sets, so 97 distinct comments show at least one
  - the `[3.3.2]`/`[3.3]` drift found in stage 3 §5.3 is one instance of this pattern, not an isolated case

  Its causes, and other forms of drift, were not measured.

  Validator history shows synchronization work in prose and registry text (its frequency and effort were not measured), and two remedies already in use: replacing a duplicate with a reference, and replacing an authored value with a derivation (§5).
- **The reference script's knowledge already lives in seven places.** The script, two manifests, `.gitignore`, a consumer-side comment, `ARCHITECTURE.md` and the file inventory each hold part of it. Inside the script, only intent is authored-only. Its grouping into configurations would be authored-only if it were represented. The current values are recoverable, or depend on API and tool semantics that could be known once. A future configurable representation might need knowledge that is neither (§6.4).
- **Redundant authorship and repeated representation are different things.** Maintaining the same knowledge independently in several places creates synchronization risk. Representing authoritative knowledge in several places, derived, checked or intentionally repeated for locality, can pay for itself. The evidence favors reducing independent authorship, not reducing useful representations (§7).
- **Consumers need different projections of the same knowledge, and the projection depends on the task as well as the consumer** (§8). Making knowledge explicit is not the same as writing more annotations.

## 1. Sources, revisions and method

| Repository | Revision | Used for |
|---|---|---|
| Calculogic Validator | `bee8c3a` (main) | CCPP, NL documents, atomic comments, file headers, registries, history |
| Calculogic React App | `d955ca3` | atomic comments in `src/`, NL documents in `doc/nl-config/`, `doc/nl-shell/`, `doc/nl-doc-engine/` |
| Calculogic MotionLab | `0c15bfe` (main) | the reference scenario and the files that relate to it |

Earlier findings used: stage 1–2 audit §6 (granularity counts) and stage 3 audit §5.3, §7 and §8.

**Method.** Line-based scripts over source and Markdown, described in §11. They measure what the representations contain and how they correspond. They don't parse JavaScript or TypeScript, so "the next declaration" means the first non-comment line after the comment that begins with `const`, `let`, `function` or `class`. Counts are bounded by these patterns and stated with them.

Claim classifications follow the earlier audits: [Convention], [Implementation], [Owner], [Unresolved], [Target].

## 2. The four lenses

| Lens | Question | Example from the evidence |
|---|---|---|
| Semantic | How finely are responsibilities and components decomposed? | `cfg-registryLifecycle` decomposes into containers, workflows and primitives; the reference script could be three or four configurations (#209) |
| Authored representation | How much of that organization is written down explicitly, and where? | A two-line purpose comment (the reference script); a header plus 31 atomic comments under one NL section (`registry-lifecycle.contracts.mjs`) |
| Derivation | How deeply can deterministic analysis recover structure and meaning? | Declared identifiers, imports, statement order; with tool knowledge, npm lifecycle order and Vite's served paths (stage 3 §7) |
| Presentation | How much does a given consumer need to see? | A developer needs purpose and sections; a validator needs checkable constraints and evidence |

The lenses are independent [Unresolved]. A script can have fine semantic structure that is fully derivable, minimal authored documentation, and a presentation that shows only a summary. The evidence below shows them diverging already, without any decision that they should.

**Semantic applicability versus degree of representation.** #209's owner position is that the configuration model applies to any code [Owner]. MotionLab applies the conventions with "proportionate" granularity, usually file-level intent and section comments (#209 sources table, MotionLab `AGENTS.md` §5) [Implementation]. Applicability decides *whether the semantic model describes the code*. Representation decides *how much of that description is written into which artifact*. This audit keeps the two apart throughout.

## 3. Representation carriers today and who reads them

| Carrier | Where | Granularity | Read by code? | How it is kept in step |
|---|---|---|---|---|
| File header (`Configuration:` or `ProjectShell/Config:`, `Concern File`, `Source NL`, `Responsibility`, `Invariants`) | Validator: 57 files. React App: 27 files in `src/` and `scripts/` | file | **No known reader** (none found in the inspected scope; §11) | review (CCPP §9) |
| Section header | per configuration inside a concern file | configuration | No | review |
| Atomic comment | Validator: 211 in 56 files. React App: 160 in 23 files | Container, Subcontainer, Primitive | **No known reader** | review |
| NL document | Validator: 5 (`doc/ValidatorSpecs/nl-config/`). React App: 17 | configuration, sections, atoms (varies, §4) | No | NL-first workflow and review |
| Registry (JSON) | Validator: 29 Builtin registry files | entries, fields, declared reference edges | **Yes**: loaded, validated, digested | structure: schema validation and tests; change: lifecycle digests; agreement with governing text: review |
| Derived view: report examples | regenerated by `npm run report:examples:validator` | report | Yes, generated | regeneration; digests show changes (§5) |
| Derived view: file inventories, import graphs | e.g. MotionLab `docs/conventions/motionlab-files.inventory.md`; stage 3's import graph | file | No (inventory authored by hand); stage 3's graph was computed | inventory: review; graph: recomputation |
| Tool manifests | `package.json`, lockfiles, `.gitignore` | package, script, path | Yes, by npm, Git and others | the tools themselves |
| Source code | everything | declaration, expression | Yes | compilers, tests |

Findings:
- **No dedicated runtime consumer of headers or atomic comments was identified within the inspected Validator scope** [Implementation]. The search (§11) looked for the field names and the atomic-comment form outside comments and Markdown, in every text file of the Validator repository. It does not rule out a generic comment parser, a consumer in another repository, or an external tool. Some tests read source text, but for import boundaries, not comments (for example `linguistic-foundation/test/linguistic-foundation.wiring.test.mjs`).
- **Machine-readable is not the same as currently machine-consumed** [Convention, Implementation]. CCPP gives headers and atomic comments a fixed form, so they could serve as deterministic inputs. CCPP §1 states their purpose: they mirror the NL skeleton, "help AI reconstruct or extend code from NL" and keep files navigable. Their known consumers today are developers and AI assistants. That they are not parsed now says nothing about whether they should be.
- **Only the mechanically read carriers are mechanically checked, and only for what the check covers** [Implementation]. A registry that disagrees with its schema fails validation, and a changed registry changes its digest. Neither check establishes that the registry's text still agrees with its governing documentation (§5). An atomic comment that disagrees with its NL entry fails nothing; review is the only synchronization mechanism found for it.
- **Granularity differs by carrier, not by one global level** [Implementation]. The same configuration can be atom-level in comments, section-level in NL and entry-level in a registry.

## 4. What an atomic comment carries, field by field

CCPP §3.3 defines the first line as `[NLSectionNumber] cfg-id · HierarchicalType · "Name"`. A second line carries Concern, Parent and Catalog, and a final line carries Notes [Convention]. Each field can be compared with the other sources that hold the same knowledge.

### 4.1 Validator (211 comments in 56 files)

| Field | Measured | Other source of the same knowledge | Authored-only? |
|---|---|---|---|
| `cfg-id` | equals the file header's `Configuration:` in 211 of 211 | file header | No: repeats the header |
| `"Name"` | equals the next declared identifier in 139; a prose label in 54 (for example `"Lifecycle root segments"` over `REGISTRY_LIFECYCLE_ROOT_SEGMENTS`); no simple declaration follows in 18 | the code, for the 139 | No for 139; yes for the prose labels |
| Hierarchical type | 68 of 211 hold a role or concern label (stage 1–2 §6); CCPP §3.3.1 says consumers must not assume the field holds a validated type | partly the NL heading's role label (`#### 5.2.4 Workflow: assessCustomRegistrySet`) | Partly |
| `[NLSectionNumber]` | all 211 resolve to an existing numbered NL heading, and none of those headings has a numbered sub-heading. Whether each section semantically describes its atom was not checked. 211 comments point to 48 distinct sections (mean 4.4, maximum 31 at `cfg-registryLifecycle` §6.3). The name appears in that section's heading for 27 | NL, for 27 only | **Yes, for most**: the many-to-one mapping from code atoms to NL sections exists only here |
| Concern, Parent | present in 33 | file header (Concern File) | Concern: no. Parent: partly |
| Catalog | present in 0 | — | — |
| Notes | present in 33 | sometimes the NL section | Yes |
| Trailing spec reference (`(spec §12.4)`) | 27, all in `registry-lifecycle.contracts.mjs` | the NL section, sometimes | Yes (a link to authority) |

The 178 comments without a second line are recorded, not assessed. CCPP §9's checklist asks for Concern, Parent and Catalog; whether this practice conforms is CCPP's owner's decision, as stage 1–2 recorded for the type field [Implementation].

### 4.2 React App (160 comments in 23 files)

| Field | Measured | Other source of the same knowledge | Authored-only? |
|---|---|---|---|
| Comment form | 41 in `.ts`, 46 in `.tsx` (11 of them JSX `{/* … */}`), 73 in `.css` | — | — |
| `"Name"` | prose labels. Of the 75 line comments in TS and TSX, none equals the next declared identifier (`"Theme Preference State"` over `useInitialDarkPreference`). CSS and JSX targets have no identifier | the NL atom entry (`- **[5.2.1] Primitive – "Theme Preference State"**`) | No: repeats NL |
| `[NLSectionNumber]` | 160 comments reference 151 distinct section identifiers; 90 of them exist in NL. Of 107 names found in an NL atom entry or heading, 48 carry the same identifier and **59 a different one**. **66** comments carry an identifier that doesn't exist in the NL document. 28 comments are in both groups: **97 distinct comments** show at least one form of candidate drift | NL | No: repeats NL, and candidate drift observed |
| Concern, Catalog | present in 160 | Concern: the file header | Catalog: yes |
| Parent | present in 118 | JSX nesting, for Build files (not measured) | Partly |
| Notes | present in 115 | sometimes NL | Yes |

Example of drift, verified by reading both files: `src/app.logic.ts` has `// [5.1] cfg-appFrame · Primitive · "Theme Preference State"`. `doc/nl-config/cfg-appFrame.md` lists `[5.2.1] Primitive – "Theme Preference State"`, and its §5.1 is "Atomic Components — Containers (Logic)". The code's section points to the container group, and the NL entry has a different number.

### 4.3 Reading

- **The two repositories invert the authoring burden** [Implementation]:
  - In the Validator the NL is coarser. The comment carries the code-to-NL mapping, which exists nowhere else. Its name mostly repeats the code.
  - In the React App the NL is atom-oriented in the inspected examples (the matcher does not establish complete correspondence). The comment repeats the NL entry, and its name is a prose label that the code doesn't have.
  - In both, part of every comment is authored-only and part repeats another representation.
- **Drift was observed in repeated section identifiers** [Implementation]. The Validator's 211 section numbers all resolve. In the React App, 97 distinct comments carry an identifier that is missing from NL, differs from the identifier of the NL entry that bears its name, or both, under this method. The matcher measures textual coincidence and candidate drift, not complete semantic correspondence (§10); the manually verified example above stands independently of it. Both repositories maintain these comments by review only, so the difference is not explained by tooling. A plausible factor is that the React App repeats atom-level numbers that NL renumbering changes. Causes, and other forms of drift, are not established [Unresolved].
- **CCPP §5 anticipates the cost**: "When a number changes in NL … comments should be updated to match" [Convention]. The measurement shows what that obligation amounts to when it rests on review.
- These are findings, not an instruction to fix them. #209 rules out retrofitting atomic comments in any consumer, and the React App's drift belongs to its owner (§9 question 2).

## 5. Maintenance cost in the Validator's history

Commits on `main` that synchronize one representation with another, and the remedy each used:

| Commit | What was out of step | Remedy |
|---|---|---|
| `0be176b` docs(naming): correct stale runtime role-registry descriptions | spec and master list held a copy of the runtime role inventory, which went stale | **Reference instead of copy**: "Point runtime inventory and eligibility descriptions at the resolved Naming registry set instead of duplicating a stale inventory" |
| `cc3b904` fix(tree): derive boundary-drift suite core … from the development root | an authored list entry (`calculogic-validator` in the repo-shape list) stood in for something knowable from context | **Derivation instead of authoring**: the root is derived from `validatorDevelopmentRoot` |
| `01f1b0c` registry(naming): align logic and results role summaries with their entries | registry summary text versus the governing role text | re-synchronize the text (digests changed in the regenerated report examples) |
| `0476342` registry(naming): align agnostic core meaning definitions with governing text | registry definitions versus governing text | re-synchronize |
| `be83bf3` docs(naming): synchronize role wording with settled semantics | documentation wording versus settled semantics | re-synchronize |

Findings [Implementation]:
- These commits establish that synchronization work occurred, not how often it occurs or what it cost. Repeated prose meaning needed that work even where the runtime checks the registry's structure: schema validation doesn't check that two texts mean the same thing.
- The project already uses two structural remedies, reference and derivation, besides re-synchronization. They are what "make the knowledge explicit once" (stage 3 §8) looks like in practice.
- Mechanically read carriers make some change visible: the regenerated report examples show a digest change when registry text changes. A digest shows that content changed, not whether it still agrees with its governing text. Nothing does even that for comments.

## 6. Reference scenario: the MediaPipe script

MotionLab `scripts/sync-mediapipe-wasm.mjs` at `0c15bfe`: 13 lines, a two-line purpose comment (#209 Level 1), three imports, three declarations, two calls and a log. The decomposition into configurations stays the owner-inspired illustration from #209.

### 6.1 Where its knowledge is already represented

| Representation | What it holds | Authored or derived |
|---|---|---|
| the script's comment | purpose: "serves it locally instead of loading it from a CDN at runtime" | authored |
| the script's code | operations, paths, order | authored code; structure derivable |
| `package.json` | `sync-wasm`, `predev`, `prebuild`; `@mediapipe/tasks-vision` `1.3.0` | authored, tool-read |
| `package-lock.json` | resolved package (`tasks-vision-1.3.0.tgz`) | generated, tool-read |
| `.gitignore` | `public/mediapipe-wasm` is not tracked | authored, tool-read |
| `src/perception/providers/mediapipe/visionRuntime.ts` | "Served locally from public/mediapipe-wasm (copied by `npm run sync-wasm`)", and the literal path it loads | comment authored; path literal is code |
| `docs/ARCHITECTURE.md` | generated files appear in Naming reports | authored |
| `docs/conventions/motionlab-files.inventory.md` | the script's role, probable `host`, and why no lane fits a one-file script | authored |

Seven files hold part of one small script's knowledge: the script and six others [Implementation]. Several statements repeat each other. Repetition alone is not the problem (§7); the open question is which of these are independently maintained. The consumer-side comment repeats the producer relationship that stage 3 §7 found recoverable from two literals and Vite's `public/` convention.

### 6.2 What is authored-only, what is recoverable, what reusable knowledge supplies

| Knowledge | Source | Notes |
|---|---|---|
| Why: serve locally rather than from a CDN | **authored only** | the one fact in the script that nothing else supplies |
| Grouping: which atoms form "resolve synchronization paths" | **authored only, if represented** | not represented today; #209 shows two equally valid decompositions |
| Imports, bindings, data flow (`root` → `from`, `to` → copy), statement order | derived from code | syntactic and language-semantic. The current values are recovered; which of them are meant to be configurable is not (§6.4) |
| Source and destination paths | derived by evaluating constant path expressions | |
| Runs before `dev` and `build` | derived from `package.json` with npm lifecycle knowledge | reusable tool knowledge |
| Producer of what `visionRuntime.ts` loads | derived from two literals with Vite `public/` knowledge | reusable tool knowledge |
| Package provenance | derived from manifests | |
| Whether `mkdirSync` must precede `cpSync` | **reusable semantic knowledge** about `node:fs` | see 6.3 |
| Whether served wasm matches the bundled runtime | not verified (stage 3 §7) | needs evidence, not annotation |

### 6.3 The `cpSync` evidence

Stage 3 tested Node 22.23.5: `cpSync(src, dest, { recursive: true })` created a missing nested destination by itself. The four kinds of knowledge stay separate:

| Kind | Content |
|---|---|
| Authored implementation | create the destination, then copy |
| Reusable semantic knowledge | under the tested conditions, recursive `cpSync` creates a missing destination. Evidence: observed on one Node version; the documented API contract was not checked |
| Derived observation | the explicit `mkdirSync` may be redundant for this operation |
| Potential recommendation | consider simplifying, if the supported API contract and intended behavior permit it |

What this shows for granularity [Unresolved]:
- The fact that decides the ordering's necessity is not about this script. It belongs to `node:fs`. Authored once, with its evidence and version scope, it would apply to every call site. Annotating "ordering not required" at each call site would repeat it, and it would go stale when the evidence changed.
- The observation is not authorization. No change to the script is warranted by this audit, and the limitation (one Node version, no API contract checked) is part of the knowledge, not a footnote to it.

### 6.4 The three #209 levels applied

| Level | What it would add for this script | Authored-only content it would carry | Repeats |
|---|---|---|---|
| 1. File-level intent (today) | — | purpose | nothing |
| 2. Semantic sections | three or four section comments | the chosen grouping | nothing, if each names only its group |
| 3. Atomic representation, as source comments | about nine atomic comments | little: a type per atom, perhaps notes | identifiers, imports, order: all recoverable |
| 3. Atomic representation, as a configurable model [Target] | per-atom identity and semantics | possibly: reusable component boundaries, which values are configurable, constraints from language semantics, compatible combinations, identity that survives editing or extraction | the current values |

**Candidate reading, not a granularity limit** [Unresolved]. For this script's *current authored documentation*, Level 2 is the proportionate candidate: it is the finest level whose authored content isn't derivable, and Level 3 as source comments would mostly add repeated facts, which §4 shows drift when nothing checks them. This agrees with stage 3 §7's assessment and MotionLab's proportionate practice [Implementation].

It doesn't settle what atomic representation is for. Annotation density and a configurable representation are different things. Take the three imports: a parser recovers each module specifier and its bindings. A reusable, configurable "Import Dependencies" representation might also need to know which values are meant to be configurable, which components form a reusable unit, which values language semantics constrains, which combinations are compatible, and what identity must survive editing or extraction. Some of that could come once from reusable semantic definitions (for example, what an ES module import is); some may need configuration-specific intent. That knowledge is not recoverable from the code and is not in today's comments. It belongs to the Builder and code-to-JSON targets [Target] (§8). Nothing here authorizes annotating, refactoring or modeling this script.

## 7. When each form pays for itself

| Form | What only it carries (in the evidence) | What it tends to repeat | Who reads it today | Kept in step by |
|---|---|---|---|---|
| File-level intent | purpose, why | — | developers, AI | review (rarely changes) |
| Semantic section comments | the chosen grouping and boundaries | configuration id (also in the header) | developers, AI | review |
| Atomic comments | code-to-NL mapping (Validator), notes, catalog | names (Validator: code; React App: NL), numbers (React App: NL), configuration id | developers, AI | review; drift measured in §4 |
| NL documents | contracts, constraints, necessity, intent, the configuration's own sections | lists that duplicate runtime data, when they copy it (§5, `0be176b`) | developers, AI; the NL-first workflow | review |
| Structured data (registries) | runtime-owned meaning and declared reference edges | prose that restates governing text (§5) | the runtime | schema, digests, tests |
| Derived views | no semantic facts of their own; they may carry their own projection metadata, diagnostics and provenance (for example a report's digests) | — | developers, reviewers | regeneration |

Observations [Unresolved, supported by §3–§6]:
1. **Redundant authorship and repeated representation are separate questions.** A representation can repeat knowledge held elsewhere, and be read by no runtime, and still pay for itself through locality, navigation, context for an AI reading an isolated excerpt, inspectability or presentation. A configuration id beside an atom, or a name beside its NL section marker, can be such a case. What creates synchronization risk is the same knowledge *independently maintained* in more than one place.
2. **Five questions separate the two** for any repeated representation:

   | Concern | Question |
   |---|---|
   | Authoring | Must someone independently maintain this information twice? |
   | Authority | Which representation governs the meaning? |
   | Locality | Does having it nearby reduce reasoning or navigation cost? |
   | Synchronization | Can the repeated representation be checked or regenerated? |
   | Consumption | Does it improve a particular workflow? |

   Intent, grouping, constraints and the Validator's code-to-NL mapping have no other source, so they must be authored somewhere. Repeated fields that are independently maintained and unchecked are where drift was observed (§4.2). A repeated field that is derived, checked or regenerated from its authority keeps its locality benefit without that risk.
3. **The project's own remedies are reference and derivation** (§5). Both reduce independent authorship without losing knowledge or, necessarily, the repeated representation.
4. **Reusable semantic knowledge moves facts out of instances** (§6.3). A rule known once about an API or tool replaces per-site annotations.
5. **Observed repetition is not established derivability.** A repeated field (a comment name equal to a code identifier) shows a textual coincidence. Whether the field's *intended meaning* is derivable from the other source is a separate question this audit did not settle.
6. **Semantic detail and representation detail can differ.** The Validator applies the configuration model to 56 annotated files but represents their atoms at 4.4 per NL section. MotionLab applies the semantics with file-level and section comments. Neither practice says the semantic model stops at that level.

## 8. Consumers and the projections they need

The same knowledge, projected per consumer. The needs are illustrative, not fixed: a consumer's needs vary by task. An AI assistant may need only a file's purpose for one task and detailed atomic relationships for another; a developer needs an overview while planning and exact component correspondence while refactoring. Developer and AI rows describe current use; Validator, Builder and code-to-JSON rows are [Target].

| Consumer | Needs (reference script as example) | Best supplied by |
|---|---|---|
| Developer | for example: purpose; meaningful sections; where it runs; what reads its output; exact correspondence when refactoring | authored intent and grouping; derived run order and producer link |
| AI assistant | for example: boundaries, intent, constraints, atom-level context for an isolated excerpt, reusable reasoning (such as `cpSync` semantics with its evidence) | authored intent and constraints; reusable knowledge; derived structure on demand |
| Validator [Target] | checkable constraints and the evidence to check them (stage 3 §8); observation kept apart from judgment | declared constraints; derived evidence; owned rules |
| Builder [Target] | configurable values, components and composition (#209 area 4: `cpSync`, `mkdirSync` as options; `node:fs` as a value) | derived atom structure; authored grouping and identity |
| Code-to-JSON [Target] | per-atom identity and grouping that survive edits | derived structure; authored grouping; an identity decision (stage 1–2 §8) |

Findings:
- **No single consumer needs everything, and no consumer needs the same thing for every task** [Unresolved]. Required presentation granularity varies by consumer and task, which is a reason to keep semantic knowledge separate from its presentation. Authoring at the finest level any consumer could need would make every file carry the Builder's and code-to-JSON's requirements, which don't exist yet [Target].
- **Projections can be composed from authoritative sources without each being authored** [Unresolved]. The registry reference-edge pattern (stage 3 §6: declared type, derived instances, generic mechanics, owner's judgment) and the regenerated report examples are existing cases of an owned authoritative source with derived views. This points to a single authority *per piece of knowledge* at its ownership boundary, with composable projections; it does not imply one central store or new shared infrastructure.
- **Per-atom identity is the one need that code alone may not supply** [Unresolved]. It ties Level 3 to the bounded identity decision already sequenced in stage 1–2 §8, not to comment density.

## 9. Where further investigation or a decision is warranted

Draft-Assumptions; investigation outputs, not approved changes.

1. **Atomic-comment fields by knowledge source.** Which fields carry knowledge with no other source (Validator: the NL mapping, notes, spec references; React App: catalog, notes) and which repeat another representation. Whether the repeated ones should be authored, referenced or derived is a CCPP decision for its owner. Uses §4.
2. **React App section-identifier drift.** 97 distinct comments with candidate drift under this method: 59 with a differing identifier, 66 with a missing one, 28 in both (§4.2). For the React App's owner: a synchronization finding, not a retrofit authorization. A first step would be confirming the method's matches by hand.
3. **Where the code-to-NL link lives.** On the code side (today), on the NL side (the NL entry naming its code identifier, as Validator headings partly do), or derived by a declared name match. The answer differs between the two repositories' granularity choices. Feeds the bounded identity decision.
4. **Who decides the level, and whether levels can mix deterministically.** The proposed `code-file` addressing profile already says "at a declared granularity" (#209 sources). A declared level per file or configuration could make mixing deterministic. That is a question for the profile's owner (#128), not a requirement.
5. **Reusable semantic knowledge.** Where knowledge such as API and tool contracts (`node:fs`, npm lifecycle, Vite `public/`) would be owned, and how it carries its evidence and version scope (§6.3). Relates to stage 3 §9 question 4 (necessity).
6. **Projections from owned sources.** Whether consumer views (§8) can be composed from independently owned authoritative sources, following the registry-edge and report-example pattern, and which repeated representations should then be derived or checked rather than independently authored. A study question for stage 5 (deterministic reasoning and addressing) and the code-to-JSON target; it implies no parser, addressing grammar, annotation requirement, semantic registry or relationship model.

Not warranted: new annotation requirements, a representation schema, code-to-JSON, retrofitting comments in any consumer, or a change to the MediaPipe script.

## 10. Not covered

- **Parsing.** No JavaScript or TypeScript parser was used. Declarations are matched by line pattern; JSX parentage was not measured.
- **Matching precision.** React App name matching is a substring match against NL atom entries and headings. It can miss renamed atoms and can match a name in more than one entry. It measures textual coincidence and candidate drift, not semantic correspondence. §4.2's counts are bounded by that; the drift example in §4.2 was verified by hand.
- **Semantic correspondence.** That a section identifier exists, or a name matches, does not establish that the section describes the atom. Not checked.
- **Derivability of meaning.** Fields that repeat another source were counted; whether their intended meaning is derivable was not established.
- **Frequency and effort.** Synchronization commits show that maintenance work occurred; its frequency and effort were not measured.
- **Consumers outside the inspected scope.** Generic comment parsers, consumers in other repositories and external tools were not searched for.
- **MotionLab beyond the reference script.** Its other files' granularity was not measured.
- **Doc engine.** Two atomic comments in the React App's `calculogic-doc-engine/` are outside `src/` and `scripts/` and were excluded, consistent with stage 1–2.
- **Conformance.** No representation is assessed as conforming or not to CCPP.

## 11. Verification

Commands run from each repository root at the revisions in §1.

**Search for comment readers (Validator).** Lines in `.mjs` files that mention a header field outside a comment:

```bash
grep -rnE "Source NL|Concern File|Configuration:" --include=*.mjs . | grep -v node_modules | grep -vE ":\s*(\*|//|/\*)"
```

Output: none. A wider search over every text file except Markdown, for the header fields and the atomic-comment form, outside comment lines:

```bash
grep -rnIE "Source NL|Concern File|Configuration:|cfg-[a-zA-Z]+ ·" --exclude-dir=node_modules --exclude-dir=.git --exclude=*.md . | grep -vE ":[0-9]+:\s*(\*|//|/\*|#)"
grep -rnIlE "\[[0-9.]+\]\s*cfg-" --exclude-dir=node_modules --exclude-dir=.git --exclude=*.md . | grep -v "\.mjs$"
```

Output: none for both. This finds code that names the fields literally; it cannot find a generic comment parser or a consumer outside this repository.

**Atomic comments, field by field.** A Python script reads every `.mjs`, `.ts`, `.tsx` and `.css` file and matches atomic-comment first lines with:

```
^\s*(?://|/\*|\{/\*)\s*\[([0-9.]+)\]\s*(\S+)\s*·\s*([^·]+?)\s*·\s*"([^"]+)"(.*)$
```

For each match it records:
- whether the `cfg-id` equals the file's `Configuration:` header
- whether the quoted name equals the identifier on the first following non-comment line matching `^\s*(export\s+)?(default\s+)?(async\s+)?(const|let|function\*?|class)\s+(\w+)`
- whether `Concern:`, `Parent:`, `Catalog:`, `Notes:` or `Structural Address` appear in the next four lines
- any text after the closing quote

Results:
- Validator: 211 comments in 56 files; `cfg-id` equals the header 211; name equals the declaration 139, differs 54, no simple declaration 18; trailing reference 27; Concern 33, Parent 33, Catalog 0, Notes 33.
- React App `src/` and `scripts/`: 160 comments (41 `.ts`, 46 `.tsx`, 73 `.css`); Concern 160, Catalog 160, Parent 118, Notes 115. Of 75 line comments in TS and TSX, name equals the declaration 0.

**Atomic comments against NL.** NL sections are collected from headings (`^#+\s+(\d+(\.\d+)*)\s+(.*)$`) and, for the React App, from atom entries (`^\s*-\s*\*\*\[([0-9.]+)\]\s*(.*?)\*\*`).

| | Validator | React App |
|---|---|---|
| Comments whose section identifier exists in the configuration's NL document | 211 | 94 |
| of those, identifier has no numbered sub-heading or entry | 211 | 77 |
| Comments whose section identifier is missing | 0 | 66 |
| No NL document found for the `cfg-id` | 0 | 0 |
| Distinct section identifiers referenced | 48 | 151 |
| of those, existing in NL | 48 | 90 |
| Name found in an NL entry or heading | 27, all with the same number | 107: 48 same number, 59 different |
| Missing identifier **and** differing identifier | 0 | 28 |
| Distinct comments with either (union) | 0 | 97 |

**Drift example (React App).** Read directly: `src/app.logic.ts` line 17 and `doc/nl-config/cfg-appFrame.md` lines 104–114.

**History (Validator).** `git show --stat` for `0be176b`, `cc3b904`, `01f1b0c`; commit subjects for `0476342`, `be83bf3`.

**Repository checks.** The results of `npm test`, `npm run validate:tree` and `npm run validate:naming` are recorded in the PR.
