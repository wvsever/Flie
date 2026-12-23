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
  "seconds": 11.0,
  "detail": "run by the remote factory executor at b40ed1645ffffe8c8c3891666b1b59d0bce761c5"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.5,
  "detail": "run by the remote factory executor at b40ed1645ffffe8c8c3891666b1b59d0bce761c5"
 }
]
```

## lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b

- inputSha256: `7282851deffe0daa3fd27d37822a2ce6a6eb25cf83f8d35e951862b6715ae48a`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-418a79f396dce43d026840f9 (context), flemish-vlarel-2010/p-14aee1e494f1d917ca142080 (cited), flemish-vlarel-2010/p-e9fe6adf8511efc897f52738 (cited), flemish-vlarel-2010/p-68ecd8b3f86c39cf703d3649 (context), flemish-vlarel-2010/p-12ac68192c4242feb91982df (context), flemish-vlarel-2010/p-f74e9e4c95cd430f64135d4a (cited), flemish-vlarel-2010/p-7fc6019a34d12a819c34a36c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b","kind":"definition","title":"VLAREL art. 6, 7°, a), and second subparagraph (wording from 1 January 2026; unchanged on 11 December 2026 and 1 January 2027): a drilling company (boorbedrijf) is recognised for one or more disciplines: 1) dewatering including test dewatering (rubric 53.1, 1°), 2) other groundwater extractions shallower than 500 m, 3) stability and geotechnical borings except those of rubrics 55.2 and 55.3, 4) vertical borings of rubric 55.1 and borings under its exception, 5) other borings; borings under the Soil Decree, foundation borings, drainages, hand borings and horizontal borings that need no permit are excluded from all disciplines; holders of any discipline are also recognised to build and change piezometers; the competent authority is the VMM","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-14aee1e494f1d917ca142080","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-14aee1e494f1d917ca142080","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"1) bemalingen, met inbegrip van proefbemalingen als vermeld in rubriek 53.1, 1°, van de indelingslijst, die is opgenomen in bijlage 1 bij titel II van het VLAREM;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-14aee1e494f1d917ca142080","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"2) andere grondwaterwinningen : andere grondwaterwinningen dan de grondwaterwinningen, vermeld in punt 1) en beperkt tot een diepte van minder dan 500 meter onder het maaiveld;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-14aee1e494f1d917ca142080","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"3) stabiliteitsboringen en geotechnische boringen, met uitzondering van stabiliteitsboringen en geotechnische boringen als vermeld in rubriek 55.2 en 55.3 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet Milieubeleid;"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-14aee1e494f1d917ca142080","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"a) verticale boringen als vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);\nb) boringen die vallen onder de uitzondering, vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-14aee1e494f1d917ca142080","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"5) andere boringen : andere boringen dan de boringen, vermeld in punt 1) tot en met 4);"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-e9fe6adf8511efc897f52738","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"De houders van een erkenning in een van de disciplines, vermeld in het eerste lid, 7°, a), zijn ook erkend voor de aanleg, wijziging en verbouwing van peilputten."},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-f74e9e4c95cd430f64135d4a","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"f) voor de erkenning, vermeld in artikel 6, 7°, a) : de entiteit binnen de VMM die bevoegd is voor de erkenning van boorbedrijven;"}],"actor":{"text":"A company that drills for dewatering, groundwater extraction, geotechnical or stability investigation, vertical boreholes (such as closed geothermal loops of rubric 55.1) or other borings in Flanders.","evidenceIds":["e1"]},"action":{"text":"Recognition as a drilling company is granted per discipline: 1) dewatering, including test dewatering; 2) other groundwater extractions of less than 500 m depth; 3) stability and geotechnical borings except those of rubrics 55.2 and 55.3; 4) vertical borings of rubric 55.1 and borings falling under its exception; 5) other borings.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Holders of any of these disciplines are also recognised to build, change and convert piezometers (peilputten).","evidenceIds":["e7"]},{"text":"The competent authority is the entity within the Flanders Environment Agency (VMM) competent for recognising drilling companies.","evidenceIds":["e8"]}],"exceptions":[{"text":"Excluded from all disciplines: borings under the Soil Decree and its implementing decrees, foundation borings, drainages, hand borings, and horizontal borings in so far as they need no permit.","evidenceIds":["e1"]}],"limitations":["Geothermal drilling is not named as such; that closed vertical ground loops fall under rubric 55.1 (discipline 4) is an assumption based on VLAREM II, not verified here.","Existing propositions on VLAREM II (lk-3ce2a69f-8ff9-4676-9fd9-f90e31881697) quote an annex that refers geotechnical borings to 'artikel 6, 7°, c)'; in the current VLAREL, geotechnical borings are discipline 7°, a), 3), and 7°, c) is the fire-protection company. The VLAREM reference appears outdated.","Whether the 'foundation borings' exclusion covers piling, ground anchors or soil-mix work by a construction company was not determined; the text gives no definition.","Annex numbering of disciplines a), 1) to 5) is relied on by VLAREM II arts. 5.53.1.2, 5.53.6.1.2, 5.55.1.2 and 6.9.1.1 (existing propositions).","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Successor wording (checked 10 December 2026 in the same saved Codex copy): art. 6, 7°, a), with its discipline list and the second subparagraph on piezometers keeps the same wording in the art. 6 version from 11 to 31 December 2026 (passages p-2c1c256e6620333a0ccd02fe, p-9b5e68cee2f72f0f9e49c5c4, p-6c68374504d9888f251e54f2, p-adf5222c998169ea3903e6c8 and p-0783415fc995ea87fa41d188) and in the art. 6 version from 1 January 2027 (passages p-d62194cccf309d6badd7ce17, p-90dca65d0595dbe20a64e255, p-8cf2fac7aba6445c6e654217, p-ae87c213ab2f86a7df251f40 and p-62eea6bc0b13542b0a4da616); the only changes to art. 6 in those versions are point 5°, b) (air laboratory, new legal basis from 11 December 2026), point 3° (environmental coordinators and verifiers, without content from 1 January 2027) and the reference in point 4°, a) (from 1 January 2027); art. 4, § 1, 43°, f), keeps the same wording in the art. 4 version from 1 January 2027 (passages p-10feb13475555b3adcffdb45, p-2bdcd3c7fe1ec29387601495, p-dd21ee0031dfe004fad89eaa and p-70776ac28a89af87a215d368), whose only change is that § 1, 43°, a) no longer names art. 6, 3° (environmental coordinators). No successor proposition is needed because the quoted wording does not change.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-47315b62-9bf3-4f48-9df3-9829e368f487

- inputSha256: `9e954748c3634384e39f65cb3b864ad6fcf1e43a3442c7be78aebf5ae67febcf`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-25a282975625d7921b7f5234 (context), flemish-vlarel-2010/p-6a50d54d2fddfcefb4c8a905 (cited), flemish-vlarel-2010/p-1ffdbd49b3cf6a7806733f38 (context), flemish-vlarel-2010/p-671b168c3917a74eae75905a (cited), flemish-vlarel-2010/p-bf2368ed913f4ad41ded6ba7 (cited), flemish-vlarel-2010/p-838bfd55a70c736453870119 (cited), flemish-vlarel-2010/p-743f7c4bdc979e7b19b4cbf0 (context), flemish-vlarel-2010/p-703c7f8145ff1a2b35f861e6 (context), flemish-vlarel-2010/p-a2f55c5bc4aae5cbaf3e09c5 (context), flemish-vlarel-2010/p-4c0e5a6f5f41863bec3dea4a (cited), flemish-vlarel-2010/p-74af18caec36e0f8648a9ff1 (context), flemish-vlarel-2010/p-aed38ff61fc47a975f6c7f93 (cited), flemish-vlarel-2010/p-f18698fe15aea237113d4cd9 (cited), flemish-vlarel-2010/p-f90b682ce7bf7f9a7f62bb52 (cited), flemish-vlarel-2010/p-770f04f32997ca5ffa5d9a73 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-47315b62-9bf3-4f48-9df3-9829e368f487","kind":"financial","title":"VLAREL art. 54/1, § 2, with annex 18, B, and art. 55, § 2/2 (wording from 2 March 2025; amounts unchanged in the version from 1 January 2027): holders of a recognition pay a yearly supervision fee by 31 May, starting the year after the proof of recognition or the recognition was obtained: 25 euro for liquid-fuel, gaseous-fuel, fuel-oil tank, refrigeration, fire-protection, switchgear and solvent-equipment technicians and the airco-energy expert, 30 euro listed for vehicle air-conditioning technicians (whose recognition art. 54/1, § 4, 6° exempts from the fees), 100 euro for a drilling company's first discipline plus 25 euro per additional discipline, and 100 euro for a refrigeration or fire-protection company; an unpaid fee suspends the recognition by right 30 days after a formal notice and makes it lapse 30 days later","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-6a50d54d2fddfcefb4c8a905","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"§ 2. Voor de uitoefening van het toezicht op de erkenning wordt een retributie geheven"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-6a50d54d2fddfcefb4c8a905","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"1° in geval van personen die van rechtswege erkend zijn conform artikel 32, § 2, eerste lid, 1° tot en met 10°, 12°, b), 13° en 15°, of van personen die met toepassing van artikel 32, § 1, op basis van een gelijkwaardige titel van rechtswege erkend zijn als technicus als vermeld in artikel 6, 2° : jaarlijks, te beginnen vanaf het jaar nadat het erkenningsbewijs verkregen is, uiterlijk op 31 mei van het betreffende jaar;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-6a50d54d2fddfcefb4c8a905","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"3° in alle andere gevallen dan de gevallen, vermeld in punt 1° en 2° : jaarlijks, te beginnen vanaf het jaar nadat de erkenning verleend is, uiterlijk op 31 mei van het betreffende jaar."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-bf2368ed913f4ad41ded6ba7","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"- technicus vloeibare brandstof | 25 euro\n- technicus gasvormige brandstof | 25 euro\n- technicus stookolietanks | 25 euro\n- koeltechnicus | 25 euro\n- technicus voor brandbeveiligingsapparatuur | 25 euro\n- technicus voor elektrische schakelinrichtingen | 25 euro\n- technicus voor apparatuur die oplosmiddelen bevat | 25 euro\n- technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen | 30 euro"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-671b168c3917a74eae75905a","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"- airco-energiedeskundige | 25 euro"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-838bfd55a70c736453870119","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"- boorbedrijf\na) voor een eerste discipline | 100 euro\nb) per bijkomende discipline | 25 euro\n- koeltechnisch bedrijf | 100 euro\n- bedrijf voor brandbeveiligingsapparatuur | 100 euro"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-4c0e5a6f5f41863bec3dea4a","versionStart":"2025-01-01","versionEnd":"2026-12-31","quote":"§ 2/2. Een erkenning is van rechtswege geschorst als de retributie, vermeld in artikel 54/1, § 2, na ingebrekestelling van de erkende persoon niet wordt betaald. De schorsing van de erkenning gaat in dertig dagen na de datum van de verzending van de ingebrekestelling en duurt tot de dag waarop de retributie betaald wordt. De erkenning vervalt van rechtswege als de retributie nog altijd niet betaald is dertig dagen na de datum van de aanvang van de schorsing van de erkenning."},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-f18698fe15aea237113d4cd9","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"1° op de personen die van rechtswege erkend zijn conform artikel 32;"},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-aed38ff61fc47a975f6c7f93","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"§ 4. De retributies, vermeld in paragraaf 1 en 2, gelden ook niet in de volgende gevallen :"},{"id":"e12","sourceId":"flemish-vlarel-2010","passageId":"p-aed38ff61fc47a975f6c7f93","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"6° bij de erkenning als technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i);"},{"id":"e13","sourceId":"flemish-vlarel-2010","passageId":"p-f90b682ce7bf7f9a7f62bb52","versionStart":"2025-03-02","versionEnd":"2026-12-31","quote":"§ 6. In uitzonderlijke gevallen kan het afdelingshoofd van de bevoegde afdeling of diens plaatsvervanger op basis van een gemotiveerde aanvraag beslissen een persoon geheel of gedeeltelijk vrij te stellen van een verschuldigde retributie, vermeld in paragraaf 2."}],"actor":{"text":"Holders of a VLAREL recognition, including technicians and companies recognised by right.","evidenceIds":["e1","e2"]},"action":{"text":"Pay the yearly supervision fee into the fund for recognitions by 31 May of each year.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Persons recognised by right pay no application fee (art. 54/1, § 5, 1°), only the yearly supervision fee.","evidenceIds":["e8"]}],"exceptions":[{"text":"Art. 54/1, § 4, 6° says the fees of §§ 1 and 2 do not apply to the recognition as vehicle air-conditioning technician, although annex 18, B still lists 30 euro for that category; how the two fit together is not settled by the text.","evidenceIds":["e11","e12","e4"]},{"text":"In exceptional cases the head of the competent division may, on a reasoned request, exempt a person wholly or partly from a supervision fee that is due (art. 54/1, § 6).","evidenceIds":["e13"]}],"timing":[{"text":"For persons recognised by right: yearly from the year after the proof of recognition was obtained, by 31 May; in other cases (such as drilling companies) yearly from the year after the recognition was granted, by 31 May.","evidenceIds":["e2","e3"]},{"text":"If unpaid after a formal notice, the recognition is suspended by right from 30 days after the notice was sent until payment, and lapses by right if still unpaid 30 days after the suspension began.","evidenceIds":["e7"]}],"quantities":[{"text":"25 euro per year for liquid-fuel, gaseous-fuel, fuel-oil tank, refrigeration, fire-protection, switchgear and solvent-equipment technicians; annex 18, B lists 30 euro for vehicle air-conditioning technicians (but see the exception of art. 54/1, § 4, 6°).","evidenceIds":["e4"]},{"text":"25 euro per year for the airco-energy expert.","evidenceIds":["e5"]},{"text":"Drilling company 100 euro per year for a first discipline plus 25 euro per additional discipline; refrigeration company 100 euro; fire-protection company 100 euro.","evidenceIds":["e6"]}],"limitations":["Art. 54/1 allows indexation of the amounts (art. 54/2, passage p-895d00158733ce28b7a9a7f1); the indexed amounts published each year were not checked.","The application fee table (annex 18, A) and fee procedure belong to part B, except the drilling and fire-protection company rows cited in other propositions.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Successor wording (checked 10 December 2026 in the same saved Codex copy): the art. 54/1 version from 1 January 2027 (passages p-482fa78652b49843b57c8df2, p-05ca564b477692740f383bdc, p-299cc69857e00108a6372012, p-8b8dd39db440c2b699a22c88, p-c92d628ecb95fd10fc84e843, p-a1783c31a444c6e256d03d1e and p-d3e2c0b2088ecfe8d0048d03), whose only change is that § 2, 1° lists art. 32, § 2, first subparagraph, '1° tot en met 4°, 6° tot en met 10°, 12°, b), en 13°' instead of '1° tot en met 10°, 12°, b), 13° en 15°' (the emptied points 5° and 15° for environmental verifiers and coordinators); the technicians and companies named here stay in § 2, 1° and 3°, and §§ 4, 5 and 6 keep the same wording; the supervision-fee rows for the technicians, the airco-energy expert, drilling, refrigeration and fire-protection companies are unchanged in annex 18 from 1 January 2027 (passages p-f2b5304d36a608f087734456, p-00d07ed4a213e557406e873b, p-8fac6c71bf06a5331fd62132 and p-eeeb36bf7260f9a9679f5e85), which only drops the rows for environmental coordinators and verifiers; art. 55, § 2/2, keeps the same wording in the art. 55 version from 1 January 2027 (passages p-79cff4229780f473ec515fbb, p-5e66257c3c50671a5a39ea76, p-40af349db8ce4902ccd16f5e, p-92c93f871f810ae9ca235d5a and p-ee65ef8e6b5eb45aab9672b2), whose only changes are that § 2/1 no longer names the environmental coordinator of art. 6, 3°, a) and the two subparagraphs on re-recognition of environmental coordinators recognised on applications filed before 1 January 2016 or 2000 are gone. No successor proposition is needed because the quoted wording does not change.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2

- inputSha256: `6581f3a2477009e3b1f8708d0a3764f275e373f07e5200b7ba614545a093b279`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-90bb5697c77a526a3d608f02 (context), flemish-vlarel-2010/p-f6c6164ef053fcbf5348a2cc (cited), flemish-vlarel-2010/p-249bc6a48b44d16b96006a10 (context), flemish-vlarel-2010/p-841d56a1f20c4cf7b72c1a7b (context), flemish-vlarel-2010/p-9f4d0be9119fdb71d977fa93 (cited), flemish-vlarel-2010/p-78a9dbd97cd93248c61dad91 (context), flemish-vlarem-ii-1995/p-37ed6edf26a1bee103b19837 (context), flemish-vlarem-ii-1995/p-fa8179b1028bdebef5ca8ad2 (cited), flemish-vlarem-ii-1995/p-6801b64f63f57aeeec3b6f4c (context), flemish-vlarel-2010/p-83e16c23e7ac83f2788a7f4f (context), flemish-vlarel-2010/p-210680f2eccc32b92194e441 (cited), flemish-vlarel-2010/p-c46f0930d183e4fce62e0d72 (context), flemish-vlarem-ii-1995/p-fbde868f384bd1aa340a49c3 (context), flemish-vlarem-ii-1995/p-9560cc6c4357d024c490cfce (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2","kind":"definition","title":"VLAREL art. 6, 1°, c), and art. 11, 1°, with VLAREM II art. 1.3.1.1, § 2 (environmental expert in the discipline noise and vibration): the recognition is held by a natural person for one or both subdomains — noise: acoustic investigations, drawing up and supervising remediation plans under VLAREM II annexes 4.5.2 and 4.5.3, and testing or checking devices and installations that can cause noise or are meant to measure it or remedy its nuisance, optionally also noise-damping or absorbing devices; vibration: vibration measurements, remediation plans and testing devices that cause vibrations or measure or remedy them; for acoustic investigations and remediation plans required by VLAREM II environmental or permit conditions, VLAREM II means an expert recognised in the subdomain noise","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-f6c6164ef053fcbf5348a2cc","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"c) milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 1.3.1.1, § 2, van titel II van het VLAREM, met betrekking tot een van de deeldomeinen of voor beide :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-f6c6164ef053fcbf5348a2cc","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"a. het uitvoeren van akoestische onderzoeken, het opstellen en begeleiden van saneringsplannen volgens de bijlagen 4.5.2 en 4.5.3 van titel II van het VLAREM en het beproeven of controleren van apparaten en inrichtingen die lawaai kunnen veroorzaken, die bestemd zijn om het lawaai te meten of de hinder ervan te verhelpen;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-f6c6164ef053fcbf5348a2cc","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"b. optioneel, het beproeven of controleren van apparaten en inrichtingen die bestemd zijn om het lawaai te dempen of op te slorpen;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-f6c6164ef053fcbf5348a2cc","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"2) trillingen, voor het uitvoeren van trillingsmetingen, het opstellen en begeleiden van saneringsplannen en het beproeven of controleren van apparaten en inrichtingen die trillingen kunnen veroorzaken, die bestemd zijn om trillingen te meten of de hinder ervan te verhelpen;"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-9f4d0be9119fdb71d977fa93","versionStart":"2013-05-03","quote":"De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c) :\n1° een natuurlijke persoon zijn;"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fa8179b1028bdebef5ca8ad2","versionStart":"2019-04-01","quote":"wordt met een milieudeskundige in de discipline geluid en trillingen bedoeld : een milieudeskundige in de discipline geluid en trillingen, deeldomein geluid, erkend volgens het besluit van de Vlaamse Regering van 19 november 2010"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-210680f2eccc32b92194e441","versionStart":"2013-05-03","quote":"Die erkenning geldt niet voor het opstellen en begeleiden van saneringsplannen als vermeld bijlage 4.5.3 van titel II van het VLAREM."},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-f6c6164ef053fcbf5348a2cc","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"ART. 6. (vanaf 2026-01-01 tot 2026-12-10)"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9560cc6c4357d024c490cfce","versionStart":"2019-04-01","quote":"ART. 1.3.1.1. (vanaf 2019-04-01)"}],"actor":{"text":"An environmental expert in the discipline noise and vibration recognised under VLAREL art. 6, 1°, c), who must be a natural person.","evidenceIds":["e1","e5"]},"action":{"text":"Is recognised for the subdomain noise (acoustic investigations, remediation plans under VLAREM II annexes 4.5.2 and 4.5.3, testing or checking noise-causing and noise-measuring or nuisance-remedying devices), the subdomain vibration (vibration measurements, remediation plans, testing vibration-causing and vibration-measuring or remedying devices), or both.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"Testing or checking noise-damping or noise-absorbing devices is an optional part of the noise subdomain.","evidenceIds":["e3"]},{"text":"Where VLAREM II environmental or permit conditions require acoustic investigations or remediation plans, the expert meant is one recognised in the subdomain noise.","evidenceIds":["e6"]}],"exceptions":[{"text":"Bodies recognised under the royal decree of 2 April 1974 are recognised within the noise subdomain for testing and checking devices only, not for drawing up and supervising remediation plans under VLAREM II annex 4.5.3 (VLAREL art. 91, § 2).","evidenceIds":["e7"]}],"timing":[{"text":"Art. 6 wording from 1 January to 10 December 2026; VLAREM II art. 1.3.1.1 wording from 1 April 2019.","evidenceIds":["e8","e10"]}],"limitations":["Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f), plain text without version IDs; each article heading gives the start (and, where shown, the end) date of the archived wording. Amendments after the archive date and the authentic Belgian Official Gazette text were not checked.","Evidence also from the consolidated VLAREM II copy (flemish-vlarem-ii-1995, SHA-256 1acee144…dedbe744c, version of art. 1.3.1.1 from 1 April 2019). Whether a construction site, a crushing installation or another activity of the company needs an acoustic investigation or vibration measurement depends on VLAREM II chapter 4.5, sectoral conditions, the permit or municipal rules, none of which were read for this proposition.","The special recognition conditions of art. 11, 2°-3° (degree, three or five years of experience, training on annex 9 topics) and the transitional art. 91, § 1, were read but not restated because they bind the expert, not the company hiring it.","Part B reading (recognitions a construction company hires or meets rather than holds): the duty rests on the recognised laboratory or expert, not on the company that hires it. Flie may record the name, recognition number and report the company enters and show the company's own unvalidated entry, but must not mark a laboratory or expert as recognised, compliant or suitable on that basis.","Successor wording (checked 10 December 2026 in the same saved Codex copy): art. 6, 1°, c), keeps the same wording in the art. 6 version from 11 to 31 December 2026 (passages p-2c1c256e6620333a0ccd02fe, p-9b5e68cee2f72f0f9e49c5c4, p-6c68374504d9888f251e54f2, p-adf5222c998169ea3903e6c8 and p-0783415fc995ea87fa41d188) and in the art. 6 version from 1 January 2027 (passages p-d62194cccf309d6badd7ce17, p-90dca65d0595dbe20a64e255, p-8cf2fac7aba6445c6e654217, p-ae87c213ab2f86a7df251f40 and p-62eea6bc0b13542b0a4da616); the only changes to art. 6 in those versions are point 5°, b) (air laboratory, new legal basis from 11 December 2026), point 3° (environmental coordinators and verifiers, without content from 1 January 2027) and the reference in point 4°, a) (from 1 January 2027). No successor proposition is needed because the quoted wording does not change.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, that a laboratory or expert is recognised, nor that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-665d775a-17cd-46af-8a23-a553b05a875a

- inputSha256: `2fd4a442e7e5d9e92b67f65374bc0e4f6ed2f0cc718fec4d3aa5bafcf0b64aba`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-bc89f6459e3f72dfe019f4ab (context), flemish-vlarel-2010/p-845b0f007a8dcbd78183f0e1 (cited), flemish-vlarel-2010/p-308148606eb1e7f5dcd435ee (context)

```json
{"schemaVersion":"1.1.0","id":"lk-665d775a-17cd-46af-8a23-a553b05a875a","kind":"obligation","title":"VLAREL art. 53/6, 7°, 8°, 9°, 12° and 13° (wording from 8 April 2025 to 31 December 2026; repeated from 1 January 2027): a recognised drilling company works on classified installations only when the permit or acknowledged notification is available, notifies the start of all drilling and backfilling works in advance through the Databank Ondergrond Vlaanderen web application to the competent authority and the department, keeps for the supervisors an inventory of all works of the last five years (unique DOV code, drilling report, permit date or a statement that the installation is not classified), sends at least every two months an inventory of works with the drilling reports in DOV format, sends the dewatering flow-meter data of VLAREM II art. 5.53.6.1.2, § 2 within the set terms and sends the report of VLAREM II art. 5.53.6.6.1 within two months","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"7° voert alleen werken uit met betrekking tot ingedeelde inrichtingen als de nodige vergunning of aktename daarvoor voorhanden is en meldt de start van alle boor- en opvulwerken voorafgaandelijk via een webapplicatie van de Databank Ondergrond Vlaanderen aan de bevoegde afdeling en het departement, en houdt zich aan de geldende milieuvoorwaarden;"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"8° houdt een inventaris ter beschikking van de toezichthouders van alle werken die de laatste vijf jaar zijn uitgevoerd, met telkens de unieke code die verkregen is bij de Databank Ondergrond Vlaanderen, een boorverslag en de datum van de vergunning of aktename dan wel een verklaring dat het werken betrof voor een niet-ingedeelde inrichting;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"9° bezorgt minimaal tweemaandelijks via een webapplicatie van de Databank Ondergrond Vlaanderen een inventaris van de werken die de voorbije periode zijn uitgevoerd, waarbij de boorverslagen in het formaat, vastgesteld door de Databank Ondergrond Vlaanderen, digitaal worden bezorgd;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"12° bezorgt de gegevens, vermeld in artikel 5.53.6.1.2, §2, van titel II van het VLAREM, binnen de vastgestelde termijnen via een webapplicatie van de Databank Ondergrond Vlaanderen."},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"13° bezorgt het rapport, vermeld in artikel 5.53.6.6.1, vierde lid, van titel II van het VLAREM, binnen twee maanden via een webapplicatie van de Databank Ondergrond Vlaanderen."},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"Het erkende boorbedrijf, vermeld in artikel 6, 7°, a) :"}],"actor":{"text":"A recognised drilling company (art. 6, 7°, a)).","evidenceIds":["e6"]},"action":{"text":"Work on classified installations only with the permit or acknowledged notification in hand; notify the start of all drilling and backfilling in advance through the DOV web application; keep a five-year inventory for supervisors; report works at least every two months through DOV; submit the dewatering data and the art. 5.53.6.6.1 report through DOV.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"The inventory gives, per work, the unique DOV code, a drilling report and the date of the permit or acknowledged notification, or a statement that the work concerned a non-classified installation.","evidenceIds":["e2"]},{"text":"Drilling reports are submitted digitally in the format set by DOV.","evidenceIds":["e3"]}],"timing":[{"text":"Start of all drilling and backfilling notified in advance (no minimum notice period in VLAREL; VLAREM II sets two days for some works).","evidenceIds":["e1"]},{"text":"Inventory kept for the last five years; DOV inventory at least every two months; dewatering data within the terms of VLAREM II art. 5.53.6.1.2, § 2; the art. 5.53.6.6.1 report within two months.","evidenceIds":["e2","e3","e4","e5"]}],"limitations":["The two-day prior notice for groundwater extractions and boreholes comes from VLAREM II (existing propositions lk-2a600532-88b4-42c4-bcb0-160650067ecc and lk-44ed7feb-9d40-4cf0-a1e5-3770b168e89f), not from VLAREL.","Flie sends nothing to the Databank Ondergrond Vlaanderen; a drilling company would file there itself. Flie could at most show which works still lack a DOV code, as company-entered data.","What the art. 5.53.6.6.1 report is (fourth subparagraph) was not read here.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Successor wording (checked 10 December 2026 in the same saved Codex copy): points 7° to 10°, 12° and 13° keep the same wording in the art. 53/6 version from 1 January 2027 (passage p-092a2bc275e1c228fb9e8f81), whose only change is a new point 11° (GPS tracking of drilling equipment, lk-cc9c7408-40f0-431c-a80c-49ac19bc691b). No successor proposition is needed because the quoted wording does not change.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-76bd7e3a-4248-47d2-8ec3-4581a917598c

- inputSha256: `c8edc778ed46adfcdd5063a456add34261b69c1682d479b75fa5aafbd429f426`
- dependencyDigests: `{}`
- passages: flemish-unnavigable-watercourses-act-1967-12-28/p-047e7d135d255598b84e83cf (context), flemish-unnavigable-watercourses-act-1967-12-28/p-de5c51e0c0605746399fec02 (cited), flemish-unnavigable-watercourses-act-1967-12-28/p-e6f5412354b98af84ee298fa (context), flemish-unnavigable-watercourses-act-1967-12-28/p-aab14f4acf0f5304824a15c7 (context), flemish-unnavigable-watercourses-act-1967-12-28/p-f9cefbd18e93a914646d70d0 (cited), flemish-unnavigable-watercourses-act-1967-12-28/p-7ae35afb6a4c23ccab2f15de (context), flemish-unnavigable-watercourses-act-1967-12-28/p-3b5b94350d786823fee390cb (cited), flemish-unnavigable-watercourses-act-1967-12-28/p-f74188696ddc3e9eb3beb0f7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-76bd7e3a-4248-47d2-8ec3-4581a917598c","kind":"obligation","title":"Law of 28 December 1967 on unnavigable watercourses, art. 12 (Codex Vlaanderen version from 20 July 2024): persons other than the competent water manager may carry out improvement works (inrichtingswerken) or other works on, over or under an unnavigable watercourse only after obtaining an authorisation (machtiging) of the competent water manager; a favourable advice of the water manager on an application for an environmental permit for urban-development acts or for subdividing land counts as that authorisation if its conditions are imposed in the permit","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-de5c51e0c0605746399fec02","versionId":"1510279","versionStart":"2024-07-20","quote":"§ 1. Andere personen dan de bevoegde waterbeheerder mogen alleen inrichtingswerken of andere werken aan, over of onder de waterloop uitvoeren nadat ze daarvoor een machtiging van de bevoegde waterbeheerder hebben gekregen."},{"id":"e2","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-de5c51e0c0605746399fec02","versionId":"1510279","versionStart":"2024-07-20","quote":"De machtiging kan voorwaarden opleggen om de vermelde werken in overeenstemming te brengen met de vereisten uit het eerste lid."},{"id":"e3","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-de5c51e0c0605746399fec02","versionId":"1510279","versionStart":"2024-07-20","quote":"Als de bevoegde waterbeheerder een gunstig advies uitbrengt in het kader van de aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden, geldt dat als machtiging als de eventuele voorwaarden waarvan het gunstige advies afhankelijk wordt gemaakt, in de vergunning in kwestie worden opgelegd."},{"id":"e4","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-de5c51e0c0605746399fec02","versionId":"1510279","versionStart":"2024-07-20","quote":"De waterbeheerder oefent toezicht uit op de uitvoering van de werken zodat die verlopen volgens de afgeleverde machtiging en vergunningen."},{"id":"e5","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-f9cefbd18e93a914646d70d0","versionId":"1454890","versionStart":"2022-09-26","quote":"8. inrichtingswerken: de werken voor de aanleg of wijziging van de bedding, de oever, het tracé, de waterkerings- en de waterbeheersingsconstructies die zich op of langs de waterloop bevinden;"},{"id":"e6","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-f9cefbd18e93a914646d70d0","versionId":"1454890","versionStart":"2022-09-26","quote":"1. Onbevaarbare waterlopen: de rivieren en beken welke door de regering niet bij de bevaarbare waterlopen gerangschikt zijn, stroomafwaarts van het punt waarop hun waterbekken ten minste 100 hectare bedraagt."},{"id":"e7","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-3b5b94350d786823fee390cb","versionId":"1504051","versionStart":"2024-06-15","quote":"Het beroep, vermeld in het tweede lid, moet ingesteld worden binnen zestig dagen vanaf de derde dag nadat de bestreden beslissing naar hen is gestuurd of nadat ze er op een andere manier kennis van hebben genomen, door:"},{"id":"e8","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-3b5b94350d786823fee390cb","versionId":"1504051","versionStart":"2024-06-15","quote":"4° de aanvrager van de machtiging, vermeld in artikel 12, § 1, eerste lid, en artikel 23ter, §2, tweede lid."},{"id":"e9","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-3b5b94350d786823fee390cb","versionId":"1504051","versionStart":"2024-06-15","quote":"Als de machtiging, vermeld in artikel 12 en 23ter, §2, tweede lid, wordt geïntegreerd in de omgevingsvergunning voor stedenbouwkundige handelingen, vervallen de beroepsmogelijkheden, vermeld in het tweede en derde lid."},{"id":"e10","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-de5c51e0c0605746399fec02","versionId":"1510279","versionStart":"2024-07-20","quote":"De werken mogen de verwezenlijking van de goedgekeurde stroomgebiedbeheerplannen niet verhinderen en moeten verenigbaar zijn met de doelstellingen, vermeld in artikel 1.2.2 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018."},{"id":"e11","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-3b5b94350d786823fee390cb","versionId":"1504051","versionStart":"2024-06-15","quote":"kan bij de Vlaamse Regering beroep ingesteld worden tegen de beslissingen die genomen zijn met toepassing van artikel 3, § 1, en artikel 4, 8, 9, 12 en 23ter, §2, tweede lid."},{"id":"e12","sourceId":"flemish-unnavigable-watercourses-act-1967-12-28","passageId":"p-f9cefbd18e93a914646d70d0","versionId":"1454890","versionStart":"2022-09-26","quote":"Waterlopen, geclassificeerd met toepassing van artikel 4 en artikel 4bis, worden geacht deel uit te maken van de onbevaarbare waterlopen;"}],"actor":{"text":"Anyone other than the competent water manager who carries out works on, over or under an unnavigable watercourse, for example a construction company working on a bank, culvert or crossing.","evidenceIds":["e1"]},"action":{"text":"Must obtain an authorisation of the competent water manager before carrying out the works; the water manager supervises the execution against the authorisation and permits.","evidenceIds":["e1","e4"]},"conditions":[{"text":"The works are improvement works (works to construct or change the bed, bank, course, or water-retaining and water-control structures on or along the watercourse) or other works on, over or under the watercourse.","evidenceIds":["e1","e5"]},{"text":"An unnavigable watercourse is a river or brook not classified as navigable, downstream of the point where its catchment area is at least 100 hectares (plus watercourses classified under arts. 4 and 4bis).","evidenceIds":["e6","e12"]},{"text":"The works must not hinder the approved river basin management plans and must be compatible with the objectives of art. 1.2.2 of the Integrated Water Policy Decree; the authorisation may impose conditions to bring the works in line with those requirements.","evidenceIds":["e2","e10"]}],"exceptions":[{"text":"A favourable advice of the competent water manager on an application for an environmental permit for urban-development acts or for subdividing land counts as authorisation, provided any conditions of that advice are imposed in the permit; where the authorisation is integrated in the environmental permit for urban-development acts, the appeal to the Flemish Government under art. 19 lapses.","evidenceIds":["e3","e9"]}],"timing":[{"text":"The applicant for the authorisation may appeal to the Flemish Government within sixty days from the third day after the decision was sent or otherwise came to their knowledge.","evidenceIds":["e7","e8","e11"]}],"quantities":[{"text":"Catchment area of at least 100 hectares for a watercourse to be unnavigable in the sense of the law; appeal within sixty days.","evidenceIds":["e6","e7"]}],"limitations":["Archived Codex Vlaanderen consolidation of the law of 28 December 1967 on unnavigable watercourses (flemish-unnavigable-watercourses-act-1967-12-28, SHA-256 8fe7bd30…); art. 12 is quoted in its version from 20 July 2024, art. 1 from 26 September 2022 and art. 19 from 15 June 2024. Later amendments were not checked.","Art. 14 of the law, which art. 35, § 9 of the Environmental Permit Government Decree still names together with art. 12, is shown without text in the version from 29 June 2019, and the Codex table of contents heads its chapter as repealed by the decree of 26 April 2019, art. 13, from 29 June 2019; see the art. 35, § 9 proposition (lk-1605dee7-c12a-4e0d-bc1b-b7da7389de2d).","Who is the competent water manager of a given watercourse (Flemish Environment Agency, province, municipality, polder or watering), the classification of the watercourse and the separate authorisation for public ditches under art. 23ter, § 2 were not worked out here. Navigable waterways and the ban on works in the five-metre strip under other rules are outside this proposition.","For Flie: whether a job needs this authorisation depends on facts Flie cannot verify. Flie may at most record the company's own note that an authorisation or integrated advice exists for a site, as unvalidated office data.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-8f0471c2-10cd-4495-aada-9e140a4ccad0

- inputSha256: `159bf2b69a7d2cfe6cbe87469e07ea7f157af8f0f3d96b141d73a6c48d15de25`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-bc89f6459e3f72dfe019f4ab (context), flemish-vlarel-2010/p-845b0f007a8dcbd78183f0e1 (cited), flemish-vlarel-2010/p-308148606eb1e7f5dcd435ee (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8f0471c2-10cd-4495-aada-9e140a4ccad0","kind":"obligation","title":"VLAREL art. 53/6, 10° (wording from 8 April 2025 to 31 December 2026; repeated from 1 January 2027): before drilling starts, a recognised drilling company informs the client in writing, digitally or not, at least about the duties linked to the applicable environmental conditions, the groundwater levy and the water-pollution levy; for classified installations at least, where applicable, VLAREM II chapters 4.1, 5.53 and 5.55 and chapter 2 of title IV of the Integrated Water Policy Decree; for non-classified installations at least VLAREM II section 6.9.1 and, where applicable, that chapter","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"10° informeert de klant voor de start van de boorwerkzaamheden schriftelijk, al dan niet digitaal, ten minste over de verplichtingen die verband houden met de geldende milieuvoorwaarden, de heffingsplicht grondwater en de heffingsplicht waterverontreiniging."},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"Voor inrichtingen opgenomen in bijlage 1 van titel II van het VLAREM betreft het op zijn minst informatie over, wanneer dit van toepassing is, hoofdstukken 4.1, 5.53 en 5.55 van titel II van het VLAREM en hoofdstuk 2 van titel IV van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"Voor inrichtingen die niet ingedeeld zijn, betreft het op zijn minst informatie over afdeling 6.9.1 van titel II van het VLAREM en, wanneer dit van toepassing is, hoofdstuk 2 van titel IV van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-845b0f007a8dcbd78183f0e1","versionStart":"2025-04-08","versionEnd":"2026-12-31","quote":"De minister kan nadere regels vastleggen met betrekking tot de invulling van deze informatieplicht;"}],"actor":{"text":"A recognised drilling company (art. 6, 7°, a)) and its client.","evidenceIds":["e1"]},"action":{"text":"Inform the client in writing (digital or not), before the start of drilling, at least about the duties linked to the applicable environmental conditions, the groundwater levy and the water-pollution levy.","evidenceIds":["e1"]},"conditions":[{"text":"For classified installations: at least VLAREM II chapters 4.1, 5.53 and 5.55 and title IV, chapter 2 of the Integrated Water Policy Decree, where applicable.","evidenceIds":["e2"]},{"text":"For non-classified installations: at least VLAREM II section 6.9.1 and, where applicable, that decree chapter.","evidenceIds":["e3"]},{"text":"The minister may lay down further rules on the content of this information duty.","evidenceIds":["e4"]}],"timing":[{"text":"Before the start of the drilling works.","evidenceIds":["e1"]}],"limitations":["Whether the minister has laid down further rules was not checked.","A main contractor that hires a recognised drilling company for site dewatering is the 'client' here; the text does not say who keeps the written information.","A work-order attachment in Flie could hold this written information, but Flie must not generate legal content claiming it satisfies the duty.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Successor wording (checked 10 December 2026 in the same saved Codex copy): point 10° with its three subparagraphs keeps the same wording in the art. 53/6 version from 1 January 2027 (passage p-092a2bc275e1c228fb9e8f81), whose only change is a new point 11° (GPS tracking of drilling equipment, lk-cc9c7408-40f0-431c-a80c-49ac19bc691b). No successor proposition is needed because the quoted wording does not change.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-afd86643-f89b-4a36-8f54-a34be4d1d122

