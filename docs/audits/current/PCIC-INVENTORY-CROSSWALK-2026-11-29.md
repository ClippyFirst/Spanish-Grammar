# PCIC inventory crosswalk — Spanish Grammar — 2026-11-29

**Repository:** `ClippyFirst/Spanish-Grammar`  
**Baseline:** `main` at `774c5133fc0297a9e885e95144b237ce875e519a`  
**Audit branch:** `audit/coverage-benchmark-2026-11-29`  
**Purpose:** assess whether the 208-article Ukrainian-language Spanish grammar reference has sufficient topic breadth against the Instituto Cervantes PCIC inventories. This is a domain-level first pass, not a completed item-by-item linguistic verification.

## 1. Benchmark structure

The official PCIC is broader than a grammar-only syllabus. Its inventory is organized into 13 numbered sections:

1. Objetivos generales
2. Gramática
3. Pronunciación y prosodia
4. Ortografía
5. Funciones
6. Tácticas y estrategias pragmáticas
7. Géneros discursivos y productos textuales
8. Nociones generales
9. Nociones específicas
10. Referentes culturales
11. Saberes y comportamientos socioculturales
12. Habilidades y actitudes interculturales
13. Procedimientos de aprendizaje

The PCIC groups these into five components: grammatical (grammar, pronunciation/prosody, orthography), pragmatic-discursive (functions, pragmatic tactics/strategies, discourse genres/textual products), notional (general and specific notions), cultural (cultural references, sociocultural knowledge/behaviour, intercultural skills/attitudes), and learning (learning procedures). It is therefore incorrect to treat PCIC as 13 grammar categories or to require this grammar reference to reproduce every cultural/learning inventory.

The PCIC also distinguishes levels of first use from levels of systematic grammatical treatment. A grammatical phenomenon may be introduced earlier through functions and only systematized at a later grammar level. A crosswalk must map the phenomenon and its treatment, not just compare A1–C2 labels.

