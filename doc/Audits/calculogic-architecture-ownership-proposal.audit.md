# Calculogic Architecture Ownership Proposal: O1 and O2 for owner review

## Status

- **Proposal for owner review (#217).** Every proposal here is a Draft-Assumption (`DocumentContentClassificationConvention-V1.md`). Nothing is adopted. O1 and O2 stay open in #217 until the owner records a decision there.
- It changes no convention, `AGENTS.md`, registry, runtime behavior, package, pin or consumer repository. It creates no repository, package, runtime, registry or synchronization mechanism.
- Evidence comes from `documentation-ownership-and-interoperability.audit.md` (stage 6) and `semantic-organization-investigation-synthesis.audit.md`, on `main` at `100e138`. No new measurement was taken. Where this proposal and a source audit differ on a finding, the audit governs.
- Revised after independent review (§12).

## 1. The two decisions

| Id | Decision (stage 6 §12) | Depends on |
|---|---|---|
| O1 | Semantic owner of the general conventions, including whether a Calculogic Architecture boundary is identified and what it covers | — |
| O2 | Home of the overarching conceptual model | O1 |

## 2. Proposal

- **P1 (O1).** Identify **Calculogic Architecture** as a logical semantic ownership boundary. It owns the shared semantic model within its declared scope (§4): definitions, relationships, constraints, applicability and how they evolve. It doesn't own runtime mechanics, capability-specific representations, consumer policy or implementation contracts. It is an ownership boundary, not a product, repository, package, runtime, registry or team.
- **P2 (O2).** The overarching conceptual model belongs to Calculogic Architecture and is kept as documentation in the Validator repository, alongside the general conventions.

The name is not new. The naming master list's header already reads "Owner: Calculogic Architecture / Repo Naming Contract" (stage 6 §3). P1 makes that owner explicit and scoped; it doesn't invent one.

## 3. Ownership dimensions, decided separately

Stage 6 §2.2 found these dimensions can differ. The proposal sets each one on its own.

| Dimension | Proposed | Change from today |
|---|---|---|
| **Semantic ownership** | Calculogic Architecture, within the §4 scope | Today consumers and #209's proposed table say the Validator owns the conventions' meaning; the Validator's own statements claim only implementation and product documentation (stage 6 §3) |
| **Documentation stewardship** | The Validator repository's maintainers host, review and keep the boundary's documents consistent. Stewardship doesn't decide meaning on the Validator product's behalf | A role distinction only. Today the same person decides meaning and maintains the repository; the distinction is in the role and the record, not the people |
| **Physical storage** | The Validator repository | None |
| **Implementation ownership** | Each capability: Validator (Naming, Tree, registry lifecycle), Structural Addressing, React App and Builder, MotionLab | None |
| **Distribution** | The existing `@calculogic/validator` package and pinned links | None |
| **Versioning** | The existing pinned commits; one revision carries text and runtime | None. Co-distribution still doesn't establish semantic agreement (stage 6 §2.3). Independent pins stay with O9 |
| **Organization** | Not decided here | O3 and O4 |
| **Extraction** | Deferred until justified (§9) | None |

## 4. Scope

### 4.1 In scope: the shared semantic model

- **The overarching conceptual model:** configurations, atomic components, concerns, semantic relationships, composition, identity and provenance, representation and the organizing principles that connect them (synthesis §2–§4).
- **The shared meaning in the general conventions.** The candidate set is the general documents in stage 6's preliminary split: CCS's shared principles, CCPP, the NL skeleton, the NL-first workflow, CSCS, document content classification, terminology scoping, and the naming master list's role semantics and grammar as convention. Stage 6 §7 also lists the addressing draft as general; its profile contracts and mechanics stay with Structural Addressing (§4.4), so it is left to the cut. Stage 6 §7 found the split preliminary and several documents mixed, so **O3 and O4 fix the exact document and section boundaries**, not this proposal.

### 4.2 What owning shared meaning includes

| Responsibility | Owner |
|---|---|
| Shared conceptual definitions | Calculogic Architecture |
| Shared semantic relationships | Calculogic Architecture |
| Shared semantic constraints | Calculogic Architecture |
| Shared conceptual compatibility rules | Calculogic Architecture |
| Applicability, scope and evolution of shared conventions | Calculogic Architecture |
| Runtime compatibility mechanisms | the owning capability |
| Capability-specific representations, such as registries and their copied definitions | the owning capability, under the existing fact-level tables |
| Implementation, operational verification and its policy | the owning capability |
| Consumer-specific policy and adoption | the consumer |

Ownership covers what has been explicitly established in the boundary's documents. It isn't limited to terminology, and it doesn't extend to every operational representation of the model.

### 4.3 Inclusion criteria

Knowledge belongs to Calculogic Architecture when all four hold:

1. **Responsibility.** It defines or governs the shared Calculogic conceptual model, or an explicitly scoped shared convention.
2. **Independence.** Its meaning doesn't depend on a particular implementation or product. A product contract, a policy value or a domain responsibility stays with its owner.
3. **Declared scope and rationale.** Its applicability is stated, and its inclusion is recorded with a reason.
4. **Authority preservation.** It doesn't take over what an existing capability contract or fact-level owner table already owns.

The number of current consumers is evidence of shared applicability, not a prerequisite. Foundational knowledge can be owned before more than one implementation exists, such as a definition of configurable atomic components whose first consumer would be the Builder. Owning a definition authorizes no implementation.

**Shared is not the same as universal.** A shared convention can apply only to one domain, artifact type or configuration context. Bounded applicability doesn't by itself make it product-owned. Illustrative placements, for the owner to confirm:

| Knowledge | Applicability | Candidate owner |
|---|---|---|
| Configuration identity | broad | Calculogic Architecture |
| Filename role semantics | code organization | Calculogic Architecture |
| NL skeleton conventions | applicable documentation | Calculogic Architecture |
| UI-specific concern relationships | UI configurations | possibly Calculogic Architecture, within an explicit scope (O4) |
| MotionLab's MediaPipe asset synchronization and why it needs it | MotionLab | MotionLab |

### 4.4 Exclusions: unchanged owners

| Knowledge | Stays with | Evidence |
|---|---|---|
| Validator product contracts and specs; how Naming parses and evaluates; Builtin registries as policy data | Validator | Validator `AGENTS.md`: the canonical spec is semantic authority, the registry is policy data (stage 6 §3, §11.2) |
| Runtime eligibility of roles | the resolved Naming registry set | master list owner table (stage 6 §4) |
| Fact-level owners inside the master list | the list's own "Semantic authority and synchronization" table; a document need not belong to a single owner when its contents hold several responsibilities | stage 6 §4 |
| Addressing profile contracts, grammar and mechanics; D1–D6 | Structural Addressing | shared addressing contract; stage 6 §11.2 |
| Registry lifecycle mechanics; registry meaning per slice | suite; owning slice | registry lifecycle spec (stage 6 §5) |
| Custom policy, adoption and scope choices | each consumer | stage 6 §2.3, §5 |
| Domain responsibilities, such as MotionLab's synchronization script and why it needs it | the domain repository | stage 6 §11.3 |
| React App product documentation and its divergent set | React App (O6) | stage 6 §6 |
| Upstream API, language and tool semantics | their upstream projects; Calculogic's interpretation stays audit evidence until a consumer needs it | stage 6 §10 |
| Development governance | each repository (O10) | stage 6 §10 |
| Builder and code-to-JSON implementation | their future owning capabilities | synthesis §4 |

## 5. Authority boundaries

- **Authority and feedback.** Capabilities may produce evidence, identify limitations and propose changes to shared meaning; that is how the model has developed so far (the #209 reference scenario came from MotionLab). Consuming, implementing or enforcing a meaning doesn't confer authority to redefine it (stage 6 §2.2). The cycle is **Develop → Observe → Compare → Formalize → Operationalize → Validate**: formalizing shared meaning is the boundary's decision, and operationalizing and validating it are the capabilities'.
- **Existing authority stays where it is.** No contract, registry or table moves. The naming master list's owner table keeps partitioning its facts; P1 only names the list's semantic owner, which its header already does.
- **O11 is unaffected.** O11 depends on O1 only if the list's semantic owner changes. Under P1 it doesn't change.
- **No authority over consumers.** Adoption stays each consumer's decision (stage 6 §2.3).
- **The boundary has no runtime.** Nothing imports, loads or checks "Calculogic Architecture"; it is an ownership statement in documents.

## 6. Alternatives

| Option | For | Against (evidence) |
|---|---|---|
| **A. The Validator owns the meaning** | No new name; matches the React App stubs ("validator-owned") and MotionLab `AGENTS.md` §2 | The Validator's own statements scope it to implementation (stage 6 §3). It ties meaning to one product's identity: a Builder consuming meaning without the runtime (stage 6 §4) would depend conceptually on the Validator. Semantic ownership and physical extraction stay independently decidable (stage 6 §11.1), so extracting the runtime wouldn't force the meaning to move; but the owner of shared meaning would be a product whose own statements limit it to implementation |
| **B. Calculogic Architecture, documented in the Validator repository (proposed)** | Matches the existing master list header; separates meaning from product with no infrastructure; keeps extraction open (stage 6 §11.1) | Consumer wording that says "validator-owned" would need later, separately scoped updates. The separation is upheld by records and review, not by tooling |
| **C. Owners per document or section, with no named boundary** | Fine-grained | No home for the overarching model (O2); several owners for interdependent concepts; the split is preliminary and several documents are mixed (stage 6 §7) |
| **D. Calculogic Architecture in its own repository or package now** | Physical separation | No implemented consumer need was identified (stage 6 §11.1); it adds distribution and versioning work (O9) and new pins. The doc-engine plan is a precedent for extracting when justified, not before |

## 7. Consequences if adopted

- **Nothing changes at runtime or in distribution.** Consumers read the same files at the same pins.
- **Unblocked decisions.** O3, O4, O7, O9 and O10 depend on O1; O8 depends on O2. Each still needs its own decision.
- **Later wording slices, each separately scoped:** owner statements in the general conventions (stage 6 slice 3), and, if the owner wants them, consumer wording updates in the React App stubs and MotionLab `AGENTS.md`, each in its own repository.
- **Risk: scope drift toward a catch-all.** Mitigated by the inclusion criteria (§4.3), the exclusions (§4.4) and review.
- **Risk: the name reads as software.** Mitigated by stating it as a logical boundary wherever the owner statement appears.

## 8. Open questions for the owner

The recommended directions come from the independent review of this proposal. They are for owner consideration, not adopted decisions.

| Question | Recommended direction |
|---|---|
| 1. Is the name "Calculogic Architecture" kept? | Keep it |
| 2. What decides inclusion? | Responsibility and declared scope (§4.3), not the number of consumers |
| 3. How does a document declare its semantic owner, and at what granularity? | Reuse explicit owner declarations, such as the master list's `Owner:` line, with fact- or section-level ownership where a document holds several responsibilities; format and granularity decided under O3 |
| 4. Where does the overarching model's document live, and how does the docs index classify it? | The Validator repository initially; the exact location in a separate documentation slice, without moving existing documents |
| 5. Whether and when consumer wording ("validator-owned") changes | Incrementally, through separate slices, after canonical ownership statements exist |
| 6. Is review of shared meaning distinguished from review of product changes? | Yes, by recording which kind a decision is, without separate people or governance infrastructure |

## 9. Future extraction

- Extraction stays an option justified by a concrete need, not a planned requirement.
- Extraction changes the physical home and distribution, not the owner. Under P1 the boundary's documents could move as a set later without re-deciding meaning.
- Possible triggers, none established today: a consumer that needs the conventions without the Validator runtime, a need for independent versioning (O9), or diverging release cadence.
- What keeps it cheap: an owner statement in each boundary document, so the set is identifiable, and no runtime dependency on the boundary. Dependent copies, such as the Naming registry's role definitions, stay with O11.

## 10. Recording a decision

If the owner adopts, modifies or rejects P1 and P2, the decision is recorded in #217 with what was adopted. This document stays the proposal record. Follow-up slices are opened only as the owner takes them up.

## 11. Verification

Claims were checked against the stage 6 audit and the synthesis at `100e138`. Quoted owner statements come from stage 6 §3; dimension definitions from stage 6 §2.2; the illustrative combination and the decision rows from stage 6 §11.1 and §12.

## 12. Revisions

Revised after independent review of `6530dff`: ownership of shared meaning spelled out beyond terminology (§2, §4.2); consumer-count condition replaced by responsibility- and scope-based criteria, with shared distinguished from universal (§4.3); authority and feedback between the boundary and capabilities (§5); alternative A corrected, since semantic ownership and physical extraction are independently decidable (§6); recommended directions added to the owner questions (§8); extraction kept as an option, not a plan (§9).
