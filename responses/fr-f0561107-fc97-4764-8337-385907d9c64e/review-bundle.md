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
  "seconds": 10.7,
  "detail": "run by the remote factory executor at a75bc59f2ff86d3aeb183d68965fa13c4b55dbb7"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.4,
  "detail": "run by the remote factory executor at a75bc59f2ff86d3aeb183d68965fa13c4b55dbb7"
 }
]
```

## lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1

- inputSha256: `b0bc2f0ffce79bae98e41df0d765e107b402a5d4a674bce1c3c268ddbf9470cd`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-1a299f10fdf08b88d0bd075a (context), royal-decree-2001-01-25/p-1acbc3dbaac192f185b169d8 (cited), royal-decree-2001-01-25/p-4bf56afcac5089d123a6d1d7 (cited), royal-decree-2001-01-25/p-6fa04e9e4ef69b239f221ec0 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-d2cd46d3d5eae98c612d0c37 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-50076bf2f305417a64338e4d (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-a20f2f988ec3aad8159b2516 (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-18732b614d81b8ff78e8ca42 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-af822745c8012acade014e6c (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-5d53ac12c308f87d2a0cf13c (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-a6a537999f98c4b0e5e4f71c (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-bb11b148ffd214cb9e099ac6 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-a0bbb390c49b89860e491ab3 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-cfa024bc550a26af3b521eaf (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-f69f718193d9da14cfa8e590 (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-2cd792d8dddb6cbe6d2c847c (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-aa95dbd8c603a3dac6bf9cb0 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-9401d741e0132e1f06f5fa17 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-2cd13a6ca424bd08f5c0c7ca (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-ab008b84ab16a22fa3f351d5 (context), pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13/p-736cbc44f2c1c3c9ae222b26 (context), pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13/p-e2a6f7a129f4505871a634a3 (cited), pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13/p-238879482e27da4fcc09cecb (cited), pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13/p-3c64a9fea4e8e22f462d554f (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-739cae417f250bb9aeb65751 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-df94be31fb9ca252d11f80f6 (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-aa898183eb8e038c68e43c78 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-bcfa9bcdd2cd7729abc2576e (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-14a4015ab345863e6455eb9b (cited), pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13/p-703d41671cd2949b5cf51fdd (context), pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13/p-168cb06348b59b0ba312b805 (cited), pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13/p-a88dcaeb9d84651629a89c6e (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), wellbeing-at-work-code-2017/p-ff5861b406fdf77e4959d701 (context), wellbeing-at-work-code-2017/p-aa0e03bae59da47b0a11d80b (cited), wellbeing-at-work-code-2017/p-9a97cb8c4a9b7c252f002552 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part A item 15 a to c and e: where safety or health requires it, in particular because of the nature of the work, the number of workers or the remoteness of the site, workers have easily reachable rest rooms and/or accommodation with enough tables and chairs, otherwise other facilities for breaks, and measures protect non-smokers in them; stricter rules of the binding PC 124 agreement of 10 March 2016 apply to its workers (arbeiders): a dining room from the start of the works and an absolute smoking ban","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"werknemers de beschikking te hebben over gemakkelijk bereikbare verpozingsruimten en/of onderkomens."},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"15. b. De verpozingsruimten en/of onderkomens dienen voldoende ruim bemeten te zijn en uitgerust met een"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"gezien het aantal werknemers voldoende aantal tafels en stoelen met rugleuning."},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-4bf56afcac5089d123a6d1d7","quote":"15. e. In de verpozingsruimten en onderkomens dienen de nodige maatregelen te worden getroffen om niet-"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-4bf56afcac5089d123a6d1d7","quote":"rokers te beschermen tegen de door tabaksrook veroorzaakte overlast."},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"15. a. Wanneer de veiligheid of de gezondheid van de werknemers zulks met name vanwege de aard van het"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"werk of het aantal werknemers of vanwege de afgelegenheid van de bouwplaats noodzakelijk maakt, dienen de"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"15. c. Bij ontbreken van dergelijke ruimten dienen de werknemers de beschikking te hebben over andere"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-4bf56afcac5089d123a6d1d7","quote":"faciliteiten waar zij zich tijdens werkpauzes kunnen ophouden."},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"},{"id":"e12","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-50076bf2f305417a64338e4d","quote":"bouwplaatsen), is deze collectieve arbeidsovereenkomst van toepassing"},{"id":"e13","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-50076bf2f305417a64338e4d","quote":"ressorteren onder het Paritair Comité voor het bouwbedrijf."},{"id":"e14","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-a20f2f988ec3aad8159b2516","quote":"construction, les équipements sociaux (vestiaires, réfectoires, lavoirs, worden de sociale voorzieningen (kleedkamers, refters, wasplaatsen,\ntoilettes, salles de récupération) sont établis dans un ou plusieurs toiletten, verpozingslokalen) ondergebracht in één of meer lokalen die\nlocaux complètement séparés du poste de travail. volledig van de werkpost zijn gescheiden."},{"id":"e15","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-5d53ac12c308f87d2a0cf13c","quote":"De sociale voorzieningen moeten ingericht worden vanaf de aanvang\ntravaux de construction. van de bouwwerken."},{"id":"e16","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-af822745c8012acade014e6c","quote":"Conform de wettelijke bepalingen is er een absoluut rookverbod in\nabsolue de fumer dans les équipements sociaux. de sociale voorzieningen."},{"id":"e17","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-cfa024bc550a26af3b521eaf","quote":"La superficie du réfectoire doit être de 1,50 m2 De oppervlakte van de refter moet minimum 1,50 m2\nminimum par personne. per persoon bedragen."},{"id":"e18","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-cfa024bc550a26af3b521eaf","quote":"De hoogte mag niet minder dan 2 m bedragen."},{"id":"e19","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-f69f718193d9da14cfa8e590","quote":"een voldoende aantal tafels en stoelen of banken met rugleuning;"},{"id":"e20","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-2cd792d8dddb6cbe6d2c847c","quote":"In bepaalde bijzondere gevallen (extreme warmte of koude, werk-"},{"id":"e21","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-2cd792d8dddb6cbe6d2c847c","quote":"Dans certains cas particuliers (chaleur ou froid excessifs, activités"},{"id":"e22","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-2cd792d8dddb6cbe6d2c847c","quote":"médecin du travail, un local de récupération distinct est arbeidsgeneesheer, wordt een afgescheiden verzorgingslokaal"},{"id":"e23","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-2cd792d8dddb6cbe6d2c847c","quote":"De oppervlakte van het rustlokaal bedraagt tenminste 1,5 m2"},{"id":"e24","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-2cd792d8dddb6cbe6d2c847c","quote":"Het aantal zitplaatsen is gelijk aan het aantal arbeid(st)ers die er"},{"id":"e25","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-2cd13a6ca424bd08f5c0c7ca","quote":"modaliteiten van deze collectieve arbeidsovereenkomst aangepast\npour les travaux de construction de très courte durée, pour les petits worden bij bouwwerken van zeer korte duur en kleine bouwplaatsen (5\nchantiers (5 ouvriers). arbeiders)."},{"id":"e26","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-2cd13a6ca424bd08f5c0c7ca","quote":"Deze modaliteiten worden voorafgaandelijk ter advies voorgelegd\nprévention-médecin du travail. aan de preventieadviseur-arbeidsgeneesheer."},{"id":"e27","sourceId":"pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13","passageId":"p-e2a6f7a129f4505871a634a3","quote":"Uitzonderlijk kunnen voor bouwwerken op bouwplaatsen met een"},{"id":"e28","sourceId":"pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13","passageId":"p-e2a6f7a129f4505871a634a3","quote":"geïntegreerde sociale voorzieningen met een kleedkamer en een refter"},{"id":"e29","sourceId":"pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13","passageId":"p-238879482e27da4fcc09cecb","quote":"wegeniswerken, spoorwerken, nutswerken, enz."},{"id":"e30","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-df94be31fb9ca252d11f80f6","quote":"1 april 2016 en vervangt de collectieve arbeidsovereenkomst van"},{"id":"e31","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-df94be31fb9ca252d11f80f6","quote":"Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e32","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-14a4015ab345863e6455eb9b","quote":"57590 MONITEUR BELGE — 18.05.2017 — BELGISCH STAATSBLAD"},{"id":"e33","sourceId":"pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13","passageId":"p-3c64a9fea4e8e22f462d554f","quote":"9 november 2017."},{"id":"e34","sourceId":"pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13","passageId":"p-168cb06348b59b0ba312b805","quote":"54126 BELGISCH STAATSBLAD — 05.07.2018 — MONITEUR BELGE"},{"id":"e35","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e36","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aa0e03bae59da47b0a11d80b","quote":"Deze titel is niet van toepassing op:"},{"id":"e37","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aa0e03bae59da47b0a11d80b","quote":"tijdelijke of mobiele bouwplaatsen;"}],"actor":{"text":"Contractors (aannemers) on temporary or mobile construction sites, who apply annex III through art. 50; the item itself names no actor.","evidenceIds":["e1"]},"action":{"text":"Give workers easily reachable rest rooms and/or accommodation, large enough and equipped with enough tables and chairs with backrests for the number of workers, and take measures in them to protect non-smokers from tobacco smoke. For the workers (arbeiders) of PC 124 companies this minimum is not enough: smoking is banned altogether and a dining room is required from the start of the works (see exceptions).","evidenceIds":["e2","e3","e4","e5","e6","e15","e16"]},"conditions":[{"text":"Applies where the safety or health of workers requires it, in particular (met name) because of the nature of the work, the number of workers or the remoteness of the site (15 a); the stated reasons are examples, not a closed list.","evidenceIds":["e7","e8"]},{"text":"Where such rooms are absent, workers must have other facilities where they can stay during work breaks (15 c).","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"Annex III applies only to the extent that no specific or stricter provisions exist that were adopted in execution of the Welfare Act (art. 50, last paragraph); the workplace rules of Title III.1 of the Codex on well-being at work, including its rest-room rule, do not apply to temporary or mobile construction sites (art. III.1-1; see lk-44b7be03-a5a8-4183-abfb-8233d92cfc95).","evidenceIds":["e1","e36","e37"]},{"text":"Construction (PC 124), workers (arbeiders): the collective agreement of 10 March 2016 on the humanisation of work (no. 133006/CO/124, made generally binding by the royal decree of 2 May 2017) applies in addition to annex III. The social facilities (changing rooms, dining rooms, washing places, toilets, rest rooms) are in rooms completely separate from the workstation and must be set up from the start of the works, without the condition of item 15 a (arts. 2 and 9), and smoking is absolutely forbidden in them (art. 8).","evidenceIds":["e12","e13","e14","e15","e16"]},{"text":"Same agreement, sizes: the dining room has at least 1.50 m² per person, a height of at least 2 m and enough tables and chairs or benches with backrests (arts. 17 and 18). A separate recovery room is required only in special cases, such as extreme heat or cold, work that takes much energy or severe psychological stress, defined beforehand after advice of the prevention adviser-occupational physician; it has at least 1.5 m² per person and as many seats as workers who use it at the same time (art. 19).","evidenceIds":["e17","e18","e19","e20","e21","e22","e23","e24"]},{"text":"Same agreement, relaxations: very exceptionally, because of the short duration and material impossibility, the way it is applied may be adapted for works of very short duration and small sites (5 workers) (art. 30). By way of exception, sites of a mobile nature or with a wide geographical spread, such as road, rail and utility works, may use small mobile integrated units with a changing room and a dining room (art. 30bis, inserted by the agreement of 9 November 2017, no. 142851/CO/124, made generally binding by the royal decree of 13 June 2018). Both need prior advice of the prevention adviser-occupational physician.","evidenceIds":["e25","e26","e27","e28","e29"]}],"timing":[{"text":"PC 124 agreement: in force since 1 April 2016 for an indefinite period, royal decree published in the Belgian Official Gazette of 18 May 2017, so generally binding at the earliest from 18 May 2016 (art. 32 of the Act of 5 December 1968). Its art. 30bis: in force since 9 November 2017, royal decree published on 5 July 2018, generally binding from 9 November 2017.","evidenceIds":["e30","e31","e32","e33","e34","e35"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part A items 13 to 18; context passage p-fa36f16447307b86d6f1f33a (art. 50).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 10 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-10: split from the compound record lk-05fa116e-3194-4051-a634-b02ab553cb53 (annex III part A items 13 to 18), which bundled obligations with different triggers; this record states one item and its own trigger. The original keeps its text and history.","Annex III sets minimum requirements; the PC 124 agreement of 10 March 2016 is stated here only for dining rooms, rest rooms and smoking; its rules on temperature, cleaning, changing rooms, washing places, toilets, drinks and prior consultation (arts. 4 to 7, 12 to 16 and 20 to 36) are not set out. No later agreement that ends or replaces it was found in the archive. Not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions.","Item 15 e is not the full smoking rule. The separate Act of 22 December 2009 on smoke-free enclosed places and the protection of workers against tobacco smoke is not archived and was not read; its rules may be stricter than item 15 e and must be checked before smoking is allowed in a rest room or accommodation outside PC 124; in the social facilities of PC 124 sites smoking is banned in any case (see exceptions)."],"relationships":[{"type":"SPLIT_FROM","target":"lk-05fa116e-3194-4051-a634-b02ab553cb53","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e10"],"note":"Atomic successor: one item of annex III part A, taken from the same passages as the evidence of the compound original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e11"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 50, annex III, part A."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-29e349ed-9058-46d9-b9e7-bf8926cee4be

- inputSha256: `542b8cfe775dbd9cc1deb7f5863fe4c4fa6189d6b87b37ca3d2a32a55aa6b525`
- dependencyDigests: `{}`
- passages: royal-decree-1974-04-18/p-1a3a0aea0b02f5cc1199aad9 (context), royal-decree-1974-04-18/p-eaa5a941b4d0181223921aff (cited), royal-decree-1974-04-18/p-8644b7f4f5d8ce5d4fd1e20e (context), pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24/p-1ea2a507e3b9dcb48af084cb (context), pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24/p-b060974586b762e32d80d022 (cited), pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24/p-83181012a7fff3f224768663 (cited), pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24/p-1fe24f168e6365ff68bd7a4c (cited), pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24/p-50c6858ad1242728934af20a (context), pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24/p-59fc50737c7e2bce64c8bf48 (cited), pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24/p-8a5e4cfb121c67da9d3099f1 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-29e349ed-9058-46d9-b9e7-bf8926cee4be","kind":"obligation","title":"Royal decree 18 April 1974 art. 14: the employer still pays one public holiday falling within 14 days after the end of the contract (service of 15 days to one month) or all holidays within 30 days (service of more than one month), in PC 124 within 60 days for the 25 December and 1 January holidays of workers (arbeiders), unless the worker resigns without serious cause or is dismissed for serious cause, and never after the worker starts with a new employer","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"het loon voor"},{"id":"e2","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"feestdag die valt in de periode van veertien dagen die volgt op het einde van de arbeidsovereenkomst of van de verrichting van de arbeid, voor zover de werknemer, zonder onderbreking die aan hem is toe te schrijven, gedurende een periode van vijftien dagen tot"},{"id":"e3","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"het loon voor de feestdagen die vallen in de periode van dertig dagen die volgt op het einde van de arbeidsovereenkomst of van de verrichting van de arbeid, voor zover de werknemer, zonder onderbreking die aan hem is toe te schrijven, gedurende een periode van meer dan"},{"id":"e4","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"Gelden niet als onderbreking van de in het eerste lid bedoelde perioden van tewerkstelling, de dagen waarop gewoonlijk niet wordt gewerkt."},{"id":"e5","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"niet van toepassing wanneer de werknemer de arbeidsovereenkomst be"},{"id":"e6","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"indigt zonder een dringende reden of wanneer de werkgever ze om een dringende reden be"},{"id":"e7","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"Behalve in het geval waarin de arbeidsovereenkomst zou be"},{"id":"e8","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"De verplichting tot betaling van het loon houdt in elk geval op zodra de werknemer begint te arbeiden voor een nieuwe werkgever."},{"id":"e9","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"<KB 1989-03-23/30, art. 3, 004; Inwerkingtreding : 1989-01-01>"},{"id":"e10","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"<KB 1999-05-25/48, art. 1, 005; Inwerkingtreding : 29-06-1999>"},{"id":"e11","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"<KB 1999-05-25/48, art. 1, 005; Inwerkingtreding : 29-06-1999>"},{"id":"e12","sourceId":"pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24","passageId":"p-b060974586b762e32d80d022","quote":"de werkgevers en de arbeiders van de ondernemingen die onder de"},{"id":"e13","sourceId":"pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24","passageId":"p-b060974586b762e32d80d022","quote":"bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteren."},{"id":"e14","sourceId":"pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24","passageId":"p-83181012a7fff3f224768663","quote":"1 januari en Kerstmis worden de periodes van veertien en dertig dagen,"},{"id":"e15","sourceId":"pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24","passageId":"p-83181012a7fff3f224768663","quote":"wet van 4 januari 1974 betreffende de feestdagen, op zestig dagen\ngebracht."},{"id":"e16","sourceId":"pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24","passageId":"p-1fe24f168e6365ff68bd7a4c","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op"},{"id":"e17","sourceId":"pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24","passageId":"p-1fe24f168e6365ff68bd7a4c","quote":"1 mei 2008 en is dus voor het eerst van toepassing voor de feestdag van"},{"id":"e18","sourceId":"pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24","passageId":"p-1fe24f168e6365ff68bd7a4c","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstand dat ze"},{"id":"e19","sourceId":"pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24","passageId":"p-59fc50737c7e2bce64c8bf48","quote":"overgenomen collectieve arbeidsovereenkomst van 10 april 2008,"},{"id":"e20","sourceId":"pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24","passageId":"p-8a5e4cfb121c67da9d3099f1","quote":"6264 MONITEUR BELGE — 28.01.2009 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Employer whose employment contract with a worker has ended (or whose worker's work has ended).","evidenceIds":["e1","e2"]},"action":{"text":"Still pays the pay for: one public holiday falling within the 14 days after the end of the contract or of the work, if the worker stayed in service without interruption attributable to him or her for 15 days to one month; or the public holidays falling within the 30 days after the end, if the worker stayed in service for more than one month. For workers (arbeiders) of PC 124 both periods are 60 days for the public holidays of 25 December and 1 January (see exceptions).","evidenceIds":["e1","e2","e3","e12","e13","e14","e15"]},"conditions":[{"text":"Days on which there is usually no work do not interrupt the period of service and count towards its length.","evidenceIds":["e4"]}],"exceptions":[{"text":"Construction (PC 124), workers (arbeiders) only: for the pay for the public holidays of 1 January and Christmas, the periods of 14 and 30 days of art. 14, first paragraph, 1° and 2°, are 60 days (art. 2 of the collective agreement of 10 April 2008, no. 87941/CO/124, made generally binding by the royal decree of 24 October 2008). The agreement changes only these periods: the length-of-service conditions, the limit of one holiday for 15 days to one month of service and the two exceptions below stay as art. 14 sets them, and the other public holidays keep the 14 and 30 days.","evidenceIds":["e12","e13","e14","e15","e19"]},{"text":"Not when the worker ends the contract without serious cause or the employer ends it for serious cause, except where the contract ends because of a strike.","evidenceIds":["e5","e6","e7"]},{"text":"The obligation stops as soon as the worker starts working for a new employer.","evidenceIds":["e8"]}],"timing":[{"text":"The archived text carries amendment notes of the royal decree of 23 March 1989 (in force 1 January 1989) and the royal decree of 25 May 1999 (in force 29 June 1999); which part each introduced is not settled from the notes.","evidenceIds":["e9","e10"]},{"text":"The PC 124 agreement is in force from 1 May 2008 (first applied to Christmas 2008) for an indefinite period. Its royal decree was published in the Belgian Official Gazette of 28 January 2009; the general binding force runs from 1 May 2008, less than one year before that publication (art. 32 of the Act of 5 December 1968).","evidenceIds":["e16","e17","e18","e19","e20","e21"]}],"quantities":[{"text":"14 days after the end for 15 days to one month of service (one holiday); 30 days after the end for more than one month of service (all holidays in that window). In PC 124, for workers (arbeiders) and only for 25 December and 1 January: 60 days in both cases.","evidenceIds":["e2","e3","e14","e15"]}],"limitations":["Research package rq-b09204f5561a570a5615fa43d6654d71. Passage p-eaa5a941b4d0181223921aff is art. 14. The extracted text renders 'één' and 'beëindigt' with U+FFFD; quotes stop before or after those characters.","Royal decree of 18 April 1974 laying down the general implementing rules of the Act of 4 January 1974 on public holidays (Belgian Official Gazette 24 April 1974, in force 24 April 1974), archived Justel consolidated Dutch text with updates to 14 February 2008 (title passage p-d8d77d7092eecf5d04fad503). It is legislation (royal decree); no binding-decree question arises. Amendments after 14 February 2008, if any, were not checked; the Justel note shows only text updates to that date.","Arts. 12 and 13 (same source, outside the package) cover holidays during holidays, illness and temporary unemployment; for PC 124 rest days and replacement days, sectoral decisions also apply.","PC 124 agreement no. 87941/CO/124: no later agreement that ends or replaces it was found in the archive; a notice of termination was not checked. It does not cover white-collar employees (bedienden).","For Flie: when an engagement ends, the office could be reminded that public holidays in the next 14 or 30 days (for PC 124 workers 60 days for 25 December and 1 January) may still be payable, unless the worker has started elsewhere; Flie does not compute or decide this.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1999-06-29","evidenceIds":["e11"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 14. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-3932c7a5-d9c7-4c44-833d-94abe386af3b

- inputSha256: `89902c88c6a6216e6c29fd7fd33e1c95c018fda7e5f5c95ea63922141485324a`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-8c2eb12451fe3457205a30cb (cited), royal-decree-2001-01-25/p-1a299f10fdf08b88d0bd075a (cited), royal-decree-2001-01-25/p-1acbc3dbaac192f185b169d8 (context), royal-decree-2001-01-25/p-8056ac40b95752eb359bcd1d (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-30bde18af8d53711a4eca6b4 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-1eb1525e5ec432ad58868ff9 (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-92e71acfd07f624c571d37a8 (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-af822745c8012acade014e6c (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-5d53ac12c308f87d2a0cf13c (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-a6a537999f98c4b0e5e4f71c (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-a20f2f988ec3aad8159b2516 (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-18732b614d81b8ff78e8ca42 (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-3a7b7e90c501076e842a5325 (context), wellbeing-at-work-code-2017/p-ff5861b406fdf77e4959d701 (context), wellbeing-at-work-code-2017/p-aa0e03bae59da47b0a11d80b (cited), wellbeing-at-work-code-2017/p-9a97cb8c4a9b7c252f002552 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-d2cd46d3d5eae98c612d0c37 (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-50076bf2f305417a64338e4d (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-a0bbb390c49b89860e491ab3 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-f40033e419ce78620bdb2938 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-739cae417f250bb9aeb65751 (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-df94be31fb9ca252d11f80f6 (cited), pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13/p-736cbc44f2c1c3c9ae222b26 (context), pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13/p-e2a6f7a129f4505871a634a3 (cited), pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13/p-238879482e27da4fcc09cecb (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-9401d741e0132e1f06f5fa17 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-2cd13a6ca424bd08f5c0c7ca (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-ab008b84ab16a22fa3f351d5 (context), wellbeing-at-work-code-2017/p-7e5e3f75c83ccee2a4f92def (context), wellbeing-at-work-code-2017/p-30a8fb87e84f43be3ba121eb (cited), wellbeing-at-work-code-2017/p-2aedfc5afd1cc9b7f694d1c7 (context), wellbeing-at-work-code-2017/p-887df3f08e1bd749be9530ba (context), wellbeing-at-work-code-2017/p-f8a6106a699af85a56ea7c22 (cited), wellbeing-at-work-code-2017/p-4816483cd189745655d2a0e7 (context), wellbeing-at-work-code-2017/p-c91c062c823529c83049891d (context), wellbeing-at-work-code-2017/p-9bc0a7bc684cb62744262ee8 (cited), wellbeing-at-work-code-2017/p-4895cfdfd4bddcf0c4ddbb37 (cited), wellbeing-at-work-code-2017/p-9cb23d4c0184f4d73c072cf3 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-aa898183eb8e038c68e43c78 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-bcfa9bcdd2cd7729abc2576e (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-14a4015ab345863e6455eb9b (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-93163fab0eb2fc5d1fa601f1 (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-18319ddd8ddc820df53ac7cf (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13/p-3c64a9fea4e8e22f462d554f (cited), pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13/p-703d41671cd2949b5cf51fdd (context), pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13/p-999040e664ff5ca0c227d7f2 (context), pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13/p-877eba2d87084e5891832105 (cited), pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13/p-168cb06348b59b0ba312b805 (cited), pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13/p-a88dcaeb9d84651629a89c6e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3932c7a5-d9c7-4c44-833d-94abe386af3b","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part A item 14 a: where workers must wear special work clothing and cannot reasonably be asked to change elsewhere they have suitable changing rooms (accessible, spacious, with seats, equipped to dry and lock away clothes, separate or separately used by men and women); otherwise each worker has a lockable place for own clothes and belongings. PC 124 employers must in addition provide separate rooms for men and women and in principle two lockers per worker, see the exceptions below","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-1a299f10fdf08b88d0bd075a","quote":"14. a. 2°. De kleedruimten dienen groot genoeg te zijn en zodanig te zijn uitgerust dat de werknemers eventueel"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-1a299f10fdf08b88d0bd075a","quote":"slot en grendel kunnen opbergen."},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-1a299f10fdf08b88d0bd075a","quote":"14. a. 3°. Er dienen aparte kleedruimten voor mannen en vrouwen te worden ingericht of die ruimten dienen"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-8c2eb12451fe3457205a30cb","quote":"14. a. 1°. Indien de werknemers speciale werkkleding moeten dragen en hun uit gezondheids- of"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-8c2eb12451fe3457205a30cb","quote":"betamelijkheidsoverwegingen niet kan worden verzocht zich in een andere ruimte om te kleden, dienen er voor"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-1a299f10fdf08b88d0bd075a","quote":"hen geschikte kleedruimten beschikbaar gesteld te worden."},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-1a299f10fdf08b88d0bd075a","quote":"De kleedruimten dienen gemakkelijk toegankelijk, ruim genoeg en van zitplaatsen voorzien te zijn."},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-1a299f10fdf08b88d0bd075a","quote":"Indien de omstandigheden zulks vereisen (gevaarlijke stoffen, vocht en vuil) dienen werkkleding en eigen kleding"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-1a299f10fdf08b88d0bd075a","quote":"14. a. 4°. Wanneer er geen kleedkamers in de zin van punt 14, a, 1°, eerste alinea, nodig zijn, dient elke"},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-1a299f10fdf08b88d0bd075a","quote":"werknemer te kunnen beschikken over een ruimte waar hij zijn eigen kleding en persoonlijke eigendommen"},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"},{"id":"e13","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-1eb1525e5ec432ad58868ff9","quote":"lavoirs sont aménagés dans des locaux distincts pour les hommes et wasplaatsen moeten voor mannen en vrouwen in afzonderlijke lokalen"},{"id":"e14","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-5d53ac12c308f87d2a0cf13c","quote":"Les équipements sociaux doivent être aménagés dès le début des De sociale voorzieningen moeten ingericht worden vanaf de aanvang"},{"id":"e15","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-18732b614d81b8ff78e8ca42","quote":"l’entrepreneur principal convient dans des accords écrits avec le(s) de hoofdaannemer schriftelijke afspraken met de onderaannemer(s)"},{"id":"e16","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aa0e03bae59da47b0a11d80b","quote":"tijdelijke of mobiele bouwplaatsen;"},{"id":"e17","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-50076bf2f305417a64338e4d","quote":"travail est applicable aux employeurs et aux ouvriers(ières) des bouwplaatsen), is deze collectieve arbeidsovereenkomst van toepassing"},{"id":"e18","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-50076bf2f305417a64338e4d","quote":"Sans préjudice des dispositions de l’annexe III - prescrip- Artikel 1. Onverminderd de bepalingen van de bijlage III"},{"id":"e19","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-92e71acfd07f624c571d37a8","quote":"Chaque ouvrier(ière) doit disposer de deux armoires, une pour les Iedere arbeid(st)er beschikt over twee kleerkasten, de ene voor"},{"id":"e20","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-92e71acfd07f624c571d37a8","quote":"n’existe pas de risque spécifique, il est possible de déroger à cette risico is, kan van deze bepaling afgeweken worden op advies bekomen"},{"id":"e21","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-92e71acfd07f624c571d37a8","quote":"disposition sur avis obtenu après concertation conformément à na overleg overeenkomstig artikel 36 van deze collectieve"},{"id":"e22","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-a20f2f988ec3aad8159b2516","quote":"construction, les équipements sociaux (vestiaires, réfectoires, lavoirs, worden de sociale voorzieningen (kleedkamers, refters, wasplaatsen,"},{"id":"e23","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-739cae417f250bb9aeb65751","quote":"travail, chaque employeur est tenu de demander au préalable l’avis du collectieve arbeidsovereenkomst voorafgaandelijk het advies vragen"},{"id":"e24","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-1eb1525e5ec432ad58868ff9","quote":"Il est interdit d’installer des réfectoires dans les vestiaires ou d’y Het is verboden in de kleedkamers refters in te richten of de"},{"id":"e25","sourceId":"pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13","passageId":"p-e2a6f7a129f4505871a634a3","quote":"mobiel karakter of met een grote geografische spreiding, kleine mobiele avec un vestiaire et un réfectoire, peuvent être installés pour les travaux"},{"id":"e26","sourceId":"pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13","passageId":"p-e2a6f7a129f4505871a634a3","quote":"worden afgeweken van de voorwaarde van artikel 14 dat de refter en de intégrés, il est possible de déroger à la condition de l’article 14 selon"},{"id":"e27","sourceId":"pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13","passageId":"p-e2a6f7a129f4505871a634a3","quote":"voorafgaandelijk ter advies voorgelegd te worden aan de preventie- au préalable pour avis au conseiller en prévention-médecin du travail."},{"id":"e28","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-2cd13a6ca424bd08f5c0c7ca","quote":"pour les travaux de construction de très courte durée, pour les petits worden bij bouwwerken van zeer korte duur en kleine bouwplaatsen (5"},{"id":"e29","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-2cd13a6ca424bd08f5c0c7ca","quote":"Ces modalités sont soumises au préalable pour avis au conseiller en Deze modaliteiten worden voorafgaandelijk ter advies voorgelegd"},{"id":"e30","sourceId":"wellbeing-at-work-code-2017","passageId":"p-30a8fb87e84f43be3ba121eb","quote":"Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan"},{"id":"e31","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f8a6106a699af85a56ea7c22","quote":"de werkgever stelt twee individuele kleerkasten ter beschikking van iedere werknemer die wordt of kan worden blootgesteld :"},{"id":"e32","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9bc0a7bc684cb62744262ee8","quote":"Tenzij uit de resultaten van de risicoanalyse blijkt dat het niet noodzakelijk is, neemt de werkgever bovendien de volgende maatregelen :"},{"id":"e33","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4895cfdfd4bddcf0c4ddbb37","quote":"worden dermate opgeborgen dat de werk- en de beschermkledij de normale kledij niet kunnen besmetten."},{"id":"e34","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-df94be31fb9ca252d11f80f6","quote":"le 1er avril 2016 et remplace la convention collective de travail du 1 april 2016 en vervangt de collectieve arbeidsovereenkomst van"},{"id":"e35","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-df94be31fb9ca252d11f80f6","quote":"Elle est conclue pour une durée indéterminée. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e36","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-14a4015ab345863e6455eb9b","quote":"Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e37","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-d2cd46d3d5eae98c612d0c37","quote":"Donné à Bruxelles, le 2 mai 2017. Gegeven te Brussel, 2 mei 2017."},{"id":"e38","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-93163fab0eb2fc5d1fa601f1","quote":"MONITEUR BELGE — 18.05.2017 — BELGISCH STAATSBLAD 57589"},{"id":"e39","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e40","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e41","sourceId":"pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13","passageId":"p-3c64a9fea4e8e22f462d554f","quote":"9 november 2017. le 9 novembre 2017."},{"id":"e42","sourceId":"pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13","passageId":"p-877eba2d87084e5891832105","quote":"Gegeven te Brussel, 13 juni 2018. Donné à Bruxelles, le 13 juin 2018."},{"id":"e43","sourceId":"pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13","passageId":"p-168cb06348b59b0ba312b805","quote":"54126 BELGISCH STAATSBLAD — 05.07.2018 — MONITEUR BELGE"}],"actor":{"text":"Contractors (aannemers) on temporary or mobile construction sites, who apply annex III through art. 50; the item itself names no actor.","evidenceIds":["e1"]},"action":{"text":"Provide suitable changing rooms, equipped so workers can dry their work clothes and own clothes and lock away their own clothes and belongings, with separate rooms for men and women or separate use. Separate use of one room is not enough for PC 124 employers, subject to the exceptions below.","evidenceIds":["e2","e3","e4","e13"]},"conditions":[{"text":"Applies if workers must wear special work clothing and, for health or decency reasons, cannot be asked to change in another room (14 a 1°); the rooms must be easily accessible, large enough and have seats.","evidenceIds":["e5","e6","e7","e8"]},{"text":"Where circumstances require it (hazardous substances, damp, dirt), work clothes and own clothes and belongings must be kept separately (14 a 2°).","evidenceIds":["e9"]},{"text":"Where no changing rooms are needed under 14 a 1°, each worker must have a place to keep own clothes and personal belongings under lock (14 a 4°).","evidenceIds":["e10","e11"]},{"text":"In PC 124 the facilities are installed from the start of the construction works (art. 9), and the main contractor makes written agreements with the subcontractors on their installation, use and maintenance (art. 3).","evidenceIds":["e14","e15"]}],"exceptions":[{"text":"Annex III applies only to the extent that no specific or stricter provisions exist that were adopted in execution of the Welfare Act (art. 50, last paragraph). Book III, title 1, of the Codex on well-being at work, which holds its general rules on social facilities at workplaces, does not apply to temporary or mobile construction sites (art. III.1-1, second paragraph, 2°).","evidenceIds":["e1","e16"]},{"text":"Agreement of 10 March 2016 of the joint committee for construction (PC 124, no. 133006/CO/124): it applies to the employers and manual workers of PC 124 without prejudice to annex III (art. 1), so for them its rules come on top of the decree. It does not apply to other employers or to white-collar workers.","evidenceIds":["e17","e18"]},{"text":"Men and women in PC 124: changing rooms and washing places must be set up in separate rooms for men and women (art. 14). The alternative of the decree, one room used separately, is therefore not open to these employers.","evidenceIds":["e13"]},{"text":"Lockers in PC 124: each worker has two individual lockable lockers, one for work clothes and one for own clothes, also where the circumstances of item 14 a 2° are absent. One locker is enough only if there is no specific risk and on advice obtained after the consultation of art. 36 (art. 15). The agreement does not make its rules on changing rooms and lockers depend on special work clothing.","evidenceIds":["e19","e20","e21","e22","e23"]},{"text":"Meals: in PC 124 no refectory may be set up in the changing room and workers may not be allowed to eat there (art. 14). Exceptionally, on sites of a mobile character or with a large geographical spread (among others road, rail and utility works), a small mobile unit may combine changing room and refectory without this separation, after prior advice of the prevention adviser-occupational physician (art. 30bis).","evidenceIds":["e24","e25","e26","e27"]},{"text":"Very short works and small sites (5 workers), PC 124: very exceptionally, because the activities are brief and applying the rules is materially impossible, the practical terms of the agreement may be adapted. The adapted terms are first submitted to the prevention adviser-occupational physician for advice (art. 30).","evidenceIds":["e28","e29"]},{"text":"Carcinogenic, mutagenic, reprotoxic or endocrine-disrupting agents: the employer gives each worker who is or may be exposed two individual lockers, one for work clothes and one for town clothes (Codex, art. VI.2-9, 2°), so the single-locker option does not apply. For asbestos work, clothing is stored so that work and protective clothes cannot contaminate normal clothes, unless the risk analysis shows that this is not needed (art. VI.3-38, § 3, d; see lk-52fbd6c4-4e8b-46e8-baa5-1823df4ce219).","evidenceIds":["e30","e31","e32","e33"]}],"timing":[{"text":"The agreement of 10 March 2016 took effect on 1 April 2016 for an indefinite period (art. 37). The royal decree of 2 May 2017 (Belgian Official Gazette of 18 May 2017) made it generally binding. Such a decree works back to the start of the agreement, but never more than one year before its publication (Act of 5 December 1968, art. 32), so the general binding force runs from 18 May 2016. Art. 30bis was added by the agreement of 9 November 2017 (no. 142851/CO/124), generally binding from that date under the royal decree of 13 June 2018 (Belgian Official Gazette of 5 July 2018).","evidenceIds":["e34","e35","e36","e37","e38","e39","e40","e41","e42","e43"]}],"quantities":[{"text":"PC 124: two lockers per worker (one in the case of the exception of art. 15).","evidenceIds":["e19","e20"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part A items 13 to 18; context passage p-fa36f16447307b86d6f1f33a (art. 50).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 10 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-10: split from the compound record lk-05fa116e-3194-4051-a634-b02ab553cb53 (annex III part A items 13 to 18), which two independent reviews found bundled obligations with different triggers; this record states one item and its own trigger. The original keeps its text and history.","Annex III sets minimum requirements. The agreement of PC 124 also sets rules on construction, temperature, lighting, cleaning and prior consultation (arts. 4 to 12 and 36) that are not all stated here. No later agreement that ends or replaces the agreement of 10 March 2016 was found in the archive; an end that is not archived cannot be excluded. Not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-05fa116e-3194-4051-a634-b02ab553cb53","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"],"note":"Atomic successor: one item of annex III part A, taken from the same passages as the evidence of the compound original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e12"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 50, annex III, part A."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed

- inputSha256: `955ae7077591a1527fa88af4e25d642bc38a7d867d179f92092d02ac2a0e545a`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-1acbc3dbaac192f185b169d8 (context), royal-decree-2001-01-25/p-4bf56afcac5089d123a6d1d7 (cited), royal-decree-2001-01-25/p-6fa04e9e4ef69b239f221ec0 (cited), royal-decree-2001-01-25/p-01f5bedfc59dda7a7a2c1483 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-f6c1d26472951b45cafcbca5 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-95b92807eaee5099ebf1e28b (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-4ffd2e8973aab897bc3efce6 (cited), wellbeing-at-work-code-2017/p-887df3f08e1bd749be9530ba (context), wellbeing-at-work-code-2017/p-f8a6106a699af85a56ea7c22 (cited), wellbeing-at-work-code-2017/p-4816483cd189745655d2a0e7 (context), wellbeing-at-work-code-2017/p-05ab469a818f0e652c36fd31 (context), wellbeing-at-work-code-2017/p-c505ba24316ffc70930eec4e (cited), wellbeing-at-work-code-2017/p-b7c4a6cb2c1bc9b0c082a598 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-d2cd46d3d5eae98c612d0c37 (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-50076bf2f305417a64338e4d (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-a20f2f988ec3aad8159b2516 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-bcb3358b2cf8ba5d189e95b3 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-cfa024bc550a26af3b521eaf (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-f69f718193d9da14cfa8e590 (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-2cd792d8dddb6cbe6d2c847c (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-f40033e419ce78620bdb2938 (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-739cae417f250bb9aeb65751 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-9401d741e0132e1f06f5fa17 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-2cd13a6ca424bd08f5c0c7ca (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-ab008b84ab16a22fa3f351d5 (context), wellbeing-at-work-code-2017/p-7e5e3f75c83ccee2a4f92def (context), wellbeing-at-work-code-2017/p-30a8fb87e84f43be3ba121eb (cited), wellbeing-at-work-code-2017/p-2aedfc5afd1cc9b7f694d1c7 (context), wellbeing-at-work-code-2017/p-c9d0a4d1eb521cbf009539ef (context), wellbeing-at-work-code-2017/p-a051239207105fe89a1e49de (cited), wellbeing-at-work-code-2017/p-cf47b6219c6204e3073b8923 (context), wellbeing-at-work-code-2017/p-c91c062c823529c83049891d (context), wellbeing-at-work-code-2017/p-9bc0a7bc684cb62744262ee8 (cited), wellbeing-at-work-code-2017/p-4895cfdfd4bddcf0c4ddbb37 (cited), wellbeing-at-work-code-2017/p-9cb23d4c0184f4d73c072cf3 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-df94be31fb9ca252d11f80f6 (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-aa898183eb8e038c68e43c78 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-bcfa9bcdd2cd7729abc2576e (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-14a4015ab345863e6455eb9b (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-93163fab0eb2fc5d1fa601f1 (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-18319ddd8ddc820df53ac7cf (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part A item 18 b: workers must be able to have enough drinking water, and where appropriate another suitable non-alcoholic drink, on the site, in the various rooms and near the workplace. PC 124 employers must also give free hot drinks below 5 °C outdoors and free cool drinks when the outdoor temperature requires it, see the exceptions below","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-4bf56afcac5089d123a6d1d7","quote":"18. b. De werknemers dienen zowel op de bouwplaats, als in de verschillende ruimten en in de nabijheid van de"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-6fa04e9e4ef69b239f221ec0","quote":"werkplek, over voldoende drinkwater en eventueel over een andere geschikte, alcoholvrije drank te kunnen"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"},{"id":"e5","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-95b92807eaee5099ebf1e28b","quote":"ment distribuées aux ouvriers(ières) lorsque la température extérieure onder de arbeid(st)ers kosteloos warme dranken verdeeld wanneer de"},{"id":"e6","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-95b92807eaee5099ebf1e28b","quote":"est inférieure à 5o C. buitentemperatuur minder dan 5o C bedraagt."},{"id":"e7","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-95b92807eaee5099ebf1e28b","quote":"dans tous les cas lorsque la température extérieure le requiert, des arbeidsgeneesheer en in elk geval wanneer de buitentemperatuur het"},{"id":"e8","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-95b92807eaee5099ebf1e28b","quote":"boissons fraîches ou chaudes sont distribuées gratuitement aux vereist, onder arbeid(st)ers kosteloos gekoelde dranken verdeeld."},{"id":"e9","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f8a6106a699af85a56ea7c22","quote":"bestaat, verbiedt de werkgever uitdrukkelijk de werknemers :\na) het gebruik van maaltijden en drank;"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-c505ba24316ffc70930eec4e","quote":"de werkgever zorgt, zonder kosten voor de werknemers, voor de verdeling van verfrissende dranken, overeenkomstig het advies van de"},{"id":"e11","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-50076bf2f305417a64338e4d","quote":"travail est applicable aux employeurs et aux ouvriers(ières) des bouwplaatsen), is deze collectieve arbeidsovereenkomst van toepassing"},{"id":"e12","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-50076bf2f305417a64338e4d","quote":"Sans préjudice des dispositions de l’annexe III - prescrip- Artikel 1. Onverminderd de bepalingen van de bijlage III"},{"id":"e13","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-4ffd2e8973aab897bc3efce6","quote":"Des gobelets individuels, éventuellement du type jetable, Art. 33. Individuele drinkbekertjes, eventueel van het"},{"id":"e14","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-f69f718193d9da14cfa8e590","quote":"- d’un poste d’eau potable; - een drinkwatervoorziening;"},{"id":"e15","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-f40033e419ce78620bdb2938","quote":"Il est interdit de mettre des boissons alcoolisées à la Art. 35. Het is verboden alcoholische dranken ter beschikking te"},{"id":"e16","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-2cd13a6ca424bd08f5c0c7ca","quote":"pour les travaux de construction de très courte durée, pour les petits worden bij bouwwerken van zeer korte duur en kleine bouwplaatsen (5"},{"id":"e17","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-2cd13a6ca424bd08f5c0c7ca","quote":"Ces modalités sont soumises au préalable pour avis au conseiller en Deze modaliteiten worden voorafgaandelijk ter advies voorgelegd"},{"id":"e18","sourceId":"wellbeing-at-work-code-2017","passageId":"p-30a8fb87e84f43be3ba121eb","quote":"Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan"},{"id":"e19","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a051239207105fe89a1e49de","quote":"de werknemers verbieden te eten of te drinken in werkzones waar een kans op besmetting met biologische agentia bestaat;"},{"id":"e20","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9bc0a7bc684cb62744262ee8","quote":"Tenzij uit de resultaten van de risicoanalyse blijkt dat het niet noodzakelijk is, neemt de werkgever bovendien de volgende maatregelen :"},{"id":"e21","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4895cfdfd4bddcf0c4ddbb37","quote":"er worden ruimtes ingericht waar de werknemers zonder gevaar voor besmetting door asbestvezels kunnen eten en drinken;"},{"id":"e22","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-df94be31fb9ca252d11f80f6","quote":"le 1er avril 2016 et remplace la convention collective de travail du 1 april 2016 en vervangt de collectieve arbeidsovereenkomst van"},{"id":"e23","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-df94be31fb9ca252d11f80f6","quote":"Elle est conclue pour une durée indéterminée. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e24","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-14a4015ab345863e6455eb9b","quote":"Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e25","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-d2cd46d3d5eae98c612d0c37","quote":"Donné à Bruxelles, le 2 mai 2017. Gegeven te Brussel, 2 mei 2017."},{"id":"e26","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-93163fab0eb2fc5d1fa601f1","quote":"MONITEUR BELGE — 18.05.2017 — BELGISCH STAATSBLAD 57589"},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e28","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Contractors (aannemers) on temporary or mobile construction sites, who apply annex III through art. 50; the item itself names no actor.","evidenceIds":["e1"]},"action":{"text":"Ensure workers can have enough drinking water, and where appropriate another suitable non-alcoholic drink, on the site, in the various rooms and near the workplace. For PC 124 employers free hot or cool drinks are compulsory in some weather. In zones with certain dangerous agents every employer must forbid drinking, see the exceptions below.","evidenceIds":["e2","e3","e5","e6","e7","e8","e9"]},"exceptions":[{"text":"Annex III applies only to the extent that no specific or stricter provisions exist that were adopted in execution of the Welfare Act (art. 50, last paragraph). The rules of the Codex on well-being at work on heat and on contaminated zones, stated below, apply next to it.","evidenceIds":["e1","e10","e9"]},{"text":"Agreement of 10 March 2016 of the joint committee for construction (PC 124, no. 133006/CO/124): it applies to the employers and manual workers of PC 124 without prejudice to annex III (art. 1), so for them its rules come on top of the decree. It does not apply to other employers or to white-collar workers.","evidenceIds":["e11","e12"]},{"text":"Cold in PC 124: hot drinks are distributed to the workers free of charge when the outdoor temperature is below 5 °C (art. 32).","evidenceIds":["e5","e6"]},{"text":"Warm weather in PC 124: cool drinks are distributed free of charge on the advice of the prevention adviser-occupational physician, and in any case when the outdoor temperature requires it (art. 32). The Dutch text names cool drinks, the French text cool or hot drinks; the agreement sets no temperature for this.","evidenceIds":["e7","e8"]},{"text":"Supply in PC 124: individual cups, which may be disposable, must be provided at easily reachable points (art. 33), the refectory has a drinking water supply (art. 18), and alcoholic drinks may not be made available (art. 35).","evidenceIds":["e13","e14","e15"]},{"text":"Very short works and small sites (5 workers), PC 124: very exceptionally, because the activities are brief and applying the rules is materially impossible, the practical terms of the agreement may be adapted. The adapted terms are first submitted to the prevention adviser-occupational physician for advice (art. 30).","evidenceIds":["e16","e17"]},{"text":"Heat above the action values of the Codex: the employer distributes refreshing drinks free of charge, following the advice of the prevention adviser-occupational physician (art. V.1-11, 3°; see lk-b0ce9f4b-91f3-4475-ab4e-80e7995f0530).","evidenceIds":["e10"]},{"text":"No drinking in some zones: in zones with a risk of exposure to carcinogenic, mutagenic, reprotoxic or endocrine-disrupting agents (Codex, art. VI.2-9, 1°) and in work zones with a chance of contamination by biological agents (art. VII.1-33, 1°) the employer must forbid drinking, so the drinks are offered outside them. For asbestos work, spaces are set up to eat and drink without contamination, unless the risk analysis shows that this is not needed (art. VI.3-38, § 3, c; see lk-52fbd6c4-4e8b-46e8-baa5-1823df4ce219).","evidenceIds":["e18","e9","e19","e20","e21"]}],"timing":[{"text":"The agreement of 10 March 2016 took effect on 1 April 2016 for an indefinite period (art. 37). The royal decree of 2 May 2017 (Belgian Official Gazette of 18 May 2017) made it generally binding. Such a decree works back to the start of the agreement, but never more than one year before its publication (Act of 5 December 1968, art. 32), so the general binding force runs from 18 May 2016.","evidenceIds":["e22","e23","e24","e25","e26","e27","e28"]}],"quantities":[{"text":"PC 124: free hot drinks when the outdoor temperature is below 5 °C.","evidenceIds":["e5","e6"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part A items 13 to 18; context passage p-fa36f16447307b86d6f1f33a (art. 50).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 10 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-10: split from the compound record lk-05fa116e-3194-4051-a634-b02ab553cb53 (annex III part A items 13 to 18), which two independent reviews found bundled obligations with different triggers; this record states one item and its own trigger. The original keeps its text and history.","Annex III sets minimum requirements. The other rules of the Codex on heat and cold (book V, title 1) are not all stated here. No later agreement that ends or replaces the agreement of 10 March 2016 was found in the archive; an end that is not archived cannot be excluded. Not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-05fa116e-3194-4051-a634-b02ab553cb53","evidenceIds":["e2","e3"],"note":"Atomic successor: one item of annex III part A, taken from the same passages as the evidence of the compound original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e4"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 50, annex III, part A."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-8f79d378-3db7-4777-a06d-3da16dfc4694

- inputSha256: `5d359fa4f6be86f21436d2b1d1a5e937e5b5f876956acb932d9b5e43b47519d7`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-dc37f398313443a9e9d179f2 (context), procurement-execution-rules-2013/p-5344b71735999c5cb7bc0646 (cited), procurement-execution-rules-2013/p-79ed2856a266ed4661965719 (cited), procurement-execution-rules-2013/p-2ac228f5e0746d564f9bc57d (cited), procurement-execution-rules-2013/p-5de9f996cbb94918fbf3c5b1 (context), procurement-execution-rules-2013/p-054f1f2822c6c3e3c25aaf26 (context), procurement-execution-rules-2013/p-253c21c86a32dee3d737559c (cited), procurement-execution-rules-2013/p-a67d679f6949cce4d76cffbc (context), procurement-execution-rules-2013/p-687e9c41fa71a29389a3f9d3 (context), procurement-execution-rules-2013/p-626479b47b613f99a8d9c3cc (cited), procurement-execution-rules-2013/p-c267095f6bf096c5a4676eed (cited), procurement-execution-rules-2013/p-df08a8fb5b48dfc2a54f97dc (context), procurement-execution-rules-2013/p-49626168acd18c7d4c043347 (context), procurement-execution-rules-2013/p-041a695ad852bd4638844e55 (cited), procurement-execution-rules-2013/p-94cd42a1a71ea52b01e0aabf (cited), procurement-execution-rules-2013/p-7395662c4aeb2fd583ec1204 (context), procurement-execution-rules-2013/p-df32bc6a18320ae6dde16114 (context), procurement-execution-rules-2013/p-8ca50529d8587c67a20483a8 (cited), procurement-execution-rules-2013/p-8bdf5587920e0a6def7a45ba (context), procurement-execution-rules-2013/p-74f4dacf3cbe99cea51b5afe (cited), procurement-execution-rules-2013/p-2c637bd9a99e2b743ead9cc5 (cited), procurement-execution-rules-2013/p-5adf585081345a774a73d001 (context), procurement-execution-rules-2013/p-5b0d549d9254dd0a6e03fb17 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8f79d378-3db7-4777-a06d-3da16dfc4694","kind":"financial","title":"Royal decree of 14 January 2013, art. 45: unless the contract documents or the decree itself set a special penalty, each defective performance of a public contract gives rise to a general penalty of 0.07 percent of the original contract amount (EUR 40 to 400) once, or, where the defective performance must be undone immediately, 0.02 percent (EUR 20 to 200) per day, applied from the third day after the registered or equivalent sending of art. 44 § 2 until the defect ends, and only when no justification was accepted or given in time","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-f8914123-76ae-408a-ad42-755998d8c635","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-5344b71735999c5cb7bc0646","quote":"De opdrachtdocumenten kunnen voorzien in de toepassing van een bijzondere straf voor elke gebrekkige uitvoering."},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-5344b71735999c5cb7bc0646","quote":"Elke gebrekkige uitvoering waarvoor niet in een bijzondere straf is voorzien, geeft aanleiding tot een algemene straf die"},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-5344b71735999c5cb7bc0646","quote":"eenmalig is en 0,07 procent bedraagt van"},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-5344b71735999c5cb7bc0646","quote":"met een minimum van veertig euro en een maximum van vierhonderd euro, of"},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-5344b71735999c5cb7bc0646","quote":"dagelijks is en 0,02 procent bedraagt van"},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-5344b71735999c5cb7bc0646","quote":"met een minimum van twintig euro en een maximum van tweehonderd euro, wanneer de gebrekkige uitvoering onmiddellijk ongedaan moet worden gemaakt."},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-5344b71735999c5cb7bc0646","quote":"Deze straf wordt toegepast vanaf de derde dag na de datum van afgifte van de"},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-5344b71735999c5cb7bc0646","quote":"tot en met de dag waarop aan de gebrekkige uitvoering een einde werd gesteld door toedoen van de opdrachtnemer of van de"},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-5344b71735999c5cb7bc0646","quote":"De paragrafen 1 en 2 zijn van toepassing wanneer geen enkele rechtvaardiging werd aanvaard of wanneer deze rechtvaardiging niet binnen de termijn vereist door artikel 44"},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-5344b71735999c5cb7bc0646","quote":"KB 2018-04-15/01, art. 8, 005; Inwerkingtreding : 28-04-2018"},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-2ac228f5e0746d564f9bc57d","quote":"De belasting over de toegevoegde waarde wordt niet in aanmerking genomen in de berekeningsbasis van de in artikel 45 bedoelde bijzondere of algemene straf"},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-79ed2856a266ed4661965719","quote":"De vertragingsboetes zijn onafhankelijk van de in artikel 45 bedoelde straffen."},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-5344b71735999c5cb7bc0646","quote":"<KB 2018-04-15/01, art. 8, 005; Inwerkingtreding : 28-04-2018>"},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-2ac228f5e0746d564f9bc57d","quote":"<Ingevoegd bij KB 2017-06-22/01, art. 24, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e15","sourceId":"procurement-execution-rules-2013","passageId":"p-253c21c86a32dee3d737559c","quote":"Inwerkingtreding : 1 juli 2013"},{"id":"e16","sourceId":"procurement-execution-rules-2013","passageId":"p-626479b47b613f99a8d9c3cc","quote":"De artikelen 38/1 en 38/19 zijn eveneens van toepassing op de opdrachten die werden bekendgemaakt of hadden moeten worden bekendgemaakt vóór 30 juni 2017, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, nog vóór die datum werd uitgenodigd tot het indienen van een offerte."},{"id":"e17","sourceId":"procurement-execution-rules-2013","passageId":"p-c267095f6bf096c5a4676eed","quote":"Het artikel 38/2 is eveneens van toepassing op de opdrachten die werden bekendgemaakt of hadden moeten worden bekendgemaakt vóór 30 juni 2017, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, nog vóór die datum werd uitgenodigd tot het indienen van een offerte."},{"id":"e18","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"geeft elke inbreuk op de in de eerste paragraaf bedoelde vervangingsplicht of op de in de tweede paragraaf bedoelde verplichting om de nodige maatregelen te nemen teneinde in de vervanging te voorzien, aanleiding tot de toepassing van een straf die dagelijks is en 0,2 procent bedraagt van"},{"id":"e19","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"Deze straf wordt toegepast vanaf de vijftiende dag na de datum van verzending van de aangetekende zending"},{"id":"e20","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"5.000 euro per dag wanneer het een opdracht betreft waarvan de oorspronkelijke aannemingssom lager is dan 10.000.000 euro;"},{"id":"e21","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"10.000 euro per dag wanneer het een opdracht betreft waarvan"},{"id":"e22","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"gelijk is aan of hoger is dan 10.000.000 euro."},{"id":"e23","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"geeft elke niet-naleving van dit artikel, aanleiding tot de toepassing van een straf die dagelijks is en 0,2 procent bedraagt van"},{"id":"e24","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"Deze straf wordt toegepast vanaf de vijftiende dag na de datum van verzending van de aangetekende zending"},{"id":"e25","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"5.000 euro per dag wanneer het een opdracht betreft waarvan de oorspronkelijke aannemingssom lager is dan 10.000.000 euro;"},{"id":"e26","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"10.000 euro per dag wanneer het een opdracht betreft waarvan"},{"id":"e27","sourceId":"procurement-execution-rules-2013","passageId":"p-94cd42a1a71ea52b01e0aabf","quote":"gelijk is aan of hoger is dan 10.000.000 euro."},{"id":"e28","sourceId":"procurement-execution-rules-2013","passageId":"p-8ca50529d8587c67a20483a8","quote":"In dat geval wordt een straf opgelegd ten belope van twee procent van het oorspronkelijke opdrachtbedrag;"},{"id":"e29","sourceId":"procurement-execution-rules-2013","passageId":"p-2c637bd9a99e2b743ead9cc5","quote":"De opdrachtnemer verkrijgt de gedeeltelijke teruggave van de straffen in geval van een wanverhouding tussen het bedrag van de toegepaste straffen en de omvang van de gebrekkige uitvoering."},{"id":"e30","sourceId":"procurement-execution-rules-2013","passageId":"p-2c637bd9a99e2b743ead9cc5","quote":"alles in het werk heeft gesteld om de gebrekkige uitvoering zo vlug mogelijk te verhelpen."},{"id":"e31","sourceId":"procurement-execution-rules-2013","passageId":"p-2c637bd9a99e2b743ead9cc5","quote":"Op straffe van verval wordt elke aanvraag tot teruggave van de straffen schriftelijk ingediend, binnen de termijnen bepaald in artikel 50"},{"id":"e32","sourceId":"procurement-execution-rules-2013","passageId":"p-74f4dacf3cbe99cea51b5afe","quote":"uiterlijk negentig dagen te rekenen vanaf :"},{"id":"e33","sourceId":"procurement-execution-rules-2013","passageId":"p-74f4dacf3cbe99cea51b5afe","quote":"de enige betaling of de betaling die voor saldo werd aangegeven, wat de opdrachten voor werken betreft;"}],"actor":{"text":"Contracting authority (aanbesteder) applying penalties to the contractor (opdrachtnemer) of a public contract for defective performance.","evidenceIds":["e2","e8"]},"action":{"text":"Each defective performance for which no special penalty is provided gives rise to a general penalty: either one-off, or daily where the defective performance must be undone immediately, subject to the exceptions below.","evidenceIds":["e2","e3","e5","e6"]},"conditions":[{"text":"Applies when no justification was accepted, or no justification was given within the period required by art. 44 § 2.","evidenceIds":["e9"]},{"text":"The daily penalty applies where the defective performance must be undone immediately; otherwise the one-off penalty applies.","evidenceIds":["e5","e6"]},{"text":"Delay penalties (art. 46) are independent of these penalties.","evidenceIds":["e12"]}],"exceptions":[{"text":"The contract documents may provide a special penalty for each defective performance instead of the general penalty.","evidenceIds":["e1","e2"]},{"text":"Subcontractors: the decree itself sets a much higher daily penalty for not replacing a subcontractor in an exclusion situation, or not taking the measures needed for its replacement (art. 12/2, § 4; lk-94ad8a63-4a81-46ca-8477-2859624c323b), and for any breach of the subcontracting ban and chain limits (art. 12/3, § 3; lk-ebb90f10-f233-4f93-9f1b-eebd9bf42b5a). It is 0.2 percent of the original contract amount per day, from the fifteenth day after the sending of art. 44 § 2 up to and including the day the breach ends, with a maximum of EUR 5,000 per day for a contract below EUR 10,000,000 and EUR 10,000 per day for one of EUR 10,000,000 or more.","evidenceIds":["e18","e19","e20","e21","e22","e23","e24","e25","e26","e27"]},{"text":"Performance bond: where the contractor does not lodge the bond within the final fifteen days after the notice of default and the authority forms it itself by deductions, the penalty is two percent of the original contract amount (art. 29, second paragraph, 1°; lk-f990fcd3-792d-464e-ae84-a90b68652361).","evidenceIds":["e28"]},{"text":"Refund (art. 51): the contractor obtains a partial refund of penalties that are out of proportion to the extent of the defective performance, if it did everything to remedy the defect as quickly as possible and applies in writing, on pain of forfeiture, within the period of art. 50 § 3 (for works at the latest ninety days from the only payment or the payment stated to be the balance).","evidenceIds":["e29","e30","e31","e32","e33"]}],"timing":[{"text":"The general penalty applies from the third day after the date the registered sending, or electronic sending equally guaranteeing the exact date, of art. 44 § 2 was handed in, up to and including the day the defective performance was ended by the contractor or the authority itself.","evidenceIds":["e7","e8"]},{"text":"The base 'original contract amount' results from the royal decree of 15 April 2018, art. 8, in force 28 April 2018.","evidenceIds":["e10"]}],"quantities":[{"text":"One-off: 0.07 percent of the original contract amount, minimum EUR 40 and maximum EUR 400. Daily: 0.02 percent of the original contract amount, minimum EUR 20 and maximum EUR 200. VAT is excluded from the calculation base (art. 46/1).","evidenceIds":["e3","e4","e5","e6","e11"]}],"limitations":["Split from lk-bb6f566c-0992-4b97-9f09-6ac11cac0d32 (LR5 improvement 2026-12-10, review package lp-df5d103939e5346bda5d9887). The original record held several independently amendable articles of the royal decree of 14 January 2013 with different actors as one bundle; it stays as history and its earlier review binds only that original. This record states art. 45 only (general penalty), with the daily-penalty condition in the title and the VAT exclusion of art. 46/1.","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 10 December 2026 were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, subject to art. 6; art. 6 lists exclusions), and many provisions may be derogated from in the contract documents under art. 9; private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","Quotes ending 'van' are cut at the bracketed amendment marker before 'het oorspronkelijke opdrachtbedrag'. Arts. 47 to 49 (ex officio measures) were not read here.","Research proposition only: not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-bb6f566c-0992-4b97-9f09-6ac11cac0d32","evidenceIds":["e1","e3","e4","e5","e6","e7","e9"],"note":"Atomic successor: art. 45 only (special and general penalty)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-04-28","evidenceIds":["e13","e14","e15","e16","e17"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 45, Art. 46/1, Art. 46. An earlier wording may have applied before this date. Arts. 161 and 161/1 extend only arts. 38/1, 38/2 and 38/19 to contracts that were or should have been published before 30 June 2017 or, where no prior publication was required, for which tenders were invited before that date. This indicates that the wording of 30 June 2017 quoted in this record does not reach those older contracts, for which the earlier wording can still apply. The first-application clause of the royal decree of 22 June 2017 itself is not archived and was not read."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-92450aa4-8507-4947-b844-562054873c27

- inputSha256: `d8064f68b664dbeeaba3ad1138a62e8cbb4a3f1b0132eae48d60950ddea24896`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-1a299f10fdf08b88d0bd075a (context), royal-decree-2001-01-25/p-1acbc3dbaac192f185b169d8 (cited), royal-decree-2001-01-25/p-4bf56afcac5089d123a6d1d7 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-a176114725c5a7660b46d6fa (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-ee63122df4eb772e21812041 (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-3a61b07798686a5bf778063d (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-af822745c8012acade014e6c (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-5d53ac12c308f87d2a0cf13c (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-a6a537999f98c4b0e5e4f71c (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-a20f2f988ec3aad8159b2516 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-18732b614d81b8ff78e8ca42 (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-3a7b7e90c501076e842a5325 (context), wellbeing-at-work-code-2017/p-ff5861b406fdf77e4959d701 (context), wellbeing-at-work-code-2017/p-aa0e03bae59da47b0a11d80b (cited), wellbeing-at-work-code-2017/p-9a97cb8c4a9b7c252f002552 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-d2cd46d3d5eae98c612d0c37 (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-50076bf2f305417a64338e4d (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-295da472d54497b037e304b5 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-2cd13a6ca424bd08f5c0c7ca (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-ab008b84ab16a22fa3f351d5 (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-f6c1d26472951b45cafcbca5 (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-95b92807eaee5099ebf1e28b (context), pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13/p-736cbc44f2c1c3c9ae222b26 (context), pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13/p-e2a6f7a129f4505871a634a3 (cited), pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13/p-238879482e27da4fcc09cecb (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-9401d741e0132e1f06f5fa17 (context), wellbeing-at-work-code-2017/p-c9d0a4d1eb521cbf009539ef (context), wellbeing-at-work-code-2017/p-a051239207105fe89a1e49de (cited), wellbeing-at-work-code-2017/p-cf47b6219c6204e3073b8923 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-739cae417f250bb9aeb65751 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-df94be31fb9ca252d11f80f6 (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-aa898183eb8e038c68e43c78 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-bcfa9bcdd2cd7729abc2576e (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-14a4015ab345863e6455eb9b (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-93163fab0eb2fc5d1fa601f1 (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-18319ddd8ddc820df53ac7cf (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13/p-3c64a9fea4e8e22f462d554f (cited), pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13/p-703d41671cd2949b5cf51fdd (context), pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13/p-999040e664ff5ca0c227d7f2 (context), pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13/p-877eba2d87084e5891832105 (cited), pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13/p-168cb06348b59b0ba312b805 (cited), pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13/p-a88dcaeb9d84651629a89c6e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-92450aa4-8507-4947-b844-562054873c27","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part A item 14 c: workers can use, near their workplace, special rooms with enough toilets and washbasins, separate for men and women or separately used. PC 124 employers must provide at least one toilet per 15 workers, one urinal per 10 workers and one washbasin per four toilets or urinals, see the exceptions below","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"De werknemers dienen in de nabijheid van hun werkplek te kunnen beschikken over verpozingsruimten,"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"kleedkamers en douche- of wasruimten en speciale ruimten voorzien van voldoende toiletten en wastafels."},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"Voor mannen en vrouwen dienen aparte toiletten te worden ingericht of de toiletten dienen gescheiden te"},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"},{"id":"e6","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-ee63122df4eb772e21812041","quote":"Il doit y avoir au minimum 1 toilette pour 15 personnes et 1 urinoir Er moet ten minste 1 toilet per 15 arbeid(st)ers zijn en 1 urinoir per 10"},{"id":"e7","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-ee63122df4eb772e21812041","quote":"Il y a un lavabo pour 4 toilettes ou urinoirs. Per 4 toiletten of urinoirs is er één wastafel."},{"id":"e8","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-5d53ac12c308f87d2a0cf13c","quote":"Les équipements sociaux doivent être aménagés dès le début des De sociale voorzieningen moeten ingericht worden vanaf de aanvang"},{"id":"e9","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-18732b614d81b8ff78e8ca42","quote":"l’entrepreneur principal convient dans des accords écrits avec le(s) de hoofdaannemer schriftelijke afspraken met de onderaannemer(s)"},{"id":"e10","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aa0e03bae59da47b0a11d80b","quote":"tijdelijke of mobiele bouwplaatsen;"},{"id":"e11","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-50076bf2f305417a64338e4d","quote":"travail est applicable aux employeurs et aux ouvriers(ières) des bouwplaatsen), is deze collectieve arbeidsovereenkomst van toepassing"},{"id":"e12","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-50076bf2f305417a64338e4d","quote":"Sans préjudice des dispositions de l’annexe III - prescrip- Artikel 1. Onverminderd de bepalingen van de bijlage III"},{"id":"e13","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-ee63122df4eb772e21812041","quote":"Les urinoirs peuvent être remplacés par des toilettes. De urinoirs mogen vervangen worden door toiletten."},{"id":"e14","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-a176114725c5a7660b46d6fa","quote":"chantier; elles doivent être situées aussi près que possible du poste de plaats, zo dicht als mogelijk bij de arbeidspost, ongeacht de aard van"},{"id":"e15","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-ee63122df4eb772e21812041","quote":"donner directement accès aux réfectoires et aux vestiaires. verlenen tot refters en kleedkamers."},{"id":"e16","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-ab008b84ab16a22fa3f351d5","quote":"S’il est impossible d’installer des toilettes standard à proximité du Indien het onmogelijk is standaardtoiletten dicht bij de arbeidspost te"},{"id":"e17","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-ab008b84ab16a22fa3f351d5","quote":"poste de travail, il est possible d’opter en complément pour des travaux installeren, kan aanvullend voor wegenwerken en omvangrijke bouw-"},{"id":"e18","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-ab008b84ab16a22fa3f351d5","quote":"Il doit y avoir au minimum 1 cabine pour 10 ouvriers(ières). Er moet minstens 1 cabine zijn per 10 arbeid(st)ers."},{"id":"e19","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-f6c1d26472951b45cafcbca5","quote":"toilettes sont également prévues à proximité du réfectoire. tevens toiletten voorzien bij de refter."},{"id":"e20","sourceId":"pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13","passageId":"p-e2a6f7a129f4505871a634a3","quote":"mobiel karakter of met een grote geografische spreiding, kleine mobiele avec un vestiaire et un réfectoire, peuvent être installés pour les travaux"},{"id":"e21","sourceId":"pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13","passageId":"p-e2a6f7a129f4505871a634a3","quote":"Niettemin dienen op deze bouwplaatsen volgende sociale voorzie- Néanmoins, les équipements sociaux suivants doivent toujours être"},{"id":"e22","sourceId":"pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13","passageId":"p-e2a6f7a129f4505871a634a3","quote":"- standaardtoiletten of chemische toiletten dicht bij de werkpost. - des toilettes standard ou chimiques à proximité du poste de travail."},{"id":"e23","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-2cd13a6ca424bd08f5c0c7ca","quote":"pour les travaux de construction de très courte durée, pour les petits worden bij bouwwerken van zeer korte duur en kleine bouwplaatsen (5"},{"id":"e24","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-2cd13a6ca424bd08f5c0c7ca","quote":"Ces modalités sont soumises au préalable pour avis au conseiller en Deze modaliteiten worden voorafgaandelijk ter advies voorgelegd"},{"id":"e25","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a051239207105fe89a1e49de","quote":"er passende en voldoende was- en toiletfaciliteiten ter beschikking stellen van de werknemers, met indien nodig oogdouches of huidantiseptica;"},{"id":"e26","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-df94be31fb9ca252d11f80f6","quote":"le 1er avril 2016 et remplace la convention collective de travail du 1 april 2016 en vervangt de collectieve arbeidsovereenkomst van"},{"id":"e27","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-df94be31fb9ca252d11f80f6","quote":"Elle est conclue pour une durée indéterminée. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e28","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-14a4015ab345863e6455eb9b","quote":"Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e29","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-d2cd46d3d5eae98c612d0c37","quote":"Donné à Bruxelles, le 2 mai 2017. Gegeven te Brussel, 2 mei 2017."},{"id":"e30","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-93163fab0eb2fc5d1fa601f1","quote":"MONITEUR BELGE — 18.05.2017 — BELGISCH STAATSBLAD 57589"},{"id":"e31","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e32","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e33","sourceId":"pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13","passageId":"p-3c64a9fea4e8e22f462d554f","quote":"9 november 2017. le 9 novembre 2017."},{"id":"e34","sourceId":"pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13","passageId":"p-877eba2d87084e5891832105","quote":"Gegeven te Brussel, 13 juni 2018. Donné à Bruxelles, le 13 juin 2018."},{"id":"e35","sourceId":"pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13","passageId":"p-168cb06348b59b0ba312b805","quote":"54126 BELGISCH STAATSBLAD — 05.07.2018 — MONITEUR BELGE"}],"actor":{"text":"Contractors (aannemers) on temporary or mobile construction sites, who apply annex III through art. 50; the item itself names no actor.","evidenceIds":["e1"]},"action":{"text":"Provide, near the workplace, special rooms with enough toilets and washbasins, with separate toilets for men and women or separate use. For PC 124 employers minimum numbers apply, subject to the exceptions below.","evidenceIds":["e2","e3","e4","e6","e7"]},"conditions":[{"text":"In PC 124 the facilities are installed from the start of the construction works (art. 9), and the main contractor makes written agreements with the subcontractors on their installation, use and maintenance (art. 3).","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"Annex III applies only to the extent that no specific or stricter provisions exist that were adopted in execution of the Welfare Act (art. 50, last paragraph). Book III, title 1, of the Codex on well-being at work, which holds its general rules on social facilities at workplaces, does not apply to temporary or mobile construction sites (art. III.1-1, second paragraph, 2°).","evidenceIds":["e1","e10"]},{"text":"Agreement of 10 March 2016 of the joint committee for construction (PC 124, no. 133006/CO/124): it applies to the employers and manual workers of PC 124 without prejudice to annex III (art. 1), so for them its rules come on top of the decree. It does not apply to other employers or to white-collar workers.","evidenceIds":["e11","e12"]},{"text":"Numbers in PC 124: there is at least one toilet per 15 workers and one urinal per 10 workers; urinals may be replaced by toilets. There is one washbasin per four toilets or urinals (art. 27).","evidenceIds":["e6","e13","e7"]},{"text":"Place in PC 124: toilets are on the site as close as possible to the workstation, whatever the nature of the work or the number of workers (art. 26). Toilets and urinals may not open directly into refectories or changing rooms (art. 27).","evidenceIds":["e14","e15"]},{"text":"Chemical toilets in PC 124: if standard toilets cannot be installed near the workstation, chemical toilets or WC cabins that meet art. 31 may be used in addition for road works and large sites, with at least one cabin per 10 workers. Toilets that meet arts. 26 to 29 are then also provided near the refectory (art. 31).","evidenceIds":["e16","e17","e18","e19"]},{"text":"Sites of a mobile character or with a large geographical spread in PC 124 (among others road, rail and utility works): where small mobile units with changing room and refectory are used, standard or chemical toilets close to the workstation must still always be present (art. 30bis).","evidenceIds":["e20","e21","e22"]},{"text":"Very short works and small sites (5 workers), PC 124: very exceptionally, because the activities are brief and applying the rules is materially impossible, the practical terms of the agreement may be adapted. The adapted terms are first submitted to the prevention adviser-occupational physician for advice (art. 30).","evidenceIds":["e23","e24"]},{"text":"Biological agents: for all work in which workers are or may be exposed, the employer also provides suitable and sufficient washing and toilet facilities, with eye showers or skin antiseptics if needed (Codex, art. VII.1-33, 2°).","evidenceIds":["e25"]}],"timing":[{"text":"The agreement of 10 March 2016 took effect on 1 April 2016 for an indefinite period (art. 37). The royal decree of 2 May 2017 (Belgian Official Gazette of 18 May 2017) made it generally binding. Such a decree works back to the start of the agreement, but never more than one year before its publication (Act of 5 December 1968, art. 32), so the general binding force runs from 18 May 2016. Art. 30bis was added by the agreement of 9 November 2017 (no. 142851/CO/124), generally binding from that date under the royal decree of 13 June 2018 (Belgian Official Gazette of 5 July 2018).","evidenceIds":["e26","e27","e28","e29","e30","e31","e32","e33","e34","e35"]}],"quantities":[{"text":"PC 124: at least one toilet per 15 workers, one urinal per 10 workers, one washbasin per four toilets or urinals; at least one chemical cabin per 10 workers where cabins are allowed.","evidenceIds":["e6","e7","e18"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part A items 13 to 18; context passage p-fa36f16447307b86d6f1f33a (art. 50).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 10 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-10: split from the compound record lk-05fa116e-3194-4051-a634-b02ab553cb53 (annex III part A items 13 to 18), which two independent reviews found bundled obligations with different triggers; this record states one item and its own trigger. The original keeps its text and history.","Item 14 c has no stated trigger other than proximity to the workplace; the text lists rest rooms, changing rooms and shower or washing rooms in the same sentence, which are the subject of other records.","Annex III sets minimum requirements. The agreement of PC 124 also sets rules on construction, temperature, lighting, cleaning and prior consultation (arts. 4 to 12 and 36) that are not all stated here. The agreement does not say whether toilets must be separate for men and women; the rule of item 14 c stays in force for that point. Its rules on washing places are in lk-efb7fc26-3823-407e-8222-68619dcf73b5. No later agreement that ends or replaces the agreement of 10 March 2016 was found in the archive; an end that is not archived cannot be excluded. Not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-05fa116e-3194-4051-a634-b02ab553cb53","evidenceIds":["e2","e3","e4"],"note":"Atomic successor: one item of annex III part A, taken from the same passages as the evidence of the compound original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e5"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 50, annex III, part A."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-c0fe1091-ab57-4673-82f8-90c6bcf65f53

- inputSha256: `1634adb26a917a496ec5f36e7a3bb737e619676d08f6d7461a5cbd9417c1667a`
- dependencyDigests: `{}`
- passages: royal-decree-1974-04-18/p-c1350d64abdc0d32c40f32d5 (context), royal-decree-1974-04-18/p-e799380183306ec5f30bb9b1 (cited), royal-decree-1974-04-18/p-db7e52db2677454f22c87610 (cited), royal-decree-1974-04-18/p-3b339fa4ead9d3403e6bd58c (cited), royal-decree-1974-04-18/p-cc4c193a9bbd16927ad85d89 (context), royal-decree-1974-04-18/p-d8d77d7092eecf5d04fad503 (cited), royal-decree-1974-04-18/p-2bb3f827087fe27af07f8232 (context), royal-decree-1974-04-18/p-1a3a0aea0b02f5cc1199aad9 (cited), royal-decree-1974-04-18/p-eaa5a941b4d0181223921aff (context), royal-decree-1974-04-18/p-8644b7f4f5d8ce5d4fd1e20e (cited), royal-decree-1974-04-18/p-4e6d2c95653f920a69ddede5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c0fe1091-ab57-4673-82f8-90c6bcf65f53","kind":"exception","title":"Royal decree 18 April 1974 art. 11: absences on the usual working day before or after a public holiday that count as justified (suspension causes, union duties, recognised strikes, lock-out, force majeure, employer-accepted reasons, union training up to 12 days, educational leave), provided the worker warns the employer in time; a holiday that itself falls in a suspension of the contract is paid only as arts. 12 and 13 provide","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-1974-04-18","passageId":"p-e799380183306ec5f30bb9b1","quote":"De werknemer heeft geen recht op het loon voor een feestdag, wanneer hij zonder rechtvaardiging afwezig is geweest op de gewone arbeidsdag welke aan die feestdag voorafgaat of erop volgt."},{"id":"e2","sourceId":"royal-decree-1974-04-18","passageId":"p-db7e52db2677454f22c87610","quote":"de oorzaken die de schorsing medebrengen van de uitvoering der overeenkomst in de gevallen waarin wordt voorzien bij de wetsbepalingen met betrekking tot de arbeidsovereenkomsten;"},{"id":"e3","sourceId":"royal-decree-1974-04-18","passageId":"p-db7e52db2677454f22c87610","quote":"de vervulling van vakbondsverplichtingen op grond van een behoorlijk gerechtvaardigde opdracht;"},{"id":"e4","sourceId":"royal-decree-1974-04-18","passageId":"p-db7e52db2677454f22c87610","quote":"van een staking in de onderneming :"},{"id":"e5","sourceId":"royal-decree-1974-04-18","passageId":"p-db7e52db2677454f22c87610","quote":"op voorwaarde dat deze staking de instemming of de steun heeft bekomen van"},{"id":"e6","sourceId":"royal-decree-1974-04-18","passageId":"p-db7e52db2677454f22c87610","quote":"een lock-out) <KB 9-1-1975>;"},{"id":"e7","sourceId":"royal-decree-1974-04-18","passageId":"p-db7e52db2677454f22c87610","quote":"elk geval van overmacht;"},{"id":"e8","sourceId":"royal-decree-1974-04-18","passageId":"p-db7e52db2677454f22c87610","quote":"elke reden die vooraf door de werkgever wordt aanvaard;"},{"id":"e9","sourceId":"royal-decree-1974-04-18","passageId":"p-db7e52db2677454f22c87610","quote":"In dit geval is de afwezigheid alleen tot beloop van twaalf al of niet opeenvolgende dagen per jaar gerechtvaardigd tenzij een collectieve arbeidsovereenkomst in een langere duur voorziet;"},{"id":"e10","sourceId":"royal-decree-1974-04-18","passageId":"p-db7e52db2677454f22c87610","quote":"verlof dat genomen wordt ingevolge de wet van 10 april 1973 waarbij aan de werknemers kredieturen worden toegekend met het oog op hun sociale promotie"},{"id":"e11","sourceId":"royal-decree-1974-04-18","passageId":"p-db7e52db2677454f22c87610","quote":"ingeval hij vooraf weet dat hij afwezig moet zijn, en zo vlug mogelijk en ten laatste op de dag van zijn terugkeer in de andere gevallen"},{"id":"e12","sourceId":"royal-decree-1974-04-18","passageId":"p-db7e52db2677454f22c87610","quote":"zijn werkgever of diens vertegenwoordiger van zijn afwezigheid te verwittigen."},{"id":"e13","sourceId":"royal-decree-1974-04-18","passageId":"p-d8d77d7092eecf5d04fad503","quote":"Inwerkingtreding : 24 april 1974"},{"id":"e14","sourceId":"royal-decree-1974-04-18","passageId":"p-3b339fa4ead9d3403e6bd58c","quote":"De werknemer behoudt het recht op het loon voor de feestdagen die vallen :"},{"id":"e15","sourceId":"royal-decree-1974-04-18","passageId":"p-3b339fa4ead9d3403e6bd58c","quote":"in de duur van de vakantie die wordt toegekend bij toepassing van de wettelijke of conventionele bepalingen met betrekking tot de jaarlijkse vakantie van de werknemers;"},{"id":"e16","sourceId":"royal-decree-1974-04-18","passageId":"p-3b339fa4ead9d3403e6bd58c","quote":"in de duur van de wederoproeping onder de wapens, behalve wanneer die gebeurt om tuchtredenen;"},{"id":"e17","sourceId":"royal-decree-1974-04-18","passageId":"p-3b339fa4ead9d3403e6bd58c","quote":"in de periode van dertig dagen die volgt op de aanvang van de schorsing der uitvoering van de arbeidsovereenkomst, zo die schorsing het gevolg is van :\na) een ziekte of een ongeval;\nb) een arbeidsongeval of een beroepsziekte die een algehele arbeidsongeschiktheid medebrengt;\nc) een periode van zwangerschaps- of bevallingsrust;\nd) een werkstaking of een uitsluiting die beantwoordt aan de voorwaarden die daaromtrent in artikel 11 worden bepaald;"},{"id":"e18","sourceId":"royal-decree-1974-04-18","passageId":"p-3b339fa4ead9d3403e6bd58c","quote":"in de periode van veertien dagen die volgt op de aanvang van :\na) de overige schorsingen der uitvoering van de overeenkomst, die omschreven worden bij de wetsbepalingen met betrekking tot de arbeidsovereenkomsten;\nb) de schorsing van de verrichting van de arbeid wegens de tijdelijke gevolgen van een geval van overmacht."},{"id":"e19","sourceId":"royal-decree-1974-04-18","passageId":"p-1a3a0aea0b02f5cc1199aad9","quote":"blijft de werkgever ertoe gehouden het loon te betalen van de feestdag die samenvalt met een werkloosheidsdag en die valt tijdens een regeling van gedeeltelijke werkloosheid bij toepassing van de artikelen 49 tot 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten."},{"id":"e20","sourceId":"royal-decree-1974-04-18","passageId":"p-8644b7f4f5d8ce5d4fd1e20e","quote":"heeft alleen maar recht op het verschil tussen het loon, berekend overeenkomstig de bepalingen van hoofdstuk II, en de vergoeding die ter uitvoering van de voornoemde wetgevingen wordt betaald."}],"actor":{"text":"Worker who is absent on the usual working day before or after a public holiday, and the employer who must pay the holiday.","evidenceIds":["e1"]},"action":{"text":"Such an absence is not a ground to refuse the holiday pay under art. 10 when it is justified (if the holiday itself falls in a suspension of the contract, see the exceptions for arts. 12 and 13); justified are absences caused by: (1) causes that suspend the employment contract under the contract-of-employment rules; (2) duly justified union duties; (3) a strike in the company supported by a union represented in the National Labour Council (for participants) or for workers recognised as unemployed; (4) a lock-out; (5) force majeure; (6) any reason accepted in advance by the employer; (7) worker-education or union-training courses of recognised organisations; (8) paid educational leave (credit hours).","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e10","e17","e18"]},"conditions":[{"text":"The worker must warn the employer or its representative at the latest the day before the absence when it is known in advance, and otherwise as soon as possible and at the latest on the day of return; otherwise the absence is treated as unjustified.","evidenceIds":["e11","e12"]}],"exceptions":[{"text":"Union or worker-education training (7) justifies absence for at most 12 days a year, consecutive or not, unless a collective agreement provides for more.","evidenceIds":["e9"]},{"text":"Holiday that itself falls in a suspension of the contract (art. 12): a justified absence is then not enough. The worker keeps the pay only for holidays within thirty days after the start of the suspension in case of illness or accident, a work accident or occupational disease with total incapacity for work, maternity rest, or a strike or lock-out that meets the conditions of art. 11; and within fourteen days after the start of the other suspensions under the employment-contract legislation and of a temporary interruption of work by force majeure. Holidays during annual holidays, and during a recall to military service that is not disciplinary, stay paid without such a limit.","evidenceIds":["e14","e15","e16","e17","e18"]},{"text":"Temporary unemployment under arts. 49 to 51 of the Act of 3 July 1978 (technical disruption, bad weather, economic reasons) has its own rule: the employer keeps paying a holiday that coincides with an unemployment day (art. 13; the reduction of the amount from a certain number of unemployment days is in lk-0dc93504-8efb-40f8-8f57-b0341169b3d2).","evidenceIds":["e19"]},{"text":"A worker who receives compensation for the holiday under the legislation on work accidents or occupational diseases is entitled only to the difference between the holiday pay and that compensation (art. 15).","evidenceIds":["e20"]}],"timing":[{"text":"In force since 24 April 1974; the lock-out ground was added by royal decree of 9 January 1975.","evidenceIds":["e6","e13"]}],"quantities":[{"text":"Up to 12 days a year for the training ground unless a CAO provides longer.","evidenceIds":["e9"]}],"limitations":["Research package rq-b09204f5561a570a5615fa43d6654d71. Passage p-db7e52db2677454f22c87610 is art. 11. Art. 10 (context passage p-e799380183306ec5f30bb9b1, same source, outside the package) sets the loss of holiday pay for unjustified absence that art. 11 qualifies. Arts. 12, 13 and 15 (same source) limit or adjust the pay for holidays during a suspension of the contract.","Royal decree of 18 April 1974 laying down the general implementing rules of the Act of 4 January 1974 on public holidays (Belgian Official Gazette 24 April 1974, in force 24 April 1974), archived Justel consolidated Dutch text with updates to 14 February 2008 (title passage p-d8d77d7092eecf5d04fad503). It is legislation (royal decree); no binding-decree question arises. Amendments after 14 February 2008, if any, were not checked; the Justel note shows only text updates to that date.","The archived HTML renders the degree sign and some accented letters as U+FFFD; quotes avoid those characters or keep them exactly as extracted.","Some references are dated (royal decree of 20 December 1963 on unemployment, Act of 10 April 1973 on credit hours since replaced by paid educational leave); their current equivalents were not checked.","For Flie: an absence record on the working day before or after a public holiday may affect holiday pay; Flie could flag it to the office and record when the worker warned, but must not decide whether the absence is justified.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-d9ff6e24-f63a-4850-932c-370ca3669a23

- inputSha256: `f2dfef7d3d5c9285312a50656643918b1cd57ac929d8bccacd6ebfdac1cb5566`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-4bf56afcac5089d123a6d1d7 (context), royal-decree-2001-01-25/p-6fa04e9e4ef69b239f221ec0 (cited), royal-decree-2001-01-25/p-01f5bedfc59dda7a7a2c1483 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-cfa024bc550a26af3b521eaf (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-f69f718193d9da14cfa8e590 (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-2cd792d8dddb6cbe6d2c847c (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-18b6a28f83773e377a229c4f (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-598be5f5d22136e44a04800e (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-1497cb3a3ef42bcaa532b224 (context), wellbeing-at-work-code-2017/p-887df3f08e1bd749be9530ba (context), wellbeing-at-work-code-2017/p-f8a6106a699af85a56ea7c22 (cited), wellbeing-at-work-code-2017/p-4816483cd189745655d2a0e7 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-af822745c8012acade014e6c (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-5d53ac12c308f87d2a0cf13c (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-a6a537999f98c4b0e5e4f71c (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-a20f2f988ec3aad8159b2516 (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-18732b614d81b8ff78e8ca42 (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-3a7b7e90c501076e842a5325 (context), wellbeing-at-work-code-2017/p-ff5861b406fdf77e4959d701 (context), wellbeing-at-work-code-2017/p-aa0e03bae59da47b0a11d80b (cited), wellbeing-at-work-code-2017/p-9a97cb8c4a9b7c252f002552 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-d2cd46d3d5eae98c612d0c37 (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-50076bf2f305417a64338e4d (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-a0bbb390c49b89860e491ab3 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-30bde18af8d53711a4eca6b4 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-1eb1525e5ec432ad58868ff9 (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-92e71acfd07f624c571d37a8 (context), pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13/p-736cbc44f2c1c3c9ae222b26 (context), pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13/p-e2a6f7a129f4505871a634a3 (cited), pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13/p-238879482e27da4fcc09cecb (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-9401d741e0132e1f06f5fa17 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-2cd13a6ca424bd08f5c0c7ca (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-ab008b84ab16a22fa3f351d5 (context), wellbeing-at-work-code-2017/p-7e5e3f75c83ccee2a4f92def (context), wellbeing-at-work-code-2017/p-30a8fb87e84f43be3ba121eb (cited), wellbeing-at-work-code-2017/p-2aedfc5afd1cc9b7f694d1c7 (context), wellbeing-at-work-code-2017/p-c9d0a4d1eb521cbf009539ef (context), wellbeing-at-work-code-2017/p-a051239207105fe89a1e49de (cited), wellbeing-at-work-code-2017/p-cf47b6219c6204e3073b8923 (context), wellbeing-at-work-code-2017/p-c91c062c823529c83049891d (context), wellbeing-at-work-code-2017/p-9bc0a7bc684cb62744262ee8 (cited), wellbeing-at-work-code-2017/p-4895cfdfd4bddcf0c4ddbb37 (cited), wellbeing-at-work-code-2017/p-9cb23d4c0184f4d73c072cf3 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-739cae417f250bb9aeb65751 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-df94be31fb9ca252d11f80f6 (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-aa898183eb8e038c68e43c78 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-bcfa9bcdd2cd7729abc2576e (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-14a4015ab345863e6455eb9b (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-93163fab0eb2fc5d1fa601f1 (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-18319ddd8ddc820df53ac7cf (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13/p-3c64a9fea4e8e22f462d554f (cited), pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13/p-703d41671cd2949b5cf51fdd (context), pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13/p-999040e664ff5ca0c227d7f2 (context), pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13/p-877eba2d87084e5891832105 (cited), pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13/p-168cb06348b59b0ba312b805 (cited), pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13/p-a88dcaeb9d84651629a89c6e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d9ff6e24-f63a-4850-932c-370ca3669a23","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part A item 18 c: workers must have facilities to eat their meals under satisfactory conditions and, where necessary, facilities to prepare them under satisfactory conditions. PC 124 employers must provide an equipped refectory, including a device to heat food and drinks, see the exceptions below","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-6fa04e9e4ef69b239f221ec0","quote":"- over faciliteiten te beschikken om hun maaltijden onder bevredigende omstandigheden te kunnen nuttigen;"},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-6fa04e9e4ef69b239f221ec0","quote":"- zo nodig over faciliteiten te beschikken om hun maaltijden onder bevredigende omstandigheden te kunnen"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"},{"id":"e5","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-f69f718193d9da14cfa8e590","quote":"Les réfectoires doivent être pourvus : De refters moeten voorzien zijn van :"},{"id":"e6","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-f69f718193d9da14cfa8e590","quote":"- d’un appareil pour réchauffer les aliments et les boissons; - een opwarmtoestel voor eten en drinken;"},{"id":"e7","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-598be5f5d22136e44a04800e","quote":"- de déposer des paquets, sacs ou récipients contenant de la - te eten op de arbeidsplaatsen, in de burelen of de lokalen die erbij"},{"id":"e8","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f8a6106a699af85a56ea7c22","quote":"bestaat, verbiedt de werkgever uitdrukkelijk de werknemers :\na) het gebruik van maaltijden en drank;"},{"id":"e9","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-5d53ac12c308f87d2a0cf13c","quote":"Les équipements sociaux doivent être aménagés dès le début des De sociale voorzieningen moeten ingericht worden vanaf de aanvang"},{"id":"e10","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-18732b614d81b8ff78e8ca42","quote":"l’entrepreneur principal convient dans des accords écrits avec le(s) de hoofdaannemer schriftelijke afspraken met de onderaannemer(s)"},{"id":"e11","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aa0e03bae59da47b0a11d80b","quote":"tijdelijke of mobiele bouwplaatsen;"},{"id":"e12","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-50076bf2f305417a64338e4d","quote":"travail est applicable aux employeurs et aux ouvriers(ières) des bouwplaatsen), is deze collectieve arbeidsovereenkomst van toepassing"},{"id":"e13","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-50076bf2f305417a64338e4d","quote":"Sans préjudice des dispositions de l’annexe III - prescrip- Artikel 1. Onverminderd de bepalingen van de bijlage III"},{"id":"e14","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-a20f2f988ec3aad8159b2516","quote":"construction, les équipements sociaux (vestiaires, réfectoires, lavoirs, worden de sociale voorzieningen (kleedkamers, refters, wasplaatsen,"},{"id":"e15","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-f69f718193d9da14cfa8e590","quote":"- d’un nombre suffisant de tables et de chaises ou de bancs avec - een voldoende aantal tafels en stoelen of banken met rugleuning;"},{"id":"e16","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-f69f718193d9da14cfa8e590","quote":"- d’un poste d’eau potable; - een drinkwatervoorziening;"},{"id":"e17","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-f69f718193d9da14cfa8e590","quote":"- d’équipements appropriés pour entreposer et garder les aliments au - geschikte voorzieningen om de voedingswaren op te bergen en koel"},{"id":"e18","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-f69f718193d9da14cfa8e590","quote":"- de dispositifs hygiéniques pour les ordures et les déchets. - hygiënische voorzieningen voor vuilnis en afval."},{"id":"e19","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-cfa024bc550a26af3b521eaf","quote":"La superficie du réfectoire doit être de 1,50 m2 De oppervlakte van de refter moet minimum 1,50 m2"},{"id":"e20","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-cfa024bc550a26af3b521eaf","quote":"La hauteur ne peut pas être inférieure à 2 m. De hoogte mag niet minder dan 2 m bedragen."},{"id":"e21","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-1eb1525e5ec432ad58868ff9","quote":"Il est interdit d’installer des réfectoires dans les vestiaires ou d’y Het is verboden in de kleedkamers refters in te richten of de"},{"id":"e22","sourceId":"pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13","passageId":"p-e2a6f7a129f4505871a634a3","quote":"mobiel karakter of met een grote geografische spreiding, kleine mobiele avec un vestiaire et un réfectoire, peuvent être installés pour les travaux"},{"id":"e23","sourceId":"pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13","passageId":"p-e2a6f7a129f4505871a634a3","quote":"worden afgeweken van de voorwaarde van artikel 14 dat de refter en de intégrés, il est possible de déroger à la condition de l’article 14 selon"},{"id":"e24","sourceId":"pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13","passageId":"p-e2a6f7a129f4505871a634a3","quote":"voorafgaandelijk ter advies voorgelegd te worden aan de preventie- au préalable pour avis au conseiller en prévention-médecin du travail."},{"id":"e25","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-2cd13a6ca424bd08f5c0c7ca","quote":"pour les travaux de construction de très courte durée, pour les petits worden bij bouwwerken van zeer korte duur en kleine bouwplaatsen (5"},{"id":"e26","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-2cd13a6ca424bd08f5c0c7ca","quote":"Ces modalités sont soumises au préalable pour avis au conseiller en Deze modaliteiten worden voorafgaandelijk ter advies voorgelegd"},{"id":"e27","sourceId":"wellbeing-at-work-code-2017","passageId":"p-30a8fb87e84f43be3ba121eb","quote":"Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan"},{"id":"e28","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a051239207105fe89a1e49de","quote":"de werknemers verbieden te eten of te drinken in werkzones waar een kans op besmetting met biologische agentia bestaat;"},{"id":"e29","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9bc0a7bc684cb62744262ee8","quote":"Tenzij uit de resultaten van de risicoanalyse blijkt dat het niet noodzakelijk is, neemt de werkgever bovendien de volgende maatregelen :"},{"id":"e30","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4895cfdfd4bddcf0c4ddbb37","quote":"er worden ruimtes ingericht waar de werknemers zonder gevaar voor besmetting door asbestvezels kunnen eten en drinken;"},{"id":"e31","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-df94be31fb9ca252d11f80f6","quote":"le 1er avril 2016 et remplace la convention collective de travail du 1 april 2016 en vervangt de collectieve arbeidsovereenkomst van"},{"id":"e32","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-df94be31fb9ca252d11f80f6","quote":"Elle est conclue pour une durée indéterminée. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e33","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-14a4015ab345863e6455eb9b","quote":"Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e34","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-d2cd46d3d5eae98c612d0c37","quote":"Donné à Bruxelles, le 2 mai 2017. Gegeven te Brussel, 2 mei 2017."},{"id":"e35","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-93163fab0eb2fc5d1fa601f1","quote":"MONITEUR BELGE — 18.05.2017 — BELGISCH STAATSBLAD 57589"},{"id":"e36","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e37","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e38","sourceId":"pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13","passageId":"p-3c64a9fea4e8e22f462d554f","quote":"9 november 2017. le 9 novembre 2017."},{"id":"e39","sourceId":"pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13","passageId":"p-877eba2d87084e5891832105","quote":"Gegeven te Brussel, 13 juni 2018. Donné à Bruxelles, le 13 juin 2018."},{"id":"e40","sourceId":"pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13","passageId":"p-168cb06348b59b0ba312b805","quote":"54126 BELGISCH STAATSBLAD — 05.07.2018 — MONITEUR BELGE"}],"actor":{"text":"Contractors (aannemers) on temporary or mobile construction sites, who apply annex III through art. 50; the item itself names no actor.","evidenceIds":["e1"]},"action":{"text":"Give workers facilities to eat their meals under satisfactory conditions and, where necessary, facilities to prepare their meals under satisfactory conditions. PC 124 employers must provide an equipped refectory. Eating is forbidden in some places, see the exceptions below.","evidenceIds":["e2","e3","e5","e6","e7","e8"]},"conditions":[{"text":"The facilities for preparing meals are required only where necessary (zo nodig). In PC 124 a device to heat food and drinks is always part of the refectory, see the exceptions below.","evidenceIds":["e3","e6"]},{"text":"In PC 124 the facilities are installed from the start of the construction works (art. 9), and the main contractor makes written agreements with the subcontractors on their installation, use and maintenance (art. 3).","evidenceIds":["e9","e10"]}],"exceptions":[{"text":"Annex III applies only to the extent that no specific or stricter provisions exist that were adopted in execution of the Welfare Act (art. 50, last paragraph). Book III, title 1, of the Codex on well-being at work, which holds its general rules on social facilities at workplaces, does not apply to temporary or mobile construction sites (art. III.1-1, second paragraph, 2°).","evidenceIds":["e1","e11"]},{"text":"Agreement of 10 March 2016 of the joint committee for construction (PC 124, no. 133006/CO/124): it applies to the employers and manual workers of PC 124 without prejudice to annex III (art. 1), so for them its rules come on top of the decree. It does not apply to other employers or to white-collar workers.","evidenceIds":["e12","e13"]},{"text":"Refectory in PC 124: refectories must have enough tables and chairs or benches with backrests, a drinking water supply, suitable means to store food, keep it cool and wash the dishes, a device to heat food and drinks, and hygienic means for refuse and waste (art. 18). The device to heat food and drinks is therefore not limited to cases where it is necessary.","evidenceIds":["e14","e5","e15","e16","e17","e6","e18"]},{"text":"Size in PC 124: the refectory has at least 1.50 m² per person, based on the highest number of persons who use it at the same time, and a height of at least 2 m (art. 17).","evidenceIds":["e19","e20"]},{"text":"Place in PC 124: eating at the workplaces, in the offices or in the rooms that belong to them is forbidden (art. 12), and workers may not be allowed to eat in the changing rooms (art. 14). Exceptionally, on sites of a mobile character or with a large geographical spread (among others road, rail and utility works), a small mobile unit may combine changing room and refectory, after prior advice of the prevention adviser-occupational physician (art. 30bis).","evidenceIds":["e7","e21","e22","e23","e24"]},{"text":"Very short works and small sites (5 workers), PC 124: very exceptionally, because the activities are brief and applying the rules is materially impossible, the practical terms of the agreement may be adapted. The adapted terms are first submitted to the prevention adviser-occupational physician for advice (art. 30).","evidenceIds":["e25","e26"]},{"text":"No eating in some zones: in zones with a risk of exposure to carcinogenic, mutagenic, reprotoxic or endocrine-disrupting agents (Codex, art. VI.2-9, 1°) and in work zones with a chance of contamination by biological agents (art. VII.1-33, 1°) the employer must forbid eating. For asbestos work, spaces are set up to eat and drink without contamination, unless the risk analysis shows that this is not needed (art. VI.3-38, § 3, c; see lk-52fbd6c4-4e8b-46e8-baa5-1823df4ce219).","evidenceIds":["e27","e8","e28","e29","e30"]}],"timing":[{"text":"The agreement of 10 March 2016 took effect on 1 April 2016 for an indefinite period (art. 37). The royal decree of 2 May 2017 (Belgian Official Gazette of 18 May 2017) made it generally binding. Such a decree works back to the start of the agreement, but never more than one year before its publication (Act of 5 December 1968, art. 32), so the general binding force runs from 18 May 2016. Art. 30bis was added by the agreement of 9 November 2017 (no. 142851/CO/124), generally binding from that date under the royal decree of 13 June 2018 (Belgian Official Gazette of 5 July 2018).","evidenceIds":["e31","e32","e33","e34","e35","e36","e37","e38","e39","e40"]}],"quantities":[{"text":"PC 124: refectory of at least 1.50 m² per person and at least 2 m high.","evidenceIds":["e19","e20"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part A items 13 to 18; context passage p-fa36f16447307b86d6f1f33a (art. 50).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 10 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-10: split from the compound record lk-05fa116e-3194-4051-a634-b02ab553cb53 (annex III part A items 13 to 18), which two independent reviews found bundled obligations with different triggers; this record states one item and its own trigger. The original keeps its text and history.","Annex III sets minimum requirements. The agreement of PC 124 also sets rules on construction, temperature, lighting, cleaning and prior consultation (arts. 4 to 12 and 36) that are not all stated here. No later agreement that ends or replaces the agreement of 10 March 2016 was found in the archive; an end that is not archived cannot be excluded. Not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-05fa116e-3194-4051-a634-b02ab553cb53","evidenceIds":["e2","e3"],"note":"Atomic successor: one item of annex III part A, taken from the same passages as the evidence of the compound original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e4"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 50, annex III, part A."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-daf62e77-e8ca-40f6-b2dc-aba694ace59f

- inputSha256: `543d6e4a71da67278153d5e738c0521bca029770cbfac536dd08f6a39c046e74`
- dependencyDigests: `{}`
- passages: procurement-execution-rules-2013/p-e1d37975438d494a64903b0d (context), procurement-execution-rules-2013/p-dc37f398313443a9e9d179f2 (cited), procurement-execution-rules-2013/p-5344b71735999c5cb7bc0646 (context), procurement-execution-rules-2013/p-687e9c41fa71a29389a3f9d3 (context), procurement-execution-rules-2013/p-626479b47b613f99a8d9c3cc (cited), procurement-execution-rules-2013/p-c267095f6bf096c5a4676eed (cited), procurement-execution-rules-2013/p-df08a8fb5b48dfc2a54f97dc (context), procurement-execution-rules-2013/p-5d0dd56cba9c451936a16f36 (context), procurement-execution-rules-2013/p-e34f00c94cddc8257f2d8ef5 (cited), procurement-execution-rules-2013/p-019367955a9243a888bd8666 (context), procurement-execution-rules-2013/p-79ed2856a266ed4661965719 (cited), procurement-execution-rules-2013/p-2ac228f5e0746d564f9bc57d (context), procurement-execution-rules-2013/p-5de9f996cbb94918fbf3c5b1 (cited), procurement-execution-rules-2013/p-250313752ad50898308f827e (context), procurement-execution-rules-2013/p-df32bc6a18320ae6dde16114 (context), procurement-execution-rules-2013/p-8ca50529d8587c67a20483a8 (cited), procurement-execution-rules-2013/p-8bdf5587920e0a6def7a45ba (context), procurement-execution-rules-2013/p-49626168acd18c7d4c043347 (context), procurement-execution-rules-2013/p-041a695ad852bd4638844e55 (cited), procurement-execution-rules-2013/p-94cd42a1a71ea52b01e0aabf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-daf62e77-e8ca-40f6-b2dc-aba694ace59f","kind":"obligation","title":"Royal decree of 14 January 2013, art. 44: the contractor of a public contract is in default when performance does not follow the contract documents, does not progress so as to finish on the set dates, or ignores validly given written orders; shortcomings are recorded in a report sent at once by registered or equivalent dated electronic sending; the contractor remedies them without delay and may send its defence within fifteen days of sending, silence counting as acknowledgement; the period is shortened to a period the authority sets for serious wage-payment failures (no less than five working days) and for employing illegally staying third-country nationals (no less than two working days); delay penalties need no report (art. 46); default exposes the contractor to the measures of arts. 45 to 49, 85 to 88, 123, 124, 154 and 155","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-f8914123-76ae-408a-ad42-755998d8c635","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"procurement-execution-rules-2013","passageId":"p-dc37f398313443a9e9d179f2","quote":"De opdrachtnemer wordt voor de uitvoering van de opdracht geacht in gebreke te zijn :"},{"id":"e2","sourceId":"procurement-execution-rules-2013","passageId":"p-dc37f398313443a9e9d179f2","quote":"wanneer de prestaties niet uitgevoerd worden volgens de voorschriften bepaald in de opdrachtdocumenten;"},{"id":"e3","sourceId":"procurement-execution-rules-2013","passageId":"p-dc37f398313443a9e9d179f2","quote":"wanneer de prestaties niet zodanig vorderen dat zij op de vastgestelde data volledig kunnen worden voltooid;"},{"id":"e4","sourceId":"procurement-execution-rules-2013","passageId":"p-dc37f398313443a9e9d179f2","quote":"wanneer hij de geldig gegeven schriftelijke bevelen van de [2 aanbesteder]2 niet naleeft."},{"id":"e5","sourceId":"procurement-execution-rules-2013","passageId":"p-dc37f398313443a9e9d179f2","quote":"worden in een proces-verbaal vastgesteld, waarvan onmiddellijk een afschrift aan de opdrachtnemer wordt verzonden bij aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt."},{"id":"e6","sourceId":"procurement-execution-rules-2013","passageId":"p-dc37f398313443a9e9d179f2","quote":"De opdrachtnemer dient zonder ver wijl zijn tekortkomingen te her stellen."},{"id":"e7","sourceId":"procurement-execution-rules-2013","passageId":"p-dc37f398313443a9e9d179f2","quote":"Hij kan aan de aanbesteder zijn verweer middelen doen gelden bij aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt."},{"id":"e8","sourceId":"procurement-execution-rules-2013","passageId":"p-dc37f398313443a9e9d179f2","quote":"Dit verweer moet hij verzenden binnen de vijftien dagen volgend op de datum van verzending van het proces-verbaal. Zijn stil zwijgen na die termijn geldt als een erkenning van de vastgestelde feiten."},{"id":"e9","sourceId":"procurement-execution-rules-2013","passageId":"p-dc37f398313443a9e9d179f2","quote":"op zwaarwichtige wijze tekort is geschoten in zijn verplichting om zijn werknemers tijdig het loon te betalen waarop deze recht hebben"},{"id":"e10","sourceId":"procurement-execution-rules-2013","passageId":"p-dc37f398313443a9e9d179f2","quote":"illegaal verblijvende onderdanen van derde landen tewerkstelt"},{"id":"e11","sourceId":"procurement-execution-rules-2013","passageId":"p-dc37f398313443a9e9d179f2","quote":"De ingekorte termijn mag evenwel niet korter zijn dan vijf werkdagen indien het een zwaarwichtige tekortkoming op het vlak van de uitbetaling van het loon betreft, en twee werkdagen"},{"id":"e12","sourceId":"procurement-execution-rules-2013","passageId":"p-dc37f398313443a9e9d179f2","quote":"maatregelen bepaald in de artikelen 45 tot 49, 85 tot 88, 123, 124, 154 en 155."},{"id":"e13","sourceId":"procurement-execution-rules-2013","passageId":"p-dc37f398313443a9e9d179f2","quote":"<KB 2017-06-22/01, art. 23, 004; Inwerkingtreding : 30-06-2017>"},{"id":"e14","sourceId":"procurement-execution-rules-2013","passageId":"p-626479b47b613f99a8d9c3cc","quote":"zijn eveneens van toepassing op de opdrachten die werden bekendgemaakt of hadden moeten worden bekendgemaakt vóór 30 juni 2017"},{"id":"e15","sourceId":"procurement-execution-rules-2013","passageId":"p-c267095f6bf096c5a4676eed","quote":"Het artikel 38/2 is eveneens van toepassing op de opdrachten die werden bekendgemaakt of hadden moeten worden bekendgemaakt vóór 30 juni 2017"},{"id":"e16","sourceId":"procurement-execution-rules-2013","passageId":"p-e34f00c94cddc8257f2d8ef5","quote":"9; 12/2; 12/3; 45; 67; 30; 32; 38/12; 44; 161; 161/1"},{"id":"e17","sourceId":"procurement-execution-rules-2013","passageId":"p-dc37f398313443a9e9d179f2","quote":"Hetzelfde geldt wanneer de aanbesteder vaststelt of er kennis van heeft dat de opdrachtnemer of een onderaannemer in de onderaannemingsketen"},{"id":"e18","sourceId":"procurement-execution-rules-2013","passageId":"p-79ed2856a266ed4661965719","quote":"Zij zijn eisbaar zonder ingebrekestelling door het eenvoudig verstrijken van de uitvoeringstermijn zonder opstelling van een proces-verbaal en worden van rechtswege toegepast voor het totaal aantal dagen vertraging."},{"id":"e19","sourceId":"procurement-execution-rules-2013","passageId":"p-5de9f996cbb94918fbf3c5b1","quote":"mag de ambtshalve maatregelen nochtans treffen zonder het verstrijken van de termijn bedoeld in artikel 44"},{"id":"e20","sourceId":"procurement-execution-rules-2013","passageId":"p-5de9f996cbb94918fbf3c5b1","quote":"wanneer de opdrachtnemer op voorhand expliciet de vastgestelde tekortkomingen heeft toegegeven."},{"id":"e21","sourceId":"procurement-execution-rules-2013","passageId":"p-8ca50529d8587c67a20483a8","quote":"Deze ingebrekestelling geldt als proces-verbaal in de zin van artikel 44"},{"id":"e22","sourceId":"procurement-execution-rules-2013","passageId":"p-8ca50529d8587c67a20483a8","quote":"Wanneer hij de borgtocht niet stelt binnen een laatste termijn van vijftien dagen vanaf de verzendingsdatum"},{"id":"e23","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"Deze laatste beschikt over een termijn van vijftien dagen volgend op de datum van verzending van bovenvermeld proces-verbaal om aan te tonen dat de betreffende onderaannemer werd vervangen."},{"id":"e24","sourceId":"procurement-execution-rules-2013","passageId":"p-041a695ad852bd4638844e55","quote":"Gedurende deze termijn mag het bewijs nog worden geleverd dat de fiscale of sociale schulden werden geregulariseerd."}],"actor":{"text":"Contractor (opdrachtnemer) of a public contract; the contracting authority (aanbesteder) records the shortcomings.","evidenceIds":["e1","e5"]},"action":{"text":"All shortcomings, including non-compliance with the authority's orders, are recorded in a report (proces-verbaal), a copy of which is sent to the contractor at once by registered sending or by electronic sending that equally guarantees the exact date; the contractor must remedy its shortcomings without delay and may send its defence by the same means. Delay penalties do not depend on this report (see the exceptions).","evidenceIds":["e5","e6","e7","e18"]},"conditions":[{"text":"The contractor is in default when the performance does not follow the rules of the contract documents, when, at any time, it does not progress so that it can be fully completed on the set dates, or when the contractor does not comply with validly given written orders of the authority.","evidenceIds":["e1","e2","e3","e4"]},{"text":"Shortcomings expose the contractor to sanctions by one or more of the measures of arts. 45 to 49, 85 to 88, 123, 124, 154 and 155.","evidenceIds":["e12"]}],"exceptions":[{"text":"Where the authority is informed under art. 49/1 of the Social Penal Code that the contractor or a subcontractor in the chain seriously failed to pay its employees their wages on time, or finds or has knowledge that one of them employs illegally staying third-country nationals, it shortens the fifteen-day defence period to a period it sets.","evidenceIds":["e9","e10","e11","e17"]},{"text":"Delay penalties (art. 46): they are due without notice of default by the mere expiry of the performance period, without a report being drawn up, and are applied by operation of law for the total number of days of delay. A contractor that is late can therefore not wait for a report or a defence period before they run (calculation for works: lk-2ddd2c2f-dcdc-4d58-a9aa-1845ecce896c; refund: lk-6218cd8e-aed6-48ef-94db-2efd92a59b11).","evidenceIds":["e18"]},{"text":"Ex officio measures (art. 47 § 1, second paragraph): the authority may take them without waiting for the end of the defence period where the contractor has expressly admitted the shortcomings beforehand (see lk-12c96671-48db-48f3-9dea-2a9b8a22c657).","evidenceIds":["e19","e20"]},{"text":"Performance bond not lodged in time (art. 29): the notice of default itself counts as the report, and the contractor has a final fifteen days from its sending to lodge the bond (see lk-f990fcd3-792d-464e-ae84-a90b68652361).","evidenceIds":["e21","e22"]},{"text":"Subcontractor in an exclusion situation (art. 12/2): within fifteen days from the sending of the report the contractor must show that the subcontractor has been replaced; proof that tax or social debts were regularised is still possible in that period (conditions, corrective measures and shortening: lk-94ad8a63-4a81-46ca-8477-2859624c323b).","evidenceIds":["e23","e24"]}],"timing":[{"text":"Defence within fifteen days of the date the report was sent; silence after that period counts as acknowledgement of the facts found; a shortened period may not be less than five working days for a serious wage-payment failure or two working days for employing illegally staying third-country nationals.","evidenceIds":["e8","e11"]}],"quantities":[{"text":"Fifteen days; at least five working days (wages) or two working days (illegal residence) where shortened.","evidenceIds":["e8","e11"]}],"limitations":["Split from lk-bb6f566c-0992-4b97-9f09-6ac11cac0d32 (LR5 improvement 2026-12-10, review package lp-df5d103939e5346bda5d9887). The original record held several independently amendable articles of the royal decree of 14 January 2013 with different actors as one bundle; it stays as history and its earlier review binds only that original. This record states art. 44 only (default, report and defence), now including the § 3 exposure to further measures.","Source: royal decree of 14 January 2013 laying down the general implementing rules for public contracts (algemene uitvoeringsregels), archived Justel consolidated Dutch text ('Inwerkingtreding : 1 juli 2013'; text updated to 16 September 2024; amended by royal decrees of 2014, 2017, 2018, 2023 and 2024). The archived HTML renders legacy-encoded characters (§, °, é, ë) as U+FFFD; quotes avoid them. Amendments after 16 September 2024 and force on 10 December 2026 were not verified.","Applies only to public contracts within the decree's scope (art. 5: not to contracts estimated below EUR 30,000, subject to art. 6; art. 6 lists exclusions), and many provisions may be derogated from in the contract documents under art. 9; private works for private clients are outside it. The contract documents of a specific tender must be read for the applicable rules.","For Flie: Flie never reports wage or residence matters to an authority; the company's payroll and identity checks remain outside Flie's claims.","The archived text prints 'zonder ver wijl' and 'her stellen' with stray spaces; the quote keeps them. § 2 in this wording results from the royal decree of 22 June 2017 (in force 30 June 2017).","Research proposition only: not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions.","LR5 improvement 2026-12-10 (package lp-8ccb31e66ff8d5701d41ad12): title corrected from 'the authority may shorten' to 'the period is shortened to a period the authority sets': art. 44 § 2, third paragraph ('wordt ... teruggebracht tot een door de aanbesteder te bepalen termijn') makes the reduction mandatory on those triggers and leaves only its length to the authority. Claims unchanged."],"relationships":[{"type":"SPLIT_FROM","target":"lk-bb6f566c-0992-4b97-9f09-6ac11cac0d32","evidenceIds":["e1","e5","e6","e8","e9","e11"],"note":"Atomic successor: art. 44 only (default, report, remedy and defence)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-06-30","evidenceIds":["e13","e14","e15","e16"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 44. An earlier wording may have applied before this date. First application, unverified: the amending royal decree of 22 June 2017 is not archived. Art. 161 and Art. 161/1 extend only Art. 38/1, Art. 38/2 and Art. 38/19 to contracts published, or for which tenders were invited, before 30 June 2017. This suggests that this wording applies only to contracts published or put out to tender from that date, and that older contracts keep the earlier rules. The amendment list of the archived copy also names Art. 44 for the royal decree of 15 April 2018, but the Dutch text of the article shows no mark for it. That decree is not archived; that it changed only the French text of § 2 is unverified."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-efb7fc26-3823-407e-8222-68619dcf73b5

- inputSha256: `b8388099b74179023c907fe0848ec0e30ca8ee225d63d1442bc7f8c8f5086329`
- dependencyDigests: `{}`
- passages: royal-decree-2001-01-25/p-4365d0975a5f4737185c8fd5 (context), royal-decree-2001-01-25/p-fa36f16447307b86d6f1f33a (cited), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-8c2eb12451fe3457205a30cb (context), royal-decree-2001-01-25/p-1a299f10fdf08b88d0bd075a (cited), royal-decree-2001-01-25/p-1acbc3dbaac192f185b169d8 (cited), royal-decree-2001-01-25/p-4bf56afcac5089d123a6d1d7 (context), royal-decree-2001-01-25/p-198306f57db90a2ea9dfa799 (cited), royal-decree-2001-01-25/p-6e3d79a329b487fc1d4fae1c (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-aa95dbd8c603a3dac6bf9cb0 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-641fb81205714c366d231eb7 (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-57ffecf583a8946cc9824af0 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-11ba117657b802c3470f80f9 (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-4f7981e118e77584b963897d (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-6822503b8b2e4a4e256140ce (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-30bde18af8d53711a4eca6b4 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-1eb1525e5ec432ad58868ff9 (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-92e71acfd07f624c571d37a8 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-af822745c8012acade014e6c (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-5d53ac12c308f87d2a0cf13c (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-a6a537999f98c4b0e5e4f71c (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-a20f2f988ec3aad8159b2516 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-18732b614d81b8ff78e8ca42 (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-3a7b7e90c501076e842a5325 (context), wellbeing-at-work-code-2017/p-ff5861b406fdf77e4959d701 (context), wellbeing-at-work-code-2017/p-aa0e03bae59da47b0a11d80b (cited), wellbeing-at-work-code-2017/p-9a97cb8c4a9b7c252f002552 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-d2cd46d3d5eae98c612d0c37 (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-50076bf2f305417a64338e4d (cited), pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13/p-736cbc44f2c1c3c9ae222b26 (context), pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13/p-e2a6f7a129f4505871a634a3 (cited), pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13/p-238879482e27da4fcc09cecb (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-9401d741e0132e1f06f5fa17 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-2cd13a6ca424bd08f5c0c7ca (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-ab008b84ab16a22fa3f351d5 (context), wellbeing-at-work-code-2017/p-7e5e3f75c83ccee2a4f92def (context), wellbeing-at-work-code-2017/p-30a8fb87e84f43be3ba121eb (cited), wellbeing-at-work-code-2017/p-2aedfc5afd1cc9b7f694d1c7 (context), wellbeing-at-work-code-2017/p-887df3f08e1bd749be9530ba (context), wellbeing-at-work-code-2017/p-f8a6106a699af85a56ea7c22 (cited), wellbeing-at-work-code-2017/p-4816483cd189745655d2a0e7 (context), wellbeing-at-work-code-2017/p-c91c062c823529c83049891d (context), wellbeing-at-work-code-2017/p-9bc0a7bc684cb62744262ee8 (cited), wellbeing-at-work-code-2017/p-4895cfdfd4bddcf0c4ddbb37 (cited), wellbeing-at-work-code-2017/p-9cb23d4c0184f4d73c072cf3 (context), wellbeing-at-work-code-2017/p-c9d0a4d1eb521cbf009539ef (context), wellbeing-at-work-code-2017/p-a051239207105fe89a1e49de (cited), wellbeing-at-work-code-2017/p-cf47b6219c6204e3073b8923 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-739cae417f250bb9aeb65751 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-df94be31fb9ca252d11f80f6 (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-aa898183eb8e038c68e43c78 (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-bcfa9bcdd2cd7729abc2576e (context), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-14a4015ab345863e6455eb9b (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-93163fab0eb2fc5d1fa601f1 (cited), pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02/p-18319ddd8ddc820df53ac7cf (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13/p-3c64a9fea4e8e22f462d554f (cited), pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13/p-703d41671cd2949b5cf51fdd (context), pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13/p-999040e664ff5ca0c227d7f2 (context), pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13/p-877eba2d87084e5891832105 (cited), pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13/p-168cb06348b59b0ba312b805 (cited), pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13/p-a88dcaeb9d84651629a89c6e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-efb7fc26-3823-407e-8222-68619dcf73b5","kind":"obligation","title":"Royal decree of 25 January 2001 annex III part A item 14 b: showers where the nature of the work or care for health requires them (enough, large enough, with hot and cold running water, separate or separately used by men and women), otherwise enough washbasins with running water (warm where needed) near the workplaces and changing rooms. PC 124 employers must provide a shower in three named cases, one per six workers, one tap per three workers and separate rooms for men and women, see the exceptions below","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"royal-decree-2001-01-25","passageId":"p-fa36f16447307b86d6f1f33a","quote":"Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere"},{"id":"e2","sourceId":"royal-decree-2001-01-25","passageId":"p-1a299f10fdf08b88d0bd075a","quote":"voldoende geschikte douches ter beschikking van de werknemers te worden gesteld."},{"id":"e3","sourceId":"royal-decree-2001-01-25","passageId":"p-1a299f10fdf08b88d0bd075a","quote":"14. b. 2° De doucheruimten dienen groot genoeg te zijn om elke werknemer in staat te stellen zonder"},{"id":"e4","sourceId":"royal-decree-2001-01-25","passageId":"p-1a299f10fdf08b88d0bd075a","quote":"De douchecellen dienen van warm en koud stromend water te zijn voorzien."},{"id":"e5","sourceId":"royal-decree-2001-01-25","passageId":"p-1a299f10fdf08b88d0bd075a","quote":"Voor mannen en vrouwen dienen aparte doucheruimten te worden ingericht of de doucheruimten dienen"},{"id":"e6","sourceId":"royal-decree-2001-01-25","passageId":"p-1a299f10fdf08b88d0bd075a","quote":"14. b. 1° Wanneer de aard van het werk of de zorg voor de gezondheid dat noodzakelijk maakt, dienen er"},{"id":"e7","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"14. b. 3°. Wanneer er geen douches in de zin van punt 14, b, 1°, eerste alinea, noodzakelijk zijn, dienen in de"},{"id":"e8","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"nabijheid van de werkplekken en de kleedruimten voldoende geschikte wastafels met stromend (zo nodig warm)"},{"id":"e9","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"Voor mannen en vrouwen dienen er aparte wastafels te worden geplaatst of de wastafels dienen gescheiden te"},{"id":"e10","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"14. b. 4°. Indien de douche- of wasruimten en de kleedruimten van elkaar gescheiden zijn, dienen deze ruimten"},{"id":"e11","sourceId":"royal-decree-2001-01-25","passageId":"p-1acbc3dbaac192f185b169d8","quote":"onderling met elkaar in verbinding te staan."},{"id":"e12","sourceId":"royal-decree-2001-01-25","passageId":"p-198306f57db90a2ea9dfa799","quote":"Inwerkingtreding : 01-05-2001"},{"id":"e13","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-641fb81205714c366d231eb7","quote":"Les lavoirs et cabines de douche pour les hommes et les femmes se De wasplaatsen en douchecabines voor mannen en vrouwen zijn in"},{"id":"e14","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-4f7981e118e77584b963897d","quote":"Une douche est prévue par groupe de six travailleurs qui terminent Er wordt voorzien in één douche per groep van zes werknemers die"},{"id":"e15","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-1eb1525e5ec432ad58868ff9","quote":"lavoirs sont aménagés dans des locaux distincts pour les hommes et wasplaatsen moeten voor mannen en vrouwen in afzonderlijke lokalen"},{"id":"e16","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-11ba117657b802c3470f80f9","quote":"Le nombre de robinets doit être d’au moins un pour Het aantal waterkranen bedraagt ten minste één voor"},{"id":"e17","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-11ba117657b802c3470f80f9","quote":"trois ouvriers(ières) cessant simultanément le travail. drie arbeid(st)ers die gelijktijdig ophouden met werken."},{"id":"e18","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-5d53ac12c308f87d2a0cf13c","quote":"Les équipements sociaux doivent être aménagés dès le début des De sociale voorzieningen moeten ingericht worden vanaf de aanvang"},{"id":"e19","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-18732b614d81b8ff78e8ca42","quote":"l’entrepreneur principal convient dans des accords écrits avec le(s) de hoofdaannemer schriftelijke afspraken met de onderaannemer(s)"},{"id":"e20","sourceId":"wellbeing-at-work-code-2017","passageId":"p-aa0e03bae59da47b0a11d80b","quote":"tijdelijke of mobiele bouwplaatsen;"},{"id":"e21","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-50076bf2f305417a64338e4d","quote":"travail est applicable aux employeurs et aux ouvriers(ières) des bouwplaatsen), is deze collectieve arbeidsovereenkomst van toepassing"},{"id":"e22","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-50076bf2f305417a64338e4d","quote":"Sans préjudice des dispositions de l’annexe III - prescrip- Artikel 1. Onverminderd de bepalingen van de bijlage III"},{"id":"e23","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-4f7981e118e77584b963897d","quote":"L’employeur met une douche avec eau chaude et eau froide à la De werkgever stelt een douche met warm en koud water ter"},{"id":"e24","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-4f7981e118e77584b963897d","quote":"- les ouvriers(ières) sont exposés à une chaleur ou à un froid excessifs; - de arbeid(st)ers worden blootgesteld aan extreme warmte of koude;"},{"id":"e25","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-4f7981e118e77584b963897d","quote":"- les ouvriers(ières) effectuent un travail extrêmement salissant; - de arbeid(st)ers sterk bevuilend werk verrichten;"},{"id":"e26","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-4f7981e118e77584b963897d","quote":"- les ouvriers(ières) sont exposés à des agents chimiques ou - de arbeid(st)ers worden blootgesteld aan gevaarlijke chemische of"},{"id":"e27","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-11ba117657b802c3470f80f9","quote":"médecin du travail, les lavabos doivent être pourvus de robinets avec arbeidsgeneesheer moeten de wastafels voorzien zijn van kranen met"},{"id":"e28","sourceId":"pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13","passageId":"p-e2a6f7a129f4505871a634a3","quote":"mobiel karakter of met een grote geografische spreiding, kleine mobiele avec un vestiaire et un réfectoire, peuvent être installés pour les travaux"},{"id":"e29","sourceId":"pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13","passageId":"p-e2a6f7a129f4505871a634a3","quote":"Niettemin dienen op deze bouwplaatsen volgende sociale voorzie- Néanmoins, les équipements sociaux suivants doivent toujours être"},{"id":"e30","sourceId":"pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13","passageId":"p-e2a6f7a129f4505871a634a3","quote":"- stortbaden in de nabijheid van de arbeidspost of centraal ingepland; - des douches à proximité des postes de travail ou installées de façon"},{"id":"e31","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-2cd13a6ca424bd08f5c0c7ca","quote":"pour les travaux de construction de très courte durée, pour les petits worden bij bouwwerken van zeer korte duur en kleine bouwplaatsen (5"},{"id":"e32","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-2cd13a6ca424bd08f5c0c7ca","quote":"Ces modalités sont soumises au préalable pour avis au conseiller en Deze modaliteiten worden voorafgaandelijk ter advies voorgelegd"},{"id":"e33","sourceId":"wellbeing-at-work-code-2017","passageId":"p-30a8fb87e84f43be3ba121eb","quote":"Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan"},{"id":"e34","sourceId":"wellbeing-at-work-code-2017","passageId":"p-f8a6106a699af85a56ea7c22","quote":"per groep van drie werknemers die gelijktijdig hun arbeidstijd be"},{"id":"e35","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9bc0a7bc684cb62744262ee8","quote":"Tenzij uit de resultaten van de risicoanalyse blijkt dat het niet noodzakelijk is, neemt de werkgever bovendien de volgende maatregelen :"},{"id":"e36","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4895cfdfd4bddcf0c4ddbb37","quote":"indien het werk in een stoffige atmosfeer gebeurt, worden passende en adequate sanitaire voorzieningen met douches ter beschikking gesteld van de werknemers;"},{"id":"e37","sourceId":"wellbeing-at-work-code-2017","passageId":"p-a051239207105fe89a1e49de","quote":"er passende en voldoende was- en toiletfaciliteiten ter beschikking stellen van de werknemers, met indien nodig oogdouches of huidantiseptica;"},{"id":"e38","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-df94be31fb9ca252d11f80f6","quote":"le 1er avril 2016 et remplace la convention collective de travail du 1 april 2016 en vervangt de collectieve arbeidsovereenkomst van"},{"id":"e39","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-df94be31fb9ca252d11f80f6","quote":"Elle est conclue pour une durée indéterminée. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e40","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-14a4015ab345863e6455eb9b","quote":"Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e41","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-d2cd46d3d5eae98c612d0c37","quote":"Donné à Bruxelles, le 2 mai 2017. Gegeven te Brussel, 2 mei 2017."},{"id":"e42","sourceId":"pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02","passageId":"p-93163fab0eb2fc5d1fa601f1","quote":"MONITEUR BELGE — 18.05.2017 — BELGISCH STAATSBLAD 57589"},{"id":"e43","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e44","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e45","sourceId":"pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13","passageId":"p-3c64a9fea4e8e22f462d554f","quote":"9 november 2017. le 9 novembre 2017."},{"id":"e46","sourceId":"pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13","passageId":"p-877eba2d87084e5891832105","quote":"Gegeven te Brussel, 13 juni 2018. Donné à Bruxelles, le 13 juin 2018."},{"id":"e47","sourceId":"pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13","passageId":"p-168cb06348b59b0ba312b805","quote":"54126 BELGISCH STAATSBLAD — 05.07.2018 — MONITEUR BELGE"}],"actor":{"text":"Contractors (aannemers) on temporary or mobile construction sites, who apply annex III through art. 50; the item itself names no actor.","evidenceIds":["e1"]},"action":{"text":"Make enough suitable showers available to workers, large enough for each worker to wash unhindered under hygienic conditions and supplied with hot and cold running water, with separate shower rooms for men and women or separate use. Separate use of one room is not enough for PC 124 employers, and fixed numbers apply, subject to the exceptions below.","evidenceIds":["e2","e3","e4","e5","e13","e14"]},"conditions":[{"text":"Applies where the nature of the work or care for health makes showers necessary (14 b 1°).","evidenceIds":["e6"]},{"text":"Where no showers are necessary under 14 b 1°, enough suitable washbasins with running (where needed warm) water must be placed near the workplaces and changing rooms, separate for men and women or separately used where decency requires (14 b 3°). In PC 124 separate use is not enough and a minimum number of taps applies, see the exceptions below.","evidenceIds":["e7","e8","e9","e15","e16","e17"]},{"text":"Where shower or washing rooms and changing rooms are separate, they must be connected to each other (14 b 4°).","evidenceIds":["e10","e11"]},{"text":"In PC 124 the facilities are installed from the start of the construction works (art. 9), and the main contractor makes written agreements with the subcontractors on their installation, use and maintenance (art. 3).","evidenceIds":["e18","e19"]}],"exceptions":[{"text":"Annex III applies only to the extent that no specific or stricter provisions exist that were adopted in execution of the Welfare Act (art. 50, last paragraph). Book III, title 1, of the Codex on well-being at work, which holds its general rules on social facilities at workplaces, does not apply to temporary or mobile construction sites (art. III.1-1, second paragraph, 2°).","evidenceIds":["e1","e20"]},{"text":"Agreement of 10 March 2016 of the joint committee for construction (PC 124, no. 133006/CO/124): it applies to the employers and manual workers of PC 124 without prejudice to annex III (art. 1), so for them its rules come on top of the decree. It does not apply to other employers or to white-collar workers.","evidenceIds":["e21","e22"]},{"text":"Showers in PC 124: the employer must provide a shower with hot and cold water if workers are exposed to extreme heat or cold, do very dirty work, or are exposed to dangerous chemical or biological agents. There is one shower for each group of six workers who finish work at the same time (art. 24).","evidenceIds":["e23","e24","e25","e26","e14"]},{"text":"Men and women in PC 124: washing places and shower cubicles are in separate rooms for men and women (arts. 14 and 21). The alternative of the decree, one room used separately, is therefore not open to these employers.","evidenceIds":["e15","e13"]},{"text":"Washbasins in PC 124: there is at least one tap for three workers who stop work at the same time. In special cases, such as handling irritant, contaminated or greasy substances, and on advice of the prevention adviser-occupational physician, the basins have hot and cold water and suitable cleaning products (art. 23).","evidenceIds":["e16","e17","e27"]},{"text":"Sites of a mobile character or with a large geographical spread in PC 124 (among others road, rail and utility works): where small mobile units with changing room and refectory are used, showers must still always be present, near the workstation or placed centrally (art. 30bis).","evidenceIds":["e28","e29","e30"]},{"text":"Very short works and small sites (5 workers), PC 124: very exceptionally, because the activities are brief and applying the rules is materially impossible, the practical terms of the agreement may be adapted. The adapted terms are first submitted to the prevention adviser-occupational physician for advice (art. 30).","evidenceIds":["e31","e32"]},{"text":"Carcinogenic, mutagenic, reprotoxic or endocrine-disrupting agents: the employer provides a shower with hot and cold water for each group of three exposed workers who finish at the same time (Codex, art. VI.2-9, 3°), which is stricter than one per six. For asbestos work in a dusty atmosphere, facilities with showers are provided unless the risk analysis shows that this is not needed (art. VI.3-38, § 3, e; see lk-52fbd6c4-4e8b-46e8-baa5-1823df4ce219). For work with exposure to biological agents, suitable and sufficient washing facilities are provided (art. VII.1-33, 2°).","evidenceIds":["e33","e34","e35","e36","e37"]}],"timing":[{"text":"The agreement of 10 March 2016 took effect on 1 April 2016 for an indefinite period (art. 37). The royal decree of 2 May 2017 (Belgian Official Gazette of 18 May 2017) made it generally binding. Such a decree works back to the start of the agreement, but never more than one year before its publication (Act of 5 December 1968, art. 32), so the general binding force runs from 18 May 2016. Art. 30bis was added by the agreement of 9 November 2017 (no. 142851/CO/124), generally binding from that date under the royal decree of 13 June 2018 (Belgian Official Gazette of 5 July 2018).","evidenceIds":["e38","e39","e40","e41","e42","e43","e44","e45","e46","e47"]}],"quantities":[{"text":"PC 124: one shower per six workers who finish work at the same time; at least one tap per three workers who stop at the same time.","evidenceIds":["e14","e16","e17"]},{"text":"Exposure to carcinogenic, mutagenic, reprotoxic or endocrine-disrupting agents: one shower per three workers who finish at the same time.","evidenceIds":["e34"]}],"limitations":["Research package rq-e0d675ae77c60819595a9feec6abc732 (royal-decree-2001-01-25), annex III part A items 13 to 18; context passage p-fa36f16447307b86d6f1f33a (art. 50).","Source: royal decree of 25 January 2001 on temporary or mobile construction sites, Justel consolidated Dutch text (archived PDF stamped 18 April 2023, including the amendments of the royal decree of 7 April 2023 in force 15 April 2023). Amendments after that copy were not verified, and force on 10 December 2026 is not certified. Art. 68 says arts. 1 to 67 form title III, chapter V of the Codex on well-being at work; whether the 2017 Codex absorbed or left the decree separate was not verified.","LR5 improvement 2026-12-10: split from the compound record lk-05fa116e-3194-4051-a634-b02ab553cb53 (annex III part A items 13 to 18), which two independent reviews found bundled obligations with different triggers; this record states one item and its own trigger. The original keeps its text and history.","Annex III sets minimum requirements. The agreement of PC 124 also sets rules on construction, temperature, lighting, cleaning and prior consultation (arts. 4 to 12 and 36) that are not all stated here. Art. 24 also sets the layout of the showers and the water temperature. No later agreement that ends or replaces the agreement of 10 March 2016 was found in the archive; an end that is not archived cannot be excluded. Not legal advice and no executable rule; empty arrays do not establish the absence of further conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-05fa116e-3194-4051-a634-b02ab553cb53","evidenceIds":["e2","e3","e4","e5","e6","e7","e8","e9","e10","e11"],"note":"Atomic successor: one item of annex III part A, taken from the same passages as the evidence of the compound original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2001-05-01","evidenceIds":["e12"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 50, annex III, part A."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### royal-decree-2001-01-25 p-4365d0975a5f4737185c8fd5 (context by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-92450aa4-8507-4947-b844-562054873c27, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. 49bis. <Ingevoegd bij KB 2006-03-22/45, art. 6; Inwerkingtreding : 22-04-2006> In de gevallen van
bouwwerken of groepen van bouwwerken waarop de beginselen met betrekking tot de gedwongen mede-
eigendom van toepassing zijn, kunnen de mede-eigenaars, in hun hoedanigheid van eventuele toekomstige
opdrachtgevers, hun taken en verplichtingen inzake het gedeelte van het postinterventiedossier dat betrekking
heeft op de delen van deze bouwwerken in gedwongen mede-eigendom, aan de syndicus toevertrouwen.
De beslissing dienaangaande wordt opgenomen in de statuten bedoeld in artikel 577-4, § 1, van het Burgerlijk
Wetboek, wanneer de statuten voor de eerste maal zijn vastgesteld na 30 april 2006.
Wanneer de statuten vóór of op deze datum zijn vastgesteld, wordt de beslissing opgetekend in het proces-
verbaal van de algemene vergadering van de vereniging van mede-eigenaars en nadien in de statuten
overgeschreven, naar aanleiding van de eerstvolgende statutenwijziging om andere redenen.
Bij toepassing van het eerste lid, bevindt het postinterventiedossier zich op het kantoor van de syndicus van de
vereniging van mede-eigenaars, waar het kosteloos door iedere belanghebbende kan worden geraadpleegd, en
wordt de verplichting tot het overhandigen van het dossier tussen opeenvolgende eigenaars bij een gedeeltelijke
overdracht van het bouwwerk, beperkt tot de gedeelten ervan die betrekking hebben op de overgedragen
privatieve delen.
Onderafdeling IV. - Specifieke verplichtingen van de aannemers.
```

