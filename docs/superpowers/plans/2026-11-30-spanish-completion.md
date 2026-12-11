# Spanish Grammar Repository Completion Implementation Plan

> **For agentic workers:** Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox syntax for tracking.

**Goal:** Bring Spanish-Grammar to evidence-backed, learner-useful, technically verified completion without confusing structural coverage with linguistic certification.

**Architecture:** Preserve Astro/MDX/TypeScript, stable URLs, and the current grammar-reference product model. Finish the PCIC crosswalk, integrate the stacked content changes, then perform claim-level, regional, navigation, accessibility, and release QA.

**Tech Stack:** Astro, MDX, TypeScript, Node.js, Pagefind, GitHub Actions, PCIC, RAE/ASALE references.

**Spec:** `docs/audits/current/MASTER-EXECUTION-PLAN-AND-CHAT-HANDOFF.md`, `COMPREHENSIVE-COMPETENCY-AUDIT-2026-10-18.md`, and the PCIC crosswalk in PR #32.

## Global Constraints

- Keep the product a grammar reference, not an LMS or mandatory course.
- Preserve stable canonical article paths and IDs.
- Distinguish grammaticality, norm, frequency, register, region, pragmatics, and hypotheses.
- Do not generalize a form to all Spain or all Latin America without evidence.
- Use RAE/ASALE, PCIC, and suitable specialist sources for claims; corpus evidence does not by itself establish a norm.
- Do not mass-upgrade `review_status` to verified.
- Do not merge, close, retarget, or publish PRs without explicit approval.
- Treat exact-HEAD QA, browser testing, accessibility, SEO, and publication readiness as separate gates.

## Review Focus

- A 208-page inventory can look complete while individual claims/examples remain unverified.
- Regional variation can be erased by a generic “Spain vs Latin America” label.
- New overview pages can duplicate existing specialist pages or overstate coverage.
- A green build does not prove browser, accessibility, search, or deployment behavior.
- Stacked PRs can be individually green but based on stale dependency commits.

---

### Task 1: Integrate and verify the current PR #32–37 stack

**Files:** PR #32 audit crosswalk; PR #33–37 content pages, metadata, and handoff.

- [ ] Reconcile exact current base/head SHAs for #32–37.
- [ ] Synchronize #33 with the current #32 audit branch; #33 is currently based on an older #32 SHA and reports non-mergeable.
- [ ] Re-synchronize #34–37 against their immediate dependency after #33 changes.
- [ ] Ensure #36 has an exact-HEAD QA run; #37's green run is useful but does not replace #36's own status.
- [ ] Preserve all PRs as draft and unmerged; do not retarget or close them.
- [ ] Record exact test/workflow results for each final branch head.

### Task 2: Complete the PCIC coverage crosswalk

**Files:** `docs/audits/current/*PCIC*`, competency matrix, topic coverage matrix, handoff.

