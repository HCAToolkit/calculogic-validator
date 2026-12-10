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
- **No code reads file headers or atomic comments.** Their consumers are developers and AI assistants, and they are kept in step by review alone (CCPP §9 checklist). Registries, by contrast, are read by the runtime and checked mechanically (§3).
- **Much of an atomic comment repeats knowledge held elsewhere.** In the Validator:
  - the configuration id repeats the file header in all 211 atomic comments
  - the quoted name equals the identifier declared on the next line in 139 (66%)
  - what only the comment carries is the link to an NL section, the hierarchical type and, in 33 comments, notes
- **The two repositories chose different granularity for the same convention:**
  - **Validator:** NL is coarser than code. 211 atomic comments point to 48 NL sections, up to 31 at one section.
  - **React App:** NL is atom-level. 160 atomic comments point to 151 sections, and the comment repeats the NL entry's number, type and name.
- **Where a representation repeats another and nothing checks it, it drifts.** In the React App:
  - 107 atomic-comment names were found in an NL atom entry; 59 of those carry a different section number in code
  - 66 code section numbers don't exist in the NL document at all
  - the `[3.3.2]`/`[3.3]` drift found in stage 3 §5.3 is one instance of this pattern, not an isolated case

  Validator history shows the same cost in prose and registry text, and shows two remedies already in use: replacing a duplicate with a reference, and replacing an authored value with a derivation (§5).
- **The reference script's knowledge already lives in seven places.** The script, two manifests, `.gitignore`, a consumer-side comment, `ARCHITECTURE.md` and the file inventory each hold part of it. Inside the script, only intent is authored-only. Its grouping into configurations would be authored-only if it were represented. Everything else is recoverable, or depends on API and tool semantics that could be known once (§6).
- **Consumers need different projections of the same knowledge.** Making knowledge explicit is not the same as writing more annotations. The evidence favors authoring what has no other source, and deriving or referencing the rest (§7, §8).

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
| File header (`Configuration:` or `ProjectShell/Config:`, `Concern File`, `Source NL`, `Responsibility`, `Invariants`) | Validator: 57 files. React App: 27 files in `src/` and `scripts/` | file | **No** (no code reads these fields; §11) | review (CCPP §9) |
| Section header | per configuration inside a concern file | configuration | No | review |
| Atomic comment | Validator: 211 in 56 files. React App: 160 in 23 files | Container, Subcontainer, Primitive | **No** | review |
| NL document | Validator: 5 (`doc/ValidatorSpecs/nl-config/`). React App: 17 | configuration, sections, atoms (varies, §4) | No | NL-first workflow and review |
| Registry (JSON) | Validator: 29 Builtin registry files | entries, fields, declared reference edges | **Yes**: loaded, validated, digested | schema validation, lifecycle digests, tests |
| Derived view: report examples | regenerated by `npm run report:examples:validator` | report | Yes, generated | regeneration; digests show changes (§5) |
| Derived view: file inventories, import graphs | e.g. MotionLab `docs/conventions/motionlab-files.inventory.md`; stage 3's import graph | file | No (inventory authored by hand); stage 3's graph was computed | inventory: review; graph: recomputation |
| Tool manifests | `package.json`, lockfiles, `.gitignore` | package, script, path | Yes, by npm, Git and others | the tools themselves |
| Source code | everything | declaration, expression | Yes | compilers, tests |

Findings:
- **Headers and atomic comments have human and AI consumers only** [Implementation]. CCPP §1 states their purpose: they mirror the NL skeleton, "help AI reconstruct or extend code from NL" and keep files navigable [Convention]. No Validator code parses them. Some tests read source text, but for import boundaries, not comments (for example `linguistic-foundation/test/linguistic-foundation.wiring.test.mjs`) [Implementation].
- **Only the mechanically read carriers are mechanically kept in step** [Implementation]. A registry that disagrees with its schema fails validation. An atomic comment that disagrees with its NL entry fails nothing.
- **Granularity differs by carrier, not by one global level** [Implementation]. The same configuration can be atom-level in comments, section-level in NL and entry-level in a registry.