### royal-decree-2001-01-25 p-fa36f16447307b86d6f1f33a (cited by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-92450aa4-8507-4947-b844-562054873c27, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. 50. Onverminderd de verplichtingen die zij hebben ingevolge andere bepalingen inzake het welzijn van de
werknemers bij de uitvoering van hun werk, passen de aannemers de algemene preventiebeginselen toe bedoeld
in artikel 5 van de wet, inzonderheid wat betreft :
1° het in goede orde en met voldoende bescherming van de gezondheid in stand houden van de bouwplaats;
2° de keuze van de plaatsing van de werkplekken rekening houdend met de toegangsmogelijkheden tot de
werkplekken, en de vaststelling van verplaatsings- of verkeerswegen of -zones;
3° de voorwaarden van intern transport en interne behandeling van de materialen en het materieel;
4° het onderhoud, de controle vóór inbedrijfstelling en de periodieke controle van de installaties en toestellen,
ten einde gebreken te voorkomen die de veiligheid en gezondheid van werknemers in gevaar kunnen brengen;
5° de afbakening en inrichting van zones voor definitieve en tussenopslag van verschillende materialen, in het
bijzonder wanneer het gaat om gevaarlijke materialen of stoffen;
6° de voorwaarden voor de verwijdering van gevaarlijke materialen;
7° de opslag en de verwijdering of afvoer van afval en puin;
8° de aanpassing van de daadwerkelijke duur van de verschillende soorten werken of werkfasen, afhankelijk
van de evolutie van de bouwplaats;
9° de samenwerking tussen de aannemers;
10° de wederzijdse inwerkingen met exploitatie- of andere activiteiten ter plaatse op, of in de nabijheid van, de
bouwplaats.
Hiertoe passen zij de voorschriften toe bedoeld in de bijlage III, voor zover er geen specifieke of strengere
bepalingen zijn die zijn vastgesteld in uitvoering van de wet.
```

### royal-decree-2001-01-25 p-e5fae1dd03b7a050504d5ff7 (context by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-92450aa4-8507-4947-b844-562054873c27, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. 50bis. [1 § 1. Om op een tijdelijke of mobiele bouwplaats werkzaamheden uit te voeren met betrekking tot
het realiseren van het bouwwerk, is elke aannemer ertoe gehouden aan zijn werknemers een
basisveiligheidsopleiding met betrekking tot tijdelijke of mobiele bouwplaatsen te verstrekken.
Deze basisveiligheidsopleiding heeft tot doel de werknemers bewust te maken van de risico's die aanwezig
kunnen zijn op een tijdelijke of mobiele bouwplaats, ongeacht of deze risico's voortvloeien uit hun eigen
activiteiten of uit de activiteiten van andere aannemers die aanwezig zijn of zullen zijn op de bouwplaats.
Zonder afbreuk te doen aan de eventuele wettelijke verplichting tot het volgen van een specifieke opleiding,
beoogt deze basisveiligheidsopleiding ten minste de volgende doelstellingen:
1° beschikken over een basiskennis van de rol en de taken van de actoren betrokken bij tijdelijke of mobiele
bouwplaatsen;
2° beschikken over een basiskennis betreffende de organisatie van een efficiënte samenwerking op een
tijdelijke of mobiele bouwplaats, met het oog op de veiligheid en gezondheid op de bouwplaats en het welzijn op
het werk;
3° beschikken over een basiskennis van de algemene preventiebeginselen bedoeld in artikel 5 van de wet;
4° kennis hebben van de toepassing van de passende preventiemaatregelen;
5° inzicht hebben in en toepassen van veilig en gezond gedrag op een tijdelijke of mobiele bouwplaats.
De aannemer moet op elk ogenblik kunnen aantonen dat de basisveiligheidsopleiding die zijn werknemers
hebben gevolgd, beantwoordt aan de in het derde lid beoogde doelstellingen.
Deze opleiding heeft een totale duur van tenminste acht uur.
```

