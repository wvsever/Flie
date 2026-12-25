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
  "seconds": 15.1,
  "detail": "run by the remote factory executor at 17577545105c976f3807cf459ccd3919d1048073"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.5,
  "detail": "run by the remote factory executor at 17577545105c976f3807cf459ccd3919d1048073"
 }
]
```

## lk-081e43a9-24b2-4594-a56d-278b52ddb770

- inputSha256: `fb781dd9ace450dd4db90fcb38888522378f99cb5f68a4a4a5bed4df308a8568`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-33d54494d48671aa1c47f521 (cited), flemish-heritage-government-decree-2014/p-9c6c9eebe11d3b8765e47091 (cited), flemish-heritage-government-decree-2014/p-7f4cfcc383b2342bb9264844 (context), flemish-heritage-government-decree-2014/p-76d8e5f52cd7e40f1a590c74 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-081e43a9-24b2-4594-a56d-278b52ddb770","kind":"obligation","title":"Recognised archaeologist: periodic good-practice training","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9c6c9eebe11d3b8765e47091","versionId":"1361181","versionStart":"2019-04-01","quote":"In het kader van de opvolging van de aanduiding als erkende archeoloog moet de erkende archeoloog:"},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-9c6c9eebe11d3b8765e47091","versionId":"1361181","versionStart":"2019-04-01","quote":"minstens 1 maal per twee jaar een bijscholing gevolgd hebben over de code van goede praktijk, die georganiseerd wordt door het agentschap,;"},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-33d54494d48671aa1c47f521","versionId":"1361178","versionStart":"2019-04-01","quote":"Een aanduiding als erkende archeoloog type 1 en 2 is van onbepaalde duur en geldt zolang voldaan wordt aan de toepasselijke erkenningsvoorwaarden, vermeld in artikel 3.5.2, 3.5.2/1, 3.5.3 of 3.5.3/1 en aan de opvolgingsvoorwaarden, vermeld in artikel 3.5.7/1."}],"actor":{"text":"Recognised archaeologist","evidenceIds":["e1","e2"]},"action":{"text":"Attend agency-organised refresher training on the code of good practice.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Follow-up condition of the designation: designation as recognised archaeologist type 1 and 2 is of indefinite duration and remains valid as long as the applicable recognition conditions (art. 3.5.2, 3.5.2/1, 3.5.3 or 3.5.3/1) and the follow-up conditions of art. 3.5.7/1 are met (art. 3.5.7).","evidenceIds":["e3"]}],"timing":[{"text":"At least once every two years.","evidenceIds":["e1","e2"]}],"limitations":["Unreviewed research from archived Art. 3.5.7/1; version 1361181 (2019-04-01T00:00:00 to ?); batch P1-015 package rq-ff7569b0c3070ca2a53f228a8d9f35c9. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","LR5 improvement 2026-12-25: link to art. 3.5.7 added (continued validity of the type 1 and 2 designation depends on the follow-up conditions). The authentic amending instrument that introduced art. 3.5.7/1 and its commencement history were not read; the Codex version from 2019-04-01 is a publisher date, not a verified effective period."]}
```

## lk-0b160003-a110-4e16-8016-00000000d22d

- inputSha256: `bfbc95b30d7245cadd899c25caa9bdd15d2abd9a40679c8d43e8e4b349919de9`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-6990ad8c09d6ebb73e2b4ff1 (context), flemish-heritage-government-decree-2014/p-25754708c1ca94c44241bdb1 (cited), flemish-heritage-government-decree-2014/p-41d72102ebe98881f530324e (context), flemish-heritage-government-decree-2014/p-7a80d31e2c7b461020f7ecfe (context), flemish-heritage-government-decree-2014/p-67eb5edc2721608cb23815f4 (cited), flemish-enforcement-framework-decree-2023-codex/p-4800bffcfa0f39486cd22a5d (context), flemish-enforcement-framework-decree-2023-codex/p-81342879e078b8137a15584a (cited), flemish-enforcement-framework-decree-2023-codex/p-4293a9e3aeb07f72be7cf8c0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000d22d","kind":"reference","title":"Heritage enforcement: ministerial designation gives heritage supervisors the Kaderdecreet art. 22, § 1 status (request to the police judge for a visitation)","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-25754708c1ca94c44241bdb1","versionId":"1538252","versionStart":"2026-02-06","quote":"Toezichthouders, bevoegd voor de handhaving van het Onroerenderfgoeddecreet van 12 juli 2013, verkrijgen de hoedanigheid van toezichthouder als vermeld in artikel 22, §1, eerste lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, als ze daarvoor worden aangewezen door de Vlaamse minister, bevoegd voor justitie en handhaving, op voordracht van de entiteit of instantie die hen als toezichthouder heeft aangesteld."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-67eb5edc2721608cb23815f4","versionId":"1538252","versionStart":"2026-02-06","quote":"§1. De leidend ambtenaar van het agentschap kan personeelsleden van het agentschap aanstellen als toezichthouders als vermeld in artikel 8, §2, eerste lid, 1°, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, bevoegd voor de handhaving van het Onroerenderfgoeddecreet van 12 juli 2013."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-67eb5edc2721608cb23815f4","versionId":"1538252","versionStart":"2026-02-06","quote":"Daarnaast kunnen de personen vermeld in artikel 8, §2, eerste lid, 3°, 4° en 5°, van het voormelde decreet worden aangewezen als toezichthouder, bevoegd voor de handhaving van het Onroerenderfgoeddecreet van 12 juli 2013, voor zover ze voldoen aan de op hen toepasselijke opleidingsvereisten vermeld in artikel 12.4.1. van dit besluit."},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-81342879e078b8137a15584a","versionId":"1483311","versionStart":"2023-09-08","quote":"Op uitdrukkelijk en gemotiveerd verzoek van de toezichthouder die de Vlaamse Regering daarvoor aanwijst, kan de politierechter een visitatie toestaan, die het mogelijk maakt om zich met behulp van de politiediensten en zo nodig met braak toegang te verschaffen tot de plaatsen, vermeld in artikel 18 van dit decreet, en bewijzen in zekerheid te stellen als vermeld in artikel 17 van dit decreet"},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-81342879e078b8137a15584a","versionId":"1483311","versionStart":"2023-09-08","quote":"De politierechter verleent alleen een machtiging als vermeld in het eerste lid, als al de volgende voorwaarden zijn vervuld:"},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-81342879e078b8137a15584a","versionId":"1483311","versionStart":"2023-09-08","quote":"4° de maximale bestuurlijke geldboete waarmee de inbreuk of het misdrijf kan worden gesanctioneerd, is hoger dan 5000 euro."}],"actor":{"text":"Supervisors competent for enforcing the Onroerenderfgoeddecreet (who obtain the status); designating authority: the Flemish minister responsible for justice and enforcement, on nomination by the entity or body that appointed them as supervisor","evidenceIds":["e1"]},"action":{"text":"Status rule, not a duty: supervisors competent for enforcing the Onroerenderfgoeddecreet obtain the status of supervisor under article 22, § 1, first paragraph, of the Kaderdecreet Vlaamse Handhaving of 14 July 2023 only if the Flemish minister responsible for justice and enforcement designates them for it, on nomination by the entity or body that appointed them as supervisor. With that status a supervisor may make an express and reasoned request to the police judge to authorise a visitation, which allows access, with the help of the police services and if necessary by force, to the places in article 18 of the Kaderdecreet and the securing of evidence under its article 17.","evidenceIds":["e1","e4"]},"conditions":[{"text":"The person must already be a supervisor competent for enforcing the Onroerenderfgoeddecreet: staff of the agency appointed by its leading official, or persons in Kaderdecreet art. 8, § 2, first paragraph, 3°, 4° and 5°, designated as supervisor provided they meet the training requirements of art. 12.4.1 (art. 12.3.1, § 1).","evidenceIds":["e2","e3"]},{"text":"The status is not a search power by itself: the police judge grants the visitation only if all conditions of Kaderdecreet art. 22, § 1, third paragraph, are met (among them, sufficient indications of evidence of an offence or infringement within the requesting supervisor's investigative competence, necessity, proportionality, and a maximum administrative fine above EUR 5,000).","evidenceIds":["e4","e5","e6"]}],"limitations":["Draft reading of archived Article 12.3.1. (Codex version 1538252; publisher start 2026-02-06T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","LR5 improvement 2026-12-25: the record now states what the art. 22, § 1 status allows (request for a police-judge visitation), frames the rule as a status obtained on ministerial designation, and adds the prior supervisor appointment of art. 12.3.1, § 1. Separate rules of the same article are not encoded here: § 2 (supervisors under Kaderdecreet art. 8, § 2, first paragraph, 3° and 4° are competent only for the territory of the municipality for which they are designated), § 3, first paragraph (status of officer of judicial police - assistant public prosecutor on ministerial designation, excluding the inspecteurs Onroerend Erfgoed and the art. 8, § 2, first paragraph, 5° supervisors) and § 3, third paragraph (art. 87, § 1 status on designation by the agency's leading official).","LR5 improvement 2026-12-25: the amending Flemish Government decree of 12 December 2025 (NUMAC 2026000561, archived as flemish-heritage-enforcement-amendment-2025-12-12) contains art. 12.3.1 with the same text as the Codex version quoted here; its Justel page gives publication 27 January 2026 and entry into force 6 February 2026 (publisher metadata, not a verified effective period). The Kaderdecreet text is read from the Codex consolidation (art. 22, version from 2023-09-08)."]}
```

## lk-0b160003-a110-4e16-8016-00000000d2f2

- inputSha256: `2334ab1a52578163597095eb8c32624d09564cd6253b76ff57c41313d810831f`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-d98ebb007273675add6b76fb (cited), flemish-heritage-government-decree-2014/p-cba319dad494228b7a3cbef5 (cited), flemish-heritage-government-decree-2014/p-798e391529c6e653609bad7b (context), flemish-heritage-government-decree-2014/p-41d72102ebe98881f530324e (context), flemish-enforcement-framework-decree-2023/p-cf61e08737ea5f6689dd2cbe (context), flemish-enforcement-framework-decree-2023/p-02aec9e7e2ea257c2fdd7422 (cited), flemish-enforcement-framework-decree-2023/p-ac48b72c1e4f465ab5f1dd4d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b160003-a110-4e16-8016-00000000d2f2","kind":"threshold","title":"Heritage restoration settlements: ratifying authority (agency head or delegate; the minister when unrestored public damage is estimated above EUR 500,000)","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-cba319dad494228b7a3cbef5","versionId":"1538255","versionStart":"2026-02-06","quote":"§2. Herstelschikkingen worden bekrachtigd door de leidend ambtenaar van het agentschap of zijn gemachtigde, of, wanneer de financiële tegenwaarde van de publieke schade die feitelijk onhersteld blijft een begroot bedrag van meer dan 500.000 EURO overstijgt, de minister."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d98ebb007273675add6b76fb","versionId":"1538255","versionStart":"2026-02-06","quote":"Binnen de grenzen van hun bevoegdheid als herstelinstantie kunnen ook de burgemeester of zijn plaatsvervanger herstelschikkingen sluiten. Artikel 62, §1, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 is van overeenkomstige toepassing."},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-02aec9e7e2ea257c2fdd7422","quote":"De herstelschikkingen die gesloten zijn met herstelinstanties die tot de Vlaamse overheid behoren, hebben pas rechtsgevolgen:"},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-02aec9e7e2ea257c2fdd7422","quote":"1° nadat ze zijn bekrachtigd door het personeelslid of de instantie van de Vlaamse overheid die de Vlaamse Regering aanwijst;"},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-02aec9e7e2ea257c2fdd7422","quote":"2° nadat ze zijn opgenomen in een akte die voldoet aan de vereisten van de wet van 25 Ventôse jaar XI op het notarisambt, en op dezelfde wijze uitvoerbaar is. De voormelde akte kan pas worden verleden als de instrumenterende ambtenaar daarvoor de toestemming heeft verkregen van het personeelslid of de instantie, vermeld in punt 1°."},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-02aec9e7e2ea257c2fdd7422","quote":"Deze paragraaf is niet van toepassing als de herstelschikking wordt gesloten met een lid van de Vlaamse Regering die optreedt in de hoedanigheid van bevoegde herstelinstantie."}],"actor":{"text":"Leading official of the agency or the official's delegate; the Flemish minister (ratifying authorities)","evidenceIds":["e1"]},"action":{"text":"Ratify restoration settlements (herstelschikkingen): the leading official of the agency or the official's delegate ratifies; the minister ratifies when the estimated financial equivalent of the public damage that factually remains unrestored exceeds EUR 500,000.","evidenceIds":["e1"]},"conditions":[{"text":"The threshold is strictly more than EUR 500,000 (\"meer dan 500.000 EURO overstijgt\") and is measured on the estimated financial equivalent of the public damage that factually remains unrestored, not on the value of the settlement; at exactly EUR 500,000 or less the agency head or delegate ratifies.","evidenceIds":["e1"]},{"text":"Within the limits of their competence as restoration authority, the mayor or the mayor's substitute may also conclude restoration settlements; article 62, § 1, of the Kaderdecreet Vlaamse Handhaving then applies correspondingly (art. 12.6.1, § 1). Art. 12.6.1, § 2 names who ratifies, not who concludes the settlement.","evidenceIds":["e2"]},{"text":"Ratification is not the only requirement for legal effect: under Kaderdecreet art. 62, § 1, settlements concluded with restoration authorities belonging to the Flemish authority have legal effect only after ratification by the staff member or body the Flemish Government designates and after being recorded in an act meeting the requirements of the notary law of 25 Ventôse year XI, enforceable in the same way; § 1 does not apply to a settlement concluded with a member of the Flemish Government acting as competent restoration authority.","evidenceIds":["e3","e4","e5","e6"]}],"limitations":["Draft reading of archived Article 12.6.1. (Codex version 1538255; publisher start 2026-02-06T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","LR5 improvement 2026-12-25: threshold metric and strictness, the mayor's power to conclude settlements (art. 12.6.1, § 1) and the Kaderdecreet art. 62, § 1 requirements for legal effect (ratification and authentic act; not applicable to settlements with a member of the Flemish Government) added. Art. 12.6.1, § 2 does not itself cite art. 62, § 1, 1°; reading it as that designation is an inference, and the record does not encode it as a typed edge. General settlement conditions: lk-689dbf5e-1db4-4953-bec8-ad4d5f257c41.","LR5 improvement 2026-12-25: the amending Flemish Government decree of 12 December 2025 (NUMAC 2026000561, archived as flemish-heritage-enforcement-amendment-2025-12-12) contains art. 12.6.1 with the same text as the Codex version quoted here; its Justel page gives publication 27 January 2026 and entry into force 6 February 2026 (publisher metadata, not a verified effective period)."]}
```

