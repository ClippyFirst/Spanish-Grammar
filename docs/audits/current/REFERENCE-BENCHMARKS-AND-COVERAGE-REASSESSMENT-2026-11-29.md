# Reference benchmarks and coverage reassessment — 2026-11-29

**Repository:** `ClippyFirst/Spanish-Grammar`  
**Baseline branch:** `main`  
**Baseline commit:** `774c5133fc0297a9e885e95144b237ce875e519a`  
**Audit work branch:** `audit/coverage-benchmark-2026-11-29`  
**Status:** initial evidence register and reassessment checkpoint; **not** a completion certificate.

## 1. Governing reference

### Primary benchmark
- Instituto Cervantes, **Plan Curricular del Instituto Cervantes (PCIC)**: https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/default.htm
- PCIC introduction and level/inventory design: https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/introduccion.htm
- PCIC pronunciation/prosody inventory: https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/indice.htm

PCIC is a benchmark, not a requirement to create one page for every inventory bullet. Reconcile its grammatical forms, functions, meanings, pronunciation/prosody, orthography and pragmatic/discourse dimensions with canonical pages and embedded sections. Keep out-of-scope inventories explicitly marked rather than silently counted as covered.

### Supporting framework
- Council of Europe, **CEFR Companion Volume (2020)**: https://www.coe.int/en/web/common-european-framework-reference-languages
- RAE/ASALE, *Nueva gramática de la lengua española* (NGLE), *Glosario de términos gramaticales* (GTG), *Diccionario panhispánico de dudas* (DPD), and *Ortografía de la lengua española* for claim-level source review.
- Corpus evidence is for attestation, distribution and contextual naturalness; it must not be used as a substitute for grammatical analysis or normative authority.

## 2. Existing repository evidence

- Current main contains 208 canonical Spanish MDX articles (inventory count; re-count before any later release decision).
- `docs/roadmap/TOPICS-COVERAGE-MATRIX-2026.md` reconciles a historical 323-item checklist to 208 canonical pages. It explicitly describes itself as a structural mapping, not a claim-level fact-check.
- `docs/audits/current/COMPREHENSIVE-COMPETENCY-AUDIT-2026-10-18.md` defines 24 competencies. It judges the topic map sufficient as a foundation, while source verification, regional precision, Ukrainian editing, examples and browser QA remain incomplete.
- The historical regional matrix is a framework; country-/community-level cells must not be treated as verified merely because regions are listed.
- No open pull requests were returned in the live repository check on 2026-11-29.

## 3. Required audit distinctions

For every PCIC requirement, record:
1. canonical page/section;
2. disposition: `covered`, `embedded`, `partial`, `missing`, `out-of-scope`, or `needs-research`;
3. whether the mapping is structural only or content-reviewed;
4. source locator for high-risk claims;
5. relevant variety, register, medium and geographic scope;
6. Ukrainian contrast status and whether any learner-error claim is empirically supported.

Do not equate a canonical URL, frontmatter source link, green CI, or a checklist mapping with verified grammar.

## 4. First-pass priorities

1. Build a fresh PCIC-to-canonical crosswalk from the live PCIC inventories; preserve PCIC's distinction between form, meaning, function and level of systematic treatment.
2. Audit high-risk grammar: articles/determiners, clitics and `se`, tense/aspect contrasts, subjunctive selection, preposition government, personal `a`, conditionals and agreement.
3. Audit varieties at the level warranted by the claim: Spain, named Latin American regions/countries and specific speech communities; avoid continent-wide shortcuts.
4. Check pronunciation/prosody separately from spelling; determine whether each PCIC pronunciation inventory item has a usable explanation or a documented scope exclusion.
5. Inspect examples and Ukrainian translations individually in priority topics; distinguish attested learner errors from plausible transfer risks.
6. Keep technical QA, browser/accessibility QA and linguistic verification as separate gates.

## 5. CI snapshot and limitation

The latest accessible Pages workflow on the baseline SHA failed at `actions/configure-pages` with “Get Pages site failed” / 404 before `npm ci` or `npm run qa` ran. This is a Pages configuration/availability blocker, **not** evidence of a grammar-content failure and not a QA pass. Re-run the repository QA independently once the audit branch has a runnable environment; verify the exact SHA.

