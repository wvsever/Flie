# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written. Digest-bearing claims and limitations remain intact and may contain prior reviewer commentary; never attest blindness after seeing such conclusions.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 9.2,
  "detail": "run by the remote factory executor at e77274e2426cf29f49879b9ecd2681e7b545ecfb"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.2,
  "detail": "run by the remote factory executor at e77274e2426cf29f49879b9ecd2681e7b545ecfb"
 }
]
```

## lk-5695b1f2-346c-492b-bd4c-8e4d87e734d5

- inputSha256: `117780272eb4edd731fccdcacb31620d4355358f606ad9abe9760cf69126bd99`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-0edf69d42f51f0d2803f1d5b (cited), labour-act-1971/p-0e1bab590e7724cb8fa67aa9 (cited), labour-act-1971/p-1c1aa5f9cdfd7bbb7db4ce61 (context), labour-act-1971/p-dc7862084523992b76d447dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5695b1f2-346c-492b-bd4c-8e4d87e734d5","kind":"prohibition","title":"Child labour is prohibited: no work by children under 15 or still in full-time compulsory schooling","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-0e1bab590e7724cb8fa67aa9","quote":"Het is verboden kinderen arbeid te doen of laten verrichten of enige werkzaamheid buiten het kader van hun opvoeding of vorming te doen of laten uitvoeren."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-0e1bab590e7724cb8fa67aa9","quote":"Het is in ieder geval verboden kinderen enige werkzaamheid te doen of laten uitvoeren die een nadelige invloed kan hebben op de ontwikkeling van het kind"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-0edf69d42f51f0d2803f1d5b","quote":"\" kinderen \" : minderjarigen beneden 15 jaar of die nog onderworpen zijn aan de voltijdse leerplicht."},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-0e1bab590e7724cb8fa67aa9","quote":"<W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993>"}],"actor":{"text":"Anyone who has a child work (employers included).","evidenceIds":["e1"]},"action":{"text":"Must not have children work or perform any activity outside their education or training, and in any case no activity that may harm the child's development or endanger its integrity or well-being.","evidenceIds":["e1","e2"]},"conditions":[{"text":"'Children' are minors under 15 or still subject to full-time compulsory schooling (art. 6).","evidenceIds":["e3"]}],"limitations":["Research package rq-20e643e5175f2231c924e4357ca54307; reading of the Labour Act of 16 March 1971 (numac 1971031602), Justel consolidated text updated to 1 June 2026 (archived copy saved from Chrome).","The consolidation is dated 1 June 2026; amendments after that date (for example any further changes by the Act of 18 May 2026 or later acts) were not checked. The effective date of each quoted wording is only as shown in the inline Justel amendment notes; current applicability is unverified.","Individual derogations for artistic, media and modelling activities (art. 7.2 ff.) and light work by 15-year-olds (art. 7.15) are covered by separate propositions.","Students over 15 no longer in full-time compulsory schooling are 'young workers', not children; their rules are in arts. 8 to 10 and royal decrees not read here.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1993-02-01","evidenceIds":["e4"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 7.1, Art. 6. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-db446cc7-9391-4144-9873-c8fdbe55272a

- inputSha256: `027ca96eb55ac9c7a9baae9815248fd6acef6739062eef6b0a4630e6d95c243d`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-5b67f18852dfb00ca8b013dd (cited), labour-act-1971/p-9b2d06475906bdde298fe879 (cited), labour-act-1971/p-c41018141022578d322ead46 (cited), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (context), labour-act-1971/p-a456173ae86363327de67984 (context), labour-act-1971/p-436105e921b38c5a30d79880 (context), labour-act-1971/p-63a66554b15e01dd15b1e5db (context), labour-act-1971/p-ba68551f3619e2bbedddbe16 (cited), labour-act-1971/p-f35053acdc31aa97756e2642 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-db446cc7-9391-4144-9873-c8fdbe55272a","kind":"prohibition","title":"Labour Act art. 9: young workers may not do work beyond their strength, threatening their health or endangering their morality","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-9b2d06475906bdde298fe879","quote":"Jeugdige werknemers mogen geen arbeid verrichten die hun krachten te boven gaat, hun gezondheid bedreigt of hun zedelijkheid in gevaar brengt. De Koning kan bepalen welke arbeid in elk geval als zodanig moet worden aangemerkt."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-5b67f18852dfb00ca8b013dd","quote":"De jeugdige werknemers mogen geen ondergrondse arbeid verrichten in mijnen, groeven en graverijen."},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-c41018141022578d322ead46","quote":"De Koning kan het verrichten van gevaarlijke of ongezonde arbeid aan [1 ...]1 jeugdige werknemers verbieden of afhankelijk maken van de inachtneming van bepaalde beschermingsmaatregelen."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-5b67f18852dfb00ca8b013dd","quote":"<W 2010-04-28/01, art. 115, 029; Inwerkingtreding : 20-05-2010>"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-c41018141022578d322ead46","quote":"<W 2010-04-28/01, art. 116, 029; Inwerkingtreding : 20-05-2010>"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-ba68551f3619e2bbedddbe16","quote":"Inwerkingtreding : 9 april 1971"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"<W 1992-08-05/42, art. 6, 008; Inwerkingtreding : 01-02-1993>"}],"actor":{"text":"Employer of a young worker: a minor aged 15 or over no longer subject to full-time compulsory schooling (art. 2).","evidenceIds":["e2"]},"action":{"text":"Must not have the young worker do work that exceeds their strength, threatens their health or endangers their morality; the King may list such work.","evidenceIds":["e1"]},"limitations":["Research package rq-20e643e5175f2231c924e4357ca54307; reading of the Labour Act of 16 March 1971 (numac 1971031602), Justel consolidated text updated to 1 June 2026 (archived copy saved from Chrome).","The consolidation is dated 1 June 2026; amendments after that date (for example any further changes by the Act of 18 May 2026 or later acts) were not checked. The effective date of each quoted wording is only as shown in the inline Justel amendment notes; current applicability is unverified.","The royal decrees listing prohibited work for young workers (including welfare-at-work rules on young people at work) are not in this source; construction tasks permitted to students and apprentices must be checked there. The King may extend young-worker rules to workers aged 18 to 21 (art. 2).","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions.","LR5 improvement 2026-12-11: art. 8 (underground work in mines, quarries and pits) and art. 10 (King's power over dangerous or unhealthy work) were recorded as a condition, but neither is a prerequisite of the art. 9 ban, which applies to every young worker. Conditions emptied; art. 8 is kept as a scope limit under applicability and art. 10 as an unresolved dependency, with their quotes kept; schema 1.2.0; article number added to the title."],"applicability":{"status":"PARTIAL","jurisdiction":"BE","actors":["Employer of a young worker (Labour Act art. 2)"],"evidenceIds":["e2","e3"],"limits":"Covers only the general ban of art. 9 for every young worker as defined in art. 2. Underground work in mines, quarries and pits is banned separately and without further condition by art. 8, which this record does not state as its own rule. The royal decrees listing prohibited work were not read."},"unresolvedReferences":[{"type":"DEPENDS_ON","citation":"Labour Act art. 10 and the royal decrees made under arts. 9 and 10 that list work prohibited for young workers or make it subject to protective measures","sourceId":"labour-act-1971","evidenceIds":["e1","e4"],"note":"Not a condition of the art. 9 ban. Which work counts in any case as prohibited (art. 9, second sentence) and which dangerous or unhealthy work is prohibited or conditioned (art. 10) depends on royal decrees that are not archived; no proposition records art. 10 yet."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2010-05-20","evidenceIds":["e5","e6","e7","e8"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 8, Art. 10, Art. 9, Art. 2. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-14c2e3bf-2b90-41b0-b00a-c1c54b66c47d

- inputSha256: `5444aa2de800ed3ebe13a87ba8362f4060a37ff54d6db7536ab72fc4b7b22bcc`
- dependencyDigests: `{}`
- passages: night-work-royal-decree-1998-04-16/p-f9508bd872983076ffe83187 (context), night-work-royal-decree-1998-04-16/p-66a0821b79e6d5ac220c1e84 (cited), night-work-royal-decree-1998-04-16/p-988c2690eb3002f5dc92a6ca (context), night-work-royal-decree-1998-04-16/p-13b88be30af551a8bca9f190 (context), night-work-royal-decree-1998-04-16/p-964bc07c133d2d6e3a366f69 (cited), night-work-royal-decree-1998-04-16/p-24d8e2e68e4f92c2cf31922c (context), night-work-royal-decree-1998-04-16/p-6b898e781db5cdaf0c3d6f18 (context), night-work-royal-decree-1998-04-16/p-714fd648e4145be2a77ab20b (cited), night-work-royal-decree-1998-04-16/p-ae493a31d7f9a47cdba10281 (context), night-work-royal-decree-1998-04-16/p-36f808fff4d0282098e993f0 (context), night-work-royal-decree-1998-04-16/p-b13f3efea3312362de601f3b (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-14c2e3bf-2b90-41b0-b00a-c1c54b66c47d","kind":"definition","title":"Royal decree of 16 April 1998 art. 1: definition of a work regime with night performances (20:00-06:00) and its two exclusions","actor":{"text":"Employer organising a work regime (arbeidsregeling) for its workers, read together with the Act of 17 February 1997 on night work which this royal decree implements.","evidenceIds":["e4","e6"]},"action":{"text":"A work regime counts as a \"work regime with night performances\" when it includes performances between 20:00 and 06:00.","evidenceIds":["e1"]},"conditions":[{"text":"The definition applies for the purposes of the night-work legislation this decree implements (Act of 17 February 1997; consultation under the Labour Act and the night-work Act).","evidenceIds":["e4","e6"]}],"exceptions":[{"text":"Excluded: regimes in which only workers are employed who perform exclusively between 06:00 and 24:00.","evidenceIds":["e1","e2"]},{"text":"Excluded: regimes in which only workers are employed who usually start work from 05:00.","evidenceIds":["e1","e3"]}],"timing":[{"text":"The decree takes effect on 9 April 1998 (art. 4; Justel metadata gives entry into force 9 April 1998); the preamble states the night-work Act enters into force on 8 April 1998.","evidenceIds":["e5","e6","e7"]}],"limitations":["Research package rq-c798a1b70ae1df69800de2cdb0fd7812; reading of the archived Justel consolidated text of the royal decree of 16 April 1998 (generally binding royal decree, NUMAC 1998012225), text updated to 1 June 2026. Evidence e7 (art. 4) is a context passage outside the assigned package.","The exclusions are worded as \"only\" such workers are employed: a regime mixing excluded and non-excluded workers is not excluded on this reading. This interpretation, and how the definition interacts with art. 35-38 of the Labour Act of 16 March 1971 (night-work prohibition and its exceptions) and with sector or company agreements, were not verified.","Current applicability beyond the archived consolidated text was not verified. No executable rule; Flie must not classify a schedule as night work for legal purposes on this proposition alone. Empty collections do not imply absence."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-66a0821b79e6d5ac220c1e84","quote":"Onder arbeidsregeling met nachtprestaties dient te worden verstaan een arbeidsregeling met prestaties tussen 20 uur en 6 uur, met uitsluiting van de arbeidsregelingen waarin enkel worden tewerkgesteld :"},{"id":"e2","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-66a0821b79e6d5ac220c1e84","quote":"- werknemers die uitsluitend prestaties verrichten tussen 6 uur en 24 uur;"},{"id":"e3","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-66a0821b79e6d5ac220c1e84","quote":"- werknemers die gewoonlijk beginnen te werken vanaf 5 uur."},{"id":"e4","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-964bc07c133d2d6e3a366f69","quote":"16 APRIL 1998. - Koninklijk besluit tot uitvoering van de wet van 17 februari 1997 betreffende de nachtarbeid"},{"id":"e5","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-964bc07c133d2d6e3a366f69","quote":"Inwerkingtreding : 9 april 1998"},{"id":"e6","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-714fd648e4145be2a77ab20b","quote":"Overwegende dat de wet betreffende de nachtarbeid in werking treedt op 8 april 1998, moeten de ondernemingen dringend op de hoogte worden gebracht van de definitie van een arbeidsregeling met nachtprestaties"},{"id":"e7","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-b13f3efea3312362de601f3b","quote":"Art. 4. Dit besluit heeft uitwerking op 9 april 1998."},{"id":"e8","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-964bc07c133d2d6e3a366f69","quote":"Inwerkingtreding : 9 april 1998"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1998-04-09","evidenceIds":["e8"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 1, Art. 5, Art. 4."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-2f33f0a0-e7cb-49ff-8169-52aef548c277

- inputSha256: `b3fedf6347c62e0913a8182142e485847b86820571f82f31f31f9f0b56b22212`
- dependencyDigests: `{}`
- passages: night-work-royal-decree-1998-04-16/p-66a0821b79e6d5ac220c1e84 (context), night-work-royal-decree-1998-04-16/p-988c2690eb3002f5dc92a6ca (cited), night-work-royal-decree-1998-04-16/p-36f808fff4d0282098e993f0 (cited), night-work-royal-decree-1998-04-16/p-6b898e781db5cdaf0c3d6f18 (context), night-work-royal-decree-1998-04-16/p-714fd648e4145be2a77ab20b (cited), night-work-royal-decree-1998-04-16/p-ae493a31d7f9a47cdba10281 (context), night-work-royal-decree-1998-04-16/p-b13f3efea3312362de601f3b (context), labour-act-1971/p-a588de5e5dd15054a87adbce (context), labour-act-1971/p-a6d7aa774c8c5d647972f888 (cited), labour-act-1971/p-8a5e742519652ba0b24b6d24 (context), night-work-royal-decree-1998-04-16/p-13b88be30af551a8bca9f190 (context), night-work-royal-decree-1998-04-16/p-964bc07c133d2d6e3a366f69 (cited), night-work-royal-decree-1998-04-16/p-24d8e2e68e4f92c2cf31922c (context), labour-act-1971/p-63a66554b15e01dd15b1e5db (context), labour-act-1971/p-ba68551f3619e2bbedddbe16 (cited), labour-act-1971/p-f35053acdc31aa97756e2642 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-2f33f0a0-e7cb-49ff-8169-52aef548c277","kind":"obligation","title":"Royal decree of 16 April 1998 art. 2: mandatory topics of the consultation on introducing night-work regimes","actor":{"text":"Employer holding the consultation of workers' representatives or of the staff required by art. 38 of the Labour Act of 16 March 1971 and art. 9 of the Act of 17 February 1997 on night work.","evidenceIds":["e7","e8"]},"action":{"text":"The consultation must cover: compliance with national CAO no. 46 of 23 March 1990 (accompanying measures for shift work and other work with night performances); the necessary safety measures; childcare options; equal pay for men and women; and the number of workers concerned.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Applies where the consultation under art. 38 Labour Act / art. 9 night-work Act is required (introduction of a regime with night performances).","evidenceIds":["e7","e8","e11","e12","e13"]}],"timing":[{"text":"Context (art. 3, § 2, outside the package): the report of the consultations is sent by registered post to the chair of the joint committee within seven days after the consultations.","evidenceIds":["e9","e10"]}],"limitations":["Research package rq-c798a1b70ae1df69800de2cdb0fd7812; archived Justel consolidated text (to 1 June 2026) of the royal decree of 16 April 1998, a generally binding royal decree. Art. 3 § 1 is shown as \"[1 ...]1\" (repealed or emptied by the Act of 18 May 2026, art. 17, in force 1 June 2026); art. 3 § 2 (e9, e10) is a context passage outside this package and its current wording after that Act was not separately verified.","The quotes stop before the section sign, which the extractor renders as U+FFFD (\"� 3\"); the referenced paragraphs are art. 38, § 3 Labour Act and art. 9, § 4 night-work Act per the full text.","When the consultation is legally required (the cases in art. 38 Labour Act and art. 9 of the night-work Act) was not verified here. The archived Act of 18 May 2026 (source labour-act-2026-05-18, art. 16) replaces art. 38, §§ 1 and 2, of the Labour Act and repeals the fourth paragraph of art. 38, § 3; the consultation paragraph must therefore be re-read in its post-2026 wording before relying on this list. Flie only records schedules; it does not run the consultation. No executable rule; empty collections do not imply absence.","Opus review: the archived consolidated Labour Act (to 1 June 2026, source labour-act-1971, art. 38, § 3, e11-e13) still requires the employer to consult the workers' representatives before the procedures of §§ 1 and 2 and lets the King set the minimum topics, which is the basis for this list; the exact cases in which a night regime triggers those procedures were not re-checked here."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-988c2690eb3002f5dc92a6ca","quote":"moet over de volgende onderwerpen gaan :"},{"id":"e2","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-988c2690eb3002f5dc92a6ca","quote":"- de naleving van de collectieve arbeidsovereenkomst nr. 46 van 23 maart 1990, gesloten in de Nationale Arbeidsraad, betreffende de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties alsook voor andere vormen van arbeid met nachtprestaties;"},{"id":"e3","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-988c2690eb3002f5dc92a6ca","quote":"- de nodige veiligheidsmaatregelen;"},{"id":"e4","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-988c2690eb3002f5dc92a6ca","quote":"- de mogelijkheden inzake kinderopvang;"},{"id":"e5","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-988c2690eb3002f5dc92a6ca","quote":"- de gelijke behandeling van mannen en vrouwen op het stuk van de bezoldiging;"},{"id":"e6","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-988c2690eb3002f5dc92a6ca","quote":"- het aantal betrokken werknemers."},{"id":"e7","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-988c2690eb3002f5dc92a6ca","quote":"Art. 2. De raadpleging van de werknemersvertegenwoordigers of van het personeel bepaald in artikel 38,"},{"id":"e8","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-714fd648e4145be2a77ab20b","quote":"evenals van de punten waarover de raadplegingen met de werknemersvertegenwoordigers of van het personeel moeten gaan;"},{"id":"e9","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-36f808fff4d0282098e993f0","quote":"Het verslag van de raadplegingen, bedoeld in artikel 9,"},{"id":"e10","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-36f808fff4d0282098e993f0","quote":"wordt, binnen zeven dagen volgend op de raadplegingen, bij een ter post aangetekende brief overgemaakt aan de Voorzitter van het Paritair Comit"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"Alvorens de procedures te beginnen bepaald in de"},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"is de werkgever ertoe gehouden de werknemersvertegenwoordigers te raadplegen betreffende de noodzakelijke aanpassingen van de arbeidsvoorwaarden van de werknemers tewerkgesteld in arbeidsregelingen bedoeld in"},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"De Koning bepaalt over welke onderwerpen deze raadplegingen tenminste moeten gaan."},{"id":"e14","sourceId":"night-work-royal-decree-1998-04-16","passageId":"p-964bc07c133d2d6e3a366f69","quote":"Inwerkingtreding : 9 april 1998"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-ba68551f3619e2bbedddbe16","quote":"Inwerkingtreding : 9 april 1971"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1998-04-09","evidenceIds":["e14","e15"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 2, Art. 5, Art. 3, Art. 38."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-745b7aab-a097-4c9f-9bc5-8ec44aa3ec57

- inputSha256: `bc38a41171bc73585e5aae65127ea714a243999f2b6fc7e61262776451e75ad6`
- dependencyDigests: `{}`
- passages: pc124-rest-days-royal-decree-2026-10-04/p-fb6cfbba8e82775e172e72df (context), pc124-rest-days-royal-decree-2026-10-04/p-5c8e927e8d44c2f263a7c481 (cited), pc124-rest-days-royal-decree-2026-10-04/p-7567f7fff5b516714df6d0d8 (context), pc124-rest-days-royal-decree-2026-10-04/p-0048867f2c5b98303ed8e078 (context), pc124-rest-days-royal-decree-2026-10-04/p-827331443ac378eeec1ae4e7 (cited), pc124-rest-days-royal-decree-2026-10-04/p-145d096e0144318fa6bec905 (cited), pc124-rest-days-royal-decree-2026-10-04/p-d8c2dd6136c5b4474ae5be2d (cited), pc124-rest-days-royal-decree-2026-10-04/p-9bb84bbb7e549e934f60179a (context), pc124-rest-days-royal-decree-2026-10-04/p-7adbcee6995b6d9e21951c54 (context), pc124-rest-days-royal-decree-2026-10-04/p-3a1e9859aebb5ac68ef1f9ea (cited), pc124-rest-days-royal-decree-2026-10-04/p-2cb61fb4cb8322cd1ec056c1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-745b7aab-a097-4c9f-9bc5-8ec44aa3ec57","kind":"obligation","title":"PC 124 statutory rest days 2027 and 2028 (royal decree of 4 October 2026): 2-5 and 12 November and 24 December 2027; 4-7 January, 26 May and 30 October 2028","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-rest-days-royal-decree-2026-10-04","passageId":"p-5c8e927e8d44c2f263a7c481","quote":"4 OKTOBER 2026. - Koninklijk besluit tot vaststelling van de rustdagen als vermindering van de arbeidsduur"},{"id":"e2","sourceId":"pc124-rest-days-royal-decree-2026-10-04","passageId":"p-5c8e927e8d44c2f263a7c481","quote":"Publicatie: 13 oktober 2026"},{"id":"e3","sourceId":"pc124-rest-days-royal-decree-2026-10-04","passageId":"p-5c8e927e8d44c2f263a7c481","quote":"Inwerkingtreding : 23 oktober 2026"},{"id":"e4","sourceId":"pc124-rest-days-royal-decree-2026-10-04","passageId":"p-827331443ac378eeec1ae4e7","quote":"Dit besluit is van toepassing op de werkgevers die onder het Paritair"},{"id":"e5","sourceId":"pc124-rest-days-royal-decree-2026-10-04","passageId":"p-145d096e0144318fa6bec905","quote":"hebben in 2027 recht op zes rustdagen, als volgt vastgesteld:\n- 2 november 2027;\n- 3 november 2027;\n- 4 november 2027;\n- 5 november 2027;\n- 12 november 2027;\n- 24 december 2027."},{"id":"e6","sourceId":"pc124-rest-days-royal-decree-2026-10-04","passageId":"p-d8c2dd6136c5b4474ae5be2d","quote":"hebben in 2028 recht op zes rustdagen, als volgt vastgesteld:\n- 4 januari 2028;\n- 5 januari 2028;\n- 6 januari 2028;\n- 7 januari 2028;\n- 26 mei 2028;\n- 30 oktober 2028."},{"id":"e7","sourceId":"pc124-rest-days-royal-decree-2026-10-04","passageId":"p-3a1e9859aebb5ac68ef1f9ea","quote":"artikel 2, zesde lid, ingevoegd bij de wet van 12 augustus 2000;"},{"id":"e8","sourceId":"pc124-rest-days-royal-decree-2026-10-04","passageId":"p-3a1e9859aebb5ac68ef1f9ea","quote":"van 2 juli 2026;"},{"id":"e9","sourceId":"pc124-rest-days-royal-decree-2026-10-04","passageId":"p-3a1e9859aebb5ac68ef1f9ea","quote":"van de rol werd afgevoerd op 28 augustus 2026"},{"id":"e10","sourceId":"pc124-rest-days-royal-decree-2026-10-04","passageId":"p-5c8e927e8d44c2f263a7c481","quote":"Inwerkingtreding : 23 oktober 2026"}],"actor":{"text":"Employers within Joint Committee 124 and the manual workers they employ.","evidenceIds":["e4"]},"action":{"text":"Grant six statutory rest days in 2027 and six in 2028 on the dates fixed by the decree.","evidenceIds":["e1","e5","e6"]},"conditions":[{"text":"Fixed under art. 2, sixth paragraph, of royal decree no. 213 after the advice of Joint Committee 124 of 2 July 2026; the request for the Council of State's advice was removed from the roll on 28 August 2026.","evidenceIds":["e7","e8","e9"]}],"timing":[{"text":"2027: 2, 3, 4, 5 and 12 November and 24 December 2027.","evidenceIds":["e5"]},{"text":"2028: 4, 5, 6 and 7 January, 26 May and 30 October 2028.","evidenceIds":["e6"]},{"text":"Published 13 October 2026, in force 23 October 2026.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"Six rest days in each of 2027 and 2028.","evidenceIds":["e5","e6"]}],"limitations":["Research package rq-67f2d897ddd2ff2e8a73cdc89b679e08 (assigned passage p-5c8e927e8d44c2f263a7c481, the title and publication block). Arts. 1-3 (p-827331443ac378eeec1ae4e7, p-145d096e0144318fa6bec905, p-d8c2dd6136c5b4474ae5be2d) and the preamble (p-3a1e9859aebb5ac68ef1f9ea) are context passages of the same source.","Royal decree (legislation) taken under art. 2, sixth paragraph, of royal decree no. 213; no general-binding step is needed. Archived from Justel (consolidated HTML). This is a new stand-alone decree for 2027-2028, not an amendment of the royal decree of 18 May 2022; no amendment was found in the archived consolidation. Weekdays are not stated in the decree and were not derived here.","Statutory basis: royal decree no. 213 of 26 September 1983 (archived as royal-decree-213-1983), art. 2: for every year after 2000 the workers have six rest days and the King fixes their dates after the joint committee's advice; these rest days are assimilated with working days for social security. Arts. 3-4 of the same decree (a ban with two exceptions, where Sunday work is allowed by art. 12 of the Labour Act or for customer service at building-material traders, and compensatory rest within six weeks) refer literally only to the 1987-1992 dates; whether they cover these days is an open question (see lk-c9bcbdb4-8936-4522-8434-3b2cf0e07ba1), and Social Penal Code art. 156 assumes a ban. Art. 5 suspends the contract with a flat daily wage equal to the unemployment benefit plus Constructiv's supplement, paid by Constructiv. Those articles are batch P1-045's material and were read here only as context.","The collective (CAO) rest days for 2027-2028 are set by a separate PC 124 CAO of 2 July 2026 (archived as pc124-cao-2026-07-02-rest-days, not read here and outside this package); whether that CAO has been made generally binding was not checked. A 2027 or 2028 calendar needs both sets.","For Flie: candidate entries for the 2027 and 2028 PC 124 sector calendar of statutory rest days, applying to all PC 124 manual workers regardless of region.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-23","evidenceIds":["e10"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 1, Art. 2, Art. 3, Art. 4."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-4aae1a0a-cf78-49f8-ada4-a8828b0e8906

- inputSha256: `00434fabc7ba69da201b30aff80553669422d7805cc325aa78dfe8a6f44e42ad`
- dependencyDigests: `{}`
- passages: posting-act-2002/p-d82efe54064af5d9954df742 (context), posting-act-2002/p-0dce7d590b38522112e11886 (cited), posting-act-2002/p-d9cee5c8d2c750c3d3a3215f (context), posting-act-2002/p-8174f568efdd6658a75468e5 (context), posting-act-2002/p-c1f67ce899a0c795fb0eb277 (cited), posting-act-2002/p-f4c8bf998245631c246f1b98 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4aae1a0a-cf78-49f8-ada4-a8828b0e8906","kind":"obligation","title":"Posting Act 2002 art. 5 §§ 1 and 3: employer of a worker posted to Belgium must respect penally sanctioned Belgian laws and generally binding CAOs on working, wage and employment conditions; for work in the first 12 months of the actual posting (18 after a timely motivated notification), travel, meal and lodging allowances only for travel to or from the usual Belgian workplace or between workplaces; supplementary pensions excluded; after that, the wider § 2 rule applies","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"De werkgever die in Belgi"},{"id":"e2","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"is ertoe gehouden, voor de arbeidsprestaties die er worden verricht, de arbeids-, loon- en tewerkstellingsvoorwaarden na te leven die bepaald worden door wettelijke en bestuursrechtelijke bepalingen die strafrechtelijk beteugeld worden"},{"id":"e3","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"alsook door conventionele bepalingen die door de Koning algemeen verbindend verklaard zijn overeenkomstig de wet van 5 december 1968"},{"id":"e4","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"slechts beschouwd als arbeids-, loon- en tewerkstellingsvoorwaarden in zoverre zij betrekking hebben op de reis-, maaltijd- en verblijfkosten die gedetacheerde werknemers maken wanneer zij moeten reizen van en naar hun gewone werkplaats in Belgi"},{"id":"e5","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"of wanneer zij door hun werkgever tijdelijk vanuit die gewone werkplaats naar een andere werkplaats worden gezonden."},{"id":"e6","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"en voorzien in bijdragen aan aanvullende pensioenregelingen, niet beschouwd als arbeids-, loon- en tewerkstellingsvoorwaarden."},{"id":"e7","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"Onder loonvoorwaarden, zoals bedoeld in paragrafen 1 en 2 wordt verstaan: de lonen, voordelen en vergoedingen die verschuldigd zijn krachtens wettelijke en bestuursrechtelijke bepalingen die strafrechtelijk gesanctioneerd worden"},{"id":"e8","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"(1)<W 2020-06-12/05, art. 6, 005; Inwerkingtreding : 30-07-2020>"},{"id":"e9","sourceId":"posting-act-2002","passageId":"p-c1f67ce899a0c795fb0eb277","quote":"De bepalingen van deze wet vormen geen beletsel voor de toepassing van arbeids-, loon- en tewerkstellingsvoorwaarden die gunstiger zijn voor de"},{"id":"e10","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"de daadwerkelijke duur van de detachering in Belgi"},{"id":"e11","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"twaalf maanden overschrijdt, moet de werkgever, voor wat de arbeidsprestaties betreft die na deze twaalf maanden worden gepresteerd, vanaf 30 juli 2020 de arbeids-, loon- en tewerkstellingsvoorwaarden naleven die zijn neergelegd in"},{"id":"e12","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"de bepalingen die voorzien in bijdragen aan aanvullende pensioenregelingen"},{"id":"e13","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"Het eerste lid is niet van toepassing op een bijkomende periode van zes maanden die begint te lopen op de eerste dag van de dertiende maand van de detachering"},{"id":"e14","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"<W 2020-06-12/05, art. 6, 005; Inwerkingtreding : 30-07-2020>"},{"id":"e15","sourceId":"posting-act-2002","passageId":"p-c1f67ce899a0c795fb0eb277","quote":"<W 2020-06-12/05, art. 11, 005; Inwerkingtreding : 30-07-2020>"}],"actor":{"text":"Employer that employs a posted worker in Belgium.","evidenceIds":["e1","e2"]},"action":{"text":"For the work performed in Belgium, complies with the working, wage and employment conditions laid down in Belgian statutory and regulatory provisions that carry criminal sanctions and in collective-agreement provisions declared generally binding by the King under the Act of 5 December 1968 (the § 1 set, which is the whole rule for work in the first twelve months of the actual posting, or the first eighteen months after a timely motivated notification under § 2).","evidenceIds":["e1","e2","e3","e11","e13"]},"conditions":[{"text":"Wage conditions mean the wages, benefits and allowances due under such penally sanctioned provisions and generally binding agreements, excluding contributions to supplementary pension schemes (§ 3).","evidenceIds":["e7"]}],"exceptions":[{"text":"For work performed in the first twelve months of the actual posting (or the first eighteen months after a timely motivated notification under § 2), generally binding agreement provisions on allowances or reimbursement of travel, meal and lodging costs for workers away from home count only for costs the posted worker incurs travelling to and from the usual workplace in Belgium, or when temporarily sent by the employer from that workplace to another workplace. The limitation derogates from § 1, first paragraph, only; § 2 does not repeat it.","evidenceIds":["e4","e5","e11","e13"]},{"text":"Generally binding agreement provisions on contributions to supplementary pension schemes are not working, wage and employment conditions for posted workers (§ 1); § 2 also excludes them after twelve (or eighteen) months.","evidenceIds":["e6","e12"]},{"text":"Long-term posting (§ 2, from 30 July 2020): for work performed after the actual posting in Belgium exceeds twelve months (eighteen after a timely motivated notification), the employer must comply with the working, wage and employment conditions in all Belgian statutory and regulatory provisions and generally binding agreement provisions, except the rules on procedures, formalities and conditions for concluding and terminating the employment contract (including the non-compete clause) and, for agreements, provisions on supplementary pension contributions; this rule is recorded in lk-735d44a9-0610-4ffe-ae6e-695ce1aef55a. Negative scenario: for work in the fourteenth month of a posting for which no motivated notification was given, the § 1 set and its travel-allowance limitation are not the applicable rule.","evidenceIds":["e10","e11","e12","e13"]},{"text":"The Act does not prevent the application of conditions more favourable to the posted worker (art. 7).","evidenceIds":["e9"]}],"timing":[{"text":"Art. 5 in its current wording from the Act of 12 June 2020, in force 30 July 2020 (§ 2 last paragraph amended 2022).","evidenceIds":["e8"]}],"limitations":["Research package rq-7950c93e468a7aa280c7ce09ddaed74a. Passage p-0dce7d590b38522112e11886 (art. 5); art. 7 (p-c1f67ce899a0c795fb0eb277) is context. Art. 5 § 1, fourth paragraph (the King may take other public-order measures) and art. 6/1 (posting allowances count as wages unless reimbursing actual costs; unclear allowances are treated wholly as cost reimbursement, p-8174f568efdd6658a75468e5, outside the package) are not separately proposed.","Instrument: Act of 5 March 2002 on working, wage and employment conditions for workers posted to Belgium and compliance with them (federal statute), consolidated Justel text updated to 11 July 2022 (title block p-30d62c2128f5b25f3392475e: published 13 March 2002, in force 1 April 2002). It transposes Directives 96/71/EC, 2014/67/EU, (EU) 2018/957 and (EU) 2020/1057 (art. 1/1). Amendments after 11 July 2022 were not verified.","Consequence for PC 124: generally binding PC 124 agreements (for example the wage scales declared binding by royal decree of 10 April 2015 and the travel-cost agreement declared binding by royal decree of 6 September 2020) apply to workers posted to Belgian construction sites, within the § 1 limits during the first 12 months of the actual posting (18 after a timely motivated notification) and under § 2 after that; which PC 124 agreements are binding at a given date must be checked per agreement. The FPS Employment posting sheet for PC 124 (archived as fps-employment-posting-sheet-pc124-en) was not read for this proposition.","The archived Justel HTML shows replacement characters for section signs and degree signs; quotes avoid or keep them exactly.","For Flie, foreign subcontractors' workers on a Belgian site are owed the Belgian minimum conditions; Flie can hold the evidence (time records, site) but does not compute or certify compliance.","LR5 improvement 2026-12-15: bounded the § 1 set and the travel, meal and lodging limitation to work in the first twelve months of the actual posting (eighteen after a timely motivated notification), and added the § 2 long-term posting rule as an exception with a negative scenario, cross-referring lk-735d44a9-0610-4ffe-ae6e-695ce1aef55a (§ 2) and lk-506b6c2c-6180-44c1-8489-fe60bf28ba48 (PC 124 travel allowances). § 3 defines wage conditions for both §§ 1 and 2 by reference to penally sanctioned provisions and generally binding agreements; how that definition narrows the wage part of § 2 is not settled here and stays unknown. No typed relationship added: lk-735d44a9 is a parallel provision of the same article, not a prerequisite or derogation of § 1.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-07-30","evidenceIds":["e14","e15"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 5, Art. 7. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-735d44a9-0610-4ffe-ae6e-695ce1aef55a

- inputSha256: `7fe5df1773dbfe8dbca7a74daa812fcd4fcbe177ac1a289b383c42bc8ab9dd5e`
- dependencyDigests: `{}`
- passages: posting-act-2002/p-d82efe54064af5d9954df742 (context), posting-act-2002/p-0dce7d590b38522112e11886 (cited), posting-act-2002/p-d9cee5c8d2c750c3d3a3215f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-735d44a9-0610-4ffe-ae6e-695ce1aef55a","kind":"deadline","title":"Posting Act 2002 art. 5 § 2: after 12 months of actual posting (18 months with a motivated notification before the end of month 12) nearly all Belgian employment law applies, except contract conclusion and termination rules, non-compete clauses and supplementary pensions","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"Wanneer de daadwerkelijke duur van de detachering in Belgi"},{"id":"e2","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"twaalf maanden overschrijdt, moet de werkgever, voor wat de arbeidsprestaties betreft die na deze twaalf maanden worden gepresteerd, vanaf 30 juli 2020 de arbeids-, loon- en tewerkstellingsvoorwaarden naleven die zijn neergelegd in:"},{"id":"e3","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"de wettelijke en bestuursrechtelijke bepalingen, met uitzondering van de bepalingen over de procedures, formaliteiten en voorwaarden van de sluiting en de be"},{"id":"e4","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"de bepalingen die voorzien in bijdragen aan aanvullende pensioenregelingen."},{"id":"e5","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"indien de werkgever een gedetacheerde werknemer vervangt door een andere gedetacheerde werknemer, die op dezelfde plaats dezelfde taak uitvoert"},{"id":"e6","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"de tewerkstellingsperiodes in Belgi"},{"id":"e7","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"Het eerste lid is niet van toepassing op een bijkomende periode van zes maanden die begint te lopen op de eerste dag van de dertiende maand van de detachering"},{"id":"e8","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"een gemotiveerde kennisgeving verstrekt aan de door de koning aangewezen ambtenaren."},{"id":"e9","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"voor het einde van de twaalfde maand van de tewerkstelling van de gedetacheerde werknemer, of"},{"id":"e10","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"wordt er onder andere rekening gehouden met de aard van de te verrichten diensten, de uit te voeren werkzaamheden en het adres of de adressen van de plaats van tewerkstelling."},{"id":"e11","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"geacht te zijn be"},{"id":"e12","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"De Koning bepaalt de wijze van mededeling en de gegevens die moeten worden opgenomen in de kennisgeving"},{"id":"e13","sourceId":"posting-act-2002","passageId":"p-0dce7d590b38522112e11886","quote":"<W 2022-06-19/01, art. 8, 006; Inwerkingtreding : 11-07-2022>"}],"actor":{"text":"Employer of a worker posted to Belgium.","evidenceIds":["e2"]},"action":{"text":"For work performed after 12 months of actual posting in Belgium, complies (from 30 July 2020) with the working, wage and employment conditions in Belgian statutory and regulatory provisions and in generally binding collective agreements, except the rules on procedures, formalities and conditions for concluding and terminating the employment contract (including non-compete clauses) and, for agreements, provisions on supplementary pension contributions.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"If the employer replaces a posted worker by another posted worker performing the same task at the same place, the Belgian employment periods of all workers concerned are added up; whether it is the same task at the same place takes into account the nature of the services, the work and the workplace address or addresses.","evidenceIds":["e5","e6","e10"]}],"exceptions":[{"text":"The 12-month rule does not apply for an additional six months from the first day of the 13th month if the employer or its agent gives the inspectors a motivated notification in time.","evidenceIds":["e7","e8"]},{"text":"For drivers in road-transport sector activities, the posting is deemed to end when the driver leaves Belgian territory in international transport, and such posting periods are not cumulated (inserted 2022).","evidenceIds":["e11"]}],"timing":[{"text":"Motivated notification before the end of the 12th month of the posted worker's employment (or on 30 July 2020 for postings then between 12 and 18 months); the King sets the form and content.","evidenceIds":["e9","e12"]}],"quantities":[{"text":"12 months; extension by 6 months to 18 months.","evidenceIds":["e2","e7"]}],"limitations":["Research package rq-7950c93e468a7aa280c7ce09ddaed74a. Passage p-0dce7d590b38522112e11886 (art. 5 § 2).","Instrument: Act of 5 March 2002 on working, wage and employment conditions for workers posted to Belgium and compliance with them (federal statute), consolidated Justel text updated to 11 July 2022 (title block p-30d62c2128f5b25f3392475e: published 13 March 2002, in force 1 April 2002). It transposes Directives 96/71/EC, 2014/67/EU, (EU) 2018/957 and (EU) 2020/1057 (art. 1/1). Amendments after 11 July 2022 were not verified.","The implementing royal decree on the notification is art. 4ter of the royal decree of 1 April 2007, inserted by the royal decree of 15 July 2020 from 30 July 2020 (lk-4daf0e00-26ba-4ffb-b3a3-feac3e3ea07f): identity, the last Limosa declaration number and the reasons, through FOD WASO's electronic form (Limosa-exempt employers: worker identity and the date the posting passes twelve months, by e-mail). How the 12 months are counted across interruptions is not stated beyond the replacement rule and was not researched.","The archived Justel HTML shows replacement characters for section signs and degree signs; quotes avoid or keep them exactly.","For Flie, posting start dates per worker and per site/task would let the office see a posting approach 12 months; whether to notify the extension is the company's decision and is made outside Flie.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-11","evidenceIds":["e13"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 5. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-dcd39e1f-d108-4488-87e9-2ded9f293bc5

- inputSha256: `55b5c62f7b176fedf3058f95d07cb7a2280243157782fc88275e37fed8dbe0b6`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-02f587b72371cba856ebadbf (context), procurement-execution-rules-2013/p-0f7eb757a5509d7280571874 (cited), procurement-execution-rules-2013/p-49626168acd18c7d4c043347 (context), procurement-execution-rules-2013/p-27506ea65a4fbecc23218acd (context), procurement-execution-rules-2013/p-353c8434811d0f53ec748a8e (cited), procurement-execution-rules-2013/p-7d6d76be744f709a12f22b49 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dcd39e1f-d108-4488-87e9-2ded9f293bc5","kind":"obligation","title":"Subcontracting in public contracts (royal decree of 14 January 2013, art. 12): the contractor remains liable to the contracting authority when it entrusts performance to third parties, with whom the authority has no contractual link; it must use predetermined subcontractors on whose capacity it relied for its qualitative selection on the criteria of educational and professional qualifications or relevant professional experience, or whom the authority imposes, and in those two cases needs the authority's prior consent to use other subcontractors; subcontractors named in the offer are in principle the only ones used unless the authority consents; for works contracts the contracting authority refers in the contract documents to the subcontractor's direct action under Civil Code art. 1798","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-600e2dda-9c52-4d23-9743-554e20fddcca"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-0f7eb757a5509d7280571874","quote":"De opdrachtnemer blijft aansprakelijk ten opzichte van de aanbesteder wanneer hij de uitvoering van zijn verbintenissen geheel of gedeeltelijk aan derden toevertrouwt. De aanbesteder heeft geen enkele contractuele band met die derden."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-0f7eb757a5509d7280571874","quote":"doet de opdrachtnemer verplicht een beroep op een of meerdere vooraf bepaalde onderaannemer(s):"},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-0f7eb757a5509d7280571874","quote":"wanneer de aanbesteder het inzetten van bepaalde onderaannemers oplegt aan de opdrachtnemer."},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-0f7eb757a5509d7280571874","quote":"Het inzetten van andere onderaannemers is onderworpen aan de voorafgaande toestemming van de aanbesteder."},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-0f7eb757a5509d7280571874","quote":"kan de eerstgenoemde, wanneer hij in de uitvoering gebruik maakt van onderaanneming, daarbij in principe alleen beroep doen op de betreffende voorgedragen onderaannemers, tenzij wanneer hij de toestemming van de aanbesteder verkrijgt tot het inzetten van een andere onderaannemer."},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-0f7eb757a5509d7280571874","quote":"Wanneer het om een overheidsopdracht voor werken gaat verwijst de aanbesteder in de opdrachtdocumenten naar de rechtstreekse vordering van de onderaannemer conform artikel 1798 van het Burgerlijk Wetboek."},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-0f7eb757a5509d7280571874","quote":"(1)<KB 2017-06-22/01, art. 12, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-0f7eb757a5509d7280571874","quote":"Het eerste lid is niet van toepassing in het geval waarbij de aanbesteder, overeenkomstig artikel 12/2, zou hebben verzocht om vervanging van de betreffende onderaannemer(s)"},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-0f7eb757a5509d7280571874","quote":"wanneer de opdrachtnemer voor zijn kwalitatieve selectie in verband met de criteria inzake de studie- en beroepskwalificaties, of inzake de relevante beroepservaring, gebruik heeft gemaakt van de draag kracht van vooraf bepaalde onderaannemers"},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-353c8434811d0f53ec748a8e","quote":"In dat geval is de opdrachtnemer gehouden een beroep te doen op de onderaannemer die in aanmerking werd genomen voor de kwalitatieve selectie en kan hij geen andere onderaannemer kiezen dan mits de voorafgaande instemming van de aanbestedende overheid."},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-353c8434811d0f53ec748a8e","quote":"Deze redenering geldt ook wanneer de onderaannemer ge"},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-0f7eb757a5509d7280571874","quote":"<KB 2017-06-22/01, art. 12, 004; Inwerkingtreding : 30-06-2017>"}],"actor":{"text":"Contractors performing public contracts using subcontractors; for the art. 1798 reference, the contracting authority.","evidenceIds":["e1","e6"]},"action":{"text":"The contractor remains liable for subcontracted performance. In the two cases of art. 12 § 2 it uses the predetermined or imposed subcontractors and needs the authority's prior consent to use other subcontractors; where it named subcontractors in its offer (art. 12 § 3) it uses in principle only those unless the authority consents. Outside these cases art. 12 sets no consent requirement for subcontracting. Separately, in a public works contract the contracting authority refers in the contract documents to the subcontractor's direct action under Civil Code art. 1798.","evidenceIds":["e1","e2","e3","e4","e9","e5","e10","e6"]},"conditions":[{"text":"Predetermined subcontractors must be used, and other subcontractors need the authority's prior consent, only in two cases: (1) the contractor relied on their capacity for its qualitative selection on the criteria of educational and professional qualifications or relevant professional experience (art. 73 § 1 of the royal decree on classic sectors, art. 72 of the one on special sectors or art. 79 of the one on defence and security); reliance on other capacities does not trigger this duty under art. 12 § 2, 1°; or (2) the authority imposes certain subcontractors. The consent sentence is the second paragraph of art. 12 § 2 and follows these two cases; the report to the King explains it as the condition for choosing another subcontractor than the one relied on for selection, and applies the same reasoning to subcontractors named in the offer and to imposed ones.","evidenceIds":["e2","e9","e3","e4","e10","e11"]}],"exceptions":[{"text":"The rule that only the subcontractors named in the offer are used does not apply where the authority asked for a subcontractor's replacement under art. 12/2 because of an exclusion ground.","evidenceIds":["e8"]}],"timing":[{"text":"Current wording in force from 30 June 2017.","evidenceIds":["e7"]}],"limitations":["LR5 improvement 2026-12-10: the prior-consent rule ('Het inzetten van andere onderaannemers is onderworpen aan de voorafgaande toestemming van de aanbesteder') is now limited to the two cases of art. 12 § 2, as its place in § 2 (second paragraph, after the two cases, followed by a paragraph that refers back to 'het eerste lid, onder 2°') and the report to the King on art. 12 (passage p-353c8434811d0f53ec748a8e) show; the earlier action read it as a consent duty for any subcontracting. The report to the King was written for the original 2013 wording, is guidance, not law, and is cited only as consistent with the text's structure. Whether, in those two cases, consent is needed only to replace the predetermined or imposed subcontractors or also to add subcontractors for other parts of the work is not settled by the text and is left open.","LR5 improvement 2026-12-10: the predetermined-subcontractor duty of art. 12 § 2, 1° is now limited, as the text says, to reliance on the subcontractors' capacity for the qualitative selection criteria on educational and professional qualifications or relevant professional experience; the art. 12 § 4 reference to Civil Code art. 1798 moved from the exceptions to the action as a separate duty of the contracting authority. The cited royal decrees on classic sectors, special sectors and defence and security are not archived and were not read.","Research package(s) of P1-074 (procurement-execution-rules-2013). Cited passages: p-0f7eb757a5509d7280571874.","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 9 December 2026 were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, subject to art. 6; art. 6 lists exclusions), and many provisions may be derogated from in the contract documents under art. 9; private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","Only where the authority imposes a subcontractor does it answer for that subcontractor's financial, economic, technical and professional capacity (art. 12 § 2, last paragraph); read but not stated as a claim.","Civil Code art. 1798 belongs to the old Civil Code provisions on works contracts; the regulatory register notes that the Law of 22 July 2026 repeals and replaces those provisions from 1 September 2027. How this reference reads after that date was not verified.","For Flie: Flie may record which subcontractor's workers are on a site; it does not decide whether a subcontractor needs consent.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e12"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 12. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-421fba92-f5ea-49ee-aa04-2da78dd91da1

- inputSha256: `a55993e35df3fd6e74c50c24578bfa11556eb258c14ad4cfe5aa71fcf03237b9`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-0f7eb757a5509d7280571874 (context), procurement-execution-rules-2013/p-49626168acd18c7d4c043347 (cited), procurement-execution-rules-2013/p-041a695ad852bd4638844e55 (context), procurement-execution-rules-2013/p-845bc1b8d414d430e5ebe823 (context), procurement-execution-rules-2013/p-4189327186275384cdffaeff (cited), procurement-execution-rules-2013/p-49911e86042b0a86f266739b (context), procurement-execution-rules-2013/p-2243daaf7e88c9c65cd0a3bc (context), procurement-execution-rules-2013/p-13520a31e0b7068cdf33235a (cited), procurement-execution-rules-2013/p-f883e0991051e43ee029f500 (cited), procurement-execution-rules-2013/p-4444dc1806b41c544e15e9f6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-421fba92-f5ea-49ee-aa04-2da78dd91da1","kind":"obligation","title":"Subcontractor data in fraud-sensitive sectors (royal decree of 14 January 2013, arts. 2, 25°, 5, 6 and 12/1): for a public contract within the decree's scope in a fraud-sensitive sector (and services performed on site under the authority's direct supervision) the contractor gives the authority, at the latest at the start of performance, the name, contact details and legal representatives of all subcontractors involved, whatever their share or position in the chain, as far as then known, and notifies without delay every change and new subcontractor throughout the contract; the decree does not apply to contracts estimated below EUR 30,000 unless the contract documents make its provisions applicable, art. 6, § 2 keeps art. 12/1 for the contract types art. 6, § 1 otherwise excludes, and the duty does not apply to contracts under the defence and security act; in other cases the authority may ask for the same data, and above the European thresholds the documents may require it in the form of the ESPD","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-49626168acd18c7d4c043347","quote":"Wanneer het een opdracht in een fraudegevoelige sector betreft maakt de opdrachtnemer, ten laatste bij de aanvang van de uitvoering van de opdracht de volgende gegevens over aan de aanbesteder: naam, contactgegevens en wettelijke vertegenwoordigers van alle onderaannemers, ongeacht hun aandeel of plaats in de keten van onderaanneming"},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-49626168acd18c7d4c043347","quote":"voor zover deze gegevens op dat moment bekend zijn. Hetzelfde geldt bij opdrachten voor diensten die ter plaatse onder rechtstreeks toezicht van de aanbesteder moeten worden uitgevoerd."},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-49626168acd18c7d4c043347","quote":"gehouden de aanbesteder onverwijld in kennis te stellen van alle wijzigingen van de in het eerste lid bedoelde gegevens, alsmede van de vereiste gegevens betreffende eventuele nieuwe onderaannemers"},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-49626168acd18c7d4c043347","quote":"In de andere gevallen dan deze bedoeld in het eerste lid, kan de aanbesteder dezelfde gegevens opvragen bij de opdrachtnemer."},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-49626168acd18c7d4c043347","quote":"kunnen de opdrachtdocumenten erin voorzien dat de in het eerste lid bedoelde gegevens worden verstrekt onder de vorm van het Uniform Europees Aanbestedingsdocument"},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"fraudegevoelige sector"},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"a) opdracht voor werken; of"},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"opdracht voor diensten in het kader van de in artikel 35/1 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers bedoelde activiteiten die onder het toepassingsgebied vallen van de hoofdelijke aansprakelijkheid voor loonschulden;"},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-49626168acd18c7d4c043347","quote":"Het eerste en vierde lid zijn niet van toepassing op de opdrachten die onder het toepassingsgebied vallen van de wet defensie en veiligheid."},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt."},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"De bepalingen die krachtens dit besluit niet verplicht toepasselijk zijn, kunnen door de opdrachtdocumenten toepasselijk worden gemaakt op een bepaalde opdracht."},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"Op de in het eerste lid bedoelde opdrachten, alsook op de in paragraaf 1, 7"},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-f883e0991051e43ee029f500","quote":"4, 12/1, 37 tot 38/6, 38/19, 62, eerste lid, 1"},{"id":"e15","sourceId":"procurement-execution-rules-2013","passageId":"p-49626168acd18c7d4c043347","quote":"<Ingevoegd bij KB 2017-06-22/01, art. 13, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e16","sourceId":"procurement-execution-rules-2013","passageId":"p-4189327186275384cdffaeff","quote":"<KB 2017-06-22/01, art. 4, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e17","sourceId":"procurement-execution-rules-2013","passageId":"p-13520a31e0b7068cdf33235a","quote":"<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>"}],"actor":{"text":"Contractors performing public contracts in a fraud-sensitive sector.","evidenceIds":["e1","e6"]},"action":{"text":"Provide subcontractor identification data at the start of performance and notify every change or new subcontractor without delay.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Applies to contracts in a fraud-sensitive sector as defined in art. 2, 25°: every works contract, and services contracts for activities under art. 35/1 of the Wage Protection Act of 12 April 1965 that fall under the joint liability for wage debts; and to on-site services under the authority's direct supervision.","evidenceIds":["e1","e2","e6","e7","e8"]},{"text":"Scope (arts. 5 and 6, as replaced by the royal decree of 22 June 2017, in force 30 June 2017 according to the consolidation note): without prejudice to art. 6, § 5, the decree, and so art. 12/1, does not apply to contracts whose estimated amount does not reach EUR 30,000; under art. 6, § 5 the contract documents may make provisions that are not mandatorily applicable apply to a given contract. Art. 6, § 2, second paragraph keeps art. 12/1 applicable to the contracts that art. 6, § 1, 1° to 8° otherwise excludes whatever their amount. How the EUR 30,000 rule combines with art. 6, § 2 for those contracts is not stated in the text read.","evidenceIds":["e10","e11","e12","e13","e14"]},{"text":"Related permissions of other actors, not exceptions to the contractor's duty: in other cases than those of the first paragraph the contracting authority may ask the contractor for the same data (third paragraph); above the European thresholds the contract documents may require the data in the form of the ESPD (fourth paragraph).","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"The duty of the first paragraph and the ESPD option of the fourth paragraph do not apply to contracts under the defence and security act.","evidenceIds":["e9"]}],"timing":[{"text":"At the latest at the start of performance; changes without delay for the whole contract.","evidenceIds":["e1","e3"]}],"limitations":["Research package(s) of P1-074 (procurement-execution-rules-2013). Cited passages: p-49626168acd18c7d4c043347, p-4189327186275384cdffaeff (art. 2, 25°, neighbouring definition outside the assigned list).","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 9 December 2026 were not verified.","Art. 2, 25° defines a contract in a fraud-sensitive sector as (a) a works contract or (b) a services contract for the activities of art. 35/1 of the Wage Protection Act under the joint liability for wage debts. Every public works contract within the decree's scope (arts. 5 and 6) is therefore covered; which service activities fall under (b) was not checked here. Art. 9 § 1, 2° lists art. 12/1 among the provisions the contract documents may not derogate from.","For Flie: Flie could export the list of subcontracting companies recorded for a site as an office aid; it must not present that list as complete or as a filing.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-10: the decree's own scope rule was missing. A condition now quotes art. 5, second paragraph (no application to contracts estimated below EUR 30,000, without prejudice to art. 6, § 5) and art. 6, §§ 2 and 5 (art. 12/1 kept for the contracts of art. 6, § 1; contract documents may make provisions applicable), and the limitation 'every public works contract is covered' is narrowed to contracts within the decree's scope. The authority's request power and the ESPD option moved from exceptions to a condition marked as permissions of other actors, and the title names the defence and security exclusion."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e15","e16","e17"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 12/1, Art. 2, Art. 5, Art. 6. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-e071eb6f-aa48-4112-bd4a-ea72324bf43f

- inputSha256: `dda69e920f65c417a1b9d9fdcf9ad34444e6d6213771592cf113d285f1df62ba`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-c0c73a3fc3b838cfec5c04fe (context), procurement-execution-rules-2013/p-2321aedffdbf42a43692c929 (cited), procurement-execution-rules-2013/p-303342de4410c2021ee7d6a8 (context), procurement-execution-rules-2013/p-bf0dde166c587516efb2c62b (context), procurement-execution-rules-2013/p-081bf695a782c16c38659bec (cited), procurement-execution-rules-2013/p-a7080302f5b36cc869bd9aa0 (context), procurement-execution-rules-2013/p-054f1f2822c6c3e3c25aaf26 (context), procurement-execution-rules-2013/p-253c21c86a32dee3d737559c (cited), procurement-execution-rules-2013/p-a67d679f6949cce4d76cffbc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e071eb6f-aa48-4112-bd4a-ea72324bf43f","kind":"prohibition","title":"Royal decree of 14 January 2013, art. 13: the contractor may not entrust all or part of the contract to a contractor, supplier or service provider in one of the cases of art. 62, first paragraph, 2° to 4°, to a contractor excluded under the recognition legislation, or (for contracts under title 2 of the Act, and under title 3 where the contracting entity is also a contracting authority) to one in a case of art. 67 of the Act unless it shows under art. 70 that it has taken sufficient measures to demonstrate its reliability, or (defence and security) to one in a case of art. 63 of that royal decree; nor let these persons take part in directing or supervising the contract; any breach can lead to an ex officio measure","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-2321aedffdbf42a43692c929","quote":"Het is de opdrachtnemer verboden het geheel of een gedeelte van de opdracht toe te vertrouwen:"},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-2321aedffdbf42a43692c929","quote":"aan een aannemer, leverancier of dienstverlener die zich in een van de gevallen bedoeld in artikel 62, eerste lid,"},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-2321aedffdbf42a43692c929","quote":"aan een aannemer die werd uit gesloten bij toepassing van de bepalingen van de wetgeving houdende regeling van de er ken ning van aannemers van werken;"},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-2321aedffdbf42a43692c929","quote":"wanneer het een opdracht betreft die onder de toepassing valt van titel 2 van de wet, aan een aan-nemer, leverancier of dienstverlener die zich in een van de gevallen bevindt bedoeld in artikel 67 van de wet"},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-2321aedffdbf42a43692c929","quote":"wanneer het een opdracht betreft die onder de toepassing valt van titel 3 van de wet, en voor zover de aanbesteder tevens een aanbestedende overheid is"},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-2321aedffdbf42a43692c929","quote":"tenzij in het geval waarbij de betreffende aannemer, leverancier of dienstverlener, overeenkomstig artikel 70 van de wet, ten aanzien van de aanbesteder aantoont toereikende maatregelen te hebben genomen om zijn betrouwbaarheid aan te tonen;"},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-2321aedffdbf42a43692c929","quote":"wanneer het een opdracht betreft die onder de toepassing valt van de wet defensie en veiligheid, aan een aannemer, leverancier of dienstverlener die zich in een van de gevallen bevindt bedoeld in van artikel 63 van het koninklijk besluit defensie en veiligheid."},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-2321aedffdbf42a43692c929","quote":"Het is de opdrachtnemer bovendien verboden deze personen te laten deelnemen aan de leiding van of aan het toezicht op het geheel of een deel van de opdracht."},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-2321aedffdbf42a43692c929","quote":"Elke inbreuk van dit verbod kan aanleiding geven tot de toepassing van een ambtshalve maatregel."},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-2321aedffdbf42a43692c929","quote":"(1)<KB 2017-06-22/01, art. 14, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-081bf695a782c16c38659bec","quote":"onder bijstandstelling wegens verkwisting;"},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-081bf695a782c16c38659bec","quote":"onbekwaamverklaring, voorlopige onderbewindstelling of onder voogdijstelling wegens zwakzinnigheid;"},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-081bf695a782c16c38659bec","quote":"in observatiestelling of internering bij toepassing van de wetgeving betreffende de bescherming van de maatschappij;"},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-2321aedffdbf42a43692c929","quote":"<KB 2017-06-22/01, art. 14, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e15","sourceId":"procurement-execution-rules-2013","passageId":"p-253c21c86a32dee3d737559c","quote":"Inwerkingtreding : 1 juli 2013"}],"actor":{"text":"The contractor of a public contract.","evidenceIds":["e1"]},"action":{"text":"The contractor may not entrust all or part of the contract to the persons listed in art. 13, and may not let those persons take part in directing or supervising all or part of the contract.","evidenceIds":["e1","e8"]},"conditions":[{"text":"The listed persons are: (1°) a contractor, supplier or service provider in one of the cases of art. 62, first paragraph, 2° to 4°; (2°) a contractor excluded under the legislation on the recognition of works contractors; (3°) for a contract under title 2 of the Act, a contractor, supplier or service provider in one of the cases of art. 67 of the Act; (4°) for a contract under title 3 of the Act, and only where the contracting entity is also a contracting authority, a contractor, supplier or service provider in one of the cases of art. 67 of the Act; (5°) for a contract under the defence and security Act, one in one of the cases of art. 63 of the royal decree on defence and security.","evidenceIds":["e2","e3","e4","e5","e7"]},{"text":"Read as art. 62 of the same decree (art. 13 names no other instrument), the cases of art. 62, first paragraph, 2° to 4° are: (2°) placed under guardianship for prodigality ('onder bijstandstelling wegens verkwisting'); (3°) declared incapable, under provisional administration or under guardianship for mental deficiency; (4°) under observation or internment under the legislation on the protection of society. Point 1° of art. 62 (the exclusion grounds) is not referred to.","evidenceIds":["e2","e11","e12","e13"]},{"text":"Points 3° and 4° refer only to the cases of art. 67 of the Act, not to the exclusion grounds of arts. 68 and 69.","evidenceIds":["e4","e5"]},{"text":"Any breach of the ban can lead to an ex officio measure.","evidenceIds":["e9"]}],"exceptions":[{"text":"Under 3° and 4°, the ban does not apply where the contractor, supplier or service provider concerned shows the contracting entity, in accordance with art. 70 of the Act, that it has taken sufficient measures to demonstrate its reliability.","evidenceIds":["e6"]}],"timing":[{"text":"Art. 13 in its current wording was set by royal decree of 22 June 2017, in force 30 June 2017.","evidenceIds":["e10"]}],"limitations":["LR5 improvement 2026-12-10: the cases of art. 62, first paragraph, 2° to 4° are now stated from art. 62 of the same decree (passage p-081bf695a782c16c38659bec).","Split from lk-d0b4781e-5650-49ee-a932-2f7a21fc76e2 (LR5 improvement 2026-12-10, review package lp-788601829000ddb756548a6a). The original record held arts. 12/2, 12/3 and 13 of the royal decree of 14 January 2013 as one bundle with different actors and consequences; it stays as history and its earlier review binds only that original. This record states art. 13 (the contractor's ban on entrusting work to excluded persons) only.","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 9 December 2026 were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, subject to art. 6; art. 6 lists exclusions), and many provisions may be derogated from in the contract documents under art. 9; private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","The ex officio measures themselves are not stated here. Art. 13, 1° refers to 'artikel 62, eerste lid, 2° tot 4°' without naming the instrument; it is read as art. 62 of the same decree. Those cases use the decree's own terms for incapacity regimes; how they map to the current Civil Code regimes of protected persons was not checked. Arts. 67 and 70 of the Public Procurement Act of 17 June 2016 are not in this bundle and were not read, so the content of the art. 67 cases and of the art. 70 measures is not stated.","For Flie: Flie does not check exclusion situations; it may show the company's own recorded subcontractor relationships per site.","Research proposition only: not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-d0b4781e-5650-49ee-a932-2f7a21fc76e2","evidenceIds":["e1","e3","e8"],"note":"Atomic successor: art. 13 only (contractor's ban on entrusting work to excluded persons)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e14","e15"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 13, Art. 62. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-5f917b49-347c-4195-aa2e-119a4caab27d

- inputSha256: `c9337a155c9f43975848a4eb9d2b361a3553809ddbc7f9d1bda8b1a76f775c30`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-a1d3aed68ceddd1511203c79 (context), procurement-execution-rules-2013/p-74cb9c0b52ca19c382f9243c (cited), procurement-execution-rules-2013/p-cde0f181825a017783f22ac3 (context), procurement-execution-rules-2013/p-054f1f2822c6c3e3c25aaf26 (context), procurement-execution-rules-2013/p-253c21c86a32dee3d737559c (cited), procurement-execution-rules-2013/p-a67d679f6949cce4d76cffbc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5f917b49-347c-4195-aa2e-119a4caab27d","kind":"deadline","title":"Royal decree of 14 January 2013, art. 147: the performance period of a public service contract is set in working days, in days, weeks or months, or from date to date; working days exclude Saturdays, Sundays, legal holidays, paid annual holidays and compensatory rest days; the provider's annual holiday closure days are not counted for periods in days, weeks or months unless the period was an award criterion; the period starts the day after conclusion of the contract or on the day of the order and includes the preparation time","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-74cb9c0b52ca19c382f9243c","quote":"De uitvoeringstermijn wordt bepaald hetzij in werkdagen hetzij in dagen, -weken of -maanden of nog van datum tot datum."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-74cb9c0b52ca19c382f9243c","quote":"Wanneer de uitvoeringstermijn in werkdagen is gesteld, worden als zodanig niet beschouwd :"},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-74cb9c0b52ca19c382f9243c","quote":"de zaterdagen, zondagen en wettelijke feestdagen;"},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-74cb9c0b52ca19c382f9243c","quote":"de betaalde jaarlijkse vakantiedagen en de inhaalrustdagen bepaald in een koninklijk besluit of in een bij koninklijk besluit algemeen bindend verklaarde collectieve arbeidsovereenkomst."},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-74cb9c0b52ca19c382f9243c","quote":"worden de sluitingsdagen voor de jaarlijkse vakanties in de onderneming van de dienstverlener niet meegeteld, tenzij de uitvoeringstermijn een gunningscriterium van de opdracht vormde."},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-74cb9c0b52ca19c382f9243c","quote":"De uitvoeringstermijn vangt aan, al naargelang, ofwel op de dag volgend op de datum waarop de opdracht is gesloten, ofwel op de dag van de bestelling."},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-74cb9c0b52ca19c382f9243c","quote":"De uitvoeringstermijn omvat de tijd die nodig is voor de voorbereiding van de diensten, inzonderheid de eventuele voorafgaande technische keuringen."},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-253c21c86a32dee3d737559c","quote":"Inwerkingtreding : 1 juli 2013"}],"actor":{"text":"Contracting authority and service provider of a public service contract, for the period within which the services must be performed (art. 147 names no actor).","evidenceIds":["e1","e6"]},"action":{"text":"The performance period is set in working days, in days, weeks or months, or from date to date; it starts on the day after the date on which the contract was concluded or on the day of the order, and includes the time needed to prepare the services, in particular any prior technical inspections.","evidenceIds":["e1","e6","e7"]},"conditions":[{"text":"Where the period is set in working days, Saturdays, Sundays and legal holidays, and the paid annual holidays and compensatory rest days set by a royal decree or a collective labour agreement made generally binding by royal decree, are not counted.","evidenceIds":["e2","e3","e4"]},{"text":"Where the period is set in days, weeks or months, the closure days for annual holidays in the service provider's company are not counted.","evidenceIds":["e5"]}],"exceptions":[{"text":"The provider's closure days for annual holidays are counted (not excluded) where the performance period was an award criterion of the contract.","evidenceIds":["e5"]}],"timing":[{"text":"The period starts, as the case may be, on the day after the date on which the contract was concluded or on the day of the order.","evidenceIds":["e6"]}],"limitations":["Split from lk-b4870594-e5e6-476e-b892-fe0fb33dcbb2 (LR5 improvement 2026-12-10, review package lp-59b7da228bc8b7e661e15e58). The original record held arts. 147, 151, 153, 154, 155, 157 and 158 of the royal decree of 14 January 2013 as one bundle; it stays as history and its earlier review binds only that original. This record states art. 147 only (the computation and start of the performance period)..","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 10 December 2026 were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, subject to art. 6; art. 6 lists exclusions), and many provisions may be derogated from in the contract documents under art. 9; private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","For Flie: for maintenance or service contracts with a public client, Flie's holiday calendar and approved work orders could support an office view; Flie does not decide acceptance, delay fines, change orders or ex officio measures.","Research proposition only: not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b4870594-e5e6-476e-b892-fe0fb33dcbb2","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"],"note":"Atomic successor: art. 147 only (the computation and start of the performance period)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-07-01","evidenceIds":["e8"],"note":"Start date that Justel shows for the text itself; it shows no later amendment for the quoted parts of Art. 147."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-02ede33f-ccb9-4c86-b1f0-e6ffc5486cd5

- inputSha256: `63cdc3501a3caca9f06dc532e7c67df9a616a8e6ff62bc55e8d1d08b86c3adbe`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-c4d1b28b2b7abce02ecdf3bc (context), procurement-execution-rules-2013/p-25bb6a3e15f27d3a6791055e (cited), procurement-execution-rules-2013/p-6b2495e4770a37a2bfa81cbd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-02ede33f-ccb9-4c86-b1f0-e6ffc5486cd5","kind":"deadline","title":"Royal decree of 14 January 2013, art. 151: a change order in a public service contract is given in writing, an oral order counts as written if the service provider reports it to the leading official within forty-eight hours by registered or equivalent dated electronic sending and the authority does not refute it within three working days of receipt; a price change is proposed by the provider by registered or equivalent dated electronic sending within thirty days of the valid change orders; the provider continues the services without interruption","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-25bb6a3e15f27d3a6791055e","quote":"Elk bevel tot wijziging van de opdracht wordt schriftelijk gegeven."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-25bb6a3e15f27d3a6791055e","quote":"het mondeling bevel waarvan de dienstverlener binnen de achtenveertig uur bij"},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-25bb6a3e15f27d3a6791055e","quote":"niet is weerlegd binnen de drie werkdagen vanaf de ontvangst van bedoelde brief"},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-25bb6a3e15f27d3a6791055e","quote":"aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt"},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-25bb6a3e15f27d3a6791055e","quote":"wordt ingediend binnen een termijn van dertig dagen vanaf de datum waarop de wijzigingsbevelen geldig zijn gegeven."},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-25bb6a3e15f27d3a6791055e","quote":"De dienstverlener is verplicht om de diensten zonder onderbreking voort te zetten"},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-25bb6a3e15f27d3a6791055e","quote":"ofwel de verlenging van de uitvoeringstermijn op grond van de verhoging van het bedrag van de opdracht"},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-25bb6a3e15f27d3a6791055e","quote":"ofwel de uitsluiting van iedere verlenging van de termijn."},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-25bb6a3e15f27d3a6791055e","quote":"heeft de dienstverlener recht op een forfaitaire vergoeding van tien percent van deze vermindering, ongeacht het uiteindelijke bedrag van de opdracht."},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-25bb6a3e15f27d3a6791055e","quote":"Bij vaste of minimale te verlenen diensten en wanneer de wijzigingen die worden bevolen door de"},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-25bb6a3e15f27d3a6791055e","quote":"(1)<KB 2014-02-07/10, art. 81, 002; Inwerkingtreding : 03-03-2014>"},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-25bb6a3e15f27d3a6791055e","quote":"<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>"}],"actor":{"text":"Contracting authority (gives change orders) and service provider (reports oral orders, proposes price changes and continues the services) of a public service contract.","evidenceIds":["e1","e2","e5","e6"]},"action":{"text":"Each change order is given in writing; the service provider proposes any change of the contract price, by registered sending or by electronic sending that equally guarantees the exact date, within thirty days from the date on which the change orders were validly given; the provider must continue the services without interruption despite disputes about new prices.","evidenceIds":["e1","e4","e5","e6"]},"conditions":[{"text":"An oral order is treated as a written one only if the service provider reported it to the leading official within forty-eight hours by registered sending or by electronic sending that equally guarantees the exact date, and the contracting authority did not refute it within three working days from receipt of that letter.","evidenceIds":["e2","e3","e4"]},{"text":"The flat compensation of ten percent of the reduction applies only to fixed or minimum services, where the ordered changes lead to one or more settlements that together reduce the fixed or minimum quantities.","evidenceIds":["e9","e10"]}],"timing":[{"text":"Forty-eight hours for the provider's report of an oral order; three working days for the authority's refutation; thirty days for the price proposal.","evidenceIds":["e2","e3","e5"]},{"text":"The ten-percent flat compensation (art. 151 § 5) was inserted by royal decree of 7 February 2014, in force 3 March 2014.","evidenceIds":["e11"]},{"text":"The written order, settlement or rider states either an extension of the performance period based on the higher contract amount and the nature of the changes and additional services, or the exclusion of any extension.","evidenceIds":["e7","e8"]}],"quantities":[{"text":"Flat compensation of ten percent of the reduction of the fixed or minimum quantities, whatever the final contract amount.","evidenceIds":["e9"]}],"limitations":["Split from lk-b4870594-e5e6-476e-b892-fe0fb33dcbb2 (LR5 improvement 2026-12-10, review package lp-59b7da228bc8b7e661e15e58). The original record held arts. 147, 151, 153, 154, 155, 157 and 158 of the royal decree of 14 January 2013 as one bundle; it stays as history and its earlier review binds only that original. This record states art. 151 only (change orders and price proposals)..","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 10 December 2026 were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, subject to art. 6; art. 6 lists exclusions), and many provisions may be derogated from in the contract documents under art. 9; private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","For Flie: for maintenance or service contracts with a public client, Flie's holiday calendar and approved work orders could support an office view; Flie does not decide acceptance, delay fines, change orders or ex officio measures.","Research proposition only: not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b4870594-e5e6-476e-b892-fe0fb33dcbb2","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"],"note":"Atomic successor: art. 151 only (change orders and price proposals)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e12"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 151. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-65cd6283-555b-46cd-b677-de17c898981d

- inputSha256: `911f262eb1ab6afb8fbc3715c3126d21216e982718efae6417fd5da92559d197`
- dependencyDigests: `{"lk-12c96671-48db-48f3-9dea-2a9b8a22c657": "5d0b1e48a3b6aed53a982925e61db733ec739d89cc31452e7c2a7415044dda06", "lk-daf62e77-e8ca-40f6-b2dc-aba694ace59f": "1f3eb3b4e722365e2cf62af7b9de3c2f187c59d07386963c5890b20be402bb32"}`
- passages: procurement-execution-rules-2013/p-6b2495e4770a37a2bfa81cbd (context), procurement-execution-rules-2013/p-71a4e78024c2ddb7e704d21d (cited), procurement-execution-rules-2013/p-c42aceffc9c7a63c965f8722 (context), procurement-execution-rules-2013/p-b7728f4caaf9233b74c91698 (cited), procurement-execution-rules-2013/p-2f8a6662101a1606299bc905 (context), procurement-execution-rules-2013/p-e1d37975438d494a64903b0d (context), procurement-execution-rules-2013/p-dc37f398313443a9e9d179f2 (cited), procurement-execution-rules-2013/p-5344b71735999c5cb7bc0646 (context), procurement-execution-rules-2013/p-2ac228f5e0746d564f9bc57d (context), procurement-execution-rules-2013/p-5de9f996cbb94918fbf3c5b1 (cited), procurement-execution-rules-2013/p-250313752ad50898308f827e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-65cd6283-555b-46cd-b677-de17c898981d","kind":"obligation","title":"Royal decree of 14 January 2013, arts. 153 and 155: in a public service contract the provider must redo services that do not meet the contract or were not performed according to the rules of the art, failing which the contracting authority may take an ex officio measure at the provider's cost and risk (own management or a contract for account); the extra costs are charged only on the services the defaulting provider had to perform that were actually ordered from the new provider or performed in-house, delay fines keep running, and the defaulting provider also bears the cost of placing the contract for account (one percent of the original contract sum, at most EUR 15,000)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-71a4e78024c2ddb7e704d21d","quote":"De diensten die niet beantwoorden aan de bepalingen en de voorwaarden van de opdracht of niet werden verleend overeenkomstig de regels van de kunst, dienen door de dienstverlener te worden herbegonnen."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-71a4e78024c2ddb7e704d21d","quote":"Zo niet geschiedt dit door het nemen van een ambtshalve maatregel door de [1 aanbesteder]1 op kosten en risico's van de dienstverlener, via een van de middelen van optreden vermeld in artikel 155."},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-71a4e78024c2ddb7e704d21d","quote":"De dienstverlener stelt zich bovendien bloot aan boetes en straffen wegens niet-naleving van de bepalingen en voorwaarden van de opdracht."},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-b7728f4caaf9233b74c91698","quote":"Wanneer wordt overgegaan tot ambtshalve maatregelen in de vorm van uitvoering in eigen beheer of van opdracht voor rekening"},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-b7728f4caaf9233b74c91698","quote":"worden de extra kosten uitsluitend berekend op de diensten die de in gebreke gebleven dienstverlener gehouden was uit te voeren en die werkelijk werden besteld bij de nieuwe dienstverlener of uitgevoerd in eigen beheer."},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-b7728f4caaf9233b74c91698","quote":"De boetes wegens laattijdige uitvoering blijven lopen ten laste van de in gebreke gestelde dienstverlener tot de werkelijke datum van uitvoering van de diensten"},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-b7728f4caaf9233b74c91698","quote":"De in gebreke gestelde dienstverlener draagt eveneens de kosten voor het plaatsen van de opdracht voor rekening."},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-b7728f4caaf9233b74c91698","quote":"percent van de oorspronkelijke aannemingssom van deze opdracht bepaald, met een maximum van vijftien duizend euro."},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-b7728f4caaf9233b74c91698","quote":"Er wordt evenwel geen rekening gehouden met de"},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-b7728f4caaf9233b74c91698","quote":"noch met de kortingen wegens minderwaarde bedoeld in artikel 71 van dit besluit, die de prijzen van de in gebreke gebleven dienstverlener of van de nieuwe dienstverlener hadden kunnen wijzigen."},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-b7728f4caaf9233b74c91698","quote":"De prijzen die voor de berekening van de extra kosten in aanmerking komen, worden desgevallend verhoogd met de belasting over de toegevoegde waarde."},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-dc37f398313443a9e9d179f2","quote":"worden in een proces-verbaal vastgesteld, waarvan onmiddellijk een afschrift aan de opdrachtnemer wordt verzonden bij aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt."},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-dc37f398313443a9e9d179f2","quote":"Dit verweer moet hij verzenden binnen de vijftien dagen volgend op de datum van verzending van het proces-verbaal. Zijn stil zwijgen na die termijn geldt als een erkenning van de vastgestelde feiten."},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-dc37f398313443a9e9d179f2","quote":"De ingekorte termijn mag evenwel niet korter zijn dan vijf werkdagen indien het een zwaarwichtige tekortkoming op het vlak van de uitbetaling van het loon betreft, en twee werkdagen"},{"id":"e15","sourceId":"procurement-execution-rules-2013","passageId":"p-5de9f996cbb94918fbf3c5b1","quote":"inactief is gebleven of middelen heeft aangevoerd die door de"},{"id":"e16","sourceId":"procurement-execution-rules-2013","passageId":"p-5de9f996cbb94918fbf3c5b1","quote":"wanneer de opdrachtnemer op voorhand expliciet de vastgestelde tekortkomingen heeft toegegeven."},{"id":"e17","sourceId":"procurement-execution-rules-2013","passageId":"p-5de9f996cbb94918fbf3c5b1","quote":"aan de in gebreke gebleven opdrachtnemer bekendgemaakt."},{"id":"e18","sourceId":"procurement-execution-rules-2013","passageId":"p-71a4e78024c2ddb7e704d21d","quote":"<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e19","sourceId":"procurement-execution-rules-2013","passageId":"p-b7728f4caaf9233b74c91698","quote":"<KB 2017-06-22/01, art. 47, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e20","sourceId":"procurement-execution-rules-2013","passageId":"p-dc37f398313443a9e9d179f2","quote":"<KB 2017-06-22/01, art. 23, 004; Inwerkingtreding : 30-06-2017>"}],"actor":{"text":"Service provider (redoes the services; bears the extra costs of the ex officio measure) and contracting authority (takes the ex officio measure) of a public service contract.","evidenceIds":["e1","e2","e4"]},"action":{"text":"The service provider redoes services that do not meet the provisions and conditions of the contract or were not performed according to the rules of the art; if it does not, the contracting authority takes an ex officio measure at the provider's cost and risk by one of the means of art. 155, and the provider is also liable to fines and penalties for not complying with the contract.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"The extra costs of an ex officio measure in the form of own management or a contract for account are charged only on the services the defaulting provider had to perform and that were actually ordered from the new provider or performed in own management.","evidenceIds":["e4","e5"]},{"text":"Procedure before an ex officio measure (general rules of arts. 44 § 2 and 47, which apply to the measure referred to in art. 153): the shortcomings are recorded in a proces-verbaal, a copy of which is sent at once to the provider by registered sending or equivalent dated electronic sending; the provider must redo without delay and may submit its defence within fifteen days of the date the proces-verbaal was sent, and silence after that period counts as an admission of the recorded facts; the period is shortened to one set by the contracting authority (at least five working days for a serious failure to pay workers' wages, at least two working days for employing illegally staying third-country nationals) in the cases art. 44 § 2 names.","evidenceIds":["e12","e13","e14"]},{"text":"The contracting authority may take the ex officio measures only after that defence period has expired and the provider stayed inactive or put forward means the authority judges unjustified; it need not wait for the period to expire where the provider has explicitly admitted the recorded shortcomings in advance. The decision to take the chosen measure is notified to the defaulting provider by registered sending or equivalent dated electronic sending, and from that notification the provider may no longer intervene in the part of the contract subject to the measure (art. 47 §§ 1 and 3).","evidenceIds":["e15","e16","e17"]},{"text":"In computing the extra costs, the price revisions of art. 38/7 § 2 and the reductions for lesser value of art. 71 are disregarded, and the prices used are increased by value added tax where applicable.","evidenceIds":["e9","e10","e11"]}],"timing":[{"text":"Delay fines remain chargeable to the defaulting provider until the actual date of performance of the services and, for a contract for account, at the latest until the end of the period for ex officio performance.","evidenceIds":["e6"]}],"quantities":[{"text":"Cost of placing the contract for account, borne by the defaulting provider: one percent of the original contract sum of that contract, at most EUR 15,000, whatever award procedure was used.","evidenceIds":["e7","e8"]}],"limitations":["Split from lk-b4870594-e5e6-476e-b892-fe0fb33dcbb2 (LR5 improvement 2026-12-10, review package lp-59b7da228bc8b7e661e15e58). The original record held arts. 147, 151, 153, 154, 155, 157 and 158 of the royal decree of 14 January 2013 as one bundle; it stays as history and its earlier review binds only that original. This record states arts. 153 and 155 (redoing services and the ex officio measures it leads to; art. 153 refers to the means of art. 155)..","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 10 December 2026 were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, subject to art. 6; art. 6 lists exclusions), and many provisions may be derogated from in the contract documents under art. 9; private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","For Flie: for maintenance or service contracts with a public client, Flie's holiday calendar and approved work orders could support an office view; Flie does not decide acceptance, delay fines, change orders or ex officio measures.","Research proposition only: not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions.","LR5 improvement 2026-12-10: reviewers (final reviews run-lr5-opus-b18d-a and -b) found the procedure before an ex officio measure and the bases of the extra-cost computation missing. Added from arts. 44 § 2, 47 §§ 1 and 3 and 155 § 1 (conditions 2 to 4). Art. 155 § 2 (services performed for account are inspected and accepted under the rules of the original contract; the defaulting provider is told where and when the tests take place and may attend or be represented unless the new provider objects, in which case it may demand the result) is read but not stated as a claim. Art. 47 § 2 lists three measures (unilateral termination with forfeiture of the bond, own management, contract for account); art. 153 refers only to the means of art. 155, so termination is not claimed here. Art. 47 § 4 (the defaulting provider bears the extra price of the own-management or for-account performance; a lower price benefits the authority) is not stated. The full procedure and measures are also stated in lk-bb6f566c-0992-4b97-9f09-6ac11cac0d32 and lk-12c96671-48db-48f3-9dea-2a9b8a22c657 (the art. 47 successor of the split record lk-ee5d5b6f-6db0-47e8-abd2-55c61c02d4cb).","LR5 improvement 2026-12-11 (package lp-f2e7c1a808facfc72a21b190, reviews run-lr5-opus-n74-a and -b): lk-bb6f566c-0992-4b97-9f09-6ac11cac0d32 has been split; its art. 44 successor lk-daf62e77-e8ca-40f6-b2dc-aba694ace59f states the art. 44 § 2 proces-verbaal, immediate sending of a copy, fifteen-day defence period, silence as acknowledgement and the shortened periods, so the DEPENDS_ON edge now points to it. The reference to lk-bb6f566c in the previous line is historical. Claims unchanged.","LR5 improvement 2026-12-16 (run-lr5-opus-w10-rt-imp): the DEPENDS_ON target lk-ee5d5b6f-6db0-47e8-abd2-55c61c02d4cb was split; the dependency now points at the art. 47 successor lk-12c96671-48db-48f3-9dea-2a9b8a22c657. Graph retarget only; no claim changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b4870594-e5e6-476e-b892-fe0fb33dcbb2","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"],"note":"Atomic successor: arts. 153 and 155 (redoing services and the ex officio measures it leads to; art. 153 refers to the means of art. 155)."},{"type":"DEPENDS_ON","target":"lk-daf62e77-e8ca-40f6-b2dc-aba694ace59f","evidenceIds":["e12","e13","e14"],"note":"Art. 44 § 2 proces-verbaal and fifteen-day defence period, stated in that record (the art. 44 successor of the split record lk-bb6f566c-0992-4b97-9f09-6ac11cac0d32), precede an ex officio measure."},{"type":"DEPENDS_ON","target":"lk-12c96671-48db-48f3-9dea-2a9b8a22c657","evidenceIds":["e15","e16","e17"],"note":"Art. 47 conditions and notification of ex officio measures, stated in that record (the art. 47 successor of the split record lk-ee5d5b6f-6db0-47e8-abd2-55c61c02d4cb)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e18","e19","e20"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 153, Art. 155, Art. 44, Art. 47. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-28388bba-2953-4dc7-b656-8c16251850da

- inputSha256: `775ac72be7a7a28d49a0bbb739b3ccac3369b1df5453b863142c959a4dc63a79`
- dependencyDigests: `{"lk-6218cd8e-aed6-48ef-94db-2efd92a59b11": "abad765a2d5c34877ee67585c62de4a85b711d13513931710a2ed93572c4e828"}`
- passages: procurement-execution-rules-2013/p-71a4e78024c2ddb7e704d21d (context), procurement-execution-rules-2013/p-c42aceffc9c7a63c965f8722 (cited), procurement-execution-rules-2013/p-b7728f4caaf9233b74c91698 (context), procurement-execution-rules-2013/p-79ed2856a266ed4661965719 (context), procurement-execution-rules-2013/p-2ac228f5e0746d564f9bc57d (cited), procurement-execution-rules-2013/p-5de9f996cbb94918fbf3c5b1 (context), procurement-execution-rules-2013/p-5b0d549d9254dd0a6e03fb17 (context), procurement-execution-rules-2013/p-74f4dacf3cbe99cea51b5afe (cited), procurement-execution-rules-2013/p-2c637bd9a99e2b743ead9cc5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-28388bba-2953-4dc7-b656-8c16251850da","kind":"financial","title":"Royal decree of 14 January 2013, art. 154: delay fines in a public service contract are 0.1 percent per day of delay of the value of the late services, capped at 7.5 percent, and the contract documents may raise the percentage to at most ten percent where the performance period is an award criterion; fines whose total stays under EUR 75 per contract are not charged; separate parts or phases count as separate contracts","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-c42aceffc9c7a63c965f8722","quote":"De boetes wegens laattijdige uitvoering worden berekend naar rato van 0,1 percent per dag vertraging, met een maximum van zevenenhalve percent, van de waarde van alle of van een deel van de diensten waarvan de uitvoering met dezelfde vertraging gebeurde."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-c42aceffc9c7a63c965f8722","quote":"Wanneer de uitvoeringstermijn een gunningscriterium van de opdracht vormt, bepalen de opdrachtdocumenten de berekeningswijze van de vertragingsboetes voor de diensten die met dezelfde vertraging gebeurd zijn."},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-c42aceffc9c7a63c965f8722","quote":"De opdrachtdocumenten kunnen in dat geval het bovengenoemde percentage verhogen tot maximum tien procent."},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-c42aceffc9c7a63c965f8722","quote":"Is de berekeningswijze niet vermeld in de opdrachtdocumenten, dan is die van het eerste lid van toepassing."},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-c42aceffc9c7a63c965f8722","quote":"De waarde van de diensten wordt berekend op grond van het oorspronkelijke opdrachtbedrag, rekening houdend met de aangebrachte wijzigingen maar niet met de"},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-c42aceffc9c7a63c965f8722","quote":"Worden niet aangerekend de boetes wegens laattijdige uitvoering waarvan het totaal bedrag geen vijfenzeventig euro per opdracht bereikt."},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-c42aceffc9c7a63c965f8722","quote":"wordt voor de toepassing van de boetes elk van de onderdelen met een afzonderlijke opdracht gelijkgesteld."},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-c42aceffc9c7a63c965f8722","quote":"moeten deze termijnen als loutere vooruitzichten worden beschouwd voor de uitvoering van de opdracht en wordt, voor de toepassing van de boetes alleen de eindtermijn in aanmerking genomen."},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-c42aceffc9c7a63c965f8722","quote":"Indien de opdrachtdocumenten daarentegen vermelden dat de gedeeltelijke uitvoeringstermijnen dwingend zijn, dan wordt het niet in acht nemen ervan bestraft door speciale in de opdrachtdocumenten daartoe voorziene boetes of, indien geen dergelijke bepaling voorkomt, door boetes die overeenkomstig de bepaling in het eerste lid berekend worden."},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-2ac228f5e0746d564f9bc57d","quote":"De belasting over de toegevoegde waarde wordt niet in aanmerking genomen in de berekeningsbasis van de in artikel 45 bedoelde bijzondere of algemene straf, en evenmin in de berekeningsbasis van de in artikel 46 bedoelde vertragingsboetes."},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-74f4dacf3cbe99cea51b5afe","quote":"De opdrachtnemer verkrijgt de teruggave van opgelegde vertragingsboetes :"},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-74f4dacf3cbe99cea51b5afe","quote":"geheel of gedeeltelijk wanneer hij bewijst dat de vertraging geheel of gedeeltelijk te wijten is, hetzij aan de"},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-74f4dacf3cbe99cea51b5afe","quote":"gedeeltelijk, wanneer er een wanverhouding is tussen de boetes en het geringe belang van de te laat uitgevoerde prestaties."},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-74f4dacf3cbe99cea51b5afe","quote":"Deze wanverhouding wordt geacht te bestaan wanneer de waarde van de niet-uitgevoerde prestaties geen vijf percent bereikt van het totaal bedrag van de opdracht"},{"id":"e15","sourceId":"procurement-execution-rules-2013","passageId":"p-74f4dacf3cbe99cea51b5afe","quote":"evenwel normaal kunnen worden gebruikt en de opdrachtnemer alles in het werk heeft gesteld om de laattijdige prestaties binnen de kortste tijd te be"},{"id":"e16","sourceId":"procurement-execution-rules-2013","passageId":"p-74f4dacf3cbe99cea51b5afe","quote":"Op straffe van verval wordt elke aanvraag tot teruggave van boetes schriftelijk ingediend, uiterlijk negentig dagen te rekenen vanaf"},{"id":"e17","sourceId":"procurement-execution-rules-2013","passageId":"p-74f4dacf3cbe99cea51b5afe","quote":"de betaling van de factuur waarop de boetes werden ingehouden wat de opdrachten voor leveringen en voor diensten betreft."},{"id":"e18","sourceId":"procurement-execution-rules-2013","passageId":"p-c42aceffc9c7a63c965f8722","quote":"<KB 2017-06-22/01, art. 46, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e19","sourceId":"procurement-execution-rules-2013","passageId":"p-2ac228f5e0746d564f9bc57d","quote":"<Ingevoegd bij KB 2017-06-22/01, art. 24, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e20","sourceId":"procurement-execution-rules-2013","passageId":"p-74f4dacf3cbe99cea51b5afe","quote":"<KB 2017-06-22/01, art. 28, 004; Inwerkingtreding : 30-06-2017>"}],"actor":{"text":"Contracting authority of a public service contract, which charges fines to a service provider whose services are performed late.","evidenceIds":["e1"]},"action":{"text":"Charges fines for late performance at 0.1 percent per day of delay, up to seven and a half percent, of the value of all or part of the services performed with the same delay; the contract documents state the basis of calculation where applicable.","evidenceIds":["e1"]},"conditions":[{"text":"Where the performance period is an award criterion, the contract documents set the method of calculation of the fines for the services performed with the same delay and may raise the percentage to at most ten percent, in proportion to the relative importance of that criterion; if the contract documents do not state the method, the first paragraph applies.","evidenceIds":["e2","e3","e4"]}],"exceptions":[{"text":"Fines for late performance whose total amount does not reach EUR 75 per contract are not charged.","evidenceIds":["e6"]},{"text":"Where the contract consists of parts or phases, each with its own period and amount, each part is treated as a separate contract for the fines; where the documents give partial periods without making them binding, only the final period counts for the fines.","evidenceIds":["e7","e8"]},{"text":"Where the contract documents state that partial performance periods are binding, missing them is penalised by the special fines the contract documents provide for that purpose or, if there is no such provision, by fines calculated under the first paragraph of art. 154.","evidenceIds":["e9"]},{"text":"Refund of imposed delay fines (art. 50): the provider obtains a refund in whole or in part when it proves that the delay is wholly or partly due to the contracting authority or to the circumstances of art. 38/9 § 1 that arose before the contractual periods expired; and in part when the fines are out of proportion to the minor importance of the late services, which is deemed to be so where the value of the services not performed is below five percent of the total contract amount, provided the services performed can normally be used and the provider did everything to finish the late services as quickly as possible. A request for a refund must be made in writing, on pain of forfeiture, at the latest ninety days after payment of the invoice on which the fines were withheld (for service contracts).","evidenceIds":["e11","e12","e13","e14","e15","e16","e17"]}],"timing":[{"text":"Fines run per day of delay.","evidenceIds":["e1"]}],"quantities":[{"text":"0.1 percent per day of delay, capped at 7.5 percent of the value of the late services; the contract documents may raise the percentage to at most ten percent where the performance period is an award criterion; no fines are charged where their total stays below EUR 75 per contract.","evidenceIds":["e1","e3","e6"]},{"text":"The value of the services is calculated on the original contract amount, taking account of the changes made but not of the price revisions referred to in art. 38/7 § 2, and of the reductions for lesser value under art. 71.","evidenceIds":["e5"]},{"text":"Value added tax is not taken into account in the calculation base of the delay fines referred to in art. 46 of the decree (art. 46/1, inserted by royal decree of 22 June 2017, in force 30 June 2017).","evidenceIds":["e10"]}],"limitations":["Split from lk-b4870594-e5e6-476e-b892-fe0fb33dcbb2 (LR5 improvement 2026-12-10, review package lp-59b7da228bc8b7e661e15e58). The original record held arts. 147, 151, 153, 154, 155, 157 and 158 of the royal decree of 14 January 2013 as one bundle; it stays as history and its earlier review binds only that original. This record states art. 154 only (delay fines)..","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 10 December 2026 were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, subject to art. 6; art. 6 lists exclusions), and many provisions may be derogated from in the contract documents under art. 9; private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","For Flie: for maintenance or service contracts with a public client, Flie's holiday calendar and approved work orders could support an office view; Flie does not decide acceptance, delay fines, change orders or ex officio measures.","Research proposition only: not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions.","LR5 improvement 2026-12-10: reviewers (final reviews run-lr5-opus-b18d-a and -b) found the VAT exclusion, the art. 50 refund and the binding-partial-periods rule missing. Added from art. 46/1, art. 50 §§ 1 and 3, 2° and art. 154 sixth paragraph (quantity 3, exceptions 3 and 4). Art. 46/1 refers to the delay fines of art. 46; art. 154 sets the rate and base of the delay fines for service contracts and does not itself repeat the VAT exclusion, so its application to art. 154 fines is read from the common provisions and is not stated by art. 154. Art. 50 § 1, 1° adds statutory interest on refunded fines at the rate of art. 69 and § 2 applies the submission conditions of art. 38/15; neither is stated as a claim. Art. 46 (delay fines are due by the mere expiry of the period, without notice of default) is not stated here. The refund rules are also stated in lk-6218cd8e-aed6-48ef-94db-2efd92a59b11 (the art. 50 successor of the split record lk-ee5d5b6f-6db0-47e8-abd2-55c61c02d4cb).","LR5 improvement 2026-12-16 (run-lr5-opus-w10-rt-imp): the DEPENDS_ON target lk-ee5d5b6f-6db0-47e8-abd2-55c61c02d4cb was split; the dependency now points at the art. 50 successor lk-6218cd8e-aed6-48ef-94db-2efd92a59b11. Graph retarget only; no claim changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b4870594-e5e6-476e-b892-fe0fb33dcbb2","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"],"note":"Atomic successor: art. 154 only (delay fines)."},{"type":"DEPENDS_ON","target":"lk-6218cd8e-aed6-48ef-94db-2efd92a59b11","evidenceIds":["e11","e12","e13","e16"],"note":"Art. 50 refund of delay fines is stated in that record (the art. 50 successor of the split record lk-ee5d5b6f-6db0-47e8-abd2-55c61c02d4cb)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e18","e19","e20"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 154, Art. 46/1, Art. 50. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd

- inputSha256: `fba141dee7d836f34b7eb49dccea35709e162af3ebbfccf345306cec5ba30f32`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-2f8a6662101a1606299bc905 (context), procurement-execution-rules-2013/p-da70ac94711832271e868e02 (cited), procurement-execution-rules-2013/p-c26f44fcd0365f84ef34456b (cited), procurement-execution-rules-2013/p-331119b4c763d37c1ad1606e (context), procurement-execution-rules-2013/p-c47c54acaac189ebdb465ee6 (context), procurement-execution-rules-2013/p-15d3b25029a75c6db3342d78 (cited), procurement-execution-rules-2013/p-b6d2ee892029821a5abe586c (context), procurement-execution-rules-2013/p-a4478b77541cf4ed08354d09 (context), procurement-execution-rules-2013/p-9ca93f640e61b6bc56d8c66e (cited), procurement-execution-rules-2013/p-9e69923ad6181b2140023f09 (context), procurement-execution-rules-2013/p-054f1f2822c6c3e3c25aaf26 (context), procurement-execution-rules-2013/p-253c21c86a32dee3d737559c (cited), procurement-execution-rules-2013/p-a67d679f6949cce4d76cffbc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd","kind":"obligation","title":"Royal decree of 14 January 2013, arts. 157 and 158 (read with art. 33): the acceptance of a public service contract referred to in art. 156 is final unless the contract documents provide otherwise; where a performance bond was set, unless the contract documents provide otherwise it is released in one go after acceptance of all the services, ex officio, and the contracting authority grants release within fifteen days of the acceptance, failing which the service provider is entitled to interest or to the costs of maintaining the guarantee","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-da70ac94711832271e868e02","quote":"Behoudens andersluidende bepaling in de opdrachtdocumenten is de in artikel 156 bedoelde oplevering definitief."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-c26f44fcd0365f84ef34456b","quote":"Behoudens andersluidende bepaling in de opdrachtdocumenten kan de borgtocht ineens na de oplevering van de gezamenlijke diensten worden vrijgegeven."},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-da70ac94711832271e868e02","quote":"(1)<KB 2014-05-22/03, art. 19, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>"},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-15d3b25029a75c6db3342d78","quote":"wordt de borgtocht voor de helft of volledig vrijgegeven overeenkomstig de artikelen 93, 133, 144 en 158, zelfs indien de opdrachtnemer geen verzoek in die zin heeft ingediend."},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-15d3b25029a75c6db3342d78","quote":"In de mate dat de borgtocht kan worden vrijgegeven, verleent de [1 aanbesteder]1, [2 binnen vijftien dagen na de voorlopige en/of definitieve oplevering]2, handlichting aan de Deposito- en Consignatiekas"},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-15d3b25029a75c6db3342d78","quote":"Na deze termijn heeft de opdrachtnemer recht op de betaling :"},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-15d3b25029a75c6db3342d78","quote":"hetzij van de gemaakte kosten voor het behoud van de borgstelling, in geval van collectieve borgstelling of van een waarborg toegestaan door een kredietinstelling of een verzekeringsonderneming."},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-15d3b25029a75c6db3342d78","quote":"(2)<KB 2023-09-04/06, art. 2, 006; Inwerkingtreding : 01-11-2023>"},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-9ca93f640e61b6bc56d8c66e","quote":"De aanbesteder mag geen borgtocht eisen voor overheidsopdrachten en raamovereenkomsten waarvan het gunningsbedrag lager is dan 50.000 euro."},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-9ca93f640e61b6bc56d8c66e","quote":"De artikelen 26 tot 33 zijn slechts van toepassing voor zover krachtens dit artikel een borgtocht wordt gesteld."},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-15d3b25029a75c6db3342d78","quote":"<KB 2023-09-04/06, art. 2, 006; Inwerkingtreding : 01-11-2023>"},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-9ca93f640e61b6bc56d8c66e","quote":"<KB 2023-09-04/06, art. 1, 006; Inwerkingtreding : 01-11-2023>"},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-da70ac94711832271e868e02","quote":"<KB 2014-05-22/03, art. 19, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>"},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-253c21c86a32dee3d737559c","quote":"Inwerkingtreding : 1 juli 2013"}],"actor":{"text":"Contracting authority of a public service contract: art. 157 refers to the acceptance of art. 156; art. 158 names no actor, but art. 33 (wording in force from 1 November 2023) makes the contracting authority release the bond and grant release (handlichting) to the depositary. The service provider is the beneficiary.","evidenceIds":["e1","e2","e4","e5"]},"action":{"text":"Unless the contract documents provide otherwise, the acceptance referred to in art. 156 is final. Unless the contract documents provide otherwise, the performance bond is released in one go (not in halves) after the acceptance of all the services (art. 158). Under art. 33, once the contracting authority accepts the acceptance, the bond is released in accordance with art. 158 even if the service provider made no request, and, to the extent the bond can be released, the authority grants release to the Deposit and Consignment Office, the public institution with a similar function, the credit institution or the insurance company, as the case may be, within fifteen days after the acceptance. After that term the provider is entitled either to interest calculated under art. 69, § 1 on the amounts deposited (for a deposit in cash or public funds; the request for return of the bond then counts as the claim for that interest) or to the costs incurred for maintaining the guarantee (for a collective guarantee or a guarantee by a credit institution or insurance company).","evidenceIds":["e1","e2","e4","e5","e6","e7"]},"conditions":[{"text":"The release rules of art. 33 apply only to the extent a bond is set under art. 25 (art. 25, § 7); the contracting authority may not require a bond for public contracts and framework agreements awarded for less than EUR 50,000 (art. 25, § 6), and may decide under art. 25, § 1 not to require one.","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"The contract documents may provide otherwise for the finality of the acceptance and for the release of the bond (arts. 157 and 158). Art. 33 has no such clause; it is not among the provisions art. 9, §§ 1 to 3 makes non-derogable, so a derogation from it is limited by art. 9, § 4 (see limitations).","evidenceIds":["e1","e2"]}],"timing":[{"text":"Art. 157 in its present form was inserted by royal decree of 22 May 2014, in force 9 June 2014.","evidenceIds":["e3"]},{"text":"Release without request and the fifteen-day term of art. 33 are in the wording inserted by royal decree of 4 September 2023, art. 2, in force 1 November 2023; the term runs from the acceptance.","evidenceIds":["e5","e8"]}],"limitations":["Split from lk-b4870594-e5e6-476e-b892-fe0fb33dcbb2 (LR5 improvement 2026-12-10, review package lp-59b7da228bc8b7e661e15e58). The original record held arts. 147, 151, 153, 154, 155, 157 and 158 of the royal decree of 14 January 2013 as one bundle; it stays as history and its earlier review binds only that original. This record states arts. 157 and 158 (final acceptance and release of the bond). Art. 156 (the acceptance itself, replaced with effect from 1 January 2025: the check takes place within the processing term of art. 160, first paragraph) is not stated here.","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 10 December 2026 were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, subject to art. 6; art. 6 lists exclusions), and many provisions may be derogated from in the contract documents under art. 9; private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","For Flie: for maintenance or service contracts with a public client, Flie's holiday calendar and approved work orders could support an office view; Flie does not decide acceptance, delay fines, change orders or ex officio measures.","LR5 improvement 2026-12-15 (package lp-b42c97fc19cc0b35080e3866, both blind reviews, MODALITY): the record said only that the bond 'may be released at once' and named no actor. Art. 33 (passage p-15d3b25029a75c6db3342d78, wording of royal decree of 4 September 2023, in force 1 November 2023) refers to art. 158 and makes the release ex officio with a fifteen-day term for the contracting authority and interest or guarantee costs for the provider after that term; the 'kan ... ineens' of art. 158 is read, with art. 33, as release in one go rather than in halves, not as a discretion. Art. 25, §§ 6 and 7 (passage p-9ca93f640e61b6bc56d8c66e, in force 1 November 2023) added as the condition that a bond was set. Art. 33 is not listed in art. 9, §§ 1 to 3 (passages p-5c2d4a798845aba6825096cd and p-35bfbb6cc2a21ad20599fa07); under art. 9, § 4, first paragraph, other mandatory provisions may be derogated from only in duly justified cases where the special requirements of the contract make it necessary. Whether a given contract document validly derogates is not decided here. The parallel works rule is lk-a2b90934-7f67-4fc1-af51-888404f3636d (arts. 33 and 93); the interest rate of art. 69 is not stated here. Review withdrawn with this revision.","Research proposition only: not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-b4870594-e5e6-476e-b892-fe0fb33dcbb2","evidenceIds":["e1","e2","e3"],"note":"Atomic successor: arts. 157 and 158 (final acceptance and release of the bond). Art. 156 (the acceptance itself, replaced with effect from 1 January 2025: the check takes place within the processing term of art. 160, first paragraph) is not stated here."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-11-01","evidenceIds":["e11","e12","e13","e14"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 33, Art. 25, Art. 157, Art. 158. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ddfde067-30f6-47a8-97f0-52e021e78750

- inputSha256: `e57c4a609098737da5bc0004813527cc8e2022e7c93537742dbdb627abbbe7fe`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-4d01e2ec2d3a5e6ade5bffef (context), procurement-execution-rules-2013/p-fe3a368e6f1b061079d04b62 (cited), procurement-execution-rules-2013/p-86d335975f20a00cea1ccdf0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ddfde067-30f6-47a8-97f0-52e021e78750","kind":"obligation","title":"Royal decree of 14 January 2013, art. 16: the contractor's staff on a public contract must be sufficient in number and each competent in their trade to ensure regular progress and proper performance, and the contractor immediately replaces every staff member the contracting authority has designated in writing as an obstacle to proper performance because of incompetence, ill will or generally known misconduct","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-f8914123-76ae-408a-ad42-755998d8c635","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-fe3a368e6f1b061079d04b62","quote":"Het door de opdrachtnemer ingezet personeel moet voldoende in aantal zijn en moet, ieder in zijn vak, de vereiste bekwaamheid bezitten om de regelmatige vooruitgang en de goede uitvoering van de opdracht te waarborgen."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-fe3a368e6f1b061079d04b62","quote":"De opdrachtnemer vervangt onmiddellijk al de personeelsleden die de aanbesteder schriftelijk heeft aangewezen als een bezwaar voor die goede uitvoering, wegens hun onbekwaamheid, hun slechte wil of hun algemeen gekend wangedrag."},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-fe3a368e6f1b061079d04b62","quote":"KB 2017-06-22/01, art. 15, 004; Inwerkingtreding : 30-06-2017"},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-fe3a368e6f1b061079d04b62","quote":"<KB 2017-06-22/01, art. 15, 004; Inwerkingtreding : 30-06-2017>"}],"actor":{"text":"Contractor (opdrachtnemer) performing a public contract within the decree's scope.","evidenceIds":["e1","e2"]},"action":{"text":"Deploys staff sufficient in number and each with the required competence in their trade to ensure regular progress and proper performance; immediately replaces every staff member the contracting authority has designated in writing as an obstacle to proper performance.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Replacement is owed only for staff the contracting authority designated in writing, on the grounds of incompetence, ill will or generally known misconduct.","evidenceIds":["e2"]}],"timing":[{"text":"Replacement is immediate. The article in this wording was replaced by the royal decree of 22 June 2017, art. 15, in force 30 June 2017.","evidenceIds":["e2","e3"]}],"limitations":["Split from lk-2f04c432-546c-4041-abd5-fb5e0024858a (LR5 improvement 2026-12-10, review package lp-df5d103939e5346bda5d9887). The original record held several independently amendable articles of the royal decree of 14 January 2013 with different actors as one bundle; it stays as history and its earlier review binds only that original. This record states art. 16 only (staff).","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 10 December 2026 were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, subject to art. 6; art. 6 lists exclusions), and many provisions may be derogated from in the contract documents under art. 9; private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","For Flie: Flie does not judge staff competence; a replacement request is an office matter.","Research proposition only: not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2f04c432-546c-4041-abd5-fb5e0024858a","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 16 only (contractor's staff and replacement on the authority's written designation)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e4"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 16. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-f5e54d43-dbcb-40fd-afbd-ca420f59cb62

- inputSha256: `eec790ba05a0a0f9934cd56b2a09a8fec01a77118af1e5755f95f15d6d55930e`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-331119b4c763d37c1ad1606e (context), procurement-execution-rules-2013/p-687e9c41fa71a29389a3f9d3 (cited), procurement-execution-rules-2013/p-626479b47b613f99a8d9c3cc (context), procurement-execution-rules-2013/p-b07fee028369b1d79dd3ff01 (context), procurement-execution-rules-2013/p-7d8d94b8db659348fe40e5df (cited), procurement-execution-rules-2013/p-09f377fdc4b252bf4071ff07 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f5e54d43-dbcb-40fd-afbd-ca420f59cb62","kind":"deadline","title":"Public services contracts, payment (royal decree of 14 January 2013, art. 160 as replaced from 1 January 2025, with the Report to the King): the contracting authority checks and pays the amount due to the service provider within a processing period of thirty days from the establishment of full or partial completion of the services, provided it holds the regular invoice, the list of services performed and any other required documents; sixty days for contracts placed by recognised healthcare contracting authorities; the period is suspended while the provider exceeds its invoicing period after a verification and while the authority awaits the provider's answer on its social or tax debts","jurisdiction":"BE","regulatoryIds":["REG-019a5498-2f02-43db-8529-6529811af2ee","REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-687e9c41fa71a29389a3f9d3","quote":"De aanbesteder verricht het nazicht en de betaling van het aan de dienstverlener verschuldigde bedrag binnen de behandelingstermijn van dertig dagen vanaf de vaststelling van de volledige of gedeeltelijke be"},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-687e9c41fa71a29389a3f9d3","quote":"De betaling kan echter slechts plaatsvinden voor zover de aanbesteder over de regelmatig opgemaakte factuur en de lijst van gepresteerde diensten beschikt, alsook over de andere, eventueel vereiste documenten."},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-687e9c41fa71a29389a3f9d3","quote":"bedraagt zestig dagen voor opdrachten geplaatst door aanbesteders die gezondheidszorg verstrekken en die specifiek voor dat doel zijn erkend, zij het enkel voor de diensten verbonden aan die specifieke activiteit."},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-687e9c41fa71a29389a3f9d3","quote":"van overschrijding van de termijn waarover de dienstverlener beschikt om zijn factuur in te dienen, indien de aanbesteder heeft voorzien in een verificatie op basis van de lijst van gepresteerde diensten of van een afzonderlijke schuldvordering en in de indiening van de factuur na verificatie;"},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-687e9c41fa71a29389a3f9d3","quote":"dat nodig is om het antwoord van de dienstverlener te ontvangen, wanneer de aanbesteder hem, in het kader van de hoofdelijke aansprakelijkheid, moet ondervragen over het werkelijke bedrag van zijn sociale of fiscale schuld"},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-7d8d94b8db659348fe40e5df","quote":"Overeenkomstig Richtlijn 2011/7/EU wordt nu voorzien in een termijn van dertig dagen voor het uitvoeren van de betaling."},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-687e9c41fa71a29389a3f9d3","quote":"indien de ontvangstdatum van de factuur niet vaststaat, vinden het nazicht en de betaling plaats binnen een termijn van dertig dagen na de datum van het be"},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-687e9c41fa71a29389a3f9d3","quote":"ontvangt, vinden het nazicht en de betaling plaats binnen een termijn van dertig dagen na het be"},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-687e9c41fa71a29389a3f9d3","quote":"<KB 2024-08-12/15, art. 14, 008; Inwerkingtreding : 01-01-2025>"}],"actor":{"text":"The contracting authority of a public services contract, towards the service provider.","evidenceIds":["e1"]},"action":{"text":"Checks and pays the amount due within a thirty-day processing period from the establishment of full or partial completion of the services, established as the contract documents provide (Report to the King on the 2013 version: thirty days for payment in line with Directive 2011/7/EU).","evidenceIds":["e1","e6"]},"conditions":[{"text":"Payment requires the regular invoice, the list of services performed and any other required documents.","evidenceIds":["e2"]}],"exceptions":[{"text":"Sixty days for contracts placed by contracting authorities that provide healthcare and are specifically recognised for that purpose, only for the services linked to that activity.","evidenceIds":["e3"]},{"text":"If the invoice's receipt date is uncertain, or the authority receives the invoice before the services have ended, the thirty days run from the end of the services.","evidenceIds":["e8","e9"]}],"timing":[{"text":"Suspension for days the provider exceeds its invoicing period when the authority verifies first and invoices follow verification, and for days needed to obtain the provider's answer about its social or tax debts.","evidenceIds":["e4","e5"]}],"limitations":["Research packages rq-89213361ec6854197cf4e1fb20537799 (P1-075; assigned passage p-7d8d94b8db659348fe40e5df, Report to the King) and rq-bfd15adc2612b0bf343344553e770ab6 (P1-074; operative article p-687e9c41fa71a29389a3f9d3). P1-074 proposed art. 160 together with arts. 147-158 in lk-b4870594-e5e6-476e-b892-fe0fb33dcbb2; on 2026-12-09 its art. 160 part was merged into this proposition so that the article is stated once.","Source: Justel consolidated Dutch text of the royal decree of 14 January 2013 on the general execution rules of public procurement contracts, with the Report to the King and Council of State opinion 51.586/1/V of 2 August 2012 appended (Justel note: text updated to 16 September 2024; amendments in force on 1 January 2025 are shown). The Report to the King explains the 2013 draft and is not itself law; where it differs from the operative article as later amended, the operative article is followed here. Force on 9 December 2026 and later amendments were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, unless the contract documents make it applicable under art. 6 § 5; art. 6 lists exclusions, and under art. 6 § 4 art. 160 does not apply to contracts placed by public enterprises in the special sectors). Under art. 9 § 2 the contract documents may not derogate from the period of art. 160, except for a longer processing period that is expressly provided, objectively justified by the nature of the contract, never longer than sixty days and not manifestly unfair to the service provider; art. 9 § 3/1 has a separate regime for recognised healthcare authorities. Private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","Art. 160 was replaced with effect from 1 January 2025; the Report to the King explains the 2013 version. Art. 156 (verification of services, p-2f8a6662101a1606299bc905, read as context) ties the verification to the same processing period. The Council of State remark on arts. 156 and 160 (p-e4adaf0267b74e1d776e5877) concerned the draft. The quotes ending 'be' are cut at a damaged character (beëindiging, beëindigen); the full sentences were read.","For Flie: for field-service companies with maintenance or service contracts for public bodies, a completed work order with its list of services performed could be prepared from Flie's approved work orders and time entries as an office export for the invoice; Flie does not invoice or decide acceptance, and payment follow-up stays in accounting.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","The Report to the King explains the 2013 version of art. 160; its statement that the last paragraph set the maximum payment period where no verification was provided does not describe art. 160 as replaced from 1 January 2025, whose last paragraph is the suspension rule, and is not used as a claim here."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e10"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 160. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-5cd85a72-6485-43b9-8cb6-f289c363fc46

- inputSha256: `6ee8fb6e50280a45e5fb1e322aa76bb1eab0ee3505122108eaf2e2038d8f4c53`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-fe3a368e6f1b061079d04b62 (context), procurement-execution-rules-2013/p-86d335975f20a00cea1ccdf0 (cited), procurement-execution-rules-2013/p-4477ef7fd71466da1de0d397 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5cd85a72-6485-43b9-8cb6-f289c363fc46","kind":"obligation","title":"Royal decree of 14 January 2013, art. 17: subject to the statutory set-off rules, each public contract is performed separately from every other contract with the same contractor; difficulties on one contract never allow the contractor to change or delay another, and the contracting authority may not invoke them to suspend payments due under another contract; each lot is a separate contract for performance unless the contract documents provide otherwise","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-f8914123-76ae-408a-ad42-755998d8c635","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-86d335975f20a00cea1ccdf0","quote":"Behoudens de eventuele toepassing van de wettelijke compensatieregels, staat de uitvoering van een bepaalde opdracht los van elke andere opdracht die met dezelfde opdrachtnemer werd gesloten."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-86d335975f20a00cea1ccdf0","quote":"De moeilijkheden met betrekking tot een opdracht staan de opdrachtnemer in geen geval toe de uitvoering van een andere opdracht te wijzigen of uit te stellen."},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-86d335975f20a00cea1ccdf0","quote":"kan zich eveneens niet op dergelijke moeilijkheden beroepen om voor een andere opdracht verschuldigde betalingen op te schorten."},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-86d335975f20a00cea1ccdf0","quote":"Indien de opdracht meerdere percelen bevat, wordt met het oog op de uitvoering elk perceel als een afzonderlijke opdracht beschouwd, behoudens andersluidende bepaling in de opdrachtdocumenten."},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-86d335975f20a00cea1ccdf0","quote":"<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>"}],"actor":{"text":"Contractor (opdrachtnemer) and contracting authority (aanbesteder) of public contracts within the decree's scope.","evidenceIds":["e2","e3"]},"action":{"text":"Performance of a given contract is independent of every other contract concluded with the same contractor: difficulties on one contract in no case allow the contractor to change or postpone performance of another contract, and the contracting authority equally may not invoke such difficulties to suspend payments due under another contract.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Where a contract has several lots, each lot is treated as a separate contract for performance, unless the contract documents provide otherwise.","evidenceIds":["e4"]}],"exceptions":[{"text":"Without prejudice to any application of the statutory set-off rules (wettelijke compensatieregels).","evidenceIds":["e1"]}],"limitations":["Split from lk-2f04c432-546c-4041-abd5-fb5e0024858a (LR5 improvement 2026-12-10, review package lp-df5d103939e5346bda5d9887). The original record held several independently amendable articles of the royal decree of 14 January 2013 with different actors as one bundle; it stays as history and its earlier review binds only that original. This record states art. 17 only (separate performance of contracts and lots), now including the set-off reservation and the authority's reciprocal bar on suspending payments.","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 10 December 2026 were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, subject to art. 6; art. 6 lists exclusions), and many provisions may be derogated from in the contract documents under art. 9; private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","Which set-off rules apply and when are outside this article and were not read here.","Research proposition only: not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2f04c432-546c-4041-abd5-fb5e0024858a","evidenceIds":["e2","e4"],"note":"Atomic successor: art. 17 only (separate contracts and lots)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 17. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-abdc20bd-6267-405b-8af0-0950d26bda71

- inputSha256: `361ae85d475d9bfb904d6d54a7035efe68902e8a8e8b68b74dbac15396230d20`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-86d335975f20a00cea1ccdf0 (context), procurement-execution-rules-2013/p-4477ef7fd71466da1de0d397 (cited), procurement-execution-rules-2013/p-72f858379ebd54c048069198 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-abdc20bd-6267-405b-8af0-0950d26bda71","kind":"obligation","title":"Royal decree of 14 January 2013, art. 18: the contractor and the contracting authority take the necessary measures so that information, documents or data marked confidential that they learn in performing a public contract are not disclosed to unauthorised third parties; each refrains from disclosing the other's (or jointly owned) drawings or models, know-how, methods or inventions unless these are the subject of the contract; the contractor passes its confidentiality obligations on in its subcontracts","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-f8914123-76ae-408a-ad42-755998d8c635","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-4477ef7fd71466da1de0d397","quote":"De opdrachtnemer en de [1 aanbesteder]1 die bij de uitvoering van de opdracht kennis hebben van informatie of documenten of gegevens van gelijk welke aard ontvangen die als vertrouwelijk worden aangemerkt"},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-4477ef7fd71466da1de0d397","quote":"nemen de nodige maatregelen om te voorkomen dat deze informatie, documenten of gegevens aan derden worden medegedeeld die er geen kennis mogen van nemen."},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-4477ef7fd71466da1de0d397","quote":"De opdrachtnemer die bij de uitvoering van de opdracht kennis heeft van een tekening of model, knowhow, methode of een uitvinding toebehorende aan de [1 aanbesteder]1"},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-4477ef7fd71466da1de0d397","quote":"die in het kader van de opdracht kennis heeft van een tekening of model, knowhow, methode of een uitvinding toebehorende aan de opdrachtnemer"},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-4477ef7fd71466da1de0d397","quote":"onthoudt zich van elke mededeling betreffende de tekening of het model, de knowhow, de methode of de uitvinding aan derden, tenzij die elementen het voorwerp uitmaken van de opdracht."},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-4477ef7fd71466da1de0d397","quote":"De opdrachtnemer neemt in zijn contracten met de onderaannemers de verplichtingen inzake vertrouwelijkheid over die hij dient na te komen voor de uitvoering van de opdracht."},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-4477ef7fd71466da1de0d397","quote":"<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>"}],"actor":{"text":"Contractor (opdrachtnemer) and contracting authority (aanbesteder) of a public contract within the decree's scope.","evidenceIds":["e1","e3","e4"]},"action":{"text":"Each takes the necessary measures to prevent information, documents or data marked confidential, learned in performing the contract, from being disclosed to third parties not entitled to know them; each refrains from disclosing to third parties a drawing or model, know-how, method or invention belonging to the other party or jointly to both; the contractor takes over in its contracts with subcontractors the confidentiality obligations it must meet for the contract.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"The § 1 duty concerns information, documents or data marked as confidential, in particular on the subject of the contract, the means needed to perform it and the functioning of the authority's services.","evidenceIds":["e1"]}],"exceptions":[{"text":"The non-disclosure duty for drawings or models, know-how, methods and inventions does not apply where those elements are the subject of the contract.","evidenceIds":["e5"]}],"limitations":["Split from lk-2f04c432-546c-4041-abd5-fb5e0024858a (LR5 improvement 2026-12-10, review package lp-df5d103939e5346bda5d9887). The original record held several independently amendable articles of the royal decree of 14 January 2013 with different actors as one bundle; it stays as history and its earlier review binds only that original. This record states art. 18 only (confidentiality), now including the § 2 duty on drawings, models, know-how, methods and inventions.","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 10 December 2026 were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, subject to art. 6; art. 6 lists exclusions), and many provisions may be derogated from in the contract documents under art. 9; private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","For Flie: site and work-order data shared with an authority remain subject to Flie's role-based access and the company's privacy choices.","Research proposition only: not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-2f04c432-546c-4041-abd5-fb5e0024858a","evidenceIds":["e2","e6"],"note":"Atomic successor: art. 18 only (confidentiality)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e7"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 18. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-4cd8d65e-70ee-4bb4-a8fd-880504c31a21

- inputSha256: `be2e27002f35e541b8ab031cacc40c0794ee42ec03bbeb73205d3777f43b4af5`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-99a72111c44daa4a54ba7bd8 (cited), procurement-execution-rules-2013/p-2ea08666f7360bded75ee32b (cited), procurement-execution-rules-2013/p-e1d37975438d494a64903b0d (context), procurement-execution-rules-2013/p-225c89d741b8e0b6d291bb9c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4cd8d65e-70ee-4bb4-a8fd-880504c31a21","kind":"obligation","title":"Royal decree of 14 January 2013, art. 42: products for a public contract may as a rule not be used before the leading official or delegate approves them; the contracting authority notifies approval or refusal within thirty days (sixty for laboratory tests) from receipt of the request, or a shorter term set by the contract documents, and an overrun by the authority extends the performance period by law without damages; previously approved products may still be rejected and the contractor replaces them immediately if defects appear before final acceptance","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-f8914123-76ae-408a-ad42-755998d8c635","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-2ea08666f7360bded75ee32b","quote":"De producten mogen in regel niet worden verwerkt vooraleer zij door de leidend ambtenaar of zijn gemachtigde zijn goedgekeurd."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-2ea08666f7360bded75ee32b","quote":"Op verzoek van de opdrachtnemer onderzoekt de [1 aanbesteder]1, overeenkomstig de bepalingen van de opdrachtdocumenten in hoeverre de producten aan de kwaliteitseisen voldoen"},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-2ea08666f7360bded75ee32b","quote":"Producten die voorafgaandelijk gekeurd werden, kunnen later nog worden afgekeurd."},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-2ea08666f7360bded75ee32b","quote":"Ze worden door de opdrachtnemer onmiddellijk vervangen wanneer uit een nieuw onderzoek zou blijken, hetzij v"},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-2ea08666f7360bded75ee32b","quote":"de definitieve oplevering, dat zij gebreken of beschadigingen vertonen die bij het eerste onderzoek niet werden opgemerkt of beschadigingen die achteraf zijn ontstaan."},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-2ea08666f7360bded75ee32b","quote":"Voor de kennisgeving van de goedkeuring of weigering beschikt de [1 aanbesteder]1 over de volgende termijnen, ingaande de dag van de ontvangst van het verzoek om tot de keuring over te gaan"},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-2ea08666f7360bded75ee32b","quote":"dertig dagen;"},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-2ea08666f7360bded75ee32b","quote":"zestig dagen indien de keuringsverrichtingen in een laboratorium plaatsvinden."},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-2ea08666f7360bded75ee32b","quote":"De opdrachtdocumenten kunnen evenwel kortere termijnen bepalen."},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-2ea08666f7360bded75ee32b","quote":"Indien deze termijnen door toedoen van de [1 aanbesteder]1 worden overschreden, wordt de uitvoeringstermijn van rechtswege dienovereenkomstig verlengd. Deze verlenging sluit elk recht op schadevergoeding uit."},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-2ea08666f7360bded75ee32b","quote":"Wanneer de keuring van de producten buiten het Belgisch grondgebied moet plaatsvinden, wordt de termijn met het nodige aantal dagen voor de heen- en terugreis van de keurders verlengd."},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-2ea08666f7360bded75ee32b","quote":"Indien het nazicht het vernietigen van bepaalde producten inhoudt, vervangt de opdrachtnemer deze op eigen kosten."},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-2ea08666f7360bded75ee32b","quote":"wordt het verzoek van de opdrachtnemer als niet bestaande beschouwd"},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-99a72111c44daa4a54ba7bd8","quote":"De aanbesteder kan voor het geheel of voor een gedeelte afzien van de keuring wanneer de opdrachtnemer aantoont dat de producten tijdens hun productie door een conformiteitsbeoordelingsinstantie werden gecontroleerd overeenkomstig artikel 55,"},{"id":"e15","sourceId":"procurement-execution-rules-2013","passageId":"p-99a72111c44daa4a54ba7bd8","quote":"(2)<KB 2017-06-22/01, art. 22, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e16","sourceId":"procurement-execution-rules-2013","passageId":"p-2ea08666f7360bded75ee32b","quote":"<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e17","sourceId":"procurement-execution-rules-2013","passageId":"p-99a72111c44daa4a54ba7bd8","quote":"<KB 2017-06-22/01, art. 22, 004; Inwerkingtreding : 30-06-2017>"}],"actor":{"text":"Contractor (opdrachtnemer) supplying products for a public contract, and the contracting authority (aanbesteder) inspecting them through the leading official or delegate.","evidenceIds":["e1","e2","e6"]},"action":{"text":"The contractor does not use products before approval, except where the rule allows otherwise, and immediately replaces previously approved products that a new examination shows to have defects or damage before final acceptance; the authority examines the products on the contractor's request and notifies approval or refusal within the set term.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"If the authority finds the product offered is not ready for inspection, the contractor's request counts as not made and must be renewed once the product is ready.","evidenceIds":["e13"]},{"text":"Products destroyed by the inspection are replaced by the contractor at its own cost.","evidenceIds":["e12"]}],"exceptions":[{"text":"The contract documents may set shorter approval terms.","evidenceIds":["e9"]},{"text":"For inspection outside Belgian territory the term is extended by the days needed for the inspectors' outward and return journey.","evidenceIds":["e11"]},{"text":"Under art. 41, second paragraph (since 30 June 2017), the contracting authority may waive the inspection in whole or in part where the contractor shows that the products were checked during their production by a conformity assessment body in accordance with art. 55 § 1 of the Act and the contract documents.","evidenceIds":["e14","e15"]}],"timing":[{"text":"Approval or refusal is notified within thirty days, or sixty days where the inspection takes place in a laboratory, from the day the request is received.","evidenceIds":["e6","e7","e8"]},{"text":"If the authority overruns these terms, the performance period is extended accordingly by law, without any right to damages.","evidenceIds":["e10"]}],"quantities":[{"text":"Thirty days; sixty days for laboratory tests.","evidenceIds":["e7","e8"]}],"limitations":["Split from lk-bb6f566c-0992-4b97-9f09-6ac11cac0d32 (LR5 improvement 2026-12-10, review package lp-df5d103939e5346bda5d9887). The original record held several independently amendable articles of the royal decree of 14 January 2013 with different actors as one bundle; it stays as history and its earlier review binds only that original. This record states art. 42 only (prior inspection of products), now including the contractor's immediate replacement duty of § 2.","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 10 December 2026 were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, subject to art. 6; art. 6 lists exclusions), and many provisions may be derogated from in the contract documents under art. 9; private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","The phrase 'in regel' (as a rule) is not given exceptions in art. 42 itself; art. 41, second paragraph, allows the authority to waive inspection (see exceptions); the replacement of defective products is without prejudice to arts. 64, 65 and 92, which were not read here.","Research proposition only: not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions.","LR5 improvement 2026-12-10 (package lp-8ccb31e66ff8d5701d41ad12): added the art. 41, second paragraph waiver of inspection (inserted by the royal decree of 22 June 2017, art. 22, in force 30 June 2017) as an exception, raised by both reviews."],"relationships":[{"type":"SPLIT_FROM","target":"lk-bb6f566c-0992-4b97-9f09-6ac11cac0d32","evidenceIds":["e1","e3","e7","e8"],"note":"Atomic successor: art. 42 only (prior inspection and approval of products)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e16","e17"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 42, Art. 41. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### labour-act-1971 p-0edf69d42f51f0d2803f1d5b (cited by lk-5695b1f2-346c-492b-bd4c-8e4d87e734d5)

```text
Art. 6. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> Voor de toepassing van deze wet wordt verstaan onder :
" kinderen " : minderjarigen beneden 15 jaar of die nog onderworpen zijn aan de voltijdse leerplicht.
Onderafdeling 2. - Verbod van kinderarbeid.
```

### labour-act-1971 p-0e1bab590e7724cb8fa67aa9 (cited by lk-5695b1f2-346c-492b-bd4c-8e4d87e734d5)

```text
Art. 7.1. 1. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> Het is verboden kinderen arbeid te doen of laten verrichten of enige werkzaamheid buiten het kader van hun opvoeding of vorming te doen of laten uitvoeren.
2. Het is in ieder geval verboden kinderen enige werkzaamheid te doen of laten uitvoeren die een nadelige invloed kan hebben op de ontwikkeling van het kind op pedagogisch, intellectueel of sociaal vlak, zijn fysieke, psychische of morele integriteit in gevaar brengt of die schadelijk is voor enig aspect van zijn welzijn.
Onderafdeling 3. - Individuele afwijking.
```

### labour-act-1971 p-1c1aa5f9cdfd7bbb7db4ce61 (context by lk-5695b1f2-346c-492b-bd4c-8e4d87e734d5)

```text
Art. 7.2. 1. <W 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> Individuele afwijkingen van het verbod van het doen of laten uitvoeren van werkzaamheden door kinderen kunnen enkel worden toegestaan voor de medewerking van kinderen :
1.1. als acteur, figurant, zanger, muzikant of danser aan uitvoeringen van culturele, wetenschappelijke, opvoedkundige of artistieke aard, zoals onder andere :
a) toneel, opera, operette, ballet of circus;
b) dans-, muziek- of zangwedstrijden of enige andere podiumwedstrijd of -activiteit;
1.2. als acteur, figurant, zanger, muzikant of model aan beeld- of klankregistraties of rechtstreekse uitzendingen voor radio of televisie, al dan niet voor reclamedoeleinden;
1.3. als figurant of model aan fotosessies, al dan niet voor reclamedoeleinden;
1.4. als model of figurant aan modeshows en voorstellingen van collecties klederen.
2. De Koning kan, bij een in Ministerraad overlegd besluit, de opsomming van de gevallen waarin individuele afwijkingen kunnen worden toegestaan beperken of uitbreiden.
```

### labour-act-1971 p-dc7862084523992b76d447dc (context by lk-5695b1f2-346c-492b-bd4c-8e4d87e734d5)

```text
Art. 5.De nietigheid van de dienstbetrekking kan niet worden ingeroepen:
1° tegen jeugdige werknemers;
2° tegen andere dan jeugdige werknemers, wanneer arbeid wordt verricht:
a) ingevolge een dienstbetrekking nietig wegens inbreuk op de bepalingen die de regelen van de arbeidsverhoudingen tot voorwerp hebben;
b) in speelzalen;
[1 3° tegen werknemers die zich prostitueren.]1
----------
(1)<W 2022-02-21/06, art. 6, 045; Inwerkingtreding : 31-03-2022>
HOOFDSTUK II. - Verbod om arbeid te verrichten.
Afdeling 1. <L 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> _ Kinderarbeid.
Onderafdeling 1. - Definities.
```

### labour-act-1971 p-5b67f18852dfb00ca8b013dd (cited by lk-db446cc7-9391-4144-9873-c8fdbe55272a)

```text
Art. 8.[1 De jeugdige werknemers mogen geen ondergrondse arbeid verrichten in mijnen, groeven en graverijen.]1
De Koning kan het verrichten van ondergrondse arbeid die niet in de mijnen, graverijen en groeven wordt verricht, aan jeugdige werknemers verbieden, of afhankelijk maken van de inachtneming van bepaalde beschermingsmaatregelen.
----------
(1)<W 2010-04-28/01, art. 115, 029; Inwerkingtreding : 20-05-2010>
```

### labour-act-1971 p-9b2d06475906bdde298fe879 (cited by lk-db446cc7-9391-4144-9873-c8fdbe55272a)

```text
Art. 9. Jeugdige werknemers mogen geen arbeid verrichten die hun krachten te boven gaat, hun gezondheid bedreigt of hun zedelijkheid in gevaar brengt. De Koning kan bepalen welke arbeid in elk geval als zodanig moet worden aangemerkt.
```

### labour-act-1971 p-c41018141022578d322ead46 (cited by lk-db446cc7-9391-4144-9873-c8fdbe55272a)

```text
Art. 10.De Koning kan het verrichten van gevaarlijke of ongezonde arbeid aan [1 ...]1 jeugdige werknemers verbieden of afhankelijk maken van de inachtneming van bepaalde beschermingsmaatregelen.
----------
(1)<W 2010-04-28/01, art. 116, 029; Inwerkingtreding : 20-05-2010>
```

### labour-act-1971 p-e91eee8a8c761096426c99ac (context by lk-db446cc7-9391-4144-9873-c8fdbe55272a)

```text
Artikel 1.Deze wet is van toepassing op de werknemers en op de werkgevers.
Voor de toepassing van deze wet worden gelijkgesteld met:
1° werknemers: de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon [1 , behoudens de personen die prestaties verrichten in de zin van hoofdstuk 1 en 2 van titel 2 van de wet van 18 juli 2018 betreffende de economische relance en de versterking van de sociale cohesie, voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1° bis, van het Wetboek van de inkomstenbelastingen 1992]1 [2 , behoudens de personen die prestaties verrichten in de zin van de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet]2;
2° werkgevers: de personen die de onder 1°, genoemde personen tewerkstellen;
3° een bedrijfstak: de groepen van werkgevers en met werkgevers gelijkgestelde personen, die buiten het bedrijfsleven een gelijke of verwante activiteit uitoefenen;
4° een bedrijf: de inrichtingen van de werkgevers en met werkgevers gelijkgestelde personen, die een activiteit buiten het bedrijfsleven uitoefenen.
----------
(1)<W 2018-07-18/03, art. 33, 040; Inwerkingtreding : 20-02-2018>
(2)<W 2020-12-24/08, art. 49, 044; Inwerkingtreding : 01-01-2021>
```

### labour-act-1971 p-d0b525ae0915dfbbda2ec0e4 (cited by lk-db446cc7-9391-4144-9873-c8fdbe55272a)

```text
Art. 2. <W 1992-08-05/42, art. 6, 008; Inwerkingtreding : 01-02-1993> Voor de toepassing van deze wet wordt verstaan onder " jeugdige werknemers " : minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht.
De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar.
```

### labour-act-1971 p-a4d828ee38eeebc38b66f114 (context by lk-db446cc7-9391-4144-9873-c8fdbe55272a)

```text
Art. 3. § 1. De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op: <W 1998-12-04/31, art. 2, 1°, 019; Inwerkingtreding : 27-12-1998>
1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;
2° (Opgeheven) <W 1996-12-06/30, art. 5, 016; Inwerkingtreding : 03-01-1997>;
3° de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;
4° (...); <W 2005-07-20/41, art. 93, 025; Inwerkingtreding : 01-10-2005>
5° het varend personeel van de visserijbedrijven (...); <W 2006-07-20/39, art. 249, 026; Inwerkingtreding : 07-08-2006>
6° (...) <W 2002-08-02/45, art. 92, 022 Inwerkingtreding : 29-08-2002>
§ 2. De bepalingen van hoofdstuk III, afdeling 1, die de zondagsrust betreffen, zijn bovendien niet van toepassing op:
1° het varend personeel tewerkgesteld aan werken van vervoer te water, met uitzondering van de werknemers die verbonden zijn door een arbeidsovereenkomst voor binnenschippers;
2° de werknemers tewerkgesteld in onderwijsinstellingen.
§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op: <W 1998-12-04/31, art. 2, 2°, 019; Inwerkingtreding : 27-12-1998>
1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;
2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;
3° de handelsvertegenwoordigers.
```

### labour-act-1971 p-a456173ae86363327de67984 (context by lk-db446cc7-9391-4144-9873-c8fdbe55272a)

```text
Art. 7.15. [1 In afwijking van artikel 7.1.1 mogen minderjarigen van vijftien jaar die nog onderworpen zijn aan de voltijdse leerplicht, lichte arbeid verrichten. De Koning bepaalt welke arbeid als zodanig kan worden aangemerkt.
Wanneer in toepassing van dit artikel arbeid wordt verricht door minderjarigen van vijftien jaar die nog onderworpen zijn aan de voltijdse leerplicht, moeten de volgende arbeids- en tewerkstellingsvoorwaarden worden nageleefd:
1° de arbeidsduur is beperkt tot 2 uur per schooldag en 12 uur per week voor arbeid buiten schooltijd tijdens de schoolperiode; in geen geval mag per dag langer dan 8 uur worden gewerkt.
Tijdens een periode van minstens een week zonder schoolactiviteit mag acht uur per dag en veertig uur per week gewerkt worden.
Wanneer de betrokken minderjarige bij meerdere werkgevers in dienst is, worden de arbeidsdagen en arbeidsuren bij elkaar opgeteld;
2° het is verboden om de betrokken minderjarige overwerk te doen verrichten;
3° het is verboden om de betrokken minderjarige arbeid te laten verrichten tussen 20 uur en 6 uur;
4° de betrokken minderjarige mag niet meer dan vier en een half uur ononderbroken arbeid verrichten. Wanneer de arbeidstijd op een dag meer dan vier en een half uur bedraagt, wordt een half uur rust gegeven. Bedraagt hij meer dan zes uur, dan duurt de rusttijd een uur, waarvan een half uur ineens moet worden genomen;
5° de tijd tussen de beëindiging en de hervatting van de arbeid moet uit ten minste veertien opeenvolgende uren rust bestaan;
6° het is verboden om de betrokken minderjarige te werk te stellen op zon- of feestdagen;
7° buiten de zondagsrust moet aan de betrokken minderjarige een bijkomende rustdag worden toegekend, onmiddellijk volgend op of voorafgaand aan de zondag.]1
----------
(1)<Ingevoegd bij W 2025-12-18/06, art. 122, 049; Inwerkingtreding : 09-01-2026>
Afdeling 2. _ Verbod om bepaalde arbeid te verrichten.
```

### labour-act-1971 p-436105e921b38c5a30d79880 (context by lk-db446cc7-9391-4144-9873-c8fdbe55272a)

```text
Art. 10bis. <W 24-02-1978, art. 12> De personen die de leeftijdsgrens, bepaald in of in uitvoering van artikel 6 van de wet van 24 februari 1978, betreffende de arbeidsovereenkomst voor betaalde sportbeoefenaars niet bereikt hebben, mogen niet worden tewerkgesteld krachtens een arbeidsovereenkomst voor betaalde sportbeoefenaars.
HOOFDSTUK III. - Arbeids- en rusttijden.
Afdeling 1. - Zondagsrust.
```

### labour-act-1971 p-63a66554b15e01dd15b1e5db (context by lk-db446cc7-9391-4144-9873-c8fdbe55272a, lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 1971031602
Naar boven
Naar boven
```