## 4. What an atomic comment carries, field by field

CCPP §3.3 defines the first line as `[NLSectionNumber] cfg-id · HierarchicalType · "Name"`. A second line carries Concern, Parent and Catalog, and a final line carries Notes [Convention]. Each field can be compared with the other sources that hold the same knowledge.

### 4.1 Validator (211 comments in 56 files)

| Field | Measured | Other source of the same knowledge | Authored-only? |
|---|---|---|---|
| `cfg-id` | equals the file header's `Configuration:` in 211 of 211 | file header | No: repeats the header |
| `"Name"` | equals the next declared identifier in 139; a prose label in 54 (for example `"Lifecycle root segments"` over `REGISTRY_LIFECYCLE_ROOT_SEGMENTS`); no simple declaration follows in 18 | the code, for the 139 | No for 139; yes for the prose labels |
| Hierarchical type | 68 of 211 hold a role or concern label (stage 1–2 §6); CCPP §3.3.1 says consumers must not assume the field holds a validated type | partly the NL heading's role label (`#### 5.2.4 Workflow: assessCustomRegistrySet`) | Partly |
| `[NLSectionNumber]` | all 211 resolve to an existing NL leaf section. 211 comments point to 48 distinct sections (mean 4.4, maximum 31 at `cfg-registryLifecycle` §6.3). The name appears in that section's heading for 27 | NL, for 27 only | **Yes, for most**: the many-to-one mapping from code atoms to NL sections exists only here |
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
| `[NLSectionNumber]` | 160 comments point to 151 distinct sections (≈ one per NL atom entry). Of 107 names found in an NL atom entry or heading, 48 carry the same number and **59 a different one**. **66** numbers don't exist in the NL document | NL | No: repeats NL, and drifts |
| Concern, Catalog | present in 160 | Concern: the file header | Catalog: yes |
| Parent | present in 118 | JSX nesting, for Build files (not measured) | Partly |
| Notes | present in 115 | sometimes NL | Yes |

Example of drift, verified by reading both files: `src/app.logic.ts` has `// [5.1] cfg-appFrame · Primitive · "Theme Preference State"`. `doc/nl-config/cfg-appFrame.md` lists `[5.2.1] Primitive – "Theme Preference State"`, and its §5.1 is "Atomic Components — Containers (Logic)". The code's section points to the container group, and the NL entry has a different number.

### 4.3 Reading

- **The two repositories invert the authoring burden** [Implementation]:
  - In the Validator the NL is coarser. The comment carries the code-to-NL mapping, which exists nowhere else. Its name mostly repeats the code.
  - In the React App the NL is atom-level. The comment repeats the NL entry, and its name is a prose label that the code doesn't have.
  - In both, part of every comment is authored-only and part repeats another representation.
- **The repeated part is where drift appears** [Implementation]. The Validator's 211 section numbers all resolve. The React App's repeated numbers disagree with NL in at least 59 + 66 cases under this method. Both are maintained by review only, so the difference is not explained by tooling. A plausible factor is that the React App repeats atom-level numbers that NL renumbering changes. This is not established [Unresolved].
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
- Repeated prose meaning is a recurring source of work even where the runtime checks the registry's structure. Schema validation doesn't check that two texts mean the same thing.
- The project already uses two structural remedies, reference and derivation, besides re-synchronization. They are what "make the knowledge explicit once" (stage 3 §8) looks like in practice.
- Mechanically read carriers make some drift visible: the regenerated report examples show a digest change when registry text changes. Nothing does the same for comments.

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

Seven files hold part of one small script's knowledge: the script and six others [Implementation]. Several statements repeat each other. The consumer-side comment repeats the producer relationship that stage 3 §7 found recoverable from two literals and Vite's `public/` convention.

### 6.2 What is authored-only, what is recoverable, what reusable knowledge supplies

