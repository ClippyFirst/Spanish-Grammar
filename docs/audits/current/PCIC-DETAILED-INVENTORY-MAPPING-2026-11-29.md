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


## 9. Source-level spot check — pronunciation, prosody and communicative functions

The following live article bodies were inspected on the audit branch:

| Article | Observed content | PCIC implication |
|---|---|---|
| `fundamentals/alphabet-pronunciation.mdx` (3,746 chars) | Five-vowel system, selected consonant contrasts, j/g, c/z/s, r/rr, ll/y, h, regional seseo/distinción and yeísmo, plus a short stress section. | Useful orientation page, but not a full phoneme/allophone inventory or systematic articulation-basis description. |
| `fundamentals/reading-rules.mdx` (2,942 chars) | Orthographic reading rules for c/g/q, r/rr, y/ll, b/v and x; some spelling-to-sound correspondences. | Complements the alphabet article; does not substitute for allophony, syllable phonology or prosody. |
| `spelling/diphthongs-hiatus.mdx` (2,646 chars) | Open/closed vowels, diphthongs, triphthongs, hiatus, syllable division and written accent interaction. | A real owner for syllable structure and vowel sequences; still check stress assignment and resyllabification in connected speech. |
| `spelling/stress-and-accents-review.mdx` (2,845 chars) | A quick review of stress classes, diacritic tilde, diphthongs/hiatus and common traps. | Explicitly a review aid, not the primary comprehensive account; use `spelling/accent-marks.mdx` as the canonical orthographic owner. |
| `sentence-structure/questions.mdx` (4,362 chars) | Polar/wh questions, qué/cuál, direct/indirect questions, echo questions, politeness and tag questions. | Provides some question-related intonation context, but a dedicated intonation inventory remains unproven. |
| `sentence-structure/modality-speech-acts.mdx` (4,981 chars) | Epistemic/deontic modality, volition, imperative/exhortation, politeness, mitigation, speaker stance and information source. | Strong functional material for opinions, attitudes and influencing interlocutors; still needs PCIC function-to-exponent mapping and interactional examples. |
| `sentence-structure/interjections.mdx` (3,722 chars) | Interjection classes, contrast with exclamative clauses and discourse markers, punctuation, register and variation. | Useful interactional coverage; not equivalent to a systematic discourse-marker, turn-taking or repair inventory. |
| `sentence-structure/reported-speech.mdx` (3,590 chars) | Reported statements, questions and directives; tense reference, deixis and Ukrainian contrast. | Supports discourse interpretation and reporting functions; does not close the full PCIC pragmatic-strategy inventory. |

### Refined dispositions

- **Syllable and stress:** there is more than a bare alphabet overview: diphthongs/hiatus and orthographic accent rules have dedicated articles. However, the PCIC distinction between written accentuation, phonological stress and prosodic phrasing must remain explicit. Syllabification in citation forms is not proof of resyllabification in connected speech.
- **Intonation:** questions and speech-act articles provide partial/embedded evidence. No inspected page establishes a systematic map of melodic-unit segmentation, declarative/interrogative/exclamative contours, list intonation, vocative contours and intonation by illocutionary force.
- **Rhythm, pauses and timing:** no dedicated owner was identified in the 208-article inventory. Keep this as a likely in-scope gap candidate until a complete body/path search rules out distributed coverage.
- **Phonemes and variants:** the alphabet and reading-rules articles cover selected contrasts and regional variants, but not yet a complete phoneme/allophone inventory with environments and variation.
- **Functions/pragmatics:** modality/speech acts, questions, reported speech and interjections are real content, not merely catalog placeholders. The unresolved work is to map the PCIC function/strategy descriptors to exact sections, contexts, exponents and register labels rather than to add duplicate overview pages.

**No Spanish article body was changed.** These are source-level audit refinements, not final closure or missing-topic declarations.


## 10. Descriptor-level audit — PCIC pronunciation and prosody (A1–C2)

The three official levelled inventories were opened and compared with the current 208-article tree:
- A1–A2: https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/niveles/03_pronunciacion_inventario_a1-a2.htm
- B1–B2: https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/niveles/03_pronunciacion_inventario_b1-b2.htm
- C1–C2: https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/niveles/03_pronunciacion_inventario_c1-c2.htm

The PCIC's five pronunciation/prosody headings are not five interchangeable topic labels: each contains levelled descriptors and a progression in perception, identification, production, contextual variation and discourse interpretation. The following is a first descriptor-level disposition, not a claim that the entire PCIC inventory has been exhausted.

| PCIC heading and descriptor family | Level progression visible in PCIC | Repository evidence inspected | Disposition and next verification |
|---|---|---|---|
| 1. Base de articulación / articulatory setting | A1–C2: general Spanish articulation, vowel quality, articulatory tension, syllable preference, regional accent and geographic/social habits. | alphabet-pronunciation.mdx explains five vowels and selected consonants; reading-rules.mdx maps selected graphemes to sounds; regional-overview.mdx and regional phonology articles describe selected regional contrasts. | Partial. The current orientation is useful but does not establish a coherent articulatory-setting account, full vowel/consonant articulatory descriptions or systematic links between register and articulation. Keep grapheme rules separate from phonetic description. |
| 2. Entonación / intonation | A1–A2: melodic-unit segmentation, punctuation correspondence, phrase length, vocatives, lists, simple/complex clauses, declarative contours, absolute/relative/wh questions and basic speech acts. B1–B2: parentheticals, fronted complements, subordinate clauses, nuanced statement contours, enumerations, polite/alternative questions and directive contours. C1–C2: reading vs spontaneous speech, ambiguity resolved by intonation, marked word order, rhetorical/reiterative/exclamative questions, affect, irony and emphatic contours. | questions.mdx covers polar/wh, direct/indirect, echo and tag questions; modality-speech-acts.mdx covers speech-act force, politeness, mitigation and stance; interjections.mdx explicitly notes dependence on intonation and context. | Partial / distributed. No inspected page provides a systematic melodic-unit segmentation method or contour inventory by sentence type and illocutionary force. Add explicit evidence for vocative, list, parenthetical, coordination/subordination, irony and information-structure contours. |
| 3. La sílaba y el acento / syllable and stress | A1–A2: open/closed syllables, syllable structures, diphthongs/triphthongs, resyllabification, stress correlates, lexical stress, stress classes and accentual patterns. B1–B2: complex consonant clusters, resyllabification, stress/tilde relations, tonic/atonic grammatical categories and dialectal/lexical stress variation. C1–C2: advanced resyllabification, morphologically conditioned stress, stress alternations and emphatic stress. | diphthongs-hiatus.mdx covers syllable division, diphthongs, triphthongs and hiatus; accent-marks.mdx covers orthographic accentuation; alphabet-pronunciation.mdx and stress-and-accents-review.mdx provide short stress orientation/review. | Partial, not absent. Distinguish orthographic tilde rules from phonological stress and prosodic phrasing. Check whether syllabic quantity, consonant-cluster division, stress correlates, morphologically conditioned stress and connected-speech resyllabification are explicitly taught. |
| 4. El ritmo, las pausas y el tiempo / rhythm, pauses and timing | A1–A2: rhythm perception, obligatory/virtual/filled pauses, hesitation vowels/consonants, discourse markers and the phonological group. B1–B2: rhythmic sequences, no-pause groupings, syntax/information structure and tempo. C1–C2: paralinguistic/emotional pauses and tempo adapted to discourse structure. | Interjections and discourse-fillers provide adjacent material for some hesitation/filler phenomena; the inspected inventory has no dedicated rhythm/pause/timing article. | Likely explicit in-scope gap candidate. Search all article bodies for exact coverage of rhythmic timing, speech rate, pause types, phonological group and pause-syntax correspondence. If no sufficiently deep owner exists, create a focused prosody owner rather than overloading alphabet-pronunciation. |
| 5. Los fonemas y sus variantes / phonemes and variants | A1–A2: five vowels, core consonants, basic phoneme contrasts and regional systems (including yeísmo and seseo/distinción). B1–B2: more detailed articulation, connected-speech vowel behaviour, consonant realizations and regional variation. C1–C2: register-conditioned reduction/lenition, deletion, assimilation and fine-grained geographic/social variants. | alphabet-pronunciation.mdx and reading-rules.mdx cover selected contrasts; seseo-ceceo-distincion.mdx distinguishes /s/ and /θ/ systems; regional-overview.mdx gives a broad map of variation. | Partial / distributed. A few contrasts are described well, but the inspected set does not establish a full phoneme/allophone inventory with conditioning environments and register/geographic scope. Continue with yeísmo, /s/ weakening, /d/ deletion, intervocalic /b d g/, aspiration and other high-impact variants in their regional owners. |

### High-value descriptor findings

1. **Intonation is a major, level-progressive inventory**, not just a question-mark or question-formation topic. The PCIC starts with melodic-unit segmentation and basic contours at A1–A2, then adds parentheticals, subordinate clauses, speech-act contours and increasingly nuanced interpretation through C1–C2.
2. **Syllable and stress coverage is real but partitioned.** The diphthong/hiatus article is a legitimate owner for phonological syllable structure; the accent-marks article is an orthographic owner. Neither alone proves the full PCIC stress and prosody sequence.
3. **Rhythm, pauses and timing are more specific than discourse fillers.** Filled pauses and hesitation markers are only one subset; rhythm, tempo, phonological groups, syntactically constrained pauses and paralinguistic timing need separate evidence.
4. **Regional phonology must not be flattened into a Spain/Latin America binary.** PCIC itself gives community- and region-specific patterns for seseo/distinción, yeísmo and other consonantal variants. The repository's country/regional pages are candidate homes, but every claim needs the appropriate geographic and social boundary.
5. PCIC is an inventory of teaching content and progression, not a claim that every bullet requires a standalone page. An embedded treatment can close a descriptor if the explanation, example, register and regional scope are explicit.