- inputSha256: `4516877b7a60e4e9971c0b7aa8d9f1b1977091caf01ff21b25a0e940f7ebadae`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-de2d4314ea4e844ae97d4496 (context), flemish-vlarel-2010/p-a4039eafd2c4dd2bc7214ccc (cited), flemish-vlarel-2010/p-54324d370469900f94c2148d (cited), flemish-vlarel-2010/p-d5774f53bcbc3a18e4e9cdb9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-afd86643-f89b-4a36-8f54-a34be4d1d122","kind":"obligation","title":"VLAREL art. 37 (usage requirements for a recognised noise and vibration expert, wording from 1 October 2019): the expert has at least the equipment of annex 8, keeps a quality manual with the content of annex 7 and the logbooks and procedures of annex 7/1 for at least five years, follows at least eight hours of continuing training a year, calibrates its measuring equipment before and after every measurement, yearly against an externally calibrated reference and every two years externally, keeps measurement data of its investigations for at least five years, has no direct interest in a firm making or selling acoustic products, and may not use the recognition where it holds a management mandate or function at the client, the client holds one at the expert, they are related up to the third degree in the direct line or the fourth degree collaterally, there are financial ties between them, or the expert is controlled or managed by the client","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-a4039eafd2c4dd2bc7214ccc","versionStart":"2019-10-01","quote":"De erkende milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c), 1) en 2) :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-a4039eafd2c4dd2bc7214ccc","versionStart":"2019-10-01","quote":"1° beschikt minstens over de apparatuur, vermeld in bijlage 8, die bij dit besluit is gevoegd;"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-a4039eafd2c4dd2bc7214ccc","versionStart":"2019-10-01","quote":"3° houdt een kwaliteitshandboek bij dat minstens de inhoud, vermeld in bijlage 7, die bij dit besluit is gevoegd, bevat;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-a4039eafd2c4dd2bc7214ccc","versionStart":"2019-10-01","quote":"5° blijft op de hoogte van de recentste ontwikkelingen en wetgeving inzake de discipline geluid en trillingen door jaarlijks een bijscholing van minstens acht uur te volgen;"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-a4039eafd2c4dd2bc7214ccc","versionStart":"2019-10-01","quote":"7° heeft geen rechtstreeks belang in een bedrijf dat apparaten, toestellen of andere akoestische producten die met geluidsmeting of lawaaibestrijding te maken hebben, fabriceert of verhandelt."},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-a4039eafd2c4dd2bc7214ccc","versionStart":"2019-10-01","quote":"8° houdt de logboeken en de procedures, vermeld in bijlage 7/1, die bij dit besluit is gevoegd, ten minste vijf jaar bij;"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-a4039eafd2c4dd2bc7214ccc","versionStart":"2019-10-01","quote":"a) eerstelijnskalibratie : ijking van meetapparatuur voor en na elke meting;\nb) tweedelijnskalibratie : jaarlijkse reciproque ijking van meetapparatuur met behulp van een extern gekalibreerd referentiemeetapparaat;\nc) derdelijnskalibratie : tweejaarlijkse externe ijking van een referentiemeetapparaat;"},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-a4039eafd2c4dd2bc7214ccc","versionStart":"2019-10-01","quote":"10° houdt de meetgegevens van onderzoeken in het kader van de erkenning ten minste vijf jaar bij."},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-a4039eafd2c4dd2bc7214ccc","versionStart":"2019-10-01","quote":"11° mag zijn erkenning niet gebruiken als :\na) hij, in rechte of in feite, bestuursmandaten opneemt of bestuursfuncties uitoefent bij de opdrachtgever;\nb) de opdrachtgever, zelf of met een tussenpersoon, in rechte of in feite bestuursmandaten opneemt of bestuursfuncties uitoefent bij de erkende persoon;\nc) hij bloed- of aanverwant in de rechte lijn tot en met de derde graad en in de zijlijn tot en met de vierde graad is met de opdrachtgever;\nd) er financiële banden zijn tussen hem en de opdrachtgever;"},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-54324d370469900f94c2148d","versionStart":"2019-10-01","quote":"e) hij rechtstreeks of onrechtstreeks, geheel of gedeeltelijk, gecontroleerd of beheerd wordt door de opdrachtgever."},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-a4039eafd2c4dd2bc7214ccc","versionStart":"2019-10-01","quote":"ART 37. (vanaf 2019-10-01)"}],"actor":{"text":"A recognised environmental expert in the discipline noise and vibration (VLAREL art. 6, 1°, c), 1) and 2)).","evidenceIds":["e1"]},"action":{"text":"Keeps the minimum equipment of annex 8 and a quality manual, follows yearly continuing training, calibrates measuring equipment on the prescribed schedule, keeps logbooks, procedures and measurement data, and has no direct interest in a firm making or selling acoustic products.","evidenceIds":["e2","e3","e4","e5","e6","e7","e8"]},"conditions":[{"text":"The expert may not use the recognition for a client where: it holds management mandates or functions at the client; the client holds them at the expert; they are related by blood or marriage up to the third degree in the direct line or fourth degree collaterally; there are financial ties between them; or the expert is wholly or partly, directly or indirectly controlled or managed by the client.","evidenceIds":["e9","e10"]}],"timing":[{"text":"Calibration before and after every measurement, yearly reciprocal calibration against an externally calibrated reference instrument, and external calibration of the reference instrument every two years.","evidenceIds":["e7"]},{"text":"Wording in force from 1 October 2019.","evidenceIds":["e11"]}],"quantities":[{"text":"At least eight hours of continuing training a year; logbooks, procedures and measurement data kept for at least five years.","evidenceIds":["e4","e6","e8"]}],"limitations":["Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f), plain text without version IDs; each article heading gives the start (and, where shown, the end) date of the archived wording. Amendments after the archive date and the authentic Belgian Official Gazette text were not checked.","For a construction company that commissions an acoustic investigation or vibration measurement, the conflict list means the company's own staff, directors, relatives or financially linked firms should not act as the recognised expert for it. 'Financial ties' (financiële banden) is not defined in the passage; whether the fee for the assignment itself counts was not resolved. Flie may record who did the measurement but must leave the independence judgement to a human.","The same five-point conflict list appears for other recognised persons: gas and dangerous-substance container experts (art. 35, 4°), EIA experts (art. 38, 4°), safety-report experts (art. 39, 4°), EIA coordinators (art. 39/2, 3°), flood-certificate experts (art. 39/3, 7°) and recognised environmental coordinators (art. 41, § 3, see lk-d504a903-dbd9-4052-98d0-78575e0a1e94); they were read but not restated separately. Art. 37, 2°, 4°, 6° and 9° (software, literature, testing authorities' sound level meters with a twelve-month certificate) were read but only partly restated.","Part B reading (recognitions a construction company hires or meets rather than holds): the duty rests on the recognised laboratory or expert, not on the company that hires it. Flie may record the name, recognition number and report the company enters and show the company's own unvalidated entry, but must not mark a laboratory or expert as recognised, compliant or suitable on that basis.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, that a laboratory or expert is recognised, nor that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-c614948d-42b8-4803-b319-b4a13aa78f78