### royal-decree-2001-01-25 p-1a299f10fdf08b88d0bd075a (cited by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-92450aa4-8507-4947-b844-562054873c27, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
hen geschikte kleedruimten beschikbaar gesteld te worden.
De kleedruimten dienen gemakkelijk toegankelijk, ruim genoeg en van zitplaatsen voorzien te zijn.
14. a. 2°. De kleedruimten dienen groot genoeg te zijn en zodanig te zijn uitgerust dat de werknemers eventueel
hun werkkleding alsmede hun eigen kleding en persoonlijke eigendommen kunnen laten drogen en deze achter
slot en grendel kunnen opbergen.
Indien de omstandigheden zulks vereisen (gevaarlijke stoffen, vocht en vuil) dienen werkkleding en eigen kleding
en persoonlijke eigendommen afzonderlijk te kunnen worden bewaard.
14. a. 3°. Er dienen aparte kleedruimten voor mannen en vrouwen te worden ingericht of die ruimten dienen
gescheiden te worden gebruikt.
14. a. 4°. Wanneer er geen kleedkamers in de zin van punt 14, a, 1°, eerste alinea, nodig zijn, dient elke
werknemer te kunnen beschikken over een ruimte waar hij zijn eigen kleding en persoonlijke eigendommen
achter slot en grendel kan bewaren.
14. b. Douches en wastafels.
14. b. 1° Wanneer de aard van het werk of de zorg voor de gezondheid dat noodzakelijk maakt, dienen er
voldoende geschikte douches ter beschikking van de werknemers te worden gesteld.
Voor mannen en vrouwen dienen aparte doucheruimten te worden ingericht of de doucheruimten dienen
gescheiden te worden gebruikt.
14. b. 2° De doucheruimten dienen groot genoeg te zijn om elke werknemer in staat te stellen zonder
belemmeringen en onder passende hygiënische omstandigheden toilet te maken.
De douchecellen dienen van warm en koud stromend water te zijn voorzien.
```

### royal-decree-2001-01-25 p-1acbc3dbaac192f185b169d8 (cited by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-92450aa4-8507-4947-b844-562054873c27, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
14. b. 3°. Wanneer er geen douches in de zin van punt 14, b, 1°, eerste alinea, noodzakelijk zijn, dienen in de
Pagina 30 van 37 Copyright Belgisch S taatsblad 18-04-2023
nabijheid van de werkplekken en de kleedruimten voldoende geschikte wastafels met stromend (zo nodig warm)
water te worden geplaatst.
Voor mannen en vrouwen dienen er aparte wastafels te worden geplaatst of de wastafels dienen gescheiden te
worden gebruikt, wanneer de betamelijkheid zulks vereist.
14. b. 4°. Indien de douche- of wasruimten en de kleedruimten van elkaar gescheiden zijn, dienen deze ruimten
onderling met elkaar in verbinding te staan.
14. c. Toiletten en wasgelegenheid.
De werknemers dienen in de nabijheid van hun werkplek te kunnen beschikken over verpozingsruimten,
kleedkamers en douche- of wasruimten en speciale ruimten voorzien van voldoende toiletten en wastafels.
Voor mannen en vrouwen dienen aparte toiletten te worden ingericht of de toiletten dienen gescheiden te
worden gebruikt.
15. Verpozingsruimten en onderkomens.
15. a. Wanneer de veiligheid of de gezondheid van de werknemers zulks met name vanwege de aard van het
werk of het aantal werknemers of vanwege de afgelegenheid van de bouwplaats noodzakelijk maakt, dienen de
werknemers de beschikking te hebben over gemakkelijk bereikbare verpozingsruimten en/of onderkomens.
15. b. De verpozingsruimten en/of onderkomens dienen voldoende ruim bemeten te zijn en uitgerust met een
gezien het aantal werknemers voldoende aantal tafels en stoelen met rugleuning.
15. c. Bij ontbreken van dergelijke ruimten dienen de werknemers de beschikking te hebben over andere
```

