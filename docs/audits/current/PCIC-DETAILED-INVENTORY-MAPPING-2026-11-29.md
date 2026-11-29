# PCIC detailed inventory mapping — 2026-11-29

**Baseline:** `main` SHA `774c5133fc0297a9e885e95144b237ce875e519a`. This is a structural mapping of PCIC inventory headings to the 208 MDX article tree, not a claim-by-claim verification of every A1–C2 descriptor.

## 1. Grammar — 15 PCIC inventory headings

| PCIC heading | Candidate repository homes | Structural status | Required descriptor-level verification |
|---|---|---|---|
| El sustantivo | `nouns/genero`, `gender-exceptions`, `numero-plural`, `irregular-plurals`, `noun-classes`, `noun-special-cases`, `noun-complements`, `possessive-constructions` | Strong | Subclasses, countability, number, gender, nominal complements, nominal derivation. |
| El adjetivo | `adjectives/adjective-agreement`, `adjective-position`, `meaning-by-position`, `degrees-of-comparison`, `comparison-structures`, `adjective-complements`, `adjective-types-cultos` | Strong | Agreement, position, subclasses, adjective complements, degree. |
| El artículo | `articles/definite-indefinite`, `definite-vs-indefinite`, `zero-article`, `special-cases`, `articles-with-names`, `neutral-lo` | Strong | Reference/genericity, omission, proper names, contractions, neuter `lo`. |
| Los demostrativos | `pronouns/demonstrative-pronouns` | Present; phrase-level depth unproven | Determiner/pronoun distinction, spatial/temporal/discourse deixis, agreement. |
| Los posesivos | `pronouns/possessive-pronouns`, `nouns/possessive-constructions`, `pronouns/body-parts-possession` | Present across categories | Unstressed/stressed forms, placement, article compatibility, relational possession. |
| Los cuantificadores | `adjectives/quantifiers`, `quantifiers-advanced`, `adverbs/muy-mucho-tan-tanto`, numerals/fractions | Present across categories | Quantifier subclasses, scope, polarity, agreement, nominal/adverbial uses. |
| El pronombre | `pronouns/**` (personal, object, reflexive, reciprocal, indefinite, interrogative, exclamative, relative, `se`) | Strong | Clitic paradigms, doubling, placement/climbing, null subjects, leísmo/laísmo/loísmo. |
| El adverbio y las locuciones adverbiales | `adverbs/**`, `prepositions/time`, `prepositions/place`, discourse connectors | Present; locution inventory pending | Classes, locutions, focus/stance, degree, polarity, syntactic scope. |
| El verbo | `verbs/**`, `tenses/**`, `moods/**`, `periphrases/**` | Strong | Paradigms, tense/aspect/mood, voice, non-finite forms, defective/irregular and regional forms. |
| El sintagma nominal | nouns, articles, adjectives, demonstratives, possessives, quantifiers, pronouns | Embedded across categories | Determiner order, agreement, modifiers, complements/adjuncts, coordination, nominalization. |
| El sintagma adjetival | adjective type/complement/degree/comparison articles | Partial as explicit phrase unit | Phrase heads, degree modifiers, complements, comparison syntax. |
| El sintagma verbal | verbs, periphrases, verb-preposition pairs, object-pronoun placement | Embedded across categories | Auxiliary chains, clitic placement/climbing, complements, valency, non-finite clauses. |
| La oración simple | `sentence-structure/**`, questions, negation, agreement, word order, valency, predicative complements | Strong | Clause functions, argument structure, copular clauses, impersonal/passive `se`, information structure. |
| Oraciones compuestas por coordinación | `conjunctions/coordinating`, `sentence-structure/compound-complex`, punctuation/connectors | Present; subtype mapping pending | Additive, adversative, disjunctive, distributive, explanatory coordination; punctuation. |
| Oraciones compuestas por subordinación | `conjunctions/subordinating`, subordinate/relative/conditional/concessive/consecutive/comparative/modal/reported-speech pages | Strong | Clause families, finite/non-finite subordination, mood selection, tense concordance. |

**Interim judgement:** all 15 PCIC grammar headings have plausible canonical homes. This is not yet proof that every levelled descriptor is covered. Phrase-level syntax (nominal, adjectival, verbal) is distributed across categories and requires section-level evidence; coordination needs subtype-level reconciliation.

## 2. Pronunciation and prosody — five PCIC headings