## lk-4dcaf8f3-00f4-4a9d-a577-6c301d05ef60

- inputSha256: `749d05c50e232fc27374365ddc9079c573f187cf36d86ee9ffa41c2a8270fea4`
- dependencyDigests: `{}`
- passages: flemish-heritage-decree-2013/p-8adbc43841ce8955c9f547bb (context), flemish-heritage-decree-2013/p-dc1d6867b9b90ea6cfc3be94 (cited), flemish-heritage-decree-2013/p-210c28dc13f3e14060729692 (context), flemish-heritage-decree-2013/p-534690cbc1db38baae4e9d1a (cited), flemish-heritage-decree-2013/p-7e283504d6da9fccb48f70a7 (context), flemish-heritage-decree-2013/p-096b4426d63c78a1329f4601 (context), flemish-heritage-decree-2013/p-4c0c03d4edc3b3291524088a (cited), flemish-heritage-decree-2013/p-dd1e8ee285a00447388ea706 (context), flemish-heritage-decree-2013/p-195bf4a666d85a9101e82877 (context), flemish-heritage-decree-2013/p-77efab05f3a9ad6abad53142 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-4dcaf8f3-00f4-4a9d-a577-6c301d05ef60","kind":"obligation","title":"World heritage and buffer zone: prior authorisation of the municipal college for acts the Flemish Government designates (designating list not found; acts covered UNKNOWN)","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-dc1d6867b9b90ea6cfc3be94","versionId":"1510796","versionStart":"2024-07-20","quote":"Bepaalde handelingen aan of in werelderfgoederen of onroerende goederen geheel of gedeeltelijk in de bufferzone ervan waarvoor geen omgevingsvergunning is vereist, kunnen niet worden aangevat zonder een voorafgaande toelating van het college van burgemeester en schepenen van de gemeente waar het werelderfgoed of het onroerend goed in de bufferzone ervan ligt tenzij zij zijn vrijgesteld in een beheersplan dat overeenkomstig artikel 8.1.1 is goedgekeurd."},{"id":"e2","sourceId":"flemish-heritage-decree-2013","passageId":"p-dc1d6867b9b90ea6cfc3be94","versionId":"1510796","versionStart":"2024-07-20","quote":"Het college van burgemeester en schepenen gaat in voorkomend geval na of de aangevraagde handelingen rekening houden met de uitzonderlijke universele waarde van het werelderfgoed in kwestie."},{"id":"e3","sourceId":"flemish-heritage-decree-2013","passageId":"p-dc1d6867b9b90ea6cfc3be94","versionId":"1510796","versionStart":"2024-07-20","quote":"De Vlaamse Regering bepaalt de toelatingsplichtige handelingen en de nadere regels voor het aanvragen en afleveren van de toelating."},{"id":"e4","sourceId":"flemish-heritage-decree-2013","passageId":"p-534690cbc1db38baae4e9d1a","versionId":"1510796","versionStart":"2024-07-20","quote":"Als voor handelingen aan of in werelderfgoederen of onroerende goederen in de bufferzone ervan ook een toelatings- of meldingsplicht als vermeld in artikel 6.4.4, §1, of een adviesplicht als vermeld in artikel 6.4.4, §2 en §3, geldt omwille van een bescherming als monument, cultuurhistorisch landschap, archeologische site of stads- en dorpsgezicht, gelden voor wat betreft de afbakening van het beschermde goed voor die handelingen alleen de toelatings- of meldingsplichten of de adviesplicht die voortvloeien uit de bescherming."},{"id":"e5","sourceId":"flemish-heritage-decree-2013","passageId":"p-534690cbc1db38baae4e9d1a","versionId":"1510796","versionStart":"2024-07-20","quote":"Als voor de in paragraaf 1 vermelde toelatingsplichtige handelingen aan of in werelderfgoederen of onroerende goederen in de bufferzone ervan die niet beschermd zijn, ook een toelatingsplicht als vermeld in artikel 4.1.1, derde lid, geldt omwille van een opname van het goed in een vastgestelde inventaris, gelden voor wat betreft de afbakening van het vastgestelde goed voor die handelingen alleen de toelatingsplichten die voortvloeien uit de vaststelling."},{"id":"e6","sourceId":"flemish-heritage-decree-2013","passageId":"p-4c0c03d4edc3b3291524088a","versionId":"1507131","versionStart":"2026-04-01","quote":"werelderfgoed: een onroerend goed dat is ingeschreven op de Lijst van het Werelderfgoed, conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972"},{"id":"e7","sourceId":"flemish-heritage-decree-2013","passageId":"p-77efab05f3a9ad6abad53142","versionId":"1507131","versionStart":"2026-04-01","quote":"bufferzone: de zone, vastgelegd door het werelderfgoedcomité, rond of naast het werelderfgoed"}],"actor":{"text":"Anyone who intends to start such an act on or in a world heritage property or a property wholly or partly in its buffer zone (the provision is impersonal: the acts \"kunnen niet worden aangevat\")","evidenceIds":["e1"]},"action":{"text":"Do not start an act that the Flemish Government has designated as requiring authorisation (art. 6.6.1, § 1, third paragraph) and for which no environmental permit is required without prior authorisation of the college of mayor and aldermen of the municipality where the world heritage property or the buffer-zone property lies. Where applicable, the college checks whether the requested acts take account of the outstanding universal value of the world heritage property concerned.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Only acts that the Flemish Government designates as requiring authorisation are covered (\"De Vlaamse Regering bepaalt de toelatingsplichtige handelingen\"). No designation of such acts for world heritage or buffer zones was found in the archived Onroerenderfgoedbesluit (flemish-heritage-government-decree-2014, all article versions searched); which acts, if any, are currently covered is therefore UNKNOWN, and the duty cannot be applied to a concrete act until the designating measure is identified.","evidenceIds":["e3"]},{"text":"The act needs no environmental permit (omgevingsvergunning).","evidenceIds":["e1"]},{"text":"World heritage (werelderfgoed) is a property inscribed on the World Heritage List under article 11 of the Paris convention of 16 November 1972 (art. 2.1, 46°/1); the buffer zone is the zone, fixed by the World Heritage Committee, around or next to the world heritage property (art. 2.1, 20°/1).","evidenceIds":["e6","e7"]}],"exceptions":[{"text":"Acts exempted in a management plan approved under article 8.1.1.","evidenceIds":["e1"]},{"text":"Where an act is also subject to an authorisation or notification duty under article 6.4.4, § 1, or an advice duty under article 6.4.4, §§ 2 and 3, because of a protection as monument, cultural-historical landscape, archaeological site or townscape, only the duties that follow from the protection apply, within the delimitation of the protected property (art. 6.6.1, § 3, first paragraph).","evidenceIds":["e4"]},{"text":"Where an act on property that is not protected is also subject to an authorisation duty under article 4.1.1, third paragraph, because the property is included in an established inventory, only the authorisation duties that follow from that inclusion apply, within the delimitation of the inventoried property (art. 6.6.1, § 3, second paragraph).","evidenceIds":["e5"]}],"limitations":["Unreviewed research from archived Art. 6.6.1; version 1510796 (2024-07-20T00:00:00 to ?); batch P1-015 package rq-b393637ee9b3060dd9c6dd5e9594f0bd. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","LR5 improvement 2026-12-25: scope narrowed to the acts the Flemish Government designates (§ 1, third paragraph), with the finding that no designation was found in the archived Onroerenderfgoedbesluit (acts covered UNKNOWN); the college's check of the outstanding universal value (§ 1, second paragraph), the art. 2.1 definitions and the two § 3 precedence rules added with their own quotations.","LR5 improvement 2026-12-25: context, not encoded as a duty here: art. 6.6.1, § 2 (passage p-210c28dc13f3e14060729692) provides that where an environmental permit, permit, authorisation, licence, exemption or derogation under the Forest Decree of 13 June 1990 or the Nature Conservation Decree of 21 October 1997 is also required for the § 1 acts, the permit-granting authority checks the outstanding universal value. § 2 does not say whether the § 1 college authorisation is then still required; this record infers neither answer."]}
```

## lk-519ad82b-347a-4eb1-9c5e-e2c31aa89fa0

- inputSha256: `16fffadc7182e3a58d34466ead6b245042cf4a4963ec6576a67a04877b8104e9`
- dependencyDigests: `{}`
- passages: flemish-heritage-decree-2013/p-2c18e5a136f8c1ae1f1cf73a (cited), flemish-heritage-decree-2013/p-5851df158ca50db84d3e2603 (cited), flemish-heritage-decree-2013/p-5f334df279dbd3f3f7469f33 (context), flemish-heritage-decree-2013/p-935a8ae7415825bc013c553e (context), flemish-heritage-decree-2013/p-b00934c8434ed57c31128115 (cited), flemish-heritage-decree-2013/p-7eabe0505115ef06a717755c (context), flemish-heritage-decree-2013/p-4abf168ae89e753d7fb1aae8 (cited), flemish-heritage-decree-2013/p-900af9c7c772191bdd534479 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-519ad82b-347a-4eb1-9c5e-e2c31aa89fa0","kind":"obligation","title":"Deferred archaeology route (onderafdeling 7): intrusive preliminary investigation follows the acknowledged archaeology note (art. 5.4.15)","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-5851df158ca50db84d3e2603","versionId":"1349479","versionStart":"2019-04-01","quote":"Het archeologisch vooronderzoek met ingreep in de bodem moet worden uitgevoerd overeenkomstig de uitvoeringswijze in de archeologienota waarvan akte is genomen, de eventuele voorwaarden van het agentschap of de erkende onroerenderfgoedgemeente in de aktename en de code van goede praktijk."},{"id":"e2","sourceId":"flemish-heritage-decree-2013","passageId":"p-b00934c8434ed57c31128115","versionId":"1349476","versionStart":"2019-04-01","quote":"In het geval dat er alleen een archeologisch vooronderzoek zonder ingreep in de bodem plaatsvond omdat een archeologisch vooronderzoek met ingreep in de bodem onmogelijk of juridisch, economisch of maatschappelijk onwenselijk was voorafgaand aan het aanvragen van de omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden, meldt de door de initiatiefnemer aangestelde erkende archeoloog een archeologienota aan het agentschap of in voorkomend geval aan de erkende onroerenderfgoedgemeente via het digitale platform dat het agentschap daarvoor beschikbaar stelt."},{"id":"e3","sourceId":"flemish-heritage-decree-2013","passageId":"p-4abf168ae89e753d7fb1aae8","versionId":"1455669","versionStart":"2023-01-01","quote":"In voorkomend geval geldt de aktename als toelating voor het archeologisch vooronderzoek met ingreep in de bodem. De Vlaamse Regering kan de nadere regels daarvoor bepalen."},{"id":"e4","sourceId":"flemish-heritage-decree-2013","passageId":"p-2c18e5a136f8c1ae1f1cf73a","versionId":"1349478","versionStart":"2019-04-01","quote":"De erkende archeoloog aangesteld door de initiatiefnemer, meldt de aanvang van het archeologisch vooronderzoek met ingreep in de bodem, opgenomen in de archeologienota waarvan akte is genomen, aan het agentschap en in voorkomend geval aan de erkende onroerenderfgoedgemeente. De Vlaamse Regering kan de nadere regels daarvoor bepalen."}],"actor":{"text":"Recognised archaeologist appointed by the initiator (art. 5.4.15 is impersonal; arts. 5.4.12 and 5.4.14 assign the note and the start notification of this investigation to that archaeologist)","evidenceIds":["e1","e2","e4"]},"action":{"text":"Follow method in acknowledged archaeology note, applicable agency or recognised municipality conditions in the acknowledgement, and code of good practice.","evidenceIds":["e1"]},"conditions":[{"text":"Applies only in the procedure of onderafdeling 7: an intrusive preliminary investigation was impossible or legally, economically or socially undesirable before the application for the environmental permit for urban-development works or for subdividing land, only a non-intrusive investigation took place, and the recognised archaeologist appointed by the initiator reported an archaeology note (art. 5.4.12).","evidenceIds":["e2"]},{"text":"The archaeology note has been acknowledged; where applicable the acknowledgement counts as authorisation for the intrusive preliminary investigation (art. 5.4.13, fourth paragraph).","evidenceIds":["e3"]}],"limitations":["Unreviewed research from archived Art. 5.4.15; version 1349479 (2019-04-01T00:00:00 to ?); batch P1-015 package rq-b805ead88cd2b27fb6742c4abec1cea5. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","LR5 improvement 2026-12-25: route conditions of onderafdeling 7 (arts. 5.4.12 to 5.4.15) and the appointed recognised archaeologist added. In the ordinary route (onderafdeling 3) the investigation follows the method proposed in the authorisation application (art. 5.4.7, lk-0390e07c-5232-4cca-9e3f-e27be4a882da); this record does not apply to that route."]}
```