### royal-decree-2001-01-25 p-4bf56afcac5089d123a6d1d7 (cited by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-92450aa4-8507-4947-b844-562054873c27, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
faciliteiten waar zij zich tijdens werkpauzes kunnen ophouden.
15. d. Vaste onderkomens moeten voldoende sanitaire voorzieningen, een eetruimte en een
ontspanningsruimte omvatten, behalve indien zij slechts bij uitzondering worden gebruikt.
Zij moeten uitgerust zijn met bedden, kasten, tafels en stoelen met rugleuning met inachtneming van het aantal
werknemers, en bij de verdeling moet rekening worden gehouden met de eventuele aanwezigheid van
werknemers van beide seksen.
15. e. In de verpozingsruimten en onderkomens dienen de nodige maatregelen te worden getroffen om niet-
rokers te beschermen tegen de door tabaksrook veroorzaakte overlast.
16. Zwangere vrouwen en zogende moeders.
Zwangere vrouwen en zogende moeders moeten de gelegenheid hebben om onder passende omstandigheden
te gaan liggen om uit te rusten.
17. Gehandicapte werknemers.
Bij de inrichting van werkplaatsen dient, in voorkomend geval, rekening te worden gehouden met gehandicapte
werknemers.
Dit geldt met name voor deuren, verkeersroutes, trappen, douches, wastafels, toiletten en werkplekken die
door gehandicapte werknemers worden gebruikt en werkplekken waar zij rechtstreeks werkzaam zijn.
18. Voorschriften van uiteenlopende aard.
18. a. De omgeving en de omtrek van de bouwplaats dienen te worden gemarkeerd en te zijn omgeven door
afzettingen, zodat zij duidelijk zichtbaar en als zodanig herkenbaar zijn.
18. b. De werknemers dienen zowel op de bouwplaats, als in de verschillende ruimten en in de nabijheid van de
```

### royal-decree-2001-01-25 p-6fa04e9e4ef69b239f221ec0 (cited by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-d9ff6e24-f63a-4850-932c-370ca3669a23)

```text
werkplek, over voldoende drinkwater en eventueel over een andere geschikte, alcoholvrije drank te kunnen
beschikken.
18. c. De werknemers dienen :
- over faciliteiten te beschikken om hun maaltijden onder bevredigende omstandigheden te kunnen nuttigen;
- zo nodig over faciliteiten te beschikken om hun maaltijden onder bevredigende omstandigheden te kunnen
bereiden.
Art. 2N3. Deel B. - Specifieke minimumvoorschriften voor de werkplekken op bouwplaatsen.
Inleidende opmerking.
Indien specifieke omstandigheden zulks vereisen, moet de indeling van de minimumvoorschriften in twee
afdelingen, zoals hierna is gedaan, niet bindend worden geacht.
Afdeling I. - Werkplekken in ruimten op de bouwplaatsen.
1. Stabiliteit en stevigheid.
De ruimten moeten een constructie en een stabiliteit bezitten die aangepast zijn aan de aard van het gebruik dat
ervan wordt gemaakt.
2. Deuren van nooduitgangen.
De deuren van nooduitgangen dienen naar buiten open te gaan.
Deze deuren moeten op zodanige wijze zijn gesloten dat ze gemakkelijk en onmiddellijk kunnen worden geopend
door iedereen die ze in geval van nood moet gebruiken.
Schuif- en draaideuren mogen niet als nooduitgang worden gebruikt.
3. Ventilatie.
```

### royal-decree-2001-01-25 p-198306f57db90a2ea9dfa799 (cited by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-92450aa4-8507-4947-b844-562054873c27, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
JUSTEL - Geconsolideerde wetgeving
http://www.ejustice.just.fgov.be/eli/besluit/2001/01/25/2001012050/justel
Dossiernummer : 2001-01-25/34
Titel
25 JANUARI 2001. - Koninklijk besluit betreffende de tijdelijke of mobiele bouwplaatsen.
Situatie : De van kracht zijnde wijzigingen, gepubliceerd tot en met 14-04-2023, zijn verwerkt.
Bron : TEWERKSTELLING EN ARBEID
Publicatie : Belgisch Staatsblad van 07-02-2001 bladzijde : 3305
Inwerkingtreding : 01-05-2001
Inhoudstafel
Afdeling I. - Toepassingsgebied en definities.
```