| Knowledge | Source | Notes |
|---|---|---|
| Why: serve locally rather than from a CDN | **authored only** | the one fact in the script that nothing else supplies |
| Grouping: which atoms form "resolve synchronization paths" | **authored only, if represented** | not represented today; #209 shows two equally valid decompositions |
| Imports, bindings, data flow (`root` → `from`, `to` → copy), statement order | derived from code | syntactic and language-semantic |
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
| 3. Atomic representation | about nine atomic comments | little: a type per atom, perhaps notes | identifiers, imports, order: all recoverable |

For this script, Level 2 is the finest level whose authored content isn't derivable. Level 3 would mostly add repeated facts, which §4 and §5 show drift when nothing checks them. This agrees with stage 3 §7's assessment and MotionLab's proportionate practice [Implementation]. It doesn't settle what Level 3 is for in general. It pays where a consumer needs per-atom identity that code can't supply: structural tracing, a Builder's configurable values, deterministic validation. All three are [Target] (§8).

## 7. When each form pays for itself

| Form | What only it carries (in the evidence) | What it tends to repeat | Who reads it today | Kept in step by |
|---|---|---|---|---|
| File-level intent | purpose, why | — | developers, AI | review (rarely changes) |
| Semantic section comments | the chosen grouping and boundaries | configuration id (also in the header) | developers, AI | review |
| Atomic comments | code-to-NL mapping (Validator), notes, catalog | names (Validator: code; React App: NL), numbers (React App: NL), configuration id | developers, AI | review; drift measured in §4 |
| NL documents | contracts, constraints, necessity, intent, the configuration's own sections | lists that duplicate runtime data, when they copy it (§5, `0be176b`) | developers, AI; the NL-first workflow | review |
| Structured data (registries) | runtime-owned meaning and declared reference edges | prose that restates governing text (§5) | the runtime | schema, digests, tests |
| Derived views | nothing of their own: a projection | — | developers, reviewers | regeneration |

Observations [Unresolved, supported by §3–§6]:
1. **An authored representation pays for itself when it carries knowledge no other source has, or when a consumer reads it mechanically.** Intent, grouping, constraints and the Validator's code-to-NL mapping meet the first condition. Registries meet the second.
2. **Repeating derivable or already-authored knowledge adds a synchronization obligation.** Where nothing checks it, the obligation is met inconsistently (§4.2).
3. **The project's own remedies are reference and derivation** (§5). Both reduce authored representation without losing knowledge.
4. **Reusable semantic knowledge moves facts out of instances** (§6.3). A rule known once about an API or tool replaces per-site annotations.
5. **Semantic detail and representation detail can differ.** The Validator applies the configuration model to 56 annotated files but represents their atoms at 4.4 per NL section. MotionLab applies the semantics with file-level and section comments. Neither practice says the semantic model stops at that level.

## 8. Consumers and the projections they need

The same knowledge, projected per consumer. Developer and AI rows describe current use; Validator, Builder and code-to-JSON rows are [Target].