- inputSha256: `f8b4a72254c1c23c2efd742c16004385627bc1ecab5cb7b5cec551d498f1fbc8`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-a24c2252bf52bf39e24ac122 (context), flemish-vlarel-2010/p-75218895d2230b033e383519 (cited), flemish-vlarel-2010/p-0cafff3531c292a2941c89a9 (context), flemish-vlarel-2010/p-b45c4a293b17f42b460d83d3 (context), flemish-vlarel-2010/p-91228dfe74eae1f76ecdf5db (cited), flemish-vlarel-2010/p-1c57a4c977ef2c4e79620047 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c614948d-42b8-4803-b319-b4a13aa78f78","kind":"obligation","title":"VLAREL arts. 39/1 and 58/1, § 2 (wording from 1 January 2026 and 1 July 2024): a recognised airco-energy expert shows his equipment on request, carries out the inspection of VLAREM II art. 5.16.3.3, § 3, 4°, correctly, gives the operator of the building after each inspection a report with the result, recommendations for cost-effective improvement of the system's energy performance and, where relevant, an evaluation of earlier recommendations, keeps inspection data and reports for at least three years, keeps a list of the previous calendar year's inspections and follows a refresher every five years; inspection reports may be sampled by a designated inspection body","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-75218895d2230b033e383519","versionStart":"2026-01-01","quote":"1° toont op verzoek het materiaal dat hij gebruikt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-75218895d2230b033e383519","versionStart":"2026-01-01","quote":"3° bezorgt na iedere keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW als vermeld in artikel 5.16.3.3, § 3, 4°, van titel II van het VLAREM, een verslag van de keuring aan de exploitant van het gebouw met het airconditioningsysteem."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-75218895d2230b033e383519","versionStart":"2026-01-01","quote":"Het keuringsverslag bevat het resultaat van de keuring, alsook aanbevelingen voor een kostenefficiënte verbetering van de energieprestatie van het gekeurde systeem en, in voorkomend geval, de evaluatie van de aanbevelingen die bij de vorige keuring werden geformuleerd;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-75218895d2230b033e383519","versionStart":"2026-01-01","quote":"Die gegevens en het keuringsverslag worden gedurende ten minste drie jaar bewaard en worden ter beschikking gehouden van de bevoegde afdeling en de keuringsinstelling, vermeld in artikel 58/2;"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-75218895d2230b033e383519","versionStart":"2026-01-01","quote":"5° houdt een overzichtslijst bij van alle keuringen als vermeld in artikel 5.16.3.3, § 3, 4°, van titel II van het VLAREM, die hij in het voorbije kalenderjaar uitgevoerd heeft;"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-75218895d2230b033e383519","versionStart":"2026-01-01","quote":"6° volgt vijfjaarlijks de bijscholing en slaagt voor het bijhorende examen, vermeld in artikel 43/4, 2°, in een erkend opleidingscentrum als vermeld in artikel 6, 4°, f)."},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-91228dfe74eae1f76ecdf5db","versionStart":"2024-07-01","quote":"Een willekeurige selectie van ten minste een statistisch relevant percentage van alle keuringsverslagen die jaarlijks worden verstrekt, wordt aan een controle onderworpen."},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-75218895d2230b033e383519","versionStart":"2026-01-01","quote":"2° voert de keuring, vermeld in artikel 5.16.3.3, § 3, 4°, van titel II van het VLAREM correct uit en interpreteert de resultaten correct;"},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-75218895d2230b033e383519","versionStart":"2026-01-01","quote":"De erkende airco-energiedeskundige, vermeld in artikel 6, 1°, f) :"},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-91228dfe74eae1f76ecdf5db","versionStart":"2024-07-01","quote":"§ 2. de bevoegde afdeling kan de keuringen, vermeld in artikel 39/1, eerste lid, 2°, of de keuringsverslagen, vermeld in artikel 39/1, eerste lid, 3°, op ieder moment onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de bevoegde afdeling."}],"actor":{"text":"A recognised airco-energy expert (art. 6, 1°, f)).","evidenceIds":["e9"]},"action":{"text":"Show equipment on request; carry out and interpret the inspection correctly; after each inspection give the building operator a report with the result and recommendations; keep inspection data and reports; keep a yearly list of inspections; follow the five-yearly refresher.","evidenceIds":["e1","e8","e2","e5","e6"]},"conditions":[{"text":"The report contains the inspection result, recommendations for cost-effective improvement of the energy performance and, where applicable, an evaluation of the previous recommendations.","evidenceIds":["e3"]},{"text":"Under art. 58/1, § 2, the competent division may at any time have the inspections or the inspection reports checked by an inspection body it designates; a random selection of at least a statistically relevant percentage of the yearly inspection reports is checked.","evidenceIds":["e10","e7"]}],"timing":[{"text":"Inspection data and reports are kept at least three years and available to the competent authority and the inspection body; the overview list covers the previous calendar year; refresher every five years.","evidenceIds":["e4","e5","e6"]}],"limitations":["The report goes to the 'exploitant van het gebouw' (operator of the building); a contractor doing the inspection on behalf of a client should check who that is in each case.","Lapse for a missed refresher is in art. 55, § 2 (separate proposition).","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-cc9c7408-40f0-431c-a80c-49ac19bc691b

- inputSha256: `ddd1c0f63800f64ef4bbb554e9bdcf8c69925967fff9cc3ad8703f8029d31064`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-8f738a2e8fa9d17bc400da3b (context), flemish-vlarel-2010/p-092a2bc275e1c228fb9e8f81 (cited), flemish-vlarel-2010/p-880b45f9edff0c1fba40ae8a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cc9c7408-40f0-431c-a80c-49ac19bc691b","kind":"amendment","title":"VLAREL art. 53/6, 11° (future version from 1 January 2027): a recognised drilling company may only carry out works with equipment whose essential motor-driven parts have a GPS tracking system that sends information autonomously, wirelessly and instantly to the Databank Ondergrond Vlaanderen; the minister may set further rules on its operation, on which equipment must be fitted, and on the position, type-of-activity and operation data to be sent; the version in force until 31 December 2026 has no point 11°","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-092a2bc275e1c228fb9e8f81","versionStart":"2027-01-01","quote":"ART. 53/6. (vanaf 2027-01-01)"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-092a2bc275e1c228fb9e8f81","versionStart":"2027-01-01","quote":"11° voert alleen werken uit met materieel waarvan de essentiële motorisch aangedreven onderdelen voorzien zijn van een gps-volgsysteem dat autonoom, draadloos en ogenblikkelijk informatie doorstuurt naar de Databank Ondergrond Vlaanderen."},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-092a2bc275e1c228fb9e8f81","versionStart":"2027-01-01","quote":"De minister kan nadere regels vastleggen met betrekking tot de goede werking van het gps-volgsysteem. De minister kan eveneens nadere regels vastleggen met betrekking tot het met een gps-volgsysteem uit te rusten materieel, de informatie over de positie, het type activiteit en de werking van het materieel, die doorgestuurd moet worden en de wijze waarop;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-092a2bc275e1c228fb9e8f81","versionStart":"2027-01-01","quote":"Het erkende boorbedrijf, vermeld in artikel 6, 7°, a) :"}],"actor":{"text":"A recognised drilling company (art. 6, 7°, a)).","evidenceIds":["e4"]},"action":{"text":"Carry out works only with equipment whose essential motor-driven parts are fitted with a GPS tracking system sending information autonomously, wirelessly and instantly to the Databank Ondergrond Vlaanderen.","evidenceIds":["e2"]},"conditions":[{"text":"The minister may set further rules on the proper working of the GPS system, the equipment to be fitted, and the position, type-of-activity and operation data to be sent and how.","evidenceIds":["e3"]}],"timing":[{"text":"Applies from 1 January 2027 (future version in the archived consolidation).","evidenceIds":["e1"]}],"limitations":["The amending decree that inserts point 11° is not named in the archived consolidation; whether a transitional period or ministerial rules apply was not checked.","This is tracking of drilling equipment sent to a government database, not employee location tracking; Flie should not take on or relay such data (Flie keeps no continuous location tracking). A drilling company's own GPS system is outside Flie.","The point 11° text was read only in the future version; its gap in the current version (points 10° then 12°) is consistent with a numbering reserved for it.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading in the passage gives the start (and, where shown, end) date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","Predecessor wording (checked 10 December 2026 in the same saved Codex copy): the art. 53/6 version in force from 8 April 2025 to 31 December 2026 (passage p-845b0f007a8dcbd78183f0e1, quoted in lk-e258fab1-61b2-4dd3-997f-cbb327f247f1, lk-665d775a-17cd-46af-8a23-a553b05a875a and lk-8f0471c2-10cd-4495-aada-9e140a4ccad0) goes from point 10° to point 12° and has no point 11°.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## lk-d504a903-dbd9-4052-98d0-78575e0a1e94

