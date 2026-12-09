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
- Membership has three carriers that answer different questions. Code headers give membership. The Assembly section mixes members with participants that belong elsewhere or to no declared configuration (§4).
- Where an authored statement can be compared with the import graph, the comparison is informative in both directions (§5):
  - one document's dependency section matches the graph exactly, including a negative claim and a complete importer list
  - one constraint can't be checked because a term in it is undefined
  - one cross-configuration relationship matches the import but names an atomic address that differs from the code's
- The Validator already has a typed, declared relationship model for one domain: registry reference edges. The relationship type is declared, its individual instances are derived deterministically from the payload, its meaning stays with the owning slice, and suite core "never infers a relationship from shapes, names or validation code" (§6). It is the closest existing answer to the question of authored versus discoverable relationships.
- The reference scenario holds relationships with five different kinds of evidence, from import resolution to nothing at all (§7).
- The main design question is not which relationship types exist. It is which facts should be authored once, which should be derived each time, and which authored statements should be checkable against derived ones (§8).

## 1. Sources, revisions and method

| Source | Revision | Use |
|---|---|---|
| Validator `General-NL-Skeletons.md`, `CCS.md` | `bee8c3a` | Canonical relationship sections |
| `doc/ValidatorSpecs/suite-owned/registry-lifecycle-builtin-custom.spec.md` §12.11, `doc/Audits/registry-reference-edges.audit.md` | `bee8c3a` | Canonical reference-edge contract, and its audit |
| `doc/ValidatorSpecs/structural-addressing-shared-contract.spec.md` §8, §9 | `bee8c3a` | Canonical for relationship identity and NL↔Code checks |
| Validator `nl-config/*.md` and source files | `bee8c3a` | Evidence of practice |
| HCAToolkit/Calculogic_React_App `doc/nl-config/`, `doc/nl-shell/`, `src/` | `d955ca3` | Evidence of practice |
| HCAToolkit/calculogic-motionlab `scripts/sync-mediapipe-wasm.mjs`, `package.json`, `src/perception/providers/mediapipe/visionRuntime.ts` | `0c15bfe` | Reference scenario |

Classifications follow the stage 1–2 audit: [Convention], [Implementation], [Owner], [Unresolved], [Target]. Evidence kinds follow #209 distinction 2: syntactic, language-semantic, convention-derived, developer-declared, inferred.

**Import graph.** §5 uses a graph of relative ES module imports (`import … from`, `export … from`, bare `import`, literal `import()`) over the Validator's `.mjs` files. It is built with a bounded regular expression and path normalization. That makes it **syntactic evidence with path resolution**, not binding resolution: it shows that a file imports another, not which bindings it uses. Of 1,151 relative imports in 373 files (tests included), 2 point outside the `.mjs` set, to JSON files. The script is in §11.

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
- 252 of 308 Validator source files carry no configuration header. For them, membership in any configuration is not declared.

Assessment:
- The Assembly mixes two relationships: **membership** (the file is part of the configuration; the annotation is an NL section number) and **participation** (the file calls, hosts or is called by the configuration; the annotation is a role phrase such as "Naming entry point"). The difference is readable to a person but not marked [Unresolved].
- Hosts that compose a configuration carry no header at all. That matches the stage 1–2 finding that a host can assemble a configuration without being one of its atoms, but it also means participation is recorded only on the configuration's side.
- Membership is declared where it is declared at all, and never inferred from folders. That fits #209's caution against heuristics. Whether undeclared files need membership is a granularity question (stage 4).

## 5. Authored statements against the import graph

### 5.1 `cfg-linguisticFoundation` §2.3: matches exactly

| Authored statement | Graph |
|---|---|
| Depends on `src/core/registry-entry-shape.logic.mjs` and `…/registry-lifecycle-canonical-digest.logic.mjs` | The configuration's 7 files import exactly these two files from outside it |
| "No dependency on Naming, Tree or Structural Addressing" | No import from those slices |
| "Its only importers are" Naming's projection, suite core's run selection and Tree's evidence module | The non-test importers are exactly `naming/src/naming-token-lexical-identity-projection.logic.mjs`, `src/core/config/validator-linguistic-profile.logic.mjs` and `tree/src/tree-lexical-identity-evidence.logic.mjs` |

The positive dependencies duplicate what the graph already shows. The negative claim and the closed importer set say more: they state intended boundaries. The graph can check them but can't produce them, because absence in the graph is not intent [Implementation].

### 5.2 `cfg-registryLifecycle` §2.3: not checkable as written

"Slices never import lifecycle internals; they receive resolved roots through wiring."

The graph shows slice files importing lifecycle modules. For example, the Tree loaders import `registry-lifecycle-canonical-digest.logic.mjs`, `registry-lifecycle-migration.logic.mjs` and `registry-lifecycle-baseline-comparison.logic.mjs`, and Naming wiring imports `registry-lifecycle-resolution.logic.mjs`. The configuration documents these modules as sections 5.2.2–5.2.24, but it doesn't define which of them are "internals" and which are a public surface. So the statement can be neither confirmed nor contradicted. **This audit does not report a violation.** It reports a constraint whose key term is undefined [Unresolved].

