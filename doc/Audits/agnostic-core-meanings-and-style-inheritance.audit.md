# Agnostic Core Meanings and Style Inheritance Audit

## Summary

This is the decision record for calculogic-validator#197, under #192. It asks whether the five agnostic core meanings and the category-role perspective still represent `logic`, `results` and the concern-style roles after the role clarifications in #198 (`logic`), #199 (`results`) and #200 (`host`, `wiring`).

**Status:**
- **Audit snapshot.** It changes no convention document, registry, runtime behavior, finding, report shape or consumer repository.
- **Findings** are Informative.
- **Recommendations** are Draft-Assumptions (`DocumentContentClassificationConvention-V1.md`). Each needs an owner decision and its own bounded slice.

**Recommended outcome: keep the five meanings and every role's meaning list unchanged; refine three meaning definitions and record the overlay rules.**
- Computation fits within `behavior`. The registry already treats transformation as `behavior` (`mapper`).
- `results` keeps `output` alone. Output preparation and output presentation are both delivery of derived information. `presentation` stays the treatment layer that style roles add.
- The style-role inheritance model is kept. With `results` unchanged, the `results-style` overlay still adds a meaning its base lacks.
- `host` and `wiring` sharing `structure` is not a gap. Their distinction lives at the role level.

**Principle applied** (independent review of #200): a meaning is split or added only for reasoning value, not because two roles can be told apart. The meaning layer is not meant to repeat the role vocabulary.

## 1. Sources and authority

| Source | Authority in this audit |
|---|---|
| `FileNamingMasterList-V1_1.md`, Role Semantics Definitions | Semantic authority for role meaning |
| `naming/src/registries/_builtin/agnostic-core-meanings.registry.json` | The only place the five meanings are defined. No governing document describes them (§5) |
| `naming/src/registries/_builtin/category-role-perspective.registry.json` | Role-to-meaning assignments, and the `inheritsFrom`, `baseMeanings` and `overlayMeanings` model |
| `naming/src/registries/_builtin/roles.registry.json` | Runtime-carried role definition summaries |
| `naming/src/registries/registry-state.logic.mjs`, `naming-registry-references.logic.mjs` | What the loader enforces |
| Tree and Naming runtime modules named in §4 | Downstream consumers |
| `doc/Audits/cross-consumer-role-semantics.audit.md` and its review on #193 | Evidence that opened this question |
| Calculogic React App (`d955ca3`), MotionLab | Consumer evidence only |

All registry facts are at `681dc4c` (main after #200).

## 2. Current state

### 2.1 Meanings

| Meaning | Registry definition |
|---|---|
| `structure` | Composition, arrangement, and assembly of parts into a coherent whole. |
| `behavior` | Actions, responses, decisions, state, and change over time. |
| `reference` | Declarative meaning, static knowledge, reusable facts, or domain reference content. |
| `output` | Consumer-ready result shaping. |
| `presentation` | How information, capabilities, or deliverables are surfaced, arranged, formatted, or made usable. |

### 2.2 Assignments relevant to #197

| Role | Meanings | Notes |
|---|---|---|
| `logic` | `behavior` | |
| `results` | `output` | |
| `build` | `structure` | |
| `build-style` | `structure`, `presentation` | `inheritsFrom: build`, base `[structure]`, overlay `[presentation]` |
| `results-style` | `output`, `presentation` | `inheritsFrom: results`, base `[output]`, overlay `[presentation]` |
| `host`, `wiring`, `boundary` | `structure` | |
| `mapper` | `behavior`, `output` | Role for transforming one shape into another |
| `cli` | `behavior`, `presentation` | Command orchestration and console surfacing |
| `dto` | `output`, `structure` | |
| `view` (deprecated) | `presentation` | Pre-split role that rendered |

### 2.3 Overlay rules: implicit, not enforced

The loader enforces only that every meaning list names declared meanings and that `inheritsFrom` names an existing role. The two style entries also follow three rules that nothing states or checks:

1. **Base equals parent.** `baseMeanings` equals the parent role's `agnosticCoreMeanings`.
2. **Union.** `agnosticCoreMeanings` equals `baseMeanings` plus `overlayMeanings`.
3. **Overlay adds.** `overlayMeanings` and `baseMeanings` share no meaning.

## 3. Questions and findings

### 3.1 Computation: does it fit within `behavior`?

**Finding: yes. A separate `computation` meaning has no reasoning value today.**
- **Registry precedent.** `mapper` transforms one shape into another, and its transformation is carried by `behavior` (beside `output` for the produced shape). The registry already reads deterministic transformation as `behavior`.
- **Consumer evidence.** The validator's 163 non-test pure `logic` files, and MotionLab's math and processing candidates, would all move to the new meaning. `logic` would then carry two meanings that no consumer tells apart (§4).
- **Mental model.** Developers read "logic" as "what this unit does", computation included. The #198 entry already joins the two in one responsibility ("computational or behavioral implementation").
- **Gap.** The `behavior` definition does not name computation or transformation. That is a wording gap, not a vocabulary gap.

**Recommendation R1.** Refine the `behavior` definition so it names computation, for example: "Actions, computations, transformations, responses, decisions, state, and change over time." This is a meaning refinement and changes no assignment.

### 3.2 `results`: does it need `presentation`?

**Finding: no. Adding it would collapse the style overlay and conflate two aspects that consumers keep apart.**

Three aspects are in play (#199 review):

| Aspect | Owning role | Example |
|---|---|---|
| Output preparation: organizing derived readouts for consumers | `results` | readout models; values consumed without display |
| Output presentation: rendering readouts in an output surface | `results` | `global-header-shell.results.tsx` renders the debug panel |
| Presentation styling: the visual treatment of that surface | `results-style` | `global-header-shell.results.css`, Concern File `ResultsStyle`: "Style debug panel …" |

- **Consumer evidence.** The React App keeps the rendering and the styling of one readout in two concern files under one base name. MotionLab's drawing and readout components are `results` candidates whose styling lives elsewhere (`src/ui/styles.css`).
- **Inheritance effect.** If `results` gained `presentation`, the `results-style` base would become `[output, presentation]` and its overlay `[presentation]` would add nothing, breaking rule 3. The style roles would then differ from their parents only by name.
- **Meaning-level reading.** Rendering a readout is how `results` delivers derived information. That is `output`. `presentation`, as the style overlay uses it, is the treatment applied to whatever a base role produced: `structure` for `build-style`, `output` for `results-style`.
- **Gap.** The current definitions overlap on this point. `output` ("consumer-ready result shaping") reads as preparation only. `presentation` ("surfaced, arranged, formatted, or made usable") also covers surfacing, which is how `results` delivers.

**Recommendation R2.** Keep `results → [output]` and refine two definitions so they stop overlapping:
- `output`, for example: "Derived results prepared and delivered for their consumers, including surfacing them through an output surface."
- `presentation`, for example: "How surfaced information, capabilities, or deliverables are arranged, formatted, or treated so they are perceivable and usable."

**Check for the other `presentation` holders.** `cli` keeps `presentation` for console formatting and arrangement, beside `behavior` for command orchestration. `view` is deprecated and keeps its historical assignment. Neither is styling-specific, so the refinement does not make `presentation` a styling-only or rendering-only meaning.

### 3.3 Is the overlay an added meaning or a specialized perspective?

**Finding: an added meaning, and it should stay that way.**
- Read as an added meaning, the overlay says something checkable: a style role carries everything its parent does, plus `presentation`. That is the current data, and it matches the master-list entries ("style/layout rules paired to build concern structure" or "to results concern outputs").
- Read as a "specialized perspective", the overlay could repeat a base meaning. Rule 3 would then fail, and `overlayMeanings` would carry no information that the role name does not.

**Recommendation R3.** State rules 1–3 (§2.3) as the overlay model, in docs first. Shape tests can follow through the registry migration sequence, so that a future edit cannot silently break them. This changes no registry data.

### 3.4 `host` and `wiring` share `structure`

**Finding: sufficient.** Both are architecture-support roles whose responsibility is how parts relate: owning a unit's composition (`host`) or owning connection relationships (`wiring`). That is `structure`. The ownership distinction drawn in #200 is a role-level fact. No consumer reasons about it at the meaning level, and a meaning such as `integration` would only repeat `wiring`.

**Recommendation R4.** No change. The `structure` definition ("Composition, arrangement, and assembly of parts …") already covers both, read with the role entries.

## 4. Downstream consumers

| Consumer | Reads meanings? | Effect of R1–R4 |
|---|---|---|
| Registry lifecycle (`registry-state.logic.mjs`, `naming-registry-references.logic.mjs`) | Validates meaning names and the `inheritsFrom` target | None. Definitions are free text. R3's shape tests would be additive |
| Naming role-category vocabulary (`naming-role-category-vocabulary.logic.mjs`), section v2 | No. Records come from the roles runtime (`{ category, roles }`) | None. The section carries `categoryRolePerspectiveDigest`, which changes only when the perspective payload changes. R1–R4 do not edit it |
| Tree role-category vocabulary evidence (`tree-role-category-vocabulary-evidence.logic.mjs`, #175) | No. It compares the run's own perspective digest | None |
| Naming semantic-evidence enrichment and bridges | No | None |
| `naming-agnostic-core-meanings-registry.logic.mjs` | Shape only. It states that the registry "has no runtime consumer yet" | A changed definition changes the `agnostic-core-meanings` digest only |

**Finding:** no runtime consumer reasons with meanings today. That is why splits were judged on mental-model fidelity and on the inheritance model rather than on consumer demand. It also means R1–R3 carry no runtime risk.

## 5. Governing-text gap

The five meanings and the overlay model are defined only in registry data. The master list's Role Semantics Definitions govern roles, and nothing governs meanings. A registry `definition` field is therefore the authority for its own meaning, which is the reverse of the rule the master list applies to roles.

**Recommendation R5.** Add a short governing section for agnostic core meanings and the overlay model, for example beside the Role Semantics Definitions. The registry definitions then become dependent copies under the same synchronization rule. This is step 1 (docs and spec alignment) of the registry migration sequence, and it should land before R1–R3's data edits.

## 6. Recommended slices

| Order | Slice | Migration step | Changes |
|---|---|---|---|
| 1 | R5, together with the R1–R3 wording | Docs and spec alignment | Master list: a meanings section with refined definitions for `behavior`, `output`, `presentation`, and overlay rules 1–3 |
| 2 | R1–R2 data | Data-only payloads | `agnostic-core-meanings.registry.json` definitions follow the governing text. No assignment changes |
| 3 | R3 checks | Shape tests | Overlay rules 1–3 checked for every `inheritsFrom` entry |

Steps 4 (loader compatibility) and 5 (runtime migration) are not needed, because no loader or runtime behavior changes.

**What feeds #201.** The synchronization review then checks role entries against the settled meanings. Examples are the `results` and `results-style` boundary notes (which point to #197), and the `logic` and `results` registry role summaries.

## 7. Non-goals

- New meanings, new roles, or renamed meanings
- Changing any role's meaning list
- Role entries (#198–#200) beyond removing their "#197 is open" pointers once decided
- Consumer changes, including MotionLab's naming migration, which stays deferred

## Corrections

**2026-12-08** (independent review of #202). The recommendations above remain draft assumptions. Their governing form is the agnostic core meanings section of `FileNamingMasterList-V1_1.md`.

- **R1 rationale.** The `mapper` assignment (§3.1) is evidence of classification practice, not semantic authority. The governing reason computation belongs within `behavior` is that both describe what an artifact does, rather than what it contains, declares, delivers or presents.
- **Runtime impact (§4).** "No runtime risk" overstated the finding. No runtime consumer reasons with meanings, but registry changes still affect:
  - registry digests and provenance (a definition edit changes the `agnostic-core-meanings` digest)
  - baseline and migration records
  - lifecycle health and compatibility checks
  - Custom registry compatibility
- **R3 enforcement (§3.3, §6).** Shape tests over the Builtin registry would show only that the bundled data complies. Naming's registry-set validation (`validateNamingRegistrySet`) is the single entry point that the registry lifecycle runs for every registry root, Builtin and Custom. Enforcing the overlay rules for all registries therefore belongs there, not in Builtin-only tests.
  - Meaning lists are declared set-like in the Naming registry inventory, so the rules compare them as sets.
  - Nothing currently prevents inheritance chains or cycles: a role inheriting from itself passes validation. The governing text adds a depth-one rule.
  - Enforcement would make a non-conforming Custom set invalid. That compatibility effect is assessed in the enforcement slice.