- inputSha256: `d039b3cb0735474048c40dbe6498bf506a4043280c0eee73bdd0a8c92a5f027e`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-2a25f128679f322b5e3df4a2 (context), flemish-vlarel-2010/p-efaba3f47c17a52d8a6294cc (cited), flemish-vlarel-2010/p-fdac1d6257da55cc3161f15a (cited), flemish-vlarel-2010/p-04860d613f02cc62d8c15e96 (cited), flemish-vlarel-2010/p-24139afa5fda34afe0bffdc9 (cited), flemish-vlarel-2010/p-b0742bf4b13ffe39e5225459 (context), flemish-vlarel-2010/p-f6c6164ef053fcbf5348a2cc (context), flemish-vlarel-2010/p-249bc6a48b44d16b96006a10 (cited), flemish-vlarel-2010/p-418a79f396dce43d026840f9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d504a903-dbd9-4052-98d0-78575e0a1e94","kind":"prohibition","title":"VLAREL art. 41 (recognised environmental coordinator, wording from 5 September 2016 to 31 December 2026): a recognised environmental coordinator (art. 6, 3°, a)) keeps up with environmental science, technology and law through at least thirty hours of continuing training per calendar year, less the hours of the supplementary coordinator course followed that year, and may not use the recognition where it holds a management mandate or function at the client, the client holds one at the coordinator, they are related up to the third degree in the direct line or the fourth degree collaterally, there are financial ties, or the coordinator is controlled or managed by the client","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-efaba3f47c17a52d8a6294cc","versionStart":"2016-09-05","versionEnd":"2026-12-31","quote":"ART. 41. (vanaf 2016-09-05 tot 2026-12-31)"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-fdac1d6257da55cc3161f15a","versionStart":"2016-09-05","versionEnd":"2026-12-31","quote":"De erkende milieucoördinator, vermeld in artikel 6, 3°, a), schoolt zich permanent bij inzake milieuwetenschappen, inclusief milieutechnologie en recht"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-fdac1d6257da55cc3161f15a","versionStart":"2016-09-05","versionEnd":"2026-12-31","quote":"De bijscholing van de milieucoördinator bedraagt ten minste dertig uur per kalenderjaar."},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-04860d613f02cc62d8c15e96","versionStart":"2016-09-05","versionEnd":"2026-12-31","quote":"De milieucoördinator is evenwel vrijgesteld van het volgen van de bijscholing in een bepaald kalenderjaar voor het aantal uren dat hij in datzelfde kalenderjaar de aanvullende vorming volgt"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-24139afa5fda34afe0bffdc9","versionStart":"2016-09-05","versionEnd":"2026-12-31","quote":"De erkende milieucoördinator mag zijn erkenning niet gebruiken als :\n1° hij, in rechte of in feite, bestuursmandaten opneemt of bestuursfuncties uitoefent bij de opdrachtgever;\n2° de opdrachtgever, zelf of met een tussenpersoon, in rechte of in feite bestuursmandaten opneemt of bestuursfuncties uitoefent bij de erkende persoon;\n3° hij bloed- of aanverwant in de rechte lijn tot en met de derde graad en in de zijlijn tot en met de vierde graad is met de opdrachtgever;\n4° er financiële banden zijn tussen hem en de opdrachtgever;\n5° hij rechtstreeks of onrechtstreeks, geheel of gedeeltelijk, gecontroleerd of beheerd wordt door de opdrachtgever."},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-249bc6a48b44d16b96006a10","versionStart":"2026-01-01","versionEnd":"2026-12-10","quote":"a) milieucoördinatoren als vermeld in artikel 4.1.9.1.2, § 2, 2°, d), van titel II van het VLAREM;"}],"actor":{"text":"An environmental coordinator recognised under VLAREL art. 6, 3°, a).","evidenceIds":["e2","e10"]},"action":{"text":"Follows at least thirty hours of continuing training per calendar year and may not use the recognition for a client with which it has the listed management, family, financial or control links.","evidenceIds":["e2","e3","e5"]},"exceptions":[{"text":"Hours spent in the same calendar year on the supplementary coordinator course count against the training duty.","evidenceIds":["e4"]}],"timing":[{"text":"Art. 41 applies until 31 December 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"At least thirty hours per calendar year.","evidenceIds":["e3"]}],"limitations":["Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f), plain text without version IDs; each article heading gives the start (and, where shown, the end) date of the archived wording. Amendments after the archive date and the authentic Belgian Official Gazette text were not checked.","This confirms in the VLAREL text itself the removal of the coordinator category from 1 January 2027 studied in lk-35be9e40-1970-4c6e-a3ec-f18ab11a9fde. From 3 November 2026 VLAREM II itself requires thirty hours of yearly training of every environmental coordinator and sets appointment rules (lk-9aa831af-7eb8-420f-aa47-0d41a7c38b0a, lk-3a982ea7-113f-4006-8d6f-d93051bd2e7a, lk-54e86423-4b08-4c9b-a9a5-90af63d196be); after 31 December 2026 those VLAREM II rules, not VLAREL, govern.","For a construction company with a classified installation (for example a crushing and screening installation marked A or B) that uses an external recognised coordinator, the conflict list applies only until 31 December 2026. Art. 18 (conditions: master or bachelor degree and the first- or second-level course certificate), art. 32, § 2, 15° (recognition by law) and transitional arts. 94, 96 and 97 (all ending 31 December 2026) were read but not restated.","Part B reading (recognitions a construction company hires or meets rather than holds): the duty rests on the recognised laboratory or expert, not on the company that hires it. Flie may record the name, recognition number and report the company enters and show the company's own unvalidated entry, but must not mark a laboratory or expert as recognised, compliant or suitable on that basis.","Successor wording (checked 10 December 2026 in the same saved Codex copy): art. 6, 3°, a), keeps the same wording in the art. 6 version from 11 to 31 December 2026 (passage p-9b5e68cee2f72f0f9e49c5c4); from 1 January 2027 the consolidated text shows art. 41 (passage p-55aeb75fec277ebf43872f2b), art. 18 (passage p-a3e801ce585fea113235c833) and art. 6, 3° (passage p-90dca65d0595dbe20a64e255, '3°...;') without content. No successor proposition is needed because the rule ends on 31 December 2026.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, that a laboratory or expert is recognised, nor that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarel-2010 p-418a79f396dce43d026840f9 (context by lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b, lk-d504a903-dbd9-4052-98d0-78575e0a1e94)

```text
c) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
d) ...;
e) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, vermeld in artikel 6.5.6.4 van titel II van het VLAREM;
f) voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 8 van het Bodemdecreet;
h) voor het uitreiken van het certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV en van het actualisatie-examen, vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
i) voor het uitreiken van het certificaat van bekwaamheid voor brandbeveiligingsapparatuur, vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
j) voor het uitreiken van het certificaat van bekwaamheid voor elektrische schakelinrichtingen, vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
k) voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
l) voor het uitreiken van het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
5° laboratoria :
a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd.
Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :
1) afvalwater;
2) oppervlaktewater;
3) grondwater;
4) drinkwater;
De minister kan de deeldomeinen voor een pakket vastleggen;
b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
c) laboratorium in de discipline bodem, deeldomein bodembescherming, voor het nemen van monsters en het uitvoeren van metingen en analyses in het kader van de bodembescherming, vermeld in artikel 54 en artikel 57, §2 van het besluit van de Vlaamse Regering 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid voor het pakket, vermeld in bijlage 3, 3°, die bij dit besluit is gevoegd;
```

### flemish-vlarel-2010 p-14aee1e494f1d917ca142080 (cited by lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b)

```text
d) laboratorium in de discipline bodem, deeldomein bemesting, de discipline mest en de discipline diervoeder, voor het nemen van monsters en het uitvoeren van analyses op bodem, meststoffen en diervoeders in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
e) laboratorium in de discipline afvalstoffen en andere materialen voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses ter uitvoering van titel II en III van het VLAREM en het Materialendecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd;
f) laboratorium in de discipline bodem, deeldomein bodemsanering, voor het uitvoeren van analyses op bodem ter uitvoering van het Bodemdecreet en zijn uitvoeringsbesluiten en de toepassing van die analyses ter uitvoering van titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 6°, die bij dit besluit is gevoegd;
6° bodemsaneringsdeskundigen : bodemsaneringsdeskundigen als vermeld in het Bodemdecreet, van type 1 of type 2 :
Een bodemsaneringsdeskundige van type 1 kan de volgende taken uitvoeren in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan :
a) het leiden van de uitvoering van een oriënterend bodemonderzoek;
b) het voorstellen en het leiden van de uitvoering van voorzorgsmaatregelen en veiligheidsmaatregelen, voor zover die maatregelen geen grondwateronttrekkingen omvatten;
c) het leiden van het opstellen van een technisch verslag;
d) het leiden van het opstellen van een studie van de ontvangende grond;
e) het opstellen van een evaluatierapport als vermeld in artikel 78 van het Bodemdecreet.
Een bodemsaneringsdeskundige van type 2 kan alle taken uitvoeren die in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan aan een bodemsaneringsdeskundige zijn toegewezen;
7° bedrijven :
a) boorbedrijf met betrekking tot een of meer van de volgende disciplines, waarbij de boringen die uitgevoerd worden in het kader van het Bodemdecreet en de uitvoeringsbesluiten ervan, funderingsboringen, draineringen, handboringen en horizontale boringen voor zover die niet vergunningsplichtig zijn, worden uitgesloten van het toepassingsgebied van deze disciplines :
1) bemalingen, met inbegrip van proefbemalingen als vermeld in rubriek 53.1, 1°, van de indelingslijst, die is opgenomen in bijlage 1 bij titel II van het VLAREM;
2) andere grondwaterwinningen : andere grondwaterwinningen dan de grondwaterwinningen, vermeld in punt 1) en beperkt tot een diepte van minder dan 500 meter onder het maaiveld;
3) stabiliteitsboringen en geotechnische boringen, met uitzondering van stabiliteitsboringen en geotechnische boringen als vermeld in rubriek 55.2 en 55.3 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet Milieubeleid;
4) verticale boringen:
a) verticale boringen als vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
b) boringen die vallen onder de uitzondering, vermeld in rubriek 55.1 van de indelingslijst die is opgenomen in bijlage 1 bij titel II van het VLAREM, met uitzondering van de boringen, vermeld in punt 3);
5) andere boringen : andere boringen dan de boringen, vermeld in punt 1) tot en met 4);
```

### flemish-vlarel-2010 p-e9fe6adf8511efc897f52738 (cited by lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b)

```text
De houders van een erkenning in een van de disciplines, vermeld in het eerste lid, 7°, a), zijn ook erkend voor de aanleg, wijziging en verbouwing van peilputten.
b) koeltechnisch bedrijf als vermeld in artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
c) bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
8° keuringsinstelling voor het keuren van een koeltechnisch bedrijf als vermeld in artikel 25/4, 4°.
```

### flemish-vlarel-2010 p-68ecd8b3f86c39cf703d3649 (context by lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b)

```text
ART. 13/1. (vanaf 2026-01-01)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor de airco-energiedeskundige, vermeld in artikel 6, 1°, f) :
1° een natuurlijke persoon zijn;
2° voldoen aan minstens een van de voorwaarden, vermeld in bijlage 13, die bij dit besluit is gevoegd;
3° in het bezit zijn van het certificaat van bekwaamheid inzake de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, dat uitgereikt is door een erkend opleidingscentrum als vermeld in artikel 6, 4°, f), nadat de persoon de opleiding gevolgd heeft en geslaagd is voor het bijhorende examen, vermeld in artikel 43/4, § 1. Als het certificaat van bekwaamheid ouder is dan vijf jaar na de datum van het slagen voor het examen, moet hij een bewijs voorleggen dat hij een bijscholing gevolgd heeft en geslaagd is voor het bijhorende examen, vermeld in artikel 43/4, § 2, in een erkend opleidingscentrum als vermeld in artikel 6, 4°, f);
4° ...
```

### flemish-vlarel-2010 p-12ac68192c4242feb91982df (context by lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b)

```text
20° compendium : bundel met methoden voor het nemen van monsters en het uitvoeren van metingen en analyses, die Europese (EN), internationale (ISO) of andere genormeerde methoden of methoden die door het referentielaboratorium van het Vlaamse Gewest werden gevalideerd in opdracht van de Vlaamse overheid, omvatten, in voorkomend geval met inbegrip van de validatie- en kwaliteitseisen voor die methoden;
21° code van goede praktijk : door de bevoegde afdeling aanvaarde en voor het publiek toegankelijke geschreven regels met betrekking tot de activiteiten en maatregelen, vermeld in dit besluit;
22° deeldomein afvalwater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot de emissiegrenswaarden voor afvalwater, vermeld in titel II van het VLAREM. Die concentratieniveaus kunnen door de minister vastgelegd worden;
23° deeldomein oppervlaktewater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot de milieukwaliteitsnormen voor oppervlaktewater, vermeld in titel II van het VLAREM. Die concentratieniveaus kunnen door de minister vastgelegd worden;
24° deeldomein grondwater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot de milieukwaliteitsnormen voor grondwater, vermeld in titel II van het VLAREM. Die concentratieniveaus kunnen door de minister vastgelegd worden;
25° deeldomein drinkwater : water waarbij de te meten parameters concentratieniveaus bestrijken die representatief zijn met betrekking tot het besluit van de Vlaamse Regering van 13 december 2002 houdende reglementering inzake de kwaliteit en levering van water, bestemd voor menselijke consumptie. Die concentratieniveaus kunnen door de minister vastgelegd worden.
26° Materialendecreet : het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
27° Bodemdecreet : het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming;
28° VLAREBO : het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming;
29° OVAM : Openbare Vlaamse Afvalstoffenmaatschappij;
30° de afdeling, bevoegd voor afval- en materialenbeheer : de afdeling Afval- en Materialenbeheer van de OVAM;
31° afdeling, bevoegd voor bodembeheer : de afdeling Bodembeheer van de OVAM;
32° Mestbank : de afdeling Mestbank van de Vlaamse Landmaatschappij;
33° Mestdecreet : het Mestdecreet van 22 december 2006;
34° gps-datalogger : systeem dat plaats en tijdstip van een monsterneming ondubbelzinnig registreert op basis van global positioning;
35° het compendium bemonsterings- en analysemethodes in het kader van het Mestdecreet : het methodenboek met bemonsterings- en analysemethodes voor meststoffen, bodem en diervoeders in het kader van het Mestdecreet, vermeld in artikel 61, § 8, eerste lid, van het Mestdecreet;
36° het referentielaboratorium van het Vlaamse Gewest : de Vlaamse Instelling voor Technologisch Onderzoek;
37° VMM : Vlaamse Milieumaatschappij;
38° ...;
39° ...;
```

### flemish-vlarel-2010 p-f74e9e4c95cd430f64135d4a (cited by lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b)

```text
40° ...;
41° ...
42° agentschap Onroerend Erfgoed : het agentschap Onroerend Erfgoed van het beleidsdomein Omgeving;
43° bevoegde afdeling :
a) voor de erkenning, vermeld in artikel 6, 1°, a) tot en met e), en g), 2°, d), 3°, 4°, a) en e), en 5°, a) en b): de afdeling van het departement, bevoegd voor erkenningen;
b) voor de erkenning, vermeld in artikel 6, 1°, f), 2°, a) tot en met b) en e) tot en met i), 4°, b) tot en met d), f), en h) tot en met l), 7°, b) en c), en 8° : het Vlaams Energie- en Klimaatagentschap;
c) voor de erkenning, vermeld in artikel 6, 5°, c) en d): de Mestbank;
d) voor de erkenning, vermeld in artikel 6, 5°, e) : de afdeling, bevoegd voor afval- en materialenbeheer;
e) voor de erkenning, vermeld in artikel 6, 4°, g), 5°, f), en 6° : de afdeling, bevoegd voor bodembeheer;
f) voor de erkenning, vermeld in artikel 6, 7°, a) : de entiteit binnen de VMM die bevoegd is voor de erkenning van boorbedrijven;
g) voor de registratie als monsternemer in het kader van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid of de registratie als monsternemer in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan: de Mestbank;
h) ...;
i) voor de erkenning, vermeld in artikel 6, 1°, h): de entiteit binnen de VMM die bevoegd is voor de erkenning van deskundigen overstromingsattest;
44° ...
45° titel III van het VLAREM : het besluit van de Vlaamse Regering van 16 mei 2014 houdende bijkomende algemene en sectorale milieuvoorwaarden voor GPBV-installaties;
46° verordening nr. 1005/2009 : verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;
47° verordening nr. 517/2014 : verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van verordening (EG) nr. 842/2006;
48° verordening nr. 2015/2066 : uitvoeringsverordening (EU) 2015/2066 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen die gefluoreerde broeikasgassen bevattende elektrische schakelinrichtingen installeren, servicen, onderhouden, repareren of buiten dienst stellen of gefluoreerde broeikasgassen terugwinnen uit stationaire elektrische schakelinrichtingen;
49° verordening nr. 2015/2067 : uitvoeringsverordening (EU) 2015/2067 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur en koeleenheden op koelwagens en koelaanhangwagens die gefluoreerde broeikasgassen bevatten, en voor de certificering van bedrijven betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur die gefluoreerde broeikasgassen bevat;
50° verordening nr. 304/2008 : verordening (EG) nr. 304/2008 van de Commissie van 2 april 2008 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning van de certificering van bedrijven en personeel op het gebied van stationaire brandbeveiligingssystemen en brandblusapparaten die bepaalde gefluoreerde broeikasgassen bevatten;
```

### flemish-vlarel-2010 p-7fc6019a34d12a819c34a36c (context by lk-3adfe32a-6449-4417-ba2a-5e9aa7129e7b)

```text
51° verordening nr. 306/2008 : verordening (EG) nr. 306/2008 van de Commissie van 2 april 2008 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning van de certificering van personeel voor de terugwinning van bepaalde oplosmiddelen op basis van gefluoreerde broeikasgassen uit apparatuur;
52° verordening nr. 307/2008 : verordening (EG) nr. 307/2008 van de Commissie van 2 april 2008 tot vaststelling, ingevolge Verordening (EG) nr. 842/2006 van het Europees Parlement en de Raad, van minimumeisen voor opleidingsprogramma's en de voorwaarden voor wederzijdse erkenning van opleidingsgetuigschriften voor personeel op het gebied van bepaalde gefluoreerde broeikasgassen bevattende klimaatregelingssystemen in bepaalde motorvoertuigen;
53° gefluoreerde broeikasgassen : fluorkoolwaterstoffen, perfluorkoolstoffen, zwavelhexafluoride en andere broeikasgassen die fluor bevatten als vermeld in bijlage I van verordening nr. 517/2014, afzonderlijk of in een mengsel;
54° ozonlaagafbrekende stoffen : de stoffen die zijn opgenomen in bijlage I van verordening nr. 1005/2009, met inbegrip van de isomeren ervan, afzonderlijk of in een mengsel, ongeacht of het nieuw geproduceerde, teruggewonnen, gerecycleerde of geregenereerde stoffen betreft;
55° koelinstallatie : het geheel van de onderdelen en apparaten die nodig zijn voor de werking van een koelsysteem. Het gaat hier ook om luchtconditioneringsinstallaties en warmtepompen die een koelsysteem bevatten;
56° ton CO2-equivalent : een hoeveelheid broeikasgassen, uitgedrukt als het product van het gewicht van de broeikasgassen in metrische ton en het aardopwarmingsvermogen ervan;
57° aardopwarmingsvermogen : het klimaatopwarmingsvermogen van een broeikasgas in verhouding tot dat van CO2, berekend in termen van het opwarmingsvermogen in een periode van honderd jaar van één kilogram van een broeikasgas in verhouding tot één kilogram CO2, als opgenomen in bijlage I, II en IV van verordening nr. 517/2014 of, voor mengsels, berekend volgens de methode, vermeld in bijlage IV van verordening nr. 517/2014;
58° brandbeveiligingsapparatuur : de apparatuur en de systemen die worden gebruikt bij brandbeveiligings- en brandblustoepassingen. Brandblussers maken hier ook deel van uit;
59° instantie die het sectorale opleidingsbeleid ondersteunt : een instantie die het sectorale opleidingsbeleid ondersteunt zoals bepaald in de collectieve arbeidsovereenkomsten van de sectoren voor het Garagebedrijf (P.C. 112), het Koetswerk (P.s.C. 149.02), de Metaalhandel (P.s.C. 149.04) en de Terugwinning van metalen (P.s.C. 142.01);
60° klimaatregelingsapparatuur in bepaalde motorvoertuigen : de apparatuur die hoofdzakelijk bedoeld is om de luchttemperatuur en de vochtigheid in de passagiersruimte van een voertuig te regelen;
61° elektrische schakelinrichtingen : schakeltoestellen en combinaties daarvan met de bijbehorende controle-, meet-, beschermings- en reguleringsapparatuur, en samenstellingen van dergelijke toestellen en apparatuur met de bijbehorende koppelingen, accessoires, behuizingen en ondersteunende structuren, die bedoeld zijn voor gebruik in verband met het opwekken, het overbrengen, de distributie en de omzetting van elektrische energie;
62° installatie : het samenvoegen van twee of meer delen van apparatuur of circuits die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of daartoe ontworpen zijn, om een systeem te monteren op de plaats waar het zal worden geëxploiteerd, dat met zich meebrengt dat gastransporterende geleiders van een systeem worden samengevoegd om een circuit te voltooien, ongeacht of het systeem na montage moet worden gevuld of niet;
63° onderhoud : alle activiteiten, met uitsluiting van terugwinning en controles op lekken als vermeld in artikel 4 van verordening nr. 517/2014 en artikel 23 van verordening nr. 1005/2009 die met zich brengen dat de circuits die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of daartoe ontworpen zijn, worden geopend, namelijk het toevoegen aan het systeem van gefluoreerde broeikasgassen, het verwijderen van een of meer onderdelen van het circuit of de apparatuur, het opnieuw monteren van twee of meer onderdelen van het circuit of de apparatuur, alsook het repareren van lekkages;
64° reparatie : het herstel van beschadigde of lekkende producten of apparatuur die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of nodig hebben voor de werking ervan, en waarvan een onderdeel zulke gassen bevat dan wel daartoe ontworpen is;
65° buitendienststelling : het definitieve stilleggen en buiten werking of gebruik stellen van een product of deel van de apparatuur dat gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat;
66° terugwinning : het verzamelen en opslaan van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uit producten, waaronder houders, en apparatuur gedurende het onderhoud, dan wel voorafgaand aan de verwijdering van de producten of de apparatuur;
67° koelwagen: een motorvoertuig met een gewicht van meer dan 3,5 ton dat primair bestemd en gebouwd is om goederen te vervoeren en dat met een koeleenheid is uitgerust;
68° koelaanhangwagen: een voertuig dat bestemd en gebouwd is om door een vrachtwagen of een trekker te worden gesleept, primair om goederen te vervoeren en dat met een koeleenheid is uitgerust;
69° VLAREMA: het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
```

### flemish-vlarel-2010 p-25a282975625d7921b7f5234 (context by lk-47315b62-9bf3-4f48-9df3-9829e368f487)

```text
§ 1. Voor de behandeling van een aanvraag tot erkenning wordt een retributie geheven, waarvan de opbrengst rechtstreeks en integraal in het Fonds voor de behandeling van de erkenningsaanvragen en de uitoefening van het toezicht op de erkenningen met betrekking tot het leefmilieu wordt gestort, ten laste van elke natuurlijke persoon of rechtspersoon die een aanvraag tot erkenning als vermeld in artikel 6, indient.
De bedragen van die retributie worden vastgesteld in bijlage 18, A, die bij dit besluit is gevoegd.
```

### flemish-vlarel-2010 p-6a50d54d2fddfcefb4c8a905 (cited by lk-47315b62-9bf3-4f48-9df3-9829e368f487)

```text
§ 2. Voor de uitoefening van het toezicht op de erkenning wordt een retributie geheven, waarvan de opbrengst rechtstreeks en integraal in het Fonds voor de behandeling van de erkenningsaanvragen en de uitoefening van het toezicht op de erkenningen met betrekking tot het leefmilieu wordt gestort, ten laste van elke natuurlijke persoon of rechtspersoon die in het bezit is van een erkenning als vermeld in artikel 6. Die retributie is op de volgende tijdstippen verschuldigd :
1° in geval van personen die van rechtswege erkend zijn conform artikel 32, § 2, eerste lid, 1° tot en met 10°, 12°, b), 13° en 15°, of van personen die met toepassing van artikel 32, § 1, op basis van een gelijkwaardige titel van rechtswege erkend zijn als technicus als vermeld in artikel 6, 2° : jaarlijks, te beginnen vanaf het jaar nadat het erkenningsbewijs verkregen is, uiterlijk op 31 mei van het betreffende jaar;
2° in geval van een laboratorium in de discipline bodem, deeldomein bodembescherming of bemesting: jaarlijks, te beginnen vanaf het jaar nadat de registratie van de monsternemer verkregen is, uiterlijk op 31 mei van het betreffende jaar;
3° in alle andere gevallen dan de gevallen, vermeld in punt 1° en 2° : jaarlijks, te beginnen vanaf het jaar nadat de erkenning verleend is, uiterlijk op 31 mei van het betreffende jaar.
De bedragen van die retributie worden vastgesteld in bijlage 18, B, die bij dit besluit is gevoegd.
```

### flemish-vlarel-2010 p-1ffdbd49b3cf6a7806733f38 (context by lk-47315b62-9bf3-4f48-9df3-9829e368f487)

```text
§ 3. De retributies, vermeld in paragraaf 1 en 2, gelden niet voor de volgende categorieën van erkenningen:
1° de opleidingscentra, vermeld in artikel 6, 4° ;
2° de keuringsinstellingen, vermeld in artikel 6, 8°.
```

### flemish-vlarel-2010 p-671b168c3917a74eae75905a (cited by lk-47315b62-9bf3-4f48-9df3-9829e368f487)

```text
b) type 2 | 500 euro
bedrijven
- boorbedrijf
a) voor een eerste discipline | 500 euro
b) per bijkomende discipline | 125 euro
- bedrijf voor brandbeveiligingsapparatuur | 500 euro
B. Retributie voor de uitoefening van het toezicht op de erkenning
categorie erkenning | bedrag
deskundigen
- milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen | 100 euro
- milieudeskundige in de discipline bodemcorrosie | 100 euro
- milieudeskundige in de discipline geluid en trillingen | 100 euro
- MER-deskundige
a) voor een eerste discipline | 100 euro
b) per bijkomende discipline | 25 euro
- VR-deskundige | 100 euro
- airco-energiedeskundige | 25 euro
- MER-coördinator
a) indien niet erkend als MER-deskundige | 100 euro
b) indien erkend als MER-deskundige | 25 euro
```

### flemish-vlarel-2010 p-bf2368ed913f4ad41ded6ba7 (cited by lk-47315b62-9bf3-4f48-9df3-9829e368f487)

```text
- deskundige overstromingsattest | 100 euro
technici
- technicus vloeibare brandstof | 25 euro
- technicus gasvormige brandstof | 25 euro
- technicus stookolietanks | 25 euro
- koeltechnicus | 25 euro
- technicus voor brandbeveiligingsapparatuur | 25 euro
- technicus voor elektrische schakelinrichtingen | 25 euro
- technicus voor apparatuur die oplosmiddelen bevat | 25 euro
- technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen | 30 euro
milieucoördinatoren en milieuverificateurs
- milieucoördinatoren | 50 euro
- milieuverificateurs | 50 euro
laboratoria
- laboratorium in de discipline bodem, deeldomein bodembescherming of bemesting: per geregistreerd monsternemer | 50 euro
- laboratorium in de discipline mest voor het pakket M-M6 | 100 euro
bodemsaneringsdeskundigen
a) type 1 | 50 euro
b) type 2 | 100 euro
bedrijven
```

### flemish-vlarel-2010 p-838bfd55a70c736453870119 (cited by lk-47315b62-9bf3-4f48-9df3-9829e368f487)

```text
- boorbedrijf
a) voor een eerste discipline | 100 euro
b) per bijkomende discipline | 25 euro
- koeltechnisch bedrijf | 100 euro
- bedrijf voor brandbeveiligingsapparatuur | 100 euro
BIJLAGE 23 (vanaf 2025-03-02)
Bijlage 23. Onderdelen van de opleiding voor de monsternemer, vermeld in artikel 53/1, §6, en 53/2, §6
De opleiding bestaat uit ten minste de volgende onderdelen:
1° een theoretisch onderdeel:
a) de kwaliteitsprocedures en technische procedures van het erkende laboratorium in wiens opdracht de monsternemer monsternames wenst uit te voeren en dit met betrekking tot het nemen van bodemmonsters conform het BOC of het BAM;
b) het VLAREL inzake de registratie als monsternemer;
c) het BAM inzake het nemen van bodemmonsters voor een registratie als monsternemer in het kader van het Mestdecreet en de uitvoeringsbesluiten;
d) het BOC inzake het nemen van bodemmonsters voor een registratie als monsternemer in het kader van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid;
2° een praktisch onderdeel:
a) het correct uitvoeren van een monstername conform het BAM voor een registratie als monsternemer in het kader van het Mestdecreet en de uitvoeringsbesluiten;
b) het correct uitvoeren van een monstername conform het BOC voor een registratie als monsternemer in het kader van het besluit van de Vlaamse Regering van 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid;
c) de bewaring en het transport van bodemmonsters;
d) de bediening en het onderhoud van alle apparatuur in het kader van monsternames.
```

### flemish-vlarel-2010 p-743f7c4bdc979e7b19b4cbf0 (context by lk-47315b62-9bf3-4f48-9df3-9829e368f487)

```text
§ 6. Als de procedure tot schorsing of opheffing van de registratie wordt stopgezet, worden de monsternemer en het erkende laboratorium waarvoor de monsternemer geregistreerd is, daarvan op de hoogte gebracht.
BIJLAGE 18. (vanaf 2025-03-02 tot 2026-12-31)
Retributies voor de behandeling van de aanvraag en de uitoefening van het toezicht op de erkenningen met betrekking tot het leefmilieu
A. Retributie voor de behandeling van de aanvraag tot erkenning
categorie erkenning | bedrag
deskundigen
- milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen | 500 euro
- milieudeskundige in de discipline bodemcorrosie | 500 euro
- milieudeskundige in de discipline geluid en trillingen | 500 euro
- MER-deskundige
a) voor een eerste discipline indien niet erkend als MER-coördinator | 500 euro
b) voor een eerste discipline indien erkend als MER-coördinator | 125 euro
c) per bijkomende discipline | 125 euro
- VR-deskundige | 500 euro
- MER-coördinator
a) indien niet erkend als MER-deskundige | 500 euro
b) indien erkend als MER-deskundige | 125 euro
- deskundige overstromingsattest | 500 euro
bodemsaneringsdeskundigen
a) type 1 | 250 euro
```

### flemish-vlarel-2010 p-703c7f8145ff1a2b35f861e6 (context by lk-47315b62-9bf3-4f48-9df3-9829e368f487)

```text
ART. 55. (vanaf 2025-01-01 tot 2026-12-31)
```

### flemish-vlarel-2010 p-a2f55c5bc4aae5cbaf3e09c5 (context by lk-47315b62-9bf3-4f48-9df3-9829e368f487)

```text
§ 1. De erkenning vervalt van rechtswege op de dag dat de erkenninghouder aan de bevoegde afdeling de stopzetting van het gebruik van de erkenning meedeelt.
§1/1. De erkenning als laboratorium als vermeld in artikel 6, 5°, a), voor een deeldomein van een pakket vervalt van rechtswege als het deeldomein niet meer vastgelegd is door de minister.
```

### flemish-vlarel-2010 p-4c0e5a6f5f41863bec3dea4a (cited by lk-47315b62-9bf3-4f48-9df3-9829e368f487)

```text
§ 2. De erkenning van een airco-energiedeskundige als vermeld in artikel 6, 1°, f), of een technicus als vermeld in artikel 6, 2°, a), b) en d), vervalt ook in een van de volgende gevallen :
1° als hij de bijscholing niet heeft gevolgd;
2° als de erkende persoon niet tijdig slaagt voor de proef inzake de bijscholing.
In dat geval moet, voor de erkenning opnieuw kan worden verleend, de airco-energiedeskundige of de technicus de bijscholing volgen en slagen voor het bijhorende examen, vermeld in artikel 39/1, eerste lid, 6°, respectievelijk artikel 40, eerste lid, 3°.
§ 2/1. De erkenning van een deskundige als vermeld in artikel 6, 1°, c), d), e) of g), of een milieucoördinator als vermeld in artikel 6, 3°, a), vervalt ook als hij gedurende twee opeenvolgende kalenderjaren het totale aantal te volgen uren van de bijscholing niet gevolgd heeft.
In dat geval moet hij, voor de erkenning opnieuw kan worden verleend, het resterende aantal nog te volgen uren van de bijscholing volgen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 2°, of § 2, 2°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2016, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 3°, of § 2, 3°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2000, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
§ 2/2. Een erkenning is van rechtswege geschorst als de retributie, vermeld in artikel 54/1, § 2, na ingebrekestelling van de erkende persoon niet wordt betaald. De schorsing van de erkenning gaat in dertig dagen na de datum van de verzending van de ingebrekestelling en duurt tot de dag waarop de retributie betaald wordt. De erkenning vervalt van rechtswege als de retributie nog altijd niet betaald is dertig dagen na de datum van de aanvang van de schorsing van de erkenning.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 2°, of § 2, 2°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2016, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
Met behoud van de toepassing van hoofdstuk 9 en 13 van dit besluit zijn de bijzondere erkenningsvoorwaarden, vermeld in artikel 18, § 1, 3°, of § 2, 3°, niet van toepassing voor milieucoördinatoren die erkend zijn op basis van een aanvraag die is ingediend voor 1 januari 2000, en die opnieuw een erkenning willen verkrijgen nadat hun erkenning van rechtswege is vervallen.
§ 2/3. De erkenning van een koeltechnicus als vermeld in artikel 6, 2°, e), vervalt ook als hij niet tijdig slaagt voor het actualisatie-examen.
In het geval, vermeld in het eerste lid, moet de koeltechnicus slagen voor het actualisatie-examen, vermeld in artikel 40/1, 4°, voor de erkenning opnieuw kan worden verleend.
§2/4. De erkenning van een deskundige overstromingsattest als vermeld in artikel 6, 1°, h), vervalt van rechtswege in de volgende gevallen:
1° als de deskundige de bijscholing niet heeft gevolgd. In dat geval toont de deskundige, voor de erkenning opnieuw kan worden verleend, aan dat hij de bijscholing, vermeld in artikel 39/3, 4°, gevolgd heeft.
2° als de deskundige niet meer over de erkenning als keurder, vermeld in artikel 13/3, 2°, beschikt.
```

### flemish-vlarel-2010 p-74af18caec36e0f8648a9ff1 (context by lk-47315b62-9bf3-4f48-9df3-9829e368f487)

```text
§ 3. In afwijking van paragraaf 2, 2/1, 2/3 en 2/4, 1° vervalt de erkenning niet van rechtswege als de bevoegde afdeling beslist, op basis van de door de erkende persoon voor te leggen bewijzen, dat hij om redenen van overmacht niet in staat was de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze de erkende persoon een nieuwe termijn opleggen waarbinnen die de bijscholing moet volgen of met gunstig gevolg de proef moet afleggen, opdat zijn erkenning niet van rechtswege zou vervallen.
§3/0. In afwijking van paragraaf 2, 2/1 en 2/3 vervallen de erkenningen voor deskundigen en technici, vermeld in artikel 6, 1°, f) en 2°, a), b), d), e) en f) niet van rechtswege als de bevoegde afdeling beslist dat geen van de erkende personen om redenen van overmacht in staat is de bijscholing te volgen of de proef af te leggen. Als de bevoegde afdeling tot die beslissing komt, zal ze die erkende personen een nieuwe termijn opleggen waarbinnen de bijscholing wordt gevolgd of met gunstig gevolg de proef wordt afgelegd, opdat de erkenning niet van rechtswege vervalt.
§ 3/1. De erkenning van een bodemsaneringsdeskundige als vermeld in artikel 6, 6°, vervalt van rechtswege in de volgende gevallen :
1° als het gaat om een bodemsaneringsdeskundige van type 1 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, eerste lid;
2° als het gaat om een bodemsaneringsdeskundige van type 2 : hij beschikt gedurende een periode van negentig opeenvolgende dagen niet over minstens één persoon met een individuele handtekeningsbevoegdheid als vermeld in artikel 53/4, § 2, tweede lid.
```

### flemish-vlarel-2010 p-aed38ff61fc47a975f6c7f93 (cited by lk-47315b62-9bf3-4f48-9df3-9829e368f487)

```text
§ 4. De retributies, vermeld in paragraaf 1 en 2, gelden ook niet in de volgende gevallen :
1° bij een uitbreiding van de erkenning van een milieudeskundige als vermeld in artikel 6, 1°, a) en c), in de discipline waarvoor de milieudeskundige erkend is;
2° bij een uitbreiding van de erkenning van een MER-deskundige in de discipline waarvoor de MER-deskundige erkend is;
3° bij de erkenning als MER-deskundige in de discipline geluid en trillingen als vermeld in artikel 6, 1°, d), 7);
4° bij een uitbreiding van de erkenning van een technicus gasvormige brandstof als vermeld in artikel 6, 2°, b), met de module GII.
5° bij een uitbreiding van de erkenning van een koeltechnicus als vermeld in artikel 6, 2°, e), met een andere categorie;
6° bij de erkenning als technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 6, 2°, i);
7° bij de erkenning als laboratorium als vermeld in artikel 6, 5°, a), b), d), met betrekking tot de discipline diervoeder, e) en f);
8° bij de erkenning als laboratorium als vermeld in artikel 6, 5°, d), met betrekking tot de discipline mest tenzij het laboratorium alleen erkend is voor het pakket M-M6 als vermeld in bijlage 3, 4°.
```

### flemish-vlarel-2010 p-f18698fe15aea237113d4cd9 (cited by lk-47315b62-9bf3-4f48-9df3-9829e368f487)

```text
§ 5. De retributie, vermeld in paragraaf 1, is niet van toepassing:
1° op de personen die van rechtswege erkend zijn conform artikel 32;
2° voor de eerste aanvraag tot erkenning als laboratorium als vermeld in artikel 6, 5°, d), met betrekking tot de discipline mest voor het pakket M-M6 als vermeld in bijlage 3, 4°.
```

### flemish-vlarel-2010 p-f90b682ce7bf7f9a7f62bb52 (cited by lk-47315b62-9bf3-4f48-9df3-9829e368f487)

```text
§ 6. In uitzonderlijke gevallen kan het afdelingshoofd van de bevoegde afdeling of diens plaatsvervanger op basis van een gemotiveerde aanvraag beslissen een persoon geheel of gedeeltelijk vrij te stellen van een verschuldigde retributie, vermeld in paragraaf 2.
```

### flemish-vlarel-2010 p-770f04f32997ca5ffa5d9a73 (context by lk-47315b62-9bf3-4f48-9df3-9829e368f487)

```text
ART 56/1. (vanaf 2025-03-02)
```

### flemish-vlarel-2010 p-90bb5697c77a526a3d608f02 (context by lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2)

```text
§ 4. De bevoegde afdeling brengt de persoon op de hoogte van de schorsing of het verval van rechtswege van zijn erkenning.
```

### flemish-vlarel-2010 p-f6c6164ef053fcbf5348a2cc (cited by lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2, lk-d504a903-dbd9-4052-98d0-78575e0a1e94)

```text
ART. 6. (vanaf 2026-01-01 tot 2026-12-10)
De erkenningen worden ingedeeld in de volgende categorieën :
1° deskundigen :
a) milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM, met betrekking tot een of meer van de domeinen, vermeld in bijlage 4, die bij dit besluit is gevoegd;
b) milieudeskundige in de discipline bodemcorrosie, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM;
c) milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 1.3.1.1, § 2, van titel II van het VLAREM, met betrekking tot een van de deeldomeinen of voor beide :
1) geluid, voor :
a. het uitvoeren van akoestische onderzoeken, het opstellen en begeleiden van saneringsplannen volgens de bijlagen 4.5.2 en 4.5.3 van titel II van het VLAREM en het beproeven of controleren van apparaten en inrichtingen die lawaai kunnen veroorzaken, die bestemd zijn om het lawaai te meten of de hinder ervan te verhelpen;
b. optioneel, het beproeven of controleren van apparaten en inrichtingen die bestemd zijn om het lawaai te dempen of op te slorpen;
2) trillingen, voor het uitvoeren van trillingsmetingen, het opstellen en begeleiden van saneringsplannen en het beproeven of controleren van apparaten en inrichtingen die trillingen kunnen veroorzaken, die bestemd zijn om trillingen te meten of de hinder ervan te verhelpen;
d) MER-deskundige : deskundige voor het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid, met betrekking tot een of meer van de volgende disciplines en deeldomeinen :
1) mens : gezondheid, mobiliteit en ruimtelijke aspecten;
2) biodiversiteit;
3) bodem : pedologie en geologie;
4) water : geohydrologie, oppervlakte- en afvalwater, en mariene waters;
5) lucht : geur en luchtverontreiniging;
6) ...
7) geluid en trillingen : geluid en trillingen;
8) klimaat;
9) landschap, bouwkundig erfgoed en archeologie : landschap, bouwkundig erfgoed en archeologie;
```

### flemish-vlarel-2010 p-249bc6a48b44d16b96006a10 (cited by lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2, lk-d504a903-dbd9-4052-98d0-78575e0a1e94)

```text
e) VR-deskundige : deskundige voor het opstellen van omgevings- en ruimtelijke veiligheidsrapporten als vermeld in titel IV van het decreet Milieubeleid;
f) airco-energiedeskundige: deskundige voor het uitvoeren van keuringen aan airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW als vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) MER-coördinator: deskundige die het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid coördineert;
h) deskundige overstromingsattest: deskundige voor het opstellen van een overstromingsattest als vermeld in artikel 8/2 van het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
2° technici :
a) technicus vloeibare brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
b) technicus gasvormige brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
c) ...;
d) stookolietechnicus : de erkende technicus als vermeld in artikel 6.5.6.3 van titel II van het VLAREM;
e) koeltechnicus van categorie I, II, III of IV als vermeld in artikel 4.4.8.4, artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, artikel 6.8.1.1 of artikel 6.8.6.1 van titel II van het VLAREM;
f) technicus voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
g) technicus voor elektrische schakelinrichtingen als vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
h) technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
i) technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het VLAREMA;
3° milieucoördinatoren en milieuverificateurs, belast met de validatie van de decretale milieuaudit :
a) milieucoördinatoren als vermeld in artikel 4.1.9.1.2, § 2, 2°, d), van titel II van het VLAREM;
b) milieuverificateurs, belast met de validatie van de decretaal verplichte milieuaudit als vermeld in artikel 4.1.9.2.5, § 3, van titel II van het VLAREM;
4° opleidingscentra :
a) voor het verstrekken van de aanvullende vorming voor milieucoördinatoren, vermeld in artikel 4.1.9.1.2, § 3, van titel II van het VLAREM;
b) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake vloeibare brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
```

### flemish-vlarel-2010 p-841d56a1f20c4cf7b72c1a7b (context by lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2)

```text
ART. 5. (vanaf 2013-05-03)
Het referentielaboratorium van het Vlaamse Gewest publiceert op zijn website :
1° de beoordelingscriteria van ringtesten en technische proeven, vermeld in bijlage 10, die bij dit besluit is gevoegd, per pakket;
2° de voorwaarden waaraan ringtesten moeten voldoen, vermeld in bijlage 10/1, die bij dit besluit is gevoegd;
3° welke ringtesten of technische proeven het organiseert.
Het referentielaboratorium van het Vlaamse Gewest brengt een laboratorium schriftelijk per brief of per e-mail op de hoogte van de beoordelingscriteria, voorafgaand aan de deelname aan een ringtest of technische proef, als die georganiseerd wordt door het referentielaboratorium van het Vlaamse Gewest.
Het referentielaboratorium van het Vlaamse Gewest wordt geacht erkend te zijn als laboratorium in de verschillende disciplines en deeldomeinen als vermeld in artikel 6, 5°.
```

### flemish-vlarel-2010 p-9f4d0be9119fdb71d977fa93 (cited by lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2)

```text
ART. 11. (vanaf 2013-05-03)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c) :
1° een natuurlijke persoon zijn;
2° a) hetzij minstens de graad van master of een daarmee gelijkgeschakelde graad hebben behaald en minstens drie jaar praktische ervaring hebben met het uitvoeren van opdrachten in het kader van de erkenning, verworven binnen vijf jaar voorafgaand aan de erkenningsaanvraag;
b) hetzij minstens de graad van bachelor of een daarmee gelijkgeschakelde graad hebben behaald en minstens vijf jaar praktische ervaring hebben met het uitvoeren van opdrachten in het kader van de erkenning, verworven binnen zeven jaar voorafgaand aan de erkenningsaanvraag;
3° met gunstig gevolg een opleiding hebben genoten waarin minstens de onderwerpen aan bod zijn gekomen, vermeld in bijlage 9, die bij dit besluit is gevoegd.
```

### flemish-vlarel-2010 p-78a9dbd97cd93248c61dad91 (context by lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2)

```text
ART. 13. (vanaf 2013-05-03)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor de VR-deskundige, vermeld in artikel 6, 1°, e) :
1° een natuurlijke persoon zijn;
2° a) hetzij minstens de graad van master of een daarmee gelijkgeschakelde graad hebben behaald en minstens drie jaar praktische ervaring hebben met het meewerken aan het opstellen van veiligheidsrapporten en het uitvoeren van kwantitatieve risicoanalyses, risico-inventarisaties en risico-evaluaties met betrekking tot risico's, voor mens en milieu, bij industriële ongevallen waarbij gevaarlijke stoffen betrokken zijn, verworven binnen vijf jaar voorafgaand aan de erkenningsaanvraag;
b) hetzij minstens de graad van bachelor of een daarmee gelijkgeschakelde graad hebben behaald en minstens vijf jaar praktische ervaring hebben met het meewerken aan het opstellen van veiligheidsrapporten en het uitvoeren van kwantitatieve risicoanalyses, risico-inventarisaties en risico-evaluaties met betrekking tot risico's, voor mens en milieu, bij industriële ongevallen waarbij gevaarlijke stoffen betrokken zijn, verworven binnen zeven jaar voorafgaand aan de erkenningsaanvraag;
3° met gunstig gevolg een opleiding hebben genoten waarin minstens de onderwerpen aan bod zijn gekomen, vermeld in bijlage 9, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-37ed6edf26a1bee103b19837 (context by lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2)

```text
§ 1. Voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses, als vermeld in de algemene en sectorale milieuvoorwaarden en in de bijzondere vergunningsvoorwaarden van bepaalde inrichtingen of onderdelen van inrichtingen, wordt verstaan onder :
1° een laboratorium in de discipline water: een laboratorium in de discipline water, erkend voor de uitvoering van die bemonsteringen, metingen, beproevingen of analyses met toepassing van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu, voor het deeldomein afval-, oppervlakte-, grond- of drinkwater;
2° een laboratorium in de discipline lucht: een laboratorium in de discipline lucht, erkend voor de uitvoering van die bemonsteringen, metingen, beproevingen of analyses met toepassing van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu;
3° een milieudeskundige in de discipline bodemcorrosie: een milieudeskundige in de discipline bodemcorrosie, erkend voor de uitvoering van die beproevingen met toepassing van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu;
4° een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen: een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, erkend voor de uitvoering van die beproevingen met toepassing van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu.
Niemand mag die monsternemingen, metingen, beproevingen en analyses uitvoeren zonder daarvoor in het bezit te zijn van een erkenning, in voorkomend geval als vermeld in :
1° in bijlage 3, 1°, van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu voor een laboratorium in de discipline water;
2° in bijlage 3, 2°, van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu voor een laboratorium in de discipline lucht;
3° in bijlage 4, van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu voor een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
```

### flemish-vlarem-ii-1995 p-fa8179b1028bdebef5ca8ad2 (cited by lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2)

```text
§ 2. Voor het uitvoeren van akoestische onderzoeken en het opstellen en het begeleiden van saneringsplannen als vermeld in de algemene en sectorale milieuvoorwaarden en in de bijzondere vergunningsvoorwaarden van bepaalde inrichtingen of onderdelen van inrichtingen, wordt met een milieudeskundige in de discipline geluid en trillingen bedoeld : een milieudeskundige in de discipline geluid en trillingen, deeldomein geluid, erkend volgens het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu.
```

### flemish-vlarem-ii-1995 p-6801b64f63f57aeeec3b6f4c (context by lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2)

```text
§ 3. Om monsters te nemen en metingen, beproevingen en analyses uit te voeren als vermeld in de algemene en sectorale milieuvoorwaarden en in de bijzondere vergunningsvoorwaarden van bepaalde inrichtingen of onderdelen van inrichtingen, wordt verstaan onder een milieudeskundige in de discipline afval of bodem :
1° een laboratorium in de discipline afvalstoffen en andere materialen dat erkend is voor de uitvoering van bemonsteringen, metingen, beproevingen of analyses met toepassing van het VLAREL van 19 november 2010, voor afvalstoffen;
2° een laboratorium in de discipline bodem, deeldomein bodemsanering, dat erkend is voor de uitvoering van metingen, beproevingen of analyses met toepassing van het VLAREL van 19 november 2010, voor bodem en bodemmaterialen;
3° een bodemsaneringsdeskundige die erkend is met toepassing van het VLAREL van 19 november 2010, voor de resultaten in het kader van de uitvoering van bemonsteringen op bodem ter uitvoering van het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007.
```

### flemish-vlarel-2010 p-83e16c23e7ac83f2788a7f4f (context by lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2)

```text
§ 1. In afwijking van artikel 11, 3°, kan op basis van een aanvraag die moet worden ingediend binnen een termijn van vijf jaar, te rekenen vanaf de datum van de inwerkingtreding van dit besluit, een persoon die de onderwerpen, vermeld in bijlage 9, die bij dit besluit is gevoegd, niet heeft gevolgd, als milieudeskundige in de discipline geluid en trillingen in de van toepassing zijnde deeldomeinen worden erkend als hij minstens vijf jaar ervaring heeft met de uitvoering van opdrachten in het kader van de erkenning.
In afwijking van artikel 11, 3°, moet die milieudeskundige van wie de erkenning van rechtswege is vervallen en die zijn erkenning opnieuw aanvraagt, de opleiding, waarvan de inhoud wordt beschreven in bijlage 9, 1°, niet volgen als hij minstens vijf jaar ervaring heeft in de uitvoering van de opdrachten in het kader van de erkenning.
```

### flemish-vlarel-2010 p-210680f2eccc32b92194e441 (cited by lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2)

```text
§ 2. De lichamen, erkend met toepassing van het koninklijk besluit van 2 april 1974 houdende de voorwaarden en modaliteiten voor de erkenning van de laboratoria en lichamen die, in het kader van de bestrijding van de geluidshinder, belast zijn met het beproeven van en de controle op apparaten en inrichtingen, zijn binnen de perken van hun erkenning erkend binnen het deeldomein geluid voor het beproeven en controleren van apparaten en inrichtingen die lawaai kunnen veroorzaken, die bestemd zijn om het lawaai te dempen, op te slorpen, te meten of de hinder ervan te verhelpen. Die erkenning geldt niet voor het opstellen en begeleiden van saneringsplannen als vermeld bijlage 4.5.3 van titel II van het VLAREM.
```

### flemish-vlarel-2010 p-c46f0930d183e4fce62e0d72 (context by lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2)

```text
ART. 92. (vanaf 2013-05-03)
In afwijking van artikel 12, § 1, 3°, kan op basis van een aanvraag die moet worden ingediend binnen een termijn van vijf jaar, te rekenen vanaf de datum van inwerkingtreding van dit besluit, een persoon die de onderwerpen, vermeld in bijlage 9, die bij dit besluit is gevoegd, niet heeft gevolgd, als MER-deskundige in de van toepassing zijnde disciplines en deeldomeinen worden erkend als hij minstens vijf jaar ervaring heeft met het opstellen van milieueffectstudies.
In afwijking van artikel 12, § 1, 3°, moet die MER-deskundige van wie de erkenning van rechtswege is vervallen en die zijn erkenning opnieuw aanvraagt, de opleiding, waarvan de inhoud wordt beschreven in bijlage 9, 2° of 3°, niet volgen als hij minstens vijf jaar ervaring heeft in de uitvoering van de opdrachten in het kader van de erkenning.
```

### flemish-vlarem-ii-1995 p-fbde868f384bd1aa340a49c3 (context by lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2)

```text
* opgelost koper | 2,0 | mg/l
* totaal koper | 3,0 | mg/l
cadmium: Zn win., Pb raff., Cd prod.
totaal cadmium | 0,60 | mg/l
totaal cadmium daggemiddelde | 0,40 | mg/l
totaal cadmium maandgemiddelde | 0,20 | mg/l
kwik: RECUP., WINNING, RAFFINAGE KWIK
totaal kwik | 0,15 | mg/l
totaal kwik daggemiddelde | 0,10 | mg/l
totaal kwik maandgemiddelde | 0,05 | mg/l
som opgeloste metalen Ni + Cr + Cd + As + Cu + Hg + Pb | 8,0 | mg/l
```

### flemish-vlarem-ii-1995 p-9560cc6c4357d024c490cfce (cited by lk-5f0224b1-74cd-40f7-9e91-be89ad6376f2)

```text
ART. 1.3.1.1. (vanaf 2019-04-01)
```

### flemish-vlarel-2010 p-bc89f6459e3f72dfe019f4ab (context by lk-665d775a-17cd-46af-8a23-a553b05a875a, lk-8f0471c2-10cd-4495-aada-9e140a4ccad0)

```text
8° toegepaste elektriciteit (16 uur) :
a) opzoeken van fouten;
b) lezen van een elektrisch schema;
c) meten van een spanning;
d) meten van een weerstand;
9° onderhoud, nazicht en ontstoring van het gastoestel (11 uur) :
a) onderhoud en nazicht van de brander en de warmtewisselaar;
b) onderhoud en nazicht van de onderdelen;
c) opsporen en verhelpen van storingen;
d) controle van het toestel na onderhoud en ontstoring;
e) uitvoeren van de controleproeven;
f) het verbrandingsrendement;
g) invullen van de verschillende attesten;
10° ...
Art. (vanaf 2024-07-01)
...
Art. (vanaf 2024-07-01)
...
```

### flemish-vlarel-2010 p-845b0f007a8dcbd78183f0e1 (cited by lk-665d775a-17cd-46af-8a23-a553b05a875a, lk-8f0471c2-10cd-4495-aada-9e140a4ccad0)

```text
ART. 53/6. (vanaf 2025-04-08 tot 2026-12-31)
Het erkende boorbedrijf, vermeld in artikel 6, 7°, a) :
1° beschikt over de nodige actuele vakliteratuur en technische gegevens over de uit te voeren werken met betrekking tot de erkenning;
2° zorgt ervoor dat een van de volgende voorwaarden vervuld is :
a) ieder boortoestel wordt bediend door, of de bediening staat onder het directe toezicht van een verantwoordelijke die over minstens drie jaar praktische ervaring beschikt in het uitvoeren van werken in het kader van de erkenning;
b) ieder boortoestel wordt bediend door een werknemer die beschikt over een attest dat hij de algemene opleiding, vermeld in bijlage 16, die bij dit besluit is gevoegd, met gunstig gevolg heeft gevolgd;
3° zorgt ervoor dat het personeel dat de werken in het kader van de erkenning uitvoert, vijfjaarlijks een opleiding met gunstig gevolg volgt. Die opleiding bestaat uit de algemene opleiding, vermeld in bijlage 16, die bij dit besluit is gevoegd, of uit een bijscholing als vermeld in dezelfde bijlage, voor het personeel dat de algemene opleiding al met gunstig gevolg heeft gevolgd;
4° zorgt ervoor dat het personeel dat de werken in het kader van de erkenning uitvoert, over het meest geschikte en in goede staat verkerende materieel beschikt dat voldoet aan alle reglementaire eisen en dat noodzakelijk is voor de uitvoering van de werken waarvoor de erkenning werd verkregen;
5° zorgt ervoor dat het personeel de nodige notities neemt tijdens de werken in het kader van de erkenning en, in voorkomend geval, een volledig boorverslag als vermeld in bijlage 5.53.1 van titel II van het VLAREM, opstelt;
6° blijft op de hoogte van de recentste ontwikkelingen en wetgeving inzake de werken waarvoor de erkenning werd verkregen;
7° voert alleen werken uit met betrekking tot ingedeelde inrichtingen als de nodige vergunning of aktename daarvoor voorhanden is en meldt de start van alle boor- en opvulwerken voorafgaandelijk via een webapplicatie van de Databank Ondergrond Vlaanderen aan de bevoegde afdeling en het departement, en houdt zich aan de geldende milieuvoorwaarden;
8° houdt een inventaris ter beschikking van de toezichthouders van alle werken die de laatste vijf jaar zijn uitgevoerd, met telkens de unieke code die verkregen is bij de Databank Ondergrond Vlaanderen, een boorverslag en de datum van de vergunning of aktename dan wel een verklaring dat het werken betrof voor een niet-ingedeelde inrichting;
9° bezorgt minimaal tweemaandelijks via een webapplicatie van de Databank Ondergrond Vlaanderen een inventaris van de werken die de voorbije periode zijn uitgevoerd, waarbij de boorverslagen in het formaat, vastgesteld door de Databank Ondergrond Vlaanderen, digitaal worden bezorgd;
10° informeert de klant voor de start van de boorwerkzaamheden schriftelijk, al dan niet digitaal, ten minste over de verplichtingen die verband houden met de geldende milieuvoorwaarden, de heffingsplicht grondwater en de heffingsplicht waterverontreiniging. Voor inrichtingen opgenomen in bijlage 1 van titel II van het VLAREM betreft het op zijn minst informatie over, wanneer dit van toepassing is, hoofdstukken 4.1, 5.53 en 5.55 van titel II van het VLAREM en hoofdstuk 2 van titel IV van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018. Voor inrichtingen die niet ingedeeld zijn, betreft het op zijn minst informatie over afdeling 6.9.1 van titel II van het VLAREM en, wanneer dit van toepassing is, hoofdstuk 2 van titel IV van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018. De minister kan nadere regels vastleggen met betrekking tot de invulling van deze informatieplicht;
12° bezorgt de gegevens, vermeld in artikel 5.53.6.1.2, §2, van titel II van het VLAREM, binnen de vastgestelde termijnen via een webapplicatie van de Databank Ondergrond Vlaanderen.
13° bezorgt het rapport, vermeld in artikel 5.53.6.6.1, vierde lid, van titel II van het VLAREM, binnen twee maanden via een webapplicatie van de Databank Ondergrond Vlaanderen.
```

### flemish-vlarel-2010 p-308148606eb1e7f5dcd435ee (context by lk-665d775a-17cd-46af-8a23-a553b05a875a, lk-8f0471c2-10cd-4495-aada-9e140a4ccad0)

```text
ART. 25/1. (vanaf 2025-01-23)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een bodemsaneringsdeskundige van type 1 als vermeld in artikel 6, 6° :
1° beschikken over :
a) ofwel minstens de graad van master of een daarmee gelijkgeschakelde graad in een opleiding waarin de discipline scheikunde aan bod komt;
b) ofwel minstens de graad van bachelor of een daarmee gelijkgeschakelde graad in een dergelijke opleiding en minstens zes jaar praktische ervaring in het uitvoeren van bodemonderzoeken, verworven binnen tien jaar, voorafgaand aan de erkenningsaanvraag;
2° beschikken over :
a) ofwel minstens de graad van master of een daarmee gelijkgeschakelde graad in een opleiding waarin de disciplines geologie en bodemkunde aan bod komen;
b) ofwel minstens de graad van bachelor of een daarmee gelijkgeschakelde graad in een dergelijke opleiding en minstens zes jaar praktische ervaring hebben in het uitvoeren van bodemonderzoeken, verworven binnen tien jaar, voorafgaand aan de erkenningsaanvraag;
3° beschikken over minstens drie jaar praktische ervaring in een milieusector die relevant is voor het onderzoek inzake bodemverontreiniging, verworven binnen zes jaar, voorafgaand aan de erkenningsaanvraag;
4° beschikken over een getuigschrift van aanvullende vorming voor bodemsaneringsdeskundigen, module 1, dat door een erkend opleidingscentrum als vermeld in artikel 6, 4°, g), is uitgereikt met toepassing van de bepalingen van bijlage 17, die bij dit besluit is gevoegd;
5° beschikken over een kwaliteitsverantwoordelijke met minstens drie jaar praktische ervaring in een milieusector die relevant is voor het onderzoek inzake bodemverontreiniging, verworven binnen zes jaar voorafgaand aan de aanvraag, die bij de bodemsaneringsdeskundige de taken, vermeld in artikel 53/3, §1, 8°, uitvoert.
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-047e7d135d255598b84e83cf (context by lk-76bd7e3a-4248-47d2-8ec3-4581a917598c)