### labour-act-1971 p-ba68551f3619e2bbedddbe16 (cited by lk-db446cc7-9391-4144-9873-c8fdbe55272a, lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Titel
1971031602
16 MAART 1971. - Arbeidswet(NOTA : Raadpleging van vroegere versies vanaf 24-01-1985 en tekstbijwerking tot 01-06-2026)
Bron: Tewerkstelling en Arbeid
Publicatie: 30 maart 1971
Nummer: 1971031602
bladzijde: 3931
Dossiernummer: 1971-03-16/02
Inwerkingtreding : 9 april 1971
Erratum :Publicatie van 12 oktober 1971, nummer 1971031605, ERRATUM
50 gearchiveerde versies
586 uitvoeringbesluiten
```

### labour-act-1971 p-f35053acdc31aa97756e2642 (context by lk-db446cc7-9391-4144-9873-c8fdbe55272a, lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Inhoudstafel
HOOFDSTUK I. - Toepassingsgebied.
```

### night-work-royal-decree-1998-04-16 p-f9508bd872983076ffe83187 (context by lk-14c2e3bf-2b90-41b0-b00a-c1c54b66c47d)

```text
Tekst
HOOFDSTUK I. - Definitie van een arbeidsregeling met nachtprestaties.
```

### night-work-royal-decree-1998-04-16 p-66a0821b79e6d5ac220c1e84 (cited by lk-14c2e3bf-2b90-41b0-b00a-c1c54b66c47d, lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Artikel 1. Onder arbeidsregeling met nachtprestaties dient te worden verstaan een arbeidsregeling met prestaties tussen 20 uur en 6 uur, met uitsluiting van de arbeidsregelingen waarin enkel worden tewerkgesteld :
- werknemers die uitsluitend prestaties verrichten tussen 6 uur en 24 uur;
- werknemers die gewoonlijk beginnen te werken vanaf 5 uur.
HOOFDSTUK II. - Raadpleging van de werknemersvertegenwoordigers of van het personeel.
```

### night-work-royal-decree-1998-04-16 p-988c2690eb3002f5dc92a6ca (cited by lk-14c2e3bf-2b90-41b0-b00a-c1c54b66c47d, lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Art. 2. De raadpleging van de werknemersvertegenwoordigers of van het personeel bepaald in artikel 38, § 3 van de arbeidswet van 16 maart 1971 en in artikel 9, § 4 van de wet van 17 februari 1997 betreffende de nachtarbeid moet over de volgende onderwerpen gaan :
- de naleving van de collectieve arbeidsovereenkomst nr. 46 van 23 maart 1990, gesloten in de Nationale Arbeidsraad, betreffende de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties alsook voor andere vormen van arbeid met nachtprestaties;
- de nodige veiligheidsmaatregelen;
- de mogelijkheden inzake kinderopvang;
- de gelijke behandeling van mannen en vrouwen op het stuk van de bezoldiging;
- het aantal betrokken werknemers.
```