### 5.3 `cfg-buildSurface` §9.3 and `cfg-appFrame`: relationship matches, endpoint address differs

| | NL | Code |
|---|---|---|
| Relationship | "Imported by cfg-appFrame via its `[3.3.2]` Build Tab Mount primitive" | `src/App.tsx` imports `./tabs/BuildTab` (headed `cfg-buildSurface`) and renders `<BuildTab />` |
| The atom at the parent's end | `cfg-appFrame` NL: `[3.3.2] Primitive – "Build Tab Mount"` | `// [3.3] cfg-appFrame · Primitive · "Build Tab Mount"` |

The import confirms the relationship. The atom's title agrees in both representations, but its address doesn't (`3.3.2` against `3.3`). A relationship anchored on an address inherits that address's drift. The addressing contract already says an address "is a position, not an identity" (§4.1) and that "matching addresses never establish a relationship" (§8). This example shows the converse: a mismatching address doesn't disprove one [Implementation]. Which representation is right is not decided here.

Assessment of §5: relationships recovered from imports are reliable evidence for that one meaning ("uses"). Authored statements earn their place where they say what the graph can't: boundaries, intent, closed sets, why a dependency exists, and which atom a relationship attaches to. Positive dependency lists that only repeat imports can drift without anyone noticing, unless something checks them.

## 6. An existing typed relationship model: registry reference edges

Spec §12.11 makes same-slice registry references "declared, addressable and reportable". It is implemented, with per-edge conformance tests (`test/registry-lifecycle-references.test.mjs`) [Convention, Implementation].

| Lens | Registry reference edges |
|---|---|
| Participants | A source registry and a target registry of the same slice. Each reference joins a source entry to a keyed record of the target's `targetCollection` |
| Meaning | Slice-owned. Suite core "never decides what a category, role or meaning is" |
| Direction | Directional: the edge is declared on its source |
| Necessity | Not declared: "There is no field pattern, cardinality or optionality … the slice's validation decides what an absent target means". Today every edge is required; "No edge has an alternative target" (`registry-reference-edges.audit.md` §1) |
| Evidence | Mixed: the **edge** is developer-declared (`references: [{ edgeId, to, targetCollection }]`); each **reference** is derived by the slice's resolver from the source payload alone, deterministically ("The same payload always gives the same references") |
| Authority | Split. The slice declares edges and interprets fields. Suite core checks declarations and resolver output, forms addresses, joins and reports. The slice's validation decides validity, "never `trace`" |
| Scope | One slice. "Relationships between slices are cross-slice compatibility (§9.4, #61), not edges". Cross-slice interpretation is declared separately as `bridges` (`{ bridgeId, perspective, consumer }`) and `interprets` |
| Representation | Inventory declarations (Knowledge), resolver modules (Logic), `trace` output (Results) |

Three of its principles bear directly on #209:
1. **Declared type, derived instances.** The developer declares once that a kind of relationship exists. Each instance is computed. Nothing is authored twice, and nothing is inferred heuristically.
2. **No inference by the generic layer.** "Suite core never reads a registry field to find a reference, never infers a relationship from shapes, names or validation code."
3. **Designed against existing relationships.** "It is designed against the relationships that exist, not hypothetical ones", and necessity is left out until "a real edge needs it".

The model is domain-specific: it relates registry entries, not configurations or code. It shows a working pattern. It isn't a candidate schema for configurations [Unresolved].

The addressing contract adds two related rules [Convention]:
- §8: relationship identity is explicit; matching addresses never establish one.
- §9: of four NL↔Code checks, "correspondence" asks whether "evidence show[s] they represent related constructs", and positional alignment "is evidence to investigate, never proof of correspondence". No comparison capability exists yet (§9.3).

## 7. Reference scenario: the MediaPipe script

`scripts/sync-mediapipe-wasm.mjs` in MotionLab, with the files it relates to. The decomposition into configurations stays the owner-inspired illustrative reading from #209. This section looks only at the relationships and their evidence.

| Relationship | Participants | Meaning | Evidence | Authority | Representation |
|---|---|---|---|---|---|
| Uses `cpSync`, `mkdirSync`, `join`, … | script → Node built-ins | dependency | Language-semantic (binding resolution); syntactic for the imports | Node | `import` declarations |
| `root` feeds `from` and `to`, which feed the copy | declarations in the script | data flow | Language-semantic | the code | bindings |
| The destination exists before copying | `mkdirSync` → `cpSync` | ordering | Order is syntactic. That it is **required** is API knowledge, not visible in the code | `node:fs` semantics | statement order |
| Runs before `dev` and `build` | `package.json` → script | ownership of when it runs; required | Developer-declared in a manifest, with tool-defined meaning | npm lifecycle | `"predev"`, `"prebuild"`, `"sync-wasm"` |
| Copies from the installed package | script → `@mediapipe/tasks-vision` (`1.3.0`) | dependency on a package's files | Only by evaluating string constants (`join(root, "node_modules", "@mediapipe", …)`); the package itself is declared in `package.json` | npm; the package layout | path literals |
| Produces what the runtime loads | script → `visionRuntime.ts` | producer and consumer through a served path | Convention-derived at best: two literals agree (`public/mediapipe-wasm` and `` `${BASE_URL}mediapipe-wasm` ``) under Vite's `public/` convention. Developer-declared in prose only: "copied by `npm run sync-wasm`" | Vite; the developer | comments, literals; `.gitignore` entry |
| The copied runtime matches the JavaScript API | wasm files ↔ `@mediapipe/tasks-vision` imports | version coherence; required | **None.** It holds because both come from one installed package | implicit | nothing |
| Error handling would complement it | script ↔ a validation step | recommendation | None: not in the code | the owner | #209 text only |