```text
Titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid is van toepassing op de handhaving van deze wet en de uitvoeringsbesluiten ervan, met inbegrip van de verplichtingen die op grond daarvan worden opgelegd.
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-de5c51e0c0605746399fec02 (cited by lk-76bd7e3a-4248-47d2-8ec3-4581a917598c)

```text
§ 1. Andere personen dan de bevoegde waterbeheerder mogen alleen inrichtingswerken of andere werken aan, over of onder de waterloop uitvoeren nadat ze daarvoor een machtiging van de bevoegde waterbeheerder hebben gekregen. De werken mogen de verwezenlijking van de goedgekeurde stroomgebiedbeheerplannen niet verhinderen en moeten verenigbaar zijn met de doelstellingen, vermeld in artikel 1.2.2 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018.
De machtiging kan voorwaarden opleggen om de vermelde werken in overeenstemming te brengen met de vereisten uit het eerste lid.
Als de bevoegde waterbeheerder een gunstig advies uitbrengt in het kader van de aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden, geldt dat als machtiging als de eventuele voorwaarden waarvan het gunstige advies afhankelijk wordt gemaakt, in de vergunning in kwestie worden opgelegd.
Het derde lid doet geen afbreuk aan artikel 9, § 2, noch aan het precaire recht van gebruik op het domein van de waterbeheerder.
De waterbeheerder oefent toezicht uit op de uitvoering van de werken zodat die verlopen volgens de afgeleverde machtiging en vergunningen.
Voor de waterlopen van de tweede en derde categorie bezorgt de bevoegde waterbeheerder binnen dertig dagen nadat hij de werken heeft goedgekeurd, de volgende gegevens van de uitgevoerde werken met impact op de ligging of het dwarsprofiel van de waterloop aan de provincie om de digitale atlas van de waterlopen en de publieke grachten te actualiseren:
1° de machtiging voor de werken, vermeld in het eerste lid, of de omgevings- vergunning met het geïntegreerde advies, vermeld in het derde lid;
2° een as-builtplan als dat beschikbaar is;
3° als er geen as-builtplan beschikbaar is, het uitvoeringsplan van de werken met de bijbehorende dwarsprofielen, dat bij de machtiging of de omgevingsvergunning hoort;
4° de datum van de controle van de werken door de waterbeheerder.
De Vlaamse Regering kan nadere regels bepalen over de wijze waarop het as- builtplan, vermeld in het zesde lid, 2°, of het uitvoeringsplan, vermeld in het zesde lid, 3°, wordt opgemaakt en bezorgd.
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-e6f5412354b98af84ee298fa (context by lk-76bd7e3a-4248-47d2-8ec3-4581a917598c)