### night-work-royal-decree-1998-04-16 p-13b88be30af551a8bca9f190 (context by lk-14c2e3bf-2b90-41b0-b00a-c1c54b66c47d, lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 1998041631
Naar boven
Naar boven
```

### night-work-royal-decree-1998-04-16 p-964bc07c133d2d6e3a366f69 (cited by lk-14c2e3bf-2b90-41b0-b00a-c1c54b66c47d, lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Titel
1998012225
16 APRIL 1998. - Koninklijk besluit tot uitvoering van de wet van 17 februari 1997 betreffende de nachtarbeid(NOTA : Raadpleging van vroegere versies vanaf 24-04-1998 en tekstbijwerking tot 01-06-2026)
Bron: Tewerkstelling en Arbeid
Publicatie: 24 april 1998
Nummer: 1998012225
bladzijde: 12651
Dossiernummer: 1998-04-16/31
Inwerkingtreding : 9 april 1998
1 gearchiveerde versie
2 uitvoeringbesluiten
```

### night-work-royal-decree-1998-04-16 p-24d8e2e68e4f92c2cf31922c (context by lk-14c2e3bf-2b90-41b0-b00a-c1c54b66c47d, lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Inhoudstafel
HOOFDSTUK I. - Definitie van een arbeidsregeling met nachtprestaties.
```

### night-work-royal-decree-1998-04-16 p-6b898e781db5cdaf0c3d6f18 (context by lk-14c2e3bf-2b90-41b0-b00a-c1c54b66c47d, lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Art. 5. Onze Minister van Tewerkstelling en Arbeid is belast met de uitvoering van dit besluit.
Gegeven te Châteauneuf-de-Grasse, 16 april 1998.
ALBERT
Van Koningswege :
De Minister van Tewerkstelling en Arbeid,
Mevr. M. SMET
```