- [ ] Reconcile all PCIC grammar, pronunciation/prosody, orthography, functions, and pragmatic-strategy descriptors with current canonical articles.
- [ ] Give every descriptor a disposition: sufficient, partial, absent, duplicate, out of scope, or research required.
- [ ] Separate missing topics from insufficient depth, examples, metadata, navigation, and evidence.
- [x] Confirm the 208-article/17-category baseline against the live tree (rechecked 2026-12-01 at PR #32 HEAD c82d242; 208 MDX files, 17 categories, counts unchanged).
- [ ] Preserve the crosswalk's limits; structural mapping is not claim-level verification.

### Task 3: Finish bounded interaction and prosody content work

**Files:** `rhythm-pauses-timing.mdx`, `connected-speech-resyllabification.mdx`, `intonation-and-melodic-units.mdx`, `conversation-management.mdx`, demonstrative/pronoun pages.

- [ ] Validate the current content and source locators in PR #33–37.
- [ ] Check examples, regional caveats, terminology, and Ukrainian explanations against the cited sources.
- [ ] Ensure overview pages link to, rather than duplicate, existing specialist pages.
- [ ] Keep draft status until the declared scope is independently reviewed.
- [ ] Run exact-HEAD QA after integration.

### Task 4: Complete high-risk claim-level review

**Files:** canonical pages and claim-level audit/coverage matrices.

- [ ] Review article/zero-article distinctions and cross-page consistency.
- [ ] Review `ser/estar/hay`, event-location readings, and copular complements.
- [ ] Review tense/aspect and regional distribution of compound tenses.
- [ ] Review subjunctive, conditional, sequence of tenses, and mood selection.
- [ ] Review `por/para`, personal `a`, valency, clitic placement, and tonic-pronoun doubling.
- [ ] Review agreement, relative clauses, negation, and high-impact Ukrainian translations.
- [ ] For each change, record the exact claim, direct source locator, decision, uncertainty, and affected pages.

### Task 5: Complete regional and register validation

**Files:** `SPANISH-VARIETY-COVERAGE-MATRIX-2026-10-18.md`, canonical content, claim ledger.

- [ ] Check the regional scope of every material usage claim.
- [ ] Use country/subregion labels where evidence supports them; do not use a continent-wide label as a shortcut.
- [ ] Review voseo, address systems, imperatives, clitics, leísmo/laísmo/loísmo, tense/aspect, subjunctive, pronunciation and pragmatic routines.
- [ ] Separate neutral editorial recommendations from actual shared dialect features.
- [ ] Mark insufficient evidence as unverified rather than filling gaps with intuition.

### Task 6: Complete metadata, navigation, and search quality

**Files:** frontmatter, canonical topic registry, related links, Pagefind/search audits.

- [ ] Verify every canonical topic has one appropriate owner or an explicit justified multi-page relationship.
- [ ] Review prerequisites/related/contrast links for useful direction and no loops or dead targets.
- [ ] Verify page statuses, source locators, title/description metadata, and stable URLs.
- [ ] Test search for accents, partial queries, aliases, and multiword queries.
- [ ] Avoid adding new topics unless a demonstrated PCIC or learner-facing gap remains.

### Task 7: Complete technical, browser, accessibility, and SEO QA

**Files:** workflows, route/navigation components, build configuration, QA report.

- [ ] Verify current npm scripts and exact-HEAD full QA.
- [ ] Investigate any Pages 404 separately from grammar QA.
- [ ] Test home, categories, search, comparison pages, complex MDX/tables, and all new pages.
- [ ] Test mobile/desktop, keyboard, focus, zoom 200%, screen-reader names, contrast, and reduced motion.
- [ ] Verify console/runtime errors, overflow, sitemap, robots, canonical URLs, Pagefind, and deployed base paths.
- [ ] Record browser/version, viewport, URL, date, result, and defects; keep the gate open if browser access is unavailable.

### Task 8: Final review and release readiness

- [ ] Re-check all PR dependencies, base/head, review state, and exact-head CI.
- [ ] Perform whole-branch review; fix Critical/Important findings with RED→GREEN tests.
- [ ] Record deferred minors and unresolved evidence limits.
- [ ] Prepare a release-readiness report.
- [ ] Ask for explicit merge/publish approval; do not merge or deploy before it.


## Progress record — 2026-12-01: exact-head QA recheck for PR #32

The current PR #32 HEAD at the start of this checkpoint, `33de816b0061bdf9d6bf5649e735fb440a551814`, has a completed successful QA run: [run 46524600267](https://github.com/ClippyFirst/Spanish-Grammar/actions/runs/46524600267). This verifies the plan/crosswalk documentation commit that records the live-tree baseline recheck. The earlier crosswalk-only run 46524579224 was cancelled and is not used as evidence. PR #32 remains open/draft and unmerged; this checkpoint does not synchronize dependent PRs #33–37 or verify their exact heads.


## Progress record — 2026-12-01: PCIC §4 rhythm/pause source reconciliation

Completed one bounded Task 2 source-audit unit: opened the official PCIC pronunciation inventories for A1–A2, B1–B2 and C1–C2 and reconciled §4.1–4.2 progression. The detailed map now records rhythm, obligatory/virtual/filled pauses, phonological-group boundaries, no-pause syntactic groupings, pause–syntax/information alignment, and level-specific tempo/emotional functions with direct section locators and examples. The rhythm/pause/timing content gap remains open; no article was created and no descriptor was marked covered. Companion commits: detailed mapping a913f031b8846d2bc4fc917dc7749b641fe94798; crosswalk 45f9080a8f80df368703f082ff74bdf735f0118b. Exact-head QA passed on PR #32 HEAD `57f7369f57aa207396c92119ea57d06b57be04d7`: [run 46602604709](https://github.com/ClippyFirst/Spanish-Grammar/actions/runs/46602604709).


## Progress record — 2026-12-01: PR #33 rhythm guide bounded content review

Completed one bounded Task 3 review of the full draft rhythm/pauses/tempo article and its overview link at PR #33 HEAD `b873ef632f9350950775051f6ae59d7ddc7ad75c`. Scope is properly separated from intonation contours, written punctuation and connected-speech resyllabification; the page avoids absolute isochrony/vowel-reduction claims, uses the generated related-navigation pattern correctly, and broadly follows PCIC §4 progression. Three refinements remain before any status upgrade: explicitly name/define the A1–A2 virtual-pause category; add an enumeration example; and represent the B1–B2 *andante* tempo descriptor without turning it into a rigid timing rule. The page stays `review_status: draft`; no article or dependent PR was modified. Detailed findings are in `PCIC-DETAILED-INVENTORY-MAPPING-2026-11-29.md` §10.6 (commit `4208172b0b5fe4d54446afa6e1cd3aad6aa9d26e`).


## Progress record — 2026-12-01: PR #33 PCIC rhythm guide refinement

Completed one bounded Task 3 content refinement on the existing PR #33 branch, without synchronizing its stale base. Added an explicit explanation of *pausa virtual*, an enumeration grouping example, and *tempo andante* as a moderate B1–B2 tempo orientation rather than a fixed timing rule. The page remains `review_status: draft`; this is not a full linguistic sign-off. Detailed audit is in `PCIC-DETAILED-INVENTORY-MAPPING-2026-11-29.md` §10.7 (content HEAD `d68904922bd396da11cb352d34ab213299dce431`). No exact-head QA run is attached to that PR #33 content HEAD, so prior QA at `b873ef...` is not claimed as verification of the new edits. PR #33 remains open/draft, unmerged, and not retargeted.


## Progress record — 2026-12-01: PCIC claim-level review of rhythm guide

Rechecked PR #33's refined rhythm/pause article against official PCIC §4.1–4.2 at A1–A2, B1–B2 and C1–C2, plus C1–C2 §5.1.1 for spontaneous hipoarticulation. The three targeted refinements are present, but the guide remains partial: B1–B2's non-reduction descriptor needs explicit separation from C1–C2 register-conditioned vowel weakening; the no-pause list is representative rather than exhaustive; and advanced paralinguistic/parenthetical examples remain broad. Findings and descriptor mapping are recorded in detailed inventory mapping §10.8. No PR #33 content, review status, base or dependent branch was changed. This is a claim-level source cross-check, not linguistic sign-off; exact-head CI for PR #33's content HEAD remains absent.


**Progress record (2026-12-01):** Completed a bounded Task 3 claim-level source check of the rhythm guide's vowel-quality wording against PCIC B1–B2 §§1.1, 4.1.1 and 5.1.1 and C1–C2 §§1.1 and 5.1.1. The descriptors distinguish a clear-vowel learning orientation, rapid/familiar relaxation (including regionally qualified cases), and C1–C2 register-conditioned hipoarticulation in spontaneous speech. The current article wording compresses these conditions and should be refined before review-status upgrade. Findings recorded in detailed mapping §10.9; no PR #33 content or base was changed. Source check: https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/niveles/03_pronunciacion_inventario_b1-b2.htm and https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/niveles/03_pronunciacion_inventario_c1-c2.htm.


**Progress correction (2026-12-01):** Corrected the prior §10.9 claim after re-reading the complete PR #33 article body: there is no vowel-quality/reduction/hipoarticulation passage at all. The gap is omission, not compressed wording. A future content addition would need to distinguish B1–B2 clear-vowel orientation, rapid/familiar relaxation and regionally qualified weakening from C1–C2 register-conditioned hipoarticulation. No PR #33 content or dependency was changed. Detailed mapping §10.10 records the correction.

**Progress record (2026-12-01):** Completed one bounded PCIC function audit for `Influir en el interlocutor`. The imperative overview and detailed imperative page cover paradigms, pronoun placement and regional address forms; `modality-speech-acts` covers directive illocutionary force and mitigation. Functional coverage remains partial because the full range of requests, permission, prohibition, advice, persuasion and indirect directives is not mapped by level/register. The detailed imperative page remains draft. No content, metadata or status changed.

## Progress record — 2026-12-01: PCIC function Relacionarse socialmente

Completed a bounded Task 2 function audit against PCIC section 5 at A1–A2, B1–B2 and C1–C2. Existing pages cover address-form paradigms, selected attention-getting interjections, discourse fillers/turn-management and general politeness/mitigation, but not a levelled function-to-exponent map for greetings, introductions, welcomes, apologies, gratitude, condolences, congratulations, good wishes and leave-taking. Disposition remains partial rather than absent; no new standalone article is justified before a descriptor-to-exponent crosswalk is made. Detailed evidence and official source locators are in `PCIC-DETAILED-INVENTORY-MAPPING-2026-11-29.md` §10.13. No content, metadata or review status changed.

## Progress record — 2026-12-01: PCIC §5 social-routines crosswalk

Produced `docs/audits/current/PCIC-SOCIAL-RELATIONS-CROSSWALK-2026-12-01.md`, a 21-position descriptor-to-exponent map for §5 across A1–A2, B1–B2 and C1–C2. It identifies existing partial owners for address forms, interjections, discourse fillers and general speech-act mitigation; most formulaic routines and their response pairs still lack direct learner-facing owners. The map preserves the source distinction that §5.19 and §5.20 are populated only at B1–B2; §5.20 includes the response formula `De tu parte`, while A1–A2 and C1–C2 leave both positions unpopulated. Recommended smallest content step: one levelled social-routines overview with exact cross-links, not a set of standalone articles. Detailed mapping §10.14 now links the artifact. No content page or review status changed.


## Progress record — 2026-12-01: PCIC social-routines overview implementation

Implemented the proposed single levelled overview on the existing PR #32 audit branch. The new draft page maps 21 PCIC §5 functions to selected levelled exponents, preserves the B1–B2-only status of §5.19–5.20, and links to specialist owners rather than duplicating their full teaching content. Added a focused regression check to `npm run qa`; RED was observed on the test-only commit because the article did not yet exist, and the check passed after the page was added. Exact-head full QA passed on `2232f6cf9ef9266ab42c954dcabe4cc7ee63e72a` ([run 46669351798](https://github.com/ClippyFirst/Spanish-Grammar/actions/runs/46669351798)). The page remains draft; no mass status upgrade or PR #33 synchronization was performed.


## Progress record — 2026-12-01: PCIC Funciones §6 discourse-structuring crosswalk

Added a 31-position descriptor-to-owner map in `docs/audits/current/PCIC-DETAILED-INVENTORY-MAPPING-2026-11-29.md` §10.15, using the official PCIC index's level availability. Explicitly separated chapter 5 function §6 (*Estructurar el discurso*) from chapter 6 *Tácticas y estrategias pragmáticas* and chapter 7 discourse genres. The live connector/filler/interjection/reported-speech owners supply partial or embedded material, but do not establish full coverage of phone/message exchanges, digression control, interruption/resumption, floor allocation or negotiated closing. No content page or review status changed.


## Progress record — 2026-12-01: PCIC chapter 6 pragmatic discourse strategies

Added §10.16 to the detailed PCIC mapping: a descriptor-to-owner crosswalk for chapter 6, §1 (*Construcción e interpretación del discurso*), covering reference maintenance, five discourse-marker classes, four deixis types, rematization/tematization, citation procedures, interrogative illocution and negation. The mapping explicitly separates this inventory from chapter 5, function 6 (*Estructurar el discurso*), already mapped in §10.15. It preserves the official level boundary that citation procedures (§1.5) are listed only at B1–B2 and C1–C2; the other mapped §1 groups are listed across A1–A2, B1–B2 and C1–C2. Existing owners provide meaningful formal coverage, but textual deixis, information structuring, contact management, covert citation, oriented interrogatives and theme/rematization remain partial. No content page, metadata or review status changed; no dependent PR was synchronized. Source: official PCIC index, chapter 6, §1.


**Mapping correction (2026-12-01):** During tree-level validation of the new §10.16 crosswalk, the provisional path `sentence-structure/cohesion-reference.mdx` was found not to exist on the audit branch. Removed that non-existent owner reference and recorded that no dedicated cohesion/reference article was found in the inspected content tree; the remaining pronoun and discourse-marker owners are retained as distributed candidates. This correction is documentation-only and does not alter the coverage disposition.


## Progress record — 2026-12-02: PCIC Pronunciación §2.1 at B1–B2 and C1–C2

Added §10.17 to `PCIC-DETAILED-INVENTORY-MAPPING-2026-11-29.md`, reconciling the official levelled inventories with the live 208-article audit tree. The pass separates §2.1 melodic-unit segmentation from contour patterns (§§2.2–2.4) and rhythm/pauses (§4).

At B1–B2, the map records punctuation-to-melody correspondence (colon, semicolon, ellipsis, parentheses/brackets), irregular melodic-unit length in dialogue, and syntax-aligned segmentation for fronted complements, verb-before-subject clauses, subordinates, reduced clauses and parentheticals. At C1–C2, it records reading vs spontaneous speech, text style/register and implicit author intent, segmentation without punctuation, intonation-resolved ambiguity, and the melodic realization of topicalization/focalization.

The inspected owners (`questions.mdx`, `word-order.mdx`, `modality-speech-acts.mdx`, `punctuation-capitalization.mdx`) provide adjacent syntax, punctuation and speech-act coverage but do not demonstrate the full descriptor progression. Disposition remains partial/distributed. PR #35's separate intonation overview is acknowledged as a draft implementation, not counted as full closure. No article body, review status or dependent PR was changed. Official locators: PCIC B1–B2 and C1–C2, Pronunciación §2.1.