```text
§ 2. Tegen de beslissingen, vermeld in paragraaf 1, eerste lid, kan beroep worden ingesteld conform artikel 19, tweede tot en met vierde lid.
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-aab14f4acf0f5304824a15c7 (context by lk-76bd7e3a-4248-47d2-8ec3-4581a917598c)

```text
...
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-f9cefbd18e93a914646d70d0 (cited by lk-76bd7e3a-4248-47d2-8ec3-4581a917598c)

```text
In onderhavige wet wordt verstaan onder:
1. Onbevaarbare waterlopen: de rivieren en beken welke door de regering niet bij de bevaarbare waterlopen gerangschikt zijn, stroomafwaarts van het punt waarop hun waterbekken ten minste 100 hectare bedraagt. Dit punt wordt de oorsprong van de waterloop genoemd. Waterlopen, geclassificeerd met toepassing van artikel 4 en artikel 4bis, worden geacht deel uit te maken van de onbevaarbare waterlopen;
2. Waterbekken: de oppervlakte van het geheel van de gronden waarvan de waterafvoer door de waterloop wordt verzekerd stroomopwaarts van een bepaald punt.
3. kunstmatige waterloop: een door de mens gegraven waterloop die gezien zijn functie ingedeeld wordt bij de onbevaarbare waterlopen;
4. bedding van een onbevaarbare waterloop of gracht: de oppervlakte die gevormd wordt door de bodem van de waterloop of gracht en de beide taluds;
5. beheer van waterlopen: het geheel van maatregelen die tot doel hebben bij te dragen tot het behalen van de milieudoelstellingen, vermeld in artikel 1.7.2.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018, met inbegrip van het kwantiteitsbeheer en met inachtneming van de doelstellingen van het integraal waterbeleid, vermeld in artikel 1.2.2 van het voormelde decreet;
6. talud: een strook land van een onbevaarbare waterloop of gracht vanaf de bodem van de bedding tot aan het begin van het omgevende maaiveld of de kruin van de berm;
7. betrokken publiek: elke natuurlijke persoon of rechtspersoon, die gevolgen ondervindt of waarschijnlijk ondervindt van of belanghebbende is bij de besluitvorming over de afgifte of bijstelling van een omgevingsvergunning of van vergunningsvoorwaarden waarbij niet-gouvernementele organisaties die zich voor milieubescherming inzetten, geacht worden belanghebbende te zijn;
8. inrichtingswerken: de werken voor de aanleg of wijziging van de bedding, de oever, het tracé, de waterkerings- en de waterbeheersingsconstructies die zich op of langs de waterloop bevinden;
9. onderhoud: de maatregelen, vermeld in artikel 6;
10. Vlaamse Milieumaatschappij: het intern verzelfstandigd agentschap, vermeld in artikel 10.2.1 van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
11. gracht: een afvoerweg tot afscheiding, tot afwatering of tot ontwatering van hemelwater, drainagewater, bemalingswater en in voorkomend geval ook effluentwater uit een waterzuiveringsinstallatie, of water afkomstig uit een overstort, die niet bij de waterwegen en ook niet bij de onbevaarbare waterlopen is ingedeeld;
12. publieke gracht: een gracht die omwille van het algemeen belang door de gemeente, polder of watering beheerd wordt en als dusdanig wordt aangeduid;
13. constructie: constructie zoals gedefinieerd in artikel 4.1.1, 3°, van de Vlaamse Codex Ruimtelijke Ordening.
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-7ae35afb6a4c23ccab2f15de (context by lk-76bd7e3a-4248-47d2-8ec3-4581a917598c)

```text
De Vlaamse Regering stelt nadere regels vast die het onttrekken van water uit onbevaarbare waterlopen en de overeenkomstig artikel 23ter aangeduide publieke grachten verbieden of nader regelen. Daartoe bepaalt de Vlaamse Regering ten minste de modaliteiten voor het capteren en de omstandigheden waarin de onttrekking van water uit de onbevaarbare waterlopen en de overeenkomstig artikel 23ter aangeduide publieke grachten niet toegelaten is en voor tijdelijke maatregelen in periodes van droogte en waterschaarste.
De nadere regels, vermeld in het eerste lid, kunnen procedures omvatten die volledig of gedeeltelijk elektronisch verlopen. Daarbij kunnen persoonsgegevens verwerkt worden, alsook geografische gegevens die kunnen leiden tot de identificatie van natuurlijke personen. Die gegevens worden verwerkt conform de regelgeving over de bescherming van natuurlijke personen bij de verwerking van persoonsgegevens. De persoonsgegevens en geografische gegevens zijn de identificatiegegevens van de aanvrager, de hoeveelheid water die onttrokken zal worden en de locatie van de onttrekking.
De waterbeheerders, vermeld in artikel 7, eerste lid, worden aangewezen als verwerkingsverantwoordelijke als vermeld in artikel 4, 7), van verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming), voor de gegevens, vermeld in het tweede lid, als die gegevens betrekking hebben op de waterlopen en publieke grachten onder hun beheer. Enkel hun personeel betrokken bij de regeling rond wateronttrekkingen heeft toegang tot de vermelde gegevens.
De persoonsgegevens, vermeld in het tweede lid, worden verwerkt om de onttrekking te kunnen reguleren met het oog op het halen van de doelstellingen van het integraal waterbeleid, vermeld in artikel 1.2.2 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018, en om de heffing te kunnen vestigen als vermeld in artikel 4.2.4.2 van het voormelde decreet. De geografische gegevens worden verwerkt om bij waterschaarste en droogte maatregelen te kunnen nemen in het kader van de droogtecommissie en het provinciale droogteoverleg, alsook om de controle op de verplichte aangifte en de correctheid daarvan te kunnen uitvoeren.
De bewaartermijn van de persoonsgegevens, vermeld in het tweede lid, is zes jaar na de ontvangst ervan. De bewaartermijn van de geografische gegevens, vermeld in het tweede lid, is tien jaar na de ontvangst ervan.
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-3b5b94350d786823fee390cb (cited by lk-76bd7e3a-4248-47d2-8ec3-4581a917598c)

