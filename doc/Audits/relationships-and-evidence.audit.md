# Relationships and Evidence Audit: how relationships are expressed, established and owned today

## Summary

This is the second report of the investigation in calculogic-validator#209. It covers stage 3, relationships and evidence, and builds on the stage 1–2 audit (`semantic-organization-foundations.audit.md`, PR #210).

It examines relationships along eight independent dimensions: participants, meaning, direction, necessity, evidence, authority, scope and representation. These are **investigation lenses, not schema fields or a taxonomy**. It starts from what exists:
- the NL skeleton's relationship sections
- the evidence for configuration membership
- concrete cross-file examples, where an authored statement can be compared with relationships recovered from code
- one typed relationship model that is already implemented (registry reference edges)
- the MediaPipe script, the bounded reference scenario in #209

**Status:**
- **Audit snapshot.** It changes no convention document, registry, runtime behavior, report shape or consumer repository.
- **Findings** are Informative.
- **Questions and candidate slices** (§9) are Draft-Assumptions (`DocumentContentClassificationConvention-V1.md`). None is a proposed relationship taxonomy, identity contract, registry or grammar.

**Main results:**
- Configurations already state many relationship meanings in natural language: mounting, anchor provision and consumption, data flow, dependency direction, negative dependencies, complete importer lists, delegated ownership and deferral (§3).
- Membership is declared through three carriers. A header declares membership; the Assembly section also lists participants. A missing header means membership isn't declared through that carrier, not that the file is outside the configuration (§4).
- Where an authored statement can be compared with the direct import graph, the comparison is informative in both directions (§5):
  - one document's dependency section agrees with the observed direct imports, including a negative claim and a complete importer list
  - one constraint can't be checked because a term in it is undefined
  - one cross-configuration relationship agrees with the import, but the CCPP NL section identifier of its endpoint differs between NL (`[3.3.2]`) and code (`[3.3]`): NL-to-code synchronization drift
- The Validator already has a typed, declared relationship model for one domain: registry reference edges. The relationship type is declared, its individual instances are derived deterministically from the payload, its meaning stays with the owning slice, and suite core "never infers a relationship from shapes, names or validation code". It also keeps observation apart from judgment: "An unresolved reference is a fact about the data, not a verdict" (§6).
- The reference scenario's relationships rest on different kinds of evidence: language semantics, tool declarations, package provenance, path conventions and declared intent. What differs between them is the knowledge needed to discover each one (§7).
- The main design question is not which relationship types exist. It is which knowledge should be made explicit once (meanings, interpretation rules, constraints), so that individual relationships can be recovered wherever that knowledge applies, instead of authoring every fact (§8).

## 1. Sources, revisions and method

| Source | Revision | Use |
|---|---|---|
| Validator `General-NL-Skeletons.md`, `CCS.md` | `bee8c3a` | Canonical relationship sections |
| Validator `CCPP.md` | `bee8c3a` | Canonical for NL section identifiers in comments and their synchronization |
| `doc/ValidatorSpecs/suite-owned/registry-lifecycle-builtin-custom.spec.md` §12.11, `doc/Audits/registry-reference-edges.audit.md` | `bee8c3a` | Canonical reference-edge contract, and its audit |
| `doc/ValidatorSpecs/structural-addressing-shared-contract.spec.md` §8, §9 | `bee8c3a` | Canonical for relationship identity and NL↔Code checks |
| Validator `nl-config/*.md` and source files | `bee8c3a` | Evidence of practice |
| HCAToolkit/Calculogic_React_App `doc/nl-config/`, `doc/nl-shell/`, `src/` | `d955ca3` | Evidence of practice |
| HCAToolkit/calculogic-motionlab `scripts/sync-mediapipe-wasm.mjs`, `package.json`, `src/perception/providers/mediapipe/visionRuntime.ts` | `0c15bfe` | Reference scenario |

Classifications follow the stage 1–2 audit: [Convention], [Implementation], [Owner], [Unresolved], [Target]. Evidence kinds follow #209 distinction 2: syntactic, language-semantic, convention-derived, developer-declared, inferred.

