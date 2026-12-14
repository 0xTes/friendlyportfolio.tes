# Content and evidence inventory

Recorded 2026-12-10. [Brief](project-brief.md) · [Decisions](decisions.md)

**Verified** means checked against a named source; it is limited to what that
source proves. **Supplied** means stated by the owner, not independently proven.
**Needs evidence** means supporting material is missing. **Needs decision** means
scope, wording, permission, or availability is unresolved. Delivery status is separate.

| Content | Status and available basis | Required next evidence or decision |
| --- | --- | --- |
| Name: Teslim Yussuph | Supplied; present in profile data | Confirm preferred public spelling |
| Three professional roles | Supplied: Prompt Engineer; Digital/E-commerce Manager; Front-End Engineer | Approve descriptions and map each claim to real work |
| Biography | Needs evidence; current About is structural draft copy | Owner-supplied history and publication approval; no inferred dates, location, degrees, or employers |
| Prompt Engineer methods | Needs evidence | Structured instructions, versioned examples, evaluation criteria/results, documentation, limitations, and individual responsibility |
| Digital/E-commerce Manager methods | Needs evidence | Catalogue operations, quality checks, processes, stakeholder coordination, scope and substantiated outcomes |
| Front-End Engineer methods | Verified repository artifacts: typed routes, components, tokens, responsive rules | Source presence proves implementation exists, not exclusive authorship or employment credentials; add responsibility and validation evidence |
| Existing capability groups | Supplied draft in capabilities data; Needs evidence | Reconcile broad design/growth/business claims with the approved roles |
| Employment information | Needs evidence | Responsibilities, collaboration, dates and permitted employer references; do not infer seniority or availability |
| Client information | Needs evidence | Problem, constraints, scope, delivery process and permitted outcomes; no service-package pricing or fabricated testimonials |
| Portfolio projects | Verified empty curated collection | Real project sources, contribution records, permissions and screenshots |
| Writing | Verified empty UI and uncalled integration stub | Owner's publication URL, permitted excerpts/images, author identity and genuine entries |
| Experiments | Needs evidence; no specific entries supplied | Scope, working artifacts, limitations and accurate status |
| Contact and professional links | Needs decision; profile email absent | Approve reachable contact destination and each professional URL |
| Resume | Needs decision; availability undecided | Decide whether to publish, then supply and approve an accessible file |
| Personal images and project media | Needs evidence / Needs decision | Rights, consent, source files and final crop approval; see asset register |

## Planned projects: implementation deferred

| ID / title | Delivery status | Possible role evidence, subject to confirmation | Evidence required before public case study |
| --- | --- | --- | --- |
| P-01 — An ecommerce catalogue content and quality system | Planned only; no implementation supplied | Catalogue content standards, structured instructions, validation, review workflow, accessible review interface | Approved scope and dataset rights; implemented artifacts; Teslim's responsibilities; test cases; genuine screenshots; measured quality results if claimed |
| P-02 — A source-grounded customer support system | Planned only; no implementation supplied | Source provenance, instruction design, evaluation, uncertainty handling and support interface | Approved source corpus and rights; working artifacts; source traceability; evaluation cases and limits; responsibilities; genuine screenshots; outcomes only if measured |

These are roadmap candidates, not completed work or permission to start building.
Keep them in the separate planned-project collection; do not add them to the
delivered case-study collection in `src/data/projects.ts`. A single real project
may support multiple roles, but each claimed contribution needs evidence and
publication permission. Construction scope belongs in a later approved project brief.

## Evidence attached to each future case study

Record the problem, intended users, timeframe, delivery status, Teslim's role,
collaborators and responsibilities, constraints, decisions, alternatives,
implementation artifacts, verification, limitations, and next steps.
Attach source references and permission status to screenshots, client names,
repositories, demos, and outcomes. Redact sensitive material before publication.

Separate:
- **Delivered feature:** demonstrate it with a working artifact or reproducible check.
- **Measured outcome:** provide baseline, period, method, sample, result, attribution
  limits, and permission. A feature's existence does not prove revenue, conversion,
  cost, productivity, or customer-satisfaction improvement.
- **Intended benefit:** label it as a hypothesis, never a delivered result.

## Presentation findings: report only

Review covered tracked first-party working-tree content, plus relevant untracked
Phase 2 components; dependencies, build output, caches, and Git internals were excluded.

| Location | Finding | Disposition |
| --- | --- | --- |
| `src/data/profile.ts:20` | Four existing labels differ from the three approved titles | Needs decision on exact supporting copy; update only in authorized content work |
| `src/app/lab/page.tsx:10` (tracked) | Description advertises a technical workflow area without accompanying evidence | Needs evidence; generic topical copy is outside the narrower evidence-backed case-study exception |
| `src/components/journal/journal-sections.tsx:41` (untracked) | Same broad Lab positioning in the homepage preview | Review together with the Lab page; preserve current file |
| `src/data/capabilities.ts` and About copy | Broad capabilities and philosophy exceed the available evidence inventory | Treat as draft, not verified professional history |
| `src/lib/substack.ts:5` | Old phase label conflicts with the agreed roadmap | Documented here; correct in authorized integration work |
| `README.md` | Describes the current shell and its original scope | Preserve technical instructions; governing docs describe newer plans |

No development-tool attribution was found in the reviewed first-party content.
Factual technical discussion is allowed in evidence-backed case studies; avoid a
blanket subject ban or unsupported promotional claims. No source copy was rewritten.