### night-work-royal-decree-1998-04-16 p-714fd648e4145be2a77ab20b (cited by lk-14c2e3bf-2b90-41b0-b00a-c1c54b66c47d, lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Aanhef
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de arbeidswet van 16 maart 1971, inzonderheid op artikel 38, § 3 en § 4, gewijzigd bij de wet van 17 februari 1997;
Gelet op de wet van 17 februari 1997 betreffende de nachtarbeid inzonderheid op artikel 9, § 4;
Gelet op het advies van de Nationale Arbeidsraad;
Gelet op de wetten op de Raad van State, gecoördineerd op 12 januari 1973, inzonderheid op artikel 3, § 1, vervangen door de wet van 4 juli 1989 en gewijzigd bij de wet van 4 augustus 1996;
Overwegende dat de wet betreffende de nachtarbeid in werking treedt op 8 april 1998, moeten de ondernemingen dringend op de hoogte worden gebracht van de definitie van een arbeidsregeling met nachtprestaties evenals van de punten waarover de raadplegingen met de werknemersvertegenwoordigers of van het personeel moeten gaan;
Op de voordracht van Onze Minister van Tewerkstelling en Arbeid,
Hebben Wij besloten en besluiten Wij :
```

### night-work-royal-decree-1998-04-16 p-ae493a31d7f9a47cdba10281 (context by lk-14c2e3bf-2b90-41b0-b00a-c1c54b66c47d, lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Wijziging(en)
Wet van 18-05-2026 gepubliceerd op 01-06-2026
Gewijzigd artikel :3
```

