# Ordered implementation roadmap

Recorded 2026-12-10. [Checkpoint ledger](checkpoints.md) · [Architecture](architecture.md)

Source inspection and successful execution are different evidence.
Phase 1 and Phase 2 implementation exists. The Phase 2 baseline was accepted at CP-02
after `npm run lint` and `npm run build` passed on 2026-12-10. The 2026-12-17 live
comparison is recorded in Task 01 and in the visual reference. Final visual acceptance
remains open. Continue within the current owner-approved microtask sequence and the
recorded branch scope. Publishing requires explicit authorization.

## Phase 1 — Architecture and foundation

- **Objective:** stable TypeScript routes, models, content ownership and integration boundary.
- **Prerequisites:** existing Next.js application and configuration.
- **Tasks/status:** inspected required routes, Article/Project models, profile and
  project data, unknown-project handling, and Substack stub; source structure verified.
- **Out of scope:** live feeds, final design, invented content, backend infrastructure.
- **Acceptance:** thin routes; typed data; provider details isolated; valid navigation.
- **Validation:** lint, production build/types, route/404 checks. Earlier passes
  are reported only; current source inspection does not renew them.
- **Evidence/checkpoint:** observed architecture commit is recorded in checkpoints;
  preserve it as baseline, without asserting fresh runtime acceptance.

## Phase 2 — Visual system and portfolio shell

- **Objective:** coherent Digital Field Journal shell on the existing architecture.
- **Prerequisites:** Phase 1 foundation.
- **Tasks/status:** source inspection confirms fonts/tokens, cover/sections, shared
  header/footer, inner pages, empty states, responsive rules and focus support.
- **Out of scope:** live Substack, real case-study population, page-turn behavior.
- **Acceptance/status:** Phase 2 foundation accepted as the baseline for visual work
  at CP-02. Final visual acceptance remains open pending comparison with the primary
  scrapbook reference.
- **Validation:** `npm run lint` and `npm run build` passed on 2026-12-10, including
  TypeScript validation, static page generation, and route output. Responsive and
  visual review remains separately scoped and recorded in checkpoints.
- **Evidence/checkpoint:** CP-02 records owner approval and successful checks. Task 01
  records the live comparison and remaining visual gaps.

## Governance and checkpoint task — completed 2026-12-10

- **Objective:** establish reliable project direction and a resumable baseline.
- **Prerequisites:** inspect instructions, source, Git state and primary reference.
- **Tasks:** create governing docs, presentation findings, content/asset inventories,
  reference observations and reconciliation plan; append only README links.
- **Out of scope:** source/copy/design changes, packages, feature implementation,
  staging, commits, publishing or deployment.
- **Acceptance:** accurate observed/planned distinctions; consistent audience and
  role decisions; working links; preserved existing work and index.
- **Validation:** review tracked/untracked docs, relative links and paths, content
  consistency, preservation comparison, and `git diff --check`. No production build.
- **Evidence/checkpoint:** CP-GOV records the documentation baseline. CP-02 later
  accepted the Phase 2 foundation. Task 01 records the live visual comparison.

## Phase 3 — Live Substack integration (planned, blocked)

- **Objective:** normalized, reliable writing data from the approved publication.
- **Prerequisites:** accepted CP-02; explicit Phase 3 scope; supplied feed URL and
  permission decisions for displayed content.
- **Tasks:** central configuration; bounded retrieval/parsing; validation, safe
  normalization and dates; cache/failure policy; wire Article[] to writing UI.
  Choose a parser only when justified.
- **Out of scope:** visual redesign, newsletter backend, new content fabrication.
- **Acceptance:** no provider logic in UI; valid articles render; empty, malformed,
  unavailable and partial data handled intentionally; no credentials exposed.
- **Validation:** fixtures for representative/malformed feeds, failure paths,
  normalization and safe rendering; lint/build; approved live-feed smoke check.
- **Evidence/checkpoint:** CP-03 records configuration names, sample provenance,
  checks, failure behavior and remaining gaps; actual commit or pending reference.

## Phase 4 — Verified professional content and case studies (planned)

- **Objective:** support the three approved roles with credible personal work.
- **Prerequisites:** CP-03 or an explicit sequence exception; supplied evidence,
  approved biography/contact and publication permissions.
- **Tasks:** reconcile current role/capability copy; document responsibility and
  collaboration; curate real projects and writing; distinguish features/outcomes.
  Keep P-01 “An ecommerce catalogue content and quality system” and P-02
  “A source-grounded customer support system” planned with implementation deferred.
  Each needs separate scope, evidence and authorization before construction.