### Exact next work

- Search the full Spanish article tree for rhythm, tempo, pause, phonological group, resyllabification and connected-speech explanations; distinguish mention from instruction.
- Map each PCIC intonation descriptor to the exact section of questions, speech acts, interjections, word order and any other genuine owner.
- Audit the high-impact allophonic/regional inventory against regional pages and source locators.
- Keep written accentuation, lexical stress, phrase stress and intonation as separate evidence dimensions.

**No article content or frontmatter was changed.** This section records source-level descriptor findings and targeted coverage questions; it does not certify PCIC completion.


### Section 10.1. Repository-tree and adjacent-page search — rhythm, pauses and intonation

A recursive tree read of the current audit-branch commit found 453 tracked repository entries and no dedicated file named for prosody, intonation, phonetics, phonology or rhythm. The pronunciation-related content is concentrated in the alphabet/pronunciation article, spelling/stress articles and regional phonology articles. This file-name check is not a complete body search, so it is supporting evidence only.

A targeted body check then covered:
- conjunctions/discourse-fillers.mdx;
- conjunctions/discourse-connectors.mdx;
- sentence-structure/questions.mdx;
- sentence-structure/question-formation.mdx;
- sentence-structure/tag-questions.mdx;
- sentence-structure/word-order.mdx and word-order-review.mdx;
- sentence-structure/interjections.mdx.

The tag-question page has a useful section on how the same tag can express confirmation, surprise, reproach, insistence or a check of shared knowledge. This is pragmatic/intonational awareness, but it does not describe acoustic contour shapes or teach perception/production of melodic patterns. The question and word-order pages explain syntax and discourse function; the inspected bodies do not supply a systematic intonation or pause inventory. The discourse-fillers and connectors pages classify lexical/discourse functions rather than rhythm, timing or prosodic phrasing. The interjection article notes context dependence, but does not close the PCIC contour descriptors.

**Refined judgement:** the likely rhythm/pauses/timing gap is better supported than in the initial filename-only pass. No dedicated owner was found, and the inspected adjacent pages do not close the A1–C2 descriptors for rhythm, obligatory/virtual/filled pauses, phonological groups, tempo and pause-syntax correspondence. Before opening an implementation task, complete a broad body-level search across all 208 MDX files for pause, rhythm, tempo, stress-group, syllable resyllabification and connected-speech terms, then record any genuinely embedded treatments. Do not count a mention of intonation in a tag-question explanation as full coverage.


### 10.2. Broad body-level search across all 208 Spanish articles

A recursive tree read identified **208 MDX articles** under `src/content/es/`. A body-level lexical scan was run across all 208 files for Spanish/English terminology associated with:
- rhythm and pauses (`ritmo`, `pausa(s)`, `rhythm`, `pause(s)`);
- timing and speech rate (`tempo del habla`, `velocidad del habla`, `speech rate`);
- phonological/prosodic groups (`grupo fónico`, `grupo prosódico`, `phonological group`);
- connected speech and syllable-boundary processes (`resilabificación`, `sinalefa`, `encadenamiento`, `habla conectada`, `connected speech`);
- intonation and contour (`entonación`, `contorno melódico`, `intonation`, `contour`);
- lexical/phonological stress and syllabification (`acento léxico`, `acento prosódico`, `silabeo`, `sílaba(s)`, `prosodia`).

The lexical scan did not find a dedicated treatment of rhythm, pause types, timing/speech rate, phonological groups or connected-speech resyllabification. Two matches require careful interpretation:
- `diphthongs-hiatus.mdx` is a genuine syllable/vowel-sequence owner: it treats syllable division, diphthongs, triphthongs and hiatus. This is real coverage, not a gap.
- A match for `tempo` in `articles/special-cases.mdx` was a false positive inside the phrase about temporal expressions, not prosodic tempo.

The scan was supplemented by direct reading of the high-signal pages and nearby candidates:
- `fundamentals/alphabet-pronunciation.mdx`: vowels, selected consonant contrasts, regional realizations and a short stress section; no systematic prosodic phrasing or contour inventory.
- `fundamentals/reading-rules.mdx`: orthographic grapheme-to-sound rules; not a connected-speech or rhythm account.
- `spelling/diphthongs-hiatus.mdx`: syllable division and vowel sequences; does not establish resyllabification in connected speech.
- `spelling/stress-and-accents-review.mdx` and `spelling/accent-marks.mdx`: stress classes and written accentuation; neither is a full account of phrase stress, rhythm or timing.
- `sentence-structure/question-formation.mdx`, `questions.mdx` and `tag-questions.mdx`: intonation is relevant to questions and tag pragmatics, but no contour shapes or systematic perception/production progression are taught.
- `sentence-structure/word-order.mdx`: information structure and intonation can help explain alternative orders, but this is not an intonation curriculum.
- `sentence-structure/interjections.mdx`, `conjunctions/discourse-fillers.mdx` and `discourse-connectors.mdx`: useful pragmatic/discourse content, but filler inventories are not equivalent to a pause/rhythm/tempo system.

### 10.2.1. Refined PCIC dispositions

| Descriptor family | Updated status | Evidence and boundary |
|---|---|---|
| Syllable and vowel sequences | **Partial, with real coverage** | Diphthongs, triphthongs, hiatus and syllable division have a dedicated page. This does not establish connected-speech resyllabification or all PCIC syllable-structure descriptors. |
| Lexical stress and written accent | **Partial, with real coverage** | Accentuation rules and stress classes are present. Written tilde, lexical stress, phrase stress and prosodic phrasing must not be conflated. |
| Intonation | **Partial / distributed** | Question and tag-question pages include intonational relevance and pragmatic force. No systematic contour inventory, melodic-unit segmentation or levelled production/perception sequence was found. |
| Rhythm, pauses and timing | **Strong likely in-scope gap candidate** | No dedicated owner or sufficiently explicit body-level treatment was found for rhythm, pause types, phonological groups, speech rate/tempo and pause-syntax correspondence. Discourse fillers cover only one adjacent subset. |
| Connected speech / resyllabification | **Unproven / likely partial** | No dedicated owner or systematic explanation was found in the 208-file scan. Syllable division in citation forms does not establish boundary resyllabification in running speech. |
| Phonemes and variants | **Partial / distributed** | The alphabet and regional pages cover selected phonemes and regional contrasts, but a complete phoneme/allophone inventory with conditioning environments remains unproven. |

**Conclusion:** the broad search supports promoting rhythm/pauses/timing from a filename-only suspicion to a strong likely in-scope gap candidate. It still does not authorize creating a new article without first checking the intended scope and the precise PCIC descriptor set. If implemented, the focused owner should cover perception and production, rhythm, pause types, tempo/speech rate, phonological groups, syntax/information-structure interactions and regional/register notes; do not overload the alphabet or spelling pages.

**Limitations:** this is a systematic lexical/body scan plus targeted manual inspection, not a semantic proof that no indirect explanation exists. A term may be expressed without the searched label; any newly discovered candidate should be assessed by explanation, examples, constraints and level progression rather than word occurrence alone.


### 10.3. Full 208-article body scan — multilingual lexical sweep and false-positive review

The recursive source tree contains **208 MDX articles** under `src/content/es/`. Every article body was fetched and searched in batches. The second sweep expanded beyond Spanish/English labels to Ukrainian content terms, including phonetic/prosodic vocabulary, rhythm, pauses, tempo, speech rate, stress and syllabification. This was important because the explanatory prose is primarily Ukrainian, while filenames and metadata may be Spanish or English.

**No article body was found that teaches a systematic rhythm–pause–timing framework.** Matches were checked in context rather than counted mechanically:

- `conjunctions/discourse-fillers.mdx` says discourse markers can signal a pause, reformulation or speaker stance. This is a pragmatic use of fillers, not instruction on pause types, placement, duration, phonological grouping or timing.
- `spelling/punctuation-capitalization.mdx` warns that a comma is not merely a pause and should not be inserted solely because a pause is heard. This is a useful orthographic/syntactic warning, not prosody instruction.
- `sentence-structure/relative-clauses.mdx` refers to syntactic and prosodic organization when distinguishing relative-clause interpretations. It does not explain phrase-level prosodic structure or teach its production/perception.
- `micro-constructions/emphatic-reduplication.mdx` notes separate stress/intonational prominence in emphatic repetition. This is construction-specific, not a general stress/intonation system.
- `fundamentals/alphabet-pronunciation.mdx` includes phonetic contrasts, regional pronunciation and a short stress account; it does not cover the PCIC rhythm/pause/timing descriptors.
- `spelling/diphthongs-hiatus.mdx` is a real syllable/vowel-sequence owner; `spelling/accent-marks.mdx` and `spelling/stress-and-accents-review.mdx` are real written-accent/lexical-stress owners. They remain distinct from connected-speech resyllabification and phrase-level prosody.
- `regional/caribbean.mdx`, `regional/colombia-canarias.mdx`, `regional/rioplatense.mdx` and `regional/southern-cone.mdx` mention selected regional phonetic realizations or stress patterns. They do not constitute a systematic allophone inventory or an integrated prosodic account.