```text
De beslissingen die genomen worden met toepassing van artikel 3, § 1, artikel 4, § 1 en § 2, en artikel 4bis, § 1 en § 4, worden voorafgegaan door een openbaar onderzoek in de betrokken gemeenten. De Vlaamse Regering kan nadere regels over het openbaar onderzoek bepalen inzake de procedurele voorschriften die nageleefd moeten worden bij het voeren van het openbaar onderzoek.
Naast het bestuurlijk toezicht, uitgeoefend op de provincie conform artikel 241 tot en met 253 van het Provinciedecreet van 9 december 2005 en op de gemeente conform artikel 326 tot en met 335 van het decreet van 22 december 2017 over het lokaal bestuur, kan bij de Vlaamse Regering beroep ingesteld worden tegen de beslissingen die genomen zijn met toepassing van artikel 3, § 1, en artikel 4, 8, 9, 12 en 23ter, §2, tweede lid.
Het beroep, vermeld in het tweede lid, moet ingesteld worden binnen zestig dagen vanaf de derde dag nadat de bestreden beslissing naar hen is gestuurd of nadat ze er op een andere manier kennis van hebben genomen, door:
1° de provincie;
2° de gemeente, polder of watering;
3° het betrokken publiek;
4° de aanvrager van de machtiging, vermeld in artikel 12, § 1, eerste lid, en artikel 23ter, §2, tweede lid.
Als de machtiging, vermeld in artikel 12 en 23ter, §2, tweede lid, wordt geïntegreerd in de omgevingsvergunning voor stedenbouwkundige handelingen, vervallen de beroepsmogelijkheden, vermeld in het tweede en derde lid.
```

### flemish-unnavigable-watercourses-act-1967-12-28 p-f74188696ddc3e9eb3beb0f7 (context by lk-76bd7e3a-4248-47d2-8ec3-4581a917598c)

```text
§ 1. De gemeente kan het beheer van grachten overnemen van de eigenaars en gebruikers wanneer dit nuttig is voor het watersysteem zoals bedoeld in artikel 1.1.3, § 2, 17°, van het decreet van 18 juli 2003 houdende het integraal waterbeleid, gecoördineerd op 15 juni 2018. De overname van het beheer van de grachten omvat het onderhouden ervan alsook het herstel ervan.
In hun werkingsgebied kunnen polders en wateringen het beheer van grachten overnemen van de eigenaars en gebruikers wanneer dit nuttig is voor het watersysteem zoals bedoeld in artikel 1.1.3, § 2, 17°, van het decreet van 18 juli 2003 houdende het integraal waterbeleid, gecoördineerd op 15 juni 2018. De overname van het beheer van de grachten omvat het onderhouden ervan alsook het herstel ervan.
Dergelijke gracht wordt aangeduid als een publieke gracht.
```

### flemish-vlarel-2010 p-de2d4314ea4e844ae97d4496 (context by lk-afd86643-f89b-4a36-8f54-a34be4d1d122)

```text
§ 6. De titel die gelijkwaardig wordt bevonden aan een erkenning als vermeld in artikel 6, wordt opgenomen in de lijst van gelijkwaardige titels die wordt gepubliceerd op de website van de bevoegde afdeling.
```

### flemish-vlarel-2010 p-a4039eafd2c4dd2bc7214ccc (cited by lk-afd86643-f89b-4a36-8f54-a34be4d1d122)

```text
ART 37. (vanaf 2019-10-01)
De erkende milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c), 1) en 2) :
1° beschikt minstens over de apparatuur, vermeld in bijlage 8, die bij dit besluit is gevoegd;
2° kan de nodige software voor het uitvoeren van zijn taken hanteren en de resultaten ervan correct interpreteren;
3° houdt een kwaliteitshandboek bij dat minstens de inhoud, vermeld in bijlage 7, die bij dit besluit is gevoegd, bevat;
4° beschikt over de nodige vakliteratuur en gegevens over de uit te voeren taken met betrekking tot de erkenning;
5° blijft op de hoogte van de recentste ontwikkelingen en wetgeving inzake de discipline geluid en trillingen door jaarlijks een bijscholing van minstens acht uur te volgen;
6° keurt de sonometers die door de overheden, belast met de controle op de toepassing van de wet Geluidshinder en de uitvoeringsbesluiten ervan, worden aangeboden, en levert daarvan een attest af dat de deugdelijkheid en de nauwkeurigheid van de apparatuur waarborgt voor een periode van twaalf maanden;
7° heeft geen rechtstreeks belang in een bedrijf dat apparaten, toestellen of andere akoestische producten die met geluidsmeting of lawaaibestrijding te maken hebben, fabriceert of verhandelt.
8° houdt de logboeken en de procedures, vermeld in bijlage 7/1, die bij dit besluit is gevoegd, ten minste vijf jaar bij;
9° kalibreert de meetapparatuur op de tijdstippen die hieronder aangegeven worden, en houdt de resultaten daarvan bij in een logboek :
a) eerstelijnskalibratie : ijking van meetapparatuur voor en na elke meting;
b) tweedelijnskalibratie : jaarlijkse reciproque ijking van meetapparatuur met behulp van een extern gekalibreerd referentiemeetapparaat;
c) derdelijnskalibratie : tweejaarlijkse externe ijking van een referentiemeetapparaat;
10° houdt de meetgegevens van onderzoeken in het kader van de erkenning ten minste vijf jaar bij.
11° mag zijn erkenning niet gebruiken als :
a) hij, in rechte of in feite, bestuursmandaten opneemt of bestuursfuncties uitoefent bij de opdrachtgever;
b) de opdrachtgever, zelf of met een tussenpersoon, in rechte of in feite bestuursmandaten opneemt of bestuursfuncties uitoefent bij de erkende persoon;
c) hij bloed- of aanverwant in de rechte lijn tot en met de derde graad en in de zijlijn tot en met de vierde graad is met de opdrachtgever;
d) er financiële banden zijn tussen hem en de opdrachtgever;
```

