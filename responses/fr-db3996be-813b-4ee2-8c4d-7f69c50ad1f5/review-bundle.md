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
  "seconds": 10.0,
  "detail": "run by the remote factory executor at e8b29d153c8d24b7bc494eaf4ca3ffea30432a88"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.9,
  "detail": "run by the remote factory executor at e8b29d153c8d24b7bc494eaf4ca3ffea30432a88"
 }
]
```

## lk-ee277b34-ed2f-4c56-828c-d849b35ccbb6

- inputSha256: `3126e5f5fcbbe4981d39fc46883c83650977771e809a06cc1abd80ae17da5c94`
- dependencyDigests: `{}`
- passages: plant-protection-sustainable-use-royal-decree-2013-03-19/p-2385c5aab363991831f34174 (context), plant-protection-sustainable-use-royal-decree-2013-03-19/p-86d12103bc62f336a7f13c58 (cited), plant-protection-sustainable-use-royal-decree-2013-03-19/p-138507b0152a03c63b2b6479 (context), plant-protection-sustainable-use-royal-decree-2013-03-19/p-f49c1344034bc5e67204fb94 (context), plant-protection-sustainable-use-royal-decree-2013-03-19/p-29e2627cbdd6553b8d565e67 (cited), plant-protection-sustainable-use-royal-decree-2013-03-19/p-c5c90a63552db5ca5d966da3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ee277b34-ed2f-4c56-828c-d849b35ccbb6","kind":"obligation","title":"Royal decree of 19 March 2013 on the sustainable use of plant protection products, art. 21, § 1, first paragraph, §§ 2 and 3 (Justel text updated to 1 July 2025; in force 25 November 2015): a holder of the 'Assistant professional use' (P1) phytolicence uses products for professional use only under the authority of a holder of a 'Professional use' (P2) or 'Distribution/Advice' (P3) phytolicence; at most ten P1 holders use such products under the authority of the same P2 or P3 holder; in the agriculture and horticulture sector the P2 or P3 holder must himself manage the parcel or crop treated","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-86d12103bc62f336a7f13c58","quote":"Houders van een fytolicentie \" Assistent professioneel gebruik \" gebruiken producten voor professioneel gebruik uitsluitend onder het gezag van een houder van een fytolicentie \" Professioneel gebruik \" of \" Distributie/Voorlichting \"."},{"id":"e2","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-86d12103bc62f336a7f13c58","quote":"Maximaal tien houders van een fytolicentie \" Assistent professioneel gebruik \" gebruiken producten voor professioneel gebruik onder het gezag van eenzelfde houder van een fytolicentie \" Professioneel gebruik \" of \" Distributie/Voorlichting \"."},{"id":"e3","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-86d12103bc62f336a7f13c58","quote":"is in de landbouw- en tuinbouwsector het gebruik van producten voor professioneel gebruik door een houder van een fytolicentie \" Assistent professioneel gebruik \" uitsluitend toegestaan indien de voornoemde persoon de producten voor professioneel gebruik gebruikt onder het gezag van een houder van een fytolicentie \" Professioneel gebruik \" of \" Distributie/Voorlichting \" die zelf het te behandelen perceel of teelt beheert."},{"id":"e4","sourceId":"plant-protection-sustainable-use-royal-decree-2013-03-19","passageId":"p-29e2627cbdd6553b8d565e67","quote":"De artikelen 12 tot en met 30, de artikelen 40 tot en met 44, en de artikelen 46 en 47 treden in werking op 25 november 2015."}],"actor":{"text":"The holder of a phytolicence 'Assistent professioneel gebruik' (P1) who uses products for professional use.","evidenceIds":["e1"]},"action":{"text":"Uses products for professional use only under the authority of a holder of a phytolicence 'Professioneel gebruik' (P2) or 'Distributie/Voorlichting' (P3) (§ 1, first paragraph).","evidenceIds":["e1"]},"conditions":[{"text":"At most ten P1 holders use products for professional use under the authority of the same P2 or P3 holder (§ 3).","evidenceIds":["e2"]},{"text":"Only in the agriculture and horticulture sector, and without prejudice to § 1: P1 use is allowed only under the authority of a P2 or P3 holder who himself manages the parcel or crop to be treated (§ 2).","evidenceIds":["e3"]}],"timing":[{"text":"Art. 21 applies from 25 November 2015 (art. 57, which puts arts. 12 to 30 into force on that date).","evidenceIds":["e4"]}],"quantities":[{"text":"At most ten P1 holders per P2 or P3 holder.","evidenceIds":["e2"]}],"limitations":["Quoted from the Justel consolidation of the royal decree of 19 March 2013 on the sustainable use of plant protection products and adjuvants (source plant-protection-sustainable-use-royal-decree-2013-03-19, Dutch, text updated to 1 July 2025). Justel pages carry no version dates, so the check reports this proposition as UNDATED. The copy also holds 'TOEKOMSTIG RECHT' versions of art. 2 and art. 9/1 from the royal decree of 3 June 2025 (in force 1 January 2026: a definition of sprayers subject to inspection and a 75% drift-reduction minimum); they do not change the articles quoted here, and amendments after 1 July 2025 were not verified.","Art. 21 does not say whether the P2 or P3 holder must be present when the P1 holder uses the products, nor what 'authority' (gezag) requires beyond the declaration of § 1, second paragraph, which is held in lk-4c427278-054e-4c17-9253-92dc37b8511a.","Not triggered: a worker who holds a P2 or P3 licence himself needs no authority relationship; § 2 does not apply to work outside agriculture and horticulture, such as weed control on paving for a construction company, which remains under § 1 and § 3. Which licence a professional user must hold is held in lk-1e8885a9-388a-47ef-940a-b6c3cc909f87.","For Flie: a company could record under whose authority each P1 holder works and count P1 holders per P2 or P3 holder as its own data; Flie does not decide whether the relationship is valid.","LR5 improvement 2026-12-15: split from lk-3eabb200-f6ba-477f-b7b7-c04d806b00a8, which two independent reviews found joined the P1 holder's use restriction with the P2 or P3 holder's declaration duty (a different actor, inserted separately by the royal decree of 27 February 2019); this record holds the P1 holder's restriction with §§ 2 and 3 and the entry into force of art. 57.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-3eabb200-f6ba-477f-b7b7-c04d806b00a8","evidenceIds":["e1"],"note":"Atomic successor for the P1 holder's use restriction (art. 21, § 1, first paragraph, §§ 2 and 3)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-11-25","evidenceIds":["e4"],"note":"Royal decree of 19 March 2013, art. 57: arts. 12 to 30 enter into force on 25 November 2015. The first paragraph of art. 21, § 1, is outside the part replaced on 15 April 2019."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-175f2381-4d2d-44c3-bfbb-f28f9cb275d0

- inputSha256: `f76b663973de73f4ea96b64d5541e545653ebd8801b83f6d8073e70cf4e1f20b`
- dependencyDigests: `{"lk-09e45f38-5ec7-4b2d-b7a2-6bb945fb2a10": "aec8a89b07d14b99b3e8573bf8af7b1d450df504fc3e518e821c29c92f178e77"}`
- passages: posting-act-2002/p-f924bced091e0bb5ced1ae54 (context), posting-act-2002/p-d82efe54064af5d9954df742 (cited), posting-act-2002/p-0dce7d590b38522112e11886 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-175f2381-4d2d-44c3-bfbb-f28f9cb275d0","kind":"exception","title":"Posting Act 2002 art. 4, 8°: the Act does not apply to a driver in the road-transport sector who only transits Belgian territory without loading or unloading freight and without passengers boarding or alighting, or to his employer","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"posting-act-2002","passageId":"p-d82efe54064af5d9954df742","quote":"Deze wet is niet van toepassing op :"},{"id":"e2","sourceId":"posting-act-2002","passageId":"p-d82efe54064af5d9954df742","quote":"op de bestuurder die in het kader van activiteiten in de sector van het wegvervoer, het Belgisch grondgebied enkel doorkruist, zonder dat er vracht wordt geladen of gelost en zonder dat er passagiers in- of uitstappen, en op zijn werkgever."},{"id":"e3","sourceId":"posting-act-2002","passageId":"p-d82efe54064af5d9954df742","quote":"(1)<W 2022-06-19/01, art. 7, 006; Inwerkingtreding : 11-07-2022>"}],"actor":{"text":"A driver in road-transport sector activities who only crosses Belgian territory, and his employer.","evidenceIds":["e1","e2"]},"action":{"text":"The Posting Act of 5 March 2002 does not apply to them, provided no freight is loaded or unloaded and no passengers board or alight in Belgium.","evidenceIds":["e1","e2"]},"timing":[{"text":"Art. 4 in this wording was inserted by the Act of 19 June 2022, in force 11 July 2022.","evidenceIds":["e3"]}],"limitations":["Split in LR5 from lk-12fa203e-d537-43c4-8766-c13eb69386a3; passages p-d82efe54064af5d9954df742 (art. 4) and p-8a32ba4b89e327101300a253 (art. 2, 5° to 7°).","Instrument: Act of 5 March 2002 on working, wage and employment conditions for workers posted to Belgium and compliance with them (federal statute), consolidated Justel text updated to 11 July 2022 (title block p-30d62c2128f5b25f3392475e: published 13 March 2002, in force 1 April 2002). It transposes Directives 96/71/EC, 2014/67/EU, (EU) 2018/957 and (EU) 2020/1057 (art. 1/1). Amendments after 11 July 2022 were not verified.","The archived Justel HTML shows replacement characters for section signs, degree signs and some accented letters (België, één); quotes stop before them, so some quotes end mid-word.","For Flie: relevant only to a construction company (PC 124) carrying goods for third parties across borders with drivers it posts to Belgium, or to a company receiving foreign drivers' transport; Flie does not model transport posting.","LR5 improvement 2026-12-16: split from the compound record lk-12fa203e-d537-43c4-8766-c13eb69386a3 after two blind Opus initial reviews (run-lr5-opus-w12-5985-a and -b, package lp-59850a9bfec060d375866b53) found it bundled separately amendable exclusions; this record states art. 4, 8° only. Quotations re-checked against the archived text; the original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-12fa203e-d537-43c4-8766-c13eb69386a3","evidenceIds":["e2"],"note":"Atomic successor: art. 4, 8° of the Posting Act."},{"type":"DEPENDS_ON","target":"lk-09e45f38-5ec7-4b2d-b7a2-6bb945fb2a10","evidenceIds":["e2"],"note":"The exclusion concerns drivers in 'activities in the road-transport sector' as defined in art. 2, 5°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-11","evidenceIds":["e3"],"note":"Posting Act of 5 March 2002, art. 4: wording from the Act of 19 June 2022, art. 7, in force on 11 July 2022. An earlier wording may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4379f71f-e9ac-48b2-8891-ba967d28b672

- inputSha256: `d09f1784e5eafa470ed02281f884e922342520220118ae4dc293b14dfd4a8b82`
- dependencyDigests: `{}`
- passages: posting-act-2002/p-f924bced091e0bb5ced1ae54 (context), posting-act-2002/p-d82efe54064af5d9954df742 (cited), posting-act-2002/p-0dce7d590b38522112e11886 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4379f71f-e9ac-48b2-8891-ba967d28b672","kind":"exception","title":"Posting Act 2002 art. 4, 1°: the Act does not apply to merchant-navy seagoing personnel and their employers","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"posting-act-2002","passageId":"p-d82efe54064af5d9954df742","quote":"Deze wet is niet van toepassing op :"},{"id":"e2","sourceId":"posting-act-2002","passageId":"p-d82efe54064af5d9954df742","quote":"het varend personeel van de koopvaardij en op hun werkgevers;"},{"id":"e3","sourceId":"posting-act-2002","passageId":"p-d82efe54064af5d9954df742","quote":"(1)<W 2022-06-19/01, art. 7, 006; Inwerkingtreding : 11-07-2022>"}],"actor":{"text":"Seagoing personnel of the merchant navy and their employers.","evidenceIds":["e1","e2"]},"action":{"text":"The Posting Act of 5 March 2002 does not apply to them.","evidenceIds":["e1","e2"]},"timing":[{"text":"Art. 4 in this wording was inserted by the Act of 19 June 2022, in force 11 July 2022.","evidenceIds":["e3"]}],"limitations":["Split in LR5 from lk-12fa203e-d537-43c4-8766-c13eb69386a3; passages p-d82efe54064af5d9954df742 (art. 4) and p-8a32ba4b89e327101300a253 (art. 2, 5° to 7°).","Instrument: Act of 5 March 2002 on working, wage and employment conditions for workers posted to Belgium and compliance with them (federal statute), consolidated Justel text updated to 11 July 2022 (title block p-30d62c2128f5b25f3392475e: published 13 March 2002, in force 1 April 2002). It transposes Directives 96/71/EC, 2014/67/EU, (EU) 2018/957 and (EU) 2020/1057 (art. 1/1). Amendments after 11 July 2022 were not verified.","The archived Justel HTML shows replacement characters for section signs, degree signs and some accented letters (België, één); quotes stop before them, so some quotes end mid-word.","For Flie: no relevance to construction sites; recorded for completeness of art. 4.","LR5 improvement 2026-12-16: split from the compound record lk-12fa203e-d537-43c4-8766-c13eb69386a3 after two blind Opus initial reviews (run-lr5-opus-w12-5985-a and -b, package lp-59850a9bfec060d375866b53) found it bundled separately amendable exclusions; this record states art. 4, 1° only. Quotations re-checked against the archived text; the original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-12fa203e-d537-43c4-8766-c13eb69386a3","evidenceIds":["e2"],"note":"Atomic successor: art. 4, 1° of the Posting Act."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-11","evidenceIds":["e3"],"note":"Posting Act of 5 March 2002, art. 4: wording from the Act of 19 June 2022, art. 7, in force on 11 July 2022. An earlier wording may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7959c139-ace3-49e7-80ce-75cb6fb02493

- inputSha256: `00b6ea903c38b3358e8825f399591951ada26ce0aaa28dbcc0b5727a9a511c2f`
- dependencyDigests: `{"lk-09e45f38-5ec7-4b2d-b7a2-6bb945fb2a10": "aec8a89b07d14b99b3e8573bf8af7b1d450df504fc3e518e821c29c92f178e77"}`
- passages: posting-act-2002/p-f924bced091e0bb5ced1ae54 (context), posting-act-2002/p-d82efe54064af5d9954df742 (cited), posting-act-2002/p-0dce7d590b38522112e11886 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7959c139-ace3-49e7-80ce-75cb6fb02493","kind":"exception","title":"Posting Act 2002 art. 4, 6°: the Act does not apply to a driver performing bilateral passenger transport in the road-transport sector (passengers from the employer's country set down in Belgium, from Belgium set down in the employer's country, or picked up and set down in the employer's country for local excursions in Belgium under Regulation (EC) No 1073/2009), or to his employer","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"posting-act-2002","passageId":"p-d82efe54064af5d9954df742","quote":"Deze wet is niet van toepassing op :"},{"id":"e2","sourceId":"posting-act-2002","passageId":"p-d82efe54064af5d9954df742","quote":"bilaterale vervoersactiviteiten in het personenvervoer verricht, en op zijn werkgever wanneer dergelijke vervoersactiviteit voor de bestuurder bestaat uit :"},{"id":"e3","sourceId":"posting-act-2002","passageId":"p-d82efe54064af5d9954df742","quote":"het meenemen van passagiers uit het land van vestiging van de werkgever en hen afzetten in Belgi"},{"id":"e4","sourceId":"posting-act-2002","passageId":"p-d82efe54064af5d9954df742","quote":"en hen afzetten in het land van vestiging van de werkgever;"},{"id":"e5","sourceId":"posting-act-2002","passageId":"p-d82efe54064af5d9954df742","quote":"het meenemen en afzetten van passagiers in het land waar de werkgever is gevestigd om plaatselijke excursies uit te voeren in Belgi"},{"id":"e6","sourceId":"posting-act-2002","passageId":"p-d82efe54064af5d9954df742","quote":"(1)<W 2022-06-19/01, art. 7, 006; Inwerkingtreding : 11-07-2022>"}],"actor":{"text":"A driver performing bilateral passenger-transport activities in the road-transport sector, and his employer.","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"The Posting Act of 5 March 2002 does not apply to them where, for the driver, the activity consists of: taking passengers from the employer's country of establishment and setting them down in Belgium; taking passengers from Belgium and setting them down in the employer's country of establishment; or picking up and setting down passengers in the employer's country of establishment to carry out local excursions in Belgium in accordance with Regulation (EC) No 1073/2009.","evidenceIds":["e1","e2","e3","e4","e5"]},"timing":[{"text":"Art. 4 in this wording was inserted by the Act of 19 June 2022, in force 11 July 2022.","evidenceIds":["e6"]}],"limitations":["Split in LR5 from lk-12fa203e-d537-43c4-8766-c13eb69386a3; passages p-d82efe54064af5d9954df742 (art. 4) and p-8a32ba4b89e327101300a253 (art. 2, 5° to 7°).","Instrument: Act of 5 March 2002 on working, wage and employment conditions for workers posted to Belgium and compliance with them (federal statute), consolidated Justel text updated to 11 July 2022 (title block p-30d62c2128f5b25f3392475e: published 13 March 2002, in force 1 April 2002). It transposes Directives 96/71/EC, 2014/67/EU, (EU) 2018/957 and (EU) 2020/1057 (art. 1/1). Amendments after 11 July 2022 were not verified.","The archived Justel HTML shows replacement characters for section signs, degree signs and some accented letters (België, één); quotes stop before them, so some quotes end mid-word.","Regulation (EC) No 1073/2009 (international coach and bus services) was not read.","Art. 7/1/1 § 1, last paragraph, of the same Act lets the designated inspectors, at a roadside check, demand only the proof of the transport in Belgium and the tachograph data to verify whether a driver is presumed to perform the transport of art. 4, 2° to 4°, 6° or 7°.","For Flie: little relevance; a construction company rarely carries passengers for third parties. Flie does not model transport posting.","LR5 improvement 2026-12-16: split from the compound record lk-12fa203e-d537-43c4-8766-c13eb69386a3 after two blind Opus initial reviews (run-lr5-opus-w12-5985-a and -b, package lp-59850a9bfec060d375866b53) found it bundled separately amendable exclusions; this record states art. 4, 6° only. Quotations re-checked against the archived text; the original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-12fa203e-d537-43c4-8766-c13eb69386a3","evidenceIds":["e2"],"note":"Atomic successor: art. 4, 6° of the Posting Act."},{"type":"DEPENDS_ON","target":"lk-09e45f38-5ec7-4b2d-b7a2-6bb945fb2a10","evidenceIds":["e2"],"note":"The exclusion concerns drivers in 'activities in the road-transport sector' as defined in art. 2, 5°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-11","evidenceIds":["e6"],"note":"Posting Act of 5 March 2002, art. 4: wording from the Act of 19 June 2022, art. 7, in force on 11 July 2022."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-82acd996-f8be-4a10-b711-21845e15ffd7

- inputSha256: `b143aab972384617f7519cf98e26f4cb600027e50d090d244c3b3452f1eea315`
- dependencyDigests: `{}`
- passages: posting-act-2002/p-f04b6fa963e2b9ea466e9cbf (context), posting-act-2002/p-8a32ba4b89e327101300a253 (cited), posting-act-2002/p-f924bced091e0bb5ced1ae54 (context), posting-act-2002/p-92a0d3f7aed778547cea747a (context), posting-act-2002/p-a16b264f5dc946b5dc2e8a82 (cited), posting-act-2002/p-f249017e6f302403c854b228 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-82acd996-f8be-4a10-b711-21845e15ffd7","kind":"obligation","title":"Posting Act 2002 arts. 2, 4° and 7/2 § 1: before posted workers start in Belgium, the employer designates a liaison person and notifies the designation to the inspectors","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"posting-act-2002","passageId":"p-8a32ba4b89e327101300a253","quote":"verbindingspersoon : natuurlijke persoon die wordt aangewezen door de werkgever om, voor rekening van deze laatste, het contact te verzekeren met de ambtenaren aangewezen door de Koning"},{"id":"e2","sourceId":"posting-act-2002","passageId":"p-8a32ba4b89e327101300a253","quote":"om elk document of advies te bezorgen of in ontvangst te nemen dat betrekking heeft op de tewerkstelling van de werknemers gedetacheerd in Belgi"},{"id":"e3","sourceId":"posting-act-2002","passageId":"p-a16b264f5dc946b5dc2e8a82","quote":"Voorafgaandelijk aan de tewerkstelling van de in Belgi"},{"id":"e4","sourceId":"posting-act-2002","passageId":"p-a16b264f5dc946b5dc2e8a82","quote":"gedetacheerde werknemers, moet de werkgever een verbindingspersoon aanwijzen en, volgens de nadere regels bepaald door de Koning, deze aanwijzing meedelen aan de door de Koning aangewezen ambtenaren."},{"id":"e5","sourceId":"posting-act-2002","passageId":"p-a16b264f5dc946b5dc2e8a82","quote":"Deze paragraaf is niet van toepassing op de werkgever die een bestuurder in Belgi"},{"id":"e6","sourceId":"posting-act-2002","passageId":"p-a16b264f5dc946b5dc2e8a82","quote":"(1)<W 2022-06-19/01, art. 14, 006; Inwerkingtreding : 11-07-2022>"}],"actor":{"text":"Employer posting workers to Belgium (Posting Act definition).","evidenceIds":["e4"]},"action":{"text":"Designates a liaison person, a natural person who on the employer's behalf keeps contact with the inspectors designated by the King and through whom any document or notice on the employment of the posted workers can be sent or received, and notifies that designation to the inspectors in the manner set by the King.","evidenceIds":["e1","e2","e4"]},"exceptions":[{"text":"Not applicable to an employer employing a driver in Belgium in road-transport sector activities (those designate a transport manager or other contact person under art. 7/2 § 2).","evidenceIds":["e5"]}],"timing":[{"text":"Before the employment of the posted workers in Belgium starts. Art. 7/2 in its current wording from the Act of 19 June 2022, in force 11 July 2022.","evidenceIds":["e3","e6"]}],"limitations":["Research package rq-7950c93e468a7aa280c7ce09ddaed74a. Passages p-8a32ba4b89e327101300a253 (art. 2, 4°) and p-a16b264f5dc946b5dc2e8a82 (art. 7/2).","Instrument: Act of 5 March 2002 on working, wage and employment conditions for workers posted to Belgium and compliance with them (federal statute), consolidated Justel text updated to 11 July 2022 (title block p-30d62c2128f5b25f3392475e: published 13 March 2002, in force 1 April 2002). It transposes Directives 96/71/EC, 2014/67/EU, (EU) 2018/957 and (EU) 2020/1057 (art. 1/1). Amendments after 11 July 2022 were not verified.","Art. 4bis of the royal decree of 1 April 2007 (posting-act-royal-decree-2007-04-01, p-97dc47d99811f203827c9e39) sets how the designation is notified (name, date of birth or Belgian social security number, capacity, addresses and telephone, by e-mail to FOD WASO's labour-inspection contact point or by post), but only for employers doing initial assembly or first installation of up to eight days, construction activities excluded, i.e. employers outside the Limosa declaration. For construction postings the decree sets no separate route.","For construction postings, the designation is reportedly made through the Limosa declaration; neither this Act nor art. 4bis of the royal decree of 1 April 2007 says so, and it was not verified here. (Corrected 10 December 2026: an earlier line said the implementing decree was not read, which contradicted the art. 4bis note above.)","Infringements of art. 7/2 are investigated and sanctioned under the Social Criminal Code (art. 9/1, p-1cb6398983f97f6bcda3cc20, context).","The archived Justel HTML shows replacement characters for section signs and degree signs; quotes avoid or keep them exactly.","For Flie, a foreign employer's liaison person could be stored as a contact on the subcontractor record; Flie does not notify inspectors.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-11","evidenceIds":["e6"],"note":"Posting Act of 5 March 2002, art. 7/2: latest marker is the Act of 19 June 2022, art. 14, in force on 11 July 2022. An earlier wording applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e56f5c10-0c3e-4d98-a20a-7ef9216274dc

- inputSha256: `987daa10d9b4bcf1932e02bf124c945fed967e2c190d5a70d5be53215f5b527a`
- dependencyDigests: `{"lk-09e45f38-5ec7-4b2d-b7a2-6bb945fb2a10": "aec8a89b07d14b99b3e8573bf8af7b1d450df504fc3e518e821c29c92f178e77"}`
- passages: posting-act-2002/p-f924bced091e0bb5ced1ae54 (context), posting-act-2002/p-d82efe54064af5d9954df742 (cited), posting-act-2002/p-0dce7d590b38522112e11886 (context), posting-act-2002/p-f04b6fa963e2b9ea466e9cbf (context), posting-act-2002/p-8a32ba4b89e327101300a253 (cited), eu-tachograph-regulation-165-2014/p-52564da67d5d14c6b05fa5e6 (context), eu-tachograph-regulation-165-2014/p-d7d68972740e6f35d537b5ca (cited), eu-tachograph-regulation-165-2014/p-be308ffb30f4cdad8ff852ce (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e56f5c10-0c3e-4d98-a20a-7ef9216274dc","kind":"exception","title":"Posting Act 2002 art. 4, 3°: the Act does not apply to a driver performing a bilateral goods-transport activity with one additional loading and/or unloading in the countries crossed (not loading and unloading in the same country), or to his employer; smart-tachograph condition from a date set under Regulation (EU) No 165/2014","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"posting-act-2002","passageId":"p-d82efe54064af5d9954df742","quote":"Deze wet is niet van toepassing op :"},{"id":"e2","sourceId":"posting-act-2002","passageId":"p-d82efe54064af5d9954df742","quote":"op de bestuurder die een bilaterale vervoersactiviteit met betrekking tot goederenvervoer verricht en daarnaast"},{"id":"e3","sourceId":"posting-act-2002","passageId":"p-d82efe54064af5d9954df742","quote":"laad- en/of losactiviteit verricht in het of de landen die hij doorkruist, op voorwaarde dat deze bestuurder de goederen niet laadt en lost in hetzelfde land, en op zijn werkgever."},{"id":"e4","sourceId":"posting-act-2002","passageId":"p-8a32ba4b89e327101300a253","quote":"bilaterale vervoersactiviteit met betrekking tot goederenvervoer: een activiteit in de sector van het wegvervoer bestaande uit het vervoer van goederen op basis van een vervoersovereenkomst vertrekkende van het land van vestiging van de werkgever naar een ander land"},{"id":"e5","sourceId":"posting-act-2002","passageId":"p-8a32ba4b89e327101300a253","quote":"of omgekeerd, van een land naar het land van vestiging van de werkgever;"},{"id":"e6","sourceId":"posting-act-2002","passageId":"p-d82efe54064af5d9954df742","quote":"Vanaf de datum vanaf dewelke slimme tachografen verplicht moeten worden ingebouwd in de voertuigen die voor het eerst worden geregistreerd in een lidstaat"},{"id":"e7","sourceId":"posting-act-2002","passageId":"p-d82efe54064af5d9954df742","quote":"geldt deze uitsluiting enkel voor de bestuurder die gebruik maakt van dergelijke voertuigen waarin slimme tachografen zijn aangesloten"},{"id":"e8","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-d7d68972740e6f35d537b5ca","quote":"Daartoe worden voertuigen die voor het eerst worden geregistreerd 36 maanden na de inwerkingtreding van de gedetailleerde bepalingen als bedoeld in lid 1, uitgerust met een tachograaf die verbonden is met een positioneringsysteem op basis van satellietnavigatie."},{"id":"e9","sourceId":"posting-act-2002","passageId":"p-d82efe54064af5d9954df742","quote":"(1)<W 2022-06-19/01, art. 7, 006; Inwerkingtreding : 11-07-2022>"}],"actor":{"text":"A driver performing a bilateral goods-transport activity who in addition performs one loading and/or unloading activity in the country or countries he crosses, and his employer.","evidenceIds":["e1","e2","e3"]},"action":{"text":"The Posting Act of 5 March 2002 does not apply to them, provided the driver does not load and unload the goods in the same country.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"'Bilateral goods transport activity' (art. 2, 6°): an activity in the road-transport sector consisting of the carriage of goods under a transport contract from the employer's country of establishment to another country, or from a country to the employer's country of establishment.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"From the date on which smart tachographs must be fitted in vehicles first registered in a Member State under Regulation (EU) No 165/2014, the exclusion only covers a driver using vehicles in which smart tachographs are connected in accordance with arts. 8, 9 and 10 of that Regulation (and his employer). That date is unknown here (see limitations).","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"Art. 4 in this wording was inserted by the Act of 19 June 2022, in force 11 July 2022.","evidenceIds":["e9"]}],"quantities":[{"text":"One additional loading and/or unloading activity (the archived text reads 'één', shown damaged).","evidenceIds":["e3"]}],"limitations":["Split in LR5 from lk-12fa203e-d537-43c4-8766-c13eb69386a3; passages p-d82efe54064af5d9954df742 (art. 4) and p-8a32ba4b89e327101300a253 (art. 2, 5° to 7°).","Instrument: Act of 5 March 2002 on working, wage and employment conditions for workers posted to Belgium and compliance with them (federal statute), consolidated Justel text updated to 11 July 2022 (title block p-30d62c2128f5b25f3392475e: published 13 March 2002, in force 1 April 2002). It transposes Directives 96/71/EC, 2014/67/EU, (EU) 2018/957 and (EU) 2020/1057 (art. 1/1). Amendments after 11 July 2022 were not verified.","The archived Justel HTML shows replacement characters for section signs, degree signs and some accented letters (België, één); quotes stop before them, so some quotes end mid-word.","The start date of the smart-tachograph restriction is not stated in the Act. Regulation (EU) No 165/2014 (archived, Dutch consolidation of 31 December 2024) art. 8(1) ties the fitting of connected tachographs in newly registered vehicles to 36 months after the entry into force of the detailed provisions adopted under the Regulation; those implementing acts are not archived, so the date stays unknown here.","Art. 7/1/1 § 1, last paragraph, of the same Act lets the designated inspectors, at a roadside check, demand only the proof of the transport in Belgium and the tachograph data to verify whether a driver is presumed to perform the transport of art. 4, 2° to 4°, 6° or 7°.","For Flie: relevant only to a construction company (PC 124) carrying goods for third parties across borders with drivers it posts to Belgium, or to a company receiving foreign drivers' transport; Flie does not model transport posting.","LR5 improvement 2026-12-16: split from the compound record lk-12fa203e-d537-43c4-8766-c13eb69386a3 after two blind Opus initial reviews (run-lr5-opus-w12-5985-a and -b, package lp-59850a9bfec060d375866b53) found it bundled separately amendable exclusions; this record states art. 4, 3° only. Quotations re-checked against the archived text; the original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-12fa203e-d537-43c4-8766-c13eb69386a3","evidenceIds":["e2"],"note":"Atomic successor: art. 4, 3° of the Posting Act."},{"type":"DEPENDS_ON","target":"lk-09e45f38-5ec7-4b2d-b7a2-6bb945fb2a10","evidenceIds":["e2"],"note":"The exclusion concerns drivers in 'activities in the road-transport sector' as defined in art. 2, 5°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-11","evidenceIds":["e9"],"note":"Posting Act of 5 March 2002, art. 4: wording from the Act of 19 June 2022, art. 7, in force on 11 July 2022. The smart-tachograph condition is part of that wording but depends on a separate date under Regulation (EU) No 165/2014 that the record leaves unknown."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f1f226f5-a439-4f10-b627-c92282795953

- inputSha256: `af2cc4a7eea734800003b7aa3da7141adda4a82fd1eb1dbbf0d580fa2a3d54bd`
- dependencyDigests: `{"lk-09e45f38-5ec7-4b2d-b7a2-6bb945fb2a10": "aec8a89b07d14b99b3e8573bf8af7b1d450df504fc3e518e821c29c92f178e77"}`
- passages: posting-act-2002/p-f924bced091e0bb5ced1ae54 (context), posting-act-2002/p-d82efe54064af5d9954df742 (cited), posting-act-2002/p-0dce7d590b38522112e11886 (context), eu-tachograph-regulation-165-2014/p-52564da67d5d14c6b05fa5e6 (context), eu-tachograph-regulation-165-2014/p-d7d68972740e6f35d537b5ca (cited), eu-tachograph-regulation-165-2014/p-be308ffb30f4cdad8ff852ce (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f1f226f5-a439-4f10-b627-c92282795953","kind":"exception","title":"Posting Act 2002 art. 4, 7°: the Act does not apply to a driver on bilateral passenger transport within art. 4, 6° who lets passengers board and/or alight once in the countries crossed without offering passenger services between two places within a crossed country (also on the return trip), or to his employer; smart-tachograph condition from a date set under Regulation (EU) No 165/2014","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"posting-act-2002","passageId":"p-d82efe54064af5d9954df742","quote":"Deze wet is niet van toepassing op :"},{"id":"e2","sourceId":"posting-act-2002","passageId":"p-d82efe54064af5d9954df742","quote":"bilaterale vervoersactiviteiten in het personenvervoer verricht, in de zin van de bepaling onder 6"},{"id":"e3","sourceId":"posting-act-2002","passageId":"p-d82efe54064af5d9954df742","quote":"en die eenmaal passagiers laat in- en/of uitstappen in de landen die hij doorkruist, mits de bestuurder geen personenvervoersdiensten tussen twee locaties binnen het doorkruiste land aanbiedt, en op zijn werkgever. Hetzelfde geldt voor de terugrit."},{"id":"e4","sourceId":"posting-act-2002","passageId":"p-d82efe54064af5d9954df742","quote":"Vanaf de datum vanaf dewelke slimme tachografen verplicht moeten worden ingebouwd in de voertuigen die voor het eerst worden geregistreerd in een lidstaat"},{"id":"e5","sourceId":"posting-act-2002","passageId":"p-d82efe54064af5d9954df742","quote":"geldt deze uitsluiting enkel voor de bestuurder die gebruik maakt van dergelijke voertuigen waarin slimme tachografen zijn aangesloten"},{"id":"e6","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-d7d68972740e6f35d537b5ca","quote":"Daartoe worden voertuigen die voor het eerst worden geregistreerd 36 maanden na de inwerkingtreding van de gedetailleerde bepalingen als bedoeld in lid 1, uitgerust met een tachograaf die verbonden is met een positioneringsysteem op basis van satellietnavigatie."},{"id":"e7","sourceId":"posting-act-2002","passageId":"p-d82efe54064af5d9954df742","quote":"(1)<W 2022-06-19/01, art. 7, 006; Inwerkingtreding : 11-07-2022>"}],"actor":{"text":"A driver performing bilateral passenger-transport activities within the meaning of art. 4, 6° who once lets passengers board and/or alight in the countries he crosses, and his employer.","evidenceIds":["e1","e2","e3"]},"action":{"text":"The Posting Act of 5 March 2002 does not apply to them, provided the driver offers no passenger-transport services between two places within the crossed country; the same applies to the return trip.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"From the date on which smart tachographs must be fitted in vehicles first registered in a Member State under Regulation (EU) No 165/2014, the exclusion only covers a driver using vehicles in which smart tachographs are connected in accordance with arts. 8, 9 and 10 of that Regulation (and his employer). That date is unknown here (see limitations).","evidenceIds":["e4","e5","e6"]}],"timing":[{"text":"Art. 4 in this wording was inserted by the Act of 19 June 2022, in force 11 July 2022.","evidenceIds":["e7"]}],"quantities":[{"text":"Passengers board and/or alight once in the countries crossed.","evidenceIds":["e3"]}],"limitations":["Split in LR5 from lk-12fa203e-d537-43c4-8766-c13eb69386a3; passages p-d82efe54064af5d9954df742 (art. 4) and p-8a32ba4b89e327101300a253 (art. 2, 5° to 7°).","Instrument: Act of 5 March 2002 on working, wage and employment conditions for workers posted to Belgium and compliance with them (federal statute), consolidated Justel text updated to 11 July 2022 (title block p-30d62c2128f5b25f3392475e: published 13 March 2002, in force 1 April 2002). It transposes Directives 96/71/EC, 2014/67/EU, (EU) 2018/957 and (EU) 2020/1057 (art. 1/1). Amendments after 11 July 2022 were not verified.","The archived Justel HTML shows replacement characters for section signs, degree signs and some accented letters (België, één); quotes stop before them, so some quotes end mid-word.","The start date of the smart-tachograph restriction is not stated in the Act. Regulation (EU) No 165/2014 (archived, Dutch consolidation of 31 December 2024) art. 8(1) ties the fitting of connected tachographs in newly registered vehicles to 36 months after the entry into force of the detailed provisions adopted under the Regulation; those implementing acts are not archived, so the date stays unknown here.","Art. 7/1/1 § 1, last paragraph, of the same Act lets the designated inspectors, at a roadside check, demand only the proof of the transport in Belgium and the tachograph data to verify whether a driver is presumed to perform the transport of art. 4, 2° to 4°, 6° or 7°.","For Flie: little relevance; a construction company rarely carries passengers for third parties. Flie does not model transport posting.","LR5 improvement 2026-12-16: split from the compound record lk-12fa203e-d537-43c4-8766-c13eb69386a3 after two blind Opus initial reviews (run-lr5-opus-w12-5985-a and -b, package lp-59850a9bfec060d375866b53) found it bundled separately amendable exclusions; this record states art. 4, 7° only. Quotations re-checked against the archived text; the original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-12fa203e-d537-43c4-8766-c13eb69386a3","evidenceIds":["e2"],"note":"Atomic successor: art. 4, 7° of the Posting Act."},{"type":"DEPENDS_ON","target":"lk-09e45f38-5ec7-4b2d-b7a2-6bb945fb2a10","evidenceIds":["e2"],"note":"The exclusion concerns drivers in 'activities in the road-transport sector' as defined in art. 2, 5°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-11","evidenceIds":["e7"],"note":"Posting Act of 5 March 2002, art. 4: wording from the Act of 19 June 2022, art. 7, in force on 11 July 2022. The smart-tachograph condition is part of that wording but depends on a separate date under Regulation (EU) No 165/2014 that the record leaves unknown."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fe56d224-9c82-4034-9e5a-9aed969ae833

- inputSha256: `9f72b8146b522c6996ccb6a9017a029468b8f07ec36aeab8f43cad2a796870fe`
- dependencyDigests: `{"lk-09e45f38-5ec7-4b2d-b7a2-6bb945fb2a10": "aec8a89b07d14b99b3e8573bf8af7b1d450df504fc3e518e821c29c92f178e77"}`
- passages: posting-act-2002/p-f924bced091e0bb5ced1ae54 (context), posting-act-2002/p-d82efe54064af5d9954df742 (cited), posting-act-2002/p-0dce7d590b38522112e11886 (context), posting-act-2002/p-f04b6fa963e2b9ea466e9cbf (context), posting-act-2002/p-8a32ba4b89e327101300a253 (cited), eu-tachograph-regulation-165-2014/p-52564da67d5d14c6b05fa5e6 (context), eu-tachograph-regulation-165-2014/p-d7d68972740e6f35d537b5ca (cited), eu-tachograph-regulation-165-2014/p-be308ffb30f4cdad8ff852ce (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fe56d224-9c82-4034-9e5a-9aed969ae833","kind":"exception","title":"Posting Act 2002 art. 4, 4°: the Act does not apply to a driver on a bilateral goods-transport activity towards the employer's country of establishment with at most two additional loading and/or unloading activities in the countries crossed, after an outward bilateral trip without extra activity, or to his employer; smart-tachograph condition from a date set under Regulation (EU) No 165/2014","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-713a4cb4-e70e-449d-ae4b-e43a3f9cf067"],"evidence":[{"id":"e1","sourceId":"posting-act-2002","passageId":"p-d82efe54064af5d9954df742","quote":"Deze wet is niet van toepassing op :"},{"id":"e2","sourceId":"posting-act-2002","passageId":"p-d82efe54064af5d9954df742","quote":"verricht naar het land van vestiging van de werkgever en daarnaast ten hoogste twee laad- en/of losactiviteiten verricht in de landen die hij doorkruist op voorwaarde, enerzijds, dat de bestuurder de goederen niet zowel laadt als lost in hetzelfde land en, anderzijds, dat die bilaterale vervoersactiviteit werd voorafgegaan door een in het land van vestiging van de werkgever aangevangen vervoersactiviteit waarbij geen extra activiteit werd verricht, en op zijn werkgever."},{"id":"e3","sourceId":"posting-act-2002","passageId":"p-8a32ba4b89e327101300a253","quote":"bilaterale vervoersactiviteit met betrekking tot goederenvervoer: een activiteit in de sector van het wegvervoer bestaande uit het vervoer van goederen op basis van een vervoersovereenkomst vertrekkende van het land van vestiging van de werkgever naar een ander land"},{"id":"e4","sourceId":"posting-act-2002","passageId":"p-8a32ba4b89e327101300a253","quote":"of omgekeerd, van een land naar het land van vestiging van de werkgever;"},{"id":"e5","sourceId":"posting-act-2002","passageId":"p-d82efe54064af5d9954df742","quote":"Vanaf de datum vanaf dewelke slimme tachografen verplicht moeten worden ingebouwd in de voertuigen die voor het eerst worden geregistreerd in een lidstaat"},{"id":"e6","sourceId":"posting-act-2002","passageId":"p-d82efe54064af5d9954df742","quote":"geldt deze uitsluiting enkel voor de bestuurder die gebruik maakt van dergelijke voertuigen waarin slimme tachografen zijn aangesloten"},{"id":"e7","sourceId":"eu-tachograph-regulation-165-2014","passageId":"p-d7d68972740e6f35d537b5ca","quote":"Daartoe worden voertuigen die voor het eerst worden geregistreerd 36 maanden na de inwerkingtreding van de gedetailleerde bepalingen als bedoeld in lid 1, uitgerust met een tachograaf die verbonden is met een positioneringsysteem op basis van satellietnavigatie."},{"id":"e8","sourceId":"posting-act-2002","passageId":"p-d82efe54064af5d9954df742","quote":"(1)<W 2022-06-19/01, art. 7, 006; Inwerkingtreding : 11-07-2022>"}],"actor":{"text":"A driver performing a bilateral goods-transport activity towards the employer's country of establishment who in addition performs at most two loading and/or unloading activities in the countries he crosses, and his employer.","evidenceIds":["e1","e2"]},"action":{"text":"The Posting Act of 5 March 2002 does not apply to them, provided (a) the driver does not both load and unload the goods in the same country and (b) the return trip was preceded by a transport activity started in the employer's country of establishment during which no additional activity was performed.","evidenceIds":["e1","e2"]},"conditions":[{"text":"'Bilateral goods transport activity' (art. 2, 6°): an activity in the road-transport sector consisting of the carriage of goods under a transport contract from the employer's country of establishment to another country, or from a country to the employer's country of establishment.","evidenceIds":["e3","e4"]}],"exceptions":[{"text":"From the date on which smart tachographs must be fitted in vehicles first registered in a Member State under Regulation (EU) No 165/2014, the exclusion only covers a driver using vehicles in which smart tachographs are connected in accordance with arts. 8, 9 and 10 of that Regulation (and his employer). That date is unknown here (see limitations).","evidenceIds":["e5","e6","e7"]}],"timing":[{"text":"Art. 4 in this wording was inserted by the Act of 19 June 2022, in force 11 July 2022.","evidenceIds":["e8"]}],"quantities":[{"text":"At most two additional loading and/or unloading activities on the return trip.","evidenceIds":["e2"]}],"limitations":["Split in LR5 from lk-12fa203e-d537-43c4-8766-c13eb69386a3; passages p-d82efe54064af5d9954df742 (art. 4) and p-8a32ba4b89e327101300a253 (art. 2, 5° to 7°).","Instrument: Act of 5 March 2002 on working, wage and employment conditions for workers posted to Belgium and compliance with them (federal statute), consolidated Justel text updated to 11 July 2022 (title block p-30d62c2128f5b25f3392475e: published 13 March 2002, in force 1 April 2002). It transposes Directives 96/71/EC, 2014/67/EU, (EU) 2018/957 and (EU) 2020/1057 (art. 1/1). Amendments after 11 July 2022 were not verified.","The archived Justel HTML shows replacement characters for section signs, degree signs and some accented letters (België, één); quotes stop before them, so some quotes end mid-word.","The start date of the smart-tachograph restriction is not stated in the Act. Regulation (EU) No 165/2014 (archived, Dutch consolidation of 31 December 2024) art. 8(1) ties the fitting of connected tachographs in newly registered vehicles to 36 months after the entry into force of the detailed provisions adopted under the Regulation; those implementing acts are not archived, so the date stays unknown here.","Art. 7/1/1 § 1, last paragraph, of the same Act lets the designated inspectors, at a roadside check, demand only the proof of the transport in Belgium and the tachograph data to verify whether a driver is presumed to perform the transport of art. 4, 2° to 4°, 6° or 7°.","For Flie: relevant only to a construction company (PC 124) carrying goods for third parties across borders with drivers it posts to Belgium, or to a company receiving foreign drivers' transport; Flie does not model transport posting.","LR5 improvement 2026-12-16: split from the compound record lk-12fa203e-d537-43c4-8766-c13eb69386a3 after two blind Opus initial reviews (run-lr5-opus-w12-5985-a and -b, package lp-59850a9bfec060d375866b53) found it bundled separately amendable exclusions; this record states art. 4, 4° only. Quotations re-checked against the archived text; the original keeps its text and history.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-12fa203e-d537-43c4-8766-c13eb69386a3","evidenceIds":["e2"],"note":"Atomic successor: art. 4, 4° of the Posting Act."},{"type":"DEPENDS_ON","target":"lk-09e45f38-5ec7-4b2d-b7a2-6bb945fb2a10","evidenceIds":["e2"],"note":"The exclusion concerns drivers in 'activities in the road-transport sector' as defined in art. 2, 5°."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-11","evidenceIds":["e8"],"note":"Posting Act of 5 March 2002, art. 4: wording from the Act of 19 June 2022, art. 7, in force on 11 July 2022. The smart-tachograph condition is part of that wording but depends on a separate date under Regulation (EU) No 165/2014 that the record leaves unknown."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4daf0e00-26ba-4ffb-b3a3-feac3e3ea07f

- inputSha256: `d37cc689f18439f870da5ebf564b0edf11fe22a084ce1b8f4a679c2258e2fd40`
- dependencyDigests: `{}`
- passages: posting-act-royal-decree-2007-04-01/p-8f54a559b213a7be2a10e053 (context), posting-act-royal-decree-2007-04-01/p-f46f42c198cee146393a8704 (cited), posting-act-royal-decree-2007-04-01/p-4c90e4feafa9c94c48d92dfd (cited), posting-act-royal-decree-2007-04-01/p-bdb608406ceaee15e9474872 (context), posting-act-royal-decree-2020-07-15/p-dba0dd6d4d05f954c3063026 (context), posting-act-royal-decree-2020-07-15/p-70246f23b830ef788ec73711 (cited), posting-act-royal-decree-2020-07-15/p-b9ebdea725f07a3b81346c1f (context), posting-act-royal-decree-2020-07-15/p-18230796a52f5b0cb8700b19 (context), posting-act-royal-decree-2020-07-15/p-0d39a3f2820fcd2d0a5cbfe9 (cited), posting-act-royal-decree-2020-07-15/p-9a3cd743dd141cf63c662419 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4daf0e00-26ba-4ffb-b3a3-feac3e3ea07f","kind":"obligation","title":"Royal decree of 1 April 2007 art. 4ter (inserted from 30 July 2020): the motivated notification that postpones full Belgian employment law from 12 to 18 months gives the employer's identity, the last Limosa declaration number (or, if Limosa-exempt, the worker's identity and the date the posting passes twelve months) and the reasons, through FOD WASO's electronic form or by e-mail","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"posting-act-royal-decree-2007-04-01","passageId":"p-f46f42c198cee146393a8704","quote":"die de melding bedoeld in artikel 139 van de programmawet (I) van 27 december 2006 moet doen, of zijn lasthebber, de volgende gegevens mee:"},{"id":"e2","sourceId":"posting-act-royal-decree-2007-04-01","passageId":"p-f46f42c198cee146393a8704","quote":"de identificatiegegevens van de werkgever op wie de kennisgeving betrekking heeft en zijn lasthebber indien deze laatste de kennisgeving verstrekt namens de werkgever."},{"id":"e3","sourceId":"posting-act-royal-decree-2007-04-01","passageId":"p-f46f42c198cee146393a8704","quote":"het nummer van de laatste melding, gedaan in toepassing van artikel 139 van de Programmawet (I) van 27 december 2006 en die betrekking heeft op de gedetacheerde werknemer"},{"id":"e4","sourceId":"posting-act-royal-decree-2007-04-01","passageId":"p-f46f42c198cee146393a8704","quote":"de redenen waarom de niet-toepassing van artikel 5, paragraaf 2, eerste lid, van de wet van 5 maart 2002"},{"id":"e5","sourceId":"posting-act-royal-decree-2007-04-01","passageId":"p-f46f42c198cee146393a8704","quote":"De werkgever of zijn lasthebber verstrekt de kennisgeving, bedoeld in het eerste lid, aan de sociale inspecteurs van de Algemene Directie Toezicht op de Sociale Wetten van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal overleg door middel van het elektronisch formulier toegankelijk via de website van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal overleg."},{"id":"e6","sourceId":"posting-act-royal-decree-2007-04-01","passageId":"p-f46f42c198cee146393a8704","quote":"die op basis van de programmawet (I) van 27 december 2006 uitgezonderd is van de verplichting om de melding bedoeld in artikel 139 van deze laatste wet, te doen of zijn lasthebber, de volgende gegevens mee:"},{"id":"e7","sourceId":"posting-act-royal-decree-2007-04-01","passageId":"p-4c90e4feafa9c94c48d92dfd","quote":"de naam, de voornaam en de geboortedatum van de gedetacheerde werknemer"},{"id":"e8","sourceId":"posting-act-royal-decree-2007-04-01","passageId":"p-4c90e4feafa9c94c48d92dfd","quote":"de datum, uitgedrukt in dag, maand en jaar waarop de detachering van de werknemer, bedoeld in 2"},{"id":"e9","sourceId":"posting-act-royal-decree-2007-04-01","passageId":"p-4c90e4feafa9c94c48d92dfd","quote":"door een e-mail te versturen naar het e-mailadres, zoals aangegeven op de website van dezelfde Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal overleg.]1"},{"id":"e10","sourceId":"posting-act-royal-decree-2007-04-01","passageId":"p-4c90e4feafa9c94c48d92dfd","quote":"(1)<Ingevoegd bij KB 2020-07-15/04, art. 2, 003; Inwerkingtreding : 30-07-2020>"},{"id":"e11","sourceId":"posting-act-royal-decree-2020-07-15","passageId":"p-70246f23b830ef788ec73711","quote":"Art. 4. Dit besluit treedt in werking op 30 juli 2020."},{"id":"e12","sourceId":"posting-act-royal-decree-2020-07-15","passageId":"p-0d39a3f2820fcd2d0a5cbfe9","quote":"de mogelijkheid moet hebben om gedurende een bijkomende periode van zes maanden uitgezonderd te zijn van voornoemde toepassing van het uitgebreider pakket aan nationale arbeids-, loon- en tewerkstellingsvoorwaarden, door middel van het verstrekken van een gemotiveerde kennisgeving;"},{"id":"e13","sourceId":"posting-act-royal-decree-2007-04-01","passageId":"p-4c90e4feafa9c94c48d92dfd","quote":"Indien de werkgever en zijn lasthebber reeds een Belgisch ondernemingsnummer hebben of bij gebrek hieraan een Belgisch sociaal zekerheidsnummer, is de vermelding daarvan voldoende;"}],"actor":{"text":"Employer posting a worker to Belgium (Posting Act art. 2, 3°), or its agent, that gives the motivated notification of Posting Act art. 5 § 2, fourth paragraph, to keep the narrower set of Belgian conditions for six more months.","evidenceIds":["e1","e6","e12"]},"action":{"text":"Gives the social inspectors of FOD WASO's Supervision of Social Laws directorate: the identity of the employer and of any agent; the number of the last Limosa declaration (art. 139 Programme Act) for the posted worker; and the reasons for the notification. It is filed through the electronic form on FOD WASO's website.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"For an employer or agent that already has a Belgian enterprise number (or, failing that, a Belgian social security number), giving that number suffices for its identification.","evidenceIds":["e13"]}],"exceptions":[{"text":"An employer exempt from the Limosa declaration gives fuller identity and address data instead, the posted worker's name, first name and date of birth (or national register or Crossroads Bank number), the date on which the posting passes twelve months and the reasons, and sends the notification by e-mail to the address on FOD WASO's website.","evidenceIds":["e6","e7","e8","e9"]}],"timing":[{"text":"Art. 4ter was inserted by art. 2 of the royal decree of 15 July 2020, in force 30 July 2020. The notification itself is due before the end of the twelfth month of the posting (Posting Act art. 5 § 2, fifth paragraph; see lk-735d44a9-0610-4ffe-ae6e-695ce1aef55a).","evidenceIds":["e10","e11"]}],"quantities":[{"text":"Six additional months (from 12 to 18).","evidenceIds":["e12"]}],"limitations":["Instrument: royal decree of 1 April 2007 on various implementing measures concerning the posting of workers in Belgium (title as replaced by the royal decree of 5 December 2017), consolidated Justel text with updates to 10 November 2022 (title block p-b83011f7a531b781f1a895e8: published 12 April 2007, in force 1 April 2007; amended by royal decrees of 5 December 2017, 15 July 2020 and 2 October 2022, per p-87c650c41bd6be163fd1abb0). Amendments after 10 November 2022 were not verified.","Also read: royal decree of 15 July 2020 on various posting measures (posting-act-royal-decree-2020-07-15, Justel, published 20 July 2020, in force 30 July 2020), which inserts art. 4ter; its preamble (not binding) says it partly transposes Directive (EU) 2018/957 art. 1(2)(b) (Directive 96/71/EC art. 3(1a)). The decree sets content and channel only; what counts as sufficient reasons is not defined.","Construction work always needs a Limosa declaration for posted employees (the assembly exclusion does not cover construction, lk-64f26606-534d-467d-889d-16e7930340c6), so for a construction posting the first route (Limosa number, electronic form) is the expected one. The form and e-mail address themselves are on FOD WASO's website and were not archived.","This is Belgian law for postings into Belgium. A Belgian construction company sending workers abroad follows the host State's rules, which are not covered here.","Art. 3 of the 2007 decree (as replaced on 10 November 2022) designates the same social inspectors as the officials for the document duties of Posting Act arts. 7/1 to 7/2 and related articles.","For Flie: a company receiving a foreign subcontractor's posted workers may see the twelve-month mark approach in its site records; the notification is the foreign employer's act, filed outside Flie. Flie does not file it and does not claim it was filed.","The archived Justel HTML shows replacement characters for section signs, degree signs and some accented letters; quotes avoid them.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-07-30","evidenceIds":["e10","e11"],"note":"Art. 4ter of the royal decree of 1 April 2007 was inserted with effect from 30 July 2020 (Justel note and art. 4 of the amending decree)."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-68807b89-6824-4d1a-b598-95191d8e276a

- inputSha256: `cc57438ee5cae29ee2e92d11bda4dc048ea1674184abdf420af67e5deda64f6b`
- dependencyDigests: `{}`
- passages: posting-act-royal-decree-2007-04-01/p-c7e51e78cd15db92dabe4ac7 (context), posting-act-royal-decree-2007-04-01/p-c0aab8adae346513a98dcd85 (cited), posting-act-royal-decree-2007-04-01/p-eec3902923ef946b7f38556f (cited), social-documents-royal-decree-5-1978/p-d7a296d10f012ecd0391c386 (context), social-documents-royal-decree-5-1978/p-ba0f2772ec9c9232b3a3ee76 (cited), social-documents-royal-decree-5-1978/p-4eba4fa6ee3364e37106d347 (context), wage-protection-act-1965/p-2a9b99c42e724bb6b549b3f7 (context), wage-protection-act-1965/p-babc0833fd791adb135df614 (cited), wage-protection-act-1965/p-f78b273552aebf88e0222b80 (context), posting-act-royal-decree-2007-04-01/p-d55d420710716a0d0c421861 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-68807b89-6824-4d1a-b598-95191d8e276a","kind":"threshold","title":"Royal decree of 1 April 2007 art. 1: a posting employer's temporary exemptions from Belgian work rules, social documents, the individual account and the pay statement last twelve months; after that it must draw up and keep the Belgian documents","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"posting-act-royal-decree-2007-04-01","passageId":"p-c0aab8adae346513a98dcd85","quote":"De duur van de periode bedoeld in artikel 8, eerste lid, van de wet van 5 maart 2002"},{"id":"e2","sourceId":"posting-act-royal-decree-2007-04-01","passageId":"p-c0aab8adae346513a98dcd85","quote":"in de artikelen 6quater en 6quinquies van het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten, en in artikel 15bis,"},{"id":"e3","sourceId":"posting-act-royal-decree-2007-04-01","passageId":"p-c0aab8adae346513a98dcd85","quote":"van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, is vastgesteld op twaalf maanden."},{"id":"e4","sourceId":"posting-act-royal-decree-2007-04-01","passageId":"p-c0aab8adae346513a98dcd85","quote":"(1)<KB 2017-12-05/05, art. 4, 002; Inwerkingtreding : 01-02-2018>"},{"id":"e5","sourceId":"social-documents-royal-decree-5-1978","passageId":"p-ba0f2772ec9c9232b3a3ee76","quote":"Na afloop van de door de Koning krachtens de artikelen 6quater en 6quinquies vastgestelde periode zijn de werkgevers verplicht de bij of krachtens hoofdstuk II bepaalde sociale documenten op te stellen en bij te houden."},{"id":"e6","sourceId":"wage-protection-act-1965","passageId":"p-babc0833fd791adb135df614","quote":"Na afloop van de door de Koning krachtens"},{"id":"e7","sourceId":"wage-protection-act-1965","passageId":"p-babc0833fd791adb135df614","quote":"vastgestelde periode zijn de werkgevers verplicht de in artikel 15 bedoelde afrekening op te stellen overeenkomstig ditzelfde artikel."},{"id":"e8","sourceId":"posting-act-royal-decree-2007-04-01","passageId":"p-eec3902923ef946b7f38556f","quote":"zijn vrijgesteld van het bezorgen van de vergelijkbare documenten en vertalingen bedoeld in deze artikelen voor de werknemers bedoeld in artikel 1, 4"}],"actor":{"text":"Employer posting workers to Belgium that benefits from the temporary exemptions of Posting Act art. 8 (work rules and part-time rules), royal decree No. 5 arts. 6quater and 6quinquies (social documents and individual account) and Wage Protection Act art. 15bis § 2 (pay statement).","evidenceIds":["e1","e2","e3"]},"action":{"text":"The period of those exemptions is twelve months. When it ends, the employer must draw up and keep the Belgian social documents of chapter II of royal decree No. 5 and draw up the pay statement of art. 15 of the Wage Protection Act.","evidenceIds":["e3","e5","e6","e7"]},"exceptions":[{"text":"Art. 2 of the decree exempts employers from supplying the comparable home-country documents and translations for the workers of art. 1, 4° to 11° of the Limosa royal decree (congresses, closed meetings, public services, diplomats, sport, artists, researchers), none of them construction work.","evidenceIds":["e8"]}],"timing":[{"text":"Wording of art. 1 from the royal decree of 5 December 2017, in force 1 February 2018.","evidenceIds":["e4"]}],"quantities":[{"text":"Twelve months.","evidenceIds":["e3"]}],"limitations":["Instrument: royal decree of 1 April 2007 on various implementing measures concerning the posting of workers in Belgium (title as replaced by the royal decree of 5 December 2017), consolidated Justel text with updates to 10 November 2022 (title block p-b83011f7a531b781f1a895e8: published 12 April 2007, in force 1 April 2007; amended by royal decrees of 5 December 2017, 15 July 2020 and 2 October 2022, per p-87c650c41bd6be163fd1abb0). Amendments after 10 November 2022 were not verified.","The decree does not say from when the twelve months run (the start of each worker's posting, the Limosa declaration or the employer's first employment in Belgium); not settled here. The twelve months here are a documents period and are separate from the twelve months of actual posting in Posting Act art. 5 § 2 (lk-735d44a9-0610-4ffe-ae6e-695ce1aef55a), although both are twelve months.","Completes the period that lk-5c6afba1-80ef-443d-92bb-81ddfa5846cf (work rules), lk-d9e9f59b-ccab-489b-a71f-905a9bbcb03b (social documents), lk-3ad3a46a-0797-443a-bddd-b2c1509bcb4d (individual account) and lk-5a37d7d7-c3be-41b7-8ca4-05985ef10b23 (pay statement) left open. The exemptions do not apply to employers of road-transport drivers (see those propositions). The pre-2018 wording of art. 1 was not read.","Independently of this period, Posting Act art. 7/1 lets inspectors ask for the contract, time records and proof of pay during the posting and for one year after it (lk-7b2e814c-591b-4a46-bced-9e38f8baa645).","For Flie: a foreign subcontractor whose workers stay on Belgian sites beyond twelve months must keep Belgian social documents; Flie may at most show the office how long a subcontractor's posted workers have been on its sites. Flie keeps no foreign employer's social documents.","The archived Justel HTML shows replacement characters for section signs, degree signs and some accented letters; quotes avoid them.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-02-01","evidenceIds":["e4"],"note":"Start of the present art. 1 of the royal decree of 1 April 2007, the latest start among the parts of this record. Earlier wordings of these exemptions applied before that date."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bb2a8ea5-786a-40c5-acbc-217c96a833bb

- inputSha256: `d1eb1027f12cf3bbb20746b1699a06c96cce434962ed5e7578c3d164f2d65363`
- dependencyDigests: `{}`
- passages: posting-act-royal-decree-2007-04-01/p-d55d420710716a0d0c421861 (context), posting-act-royal-decree-2007-04-01/p-0adb76ae8f8ec1f969ccfd62 (cited), posting-act-royal-decree-2007-04-01/p-97dc47d99811f203827c9e39 (context), posting-act-royal-decree-2007-04-01/p-4ecc345f54d2e01a2c5b2ae6 (context), posting-act-royal-decree-2007-04-01/p-b83011f7a531b781f1a895e8 (cited), posting-act-royal-decree-2007-04-01/p-fcd9c5f373c3c2d67d13a501 (context), posting-act-royal-decree-2002-03-29/p-29c1975bced9e5ec3c5014ca (context), posting-act-royal-decree-2002-03-29/p-713df18e1212fd83ef158ab0 (cited), posting-act-royal-decree-2002-03-29/p-5f8c299c9d13fd22d4e99853 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bb2a8ea5-786a-40c5-acbc-217c96a833bb","kind":"definition","title":"Royal decree of 1 April 2007 art. 4: the construction activities that the Posting Act art. 6 § 2 excludes from the eight-day assembly and installation exemption are all construction activities on immovable property aimed at building, repairing, maintaining, altering or demolishing structures, with thirteen listed works","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"posting-act-royal-decree-2007-04-01","passageId":"p-0adb76ae8f8ec1f969ccfd62","quote":"De activiteiten in de bouwsector bedoeld in artikel 6"},{"id":"e2","sourceId":"posting-act-royal-decree-2007-04-01","passageId":"p-0adb76ae8f8ec1f969ccfd62","quote":"omvatten alle activiteiten in de bouwsector die betrekking hebben op van nature onroerende goederen of op onroerende goederen door incorporatie en die de verwezenlijking, het herstel, het onderhoud, de wijziging of de vernietiging van bouwwerken beogen, en met name de volgende werkzaamheden :"},{"id":"e3","sourceId":"posting-act-royal-decree-2007-04-01","passageId":"p-0adb76ae8f8ec1f969ccfd62","quote":"- uitgravingswerk"},{"id":"e4","sourceId":"posting-act-royal-decree-2007-04-01","passageId":"p-0adb76ae8f8ec1f969ccfd62","quote":"- montage en demontage van geprefabriceerde elementen"},{"id":"e5","sourceId":"posting-act-royal-decree-2007-04-01","passageId":"p-0adb76ae8f8ec1f969ccfd62","quote":"- onderhoud - schilder- en schoonmaakwerken"},{"id":"e6","sourceId":"posting-act-royal-decree-2007-04-01","passageId":"p-0adb76ae8f8ec1f969ccfd62","quote":"- sanering."},{"id":"e7","sourceId":"posting-act-royal-decree-2007-04-01","passageId":"p-0adb76ae8f8ec1f969ccfd62","quote":"<KB 2017-12-05/05, art. 7, 002; Inwerkingtreding : 01-02-2018>"},{"id":"e8","sourceId":"posting-act-royal-decree-2007-04-01","passageId":"p-b83011f7a531b781f1a895e8","quote":"Inwerkingtreding : 1 april 2007"},{"id":"e9","sourceId":"posting-act-royal-decree-2002-03-29","passageId":"p-713df18e1212fd83ef158ab0","quote":"tot bepaling van de activiteiten in de bouwsector bedoeld in artikel 6"},{"id":"e10","sourceId":"posting-act-royal-decree-2002-03-29","passageId":"p-713df18e1212fd83ef158ab0","quote":"Inwerkingtreding : 1 april 2002"},{"id":"e11","sourceId":"posting-act-royal-decree-2002-03-29","passageId":"p-713df18e1212fd83ef158ab0","quote":"Opheffing : 1 april 2007"}],"actor":{"text":"Employer posting qualified or specialised workers of a supplying undertaking to Belgium for initial assembly or first installation of delivered goods (Posting Act art. 6).","evidenceIds":["e1"]},"action":{"text":"The eight-day exemption from Belgian wage and annual-holiday rules does not apply to construction activities: all construction-sector activities relating to immovable property by nature or by incorporation and aimed at the construction, repair, maintenance, alteration or demolition of structures, in particular excavation, earthworks, building, assembly and dismantling of prefabricated elements, fitting out or equipping, alteration, renovation, repair, dismantling, demolition, maintenance, maintenance by painting and cleaning, and sanitation.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"timing":[{"text":"Art. 4 has been in the decree since it took effect on 1 April 2007; the royal decree of 5 December 2017 (in force 1 February 2018) only replaced the reference to the Act's title. Before that, the royal decree of 29 March 2002 (in force 1 April 2002, repealed 1 April 2007) also designated these activities according to its title.","evidenceIds":["e7","e8","e9","e10","e11"]}],"limitations":["Instrument: royal decree of 1 April 2007 on various implementing measures concerning the posting of workers in Belgium (title as replaced by the royal decree of 5 December 2017), consolidated Justel text with updates to 10 November 2022 (title block p-b83011f7a531b781f1a895e8: published 12 April 2007, in force 1 April 2007; amended by royal decrees of 5 December 2017, 15 July 2020 and 2 October 2022, per p-87c650c41bd6be163fd1abb0). Amendments after 10 November 2022 were not verified.","The list matches the thirteen activities of the annex to Directive 96/71/EC (lk-a6a08644-4b09-4c2b-8ba4-7183a911db60) item for item; the Belgian scope sentence adds that the activities relate to immovable property by nature or by incorporation, which the Directive's 'bouwwerken' implies but does not say. No behaviour in Flie turns on that wording difference.","The royal decree of 29 March 2002 is archived only as Justel's repeal stub (posting-act-royal-decree-2002-03-29): its own list was not read. Art. 5 of the 2007 decree keeps its provisions, except chapter VI, applicable to notifications under art. 164 of the Programme Act of 27 December 2006 (transitional).","The Limosa royal decree of 20 March 2007, art. 1, 2° and art. 10 uses a near-identical construction exclusion for the Limosa declaration (lk-64f26606-534d-467d-889d-16e7930340c6); the two decrees are separate.","For Flie: an installation crew of a foreign supplier doing such work on a Belgian construction site is owed Belgian wage and holiday conditions from day one; at most an office-side note, no worker-facing behaviour and no block.","The archived Justel HTML shows replacement characters for section signs, degree signs and some accented letters; quotes avoid them.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-04-01","evidenceIds":["e8"],"note":"Entry into force of the royal decree of 1 April 2007. The amendment of art. 4 from 1 February 2018 only changed how the Posting Act is cited."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a6a08644-4b09-4c2b-8ba4-7183a911db60

- inputSha256: `479170cc67ce862060f4398a8b884d16e030848b8730c20c414d489bc9ff9820`
- dependencyDigests: `{}`
- passages: posting-directive-96-71-consolidated-2020/p-a76a285dbf70d52cdf7cd9ea (context), posting-directive-96-71-consolidated-2020/p-3831ae20ff70fe3b1e580146 (cited), posting-directive-96-71-consolidated-2020/p-990cd0f9026fe80c794c412b (context), posting-directive-96-71-consolidated-2020/p-850d440ba1396f5dc98db8c1 (context), posting-directive-96-71-consolidated-2020/p-f074a77c6a36bcc51fcbf019 (cited), posting-directive-96-71-consolidated-2020/p-c8b7f8ee9303a0989f01f537 (cited), posting-directive-96-71-consolidated-2020/p-ae344abbead0bee251efd65e (cited), posting-directive-96-71-consolidated-2020/p-22804ce3f36fbc92e3a52179 (context), posting-act-royal-decree-2007-04-01/p-d55d420710716a0d0c421861 (context), posting-act-royal-decree-2007-04-01/p-0adb76ae8f8ec1f969ccfd62 (cited), posting-act-royal-decree-2007-04-01/p-97dc47d99811f203827c9e39 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a6a08644-4b09-4c2b-8ba4-7183a911db60","kind":"exception","title":"Directive 96/71/EC art. 3(2) and annex (consolidated 2020): the eight-day exemption from host-state pay and paid-leave rules for initial assembly or first installation of supplied goods does not apply to the construction activities listed in the annex","jurisdiction":"EU","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"posting-directive-96-71-consolidated-2020","passageId":"p-3831ae20ff70fe3b1e580146","quote":"2. In het geval van werkzaamheden met het oog op de initiële assemblage en/of de eerste installatie van een goed, die een wezenlijk bestanddeel uitmaken van een overeenkomst voor de levering van goederen, noodzakelijk zijn voor het in werking stellen van het geleverde goed en uitgevoerd worden door gekwalificeerde en/of gespecialiseerde werknemers van de leverende onderneming"},{"id":"e2","sourceId":"posting-directive-96-71-consolidated-2020","passageId":"p-3831ae20ff70fe3b1e580146","quote":"is lid 1, eerste alinea, tweede streepje, onder b) en c), niet van toepassing, wanneer de duur van de terbeschikkingstelling niet meer dan acht dagen bedraagt."},{"id":"e3","sourceId":"posting-directive-96-71-consolidated-2020","passageId":"p-3831ae20ff70fe3b1e580146","quote":"De eerste alinea geldt niet voor de in de bijlage bedoelde activiteiten in de bouwsector."},{"id":"e4","sourceId":"posting-directive-96-71-consolidated-2020","passageId":"p-f074a77c6a36bcc51fcbf019","quote":"De in artikel 3, lid 2, bedoelde activiteiten omvatten alle activiteiten in de bouwsector die betrekking hebben op het oprichten, het herstellen, het onderhouden, het verbouwen of het slopen van bouwwerken, en met name de volgende activiteiten:"},{"id":"e5","sourceId":"posting-directive-96-71-consolidated-2020","passageId":"p-f074a77c6a36bcc51fcbf019","quote":"Graafwerkzaamheden"},{"id":"e6","sourceId":"posting-directive-96-71-consolidated-2020","passageId":"p-f074a77c6a36bcc51fcbf019","quote":"Monteren en demonteren van prefab-elementen"},{"id":"e7","sourceId":"posting-directive-96-71-consolidated-2020","passageId":"p-c8b7f8ee9303a0989f01f537","quote":"Klein onderhoud — schilderwerk en schoonmaak"},{"id":"e8","sourceId":"posting-directive-96-71-consolidated-2020","passageId":"p-c8b7f8ee9303a0989f01f537","quote":"Sanering."},{"id":"e9","sourceId":"posting-directive-96-71-consolidated-2020","passageId":"p-ae344abbead0bee251efd65e","quote":"01996L0071 — NL — 30.07.2020 — 001.001"},{"id":"e10","sourceId":"posting-act-royal-decree-2007-04-01","passageId":"p-0adb76ae8f8ec1f969ccfd62","quote":"De activiteiten in de bouwsector bedoeld in artikel 6"},{"id":"e11","sourceId":"posting-act-royal-decree-2007-04-01","passageId":"p-0adb76ae8f8ec1f969ccfd62","quote":"omvatten alle activiteiten in de bouwsector die betrekking hebben op van nature onroerende goederen of op onroerende goederen door incorporatie en die de verwezenlijking, het herstel, het onderhoud, de wijziging of de vernietiging van bouwwerken beogen, en met name de volgende werkzaamheden :"},{"id":"e12","sourceId":"posting-act-royal-decree-2007-04-01","passageId":"p-0adb76ae8f8ec1f969ccfd62","quote":"- onderhoud - schilder- en schoonmaakwerken"},{"id":"e13","sourceId":"posting-directive-96-71-consolidated-2020","passageId":"p-ae344abbead0bee251efd65e","quote":"01996L0071 — NL — 30.07.2020 — 001.001"}],"actor":{"text":"Member States (addressees of the Directive), as regards undertakings posting qualified or specialised workers of a supplying undertaking for initial assembly or first installation of goods supplied.","evidenceIds":["e1"]},"action":{"text":"The host-state rules on paid annual leave and remuneration (art. 3(1), first subparagraph, second indent, b) and c)) need not be applied to such assembly or installation work lasting no more than eight days, but that exemption does not apply to the construction activities listed in the annex.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The work is an essential part of a contract for the supply of goods, is necessary for taking the goods into use and is carried out by qualified and/or specialised workers of the supplying undertaking.","evidenceIds":["e1"]}],"exceptions":[{"text":"Excluded from the exemption: all construction activities relating to the construction, repair, upkeep, alteration or demolition of buildings, in particular the thirteen listed activities, from excavation, earthmoving, building work and assembly and dismantling of prefabricated elements to fitting out, alteration, renovation, repairs, dismantling, demolition, maintenance, minor upkeep (painting and cleaning) and refurbishment.","evidenceIds":["e4","e5","e6","e7","e8"]},{"text":"Belgian transposition: art. 4 of the royal decree of 1 April 2007 designates, for art. 6 § 2 of the Posting Act, the same construction activities on immovable property with the same thirteen works, so the construction exclusion of the Directive is transposed.","evidenceIds":["e10","e11","e12"]}],"timing":[{"text":"Consolidated text of 30 July 2020 (EUR-Lex), as amended by Directive (EU) 2018/957.","evidenceIds":["e9"]}],"quantities":[{"text":"Posting of no more than eight days.","evidenceIds":["e2"]}],"limitations":["Source: EUR-Lex consolidated Dutch text of Directive 96/71/EC of 16 December 1996 (CELEX 01996L0071-20200730), archived as posting-directive-96-71-consolidated-2020; a consolidation is for information only, and only the texts published in the Official Journal are authentic. The annex wording was amended by Directive (EU) 2018/957 (marker M1) but its list of activities is the original one (marker B). The English names of the thirteen activities are a paraphrase of the Dutch list.","A Directive binds the Member State and is transposed into national law; it does not by itself apply between private parties. In Belgium the exemption is in art. 6 of the Posting Act of 5 March 2002, whose § 2 excludes construction activities 'designated by the King' (lk-11dc8418-077c-4f9c-9db6-a45460f0712c). Corrected 9 December 2026: the designating decree exists. Art. 4 of the royal decree of 1 April 2007 (posting-act-royal-decree-2007-04-01, p-0adb76ae8f8ec1f969ccfd62, in the decree since 1 April 2007; only the reference to the Act's title was updated from 1 February 2018) lists the same thirteen activities as the annex, adding only that they relate to immovable property by nature or by incorporation (lk-bb2a8ea5-786a-40c5-acbc-217c96a833bb). Before 1 April 2007 the royal decree of 29 March 2002 designated them according to its title (its text is archived only as a repeal stub). There is therefore no gap between the Act and the Directive on this point; the earlier statement that no designating decree was found is withdrawn. The Limosa royal decree of 20 March 2007 (art. 10) uses a similar list for the Limosa declaration only.","Long-term posting (Directive art. 3(1a)): the Belgian extension notification after twelve months is in Posting Act art. 5 § 2 (lk-735d44a9-0610-4ffe-ae6e-695ce1aef55a) and art. 4ter of the royal decree of 1 April 2007, inserted by the royal decree of 15 July 2020 (lk-4daf0e00-26ba-4ffb-b3a3-feac3e3ea07f). The Directive's own art. 3(1a) wording was not compared in this proposition.","For Flie: at most an office-side note that short assembly or installation work by a foreign supplier's workers on a construction site does not escape Belgian pay and leave rules under the Directive; no worker-facing behaviour and no block.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-07-30","evidenceIds":["e13"],"note":"Date of the consolidated text of Directive 96/71/EC as amended by Directive (EU) 2018/957, which reworded the opening line of the annex on construction and the pay rules to which art. 3(2) refers. The eight-day exemption itself is older. The commencement article of Directive (EU) 2018/957 is not archived."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9c1fbc4d-e946-425b-a240-44689505fa36

- inputSha256: `d8e5660da68a0458aa654b901fe264ca6c8e8092bb7cf3215d75df8ccc997845`
- dependencyDigests: `{}`
- passages: price-indication-order-form-royal-decree-1996-06-30/p-28b496a9275d8c35bb4ad432 (context), price-indication-order-form-royal-decree-1996-06-30/p-fccb047e2925b48aeefc69e7 (cited), price-indication-order-form-royal-decree-1996-06-30/p-b3548b807026874df61e4b5b (context), price-indication-order-form-royal-decree-1996-06-30/p-74858ac3a3d881bceb79a3be (context), price-indication-order-form-royal-decree-1996-06-30/p-5cc4279ed734633a916d50d7 (cited), price-indication-order-form-royal-decree-1996-06-30/p-579787d13871cdc88d789ac5 (context), price-indication-order-form-royal-decree-1996-06-30/p-c85c45e6e662e31bd4d99e6c (cited), price-indication-order-form-royal-decree-1996-06-30/p-d40957afecd3fed7e4d29701 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9c1fbc4d-e946-425b-a240-44689505fa36","kind":"obligation","title":"Before drawing up a quotation for non-homogeneous services of a mainly non-intellectual nature, the seller tells the consumer the price of the quotation, unless the quotation is free (royal decree of 30 June 1996, art. 18)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"price-indication-order-form-royal-decree-1996-06-30","passageId":"p-fccb047e2925b48aeefc69e7","quote":"Alvorens een bestek opgesteld wordt, moet de consument ingelicht worden over de prijs van het bestek, tenzij dat kosteloos is."},{"id":"e2","sourceId":"price-indication-order-form-royal-decree-1996-06-30","passageId":"p-5cc4279ed734633a916d50d7","quote":"In geval van een tekoopaanbieding van niet-homogene diensten van hoofdzakelijk niet-intellectuele aard moet een bestek worden afgeleverd aan de consument, voor zover deze hierom verzoekt en de verkoper bereid is de dienst te verlenen."},{"id":"e3","sourceId":"price-indication-order-form-royal-decree-1996-06-30","passageId":"p-c85c45e6e662e31bd4d99e6c","quote":"Inwerkingtreding : 1 september 1996"}],"actor":{"text":"A seller asked by a consumer for a quotation for non-homogeneous services of a mainly non-intellectual nature.","evidenceIds":["e2"]},"action":{"text":"Informs the consumer of the price of the quotation before drawing it up.","evidenceIds":["e1"]},"exceptions":[{"text":"No information is required if the quotation is free.","evidenceIds":["e1"]}],"timing":[{"text":"Before the quotation is drawn up; the decree entered into force on 1 September 1996.","evidenceIds":["e1","e3"]}],"limitations":["Follow-up of batches P1-051 to P1-055 on 8 December 2026: the source was archived after those batches, so there is no research package; see docs/legal-knowledge/research-results/p1-051-055-followup.md.","Source: royal decree of 30 June 1996 on the indication of prices of products and services and the order form (price-indication-order-form-royal-decree-1996-06-30), Justel text whose header says it is updated only to 1 October 2004. The decree was adopted under the Act of 14 July 1991 on trade practices, which the Code of Economic Law replaced; that it still has effect as an implementing decree of Code arts. VI.7 and VI.88 is assumed, not verified. Later amendments or repeal after 2004 were not checked against the Belgian Official Gazette.","The text does not say how the consumer must be informed (form or proof) or what follows if a paid quotation is not announced.","For Flie: if a company charges for quotations to private customers, the quotation request could record that the price was announced before work on it started; Flie must not decide whether the decree applies. This is an interpretation.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1996-09-01","evidenceIds":["e3"],"note":"The royal decree of 30 June 1996 states its entry into force as 1 September 1996; the articles stated show no amendment marker. That the decree continues to apply under the Code of Economic Law is assumed, not proved by an archived passage."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-af703a82-1ade-4da7-ab00-adeba4bf671a

- inputSha256: `14ba1918edad9767a1d3ab60f34bdac60783bb59be5d7cd590872ec9d0ab6d6c`
- dependencyDigests: `{}`
- passages: price-indication-order-form-royal-decree-1996-06-30/p-74858ac3a3d881bceb79a3be (context), price-indication-order-form-royal-decree-1996-06-30/p-5cc4279ed734633a916d50d7 (cited), price-indication-order-form-royal-decree-1996-06-30/p-28b496a9275d8c35bb4ad432 (cited), price-indication-order-form-royal-decree-1996-06-30/p-fccb047e2925b48aeefc69e7 (context), price-indication-order-form-royal-decree-1996-06-30/p-92884aae202f35e6927c4110 (context), price-indication-order-form-royal-decree-1996-06-30/p-387ee705942ac2ca51014527 (cited), price-indication-order-form-royal-decree-1996-06-30/p-5309cfaf4ba4ed1e3f01a70d (context), economic-law-code-2013/p-4db380129ce1933f81b17404 (context), economic-law-code-2013/p-3207ce69490222401948bf65 (cited), economic-law-code-2013/p-db3b87b48527e264c759ada2 (context), price-indication-order-form-royal-decree-1996-06-30/p-579787d13871cdc88d789ac5 (context), price-indication-order-form-royal-decree-1996-06-30/p-c85c45e6e662e31bd4d99e6c (cited), price-indication-order-form-royal-decree-1996-06-30/p-d40957afecd3fed7e4d29701 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-af703a82-1ade-4da7-ab00-adeba4bf671a","kind":"obligation","title":"For non-homogeneous services of a mainly non-intellectual nature, a seller willing to provide the service gives the consumer a quotation on request, stating its identity and register number, the services and supplies, a lump-sum or determinable price, the date and validity and the estimated duration (royal decree of 30 June 1996, arts. 16-17)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"price-indication-order-form-royal-decree-1996-06-30","passageId":"p-5cc4279ed734633a916d50d7","quote":"In geval van een tekoopaanbieding van niet-homogene diensten van hoofdzakelijk niet-intellectuele aard moet een bestek worden afgeleverd aan de consument, voor zover deze hierom verzoekt en de verkoper bereid is de dienst te verlenen."},{"id":"e2","sourceId":"price-indication-order-form-royal-decree-1996-06-30","passageId":"p-28b496a9275d8c35bb4ad432","quote":"Het bestek vermeldt :"},{"id":"e3","sourceId":"price-indication-order-form-royal-decree-1996-06-30","passageId":"p-28b496a9275d8c35bb4ad432","quote":"de naam en/of de maatschappelijke benaming, het adres en in voorkomend geval het inschrijvingsnummer van de verkoper in het handelsregister of in het ambachtsregister;"},{"id":"e4","sourceId":"price-indication-order-form-royal-decree-1996-06-30","passageId":"p-28b496a9275d8c35bb4ad432","quote":"de beschrijving en de aard van de te verlenen diensten en eventuele leveringen;"},{"id":"e5","sourceId":"price-indication-order-form-royal-decree-1996-06-30","passageId":"p-28b496a9275d8c35bb4ad432","quote":"de forfaitair berekende prijs of de prijs bepaalbaar door verwijzing naar criteria die een direct verband houden met de aard van de dienst;"},{"id":"e6","sourceId":"price-indication-order-form-royal-decree-1996-06-30","passageId":"p-28b496a9275d8c35bb4ad432","quote":"de datum en de geldigheidsduur van het bestek;"},{"id":"e7","sourceId":"price-indication-order-form-royal-decree-1996-06-30","passageId":"p-28b496a9275d8c35bb4ad432","quote":"de schatting van de duur van de uitvoering."},{"id":"e8","sourceId":"price-indication-order-form-royal-decree-1996-06-30","passageId":"p-387ee705942ac2ca51014527","quote":"Gelet op de wet van 14 juli 1991 betreffende de handelspraktijken en de voorlichting en de bescherming van de consument, inzonderheid op de artikelen 6 en 39;"},{"id":"e9","sourceId":"economic-law-code-2013","passageId":"p-3207ce69490222401948bf65","quote":"van diensten andere dan homogene diensten bepalen in welke gevallen en volgens welke regels een voorafgaand bestek aan de consument moet worden afgeleverd"},{"id":"e10","sourceId":"price-indication-order-form-royal-decree-1996-06-30","passageId":"p-c85c45e6e662e31bd4d99e6c","quote":"Inwerkingtreding : 1 september 1996"},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-3207ce69490222401948bf65","quote":"(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>"}],"actor":{"text":"A seller offering to consumers non-homogeneous services of a mainly non-intellectual nature (for example, on a reading not settled by the text, renovation or repair work priced per job).","evidenceIds":["e1"]},"action":{"text":"Delivers a quotation (bestek) to the consumer who asks for one, if willing to provide the service, stating: its name or company name, address and, where applicable, trade or craft register number; the description and nature of the services and any supplies; the price as a lump sum or determinable by criteria directly linked to the nature of the service; the date and period of validity of the quotation; and the estimated duration of the work.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"Only on the consumer’s request and only if the seller is willing to provide the service.","evidenceIds":["e1"]},{"text":"The decree was adopted under the Act of 14 July 1991; the Code of Economic Law now gives the King the same power for services other than homogeneous services (art. VI.7 3°).","evidenceIds":["e8","e9"]}],"timing":[{"text":"The decree entered into force on 1 September 1996.","evidenceIds":["e10"]}],"limitations":["Follow-up of batches P1-051 to P1-055 on 8 December 2026: the source was archived after those batches, so there is no research package; see docs/legal-knowledge/research-results/p1-051-055-followup.md.","Source: royal decree of 30 June 1996 on the indication of prices of products and services and the order form (price-indication-order-form-royal-decree-1996-06-30), Justel text whose header says it is updated only to 1 October 2004. The decree was adopted under the Act of 14 July 1991 on trade practices, which the Code of Economic Law replaced; that it still has effect as an implementing decree of Code arts. VI.7 and VI.88 is assumed, not verified. Later amendments or repeal after 2004 were not checked against the Belgian Official Gazette.","The extracted Justel text replaces accented characters, degree signs and the section sign with a replacement character; quotes are cut to avoid those characters, so some quotes stop mid-phrase. Read the original before relying on the wording.","“Non-homogeneous services of a mainly non-intellectual nature” is not defined in the passages read; whether a given construction, renovation or repair job falls under it is the company’s assessment with its advisor. The definition of homogeneous services (Code art. I.8 1°) was not read in full.","Art. 17 1° still names the trade and craft registers; the enterprise number of the Crossroads Bank for Enterprises took their place, which is an interpretation not stated in this text.","For Flie: a quotation for a private customer could carry the five items, but Flie must not present a quotation as complying with this decree; the company decides. The price of the quotation itself is a separate proposition (art. 18). This is an interpretation.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-05-31","evidenceIds":["e11"],"note":"Latest start of the parts: art. VI.7 of the Code of Economic Law applies from 31 May 2014 (Act of 21 December 2013, art. 3). The royal decree of 30 June 1996 with the content of the quotation is older. That the decree continues to apply under the Code is assumed."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e50cc514-7fc7-469a-96d2-f49651165cec

- inputSha256: `46279eb81c118c6644871e909487f19ca4decc23c417fc1d26dd6f30f0eb92cb`
- dependencyDigests: `{}`
- passages: price-indication-order-form-royal-decree-1996-06-30/p-fccb047e2925b48aeefc69e7 (context), price-indication-order-form-royal-decree-1996-06-30/p-b3548b807026874df61e4b5b (cited), price-indication-order-form-royal-decree-1996-06-30/p-2cfdf5687e519acd0c23b55f (context), economic-law-code-2013/p-0a8552754d8e7984d3b5efc0 (context), economic-law-code-2013/p-9633cc39458e5ac7a79f5922 (cited), economic-law-code-2013/p-cd624a594323484348e4f2e8 (context), price-indication-order-form-royal-decree-1996-06-30/p-579787d13871cdc88d789ac5 (context), price-indication-order-form-royal-decree-1996-06-30/p-c85c45e6e662e31bd4d99e6c (cited), price-indication-order-form-royal-decree-1996-06-30/p-d40957afecd3fed7e4d29701 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e50cc514-7fc7-469a-96d2-f49651165cec","kind":"obligation","title":"An order form states, among others, the seller’s identity and register number, the form’s date and serial number, an identifying description, unit price, quantity and total price, the deposit paid, the balance, the delivery or performance date or period and the seller’s signature (royal decree of 30 June 1996, art. 19)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-019a5498-2f02-43db-8529-6529811af2ee"],"evidence":[{"id":"e1","sourceId":"price-indication-order-form-royal-decree-1996-06-30","passageId":"p-b3548b807026874df61e4b5b","quote":"De bestelbon vermeldt ondermeer :"},{"id":"e2","sourceId":"price-indication-order-form-royal-decree-1996-06-30","passageId":"p-b3548b807026874df61e4b5b","quote":"de naam of de benaming, het adres en in voorkomend geval het inschrijvingsnummer van de verkoper in het handelsregister of in het ambachtsregister;"},{"id":"e3","sourceId":"price-indication-order-form-royal-decree-1996-06-30","passageId":"p-b3548b807026874df61e4b5b","quote":"de datum en het volgnummer van die bon;"},{"id":"e4","sourceId":"price-indication-order-form-royal-decree-1996-06-30","passageId":"p-b3548b807026874df61e4b5b","quote":"een beschrijving die een zekere identificatie van het produkt of de dienst mogelijk maakt;"},{"id":"e5","sourceId":"price-indication-order-form-royal-decree-1996-06-30","passageId":"p-b3548b807026874df61e4b5b","quote":"de eenheidsprijs, de hoeveelheid en de totale prijs;"},{"id":"e6","sourceId":"price-indication-order-form-royal-decree-1996-06-30","passageId":"p-b3548b807026874df61e4b5b","quote":"het bedrag van het betaalde voorschot;"},{"id":"e7","sourceId":"price-indication-order-form-royal-decree-1996-06-30","passageId":"p-b3548b807026874df61e4b5b","quote":"het saldo;"},{"id":"e8","sourceId":"price-indication-order-form-royal-decree-1996-06-30","passageId":"p-b3548b807026874df61e4b5b","quote":"de datum of termijn van de levering van het produkt of van het verlenen van de dienst;"},{"id":"e9","sourceId":"price-indication-order-form-royal-decree-1996-06-30","passageId":"p-b3548b807026874df61e4b5b","quote":"de handtekening van de verkoper."},{"id":"e10","sourceId":"economic-law-code-2013","passageId":"p-9633cc39458e5ac7a79f5922","quote":"Bij verkoop is elke onderneming verplicht een bestelbon af te geven wanneer de levering van het goed of de verlening van de dienst, of een deel daarvan, uitgesteld wordt en er door de consument een voorschot wordt betaald."},{"id":"e11","sourceId":"economic-law-code-2013","passageId":"p-9633cc39458e5ac7a79f5922","quote":"De Koning kan de vermeldingen vaststellen die op de bestelbon moeten voorkomen."},{"id":"e12","sourceId":"price-indication-order-form-royal-decree-1996-06-30","passageId":"p-c85c45e6e662e31bd4d99e6c","quote":"Inwerkingtreding : 1 september 1996"},{"id":"e13","sourceId":"economic-law-code-2013","passageId":"p-9633cc39458e5ac7a79f5922","quote":"(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>"}],"actor":{"text":"An enterprise that must issue an order form (bestelbon) to a consumer, which under Code art. VI.88 is the case when delivery of the goods or provision of the service, or part of it, is deferred and the consumer pays a deposit.","evidenceIds":["e10"]},"action":{"text":"Includes on the order form, among other things: its name or business name, address and, where applicable, trade or craft register number; the date and serial number of the form; a description that identifies the product or service with certainty; unit price, quantity and total price; the amount of the deposit paid; the balance; the date or period of delivery or performance; and the seller’s signature.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9"]},"conditions":[{"text":"The King may set the particulars of the order form (Code art. VI.88); this decree is the one archived that does so.","evidenceIds":["e11"]}],"timing":[{"text":"The decree entered into force on 1 September 1996.","evidenceIds":["e12"]}],"limitations":["Follow-up of batches P1-051 to P1-055 on 8 December 2026: the source was archived after those batches, so there is no research package; see docs/legal-knowledge/research-results/p1-051-055-followup.md.","Source: royal decree of 30 June 1996 on the indication of prices of products and services and the order form (price-indication-order-form-royal-decree-1996-06-30), Justel text whose header says it is updated only to 1 October 2004. The decree was adopted under the Act of 14 July 1991 on trade practices, which the Code of Economic Law replaced; that it still has effect as an implementing decree of Code arts. VI.7 and VI.88 is assumed, not verified. Later amendments or repeal after 2004 were not checked against the Belgian Official Gazette.","The extracted Justel text replaces accented characters, degree signs and the section sign with a replacement character; quotes are cut to avoid those characters, so some quotes stop mid-phrase. Read the original before relying on the wording.","“Ondermeer” (among others) means the list is not exhaustive. The order form’s data bind the enterprise regardless of conflicting general conditions (Code art. VI.88, separate proposition).","For Flie: when a company records a deposit from a private customer for deferred work, an order-form document could carry these eight items, with a sequential number per form; the item list was transcribed from the archived text and the company decides whether a document is an order form. This is an interpretation.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-05-31","evidenceIds":["e13"],"note":"Latest start of the parts: art. VI.88 of the Code of Economic Law applies from 31 May 2014 (Act of 21 December 2013, art. 3). The list in the royal decree of 30 June 1996 is older. That the decree continues to apply under the Code is assumed."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-142fa403-95e3-4391-9e4e-a3a2968f2441

- inputSha256: `880b2a2ff87766a24751ea0564c8cc5aa8b885047fd8af4d358a09da07b84be3`
- dependencyDigests: `{}`
- passages: privacy-act-2018/p-a0c2ad44dcb885ef5d90f4cc (context), privacy-act-2018/p-603efce9e299c0f04265285e (cited), privacy-act-2018/p-73580544296c7dd00f07dcc2 (context), gdpr-2016-679/p-f77bb0579d13b221203b05dc (context), gdpr-2016-679/p-badb9f7c819a6271f9a94245 (cited), gdpr-2016-679/p-9f2240b8152a5e63d28971b0 (context), privacy-act-2018/p-4e45a3f582a2fc1f704de13e (context), privacy-act-2018/p-b3881941a63e92065c607bb6 (cited), privacy-act-2018/p-b904f9a5f8332dbb9aac4477 (context), privacy-act-2018/p-f73dce51b5e949546d38e9d3 (context), privacy-act-2018/p-21289a5bc73c89b6f3c174b0 (cited), privacy-act-2018/p-63bb77713923fcf94ea31bbd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-142fa403-95e3-4391-9e4e-a3a2968f2441","kind":"obligation","title":"Controller processing genetic, biometric or health data must designate the categories of persons with access, keep that list available to the supervisory authority and bind them to confidentiality (Privacy Act art. 9)","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"privacy-act-2018","passageId":"p-603efce9e299c0f04265285e","quote":"bij de verwerking van genetische, biometrische of gezondheidsgegevens, bovendien de volgende maatregelen :"},{"id":"e2","sourceId":"privacy-act-2018","passageId":"p-603efce9e299c0f04265285e","quote":"waarbij hun hoedanigheid ten opzichte van de verwerking van de betrokken gegevens nauwkeurig wordt omschreven;"},{"id":"e3","sourceId":"privacy-act-2018","passageId":"p-603efce9e299c0f04265285e","quote":"ter beschikking houden van de bevoegde toezichthoudende autoriteit;"},{"id":"e4","sourceId":"privacy-act-2018","passageId":"p-603efce9e299c0f04265285e","quote":"hij zorgt ervoor dat de aangewezen personen door een wettelijke of statutaire verplichting, of door een evenwaardige contractuele bepaling ertoe gehouden zijn het vertrouwelijk karakter van de betrokken gegevens in acht te nemen."},{"id":"e5","sourceId":"gdpr-2016-679","passageId":"p-badb9f7c819a6271f9a94245","quote":"De lidstaten kunnen bijkomende voorwaarden, waaronder beperkingen, met betrekking tot de verwerking van genetische gegevens, biometrische gegevens of gegevens over gezondheid handhaven of invoeren."},{"id":"e6","sourceId":"privacy-act-2018","passageId":"p-b3881941a63e92065c607bb6","quote":"Deze wet treedt in werking de dag waarop ze in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e7","sourceId":"privacy-act-2018","passageId":"p-21289a5bc73c89b6f3c174b0","quote":"Publicatie: 5 september 2018"}],"actor":{"text":"The controller (or, where applicable, the processor) that processes genetic, biometric or health data.","evidenceIds":["e1"]},"action":{"text":"Designates the categories of persons who have access to the data, describing precisely their role in the processing, and keeps the list available to the competent supervisory authority.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The designated persons are bound to confidentiality by a legal or statutory obligation or an equivalent contractual clause.","evidenceIds":["e4"]},{"text":"These measures are additional conditions that art. 9(4) GDPR lets Member States keep or introduce for genetic, biometric and health data; they come on top of, and do not replace, the grounds of art. 9(2) GDPR.","evidenceIds":["e5"]}],"limitations":["Research package rq-d8e848a2b5a78f5531fae854da8b8d30 (p-603efce9e299c0f04265285e).","Archived Justel consolidated text of the Act of 30 July 2018 on the protection of natural persons with regard to the processing of personal data (privacy-act-2018, LEGISLATION; Justel header: published 5 September 2018, text updated to 2 April 2026). Regulation (EU) 2016/679 (GDPR), to which the Act refers, was not read for this proposition. The extraction replaces some characters with placeholders.","9 December 2026 follow-up: art. 9(4) GDPR (gdpr-2016-679) was read and is quoted. The grounds of art. 9(2) GDPR on which an employer may process health data (for example obligations in employment and social-security law) were not analysed for Flie. For Flie: sick-leave or medical-certificate data (E2 absences) may be health data; the access-category list would map to role-based access, but whether Flie stores health data at all depends on the company's settings. Not legal advice. Whether a particular Flie feature meets the GDPR and this Act is for the company as controller and its advisor to assess.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-09-05","evidenceIds":["e6","e7"],"note":"Article 281 of the Privacy Act of 30 July 2018 puts the Act into force on the day of its publication, 5 September 2018. The archived articles relied on carry no later amendment note for the rule stated."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-15f6b333-bee1-4568-90da-c9b0de998b24

- inputSha256: `467329ec8232359ddcc55103a9ecd260b1befc3131b6e8ff504e08b0602ef2fb`
- dependencyDigests: `{}`
- passages: privacy-act-2018/p-5c476ae8a8995b15d860c98e (context), privacy-act-2018/p-d69a791731925672e87d4297 (cited), privacy-act-2018/p-5d4a5fd7dc7660ab9e300765 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-99be18d55ebe3c9311fea0df (context), criminal-code-harmonisation-act-ii-2026-03-30/p-2fc9fa9acc19e1dffb531618 (cited), criminal-code-harmonisation-act-ii-2026-03-30/p-66411b876060585554dcd5f9 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-8bef1c374937c6809beb111c (context), criminal-code-harmonisation-act-ii-2026-03-30/p-87a02af45e3e60eec1d24311 (cited), criminal-code-harmonisation-act-ii-2026-03-30/p-8cf40e9a7992a83b34cbc211 (context), criminal-code-book-1-introduction-act-2024-02-29/p-aacf61062e4819fb2ca9069c (context), criminal-code-book-1-introduction-act-2024-02-29/p-dfc34090c97f54c48e6d52ac (cited), criminal-code-book-1-introduction-act-2024-02-29/p-2c9922a455045150e2f31e77 (context), criminal-code-book-1-introduction-act-2024-02-29/p-09eba1770ed4e4740768fcb3 (context), criminal-code-book-1-introduction-act-2024-02-29/p-7ea4c9161d0067fdb1c1ef8e (cited), criminal-code-book-1-introduction-act-2024-02-29/p-e5cdd8b34dc2904f7a1e8667 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-09892c27c0214f81e12315f4 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-528951bb091f0dbc9c5cedba (cited), criminal-code-book-1-introduction-act-2024-02-29/p-257c8a997bf1e58b58c4c415 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-91ad39c1d294233194014d48 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-9d746fe6e43b8df523924aa7 (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-surcharges-act-1952-03-05/p-89eb1a6ac3e921f13e3a70a0 (context), criminal-surcharges-act-1952-03-05/p-ffcd467d4bd7204ab2e43494 (cited), criminal-surcharges-act-1952-03-05/p-6d0586e79d3bb6823797130b (context), chamber-doc-56-1373-001-social-penal-code-bill/p-dc91535363a859ccc5657335 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-12fe0c0cad775cd933962218 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-cf1ed301404a73ca32a7f939 (context), privacy-act-2018/p-2c33957463b21d68817f9934 (context), privacy-act-2018/p-38c8001bb3cd3598110bed43 (cited), privacy-act-2018/p-f2ef6d307d1a8e4e246cb8ea (context), privacy-act-2018/p-8b8065743395230c54491edd (cited), privacy-act-2018/p-b5d98621ecd749c2b646b1b0 (context), privacy-act-2018/p-75e7efc2c2d3fd690d8bd905 (context), privacy-act-2018/p-0fd19d3cf5c7873aa86d6461 (cited), privacy-act-2018/p-8fb3d87f69d620fae1f34fde (context)

```json
{"schemaVersion":"1.2.0","id":"lk-15f6b333-bee1-4568-90da-c9b0de998b24","kind":"financial","title":"Controller, processor, their appointee or agent, or competent authority (titles 1 and 2) is criminally punishable with a level-1 penalty (fine up to EUR 120,000) for misusing GDPR certification or seals, obtaining certification on false documents, or acting as or failing as a certification or code-of-conduct monitoring body without the required accreditation or measures (Privacy Act art. 222, 9° to 14°)","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"privacy-act-2018","passageId":"p-d69a791731925672e87d4297","quote":"De verwerkingsverantwoordelijke of de verwerker, zijn aangestelde of gemachtigde, de bevoegde overheid, zoals bedoeld in titels 1 en 2, wordt gestraft met een [1 straf van niveau 1, waarbij in afwijking van de artikelen 36 en 38 van het Strafwetboek de geldboete ten hoogste 120.000 euro bedraagt]1 wanneer :"},{"id":"e2","sourceId":"privacy-act-2018","passageId":"p-d69a791731925672e87d4297","quote":"de certificering bedoeld in artikel 42 van de Verordening wordt opge"},{"id":"e3","sourceId":"privacy-act-2018","passageId":"p-d69a791731925672e87d4297","quote":"ist of certificeringszegels voor gegevensbescherming worden openbaar gebruikt, ook al zijn die certificeringen, zegels of merktekens niet afgeleverd door een geaccrediteerde entiteit of worden ze gebruikt nadat de geldigheid van de certificering, de zegel of het merkteken is verlopen;"},{"id":"e4","sourceId":"privacy-act-2018","passageId":"p-d69a791731925672e87d4297","quote":"de certificering bedoeld in artikel 42 van de Verordening is verkregen op basis van valse documenten of onjuiste documenten;"},{"id":"e5","sourceId":"privacy-act-2018","passageId":"p-d69a791731925672e87d4297","quote":"taken worden uitgevoerd als een certificeringsorgaan, ook al is deze niet geaccrediteerd door de bevoegde nationale accreditatie-instantie;"},{"id":"e6","sourceId":"privacy-act-2018","passageId":"p-d69a791731925672e87d4297","quote":"het certificeringsorgaan niet voldoet aan de beginselen en taken waaraan het onderworpen is, zoals bepaald in de artikelen 42 en 43 van de Verordening;"},{"id":"e7","sourceId":"privacy-act-2018","passageId":"p-d69a791731925672e87d4297","quote":"de taken van het in artikel 41 van de Verordening bedoelde orgaan worden uitgevoerd zonder accreditatie van de bevoegde toezichthoudende autoriteit;"},{"id":"e8","sourceId":"privacy-act-2018","passageId":"p-d69a791731925672e87d4297","quote":"het geaccrediteerde orgaan bedoeld in artikel 41 van de Verordening niet de passende maatregelen heeft genomen in geval van een inbreuk op de gedragscode zoals bedoeld in artikel 41.4 van de Verordening."},{"id":"e9","sourceId":"privacy-act-2018","passageId":"p-d69a791731925672e87d4297","quote":"(1)<W 2026-03-30/01, art. 194, 009; Inwerkingtreding : 01-09-2026>"},{"id":"e10","sourceId":"criminal-code-harmonisation-act-ii-2026-03-30","passageId":"p-2fc9fa9acc19e1dffb531618","quote":"worden de woorden \"geldboete van tweehonderdvijftig euro tot vijftienduizend euro\" vervangen door de woorden \"straf van niveau 1, waarbij in afwijking van de artikelen 36 en 38 van het Strafwetboek de geldboete ten hoogste 120.000 euro bedraagt\""},{"id":"e11","sourceId":"criminal-code-harmonisation-act-ii-2026-03-30","passageId":"p-87a02af45e3e60eec1d24311","quote":"Deze wet, met uitzondering van de hoofdstukken 44 tot 49 en artikel 254, treedt in werking op de datum van de inwerkingtreding van de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en van de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek."},{"id":"e12","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-dfc34090c97f54c48e6d52ac","quote":"Evenmin kan een zwaardere hoofd- of bijkomende straf worden opgelegd dan die waarin ten tijde van het plegen van het misdrijf bij wet was voorzien."},{"id":"e13","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-dfc34090c97f54c48e6d52ac","quote":"In geval van wijziging van de strafwet na het plegen van het misdrijf gelden de voor de dader meest gunstige bepalingen."},{"id":"e14","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-7ea4c9161d0067fdb1c1ef8e","quote":"Afdeling 3. Op natuurlijke personen toepasselijke straffen"},{"id":"e15","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e5cdd8b34dc2904f7a1e8667","quote":"De straf van niveau 1 bestaat uit een van de volgende straffen:"},{"id":"e16","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e5cdd8b34dc2904f7a1e8667","quote":"de geldboete van 200 euro tot ten hoogste 20.000 euro;"},{"id":"e17","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e5cdd8b34dc2904f7a1e8667","quote":"de werkstraf van twintig uur tot ten hoogste honderdtwintig uur;"},{"id":"e18","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e5cdd8b34dc2904f7a1e8667","quote":"de probatiestraf van zes maanden tot ten hoogste twaalf maanden;"},{"id":"e19","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e5cdd8b34dc2904f7a1e8667","quote":"de verbeurdverklaring, met inbegrip van de verruimde verbeurdverklaring;"},{"id":"e20","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-09892c27c0214f81e12315f4","quote":"de geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel;"},{"id":"e21","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-09892c27c0214f81e12315f4","quote":"de veroordeling bij schuldigverklaring."},{"id":"e22","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-528951bb091f0dbc9c5cedba","quote":"Afdeling 4. Op rechtspersonen toepasselijke straffen"},{"id":"e23","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-257c8a997bf1e58b58c4c415","quote":"De straf van niveau 1 bestaat uit een van de volgende straffen:"},{"id":"e24","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-257c8a997bf1e58b58c4c415","quote":"de dienstverleningsstraf ten gunste van de gemeenschap, geraamd op een bedrag van 200 euro tot ten hoogste 20.000 euro;"},{"id":"e25","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-257c8a997bf1e58b58c4c415","quote":"het verbod om een activiteit die deel uitmaakt van het voorwerp uit te oefenen voor een periode van een jaar tot ten hoogste tien jaar;"},{"id":"e26","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-91ad39c1d294233194014d48","quote":"de sluiting van de inrichting;"},{"id":"e27","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e28","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"krachtens het Strafwetboek en de bijzondere, zelfs van na deze wet daterende wetten en reglementen, wordt met [3 2,5 opdecimes]3 verhoogd"},{"id":"e29","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"(3)<W 2026-03-16/16, art. 2, 012; Inwerkingtreding : 01-09-2026>"},{"id":"e30","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-12fe0c0cad775cd933962218","quote":"reglementen verhoogd met 2,5 opdecimes, zonder dat"},{"id":"e31","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-12fe0c0cad775cd933962218","quote":"ficiënt van 2,5, waardoor de bedragen met 1,25 worden"},{"id":"e32","sourceId":"privacy-act-2018","passageId":"p-38c8001bb3cd3598110bed43","quote":"Deze wet is van toepassing op elke geheel of gedeeltelijk geautomatiseerde verwerking van persoonsgegevens, alsmede op elke niet-geautomatiseerde verwerking van persoonsgegevens die in een bestand zijn opgenomen of die bestemd zijn om daarin te worden opgenomen."},{"id":"e33","sourceId":"privacy-act-2018","passageId":"p-8b8065743395230c54491edd","quote":"Deze wet is van toepassing op de verwerking van persoonsgegevens in het kader van de activiteiten van een vestiging van een verwerkingsverantwoordelijke of een verwerker op het Belgische grondgebied, ongeacht of de verwerking al dan niet op het Belgische grondgebied plaatsvindt."},{"id":"e34","sourceId":"privacy-act-2018","passageId":"p-8b8065743395230c54491edd","quote":"In afwijking van paragraaf 1, wanneer de verwerkingsverantwoordelijke gevestigd is in een lidstaat van de Europese Unie en beroep doet op een verwerker met vestiging op het Belgische grondgebied is het recht van de lidstaat in kwestie van toepassing op de verwerker voor zover de verwerking plaatsvindt op het grondgebied van deze lidstaat."},{"id":"e35","sourceId":"privacy-act-2018","passageId":"p-0fd19d3cf5c7873aa86d6461","quote":"Bij gebrek aan een mededeling vanwege de procureur des Konings binnen twee maanden, kunnen de feiten enkel nog administratiefrechtelijk worden bestraft."}],"actor":{"text":"The controller or processor, its appointee or agent, and the competent authority, as referred to in titles 1 and 2 of the Act.","evidenceIds":["e1"]},"action":{"text":"Is punishable with a level-1 penalty, the fine being at most EUR 120,000, when: (9°) the certification referred to in art. 42 GDPR is claimed or data-protection certification seals are publicly used although not issued by an accredited entity or after their validity has expired; (10°) the certification was obtained on false or incorrect documents; (11°) tasks are performed as a certification body without accreditation by the competent national accreditation body; (12°) the certification body does not meet the principles and tasks of arts. 42 and 43 GDPR; (13°) the tasks of the body referred to in art. 41 GDPR (code-of-conduct monitoring) are performed without accreditation by the competent supervisory authority; (14°) the accredited art. 41 body has not taken appropriate action in case of an infringement of the code of conduct under art. 41.4 GDPR.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"conditions":[{"text":"Scope: the Act applies to wholly or partly automated processing of personal data and to non-automated processing of data in or intended for a filing system (art. 2), carried out in the context of the activities of an establishment of a controller or processor on Belgian territory, wherever the processing takes place (art. 4, § 1); arts. 4, §§ 2 and 4 extend it to certain controllers and processors established elsewhere. The actors are those 'as referred to in titles 1 and 2' of the Act.","evidenceIds":["e32","e33","e1"]},{"text":"For a natural person, a level-1 penalty under art. 36 of the Criminal Code of 29 February 2024 is one of: a fine (EUR 200 to 20,000 in the Code; here at most EUR 120,000 by derogation), a work penalty of 20 to 120 hours, a probation penalty of six to twelve months, confiscation including extended confiscation, a pecuniary penalty set on the expected or obtained benefit, or a conviction by declaration of guilt.","evidenceIds":["e14","e15","e16","e17","e18","e19","e20","e21"]},{"text":"For a legal person, a level-1 penalty under art. 38 of that Code is one of: a fine (same derogation), a community-service penalty valued at EUR 200 to 20,000, a probation penalty of six to twelve months, a ban of one to ten years on an activity that is part of its purpose, confiscation, a pecuniary penalty set on the benefit, closure of the establishment, or a conviction by declaration of guilt.","evidenceIds":["e22","e23","e24","e25","e26"]}],"exceptions":[{"text":"Art. 4, § 3: where the controller is established in another EU Member State and uses a processor established in Belgium, the law of that Member State applies to the processor insofar as the processing takes place on that Member State's territory.","evidenceIds":["e34"]},{"text":"Art. 229, § 2 (procedure, not a defence): without a protocol between the supervisory authority and the Board of Prosecutors-General, if the public prosecutor does not inform the supervisory authority within two months of receiving the original official report that an investigation or prosecution has started, the facts can only be punished administratively.","evidenceIds":["e35"]}],"timing":[{"text":"The level-1 penalty wording of the introductory sentence is in force since 1 September 2026: art. 194 of the Act of 30 March 2026 replaced the earlier fine of EUR 250 to 15,000, and under art. 260 of that Act it enters into force on the date the Acts of 29 February 2024 introducing Books I and II of the Criminal Code enter into force, which is 1 September 2026.","evidenceIds":["e9","e10","e11","e27"]},{"text":"Transitional rule: under art. 2 of the Criminal Code no heavier principal or accessory penalty may be imposed than the law provided when the offence was committed, and where the criminal law changes after the offence the provisions most favourable to the offender apply; for acts committed before 1 September 2026 the court therefore compares the old fine of EUR 250 to 15,000 with the level-1 penalty.","evidenceIds":["e12","e13","e10"]}],"quantities":[{"text":"Fine of at most EUR 120,000 (level-1 penalty, by derogation from arts. 36 and 38 of the Criminal Code).","evidenceIds":["e1"]},{"text":"The maximum of the fine is a nominal amount: under art. 1 of the Act of 5 March 1952, in its wording in force from 1 September 2026, criminal fines pronounced under the Criminal Code and special laws are increased by 2.5 'opdecimes'; according to the explanatory memorandum of the amending bill (parliamentary document, not law) this multiplies the amounts by 1.25.","evidenceIds":["e28","e29","e30","e31"]}],"limitations":["Research package rq-4e1bd6971fdfd5ff6168c979a0d5a72a (p-d69a791731925672e87d4297).","Archived Justel consolidated text of the Act of 30 July 2018 on the protection of natural persons with regard to the processing of personal data (privacy-act-2018, LEGISLATION; Justel header: published 5 September 2018, text updated to 2 April 2026). Regulation (EU) 2016/679 (GDPR), to which the article refers, was not read for this proposition. The extraction replaces some characters (degree and section signs, some accented letters) with placeholders, so some quotes stop or restart at them.","9 December 2026 readings carried over from lk-15b54cc4-97b4-4570-ace1-be833d1d4b97: arts. 36 and 38 of the Criminal Code of 29 February 2024 and art. 194 of the Act of 30 March 2026 were read. Art. 222 derogates from arts. 36 and 38 only for the maximum of the fine; that the Code's minimum of EUR 200 remains is a reading, not a quoted rule. Accessory penalties (art. 37 of the Code, and art. 225 of the Privacy Act as amended by art. 197 of the Act of 30 March 2026) are not set out. Multiplied by the memorandum's factor 1.25, the maximum of EUR 120,000 gives EUR 150,000 (arithmetic on a parliamentary document, not an amount stated in law). The memorandum gives 8 April 2026 as the Criminal Code's entry into force; the archived consolidated texts give 1 September 2026, the date used here.","Art. 228 (civil liability of the controller, processor or Belgian representative for fines imposed on its appointee or agent) is a separate rule, recorded in lk-24e86abd-861b-4ed4-b4f8-92a4a215a809. Art. 223 (heavier offences by title 1 controllers) and arts. 226 and 227 are other offences not covered here. Not legal advice; whether a particular Flie feature meets the GDPR and this Act is for the company as controller and its advisor to assess.","LR5 improvement 2026-12-16: split from the compound record lk-15b54cc4-97b4-4570-ace1-be833d1d4b97, which two blind Opus initial reviews (run-lr5-opus-w7-a650-a and -b, package lp-a6502b1843bbdf9046e4a1be) found bundled the art. 228 civil-liability rule and the certification and monitoring-body offences with the art. 222 offences of controllers and processors. This record states art. 222, 9° to 14° (certification and code-of-conduct monitoring); points 1° to 8° are in lk-b2ac3a58-c9d8-4c3a-aaf0-902e63d1e932. Points 11° to 14° describe conduct typical of certification or monitoring bodies, while the introductory sentence names controllers, processors, their appointees or agents and competent authorities as the punishable persons; how a body that is neither is caught was not researched and stays unknown. Relevance to a construction employer is limited to points 9° and 10° (claiming or obtaining GDPR certification). Quotations re-checked against the archived text.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-15b54cc4-97b4-4570-ace1-be833d1d4b97","evidenceIds":["e1"],"note":"Atomic successor: art. 222, 9° to 14° (certification and code-of-conduct monitoring offences) with the level-1 penalty."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e27","e9","e29"],"note":"The penalty levels in this record follow the new Criminal Code and the surcharges amended with it, both in force on 1 September 2026 (introductory Act to Book I, as amended). The underlying duties and offences are older. Earlier facts were punished under earlier penalty rules, which this date does not cover."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1cc2ef67-b729-4ef5-bb0e-8c14b1de7d2c

- inputSha256: `b9636bfbdb500acb7a056a9586fbea344069ea9dc08441cd67062a5457fbaa04`
- dependencyDigests: `{}`
- passages: privacy-act-2018/p-f2ef6d307d1a8e4e246cb8ea (context), privacy-act-2018/p-8b8065743395230c54491edd (cited), privacy-act-2018/p-b5d98621ecd749c2b646b1b0 (context), privacy-act-2018/p-2c33957463b21d68817f9934 (context), privacy-act-2018/p-38c8001bb3cd3598110bed43 (cited), privacy-act-2018/p-4e45a3f582a2fc1f704de13e (context), privacy-act-2018/p-b3881941a63e92065c607bb6 (cited), privacy-act-2018/p-b904f9a5f8332dbb9aac4477 (context), privacy-act-2018/p-f73dce51b5e949546d38e9d3 (context), privacy-act-2018/p-21289a5bc73c89b6f3c174b0 (cited), privacy-act-2018/p-63bb77713923fcf94ea31bbd (context), gdpr-2016-679/p-58edb8cc9e1eb49eb93b1fc9 (context), gdpr-2016-679/p-9ba7370fc5b43a7d6df58b54 (cited), gdpr-2016-679/p-65ca0541b970c8dbca0145be (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1cc2ef67-b729-4ef5-bb0e-8c14b1de7d2c","kind":"definition","title":"Belgian Privacy Act applies to processing in the context of an establishment of a controller or processor in Belgium, wherever the processing takes place (Privacy Act art. 4)","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"privacy-act-2018","passageId":"p-8b8065743395230c54491edd","quote":"Deze wet is van toepassing op de verwerking van persoonsgegevens in het kader van de activiteiten van een vestiging van een verwerkingsverantwoordelijke of een verwerker op het Belgische grondgebied, ongeacht of de verwerking al dan niet op het Belgische grondgebied plaatsvindt."},{"id":"e2","sourceId":"privacy-act-2018","passageId":"p-8b8065743395230c54491edd","quote":"door een niet in de Europese Unie gevestigde verwerkingsverantwoordelijke of verwerker, wanneer de verwerking verband houdt met :"},{"id":"e3","sourceId":"privacy-act-2018","passageId":"p-8b8065743395230c54491edd","quote":"is het recht van de lidstaat in kwestie van toepassing op de verwerker voor zover de verwerking plaatsvindt op het grondgebied van deze lidstaat."},{"id":"e4","sourceId":"privacy-act-2018","passageId":"p-38c8001bb3cd3598110bed43","quote":"Deze wet is van toepassing op elke geheel of gedeeltelijk geautomatiseerde verwerking van persoonsgegevens"},{"id":"e5","sourceId":"privacy-act-2018","passageId":"p-b3881941a63e92065c607bb6","quote":"Deze wet treedt in werking de dag waarop ze in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e6","sourceId":"privacy-act-2018","passageId":"p-21289a5bc73c89b6f3c174b0","quote":"Publicatie: 5 september 2018"},{"id":"e7","sourceId":"privacy-act-2018","passageId":"p-8b8065743395230c54491edd","quote":"het aanbieden van goederen of diensten aan deze betrokkenen op het Belgische grondgebied, ongeacht of een betaling door de betrokkenen is vereist; of"},{"id":"e8","sourceId":"privacy-act-2018","passageId":"p-8b8065743395230c54491edd","quote":"het monitoren van het gedrag van deze personen, voor zover dit gedrag op het Belgische grondgebied plaatsvindt."},{"id":"e9","sourceId":"privacy-act-2018","passageId":"p-b3881941a63e92065c607bb6","quote":"In afwijking van het eerste lid treedt artikel 20 in werking op de eerste dag van de maand die volgt op het verstrijken van een termijn van zes maanden die ingaat de dag na de bekendmaking van deze wet in het Belgisch Staatsblad."},{"id":"e10","sourceId":"privacy-act-2018","passageId":"p-21289a5bc73c89b6f3c174b0","quote":"1 april 2019 (Art.20)"},{"id":"e11","sourceId":"gdpr-2016-679","passageId":"p-9ba7370fc5b43a7d6df58b54","quote":"in het kader van de activiteiten van een vestiging van een verwerkingsverantwoordelijke of een verwerker in de Unie, ongeacht of de verwerking in de Unie al dan niet plaatsvindt."}],"actor":{"text":"A controller or processor with an establishment in Belgium, or a non-EU controller or processor that offers goods or services to, or monitors the behaviour of, data subjects in Belgium.","evidenceIds":["e1","e2","e7","e8"]},"action":{"text":"Is subject to this Act for the processing of personal data in the context of the activities of its Belgian establishment, whether or not the processing takes place in Belgium (§ 1); a controller or processor not established in the EU is subject to it for processing data of data subjects who are in Belgium, where the processing relates to offering them goods or services in Belgium, whether or not paid, or to monitoring their behaviour in Belgium (§ 2).","evidenceIds":["e1","e2","e7","e8"]},"conditions":[{"text":"The Act covers wholly or partly automated processing, and non-automated processing of data in or intended for a filing system (art. 2).","evidenceIds":["e4"]},{"text":"Art. 3(1) GDPR uses the same criterion: the Regulation applies to processing in the context of the activities of an establishment in the Union, regardless of whether the processing takes place in the Union.","evidenceIds":["e11"]}],"exceptions":[{"text":"Where the controller is established in another EU Member State and uses a processor established in Belgium, that Member State's law applies to the processor insofar as the processing takes place in that Member State.","evidenceIds":["e3"]}],"timing":[{"text":"The Act entered into force on its publication in the Belgian Official Gazette on 5 September 2018 (art. 281), except art. 20, which entered into force on the first day of the month following six months after publication (1 April 2019 according to the Justel header).","evidenceIds":["e5","e6","e9","e10"]}],"limitations":["Research package rq-d8e848a2b5a78f5531fae854da8b8d30 (p-8b8065743395230c54491edd, p-21289a5bc73c89b6f3c174b0). Art. 2 (p-38c8001bb3cd3598110bed43) lies outside the batch and is cited as context; art. 281 (p-b3881941a63e92065c607bb6) is in package rq-4e1bd6971fdfd5ff6168c979a0d5a72a.","Archived Justel consolidated text of the Act of 30 July 2018 on the protection of natural persons with regard to the processing of personal data (privacy-act-2018, LEGISLATION; Justel header: published 5 September 2018, text updated to 2 April 2026). Regulation (EU) 2016/679 (GDPR), to which the Act refers, was not read for this proposition. The extraction replaces some characters with placeholders.","9 December 2026 follow-up: art. 3 GDPR (gdpr-2016-679) was read and is quoted. A Belgian construction company that runs Flie in its own cloud account is the controller, and the place where the cloud provider stores or processes the data does not take the processing outside the GDPR or this Act. Storage outside the European Economic Area is a transfer under chapter V GDPR (arts. 44 to 49), which was not analysed here. Not legal advice. Whether a particular Flie feature meets the GDPR and this Act is for the company as controller and its advisor to assess.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-09-05","evidenceIds":["e5","e6"],"note":"Article 281 of the Privacy Act of 30 July 2018 puts the Act into force on the day of its publication, 5 September 2018. The archived articles relied on carry no later amendment note for the rule stated. Article 20 of that Act applies only from 1 April 2019."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-24e86abd-861b-4ed4-b4f8-92a4a215a809

- inputSha256: `bc9feafea40a5f39adf86430bcc3ab71f0c1db0424c09ef718c23ac36adbebd1`
- dependencyDigests: `{}`
- passages: privacy-act-2018/p-456c2508f3baa14cee73b860 (context), privacy-act-2018/p-75e7efc2c2d3fd690d8bd905 (cited), privacy-act-2018/p-0fd19d3cf5c7873aa86d6461 (context), privacy-act-2018/p-4e45a3f582a2fc1f704de13e (context), privacy-act-2018/p-b3881941a63e92065c607bb6 (cited), privacy-act-2018/p-b904f9a5f8332dbb9aac4477 (context), privacy-act-2018/p-2c33957463b21d68817f9934 (context), privacy-act-2018/p-38c8001bb3cd3598110bed43 (cited), privacy-act-2018/p-f2ef6d307d1a8e4e246cb8ea (context), privacy-act-2018/p-8b8065743395230c54491edd (cited), privacy-act-2018/p-b5d98621ecd749c2b646b1b0 (context), privacy-act-2018/p-f73dce51b5e949546d38e9d3 (context), privacy-act-2018/p-21289a5bc73c89b6f3c174b0 (cited), privacy-act-2018/p-63bb77713923fcf94ea31bbd (context)

```json
{"schemaVersion":"1.2.0","id":"lk-24e86abd-861b-4ed4-b4f8-92a4a215a809","kind":"financial","title":"Controller, processor or its representative in Belgium is civilly liable for paying the criminal fines to which its appointee or agent is sentenced (Privacy Act art. 228)","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"privacy-act-2018","passageId":"p-75e7efc2c2d3fd690d8bd905","quote":"Onverminderd bijzondere bepalingen,"},{"id":"e2","sourceId":"privacy-act-2018","passageId":"p-75e7efc2c2d3fd690d8bd905","quote":"is de verwerkingsverantwoordelijke, de verwerker, of zijn vertegenwoordiger in Belgi"},{"id":"e3","sourceId":"privacy-act-2018","passageId":"p-75e7efc2c2d3fd690d8bd905","quote":"burgerrechtelijk aansprakelijk voor de betaling van de boeten waartoe zijn aangestelde of gemachtigde is veroordeeld."},{"id":"e4","sourceId":"privacy-act-2018","passageId":"p-b3881941a63e92065c607bb6","quote":"Deze wet treedt in werking de dag waarop ze in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e5","sourceId":"privacy-act-2018","passageId":"p-38c8001bb3cd3598110bed43","quote":"Deze wet is van toepassing op elke geheel of gedeeltelijk geautomatiseerde verwerking van persoonsgegevens, alsmede op elke niet-geautomatiseerde verwerking van persoonsgegevens die in een bestand zijn opgenomen of die bestemd zijn om daarin te worden opgenomen."},{"id":"e6","sourceId":"privacy-act-2018","passageId":"p-8b8065743395230c54491edd","quote":"Deze wet is van toepassing op de verwerking van persoonsgegevens in het kader van de activiteiten van een vestiging van een verwerkingsverantwoordelijke of een verwerker op het Belgische grondgebied, ongeacht of de verwerking al dan niet op het Belgische grondgebied plaatsvindt."},{"id":"e7","sourceId":"privacy-act-2018","passageId":"p-8b8065743395230c54491edd","quote":"In afwijking van paragraaf 1, wanneer de verwerkingsverantwoordelijke gevestigd is in een lidstaat van de Europese Unie en beroep doet op een verwerker met vestiging op het Belgische grondgebied is het recht van de lidstaat in kwestie van toepassing op de verwerker voor zover de verwerking plaatsvindt op het grondgebied van deze lidstaat."},{"id":"e8","sourceId":"privacy-act-2018","passageId":"p-21289a5bc73c89b6f3c174b0","quote":"Publicatie: 5 september 2018"}],"actor":{"text":"The controller, the processor, or its representative in Belgium.","evidenceIds":["e2"]},"action":{"text":"Is civilly liable for the payment of the fines to which its appointee or agent has been sentenced, without prejudice to special provisions.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Scope: the Act applies to wholly or partly automated processing of personal data and to non-automated processing of data in or intended for a filing system (art. 2), carried out in the context of the activities of an establishment of a controller or processor on Belgian territory, wherever the processing takes place (art. 4, § 1).","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"Special provisions take precedence ('onverminderd bijzondere bepalingen'); which special provisions exist was not researched.","evidenceIds":["e1"]},{"text":"Art. 4, § 3: where the controller is established in another EU Member State and uses a processor established in Belgium, the law of that Member State applies to the processor insofar as the processing takes place on that Member State's territory.","evidenceIds":["e7"]}],"timing":[{"text":"The Act entered into force on the day of its publication in the Belgian Official Gazette (art. 281); the Justel header gives 5 September 2018. Art. 228 was not amended by the Act of 30 March 2026.","evidenceIds":["e4"]}],"limitations":["Research package rq-4e1bd6971fdfd5ff6168c979a0d5a72a, where art. 228 (p-75e7efc2c2d3fd690d8bd905) was read as context of art. 222.","Archived Justel consolidated text of the Act of 30 July 2018 on the protection of natural persons with regard to the processing of personal data (privacy-act-2018, LEGISLATION; Justel header: published 5 September 2018, text updated to 2 April 2026). Regulation (EU) 2016/679 (GDPR), to which the article refers, was not read for this proposition. The extraction replaces some characters (degree and section signs, some accented letters) with placeholders, so some quotes stop or restart at them.","The article speaks of fines ('boeten') to which the appointee or agent 'is veroordeeld' (sentenced), placed in chapter II (criminal sanctions) of title 6; whether it also covers administrative fines of the supervisory authority was not researched. It is not limited by its wording to art. 222; it applies to fines under the criminal provisions of the chapter (arts. 222 to 227), as read here. Whether the level-1 penalties other than a fine (arts. 36 and 38 of the Criminal Code) are covered is not stated and stays unknown.","Relevance to Flie: a construction company as employer and controller may be civilly liable for fines imposed on its employees or agents who commit the chapter's offences; not legal advice.","LR5 improvement 2026-12-16: split from the compound record lk-15b54cc4-97b4-4570-ace1-be833d1d4b97, which two blind Opus initial reviews (run-lr5-opus-w7-a650-a and -b, package lp-a6502b1843bbdf9046e4a1be) found filed art. 228 as a 'quantity' of the art. 222 offence although it is a separate rule with its own actor and consequence. Quotations re-checked against the archived text.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-15b54cc4-97b4-4570-ace1-be833d1d4b97","evidenceIds":["e1"],"note":"Atomic successor: art. 228 (civil liability for fines of the appointee or agent), formerly a quantity of the original."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-09-05","evidenceIds":["e4","e8"],"note":"Article 281 of the Privacy Act of 30 July 2018 puts the Act into force on the day of its publication, 5 September 2018. The archived articles relied on carry no later amendment note for the rule stated."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-261a2229-2819-4343-94b3-bc999ebed9bf

- inputSha256: `4aa15356f59ebbbb720139e09756d174c554456f0cc966f7d1f5f3f679c9b77b`
- dependencyDigests: `{}`
- passages: privacy-act-2018/p-8af5fcf072f205e6471c4881 (context), privacy-act-2018/p-8650e1c11ffef2a0988c8030 (cited), privacy-act-2018/p-c77561df9e8dbb9df174fc9b (context), electronic-communications-act-2005/p-ea91fb1a75fe0a67db7db224 (context), electronic-communications-act-2005/p-278c76ee917729c1d28103b5 (cited), electronic-communications-act-2005/p-83c2e80f10b2b8c31ecb15eb (context), electronic-communications-act-2005/p-e8f80ca0d4c02582729f6615 (context), electronic-communications-act-2005/p-19f322489ffd5efb1cd2e14d (cited), electronic-communications-act-2005/p-a138bb0ee3335f89e79de516 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-261a2229-2819-4343-94b3-bc999ebed9bf","kind":"obligation","title":"Storing or reading information on a user's terminal equipment requires clear information and consent, except where strictly necessary to provide a service the user explicitly requested (Privacy Act art. 10/2)","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd"],"evidence":[{"id":"e1","sourceId":"privacy-act-2018","passageId":"p-8650e1c11ffef2a0988c8030","quote":"is de opslag van informatie of het verkrijgen van toegang tot informatie die reeds is opgeslagen in de eindapparatuur van een abonnee of een gebruiker slechts toegestaan op voorwaarde dat:"},{"id":"e2","sourceId":"privacy-act-2018","passageId":"p-8650e1c11ffef2a0988c8030","quote":"duidelijke en precieze informatie krijgt over de doeleinden van de verwerking en zijn rechten op basis van de Verordening en van deze wet;"},{"id":"e3","sourceId":"privacy-act-2018","passageId":"p-8650e1c11ffef2a0988c8030","quote":"de abonnee of eindgebruiker zijn toestemming heeft gegeven na ingelicht te zijn overeenkomstig de bepaling onder 1"},{"id":"e4","sourceId":"privacy-act-2018","passageId":"p-8650e1c11ffef2a0988c8030","quote":"Het eerste lid is niet van toepassing voor de technische opslag van informatie of de toegang tot informatie opgeslagen in de eindapparatuur van een abonnee of een eindgebruiker met als uitsluitend doel de verzending van een communicatie via een elektronische-communicatienetwerk uit te voeren of een uitdrukkelijk door de abonnee of eindgebruiker gevraagde dienst te leveren wanneer dit hiervoor strikt noodzakelijk is."},{"id":"e5","sourceId":"privacy-act-2018","passageId":"p-8650e1c11ffef2a0988c8030","quote":"(1)<Ingevoegd bij W 2021-12-21/05, art. 256, 003; Inwerkingtreding : 10-01-2022>"},{"id":"e6","sourceId":"electronic-communications-act-2005","passageId":"p-278c76ee917729c1d28103b5","quote":"<Opgeheven bij W 2021-12-21/05, art. 173, 032; Inwerkingtreding : 10-01-2022>"},{"id":"e7","sourceId":"electronic-communications-act-2005","passageId":"p-19f322489ffd5efb1cd2e14d","quote":"wanneer de wet het stellen van de bedoelde handelingen toestaat of oplegt;"},{"id":"e8","sourceId":"privacy-act-2018","passageId":"p-8650e1c11ffef2a0988c8030","quote":"en onverminderd de toepassing van de Verordening en deze wet is de opslag van informatie of het verkrijgen van toegang tot informatie die reeds is opgeslagen in de eindapparatuur van een abonnee of een gebruiker slechts toegestaan op voorwaarde dat:"}],"actor":{"text":"Anyone who stores information, or gains access to information already stored, in the terminal equipment of a subscriber or user.","evidenceIds":["e1"]},"action":{"text":"Does so only after the subscriber or user has received clear and precise information on the purposes and their rights and has then given consent.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The article applies art. 125, § 1, 1° of the Electronic Communications Act of 13 June 2005, under which the ban of art. 124 of that Act does not apply where the law allows or requires the acts concerned; it applies without prejudice to the GDPR.","evidenceIds":["e8","e7"]}],"exceptions":[{"text":"Not required for technical storage or access whose sole purpose is to transmit a communication over an electronic communications network, or that is strictly necessary to provide a service the subscriber or user explicitly requested.","evidenceIds":["e4"]}],"timing":[{"text":"Inserted by the Act of 21 December 2021, in force 10 January 2022.","evidenceIds":["e5"]},{"text":"The former rule on terminal-equipment storage, art. 129 of the Electronic Communications Act, was repealed by the same Act of 21 December 2021 with effect from 10 January 2022, the day art. 10/2 entered into force.","evidenceIds":["e6"]}],"limitations":["Research package rq-d8e848a2b5a78f5531fae854da8b8d30 (p-8650e1c11ffef2a0988c8030).","Archived Justel consolidated text of the Act of 30 July 2018 on the protection of natural persons with regard to the processing of personal data (privacy-act-2018, LEGISLATION; Justel header: published 5 September 2018, text updated to 2 April 2026). Regulation (EU) 2016/679 (GDPR), to which the Act refers, was not read for this proposition. The extraction replaces some characters with placeholders.","9 December 2026 follow-up: arts. 125 and 129 of the Electronic Communications Act of 13 June 2005 (electronic-communications-act-2005) were read: art. 129 was repealed on 10 January 2022 and art. 125, § 1, 1° is the permission clause this article applies. Art. 124 of that Act (the ban itself) was not quoted here. For Flie: the offline store, session cookie and service worker cache on a worker's phone are presumably 'strictly necessary' for the requested service, but that assessment, and the status of a company-owned device, are not settled by any saved text. Analytics or tracking storage would need consent. Not legal advice. Whether a particular Flie feature meets the GDPR and this Act is for the company as controller and its advisor to assess.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-01-10","evidenceIds":["e5","e6"],"note":"Article 10/2 of the Privacy Act of 30 July 2018 was inserted, and article 129 of the Electronic Communications Act of 13 June 2005 repealed, with effect from 10 January 2022. A comparable rule applied before under article 129."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-2385c5aab363991831f34174 (context by lk-ee277b34-ed2f-4c56-828c-d849b35ccbb6)

```text
Art. 20. § 1. Producten voor professioneel gebruik worden uitsluitend gebruikt door professionele gebruikers.
§ 2. Onverminderd de bepalingen van het koninklijk besluit van 3 mei 1999 betreffende de bescherming van jongeren op het werk en van het koninklijk besluit van 21 september 2004 betreffende de bescherming van stagiairs wordt een afwijking van paragraaf 1 toegestaan aan jongeren op het werk, zoals gedefinieerd in het voornoemde besluit van 3 mei 1999, en stagiairs, zoals gedefinieerd in het voornoemde besluit van 21 september 2004.
§ 3. Professionele gebruikers beschikken, voor wat betreft producten voor professioneel gebruik, over een fytolicentie " Assistent professioneel gebruik ", " Professioneel gebruik " of " Distributie/Voorlichting ".
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-86d12103bc62f336a7f13c58 (cited by lk-ee277b34-ed2f-4c56-828c-d849b35ccbb6)

```text
Art. 21.§ 1. Houders van een fytolicentie " Assistent professioneel gebruik " gebruiken producten voor professioneel gebruik uitsluitend onder het gezag van een houder van een fytolicentie " Professioneel gebruik " of " Distributie/Voorlichting ".
[1 De houder van de fytolicentie " Professioneel gebruik " of " Distributie/Voorlichting " maakt een verklaring in tweevoud op naar het model in bijlage 2 of legt in een ander document naar keuze de gezagsrelatie uit het eerste lid vast. Deze verklaring of dit document wordt gedagtekend en ondertekend door beide partijen en het origineel wordt aan de houder van de fytolicentie " Assistent professioneel gebruik " overhandigd. Op vraag van de ambtenaar die belast is met de controle op de toepassing van de bepalingen van dit besluit dient elke partij deze verklaring of dit document te kunnen voorleggen.]1
§ 2. Onverminderd paragraaf 1 is in de landbouw- en tuinbouwsector het gebruik van producten voor professioneel gebruik door een houder van een fytolicentie " Assistent professioneel gebruik " uitsluitend toegestaan indien de voornoemde persoon de producten voor professioneel gebruik gebruikt onder het gezag van een houder van een fytolicentie " Professioneel gebruik " of " Distributie/Voorlichting " die zelf het te behandelen perceel of teelt beheert.
§ 3. Maximaal tien houders van een fytolicentie " Assistent professioneel gebruik " gebruiken producten voor professioneel gebruik onder het gezag van eenzelfde houder van een fytolicentie " Professioneel gebruik " of " Distributie/Voorlichting ".
----------
(1)<KB 2019-02-27/20, art. 7, 002; Inwerkingtreding : 15-04-2019>
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-138507b0152a03c63b2b6479 (context by lk-ee277b34-ed2f-4c56-828c-d849b35ccbb6)

```text
Art. 22.In afwijking van artikel 20, § 3, beschikken professionele gebruikers van producten voor professioneel gebruik waarvan op de [1 erkennings-, toelatings- of vergunningsakte]1 wordt vermeld dat gebruik uitsluitend is voorbehouden voor houders van een fytolicentie " Specifiek professioneel gebruik ", over een fytolicentie " Specifiek professioneel gebruik ".
----------
(1)<KB 2019-02-27/20, art. 16, 002; Inwerkingtreding : 15-04-2019>
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-f49c1344034bc5e67204fb94 (context by lk-ee277b34-ed2f-4c56-828c-d849b35ccbb6)

```text
Art. 56. § 1. Gedurende de overgangsperiode worden de natuurlijke personen die in het kader van hun beroepsactiviteit beschikken over minimum twee jaar erkende ervaring in verband met het gebruik van bestrijdingsmiddelen voor landbouwkundig gebruik behorend tot klasse A of B, of bestrijdingsmiddelen voor landbouwkundig gebruik erkend voor professioneel gebruik, in toepassing van het koninklijk besluit van 28 februari 1994 betreffende het bewaren, het op de markt brengen en het gebruiken van bestrijdingsmiddelen voor landbouwkundig gebruik, beschouwd als te voldoen aan artikel 34, § 3, bij aanvraag van een fytolicentie " Assistent professioneel gebruik " of " Professioneel gebruik ".
§ 2. Gedurende de overgangsperiode worden de natuurlijke personen die beschikken over een geschikt en overeenkomstig het koninklijk besluit van 14 november 2003 betreffende autocontrole, meldingsplicht en traceerbaarheid in de voedselketen gevalideerd autocontrolesysteem, beschouwd als te voldoen aan artikel 34, § 3, bij aanvraag van een fytolicentie " Assistent professioneel gebruik " of " Professioneel gebruik ".
§ 3. Een aanvraag tot een toekenning van een fytolicentie " Assistent professioneel gebruik " gebeurt door de in artikel 21, § 1, bedoelde houder van een fytolicentie " Professioneel gebruik " of " Distributie/Voorlichting ".
HOOFDSTUK 10. - Slotbepalingen
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-29e2627cbdd6553b8d565e67 (cited by lk-ee277b34-ed2f-4c56-828c-d849b35ccbb6)

```text
Art. 57. De artikelen 12 tot en met 30, de artikelen 40 tot en met 44, en de artikelen 46 en 47 treden in werking op 25 november 2015.
```

### plant-protection-sustainable-use-royal-decree-2013-03-19 p-c5c90a63552db5ca5d966da3 (context by lk-ee277b34-ed2f-4c56-828c-d849b35ccbb6)

```text
Art. 58. De ministers kunnen de bijlagen bij dit besluit aanvullen en wijzigen om ze gelijkvormig te maken met de akten van de instellingen van de Europese Unie.
```

### posting-act-2002 p-f924bced091e0bb5ced1ae54 (context by lk-175f2381-4d2d-44c3-bfbb-f28f9cb275d0, lk-4379f71f-e9ac-48b2-8891-ba967d28b672, lk-7959c139-ace3-49e7-80ce-75cb6fb02493, lk-82acd996-f8be-4a10-b711-21845e15ffd7, lk-e56f5c10-0c3e-4d98-a20a-7ef9216274dc, lk-f1f226f5-a439-4f10-b627-c92282795953, lk-fe56d224-9c82-4034-9e5a-9aed969ae833)

```text
Art. 3.§ 1. Deze wet is van toepassing op de werkgevers en op de [1 gedetacheerde]1 werknemers.
§ 2. De Koning kan de toepassing van deze wet geheel of gedeeltelijk uitbreiden tot andere personen die arbeidsprestaties verrichten onder het gezag van een ander persoon.
----------
(1)<W 2020-06-12/05, art. 11, 005; Inwerkingtreding : 30-07-2020>
```

### posting-act-2002 p-d82efe54064af5d9954df742 (cited by lk-175f2381-4d2d-44c3-bfbb-f28f9cb275d0, lk-4379f71f-e9ac-48b2-8891-ba967d28b672, lk-7959c139-ace3-49e7-80ce-75cb6fb02493, lk-e56f5c10-0c3e-4d98-a20a-7ef9216274dc, lk-f1f226f5-a439-4f10-b627-c92282795953, lk-fe56d224-9c82-4034-9e5a-9aed969ae833)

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

### posting-act-2002 p-0dce7d590b38522112e11886 (context by lk-175f2381-4d2d-44c3-bfbb-f28f9cb275d0, lk-4379f71f-e9ac-48b2-8891-ba967d28b672, lk-7959c139-ace3-49e7-80ce-75cb6fb02493, lk-e56f5c10-0c3e-4d98-a20a-7ef9216274dc, lk-f1f226f5-a439-4f10-b627-c92282795953, lk-fe56d224-9c82-4034-9e5a-9aed969ae833)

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

### posting-act-2002 p-f04b6fa963e2b9ea466e9cbf (context by lk-82acd996-f8be-4a10-b711-21845e15ffd7, lk-e56f5c10-0c3e-4d98-a20a-7ef9216274dc, lk-fe56d224-9c82-4034-9e5a-9aed969ae833)

```text
Art. 2.[1 Voor de toepassing van deze wet moet worden begrepen onder :
1° werknemers : de personen die, op basis van een overeenkomst, arbeidsprestaties verrichten tegen loon en onder het gezag van een andere persoon;
2° gedetacheerde werknemers : de personen bedoeld in de bepaling onder 1° die tijdelijk arbeidsprestaties verrichten in België en die, hetzij gewoonlijk werken op het grondgebied van één of meer andere landen dan België, hetzij zijn aangeworven in een ander land dan België.
Om te bepalen of deze personen tijdelijk arbeidsprestaties verrichten in België, moeten alle feitelijke elementen die hun werk en situatie kenmerken, worden onderzocht. Deze feitelijke elementen kunnen met name omvatten :
a) het werk dat voor een bepaalde periode wordt verricht in België;
b) de datum waarop de detachering begint;
c) de situatie voor de werknemer die wordt tewerkgesteld in België en die op die manier wordt gedetacheerd in een ander land dan die waar of van waaruit hij gewoonlijk zijn arbeid verricht in de zin van Verordening (EG) nr. 593/2008 (Rome I) en/of de wet van 14 juli 1987 houdende goedkeuring van het Verdrag inzake het recht dat van toepassing is op verbintenissen uit overeenkomst, van het Protocol en van twee Gemeenschappelijke Verklaringen, opgemaakt te Rome op 19 juni 1980;
d) het feit dat de werknemer die op die manier wordt tewerkgesteld in België, na de beëindiging van de werkzaamheden of de dienstverrichting waarvoor hij was gedetacheerd naar België, terugkeert of geacht wordt zijn activiteit te hernemen in het land van waaruit hij werd gedetacheerd;
e) de aard van de activiteiten;
f) de werkgever die de werknemer detacheert, zorgt voor het vervoer, de kost en inwoon of accommodatie of dat deze door hem wordt terugbetaald en waar dit het geval is, op welke wijze hierin is voorzien of op welke manier dit wordt terugbetaald;
g) alle eerdere tijdvakken waarin dezelfde of een andere gedetacheerde werknemer de betrokken werkzaamheden heeft verricht.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de lijst van feitelijke elementen bepaald in 2° aanvullen;
3° werkgevers : de natuurlijke personen of rechtspersonen die werknemers bedoeld in de bepaling onder 2° tewerkstellen en van wie de onderneming in een ander land dan België daadwerkelijk substantiële activiteiten verricht, namelijk activiteiten andere dan uitsluitend intern beheer of administratieve activiteiten.
Om vast te stellen of deze onderneming daadwerkelijk substantiële activiteiten verricht, wordt een algemene beoordeling uitgevoerd van alle feitelijke elementen die, gedurende een langere periode, kenmerkend zijn voor de activiteiten die deze onderneming verricht in de lidstaat waar zij is gevestigd en, zo nodig, in België. Deze elementen kunnen met name omvatten :
a) de plaats waar de onderneming haar statutaire zetel heeft en haar administratie wordt verricht, waar zij kantoren heeft, belastingen en socialezekerheidspremies betaalt, en waar zij, indien van toepassing, overeenkomstig het nationale recht een vergunning voor de uitoefening van een beroep heeft of is ingeschreven bij kamers van koophandel of beroepsorganisaties;
b) de plaats waar gedetacheerde werknemers worden aangeworven en van waaruit ze worden gedetacheerd;
c) het recht dat van toepassing is op de overeenkomsten van de onderneming met haar werknemers, enerzijds, en haar klanten, anderzijds;
d) de plaats waar de onderneming haar belangrijkste ondernemingsactiviteiten ontplooit en waar zij administratief personeel heeft;
e) het aantal uitgevoerde overeenkomsten en/of de grootte van de omzet in het land van vestiging, rekening houdend met onder andere de specifieke situatie van nieuwe ondernemingen en kleine en middelgrote ondernemingen.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de lijst van feitelijke elementen bepaald in 3° aanvullen.
```

### posting-act-2002 p-8a32ba4b89e327101300a253 (cited by lk-82acd996-f8be-4a10-b711-21845e15ffd7, lk-e56f5c10-0c3e-4d98-a20a-7ef9216274dc, lk-fe56d224-9c82-4034-9e5a-9aed969ae833)

```text
4° verbindingspersoon : natuurlijke persoon die wordt aangewezen door de werkgever om, voor rekening van deze laatste, het contact te verzekeren met de ambtenaren aangewezen door de Koning en met wie contact kan worden opgenomen door deze laatsten om elk document of advies te bezorgen of in ontvangst te nemen dat betrekking heeft op de tewerkstelling van de werknemers gedetacheerd in België zoals bijvoorbeeld de documenten bepaald bij of krachtens artikel 7/1, §§ 1 en 2, in artikel 6quinquies en 6sexies van het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten en in artikel 15bis, §§ 2 en 3, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers;]1
[2 5° [3 activiteiten in de sector van het wegvervoer : activiteiten van wegvervoer voor rekening van derden die onder de bevoegdheid vallen van :
- het Paritair Comité voor de petroleumnijverheid en -handel;
- het Paritair Comité voor het bouwbedrijf;
- het Paritair Comité voor de handel in brandstoffen;
- het Paritair Comité voor het vervoer en de logistiek; en
- het Paritair Comité voor de bewakings- en/of toezichtsdiensten.
De Koning kan de lijst van paritaire comités bedoeld in de bepaling onder 5° aanpassen, na advies van de Nationale Arbeidsraad;]3]2
[3 6° bilaterale vervoersactiviteit met betrekking tot goederenvervoer: een activiteit in de sector van het wegvervoer bestaande uit het vervoer van goederen op basis van een vervoersovereenkomst vertrekkende van het land van vestiging van de werkgever naar een ander land of omgekeerd, van een land naar het land van vestiging van de werkgever;]3
[3 7° gecombineerd vervoer: het goederenvervoer tussen landen waarbij de vrachtwagen, de aanhangwagen, de oplegger met of zonder trekker, de wissellaadbak of de container van twintig voet en meer gebruik maken van de weg voor het eerste of het laatste gedeelte in het traject, en voor het andere gedeelte, van het spoor of de binnenwateren, of van een zeetraject wanneer dat traject meer bedraagt dan 100 kilometer hemelsbreed gemeten, en het begin- of eindvervoer over de weg verrichten :
- hetzij tussen de laadplaats van de goederen en het dichtstbij gelegen geschikte station van inlading, voor wat het beginvervoer betreft, en tussen het dichtstbij gelegen geschikte station van uitlading en de losplaats van de goederen, voor wat het eindvervoer betreft;
- hetzij binnen een afstand van ten hoogste 150 kilometer hemelsbreed gemeten, vanaf de rivier- of zeehaven van in- of van uitlading.]3
----------
(1)<W 2016-12-11/03, art. 2, 004; Inwerkingtreding : 30-12-2016>
(2)<W 2020-06-12/05, art. 4, 005; Inwerkingtreding : 30-07-2020>
(3)<W 2022-06-19/01, art. 6, 006; Inwerkingtreding : 11-07-2022>
```

### posting-act-2002 p-92a0d3f7aed778547cea747a (context by lk-82acd996-f8be-4a10-b711-21845e15ffd7)

```text
Art. 7/1/3. [1 Met het oog op de controle op de naleving van de arbeids-, loon- en tewerkstellingsvoorwaarden die moeten worden toegepast overeenkomstig deze wet wanneer een werkgever een bestuurder tewerkstelt in het kader van activiteiten in de sector van het wegvervoer, mag men enkel de administratieve voorschriften en controlemaatregelen opleggen die bedoeld zijn in :
- de artikelen 7/1/1, 7/1/2 en 7/2, § 2, van de huidige wet;
- artikel 15ter van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.]1
----------
(1)<Ingevoegd bij W 2022-06-19/01, art. 13, 006; Inwerkingtreding : 11-07-2022>
```

### posting-act-2002 p-a16b264f5dc946b5dc2e8a82 (cited by lk-82acd996-f8be-4a10-b711-21845e15ffd7)

```text
Art. 7/2.[1 § 1. Voorafgaandelijk aan de tewerkstelling van de in België gedetacheerde werknemers, moet de werkgever een verbindingspersoon aanwijzen en, volgens de nadere regels bepaald door de Koning, deze aanwijzing meedelen aan de door de Koning aangewezen ambtenaren.
Deze paragraaf is niet van toepassing op de werkgever die een bestuurder in België tewerkstelt in het kader van activiteiten in de sector van het wegvervoer.
§ 2. Voorafgaand aan de tewerkstelling in België van een bestuurder in het kader van activiteiten in de sector van het wegvervoer, moet de werkgever een vervoersmanager of een andere contactpersoon aanduiden in het land van vestiging van de werkgever, die voor rekening van de werkgever optreedt als tussenpersoon met de door de Koning aangewezen ambtenaren en met wie documenten of berichten kunnen worden uitgewisseld.
De werkgever deelt via de detacheringsverklaring, zoals bedoeld naargelang het geval, in paragraaf 1 of paragraaf 2 van artikel 7/1/2, de contactgegevens mee van deze vervoersmanager of deze andere contactpersoon aan de door de Koning aangewezen ambtenaren.]1
----------
(1)<W 2022-06-19/01, art. 14, 006; Inwerkingtreding : 11-07-2022>
```

### posting-act-2002 p-f249017e6f302403c854b228 (context by lk-82acd996-f8be-4a10-b711-21845e15ffd7)

```text
Art. 7/3. [1 De werkgever die een bestuurder in het kader van activiteiten in de sector van het wegvervoer tewerkstelt in België, is vrijgesteld van het opstellen van een arbeidsreglement zoals bedoeld in artikel 4 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, en van het naleven van de bepalingen onder titel II, hoofdstuk IV, afdeling 2, van de programmawet van 22 december 1989.]1
----------
(1)<Ingevoegd bij W 2022-06-19/01, art. 15, 006; Inwerkingtreding : 11-07-2022>
```

### eu-tachograph-regulation-165-2014 p-52564da67d5d14c6b05fa5e6 (context by lk-e56f5c10-0c3e-4d98-a20a-7ef9216274dc, lk-f1f226f5-a439-4f10-b627-c92282795953, lk-fe56d224-9c82-4034-9e5a-9aed969ae833)

```text
Artikel 7
Gegevensbescherming
1.
De lidstaten zien erop toe dat persoonsgegevens in het kader van deze verordening alleen worden verwerkt om te controleren of voldaan wordt aan deze verordening en aan Verordeningen (EG) nr. 561/2006, (EG) nr. 1071/2009, (EG) nr. 1072/2009, (EG) nr. 1073/2009, Richtlijnen 2002/15/EG, 92/6/EEG en 92/106/EEG en voor wat de detachering van werknemers in het wegvervoer betreft, Richtlijnen 96/71/EG, 2014/67/EU en (EU) 2020/1057.
2.
De lidstaten zien er met name op toe dat persoonsgegevens worden beschermd tegen ander gebruik dan het gebruik dat strikt verbonden is met de in lid 1 vermelde Unierechtshandelingen met betrekking tot:
a)
het gebruik van een wereldwijd navigatiesatellietsysteem (GNSS) voor de registratie van locatiegegevens, als bedoeld in artikel 8;
b)
het gebruik van telecommunicatie voor controledoeleinden, als bedoeld in artikel 9; het gebruik van tachografen met een interface, als bedoeld in artikel 10, de elektronische uitwisseling van informatie over bestuurderskaarten, als bedoeld in artikel 31, en in het bijzonder grensoverschrijdende uitwisseling van die gegevens met derde landen, en
c)
de registratie van gegevens door vervoersondernemingen zoals bedoeld in artikel 33.
3.
Digitale tachografen worden zodanig ontworpen dat de privacy wordt gegarandeerd. Alleen de gegevens die nodig zijn voor de in lid 1 vermelde doeleinden worden verwerkt.
4.
Eigenaren van voertuigen, vervoersondernemingen en elke andere betrokken entiteit nemen, indien van toepassing, de toepasselijke voorschriften inzake de bescherming van persoonsgegevens in acht.
▼B
HOOFDSTUK II
SLIMME TACHOGRAAF
```

### eu-tachograph-regulation-165-2014 p-d7d68972740e6f35d537b5ca (cited by lk-e56f5c10-0c3e-4d98-a20a-7ef9216274dc, lk-f1f226f5-a439-4f10-b627-c92282795953, lk-fe56d224-9c82-4034-9e5a-9aed969ae833)

```text
Artikel 8
Registratie van de positie van het voertuig op bepaalde momenten tijdens de dagelijkse werktijd
▼M1
1.
Ten behoeve van de controle op de naleving van de wetgeving in kwestie wordt de positie van het voertuig automatisch geregistreerd op onderstaande plaatsen of op de dichtstbijzijnde plaats waar er een satellietsignaal is:
—
de plaats van het begin van de dagelijkse werktijd;
—
telkens wanneer het voertuig de grens van een lidstaat overschrijdt;
—
telkens wanneer laad- of losactiviteiten met betrekking tot het voertuig worden verricht;
—
om de drie uur bij elkaar opgetelde rijtijd, en
—
de plaats van het einde van de dagelijkse werktijd.
Om de controle op de naleving door de controleautoriteiten te vergemakkelijken, registreert de slimme tachograaf ook of het voertuig voor goederen- of personenvervoer is gebruikt, overeenkomstig Verordening (EG) nr. 561/2006.
Daartoe worden voertuigen die voor het eerst worden geregistreerd 36 maanden na de inwerkingtreding van de gedetailleerde bepalingen als bedoeld in lid 1, uitgerust met een tachograaf die verbonden is met een positioneringsysteem op basis van satellietnavigatie.
De in de eerste alinea, tweede en derde streepje, en in de tweede alinea bedoelde registratie van de grensoverschrijding en extra activiteiten geldt echter voor voertuigen die in een lidstaat voor het eerst werden ingeschreven meer dan twee jaar na de inwerkingtreding van de in artikel 11, eerste alinea, tweede zin, bedoelde gedetailleerde bepalingen, onverminderd de verplichting bepaalde voertuigen overeenkomstig artikel 3, lid 4, achteraf van een tachograaf te voorzien.
▼B
2.
```

### eu-tachograph-regulation-165-2014 p-be308ffb30f4cdad8ff852ce (context by lk-e56f5c10-0c3e-4d98-a20a-7ef9216274dc, lk-f1f226f5-a439-4f10-b627-c92282795953, lk-fe56d224-9c82-4034-9e5a-9aed969ae833)

```text
De aansluiting van de tachograaf op een positioneringssysteem op basis van satellietnavigatie als bedoeld in lid 1, geschiedt alleen op systemen die kosteloos positionering aanbieden. In de tachograaf worden geen andere positiegegevens permanent opgeslagen dan die, voor zover mogelijk, zijn uitgedrukt in de geografische coördinaten van de plaatsen zoals bedoeld in lid 1. Positiegegevens die tijdelijk moeten worden opgeslagen ten behoeve van de automatische registratie van de punten, bedoeld in lid 1, of die de informatie van de bewegingssensor moeten bevestigen, zijn voor geen enkele gebruiker toegankelijk en worden automatisch gewist zodra zijn niet meer voor die doelen nodig zijn.
```

### posting-act-royal-decree-2007-04-01 p-8f54a559b213a7be2a10e053 (context by lk-4daf0e00-26ba-4ffb-b3a3-feac3e3ea07f)

```text
(2)<KB 2022-10-02/01, art. 3, 004; Inwerkingtreding : 10-11-2022>
```

### posting-act-royal-decree-2007-04-01 p-f46f42c198cee146393a8704 (cited by lk-4daf0e00-26ba-4ffb-b3a3-feac3e3ea07f)

```text
Art. 4ter. [1 § 1. In de kennisgeving, zoals bedoeld in artikel 5, paragraaf 2, lid 4, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, deelt de werkgever, zoals bedoeld in artikel 2, 3°, van dezelfde wet, die de melding bedoeld in artikel 139 van de programmawet (I) van 27 december 2006 moet doen, of zijn lasthebber, de volgende gegevens mee:
1° de identificatiegegevens van de werkgever op wie de kennisgeving betrekking heeft en zijn lasthebber indien deze laatste de kennisgeving verstrekt namens de werkgever.
Deze identificatiegegevens zijn de volgende:
- indien de werkgever een rechtspersoon is, de naam van de onderneming;
- indien de werkgever een natuurlijke persoon is, zijn naam en voornaam;
- indien de lasthebber een rechtspersoon is en de melding, zoals bedoeld in 2° van ditzelfde lid, heeft gedaan, de naam van de onderneming die lasthebber is;
- indien de lasthebber een rechtspersoon is, maar de melding, zoals bedoeld in 2° van ditzelfde lid, niet heeft gedaan, de naam van de onderneming die lasthebber is en het adres van de maatschappelijke zetel;
- indien de lasthebber een natuurlijke persoon is en de melding, zoals bedoeld in 2° van ditzelfde lid, heeft gedaan, zijn naam en voornaam;
- indien de lasthebber een natuurlijke persoon is, maar de melding, zoals bedoeld in 2° van ditzelfde lid, niet heeft gedaan, zijn naam en voornaam, zijn geboortedatum en zijn adres.
Indien de werkgever en zijn lasthebber reeds een Belgisch ondernemingsnummer hebben of bij gebrek hieraan een Belgisch sociaal zekerheidsnummer, is de vermelding daarvan voldoende;
2° het nummer van de laatste melding, gedaan in toepassing van artikel 139 van de Programmawet (I) van 27 december 2006 en die betrekking heeft op de gedetacheerde werknemer waarvoor de niet-toepassing van artikel 5, paragraaf 2, eerste lid, van dezelfde wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, ter kennis werd gebracht. Het nummer van de voornoemde melding is het nummer dat verschijnt op de ontvangstbevestiging, zoals bedoeld in hetzelfde artikel 139 van de Programmawet (I) van 27 december 2006;
3° de redenen waarom de niet-toepassing van artikel 5, paragraaf 2, eerste lid, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, is meegedeeld.
De werkgever of zijn lasthebber verstrekt de kennisgeving, bedoeld in het eerste lid, aan de sociale inspecteurs van de Algemene Directie Toezicht op de Sociale Wetten van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal overleg door middel van het elektronisch formulier toegankelijk via de website van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal overleg.
§ 2. In de kennisgeving, zoals bedoeld in artikel 5, paragraaf 2, lid 4, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, deelt de werkgever, zoals bedoeld in artikel 2, 3°, van dezelfde wet, die op basis van de programmawet (I) van 27 december 2006 uitgezonderd is van de verplichting om de melding bedoeld in artikel 139 van deze laatste wet, te doen of zijn lasthebber, de volgende gegevens mee:
1° de identificatiegegevens van de werkgever op wie de kennisgeving betrekking heeft en zijn lasthebber indien deze laatste de kennisgeving verstrekt namens de werkgever.
Deze identificatiegegevens zijn de volgende:
- indien de werkgever een rechtspersoon is, de naam van de onderneming en het adres van de maatschappelijke zetel;
- indien de werkgever een natuurlijke persoon is, zijn naam en voornaam, zijn geboortedatum en zijn adres;
- indien de lasthebber een rechtspersoon is, de naam van de onderneming die lasthebber is en het adres van de maatschappelijke zetel;
- indien de lasthebber een natuurlijke persoon is, zijn naam en voornaam, zijn geboortedatum en zijn adres.
```

### posting-act-royal-decree-2007-04-01 p-4c90e4feafa9c94c48d92dfd (cited by lk-4daf0e00-26ba-4ffb-b3a3-feac3e3ea07f)

```text
Indien de werkgever en zijn lasthebber reeds een Belgisch ondernemingsnummer hebben of bij gebrek hieraan een Belgisch sociaal zekerheidsnummer, is de vermelding daarvan voldoende;
2° de naam, de voornaam en de geboortedatum van de gedetacheerde werknemer voor wie de niet-toepassing van artikel 5, paragraaf 2, eerste lid, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, is meegedeeld.
Wanneer de werknemer over een identificatienummer van het rijksregister beschikt of een identificatienummer van de Kruispuntbank, zoals bedoeld in artikel 8 van de wet van 15 januari 1990 houdende de oprichting en organisatie van een Kruispuntbank van de sociale zekerheid, is de vermelding daarvan voldoende;
3° de datum, uitgedrukt in dag, maand en jaar waarop de detachering van de werknemer, bedoeld in 2°, twaalf maanden overschrijdt;
4° de redenen waarom de niet-toepassing van artikel 5, paragraaf 2, eerste lid, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, is meegedeeld.
De werkgever of zijn lasthebber verstrekt de kennisgeving, bedoeld in het eerste lid, aan de sociale inspecteurs van de Algemene Directie Toezicht op de Sociale Wetten van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal overleg door een e-mail te versturen naar het e-mailadres, zoals aangegeven op de website van dezelfde Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal overleg.]1
----------
(1)<Ingevoegd bij KB 2020-07-15/04, art. 2, 003; Inwerkingtreding : 30-07-2020>
```

### posting-act-royal-decree-2007-04-01 p-bdb608406ceaee15e9474872 (context by lk-4daf0e00-26ba-4ffb-b3a3-feac3e3ea07f)

```text
Art. 5. Het koninklijk besluit van 29 maart 2002 tot vaststelling van de uitvoeringsmodaliteiten van het vereenvoudigd stelsel betreffende het opmaken en bijhouden van sociale documenten voor de ondernemingen die in België werknemers ter beschikking stellen en tot bepaling van de activiteiten in de bouwsector bedoeld in artikel 6, § 2, van de wet van 5 maart 2002 tot omzetting van de richtlijn 96/71/EG van het Europees Parlement en de Raad van 16 december 1996 betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten, en tot invoering van een vereenvoudigd stelsel betreffende het bijhouden van sociale documenten door ondernemingen die in België werknemers ter beschikking stellen, wordt opgeheven.
Evenwel blijven de bepalingen van voormeld koninklijk besluit, met uitzondering van hoofdstuk VI, van toepassing voor de meldingen bedoeld in artikel 164 van de programmawet van 27 december 2006.
```

### posting-act-royal-decree-2020-07-15 p-dba0dd6d4d05f954c3063026 (context by lk-4daf0e00-26ba-4ffb-b3a3-feac3e3ea07f)

```text
Art. 3. In het koninklijk besluit van 1 juli 2011 tot uitvoering van de artikelen 16, 13°, 17, 20, 63, 70 en 88 van het Sociaal Strafwetboek en tot bepaling van de datum van inwerkingtreding van de wet van 2 juni 2010 houdende bepalingen van het sociaal strafrecht wordt een artikel 6/6 ingevoegd, luidende:
"Art. 6/6. De sociaal inspecteurs van de Algemene Directie Toezicht op de Sociale Wetten van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg zijn belast met het toezicht op de naleving van artikel 192/1 van de wet van 12 augustus 2000 houdende sociale, budgettaire en andere bepalingen, zoals bedoeld in artikel 177 van het Sociaal Strafwetboek.".
Afdeling 4. - Slotbepalingen
```

### posting-act-royal-decree-2020-07-15 p-70246f23b830ef788ec73711 (cited by lk-4daf0e00-26ba-4ffb-b3a3-feac3e3ea07f)

```text
Art. 4. Dit besluit treedt in werking op 30 juli 2020.
```

### posting-act-royal-decree-2020-07-15 p-b9ebdea725f07a3b81346c1f (context by lk-4daf0e00-26ba-4ffb-b3a3-feac3e3ea07f)

```text
Art. 5. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
```

### posting-act-royal-decree-2020-07-15 p-18230796a52f5b0cb8700b19 (context by lk-4daf0e00-26ba-4ffb-b3a3-feac3e3ea07f)

```text
Aanhef
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, gewijzigd door de wet van 12 juni 2020 houdende diverse bepalingen inzake detachering van werknemers, artikel 5, paragraaf 2, lid 4 en 6;
Gelet op het Sociaal Strafwetboek van 6 juni 2010, laatst gewijzigd door het koninklijk besluit nr. 37 van 24 juni 2020, artikel 17, § 1, tweede lid;
Gelet op het koninklijk besluit van 1 april 2007 houdende diverse uitvoeringsmaatregelen betreffende de detachering van werknemers in België;
Gelet op het koninklijk besluit van 1 juli 2011 tot uitvoering van de artikelen 16, 13°, 17, 20, 63, 70 en 88 van het Sociaal Strafwetboek en tot bepaling van de datum van inwerkingtreding van de wet van 2 juni 2010 houdende bepalingen van het sociaal strafrecht;
Gelet op advies 58/2020 van de Gegevensbeschermingsautoriteit, gegeven op 23 juni 2020;
Gelet op advies 2020/001 van de Adviesraad van het Sociaal Strafrecht, gegeven op 18 mei 2020;
Gelet op het advies van de inspecteur van Financiën, gegeven op 17 juni 2020;
Gelet op de akkoordbevinding van de Minister van Begroting, gegeven op 9 juli 2020;
Gelet op het verzoek om spoedbehandeling, gemotiveerd als volgt:
Het ontwerp van koninklijk besluit dat het onderwerp uitmaakt van de adviesaanvraag bij de Raad van State is de uitvoering van enerzijds artikel 5, paragraaf 2, lid 4 en 6, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemer in België en de naleving ervan, en anderzijds artikel 17 van het Sociaal Strafwetboek;
Het ontwerp van koninklijk besluit bepaalt zowel de wijze van mededeling van de kennisgeving die kan worden verstrekt door werkgevers die gedetacheerde werknemers in België tewerkstellen gedurende een periode die twaalf maanden overschrijdt, als de gegevens die moeten worden opgenomen in deze kennisgeving en de ambtenaren aan wie ze moet worden verstrekt, zoals bepaald in artikel 5, paragraaf 2, lid 4 tot 6, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan. In dit opzicht draagt het ontwerp van koninklijk besluit bij tot de omzetting van de richtlijn (EU) 2018/957 van het Europees Parlement en de Raad van 28 juni 2018 tot wijziging van Richtlijn 96/71/EG betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten, die in artikel 1.2, b), voorziet in dergelijke gemotiveerde kennisgeving;
Deze richtlijn (EU) 2018/957 moet op 30 juli 2020 omgezet zijn;
Daarenboven wijst het ontwerp van koninklijk besluit overeenkomstig artikel 17 van het Sociaal Strafwetboek, de ambtenaren aan die belast zijn met het toezicht op de naleving van de informatieplicht die rust op de gebruiker van werknemers die hem ter beschikking werden gesteld door een werkgeversgroepering, zoals voorzien in artikel 192/1 van de wet van 12 augustus 2000 houdende sociale, budgettaire en andere bepalingen en waarvan de niet-naleving gesanctioneerd wordt door artikel 177, paragraaf 2, het Sociaal Strafwetboek. In dit opzicht draagt het ontwerp van koninklijk besluit eveneens bij tot de omzetting van de richtlijn (EU) 2018/957 in die zin dat de richtlijn in zijn artikel 1.4 voorziet dat"De lidstaten stellen de voorschriften vast ten aanzien van de sancties die van toepassing zijn op overtredingen van nationale bepalingen die zijn vastgesteld op grond van deze richtlijn en nemen alle nodige maatregelen om ervoor te zorgen dat deze sancties worden uitgevoerd";
De wet houdende diverse bepalingen inzake de detachering van werknemers, die respectievelijk artikel 5, paragraaf 2, lid 4 tot 6, invoegt in de voornoemde wet van 5 maart 2002, artikel 192/1, in de voornoemde wet van 12 augustus 2000 en artikel 177, paragraaf 2, in het sociaal strafwetboek, is evenwel pas op 28 mei 2020 aangenomen door de Kamer van Volksvertegenwoordigers;
Daarom, en rekening houdend met de naderende termijn voor de omzetting van de voormelde richtlijn (EU) 2018/957, is het noodzakelijk dat het ontwerp van koninklijk besluit zo snel mogelijk wordt aangenomen en gepubliceerd opdat de bepalingen die hierin worden voorzien daadwerkelijk in werking kunnen treden op 30 juli 2020;
Gelet op advies 67.589/1 van de Raad van State, gegeven op 15 juni 2020, met toepassing van artikel 84, paragraaf 1, eerste lid, 3°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Overwegende dat het voortvloeit uit artikel 1.2, b), van dezelfde richtlijn 2018/957, net zoals uit artikel 5, paragraaf 2, eerste lid, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, die dezelfde richtlijn omzet, dat een uitgebreider pakket aan nationale arbeids-, loon- en tewerkstellingsvoorwaarden moeten worden toegepast vanaf 30 juli 2020, door een werkgever die werknemers detacheert op het Belgisch grondgebied, wanneer de duur van de detachering twaalf maanden overschrijdt;
```

### posting-act-royal-decree-2020-07-15 p-0d39a3f2820fcd2d0a5cbfe9 (cited by lk-4daf0e00-26ba-4ffb-b3a3-feac3e3ea07f)

```text
Overwegende dat, anderzijds uit hetzelfde artikel 1.2, b), van de richtlijn 2018/957, net zoals uit artikel 5, paragraaf 2, lid 4, van dezelfde wet van 5 maart 2002 voortvloeit dat voornoemde werkgever de mogelijkheid moet hebben om gedurende een bijkomende periode van zes maanden uitgezonderd te zijn van voornoemde toepassing van het uitgebreider pakket aan nationale arbeids-, loon- en tewerkstellingsvoorwaarden, door middel van het verstrekken van een gemotiveerde kennisgeving;
Overwegende dat de uitvoering van dergelijke gemotiveerde kennisgeving, in het kader van dit koninklijk besluit, de verwerking van persoonsgegevens impliceert, met name in de zin van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG, door langs de ene kant te voorzien in de identificatie van de werkgever en de gedetacheerde werknemer waarop de gemotiveerde kennisgeving betrekking heeft, alsook de lasthebber die eventueel dergelijke kennisgeving doet voor rekening van de werkgever en langs de andere kant, het meedelen van de datum waarop de detachering van voornoemde werknemer twaalf maanden overschrijdt en de motivatie van deze kennisgeving;
Overwegende dat de doeleinden van voornoemde gegevensverwerking, die plaatsvindt in het kader van deze gemotiveerde kennisgeving, de volgende zijn:
1° het in staat stellen van de door dit besluit aangewezen sociaal inspecteurs, met andere woorden de sociaal inspecteurs van de Algemene Directie Toezicht op de Sociale Wetten van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal overleg, om te kunnen identificeren welke werkgevers een gemotiveerde kennisgeving hebben verstrekt (door zichzelf of via een lasthebber) alsmede de gedetacheerde werknemers waarop de kennisgeving betrekking heeft;
2° het in staat stellen van voornoemde sociaal inspecteurs om te kunnen nagaan of de voormelde kennisgeving gemotiveerd is, overeenkomstig de verplichting die in dat kader wordt opgelegd door de voormelde richtlijn 2018/957 en omgezet door de bovengenoemde wet van 5 maart 2002;
3° het in staat stellen van voornoemde sociaal inspecteurs om na te gaan of de gemotiveerde kennisgeving verstrekt werd binnen de termijnen zoals vastgelegd in de bovengenoemde wet van 5 maart 2002;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### posting-act-royal-decree-2020-07-15 p-9a3cd743dd141cf63c662419 (context by lk-4daf0e00-26ba-4ffb-b3a3-feac3e3ea07f)

```text
Links
https://www.ejustice.just.fgov.be/eli/besluit/2020/07/15/2020203057/justel Link kopiëren
Beeld van de officiële publicatie
PDF geconsolideerde versie
```

### posting-act-royal-decree-2007-04-01 p-c7e51e78cd15db92dabe4ac7 (context by lk-68807b89-6824-4d1a-b598-95191d8e276a)

```text
Tekst
```

### posting-act-royal-decree-2007-04-01 p-c0aab8adae346513a98dcd85 (cited by lk-68807b89-6824-4d1a-b598-95191d8e276a)

```text
Artikel 1.[1 De duur van de periode bedoeld in artikel 8, eerste lid, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, in de artikelen 6quater en 6quinquies van het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten, en in artikel 15bis, § 2, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, is vastgesteld op twaalf maanden.]1
----------
(1)<KB 2017-12-05/05, art. 4, 002; Inwerkingtreding : 01-02-2018>
```

### posting-act-royal-decree-2007-04-01 p-eec3902923ef946b7f38556f (cited by lk-68807b89-6824-4d1a-b598-95191d8e276a)

```text
Art. 2.[1 De werkgevers bedoeld in artikel 15bis, § 2, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers en in artikel 6quinquies van het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten, zijn vrijgesteld van het bezorgen van de vergelijkbare documenten en vertalingen bedoeld in deze artikelen voor de werknemers bedoeld in artikel 1, 4° tot 11°, van het koninklijk besluit van 20 maart 2007 tot uitvoering van hoofdstuk 8 van Titel IV van de programmawet van 27 december 2006.
De werkgevers bedoeld in artikel 7/1, § 3, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, zijn vrijgesteld, gedurende een periode van één jaar, van het bezorgen van de documenten bedoeld in artikel 7/1, §§ 1 en 2, voor de werknemers bedoeld in artikel 1, 4° tot 11°, van het koninklijk besluit van 20 maart 2007 tot uitvoering van hoofdstuk 8 van Titel IV van de programmawet van 27 december 2006.]1
----------
(1)<KB 2017-12-05/05, art. 5, 002; Inwerkingtreding : 01-02-2018>
```

### social-documents-royal-decree-5-1978 p-d7a296d10f012ecd0391c386 (context by lk-68807b89-6824-4d1a-b598-95191d8e276a)

```text
Art. 6sexies.[1 § 1. Na afloop van de tewerkstellingsperiode bedoeld in artikel 6ter zijn de werkgevers, gedurende een periode van één jaar, ertoe gehouden de documenten bedoeld in artikel 6quinquies, eerste lid, 1° en 2°, op papieren drager of in elektronische vorm, te bezorgen aan de door de Koning aangewezen ambtenaren, op hun verzoek.
§ 2. Wanneer de werkgevers de in artikel 6quinquies bedoelde documenten niet bezorgen overeenkomstig dit artikel en overeenkomstig § 1 van dit artikel, wanneer het verzoek werd gedaan, zijn zij ertoe gehouden de in artikel 4, § 1, bedoelde individuele rekening op te stellen en bij te houden.]1
[2 § 3. Het huidig artikel is niet van toepassing op werkgevers die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002.]2
----------
(1)<W 2016-12-11/03, art. 21, 016; Inwerkingtreding : 30-12-2016>
(2)<W 2022-06-19/01, art. 22, 023; Inwerkingtreding : 11-07-2022>
```

### social-documents-royal-decree-5-1978 p-ba0f2772ec9c9232b3a3ee76 (cited by lk-68807b89-6824-4d1a-b598-95191d8e276a)

```text
Art. 6septies.<Ingevoegd bij W 2006-12-27/30, art. 147; Inwerkingtreding : 01-04-2007> Na afloop van de door de Koning krachtens de artikelen 6quater en 6quinquies vastgestelde periode zijn de werkgevers verplicht de bij of krachtens hoofdstuk II bepaalde sociale documenten op te stellen en bij te houden.
[1 Het huidig artikel is niet van toepassing op werkgevers die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002.]1
----------
(1)<W 2022-06-19/01, art. 23, 023; Inwerkingtreding : 11-07-2022>
```

### social-documents-royal-decree-5-1978 p-4eba4fa6ee3364e37106d347 (context by lk-68807b89-6824-4d1a-b598-95191d8e276a)

```text
Art. 6octies. [1 De werkgevers, die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002, zijn vrijgesteld van het opstellen en bijhouden van de sociale documenten bepaald bij of krachtens hoofdstuk II van dit besluit.]1
----------
(1)<Ingevoegd bij W 2022-06-19/01, art. 24, 023; Inwerkingtreding : 11-07-2022>
Hoofdstuk III. _ Toezicht.
```

### wage-protection-act-1965 p-2a9b99c42e724bb6b549b3f7 (context by lk-68807b89-6824-4d1a-b598-95191d8e276a)

```text
Art. 15.Bij elke definitieve betaling wordt aan de werknemer een afrekening overhandigd (, hetzij in papieren vorm, hetzij in elektronische vorm). <W 2007-06-03/81, art. 22, 019; Inwerkingtreding : 02-08-2007>
[1 De Koning kan bepalen dat de afrekening bepaalde gegevens moet bevatten, en op welke wijze deze gegevens in rubrieken moeten worden onderverdeeld.]1
Binnen zes maanden na de inwerkingtreding van deze wet bepalen de paritaire comités welke gegevens dat stuk moet bevatten.
Deze beslissingen van de paritaire comités kunnen door de Koning algemeen verbindend worden verklaard (...) <KB 1-3-1971, art. 16, 3°.>
Wanneer de paritaire comités in gebreke blijven, of wanneer er geen paritair comité bestaat, neemt de Koning de in het [1 derde lid]1 bedoelde maatregelen op advies van de Nationale Arbeidsraad.
----------
(1)<W 2009-03-27/37, art. 52, 020; Inwerkingtreding : 17-04-2009>
```

### wage-protection-act-1965 p-babc0833fd791adb135df614 (cited by lk-68807b89-6824-4d1a-b598-95191d8e276a)

```text
Art. 15bis.[1 § 1. Voor de toepassing van dit artikel wordt verstaan onder :
1° werkgevers : de werkgevers, in de zin van artikel 1, van wie de onderneming in een ander land dan België daadwerkelijk substantiële activiteiten verricht, namelijk activiteiten andere dan uitsluitend intern beheer of administratieve activiteiten, in de zin van artikel 2, 3°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, en die op het Belgische grondgebied één of meerdere werknemers in de zin van de bepaling onder 2° van deze paragraaf tewerkstellen;
2° werknemers : de werknemers in de zin van artikel 1 die tijdelijk arbeidsprestaties verrichten in België en die, hetzij gewoonlijk werken op het grondgebied van één of meer andere landen dan België, hetzij zijn aangeworven in een ander land dan België;
§ 2. De werkgevers zijn gedurende een door de Koning bepaalde periode vrijgesteld van het opstellen van de afrekening bedoeld in artikel 15 voor zover zij, gedurende de periode van tewerkstelling bedoeld in paragraaf 1, 1°, van dit artikel, aan de door de Koning aangewezen ambtenaren, op hun verzoek, bezorgen :
1° een kopie van de documenten betreffende het loon bepaald door de wetgeving van het land waar de werkgever gevestigd is en welke vergelijkbaar zijn met de in artikel 15 bedoelde afrekening en/of;
2° in afwijking van artikel 36 van het Sociaal Strafwetboek, een vertaling, hetzij in één van de landstalen, hetzij in het Engels, van de documenten bedoeld in de bepaling onder 1°.
Zij kunnen door de Koning, volgens de voorwaarden die Hij bepaalt, rekening houdende met de beperkte duur van hun activiteiten in België of de bijzondere aard van deze activiteiten, worden vrijgesteld van de verplichting om de documenten bedoeld in het eerste lid, 1° en 2°, te bezorgen.
§ 3. Na afloop van de tewerkstellingsperiode bedoeld in paragraaf 1, 1°, zijn de werkgevers ertoe gehouden, gedurende een periode van één jaar, de documenten bedoeld in paragraaf 2 te bezorgen aan de door de Koning aangewezen ambtenaren.
§ 4. Wanneer de werkgevers die ertoe gehouden zijn, de in paragraaf 2 bedoelde documenten niet bezorgen overeenkomstig dezelfde paragraaf en paragraaf 3, wanneer het verzoek werd gedaan, zijn zij ertoe gehouden de in artikel 15 bedoelde afrekening op te stellen en bij te houden.]1
§ 5. Na afloop van de door de Koning krachtens § 2 vastgestelde periode zijn de werkgevers verplicht de in artikel 15 bedoelde afrekening op te stellen overeenkomstig ditzelfde artikel.
[1 § 6. De documenten bedoeld in paragraaf 2, 1° en 2°, en in paragraaf 3 kunnen op papieren drager of in elektronische vorm worden bezorgd.]1
[2 § 7. Het huidige artikel is niet van toepassing op werkgevers die één of meerdere bestuurders tewerkstellen in het kader van activiteiten in de sector van het wegvervoer, zoals bedoeld in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan.]2
----------
(1)<W 2016-12-11/03, art. 11, 027; Inwerkingtreding : 30-12-2016>
(2)<W 2022-06-19/01, art. 18, 034; Inwerkingtreding : 11-07-2022>
```

### wage-protection-act-1965 p-f78b273552aebf88e0222b80 (context by lk-68807b89-6824-4d1a-b598-95191d8e276a)

```text
Art. 15ter. [1 § 1. Voor de toepassing van dit artikel moet worden begrepen onder :
1° werkgevers die bestuurders tewerkstellen in het kader van activiteiten in de sector van het wegvervoer : de werkgevers in de zin van artikel 1, van wie de onderneming in een ander land dan België daadwerkelijk substantiële activiteiten verricht, en die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002;
2° bestuurders : werknemers in de zin van artikel 1 die tijdelijk arbeidsprestaties verrichten in België en die hetzij gewoonlijk werken op het grondgebied van één of meer andere landen dan België, hetzij zijn aangeworven in een ander land dan België;
3° substantiële activiteiten : activiteiten verricht door een onderneming, andere dan uitsluitend intern beheer of administratieve activiteiten, in de zin van artikel 2, 3°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan.
§ 2. De werkgevers die bestuurders tewerkstellen in het kader van activiteiten in de sector van het wegvervoer zijn vrijgesteld van het opstellen van de afrekening bedoeld in artikel 15.
§ 3. De werkgevers die bestuurders tewerkstellen in het kader van activiteiten in de sector van het wegvervoer zijn ertoe gehouden na de detacheringsperiode, op uitdrukkelijk verzoek van de door de Koning aangewezen ambtenaren, en uiterlijk acht weken na de datum van het verzoek, een kopie te verstrekken van de documenten betreffende het loon, zoals bepaald bij de wetgeving van het land waar de werkgever gevestigd is en die gelijkwaardig zijn met de in artikel 15 bedoelde afrekening. Zowel het verzoek van de voormelde ambtenaren als de aan hen te verstrekken documenten moet gebeuren via de openbare interface die verbonden is met het informatiesysteem interne markt "IMI" in de zin van de Verordening (EU) nr. 1024/2012. De voormelde ambtenaren hebben toegang tot de meegedeelde gegevens via deze verbonden openbare interface. De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is verantwoordelijk voor de verwerking wat betreft de eigen verwerking van de gegevens die gegenereerd worden door deze toegang.
Indien de werkgever die gevestigd is in een andere lidstaat van de Europese Unie of in het Verenigd Koninkrijk, de bovenstaande documenten niet binnen de bepaalde termijn verstrekt of indien de door de Koning aangewezen ambtenaren het verzoek niet kunnen sturen omdat de werkgever geen gebruikersaccount heeft aangemaakt op de openbare interface die verbonden is met het informatiesysteem interne markt "IMI" in de zin van de Verordening (EU) nr. 1024/2012, kunnen de voormelde ambtenaren via het voormelde informatiesysteem interne markt "IMI" om bijstand van de bevoegde autoriteiten van de lidstaat van vestiging van de werkgever verzoeken.
In afwijking van het eerste lid, wanneer de werkgever gevestigd is in een land dat geen lid is van de Europese Unie, noch het Verenigd Koninkrijk is, gebeurt zowel het verzoek van de door de Koning aangewezen ambtenaren, als de door de werkgever te verstrekken documenten per post of via e-mail.]1
----------
(1)<Ingevoegd bij W 2022-06-19/01, art. 19, 034; Inwerkingtreding : 11-07-2022>
```

### posting-act-royal-decree-2007-04-01 p-d55d420710716a0d0c421861 (context by lk-68807b89-6824-4d1a-b598-95191d8e276a, lk-bb2a8ea5-786a-40c5-acbc-217c96a833bb, lk-a6a08644-4b09-4c2b-8ba4-7183a911db60)

```text
Art. 3.[1 De ambtenaren bedoeld in artikel 15bis, § 2 en § 3, en artikel 15ter, § 3, van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, in artikel 6quinquies en 6sexies van het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten, en in de artikelen 7/1, 7/1/1, 7/1/2, 7/2, § 2, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, zijn de sociaal inspecteurs van de Algemene Directie Toezicht op de Sociale Wetten van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.]1
----------
(1)<KB 2022-10-02/01, art. 2, 004; Inwerkingtreding : 10-11-2022>
```

### posting-act-royal-decree-2007-04-01 p-0adb76ae8f8ec1f969ccfd62 (cited by lk-bb2a8ea5-786a-40c5-acbc-217c96a833bb, lk-a6a08644-4b09-4c2b-8ba4-7183a911db60)

```text
Art. 4.De activiteiten in de bouwsector bedoeld in artikel 6, § 2, van [1 de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan]1, omvatten alle activiteiten in de bouwsector die betrekking hebben op van nature onroerende goederen of op onroerende goederen door incorporatie en die de verwezenlijking, het herstel, het onderhoud, de wijziging of de vernietiging van bouwwerken beogen, en met name de volgende werkzaamheden :
- uitgravingswerk
- grondwerk
- opbouw
- montage en demontage van geprefabriceerde elementen
- inrichting of uitrusting
- verbouwing
- renovatie
- herstelling
- ontmanteling
- afbraak
- onderhoud
- onderhoud - schilder- en schoonmaakwerken
- sanering.
----------
(1)<KB 2017-12-05/05, art. 7, 002; Inwerkingtreding : 01-02-2018>
```

### posting-act-royal-decree-2007-04-01 p-97dc47d99811f203827c9e39 (context by lk-bb2a8ea5-786a-40c5-acbc-217c96a833bb, lk-a6a08644-4b09-4c2b-8ba4-7183a911db60)

```text
Art. 4bis.[1 Om te kunnen overgaan tot de melding van de aanwijzing van de verbindingspersoon [2 bedoeld in artikel 7/2, § 1, eerste lid,]2 van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, delen de werkgevers bedoeld in artikel 2, 3°, van deze wet van 5 maart 2002 en die in België werknemers tewerkstellen, in het kader van de activiteiten gedefinieerd in het tweede lid van dit artikel, de volgende identificatie- en adresgegevens mee, overeenkomstig het derde lid van dit artikel, aan de ambtenaren bedoeld in het vierde lid van dit artikel :
- namen, voornamen en geboortedatum van de verbindingspersoon;
in het geval de verbindingspersoon over een Belgisch identificatienummer bij de sociale zekerheid beschikt, volstaat dit nummer;
- de hoedanigheid waarin deze verbindingspersoon optreedt;
- zijn fysiek en elektronisch adres en een telefoonnummer waar hij bereikbaar is.
De activiteiten bedoeld in het eerste lid, zijn de activiteiten van :
1° [2 ...]2
2° [2 ...]2
3° initiële assemblage en/of eerste installatie van een goed, die een wezenlijk bestanddeel uitmaken van een overeenkomst voor de levering van goederen en die noodzakelijk zijn voor het in werking stellen van het geleverde goed en die uitgevoerd worden door gekwalificeerde en/of gespecialiseerde werknemers van de leverende onderneming, wanneer de duur van de bedoelde werken niet meer dan acht dagen bedraagt, met uitsluiting van de activiteiten in de bouwsector, zoals gedefinieerd in artikel 4 van dit besluit.
De werkgevers bedoeld in het eerste lid delen de in dit eerste lid vermelde identificatie- en adresgegevens mee :
- ofwel via e-mail verzonden naar het elektronisch adres SPOC.LabourInspection@employment.belgium.be;
- ofwel via postzending verzonden naar het volgend adres :
FOD Werkgelegenheid, Arbeid en Sociaal Overleg
Algemene Directie Toezicht op de Sociale Wetten
Centrale Administratie
Ernest Blerotstraat 1
1070 Brussel.
De ambtenaren aan wie de in het eerste lid bedoelde werkgevers de aanwijzing moeten melden van de verbindingspersoon [2 bedoeld in artikel 7/2, § 1, eerste lid,]2 van de wet van 5 maart 2002, zijn de sociaal inspecteurs van de Algemene Directie Toezicht op de Sociale Wetten van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.]1
----------
(1)<Ingevoegd bij KB 2017-12-05/05, art. 8, 002; Inwerkingtreding : 01-02-2018>
```

### posting-act-royal-decree-2007-04-01 p-4ecc345f54d2e01a2c5b2ae6 (context by lk-bb2a8ea5-786a-40c5-acbc-217c96a833bb)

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
Dossiernummer : 2007040134
Naar boven
Naar boven
```

### posting-act-royal-decree-2007-04-01 p-b83011f7a531b781f1a895e8 (cited by lk-bb2a8ea5-786a-40c5-acbc-217c96a833bb)

```text
Titel
2007012139
1 APRIL 2007. - [Koninklijk besluit van 1 april 2007 houdende diverse uitvoeringsmaatregelen betreffende de detachering van werknemers in België.] <KB 2017-12-05/05, art. 3, 002; Inwerkingtreding : 01-02-2018>(NOTA : Raadpleging van vroegere versies vanaf 12-04-2007 en tekstbijwerking tot 10-11-2022)
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 12 april 2007
Nummer: 2007012139
bladzijde: 20208
Dossiernummer: 2007-04-01/34
Inwerkingtreding : 1 april 2007
Deze tekst wijzigt de volgende tekst:
2002012514
3 gearchiveerde versies
3 uitvoeringbesluiten
```

### posting-act-royal-decree-2007-04-01 p-fcd9c5f373c3c2d67d13a501 (context by lk-bb2a8ea5-786a-40c5-acbc-217c96a833bb)

```text
Inhoudstafel
```

### posting-act-royal-decree-2002-03-29 p-29c1975bced9e5ec3c5014ca (context by lk-bb2a8ea5-786a-40c5-acbc-217c96a833bb)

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
Dossiernummer : 2002032933
Naar boven
Naar boven
```

### posting-act-royal-decree-2002-03-29 p-713df18e1212fd83ef158ab0 (cited by lk-bb2a8ea5-786a-40c5-acbc-217c96a833bb)

```text
Titel
2002012514
29 MAART 2002. - Koninklijk besluit tot vaststelling van de uitvoeringsmodaliteiten van het vereenvoudigd stelsel betreffende het opmaken en bijhouden van sociale documenten voor de ondernemingen die in België werknemers ter beschikking stellen en tot bepaling van de activiteiten in de bouwsector bedoeld in artikel 6, § 2, van de wet van 5 maart 2002 tot omzetting van de richtlijn 96/71/EG van het Europees Parlement en de Raad van 16 december 1996 betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten, en tot invoering van een vereenvoudigd stelsel betreffende het bijhouden van sociale documenten door ondernemingen die in België werknemers ter beschikking stellen.
Bron: Tewerkstelling en Arbeid
Publicatie: 17 april 2002
Nummer: 2002012514
bladzijde: 15602
Dossiernummer: 2002-03-29/33
Inwerkingtreding : 1 april 2002
Opheffing : 1 april 2007
1 gearchiveerde versie
1 uitvoeringbesluit
```

### posting-act-royal-decree-2002-03-29 p-5f8c299c9d13fd22d4e99853 (context by lk-bb2a8ea5-786a-40c5-acbc-217c96a833bb)

```text
Inhoudstafel
```

### posting-directive-96-71-consolidated-2020 p-a76a285dbf70d52cdf7cd9ea (context by lk-a6a08644-4b09-4c2b-8ba4-7183a911db60)

```text
g)
gelijke behandeling van mannen en vrouwen, alsmede andere bepalingen inzake niet-discriminatie;
h)
de voorwaarden van huisvesting van werknemers, indien de werkgever huisvesting ter beschikking stelt aan werknemers die zich niet op hun gewone werkplaats bevinden;
i)
toeslagen of vergoeding van uitgaven voor reis-, maaltijd- en verblijfkosten voor werknemers die beroepshalve van huis zijn.
Punt i) geldt uitsluitend voor de reis-, maaltijd-, en verblijfkosten die ter beschikking gestelde werknemers maken wanneer zij moeten reizen van en naar hun gewone werkplaats in de lidstaat op het grondgebied waarvan zij zijn gedetacheerd, of wanneer zij door hun werkgever tijdelijk vanuit die gewone werkplaats naar een andere werkplaats worden gezonden.
Voor de toepassing van deze richtlijn wordt het begrip beloning vastgesteld overeenkomstig het nationale recht en/of de nationale praktijk van de lidstaat op wiens grondgebied de werknemer is gedetacheerd, en wordt eronder verstaan alle beloningscomponenten die verplicht zijn op grond van nationale wettelijke of bestuursrechtelijke bepalingen, of collectieve arbeidsovereenkomsten of scheidsrechterlijke uitspraken die in die lidstaat algemeen verbindend zijn verklaard of anderszins van toepassing zijn overeenkomstig lid 8.
Onverminderd artikel 5 van Richtlijn 2014/67/EU, publiceren de lidstaten overeenkomstig het nationale recht en/of de nationale praktijk zonder onnodige vertraging en op transparante wijze op de in dat artikel bedoelde enige officiële nationale website informatie over de arbeidsvoorwaarden en -omstandigheden, waaronder de componenten van de beloning als bedoeld in de derde alinea van dit lid, alsmede alle arbeidsvoorwaarden en -omstandigheden in overeenstemming met lid 1 bis van dit artikel.
De lidstaten zien erop toe dat de op de enige officiële nationale website verstrekte informatie juist en actueel is. De Commissie publiceert de adressen van de enige officiële nationale websites op haar website.
Wanneer, in strijd met artikel 5 van Richtlijn 2014/67/EU, de informatie op de enige officiële nationale website niet vermeldt welke arbeidsvoorwaarden en -omstandigheden moeten worden toegepast, wordt bij het bepalen van sancties bij overtredingen van de krachtens deze richtlijn vastgestelde nationale bepalingen met deze omstandigheid overeenkomstig het nationaal recht en/of de nationale praktijk rekening gehouden, voor zover nodig ter waarborging van de evenredigheid ervan.
▼M1
1 bis. Wanneer de daadwerkelijke duur van een detachering meer dan twaalf maanden bedraagt, zien de lidstaten er, ongeacht het recht dat van toepassing is op het dienstverband, op toe dat de in artikel 1, lid 1, bedoelde ondernemingen voor op hun grondgebied ter beschikking gestelde werknemers op basis van gelijke behandeling, naast de in lid 1 van dit artikel bedoelde arbeidsvoorwaarden en -omstandigheden, alle toepasselijke arbeidsvoorwaarden en -omstandigheden waarborgen die in de lidstaat waar het werk wordt uitgevoerd, zijn neergelegd in:
—
wettelijke en bestuursrechtelijke bepalingen en/of
—
collectieve arbeidsovereenkomsten of scheidsrechterlijke uitspraken die algemeen verbindend zijn verklaard of anderszins van toepassing zijn overeenkomstig lid 8.
De eerste alinea van dit lid geldt niet voor:
a)
procedures, formaliteiten en voorwaarden van de sluiting en de beëindiging van de arbeidsovereenkomst, met inbegrip van concurrentiebedingen;
```

### posting-directive-96-71-consolidated-2020 p-3831ae20ff70fe3b1e580146 (cited by lk-a6a08644-4b09-4c2b-8ba4-7183a911db60)

```text
b)
aanvullende bedrijfspensioenregelingen.
Indien de dienstverrichter een gemotiveerde kennisgeving verstrekt, verlengt de lidstaat waar de dienst wordt verleend, de in de eerste alinea bedoelde periode tot 18 maanden.
Indien een onderneming als bedoeld in artikel 1, lid 1, een ter beschikking gestelde werknemer vervangt door een andere ter beschikking gestelde werknemer die op dezelfde plaats hetzelfde werk uitvoert, is de duur van de detachering voor de toepassing van dit lid de totale duur van de perioden van detachering van de afzonderlijke betrokken ter beschikking gestelde werknemers.
Het begrip „op dezelfde plaats hetzelfde werk” als bedoeld in de vierde alinea van dit lid wordt bepaald met inachtneming van onder meer de aard van de te verlenen dienst, het uit te voeren werk en het adres of de adressen van de werkplaats.
1 ter. De lidstaten bepalen dat de in artikel 1, lid 3, onder c), bedoelde ondernemingen de arbeidsvoorwaarden en -omstandigheden die krachtens artikel 5 van Richtlijn 2008/104/EG van het Europees Parlement en van de Raad ( 2 ) gelden voor uitzendkrachten die ter beschikking worden gesteld door uitzendbedrijven die zijn gevestigd in de lidstaat waar het werk wordt uitgevoerd, tevens garanderen voor ter beschikking gestelde werknemers.
De inlenende onderneming stelt de in artikel 1, lid 3, onder c), bedoelde ondernemingen in kennis van de arbeidsvoorwaarden die zij toepast wat betreft arbeidsomstandigheden en beloning overeenkomstig de eerste alinea van dit lid.
▼B
2. In het geval van werkzaamheden met het oog op de initiële assemblage en/of de eerste installatie van een goed, die een wezenlijk bestanddeel uitmaken van een overeenkomst voor de levering van goederen, noodzakelijk zijn voor het in werking stellen van het geleverde goed en uitgevoerd worden door gekwalificeerde en/of gespecialiseerde werknemers van de leverende onderneming, is lid 1, eerste alinea, tweede streepje, onder b) en c), niet van toepassing, wanneer de duur van de terbeschikkingstelling niet meer dan acht dagen bedraagt.
De eerste alinea geldt niet voor de in de bijlage bedoelde activiteiten in de bouwsector.
3. De Lid-Staten kunnen, na raadpleging van de sociale partners, overeenkomstig de in de onderscheiden Lid-Staten geldende gebruiken en tradities, besluiten lid 1, eerste alinea, tweede streepje, onder c), niet toe te passen in de in artikel 1, lid 3, onder a) en b), bedoelde gevallen, wanneer de duur van de terbeschikkingstelling niet meer dan één maand bedraagt.
4. De Lid-Staten kunnen, overeenkomstig hun nationale wetgeving en/of praktijk, bepalen dat door middel van collectieve arbeidsovereenkomsten in de zin van lid 8, voor een of meer bedrijfstakken kan worden afgeweken van de bepalingen van lid 1, eerste alinea, tweede streepje, onder c), in de in artikel 1, lid 3, onder a) en b), bedoelde gevallen, alsmede van een besluit van de Lid- Staat in de zin van lid 3, wanneer de duur van de terbeschikkingstelling niet meer dan één maand bedraagt.
5. De Lid-Staten kunnen voorzien in een afwijking van lid 1, eerste alinea, tweede streepje, onder b) en c), in de in artikel 1, lid 3, onder a) en b), bedoelde gevallen, wanneer de te verrichten werkzaamheden van geringe omvang zijn.
De Lid-Staten die gebruik maken van de in de eerste alinea geboden mogelijkheid, stellen de criteria vast waaraan de te verrichten werkzaamheden moeten voldoen om als werkzaamheden „van geringe omvang” te worden beschouwd.
6. De duur van de terbeschikkingstelling wordt berekend over een referentieperiode van een jaar, aanvangend met de terbeschikkingstelling.
Bij die berekening wordt de duur van een eventueel door een te vervangen werknemer vervulde terbeschikkingstelling in aanmerking genomen.
▼M1
7. De leden 1 tot en met 6 vormen geen beletsel voor de toepassing van arbeidsvoorwaarden en -omstandigheden die gunstiger zijn voor de werknemers.
Toeslagen in verband met de detachering worden als onderdeel van de beloning beschouwd, voor zover ze niet worden uitgekeerd als vergoeding van daadwerkelijk in verband met de detachering gemaakte kosten, zoals reis-, maaltijd-, en verblijfkosten. ►C1 De werkgever vergoedt onverminderd lid 1, eerste alinea, onder i), ter beschikking gestelde werknemers voor die uitgaven volgens het voor het dienstverband van de ter beschikking gestelde werknemer geldende nationaal recht en/of de nationale praktijk. ◄
Indien niet uit de arbeidsvoorwaarden en -omstandigheden die van toepassing zijn op het dienstverband blijkt of, en zo ja welke, onderdelen van een toeslag in verband met detachering worden uitgekeerd als vergoeding voor kosten die daadwerkelijk verband houden met de detachering of die onderdeel zijn van de beloning, dan wordt de volledige toeslag geacht te zijn betaald als vergoeding voor kosten.
```

### posting-directive-96-71-consolidated-2020 p-990cd0f9026fe80c794c412b (context by lk-a6a08644-4b09-4c2b-8ba4-7183a911db60)

```text
▼B
8. Onder collectieve arbeidsovereenkomsten of scheidsrechterlijke uitspraken die algemeen verbindend zijn verklaard, worden verstaan de overeenkomsten of uitspraken die moeten worden nageleefd door alle ondernemingen die tot de betrokken beroepsgroep of bedrijfstak behoren en onder het territoriale toepassingsgebied van die overeenkomsten of uitspraken vallen.
▼M1
Bij ontstentenis van, of in aanvulling op, een stelsel voor het algemeen verbindend verklaren van collectieve arbeidsovereenkomsten of scheidsrechterlijke uitspraken als bedoeld in de eerste alinea, kunnen de lidstaten besluiten zich te baseren op:
—
de collectieve arbeidsovereenkomsten of scheidsrechterlijke uitspraken die algemene rechtsgevolgen hebben voor alle gelijksoortige ondernemingen in het betrokken geografische gebied en in de betrokken beroepsgroep of bedrijfstak, en/of
—
de collectieve arbeidsovereenkomsten die gesloten zijn door de op nationaal niveau meest representatieve organisaties van de sociale partners, en die op het gehele nationale grondgebied worden toegepast,
Mits de toepassing daarvan op in artikel 1, lid 1, bedoelde ondernemingen een gelijke behandeling waarborgt wat betreft de aspecten vermeld onder lid 1, eerste alinea, van dit artikel en, in voorkomend geval, ten aanzien van de arbeidsvoorwaarden en -omstandigheden die voor ter beschikking gestelde werknemers moeten worden gewaarborgd overeenkomstig lid 1 bis van dit artikel, van die ondernemingen en de andere in deze alinea bedoelde ondernemingen die zich in een soortgelijke situatie bevinden.
Er is sprake van gelijke behandeling in de zin van dit artikel wanneer nationale ondernemingen die zich in een soortgelijke situatie bevinden:
—
op de plaats van de activiteit of in de betrokken bedrijfstak ten aanzien van de in lid 1, eerste alinea, vermelde aangelegenheden onderworpen zijn aan dezelfde verplichtingen als de in lid 1, alinea 1, van dit artikel bedoelde ondernemingen en, in voorkomend geval, ten aanzien van de arbeidsvoorwaarden en -omstandigheden die aan ter beschikking gestelde werknemers moeten worden gewaarborgd overeenkomstig lid 1 bis van dit artikel, en
—
met dezelfde gevolgen aan deze verplichtingen moeten voldoen.
9. De lidstaten kunnen voorschrijven dat de in artikel 1, lid 1, bedoelde ondernemingen aan in artikel 1, lid 3, onder c), bedoelde werknemers, naast de arbeidsvoorwaarden en -omstandigheden bedoeld in lid 1 ter van dit artikel, andere arbeidsvoorwaarden en -omstandigheden garanderen die voor uitzendkrachten gelden in de lidstaat waar het werk wordt uitgevoerd.
10. Deze richtlijn belet niet dat de lidstaten, met inachtneming van de Verdragen, op grond van de gelijke behandeling, aan nationale ondernemingen en aan de ondernemingen van andere lidstaten arbeidsvoorwaarden en -omstandigheden voorschrijven die betrekking hebben op andere aspecten dan die vermeld in lid 1, eerste alinea, voor zover het gaat om bepalingen van openbare orde.
▼B
```

### posting-directive-96-71-consolidated-2020 p-850d440ba1396f5dc98db8c1 (context by lk-a6a08644-4b09-4c2b-8ba4-7183a911db60)

```text
Artikel 8
Heronderzoek door de Commissie
Uiterlijk op 16 december 2001 onderwerpt de Commissie de wijze van toepassing van de richtlijn aan een nieuw onderzoek, teneinde zo nodig aan de Raad de vereiste wijzigingen voor te stellen.
```

### posting-directive-96-71-consolidated-2020 p-f074a77c6a36bcc51fcbf019 (cited by lk-a6a08644-4b09-4c2b-8ba4-7183a911db60)

```text
Artikel 9
Deze richtlijn is gericht tot de Lid-Staten.
BIJLAGE
▼M1
De in artikel 3, lid 2, bedoelde activiteiten omvatten alle activiteiten in de bouwsector die betrekking hebben op het oprichten, het herstellen, het onderhouden, het verbouwen of het slopen van bouwwerken, en met name de volgende activiteiten:
▼B
1.
Graafwerkzaamheden
2.
Andere grondwerkzaamheden
3.
Bouw
4.
Monteren en demonteren van prefab-elementen
5.
Inrichting of uitrusting
6.
Verbouwing
7.
Restauratie
```

### posting-directive-96-71-consolidated-2020 p-c8b7f8ee9303a0989f01f537 (cited by lk-a6a08644-4b09-4c2b-8ba4-7183a911db60)

```text
8.
Herstelwerkzaamheden
9.
Ontmanteling
10.
Sloop
11.
Groot onderhoud
12.
Klein onderhoud — schilderwerk en schoonmaak
13.
Sanering.
( 1 ) Richtlijn 2014/67/EU van het Europees Parlement en de Raad van 15 mei 2014 inzake de handhaving van Richtlijn 96/71/EG betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten en tot wijziging van Verordening (EU) nr. 1024/2012 betreffende de administratieve samenwerking via het Informatiesysteem interne markt („de IMI-verordening”) Voor de EER relevante tekst (PB L 159 van 28.5.2014, blz. 11).
( 2 ) Richtlijn 2008/104/EG van het Europees Parlement en de Raad van 19 november 2008 betreffende uitzendarbeid (PB L 327 van 5.12.2008, blz. 9).
```

### posting-directive-96-71-consolidated-2020 p-ae344abbead0bee251efd65e (cited by lk-a6a08644-4b09-4c2b-8ba4-7183a911db60)

```text
01996L0071 — NL — 30.07.2020 — 001.001
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B
RICHTLIJN 96/71/EG VAN HET EUROPEES PARLEMENT EN DE RAAD
van 16 december 1996
betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten
(PB L 018 van 21.1.1997, blz. 1)
Gewijzigd bij:
Publicatieblad
nr.
blz.
datum
►M1
RICHTLIJN (EU) 2018/957 VAN HET EUROPEES PARLEMENT EN DE RAAD Voor de EER relevante tekst van 28 juni 2018
L 173
16
9.7.2018
Gerectificeerd bij:
►C1
Rectificatie, PB L 091, 29.3.2019, blz. 77 (2018/957)
```

### posting-directive-96-71-consolidated-2020 p-22804ce3f36fbc92e3a52179 (context by lk-a6a08644-4b09-4c2b-8ba4-7183a911db60)

```text
▼B
RICHTLIJN 96/71/EG VAN HET EUROPEES PARLEMENT EN DE RAAD
van 16 december 1996
betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten
```

### price-indication-order-form-royal-decree-1996-06-30 p-28b496a9275d8c35bb4ad432 (cited by lk-9c1fbc4d-e946-425b-a240-44689505fa36, lk-af703a82-1ade-4da7-ab00-adeba4bf671a)

```text
Art. 17. Het bestek vermeldt :
1° de naam en/of de maatschappelijke benaming, het adres en in voorkomend geval het inschrijvingsnummer van de verkoper in het handelsregister of in het ambachtsregister;
2° de beschrijving en de aard van de te verlenen diensten en eventuele leveringen;
3° de forfaitair berekende prijs of de prijs bepaalbaar door verwijzing naar criteria die een direct verband houden met de aard van de dienst;
4° de datum en de geldigheidsduur van het bestek;
5° de schatting van de duur van de uitvoering.
```

### price-indication-order-form-royal-decree-1996-06-30 p-fccb047e2925b48aeefc69e7 (cited by lk-9c1fbc4d-e946-425b-a240-44689505fa36, lk-af703a82-1ade-4da7-ab00-adeba4bf671a, lk-e50cc514-7fc7-469a-96d2-f49651165cec)

```text
Art. 18. Alvorens een bestek opgesteld wordt, moet de consument ingelicht worden over de prijs van het bestek, tenzij dat kosteloos is.
HOOFDSTUK IV. - De bestelbon.
```

### price-indication-order-form-royal-decree-1996-06-30 p-b3548b807026874df61e4b5b (cited by lk-9c1fbc4d-e946-425b-a240-44689505fa36, lk-e50cc514-7fc7-469a-96d2-f49651165cec)

```text
Art. 19. De bestelbon vermeldt ondermeer :
1. de naam of de benaming, het adres en in voorkomend geval het inschrijvingsnummer van de verkoper in het handelsregister of in het ambachtsregister;
2. de datum en het volgnummer van die bon;
3. een beschrijving die een zekere identificatie van het produkt of de dienst mogelijk maakt;
4. de eenheidsprijs, de hoeveelheid en de totale prijs;
5. het bedrag van het betaalde voorschot;
6. het saldo;
7. de datum of termijn van de levering van het produkt of van het verlenen van de dienst;
8. de handtekening van de verkoper.
HOOFDSTUK V. - Slotbepalingen.
```

### price-indication-order-form-royal-decree-1996-06-30 p-74858ac3a3d881bceb79a3be (context by lk-9c1fbc4d-e946-425b-a240-44689505fa36, lk-af703a82-1ade-4da7-ab00-adeba4bf671a)

```text
Art. 15. Als de consument om de uitvoering van een homogene dienst verzoekt door middel van een communicatietechniek op afstand, buiten een tekoopaanbieding op afstand, zoals bedoeld in artikel 77 van voornoemde wet van 14 juli 1991 moet de verkoper, indien hij bereid is de dienst uit te voeren en indien de consument dit vraagt, hiervan het tarief ter kennis brengen door middel van om het even welk bewijsmiddel en voorafgaand aan het sluiten van de overeenkomst.
Afdeling 2. - Prijsaanduiding van niet-homogene diensten.
```

### price-indication-order-form-royal-decree-1996-06-30 p-5cc4279ed734633a916d50d7 (cited by lk-9c1fbc4d-e946-425b-a240-44689505fa36, lk-af703a82-1ade-4da7-ab00-adeba4bf671a)

```text
Art. 16. In geval van een tekoopaanbieding van niet-homogene diensten van hoofdzakelijk niet-intellectuele aard moet een bestek worden afgeleverd aan de consument, voor zover deze hierom verzoekt en de verkoper bereid is de dienst te verlenen.
```

### price-indication-order-form-royal-decree-1996-06-30 p-579787d13871cdc88d789ac5 (context by lk-9c1fbc4d-e946-425b-a240-44689505fa36, lk-af703a82-1ade-4da7-ab00-adeba4bf671a, lk-e50cc514-7fc7-469a-96d2-f49651165cec)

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
Dossiernummer : 1996063039
Naar boven
Naar boven
```

### price-indication-order-form-royal-decree-1996-06-30 p-c85c45e6e662e31bd4d99e6c (cited by lk-9c1fbc4d-e946-425b-a240-44689505fa36, lk-af703a82-1ade-4da7-ab00-adeba4bf671a, lk-e50cc514-7fc7-469a-96d2-f49651165cec)

```text
Titel
1996011196
30 JUNI 1996. - Koninklijk besluit betreffende de prijsaanduiding van produkten en diensten en de bestelbon. (NOTA : Raadpleging van vroegere versies vanaf 30-07-1996 en tekstbijwerking tot 01-10-2004)
Bron: Economische Zaken
Publicatie: 30 juli 1996
Nummer: 1996011196
bladzijde: 20156
Dossiernummer: 1996-06-30/39
Inwerkingtreding : 1 september 1996
Deze tekst heeft de volgende teksten gewijzigd:
1979012908 1976012202 1975021250 1991011087 1972071020
1 gearchiveerde versie
4 uitvoeringbesluiten
```

### price-indication-order-form-royal-decree-1996-06-30 p-d40957afecd3fed7e4d29701 (context by lk-9c1fbc4d-e946-425b-a240-44689505fa36, lk-af703a82-1ade-4da7-ab00-adeba4bf671a, lk-e50cc514-7fc7-469a-96d2-f49651165cec)

```text
Inhoudstafel
HOOFDSTUK I. - Definities.
```

### price-indication-order-form-royal-decree-1996-06-30 p-92884aae202f35e6927c4110 (context by lk-af703a82-1ade-4da7-ab00-adeba4bf671a)

```text
3. Wasmiddelen.
B. Bouw- knutsel- en tuinmaterialen.
1. Cementen, kalken, plaasters en zand.
2. Isolatieweefsels en isolatiepanelen.
3. Chemische basisproducten zoals kleurstoffen, solventen en zuren.
4. Verven, vernissen en verdunningsmiddelen, uitgezonderd fijne verven voor artisanaal gebruik en onderwijs.
5. Lijmen, uitgezonderd lijmen in tubes.
6. Onderhoudsproducten en bodemverbeterende middelen.
7. Turf, potgrond, compost en de phytosanitaire producten.
8. Zaden met uitzondering van verpakkingen van minder dan 100 g.
9. Kabels.
10. Vlak glas en gelijkgestelde producten.
C. Andere producten.
1. Smeermiddelen en antivries.
2. Folies voor voedingswaren in aluminium, plastiek of papier.
```

### price-indication-order-form-royal-decree-1996-06-30 p-387ee705942ac2ca51014527 (cited by lk-af703a82-1ade-4da7-ab00-adeba4bf671a)

```text
Aanhef
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 14 juli 1991 betreffende de handelspraktijken en de voorlichting en de bescherming van de consument, inzonderheid op de artikelen 6 en 39;
Gelet op de Richtlijn nr. 79/581/EEG van de Raad van 19 juni 1979 inzake de bescherming van de consument op het gebied van de prijsaanduiding van levensmiddelen, gewijzigd bij de Richtlijn nr. 88/315/EEG van 7 juni 1988;
Gelet op de Richtlijn nr. 88/314/EEG van de Raad van 7 juni 1988 inzake de bescherming van de consument op het gebied van de prijsaanduiding van niet voor de voeding bestemde produkten;
Gelet op het advies van de Raad van State;
Op de voordracht van Onze Vice-Eerste Minister en Minister van Economie en van Onze Minister van Landbouw en de Kleine en Middelgrote Ondernemingen,
Hebben Wij besloten en besluiten Wij :
```

### price-indication-order-form-royal-decree-1996-06-30 p-5309cfaf4ba4ed1e3f01a70d (context by lk-af703a82-1ade-4da7-ab00-adeba4bf671a)

```text
Wijziging(en)
Koninklijk Besluit van 21-09-2004 gepubliceerd op 01-10-2004
Gewijzigd artikel :12BIS
Koninklijk Besluit van 07-02-2000 gepubliceerd op 22-02-2000
Gewijzigde artikelen :
1; 6; 7; 8; 9; 10; 11; 12
```

### economic-law-code-2013 p-4db380129ce1933f81b17404 (context by lk-af703a82-1ade-4da7-ab00-adeba4bf671a)

```text
Art. VI.6. [1 Elke reclame voor consumenten die gewag maakt van een prijs, vermeldt die overeenkomstig de voorschriften van de artikelen VI.4 en VI.5, alsmede van de met toepassing van artikel VI.7, 1� vastgestelde bepalingen.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-3207ce69490222401948bf65 (cited by lk-af703a82-1ade-4da7-ab00-adeba4bf671a)

```text
Art. VI.7. [1 Voor de producten of categorie�n van producten die Hij aanwijst, kan de Koning:
1� bijzondere regels stellen inzake de prijsaanduiding;
2� vrijstellen van de verplichting de prijs goed zichtbaar aan te duiden in geval van uitstalling voor verkoop;
3� voor de diensten of de categorie�n van diensten andere dan homogene diensten bepalen in welke gevallen en volgens welke regels een voorafgaand bestek aan de consument moet worden afgeleverd, voor zover deze hierom verzoekt en de onderneming bereid is de dienst te verlenen.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
HOOFDSTUK 2/1. [1 - Betaling door de consument]1
----------
(1)<W 2022-03-17/07, art. 17, 111; Inwerkingtreding : 01-07-2022>
Art. VI.7/1. [3 � 1. Elke onderneming rondt het totaalbedrag dat de consument in speci�n betaalt, af naar het dichtstbijzijnde veelvoud van vijf cent.
� 2. Het is de onderneming ook toegelaten het totaalbedrag af te ronden, wanneer de betaling op een andere wijze dan in speci�n gebeurt.
De Koning kan, bij een besluit, vastgesteld na overleg in de Ministerraad, de afronding voor betalingen op een andere wijze dan in speci�n verplicht stellen, wanneer de vrijwillige afronding ruime toepassing vindt.
� 3. De bepalingen van de paragrafen 1 en 2 zijn enkel van toepassing voor zover:
1� de betaling plaatsvindt in de gelijktijdige, fysieke aanwezigheid van de consument en de onderneming;
2� het totaalbedrag hoger is dan vijf cent;
3� voldaan is aan de voorwaarden van artikel VI.7/2.]3
----------
(1)<Ingevoegd bij W 2014-05-15/02, art. 43, 025; Inwerkingtreding : 01-10-2014; zie KB 2014-09-22/01, art. 1>
(2)<W 2015-12-18/17, art. 49, 029; Inwerkingtreding : 08-01-2016>
(3)<W 2019-05-02/28, art. 4, 077; Inwerkingtreding : 01-12-2019>
```

### economic-law-code-2013 p-db3b87b48527e264c759ada2 (context by lk-af703a82-1ade-4da7-ab00-adeba4bf671a)

```text
Art. VI.7/2. [1 � 1. Wanneer het te betalen totaalbedrag eindigt op 1, 2, 6 of 7 cent, wordt het naar het dichtstbijzijnde lagere veelvoud van 5 cent afgerond.
Wanneer het te betalen totaalbedrag eindigt op 3, 4, 8 of 9 cent, wordt het naar het dichtstbijzijnde hogere veelvoud van 5 cent afgerond.
� 2. Op elk document waarop het te betalen totaalbedrag vermeld staat, vermeldt de onderneming uitdrukkelijk de toegepaste afronding.
� 3. [3 Wanneer de onderneming in toepassing van artikel VI.7/1 de afronding toepast voor andere betalingen dan in speci�n, past ze die toe voor alle andere betaalwijzen.
Bovendien licht ze de consument hiervan in met de volgende boodschap "het totaalbedrag wordt altijd afgerond". Deze boodschap wordt op een duidelijke wijze meegedeeld in de onmiddellijke omgeving van de plaats waar de consument betaalt.]3
� 4. De onderneming past de afronding ook toe op de totaalbedragen die ze [3 in speci�n]3 aan de consument terugbetaalt [2 ...]2. [3 Wanneer ze in toepassing van artikel VI.7/1, � 2, het totaalbedrag ook afrondt bij de betaling op een andere wijze dan in speci�n, past ze de afronding toe voor alle totaalbedragen die ze aan de consument terugbetaalt.]3]1
----------
(1)<Ingevoegd bij W 2014-05-15/02, art. 44, 025; Inwerkingtreding : 01-10-2014; zie KB 2014-09-22/01, art. 1>
(2)<W 2015-12-18/17, art. 50, 029; Inwerkingtreding : 08-01-2016>
(3)<W 2019-05-02/28, art. 5, 077; Inwerkingtreding : 01-12-2019>
Art. VI.7/3.[1 De betaling van het te betalen totaalbedrag dat in overeenstemming met artikel VI. 7/2 werd afgerond, bevrijdt de consument [2 en de onderneming van hun schuld]2.
In afwijking van artikel [3 5.195]3 van het Burgerlijk Wetboek kan het verschil tussen het overeenkomstig artikel VI. 7/2 afgeronde en betaalde totaalbedrag en het totaalbedrag v��r afronding niet worden teruggevorderd.]1
----------
(1)<Ingevoegd bij W 2014-05-15/02, art. 45, 025; Inwerkingtreding : 01-10-2014; zie KB 2014-09-22/01, art. 1>
(2)<W 2015-12-18/17, art. 51, 029; Inwerkingtreding : 08-01-2016>
(3)<W 2022-04-28/25, art. 15, 118; Inwerkingtreding : 01-01-2023>
Art. VI.7/4. [1 Onverminderd artikel VII.30, � 3, stelt de onderneming, wanneer de betaling in euro in gelijktijdige fysieke aanwezigheid van de consument en de onderneming plaatsvindt, aan de consument eveneens een elektronisch betaalmiddel ter beschikking.
Voor de toepassing van dit artikel is het elektronisch betaalmiddel een ander betaalmiddel dan muntstukken en bankbiljetten uitgedrukt in euro, verstrekt door een betalingsdienstaanbieder als bedoeld in artikel I.9, 2�, betreffende de definities van toepassing op boek VII van het Wetboek van economisch recht.]1
----------
(1)<Ingevoegd bij W 2022-03-17/07, art. 18, 111; Inwerkingtreding : 01-07-2022>
```

### price-indication-order-form-royal-decree-1996-06-30 p-2cfdf5687e519acd0c23b55f (context by lk-e50cc514-7fc7-469a-96d2-f49651165cec)

```text
Art. 20. Worden opgeheven :
1° het koninklijk besluit van 10 juli 1972 betreffende de prijsaanduiding gewijzigd door het koninklijk besluit van 30 januari 1975, met uitzondering van artikel 6;
2° het ministerieel besluit van 12 februari 1975 tot gedeeltelijke inwerkingtreding van het koninklijk besluit van 30 januari 1975 betreffende de prijs- en hoeveelheidsaanduiding, gewijzigd door de ministeriële besluiten van 19 januari 1975 en van 25 augustus 1975;
3° het koninklijk besluit van 22 januari 1976 betreffende de meervoudige prijsaanduiding van de te koop aangeboden produkten;
4° het koninklijk besluit van 29 januari 1979 betreffende de aanduiding van prijzen en tarieven in Belgische frank;
5° het koninklijk besluit van 27 februari 1991 betreffende de prijsaanduiding van de produkten die los of voorverpakt in variabele hoeveelheden worden verkocht.
```

### economic-law-code-2013 p-0a8552754d8e7984d3b5efc0 (context by lk-e50cc514-7fc7-469a-96d2-f49651165cec)

```text
Art. VI.87.[1 � 1. De [2 bijzondere raadgevende commissie]2 beveelt aan :
1� de schrapping of wijziging van bedingen en voorwaarden die haar kennelijk het evenwicht tussen de rechten en verplichtingen van de partijen lijken te verstoren, ten nadele van de consument;
2� de invoeging van vermeldingen, bedingen en voorwaarden die haar voor de voorlichting van de consument noodzakelijk lijken of waarvan de ontstentenis haar kennelijk het evenwicht tussen de rechten en verplichtingen van de partijen lijkt te verstoren, ten nadele van de consument;
3� de bedingen en voorwaarden zo op te stellen en op te maken dat de consument de betekenis en de draagwijdte ervan kan begrijpen.
Interprofessionele en bedrijfsgroeperingen of consumentenorganisaties kunnen de [2 bijzondere raadgevende commissie]2 om advies verzoeken over ontwerpen van bedingen of voorwaarden die in tekoopaanbiedingen en in verkopen van producten tussen ondernemingen en consumenten voorkomen.
� 2. In het raam van haar bevoegdheden stelt de [2 bijzondere raadgevende commissie]2 aan de minister wijzigingen in de wetten of verordeningen voor die haar wenselijk lijken.
� 3. De [2 bijzondere raadgevende commissie]2 stelt jaarlijks een verslag op over haar werkzaamheden en maakt dit verslag bekend. Dat verslag omvat onder meer de volledige tekst van de aanbevelingen en voorstellen die zij in de loop van het jaar gedaan heeft.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<KB 2017-12-13/13, art. 10, 055; Inwerkingtreding : 01-01-2018>
HOOFDSTUK 7. - [1 Bestelbon]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-9633cc39458e5ac7a79f5922 (cited by lk-e50cc514-7fc7-469a-96d2-f49651165cec)

```text
Art. VI.88. [1 Bij verkoop is elke onderneming verplicht een bestelbon af te geven wanneer de levering van het goed of de verlening van de dienst, of een deel daarvan, uitgesteld wordt en er door de consument een voorschot wordt betaald.
De gegevens van de bestelbon binden hem die de bon heeft opgemaakt, ongeacht algemene of bijzondere, andere of strijdige voorwaarden.
De Koning kan de vermeldingen vaststellen die op de bestelbon moeten voorkomen.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
HOOFDSTUK 8. - [1 Bewijsstukken]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
```

### economic-law-code-2013 p-cd624a594323484348e4f2e8 (context by lk-e50cc514-7fc7-469a-96d2-f49651165cec)

```text
Art. VI.89.[1 � 1. Elke onderneming die diensten verleent aan de consument is verplicht aan de consument die erom verzoekt, gratis een bewijsstuk af te geven. Deze verplichting vervalt indien de prijs van de dienst werd medegedeeld overeenkomstig artikel VI.3, � 2, of indien een bestek of factuur die de in paragraaf 2 genoemde vermeldingen bevat, wordt afgegeven.
Onder de toepassing van dit artikel vallen niet de overeenkomsten die onder de benaming "forfaitair bedrag" of onder enige andere gelijkwaardige benaming zijn aangegaan en die het verlenen van een dienst tot voorwerp hebben voor een vast totaalbedrag dat v��r de dienstverlening is overeengekomen en dat op deze dienst in zijn geheel betrekking heeft.
� 2. De Koning :
- bepaalt, hetzij op algemene wijze, hetzij voor de diensten of categorie�n van diensten die Hij aanwijst, de vermeldingen die op het bewijsstuk moeten voorkomen;
- kan de diensten of categorie�n van diensten die Hij aanwijst, ontheffen van de toepassing van deze afdeling;
- kan de goederen of categorie�n van goederen aanwijzen waarop deze afdeling van toepassing zal zijn;
- kan, in afwijking van paragraaf 1, voor de diensten of categorie�n van diensten die Hij bepaalt, de onderneming verplichten aan de consument gratis een bewijsstuk af te geven waarvan Hij de vermeldingen en de nadere regels bepaalt.
� 3. De besluiten uitgevaardigd met toepassing van paragraaf 2, vierde gedachtenstreep, worden door de minister onderworpen aan het advies van de [2 bijzondere raadgevende commissie Verbruik]2 en van de Hoge Raad voor de Zelfstandigen en de K.M.O. De minister bepaalt de redelijke termijn waarbinnen het advies moet verstrekt worden. Indien het advies niet verstrekt werd binnen de bepaalde termijn, is het niet meer vereist.]1
----------
(1)<Ingevoegd bij W 2013-12-21/23, art. 3, 009; Inwerkingtreding : 31-05-2014>
(2)<KB 2017-12-13/14, art. 11,11�, 056; Inwerkingtreding : 01-01-2018>
```

### privacy-act-2018 p-a0c2ad44dcb885ef5d90f4cc (context by lk-142fa403-95e3-4391-9e4e-a3a2968f2441)

```text
Art. 8.§ 1. In uitvoering van artikel 9.2.g) van de Verordening worden de hieronder vermelde verwerkingen beschouwd als noodzakelijke verwerkingen om redenen van zwaarwegend algemeen belang :
1° de verwerking door verenigingen met rechtspersoonlijkheid of stichtingen die als statutair hoofddoel de verdediging en de bevordering van de rechten van de mens en van de fundamentele vrijheden hebben, verricht voor de verwezenlijking van dat doel, op voorwaarde dat voor de verwerking een machtiging is verleend door de Koning bij een besluit vastgesteld na overleg in de Ministerraad, na advies van de bevoegde toezichthoudende autoriteit. De Koning kan nadere regels bepalen voor die verwerking;
2° de verwerking beheerd door de stichting van openbaar nut "Stichting voor Vermiste en Seksueel Uitgebuite Kinderen" voor de ontvangst, de overzending aan de gerechtelijke overheid en de opvolging van gegevens betreffende personen die ervan verdacht worden in een bepaald dossier van vermissing of seksuele uitbuiting, [1 een misdrijf]1 te hebben begaan;
3° de verwerking van persoonsgegevens die het seksuele leven betreffen, verricht door een vereniging met rechtspersoonlijkheid of door een stichting met als statutair hoofddoel de evaluatie, de begeleiding en de behandeling van personen van wie het seksueel gedrag gekwalificeerd kan worden als een misdrijf en die voor de verwezenlijking van dat doel door de bevoegde overheid worden erkend en gesubsidieerd. Voor dergelijke verwerkingen, waarvan de bedoeling moet bestaan in de evaluatie, begeleiding en behandeling van de in deze paragraaf bedoelde personen en de verwerking uitsluitend persoonsgegevens betreft die, wanneer ze het seksueel leven betreffen, enkel betrekking hebben op laatstgenoemde personen, moet door de Koning bij een in een Ministerraad overlegd besluit, na advies van de bevoegde toezichthoudende autoriteit, een bijzondere, individuele machtiging worden verleend.
Het in het eerste lid, 3°, bedoelde besluit verduidelijkt de duur van de machtiging, de nadere regels voor de gegevensverwerking, de nadere regels voor de controle van de vereniging of stichting door de bevoegde overheid en de wijze waarop door deze overheid aan de bevoegde toezichthoudende autoriteit verslag uitbrengt over de verwerking van persoonsgegevens in het kader van de verleende machtiging.
Behoudens bijzondere wettelijke bepalingen is de verwerking van genetische en biometrische gegevens door deze verenigingen en stichtingen, met als doel het op een unieke wijze identificeren van een fysieke persoon, verboden.
§ 2. De verwerkingsverantwoordelijke en, in voorkomend geval, de verwerker stellen een lijst op van de categorieën van personen die toegang hebben tot de persoonsgegevens, met een beschrijving van hun hoedanigheid ten opzichte van de verwerking van de beoogde gegevens. Deze lijst wordt ter beschikking gehouden van de bevoegde toezichthoudende autoriteit.
De verwerkingsverantwoordelijke en, in voorkomend geval, de verwerker zorgen dat de aangewezen personen door een wettelijke of statutaire verplichting, of door een evenwaardige contractuele bepaling, ertoe gehouden zijn het vertrouwelijke karakter van de betrokken gegevens in acht te nemen.
§ 3. De stichting bedoeld in paragraaf 1, eerste lid, 2°, kan geen bestand houden betreffende personen die ervan verdacht worden [1 een misdrijf]1 te hebben begaan of van veroordeelde personen. Zij wijst een functionaris voor gegevensbescherming aan.
----------
(1)<W 2026-03-30/01, art. 188, 009; Inwerkingtreding : 01-09-2026>
```

### privacy-act-2018 p-603efce9e299c0f04265285e (cited by lk-142fa403-95e3-4391-9e4e-a3a2968f2441)

```text
Art. 9. In uitvoering van artikel 9.4 van de Verordening neemt de verwerkingsverantwoordelijke, bij de verwerking van genetische, biometrische of gezondheidsgegevens, bovendien de volgende maatregelen :
1° hij of, in voorkomend geval, de verwerker wijst de categorieën van personen die toegang hebben tot de persoonsgegevens, aan waarbij hun hoedanigheid ten opzichte van de verwerking van de betrokken gegevens nauwkeurig wordt omschreven;
2° hij of, in voorkomend geval, de verwerker houdt de lijst van de aldus aangewezen categorieën van personen ter beschikking houden van de bevoegde toezichthoudende autoriteit;
3° hij zorgt ervoor dat de aangewezen personen door een wettelijke of statutaire verplichting, of door een evenwaardige contractuele bepaling ertoe gehouden zijn het vertrouwelijk karakter van de betrokken gegevens in acht te nemen.
```

### privacy-act-2018 p-73580544296c7dd00f07dcc2 (context by lk-142fa403-95e3-4391-9e4e-a3a2968f2441)

```text
Art. 10. § 1. In uitvoering van artikel 10 van de Verordening wordt de verwerking van persoonsgegevens betreffende strafrechtelijke veroordelingen en strafrechtelijke inbreuken of daarmee verband houdende veiligheidsmaatregelen uitgevoerd :
1° door natuurlijke personen of door privaatrechtelijke of publiekrechtelijke rechtspersonen voor zover dat noodzakelijk is voor het beheer van hun eigen geschillen; of
2° door advocaten of andere juridische raadgevers in zoverre de verdediging van de belangen van hun cliënten dit vereist; of
3° door andere personen, indien de verwerking noodzakelijk is voor redenen van zwaarwegend algemeen belang voor het vervullen van taken van algemeen belang die door of krachtens een wet, een decreet, een ordonnantie of het recht van de Europese Unie zijn vastgesteld; of
4° voor zover de verwerking noodzakelijk is voor wetenschappelijk, historisch of statistisch onderzoek of met het oog op archivering; of
5° indien de betrokkene uitdrukkelijke schriftelijke toestemming heeft gegeven voor de verwerking van die persoonsgegevens voor een of meer welbepaalde doeleinden en de verwerking tot die doeleinden blijft beperkt; of
6° indien de verwerking betrekking heeft op de persoonsgegevens die kennelijk door de betrokkene op eigen initiatief openbaar zijn gemaakt voor een of meer welbepaalde doeleinden en de verwerking tot die doeleinden blijft beperkt.
§ 2. De verwerkingsverantwoordelijke en, in voorkomend geval, de verwerker stellen een lijst op van de categorieën van personen die toegang hebben tot de persoonsgegevens, met een beschrijving van hun hoedanigheid ten opzichte van de verwerking van de beoogde gegevens. Deze lijst wordt ter beschikking gehouden van de bevoegde toezichthoudende autoriteit.
De verwerkingsverantwoordelijke en, in voorkomend geval, de verwerker zorgen dat de aangewezen personen door een wettelijke of statutaire verplichting, of door een evenwaardige contractuele bepaling, ertoe gehouden zijn het vertrouwelijke karakter van de betrokken gegevens in acht te nemen.
```

### gdpr-2016-679 p-f77bb0579d13b221203b05dc (context by lk-142fa403-95e3-4391-9e4e-a3a2968f2441)

```text
Artikel 9
Verwerking van bijzondere categorieën van persoonsgegevens
1. Verwerking van persoonsgegevens waaruit ras of etnische afkomst, politieke opvattingen, religieuze of levensbeschouwelijke overtuigingen, of het lidmaatschap van een vakbond blijken, en verwerking van genetische gegevens, biometrische gegevens met het oog op de unieke identificatie van een persoon, of gegevens over gezondheid, of gegevens met betrekking tot iemands seksueel gedrag of seksuele gerichtheid zijn verboden.
2. Lid 1 is niet van toepassing wanneer aan een van de onderstaande voorwaarden is voldaan:
a)
de betrokkene heeft uitdrukkelijke toestemming gegeven voor de verwerking van die persoonsgegevens voor een of meer welbepaalde doeleinden, behalve indien in Unierecht of lidstatelijk recht is bepaald dat het in lid 1 genoemde verbod niet door de betrokkene kan worden opgeheven;
b)
de verwerking is noodzakelijk met het oog op de uitvoering van verplichtingen en de uitoefening van specifieke rechten van de verwerkingsverantwoordelijke of de betrokkene op het gebied van het arbeidsrecht en het socialezekerheids- en socialebeschermingsrecht, voor zover zulks is toegestaan bij Unierecht of lidstatelijk recht of bij een collectieve overeenkomst op grond van lidstatelijk recht die passende waarborgen voor de grondrechten en de fundamentele belangen van de betrokkene biedt;
c)
de verwerking is noodzakelijk ter bescherming van de vitale belangen van de betrokkene of van een andere natuurlijke persoon indien de betrokkene fysiek of juridisch niet in staat is zijn toestemming te geven;
d)
de verwerking wordt verricht door een stichting, een vereniging of een andere instantie zonder winstoogmerk die op politiek, levensbeschouwelijk, godsdienstig of vakbondsgebied werkzaam is, in het kader van haar gerechtvaardigde activiteiten en met passende waarborgen, mits de verwerking uitsluitend betrekking heeft op de leden of de voormalige leden van de instantie of op personen die in verband met haar doeleinden regelmatig contact met haar onderhouden, en de persoonsgegevens niet zonder de toestemming van de betrokkenen buiten die instantie worden verstrekt;
e)
de verwerking heeft betrekking op persoonsgegevens die kennelijk door de betrokkene openbaar zijn gemaakt;
f)
de verwerking is noodzakelijk voor de instelling, uitoefening of onderbouwing van een rechtsvordering of wanneer gerechten handelen in het kader van hun rechtsbevoegdheid;
g)
de verwerking is noodzakelijk om redenen van zwaarwegend algemeen belang, op grond van Unierecht of lidstatelijk recht, waarbij de evenredigheid met het nagestreefde doel wordt gewaarborgd, de wezenlijke inhoud van het recht op bescherming van persoonsgegevens wordt geëerbiedigd en passende en specifieke maatregelen worden getroffen ter bescherming van de grondrechten en de fundamentele belangen van de betrokkene;
h)
de verwerking is noodzakelijk voor doeleinden van preventieve of arbeidsgeneeskunde, voor de beoordeling van de arbeidsgeschiktheid van de werknemer, medische diagnosen, het verstrekken van gezondheidszorg of sociale diensten of behandelingen dan wel het beheren van gezondheidszorgstelsels en -diensten of sociale stelsels en diensten, op grond van Unierecht of lidstatelijk recht, of uit hoofde van een overeenkomst met een gezondheidswerker en behoudens de in lid 3 genoemde voorwaarden en waarborgen;
```

### gdpr-2016-679 p-badb9f7c819a6271f9a94245 (cited by lk-142fa403-95e3-4391-9e4e-a3a2968f2441)

```text
i)
de verwerking is noodzakelijk om redenen van algemeen belang op het gebied van de volksgezondheid, zoals bescherming tegen ernstige grensoverschrijdende gevaren voor de gezondheid of het waarborgen van hoge normen inzake kwaliteit en veiligheid van de gezondheidszorg en van geneesmiddelen of medische hulpmiddelen, op grond van Unierecht of lidstatelijk recht waarin passende en specifieke maatregelen zijn opgenomen ter bescherming van de rechten en vrijheden van de betrokkene, met name van het beroepsgeheim;
j)
de verwerking is noodzakelijk met het oog op archivering in het algemeen belang, wetenschappelijk of historisch onderzoek of statistische doeleinden overeenkomstig artikel 89, lid 1, op grond van Unierecht of lidstatelijk recht, waarbij de evenredigheid met het nagestreefde doel wordt gewaarborgd, de wezenlijke inhoud van het recht op bescherming van persoonsgegevens wordt geëerbiedigd en passende en specifieke maatregelen worden getroffen ter bescherming van de grondrechten en de belangen van de betrokkene.
3. De in lid 1 bedoelde persoonsgegevens mogen worden verwerkt voor de in lid 2, punt h), genoemde doeleinden wanneer die gegevens worden verwerkt door of onder de verantwoordelijkheid van een beroepsbeoefenaar die krachtens Unierecht of lidstatelijk recht of krachtens door nationale bevoegde instanties vastgestelde regels aan het beroepsgeheim is gebonden, of door een andere persoon die eveneens krachtens Unierecht of lidstatelijk recht of krachtens door nationale bevoegde instanties vastgestelde regels tot geheimhouding is gehouden.
4. De lidstaten kunnen bijkomende voorwaarden, waaronder beperkingen, met betrekking tot de verwerking van genetische gegevens, biometrische gegevens of gegevens over gezondheid handhaven of invoeren.
```

### gdpr-2016-679 p-9f2240b8152a5e63d28971b0 (context by lk-142fa403-95e3-4391-9e4e-a3a2968f2441)

```text
Artikel 10
Verwerking van persoonsgegevens betreffende strafrechtelijke veroordelingen en strafbare feiten
Persoonsgegevens betreffende strafrechtelijke veroordelingen en strafbare feiten of daarmee verband houdende veiligheidsmaatregelen mogen op grond van artikel 6, lid 1, alleen worden verwerkt onder toezicht van de overheid of indien de verwerking is toegestaan bij Unierechtelijke of lidstaatrechtelijke bepalingen die passende waarborgen voor de rechten en vrijheden van de betrokkenen bieden. Omvattende registers van strafrechtelijke veroordelingen mogen alleen worden bijgehouden onder toezicht van de overheid.
```

### privacy-act-2018 p-4e45a3f582a2fc1f704de13e (context by lk-142fa403-95e3-4391-9e4e-a3a2968f2441, lk-1cc2ef67-b729-4ef5-bb0e-8c14b1de7d2c, lk-24e86abd-861b-4ed4-b4f8-92a4a215a809)

```text
Artikel 15, § 3, van de wet van 25 december 2016 betreffende de verwerking van passagiersgegevens wordt opgeheven.
HOOFDSTUK III. - Inwerkingtreding en overgangsbepalingen
```

### privacy-act-2018 p-b3881941a63e92065c607bb6 (cited by lk-142fa403-95e3-4391-9e4e-a3a2968f2441, lk-1cc2ef67-b729-4ef5-bb0e-8c14b1de7d2c, lk-24e86abd-861b-4ed4-b4f8-92a4a215a809)

```text
Art. 281. Deze wet treedt in werking de dag waarop ze in het Belgisch Staatsblad wordt bekendgemaakt.
In afwijking van het eerste lid treedt artikel 20 in werking op de eerste dag van de maand die volgt op het verstrijken van een termijn van zes maanden die ingaat de dag na de bekendmaking van deze wet in het Belgisch Staatsblad.
```

### privacy-act-2018 p-b904f9a5f8332dbb9aac4477 (context by lk-142fa403-95e3-4391-9e4e-a3a2968f2441, lk-1cc2ef67-b729-4ef5-bb0e-8c14b1de7d2c, lk-24e86abd-861b-4ed4-b4f8-92a4a215a809)

```text
Art. 282. De wettelijke verplichtingen zoals vastgelegd in de Verordening en in deze wet doen geen afbreuk aan de rechtsgeldigheid van de persoonsgegevensverwerkingen die de verwerkingsverantwoordelijke of de verwerker heeft verricht vóór de inwerkingtreding van voormelde verplichtingen.
```

### privacy-act-2018 p-f73dce51b5e949546d38e9d3 (context by lk-142fa403-95e3-4391-9e4e-a3a2968f2441, lk-1cc2ef67-b729-4ef5-bb0e-8c14b1de7d2c, lk-24e86abd-861b-4ed4-b4f8-92a4a215a809)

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
Dossiernummer : 2018073046
Naar boven
Naar boven
```

### privacy-act-2018 p-21289a5bc73c89b6f3c174b0 (cited by lk-142fa403-95e3-4391-9e4e-a3a2968f2441, lk-1cc2ef67-b729-4ef5-bb0e-8c14b1de7d2c, lk-24e86abd-861b-4ed4-b4f8-92a4a215a809)

```text
Titel
2018040581
30 JULI 2018. - Wet betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens(NOTA : Raadpleging van vroegere versies vanaf 05-09-2018 en tekstbijwerking tot 02-04-2026)
Bron: Justitie - Binnenlandse Zaken - Landsverdediging
Publicatie: 5 september 2018
Nummer: 2018040581
bladzijde: 68616
Dossiernummer: 2018-07-30/46
Inwerkingtreding :
5 september 2018 (Art.254) (Art.255) (Art.256) (Art.257) (Art.258) (Art.259) (Art.260 (Art.261) (Art.262) (Art.263) (Art.264) (Art.265) (Art.266) (Art.267) (Art.268) (Art.269) (Art.270) (Art.272) (Art.273) (Art.274) (Art.275) (Art.276) (Art.277) (Art.278) (Art.279) (Art.280) (Art.281) .
1 april 2019 (Art.20)
Deze tekst heeft de volgende teksten gewijzigd:
1993009167 2001009176 2003014296 2017031916 1991009963 2017010166
8 gearchiveerde versies
16 uitvoeringbesluiten
```

### privacy-act-2018 p-63bb77713923fcf94ea31bbd (context by lk-142fa403-95e3-4391-9e4e-a3a2968f2441, lk-1cc2ef67-b729-4ef5-bb0e-8c14b1de7d2c, lk-24e86abd-861b-4ed4-b4f8-92a4a215a809)

```text
Inhoudstafel
VOORAFGAANDE TITEL. - Inleidende bepalingen
```

### privacy-act-2018 p-5c476ae8a8995b15d860c98e (context by lk-15f6b333-bee1-4568-90da-c9b0de998b24)

```text
Art. 221. § 1. De corrigerende bevoegdheden van de toezichthoudende autoriteit krachtens artikel 58.2 van de Verordening zijn tevens van toepassing op de artikelen 7 tot 10, 20 tot 24, 28 tot 70 van titel 2 en op titel 4 van deze wet.
Onverminderd bijzondere bepalingen, is het eerste lid niet van toepassing op de verwerkingen van door artikel 26, 7°, b), bedoelde bevoegde overheden in de uitoefening van hun rechterlijke taken.
§ 2. Het artikel 83 van de Verordening is niet van toepassing op de overheid en hun aangestelden of gemachtigden, tenzij het gaat om een publiekrechtelijke rechtspersoon die goederen of diensten aanbiedt op een markt.
HOOFDSTUK II. - Strafsancties
```

### privacy-act-2018 p-d69a791731925672e87d4297 (cited by lk-15f6b333-bee1-4568-90da-c9b0de998b24)

```text
Art. 222.De verwerkingsverantwoordelijke of de verwerker, zijn aangestelde of gemachtigde, de bevoegde overheid, zoals bedoeld in titels 1 en 2, wordt gestraft met een [1 straf van niveau 1, waarbij in afwijking van de artikelen 36 en 38 van het Strafwetboek de geldboete ten hoogste 120.000 euro bedraagt]1 wanneer :
1° de persoonsgegevens verwerkt worden zonder wettelijke basis in overeenstemming met artikel 6 van de Verordening en de artikelen 29, § 1, en 33, § 1, van deze wet, inbegrepen de voorwaarden voor de toestemming en verdere verwerking;
2° de persoonsgegevens verwerkt worden in overtreding van de voorwaarden opgelegd door artikel 5 van de Verordening en artikel 28 van deze wet, met ernstige nalatigheid of kwaadwillig;
3° de verwerking waartegen ingevolge artikel 21.1 van de Verordening bezwaar is gemaakt, wordt gehandhaafd zonder dwingende wettige redenen;
4° de doorgifte van persoonsgegevens aan een ontvanger in een derde land of een internationale organisatie, gebeurt in overtreding van de waarborgen, voorwaarden of uitzonderingen voorzien in de artikelen 44 tot 49 van de Verordening of de artikelen 66 tot 70 van deze wet met ernstige nalatigheid of kwaadwillig;
5° de door de toezichthoudende autoriteit vastgestelde corrigerende maatregel voor de tijdelijke of definitieve beperking van stromen in overeenstemming met artikel 58.2.f) van de Verordening niet wordt gerespecteerd;
6° de door de toezichthoudende autoriteit vastgestelde corrigerende maatregel in de zin van artikel 58.2.d) van de Verordening niet wordt gerespecteerd;
7° de wettelijke verificatie- en controle-opdrachten van de bevoegde toezichthoudende overheid, haar leden of deskundigen werden belemmerd;
8° weerspannigheid, in de zin van artikel 269 van het Strafwetboek, werd gepleegd ten aanzien van de leden van de toezichthoudende autoriteit;
9° de certificering bedoeld in artikel 42 van de Verordening wordt opgeëist of certificeringszegels voor gegevensbescherming worden openbaar gebruikt, ook al zijn die certificeringen, zegels of merktekens niet afgeleverd door een geaccrediteerde entiteit of worden ze gebruikt nadat de geldigheid van de certificering, de zegel of het merkteken is verlopen;
10° de certificering bedoeld in artikel 42 van de Verordening is verkregen op basis van valse documenten of onjuiste documenten;
11° taken worden uitgevoerd als een certificeringsorgaan, ook al is deze niet geaccrediteerd door de bevoegde nationale accreditatie-instantie;
12° het certificeringsorgaan niet voldoet aan de beginselen en taken waaraan het onderworpen is, zoals bepaald in de artikelen 42 en 43 van de Verordening;
13° de taken van het in artikel 41 van de Verordening bedoelde orgaan worden uitgevoerd zonder accreditatie van de bevoegde toezichthoudende autoriteit;
14° het geaccrediteerde orgaan bedoeld in artikel 41 van de Verordening niet de passende maatregelen heeft genomen in geval van een inbreuk op de gedragscode zoals bedoeld in artikel 41.4 van de Verordening.
----------
(1)<W 2026-03-30/01, art. 194, 009; Inwerkingtreding : 01-09-2026>
```

### privacy-act-2018 p-5d4a5fd7dc7660ab9e300765 (context by lk-15f6b333-bee1-4568-90da-c9b0de998b24)

```text
Art. 223.Met een [1 straf van niveau 1, waarbij in afwijking van de artikelen 36 en 38 van het Strafwetboek de geldboete ten hoogste 240.000 euro bedraagt]1 wordt de verwerkingsverantwoordelijke bedoeld in titel 1, de verwerker of de persoon die handelt onder hun gezag gestraft die :
1° de betrokkene, als gevolg van zijn nalatigheid voor zover deze ernstig is, of kwaadwillig, heeft ingelicht over het bestaan van een persoonsgegeven dat hem aangaat dat afkomstig is van een overheid bedoeld in titel 3 in overtreding van artikel 11, terwijl hij de oorsprong van het gegeven kende en hij zich niet bevond in één van de gevallen bedoeld in artikel 11, § 2, eerste lid, 1° of 2° ;
2° de betrokkene, als gevolg van zijn nalatigheid voor zover deze ernstig is, of kwaadwillig, heeft ingelicht dat een overheid bedoeld in titel 3 de ontvanger is van één van zijn persoonsgegevens in overtreding van artikel 12.
----------
(1)<W 2026-03-30/01, art. 195, 009; Inwerkingtreding : 01-09-2026>
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-99be18d55ebe3c9311fea0df (context by lk-15f6b333-bee1-4568-90da-c9b0de998b24)

```text
Art. 193. In artikel 203, 1°, van dezelfde wet worden de woorden "artikel 458" vervangen door de woorden "artikel 352".
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-2fc9fa9acc19e1dffb531618 (cited by lk-15f6b333-bee1-4568-90da-c9b0de998b24)

```text
Art. 194. In artikel 222 van dezelfde wet worden de volgende wijzigingen aangebracht:
1° in de inleidende zin worden de woorden "geldboete van tweehonderdvijftig euro tot vijftienduizend euro" vervangen door de woorden "straf van niveau 1, waarbij in afwijking van de artikelen 36 en 38 van het Strafwetboek de geldboete ten hoogste 120.000 euro bedraagt";
2° in de bepaling onder 8° worden de woorden "artikel 269" vervangen door de woorden "artikel 644, eerste lid,".
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-66411b876060585554dcd5f9 (context by lk-15f6b333-bee1-4568-90da-c9b0de998b24)

```text
Art. 195. In artikel 223 van dezelfde wet worden de woorden "geldboete van vijfhonderd euro tot dertigduizend euro" vervangen door de woorden "straf van niveau 1, waarbij in afwijking van de artikelen 36 en 38 van het Strafwetboek de geldboete ten hoogste 240.000 euro bedraagt".
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-8bef1c374937c6809beb111c (context by lk-15f6b333-bee1-4568-90da-c9b0de998b24)

```text
Art. 259. De wet van 22 mei 2014 ter bestrijding van seksisme in de openbare ruimte en tot aanpassing van de wet van 10 mei 2007 ter bestrijding van discriminatie teneinde de daad van discriminatie te bestraffen wordt opgeheven.
TITEL 3. - Inwerkingtreding
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-87a02af45e3e60eec1d24311 (cited by lk-15f6b333-bee1-4568-90da-c9b0de998b24)

```text
Art. 260. Deze wet, met uitzondering van de hoofdstukken 44 tot 49 en artikel 254, treedt in werking op de datum van de inwerkingtreding van de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en van de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek.
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-8cf40e9a7992a83b34cbc211 (context by lk-15f6b333-bee1-4568-90da-c9b0de998b24)

```text
Art. 261. Hoofdstukken 44 tot 49 en artikel 261 treden in werking op de dag die volgt op de datum van de publicatie van deze wet.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-aacf61062e4819fb2ca9069c (context by lk-15f6b333-bee1-4568-90da-c9b0de998b24)

```text
Art. 2. De hiernavolgende bepalingen vormen boek I van het Strafwetboek:
"Boek 1. Algemene regels van het strafrecht
Hoofdstuk 1. Strafwet Artikel 1. Legaliteitsbeginsel
Niemand kan worden gestraft voor een misdrijf waarvan de bestanddelen niet in de wet worden omschreven.
Niemand kan worden gestraft met een straf waarin de wet niet voorziet.
Dit artikel staat niet in de weg aan de berechting en bestraffing van iemand die schuldig is aan een handelen of nalaten dat, ten tijde van het handelen of nalaten, een misdrijf was overeenkomstig de algemene beginselen die door de internationale volkerengemeenschap worden erkend.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-dfc34090c97f54c48e6d52ac (cited by lk-15f6b333-bee1-4568-90da-c9b0de998b24)

```text
Art. 2. Toepassing van de strafwet in de tijd
Niemand kan worden bestraft voor een handelen of nalaten dat niet bij wet strafbaar was ten tijde van dat handelen of nalaten.
Evenmin kan een zwaardere hoofd- of bijkomende straf worden opgelegd dan die waarin ten tijde van het plegen van het misdrijf bij wet was voorzien.
In geval van wijziging van de strafwet na het plegen van het misdrijf gelden de voor de dader meest gunstige bepalingen.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-2c9922a455045150e2f31e77 (context by lk-15f6b333-bee1-4568-90da-c9b0de998b24)

```text
Art. 3. Toepassing van de strafwet in de ruimte
Behoudens de bij wet bepaalde uitzonderingen wordt het misdrijf, op Belgisch grondgebied door Belgen of vreemdelingen gepleegd, bestraft overeenkomstig de bepalingen van de Belgische wetten.
Het misdrijf, buiten het Belgisch grondgebied door Belgen of vreemdelingen gepleegd, wordt in België niet bestraft, behoudens in de bij wet bepaalde gevallen.
Het misdrijf is op het grondgebied van het Rijk gepleegd wanneer een van de constitutieve of verzwarende bestanddelen ervan materieel op dat grondgebied heeft plaatsgevonden.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-09eba1770ed4e4740768fcb3 (context by lk-15f6b333-bee1-4568-90da-c9b0de998b24)

```text
Art. 34. Noodweerexces
Er is noodweerexces wanneer iemand op een onevenredige of niet noodzakelijke wijze reageert op een onrechtmatige, ernstige en ogenblikkelijke aanval tegen zijn persoon of tegen de persoon van een derde en deze reactie in direct causaal verband stond met de hevige gemoedsbeweging die door de aanval werd veroorzaakt.
Indien het misdrijf werd gepleegd met noodweerexces wordt de straf vervangen door een straf van niveau 3 indien op het gepleegde misdrijf een straf van niveau 8 of 7 is gesteld, door een straf van niveau 2 indien op het gepleegde misdrijf een straf van niveau 6, 5 of 4 is gesteld, en door een straf van niveau 1 indien op het gepleegde misdrijf een straf van niveau 3 of 2 is gesteld.
Indien op het gepleegde misdrijf een straf van niveau 1 is voorzien, moet de rechter die verschoningsgrond in overweging nemen bij het bepalen van de straf, die vervangen kan worden door een op het misdrijf gestelde bijkomende straf.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-7ea4c9161d0067fdb1c1ef8e (cited by lk-15f6b333-bee1-4568-90da-c9b0de998b24)

```text
Art. 35. Minderjarigheid
Indien de dader minderjarig is op het ogenblik van het aannemen van de strafbare gedraging, wordt de door de wet voorziene straf vervangen door een straf van het onmiddellijk lagere niveau. Indien het gaat om een misdrijf waarop in de wet een straf van niveau 1 is gesteld, spreekt de rechter deze straf uit of, wanneer de wet voorziet in een bijkomende straf, kan hij deze bijkomende straf opleggen in plaats van deze hoofdstraf indien hij dit een gepaste straf acht.
Afdeling 3. Op natuurlijke personen toepasselijke straffen
```

### criminal-code-book-1-introduction-act-2024-02-29 p-e5cdd8b34dc2904f7a1e8667 (cited by lk-15f6b333-bee1-4568-90da-c9b0de998b24)

```text
Art. 36. Hoofdstraffen
De straf van niveau 8 bestaat uit levenslange gevangenisstraf of een behandeling onder vrijheidsberoving van meer dan achttien jaar tot ten hoogste twintig jaar. Bij aanneming van verzachtende omstandigheden wordt die straf vervangen door een van de straffen van niveau 7, 6, 5, 4 of 3.
De straf van niveau 7 bestaat uit een gevangenisstraf van meer dan twintig jaar tot ten hoogste dertig jaar of een behandeling onder vrijheidsberoving van meer dan zestien jaar tot ten hoogste achttien jaar. Bij aanneming van verzachtende omstandigheden wordt die straf vervangen door een van de straffen van niveau 6, 5, 4 of 3.
De straf van niveau 6 bestaat uit een gevangenisstraf van meer dan vijftien jaar tot ten hoogste twintig jaar of een behandeling onder vrijheidsberoving van meer dan elf jaar tot ten hoogste zestien jaar. Bij aanneming van verzachtende omstandigheden wordt die straf vervangen door een van de straffen van niveau 5, 4, 3 of 2.
De straf van niveau 5 bestaat uit een gevangenisstraf van meer dan tien jaar tot ten hoogste vijftien jaar of een behandeling onder vrijheidsberoving van meer dan zes jaar tot ten hoogste elf jaar. Bij aanneming van verzachtende omstandigheden wordt die straf vervangen door een van de straffen van niveau 4, 3 of 2.
De straf van niveau 4 bestaat uit een gevangenisstraf van meer dan vijf jaar tot ten hoogste tien jaar of een behandeling onder vrijheidsberoving van meer dan vier jaar tot ten hoogste zes jaar. Bij aanneming van verzachtende omstandigheden wordt die straf vervangen door een van de straffen van niveau 3 of 2.
De straf van niveau 3 bestaat uit een gevangenisstraf van meer dan drie jaar tot ten hoogste vijf jaar of een behandeling onder vrijheidsberoving van meer dan twee jaar tot ten hoogste vier jaar. Bij aanneming van verzachtende omstandigheden wordt die straf vervangen door een van de straffen van niveau 2 of 1.
De straf van niveau 2 bestaat uit een van de volgende straffen:
1° de gevangenisstraf van zes maanden tot ten hoogste drie jaar;
2° de behandeling onder vrijheidsberoving van zes maanden tot ten hoogste twee jaar;
3° de straf onder elektronisch toezicht van een maand tot ten hoogste een jaar;
4° de werkstraf van meer dan honderdtwintig uur tot ten hoogste driehonderd uur;
5° de probatiestraf van meer dan twaalf maanden tot ten hoogste twee jaar;
6° de veroordeling bij schuldigverklaring.
Bij aanneming van verzachtende omstandigheden wordt de straf van niveau 2 vervangen door een van de straffen van niveau 1.
De straf van niveau 1 bestaat uit een van de volgende straffen:
1° de geldboete van 200 euro tot ten hoogste 20.000 euro;
2° de werkstraf van twintig uur tot ten hoogste honderdtwintig uur;
3° de probatiestraf van zes maanden tot ten hoogste twaalf maanden;
4° de verbeurdverklaring, met inbegrip van de verruimde verbeurdverklaring;
```

### criminal-code-book-1-introduction-act-2024-02-29 p-09892c27c0214f81e12315f4 (cited by lk-15f6b333-bee1-4568-90da-c9b0de998b24)

```text
5° de geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel;
6° de veroordeling bij schuldigverklaring.
Wanneer de wet voorziet in een bijkomende straf voor een misdrijf dat wordt bestraft met een hoofdstraf van niveau 1, kan de rechter bij aanneming van verzachtende omstandigheden die bijkomende straf uitspreken in plaats van de hoofdstraf.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-528951bb091f0dbc9c5cedba (cited by lk-15f6b333-bee1-4568-90da-c9b0de998b24)

```text
Art. 37. Bijkomende straffen
In de door de wet bepaalde gevallen en zonder afbreuk te doen aan de in de bijzondere wetten bepaalde straffen, zijn de op de misdrijven toepasselijke bijkomende straffen:
1° de verlengde opvolging;
2° de geldboete;
3° de verbeurdverklaring;
4° de verruimde verbeurdverklaring;
5° de geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel;
6° de ontzetting uit bepaalde burgerlijke en politieke rechten;
7° het beroepsverbod;
8° de bekendmaking van de beslissing houdende veroordeling;
9° de sluiting van de inrichting;
10° het verval van het recht tot sturen;
11° het verblijfs-, plaats- of contactverbod.
Afdeling 4. Op rechtspersonen toepasselijke straffen
```

### criminal-code-book-1-introduction-act-2024-02-29 p-257c8a997bf1e58b58c4c415 (cited by lk-15f6b333-bee1-4568-90da-c9b0de998b24)

```text
Art. 38. Hoofdstraffen
De straf van niveau 8 bestaat uit een geldboete van meer dan 4.000.000 euro tot ten hoogste 5.760.000 euro. Bij aanneming van verzachtende omstandigheden wordt die straf vervangen door een van de straffen van niveau 7, 6, 5, 4 of 3.
De straf van niveau 7 bestaat uit een geldboete van meer dan 1.600.000 euro tot ten hoogste 4.000.000 euro. Bij aanneming van verzachtende omstandigheden wordt die straf vervangen door een van de straffen van niveau 6, 5, 4 of 3.
De straf van niveau 6 bestaat uit een geldboete van meer dan 1.200.000 euro tot ten hoogste 1.600.000 euro. Bij aanneming van verzachtende omstandigheden wordt die straf vervangen door een van de straffen van niveau 5, 4, 3 of 2.
De straf van niveau 5 bestaat uit een geldboete van meer dan 800.000 euro tot ten hoogste 1.200.000 euro. Bij aanneming van verzachtende omstandigheden wordt die straf vervangen door een van de straffen van niveau 4, 3 of 2.
De straf van niveau 4 bestaat uit een geldboete van meer dan 600.000 euro tot ten hoogste 800.000 euro. Bij aanneming van verzachtende omstandigheden wordt die straf vervangen door een van de straffen van niveau 3 of 2.
De straf van niveau 3 bestaat uit een geldboete van meer dan 360.000 euro tot ten hoogste 600.000 euro. Bij aanneming van verzachtende omstandigheden wordt die straf vervangen door een van de straffen van niveau 2 of 1.
De straf van niveau 2 bestaat uit een van de volgende straffen:
1° de geldboete van meer dan 20.000 euro tot ten hoogste 360.000 euro;
2° de dienstverleningsstraf ten gunste van de gemeenschap, geraamd op een bedrag van meer dan 20.000 euro tot ten hoogste 360.000 euro;
3° de probatiestraf van meer dan twaalf maanden tot ten hoogste twee jaar;
4° de cumulatie van twee straffen van niveau 1;
5° de veroordeling bij schuldigverklaring.
Bij aanneming van verzachtende omstandigheden wordt de straf van niveau 2 vervangen door een van de straffen van niveau 1.
De straf van niveau 1 bestaat uit een van de volgende straffen:
1° de geldboete van 200 euro tot ten hoogste 20.000 euro;
2° de dienstverleningsstraf ten gunste van de gemeenschap, geraamd op een bedrag van 200 euro tot ten hoogste 20.000 euro;
3° de probatiestraf van zes maanden tot ten hoogste twaalf maanden;
4° het verbod om een activiteit die deel uitmaakt van het voorwerp uit te oefenen voor een periode van een jaar tot ten hoogste tien jaar;
5° de verbeurdverklaring, met inbegrip van de verruimde verbeurdverklaring;
```

### criminal-code-book-1-introduction-act-2024-02-29 p-91ad39c1d294233194014d48 (cited by lk-15f6b333-bee1-4568-90da-c9b0de998b24)

```text
6° de geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel;
7° de sluiting van de inrichting;
8° de veroordeling bij schuldigverklaring.
Wanneer de wet voorziet in een bijkomende straf voor een misdrijf dat wordt bestraft met een hoofdstraf van niveau 1, kan de rechter bij aanneming van verzachtende omstandigheden die bijkomende straf uitspreken in plaats van de hoofdstraf.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-9d746fe6e43b8df523924aa7 (context by lk-15f6b333-bee1-4568-90da-c9b0de998b24)

```text
Art. 39. Bijkomende straffen
In de door de wet bepaalde gevallen en zonder afbreuk te doen aan de in de bijzondere wetten bepaalde straffen, zijn de op de misdrijven toepasselijke bijkomende straffen:
1° de geldboete;
2° de verbeurdverklaring;
3° de verruimde verbeurdverklaring;
4° de geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel;
5° het verbod om een activiteit die deel uitmaakt van het voorwerp uit te oefenen voor een periode van een jaar tot ten hoogste tien jaar;
6° de sluiting van de inrichting;
7° de bekendmaking van de beslissing houdende veroordeling.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-fb028193f1b787890a08092b (context by lk-15f6b333-bee1-4568-90da-c9b0de998b24)

```text
Art. 37/1. [1 De verjaring van de bijzondere verbeurdverklaringen, die in kracht van gewijsde zijn getreden voor de inwerkingtreding van deze wet en niet zijn verjaard voor die datum, blijft onderworpen aan de bepalingen van het Strafwetboek van 6 juni 1867, die van kracht waren voor de inwerkingtreding van deze wet.]1
----------
(1)<Ingevoegd bij W 2026-03-30/02, art. 106, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-f0803676ea34e8a468ce19c1 (cited by lk-15f6b333-bee1-4568-90da-c9b0de998b24)

```text
Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1, met uitzondering van de artikelen 42 en 46 van het Strafwetboek [2 ...]2 die in werking treden op 1 januari 2035 [3 en met uitzondering van artikelen 47, zesde lid, 48, vierde lid, 49, zesde lid, en 57, derde lid, van het Strafwetboek, die in werking treden op een door de Koning te bepalen datum en uiterlijk op 30 juni 2029]3.
De Koning kan voor de artikelen 42 en 46 van het Strafwetboek en artikel 25 van deze wet een datum van inwerkingtreding bepalen voorafgaand aan de datum vermeld in het eerste lid.
----------
(1)<W 2026-03-30/01, art. 252, 002; Inwerkingtreding : 03-04-2026>
(2)<W 2026-03-16/08, art. 25, 003; Inwerkingtreding : 01-09-2026>
(3)<W 2026-03-30/02, art. 107, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-c6839a807225a75185772b38 (context by lk-15f6b333-bee1-4568-90da-c9b0de998b24)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-3374 (2023-2024) Integraal verslag: 22 februari 2024.
```

### criminal-surcharges-act-1952-03-05 p-89eb1a6ac3e921f13e3a70a0 (context by lk-15f6b333-bee1-4568-90da-c9b0de998b24)

```text
Tekst
```

### criminal-surcharges-act-1952-03-05 p-ffcd467d4bd7204ab2e43494 (cited by lk-15f6b333-bee1-4568-90da-c9b0de998b24)

```text
Artikel 1.Het bedrag der strafrechtelijke geldboeten uitgesproken door de hoven en rechtbanken krachtens het Strafwetboek en de bijzondere, zelfs van na deze wet daterende wetten en reglementen, wordt met [3 2,5 opdecimes]3 verhoogd, zonder dat die verhoging het juridisch karakter van die boeten wijzigt. <W 2000-06-26/42, art. 4, 006; Inwerkingtreding : 01-01-2002> <W 2003-02-07/38, art. 36, 007; Inwerkingtreding : 01-03-2004>
De hoven en rechtbanken stellen in hun arresten of vonnissen vast, dat de geldboeten ten laste van de beklaagde uitgesproken bij toepassing van het Strafwetboek, [3 wetten en]3 van de bijzondere reglementen, met [3 2,5 opdecimes]3 is verhoogd bij toepassing van deze wet; tevens wordt het uit die verhoging voortvloeiende cijfer vermeld. <W 2000-06-26/42, art. 4, 006; Inwerkingtreding : 01-01-2002> <W 2003-02-07/38, art. 36, 007; Inwerkingtreding : 01-03-2004>
[3 Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, § 1, tweede lid, van het Strafwetboek van 29 februari 2024 van toepassing.]3
De opdecimes worden terzelfdertijd en door dezelfde middelen als de hoofdsom geïnd, overeenkomstig de wet en het vonnis van veroordeling.
(NOTA : de opdecimes werden in het veleden verhoogd als volgt :
- 190 opdecimes bij W 1952-03-05/30, Inwerkingtreding : 13-04-1952 (oorspronkelijk aantal)
- 290 opdecimes bij W 22-12-1969, art. 1, Inwerkingtreding : 10-01-1970
- 390 opdecimes bij W 25-06-1975, art. 1, Inwerkingtreding : 03-08-1975
- 590 opdecimes bij W 02-07-1981, art. 36, Inwerkingtreding : 08-07-1981
- 790 opdecimes bij W 1989-12-22/31, art. 326, Inwerkingtreding : 09-01-1990
- 890 opdecimes bij W 1991-07-20/30, art. 48, Inwerkingtreding : 11-07-1991
- 990 opdecimes bij W 1996-06-26/30, art. 162, Inwerkingtreding : 10-07-1992
- 1490 opdecimes bij W 1993-12-24/33, art. 1, 1°, Inwerkingtreding : 01-01-1994)
----------
(1)<W 2016-12-25/01, art. 59, 010; Inwerkingtreding : 01-01-2017>
(2)<W 2025-12-19/18, art. 2, 011; Inwerkingtreding : 01-02-2026>
(3)<W 2026-03-16/16, art. 2, 012; Inwerkingtreding : 01-09-2026>
```

### criminal-surcharges-act-1952-03-05 p-6d0586e79d3bb6823797130b (context by lk-15f6b333-bee1-4568-90da-c9b0de998b24)

```text
Art. 1bis. [1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 13°, 008; Inwerkingtreding : 01-07-2011>
```

### chamber-doc-56-1373-001-social-penal-code-bill p-dc91535363a859ccc5657335 (context by lk-15f6b333-bee1-4568-90da-c9b0de998b24)

```text
de opdecimes als die betreffende de toepassing van décimes additionnels et celles concernant l’application
de strafwet in de tijd. Het is echter niet de bedoeling de la loi pénale dans le temps. Cependant, l’intention
om de oude en nieuwe regels te combineren om zo n’est pas d’envisager de combiner les règles anciennes
het meest gunstige regime te verkrijgen. Het doel is et nouvelles afin d’obtenir le régime le plus favorable.
om de situatie te verduidelijken, aangezien er op korte L’objectif est de clarifier la situation, car deux changements
tijd twee wijzigingen plaatsvinden: enerzijds worden de interviennent en peu de temps: d’une part, les décimes
opdecimes verhoogd bij wet van 19 december 2025 be- sont augmentés par la loi du 19 décembre 2025 relative à
treffende de verhoging van de bijkomende opdecimes la majoration des décimes additionnels et à l’aggravation
en de verzwaring van de geldboeten in geval van een des amendes en cas d’infraction au Code pénal social
inbreuk op het Sociaal Strafwetboek begaan met een commise avec un facteur aggravant, et d’autre part, le
verzwarende omstandigheid, en anderzijds integreert het nouveau Code pénal intègre les décimes actuels dans
nieuwe Strafwetboek de huidige decimes in het bedrag le montant des amendes pénales.
van de strafrechtelijke geldboeten.
De tekst die aan de Raad van State ter advies werd Le texte soumis au Conseil d’État pour avis a été
voorgelegd, is volledig herwerkt om rekening te houden entièrement remanié afin de tenir compte des obser-
met de opmerkingen die in zijn advies zijn geformuleerd. vations formulées dans son avis.
De wijzigingen die op de wet van 5 maart 1952 worden Les modifications qui sont apportées à la loi
aangebracht, zijn als volgt: du 5 mars 1952 sont les suivantes:
In het eerste lid van de wet van 5 maart 1952 vervangt Dans l’alinéa 1er de la loi du 5 mars 1952, le projet de
het wetsontwerp de woorden “zeventig opdecimes” door loi remplace les mots “septante décimes” par les mots
```

### chamber-doc-56-1373-001-social-penal-code-bill p-12fe0c0cad775cd933962218 (cited by lk-15f6b333-bee1-4568-90da-c9b0de998b24)

```text
de woorden “2,5 opdecimes”. Met de inwerkingtreding “2,5 décimes”. Avec l’entrée en vigueur du nouveau
van het nieuwe Strafwetboek (8 april 2026) worden alle Code pénal (8 avril 2026), toutes les amendes pénales
strafrechtelijke geldboeten die worden opgelegd op basis prononcées sur la base du nouveau Code pénal ainsi
van het nieuwe Strafwetboek en bijzondere wetten en que des lois et règlements particuliers sont augmentées
reglementen verhoogd met 2,5 opdecimes, zonder dat de 2,5 décimes, sans que cela ne change le caractère
dit het juridisch karakter van deze straffen wijzigt. juridique de la peine.
Het bedrag van de opdecimes wordt vastgesteld op 2,5, Le montant des décimes additionnels est fixé à 2,5, dès
aangezien het nieuwe Strafwetboek alle strafrechtelijke lors que le nouveau Code pénal augmente l’ensemble
geldboeten verhoogt om de teller van de opdecimes des amendes pénales afin de remettre le compteur des
op nul te zetten ten opzichte van de huidige situatie (de décimes additionnels à zéro par rapport à la situation
geldboeten worden met 8 vermenigvuldigd) en de wet actuelle (les amendes sont multipliées par 8) et que la
van 19 december 2025 betreffende de verhoging van loi du 19 décembre 2025 relative à la majoration des
opdecimes en de verzwaring van de geldboete voor in- décimes additionnels et à l’aggravation des amendes en
breuk op het Sociaal Strafwetboek met een verzwarende cas d’infraction au Code pénal social commise avec un
factor, de opdecimes verhoogt tot 90. De combinatie van facteur aggravant augmente les décimes additionnels
deze twee elementen leidt tot een toepasselijke coëf- à 90. La combinaison de ces deux éléments conduit
ficiënt van 2,5, waardoor de bedragen met 1,25 worden à fixer le coefficient applicable à 2,5, ce qui amène à
vermenigvuldigd ((0,025 + 0,1) × 10). multiplier les montants par 1,25 ((0,025 + 0,1) × 10).
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
14 DOC 56 1373/001
```

### chamber-doc-56-1373-001-social-penal-code-bill p-cf1ed301404a73ca32a7f939 (context by lk-15f6b333-bee1-4568-90da-c9b0de998b24)

```text
Het wetsontwerp wijzigt ook het tweede lid van de Le projet de loi modifie également l’alinéa 2 de la loi
wet van 5 maart 1952. De wijziging heeft tot doel niet du 5 mars 1952. La modification vise à se référer non plus
langer te verwijzen naar de bijzondere wet of naar bij- à la loi spéciale ou à des règlements particuliers mais
zondere reglementen, maar naar de bijzondere wetten aux lois et règlements particuliers. Ce changement est
en reglementen. Deze wijziging wordt voorgesteld in ad- proposé par l’avis 2025/008 du 19 novembre 2025 que
vies 2025/008 van 19 november 2025 dat de Adviesraad le Conseil consultatif a rendu sur le présent projet de
heeft uitgebracht over dit wetsontwerp. De Raad vraagt loi. Le Conseil se demande s’il ne conviendrait pas
zich af of het niet aangewezen is om na te gaan of het d’examiner s’il y a réellement lieu de mentionner les
werkelijk nodig is de term “loi spéciale” te vermelden, termes “loi spéciale”, compte tenu de la définition donnée
gelet op de definitie die aan dit begrip in het Belgische à cette notion en droit belge. De plus, il est opportun
recht wordt gegeven. Bovendien is het wenselijk om de d’utiliser la notion de “lois et règlements particuliers”
term “bijzondere wetten en reglementen” te gebruiken om afin d’assurer l’harmonisation avec le reste de l’article.
de harmonisatie met de rest van het artikel te waarbor- Les termes utilisés correspondent aussi à ceux qui sont
gen. De gebruikte termen stemmen eveneens overeen repris à l’article 77 du nouveau Code pénal qui stipule
met de termen die zijn opgenomen in artikel 77 van het ce qui suit: “À défaut de dispositions contraires dans
nieuwe Strafwetboek, dat als volgt luidt: “Bij gebreke van le livre II ainsi que dans les lois et règlements particu-
andersluidende bepalingen in boek II en in de bijzondere liers, les dispositions du présent livre s’appliquent aux
wetten en verordeningen, worden de bepalingen van dit infractions prévues au livre II ainsi que dans les lois et
boek toegepast op de misdrijven die bij boek II alsook règlements particuliers.”.
bij die bijzondere wetten en verordeningen strafbaar
```

### privacy-act-2018 p-2c33957463b21d68817f9934 (context by lk-15f6b333-bee1-4568-90da-c9b0de998b24, lk-1cc2ef67-b729-4ef5-bb0e-8c14b1de7d2c, lk-24e86abd-861b-4ed4-b4f8-92a4a215a809)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
```

### privacy-act-2018 p-38c8001bb3cd3598110bed43 (cited by lk-15f6b333-bee1-4568-90da-c9b0de998b24, lk-1cc2ef67-b729-4ef5-bb0e-8c14b1de7d2c, lk-24e86abd-861b-4ed4-b4f8-92a4a215a809)

```text
Art. 2. Deze wet is van toepassing op elke geheel of gedeeltelijk geautomatiseerde verwerking van persoonsgegevens, alsmede op elke niet-geautomatiseerde verwerking van persoonsgegevens die in een bestand zijn opgenomen of die bestemd zijn om daarin te worden opgenomen.
De Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van de Richtlijn 95/46/EG, hierna "de Verordening", is ook van toepassing op de verwerking van persoonsgegevens bedoeld in de artikelen 2.2.a) en 2.2.b) van de Verordening.
```

### privacy-act-2018 p-f2ef6d307d1a8e4e246cb8ea (context by lk-15f6b333-bee1-4568-90da-c9b0de998b24, lk-1cc2ef67-b729-4ef5-bb0e-8c14b1de7d2c, lk-24e86abd-861b-4ed4-b4f8-92a4a215a809)

```text
Art. 3. Het vrije verkeer van persoonsgegevens wordt noch beperkt noch verboden om redenen die verband houden met de bescherming van natuurlijke personen ten aanzien van de verwerking van persoonsgegevens.
In het bijzonder kan de uitwisseling van persoonsgegevens tussen de verwerkingsverantwoordelijken, de bevoegde overheden, de diensten, organen en de ontvangers bedoeld in de titels 1 tot 3 van deze wet en die binnen het kader van de doelstellingen bedoeld in artikel 23.1.a) tot h), van de Verordening handelen, niet worden beperkt noch verboden omwille van dergelijke redenen.
Een beperking of verbod kan evenwel plaatsvinden indien er een hoog risico bestaat dat de uitwisseling van gegevens zou leiden tot het omzeilen van deze wet.
```

### privacy-act-2018 p-8b8065743395230c54491edd (cited by lk-15f6b333-bee1-4568-90da-c9b0de998b24, lk-1cc2ef67-b729-4ef5-bb0e-8c14b1de7d2c, lk-24e86abd-861b-4ed4-b4f8-92a4a215a809)

```text
Art. 4. § 1. Deze wet is van toepassing op de verwerking van persoonsgegevens in het kader van de activiteiten van een vestiging van een verwerkingsverantwoordelijke of een verwerker op het Belgische grondgebied, ongeacht of de verwerking al dan niet op het Belgische grondgebied plaatsvindt.
§ 2. Deze wet is van toepassing op de verwerking van persoonsgegevens van betrokkenen die zich op het Belgische grondgebied bevinden, door een niet in de Europese Unie gevestigde verwerkingsverantwoordelijke of verwerker, wanneer de verwerking verband houdt met :
1° het aanbieden van goederen of diensten aan deze betrokkenen op het Belgische grondgebied, ongeacht of een betaling door de betrokkenen is vereist; of
2° het monitoren van het gedrag van deze personen, voor zover dit gedrag op het Belgische grondgebied plaatsvindt.
§ 3. In afwijking van paragraaf 1, wanneer de verwerkingsverantwoordelijke gevestigd is in een lidstaat van de Europese Unie en beroep doet op een verwerker met vestiging op het Belgische grondgebied is het recht van de lidstaat in kwestie van toepassing op de verwerker voor zover de verwerking plaatsvindt op het grondgebied van deze lidstaat.
§ 4. Deze wet is van toepassing op de verwerking van persoonsgegevens door een verwerkingsverantwoordelijke die niet op het Belgische grondgebied is gevestigd, maar op een plaats waar krachtens het internationaal publiekrecht het Belgische recht van toepassing is.
```

### privacy-act-2018 p-b5d98621ecd749c2b646b1b0 (context by lk-15f6b333-bee1-4568-90da-c9b0de998b24, lk-1cc2ef67-b729-4ef5-bb0e-8c14b1de7d2c, lk-24e86abd-861b-4ed4-b4f8-92a4a215a809)

```text
Art. 5. De definities van de Verordening zijn van toepassing.
Voor de toepassing van deze wet wordt verstaan onder "overheid" :
1° de Federale Staat, de deelstaten en lokale overheden;
2° de rechtspersonen van publiek recht die van de Federale Staat, de deelstaten of lokale overheden afhangen;
3° de personen, ongeacht hun vorm en aard, die :
- opgericht zijn met het specifieke doel te voorzien in behoeften van algemeen belang die niet van industriële of commerciële aard zijn; en
- rechtspersoonlijkheid hebben; en
- waarvan hetzij de activiteiten in hoofdzaak door de overheden of instellingen vermeld in de bepalingen onder 1° of 2°, worden gefinancierd, hetzij het beheer onderworpen is aan toezicht door deze overheden of instellingen, hetzij de leden van het bestuursorgaan, leidinggevend orgaan of toezichthoudend orgaan voor meer dan de helft door deze overheden of instellingen zijn aangewezen;
4° de verenigingen bestaande uit één of meer overheden als bedoeld in de bepalingen onder 1°, 2° of 3°.
TITEL 1. - De bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens
HOOFDSTUK I. - Algemene bepaling
```

### privacy-act-2018 p-75e7efc2c2d3fd690d8bd905 (cited by lk-15f6b333-bee1-4568-90da-c9b0de998b24, lk-24e86abd-861b-4ed4-b4f8-92a4a215a809)

```text
Art. 228. Onverminderd bijzondere bepalingen, is de verwerkingsverantwoordelijke, de verwerker, of zijn vertegenwoordiger in België burgerrechtelijk aansprakelijk voor de betaling van de boeten waartoe zijn aangestelde of gemachtigde is veroordeeld.
```

### privacy-act-2018 p-0fd19d3cf5c7873aa86d6461 (cited by lk-15f6b333-bee1-4568-90da-c9b0de998b24, lk-24e86abd-861b-4ed4-b4f8-92a4a215a809)

```text
Art. 229. § 1. Met betrekking tot de in de artikelen 222 en 223 bedoelde inbreuken kunnen de bevoegde toezichthoudende autoriteit en het College van procureurs-generaal een protocol afsluiten voor het vastleggen van de werkafspraken tussen de toezichthoudende autoriteit en het openbaar ministerie in dossiers die betrekking hebben op feiten waarvoor de wetgeving zowel in de mogelijkheid van een administratieve geldboete als in de mogelijkheid van een strafsanctie voorziet.
De Koning legt, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels en het model vast van dit protocolakkoord.
Dit protocol leeft alle wettelijke bepalingen na die met name betrekking hebben op de procedures voorzien voor de overtreders en kan niet afwijken van de rechten van de overtreders.
Het protocol wordt in het Belgisch Staatsblad en op de internetsite van de bevoegde toezichthoudende autoriteit bekendgemaakt.
§ 2. Bij gebrek aan een protocol en voor de inbreuken bedoeld in de artikelen 222 en 223 beschikt de procureur des Konings over een termijn van twee maanden, te rekenen vanaf de dag van ontvangst van het origineel proces-verbaal, om aan de bevoegde toezichthoudende autoriteit mee te delen dat een opsporingsonderzoek of een gerechtelijk onderzoek werd opgestart of vervolging werd ingesteld. Deze mededeling doet de mogelijkheid vervallen voor de toezichthoudende autoriteit om haar corrigerende bevoegdheden uit te oefenen.
De bevoegde toezichthoudende autoriteit kan geen sanctie opleggen vóór het verstrijken van deze termijn. Bij gebrek aan een mededeling vanwege de procureur des Konings binnen twee maanden, kunnen de feiten enkel nog administratiefrechtelijk worden bestraft.
```

### privacy-act-2018 p-8fb3d87f69d620fae1f34fde (context by lk-15f6b333-bee1-4568-90da-c9b0de998b24)

```text
Art. 230.
<Opgeheven bij W 2026-03-30/01, art. 200, 009; Inwerkingtreding : 01-09-2026>
TITEL 7. - Controleorgaan op de politionele informatie
HOOFDSTUK I. - Samenstelling en statuut van de leden en van de dienst onderzoeken
```

### gdpr-2016-679 p-58edb8cc9e1eb49eb93b1fc9 (context by lk-1cc2ef67-b729-4ef5-bb0e-8c14b1de7d2c)

```text
Artikel 2
Materieel toepassingsgebied
1. Deze verordening is van toepassing op de geheel of gedeeltelijk geautomatiseerde verwerking, alsmede op de verwerking van persoonsgegevens die in een bestand zijn opgenomen of die bestemd zijn om daarin te worden opgenomen.
2. Deze verordening is niet van toepassing op de verwerking van persoonsgegevens:
a)
in het kader van activiteiten die buiten de werkingssfeer van het Unierecht vallen;
b)
door de lidstaten bij de uitvoering van activiteiten die binnen de werkingssfeer van titel V, hoofdstuk 2, VEU vallen;
c)
door een natuurlijke persoon bij de uitoefening van een zuiver persoonlijke of huishoudelijke activiteit;
d)
door de bevoegde autoriteiten met het oog op de voorkoming, het onderzoek, de opsporing en de vervolging van strafbare feiten of de tenuitvoerlegging van straffen, met inbegrip van de bescherming tegen en de voorkoming van gevaren voor de openbare veiligheid.
3. Op de verwerking van persoonsgegevens door de instellingen, organen en instanties van de Unie is Verordening (EG) nr. 45/2001 van toepassing. Verordening (EG) nr. 45/2001 en andere rechtshandelingen van de Unie die van toepassing zijn op een dergelijke verwerking van persoonsgegevens worden overeenkomstig artikel 98 aan de beginselen en regels van de onderhavige verordening aangepast.
4. Deze verordening laat de toepassing van Richtlijn 2000/31/EG, en met name van de regels in de artikelen 12 tot en met 15 van die richtlijn betreffende de aansprakelijkheid van als tussenpersoon optredende dienstverleners onverlet.
```

### gdpr-2016-679 p-9ba7370fc5b43a7d6df58b54 (cited by lk-1cc2ef67-b729-4ef5-bb0e-8c14b1de7d2c)

```text
Artikel 3
Territoriaal toepassingsgebied
1. Deze verordening is van toepassing op de verwerking van persoonsgegevens in het kader van de activiteiten van een vestiging van een verwerkingsverantwoordelijke of een verwerker in de Unie, ongeacht of de verwerking in de Unie al dan niet plaatsvindt.
2. Deze verordening is van toepassing op de verwerking van persoonsgegevens van betrokkenen die zich in de Unie bevinden, door een niet in de Unie gevestigde verwerkingsverantwoordelijke of verwerker, wanneer de verwerking verband houdt met:
a)
het aanbieden van goederen of diensten aan deze betrokkenen in de Unie, ongeacht of een betaling door de betrokkenen is vereist; of
b)
het monitoren van hun gedrag, voor zover dit gedrag in de Unie plaatsvindt.
3. Deze verordening is van toepassing op de verwerking van persoonsgegevens door een verwerkingsverantwoordelijke die niet in de Unie is gevestigd, maar op een plaats waar krachtens het internationaal publiekrecht het lidstatelijke recht van toepassing is.
```

### gdpr-2016-679 p-65ca0541b970c8dbca0145be (context by lk-1cc2ef67-b729-4ef5-bb0e-8c14b1de7d2c)

```text
Artikel 4
Definities
Voor de toepassing van deze verordening wordt verstaan onder:
1) „persoonsgegevens”: alle informatie over een geïdentificeerde of identificeerbare natuurlijke persoon („de betrokkene”); als identificeerbaar wordt beschouwd een natuurlijke persoon die direct of indirect kan worden geïdentificeerd, met name aan de hand van een identificator zoals een naam, een identificatienummer, locatiegegevens, een online identificator of van een of meer elementen die kenmerkend zijn voor de fysieke, fysiologische, genetische, psychische, economische, culturele of sociale identiteit van die natuurlijke persoon;
2) „verwerking”: een bewerking of een geheel van bewerkingen met betrekking tot persoonsgegevens of een geheel van persoonsgegevens, al dan niet uitgevoerd via geautomatiseerde procedés, zoals het verzamelen, vastleggen, ordenen, structureren, opslaan, bijwerken of wijzigen, opvragen, raadplegen, gebruiken, verstrekken door middel van doorzending, verspreiden of op andere wijze ter beschikking stellen, aligneren of combineren, afschermen, wissen of vernietigen van gegevens;
3) „beperken van de verwerking”: het markeren van opgeslagen persoonsgegevens met als doel de verwerking ervan in de toekomst te beperken;
4) „profilering”: elke vorm van geautomatiseerde verwerking van persoonsgegevens waarbij aan de hand van persoonsgegevens bepaalde persoonlijke aspecten van een natuurlijke persoon worden geëvalueerd, met name met de bedoeling zijn beroepsprestaties, economische situatie, gezondheid, persoonlijke voorkeuren, interesses, betrouwbaarheid, gedrag, locatie of verplaatsingen te analyseren of te voorspellen;
5) „pseudonimisering”: het verwerken van persoonsgegevens op zodanige wijze dat de persoonsgegevens niet meer aan een specifieke betrokkene kunnen worden gekoppeld zonder dat er aanvullende gegevens worden gebruikt, mits deze aanvullende gegevens apart worden bewaard en technische en organisatorische maatregelen worden genomen om ervoor te zorgen dat de persoonsgegevens niet aan een geïdentificeerde of identificeerbare natuurlijke persoon worden gekoppeld;
6) „bestand”: elk gestructureerd geheel van persoonsgegevens die volgens bepaalde criteria toegankelijk zijn, ongeacht of dit geheel gecentraliseerd of gedecentraliseerd is dan wel op functionele of geografische gronden is verspreid;
7) „verwerkingsverantwoordelijke”: een natuurlijke persoon of rechtspersoon, een overheidsinstantie, een dienst of een ander orgaan die/dat, alleen of samen met anderen, het doel van en de middelen voor de verwerking van persoonsgegevens vaststelt; wanneer de doelstellingen van en de middelen voor deze verwerking in het Unierecht of het lidstatelijke recht worden vastgesteld, kan daarin worden bepaald wie de verwerkingsverantwoordelijke is of volgens welke criteria deze wordt aangewezen;
8) „verwerker”: een natuurlijke persoon of rechtspersoon, een overheidsinstantie, een dienst of een ander orgaan die/dat ten behoeve van de verwerkingsverantwoordelijke persoonsgegevens verwerkt;
9) „ontvanger”: een natuurlijke persoon of rechtspersoon, een overheidsinstantie, een dienst of een ander orgaan, al dan niet een derde, aan wie/waaraan de persoonsgegevens worden verstrekt. Overheidsinstanties die mogelijk persoonsgegevens ontvangen in het kader van een bijzonder onderzoek overeenkomstig het Unierecht of het lidstatelijke recht gelden echter niet als ontvangers; de verwerking van die gegevens door die overheidsinstanties strookt met de gegevensbeschermingsregels die op het betreffende verwerkingsdoel van toepassing zijn;
10) „derde”: een natuurlijke persoon of rechtspersoon, een overheidsinstantie, een dienst of een ander orgaan, niet zijnde de betrokkene, noch de verwerkingsverantwoordelijke, noch de verwerker, noch de personen die onder rechtstreeks gezag van de verwerkingsverantwoordelijke of de verwerker gemachtigd zijn om de persoonsgegevens te verwerken;
11) „toestemming” van de betrokkene: elke vrije, specifieke, geïnformeerde en ondubbelzinnige wilsuiting waarmee de betrokkene door middel van een verklaring of een ondubbelzinnige actieve handeling hem betreffende verwerking van persoonsgegevens aanvaardt;
12) „inbreuk in verband met persoonsgegevens”: een inbreuk op de beveiliging die per ongeluk of op onrechtmatige wijze leidt tot de vernietiging, het verlies, de wijziging of de ongeoorloofde verstrekking van of de ongeoorloofde toegang tot doorgezonden, opgeslagen of anderszins verwerkte gegevens;
13) „genetische gegevens”: persoonsgegevens die verband houden met de overgeërfde of verworven genetische kenmerken van een natuurlijke persoon die unieke informatie verschaffen over de fysiologie of de gezondheid van die natuurlijke persoon en die met name voortkomen uit een analyse van een biologisch monster van die natuurlijke persoon;
14) „biometrische gegevens”: persoonsgegevens die het resultaat zijn van een specifieke technische verwerking met betrekking tot de fysieke, fysiologische of gedragsgerelateerde kenmerken van een natuurlijke persoon op grond waarvan eenduidige identificatie van die natuurlijke persoon mogelijk is of wordt bevestigd, zoals gezichtsafbeeldingen of vingerafdrukgegevens;
15) „gegevens over gezondheid”: persoonsgegevens die verband houden met de fysieke of mentale gezondheid van een natuurlijke persoon, waaronder gegevens over verleende gezondheidsdiensten waarmee informatie over zijn gezondheidstoestand wordt gegeven;
16) „hoofdvestiging”:
a)
```

### privacy-act-2018 p-456c2508f3baa14cee73b860 (context by lk-24e86abd-861b-4ed4-b4f8-92a4a215a809)

```text
Art. 227.Met een [1 straf van niveau 1, waarbij in afwijking van de artikelen 36 en 38 van het Strafwetboek de geldboete ten hoogste 160.000 euro bedraagt]1 wordt gestraft :
1° de verwerkingsverantwoordelijke, de verwerker, de persoon die handelt onder het gezag van de overheid bedoeld in titel 3 of van de verwerker of de aangestelde die, als gevolg van zijn nalatigheid voor zover deze ernstig is, of kwaadwillig, de persoonsgegevens verwerkt buiten de gevallen bedoeld in de artikelen 74, 108, 140 en 170;
2° de verwerkingsverantwoordelijke, de verwerker of de aangestelde die persoonsgegevens verwerkt met overtreding van de voorwaarden voor de verwerking opgelegd door de artikelen 75, 109, 141 en 170 en de persoon die handelt onder het gezag van de overheid bedoeld in titel 3 of van diens verwerker, die als gevolg van zijn nalatigheid voor zover deze ernstig is, of kwaadwillig, gegevens verwerkt in overtreding van de voorwaarden opgelegd door de artikelen 75, 109, 141 en 170;
3° hij die, om een persoon te dwingen hem zijn instemming te geven met de verwerking van de hem betreffende persoonsgegevens, jegens die persoon gebruik maakt van feitelijkheden, geweld, bedreigingen, giften of beloften;
4° hij die persoonsgegevens doorgeeft, doet of laat doorgeven, als gevolg van zijn nalatigheid voor zover deze ernstig is, of kwaadwillig, naar een land dat geen lid is van de Europese Unie of een internationale organisatie zonder dat is voldaan aan de vereisten opgelegd door de artikelen 93, 94, 126, 127, 159, 160, 182 en 183;
5° elke persoon die als gevolg van zijn nalatigheid voor zover deze ernstig is, of kwaadwillig, toegang heeft tot persoonsgegevens bedoeld in artikelen 99, 132 en 162 voor historische, wetenschappelijke of statistische doeleinden, en die deze gegevens verwerkt in overtreding van de artikelen 102, 104, 135, 137, 165 of 167.
----------
(1)<W 2026-03-30/01, art. 199, 009; Inwerkingtreding : 01-09-2026>
```

### privacy-act-2018 p-8af5fcf072f205e6471c4881 (context by lk-261a2229-2819-4343-94b3-bc999ebed9bf)

```text
Art. 10/1. [1 § 1. In toepassing van artikel 125, § 1, 1°, van de wet van 13 juni 2005 betreffende de elektronische communicatie en onverminderd de toepassing van de Verordening en deze wet, is de registratie van elektronische communicatie en de daarmee verband houdende verkeersgegevens uitgevoerd in het legale zakelijke verkeer ten bewijze van een commerciële transactie of van een andere zakelijke communicatie toegestaan, op voorwaarde dat de bij de communicatie betrokken partijen vóór de registratie op de hoogte gebracht worden van de registratie, de precieze doeleinden ervan en de duur van de opslag van de registratie.
De in het eerste lid bedoelde gegevens worden gewist uiterlijk op het einde van de periode waarbinnen de transactie in rechte kan worden aangevochten.
§ 2. In toepassing van artikel 125, § 1, 1°, van de wet van 13 juni 2005 betreffende de elektronische communicatie en onverminderd de toepassing van de Verordening en deze wet is het kennisnemen en registreren van elektronische communicatie en de verkeersgegevens met als enig doel de kwaliteit van de dienstverlening in callcenters te controleren, toegestaan, op voorwaarde dat de personen die werkzaam zijn in het callcenter op voorhand op de hoogte gebracht worden van de mogelijkheid tot kennisnemen en registreren, het precieze doel ervan en de duur van bewaring van de geregistreerde communicatie en gegevens. Die gegevens mogen ten hoogste gedurende één maand worden bewaard.]1
----------
(1)<Ingevoegd bij W 2021-12-21/05, art. 255, 003; Inwerkingtreding : 10-01-2022>
```

### privacy-act-2018 p-8650e1c11ffef2a0988c8030 (cited by lk-261a2229-2819-4343-94b3-bc999ebed9bf)

```text
Art. 10/2. [1 In toepassing van artikel 125, § 1, 1°, van de wet van 13 juni 2005 betreffende de elektronische communicatie en onverminderd de toepassing van de Verordening en deze wet is de opslag van informatie of het verkrijgen van toegang tot informatie die reeds is opgeslagen in de eindapparatuur van een abonnee of een gebruiker slechts toegestaan op voorwaarde dat:
1° de betrokken abonnee of gebruiker, overeenkomstig de voorwaarden bepaald in de Verordening en in deze wet, duidelijke en precieze informatie krijgt over de doeleinden van de verwerking en zijn rechten op basis van de Verordening en van deze wet;
2° de abonnee of eindgebruiker zijn toestemming heeft gegeven na ingelicht te zijn overeenkomstig de bepaling onder 1°.
Het eerste lid is niet van toepassing voor de technische opslag van informatie of de toegang tot informatie opgeslagen in de eindapparatuur van een abonnee of een eindgebruiker met als uitsluitend doel de verzending van een communicatie via een elektronische-communicatienetwerk uit te voeren of een uitdrukkelijk door de abonnee of eindgebruiker gevraagde dienst te leveren wanneer dit hiervoor strikt noodzakelijk is.]1
----------
(1)<Ingevoegd bij W 2021-12-21/05, art. 256, 003; Inwerkingtreding : 10-01-2022>
HOOFDSTUK III. - Beperkingen op de rechten van de betrokkene
```

### privacy-act-2018 p-c77561df9e8dbb9df174fc9b (context by lk-261a2229-2819-4343-94b3-bc999ebed9bf)

```text
Art. 11.§ 1. In toepassing van artikel 23 van de Verordening, zijn de artikelen 12 tot 22 en 34 van de Verordening alsook het principe van transparantie van de verwerking bedoeld in artikel 5 van de Verordening, niet van toepassing op verwerkingen van persoonsgegevens rechtstreeks of onrechtstreeks afkomstig van de overheden bedoeld in titel 3, ten aanzien van :
1° de overheden en personen bedoeld in artikelen 14, 16 en 19 van de wet van 30 november 1998 houdende regeling van de inlichtingen- en veiligheidsdiensten naar wie deze gegevens rechtstreeks of onrechtstreeks werden overgebracht door de overheden bedoeld in titel 3;
2° de overheden en personen bedoeld in artikel 2, eerste lid, 2°, van de wet van 10 juli 2006 betreffende de analyse van de dreiging en [1 in de artikelen 16 en 23, van de wet van 29 maart 2024 tot oprichting van de gemeenschappelijke gegevensbank "Terrorisme, Extremisme, Radicaliseringsproces" ("T.E.R.") en tot wijziging van de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens, de wet van 30 juli 2018 tot oprichting van lokale integrale veiligheidscellen inzake radicalisme, extremisme en terrorisme en de wet van 5 augustus 1992 op het politieambt]1, en die onder het toepassingsgebied van titel 1 vallen, en aan wie deze gegevens werden overgemaakt.
§ 2. De verwerkingsverantwoordelijke bedoeld in deze titel die in het bezit is van zulke gegevens deelt deze niet mee aan de betrokkene tenzij :
1° de wet hem hiertoe verplicht in het kader van een geschillenprocedure; of
2° de betrokken overheid bedoeld in titel 3 hem dit toestaat.
De verwerkingsverantwoordelijke of de bevoegde overheid deelt niet mee dat hij in het bezit is van gegevens die van overheden bedoeld in titel 3 afkomstig zijn.
§ 3. De beperkingen bedoeld in paragraaf 1 hebben eveneens betrekking op de logbestanden van de verwerkingen van een overheid bedoeld in titel 3 in de gegevensbanken van de verwerkingsverantwoordelijken bedoeld in deze titel waartoe de overheid rechtstreeks toegang heeft.
§ 4. De verwerkingsverantwoordelijke bedoeld in deze titel die gegevens verwerkt die rechtstreeks of onrechtstreeks afkomstig zijn van de overheden bedoeld in titel 3 beantwoordt minstens aan de volgende voorwaarden :
1° hij neemt de gepaste technische of organisatorische maatregelen om ervoor te zorgen dat de toegang tot de gegevens en de verwerkingsmogelijkheden beperkt zijn tot hetgeen de personen nodig hebben om hun functies uit te oefenen of tot hetgeen nodig is voor de behoeften van de dienst;
2° hij neemt de gepaste technische of organisatorische maatregelen om de persoonsgegevens te beschermen tegen toevallige of niet-toegestane vernietiging, tegen toevallig verlies en tegen wijziging of elke andere niet-toegestane verwerking van die gegevens.
De leden van het personeel van de verwerkingsverantwoordelijke die de gegevens bedoeld in het eerste lid verwerken, zijn bovendien gebonden door de discretieplicht.
§ 5. Wanneer een verzoek of een klacht aanhangig wordt gemaakt bij de toezichthoudende autoriteit bedoeld in de wet van 3 december 2017 tot oprichting van de Gegevensbeschermingsautoriteit, waarbij de verwerkingsverantwoordelijke melding maakt van de toepassing van dit artikel, wendt de toezichthoudende autoriteit eerste zich tot het Vast Comité I opdat het de nodige verificaties verricht bij de autoriteit bedoeld in titel 3.
Na ontvangst van het antwoord van het Vast Comité I, brengt de Gegevensbeschermingsautoriteit de betrokkene enkel op de hoogte van de resultaten van de verificatie die betrekking hebben op persoonsgegevens die niet van de autoriteiten bedoeld in titel 3 afkomstig zijn, die de toezichthoudende autoriteit wettelijk gehouden is mee te delen.
Indien het verzoek of de klacht enkel betrekking heeft op persoonsgegevens afkomstig van een autoriteit bedoeld in titel 3, antwoordt de Gegevensbeschermingsautoriteit, na ontvangst van het antwoord van het Vast Comité I, dat de nodige verificaties werden verricht.
----------
(1)<W 2024-03-29/15, art. 34, 007; Inwerkingtreding : 01-10-2024>
```

### electronic-communications-act-2005 p-ea91fb1a75fe0a67db7db224 (context by lk-261a2229-2819-4343-94b3-bc999ebed9bf)

```text
Art. 128.
<Opgeheven bij W 2021-12-21/05, art. 173, 032; Inwerkingtreding : 10-01-2022>
```

### electronic-communications-act-2005 p-278c76ee917729c1d28103b5 (cited by lk-261a2229-2819-4343-94b3-bc999ebed9bf)

```text
Art. 129.
<Opgeheven bij W 2021-12-21/05, art. 173, 032; Inwerkingtreding : 10-01-2022>
```

### electronic-communications-act-2005 p-83c2e80f10b2b8c31ecb15eb (context by lk-261a2229-2819-4343-94b3-bc999ebed9bf)

```text
Art. 130.§ 1. Wanneer de weergave van de identificatie van het oproepende nummer als dienst wordt aangeboden, biedt de operator van de oproepende abonnee de oproepende eindgebruiker kosteloos en op eenvoudige aanvraag de mogelijkheid om voor elke oproep apart of op bestendige wijze zich te verzetten tegen de identificatie van het oproepende nummer. Die faciliteit wordt aangeboden per afzonderlijke lijn waarvan de abonnee titularis is.
Wanneer van de faciliteit bedoeld in het eerste lid gebruikgemaakt wordt is de operator van de opgeroepen abonnee niet gerechtigd de weergave van de identificatie van het oproepende nummer aan zijn abonnee aan te bieden.
§ 2. Wanneer de weergave van de identificatie van het oproepende nummer als dienst wordt aangeboden, biedt de operator van de opgeroepen abonnee aan de opgeroepen abonnee de mogelijkheid om kosteloos en op eenvoudige aanvraag de weergave van de identificatie van het oproepende nummer van inkomende oproepen op te heffen.
De kosteloosheid van deze faciliteit vervalt, indien de opgeroepen abonnee op onredelijke wijze gebruik maakt van die faciliteit.
De Koning bepaalt, na advies van het Instituut, de gevallen die als onredelijk gebruik van de in deze paragraaf bedoelde faciliteit aangemerkt kunnen worden en de vergoeding die voor dit gebruik kan worden aangerekend.
§ 3. Wanneer de weergave van de identificatie van het oproepende nummer als dienst wordt aangeboden en die identificatie wordt weergegeven alvorens de communicatie tot stand wordt gebracht, biedt de operator van de opgeroepen abonnee aan de opgeroepen abonnee de mogelijkheid om op eenvoudige aanvraag inkomende oproepen te weigeren wanneer de weergave van de identificatie van het oproepende nummer door de oproepende [1 eindgebruiker]1 of abonnee ongedaan is gemaakt.
§ 4. Wanneer de weergave van de identificatie van het opgeroepen nummer als dienst wordt aangeboden aan de oproeper, biedt de operator van de opgeroepen abonnee aan de opgeroepen abonnee de mogelijkheid om kosteloos en op eenvoudige aanvraag de doorgifte van de identificatie van het opgeroepen nummer naar de oproepende eindgebruiker te verhinderen.
§ 5. De operatoren verspreiden op ruime schaal informatie over :
1° de door hen aangeboden faciliteiten tot identificatie van het oproepende nummer en tot identificatie van het opgeroepen nummer;
2° alle diensten die worden aangeboden op basis van die faciliteiten;
3° de beschikbare mogelijkheden die overeenkomstig dit artikel worden aangeboden ter bescherming van de persoonlijke levenssfeer, alsmede de voorwaarden voor het gebruik ervan.
De in deze paragraaf bedoelde informatie wordt in ieder geval op individuele basis aan de eigen abonnees aangeboden.
§ 6. De Koning bepaalt, na advies van [3 de Gegevensbeschermingsautoriteit]3 en van het Instituut, de voorwaarden waaronder en de procedures volgens dewelke de operatoren, op gerechtvaardigd verzoek van een persoon die het slachtoffer is van een kwaadwillig gebruik van een elektronische-communicatienetwerk of -dienst, verplicht kunnen worden de uitschakeling van de weergave van de identificatie van het oproepende nummer op te heffen.
De opheffing van de uitschakeling van de weergave van de identificatie van het oproepende nummer voor de doeleinden van deze paragraaf is beperkt tot de handelingen en de duur die noodzakelijk zijn om de persoon die een kwaadwillig gebruik maakt van een elektronische communicatienetwerk of -dienst te identificeren.
De Koning bepaalt, na advies van [3 de Gegevensbeschermingsautoriteit]3 en van het Instituut, op welke wijze en onder welke voorwaarden de verkregen identificatiegegevens van de oproepende abonnee opgeslagen worden en ter beschikking gesteld worden van de verzoeker.
§ 7. [2 lid 1 opgeheven]2
De opheffing van de uitschakeling van de weergave van de identificatie van het oproepende nummer [2 met als doel de behandeling van noodoproepen door de betrokken beheercentrales van de nooddiensten]2 is gratis.
----------
(1)<W 2009-05-18/04, art. 28, 007; Inwerkingtreding : 14-06-2009>
(2)<W 2009-05-18/04, art. 29, 007; Inwerkingtreding : 14-06-2009>
```

### electronic-communications-act-2005 p-e8f80ca0d4c02582729f6615 (context by lk-261a2229-2819-4343-94b3-bc999ebed9bf)

```text
Art. 124. Indien men daartoe geen toestemming heeft gekregen van alle andere, direct of indirect betrokken personen, mag niemand :
1° met opzet kennis nemen van het bestaan van informatie van alle aard die via elektronische weg is verstuurd en die niet persoonlijk voor hem bestemd is;
2° met opzet de personen identificeren die bij de overzending van de informatie en de inhoud ervan betrokken zijn;
3° onverminderd de toepassing van de artikel en 122 en 123, met opzet kennis nemen van gegevens inzake elektronische communicatie en met betrekking tot een andere persoon;
4° de informatie, identificatie of gegevens die met of zonder opzet werden verkregen, wijzigen, schrappen, kenbaar maken, opslaan of er enig gebruik van maken.
```

### electronic-communications-act-2005 p-19f322489ffd5efb1cd2e14d (cited by lk-261a2229-2819-4343-94b3-bc999ebed9bf)

```text
Art. 125.§ 1. De bepalingen van artikel 124 van deze wet en de artikel en 259bis en 314bis van het Strafwetboek zijn niet van toepassing :
1° wanneer de wet het stellen van de bedoelde handelingen toestaat of oplegt;
2° wanneer de bedoelde handelingen worden gesteld met als enig doel de goede werking van het netwerk na te gaan en de goede uitvoering van een elektronische-communicatiedienst te garanderen;
3° wanneer de handelingen worden gesteld om de interventie van hulp- en nooddiensten mogelijk te maken die antwoorden op aan hen gerichte verzoeken om hulp;
4° wanneer de handelingen door het Instituut worden gesteld [1 op bevel van de onderzoeksrechter [2 , van de procureur des Konings, op verzoek van het diensthoofd bedoeld in artikel 3, 8°, van de wet van 30 november 1998 houdende regeling van de inlichtingen- en veiligheidsdienst,]2 [4 van de officier van gerechtelijke politie van de cel Vermiste Personen van de federale politie in het kader van zijn opdrachten]4 en/of]1 in het kader van zijn algemene opdracht inzake toezicht en controle;
5° wanneer de handelingen door de ombudsdienst voor telecommunicatie of op zijn verzoek worden gesteld in het kader van zijn wettelijke onderzoeksopdrachten [1 en niet het afluisteren van communicaties betreffen]1;
[1 5° /1 : wanneer de handelingen worden uitgevoerd door de ambtenaren die zijn gemachtigd door de minister die de economie onder zijn bevoegdheden heeft, in het kader van hun wettelijke bevoegdheden tot opsporing en niet het afluisteren van communicaties betreffen;
5° /2 [4 ...]4]1
6° wanneer de handelingen worden gesteld met als enig doel de eindgebruiker diensten aan te bieden die erin bestaan het ontvangen van ongewenste elektronische communicatie te verhinderen, mits hiertoe de nodige toestemming werd verkregen van de eindgebruiker;
[4 7° wanneer de handelingen worden gesteld door operatoren met als enig doel het bestrijden van fraude gepleegd door middel van berichten die gebruik maken van telefoonnummers zoals sms en mms en onder de volgende voorwaarden:
a) de handelingen blijven beperkt tot het machinaal onderzoeken van de berichten om fraude vast te stellen; een menselijke tussenkomst is uitsluitend toegestaan om de goede werking van de computeralgoritmes te controleren;
b) de operatoren zijn transparant tegenover de eindgebruikers zodat voor hen duidelijk is dat berichten machinaal kunnen worden onderzocht in het kader van fraudebestrijding;
c) de betrokken gegevens mogen alleen worden verwerkt door personen die in opdracht van de operator belast zijn met de fraude-bestrijding;
d) de verwerking van de betrokken gegevens blijft beperkt tot de handelingen en de duur die nodig zijn voor de fraudebestrijding of tot het einde van de periode waarin een gerechtelijke betwisting mogelijk is.]4
[4 Indien het in het eerste lid, 7°, a), bedoelde onderzoek fraude aantoont, nemen operatoren concrete maatregelen om de fraude te bestrijden, zoals het blokkeren van de berichten of in de berichten het vervangen van URL's die doorverwijzen naar een frauduleuze website door een waarschuwingsboodschap of een URL met waarschuwingsboodschap.
Voor 1 februari bezorgen de operatoren het Instituut een jaarlijks verslag waarin minstens aan bod komen de maatregelen die zij het afgelopen jaar genomen hebben om fraude te bestrijden, de effectiviteit ervan alsook de evoluties inzake fraude.]4
§ 2. [5 ...]5
----------
(1)<W 2012-07-10/04, art. 88, 017; Inwerkingtreding : 04-08-2012>
(2)<W 2014-03-27/35, art. 34, 021; Inwerkingtreding : 08-05-2014>
```

### electronic-communications-act-2005 p-a138bb0ee3335f89e79de516 (context by lk-261a2229-2819-4343-94b3-bc999ebed9bf)

```text
(3)<W 2016-05-29/03, art. 3, 024; Inwerkingtreding : 28-07-2016, (NOTA : bij arrest nr. 57/2021 van 22-04-2021 (2021-04-22/20, B.St. 28-06-2021, p. 65587), heeft het Grondwettelijk Hof de opheffing van § 2 van dit artikel vernietigd) >
(4)<W 2021-12-21/05, art. 172, 032; Inwerkingtreding : 10-01-2022>
(5)<W 2022-07-20/14, art. 7, 034; Inwerkingtreding : 18-08-2022>
```