### night-work-royal-decree-1998-04-16 p-36f808fff4d0282098e993f0 (cited by lk-14c2e3bf-2b90-41b0-b00a-c1c54b66c47d, lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Art. 3.§ 1.[1 ...]1
§ 2. Het verslag van de raadplegingen, bedoeld in artikel 9, § 4 van de wet van 17 februari 1997 betreffende de nachtarbeid, wordt, binnen zeven dagen volgend op de raadplegingen, bij een ter post aangetekende brief overgemaakt aan de Voorzitter van het Paritair Comité waaronder de onderneming ressorteert.
----------
(1)<W 2026-05-18/10, art. 17, 002; Inwerkingtreding : 01-06-2026>
HOOFDSTUK III. - Slotbepalingen.
```

### night-work-royal-decree-1998-04-16 p-b13f3efea3312362de601f3b (cited by lk-14c2e3bf-2b90-41b0-b00a-c1c54b66c47d, lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Art. 4. Dit besluit heeft uitwerking op 9 april 1998.
```

### labour-act-1971 p-a588de5e5dd15054a87adbce (context by lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Art. 37.
<Opgeheven bij W 2026-05-18/10, art. 15, 050; Inwerkingtreding : 01-06-2026>
Onderafdeling 3. - Het invoeren van een arbeidsregeling met nachtprestaties.
```

### labour-act-1971 p-a6d7aa774c8c5d647972f888 (cited by lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Art. 38.[2 § 1. Een arbeidsregeling met nachtprestaties wordt ingevoerd hetzij door een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités gesloten tussen de werkgever en alle organisaties die vertegenwoordigd zijn in de vakbondsafvaardiging in de onderneming, hetzij volgens de bepalingen van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
In afwijking van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen worden de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid en die het arbeidsreglement wijzigen, in dit arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene directie van de Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal overleg.
§ 2. In afwijking van paragraaf 1, kan in de ondernemingen uit de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, als bedoeld in artikel 35, paragraaf 2, een arbeidsregeling met nachtprestaties worden ingevoerd hetzij door het sluiten van een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, hetzij volgens de bepalingen van de artikelen 11 en 12 van de voormelde wet van 8 april 1965.
In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid en die het arbeidsreglement wijzigen, in dit arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene directie van de Collectieve Arbeidsbetrekkingen binnen de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal overleg.
Indien een arbeidsregeling met nachtprestaties overeenkomstig het eerste lid wordt ingevoerd volgens de bepalingen van de artikelen 11 en 12 van de voormelde wet van 8 april 1965, en de ambtenaar bij zijn poging tot verzoening, als bedoeld in artikel 11, zesde lid, en artikel 12, zevende lid, vaststelt dat het een wettige arbeidsregeling betreft, stelt hij de werkgever en, in voorkomend geval, de voorzitter van de ondernemingsraad hiervan in kennis. Het arbeidsreglement treedt dan in werking de achtste dag na deze kennisgeving.
In de ondernemingen die niet vallen onder de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, kan, voor het uitvoeren van alle logistieke en ondersteunende diensten verbonden aan de elektronische handel, een arbeids-regeling met nachtprestaties in de onderneming worden ingevoerd door het sluiten van een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités. In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van deze collectieve arbeidsovereenkomst, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg.]2.
§ 3. Alvorens de procedures te beginnen bepaald in de §§ 1 en 2, is de werkgever ertoe gehouden de werknemersvertegenwoordigers te raadplegen betreffende de noodzakelijke aanpassingen van de arbeidsvoorwaarden van de werknemers tewerkgesteld in arbeidsregelingen bedoeld in § 4.
De Koning bepaalt over welke onderwerpen deze raadplegingen tenminste moeten gaan.
Deze raadplegingen gebeuren in de ondernemingsraad, of bij ontstentenis daarvan, met de vakbondsafvaardiging. Bij ontstentenis van ondernemingsraad en van vakbondsafvaardiging, hebben zij plaats met het personeel.
[2 ...]2.
§ 4. De Koning bepaalt wat moet worden verstaan onder een arbeidsregeling met nachtprestaties.
§ 5. Een arbeidsregeling met nachtprestaties, ingevoerd overeenkomstig de [2 bepalingen van de paragrafen 1 en 2]2 kan maar worden toegepast indien de werkgever de bepalingen respecteert van de collectieve arbeidsovereenkomsten, gesloten in de Nationale Arbeidsraad, betreffende de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties alsook voor andere vormen van arbeid met nachtprestaties en van de collectieve arbeidsovereenkomsten die in uitvoering van deze overeenkomsten zijn gesloten.
§ 6. De Koning kan een andere procedure vastleggen voor de werkgevers die niet vallen onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités. Deze procedure laat toe de vermeldingen die zijn opgenomen in het arbeidsreglement te wijzigen zo deze werkgevers onderworpen zijn aan de bepalingen van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Hij kan voor de werkgevers die niet vallen onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités eveneens voorwaarden vastleggen die gelijkwaardig zijn aan deze die zijn vastgelegd door de bepalingen van de in de Nationale Arbeidsraad gesloten collectieve arbeidsovereenkomsten betreffende de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties alsook voor andere vormen van arbeid met nachtprestaties.
----------
(1)<W 2017-12-25/01, art. 55, 039; Inwerkingtreding : 01-01-2018>
(2)<W 2026-05-18/10, art. 16, 050; Inwerkingtreding : 01-06-2026>
Afdeling V. - <Ingevoegd bij W 1997-02-17/47, art. 3; Inwerkingtreding : 08-04-1998> Het naleven van de uurroosters
```

### labour-act-1971 p-8a5e742519652ba0b24b6d24 (context by lk-2f33f0a0-e7cb-49ff-8169-52aef548c277)

```text
Art. 38bis.<Ingevoegd bij W 1997-02-17/47, art. 3, 017; Inwerkingtreding : 08-04-1998> Het is verboden arbeid te doen of te laten verrichten buiten de arbeidstijd vastgesteld in het arbeidsreglement of in het bericht bedoeld in artikel 14, 1°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen bij toepassing van artikel 25 van deze wet [3 of in de overeenkomst bedoeld in artikel 20quater, van deze wet]3 [2 of buiten de stamtijd en glijtijd in geval van toepassing van artikel 20ter]2.
Het eerste lid is niet van toepassing :
1° in geval van arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
2° in geval van dringende arbeid aan machines of materieel voor zover de uitvoering ervan buiten de normale arbeidsuren onontbeerlijk is;
3° in geval van arbeid die door een onvoorziene noodzakelijkheid wordt vereist, mits de bij artikel 26, § 1, 3°, bedoelde procedure wordt gerespecteerd;
4° voor het uitvoeren van werken van inventarissen en balansen op voorwaarde dat er per werknemer en per kalenderjaar niet meer dan zeven dagen wordt gewerkt;
5° in ondernemingen voor scheepsherstellingen en -onderhoud;
6° voor het uitvoeren van werken van vervoer, laden en lossen;
7° in geval van toepassing van de afwijking bedoeld bij artikel 24, § 2, van deze wet;
[1 8° in geval van de overschrijding van de grenzen van de arbeidsduur in toepassing van artikel 25bis.]1
----------
(1)<W 2017-03-05/03, art. 7, 038; Inwerkingtreding : 01-02-2017>
(2)<W 2017-03-05/03, art. 70, 038; Inwerkingtreding : 01-02-2017>
(3)<W 2022-10-03/06, art. 7, 047; Inwerkingtreding : 20-11-2022>
Afdeling VI. - <Ingevoegd bij W 1997-02-17/47, art. 6; Inwerkingtreding : 08-04-1998> Rusttijden.
```

### pc124-rest-days-royal-decree-2026-10-04 p-fb6cfbba8e82775e172e72df (context by lk-745b7aab-a097-4c9f-9bc5-8ec44aa3ec57)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 2026100402
Naar boven
Naar boven
```

### pc124-rest-days-royal-decree-2026-10-04 p-5c8e927e8d44c2f263a7c481 (cited by lk-745b7aab-a097-4c9f-9bc5-8ec44aa3ec57)

```text
Titel
2026202275
4 OKTOBER 2026. - Koninklijk besluit tot vaststelling van de rustdagen als vermindering van de arbeidsduur, toegekend aan de werklieden tewerkgesteld door de werkgevers die onder het Paritair Comité voor het bouwbedrijf (PC 124) ressorteren
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 13 oktober 2026
Nummer: 2026202275
bladzijde: 54670
Dossiernummer: 2026-10-04/02
Inwerkingtreding : 23 oktober 2026
```

### pc124-rest-days-royal-decree-2026-10-04 p-7567f7fff5b516714df6d0d8 (context by lk-745b7aab-a097-4c9f-9bc5-8ec44aa3ec57)

```text
Inhoudstafel
```

### pc124-rest-days-royal-decree-2026-10-04 p-0048867f2c5b98303ed8e078 (context by lk-745b7aab-a097-4c9f-9bc5-8ec44aa3ec57)

```text
Tekst
```

### pc124-rest-days-royal-decree-2026-10-04 p-827331443ac378eeec1ae4e7 (cited by lk-745b7aab-a097-4c9f-9bc5-8ec44aa3ec57)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de werklieden die ze tewerkstellen.
```

### pc124-rest-days-royal-decree-2026-10-04 p-145d096e0144318fa6bec905 (cited by lk-745b7aab-a097-4c9f-9bc5-8ec44aa3ec57)

```text
Art. 2. De werklieden, bedoeld in artikel 1, hebben in 2027 recht op zes rustdagen, als volgt vastgesteld:
- 2 november 2027;
- 3 november 2027;
- 4 november 2027;
- 5 november 2027;
- 12 november 2027;
- 24 december 2027.
```

### pc124-rest-days-royal-decree-2026-10-04 p-d8c2dd6136c5b4474ae5be2d (cited by lk-745b7aab-a097-4c9f-9bc5-8ec44aa3ec57)

```text
Art. 3. De werklieden, bedoeld in artikel 1, hebben in 2028 recht op zes rustdagen, als volgt vastgesteld:
- 4 januari 2028;
- 5 januari 2028;
- 6 januari 2028;
- 7 januari 2028;
- 26 mei 2028;
- 30 oktober 2028.
```

### pc124-rest-days-royal-decree-2026-10-04 p-9bb84bbb7e549e934f60179a (context by lk-745b7aab-a097-4c9f-9bc5-8ec44aa3ec57)

```text
Art. 4. De minister bevoegd voor Werk en de minister bevoegd voor Sociale Zaken zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
Nota
(1) Verwijzingen naar het Belgisch Staatsblad:
Koninklijk besluit nr. 213 van 26 september 1983,
Belgisch Staatsblad van 7 oktober 1983.
Wet van 12 augustus 2000,
Belgisch Staatsblad van 31 augustus 2000.
```

### pc124-rest-days-royal-decree-2026-10-04 p-7adbcee6995b6d9e21951c54 (context by lk-745b7aab-a097-4c9f-9bc5-8ec44aa3ec57)

```text
Handtekening
Gegeven te Brussel, 4 oktober 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
De Minister van Sociale Zaken,
F. VANDENBROUCKE
```

### pc124-rest-days-royal-decree-2026-10-04 p-3a1e9859aebb5ac68ef1f9ea (cited by lk-745b7aab-a097-4c9f-9bc5-8ec44aa3ec57)

```text
Aanhef
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren, artikel 2, zesde lid, ingevoegd bij de wet van 12 augustus 2000;
Gelet op het advies van het Paritair Comité voor het bouwbedrijf van 2 juli 2026;
Gelet op de adviesaanvraag binnen dertig dagen, die op 27 augustus 2026 bij de Raad van State is ingediend, met toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Overwegende dat de adviesaanvraag, ingeschreven op de rol van de afdeling Wetgeving van de Raad van State onder het nummer 80.003/1/V, van de rol werd afgevoerd op 28 augustus 2026, overeenkomstig artikel 84, § 5, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op de voordracht van de Minister van Werk en de Minister van Sociale Zaken,
Hebben Wij besloten en besluiten Wij :
```

### pc124-rest-days-royal-decree-2026-10-04 p-2cb61fb4cb8322cd1ec056c1 (context by lk-745b7aab-a097-4c9f-9bc5-8ec44aa3ec57)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/2026/10/04/2026202275/justel Link kopiëren
Beeld van de officiële publicatie
PDF geconsolideerde versie
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### posting-act-2002 p-d82efe54064af5d9954df742 (context by lk-4aae1a0a-cf78-49f8-ada4-a8828b0e8906, lk-735d44a9-0610-4ffe-ae6e-695ce1aef55a)

```text
Art. 4.[1 Deze wet is niet van toepassing op :
1° het varend personeel van de koopvaardij en op hun werkgevers;
2° op de bestuurder die bilaterale vervoersactiviteiten met betrekking tot goederenvervoer verricht en op zijn werkgever;
3° op de bestuurder die een bilaterale vervoersactiviteit met betrekking tot goederenvervoer verricht en daarnaast één laad- en/of losactiviteit verricht in het of de landen die hij doorkruist, op voorwaarde dat deze bestuurder de goederen niet laadt en lost in hetzelfde land, en op zijn werkgever.
Vanaf de datum vanaf dewelke slimme tachografen verplicht moeten worden ingebouwd in de voertuigen die voor het eerst worden geregistreerd in een lidstaat, overeenkomstig de Verordening (EU) nr. 165/2014, geldt deze uitsluiting enkel voor de bestuurder die gebruik maakt van dergelijke voertuigen waarin slimme tachografen zijn aangesloten, overeenkomstig de artikelen 8, 9 en 10 van die Verordening, en op zijn werkgever;
4° op de bestuurder die een bilaterale vervoersactiviteit met betrekking tot goederenvervoer verricht naar het land van vestiging van de werkgever en daarnaast ten hoogste twee laad- en/of losactiviteiten verricht in de landen die hij doorkruist op voorwaarde, enerzijds, dat de bestuurder de goederen niet zowel laadt als lost in hetzelfde land en, anderzijds, dat die bilaterale vervoersactiviteit werd voorafgegaan door een in het land van vestiging van de werkgever aangevangen vervoersactiviteit waarbij geen extra activiteit werd verricht, en op zijn werkgever.
Vanaf de datum vanaf dewelke slimme tachografen verplicht moeten worden ingebouwd in de voertuigen die voor het eerst worden geregistreerd in een lidstaat overeenkomstig de Verordening (EU) nr. 165/2014, geldt deze uitsluiting enkel voor de bestuurder die gebruik maakt van dergelijke voertuigen waarin slimme tachografen zijn aangesloten, overeenkomstig de artikelen 8, 9 en 10 van die Verordening, en op zijn werkgever;
5° op de bestuurder die in België het begin- of eindtraject doet van gecombineerd vervoer, indien het wegtraject op zich bestaat uit bilaterale vervoersactiviteiten met betrekking tot goederenvervoer, en op zijn werkgever;
6° op de bestuurder die in het kader van activiteiten in de sector van het wegvervoer bilaterale vervoersactiviteiten in het personenvervoer verricht, en op zijn werkgever wanneer dergelijke vervoersactiviteit voor de bestuurder bestaat uit :
- het meenemen van passagiers uit het land van vestiging van de werkgever en hen afzetten in België;
- het meenemen van passagiers uit België en hen afzetten in het land van vestiging van de werkgever;
- het meenemen en afzetten van passagiers in het land waar de werkgever is gevestigd om plaatselijke excursies uit te voeren in België, overeenkomstig Verordening (EG) nr. 1073/2009;
7° op de bestuurder die, in het kader van activiteiten in de sector van het wegvervoer, bilaterale vervoersactiviteiten in het personenvervoer verricht, in de zin van de bepaling onder 6° en die eenmaal passagiers laat in- en/of uitstappen in de landen die hij doorkruist, mits de bestuurder geen personenvervoersdiensten tussen twee locaties binnen het doorkruiste land aanbiedt, en op zijn werkgever. Hetzelfde geldt voor de terugrit.
Vanaf de datum vanaf dewelke slimme tachografen verplicht moeten worden ingebouwd in de voertuigen die voor het eerst worden geregistreerd in een lidstaat, overeenkomstig de Verordening (EU) nr. 165/2014, geldt deze uitsluiting enkel voor de bestuurder die gebruik maakt van dergelijke voertuigen waarin slimme tachografen zijn aangesloten, overeenkomstig de artikelen 8, 9 en 10 van die Verordening, en op zijn werkgever;
8° op de bestuurder die in het kader van activiteiten in de sector van het wegvervoer, het Belgisch grondgebied enkel doorkruist, zonder dat er vracht wordt geladen of gelost en zonder dat er passagiers in- of uitstappen, en op zijn werkgever.]1
----------
(1)<W 2022-06-19/01, art. 7, 006; Inwerkingtreding : 11-07-2022>
HOOFDSTUK II. - Toepasselijke regels in geval van [1 detachering]1 van werknemers in België.
----------
(1)<W 2020-06-12/05, art. 5, 005; Inwerkingtreding : 30-07-2020>
```

### posting-act-2002 p-0dce7d590b38522112e11886 (cited by lk-4aae1a0a-cf78-49f8-ada4-a8828b0e8906, lk-735d44a9-0610-4ffe-ae6e-695ce1aef55a)

```text
Art. 5.[1 § 1. De werkgever die in België een gedetacheerde werknemer tewerkstelt, is ertoe gehouden, voor de arbeidsprestaties die er worden verricht, de arbeids-, loon- en tewerkstellingsvoorwaarden na te leven die bepaald worden door wettelijke en bestuursrechtelijke bepalingen die strafrechtelijk beteugeld worden, alsook door conventionele bepalingen die door de Koning algemeen verbindend verklaard zijn overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.
In afwijking van het eerste lid worden de conventionele bepalingen die algemeen verbindend verklaard zijn door de Koning overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités en die voorzien in de betaling van toeslagen of een vergoeding van uitgaven voor reis-, maaltijd- en verblijfkosten voor werknemers die beroepshalve van huis zijn, slechts beschouwd als arbeids-, loon- en tewerkstellingsvoorwaarden in zoverre zij betrekking hebben op de reis-, maaltijd- en verblijfkosten die gedetacheerde werknemers maken wanneer zij moeten reizen van en naar hun gewone werkplaats in België, of wanneer zij door hun werkgever tijdelijk vanuit die gewone werkplaats naar een andere werkplaats worden gezonden.
In afwijking van het eerste lid worden de conventionele bepalingen die door de Koning algemeen verbindend verklaard zijn overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités en voorzien in bijdragen aan aanvullende pensioenregelingen, niet beschouwd als arbeids-, loon- en tewerkstellingsvoorwaarden.
Onverminderd het tweede en derde lid kan de Koning andere maatregelen treffen met betrekking tot de in het eerste lid bedoelde arbeids-, loon- en tewerkstellingsvoorwaarden, voor zover het maatregelen van openbare orde betreft.
§ 2. Wanneer de daadwerkelijke duur van de detachering in België twaalf maanden overschrijdt, moet de werkgever, voor wat de arbeidsprestaties betreft die na deze twaalf maanden worden gepresteerd, vanaf 30 juli 2020 de arbeids-, loon- en tewerkstellingsvoorwaarden naleven die zijn neergelegd in:
- de wettelijke en bestuursrechtelijke bepalingen, met uitzondering van de bepalingen over de procedures, formaliteiten en voorwaarden van de sluiting en de beëindiging van de arbeidsovereenkomst met inbegrip van het concurrentiebeding, en
- de conventionele bepalingen die algemeen verbindend verklaard zijn door de Koning overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, met uitzondering van, enerzijds, de bepalingen over de procedures, de formaliteiten en de voorwaarden van de sluiting en de beëindiging van de arbeidsovereenkomst, met inbegrip van het concurrentiebeding en, anderzijds, de bepalingen die voorzien in bijdragen aan aanvullende pensioenregelingen.
Voor de toepassing van het eerste lid moet men, indien de werkgever een gedetacheerde werknemer vervangt door een andere gedetacheerde werknemer, die op dezelfde plaats dezelfde taak uitvoert, voor de duur van de tewerkstelling van de vervangende werknemer de tewerkstellingsperiodes in België van elke afzonderlijke, betrokken gedetacheerde werknemer bij elkaar optellen.
Om te bepalen of de in het tweede lid bedoelde gedetacheerde werknemer daadwerkelijk dezelfde taak uitvoert op dezelfde plaats als de gedetacheerde werknemer die hij vervangt, wordt er onder andere rekening gehouden met de aard van de te verrichten diensten, de uit te voeren werkzaamheden en het adres of de adressen van de plaats van tewerkstelling.
Het eerste lid is niet van toepassing op een bijkomende periode van zes maanden die begint te lopen op de eerste dag van de dertiende maand van de detachering zoals bedoeld in het eerste lid, voor zover de werkgever van de gedetacheerde werknemer of zijn lasthebber, binnen de termijnen voorzien in het vijfde lid, een gemotiveerde kennisgeving verstrekt aan de door de koning aangewezen ambtenaren.
De kennisgeving, zoals bepaald in het vierde lid moet worden gedaan:
- voor het einde van de twaalfde maand van de tewerkstelling van de gedetacheerde werknemer, of
- op 30 juli 2020, in het geval dat de detachering op die datum reeds langer dan twaalf maanden duurt, maar nog geen achttien maanden.
De Koning bepaalt de wijze van mededeling en de gegevens die moeten worden opgenomen in de kennisgeving, zoals bedoeld in het vierde lid.
[2 Met het oog op de toepassing van het eerste lid wordt de detachering, in geval van tewerkstelling van een bestuurder door een werkgever in het kader van activiteiten in de sector van het wegvervoer, geacht te zijn beëindigd wanneer de bestuurder bij het verrichten van het internationaal vervoer van goederen of personen het Belgisch grondgebied verlaat. Deze detacheringsperiode wordt niet gecumuleerd met eerdere detacheringsperiodes in het kader van dergelijke internationale activiteiten van dezelfde bestuurder of van de bestuurder die hij vervangt.]2
§ 3. Onder loonvoorwaarden, zoals bedoeld in paragrafen 1 en 2 wordt verstaan: de lonen, voordelen en vergoedingen die verschuldigd zijn krachtens wettelijke en bestuursrechtelijke bepalingen die strafrechtelijk gesanctioneerd worden, alsook door conventionele bepalingen die door de Koning overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités algemeen verbindend zijn verklaard, met uitzondering van bijdragen aan aanvullende pensioenregelingen.]1
----------
(1)<W 2020-06-12/05, art. 6, 005; Inwerkingtreding : 30-07-2020>
(2)<W 2022-06-19/01, art. 8, 006; Inwerkingtreding : 11-07-2022>
```

### posting-act-2002 p-d9cee5c8d2c750c3d3a3215f (context by lk-4aae1a0a-cf78-49f8-ada4-a8828b0e8906, lk-735d44a9-0610-4ffe-ae6e-695ce1aef55a)

```text
Art. 6. § 1. In geval van werkzaamheden met het oog op de initiële assemblage en/of de eerste installatie van een goed, die een wezenlijk bestanddeel uitmaken van een overeenkomst voor de levering van goederen, die noodzakelijk zijn voor het in werking stellen van het geleverde goed en uitgevoerd worden door gekwalificeerde en/of gespecialiseerde werknemers van de leverende onderneming, is artikel 5 niet van toepassing, voor wat de loonvoorwaarden en de reglementering inzake jaarlijkse vakantie betreft, wanneer de duur van de bedoelde werken niet meer dan acht dagen bedraagt.
§ 2. Paragraaf 1 is niet van toepassing op de door de Koning bepaalde activiteiten in de bouwsector.
```

### posting-act-2002 p-8174f568efdd6658a75468e5 (context by lk-4aae1a0a-cf78-49f8-ada4-a8828b0e8906)

```text
Art. 6/1.[1 § 1. De toeslagen die rechtstreeks verbonden zijn aan de detachering, betaald door de werkgever aan de gedetacheerde werknemer, worden gezien als een onderdeel van de loonvoorwaarden voor zover zij niet worden betaald ter vergoeding van werkelijk in verband met de detachering gemaakte kosten, zoals reis-, maaltijd- of verblijfkosten.
Indien niet kan worden vastgesteld of de onderdelen van een toeslag die in verband met de detachering wordt uitgekeerd door de werkgever overeenkomstig het eerste lid, gelden als vergoeding voor daadwerkelijk in verband met de detachering gemaakte kosten of als elementen die deel uitmaken van het loon overeenkomstig het eerste lid, wordt het volledige bedrag van de bovengenoemde toeslag beschouwd als vergoeding van kosten.
§ 2. [2 ...]2]1
----------
(1)<Ingevoegd bij W 2020-06-12/05, art. 7, 005; Inwerkingtreding : 30-07-2020>
(2)<W 2022-06-19/01, art. 9, 006; Inwerkingtreding : 11-07-2022>
```

### posting-act-2002 p-c1f67ce899a0c795fb0eb277 (cited by lk-4aae1a0a-cf78-49f8-ada4-a8828b0e8906)

```text
Art. 7.De bepalingen van deze wet vormen geen beletsel voor de toepassing van arbeids-, loon- en tewerkstellingsvoorwaarden die gunstiger zijn voor de [1 gedetacheerde]1 werknemers.
----------
(1)<W 2020-06-12/05, art. 11, 005; Inwerkingtreding : 30-07-2020>
```

### posting-act-2002 p-f4c8bf998245631c246f1b98 (context by lk-4aae1a0a-cf78-49f8-ada4-a8828b0e8906)

```text
Art. 7/1.[1 § 1. De werkgevers moeten aan de ambtenaren aangewezen door de Koning, op hun verzoek, bezorgen :
1° [2 een kopie van de arbeidsovereenkomst van de gedetacheerde werknemer of een gelijkwaardig document dat informatie bevat over de belangrijkste aspecten van de arbeidsrelatie, waaronder minstens de identiteit van de partijen bij de arbeidsrelatie, de zetel van de werkgever, de omschrijving van de te verrichten arbeid, de aanvangsdatum en, in voorkomend geval, de duur of de einddatum van de arbeidsrelatie, het aanvangsbedrag en de overige bestanddelen van het loon waarop de werknemer recht heeft, de betalingswijze en frequentie van de betalingen van het loon, alsook de duur van de normale dagelijkse of wekelijkse arbeidstijd van de werknemer;]2
2° de informatie met betrekking tot de vreemde valuta die dienst doet als betaling van het loon, de voordelen in geld of in natura verbonden aan de tewerkstelling in het buitenland, de voorwaarden van de repatriëring van de gedetacheerde werknemer;
3° de arbeidstijdenoverzichten die begin, einde en duur van de dagelijkse arbeidstijd van de gedetacheerde werknemer aangeven;
4° de betalingsbewijzen van de lonen van de gedetacheerde werknemer.
De Koning kan de lijst vermeld in deze paragraaf aanvullen.
§ 2. In afwijking van artikel 36 van het Sociaal Strafwetboek, moeten de werkgevers aan de ambtenaren aangewezen door de Koning, op hun verzoek, een vertaling bezorgen, hetzij in één van de landstalen, hetzij in het Engels, van de documenten bepaald bij of krachtens paragraaf 1.
§ 3. De werkgevers kunnen door de Koning, volgens de voorwaarden die Hij bepaalt, rekening houdende met de beperkte duur van hun activiteiten in België of de bijzondere aard van deze activiteiten, worden vrijgesteld van de verplichting om de documenten bedoeld in de paragrafen 1 en 2 te bezorgen.
§ 4. Na de tewerkstelling van de gedetacheerde werknemers in België zijn de werkgevers ertoe gehouden gedurende een periode van één jaar aan de ambtenaren aangewezen door de Koning, op hun vraag, de documenten te bezorgen bedoeld in de paragrafen 1 en 2.
§ 5. De documenten bedoeld in de paragrafen 1, 2 en 4 kunnen op papieren drager of in elektronische vorm worden bezorgd.]1
[2 § 6. Het huidig artikel is niet van toepassing op de werkgever die een bestuurder in het kader van activiteiten in de sector van het wegvervoer tewerkstelt in België.]2
----------
(1)<Ingevoegd bij W 2016-12-11/03, art. 8, 004; Inwerkingtreding : 30-12-2016>
(2)<W 2022-06-19/01, art. 10, 006; Inwerkingtreding : 11-07-2022>
```

### procurement-execution-rules-2013 p-02f587b72371cba856ebadbf (context by lk-dcd39e1f-d108-4488-87e9-2ded9f293bc5)