## lk-7999e7e1-9a5c-414c-a6d2-caf083e25c46

- inputSha256: `45cf32b4325c437e9d7768b1c01646e0c463882f42c2ee9cf0322a0d10295e68`
- dependencyDigests: `{}`
- passages: flemish-heritage-decree-2013/p-5f334df279dbd3f3f7469f33 (context), flemish-heritage-decree-2013/p-c935197ffa0a20ffb6494412 (cited), flemish-heritage-decree-2013/p-9041a7f8773f3425b1fdf8e0 (context), flemish-heritage-decree-2013/p-4abf168ae89e753d7fb1aae8 (context), flemish-heritage-decree-2013/p-900af9c7c772191bdd534479 (cited), flemish-heritage-decree-2013/p-812599f2715b2c889604167c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7999e7e1-9a5c-414c-a6d2-caf083e25c46","kind":"obligation","title":"Deferred archaeology route (onderafdeling 7): excavation extent and execution conditions (art. 5.4.19)","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-c935197ffa0a20ffb6494412","versionId":"1349482","versionStart":"2019-04-01","quote":"De archeologische opgraving, beperkt tot de zone die daadwerkelijk verstoord wordt door de geplande ingreep in de bodem, moet worden uitgevoerd overeenkomstig de voorwaarden van de aktename en de code van goede praktijk."},{"id":"e2","sourceId":"flemish-heritage-decree-2013","passageId":"p-c935197ffa0a20ffb6494412","versionId":"1349482","versionStart":"2019-04-01","quote":"Bij verkavelingsdossiers heeft de opgraving in voorkomend geval betrekking op de volledige zone die voor ontwikkeling in aanmerking komt en op het volledige projectgebied."},{"id":"e3","sourceId":"flemish-heritage-decree-2013","passageId":"p-900af9c7c772191bdd534479","versionId":"1455670","versionStart":"2023-01-01","quote":"In voorkomend geval geldt de aktename als toelating voor de in de nota omschreven archeologische opgraving in de mate dat de vergunde werken, vermeld in artikel 5.4.3, overeenstemmen met de werken zoals omschreven in de nota waarvan akte is genomen. De Vlaamse Regering kan de nadere regels daarvoor bepalen."}],"actor":{"text":"Anyone carrying out the excavation (art. 5.4.19 is impersonal)","evidenceIds":["e1"]},"action":{"text":"Limit the excavation to the zone actually disturbed by the planned ground intervention, and carry it out in accordance with the conditions of the acknowledgement and the code of good practice.","evidenceIds":["e1"]},"conditions":[{"text":"Applies in the procedure of onderafdeling 7 (intrusive preliminary investigation deferred until after the permit application): the excavation is the one described in a note acknowledged under art. 5.4.17; where applicable the acknowledgement counts as authorisation for that excavation to the extent that the permitted works of art. 5.4.3 correspond to the works described in the acknowledged note.","evidenceIds":["e3"]},{"text":"For subdivision files, where applicable, the excavation covers the whole zone eligible for development and the whole project area.","evidenceIds":["e2"]}],"limitations":["Unreviewed research from archived Art. 5.4.19; version 1349482 (2019-04-01T00:00:00 to ?); batch P1-015 package rq-662d19409f7ba5adf5b9fa4c7367f369. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","LR5 improvement 2026-12-25: the subdivision sentence is now a condition that widens the excavation area where applicable (it was wrongly an optional exception), and the onderafdeling 7 route condition (art. 5.4.17 acknowledgement) is added. The same wording in the ordinary archaeology-note route is art. 5.4.11 (lk-7d214b18-f2c3-4f7f-9f35-1dab2381c4ef); the two records differ only in the route and the acknowledgement that governs."]}
```

## lk-7d214b18-f2c3-4f7f-9f35-1dab2381c4ef

- inputSha256: `e8b01d08c467a17c8a253e12ecfc2da8a414b0da3ab2f8fe2a0cd9324d7bbb55`
- dependencyDigests: `{}`
- passages: flemish-heritage-decree-2013/p-1ec706e0c4d6ad30dbc56401 (context), flemish-heritage-decree-2013/p-935a8ae7415825bc013c553e (cited), flemish-heritage-decree-2013/p-b00934c8434ed57c31128115 (context), flemish-heritage-decree-2013/p-7eebeb96d04eb5f7a421d170 (context), flemish-heritage-decree-2013/p-7eabe0505115ef06a717755c (cited), flemish-heritage-decree-2013/p-4abf168ae89e753d7fb1aae8 (context), flemish-heritage-decree-2013/p-1a143f6b601c9e86fecf717d (context), flemish-heritage-decree-2013/p-347826421f26f6b4c7328013 (cited), flemish-heritage-decree-2013/p-3a1ca555d85ec946c0a33ad2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7d214b18-f2c3-4f7f-9f35-1dab2381c4ef","kind":"obligation","title":"Ordinary archaeology-note route (onderafdeling 6): excavation extent and execution conditions (art. 5.4.11)","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-935a8ae7415825bc013c553e","versionId":"1349475","versionStart":"2019-04-01","quote":"De archeologische opgraving, die beperkt is tot de zone die daadwerkelijk verstoord wordt door de geplande ingreep in de bodem, moet worden uitgevoerd overeenkomstig de voorwaarden van de aktename en de code van goede praktijk."},{"id":"e2","sourceId":"flemish-heritage-decree-2013","passageId":"p-935a8ae7415825bc013c553e","versionId":"1349475","versionStart":"2019-04-01","quote":"Bij verkavelingsdossiers heeft de opgraving in voorkomend geval betrekking op de volledige zone die voor ontwikkeling in aanmerking komt en op het volledige projectgebied."},{"id":"e3","sourceId":"flemish-heritage-decree-2013","passageId":"p-7eabe0505115ef06a717755c","versionId":"1455668","versionStart":"2023-01-01","quote":"In voorkomend geval geldt de aktename als toelating voor de in de archeologienota omschreven archeologische opgraving in de mate dat de vergunde werken, vermeld in artikel 5.4.1 en 5.4.2, overeenstemmen met de werken zoals omschreven in de archeologienota waarvan akte is genomen. De Vlaamse Regering kan de nadere regels daarvoor bepalen."},{"id":"e4","sourceId":"flemish-heritage-decree-2013","passageId":"p-347826421f26f6b4c7328013","versionId":"1223527","versionStart":"2016-04-01","quote":"De erkende archeoloog meldt in voorkomend geval de aanvang van de archeologische opgraving aan het agentschap en in voorkomend geval aan de erkende onroerend-erfgoedgemeente. De Vlaamse Regering kan de nadere regels daarvoor bepalen."}],"actor":{"text":"Recognised archaeologist carrying out the excavation (art. 5.4.11 is impersonal; onderafdeling 6 sets out the duties of the appointed recognised archaeologist when carrying out an acknowledged archaeology note, and art. 5.4.10 has that archaeologist report the start of the excavation)","evidenceIds":["e1","e4"]},"action":{"text":"Limit the excavation to the zone actually disturbed by the planned ground intervention, and carry it out in accordance with the conditions of the acknowledgement and the code of good practice.","evidenceIds":["e1"]},"conditions":[{"text":"Applies in the ordinary route: the excavation is the one described in an archaeology note acknowledged under art. 5.4.9; where applicable the acknowledgement counts as authorisation for that excavation to the extent that the permitted works of arts. 5.4.1 and 5.4.2 correspond to the works described in the acknowledged note.","evidenceIds":["e3"]},{"text":"For subdivision files, where applicable, the excavation covers the whole zone eligible for development and the whole project area.","evidenceIds":["e2"]}],"limitations":["Unreviewed research from archived Art. 5.4.11; version 1349475 (2019-04-01T00:00:00 to ?); batch P1-015 package rq-b805ead88cd2b27fb6742c4abec1cea5. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","LR5 improvement 2026-12-25: the subdivision sentence is now a condition that widens the excavation area where applicable (it was wrongly an optional exception); the ordinary route (onderafdeling 6, art. 5.4.9 acknowledgement) and the appointed recognised archaeologist are added. The same wording in the deferred route (onderafdeling 7) is art. 5.4.19 (lk-7999e7e1-9a5c-414c-a6d2-caf083e25c46)."]}
```

## lk-85ce3acf-8760-4d5f-b1f7-de4657d2e271