### royal-decree-2001-01-25 p-6e3d79a329b487fc1d4fae1c (context by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-92450aa4-8507-4947-b844-562054873c27, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. 1-3
Afdeling II. - (Bouwwerken met een totale oppervlakte kleiner dan 500 m2 waar werken worden uitgevoerd door
meerdere aannemers.)
```

### pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02 p-d2cd46d3d5eae98c612d0c37 (cited by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-92450aa4-8507-4947-b844-562054873c27, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 2 mai 2017. Gegeven te Brussel, 2 mei 2017.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 10 mars 2016 Collectieve arbeidsovereenkomst van 10 maart 2016
Humanisation du travail Humanisering van de arbeid
(Convention enregistrée le 27 mai 2016 (Overeenkomst geregistreerd op 27 mei 2016
sous le numéro 133006/CO/124) onder het nummer 133006/CO/124)
CHAPITRE Ier. — Dispositions communes HOOFDSTUK I. Gemeenschappelijke bepalingen
er
```

### pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02 p-50076bf2f305417a64338e4d (cited by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-92450aa4-8507-4947-b844-562054873c27, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Article 1 . Sans préjudice des dispositions de l’annexe III - prescrip- Artikel 1. Onverminderd de bepalingen van de bijlage III
tions minimales de sécurité et de santé applicables sur les chantiers - minimumvoorschriften inzake veiligheid en gezondheid van
visées à l’article 5, a (Code titre III : lieux de travail - chapitre V : toepassing op bouwplaatsen zoals bedoeld in artikel 5, a
chantiers temporaires ou mobiles), la présente convention collective de (Codex titel III : arbeidsplaatsen - hoofdstuk V : tijdelijke of mobiele
travail est applicable aux employeurs et aux ouvriers(ières) des bouwplaatsen), is deze collectieve arbeidsovereenkomst van toepassing
entreprises ressortissant à la Commission paritaire de la construction. op de werkgevers en de arbeid(st)ers van de ondernemingen die
ressorteren onder het Paritair Comité voor het bouwbedrijf.
La présente convention collective de travail doit être affichée à un Deze collectieve arbeidsovereenkomst moet uitgehangen worden op
endroit bien visible et accessible pour les ouvriers(ières). een voor de alle arbeid(st)ers goed zichtbare en toegankelijke plaats.
```

### pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02 p-a20f2f988ec3aad8159b2516 (cited by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-92450aa4-8507-4947-b844-562054873c27, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. 2. Emplacement Art. 2. Plaats
Sur les chantiers et dans les lieux de travail du secteur de la Op de bouwplaatsen en in de arbeidsplaatsen van de bouwsector
construction, les équipements sociaux (vestiaires, réfectoires, lavoirs, worden de sociale voorzieningen (kleedkamers, refters, wasplaatsen,
toilettes, salles de récupération) sont établis dans un ou plusieurs toiletten, verpozingslokalen) ondergebracht in één of meer lokalen die
locaux complètement séparés du poste de travail. volledig van de werkpost zijn gescheiden.
Les vestiaires et lavoirs doivent être réunis dans un seul local ou dans De kleedkamers en wasplaatsen moeten in één lokaal of in
les locaux contigus communiquant entre eux. aangrenzende lokalen die met elkaar in verbinding staan, worden
ingericht.
Le nombre d’équipements sociaux est proportionnel au nombre Het aantal sociale voorzieningen staat in functie tot het aantal
d’ouvriers(ières) occupé(e)s simultanément. gelijktijdig tewerkgestelde arbeid(st)ers.
```

### pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02 p-18732b614d81b8ff78e8ca42 (cited by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-92450aa4-8507-4947-b844-562054873c27, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. 3. Sous-traitants Art. 3. Onderaannemers
Sans préjudice des dispositions de l’article 29 de la loi relative au Onverminderd de bepalingen van artikel 29 van de wet betreffende
bien-être des travailleurs lors de l’exécution de leur travail, het welzijn van de werknemers bij de uitvoering van hun werk, maakt
l’entrepreneur principal convient dans des accords écrits avec le(s) de hoofdaannemer schriftelijke afspraken met de onderaannemer(s)
soustraitant(s), de l’installation, de l’utilisation et de l’entretien des omtrent de installatie, het gebruik en het onderhoud van de sociale
équipements sociaux. voorzieningen.
L’entrepreneur principal informera le sous-traitant en cas de De hoofdaannemer zal de onderaannemer op de hoogte brengen als
non-respect ou de respect partiel de ces accords. Si le sous-traitant n’y hij zich niet of gebrekkig houdt aan de afspraken. Indien de
donne pas suite, l’entrepreneur principal se chargera lui-même, et aux onderaannemer hier geen gevolg aan geeft, zal de hoofdaannemer, en
frais du sous-traitant, de l’exécution de ces accords. op kosten van de onderaannemer, zelf instaan voor de uitvoering van
deze afspraken.
```

### pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02 p-af822745c8012acade014e6c (cited by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-92450aa4-8507-4947-b844-562054873c27, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. 8. Fumées de tabac Art. 8. Tabaksrook
Conformément aux dispositions légales, il existe une interdiction Conform de wettelijke bepalingen is er een absoluut rookverbod in
absolue de fumer dans les équipements sociaux. de sociale voorzieningen.
```

### pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02 p-5d53ac12c308f87d2a0cf13c (cited by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-92450aa4-8507-4947-b844-562054873c27, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. 9. Accès Art. 9. Toegangen
L’implantation des équipements sociaux ainsi que les possibilités De inplanting en de toegangsmogelijkheden van de sociale voorzie-
d’accès à ceux-ci sont établies après avis du conseiller en prévention- ningen worden bepaald na advies van de preventieadviseur-
médecin du travail. arbeidsgeneesheer.
S’il s’agit d’un chantier temporaire ou mobile, l’implantation des Indien het een tijdelijke of mobiele bouwplaats betreft, dienen de
équipements sociaux et les possibilités d’accès à ceux-ci doivent être inplanting en de toegangsmogelijkheden van de sociale voorzieningen
reprises dans le plan de sécurité et de santé par le coordinateur de door de veiligheidscoördinator te worden opgenomen in het veiligheids-
sécurité et ce, après avis du conseiller en prévention-médecin du en gezondheidsplan en dit na advies van de preventieadviseur-
travail. arbeidsgeneesheer.
Les équipements sociaux doivent être aménagés dès le début des De sociale voorzieningen moeten ingericht worden vanaf de aanvang
travaux de construction. van de bouwwerken.
L’accès aux équipements sociaux est dégagé. De toegang tot de sociale voorzieningen wordt vrijgehouden.
```

### pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02 p-a6a537999f98c4b0e5e4f71c (context by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-92450aa4-8507-4947-b844-562054873c27, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. 10. Eclairage Art. 10. Verlichting
En cas de luminosité naturelle insuffisante, les équipements sociaux Indien het natuurlijk licht onvoldoende is, moeten de sociale
doivent être pourvus d’un éclairage artificiel adéquat. voorzieningen uitgerust worden met een aangepaste kunstmatige
verlichting.
Les équipements sociaux sont également équipés d’un éclairage de De sociale voorzieningen zijn tevens uitgerust met een voldoende
secours suffisamment puissant. sterke noodverlichting.
```

### pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02 p-bb11b148ffd214cb9e099ac6 (context by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1)

```text
Art. 7. Entretien Art. 7. Onderhoud
L’employeur est tenu de désigner une ou plusieurs personnes pour Eén of meer personen moeten door de werkgever aangeduid worden
l’entretien des équipements sociaux. voor het onderhoud van de sociale voorzieningen.
Les équipements sociaux doivent être nettoyés au moins une fois par De sociale voorzieningen moeten minstens éénmaal per dag
jour et ce, conformément aux consignes du fabricant, notamment en ce gereinigd worden en dit volgens de voorschriften van de fabrikant,
qui concerne les méthodes, moyens et produits de nettoyage. onder andere wat betreft schoonmaakmethodes, -middelen en
-producten.
En cas de travail en équipes, les équipements sociaux seront nettoyés Bij ploegenarbeid worden de sociale voorzieningen gereinigd vóór
avant chaque changement d’équipe. iedere ploegwisseling.
Les déchets doivent être stockés soigneusement et éliminés chaque Het afval moet dagelijks zorgvuldig opgeborgen en verwijderd
jour conformément à la réglementation d’application. worden overeenkomstig de van toepassing zijnde regelgeving.
```

### pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02 p-a0bbb390c49b89860e491ab3 (context by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-d9ff6e24-f63a-4850-932c-370ca3669a23)

```text
Art. 16. Entretien Art. 16. Onderhoud
Les armoires doivent être régulièrement entretenues et nettoyées. De kasten moeten regelmatig onderhouden en gereinigd worden.
CHAPITRE III. — Réfectoires HOOFDSTUK III. — Refters
```

### pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02 p-cfa024bc550a26af3b521eaf (cited by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-d9ff6e24-f63a-4850-932c-370ca3669a23)

```text
Art. 17. Construction Art. 17. Constructie
Les dimensions des réfectoires en surface et en cubage libre sont De afmetingen van de refters in oppervlakte en vrije inhoud worden
calculées en fonction du nombre maximum de personnes qui les berekend volgens het maximum aantal personen dat de refter gelijktij-
utilisent simultanément. dig gebruikt.
La superficie du réfectoire doit être de 1,50 m2 De oppervlakte van de refter moet minimum 1,50 m2
minimum par personne. per persoon bedragen.
La hauteur ne peut pas être inférieure à 2 m. De hoogte mag niet minder dan 2 m bedragen.
```

### pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02 p-f69f718193d9da14cfa8e590 (cited by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-d9ff6e24-f63a-4850-932c-370ca3669a23)

```text
Art. 18. Équipement Art. 18. Uitrusting
Les réfectoires doivent être pourvus : De refters moeten voorzien zijn van :
- d’un nombre suffisant de tables et de chaises ou de bancs avec - een voldoende aantal tafels en stoelen of banken met rugleuning;
dossier;
- d’un poste d’eau potable; - een drinkwatervoorziening;
- d’équipements appropriés pour entreposer et garder les aliments au - geschikte voorzieningen om de voedingswaren op te bergen en koel
frais et pour faire la vaisselle; te houden en om de vaat te doen;
- d’un appareil pour réchauffer les aliments et les boissons; - een opwarmtoestel voor eten en drinken;
- de dispositifs hygiéniques pour les ordures et les déchets. - hygiënische voorzieningen voor vuilnis en afval.
```

### pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02 p-2cd792d8dddb6cbe6d2c847c (cited by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-d9ff6e24-f63a-4850-932c-370ca3669a23)

```text
Art. 19. Équipement local de récupération Art. 19. Uitrusting verzorgingslokaal
Dans certains cas particuliers (chaleur ou froid excessifs, activités In bepaalde bijzondere gevallen (extreme warmte of koude, werk-
exigeant une consommation considérable d’énergie, stress psychique zaamheden die veel energieverbruik vereisen, hevige psychische
très important,...), définis au préalable après avis du conseiller en stress,...), voorafgaandelijk bepaald na advies van de preventieadviseur-
prévention-médecin du travail, un local de récupération distinct est arbeidsgeneesheer, wordt een afgescheiden verzorgingslokaal
prévu, soit dans le réfectoire, soit à un autre endroit. voorzien, hetzij in de refter, hetzij in een andere plaats.
2
La superficie du local de repos s’élève à 1,5 m De oppervlakte van het rustlokaal bedraagt tenminste 1,5 m2
minimum par personne. per persoon.
Le local est désigné à l’aide d’un pictogramme. Het lokaal wordt aangeduid met een pictogram.
Le nombre de sièges est égal au nombre d’ouvriers(ières) qui doivent Het aantal zitplaatsen is gelijk aan het aantal arbeid(st)ers die er
en disposer simultanément. gelijktijdig moeten over beschikken.
```

### pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02 p-aa95dbd8c603a3dac6bf9cb0 (context by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. 20. Entretien Art. 20. Onderhoud
Le réfectoire est nettoyé tous les jours et les tables sont nettoyées De refter wordt dagelijks gereinigd en de tafels na elke maaltijd.
après chaque repas.
MONITEUR BELGE — 18.05.2017 — BELGISCH STAATSBLAD 57593
CHAPITRE IV. — Lavoirs HOOFDSTUK IV. — Wasplaatsen
```

### pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02 p-9401d741e0132e1f06f5fa17 (context by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-92450aa4-8507-4947-b844-562054873c27, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. 29. Équipement Art. 29. Uitrusting
Du papier hygiénique ainsi que des poubelles doivent se trouver Er moeten toiletpapier en afvalbakjes in de toiletten aanwezig zijn en
dans les toilettes et celles-ci doivent être nettoyées au moins chaque deze moeten minstens elke dag of volgens de voorschriften van de
jour ou selon les consignes du fabricant. fabrikant gereinigd worden.
CHAPITRE VI. — Situations de chantiers spécifiques HOOFDSTUK VI. — Specifieke bouwplaatssituaties
```

### pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02 p-2cd13a6ca424bd08f5c0c7ca (cited by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-92450aa4-8507-4947-b844-562054873c27, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. 30. Équipements sociaux sur les petits chantiers Art. 30. Sociale voorzieningen op kleine bouwplaatsen
Compte tenu de la brièveté des activités et de l’impossibilité Zeer uitzonderlijk kunnen, omwille van de kortstondigheid van de
matérielle, les modalités d’application concrètes de la présente conven- activiteiten en de materiële onmogelijkheid, de concrete toepassings-
tion collective de travail peuvent très exceptionnellement être adaptées modaliteiten van deze collectieve arbeidsovereenkomst aangepast
pour les travaux de construction de très courte durée, pour les petits worden bij bouwwerken van zeer korte duur en kleine bouwplaatsen (5
chantiers (5 ouvriers). arbeiders).
Ces modalités sont soumises au préalable pour avis au conseiller en Deze modaliteiten worden voorafgaandelijk ter advies voorgelegd
prévention-médecin du travail. aan de preventieadviseur-arbeidsgeneesheer.
```

### pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02 p-ab008b84ab16a22fa3f351d5 (cited by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-92450aa4-8507-4947-b844-562054873c27, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. 31. Toilettes chimiques - Cabines WC Art. 31. Chemische toiletten - WC-cabines
S’il est impossible d’installer des toilettes standard à proximité du Indien het onmogelijk is standaardtoiletten dicht bij de arbeidspost te
poste de travail, il est possible d’opter en complément pour des travaux installeren, kan aanvullend voor wegenwerken en omvangrijke bouw-
routiers et des chantiers de grande ampleur, pour des toilettes plaatsen geopteerd worden voor chemische toiletten en WC-cabines die
chimiques ou cabines WC qui répondent aux exigences suivantes : aan de volgende vereisten voldoen :
- une construction solide; - een solide constructie;
- un toit translucide et/ou un éclairage artificiel; - een lichtdoorlatend dak en/of kunstverlichting;
- un extracteur; - een tochtvrije ventilatie;
- un sol antidérapant; - een slipvrije bodem;
- un WC avec chasse; - een toiletbak met waterspoeling;
- une séparation entre le WC et le collecteur d’excréments, pourvu - een afscheiding tussen toiletbak en het opvangreservoir, voorzien
d’un couvercle et d’une commande à pédale; van een klep met pedaalbediening;
- un urinoir avec chasse; - een urinoir met stromend water;
- un dérouleur de papier; - een toiletpapierhouder;
- une patère; - een klerenhaak;
- une poubelle; - een afvalbakje;
- une porte avec système de verrouillage. - een deurvergrendeling.
Il doit y avoir au minimum 1 cabine pour 10 ouvriers(ières). Er moet minstens 1 cabine zijn per 10 arbeid(st)ers.
MONITEUR BELGE — 18.05.2017 — BELGISCH STAATSBLAD 57595
Le collecteur d’excréments doit être vidé selon les besoins et au Het opvangreservoir moet volgens de behoeften en ten minste
```

### pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13 p-736cbc44f2c1c3c9ae222b26 (context by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-92450aa4-8507-4947-b844-562054873c27, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing Article 1er. La présente convention collective de travail est applica-
op de werkgevers en de arbeiders van de ondernemingen die behoren ble aux employeurs et aux ouvriers des entreprises qui ressortissent à la
tot het Paritair Comité voor het bouwbedrijf. Commission paritaire de la construction.
BELGISCH STAATSBLAD — 05.07.2018 — MONITEUR BELGE 54127
Onder″ arbeiders″ wordt verstaan : de arbeiders en de arbeidsters. Par ″ouvriers″, on entend : les ouvriers et les ouvrières.
Deze collectieve arbeidsovereenkomst heeft tot doel de collectieve La présente convention collective de travail a pour but de compléter
arbeidsovereenkomst van 10 maart 2016 betreffende de humanisering la convention collective de travail du 10 mars 2016 relative à
van de arbeid (registratienummer : 133006/CO/124) aan te vullen met l’humanisation du travail (numéro d’enregistrement : 133006/CO/124)
een bepaling over de sociale voorzieningen op bouwplaatsen met een avec une disposition relative aux équipements sociaux sur les chantiers
mobiel karakter of met een grote geografische spreiding. avec un caractère mobile ou avec une large dispersion géographique.
HOOFDSTUK II. — Wijzigende bepaling CHAPITRE II. — Disposition modificative
```

### pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13 p-e2a6f7a129f4505871a634a3 (cited by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-92450aa4-8507-4947-b844-562054873c27, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. 2. In hoofdstuk VI, getiteld ″specifieke bouwplaatssituaties″, Art. 2. Le chapitre VI, intitulé ″situations de chantiers spécifiques″,
van de voormelde collectieve arbeidsovereenkomst van 10 maart 2016 de la convention collective de travail du 10 mars 2016 précitée, est
wordt een artikel 30bis toegevoegd dat als volgt luidt : complété par un article 30bis, rédigé comme suit :
″Art. 30bis. Sociale voorzieningen op bouwplaatsen met een mobiel ″Art. 30bis. Equipements sociaux sur les chantiers avec un caractère
karakter of met een grote geografische spreiding mobile ou avec une large dispersion géographique
Uitzonderlijk kunnen voor bouwwerken op bouwplaatsen met een Exceptionnellement, de petits équipements sociaux mobiles intégrés,
mobiel karakter of met een grote geografische spreiding, kleine mobiele avec un vestiaire et un réfectoire, peuvent être installés pour les travaux
geïntegreerde sociale voorzieningen met een kleedkamer en een refter de construction sur des chantiers avec un caractère mobile ou avec une
worden ingezet. large dispersion géographique.
Voor de inrichting van deze geïntegreerde sociale voorzieningen kan En ce qui concerne l’aménagement de ces équipements sociaux
worden afgeweken van de voorwaarde van artikel 14 dat de refter en de intégrés, il est possible de déroger à la condition de l’article 14 selon
kleedkamer gescheiden moeten zijn. laquelle le réfectoire et les vestiaires doivent être séparés.
Het gebruik van dergelijke geïntegreerde sociale voorzieningen dient L’utilisation de ces équipements sociaux intégrés doit être soumise
voorafgaandelijk ter advies voorgelegd te worden aan de preventie- au préalable pour avis au conseiller en prévention-médecin du travail.
adviseurarbeidsgeneesheer.
Niettemin dienen op deze bouwplaatsen volgende sociale voorzie- Néanmoins, les équipements sociaux suivants doivent toujours être
ningen steeds aanwezig te zijn : présents sur ces chantiers :
- stortbaden in de nabijheid van de arbeidspost of centraal ingepland; - des douches à proximité des postes de travail ou installées de façon
centrale;
- standaardtoiletten of chemische toiletten dicht bij de werkpost. - des toilettes standard ou chimiques à proximité du poste de travail.
```

### pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13 p-238879482e27da4fcc09cecb (cited by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-92450aa4-8507-4947-b844-562054873c27, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Commentaar : Commentaire :
Met ″bouwwerken op bouwplaatsen met een mobiel karakter of met Par ″travaux de construction sur des chantiers avec un caractère
een grote geografische spreiding″ worden onder meer bedoeld : mobile ou avec une large dispersion géographique″, l’on entend
wegeniswerken, spoorwerken, nutswerken, enz.″. notamment : travaux de voirie, ferroviaires, d’utilité publique, etc.″.
HOOFDSTUK III. — Geldigheidsduur CHAPITRE III. — Durée de validité
```

### pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13 p-3c64a9fea4e8e22f462d554f (cited by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-92450aa4-8507-4947-b844-562054873c27, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. 3. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 3. La présente convention collective de travail entre en vigueur
9 november 2017. le 9 novembre 2017.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de Sa durée de validité et ses modalités de dénonciation sont identiques
voormelde collectieve arbeidsovereenkomst van 10 maart 2016 die zij à celles de la convention collective de travail précitée du 10 mars 2016
wijzigt. qu’elle modifie.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 13 juin 2018.
13 juni 2018.
De Minister van Werk, Le Ministre de l’Emploi,
K. PEETERS K. PEETERS
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2018/201627] [2018/201627]
13 JUNI 2018. — Koninklijk besluit waarbij algemeen verbindend 13 JUIN 2018. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 27 sep- collective de travail du 27 septembre 2017, conclue au sein de la
tember 2017, gesloten in het Paritair Subcomité voor de elektri- Sous-commission paritaire des électriciens : installation et distri-
ciens : installatie en distributie, betreffende het loopbaanverlof (1) bution, relative au congé de carrière (1)
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
```

### pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02 p-739cae417f250bb9aeb65751 (cited by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-92450aa4-8507-4947-b844-562054873c27, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. 36. Pour l’application de la présente convention collective de Art. 36. Iedere werkgever moet voor de toepassing van deze
travail, chaque employeur est tenu de demander au préalable l’avis du collectieve arbeidsovereenkomst voorafgaandelijk het advies vragen
comité pour la prévention et la protection au travail ou à défaut, de la aan het comité voor preventie en bescherming op het werk of, bij
délégation syndicale. A défaut d’une délégation syndicale, l’employeur ontstentenis, aan de vakbondsafvaardiging. Bij ontstentenis van een
consulte lui-même ses ouvriers(ières) quant à l’application des vakbondsafvaardiging raadpleegt de werkgever zelf zijn arbeid(st)ers
dispositions de la présente convention. omtrent de toepassing van de bepalingen van deze overeenkomst.
Cela vaut en particulier pour toutes les dispositions où l’avis du Dit geldt inzonderheid voor al de bepalingen waar het advies van de
conseiller en prévention-médecin du travail est demandé. preventieadviseur-arbeidsgeneesheer gevraagd wordt.
L’employeur fournit au comité PPT ou, à défaut, à la délégation Tevens verstrekt de werkgever alle informatie aan het comité PBW of,
syndicale, toutes les informations concernant les mesures prises en bij ontstentenis, aan de vakbondsafvaardiging, betreffende de maatre-
application de cet arrêté. gelen die getroffen worden in toepassing van dit besluit.
CHAPITRE IX. — Durée de validité HOOFDSTUK IX. — Geldigheidsduur
```

### pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02 p-df94be31fb9ca252d11f80f6 (cited by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-92450aa4-8507-4947-b844-562054873c27, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. 37. La présente convention collective de travail entre en vigueur Art. 37. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er avril 2016 et remplace la convention collective de travail du 1 april 2016 en vervangt de collectieve arbeidsovereenkomst van
10 février 2005 (numéro d’enregistrement : 75638/CO/124). 10 februari 2005 (registratienummer : 75638/CO/124).
Elle est conclue pour une durée indéterminée. Zij wordt gesloten voor een onbepaalde tijd.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met inachtneming
6 mois, signifié par lettre recommandée au président de la Commission van een opzeggingstermijn van 6 maanden. De opzegging wordt
paritaire de la construction. betekend bij aangetekend schrijven gericht aan de voorzitter van het
Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 2 mai 2017. Gezien om te worden gevoegd bij het koninklijk besluit van
2 mei 2017.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
*
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[C − 2017/20280] [C − 2017/20280]
2 MAI 2017. — Arrêté royal rendant obligatoire la convention 2 MEI 2017. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 30 juin 2016, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 30 juni 2016,
Commission paritaire de la construction, fixant le taux de la gesloten in het Paritair Comité voor het bouwbedrijf, tot vaststel-
cotisation au fonds de sécurité d’existence Constructiv (1) ling van het bedrag van de bijdrage aan het fonds voor bestaans-
```

### pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02 p-aa898183eb8e038c68e43c78 (context by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-92450aa4-8507-4947-b844-562054873c27, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
zekerheid Constructiv (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02 p-bcfa9bcdd2cd7729abc2576e (context by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-92450aa4-8507-4947-b844-562054873c27, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
er
```

### pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02 p-14a4015ab345863e6455eb9b (cited by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-92450aa4-8507-4947-b844-562054873c27, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Article 1 . Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 10 mars 2016, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 10 maart 2016,
paritaire de la construction, relative à l’humanisation du travail. gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de
humanisering van de arbeid.
57590 MONITEUR BELGE — 18.05.2017 — BELGISCH STAATSBLAD
```

### pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13 p-703d41671cd2949b5cf51fdd (context by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-92450aa4-8507-4947-b844-562054873c27, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13 p-168cb06348b59b0ba312b805 (cited by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-92450aa4-8507-4947-b844-562054873c27, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
54126 BELGISCH STAATSBLAD — 05.07.2018 — MONITEUR BELGE
HOOFDSTUK IX. — Slotbepalingen CHAPITRE IX. — Dispositions finales
```

### pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13 p-a88dcaeb9d84651629a89c6e (context by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-92450aa4-8507-4947-b844-562054873c27, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. 23. Deze collectieve arbeidsovereenkomst vervangt de collec- Art. 23. La présente convention collective de travail remplace la
tieve arbeidsovereenkomst van 18 november 2015 (geregistreerd op convention collective de travail du 18 novembre 2015 (enregistrée le
10 februari 2016 onder het nummer 131278), gesloten in het Paritair 10 février 2016 sous le numéro 131278), conclue au sein de la
Subcomité voor de exploitatie van bioscoopzalen, betreffende de Sous-commission paritaire pour l’exploitation de salles de cinéma,
arbeids- en loonvoorwaarden van sommige werknemers. concernant les conditions de travail et de rémunération de certains
travailleurs.
Deze collectieve arbeidsovereenkomst treedt in werking op La présente convention collective de travail entre en vigueur le
1 januari 2017. 1er janvier 2017.
Zij wordt gesloten voor onbepaalde tijd. Elle est conclue pour une durée indéterminée.
Zij kan op verzoek van de meest gerede ondertekenende partij Elle peut être dénoncée par la partie signataire la plus diligente,
worden opgezegd met een opzeggingstermijn van drie maanden. Deze moyennant un préavis de trois mois. Cette dénonciation doit être
opzegging moet per aangetekende brief worden gericht aan de adressée par lettre recommandée au président de la Sous-commission
voorzitter van het Paritair Subcomité voor de exploitatie van bioscoop- paritaire pour l’exploitation de salles de cinéma et aux organisations
zalen en aan de ondertekenende organisaties. signataires.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 13 juin 2018.
13 juni 2018.
De Minister van Werk, Le Ministre de l’Emploi,
K. PEETERS K. PEETERS
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-29e349ed-9058-46d9-b9e7-bf8926cee4be, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-92450aa4-8507-4947-b844-562054873c27, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-29e349ed-9058-46d9-b9e7-bf8926cee4be, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-92450aa4-8507-4947-b844-562054873c27, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-29e349ed-9058-46d9-b9e7-bf8926cee4be, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-92450aa4-8507-4947-b844-562054873c27, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### wellbeing-at-work-code-2017 p-ff5861b406fdf77e4959d701 (context by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-92450aa4-8507-4947-b844-562054873c27, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. II.9-47. Het ondervoorzitterschap van de Hoge Raad wordt waargenomen door de leidend ambtenaar HUA of de leidend ambtenaar TWW.
De in het eerste lid bedoelde personen vervullen de opdrachten van de voorzitter wanneer deze verhinderd is, volgens de volgorde bepaald in het huishoudelijke reglement."
BOEK III. - ARBEIDSPLAATSEN
TITEL 1. - BASISEISEN BETREFFENDE ARBEIDSPLAATSEN
HOOFDSTUK I. - Toepassingsgebied en algemene beginselen
```

### wellbeing-at-work-code-2017 p-aa0e03bae59da47b0a11d80b (cited by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-92450aa4-8507-4947-b844-562054873c27, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. III.1-1. Deze titel is van toepassing op elke plaats die bestemd is als locatie voor werkplekken in gebouwen van de onderneming of inrichting, met inbegrip van elke andere plaats op het terrein van de onderneming of inrichting waartoe de werknemer in het kader van de uitvoering van zijn werk toegang heeft.
Deze titel is niet van toepassing op:
1� buiten de onderneming of inrichting gebruikte transportmiddelen, noch op de arbeidsplaatsen binnen transportmiddelen;
2� tijdelijke of mobiele bouwplaatsen;
3� winningsindustrie�n;
4� vissersvaartuigen;
5� velden, bossen en andere terreinen die deel uitmaken van een landbouwbedrijf of bosbouwbedrijf doch buiten het bebouwde gebied van dat bedrijf gelegen zijn.
```

### wellbeing-at-work-code-2017 p-9a97cb8c4a9b7c252f002552 (context by lk-1a51d9e2-a924-4674-b52f-c5aa91d724a1, lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-92450aa4-8507-4947-b844-562054873c27, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. III.1-2. Onverminderd de toepassing van specifieke maatregelen die voortvloeien uit de risicoanalyse, is de werkgever er toe gehouden de nodige maatregelen te treffen opdat de arbeidsplaatsen te allen tijde zouden beantwoorden aan de bepalingen van deze titel.
De werkgever vraagt het voorafgaand advies van het Comit� over de maatregelen die getroffen worden in toepassing van deze titel.
Hij verstrekt tevens alle informatie aan het Comit� en aan de werknemers betreffende de maatregelen die getroffen worden in toepassing van deze titel.
```

### royal-decree-1974-04-18 p-1a3a0aea0b02f5cc1199aad9 (cited by lk-29e349ed-9058-46d9-b9e7-bf8926cee4be, lk-c0fe1091-ab57-4673-82f8-90c6bcf65f53)

```text
Art. 13. <KB 1984-01-06/30, art. 1, 003> � 1. Onverminderd de toepassing van de bepalingen van dit hoofdstuk, blijft de werkgever ertoe gehouden het loon te betalen van de feestdag die samenvalt met een werkloosheidsdag en die valt tijdens een regeling van gedeeltelijke werkloosheid bij toepassing van de artikelen 49 tot 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
� 2. (In afwijking op � 1, is het loon verschuldigd door de werkgever beperkt tot het brutoloon van de feestdag, verminderd met de sociale zekerheidsbijdragen bedoeld in artikel 38, � 2, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid der werknemers voor ��n, twee, drie, vier, vijf, zes, zeven, acht, negen feestdagen die met een werkloosheidsdag samenvallen vanaf respectievelijk de 26e, 51e, 76e, 101e, 126e, 151e, 176e, 201e en 226e dag gedeeltelijke werkloosheid gedurende hetzelfde kalenderjaar of vanaf respectievelijk de 31e, 61e, 91e, 121e, 151e, 181e, 211e, 241e, 271e dag gedeeltelijke werkloosheid gedurende hetzelfde kalenderjaar wanneer het een arbeidsregeling van zes dagen per week betreft.) <KB 1989-03-23/30, art. 1, 004; Inwerkingtreding : 1989-01-01>
� 3. (opgeheven) <KB 1989-03-23/30, art. 2, 004; Inwerkingtreding : 1989-01-01>
```

### royal-decree-1974-04-18 p-eaa5a941b4d0181223921aff (cited by lk-29e349ed-9058-46d9-b9e7-bf8926cee4be, lk-c0fe1091-ab57-4673-82f8-90c6bcf65f53)

```text
Art. 14. <KB 1989-03-23/30, art. 3, 004; Inwerkingtreding : 1989-01-01> (De werkgever blijft gehouden tot betaling van :
1� het loon voor ��n feestdag die valt in de periode van veertien dagen die volgt op het einde van de arbeidsovereenkomst of van de verrichting van de arbeid, voor zover de werknemer, zonder onderbreking die aan hem is toe te schrijven, gedurende een periode van vijftien dagen tot ��n maand in dienst van de onderneming is gebleven;
2� het loon voor de feestdagen die vallen in de periode van dertig dagen die volgt op het einde van de arbeidsovereenkomst of van de verrichting van de arbeid, voor zover de werknemer, zonder onderbreking die aan hem is toe te schrijven, gedurende een periode van meer dan ��n maand in dienst van de onderneming is gebleven.
Gelden niet als onderbreking van de in het eerste lid bedoelde perioden van tewerkstelling, de dagen waarop gewoonlijk niet wordt gewerkt. Deze dagen worden mee in aanmerking genomen voor de bepaling van de duur van de periode van tewerkstelling.) <KB 1999-05-25/48, art. 1, 005; Inwerkingtreding : 29-06-1999>
Behalve in het geval waarin de arbeidsovereenkomst zou be�indigd worden ten gevolge van een staking, is de bepaling van het eerste lid niet van toepassing wanneer de werknemer de arbeidsovereenkomst be�indigt zonder een dringende reden of wanneer de werkgever ze om een dringende reden be�indigt.
De verplichting tot betaling van het loon houdt in elk geval op zodra de werknemer begint te arbeiden voor een nieuwe werkgever.
```

### royal-decree-1974-04-18 p-8644b7f4f5d8ce5d4fd1e20e (cited by lk-29e349ed-9058-46d9-b9e7-bf8926cee4be, lk-c0fe1091-ab57-4673-82f8-90c6bcf65f53)

```text
Art. 15. De werknemer die voor een feestdag een vergoeding ontvangt op grond van de wetgeving betreffende de arbeidsongevallen of van die inzake de beroepsziekten, heeft alleen maar recht op het verschil tussen het loon, berekend overeenkomstig de bepalingen van hoofdstuk II, en de vergoeding die ter uitvoering van de voornoemde wetgevingen wordt betaald.
HOOFDSTUK IV. _ Slotbepalingen.
```

### pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24 p-1ea2a507e3b9dcb48af084cb (context by lk-29e349ed-9058-46d9-b9e7-bf8926cee4be)

```text
Art. 2. La Ministre qui a l’Emploi dans ses attributions est chargée Art. 2. De Minister bevoegd voor Werk is belast met de uitvoering
de l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 24 octobre 2008. Gegeven te Brussel, 24 oktober 2008.
ALBERT ALBERT
Par le Roi : Van Koningswege :
La Vice-Première Ministre De Vice-Eerste Minister
et Ministre de l’Emploi et de l’Egalité des Chances, en Minister van Werk en Gelijke Kansen,
Mme J. MILQUET Mevr. J. MILQUET
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 10 avril 2008 Collectieve arbeidsovereenkomst van 10 april 2008
Payement du salaire affèrent aux jours fériés du 1er janvier et de Noël Betaling van loon voor de feestdagen van 1 januari en Kerstmis
(Convention enregistrée le 22 avril 2008 (Overeenkomst geregistreerd op 22 april 2008
sous le numéro 87941/CO/124) onder het nummer 87941/CO/124)
```

### pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24 p-b060974586b762e32d80d022 (cited by lk-29e349ed-9058-46d9-b9e7-bf8926cee4be)

```text
Article 1er. La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op
aux employeurs et aux ouvriers des entreprises ressortissant à la de werkgevers en de arbeiders van de ondernemingen die onder de
Commission paritaire de la construction. bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteren.
L’on entend par ″ouvriers″ : les ouvriers et les ouvrières. Onder ″arbeiders″ wordt verstaan : de arbeiders en arbeidsters.
```

### pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24 p-83181012a7fff3f224768663 (cited by lk-29e349ed-9058-46d9-b9e7-bf8926cee4be)

```text
Art. 2. Pour le paiement du salaire afférent aux jours fériés du Art. 2. Voor de betaling van het loon van de feestdagen van
1er janvier et de Noël, les périodes de quatorze et de trente jours, fixées 1 januari en Kerstmis worden de periodes van veertien en dertig dagen,
par l’article 14, alinéa 1er, 1° et 2°, de l’arrêté royal du 18 avril 1974 bepaald in artikel 14, 1e lid, 1° en 2°, van het koninklijk besluit van
déterminant les modalités générales d’exécution de la loi du 4 jan- 18 april 1974 tot bepaling van de algemene wijze van uitvoering van de
vier 1974 relative aux jours fériés, sont portées à soixante jours. wet van 4 januari 1974 betreffende de feestdagen, op zestig dagen
gebracht.
```

### pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24 p-1fe24f168e6365ff68bd7a4c (cited by lk-29e349ed-9058-46d9-b9e7-bf8926cee4be)

```text
Art. 3. La présente convention collective de travail entre en vigueur Art. 3. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er mai 2008 et est donc applicable pour la première fois au paiement 1 mei 2008 en is dus voor het eerst van toepassing voor de feestdag van
du salaire afférent au jour férié de Noël 2008. Elle remplace la Kerstmis 2008. Zij vervangt de collectieve arbeidsovereenkomst van
convention collective de travail du 30 juin 1980 relative au paiement 30 juni 1980 betreffende de betaling van het loon voor de feestdagen
du salaire afférent aux jours fériés du 1er janvier et de Noël. van 1 januari en Kerstmis.
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstand dat ze
peut, en tout temps, être mise en concordance avec les dispositions te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsover-
Commission paritaire de la construction. eenkomsten.
Elle peut être dénoncée par l’une des parties, moyennant un préavis Zij kan door één der partijen worden opgezegd met in achtneming
de six mois, signifié par lettre recommandée au président de la van een opzeggingstermijn van zes maanden. De opzegging wordt
Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 24 octobre 2008. Gezien om te worden gevoegd bij het koninklijk besluit van
24 oktober 2008.
La Vice-Première Ministre De Vice-Eerste Minister
et Ministre de l’Emploi et de l’Egalité des Chances, en Minister van Werk en Gelijke Kansen,
Mme J. MILQUET Mevr. J. MILQUET
```

### pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24 p-50c6858ad1242728934af20a (context by lk-29e349ed-9058-46d9-b9e7-bf8926cee4be)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition de la Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
er
```

### pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24 p-59fc50737c7e2bce64c8bf48 (cited by lk-29e349ed-9058-46d9-b9e7-bf8926cee4be)

```text
Article 1 . Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 10 avril 2008, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 10 april 2008,
paritaire de la construction, concernant le payement du salaire afférent gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de
aux jours fériés du 1er janvier et de Noël. betaling van loon voor de feestdagen van 1 januari en Kerstmis.
```

### pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24 p-8a5e4cfb121c67da9d3099f1 (cited by lk-29e349ed-9058-46d9-b9e7-bf8926cee4be)

```text
6264 MONITEUR BELGE — 28.01.2009 − Ed. 2 — BELGISCH STAATSBLAD
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
F. 2009 — 282 [C − 2008/13486] N. 2009 — 282 [C − 2008/13486]
24 OCTOBRE 2008. — Arrêté royal rendant obligatoire la convention 24 OKTOBER 2008. — Koninklijk besluit waarbij algemeen verbin-
collective de travail du 10 avril 2008, conclue au sein de la dend wordt verklaard de collectieve arbeidsovereenkomst van
Commission paritaire de la construction, concernant le payement 10 april 2008, gesloten in het Paritair Comité voor het bouwbedrijf,
du salaire afférent aux jours fériés du 1er janvier et de Noël (1) betreffende de betaling van loon voor de feestdagen van 1 januari en
Kerstmis (1)
ALBERT II, Roi des Belges, ALBERT II, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### royal-decree-2001-01-25 p-8c2eb12451fe3457205a30cb (cited by lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
13. a. De werkgever dient ervoor te zorgen dat er op elk moment gekwalificeerd personeel aanwezig is om
eerste hulp te verlenen.
Er dienen maatregelen te worden getroffen om werknemers die betrokken zijn bij een ongeval of die plotseling
onwel worden, te kunnen vervoeren voor medische verzorging.
13. b. Wanneer de omvang van de bouwplaats of de aard van de werkzaamheden dat noodzakelijk maakt,
dienen een of meer ruimten beschikbaar te zijn voor het verlenen van eerste hulp.
13. c. De voor het verlenen van eerste hulp bestemde ruimten dienen te worden voorzien van de uitrusting en
de materialen die voor deze hulp absoluut noodzakelijk zijn en dienen gemakkelijk met brancards toegankelijk te
zijn.
Zij moeten worden gemarkeerd overeenkomstig de bepalingen betreffende de veiligheids- en
gezondheidssignalering op het werk.
13. d. Ook op alle plaatsen waar de arbeidsomstandigheden dat vereisen dient materiaal voor eerste hulp
aanwezig te zijn.
Dit materiaal dient te zijn voorzien van een passende markering en dient gemakkelijk bereikbaar te zijn.
Het adres en het telefoonnummer van de plaatselijke eerste hulppost moeten duidelijk zichtbaar zijn
aangegeven.
14. Sanitaire voorzieningen.
14. a. Kleedkamers en garderobekasten.
14. a. 1°. Indien de werknemers speciale werkkleding moeten dragen en hun uit gezondheids- of
betamelijkheidsoverwegingen niet kan worden verzocht zich in een andere ruimte om te kleden, dienen er voor
```

### royal-decree-2001-01-25 p-8056ac40b95752eb359bcd1d (context by lk-3932c7a5-d9c7-4c44-833d-94abe386af3b)

```text
Wanneer op deze verkeersroutes vervoermiddelen worden gebruikt, dient voor de andere op de bouwplaats
aanwezige personen een voldoende veiligheidsafstand in acht te worden genomen of dienen passende
beschermende maatregelen te worden getroffen.
De routes dienen duidelijk te worden gemarkeerd, regelmatig gecontroleerd en onderhouden.
10. c. De voor voertuigen bestemde verkeersroutes dienen op voldoende afstand te zijn gelegen van deuren,
poorten, doorgangen voor voetgangers, gangen en trappen.
10. d. Indien de bouwplaats zones bevat waarvoor een beperkte toegang geldt, dienen deze zones te worden
uitgerust met voorzieningen die verhinderen dat onbevoegde werknemers deze zones betreden.
Er dienen de nodige maatregelen te worden getroffen om werknemers die gevarenzones mogen betreden te
beschermen.
Gevarenzones dienen zeer duidelijk gemarkeerd te worden.
11. Laadplatforms en -hellingen.
11. a. Laadplatforms en -hellingen dienen aangepast te zijn aan de omvang van de te vervoeren lasten.
11. b. Laadplatforms dienen over ten minste één uitgang te beschikken.
11. c. Laadhellingen dienen zo veilig te zijn dat werknemers er niet ten val kunnen komen.
12. Bewegingsruimte op de werkplek.
Het oppervlak van de werkplek moet zodanig zijn ingedeeld dat de werknemers rekening houdend met de
aanwezige noodzakelijke uitrusting of materialen, voldoende bewegingsvrijheid voor hun werkzaamheden
hebben.
13. Eerste hulp.
```

### pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02 p-30bde18af8d53711a4eca6b4 (context by lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. 13. Précautions à prendre durant la pause des ouvriers(ières) Art. 13. Voorzorgen te nemen gedurende de rustpauze van de
arbeid(st)ers
57592 MONITEUR BELGE — 18.05.2017 — BELGISCH STAATSBLAD
Les pauses sont interdites dans des endroits dangereux ou insalubres Het is verboden te pauzeren in gevaarlijke of ongezonde plaatsen
(par exemple : toitures, échafaudages, à proximité de puits, (bijvoorbeeld : daken, steigers, nabij putten, uitgravingen, machines,...).
d’excavations, de machines,...).
Les ouvrières(ières) sont tenu(e)s d’utiliser les équipements mis à De arbeid(st)ers zijn verplicht de voorzieningen die hen ter
leur disposition et de respecter les consignes données par le(s) beschikking worden gesteld te gebruiken en de richtlijnen die hen
responsable(s) compétent(s). verstrekt worden door de bevoegde verantwoordelijke(n) na te leven.
CHAPITRE II. — Vestiaires HOOFDSTUK II. — Kleedkamers
```

### pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02 p-1eb1525e5ec432ad58868ff9 (cited by lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. 14. Equipement Art. 14. Uitrusting
Il est interdit d’installer des réfectoires dans les vestiaires ou d’y Het is verboden in de kleedkamers refters in te richten of de
autoriser les ouvriers(ières) à prendre leurs repas. Les vestiaires et arbeid(st)ers toe te laten er maaltijden te nemen. De kleedkamers en
lavoirs sont aménagés dans des locaux distincts pour les hommes et wasplaatsen moeten voor mannen en vrouwen in afzonderlijke lokalen
pour les femmes. ingericht worden.
Les vestiaires doivent être pourvus de dispositifs adéquats pour De kleedkamers moeten voorzien zijn van gepast materiaal voor het
sécher, suspendre et ranger les vêtements. drogen, ophangen en opbergen van kledingstukken.
```

### pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02 p-92e71acfd07f624c571d37a8 (cited by lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. 15. Armoires Art. 15. Kasten
Chaque ouvrier(ière) doit disposer de deux armoires, une pour les Iedere arbeid(st)er beschikt over twee kleerkasten, de ene voor
vêtements de travail et une pour les vêtements personnels. Lorsqu’il werkkledij, de andere voor eigen kledij. Wanneer er geen specifiek
n’existe pas de risque spécifique, il est possible de déroger à cette risico is, kan van deze bepaling afgeweken worden op advies bekomen
disposition sur avis obtenu après concertation conformément à na overleg overeenkomstig artikel 36 van deze collectieve
l’article 36 de la présente convention collective de travail et une seule arbeidsovereenkomst en dient er bijgevolg slechts één kast ter
armoire doit par conséquent être mise à disposition. beschikking gesteld worden.
Les armoires doivent être individuelles, réalisées dans un matériau De kasten moeten individueel zijn, vervaardigd uit hard en
dur et lavable et séparées par des cloisons complètes. afwasbaar materiaal en gescheiden door volle tussenschotten.
La ventilation doit être efficace. De luchtverversing moet doeltreffend zijn.
Elles doivent être pourvues d’au moins une patère par compartiment In de kast moet zich ten minste één klerenhaak per vak bevinden en
ainsi que d’une planchette pour la coiffure. een legplank voor het hoofddeksel.
Les armoires doivent pouvoir être fermées à clé. De kasten moeten op slot kunnen.
Les armoires doivent être suffisamment spacieuses pour ranger De kasten moeten voldoende ruim zijn om de kledingstukken naar
correctement les vêtements. behoren op te bergen.
Chaque travailleur doit également pouvoir garder ses vêtements en Tevens moet elke werknemer zijn kledij tijdens de werktijd achter
lieu sûr pendant les heures de travail. slot en grendel kunnen bewaren.
```

### pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02 p-3a7b7e90c501076e842a5325 (context by lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-92450aa4-8507-4947-b844-562054873c27, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. 4. Construction Art. 4. Constructie
Les équipements sociaux peuvent être constitués par des De sociale voorzieningen mogen opgericht worden met uitneembare
constructions fixes, démontables ou mobiles. Ils doivent pouvoir of verplaatsbare vaste constructies. Ze moeten bestand zijn tegen
résister aux influences climatologiques comme le vent, la pluie, la neige, klimatologische invloeden zoals wind, regen, sneeuw, warmte, kou-
la chaleur, le froid,... de,...
Les parois doivent être conçues dans un matériau dur et isolant. De wanden moeten uit hard, isolerend materiaal zijn vervaardigd.
Le sol et les murs doivent être lisses et imperméables pour pouvoir De vloer en de muren moeten effen en waterdicht zijn, zodat ze op
être nettoyés de manière hygiénique. een hygiënische manier kunnen onderhouden worden.
Les équipements sociaux doivent également être montés de manière Tevens zijn de sociale voorzieningen stevig en stabiel opgesteld.
solide et stable.
```

### pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02 p-f40033e419ce78620bdb2938 (cited by lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed)

```text
Art. 35. Il est interdit de mettre des boissons alcoolisées à la Art. 35. Het is verboden alcoholische dranken ter beschikking te
disposition des ouvriers(ières). stellen.
CHAPITRE VIII. — Concertation avec le comité pour la prévention HOOFDSTUK VIII. — Overleg met het comité voor preventie en
et la protection au travail bescherming op het werk
```

### wellbeing-at-work-code-2017 p-7e5e3f75c83ccee2a4f92def (context by lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. VI.1-58. De laboratoria die analyses verrichten van dergelijke monsters, nemen deel aan interlaboratoriumvergelijkingen of vakbekwaamheidsprogramma's, of verrichten analyses van proefmonsters wanneer de algemene directie TWW erom verzoekt.
Wanneer de resultaten van een laboratorium dat deelneemt aan deze proeven of programma's onvoldoende zijn, kunnen de verslagen van het laboratorium ongeldig worden verklaard en in dat geval dienen de hierop betrekking hebbende metingen te worden overgedaan, zonder kosten voor de klant. De herhaling van de metingen gebeurt slechts nadat het laboratorium heeft aangetoond dat het de analysetechniek beheerst. De criteria die voor de beoordeling van de resultaten van de proeven worden gebruikt, worden v��r de proef vastgelegd.
TITEL 2. [1 - Kankerverwekkende, mutagene en reprotoxische agentia en agentia met hormoonontregelende eigenschappen]1
----------
(1)<KB 2023-07-02/02, art. 3, 024; Inwerkingtreding : 28-07-2023>
```

### wellbeing-at-work-code-2017 p-30a8fb87e84f43be3ba121eb (cited by lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. VI.2-1.Deze titel is van toepassing op werkzaamheden waarbij werknemers ten gevolge van het werk worden of kunnen worden blootgesteld aan [1 kankerverwekkende, mutagene of [2 reprotoxische agentia of agentia met hormoonontregelende eigenschappen]2]1.
Deze titel is niet van toepassing wanneer de werknemers uitsluitend aan ioniserende stralingen worden blootgesteld.
Deze titel is evenwel slechts van toepassing op de agentia bedoeld in bijlage VI.2-3, voor zover uit de risicoanalyse blijkt dat er een [4 kankerverwekkend, mutageen, reprotoxisch of hormoonontregelend]4 effect is [3 voor de werknemers]3.
----------
(1)<KB 2017-07-21/40, art. 4, 002; Inwerkingtreding : 21-09-2017>
(2)<KB 2023-07-02/02, art. 5, 024; Inwerkingtreding : 28-07-2023>
(3)<KB 2024-05-12/20, art. 114, 029; Inwerkingtreding : 20-06-2024>
(4)<KB 2026-05-25/09, art. 4, 034; Inwerkingtreding : 13-06-2026>
```

### wellbeing-at-work-code-2017 p-2aedfc5afd1cc9b7f694d1c7 (context by lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. VI.2-2.� 1. Voor de toepassing van deze titel wordt onder kankerverwekkend agens verstaan :
1� een stof die of een mengsel dat voldoet aan de criteria om als kankerverwekkend te worden ingedeeld in categorie 1A of 1B zoals bepaald in bijlage I bij Verordening (EG) nr. 1272/2008;
2� een stof of mengsel bedoeld in bijlage VI.2-1 "Lijst met carcinogene stoffen en mengsels";
3� een stof, mengsel of proc�d� bedoeld in bijlage VI.2-2 "Lijst van de proc�d�s tijdens welke een stof of mengsel vrijkomt", alsmede een stof of mengsel die (dat) vrijkomt bij een in dezelfde bijlage bedoeld proc�d�.
� 2. [6 Voor de toepassing van deze titel wordt onder mutageen agens verstaan:
1� een stof die, of een mengsel dat voldoet aan de criteria om als mutageen in geslachtscellen te worden ingedeeld in categorie 1A of 1B, zoals bepaald in bijlage I bij Verordening (EG) nr. 1272/2008;
2� een stof, mengsel of proc�d� bedoeld in bijlage VI.2-2 "Lijst van de proc�d�s tijdens welke een stof of mengsel vrijkomt", alsmede een stof of mengsel die (dat) vrijkomt bij een in dezelfde bijlage bedoeld proc�d�]6.
[1 � 2/1. [5 Voor de toepassing van deze titel wordt onder reprotoxisch agens verstaan:
een stof die of een mengsel dat voldoet aan de criteria om als voor de voortplanting giftig te worden ingedeeld in categorie 1A of 1B zoals bepaald in bijlage I bij Verordening (EG) nr. 1272/2008.]5]1
[3 � 2/2. Voor de toepassing van deze titel wordt onder agens met hormoonontregelende eigenschappen verstaan:
1� een stof die of een mengsel dat voldoet aan de criteria om als hormoonontregelend te worden ingedeeld in categorie 1 of 2 zoals bepaald in bijlage I, punt 3.11, bij Verordening (EG) nr. 1272/2008;
2� een stof of mengsel bedoeld in bijlage VI.2-4 "Lijst met hormoonontregelende stoffen en mengsels".]3
� 3. Voor de toepassing van deze titel wordt onder grenswaarde de limiet verstaan van het tijdgewogen gemiddelde van de concentratie voor een [2 kankerverwekkend, mutageen of [4 reprotoxisch agens of agens met hormoonontregelende eigenschappen]4]2 in de lucht in de ademhalingszone van een werknemer gedurende een gespecificeerde referentieperiode als bepaald in bijlage VI.1-1.
----------
(1)<KB 2017-07-21/40, art. 3, 002; Inwerkingtreding : 21-09-2017>
(2)<KB 2017-07-21/40, art. 5, 002; Inwerkingtreding : 21-09-2017>
(3)<KB 2023-07-02/02, art. 4, 024; Inwerkingtreding : 28-07-2023>
(4)<KB 2023-07-02/02, art. 6, 024; Inwerkingtreding : 28-07-2023>
(5)<KB 2023-11-16/13, art. 7, 026; Inwerkingtreding : 14-12-2023>
(6)<KB 2026-05-25/09, art. 5, 034; Inwerkingtreding : 13-06-2026>
```

### wellbeing-at-work-code-2017 p-887df3f08e1bd749be9530ba (context by lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. VI.2-8.De werkgevers nemen passende maatregelen om de zones waar werkzaamheden worden uitgevoerd die blijkens de in artikel VI.2-3 bedoelde analyse een risico voor [1 het welzijn]1 van de werknemers opleveren, alleen toegankelijk te maken voor werknemers die deze plaatsen wegens hun werk of functie moeten betreden.
----------
(1)<KB 2024-05-12/20, art. 115, 029; Inwerkingtreding : 20-06-2024>
```

### wellbeing-at-work-code-2017 p-f8a6106a699af85a56ea7c22 (cited by lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. VI.2-9.De werkgever neemt, overeenkomstig de bepalingen betreffende de sociale voorzieningen van boek III, titel 1, hoofdstuk VI, de volgende maatregelen :
1� in zones waar risico voor blootstelling aan [1 kankerverwekkende, mutagene of [2 reprotoxische agentia of agentia met hormoonontregelende eigenschappen]2]1 bestaat, verbiedt de werkgever uitdrukkelijk de werknemers :
a) het gebruik van maaltijden en drank;
b) het roken.
2� de werkgever stelt twee individuele kleerkasten ter beschikking van iedere werknemer die wordt of kan worden blootgesteld : ��n voor de werkkleding en ��n voor de stadskleding;
3� bovendien stelt hij een douche met warm en koud water ter beschikking van de werknemers, naar verhouding van ��n per groep van drie werknemers die gelijktijdig hun arbeidstijd be�indigen.
----------
(1)<KB 2017-07-21/40, art. 4, 002; Inwerkingtreding : 21-09-2017>
(2)<KB 2023-07-02/02, art. 5, 024; Inwerkingtreding : 28-07-2023>
```

### wellbeing-at-work-code-2017 p-4816483cd189745655d2a0e7 (context by lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. VI.2-10.De werkgever is ertoe gehouden de werknemers PBM te bezorgen overeenkomstig de bepalingen van boek IX, titel 2.
Wanneer er een risico op blootstelling aan [1 kankerverwekkende, mutagene of [2 reprotoxische agentia of agentia met hormoonontregelende eigenschappen]2]1 bestaat, neemt hij bovendien de nodige maatregelen, opdat :
1� de PBM aangepast zouden zijn aan de werkzaamheden;
2� de door de werknemers gedragen PBM na het werk zouden worden bewaard in een uitsluitend daarvoor bestemde aangewezen plaats en aan een werknemer zouden worden toevertrouwd die ingelicht is over de te nemen maatregelen betreffende de eventuele reiniging, ontsmetting, controle en het eventuele herstel, v��r deze weer worden gebruikt.
Hij ziet erop toe dat in ieder geval de PBM zo mogelijk v��r, maar in ieder geval na ieder gebruik gecontroleerd en gereinigd worden.
----------
(1)<KB 2017-07-21/40, art. 4, 002; Inwerkingtreding : 21-09-2017>
(2)<KB 2023-07-02/02, art. 5, 024; Inwerkingtreding : 28-07-2023>
```

### wellbeing-at-work-code-2017 p-c91c062c823529c83049891d (context by lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. VI.3-37.[1 � 1. Onverminderd de toepassing van de specifieke bepalingen van de artikelen VI.3-67 tot VI.3-72, verschaft de werkgever een passende theoretische en praktische opleiding aan alle werknemers die aan asbest worden of kunnen worden blootgesteld.
Deze opleiding wordt verstrekt voorafgaand aan de eerste mogelijke blootstelling en vervolgens jaarlijks, alsook wanneer aanvullende opleidingsbehoeften worden vastgesteld. De preventieadviseur-arbeidsarts en het Comit� geven een voorafgaand advies over het opleidingsprogramma en zijn uitvoering.
De duur van deze opleiding wordt afgestemd op de taken van de betrokken werknemers.
� 2. De inhoud van deze opleiding is voor de werknemers gemakkelijk te begrijpen. Zij wordt afgestemd op de kenmerken van het beroep van de werknemers en de specifieke taken en werkmethoden die met het beroep gepaard gaan. Zij verschaft hun de nodige actuele kennis en vaardigheden inzake preventie en veiligheid, met name met betrekking tot:
1� de eigenschappen van asbest en de effecten van asbest op de gezondheid bij blootstelling aan asbest, met inbegrip van het synergetische effect van roken;
2� de soorten producten of materialen die asbest kunnen bevatten en hun aanwending in installaties en gebouwen;
3� de handelingen die zouden kunnen leiden tot blootstelling aan asbest en het belang van preventieve controles om zulke blootstelling tot een minimum te beperken;
4� de vereisten en voorschriften inzake het gezondheidstoezicht;
5� de veilige werkmethoden, beschermingsmiddelen en meettechnieken;
6� het dragen en gebruiken van PBM met inbegrip van de rol, de keuze, de beperkingen, het juiste gebruik en praktische kennis ervan, met bijzondere aandacht voor ademhalingstoestellen;
7� de noodprocedures, met inbegrip van eerste hulp op de bouwplaats;
8� de ontsmettingsprocedures;
9� de verwijdering van afvalstoffen;
10� de reglementering inzake de bescherming van werknemers tegen de blootstelling aan asbest.
� 3. Deze opleiding wordt gegeven door een lesgever met aantoonbare actuele kennis van en praktijkervaring met de beroepsblootstelling aan asbest ingevolge de werkzaamheden van de werknemers waarvoor de opleiding bedoeld is.
Het gebruikte les- en cursusmateriaal, en de documentatie die aantoont dat de lesgever voldoet aan deze voorwaarden, worden ter beschikking gehouden van de met het toezicht belaste ambtenaar.
� 4. Iedere werknemer die de opleiding heeft gevolgd, krijgt een bewijs van deelname waarop de datum, duur, taal en inhoud van de opleiding worden vermeld, evenals de naam en kwalificatie van de lesgever.]1
----------
(1)<KB 2025-12-19/29, art. 19, 033; Inwerkingtreding : 22-12-2025>
Afdeling 6. - Algemene technische preventiemaatregelen
```

### wellbeing-at-work-code-2017 p-9bc0a7bc684cb62744262ee8 (cited by lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. VI.3-38.� 1. [2 Onder voorbehoud van de toepassing van boek VI, titel 2, wordt bij alle werkzaamheden waarbij werknemers tijdens hun werk worden blootgesteld aan asbest, de blootstelling van werknemers aan stof afkomstig van asbest of asbesthoudende materialen op de arbeidsplaats tot een minimum beperkt en wordt zij in ieder geval zo laag gehouden als technisch mogelijk is onder de grenswaarde bedoeld in artikel VI.3-2, 4�.]2
De werkgever neemt hiertoe de volgende maatregelen :
a) v��r aanvang van de werken stelt hij de [1 preventieadviseur-arbeidsarts]1 en de preventieadviseur arbeidsveiligheid hiervan op de hoogte;
b) [2 het aantal werknemers dat aan asbeststof wordt of kan worden blootgesteld, wordt zo klein mogelijk gehouden;]2
c) [2 de werkproc�d�s zijn zo ingericht dat er geen asbeststof vrijkomt of, indien dat onmogelijk is, dat wordt vermeden dat asbeststof vrijkomt in de lucht, door middel van maatregelen zoals:
- de onderdrukking van asbeststof;
- de afzuiging van asbeststof bij de bron;
- het continu laten neerslaan van in de lucht zwevende asbestvezels;]2
d) enkel handwerktuigen en mechanische werktuigen met lage snelheid die enkel grof stof of snijdsels doen ontstaan, mogen gebruikt worden;
e) alle lokalen en uitrustingen die dienen voor de behandeling van asbest of die met asbest of asbesthoudend materiaal in contact komen, kunnen en worden doeltreffend en regelmatig gereinigd en onderhouden;
f) asbest en materialen waaruit asbestvezels vrijkomen of stof dat asbest bevat, worden opgeborgen en vervoerd in daartoe geschikte gesloten verpakkingen die voldoende bestand zijn tegen stoten en scheuren en gekenmerkt overeenkomstig de bepalingen van de bijlage bij het koninklijk besluit van 23 oktober 2001;
[2 g) de werknemers ondergaan een passende ontsmettingsprocedure;
h) bij werkzaamheden in gesloten ruimten wordt adequate bescherming gewaarborgd;]2
� 2. V��r de aanvang van de werken stelt de werkgever de procedures vast om het afval te verwijderen.
Er worden maatregelen genomen om te beletten dat asbestafval zou gemengd worden met ander bouw- en sloopafval.
De afvalstoffen worden zo spoedig mogelijk verzameld, verpakt volgens de bepalingen van � 1, tweede lid, f) en van de arbeidsplaats weggevoerd.
De in deze paragraaf bedoelde afvalstoffen worden vervolgens behandeld overeenkomstig de in het betrokken Gewest geldende bepalingen.
� 3. Tenzij uit de resultaten van de risicoanalyse blijkt dat het niet noodzakelijk is, neemt de werkgever bovendien de volgende maatregelen :
a) de plaatsen waar de werken worden uitgevoerd, worden, volgens de bepalingen van artikel VI.2-6, afgebakend en gesignaleerd met borden die het gevaar van asbest aanduiden en de gevolgen die het voor de gezondheid kan hebben;
b) enkel de werknemers die ze voor hun werk of hun functie moeten betreden, hebben toegang tot deze plaatsen;
```

### wellbeing-at-work-code-2017 p-4895cfdfd4bddcf0c4ddbb37 (cited by lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
c) er worden ruimtes ingericht waar de werknemers zonder gevaar voor besmetting door asbestvezels kunnen eten en drinken;
d) de passende werkkledij en beschermkledij die overeenkomstig de bepalingen van boek IX, titel 2 en 3 ter beschikking wordt gesteld van de werknemers, worden dermate opgeborgen dat de werk- en de beschermkledij de normale kledij niet kunnen besmetten.
Het is de werknemers verboden de werkkledij en beschermkledij buiten het bedrijf te brengen.
Indien het bedrijf niet zelf voor de reiniging ervan zorgt, wordt werkkledij en beschermkledij gewassen in daartoe bijzonder uitgeruste, buiten het bedrijf gelegen wasserijen. In dat geval wordt de kledij in hermetisch gesloten verpakkingen vervoerd;
e) indien het werk in een stoffige atmosfeer gebeurt, worden passende en adequate sanitaire voorzieningen met douches ter beschikking gesteld van de werknemers;
f) de PBM worden, overeenkomstig de desbetreffende bepalingen, op een daartoe aangewezen plaats bewaard, voor ieder gebruik gecontroleerd en na ieder gebruik gereinigd en tijdig hersteld en vervangen;
g) wanneer de blootstelling niet met andere middelen kan worden beperkt en de naleving van de grenswaarde het dragen van individuele ademhalingstoestellen vereist, mag dit niet blijvend zijn en wordt het voor iedere werknemer tot het strikt noodzakelijke beperkt. Voor werkzaamheden waarbij het dragen van individuele ademhalingstoestellen vereist is, worden rustpauzes voorzien, afhankelijk van de fysieke en klimatologische belasting. [2 De werkgever zorgt ervoor dat de ademhalingstoestellen individueel aangepast zijn en gaat na of ze goed aansluiten, met name door het nauwgezet uitvoeren van de gepaste jaarlijkse fit tests, evenals de gepaste fit checks v��r elk gebruik.]2
De bepaling van de rustperiodes gebeurt na voorafgaand advies van de leden van het Comit� en van de [1 preventieadviseur-arbeidsarts]1 en in samenspraak met de betrokken werknemers.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
(2)<KB 2025-12-19/29, art. 20, 033; Inwerkingtreding : 22-12-2025>
```