```text
Art. 11.[2 De leidende ambtenaar wordt door de aanbesteder schriftelijk aangeduid uiterlijk bij de sluiting van de opdracht. Deze aanduiding mag reeds geschieden in de opdrachtdocumenten.]2
Indien de leiding van en de controle op de uitvoering worden toevertrouwd aan een ambtenaar van de [1 aanbesteder]1, wordt elke eventuele beperking van zijn bevoegdheden aan de opdrachtnemer betekend, tenzij dit in de opdrachtdocumenten is gebeurd.
Indien de leiding van en de controle op de uitvoering worden toevertrouwd aan een persoon buiten de [1 aanbesteder]1, wordt de draagwijdte van zijn eventueel mandaat betekend aan de opdrachtnemer, tenzij dit in de opdrachtdocumenten is gebeurd.
[2 De leidende ambtenaar mag worden vervangen in de loop van de uitvoering van de opdracht. Deze vervanging moet op schriftelijke wijze geschieden.]2
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(2)<KB 2017-06-22/01, art. 11, 004; Inwerkingtreding : 30-06-2017>
Onderaannemers
```

### procurement-execution-rules-2013 p-0f7eb757a5509d7280571874 (cited by lk-dcd39e1f-d108-4488-87e9-2ded9f293bc5, lk-421fba92-f5ea-49ee-aa04-2da78dd91da1)

```text
Art. 12.[1 § 1. De opdrachtnemer blijft aansprakelijk ten opzichte van de aanbesteder wanneer hij de uitvoering van zijn verbintenissen geheel of gedeeltelijk aan derden toevertrouwt. De aanbesteder heeft geen enkele contractuele band met die derden.
§ 2. In volgende gevallen doet de opdrachtnemer verplicht een beroep op een of meerdere vooraf bepaalde onderaannemer(s):
1° wanneer de opdrachtnemer voor zijn kwalitatieve selectie in verband met de criteria inzake de studie- en beroepskwalificaties, of inzake de relevante beroepservaring, gebruik heeft gemaakt van de draag kracht van vooraf bepaalde onderaannemers overeen komstig artikel 73, § 1, van het koninklijk besluit klassieke sectoren, artikel 72 van het koninklijk besluit speciale sectoren of artikel 79 van het koninklijk besluit defensie en veiligheid, al naargelang ;
2° wanneer de aanbesteder het inzetten van bepaalde onderaannemers oplegt aan de opdrachtnemer.
Het inzetten van andere onderaannemers is onderworpen aan de voorafgaande toestemming van de aanbesteder.
Enkel in het in het eerste lid, onder 2°, bedoelde geval, staat de aanbesteder in voor de financiële en economische draagkracht en de technische en beroepsbekwaamheid van de betreffende onderaannemer(s).
§ 3. Wanneer de opdrachtnemer bepaalde onderaannemers in zijn offerte heeft voorgedragen overeenkomstig artikel 74 van het koninklijk besluit klassieke sectoren, artikel 73 van het koninklijk besluit speciale sectoren of artikel 140 van het koninklijk besluit defensie en veiligheid, al naargelang, kan de eerstgenoemde, wanneer hij in de uitvoering gebruik maakt van onderaanneming, daarbij in principe alleen beroep doen op de betreffende voorgedragen onderaannemers, tenzij wanneer hij de toestemming van de aanbesteder verkrijgt tot het inzetten van een andere onderaannemer.
Het eerste lid is niet van toepassing in het geval waarbij de aanbesteder, overeenkomstig artikel 12/2, zou hebben verzocht om vervanging van de betreffende onderaannemer(s) omdat deze zich in een uitsluitingsgrond bevind(en)t.
§ 4. Wanneer het om een overheidsopdracht voor werken gaat verwijst de aanbesteder in de opdrachtdocumenten naar de rechtstreekse vordering van de onderaannemer conform artikel 1798 van het Burgerlijk Wetboek.]1
----------
(1)<KB 2017-06-22/01, art. 12, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-49626168acd18c7d4c043347 (cited by lk-dcd39e1f-d108-4488-87e9-2ded9f293bc5, lk-421fba92-f5ea-49ee-aa04-2da78dd91da1)

```text
Art. 12/1. [1 Wanneer het een opdracht in een fraudegevoelige sector betreft maakt de opdrachtnemer, ten laatste bij de aanvang van de uitvoering van de opdracht de volgende gegevens over aan de aanbesteder: naam, contactgegevens en wettelijke vertegenwoordigers van alle onderaannemers, ongeacht hun aandeel of plaats in de keten van onderaanneming, die bij de uitvoering van de werken of het verrichten van de diensten betrokken zijn, voor zover deze gegevens op dat moment bekend zijn. Hetzelfde geldt bij opdrachten voor diensten die ter plaatse onder rechtstreeks toezicht van de aanbesteder moeten worden uitgevoerd.
De opdrachtnemer is tijdens de volledige looptijd van de in het eerste lid bedoelde opdrachten gehouden de aanbesteder onverwijld in kennis te stellen van alle wijzigingen van de in het eerste lid bedoelde gegevens, alsmede van de vereiste gegevens betreffende eventuele nieuwe onderaannemers die hij nadien bij de uitvoering van deze werken of verlening van deze diensten zal betrekken.
In de andere gevallen dan deze bedoeld in het eerste lid, kan de aanbesteder dezelfde gegevens opvragen bij de opdrachtnemer.
Voor de opdrachten waarvan de geraamde waarde gelijk is aan of hoger is dan de drempels voor de Europese bekendmaking, kunnen de opdrachtdocumenten erin voorzien dat de in het eerste lid bedoelde gegevens worden verstrekt onder de vorm van het Uniform Europees Aanbestedingsdocument, hierna UEA genoemd. In dat geval moet het UEA volledig worden ingevuld en alle informatie omtrent de betreffende onderaannemer bevatten, overeenkomstig het bepaalde in de uitvoeringsverordening nr. 2016/7 van de Commissie van 5 januari 2016 houdende een standaardformulier voor het UEA.
Het eerste en vierde lid zijn niet van toepassing op de opdrachten die onder het toepassingsgebied vallen van de wet defensie en veiligheid.]1
----------
(1)<Ingevoegd bij KB 2017-06-22/01, art. 13, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-27506ea65a4fbecc23218acd (context by lk-dcd39e1f-d108-4488-87e9-2ded9f293bc5)

```text
Art. 11. Dit artikel stemt grotendeels overeen met artikel 1 van de Algemene aannemingsvoorwaarden. De bepaling wordt evenwel vereenvoudigd gezien het begrip leidend ambtenaar reeds is gedefinieerd in artikel 2 van het ontwerp.
Net zoals voormeld artikel 1 maakt artikel 11 een onderscheid tussen twee situaties :
- wanneer de leidend ambtenaar een ambtenaar van de aanbestedende overheid is, wordt elke eventuele beperking van zijn bevoegdheden inzake leiding en controle op de uitvoering aan de opdrachtnemer betekend, tenzij dit reeds in de opdrachtdocumenten gebeurd is.
Zonder deze vermelding of tot deze betekening plaatsvindt, zullen de eventuele beperkingen van de bevoegdheden van de leidend ambtenaar niet tegenstelbaar zijn aan de opdrachtnemer;
- wanneer de leidend ambtenaar een persoon buiten de aanbestedende overheid is, wordt de draagwijdte van het mandaat aan de opdrachtnemer betekend vóór de aanvang van de uitvoering, tenzij deze informatie reeds in de opdrachtdocumenten is vermeld.
Zonder deze vermelding en tot deze betekening plaatsvindt, moet ervan worden uitgegaan dat die persoon de aanbestedende overheid niet kan binden.
Onderaannemers
```

### procurement-execution-rules-2013 p-353c8434811d0f53ec748a8e (cited by lk-dcd39e1f-d108-4488-87e9-2ded9f293bc5)

```text
Art. 12. Dit artikel stemt overeen met artikel 10, § 1, van de Algemene aannemingsvoorwaarden, zij het dat de tekst is herwerkt en aangevuld.
Het eerste lid herinnert eraan dat de opdrachtnemer verantwoordelijk is voor de uitvoering van zijn verbintenissen, zelfs wanneer hij een beroep doet op onderaannemers. Laatstgenoemden zijn immers derden ten aanzien van de aanbestedende overheid.
Het tweede lid neemt de huidige bepaling over volgens dewelke de aanbestedende overheid kan verlangen dat deze derden, in verhouding tot het deel van de opdracht dat zij zullen uitvoeren, voldoen aan de eisen inzake economische en financiële draagkracht en technische en beroepsbekwaamheid.
Deze bepaling die heden enkel toepasselijk is op de opdrachten voor werken, via de opgelegde eisen inzake erkenning, wordt nu uitgebreid tot de opdrachten voor leveringen en diensten.
Dit artikel wordt aangevuld met een lid dat een verband legt tussen de kwalitatieve selectiefase en de uitvoering van de opdracht, meer bepaald wanneer de draagkracht van een onderaannemer in aanmerking werd genomen in de selectiefase.
In dat geval is de opdrachtnemer gehouden een beroep te doen op de onderaannemer die in aanmerking werd genomen voor de kwalitatieve selectie en kan hij geen andere onderaannemer kiezen dan mits de voorafgaande instemming van de aanbestedende overheid. Deze redenering geldt ook wanneer de onderaannemer geïdentificeerd werd in de offerte, overeenkomstig de eisen in de opdrachtdocumenten en wanneer de aanbestedende overheid het inzetten van bepaalde onderaannemers oplegt.
```

### procurement-execution-rules-2013 p-7d6d76be744f709a12f22b49 (context by lk-dcd39e1f-d108-4488-87e9-2ded9f293bc5)

```text
Art. 13. Dit artikel neemt de inhoud over van artikel 10, § 2, van de Algemene aannemingsvoorwaarden, betreffende het verbod voor de opdrachtnemer om de opdracht toe te vertrouwen aan natuurlijke of rechtspersonen die uitgesloten zijn van deelname aan overheidsopdrachten.
Het eerste lid is aangevuld met een bepaling onder 3° betreffende het geval waarin een opdrachtnemer werd uitgesloten omdat hij in gebreke is gebleven bij de uitvoering van een opdracht.
```

### procurement-execution-rules-2013 p-041a695ad852bd4638844e55 (context by lk-421fba92-f5ea-49ee-aa04-2da78dd91da1)

```text
Art. 12/2.[1 § 1. De aanbestedende overheid kan controleren of er in hoofde van de rechtstreekse onderaannemer/s van de opdrachtnemer gronden tot uitsluiting voorhanden zijn als bedoeld in de artikelen 67 tot 69 van de wet of in artikel 63 van het koninklijk besluit defensie en veiligheid. De aanbestedende overheid verzoekt dat de opdrachtnemer overgaat tot vervanging van de onderaannemer/s over wie in het onderzoek een van de uitsluitingsgronden aan het licht is gekomen als bedoeld in de artikelen 67 en 68 van de wet of in artikel 63, § 1, van het koninklijk besluit defensie en veiligheid. Wanneer het een facultatieve uitsluitingsgrond betreft als bedoeld in artikel 69 van de wet of in artikel 63, § 2, van het koninklijk besluit defensie en veiligheid, kan de aanbestedende overheid hetzelfde doen en is de opdrachtnemer alsdan tot hetzelfde gehouden.
In afwijking van het eerste lid, wanneer het een opdracht in een fraudegevoelige sector betreft waarvan de geraamde waarde gelijk is aan of over hoger dan de drempels voor de Europese bekendmaking, is de aanbestedende overheid ertoe gehouden, zodra de in artikel 12/1 bedoelde gegevens hem werden verstrekt, onverwijld over te gaan tot het in het eerste lid bedoelde onderzoek.
Van de in het eerste lid bedoelde vaststelling van de aanwezigheid van een uitsluitingsgrond en van het verzoek tot vervanging wordt een proces-verbaal opgesteld dat wordt verzonden aan de opdrachtnemer overeenkomstig artikel 44, § 2, eerste lid. Deze laatste beschikt over een termijn van vijftien dagen volgend op de datum van verzending van bovenvermeld proces-verbaal om aan te tonen dat de betreffende onderaannemer werd vervangen. Gedurende deze termijn mag het bewijs nog worden geleverd dat de fiscale of sociale schulden werden geregulariseerd. De in de derde paragraaf bedoelde corrigerende maatregelen mogen eveneens nog worden aangebracht in de loop van de voormelde termijn van vijftien dagen, tenzij de opdrachtdocumenten opleggen dat de gegevens omtrent de onderaannemers worden verstrekt onder de vorm van het UEA overeenkomstig artikel 12/1, vierde lid, in welk geval de corrigerende maatregelen reeds in het UEA worden aangebracht.
De in het derde lid bedoelde termijn van vijftien dagen kan worden ingekort overeenkomstig artikel 44, § 2, derde lid.
§ 2. De aanbestedende overheid kan nagaan of er in hoofde van een onderaannemer verderop in de onderaannemingsketen gronden tot uitsluiting voorhanden zijn als bedoeld in de eerste paragraaf, eerste lid. De aanbestedende overheid verzoekt dat de opdrachtnemer de nodige maatregelen neemt teneinde in de vervanging te voorzien van de onderaannemer over wie in het onderzoek een uitsluitingsgrond als bedoeld als bedoeld in de artikelen 67 en 68 van de wet of in artikel 63, § 1, van het koninklijk besluit defensie en veiligheid, aan het licht is gekomen of hierin te laten voorzien. Wanneer het een facultatieve uitsluitingsgrond betreft als bedoeld in artikel 69 van de wet of in artikel 63, § 2, van het koninklijk besluit defensie en veiligheid, kan de aanbestedende overheid hetzelfde doen en is de opdrachtnemer tot hetzelfde gehouden.
Van de in het eerste lid bedoelde vaststelling van de aanwezigheid van een uitsluitingsgrond en van het verzoek tot vervanging wordt een proces-verbaal opgesteld, dat wordt verzonden aan de opdrachtnemer overeenkomstig artikel 44, § 2, eerste lid. Deze laatste beschikt over een termijn van vijftien dagen volgend op de datum van verzending van dit proces-verbaal om aan te tonen dat de betreffende onderaannemer werd vervangen. Gedurende de voormelde termijn van vijftien dagen mogen de in de derde paragraaf bedoelde corrigerende maatregelen nog worden aangebracht en mag het bewijs nog worden geleverd dat de fiscale en sociale schulden werden geregulariseerd.
§ 3. Dit artikel doet geen afbreuk aan de mogelijkheid voor de onderaannemer die zich in een situatie van uitsluiting bevindt, om te bewijzen dat de maatregelen die hij genomen heeft voldoende zijn om zijn betrouwbaarheid aan te tonen, ondanks de toepasselijke uitsluitingsgrond.
De in het eerste lid vermelde onderaannemer beschikt over de mogelijkheid om zich op het vlak van de sociale en fiscale schulden nog in regel te stellen. In de loop van de uitvoering mag slechts één keer van deze mogelijkheid gebruik gemaakt worden.
De onderhavige paragraaf is niet van toepassing op de opdrachten die onder het toepassingsgebied vallen van de wet defensie en veiligheid.
§ 4. Onverminderd de mogelijkheid om ambtshalve maatregelen toe te passen, geeft elke inbreuk op de in de eerste paragraaf bedoelde vervangingsplicht of op de in de tweede paragraaf bedoelde verplichting om de nodige maatregelen te nemen teneinde in de vervanging te voorzien, aanleiding tot de toepassing van een straf die dagelijks is en 0,2 procent bedraagt van [2 het oorspronkelijke opdrachtbedrag]2. Deze straf wordt toegepast vanaf de vijftiende dag na de datum van verzending van de aangetekende zending of de elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt, vermeld in artikel 44, § 2 en loopt tot en met de dag waarop aan de inbreuk een einde is gesteld.
De in het eerste lid bedoelde straf mag evenwel nooit meer bedragen dan :
a) 5.000 euro per dag wanneer het een opdracht betreft waarvan de oorspronkelijke aannemingssom lager is dan 10.000.000 euro;
b) 10.000 euro per dag wanneer het een opdracht betreft waarvan [2 het oorspronkelijke opdrachtbedrag]2 gelijk is aan of hoger is dan 10.000.000 euro.]1
----------
(1)<Ingevoegd bij KB 2017-06-22/01, art. 13, 004; Inwerkingtreding : 30-06-2017>
(2)<KB 2018-04-15/01, art. 8, 005; Inwerkingtreding : 28-04-2018>
```

### procurement-execution-rules-2013 p-845bc1b8d414d430e5ebe823 (context by lk-421fba92-f5ea-49ee-aa04-2da78dd91da1)

```text
Art. 2.Voor de toepassing van dit besluit wordt verstaan onder :
1° [3 wet: de wet van 17 juni 2016 inzake overheidsopdrachten;]3
2° wet defensie en veiligheid : de wet van 13 augustus 2011 inzake overheidsopdrachten en bepaalde opdrachten voor werken, leveringen en diensten op defensie- en veiligheidsgebied;
3° [3 koninklijk besluit klassieke sectoren: het koninklijk besluit plaatsing overheidsopdrachten in de klassieke sectoren van 18 april 2017;]3
4° [3 koninklijk besluit speciale sectoren : het koninklijk besluit plaatsing overheidsopdrachten in de speciale sectoren van 18 juni 2017;]3
5° koninklijk besluit defensie en veiligheid : het koninklijk besluit plaatsing overheidsopdrachten en bepaalde opdrachten op defensie- en veiligheidsgebied van 23 januari 2012;
6° [3 opdracht: elke overheidsopdracht, prijsvraag en elke raamovereenkomst omschreven in artikel 2, 17°, 18°, 20° en 21°, van de wet alsook in artikel 3, 1° tot 4°, 11° en 12°, van de wet defensie en veiligheid;]3
7° leidend ambtenaar : de ambtenaar of ieder persoon belast met de leiding van en de controle op de uitvoering van de opdracht;
8° borgtocht : financiële garantie gegeven door de opdrachtnemer voor zijn verplichtingen tot de volledige en goede uitvoering van de opdracht;
9° overdracht van opdracht : overeenkomst waarbij een aannemer, leverancier of dienstverlener-overnemer in de plaats wordt gesteld van de opdrachtnemer-overdrager, of waarbij een [2 aanbesteder]2-overnemer in de plaats wordt gesteld van de [2 aanbesteder]2-overdrager;
10° producten : grondstoffen, materialen, componenten of andere elementen bestemd voor de uitvoering van de opdracht;
11° keuring : nazicht door de [2 aanbesteder]2 of de te verwerken producten, de uitgevoerde werken, de uit te voeren of uitgevoerde leveringen, of de verleende diensten aan de in de opdracht gestelde voorwaarden beantwoorden;
12° straf : financiële sanctie ten aanzien van de opdrachtnemer wegens een inbreuk op een wettelijke of reglementaire bepaling of een voorschrift van de opdrachtdocumenten;
13° vertragingsboete : forfaitaire vergoeding verschuldigd door de opdrachtnemer wegens een vertraging in de uitvoering van de opdracht;
14° ambtshalve maatregel : sanctie toepasbaar op de opdrachtnemer in geval van een ernstige tekortkoming bij de uitvoering van de opdracht;
15° oplevering : vaststelling door de [2 aanbesteder]2 dat de door de opdrachtnemer geheel of gedeeltelijk uitgevoerde werken, leveringen of diensten overeenstemmen met de regels van goed vakmanschap evenals met de bepalingen en de voorwaarden van de opdracht;
16° herziening van de opdracht : aanpassing van de voorwaarden van de opdracht aan bepaalde feiten of omstandigheden die zich in de loop van de uitvoering ervan hebben voorgedaan;
17° prijsherziening : aanpassing van de prijzen van de opdracht op basis van bepaalde economische of sociale factoren [3 als bedoeld in artikel 10, eerste lid, van de wet]3 en in artikel 7, § 1, van de wet defensie en veiligheid of op basis van een bepaling van dit besluit;
18° verrekening : document opgesteld door de [2 aanbesteder]2 tot aanpassing van de samenvattende opmeting of de inventaris met de becijferde vaststelling :
a) van de werkelijke hoeveelheden in geval van een opdracht of een post tegen prijslijst;
```

### procurement-execution-rules-2013 p-4189327186275384cdffaeff (cited by lk-421fba92-f5ea-49ee-aa04-2da78dd91da1)

```text
b) van de nieuwe of gewijzigde hoeveelheden en de overeengekomen of herziene prijzen die voortvloeien uit eender welke toevoegingen, weglatingen of wijzigingen met betrekking tot de opdracht;
19° betaling in mindering : betaling van een deel van de opdracht na verstrekte en aanvaarde prestaties;
20° voorschot : betaling van een deel van de opdracht voorafgaand aan verstrekte en aanvaarde prestaties;
21° bijakte : overeenkomst tussen de door de opdracht gebonden partijen, waarin de op de opdracht toepasselijke documenten worden aangepast tijdens de uitvoering ervan;
22° samenvattende opmeting : opdrachtdocument waarin de prestaties van een opdracht voor werken over verschillende posten worden gefractioneerd en waarbij voor iedere post de hoeveelheid of de [1 wijze van]1 prijsvaststelling wordt vermeld;
23° inventaris : opdrachtdocument waarin de prestaties van een opdracht voor leveringen of diensten over verschillende posten worden gefractioneerd en waarbij voor iedere post de hoeveelheid of de [1 wijze van]1 prijsvaststelling wordt vermeld;
[3 24° wijziging aan de opdracht : elke aanpassing, in de loop van de uitvoering, van de contractuele voorwaarden van de opdracht, prijsvraag of van de raamovereenkomst;
25° opdracht in een fraudegevoelige sector:
a) opdracht voor werken; of
b) opdracht voor diensten in het kader van de in artikel 35/1 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers bedoelde activiteiten die onder het toepassingsgebied vallen van de hoofdelijke aansprakelijkheid voor loonschulden;
26° aanbesteder :
a) een aanbestedende overheid als bedoeld in artikel 2, 1°, van de wet of in artikel 2, 1°, van de wet defensie en veiligheid;
b) een overheidsbedrijf als bedoeld in artikel 2, 2°, van de wet of in artikel 2, 2°, van de wet defensie en veiligheid; of
c) een persoon die geniet van bijzondere of exclusieve rechten als bedoeld in artikel 2, 3°, van de wet of in artikel 2, 3°, van de wet defensie en veiligheid;]3
[4 27° behandelingstermijn: termijn binnen dewelke aanbesteders het nazicht en de betaling verrichten.]4
----------
(1)<KB 2014-02-07/10, art. 65, 002; Inwerkingtreding : 03-03-2014>
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 4, 004; Inwerkingtreding : 30-06-2017>
(4)<KB 2024-08-12/15, art. 2, 008; Inwerkingtreding : 01-01-2025>
```

### procurement-execution-rules-2013 p-49911e86042b0a86f266739b (context by lk-421fba92-f5ea-49ee-aa04-2da78dd91da1)

```text
Belasting over de toegevoegde waarde
```

### procurement-execution-rules-2013 p-2243daaf7e88c9c65cd0a3bc (context by lk-421fba92-f5ea-49ee-aa04-2da78dd91da1)

```text
Art. 4.Overeenkomstig [1 artikel 167 van de wet]1 en artikel 44 van de wet defensie en veiligheid zijn de in dit besluit vermelde termijnen in dagen te begrijpen als termijnen in kalenderdagen, behoudens wanneer een termijn uitdrukkelijk in werkdagen is bepaald.
----------
(1)<KB 2017-06-22/01, art. 5, 004; Inwerkingtreding : 30-06-2017>
Toepassingsgebied
```

### procurement-execution-rules-2013 p-13520a31e0b7068cdf33235a (cited by lk-421fba92-f5ea-49ee-aa04-2da78dd91da1)

```text
Art. 5.[1 Dit besluit regelt de uitvoering van de opdrachten die onder het toepassings gebied van titels 2 en 3 van de wet en van titel 2 van de wet defensie en veiligheid vallen.
Onverminderd artikel 6, § 5, is dit besluit niet toepasselijk op de opdrachten waarvan het geraamd bedrag het bedrag van 30.000 euro niet bereikt.]1
----------
(1)<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-f883e0991051e43ee029f500 (cited by lk-421fba92-f5ea-49ee-aa04-2da78dd91da1)

```text
Art. 6.[1 § 1. Onverminderd de paragrafen 2 tot 4 is dit besluit, ongeacht het geraamde bedrag van de opdracht, niet toepasselijk op:
1° de opdrachten voor leveringen geplaatst bij onderhandelings procedure zonder voorafgaande bekendmaking of bij onderhandelingsprocedure zonder voorafgaande oproep tot mededinging overeenkomstig de artikelen 42, § 1, 3° en 4°, c), en 124, § 1, 9° tot 11°, van de wet en artikel 25, 3°, b) en c), van de wet defensie en veiligheid ;
2° de opdrachten voor verzekeringsdiensten, bankdiensten en diensten in verband met beleggingen van financiële instellingen die vallen onder de CPV-codes 66100000-1 tot en met 66720000-3 alsook de diensten van financiële instellingen van categorie 12 van bijlage 1 van de wet defensie en veiligheid;
3° de opdrachten inzake gezondheids- en sociale diensten van categorie 25 van bijlage 2 van de wet defensie en veiligheid;
4° de in bijlage III bij de wet bedoelde sociale diensten en andere specifieke diensten, met uitzondering van deze die zijn opgenomen in de voormelde bijlage onder de omschrijvingen "Hotels en restaurants" en "Juridische dienstverlening, voor zover niet uitgesloten op grond van artikel 28, § 1, eerste lid, 4° of 108, § 1, eerste lid, 2°, samen gelezen met artikel 28, § 1, eerste lid, 4° ";
5° de samengevoegde opdrachten van aanbestedende overheden van meerdere landen;
6° de opdrachten die betrekking hebben op de oprichting en de werking van een gemengde vennootschap met het oog op de uitvoering van een opdracht;
7° de opdrachten die onder het toepassingsgebied van titel 3 van de wet vallen en worden geplaatst ofwel door personen die genieten van bijzondere of alleenrechten, ofwel door overheidsbedrijven voor opdrachten die geen betrekking hebben op hun taken van openbare dienst in de zin van een wet, een decreet of een ordonnantie;
8° de opdrachten tot aanstelling van een bedrijfsrevisor.
§ 2. Op de in paragraaf 1, 1° tot 6°, bedoelde opdrachten, zijn de artikelen 1 tot 9, 67, 69, 95, 120, 127, 156 en 160 van toepassing.
Op de in het eerste lid bedoelde opdrachten, alsook op de in paragraaf 1, 7° en 8°, bedoelde opdrachten, zijn de artikelen 12, § 4, 12/1, 37 tot 38/6, 38/19, 62, eerste lid, 1°, en tweede lid, alsook artikel 62/1, van toepassing.
§ 3. Dit besluit is van toepassing op de in bijlage III bij de wet bedoelde juridische diensten met CPV-code 79100000-5 tot en met 79140000-7 en 75231100-5, voor zover het geen diensten betreft als bedoeld in het tweede lid.
Dit besluit is niet toepasselijk op de in artikel 28, § 1, eerste lid, 4°, a) en b), van de wet bedoelde opdrachten tot aanstelling van een advocaat in het kader van een vertegenwoordiging in rechte of ter voorbereiding van een procedure in rechte. Hetzelfde geldt voor de in artikel 28, § 1, eerste lid, 4°, c) tot e), van de wet bedoelde juridische diensten.
§ 4. Ongeacht het geraamde opdrachtbedrag zijn op de opdrachten geplaatst door de overheidsbedrijven en die ressorteren onder het toepassingsgebied van titel 3 van de wet en van titel 2 van de wet defensie en veiligheid, de artikelen 9, §§ 2 en 3, 69, 95, 127 en 160 van dit besluit niet toepasselijk.
§ 5. De bepalingen die krachtens dit besluit niet verplicht toepasselijk zijn, kunnen door de opdrachtdocumenten toepasselijk worden gemaakt op een bepaalde opdracht.]1
----------
(1)<KB 2017-06-22/01, art. 6, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-4444dc1806b41c544e15e9f6 (context by lk-421fba92-f5ea-49ee-aa04-2da78dd91da1)

```text
Art. 7.[1 Dit hoofdstuk en de artikelen 12, § 4, 37 tot 38/19 en 61 tot 63 zijn toepasselijk op de raamovereenkomst.
Wat de opdrachten betreft die op basis van de raamovereenkomst worden geplaatst, zijn alle bepalingen toepasselijk, onverminderd het bepaalde in de artikelen 5 en 6 en behoudens andersluidende bepaling in de opdrachtdocumenten. Voor de bedoelde opdrachten mag evenwel niet worden afgeweken van de bepalingen van de artikelen 9, §§ 2 en 3, 12/1, 37 tot 38/6, 38/8, 38/9, § 4, 38/10, § 4, 38/11 tot 38/19, 62, eerste lid, 1° en tweede lid, 62/1 en 69.]1
----------
(1)<KB 2017-06-22/01, art. 7, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-c0c73a3fc3b838cfec5c04fe (context by lk-e071eb6f-aa48-4112-bd4a-ea72324bf43f)

```text
Art. 12/4. [1 De aanbesteder kan eisen dat de onderaannemers, op welke plaats in de onderaannemingsketen zij ook optreden en in verhouding tot het deel van de opdracht dat zij uitvoeren, voldoen aan de minimumeisen inzake technische en beroepsbekwaamheid die door de opdrachtdocumenten zijn opgelegd. Dit doet geen afbreuk aan de in artikel 12, § 1, bedoelde aansprakelijkheid van de opdrachtnemer ten aanzien van de aanbesteder.]1
----------
(1)<Ingevoegd bij KB 2017-06-22/01, art. 13, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-2321aedffdbf42a43692c929 (cited by lk-e071eb6f-aa48-4112-bd4a-ea72324bf43f)

```text
Art. 13.[1 Het is de opdrachtnemer verboden het geheel of een gedeelte van de opdracht toe te vertrouwen:
1° aan een aannemer, leverancier of dienstverlener die zich in een van de gevallen bedoeld in artikel 62, eerste lid, 2° tot 4° bevindt ;
2° aan een aannemer die werd uit gesloten bij toepassing van de bepalingen van de wetgeving houdende regeling van de er ken ning van aannemers van werken;
3° wanneer het een opdracht betreft die onder de toepassing valt van titel 2 van de wet, aan een aan-nemer, leverancier of dienstverlener die zich in een van de gevallen bevindt bedoeld in artikel 67 van de wet, tenzij in het geval waarbij de betreffende aannemer, leverancier of dienstverlener, overeenkomstig artikel 70 van de wet, ten aanzien van de aanbesteder aantoont toereikende maatregelen te hebben genomen om zijn betrouwbaarheid aan te tonen;
4° wanneer het een opdracht betreft die onder de toepassing valt van titel 3 van de wet, en voor zover de aanbesteder tevens een aanbestedende overheid is, aan een aannemer, leverancier of dienstverlener die zich in een van de gevallen bevindt bedoeld in artikel 67 van de wet, tenzij in het geval waarbij de betreffende aannemer, leverancier of dienstverlener, overeenkomstig artikel 70 van de wet, ten aanzien van de aanbesteder aantoont toereikende maatregelen te hebben genomen om zijn betrouwbaarheid aan te tonen;
5° wanneer het een opdracht betreft die onder de toepassing valt van de wet defensie en veiligheid, aan een aannemer, leverancier of dienstverlener die zich in een van de gevallen bevindt bedoeld in van artikel 63 van het koninklijk besluit defensie en veiligheid.]1
Het is de opdrachtnemer bovendien verboden deze personen te laten deelnemen aan de leiding van of aan het toezicht op het geheel of een deel van de opdracht.
Elke inbreuk van dit verbod kan aanleiding geven tot de toepassing van een ambtshalve maatregel.
----------
(1)<KB 2017-06-22/01, art. 14, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-303342de4410c2021ee7d6a8 (context by lk-e071eb6f-aa48-4112-bd4a-ea72324bf43f)

```text
Art. 14.§ 1. Wanneer de opdracht een prijsherzieningsclausule bevat, bevat het onderaannemingscontract eveneens een herzieningsformule of wordt het onderaannemingscontract daartoe aangepast indien :
1° het bedrag van het onderaannemingscontract groter is dan 30.000 euro, of;
2° de tijdspanne tussen de datum waarop het onderaannemingscontract wordt gesloten en de aanvangsdatum van de uitvoering van het in onderaanneming gegeven gedeelte van de opdracht, meer dan negentig dagen bedraagt.
§ 2. De herzieningsformule van het onderaannemingscontract is gebaseerd op de referentiewaarden die gelden bij het sluiten van dat contract.
De [1 aanbesteder]1 draagt geen enkele verantwoordelijkheid voor de samenstelling van de herzieningsformule die in het onderaannemingscontract is vermeld.
§ 3. Zonder dat hieruit enig recht voor de onderaannemers ten aanzien van de [1 aanbesteder]1 kan ontstaan, kan deze laatste van de opdrachtnemer de overlegging vorderen van verklaringen waarin zijn onderaannemers bevestigen dat een prijsherziening overeenkomstig deze bepalingen wordt toegepast. Bij ontstentenis van een verklaring kan de opdrachtnemer een relevant uittreksel overleggen van het onderaannemingscontract waaruit blijkt dat voldaan is aan de verplichtingen inzake prijsherziening van de in onderaanneming gegeven opdrachten.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-bf0dde166c587516efb2c62b (context by lk-e071eb6f-aa48-4112-bd4a-ea72324bf43f)

```text
Art. 61.§ 1. Wanneer de opdracht met één enkele natuurlijke persoon is gesloten en zo die persoon overlijdt, geven de rechthebbenden binnen dertig dagen na het overlijden aan de [1 aanbesteder]1 schriftelijk kennis van het overlijden en van hun wil de opdracht al dan niet voort te zetten. De [1 aanbesteder]1 beschikt over een termijn van dertig dagen vanaf de datum van ontvangst van dit voorstel om kennis te geven van haar beslissing dat de opdracht al dan niet door de rechthebbenden mag worden voortgezet. Zo niet wordt de opdracht van rechtswege verbroken.
§ 2. Wanneer de opdracht met meerdere natuurlijke personen is gesloten en zo één of meer van die personen overlijden :
1° lichten de overlevenden de [1 aanbesteder]1 binnen dertig dagen na het overlijden schriftelijk in over het overlijden;
2° geven de rechthebbenden van de overledenen binnen dertig dagen na het overlijden schriftelijk kennis van het overlijden en van hun wil om de opdracht al dan niet voort te zetten.
De [1 aanbesteder]1 oordeelt op basis van een tegensprekelijk opgemaakte stand van de opdracht binnen de dertig dagen of de opdracht dient te worden verbroken of dat de overlevenden en/of de rechthebbenden van de overledenen in staat zijn deze overeenkomstig hun verbintenis voort te zetten.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-081bf695a782c16c38659bec (cited by lk-e071eb6f-aa48-4112-bd4a-ea72324bf43f)

```text
Art. 62.Onverminderd de toepassing van een ambtshalve maatregel, kan de [1 aanbesteder]1 de opdracht verbreken ingeval de opdrachtnemer zich bevindt in een situatie van :
1° [2 één van de uitsluitingsgronden als bedoeld in de artikelen 67 tot 69 van de wet, de artikelen 61 tot 63 van het koninklijk besluit klassieke sectoren, de artikelen 67 en 68 van het koninklijk besluit speciale sectoren of artikel 63 van het koninklijk besluit defensie en veiligheid, al naargelang, uitgezonderd in geval van toepassing van de wetgeving betreffende de continuïteit van de ondernemingen, alsook met uitzondering van de facultatieve uitsluitingsgrond omtrent belangenconflicten ;]2
2° onder bijstandstelling wegens verkwisting;
3° onbekwaamverklaring, voorlopige onderbewindstelling of onder voogdijstelling wegens zwakzinnigheid;
4° in observatiestelling of internering bij toepassing van de wetgeving betreffende de bescherming van de maatschappij;
5° [2 ...]2
[2 De in het eerste lid, 1°, bedoelde mogelijkheid tot verbreking is eveneens van toepassing wanneer de opdrachtnemer zich in een verplichte uitsluitingsgrond als bedoeld in artikel 67 van de wet bevond op het moment van de gunning, en derhalve uitgesloten had moeten worden. Deze mogelijkheid tot verbreking doet echter geen afbreuk aan de mogelijkheid voor de opdrachtnemer die zich in een situatie van uitsluiting bevindt, om te bewijzen dat de maatregelen die hij genomen heeft voldoende zijn om zijn betrouwbaarheid aan te tonen, ondanks de toepasselijke uitsluitingsgrond. Deze corrigerende maatregelen mogen nog in de loop van de in artikel 44, § 2, bedoelde termijn worden aangebracht door de opdrachtnemer.
De opdrachtnemer beschikt over de mogelijkheid om zich op het vlak van de sociale en fiscale schulden nog in regel te stellen, mogelijkheid waarvan in de loop van de uitvoering slechts één maal gebruik mag worden gemaakt.
De tweede en derde leden zijn niet van toepassing op de opdrachten die onder het toepassingsgebied vallen van de wet defensie en veiligheid.]2
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(2)<KB 2017-06-22/01, art. 29, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-a7080302f5b36cc869bd9aa0 (context by lk-e071eb6f-aa48-4112-bd4a-ea72324bf43f)