| Consumer | Needs (reference script as example) | Best supplied by |
|---|---|---|
| Developer | purpose; meaningful sections; where it runs; what reads its output | authored intent and grouping; derived run order and producer link |
| AI assistant | boundaries, intent, constraints, reusable reasoning (for example `cpSync` semantics with its evidence) | authored intent and constraints; reusable knowledge; derived structure on demand |
| Validator [Target] | checkable constraints and the evidence to check them (stage 3 §8); observation kept apart from judgment | declared constraints; derived evidence; owned rules |
| Builder [Target] | configurable values, components and composition (#209 area 4: `cpSync`, `mkdirSync` as options; `node:fs` as a value) | derived atom structure; authored grouping and identity |
| Code-to-JSON [Target] | per-atom identity and grouping that survive edits | derived structure; authored grouping; an identity decision (stage 1–2 §8) |

Findings:
- **No single consumer needs everything, and none needs it in the same form** [Unresolved]. Annotating at the finest level any consumer could need would make every file carry the Builder's and code-to-JSON's requirements, which don't exist yet [Target].
- **Projections can come from one knowledge base without each being authored** [Unresolved]. The registry reference-edge pattern (stage 3 §6: declared type, derived instances, generic mechanics, owner's judgment) and the regenerated report examples are existing cases of one authored source with derived views.
- **Per-atom identity is the one need that code alone may not supply** [Unresolved]. It ties Level 3 to the bounded identity decision already sequenced in stage 1–2 §8, not to comment density.

## 9. Where further investigation or a decision is warranted

Draft-Assumptions; investigation outputs, not approved changes.

1. **Atomic-comment fields by knowledge source.** Which fields carry knowledge with no other source (Validator: the NL mapping, notes, spec references; React App: catalog, notes) and which repeat another representation. Whether the repeated ones should be authored, referenced or derived is a CCPP decision for its owner. Uses §4.
2. **React App section-number drift.** 59 renumbered and 66 missing section numbers under this method (§4.2). For the React App's owner: a synchronization finding, not a retrofit authorization. A first step would be confirming the method's matches by hand.
3. **Where the code-to-NL link lives.** On the code side (today), on the NL side (the NL entry naming its code identifier, as Validator headings partly do), or derived by a declared name match. The answer differs between the two repositories' granularity choices. Feeds the bounded identity decision.
4. **Who decides the level, and whether levels can mix deterministically.** The proposed `code-file` addressing profile already says "at a declared granularity" (#209 sources). A declared level per file or configuration could make mixing deterministic. That is a question for the profile's owner (#128), not a requirement.
5. **Reusable semantic knowledge.** Where knowledge such as API and tool contracts (`node:fs`, npm lifecycle, Vite `public/`) would be owned, and how it carries its evidence and version scope (§6.3). Relates to stage 3 §9 question 4 (necessity).
6. **Projections from one source.** Whether consumer views (§8) can be derived from one knowledge base, following the registry-edge and report-example pattern. A study question for stage 5 (deterministic reasoning) and the code-to-JSON target.

Not warranted: new annotation requirements, a representation schema, code-to-JSON, retrofitting comments in any consumer, or a change to the MediaPipe script.

## 10. Not covered

- **Parsing.** No JavaScript or TypeScript parser was used. Declarations are matched by line pattern; JSX parentage was not measured.
- **Matching precision.** React App name matching is a substring match against NL atom entries and headings. It can miss renamed atoms and can match a name in more than one entry. §4.2's counts are bounded by that.
- **Cost in time.** Maintenance cost is shown by synchronization commits and measured drift, not by effort.
- **MotionLab beyond the reference script.** Its other files' granularity was not measured.
- **Doc engine.** Two atomic comments in the React App's `calculogic-doc-engine/` are outside `src/` and `scripts/` and were excluded, consistent with stage 1–2.
- **Conformance.** No representation is assessed as conforming or not to CCPP.

## 11. Verification

Commands run from each repository root at the revisions in §1.

**Absence of comment readers (Validator).** Lines in `.mjs` files that mention a header field outside a comment:

```bash
grep -rnE "Source NL|Concern File|Configuration:" --include=*.mjs . | grep -v node_modules | grep -vE ":\s*(\*|//|/\*)"
```

Output: none.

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
| Section number exists in the configuration's NL document | 211 | 94 |
| Section number missing | 0 | 66 |
| No NL document found for the `cfg-id` | 0 | 0 |
| Distinct sections referenced | 48 | 151 |
| Name found in an NL entry or heading | 27, all with the same number | 107: 48 same number, 59 different |

**Drift example (React App).** Read directly: `src/app.logic.ts` line 17 and `doc/nl-config/cfg-appFrame.md` lines 104–114.

**History (Validator).** `git show --stat` for `0be176b`, `cc3b904`, `01f1b0c`; commit subjects for `0476342`, `be83bf3`.

**Repository checks.** The results of `npm test`, `npm run validate:tree` and `npm run validate:naming` are recorded in the PR.