Primary source:
- Instituto Cervantes, [Introducción general del PCIC](https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/introduccion.htm)
- Instituto Cervantes, [Plan general de la obra](https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/plan.htm)
- Instituto Cervantes, [Índice del PCIC](https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/indice.htm)
- Council of Europe, [CEFR Companion Volume](https://www.coe.int/en/web/common-european-framework-reference-languages)

## 2. Current content baseline

A fresh recursive tree count on baseline main confirms **208 MDX articles across 17 categories**:

| Category | Articles |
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

The repository's historical matrix reconciles 323 checklist requirements with 208 canonical articles. It explicitly says that `full/embedded` means a canonical treatment was mapped, not that every claim, example, translation or regional label has been source-verified. The 323-item checklist and the PCIC inventories are different source systems and should not be treated as equivalent denominators.

## 3. PCIC-to-repository domain crosswalk

Status definitions:
- **Strong structural home:** visible canonical topic(s) exist and the domain is explicitly represented.
- **Partial / depth unproven:** related pages exist, but the full inventory or required subdimensions have not been item-mapped or content-reviewed.
- **Out of product scope (provisional):** the inventory is not part of a grammar reference's core promise; record this deliberately rather than calling it covered.
- **Not assessed:** evidence is insufficient for a conclusion.

| PCIC inventory | Repository homes / evidence | First-pass status | What remains |
|---|---|---|---|
| 1. General objectives | Product/architecture docs, not grammar articles | Out of content scope | Keep the learner as social agent / intercultural speaker / autonomous learner in product framing, not as grammar-topic count. |
| 2. Grammar | 17 categories; historical 323→208 matrix; verbs, moods, tenses, syntax, pronouns, articles, etc. | Strong structural home; content depth unproven | Build the actual PCIC grammar item → canonical page/section crosswalk. Check forms, meanings, functions, exceptions, levels of systematic treatment and cross-page dependencies. |
| 3. Pronunciation and prosody | `fundamentals/alphabet-pronunciation.mdx`, `fundamentals/reading-rules.mdx`; pronunciation hints also in regional and spelling articles | **Partial; highest-priority gap candidate** | The inspected alphabet article covers vowels, selected consonants, regional realizations and a short stress section. It does not visibly provide a systematic treatment of syllable structure, intonation contours, speech-melody segmentation, rhythm, pauses/time, connected speech and prosodic realization of speech acts. Verify whether any other page closes each PCIC item; otherwise add a focused prosody inventory/page(s). |
| 4. Orthography | 11 `spelling` articles; inspected `accent-marks.mdx` and `punctuation-capitalization.mdx` | Strong structural home; depth unproven | Map PCIC letter/word spelling, graphic accentuation, punctuation, abbreviations and sigla. Check whether orthographic variants and accentuation are covered at the appropriate level. |
| 5. Functions | `sentence-structure/modality-speech-acts.mdx`, questions, requests/imperatives, social interaction and other distributed constructions | Partial / distributed | Map all six PCIC function groups: giving/requesting information; opinions/attitudes/knowledge; tastes/wishes/feelings; influencing interlocutor; social relations; discourse structuring. A topic's existence does not prove that the communicative functions and exponents are covered. |
| 6. Pragmatic tactics and strategies | `discourse-connectors.mdx`, `discourse-fillers.mdx`, `modality-speech-acts.mdx`, reported speech, focus/dislocation/micro-constructions | Partial / distributed | Map reference maintenance, connectors, information structuring, reformulation, discourse operators/contact markers, deixis, marked order, inference/implicature, irony, metaphor, intensification, focalization, mitigation, politeness and interactional control. |
| 7. Discourse genres and textual products | Some discourse/textual and reported-speech material, but no verified genre inventory | Not assessed / likely adjacent scope | Decide whether the product includes genre reference. If yes, map oral/written genres, samples and macrofunctions. If not, explicitly scope-exclude genre cataloguing while retaining grammar/discourse features needed to explain constructions. |
| 8–9. General and specific notions | Lexical-semantic content appears in articles and word-formation; no complete notional inventory | Provisional out of core grammar scope | Do not inflate grammar completeness claims with vocabulary/notional inventories. Include only lexical-semantic distinctions that are necessary to explain grammar or the Ukrainian contrast. |
| 10–12. Cultural, sociocultural and intercultural inventories | Regional category and usage notes; regional audit is separate | Out of core grammar scope; adjacent contextual evidence | Keep culture and sociocultural behaviour separate from grammatical coverage. For grammar claims involving address, politeness, forms of treatment or register, cite the relevant variety/community evidence. |
| 13. Learning procedures | Product/architecture docs and optional learning support | Out of content scope | Not a grammar-topic count. Avoid turning the reference into a mandatory course/LMS unless the product scope changes. |

## 4. Direct observations from source inspection

### 4.1 Pronunciation/prosody

The inspected `alphabet-pronunciation.mdx` has sections for vowels, key consonants, selected grapheme/phoneme contrasts, stress (briefly), and Ukrainian-speaker errors. The separate `reading-rules.mdx` covers selected C/G/Q/R/RR/Y/LL/B/V/X patterns. These are useful foundations, but they are not evidence of a complete PCIC pronunciation/prosody inventory.

The PCIC's own index lists, among other things:
- articulation basis and general Spanish characteristics;
- intonation and segmentation into melodic units;
- declarative and interrogative contours;
- intonation associated with different speech acts;
- syllable and stress;
- rhythm, pauses and timing;
- phonemes and their variants.

**Disposition:** mark this domain partial until each listed item is mapped to a concrete explanatory section and example. If no owner exists, create a focused pronunciation/prosody page rather than enlarging the general alphabet article indiscriminately.

### 4.2 Orthography

The repository has a dedicated spelling category. Inspected material includes graphic accent rules and diacritics, punctuation, capitalization, vocatives, clause punctuation, connectors, quotation/direct speech, abbreviations and sigla. This is a promising match to PCIC's spelling inventory.

**Disposition:** structurally strong; still needs an item-level crosswalk for letters/words, accentuation, punctuation, abbreviations and acronyms, and a claim-level review of high-risk rules.

### 4.3 Functions and pragmatics

The repository has a speech-act/modality article with epistemic and deontic modality, volition, imperative/exhortation/politeness, mitigation and speaker stance. It also has separate discourse connectors, fillers, interjections, questions and reported speech. This shows real coverage, but it is distributed rather than organized against the PCIC function/strategy inventories.

**Disposition:** partial until each PCIC function/strategy has an explicit canonical owner and representative exponents/examples, including register and regional scope.

## 5. Required next deliverables

1. **PCIC grammar crosswalk:** every PCIC grammar inventory item mapped to a canonical article and exact section; dispositions `covered`, `embedded`, `partial`, `missing`, `out-of-scope`, `needs-research`.
2. **Pronunciation/prosody crosswalk:** every PCIC item (articulation, intonation, syllable/stress, rhythm/pauses/time, phoneme variants) mapped to an explanation and example.
3. **Functions crosswalk:** all six PCIC function groups mapped to canonical constructions/exponents and contextual examples.
4. **Pragmatic tactics crosswalk:** discourse construction/interpretation, modalization and interactional behaviour mapped separately.
5. **Orthography crosswalk:** letters/words, accentuation, punctuation, abbreviations and sigla.
6. **Scope ledger:** explicit decisions for genres, notions, cultural inventories and learning procedures.
7. **Claim-level review:** high-risk rules and examples, with precise source locators; distinguish normative status, frequency, register, geography and documented learner errors from transfer hypotheses.

## 6. Completion criteria

The repository may be described as **broadly structured** based on its 208 articles and 17 categories. It must not be described as **fully PCIC-complete** until the grammar, pronunciation/prosody, orthography, functions and pragmatic-strategy crosswalks have no unresolved in-scope items, and until examples and high-risk claims have been source-reviewed. The broader cultural, notional, genre and learning inventories require explicit scope decisions rather than silent omissions.

## 7. Source references

- [PCIC — Introducción general](https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/introduccion.htm)
- [PCIC — Plan general de la obra](https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/plan.htm)
- [PCIC — Índice](https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/indice.htm)
- [PCIC — Introducción a Gramática](https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/niveles/02_gramatica_introduccion.htm)
- [PCIC — Introducción a Funciones](https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/niveles/05_funciones_introduccion.htm)
- [PCIC — Tácticas y estrategias pragmáticas](https://cvc.cervantes.es/ensenanza/biblioteca_ele/diccio_ele/diccionario/tacticasestrategpragma.htm)
- [CEFR Companion Volume](https://www.coe.int/en/web/common-european-framework-reference-languages)
- [Historical topic coverage matrix](../../roadmap/TOPICS-COVERAGE-MATRIX-2026.md)
- [Comprehensive competency audit](./COMPREHENSIVE-COMPETENCY-AUDIT-2026-10-18.md)


## 8. Detailed heading-level map

The companion [PCIC-DETAILED-INVENTORY-MAPPING-2026-11-29.md](./PCIC-DETAILED-INVENTORY-MAPPING-2026-11-29.md) now maps all 15 PCIC grammar headings, five pronunciation/prosody headings, four orthography headings, six function groups and three pragmatic-strategy groups to candidate canonical article families. It distinguishes strong structural homes from partial phrase-level, prosodic and pragmatic coverage. This companion is a heading-level map only; exact descriptor-to-section reconciliation and claim-level source review remain open.


## 9. Pronunciation/prosody crosswalk — direct body verification checkpoint

The companion detailed map now includes a page-by-page body verification of the main candidate owners. It confirms that syllable division, diphthongs/triphthongs/hiatus and lexical/written stress have real coverage, while phrase stress, melodic-unit segmentation, systematic intonation contours, rhythm, pause types, phonological groups, tempo and connected-speech resyllabification remain partial or unproven.

The questions and tag-question pages teach local intonational/pragmatic contexts; the discourse-fillers page mentions pause-related functions; the punctuation page explicitly warns that a comma is not simply a pause. These are useful adjacent owners, not a complete prosody curriculum. The relative-clauses page inspected in this pass is draft-status and is not counted as verified evidence.

The strongest in-scope gap candidate remains rhythm and pauses, which PCIC introduces already at A1–A2. A focused pronunciation/prosody architecture should be scoped before adding any article; do not overload the alphabet or reading-rules pages, and do not collapse pronunciation, orthography and prosody into one undifferentiated topic.


## 10. Pronunciation/prosody descriptor-to-owner crosswalk and bounded gap architecture

A direct check of the official PCIC pronunciation inventories confirms that rhythm, pauses and the phonological group are explicit from A1–A2 and develop through B1–B2 and C1–C2. The progression includes obligatory, virtual and filled pauses; phonological-group extent; pause restrictions within syntactic groups; pause–syntax/information-structure correspondence; tempo; and paralinguistic/emotional pauses. [PCIC index](https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/indice.htm), [A1–A2 inventory](https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/niveles/03_pronunciacion_inventario_a1-a2.htm), [B1–B2 inventory](https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/niveles/03_pronunciacion_inventario_b1-b2.htm), [C1–C2 inventory](https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/niveles/03_pronunciacion_inventario_c1-c2.htm).

### Current disposition by domain

| PCIC domain | Existing owner(s) | Disposition |
|---|---|---|
| Articulatory base | `fundamentals/alphabet-pronunciation.mdx`; regional pages | Partial; selected segmental contrasts and regional realizations, not a full articulatory progression. |
| Intonation | `questions.mdx`, `tag-questions.mdx`, `modality-speech-acts.mdx`, `interjections.mdx` | Partial/distributed; local contours and speech-act notes, no systematic melodic-unit and contour curriculum. |
| Syllable and lexical stress | `diphthongs-hiatus.mdx`, `accent-marks.mdx`, `stress-and-accents-review.mdx`, `alphabet-pronunciation.mdx` | Real but partial coverage; written accent rules remain distinct from phonetic stress and phrase rhythm. |
| Rhythm, pauses and timing | `discourse-fillers.mdx`, `punctuation-capitalization.mdx` | **Strong likely in-scope gap**; filler mentions and punctuation warnings do not teach rhythm, pause types, phonological groups, tempo or pause–syntax alignment. |
| Phonemes and variants | `alphabet-pronunciation.mdx`; regional pages | Partial selected coverage. |
| Connected speech/resyllabification | `alphabet-pronunciation.mdx`; `reading-rules.mdx` | Unproven; keep separate from the rhythm/pause gap until exact PCIC 3.1.2 and 5.3 descriptor mapping is completed. |

### Bounded implementation proposal — not yet authorized

One focused page under the existing `fundamentals` category is the smallest adequate owner for PCIC §4:

- proposed path: `src/content/es/fundamentals/rhythm-pauses-timing.mdx`;
- proposed scope: PCIC 4.1–4.2 only;
- progression: A1–A2 rhythm perception and pause types; B1–B2 phonological groups, no-pause combinations, pause–syntax/information alignment and tempo; C1–C2 paralinguistic pauses and discourse-sensitive rhythm/tempo;
- exclusions: detailed intonation contours, lexical stress/tilde, segmental phoneme inventory and connected-speech resyllabification remain cross-linked or separately assessed.

The companion detailed map specifies the section outline, exact descriptor progression, cross-links and review requirements. No article or navigation change was made. This is a bounded proposal for a later implementation decision, not an instruction to create the page now.


## 2.1 Live-tree baseline recheck — 2026-12-01

A fresh recursive Git tree inventory was run against the current PR #32 head `c82d242d343687e1e0900ce5ab423c2f7ec8aa07` (the audit/integration base). The result is **208 article MDX files across 17 category directories**, with no nested/out-of-pattern MDX files under `src/content/es/`:

| Category | Live count |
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

This matches the earlier `main` baseline count in Section 2 exactly. The count verifies the repository's current article/category structure only; it does not verify PCIC descriptor coverage or claim-level correctness. The tree response was complete (`truncated: false`).


## Progress record — 2026-12-01: PCIC §4 rhythm/pause source reconciliation

Opened the official A1–A2, B1–B2 and C1–C2 pronunciation inventories and reconciled §4.1–4.2 descriptor progression in the detailed crosswalk. The audit now records: A1–A2 rhythmic tendency, obligatory/virtual/filled pauses and phonological group; B1–B2 no-pause syntactic groupings, pause–syntax/information alignment and andante tempo; C1–C2 emotional/paralinguistic pauses and discourse-sensitive tempo. Exact examples and section locators are recorded in the companion detailed mapping. The gap remains in-scope and unresolved: adjacent filler/punctuation articles do not provide the required instruction. This is a source-audit checkpoint, not article implementation or PCIC closure.