```text
Art. 62/1. [1 Onverminderd de toepassing van een ambtshalve maatregel, kan de aanbesteder de opdracht verbreken in onderstaande gevallen:
1° wanneer de opdracht wezenlijk is gewijzigd waardoor een nieuwe plaatsingsprocedure zou vereist geweest zijn op grond van de artikelen 37 tot 38/19;
2° wanneer de opdracht niet aan de opdrachtnemer had mogen worden gegund wegens een ernstige inbreuk op de verplichtingen uit hoofde van de Europese Verdragen, de wet en zijn uitvoeringsbesluiten, welke inbreuk door het Hof van Justitie van de Europese Unie als zodanig is aangemerkt in een procedure overeenkomstig artikel 258 van het Verdrag betreffende de Werking van de Europese Unie.]1
----------
(1)<Ingevoegd bij KB 2017-06-22/01, art. 30, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-054f1f2822c6c3e3c25aaf26 (context by lk-e071eb6f-aa48-4112-bd4a-ea72324bf43f, lk-5f917b49-347c-4195-aa2e-119a4caab27d, lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 2013011409
Naar boven
Naar boven
```

### procurement-execution-rules-2013 p-253c21c86a32dee3d737559c (cited by lk-e071eb6f-aa48-4112-bd4a-ea72324bf43f, lk-5f917b49-347c-4195-aa2e-119a4caab27d, lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd)

```text
Titel
2013021005
14 JANUARI 2013. - [Koninklijk besluit tot bepaling van de algemene uitvoeringsregels van de overheidsopdrachten] <KB 2017-06-22/01, art. 1, 004; Inwerkingtreding : 30-06-2017> (NOTA : Raadpleging van vroegere versies vanaf 14-02-2013 en tekstbijwerking tot 16-09-2024)
Bron: Kanselarij van de Eerste Minister
Publicatie: 14 februari 2013
Nummer: 2013021005
bladzijde: 8752
Dossiernummer: 2013-01-14/09
Inwerkingtreding : 1 juli 2013
Erratum :Publicatie van 26 maart 2013, nummer 2013021021, bladzijde 19216, Rechtzetting beeld van de officiële publicatie
7 gearchiveerde versies
35 uitvoeringbesluiten
```

### procurement-execution-rules-2013 p-a67d679f6949cce4d76cffbc (context by lk-e071eb6f-aa48-4112-bd4a-ea72324bf43f, lk-5f917b49-347c-4195-aa2e-119a4caab27d, lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepalingen
Omzetting
```

### procurement-execution-rules-2013 p-a1d3aed68ceddd1511203c79 (context by lk-5f917b49-347c-4195-aa2e-119a4caab27d)

```text
Art. 146.Indien de opdrachtdocumenten voor het geheel of voor een deel van de te verlenen diensten één of meer gedeeltelijke bestellingen voorschrijven, is de uitvoering van de opdracht afhankelijk van de betekening van elke bestelling.
[1 De uitvoering van de opdracht is eveneens afhankelijk van de betekening van de bestelling indien de [2 aanbesteder]2 zich in de opdrachtdocumenten het recht heeft voorbehouden om de bestellingen aan te passen aan zijn noden ingevolge de vermelding in de inventaris van een post volgens prijslijst.]1
----------
(1)<KB 2014-02-07/10, art. 78, 002; Inwerkingtreding : 03-03-2014>
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Uitvoeringstermijnen
```

### procurement-execution-rules-2013 p-74cb9c0b52ca19c382f9243c (cited by lk-5f917b49-347c-4195-aa2e-119a4caab27d)

```text
Art. 147. § 1. De uitvoeringstermijn wordt bepaald hetzij in werkdagen hetzij in dagen, -weken of -maanden of nog van datum tot datum.
Wanneer de uitvoeringstermijn in werkdagen is gesteld, worden als zodanig niet beschouwd :
1° de zaterdagen, zondagen en wettelijke feestdagen;
2° de betaalde jaarlijkse vakantiedagen en de inhaalrustdagen bepaald in een koninklijk besluit of in een bij koninklijk besluit algemeen bindend verklaarde collectieve arbeidsovereenkomst.
Wanneer de uitvoeringstermijn in dagen, -weken, of -maanden is vastgesteld, worden de sluitingsdagen voor de jaarlijkse vakanties in de onderneming van de dienstverlener niet meegeteld, tenzij de uitvoeringstermijn een gunningscriterium van de opdracht vormde.
§ 2. De uitvoeringstermijn vangt aan, al naargelang, ofwel op de dag volgend op de datum waarop de opdracht is gesloten, ofwel op de dag van de bestelling.
De uitvoeringstermijn omvat de tijd die nodig is voor de voorbereiding van de diensten, inzonderheid de eventuele voorafgaande technische keuringen.
Diensten met vaste hoeveelheden of minimaal te verlenen diensten
```

### procurement-execution-rules-2013 p-cde0f181825a017783f22ac3 (context by lk-5f917b49-347c-4195-aa2e-119a4caab27d)

```text
Art. 148.Indien de opdrachtdocumenten vaste of minimaal te verlenen diensten vaststellen, verkrijgt de dienstverlener door het louter sluiten van de overeenkomst, het recht die vaste of minimale hoeveelheden uit te voeren.
[1 ...]1
----------
(1)<KB 2014-02-07/10, art. 79, 002; Inwerkingtreding : 03-03-2014>
Modaliteiten inzake prestaties
```

### procurement-execution-rules-2013 p-c4d1b28b2b7abce02ecdf3bc (context by lk-02ede33f-ccb9-4c86-b1f0-e6ffc5486cd5)

```text
Art. 150.De diensten die het voorwerp van de opdracht uitmaken worden aan controles onderworpen teneinde vast te stellen of zij beantwoorden aan de voorschriften van de opdrachtdocumenten.
Indien de opdrachtdocumenten hierin voorzien, deelt de dienstverlener aan de [3 aanbesteder]3 bij [4 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]4 de datum mede waarop de diensten kunnen gecontroleerd worden.
[1 ...]1
----------
(1)<KB 2014-05-22/03, art. 17, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
(2)<KB 2014-05-22/03, art. 3, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
(3)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(4)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Wijzigingen aan de opdracht
```

### procurement-execution-rules-2013 p-25bb6a3e15f27d3a6791055e (cited by lk-02ede33f-ccb9-4c86-b1f0-e6ffc5486cd5)

```text
Art. 151.§ 1. Elk bevel tot wijziging van de opdracht wordt schriftelijk gegeven. Wordt nochtans met een geschreven bevel gelijkgesteld, het mondeling bevel waarvan de dienstverlener binnen de achtenveertig uur bij [4 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]4 aan de leidend ambtenaar melding heeft gemaakt en dat door de [3 aanbesteder]3 niet is weerlegd binnen de drie werkdagen vanaf de ontvangst van bedoelde brief.
De bevelen duiden de wijzigingen aan die aan de oorspronkelijke bepalingen van de opdracht dienen te worden aangebracht.
§ 2. De onvoorziene diensten die de dienstverlener moet uitvoeren, de voorziene diensten die wegvallen en alle andere wijzigingen worden berekend tegen de eenheidsprijzen van de offerte of, als er geen zijn bepaald, tegen overeen te komen eenheidsprijzen.
§ 3. Elke wijziging van de opdrachtprijs gebeurt in overleg tussen de partijen op basis van een voorstel dat door de dienstverlener bij [4 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]4 wordt ingediend binnen een termijn van dertig dagen vanaf de datum waarop de wijzigingsbevelen geldig zijn gegeven.
Als geen akkoord wordt bereikt over de nieuwe eenheidsprijzen, stelt de [3 aanbesteder]3 ze ambtshalve vast, met behoud van alle rechten van de dienstverlener.
De dienstverlener is verplicht om de diensten zonder onderbreking voort te zetten, ondanks de betwistingen waartoe het vaststellen van nieuwe prijzen aanleiding kan geven.
§ 4. In geval van bijkomende diensten of wijzigingen aan de voorziene diensten, vermeldt het geschreven bevel, de verrekening of de bijakte :
1° ofwel de verlenging van de uitvoeringstermijn op grond van de verhoging van het bedrag van de opdracht en van de aard van de wijzigingen en de bijkomende diensten;
2° ofwel de uitsluiting van iedere verlenging van de termijn.
§ 5. [1 Bij vaste of minimale te verlenen diensten en wanneer de wijzigingen die worden bevolen door de [3 aanbesteder]3 leiden tot één of meer verrekeningen, waarvan het geheel een vermindering van de vaste of minimale hoeveelheden veroorzaakt, heeft de dienstverlener recht op een forfaitaire vergoeding van tien percent van deze vermindering, ongeacht het uiteindelijke bedrag van de opdracht.]1
----------
(1)<KB 2014-02-07/10, art. 81, 002; Inwerkingtreding : 03-03-2014>
(2)<KB 2014-05-22/03, art. 3, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
(3)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(4)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Aansprakelijkheid van de dienstverlener
```

### procurement-execution-rules-2013 p-6b2495e4770a37a2bfa81cbd (context by lk-02ede33f-ccb9-4c86-b1f0-e6ffc5486cd5, lk-65cd6283-555b-46cd-b677-de17c898981d)

```text
Art. 152. De dienstverlener draagt de volle aansprakelijkheid voor de fouten en nalatigheden die in de verleende diensten voorkomen, inzonderheid in de studies, de berekeningen, de plannen of in alle andere ter uitvoering van de opdracht door hem voorgelegde stukken.
In de architectuur- en ingenieursopdrachten loopt de aansprakelijkheid bedoeld in de artikelen 1792 en 2270 van het Burgerlijk Wetboek vanaf de voorlopige oplevering van het geheel van de werken waarop de studieopdracht van de dienstverlener slaat.
```

### procurement-execution-rules-2013 p-71a4e78024c2ddb7e704d21d (cited by lk-65cd6283-555b-46cd-b677-de17c898981d, lk-28388bba-2953-4dc7-b656-8c16251850da)

```text
Art. 153.De diensten die niet beantwoorden aan de bepalingen en de voorwaarden van de opdracht of niet werden verleend overeenkomstig de regels van de kunst, dienen door de dienstverlener te worden herbegonnen. Zo niet geschiedt dit door het nemen van een ambtshalve maatregel door de [1 aanbesteder]1 op kosten en risico's van de dienstverlener, via een van de middelen van optreden vermeld in artikel 155. De dienstverlener stelt zich bovendien bloot aan boetes en straffen wegens niet-naleving van de bepalingen en voorwaarden van de opdracht.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Vertragingsboetes
```

### procurement-execution-rules-2013 p-c42aceffc9c7a63c965f8722 (cited by lk-65cd6283-555b-46cd-b677-de17c898981d, lk-28388bba-2953-4dc7-b656-8c16251850da)

```text
Art. 154.De boetes wegens laattijdige uitvoering worden berekend naar rato van 0,1 percent per dag vertraging, met een maximum van zevenenhalve percent, van de waarde van alle of van een deel van de diensten waarvan de uitvoering met dezelfde vertraging gebeurde. In voorkomend geval vermelden de opdrachtdocumenten de berekeningsbasis van de boetes.
Wanneer de uitvoeringstermijn een gunningscriterium van de opdracht vormt, bepalen de opdrachtdocumenten de berekeningswijze van de vertragingsboetes voor de diensten die met dezelfde vertraging gebeurd zijn. De opdrachtdocumenten kunnen in dat geval het bovengenoemde percentage verhogen tot maximum tien procent. Dit percentage wordt vastgesteld in verhouding tot de relatieve belangrijkheid van het gunningscriterium betreffende de uitvoeringstermijn. Is de berekeningswijze niet vermeld in de opdrachtdocumenten, dan is die van het eerste lid van toepassing.
De waarde van de diensten wordt berekend op grond van het oorspronkelijke opdrachtbedrag, rekening houdend met de aangebrachte wijzigingen maar niet met de [1 prijsherzieningen bedoeld in artikel 38/7, § 2]1, en met de kortingen wegens minderwaarde bedoeld in artikel 71 van dit besluit.
Worden niet aangerekend de boetes wegens laattijdige uitvoering waarvan het totaal bedrag geen vijfenzeventig euro per opdracht bereikt.
Indien de opdracht uit verschillende delen of fasen bestaat, ieder met een eigen uitvoeringstermijn en een eigen bedrag, wordt voor de toepassing van de boetes elk van de onderdelen met een afzonderlijke opdracht gelijkgesteld.
Indien de opdracht niet uit delen of fasen in de zin van het vijfde lid bestaat, doch de opdrachtdocumenten dat gedeeltelijke uitvoeringstermijnen bepalen zonder deze daarom als bindend aan te wijzen, moeten deze termijnen als loutere vooruitzichten worden beschouwd voor de uitvoering van de opdracht en wordt, voor de toepassing van de boetes alleen de eindtermijn in aanmerking genomen. Indien de opdrachtdocumenten daarentegen vermelden dat de gedeeltelijke uitvoeringstermijnen dwingend zijn, dan wordt het niet in acht nemen ervan bestraft door speciale in de opdrachtdocumenten daartoe voorziene boetes of, indien geen dergelijke bepaling voorkomt, door boetes die overeenkomstig de bepaling in het eerste lid berekend worden.
----------
(1)<KB 2017-06-22/01, art. 46, 004; Inwerkingtreding : 30-06-2017>
Ambtshalve maatregelen
```

### procurement-execution-rules-2013 p-b7728f4caaf9233b74c91698 (cited by lk-65cd6283-555b-46cd-b677-de17c898981d, lk-28388bba-2953-4dc7-b656-8c16251850da)

```text
Art. 155.§ 1. Wanneer wordt overgegaan tot ambtshalve maatregelen in de vorm van uitvoering in eigen beheer of van opdracht voor rekening, worden de extra kosten uitsluitend berekend op de diensten die de in gebreke gebleven dienstverlener gehouden was uit te voeren en die werkelijk werden besteld bij de nieuwe dienstverlener of uitgevoerd in eigen beheer. Er wordt evenwel geen rekening gehouden met de [1 prijsherzieningen bedoeld in artikel 38/7, § 2]1, noch met de kortingen wegens minderwaarde bedoeld in artikel 71 van dit besluit, die de prijzen van de in gebreke gebleven dienstverlener of van de nieuwe dienstverlener hadden kunnen wijzigen. De prijzen die voor de berekening van de extra kosten in aanmerking komen, worden desgevallend verhoogd met de belasting over de toegevoegde waarde.
De boetes wegens laattijdige uitvoering blijven lopen ten laste van de in gebreke gestelde dienstverlener tot de werkelijke datum van uitvoering van de diensten en, in geval van opdracht voor rekening, uiterlijk tot het verstrijken van de termijn voor de uitvoering van ambtswege.
§ 2. De diensten die worden uitgevoerd voor rekening worden gekeurd en opgeleverd volgens de voorschriften van de oorspronkelijke opdracht.
Aan de dienstverlener die in gebreke is gesteld wordt behoorlijk kennis gegeven van de plaats waar en van de datum waarop de proeven zullen worden verricht. Hij mag er bij aanwezig zijn of er zich laten vertegenwoordigen, tenzij de nieuwe dienstverlener zich hiertegen verzet wanneer de keuringsverrichtingen in diens instellingen moeten plaatsvinden. In dit geval kan de in gebreke gestelde dienstverlener de mededeling van het resultaat van de het nazicht en de keuring eisen.
§ 3. De in gebreke gestelde dienstverlener draagt eveneens de kosten voor het plaatsen van de opdracht voor rekening. Ongeacht de voor de opdracht gebruikte gunningswijze, worden deze kosten op één percent van de oorspronkelijke aannemingssom van deze opdracht bepaald, met een maximum van vijftien duizend euro.
----------
(1)<KB 2017-06-22/01, art. 47, 004; Inwerkingtreding : 30-06-2017>
Oplevering van de opdracht
```

### procurement-execution-rules-2013 p-2f8a6662101a1606299bc905 (context by lk-65cd6283-555b-46cd-b677-de17c898981d, lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd)

```text
Art. 156.[1 Wanneer de volledige of gedeeltelijke beëindiging van de diensten werd vastgesteld overeenkomstig de regels van de opdrachtdocumenten en de aanbesteder in het bezit werd gesteld van de lijst van gepresteerde diensten of van de factuur, gaat hij over tot het nazicht en stelt hij de formaliteiten betreffende de oplevering, waarna hij de dienstverlener in kennis stelt van de resultaten hiervan. Het nazicht vindt in elk geval plaats binnen de behandelingstermijn bedoeld in artikel 160, eerste lid.
Wanneer de diensten beëindigd worden vóór of na deze datum, stelt de dienstverlener de leidend ambtenaar hiervan per aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt in kennis en vraagt hem tot de oplevering over te gaan.]1
----------
(1)<KB 2024-08-12/15, art. 13, 008; Inwerkingtreding : 01-01-2025>
```

### procurement-execution-rules-2013 p-e1d37975438d494a64903b0d (context by lk-65cd6283-555b-46cd-b677-de17c898981d, lk-4cd8d65e-70ee-4bb4-a8fd-880504c31a21)

```text
Art. 43.§ 1. Ongeacht of er in een voorafgaande keuring is voorzien, kan voor de in de opdrachtdocumenten gespecifieerde categorieën van prestaties een keuring a posteriori worden verricht na de uitvoering van deze prestaties.
Deze keuringen en het nemen van stalen geschieden op tegenspraak overeenkomstig de voorschriften van de opdrachtdocumenten die de draagwijdte ervan nader bepalen.
§ 2. De [1 aanbesteder]1 deelt de resultaten van de keuring mee binnen de volgende termijnen na de uitvoering ervan :
1° dertig dagen;
2° zestig dagen indien de keuringsformaliteiten in een laboratorium plaatsvinden.
De opdrachtdocumenten kunnen evenwel kortere termijnen bepalen.
§ 3. Voor de prestaties die aan een a posteriori uitgevoerde keuring onderworpen zijn, wordt :
1° hetzij in een specifieke aanvullende borgtocht voorzien;
2° hetzij op de betalingen van die prestaties een inhouding verricht totdat de resultaten van de keuring bekend zijn.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Afdeling 7. - Actiemiddelen van de [1 aanbesteder]1
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
In gebreke blijven en sancties
```

### procurement-execution-rules-2013 p-dc37f398313443a9e9d179f2 (cited by lk-65cd6283-555b-46cd-b677-de17c898981d)

```text
Art. 44.§ 1. De opdrachtnemer wordt voor de uitvoering van de opdracht geacht in gebreke te zijn :
1° wanneer de prestaties niet uitgevoerd worden volgens de voorschriften bepaald in de opdrachtdocumenten;
2° ongeacht het ogenblik, wanneer de prestaties niet zodanig vorderen dat zij op de vastgestelde data volledig kunnen worden voltooid;
3° wanneer hij de geldig gegeven schriftelijke bevelen van de [2 aanbesteder]2 niet naleeft.
§ 2. [4 Al de tekortkomingen op de bepalingen van de opdracht, daarin begrepen het niet-naleven van de bevelen van de aanbesteder, worden in een proces-verbaal vastgesteld, waarvan onmiddellijk een afschrift aan de opdrachtnemer wordt verzonden bij aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt.
De opdrachtnemer dient zonder ver wijl zijn tekortkomingen te her stellen. Hij kan aan de aanbesteder zijn verweer middelen doen gelden bij aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt. Dit verweer moet hij verzenden binnen de vijftien dagen volgend op de datum van verzending van het proces-verbaal. Zijn stil zwijgen na die termijn geldt als een erkenning van de vastgestelde feiten.
Indien de aanbesteder, overeenkomstig artikel 49/1 van het Sociaal Strafwetboek, ervan in kennis is gesteld dat de opdrachtnemer of een onderaannemer in de onderaannemingsketen, op welke plaats en voor welk aandeel deze laatste ook tussenkomt, op zwaarwichtige wijze tekort is geschoten in zijn verplichting om zijn werknemers tijdig het loon te betalen waarop deze recht hebben, wordt de in het tweede lid bedoelde verweertermijn van vijftien dagen teruggebracht tot een door de aanbesteder te bepalen termijn. Hetzelfde geldt wanneer de aanbesteder vaststelt of er kennis van heeft dat de opdrachtnemer of een onderaannemer in de onderaannemingsketen, op welke plaats en voor welk aandeel deze laatste ook tussenkomt, één of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. De ingekorte termijn mag evenwel niet korter zijn dan vijf werkdagen indien het een zwaarwichtige tekortkoming op het vlak van de uitbetaling van het loon betreft, en twee werkdagen indien het de tewerkstelling van illegaal verblijvende onderdanen van derde landen betreft.]4
§ 3. Wanneer in hoofde van de opdrachtnemer tekortkomingen worden vastgesteld, stelt hij zich bloot aan sancties door toepassing van één of meer van de maatregelen bepaald in de artikelen 45 tot 49, 85 tot 88, 123, 124, 154 en 155.
----------
(1)<KB 2014-05-22/03, art. 3, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(4)<KB 2017-06-22/01, art. 23, 004; Inwerkingtreding : 30-06-2017>
Straffen
```

### procurement-execution-rules-2013 p-5344b71735999c5cb7bc0646 (context by lk-65cd6283-555b-46cd-b677-de17c898981d)

```text
Art. 45.§ 1. De opdrachtdocumenten kunnen voorzien in de toepassing van een bijzondere straf voor elke gebrekkige uitvoering.
§ 2. Elke gebrekkige uitvoering waarvoor niet in een bijzondere straf is voorzien, geeft aanleiding tot een algemene straf die :
1° eenmalig is en 0,07 procent bedraagt van [4 het oorspronkelijke opdrachtbedrag]4 met een minimum van veertig euro en een maximum van vierhonderd euro, of
2° dagelijks is en 0,02 procent bedraagt van [4 het oorspronkelijke opdrachtbedrag]4 met een minimum van twintig euro en een maximum van tweehonderd euro, wanneer de gebrekkige uitvoering onmiddellijk ongedaan moet worden gemaakt.
Deze straf wordt toegepast vanaf de derde dag na de datum van afgifte van de [3 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]3 vermeld in artikel 44, § 2, tot en met de dag waarop aan de gebrekkige uitvoering een einde werd gesteld door toedoen van de opdrachtnemer of van de [2 aanbesteder]2 zelf.
§ 3. De paragrafen 1 en 2 zijn van toepassing wanneer geen enkele rechtvaardiging werd aanvaard of wanneer deze rechtvaardiging niet binnen de termijn vereist door artikel 44, § 2, werd verstrekt.
----------
(1)<KB 2014-05-22/03, art. 3, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(4)<KB 2018-04-15/01, art. 8, 005; Inwerkingtreding : 28-04-2018>
Vertragingsboetes
```

### procurement-execution-rules-2013 p-2ac228f5e0746d564f9bc57d (cited by lk-65cd6283-555b-46cd-b677-de17c898981d, lk-28388bba-2953-4dc7-b656-8c16251850da)

```text
Art. 46/1. [1 De belasting over de toegevoegde waarde wordt niet in aanmerking genomen in de berekeningsbasis van de in artikel 45 bedoelde bijzondere of algemene straf, en evenmin in de berekeningsbasis van de in artikel 46 bedoelde vertragingsboetes.]1
----------
(1)<Ingevoegd bij KB 2017-06-22/01, art. 24, 004; Inwerkingtreding : 30-06-2017>
Ambtshalve maatregelen
```

### procurement-execution-rules-2013 p-5de9f996cbb94918fbf3c5b1 (cited by lk-65cd6283-555b-46cd-b677-de17c898981d, lk-28388bba-2953-4dc7-b656-8c16251850da)

```text
Art. 47.§ 1. Wanneer de opdrachtnemer, na het verstrijken van de in artikel 44, § 2, gestelde termijn om zijn verweermiddelen te doen gelden, inactief is gebleven of middelen heeft aangevoerd die door de [2 aanbesteder]2 als niet gerechtvaardigd worden beoordeeld, kan deze laatste de ambtshalve maatregelen vermeld in paragraaf 2 treffen.
De [2 aanbesteder]2 mag de ambtshalve maatregelen nochtans treffen zonder het verstrijken van de termijn bedoeld in artikel 44, § 2, af te wachten wanneer de opdrachtnemer op voorhand expliciet de vastgestelde tekortkomingen heeft toegegeven.
§ 2. De ambtshalve maatregelen zijn :
1° het eenzijdig verbreken van de opdracht, in welk geval de [4 aanbesteder, behoudens in het in artikel 49, eerste lid, 1°, bedoelde geval, van rechtswege]4 het geheel van de borgtocht als forfaitaire schadevergoeding verwerft of bij gebrek aan borgstelling een equivalent bedrag. Deze maatregel sluit de toepassing uit van iedere vertragingsboete op het deel waarop de verbreking slaat;
2° de uitvoering in eigen beheer van het geheel of van een deel van de niet-uitgevoerde opdracht;
3° het sluiten van één of meerdere opdrachten voor rekening met één of meerdere derden voor het geheel of een deel van de nog uit te voeren opdracht.
De maatregelen onder het eerste lid, 2° en 3°, worden getroffen op kosten en risico van de in gebreke gebleven opdrachtnemer. Nochtans vallen de vertragingsboetes en straffen die bij de uitvoering van een opdracht voor rekening worden toegepast, ten laste van de nieuwe opdrachtnemer.
§ 3. De beslissing van de [2 aanbesteder]2 om tot de gekozen ambtshalve maatregel over te gaan, wordt bij [3 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]3 aan de in gebreke gebleven opdrachtnemer bekendgemaakt.
Vanaf deze kennisgeving mag de in gebreke gebleven opdrachtnemer niet meer tussenkomen in de uitvoering van het gedeelte van de opdracht onderworpen aan de ambtshalve maatregel.
Wanneer tot het sluiten van een overeenkomst voor rekening wordt overgegaan, wordt een exemplaar van de opdrachtdocumenten aangaande de te sluiten opdracht, bij [3 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]3 aan de in gebreke gebleven opdrachtnemer verzonden.
§ 4. Wanneer de prijs van de uitvoering in eigen beheer of deze van de nieuwe overeenkomst, welke voor rekening werd gesloten, hoger is dan die van de oorspronkelijke opdracht, draagt de in gebreke gebleven opdrachtnemer de meerkosten. In het tegenovergestelde geval komt het verschil ten goede aan de [2 aanbesteder]2.
----------
(1)<KB 2014-05-22/03, art. 3, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(4)<KB 2017-06-22/01, art. 25, 004; Inwerkingtreding : 30-06-2017>
Overige sancties
```

### procurement-execution-rules-2013 p-250313752ad50898308f827e (context by lk-65cd6283-555b-46cd-b677-de17c898981d)

```text
Art. 48.[1 Onverminderd de in artikel 70 van de wet bedoelde mogelijkheid om corrigerende maatregelen te laten gelden en de in dit besluit bedoelde sancties, kan de in gebreke gebleven opdrachtnemer door de aanbesteder voor een periode van drie jaar van deelname aan haar opdrachten worden uitgesloten, meer bepaald wanneer hij blijk heeft gegeven van een aanzienlijke of voortdurende tekortkoming bij de toepassing van een wezenlijk voorschrift in de loop van de uitvoering van de opdracht, dan wel wanneer de opdrachtnemer de bepalingen van artikel 5, § 1, tweede lid, van de wet of van artikel 10 van de wet defensie en veiligheid, al naargelang, niet heeft geëerbiedigd.
De betrokkene wordt vooraf gehoord om zich te verdedigen en de gemotiveerde beslissing wordt hem betekend.
In de schorsingsbeslissing moet verwezen worden naar het onderhavig artikel.
De periode van uitsluiting bedraagt drie jaar. Voor de berekening van de termijn van drie jaar is artikel 69, tweede lid, van de wet van toepassing.
De in onderhavige bepaling vermelde sanctie is van toepassing onverminderd de in artikel 19 van de wet van 20 maart 1991 houdende regeling van de erkenning van aannemers van werken bedoelde sancties. De in onderhavige bepaling vermelde sanctie moet aanzien worden als een "vergelijkbare sanctie" in de zin van artikel 69, tweede lid, 7°, van de wet.]1
----------
(1)<KB 2017-06-22/01, art. 26, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-79ed2856a266ed4661965719 (context by lk-28388bba-2953-4dc7-b656-8c16251850da)

```text
Art. 46.De vertragingsboetes zijn onafhankelijk van de in artikel 45 bedoelde straffen. Zij zijn eisbaar zonder ingebrekestelling door het eenvoudig verstrijken van de uitvoeringstermijn zonder opstelling van een proces-verbaal en worden van rechtswege toegepast voor het totaal aantal dagen vertraging.
Onverminderd de toepassing van de vertragingsboetes, vrijwaart de opdrachtnemer de [1 aanbesteder]1 in voorkomend geval tegen elke schadevergoeding die deze aan derden verschuldigd is op grond van zijn vertraging in de uitvoering van de opdracht.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-5b0d549d9254dd0a6e03fb17 (context by lk-28388bba-2953-4dc7-b656-8c16251850da)

```text
Art. 49.[1 Wanneer de opdrachtnemer, na het verstrijken van de in artikel 44, § 2, gestelde termijn om zijn verweermiddelen te doen gelden, geen middelen heeft aangevoerd of middelen heeft aangevoerd die door de aanbesteder als niet gerechtvaardigd worden beoordeeld, treft deze laatste één of meer van de volgende maatregelen, indien hij op eender welk ogenblik vaststelt dat de opdrachtnemer de bepa lingen van artikel 5, tweede lid, van de wet of van artikel 10 van de wet defensie en veiligheid, al naargelang, niet heeft geëerbiedigd:
1° de toepassing van een ambtshalve maatregel. In geval van eenzijdige verbreking van de opdracht door de aanbesteder, brengt dit niet met zich mee dat deze laatste het geheel van de borgtocht als forfaitaire schadevergoeding verwerft of bij gebrek aan borgstelling een equivalent bedrag;
2° indien het een aannemer van werken betreft, een voorstel tot sanctie bij toepassing van artikel 19 van de wet van 21 maart 1991 houdende regeling van de erkenning van aannemers van werken;
3° de in artikel 48 bedoelde beslissing tot uitsluiting.
Wanneer de aanbesteder op grond van het onderhavige artikel een maatregel neemt, deelt deze dit onverwijld mee aan de auditeur-generaal van de Belgische Mededingings autoriteit. De melding bevat een omschrijving van de betreffende opdracht, een kopij van de voornaamste stukken en een verwijzing naar het onderhavige artikel.]1
----------
(1)<KB 2017-06-22/01, art. 27, 004; Inwerkingtreding : 30-06-2017>
Teruggave vertragingsboetes en straffen
```

### procurement-execution-rules-2013 p-74f4dacf3cbe99cea51b5afe (cited by lk-28388bba-2953-4dc7-b656-8c16251850da)

```text
Art. 50.§ 1. De opdrachtnemer verkrijgt de teruggave van opgelegde vertragingsboetes :
1° geheel of gedeeltelijk wanneer hij bewijst dat de vertraging geheel of gedeeltelijk te wijten is, hetzij aan de [2 aanbesteder]2, hetzij [3 aan de bij artikel 38/9, § 1, bedoelde omstandigheden]3 voor zover deze zich hebben voorgedaan vóór het verstrijken van de contractuele termijnen, in welke gevallen vanaf de datum waarop de betrokken betaling diende te geschieden, op de teruggegeven boetes van rechtswege een intrest dient uitbetaald te worden tegen de rentevoet bepaald in artikel 69;
2° gedeeltelijk, wanneer er een wanverhouding is tussen de boetes en het geringe belang van de te laat uitgevoerde prestaties. Deze wanverhouding wordt geacht te bestaan wanneer de waarde van de niet-uitgevoerde prestaties geen vijf percent bereikt van het totaal bedrag van de opdracht, voor zover de uitgevoerde [1 prestaties]1 evenwel normaal kunnen worden gebruikt en de opdrachtnemer alles in het werk heeft gesteld om de laattijdige prestaties binnen de kortste tijd te beëindigen.
§ 2. [3 De in artikel 38/15 bedoelde indieningsvoorwaarden zijn van toepassing]3 op de feiten en omstandigheden die ingeroepen worden bij de aanvragen tot teruggave van de bij § 1, 1°, bedoelde vertragingsboetes.
§ 3. Op straffe van verval wordt elke aanvraag tot teruggave van boetes schriftelijk ingediend, uiterlijk negentig dagen te rekenen vanaf :
1° de enige betaling of de betaling die voor saldo werd aangegeven, wat de opdrachten voor werken betreft;
2° de betaling van de factuur waarop de boetes werden ingehouden wat de opdrachten voor leveringen en voor diensten betreft.
----------
(1)<KB 2014-02-07/10, art. 70, 002; Inwerkingtreding : 03-03-2014>
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 28, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-2c637bd9a99e2b743ead9cc5 (context by lk-28388bba-2953-4dc7-b656-8c16251850da)

