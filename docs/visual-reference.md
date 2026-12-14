# Visual reference and reconciliation

Primary source: [Gheed scrapbook](https://gheed-scrapbook.vercel.app/#top).
Read-only browser inspection began 2026-12-09 and continued 2026-12-10.
Observations below describe rendered UI, not its source implementation.
[Brief](project-brief.md) · [Asset register](asset-register.md)

## Observed desktop presentation

At 1280 × 720, the site centers an approximately 808 × 530 two-page book against
a brown textured surround. A wordmark and compact navigation sit above it.
Cream ruled paper and differently colored graph-paper surfaces share a central
binding. Shadows, small rotations, layered labels, tape-like shapes, bordered
photo prints, underlines, and handwritten-looking annotations create depth.

A large serif headline anchors the cover's left page; an isolated personal portrait
dominates the right. Compact labels and handwritten-looking supporting text contrast
with the editorial heading hierarchy. This describes appearance; exact font families,
spacing tokens, and asset dimensions were not identified.

Six spreads were inspected: cover, profile, work, writing, personal story, contact.
The profile pairs narrative and a note with two photo memories. Work uses asymmetric
layered project panels with video controls and a screenshot. Writing pairs linked
dated entries with a paper-like archive list and photo. Personal story pairs photos
and biography with a separate publication feature. Contact pairs a large statement
with email and professional links. No external contact or publication links were opened.

## Observed interaction

- A bottom previous/next control displays spread number and label. Previous is
  disabled at the cover; next is disabled at the final spread.
- Clicking next visibly turns a page and updates the hash from cover to profile.
  Top navigation was used to jump to work, writing, story, and contact; selected
  navigation gains an underline and the destination becomes focused.
- A visible hint advertises dragging and arrow-key navigation. Those behaviors
  were not exercised and must not be treated as verified.
- Links, native video controls, a skip link, and meaningful image descriptions
  are present in the exposed accessibility tree. This is not an accessibility audit.

## Responsive observations and limits

At 390 × 844, book leaves become vertically stacked, full-width reading panels
with ordinary scrolling. The cover headline precedes its portrait; contact text
precedes the link panel. The desktop spread control is absent from these observed
mobile views. A compact menu button opens a right-side overlay list and changes
to a close control.

At 768 × 1024, the sampled portrait leaf remains a single stacked panel while
horizontal navigation is visible. Do not infer exact breakpoint thresholds from
these samples. Mobile cover/contact scrolling and menu opening were observed;
mobile work layouts, menu keyboard behavior, drag gestures, arrow keys, history
restoration, zoom, reduced-motion behavior, and intermediate breakpoints remain
unverified. Later comparison must include them where relevant.

## Teslim adaptation: planned, not implemented

### Approved initial sequence; composition still open

Teslim's initial portfolio comprises five spreads, in this order: **Teslim — cover,
About, Work, Writing, Contact**. The reference's observed personal-story spread is
not part of this initial sequence. The book-like experience is intended for desktop
and mobile. The approved mobile reading direction is a clear, touch-friendly vertical
sequence. Desktop page-turn controls and precise navigation mechanics remain
undecided. One or two further spreads require a later recorded decision. This sequence
does not accept final visual output.

| Aspect | Existing Phase 2 shell | Required reconciliation |
| --- | --- | --- |
| Composition | Long scrolling editorial sections | Map the approved five-spread sequence to a close two-page desktop composition and readable mobile order without sacrificing existing direct routes; detailed mapping is pending |
| Character / layering | Flat paper, fine dividers, sparse accents | Independently create layered paper, binding, notes and depth; keep readable content above decoration |
| Type hierarchy | Instrument Serif / Manrope / IBM Plex Mono | Compare heading density and annotation character; preserve font roles and decide whether existing families can meet the target |
| Color / surfaces | Paper, ink, blue emphasis, orange and olive accents | Owner-approved adaptation: dark teal outer canvas with no ivory edge patches; keep warm paper leaves and readable contrast |
| Identity / imagery | Large name and text-only sections | Use Teslim's approved role evidence and personal images; never transplant the reference author's biography or media |
| Navigation | Six direct route links | Map existing routes and case-study URLs to the approved five-spread sequence; navigation and mobile mechanics remain undecided; do not add an unsupported personal-story spread |
| Interaction | Hover states only | First establish static composition; add page transitions later as optional enhancement with keyboard and reduced-motion paths |
| Work / writing | Empty typed collections | Preserve honest empty states until real entries exist; do not manufacture examples to fill the reference layout |

Close fidelity concerns overall composition and interaction patterns, not reuse of
protected assets or wording. Create original or clearly marked temporary assets as
each spread takes shape. Record source, rights, status, placement and replacement
needs in the [asset register](asset-register.md); require approved final assets before
launch. Required assets, proposed dimensions and rights remain open. Existing
accessibility and performance foundations are constraints, not optional visual tradeoffs.

## Comparison checkpoints

1. Before visual edits: approve desktop left/right composition and mobile reading
   order for all five spreads, route mapping, accessible navigation approach,
   typography/token reconciliation, evidence slots, and per-spread asset plan.
2. Static proof: compare cover, profile, work, writing and contact at matching
   desktop/tablet/mobile sizes; record differences in hierarchy, layer depth,
   spacing, navigation and content density. Label temporary assets explicitly.
3. Final assets: repeat comparison with approved media; inspect crops, readable
   annotations, contrast, loading and accessible descriptions.
4. Interaction: verify normal navigation remains usable without motion, then test
   controls, focus, keyboard, touch, history, reduced motion and performance.

Record date, viewport, reviewed state, remaining differences and acceptance in
[checkpoints](checkpoints.md). This task creates no website assets or visual changes.