### wellbeing-at-work-code-2017 p-9cb23d4c0184f4d73c072cf3 (context by lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. VI.3-39.De werkgever zorgt ervoor dat geen enkele werknemer wordt blootgesteld aan een asbestconcentratie in de lucht die groter is dan de grenswaarde.
Bij overschrijding van de grenswaarde wordt het werk onderbroken. De oorzaken van de overschrijding worden opgespoord en er worden zo snel mogelijk passende maatregelen genomen om deze situatie te verhelpen.
De werkgever vraagt het advies van de [1 preventieadviseur-arbeidsarts]1 en het Comit� over deze maatregelen.
In spoedeisende gevallen informeert de werkgever het Comit� over de getroffen maatregelen.
Het is verboden het werk te hervatten zolang er geen passende maatregelen ter bescherming van de betrokken werknemers genomen zijn.
Om de doeltreffendheid van die maatregelen na te gaan, laat de werkgever het asbestgehalte in de lucht onmiddellijk opnieuw meten.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
HOOFDSTUK VIII.
<Opgeheven bij KB 2025-12-19/29, art. 21, 033; Inwerkingtreding : 22-12-2025>
```

### pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02 p-93163fab0eb2fc5d1fa601f1 (cited by lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-92450aa4-8507-4947-b844-562054873c27, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
MONITEUR BELGE — 18.05.2017 — BELGISCH STAATSBLAD 57589
Annexe Bijlage
Commission paritaire pour employés des fabrications métalliques Paritair Comité voor de bedienden der metaalfabrikatennijverheid
Convention collective de travail du 4 juillet 2016 Collectieve arbeidsovereenkomst van 4 juli 2016
Appointement mensuel minimum garanti Gewaarborgde minimum maandwedde
(Convention enregistrée le 10 août 2016 (Overeenkomst geregistreerd op 10 augustus 2016
sous le numéro 134506/CO/209) onder het nummer 134506/CO/209)
```

### pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02 p-18319ddd8ddc820df53ac7cf (context by lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-92450aa4-8507-4947-b844-562054873c27, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Article 1er. La présente convention collective de travail est d’appli- Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
cation aux employeurs et à leurs travailleurs occupés sous un contrat de op de werkgevers en hun werknemers met een arbeidsovereenkomst
travail d’employé ressortissant à la Commission paritaire pour employés voor bedienden die behoren tot het Paritair Comité voor de bedienden
des fabrications métalliques. der metaalfabrikatennijverheid.
Par ″employés″, on entend : les employés masculins et féminins Onder ″bedienden″ wordt verstaan : de mannelijke en vrouwelijke
barémisés et barémisables. gebaremiseerde en baremiseerbare bedienden.
```

### pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13 p-999040e664ff5ca0c227d7f2 (context by lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-92450aa4-8507-4947-b844-562054873c27, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 9 november 2017, du 9 novembre 2017, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van Commission paritaire de la construction, modifiant la convention
de collectieve arbeidsovereenkomst van 10 maart 2016 betreffende de collective de travail du 10 mars 2016 relative à l’humanisation du
humanisering van de arbeid. travail.
```