The lexical sweep also returned many false positives: “ритм” appeared in generic prose meaning a workflow or pattern; “наголос” in imperative-clitic spelling and regional voseo examples; “фонетичний” in the coordinating conjunction y/e/o alternation and object-pronoun se; “пауза” in discourse-marker or punctuation contexts. These matches were individually interpreted by their surrounding explanation, not treated as evidence of PCIC prosody coverage.

**Refined disposition:**
1. Rhythm, pause types, speech rate/tempo, phonological groups and pause–syntax correspondence: **strong likely in-scope gap candidate**, with no substantive article-level owner found.
2. Connected-speech resyllabification: **unproven / likely partial**; syllable division in words and vowel sequences does not establish resyllabification across word boundaries.
3. Intonation: **partial/distributed**; there are construction-specific and pragmatic mentions, but no systematic melodic-unit segmentation, contour inventory or perception/production progression.
4. Syllables, vowel sequences and lexical stress: **genuine but bounded coverage**; retain the distinction between syllabification, lexical stress, written accentuation, phrase stress and prosodic phrasing.
5. Phoneme/allophone variation: **partial/distributed**; regional pages cover selected contrasts and realizations, not a demonstrated full inventory with conditioning environments.

This is stronger evidence than a filename-only or targeted-page audit, but remains a lexical-plus-contextual semantic audit. It cannot prove that no explanation is expressed using unsearched terminology. Before authoring a new topic, map each PCIC descriptor to an explicit claim, explanation, example, learner operation and CEFR progression, and check for any semantically equivalent passage missed by the term sweep. No article, frontmatter, route or taxonomy file was changed.


### 10.4. PCIC pronunciation/prosody descriptor-to-claim progression (A1–C2)

The official PCIC pronunciation inventories confirm that the five headings are a progressive curriculum, not optional advanced extras. In particular, rhythm, pauses and the phonological group already appear at A1–A2. The full source inventories are:

- A1–A2: https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/niveles/03_pronunciacion_inventario_a1-a2.htm
- B1–B2: https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/niveles/03_pronunciacion_inventario_b1-b2.htm
- C1–C2: https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/niveles/03_pronunciacion_inventario_c1-c2.htm

| PCIC heading | A1–A2 progression | B1–B2 progression | C1–C2 progression | Current repository evidence | Disposition |
|---|---|---|---|---|---|
| 1. Articulatory base | General Spanish articulatory setting, phonation, vowel quality, tension, nasalization and awareness of regional accents. | Compare accents and articulatory realizations across major Spanish-speaking areas. | Register- and context-sensitive articulation, including more careful vs relaxed speech. | alphabet-pronunciation.mdx gives vowels, selected consonant contrasts and a short regional overview; regional articles add selected accent realizations. No systematic articulatory-setting or register-sensitive training path identified. | Partial/distributed |
| 2. Intonation | Segment speech into melodic units; connect punctuation and syntax to unit boundaries; identify/produce basic declarative, interrogative and speech-act contours. | Extend segmentation to dialogue, parentheticals, subordinate clauses and marked orders; produce nuanced assertion, enumeration, interrogative, imperative and volitional patterns. | Distinguish reading from spontaneous speech; resolve syntactic ambiguity through intonation; handle marked order, complex questions, irony, emotion, emphasis and circunflex contours. | questions.mdx, question-formation.mdx and tag-questions.mdx cover question types and pragmatic force; word-order.mdx and relative-clauses.mdx mention information/prosodic interpretation; interjections.mdx and modality-speech-acts.mdx cover speech acts. No contour inventory, melodic-unit segmentation or levelled perception/production progression found. | Partial/distributed |
| 3. Syllable and stress | Recognize open/closed and common syllable structures, syllable nuclei, resyllabification, lexical stress, stress classes and stress-related contrasts. | Handle complex consonant clusters, cross-word resyllabification, prosodic-vs-orthographic accent and tonic/atonic grammatical categories. | Analyze resyllabification that affects meaning or morphology, stress alternations, and syntactically/emphatically conditioned tonic/atonic behavior. | diphthongs-hiatus.mdx covers syllable division, diphthongs, triphthongs and hiatus; accent-marks.mdx and stress-and-accents-review.mdx cover written accent and lexical stress. No systematic connected-speech resyllabification or phrase-level stress progression identified. | Real but bounded coverage |
| 4. Rhythm, pauses and time | Already at A1–A2: perception of Spanish rhythm, obligatory/virtual/filled pauses, discourse fillers and the concept/extent of the phonological group. | Add rhythm-profile features, rhythmic sequences, word combinations that normally disallow pauses, pause distribution aligned with syntax/information structure, and predominant tempo. | Reproduce regular rhythmic models, recognize rhythmic alteration, interpret paralinguistic pauses and adapt rhythm/tempo to discourse structure. | discourse-fillers.mdx only identifies fillers as markers that can signal a pause; punctuation-capitalization.mdx warns that commas are not merely pauses. Neither teaches pause types, phonological groups, rhythm, timing or tempo. No substantive owner found in the 208-article scan. | Strong likely in-scope gap, beginning at A1–A2 |
| 5. Phonemes and variants | Identify and produce vowel and consonant phonemes and their basic articulatory properties and contrasts. | Extend to relaxed vowels, context-conditioned realizations and regional variants in connected speech. | Analyze hyper-/hypo-articulation, vowel reduction/elision, nasalization and detailed social/register/context-conditioned consonant and vowel variants. | alphabet-pronunciation.mdx, reading-rules.mdx and regional pages cover selected sounds and regional contrasts; no full phoneme/allophone inventory with conditioning environments and production progression established. | Partial/distributed |

#### Claims and evidence boundaries

1. **Rhythm/pause coverage is a foundational gap, not just a C1 enrichment.** The A1–A2 inventory already expects perception of rhythm, obligatory and virtual pauses, filled pauses and the phonological group. B1–B2 adds pause–syntax/information correspondence and tempo; C1–C2 adds paralinguistic and structural adaptation. The repository scan found no article that teaches this sequence.
2. **Intonation is not absent, but its coverage is fragmented.** Existing question, tag-question, interjection and speech-act pages are useful owners for their grammatical/pragmatic contexts. They do not replace the PCIC melodic-unit and contour curriculum.
3. **Syllable/stress coverage must not be marked missing wholesale.** The repository genuinely teaches syllable division, vowel sequences and lexical/written stress. The unresolved claims are cross-word resyllabification, phrase-level stress and progression from recognition to production.
4. **Phoneme/allophone coverage is selected, not comprehensive.** A few consonant contrasts and regional features do not establish the full phonemic inventory, allophonic environments or register-conditioned production.
5. **Articulatory base is a separate descriptor family.** It should not be inferred from a list of letter-to-sound rules.

#### Implementation implication

If a new owner is approved, prioritize a focused pronunciation/prosody sequence rather than a single overloaded alphabet article. The first scope should include A1–A2 rhythm and pause foundations, melodic-unit segmentation and basic contours, syllable/stress vs written accent, and the articulatory/phoneme baseline. B1–B2 and C1–C2 additions should then extend syntax–prosody alignment, tempo, discourse pause functions, register and regional variation. This is a scoped implementation recommendation, not authorization to modify article bodies.


## 10.5. Direct page-body verification — pronunciation/prosody owners

A second pass inspected the full bodies of the highest-signal candidate pages on the audit branch. This confirms the difference between real segmental/orthographic coverage and the still-unproven prosodic inventory.

| Page | Verified content in body | What it does not establish |
|---|---|---|
| fundamentals/alphabet-pronunciation.mdx | Five-vowel baseline; selected consonants and grapheme contrasts (j/g, c/z/s, r/rr, ll/y, h); selected regional contrasts; a short lexical-stress note. | No syllable inventory, melodic-unit segmentation, intonation contour system, rhythm, pause taxonomy, phonological group or connected-speech progression. |
| fundamentals/reading-rules.mdx | Orthographic decoding rules for c/g/q/gu/gü, r/rr, y/ll, b/v and x, with selected learner errors. | Grapheme-to-sound rules do not establish phonological processes in running speech, phrase-level prosody or a full allophone inventory. |
| spelling/diphthongs-hiatus.mdx | Syllable division, diphthongs, triphthongs, hiatus and their relationship to written accentuation. | Syllabification in lexical forms does not establish cross-word resyllabification, rhythmic grouping or phrase stress. |
| spelling/accent-marks.mdx and stress-and-accents-review.mdx | Lexical stress classes (aguda, llana/grave, esdrújula, sobresdrújula), written accent rules and diacritic distinctions. | Orthographic tilde rules do not establish intonational prominence, tonic/atonic grammatical categories or phrase-level stress. |
| sentence-structure/questions.mdx and tag-questions.mdx | Question strategies, question-word forms, confirmation tags and contextual notes on intonation/pragmatic interpretation. | No systematic inventory of melodic units or declarative/interrogative/exclamative/imperative contours with perception and production progression. |
| conjunctions/discourse-fillers.mdx | Discourse markers and fillers, including their role in organizing a turn and signalling a pause/reformulation. | Mentioning a pause is not teaching obligatory/virtual/filled pause types, phonological groups, rhythm, timing or tempo. |
| spelling/punctuation-capitalization.mdx | Explicit warning that a comma is not simply a pause; syntactic punctuation and clause boundaries. | Punctuation rules are not a substitute for prosodic phrasing or speech rhythm. |
| sentence-structure/word-order.mdx | Topic/focus, marked order and information structure. | Information structure is relevant to prosody but does not itself teach acoustic contours or their production. |
| sentence-structure/relative-clauses.mdx | A draft page with syntactic and punctuation treatment of relative clauses. | Its current draft status and syntactic focus mean it is not evidence of a verified prosody owner. |