Assessment:
- One 13-line script involves five kinds of evidence: language-semantic, syntactic, manifest-declared, convention-derived and none.
- The relationships that matter most across files (when it runs, what it produces for whom, version coherence) are the least discoverable. Only the first is declared in a machine-readable form, and that is in the tool's format, not Calculogic's.
- Within the file, almost everything except intent and necessity is recoverable from code. Annotating it would mostly repeat discoverable facts. That supports #209's proportionate-granularity position for files like this.
- The recommendation has no representation anywhere, which matches #209 distinction 4: it must never be confused with a requirement.

## 8. Synthesis by lens

| Lens | What the evidence shows |
|---|---|
| Participants | Relationships join configurations, atoms, files, registry entries, packages and tools. The skeleton's prompts cover only configuration-to-configuration and configuration-to-library |
| Meaning | Many meanings are used, none typed, outside registry edges. Meaning is the dimension least recoverable from code |
| Direction | Usually implied by phrasing ("imported by", "publishes to"). Registry edges make it structural (declared on the source) |
| Necessity | Never declared in NL. Registry edges deliberately leave it out. In the reference scenario, the required relationships (ordering, version coherence, lifecycle hooks) are visible only partly or not at all |
| Evidence | Imports are reliable for "uses". Closed sets, negative claims and boundaries need authoring. Cross-file relationships through literals or tools are weakly discoverable |
| Authority | Registry edges split declaration, interpretation, mechanics and validity explicitly. NL statements have the configuration as their only authority. Tool-owned relationships (npm, Vite) have external authority |
| Scope | Same configuration, cross-configuration, cross-slice (bridges, compatibility), cross-repository (delegated ownership, pointers) and external tools all appear. Registry edges separate scopes on purpose |
| Representation | Prose sections, code headers, atomic comments, Assembly lists, registry declarations, manifests, literals and comments. None is canonical across all of them |

**Authored versus discoverable.** The evidence suggests three groups, as an interpretation [Unresolved]:
1. **Derive, don't author:** facts recoverable from code with language-level evidence, such as imports and bindings. Authoring them duplicates the code and can drift.
2. **Author once, check against derived evidence:** intent that constrains discoverable facts, such as negative dependencies, closed importer sets, dependency direction and membership. Authoring is needed, and derived evidence can confirm or contradict it, as §5.1 shows. The checking is a [Target] capability.
3. **Author, not checkable:** meaning, necessity, recommendations, why a relationship exists. Only declaration can supply them.

Registry reference edges combine groups 1 and 2: authored type, derived instances. #209's area 7 (inferred evidence that becomes a declared decision, recorded once) fits group 2: an inferred grouping becomes authoritative only when it is declared.

## 9. Where further investigation or a decision is warranted

Draft-Assumptions; investigation outputs, not approved changes.

1. **Membership versus participation.** Whether the Assembly section should mark the difference, and whether hosts and entry points should declare their participation. Uses §4. Relates to #192 Finding C.
2. **Checkable relationship statements.** Which statements in §2.3 and §9.3 are meant to be checked against code, and what their terms mean (for example "internals" in §5.2). Needs stage 5 (deterministic reasoning) before any check is designed.
3. **Relationship endpoints.** What a cross-configuration relationship attaches to: a configuration id, an atom title, an atom address. §5.3 shows that addresses drift. Feeds the bounded identity decision.
4. **Necessity.** Where required, compatible and recommended are recorded, if anywhere, so that a recommendation never becomes an implicit requirement (#209 distinction 4). No current mechanism records necessity.
5. **Relationship sections in the template.** Whether the skeleton's prompts should cover the meanings practice already uses (§3.2), and how section reuse relates to template compliance. Belongs with the non-UI applicability question.
6. **The registry-edge pattern beyond registries.** Whether "declared type, derived instances, no generic inference" generalizes to configuration relationships. A study question only.

Not warranted: a relationship taxonomy, a schema, new registries, or a checking capability.

## 10. Not covered

- Stage 4, representation granularity: which relationships each consumer needs represented, and at what level.
- Stage 5, deterministic reasoning and addressing: how a check of authored against derived relationships would work, and the `code-file` profile.
- Binding-level analysis: §5 uses file-level imports only.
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
grep -nE 'sync-wasm|predev|prebuild|tasks-vision' package.json
grep -rn 'mediapipe-wasm' src .gitignore
```

Quoted text was checked against the files at the listed revisions.