### pc124-cao-2017-11-09-humanisation-of-work-amendment-binding-royal-decree-2018-06-13 p-877eba2d87084e5891832105 (cited by lk-3932c7a5-d9c7-4c44-833d-94abe386af3b, lk-92450aa4-8507-4947-b844-562054873c27, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te Brussel, 13 juni 2018. Donné à Bruxelles, le 13 juin 2018.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre de l’Emploi,
K. PEETERS K. PEETERS
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 9 november 2017 Convention collective de travail du 9 novembre 2017
Wijziging van de collectieve arbeidsovereenkomst van 10 maart 2016 Modification de la convention collective de travail du 10 mars 2016
betreffende de humanisering van de arbeid (Overeenkomst geregis- relative à l’humanisation du travail (Convention enregistrée le
treerd op 24 november 2017 onder het nummer 142851/CO/124) 24 novembre 2017 sous le numéro 142851/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### royal-decree-2001-01-25 p-01f5bedfc59dda7a7a2c1483 (context by lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-d9ff6e24-f63a-4850-932c-370ca3669a23)

```text
Indien klimaatregelings- of mechanische ventilatie-inrichtingen worden gebruikt moeten deze zodanig
functioneren dat de werknemers niet aan hinderlijke luchtstromen worden blootgesteld.
Stortplaatsen van vuil en verontreinigingen die als gevolg van de vervuiling van de in te ademen lucht een direct
gevaar voor de gezondheid van de werknemers kunnen opleveren, dienen snel te worden verwijderd.
4. Temperatuur.
4. a. De temperatuur van verpozingsruimten, ruimten voor personeelsleden die avond- of nachtdienst hebben,
sanitaire ruimten, kantines en ruimten voor eerste hulp dient op de specifieke bestemming van deze ruimten te
worden afgestemd.
4. b. Ramen, bovenlichten en glazen wanden dienen zodanig te worden geconstrueerd dat, rekening houdende
Pagina 31 van 37 Copyright Belgisch S taatsblad 18-04-2023
met de aard van het werk en het gebruik van de ruimte, een te grote zonsinstraling kan worden voorkomen.
5. Natuurlijke en kunstverlichting.
De werkplaatsen dienen zoveel mogelijk met voldoende natuurlijk licht te worden verlicht en uitgerust te zijn met
voorzieningen voor kunstverlichting die geschikt zijn om de veiligheid en de gezondheid van de werknemers te
beschermen.
6. Vloeren, muren en plafonds van de ruimten.
6. a. De vloeren van de ruimten mogen geen oneffenheden, gaten of gevaarlijke hellingen vertonen; zij moeten
vast, stabiel en niet glad zijn.
6. b. De oppervlakken van vloeren, muren en plafonds in de ruimten moeten gereinigd en afgekrabd kunnen
worden om de juist hygiënische omstandigheden te bereiken.
```

### pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02 p-f6c1d26472951b45cafcbca5 (cited by lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-92450aa4-8507-4947-b844-562054873c27)

```text
moins une fois par semaine par une entreprise spécialisée. éénmaal per week door een gespecialiseerde onderneming leeggemaakt
worden.
Les cabines doivent être nettoyées tous les jours, compte tenu des De cabines moeten dagelijks gereinigd worden, rekening houdend
consignes de nettoyage du fournisseur. met de schoonmaakvoorschriften van de leverancier.
Des fiches de sécurité rédigées clairement, mentionnant les compo- Bij de chemische producten worden duidelijk opgestelde veiligheid-
sants et les phrases R et S sont fournies avec les produits chimiques. sinformatiebladen geleverd met vermelding van de samenstellende
producten en de R- en S-zinnen.
Conformément aux dispositions des articles 26 à 29 inclus, des Conform de bepalingen van artikelen 26 tot en met 29 worden er
toilettes sont également prévues à proximité du réfectoire. tevens toiletten voorzien bij de refter.
CHAPITRE VII. — Boissons HOOFDSTUK VII. — Dranken
```

### pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02 p-95b92807eaee5099ebf1e28b (cited by lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-92450aa4-8507-4947-b844-562054873c27)

```text
Art. 32. Sans préjudice des dispositions de l’arrêté royal du 4 juin 2012 Art. 32. Onverminderd de bepalingen van het koninklijk besluit van
relatif aux ambiances thermiques, des boissons chaudes sont gratuite- 4 juni 2012 betreffende de thermische omgevingsfactoren, worden
ment distribuées aux ouvriers(ières) lorsque la température extérieure onder de arbeid(st)ers kosteloos warme dranken verdeeld wanneer de
est inférieure à 5o C. buitentemperatuur minder dan 5o C bedraagt.
De plus, sur avis du conseiller en préventionmédecin du travail, et Daarnaast worden op advies van de preventieadviseur-
dans tous les cas lorsque la température extérieure le requiert, des arbeidsgeneesheer en in elk geval wanneer de buitentemperatuur het
boissons fraîches ou chaudes sont distribuées gratuitement aux vereist, onder arbeid(st)ers kosteloos gekoelde dranken verdeeld.
ouvriers(ières).
```

### pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02 p-4ffd2e8973aab897bc3efce6 (cited by lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed)

```text
Art. 33. Des gobelets individuels, éventuellement du type jetable, Art. 33. Individuele drinkbekertjes, eventueel van het
doivent être fournis. Les points de distribution doivent être facilement wegwerpsoort, moeten ter beschikking worden gesteld. De
accessibles. distributiepunten moeten gemakkelijk bereikbaar zijn.
```

### wellbeing-at-work-code-2017 p-05ab469a818f0e652c36fd31 (context by lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed)

```text
Art. V.1-10.Indien de in artikel V.1-8 en V.1-9 voorgeschreven maatregelen niet kunnen genomen worden of ondoeltreffend blijken, wordt de duur van de blootstelling aan de warmte verlaagd.
Deze verlaging gebeurt door aanwezigheden op de betrokken werkpost af te wisselen met rusttijden ter plaatse of in rustlokalen, die beantwoorden aan de voorschriften bedoeld in artikel III.1-61 en in bijlage III.1-1.
De afwisseling van de aanwezigheidstijd op de werkpost en de rusttijden wordt bepaald overeenkomstig artikel V.1-4, � 1, derde lid.
Bovendien zorgt de werkgever, zonder kosten voor de werknemers, voor de verdeling van verfrissende dranken, overeenkomstig het advies van de [1 preventieadviseur-arbeidsarts]1, om het vochtverlies ten gevolge van de arbeidsomstandigheden te compenseren.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
Afdeling 2. - Overmatige warmte van klimatologische oorsprong
```

### wellbeing-at-work-code-2017 p-c505ba24316ffc70930eec4e (cited by lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed)

```text
Art. V.1-11.Wanneer de in artikel V.1-3, � 2, tweede lid bedoelde actiewaarden worden overschreden, neemt de werkgever de volgende maatregelen:
1� indien de overschrijding aanhoudt, installeert de werkgever binnen de 48 uur, na het ogenblik van de vaststelling van de overschrijding, in de werklokalen inrichtingen voor kunstmatige verluchting, overeenkomstig de bepalingen betreffende de luchtverversing van de arbeidsplaatsen;
2� indien, nadat de in punt 1� vermelde termijn verstreken is, de overschrijding voortduurt, voert de werkgever een regime in van beperkte aanwezigheid op de werkpost en van rusttijden zoals voorzien in artikel V.1-10, tweede en derde lid;
3� de werkgever zorgt, zonder kosten voor de werknemers, voor de verdeling van verfrissende dranken, overeenkomstig het advies van de [1 preventieadviseur-arbeidsarts]1, om het vochtverlies ten gevolge van de arbeidsomstandigheden te compenseren.
Wanneer de overschrijding van de actiewaarden bedoeld in artikel V.1-3, � 2, tweede lid zowel haar oorsprong vindt in technologische factoren als klimatologische factoren past de werkgever de bepalingen toe van de artikelen V.1-8 tot V.1-10.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-b7c4a6cb2c1bc9b0c082a598 (context by lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed)

```text
Art. V.1-12. De werknemers worden tegen de zonnestraling beschermd door om het even welke installatie die zich daarvoor leent of door een aanpassing van de arbeidsorganisatie.
De werknemers blootgesteld aan rechtstreekse zonnestraling beschikken over CBM of PBM.
Afdeling 3. - Korte blootstelling aan ernstige overmatige warmte bij interventies
```

### pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02 p-bcb3358b2cf8ba5d189e95b3 (context by lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed)

```text
Art. 34. S’il y a un approvisionnement en eau potable ou si un Art. 34. Is er een drinkwatervoorziening of kan er aangesloten
raccordement à une distribution en eau potable est possible et si le worden bij een drinkwaterlevering en indien het werk grote
travail comporte des risques importants d’intoxication ou de contami- vergiftigings- of besmettingsrisico’s inhoudt of bijzonder bevuilend is,
nation ou s’il est particulièrement salissant, le conseiller en kan de preventieadviseur-arbeidsgeneesheer het aanbrengen van
prévention-médecin du travail peut recommander l’installation de drinkfonteintjes of distributiepunten met wegwerpbekers voor de
fontaines ou de points de distribution avec gobelets jetables pour les arbeid(st)ers voorschrijven.
ouvriers(ières).
```

### wellbeing-at-work-code-2017 p-c9d0a4d1eb521cbf009539ef (context by lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-92450aa4-8507-4947-b844-562054873c27, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. VII.1-32. De werkgever voert minstens om de vijf jaar een analyse uit op het niveau van elke groep van werkposten of functies en op het niveau van het individu om de risico's inzake welzijn te evalueren die voor de werknemers zoals bedoeld in artikel VII.1-30 voortvloeien uit het contact met voedingswaren en waarbij ook rekening wordt gehouden met de aspecten inzake voedselhygi�ne.
De werkgever legt binnen de twee maanden na de analyse de resultaten ervan voor aan het Comit�.
HOOFDSTUK VIII. - Hygi�nische maatregelen
```

### wellbeing-at-work-code-2017 p-a051239207105fe89a1e49de (cited by lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-92450aa4-8507-4947-b844-562054873c27, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. VII.1-33. Rekening houdend met de bepalingen van boek III, titel 1, hoofdstuk VI, is de werkgever gehouden voor alle werkzaamheden waarbij werknemers worden of kunnen worden blootgesteld aan biologische agentia, de volgende passende maatregelen te treffen:
1� de werknemers verbieden te eten of te drinken in werkzones waar een kans op besmetting met biologische agentia bestaat;
2� er passende en voldoende was- en toiletfaciliteiten ter beschikking stellen van de werknemers, met indien nodig oogdouches of huidantiseptica;
3� tot in details procedures voor het nemen van, werken met en behandelen van monsters van menselijke of dierlijke oorsprong vaststellen.
```

### wellbeing-at-work-code-2017 p-cf47b6219c6204e3073b8923 (context by lk-4db25594-f48c-46e9-9f8c-860c2d7d34ed, lk-92450aa4-8507-4947-b844-562054873c27, lk-d9ff6e24-f63a-4850-932c-370ca3669a23, lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. VII.1-34.De werkgever is ertoe gehouden de werknemers PBM en werkkledij te verschaffen overeenkomstig de bepalingen van boek IX, titels 2 en 3.
Voor werkzaamheden waarbij er een risico bestaat voor [1 het welzijn]1 van de werknemers door werk met biologische agentia stelt hij bovendien passende beschermende kleding of andere geschikte bijzondere kleding ter beschikking van de werknemers.
Hij neemt de nodige maatregelen opdat al de noodzakelijke beschermende uitrusting:
1� op correcte wijze op een daartoe aangewezen plaats wordt bewaard;
2� zo mogelijk v��r, maar in ieder geval na ieder gebruik wordt gecontroleerd en gereinigd;
3� indien defect, wordt hersteld of vervangen voordat zij weer wordt gebruikt.
----------
(1)<KB 2024-05-12/20, art. 118, 029; Inwerkingtreding : 20-06-2024>
```

### procurement-execution-rules-2013 p-dc37f398313443a9e9d179f2 (cited by lk-8f79d378-3db7-4777-a06d-3da16dfc4694, lk-daf62e77-e8ca-40f6-b2dc-aba694ace59f)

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

### procurement-execution-rules-2013 p-5344b71735999c5cb7bc0646 (cited by lk-8f79d378-3db7-4777-a06d-3da16dfc4694, lk-daf62e77-e8ca-40f6-b2dc-aba694ace59f)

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

### procurement-execution-rules-2013 p-79ed2856a266ed4661965719 (cited by lk-8f79d378-3db7-4777-a06d-3da16dfc4694, lk-daf62e77-e8ca-40f6-b2dc-aba694ace59f)

```text
Art. 46.De vertragingsboetes zijn onafhankelijk van de in artikel 45 bedoelde straffen. Zij zijn eisbaar zonder ingebrekestelling door het eenvoudig verstrijken van de uitvoeringstermijn zonder opstelling van een proces-verbaal en worden van rechtswege toegepast voor het totaal aantal dagen vertraging.
Onverminderd de toepassing van de vertragingsboetes, vrijwaart de opdrachtnemer de [1 aanbesteder]1 in voorkomend geval tegen elke schadevergoeding die deze aan derden verschuldigd is op grond van zijn vertraging in de uitvoering van de opdracht.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-2ac228f5e0746d564f9bc57d (cited by lk-8f79d378-3db7-4777-a06d-3da16dfc4694, lk-daf62e77-e8ca-40f6-b2dc-aba694ace59f)

```text
Art. 46/1. [1 De belasting over de toegevoegde waarde wordt niet in aanmerking genomen in de berekeningsbasis van de in artikel 45 bedoelde bijzondere of algemene straf, en evenmin in de berekeningsbasis van de in artikel 46 bedoelde vertragingsboetes.]1
----------
(1)<Ingevoegd bij KB 2017-06-22/01, art. 24, 004; Inwerkingtreding : 30-06-2017>
Ambtshalve maatregelen
```

### procurement-execution-rules-2013 p-5de9f996cbb94918fbf3c5b1 (cited by lk-8f79d378-3db7-4777-a06d-3da16dfc4694, lk-daf62e77-e8ca-40f6-b2dc-aba694ace59f)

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

### procurement-execution-rules-2013 p-054f1f2822c6c3e3c25aaf26 (context by lk-8f79d378-3db7-4777-a06d-3da16dfc4694)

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

### procurement-execution-rules-2013 p-253c21c86a32dee3d737559c (cited by lk-8f79d378-3db7-4777-a06d-3da16dfc4694)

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

### procurement-execution-rules-2013 p-a67d679f6949cce4d76cffbc (context by lk-8f79d378-3db7-4777-a06d-3da16dfc4694)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepalingen
Omzetting
```

### procurement-execution-rules-2013 p-687e9c41fa71a29389a3f9d3 (context by lk-8f79d378-3db7-4777-a06d-3da16dfc4694, lk-daf62e77-e8ca-40f6-b2dc-aba694ace59f)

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

### procurement-execution-rules-2013 p-626479b47b613f99a8d9c3cc (cited by lk-8f79d378-3db7-4777-a06d-3da16dfc4694, lk-daf62e77-e8ca-40f6-b2dc-aba694ace59f)

```text
Art. 161.[1 De artikelen 38/1 en 38/19 zijn eveneens van toepassing op de opdrachten die werden bekendgemaakt of hadden moeten worden bekendgemaakt vóór 30 juni 2017, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, nog vóór die datum werd uitgenodigd tot het indienen van een offerte.]1
----------
(1)<KB 2018-04-15/01, art. 13, 005; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-c267095f6bf096c5a4676eed (cited by lk-8f79d378-3db7-4777-a06d-3da16dfc4694, lk-daf62e77-e8ca-40f6-b2dc-aba694ace59f)

```text
Art. 161/1. [1 Het artikel 38/2 is eveneens van toepassing op de opdrachten die werden bekendgemaakt of hadden moeten worden bekendgemaakt vóór 30 juni 2017, alsook voor de opdrachten waarvoor, bij ontstentenis van een verplichting tot voorafgaande bekendmaking, nog vóór die datum werd uitgenodigd tot het indienen van een offerte.]1
----------
(1)<Ingevoegd bij KB 2018-04-15/01, art. 14, 005; Inwerkingtreding : 28-04-2018>
```

### procurement-execution-rules-2013 p-df08a8fb5b48dfc2a54f97dc (context by lk-8f79d378-3db7-4777-a06d-3da16dfc4694, lk-daf62e77-e8ca-40f6-b2dc-aba694ace59f)

```text
Art. 162. De Eerste Minister is belast met de uitvoering van dit besluit.
BIJLAGEN.
Art. N1. [1 Bijlage 1. - Lijst van de in artikel 38/7, §1, bedoelde diensten.]1
(Beeld niet opgenomen om technische redenen, zie B.St. van 27-06-2017, p. 68375)
----------
(1)<Ingevoegd bij KB 2017-06-22/01, art. 45, 004; Inwerkingtreding : 30-06-2017>
Art. N2.[1 Bijlage 2.
Inlichtingen die in de aankondiging van een wijziging als bedoeld in artikel 38/19, voor de wijzigingen zoals bepaald in de artikelen 38/1 en 38/2 aan een opdracht waarvan de geraamde waarde gelijk is aan of hoger is dan de drempel voor de Europese bekendmaking bereikt, moeten worden opgenomen
1. Naam, identificatienummer, adres inclusief NUTS-code, telefoonnummer, fax, e-mail- en internetadres van de aanbesteder en, indien het een andere dienst betreft, van de dienst waar nadere inlichtingen kunnen worden verkregen.
2. CPV-codes.
3. NUTS-code voor de hoofdlocatie van de werken in het geval van opdrachten voor werken of NUTS-code voor de hoofdplaats van levering of uitvoering voor opdrachten voor leveringen en diensten.
4. Omschrijving van de overheidsopdracht voor en na de wijziging: aard en omvang van de werken, aard en hoeveelheid of waarde van leveringen, aard en omvang van diensten.
5. Indien van toepassing, prijsstijging als gevolg van de wijziging.
6. Omschrijving van de omstandigheden die de wijziging noodzakelijk maakten.
7. Datum van de gunningbeslissing.
8. Indien van toepassing, naam, adres inclusief NUTS-code, telefoonnummer, fax, e-mail- en internetadres van de nieuwe opdrachtnemer(s).
9. Vermelding of de opdracht betrekking heeft op een project en/of programma dat met middelen van de Europese Unie wordt gefinancierd.
10. Naam en adres van de toezichtsinstantie en de verhaalinstantie en eventueel de instantie bevoegd voor bemiddelingsprocedures. Preciseringen betreffende de termijn voor beroepsprocedures of, in voorkomend geval, naam, adres, telefoonnummer, fax en e-mailadres van de dienst waar deze inlichtingen kunnen worden verkregen.
11. Datum of data van en verwijzing(en) naar eerdere bekendmakingen in in het Bulletin der Aanbestedingen en/ of het Publicatieblad van de Europese Unie ten aanzien van de opdracht(en) waar deze aankondiging betrekking op heeft.
12. Datum van verzending van de aankondiging.
```

### procurement-execution-rules-2013 p-49626168acd18c7d4c043347 (context by lk-8f79d378-3db7-4777-a06d-3da16dfc4694, lk-daf62e77-e8ca-40f6-b2dc-aba694ace59f)

```text
Art. 12/1. [1 Wanneer het een opdracht in een fraudegevoelige sector betreft maakt de opdrachtnemer, ten laatste bij de aanvang van de uitvoering van de opdracht de volgende gegevens over aan de aanbesteder: naam, contactgegevens en wettelijke vertegenwoordigers van alle onderaannemers, ongeacht hun aandeel of plaats in de keten van onderaanneming, die bij de uitvoering van de werken of het verrichten van de diensten betrokken zijn, voor zover deze gegevens op dat moment bekend zijn. Hetzelfde geldt bij opdrachten voor diensten die ter plaatse onder rechtstreeks toezicht van de aanbesteder moeten worden uitgevoerd.
De opdrachtnemer is tijdens de volledige looptijd van de in het eerste lid bedoelde opdrachten gehouden de aanbesteder onverwijld in kennis te stellen van alle wijzigingen van de in het eerste lid bedoelde gegevens, alsmede van de vereiste gegevens betreffende eventuele nieuwe onderaannemers die hij nadien bij de uitvoering van deze werken of verlening van deze diensten zal betrekken.
In de andere gevallen dan deze bedoeld in het eerste lid, kan de aanbesteder dezelfde gegevens opvragen bij de opdrachtnemer.
Voor de opdrachten waarvan de geraamde waarde gelijk is aan of hoger is dan de drempels voor de Europese bekendmaking, kunnen de opdrachtdocumenten erin voorzien dat de in het eerste lid bedoelde gegevens worden verstrekt onder de vorm van het Uniform Europees Aanbestedingsdocument, hierna UEA genoemd. In dat geval moet het UEA volledig worden ingevuld en alle informatie omtrent de betreffende onderaannemer bevatten, overeenkomstig het bepaalde in de uitvoeringsverordening nr. 2016/7 van de Commissie van 5 januari 2016 houdende een standaardformulier voor het UEA.
Het eerste en vierde lid zijn niet van toepassing op de opdrachten die onder het toepassingsgebied vallen van de wet defensie en veiligheid.]1
----------
(1)<Ingevoegd bij KB 2017-06-22/01, art. 13, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-041a695ad852bd4638844e55 (cited by lk-8f79d378-3db7-4777-a06d-3da16dfc4694, lk-daf62e77-e8ca-40f6-b2dc-aba694ace59f)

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

### procurement-execution-rules-2013 p-94cd42a1a71ea52b01e0aabf (cited by lk-8f79d378-3db7-4777-a06d-3da16dfc4694, lk-daf62e77-e8ca-40f6-b2dc-aba694ace59f)

```text
Art. 12/3.[1 § 1. Het is verboden voor een onderaannemer om het geheel van de opdracht dat hem werd toegewezen in onderaanneming te geven aan een andere onderaannemer. Het is eveneens verboden voor een onderaannemer om alleen de coördinatie van de opdracht te behouden.
§ 2. Onverminderd artikel 2, § 3bis, van de wet van 10 april 1990 tot regeling van de private en bijzondere veiligheid, wordt de keten van onderaanneming voor de opdrachten in een fraudegevoelige sector die worden geplaatst door aanbestedende overheden als volgt beperkt:
1° als het een opdracht voor werken betreft die volgens zijn aard in een categorie wordt ingedeeld overeenkomstig artikel 4 van het koninklijk besluit van 26 september 1991 tot vaststelling van bepaalde toepassingsmaatregelen van de wet van 20 maart 1991 houdende regeling van de erkenning van aannemers van werken, mag de onderaannemingsketen uit niet meer dan drie niveaus bestaan, te weten de rechtstreekse onderaannemer van de opdrachtnemer, de onderaannemer van het tweede niveau en de onderaannemer van het derde niveau;
2° als het een opdracht voor werken betreft die volgens zijn aard in een ondercategorie wordt ingedeeld overeenkomstig artikel 4 van het voormelde koninklijk besluit van 26 september 1991, mag de onderaannemingsketen uit niet meer dan twee niveaus bestaan, te weten de rechtstreekse onderaannemer van de opdrachtnemer en de onderaannemer van het tweede niveau;
3° als het een opdracht voor diensten betreft in een fraudegevoelige sector mag de onderaannemingsketen uit niet meer dan twee niveaus bestaan, te weten de rechtstreekse onderaannemer van de opdrachtnemer en de onderaannemer van het tweede niveau.
Onverminderd artikel 78/1 is in de volgende gevallen echter één bijkomend niveau van onderaanneming mogelijk:
1° wanneer zich omstandigheden voordoen die redelijkerwijze niet voorzienbaar waren bij de indiening van de offerte, die niet konden worden ontweken en waarvan de gevolgen niet konden worden verholpen door de ondernemers, niettegenstaande al het nodige daartoe werd gedaan en voor zover deze omstandigheden schriftelijk kenbaar gemaakt worden aan de aanbestedende overheid binnen de dertig dagen nadat ze zich hebben voorgedaan; of
2° mits voorafgaandelijk schriftelijk akkoord van de aanbestedende overheid.
Wanneer het een opdracht van werken betreft en de opdrachtnemer om het in tweede lid, 2°, bedoelde akkoord van de aanbestedende overheid verzoekt, voegt hij een attest toe waaruit blijkt dat de betreffende onderaannemer over de erkenning beschikt. Zoniet verschaft hij een kopij van de in artikel 6 van de wet van 20 maart 1991 houdende regeling van de erkenning van aannemers van werken bedoelde beslissing dat, in hoofde van de betreffende onderaannemer, voldaan is aan de erkenningsvoorwaarden, dan wel aan de vereisten inzake gelijkwaardigheid van een erkenning. De aanbestedende overheid ziet dit attest of deze beslissing na.
Worden niet beschouwd als onderaannemer voor de toepassing van dit artikel :
1° de partijen in een combinatie zonder rechtspersoonlijkheid, met inbegrip van de tijdelijke handelsvennootschap;
2° leveranciers van goederen, zonder bijkomende plaatsings- of installatiewerken;
3° de organismen of instellingen die controle of certificatie uitvoeren;
4° uitzendkantoren in de zin van wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers.
§ 3. Onverminderd de mogelijkheid om ambtshalve maatregelen toe te passen, geeft elke niet-naleving van dit artikel, aanleiding tot de toepassing van een straf die dagelijks is en 0,2 procent bedraagt van [2 het oorspronkelijke opdrachtbedrag]2. Deze straf wordt toegepast vanaf de vijftiende dag na de datum van verzending van de aangetekende zending of de elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt, vermeld in artikel 44, § 2 en loopt tot en met de dag waarop aan de inbreuk een einde is gesteld.
De in het eerste lid bedoelde straf mag evenwel nooit meer bedragen dan :
a) 5.000 euro per dag wanneer het een opdracht betreft waarvan de oorspronkelijke aannemingssom lager is dan 10.000.000 euro;
b) 10.000 euro per dag wanneer het een opdracht betreft waarvan [2 het oorspronkelijke opdrachtbedrag]2 gelijk is aan of hoger is dan 10.000.000 euro.]1
----------
(1)<Ingevoegd bij KB 2017-06-22/01, art. 13, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-7395662c4aeb2fd583ec1204 (context by lk-8f79d378-3db7-4777-a06d-3da16dfc4694)

```text
(2)<KB 2018-04-15/01, art. 8, 005; Inwerkingtreding : 28-04-2018>
```

### procurement-execution-rules-2013 p-df32bc6a18320ae6dde16114 (context by lk-8f79d378-3db7-4777-a06d-3da16dfc4694, lk-daf62e77-e8ca-40f6-b2dc-aba694ace59f)

```text
Art. 28.Wanneer de borgtocht door om het even welke reden niet meer aangepast is, met name als gevolg van de ambtshalve afhoudingen, van bijkomende prestaties of van door de [1 aanbesteder]1 besloten wijzigingen, welke het oorspronkelijke bedrag van de opdracht met meer dan twintig percent doen toe- of afnemen, wordt de borgtocht opnieuw op het oorspronkelijke bedrag gebracht of aangepast in meer of in min.
----------
(1)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Verzuim van borgstelling
```

### procurement-execution-rules-2013 p-8ca50529d8587c67a20483a8 (cited by lk-8f79d378-3db7-4777-a06d-3da16dfc4694, lk-daf62e77-e8ca-40f6-b2dc-aba694ace59f)

```text
Art. 29.Wanneer de opdrachtnemer de borgtocht niet stelt binnen de in artikel 27 vermelde termijn, wordt hij in gebreke gesteld per [3 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]3. Deze ingebrekestelling geldt als proces-verbaal in de zin van artikel 44, § 2.
Wanneer hij de borgtocht niet stelt binnen een laatste termijn van vijftien dagen vanaf de verzendingsdatum van het [3 aangetekende zending of bij elektronische zending die op vergelijkbare wijze de exacte datum van de verzending waarborgt]3, kan de [2 aanbesteder]2 :
1° hetzij overgaan tot een ambtshalve borgstelling via afhoudingen van de op de beschouwde opdracht verschuldigde bedragen. In dat geval wordt een straf opgelegd ten belope van twee procent van het oorspronkelijke opdrachtbedrag;
2° hetzij een ambtshalve maatregel toepassen. In elk geval sluit de verbreking van de opdracht op deze basis de toepassing van straffen of vertragingsboetes uit.
Wanneer de borgtocht niet meer integraal is gesteld en de opdrachtnemer nalaat het ontbrekende aan te vullen, kan de [2 aanbesteder]2 van de te betalen bedragen een som, gelijk aan het ontbrekende, afhouden en deze aanwenden om de borgtocht opnieuw aan te vullen.
----------
(1)<KB 2014-05-22/03, art. 3, 003; Inwerkingtreding : 09-06-2014; zie ook KB 2014-05-22/03, art. 21>
(2)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
(3)<KB 2017-06-22/01, art. 2, 004; Inwerkingtreding : 30-06-2017>
Rechten van de aanbestedende overheid op de borgtocht
```

### procurement-execution-rules-2013 p-8bdf5587920e0a6def7a45ba (context by lk-8f79d378-3db7-4777-a06d-3da16dfc4694, lk-daf62e77-e8ca-40f6-b2dc-aba694ace59f)

```text
Art. 30.[1 In voorkomend geval houdt de aanbesteder van de borgtocht ambtshalve de sommen af die haar toekomen, met name wanneer de opdrachtnemer in gebreke blijft bij de uitvoering zoals vermeld in artikel 44, § 1.
Deze afhouding is onderworpen aan de naleving van de in artikel 44, § 2, bepaalde voorwaarden, met inbegrip van de voorwaarde dat de door de opdrachtnemer opgeworpen verweermiddelen in overweging worden genomen.
Indien de aanbesteder geheel of ten dele beroep doet op de borgtocht, na het verstrijken van de in artikel 44, § 2, tweede lid, derde zin, bedoelde termijn, mag de instelling bij wie de borgtocht werd gesteld, indien de opdrachtnemer in de in artikel 44, § 2, bedoelde termijn geen verweermiddelen liet gelden, niet het voorafgaandelijk akkoord van de opdrachtnemer eisen.]1
----------
(1)<KB 2018-04-15/01, art. 9, 005; Inwerkingtreding : 28-04-2018>
Door derden gestelde borgtocht
```

### procurement-execution-rules-2013 p-74f4dacf3cbe99cea51b5afe (cited by lk-8f79d378-3db7-4777-a06d-3da16dfc4694)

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

### procurement-execution-rules-2013 p-2c637bd9a99e2b743ead9cc5 (cited by lk-8f79d378-3db7-4777-a06d-3da16dfc4694)

```text
Art. 51. De opdrachtnemer verkrijgt de gedeeltelijke teruggave van de straffen in geval van een wanverhouding tussen het bedrag van de toegepaste straffen en de omvang van de gebrekkige uitvoering.
Deze teruggave is afhankelijk van de voorwaarde dat de opdrachtnemer alles in het werk heeft gesteld om de gebrekkige uitvoering zo vlug mogelijk te verhelpen.
Op straffe van verval wordt elke aanvraag tot teruggave van de straffen schriftelijk ingediend, binnen de termijnen bepaald in artikel 50, § 3.
Afdeling 8.
<Opgeheven bij KB 2017-06-22/01, art. 46, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-5adf585081345a774a73d001 (context by lk-8f79d378-3db7-4777-a06d-3da16dfc4694)

```text
Art. 52.
<Opgeheven bij KB 2017-06-22/01, art. 46, 004; Inwerkingtreding : 30-06-2017>
```

### procurement-execution-rules-2013 p-5b0d549d9254dd0a6e03fb17 (context by lk-8f79d378-3db7-4777-a06d-3da16dfc4694)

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

### pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02 p-a176114725c5a7660b46d6fa (cited by lk-92450aa4-8507-4947-b844-562054873c27)

```text
Art. 26. Emplacement Art. 26. Plaats
Des toilettes doivent être prévues pour les ouvriers(ières) sur le Toiletten moeten voorzien zijn voor de arbeid(st)ers op de bouw-
chantier; elles doivent être situées aussi près que possible du poste de plaats, zo dicht als mogelijk bij de arbeidspost, ongeacht de aard van
travail, quels que soient la nature du travail et le nombre d’ouvriers(iè- het werk of het aantal tewerkgestelde arbeid(st)ers.
res) occupé(e)s.
Les toilettes et les urinoirs sont aménagés correctement et résistent De toiletten en urinoirs zijn op behoorlijke wijze ingericht en bestand
aux influences climatologiques. tegen klimatologische invloeden.
Les toilettes sont complètement séparées les unes des autres et De toiletten zijn volledig van elkaar gescheiden en herkenbaar door
reconnaissables à l’aide d’un pictogramme. Les ouvriers(ières) doivent een pictogram. De arbeid(st)ers moeten zich vrij naar de toiletten
pouvoir se rendre librement aux toilettes. kunnen begeven.
```

### pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02 p-ee63122df4eb772e21812041 (cited by lk-92450aa4-8507-4947-b844-562054873c27)

```text
Art. 27. Installation Art. 27. Installatie
Le sol et les cloisons de séparation des toilettes doivent être De vloer en de scheidingsmuren van de toiletten moeten bedekt zijn
recouverts d’un matériau résistant et imperméable. Chaque toilette est met duurzame en waterdichte materialen. Elk toilet is voorzien van een
pourvue d’une patère. Les toilettes et les urinoirs ne peuvent pas klerenhaak. De toiletten en urinoirs mogen geen directe toegang
donner directement accès aux réfectoires et aux vestiaires. verlenen tot refters en kleedkamers.
Il doit y avoir au minimum 1 toilette pour 15 personnes et 1 urinoir Er moet ten minste 1 toilet per 15 arbeid(st)ers zijn en 1 urinoir per 10
pour 10 personnes. arbeid(st)ers.
Les urinoirs peuvent être remplacés par des toilettes. De urinoirs mogen vervangen worden door toiletten.
Il y a un lavabo pour 4 toilettes ou urinoirs. Per 4 toiletten of urinoirs is er één wastafel.
```

### pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02 p-3a61b07798686a5bf778063d (context by lk-92450aa4-8507-4947-b844-562054873c27)

```text
Art. 28. Aménagement Art. 28. Inrichting
Chaque toilette doit être pourvue d’une chasse d’eau, d’une porte Elk toilet moet voorzien zijn van een waterspoelingssysteem, een
avec loquet et d’une ventilation efficace. afsluitbare deur en een efficiënte ventilatie.
```

### pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02 p-295da472d54497b037e304b5 (context by lk-92450aa4-8507-4947-b844-562054873c27)

```text
Art. 25. Produits de toilette Art. 25. Toiletgerief
57594 MONITEUR BELGE — 18.05.2017 — BELGISCH STAATSBLAD
L’employeur doit mettre à la disposition de son personnel, dans les De werkgever moet in de wasplaatsen of stortbaden zeep en
lavoirs ou douches, du savon et éventuellement des produits de eventueel aangepaste reinigingsmiddelen voor de handen, op advies
nettoyage spéciaux pour les mains et ce, sur avis du conseiller en van de preventieadviseur-arbeidsgeneesheer, ter beschikking stellen.
prévention-médecin du travail.
Pour éviter les intoxications, l’utilisation de solvants volatils est Om vergiftiging te vermijden, is het gebruik van vluchtige oplosmid-
interdite. delen verboden.
L’employeur fournit les essuie-mains gratuitement et en quantité De werkgever levert de handdoeken kosteloos en in voldoende
suffisante, les fait nettoyer et remplacer régulièrement et interdit aux hoeveelheid, laat deze regelmatig wassen en vervangen en verbiedt de
ouvriers(ières) de les emporter hors des lavoirs. arbeid(st)ers ze uit de wasplaatsen weg te nemen.
Les essuie-mains des lavabos peuvent être remplacés par d’autres Aan de wastafels mogen de handdoeken vervangen worden door
systèmes de séchage des mains. andere systemen om de handen te drogen.
CHAPITRE V. — Toilettes HOOFDSTUK V. — Toiletten
```

### royal-decree-1974-04-18 p-c1350d64abdc0d32c40f32d5 (context by lk-c0fe1091-ab57-4673-82f8-90c6bcf65f53)

```text
Art. 9. De betaling van het loon voor een feestdag, een vervangingsdag of een inhaalrustdag valt ten laste van de werkgever die de werknemer op dat ogenblik in dienst heeft.
Wanneer de werknemer gelijktijdig bij verscheidene werkgevers in dienst is, betaalt ieder van dezen een aandeel in het loon, in evenredigheid met de arbeid die in zijn dienst is verricht.
```

### royal-decree-1974-04-18 p-e799380183306ec5f30bb9b1 (cited by lk-c0fe1091-ab57-4673-82f8-90c6bcf65f53)

```text
Art. 10. De werknemer heeft geen recht op het loon voor een feestdag, wanneer hij zonder rechtvaardiging afwezig is geweest op de gewone arbeidsdag welke aan die feestdag voorafgaat of erop volgt.
```

### royal-decree-1974-04-18 p-db7e52db2677454f22c87610 (cited by lk-c0fe1091-ab57-4673-82f8-90c6bcf65f53)

```text
Art. 11. Als gerechtvaardigd wordt beschouwd, het afwezig zijn dat ontstaat door :
1� de oorzaken die de schorsing medebrengen van de uitvoering der overeenkomst in de gevallen waarin wordt voorzien bij de wetsbepalingen met betrekking tot de arbeidsovereenkomsten;
2� de vervulling van vakbondsverplichtingen op grond van een behoorlijk gerechtvaardigde opdracht;
3� van een staking in de onderneming :
a) voor de werknemers die eraan hebben deelgenomen op voorwaarde dat deze staking de instemming of de steun heeft bekomen van ��n van de in de Nationale Arbeidsraad vertegenwoordigde interprofessionnele vakverenigingen;
b) voor de werknemers aan wie de hoedanigheid van werkloze werd toegekend op grond van artikel 129 van het koninklijk besluit van 20 december 1963 betreffende de arbeidsvoorziening en de werkloosheid;
(4� een lock-out) <KB 9-1-1975>;
5� elk geval van overmacht;
6� elke reden die vooraf door de werkgever wordt aanvaard;
7� de deelneming aan stages of studiedagen die gewijd zijn aan de arbeidersopvoeding of de vakbondsopleiding en die georganiseerd worden door de representatieve werknemersorganisaties of door gespecialiseerde instellingen die daartoe erkend zijn door de Minister van Tewerkstelling en Arbeid of de Minister van Sociale Voorzorg. In dit geval is de afwezigheid alleen tot beloop van twaalf al of niet opeenvolgende dagen per jaar gerechtvaardigd tenzij een collectieve arbeidsovereenkomst in een langere duur voorziet;
8� verlof dat genomen wordt ingevolge de wet van 10 april 1973 waarbij aan de werknemers kredieturen worden toegekend met het oog op hun sociale promotie, en de uitvoeringsbesluiten daarvan.
Uiterlijk de dag v��r zijn afwezigheid, ingeval hij vooraf weet dat hij afwezig moet zijn, en zo vlug mogelijk en ten laatste op de dag van zijn terugkeer in de andere gevallen, dient de werknemer wil hij zijn afwezigheid niet als ongerechtvaardigd beschouwd zien, zijn werkgever of diens vertegenwoordiger van zijn afwezigheid te verwittigen.
```

### royal-decree-1974-04-18 p-3b339fa4ead9d3403e6bd58c (cited by lk-c0fe1091-ab57-4673-82f8-90c6bcf65f53)

```text
Art. 12. De werknemer behoudt het recht op het loon voor de feestdagen die vallen :
1� in de duur van de vakantie die wordt toegekend bij toepassing van de wettelijke of conventionele bepalingen met betrekking tot de jaarlijkse vakantie van de werknemers;
2� in de duur van de wederoproeping onder de wapens, behalve wanneer die gebeurt om tuchtredenen;
3� in de periode van dertig dagen die volgt op de aanvang van de schorsing der uitvoering van de arbeidsovereenkomst, zo die schorsing het gevolg is van :
a) een ziekte of een ongeval;
b) een arbeidsongeval of een beroepsziekte die een algehele arbeidsongeschiktheid medebrengt;
c) een periode van zwangerschaps- of bevallingsrust;
d) een werkstaking of een uitsluiting die beantwoordt aan de voorwaarden die daaromtrent in artikel 11 worden bepaald;
4� in de periode van veertien dagen die volgt op de aanvang van :
a) de overige schorsingen der uitvoering van de overeenkomst, die omschreven worden bij de wetsbepalingen met betrekking tot de arbeidsovereenkomsten;
b) de schorsing van de verrichting van de arbeid wegens de tijdelijke gevolgen van een geval van overmacht.
```

### royal-decree-1974-04-18 p-cc4c193a9bbd16927ad85d89 (context by lk-c0fe1091-ab57-4673-82f8-90c6bcf65f53)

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
Dossiernummer : 1974041802
Naar boven
Naar boven
```

### royal-decree-1974-04-18 p-d8d77d7092eecf5d04fad503 (cited by lk-c0fe1091-ab57-4673-82f8-90c6bcf65f53)

```text
Titel
1974041801
18 APRIL 1974. - Koninklijk besluit tot bepaling van de algemene wijze van uitvoering van de wet van 4 januari 1974 betreffende de feestdagen. (NOTA : Raadpleging van vroegere versies vanaf 01-03-1982 en tekstbijwerking tot 14-02-2008)
Publicatie: 24 april 1974
Nummer: 1974041801
bladzijde: 5840
Dossiernummer: 1974-04-18/02
Inwerkingtreding : 24 april 1974
4 gearchiveerde versies
5 uitvoeringbesluiten
```

### royal-decree-1974-04-18 p-2bb3f827087fe27af07f8232 (context by lk-c0fe1091-ab57-4673-82f8-90c6bcf65f53)

```text
Inhoudstafel
HOOFDSTUK I. _ Bepaling van de feestdagen.
```

### royal-decree-1974-04-18 p-4e6d2c95653f920a69ddede5 (context by lk-c0fe1091-ab57-4673-82f8-90c6bcf65f53)

```text
Art. 16. Opgeheven worden :
1� het besluit van de Regent van 2 april 1947 tot bepaling van de algemene modaliteiten van uitvoering der besluitwet van 25 februari 1947 betreffende het toekennen van loon aan de werknemers voor een bepaald aantal feestdagen per jaar, gewijzigd bij het besluit van de Regent van 15 juli 1947, het koninklijk besluit van 28 november 1956, het koninklijk besluit van 25 april 1957, het koninklijk besluit van 1 september 1960, het koninklijk besluit van 6 juli 1967, het koninklijk besluit van 28 november 1969, het koninklijk besluit van 12 december 1969 en het koninklijk besluit van 2 juni 1970;
2� het koninklijk besluit van 9 december 1960 betreffende de vervangingsdagen die met een zondag samenvallen in de ondernemingen waar ondernemingsraad noch syndicale afvaardiging bestaan;
3� het koninklijk besluit van 26 februari 1974 genomen ter uitvoering van artikel 14, � 3, der wet van 4 januari 1974 betreffende de feestdagen.
```

### pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02 p-18b6a28f83773e377a229c4f (context by lk-d9ff6e24-f63a-4850-932c-370ca3669a23)

```text
Art. 11. Protection incendie Art. 11. Brandbeveiliging
Un équipement de lutte contre l’incendie suffisant et adapté doit se Een voldoende en aangepaste uitrusting voor de brandbestrijding
trouver dans les équipements sociaux. moet aangebracht worden in de sociale voorzieningen.
```

### pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02 p-598be5f5d22136e44a04800e (cited by lk-d9ff6e24-f63a-4850-932c-370ca3669a23)

```text
Art. 12. Utilisation Art. 12. Gebruik
Les équipements sociaux sont utilisés de manière hygiénique, De sociale voorzieningen worden gebruikt op een hygiënische wijze
conformément à l’usage auquel ils sont destinés. overeenkomstig de bestemming waarvoor ze bedoeld zijn.
Ainsi, il est interdit : In die zin wordt er op gewezen dat het verboden is :
- de stocker des matériaux ou du matériel dans les équipements - materiaal of materieel te stapelen in de sociale voorzieningen;
sociaux;
- de déposer des vêtements ou des articles de toilette ailleurs que - kleding of toiletartikelen elders dan in de kleedkamer op te bergen;
dans les vestiaires; - pakken, tassen of voedselpakketten elders dan in de refters of
kleedkamers te plaatsen;
- de déposer des paquets, sacs ou récipients contenant de la - te eten op de arbeidsplaatsen, in de burelen of de lokalen die erbij
nourriture ailleurs que dans les réfectoires ou vestiaires; horen;
- de manger dans les lieux de travail, bureaux ou locaux qui en - de sociale voorzieningen of hun bijhorigheden vrijwillig te bevuilen
dépendent; - de salir ou d’endommager volontairement les of te beschadigen of er aan verspilling te doen.
équipements sociaux ou leurs accessoires ou de les gaspiller.
Les ouvriers(ières) sont tenu(e)s : De arbeid(st)ers zijn verplicht :
- d’utiliser les lavoirs avant les repas et après la journée de travail; - de wasgelegenheden te gebruiken vóór de maaltijden en na de
dagtaak;
- de se laver les mains avant de se rendre dans le réfectoire et de - vooraleer naar de refter te gaan, de handen te wassen en van kledij
changer de vêtements lorsque ceux-ci sont imprégnés de matières te veranderen wanneer deze met giftige, besmettende of bijzonder
toxiques, infectantes ou particulièrement salissantes; vervuilende stoffen is doordrenkt;
```

### pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02 p-1497cb3a3ef42bcaa532b224 (context by lk-d9ff6e24-f63a-4850-932c-370ca3669a23)

```text
- de prévoir des mesures d’hygiène adéquates (par exemple de - indien er gevaar bestaat voor aantasting van de huid door giftige,
prendre une douche à la fin de la journée de travail) en cas de risque besmettende of bijzonder bevuilende stoffen, na advies van de
possible d’agression de la peau par des substances toxiques, infectantes preventieadviseur-arbeidsgeneesheer, te voorzien in adequate hygiëne
ou particulièrement salissantes, après avis du conseiller en (een stortbad te nemen bij het einde van de werkdag,...).
prévention-médecin du travail.
```

### procurement-execution-rules-2013 p-e1d37975438d494a64903b0d (context by lk-daf62e77-e8ca-40f6-b2dc-aba694ace59f)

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

### procurement-execution-rules-2013 p-5d0dd56cba9c451936a16f36 (context by lk-daf62e77-e8ca-40f6-b2dc-aba694ace59f)

```text
Aanhef
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de Grondwet, artikel 108,
Gelet op de wet overheidsopdrachten en bepaalde opdrachten voor werken, leveringen en diensten van 15 juni 2006, de artikelen 7, tweede lid, gewijzigd bij de wet van 5 augustus 2011, 10, 28, gewijzigd bij de wet van 5 augustus 2011, 39 en 55, eerste lid, vervangen bij de wet van 5 augustus 2011;
Gelet op de wet van 13 augustus 2011 inzake overheidsopdrachten en bepaalde opdrachten voor werken, leveringen en diensten op defensie- en veiligheidsgebied, de artikelen 8, tweede lid, 11, 28 en 35;
Gelet op het advies van de Commissie voor de overheidsopdrachten, gegeven op 4 juli 2011,16 april 2012 en 1 oktober 2012;
Gelet op de adviezen van de Inspecteur van Financiën, gegeven op 1 december 2011 en op 4 juni 2012;
Gelet op de akkoordbevinding van de Minister van Begroting, gegeven op 7 juni 2012;
Gelet op het advies 51.586/1/V, van de Raad van State, gegeven op 2 augustus 2012, met toepassing van artikel 84, § 1, eerste lid, 1°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op de voordracht van de Eerste Minister en op het advies van de in Raad vergaderde Ministers,
Hebben Wij besloten en besluiten Wij :
```

### procurement-execution-rules-2013 p-e34f00c94cddc8257f2d8ef5 (cited by lk-daf62e77-e8ca-40f6-b2dc-aba694ace59f)

```text
Wijziging(en)
Koninklijk Besluit van 12-08-2024 gepubliceerd op 16-09-2024
Gewijzigde artikelen :
2; 9; 66/1; 68; 69; 70; 95; 120; 127; 129; 131; 156; 160
Wet van 22-12-2023 gepubliceerd op 08-01-2024
Gewijzigd artikel :67
Koninklijk Besluit van 04-09-2023 gepubliceerd op 21-09-2023
Gewijzigde artikelen :
25; 33; 33/1
Koninklijk Besluit van 15-04-2018 gepubliceerd op 18-04-2018
Gewijzigde artikelen :
9; 12/2; 12/3; 45; 67; 30; 32; 38/12; 44; 161; 161/1
Koninklijk Besluit van 22-06-2017 gepubliceerd op 27-06-2017
Gewijzigde artikelen :
OPSCHRIFT; 2; 9-12; 14-25; 27-31; 33; 36; 39-47; 50; 58; 60-63; 65; 66; 68; 70-83; 85; 87-95; 115; 118-121; 123-128; 130-132; 136-138; 140-142; 145; 146; 149-151; 153; 156; 159; 160; 1; 2; 4; 5; 7; 8; 9; 12/1-12/4; 13; 35; 37; 38; 38/1-38/19; 46/1; 48; 49; 67; 69; 78/1; 122; 154; 155; N1; N2; 52; 53; 54-57; 59; 96-103; 104-114
Koninklijk Besluit van 22-05-2014 gepubliceerd op 30-05-2014
Gewijzigde artikelen :
1; 29; 44; 45; 47; 70; 75; 76; 80; 81; 83; 87; 92; 102; 121; 124; 125; 131; 142; 145; 150; 151; 5; 9; 68; 69; 92; 95; 96; 100; 103; 104; 120; 127; 129; 150; 156; 157; 160
Koninklijk Besluit van 07-02-2014 gepubliceerd op 21-02-2014
Gewijzigde artikelen :
```

### procurement-execution-rules-2013 p-019367955a9243a888bd8666 (context by lk-daf62e77-e8ca-40f6-b2dc-aba694ace59f)

```text
2; 3; 5; 25; 34; 50; 56/1; 65; 67; 115; 117; 121; 126; 146; 148; 150; 151
```

### procurement-execution-rules-2013 p-250313752ad50898308f827e (context by lk-daf62e77-e8ca-40f6-b2dc-aba694ace59f)

```text
Art. 48.[1 Onverminderd de in artikel 70 van de wet bedoelde mogelijkheid om corrigerende maatregelen te laten gelden en de in dit besluit bedoelde sancties, kan de in gebreke gebleven opdrachtnemer door de aanbesteder voor een periode van drie jaar van deelname aan haar opdrachten worden uitgesloten, meer bepaald wanneer hij blijk heeft gegeven van een aanzienlijke of voortdurende tekortkoming bij de toepassing van een wezenlijk voorschrift in de loop van de uitvoering van de opdracht, dan wel wanneer de opdrachtnemer de bepalingen van artikel 5, § 1, tweede lid, van de wet of van artikel 10 van de wet defensie en veiligheid, al naargelang, niet heeft geëerbiedigd.
De betrokkene wordt vooraf gehoord om zich te verdedigen en de gemotiveerde beslissing wordt hem betekend.
In de schorsingsbeslissing moet verwezen worden naar het onderhavig artikel.
De periode van uitsluiting bedraagt drie jaar. Voor de berekening van de termijn van drie jaar is artikel 69, tweede lid, van de wet van toepassing.
De in onderhavige bepaling vermelde sanctie is van toepassing onverminderd de in artikel 19 van de wet van 20 maart 1991 houdende regeling van de erkenning van aannemers van werken bedoelde sancties. De in onderhavige bepaling vermelde sanctie moet aanzien worden als een "vergelijkbare sanctie" in de zin van artikel 69, tweede lid, 7°, van de wet.]1
----------
(1)<KB 2017-06-22/01, art. 26, 004; Inwerkingtreding : 30-06-2017>
```

### pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02 p-641fb81205714c366d231eb7 (cited by lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. 21. Aménagement Art. 21. Inrichting
Le sol doit être constitué de manière telle qu’il peut être nettoyé et De vloer moet zo zijn samengesteld dat hij kan gereinigd en ontsmet
désinfecté et que tout risque de glissade et de chute est exclu. worden en het uitglijden en vallen voorkomt.
Les murs ainsi que les cloisons de séparation sont imperméables et De muren en scheidingswanden zijn waterbestendig en glad.
lisses.
Les mesures nécessaires doivent être prises pour éviter que les De nodige maatregelen moeten getroffen om te voorkomen dat de
ouvriers(ières) soient exposé(e)s à des courants d’air. arbeid(st)ers aan tocht worden blootgesteld.
Les lavoirs et cabines de douche pour les hommes et les femmes se De wasplaatsen en douchecabines voor mannen en vrouwen zijn in
trouvent dans des locaux distincts. afzonderlijke lokalen ondergebracht.
```

### pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02 p-57ffecf583a8946cc9824af0 (context by lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. 22. Équipement Art. 22. Uitrusting
Les lavoirs doivent contenir les éléments suivants : De wasplaatsen moeten het volgende bevatten :
- une alimentation en eau. L’eau ne doit pas être potable mais elle ne - een toevoer van water. Het water hoeft niet drinkbaar te zijn maar
peut en aucun cas constituer un danger pour la santé des mag in geen geval een gevaar voor de gezondheid van de arbeid(st)ers
ouvriers(ières). Un pictogramme indique si l’eau est potable ou non; betekenen. Met een signaleringsbord wordt aangeduid of het water al
dan niet drinkbaar is;
- un système d’évacuation des eaux usées; - een lozingssysteem voor het gebruikte water;
- une provision suffisante de savon; - een voldoende voorraad zeep;
- une quantité suffisante de moyens appropriés pour se sécher. - een voldoende hoeveelheid gepaste middelen om zich te drogen.
```

### pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02 p-11ba117657b802c3470f80f9 (cited by lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. 23. Lavabos Art. 23. Wastafels
Les lavabos peuvent être individuels ou collectifs et doivent être De wastafels kunnen individueel of collectief zijn en moeten voorzien
alimentés en eau. zijn van water.
Les ouvriers(ières) doivent disposer d’un robinet et d’un espace de De arbeid(st)ers moeten over een waterkraan en een ruimte van
65 cm. 65 cm beschikken.
Le nombre de robinets doit être d’au moins un pour Het aantal waterkranen bedraagt ten minste één voor
trois ouvriers(ières) cessant simultanément le travail. drie arbeid(st)ers die gelijktijdig ophouden met werken.
Dans certains cas particuliers (manipulation de matières irritantes, In bepaalde bijzondere gevallen (behandeling van prikkelende,
contaminées, grasses,...) et sur avis du conseiller en prévention- besmette, vette stoffen,...) en op advies van de preventieadviseur-
médecin du travail, les lavabos doivent être pourvus de robinets avec arbeidsgeneesheer moeten de wastafels voorzien zijn van kranen met
eau chaude et froide et des produits de nettoyage spéciaux doivent être warm en koud water en moeten er aangepaste reinigingsmiddelen
disponibles. voorhanden zijn.
Si un équipement social avec eau courante est impossible, un Indien een sociale voorziening met stromend water onmogelijk is,
réservoir d’eau doit être raccordé aux lavabos pour permettre leur moet een watervoorraadbak aan de wastafels gekoppeld worden om de
alimentation en eau. toevoer van water toe te laten.
Les lavabos doivent être surmontés d’une tablette pour permettre Boven de wastafels moet zich een blad bevinden waarop de
aux ouvriers(ières) d’y déposer leurs effets personnels. Si les arbeid(st)ers hun persoonlijke voorwerpen kunnen leggen. Indien de
ouvriers(ières) doivent se laver les mains en cours de travail, des arbeid(st)ers zich tijdens het werk de handen moeten wassen, worden
produits de nettoyage adéquats devront se trouver à proximité des er wastafels en aangepaste reinigingsmiddelen in de nabijheid van de
postes de travail. arbeidsposten voorzien.
```

### pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02 p-4f7981e118e77584b963897d (cited by lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
Art. 24. Douches Art. 24. Stortbaden
L’employeur met une douche avec eau chaude et eau froide à la De werkgever stelt een douche met warm en koud water ter
disposition des travailleurs si : beschikking van de werknemers, indien :
- les ouvriers(ières) sont exposés à une chaleur ou à un froid excessifs; - de arbeid(st)ers worden blootgesteld aan extreme warmte of koude;
- les ouvriers(ières) effectuent un travail extrêmement salissant; - de arbeid(st)ers sterk bevuilend werk verrichten;
- les ouvriers(ières) sont exposés à des agents chimiques ou - de arbeid(st)ers worden blootgesteld aan gevaarlijke chemische of
biologiques dangereux biologische agentia.
Une douche est prévue par groupe de six travailleurs qui terminent Er wordt voorzien in één douche per groep van zes werknemers die
en même temps leur travail. gelijktijdig de arbeidstijd beëindigen.
Les douches sont : De doucheruimten zijn :
- suffisamment spacieuses afin que chaque travailleur puisse se laver - voldoende ruim zodanig dat iedere werknemer zich in staat kan
dans de bonnes conditions d’hygiène; stellen om zich onder hygiënisch verantwoorde omstandigheden te
wassen;
- équipées d’un cintre ou d’une patère et d’une étagère qui - voorzien van kapstok of kleerhaak en legplank die toelaten de
permettent de ranger les effets personnels au sec; persoonlijke bezittingen droog op te bergen;
- séparées les unes des autres à l’aide de parois opaques d’une - van elkaar gescheiden door ondoorzichtige wanden van tenminste
hauteur minimale de 1,90 m; 1 m 90 hoog;
- faciles à entretenir. - gemakkelijk te onderhouden;
- aménagées de manière telle que les travailleurs ne peuvent pas - zodanig ingericht dat de werknemers niet kunnen uitglijden of
glisser ou tomber; vallen;
```

### pc124-cao-2016-03-10-humanisation-of-work-binding-royal-decree-2017-05-02 p-6822503b8b2e4a4e256140ce (context by lk-efb7fc26-3823-407e-8222-68619dcf73b5)

```text
- pourvues d’un sol qui peut être facilement nettoyé chaque jour et - voorzien van een vloer die dagelijks gemakkelijk kan schoonge-
désinfecté. maakt en ontsmet worden.
La température de l’eau varie entre 36o C et 38o C et les travailleurs De temperatuur van het water bedraagt 36o C tot 38o C en de
ne sont pas exposés à des courants d’air. werknemers worden niet blootgesteld aan tocht.
```