- **Out of scope:** presenting planned projects as completed, invented results,
  unapproved client names, agency packages.
- **Acceptance:** every public claim traceable; permission recorded; unavailable
  information unresolved or omitted. Both projects need not be built to satisfy
  this phase if the approved launch scope uses other genuine evidence.
- **Validation:** owner/content review, source and outcome audit, link checks,
  redaction and role-to-evidence mapping; lint/build for code/data changes.
- **Evidence/checkpoint:** CP-04 records approved copy, evidence sources, delivery
  status, permissions, resume decision and contact readiness.

## Phase 5 — Final composition, audience journeys and assets (planned)

- **Objective:** reconcile the shell with the primary scrapbook reference across
  the approved initial sequence: Teslim — cover, About, Work, Writing, Contact.
- **Prerequisites:** CP-04 content checkpoint, Task 01 visual baseline, and owner-approved
  five-spread planning baseline. Visual scope, evidence and asset permissions, and
  measurable performance targets must be in place. Final output and interaction
  mechanics remain open decisions.
- **Tasks:** stage A: implement the approved route/spread map, responsive layouts and evidence slots;
  stage B: create original or clearly marked temporary assets as each spread takes
  shape, recording source, rights, status, placement and replacement needs; stage C:
  compare static desktop/tablet/mobile spreads at matching viewports; stage D: create
  or obtain approved originals, replace/omit temporary material and compare all five
  spreads again. Retain semantic tokens and direct routes. Consider one or two more
  spreads only by a separately recorded decision.
- **Out of scope:** motion mechanics, borrowed reference assets/code, backend changes.
- **Acceptance:** owner accepts the five-spread mapping and responsive composition;
  fidelity is reviewed for hierarchy, layering, spacing and navigation with original
  content; both journeys reach available evidence and real contact. Mobile remains
  readable, touch-friendly and comfortable. Required final assets are approved; no
  temporary launch media. Empty Work/Writing states stay honest until approved content exists.
- **Validation:** matching-viewport visual comparisons; contrast, focus, reflow,
  normal scrolling, media loading and size/performance review; lint/build.
- **Evidence/checkpoint:** CP-05 includes before/after comparisons, viewport sizes,
  approved differences, asset signoffs and audience journey results.

## Phase 6 — Purposeful interaction (planned)

- **Objective:** optional notebook interaction that preserves readable content.
- **Prerequisites:** CP-05, accepted static composition and performance budgets.
- **Tasks:** verify reference behaviors not yet exercised; prototype page navigation;
  retain route/history semantics; keyboard/touch controls and reduced-motion alternative.
- **Out of scope:** scroll hijacking, custom cursors, motion-only access, speculative libraries.
- **Acceptance:** static reading/navigation remains usable; no focus traps or lost
  content; interactions match approved patterns within performance constraints.
- **Validation:** keyboard, touch, history/deep links, reduced motion, focus after
  transitions, responsive comparison, runtime/performance checks, lint/build.
- **Evidence/checkpoint:** CP-06 records chosen behaviors, alternatives and checks.

## Phase 7 — Launch verification (planned)

- **Objective:** verify the exact release candidate against the brief.
- **Prerequisites:** CP-06, final content/assets, approved contact and release scope.
- **Tasks:** audit claims/rights, route and feed failures, metadata, contact links,
  keyboard/zoom/reflow, supported browsers, responsive layouts and performance.
- **Out of scope:** new features, publishing, invented completion claims.
- **Acceptance:** observable launch criteria met; no blocking defects or temporary
  required assets; unresolved optional items explicitly deferred.
- **Validation:** lint/build, focused functional checks, browser and accessibility
  review, link/metadata checks, performance against agreed budgets.
- **Evidence/checkpoint:** CP-07 records exact candidate reference, results, known
  limitations and owner release decision. Reference stays pending until known.

## Phase 8 — Deployment (planned; separate authorization required)

- **Objective:** publish the verified release safely.
- **Prerequisites:** accepted CP-07; authorized destination, domain, configuration
  and deployment action.
- **Tasks:** configure only approved environment values; publish exact candidate;
  verify live routes, contact and feed behavior; document rollback.
- **Out of scope:** unrelated features, unauthorized push/merge or remote changes.
- **Acceptance:** approved URL serves the reviewed candidate and critical journeys work.
- **Validation:** deployment result and live smoke checks; avoid rebuilding unchanged
  artifacts without reason.
- **Evidence/checkpoint:** CP-08 records real release/commit reference, URL, timestamp,
  checks and rollback details. All remain pending today.