- inputSha256: `76b0f08b52a5e48bd103cbbad5d7e829bf67dc443328a369cb5baebb70044678`
- dependencyDigests: `{}`
- passages: flemish-heritage-decree-2013/p-649ffaad829a831d3891eec7 (context), flemish-heritage-decree-2013/p-c38b2194f8ce1e183fd7d163 (cited), flemish-heritage-decree-2013/p-3e257246b7147a04ba309cef (context), flemish-heritage-decree-2013/p-d0b4bff087e168931329fbce (context), flemish-heritage-decree-2013/p-195bf4a666d85a9101e82877 (cited), flemish-heritage-decree-2013/p-77efab05f3a9ad6abad53142 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-85ce3acf-8760-4d5f-b1f7-de4657d2e271","kind":"prohibition","title":"Protected property: prohibition of harm to heritage value","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-decree-2013","passageId":"p-c38b2194f8ce1e183fd7d163","versionId":"1223573","versionStart":"2015-01-01","quote":"Het is verboden beschermde goederen te ontsieren, te beschadigen, te vernielen of andere handelingen te stellen die de erfgoedwaarde ervan aantasten."},{"id":"e2","sourceId":"flemish-heritage-decree-2013","passageId":"p-195bf4a666d85a9101e82877","versionId":"1507131","versionStart":"2026-04-01","quote":"beschermd goed : een beschermde archeologische site, een beschermd monument, een beschermd cultuurhistorisch landschap of een beschermd stads- of dorpsgezicht"}],"actor":{"text":"Anyone (the prohibition is impersonal: \"Het is verboden\")","evidenceIds":["e1"]},"action":{"text":"Do not disfigure, damage, destroy or otherwise impair heritage value.","evidenceIds":["e1"]},"conditions":[{"text":"Protected property (beschermd goed) means a protected archaeological site, protected monument, protected cultural-historical landscape or protected townscape (art. 2.1, 15°).","evidenceIds":["e2"]}],"limitations":["Unreviewed research from archived Art. 6.4.3; version 1223573 (2015-01-01T00:00:00 to ?); batch P1-015 package rq-b805ead88cd2b27fb6742c4abec1cea5. Verify the complete article, exceptions, applicable date, authentic publication, amendments, transitional measures and referenced provisions before use.","The recorded publisher version is not a verified effective period. Empty claim arrays are not proof of absence. No executable rule or entitlement determination.","LR5 improvement 2026-12-25: actor widened to anyone and the art. 2.1, 15° definition added. Breach of the passive conservation principle of arts. 5.1.1 and 6.4.3 is an offence under art. 11.2.2, first paragraph, 7° (passage p-8fd25ec3267118b87469e61f); the penalty is not encoded in this record.","LR5 improvement 2026-12-25: art. 6.4.3 itself contains no exception. The separate demolition regime of art. 6.4.7 (demolition of a protected monument is prohibited; the Flemish Government may authorise certain partial or full demolitions under the conditions stated there; lk-a8c97d0c-df30-4dcf-bb6f-52bbaef1fe88) is distinct; whether an authorisation under art. 6.4.4 or 6.4.7 lifts the art. 6.4.3 prohibition is not stated in the passages read, and this record infers neither answer."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-heritage-government-decree-2014 p-33d54494d48671aa1c47f521 (cited by lk-081e43a9-24b2-4594-a56d-278b52ddb770)

```text
Een aanduiding als erkende archeoloog type 1 en 2 is van onbepaalde duur en geldt zolang voldaan wordt aan de toepasselijke erkenningsvoorwaarden, vermeld in artikel 3.5.2, 3.5.2/1, 3.5.3 of 3.5.3/1 en aan de opvolgingsvoorwaarden, vermeld in artikel 3.5.7/1.
```

### flemish-heritage-government-decree-2014 p-9c6c9eebe11d3b8765e47091 (cited by lk-081e43a9-24b2-4594-a56d-278b52ddb770)

```text
In het kader van de opvolging van de aanduiding als erkende archeoloog moet de erkende archeoloog:
1° wijzigingen die betrekking hebben op de erkenningsvoorwaarden, onmiddellijk schriftelijk melden aan het agentschap;
2° bij de uitvoering van veldwerk een kopie van zijn legitimatiebewijs van erkende archeoloog kunnen voorleggen;
3° archeologisch onderzoek uitvoeren overeenkomstig de bepalingen van het Onroerenderfgoeddecreet van 12 juli 2013, dit besluit en de code van goede praktijk;
4° minstens 1 maal per twee jaar een bijscholing gevolgd hebben over de code van goede praktijk, die georganiseerd wordt door het agentschap,;
5° bij zijn archeologisch onderzoek voldoende toezicht houden op de aspecten van het onderzoek die hij niet zelf uitvoert;
6° als het een natuurlijk persoon is die aangeduid is als erkende archeoloog type 1, blijven beschikken over een archeologische opgravingservaring van minimaal een jaar gedurende de afgelopen tien jaar;
7° als het een rechtspersoon is die aangeduid is als erkende archeoloog type 1, blijven beschikken over minstens één erkende archeoloog type 1 die beschikt over een opgravingservaring van minstens drie jaar gedurende de afgelopen tien jaar.
```

### flemish-heritage-government-decree-2014 p-7f4cfcc383b2342bb9264844 (context by lk-081e43a9-24b2-4594-a56d-278b52ddb770)

```text
Een erkende archeoloog type 1 kan het agentschap schriftelijk verzoeken om zijn erkenning aan te passen naar een aanduiding als erkende archeoloog type 2. Het agentschap bevestigt deze wijziging schriftelijk aan de erkende archeoloog binnen een termijn van dertig dagen, die ingaat op de dag na de ontvangst van het verzoek. De erkende archeoloog kan vanaf de dag van de kennisgeving van de schriftelijke bevestiging alleen nog de activiteiten uitvoeren van een erkende archeoloog type 2.
```

### flemish-heritage-government-decree-2014 p-76d8e5f52cd7e40f1a590c74 (context by lk-081e43a9-24b2-4594-a56d-278b52ddb770)

```text
Het agentschap bezorgt de aanvrager schriftelijk en binnen een termijn van vijftien dagen, die ingaat op de dag na de ontvangst van de aanvraag, een ontvankelijkheidsbewijs of deelt mee dat de aanvraag onvolledig is en met welke stukken de aanvraag moet worden aangevuld. De aanvrager bezorgt binnen een termijn van vijftien dagen, die ingaat op de dag na de kennisgeving van het verzoek tot aanvulling de aanvullende stukken aan het agentschap, waarna het dossier al dan niet ontvankelijk wordt verklaard.
Het agentschap onderzoekt de ontvankelijke aanvraag en beslist binnen een termijn van zestig dagen, die ingaat op de dag na de ontvangst van de aanvraag, over de aanvraag tot aanduiding als erkende archeoloog. Deze termijn kan met dertig dagen worden verlengd als het agentschap het nodig acht het advies van de Commissie in te winnen. Deze verlenging moet binnen de eerste termijn van zestig dagen, schriftelijk aan de aanvrager worden gemeld.
Het agentschap deelt zijn beslissing binnen een termijn van dertig dagen, die ingaat op de dag na de beslissing, schriftelijk mee aan de aanvrager. Het agentschap bezorgt tegelijk met de beslissing tot aanduiding als erkende archeoloog een legitimatiebewijs van erkende archeoloog. Als de aanvrager na het verstrijken van deze termijn geen beslissing van het agentschap heeft ontvangen, wordt de aanvraag tot aanduiding als erkende archeoloog geacht geweigerd te zijn.
```

### flemish-heritage-government-decree-2014 p-6990ad8c09d6ebb73e2b4ff1 (context by lk-0b160003-a110-4e16-8016-00000000d22d)

```text
§2. De toezichthouders, vermeld in artikel 8, §2, eerste lid, 3° en 4°, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, zijn alleen bevoegd voor het grondgebied van de gemeente waarvoor ze zijn aangewezen.
```

### flemish-heritage-government-decree-2014 p-25754708c1ca94c44241bdb1 (cited by lk-0b160003-a110-4e16-8016-00000000d22d)

```text
§3. Met uitzondering van de inspecteurs Onroerend Erfgoed en de toezichthouders, vermeld in artikel 8, §2, eerste lid, 5°, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, verkrijgen toezichthouders, bevoegd voor de handhaving van het Onroerenderfgoeddecreet van 12 juli 2013, de hoedanigheid van officier van gerechtelijke politie - hulpofficier van de procureur des Konings, als ze daarvoor worden aangewezen door de Vlaamse minister, bevoegd voor justitie en handhaving, op voordracht van de entiteit of instantie die hen als toezichthouder heeft aangesteld.
Toezichthouders, bevoegd voor de handhaving van het Onroerenderfgoeddecreet van 12 juli 2013, verkrijgen de hoedanigheid van toezichthouder als vermeld in artikel 22, §1, eerste lid, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, als ze daarvoor worden aangewezen door de Vlaamse minister, bevoegd voor justitie en handhaving, op voordracht van de entiteit of instantie die hen als toezichthouder heeft aangesteld.
Toezichthouders als vermeld in paragraaf 1, eerste lid verkrijgen voor de handhaving van het Onroerenderfgoeddecreet van 12 juli 2013 de hoedanigheid van toezichthouder als vermeld in artikel 87, §1, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, als ze daarvoor worden aangewezen door de leidend ambtenaar van het agentschap, op voordracht van de entiteit of instantie die hen als toezichthouder heeft aangesteld.
```

### flemish-heritage-government-decree-2014 p-41d72102ebe98881f530324e (context by lk-0b160003-a110-4e16-8016-00000000d22d, lk-0b160003-a110-4e16-8016-00000000d2f2)

```text
De minister, of de gemachtigde van de minister, wijst de personeelsleden van het agentschap aan die optreden als beboetingsinstantie.
```

### flemish-heritage-government-decree-2014 p-7a80d31e2c7b461020f7ecfe (context by lk-0b160003-a110-4e16-8016-00000000d22d)

```text
De leidend ambtenaar van het agentschap wijst de inspecteurs Onroerend Erfgoed aan onder de personeelsleden van het agentschap, met inbegrip van de personeelsleden van de Vlaamse overheid die ter beschikking zijn gesteld van het agentschap.
De inspecteurs Onroerend Erfgoed beschikken over de bevoegdheden, vermeld in artikel 87 en 88 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023.
```

### flemish-heritage-government-decree-2014 p-67eb5edc2721608cb23815f4 (cited by lk-0b160003-a110-4e16-8016-00000000d22d)

```text
§1. De leidend ambtenaar van het agentschap kan personeelsleden van het agentschap aanstellen als toezichthouders als vermeld in artikel 8, §2, eerste lid, 1°, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, bevoegd voor de handhaving van het Onroerenderfgoeddecreet van 12 juli 2013.
Daarnaast kunnen de personen vermeld in artikel 8, §2, eerste lid, 3°, 4° en 5°, van het voormelde decreet worden aangewezen als toezichthouder, bevoegd voor de handhaving van het Onroerenderfgoeddecreet van 12 juli 2013, voor zover ze voldoen aan de op hen toepasselijke opleidingsvereisten vermeld in artikel 12.4.1. van dit besluit.
```

### flemish-enforcement-framework-decree-2023-codex p-4800bffcfa0f39486cd22a5d (context by lk-0b160003-a110-4e16-8016-00000000d22d)

```text
Toezichthouders kunnen verdachten en getuigen van misdrijven en inbreuken verhoren. Onverminderd het tweede lid, wordt het verhoor afgenomen volgens de regels die gelden in strafzaken.
Het verhoor, vermeld in het eerste lid, kan worden afgenomen door middel van een videoconferentie in plaats van door verschijning in de persoon, wanneer voldaan is aan de volgende voorwaarden:
1° zowel de toezichthouder die het verhoor afneemt, de persoon die wordt verhoord als de advocaat die hem desgevallend tijdens het verhoor bijstaat bevestigen hun akkoord met het verhoor via een videoconferentie en de opname ervan;
2° de videoconferentie en de opname ervan gebeurt via een platform dat voorziet in de vereiste technische en organisatorische beveiliging;
3° de toezichthouder stelt van het verhoor een proces-verbaal op waarin hij de belangrijkste elementen van het onderhoud vermeldt;
4° de opname wordt bewaard in het digitaal klassement, vermeld in artikel 4 van dit decreet, en is in het digitaal klassement raadpleegbaar onder dezelfde voorwaarden als het proces-verbaal, vermeld in punt 3°, waarvan het geacht wordt deel van uit te maken.
```

### flemish-enforcement-framework-decree-2023-codex p-81342879e078b8137a15584a (cited by lk-0b160003-a110-4e16-8016-00000000d22d)

```text
§1. Op uitdrukkelijk en gemotiveerd verzoek van de toezichthouder die de Vlaamse Regering daarvoor aanwijst, kan de politierechter een visitatie toestaan, die het mogelijk maakt om zich met behulp van de politiediensten en zo nodig met braak toegang te verschaffen tot de plaatsen, vermeld in artikel 18 van dit decreet, en bewijzen in zekerheid te stellen als vermeld in artikel 17 van dit decreet. Artikel 44 van de wet op het politieambt van 5 augustus 1992 is van toepassing.
De politierechter motiveert de machtiging, vermeld in het eerste lid, en vermeldt minstens al de volgende elementen:
1° de te bezoeken plaats;
2° het onderzoek waarin de visitatie kadert;
3° de toezichthouders die de machtiging kunnen gebruiken;
4° de geldigheidsduur van de machtiging, die niet langer mag zijn dan één maand.
De politierechter verleent alleen een machtiging als vermeld in het eerste lid, als al de volgende voorwaarden zijn vervuld:
1° er zijn voldoende aanwijzingen dat op de te doorzoeken plaats bewijselementen kunnen worden aangetroffen van een misdrijf of een inbreuk die binnen de opsporingsbevoegdheid valt van de toezichthouder die om de machtiging verzoekt;
2° de visitatie is noodzakelijk om het bewijs te leveren van het misdrijf of de inbreuk;
3° de visitatie is proportioneel in het licht van de ernst van het misdrijf of de inbreuk;
4° de maximale bestuurlijke geldboete waarmee de inbreuk of het misdrijf kan worden gesanctioneerd, is hoger dan 5000 euro.
```

### flemish-enforcement-framework-decree-2023-codex p-4293a9e3aeb07f72be7cf8c0 (context by lk-0b160003-a110-4e16-8016-00000000d22d)

```text
§2. De toezichthouder toont onmiddellijk de machtiging die voor de visitatie verleend is.
De visitatie mag alleen plaatsvinden tussen 5 en 21 uur, tenzij de rechter op gemotiveerd verzoek van de toezichthouder, vermeld in paragraaf 1, de visitatie ook buiten die uren heeft toegestaan.
Het doorzoeken van de plaats, met inbegrip van de daar aanwezige informaticasystemen, is alleen toegelaten als de machtiging daarin uitdrukkelijk voorziet, met specifieke aanduiding van de bewijselementen waarnaar gezocht mag worden.
Op het doorzoeken van informaticasystemen zijn de in artikel 19 gestelde voorwaarden van toepassing.
Naar aanleiding van de visitatie wordt een volledige lijst van alle opsporingshandelingen die tijdens de visitatie zijn gesteld, in het proces-verbaal of verslag van vaststelling opgenomen dat naar aanleiding daarvan wordt opgesteld.
```

### flemish-heritage-government-decree-2014 p-d98ebb007273675add6b76fb (cited by lk-0b160003-a110-4e16-8016-00000000d2f2)

```text
§1. Binnen de grenzen van hun bevoegdheid als herstelinstantie kunnen ook de burgemeester of zijn plaatsvervanger herstelschikkingen sluiten. Artikel 62, §1, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 is van overeenkomstige toepassing.
```

### flemish-heritage-government-decree-2014 p-cba319dad494228b7a3cbef5 (cited by lk-0b160003-a110-4e16-8016-00000000d2f2)

```text
§2. Herstelschikkingen worden bekrachtigd door de leidend ambtenaar van het agentschap of zijn gemachtigde, of, wanneer de financiële tegenwaarde van de publieke schade die feitelijk onhersteld blijft een begroot bedrag van meer dan 500.000 EURO overstijgt, de minister.
```

### flemish-heritage-government-decree-2014 p-798e391529c6e653609bad7b (context by lk-0b160003-a110-4e16-8016-00000000d2f2)

```text
§1. De overtreder kan tegen een bestuurlijke herstelbeslissing waarin hem een publieke herstelmaatregel of inperkende maatregel wordt opgelegd, beroep aantekenen bij de minister als vermeld in artikel 98 van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023. Het beroep heeft geen schorsend karakter.
Het beroep, vermeld in het eerste lid, wordt binnen een vervaltermijn van twintig dagen vanaf de kennisgeving van de bestuurlijke herstelbeslissing ingediend via het maatregelenregister of met een beveiligde zending die gericht is aan de minister. Als de beroepsindiener gehoord wil worden, meldt die dat in het beroepschrift.
Het beroepschrift voldoet op straffe van onontvankelijkheid aan de volgende voorwaarden:
1° het bevat de voor- en achternaam en de woonplaats van de beroepsindiener of de maatschappelijke benaming en de zetel van de beroepsindiener. Als woonplaatskeuze bij de raadsman van de beroepsindiener wordt gedaan, wordt dat in het beroepschrift aangegeven;
2° de beroepsindiener of de raadsman van de beroepsindiener heeft het beroep ondertekend. Een schriftelijke machtiging wordt bijgevoegd, tenzij de raadsman ingeschreven is als advocaat of advocaat-stagiair;
3° het vermeldt het voorwerp van het beroep, met een omschrijving van de ingeroepen argumenten;
4° het bevat een kopie van de bestreden beslissing.
Als het beroep, vermeld in het eerste lid, wordt ingediend via het maatregelenregister, is de voorwaarde, vermeld in het derde lid, 4°, niet van toepassing.
Overtuigingsstukken die al in het hersteldossier zijn opgenomen, hoeven niet gevoegd te worden bij het beroepschrift, vermeld in het tweede lid. Het beroepschrift bevat in voorkomend geval een inventaris van de overtuigingsstukken.
Wanneer het beroepschrift niet voldoet aan de voorwaarden uit het derde lid, vraagt de minister met een beveiligde zending aan de beroepsindiener om het beroepschrift te regulariseren. De regularisatie gebeurt via het maatregelenregister of met een beveiligde zending binnen een termijn van 7 dagen na de kennisgeving van het regularisatieverzoek.
```

### flemish-enforcement-framework-decree-2023 p-cf61e08737ea5f6689dd2cbe (context by lk-0b160003-a110-4e16-8016-00000000d2f2)

```text
Art. 61. In de herstelschikking kan de herstelinstantie al de volgende beslissingen nemen:
1° feitelijk herstel toestaan door het realiseren van een met de referentietoestand gelijkwaardige toestand, die aangepast is aan het project dat de personen, vermeld in artikel 60, eerste lid, 2°, willen realiseren;
2° een korting van maximaal 50% toestaan op het herstel bij financieel equivalent dat conform artikel 48 is verschuldigd;
3° bepalen dat premies, subsidies en andere vormen van steun die aan partijen bij de herstelschikking, andere dan overtreders, worden uitgekeerd voor werken en diensten die binnen de herstelplicht vallen, ten dele niet zullen worden teruggevorderd van de overtreders, met een maximum van 50%;
4° bepalen dat de overtreder voor de uitvoering van werken en diensten die binnen zijn herstelplicht vallen, toch deels in aanmerking kan komen voor premies, subsidies en andere vormen van steun die conform de normale regels te verkrijgen zijn, met een maximum van 50%;
5° toestaan dat in een andere zekerheidsstelling wordt voorzien dan de wettelijke hypotheek, vermeld in artikel 71, § 3;
6° de herstelplicht verdelen onder de personen met wie de herstelschikking wordt gesloten, of sommige personen daarvan vrijstellen.
De voordelen, vermeld in het eerste lid, 2° tot en met 6°, gelden alleen voor de personen die tot de herstelschikking zijn toegetreden.
```

### flemish-enforcement-framework-decree-2023 p-02aec9e7e2ea257c2fdd7422 (cited by lk-0b160003-a110-4e16-8016-00000000d2f2)

```text
Art. 62. § 1. De herstelschikkingen die gesloten zijn met herstelinstanties die tot de Vlaamse overheid behoren, hebben pas rechtsgevolgen:
1° nadat ze zijn bekrachtigd door het personeelslid of de instantie van de Vlaamse overheid die de Vlaamse Regering aanwijst;
2° nadat ze zijn opgenomen in een akte die voldoet aan de vereisten van de wet van 25 Ventôse jaar XI op het notarisambt, en op dezelfde wijze uitvoerbaar is. De voormelde akte kan pas worden verleden als de instrumenterende ambtenaar daarvoor de toestemming heeft verkregen van het personeelslid of de instantie, vermeld in punt 1°.
Als de herstelschikking voorziet in de voordelen, vermeld in artikel 61, eerste lid, 3° en 4°, verzoekt het personeelslid of de instantie, vermeld in het eerste lid, 1°, de leidend ambtenaar van de entiteit die instaat voor de uitbetaling van de premie of subsidie om goedkeuring.
Deze paragraaf is niet van toepassing als de herstelschikking wordt gesloten met een lid van de Vlaamse Regering die optreedt in de hoedanigheid van bevoegde herstelinstantie.
§ 2. De Vlaamse Regering kan onder voorwaarden die ze bepaalt, aan herstelinstanties die niet tot de Vlaamse overheid behoren, de bevoegdheid verlenen om herstelschikkingen te sluiten als vermeld in paragraaf 1.
§ 3. De kosten voor de opmaak, registratie en overschrijving van de authentieke akte of bekrachtigde herstelschikking vallen ten laste van de personen met wie de herstelschikking is aangegaan.
Het herstel dat in de herstelschikking is afgesproken, is hoofdelijk uit te voeren door de personen met wie de herstelschikking wordt aangegaan, behoudens andersluidende afspraken met toepassing van artikel 61, eerste lid, 6°.
HOOFDSTUK 5. - Beveiliging
Afdeling 1. - Algemene bepalingen
```

### flemish-enforcement-framework-decree-2023 p-ac48b72c1e4f465ab5f1dd4d (context by lk-0b160003-a110-4e16-8016-00000000d2f2)

```text
Art. 63. § 1. Voor de volgende doeleinden kunnen toezichthouders en herstelinstanties beveiligingsmaatregelen opleggen aan rechtsonderhorigen:
1° misdrijven of inbreuken of het voortzetten ervan voorkomen;
2° normschendingen voorkomen die publieke verliezen veroorzaken of dreigen te veroorzaken;
3° de verdere toename van publieke verliezen vertragen of uitsluiten.
§ 2. Beveiligingsmaatregelen kunnen strekken tot:
1° de uitvoering of de staking van handelingen;
2° het verbod om toegang te nemen tot welbepaalde onroerende goederen;
3° het verbod op of beperkingen aan het gebruik van roerende en onroerende goederen;
4° de volledige of gedeeltelijke sluiting van bedrijven, inrichtingen en instellingen;
5° het meenemen, bewaren of verwijderen van daarvoor vatbare zaken, met inbegrip van afvalstoffen en planten;
6° het elders onderbrengen of euthanaseren van dieren;
7° het ter plaatse of elders vernietigen van zaken waarvan het bezit of het gebruik verboden is;
8° het ter plaatse of elders vernietigen van voor verrotting of bederf vatbaar organisch materiaal, met inbegrip van dode dieren;
9° het ter plaatse vrijlaten van illegaal gehouden inheemse beschermde diersoorten in goede conditie.
§ 3. Een beveiligingsmaatregel is evenredig met de ernst van de misdrijven, inbreuken, normschendingen en publieke verliezen die ze beoogt te voorkomen of uit te sluiten. Een beveiligingsmaatregel mag geen onevenredige schade toebrengen aan de belangen van de overtreder of derden.
Voor de Vlaamse regelgeving die ze aanwijst, kan de Vlaamse Regering:
1° het opleggen van beveiligingsmaatregelen beperken;
2° een maximale geldigheidsduur van een beveiligingsmaatregel opleggen;
3° een beveiligingsmaatregel verbinden aan bijkomende voorwaarden;
4° een beveiligingsmaatregel voorbehouden voor herstelinstanties;
```

### flemish-heritage-decree-2013 p-8adbc43841ce8955c9f547bb (context by lk-4dcaf8f3-00f4-4a9d-a577-6c301d05ef60)

```text
De personen die vóór de datum van de inwerkingtreding van artikel 90 van het decreet van 26 april 2024 tot wijziging van diverse decreten, wat betreft de implementatie van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 zijn aangesteld als inspecteurs Onroerend Erfgoed, behouden deze hoedanigheid zolang ze voldoen aan de voorwaarden om in die functie te worden aangesteld, en dit voor de lopende duurtijd van hun aanstelling tot aan de opheffing ervan.
De personeelsleden van het agentschap die voor de datum van inwerkingtre-ding van artikel 90 van het decreet van [...] tot wijziging van diverse decreten, wat betreft de implementatie van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, bevoegd waren voor het geven van raadgevingen, verkrijgen van rechtswege de hoedanigheid van toezichthouder, niet zijnde agent van gerechtelij-ke politie, zolang zij voldoen aan de voorwaarden van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023 om in die functie te worden aangesteld en voor de lopende duurtijd van hun aanstelling tot aan de opheffing ervan.
```

### flemish-heritage-decree-2013 p-dc1d6867b9b90ea6cfc3be94 (cited by lk-4dcaf8f3-00f4-4a9d-a577-6c301d05ef60)

```text
§1. Bepaalde handelingen aan of in werelderfgoederen of onroerende goederen geheel of gedeeltelijk in de bufferzone ervan waarvoor geen omgevingsvergunning is vereist, kunnen niet worden aangevat zonder een voorafgaande toelating van het college van burgemeester en schepenen van de gemeente waar het werelderfgoed of het onroerend goed in de bufferzone ervan ligt tenzij zij zijn vrijgesteld in een beheersplan dat overeenkomstig artikel 8.1.1 is goedgekeurd.
Het college van burgemeester en schepenen gaat in voorkomend geval na of de aangevraagde handelingen rekening houden met de uitzonderlijke universele waarde van het werelderfgoed in kwestie.
De Vlaamse Regering bepaalt de toelatingsplichtige handelingen en de nadere regels voor het aanvragen en afleveren van de toelating.
```

### flemish-heritage-decree-2013 p-210c28dc13f3e14060729692 (context by lk-4dcaf8f3-00f4-4a9d-a577-6c301d05ef60)

```text
§2. Als voor de in paragraaf 1 vermelde toelatingsplichtige handelingen aan of in werelderfgoederen of onroerende goederen in de bufferzone ervan ook een omgevingsvergunning, een vergunning, een toelating, een machtiging, een ontheffing of een afwijking is vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, gaat de vergunningverlenende overheid na of de aangevraagde handelingen rekening houden met de uitzonderlijke universele waarde van het werelderfgoed in kwestie.
De Vlaamse Regering kan de nadere regels over de betrokkenheid van de gemeente als die niet de vergunningverlenende overheid, vermeld in het eerste lid, is, bepalen.
```

### flemish-heritage-decree-2013 p-534690cbc1db38baae4e9d1a (cited by lk-4dcaf8f3-00f4-4a9d-a577-6c301d05ef60)

```text
§3. Als voor handelingen aan of in werelderfgoederen of onroerende goederen in de bufferzone ervan ook een toelatings- of meldingsplicht als vermeld in artikel 6.4.4, §1, of een adviesplicht als vermeld in artikel 6.4.4, §2 en §3, geldt omwille van een bescherming als monument, cultuurhistorisch landschap, archeologische site of stads- en dorpsgezicht, gelden voor wat betreft de afbakening van het beschermde goed voor die handelingen alleen de toelatings- of meldingsplichten of de adviesplicht die voortvloeien uit de bescherming.
Als voor de in paragraaf 1 vermelde toelatingsplichtige handelingen aan of in werelderfgoederen of onroerende goederen in de bufferzone ervan die niet beschermd zijn, ook een toelatingsplicht als vermeld in artikel 4.1.1, derde lid, geldt omwille van een opname van het goed in een vastgestelde inventaris, gelden voor wat betreft de afbakening van het vastgestelde goed voor die handelingen alleen de toelatingsplichten die voortvloeien uit de vaststelling.
```

### flemish-heritage-decree-2013 p-7e283504d6da9fccb48f70a7 (context by lk-4dcaf8f3-00f4-4a9d-a577-6c301d05ef60)

```text
De Vlaamse Regering kan binnen de perken van de daartoe op de begroting van de Vlaamse Gemeenschap beschikbare kredieten :
1° subsidies toekennen aan erkende onroerenderfgoedgemeenten, erkende intergemeentelijke onroerenderfgoeddiensten, erkende onroerenderfgoeddepots en andere actoren die bijdragen aan het onroerenderfgoedbeleid;
2° beheersovereenkomsten sluiten met de zakelijkrechthouder of de beheerder van een archeologische site, monument, een of meer percelen in een cultuurhistorisch landschap, stads- of dorpsgezicht of erfgoedlandschap en in het kader van de beheersovereenkomst subsidies toekennen;
3° projectsubsidies toekennen.
De Vlaamse Regering bepaalt de nadere regels daarvoor.
```

### flemish-heritage-decree-2013 p-096b4426d63c78a1329f4601 (context by lk-4dcaf8f3-00f4-4a9d-a577-6c301d05ef60)

```text
29° inspecteur Onroerend Erfgoed: de personeelsleden, vermeld in artikel 11.1.2;
30° intergemeentelijke onroerenderfgoeddienst : een intergemeentelijke dienst die ter uitvoering van dit decreet met betrekking tot het onroerend erfgoed beleidsuitvoerende taken opneemt;
31° inventaris : een oplijsting van onroerende goederen en gehelen van onroerende goederen met erfgoedwaarde;
31° /1 ...;
32° kleine landschapselementen : lijn- of puntvormige elementen, met inbegrip van de bijbehorende vegetaties, waarvan het uitzicht, de structuur of de aard al dan niet het resultaat zijn van menselijk handelen en die deel uitmaken van het landschap zoals bermen, bomen, bronnen, dijken, grachten, houtkanten, hagen, holle wegen, hoogstamboomgaarden, perceelsrandbegroeiingen, sloten, struwelen, poelen, veedrinkputten en waterlopen;
33° landschap : een deel van het grondgebied, zoals dat door de menselijke bevolking wordt waargenomen en waarvan het karakter bepaald wordt door natuurlijke of menselijke factoren en de wisselwerking daartussen;
34° landschapsatlas: de inventaris van de landschappelijke gehelen met erfgoedwaarde;
35° ...;
36° lijninfrastructuur en haar aanhorigheden : het geheel van infrastructuur en haar omgeving bedoeld voor verkeer en vervoer van mensen, zaken en goederen en berichten. De lijninfrastructuur omvat autowegen, waterwegen en waterlopen, spoorwegen, luchthavens, havens, pijpleidingen, elektriciteitsleidingen, infrastructuur ten behoeve van telecommunicatie, leidingen voor het vervoer en de verdeling van aardgas, drinkwater en brandstoffen en leidingen voor het verzamelen en vervoeren van afval- en hemelwater. Onder aanhorigheden worden alle uitrusting, voorzieningen en infrastructuur verstaan die nodig of nuttig zijn voor het beheer en de exploitatie van de lijninfrastructuur;
37° metaaldetectorist : een natuurlijke persoon of rechtspersoon die met behulp van een metaaldetector archeologische artefacten of archeologische sites opspoort;
38° monument : een onroerend goed, werk van de mens of van de natuur of van beide samen, met inbegrip van de cultuurgoederen die er integrerend deel van uitmaken, inzonderheid de bijhorende uitrusting en de decoratieve elementen van algemeen belang wegens de erfgoedwaarde(n);
38° /1 monument, bestemd voor een erkende eredienst: de gebouwen vermeld in artikel 4, 81, 117, 153, 189 en 232 van het decreet van 7 mei 2004 betreffende de materiële organisatie en werking van de erkende erediensten, voor zover ze bestemd zijn voor de eredienst en ook als dusdanig worden gebruikt;
39° onroerend erfgoed : het geheel van archeologische sites, monumenten, cultuurhistorische landschappen en stads- en dorpsgezichten;
40° onroerenderfgoeddepot : een bewaarplaats met een onderzoeksruimte waar in gecontroleerde omstandigheden archeologische ensembles, archeologische artefacten of onderdelen van beschermd erfgoed, afkomstig uit het Vlaamse Gewest, worden bewaard en beheerd;
41° onroerenderfgoedgemeente : een gemeente die ter uitvoering van dit decreet met betrekking tot het onroerend erfgoed beleidsuitvoerende taken opneemt;
42° onroerenderfgoedondernemer : een natuurlijke persoon of rechtspersoon die een of meer disciplines uitoefent in of diensten levert aan de onroerenderfgoedsector;
43° overgangszone : een begrensde grondoppervlakte die de erfgoedwaarde van een archeologische site, monument, cultuurhistorisch landschap of stads- en dorpsgezicht ondersteunt;
44° SARO : de strategische adviesraad opgericht bij het decreet van 10 maart 2006 houdende de oprichting van de Strategische Adviesraad Ruimtelijke Ordening - Onroerend Erfgoed;
45° stads- of dorpsgezicht : een geheel van een of meer monumenten of onroerende goederen met omgevende bestanddelen zoals beplantingen, omheiningen, waterlopen, bruggen, wegen, straten en pleinen, van algemeen belang wegens de erfgoedwaarde;
46° VCRO : Vlaamse Codex Ruimtelijke Ordening;
```

### flemish-heritage-decree-2013 p-4c0c03d4edc3b3291524088a (cited by lk-4dcaf8f3-00f4-4a9d-a577-6c301d05ef60)

```text
46°/1 werelderfgoed: een onroerend goed dat is ingeschreven op de Lijst van het Werelderfgoed, conform artikel 11 van de overeenkomst inzake de bescherming van het cultureel en natuurlijk erfgoed van de wereld, opgemaakt in Parijs op 16 november 1972;
47° zakelijkrechthouder : de eigenaar, blote eigenaar, erfpachthouder, opstalhouder of leasinggever.
```

### flemish-heritage-decree-2013 p-dd1e8ee285a00447388ea706 (context by lk-4dcaf8f3-00f4-4a9d-a577-6c301d05ef60)

```text
...
```

### flemish-heritage-decree-2013 p-195bf4a666d85a9101e82877 (cited by lk-4dcaf8f3-00f4-4a9d-a577-6c301d05ef60, lk-85ce3acf-8760-4d5f-b1f7-de4657d2e271)

```text
In dit decreet wordt verstaan onder :
1° administratieve overheid : de federale overheidsbedrijven, het Vlaamse Gewest, de openbare instellingen die ervan afhangen, de publiekrechtelijke en privaatrechtelijke instellingen die belast zijn met taken van openbaar nut en de andere besturen die onderworpen zijn aan het administratief toezicht van het Vlaamse Gewest;
2° agentschap : de entiteit die door de Vlaamse Regering belast is met de beleidsvoorbereiding, de beleidsuitvoering, de beleidsmonitoring en de beleidsevaluatie inzake onroerend erfgoed;
3° ...;
4° archeologie : het bestuderen van overblijfselen en voorwerpen of een ander spoor van menselijk bestaan in het verleden, alsook de bestaansomgeving van de mens, waarvan het behoud en de bestudering bijdragen tot het reconstrueren van de bestaansgeschiedenis van de mensheid en haar relatie tot de natuurlijke omgeving en ten aanzien waarvan opgravingen, ontdekkingen en andere methoden van onderzoek betreffende de mensheid en haar omgeving betekenisvolle bronnen van informatie zijn;
5° archeologisch artefact : een roerend goed dat van algemeen belang is wegens de archeologische erfgoedwaarde;
6° archeologisch ensemble : het geheel van archeologische artefacten en onderzoeksdocumenten afkomstig van een archeologisch onderzoek;
7° archeologisch onderzoek : het gebruik van technieken en methoden waarmee archeologische sites, archeologische zones of delen ervan worden opgespoord en onderzocht met inbegrip van archeologisch vooronderzoek en archeologische opgravingen;
8° archeologisch vooronderzoek : het gebruik van wetenschappelijke methoden en technieken waarmee doelbewust archeologische artefacten en archeologische sites worden opgespoord en gewaardeerd zonder de erfgoedwaarden in situ wezenlijk aan te tasten, te onderscheiden in archeologisch vooronderzoek met ingreep in de bodem met mogelijks enig effect op de erfgoedwaarden in situ zoals de aanleg van proefsleuven, proefputten, vlakken of andere intrusieve methoden met grondverzet en archeologisch vooronderzoek zonder ingreep in de bodem zonder aanwending van grondwerkzaamheden of activiteiten die enig effect hebben op de erfgoedwaarden in situ. Voorbeelden van archeologisch vooronderzoek zonder ingreep in de bodem zijn veldprospectie, luchtfotografische prospectie, geofysische prospectie en archivalisch onderzoek;
9° archeologische opgraving : het gebruik van wetenschappelijke methoden en technieken waarmee doelbewust de ondergrondse, aan de oppervlakte of onder water aanwezige archeologische artefacten en archeologische sites worden opgespoord, vrijgelegd en door opgraving worden onderzocht en waarbij de archeologische artefacten en onderzoeksdocumenten archeologische ensembles vormen;
10° archeologische site : een onroerend goed dat ondergronds, aan de oppervlakte of onder water aanwezig is, met inbegrip van de archeologische artefacten die er integrerend deel van uitmaken, van algemeen belang wegens de archeologische erfgoedwaarde;
11° archeologische zone : zone waar op basis van waarnemingen en wetenschappelijke argumenten onderbouwd kan worden dat ze met hoge waarschijnlijkheid archeologische waarde heeft;
12° archeoloog : een natuurlijke persoon of rechtspersoon die archeologisch vooronderzoek of archeologische opgravingen uitvoert;
13° beheer : het geheel van maatregelen, werkzaamheden en handelingen die erop gericht zijn de erfgoedwaarden van een onroerend goed in stand te houden of te herstellen;
14° beschermd cultuurhistorisch landschap : een cultuurhistorisch landschap dat voorlopig of definitief beschermd is overeenkomstig hoofdstuk 6;
15° beschermd goed : een beschermde archeologische site, een beschermd monument, een beschermd cultuurhistorisch landschap of een beschermd stads- of dorpsgezicht;
16° beschermd monument : een monument dat voorlopig of definitief beschermd is overeenkomstig hoofdstuk 6;
17° beschermd stads- of dorpsgezicht : een stads- of dorpsgezicht dat voorlopig of definitief beschermd is overeenkomstig hoofdstuk 6;
18° beschermde archeologische site : een archeologische site die voorlopig of definitief beschermd is overeenkomstig hoofdstuk 6;
19° ...;
```

### flemish-heritage-decree-2013 p-77efab05f3a9ad6abad53142 (cited by lk-4dcaf8f3-00f4-4a9d-a577-6c301d05ef60, lk-85ce3acf-8760-4d5f-b1f7-de4657d2e271)

```text
20° beveiligde zending : een van de volgende betekeningswijzen :
a) een aangetekende brief;
b) een afgifte tegen ontvangstbewijs;
c) elke andere door de Vlaamse Regering toegelaten betekeningswijze, waarbij de datum van kennisgeving met zekerheid kan worden vastgesteld;
20°/1 bufferzone: de zone, vastgelegd door het werelderfgoedcomité, rond of naast het werelderfgoed;
21° code van goede praktijk : geschreven en publiek toegankelijke regels met betrekking tot de uitvoering van en de rapportering over archeologisch vooronderzoek en archeologische opgravingen en met betrekking tot het gebruik van detectoren en de bij de betrokken beroepscategorieën algemeen aanvaarde regels van goed vakmanschap;
21° /1 cultuurgoederen: roerende goederen die omwille van hun erfgoedwaarde van algemeen belang zijn, waarvan het samen voorkomen met het gebouw een bijzondere waarde heeft en die ofwel ontworpen zijn voor of vervaardigd met het beschermd goed ofwel gerelateerd zijn aan de functie van het beschermd goed en waarvoor historische verbondenheid met het beschermd goed aangetoond kan worden. Voor beschermde onroerende goederen in eigendom van privépersonen of -rechtspersonen moeten de cultuurgoederen opgenomen zijn in een beschermingsbesluit of een goedgekeurd beheersplan, of er moet voorheen voor het beheer ervan een premie verleend zijn, opdat ze als cultuurgoederen beschouwd kunnen worden;
21°/2 cultuurhistorische landschapszorg: het stimuleren van het behoud, het herstel en de ontwikkeling van cultuurhistorische, fysisch-geografische en esthetische landschapswaarden en van typische landschapskenmerken waaronder kleine landschapselementen;
22° cultuurhistorisch landschap : een begrensde grondoppervlakte met een geringe dichtheid van bebouwing en een onderlinge samenhang waarvan de verschijningsvorm en de samenhang het resultaat zijn van natuurlijke processen en van maatschappelijke ontwikkelingen van algemeen belang wegens de erfgoedwaarde;
22° /1 datum van kennisgeving: tenzij een kennisgeving is gedaan met een beveiligde zending, worden ten aanzien van de geadresseerde de termijnen die beginnen te lopen vanaf een kennisgeving berekend:
a) als de kennisgeving is gedaan met een gewone brief: vanaf de derde werkdag die volgt op de dag waarop de brief aan de postdiensten overhandigd werd, tenzij de geadresseerde het tegendeel bewijst;
b) als de kennisgeving is gebeurd per e-mail: vanaf de datum van de verzending, tenzij de geadresseerde het tegendeel bewijst;
23° erfgoedelementen : de structurele en visuele componenten die de eigenheid van het onroerend erfgoed bepalen en die de waarden vormen die aan de grondslag liggen van een bescherming;
24° erfgoedkenmerk : typologie, stijl, cultuur, datering, materiaal, biologische soort, thema of ander kenmerk;
25° erfgoedlandschap : een gebied dat wegens de erfgoedwaarde overeenkomstig de geldende regelgeving opgenomen is in een ruimtelijk uitvoeringsplan op basis van een onroerenderfgoedrichtplan of vastgestelde inventaris;
26° erfgoedwaarde : de archeologische, architecturale, artistieke, culturele, esthetische, historische, industrieel-archeologische, technische waarde, ruimtelijk-structurerende, sociale, stedenbouwkundige, volkskundige of wetenschappelijke waarde waaraan onroerende goederen en de cultuurgoederen die er integrerend deel van uitmaken hun huidige of toekomstige maatschappelijke betekenis ontlenen;
27° gebruiker : de natuurlijke persoon of rechtspersoon die houder is van een zakelijk of persoonlijk recht, met uitsluiting van de eigenaar, blote eigenaar, erfpachthouder, opstalhouder of leasinggever;
27° /1 ...;
28° handelingen : werkzaamheden, wijzigingen of activiteiten met gevolgen voor erfgoedwaarden;
28° /1 ingreep in de bodem: elke wijziging van de eigenschappen van de ondergrond door de verwijdering of toevoeging van materie, de verhoging of verlaging van de grondwatertafel, of het samendrukken van de materialen waaruit de ondergrond bestaat. Voor de berekening van de totale oppervlakte van de ingreep in de bodem wordt rekening gehouden met de oppervlakte van de vergunningsplichtige werken of handelingen zoals opgenomen in de vergunningsaanvraag;
```

### flemish-heritage-decree-2013 p-2c18e5a136f8c1ae1f1cf73a (cited by lk-519ad82b-347a-4eb1-9c5e-e2c31aa89fa0)

```text
De erkende archeoloog aangesteld door de initiatiefnemer, meldt de aanvang van het archeologisch vooronderzoek met ingreep in de bodem, opgenomen in de archeologienota waarvan akte is genomen, aan het agentschap en in voorkomend geval aan de erkende onroerenderfgoedgemeente. De Vlaamse Regering kan de nadere regels daarvoor bepalen.
```

### flemish-heritage-decree-2013 p-5851df158ca50db84d3e2603 (cited by lk-519ad82b-347a-4eb1-9c5e-e2c31aa89fa0)

```text
Het archeologisch vooronderzoek met ingreep in de bodem moet worden uitgevoerd overeenkomstig de uitvoeringswijze in de archeologienota waarvan akte is genomen, de eventuele voorwaarden van het agentschap of de erkende onroerenderfgoedgemeente in de aktename en de code van goede praktijk.
```

### flemish-heritage-decree-2013 p-5f334df279dbd3f3f7469f33 (context by lk-519ad82b-347a-4eb1-9c5e-e2c31aa89fa0, lk-7999e7e1-9a5c-414c-a6d2-caf083e25c46)

```text
Na het beëindigen van het archeologisch vooronderzoek met ingreep in de bodem meldt de erkende archeoloog een nota aan het agentschap of in voorkomend geval aan de erkende onroerenderfgoedgemeente. Als de nota betrekking heeft op percelen die op het grondgebied van meerdere gemeenten liggen, meldt de erkende archeoloog de nota aan het agentschap.
Die nota bevat minstens de volgende gegevens:
1° de resultaten van het archeologisch vooronderzoek met ingreep in de bodem;
2° een gemotiveerd advies over het al dan niet moeten nemen van maatregelen met in voorkomend geval een programma hierover;
3° in voorkomend geval de noodzakelijke competenties die de uitvoerders van de voorgestelde maatregelen moeten bezitten;
4° in voorkomend geval een kostenraming en de geschatte duur van de voorgestelde maatregelen;
5° in voorkomend geval een gemotiveerd voorstel over het bewaren of deponeren van het archeologisch ensemble dat het resultaat is van het archeologisch vooronderzoek met ingreep in de bodem en de archeologische opgraving.
De nota kan:
1° voorzien in een fasering van de in voorkomend geval uit te voeren archeologische opgravingen;
2° voorzien dat delen van de kadastrale percelen waar de ingreep in de bodem is gepland van archeologische opgraving worden vrijgesteld.
De Vlaamse Regering kan de in de nota op te nemen gegevens nader omschrijven of uitbreiden.
```

### flemish-heritage-decree-2013 p-935a8ae7415825bc013c553e (cited by lk-519ad82b-347a-4eb1-9c5e-e2c31aa89fa0, lk-7d214b18-f2c3-4f7f-9f35-1dab2381c4ef)

```text
De archeologische opgraving, die beperkt is tot de zone die daadwerkelijk verstoord wordt door de geplande ingreep in de bodem, moet worden uitgevoerd overeenkomstig de voorwaarden van de aktename en de code van goede praktijk. Bij verkavelingsdossiers heeft de opgraving in voorkomend geval betrekking op de volledige zone die voor ontwikkeling in aanmerking komt en op het volledige projectgebied.
```

### flemish-heritage-decree-2013 p-b00934c8434ed57c31128115 (cited by lk-519ad82b-347a-4eb1-9c5e-e2c31aa89fa0, lk-7d214b18-f2c3-4f7f-9f35-1dab2381c4ef)

```text
In het geval dat er alleen een archeologisch vooronderzoek zonder ingreep in de bodem plaatsvond omdat een archeologisch vooronderzoek met ingreep in de bodem onmogelijk of juridisch, economisch of maatschappelijk onwenselijk was voorafgaand aan het aanvragen van de omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden, meldt de door de initiatiefnemer aangestelde erkende archeoloog een archeologienota aan het agentschap of in voorkomend geval aan de erkende onroerenderfgoedgemeente via het digitale platform dat het agentschap daarvoor beschikbaar stelt. Als de archeologienota betrekking heeft op percelen die op het grondgebied van meerdere gemeenten liggen, meldt de erkende archeoloog de archeologienota bij het agentschap.
Die archeologienota bevat minstens de volgende gegevens:
1° de naam en het adres van de initiatiefnemer;
2° het erkenningsnummer van de erkende archeoloog;
3° de woonplaats of maatschappelijke zetel van de erkende archeoloog;
4° de locatie van het archeologisch vooronderzoek met in voorkomend geval de kadastrale gegevens van de betrokken percelen;
5° de redenen en motivering waarom het vooronderzoek voor het indienen van de vergunning beperkt wordt tot een vooronderzoek zonder ingreep in de bodem;
6° de resultaten van het archeologisch vooronderzoek zonder ingreep in de bodem;
7° een plan waarop de betrokken percelen, de precieze plaats van het archeologisch vooronderzoek en de geplande werken nauwkeuring worden afgelijnd;
8° de voorgestelde uitvoeringswijze van het archeologisch vooronderzoek met ingreep in de bodem.
De Vlaamse Regering kan de in de archeologienota op te nemen gegevens nader omschrijven of uitbreiden.
```

### flemish-heritage-decree-2013 p-7eabe0505115ef06a717755c (cited by lk-519ad82b-347a-4eb1-9c5e-e2c31aa89fa0, lk-7d214b18-f2c3-4f7f-9f35-1dab2381c4ef)

```text
Het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente gaat na of de gemelde archeologienota in overeenstemming is met de code van goede praktijk, vermeld in artikel 5.3.1. In bevestigend geval neemt het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente akte van de melding. Als het voorgestelde programma van maatregelen in de gemelde archeologienota geen adequate omgang met het archeologisch erfgoed garandeert of geen nuttige kenniswinst oplevert, neemt het agentschap of de erkende onroerenderfgoedgemeente geen akte van de melding.
Het agentschap of, in voorkomend geval, de erkende onroerenderfgoedgemeente brengt de erkende archeoloog binnen een termijn van vijftien dagen die ingaat op de dag na de dag waarop de melding is ingediend, op de hoogte van de meldingsakte via het daarvoor voorziene digitale platform. De erkende archeoloog brengt de initiatiefnemer schriftelijk op de hoogte van de meldingsakte. Het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente kan in de meldingsakte voorwaarden opleggen. Als de termijn van vijftien dagen wordt overschreden, wordt het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente geacht akte te hebben genomen van de archeologienota. De Vlaamse Regering kan daarvoor de nadere regels bepalen.
Als het agentschap of de erkende onroerenderfgoedgemeente van de archeologienota akte neemt, er geen akte van neemt of er voorwaarden aan koppelt, kan de initiatiefnemer, de door de initiatiefnemer aangestelde erkende archeoloog of het agentschap een georganiseerd administratief beroep instellen bij de Vlaamse Regering. De Vlaamse Regering kan over het beroepschrift advies inwinnen bij de Vlaamse Commissie Onroerend Erfgoed. De Vlaamse Regering bepaalt de nadere regels daarvoor.
In voorkomend geval geldt de aktename als toelating voor de in de archeologienota omschreven archeologische opgraving in de mate dat de vergunde werken, vermeld in artikel 5.4.1 en 5.4.2, overeenstemmen met de werken zoals omschreven in de archeologienota waarvan akte is genomen. De Vlaamse Regering kan de nadere regels daarvoor bepalen.
De Vlaamse Regering bepaalt de nadere regels over het verspreiden van de informatie uit de archeologienota waarvan akte is genomen ten aanzien van alle belanghebbenden.
```

### flemish-heritage-decree-2013 p-4abf168ae89e753d7fb1aae8 (cited by lk-519ad82b-347a-4eb1-9c5e-e2c31aa89fa0, lk-7999e7e1-9a5c-414c-a6d2-caf083e25c46, lk-7d214b18-f2c3-4f7f-9f35-1dab2381c4ef)

```text
Het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente gaat na of de gemelde archeologienota in overeenstemming is met de code van goede praktijk, vermeld in artikel 5.3.1. In bevestigend geval neemt het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente akte van de melding. Als het voorgestelde programma van maatregelen in de gemelde archeologienota geen adequate omgang met het archeologisch erfgoed garandeert of geen nuttige kenniswinst oplevert, neemt het agentschap of de erkende onroerenderfgoedgemeente geen akte van de melding.
Het agentschap of, in voorkomend geval, de erkende onroerenderfgoedgemeente brengt de erkende archeoloog binnen een termijn van vijftien dagen, die ingaat op de dag na de dag waarop de melding is ingediend, op de hoogte van de meldingsakte via het daarvoor voorziene digitale platform. De erkende archeoloog brengt de initiatiefnemer schriftelijk op de hoogte van de meldingsakte. Het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente kan in de meldingsakte voorwaarden opleggen. Als de termijn van vijftien dagen wordt overschreden, wordt het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente geacht akte te hebben genomen van de archeologienota. De Vlaamse Regering kan daarvoor de nadere regels bepalen.
Als het agentschap of de erkende onroerenderfgoedgemeente van de archeologienota akte neemt, er geen akte van neemt of er voorwaarden aan koppelt, kan de initiatiefnemer, de door de initiatiefnemer aangestelde erkende archeoloog of het agentschap een georganiseerd administratief beroep instellen bij de Vlaamse Regering. De Vlaamse Regering kan over het beroepschrift advies inwinnen bij de Vlaamse Commissie Onroerend Erfgoed. De Vlaamse Regering bepaalt de nadere regels daarvoor.
In voorkomend geval geldt de aktename als toelating voor het archeologisch vooronderzoek met ingreep in de bodem. De Vlaamse Regering kan de nadere regels daarvoor bepalen.
```

### flemish-heritage-decree-2013 p-900af9c7c772191bdd534479 (cited by lk-519ad82b-347a-4eb1-9c5e-e2c31aa89fa0, lk-7999e7e1-9a5c-414c-a6d2-caf083e25c46)

```text
Het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente gaat na of de gemelde nota in overeenstemming is met de code van goede praktijk, vermeld in artikel 5.3.1. In bevestigend geval neemt het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente akte van de melding. Als het voorgestelde programma van maatregelen in de gemelde nota geen adequate omgang met het archeologisch erfgoed garandeert of geen nuttige kenniswinst oplevert, neemt het agentschap of de erkende onroerenderfgoedgemeente geen akte van de melding.
Het agentschap of, in voorkomend geval, de erkende onroerenderfgoedgemeente brengt de erkende archeoloog binnen een termijn van vijftien dagen, die ingaat op de dag na de dag waarop de melding is ingediend, op de hoogte van de meldingsakte via het daarvoor voorziene digitale platform. De erkende archeoloog brengt de initiatiefnemer schriftelijk op de hoogte van de meldingsakte. Het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente kan in de meldingsakte voorwaarden opleggen. Als de termijn van vijftien dagen wordt overschreden, wordt het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente geacht akte te hebben genomen van de archeologienota. De Vlaamse Regering kan daarvoor de nadere regels bepalen.
Als het agentschap of de erkende onroerenderfgoedgemeente van de nota akte neemt, er geen akte van neemt of er voorwaarden aan koppelt, kan de initiatiefnemer, de door de initiatiefnemer aangestelde erkende archeoloog of het agentschap een georganiseerd administratief beroep instellen bij de Vlaamse Regering. De Vlaamse Regering kan over het beroepschrift advies inwinnen bij de Vlaamse Commissie Onroerend Erfgoed. De Vlaamse Regering bepaalt de nadere regels daarvoor.
In voorkomend geval geldt de aktename als toelating voor de in de nota omschreven archeologische opgraving in de mate dat de vergunde werken, vermeld in artikel 5.4.3, overeenstemmen met de werken zoals omschreven in de nota waarvan akte is genomen. De Vlaamse Regering kan de nadere regels daarvoor bepalen.
De Vlaamse Regering bepaalt de nadere regels over het verspreiden van de informatie uit de nota waarvan akte is genomen ten aanzien van alle belanghebbenden.
```

### flemish-heritage-decree-2013 p-c935197ffa0a20ffb6494412 (cited by lk-7999e7e1-9a5c-414c-a6d2-caf083e25c46)

```text
De archeologische opgraving, beperkt tot de zone die daadwerkelijk verstoord wordt door de geplande ingreep in de bodem, moet worden uitgevoerd overeenkomstig de voorwaarden van de aktename en de code van goede praktijk.
Bij verkavelingsdossiers heeft de opgraving in voorkomend geval betrekking op de volledige zone die voor ontwikkeling in aanmerking komt en op het volledige projectgebied.
```

### flemish-heritage-decree-2013 p-9041a7f8773f3425b1fdf8e0 (context by lk-7999e7e1-9a5c-414c-a6d2-caf083e25c46)

```text
De erkende archeoloog bezorgt binnen zestig dagen na het beëindigen van de opgraving een archeologierapport aan het agentschap via het digitale platform dat het agentschap daarvoor beschikbaar stelt. Het agentschap stelt het archeologierapport in voorkomend geval ter beschikking van de erkende onroerenderfgoedgemeente. Dat archeologierapport omvat minstens de volgende gegevens :
1° een beknopte beschrijving van de uitgevoerde werken en de resultaten;
2° een beschrijving van de verdere aanpak;
3° een gemotiveerd voorstel over het bewaren of deponeren van het archeologisch ensemble als dat de voorstellen die erover geformuleerd zijn in de archeologienota, wijzigt of aanvult.
```

### flemish-heritage-decree-2013 p-812599f2715b2c889604167c (context by lk-7999e7e1-9a5c-414c-a6d2-caf083e25c46)

```text
De door de Vlaamse Regering daartoe aangewezen personeelsleden hebben voor het onderzoek naar de erfgoedwaarden toegang tot de archeologische sites, monumenten, cultuurhistorische landschappen en stads- en dorpsgezichten die in aanmerking komen voor bescherming. Tot particuliere woningen en bedrijfslokalen hebben ze evenwel alleen toegang tussen negen uur en eenentwintig uur en met machtiging van de voorzitter van de rechtbank van eerste aanleg of na toestemming van de zakelijkrechthouder en in voorkomend geval de gebruiker.
```

### flemish-heritage-decree-2013 p-1ec706e0c4d6ad30dbc56401 (context by lk-7d214b18-f2c3-4f7f-9f35-1dab2381c4ef)

```text
Na het beëindigen van het archeologisch vooronderzoek meldt de door de initiatiefnemer gemachtigde archeoloog een archeologienota aan het agentschap of in voorkomend geval aan de erkende onroerenderfgoedgemeente via het digitale platform dat het agentschap daarvoor beschikbaar stelt. Als de archeologienota betrekking heeft op percelen die op het grondgebied van meerdere gemeenten liggen, meldt de erkende archeoloog de archeologienota aan het agentschap.
Die archeologienota bevat minstens de volgende gegevens:
1° een plan waarop de betrokken percelen, de precieze plaats van het archeologisch vooronderzoek en de geplande werken nauwkeurig worden afgelijnd;
2° de resultaten van het archeologisch vooronderzoek;
3° een gemotiveerd advies over het al dan niet moeten nemen van maatregelen met in voorkomend geval een programma hierover;
4° in voorkomend geval de noodzakelijke competenties die de uitvoerders van de voorgestelde maatregelen moeten bezitten;
5° in voorkomend geval een kostenraming en de geschatte duur van de voorgestelde maatregelen;
6° in voorkomend geval een gemotiveerd voorstel over het bewaren of deponeren van het archeologisch ensemble dat het resultaat is van het archeologisch vooronderzoek en de archeologische opgraving.
De archeologienota kan:
1° voorzien in een fasering van de in voorkomend geval uit te voeren archeologische opgravingen;
2° voorzien dat delen van de kadastrale percelen waar de ingreep in de bodem is gepland van archeologische opgraving worden vrijgesteld.
De Vlaamse Regering kan de in de archeologienota op te nemen gegevens nader omschrijven of uitbreiden.
```

### flemish-heritage-decree-2013 p-7eebeb96d04eb5f7a421d170 (context by lk-7d214b18-f2c3-4f7f-9f35-1dab2381c4ef)

```text
§ 3. Als het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente het archeologisch vooronderzoek met ingreep in de bodem weigert of er voorwaarden aan koppelt, kan de initiatiefnemer, de door de initiatiefnemer aangestelde erkende archeoloog of het agentschap een georganiseerd administratief beroep instellen bij de Vlaamse Regering. De Vlaamse Regering kan over het beroepschrift advies inwinnen bij de Vlaamse Commissie Onroerend Erfgoed. De Vlaamse Regering bepaalt de nadere regels daarvoor.
```

### flemish-heritage-decree-2013 p-1a143f6b601c9e86fecf717d (context by lk-7d214b18-f2c3-4f7f-9f35-1dab2381c4ef)

```text
De Vlaamse Regering stelt een code van goede praktijk vast voor de uitvoering van en rapportering over archeologisch vooronderzoek en archeologische opgravingen en voor het gebruik van metaaldetectoren.
```

### flemish-heritage-decree-2013 p-347826421f26f6b4c7328013 (cited by lk-7d214b18-f2c3-4f7f-9f35-1dab2381c4ef)

```text
De erkende archeoloog meldt in voorkomend geval de aanvang van de archeologische opgraving aan het agentschap en in voorkomend geval aan de erkende onroerend-erfgoedgemeente. De Vlaamse Regering kan de nadere regels daarvoor bepalen.
```

### flemish-heritage-decree-2013 p-3a1ca555d85ec946c0a33ad2 (context by lk-7d214b18-f2c3-4f7f-9f35-1dab2381c4ef)

```text
De erkende archeoloog meldt de aanvang van de archeologische opgraving aan het agentschap en in voorkomend geval aan de erkende onroerenderfgoedgemeente. De Vlaamse Regering kan de nadere regels daarvoor bepalen.
```

### flemish-heritage-decree-2013 p-649ffaad829a831d3891eec7 (context by lk-85ce3acf-8760-4d5f-b1f7-de4657d2e271)

```text
De Vlaamse Regering stelt de algemene voorschriften voor instandhouding en onderhoud vast. Deze zijn slechts van toepassing voor zover zij niet afwijken van de bijzondere voorschriften voor de instandhouding en het onderhoud opgenomen in het beschermingsbesluit.
```

### flemish-heritage-decree-2013 p-c38b2194f8ce1e183fd7d163 (cited by lk-85ce3acf-8760-4d5f-b1f7-de4657d2e271)

```text
Het is verboden beschermde goederen te ontsieren, te beschadigen, te vernielen of andere handelingen te stellen die de erfgoedwaarde ervan aantasten.
```

### flemish-heritage-decree-2013 p-3e257246b7147a04ba309cef (context by lk-85ce3acf-8760-4d5f-b1f7-de4657d2e271)

```text
Op basis van de onroerenderfgoedrichtplannen, vermeld in artikel 7.1.1, of van een vastgestelde inventaris, vermeld in artikel 4.1.1, kunnen in ruimtelijke uitvoeringsplannen erfgoedlandschappen worden afgebakend.
```

### flemish-heritage-decree-2013 p-d0b4bff087e168931329fbce (context by lk-85ce3acf-8760-4d5f-b1f7-de4657d2e271)

```text
De cultuurgoederen en erfgoedelementen, onroerend door bestemming in een beschermd monument, mogen niet worden verplaatst zonder toelating van het agentschap. De Vlaamse Regering kan de nadere regels daarvoor bepalen.
Voor de goederen, vermeld in het eerste lid, die ook beschermd zijn als topstuk op basis van het decreet van 24 januari 2003 houdende bescherming van het roerend cultureel erfgoed van uitzonderlijk belang:
1° is er voor handelingen aan die goederen geen toelating of advies als vermeld in artikel 6.4.4 van dit decreet vereist;
2° is er een toelating voor het verplaatsen als vermeld in het eerste lid vereist;
3° kunnen voor handelingen aan die goederen geen premies of subsidies op basis van hoofdstuk 10 van dit decreet worden toegekend en kan geen belasting-vermindering worden verleend als vermeld in artikel 145/36 van het Wetboek van de inkomstenbelastingen 1992.
```