## 6. Completion rule

Do not call this repository grammar-complete until every in-scope benchmark requirement has a canonical disposition, high-risk claims have precise source review, examples/translations and variation labels have been checked, and the technical and user-facing release gates have separate evidence.

## 7. Audit references

- [PCIC](https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/default.htm)
- [CEFR Companion Volume](https://www.coe.int/en/web/common-european-framework-reference-languages)
- [Current competency audit](../current/COMPREHENSIVE-COMPETENCY-AUDIT-2026-10-18.md)
- [Master execution plan and handoff](../current/MASTER-EXECUTION-PLAN-AND-CHAT-HANDOFF.md)


## 8. Live content inventory and preliminary PCIC domain observations

A fresh recursive tree count on baseline main confirms **208 MDX articles across 17 categories**:

| Category | MDX articles |
|---|---:|
| adjectives | 11 |
| adverbs | 5 |
| articles | 6 |
| conjunctions | 6 |
| fundamentals | 10 |
| micro-constructions | 4 |
| moods | 14 |
| nouns | 8 |
| periphrases | 7 |
| prepositions | 11 |
| pronouns | 18 |
| regional | 13 |
| sentence-structure | 36 |
| spelling | 11 |
| tenses | 14 |
| verbs | 27 |
| word-formation | 7 |
| **Total** | **208** |

This distribution shows a broad grammatical backbone. It is not itself a coverage score: a category with fewer pages may still be complete through deep articles, while a large category may contain gaps.

### Preliminary PCIC crosswalk hypotheses (not yet closed)

- **Grammar inventory:** strong visible homes across nouns, articles, adjectives, pronouns, verbs, moods, tenses, prepositions, conjunctions, sentence structure and micro-constructions.
- **Orthography:** explicit spelling category; needs a requirement-level crosswalk, including punctuation and accentuation.
- **Pronunciation/prosody:** the inspected `alphabet-pronunciation.mdx` covers vowels, selected consonants, regional realizations and a short stress section. The visible article structure does not itself establish full coverage of syllabification, intonation contours, phrase-level prosody, rhythm and connected-speech processes. These remain targeted audit questions, not yet confirmed missing topics.
- **Functions/pragmatics/discourse:** there are useful homes for modality/speech acts, discourse connectors, fillers, interjections and questions. The PCIC functional and pragmatic inventories still need an explicit mapping; do not count a related article as full coverage without checking each function and its linguistic realization.
- **Genres and learning strategies:** these are broader PCIC inventories, not automatically mandatory grammar-reference content. Record them as adjacent/out-of-scope unless the product scope explicitly includes them.

The inspected pages `modality-speech-acts.mdx`, `discourse-fillers.mdx` and `interjections.mdx` provide promising functional/discourse coverage, but their presence does not close the PCIC inventory.

## 9. Exact-main CI interpretation

The latest accessible workflow on baseline SHA `774c5133fc0297a9e885e95144b237ce875e519a` failed at `actions/configure-pages` because GitHub returned 404 for the Pages site. `npm ci` and `npm run qa` were skipped. No grammar QA conclusion can be drawn from that run. The next technical verification must run `npm run qa` independently of the Pages deployment configuration and record its exact SHA/result.


## 10. PCIC inventory crosswalk

A first-pass crosswalk for all 13 PCIC inventory areas is now recorded in [PCIC-INVENTORY-CROSSWALK-2026-11-29.md](./PCIC-INVENTORY-CROSSWALK-2026-11-29.md). It separates the five components (grammatical, pragmatic-discursive, notional, cultural and learning) and prevents the common mistake of treating all 13 PCIC sections as grammar topics.

The key domain-level finding is that grammar and orthography have strong structural homes, while pronunciation/prosody, functions and pragmatic tactics/strategies are distributed and not yet proven complete. The inspected pronunciation articles cover alphabet/selected phonemes and a short stress treatment, but do not visibly establish systematic coverage of intonation, syllable structure, rhythm, pauses and phrase-level prosody. Genres, notional, cultural and learning inventories are recorded as adjacent or out-of-core scope pending an explicit product-scope decision.


## 11. Detailed PCIC heading-level map

The companion [PCIC-DETAILED-INVENTORY-MAPPING-2026-11-29.md](./PCIC-DETAILED-INVENTORY-MAPPING-2026-11-29.md) now maps all 15 grammar headings, five pronunciation/prosody headings, four orthography headings, six functions groups and three pragmatic-strategy headings to candidate canonical article families. The map explicitly marks phrase-level syntax, rhythm/pauses, abbreviations/acronyms and interactional pragmatics as partial or candidate gaps requiring article-body verification. This remains structural evidence, not a claim-level completion certificate.


### Source-level spot-check update — pronunciation/prosody and functions

A focused read of eight source pages refined the earlier domain-level assessment. The repository has dedicated content for diphthongs/triphthongs/hiatus and syllable division, so the syllable domain is not simply absent. Questions also include intonation-related material, while modality/speech acts and interjections cover real communicative functions, mitigation, register and variation. These are partial/embedded homes rather than proof of complete PCIC coverage.

The likely outstanding prosodic weakness is now more specifically **systematic intonation and connected-speech prosody**: melodic-unit segmentation, contour inventories by sentence type and illocutionary force, rhythm, pauses, timing, speech rate and resyllabification in connected speech. No dedicated rhythm/pause/timing owner was identified in the current 208-page inventory. The alphabet article's brief stress section and the stress-review page must not be confused with the full phonological/prosodic system.

The article-level review also confirms useful coverage of epistemic/deontic modality, volition, directives, politeness, mitigation and stance; reported speech covers tense reference, deixis, indirect questions and directives. The next PCIC pass should map each descriptor to exact article sections and examples rather than creating duplicate general pages.

See the companion detailed map, section 9, for page lengths, observed headings and per-domain dispositions. No article body was changed.


## 12. PCIC pronunciation/prosody descriptor-level reassessment

The A1–A2, B1–B2 and C1–C2 pronunciation/prosody inventories were inspected directly:
- https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/niveles/03_pronunciacion_inventario_a1-a2.htm
- https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/niveles/03_pronunciacion_inventario_b1-b2.htm
- https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/niveles/03_pronunciacion_inventario_c1-c2.htm

This confirms that the five PCIC headings have a meaningful descriptor progression:
1. articulatory setting and regional habits;
2. melodic-unit segmentation and intonation contours by sentence type and speech act;
3. syllable structure, resyllabification and lexical/phonological stress;
4. rhythm, timing, pause types, phonological groups and tempo;
5. phoneme/allophone realization and regional/social variation.

The repository has real syllable/stress coverage through diphthongs-hiatus and accent-marks, and partial intonation/function coverage through questions, modality/speech acts and interjections. However, written accentuation is not a substitute for phonological stress or prosodic phrasing. Likewise, filled pauses/discourse fillers do not by themselves close the PCIC rhythm, tempo, phonological-group and pause-syntax inventory.

**Refined status:** syllable/stress is partial but not absent; intonation remains partial/distributed; rhythm/pauses/timing is a likely in-scope gap candidate pending a full article-body search; articulation and phoneme variants remain partial/distributed. The full descriptor-level table and the level progression are in PCIC-DETAILED-INVENTORY-MAPPING-2026-11-29.md, section 10.

No Spanish article body or frontmatter was changed. This is a more specific audit backlog, not a completion certificate.


### Repository-tree/body-search update — rhythm and intonation

A recursive audit-branch tree check found no dedicated article path for prosody, intonation, phonetics, phonology or rhythm. A targeted read of discourse fillers/connectors, questions, question formation, tag questions, word order and interjections found adjacent communicative material but no systematic melodic-contour, pause, tempo or phonological-group instruction. The tag-question page does discuss how intonation/context changes pragmatic force (confirmation, surprise, reproach, insistence), but does not teach contour shapes or perception/production.

This strengthens the conclusion that rhythm/pauses/timing is a likely in-scope gap candidate and that intonation remains partial/distributed. It is not yet a final missing-topic declaration: a broad body-level search across all 208 MDX files remains necessary before creating any new article.


## 13. Full-tree prosody search — 208 Spanish MDX articles

A recursive tree check confirmed 208 articles under `src/content/es/`. A broad body-level search across all 208 files found no dedicated or sufficiently explicit treatment of rhythm, pause types, timing/speech rate, phonological groups or connected-speech resyllabification. The search included Spanish/English terms for rhythm, pauses, tempo, speech rate, phonological/prosodic groups, resyllabification, connected speech, intonation contours, lexical stress, syllabification and prosody.

The result refines, rather than erases, the earlier partial-coverage findings:
- `diphthongs-hiatus.mdx` genuinely covers syllable division, diphthongs, triphthongs and hiatus.
- `accent-marks.mdx` and `stress-and-accents-review.mdx` cover written accentuation and stress classes; they do not close phrase stress, rhythm or timing.
- `question-formation.mdx`, `questions.mdx` and `tag-questions.mdx` include intonation-relevant material, but not a systematic contour inventory or melodic-unit segmentation.
- `word-order.mdx` connects information structure and intonation; `interjections.mdx` and discourse-filler/connector pages cover pragmatic phenomena, not the PCIC pause/rhythm/tempo system.

**Updated assessment:** syllable/vowel-sequence and orthographic-stress coverage is real but partial; intonation remains distributed and partial; rhythm/pauses/timing is a strong likely in-scope gap candidate; connected-speech resyllabification remains unproven. The exact dispositions and scan limitations are recorded in section 10.2 of PCIC-DETAILED-INVENTORY-MAPPING-2026-11-29.md.

No Spanish article body or frontmatter was changed. This is an audit finding and implementation candidate, not an authorization to add content without a scoped decision.


## 14. Multilingual body-level prosody scan — completed across 208 articles

The Spanish audit now includes a full body-level sweep of all 208 MDX articles under `src/content/es/`, including Ukrainian-language terms as well as Spanish and English vocabulary. Context review distinguished genuine adjacent coverage from lexical false positives. The only pause-specific content found concerns discourse fillers and punctuation; neither teaches pause types, duration, phonological groups, tempo/speech rate or pause–syntax correspondence. Prosodic mentions in relative-clause interpretation and emphatic reduplication are local observations, not a general system.

The refined disposition is: rhythm/pauses/timing = **strong likely in-scope gap candidate**; connected-speech resyllabification = **unproven / likely partial**; intonation = **partial/distributed**; syllable division, vowel sequences and lexical/written stress = **real but bounded coverage**; phoneme/allophone variation = **partial/distributed**. Regional phonetic pages and isolated stress examples do not constitute a complete phonological/prosodic curriculum.

No content files were changed. Before creating a new article, the next audit step is a descriptor-to-claim map against the official PCIC progression, including examples, learner operations and CEFR levels. This remains an evidence-based gap candidate, not an unapproved content implementation.


## 15. PCIC descriptor progression confirms prosody as an A1–C2 curriculum

The official PCIC inventories for A1–A2, B1–B2 and C1–C2 were re-opened and compared heading by heading. This makes an important correction to the prioritization: **rhythm, pauses and the phonological group are explicitly present already at A1–A2**, not only at advanced levels. B1–B2 adds pause–syntax/information correspondence and tempo; C1–C2 adds paralinguistic pauses and adaptation of rhythm/tempo to discourse structures.

The descriptor-to-claim matrix is now recorded in section 10.4 of PCIC-DETAILED-INVENTORY-MAPPING-2026-11-29.md. It distinguishes five PCIC headings: articulatory base, intonation, syllable/stress, rhythm/pauses/time, and phonemes/variants. Repository evidence is classified as follows:
- Articulatory base: partial/distributed.
- Intonation: partial/distributed; grammatical/pragmatic contexts exist, but no systematic melodic-unit/contour curriculum.
- Syllable/stress: real but bounded coverage; syllabification and written/lexical stress exist, but connected-speech resyllabification and phrase-level stress remain unproven.
- Rhythm/pauses/time: strong likely in-scope gap beginning at A1–A2; no substantive article-level owner found.
- Phonemes/variants: partial/distributed, with selected sounds and regional contrasts but no complete allophone inventory.

This is a sharper implementation priority than a generic “pronunciation article” proposal. Any new work should be staged by PCIC level and include perception/production tasks, not merely descriptive notes. No Spanish article body or frontmatter was changed; implementation still requires a scoped decision.
