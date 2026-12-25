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
  "seconds": 10.4,
  "detail": "run by the remote factory executor at 05e6c401906bafe7d61bc211098fb1c4582b3c53"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.3,
  "detail": "run by the remote factory executor at 05e6c401906bafe7d61bc211098fb1c4582b3c53"
 }
]
```

## lk-9b1b1971-4719-4f67-be53-4a6bc81729b9

- inputSha256: `a04dc8b9cf17789ced1ecd942a756d0f11ca12436f18338172cc97c9a6e6d9f2`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-d77421497db415458a5338e6 (context), flemish-energy-decree-2010/p-465c017f19807e1d792be997 (cited), flemish-energy-decree-2010/p-fb5b5103d5bcc98126da7a10 (context), flemish-energy-decree-2010/p-152f4671f4746db56f0da591 (context), flemish-energy-decree-2010/p-96ce467628c187ad2341cc3e (cited), flemish-energy-decree-2010/p-c95b5a7f75386160a1c75497 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9b1b1971-4719-4f67-be53-4a6bc81729b9","kind":"deadline","title":"Energiebesluit art. 3.1.53, first paragraph, first sentence: past rollout milestone - the distribution network operator had to install at least 80% of the total number of digital meters to be installed by 31 December 2024","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-465c017f19807e1d792be997","versionId":"1403952","versionStart":"2020-08-29","quote":"De distributienetbeheerder plaatst minstens 80% van het totale aantal te plaatsen digitale meters tegen 31 december 2024."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-96ce467628c187ad2341cc3e","versionId":"1545948","versionStart":"2026-07-20","quote":"§ 1. De distributienetbeheerder plaatst vanaf 1 juli 2019 een digitale meter in geval van een actieve kleinverbruiksmeting voor elektriciteit, zodat uiterlijk op 1 juli 2029 alle actieve kleinverbruiksmeetinrichtingen over een digitale meter beschikken."}],"actor":{"text":"The distribution network operator (distributienetbeheerder). Network users, building owners and contractors are not addressed by this sentence.","evidenceIds":["e1"]},"action":{"text":"Past milestone: install at least 80% of the total number of digital meters to be installed by 31 December 2024.","evidenceIds":["e1"]},"timing":[{"text":"Milestone date 31 December 2024; this date has passed, so the sentence states a past milestone, not a current or future deadline.","evidenceIds":["e1"]},{"text":"Context, not part of this milestone: under art. 3.1.52, § 1 the rollout of digital meters for active small-consumption electricity metering continues, so that all of them have a digital meter by 1 July 2029 at the latest.","evidenceIds":["e2"]}],"quantities":[{"text":"At least 80% of the total number of digital meters to be installed.","evidenceIds":["e1"]}],"limitations":["Energiebesluit (Flemish government decree of 19 November 2010) art. 3.1.53, archived Codex version 1403952 (from 29 August 2020, no end or future version in the archive); the digital-meter rollout itself is governed by art. 3.1.52 (archived version 1545948, from 20 July 2026).","The article states no consequence or sanction for missing the milestone; whether it was met is not established by the archived texts.","The continuing duty in the same article to publish rollout plans is lk-b2150ef6-095a-490c-b026-99323e94eda0. The 'past milestone' label applies to this record only.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"relationships":[{"type":"SPLIT_FROM","target":"lk-465c017f-1980-4e1d-a92b-e997d4e5f6a7","evidenceIds":["e1"],"note":"Atomic successor: the 80% installation milestone of 31 December 2024 (art. 3.1.53, first paragraph, first sentence)."}],"lifecycle":{"state":"ACTIVE","reason":"Atomic successor created in LR5 improvement 2026-12-16"},"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-08-29","evidenceIds":["e1"],"note":"Start of the only archived Codex Vlaanderen version of art. 3.1.53. An earlier wording may have applied before this date."},"applicationUntil":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e1"],"note":"Exclusive: the milestone date was 31 December 2024. The sentence is still printed in the article. The archive does not show whether the milestone was met; the rollout itself continues under art. 3.1.52."},"verifiedOn":"2026-12-24"}}
```

## lk-a39656b6-d500-42d6-a17d-cf01b3edb331

- inputSha256: `5ac4c972c5c46c93ef0a5755882f22d0b27d32a78c544b21a05dae967417f741`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4a30d9fa6b37e3d2e557c4bb (context), flemish-vlarem-ii-1995/p-48da6d7684e6d9148a1ac489 (cited), flemish-vlarem-ii-1995/p-1d26ed08da7f0a08e7467395 (context), flemish-vlarem-ii-1995/p-c182050bb3640efd971fe15b (context), flemish-vlarem-ii-1995/p-228c51de6098f1e0fd848cdf (cited), flemish-vlarem-ii-1995/p-aedfe179f8a73d4d1123c944 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ef6d55702522f2226d2921d8 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-3a2b1959e99c4326ddbe1127 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-5954bbb08d4f162920d32ad0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a39656b6-d500-42d6-a17d-cf01b3edb331","kind":"definition","title":"VLAREM II art. 1.1.2, definitions for work on installations with fluorinated greenhouse gases or ozone-depleting substances (section 4.4.8, chapters 5.15, 5.16 and 6.8; version from 12 December 2026, wording unchanged since at least 3 November 2026): 'installation' is joining two or more pieces of equipment or circuits containing or designed for such gases to assemble a system where it will be operated, completing a circuit whether or not it is filled afterwards; maintenance, repair, decommissioning and recovery are defined; a refrigeration installation includes air-conditioning installations and heat pumps that contain a refrigeration system","jurisdiction":"BE-VLG","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-48da6d7684e6d9148a1ac489","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"ART. 1.1.2. (vanaf 2026-11-03 tot 2026-12-10)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-228c51de6098f1e0fd848cdf","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"DEFINITIES WERKZAAMHEDEN AAN BEPAALDE INSTALLATIES MET GEFLUOREERDE BROEIKASGASSEN OF OZONLAAGAFBREKENDE STOFFEN (HOOFDSTUK 4.4 (AFDELING 4.4.8), HOOFDSTUK 5.2 (ARTIKEL 5.2.2.5.2, § 9), HOOFDSTUK 5.15 (ARTIKEL 5.15.0.8), HOOFDSTUK 5.16 (ARTIKEL 5.16.3.3, § 1BIS) EN HOOFDSTUK 6.8 (ARTIKEL 6.8.1.1 EN AFDELING 6.8.2 TOT EN MET 6.8.6)"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-228c51de6098f1e0fd848cdf","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"1° \"installatie\" : het samenvoegen van twee of meer delen van apparatuur of circuits die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of daartoe ontworpen zijn, om een systeem te monteren op de plaats waar het zal worden geëxploiteerd, dat met zich meebrengt dat gastransporterende geleiders van een systeem worden samengevoegd om een circuit te voltooien, ongeacht of het systeem na montage moet worden gevuld of niet;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-228c51de6098f1e0fd848cdf","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"2° \"onderhoud\" : alle activiteiten, met uitsluiting van terugwinning en controles op lekken als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen, die met zich brengen dat de circuits die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of daartoe ontworpen zijn, worden geopend, namelijk het toevoegen aan het systeem van gefluoreerde broeikasgassen, het verwijderen van een of meer onderdelen van het circuit of de apparatuur, het opnieuw monteren van twee of meer onderdelen van het circuit of de apparatuur, alsook het repareren van lekkages;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-228c51de6098f1e0fd848cdf","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"3° \"reparatie\" : het herstel van beschadigde of lekkende producten of apparatuur die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of nodig hebben voor de werking ervan, en waarvan een onderdeel zulke gassen bevat dan wel daartoe ontworpen is;\n4° \"buitendienststelling\" : het definitieve stilleggen en buiten werking of gebruik stellen van een product of deel van de apparatuur dat gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat;\n5° \"terugwinning\" : het verzamelen en opslaan van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uit producten, waaronder houders, en apparatuur gedurende het onderhoud, dan wel voorafgaand aan de verwijdering van de producten of de apparatuur;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-228c51de6098f1e0fd848cdf","versionStart":"2026-11-03","versionEnd":"2026-12-10","quote":"6° \"koelinstallatie\" : het geheel van de onderdelen en apparaten die nodig zijn voor de werking van een koelsysteem. Het gaat hier ook om luchtconditioneringsinstallaties en warmtepompen die een koelsysteem bevatten;"},{"id":"e7","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-3a2b1959e99c4326ddbe1127","versionId":"1533300","versionStart":"2026-12-12","quote":"DEFINITIES WERKZAAMHEDEN AAN BEPAALDE INSTALLATIES MET GEFLUOREERDE BROEIKASGASSEN OF OZONLAAGAFBREKENDE STOFFEN (HOOFDSTUK 4.4 (AFDELING 4.4.8), HOOFDSTUK 5.2 (ARTIKEL 5.2.2.5.2, § 9), HOOFDSTUK 5.15 (ARTIKEL 5.15.0.8), HOOFDSTUK 5.16 (ARTIKEL 5.16.3.3, § 1BIS) EN HOOFDSTUK 6.8 (ARTIKEL 6.8.1.1 EN AFDELING 6.8.2 TOT EN MET 6.8.6)"},{"id":"e8","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-3a2b1959e99c4326ddbe1127","versionId":"1533300","versionStart":"2026-12-12","quote":"1° \"installatie\" : het samenvoegen van twee of meer delen van apparatuur of circuits die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of daartoe ontworpen zijn, om een systeem te monteren op de plaats waar het zal worden geëxploiteerd, dat met zich meebrengt dat gastransporterende geleiders van een systeem worden samengevoegd om een circuit te voltooien, ongeacht of het systeem na montage moet worden gevuld of niet;"},{"id":"e9","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-3a2b1959e99c4326ddbe1127","versionId":"1533300","versionStart":"2026-12-12","quote":"2° \"onderhoud\" : alle activiteiten, met uitsluiting van terugwinning en controles op lekken als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen, die met zich brengen dat de circuits die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of daartoe ontworpen zijn, worden geopend, namelijk het toevoegen aan het systeem van gefluoreerde broeikasgassen, het verwijderen van een of meer onderdelen van het circuit of de apparatuur, het opnieuw monteren van twee of meer onderdelen van het circuit of de apparatuur, alsook het repareren van lekkages;"},{"id":"e10","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-3a2b1959e99c4326ddbe1127","versionId":"1533300","versionStart":"2026-12-12","quote":"3° \"reparatie\" : het herstel van beschadigde of lekkende producten of apparatuur die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of nodig hebben voor de werking ervan, en waarvan een onderdeel zulke gassen bevat dan wel daartoe ontworpen is;\n4° \"buitendienststelling\" : het definitieve stilleggen en buiten werking of gebruik stellen van een product of deel van de apparatuur dat gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat;\n5° \"terugwinning\" : het verzamelen en opslaan van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uit producten, waaronder houders, en apparatuur gedurende het onderhoud, dan wel voorafgaand aan de verwijdering van de producten of de apparatuur;"},{"id":"e11","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-3a2b1959e99c4326ddbe1127","versionId":"1533300","versionStart":"2026-12-12","quote":"6° \"koelinstallatie\" : het geheel van de onderdelen en apparaten die nodig zijn voor de werking van een koelsysteem. Het gaat hier ook om luchtconditioneringsinstallaties en warmtepompen die een koelsysteem bevatten;"},{"id":"e12","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-3a2b1959e99c4326ddbe1127","versionId":"1533300","versionStart":"2026-12-12","quote":"4° \"buitendienststelling\" : het definitieve stilleggen en buiten werking of gebruik stellen van een product of deel van de apparatuur dat gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat;"},{"id":"e13","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-3a2b1959e99c4326ddbe1127","versionId":"1533300","versionStart":"2026-12-12","quote":"5° \"terugwinning\" : het verzamelen en opslaan van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uit producten, waaronder houders, en apparatuur gedurende het onderhoud, dan wel voorafgaand aan de verwijdering van de producten of de apparatuur;"}],"actor":{"text":"HVAC, refrigeration and heat-pump installers and their technicians doing installation, maintenance, repair, decommissioning or recovery on equipment with fluorinated greenhouse gases or ozone-depleting substances.","evidenceIds":["e7","e8","e2","e3"]},"action":{"text":"Applies the VLAREM II meaning of installation (assembling a system on the place of operation by joining gas-carrying parts to complete a circuit, filled or not), maintenance (activities opening the circuits, other than recovery and leak checks), repair, decommissioning (final shutdown) and recovery (collecting and storing the gases during maintenance or before disposal).","evidenceIds":["e8","e9","e10","e12","e13","e3","e4","e5"]},"conditions":[{"text":"A refrigeration installation covers all parts and devices needed for a refrigeration system, including air-conditioning installations and heat pumps that contain a refrigeration system.","evidenceIds":["e11","e6"]}],"timing":[{"text":"The quoted definitions read the same in the archived version from 3 November to 10 December 2026 and in the archived version from 12 December 2026.","evidenceIds":["e1","e3","e8"]}],"limitations":["Quoted from the archived Codex Vlaanderen version of art. 1.1.2 from 12 December 2026 (flemish-vlarem-ii-art-1-1-2-2026-12-12) and from the earlier version of 3 November to 10 December 2026 (flemish-vlarem-ii-1995). The group of definitions for work with fluorinated greenhouse gases and ozone-depleting substances was compared in both versions and in the version of 11 December 2026: the quoted definitions are identical. Amendments after 12 December 2026 were not checked.","Definitions only; who may do this work (recognised refrigeration technicians and companies) is in VLAREM II art. 6.8.1.1 and VLAREL (see lk-3d7bce21-…, lk-253a81e8-…) and in Regulation (EU) 2024/573. The 'onderhoud' line is long and was quoted in full; its cross-references to Regulation (EU) No 517/2014 may be outdated after Regulation (EU) 2024/573 and were not checked.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e1","e3","e4","e5","e6"],"note":"Start of the oldest archived version of art. 1.1.2 with these definitions. The archived versions of 11 and 12 December 2026 have the same wording. An earlier version may have applied before 3 November 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a4a83b26-b1ae-4b8c-88b6-179ee01ee835

- inputSha256: `5e4ec8f7537ba937643acbbe89eb2d3d5fb9cb871012063c12aca35027de70b7`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-95eacb4181f3c5b0b762b9b6 (context), gazette-1999-05-21-works-signalling-annexes/p-1ce1bf5a282d87e020e7b698 (cited), gazette-1999-05-21-works-signalling-annexes/p-c7e38de9a5f7d8b912cd683c (cited), gazette-1999-05-21-works-signalling-annexes/p-6e9d560e1337896a45a04f42 (context), road-works-signalling-ministerial-decree-1999/p-014272819fa285710ce01f69 (context), road-works-signalling-ministerial-decree-1999/p-63e386793d173c824a48ba9a (cited), road-works-signalling-ministerial-decree-1999/p-892c0176aadac9ec6fd7e0b9 (context), walloon-worksite-signalling-decree-2020/p-2b557b142f8cfaa1ada797d5 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (cited), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a4a83b26-b1ae-4b8c-88b6-179ee01ee835","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, annexes 2 and 3 (text parts only; Gazette 21 May 1999; repealed for the Walloon Region from 1 March 2021, save the transitional rule of art. 73 of the Walloon government decree of 16 December 2020): beacons placed left and right of the driver for the same works are of the same type; the annex 3 signalling devices have red-white frames, their top edge about 4.70 m above the ground for category 1 works and 3.50 to 4.0 m for other works, amber frame lights flashing alternately and white arrow lights","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1ce1bf5a282d87e020e7b698","quote":"Pour la signalisation d’un même chantier, le balisage qui est placé à"},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1ce1bf5a282d87e020e7b698","quote":"droite ou à gauche du conducteur, doit être du même type."},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c7e38de9a5f7d8b912cd683c","quote":"Les bandes du cadre du dispositif sont alternativement rouges et"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c7e38de9a5f7d8b912cd683c","quote":"- 4,70 m du sol pour les chantiers de 1ère catégorie;"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c7e38de9a5f7d8b912cd683c","quote":"- entre 3,50 m et 4,0 m du sol pour les autres chantiers;"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c7e38de9a5f7d8b912cd683c","quote":"Les feux placés sur le cadre sont de couleur jaune-orange et"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-c7e38de9a5f7d8b912cd683c","quote":"Les feux qui forment la flèche dans le dispositif sont de couleur"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-1ce1bf5a282d87e020e7b698","quote":"ANNEXE 2 BIJLAGE 2"},{"id":"e9","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-63e386793d173c824a48ba9a","quote":"opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021"},{"id":"e10","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-f70259084ced33af36e87607","quote":"Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven."},{"id":"e11","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Art. 73. Dit besluit treedt in werking op 1 maart 2021."},{"id":"e12","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999"}],"actor":{"text":"Whoever signals works with the beacons of annex 2 and the signalling devices of annex 3; in the Walloon Region only under the transitional rule (see the territorial condition).","evidenceIds":["e8","e10","e12"]},"action":{"text":"Use beacons of the same type on both sides of the driver for the same works, and set the annex 3 devices at the prescribed height with the prescribed lights.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Territorial scope: the Walloon government decree of 16 December 2020 repeals this ministerial decree (art. 72) from 1 March 2021 (art. 73, first paragraph); the Justel consolidation records the repeal for the Walloon Region. In the Walloon Region the decree applies from that date only under the transitional rule of art. 73, second paragraph: for authorisations issued before 1 March 2021 under art. 78.1.1 of the Road Code or art. 10, § 2, of the decree of 19 December 2007, the signalling of works other than category 1 works may still be placed under this ministerial decree. Force in the Flemish and Brussels-Capital Regions on the current date was not verified.","evidenceIds":["e9","e10","e11","e12"]}],"quantities":[{"text":"Top edge of the annex 3 devices about 4.70 m above the ground for category 1 works, and between 3.50 m and 4.0 m for other works.","evidenceIds":["e4","e5"]},{"text":"Frame lights amber, flashing alternately; arrow lights white, switching on and off at short intervals.","evidenceIds":["e6","e7"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","Only the few text lines around the annex drawings are extracted; dimensions, shapes and the device types themselves are in the images (annexes 1 and 2 are images only, as the owner-decisions list records).","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","Research proposition only; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e9","e11"],"note":"Start of the present territorial scope, without the Walloon Region save its transitional rule. The rule itself is older: the decree applies from 1 July 1999 and covered the Walloon Region until 28 February 2021."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text for the Flemish and Brussels-Capital Regions; later amendments and regional replacements were not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a634ac50-fd2f-4ab2-a9cb-305423251d05

- inputSha256: `e6ae700e3a8074fc5b52109c0216c8855f4bd0abd24e79dd13f1d9f395a7226e`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-8486f8462bd69beb9967c27f (context), flemish-single-desk-premiums-decree-2022-02-04/p-6ce5dd2390983c235d4ca200 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-1a60af34109104b553abeeed (context), flemish-energy-climate-amending-decree-2026-05-29/p-0360603777c6b42f29da643f (context), flemish-energy-climate-amending-decree-2026-05-29/p-7369de9097f82bead196f68d (cited), flemish-energy-climate-amending-decree-2026-05-29/p-cb907779d5159db7e3920032 (context), flemish-energy-climate-amending-decree-2026-05-29/p-46045bb50572ae134e67d5df (context), flemish-energy-climate-amending-decree-2026-05-29/p-af3bdf0dcf39ffa497ece9d5 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-737d3511083b71c08399e922 (context), flemish-single-desk-premiums-decree-2022-02-04/p-5dee4fb58c51edc71683b352 (context), flemish-single-desk-premiums-decree-2022-02-04/p-e8e046a2d64c8cee7989f67d (cited), flemish-single-desk-premiums-decree-2022-02-04/p-fc021088388a47010cf84a45 (context), flemish-single-desk-premiums-decree-2022-02-04/p-c4f54c41d235926833206d26 (context), flemish-single-desk-premiums-decree-2022-02-04/p-1697e59ffd9b2af88223e8f9 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-e0426e206c5b8e46200ec9d7 (context), flemish-energy-decree-2010/p-00af2ccf78e3347a516ed916 (context), flemish-energy-decree-2010/p-1a0a3b769c70f93de90eae32 (cited), flemish-energy-decree-2010/p-7c2021450c2127cb06af7d50 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a634ac50-fd2f-4ab2-a9cb-305423251d05","kind":"financial","title":"Historical rate, replaced at the latest on 1 January 2026: Flemish single-desk premiums decree of 4 February 2022, art. 22 (Energy Decision art. 6.4.1/5/2, § 2 in its 2022 wording), premium of 0.035 euro per saved kWh of primary energy, at most 25,000 euro per project and year, for non-residential investments shown by an energy study or audit with a payback period over two years","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-6ce5dd2390983c235d4ca200","quote":"Elke elektriciteitsdistributienetbeheerder verleent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen in het Vlaamse Gewest die op datum van de premieaanvraag"},{"id":"e2","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-6ce5dd2390983c235d4ca200","quote":"die op datum van de premieaanvraag minstens 5 jaar oud zijn, een premie als een uitgevoerde energiestudie of energieaudit aantoont dat een investering in het gebouw een belangrijke energiebesparing oplevert in vergelijking met de bestaande situatie en als die investering ook daadwerkelijk is uitgevoerd."},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-6ce5dd2390983c235d4ca200","quote":"De premie bedraagt 0,035 euro per bespaarde kWh primaire energie, zoals berekend in de energiestudie of energieaudit, tot maximaal 25.000 euro per project en per jaar, als de terugverdientermijn van de investering langer is dan twee jaar."},{"id":"e4","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-6ce5dd2390983c235d4ca200","quote":"Als na controle blijkt dat de terugverdientermijn kleiner is dan of gelijk is aan twee jaar, wordt de premie tot 0 euro teruggebracht."},{"id":"e5","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-6ce5dd2390983c235d4ca200","quote":"In geval van nieuwe installaties of uitbreidingen worden alleen de meerkosten en de meerbesparing ten opzichte van de standaardinvestering in rekening gebracht."},{"id":"e6","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-6ce5dd2390983c235d4ca200","quote":"De premie kan niet worden toegekend voor de maatregelen, vermeld in artikel 6.4.1/5, artikel 6.4.1/5/1 en artikel 6.4.1/5/2, § 1, en kan niet worden gecumuleerd met andere premies of groenestroomcertificaten of warmtekrachtcertificaten van de Vlaamse overheid voor dezelfde investering."},{"id":"e7","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-6ce5dd2390983c235d4ca200","quote":"Cumulatie met waarborgen die verleend zijn door de Vlaamse overheid, of ecologiesteun voor dezelfde investering is wel toegelaten."},{"id":"e8","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-7369de9097f82bead196f68d","quote":"1° paragraaf 1 wordt opgeheven;\n2° paragraaf 2 wordt opgeheven;\n3° paragraaf 4 wordt opgeheven;"},{"id":"e9","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-af3bdf0dcf39ffa497ece9d5","quote":"Artikelen 17, 18 en 26 treden in werking op 1 januari 2027."},{"id":"e10","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"De volgende regelgevende teksten treden in werking op 1 juli 2022:"},{"id":"e11","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-1697e59ffd9b2af88223e8f9","quote":"blijven artikel 6.4.1 tot en met 6.4.1/9 van het Energiebesluit van 19 november 2010, in de lezing voorafgaand aan het vervangen of wijzigen ervan bij artikel 6 tot en met 23 van dit besluit, van toepassing op de premies die bij de elektriciteitsdistributienetbeheerders zijn aangevraagd vóór 1 juli 2022."},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-1a0a3b769c70f93de90eae32","versionId":"1536374","versionStart":"2026-01-01","versionEnd":"2026-12-31","quote":"Het steunpercentage bedraagt (13 - IRR) * 20 % van de meerkost van de investering, waar 0% steun wordt gegeven bij een investering met een IRR van 13% of hoger en maximaal 60% steun wordt gegeven bij een IRR van 10% of lager."}],"actor":{"text":"Investors in buildings other than dwellings, housing units or residential buildings in the Flemish Region.","evidenceIds":["e1"]},"action":{"text":"Could receive, under the 2022 wording, from the electricity distribution system operator a premium for an investment that an energy study or audit showed to give an important energy saving. This rate no longer applies.","evidenceIds":["e12","e1","e2"]},"conditions":[{"text":"The building is at least 5 years old on the date of the application, and the investment has actually been carried out.","evidenceIds":["e2"]},{"text":"The payback period of the investment is longer than two years; if a check shows two years or less, the premium is reduced to EUR 0.","evidenceIds":["e3","e4"]},{"text":"For new installations or extensions only the extra cost and extra saving compared with the standard investment count.","evidenceIds":["e5"]}],"exceptions":[{"text":"The energy-study premium is not granted for the measures of arts. 6.4.1/5, 6.4.1/5/1 and 6.4.1/5/2 § 1 and cannot be combined with other premiums or green-power or cogeneration certificates of the Flemish government for the same investment.","evidenceIds":["e6"]},{"text":"Combination with guarantees granted by the Flemish government or with ecology support for the same investment is allowed.","evidenceIds":["e7"]}],"timing":[{"text":"The rate of EUR 0.035 per kWh applied from 1 July 2022. At the latest from 1 January 2026 the premium is instead a percentage of the extra cost, based on the internal rate of return. The whole of § 2 is repealed from 1 January 2027 (decree of 29 May 2026, arts. 17 and 69).","evidenceIds":["e10","e3","e12","e8","e9"]}],"quantities":[{"text":"2022 wording, no longer in force: EUR 0.035 per saved kWh of primary energy as calculated in the study or audit, at most EUR 25,000 per project and per year.","evidenceIds":["e3"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums and amending the Energy Decision of 19 November 2010 and the Decision Flemish Housing Code 2021 (Belgian Official Journal 6 May 2022, no. 2022020665), archived consolidated text updated to 20 June 2025 (SHA-256 45e5fcbe…).","This is the 2022 wording, not the rule in force today. The current rule, for applications before 1 January 2027, is in lk-6cbe5857-93d6-42ca-bf0d-65b8c3243587, lk-aceedf00-b9d9-441a-a25b-38aadc8b127e and lk-b654bd6b-3a55-4f3d-b5df-b4513742f7fd. The act that replaced the rate is not archived. According to the Codex Vlaanderen database (not archived, not verified) it is art. 14 of the Flemish government decree of 8 July 2022, a decree in force from 10 September 2022, so the rate probably applied for only a few months.","The premium is requested by the investor or resident, not by the contractor; a construction company's role is to issue compliant invoices and certificates. Flie should not compute or claim premium eligibility for a client.","Checked on 10 December 2026 against the saved texts: Energy Decision art. 6.4.1/5/2 as archived (flemish-energy-decree-2010, article version from 1 January to 31 December 2026) keeps § 1 (indoor lighting, at most 20,000 euro, building at least 15 years old), but § 2 no longer has the rate of 0.035 euro per kWh: the premium is activated by a request before the investment is carried out, VEKA decides whether the investor qualifies, and the premium is a percentage of the extra cost of the investment. In the version from 1 January 2027 §§ 1 and 2 are shown without text ('...').","Split on 23 December 2026 from lk-6b97a075-4b9c-4480-98af-c3eda83964c4; this record states only the energy-study premium (§ 2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-6b97a075-4b9c-4480-98af-c3eda83964c4","evidenceIds":["e1"],"note":"Atomic successor: the energy-study premium (§ 2)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e10"],"note":"Art. 50 of the decree of 4 February 2022."},"applicationUntil":{"status":"UNKNOWN","note":"The rate had ended at the latest on 1 January 2026, the start of the archived version with another formula. The exact end date is not in the archive; it is probably much earlier (see the limitations)."},"transitional":[{"text":"Premiums applied for with the electricity distribution system operators before 1 July 2022 stay under the older wording (art. 46 of the 2022 decree).","evidenceIds":["e11"]}],"verifiedOn":"2026-12-24"}}
```

## lk-a908c15e-76da-4c3b-82a9-1f5e07d8b632

- inputSha256: `efcbd3157d8e778d512af4bab33f2741436e38e3f8ceac5981d769fd18b19930`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-cff158f23aea70e774ff564a (context), flemish-energy-decree-2010/p-cea9718b9d51d70189c5fb6a (cited), flemish-energy-decree-2010/p-c4b8ac99435bf3180f9c0d1a (context), flemish-energy-decree-2010/p-59158106302db4e3645b9a91 (context), flemish-energy-decree-2010/p-c381791c9aef7f416c1ded18 (cited), flemish-energy-decree-2010/p-c823be2aa94c14e14611c5a3 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-a908c15e-76da-4c3b-82a9-1f5e07d8b632","kind":"deadline","title":"Historical stationary battery premium (closed; granted up to and including 31 March 2023): full application to VEKA within nine months of commissioning, fifteen months for installations commissioned in 2021 (Energiebesluit art. 7.14.1, § 4)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-cea9718b9d51d70189c5fb6a","versionId":"1465047","versionStart":"2023-02-06","quote":"§ 4. De volledige aanvraag van de premie wordt uiterlijk negen maanden na de datum van de indienstname ingediend bij het VEKA aan de hand van een elektronisch aanvraagformulier dat ter beschikking wordt gesteld op de website van de Vlaamse Overheid. De datum van de indienstname is de datum van het AREI-keuringsverslag. Op het elektronisch aanvraagformulier worden in elk geval de EAN-code, het adres waarop de stationaire installatie voor elektrochemische opslag van elektriciteit is geïnstalleerd, de contactgegevens van de aanvrager en het rekeningnummer waarop de premie wordt uitbetaald vermeld."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-cea9718b9d51d70189c5fb6a","versionId":"1465047","versionStart":"2023-02-06","quote":"Bij het elektronisch aanvraagformulier, vermeld in het eerste lid, worden minstens de volgende documenten gevoegd:"},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-cea9718b9d51d70189c5fb6a","versionId":"1465047","versionStart":"2023-02-06","quote":"1° een kopie van de gedateerde factuur of van het leasecontract, eventueel aangevuld met andere documenten, waaruit het onderscheid blijkt tussen de kosten, vermeld in paragraaf 2, tweede en derde lid, enerzijds en eventuele andere kosten anderzijds;"},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-cea9718b9d51d70189c5fb6a","versionId":"1465047","versionStart":"2023-02-06","quote":"2° een kopie van het elektrisch keuringsattest;"},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-cea9718b9d51d70189c5fb6a","versionId":"1465047","versionStart":"2023-02-06","quote":"3° een verklaring op eer waarin de elektrotechnisch installateur verklaart over welke type batterij het gaat, de bruikbare capaciteit ervan, de investeringskost van de stationaire installatie voor elektrochemische opslag zoals vermeld in paragraaf 2, indien van toepassing de kostprijs van de hybride omvormer, en dat er een tweerichtingscommunicatie-interface aanwezig is."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-cea9718b9d51d70189c5fb6a","versionId":"1465047","versionStart":"2023-02-06","quote":"In afwijking van het eerste lid kan voor stationaire installaties voor elektrochemische opslag van elektriciteit die in 2021 in gebruik werden genomen de volledige aanvraag van de premie, vermeld in het eerste lid, uiterlijk vijftien maanden na de datum van de indienstname worden ingediend bij het VEKA."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-cea9718b9d51d70189c5fb6a","versionId":"1465047","versionStart":"2023-02-06","quote":"Voor installaties die in dienst zijn genomen in 2021, bepaalt, in afwijking van het vijfde lid, de datum van de eerste volledige aanvraag, vermeld in het eerste lid, het premiebedrag en de premievoorwaarden die voor dat premiejaar of -periode van toepassing zijn."},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-c381791c9aef7f416c1ded18","versionId":"1465047","versionStart":"2023-02-06","quote":"De premie wordt toegekend tot en met 31 maart 2023."},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-c381791c9aef7f416c1ded18","versionId":"1465047","versionStart":"2023-02-06","quote":"1° natuurlijke personen, met inbegrip van de natuurlijke personen die koopman zijn of een zelfstandig beroep uitoefenen, die eigenaar of lessee zijn van een decentrale productie-installatie voor elektriciteit om een stationaire installatie voor elektrochemische opslag aan te schaffen"},{"id":"e10","sourceId":"flemish-energy-decree-2010","passageId":"p-c823be2aa94c14e14611c5a3","versionId":"1465047","versionStart":"2023-02-06","quote":"Indienstname 2021 2022 1/01/2023-31/03/2023"}],"actor":{"text":"Premium applicant: a natural person (including traders and self-employed persons) who owns or leases a decentralised electricity production installation and buys or leases a stationary battery installation (art. 7.14.1, § 1, second paragraph, 1° and 2°).","evidenceIds":["e1","e9"]},"action":{"text":"Historical, last possible day 31 December 2023: submit the full premium application to VEKA with the electronic application form made available on the Flemish Government website, stating at least the EAN code, the installation address, the applicant's contact details and the account number for payment.","evidenceIds":["e1","e8"]},"conditions":[{"text":"Attach at least: (1) a copy of the dated invoice or lease contract, if needed with other documents, showing the costs of § 2, second and third paragraphs, separately from other costs; (2) a copy of the electrical inspection certificate; (3) a declaration on honour by the electrotechnical installer on the battery type, its usable capacity, the investment cost under § 2, where applicable the cost of the hybrid inverter, and the presence of a two-way communication interface.","evidenceIds":["e2","e3","e4","e5"]}],"exceptions":[{"text":"For installations commissioned in 2021, by derogation from the first paragraph, the full application may be submitted up to fifteen months after the commissioning date (art. 7.14.1, § 4, last paragraph).","evidenceIds":["e6"]},{"text":"For installations commissioned in 2021, by derogation from the fifth paragraph, the date of the first full application (not the commissioning date) determines the premium amount and conditions of the premium year or period.","evidenceIds":["e7"]}],"timing":[{"text":"At the latest nine months after the commissioning date; the commissioning date is the date of the AREI inspection report.","evidenceIds":["e1"]},{"text":"Closed scheme: the premium is granted up to and including 31 March 2023 (§ 1, second paragraph); no new applications are possible and the application deadlines have lapsed. The repayment and notification duties of § 5 are separate rules.","evidenceIds":["e8"]}],"limitations":["Archived article 7.14.1., publisher version 1465047; start metadata 2023-02-06T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Historical scheme; the premium table of § 2 covers commissioning in 2021, 2022 and 1 January-31 March 2023. No current entitlement is inferred.","Investors in buildings on private distribution networks (§ 6) are covered by lk-00c8c986-1e5c-49fa-ad48-8979d4e5f6a7; § 6 applies only the substantive premium conditions correspondingly, so whether this § 4 procedural term binds them is not settled by the text.","LR5 improvement 2026-12-17: added the 2021 derogations of art. 7.14.1, § 4 (fifteen-month deadline; premium year set by the first full application) as exceptions, the third mandatory attachment (installer declaration on honour) with quoted evidence for the second and third attachments, the applicant categories of § 1, and the closing date of 31 March 2023 (§ 1)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-02-06","evidenceIds":["e1"],"note":"Start of the only archived Codex Vlaanderen version of art. 7.14.1. The rule covers installations commissioned from 2021, so an earlier wording applied before this date; it is not archived."},"applicationUntil":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e1","e8","e10"],"note":"Exclusive, calculated: the last installations covered were commissioned on 31 March 2023, and nine months after that date is 31 December 2023. If \"granted up to and including 31 March 2023\" is read as the last day of the grant itself, the scheme ended earlier."},"verifiedOn":"2026-12-24"}}
```

## lk-b3170017-b064-48d7-94f1-e17330faafda

- inputSha256: `3cf322cccec0b5366e567327e8e73bfc43316ebad6b0345291f007e45883e9e6`
- dependencyDigests: `{}`
- passages: flemish-rainwater-decree-2023/p-0b10f6680b331fa6ea4ad361 (context), flemish-rainwater-decree-2023/p-4dc82e955b7e7db11736821e (cited), flemish-rainwater-decree-2023/p-8faf2910091eda98ca68b45c (cited), flemish-rainwater-decree-2023/p-2b787a53633803d64dc26bf8 (context), flemish-rainwater-decree-2023/p-ed6c05103523fcca6b93f65d (cited), flemish-rainwater-decree-2023/p-857b0d04ecf6d4978f69fcaa (context), flemish-permit-free-acts-decree-2010-07-16/p-413f6dff82de3eb96e2d2524 (context), flemish-permit-free-acts-decree-2010-07-16/p-db62df27f549c3d1595f9a97 (cited), flemish-permit-free-acts-decree-2010-07-16/p-198352833445d4dccfdc8429 (cited), flemish-permit-free-acts-decree-2010-07-16/p-2c42d51a7592efffe0efb834 (context), flemish-permit-free-acts-decree-2010-07-16/p-38265b790236627d547b1344 (cited), flemish-permit-free-acts-decree-2010-07-16/p-965aafa027f24637f6687283 (cited), flemish-permit-free-acts-decree-2010-07-16/p-c05ab76186f3e24bedc530ce (context), flemish-permit-free-acts-decree-2010-07-16/p-9ea61b9b53b4a54371e22903 (context), flemish-permit-free-acts-decree-2010-07-16/p-b9395120f0315534306b1017 (cited), flemish-permit-free-acts-decree-2010-07-16/p-a6594a863b1e57cb3f7822bc (context), flemish-permit-free-acts-decree-2010-07-16/p-efbc60f7dbbe2ee54ad7eb1a (cited), flemish-permit-free-acts-decree-2010-07-16/p-3709dc3476f70a80f8c7b245 (context), flemish-rainwater-decree-2023/p-4d314f3b8558fb42708b064a (context), flemish-rainwater-decree-2023/p-79831a29e6baba146fb84b03 (cited), flemish-rainwater-decree-2023/p-d136b0b9ac76a72317a40337 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b3170017-b064-48d7-94f1-e17330faafda","kind":"amendment","title":"Flemish rainwater regulation 2023 arts. 13, 14 and 16 (historical wording, applicable from 2 October 2023 until it was replaced from 24 August 2024): they amended the Flemish government decree of 16 July 2010 on works exempt from an environmental permit so that strictly necessary accesses and driveways to buildings (art. 2.1, 9°; art. 3.1, 8°) and to agricultural buildings (art. 5.2, 3°) were exempt only if the rainwater falling on them infiltrated naturally into the soil on the own property, and the exemption did not cover vaulting over or piping ditches; art. 2.1, 8° and 11° gained the same natural-infiltration condition. The Justel consolidation of the exemption decree shows these points replaced from 24 August 2024 by the decree of 7 June 2024 (arts. 3, 5 and 10): the rainwater must not be drained off the own land, accesses and driveways under art. 2.1, 9° and art. 3.1, 8° are those in the front garden, and the exclusion covers ditches and watercourses except vaulting or piping a road ditch ('baangracht')","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-rainwater-decree-2023","passageId":"p-4dc82e955b7e7db11736821e","quote":"1° aan punt 8° wordt de volgende zinsnede toegevoegd:\n“en voor zover het hemelwater dat op de niet-overdekte constructies valt, op natuurlijke wijze op het eigen goed in de bodem infiltreert”;"},{"id":"e2","sourceId":"flemish-rainwater-decree-2023","passageId":"p-4dc82e955b7e7db11736821e","quote":"“9° de strikt noodzakelijke toegangen tot en opritten naar het gebouw of de gebouwen, voor zover het hemelwater dat erop valt, op natuurlijke wijze op het eigen goed in de bodem infiltreert. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten;”;"},{"id":"e3","sourceId":"flemish-rainwater-decree-2023","passageId":"p-4dc82e955b7e7db11736821e","quote":"“Het hemelwater dat op de bijgebouwen valt, infiltreert op natuurlijke wijze op het eigen goed in de bodem;”."},{"id":"e4","sourceId":"flemish-rainwater-decree-2023","passageId":"p-8faf2910091eda98ca68b45c","quote":"In artikel 3.1 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2014, 15 juli 2016 en 7 mei 2021, wordt het punt 8° vervangen door wat volgt:"},{"id":"e5","sourceId":"flemish-rainwater-decree-2023","passageId":"p-ed6c05103523fcca6b93f65d","quote":"“3° de strikt noodzakelijke toegangen tot en opritten naar de agrarische bedrijfsgebouwen, inclusief de bedrijfswoning, voor zover het hemelwater dat erop valt, op natuurlijke wijze op het eigen goed in de bodem infiltreert. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten;”."},{"id":"e6","sourceId":"flemish-rainwater-decree-2023","passageId":"p-4dc82e955b7e7db11736821e","quote":"In artikel 2.1 van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is"},{"id":"e7","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"de plaatsing in de voortuin van de strikt noodzakelijke toegang tot en oprit naar het gebouw, voor zover het hemelwater dat erop valt, niet wordt afgevoerd van het eigen terrein. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten en waterlopen, behalve de overwelving of inbuizing van een baangracht"},{"id":"e8","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-198352833445d4dccfdc8429","quote":"(6)<BVR 2024-06-07/26, art. 3, 021; Inwerkingtreding : 24-08-2024>"},{"id":"e9","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-38265b790236627d547b1344","quote":"de plaatsing in de voortuin van de strikt noodzakelijke toegang tot en oprit naar het gebouw, voor zover het hemelwater dat erop valt, niet wordt afgevoerd van het eigen terrein. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten en waterlopen, behalve de overwelving of inbuizing van een baangracht"},{"id":"e10","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-965aafa027f24637f6687283","quote":"(5)<BVR 2024-06-07/26, art. 5, 021; Inwerkingtreding : 24-08-2024>"},{"id":"e11","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-b9395120f0315534306b1017","quote":"de strikt noodzakelijke toegang tot en oprit naar de agrarische bedrijfsgebouwen, inclusief de bedrijfswoning, voor zover het hemelwater dat erop valt, niet wordt afgevoerd van het eigen terrein. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten en waterlopen, behalve de overwelving of inbuizing van een baangracht"},{"id":"e12","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-efbc60f7dbbe2ee54ad7eb1a","quote":"(7)<BVR 2024-06-07/26, art. 10, 021; Inwerkingtreding : 24-08-2024>"},{"id":"e13","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-198352833445d4dccfdc8429","quote":"(5)<BVR 2023-02-10/14, art. 13, 019; Inwerkingtreding : 02-10-2023>"},{"id":"e14","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-db62df27f549c3d1595f9a97","quote":"[6 wordt niet afgevoerd van het eigen terrein]6"},{"id":"e15","sourceId":"flemish-rainwater-decree-2023","passageId":"p-79831a29e6baba146fb84b03","quote":"Dit besluit treedt in werking op 2 oktober 2023."}],"actor":{"text":"Owners and contractors who laid driveways, accesses, uncovered constructions or outbuildings as permit-exempt works in Flanders between 2 October 2023 and 23 August 2024.","evidenceIds":["e6"]},"action":{"text":"Could rely on the permit exemption for these works only if the rainwater falling on them infiltrated naturally on the own property (wording in force from 2 October 2023 until 23 August 2024).","evidenceIds":["e1","e2","e3","e5"]},"conditions":[{"text":"Under the 2023 wording: natural infiltration of rainwater on the own property for uncovered constructions (art. 2.1, 8°), accesses and driveways (art. 2.1, 9°; art. 3.1, 8°; art. 5.2, 3°) and outbuildings (art. 2.1, 11°).","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"From 24 August 2024 the Justel consolidation shows art. 2.1, 8°, 9° and 11°, art. 3.1, 8° and art. 5.2, 3° with the condition that the rainwater is not drained off the own land ('niet wordt afgevoerd van het eigen terrein'), inserted by the decree of 7 June 2024 (BVR 2024-06-07/26, arts. 3, 5 and 10); art. 2.1, 9° and art. 3.1, 8° now concern the access and driveway in the front garden.","evidenceIds":["e7","e8","e9","e10","e11","e12","e14"]}],"exceptions":[{"text":"Under the 2023 wording, vaulting over or piping ditches was not covered by the exemption for accesses and driveways; from 24 August 2024 the exclusion covers ditches and watercourses, except vaulting or piping a road ditch ('baangracht').","evidenceIds":["e2","e5","e7","e9","e11"]}],"timing":[{"text":"The amended wording applied from 2 October 2023 and was replaced from 24 August 2024 (Justel amendment notes for art. 2.1: BVR 2023-02-10/14 in force 2 October 2023; BVR 2024-06-07/26 in force 24 August 2024; the notes for arts. 3.1 and 5.2 give the same 2024 date).","evidenceIds":["e13","e8","e10","e12"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Flemish government decree of 10 February 2023 (Hemelwaterverordening 2023), recorded as the consolidation applicable on 7 December 2026 (SHA-256 c9b2685c…); the article is marked '02/10/2023 - ...'. Later amendments were not checked. Art. 19 required provincial and municipal planning regulations to be brought into line within 24 months; whether a local regulation adds rules for a given site was not checked.","These are amending articles. The consolidated exemption decree is archived (flemish-permit-free-acts-decree-2010-07-16, Justel, text updates to 26 November 2026) and was read for arts. 2.1, 3.1 and 5.2 and their amendment notes; the decree of 7 June 2024 itself is not archived and the Gazette was not read. The current wording is recorded in lk-44311a43-16ed-4519-bd6e-ccdd6460d09f (art. 2.1, 5° to 11°) and lk-fb7f3634-2929-4dc1-a733-20ca35877d34 (art. 3.1); later changes by BVR 2026-02-06/03 and BVR 2026-07-10/20 are not described here. Art. 3.1 concerns buildings other than dwellings and art. 5.2 agricultural areas according to the regulation's headings. Arts. 15, 17 and 18 of the regulation make similar changes and were read as context only.","Whether a planned driveway or paving is permit-exempt is decided by the company and its client on the full exemption decree; Flie could at most show this condition as a reminder.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-10-02","evidenceIds":["e15","e13"],"note":"Art. 22 of the regulation; the amendment note in the exemption decree gives the same date."},"applicationUntil":{"status":"KNOWN","value":"2024-08-24","evidenceIds":["e8","e10","e12"],"note":"Exclusive. The decree of 7 June 2024 replaced the wording of arts. 2.1, 3.1 and 5.2 of the exemption decree from 24 August 2024. The current wording is in lk-44311a43-16ed-4519-bd6e-ccdd6460d09f and lk-fb7f3634-2929-4dc1-a733-20ca35877d34."},"verifiedOn":"2026-12-24"}}
```

## lk-bc7d68d9-1146-4f47-aa24-18e6d4e5f6a7

- inputSha256: `581d1de2db06dfd26e4884f35b2869ef257e5616a13e15b63acbd5ab9193a23b`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-4c26f46cce178d2e18018a34 (context), flemish-energy-decree-2010/p-bc7d68d911463f477a2418e6 (cited), flemish-energy-decree-2010/p-cf445c85783899851a888001 (context), flemish-energy-decree-2010/p-4821ad1e4800fadc2035e778 (context), flemish-energy-decree-2010/p-53b70519656c81c66623aab1 (cited), flemish-energy-decree-2010/p-df9cdfbef905b42f9ba3b858 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bc7d68d9-1146-4f47-aa24-18e6d4e5f6a7","kind":"financial","title":"Historical: Flemish energy loan plus (energielening+, Energiebesluit art. 7.9.2/0, § 1) only for new owners who acquired a non-energy-efficient home by inheritance or gift from 1 January 2021 to 31 December 2022; not for later acquisitions","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-bc7d68d911463f477a2418e6","versionId":"1454622","versionStart":"2022-09-01","quote":"§ 1. Binnen de beschikbare begrotingskredieten stelt het Vlaamse Gewest met een kredietlijn leningen ter beschikking van een energiehuis, dat optreedt als sociale kredietgever, als vermeld in artikel VII.3, § 4, 2°, van het Wetboek van economisch recht."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-bc7d68d911463f477a2418e6","versionId":"1454622","versionStart":"2022-09-01","quote":"De leningen, vermeld in het eerste lid, zijn terugbetaalbaar op basis van het aflossingsgedeelte van de mensualiteiten, die door de ontleners, vermeld in het derde lid, aan het energiehuis verschuldigd zijn, met behoud van toepassing van afdeling IV."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-bc7d68d911463f477a2418e6","versionId":"1454622","versionStart":"2022-09-01","quote":"Het energiehuis kent een energielening+ toe aan natuurlijke personen die nieuwe eigenaars worden van niet-energiezuinige woningen of appartementen, die vanaf 1 januari 2021 tot en met 31 december 2022 via een erfenis of schenking in volle eigendom worden verworven. Die lening dient ter ondersteuning van de grondige energetische renovatie of de sloop-en-heropbouw van niet-energiezuinige woningen of appartementen onder de voorwaarden, vermeld in artikel 7.9.2/0/1."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-53b70519656c81c66623aab1","versionId":"1439327","versionStart":"2022-01-02","quote":"binnen de vijf jaar na de datum van het openvallen van de erfenis of het aanvaarden van de schenking, waarvan het bewijs dient geleverd te worden"}],"actor":{"text":"Energy house acting as social lender and natural-person borrower","evidenceIds":["e1","e2","e3"]},"action":{"text":"Historical: grant an energy loan plus, within the available budget, to qualifying new owners who acquired the home by 31 December 2022, for thorough energy renovation or demolition and reconstruction.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Non-energy-efficient house or apartment acquired in full ownership by inheritance or gift from 1 January 2021 through 31 December 2022.","evidenceIds":["e1","e2","e3"]}],"timing":[{"text":"Only acquisitions from 1 January 2021 up to and including 31 December 2022 count. The borrower must reach the required energy label within five years after the estate opened or the gift was accepted, so for the last acquisitions by the end of 2027 (art. 7.9.2/0/1, § 2).","evidenceIds":["e3","e4"]}],"limitations":["Archived article 7.9.2/0., publisher version 1454622; start metadata 2022-09-01T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","Expired acquisition window; verify residual loan obligations separately."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-09-01","evidenceIds":["e3"],"note":"Start of the archived Codex Vlaanderen version of art. 7.9.2/0. An earlier wording may have applied before this date."},"applicationUntil":{"status":"UNKNOWN","note":"The scheme has been closed to homes acquired from 1 January 2023, but the archived text gives no last day for a loan application by an owner who acquired the home in time, and existing loans run on. No exact end is stated."},"verifiedOn":"2026-12-24"}}
```

## lk-bc801d32-2a8e-4646-8705-06b3074457ff

- inputSha256: `2c3bb434df05e3fbae88a9051dafa785df4bc5fe4d29507b76970ced5c4967a4`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-10b8243bc8adc8a568eddf2f (context), flemish-single-desk-premiums-decree-2022-02-04/p-4bd7238da36d2fdc080c179c (cited), flemish-single-desk-premiums-decree-2022-02-04/p-47db456af5ceb687e608594b (cited), flemish-single-desk-premiums-decree-2022-02-04/p-3680731ae76994b8848db06e (cited), flemish-single-desk-premiums-decree-2022-02-04/p-99bcb84f4825cd156b62f97d (cited), flemish-single-desk-premiums-decree-2022-02-04/p-4446943e673b5019ed2288f3 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-8486f8462bd69beb9967c27f (cited), flemish-energy-decree-2010/p-6c7b806b5c9da7a25684c2b7 (cited), flemish-energy-decree-2010/p-d7f10e3f5ed7f7517edec9e2 (cited), flemish-energy-decree-2010/p-6dcf9f3166849e51f554d76b (cited), flemish-energy-decree-2010/p-99fe2fa32788d88b11a7d188 (cited), flemish-energy-decree-2010/p-3519dac65fe6aacaac2e171b (cited), flemish-energy-decree-2010/p-0307b6c0903f1b4851a35497 (context), flemish-single-desk-premiums-decree-2022-02-04/p-5dee4fb58c51edc71683b352 (context), flemish-single-desk-premiums-decree-2022-02-04/p-e8e046a2d64c8cee7989f67d (cited), flemish-single-desk-premiums-decree-2022-02-04/p-fc021088388a47010cf84a45 (context), flemish-single-desk-premiums-decree-2022-02-04/p-c4f54c41d235926833206d26 (context), flemish-single-desk-premiums-decree-2022-02-04/p-1697e59ffd9b2af88223e8f9 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-e0426e206c5b8e46200ec9d7 (context), flemish-single-desk-premiums-decree-2022-02-04/p-6ce5dd2390983c235d4ca200 (context), flemish-energy-decree-2010/p-88d80fe10190fb0e8ebef65d (context), flemish-energy-decree-2010/p-418c0732888f39d7f6cbad82 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bc801d32-2a8e-4646-8705-06b3074457ff","kind":"financial","title":"Ended premiums, only for applications filed from 1 July 2022 to 28 February 2026: Flemish single-desk premiums decree of 4 February 2022, arts. 19-21 (Energy Decision arts. 6.4.1/5 and 6.4.1/5/1): investors in existing non-residential buildings in Flanders could receive premiums for insulation and glazing placed by a contractor (on the same per-m² basis as dwellings) and for solar collectors, heat pumps and heat-pump boilers placed by a contractor, with power-based amounts; the premiums of art. 6.4.1/5/1 for solar collectors, heat pumps and heat-pump boilers were refused to a customer in a target group with an approved energy policy agreement that the customer had not signed or did not respect","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4bd7238da36d2fdc080c179c","quote":"worden premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in andere bestaande gebouwen dan premiewoningen, woongebouwen en collectieve woongebouwen"},{"id":"e2","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4bd7238da36d2fdc080c179c","quote":"een premie van 4 euro per m2 voor door een aannemer nieuw geplaatste dak- of zoldervloerisolatie"},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-47db456af5ceb687e608594b","quote":"een premie van 200 euro per m2 apertuuroppervlakte voor een door een aannemer nieuw geplaatst thermisch zonnecollectorsysteem voor de productie van sanitair warm water"},{"id":"e4","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-3680731ae76994b8848db06e","quote":"een premie voor een door een aannemer nieuw geplaatste warmtepompboiler"},{"id":"e5","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-99bcb84f4825cd156b62f97d","quote":"niet verleend aan een afnemer die behoort tot een doelgroep waarvoor de Vlaamse Regering een energiebeleidsovereenkomst definitief heeft goedgekeurd, die de afnemer niet heeft ondertekend of niet naleeft."},{"id":"e6","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4446943e673b5019ed2288f3","quote":"hybride lucht-waterwarmtepomp 1) tot en met 10 kW: 800 euro"},{"id":"e7","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4bd7238da36d2fdc080c179c","quote":"gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw"},{"id":"e8","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-47db456af5ceb687e608594b","quote":"gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw"},{"id":"e9","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4bd7238da36d2fdc080c179c","quote":"een premie van 5 euro per m2 voor door een aannemer nieuw geplaatste spouwmuurisolatie in een buitenmuur, op voorwaarde dat de gebruikte materialen, de plaatsingstechnieken en de plaatsers volledig voldoen aan de STS, vermeld in artikel 1, 1°, van het Koninklijk Besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties, voor de plaatsing van isolatie in spouwmuren;"},{"id":"e10","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4bd7238da36d2fdc080c179c","quote":"een premie van 30 euro per m2 voor door een aannemer nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 3 m2K/W bedraagt;"},{"id":"e11","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4bd7238da36d2fdc080c179c","quote":"een premie van 15 euro per m2 voor door een aannemer nieuw geplaatste isolatie aan de binnenkant van een buitenmuur, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt."},{"id":"e12","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4bd7238da36d2fdc080c179c","quote":"een premie van 6 euro per m2 voor door een aannemer nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt;"},{"id":"e13","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4bd7238da36d2fdc080c179c","quote":"een premie van 16 euro per m2 voor door een aannemer nieuw geplaatste oppervlakte beglazing, op voorwaarde dat de nieuw geplaatste beglazing een warmtedoorgangscoëfficiënt U van maximaal 1,0 W/m2K heeft."},{"id":"e14","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4bd7238da36d2fdc080c179c","quote":"op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 4,5 m2K/W bedraagt"},{"id":"e15","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4bd7238da36d2fdc080c179c","quote":"De uitgevoerde werkzaamheden moeten worden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden, of de isolatiematerialen moeten worden geplaatst door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid als vermeld in artikel 8.5.1, § 1, 8°"},{"id":"e16","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4bd7238da36d2fdc080c179c","quote":"Als de voormelde aannemer niet beschikt over het voormelde certificaat van bekwaamheid, moet de kwaliteitsvolle uitvoering gevalideerd worden"},{"id":"e17","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-3680731ae76994b8848db06e","quote":"De premies voor een thermisch zonnecollectorsysteem en een warmtepompboiler zijn niet cumuleerbaar met elkaar."},{"id":"e18","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-3680731ae76994b8848db06e","quote":"zijn alleen cumuleerbaar met elkaar als de plaatsing van de warmtepompboiler voorafgaat aan die van de warmtepomp."},{"id":"e19","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-3680731ae76994b8848db06e","quote":"kan enkel worden aangevraagd tot en met 31 december 2025."},{"id":"e20","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-47db456af5ceb687e608594b","quote":"een premie van 200 euro per m2 apertuuroppervlakte voor een door een aannemer nieuw geplaatst thermisch zonnecollectorsysteem voor de productie van sanitair warm water, beperkt tot 20.000 euro per geplaatste installatie;"},{"id":"e21","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-3680731ae76994b8848db06e","quote":"tot en met 2 kW 300 euro per geplaatste warmtepompboiler"},{"id":"e22","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-3680731ae76994b8848db06e","quote":"hoger dan 2 kW 300 euro + 60 euro * (vermogen-2) met een maximum van 3.780 euro per geplaatste warmtepompboiler"},{"id":"e23","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4bd7238da36d2fdc080c179c","quote":"De premies, vermeld in het eerste lid, worden telkens begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw."},{"id":"e24","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-3680731ae76994b8848db06e","quote":"De premies, vermeld in het eerste lid, worden telkens begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw."},{"id":"e25","sourceId":"flemish-energy-decree-2010","passageId":"p-d7f10e3f5ed7f7517edec9e2","versionId":"1536097","versionStart":"2026-01-01","quote":"De premies, vermeld in dit artikel, kunnen uiterlijk tot 28 februari 2026 worden aangevraagd."},{"id":"e26","sourceId":"flemish-energy-decree-2010","passageId":"p-3519dac65fe6aacaac2e171b","versionId":"1536098","versionStart":"2026-01-01","quote":"De premies, vermeld in dit artikel, kunnen uiterlijk tot 28 februari 2026 worden aangevraagd."},{"id":"e27","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"De volgende regelgevende teksten treden in werking op 1 juli 2022:"},{"id":"e28","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-1697e59ffd9b2af88223e8f9","quote":"blijven artikel 6.4.1 tot en met 6.4.1/9 van het Energiebesluit van 19 november 2010, in de lezing voorafgaand aan het vervangen of wijzigen ervan bij artikel 6 tot en met 23 van dit besluit, van toepassing op de premies die bij de elektriciteitsdistributienetbeheerders zijn aangevraagd vóór 1 juli 2022."},{"id":"e29","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-8486f8462bd69beb9967c27f","quote":"(1)<BVR 2022-05-20/19, art. 21, 002; Inwerkingtreding : 01-07-2022>"},{"id":"e30","sourceId":"flemish-energy-decree-2010","passageId":"p-6c7b806b5c9da7a25684c2b7","versionId":"1536097","versionStart":"2026-01-01","quote":"Aan de investeerder die een niet-commerciële instelling of coöperatieve vennootschap is en die daarvoor een aanvraag indient"},{"id":"e31","sourceId":"flemish-energy-decree-2010","passageId":"p-6c7b806b5c9da7a25684c2b7","versionId":"1536097","versionStart":"2026-01-01","quote":"voor zover men eigenaar is van het desbetreffende gebouw of er een zakelijk recht op gevestigd heeft en het gebouw bestemd is voor eigen gebruik"},{"id":"e32","sourceId":"flemish-energy-decree-2010","passageId":"p-6dcf9f3166849e51f554d76b","versionId":"1536098","versionStart":"2026-01-01","quote":"voor zover men eigenaar is van het desbetreffende gebouw of er een zakelijk recht op gevestigd heeft en het gebouw bestemd is voor eigen gebruik"},{"id":"e33","sourceId":"flemish-energy-decree-2010","passageId":"p-6c7b806b5c9da7a25684c2b7","versionId":"1536097","versionStart":"2026-01-01","quote":"premieaanvragen die vóór 1 juli 2025 zijn ingediend 30 euro per m2\npremieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 15 euro per m2"},{"id":"e34","sourceId":"flemish-energy-decree-2010","passageId":"p-6c7b806b5c9da7a25684c2b7","versionId":"1536097","versionStart":"2026-01-01","quote":"premieaanvragen die vóór 1 juli 2025 zijn ingediend 15 euro per m2"},{"id":"e35","sourceId":"flemish-energy-decree-2010","passageId":"p-6c7b806b5c9da7a25684c2b7","versionId":"1536097","versionStart":"2026-01-01","quote":"premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 10 euro per m2"},{"id":"e36","sourceId":"flemish-energy-decree-2010","passageId":"p-6dcf9f3166849e51f554d76b","versionId":"1536098","versionStart":"2026-01-01","quote":"1° een premie van 200 euro per m2 apertuuroppervlakte voor premieaanvragen die vóór 1 juli 2025 zijn ingediend"},{"id":"e37","sourceId":"flemish-energy-decree-2010","passageId":"p-99fe2fa32788d88b11a7d188","versionId":"1536098","versionStart":"2026-01-01","quote":"premieaanvragen die vanaf 1 juli 2022 zijn ingediend tot en met 2 kW 900 euro per geplaatste warmtepompboiler\nhoger dan 2 kW 900 euro + 180 euro * (vermogen-2) met een maximum van 11.340 euro per geplaatste warmtepompboiler"}],"actor":{"text":"The investor who applies for the premium, for works in existing buildings in the Flemish Region other than premium dwellings, residential buildings and collective residential buildings, or in buildings wholly or partly converted into them.","evidenceIds":["e1","e7","e8"]},"action":{"text":"Could receive, for an application filed by 28 February 2026 at the latest, premiums for contractor-installed insulation, glazing, solar collectors, heat pumps and heat-pump boilers. New applications are no longer possible.","evidenceIds":["e25","e26","e1","e2","e3","e4","e6"]},"conditions":[{"text":"Internal wall insulation (art. 6.4.1/5): supervision by an architect, or placement by a contractor whose manager or an employee holds the certificate of competence; if the contractor does not hold it, a person who does must validate the quality of the work.","evidenceIds":["e15","e16"]},{"text":"Solar-collector and heat-pump-boiler premiums cannot be combined. A premium for a geothermal or air-water heat pump and one for a heat-pump boiler can be combined only if the boiler is placed before the heat pump.","evidenceIds":["e17","e18"]},{"text":"The archived version from 1 January 2026 has narrower conditions than the 2022 wording: art. 6.4.1/5 (insulation and glazing) is only for an investor that is a non-commercial institution or a cooperative company, and both articles require that the investor owns the building or holds a real right on it and that the building is for its own use.","evidenceIds":["e30","e31","e32"]}],"exceptions":[{"text":"The premiums of art. 6.4.1/5/1, first paragraph, 1° to 3° (solar collectors, heat pumps, heat-pump boilers) are not granted to a customer in a target group with a finally approved energy policy agreement that it has not signed or does not respect. Art. 6.4.1/5 (insulation and glazing) has no such refusal in the 2022 wording.","evidenceIds":["e5"]}],"timing":[{"text":"The premiums of arts. 6.4.1/5 and 6.4.1/5/1 could be applied for until 28 February 2026 at the latest. The first 2022 wording gave 31 December 2025 for the heat-pump boiler.","evidenceIds":["e25","e26","e19"]},{"text":"The solar-collector premium was only for applications filed before 1 July 2025.","evidenceIds":["e36"]}],"quantities":[{"text":"Art. 6.4.1/5, per m²: roof or attic floor EUR 4 (Rd at least 4.5 m²K/W); cavity wall EUR 5 (materials, techniques and installers meet the technical specifications); outside of an external wall EUR 30, or EUR 15 for applications filed from 1 July 2025 (Rd at least 3); inside of an external wall EUR 15, or EUR 10 for applications filed from 1 July 2025 (at least 2); floor or cellar ceiling EUR 6 (at least 2); glazing EUR 16 (U at most 1.0 W/m²K).","evidenceIds":["e33","e34","e35","e2","e14","e9","e10","e11","e12","e13"]},{"text":"Art. 6.4.1/5/1: solar thermal collectors EUR 200 per m² of aperture, at most EUR 20,000 per installation, for applications filed before 1 July 2025; heat pumps by power; heat-pump boiler, for applications filed from 1 July 2022, EUR 900 up to 2 kW, above that EUR 900 + 180 x (power - 2), at most EUR 11,340. The decree of 4 February 2022 as first adopted gave EUR 300, EUR 300 + 60 x (power - 2) and at most EUR 3,780 for the boiler.","evidenceIds":["e20","e36","e37","e21","e22"]},{"text":"Each premium is capped at 40% of the eligible investment costs, excluding VAT.","evidenceIds":["e23","e24"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums and amending the Energy Decision of 19 November 2010 and the Decision Flemish Housing Code 2021 (Belgian Official Journal 6 May 2022, no. 2022020665), archived consolidated text updated to 20 June 2025 (SHA-256 45e5fcbe…).","This is a past rule: no application is possible after 28 February 2026. The decrees that changed the 2022 wording are not archived. According to the Codex Vlaanderen database (not archived, not verified) the limits on who can apply date from 1 July 2025 (decree of 23 May 2025, arts. 7 and 8).","The premium is requested by the investor or resident, not by the contractor; a construction company's role is to issue compliant invoices and certificates. Flie should not compute or claim premium eligibility for a client.","The power-based tables for heat pumps (p-47db456a, p-3680731a, p-4446943e, p-8486f846) were read but not transcribed. The increases for asbestos removal, the lower amounts for older final invoices, the doubling of the heat-pump premium in areas without a gas grid and the lower solar-collector ceiling for final invoices up to 30 June 2022 are in the cited articles but not stated here. Art. 21, which adds hybrid air-water heat pumps, was replaced by the decree of 20 May 2022; the amendment note gives 1 July 2022 for that change, while art. 50 of the 2022 decree leaves the start of art. 21 to the minister, whose decision is not archived.","The amounts per power band for heat pumps in the later version also depend on the date of the application (up to 30 June 2025, or from 1 July 2025 to 28 February 2026) and are not stated here.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-single-desk-premiums-decree-2022-02-04 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the refusal under an energy policy agreement is limited to art. 6.4.1/5/1, and the thermal values, amounts and the 40% cap are stated."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e27","e29"],"note":"Art. 50 of the decree of 4 February 2022, for arts. 19 and 20. Art. 21 (hybrid heat pumps) has its own start, see the limitations."},"applicationUntil":{"status":"KNOWN","value":"2026-03-01","evidenceIds":["e25","e26"],"note":"Exclusive, by date of application: 28 February 2026 is the last day for an application."},"transitional":[{"text":"Premiums applied for with the electricity distribution system operators before 1 July 2022 stay under the older wording (art. 46 of the 2022 decree).","evidenceIds":["e28"]}],"verifiedOn":"2026-12-24"}}
```

## lk-c14d8b30-381e-47d6-9d09-a06f6dbc7891

- inputSha256: `dad99bff26791b7cf8fde9de157d8003f2cda239e3ad8ae5222efbcb9ee740dc`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-70e757faf10642c9b880ccfb (context), gazette-1999-05-21-works-signalling-annexes/p-74e9eca71d87a283a22c3ade (cited), gazette-1999-05-21-works-signalling-annexes/p-a5af106413a10011a784f2ca (cited), gazette-1999-05-21-works-signalling-annexes/p-2370dc931f62dac1d304ba39 (context), walloon-worksite-signalling-decree-2020/p-2b557b142f8cfaa1ada797d5 (context), walloon-worksite-signalling-decree-2020/p-f70259084ced33af36e87607 (cited), walloon-worksite-signalling-decree-2020/p-70e9d5bce4b787b270be14a3 (cited), walloon-worksite-signalling-decree-2020/p-dd0a394e64a459594b089656 (context), road-works-signalling-ministerial-decree-1999/p-453252e6a5562c611f3f53e4 (context), road-works-signalling-ministerial-decree-1999/p-a5189d61b69a91c56a96fb0a (cited), road-works-signalling-ministerial-decree-1999/p-d0d4966b031a62883b1dc4cb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c14d8b30-381e-47d6-9d09-a06f6dbc7891","kind":"obligation","title":"Ministerial decree of 7 May 1999 on signalling works, art. 1.5 (Gazette 21 May 1999; repealed for the Walloon Region from 1 March 2021, save the transitional rule of art. 73 of the Walloon government decree of 16 December 2020): road signs, signalling material and the yellow-on-black panels with the name and telephone number of the person responsible for the signalling are removed as soon as the works end; outside working hours (evenings, weekends, interruptions) signs no longer needed are effectively covered or removed","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-74e9eca71d87a283a22c3ade","quote":"1.5.1. La signalisation routière est, conformément aux dispositions de"},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-74e9eca71d87a283a22c3ade","quote":"routière, enlevée dès que les travaux sont terminés. Il en est de même"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-74e9eca71d87a283a22c3ade","quote":"du matériel de signalisation et des panneaux indiquant en jaune sur"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-74e9eca71d87a283a22c3ade","quote":"fond noir, le nom du responsable de la signalisation et son numéro de"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-a5af106413a10011a784f2ca","quote":"1.5.2. En dehors des heures de travail, notamment le soir ainsi que"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-a5af106413a10011a784f2ca","quote":"pendant les week-ends et chaque fois que les travaux sont interrompus"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-a5af106413a10011a784f2ca","quote":"sont masqués efficacement ou enlevés."},{"id":"e8","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-f70259084ced33af36e87607","quote":"Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven."},{"id":"e9","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Dit besluit treedt in werking op 1 maart 2021."},{"id":"e10","sourceId":"walloon-worksite-signalling-decree-2020","passageId":"p-70e9d5bce4b787b270be14a3","quote":"Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999"},{"id":"e11","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-a5189d61b69a91c56a96fb0a","quote":"Dit besluit treedt in werking de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad"}],"actor":{"text":"Whoever signals works on the public road under the decree.","evidenceIds":["e1"]},"action":{"text":"Remove the road signs, the signalling material and the panels showing the responsible person's name and telephone number as soon as the works are finished, in line with art. 78.1.2 of the Road Code.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Outside working hours, in particular in the evening, at weekends and whenever the works are interrupted for a period, signs that are no longer needed are effectively covered or removed.","evidenceIds":["e5","e6","e7"]},{"text":"Territorial scope: the Walloon government decree of 16 December 2020 repeals this ministerial decree (art. 72) from 1 March 2021 (art. 73, first paragraph). In the Walloon Region the decree applies from that date only under art. 73, second paragraph: for authorisations issued before 1 March 2021 under art. 78.1.1 of the Road Code or art. 10, § 2, of the decree of 19 December 2007, the signalling of works other than category 1 works may still be placed under this ministerial decree. Force in the Flemish and Brussels-Capital Regions on the current date was not verified.","evidenceIds":["e8","e9","e10"]}],"timing":[{"text":"Removal is due as soon as the works are finished.","evidenceIds":["e2"]},{"text":"The decree started on the first day of the second month after its publication in the Official Gazette (art. 13).","evidenceIds":["e11"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The Justel consolidation of the ministerial decree of 7 May 1999 (road-works-signalling-ministerial-decree-1999, text updated to 11 February 2021) shows the same wording with no later amendment, entry into force on 1 July 1999 and a repeal for the Walloon Region from 1 March 2021 (Walloon government decree of 16 December 2020, art. 72). Per the regulatory register, art. 55 of the Flemish traffic regulation of 19 July 2024 takes the place of art. 78 of the 1975 Road Code from 1 June 2027 and whether this ministerial decree survives in Flanders is unknown; no Brussels replacement is saved. Force in each region on 9 December 2026 was not verified.","Annexes 1 to 4 (additional panels, beacons, signalling devices and the barrier) are drawings that the text extraction does not capture; the types they define (for example type I or II of annex 2) must be read in the original images.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","For Flie: a site record could carry, as the company's own entries, the works category, the signalling authorisation and the name and telephone number shown on the signalling panel; Flie should not decide the category, the distances or whether the signalling is sufficient, and the authorisation of the mayor or road authority may require more.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-03-01","evidenceIds":["e9"],"note":"Start of the current territorial scope (outside the Walloon Region, apart from its transitional rule). The rule itself is older: under art. 13 the decree started on the first day of the second month after its publication on 21 May 1999, so on 1 July 1999, then also for the Walloon Region."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for the Flemish and Brussels-Capital Regions in the archived text, but force there was not verified. For the Walloon Region the decree was repealed on 1 March 2021, see transitional."},"transitional":[{"text":"In the Walloon Region, works other than category 1 works under an authorisation issued before 1 March 2021 may still be signalled under this decree (art. 73, second paragraph).","evidenceIds":["e10"]}],"verifiedOn":"2026-12-24"}}
```

## lk-d5be8197-d119-47c3-808e-26db50d52306

- inputSha256: `d0fccb8b543c98a2e0b792b8bfe0385b26e80a8f4cfd41e9243ffb1b0dc5b88c`
- dependencyDigests: `{}`
- passages: walloon-site-coordination-rules-decree-2015-07-16-fr/p-8c227cd993e19da0f7f88ef0 (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-4512485660bc6b50207616e9 (cited), walloon-site-coordination-rules-decree-2015-07-16-fr/p-6f0c8a846c84e9cf8cdabca2 (context), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-575e5bf718643e96490ce487 (context), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-fa867ac09b0eff01b7bdcb26 (cited), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-a4fba1bf2dbbafc290cc4ff4 (context), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-fd2c725de6874b9f127dcdf2 (context), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-f5e93e3edf4f8decacf87531 (cited), walloon-site-coordination-rules-decree-2015-07-16-gazette/p-1c4dd16276ced2c0bd4a820b (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-2bc894f3cfd2e49679c40cce (context), walloon-site-coordination-rules-decree-2015-07-16-fr/p-af73e24a693b5eb3329ab0d6 (cited), walloon-site-coordination-rules-decree-2015-07-16-fr/p-3f06103c571171dc37819845 (context), walloon-road-works-decree-2009/p-89208988b16d8950fd78edf8 (context), walloon-road-works-decree-2009/p-8f9f870319e59c0e550e4485 (cited), walloon-road-works-decree-2009/p-35a18e2094a3fd0213a50868 (cited), walloon-road-works-decree-2009/p-2dea38022a6c79513532be44 (context), walloon-road-works-decree-2009/p-fb9ebfdd854912efccdaada2 (context), walloon-road-works-decree-2009/p-a63abf4eb48dedac3c1ec60a (cited), walloon-road-works-decree-2009/p-287b1870deec34dc12ea2c8e (context), walloon-road-works-decree-2009/p-40e96fd45bc9b0f656a38d99 (context), walloon-road-works-decree-2009/p-141e0df94b7c6c6b0fa4d4c0 (cited), walloon-road-works-decree-2009/p-0620ab8c13c49fc2b51e1d28 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d5be8197-d119-47c3-808e-26db50d52306","kind":"obligation","title":"Walloon site-execution authorisation decision (grant, partial grant or refusal) contains at least the application information, the guarantee amount absent another agreed form, and the conditions of grant (technical regulation of 20 March 2015, art. 11)","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-4512485660bc6b50207616e9","quote":"La décision d'autorisation, d'autorisation partielle ou de refus d'exécution de chantier prise sur la demande d'autorisation visée à l'article 23 du décret comprend au minimum:"},{"id":"e2","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-4512485660bc6b50207616e9","quote":"les informations et les documents visés selon le cas à l'article 8 ou 9 du présent règlement"},{"id":"e3","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-4512485660bc6b50207616e9","quote":"le montant de la garantie qui doit être constituée pour répondre au prescrit de l'article 29 du décret"},{"id":"e4","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-4512485660bc6b50207616e9","quote":"les conditions d'octroi de l'autorisation."},{"id":"e5","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-gazette","passageId":"p-fa867ac09b0eff01b7bdcb26","quote":"3o les conditions d’octroi de l’autorisation."},{"id":"e6","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-gazette","passageId":"p-f5e93e3edf4f8decacf87531","quote":"3o de toekenningsvoorwaarden van de machtiging."},{"id":"e7","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-4512485660bc6b50207616e9","quote":"à défaut d'accord entre le ou les gestionnaires et le bénéficiaire de l'autorisation d'exécution de chantier sur une autre forme de constitution"},{"id":"e8","sourceId":"walloon-site-coordination-rules-decree-2015-07-16-fr","passageId":"p-af73e24a693b5eb3329ab0d6","quote":"En vigueur du 12/09/2015 au ..."},{"id":"e9","sourceId":"walloon-road-works-decree-2009","passageId":"p-8f9f870319e59c0e550e4485","quote":"la décision du gestionnaire octroyant ou refusant l'autorisation d'exécution de chantier est notifiée par envoi au coordinateur-pilote, au demandeur de coordination ou au maître d'ouvrage visé à l'article 17"},{"id":"e10","sourceId":"walloon-road-works-decree-2009","passageId":"p-8f9f870319e59c0e550e4485","quote":"Le gestionnaire peut également octroyer une autorisation partielle d'exécution de chantier."},{"id":"e11","sourceId":"walloon-road-works-decree-2009","passageId":"p-35a18e2094a3fd0213a50868","quote":"Cet article entrera en vigueur le 1er décembre 2017 (voyez l'article 52, al. 3 )."},{"id":"e12","sourceId":"walloon-road-works-decree-2009","passageId":"p-a63abf4eb48dedac3c1ec60a","quote":"personne qui entend effectuer les travaux et a introduit, seule ou par l'intermédiaire d'un coordinateur-pilote, et obtenu une autorisation d'exécution de chantier"},{"id":"e13","sourceId":"walloon-road-works-decree-2009","passageId":"p-141e0df94b7c6c6b0fa4d4c0","quote":"Les articles 12 à 25, 29 à 42, 45 à 49, 2° et 50 à 51 entrent en vigueurle 1er avril 2018 (Décrets du 21 décembre 2016 et 30 novembre 2017)"}],"actor":{"text":"The road or waterway manager (gestionnaire), who decides on an application for authorisation to execute a site and has the decision notified to the coordinator-pilot, the coordination requester or the client (decree of 30 April 2009, art. 23, § 1).","evidenceIds":["e1","e9","e10"]},"action":{"text":"Include in the decision at least: (1) the information and documents of the common (art. 8) or simplified (art. 9) application dossier; (2) unless the road or waterway manager(s) and the beneficiary agreed another form, the amount of the guarantee to be constituted under art. 29 of the decree; (3) the conditions on which the authorisation is granted.","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"The guarantee amount is stated only where the manager(s) and the beneficiary of the site-execution authorisation have not agreed another form of constitution.","evidenceIds":["e7"]},{"text":"The beneficiary of the authorisation is the person who intends to carry out the works and who applied for and obtained the authorisation, alone or through a coordinator-pilot (decree art. 1, 12°).","evidenceIds":["e12"]}],"timing":[{"text":"Wallex shows the decree approving the regulation in force from 12 September 2015, with no end date.","evidenceIds":["e8"]},{"text":"Arts. 23 (the decision) and 29 (the guarantee) of the decree of 30 April 2009 apply from 1 April 2018 (art. 52, as changed by the decrees of 21 December 2016 and 30 November 2017). The note under art. 23 in the Wallex copy, which still gives 1 December 2017, is outdated.","evidenceIds":["e13","e11"]}],"limitations":["Read in the Wallex French text of the Walloon government decree of 16 July 2015 approving the technical regulation of 20 March 2015 of the Site Coordination Commission (LEGISLATION; Wallex shows it in force from 12 September 2015) and in the Belgian Official Gazette of 2 September 2015 (SECONDARY extraction with the French, German and Dutch versions). The decree of 30 April 2009 on the information, coordination and organisation of sites under, on or above roads and watercourses, to which every article refers, is archived as walloon-road-works-decree-2009 (Wallex French consolidation, shown in force from 1 January 2021); its arts. 1, 8, 16, 17, 23 and 29 were read in a second reading on 9 December 2026, the rest was not. Later amendments and force on 8 December 2026 were not verified. The gazette OCR renders the euro sign as 'S'.","Relevance to Flie: a company holding a Walloon site-execution authorisation could record its conditions and guarantee amount with the site. Under art. 1, 12° of the decree the beneficiary is the person who intends to carry out the works and who applied for and obtained the authorisation, alone or through a coordinator-pilot; a contractor working for a cable or pipe manager or another client is the beneficiary only if it holds the authorisation itself, which depends on the facts of each site.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-04-01","evidenceIds":["e13","e8"],"note":"Latest start of the parts: arts. 23 and 29 of the decree of 30 April 2009 enter into force on 1 April 2018 (art. 52). The technical regulation itself is shown in force from 12 September 2015."},"applicationUntil":{"status":"OPEN_ENDED","note":"Wallex shows no end date for the regulation; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e3d873a3-be88-40e7-87d6-2767c21e8eca

- inputSha256: `138197eb50a9ffef4fc10850689839b0ce2e54db30e55cd29030c37f7cc64f03`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-9e58fda7c7ea67a2b47893ea (context), flemish-single-desk-premiums-decree-2022-02-04/p-5aac8428acc08e5870de7092 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-3cf81c80075861fa8b37649b (context), flemish-single-desk-premiums-decree-2022-02-04/p-5dee4fb58c51edc71683b352 (context), flemish-single-desk-premiums-decree-2022-02-04/p-e8e046a2d64c8cee7989f67d (cited), flemish-single-desk-premiums-decree-2022-02-04/p-fc021088388a47010cf84a45 (context), flemish-energy-decree-2010/p-9dd578607033d0c805071eff (context), flemish-energy-decree-2010/p-09cbbac20817ce33b3c1fb25 (cited), flemish-energy-decree-2010/p-f8e4c49a6ceae211c344beb7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e3d873a3-be88-40e7-87d6-2767c21e8eca","kind":"financial","title":"Historical (ended): Flemish single-desk premiums decree of 4 February 2022, art. 12 (Energy Decision art. 6.4.1/1/2 in its 2022 wording): declining premium for a rooftop PV installation up to 10 kVA placed by a contractor and put into service from 2021 to 2023, requested within three months, so by 31 March 2024 at the latest; the 2024 amounts of the 2022 text are no longer in the later version","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-5aac8428acc08e5870de7092","quote":"wordt door de elektriciteitsdistributienetbeheerder een premie verleend voor een door een aannemer nieuwe op een dak geplaatste fotovoltaïsche installatie met een maximaal AC-vermogen van de omvormer van 10 kVA volgens de volgende criteria:"},{"id":"e2","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-5aac8428acc08e5870de7092","quote":"Aan de investeerder die daarvoor een aanvraag indient"},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-5aac8428acc08e5870de7092","quote":"kan alleen worden toegekend als voldaan is aan een van de volgende voorwaarden:"},{"id":"e4","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-5aac8428acc08e5870de7092","quote":"1° het gebouw is aangesloten op het elektriciteitsdistributienet vóór 1 januari 2014;"},{"id":"e5","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-5aac8428acc08e5870de7092","quote":"2° de omgevingsvergunning voor stedenbouwkundige handelingen is meer dan vijf jaar geleden verleend en het gebouw voldoet, als dat van toepassing is, aan de EPB-eisen die erop van toepassing zijn, en de EPB-aangifte is ingediend binnen de termijn, vermeld in artikel 11.1.8, § 1, tweede lid, van het Energiedecreet van 8 mei 2009."},{"id":"e6","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-5aac8428acc08e5870de7092","quote":"Per gebouw kan maar één premie voor een fotovoltaïsche installatie worden toegekend, op voorwaarde dat achter het aansluitingspunt in kwestie nog geen andere fotovoltaïsche installatie in dienst is gesteld, met uitzondering van het geval van een eigendomsoverdracht waarbij voorafgaand aan de eigendomsoverdracht de installatie is verwijderd."},{"id":"e7","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-5aac8428acc08e5870de7092","quote":"De fotovoltaïsche installatie mag gedurende een periode van minstens vijftien jaar na de indienstname niet worden verplaatst naar een ander perceel."},{"id":"e8","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-5aac8428acc08e5870de7092","quote":"De premie kan alleen worden toegekend als er binnen de termijn, vermeld in artikel 3.1.52, § 1, vijfde lid, op het toegangspunt een digitale meter is geplaatst."},{"id":"e9","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-5aac8428acc08e5870de7092","quote":"De premie wordt op straffe van onontvankelijkheid aangevraagd samen met de aanmelding van de fotovoltaïsche installatie bij de elektriciteitsdistributienetbeheerder binnen uiterlijk drie maanden na de indienstname van de fotovoltaïsche installatie."},{"id":"e10","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-5aac8428acc08e5870de7092","quote":"1/1/2021-31/12/2022 300 euro vermenigvuldigd met het geïnstalleerde vermogen van de geplaatste zonnepanelen, uitgedrukt in kilowattpiek voor de eerste 4 kilowattpiek, en 150 euro vermenigvuldigd met het extra geïnstalleerde vermogen van de geplaatste zonnepanelen bovenop de eerste 4 kilowattpiek."},{"id":"e11","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-5aac8428acc08e5870de7092","quote":"1/1/2023-31/12/2023 150 euro vermenigvuldigd met het geïnstalleerde vermogen van de geplaatste zonnepanelen, uitgedrukt in kilowattpiek voor de eerste 4 kilowattpiek, en 75 euro vermenigvuldigd met het extra geïnstalleerde vermogen van de geplaatste zonnepanelen bovenop de eerste 4 kilowattpiek."},{"id":"e12","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-5aac8428acc08e5870de7092","quote":"1/1/2024-31/12/2024 75 euro vermenigvuldigd met het geïnstalleerde vermogen"},{"id":"e13","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-5aac8428acc08e5870de7092","quote":"De datum van de indienstname van de fotovoltaïsche installatie bepaalt de premiebedragen en de premievoorwaarden die van toepassing zijn."},{"id":"e14","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-5aac8428acc08e5870de7092","quote":"kan alleen worden uitbetaald voor investeringen met eindfactuur vanaf 2021 en voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum."},{"id":"e15","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-5aac8428acc08e5870de7092","quote":"1/1/2024-31/12/2024 75 euro vermenigvuldigd met het geïnstalleerde vermogen van de geplaatste zonnepanelen, uitgedrukt in kilowattpiek voor de eerste 4 kilowattpiek, en 37,50 euro vermenigvuldigd met het extra geïnstalleerde vermogen van de geplaatste zonnepanelen bovenop de eerste 4 kilowattpiek. Dat extra vermogen komt in aanmerking tot maximaal 2 kilowattpiek extra vermogen van de geplaatste zonnepanelen."},{"id":"e16","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-5aac8428acc08e5870de7092","quote":"is begrensd tot 40% van de investeringskosten, exclusief btw, vermeld op de betreffende facturen."},{"id":"e17","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"De volgende regelgevende teksten treden in werking op 1 juli 2022:"},{"id":"e18","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"2° dit besluit, met uitzondering van de artikelen 11 en 21, die in werking treden op een datum die de minister, bevoegd voor de Energie, vaststelt"},{"id":"e19","sourceId":"flemish-energy-decree-2010","passageId":"p-09cbbac20817ce33b3c1fb25","versionId":"1508095","versionStart":"2025-01-01","quote":"1/1/2023-31/12/2023 150 euro vermenigvuldigd met het geïnstalleerde vermogen van de geplaatste zonnepanelen, uitgedrukt in kilowattpiek voor de eerste 4 kilowattpiek, en 75 euro vermenigvuldigd met het extra geïnstalleerde vermogen van de geplaatste zonnepanelen bovenop de eerste 4 kilowattpiek. Dat extra vermogen komt in aanmerking tot maximaal 2 kilowattpiek extra vermogen van de geplaatste zonnepanelen.\nPer gebouw kan maar één premie"},{"id":"e20","sourceId":"flemish-energy-decree-2010","passageId":"p-09cbbac20817ce33b3c1fb25","versionId":"1508095","versionStart":"2025-01-01","quote":"binnen uiterlijk drie maanden na de indienstname van de fotovoltaïsche installatie."}],"actor":{"text":"The investor who applies for the premium.","evidenceIds":["e1"]},"action":{"text":"Historical: could receive from the electricity distribution system operator a premium for a new rooftop photovoltaic installation placed by a contractor, with a maximum inverter AC power of 10 kVA, put into service by 31 December 2023 at the latest. No new application is possible.","evidenceIds":["e2","e1","e19","e20"]},"conditions":[{"text":"The building was connected to the electricity distribution grid before 1 January 2014, or its planning permit was granted more than five years ago, it meets the EPB requirements that apply to it and the EPB declaration was filed in time.","evidenceIds":["e3","e4","e5"]},{"text":"Only one such premium per building, and no other photovoltaic installation may already be in service behind the connection point, except after a transfer of ownership before which the installation was removed. The installation may not be moved to another plot for at least fifteen years after it was put into service.","evidenceIds":["e6","e7"]},{"text":"A digital meter must be placed at the access point within the regulatory period.","evidenceIds":["e8"]}],"timing":[{"text":"The premium is requested, on pain of inadmissibility, together with the registration of the installation, at the latest three months after it was put into service.","evidenceIds":["e9"]},{"text":"Put into service from 1 January 2021 to 31 December 2023; the date of commissioning decides which amount applies. The 2022 text also had a row for 2024, but the archived version from 1 January 2025 ends with the row for 2023.","evidenceIds":["e10","e11","e12","e13","e19"]},{"text":"Paid only for final invoices from 2021 and invoices dated in the 24 months before the application date.","evidenceIds":["e14"]}],"quantities":[{"text":"Per kilowatt-peak for the first 4 kWp, and for at most 2 kWp more: EUR 300 and 150 (2021 and 2022), EUR 150 and 75 (2023). The amounts for 2024 in the 2022 text (EUR 75 and 37.50) are not in the archived version from 1 January 2025 and must not be used.","evidenceIds":["e10","e11","e15","e19"]},{"text":"Capped at 40% of the investment costs, excluding VAT, on the invoices concerned.","evidenceIds":["e16"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums and amending the Energy Decision of 19 November 2010 and the Decision Flemish Housing Code 2021 (Belgian Official Journal 6 May 2022, no. 2022020665), archived consolidated text updated to 20 June 2025 (SHA-256 45e5fcbe…).","Most articles of this decree replace or insert articles of the Energy Decision of 19 November 2010 or the Decision Flemish Housing Code 2021 as they read in 2022; the current consolidated versions of those decisions were not read when this proposition was written (a later limitation records what they say now), so the amounts, dates and conditions may since have been changed, closed or replaced (for example by the later 'Mijn VerbouwPremie' rules). Treat this as the 2022 wording, not as the rule in force today.","The premium is requested by the investor or resident, not by the contractor; a construction company's role is to issue compliant invoices and certificates. Flie should not compute or claim premium eligibility for a client.","Checked on 24 December 2026: in the Energy Decision as archived (flemish-energy-decree-2010), art. 6.4.1/1/2 (version from 1 January 2025) lists the premium only for installations put into service in 2021-2022 and in 2023. The archive does not show when the 2024 row was removed. The Codex Vlaanderen open data, read on 24 December 2026 but not archived, shows a version from 1 January 2024 to 31 December 2024 that already lacks the row, so the 2024 amounts were apparently never applicable.","Split on 23 December 2026 from lk-64e1ed08-c35a-472c-8d89-ee43384e5269; this record states only rooftop photovoltaic installations (art. 12; art. 6.4.1/1/2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-64e1ed08-c35a-472c-8d89-ee43384e5269","evidenceIds":["e2"],"note":"Atomic successor: rooftop photovoltaic installations (art. 12; art. 6.4.1/1/2)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e17","e18"],"note":"Art. 50: the decree, art. 12 included, enters into force on 1 July 2022. The amounts are set by commissioning date and go back to installations put into service from 1 January 2021; the earlier wording for them is not archived."},"applicationUntil":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e19","e20"],"note":"Exclusive. The last row in the archived version from 1 January 2025 covers installations put into service up to 31 December 2023, and the premium had to be requested within three months, so by 31 March 2024. If the 2024 row of the 2022 text had been kept, the last day would have been 31 March 2025; the scheme has ended in either reading."},"verifiedOn":"2026-12-24"}}
```

## lk-f39dc062-7985-4a65-a7cc-996deb7dba32

- inputSha256: `8a62c443755cbaa1da649ecb9f8cf85b299860b657b66d8f52063d99ee86b82f`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-cc23b236af57a823fe9719cf (cited), flemish-single-desk-premiums-decree-2022-02-04/p-b9f89c9caa5b345f15343c62 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-943a2bba2938a33e38c762f1 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-e2f10d36345a7cc5ce3a3e76 (context), flemish-single-desk-premiums-decree-2022-02-04/p-83be7406a5bafaf5da70f3f8 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-686931ac24f2021a5a9fbb07 (context), flemish-single-desk-premiums-decree-2022-02-04/p-8b259058bd8e2633b64e132d (context), flemish-single-desk-premiums-decree-2022-02-04/p-cb2bae041fa8eaa6e93c98cb (cited), flemish-single-desk-premiums-decree-2022-02-04/p-a6e4e8436e6a0b53544fae7a (context), flemish-single-desk-premiums-decree-2022-02-04/p-390beb26f6bfa4fa60dacc19 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-c4f54c41d235926833206d26 (context), flemish-single-desk-premiums-decree-2022-02-04/p-60b2d7bfbff649d14f7b6335 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-ba68005486b43a8eaf006501 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-586abb6fa09fb7bacff7b102 (context), flemish-single-desk-premiums-decree-2022-02-04/p-f3e08199b064c493c14a985c (context), flemish-single-desk-premiums-decree-2022-02-04/p-beb8fda34192335c696937d3 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-2d36aae1d3b1833bc9cc9c09 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-7c0f13ec731bff7cf4f7f632 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-a89bbfcb79e3d0b6bcf5d960 (context), flemish-single-desk-premiums-decree-2022-02-04/p-f0bc3c712334a46fd49ce976 (context), flemish-single-desk-premiums-decree-2022-02-04/p-a9d892de7c95782975b278f4 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-5dee4fb58c51edc71683b352 (context), flemish-single-desk-premiums-decree-2022-02-04/p-e8e046a2d64c8cee7989f67d (cited), flemish-single-desk-premiums-decree-2022-02-04/p-fc021088388a47010cf84a45 (context), flemish-housing-code-government-decree-2021/p-f55f8f05f4b3dc44d80915cf (context), flemish-housing-code-government-decree-2021/p-06b96f6f112cc5194a622f67 (cited), flemish-housing-code-government-decree-2021/p-868159875e95c5a03d70a8ec (context), flemish-housing-code-government-decree-2021/p-c55b9d9fcc004167f51b3c87 (context), flemish-housing-code-government-decree-2021/p-1dead1df2975673193cba4d0 (cited), flemish-housing-code-government-decree-2021/p-ea8475f82e7225f793621610 (context), flemish-housing-code-government-decree-2021/p-e1129a990aaf95c3582fc549 (context), flemish-housing-code-government-decree-2021/p-b0fc5d43d00c7b7d45d39a2e (cited), flemish-housing-code-government-decree-2021/p-cdfec301d5909e7120e3380a (context), flemish-housing-code-government-decree-2021/p-6bd16e53a7ef76b59c53ff96 (context), flemish-housing-code-government-decree-2021/p-9f221693726ca0ee2ecfbe0e (cited), flemish-housing-code-government-decree-2021/p-fb0a392ad11f1612f02ff194 (context), flemish-housing-code-government-decree-2021/p-73cea6099c65273d8e6d19a3 (context), flemish-housing-code-government-decree-2021/p-8388591caba5324b18fcc817 (cited), flemish-housing-code-government-decree-2021/p-958369cc018e775a8cad27fb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f39dc062-7985-4a65-a7cc-996deb7dba32","kind":"financial","title":"Historical rule, for applications filed from 1 July 2022 to 30 June 2025: Flemish single-desk premiums decree of 4 February 2022, art. 36 (Decision Flemish Housing Code 2021 arts. 5.186-5.191 as replaced in 2022, renovation allowance): the allowance was requested after the works through the single desk, for an exhaustive list of work categories (roof, exterior walls and others); it was calculated on invoices in the applicant's name not older than two years before the request, for works by a contractor invoicing under VAT Royal Decree no. 1 (or materials the applicant placed himself for some categories); the eligible amount was at least 1000 euro excluding VAT per category with category ceilings, and the allowance was 35% or 50% for requests before 1 January 2025 and 25% or 35% for requests from 1 January to 30 June 2025","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-b9f89c9caa5b345f15343c62","quote":"De aanvraag van de tegemoetkoming wordt ingediend na de uitvoering van de werkzaamheden"},{"id":"e2","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-83be7406a5bafaf5da70f3f8","quote":"De werkzaamheden die in aanmerking komen voor een premie, worden hierna limitatief opgesomd in de volgende categorie"},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-943a2bba2938a33e38c762f1","quote":"die niet dateren van meer dan twee jaar voor de aanvraagdatum, noch van na de aanvraagdatum."},{"id":"e4","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-943a2bba2938a33e38c762f1","quote":"werkzaamheden die uitgevoerd zijn door een aannemer die daarvoor facturen afgeeft conform het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde"},{"id":"e5","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-cb2bae041fa8eaa6e93c98cb","quote":"Het in aanmerking te nemen investeringsbedrag is de kostprijs van de werken, exclusief btw, zoals vermeld op de facturen, vermeld in artikel 5.191, § 1 en bedraagt minstens 1.000 euro, exclusief btw, per categorie van werkzaamheden"},{"id":"e6","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-943a2bba2938a33e38c762f1","quote":"wordt het bedrag van de tegemoetkoming naargelang het geval vastgesteld op 25% of 35% van het in aanmerking te nemen investeringsbedrag"},{"id":"e7","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-390beb26f6bfa4fa60dacc19","quote":"voor de aanvragen die worden ingediend voor 1 januari [2 2025]2:"},{"id":"e8","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-cb2bae041fa8eaa6e93c98cb","quote":"De werkzaamheden moeten worden uitgevoerd conform de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 en het Energiedecreet van 8 mei 2009. Het agentschap kan een onderzoek ter plaatse instellen"},{"id":"e9","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-cb2bae041fa8eaa6e93c98cb","quote":"De conformiteit van de installatie met het Algemeen Reglement op de Elektrische Installaties moet aangetoond worden met een attest van een erkend keuringsorgaan dat dateert van na de uitgevoerde werken en voor de aanvraagdatum;"},{"id":"e10","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-cc23b236af57a823fe9719cf","quote":"moet minstens 15 jaar oud zijn op de aanvraagdatum en ligt in het Vlaamse Gewest."},{"id":"e11","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-ba68005486b43a8eaf006501","quote":"aanvraagdatum: de datum van de digitale indiening van het aanvraagformulier bij het unieke loket;"},{"id":"e12","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-60b2d7bfbff649d14f7b6335","quote":"Tegemoetkoming voor te renoveren of te verbeteren bestaande woning of voor te realiseren nieuwe woning"},{"id":"e13","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-2d36aae1d3b1833bc9cc9c09","quote":"de aankoop van materialen of uitrustingsgoederen die door de aanvrager onder begeleiding van een aannemer of begeleidingsfirma worden verwerkt of geplaatst"},{"id":"e14","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-2d36aae1d3b1833bc9cc9c09","quote":"De voorgelegde facturen moeten melding maken van de begeleiding."},{"id":"e15","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-7c0f13ec731bff7cf4f7f632","quote":"voor zover de aanvraag voor de tegemoetkoming voor deze werkzaamheden wordt ingediend uiterlijk op 30 juni 2026."},{"id":"e16","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-a9d892de7c95782975b278f4","quote":"kan gedurende vijf jaar te rekenen vanaf de aanvraagdatum geen aanvraag doen voor diezelfde categorie van werken voor diezelfde premiewoning conform dit hoofdstuk."},{"id":"e17","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-beb8fda34192335c696937d3","quote":"gascondensatieketels: de plaatsing van een gascondensatieketel met Europees productlabel A of beter ter vervanging van een ouder verwarmingssysteem."},{"id":"e18","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-7c0f13ec731bff7cf4f7f632","quote":"Enkel de bewoners van wie het inkomen voldoet aan de inkomensgrenzen, vermeld in artikel 5.187, derde lid, en verhuurders komen in aanmerking voor een tegemoetkoming voor de categorie van werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 7"},{"id":"e19","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-a9d892de7c95782975b278f4","quote":"De bewoner of verhuurder die een aanvraag indient na de dag van bekendmaking van dit besluit in het Belgisch Staatsblad en voor 1 juli 2022"},{"id":"e20","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-cc23b236af57a823fe9719cf","quote":"Een herbouw, vermeld in artikel 1.1.1, 47/2°, van het Energiebesluit van 19 november 2010, komt niet in aanmerking voor een tegemoetkoming volgens dit hoofdstuk."},{"id":"e21","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-cc23b236af57a823fe9719cf","quote":"Voor de werkzaamheden, vermeld in paragraaf 2, eerste lid, 1°, 2° en 4°, die worden uitgevoerd in een appartementsgebouw, kan de bewoner geen tegemoetkoming aanvragen volgens dit hoofdstuk."},{"id":"e22","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"De volgende regelgevende teksten treden in werking op 1 juli 2022:"},{"id":"e23","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"(NOTA : Inwerkingtreding van artikel 37 ; 38 ; 39 ; 40 ; 41 ; 42 ; 49 vastgesteld op 01-07-2022 door MB 2022-06-28/02, art. 10)"},{"id":"e24","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-06b96f6f112cc5194a622f67","versionId":"1527425","versionStart":"2025-07-01","quote":"De bewoner of verhuurder die een tegemoetkoming heeft ontvangen conform de bepalingen van dit hoofdstuk, zoals van kracht voor 1 juli 2025, kan gedurende vijf jaar te rekenen vanaf de aanvraagdatum geen aanvraag doen voor diezelfde categorie van werken voor diezelfde premiewoning conform dit hoofdstuk."},{"id":"e25","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-1dead1df2975673193cba4d0","versionId":"1527418","versionStart":"2025-07-01","quote":"Alleen aanvragers waarvan het inkomen voldoet aan de voorwaarden van inkomenscategorie 3 en 4, vermeld in het tweede lid, komen in aanmerking voor een tegemoetkoming conform dit hoofdstuk."},{"id":"e26","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-b0fc5d43d00c7b7d45d39a2e","versionId":"1536102","versionStart":"2026-01-01","quote":"vastgesteld op 50% of 35% van het in aanmerking te nemen investeringsbedrag"},{"id":"e27","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-9f221693726ca0ee2ecfbe0e","versionId":"1535853","versionStart":"2026-01-01","quote":"1° het is aangesloten op het elektriciteitsnetwerk vóór 1 januari 2006;"},{"id":"e28","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-8388591caba5324b18fcc817","versionId":"1536102","versionStart":"2026-01-01","quote":"§6. ..."}],"actor":{"text":"The resident or landlord requesting the Flemish renovation allowance.","evidenceIds":["e1"]},"action":{"text":"Requested the allowance, under the rules in force until 30 June 2025, after the works and based on qualifying contractor invoices for listed work categories. Later applications follow other rules on income, rates and age of the building.","evidenceIds":["e24","e25","e1","e2","e3","e4"]},"conditions":[{"text":"The dwelling had to be at least 15 years old on the request date (the digital filing date at the single desk) and lie in Flanders. The later text instead requires a grid connection or first use before 1 January 2006.","evidenceIds":["e27","e10","e11","e12"]},{"text":"Category 7 was the placing of a gas condensing boiler, added by art. 37. For it, art. 38 let materials placed by the applicant under guidance of a contractor or guidance firm qualify, and the invoices had to mention the guidance; under art. 39 only residents within the income limits and landlords could get it. Art. 39 names 30 June 2026 as the last request date, but do not rely on it: the archived Housing Code decision (version from 1 January 2026) shows the paragraph on category 7 without text.","evidenceIds":["e28","e13","e14","e15","e17","e18"]},{"text":"A resident or landlord who filed a request after the decree's publication (6 May 2022) and before 1 July 2022 and received the allowance under the rules in force before 1 July 2022 cannot apply again for the same category on the same dwelling for five years from the request date.","evidenceIds":["e19","e16"]},{"text":"Works must comply with the Flemish planning code and the Energy Decree; the agency may inspect on site.","evidenceIds":["e8"]},{"text":"Electrical installation works need a conformity certificate from an accredited inspection body dated after the works and before the request.","evidenceIds":["e9"]}],"exceptions":[{"text":"A rebuild does not qualify. In the 2022 wording a resident could not request the allowance for works of categories 1, 2 and 4 carried out in an apartment building.","evidenceIds":["e20","e21"]}],"timing":[{"text":"Invoices not older than two years before the request and not after it.","evidenceIds":["e3"]},{"text":"This wording is past: from 1 July 2025 only applicants in income categories 3 and 4 qualify, and the rules in force before that date are treated as the old rules.","evidenceIds":["e24","e25"]}],"quantities":[{"text":"Eligible amount at least 1000 euro excluding VAT per category. Allowance 35% or 50% for requests filed before 1 January 2025, and 25% or 35% for requests filed from 1 January to 30 June 2025. In the archived version from 1 January 2026 it is 50% or 35%, for other income groups.","evidenceIds":["e5","e6","e7","e26"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums and amending the Energy Decision of 19 November 2010 and the Decision Flemish Housing Code 2021 (Belgian Official Journal 6 May 2022, no. 2022020665), archived consolidated text updated to 20 June 2025 (SHA-256 45e5fcbe…).","This is the 2022 wording, not the rule in force today. The current rules are in lk-7a052e0b-d4e8-496a-9ef6-0f27d2407033 (amounts), lk-8ecab534-4488-4667-b826-282b7e617789 (categories), lk-68ad1be7-29c9-408b-a090-c9d12e82293d (ceilings and building) and lk-ab684187-6a0b-48b5-92cd-5d4a9dcb9706 (common parts of apartment buildings). The decrees that changed the wording are not archived. According to the Codex Vlaanderen database (not archived, not verified) the new rules came with the decree of 23 May 2025, gas condensing boilers had to be requested by 30 October 2024 with a final invoice from before 1 November 2023 (decree of 14 July 2023), and the exclusion of works in apartment buildings changed on 8 January 2024 (decree of 23 December 2022).","The premium is requested by the investor or resident, not by the contractor; a construction company's role is to issue compliant invoices and certificates. Flie should not compute or claim premium eligibility for a client.","Art. 36 of the 2022 decree replaces these Housing Code decision articles; arts. 37-39 and 42-44 of the decree add to or derogate from them (not proposed here). Category ceilings (p-cb2b…, p-cc23…) and the cumulation rule of art. 5.194 (p-a9d8…) are not separately proposed.","Checked on 10 December 2026 against the saved texts: the Decision Flemish Housing Code 2021 as archived (flemish-housing-code-government-decree-2021) now reads differently. Art. 5.191 (article version from 1 January 2026): the allowance is 50% for the landlord and for residents in income category 4 and 35% for residents in income category 3, with no 25% rate; self-placed materials count only for category 6; the provisions on category 7 (§ 1, 3° and § 6) are shown without text; invoices must hold enough information on the exact nature and extent of the works; the two-year invoice window and the Royal Decree no. 1 invoice rule are unchanged. Art. 5.189 (same version): the 15-year rule is replaced by connection to the electricity grid, or first use according to FPS Finance data, before 1 January 2006; the ceilings are 11,500, 10,000, 10,500, 3000, 4000 and 6000 euro and the minimum stays 1000 euro per category; works on the common parts of an apartment building are requested through the association of co-owners (art. 5.191 § 5). Art. 5.194 (version from 1 July 2025) now bars a new request for five years after an allowance under the rules in force before 1 July 2025. Art. 44/1 of the 2022 decree (35% or 50%) only covered requests filed before 1 January 2025.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-single-desk-premiums-decree-2022-02-04 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e22","e23"],"note":"Art. 50 of the decree of 4 February 2022; the note under it gives the same date for arts. 37 to 42."},"applicationUntil":{"status":"KNOWN","value":"2025-07-01","evidenceIds":["e24","e25"],"note":"Exclusive, by date of application. The archived versions of arts. 5.187 and 5.194 from 1 July 2025 set new income conditions and call the earlier rules those in force before 1 July 2025. Single parts of the 2022 wording changed earlier, see the limitations."},"verifiedOn":"2026-12-24"}}
```

## lk-ff2573ea-60db-47c5-86b3-615bffb0a200

- inputSha256: `aa617c43ef1843512fbdcfbb92752e48f6301305728ad8bf040099204c6727ac`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-dda06e328736e0f20ec97cec (context), flemish-single-desk-premiums-decree-2022-02-04/p-3db2f3bea7950706818ca601 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-e2c4b16bdbb1d0b19149b207 (context), flemish-energy-decree-2010/p-4577b1a19432b7e0c57f1fbb (context), flemish-energy-decree-2010/p-2a6a4f4d9a382749bbaf7847 (cited), flemish-energy-decree-2010/p-88d80fe10190fb0e8ebef65d (context), flemish-energy-decree-2010/p-0d7a0b9896860f2767e4af8a (context), flemish-energy-decree-2010/p-813471889569088b03547deb (cited), flemish-energy-decree-2010/p-c12a49528e75f9a0859180ea (context), flemish-single-desk-premiums-decree-2022-02-04/p-5dee4fb58c51edc71683b352 (context), flemish-single-desk-premiums-decree-2022-02-04/p-e8e046a2d64c8cee7989f67d (cited), flemish-single-desk-premiums-decree-2022-02-04/p-fc021088388a47010cf84a45 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ff2573ea-60db-47c5-86b3-615bffb0a200","kind":"obligation","title":"Flemish Energy Decision art. 6.4.1/2, § 2 (version from 1 January 2026): in apartment buildings with an association of co-owners, the insulation, glazing and heat-pump premiums of arts. 6.4.1/1 and 6.4.1/1/1 go to the association for works on common parts (with the per-unit maxima of art. 6.4.1/1/1 multiplied by the number of units) and to the individual investor for works on private parts","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-3db2f3bea7950706818ca601","quote":"Bij woongebouwen in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht komen de premies, vermeld in artikel 6.4.1/1 en artikel 6.4.1/1/1, toe aan:"},{"id":"e2","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-3db2f3bea7950706818ca601","quote":"de vereniging van mede-eigenaars, voor werkzaamheden aan gemeenschappelijke delen, waarbij de in artikel 6.4.1/1/1 vermelde maximumpremies per wooneenheid of niet-residentiële eenheid vermenigvuldigd worden met het aantal wooneenheden en niet-residentiële eenheden;"},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-3db2f3bea7950706818ca601","quote":"de individuele investeerder, voor werkzaamheden aan privatieve delen."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-2a6a4f4d9a382749bbaf7847","versionId":"1536095","versionStart":"2026-01-01","quote":"§2. Voor appartementsgebouwen waarvoor een vereniging van mede-eigenaars is opgericht, komen de premies, vermeld in artikel 6.4.1/1 en artikel 6.4.1/1/1, toe aan:\n1° de vereniging van mede-eigenaars, voor werkzaamheden aan gemeenschappelijke delen, waarbij de in artikel 6.4.1/1/1 vermelde maximumpremies per wooneenheid of niet-residentiële eenheid vermenigvuldigd worden met het aantal wooneenheden en niet-residentiële eenheden;\n2° de individuele investeerder, voor werkzaamheden aan privatieve delen."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-2a6a4f4d9a382749bbaf7847","versionId":"1536095","versionStart":"2026-01-01","quote":"De premies voor werkzaamheden aan de gemeenschappelijke delen, vermeld in het eerste lid, 1°, worden aangevraagd door de vereniging van mede-eigenaars conform de aanvraagprocedure, vermeld in artikel 5.191, §5, en artikel 5.193 van het Besluit Vlaamse Codex Wonen van 2021."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-2a6a4f4d9a382749bbaf7847","versionId":"1536095","versionStart":"2026-01-01","quote":"1° bij premieaanvragen die vanaf 1 maart 2026 zijn ingediend voor investeringen in de gemeenschappelijke delen in woongebouwen zijn de premies, vermeld in artikel 6.4.1/1, §2, die tot en met 28 februari 2026 kunnen worden ingediend, van toepassing. In afwijking van artikel 6.4.1/1 worden die premies echter begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw en is er geen begrenzing tot een maximaal aantal m2 die voor de premie in aanmerking komen."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-2a6a4f4d9a382749bbaf7847","versionId":"1536095","versionStart":"2026-01-01","quote":"2° bij premieaanvragen die vanaf 1 maart 2026 zijn ingediend voor investeringen in de gemeenschappelijke delen in woongebouwen zijn de premies, vermeld in artikel 6.4.1/1/1, tweede lid, die vanaf 1 maart 2026 tot en met 21 december 2027 kunnen worden ingediend, van toepassing. In afwijking van artikel 6.4.1/1/1 worden die premies echter begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw"},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-2a6a4f4d9a382749bbaf7847","versionId":"1536095","versionStart":"2026-01-01","quote":"De premies voor werkzaamheden aan de privatieve delen, vermeld in het eerste lid, 2°, moeten worden aangevraagd door de individuele investeerder per appartement."},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-2a6a4f4d9a382749bbaf7847","versionId":"1536095","versionStart":"2026-01-01","quote":"Indien er geen vereniging van mede-eigenaars is opgericht voor het appartementsgebouw, worden de premies, vermeld in het eerste lid, aangevraagd door één individuele investeerder, met het schriftelijk akkoord van alle eigenaars van dat woongebouw"},{"id":"e10","sourceId":"flemish-energy-decree-2010","passageId":"p-2a6a4f4d9a382749bbaf7847","versionId":"1536095","versionStart":"2026-01-01","quote":"In afwijking van artikel 6.4.1/1 en 6.4.1/1/1 worden die premies echter telkens begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw en is er geen begrenzing tot een maximaal aantal m2 die voor de premie in aanmerking komen."},{"id":"e11","sourceId":"flemish-energy-decree-2010","passageId":"p-813471889569088b03547deb","versionId":"1536071","versionStart":"2026-01-01","quote":"Premieaanvragen die vanaf 1 maart 2026 tot en met 31 december 2027 zijn ingediend 4000 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw"},{"id":"e12","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"De volgende regelgevende teksten treden in werking op 1 juli 2022:"}],"actor":{"text":"The association of co-owners or the individual investor in an apartment building.","evidenceIds":["e4","e9"]},"action":{"text":"The association requests the premiums for the common parts, under the procedure of art. 5.191, § 5 and art. 5.193 of the Decision Flemish Housing Code 2021; the individual investor requests those for the private parts, per apartment.","evidenceIds":["e4","e5","e8"]},"conditions":[{"text":"Without an association of co-owners, one individual investor requests the premiums, with the written consent of all owners of the building.","evidenceIds":["e9"]}],"timing":[{"text":"For works on common parts, applications from 1 March 2026 can still use the insulation and glazing premiums of art. 6.4.1/1, § 2, which closed on 28 February 2026 for others, and the heat-pump premiums of art. 6.4.1/1/1, second paragraph. For the heat-pump premiums this article names 21 December 2027 as the last day, while art. 6.4.1/1/1 itself names 31 December 2027.","evidenceIds":["e6","e7","e11"]},{"text":"Under the 2022 wording, in force from 1 July 2022, the same split between association and individual investor applied to these premiums in residential buildings in forced co-ownership with an association.","evidenceIds":["e1","e2","e3","e12"]}],"quantities":[{"text":"Premiums for common parts are capped at 40% of the eligible investment costs excluding VAT, without a maximum number of m².","evidenceIds":["e10","e6","e7"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums and amending the Energy Decision of 19 November 2010 and the Decision Flemish Housing Code 2021 (Belgian Official Journal 6 May 2022, no. 2022020665), archived consolidated text updated to 20 June 2025 (SHA-256 45e5fcbe…).","The current rule is quoted from the archived Energy Decision (flemish-energy-decree-2010, version of art. 6.4.1/2 from 1 January 2026); e1 to e3 are the 2022 wording. The acts that changed the article are not archived. According to the Codex Vlaanderen database (not archived, not verified) it was replaced by the decree of 3 May 2024 and changed again by the decree of 23 May 2025 and from 1 January 2026.","The premium is requested by the investor or resident, not by the contractor; a construction company's role is to issue compliant invoices and certificates. Flie should not compute or claim premium eligibility for a client.","Useful for a contractor addressing invoices correctly on apartment-building works (to the association for common parts).","§ 1 of the same article now covers other premiums in residential buildings in forced co-ownership (arts. 6.4.1/1/2, 6.4.1/1/5 and 6.4.1/1/6) and is not stated here.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-single-desk-premiums-decree-2022-02-04 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e4","e6","e7"],"note":"Start of the archived Codex Vlaanderen version of art. 6.4.1/2. The split between association and individual investor is older, see the timing."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for the article in the archived text; the separate end of the heat-pump premiums is in the timing."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2010 p-d77421497db415458a5338e6 (context by lk-9b1b1971-4719-4f67-be53-4a6bc81729b9)

```text
...
```

### flemish-energy-decree-2010 p-465c017f19807e1d792be997 (cited by lk-9b1b1971-4719-4f67-be53-4a6bc81729b9)

```text
De distributienetbeheerder plaatst minstens 80% van het totale aantal te plaatsen digitale meters tegen 31 december 2024. De distributienetbeheerder stelt een algemene uitrolplanning voor de komende vijf jaar en een gedetailleerde projectplanning voor het komende jaar ter beschikking op zijn website.
Op de website, vermeld in het eerste lid, wordt ook ten minste vermeld dat bij de plaatsing:
1° de meterlocatie moet worden vrijgemaakt in overeenstemming met de technische voorschriften, inclusief de beschrijving van de wijze waarop de meterlocatie moet worden vrijgemaakt, en de vermelding dat, indien dit niet het geval is, deze door de distributienetbeheerder zal worden vrijgemaakt, en dat in dat geval de distributienetbeheerder instaat voor de kost hiervoor, zoals bepaald in het artikel 3.1.52, § 3 van dit besluit;
2° de centrale verwarmingsketel gekeurd moet zijn in overeenstemming met artikel 8 van het besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van centrale stooktoestellen voor de verwarming van gebouwen of voor de aanmaak van warm verbruikswater en enkel indien dit het geval is de distributienetbeheerder instaat voor de eventuele kost voor heropstart of het opnieuw afstellen van de ketel, zoals bepaald in artikel 3.1.52, § 3 van dit besluit.
```

### flemish-energy-decree-2010 p-fb5b5103d5bcc98126da7a10 (context by lk-9b1b1971-4719-4f67-be53-4a6bc81729b9)

```text
In geval van een nieuwe budgetmeter verloopt de plaatsing van de digitale meter zoals bepaald in artikel 3.1.52, § 1, tweede lid van dit besluit.
Met uitzondering van de gevallen vermeld in het eerste lid en artikel 3.1.55 van dit besluit, brengt de distributienetbeheerder de individuele netgebruiker minstens twee weken op voorhand schriftelijk of elektronisch op de hoogte van het specifieke moment dat deze zal langskomen voor het plaatsen van de digitale meter, desgevallend meters. Die termijn van twee weken kan worden ingekort als de netgebruiker daarmee akkoord gaat.
De communicatie, vermeld in het tweede lid, vermeldt ten minste dat:
1° de meterlocatie moet worden vrijgemaakt in overeenstemming met de technische voorschriften, inclusief de beschrijving van de wijze waarop de meterlocatie moet worden vrijgemaakt, en de vermelding dat, indien dit niet het geval is, deze door de distributienetbeheerder zal worden vrijgemaakt, en dat in dat geval de distributienetbeheerder instaat voor de kost hiervoor, zoals bepaald in artikel 3.1.52, § 3 van dit besluit;
2° de centrale verwarmingsketel gekeurd moet zijn in overeenstemming met artikel 8 van het Besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van centrale stooktoestellen voor de verwarming van gebouwen of voor de aanmaak van warm verbruikswater en enkel indien dit het geval is de distributienetbeheerder instaat voor de eventuele kost voor heropstart of het opnieuw afstellen van de ketel, zoals bepaald in artikel 3.1.52, § 3 van dit besluit.
```

### flemish-energy-decree-2010 p-152f4671f4746db56f0da591 (context by lk-9b1b1971-4719-4f67-be53-4a6bc81729b9)

```text
Als gereserveerde technische flexibiliteit wordt toegepast, ontvangen de netgebruiker en de gebruiker die aangesloten is op het plaatselijk vervoernet van elektriciteit een kostenreflectieve en transparante compensatie, die respectievelijk de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit berekent aan de hand van ten minste de volgende elementen:
1° het flexibiliteitsvolume dat is berekend volgens de specificaties die de netbeheerder bepaald heeft conform artikel 4.1.6, § 1, 15°, van het Energiedecreet van 8 mei 2009. Het flexibiliteitsvolume, waaronder het referentieprofiel dat gebruikt wordt om het flexibiliteitsvolume van de productie-installatie te bepalen, wordt op kwartierbasis bepaald en benadert de werkelijk gemoduleerde energie zo goed mogelijk;
2° een compensatie voor de gemoduleerde energie die enkel negatief kan zijn wanneer de onbalansimpact van de modulatie wordt geneutraliseerd in de perimeter van de balanceringsverantwoordelijke, op basis van:
a) de waarde van de gederfde groenestroomcertificaten in geval van productie-installaties op basis van hernieuwbare bronnen die groenestroomcertificaten ontvangen;
b) de waarde van de gederfde warmte-krachtcertificaten in geval van warmte-krachtinstallaties die warmte-krachtcertificaten ontvangen;
c) de marktprijs voor de gederfde garanties van oorsprong;
d) een financiële neutralisatie van de modulatie, tenzij de impact van de modulatie wordt geneutraliseerd in de perimeter van de balanceringsverantwoordelijke;
e) de exploitatiekosten, zoals de brandstofkosten of de kosten voor het opladen van een elektriciteitsopslagfaciliteit, die door de producent of de elektriciteitsopslagfaciliteit werden opgelopen of vermeden door de modulatie, worden in rekening gebracht bij de compensatie voor de gemoduleerde energie;
3° in geval van warmte-krachtinstallaties, de door de exploitant aangetoonde aanvullende exploitatiekosten ten gevolge van back-upwarmtevoorziening en bijkomende afname;
4° in geval van productie-installaties of elektriciteitsopslagfaciliteiten die ondersteunende diensten of flexibiliteitsdiensten leveren aan een markpartij, een aanvullende compensatie voor de door de producent of de exploitant van de elektriciteitsopslagfaciliteit aangetoonde aanvullende kosten die rechtstreeks verbonden zijn aan de modulatie.
Met behoud van toepassing van het eerste lid, kan de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit bij de berekening van de compensatie, vermeld in het eerste lid, bijkomende elementen hanteren, op voorwaarde dat deze elementen betrekking hebben op aanvullende exploitatiekosten en dat die de waarde van de compensatie verhogen. De aanvullende exploitatiekosten komen slechts in aanmerking wanneer ze aantoonbaar zijn, rechtstreeks het gevolg zijn van de modulatie en niet op een andere manier worden vergoed.
In afwijking van het eerste lid ontvangen de netgebruikers aangesloten op laagspanning, vermeld in artikel 3.1.34/1, eerste lid, 3°, in geval van toepassing van gereserveerde technische flexibiliteit ten minste een compensatie waarvan de elektriciteitsdistributienetbeheerder de hoogte jaarlijks tegen 31 oktober bepaalt, rekening houdend met de volgende elementen:
1° de gemiddelde prijs van elektriciteit voor afname en injectie en een productieverlies van 34 kWh/kVA van het gekende omvormervermogen:
a) er wordt uitgegaan van een verlies aan zelfverbruik van 12 kWh/kVA met een afnameprijs die wordt bepaald op basis van de gemiddelde afnameprijs van de afgelopen twaalf maanden, gerekend vanaf oktober van het voorgaande jaar tot en met september van het jaar van de uitbetaling van de compensatie, hierbij wordt uitgegaan van de gemiddelde afnameprijs voor die periode van een gezin met een verbruik van 3500 kWh zoals gepubliceerd door de Vlaamse Nutsregulator;
b) er wordt uitgegaan aan een verlies aan injectie van 22 kWh/kVA met een terugleververgoeding die wordt bepaald op basis van de gemiddelde terugleververgoeding van de afgelopen twaalf maanden, gerekend vanaf oktober van het voorgaande jaar tot en met september van het jaar van de uitbetaling van de compensatie, hierbij wordt uitgegaan van de terugleververgoeding voor die periode van een woning met een enkelvoudige meter zoals gepubliceerd door de Vlaamse Nutsregulator;
2° de waarde van de gederfde groenestroomcertificaten, er wordt uitgegaan van een productieverlies van 34 kWh/kVA en dit volgens de waarde van groenestroomcertificaten als vermeld in artikel 7.1.6 van het Energiedecreet van 8 mei 2009;
3° het vermogen van de decentrale productie-installatie.
De elektriciteitsdistributienetbeheerder publiceert de berekeningswijze en het bedrag van die compensatie jaarlijks op zijn website en betaalt die compensatie jaarlijks tegen 30 november. Het recht op compensatie begint vanaf de melding, vermeld in artikel 3.1.34/1, eerste lid, 3°, en loopt zolang de netgebruiker aangesloten op laagspanning door een lokale congestie wordt getroffen
```

### flemish-energy-decree-2010 p-96ce467628c187ad2341cc3e (cited by lk-9b1b1971-4719-4f67-be53-4a6bc81729b9)

```text
§ 1. De distributienetbeheerder plaatst vanaf 1 juli 2019 een digitale meter in geval van een actieve kleinverbruiksmeting voor elektriciteit, zodat uiterlijk op 1 juli 2029 alle actieve kleinverbruiksmeetinrichtingen over een digitale meter beschikken.
In geval van nieuwe budgetmeters worden de meters vervangen zoals wordt bepaald in artikel 5.3.1 of artikel 5.4.1 van dit besluit. De oude budgetmeter wordt verwijderd.
Bestaande actieve budgetmeters en de meters die geplaatst of geactiveerd werden in het proefproject slimme meters en in het proefproject digitale budgetmeter van de distributienetbeheerders worden uiterlijk tegen 31 december 2021 vervangen door een digitale meter. De oude budgetmeter wordt verwijderd. Bij de plaatsing moet worden voldaan aan de voorwaarden vermeld in artikel 5.3.1, § 7 of artikel 5.4.1, § 7 van dit besluit.
Met behoud van toepassing van het elfde lid zorgt de distributienetbeheerder er in elk geval voor dat bij elke prosument sowieso een digitale meter geplaatst is ten laatste vijftien jaar na de datum van de indienstname van de installatie.
Bij aanmelding van nieuwe decentrale productie-installaties met een maximaal AC-vermogen van 10 kVA of bijkomende installaties met datum van indienstname vanaf 1 januari 2021, of een uitbreiding van bestaande installaties vanaf 1 oktober 2021 worden de digitale meters geplaatst binnen de negentig dagen na de aanmelding van de nieuwe installatie, bijkomende installatie of uitbreiding van de bestaande installatie, behoudens ingeval naast de plaatsing van de digitale meter een aanpassing aan de aansluiting noodzakelijk blijkt of een wijziging of aanpassing van de meterlocatie dient te gebeuren. In die laatste gevallen worden de digitale meters geplaatst binnen de honderdtachtig dagen. De termijn waarbinnen de digitale meter geplaatst moet worden, wordt in hoofde van de netbeheerder geschorst indien de netbeheerder de prosument in gebreke stelt voor de weigering van de digitale meter door de prosument.
In geval van nieuwe decentrale productie-installaties met een AC-vermogen van meer dan 10 kVA, wordt tot 1 januari 2022 bij een verplichte metervervanging tijdelijk een AMR-meter geplaatst.
Met behoud van de toepassing van het tweede tot en met vijfde lid, worden bij netgebruikers met een extra meetinrichting voor de registratie van het verbruik aan uitsluitend nachttarief die in gebruik is, de bestaande meetinrichtingen pas vervangen door digitale meters vanaf 1 januari 2028, tenzij de vervanging technisch noodzakelijk is of na toestemming van de netgebruiker. In elk geval worden de meetinrichtingen voor 1 juli 2029 vervangen door digitale meters.
De meetinrichting voor registratie van het verbruik aan uitsluitend nachttarief die niet meer in gebruik is, wordt verwijderd.
Als de plaatsing van een digitale meter technisch onmogelijk of economisch onhaalbaar blijkt omwille van slechte of geen draadloze communicatiemogelijkheid met de meter, kan de distributienetbeheerder de plaatsing uitstellen tot wanneer aan de technische onmogelijkheid of economische onhaalbaarheid verholpen is, hetzij door een nieuwe aanbesteding van de digitale meter waarin de distributienetbeheerder deze situaties zal meenemen, hetzij door fysische ingrepen van de netgebruiker wanneer dit eerder is. In elk geval gebeurt de plaatsing van een digitale meter voor 1 juli 2029. In de gevallen, vermeld in het derde lid, gebeurt de plaatsing in elk geval voor 1 januari 2024.
Als de plaatsing van een digitale meter voor elektriciteit technisch onmogelijk of economisch onhaalbaar blijkt omwille van het feit dat de elektriciteitsdistributienetgebruiker over een elektriciteitsaansluiting beschikt met een nominale stroom meer dan 80 A, plaatst de distributienetbeheerder een AMR-meter.
Elke netgebruiker heeft uiterlijk vanaf 1 januari 2023 het recht te kiezen voor de plaatsing van een digitale meter die communiceert met de distributienetbeheerder via bekabeling.
```

### flemish-energy-decree-2010 p-c95b5a7f75386160a1c75497 (context by lk-9b1b1971-4719-4f67-be53-4a6bc81729b9)

```text
§ 2. Als er een actieve aardgasaansluiting van minder of gelijk aan 40 m³(n) per uur is, plaatst de distributienetbeheerder op het ogenblik dat hij een digitale meter bij een kleinverbruiksmeting elektriciteit plaatst, ook een digitale meter voor aardgas. Als de aardgasaansluiting van minder of gelijk aan 40 m³(n) per uur aan de oorsprong ligt van het plaatsen van een digitale meter voor aardgas, vervangt hij ook de meetinrichting voor elektriciteit en plaatst daar dus een digitale meter voor elektriciteit.
Als de plaatsing van een digitale meter voor aardgas technisch onmogelijk of economisch onhaalbaar blijkt omwille van het feit dat de distributienetgebruiker beschikt over een aardgasaansluiting van meer dan 10 m3 (n) per uur kan de distributienetbeheerder de plaatsing van de digitale meter voor aardgas uitstellen tot wanneer aan de technische onmogelijkheid of economische onhaalbaarheid verholpen is door een nieuwe aanbesteding van de digitale meter waarin de distributienetbeheerder deze situaties zal meenemen of door fysische ingrepen van de netgebruiker wanneer dit eerder is. In elk geval gebeurt de plaatsing van een digitale meter voor 1 juli 2029.
```

### flemish-vlarem-ii-1995 p-4a30d9fa6b37e3d2e557c4bb (context by lk-a39656b6-d500-42d6-a17d-cf01b3edb331)

```text
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | O
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | O
45.16. | De bewerking en verwerking, behalve het uitsluitend verpakken, van de volgende grondstoffen, al dan niet eerder bewerkt of onbewerkt, voor de fabricage van levensmiddelen of voeder van :
1° | uitsluitend dierlijke grondstoffen (andere dan uitsluitend melk) met een productiecapaciteit van meer dan 75 ton per dag eindproducten | 1 | M,X | A | M1 | O,S
2° | uitsluitend plantaardige grondstoffen met een productiecapaciteit van meer dan:
a) 300 ton per dag eindproducten | 1 | M,X | A | M1 | O,S
b) 600 ton per dag eindproducten als de installatie gedurende een periode van niet meer dan 90 opeenvolgende dagen in om het even welk jaar in bedrijf is | 1 | M,X | A | M1 | O,S
3° | dierlijke en plantaardige grondstoffen, zowel in gecombineerde als in afzonderlijke producten. Deze rubriek is van toepassing indien de productiecapaciteit in ton per dag één van de volgende drempels overschrijdt: | 1 | X | A
- 75 als A gelijk is aan of hoger is dan 10,
- [300- (22,5 x A)] in alle andere gevallen, waarin "A" het aandeel dierlijk materiaal is (in gewichtspercentage) van de productiecapaciteit in eindproducten. De verpakking is niet inbegrepen in het eindgewicht van het product. Deze onderafdeling is niet van toepassing als de grondstof uitsluitend melk is. (voetnoot C zie achteraan bijlage 1)
45.17. | [...]
45.18. | dierlijke bijproducten als vermeld in het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen De bewerking en verwerking van dierlijke mest vallen onder de toepassing van rubriek 28.3. Voor de toepassing van deze subrubriek gelden de bepalingen conform de verordening dierlijke bijproducten en de uitvoerende verordening (EU) nr. 142/2011.
1° | op- en overslag van dierlijke bijproducten | 3
2° | opslag en activiteiten van:
| a) | categorie 3-materiaal | 2 | G,T
| b) | categorie 2-materiaal | 1 | G,M,T | B | M2
| c) | categorie 1-materiaal | 1 | G,M,T | A | M2
[RP1]Hoe verhoudt zich dit tot de installatie?
```

### flemish-vlarem-ii-1995 p-48da6d7684e6d9148a1ac489 (cited by lk-a39656b6-d500-42d6-a17d-cf01b3edb331)

```text
ART. 1.1.2. (vanaf 2026-11-03 tot 2026-12-10)
Tenzij het in dit besluit andersluidend is bepaald, zijn de definities, vermeld in artikel 2 van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning, ook van toepassing in dit besluit.
Voor de toepassing van dit besluit gelden bijkomend de hierna opgenomen definities. Deze zijn thematisch gerangschikt in functie van de betrokken tekstonderdelen, maar zijn - behoudens afwijkende bepaling - eveneens van toepassing op dezelfde termen en begrippen in andere tekstonderdelen.
DEFINITIES ALGEMEEN
- decreet van 25 april 2014 : het decreet van 25 april 2014 betreffende de omgevingsvergunning.
- "verontreinigingsfactoren": vaste stoffen, vloeistoffen, gassen, micro-organismen, energievormen zoals warmte, stralingen, licht, geluid en andere trillingen;
- "immissie": de wijziging van de aanwezigheid van verontreinigingsfactoren in atmosfeer, bodem of water rond één of meer bronnen van verontreiniging ten gevolge van emissie uit deze bron of bronnen;
- "waterwingebied" en "beschermingszone type I, II en III": het als dusdanig in toepassing van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer afgebakende gebied, respectievelijk zone;
- "bijlage 2B": lijst 2B van bijlage 2 bij Titel I van het VLAREM
- "bijlage 2C": lijst 2C van bijlage 2 bij Titel I van het VLAREM
- "code van goede praktijk": geschreven en publiek toegankelijke regels met betrekking tot de bouw, het transport, het plaatsen, het uitbaten, het onderhouden en het eventueel ontmantelen van een inrichting of een onderdeel ervan, met inbegrip van de toepasselijke productnormen en de bij de betrokken beroepscategorieën algemeen aanvaarde regels van goed vakmanschap.
Worden in elk geval beschouwd als code van goede praktijk:
a. de toepasselijke bepalingen in de Belgische wetten, decreten en besluiten,
b. de Belgische normen,
c. de normen uitgegeven door het Comité Européen de Normalisation (C.E.N.),
d. de normen uitgegeven door de Vlaamse Instelling voor Technologisch Onderzoek (VITO),
e. de normen uitgegeven door de International Organisation for Standardisation (I.S.O.),
f. de regels uitgegeven door de erkende controle-instellingen of de milieudeskundigen, erkend in de toepasselijke disciplines,
g. de regels uitgegeven door de constructeurs of verdelers van installaties of onderdelen ervan;
in geval van onderlinge tegenstrijdigheden is bovenvermelde volgorde bepalend;
```

### flemish-vlarem-ii-1995 p-1d26ed08da7f0a08e7467395 (context by lk-a39656b6-d500-42d6-a17d-cf01b3edb331)

```text
- "Milieutechnische eenheid": verschillende ingedeelde inrichtingen, met inbegrip van hun exploitatieterrein en de overige onroerende goederen waarmee zij verbonden zijn, die als een geheel moeten worden beschouwd met het oog op het beoordelen van het nadeel dat zij kunnen berokkenen aan mens of milieu.
Een gegeven dat kan wijzen op de aanwezigheid van een milieutechnische eenheid is de onderlinge geografische, materiële of operationele samenhang van inrichtingen, die gepaard gaat met een relatieve afscheiding van het geheel van deze inrichtingen ten opzichte van andere inrichtingen.
Het feit dat verschillende inrichtingen een verschillend eigendomsstatuut hebben, belet niet dat zij een milieutechnische eenheid kunnen vormen.
- "bestaande ingedeelde inrichting": tenzij anders in de bepalingen (met inbegrip van de andere definities) van dit besluit vermeld, de ingedeelde inrichtingen of onderdelen van ingedeelde inrichtingen:
- waarvoor de exploitatie op 1 januari 1993 was vergund, of waarvoor vóór 1 september 1991 een vergunningsaanvraag is ingedien;
- of, die op 1 januari 1993 in bedrijf zijn gesteld, vóór 1 september 1991 niet vergunningsplichtig waren, en waarvoor voor 1 maart 1993 een vergunningsaanvraag is ingediend;
- of, wanneer het in de derde klasse ingedeelde inrichtingen betreft, die op 1 januari 1993 in bedrijf zijn gesteld en waarvoor de melding gebeurde voor 1 maart 1993;
- of, die op 1 januari 1993 niet ingedeeld waren, en het tengevolge een wijziging van of aanvulling op de indelingslijst nadien wel werden of worden, en die op dat ogenblik reeds in uitbating of gebruik waren of zijn.
- "nieuwe ingedeelde inrichting":
```

### flemish-vlarem-ii-1995 p-c182050bb3640efd971fe15b (context by lk-a39656b6-d500-42d6-a17d-cf01b3edb331)

```text
a) lokaal van een gebouw waar personen kunnen verblijven, zoals lokalen van woningen, scholen, crèches, ziekenhuizen, rust- en verzorgingstehuizen;
b) bedrijfsruimte waar werknemers zich regelmatig bevinden;
c) speelplaatsen van scholen;
20° enkelvoudig SAR : het specifieke absorptietempo van een vast opgestelde zendantenne. Het specifieke absorptietempo is de hoeveelheid elektromagnetische energie die per tijdseenheid en per massa wordt geabsorbeerd.
21° operator: de uitbater van de frequentie die een vaste of tijdelijk opgestelde zendantenne gebruikt;
22° straalverbindingen: point-to-point-microgolfantennes die een smalle bundel elektromagnetische straling uitzenden en ontvangen met duidelijke en onbelemmerde zichtlijnen tussen beide uiteinden van een transmissiepad of verbinding.
23° Hgem, 30 min: gemiddelde (RMS) magnetische veldsterkte over een willekeurige periode van dertig minuten, uitgedrukt in A/m;
24° kennisgeving: overzicht van de technische gegevens en locaties van de vast opgestelde zendantennes dat voldoet aan de bepalingen van artikel 6.10.2.2bis voor een operator.
DEFINITIES WINDTURBINES (afdeling 5.20.6)
1° « slagschaduw » :
schaduw die afkomstig is van een bewegende rotor van een windturbine als de intensiteit van het ingestraalde zonlicht hoger is dan 120 W/m2 op een vlak loodrecht op de invalsrichting van de zon;
2° « verwachte slagschaduw » :
het aantal uren slagschaduw dat aan de hand van de aannames, vermeld in punt F14 van de toelichtingsbijlage bij de aanvraag van een omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit, vervat in bijlage 4B van titel I van het VLAREM, verwacht mag worden;
3° « effectieve slagschaduw » :
het aantal uur slagschaduw dat effectief ter hoogte van een relevant slagschaduwgevoelig object opgetreden is, bepaald op basis van metingen of bepaald uit het logboek van de turbines;
4° « slagschaduwgevoelig object » :
een binnenruimte waar slagschaduw van windturbines hinder kan veroorzaken;
5° « slagschaduwkalender » :
een overzicht waarin voor elke dag van een jaar de tijdsspanne met de astronomisch maximaal mogelijke slagschaduwduur weergegeven wordt;
6° "tiphoogte" : masthoogte, vermeerderd met de helft van de rotordiameter.
```

### flemish-vlarem-ii-1995 p-228c51de6098f1e0fd848cdf (cited by lk-a39656b6-d500-42d6-a17d-cf01b3edb331)

```text
DEFINITIES WERKZAAMHEDEN AAN BEPAALDE INSTALLATIES MET GEFLUOREERDE BROEIKASGASSEN OF OZONLAAGAFBREKENDE STOFFEN (HOOFDSTUK 4.4 (AFDELING 4.4.8), HOOFDSTUK 5.2 (ARTIKEL 5.2.2.5.2, § 9), HOOFDSTUK 5.15 (ARTIKEL 5.15.0.8), HOOFDSTUK 5.16 (ARTIKEL 5.16.3.3, § 1BIS) EN HOOFDSTUK 6.8 (ARTIKEL 6.8.1.1 EN AFDELING 6.8.2 TOT EN MET 6.8.6)
1° "installatie" : het samenvoegen van twee of meer delen van apparatuur of circuits die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of daartoe ontworpen zijn, om een systeem te monteren op de plaats waar het zal worden geëxploiteerd, dat met zich meebrengt dat gastransporterende geleiders van een systeem worden samengevoegd om een circuit te voltooien, ongeacht of het systeem na montage moet worden gevuld of niet;
2° "onderhoud" : alle activiteiten, met uitsluiting van terugwinning en controles op lekken als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen, die met zich brengen dat de circuits die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of daartoe ontworpen zijn, worden geopend, namelijk het toevoegen aan het systeem van gefluoreerde broeikasgassen, het verwijderen van een of meer onderdelen van het circuit of de apparatuur, het opnieuw monteren van twee of meer onderdelen van het circuit of de apparatuur, alsook het repareren van lekkages;
3° "reparatie" : het herstel van beschadigde of lekkende producten of apparatuur die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of nodig hebben voor de werking ervan, en waarvan een onderdeel zulke gassen bevat dan wel daartoe ontworpen is;
4° "buitendienststelling" : het definitieve stilleggen en buiten werking of gebruik stellen van een product of deel van de apparatuur dat gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat;
5° "terugwinning" : het verzamelen en opslaan van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uit producten, waaronder houders, en apparatuur gedurende het onderhoud, dan wel voorafgaand aan de verwijdering van de producten of de apparatuur;
6° "koelinstallatie" : het geheel van de onderdelen en apparaten die nodig zijn voor de werking van een koelsysteem. Het gaat hier ook om luchtconditioneringsinstallaties en warmtepompen die een koelsysteem bevatten;
7° "brandbeveiligingsapparatuur" : de apparatuur en de systemen die worden gebruikt bij brandbeveiligings- en brandblustoepassingen. Brandblussers maken hier ook deel van uit;
8° "elektrische schakelinrichtingen" : schakeltoestellen en combinaties daarvan met de bijbehorende controle-, meet-, beschermings- en reguleringsapparatuur, en samenstellingen van dergelijke toestellen en apparatuur met de bijbehorende koppelingen, accessoires, behuizingen en ondersteunende structuren, die bedoeld zijn voor gebruik in verband met het opwekken, het overbrengen, de distributie en de omzetting van elektrische energie;
9° koelwagen: een motorvoertuig met een gewicht van meer dan 3,5 ton dat primair bestemd en gebouwd is om goederen te vervoeren en dat met een koeleenheid is uitgerust;
10° koelaanhangwagen: een voertuig dat bestemd en gebouwd is om door een vrachtwagen of een trekker te worden gesleept, primair om goederen te vervoeren en dat met een koeleenheid is uitgerust.
DEFINITIES HOUT (Hoofdstuk 5.19)
1° direct verwarmde droger: een droger waarbij hete gassen, afkomstig van een stookinstallatie of enige andere bron, in rechtstreeks contact staan met de te drogen deeltjes, strengen of vezels. Het drogen gebeurt door convectie;
2° indirect verwarmde droger: een droger waarbij het drogen uitsluitend wordt bereikt door stralings- en geleidingswarmte;
3° hybride verwarmde droger: indirect verwarmde droger waarbij een beperkt deel warme gassen van de verbrandingsinstallatie rechtstreeks over de deeltjes, strengen of vezels gevoerd wordt om de waterdamp af te voeren;
4° type droger: ofwel direct verwarmde, ofwel indirect verwarmde, ofwel hybride verwarmde droger;
5° bestaande droger: de som van alle types drogers van de inrichting die vóór 28 december 2002 zijn vergund en waarbij de som van de individuele capaciteiten bepalend is voor de capaciteitscategorie;
6° nieuwe droger: de individuele drooginstallatie die op of na 28 december 2002 is vergund en waarbij de individuele capaciteit bepalend is voor de capaciteitscategorie.
DEFINITIES MAGNETISCHE VELDEN VAN HOOGSPANNINGSVERBINDINGEN (hoofdstuk 2.18 en 6.14)
1° hoogspanningsverbindingen: de bovengrondse leidingen voor elektriciteit met een nominale spanning van 30 kV of hoger of de ondergrondse kabels voor elektriciteit met een nominale spanning van 30 kV of hoger.
```

### flemish-vlarem-ii-1995 p-aedfe179f8a73d4d1123c944 (context by lk-a39656b6-d500-42d6-a17d-cf01b3edb331)

```text
ART. 1.2.2.2. (vanaf 2026-11-03)
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-ef6d55702522f2226d2921d8 (context by lk-a39656b6-d500-42d6-a17d-cf01b3edb331)

```text
13° azimut: richting waarnaar de directionele zendantenne is gericht (0°= noorden, 90°= oosten, 180°= zuiden, 270°= westen);
14° tilt : de hoek ten opzichte van het horizontale vlak waarin de zendantenne het meeste vermogen uitzendt;
15° horizontale openingshoek : hoek in het horizontale vlak waarin het meeste vermogen uitgezonden wordt;
16° verticale openingshoek : hoek in het verticale vlak waarin het meeste vermogen uitgezonden wordt;
17° winst : het quotiënt van de stralingsintensiteit in het vrije veld van een zendantenne in een bepaalde richting ten opzichte van de stralingsintensiteit die onder gelijke omstandigheden geproduceerd zou worden door een hypothetische ideale zendantenne die in alle richtingen evenveel straalt (isotrope zendantenne). Als geen specifieke richting is opgegeven, is dit de grootst mogelijke quotiënt over alle richtingen;
18° verandering aan een vast opgestelde zendantenne : elke wijziging van de technische karakteristieken (bijvoorbeeld azimut, afmetingen, hoogte vanaf het grondniveau tot het midden van de zendantenne, frequentie, het aan de antenne geleverde maximale vermogen, tilt, horizontale openingshoek, verticale openingshoek, stralingspatroon en winst) van een vast opgestelde zendantenne;
19° verblijfplaats : een plaats die voldoet aan een of meer van de volgende beschrijvingen :
a) lokaal van een gebouw waar personen kunnen verblijven, zoals lokalen van woningen, scholen, crèches, ziekenhuizen, rust- en verzorgingstehuizen;
b) bedrijfsruimte waar werknemers zich regelmatig bevinden;
c) speelplaatsen van scholen;
20° enkelvoudig SAR : het specifieke absorptietempo van een vast opgestelde zendantenne. Het specifieke absorptietempo is de hoeveelheid elektromagnetische energie die per tijdseenheid en per massa wordt geabsorbeerd.
21° operator: de uitbater van de frequentie die een vaste of tijdelijk opgestelde zendantenne gebruikt;
22° straalverbindingen: point-to-point-microgolfantennes die een smalle bundel elektromagnetische straling uitzenden en ontvangen met duidelijke en onbelemmerde zichtlijnen tussen beide uiteinden van een transmissiepad of verbinding.
23° Hgem, 30 min: gemiddelde (RMS) magnetische veldsterkte over een willekeurige periode van dertig minuten, uitgedrukt in A/m;
24° kennisgeving: overzicht van de technische gegevens en locaties van de vast opgestelde zendantennes dat voldoet aan de bepalingen van artikel 6.10.2.2bis voor een operator.
DEFINITIES WINDTURBINES (afdeling 5.20.6)
1° « slagschaduw » :
schaduw die afkomstig is van een bewegende rotor van een windturbine als de intensiteit van het ingestraalde zonlicht hoger is dan 120 W/m2 op een vlak loodrecht op de invalsrichting van de zon;
2° « verwachte slagschaduw » :
het aantal uren slagschaduw dat aan de hand van de aannames, vermeld in punt F14 van de toelichtingsbijlage bij de aanvraag van een omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit, vervat in bijlage 4B van titel I van het VLAREM, verwacht mag worden;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-3a2b1959e99c4326ddbe1127 (cited by lk-a39656b6-d500-42d6-a17d-cf01b3edb331)

```text
3° « effectieve slagschaduw » :
het aantal uur slagschaduw dat effectief ter hoogte van een relevant slagschaduwgevoelig object opgetreden is, bepaald op basis van metingen of bepaald uit het logboek van de turbines;
4° « slagschaduwgevoelig object » :
een binnenruimte waar slagschaduw van windturbines hinder kan veroorzaken;
5° « slagschaduwkalender » :
een overzicht waarin voor elke dag van een jaar de tijdsspanne met de astronomisch maximaal mogelijke slagschaduwduur weergegeven wordt;
6° "tiphoogte" : masthoogte, vermeerderd met de helft van de rotordiameter.
DEFINITIES WERKZAAMHEDEN AAN BEPAALDE INSTALLATIES MET GEFLUOREERDE BROEIKASGASSEN OF OZONLAAGAFBREKENDE STOFFEN (HOOFDSTUK 4.4 (AFDELING 4.4.8), HOOFDSTUK 5.2 (ARTIKEL 5.2.2.5.2, § 9), HOOFDSTUK 5.15 (ARTIKEL 5.15.0.8), HOOFDSTUK 5.16 (ARTIKEL 5.16.3.3, § 1BIS) EN HOOFDSTUK 6.8 (ARTIKEL 6.8.1.1 EN AFDELING 6.8.2 TOT EN MET 6.8.6)
1° "installatie" : het samenvoegen van twee of meer delen van apparatuur of circuits die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of daartoe ontworpen zijn, om een systeem te monteren op de plaats waar het zal worden geëxploiteerd, dat met zich meebrengt dat gastransporterende geleiders van een systeem worden samengevoegd om een circuit te voltooien, ongeacht of het systeem na montage moet worden gevuld of niet;
2° "onderhoud" : alle activiteiten, met uitsluiting van terugwinning en controles op lekken als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen, die met zich brengen dat de circuits die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of daartoe ontworpen zijn, worden geopend, namelijk het toevoegen aan het systeem van gefluoreerde broeikasgassen, het verwijderen van een of meer onderdelen van het circuit of de apparatuur, het opnieuw monteren van twee of meer onderdelen van het circuit of de apparatuur, alsook het repareren van lekkages;
3° "reparatie" : het herstel van beschadigde of lekkende producten of apparatuur die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of nodig hebben voor de werking ervan, en waarvan een onderdeel zulke gassen bevat dan wel daartoe ontworpen is;
4° "buitendienststelling" : het definitieve stilleggen en buiten werking of gebruik stellen van een product of deel van de apparatuur dat gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat;
5° "terugwinning" : het verzamelen en opslaan van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uit producten, waaronder houders, en apparatuur gedurende het onderhoud, dan wel voorafgaand aan de verwijdering van de producten of de apparatuur;
6° "koelinstallatie" : het geheel van de onderdelen en apparaten die nodig zijn voor de werking van een koelsysteem. Het gaat hier ook om luchtconditioneringsinstallaties en warmtepompen die een koelsysteem bevatten;
7° "brandbeveiligingsapparatuur" : de apparatuur en de systemen die worden gebruikt bij brandbeveiligings- en brandblustoepassingen. Brandblussers maken hier ook deel van uit;
8° "elektrische schakelinrichtingen" : schakeltoestellen en combinaties daarvan met de bijbehorende controle-, meet-, beschermings- en reguleringsapparatuur, en samenstellingen van dergelijke toestellen en apparatuur met de bijbehorende koppelingen, accessoires, behuizingen en ondersteunende structuren, die bedoeld zijn voor gebruik in verband met het opwekken, het overbrengen, de distributie en de omzetting van elektrische energie;
9° koelwagen: een motorvoertuig met een gewicht van meer dan 3,5 ton dat primair bestemd en gebouwd is om goederen te vervoeren en dat met een koeleenheid is uitgerust;
10° koelaanhangwagen: een voertuig dat bestemd en gebouwd is om door een vrachtwagen of een trekker te worden gesleept, primair om goederen te vervoeren en dat met een koeleenheid is uitgerust.
DEFINITIES HOUT (Hoofdstuk 5.19)
1° direct verwarmde droger: een droger waarbij hete gassen, afkomstig van een stookinstallatie of enige andere bron, in rechtstreeks contact staan met de te drogen deeltjes, strengen of vezels. Het drogen gebeurt door convectie;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-5954bbb08d4f162920d32ad0 (context by lk-a39656b6-d500-42d6-a17d-cf01b3edb331)

```text
2° indirect verwarmde droger: een droger waarbij het drogen uitsluitend wordt bereikt door stralings- en geleidingswarmte;
3° hybride verwarmde droger: indirect verwarmde droger waarbij een beperkt deel warme gassen van de verbrandingsinstallatie rechtstreeks over de deeltjes, strengen of vezels gevoerd wordt om de waterdamp af te voeren;
4° type droger: ofwel direct verwarmde, ofwel indirect verwarmde, ofwel hybride verwarmde droger;
5° bestaande droger: de som van alle types drogers van de inrichting die vóór 28 december 2002 zijn vergund en waarbij de som van de individuele capaciteiten bepalend is voor de capaciteitscategorie;
6° nieuwe droger: de individuele drooginstallatie die op of na 28 december 2002 is vergund en waarbij de individuele capaciteit bepalend is voor de capaciteitscategorie.
DEFINITIES MAGNETISCHE VELDEN VAN HOOGSPANNINGSVERBINDINGEN (hoofdstuk 2.18 en 6.14)
1° hoogspanningsverbindingen: de bovengrondse leidingen voor elektriciteit met een nominale spanning van 30 kV of hoger of de ondergrondse kabels voor elektriciteit met een nominale spanning van 30 kV of hoger.
```

### gazette-1999-05-21-works-signalling-annexes p-95eacb4181f3c5b0b762b9b6 (context by lk-a4a83b26-b1ae-4b8c-88b6-179ee01ee835)

```text
Art. 13. Le présent arrêté entre en vigueur le premier jour du Art. 13. Dit besluit treedt in werking de eerste dag van de tweede
deuxième mois qui suit sa publication au Moniteur belge, à l’exception maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad,
des articles 3 à 7 compris, qui entrent en vigueur le premier jour du met uitzondering van de artikelen 3 tot en met 7, die in werking treden
cinquième mois qui suit sa publication au Moniteur belge. de eerste dag van de vijfde maand na die waarin zij zijn bekendge-
maakt in het Belgisch Staatsblad.
Bruxelles, le 7 mai 1999. Brussel, 7 mei 1999.
Le Ministre de l’Intérieur, De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE L. VAN DEN BOSSCHE
Le Secrétaire d’Etat à la Sécurité, De Staatssecretaris voor Veiligheid,
J. PEETERS J. PEETERS
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17823
ANNEXE 1 BIJLAGE 1
à l’arrêté ministériel relatif à la signalisation des chantiers et des bij het ministerieel besluit betreffende het signaleren van werken en
obstacles sur la voie publique. verkeersbelemmeringen op de openbare weg.
Vu pour être annexé à l’arrêté ministériel du 7 mai 1999 relatif à la Gezien om te worden gevoegd bij het ministerieel besluit van
signalisation des chantiers et des obstacles sur la voie publique. 7 mei 1999 betreffende het signaleren van werken en verkeersbelem-
meringen op de openbare weg.
Le Ministre de l’Intérieur, De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE L. VAN DEN BOSSCHE
Le Secrétaire d’Etat à la Sécurité, De Staatssecretaris voor Veiligheid,
```

### gazette-1999-05-21-works-signalling-annexes p-1ce1bf5a282d87e020e7b698 (cited by lk-a4a83b26-b1ae-4b8c-88b6-179ee01ee835)

```text
J. PEETERS J. PEETERS
17824 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
ANNEXE 2 BIJLAGE 2
à l’arrêté ministériel relatif à la signalisation des chantiers et des bij het ministerieel besluit betreffende het signaleren van werken en
obstacles sur la voie publique. verkeersbelemmeringen op de openbare weg.
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17825
Pour la signalisation d’un même chantier, le balisage qui est placé à Voor de signalisatie van eenzelfde werk moeten de bakens die rechts
droite ou à gauche du conducteur, doit être du même type. of links van de bestuurder worden geplaatst van hetzelfde type zijn.
17826 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17827
Vu pour être annexé à l’arrêté ministériel du 7 mai 1999 relatif à la Gezien om te worden gevoegd bij het ministerieel besluit van
signalisation des chantiers et des obstacles sur la voie publique. 7 mei 1999 betreffende het signaleren van werken en verkeersbelem-
meringen op de openbare weg.
Le Ministre de l’Intérieur, De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE L. VAN DEN BOSSCHE
Le Secrétaire d’Etat à la Sécurité, De Staatssecretaris voor Veiligheid,
J. PEETERS J. PEETERS
17828 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
ANNEXE 3 BIJLAGE 3
à l’arrêté ministériel relatif à la signalisation des chantiers et des bij het ministerieel besluit betreffende het signaleren van werken en
```

### gazette-1999-05-21-works-signalling-annexes p-c7e38de9a5f7d8b912cd683c (cited by lk-a4a83b26-b1ae-4b8c-88b6-179ee01ee835)

```text
obstacles sur la voie publique. verkeersbelemmeringen op de openbare weg.
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17829
Les dimensions sont en millimètres. De afmetingen zijn in millimeter.
Les bandes du cadre du dispositif sont alternativement rouges et De strepen op het kader van de inrichting zijn afwisselend rood en
blanches. wit.
Le bord supérieur des dispositifs de la présente annexe doit se De bovenste rand van de inrichtingen van deze bijlage moet zich
trouver à environ : ongeveer bevinden :
- 4,70 m du sol pour les chantiers de 1ère catégorie; - op 4,70 m boven de grond voor de werken van de 1e categorie;
- entre 3,50 m et 4,0 m du sol pour les autres chantiers; - tussen 3,50 m en 4,0 m boven de grond voor de andere werken;
Les feux placés sur le cadre sont de couleur jaune-orange et De lichten op het kader van de inrichting zijn oranjegeel en
clignotant alternativement. knipperen beurtelings.
Les feux qui forment la flèche dans le dispositif sont de couleur De lichten die de pijl vormen in de inrichting zijn wit en gaan aan en
blanche et s’allument et s’éteignent à courts intervalles. uit met korte intervallen.
Vu pour être annexé à l’arrêté ministériel du 7 mai 1999 relatif à la Gezien om te worden gevoegd bij het ministerieel besluit van
signalisation des chantiers et des obstacles sur la voie publique. 7 mei 1999 betreffende het signaleren van werken en verkeersbelem-
meringen op de openbare weg.
Le Ministre de l’Intérieur, De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE L. VAN DEN BOSSCHE
Le Secrétaire d’Etat à la Sécurité, De Staatssecretaris voor Veiligheid,
J. PEETERS J. PEETERS
```

### gazette-1999-05-21-works-signalling-annexes p-6e9d560e1337896a45a04f42 (context by lk-a4a83b26-b1ae-4b8c-88b6-179ee01ee835)

```text
17830 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
ANNEXE 4 BIJLAGE 4
à l’arrêté ministériel relatif à la signalisation des chantiers et des bij het ministerieel besluit betreffende het signaleren van werken en
obstacles sur la voie publique. verkeersbelemmeringen op de openbare weg.
Barrière avec lisse transversale. Hek met dwarsregel.
Bandes alternées rouges et blanches (Dimensions en millimètres). Afwisselend rode en witte strepen (Afmetingen in millimeter).
Vu pour être annexé à l’arrêté ministériel du 7 mai 1999 relatif à la Gezien om te worden gevoegd bij het ministerieel besluit van
signalisation des chantiers et des obstacles sur la voie publique. 7 mei 1999 betreffende het signaleren van werken en verkeersbelem-
meringen op de openbare weg.
Le Ministre de l’Intérieur, De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE L. VAN DEN BOSSCHE
Le Secrétaire d’Etat à la Sécurité, De Staatssecretaris voor Veiligheid,
J. PEETERS J. PEETERS
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17831
F. 99 — 1431 [C − 99/00374] N. 99 — 1431 [C − 99/00374]
7 MAI 1999. — Arrêté ministériel modifiant l’arrêté ministériel du 7 MEI 1999. — Ministerieel besluit tot wijziging van het ministerieel
7 février 1977 fixant le nombre, le lieu d’établissement, la besluit van 7 februari 1977 houdende bepaling van het aantal, de
compétence territoriale et les règles relatives à l’organisation plaats van vestiging, de territoriale bevoegdheid en de regelen
des centres d’examen betreffende de organisatie van de examencentra
Le Ministre de l’Intérieur et le Secrétaire d’Etat à la Sécurité, De Minister van Binnenlandse Zaken en de Staatssecretaris
```

### road-works-signalling-ministerial-decree-1999 p-014272819fa285710ce01f69 (context by lk-a4a83b26-b1ae-4b8c-88b6-179ee01ee835)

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
Dossiernummer : 1999050748
Naar boven
Naar boven
```

### road-works-signalling-ministerial-decree-1999 p-63e386793d173c824a48ba9a (cited by lk-a4a83b26-b1ae-4b8c-88b6-179ee01ee835)

```text
Titel
1999014134
7 MEI 1999. - Ministerieel besluit betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg (NOTA : opgeheven voor het Waalse Gewest bij BWG 2020-12-16/26, art. 72, 002; Inwerkingtreding : 01-03-2021) (NOTA : Raadpleging van vroegere versies vanaf 21-05-1999 en tekstbijwerking tot 11-02-2021)
Bron: Verkeerswezen
Publicatie: 21 mei 1999
Nummer: 1999014134
bladzijde: 17808
Dossiernummer: 1999-05-07/48
Inwerkingtreding : 1 juli 1999
Deze tekst wijzigt de volgende tekst:
1977032512
1 gearchiveerde versie
1 uitvoeringbesluit
```

### road-works-signalling-ministerial-decree-1999 p-892c0176aadac9ec6fd7e0b9 (context by lk-a4a83b26-b1ae-4b8c-88b6-179ee01ee835)

```text
Inhoudstafel
HOOFDSTUK I. - Signaleren van werken.
```

### walloon-worksite-signalling-decree-2020 p-2b557b142f8cfaa1ada797d5 (context by lk-a4a83b26-b1ae-4b8c-88b6-179ee01ee835, lk-c14d8b30-381e-47d6-9d09-a06f6dbc7891)

```text
Artikel 45 is van toepassing wanneer de container zo geplaatst is dat de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen genoodzaakt zijn de rijbaan te volgen.
Een opschrift of een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer, wordt aangebracht op één van de zijkanten van de container.
De bepalingen van de leden 1 tot 3 zijn niet van toepassing op de containers die op een parking geplaatst zijn die niet aan de rijbaan grenst en op de plaatsen waar ze het verkeer noch van de bestuurders noch van de voetgangers hinderen.
Als het niet meer mogelijk is om tot een afstand van ca. 200 m duidelijk te zien, worden containers en verkeersbelemmeringen met lampen aangegeven.
----------
(1)<BWG 2024-06-06/35, art. 31, 002; Inwerkingtreding : 28-11-2024>
HOOFDSTUK XX. - Slotbepalingen
```

### walloon-worksite-signalling-decree-2020 p-f70259084ced33af36e87607 (cited by lk-a4a83b26-b1ae-4b8c-88b6-179ee01ee835, lk-c14d8b30-381e-47d6-9d09-a06f6dbc7891)

```text
Art. 72. Het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg wordt opgeheven.
```

### walloon-worksite-signalling-decree-2020 p-70e9d5bce4b787b270be14a3 (cited by lk-a4a83b26-b1ae-4b8c-88b6-179ee01ee835, lk-c14d8b30-381e-47d6-9d09-a06f6dbc7891)

```text
Art. 73. Dit besluit treedt in werking op 1 maart 2021.
Bij wijze van overgangsmaatregel kunnen voor de toelatingen die overeenkomstig artikel 78.1.1. van de Wegcode of artikel 10, § 2, van het decreet van 19 december 2007 zijn afgeleverd vóór de inwerkingtreding van dit besluit, de signalisatie van werken, met uitzondering van werken van 1e categorie, worden geplaatst overeenkomstig het ministerieel besluit van 7 mei 1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg.
```

### walloon-worksite-signalling-decree-2020 p-dd0a394e64a459594b089656 (context by lk-a4a83b26-b1ae-4b8c-88b6-179ee01ee835, lk-c14d8b30-381e-47d6-9d09-a06f6dbc7891)

```text
Art. 74. De Minister bevoegd voor Verkeersveiligheid is belast met de uitvoering van dit besluit.
BIJLAGEN.
Art. N1. Bijlage 1. De verkeersborden
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13101)
IL. Vermelding van de lengte van de werken
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13102)
IS. Aanduiding uitrit
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13102)
F79c et F79d : korte invoeging
Art. N2. Bijlage 2. De bakens en kegels
Bij de types Ia.2, Ib.2 en IIc (bakens) voldoet de retroreflectie van de afwisselend rode en witte strepen aan klasse RA2 van de norm NBN EN 12899-1 of gelijkwaardig.
Voor type IId (kegels) voldoet de retroreflectie van de afwisselend rode en witte strepen aan de klasse R2A van de norm NBN EN 13422 of gelijkwaardig.
Afmetingen zijn in millimeters.
TYPE I. Bakens voor de signalisatie vóór het werk
Type Ia.2. Rechts van de bestuurder Type Ib.2. Links van de bestuurder
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13102)
TYPE II. Bakens voor zijdelingse signalisatie
Type IIc Type IId. Kegels
(Beeld niet opgenomen om technische redenen, zie B.St. van 11-02-2021, p. 13103)
TYPE III. Bakens of vasthoudinrichting voor fysieke afscheiding.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-8486f8462bd69beb9967c27f (cited by lk-a634ac50-fd2f-4ab2-a9cb-305423251d05, lk-bc801d32-2a8e-4646-8705-06b3074457ff)

```text
6) hoger dan 100 kW: 17.400 euro + 60 euro * (vermogen-100) met een maximum van 23.500 euro
";
2° in het vierde lid wordt de zinsnede "of een lucht-waterwarmtepomp" vervangen door de zinsnede ", een lucht-waterwarmtepomp of een hybride lucht-waterwarmtepomp".]1
----------
(1)<BVR 2022-05-20/19, art. 21, 002; Inwerkingtreding : 01-07-2022>
```

### flemish-single-desk-premiums-decree-2022-02-04 p-6ce5dd2390983c235d4ca200 (cited by lk-a634ac50-fd2f-4ab2-a9cb-305423251d05, lk-bc801d32-2a8e-4646-8705-06b3074457ff; excerpt; retrieve the complete passage with source.passages)

```text
Art. 22. In titel VI, hoofdstuk IV, afdeling I, onderafdeling 1, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en het laatst gewijzigd bij het besluit van 9 juli 2021, wordt een artikel 6.4.1/5/2 ingevoegd, dat luidt als volgt:
"Art. 6.4.1/5/2. § 1. Elke elektriciteitsdistributienetbeheerder verleent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen in het Vlaamse Gewest die aangesloten zijn op het elektriciteitsdistributienet en op de aanvraagdatum minstens 15 jaar oud zijn, een premie van maximaal 20.000 euro voor de energiezuinige aanpassing van de binnenverlichting, uitgevoerd door een aannemer.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties, vermeld in het eerste lid, of de uitvoerders respectievelijk aannemers van die werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de premie voor de energiezuinige aanpassing van de binnenverlichting. De minister stelt de hoogte van de premie vast aan de hand van de technische prestaties en het geïnstalleerde vermogen van de installatie.
De ouderdom van het gebouw wordt gecontroleerd aan de hand van de aansluitingsdatum op het elektriciteitsdistributienet of op basis van de meest recente gegevens van de Federale Overheidsdienst Financiën. Bij betwisting geldt de oudste van de twee data.
§ 2. Elke elektriciteitsdistributienetbeheerder verleent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen in het Vlaamse Gewest die op datum van de premieaanvraag minstens 5 jaar oud zijn, een premie als een uitgevoerde energiestudie of energieaudit aantoont dat een investering in het gebouw een belangrijke energiebesparing oplevert in vergelijking met de bestaande situatie en als die investering ook daadwerkelijk is uitgevoerd.
De premie bedraagt 0,035 euro per bespaarde kWh primaire energie, zoals berekend in de energiestudie of energieaudit, tot maximaal 25.000 euro per project en per jaar, als de terugverdientermijn van de investering langer is dan twee jaar. In geval van nieuwe installaties of uitbreidingen worden alleen de meerkosten en de meerbesparing ten opzichte van de standaardinvestering in rekening gebracht. De elektriciteitsdistributienetbeheerder voert een administratieve controle uit op de energiestudies of de energieaudits die bij een premieaanvraag zijn gevoegd. Het VEKA voert steekproefsgewijs inhoudelijke en technische controles uit op de energiestudies of de energieaudits die bij een premieaanvraag zijn gevoegd. De elektriciteitsdistributienetbeheerder houdt bij het verdere beheer van de premieaanvraag, tot zes maanden na de indiening ervan, rekening met de opmerkingen die het VEKA gemaakt heeft naar aanleiding van een controle. Als na controle blijkt dat de bespaarde hoeveelheid primaire energie verkeerd is berekend in de energiestudie of in de energieaudit, wordt de steun berekend op basis van de gecorrigeerde hoeveelheid primaire energiebesparing. Als na controle blijkt dat de terugverdientermijn kleiner is dan of gelijk is aan twee jaar, wordt de premie tot 0 euro teruggebracht.
Het VEKA kan nadere regels vastleggen over de manier waarop de terugverdientermijn en de primaire energiebesparing in de energiestudie of energieaudit moeten worden berekend.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties of de uitvoerders respectievelijk plaatsers van die werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de investeringssteun.
De premie kan niet worden toegekend voor de maatregelen, vermeld in artikel 6.4.1/5, artikel 6.4.1/5/1 en artikel 6.4.1/5/2, § 1, en kan niet worden gecumuleerd met andere premies of groenestroomcertificaten of warmtekrachtcertificaten van de Vlaamse overheid voor dezelfde investering. Cumulatie met waarborgen die verleend zijn door de Vlaamse overheid, of ecologiesteun voor dezelfde investering is wel toegelaten.
§ 3. Elke elektriciteitsdistributienetbeheerder verleent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen die zijn aangesloten op het elektriciteitsdistributienet, een premie van 12 euro per m2 dakoppervlakte voor de gelijktijdige investering in de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak en de plaatsing van een nieuwe fotovoltaïsche installatie op het dak van een gebouw op de eigen site en waarbij de oppervlakte van de nieuw geplaatste fotovoltaïsche zonnepanelen in verhouding tot de totale gesaneerde dakoppervlakte minstens 10% bedraagt. De premie wordt begrensd tot 50% van de investeringskosten aangaande de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak en de afvoer van het asbesthoudend materiaal, vermeld op de betreffende facturen, exclusief btw.
De premie, vermeld in het eerste lid, kan alleen worden toegekend als het gebouw is aangesloten op het elektriciteitsdistributienet voor 1 januari 2006 of als de aanvraag van een stedenbouwkundige vergunning voor het gebouw dateert van voor 1 januari 2006. Een herbouw, vermeld in artikel 1.1.1, 47/2°, komt niet in aanmerking.
De premie, vermeld in het eerste lid, kan alleen worden toegekend als de fotovoltaïsche installatie wordt geplaatst of gevalideerd door een persoon die beschikt over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 1°.
De premie, vermeld in het eerste lid
[... 2891 characters after]
```

### flemish-single-desk-premiums-decree-2022-02-04 p-1a60af34109104b553abeeed (context by lk-a634ac50-fd2f-4ab2-a9cb-305423251d05)

```text
1° het ingevulde aanvraagformulier met minstens de volgende vermeldingen:
a) het aantal nieuw geplaatste fotovoltaïsche zonnepanelen;
b) de oppervlakte per nieuw geplaatst fotovoltaïsch zonnepaneel;
c) het g-nummer dat door de elektriciteitsdistributienetbeheerder toegekend wordt aan de fotovoltaïsche installatie bij aanmelding;
d) een verklaring dat de fotovoltaïsche zonnepanelen werden geplaatst op het dak van een gebouw op de eigen site;
e) een verklaring dat de persoon die de kwaliteitsvolle uitvoering van de plaatsing van de fotovoltaïsche zonnepanelen valideert, beschikt over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 1°, alsook het certificeringsnummer van deze persoon;
2° de door de aannemer ingevulde en ondertekende attesten en de facturen die samen met het aanvraagformulier meegeleverd worden en die betrekking hebben op de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak en de afvoer van het asbesthoudend materiaal, die samen minstens volgende vermeldingen bevatten:
a) de kostprijs van de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak;
b) de kostprijs van de afvoer van het asbesthoudend materiaal;
c) de asbesthoudende dak- of onderdakoppervlakte in vierkante meter per type asbesthoudend materiaal (asbestcement onderdak, dakleien, golfplaten) dat werd verwijderd;
d) de datum van aangifte gevaarlijke werken 30bis bij de Sociale Zekerheid of de datum van melding van de uitvoering van de asbestverwijdering bij de FOD Werkgelegenheid, Arbeid en Sociaal Overleg, conform de bepalingen in de Codex over het welzijn op het werk;
e) een verklaring dat het asbest volledig werd verwijderd van het dak of onderdak;
f) een verklaring dat het volledige asbesthoudende dakdeel werd vernieuwd;
g) een verklaring dat de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak betrekking heeft op een niet-verwarmd gebouw, dat geen woning, wooneenheid of woongebouw is;
h) een verklaring dat de persoon die de asbestverwijdering uitvoerde, beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
i) een verklaring dat de uitvoerende werknemers of de zelfstandige aannemer het asbest verwijderde volgens de code van goede praktijk van OVAM "Veilig werken met asbestdaken en -gevels" ofwel de vermelding dat de aannemer lid is van het `Asbestcharter voor dakaannemers'.
In afwijking van het achtste lid, 2°, moeten investeerders die deelnemen aan een sectorprotocol asbestafbouwbeleid waar de aanbesteding voor de afvoer van het asbesthoudend materiaal mee deel van uitmaakt, geen factuur voorleggen voor wat betreft de afvoer van het asbesthoudend materiaal.
Per gebouw, vermeld in het eerste lid, kan maar één premie voor de gelijktijdige asbestverwijdering en plaatsing van een fotovoltaïsche installatie worden toegekend.
§ 4. De beheerder van het plaatselijk vervoernet van elektriciteit verleent aan investeerders in andere gebouwen dan woningen, wooneenheden, woongebouwen of collectieve woongebouwen die zijn aangesloten op het plaatselijk vervoernet van elektriciteit of die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan zijn plaatselijk vervoernet van elektriciteit, investeringssteun voor energiebesparende werkzaamheden in de gebouwen in kwestie, als die gebouwen in het Vlaamse Gewest liggen.
De investeringssteun kan alleen worden toegekend als een uitgevoerde energiestudie of energieaudit aantoont dat een investering in het gebouw een belangrijke energiebesparing oplevert in vergelijking met de bestaande situatie, als de investering een terugverdientermijn heeft die langer is dan twee jaar en als de investering ook daadwerkelijk is uitgevoerd.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-0360603777c6b42f29da643f (context by lk-a634ac50-fd2f-4ab2-a9cb-305423251d05)

```text
Art. 16. In artikel 5.7.1, eerste lid, 1°, o) van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022, worden de woorden "professioneel invorderingsbureau" vervangen door de zinsnede "onderneming die voor rekening van de leverancier onbetaalde schulden minnelijk zal invorderen of die tegen betaling overgenomen schuldvorderingen minnelijk zal invorderen, in het kader van de toepassing van artikel XIX.20, § 1 van het Wetboek van economisch recht".
```

### flemish-energy-climate-amending-decree-2026-05-29 p-7369de9097f82bead196f68d (cited by lk-a634ac50-fd2f-4ab2-a9cb-305423251d05)

```text
Art. 17. In artikel 6.4.1/5/2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 12 december 2025 worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt opgeheven;
2° paragraaf 2 wordt opgeheven;
3° paragraaf 4 wordt opgeheven;
4° in paragraaf 5, eerste lid wordt de zin "De premie vermeld in paragraaf 1, wordt altijd begrensd tot maximum 40% van de in aanmerking komende investeringskosten, exclusief btw." opgeheven;
5° in paragraaf 5, eerste lid wordt de zinsnede "2," opgeheven;
6° in paragraaf 5, eerste lid wordt de zinsnede "en 4," opgeheven;
7° in paragraaf 5, worden het tweede lid tot en met het derde lid opgeheven;
8° in paragraaf 6 wordt de zinsnede "1, 2," opgeheven;
9° in paragraaf 6 wordt de zinsnede "en 4" opgeheven.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-cb907779d5159db7e3920032 (context by lk-a634ac50-fd2f-4ab2-a9cb-305423251d05)

```text
Art. 18. In artikel 6.4.1/6, § 5, eerste lid van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022, wordt de zinsnede "6.4.1/5/2, § 1," vervangen door de zinsnede "6.4.1/5/1,".
```

### flemish-energy-climate-amending-decree-2026-05-29 p-46045bb50572ae134e67d5df (context by lk-a634ac50-fd2f-4ab2-a9cb-305423251d05)

```text
Artikel 35 en 53 zijn uitsluitend van toepassing op alle EPB-dossiers waarvoor op de datum van inwerkingtreding van artikel 53 de definitieve EPB-aangifte nog niet werd ingediend.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-af3bdf0dcf39ffa497ece9d5 (cited by lk-a634ac50-fd2f-4ab2-a9cb-305423251d05)

```text
Art. 69. Artikel 48 treedt in werking op de dag van de bekendmaking ervan in het Belgisch Staatsblad.
Artikelen 31 en 42 treden in werking op 1 juli 2026.
Artikelen 43 tot en met 47 treden in werking op 1 september 2026.
Artikelen 17, 18 en 26 treden in werking op 1 januari 2027.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-737d3511083b71c08399e922 (context by lk-a634ac50-fd2f-4ab2-a9cb-305423251d05)

```text
Art. 70. De Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het klimaat, zijn, ieder wat de eigen bevoegdheid betreft, belast met de uitvoering van dit besluit.
Brussel, 29 mei 2026.
De minister-president van de Vlaamse Regering,
M. DIEPENDAELE
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
H. BONTE
```

### flemish-single-desk-premiums-decree-2022-02-04 p-5dee4fb58c51edc71683b352 (context by lk-a634ac50-fd2f-4ab2-a9cb-305423251d05, lk-bc801d32-2a8e-4646-8705-06b3074457ff, lk-e3d873a3-be88-40e7-87d6-2767c21e8eca, lk-f39dc062-7985-4a65-a7cc-996deb7dba32, lk-ff2573ea-60db-47c5-86b3-615bffb0a200)

```text
Art. 49. Artikel 48 van dit besluit wordt opgeheven.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-e8e046a2d64c8cee7989f67d (cited by lk-a634ac50-fd2f-4ab2-a9cb-305423251d05, lk-bc801d32-2a8e-4646-8705-06b3074457ff, lk-e3d873a3-be88-40e7-87d6-2767c21e8eca, lk-f39dc062-7985-4a65-a7cc-996deb7dba32, lk-ff2573ea-60db-47c5-86b3-615bffb0a200)

```text
Art. 50. De volgende regelgevende teksten treden in werking op 1 juli 2022:
1° het decreet van 19 november 2021 tot wijziging van het Energiedecreet van 8 mei 2009 en de Vlaamse Codex Wonen van 2021;
2° dit besluit, met uitzondering van de artikelen 11 en 21, die in werking treden op een datum die de minister, bevoegd voor de Energie, vaststelt en de artikelen 37, 38, 39, 40, 41 en 42 en 49 die in werking treden op een datum die de minister, bevoegd voor het woonbeleid, vaststelt.
(NOTA : Inwerkingtreding van artikel 37 ; 38 ; 39 ; 40 ; 41 ; 42 ; 49 vastgesteld op 01-07-2022 door MB 2022-06-28/02, art. 10)
```

### flemish-single-desk-premiums-decree-2022-02-04 p-fc021088388a47010cf84a45 (context by lk-a634ac50-fd2f-4ab2-a9cb-305423251d05, lk-bc801d32-2a8e-4646-8705-06b3074457ff, lk-e3d873a3-be88-40e7-87d6-2767c21e8eca, lk-f39dc062-7985-4a65-a7cc-996deb7dba32, lk-ff2573ea-60db-47c5-86b3-615bffb0a200)

```text
Art. 51. De Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het woonbeleid, zijn ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-c4f54c41d235926833206d26 (context by lk-a634ac50-fd2f-4ab2-a9cb-305423251d05, lk-bc801d32-2a8e-4646-8705-06b3074457ff, lk-f39dc062-7985-4a65-a7cc-996deb7dba32)

```text
Art. 45. Tot en met 30 juni 2023 worden de erkende sociale verhuurkantoren die nog niet zijn omgevormd tot woonmaatschappijen, voor de toepassing van boek 5, deel 5, titel 3, hoofdstuk 1, van het Besluit Vlaamse Codex Wonen van 2021 en artikel 35 van dit besluit gelijkgesteld met woonmaatschappijen.
Tot en met 30 juni 2023 worden de erkende sociale huisvestingsmaatschappijen die nog niet zijn omgevormd tot woonmaatschappijen, voor de toepassing van artikel 6.4.1/6, § 6 van het Energiebesluit van 19 november 2010, gelijkgesteld met woonmaatschappijen.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-1697e59ffd9b2af88223e8f9 (cited by lk-a634ac50-fd2f-4ab2-a9cb-305423251d05, lk-bc801d32-2a8e-4646-8705-06b3074457ff)

```text
Art. 46. Met behoud van toepassing van artikel 12.3.7 en 12.3.27 van het Energiebesluit van 19 november 2010 blijven artikel 6.4.1 tot en met 6.4.1/9 van het Energiebesluit van 19 november 2010, in de lezing voorafgaand aan het vervangen of wijzigen ervan bij artikel 6 tot en met 23 van dit besluit, van toepassing op de premies die bij de elektriciteitsdistributienetbeheerders zijn aangevraagd vóór 1 juli 2022.
Investeringen waarvoor door de elektriciteitsdistributienetbeheerder een premie werd toegekend volgens de bepalingen van artikel 6.4.1 tot en met 6.4.1/9 en artikel 12.3.7 van het Energiebesluit van 19 november 2010, in de lezing voorafgaand aan het vervangen of wijzigen ervan bij artikel 6 tot en met 23 van dit besluit, komen niet in aanmerking voor een premie volgens artikel 6.4.1 tot en met 6.4.1/9 en artikel 12.3.7 van het Energiebesluit van 19 november 2010 zoals gewijzigd bij hoofdstuk 2 van dit besluit, noch voor een tegemoetkoming volgens Boek 5, Deel 5, Titel 3, hoofdstuk 1 van het Besluit Vlaamse Codex Wonen van 2021, zoals gewijzigd volgens hoofdstuk 3 van dit besluit.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-e0426e206c5b8e46200ec9d7 (context by lk-a634ac50-fd2f-4ab2-a9cb-305423251d05, lk-bc801d32-2a8e-4646-8705-06b3074457ff)

```text
Art. 47. De bepalingen van boek 5, deel 5, titel 3, hoofdstuk 1, van het Besluit Vlaamse Codex Wonen van 2021, zoals van kracht op 30 juni 2022, blijven van toepassing op de aanvragen tot tegemoetkoming die conform de vermelde bepalingen zijn aangevraagd vóór 1 juli 2022.
```

### flemish-energy-decree-2010 p-00af2ccf78e3347a516ed916 (context by lk-a634ac50-fd2f-4ab2-a9cb-305423251d05)

```text
§ 1. Elke elektriciteitsdistributienetbeheerder verleent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen in het Vlaamse Gewest die aangesloten zijn op het elektriciteitsdistributienet en op de aanvraagdatum minstens 15 jaar oud zijn, een premie van maximaal 20.000 euro voor de energiezuinige aanpassing van de binnenverlichting, uitgevoerd door een aannemer.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties, vermeld in het eerste lid, of de uitvoerders respectievelijk aannemers van die werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de premie voor de energiezuinige aanpassing van de binnenverlichting. De minister stelt de hoogte van de premie vast aan de hand van de technische prestaties en het geïnstalleerde vermogen van de installatie.
De ouderdom van het gebouw wordt gecontroleerd aan de hand van de aansluitingsdatum op het elektriciteitsdistributienet of op basis van de meest recente gegevens van de Federale Overheidsdienst Financiën. Bij betwisting geldt de oudste
van de twee data.
```

### flemish-energy-decree-2010 p-1a0a3b769c70f93de90eae32 (cited by lk-a634ac50-fd2f-4ab2-a9cb-305423251d05)

```text
§ 2. Elke elektriciteitsdistributienetbeheerder verleent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen in het Vlaamse Gewest die op datum van de premie-activatie als vermeld in het tweede lid, minstens 5 jaar oud zijn, een premie als een uitgevoerde energiestudie of energieaudit aantoont dat een investering in het gebouw een belangrijke energiebesparing oplevert in vergelijking met de bestaande situatie en als die investering ook daadwerkelijk is uitgevoerd.
De premie, vermeld in het eerste lid, wordt geactiveerd zodra de investeerder de aanvraag indient en voordat de investering, vermeld in het eerste lid, is uitgevoerd. Om in aanmerking te komen voor de premie, moet de investeerder bij de activatie van de premie een uitgevoerde energiestudie of energieaudit voorleggen. De elektriciteitsdistributienetbeheerder kan een administratieve controle uitvoeren op de energiestudies of de energieaudits die bij een premie-activatie zijn gevoegd. Het VEKA voert na de premie-activatie inhoudelijke en technische controles uit op de premievoorwaarden en op de energiestudies of de energieaudits die bij de premie-activatie zijn gevoegd. Het VEKA beslist, na ontvangst van het ontvankelijke aanvraagdossier, of de investeerder in aanmerking kan komen voor de premie en brengt de aanvrager hiervan op de hoogte.
De aanvraag tot uitbetaling van de premie wordt ingediend nadat de investering is uitgevoerd. Bij de aanvraag tot uitbetaling van de premie worden facturen als bewijs van uitvoering van de investering door de aanvrager ingediend. Enkel investeringen die volledig worden uitgevoerd na de datum van de goedkeuring van de premie-activatie door het VEKA komen in aanmerking voor een definitieve toekenning van de premie. Investeringen in warmte-krachtkoppeling komen niet in aanmerking.
De premie, vermeld in het eerste lid, wordt berekend als een percentage van de meerkosten van de investering ten opzichte van de standaardinvestering. Bij een vervangingsinvestering wordt het louter vervangen van de bestaande situatie gezien als de standaardinvestering, en bedragen de meerkosten de extra kosten die gemaakt worden om meer energiebesparing te realiseren of energie-efficiëntie te verhogen ten opzichte van een standaard vervanging. Bij een nieuwe installatie wordt de volledige investering beschouwd als meerkosten. De premie, vermeld in het eerste lid, is afhankelijk van de berekende interne rentevoet van de maatregel in de energiestudie of energieaudit. Het steunpercentage bedraagt (13 - IRR) * 20 % van de meerkost van de investering, waar 0% steun wordt gegeven bij een investering met een IRR van 13% of hoger en maximaal 60% steun wordt gegeven bij een IRR van 10% of lager. De premie, vermeld in het eerste lid, bedraagt maximaal 100.000 euro per investering met een maximaal cumulatief plafond van 100.000 euro voor drie opeenvolgende belastingjaren per eindafnemer. Als na controle blijkt dat de IRR of de meerkosten verkeerd zijn berekend in de energiestudie of in de energieaudit, wordt de steun berekend op basis van de gecorrigeerde IRR of de meerkosten. Als na controle blijkt dat de interne rentevoet groter is dan of gelijk is aan 13%, wordt de premie tot 0 euro teruggebracht. De tijd tussen de goedkeuring van de premie-activatie door het VEKA en de aanvraag tot uitbetaling van de premie mag maximaal twee jaar bedragen. Bij een langere tijd tussen de goedkeuring van de premie-activatie door het VEKAen de aanvraag tot uitbetaling van de premie wordt de premie tot nul euro teruggebracht.
Het VEKA kan nadere regels vastleggen over de manier waarop de interne rentevoet en de finale energiebesparing in de energiestudie of energieaudit moeten worden berekend.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties of de uitvoerders respectievelijk plaatsers van die werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de investeringssteun.
De premie kan niet worden toegekend voor de maatregelen, vermeld in artikel 6.4.1/5, artikel 6.4.1/5/1 en artikel 6.4.1/5/2, § 1, en kan niet worden gecumuleerd met andere premies of groenestroomcertificaten of warmtekrachtcertificaten van de Vlaamse overheid voor dezelfde investering. Cumulatie met waarborgen die verleend zijn door de Vlaamse overheid, of ecologiesteun voor dezelfde investering is wel toegelaten.
```

### flemish-energy-decree-2010 p-7c2021450c2127cb06af7d50 (context by lk-a634ac50-fd2f-4ab2-a9cb-305423251d05)

```text
§ 3. Elke elektriciteitsdistributienetbeheerder verleent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen die zijn aangesloten op het elektriciteitsdistributienet, een premie van 12 euro per m2 dakoppervlakte voor de gelijktijdige investering in de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak en de plaatsing van een nieuwe fotovoltaïsche installatie op het dak van een gebouw op de eigen site en waarbij de oppervlakte van de nieuw geplaatste fotovoltaïsche zonnepanelen in verhouding tot de totale gesaneerde dakoppervlakte minstens 10% bedraagt. De premie wordt begrensd tot 100% van de investeringskosten aangaande de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak en de afvoer van het asbesthoudend materiaal, vermeld op de betreffende facturen, exclusief btw.
De premie, vermeld in het eerste lid, kan alleen worden toegekend als het gebouw is aangesloten op het elektriciteitsdistributienet voor 1 januari 2006 of als de aanvraag van een stedenbouwkundige vergunning voor het gebouw dateert van voor 1 januari 2006. Een herbouw, vermeld in artikel 1.1.1, 47/2°, komt niet in aanmerking.
De premie, vermeld in het eerste lid, kan alleen worden toegekend als de fotovoltaïsche installatie wordt geplaatst of gevalideerd door een persoon die beschikt over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 1°.
De premie, vermeld in het eerste lid, wordt uitbetaald aan de investeerder in de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak en de afvoer van het asbesthoudend materiaal.
De premie wordt geactiveerd zodra de investeerder tijdens de periode van 1 januari 2022 tot en met 31 december 2029 hiervoor een aanvraag indient bij de elektriciteitsdistributienetbeheerder. Deze aanvraag omvat:
1° het ingevulde aanvraagformulier met minstens de vermelding van het aantal m2 dak waarvan het asbest wordt verwijderd en dat wordt vernieuwd;
2° een ondertekende offerte of ondertekende bestelbon die betrekking heeft op de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak en de afvoer van het asbesthoudend materiaal die dateert vanaf 1 januari 2022 en van maximaal twee jaar voor de aanvraag tot activatie;
3° een voorschotfactuur of voorschotfacturen of eindfactuur of eindfacturen die betrekking hebben op de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak en de afvoer van het asbesthoudend materiaal van minstens 10% van de totale kostprijs voor de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak en de afvoer van het asbesthoudend materiaal die dateert vanaf 1 januari 2022 en van maximaal twee jaar voor de aanvraag tot activatie.
In afwijking van het vijfde lid, 2°, volstaat als bewijs voor de afvoer van het asbesthoudend materiaal voor investeerders die deelnemen aan een sectorprotocol asbestafbouwbeleid waar de aanbesteding voor de afvoer van het asbesthoudend materiaal mee deel van uitmaakt, het bewijs van aanmelding bij dit sectorprotocol.
In afwijking van het vijfde lid, 3°, volstaat voor investeerders die deelnemen aan een sectorprotocol asbestafbouwbeleid waar de aanbesteding voor de afvoer van het asbesthoudend materiaal mee deel van uitmaakt, een voorschotfactuur of eindfactuur voor de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak van minstens 10% van de totale kostprijs voor de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak die dateert vanaf 1 januari 2022 en van maximaal twee jaar voor de aanvraag tot activatie, vermeld in het vijfde lid.
De premie kan pas worden uitbetaald nadat de nieuwe fotovoltaïsche installatie is aangemeld bij de elektriciteitsdistributienetbeheerder of zijn werkmaatschappij, binnen een termijn van drie maanden na indienstname van de nieuwe fotovoltaïsche installatie. De indienstname van de nieuwe fotovoltaïsche installatie is ten vroegste gedateerd op de datum van de eerste factuur die betrekking heeft op de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak en de afvoer van het asbesthoudend materiaal. Deze aanmelding moet gebeuren tussen 1 januari 2022 en 30 september 2031 en binnen de twee jaar na de aanvraag tot activatie, vermeld in het vijfde lid. Ten laatste op 31 december 2031 en binnen de drie maanden na de aanmelding van de fotovoltaïsche installatie, dient de investeerder de aanvraag tot uitbetaling in. Deze aanvraag omvat minstens:
1° het ingevulde aanvraagformulier met minstens de volgende vermeldingen:
a) het aantal nieuw geplaatste fotovoltaïsche zonnepanelen;
b) de oppervlakte per nieuw geplaatst fotovoltaïsch zonnepaneel;
c) het g-nummer dat door de elektriciteitsdistributienetbeheerder toegekend wordt aan de fotovoltaïsche installatie bij aanmelding;
d) een verklaring dat de fotovoltaïsche zonnepanelen werden geplaatst op het dak van een gebouw op de eigen site;
e) een verklaring dat de persoon die de kwaliteitsvolle uitvoering van de plaatsing van de fotovoltaïsche zonnepanelen valideert, beschikt over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 1°, alsook het certificeringsnummer van deze persoon;
2° de door de aannemer ingevulde en ondertekende attesten en de facturen die samen met het aanvraagformulier meegeleverd worden en die betrekking hebben op de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak en de afvoer van het asbesthoudend materiaal, die samen minstens volgende vermeldingen bevatten:
a) de kostprijs van de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak;
b) de kostprijs van de afvoer van het asbesthoudend materiaal;
```

### flemish-energy-decree-2010 p-cff158f23aea70e774ff564a (context by lk-a908c15e-76da-4c3b-82a9-1f5e07d8b632)

```text
§ 3. De stationaire installatie voor elektrochemische opslag van elektriciteit komt in aanmerking voor de premie, vermeld in paragraaf 1, als ze voldoet aan al de volgende technische voorwaarden:
1° de afname en injectie van elektriciteit kunnen apart worden gemeten;
2° ze beschikt over een tweerichtingscommunicatie-interface en heeft de mogelijkheid om het laad- en ontlaadvermogen van de stationaire installatie voor elektrochemische opslag van elektriciteit te sturen in functie van de tijd of op basis van externe signalen;
3° ze wordt niet als een klassieke loodbatterij met waternavulmogelijkheid beschouwd.
De stationaire installatie voor elektrochemische opslag van elektriciteit komt in aanmerking voor de premie, vermeld in paragraaf 1, als ze naast de technische voorwaarden, vermeld in het eerste lid, ook voldoet aan al de volgende voorwaarden:
1° ze is geïnstalleerd door een elektrotechnisch installateur;
2° ze is gekeurd en de aanvrager beschikt over een keuringsbewijs waarin het merk, het type, de opslagtechnologie, de werkelijke capaciteit, uitgedrukt in kWh, het vermogen, uitgedrukt in kW en de wijze van aansluiting zijn opgenomen;
3° ze is aangemeld bij de netbeheerder;
4° ze is aangesloten op een toegangspunt waarop een decentrale productie-installatie voor elektriciteit met een maximaal vermogen van 10 kW of in het geval van een installatie op basis van zonne-energie met een maximaal AC-vermogen van de omvormer(s) van 10 kW is aangesloten, en waarbij een digitale meter of een andere meter die de afname en injectie afzonderlijk kan meten is geplaatst;
5° ...
```

### flemish-energy-decree-2010 p-cea9718b9d51d70189c5fb6a (cited by lk-a908c15e-76da-4c3b-82a9-1f5e07d8b632)

```text
§ 4. De volledige aanvraag van de premie wordt uiterlijk negen maanden na de datum van de indienstname ingediend bij het VEKA aan de hand van een elektronisch aanvraagformulier dat ter beschikking wordt gesteld op de website van de Vlaamse Overheid. De datum van de indienstname is de datum van het AREI-keuringsverslag. Op het elektronisch aanvraagformulier worden in elk geval de EAN-code, het adres waarop de stationaire installatie voor elektrochemische opslag van elektriciteit is geïnstalleerd, de contactgegevens van de aanvrager en het rekeningnummer waarop de premie wordt uitbetaald vermeld.
Bij het elektronisch aanvraagformulier, vermeld in het eerste lid, worden minstens de volgende documenten gevoegd:
1° een kopie van de gedateerde factuur of van het leasecontract, eventueel aangevuld met andere documenten, waaruit het onderscheid blijkt tussen de kosten, vermeld in paragraaf 2, tweede en derde lid, enerzijds en eventuele andere kosten anderzijds;
2° een kopie van het elektrisch keuringsattest;
3° een verklaring op eer waarin de elektrotechnisch installateur verklaart over welke type batterij het gaat, de bruikbare capaciteit ervan, de investeringskost van de stationaire installatie voor elektrochemische opslag zoals vermeld in paragraaf 2, indien van toepassing de kostprijs van de hybride omvormer, en dat er een tweerichtingscommunicatie-interface aanwezig is.
Het VEKA behandelt de aanvragen in de volgorde waarin ze worden ingediend. De premies worden toegekend tot het budget voor het betreffende kalenderjaar in kwestie is opgebruikt.
Als op 1 maart premieaanvragen zijn aangemeld voor meer dan 25 percent van het in de begroting beschikbaar gestelde budget, of als op 1 mei premieaanvragen zijn aangemeld voor meer dan 50 percent van het in de begroting beschikbaar gestelde budget, of als op 1 augustus premieaanvragen zijn aangemeld voor meer dan 75 percent van het in de begroting beschikbaar gestelde budget, kan de minister op basis van een cijfermatig onderbouwde evaluatie besluiten het premiebedrag of het premieplafond voor toekomstige premieaanvragen gedurende het lopende jaar verlagen.
Voor toepassing van elk premiejaar of -periode bepaalt de datum van de indienstname, vermeld in het eerste lid, het premiebedrag en de premievoorwaarden die voor dat premiejaar of -periode van toepassing zijn.
Voor installaties die in dienst zijn genomen in 2021, bepaalt, in afwijking van het vijfde lid, de datum van de eerste volledige aanvraag, vermeld in het eerste lid, het premiebedrag en de premievoorwaarden die voor dat premiejaar of -periode van toepassing zijn.
In afwijking van het eerste lid kan voor stationaire installaties voor elektrochemische opslag van elektriciteit die in 2021 in gebruik werden genomen de volledige aanvraag van de premie, vermeld in het eerste lid, uiterlijk vijftien maanden na de datum van de indienstname worden ingediend bij het VEKA.
```

### flemish-energy-decree-2010 p-c4b8ac99435bf3180f9c0d1a (context by lk-a908c15e-76da-4c3b-82a9-1f5e07d8b632)

```text
§ 5. De persoon vermeld in paragraaf 1, tweede lid, 1° of 2°, stort de premie terug als de stationaire installatie voor elektrochemische opslag van elektriciteit binnen tien jaar na de aanmelding wordt vervreemd, behalve in geval van eigendomsoverdracht van het onroerend goed, of als de leasing binnen tien jaar na de start van de leasing wordt beëindigd. De premie moet eveneens worden teruggestort als niet voldaan is aan de voorwaarden, vermeld in paragraaf 3, eerste lid.
De eigenaar, de lessee en de leasemaatschappij in kwestie van de stationaire installatie voor elektrochemische opslag van elektriciteit brengen het VEKA op de hoogte als de eigendom of de leasing wordt beëindigd als vermeld in het eerste lid.
```

### flemish-energy-decree-2010 p-59158106302db4e3645b9a91 (context by lk-a908c15e-76da-4c3b-82a9-1f5e07d8b632)

```text
1° waterrijke gebieden, tenzij is aangetoond dat de oogst van de grondstoffen noodzakelijk is voor het behoud of beheer van het waterrijke gebied;
2° land dat na 1 januari 2008 is geconverteerd van waterrijk gebied naar andere (drogere) ecosystemen;
3° hout uit productiebossen (inclusief houtplantages) die vanaf 1 januari 2008 zijn aangelegd door middel van conversie van (semi) natuurlijke bossen;
4° rondhout uit een bos met een rotatieperiode van meer dan veertig jaar, tenzij er gedocumenteerd bewijs is dat alleen een beperkt deel van de waarde van het gekapte hout (i.e. op volumebasis minder dan de helft van het gekapte rondhout op jaarbasis) gebruikt wordt voor de productie van bio-energie (exclusief dunningshout);
5° stronken, met uitzondering van de stronken die om een andere reden dan de hout- of biomassaproductie moeten worden verwijderd, zoals bijvoorbeeld voor de aanleg van wegen;
6° houtblokken die geschikt zijn voor verzaging conform de lokale gangbare standaard.
De minister kan nadere regels vastleggen betreffende de manier waarop aangetoond kan worden dat aan de voorwaarden 1° tot en met 6°, vermeld in het eerste lid, wordt voldaan, en legt dit ministerieel besluit voorafgaand aan de ondertekening als mededeling voor aan de Vlaamse Regering.
§ 1/8. ...
§ 1/9. ....
§ 1/10. Bij het gebruik van biomassa wordt uitgegaan van beste praktijken voor de instandhouding of verbetering van de bodem en de bodemkwaliteit met het oog op de productie of de beheerdoelstellingen die zijn vastgelegd in een toezicht- of beheerplan van de exploitanten of de bevoegde autoriteit.
De minister kan nadere regels vastleggen betreffende de afbakening van beste praktijken zoals vermeld in het eerste lid, en legt dit ministerieel besluit voorafgaand aan de ondertekening als mededeling voor aan de Vlaamse Regering.
```

### flemish-energy-decree-2010 p-c381791c9aef7f416c1ded18 (cited by lk-a908c15e-76da-4c3b-82a9-1f5e07d8b632)

```text
§ 1. In dit artikel wordt verstaan onder stationaire installatie voor elektrochemische opslag van elektriciteit: een vast opgestelde installatie die bestaat uit een of meer elektrochemische cellen waarmee elektrische energie wordt afgenomen van het netwerk of de binneninstallatie waaraan ze gekoppeld is, om die elektrische energie op een later moment terug te voeden aan het netwerk of de binneninstallatie waaraan ze gekoppeld is.
Onder de voorwaarden vermeld in de Verordening 1407/2013/EU voert het Vlaamse Gewest een premie voor een nieuwe stationaire installatie voor elektrochemische opslag van elektriciteit in. Het VEKA verleent die premie binnen de perken van de op de uitgavenbegroting voor dat jaar ingeschreven middelen en van de middelen van het Energiefonds en tot het budget is opgebruikt aan de volgende personen:
1° natuurlijke personen, met inbegrip van de natuurlijke personen die koopman zijn of een zelfstandig beroep uitoefenen, die eigenaar of lessee zijn van een decentrale productie-installatie voor elektriciteit om een stationaire installatie voor elektrochemische opslag aan te schaffen, op voorwaarde dat die wordt aangesloten op het elektriciteitsdistributienet in het Vlaamse Gewest;
2° natuurlijke personen, met inbegrip van de natuurlijke personen die koopman zijn of een zelfstandig beroep uitoefenen, die eigenaar of lessee zijn van een decentrale productie-installatie voor elektriciteit om een stationaire installatie voor elektrochemische opslag te leasen, op voorwaarde dat de ze gedomicilieerd zijn in het Vlaamse Gewest, de installatie wordt aangesloten op het elektriciteitsdistributienet in het Vlaamse Gewest en het leasecontract een periode van minstens tien jaar omvat.
Per gebouw kan maximaal één premie, als vermeld in het tweede lid, elke tien jaar worden toegekend, met uitzondering van het geval van een eigendomsoverdracht van een onroerend goed waarbij voorafgaand aan de eigendomsoverdracht de installatie werd verwijderd. De premie wordt toegekend tot en met 31 maart 2023.
```

### flemish-energy-decree-2010 p-c823be2aa94c14e14611c5a3 (cited by lk-a908c15e-76da-4c3b-82a9-1f5e07d8b632)

```text
§ 2. De premie voor de aankoop of leasing van een stationaire installatie voor elektrochemische opslag van elektriciteit bedraagt:
Indienstname 2021 2022 1/01/2023-31/03/2023
0 tot 4 kWh €300 €225 €150
4 tot 6 kWh €300 €187,50 €125
6 tot en met 9 kWh €250 €150 /
De premie wordt berekend op basis van de geïnstalleerde capaciteit van de stationaire installatie voor elektrochemische opslag van elektriciteit uitgedrukt in kilowattuur voor de eerste 4 kilowattuur, en wordt verhoogd op basis van extra geïnstalleerde capaciteit van de stationaire installatie voor elektrochemische opslag van elektriciteit uitgedrukt in kilowattuur bovenop de eerste 4 kilowattuur en tot maximaal 6 kilowattuur. In 2021 en 2022 wordt de premie nogmaals verhoogd op basis van extra geïnstalleerde capaciteit van de stationaire installatie voor elektrochemische opslag van elektriciteit uitgedrukt in kilowattuur bovenop de 6 kilowattuur en dit tot maximaal 9 kilowattuur. De premie bedraagt maximaal 2550 euro in 2021, 1725 euro in 2022 en 850 euro vanaf 1 januari 2023 tot en met 31 maart 2023. De premie kan echter nooit meer bedragen dan 40% van de investeringskosten.
In geval van aankoop, worden onder de investeringskosten, vermeld in het eerste lid, volgende kosten verstaan:
1° de aankoopprijs van de stationaire installatie voor elektrochemische opslag, inclusief btw;
2° de installatie- en plaatsingskosten van de stationaire installatie voor elektrochemische opslag;
3° de kostprijs van de omvormer. In het geval van een hybride omvormer voor zowel een productie-installatie op basis van zonne-energie en installatie voor elektrochemische opslag van elektriciteit, wordt voor premieaanvragen ingediend tot en met 31 december 2021 50% van de kostprijs van de omvormer in rekening gebracht.
In geval van leasing worden onder de investeringskosten, vermeld in het eerste lid, de totale leasingkosten verstaan gedurende de eerste tien jaar van het leasecontract.
```

### flemish-rainwater-decree-2023 p-0b10f6680b331fa6ea4ad361 (context by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Hoofdstuk 5. Wijzigingsbepalingen (... - ...)
```

### flemish-rainwater-decree-2023 p-4dc82e955b7e7db11736821e (cited by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Artikel 13. ( 02/10/2023 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Wijzigt 16/07/2010 Besluit van de Vlaamse Regering tot bepaling van [stedenbouwkundige] handelingen waarvoor geen [omgevingsvergunning] nodig is 2.1.
Inhoud
In artikel 2.1 van het besluit van de Vlaamse Regering van 16 juli 2010 tot bepaling van stedenbouwkundige handelingen waarvoor geen omgevingsvergunning nodig is, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 17 juli 2020, worden de volgende wijzigingen doorgevoerd:
1° aan punt 8° wordt de volgende zinsnede toegevoegd:
“en voor zover het hemelwater dat op de niet-overdekte constructies valt, op natuurlijke wijze op het eigen goed in de bodem infiltreert”;
2° het punt 9° wordt vervangen door wat volgt:
“9° de strikt noodzakelijke toegangen tot en opritten naar het gebouw of de gebouwen, voor zover het hemelwater dat erop valt, op natuurlijke wijze op het eigen goed in de bodem infiltreert. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten;”;
3° aan punt 11° wordt de volgende zin toegevoegd:
“Het hemelwater dat op de bijgebouwen valt, infiltreert op natuurlijke wijze op het eigen goed in de bodem;”.
```

### flemish-rainwater-decree-2023 p-8faf2910091eda98ca68b45c (cited by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Artikel 14. ( 02/10/2023 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Wijzigt 16/07/2010 Besluit van de Vlaamse Regering tot bepaling van [stedenbouwkundige] handelingen waarvoor geen [omgevingsvergunning] nodig is 3.1.
Inhoud
In artikel 3.1 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2014, 15 juli 2016 en 7 mei 2021, wordt het punt 8° vervangen door wat volgt:
“8° de strikt noodzakelijke toegangen tot en opritten naar het gebouw of de gebouwen, voor zover het hemelwater dat erop valt, op natuurlijke wijze op het eigen goed in de bodem infiltreert. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten;”.
```

### flemish-rainwater-decree-2023 p-2b787a53633803d64dc26bf8 (context by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Artikel 15. ( 02/10/2023 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Wijzigt 16/07/2010 Besluit van de Vlaamse Regering tot bepaling van [stedenbouwkundige] handelingen waarvoor geen [omgevingsvergunning] nodig is 4.4.
Inhoud
Aan artikel 4.4 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 15 juli 2016, wordt een punt 6° toegevoegd, dat luidt als volgt:
“6° het hemelwater dat op de constructies valt, infiltreert op natuurlijke wijze op het eigen goed in de bodem.”.
```

### flemish-rainwater-decree-2023 p-ed6c05103523fcca6b93f65d (cited by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Artikel 16. ( 02/10/2023 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Wijzigt 16/07/2010 Besluit van de Vlaamse Regering tot bepaling van [stedenbouwkundige] handelingen waarvoor geen [omgevingsvergunning] nodig is 5.2.
Inhoud
In artikel 5.2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 17 januari 2014 en gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015, 15 juli 2016, 7 mei 2021 en 25 november 2022, wordt het punt 3° vervangen door wat volgt:
“3° de strikt noodzakelijke toegangen tot en opritten naar de agrarische bedrijfsgebouwen, inclusief de bedrijfswoning, voor zover het hemelwater dat erop valt, op natuurlijke wijze op het eigen goed in de bodem infiltreert. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten;”.
```

### flemish-rainwater-decree-2023 p-857b0d04ecf6d4978f69fcaa (context by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Artikel 17. ( 02/10/2023 - ... )
Relaties naar artikelen
Type Datum Opschrift Art.
Wijzigt 16/07/2010 Besluit van de Vlaamse Regering tot bepaling van [stedenbouwkundige] handelingen waarvoor geen [omgevingsvergunning] nodig is 8.2.
Inhoud
In artikel 8.2 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 28 september 2018, wordt punt 7° hernomen in de volgende lezing:
“7° het hemelwater dat op de gebouwen, constructies en verhardingen valt, infiltreert op natuurlijke wijze op het eigen goed in de bodem.”.
```

### flemish-permit-free-acts-decree-2010-07-16 p-413f6dff82de3eb96e2d2524 (context by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Art. 1.6.[1 De bepalingen van dit besluit zijn niet van toepassing op handelingen [5 die volledig of gedeeltelijk zijn]5 gelegen in:
1° een vijf meter brede strook, te rekenen vanaf de bovenste rand van het talud van ingedeelde onbevaarbare en bevaarbare waterlopen [2 , alsook in de bedding van deze waterlopen]2;
2° de erfdienstbaarheidszone langs grachten van algemeen belang, opgelegd in toepassing van [5 artikel 23 ter van de wet van 28 december 1967 betreffende de onbevaarbare waterlopen]5;
3° een afgebakende oeverzone als vermeld in [3 artikel 1.1.3., § 2, 46°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018]3.
[4 [5 In afwijking van het eerste lid, is dit besluit]5 van toepassing op handelingen, uitgevoerd door [5 , in opdracht van of na goedkeuring of machtiging van]5 de beheerder van de waterloop of gracht, of op stedenbouwkundige handelingen met betrekking tot afbraak, vermeld in hoofdstuk 13]4.]1
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 5, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2018-09-28/07, art. 9, 012; Inwerkingtreding : 22-11-2018>
(3)<BVR 2019-04-26/48, art. 96, 014; Inwerkingtreding : 01-01-2019>
(4)<BVR 2022-11-25/07, art. 18, 018; Inwerkingtreding : 01-01-2023>
(5)<BVR 2024-06-07/26, art. 2, 021; Inwerkingtreding : 01-01-2025>
HOOFDSTUK 2. - Handelingen in, aan en bij woningen
```

### flemish-permit-free-acts-decree-2010-07-16 p-db62df27f549c3d1595f9a97 (cited by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Art. 2.1.[3 Een omgevingsvergunning voor stedenbouwkundige handelingen]3 is niet nodig voor de volgende handelingen [6 in, aan en bij hoofdzakelijk vergunde of vergund geachte woningen]6 :
1° [6 gebruikelijke ondergrondse constructies, tenzij die strijdig zijn met een goedgekeurd rooilijnplan, een in een goedgekeurd rooilijnplan opgenomen achteruitbouwstrook of een goedgekeurd onteigeningsplan]6;
2° [7 handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysieke bouwvolume te wijzigen.]7 [8 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]8;
2/1° [7 het aanbrengen van isolatie, met inbegrip van de gebruikelijke afwerking ervan, aan de buitenzijde van gevels en daken tot een maximum van 26 centimeter, voor zover de rooilijn niet overschreden wordt]7;
3° [7 zonnepanelen of zonneboilers die aan een van volgende voorwaarden voldoen:
a) ze zijn geplaatst op een plat dak, tot maximaal 1 meter boven de dakrand;
b) ze zijn geïntegreerd in of op het hellende dakvlak;
c) ze zijn bevestigd op een gevel, met een totale maximale oppervlakte van vier vierkante meter per gevel;
d) ze zijn bevestigd aan een balkonafsluiting]7;
4° [7 binnenverbouwingen.]7 [8 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]8;
5° afsluitingen tot een hoogte van twee meter in de zijtuin en achtertuin;
6° [2 toegangspoorten en open afsluitingen tot een hoogte van twee meter;]2
7° gesloten afsluitingen tot een hoogte van 1 meter in de voortuin;
8° [2 de plaatsing van niet-overdekte constructies in zijtuin en achtertuin, ingeplant tot op 1 meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur, voor zover de gezamenlijke oppervlakte van dergelijke constructies, met inbegrip van alle bestaande niet-overdekte constructies in zijtuin en achtertuin, 80 vierkante meter niet overschrijdt [5 en voor zover het hemelwater dat op de niet-overdekte constructies valt, [6 niet wordt afgevoerd van het eigen terrein]6 ]5]2. [6 De overloop van een zwembad mag worden aangesloten op de riolering]6. [7 Deze vrijstelling geldt niet voor de plaatsing van bovengrondse onderdelen van warmtepompen en airco's]7;
[6 8° /1 de plaatsing van bovengrondse onderdelen van warmtepompen en airco's [7 in de tuin, op een gevel of op een plat dak]7, ingeplant tot op twee meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur;]6
9° [6 de plaatsing in de voortuin van de strikt noodzakelijke toegang tot en oprit naar het gebouw, voor zover het hemelwater dat erop valt, niet wordt afgevoerd van het eigen terrein. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten en waterlopen, behalve de overwelving of inbuizing van een baangracht, [7 vermeld in artikel 12/1.3]7]6]4;
9° /1 [7 ...]7;
10° de plaatsing van allerhande kleine tuinconstructies zoals tuinornamenten, brievenbussen, barbecues en speeltoestellen;
11° van het hoofdgebouw vrijstaande niet voor verblijf bestemde bijgebouwen, met inbegrip van carports, in de zijtuin tot op 3 meter van de perceelsgrenzen of in de achtertuin tot op 1 meter van de perceelsgrenzen. De vrijstaande bijgebouwen kunnen in de achtertuin ook op of tegen de perceelsgrens geplaatst worden als ze tegen een bestaande scheidingsmuur opgericht worden en als de bestaande scheidingsmuur niet gewijzigd wordt. De totale oppervlakte blijft beperkt tot maximaal 40 vierkante meter per goed, met inbegrip van alle bestaande vrijstaande bijgebouwen. [1 De maximale hoogte is beperkt tot 3,5 meter]1 [5 .Het hemelwater dat op de bijgebouwen valt, [6 wordt niet afgevoerd van het eigen terrein]6]5;
12° het opslaan van allerhande bij de woning horende materialen en materieel met een totaal maximaal volume van 10 kubieke meter, niet Het hemelwater dat op de bijgebouwen valt, infiltreert op natuurlijke wijze op het eigen goed in de bodemzichtbaar vanaf de openbare weg;
```

### flemish-permit-free-acts-decree-2010-07-16 p-198352833445d4dccfdc8429 (cited by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
13° het plaatsen van één verplaatsbare inrichting die voor bewoning kan worden gebruikt, zoals één woonwagen, kampeerwagen of tent, niet zichtbaar vanaf de openbare weg, zonder er effectief te wonen;
[2 14° [6 gebruikelijke technische constructies aan of op een woning, op voorwaarde dat ze niet meer dan drie meter boven de nok van de woning uitsteken]6. [7 Deze vrijstelling geldt niet voor de plaatsing van zonnepanelen en zonneboilers, bovengrondse onderdelen van warmtepompen en airco's]7;
15° de plaatsing van elektrische laadpalen;
16° de plaatsing van glasbollen, kledingcontainers en andere boven- of ondergrondse houders voor de selectieve verzameling en ophaling van afval, voor zover de gezamenlijke oppervlakte kleiner is dan tien vierkante meter.]2
----------
(1)<BVR 2014-01-17/15, art. 2, 004; Inwerkingtreding : 28-02-2014>
(2)<BVR 2016-07-15/42, art. 6, 008; Inwerkingtreding : 29-09-2016>
(3)<BVR 2015-11-27/29, art. 666, 009; Inwerkingtreding : 23-02-2017>
(4)<BVR 2021-05-07/18, art. 38, 016; Inwerkingtreding : 08-07-2021>
(5)<BVR 2023-02-10/14, art. 13, 019; Inwerkingtreding : 02-10-2023>
(6)<BVR 2024-06-07/26, art. 3, 021; Inwerkingtreding : 24-08-2024>
(7)<BVR 2026-02-06/03, art. 2, 023; Inwerkingtreding : 01-03-2026>
(8)<BVR 2026-07-10/20, art. 14, 024; Inwerkingtreding : 05-09-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-2c42d51a7592efffe0efb834 (context by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Art. 2.2.De vrijstelling, vermeld in artikel 2.1, geldt alleen als de handelingen voldoen aan al de volgende voorwaarden :
1° [3 de handelingen, vermeld in [5 artikel 2.1, 1° tot en met 5°]5, [4 8° tot en met 9°]4, [5 11° tot en met 14°]5 en 16°, worden volledig uitgevoerd binnen een straal van 30 meter van [4 de betrokken hoofdzakelijk]4 vergunde of vergund geachte residentiële woning of bedrijfswoning;]3
2° er wordt geen vergunningsplichtige functiewijziging doorgevoerd;
3° het aantal woongelegenheden blijft ongewijzigd;
4° [3 ...]3
5° de handelingen, vermeld in art. 2.1, 8°, 11°, 12° en 13° zijn niet gesitueerd in ruimtelijk kwetsbaar gebied [1 , met uitzondering van parkgebied]1;
[5 6° de handelingen, vermeld in artikel 2.1, 2°, 2/1°, 3°, c) en d), van dit besluit, worden niet uitgevoerd:
a) in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972;
b) aan gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar die niet beschermd zijn]5.
----------
(1)<BVR 2014-01-17/15, art. 3, 004; Inwerkingtreding : 28-02-2014>
(2)<BVR 2015-02-27/14, art. 7, 006; Inwerkingtreding : 01-05-2015>
(3)<BVR 2016-07-15/42, art. 7, 008; Inwerkingtreding : 29-09-2016>
(4)<BVR 2024-06-07/26, art. 4, 021; Inwerkingtreding : 24-08-2024>
(5)<BVR 2026-02-06/03, art. 3, 023; Inwerkingtreding : 01-03-2026>
HOOFDSTUK 3. - Handelingen in, aan en bij andere gebouwen dan woningen
```

### flemish-permit-free-acts-decree-2010-07-16 p-38265b790236627d547b1344 (cited by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Art. 3.1.[2 Een omgevingsvergunning voor stedenbouwkundige handelingen]2 is niet nodig voor de volgende handelingen [5 in, aan en bij hoofdzakelijk vergunde of vergund geachte gebouwen, die geen woningen zijn]5 :
1° [5 gebruikelijke ondergrondse constructies, tenzij die strijdig zijn met een goedgekeurd rooilijnplan, een in een goedgekeurd rooilijnplan opgenomen achteruitbouwstrook of een goedgekeurd onteigeningsplan]5;
2° [6 handelingen aan gevels en daken, zonder de energieprestatie van het gebouw te verslechteren en zonder het fysiek bouwvolume te wijzigen.]6 [7 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]7;
2/1° [6 het aanbrengen van isolatie, met inbegrip van de gebruikelijke afwerking ervan, aan de buitenzijde van gevels en daken tot een maximum van 26 centimeter, voor zover de rooilijn niet overschreden wordt]6;
3° [6 zonnepanelen of zonneboilers die aan een van de volgende voorwaarden voldoen:
a) ze zijn geplaatst op een plat dak, tot maximaal 1 meter boven de dakrand;
b) ze zijn geïntegreerd in of op het hellende dakvlak;
c) ze zijn bevestigd op een gevel, met een totale maximale oppervlakte van vier vierkante meter per gevel;
d) ze zijn bevestigd aan een balkonafsluiting]6;
4° [6 binnenverbouwingen.]6 [7 Als de handelingen gepaard gaan met stabiliteitswerken geldt de vrijstelling alleen als een architect wordt aangesteld voor het ontwerp en de controle van de handelingen]7;
5° afsluitingen tot een hoogte van twee meter in de zijtuin en achtertuin;
6° [1 toegangspoorten en open afsluitingen tot een hoogte van twee meter;]1
7° gesloten afsluitingen tot een hoogte van 1 meter in de voortuin;
[1 7° /1. open afsluitingen en toegangspoorten tot een hoogte van drie meter in een afgebakend zeehavengebied;]1
[5 7° /2 de plaatsing van bovengrondse onderdelen van warmtepompen en airco's [6 in de tuin, op een gevel of op een plat dak]6, ingeplant tot op twee meter van de perceelsgrens of tot tegen een bestaande scheidingsmuur;]5
8° [5 de plaatsing in de voortuin van de strikt noodzakelijke toegang tot en oprit naar het gebouw, voor zover het hemelwater dat erop valt, niet wordt afgevoerd van het eigen terrein. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten en waterlopen, behalve de overwelving of inbuizing van een baangracht, [6 vermeld in artikel 12/1.3 van dit besluit]6]5]3;
[5 8° /1 het aanbrengen van maximaal één overwelving of inbuizing van een baangracht per goed. De lengte van de overwelving of inbuizing bedraagt maximaal vijf meter. De overwelving of inbuizing heeft een minimale binnendiameter van 400 millimeter;]5
9° de plaatsing van seizoensgebonden, niet-overdekte terrassen bij horecazaken;
[1 10° [5 gebruikelijke technische constructies aan of op een gebouw, op voorwaarde dat ze niet meer dan drie meter boven de nok van het gebouw uitsteken]5. [6 Deze vrijstelling geldt niet voor de plaatsing van zonnepanelen en zonneboilers, bovengrondse onderdelen van warmtepompen en airco's]6;
11° de plaatsing van allerhande kleine tuinconstructies zoals tuinornamenten, brievenbussen en barbecues;
```

### flemish-permit-free-acts-decree-2010-07-16 p-965aafa027f24637f6687283 (cited by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
12° de voorlopige opslag van afvalstoffen op hun plaats van productie, indien dit gebeurt in functie van een georganiseerde regelmatige afvoer van de afvalstoffen;
13° de plaatsing van glasbollen, kledingcontainers en andere boven- of ondergrondse houders voor de selectieve verzameling en ophaling van afval, voor zover de gezamenlijke oppervlakte kleiner is dan twintig vierkante meter;
14° de plaatsing van elektrische laadpalen.]1
----------
(1)<BVR 2016-07-15/42, art. 8, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2015-11-27/29, art. 667, 009; Inwerkingtreding : 23-02-2017>
(3)<BVR 2021-05-07/18, art. 39, 016; Inwerkingtreding : 08-07-2021>
(4)<BVR 2023-02-10/14, art. 14, 019; Inwerkingtreding : 02-10-2023>
(5)<BVR 2024-06-07/26, art. 5, 021; Inwerkingtreding : 24-08-2024>
(6)<BVR 2026-02-06/03, art. 4, 023; Inwerkingtreding : 01-03-2026>
(7)<BVR 2026-07-10/20, art. 15, 024; Inwerkingtreding : 05-09-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-c05ab76186f3e24bedc530ce (context by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Art. 3.2.De vrijstelling, vermeld in artikel 3.1, geldt enkel als de handelingen voldoen aan de volgende voorwaarden :
1° [2 de handelingen, vermeld in [4 artikel 3.1, 1° tot en met 5°]4 en [3 7° /2 tot en met 13°]3, worden volledig uitgevoerd binnen een straal van 30 meter van [3 het betrokken hoofdzakelijk]3 vergund of vergund geacht gebouw;]2
2° er wordt geen vergunningsplichtige functiewijziging uitgevoerd.
3° [2 ...]2;
[4 4° de handelingen, vermeld in artikel 3.1, 2°, 2/1°, 3°, c) en d), van dit besluit, worden niet uitgevoerd:
a) in gebieden die erkend zijn als werelderfgoed of die in de bufferzone van het werelderfgoed liggen conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972;
b) voor gebouwen die opgenomen zijn in de vastgestelde inventaris van bouwkundig erfgoed, vermeld in artikel 4.1.1. van het Onroerenderfgoedbesluit van 16 mei 2014, maar niet beschermd zijn]4.
----------
(1)<BVR 2015-02-27/14, art. 7, 006; Inwerkingtreding : 01-05-2015>
(2)<BVR 2016-07-15/42, art. 9, 008; Inwerkingtreding : 29-09-2016>
(3)<BVR 2024-06-07/26, art. 6, 021; Inwerkingtreding : 24-08-2024>
(4)<BVR 2026-02-06/03, art. 5, 023; Inwerkingtreding : 01-03-2026>
HOOFDSTUK 4. - Handelingen in industriegebied
```

### flemish-permit-free-acts-decree-2010-07-16 p-9ea61b9b53b4a54371e22903 (context by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
1) [5 ...]5 ;
2) een gebied dat erosiegevoelig is;
3) een gebied met middelgrote kans op overstromingen]4;]2
2° open afsluitingen of open afsluitingen met dwarslatten met een maximale hoogte van 2 meter;
3° [6 schuilhokken voor weidedieren. De schuilhokken hebben een maximale hoogte van drie meter. De totale oppervlakte per aaneengesloten groep van percelen in één eigendom is beperkt tot 80 vierkante meter. Als gedurende een periode van vijf opeenvolgende jaren geen weidedieren worden gehouden op de weide, wordt het schuilhok, dat na 1 januari 2026 met toepassing van deze vrijstelling wordt geplaatst, verwijderd]6]1;
[2 4° het aanleggen van een dam uit plantaardige materialen langs de stroomafwaartse perceelsgrens van een erosiegevoelig perceel, op voorwaarde dat de hoogte van de dam beperkt is tot een meter boven het maaiveld.]2
----------
(1)<BVR 2014-01-17/15, art. 5, 004; Inwerkingtreding : 28-02-2014>
(2)<BVR 2016-07-15/42, art. 14, 008; Inwerkingtreding : 29-09-2016>
(3)<BVR 2015-11-27/29, art. 669, 009; Inwerkingtreding : 23-02-2017>
(4)<BVR 2022-11-25/07, art. 19, 018; Inwerkingtreding : 01-01-2023>
(5)<BVR 2024-06-07/26, art. 9, 021; Inwerkingtreding : 24-08-2024>
(6)<BVR 2026-02-06/03, art. 11, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-b9395120f0315534306b1017 (cited by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Art. 5.2.[1 Een [3 omgevingsvergunning voor stedenbouwkundige handelingen]3 is niet nodig voor de plaatsing van de volgende zaken, als ze in agrarisch gebied in de ruime zin liggen :
1° een krengenhuisje;
2° [8 het draineren van een goed om het gebruik of de exploitatie van landbouwgronden mogelijk te maken of te houden, door de aanleg van een geheel van ondergrondse zuig- of moerleidingen, omhullingsmaterialen en eindbuizen en van een geheel van boven- of ondergrondse uitmondingsvoorzieningen, controleputten en hulpstukken, op voorwaarde dat de drainagewerken niet worden uitgevoerd in of op minder dan 500 meter van volgende gebieden:
a) Speciale Beschermingszones;
b) het Vlaams Ecologisch Netwerk;
c) "valleigebied" of "vallei- en brongebied;
d) vastgestelde archeologische zones]8;
[8 2° /1 het omvormen van een bestaande gravitaire drainage naar een peilgestuurde drainage. De bestaande gravitaire drainage is ofwel vergund ofwel gaat het om een drainage als vermeld in punt 2° ;]8
3° [7 de strikt noodzakelijke toegang tot en oprit naar de agrarische bedrijfsgebouwen, inclusief de bedrijfswoning, voor zover het hemelwater dat erop valt, niet wordt afgevoerd van het eigen terrein. Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten en waterlopen, behalve de overwelving of inbuizing van een baangracht, vermeld in punt 3° /1]7 ;
3° /1 [8 het aanleggen, vervangen of herinrichten van perceelsopritten, met inbegrip van de eventueel daarvoor strikt noodzakelijke overwelving of inbuizing van grachten met een maximum van één overwelving of inbuizing per goed of landbouwgoed, voor zover niet gelegen in vastgestelde archeologische zones. De lengte van de overwelving of inbuizing bedraagt maximaal tien meter, als de aanliggende weg een rijbaanbreedte heeft die kleiner is dan vier meter, en maximaal 7,50 meter in de andere gevallen. De overwelving of inbuizing heeft een minimale binnendiameter van 400 millimeter]8;
4° bijenstallen of bijenkorven;
5° [8 ...]8;]1
[2 6° sleufsilo's op voorwaarde dat ze worden opgericht binnen een straal van vijftig meter van het gebouwencomplex van het landbouwbedrijf en er geen afvoer wordt voorzien naar de openbare riolering;
7° de seizoensgebonden opslag van met folie afgedekte groenvoeders op velden buiten ruimtelijk kwetsbaar gebied]2;
[8 8° de plaatsing van één pocketvergister, met aanhorigheden zoals bijhorende verharding, als aan al de volgende voorwaarden is voldaan:
a) de pocketvergister en zijn aanhorigheden hebben een maximale omschrijvende oppervlakte van 200 vierkante meter;
b) de afstand van de pocketvergister tot een bestaand bedrijfsgebouw bedraagt minder dan dertig meter;
c) de pocketvergister valt onder dezelfde indelingsrubriek als de veehouderij en er wordt enkel dierlijk mest afkomstig van deze veehouderij in vermengd zonder bijmenging van afval;
d) de pocketvergister ligt op minstens 40 meter van niet bedrijfseigen bebouwing;
e) de motor moet in een geluidsisolerende motorkast en container worden gezet;
```

### flemish-permit-free-acts-decree-2010-07-16 p-a6594a863b1e57cb3f7822bc (context by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
f) er is een waterslot en fakkel aanwezig op de pocketvergister;
g) de leidingen naar de pocketvergister zijn gesloten;
h) de bodem van de pocketvergister is zo opgebouwd dat water na calamiteiten kan worden opgevangen om later correct te worden afgevoerd;
i) de pocketvergister ligt niet in een vastgestelde archeologische zone;
9° de aanleg van één overdekte vul- en spoelplaats voor landbouwwerktuigen waaronder spuittoestellen als aan al de volgende voorwaarden is voldaan:
a) de vul- en spoelplaats heeft maximale omschrijvende oppervlakte van 150 vierkante meter;
b) de afstand van de vul- en spoelplaats tot een bestaand bedrijfsgebouw bedraagt minder dan dertig meter;
c) het rest- en spoelwater wordt opgevangen;
d) het eventuele hemelwater moet ter plaatse infiltreren;
e) er is geen overloop richting riolering of oppervlaktewater;
f) de vul- en spoelplaats ligt niet in een vastgestelde archeologische zone;
10° het voorzien in wateropslag voor de professionele teelt van landbouwgewassen of voor de professionele veeteelt met een maximaal volume van 200 m3, binnen een straal van vijftig meter van het gebouwencomplex van het landbouwbedrijf. De wateropslag voldoet aan volgende voorwaarden:
a) de wateropslag is niet verbonden met het grondwater;
b) de wanden zijn ofwel begroeid ofwel ingebed in het landschap via een groenscherm;
c) de wateropslag ligt niet in een vastgestelde archeologische zone;
11° de plaatsing van stuwen en andere maatregelen die de snelheid van het afstromende water remmen in onbevaarbare waterlopen en grachten als aan de volgende voorwaarden is voldaan :
a) er is een goedkeuring of machtiging van de waterloopbeheerder
b) de stuw of andere maatregel ligt niet in een vastgestelde archeologische zone]8.
----------
(1)<Ingevoegd bij BVR 2014-01-17/15, art. 6, 004; Inwerkingtreding : 28-02-2014>
```

### flemish-permit-free-acts-decree-2010-07-16 p-efbc60f7dbbe2ee54ad7eb1a (cited by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
(2)<BVR 2016-07-15/42, art. 15, 008; Inwerkingtreding : 29-09-2016>
(3)<BVR 2015-11-27/29, art. 670, 009; Inwerkingtreding : 23-02-2017>
(4)<BVR 2021-05-07/18, art. 40, 016; Inwerkingtreding : 08-07-2021>
(5)<BVR 2022-11-25/07, art. 20, 018; Inwerkingtreding : 01-01-2023>
(6)<BVR 2023-02-10/14, art. 16, 019; Inwerkingtreding : 02-10-2023>
(7)<BVR 2024-06-07/26, art. 10, 021; Inwerkingtreding : 24-08-2024>
(8)<BVR 2026-02-06/03, art. 10, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-3709dc3476f70a80f8c7b245 (context by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Art. 5.3.[1 Een [2 ...]2 omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor de plaatsing van constructies, in agrarisch gebied in de ruime zin als aan al de volgende voorwaarden voldaan is:
1° de constructies staan in functie van de professionele teelt van landbouwgewassen of van de professionele veeteelt;
2° het betreft geen gebouwen [4 ...]4;
3° de constructies worden opgericht binnen een straal van dertig meter van een hoofdzakelijk vergund of vergund geacht landbouwbedrijfsgebouw;
4° de van vergunning vrijgestelde constructies zijn niet groter dan 100 vierkante meter per goed;
5° de constructies liggen op minstens vijf meter van de zijdelingse en achterste perceelsgrenzen;
6° de constructies zijn niet hoger dan tien meter;
7° de constructies liggen niet voor de rooilijn;
8° de handelingen gaan niet gepaard met een ontbossing;
9° [3 ...]3.]1
----------
(1)<Ingevoegd bij BVR 2016-07-15/42, art. 16, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2018-09-28/07, art. 12, 012; Inwerkingtreding : 22-11-2018>
(3)<BVR 2024-06-07/26, art. 11, 021; Inwerkingtreding : 24-08-2024>
(4)<BVR 2026-02-06/03, art. 11, 023; Inwerkingtreding : 01-03-2026>
HOOFDSTUK 6. - Groen
```

### flemish-rainwater-decree-2023 p-4d314f3b8558fb42708b064a (context by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Artikel 21. ( 02/10/2023 - ... )
Dit besluit is niet van toepassing op vergunningsaanvragen en meldingen die voor de datum van de inwerkingtreding van dit besluit worden ingediend.
Dit besluit is niet van toepassing op van vergunning vrijgestelde handelingen die voor de datum van de inwerkingtreding van dit besluit zijn aangevat.
```

### flemish-rainwater-decree-2023 p-79831a29e6baba146fb84b03 (cited by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Artikel 22. ( 02/10/2023 - ... )
Dit besluit treedt in werking op 2 oktober 2023.
De verplichtingen, opgenomen in dit besluit, zijn van toepassing op het openbaar domein op aanvragen voor een omgevingsvergunning, ingediend vanaf 7 januari 2025, met uitzondering van het openbaar domein dat deel uitmaakt van een aanvraag tot omgevingsvergunning voor het verkavelen van gronden.
```

### flemish-rainwater-decree-2023 p-d136b0b9ac76a72317a40337 (context by lk-b3170017-b064-48d7-94f1-e17330faafda)

```text
Artikel 23. ( 02/10/2023 - ... )
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
Vlaamse Codex, officiële website van de Vlaamse Overheid - https://codex.vlaanderen.be
Geconsolideerde versie die geldt op 07/12/2026
```

### flemish-energy-decree-2010 p-4c26f46cce178d2e18018a34 (context by lk-bc7d68d9-1146-4f47-aa24-18e6d4e5f6a7)

```text
*** Als het VEKA in zijn definitieve rapport voor de berekening van de onrendabele toppen en de bandingfactoren, vermeld in artikel 6.2/1.5, vaststelt dat de prijs voor de ingaande stromen gedaald is tot minder dan 15 euro/ton, wordt voor nieuwe aanvragen tot verlenging, ingediend na de publicatie van het definitieve rapport op de website van het VEKA, de prijs voor ingaande stromen gehanteerd uit het meest recente definitieve rapport van het VEKA
3.1.1 M 3.1
Het VEKA legt de waarde vast op basis van de projectparameters. Voor biogas- en biomassainstallaties is de waarde van r gelijk aan 6%. Voor andere technologieën is de waarde van r gelijk aan 3.5%.
3.1.2 M 3.2
...
3.1.3 M 3.3
Het percentage van de verhoogde investeringsaftrek wordt overgenomen zoals gepubliceerd in het Staatsblad.
3.1.4 M 3.4
De marktwaarde van de elektriciteit bij zelfafname of verkoop wordt voor het volgende kalenderjaar vastgesteld door het VEKA op basis van de gemiddelde ENDEX (year ahead) tijdens de meest recente periode van twaalf maanden voor injectie, en op basis van referentiebronnen die vastgesteld worden door het VEKA voor elektriciteit die niet geïnjecteerd wordt. Voor de daaropvolgende jaren wordt deze marktwaarde geïndexeerd.
In afwijking van het eerste lid, wordt voor projecten waarvoor de onrendabele top niet geactualiseerd wordt, zoals bepaald in art. 7.1.4/1, § 4, derde lid van het Energiedecreet, de marktwaarde van de elektriciteit bij zelfafname of verkoop voor het volgende kalenderjaar vastgesteld door het VEKA op basis van de gemiddelde ENDEX (year ahead) tijdens de meest recente periode van 24 maanden voor injectie, en op basis van referentiebronnen die vastgesteld worden door het VEKA voor elektriciteit die niet geïnjecteerd wordt.
3.1.5 M 3.5
Het VEA legt de waarde vast volgens modelparameters zoals gebruikt door VITO of andere referentiebronnen. Parameter b wordt voor alle lopende projecten met startdatum voor 1 januari 2013 geactualiseerd.
```

### flemish-energy-decree-2010 p-bc7d68d911463f477a2418e6 (cited by lk-bc7d68d9-1146-4f47-aa24-18e6d4e5f6a7)

```text
§ 1. Binnen de beschikbare begrotingskredieten stelt het Vlaamse Gewest met een kredietlijn leningen ter beschikking van een energiehuis, dat optreedt als sociale kredietgever, als vermeld in artikel VII.3, § 4, 2°, van het Wetboek van economisch recht.
De leningen, vermeld in het eerste lid, zijn terugbetaalbaar op basis van het aflossingsgedeelte van de mensualiteiten, die door de ontleners, vermeld in het derde lid, aan het energiehuis verschuldigd zijn, met behoud van toepassing van afdeling IV.
Het energiehuis kent een energielening+ toe aan natuurlijke personen die nieuwe eigenaars worden van niet-energiezuinige woningen of appartementen, die vanaf 1 januari 2021 tot en met 31 december 2022 via een erfenis of schenking in volle eigendom worden verworven. Die lening dient ter ondersteuning van de grondige energetische renovatie of de sloop-en-heropbouw van niet-energiezuinige woningen of appartementen onder de voorwaarden, vermeld in artikel 7.9.2/0/1.
Indien ten gevolge de renovatie of de sloop-en-heropbouw het aantal wooneenheden lager zal zijn dan het aantal wooneenheden die voor de start van de renovatie of sloop-en-heropbouw aanwezig waren, dan kunnen slechts energieleningen+ worden verkregen ten belope van maximaal het beoogd aantal wooneenheden na de renovatie of sloop-en-heropbouw. Het aantal wooneenheden voor en na de renovatie of sloop-en-heropbouw wordt bepaald in functie van het aantal beschikbare energieprestatiecertificaten voor de desbetreffende wooneenheden.
De Energielening+ kan niet gecumuleerd worden met de rentesubsidie, vermeld in artikel 7.15.2 tot en met 7.15.5.
```

### flemish-energy-decree-2010 p-cf445c85783899851a888001 (context by lk-bc7d68d9-1146-4f47-aa24-18e6d4e5f6a7)

```text
§ 2. De interestvoet van de energielening+ is gelijk aan de wettelijke rente zoals die geldt op het ogenblik dat de kredietovereenkomst wordt gesloten, met een minimum van 2%.
```

### flemish-energy-decree-2010 p-4821ad1e4800fadc2035e778 (context by lk-bc7d68d9-1146-4f47-aa24-18e6d4e5f6a7)

```text
§ 1. De niet-energiezuinige woning of het niet-energiezuinig appartement ligt in het Vlaamse Gewest.
```

### flemish-energy-decree-2010 p-53b70519656c81c66623aab1 (cited by lk-bc7d68d9-1146-4f47-aa24-18e6d4e5f6a7)

```text
§ 2. De steun wordt verleend onder de ontbindende voorwaarde dat de grondige energetische renovatie of de sloop-en-heropbouw van de niet-energiezuinige woning of het niet-energiezuinige appartement wordt gerealiseerd.
Tegenover de energielening+ van maximaal 30.000 euro staat de resultaatsverbintenis in hoofde van de kredietnemer om binnen de vijf jaar na de datum van het openvallen van de erfenis of het aanvaarden van de schenking, waarvan het bewijs dient geleverd te worden, de niet-energiezuinige woning energetisch te renoveren tot minstens energielabel C en het niet-energiezuinige appartement tot minstens energielabel B.
Tegenover de energielening+ van maximaal 45.000 euro staat de resultaatsverbintenis in hoofde van de kredietnemer om binnen de vijf jaar na de datum van het openvallen van de erfenis of het aanvaarden van de schenking, de niet-energiezuinige woning energetisch te renoveren tot minstens energielabel B en het niet-energiezuinige appartement tot minstens energielabel A.
Tegenover de energielening+ van maximaal 60.000 euro staat de resultaatsverbintenis in hoofde van de kredietnemer om binnen de vijf jaar na de datum van het openvallen van de erfenis of het aanvaarden van de schenking, de niet-energiezuinige woning energetisch te renoveren tot minstens energielabel A.
§ 2/1. In afwijking van paragraaf 2 geldt, indien bij een renovatie of sloop-en-heropbouw meerdere wooneenheden worden gecreëerd, dezelfde energielabel-eis, zoals vermeld in paragraaf 2, voor alle wooneenheden.
```

### flemish-energy-decree-2010 p-df9cdfbef905b42f9ba3b858 (context by lk-bc7d68d9-1146-4f47-aa24-18e6d4e5f6a7)

```text
§ 3. De minister kan nadere regels bepalen met betrekking tot de wijze waarop die verwerving kan worden aangetoond.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-10b8243bc8adc8a568eddf2f (context by lk-bc801d32-2a8e-4646-8705-06b3074457ff)

```text
Art. 18. Artikel 6.4.1/4 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 11 december 2020, wordt vervangen door wat volgt:
"Art. 6.4.1/4. De elektriciteitsdistributienetbeheerder biedt een premie van 200 euro voor energiezuinige huishoudtoestellen:
1° aan elke beschermde afnemer die erom verzoekt, in de vorm van een kortingsbon ter waarde van 200 euro voor de aankoop van een nieuwe energiezuinige koelkast met of zonder vriesvak, een nieuwe energiezuinige wasmachine, een nieuwe energiezuinige diepvriezer of een nieuwe energiezuinige droogkast;
2° aan een niet-commerciële instelling of publiekrechtelijke rechtspersoon die erom verzoekt, in het kader van de verhuur met inbegrepen service- en reparatiekosten op een termijn van tien jaar van een nieuwe energiezuinige koelkast met of zonder vriesvak, een nieuwe energiezuinige wasmachine, een nieuwe energiezuinige diepvriezer of een nieuwe energiezuinige droogkast aan een beschermde afnemer en als die verhuur onderdeel vormt van een traject met het oog op begeleiding bij het aanpakken van energiearmoede.
Het VEKA bepaalt, rekening houdend met de Europese energielabels die aan koelkasten, diepvriezers, droogkasten en wasmachines worden toegekend, het minimale kwaliteitslabel waaraan de toestellen moeten voldoen.
Binnen een periode van vierentwintig maanden kan de premie vermeld in het eerste lid, in de vorm van een kortingsbon voor de aankoop per uitvoeringsadres niet meer dan vier keer worden aangevraagd en maar een keer voor hetzelfde type toestel. Bijkomende aanvragen binnen diezelfde periode komen in geen geval in aanmerking voor de kortingsbonnen vermeld in het eerste lid.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-4bd7238da36d2fdc080c179c (cited by lk-bc801d32-2a8e-4646-8705-06b3074457ff; excerpt; retrieve the complete passage with source.passages)

```text
Art. 19. Artikel 6.4.1/5 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 9 juli 2021, wordt vervangen door wat volgt:
"Art. 6.4.1/5. Aan de investeerder die daarvoor een aanvraag indient, worden premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in andere bestaande gebouwen dan premiewoningen, woongebouwen en collectieve woongebouwen, of gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen:
1° een premie van 4 euro per m2 voor door een aannemer nieuw geplaatste dak- of zoldervloerisolatie, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 4,5 m2K/W bedraagt;
2° een premie van 5 euro per m2 voor door een aannemer nieuw geplaatste spouwmuurisolatie in een buitenmuur, op voorwaarde dat de gebruikte materialen, de plaatsingstechnieken en de plaatsers volledig voldoen aan de STS, vermeld in artikel 1, 1°, van het Koninklijk Besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties, voor de plaatsing van isolatie in spouwmuren;
3° een premie van 30 euro per m2 voor door een aannemer nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 3 m2K/W bedraagt;
4° een premie van 15 euro per m2 voor door een aannemer nieuw geplaatste isolatie aan de binnenkant van een buitenmuur, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt. De uitgevoerde werkzaamheden moeten worden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden, of de isolatiematerialen moeten worden geplaatst door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid als vermeld in artikel 8.5.1, § 1, 8°, van dit besluit. Als de voormelde aannemer niet beschikt over het voormelde certificaat van bekwaamheid, moet de kwaliteitsvolle uitvoering gevalideerd worden door een persoon die beschikt over een certificaat van bekwaamheid als vermeld in artikel 8.5.1, § 1, 8° ;
5° een premie van 6 euro per m2 voor door een aannemer nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt;
6° een premie van 16 euro per m2 voor door een aannemer nieuw geplaatste oppervlakte beglazing, op voorwaarde dat de nieuw geplaatste beglazing een warmtedoorgangscoëfficiënt U van maximaal 1,0 W/m2K heeft.
De premies, vermeld in het eerste lid, worden telkens begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw.
De premie voor nieuw geplaatste dak- of zoldervloerisolatie, vermeld in het eerste lid, 1°, wordt verhoogd met 8 euro per m2 als de plaatsing van de dak- of zoldervloerisolatie wordt voorafgegaan door de verwijdering van asbesthoudende dakbedekking of een asbesthoudend onderdak. De som van de premie, vermeld in het eerste lid, 1°, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw. De verhogingen zijn van toepassing op eindfacturen vanaf 1 januari 2021 tot en met 31 december 2022.
De premie voor nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in het eerste lid, 3°, wordt verhoogd met 8 euro per m2 als de plaatsing van isolatie aan de buitenkant van een buitenmuur wordt voorafgegaan door de verwijdering van asbesthoudende gevelbekleding. De som van de premie, vermeld in het eerste lid, 3°, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw. De verhogingen zijn van toepassing op eindfacturen vanaf 1 januari 2021 tot en met 31 december 2022.
Opdat de verwijdering van asbest, vermeld in het derde en vierde lid, wordt beschouwd als voorafgaand aan de plaatsing van nieuwe isolatie, moet voldaan zijn aan de volgende voorwaarden:
1° de eindfacturen van de investeringen in enerzijds dak- of zoldervloerisolatie of muurisolatie en anderzijds asbestverwijdering liggen niet meer dan twaalf maanden uit
[... 1761 characters after]
```

### flemish-single-desk-premiums-decree-2022-02-04 p-47db456af5ceb687e608594b (cited by lk-bc801d32-2a8e-4646-8705-06b3074457ff)

```text
Art. 20. In titel VI, hoofdstuk IV, afdeling I, onderafdeling 1, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en het laatst gewijzigd bij het besluit van 9 juli 2021, wordt een artikel 6.4.1/5/1 ingevoegd, dat luidt als volgt:
"Art. 6.4.1/5/1. Aan de investeerder die daarvoor een aanvraag indient, worden de volgende premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in andere bestaande gebouwen dan premiewoningen, woongebouwen of collectieve woongebouwen, of gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen:
1° een premie van 200 euro per m2 apertuuroppervlakte voor een door een aannemer nieuw geplaatst thermisch zonnecollectorsysteem voor de productie van sanitair warm water, beperkt tot 20.000 euro per geplaatste installatie;
2° een premie voor een door een aannemer nieuw geplaatste warmtepomp, volgens de volgende criteria:
type warmtepomp premie naargelang het elektrische compressorvermogen dan wel het geïnstalleerde gasvermogen, uitgedrukt in kW
geothermische warmtepomp 1) tot en met 10 kW: 4000 euro
2) hoger dan 10 kW tot en met 25 kW: 4000 euro + 800 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 16.000 euro + 600 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 28.000 euro + 400 euro * (vermogen-45)
5) hoger dan 60 kW tot en met 100 kW: 34.000 euro + 200 euro * (vermogen-60)
6) hoger dan 100 kW: 42.000 euro + 150 euro * (vermogen-100) met een maximum van 57.000 euro
lucht-waterwarmtepomp 1) tot en met 10 kW: 2250 euro
2) hoger dan 10 kW tot en met 25 kW: 2250 euro + 450 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 9000 euro + 345 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 15.900 euro + 240 euro * (vermogen-45)
5) hoger dan 60 kW tot en met 100 kW: 19.500 euro + 165 euro * (vermogen-60)
6) hoger dan 100 kW: 26.100 euro + 90 euro * (vermogen-100) met een maximum van 32.250 euro
lucht-luchtwarmtepomp 1) tot en met 10 kW: 300 euro
2) hoger dan 10 kW tot en met 25 kW: 300 euro + 60 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 1200 euro + 46 euro (vermogen-25)
```

### flemish-single-desk-premiums-decree-2022-02-04 p-3680731ae76994b8848db06e (cited by lk-bc801d32-2a8e-4646-8705-06b3074457ff)

```text
4) hoger dan 45 kW tot en met 60 kW: 2120 euro + 32 euro * (vermogen-45)
5) hoger dan 60 kW tot en met 100 kW: 2600 euro + 18 euro * (vermogen-60)
6) hoger dan 100 kW: 3320 euro + 14 euro * (vermogen-100) met een maximum van 4800 euro
3° een premie voor een door een aannemer nieuw geplaatste warmtepompboiler die uitsluitend gebruikt wordt voor de productie van sanitair warm water en beschikt over een regeling om de warmwatertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te kunnen doen, volgens de volgende criteria:
vermogen premie
tot en met 2 kW 300 euro per geplaatste warmtepompboiler
hoger dan 2 kW 300 euro + 60 euro * (vermogen-2) met een maximum van 3.780 euro per geplaatste warmtepompboiler
Als de warmtepomp wordt geplaatst in een ander gebouw dan een premiewoning, woongebouw of collectief woongebouw, of gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken wordt de premie en, in voorkomend geval, het maximum, vermeld in het eerste lid, 2°, verdubbeld voor premieaanvragen ingediend tot en met 31 december 2025.
De premies, vermeld in het eerste lid, worden telkens begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw. De verdubbeling, vermeld in het tweede lid wordt eveneens beperkt tot 40% van de in aanmerking komende investeringskosten, exclusief btw.
De premies voor een thermisch zonnecollectorsysteem en een warmtepompboiler zijn niet cumuleerbaar met elkaar. De premies voor een geothermische warmtepomp of een lucht-waterwarmtepomp en een warmtepompboiler zijn alleen cumuleerbaar met elkaar als de plaatsing van de warmtepompboiler voorafgaat aan die van de warmtepomp.
De premie, vermeld in het eerste lid, 3°, kan enkel worden aangevraagd tot en met 31 december 2025.
In afwijking van het eerste lid, 1°, is het maximum beperkt tot 10.000 euro en begrensd tot 40% van de in aanmerking komende investeringskosten exclusief btw voor investeringen met eindfactuur tot en met 30 juni 2022.
In afwijking van het eerste lid, 2°, zijn volgende premiebedragen en premievoorwaarden van toepassing voor investeringen in lucht-waterwarmtepompen met eindfactuur tot en met 31 december 2021:
type warmtepomp premie naargelang het elektrische compressorvermogen dan wel het geïnstalleerde gasvermogen, uitgedrukt in kW
lucht-waterwarmtepomp 1) tot en met 10 kW: 1500 euro
2) hoger dan 10 kW tot en met 25 kW: 1500 euro + 300 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 6000 euro + 230 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 10.600 euro + 160 euro * (vermogen-45)
5) hoger dan 60 kW tot en met 100 kW: 13.000 euro + 110 euro * (vermogen-60)
6) hoger dan 100 kW: 17.400 euro + 60 euro * (vermogen-100) met een maximum van 23.500 euro en altijd begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
```

### flemish-single-desk-premiums-decree-2022-02-04 p-99bcb84f4825cd156b62f97d (cited by lk-bc801d32-2a8e-4646-8705-06b3074457ff)

```text
In afwijking van het eerste lid, 3°, moet de warmtepompboiler voor investeringen met eindfactuur tot en met 31 december 2020 niet beschikken over een regeling om de warmwatertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te kunnen doen.
In afwijking van het eerste lid worden de premies, vermeld in het eerste lid, 1°, 2° en 3°, niet verleend aan een afnemer die behoort tot een doelgroep waarvoor de Vlaamse Regering een energiebeleidsovereenkomst definitief heeft goedgekeurd, die de afnemer niet heeft ondertekend of niet naleeft.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden en de installaties, vermeld in het eerste lid, of de uitvoerders van de werkzaamheden, respectievelijk de plaatsers van de installaties moeten voldoen om in aanmerking te komen voor de premies. De minister kan in het kader van de toepassing van de premies, vermeld in het eerste lid, kwaliteitseisen en kwaliteitscontroles opleggen aan installateurs van warmtepompen, thermische zonnecollectorsystemen en warmtepompboilers. De minister kan nadere regels bepalen voor de manier waarop die eisen en controles worden uitgevoerd. De minister kan eisen bepalen waaraan de personen of organisaties die de controles uitvoeren, moeten voldoen. De minister kan bepalen welke investeringskosten in aanmerking komen voor de premies, vermeld in het eerste lid.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-4446943e673b5019ed2288f3 (cited by lk-bc801d32-2a8e-4646-8705-06b3074457ff)

```text
Art. 21.[1 In artikel 6.4.1/5/1 van hetzelfde besluit, worden de volgende wijzigingen aangebracht:
1° aan het eerste lid, 2°, worden drie rijen toegevoegd, die luiden als volgt:
"
Tot en met 31 december 2021 hybride lucht-waterwarmtepomp 1) tot en met 10 kW: 800 euro
2) hoger dan 10 kW tot en met 25 kW: 800 euro + 160 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 3200 euro + 123 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 5660 euro + 85 euro * (vermogen-45)
5) hoger dan 60 kW tot en met 100 kW: 6935 euro + 58 euro * (vermogen-60)
6) hoger dan 100 kW: 9255 euro + 32 euro * (vermogen-100) met een maximum van 12.500 euro
Vanaf 1 januari 2022 tot en met 31 december 2023 hybride lucht-waterwarmtepomp 1) tot en met 10 kW: 2000 euro
2) hoger dan 10 kW tot en met 25 kW: 2000 euro + 400 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 8000 euro + 307,5 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 14.150 euro + 212,5 euro * (vermogen-45)
5) hoger dan 60 kW tot en met 100 kW: 17.337,5 euro + 145 euro * (vermogen-60)
6) hoger dan 100 kW: 23.137,5 euro + 80 euro * (vermogen-100) met een maximum van 31.250 euro
Vanaf 1 januari 2024 hybride lucht-waterwarmtepomp 1) tot en met 10 kW: 1500 euro
2) hoger dan 10 kW tot en met 25 kW: 1500 euro + 300 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 6000 euro + 230 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 10.600 euro + 160 euro * (vermogen-45)
5) hoger dan 60 kW tot en met 100 kW: 13.000 euro + 110 euro * (vermogen-60)
```

### flemish-energy-decree-2010 p-6c7b806b5c9da7a25684c2b7 (cited by lk-bc801d32-2a8e-4646-8705-06b3074457ff)

```text
Aan de investeerder die een niet-commerciële instelling of coöperatieve vennootschap is en die daarvoor een aanvraag indient, worden premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in andere bestaande gebouwen dan premiewoningen, woongebouwen en collectieve woongebouwen, of gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen voor zover men eigenaar is van het desbetreffende gebouw of er een zakelijk recht op gevestigd heeft en het gebouw bestemd is voor eigen gebruik:
1° een premie van 4 euro per m2 voor door een aannemer nieuw geplaatste dak- of zoldervloerisolatie, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 4,5 m2K/W bedraagt;
2° een premie van 5 euro per m2 voor door een aannemer nieuw geplaatste spouwmuurisolatie in een buitenmuur, op voorwaarde dat de gebruikte materialen, de plaatsingstechnieken en de plaatsers volledig voldoen aan de STS, vermeld in artikel 1, 1°, van het Koninklijk Besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties, voor de plaatsing van isolatie in spouwmuren;
3° een premie voor nieuwe isolatie die een aannemer aan de buitenkant van een buitenmuur heeft geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 3 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie
premieaanvragen die vóór 1 juli 2025 zijn ingediend 30 euro per m2
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 15 euro per m2
4° een premie voor nieuwe isolatie die een aannemer aan de binnenkant van een buitenmuur heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 15 euro per m2 de uitgevoerde werkzaamheden worden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden, of de isolatiematerialen worden geplaatst door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie als vermeld in artikel 8.5.1, §1, 8°, van dit besluit. Als die aannemer niet beschikt over het certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie, vermeld in artikel 8.5.1, §1, 8°, van dit besluit, wordt de kwaliteitsvolle uitvoering gevalideerd door een persoon die beschikt over dat certificaat.
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 10 euro per m2
5° een premie van 6 euro per m2 voor door een aannemer nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt;
6° een premie van 16 euro per m2 voor door een aannemer nieuw geplaatste oppervlakte beglazing, op voorwaarde dat de nieuw geplaatste beglazing een warmtedoorgangscoëfficiënt U van maximaal 1,0 W/m2K heeft.
De premies, vermeld in het eerste lid, worden telkens begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw.
De premie voor nieuw geplaatste dak- of zoldervloerisolatie, vermeld in het eerste lid, 1°, wordt verhoogd met 8 euro per m2 als de plaatsing van de dak- of zoldervloerisolatie wordt voorafgegaan door de verwijdering van asbesthoudende dakbedekking of een asbesthoudend onderdak. De som van de premie, vermeld in het eerste lid, 1°, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw. De verhogingen zijn van toepassing op eindfacturen vanaf 1 januari 2021 en aanvragen die vóór 1 juli 2025 zijn ingediend.
De premie voor nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in het eerste lid, 3°, wordt verhoogd met 8 euro per m2 als de plaatsing van isolatie aan de buitenkant van een buitenmuur wordt voorafgegaan door de verwijdering van asbesthoudende gevelbekleding. De som van de premie, vermeld in het eerste lid, 3°, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw. De verhogingen zijn van toepassing op eindfacturen vanaf 1 januari 2021 en aanvragen die vóór 1 juli 2025 zijn ingediend.
Opdat de verwijdering van asbest, vermeld in het derde en vierde lid, wordt beschouwd als voorafgaand aan de plaatsing van nieuwe isolatie, moet voldaan zijn aan de volgende voorwaarden:
1° ...;
2° de eindfactuur van de eerste investering is niet vroeger gedateerd dan 1 januari 2021.
In afwijking van het eerste lid, 3°, bedraagt de premie voor door een aannemer nieuw geplaatste isolatie aan de buitenkant van een buitenmuur 15 euro per m2 voor eindfacturen tot en met 31 december 2020. De premie is begrensd tot 40% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
```

### flemish-energy-decree-2010 p-d7f10e3f5ed7f7517edec9e2 (cited by lk-bc801d32-2a8e-4646-8705-06b3074457ff)

```text
In afwijking van het eerste lid, 6°, bedraagt de premie voor door een aannemer nieuw geplaatste oppervlakte beglazing 8 euro per m2 voor eindfacturen tot en met 31 december 2020. De premie is begrensd tot 40% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, de producten en de gebouwschildelen, vermeld in het eerste, derde en vierde lid, of de uitvoerders van de werkzaamheden, respectievelijk de plaatsers van die werkzaamheden en producten moeten voldoen om in aanmerking te komen voor de premies, vermeld in het eerste lid, 1° tot en met 6°. De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties of de uitvoerders respectievelijk plaatsers van die werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de verhoogde premies, vermeld in het derde en vierde lid. De minister kan nadere regels bepalen voor de wijze waarop de asbestverwijdering kan worden aangetoond en kan de verhoogde isolatiepremies, vermeld in het derde en vierde lid koppelen aan het onderzoek van de haalbaarheid van een zonnedak. De minister kan bepalen welke investeringskosten in aanmerking komen voor de premies, vermeld in het eerste lid.
De premies, vermeld in dit artikel, kunnen uiterlijk tot 28 februari 2026 worden aangevraagd.
```

### flemish-energy-decree-2010 p-6dcf9f3166849e51f554d76b (cited by lk-bc801d32-2a8e-4646-8705-06b3074457ff)

```text
Aan de investeerder die daarvoor een aanvraag indient, worden de volgende premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in andere bestaande gebouwen dan premiewoningen, woongebouwen of collectieve woongebouwen, of gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen voor zover men eigenaar is van het desbetreffende gebouw of er een zakelijk recht op gevestigd heeft en het gebouw bestemd is voor eigen gebruik:
1° een premie van 200 euro per m2 apertuuroppervlakte voor premieaanvragen die vóór 1 juli 2025 zijn ingediend voor een door een aannemer nieuw geplaatst thermisch zonnecollectorsysteem voor de productie van sanitair warm water, beperkt tot 20.000 euro per geplaatste installatie;
2° een premie voor een door een aannemer nieuw geplaatste warmtepomp, volgens de volgende criteria:
datum eindfactuur datum premieaanvraag type warmtepomp premie naargelang het elektrische compressorvermogen dan wel het geïnstalleerde gasvermogen, uitgedrukt in kW
/ / geothermische warmtepomp 1) tot en met 10 kW: 4000 euro
2) hoger dan 10 kW tot en met 25 kW: 4000 euro + 800 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 16.000 euro + 600 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 28.000 euro + 400 euro * (vermogen-45)
5) hoger dan 60 kW tot en met 100 kW: 34.000 euro + 200 euro * (vermogen-60)
6) hoger dan 100 kW: 42.000 euro + 150 euro * (vermogen-100) met een maximum van 57.000 euro
tot en met 31 december 2021 / lucht-waterwarmtepomp 1) tot en met 10 kW: 1500 euro
2) hoger dan 10 kW tot en met 25 kW: 1500 euro + 300 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 6000 euro + 230 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 10.600 euro + 160 euro * (vermogen-45)
5) hoger dan 60 kW tot en met 100 kW: 13.000 euro + 110 euro * (vermogen-60)
6) hoger dan 100 kW: 17.400 euro + 60 euro * (vermogen-100) met een maximum van 23.500 euro
vanaf 1 januari 2022 Tot en met 30 juni 2025 lucht-waterwarmtepomp 1) tot en met 10 kW: 3000 euro
2) hoger dan 10 kW tot en met 25 kW: 3000 euro + 600 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 12.000 euro + 460 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 21.200 euro + 320 euro * (vermogen-45)
```

### flemish-energy-decree-2010 p-99fe2fa32788d88b11a7d188 (cited by lk-bc801d32-2a8e-4646-8705-06b3074457ff)

```text
Vanaf 1 januari 2022 Tot en met 30 juni 2025 hybride lucht-waterwarmtepomp 1) tot en met 10 kW: 2000 euro
2) hoger dan 10 kW tot en met 25 kW: 2000 euro + 400 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 8000 euro + 307,5 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 14.150 euro + 212,5 euro * (vermogen-45)
5) hoger dan 60 kW tot en met 100 kW: 17.337,5 euro + 145 euro * (vermogen-60)
6) hoger dan 100 kW: 23.137,5 euro + 80 euro * (vermogen-100) met een maximum van 31.250 euro
/ Vanaf 1 juli 2025 tot en met 28 februari 2026 hybride lucht-waterwarmtepomp 1) tot en met 10 kW: 1500 euro
2) hoger dan 10 kW tot en met 25 kW: 1500 euro + 300 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 6000 euro + 230 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 10.600 euro + 160 euro * (vermogen-45)
5) hoger dan 60 kW tot en met 100 kW: 13.000 euro + 110 euro * (vermogen-60)
6) hoger dan 100 kW: 17.400 euro + 60 euro * (vermogen-100) met een maximum van 23.500 euro
3° een premie voor een door een aannemer nieuw geplaatste warmtepompboiler die uitsluitend gebruikt wordt voor de productie van sanitair warm water en beschikt over een regeling om de warmwatertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te kunnen doen, volgens de volgende criteria:
criterium vermogen premie
premieaanvragen die vanaf 1 juli 2022 zijn ingediend tot en met 2 kW 900 euro per geplaatste warmtepompboiler
hoger dan 2 kW 900 euro + 180 euro * (vermogen-2) met een maximum van 11.340 euro per geplaatste warmtepompboiler
Als de warmtepomp, vermeld in het eerste lid, 2°, wordt geplaatst in een ander gebouw dan een premiewoning, woongebouw of collectief woongebouw, of gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken wordt:
1° de premie en, in voorkomend geval, het maximum, vermeld in het eerste lid, 2°, verdubbeld voor premieaanvragen ingediend tot en met 30 juni 2025;
2° de premie voor premieaanvragen ingediend vanaf 1 juli 2025 tot en met 28 februari 2026 met 50% verhoogd.
De premies, vermeld in het eerste lid, worden telkens begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw. De verdubbeling, vermeld in het tweede lid wordt eveneens beperkt tot 40% van de in aanmerking komende investeringskosten, exclusief btw.
```

### flemish-energy-decree-2010 p-3519dac65fe6aacaac2e171b (cited by lk-bc801d32-2a8e-4646-8705-06b3074457ff)

```text
De premies voor een thermisch zonnecollectorsysteem en een warmtepompboiler zijn niet cumuleerbaar met elkaar. De premies voor een geothermische warmtepomp , een lucht-waterwarmtepomp of een hybride lucht-waterwarmtepomp en een warmtepompboiler zijn alleen cumuleerbaar met elkaar als de plaatsing en de factuurdatum van de warmtepompboiler voorafgaan aan die van de warmtepomp.
In afwijking van het eerste lid worden de premies, vermeld in het eerste lid, 1°, 2° en 3°, niet verleend aan een afnemer die behoort tot een doelgroep waarvoor de Vlaamse Regering een energiebeleidsovereenkomst definitief heeft goedgekeurd, die de afnemer niet heeft ondertekend of niet naleeft.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden en de installaties, vermeld in het eerste lid, of de uitvoerders van de werkzaamheden, respectievelijk de plaatsers van de installaties moeten voldoen om in aanmerking te komen voor de premies. De minister kan in het kader van de toepassing van de premies, vermeld in het eerste lid, kwaliteitseisen en kwaliteitscontroles opleggen aan installateurs van warmtepompen, thermische zonnecollectorsystemen en warmtepompboilers. De minister kan nadere regels bepalen voor de manier waarop die eisen en controles worden uitgevoerd. De minister kan eisen bepalen waaraan de personen of organisaties die de controles uitvoeren, moeten voldoen. De minister kan bepalen welke investeringskosten in aanmerking komen voor de premies, vermeld in het eerste lid.
De premies, vermeld in dit artikel, kunnen uiterlijk tot 28 februari 2026 worden aangevraagd.
De minister kan de bewijsstukken bepalen die nodig zijn om aan te tonen dat voldaan is aan de voorwaarden, vermeld in het zesde lid.
```

### flemish-energy-decree-2010 p-0307b6c0903f1b4851a35497 (context by lk-bc801d32-2a8e-4646-8705-06b3074457ff)

```text
§1. Kortingsbonnen als vermeld in artikel 6.4.1/4 die voorafgaand aan de inwerkingtreding van het besluit van de Vlaamse Regering van 4 maart 2025 tot wijziging van het Energiebesluit van 19 november 2010, wat betreft de premie voor de aankoop of verhuur van energiezuinige huishoudtoestellen, vermeld in artikel 6.4.1/4 van het voormelde besluit en wat betreft de verbouwlening, vermeld in artikel 7.9.2/0/7 e.v. van het voormelde besluit werden uitgegeven behouden hun geldigheid voor de duur en voor de huishoudtoestellen waarvoor ze werden uitgeven.
```

### flemish-energy-decree-2010 p-88d80fe10190fb0e8ebef65d (context by lk-bc801d32-2a8e-4646-8705-06b3074457ff, lk-ff2573ea-60db-47c5-86b3-615bffb0a200)

```text
...
```

### flemish-energy-decree-2010 p-418c0732888f39d7f6cbad82 (context by lk-bc801d32-2a8e-4646-8705-06b3074457ff)

```text
5) hoger dan 60 kW tot en met 100 kW: 26.000 euro + 220 euro * (vermogen-60)
6) hoger dan 100 kW: 34.800 euro + 120 euro * (vermogen-100) met een maximum van 47.000 euro
/ Vanaf 1 juli 2025 tot en met 28 februari 2026 lucht-waterwarmtepomp 1) tot en met 10 kW: 2250 euro
2) hoger dan 10 kW tot en met 25 kW: 2250 euro + 450 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 9000 euro + 345 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 15.900 euro + 240 euro * (vermogen-45)
5) hoger dan 60 kW tot en met 100 kW: 19.500 euro + 165 euro * (vermogen-60)
6) hoger dan 100 kW: 26.100 euro + 90 euro * (vermogen-100) met een maximum van 35.250 euro
/ / lucht-luchtwarmtepomp 1) tot en met 10 kW: 300 euro
2) hoger dan 10 kW tot en met 25 kW: 300 euro + 60 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 1200 euro + 46 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 2120 euro + 32 euro * (vermogen-45)
5) hoger dan 60 kW tot en met 100 kW: 2600 euro + 18 euro * (vermogen-60)
6) hoger dan 100 kW: 3320 euro + 14 euro * (vermogen-100) met een maximum van 4800 euro
Tot en met 31 december 2021 / hybride lucht-waterwarmtepomp 1) tot en met 10 kW: 800 euro
2) hoger dan 10 kW tot en met 25 kW: 800 euro + 160 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 3200 euro + 123 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 5660 euro + 85 euro * (vermogen-45)
5) hoger dan 60 kW tot en met 100 kW: 6935 euro + 58 euro * (vermogen-60)
6) hoger dan 100 kW: 9255 euro + 32 euro * (vermogen-100) met een maximum van 12.500 euro
```

### gazette-1999-05-21-works-signalling-annexes p-70e757faf10642c9b880ccfb (context by lk-c14d8b30-381e-47d6-9d09-a06f6dbc7891)

```text
Article 1er. Dispositions générales. Artikel 1. Algemene bepalingen.
1.1. La signalisation des chantiers doit être assurée avec le plus grand 1.1. De signalisatie van de werken moet aangebracht worden met de
soin et maintenue, pendant toute la durée des travaux dans un état de meeste zorg en moet tijdens de volledige duur van de werken zuiver en
propreté tel qu’elle reste identifiable par les usagers. instandgehouden worden zodanig dat zij voor de weggebruikers
identificeerbaar blijft.
1.2.1. En vue de garantir la sécurité de la circulation, l’autorisation 1.2.1. Ter verzekering van de veiligheid van het verkeer mag de
prévue à l’article 78.1.1. du règlement général sur la police de la toelating, voorzien in artikel 78.1.1. van het algemeen reglement op de
circulation routière peut, outre les mesures imposées par le présent politie van het wegverkeer, naast de door dit besluit opgelegde
arrêté, prévoir une signalisation routière complémentaire. maatregelen, aanvullende verkeerstekens voorzien.
L’autorisation doit se trouver sur le chantier, et doit être présentée à De toelating moet zich op het werk bevinden en vertoond worden op
toute réquisition de l’autorité compétente. elk verzoek van de bevoegde overheid.
1.2.2. Les travaux ne peuvent commencer que si la signalisation a été 1.2.2. Het werk mag slechts beginnen wanneer de signalisatie
placée. aangebracht is.
MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD 17809
1.3.1. Tous les signaux routiers doivent être soit du type rétro- 1.3.1. Al de verkeersborden moeten van het retroflecterend type of
réfléchissant soit du type à éclairage propre. van het type met eigen verlichting zijn.
Les bandes alternées de couleur rouge et blanche, prévues aux De afwisselende witte en rode strepen bedoeld in de artikelen 7.1.1°
articles 7.1.1° et 8.1. et aux annexes au présent arrêté, sont munies de en 8.1. en in de bijlagen bij dit besluit, moeten retroflecterend zijn.
produits rétro-réfléchissants.
1.3.2. Les dispositions relatives aux dimensions et au placement des 1.3.2. De bepalingen betreffende de afmetingen en de plaatsing van
```

### gazette-1999-05-21-works-signalling-annexes p-74e9eca71d87a283a22c3ade (cited by lk-c14d8b30-381e-47d6-9d09-a06f6dbc7891)

```text
signaux routiers et des panneaux additionnels, prévues par l’arrêté de verkeerstekens en van de onderborden, voorzien in het ministerieel
ministériel du 11 octobre 1976 fixant les dimensions minimales et les besluit van 11 oktober 1976, waarbij de minimumafmetingen en de
conditions particulières de placement de la signalisation routière, sont bijzondere plaatsingsvoorwaarden van de verkeerstekens worden
applicables. bepaald, zijn van toepassing.
1.4. Lorsqu’un dispositif d’éclairage est prévu, il fonctionne entre la 1.4. Wanneer een verlichtingstoestel voorzien is, werkt het tussen het
tombée et le lever du jour ainsi qu’en toute circonstance où il n’est plus vallen van de avond en het aanbreken van de dag en in alle
possible de voir distinctement jusqu’à une distance d’environ 200 m. omstandigheden wanneer het niet meer mogelijk is duidelijk te zien tot
op een afstand van ongeveer 200 m.
Par atmosphère limpide, l’éclairage doit rendre la signalisation Bij helder weer moet de verlichting de signalisatie zichtbaar maken
visible à 150 m au moins. op ten minste 150 m.
Lorsqu’un éclairage est prévu pour signaler le chantier ou délimiter Wanneer een verlichting is voorzien om het werk of om een hindernis
un obstacle, les lampes de couleur blanche ou jaunâtre peuvent être te signaleren of af te bakenen, mogen de witte of geelachtige lampen
remplacées par des feux jaune-orange clignotants. Les feux peuvent vervangen worden door oranjegele knipperlichten. De lichten mogen
clignoter indépendamment, simultanément ou en cadence. onafhankelijk, gelijktijdig of opeenvolgend knipperen.
1.5.1. La signalisation routière est, conformément aux dispositions de 1.5.1. De verkeerstekens worden overeenkomstig de bepalingen van
l’article 78.1.2. du règlement général sur la police de la circulation artikel 78.1.2. van het algemeen reglement op de politie van het
routière, enlevée dès que les travaux sont terminés. Il en est de même wegverkeer, weggenomen zodra het werk beëindigd is. Dit geldt
du matériel de signalisation et des panneaux indiquant en jaune sur eveneens voor het signalisatiemateriaal en voor de borden waarop in
fond noir, le nom du responsable de la signalisation et son numéro de het geel, op een zwarte achtergrond, de naam staat van de verantwoor-
téléphone. delijke voor de signalisatie en diens telefoonnummer.
```

### gazette-1999-05-21-works-signalling-annexes p-a5af106413a10011a784f2ca (cited by lk-c14d8b30-381e-47d6-9d09-a06f6dbc7891)

```text
1.5.2. En dehors des heures de travail, notamment le soir ainsi que 1.5.2. Buiten de werkuren, ondermeer ’s avonds evenals gedurende
pendant les week-ends et chaque fois que les travaux sont interrompus de weekends en telkens als het werk voor een bepaalde tijd onderbro-
pour une période déterminée, les signaux qui ne sont plus nécessaires ken wordt, worden de verkeersborden die er alsdan niet meer nodig
sont masqués efficacement ou enlevés. zijn, afdoende bedekt of weggenomen.
1.6. Si une barrière est placée au début du chantier, elle occupe une 1.6. Indien aan het begin van het werk een hek geplaatst wordt,
largeur au moins égale à celle qui est nécessaire pour exécuter les beslaat het een breedte die minstens gelijk is aan deze welke nodig is
travaux en toute sécurité. om het werk in alle veiligheid te kunnen uitvoeren.
1.7. Si l’emplacement du chantier entraı̂ne une déviation de la 1.7. Wanneer de inplanting van een werk een omlegging van het
circulation, un itinéraire complet de cette déviation est signalé. verkeer meebrengt, wordt een volledige reisweg van deze omlegging
gesignaleerd.
Si le début de la déviation ne coı̈ncide pas avec celui du chantier, la Indien het begin van de omlegging niet samenvalt met dat van het
signalisation doit être placée à l’endroit où cette déviation débute. werk, moet de signalisatie geplaatst worden op de plaats waar deze
omlegging aanvangt.
1.8. Sauf dans des cas exceptionnels, les signaux C43 ne peuvent 1.8. Behoudens in uitzonderlijke gevallen mogen de verkeersborden
indiquer des limitations de vitesse autres que celles prévues par le C43 geen andere snelheidsbeperkingen aanduiden dan die welke door
présent arrêté. dit besluit voorzien zijn.
1.9. En principe, la signalisation à distance n’est placée que sur la voie 1.9. In beginsel wordt de signalisatie op afstand slechts aangebracht
publique où les travaux sont effectués. op de openbare weg waar het werk uitgevoerd wordt.
Elle peut également être placée sur d’autres voies publiques quand la Wanneer de plaatsgesteldheid het rechtvaardigt, mag zij eveneens op
disposition des lieux le justifie. andere openbare wegen aangebracht worden.
```

### gazette-1999-05-21-works-signalling-annexes p-2370dc931f62dac1d304ba39 (context by lk-c14d8b30-381e-47d6-9d09-a06f6dbc7891)

```text
1.10. Il peut être fait usage de dispositifs montés ou non sur véhicules 1.10. Inrichtingen bestemd om botsingen te absorberen, al dan niet op
et destinés à absorber les chocs. een voertuig bevestigd, mogen gebruikt worden.
1.11. Lorsque, sur une voie publique, différentes limitations de vitesse 1.11. Wanneer op een openbare weg verschillende snelheidsbeperkin-
sont instaurées, la vitesse maximale autorisée la plus élevée est prise en gen opgelegd zijn, wordt met de maximum hoogste toegelaten snelheid
compte pour fixer la catégorie du chantier. rekening gehouden om de categorie van het werk vast te stellen.
Les chantiers sont classés en six catégories De werken worden in zes categorieën gerangschikt.
Appartiennent : Behoren :
- à la 1ère catégorie, les chantiers établis sur autoroutes et sur les - tot de 1e categorie, de werken ingeplant op autosnelwegen en op
voies publiques où la vitesse maximale autorisée est supérieure à openbare wegen waar de maximum toegelaten snelheid hoger is dan
90 km/h; 90 km/h;
- à la 2ème catégorie, les chantiers établis sur les voies publiques où - tot de 2e categorie, de werken ingeplant op openbare wegen waar
la vitesse maximale autorisée est supérieure à 50 km/h, et inférieure ou de maximum toegelaten snelheid hoger is dan 50 km/h en lager dan of
égale à 90 km/h; gelijk aan 90 km/h;
- à la 3ème catégorie, les chantiers établis sur les voies publiques où - tot de 3e categorie, de werken ingeplant op openbare wegen waar
la vitesse maximale autorisée est inférieure ou égale à 50 km/h; de maximum toegelaten snelheid lager is dan of gelijk aan 50 km/h;
- à la 4ème catégorie, les chantiers établis en dehors de la chaussée, - tot de 4e categorie, de werken die ingeplant zijn buiten de rijbaan
mais qui représentent un danger pour les piétons, les cyclistes et les maar die een gevaar betekenen voor de voetgangers, de fietsers en de
conducteurs de cyclomoteurs à deux roues; bestuurders van tweewielige bromfietsen;
- à la 5ème catégorie, les chantiers exécutés entre le lever et la tombée - tot de 5e categorie, de werken die uitgevoerd worden tussen het
du jour et lorsqu’il est possible de voir distinctement jusqu’à une aanbreken van de dag en het vallen van de avond en wanneer het
```

### road-works-signalling-ministerial-decree-1999 p-453252e6a5562c611f3f53e4 (context by lk-c14d8b30-381e-47d6-9d09-a06f6dbc7891)

```text
Art. 12. Voor de toelatingen, overeenkomstig artikel 78.1.1. van het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer, afgegeven voor de datum van de inwerkingtreding van dit besluit, mag de signalisatie voor de werken geplaatst worden zoals bepaald in het ministerieel besluit van 25 maart 1977 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare weg, met uitzondering voor de werken van de 1ste categorie.
HOOFDSTUK V. - Inwerkingtreding.
```

### road-works-signalling-ministerial-decree-1999 p-a5189d61b69a91c56a96fb0a (cited by lk-c14d8b30-381e-47d6-9d09-a06f6dbc7891)

```text
Art. 13. Dit besluit treedt in werking de eerste dag van de tweede maand na die waarin het is bekendgemaakt in het Belgisch Staatsblad, met uitzondering van de artikelen 3 tot en met 7, die in werking treden de eerste dag van de vijfde maand na die waarin zij zijn bekendgemaakt in het Belgisch Staatsblad.
BIJLAGEN.
Art. N1. Bijlage 1. Onderborden.
(Bijlage niet opgenomen om technische redenen, zie B.St. 21-05-1999, p. 17823).
Art. N2. Bijlage 2. Bakens voor de signalisatie op afstand, voor de zijdelingse signalisatie en op de fysische afscheiding.
(Bijlage niet opgenomen om technische redenen, zie B.St. 21-05-1999, p. 17824-17827).
Art. N3. Bijlage 3. Boorden voor de signalisatie op afstand.
(Bijlage niet opgenomen om technische redenen, zie B.St. 21-05-1999, p. 17828-17829).
Art. N4. Bijlage 4. Hekken voor signalisatie van werf.
(Bijlage niet opgenomen om technische redenen, zie B.St. 21-05-1999, p. 17830).
```

### road-works-signalling-ministerial-decree-1999 p-d0d4966b031a62883b1dc4cb (context by lk-c14d8b30-381e-47d6-9d09-a06f6dbc7891)

```text
Handtekening
Brussel, 7 mei 1999.
De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE
De Staatssecretaris voor Veiligheid,
J. PEETERS
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-8c227cd993e19da0f7f88ef0 (context by lk-d5be8197-d119-47c3-808e-26db50d52306)

```text
§2. Ce tarif est établi au 1 er janvier 2015 et sera adapté au 1 er janvier de chaque année en fonction de l'indice des prix à la consommation du mois de janvier de l'année en cours.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-4512485660bc6b50207616e9 (cited by lk-d5be8197-d119-47c3-808e-26db50d52306)

```text
Art. 11. La décision.
La décision d'autorisation, d'autorisation partielle ou de refus d'exécution de chantier prise sur la demande d'autorisation visée à l'article 23 du décret comprend au minimum:
1° les informations et les documents visés selon le cas à l'article 8 ou 9 du présent règlement;
2° à défaut d'accord entre le ou les gestionnaires et le bénéficiaire de l'autorisation d'exécution de chantier sur une autre forme de constitution, le montant de la garantie qui doit être constituée pour répondre au prescrit de l'article 29 du décret;
3° les conditions d'octroi de l'autorisation.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-6f0c8a846c84e9cf8cdabca2 (context by lk-d5be8197-d119-47c3-808e-26db50d52306)

```text
Art. 12. L'information concernant les travaux dispensés de l'autorisation préalable d'exécution de chantiers.
Le dossier d'information concernant les travaux dispensés de l'autorisation préalable d'exécution de chantiers visé à l'article 19 du décret reprend notamment les informations suivantes et/ou documents suivants:
1° le nom ou dénomination sociale, adresse postale, numéro de téléphone, numéro de fax et adresse e-mail du coordinateur désigné et s'il s'agit d'une personne morale, le nom de la personne de contact responsable de la coordination, son adresse postale, numéro de téléphone, numéro de fax et adresse e-mail;
2° la localisation du chantier;
3° l'intitulé du projet;
4° le périmètre du chantier;
5° le cas échéant, sur le périmètre ou sur une partie de celui-ci convenue avec le gestionnaire, un plan à l'échelle 1/500 e ou à l'échelle demandée par le gestionnaire, le projet des travaux dont le tracé tient compte des informations reçues telles que prévues à l'article 4, 8°;
6° une note descriptive indiquant la nature des installations, les ouvrages à désaffecter et à réaliser, le démontage projeté des installations existantes désaffectées et les techniques proposées pour la réalisation des travaux;
7° la durée du chantier en jours ouvrables.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-575e5bf718643e96490ce487 (context by lk-d5be8197-d119-47c3-808e-26db50d52306)

```text
§ 2. Ce tarif est établi au 1er janvier 2015 et sera adapté au 1er janvier de chaque année en fonction de l’indice des
prix à la consommation du mois de janvier de l’année en cours.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-fa867ac09b0eff01b7bdcb26 (cited by lk-d5be8197-d119-47c3-808e-26db50d52306)

```text
Art. 11. La décision.
La décision d’autorisation, d’autorisation partielle ou de refus d’exécution de chantier prise sur la demande
d’autorisation visée à l’article 23 du décret comprend au minimum :
1o les informations et les documents visés selon le cas à l’article 8 ou 9 du présent règlement;
2o à défaut d’accord entre le ou les gestionnaires et le bénéficiaire de l’autorisation d’exécution de chantier sur une
autre forme de constitution, le montant de la garantie qui doit être constituée pour répondre au prescrit de l’article 29
du décret;
3o les conditions d’octroi de l’autorisation.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-a4fba1bf2dbbafc290cc4ff4 (context by lk-d5be8197-d119-47c3-808e-26db50d52306)

```text
Art. 12. L’information concernant les travaux dispensés de l’autorisation préalable d’exécution de chantiers.
Le dossier d’information concernant les travaux dispensés de l’autorisation préalable d’exécution de chantiers visé
à l’article 19 du décret reprend notamment les informations suivantes et/ou documents suivants :
1o le nom ou dénomination sociale, adresse postale, numéro de téléphone, numéro de fax et adresse e-mail du
coordinateur désigné et s’il s’agit d’une personne morale, le nom de la personne de contact responsable de la
coordination, son adresse postale, numéro de téléphone, numéro de fax et adresse e-mail;
2o la localisation du chantier;
3o l’intitulé du projet;
4o le périmètre du chantier;
5o le cas échéant, sur le périmètre ou sur une partie de celui-ci convenue avec le gestionnaire, un plan à l’échelle
1/500e ou à l’échelle demandée par le gestionnaire, le projet des travaux dont le tracé tient compte des informations
reçues telles que prévues à l’article 4, 8o;
6o une note descriptive indiquant la nature des installations, les ouvrages à désaffecter et à réaliser, le démontage
projeté des installations existantes désaffectées et les techniques proposées pour la réalisation des travaux;
7o la durée du chantier en jours ouvrables.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-fd2c725de6874b9f127dcdf2 (context by lk-d5be8197-d119-47c3-808e-26db50d52306)

```text
§ 2. Dit tarief wordt vastgelegd op 1 januari 2015 en zal op 1 januari van elk jaar worden aangepast op basis van
het indexcijfer der consumptieprijzen van de maand januari van het lopende jaar.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-f5e93e3edf4f8decacf87531 (cited by lk-d5be8197-d119-47c3-808e-26db50d52306)

```text
Art. 11. De beslissing.
De beslissing tot machtiging, gedeeltelijke machtiging of weigering van de machtiging tot uitvoering van een werf
genomen op de aanvraag tot machtiging bedoeld in artikel 23 van het decreet bevat minstens :
1o de informatie en de documenten bedoeld volgens het geval in artikel 8 of 9 van dit reglement;
2o bij gebrek aan overeenkomst tussen de beheerder(s) en de begunstigde van de machtiging tot uitvoering van een
werf over een andere vorm van samenstelling, het bedrag van de waarborg die verstrekt moet worden om te voldoen
aan de voorschriften van artikel 29 van het decreet;
3o de toekenningsvoorwaarden van de machtiging.
```

### walloon-site-coordination-rules-decree-2015-07-16-gazette p-1c4dd16276ced2c0bd4a820b (context by lk-d5be8197-d119-47c3-808e-26db50d52306)

```text
Art. 12. Informatie betreffende de werken die vrijgesteld zijn van de voorafgaandelijke machtiging tot uitvoering
van de werven.
Het informatiedossier betreffende de werken die vrijgesteld zijn van de voorafgaandelijk machtiging tot uitvoering
van de werven bedoeld in artikel 19 van het decreet bevat o.a. de volgende informatie en/of documenten :
1o de naam of handelsnaam, postadres, telefoonnummer, faxnummer en e-mailadres van de aangewezen
coördinerende persoon en als het gaat om een rechtspersoon, de naam van de contactpersoon die verantwoordelijk is
voor de coördinatie, zijn postadres, telefoonnummer, faxnummer en e-mailadres;
2o de ligging van de werf;
3o het opschrift van het project;
4o de omtrek van de werf;
5o in voorkomende geval, op de omtrek of een deel ervan dat overeengekomen is met de beheerder, een plan op
schaal 1/500e of op de schaal aangevraagd door de beheerder, het project van de werken waarvan het tracé rekening
houdt met de ontvangen informatie zoals bedoeld in artikel 4, 8o;
6o een omschrijvingsnota waarin wordt vermeld : de aard van de installaties, de af te danken en uit te voeren
werken, de geplande ontmanteling van de bestaande afgedankte installaties en de voor de uitvoering van de werken
voorgestelde technieken;
7o de duur van de werf in werkdagen.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-2bc894f3cfd2e49679c40cce (context by lk-d5be8197-d119-47c3-808e-26db50d52306)

```text
§2. Le cautionnement global est reconduit tacitement d'année en année.
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-af73e24a693b5eb3329ab0d6 (cited by lk-d5be8197-d119-47c3-808e-26db50d52306)

```text
Art. 16. Plan de récolement.
La remise des attestions prévues aux articles 35 et 38 du décret entraîne la libération du cautionnement.
Vu pour être annexé à l'arrêté du Gouvernement wallon du 16 juillet 2015 approuvant le règlement technique de la Commission de coordination des chantiers du 20 mars 2015 fixant les modalités d'application prévues aux articles 8, 11, 14, 15, 16, 17, 23 et 29 du décret du 30 avril 2009 relatif à l'information, la coordination et l'organisation des chantiers sous, sur et au-dessus des voiries ou des cours d'eau.
Namur, le 16 juillet 2015.
Le Ministre-Président, P. MAGNETTE Le Ministre des Pouvoirs locaux, de la Ville, du Logement et de l'Énergie, P. FURLAN
Conseil d’Etat
Lien
M.B. du 02/09/2015, p. 55947
(Numac : 2015203921)
En vigueur du 12/09/2015 au ...
Du 12/09/2015 au ...
Thème(s)
Mon compte
Nom d'utilisateur
Mot de passe
Nom d'utilisateur et/ou mot de passe invalide
Mot de passe oublié ?
Inscrivez-vous dès maintenant !
```

### walloon-site-coordination-rules-decree-2015-07-16-fr p-3f06103c571171dc37819845 (context by lk-d5be8197-d119-47c3-808e-26db50d52306)

```text
Accès rapides
Gallilex
```

### walloon-road-works-decree-2009 p-89208988b16d8950fd78edf8 (context by lk-d5be8197-d119-47c3-808e-26db50d52306)

```text
Art. 23.
DRW du 28 novembre 2013, art. 23, 1°
```

### walloon-road-works-decree-2009 p-8f9f870319e59c0e550e4485 (cited by lk-d5be8197-d119-47c3-808e-26db50d52306)

```text
§1er. Selon que le chantier fait ou non l'objet d'une coordination, la décision du gestionnaire octroyant ou refusant l'autorisation d'exécution de chantier est notifiée par envoi au coordinateur-pilote, au demandeur de coordination ou au maître d'ouvrage visé à l'article 17, au Comité technique et, le cas échéant, aux autres gestionnaires visés à l'article 22.
Le gestionnaire peut également octroyer une autorisation partielle d'exécution de chantier.
```

### walloon-road-works-decree-2009 p-35a18e2094a3fd0213a50868 (cited by lk-d5be8197-d119-47c3-808e-26db50d52306)

```text
§2. La Commission détermine dans un règlement, lequel est approuvé par le Gouvernement et publié au Moniteur belge, la forme et le contenu de la décision, laquelle sur le plan des conditions techniques d'exécution du chantier ne peut pas avoir pour conséquence de remettre les lieux autrement que dans leur pristin état et contient, au minimum, les informations suivantes
(modifié par décret du 28 novembre 2013) :
1° la localisation du chantier;
DRW du 28 novembre 2013, art. 23, 3°DRW du 28 novembre 2013, art. 23, 3°
2° le périmètredu chantier et plus particulièrement une vue en plan des travaux projetés ainsi que , le cas échéant le démontage projeté des installations existantes désaffectées;
3° la durée et la période prévue d'exécution du chantier;
4° le montant de la garantie qui doit être constituée pour satisfaire au prescrit de l'article 29;
DRW du 28 novembre 2013, art. 23, 4°
5° les phases éventuelles de réalisation des travaux en indiquant le début de chaque phase.
Cet article entrera en vigueur le 1er décembre 2017 (voyez l'article 52, al. 3 ).
```

### walloon-road-works-decree-2009 p-2dea38022a6c79513532be44 (context by lk-d5be8197-d119-47c3-808e-26db50d52306)

```text
Art. 24.
```

### walloon-road-works-decree-2009 p-fb9ebfdd854912efccdaada2 (context by lk-d5be8197-d119-47c3-808e-26db50d52306)

```text
Art. 52
Voir plus
Le Parlement wallon a adopté et Nous, Gouvernement, sanctionnons ce qui suit:
Titre premier
Généralités
Chapitre premier
Dispositions générales
```

### walloon-road-works-decree-2009 p-a63abf4eb48dedac3c1ec60a (cited by lk-d5be8197-d119-47c3-808e-26db50d52306)

```text
Art. 1er.
Pour l'application du présent décret, on entend par:
1° « chantier »: tout travail isolé ou tout ensemble de travaux à exécuter sous, sur ou au-dessus de la voirie ou d'un cours d'eau ou le lieu de leur exécution;
2° « maître d'ouvrage »: la personne (...) , utilisateur du sol ou du sous-sol de la voirie ou du cours d'eau, qui initie des travaux sons, sur ou au-dessus de la voirie ou d'un cours d'eau et qui exécute ou fait exécuter ces travaux;
3° « maître d'œuvre »: la personne (...) qui assure l'étude, la conception ou la direction de l'exécution des travaux sous, sur ou au-dessus d'une voirie ou d'un cours d'eau;
4° « voirie »: la voirie publique terrestre routière, y compris celle destinée à être incorporée dans le domaine public, composée de toutes aires ou de toutes voies destinées à des fins de circulation publique, par quelque mode de déplacement que ce soit, ainsi que ses dépendances et l'espace aérien et souterrain y afférents;
5° « cours d'eau »: une voie navigable ou un canal ou un cours d'eau non navigable et leurs dépendances;
6° « gestionnaire »: l'autorité publique dont relève la voirie ou le cours d'eau sous, sur ou au-dessus duquel les travaux sont exécutés ou la personne à laquelle l'autorité en question a concédé la mise à disposition ou la gestion de cette voirie ou de ce cours d'eau ;
7° « gestionnaire de câbles et de canalisations »: la personne qui, dans le cadre de ses activités professionnelles ou tâches d'intérêt public, gère des câbles et/ou des canalisations sous, sur ou au-dessus de la voirie ou d'un cours d'eau;
8° « coordinateur-pilote »: la personne (...) désignée en vertu de l'article 15, chargée de la coordination, de l'élaboration et de l'introduction d'un dossier de demande d'autorisation d'exécution de chantier ainsi que de l'organisation de l'exécution d'un chantier lorsque plusieurs personnes physiques ou morales visées à l'article 8 manifestent l'intention d'exécuter un chantier au même endroit;
9° « envoi »: tout mode d'expédition et de réception permettant de donner date certaine à l'envoi et à la réception de celui-ci, quel que soit le service de distribution du courrier utilisé;
10° « plan de récolement »: plan visé à l'article 35 indiquant les installations situées sous, sur ou au-dessus de la voirie ou du cours d'eau;
11° « plate-forme d'échange d'information » : portail informatique sécurisé permettant la collecte, la validation, la structuration et la circulation des informations nécessaires à l'exécution du présent décret, la gestion de la programmation, de la coordination et des autorisations d'ouverture de chantier;
12° « bénéficiaire de l'autorisation d'exécution de chantier » ou « bénéficiaire »: personne qui entend effectuer les travaux et a introduit, seule ou par l'intermédiaire d'un coordinateur-pilote, et obtenu une autorisation d'exécution de chantier en vertu de la procédure prévue au chapitre IV du Titre II;
13° « Code de bonne pratique »: code de bonne pratique pour la prévention des dégâts aux installations souterraines à l'occasion de travaux exécutés à proximité de celles-ci, document de référenceA-5 du Cahier des charges type de la Région wallonne en matière de travaux de voiries; (...)
14° « Emprise de chantier »: la ou les zones délimitées par le volume nécessaire à la bonne mise en œuvre du chantier;
15° « Périmètre de chantier »: la ou les zones délimitées par la longueur des travaux envisagés et par la largeur du domaine public;
16° « Règlement »: document élaboré par la Commission instituée par l'article 2 du décret qui a une portée générale et est obligatoire dans tous ses éléments. Il ne peut être adopté que dans les cas expressément prévus par le présent décret et ne sort ses effets qu'après avoir été approuvé par arrêté du Gouvernement wallon et publié au Moniteur belge.
----
(modifié par décret du 28 novembre 2013)
```

### walloon-road-works-decree-2009 p-287b1870deec34dc12ea2c8e (context by lk-d5be8197-d119-47c3-808e-26db50d52306)

```text
Chapitre II
La Commission
Section première
La Commission
```

### walloon-road-works-decree-2009 p-40e96fd45bc9b0f656a38d99 (context by lk-d5be8197-d119-47c3-808e-26db50d52306)

```text
Art. 51.
Le présent décret n'est pas applicable aux notifications de voirie, aux déclarations préalables de travaux, aux demandes d'autorisation ou de permissions de voirie, introduites avant l'entrée en vigueur du présent décret en exécution de:
DRW du 22 juillet 2010, art. 128, 2°
1° (...- décret du 28 novembre 2013)
2° des articles 12 et 14 de la loi du 28 décembre 1967 relative aux coins d'eau non navigables;
3° l'article 1er, alinéas 4 et 5, de la loi du 17 janvier 1938 réglant l'usage par les autorités publiques, associations et communes et concessionnaires de services publics ou d'utilité publique, des domaines publics de l'État, des provinces et des communes, pour l'établissement et l'entretien de canalisations et notamment des canalisations d'eau et de gaz;
4° l'article 19 du décret du 12 avril 2001 relatif à l'organisation du marché régional de l'électricité;
5° l'article 19 du décret du 19 décembre 2002 relatif à l'organisation du marché régional du gaz.
Cet article entrera en vigueur le 1er décembre 2017 (voyez l'article 52, al. 3 ).
```

### walloon-road-works-decree-2009 p-141e0df94b7c6c6b0fa4d4c0 (cited by lk-d5be8197-d119-47c3-808e-26db50d52306)

```text
Art. 52.
Les articles 1er, 8, 9, 26, 27, 28, 43 et 44 entrent en vigueur le 1er janvier 2017.
Les articles 10 et 11 du décret entrent en vigueur le 1er juin 2017.
Les articles 12 à 25, 29 à 42, 45 à 49, 2° et 50 à 51 entrent en vigueurle 1er avril 2018 (Décrets du 21 décembre 2016 et 30 novembre 2017)
Promulguons le présent décret, ordonnons qu'il soit publié au Moniteur belge .
Namur, le 30 avril 2009.
Le Ministre-Président,
R. DEMOTTE
Le Ministre du Logement, des Transports et du Développement territorial,
A. ANTOINE
Le Ministre du Budget, des Finances et de l'Équipement,
M. DAERDEN
Le Ministre des Affaires intérieures et de la Fonction publique,
Ph. COURARD
Le Ministre de l'Économie, de l'Emploi, du Commerce extérieur et du Patrimoine,
J.-C. MARCOURT
La Ministre de la Recherche, des Technologies nouvelles et des Relations extérieures,
Mme M.-D. SIMONET
Le Ministre de la Formation,
M. TARABELLA
```

### walloon-road-works-decree-2009 p-0620ab8c13c49fc2b51e1d28 (context by lk-d5be8197-d119-47c3-808e-26db50d52306)

```text
Le Ministre de la Santé, de l'Action sociale et de l'Égalité des Chances,
D. DONFUT
Le Ministre de l'Agriculture, de la Ruralité, de l'Environnement et du Tourisme,
B. LUTGEN
Conseil d’Etat
M.B. du 18/06/2009, p. 42597
(Numac : 2009202577)
En vigueur du 01/01/2021 au ...
Du 01/01/2021 au ...
Du 09/07/2018 au 31/12/2020
Du 01/07/2018 au 08/07/2018
Du 08/12/2017 au 30/06/2018
Du 20/11/2017 au 07/12/2017
Du 01/01/2017 au 19/11/2017
Informations utiles
Ce décret a été modifié par:
- le décret-programme du 22 juillet 2010
- le décret du 16 juin 2011
- le décret du 18 juillet 2012
- le décret du 19 décembre 2012
```

### flemish-single-desk-premiums-decree-2022-02-04 p-9e58fda7c7ea67a2b47893ea (context by lk-e3d873a3-be88-40e7-87d6-2767c21e8eca)

```text
Vanaf 1 januari 2022 tot en met 31 december 2023 vervanging elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning, voor premieaanvragen tot en met 31 december 2025 4800 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
Vanaf 1 januari 2024 / 2400 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
Vanaf 1 januari 2024 vervanging elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning, voor premieaanvragen tot en met 31 december 2025 3600 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
";
3° in het derde lid wordt de zinsnede "een lucht-waterwarmtepomp" vervangen door de zinsnede "of een lucht-waterwarmtepomp of een hybride lucht-waterwarmtepomp".]1
----------
(1)<BVR 2022-05-20/19, art. 20, 002; Inwerkingtreding : 01-07-2022>
```

### flemish-single-desk-premiums-decree-2022-02-04 p-5aac8428acc08e5870de7092 (cited by lk-e3d873a3-be88-40e7-87d6-2767c21e8eca)

```text
Art. 12. Artikel 6.4.1/1/2 van hetzelfde besluit, opnieuw ingevoegd bij het besluit van de Vlaamse Regering van 18 december 2020, wordt vervangen door wat volgt:
"Art. 6.4.1/1/2. Aan de investeerder die daarvoor een aanvraag indient, wordt door de elektriciteitsdistributienetbeheerder een premie verleend voor een door een aannemer nieuwe op een dak geplaatste fotovoltaïsche installatie met een maximaal AC-vermogen van de omvormer van 10 kVA volgens de volgende criteria:
datum van indienstname premie
1/1/2021-31/12/2022 300 euro vermenigvuldigd met het geïnstalleerde vermogen van de geplaatste zonnepanelen, uitgedrukt in kilowattpiek voor de eerste 4 kilowattpiek, en 150 euro vermenigvuldigd met het extra geïnstalleerde vermogen van de geplaatste zonnepanelen bovenop de eerste 4 kilowattpiek. Dat extra vermogen komt in aanmerking tot maximaal 2 kilowattpiek extra vermogen van de geplaatste zonnepanelen.
1/1/2023-31/12/2023 150 euro vermenigvuldigd met het geïnstalleerde vermogen van de geplaatste zonnepanelen, uitgedrukt in kilowattpiek voor de eerste 4 kilowattpiek, en 75 euro vermenigvuldigd met het extra geïnstalleerde vermogen van de geplaatste zonnepanelen bovenop de eerste 4 kilowattpiek. Dat extra vermogen komt in aanmerking tot maximaal 2 kilowattpiek extra vermogen van de geplaatste zonnepanelen.
1/1/2024-31/12/2024 75 euro vermenigvuldigd met het geïnstalleerde vermogen van de geplaatste zonnepanelen, uitgedrukt in kilowattpiek voor de eerste 4 kilowattpiek, en 37,50 euro vermenigvuldigd met het extra geïnstalleerde vermogen van de geplaatste zonnepanelen bovenop de eerste 4 kilowattpiek. Dat extra vermogen komt in aanmerking tot maximaal 2 kilowattpiek extra vermogen van de geplaatste zonnepanelen.
Per gebouw kan maar één premie voor een fotovoltaïsche installatie worden toegekend, op voorwaarde dat achter het aansluitingspunt in kwestie nog geen andere fotovoltaïsche installatie in dienst is gesteld, met uitzondering van het geval van een eigendomsoverdracht waarbij voorafgaand aan de eigendomsoverdracht de installatie is verwijderd. De fotovoltaïsche installatie mag gedurende een periode van minstens vijftien jaar na de indienstname niet worden verplaatst naar een ander perceel.
De premie, vermeld in het eerste lid, kan alleen worden toegekend als voldaan is aan een van de volgende voorwaarden:
1° het gebouw is aangesloten op het elektriciteitsdistributienet vóór 1 januari 2014;
2° de omgevingsvergunning voor stedenbouwkundige handelingen is meer dan vijf jaar geleden verleend en het gebouw voldoet, als dat van toepassing is, aan de EPB-eisen die erop van toepassing zijn, en de EPB-aangifte is ingediend binnen de termijn, vermeld in artikel 11.1.8, § 1, tweede lid, van het Energiedecreet van 8 mei 2009.
De premie, vermeld in het eerste lid, is begrensd tot 40% van de investeringskosten, exclusief btw, vermeld op de betreffende facturen.
De premie wordt op straffe van onontvankelijkheid aangevraagd samen met de aanmelding van de fotovoltaïsche installatie bij de elektriciteitsdistributienetbeheerder binnen uiterlijk drie maanden na de indienstname van de fotovoltaïsche installatie. De premie kan alleen worden toegekend als er binnen de termijn, vermeld in artikel 3.1.52, § 1, vijfde lid, op het toegangspunt een digitale meter is geplaatst. De datum van de indienstname van de fotovoltaïsche installatie bepaalt de premiebedragen en de premievoorwaarden die van toepassing zijn.
De premie, vermeld in het eerste lid, kan alleen worden uitbetaald voor investeringen met eindfactuur vanaf 2021 en voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden en de installaties, vermeld in het eerste lid, of de uitvoerders van de werkzaamheden, respectievelijk de plaatsers van de installaties, moeten voldoen om in aanmerking te komen voor de premies. De minister kan in het kader van de toepassing van de premies, vermeld in het eerste lid, kwaliteitseisen en kwaliteitscontroles opleggen aan installateurs van fotovoltaïsche zonnepanelen. De minister kan nadere regels bepalen voor de manier waarop die eisen en controles worden uitgevoerd. De minister kan eisen bepalen waaraan de personen of organisaties die de controles uitvoeren, moeten voldoen. De minister kan bepalen welke investeringskosten in aanmerking komen voor de premies, vermeld in het eerste lid.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-3cf81c80075861fa8b37649b (context by lk-e3d873a3-be88-40e7-87d6-2767c21e8eca)

```text
Art. 13. Aan artikel 6.4.1/1/3, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 15 juli 2016 en gewijzigd bij het besluit van de Vlaamse Regering van 18 september 2020, worden de volgende wijzigingen aangebracht:
1° in het negende lid wordt tussen de woorden "opheffing ervan" en de zinsnede ", werd toegekend," de zinsnede "bij het besluit van de Vlaamse Regering van 18 september 2020" ingevoegd;
2° er wordt een tiende lid toegevoegd, dat luidt als volgt:
"De elektriciteitsdistributienetbeheerder maakt voor de toekenning van de forfaitaire premiesupplementen, vermeld in dit artikel, gebruik van de gegevens uit de premieaanvragen die bij hem zijn ingediend voor 1 juli 2022 en van de gegevens die vanaf 1 juli 2022 worden ingediend via het unieke loket.".
```

### flemish-energy-decree-2010 p-9dd578607033d0c805071eff (context by lk-e3d873a3-be88-40e7-87d6-2767c21e8eca)

```text
§ 2. De meetapparatuur, vermeld in paragraaf 1, de meetopstelling en de toegepaste meetprocedures voldoen aan de ter zake geldende internationale en nationale normen.
```

### flemish-energy-decree-2010 p-09cbbac20817ce33b3c1fb25 (cited by lk-e3d873a3-be88-40e7-87d6-2767c21e8eca)

```text
§1. Aan de investeerder die daarvoor een aanvraag indient, wordt door de elektriciteitsdistributienetbeheerder een premie verleend voor een door een aannemer nieuwe op een dak geplaatste fotovoltaïsche installatie met een maximaal AC-vermogen van de omvormer van 10 kVA volgens de volgende criteria:
datum van indienstname premie
1/1/2021-31/12/2022 300 euro vermenigvuldigd met het geïnstalleerde vermogen van de geplaatste zonnepanelen, uitgedrukt in kilowattpiek voor de eerste 4 kilowattpiek, en 150 euro vermenigvuldigd met het extra geïnstalleerde vermogen van de geplaatste zonnepanelen bovenop de eerste 4 kilowattpiek. Dat extra vermogen komt in aanmerking tot maximaal 2 kilowattpiek extra vermogen van de geplaatste zonnepanelen.
1/1/2023-31/12/2023 150 euro vermenigvuldigd met het geïnstalleerde vermogen van de geplaatste zonnepanelen, uitgedrukt in kilowattpiek voor de eerste 4 kilowattpiek, en 75 euro vermenigvuldigd met het extra geïnstalleerde vermogen van de geplaatste zonnepanelen bovenop de eerste 4 kilowattpiek. Dat extra vermogen komt in aanmerking tot maximaal 2 kilowattpiek extra vermogen van de geplaatste zonnepanelen.
Per gebouw kan maar één premie voor een fotovoltaïsche installatie worden toegekend, op voorwaarde dat achter het aansluitingspunt in kwestie nog geen andere fotovoltaïsche installatie in dienst is gesteld, met uitzondering van het geval van een eigendomsoverdracht waarbij voorafgaand aan de eigendomsoverdracht de installatie is verwijderd. De fotovoltaïsche installatie mag gedurende een periode van minstens vijftien jaar na de indienstname niet worden verplaatst naar een ander perceel.
De premie, vermeld in het eerste lid, kan alleen worden toegekend als voldaan is aan een van de volgende voorwaarden:
1° het gebouw is aangesloten op het elektriciteitsdistributienet vóór 1 januari 2014;
2° de omgevingsvergunning voor stedenbouwkundige handelingen is meer dan vijf jaar geleden verleend en het gebouw voldoet, als dat van toepassing is, aan de EPB-eisen die erop van toepassing zijn of de administratieve geldboete voor het niet-voldoen aan de EPB-eisen zoals vermeld in artikel 13.4.6 van het Energiedecreet van 8 mei 2009 bedraagt minder dan 250 euro.
De premie, vermeld in het eerste lid, is begrensd tot 40% van de investeringskosten, exclusief btw, vermeld op de betreffende facturen.
De premie wordt op straffe van onontvankelijkheid aangevraagd samen met de aanmelding van de fotovoltaïsche installatie bij de elektriciteitsdistributienetbeheerder binnen uiterlijk drie maanden na de indienstname van de fotovoltaïsche installatie. De premie kan alleen worden toegekend als er binnen de termijn, vermeld in artikel 3.1.52, § 1, vijfde lid of artikel 12.3.36, op het toegangspunt een digitale meter of een andere meter die de injectie en afname afzonderlijk kan meten is geplaatst. De datum van de indienstname van de fotovoltaïsche installatie bepaalt de premiebedragen en de premievoorwaarden die van toepassing zijn.
De premie, vermeld in het eerste lid, kan alleen worden uitbetaald voor investeringen met eindfactuur vanaf 2021 en voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden en de installaties, vermeld in het eerste lid, of de uitvoerders van de werkzaamheden, respectievelijk de plaatsers van de installaties, moeten voldoen om in aanmerking te komen voor de premies. De minister kan in het kader van de toepassing van de premies, vermeld in het eerste lid, kwaliteitseisen en kwaliteitscontroles opleggen aan installateurs van fotovoltaïsche zonnepanelen. De minister kan nadere regels bepalen voor de manier waarop die eisen en controles worden uitgevoerd. De minister kan eisen bepalen waaraan de personen of organisaties die de controles uitvoeren, moeten voldoen. De minister kan bepalen welke investeringskosten in aanmerking komen voor de premies, vermeld in het eerste lid.
```

### flemish-energy-decree-2010 p-f8e4c49a6ceae211c344beb7 (context by lk-e3d873a3-be88-40e7-87d6-2767c21e8eca)

```text
§ 2. ...
```

### flemish-single-desk-premiums-decree-2022-02-04 p-cc23b236af57a823fe9719cf (cited by lk-f39dc062-7985-4a65-a7cc-996deb7dba32)

```text
5° 5.000,00 euro, exclusief btw, voor de categorie, vermeld in paragraaf 2, eerste lid, 5° ;
6° 7.500,00 euro, exclusief btw, voor de categorie, vermeld in paragraaf 2, eerste lid, 6°.
§ 7. De premiewoning of het gebouw dat geheel of gedeeltelijk wordt of werd herbestemd tot nieuwe premiewoning, moet minstens 15 jaar oud zijn op de aanvraagdatum en ligt in het Vlaamse Gewest. De ouderdom van het gebouw wordt gecontroleerd aan de hand van de aansluitingsdatum op het elektriciteitsdistributienet of op basis van de meest recente gegevens van de Federale Overheidsdienst Financiën. Bij betwisting geldt de oudste van die data.
§ 8. Een herbouw, vermeld in artikel 1.1.1, 47/2°, van het Energiebesluit van 19 november 2010, komt niet in aanmerking voor een tegemoetkoming volgens dit hoofdstuk.
§ 9. Voor de werkzaamheden, vermeld in paragraaf 2, eerste lid, 1°, 2° en 4°, die worden uitgevoerd in een appartementsgebouw, kan de bewoner geen tegemoetkoming aanvragen volgens dit hoofdstuk. Voor de werkzaamheden, vermeld in paragraaf 2, eerste lid, 3° die worden uitgevoerd in een appartementsgebouw, en betrekking hebben op de gemeenschappelijke delen, kan de bewoner geen tegemoetkoming aanvragen volgens dit hoofdstuk.
Afdeling 4. - Procedure en berekening van de tegemoetkoming
```

### flemish-single-desk-premiums-decree-2022-02-04 p-b9f89c9caa5b345f15343c62 (cited by lk-f39dc062-7985-4a65-a7cc-996deb7dba32)

```text
Art. 5.190. § 1. De aanvraag van de tegemoetkoming wordt ingediend na de uitvoering van de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, bij het unieke loket.
Per aanvraag kunnen alle categorieën, vermeld in artikel 5.189, § 2, eerste lid, worden aangevraagd.
§ 2. De tegemoetkoming die met toepassing van dit hoofdstuk wordt toegekend aan de verhuurder, vermeld in artikel 5.186, eerste lid, 8°, wordt verleend met inachtneming van de voorwaarden, vermeld in de verordening (EU) nr. 360/2012 van de Commissie van 25 april 2012 betreffende de toepassing van de artikelen 107 en 108 van het Verdrag betreffende de werking van de Europese Unie op de-minimissteun verleend aan diensten van algemeen economisch belang verrichtende ondernemingen.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-943a2bba2938a33e38c762f1 (cited by lk-f39dc062-7985-4a65-a7cc-996deb7dba32)

```text
Art. 5.191. § 1. Het bedrag van de tegemoetkoming wordt berekend op basis van de facturen die daarvoor voorgelegd zijn op naam van de aanvrager of de meerderjarige persoon of personen met wie de aanvrager samenwoont, of de woonmaatschappij, en die niet dateren van meer dan twee jaar voor de aanvraagdatum, noch van na de aanvraagdatum.
De facturen, vermeld in het eerste lid, hebben betrekking op:
1° werkzaamheden die uitgevoerd zijn door een aannemer die daarvoor facturen afgeeft conform het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde of op werkzaamheden uitgevoerd door een dienst die erkend is voor de lokale diensteneconomie conform artikel 4 van het decreet van 22 december 2006 houdende de lokale diensteneconomie;
2° de aankoop van materialen of uitrustingsgoederen die de aanvrager zelf heeft verwerkt of geplaatst voor werkzaamheden uit te voeren in de categorieën, vermeld in artikel 5.189, § 2, eerste lid, 5° en 6° ;
§ 2. De tegemoetkoming wordt berekend per categorie van werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, op basis van het in aanmerking te nemen investeringsbedrag, vermeld in artikel 5.189, § 6. De tegemoetkoming wordt per categorie afgerond naar het hogere tiental.
§ 3. Voor de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 6°, wordt het bedrag van de tegemoetkoming naargelang het geval vastgesteld op 25% of 35% van het in aanmerking te nemen investeringsbedrag, vermeld in artikel 5.189, § 6.
Het percentage, vermeld in het eerste lid, bedraagt:
1° 35% voor de verhuurder;
2° 35% voor de bewoner als het inkomen dat conform artikel 5.187, eerste lid, is bepaald, voldoet aan de inkomensgrenzen, vermeld in artikel 5.187, derde lid;
3° 25% in alle andere gevallen.
§ 4. Als de in aanmerking te nemen werkzaamheden het werk, vermeld in artikel 5.189, § 2, eerste lid, 1°, a), omvatten, moet de tegemoetkoming die wordt berekend voor de categorie, vermeld in artikel 5.189, § 2, eerste lid, 1°, minstens gelijk zijn aan de premie berekend door of krachtens artikel 6.4.1/1, 1°, van het Energiebesluit van 19 november 2010 voor het werk, vermeld in artikel 5.189, § 2, eerste lid, 1°, a). Als het bedrag van de tegemoetkoming lager is dan het bedrag van de premie berekend door of krachtens artikel 6.4.1/1, 1°, van het Energiebesluit van 19 november 2010, wordt de tegemoetkoming verhoogd tot het bedrag van die premie.
Als de in aanmerking te nemen werkzaamheden een of meer werken, vermeld in artikel 5.189, § 2, eerste lid, 2°, a), b) of c), omvatten, moet de tegemoetkoming die wordt berekend voor de categorie, vermeld in artikel 5.189, § 2, eerste lid, 2°, minstens gelijk zijn aan de premie, of in voorkomend geval de som van de premies, berekend door of krachtens respectievelijk artikel 6.4.1/1, 2°, artikel 6.4.1/1, 3°, of artikel 6.4.1/1, 4°, van het Energiebesluit van 19 november 2010, voor de werken, vermeld in artikel 5.189, § 2, eerste lid, 2°, a), b), of c). Als het bedrag van de tegemoetkoming lager is dan het bedrag van de premie, of in voorkomend geval de som van de premies, berekend door of krachtens artikel 6.4.1/1, 2°, 3° of 4°, van het Energiebesluit van 19 november 2010, wordt de tegemoetkoming verhoogd tot het bedrag van die premie.
Als de in aanmerking te nemen werkzaamheden, het werk, vermeld in artikel 5.189, § 2, eerste lid, 3°, a), omvatten, moet de tegemoetkoming die wordt berekend voor de categorie, vermeld in artikel 5.189, § 2, eerste lid, 3°, minstens gelijk zijn aan de premie berekend door of krachtens artikel 6.4.1/1, 6°, van het Energiebesluit van 19 november 2010 voor het werk, vermeld in artikel 5.189, § 2, eerste lid, 3°, a). Als het bedrag van de tegemoetkoming lager is dan het bedrag van de premie berekend door of krachtens artikel 6.4.1/1, 6°, van het Energiebesluit van 19 november 2010, wordt de tegemoetkoming verhoogd tot het bedrag van die premie.
Als de in aanmerking te nemen werkzaamheden, het werk, vermeld in artikel 5.189, § 2, 4°, a), omvatten, moet de tegemoetkoming die wordt berekend voor de categorie, vermeld in artikel 5.189, § 2, 4°, minstens gelijk zijn aan de premie berekend door of krachtens artikel 6.4.1/1, 5°, van het Energiebesluit van 19 november 2010 voor het werk, vermeld in artikel 5.189, § 2, 4°, a). Als het bedrag van de tegemoetkoming lager is dan het bedrag van de premie berekend door of krachtens artikel 6.4.1/1, 5°, van het Energiebesluit van 19 november 2010, wordt de tegemoetkoming verhoogd tot het bedrag van die premie.
§ 5. Als de tegemoetkoming die overeenkomstig dit hoofdstuk wordt verleend aan de verhuurder betrekking heeft op werkzaamheden die worden uitgevoerd aan de gemeenschappelijke delen in een appartementsgebouw waarvoor een vereniging van mede-eigenaars is opgericht en waar de premiewoning deel van uitmaakt, wordt deze tegemoetkoming verminderd met het proportionele aandeel voor die premiewoning, in de premies, vermeld in artikel 6.4.1/1 van het Energiebesluit van 19 november 2010, voor die betreffende werkzaamheden aan de gemeenschappelijke delen, die overeenkomstig artikel 6.4.1/2, 1° wordt toegekend aan de vereniging van mede-eigenaars. Het proportionele aandeel voor die premiewoning in de premies vermeld in artikel 6.4.1/1 van het Energiebesluit van 19 november 2010 wordt berekend volgens het aandeel dat de premiewoning heeft in de gemeenschappelijke delen van het appartementsgebouw. De minister bepaalt welk bewijsstuk de verhuurder moet voorleggen om het aandeel van de premiewoning in de gemeenschappelijke delen van het appartementsgebouw te kunnen bepalen.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-e2f10d36345a7cc5ce3a3e76 (context by lk-f39dc062-7985-4a65-a7cc-996deb7dba32)

```text
Art. 5.188. De bewoner mag op de aanvraagdatum houder van het zakelijk recht zijn van een andere woning of een ander gebouw naast de premiewoning.
Afdeling 3. - Voorwaarden voor de premiewoning en de in aanmerking te nemen werkzaamheden
```

### flemish-single-desk-premiums-decree-2022-02-04 p-83be7406a5bafaf5da70f3f8 (cited by lk-f39dc062-7985-4a65-a7cc-996deb7dba32)

```text
Art. 5.189. § 1. De werkzaamheden moeten erop gericht zijn de premiewoning minstens te doen beantwoorden aan de normen die vastgesteld zijn met toepassing van artikel 3.1 van de Vlaamse Codex Wonen van 2021 en door of krachtens artikel 6.4.1/1 van het Energiebesluit van 19 november 2010.
§ 2. De werkzaamheden die in aanmerking komen voor een premie, worden hierna limitatief opgesomd in de volgende categorieën:
1° dakrenovatie:
a) het aanbrengen van dak- of zoldervloerisolatie die voldoet aan de criteria door of krachtens artikel 6.4.1/1, 1°, van het Energiebesluit van 19 november 2010;
b) de afbraak van dakstructuren en de vervanging door draagkrachtige elementen;
c) de verwijdering van asbesthoudende dakbedekking of een asbesthoudend onderdak;
d) het aanbrengen van een onderdak bij hellende daken en de waterdichte bedekking;
e) de behandeling van houten dakstructuren tegen zwammen en insecten;
f) het plaatsen van dakdoorbrekingen, zoals de dak(vlak)ramen, de lichtkoepels die voorzien zijn van glas met een warmtegeleidingscoëfficiënt (Ug) van maximaal 1,0 W/m2K en de lichtkokers;
g) het vervangen en plaatsen van dakgoten en afvoerpijpen;
2° buitenmuurrenovatie:
a) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1, 2°, van het Energiebesluit van 19 november 2010;
b) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1, 3°, van het Energiebesluit van 19 november 2010;
c) het aanbrengen van buitenmuurisolatie volgens de criteria door of krachtens artikel 6.4.1/1, 4°, van het Energiebesluit van 19 november 2010;
d) de afbraak van buitenmuren en de vervanging door nieuwe muren, inclusief de dragende of steunende elementen in die muren, zoals kolommen, balken en lateien, samen met het aanbrengen van buitenmuurisolatie, vermeld in punt a), b), of c);
e) de verwijdering van asbesthoudende gevelbekleding;
f) de behandeling van buitenmuren tegen optrekkend vocht door een waterkerende laag te plaatsen of de muren te injecteren met producten die de muur waterdicht maken;
g) de behandeling van de muren tegen kelder- of huiszwam;
h) de afbraak van borstweringen of balustrades bij balkons en de plaatsing van nieuwe borstweringen of balustrades bij balkons;
i) de natte of droge bepleistering op de binnenkant van de buitenmuren (gips-, kalk- en leembepleistering), samen met het aanbrengen van muurisolatie, vermeld in punt c);
```

### flemish-single-desk-premiums-decree-2022-02-04 p-686931ac24f2021a5a9fbb07 (context by lk-f39dc062-7985-4a65-a7cc-996deb7dba32)

```text
j) de afwerking van buitenmuren met gevelsteen, gevelbekleding of -bepleistering in speciaal daartoe bestemde materialen, samen met het aanbrengen van buitenmuurisolatie, vermeld in punt b), en c);
3° renovatie van buitenschrijnwerk:
a) de afbraak van ramen en buitendeuren en de plaatsing van oppervlakte beglazing volgens de criteria door of krachtens artikel 6.4.1/1, 6°, van het Energiebesluit van 19 november 2010;
b) het plaatsen van volle buitendeuren met een maximale U-waarde van 2,0 W/m2K;
c) de afbraak van borstweringen of balustrades bij lage ramen en de plaatsing van nieuwe borstweringen of balustrades bij lage ramen;
4° renovatie van vloeren en funderingen:
a) nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte volgens de criteria door of krachtens artikel 6.4.1/1, 5°, van het Energiebesluit van 19 november 2010;
b) de afbraak en opbouw van draagvloeren op het gelijkvloers, met inbegrip van het verwijderen van asbest, samen met de werkzaamheden, vermeld in punt a) en d);
c) het aanbrengen van een dekvloer, ook chape genoemd, samen met de werkzaamheden, vermeld in punt b);
d) het plaatsen van fundering en de behandeling van stabiliteitsproblemen;
e) de behandeling van draagvloeren tegen zwammen en insecten;
f) de behandeling van ondergrondse muren tegen insijpelend vocht.
5° binnenrenovatie:
a) de afbraak van binnenmuren en de vervanging door nieuwe muren, inclusief de dragende of steunende elementen in die muren, zoals kolommen, balken en lateien;
b) de afbraak en opbouw van draagkrachtige vloerelementen en dekvloeren tussen de woonverdiepingen;
c) de behandeling van binnenmuren tegen optrekkend vocht door een waterkerende laag te plaatsen of de muren te injecteren met producten die de muur waterdicht maken;
d) de behandeling van de muren tegen kelder- of huiszwam;
e) de natte of droge bepleistering op de binnenmuren, de binnenkant van de buitenmuren met gips-, kalk- en leembepleistering, de onderkant van draagvloeren en de onderkant van de dakstructuren;
f) het plaatsen van vaste trappen in de woning zodat de verbinding tussen de verdiepingen veilig beloopbaar is, met inbegrip van het plaatsen van leuningen en borstweringen;
6° technische installaties: elektriciteit, leidingen en sanitair:
```

### flemish-single-desk-premiums-decree-2022-02-04 p-8b259058bd8e2633b64e132d (context by lk-f39dc062-7985-4a65-a7cc-996deb7dba32)

```text
Art. 5.192. Aan de werkmaatschappij wordt binnen de kredieten die daarvoor zijn ingeschreven op de begroting van het Vlaamse Gewest, op kwartaalbasis een vergoeding toegekend voor het uitvoeren van de taken, vermeld in artikel 2, derde lid, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021. Die vergoeding is gelijk aan de som van:
1° 100% van de voor dat kwartaal uitbetaalde tegemoetkomingen, berekend volgens artikel 5.191 voor de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, punt 5° en 6° ;
2° 50% van de voor dat kwartaal uitbetaalde tegemoetkomingen, berekend volgens artikel 5.191 voor de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, punt 1° tot en met 4° ;
3° 50% van de voor dat kwartaal uitbetaalde tegemoetkomingen, berekend volgens artikel 12.3.27 van het Energiebesluit van 19 november 2010;
4° 50% van de voor dat kwartaal uitbetaalde tegemoetkomingen berekend volgens artikel 44 van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021;
Het Agentschap kan voor de vergoeding, vermeld in het eerste lid, voorschotten geven. Het voorschot bedraagt maximaal 25% van het bedrag dat in dat kader ingeschreven is op de algemene uitgavenbegroting. Als bij de afrekening aan het einde van het kwartaal blijkt dat een bedrag is uitbetaald dat hoger of lager is dan de werkelijke afrekening, wordt naargelang het geval het teveel verrekend of het tekort bijgepast bij de eerstvolgende te betalen voorschotten.
Afdeling 5. - Cumulatiebeperkingen
```

### flemish-single-desk-premiums-decree-2022-02-04 p-cb2bae041fa8eaa6e93c98cb (cited by lk-f39dc062-7985-4a65-a7cc-996deb7dba32)

```text
a) elektrische installatie: het aanbrengen of vervangen van de elementen om stroom en telecommunicatie te verdelen in de woning, inclusief de aansluiting op het openbare net en de plaatsing van de meetinstallatie voor elektriciteit. De conformiteit van de installatie met het Algemeen Reglement op de Elektrische Installaties moet aangetoond worden met een attest van een erkend keuringsorgaan dat dateert van na de uitgevoerde werken en voor de aanvraagdatum;
b) het vervangen van de leidingen van de centrale verwarming;
c) sanitaire uitrusting:
1) het vernieuwen van leidingen en afvoeren;
2) het plaatsen en vervangen van een regenwaterinstallatie, samen met de werkzaamheden, vermeld in punt 1);
3) de vernieuwing van de bestaande sanitaire toestellen of de plaatsing van maximaal één douche, één ligbad, twee wastafels en één wc, als die nog niet aanwezig zijn in de woning, samen met de werkzaamheden, vermeld in punt 1);
Als de werkzaamheden, vermeld in het eerste lid, 3°, a), niet vergunningsplichtig zijn of niet onderworpen zijn aan de meldingsplicht, vermeld in de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, moet voor buitenschrijnwerk voldaan worden aan de ventilatievoorzieningen in woongebouwen, vermeld in bijlage IX van het Energiebesluit van 19 november 2010.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, vermeld in het eerste lid, moeten voldoen.
§ 3. De werkzaamheden, vermeld in paragraaf 2, eerste lid, 1°, b), tot en met g), komen alleen in aanmerking als ze samen worden uitgevoerd met het werk, vermeld in paragraaf 2, eerste lid, 1°, a), of als de aanvrager kan aantonen dat de premiewoning al voldoet aan het niveau van isolatie, vermeld in artikel 6.4.1/1, 1° van het Energiebesluit van 19 november 2010.
De werkzaamheden, vermeld in paragraaf 2, eerste lid, 2°, e) tot en met h), komen alleen in aanmerking als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 2, eerste lid, 2°, a), b), of c), of als de aanvrager kan aantonen dat de buitenmuur waarop de werken, vermeld in paragraaf 2, eerste lid, 2°, e), tot en met h), betrekking hebben, voldoet aan het niveau van isolatie, vermeld in artikel 6.4.1/1, 2°, 3° of 4° van het Energiebesluit van 19 november 2010.
De werkzaamheden, vermeld in paragraaf 2, eerste lid, 3°, c), komen alleen in aanmerking als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 1, eerste lid, 3°, a), of als de aanvrager kan aantonen dat de lage ramen waarvoor de nieuwe borstwering of balustrade wordt geplaatst, voldoen aan het niveau van beglazing, vermeld in artikel 6.4.1/1, 6°, van het Energiebesluit van 19 november 2010.
De werkzaamheden, vermeld in paragraaf 2, eerste lid, 4°, d), tot en met f), komen alleen in aanmerking als ze samen worden uitgevoerd met de werkzaamheden, vermeld in paragraaf 2, eerste lid, 4°, a), of als de aanvrager kan aantonen dat de werkzaamheden, vermeld in paragraaf 2, eerste lid, 4°, a), al zijn uitgevoerd volgens het niveau van isolatie, vermeld in artikel 6.4.4/1, 5°, van het Energiebesluit van 19 november 2010.
§ 4. De werkzaamheden moeten worden uitgevoerd conform de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 en het Energiedecreet van 8 mei 2009. Het agentschap kan een onderzoek ter plaatse instellen om na te gaan of de werken voldoen aan de voorwaarden en effectief zijn uitgevoerd.
§ 5. Als de werkzaamheden, vermeld in paragraaf 2, eerste lid, betrekking hebben op een bestaande of nieuwe zorgwoning met toepassing van artikel 4.2.4 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, en waarbij de ondergeschikte wooneenheid zich bevindt in de premiewoning of in een vrijstaand bijgebouw van de premiewoning, wordt de tegemoetkoming voor de zorgwoning berekend per categorie van werkzaamheden, vermeld in paragraaf 2, eerste lid, ongeacht of de werkzaamheden betrekking hebben op de hoofdwooneenheid of op de ondergeschikte wooneenheid, of op beide samen.
§ 6. Het in aanmerking te nemen investeringsbedrag is de kostprijs van de werken, exclusief btw, zoals vermeld op de facturen, vermeld in artikel 5.191, § 1 en bedraagt minstens 1.000 euro, exclusief btw, per categorie van werkzaamheden, vermeld in paragraaf 2.
Het in aanmerking te nemen investeringsbedrag bedraagt maximaal:
1° 11.500,00 euro, exclusief btw voor de categorie, vermeld in paragraaf 2, eerste lid, 1° ;
2° 12.000,00 euro, exclusief btw, voor de categorie, vermeld in paragraaf 2, eerste lid, 2° ;
3° 11.000,00 euro, exclusief btw, voor de categorie, vermeld in paragraaf 2, eerste lid, 3° ;
4° 3.000,00 euro, exclusief btw, voor de categorie, vermeld in paragraaf 2, eerste lid, 4° ;
```

### flemish-single-desk-premiums-decree-2022-02-04 p-a6e4e8436e6a0b53544fae7a (context by lk-f39dc062-7985-4a65-a7cc-996deb7dba32)

```text
Art. 44. In afwijking van artikel 5.191, § 1, tweede lid, 1°, van het Besluit Vlaamse Codex Wonen van 2021, zoals van kracht op 1 juli 2022, komen de volgende facturen die daarvoor voorgelegd zijn op naam van de aanvrager of de meerderjarige persoon of personen met wie de aanvrager samenwoont, of de woonmaatschappij, en die betrekking hebben op de aankoop van materialen of uitrustingsgoederen die de aanvrager zelf heeft verwerkt of geplaatst, in aanmerking, op voorwaarde dat de premiewoning minstens 30 jaar oud is op de aanvraagdatum, de factuur, vermeld in artikel 5.191, § 1, van hetzelfde besluit dateert van voor 1 juli 2022 en de aanvraag van de tegemoetkoming, vermeld in artikel 5.190, eerste lid, van hetzelfde besluit is ingediend uiterlijk op 31 december 2022:
1° facturen voor werkzaamheden als vermeld in artikel 5.189, § 2, eerste lid, 1°, b), d), e), f) en g), van hetzelfde besluit;
2° facturen voor werkzaamheden als vermeld in artikel 5.189, § 2 eerste lid, 1°, a) en c), van hetzelfde besluit, samen met één of meerdere facturen vermeld in punt 1° ;
3° facturen voor werkzaamheden als vermeld in artikel 5.189, § 2, eerste lid, 2°, d), f) g), h), i) en j), van hetzelfde besluit;
4° facturen voor werkzaamheden als vermeld in artikel 5.189, § 2, eerste lid, 2°, a), b), c) en e), van hetzelfde besluit, samen met één of meerdere facturen als vermeld in punt 3° ;
5° facturen voor werkzaamheden als vermeld in artikel 5.189, § 2, eerste lid, 4°, b), c), d), e) en f), van hetzelfde besluit;
6° facturen voor het werk, vermeld in artikel 5.189, § 2, eerste lid, 4°, a), van hetzelfde besluit samen met één of meerdere facturen als vermeld in punt 5°.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-390beb26f6bfa4fa60dacc19 (cited by lk-f39dc062-7985-4a65-a7cc-996deb7dba32)

```text
Art. 44/1.[1 In afwijking van artikel 5.191, § 3 van het besluit Vlaamse Codex Wonen van 2021, bedraagt het percentage van het in aanmerking te nemen investeringsbedrag voor de aanvragen die worden ingediend voor 1 januari [2 2025]2:
1° 50% voor de verhuurder;
2° 50% voor de bewoner als het inkomen dat conform artikel 5.187, eerste lid van het Besluit Vlaamse Codex Wonen van 2021 is bepaald, voldoet aan de inkomensgrenzen, vermeld in artikel 5.187, derde lid van het Besluit Vlaamse Codex Wonen van 2021;
3° 35% in alle andere gevallen.]1
----------
(1)<Ingevoegd bij BVR 2022-05-20/19, art. 23, 002; Inwerkingtreding : 01-07-2022>
(2)<BVR 2023-10-13/11, art. 7, 007; Inwerkingtreding : 01-01-2024>
```

### flemish-single-desk-premiums-decree-2022-02-04 p-60b2d7bfbff649d14f7b6335 (cited by lk-f39dc062-7985-4a65-a7cc-996deb7dba32)

```text
Art. 36. In boek 5, deel 5, titel 3, van hetzelfde besluit, worden de volgende wijzigingen aangebracht:
1° hoofdstuk 1, dat bestaat uit artikel 5.186 tot en met 5.195, wordt vervangen door wat volgt:
"Hoofdstuk 1. Tegemoetkoming voor te renoveren of te verbeteren bestaande woning of voor te realiseren nieuwe woning
Afdeling 1. - Algemene bepalingen
```

### flemish-single-desk-premiums-decree-2022-02-04 p-ba68005486b43a8eaf006501 (cited by lk-f39dc062-7985-4a65-a7cc-996deb7dba32)

```text
Art. 5.186. In dit hoofdstuk wordt verstaan onder:
1° aanvraagdatum: de datum van de digitale indiening van het aanvraagformulier bij het unieke loket;
2° aanvrager:
a) de particulier, houder van het zakelijk recht van de premiewoning, die de aanvraag indient in naam van de bewoner;
b) de verhuurder, vermeld in punt 8° ;
3° bewoner: de particulier, houder van het zakelijk recht over de premiewoning, die de premiewoning op de aanvraagdatum volgens het bevolkingsregister als hoofdverblijfplaats bewoont;
4° gemeenschappelijke delen: de delen van een appartementsgebouw die niet tot het privatieve gedeelte van de premiewoning behoren;
5° het unieke loket: het unieke loket dat is opgericht bij het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021;
6° inkomen: de som van de volgende inkomsten die ontvangen zijn in het jaar waarop het laatst beschikbare aanslagbiljet betrekking heeft:
a) het gezamenlijk belastbaar inkomen en de afzonderlijke belastbare inkomsten;
b) het leefloon;
c) de inkomensvervangende tegemoetkoming aan personen met een handicap;
d) de beroepsinkomsten uit het buitenland die van belasting vrijgesteld zijn, of de beroepsinkomsten die verworven zijn bij een Europese of internationale instelling en die van belasting vrijgesteld zijn;
7° persoon ten laste:
a) het kind dat bij de bewoner gedomicilieerd is en dat minderjarig is of dat recht geeft op gezinsbijslagen;
b) het kind van de bewoner dat niet gedomicilieerd is bij de bewoner, maar op regelmatige basis bij de bewoner verblijft en dat minderjarig is of dat recht geeft op gezinsbijslagen;
c) de persoon die beschouwd wordt als ernstig gehandicapt, of die beschouwd werd als ernstig gehandicapt op het ogenblik van oppensioenstelling;
8° verhuurder: de meerderjarige particulier of vennootschap die de premiewoning op de aanvraagdatum voor de duur van minstens negen jaar verhuurt aan een woonmaatschappij met het oog op de onderverhuring ervan.
Voor de bepaling van het gezamenlijk belastbaar inkomen, vermeld in het eerste lid, 6°, wordt rekening gehouden met de reële eigen beroepsinkomsten.
Om als persoon ten laste als vermeld in het eerste lid, 7°, c), te worden beschouwd, gelden dezelfde voorwaarden als de voorwaarden die bepaald zijn ter uitvoering van artikel 6.1, eerste lid, 4°, c).
```

### flemish-single-desk-premiums-decree-2022-02-04 p-586abb6fa09fb7bacff7b102 (context by lk-f39dc062-7985-4a65-a7cc-996deb7dba32)

```text
Als een persoon ten laste als vermeld in het eerste lid, 7°, a) of b), ook een persoon ten laste is als vermeld in het eerste lid, 7°, c), telt die persoon voor twee personen ten laste."
Afdeling 2. - Inkomens- en eigendomsvoorwaarden
```

### flemish-single-desk-premiums-decree-2022-02-04 p-f3e08199b064c493c14a985c (context by lk-f39dc062-7985-4a65-a7cc-996deb7dba32)

```text
Art. 35. In artikel 1.2, eerste lid, van het Besluit Vlaamse Codex Wonen van 2021 worden de volgende wijzigingen aangebracht:
1° er wordt een punt 11° /1 ingevoegd, dat luidt als volgt:
"11° /1. appartementsgebouw: elk bebouwd onroerend goed bestaande uit meerdere premiewoningen of bestaande uit een premiewoning en een of meerdere eenheden zonder woonfunctie;
2° in punt 86° worden tussen het woord "wordt" en het woord "gerealiseerd" de woorden "of werd" ingevoegd.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-beb8fda34192335c696937d3 (cited by lk-f39dc062-7985-4a65-a7cc-996deb7dba32)

```text
Art. 37. Aan artikel 5.189, § 2, eerste lid, van het hetzelfde besluit, vervangen bij dit besluit, wordt een punt 7° toegevoegd, dat luidt als volgt:
"7° gascondensatieketels: de plaatsing van een gascondensatieketel met Europees productlabel A of beter ter vervanging van een ouder verwarmingssysteem. Zowel aardgascondensatieketels als propaan- of butaangascondensatieketels komen in aanmerking. In gebieden waar een aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, komen alleen aardgascondensatieketels in aanmerking. In gebieden waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, komen alleen condensatieketels op propaan of butaan in aanmerking.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-2d36aae1d3b1833bc9cc9c09 (cited by lk-f39dc062-7985-4a65-a7cc-996deb7dba32)

```text
Art. 38. Aan artikel 5.191, § 1, tweede lid, van hetzelfde besluit, vervangen bij dit besluit, wordt een punt 3° toegevoegd, dat luidt als volgt:
"3° de aankoop van materialen of uitrustingsgoederen die door de aanvrager onder begeleiding van een aannemer of begeleidingsfirma worden verwerkt of geplaatst en die werkzaamheden betreffen in de categorieën, vermeld in artikel 5.189, § 2, eerste lid, 7°. De voorgelegde facturen moeten melding maken van de begeleiding.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-7c0f13ec731bff7cf4f7f632 (cited by lk-f39dc062-7985-4a65-a7cc-996deb7dba32)

```text
Art. 39. Aan artikel 5.191 van hetzelfde besluit, vervangen bij dit besluit, wordt een paragraaf 6 toegevoegd, die luidt als volgt:
" § 6. Enkel de bewoners van wie het inkomen voldoet aan de inkomensgrenzen, vermeld in artikel 5.187, derde lid, en verhuurders komen in aanmerking voor een tegemoetkoming voor de categorie van werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 7° voor zover de aanvraag voor de tegemoetkoming voor deze werkzaamheden wordt ingediend uiterlijk op 30 juni 2026. De tegemoetkoming bedraagt 1800 euro, begrensd tot 40% van het investeringsbedrag, vermeld in artikel 5.189, § 6.
In afwijking van het eerste lid bedraagt de tegemoetkoming 2500 euro, begrensd tot 50% van het investeringsbedrag, vermeld in artikel 5.189, § 6, als de gascondensatieketel wordt geplaatst ter vervanging van een stookolieketel.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-a89bbfcb79e3d0b6bcf5d960 (context by lk-f39dc062-7985-4a65-a7cc-996deb7dba32)

```text
Art. 40. Aan artikel 5.192, eerste lid, van hetzelfde besluit, vervangen bij dit besluit, worden de volgende wijzigingen aangebracht:
1° in punt 2° wordt de zinsnede "en 7° " toegevoegd;
2° er wordt een punt 5° toegevoegd, dat luidt als volgt:
" 5° 50% van de voor dat kwartaal uitbetaalde tegemoetkomingen berekend volgens artikel 43 van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-f0bc3c712334a46fd49ce976 (context by lk-f39dc062-7985-4a65-a7cc-996deb7dba32)

```text
Art. 5.193. De categorieën van werken, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 6°, kunnen maar eenmaal worden aangevraagd in een periode van vijf jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag voor dezelfde premiewoning door dezelfde bewoner of dezelfde verhuurder.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-a9d892de7c95782975b278f4 (cited by lk-f39dc062-7985-4a65-a7cc-996deb7dba32)

```text
Art. 5.194. De bewoner of verhuurder die een aanvraag indient na de dag van bekendmaking van dit besluit in het Belgisch Staatsblad en voor 1 juli 2022 voor werkzaamheden die behoren tot een of meer categorieën, vermeld in artikel 5.189, § 2, eerste lid, en een tegemoetkoming heeft ontvangen conform de bepalingen van dit hoofdstuk, zoals van kracht voor 1 juli 2022, kan gedurende vijf jaar te rekenen vanaf de aanvraagdatum geen aanvraag doen voor diezelfde categorie van werken voor diezelfde premiewoning conform dit hoofdstuk.
Facturen, of gedeelten van facturen, die in aanmerking genomen zijn voor de berekening van een tegemoetkoming volgens dit hoofdstuk en hoofdstuk 2, zoals van kracht voor 1 juli 2022, en waarvan de aanvraag is ingediend voor 1 juli 2022, komen niet in aanmerking voor een tegemoetkoming volgens dit hoofdstuk. Facturen of gedeelten van facturen, die in aanmerking genomen zijn voor de berekening van een tegemoetkoming volgens het besluit van de Vlaamse Regering van 21 december 2018 tot instelling van een tegemoetkoming in de kosten bij de renovatie of verbetering van een bestaande woning of bij de realisatie van een nieuwe woning, en volgens het besluit van de Vlaamse Regering van 21 december 2018 tot instelling van een aanpassingspremie, komen niet in aanmerking voor een tegemoetkoming volgens dit hoofdstuk.";
2° artikel 5.195 wordt opgeheven.
```

### flemish-housing-code-government-decree-2021 p-f55f8f05f4b3dc44d80915cf (context by lk-f39dc062-7985-4a65-a7cc-996deb7dba32)

```text
De categorieën van werken, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 6°, die betrekking hebben op de gemeenschappelijke delen van een appartementsgebouw waar de premiewoning deel van uitmaakt, kunnen maar eenmaal worden aangevraagd in een periode van vijf jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag voor dezelfde premiewoning door dezelfde bewoner of dezelfde verhuurder.
De categorieën van werken, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 6°, die betrekking hebben op de premiewoning of de privatieve delen van de premiewoning, kunnen maar eenmaal worden aangevraagd in een periode van vijf jaar te rekenen vanaf de aanvraagdatum van de toegekende aanvraag voor dezelfde premiewoning door dezelfde bewoner of dezelfde verhuurder.
```

### flemish-housing-code-government-decree-2021 p-06b96f6f112cc5194a622f67 (cited by lk-f39dc062-7985-4a65-a7cc-996deb7dba32)

```text
De bewoner of verhuurder die een tegemoetkoming heeft ontvangen conform de bepalingen van dit hoofdstuk, zoals van kracht voor 1 juli 2025, kan gedurende vijf jaar te rekenen vanaf de aanvraagdatum geen aanvraag doen voor diezelfde categorie van werken voor diezelfde premiewoning conform dit hoofdstuk.
Facturen, of gedeelten van facturen, die in aanmerking genomen zijn om een tegemoetkoming conform dit hoofdstuk van dit besluit, en artikel 6.4.1/1 van het Energiebesluit van 19 november 2010, zoals van kracht vóór 1 juli 2025, en artikel 6.4.1/9 van het voormelde besluit, te berekenen en waarbij de aanvraag is ingediend vóór 1 juli 2025, komen niet in aanmerking voor een tegemoetkoming conform dit hoofdstuk.
Facturen, of gedeelten van facturen, die in aanmerking genomen zijn om een tegemoetkoming conform hoofdstuk 2, te berekenen, komen niet in aanmerking voor een tegemoetkoming conform dit hoofdstuk.
```

### flemish-housing-code-government-decree-2021 p-868159875e95c5a03d70a8ec (context by lk-f39dc062-7985-4a65-a7cc-996deb7dba32)

```text
§1. Bij de vrijwillige verkoop van sociale huurwoningen aan de zittende huurder wordt de kandidaat-koper als woonbehoeftig beschouwd als hij op de referentiedatum aan al de volgende voorwaarden voldoet:
1° hij of een van zijn gezinsleden heeft geen woning of perceel, bestemd voor woningbouw, volledig in volle eigendom;
2° hij of een van zijn gezinsleden heeft geen volledig of gedeeltelijk recht van erfpacht, opstal of vruchtgebruik op een woning of een perceel, bestemd voor woningbouw;
3° hij of een van zijn gezinsleden heeft geen woning die of perceel, bestemd voor woningbouw, dat hij of een van zijn gezinsleden zelf volledig in erfpacht of opstal heeft gegeven;
4° hij of een van zijn gezinsleden heeft geen woning die of perceel, bestemd voor woningbouw, dat hij of een van zijn gezinsleden zelf volledig in vruchtgebruik heeft gegeven;
5° hij of een van zijn gezinsleden is geen zaakvoerder, bestuurder of aandeelhouder van een vennootschap waarin hij zakelijke rechten als vermeld in punt 1° tot en met 4°, heeft ingebracht.
6° hij of een van zijn gezinsleden heeft geen woning of perceel, bestemd voor woningbouw, waarvan hij of een van zijn gezinsleden binnen drie jaar vóór de referentiedatum een gedeeltelijk zakelijk recht heeft vervreemd en waarvan hij of een van zijn gezinsleden vóór die vervreemding over het volledige zakelijke recht beschikte.
Voor de toepassing van het eerste lid worden de gezinsleden die de sociale huurwoning niet mee zullen bewonen, niet mee in aanmerking genomen.
```

### flemish-housing-code-government-decree-2021 p-c55b9d9fcc004167f51b3c87 (context by lk-f39dc062-7985-4a65-a7cc-996deb7dba32)

```text
§2. De kosten en lasten voor de verhuurder zijn de kosten en lasten die verbonden zijn aan de eigendom van de woning, zoals:
1° de kosten die verbonden zijn aan de berekening en opvolging van de maandelijkse voorafbetalingen en de jaarlijkse afrekening van de kosten en lasten, vermeld in artikel 1, §1;
2° de kosten die verbonden zijn aan:
a) de aanleg van groenruimten;
b) grote onderhoudswerken in de gemeenschappelijke delen en groenruimten, zoals het volledig (her)schilderen van de gemeenschappelijke delen en traphallen;
c) de aankoop, de installatie, het herstel en het groot onderhoud van liften, centraleverwarmingsinstallaties, ventilatiesystemen, regenwaterinstallaties, warmwatertoestellen, zonne-energiesystemen, zonneweersystemen en branddetectie-, brandbestrijdings- en beveiligingssystemen;
3° de belastingen, heffingen en retributies die verbonden zijn aan het bezit van de woning.
Art. 2. Als de verhuurder een onderhoudscontract heeft gesloten, kan het gedeelte van de kosten dat ten laste is van de huurder, aan hem worden doorgerekend.
Art. 3. De kosten en lasten die aan de huurder aangerekend worden, moeten overeenstemmen met de reële uitgaven van de verhuurder en worden aangerekend op basis van bewijskrachtige documenten.
Art. 4. Als de verhuurder de kosten of lasten, vermeld in artikel 1, §1, moet verdelen onder verschillende huurders, doet hij dat op de volgende wijze:
1° voor de kosten, vermeld in artikel 1, §1, 1°, wordt het verbruik per woningcomplex of per kostenplaats, als er individuele tellers per woning zijn, bepaald aan de hand van de tellerstand. De kosten van de huur, het onderhoud en het gebruik van de tellers worden gelijk verdeeld over de woningen. Als er alleen een collectieve teller met individuele meettoestellen in de woningen staat, worden de kosten van de huur, het onderhoud en het gebruik van de tellers verdeeld op basis van de opname van de individuele meterstand of op basis van de verdeelsleutel die wordt aanbevolen door de firma die de meters heeft geïnstalleerd. De kostprijs van de huur, het onderhoud en de opname van de meettoestellen wordt gelijk verdeeld over het aantal woningen, alsook eventuele andere vaste kosten. Als er een collectieve teller staat zonder individuele meettoestellen van water, worden de kosten verdeeld volgens het aantal bewoners per woning. Het verbruik van gas, stookolie, elektriciteit en andere energie wordt gelijk of proportioneel verdeeld op basis van de oppervlakte van de woningen, naargelang de beslissing van de verhuurder;
2° de kosten, vermeld in artikel 1, §1, 2°, worden per woningcomplex gelijk verdeeld over het aantal woningen. Als er alleen een collectieve teller staat zonder individuele meettoestellen en het verbruik van de gemene delen niet kan worden vastgesteld, worden de totale verbruikskosten per woningcomplex verdeeld overeenkomstig de werkwijze, vermeld in 1°;
3° de kosten, vermeld in artikel 1, §1, 3° en 4°, worden gelijk verdeeld over het aantal woningen waarvoor ze zijn gemaakt;
4° als de omniumbrandverzekering, vermeld in artikel 1, §1, 5°, betrekking heeft op verschillende woningen, verdeelt de verhuurder de kostprijs van de premie van de afstand van verhaal en de uitbreiding van het verhaal van derden gelijk over het aantal woningen, of volgens de sleutel die de verzekeraar aanbeveelt;
5° de kosten, vermeld in artikel 1, §1, 6°, worden gelijk verdeeld onder de huurders die van de antenne gebruikmaken;
6° als de kosten, vermeld in artikel 1, §1, 7° en 8°, samenhangen met de kosten, vermeld in artikel 1, §1, 1°, worden ze per woningcomplex verdeeld conform de verdeling van de desbetreffende verbruikspost. In de andere gevallen worden ze op basis van het aantal bewoners of de oppervlakte van de woningen gelijk of proportioneel verdeeld over het aantal woningen waarvoor de kosten zijn gemaakt, naargelang de beslissing van de verhuurder.
```

### flemish-housing-code-government-decree-2021 p-1dead1df2975673193cba4d0 (cited by lk-f39dc062-7985-4a65-a7cc-996deb7dba32)

```text
De tegemoetkoming conform dit hoofdstuk is afhankelijk van het inkomen van de bewoner en de gehuwde of wettelijk samenwonende partner die mee de premiewoning bewoont.
De volgende inkomenscategorieën zijn van toepassing:
1° inkomenscategorie 1: het inkomen bedraagt meer dan:
a) 53.880 euro voor een alleenstaande;
b) 76.980 euro voor een alleenstaande met één persoon ten laste, te verhogen met 4.320 euro per persoon ten laste vanaf de tweede persoon ten laste;
c) 76.980 euro voor andere personen, te verhogen met 4.320 euro per persoon ten laste;
2° inkomenscategorie 2: het inkomen bedraagt niet meer dan:
a) 53.880 euro voor een alleenstaande;
b) 76.980 euro voor een alleenstaande met één persoon ten laste, te verhogen met 4.320 euro per persoon ten laste vanaf de tweede persoon ten laste;
c) 76.980 euro voor andere personen, te verhogen met 4.320 euro per persoon ten laste;
3° inkomenscategorie 3: het inkomen bedraagt niet meer dan:
a) 42.340 euro voor een alleenstaande;
b) 59.270 euro voor een alleenstaande met één persoon ten laste, te verhogen met 4.320 euro per persoon ten laste vanaf de tweede persoon ten laste;
c) 59.270 euro voor andere personen, te verhogen met 4.320 euro per persoon ten laste;
4° inkomenscategorie 4: het inkomen bedraagt niet meer dan:
a) 24.230 euro voor een alleenstaande;
b) 36.340 euro voor een alleenstaande met één persoon ten laste, te verhogen met 4.320 euro per persoon ten laste vanaf de tweede persoon ten laste;
c) 36.340 euro voor andere personen, te verhogen met 4.320 euro per persoon ten laste.
Alleen aanvragers waarvan het inkomen voldoet aan de voorwaarden van inkomenscategorie 3 en 4, vermeld in het tweede lid, komen in aanmerking voor een tegemoetkoming conform dit hoofdstuk.
De bewoner die niet voldoet aan de voorwaarden, vermeld in artikel 5.188, wordt ingedeeld in inkomenscategorie 1 als vermeld in het tweede lid.
```

### flemish-housing-code-government-decree-2021 p-ea8475f82e7225f793621610 (context by lk-f39dc062-7985-4a65-a7cc-996deb7dba32)

```text
De bedragen vermeld in het tweede lid, worden gekoppeld aan het gezondheidsindexcijfer 132,96 van oktober 2024 (basisjaar 2013). Ze worden jaarlijks op 1 januari aangepast aan het gezondheidsindexcijfer van de maand oktober die voorafgaat aan de aanpassing en afgerond naar het hogere tiental.
In het vijfde lid wordt verstaan onder gezondheidsindexcijfer: het prijsindexcijfer dat berekend wordt voor de toepassing van artikel 2 van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van 's lands concurrentievermogen, bekrachtigd bij de wet van 30 maart 1994 houdende sociale bepalingen.
```

### flemish-housing-code-government-decree-2021 p-e1129a990aaf95c3582fc549 (context by lk-f39dc062-7985-4a65-a7cc-996deb7dba32)

```text
§2. De tegemoetkoming wordt berekend per categorie van werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 6°, op basis van het in aanmerking te nemen investeringsbedrag, vermeld in artikel 5.189, § 6.
```

### flemish-housing-code-government-decree-2021 p-b0fc5d43d00c7b7d45d39a2e (cited by lk-f39dc062-7985-4a65-a7cc-996deb7dba32)

```text
§3. Voor de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 6°, wordt het bedrag van de tegemoetkoming naargelang het geval vastgesteld op 50% of 35% van het in aanmerking te nemen investeringsbedrag, vermeld in artikel 5.189, § 6.
Het percentage, vermeld in het eerste lid, bedraagt:
1° 50% voor de verhuurder;
2° 50% voor de bewoner die voldoet aan de inkomensgrenzen van inkomenscategorie 4, vermeld in artikel 5.187, tweede lid, 4°;
3° 35% voor de bewoner die voldoet aan de inkomensgrenzen van inkomenscategorie 3, vermeld in artikel 5.187, tweede lid, 3°.
§3/1. In afwijking van paragraaf 2 en 3 bedraagt de tegemoetkoming voor de werkzaamheden vermeld in artikel 5.189, §2, eerste lid, 3°, d), 64 euro/m² , begrensd op 50% van het in aanmerking te nemen investeringsbedrag, vermeld in artikel 5.189, §6, voor de verhuurder en voor de bewoner, vermeld in paragraaf 3, tweede lid, 2°, en begrensd op 35% voor de bewoner, vermeld in paragraaf 3, tweede lid, 3°.
Als de aanvraag van de tegemoetkoming naast de werkzaamheden vermeld in artikel 5.189, §2, eerste lid, 3°, d), ook andere werkzaamheden vermeld in artikel 5.189, §2, eerste lid, 3°, bevat, wordt de tegemoetkoming voor de categorie van werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 3°, begrensd op 50% van het in aanmerking te nemen investeringsbedrag, vermeld in artikel 5.189, §6, tweede lid, 3°, voor de verhuurder en de bewoner, vermeld in paragraaf 3, tweede lid, 2° en op 35% voor de bewoner, vermeld in paragraaf 3, tweede lid, 3°.
```

### flemish-housing-code-government-decree-2021 p-cdfec301d5909e7120e3380a (context by lk-f39dc062-7985-4a65-a7cc-996deb7dba32)

```text
§4. ...
```

### flemish-housing-code-government-decree-2021 p-6bd16e53a7ef76b59c53ff96 (context by lk-f39dc062-7985-4a65-a7cc-996deb7dba32)

```text
§6. Het in aanmerking te nemen investeringsbedrag is de kostprijs van de werken, exclusief btw, zoals vermeld op de facturen, vermeld in artikel 5.191, § 1 en bedraagt minstens 1.000 euro, exclusief btw, per categorie van werkzaamheden, vermeld in paragraaf 2.
Het in aanmerking te nemen investeringsbedrag bedraagt maximaal:
1° 11.500,00 euro, exclusief btw voor de categorie, vermeld in paragraaf 2, eerste lid, 1° ;
2° 10.000,00 euro, exclusief btw, voor de categorie, vermeld in paragraaf 2, eerste lid, 2° ;
3° 10.500,00 euro, exclusief btw, voor de categorie, vermeld in paragraaf 2, eerste lid, 3° ;
4° 3.000,00 euro, exclusief btw, voor de categorie, vermeld in paragraaf 2, eerste lid, 4° ;
5° 4.000,00 euro, exclusief btw, voor de categorie, vermeld in paragraaf 2, eerste lid, 5° ;
6° 6.000,00 euro, exclusief btw, voor de categorie, vermeld in paragraaf 2, eerste lid, 6°.
```

### flemish-housing-code-government-decree-2021 p-9f221693726ca0ee2ecfbe0e (cited by lk-f39dc062-7985-4a65-a7cc-996deb7dba32)

```text
§7. De premiewoning of het gebouw dat volledig of gedeeltelijk wordt herbestemd tot nieuwe premiewoning ligt in het Vlaamse Gewest en voldoet aan een van de volgende voorwaarden:
1° het is aangesloten op het elektriciteitsnetwerk vóór 1 januari 2006;
2° de eerste ingebruikneming ervan dateert volgens de meest recente gegevens van de Federale Overheidsdienst Financiën van vóór 1 januari 2006.
```

### flemish-housing-code-government-decree-2021 p-fb0a392ad11f1612f02ff194 (context by lk-f39dc062-7985-4a65-a7cc-996deb7dba32)

```text
§8. Een herbouw, vermeld in artikel 1.1.1, §2, 47/2°, van het Energiebesluit van 19 november 2010, komt niet in aanmerking voor een tegemoetkoming volgens dit hoofdstuk.
```

### flemish-housing-code-government-decree-2021 p-73cea6099c65273d8e6d19a3 (context by lk-f39dc062-7985-4a65-a7cc-996deb7dba32)

```text
§5. Als de tegemoetkoming die overeenkomstig dit hoofdstuk wordt verleend betrekking heeft op werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 1° tot en met 6°, die worden uitgevoerd aan de gemeenschappelijke delen in een appartementsgebouw, dient eerst de vereniging van mede-eigenaars de aanvraag in bij het unieke loket. De vereniging van mede-eigenaars voegt alle facturen bij de aanvraag die betrekking hebben op de werkzaamheden, vermeld in artikel 5.189, §2, eerste lid, 1° tot en met 6°, die worden uitgevoerd aan de gemeenschappelijke delen en die niet dateren van meer dan twee jaar voor de aanvraagdatum, noch van na de aanvraagdatum van de aanvraag van de vereniging van mede-eigenaars.
Als er voor het appartementsgebouw geen vereniging van mede-eigenaars werd opgericht, wordt de aanvraag, vermeld in het eerste lid, ingediend door één individuele investeerder, vermeld in artikel 1.1.1, §2, 55/1° van het Energiebesluit van 19 november 2010, samen met het schriftelijk akkoord van alle eigenaars van het appartementsgebouw.
Na ontvangst van de aanvraag, vermeld in het eerste lid, meldt het unieke loket aan de vereniging van mede-eigenaars of aan de investeerder, vermeld in het tweede lid, dat de aanvrager voor de werkzaamheden, vermeld in het eerste lid, een aanvraag kan indienen volgens dit hoofdstuk. De aanvrager kan uiterlijk twee jaar na de datum van deze melding een aanvraag indienen bij het unieke loket voor de werkzaamheden aan de gemeenschappelijke delen in een appartementsgebouw waar de premiewoning deel van uitmaakt. Deze aanvraag zal gekoppeld worden aan de aanvraag, vermeld in het eerste lid. In afwijking van paragraaf 1, zal de tegemoetkoming die wordt toegekend aan de aanvrager, voor de werkzaamheden, vermeld in het eerste lid, die worden uitgevoerd aan de gemeenschappelijke delen, berekend worden op basis van de in aanmerking genomen facturen, gevoegd bij de aanvraag, vermeld in het eerste lid. De tegemoetkoming die wordt toegekend aan de aanvrager, wordt beperkt overeenkomstig het proportionele aandeel dat de premiewoning heeft in de gemeenschappelijke delen van het appartementsgebouw. Artikel 5.189, §6, tweede lid is van overeenkomstige toepassing op het proportioneel in aanmerking genomen investeringsbedrag. De tegemoetkoming wordt vervolgens verminderd met het proportionele aandeel voor die premiewoning in de gemeenschappelijke delen van het appartementsgebouw, in de premies, vermeld in artikel 6.4.1/1 van het Energiebesluit van 19 november 2010, voor die betreffende werkzaamheden aan de gemeenschappelijke delen, die overeenkomstig artikel 6.4.1/2, 1°, van het Energiebesluit van 19 november 2010, werden toegekend aan de vereniging van mede-eigenaars of de investeerder, vermeld in het tweede lid. De minister bepaalt welk bewijsstuk de aanvrager moet voorleggen om het aandeel van de premiewoning in de gemeenschappelijke delen van het appartementsgebouw te kunnen bepalen.
```

### flemish-housing-code-government-decree-2021 p-8388591caba5324b18fcc817 (cited by lk-f39dc062-7985-4a65-a7cc-996deb7dba32)

```text
§6. ...
```

### flemish-housing-code-government-decree-2021 p-958369cc018e775a8cad27fb (context by lk-f39dc062-7985-4a65-a7cc-996deb7dba32)

```text
Onder de voorwaarden en voor de bedragen, vermeld in deze titel, neemt het Vlaamse Gewest de premies ten laste van een verzekering voor de volgende risico's:
1° het risico van de werknemer die ten gevolge van onvrijwillige werkloosheid of arbeidsongeschiktheid niet in staat is de contractuele verplichtingen na te komen die voortvloeien uit een lening voor de bouw, de koop, de koop met renovatie of de renovatie van zijn enige woning;
2° het risico van de zelfstandige die ten gevolge van arbeidsongeschiktheid niet in staat is de contractuele verplichtingen na te komen die voortvloeien uit een lening voor de bouw, de koop, de koop met renovatie of de renovatie van zijn enige woning;
3° het risico van de zelfstandige die ten gevolge van de onvrijwillige stopzetting van zijn zelfstandige activiteit niet in staat is de contractuele verplichtingen na te komen die voortvloeien uit een lening voor de bouw, de koop, de koop met renovatie of de renovatie van zijn enige woning.
De verzekering, vermeld in het eerste lid, wordt uitbesteed aan een verzekeraar, die een geregelde verslaggeving en de nodige controlemogelijkheden biedt aan het agentschap.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-dda06e328736e0f20ec97cec (context by lk-ff2573ea-60db-47c5-86b3-615bffb0a200)

```text
Art. 15. In artikel 6.4.1/1/5 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 9 juli 2021, wordt tussen het derde en het vierde lid een lid ingevoegd, dat luidt als volgt:
"De premie, vermeld in het eerste lid, kan alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-3db2f3bea7950706818ca601 (cited by lk-ff2573ea-60db-47c5-86b3-615bffb0a200)

```text
Art. 16. Artikel 6.4.1/2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en gewijzigd bij de besluiten van de Vlaamse Regering van 29 november 2013 en 18 september 2020, wordt vervangen door wat volgt:
"Art. 6.4.1/2. Bij woongebouwen in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht komen de premies, vermeld in artikel 6.4.1/1 en artikel 6.4.1/1/1, toe aan:
1° de vereniging van mede-eigenaars, voor werkzaamheden aan gemeenschappelijke delen, waarbij de in artikel 6.4.1/1/1 vermelde maximumpremies per wooneenheid of niet-residentiële eenheid vermenigvuldigd worden met het aantal wooneenheden en niet-residentiële eenheden;
2° de individuele investeerder, voor werkzaamheden aan privatieve delen.
"In afwijking van het eerste lid, 2°, kan de vereniging van mede-eigenaars in geval van een gezamenlijke investering voor andere werkzaamheden dan de werkzaamheden, vermeld in artikel 6.4.1/1 en 6.4.1/1/1, met een gezamenlijke factuur en het schriftelijke akkoord van alle individuele investeerders, in hun naam en voor hun rekening, de premieaanvraag indienen.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-e2c4b16bdbb1d0b19149b207 (context by lk-ff2573ea-60db-47c5-86b3-615bffb0a200)

```text
Art. 17. Aan artikel 6.4.1/3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en gewijzigd bij de besluiten van de Vlaamse Regering van 29 november 2013, 27 november 2015 en 15 juli 2016, wordt een vijfde lid toegevoegd dat luidt als volgt:
"De aanvraag van de premie wordt ingediend binnen twaalf maanden na de datum van het energieprestatiecertificaat bij de bouw. De premie kan per woning of wooneenheid slechts één keer worden aangevraagd.".
```

### flemish-energy-decree-2010 p-4577b1a19432b7e0c57f1fbb (context by lk-ff2573ea-60db-47c5-86b3-615bffb0a200)

```text
§1. Bij woongebouwen in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht komen de premies, vermeld in artikel 6.4.1/1/2, artikel 6.4.1/1/5 en artikel 6.4.1/1/6, toe aan:
1° de vereniging van mede-eigenaars, voor werkzaamheden aan gemeenschappelijke delen, waarbij de in artikel 6.4.1/1/2 vermelde maximumpremies per wooneenheid of niet-residentiële eenheid vermenigvuldigd worden met het aantal wooneenheden en niet-residentiële eenheden;
2° de individuele investeerder, voor werkzaamheden aan privatieve delen.
In afwijking van het eerste lid, 2°, kan de vereniging van mede-eigenaars in geval van een gezamenlijke investering, een gezamenlijke factuur en het schriftelijke akkoord van alle individuele investeerders, in hun naam en voor hun rekening, de premie-aanvraag indienen.
```

### flemish-energy-decree-2010 p-2a6a4f4d9a382749bbaf7847 (cited by lk-ff2573ea-60db-47c5-86b3-615bffb0a200)

```text
§2. Voor appartementsgebouwen waarvoor een vereniging van mede-eigenaars is opgericht, komen de premies, vermeld in artikel 6.4.1/1 en artikel 6.4.1/1/1, toe aan:
1° de vereniging van mede-eigenaars, voor werkzaamheden aan gemeenschappelijke delen, waarbij de in artikel 6.4.1/1/1 vermelde maximumpremies per wooneenheid of niet-residentiële eenheid vermenigvuldigd worden met het aantal wooneenheden en niet-residentiële eenheden;
2° de individuele investeerder, voor werkzaamheden aan privatieve delen.
De premies voor werkzaamheden aan de gemeenschappelijke delen, vermeld in het eerste lid, 1°, worden aangevraagd door de vereniging van mede-eigenaars conform de aanvraagprocedure, vermeld in artikel 5.191, §5, en artikel 5.193 van het Besluit Vlaamse Codex Wonen van 2021. In afwijking van artikel 6.4.1/1, §1, eerste en tweede lid, zijn bij premieaanvragen die vanaf 1 juli 2025 zijn ingediend voor investeringen in de gemeenschappelijke delen in woongebouwen de premies, vermeld in artikel 6.4.1/1, §2, en artikel 6.4.1/1/1, tweede lid, van toepassing. In afwijking van artikel 6.4.1/1 en 6.4.1/1/1 worden die premies echter telkens begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw en is er geen begrenzing tot een maximaal aantal m2 die voor de premie in aanmerking komen.
De premies voor werkzaamheden aan de gemeenschappelijke delen, vermeld in het eerste lid, 1°, worden aangevraagd door de vereniging van mede-eigenaars conform de aanvraagprocedure, vermeld in artikel 5.191, §5, en artikel 5.193 van het Besluit Vlaamse Codex Wonen van 2021. In afwijking van het tweede lid en van artikel 6.4.1/1, §1, eerste en tweede lid, en artikel 6.4.1/1/1, is de volgende regeling van toepassing:
1° bij premieaanvragen die vanaf 1 maart 2026 zijn ingediend voor investeringen in de gemeenschappelijke delen in woongebouwen zijn de premies, vermeld in artikel 6.4.1/1, §2, die tot en met 28 februari 2026 kunnen worden ingediend, van toepassing. In afwijking van artikel 6.4.1/1 worden die premies echter begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw en is er geen begrenzing tot een maximaal aantal m2 die voor de premie in aanmerking komen.
2° bij premieaanvragen die vanaf 1 maart 2026 zijn ingediend voor investeringen in de gemeenschappelijke delen in woongebouwen zijn de premies, vermeld in artikel 6.4.1/1/1, tweede lid, die vanaf 1 maart 2026 tot en met 21 december 2027 kunnen worden ingediend, van toepassing. In afwijking van artikel 6.4.1/1/1 worden die premies echter begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw en is er geen begrenzing tot een maximaal aantal m2 die voor de premie in aanmerking komen.
De premies voor werkzaamheden aan de privatieve delen, vermeld in het eerste lid, 2°, moeten worden aangevraagd door de individuele investeerder per appartement.
Indien er geen vereniging van mede-eigenaars is opgericht voor het appartementsgebouw, worden de premies, vermeld in het eerste lid, aangevraagd door één individuele investeerder, met het schriftelijk akkoord van alle eigenaars van dat woongebouw conform artikel 5.191, §5, tweede lid van het Besluit Vlaamse Codex Wonen van 2021. De premie wordt in haar geheel uitbetaald aan deze aanvrager.
```

### flemish-energy-decree-2010 p-0d7a0b9896860f2767e4af8a (context by lk-ff2573ea-60db-47c5-86b3-615bffb0a200)

```text
§2. In afwijking van paragraaf 1, eerste en tweede lid, wordt bij premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend voor eigenaars-bewoners van wie het inkomen voldoet aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 2°, van het Besluit Vlaamse Codex Wonen van 2021 en als voldaan is aan de voorwaarden, vermeld in artikel 5.188 van het voormelde besluit:
1° de premie, vermeld in paragraaf 1, eerste lid, 1°, verdubbeld;
2° de premie, vermeld in paragraaf 1, eerste lid, 2° tot en met 5°, met 50% verhoogd,
3° de premie, vermeld in paragraaf 1, eerste lid, 6°, verhoogd tot 64 euro/m2.
De premies, vermeld in het eerste lid, worden begrensd tot 25% van de in aanmerking komende investeringskosten, exclusief btw.
De overige voorwaarden, vermeld in paragraaf 1, blijven van overeenkomstige toepassing.
```

### flemish-energy-decree-2010 p-813471889569088b03547deb (cited by lk-ff2573ea-60db-47c5-86b3-615bffb0a200; excerpt; retrieve the complete passage with source.passages)

```text
[... 1682 characters before]
ndsverwarming in een volledige premiewoning of nieuwe premiewoning of een volledig collectief woongebouw of nieuw collectief woongebouw, of plaatsing in een premiewoning, nieuwe premiewoning, woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw die in een gebied liggen waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen die vóór 1 juli 2025 zijn ingediend 8000 euro, begrensd tot 40% van de in aanmerking komende investeringskosten
premieaanvragen (ander dan de vijfde rij) die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend
4000 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw
volledige vervanging van elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of een volledig woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw, die op het ogenblik van de werken op het elektriciteitsdistributienet is aangesloten met toepassing van uitsluitend nachttarief of plaatsing in een premiewoning, nieuwe premiewoning, woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw die gelegen is in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 6000 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw
Premieaanvragen die vanaf 1 maart 2026 tot en met 31 december 2027 zijn ingediend 4000 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw
3° een premie per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw voor een door een aannemer nieuw geplaatste lucht-waterwarmtepomp, volgens de volgende criteria:
criterium premie
premieaanvragen (ander dan de tweede en derde rij) die vóór 1 juli 2025 zijn ingediend 3000 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
plaatsing in een premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw van een huishoudelijke afnemer met toepassing van uitsluitend nachttarief op het ogenblik van de uitvoering van de werken, voor premieaanvragen die vóór 1 juli 2025 zijn ingediend 3600 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
vervanging van elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of een volledig collectief woongebouw of nieuw collectief woongebouw, of plaatsing in een premiewoning, nieuwe premiewoning, woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw die in een gebied liggen waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen die vóór 1 juli 2025 zijn ingediend 6000 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
Premieaanvragen (ander dan de vijfde rij) die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 2250 euro, begrensd tot 20% van de in aanme
[... 1210 characters after]
```

### flemish-energy-decree-2010 p-c12a49528e75f9a0859180ea (context by lk-ff2573ea-60db-47c5-86b3-615bffb0a200)

```text
criterium premie
premieaanvragen (ander dan de tweede en derde rij) die vóór 1 juli 2025 zijn ingediend 2000 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
plaatsing in een premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectieve woongebouw van een huishoudelijke afnemer met toepassing van uitsluitend nachttarief op het ogenblik van de uitvoering van de werken, voor premieaanvragen die vóór 1 juli 2025 zijn ingediend 2400 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
vervanging van elektrische weerstandsverwarming in een volledige premiewoning, nieuwe premiewoning of volledig collectief woongebouw of nieuw collectief woongebouw, voor premieaanvragen die vóór 1 juli 2025 zijn ingediend 4000 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
premieaanvragen (ander dan de vijfde rij) die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 1500 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw
volledige vervanging van elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of een volledig woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw, die op het ogenblik van de werken op het elektriciteitsdistributienet is aangesloten met toepassing van uitsluitend nachttarief, voor premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 2250 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw
Premieaanvragen die vanaf 1 maart 2026 tot en met 31 december 2027 zijn ingediend 800 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw
4° een premie per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw, voor een door een aannemer nieuw geplaatste lucht-luchtwarmtepomp, volgens de volgende criteria:
criterium premie
premieaanvragen (ander dan de tweede en derde rij) die voor 1 juli 2025 zijn ingediend 300 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
plaatsing in een premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw van een huishoudelijke afnemer met toepassing van uitsluitend nachttarief op het ogenblik van de uitvoering van de werken, voor investeringen met eindfactuur vanaf 1 januari 2021 en premieaanvragen tot en met 30 juni 2025 360 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
vervanging elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of het volledige collectief woongebouw of nieuw collectief woongebouw, of plaatsing in een premiewoning, nieuwe premiewoning, woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen tot en met 30 juni 2025 600 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
premieaanvragen (ander dan de vijfde rij) die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend
300 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw
volledige vervanging van elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning of een volledig woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw, die op het ogenblik van de werken op het elektriciteitsdistributienet is aangesloten met toepassing van uitsluitend nachttarief of plaatsing in een premiewoning, nieuwe premiewoning, woongebouw, collectief woongebouw, nieuw woongebouw of nieuw collectief woongebouw die gelegen is in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken, voor premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 450 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw
Premieaanvragen die vanaf 1 maart 2026 tot en met 31 december 2027 zijn ingediend 300 euro, begrensd tot 20% van de in aanmerking komende investeringskosten, exclusief btw
5° een premie per premiewoning, nieuwe premiewoning, collectief woongebouw of nieuw collectief woongebouw, voor een door een aannemer nieuw geplaatste warmtepompboiler die uitsluitend gebruikt wordt voor de productie van sanitair warm water en beschikt over een regeling om de warmwatertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te kunnen doen, volgens de volgende criteria:
criterium premie
premieaanvragen (ander dan de tweede rij) die vóór 1 juli 2025 zijn ingediend
900 euro, begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
```