| PCIC heading | Current paths | Status | Required check |
|---|---|---|---|
| La base de articulación | `fundamentals/alphabet-pronunciation`, `reading-rules`, regional pages | Partial | Articulatory setting, vowel/consonant articulation, syllable preference and regional habits. |
| La entonación | questions, tag questions, modality/speech acts, interjections | Partial/embedded | Melodic-unit segmentation; declarative, interrogative, exclamative contours; vocatives, lists, coordination and speech acts. |
| La sílaba y el acento | `spelling/accent-marks`, `diphthongs-hiatus`, `stress-and-accents-review`, `alphabet-pronunciation` | Partial | Phonetic syllable structure, syllabification/resyllabification, lexical stress and accentual patterns. Written accentuation is not a substitute. |
| El ritmo, las pausas y el tiempo | No dedicated path apparent in 208-page inventory | Likely explicit gap; body-level check pending | Rhythm, timing, pause placement, speech rate and phrasing. |
| Los fonemas y sus variantes | `alphabet-pronunciation`, `reading-rules`, regional phonology pages | Partial/distributed | Complete phoneme/variant inventory, allophony, environments, dialect variation and intelligibility. |

The inspected `alphabet-pronunciation.mdx` covers five vowels, selected consonant contrasts, /r/ vs /ɾ/, /x/, /θ/ vs /s/, yeísmo variants and a short stress section. It does not itself establish complete PCIC coverage of syllabification, resyllabification, intonation, rhythm, pauses or timing. `stress-and-accents-review.mdx` explicitly identifies itself as a quick review; the full orthographic stress article is `spelling/accent-marks.mdx`.

## 3. Orthography — four PCIC headings

| PCIC heading | Current paths | Status | Required check |
|---|---|---|---|
| Ortografía de letras y palabras | `spelling/b-v`, `c-z-s-g-j`, `h-y-ll`, `special-letters`, `loanwords-proper-names`, `capitalization` | Strong structural home | Full grapheme/word spelling and current RAE recommendations. |
| Acentuación gráfica | `spelling/accent-marks`, `diphthongs-hiatus` | Strong | Diacritic accents, interrogative/exclamative forms, compounds and current changes. |
| Puntuación | `spelling/punctuation-capitalization`, questions, exclamations, direct/reported speech | Strong | Clause punctuation, dialogue, quotation and complex sentence punctuation. |
| Abreviaturas y siglas | No dedicated path apparent | Candidate gap | Inspect `special-letters` and `loanwords-proper-names`; add concise canonical coverage if absent. |

## 4. Functions — six PCIC headings (adjacent communicative scope)

| PCIC heading | Candidate paths | Status |
|---|---|---|
| Dar y pedir información | question formation, interrogative pronouns, reported speech | Partial; function-to-exponent index needed. |
| Expresar opiniones, actitudes y conocimientos | modality/speech acts, subjunctive triggers, epistemic constructions, stance adverbs | Partial; distinguish form from communicative value. |
| Expresar gustos, deseos y sentimientos | gustar-type verbs, subjunctive, ojalá/como si, emotion/state verbs | Present; verify range and register. |
| Influir en el interlocutor | imperative, modal periphrases, requests, permission/obligation | Present; verify mitigation and register. |
| Relacionarse socialmente | address forms, politeness, interjections, greetings/social formulas | Partial; systematic inventory not identified. |
| Estructurar el discurso | connectors, fillers, focus/stance, interjections, ellipsis/dislocation | Partial; verify sequencing, reformulation and turn-management functions. |

## 5. Pragmatic tactics and strategies — three PCIC headings

| PCIC heading | Candidate paths | Status |
|---|---|---|
| Construcción e interpretación del discurso | connectors/fillers, ellipsis, dislocation, focus, reported speech | Partial; map discourse relations, reference, deixis and interpretation. |
| Modalización | modality/speech acts, subjunctive, modal periphrases, stance adverbs | Present structurally; verify epistemic, deontic, evaluative, evidential and mitigation distinctions. |
| Conducta interaccional | address forms, politeness, interjections, questions, tag questions | Partial; audit turn-taking, repair, mitigation, social distance and register. |

## 6. Scope boundary

PCIC also includes genres/textual products, general and specific notions, cultural references, sociocultural knowledge, intercultural skills and learning procedures. These should be scope-decided, not silently counted as missing grammar. A grammar reference may cross-link selected items without claiming to reproduce the whole PCIC curriculum.

## 7. Verification method

For each mapping, the next pass must read the complete canonical article and corresponding levelled PCIC inventory section; record exact descriptor → exact article section; classify `covered`, `embedded`, `partial`, `missing` or `out-of-scope`; and record claim-level source verification separately from topic presence. Merely naming or cross-linking a phenomenon does not count as coverage.

## 8. Official sources

- [PCIC — Plan general de la obra](https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/plan.htm): inventory headings.
- [PCIC — Introducción general](https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/introduccion.htm): organization, level progression and component boundaries.
- [PCIC — Pronunciación A1–A2 inventory](https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/niveles/03_pronunciacion_inventario_a1-a2.htm): detailed phonetic/prosodic descriptors.

**Status:** top-level structural mapping complete; descriptor-level and claim-level audit remains open. No article bodies changed.