### flemish-vlarel-2010 p-54324d370469900f94c2148d (cited by lk-afd86643-f89b-4a36-8f54-a34be4d1d122)

```text
e) hij rechtstreeks of onrechtstreeks, geheel of gedeeltelijk, gecontroleerd of beheerd wordt door de opdrachtgever.
```

### flemish-vlarel-2010 p-d5774f53bcbc3a18e4e9cdb9 (context by lk-afd86643-f89b-4a36-8f54-a34be4d1d122)

```text
ART. 44. (vanaf 2019-10-01)
Het erkende laboratorium neemt deel aan de door de bevoegde afdeling georganiseerde controle op de kwaliteit van de beproevingen en monsternemingen, metingen en analyses waarvoor het laboratorium erkend is. Die controle kan er in bestaan deel te nemen aan het maken van vergelijkingen tussen de laboratoria, proefmonsters te analyseren en gebruik te maken van standaarden of referentiemateriaal.
De bevoegde afdeling kan zich voor die controle laten bijstaan door het referentielaboratorium van het Vlaamse Gewest die het beoordelingsverslag opstelt. De kosten voor de controle worden voor de helft gedragen door het Vlaamse Gewest. De andere helft komt voor rekening van de deelnemende laboratoria. Het referentielaboratorium van het Vlaamse Gewest zorgt voor de facturatie en de inning van de kosten die niet door het Vlaamse Gewest worden gedragen.
Een gedeelte van een pakket of een volledig pakket wordt beoordeeld :
1° in geval van een ringtest op basis van de evaluatie van de criteria, vermeld in bijlage 10, hoofdstuk 1, die bij dit besluit is gevoegd;
2° in geval van een technische proef op basis van de evaluatie van de criteria, vermeld in bijlage 10, hoofdstuk 2, die bij dit besluit is gevoegd.
Het erkende laboratorium geeft op verzoek van de bevoegde afdeling het nodige gevolg aan het beoordelingsverslag en legt, in voorkomend geval, een plan van aanpak met corrigerende maatregelen en termijnen van uitvoering voor aan de bevoegde afdeling en het referentielaboratorium van het Vlaamse Gewest. Het plan van aanpak moet door de bevoegde afdeling goedgekeurd worden. Het erkende laboratorium voert de corrigerende maatregelen uit binnen de termijn die is opgenomen in het goedgekeurde plan van aanpak.
```

### flemish-vlarel-2010 p-a24c2252bf52bf39e24ac122 (context by lk-c614948d-42b8-4803-b319-b4a13aa78f78)

```text
ART. 24/1. (vanaf 2026-01-01)
De hierna vermelde bijzondere erkenningsvoorwaarden gelden voor een opleidingscentrum voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW als vermeld in artikel 6, 4°, f) :
1° beschikken over degelijke procedures om de opleiding en de bijscholing met het bijhorende examen, vermeld in artikel 43/4, § 1 en § 2, te organiseren, waarbij alleen de personen tot de opleiding worden toegelaten die voldoen aan minstens een van de voorwaarden, vermeld in bijlage 13, die bij dit besluit is gevoegd;
2° het personeel dat belast wordt met het onderricht, beschikt over een erkenning als airco-energiedeskundige als vermeld in artikel 32, § 2, eerste lid, 6° ;
3° een examenjury samenstellen, waarbij aan de volgende voorwaarden wordt voldaan :
a) de examenjury bestaat uit minstens twee specialisten in de onderwezen vakken en staat onder het voorzitterschap van een master in de ingenieurswetenschappen, master in de bio-ingenieurswetenschappen, master in de industriële wetenschappen, bachelor in de elektromechanica met afstudeerrichting klimatisering, of een persoon met minstens drie jaar praktijkervaring in de koelsector;
b) minstens één examenjurylid beschikt over een erkenning als airco-energiedeskundige als vermeld in artikel 32, § 2, eerste lid, 6°.
```

### flemish-vlarel-2010 p-75218895d2230b033e383519 (cited by lk-c614948d-42b8-4803-b319-b4a13aa78f78)

```text
ART 39/1. (vanaf 2026-01-01)
De erkende airco-energiedeskundige, vermeld in artikel 6, 1°, f) :
1° toont op verzoek het materiaal dat hij gebruikt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;
2° voert de keuring, vermeld in artikel 5.16.3.3, § 3, 4°, van titel II van het VLAREM correct uit en interpreteert de resultaten correct;
3° bezorgt na iedere keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW als vermeld in artikel 5.16.3.3, § 3, 4°, van titel II van het VLAREM, een verslag van de keuring aan de exploitant van het gebouw met het airconditioningsysteem. Het keuringsverslag bevat het resultaat van de keuring, alsook aanbevelingen voor een kostenefficiënte verbetering van de energieprestatie van het gekeurde systeem en, in voorkomend geval, de evaluatie van de aanbevelingen die bij de vorige keuring werden geformuleerd;
4° houdt alle gegevens van de keuring op dusdanige wijze bij dat een controle op het verloop van de keuring mogelijk is. Die gegevens en het keuringsverslag worden gedurende ten minste drie jaar bewaard en worden ter beschikking gehouden van de bevoegde afdeling en de keuringsinstelling, vermeld in artikel 58/2;
5° houdt een overzichtslijst bij van alle keuringen als vermeld in artikel 5.16.3.3, § 3, 4°, van titel II van het VLAREM, die hij in het voorbije kalenderjaar uitgevoerd heeft;
6° volgt vijfjaarlijks de bijscholing en slaagt voor het bijhorende examen, vermeld in artikel 43/4, 2°, in een erkend opleidingscentrum als vermeld in artikel 6, 4°, f).
Als het certificaat van bekwaamheid inzake de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 13/1, 3°, ouder is dan vijf jaar na de afgiftedatum, vermeld op het certificaat, moet de airco-energiedeskundige de bijscholing gevolgd hebben en voor het bijhorende examen geslaagd zijn, vermeld in het eerste lid, van dit artikel, voor hij de erkenning van rechtswege, vermeld in artikel 32, § 2, eerste lid, 6°, kan gebruiken.
```

### flemish-vlarel-2010 p-0cafff3531c292a2941c89a9 (context by lk-c614948d-42b8-4803-b319-b4a13aa78f78)

```text
ART. 43/4. (vanaf 2026-01-01)
```

### flemish-vlarel-2010 p-b45c4a293b17f42b460d83d3 (context by lk-c614948d-42b8-4803-b319-b4a13aa78f78)

```text
§ 1. De bevoegde afdeling kan een centraal stooktoestel dat door een erkende technicus gekeurd is vóór de eerste ingebruikname, onderhouden is als vermeld in het besluit inzake het onderhoud en nazicht van centrale stooktoestellen, op ieder moment onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de de bevoegde afdeling.
Een willekeurige selectie van ten minste een statistisch relevant percentage van alle attesten van de onderhoudsbeurten die jaarlijks worden verstrekt, wordt aan een controle onderworpen.
```

### flemish-vlarel-2010 p-91228dfe74eae1f76ecdf5db (cited by lk-c614948d-42b8-4803-b319-b4a13aa78f78)

```text
§ 2. de bevoegde afdeling kan de keuringen, vermeld in artikel 39/1, eerste lid, 2°, of de keuringsverslagen, vermeld in artikel 39/1, eerste lid, 3°, op ieder moment onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de bevoegde afdeling.
Een willekeurige selectie van ten minste een statistisch relevant percentage van alle keuringsverslagen die jaarlijks worden verstrekt, wordt aan een controle onderworpen.
```

### flemish-vlarel-2010 p-1c57a4c977ef2c4e79620047 (context by lk-c614948d-42b8-4803-b319-b4a13aa78f78)

```text
§3. de bevoegde afdeling kan een stookolietank die door een erkende stookolietechnicus gecontroleerd, onderhouden of buiten gebruik gesteld is als vermeld in afdeling 5.17.2, 5.17.3, 6.5.4 en 6.5.5 van titel II van het VLAREM, op ieder moment onderwerpen aan een controle door een keuringsinstelling die aangewezen is door de bevoegde afdeling.
```

### flemish-vlarel-2010 p-8f738a2e8fa9d17bc400da3b (context by lk-cc9c7408-40f0-431c-a80c-49ac19bc691b)

```text
3.2.3. Projectbeheer. Management van technologische innovaties en van R&D-activiteiten vanuit een anticiperend milieuperspectief
3.2.4. [...]
3.3. Sociale en communicatieve facetten
3.3.1. Interne en externe communicatie en rapportage over milieu-aangelegenheden. Overleg binnen het Comité voor Preventie en Bescherming op het Werk. Samenwerking en afstemming tussen de milieucoördinator en de veiligheidschef. Externe communicatie en conflictbehandeling.
3.3.2. Het stimuleren van preventieve gedragsveranderingen en van « good housekeeping »-praktijken in organisaties. Het organiseren van opleidings- en vormingsactiviteiten voor het personeel.
3.4. Methodologische facetten
3.4.1. Milieueffectrapportage. Bepalen van de milieueffectrapportageplicht.
3.4.2. Veiligheidsrapportering en risicoanalysetechnieken vanuit het perspectief van de interne en externe veiligheid. Bepalen van de Seveso-plicht.
3.4.3. [...]
3.4.4. Het raadplegen van gegevensbestanden en informatiebronnen over industrieel milieubeheer
3° De cursus wordt afgesloten met een examen en met een eindwerk binnen het programma van de opleiding.
Een eindwerk binnen het programma van de opleiding aanvullende vorming voor milieucoördinator eerste niveau moet zich onderscheiden van een eindwerk binnen het programma van de opleiding aanvullende vorming voor milieucoördinator tweede niveau op basis van:
- de mate waarin het behandelde onderwerp wetenschappelijk is onderbouwd;
- de mate waarin het eindwerk over een zekere diepgang beschikt.
Voor de aanvullende vorming voor milieucoördinator tweede niveau wordt een eerder technische benadering van het onderwerp verwacht.
Een persoon die slaagt voor de aanvullende vorming, krijgt een getuigschrift van de aanvullende vorming voor milieucoördinatoren voor het overeenstemmende niveau.
TOEKOMSTIGE ARTIKELVERSIES
```

### flemish-vlarel-2010 p-092a2bc275e1c228fb9e8f81 (cited by lk-cc9c7408-40f0-431c-a80c-49ac19bc691b)

```text
ART. 53/6. (vanaf 2027-01-01)
Het erkende boorbedrijf, vermeld in artikel 6, 7°, a) :
1° beschikt over de nodige actuele vakliteratuur en technische gegevens over de uit te voeren werken met betrekking tot de erkenning;
2° zorgt ervoor dat een van de volgende voorwaarden vervuld is :
a) ieder boortoestel wordt bediend door, of de bediening staat onder het directe toezicht van een verantwoordelijke die over minstens drie jaar praktische ervaring beschikt in het uitvoeren van werken in het kader van de erkenning;
b) ieder boortoestel wordt bediend door een werknemer die beschikt over een attest dat hij de algemene opleiding, vermeld in bijlage 16, die bij dit besluit is gevoegd, met gunstig gevolg heeft gevolgd;
3° zorgt ervoor dat het personeel dat de werken in het kader van de erkenning uitvoert, vijfjaarlijks een opleiding met gunstig gevolg volgt. Die opleiding bestaat uit de algemene opleiding, vermeld in bijlage 16, die bij dit besluit is gevoegd, of uit een bijscholing als vermeld in dezelfde bijlage, voor het personeel dat de algemene opleiding al met gunstig gevolg heeft gevolgd;
4° zorgt ervoor dat het personeel dat de werken in het kader van de erkenning uitvoert, over het meest geschikte en in goede staat verkerende materieel beschikt dat voldoet aan alle reglementaire eisen en dat noodzakelijk is voor de uitvoering van de werken waarvoor de erkenning werd verkregen;
5° zorgt ervoor dat het personeel de nodige notities neemt tijdens de werken in het kader van de erkenning en, in voorkomend geval, een volledig boorverslag als vermeld in bijlage 5.53.1 van titel II van het VLAREM, opstelt;
6° blijft op de hoogte van de recentste ontwikkelingen en wetgeving inzake de werken waarvoor de erkenning werd verkregen;
7° voert alleen werken uit met betrekking tot ingedeelde inrichtingen als de nodige vergunning of aktename daarvoor voorhanden is en meldt de start van alle boor- en opvulwerken voorafgaandelijk via een webapplicatie van de Databank Ondergrond Vlaanderen aan de bevoegde afdeling en het departement, en houdt zich aan de geldende milieuvoorwaarden;
8° houdt een inventaris ter beschikking van de toezichthouders van alle werken die de laatste vijf jaar zijn uitgevoerd, met telkens de unieke code die verkregen is bij de Databank Ondergrond Vlaanderen, een boorverslag en de datum van de vergunning of aktename dan wel een verklaring dat het werken betrof voor een niet-ingedeelde inrichting;
9° bezorgt minimaal tweemaandelijks via een webapplicatie van de Databank Ondergrond Vlaanderen een inventaris van de werken die de voorbije periode zijn uitgevoerd, waarbij de boorverslagen in het formaat, vastgesteld door de Databank Ondergrond Vlaanderen, digitaal worden bezorgd;
10° informeert de klant voor de start van de boorwerkzaamheden schriftelijk, al dan niet digitaal, ten minste over de verplichtingen die verband houden met de geldende milieuvoorwaarden, de heffingsplicht grondwater en de heffingsplicht waterverontreiniging. Voor inrichtingen opgenomen in bijlage 1 van titel II van het VLAREM betreft het op zijn minst informatie over, wanneer dit van toepassing is, hoofdstukken 4.1, 5.53 en 5.55 van titel II van het VLAREM en hoofdstuk 2 van titel IV van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018. Voor inrichtingen die niet ingedeeld zijn, betreft het op zijn minst informatie over afdeling 6.9.1 van titel II van het VLAREM en, wanneer dit van toepassing is, hoofdstuk 2 van titel IV van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018. De minister kan nadere regels vastleggen met betrekking tot de invulling van deze informatieplicht;
11° voert alleen werken uit met materieel waarvan de essentiële motorisch aangedreven onderdelen voorzien zijn van een gps-volgsysteem dat autonoom, draadloos en ogenblikkelijk informatie doorstuurt naar de Databank Ondergrond Vlaanderen. De minister kan nadere regels vastleggen met betrekking tot de goede werking van het gps-volgsysteem. De minister kan eveneens nadere regels vastleggen met betrekking tot het met een gps-volgsysteem uit te rusten materieel, de informatie over de positie, het type activiteit en de werking van het materieel, die doorgestuurd moet worden en de wijze waarop;
12° bezorgt de gegevens, vermeld in artikel 5.53.6.1.2, §2, van titel II van het VLAREM, binnen de vastgestelde termijnen via een webapplicatie van de Databank Ondergrond Vlaanderen.
13° bezorgt het rapport, vermeld in artikel 5.53.6.6.1, vierde lid, van titel II van het VLAREM, binnen twee maanden via een webapplicatie van de Databank Ondergrond Vlaanderen.
```

### flemish-vlarel-2010 p-880b45f9edff0c1fba40ae8a (context by lk-cc9c7408-40f0-431c-a80c-49ac19bc691b)

```text
ART. 4. (vanaf 2027-01-01)
```

### flemish-vlarel-2010 p-2a25f128679f322b5e3df4a2 (context by lk-d504a903-dbd9-4052-98d0-78575e0a1e94)

```text
d) de nominale inhoud van de brandbeveiligingsapparatuur, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent, als die niet gekend is;
e) bij een buitendienststelling :
1) de datum van de buitendienststelling;
2) de maatregelen die genomen zijn om de gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen terug te winnen en te verwijderen;
3) de voor- en achternaam en het erkenningsnummer van de technicus voor brandbeveiligingsapparatuur die de installatie buiten dienst gesteld heeft;
4) de naam en het erkenningsnummer van het bedrijf voor brandbeveiligingsapparatuur waar de technicus werkt;
2° toont op verzoek het materiaal dat hij gebruikt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;
3° doet al het mogelijke om lekkage van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen te voorkomen of tot een minimum te beperken;
4° doet al het nodige voor de recycling, regeneratie of vernietiging van gefluoreerde broeikasgassen als een cilinder met dat broeikasgas verwijderd moet worden;
5° beschikt over een vertaling van zijn certificaat naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven.
```

### flemish-vlarel-2010 p-efaba3f47c17a52d8a6294cc (cited by lk-d504a903-dbd9-4052-98d0-78575e0a1e94)

```text
ART. 41. (vanaf 2016-09-05 tot 2026-12-31)
```

### flemish-vlarel-2010 p-fdac1d6257da55cc3161f15a (cited by lk-d504a903-dbd9-4052-98d0-78575e0a1e94)

```text
§ 1. De erkende milieucoördinator, vermeld in artikel 6, 3°, a), schoolt zich permanent bij inzake milieuwetenschappen, inclusief milieutechnologie en recht, alsook inzake de taken, vermeld in het decreet Milieubeleid door cursussen, seminaries, studiedagen, en dergelijke te volgen. Seminaries, studiedagen en dergelijke komen alleen in aanmerking als de inhoud van de bijscholing betrekking heeft op de leefmilieuproblematiek in het algemeen.
De bijscholing van de milieucoördinator bedraagt ten minste dertig uur per kalenderjaar.
```

### flemish-vlarel-2010 p-04860d613f02cc62d8c15e96 (cited by lk-d504a903-dbd9-4052-98d0-78575e0a1e94)

```text
§ 2. De milieucoördinator is evenwel vrijgesteld van het volgen van de bijscholing in een bepaald kalenderjaar voor het aantal uren dat hij in datzelfde kalenderjaar de aanvullende vorming volgt, als vermeld in bijlage 2, die bij dit besluit is gevoegd.
```

### flemish-vlarel-2010 p-24139afa5fda34afe0bffdc9 (cited by lk-d504a903-dbd9-4052-98d0-78575e0a1e94)

```text
§ 3. De erkende milieucoördinator mag zijn erkenning niet gebruiken als :
1° hij, in rechte of in feite, bestuursmandaten opneemt of bestuursfuncties uitoefent bij de opdrachtgever;
2° de opdrachtgever, zelf of met een tussenpersoon, in rechte of in feite bestuursmandaten opneemt of bestuursfuncties uitoefent bij de erkende persoon;
3° hij bloed- of aanverwant in de rechte lijn tot en met de derde graad en in de zijlijn tot en met de vierde graad is met de opdrachtgever;
4° er financiële banden zijn tussen hem en de opdrachtgever;
5° hij rechtstreeks of onrechtstreeks, geheel of gedeeltelijk, gecontroleerd of beheerd wordt door de opdrachtgever.
```

### flemish-vlarel-2010 p-b0742bf4b13ffe39e5225459 (context by lk-d504a903-dbd9-4052-98d0-78575e0a1e94)

```text
ART. 50. (vanaf 2016-09-05)
```