### Refined disposition

1. **Segmental and orthographic foundations are present:** selected phoneme/grapheme correspondences, regional realizations, syllable division, vowel sequences and lexical stress are genuinely taught.
2. **Prosody remains partial/distributed:** question and speech-act pages provide local contexts, but there is no systematic progression for melodic units and intonation contours.
3. **Rhythm and pauses remain the strongest confirmed gap candidate:** the inspected discourse-fillers and punctuation pages do not cover the PCIC A1–A2 foundations (rhythm perception, obligatory/virtual/filled pauses and phonological group), nor B1–C2 extensions (syntax/information-structure alignment, tempo and paralinguistic pause functions).
4. **Connected-speech resyllabification remains unproven:** the current syllable article treats lexical syllabification and vowel sequences, not cross-word boundary processes.
5. **Do not collapse pronunciation into spelling:** a future content plan should keep phoneme/allophone inventory, orthographic decoding, syllable/stress, intonation, rhythm/pauses and connected speech as related but distinct descriptor families.

This body-level verification supports a focused prosody gap proposal, but does not itself authorize article creation or edits. Before implementation, define a bounded page architecture and map each in-scope PCIC descriptor to its owner and example.


## 10.6. Bounded architecture and descriptor-to-owner map — rhythm, pauses and timing

The official PCIC descriptor pages were checked directly at all three level bands. The domain is explicitly present from A1–A2, not merely an advanced phonetics enrichment:

- [PCIC A1–A2 pronunciation inventory](https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/niveles/03_pronunciacion_inventario_a1-a2.htm), especially §4.1–4.2.
- [PCIC B1–B2 pronunciation inventory](https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/niveles/03_pronunciacion_inventario_b1-b2.htm), especially §4.1–4.2.
- [PCIC C1–C2 pronunciation inventory](https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/niveles/03_pronunciacion_inventario_c1-c2.htm), especially §4.1–4.2.

### Exact descriptor progression and current owners

| PCIC descriptor | Level and required content | Current repository owner/evidence | Disposition |
|---|---|---|---|
| 4.1 Perception and production of rhythm in spoken language | A1–A2: perceive the Spanish rhythmic tendency and compare rhythm profiles; B1–B2: understand the rhythmic profile (including lack of systematic vowel reduction) and reproduce simple regular sequences; C1–C2: adapt rhythmic patterns and recognize rhythmic alteration. | `fundamentals/alphabet-pronunciation.mdx` states that unstressed vowels are not systematically reduced, but does not teach speech rhythm, rhythmic grouping or production. `stress-and-accents-review.mdx` concerns lexical stress and written accent rules. | **Strong gap candidate** — neither is a rhythm owner. |
| 4.2 Perception and production of pauses and the phonological group | A1–A2: obligatory pauses (meaning/structure and enumeration), virtual pauses, filled pauses (hesitation vowels/consonants, lengthened demonstratives, discourse markers/interjections), concept and extent of the phonological group. | `conjunctions/discourse-fillers.mdx` explains pragmatic fillers and turn management; it does not teach pause types or phonological-group boundaries. `punctuation-capitalization.mdx` explicitly warns that a comma is not simply a pause. | **Strong gap candidate** — adjacent mentions do not close the descriptor. |
| 4.2 Pause distribution and syntactic/information structure | B1–B2: groups that normally resist pauses (article+noun, noun+adjective, verb+clitic, preposition+complement, compound tense/periphrasis, etc.); pauses aligned with syntax and information structure, including restrictive vs non-restrictive relatives. | `sentence-structure/relative-clauses.mdx` is draft-status; `word-order.mdx` and punctuation explain written/syntactic structure, not audible pause placement. | **Uncovered as pronunciation instruction**; draft content is not closure. |
| 4.1–4.2 Rhythm, pauses and tempo in discourse | B1–B2: predominant tempo (PCIC describes a measured/andante tempo) and rhythmic sequences; C1–C2: paralinguistic/emotional pauses and adapting tempo to discourse structure (e.g. slower public address, faster parentheticals). | No article teaches tempo or the pragmatic/structural functions of pause duration. | **Strong gap candidate** across B1–C2. |

### Boundary map — adjacent PCIC prosody domains

| PCIC domain | Existing owner(s) | What is genuinely covered | What must stay separate |
|---|---|---|---|
| 1.1 Articulatory base | `fundamentals/alphabet-pronunciation.mdx`; regional pages | Selected vowel/consonant articulations and regional variants. | A complete articulatory-base progression and all phonetic variation are not established by the short alphabet overview. |
| 2.1–2.4 Intonation | `sentence-structure/questions.mdx`; `tag-questions.mdx`; `modality-speech-acts.mdx`; `sentence-structure/interjections.mdx` | Local question/tag contours, speech-act force, politeness and context-sensitive intonation notes. | No systematic melodic-unit segmentation method or complete contour progression. Do not fold all intonation into the rhythm page. |
| 3.1–3.2 Syllable and stress | `spelling/diphthongs-hiatus.mdx`; `spelling/accent-marks.mdx`; `stress-and-accents-review.mdx`; `alphabet-pronunciation.mdx` | Syllable division, diphthongs/triphthongs/hiatus, lexical stress classes and written accent rules. | Written tilde is not phonetic stress; lexical stress is not phrase rhythm. |
| 5.1–5.2 Phonemes and variants | `fundamentals/alphabet-pronunciation.mdx`; regional pages | Selected vowel/consonant contrasts and selected regional realizations. | A complete phoneme/variant inventory remains broader than the current learner overview. |
| 5.3 Sound linking within the phonological group; 5.4 phonosyntax | `alphabet-pronunciation.mdx`; `reading-rules.mdx` | Syllabification and some segmental reading rules. | Connected-speech resyllabification/linking and phonosyntax remain unproven. Keep this as a separate follow-up gap candidate rather than silently expanding the rhythm/pause article. |

### Minimal page architecture — proposed, not implemented

**One focused owner is sufficient for PCIC §4:**

- **Proposed path:** `src/content/es/fundamentals/rhythm-pauses-timing.mdx`
- **Proposed title:** “Ритм, паузи й темп іспанського мовлення”
- **Proposed category:** `fundamentals` (reuse the existing content category; no new navigation taxonomy is proposed in this audit).
- **Scope:** PCIC 4.1 and 4.2 only. It must not become a general “prosody” article that duplicates intonation, syllable/stress or segmental pronunciation.

Recommended internal sections:
1. Rhythm in spoken Spanish: rhythmic tendency, no simplistic absolute “syllable-timed language” rule, no systematic vowel reduction, and listening/production patterns.
2. Pause taxonomy: obligatory/structural, virtual/optional and filled pauses; distinguish silence from hesitation/fillers.
3. The phonological group: definition, extent and how boundaries interact with meaning and syntax.
4. No-pause groupings: common syntactic/phonological units that should not be split by an arbitrary pause.
5. Pause–syntax–information structure: lists, vocatives, parentheticals, subordinate clauses and restrictive/non-restrictive relatives.
6. Tempo and discourse: measured vs faster delivery, emotional/paralinguistic pauses, and adapting rhythm to communicative purpose.
7. Practice ladder: A1–A2 perception and controlled imitation; B1–B2 phrase grouping and production; C1–C2 discourse-sensitive performance and self-monitoring.

Cross-link rather than duplicate:
- questions, tag questions, speech acts and interjections for intonation/illocution;
- stress/accent and diphthong/hiatus pages for syllable and lexical stress;
- discourse fillers for lexicalized hesitation markers;
- punctuation and relative-clause pages for written/syntactic context, while explicitly stating that punctuation is not a direct pause transcription.

**Separate follow-up candidate, not part of this page:** connected-speech linking/resyllabification under PCIC 3.1.2 and 5.3. Do not add it to the rhythm page unless a later architecture decision explicitly approves that combined scope.

### Review and evidence requirements

Before implementation, the new owner should:
- cite PCIC descriptors and a specialist Spanish phonetics/prosody reference for rhythm, pause taxonomy and phonological groups;
- avoid presenting “Spanish is syllable-timed” as an absolute or exceptionless classification;
- distinguish phonological/syntactic boundary, rhetorical pause, filled pause and hesitation;
- include spoken audio or carefully designed listening/production tasks, not only written punctuation examples;
- label regional variation where PCIC explicitly notes varieties;
- keep phonetic stress, written accentuation, intonation contours and rhythm conceptually separate.

**Decision:** the bounded PCIC §4 gap is now sufficiently specified to support a separate implementation proposal. No article, folder, navigation, taxonomy or content was created or changed in this audit checkpoint.



### 10.4. PCIC §4 rhythm, pauses and timing — exact level/source reconciliation (2026-12-01)

The official PCIC inventories were opened at all three levels and the §4.1–4.2 descriptors checked directly. The progression is more specific than a generic note about “rhythm” or discourse fillers:

| PCIC descriptor | A1–A2 (direct inventory) | B1–B2 (direct inventory) | C1–C2 (direct inventory) |
|---|---|---|---|
| **4.1 Rhythm in spoken language** | Perceive the Spanish tendency toward syllabic rhythm, while treating it as a tendency rather than an absolute isochrony rule; compare rhythmic profiles with other languages. | Notice the lack of systematic vowel reduction and practise simple rhythmic sequences such as proverbs, short poems and popular songs. | Reproduce regular rhythmic models (proverbs, songs, poems, prose) and recognize rhythmic alterations, including shifted stress in songs. |
| **4.2 Pause types and phonological group** | Distinguish obligatory pauses (meaning/structure and enumeration), virtual pauses, and filled pauses (hesitation vowel eee, nasal hesitation mmm, lengthened esto/este, discourse markers such as pues/bueno, light interjections); introduce the phonological group and its extent. | Avoid pauses inside tightly bound groups (article+noun, noun+adjective, verb+clitic, adverb+verb, preposition+complement, compound tenses and verbal periphrases); align pauses with syntax/information structure, including restrictive vs explanatory relatives. | Interpret paralinguistic/emotional pauses and adapt rhythm/tempo to discourse structure (e.g. slower public address, faster parentheticals). |
| **Timing / tempo** | Included in the §4 heading, but the A1–A2 §4 inventory focuses on rhythm and pause perception; do not invent a separate tempo rule here. | The inventory names a predominant measured/andante tempo. | The inventory asks learners to adapt tempo to discourse structure and contrasts measured with faster parenthetical delivery. |