```text
Art. 51. De opdrachtnemer verkrijgt de gedeeltelijke teruggave van de straffen in geval van een wanverhouding tussen het bedrag van de toegepaste straffen en de omvang van de gebrekkige uitvoering.
Deze teruggave is afhankelijk van de voorwaarde dat de opdrachtnemer alles in het werk heeft gesteld om de gebrekkige uitvoering zo vlug mogelijk te verhelpen.
Op straffe van verval wordt elke aanvraag tot teruggave van de straffen schriftelijk ingediend, binnen de termijnen bepaald in artikel 50, § 3.
Afdeling 8.
<Opgeheven bij KB 2017-06-22/01, art. 46, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-da70ac94711832271e868e02 (cited by lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd)

```text
Art. 157.[1 Behoudens andersluidende bepaling in de opdrachtdocumenten is de in artikel 156 bedoelde oplevering definitief.]1
----------
(1)<KB 2014-05-22/03, art. 19, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
Vrijgave van de borgtocht
```

### procurement-execution-rules-2013 p-c26f44fcd0365f84ef34456b (cited by lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd)

```text
Art. 158. Behoudens andersluidende bepaling in de opdrachtdocumenten kan de borgtocht ineens na de oplevering van de gezamenlijke diensten worden vrijgegeven.
Opdrachtprijs bij vertraging van de uitvoering
```

### procurement-execution-rules-2013 p-331119b4c763d37c1ad1606e (context by lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd, lk-f5e54d43-dbcb-40fd-afbd-ca420f59cb62)

```text
Art. 159.De prijs van de prestaties die tijdens een aan de dienstverlener te wijten periode van vertraging worden uitgevoerd, wordt op grond van de voor de [1 aanbesteder]1 meest voordelige berekeningsmethode als volgt vastgesteld :
1° hetzij door aan de samenstellende factoren van de prijzen, die contractueel voor herziening zijn aangeduid, de waarden toe te kennen die gedurende de beschouwde periode van vertraging toepasselijk waren;
2° hetzij door aan elk van die factoren een gemiddelde waarde (E) toe te kennen welke door volgende formule wordt bepaald :
(Formule niet opgenomen om technische redenen, zie B.St. van 14-02-2013, p. 8857)
waarin :
e1, e2,... en, de opeenvolgende waarden van de beschouwde factor gedurende de contractuele termijn, eventueel verlengd in de mate waarin de vertraging niet aan de opdrachtnemer te wijten was;
t1, t2,.. tn, de met deze waarde overeenstemmende tijdsduur, uitgedrukt in maanden van dertig dagen. Een deel van een maand en de duur van de schorsingen in de uitvoering van de opdracht komen niet in aanmerking.
De waarde van E wordt tot op het tweede decimale cijfer berekend.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Betalingen
```

### procurement-execution-rules-2013 p-c47c54acaac189ebdb465ee6 (context by lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd)

```text
Art. 32.Behoudens andersluidende bepaling in de opdrachtdocumenten, indien de opdracht één of meer verlengingen omvat [1 als bedoeld in artikel 57, tweede lid, van de wet]1 of in artikel 33, § 2, van de wet defensie en veiligheid, al naargelang, wordt de borgtocht die voor de oorspronkelijke opdracht werd gesteld, van rechtswege overgedragen op de verlengde opdracht.
Het bedrag ervan kan eventueel worden aangepast overeenkomstig artikel 28.
----------
(1)<KB 2018-04-15/01, art. 10, 005; Inwerkingtreding : 28-04-2018>
Vrijgave van de borgtocht
```

### procurement-execution-rules-2013 p-15d3b25029a75c6db3342d78 (cited by lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd)

```text
Art. 33.[2 Indien de aanbesteder de voorlopige en/of definitieve oplevering aanvaardt, wordt de borgtocht voor de helft of volledig vrijgegeven overeenkomstig de artikelen 93, 133, 144 en 158, zelfs indien de opdrachtnemer geen verzoek in die zin heeft ingediend.]2
In de mate dat de borgtocht kan worden vrijgegeven, verleent de [1 aanbesteder]1, [2 binnen vijftien dagen na de voorlopige en/of definitieve oplevering]2, handlichting aan de Deposito- en Consignatiekas, aan de openbare instelling die een gelijkaardige functie vervult, aan de kredietinstelling of aan de verzekeringsonderneming, al naargelang. Na deze termijn heeft de opdrachtnemer recht op de betaling :
1° hetzij van een intrest, die in geval van storting in speciën of publieke fondsen, overeenkomstig artikel 69, § 1, wordt berekend op de neergelegde bedragen, eventueel verminderd met de gestorte intrest door de Deposito- en Consignatiekas of door een openbare instelling die een gelijkaardige functie vervult. De aanvraag tot teruggave van de borgtocht geldt in dat geval als schuldvordering voor de betaling van deze intrest;
2° hetzij van de gemaakte kosten voor het behoud van de borgstelling, in geval van collectieve borgstelling of van een waarborg toegestaan door een kredietinstelling of een verzekeringsonderneming.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(2)<KB 2023-09-04/06, art. 2, 006; Inwerkingtreding : 01-11-2023>
```

### procurement-execution-rules-2013 p-b6d2ee892029821a5abe586c (context by lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd)

```text
Art. 33/1. [1 In het afzonderlijk elektronisch formulier dat daartoe opgemaakt wordt door de Federale Overheidsdienst Beleid en Ondersteuning, vullen aanbesteders de velden betreffende de borgtocht in. Dit formulier moet ingevuld worden naar aanleiding van de in de artikelen 62, eerste lid, en 143, § 1, eerste lid, van de wet bedoelde aankondiging van gegunde opdracht, dan wel naar aanleiding van de in de artikelen 62, tweede lid, en 143, § 1, tweede lid, van de wet bedoelde vereenvoudigde aankondiging van gegunde opdracht.
De aanbesteders geven in het elektronisch formulier aan of een borgtocht vereist is en vermelden het bedrag hiervan.]1
----------
(1)<Ingevoegd bij KB 2023-09-04/06, art. 3, 006; Inwerkingtreding : 01-11-2023>
Afdeling 4. - Opdrachtdocumenten
Conforme uitvoering
```

### procurement-execution-rules-2013 p-a4478b77541cf4ed08354d09 (context by lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd)

```text
Art. 24.§ 1. De opdrachtnemer sluit de verzekeringen die zijn aansprakelijkheid inzake arbeidsongevallen dekken, alsook zijn burgerlijke aansprakelijkheid ten aanzien van derden bij de uitvoering van de opdracht.
De opdrachtnemer sluit ook alle andere verzekeringen die opgelegd zijn door de opdrachtdocumenten.
§ 2. Binnen een termijn van dertig dagen na het sluiten van de opdracht toont de opdrachtnemer aan dat hij deze verzekeringscontracten is aangegaan, aan de hand van een attest waaruit de door de opdrachtdocumenten vereiste omvang van de gewaarborgde aansprakelijkheid blijkt.
Op elk ogenblik tijdens de uitvoering van de opdracht legt de opdrachtnemer dit attest over, binnen een termijn van vijftien dagen na ontvangst van het verzoek van de [1 aanbesteder]1.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Borgtocht - Toepassingsgebied en bedrag
```

### procurement-execution-rules-2013 p-9ca93f640e61b6bc56d8c66e (cited by lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd)

```text
Art. 25.[1 § 1. De borgtocht bedraagt vijf procent van de waarde van de opdracht. De aanbesteder kan echter beslissen om geen borgtocht te vragen of een lager percentage vaststellen. Indien hij beslist om geen borgtocht te vragen of een lager percentage vaststelt, neemt de aanbesteder een bepaling in die zin op in de opdrachtdocumenten.
§ 2. Voor opdrachten voor leveringen en diensten die geen totale prijs vermelden en behoudens andersluidende bepaling in de opdrachtdocumenten, stemt het bedrag dat vervolgens vermenigvuldigd moet worden met het in de eerste paragraaf bedoelde percentage, overeen met het geraamde maandelijkse bedrag van de opdracht vermenigvuldigd met zes.
§ 3. Voor raamovereenkomsten wordt de borgtocht, in voorkomend geval, gesteld per opdracht gebaseerd op de raamovereenkomst, overeenkomstig de paragrafen 1 en 2.
In afwijking van het eerste lid kan de aanbesteder, in geval van een raamovereenkomst met één opdrachtnemer, in de opdrachtdocumenten een globale borgstelling voorzien voor de raamovereenkomst. De globale borgtocht wordt vastgesteld op drie procent van het geraamde bedrag van de raamovereenkomst. De aanbesteder kan echter een lager percentage vaststellen. In dat geval neemt hij een bepaling in die zin op in de opdrachtdocumenten.
§ 4. Voor opdrachten in gedeelten wordt de borgtocht, wanneer die verplicht is, gesteld per uit te voeren gedeelte.
§ 5. De aldus bekomen bedragen worden naar het hogere tiental in euro afgerond. Ook de aanvullende bedragen in speciën van de gedeeltelijk in publieke fondsen gestelde borgtocht, alsmede de gedeeltelijke terugbetalingen overeenkomstig de voorwaarden van de opdracht, worden aldus afgerond.
§ 6. De aanbesteder mag geen borgtocht eisen voor overheidsopdrachten en raamovereenkomsten waarvan het gunningsbedrag lager is dan 50.000 euro.
§ 7. De artikelen 26 tot 33 zijn slechts van toepassing voor zover krachtens dit artikel een borgtocht wordt gesteld.]1
----------
(1)<KB 2023-09-04/06, art. 1, 006; Inwerkingtreding : 01-11-2023>
Aard van de borgtocht
```

### procurement-execution-rules-2013 p-9e69923ad6181b2140023f09 (context by lk-1edf4a87-32b4-4f8b-8ccc-2f1aa75c3bcd)

```text
Art. 26. § 1 . Overeenkomstig de wets- en reglementsbepalingen ter zake kan de borgtocht op één van de volgende wijzen worden gesteld :
1° in speciën;
2° in publieke fondsen;
3° in de vorm van een gezamenlijke borgtocht;
4° via een waarborg toegestaan door een kredietinstelling die voldoet aan de voorschriften van de wetgeving op het statuut van en de controle op de kredietinstellingen of door een verzekeringsonderneming die voldoet aan de voorschriften van de wetgeving betreffende de controle der verzekeringsondernemingen en die toegelaten is tot tak 15 (borgtocht).
§ 2. De borgsteller kan aan het stellen van de borg geen andere voorwaarden verbinden dan die vermeld in dit besluit of in de opdrachtdocumenten.
Borgstelling en bewijs van de borgstelling
```

### procurement-execution-rules-2013 p-4d01e2ec2d3a5e6ade5bffef (context by lk-ddfde067-30f6-47a8-97f0-52e021e78750)

```text
Art. 15.De opdrachtnemer die een beroep doet op een onderaannemer deelt de op de opdracht toepasselijke betalingsvoorwaarden mee aan deze onderaannemer bij het sluiten van de overeenkomst met deze laatste. De onderaannemer heeft het recht om zich ten aanzien van de opdrachtnemer op die betalingsvoorwaarden te beroepen om van hem de betaling te vorderen van de sommen, verschuldigd voor de werken, leveringen en diensten ter uitvoering van de opdracht.
Voor de toepassing van het eerste lid wordt de onderaannemer als opdrachtnemer en de opdrachtnemer als [1 aanbesteder]1 beschouwd ten opzichte van de eigen onderaannemers van de eerstgenoemde.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Arbeidskrachten
```

### procurement-execution-rules-2013 p-fe3a368e6f1b061079d04b62 (cited by lk-ddfde067-30f6-47a8-97f0-52e021e78750, lk-5cd85a72-6485-43b9-8cb6-f289c363fc46)

```text
Art. 16.[1 Het door de opdrachtnemer ingezet personeel moet voldoende in aantal zijn en moet, ieder in zijn vak, de vereiste bekwaamheid bezitten om de regelmatige vooruitgang en de goede uitvoering van de opdracht te waarborgen. De opdrachtnemer vervangt onmiddellijk al de personeelsleden die de aanbesteder schriftelijk heeft aangewezen als een bezwaar voor die goede uitvoering, wegens hun onbekwaamheid, hun slechte wil of hun algemeen gekend wangedrag.]1
----------
(1)<KB 2017-06-22/01, art. 15, 004; Inwerkingtreding : 30-06-2017>
Afzonderlijke opdrachten
```

### procurement-execution-rules-2013 p-86d335975f20a00cea1ccdf0 (cited by lk-ddfde067-30f6-47a8-97f0-52e021e78750, lk-5cd85a72-6485-43b9-8cb6-f289c363fc46, lk-abdc20bd-6267-405b-8af0-0950d26bda71)

```text
Art. 17.§ 1. Behoudens de eventuele toepassing van de wettelijke compensatieregels, staat de uitvoering van een bepaalde opdracht los van elke andere opdracht die met dezelfde opdrachtnemer werd gesloten.
De moeilijkheden met betrekking tot een opdracht staan de opdrachtnemer in geen geval toe de uitvoering van een andere opdracht te wijzigen of uit te stellen. De [1 aanbesteder]1 kan zich eveneens niet op dergelijke moeilijkheden beroepen om voor een andere opdracht verschuldigde betalingen op te schorten.
§ 2. Indien de opdracht meerdere percelen bevat, wordt met het oog op de uitvoering elk perceel als een afzonderlijke opdracht beschouwd, behoudens andersluidende bepaling in de opdrachtdocumenten.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Vertrouwelijkheid
```

### procurement-execution-rules-2013 p-687e9c41fa71a29389a3f9d3 (cited by lk-f5e54d43-dbcb-40fd-afbd-ca420f59cb62)

```text
Art. 160.[1 De aanbesteder verricht het nazicht en de betaling van het aan de dienstverlener verschuldigde bedrag binnen de behandelingstermijn van dertig dagen vanaf de vaststelling van de volledige of gedeeltelijke beëindiging van de diensten, waarvan de modaliteiten zijn vastgelegd in de opdrachtdocumenten. De betaling kan echter slechts plaatsvinden voor zover de aanbesteder over de regelmatig opgemaakte factuur en de lijst van gepresteerde diensten beschikt, alsook over de andere, eventueel vereiste documenten.
De in het eerste lid bedoelde behandelingsstermijn bedraagt zestig dagen voor opdrachten geplaatst door aanbesteders die gezondheidszorg verstrekken en die specifiek voor dat doel zijn erkend, zij het enkel voor de diensten verbonden aan die specifieke activiteit.
In de volgende gevallen wordt een uitzondering gemaakt op het eerste lid:
- indien de ontvangstdatum van de factuur niet vaststaat, vinden het nazicht en de betaling plaats binnen een termijn van dertig dagen na de datum van het beëindigen van de diensten;
- indien de aanbesteder de factuur vóór het beëindigen van de diensten ontvangt, vinden het nazicht en de betaling plaats binnen een termijn van dertig dagen na het beëindigen van de diensten.
De behandelingstermijn wordt geschorst naar rato van het aantal dagen:
1° van overschrijding van de termijn waarover de dienstverlener beschikt om zijn factuur in te dienen, indien de aanbesteder heeft voorzien in een verificatie op basis van de lijst van gepresteerde diensten of van een afzonderlijke schuldvordering en in de indiening van de factuur na verificatie;
2° dat nodig is om het antwoord van de dienstverlener te ontvangen, wanneer de aanbesteder hem, in het kader van de hoofdelijke aansprakelijkheid, moet ondervragen over het werkelijke bedrag van zijn sociale of fiscale schuld als bedoeld in artikel 30bis, § 4, en 30ter, § 4, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, alsook in artikel 55 van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen.]1
----------
(1)<KB 2024-08-12/15, art. 14, 008; Inwerkingtreding : 01-01-2025>
HOOFDSTUK 7. - Slotbepalingen
```

### procurement-execution-rules-2013 p-626479b47b613f99a8d9c3cc (context by lk-f5e54d43-dbcb-40fd-afbd-ca420f59cb62)

```text
Art. 161.[1 De artikelen 38/1 en 38/19 zijn eveneens van toepassing op de opdrachten die werden bekendgemaakt of hadden moeten worden bekendgemaakt vóór 30 juni 2017, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, nog vóór die datum werd uitgenodigd tot het indienen van een offerte.]1
----------
(1)<KB 2018-04-15/01, art. 13, 005; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-b07fee028369b1d79dd3ff01 (context by lk-f5e54d43-dbcb-40fd-afbd-ca420f59cb62)

```text
Art. 159. Er wordt verwezen naar de commentaar bij artikel 94.
Betalingen
```

### procurement-execution-rules-2013 p-7d8d94b8db659348fe40e5df (cited by lk-f5e54d43-dbcb-40fd-afbd-ca420f59cb62)

```text
Art. 160. Dit artikel neemt de inhoud over van artikel 15, § 2, 2°, van de Algemene aannemingsvoorwaarden, betreffende de regels voor de betaling van de diensten.
Overeenkomstig Richtlijn 2011/7/EU wordt nu voorzien in een termijn van dertig dagen voor het uitvoeren van de betaling.
Overeenkomstig artikel 4, § 4, van Richtlijn 2011/7/EU bedraagt de betalingstermijn maximaal zestig dagen voor de aanbestedende overheden die gezondheidszorg verstrekken, zij het enkel voor de diensten verbonden aan die specifieke activiteit. Voor de rechtvaardiging van deze uitzondering wordt verwezen naar de commentaar bij artikel 95.
Het laatste lid bepaalt de maximale betalingstermijn ingeval niet in een verificatie is voorzien.
HOOFDSTUK 7. - Slotbepalingen
De artikelen 161 en 162 bevatten de slotbepalingen. De aandacht wordt erop gevestigd dat de datum van inwerkingtreding van dit besluit later door de Koning zal worden bepaald. Voor wat de wet van 15 juni 2006 betreft zou deze datum moeten samenvallen met de datum van inwerkingtreding van de andere uitvoeringsbesluiten van deze wet.
Ik heb de eer te zijn,
Sire,
van Uwe Majesteit,
de zeer eerbiedige
en zeer getrouwe dienaar,
De Eerste Minister,
E. DI RUPO
Advies 51.586/1/V van 2 augustus 2012 van de afdeling Wetgeving van de Raad van State
De Raad van State, afdeling Wetgeving, eerste vakantiekamer, op 22 juni 2012 door de Eerste Minister verzocht hem, binnen een termijn van dertig dagen, verlengd tot 10 augustus 2012, van advies te dienen over een ontwerp van koninklijk besluit 'tot bepaling van de algemene uitvoeringsregels van de overheidsopdrachten en van de concessies voor openbare werken', heeft het volgende advies gegeven :
1. Met toepassing van artikel 84, § 3, eerste lid, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973, heeft de afdeling Wetgeving zich toegespitst op het onderzoek van de bevoegdheid van de steller van de handeling, van de rechtsgrond, alsmede van de vraag of aan de te vervullen vormvereisten is voldaan.
Strekking van het ontwerp
2. Het om advies voorgelegde ontwerp van koninklijk besluit strekt ertoe de algemene uitvoeringsregels van overheidsopdrachten en van concessies voor openbare werken te bepalen. De ontworpen regeling is niet op alle overheidsopdrachten en concessies voor openbare werken van toepassing, doch enkel op welbepaalde categorieën ervan en bovendien is de toepassing van de ontworpen regeling in bepaalde gevallen afhankelijk van het geraamde bedrag van de opdracht.
2.1. De overheidsopdrachten in de zogeheten " klassieke sectoren " en in de zogeheten " speciale sectoren ", bedoeld in respectievelijk de titels II en III van de wet van 15 juni 2006 'overheidsopdrachten en bepaalde opdrachten voor werken, leveringen en diensten' vallen in beginsel onder de toepassing van de ontworpen regeling. Dat is ook het geval voor de overheidsopdrachten, bedoeld in titel 2 van de wet van 13 augustus 2011 'inzake overheidsopdrachten en bepaalde opdrachten voor werken, leveringen en diensten op defensie- en veiligheidsgebied'. (1)
Opdrachten, zoals die welke worden bedoeld in titel IV van de wet van 15 juni 2006 (2) en in titel 3 van de wet van 13 augustus 2011 (3) vallen daarentegen niet onder toepassing van de ontworpen regeling.
```

### procurement-execution-rules-2013 p-09f377fdc4b252bf4071ff07 (context by lk-f5e54d43-dbcb-40fd-afbd-ca420f59cb62; excerpt; retrieve the complete passage with source.passages)

```text
2.2. Het ontworpen koninklijk besluit is luidens artikel 5, § 2, van het ontwerp " in zijn geheel toepasselijk op de opdrachten waarvan het geraamde bedrag groter is dan 30.000 euro ". Voor de opdrachten waarvan het geraamde bedrag ligt tussen 8.500 en 30.000 euro, en voor de opdrachten die binnen het toepassingsgebied van titel III van de wet van 15 juni 2006 vallen en waarvan het geraamde bedrag tussen 17.000 en 30.000 euro is gesitueerd, is het ontwerp niet in zijn geheel van toepassing, maar zijn enkel welbepaalde artikelen ervan van toepassing. (4) Het ontworpen besluit is niet toepasselijk op de opdrachten waarvan het geraamde bedrag kleiner is dan 8.500 euro, welk bedrag tot 17.000 euro wordt opgetrokken voor de opdrachten die onder het toepassingsgebied van titel III van de wet van 15 juni 2006 vallen. (5)
3. Benevens algemene uitvoeringsregels bevat het ontwerp een aantal toepassingsregels die, ongeacht het geraamde bedrag van de opdracht, gelden voor specifieke types van overheidsopdracht. (6)
4. Het ontwerp bevat bepalingen die verplicht van toepassing zijn, benevens bepalingen die dat niet zijn. In het laatste geval kunnen de bepalingen waarvan niet op verplichte wijze toepassing moet worden gemaakt, door de opdrachtdocumenten toepasselijk worden gemaakt op een bepaalde opdracht. (7)
5. Het ontworpen besluit is bestemd om - mettertijd en in de hiervoren beschreven mate - in de plaats te komen van de regeling die momenteel is vervat in het koninklijk besluit van 26 september 1996 'tot bepaling van de algemene uitvoeringsregels van de overheidsopdrachten en van de concessies voor openbare werken' dat is tot stand gebracht ter uitvoering van de wet van 24 december 1993 'betreffende de overheidsopdrachten en sommige opdrachten voor aanneming van werken, leveringen en diensten'.
Zoals in het verslag aan de Koning bij het ontwerp wordt verduidelijkt, hebben de stellers van het ontwerp zich bij het bepalen van de uitvoeringsregels in ruime mate laten inspireren door het voornoemde koninklijk besluit, maar hebben zij dat laatste niettemin ook op bepaalde punten herzien op zowel vormelijk als inhoudelijk vlak.
5.1. Vormelijk krijgt de ontworpen tekst een nieuwe structuur waarin de huidige opdeling van het koninklijk besluit van 26 september 1996 wordt verlaten. Het dispositief van het laatstgenoemde koninklijk besluit bevat, enerzijds, de basisbepalingen voor het uitvoeren van overheidsopdrachten in het algemeen en, anderzijds, een aantal aanvullende bepalingen inzake specifieke soorten overheidsopdrachten. Daarnaast bevat het koninklijk besluit een bijlage met " Algemene aannemingsvoorwaarden " waarin de uitvoering van overheidsopdrachten meer in detail wordt geregeld. Anders dan wat in het koninklijk besluit van 26 september 1996 het geval is, krijgt het geheel van de uitvoeringsregels nu een plaats in het dispositief van het ontworpen besluit en wordt niet in een bijlage voorzien.
Het ontwerp bevat zeven hoofdstukken die bestaan uit een aantal algemene bepalingen (hoofdstuk 1), bepalingen toepasselijk op alle opdrachten (hoofdstuk 2), specifieke bepalingen voor opdrachten voor werken (hoofdstuk 3), voor concessies voor openbare werken (hoofdstuk 4), voor opdrachten voor leveringen (hoofdstuk 5) en voor opdrachten voor diensten (hoofdstuk 6), en ook nog uit de slotbepalingen (hoofdstuk 7).
Binnen de nieuwe structuur is ook de ordening van de in het koninklijk besluit van 26 september 1996 voorkomende bepalingen die in het ontwerp worden hernomen, gewijzigd.
5.2. Wat de inhoudelijke aanpassingen betreft, moet worden opgemerkt dat een aantal bepalingen van het koninklijk besluit van 26 september 1996 niet zijn hernomen. In het verslag aan de Koning wordt in dat verband verduidelijkt dat het de bedoeling is om inhoudelijk " enkel de regels over [te nemen] die een algemene draagwijdte hebben in de zin dat ze zonder onderscheid voor alle aan dit ontwerp onderworpen aanbestedende overheden en overheidsbedrijven principieel toepasselijk moeten zijn aangezien ze noodzakelijk worden geacht in het kader van de uitvoering van de overheidsopdrachten en de concessies voor openbare werken ". Tevens is het zo dat sommige bepalingen van het koninklijk besluit van 26 september 1996 niet zijn hernomen in het ontwerp omdat het bepalingen betreft die reeds in acht zijn te nemen vóór de fase van de uitvoering van een overheidsopdracht en deze om die reden al zijn opgenomen in de zogeheten " plaatsingsbesluiten " van 15 juli 2011, 23 januari 2012 en 16 juli 2012. (8)
Andere bepalingen van het koninklijk besluit van 26 september 1996 worden wel overgenomen, zij het in een gewijzigde vorm, of worden aangevuld. De reden daarvoor is onder meer dat met het ontwerp ook de omzetting in het interne recht wordt beoogd van sommige bepalingen van Richtlijnen 2000/35/EG (9) en 2011/7/EU (10) (11).
Het ontwerp bevat tot slot ook een aantal geheel nieuwe bepalingen. (12)
6. Overeenkomstig artikel 161 van het ontwerp zal het ontworpen besluit in werking treden op een door de Koning te bepalen datum. Het verslag aan de Koning doet ervan blijken dat " wat de wet van 15 juni 2006 betreft [Y] deze datum [zou] moeten samenvallen met de datum van inwerkingtreding van de andere uitvoeringsbesluiten van deze wet ".
Rechtsgrond
7.1. Onder voorbehoud van hetgeen onder de volgende nummers zal worden opgemerkt in verband met de rechtsgrond van sommige bepalingen van het ontwerp, kan dit laatste worden geacht rechtsgrond te vinden in de artikelen 39 en 55, eerste lid, van de wet van 15 juni 2006, in de mate overheidsopdrachten worden beoogd die onder de toepassing vallen van de titels II of III van die wet. Artikel 35, eerste lid, van de wet van 13 augustus 2011 biedt rechtsgrond voor de bepalingen van het ontwerp die overheidsopdrachten betreffen als bedoeld in titel 2 van de betrokken wet.
7.2. Sommige bepalingen van het ontwerp vinden rechtsgrond in andere wetsbepalingen dan die welke worden vermeld onder 7.1, afhankelijk van de
[... 397 more characters]
```

### procurement-execution-rules-2013 p-4477ef7fd71466da1de0d397 (cited by lk-5cd85a72-6485-43b9-8cb6-f289c363fc46, lk-abdc20bd-6267-405b-8af0-0950d26bda71)

```text
Art. 18.§ 1. De opdrachtnemer en de [1 aanbesteder]1 die bij de uitvoering van de opdracht kennis hebben van informatie of documenten of gegevens van gelijk welke aard ontvangen die als vertrouwelijk worden aangemerkt en met name betrekking hebben op het voorwerp van de opdracht, de vereiste middelen voor de uitvoering ervan en op de werking van de diensten van de [1 aanbesteder]1, nemen de nodige maatregelen om te voorkomen dat deze informatie, documenten of gegevens aan derden worden medegedeeld die er geen kennis mogen van nemen.
§ 2. De opdrachtnemer die bij de uitvoering van de opdracht kennis heeft van een tekening of model, knowhow, methode of een uitvinding toebehorende aan de [1 aanbesteder]1 of gezamenlijk aan de aanbestedende overheid en de opdrachtnemer, onthoudt zich van elke mededeling betreffende de tekening of het model, de knowhow, de methode of de uitvinding aan derden, tenzij die elementen het voorwerp uitmaken van de opdracht.
De [1 aanbesteder]1 die in het kader van de opdracht kennis heeft van een tekening of model, knowhow, methode of een uitvinding toebehorende aan de opdrachtnemer of gezamenlijk aan de aanbestedende overheid en de opdrachtnemer, onthoudt zich van elke mededeling betreffende de tekening of het model, de knowhow, de methode of de uitvinding aan derden, tenzij die elementen het voorwerp uitmaken van de opdracht.
§ 3. De opdrachtnemer neemt in zijn contracten met de onderaannemers de verplichtingen inzake vertrouwelijkheid over die hij dient na te komen voor de uitvoering van de opdracht.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Afdeling 2. - Intellectuele rechten
Gebruik van de resultaten
```

### procurement-execution-rules-2013 p-72f858379ebd54c048069198 (context by lk-abdc20bd-6267-405b-8af0-0950d26bda71)

```text
Art. 19.§ 1. Behoudens andersluidende bepaling in de opdrachtdocumenten verkrijgt de [1 aanbesteder]1 niet de intellectuele eigendomsrechten die ontstaan, ontwikkeld of gebruikt worden bij de uitvoering van de opdracht.
Onverminderd het eerste lid en behoudens andersluidende bepaling in de opdrachtdocumenten, wanneer het voorwerp van de opdracht de creatie, de fabricage, of de ontwikkeling van tekeningen en modellen, alsook van emblemen omvat, verkrijgt de [1 aanbesteder]1 de intellectuele eigendom ervan, alsook het recht om die te deponeren, te laten registreren en te laten beschermen.
Wat de domeinnamen betreft die aangemaakt worden in het kader van een opdracht, verkrijgt de [1 aanbesteder]1 eveneens het recht om die te registreren en te beschermen, behoudens andersluidende bepaling in de opdrachtdocumenten.
Wanneer de [1 aanbesteder]1 niet de intellectuele eigendom verkrijgt, geniet zij een gebruikslicentie voor de resultaten die beschermd zijn door het intellectuele eigendomsrecht voor de in de opdrachtdocumenten vermelde exploitatiewijzen.
De [1 aanbesteder]1 somt in de opdrachtdocumenten de exploitatiewijzen op waarvoor zij een licentie wil verkrijgen.
§ 2. De intellectuele eigendomsrechten die ontstaan, ontwikkeld of gebruikt worden bij de uitvoering van de opdracht, kunnen niet tegen de [1 aanbesteder]1 aangevoerd worden voor het gebruik van de resultaten van de opdracht. Het is aan de opdrachtnemer om de nodige stappen te zetten bij derden om de noodzakelijke exploitatierechten en toestemmingen te verkrijgen.
§ 3. De [1 aanbesteder]1 kan, na de opdrachtnemer hierover te hebben ingelicht, algemene gegevens publiceren over het bestaan van de opdracht en de verkregen resultaten. Ze moeten zodanig opgesteld zijn dat ze niet door derden kunnen gebruikt worden zonder toelating van de opdrachtnemer. In die publicatie wordt de tussenkomst van de opdrachtnemer vermeld.
§ 4. De voorwaarden voor het commercieel of ander gebruik door de opdrachtnemer, van de algemene gegevens over het bestaan van de opdracht en over de verkregen resultaten, worden bepaald door de opdrachtdocumenten.
§ 5. Indien de opdrachtdocumenten voorzien in de deelname van de [1 aanbesteder]1 aan de financiering van het onderzoek en de ontwikkeling verbonden aan het voorwerp van de opdracht, kunnen zij de toekenningsvoorwaarden bepalen van de vergoeding verschuldigd aan de [1 aanbesteder]1 in geval van het gebruik van de resultaten door de opdrachtnemer.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Methodes en knowhow
```

### procurement-execution-rules-2013 p-99a72111c44daa4a54ba7bd8 (cited by lk-4cd8d65e-70ee-4bb4-a8fd-880504c31a21)

```text
Art. 41.Inzake keuringen worden onderscheiden :
1° de voorafgaande keuring als bedoeld in artikel 42;
2° de a posteriori uitgevoerde keuring als bedoeld in artikel 43;
3° voor de opdrachten voor diensten, de andere eventueel door de opdrachtdocumenten voorziene keuringswijzen.
[2 De aanbesteder kan voor het geheel of voor een gedeelte afzien van de keuring wanneer de opdrachtnemer aantoont dat de producten tijdens hun productie door een conformiteitsbeoordelingsinstantie werden gecontroleerd overeenkomstig artikel 55, § 1, van de wet en de bepalingen van de opdrachtdocumenten.]2
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(2)<KB 2017-06-22/01, art. 22, 004; Inwerkingtreding : 30-06-2017>
Voorafgaande keuring
```

### procurement-execution-rules-2013 p-2ea08666f7360bded75ee32b (cited by lk-4cd8d65e-70ee-4bb4-a8fd-880504c31a21)

```text
Art. 42.§ 1. De producten mogen in regel niet worden verwerkt vooraleer zij door de leidend ambtenaar of zijn gemachtigde zijn goedgekeurd.
De keuring kan tijdens verschillende productiestadia worden verricht.
De producten die in een bepaald stadium niet aan de gestelde keuringsproeven voldoen, worden beschouwd zich niet in een staat te bevinden om voor keuring te worden aangeboden.
Op verzoek van de opdrachtnemer onderzoekt de [1 aanbesteder]1, overeenkomstig de bepalingen van de opdrachtdocumenten in hoeverre de producten aan de kwaliteitseisen voldoen of op zijn minst aan de regels van goed vakmanschap en aan de voorwaarden van de opdracht beantwoorden.
Indien het nazicht het vernietigen van bepaalde producten inhoudt, vervangt de opdrachtnemer deze op eigen kosten. De opdrachtdocumenten bepalen hoeveel producten vernietigd zullen worden.
Wanneer de [1 aanbesteder]1 vaststelt dat het ter keuring aangeboden product niet in de voorwaarden verkeert om te worden onderzocht, wordt het verzoek van de opdrachtnemer als niet bestaande beschouwd. De aanvraag wordt opnieuw gesteld van zodra het product klaar is voor keuring.
§ 2. Producten die voorafgaandelijk gekeurd werden, kunnen later nog worden afgekeurd. Ze worden door de opdrachtnemer onmiddellijk vervangen wanneer uit een nieuw onderzoek zou blijken, hetzij vóór het in gebruik nemen, hetzij bij het verwerken, hetzij na de uitvoering van de opdracht maar vóór de definitieve oplevering, dat zij gebreken of beschadigingen vertonen die bij het eerste onderzoek niet werden opgemerkt of beschadigingen die achteraf zijn ontstaan.
De eventuele vervanging van de gebrekkige producten doet voor de opdrachtnemer geen afbreuk aan de verplichtingen die voortvloeien uit de bepalingen van de artikelen 64, 65 en 92.
§ 3. Voor de kennisgeving van de goedkeuring of weigering beschikt de [1 aanbesteder]1 over de volgende termijnen, ingaande de dag van de ontvangst van het verzoek om tot de keuring over te gaan :
1° dertig dagen;
2° zestig dagen indien de keuringsverrichtingen in een laboratorium plaatsvinden.
De opdrachtdocumenten kunnen evenwel kortere termijnen bepalen.
Wanneer de keuring van de producten buiten het Belgisch grondgebied moet plaatsvinden, wordt de termijn met het nodige aantal dagen voor de heen- en terugreis van de keurders verlengd.
Indien deze termijnen door toedoen van de [1 aanbesteder]1 worden overschreden, wordt de uitvoeringstermijn van rechtswege dienovereenkomstig verlengd. Deze verlenging sluit elk recht op schadevergoeding uit.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
A posteriori uitgevoerde keuring
```

### procurement-execution-rules-2013 p-225c89d741b8e0b6d291bb9c (context by lk-4cd8d65e-70ee-4bb4-a8fd-880504c31a21)

```text
Art. 40.
<Opgeheven bij KB 2017-06-22/01, art. 46, 004; Inwerkingtreding : 30-06-2017>
Soorten keuringen
```