**Import graph.** §5 uses a graph of relative ES module imports (`import … from`, `export … from`, bare `import`, literal `import()`) over the Validator's `.mjs` files. It is built with a bounded regular expression and path normalization. That makes it **syntactic evidence with path resolution**, not binding resolution: it shows that a file imports another, not which bindings it uses. Its conclusions are bounded to **direct relative imports** within the inspected directories. It does not see transitive dependencies, dynamically computed module paths, package imports, runtime injection or relationships that aren't imports. Of 1,151 relative imports in 373 files (tests included), 2 point outside the `.mjs` set, to JSON files. The script is in §11.

## 2. The eight lenses

| Lens | Question |
|---|---|
| Participants | What entities are related: configurations, atoms, files, registries, entries, packages, tools? |
| Meaning | What does the relationship express? |
| Direction | Directional or reciprocal? |
| Necessity | Required, compatible or recommended (#209 distinction 4)? |
| Evidence | How is it established (#209 distinction 2)? |
| Authority | Who decides its meaning and its validity? |
| Scope | Within a configuration, a slice, a project, a repository or an ecosystem? |
| Representation | Where and how is it expressed today? |

## 3. Relationship expression in the NL skeleton

### 3.1 The template [Convention]

| Section | Template text | What it relates |
|---|---|---|
| §1.3 | "It interacts with other configurations by […]" | Configuration to configuration |
| §2.3 Dependencies | "UI libs / Routing / Shared hooks / utilities" | Configuration to libraries, routing and shared code |
| §3.0 Dependencies & Hierarchy Notes | "Requires parent layout / Requires context" | Configuration to parent structure and context |
| §6.3 Shared / Global Reference | "IDs / doc links / anchors used elsewhere"; dependence on project-global Knowledge atoms | Configuration to shared identifiers and global atoms |
| §9.3 Integration | "How the parent passes props/context. How the parent uses this configuration" | Configuration to its parent |

All five are natural-language fields. None has a fixed vocabulary.

### 3.2 Practice [Implementation]

Relationship meanings found in these sections across the 20 configuration and shell documents:

| Meaning | Example (document, section) |
|---|---|
| Mounting / hosting | "Mounted by shell-spaHost within the root application container; provides mount slot for cfg-buildSurface" (`cfg-appFrame` §9.3) |
| Import by a parent at an atom | "Imported by cfg-appFrame via its `[3.3.2]` Build Tab Mount primitive" (`cfg-buildSurface` §9.3) |
| Anchor provision / consumption | "Owns all `builder-*` anchors consumed by downstream concerns"; "Requires anchors from cfg-appFrame" (`cfg-buildSurface` §3.0) |
| Data flow | "publishes selected concern id to cfg-appFrame for tab swapping" (`shell-globalHeader` §9.3) |
| File dependency, with reuse intent | "`src/core/validator-report-meta.logic.mjs` … These are reused; they are not reimplemented" (`cfg-registryLifecycle` §2.3) |
| Dependency direction | "Dependency direction is suite lifecycle → slice inventory declarations. Slices never import lifecycle internals" (`cfg-registryLifecycle` §2.3) |
| Negative dependency | "No dependency on Naming, Tree or Structural Addressing" (`cfg-linguisticFoundation` §2.3) |
| Complete set of importers | "Its only importers are Naming's token lexical-identity projection (5.2.5) and suite core's run selection (5.2.7) … and Tree's lexical-identity evidence module" (same) |
| Delegated ownership, across repositories | "Owned by the tool. See §2.3 of the report-capture contract" (`cfg-reportCapture` §2.3) |
| Deferral to another boundary | "Defers doc-id semantics … to the header docs pack/provider boundary" (`shell-globalHeader` §6.3) |
| Alignment with an external artifact | "Aligns with root `README.md` prerequisite messaging and root `package.json` engine constraints" (`shell-devcontainerBaseline` §1.3) |
| Exclusion, with issue references | §1.3 used as "Out of scope", listing what belongs to other slices and issues (`cfg-linguisticFoundation`, `cfg-registryLifecycle`) |

Assessment:
- The documents express far more relationship meanings than the template's prompts suggest. Several kinds have no template prompt: negative dependencies, complete importer sets, delegated ownership, deferral and exclusion.
- The two Validator documents that follow the skeleton use §1.3 for "Out of scope" instead of "Interactions". Three contract-style documents use §2.3 for unrelated content ("Role registry metadata", "Initial advisory heuristics", "Validator set"), and two React App documents do the same ("Filename contract", "Installation record"). A section number therefore doesn't reliably identify a relationship section. This adds to the template-compliance question recorded in the stage 1–2 audit (§4.2) [Unresolved].
- Some statements are checkable against code and some aren't (§5). The skeleton doesn't distinguish the two.
- Some statements describe current implementation ("Its only importers are …"), and some state an intended constraint ("No dependency on …", "Slices never import …"). The wording doesn't always say which. An absent edge in the graph and a prohibition are different kinds of knowledge [Unresolved].
- Necessity is already expressed in prose, for example "Requires anchors from cfg-appFrame" (`cfg-buildSurface` §3.0) and "Requires an element with id `root`" (`shell-spaHost` §3.0), following the template's "Requires parent layout / Requires context". What doesn't exist is a dedicated, typed way to state it.

## 4. Membership

### 4.1 Three carriers

| Carrier | Example | What it answers | Evidence kind |
|---|---|---|---|
| Code header `Configuration: cfg-…` | `src/core/registry-lifecycle/*.mjs` | This file belongs to this configuration | Developer-declared, machine-readable |
| Atomic comment prefix `[n.n] cfg-… · Type · "Title"` | `// [6.1] cfg-registryLifecycle · Container · "Naming registry inventory"` | This atom belongs to this configuration, at this NL section | Developer-declared, machine-readable |
| NL §9 Assembly | `cfg-registryLifecycle` §9.1 file list | Which files make up or take part in the configuration | Developer-declared, prose and code blocks |

### 4.2 How the carriers compare [Implementation]

- In the Validator, the files with a configuration header and the files with atomic comments are the same 56 (stage 1–2 audit §10). Neither carrier contradicts the other.
- For both configurations checked, every header file is listed in the Assembly.
- The Assembly lists more than the members:
  - `cfg-registryLifecycle` lists 47 files, 41 of them headed for it. The other six are two hosts (`bin/calculogic-validator-registry.host.mjs`, `scripts/registry-lifecycle.host.mjs`) and four slice and suite entry points (`naming/src/registries/registry-state.logic.mjs` as "Naming entry point (validateNamingRegistrySet)", and similar). None of the six carries any configuration header.
  - `cfg-linguisticFoundation` §9.3 names `src/core/config/validator-linguistic-profile.logic.mjs`, a file headed `cfg-validatorRunner`.
- Physical placement doesn't decide membership: the slice inventories under `naming/src/registries/` and `tree/src/registries/` are headed `cfg-registryLifecycle`.
- 252 of 308 Validator source files carry no configuration header. For them, membership is not declared through that carrier.

Assessment:
- The evidence comes in three strengths:

  | File | Evidence | What it establishes |
  |---|---|---|
  | Header and Assembly listing with an NL section number | e.g. `registry-lifecycle-canonical-digest.logic.mjs` | Explicitly declared membership |
  | Assembly listing with a role phrase, no header | e.g. `naming/src/registries/registry-state.logic.mjs` ("Naming entry point") | Declared participation. Whether it is also a member needs interpretation |
  | An import only | e.g. a Tree loader importing a lifecycle module | Dependency. Membership is not established by that evidence |

- A missing header establishes only that membership isn't declared through that carrier. It doesn't establish that the file is a participant rather than a member, or outside the configuration. Annotations record membership; they shouldn't define it [Unresolved].
- Hosts that compose a configuration carry no header at all, so their participation is recorded only on the configuration's side.
- Where membership is declared, it is declared, never inferred from folders. That fits #209's caution against heuristics. Whether undeclared files need declared membership is a granularity question (stage 4).

## 5. Authored statements against the import graph

### 5.1 `cfg-linguisticFoundation` §2.3: agrees with the observed direct imports

| Authored statement | Graph |
|---|---|
| Depends on `src/core/registry-entry-shape.logic.mjs` and `…/registry-lifecycle-canonical-digest.logic.mjs` | The configuration's 7 files directly import exactly these two files from outside it |
| "No dependency on Naming, Tree or Structural Addressing" | No direct relative import from those slices |
| "Its only importers are" Naming's projection, suite core's run selection and Tree's evidence module | The non-test importers are exactly `naming/src/naming-token-lexical-identity-projection.logic.mjs`, `src/core/config/validator-linguistic-profile.logic.mjs` and `tree/src/tree-lexical-identity-evidence.logic.mjs` |

This is agreement with the observed direct-import graph, not proof that no other dependency exists: transitive, dynamically resolved or non-import dependencies are outside what the graph measures (§1).

The positive dependencies duplicate what the graph already shows. The negative claim and the closed importer set say more. The graph can show that they hold today, but it can't produce them: an absent edge describes current implementation, and a prohibition states intent. Whether "No dependency on …" is meant as a description or as an established constraint, the document doesn't say [Implementation; intent Unresolved].

### 5.2 `cfg-registryLifecycle` §2.3: not checkable as written

"Slices never import lifecycle internals; they receive resolved roots through wiring."

The graph shows slice files importing lifecycle modules. For example, the Tree loaders import `registry-lifecycle-canonical-digest.logic.mjs`, `registry-lifecycle-migration.logic.mjs` and `registry-lifecycle-baseline-comparison.logic.mjs`, and Naming wiring imports `registry-lifecycle-resolution.logic.mjs`. The configuration documents these modules as sections 5.2.2–5.2.24, but it doesn't define which of them are "internals" and which are a public surface. So the statement can be neither confirmed nor contradicted. **This audit does not report a violation.** It reports a constraint whose key term is undefined [Unresolved].

### 5.3 `cfg-buildSurface` §9.3 and `cfg-appFrame`: relationship agrees, endpoint section identifier differs

| | NL | Code |
|---|---|---|
| Relationship | "Imported by cfg-appFrame via its `[3.3.2]` Build Tab Mount primitive" | `src/App.tsx` imports `./tabs/BuildTab` (headed `cfg-buildSurface`) and renders `<BuildTab />` |
| The atom at the parent's end | `cfg-appFrame` NL: `[3.3.2] Primitive – "Build Tab Mount"` | `// [3.3] cfg-appFrame · Primitive · "Build Tab Mount"` |

The import confirms the relationship. The atom's title agrees in both representations, but its bracketed token doesn't (`[3.3.2]` against `[3.3]`).

These tokens are **CCPP NL section identifiers**, not structural addresses: CCPP keeps "NL section IDs authoritative for CCPP synchronization" and treats structural addresses as "optional draft-aligned metadata, not as a replacement for NL section IDs" [Convention]. The discrepancy is therefore **NL-to-code marker synchronization drift**, which falls under CCPP. It is not evidence about how the proposed structural-addressing profiles would behave. As a conceptual parallel only: a relationship that names its endpoint by a position-like token inherits that token's drift, which bears on what relationship endpoints should be (§9 item 3) [Implementation]. Which representation is right is not decided here.

Assessment of §5: relationships recovered from direct imports are reliable evidence for that one meaning ("uses"), within the graph's coverage. Authored statements earn their place where they say what the graph can't: intended boundaries, closed sets, why a dependency exists, and which atom a relationship attaches to. Positive dependency lists that only repeat imports can drift without anyone noticing, unless something checks them.

## 6. An existing typed relationship model: registry reference edges

Spec §12.11 makes same-slice registry references "declared, addressable and reportable". It is implemented, with per-edge conformance tests (`test/registry-lifecycle-references.test.mjs`) [Convention, Implementation].

| Lens | Registry reference edges |
|---|---|
| Participants | A source registry and a target registry of the same slice. Each reference joins a source entry to a keyed record of the target's `targetCollection` |
| Meaning | Slice-owned. Suite core "never decides what a category, role or meaning is" |
| Direction | Directional: the edge is declared on its source |
| Necessity | No declaration field: "There is no field pattern, cardinality or optionality … the slice's validation decides what an absent target means". The necessity lives in the slice's validation, an owned semantic rule. Today every edge is required; "No edge has an alternative target" (`registry-reference-edges.audit.md` §1) |
| Evidence | Mixed: the **edge** is developer-declared (`references: [{ edgeId, to, targetCollection }]`); each **reference** is derived by the slice's resolver from the source payload alone, deterministically ("The same payload always gives the same references") |
| Authority | Split. The slice declares edges and interprets fields. Suite core checks declarations and resolver output, forms addresses, joins and reports. The slice's validation decides validity, "never `trace`" |
| Observation and judgment | Each reference is `resolved` (the target entry exists) or `unresolved` (it doesn't). "An unresolved reference is a fact about the data, not a verdict"; validity is decided by the slice's validation and reported by `status`. An edge whose registries can't be evaluated is `unavailable`, which is not a reference state: "an unreadable target is never reported as a set of unresolved references". "Not emitted is not a state" |
| Scope | One slice. "Relationships between slices are cross-slice compatibility (§9.4, #61), not edges". Cross-slice interpretation is declared separately as `bridges` (`{ bridgeId, perspective, consumer }`) and `interprets` |
| Representation | Inventory declarations (Knowledge), resolver modules (Logic), `trace` output (Results) |

Four of its principles bear directly on #209:
1. **Declared type, derived instances.** The owning domain declares once what a kind of relationship means and how it is identified. The slice's resolver interprets authored data deterministically, and each instance is derived. Nothing is authored twice, and nothing is inferred heuristically.
2. **No inference by the generic layer.** "Suite core never reads a registry field to find a reference, never infers a relationship from shapes, names or validation code." Deriving instances deterministically doesn't require the generic layer to own their meaning.
3. **Observation is not judgment.** Whether evidence was found, not found, or couldn't be evaluated is reported separately from whether that makes anything invalid, and validity belongs to the owning policy.
4. **Designed against existing relationships.** "It is designed against the relationships that exist, not hypothetical ones", and further declarations are added only when "a real edge needs it".

The model is domain-specific: it relates registry entries, not configurations or code. Its states and schema are not generalized here. It shows a working pattern, not a candidate schema for configurations [Unresolved].

The addressing contract adds two related rules [Convention]:
- §8: relationship identity is explicit; matching addresses never establish one.
- §9: of four NL↔Code checks, "correspondence" asks whether "evidence show[s] they represent related constructs", and positional alignment "is evidence to investigate, never proof of correspondence". No comparison capability exists yet (§9.3).

## 7. Reference scenario: the MediaPipe script

`scripts/sync-mediapipe-wasm.mjs` in MotionLab, with the files it relates to. The decomposition into configurations stays the owner-inspired illustrative reading from #209. This section looks only at the relationships and their evidence.

| Relationship | Participants | Meaning | Evidence | Authority | Representation |
|---|---|---|---|---|---|
| Uses `cpSync`, `mkdirSync`, `join`, … | script → Node built-ins | dependency | Language-semantic (binding resolution); syntactic for the imports | Node | `import` declarations |
| `root` feeds `from` and `to`, which feed the copy | declarations in the script | data flow | Language-semantic | the code | bindings |
| `mkdirSync` runs before `cpSync` | `mkdirSync` → `cpSync` | ordering | Order is syntactic. Whether it is **required** depends on `cpSync`'s semantics, not on the code. Checked here on Node 22.23.5: `cpSync(src, dest, { recursive: true })` created a missing nested destination by itself, so in that version the ordering is not required. A documented API contract was not checked | `node:fs` semantics | statement order |
| Runs before `dev` and `build` | `package.json` → script | ownership of when it runs; required | Developer-declared in a manifest, with tool-defined meaning | npm lifecycle | `"predev"`, `"prebuild"`, `"sync-wasm"` |
| Copies from the installed package | script → `@mediapipe/tasks-vision` | dependency on a package's files | Recoverable by evaluating constant path expressions (`join(root, "node_modules", "@mediapipe", …)`); the package is declared in `package.json` (`1.3.0`) and resolved in `package-lock.json` (`tasks-vision-1.3.0.tgz`) | npm; the package layout | path literals, manifests |
| Produces what the runtime loads | script → `visionRuntime.ts` | producer and consumer through a served path | Recoverable by tool-aware analysis: two literals agree (`public/mediapipe-wasm` and `` `${BASE_URL}mediapipe-wasm` ``) under Vite's `public/` convention. Also declared in prose: "copied by `npm run sync-wasm`" | Vite; the developer | literals, comments; `.gitignore` entry |
| Both assets come from one package | wasm files ↔ `@mediapipe/tasks-vision` imports | intended shared origin | Indirect provenance: the script's source path, the application's imports of the same package, and the package and lockfile declarations | npm | manifests, source |
| The served wasm matches the loaded JavaScript runtime | `public/mediapipe-wasm` ↔ the bundled runtime | actual version coherence | **Not verified.** Stale generated files, an install without a sync, or `vite` run directly (the lifecycle hooks run only through `npm run dev` / `npm run build`) could break it | — | nothing |
| Coherence is required for compatibility | the two assets | necessity | Would need package or API contract evidence; not checked | MediaPipe | — |
| Error handling would complement it | script ↔ a validation step | recommendation | None: not in the code | the owner | #209 text only |

Assessment:
- One 13-line script involves several kinds of evidence: language semantics, syntax, tool declarations (npm lifecycle), package provenance, tool conventions (Vite `public/`), prose and, for some claims, none yet.
- Cross-file relationships aren't inherently undiscoverable. Several are recoverable by **tool-aware analysis**: knowledge of npm lifecycle scripts, of Vite's `public/` convention and of constant path evaluation. What separates them is the knowledge needed, not a fixed limit of discovery.
- Intended shared origin is supported by provenance evidence. Actual coherence of the files being served is a different claim, and nothing verifies it.
- Necessity can come from owned semantic knowledge, not only from the developer: the `mkdirSync` case shows that an API's semantics decide whether an ordering is required, and that the answer can be "not required".
- Within the file, almost everything except intent is recoverable from code. Annotating it would mostly repeat discoverable facts. That supports #209's proportionate-granularity position for files like this.
- The recommendation has no representation anywhere, which matches #209 distinction 4: it must never be confused with a requirement.

## 8. Synthesis by lens

| Lens | What the evidence shows |
|---|---|
| Participants | Relationships join configurations, atoms, files, registry entries, packages and tools. The skeleton's prompts cover only configuration-to-configuration and configuration-to-library |
| Meaning | Many meanings are used, none typed, outside registry edges. Meaning can come from language semantics, tool and API contracts, or owned domain rules, as well as from the developer |
| Direction | Usually implied by phrasing ("imported by", "publishes to"). Registry edges make it structural (declared on the source) |
| Necessity | Expressed in NL prose ("Requires …"), never in a typed form. Registry edges keep it in the owning slice's validation. In the reference scenario it depends on API and tool semantics (the `mkdirSync` ordering turned out not to be required) |
| Evidence | Direct imports are reliable for "uses" within their coverage. Closed sets, negative claims and boundaries need authoring when they are intended constraints. Cross-file relationships through tools and literals are discoverable with tool-aware knowledge |
| Authority | Registry edges split declaration, interpretation, mechanics and validity explicitly. NL statements have the configuration as their only authority. Tool-owned relationships (npm, Vite) have external authority |
| Scope | Same configuration, cross-configuration, cross-slice (bridges, compatibility), cross-repository (delegated ownership, pointers) and external tools all appear. Registry edges separate scopes on purpose |
| Representation | Prose sections, code headers, atomic comments, Assembly lists, registry declarations, manifests, literals and comments. None is canonical across all of them |

**Where relationship knowledge comes from.** An investigation interpretation, not a classification schema [Unresolved]:

| Knowledge source | Example |
|---|---|
| Directly derived from code | Imports, references, arguments, statement order |
| Derived using owned semantic rules (language semantics, API or tool contracts, conventions, domain rules) | Whether `cpSync` needs its destination to exist; that `predev` runs before `dev`; which registry entries a perspective references, through the slice's resolver |
| Explicit developer intent | Why synchronization belongs in this script; which atom a mount attaches to |
| Declared constraints, checked against derived evidence | "No dependency on Naming, Tree or Structural Addressing"; dependency direction; declared membership |
| Recommendations | A complementary validation step |

The aim is to minimize repeated reasoning, not comments: **make the knowledge needed to interpret software explicit once** (meanings, rules, constraints) **so that individual relationships can be derived wherever it applies**, instead of authoring each fact. Registry reference edges do this for registries: owned meaning and resolver, derived instances, generic mechanics, and judgment kept with the owner. Checking declared constraints against derived evidence is a [Target] capability. #209's area 7 fits the same pattern: an inferred grouping becomes authoritative only when it is declared, after which it need not be inferred again.

## 9. Where further investigation or a decision is warranted

Draft-Assumptions; investigation outputs, not approved changes.

1. **Membership versus participation.** What semantic membership is for files that carry no header, and whether the Assembly section should mark members and participants differently, without letting the annotation define membership. Uses §4. Relates to #192 Finding C.
2. **Checkable relationship statements.** Which statements in §2.3 and §9.3 describe current implementation and which state intended constraints, and what their terms mean (for example "internals" in §5.2). Needs stage 5 (deterministic reasoning) before any check is designed. Any check keeps observation (found, not found, not evaluable) apart from judgment, which belongs to the owning policy.
3. **Relationship endpoints.** What a cross-configuration relationship attaches to: a configuration id, an atom title, an NL section identifier. §5.3 shows NL section identifiers drifting between NL and code (a CCPP synchronization matter). Feeds the bounded identity decision.
4. **Necessity.** Where required, compatible and recommended are recorded, so that a recommendation never becomes an implicit requirement (#209 distinction 4). Prose already expresses necessity; there is no typed form. Some necessity may come from owned semantic knowledge (API and tool contracts) instead of per-instance declaration.
5. **Relationship sections in the template.** Whether the skeleton's prompts should cover the meanings practice already uses (§3.2), and how section reuse relates to template compliance. Belongs with the non-UI applicability question.
6. **The registry-edge pattern beyond registries.** Whether "declared type, derived instances, no generic inference, observation apart from judgment" generalizes to configuration relationships. A study question only.

Not warranted: a relationship taxonomy, a schema, new registries, or a checking capability.

## 10. Not covered

- Stage 4, representation granularity: which relationships each consumer needs represented, and at what level.
- Stage 5, deterministic reasoning and addressing: how a check of authored against derived relationships would work, and the `code-file` profile.
- Binding-level, transitive and dynamic dependency analysis: §5 uses direct relative imports only.
- TypeScript files in the React App and MotionLab, beyond the manual traces in §5.3 and §7.
- Cross-slice compatibility (#61), beyond noting that it is separate from reference edges.

## 11. Verification

Commands run from each repository root at the revisions in §1.

```bash
# Validator: relative-import graph over source and tests (script below)
python3 imports.py . src,naming,tree,structural-addressing,linguistic-foundation,bin,scripts,test graph.json
# → 373 files, 1151 relative imports; 2 targets outside the .mjs set (JSON files)
```

```python
# imports.py: relative ES module imports, resolved to repository paths
import re, os, sys, glob, json
root, dirs, out = sys.argv[1], sys.argv[2].split(','), sys.argv[3]
files = [os.path.normpath(f) for d in dirs for f in glob.glob(os.path.join(root, d, '**', '*.mjs'), recursive=True)]
rel = lambda f: os.path.relpath(f, root)
imp = re.compile(r'''(?:^|\n)\s*(?:import|export)\s[^;]*?from\s+['"]([^'"]+)['"]|(?:^|\n)\s*import\s+['"]([^'"]+)['"]|import\(\s*['"]([^'"]+)['"]\s*\)''')
cfg = re.compile(r'Configuration: (cfg-[A-Za-z]+)')
G, C = {}, {}
for f in files:
    s = open(f).read(); m = cfg.search(s); C[rel(f)] = m.group(1) if m else None
    G[rel(f)] = [rel(os.path.normpath(os.path.join(os.path.dirname(f), t)))
                 for t in (a or b or c for a, b, c in imp.findall(s)) if t.startswith('.')]
json.dump({'G': G, 'C': C}, open(out, 'w'))
```

From `graph.json`:
- §5.1: the imports of the files headed `cfg-linguisticFoundation` that leave the configuration, and the files outside `test/` and `*/test/` that import them.
- §5.2: the files outside `test/` that import files headed `cfg-registryLifecycle` from outside it.
- §4.2: Assembly paths were taken from §9 of each NL document and compared with the header map `C`.

```bash
# React App (§5.3)
grep -n 'BuildTab\|\[3\.[0-9.]*\]' src/App.tsx
grep -n '3\.3\.2' doc/nl-config/cfg-appFrame.md
head -6 src/tabs/BuildTab.tsx
```

```bash
# MotionLab (§7)
grep -nE 'sync-wasm|predev|prebuild|tasks-vision|"dev"|"build"' package.json
grep -rn 'mediapipe-wasm' src .gitignore
node -e "const p=require('./package-lock.json').packages['node_modules/@mediapipe/tasks-vision'];console.log(p.version,p.resolved)"
```

```bash
# cpSync and a missing destination (Node 22.23.5), in a scratch directory
mkdir -p t/src/sub && echo x > t/src/sub/a.wasm
node -e "const fs=require('fs');fs.cpSync('t/src','t/out/deep/dir',{recursive:true});console.log(fs.readdirSync('t/out/deep/dir/sub'))"
# → [ 'a.wasm' ]: the nested destination was created by cpSync
```

Quoted text was checked against the files at the listed revisions. Revised after review: CCPP NL section identifiers (§5.3), knowledge sources (§8), membership evidence (§4), MediaPipe evidence and the `cpSync` check (§7), import-graph coverage (§1, §5.1), and observation versus judgment (§6).