**Direct primary-source locators:**
- [PCIC Pronunciación A1–A2](https://cvc.cervantes.es/Ensenanza/biblioteca_ele/plan_curricular/niveles/03_pronunciacion_inventario_a1-a2.htm), §4.1.1 and §§4.2.1–4.2.4. Its examples include *No tenemos que seguir* vs *No, tenemos que seguir* (meaning-changing obligatory pause), *Era alto, rubio, guapo* (enumeration), *Vino María // con su hijo* (virtual pause), and hesitation/filler realizations.
- [PCIC Pronunciación B1–B2](https://cvc.cervantes.es/Ensenanza/biblioteca_ele/plan_curricular/niveles/03_pronunciacion_inventario_b1-b2.htm), §§4.1.1–4.1.2 and §§4.2.1–4.2.3. Its no-pause examples cover article+noun, noun+adjective, verb+clitic, preposition+complement, compound forms and periphrases; it explicitly connects pause distribution to syntax/information structure and names an andante tempo.
- [PCIC Pronunciación C1–C2](https://cvc.cervantes.es/Ensenanza/biblioteca_ele/plan_curricular/niveles/03_pronunciacion_inventario_c1-c2.htm), §§4.1.1–4.1.2 and §§4.2.1–4.2.2. Its examples cover emotional/paralinguistic pauses, measured public-address tempo and faster parenthetical delivery.

**Coverage decision:** the rhythm/pause/timing domain remains a strong in-scope content gap. Existing filler and punctuation pages cover adjacent phenomena but do not teach the complete descriptor progression. A dedicated owner under fundamentals remains the smallest adequate content architecture for PCIC §4; no article was created in this audit task. Keep intonation (§2), syllable/stress (§3), connected-speech linking (§5.3–5.4) and written punctuation (Orthography §3) separate. PCIC is a pedagogical inventory: its rhythmic descriptions are not a claim that every speaker or variety has identical timing.


### 10.6. Bounded source/content review of PR #33 rhythm guide (2026-12-01)

Read the full draft `fundamentals/rhythm-pauses-timing.mdx` and its link from `alphabet-pronunciation.mdx` on PR #33 HEAD `b873ef632f9350950775051f6ae59d7ddc7ad75c`. The article's scope is appropriately separate from spelling/stress, intonation contours and connected-speech resyllabification; it avoids absolute claims about equal syllable duration or the impossibility of vowel weakening, and correctly warns that punctuation is not a mechanical pause instruction. Its examples and the A1–C2 progression broadly align with the PCIC §4 inventories already mapped in §10.4. Related navigation is layout-generated and the overview links to the specialist page rather than duplicating its teaching content.

**Remaining precision gaps before any status upgrade:**
- PCIC A1–A2 explicitly distinguishes *pausas obligatorias* from *pausas virtuales*. The draft describes meaning-/structure-changing pauses and information-grouping pauses but does not name or define the virtual-pause category explicitly, even though `Vino María // con su hijo` appears as a phonological-group example. Make the mapping visible rather than leaving it implicit.
- The A1–A2 examples should also represent an enumeration boundary, not only a contrastive `no` and phrase grouping.
- B1–B2 names a predominant *andante* tempo; the draft gives useful situational tempo guidance but does not teach or name that descriptor. Avoid turning it into a rigid metronomic rule.
- The article remains `review_status: draft`; its own closing note correctly says regional examples and individual claims need further review. This pass did not independently validate every specialist source claim or add audio/listening tasks.

**Disposition:** a useful draft with strong scope discipline, not yet a full exact descriptor closure for PCIC §4. Keep it draft. This audit branch records the review only; it does not modify PR #33 or synchronize the stacked PRs.


### 10.7. PR #33 rhythm guide refinement checkpoint (2026-12-01)

On PR #33 branch `content/add-spanish-rhythm-pauses-timing`, content HEAD `d68904922bd396da11cb352d34ab213299dce431`, added three targeted refinements identified in §10.6: (1) an explicit definition of *pausa virtual* as a potential phonological-group boundary whose realization depends on delivery, distinguished from a meaning-contrasting obligatory pause; (2) an enumeration example showing one possible grouping boundary; and (3) the PCIC B1–B2 descriptor *tempo andante*, explained as a moderate-tempo orientation rather than a metronomic rule. The article remains `review_status: draft`; this is a bounded descriptor refinement, not complete claim-level review. The PR #33 branch currently has no check run attached to this exact content HEAD, so the new content has not yet received exact-head repository QA. Do not treat the prior green run on `b873ef...` as verification of these changes. PR #33 remains open/draft and is not synchronized or retargeted in this checkpoint.


### 10.8. PCIC claim-level cross-check of refined PR #33 rhythm guide (2026-12-01)

Re-opened the official PCIC A1–A2, B1–B2 and C1–C2 pronunciation inventories and compared the exact §4 descriptors with the refined PR #33 article at content HEAD d68904922bd396da11cb352d34ab213299dce431.

| Article area | PCIC evidence | Review finding |
|---|---|---|
| §1 rhythm | A1–A2 §4.1.1 describes a tendency toward syllabic timing while explicitly rejecting both a wholly syllabic and a wholly stress-timed classification; B1–B2 §4.1.1 gives non-reduction of vowels as a learning descriptor. | The article correctly avoids equal-duration syllables and an absolute isochrony rule. Its statement that weakening can occur in fast spontaneous speech needs a clearer level/register qualification: C1–C2 §5.1.1 explicitly treats hipoarticulated spontaneous speech and possible loss of vowel features, so this should not be generalized as the B1–B2 baseline. Keep the page draft until this progression is made explicit and sourced. |
| §2 pause categories | A1–A2 §4.2.1–4.2.3 distinguishes obligatory pauses (including enumerative), virtual pauses, and filled pauses; examples include No tenemos que seguir / No, tenemos que seguir; Vino María // con su hijo; and hesitation sounds/markers. | The article now names the three categories and gives matching examples. The definition of virtual pause as a possible grouping boundary is a pedagogical gloss, not a verbatim PCIC definition; keep that distinction clear. |
| §3 grupo fónico | A1–A2 §4.2.4 names the concept and its extent. | The article provides a usable working definition and warns not to equate a phonological group automatically with a melodic unit. This is appropriately scoped. |
| §4 groupings without pauses | B1–B2 §4.2.1 lists article+noun, noun+adjective, adjective+noun, verb+adverb, adverb+verb, verb+clitic, adverb+adjective, adverb+adverb, compound verb forms, periphrases, and preposition+term. | The article includes representative examples but not the full descriptor set (notably verb/adverb and adverb/adjective/adverb pairings). It is a useful orientation, not exhaustive closure. |
| §5 pause–syntax alignment | B1–B2 §4.2.2 contrasts restrictive and explanatory relatives through pause placement. | The article's paired relative-clause examples illustrate the contrast; retain the qualification that punctuation is not a mechanically timed pause. |
| §6 tempo and §7 progression | B1–B2 §4.2.3 names tempo sosegado or andante; C1–C2 §4.2.1–4.2.2 covers emotional/paralinguistic pauses and adaptation of rhythm/tempo to discourse structures. | Andante is now represented without a metronomic claim. The C1–C2 paragraph remains broad and lacks a worked parenthetical/affective example, so advanced discourse use remains partial. |

**Disposition:** the refinement resolves the three previously identified omissions, but does not establish complete PCIC §4 closure. Most important remaining precision item: distinguish the B1–B2 pedagogical descriptor of non-reduced vowels from C1–C2 register-conditioned hipoarticulation; then expand the no-pause inventory and advanced paralinguistic examples if the page's advertised scope requires it. No review-status change is justified. No content branch, base SHA or dependent PR was modified during this audit.


### 10.9. PCIC vowel-quality progression: B1–B2 vs C1–C2 (2026-12-01)

Re-opened the official PCIC inventories and checked the exact level descriptors against the rhythm guide's sentence about weakening in fast spontaneous speech.

- **B1–B2 §1.1:** lists *pureza de las vocales (timbre nítido)* and *mantenimiento del timbre en las vocales inacentuadas* (official inventory lines 15–20); §4.1.1 labels the rhythm descriptor *inexistencia de reducción vocálica* (lines 172–175).
- **B1–B2 §5.1.1:** separately allows relaxation of unstressed vowels in *pronunciación rápida y familiar*, with examples such as *lunes* and *capítulo*, and notes regionally bounded weakening in Mexico's highlands and Andean regions (lines 210–220).
- **C1–C2 §1.1:** retains clear vowel timbre as a broad articulatory orientation (lines 15–20), while §5.1.1 explicitly contrasts *hiperarticulación* and *hipoarticulación* according to register, social context and communicative setting; spontaneous speech may lose defining vowel features and even elide them (lines 186–199).

**Finding:** the guide's current sentence that weakening may occur in fast spontaneous speech is too compressed: it risks blending the B1–B2 learning target, B1–B2 rapid/familiar relaxation, regionally specified weakening, and C1–C2 register-conditioned hipoarticulation. These are not contradictory descriptors, but different scopes and conditions. Keep the article draft until it distinguishes them explicitly. No article text, review status, or dependent PR branch was changed in this audit pass. Direct source: [PCIC B1–B2](https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/niveles/03_pronunciacion_inventario_b1-b2.htm) and [PCIC C1–C2](https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/niveles/03_pronunciacion_inventario_c1-c2.htm).


### 10.10. Correction to §10.9 — vowel-quality content is absent, not compressed (2026-12-01)

Re-read the complete live body of `src/content/es/fundamentals/rhythm-pauses-timing.mdx` at PR #33 HEAD `d68904922bd396da11cb352d34ab213299dce431`, rather than relying on the earlier summary. The article contains no passage about vowel timbre, unstressed-vowel reduction, vowel weakening or *hipoarticulación*. Therefore §10.9's statement that the guide's "current sentence" compresses the PCIC conditions is inaccurate.

**Corrected finding:** this is an omission/content-coverage gap, not a wording defect. The article should not be revised by merely qualifying an existing sentence; if the scope is retained, it needs a new, separately sourced explanation that distinguishes (a) the B1–B2 clear-vowel learning orientation and *inexistencia de reducción vocálica* descriptor, (b) the same level's allowance for relaxation in rapid/familiar pronunciation and regionally qualified weakening, and (c) C1–C2 register-conditioned *hipoarticulación* in spontaneous speech. These are level- and context-specific descriptors, not contradictory universal rules. The article remains draft; no PR #33 content, base, status or dependent branch was changed in this correction.

Direct sources: [PCIC B1–B2](https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/niveles/03_pronunciacion_inventario_b1-b2.htm), especially §§1.1, 4.1.1 and 5.1.1; [PCIC C1–C2](https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/niveles/03_pronunciacion_inventario_c1-c2.htm), especially §§1.1 and 5.1.1.


### 10.11. PCIC function — Dar y pedir información: question/reporting exponent check (2026-12-01)

Read the live `interrogative-pronouns.mdx`, `question-formation.mdx`, `questions.mdx` and `reported-speech.mdx` bodies on the audit branch. Together they provide substantial formal resources: direct yes/no and constituent questions; interrogative forms and prepositional interrogatives; embedded questions; `si` for reported yes/no questions; and reporting verbs/constructions. The distinction between direct and indirect questions is explicitly present, and reported speech adds time/deixis and command/request reporting.

**Disposition: partial, not absent.** The current pages are organized by grammatical form, not by the complete communicative function. The function-level map still needs to distinguish asking for information, requesting confirmation, asking about identity/choice/quantity/place/time/manner/reason, asking for repetition/clarification, and reporting information, with levels, register and pragmatic force linked to exact page sections. A form inventory alone does not establish the full functional range. No new topic is justified by this check; the next useful artifact is a descriptor-to-exponent index with levelled contexts and exact source locators. No content article or status changed.


### 10.12. PCIC function — Influir en el interlocutor: directive exponent check (2026-12-01)

Read the live `modality-speech-acts.mdx`, `moods/imperative-overview.mdx` and `moods/imperativo.mdx` bodies. The corpus contains a useful function/form split: the C1 modality page explicitly identifies commands, requests, advice and invitations as possible illocutionary forces and warns that grammatical form does not determine politeness by itself; the A2 quick guide summarizes affirmative/negative imperative paradigms, pronoun placement and tú/usted/vosotros/ustedes/voseo; the detailed imperative page provides person paradigms, irregular tú forms, subjunctive-based negative commands and clitic placement.

**Disposition: present, but function-level mapping remains partial.** The forms are substantially represented, but the current pages do not yet systematically map the PCIC's range of influencing strategies to graded contexts: direct/mitigated requests, permission, prohibition, advice, warnings, suggestions, persuasion, indirect directives, mitigation devices, social distance and register. The detailed imperative article is still `review_status: draft`, so its presence is not reviewed closure. The C1 page's `related` points to the A2 quick guide rather than directly to the detailed owner; this navigation relationship should be checked during metadata QA, not silently rewritten in this audit. No article body, status or link changed.

Smallest next artifact: a descriptor-to-exponent table that cross-links exact sections in imperative, modal-periphrasis, politeness and speech-act pages, preserving level/register distinctions and separating grammatical imperative from the broader directive function.

### 10.13. PCIC function — Relacionarse socialmente: social-routine exponent audit (2026-12-01)

Compared the live repository owners `pronouns/tu-usted-vosotros-ustedes.mdx`, `sentence-structure/interjections.mdx`, `sentence-structure/modality-speech-acts.mdx`, `conjunctions/discourse-fillers.mdx` and `conjunctions/discourse-connectors.mdx` with the official PCIC function inventories for A1–A2, B1–B2 and C1–C2 (section 5, `Relacionarse socialmente`).

**Repository evidence.** The address-forms page explains `tú/usted/vosotros/ustedes`, verb agreement, regional distribution and the social-distance dimension. The interjection page covers attention-getting `¡eh!`/`¡oye!` and context-sensitive reactions. The discourse-fillers page treats `mira`, `oye`, `a ver` and interactional/turn-management uses. The modality/speech-act page explains that politeness depends on grammar, lexical choice, intonation, context and social norms, and gives mitigation examples. The connector page is about logical/discourse relations rather than interpersonal social formulas.

**PCIC progression.** A1–A2 section 5 already distinguishes greeting and response, forms of address, introductions and responses, welcoming, apologies and responses, thanking and responses, condolences, toasts, congratulations, good wishes and leave-taking. B1–B2 expands greeting/register and written address forms, formal/informal introductions, apology and gratitude strategies, and responses. C1–C2 adds more nuanced familiar, affective and honorific address, elaborate welcomes/presentations, and richer formulaic responses. These are functional exponents with sociocultural/register conditions, not merely pronoun paradigms.

**Disposition: partial, not absent.** Existing owners provide genuine components but do not yet map the complete social-routine inventory to levelled exponents, interactional context, register and regional boundaries. In particular, a reader cannot currently navigate from the grammar pages to a systematic inventory of greetings, introductions, apologies, gratitude, condolences, congratulations, good wishes and leave-taking. Do not infer that every listed formula needs a new standalone article.

**Smallest next artifact:** a descriptor-to-exponent crosswalk linking PCIC §5.1–5.21 to exact existing sections and marking which routines need a concise addition versus a cross-link. Keep this distinct from the PCIC §6 discourse-structuring inventory. No content article, metadata, taxonomy or review status changed in this audit checkpoint.

Primary source locators: [PCIC A1–A2, section 5](https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/niveles/05_funciones_inventario_a1-a2.htm); [PCIC B1–B2, section 5](https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/niveles/05_funciones_inventario_b1-b2.htm); [PCIC C1–C2, section 5](https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/niveles/05_funciones_inventario_c1-c2.htm).

### 10.14. PCIC function — Relacionarse socialmente: descriptor-to-exponent crosswalk (2026-12-01)

Created the dedicated 21-position crosswalk at `PCIC-SOCIAL-RELATIONS-CROSSWALK-2026-12-01.md`. It maps PCIC §5.1–5.21 across A1–A2, B1–B2 and C1–C2 and distinguishes source-unpopulated cells from repository gaps. Key correction: both §5.19 (sending/transmitting greetings) and §5.20 (responding to transmitted greetings) are populated only at B1–B2; §5.20 includes `De tu parte`. A1–A2 and C1–C2 leave those positions unpopulated. The map rechecks five live owners: address pronouns, interjections, modality/speech acts, discourse fillers and discourse connectors. Existing coverage is partial/distributed for §5.1–5.3; direct learner-facing owners were not found for most other routines, including response pairs, condolences, toasts, congratulations, good wishes and leave-taking. The proposed smallest implementation is one levelled social-routines overview, not 20 separate articles. §6 discourse structuring remains separate. No article body, frontmatter, metadata or review status changed.


### 10.15. PCIC Funciones §6 — Estructurar el discurso: 31-position descriptor-to-owner crosswalk (2026-12-01)

**Scope distinction.** This is *chapter 5, function 6* (*Estructurar el discurso*), not *chapter 6, Tácticas y estrategias pragmáticas* (whose §1 separately covers discourse construction/interpretation, markers, deixis, constituent-order shifts and citation procedures). Nor is it PCIC chapter 7 on discourse genres and text products. Keep these inventories related but non-interchangeable.

**Official level availability** below follows the PCIC index; an unlisted level is not inferred as a curricular requirement.

| PCIC function | Official level availability | Relevant live repository owner(s) | Disposition / boundary |
|---|---|---|---|
| 6.1 Establish communication and react | A1–A2, B1–B2 | `sentence-structure/interjections.mdx`; `conjunctions/discourse-fillers.mdx` | Partial: attention-getting and reaction forms exist, but no complete paired routine map. |
| 6.2 Greet and respond to a greeting | A1–A2, B1–B2, C1–C2 | `sentence-structure/social-routines.mdx` | Draft umbrella page includes greetings and responses; not independently reviewed as a full interactional sequence. |
| 6.3 Ask for a person and respond | A1–A2, B1–B2, C1–C2 | `sentence-structure/social-routines.mdx`; `conjunctions/discourse-fillers.mdx` | Partial: the social-routines page is not a switchboard/telephone exchange guide; response patterns and context need checking. |
| 6.4 Ask for an extension/room and respond | A1–A2, B1–B2, C1–C2 | No direct owner found in inspected interaction pages | Likely gap: telephone/hotel transactional formulae are not supplied by general connectors. |
| 6.5 Ask whether a message can be left | A1–A2, B1–B2, C1–C2 | No direct owner found in inspected interaction pages | Likely gap: message-taking and permission/availability pair not mapped. |
| 6.6 Ask about the general state of things and respond | B1–B2, C1–C2 | `sentence-structure/social-routines.mdx`; `conjunctions/discourse-fillers.mdx` | Partial: greeting/reaction and discourse markers are adjacent, but no levelled state-of-affairs exchange is taught. |
| 6.7 Ask someone to begin a story and react | A1–A2, B1–B2, C1–C2 | `conjunctions/discourse-fillers.mdx` | Partial: `a ver`, `bueno`, `pues` organize interaction; no dedicated prompt/response sequence. |
| 6.8 Introduce the topic of a story and react | A1–A2, B1–B2, C1–C2 | `conjunctions/discourse-fillers.mdx`; `conjunctions/discourse-connectors.mdx` | Partial: topic-opening markers are represented only selectively; reactions and level progression remain unmapped. |
| 6.9 Indicate that one follows a story with interest | A1–A2, B1–B2, C1–C2 | `conjunctions/discourse-fillers.mdx`; `sentence-structure/interjections.mdx` | Partial: attention/reaction markers occur, but the listener-feedback function needs its own explicit contrast with attention-getting. |
| 6.10 Control the interlocutor's attention | B1–B2, C1–C2 | `sentence-structure/interjections.mdx`; `conjunctions/discourse-fillers.mdx` | Partial: `mira`/`oye` are noted as attention and turn-management forms; context/register distinctions need descriptor-level review. |
| 6.11 Introduce a fact | B1–B2, C1–C2 | `conjunctions/discourse-connectors.mdx` | Partial: connectors organize logical relations, but fact-introducing formulas are not comprehensively mapped. |
| 6.12 Organize information | A1–A2, B1–B2, C1–C2 | `conjunctions/discourse-connectors.mdx` | Partial: additive, contrastive and consequence relations are covered; sequencing, framing and information-structuring devices are not systematically levelled. |
| 6.13 Connect elements | A1–A2, B1–B2, C1–C2 | `conjunctions/discourse-connectors.mdx`; coordinating-conjunction pages | Embedded coverage: logical connectors and coordination exist, but their PCIC functional progression is not yet cross-mapped. |
| 6.14 Reformulate what was said | B1–B2, C1–C2 | `conjunctions/discourse-connectors.mdx`; `conjunctions/discourse-fillers.mdx` | Partial: `es decir`/`o sea` are present; clarification, correction and reformulation strategies need differentiation. |
| 6.15 Highlight an element | B1–B2, C1–C2 | `sentence-structure/emphasis-polarity-focus.mdx`; `sentence-structure/verum-focus.mdx` | Embedded candidate: grammatical focus exists; functional exponent and discourse-position mapping remain open. |
| 6.16 Introduce other people's words | B1–B2, C1–C2 | `sentence-structure/reported-speech.mdx` | Embedded coverage: reported speech exists; formulaic attribution and source-introduction routines are not exhaustively mapped. |
| 6.17 Quote | B1–B2, C1–C2 | `sentence-structure/reported-speech.mdx` | Partial: reporting structures exist, but direct quotation, citation framing and discourse function are not fully mapped. |
| 6.18 Open a digression | B1–B2, C1–C2 | `conjunctions/discourse-fillers.mdx`; `conjunctions/discourse-connectors.mdx` | Likely gap: no explicit digression-opening/return sequence found in inspected owners. |
| 6.19 Close a digression | B1–B2, C1–C2 | `conjunctions/discourse-fillers.mdx`; `conjunctions/discourse-connectors.mdx` | Likely gap: no explicit return-to-main-thread sequence found. |
| 6.20 Reject a topic or aspect of a topic | B1–B2, C1–C2 | `sentence-structure/modality-speech-acts.mdx` | Partial: mitigation/refusal is adjacent, but topic rejection and negotiation are not mapped as discourse-management functions. |
| 6.21 Interrupt | A1–A2, B1–B2, C1–C2 | `conjunctions/discourse-fillers.mdx` | Partial: turn-management is mentioned, but interruption strategies, politeness and response are not taught as a progression. |
| 6.22 Indicate that discourse can resume | B1–B2, C1–C2 | `conjunctions/discourse-fillers.mdx` | Likely gap: no explicit resumption-after-interruption inventory found. |
| 6.23 Ask someone to be quiet | A1–A2, B1–B2, C1–C2 | `sentence-structure/modality-speech-acts.mdx`; `sentence-structure/interjections.mdx` | Partial: directives and interjections are adjacent, but silence-request formulae and register are not mapped. |
| 6.24 Give someone the floor | B1–B2, C1–C2 | `conjunctions/discourse-fillers.mdx` | Likely gap: no explicit floor-allocation/hand-over sequence found. |
| 6.25 Indicate a wish to continue speaking | B1–B2, C1–C2 | `conjunctions/discourse-fillers.mdx` | Partial: turn-management is described generally, but self-selection/continuation formulae are not mapped. |
| 6.26 Conclude a story | A1–A2, B1–B2, C1–C2 | `conjunctions/discourse-connectors.mdx`; `sentence-structure/social-routines.mdx` | Partial: connectors and leave-taking are distinct; narrative-closing formulae need explicit treatment. |
| 6.27 Introduce a new topic | B1–B2, C1–C2 | `conjunctions/discourse-fillers.mdx`; `conjunctions/discourse-connectors.mdx` | Partial: transition markers exist selectively; topic-shift function and register remain unmapped. |
| 6.28 Propose closing | A1–A2, B1–B2, C1–C2 | `sentence-structure/social-routines.mdx`; `conjunctions/discourse-fillers.mdx` | Partial: leave-taking and conversational markers exist; proposing closure before leave-taking is distinct. |
| 6.29 Accept closing | B1–B2 | `sentence-structure/social-routines.mdx` | Partial: response-to-goodbye is not necessarily acceptance of a proposed conversational close. |
| 6.30 Reject closing by introducing a new topic | B1–B2, C1–C2 | `conjunctions/discourse-fillers.mdx` | Likely gap: no explicit refusal-to-close plus topic-reopening sequence found. |
| 6.31 Say goodbye and respond to goodbyes | A1–A2, B1–B2 | `sentence-structure/social-routines.mdx` | Draft umbrella owner includes leave-taking, but response pairs and the source's A1–B2-only level range require focused review. |

**Synthesis.** The live connector and filler pages provide real embedded coverage for logical relations, reformulation markers, attention, hesitation and general turn management. The draft social-routines overview supplies adjacent greeting/leave-taking material. These are not enough to claim the full 31-function interaction inventory is covered: telephone/message exchanges, digression management, interruption/resumption, floor allocation, closing negotiation and levelled response pairs remain particularly thin. Treat this as a descriptor-to-owner audit, not a claim-level validation of every example.

**Architecture decision.** Do not create 31 separate articles. The smallest useful next step is a single interaction-management overview or a compact extension of the existing draft social-routines page only if it can stay distinct from logical connectors, discourse fillers and the separate PCIC *Tácticas y estrategias pragmáticas* inventory. Keep chapter 7 discourse genres/macrofunctions separate as well.

Primary locator: [PCIC official index, Funciones §6 and Tácticas y estrategias pragmáticas §1](https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/indice.htm), consulted 2026-12-01.


### 10.16. PCIC chapter 6, §1 — Construcción e interpretación del discurso: descriptor-to-owner crosswalk (2026-12-01)

**Scope distinction.** This is PCIC chapter 6, *Tácticas y estrategias pragmáticas*, §1, not chapter 5, function 6 (*Estructurar el discurso*). The latter is mapped separately in §10.15. Chapter 6 §1 groups discourse-reference maintenance, discourse markers, deixis, constituent-order shifts, citation procedures, interrogative illocution and negation. These are pragmatic/discourse functions that draw on grammar pages but are not interchangeable with those pages' formal paradigms.

| PCIC descriptor | Official level availability | Relevant live repository owner(s) | Disposition / boundary |
|---|---|---|---|
| 1.1 Maintain the referent and discourse thread | A1–A2, B1–B2, C1–C2 | `pronouns/personal-pronouns-omission.mdx`; demonstrative, relative and possessive pronoun pages; (no dedicated cohesion/reference article found in the inspected content tree) | Partial/embedded: grammatical reference devices are present; systematic lexical-semantic continuity (repetition, substitution, lexical chains) and levelled choice are not fully mapped. |
| 1.2 Discourse markers: connectors | A1–A2, B1–B2, C1–C2 | `conjunctions/discourse-connectors.mdx`; coordinating/subordinating conjunction pages | Embedded: logical connectors have dedicated coverage; the PCIC functional progression and distinctions from information-structuring markers still need checking. |
| 1.2 Discourse markers: information structurers | A1–A2, B1–B2, C1–C2 | `conjunctions/discourse-fillers.mdx`; `conjunctions/discourse-connectors.mdx` | Partial: some sequencing and framing expressions occur, but opening, ordering, digression and closure functions are not systematically levelled. |
| 1.2 Discourse markers: reformulators | A1–A2, B1–B2, C1–C2 | `conjunctions/discourse-connectors.mdx`; `conjunctions/discourse-fillers.mdx` | Partial: examples such as `es decir` and `o sea` are present; clarification, correction, recapitulation and reformulation need a functional contrast. |
| 1.2 Discourse markers: discourse operators | A1–A2, B1–B2, C1–C2 | `adverbs/focus-and-stance.mdx`; `sentence-structure/emphasis-polarity-focus.mdx` | Partial: focus/stance and selected operators are represented, but a PCIC-aligned inventory of operator scope and pragmatic contribution is not established. |
| 1.2 Discourse markers: contact controllers | A1–A2, B1–B2, C1–C2 | `conjunctions/discourse-fillers.mdx`; `sentence-structure/interjections.mdx` | Partial: attention and turn-management forms exist; listener feedback, checking contact and turn-yielding need clearer functional separation. |
| 1.3 Deixis: spatial, temporal, personal and textual | A1–A2, B1–B2, C1–C2 | Demonstratives, personal pronouns, address forms, time expressions, (no dedicated cohesion/reference article found in the inspected content tree) | Partial/distributed: spatial, temporal and personal resources have plausible owners; textual deixis (reference to discourse segments) and cross-level contrasts need explicit mapping. |
| 1.4 Constituent-order shifts: rematization and tematization | A1–A2, B1–B2, C1–C2 | `sentence-structure/emphasis-polarity-focus.mdx`; `sentence-structure/verum-focus.mdx`; sentence-order pages | Partial: focus and marked emphasis are treated, but theme/rheme, topic-fronting and rematization are not yet mapped as a coherent contrastive progression. |
| 1.5 Citation procedures: direct, indirect and covert citation | B1–B2, C1–C2 | `sentence-structure/reported-speech.mdx`; `sentence-structure/reported-speech-review.mdx` | Partial: direct and indirect reporting are present; covert/implicit citation and the pragmatic distinction between quoting, attribution and allusion need separate review. |
| 1.6 Illocutionary values of interrogatives: neutral and oriented | A1–A2, B1–B2, C1–C2 | `sentence-structure/question-formation.mdx`; `sentence-structure/questions.mdx`; `sentence-structure/tag-questions.mdx` | Partial: form and tag questions have owners; neutral vs oriented/biased questions and their contextual force are not fully mapped. |
| 1.7 Negation: types and reinforcement | A1–A2, B1–B2, C1–C2 | `sentence-structure/negation.mdx`; `sentence-structure/negation-patterns.mdx`; `sentence-structure/double-negation.mdx` | Embedded/partial: core negative patterns and negative concord are represented; pragmatic reinforcement, scope and PCIC level progression need a descriptor-level check. |

**Synthesis.** The repository has meaningful formal owners for pronouns/reference, connectors, fillers, focus, reported speech, questions and negation. This does not yet amount to a complete discourse-pragmatic account: textual deixis, information structuring, contact management, covert citation, oriented interrogatives and the theme/rematization contrast remain the most visible depth checks. Do not create one article per descriptor; first reconcile the existing cohesion, filler, focus and speech-act owners, and only then decide whether a compact discourse-pragmatics overview is justified.

**Level/source discipline.** Level availability above follows the official PCIC index. The index lists §1.5 citation procedures only at B1–B2 and C1–C2; do not infer an A1–A2 curricular requirement for that descriptor. The index lists §1.1–1.4 and §1.6–1.7 across all three level bands. Primary locator: [PCIC official index, chapter 6, §1](https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/indice.htm), consulted 2026-12-01.


## 10.17. PCIC Pronunciación §2.1 — melodic-unit segmentation at B1–B2 and C1–C2

**Scope.** This pass is limited to PCIC chapter 3, *Pronunciación y prosodia*, heading 2, *La entonación*, descriptor 2.1, *Segmentación del discurso en unidades melódicas*. It is not the separate rhythm/pause inventory (§4), nor a full audit of melodic contours (§§2.2–2.4).

**Official levelled sources**
- [PCIC B1–B2, Pronunciación, §2.1](https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/niveles/03_pronunciacion_inventario_b1-b2.htm#2)
- [PCIC C1–C2, Pronunciación, §2.1](https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/niveles/03_pronunciacion_inventario_c1-c2.htm#2)
- [PCIC official index](https://cvc.cervantes.es/ensenanza/biblioteca_ele/plan_curricular/indice.htm), confirming the heading and level availability.

### B1–B2 descriptor reconciliation

| PCIC descriptor | Explicit requirement | Existing repository evidence inspected | Disposition |
|---|---|---|---|
| 2.1.1 — punctuation correspondence | Relate melodic-unit boundaries to colon, semicolon, ellipsis, parentheses and brackets. The requirement is a spoken/prosodic correspondence, not simply punctuation rules. | `spelling/punctuation-capitalization.mdx` teaches punctuation, vocatives and the fact that a comma is not a direct transcription of a pause. It does not systematically map the listed marks to melodic-unit segmentation in speech. | Partial: orthographic owner exists; prosodic mapping is not demonstrated. |
| 2.1.2 — dialogue unit length | Recognize and produce greater irregularity in the length of melodic units during dialogue. | `sentence-structure/questions.mdx` covers direct, indirect and echo questions; `modality-speech-acts.mdx` covers speech-act functions. Neither teaches dialogue-length variation as melodic-unit segmentation. | Not demonstrated by the inspected owners. |
| 2.1.3 — syntax-to-melody correspondence | Identify and produce boundaries with fronted complements (potentially more than one unit), verb-before-subject clauses (one unit), subordinate clauses (boundary between subordinator and subordinate), reduced clauses and parentheticals. | `sentence-structure/word-order.mdx` covers SVO, topicalization, focus and information structure; `questions.mdx` covers question order and intonation; `punctuation-capitalization.mdx` covers written punctuation. These are relevant syntactic/orthographic foundations, but no inspected body provides the PCIC melodic-boundary contrasts or production practice. | Partial/distributed: syntactic structures have owners; their prosodic segmentation does not. |

PCIC's B1–B2 examples make the distinction concrete: `En el río // se veían barcos` versus a single-unit reading; `Vino Isabel` as one unit; `Si quieres // puedes venir` with a boundary between subordinate and main clause; and parenthetical/reduced-clause examples such as `La chica, cansada de llevar tacones, se descalzó en la fiesta`. These should be used as segmentation examples, not reduced to comma-placement rules.

### C1–C2 descriptor reconciliation

| PCIC descriptor | Explicit requirement | Existing repository evidence inspected | Disposition |
|---|---|---|---|
| 2.1.1 — intonation in reading | Account for text style/register and the author's implicit intention; compare reading intonation with spontaneous speech; segment units in unpunctuated text while acknowledging interpretive subjectivity. | `punctuation-capitalization.mdx` describes written punctuation; `word-order.mdx` explains information structure. Neither teaches reading-aloud interpretation, unpunctuated-text segmentation or reading/spontaneous-speech contrasts. | Not demonstrated by the inspected owners. |
| 2.1.2 — syntactic effects of melodic-unit division | Identify and produce patterns where intonation creates/resolves ambiguity and where marked word order signals topicalization or focalization. | `word-order.mdx` covers topicalization and focus syntactically; `questions.mdx` covers question structure. Neither gives prosodic minimal contrasts for syntactic ambiguity or marked-order production. | Partial: syntactic information structure is present; its melodic realization remains unverified. |

PCIC's C1–C2 examples include ambiguity contrasts such as `Es todo un hombre // de las cavernas` versus `Los chicos (//) que estudian (//) aprobarán`, and marked-order patterns such as `A María la atendieron muy bien` (topicalization) and `Mucho pides tú` (focalization). A learner-facing treatment should explain that the boundary can change attachment or interpretation, and that topicalization/focalization has both syntactic and prosodic realization.

### Overall disposition and implementation boundary

- **§2.1 is partially represented, not closed.** Existing questions, word-order and punctuation articles are legitimate adjacent owners, but none of the inspected canonical bodies teaches the levelled melodic-unit segmentation progression.
- Do not count punctuation knowledge, clause syntax or general intonation orientation as full coverage of §2.1.
- The separate draft [PR #35 — Intonation and melodic units](https://github.com/ClippyFirst/Spanish-Grammar/pull/35) provides a broad overview and links to specialist pages. Its current article is still a draft; this pass does not certify it as closing every B1–B2/C1–C2 §2.1 descriptor. A follow-up should add the explicit PCIC contrasts above or document why an item is intentionally outside the grammar-reference scope.
- Keep §2.1 separate from §2.2–2.4 contour inventories and §4 rhythm/pauses/tempo. Do not duplicate those subjects in a single overloaded section.
- No canonical article body, frontmatter, review status or PR dependency was changed in this audit pass.
