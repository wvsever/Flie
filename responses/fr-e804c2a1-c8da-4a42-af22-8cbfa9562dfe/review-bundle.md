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
  "seconds": 12.7,
  "detail": "run by the remote factory executor at 5799fa08152963ca262f0f36f023683f9c7cf215"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.4,
  "detail": "run by the remote factory executor at 5799fa08152963ca262f0f36f023683f9c7cf215"
 }
]
```

## lk-0bbbee60-3d35-464b-b883-64106c39d2f8

- inputSha256: `d8bd521f4a8635a317475988ae17775e2bf40faac6b0256b20eca3a343e6e89c`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-9548939a016bd318fac66902 (cited), brussels-air-climate-energy-code-2013/p-9c63b938fd01460c91772054 (cited), brussels-air-climate-energy-code-2013/p-96c25bc039f1a61bd5adcbd2 (context), brussels-air-climate-energy-code-2013/p-5312be34b6f182cdafe1106a (context), brussels-air-climate-energy-code-2013/p-4f2064ac05f420f5837e3ff6 (context), brussels-air-climate-energy-code-2013/p-c4e081732cb1019a5445fade (cited), brussels-air-climate-energy-code-2013/p-5369be22c8aada4a914f7689 (cited), brussels-air-climate-energy-code-2013/p-5ec4ac65c5f1e8d077a3f5cf (context), brussels-air-climate-energy-code-2013/p-e429e9799c94a226938d932b (cited), brussels-air-climate-energy-code-2013/p-97c4c86e8bb8712b1f6f278e (context), brussels-air-climate-energy-code-2013/p-c0d15aa179e2104c5b1ce900 (context), brussels-air-climate-energy-code-2013/p-8230b467ff4b6eb6a6b4466e (cited), brussels-air-climate-energy-code-2013/p-cc6b6b5e6ab53b9cbd7c32c8 (cited), brussels-air-climate-energy-code-2013/p-21e0361630066555ee7d9d86 (context), brussels-air-climate-energy-code-2013/p-4c6b368c2336eddcb6e1385f (context), brussels-air-climate-energy-code-2013-fr/p-265199e5891336f119908fbb (context), brussels-air-climate-energy-code-2013-fr/p-b9624af50e97b094757a5d41 (cited), brussels-air-climate-energy-code-2013-fr/p-440a7abdd1dc5ac721240cee (cited), brussels-air-climate-energy-code-2013-fr/p-0d34d72a15d66319d23b62ae (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0bbbee60-3d35-464b-b883-64106c39d2f8","kind":"exception","title":"Brussels environmental permits, art. 13ter, §§ 2 to 4 (inserted by CoBrACE): excess parking spaces may be kept through an extension, or through a new permit after expiry (Dutch and French texts differ on the moment), against payment of the yearly charge of art. 2.3.55","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9c63b938fd01460c91772054","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de aan te leggen parkings in het Brussels Hoofdstedelijk Gewest, evenals op de bestaande parkings die minstens drie overtollige plaatsen tellen in de zin van de artikel 2.3.51, 4°."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9c63b938fd01460c91772054","quote":"1° op de parkeerplaatsen bestemd voor een woonfunctie;"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9c63b938fd01460c91772054","quote":"2° op de parkeerplaatsen die fungeren als publieke parking;"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9c63b938fd01460c91772054","quote":"3° op de parkeerplaatsen die exclusief bestemd zijn voor ambachts-, nijverheids-, logistieke, opslagactiviteiten of voor activiteiten voor de vervaardiging van materiële diensten, voor handelszaken, voor groothandel, voor grote speciaalzaken, voor voorzieningen van collectief belang of van openbare dienst en voor hotelinrichtingen."},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9c63b938fd01460c91772054","quote":"4° op de parkeerplaatsen die exclusief bestemd zijn voor taxidiensten zoals gedefinieerd onder artikel 2, 1° van de ordonnantie van 27 april 1995 betreffende de taxidiensten, voor de diensten voor het verhuren van voertuigen met chauffeur of voor een autodeeldienst."},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9548939a016bd318fac66902","quote":"die het aantal toegestane plaatsen, zoals bepaald krachtens de artikelen 2.3.53 en 2.3.54, met inbegrip van § 4 van artikel 2.3.54 overschrijdt;"},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"Zolang hij niet heeft afgezien van de overtollige parkeerplaatsen, mag de houder van een milieuvergunning bedoeld in § 1 echter de verlenging ervan aanvragen mits behoud van alle toegestane of overtollige parkeerplaatsen op voorwaarde dat hij de belasting bedoeld in artikel 2.3.55 van het Brussels Wetboek van lucht, klimaat en energiebeheersing betaalt."},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"kan de bevoegde overheid, bij het verstrijken van de vergunning en als de exploitant daarom verzoekt, een nieuwe milieuvergunning uitreiken die betrekking heeft op bestaande en voordien toegekende overtollige plaatsen, mits betaling van de belasting bedoeld in artikel 2.3.55"},{"id":"e9","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"In zover ze betrekking heeft op overtollige plaatsen in de zin van dit Wetboek, kan de Regering de duur van deze vergunning beperken vanaf de uitreiking ervan."},{"id":"e10","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"De houders van vergunningen bedoeld in §§ 2 en 3 hiervoor mogen, naar aanleiding van hun vraag tot verlenging of aanvraag van een nieuwe milieuvergunning, de bepalingen van artikel 2.3.54, § 4"},{"id":"e11","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"het aantal parkeerplaatsen opgeven dat opnieuw moet worden aangewend voor de functies bepaald in artikel 2.3.52, § 3, punt 3°,"},{"id":"e12","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"is de duur van de nieuwe vergunning niet beperkt in toepassing van § 3 van onderhavig artikel."},{"id":"e13","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e429e9799c94a226938d932b","quote":"In dat geval, worden de parkeerplaatsen niet beschouwd als overtollige parkeerplaatsen."},{"id":"e14","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e429e9799c94a226938d932b","quote":"Deze afwijking mag slechts worden verleend als ze afdoende gerechtvaardigd is"},{"id":"e15","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e429e9799c94a226938d932b","quote":"Indien die afwijking verband houdt met een overschrijding van meer dan tien bijkomende plaatsen ten opzichte van het aantal dat voortvloeit uit de toepassing van § 1 tot § 3, voegt de aanvrager die om een dergelijke afwijking verzoekt, bij zijn aanvraag van milieucertificaat of -vergunning een raming van de impact van de gevraagde overschrijding op het milieu."},{"id":"e16","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e429e9799c94a226938d932b","quote":"Deze beoordeling wordt onafhankelijk opgemaakt door een daartoe geregistreerde of erkende persoon"},{"id":"e17","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-5369be22c8aada4a914f7689","quote":"§ 6 wordt aangevuld met een nieuw tweede lid dat als volgt luidt : \" Onverminderd artikel 13ter, § 2 weigert de bevoegde overheid deels de verlenging voor het gedeelte van de milieuvergunning dat betrekking heeft op overtollige parkeerplaatsen in de zin van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing. \"."},{"id":"e18","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-cc6b6b5e6ab53b9cbd7c32c8","quote":"(NOTA : Inwerkingtreding van art. 2.3.51 tot en met 2.3.61 en 2.5.1 vastgesteld op 05-02-2014, door BESL 2014-01-16/14, art. 13)"},{"id":"e19","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8230b467ff4b6eb6a6b4466e","quote":"zijn slechts van toepassing op de aanvragen van milieuvergunning of -certificaat of op de aanvragen tot verlenging van vergunning waarvan de datum van het indieningsattest dat aan de aanvrager uitgereikt werd, na hun inwerkingtreding valt."},{"id":"e20","sourceId":"brussels-air-climate-energy-code-2013-fr","passageId":"p-b9624af50e97b094757a5d41","quote":"l'autorité compétente peut délivrer, à l'expiration du permis et de sa prolongation et si l'exploitant en fait la demande, un nouveau permis d'environnement portant sur des emplacements de parcage excédentaires existants et précédemment autorisés"},{"id":"e21","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-5369be22c8aada4a914f7689","quote":"Indien de aanvraag een afwijking krachtens artikel 2.3.54, § 4 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing behelst, bevat ze ook een effectenrapport opgemaakt door een daartoe erkende of geregistreerde persoon."},{"id":"e22","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-5369be22c8aada4a914f7689","quote":"4° in voorkomend geval, een evaluatie opgemaakt door een daartoe erkende of geregistreerde persoon dat een gedetailleerde en nauwkeurige beschrijving bevat van de redenen die een afwijking krachtens artikel 2.3.54, § 4"},{"id":"e23","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-5369be22c8aada4a914f7689","quote":"Als de aanvraag een afwijking behelst die verband houdt met meer dan tien bijkomende plaatsen, moet de effectenevaluatie worden opgesteld door een te dien einde geregistreerd of erkend persoon."},{"id":"e24","sourceId":"brussels-air-climate-energy-code-2013-fr","passageId":"p-440a7abdd1dc5ac721240cee","quote":"elle contient également un rapport d'incidences établi par une personne enregistrée ou agréée à cet effet."},{"id":"e25","sourceId":"brussels-air-climate-energy-code-2013-fr","passageId":"p-440a7abdd1dc5ac721240cee","quote":"4° le cas échéant, une évaluation, établie par une personne enregistrée ou agréée à cet effet, comportant une description et une évaluation détaillées et précises des raisons justifiant une dérogation"},{"id":"e26","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"De houder van een lopende milieuvergunning op de dag van de inwerkingtreding van artikelen 2.3.53 en 2.3.54 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing die overtollige parkeerplaatsen in de zin van dat Wetboek toestaat"},{"id":"e27","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-5369be22c8aada4a914f7689","quote":"In zover ze verband houdt met het gedeelte van de milieuvergunning dat betrekking heeft op parkeerplaatsen die de normen vastgelegd in artikelen 2.3.53 en 2.3.54, §§ 1 tot 3 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing overschrijden, wordt de vergunning verlengd volgens de voorwaarden die in de verlengingsaanvraag zijn vermeld, onverminderd artikel 13ter, § 2."}],"actor":{"text":"The holder of an environmental permit that was running on the day arts. 2.3.53 and 2.3.54 of the Code entered into force and that allows excess parking spaces, and the authority that decides on the permit.","evidenceIds":["e26","e7","e8"]},"action":{"text":"As long as the holder has not given up the excess spaces, the holder may ask for an extension that keeps all allowed or excess spaces. After expiry, at the moment described under timing, the authority may, at the operator's request, issue a new permit for existing excess spaces that were granted before.","evidenceIds":["e7","e8","e20"]},"conditions":[{"text":"Scope of the chapter (art. 2.3.52, § 1): car parks still to be built in the Brussels-Capital Region, and existing car parks with at least three excess spaces.","evidenceIds":["e1"]},{"text":"An excess space is a parking space above the number allowed under arts. 2.3.53 and 2.3.54, including a derogation under art. 2.3.54, § 4 (art. 2.3.51, 4°).","evidenceIds":["e6"]},{"text":"Both routes require payment of the charge of art. 2.3.55 of the Code.","evidenceIds":["e7","e8"]},{"text":"Without prejudice to art. 13ter, § 2, the authority partly refuses the extension for the part of the permit that concerns excess spaces (art. 62, § 6). For the part of the permit that concerns spaces above the norms of arts. 2.3.53 and 2.3.54, §§ 1 to 3, the permit is extended on the conditions stated in the extension application, also without prejudice to art. 13ter, § 2.","evidenceIds":["e17","e27"]},{"text":"With the extension or new-permit application the holder may ask for the derogation of art. 2.3.54, § 4, and then states how many spaces will be used again for the functions of art. 2.3.52, § 3, 3°. The derogation needs sufficient justification.","evidenceIds":["e10","e11","e14"]},{"text":"Impact assessment in the permit file, without a minimum number of spaces: under the inserted art. 48, § 1, second paragraph, an application that includes a derogation under art. 2.3.54, § 4, also contains an impact report by a recognised or registered person; under the inserted art. 62, § 3, first paragraph, 4°, an extension application contains, where applicable, an evaluation by such a person that describes the reasons for the derogation.","evidenceIds":["e21","e22","e24","e25"]},{"text":"More than ten additional spaces compared with art. 2.3.54, §§ 1 to 3: under art. 2.3.54, § 4, the applicant adds an assessment of the environmental impact, drawn up independently by a registered or recognised person; art. 62, § 3, 4°, repeats that such a person draws up the evaluation.","evidenceIds":["e15","e16","e23"]}],"exceptions":[{"text":"Outside the chapter (art. 2.3.52, § 3): spaces for housing; spaces that serve as a public car park; spaces exclusively for craft, industry, logistics, storage or the production of material services, shops, wholesale, large specialised stores, facilities of collective interest or public service and hotels; and spaces exclusively for taxis, hire with driver or car sharing.","evidenceIds":["e2","e3","e4","e5"]},{"text":"Spaces allowed by the derogation of art. 2.3.54, § 4, are not excess spaces, and the duration of the new permit is not limited under § 3 for them.","evidenceIds":["e13","e12"]}],"timing":[{"text":"New permit, moment (art. 13ter, § 3): the Dutch text says when the permit expires (\"bij het verstrijken van de vergunning\"); the French text says on expiry of the permit and of its extension (\"à l'expiration du permis et de sa prolongation\"). The difference is unresolved and no reading is chosen. For excess spaces the Government may limit the duration of the new permit from its issue.","evidenceIds":["e8","e20","e9"]},{"text":"Arts. 2.3.51 to 2.3.61 of the Code entered into force on 5 February 2014 (Justel note).","evidenceIds":["e18"]},{"text":"Under art. 4.3.1, § 3, arts. 2.3.51 to 2.3.62 and art. 4.1.1, §§ 4 to 9, apply only to applications whose filing certificate is dated after their entry into force.","evidenceIds":["e19"]}],"quantities":[{"text":"More than ten additional spaces: art. 2.3.54, § 4, expressly requires an independent impact assessment. The inserted arts. 48, § 1, and 62, § 3, 4°, ask for a report or evaluation with a derogation request without stating this threshold for the duty itself.","evidenceIds":["e15","e16","e21","e22"]}],"limitations":["Archived Justel consolidations of the Brussels ordinance of 2 May 2013 (CoBrACE), Dutch and French text, the Dutch text updated to 28 March 2025. Later amendments were not checked. Justel's list of amendments names a Brussels ordinance of 6 July 2022 (published 8 September 2022) that amends arts. 2.3.51 and 2.3.52, but the archived articles show no footnote for it. That ordinance is not archived: whether it changed the definitions or exclusions quoted here is unknown.","Art. 13ter is quoted from the provision of the Code (art. 4.1.1) that inserts it into the ordinance of 5 June 1997 on environmental permits. The consolidated ordinance is not archived, so whether the inserted text still stands unchanged was not verified.","The Dutch and French texts of art. 13ter, § 3, differ on the moment from which a new permit is possible. Both are quoted; which one prevails is not settled by a text read here.","How the general duty of the inserted arts. 48, § 1, and 62, § 3, 4°, relates to the threshold of more than ten spaces is not explained in the texts read here: both provisions name a recognised or registered person in the general sentence and again above ten spaces. Whether a lighter form or another author is accepted up to ten spaces is not established.","The grounds that can justify a derogation are listed in art. 2.3.54, § 4, and are not repeated here.","Giving up the spaces: lk-6e6bba0c-c7b6-4e82-baac-59dde68d66f6. The yearly charge: lk-478cb13e-325a-4d0c-8934-898d5b272530.","Relevance to a construction company is indirect: an office car park of its own or of a client. The zone rules and the number of allowed spaces (arts. 2.3.53 and 2.3.54, §§ 1 to 3) are not worked out here.","LR7-D correction 2026-12-23: split from lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae. Keeping excess parking spaces through an extension or a new permit (art. 13ter, §§ 2 to 4).","Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company, building or product is covered or that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-02-05","evidenceIds":["e18","e19","e26"],"note":"Start of arts. 2.3.51 to 2.3.61 of the Code, as shown by Justel. That note does not name art. 4.1.1, § 4, which inserts art. 13ter. The link is in the texts: art. 13ter, § 1, concerns permits running on the day arts. 2.3.53 and 2.3.54 entered into force, and art. 4.3.1, § 3, applies art. 4.1.1, §§ 4 to 9, only to applications whose filing certificate is dated after their entry into force."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"SPLIT_FROM","target":"lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae","evidenceIds":["e1"],"note":"Keeping excess parking spaces through an extension or a new permit (art. 13ter, §§ 2 to 4)."}]}
```

## lk-0e477f84-9dd6-4184-a93d-bdb75cd820e5

- inputSha256: `d8684a7cfb70a8afa7e18f2810752fa174a5f0e207eb54d6cdecef9c0f854827`
- dependencyDigests: `{"lk-b87d920d-5f09-43a2-ad79-8b7cc37f0daa": "ab6a2e304047b1ac9f3f0c7db2b7281cc504df5781b164e06d078e7a9feb18d9"}`
- passages: brussels-brudalex-2016/p-4af54cb81c573440ef962d58 (context), brussels-brudalex-2016/p-f0f9987fce4c41dd4bedde18 (cited), brussels-brudalex-2016/p-6c6119eeb7a4a70e2a61e28b (context), brussels-brudalex-2016/p-ffa04b194e33f2685d9064d1 (context), brussels-brudalex-2016/p-988c73ae428f0b4152ed934a (cited), brussels-brudalex-2016/p-88fa75306343117f24b960be (context), brussels-brudalex-2016/p-acebd09b5b612318ffb3d40f (context), brussels-brudalex-2016/p-b3e09bfb412663a20dd55ada (cited), brussels-brudalex-2016/p-e9c3a053333f978c381ad1ee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0e477f84-9dd6-4184-a93d-bdb75cd820e5","kind":"obligation","title":"Brudalex art. 4.8.3 § 5 (crushers, inserted by the decree of 24 October 2024, in force from 1 August 2025): before applying for an environmental permit or a registration, the operator of a crusher joins a registered management organisation, which approves beforehand the quality management system of art. 4.8.5 (itself in force only from 13 August 2027)","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-f0f9987fce4c41dd4bedde18","quote":"De uitbater van een breker sluit, voorafgaand aan de milieuvergunnings- of de registratieaanvraag, aan bij een geregistreerde beheerorganisatie. Het kwaliteitbeheersysteem zoals bepaald in artikel 4.8.5 wordt voorafgaand goedgekeurd door de geregistreerde beheerorganisatie."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"Art. 4.8.1. [1 § 1. Dit hoofdstuk is van toepassing op de productie en het gebruik van gerecycleerde granulaten die op duurzame wijze toegepast worden en die:\n1. verwerkt worden in een ander materiaal met behulp van een bindmiddel, of;\n2. zich niet vermengen met de bodem."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-f0f9987fce4c41dd4bedde18","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>"},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-b3e09bfb412663a20dd55ada","quote":"Art. 4.8.5.TOEKOMSTIG_RECHT."},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-b3e09bfb412663a20dd55ada","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>"},{"id":"e6","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"§ 5. Een tijdelijke toepassing van gerecycleerde granulaten op een werf is toegestaan op voorwaarde dat:"},{"id":"e7","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"§ 6. De gerecycleerde granulaten toegepast volgens de bepalingen van hoofdstuk 9 van titel IV voldoen aan huidig hoofdstuk, met uitzondering van onderafdeling 1 van afdeling 4 en artikelen 4.8.16 en 4.8.17, en aan hoofdstuk 9."},{"id":"e8","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"§ 7. Tenzij anders of specifiek bepaald, zijn titels I en III van toepassing.]1"}],"actor":{"text":"Operator of a crusher applying for an environmental permit or a registration under art. 4.8.2.","evidenceIds":["e1"]},"action":{"text":"Joins a registered management organisation before the permit or registration application; the organisation approves the art. 4.8.5 quality management system beforehand.","evidenceIds":["e1"]},"conditions":[{"text":"Applies before the environmental permit or registration application for a crusher under chapter 8.","evidenceIds":["e1"]},{"text":"Scope: chapter 8 of Title IV applies under art. 4.8.1 § 1 to the production and use of recycled aggregates applied durably that are either bound in another material with a binder or do not mix with the soil; § 5 also allows their temporary use on a worksite where they meet sections 4 and 5 of the chapter; and by § 6 recycled aggregates applied under chapter 9 of Title IV (use in or on the soil) also comply with chapter 8, except subsection 1 of section 4 and arts. 4.8.16-4.8.17. Section 2 (arts. 4.8.2-4.8.3, authorisations for producing recycled aggregates with a crusher) is not among the § 6 exceptions, so it also covers crushers producing aggregates for use in or on the soil under chapter 9. By § 7, titles I and III apply unless otherwise provided.","evidenceIds":["e2","e6","e7","e8"]}],"timing":[{"text":"In force from 1 August 2025 (inserted by the decree of 24 October 2024, art. 2); affiliation precedes the permit or registration application.","evidenceIds":["e1","e3"]},{"text":"Art. 4.8.5, to which § 5 refers for the quality management system, is future law in force only from 13 August 2027.","evidenceIds":["e4","e5"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Whether the article is unchanged on 16 December 2026 was not verified beyond that consolidation; the own transitional provisions of the amending decree of 24 October 2024 are not in the consolidation and were not read.","How the prior approval of the art. 4.8.5 quality management system works between 1 August 2025 and 13 August 2027, while art. 4.8.5 is not yet in force, is not settled by the text. The registration of management organisations (other sections of chapter 8) was not read for this record.","LR5 improvement 2026-12-16: split from lk-f457ed41-dca2-4de8-b4e2-df6169a0e7b8 after both blind Opus initial reviews of package lp-874112277439f9c54183729c (run-lr5-opus-w20-8741-a f1 and -b f2, ATOMICITY) found that it joined the fixed-crusher permit, the registration of mobile and out-of-region crushers and the application requirements of art. 4.8.3; reviewer b (f1, SCOPE) found the chapter 8 scope of art. 4.8.1 § 1 missing, added here as a condition with a DEPENDS_ON edge to the scope record lk-b87d920d-5f09-43a2-ad79-8b7cc37f0daa. This record holds only art. 4.8.3 § 5 (prior affiliation and prior approval of the quality management system).","LR5 improvement 2026-12-16: the blind Opus final reviews run-lr5-opus-w20-g4-fa (f1, MAJOR) and -g4-fb (f1, MINOR) found the scope condition too narrow because it stated chapter 8 only through art. 4.8.1 § 1; verified in the archived art. 4.8.1 (passage p-988c73ae428f0b4152ed934a) that § 5 allows temporary worksite use and § 6 brings recycled aggregates applied under chapter 9 (in or on the soil) under chapter 8 except subsection 1 of section 4 and arts. 4.8.16-4.8.17, so section 2 (arts. 4.8.2-4.8.3) is not excepted. The scope condition now states §§ 1, 5, 6 and 7 with quoted evidence and no longer leaves crushing for chapter 9 uses undecided.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"authorityType":"LEGISLATION","legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2025-08-01","evidenceIds":["e3"],"note":"Inserted by the Brussels Government decree of 24 October 2024, art. 2; Justel gives entry into force on 1 August 2025."},"verifiedOn":"2026-12-16"},"relationships":[{"type":"SPLIT_FROM","target":"lk-f457ed41-dca2-4de8-b4e2-df6169a0e7b8","evidenceIds":["e1"],"note":"Atomic successor: art. 4.8.3 § 5 (prior affiliation with a registered management organisation)."},{"type":"DEPENDS_ON","target":"lk-b87d920d-5f09-43a2-ad79-8b7cc37f0daa","evidenceIds":["e2","e7"],"note":"Chapter 8 scope (art. 4.8.1, target record for §§ 1-5): the crusher duties concern the production of recycled aggregates covered by the chapter; § 6 (quoted here, not covered by the target) extends the chapter, including section 2, to aggregates applied under chapter 9."}]}
```

## lk-50472125-f40c-4fac-849b-855fe40a869f

- inputSha256: `157c1ec72e8c71dcd3df2ac381d6f7b3d9a3c3edfeb130a776f445d0c8d34440`
- dependencyDigests: `{"lk-d6519cd9-5b6b-4cf4-9b1b-0746765a2c6f": "02830cdeadf3137db7525429ed991596cc8308691ef85529115b6e183e498b2a"}`
- passages: brussels-planning-code-cobat-2004/p-4ac4efe40d47e88d026e4c19 (cited), brussels-planning-code-cobat-2004/p-b431338dee4f067749534853 (cited), brussels-planning-code-cobat-2004/p-d6b0a1409dc6339dd6fad51e (context), brussels-planning-code-cobat-2004/p-6fb946b9f231c98e6a3bf011 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-50472125-f40c-4fac-849b-855fe40a869f","kind":"exception","title":"Brussels Planning Code art. 205 § 2 (in force since 1 September 2019): where the application for an urban planning certificate was subject to an impact assessment and the permit application, filed within the two-year period of art. 204, matches the certificate or departs from it only on aspects outside annexes A and B of the Code, the permit application is exempt from the impact-assessment formalities; changes made to the project after the certificate that fall under annex A require an impact study (arts. 175/2 ff.) and changes under annex B an impact report (arts. 175/15 ff.)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-b431338dee4f067749534853","quote":"Wanneer de aanvraag voor een stedenbouwkundig attest werd onderworpen aan een effectenbeoordeling en de vergunningsaanvraag die werd ingediend binnen de in artikel 204 ingestelde termijn overeenstemt met het afgegeven attest of er enkel van afwijkt voor aspecten die niet vallen onder het toepassingsgebied van bijlage A of B van onderhavig Wetboek, wordt de vergunningsaanvraag vrijgesteld van de formaliteiten inzake de effectenbeoordeling."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-b431338dee4f067749534853","quote":"Wanneer de wijzigingen die in het project werden aangebracht tussen de afgifte van het attest en de indiening van de in het voorgaande lid bedoelde vergunningsaanvraag, vallen onder het toepassingsgebied van :\n- bijlage A van onderhavig Wetboek, is de vergunningsaanvraag onderworpen aan een effectenbeoordeling overeenkomstig de artikelen 175/2 en volgende;\n- bijlage B van onderhavig Wetboek, moet bij de vergunningsaanvraag een effectenrapport worden gevoegd overeenkomstig de artikelen 175/15 en volgende."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-b431338dee4f067749534853","quote":"(1)<ORD 2017-11-30/19, art. 183, 025; Inwerkingtreding : 01-09-2019>"},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-4ac4efe40d47e88d026e4c19","quote":"Het stedenbouwkundig attest vervalt wanneer er, binnen de twee jaar na de afgifte ervan, geen enkele aanvraag om vergunning is ingediend"}],"actor":{"text":"Applicant for an urban planning permit whose project was the subject of a certificate application that went through an impact assessment.","evidenceIds":["e1"]},"action":{"text":"The permit application is exempt from the impact-assessment formalities.","evidenceIds":["e1"]},"conditions":[{"text":"The certificate application was subject to an impact assessment.","evidenceIds":["e1"]},{"text":"The permit application is filed within the period of art. 204 (two years from the issue of the certificate).","evidenceIds":["e1","e4"]},{"text":"The permit application matches the certificate or departs from it only on aspects outside annex A or B of the Code.","evidenceIds":["e1"]}],"exceptions":[{"text":"Where the changes made between the issue of the certificate and the permit application fall under annex A, the application is subject to an impact study (arts. 175/2 ff.); under annex B, an impact report must be attached (arts. 175/15 ff.).","evidenceIds":["e2"]}],"timing":[{"text":"In force since 1 September 2019 (inserted by ORD 2017-11-30/19, art. 183), per the Justel note.","evidenceIds":["e3"]}],"limitations":["Archived Justel consolidation of the Brussels Planning Code (BWRO/CoBAT, ordinance of 9 April 2004) in Dutch, SHA-256 35ad18cc…, text updated to 27 October 2026; the passages carry no version ID. Whether the quoted wording is still in force on 16 December 2026, later amendments and the equally authentic French text (not archived) were not verified.","Annexes A and B and the impact-study and impact-report procedures were not re-read for this record.","LR5 improvement 2026-12-16: split from the compound record lk-89998fb4-a27a-44c1-bb5c-59c614b95cff, which two blind Opus initial reviews (run-lr5-opus-w21-e9d2-a and -b) (package lp-e9d22bbacab6ad015033bfa6) found bundled separate rules; this record states the exemption from impact-assessment formalities under art. 205 § 2. Quotations re-checked against the archived text. The original keeps its text and history.","The extractor renders the paragraph and degree signs (§, °) and some accented letters as U+FFFD; the quotes keep the extracted characters. Check the original before relying on the exact wording.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","legalValidity":{"verifiedOn":"2026-12-16","entryIntoForce":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e3"],"note":"§ 2 inserted by ORD 2017-11-30/19, art. 183, per the Justel note."}},"relationships":[{"type":"SPLIT_FROM","target":"lk-89998fb4-a27a-44c1-bb5c-59c614b95cff","evidenceIds":["e1"],"note":"Atomic successor: art. 205 § 2 (exemption from impact-assessment formalities and its annex A/B counter-exception)."},{"type":"DEPENDS_ON","target":"lk-d6519cd9-5b6b-4cf4-9b1b-0746765a2c6f","evidenceIds":["e1","e4"],"note":"The exemption applies only to a permit application filed within the art. 204 period."}]}
```

## lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b

- inputSha256: `c96772fca606ed8817b9bd7bcda5326177bcea343bca3e02bb08ca5333f1d0a6`
- dependencyDigests: `{}`
- passages: flemish-dabm-decree-1995/p-6a702f06902d2b58e7f37fa6 (context), flemish-dabm-decree-1995/p-499ac9397219a75b8466f424 (cited), flemish-dabm-decree-1995/p-b9009d272fb4fd9b48083387 (cited), flemish-dabm-decree-1995/p-673d574fc6a45ed59149b7e0 (cited), flemish-dabm-decree-1995/p-8396367cbb4965c960513e53 (cited), flemish-dabm-decree-1995/p-7f75a1dcf9d75403cb114c4e (cited), flemish-dabm-decree-1995/p-41c7498fd8f9f15c46b534e6 (context), flemish-dabm-amendment-decree-2026-07-10/p-ed5d33457c8a4da5b98b54c7 (context), flemish-dabm-amendment-decree-2026-07-10/p-4b8541450932728292c2c06f (cited), flemish-dabm-amendment-decree-2026-07-10/p-1617ea96699932cd15cd39db (context), flemish-dabm-amendment-decree-2026-07-10/p-b03b1fd714e1b5e4a69bbc08 (context), flemish-dabm-amendment-decree-2026-07-10/p-2eb49c51635a1563937dfca9 (cited), flemish-dabm-amendment-decree-2026-07-10/p-2073aaaddb336c361efe1d0b (context), flemish-dabm-amendment-decree-2026-07-10/p-1e61df1bab9a97b678c2c249 (context), flemish-dabm-amendment-decree-2026-07-10/p-b56c7a9d9ec2c19527654f9a (cited), flemish-dabm-amendment-decree-2026-07-10/p-8d406cff1cdef8f3bbb9c89b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b","kind":"obligation","title":"DABM art. 3.2.1 §§ 1-3 (version from 3 November 2026, as replaced by the decree of 10 July 2026): the operator of a first-class classified installation or activity appoints an environmental coordinator unless the Flemish Government exempts its category; the operator of a second-class one does so only where the Government designates it; for any other classified installation or activity, the permitting authority may impose the appointment where its nature, environmental effects or aspects justify it, and then sets the coordinator's required level","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-dabm-decree-1995","passageId":"p-499ac9397219a75b8466f424","versionStart":"2026-11-03","quote":"ART. 3.2.1. (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-dabm-decree-1995","passageId":"p-b9009d272fb4fd9b48083387","versionStart":"2026-11-03","quote":"§1. De exploitant van een ingedeelde inrichting of activiteit van de eerste klasse stelt een milieucoördinator aan. De Vlaamse Regering kan een vrijstelling verlenen voor bepaalde categorieën van inrichtingen of activiteiten."},{"id":"e3","sourceId":"flemish-dabm-decree-1995","passageId":"p-673d574fc6a45ed59149b7e0","versionStart":"2026-11-03","quote":"§2. De Vlaamse Regering wijst de ingedeelde inrichtingen of activiteiten van de tweede klasse aan waarvoor de exploitant een milieucoördinator aanstelt."},{"id":"e4","sourceId":"flemish-dabm-decree-1995","passageId":"p-8396367cbb4965c960513e53","versionStart":"2026-11-03","quote":"§3. De vergunningverlenende overheid kan de exploitant van een ingedeelde inrichting of activiteit die niet vermeld is in paragraaf 1 of 2, opleggen een milieucoördinator aan te stellen als de aard van de ingedeelde inrichting of activiteit, de"},{"id":"e5","sourceId":"flemish-dabm-decree-1995","passageId":"p-7f75a1dcf9d75403cb114c4e","versionStart":"2026-11-03","quote":"§4. De milieucoördinator kan een werknemer zijn van de exploitant of een externe persoon."},{"id":"e6","sourceId":"flemish-dabm-amendment-decree-2026-07-10","passageId":"p-4b8541450932728292c2c06f","quote":"Art. 23. Dit decreet treedt in werking op een datum die de Vlaamse Regering vaststelt en uiterlijk op 1 januari 2027."},{"id":"e7","sourceId":"flemish-dabm-amendment-decree-2026-07-10","passageId":"p-2eb49c51635a1563937dfca9","quote":"Inwerkingtreding : 3 november 2026"},{"id":"e8","sourceId":"flemish-dabm-amendment-decree-2026-07-10","passageId":"p-b56c7a9d9ec2c19527654f9a","quote":"Art. 5. Artikel 3.2.1 van hetzelfde decreet, ingevoegd bij het decreet van 19 april 1995 en gewijzigd bij de decreten van 27 maart 2009, 23 december 2010, 25 april 2014 en 26 april 2019, wordt vervangen door wat volgt:"},{"id":"e9","sourceId":"flemish-dabm-amendment-decree-2026-07-10","passageId":"p-b56c7a9d9ec2c19527654f9a","quote":"milieueffecten of milieuaspecten dat verantwoorden. Ze bepaalt daarbij ook het vereiste niveau van de milieuco"}],"actor":{"text":"The operator of a classified installation or activity: of the first class (§ 1); of a second-class one designated by the Flemish Government (§ 2); or of another classified installation or activity on which the permitting authority imposes it (§ 3).","evidenceIds":["e2","e3","e4"]},"action":{"text":"Appoints an environmental coordinator, who may be an employee of the operator or an external person.","evidenceIds":["e2","e3","e4","e5"]},"conditions":[{"text":"Alternative triggers: (a) the installation or activity is of the first class; (b) it is of the second class and designated by the Flemish Government; (c) the permitting authority imposes the appointment because the nature, environmental effects or environmental aspects justify it, and then also sets the required level. For second-class and other installations there is no duty without the designation or the permit condition.","evidenceIds":["e2","e3","e4","e9"]}],"exceptions":[{"text":"The Flemish Government may exempt certain categories of (first-class) installations or activities.","evidenceIds":["e2"]}],"timing":[{"text":"Art. 3.2.1 applies in its version from 3 November 2026, as replaced by art. 5 of the decree of 10 July 2026, which enters into force on a date set by the Government and at the latest on 1 January 2027 (Justel: 3 November 2026). The earlier wording (inserted 1995, amended 2009-2019) is not archived.","evidenceIds":["e1","e6","e7","e8"]}],"limitations":["Source: decree of 5 April 1995 containing general provisions on environmental policy (DABM, Numac 1995035716, Belgian Official Gazette 3 June 1995), Codex Vlaanderen consolidated text as archived on 9 December 2026 (SHA-256 a2208b62…0428eb), plain text without version IDs; the article headings carry Codex validity dates ('vanaf …'), and later versions are listed under 'TOEKOMSTIGE ARTIKELVERSIES'. The authentic Gazette texts of the amending decrees were not checked.","The amending decree of 10 July 2026 (Belgian Official Gazette 13 August 2026) is archived as Justel copy flemish-dabm-amendment-decree-2026-07-10: under its art. 23 it enters into force on a date set by the Flemish Government and at the latest on 1 January 2027; the Justel header gives entry into force on 3 November 2026 and notes an implementing Government decree of 1 October 2026 (published 20 November 2026), which matches the Codex heading. The Justel header is editorial metadata; the Government decree setting the date was not read.","Transitional rule: art. 3.2.3 § 2 (from 3 November 2026) lets the Flemish Government adopt transitional measures or derogations on the qualification conditions for persons who already performed the coordinator tasks as an employee of the operator before the decree of 10 July 2026 entered into force; whether and how it did so is in VLAREM II, not restated here. Art. 3.2.3 § 1 requires the coordinator to have the qualifications and competences for the art. 3.2.2 tasks.","Joint coordinators (§ 4, second paragraph, and § 5) are recorded in lk-83095565-0069-4baf-8f81-9b74e200b3d9. The operative designation (letters in the classification list), the exemptions, the coordinator's tasks, training and reporting are in VLAREM II as replaced by the Government decree of 1 October 2026; see lk-3a982ea7-113f-4006-8d6f-d93051bd2e7a, lk-5ac71299-6e0b-4c6e-930e-5a045d314341, lk-9aa831af-7eb8-420f-aa47-0d41a7c38b0a, lk-dfab9e5d-a879-477a-96cd-3585ea3241a5, lk-77a37ed6-82da-44a7-aaaa-048b9f12c3cf and lk-8af59d96-0650-48cf-8368-a91e046d33e5. The VLAREM II exemptions were not compared with § 1.","The operator's support duty (art. 3.2.4) and the coordinator's protection against disadvantage (art. 3.2.5) are recorded in lk-237e0aea-dd0a-4a86-af47-f9514ba536e4 and lk-2416242c-e4aa-4986-bc77-60236e74cf18.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions.","LR5 improvement 2026-12-16: split from the compound record lk-6fc575bc-4dd4-40a6-a0f5-3886b473d1be, which two blind LR5 reviews (run-lr5-opus-w22-ecb0-a and -b, ATOMICITY, MAJOR) found joined independently amendable rules with different triggers or consequences. This successor records the appointment duty of art. 3.2.1 §§ 1-3 with its three alternative triggers and the Government exemption power, and dates it with the archived amending decree of 10 July 2026 (arts. 5 and 23). Quotations come from the original or from the same archived article, re-read in the archived text; the original keeps its text, evidence and history."],"relationships":[{"type":"SPLIT_FROM","target":"lk-6fc575bc-4dd4-40a6-a0f5-3886b473d1be","evidenceIds":["e2","e3","e4"],"note":"Atomic successor: the appointment duty of art. 3.2.1, which the original stated first."}]}
```

## lk-5f6e1832-311f-4b6f-96d9-50b8e827d823

- inputSha256: `090683db19db0398548d9e7d62fdc62c5ef623bdd86ad589487dbe6c9db7a0ba`
- dependencyDigests: `{"lk-70015619-4f26-4909-8d8f-ab850f25c646": "442c1471934ba5ebe72df9f65cc7f6c01faff53c0405e338acb9c7287e752014", "lk-b87d920d-5f09-43a2-ad79-8b7cc37f0daa": "ab6a2e304047b1ac9f3f0c7db2b7281cc504df5781b164e06d078e7a9feb18d9", "lk-cc9dabfc-c795-4a70-9abf-4275a6f469cb": "fa41fb0bd898f0476e2d2b2a109d8a4796508f0b6af5bd20433c0c6c2c24ea49"}`
- passages: brussels-brudalex-2016/p-4af54cb81c573440ef962d58 (context), brussels-brudalex-2016/p-f0f9987fce4c41dd4bedde18 (cited), brussels-brudalex-2016/p-6c6119eeb7a4a70e2a61e28b (context), brussels-brudalex-2016/p-ffa04b194e33f2685d9064d1 (context), brussels-brudalex-2016/p-988c73ae428f0b4152ed934a (cited), brussels-brudalex-2016/p-88fa75306343117f24b960be (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5f6e1832-311f-4b6f-96d9-50b8e827d823","kind":"obligation","title":"Brudalex art. 4.8.3 §§ 1-4 (crushers, inserted by the decree of 24 October 2024, in force from 1 August 2025): an applicant for an environmental permit (or its renewal) for a fixed crusher under art. 4.8.2 § 1, or for a registration under art. 4.8.2 § 2, adds to the application the additional form made available by Bruxelles Environnement, whose minimum content is set in annex 20; an applicant for a permit or registration for crushing activities of recycled aggregates meets art. 3.1.3, while art. 3.1.4 §§ 1 and 2 do not apply","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-f0f9987fce4c41dd4bedde18","quote":"Art. 4.8.3. [1 Toelatingsaanvraag\n§ 1. De aanvrager van een milieuvergunning of de verlenging ervan, zoals bepaald in artikel 4.8.2, § 1, voegt aan de aanvraag het bijkomend formulier toe dat Leefmilieu Brussel ter beschikking stelt.\n§ 2. De aanvrager van een registratie, zoals bepaald in artikel 4.8.2, § 2, voegt aan de aanvraag het bijkomend formulier toe dat Leefmilieu Brussel ter beschikking stelt.\n§ 3. De minimale inhoud van het formulier opgenomen in paragrafen 1 en 2 is vastgelegd in bijlage 20 van huidig besluit."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-f0f9987fce4c41dd4bedde18","quote":"De aanvrager van een milieuvergunning of een registratie met het oog op breekactiviteiten van gerecycleerde granulaten voldoet aan de bepalingen vermeld in artikel 3.1.3. Paragrafen 1 en 2 van artikel 3.1.4 zijn niet van toepassing."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"Art. 4.8.1. [1 § 1. Dit hoofdstuk is van toepassing op de productie en het gebruik van gerecycleerde granulaten die op duurzame wijze toegepast worden en die:\n1. verwerkt worden in een ander materiaal met behulp van een bindmiddel, of;\n2. zich niet vermengen met de bodem."},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-f0f9987fce4c41dd4bedde18","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>"},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"§ 5. Een tijdelijke toepassing van gerecycleerde granulaten op een werf is toegestaan op voorwaarde dat:"},{"id":"e6","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"§ 6. De gerecycleerde granulaten toegepast volgens de bepalingen van hoofdstuk 9 van titel IV voldoen aan huidig hoofdstuk, met uitzondering van onderafdeling 1 van afdeling 4 en artikelen 4.8.16 en 4.8.17, en aan hoofdstuk 9."},{"id":"e7","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"§ 7. Tenzij anders of specifiek bepaald, zijn titels I en III van toepassing.]1"}],"actor":{"text":"Applicant for an environmental permit or its renewal for a fixed crusher (art. 4.8.2 § 1), or for a registration of a mobile or out-of-region crusher (art. 4.8.2 § 2).","evidenceIds":["e1"]},"action":{"text":"Adds Bruxelles Environnement's additional form (minimum content in annex 20) to the application and meets the conditions of art. 3.1.3.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The application concerns crushing activities of recycled aggregates under art. 4.8.2.","evidenceIds":["e1","e2"]},{"text":"Scope: chapter 8 of Title IV applies under art. 4.8.1 § 1 to the production and use of recycled aggregates applied durably that are either bound in another material with a binder or do not mix with the soil; § 5 also allows their temporary use on a worksite where they meet sections 4 and 5 of the chapter; and by § 6 recycled aggregates applied under chapter 9 of Title IV (use in or on the soil) also comply with chapter 8, except subsection 1 of section 4 and arts. 4.8.16-4.8.17. Section 2 (arts. 4.8.2-4.8.3, authorisations for producing recycled aggregates with a crusher) is not among the § 6 exceptions, so it also covers crushers producing aggregates for use in or on the soil under chapter 9. By § 7, titles I and III apply unless otherwise provided.","evidenceIds":["e3","e5","e6","e7"]}],"exceptions":[{"text":"Art. 3.1.4 §§ 1 and 2 do not apply to these applicants.","evidenceIds":["e2"]}],"timing":[{"text":"In force from 1 August 2025 (inserted by the decree of 24 October 2024, art. 2).","evidenceIds":["e4"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Whether the article is unchanged on 16 December 2026 was not verified beyond that consolidation; the own transitional provisions of the amending decree of 24 October 2024 are not in the consolidation and were not read.","The form itself is guidance material of Bruxelles Environnement and is not archived; annex 20 (minimum content) is not in the archived copy, so its content is unknown. Art. 3.1.3 (same source, passage p-ffd2d005368bc30435023c4a, read, not quoted) sets the applicant conditions, transporters excepted: a legal person is incorporated under the law of an EEA member state, is entered in the Crossroads Bank for Enterprises or the trade or professional register of its country of establishment, and counts among its directors, managers, persons who can bind the company or persons responsible for waste management only persons not deprived of their civil or political rights and not finally convicted in the last ten years of an offence that by its nature affects their professional integrity; a natural person is an EEA national, is so registered, is not deprived of civil or political rights and has no such conviction in the last ten years. Art. 3.1.4 §§ 1-2 were not restated.","LR5 improvement 2026-12-16: split from lk-f457ed41-dca2-4de8-b4e2-df6169a0e7b8 after both blind Opus initial reviews of package lp-874112277439f9c54183729c (run-lr5-opus-w20-8741-a f1 and -b f2, ATOMICITY) found that it joined the fixed-crusher permit, the registration of mobile and out-of-region crushers and the application requirements of art. 4.8.3; reviewer b (f1, SCOPE) found the chapter 8 scope of art. 4.8.1 § 1 missing, added here as a condition with a DEPENDS_ON edge to the scope record lk-b87d920d-5f09-43a2-ad79-8b7cc37f0daa. This record holds only art. 4.8.3 §§ 1-4 (application content and applicant conditions).","LR5 improvement 2026-12-16: the blind Opus final review run-lr5-opus-w20-g5-fb (f1, MAJOR) found the scope condition too narrow because it stated chapter 8 only through art. 4.8.1 § 1; verified in the archived art. 4.8.1 (passage p-988c73ae428f0b4152ed934a) that § 5 allows temporary worksite use and § 6 brings recycled aggregates applied under chapter 9 (in or on the soil) under chapter 8 except subsection 1 of section 4 and arts. 4.8.16-4.8.17, so section 2 (arts. 4.8.2-4.8.3) is not excepted. The scope condition now states §§ 1, 5, 6 and 7 with quoted evidence and no longer leaves crushing for chapter 9 uses undecided.","LR5 improvement 2026-12-16: the art. 3.1.3 summary in the limitations was incomplete (g5-fa f1, MINOR, and the MINOR part of g5-fb f1); it now lists all conditions of the archived article.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"authorityType":"LEGISLATION","legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2025-08-01","evidenceIds":["e4"],"note":"Inserted by the Brussels Government decree of 24 October 2024, art. 2; Justel gives entry into force on 1 August 2025."},"verifiedOn":"2026-12-16"},"relationships":[{"type":"SPLIT_FROM","target":"lk-f457ed41-dca2-4de8-b4e2-df6169a0e7b8","evidenceIds":["e1","e2"],"note":"Atomic successor: art. 4.8.3 §§ 1-4 (application form and applicant conditions)."},{"type":"DEPENDS_ON","target":"lk-b87d920d-5f09-43a2-ad79-8b7cc37f0daa","evidenceIds":["e3","e6"],"note":"Chapter 8 scope (art. 4.8.1, target record for §§ 1-5): the crusher duties concern the production of recycled aggregates covered by the chapter; § 6 (quoted here, not covered by the target) extends the chapter, including section 2, to aggregates applied under chapter 9."},{"type":"DEPENDS_ON","target":"lk-cc9dabfc-c795-4a70-9abf-4275a6f469cb","evidenceIds":["e1"],"note":"§ 1 applies to the permit application for a fixed crusher under art. 4.8.2 § 1 (target record)."},{"type":"DEPENDS_ON","target":"lk-70015619-4f26-4909-8d8f-ab850f25c646","evidenceIds":["e1"],"note":"§ 2 applies to the registration application under art. 4.8.2 § 2 (target record)."}]}
```

## lk-70015619-4f26-4909-8d8f-ab850f25c646

- inputSha256: `442c1471934ba5ebe72df9f65cc7f6c01faff53c0405e338acb9c7287e752014`
- dependencyDigests: `{"lk-b87d920d-5f09-43a2-ad79-8b7cc37f0daa": "ab6a2e304047b1ac9f3f0c7db2b7281cc504df5781b164e06d078e7a9feb18d9"}`
- passages: brussels-brudalex-2016/p-88fa75306343117f24b960be (cited), brussels-brudalex-2016/p-4af54cb81c573440ef962d58 (cited), brussels-brudalex-2016/p-f0f9987fce4c41dd4bedde18 (cited), brussels-brudalex-2016/p-ffa04b194e33f2685d9064d1 (context), brussels-brudalex-2016/p-988c73ae428f0b4152ed934a (cited), brussels-brudalex-2016/p-6c6119eeb7a4a70e2a61e28b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-70015619-4f26-4909-8d8f-ab850f25c646","kind":"obligation","title":"Brudalex art. 4.8.2 § 2 (crushers, inserted by the decree of 24 October 2024, in force from 1 August 2025): within the scope of chapter 8 on recycled aggregates (art. 4.8.1 §§ 1, 5 and 6, including aggregates for use in or on the soil under chapter 9), a natural or legal person who operates a mobile crusher on a building and demolition site in the Brussels-Capital Region, or a mobile or fixed crusher outside the Region and wants end-of-waste status for recycled aggregates used in the Region, registers under the conditions of the environmental-permits ordinance and of art. 4.8.3","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-4af54cb81c573440ef962d58","quote":"§ 2. Laat zich registreren volgens de voorwaarden van de ordonnantie betreffende de milieuvergunningen en de voorwaarden van artikel 4.8.3, de natuurlijke of rechtspersoon die:\n1. een mobiele breker op een bouw- en sloopwerf uitbaat binnen het Brussels Hoofdstedelijk Gewest;\n2. een mobiele of vaste breker uitbaat buiten het Brussels Hoofdstedelijk Gewest en die de einde-afvalfase wil bekomen voor gerecycleerde granulaten voor gebruik in het Brussels Hoofdstedelijk Gewest.]1"},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"Art. 4.8.1. [1 § 1. Dit hoofdstuk is van toepassing op de productie en het gebruik van gerecycleerde granulaten die op duurzame wijze toegepast worden en die:\n1. verwerkt worden in een ander materiaal met behulp van een bindmiddel, of;\n2. zich niet vermengen met de bodem."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-88fa75306343117f24b960be","quote":"Afdeling 2. [1 - Toelatingen voor de productie van gerecycleerde granulaten met behulp van een breker]1"},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-f0f9987fce4c41dd4bedde18","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>"},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"§ 5. Een tijdelijke toepassing van gerecycleerde granulaten op een werf is toegestaan op voorwaarde dat:"},{"id":"e6","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"§ 6. De gerecycleerde granulaten toegepast volgens de bepalingen van hoofdstuk 9 van titel IV voldoen aan huidig hoofdstuk, met uitzondering van onderafdeling 1 van afdeling 4 en artikelen 4.8.16 en 4.8.17, en aan hoofdstuk 9."},{"id":"e7","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"§ 7. Tenzij anders of specifiek bepaald, zijn titels I en III van toepassing.]1"}],"actor":{"text":"A natural or legal person operating a mobile crusher on a building and demolition site in Brussels (for example a demolition contractor), or operating a mobile or fixed crusher outside Brussels and seeking end-of-waste status for recycled aggregates used in Brussels.","evidenceIds":["e1"]},"action":{"text":"Registers under the conditions of the environmental-permits ordinance and of art. 4.8.3.","evidenceIds":["e1"]},"conditions":[{"text":"Case 1: mobile crusher operated on a building and demolition site in the Brussels-Capital Region. Case 2: mobile or fixed crusher operated outside the Region, where the operator wants end-of-waste status for recycled aggregates for use in the Region.","evidenceIds":["e1"]},{"text":"Scope: chapter 8 of Title IV applies under art. 4.8.1 § 1 to the production and use of recycled aggregates applied durably that are either bound in another material with a binder or do not mix with the soil; § 5 also allows their temporary use on a worksite where they meet sections 4 and 5 of the chapter; and by § 6 recycled aggregates applied under chapter 9 of Title IV (use in or on the soil) also comply with chapter 8, except subsection 1 of section 4 and arts. 4.8.16-4.8.17. Section 2 (arts. 4.8.2-4.8.3, authorisations for producing recycled aggregates with a crusher) is not among the § 6 exceptions, so it also covers crushers producing aggregates for use in or on the soil under chapter 9. By § 7, titles I and III apply unless otherwise provided.","evidenceIds":["e2","e3","e5","e6","e7"]}],"timing":[{"text":"In force from 1 August 2025 (inserted by the decree of 24 October 2024, art. 2).","evidenceIds":["e4"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Whether the article is unchanged on 16 December 2026 was not verified beyond that consolidation; the own transitional provisions of the amending decree of 24 October 2024 are not in the consolidation and were not read.","The registration conditions of the environmental-permits ordinance of 5 June 1997 are not archived. Art. 4.8.4 (future law from 13 August 2027, recorded in lk-41befcf4-e1af-4d46-a39e-77d89d33971a) adds that a mobile crusher on a building or demolition site processes only rubble from that site. The application requirements of art. 4.8.3 are separate records (lk-5f6e1832-311f-4b6f-96d9-50b8e827d823, lk-0e477f84-9dd6-4184-a93d-bdb75cd820e5).","LR5 improvement 2026-12-16: split from lk-f457ed41-dca2-4de8-b4e2-df6169a0e7b8 after both blind Opus initial reviews of package lp-874112277439f9c54183729c (run-lr5-opus-w20-8741-a f1 and -b f2, ATOMICITY) found that it joined the fixed-crusher permit, the registration of mobile and out-of-region crushers and the application requirements of art. 4.8.3; reviewer b (f1, SCOPE) found the chapter 8 scope of art. 4.8.1 § 1 missing, added here as a condition with a DEPENDS_ON edge to the scope record lk-b87d920d-5f09-43a2-ad79-8b7cc37f0daa. This record holds only art. 4.8.2 § 2.","LR5 improvement 2026-12-16: the blind Opus final reviews run-lr5-opus-w20-g4-fa (f1, MAJOR) and -g4-fb (f1, MINOR) found the scope condition too narrow because it stated chapter 8 only through art. 4.8.1 § 1; verified in the archived art. 4.8.1 (passage p-988c73ae428f0b4152ed934a) that § 5 allows temporary worksite use and § 6 brings recycled aggregates applied under chapter 9 (in or on the soil) under chapter 8 except subsection 1 of section 4 and arts. 4.8.16-4.8.17, so section 2 (arts. 4.8.2-4.8.3) is not excepted. The scope condition now states §§ 1, 5, 6 and 7 with quoted evidence and no longer leaves crushing for chapter 9 uses undecided.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"authorityType":"LEGISLATION","legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2025-08-01","evidenceIds":["e4"],"note":"Inserted by the Brussels Government decree of 24 October 2024, art. 2; Justel gives entry into force on 1 August 2025."},"verifiedOn":"2026-12-16"},"relationships":[{"type":"SPLIT_FROM","target":"lk-f457ed41-dca2-4de8-b4e2-df6169a0e7b8","evidenceIds":["e1"],"note":"Atomic successor: art. 4.8.2 § 2 (registration of mobile and out-of-region crushers)."},{"type":"DEPENDS_ON","target":"lk-b87d920d-5f09-43a2-ad79-8b7cc37f0daa","evidenceIds":["e2","e6"],"note":"Chapter 8 scope (art. 4.8.1, target record for §§ 1-5): the crusher duties concern the production of recycled aggregates covered by the chapter; § 6 (quoted here, not covered by the target) extends the chapter, including section 2, to aggregates applied under chapter 9."}]}
```

## lk-783027f4-8a6a-4c86-9020-33f16ea58c08

- inputSha256: `14acf16d3e582dbe03e4e0e30118dfe4d00d37ddd9075d26375b5061172f6330`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-d06f68e6f91a5127c2d98cd6 (context), flemish-vlarem-ii-1995/p-3c3aced08615a1cc32c86673 (cited), flemish-vlarem-ii-1995/p-c4c3a4e6ec867ac8165b6d9a (context), flemish-vlarem-ii-1995/p-f6480546b3323e0e3525f091 (context), flemish-vlarem-ii-1995/p-28136c51a8ff752e516df673 (cited), flemish-vlarem-ii-1995/p-dfc476515043af462dff1c4d (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-9691dbddea79ed479596f1e5 (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ed608898a619ca194c9ecd1c (cited), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ee0280d08b9e5c6b36bd2608 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-783027f4-8a6a-4c86-9020-33f16ea58c08","kind":"obligation","title":"VLAREM II art. 5.60.3, § 4 (version from 1 April 2019), rubric 60 pit fillings: unless the environmental permit provides otherwise, the operator keeps a register recording for each delivery of non-polluted soil materials at least the sequence number, date and hour, provenance and origin, carrier, quantity delivered and remarks on the load including refused loads","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3c3aced08615a1cc32c86673","versionStart":"2019-04-01","quote":"§ 4. Tenzij het anders bepaald is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, houdt de exploitant een register bij waarin ten minste de volgende gegevens worden genoteerd over de aanvoer van de niet-verontreinigde bodemmaterialen :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3c3aced08615a1cc32c86673","versionStart":"2019-04-01","quote":"1° het volgnummer, de datum en het uur van de aanvoer;\n2° de herkomst en de oorsprong;\n3° de vervoerder;\n4° de aangevoerde hoeveelheid;\n5° opmerkingen over de aangevoerde partij, met inbegrip van de geweigerde vrachten, als dat van toepassing is."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28136c51a8ff752e516df673","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen, ingedeeld onder rubriek 60 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Het diepste punt van de onderkant van de put bevindt zich op minimaal 1,5 m beneden het maaiveld. Hierbij wordt gekeken naar het diepste punt op het moment vóór de eerste opvulling."},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"60. | 1° | | met een capaciteit van 1000 tot en met 10.000 m³ | | 2"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"60. | 2° | | met een capaciteit van meer dan 10.000 m³ | | 1"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Opmerking: Als afvalstoffen worden gebruikt voor de opvulling, geldt rubriek 2."},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Onder deze rubriek valt niet het gebruik van bodemmaterialen in het kader van functionele ophogingen en aanvullingen die worden uitgevoerd boven het maaiveld met als doel terreinen bouwrijp te maken of een grond- of bouwwerk te realiseren."},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Het volledig of gedeeltelijk opvullen met bodemmaterialen die voldoen aan de voorwaarden voor het gebruik als bodem, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007, van constructies die zich onder het maaiveld bevinden en die (al dan niet tijdelijk) vrij komen te liggen in het kader van bouw- of sloopwerken (bijvoorbeeld kelders) vallen niet onder deze rubriek."},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"volledig of gedeeltelijk opvullen van groeven, graverijen en andere putten Voor de toepassing van deze rubriek wordt met put bedoeld: een diepte die in de grond gemaakt is (met inbegrip van waterplassen en vijvers), al dan niet waterhoudend."}],"actor":{"text":"The operator of an installation classified under rubric 60 that wholly or partly fills a quarry, excavation or other pit.","evidenceIds":["e1","e3"]},"action":{"text":"Keeps a register in which at least the listed data on each delivery of non-polluted soil materials are recorded.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Scope: chapter 5.60 of VLAREM II applies only to installations classified under rubric 60 of the classification list (art. 5.60.1).","evidenceIds":["e3"]},{"text":"Rubric 60 (version from 3 November 2026) covers the whole or partial filling of quarries, excavations and other pits, a pit being a hollow made in the ground (including water bodies and ponds, with or without water) whose deepest point, measured before the first filling, lies at least 1.5 m below ground level; capacity 1,000 to 10,000 m³ is class 2 and more than 10,000 m³ class 1. The rubric lists no class below 1,000 m³.","evidenceIds":["e10","e4","e5","e6"]}],"exceptions":[{"text":"The environmental permit for the operation of the classified installation provides otherwise.","evidenceIds":["e1"]},{"text":"Not rubric 60 (and so not chapter 5.60): filling with waste, which falls under rubric 2.","evidenceIds":["e7"]},{"text":"Not rubric 60: the use of soil materials for functional raising and backfilling above ground level to make land ready for building or to build an earthwork or building.","evidenceIds":["e8"]},{"text":"Not rubric 60: filling, with soil materials that meet the Soil Decree and VLAREBO conditions for use as soil, of below-ground structures (for example cellars) exposed, temporarily or not, during building or demolition works. Backfilling such a structure during building or demolition works with soil fit for use is therefore not a rubric 60 filling.","evidenceIds":["e9"]}],"timing":[{"text":"Each delivery is entered with its date and hour.","evidenceIds":["e2"]}],"quantities":[{"text":"Minimum register fields per delivery: sequence number, date and hour; provenance and origin; carrier; quantity delivered; remarks on the load, including refused loads where applicable.","evidenceIds":["e2"]}],"limitations":["LR5 improvement 2026-12-16: split from the compound record lk-0eb3ad8f-ba22-4b86-89d6-a226dabcc395 after the blind Opus initial reviews of package lp-65ef1edd8fa7c600a0cb3ef8 (sessions run-lr5-opus-w19-65ef-a and run-lr5-opus-w19-65ef-b); this successor holds only § 4. It is also the surviving record for the § 4 part of lk-501532f6-85d9-4289-85fd-06bbff45140b (package lp-532444defb52af1c39d4d0dc, sessions run-lr5-opus-w19-5324-a and run-lr5-opus-w19-5324-b), which stated the same rule and is retired as MERGED into lk-8c77a728-0fdd-4533-92af-0dba058a63ab and this record.","Force (checked 2026-12-16): the Codex Vlaanderen copies of VLAREM II of 10 and 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-10 and -2026-12-13; art. 5.60.3: passages p-e40e07145333a5c3d05bfea8 and p-ac6e17dea0cdbb1a9dcd058c; art. 5.60.1: passages p-6ff7f8fd95e7e24cd0dc8e2b and p-a9623a5508c473317d0b3977) list art. 5.60.3 and art. 5.60.1 in the version from 1 April 2019 (art. 5.60.1: undated version) with no end date and no later or future version, and their article text is identical to the quoted copy. The authentic Belgian Official Gazette text and the amending decrees were not read.","Art. 5.60.1 (scope): the archived copies show no start date for its version ('(vanaf )'); its bracketed note says it was inserted by the decree of 31 May 2002, art. 4, in force 29 June 2002, and the chapter heading was replaced by the decree of 16 May 2014, art. 415, in force 4 October 2014 (table of contents passage p-1b493723d3a4f33914d905eb). A search of the 13 December 2026 Codex copy for references to chapter 5.60 found no transitional rule for existing installations.","The classification-list rows are quoted from the per-rubric Codex source flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 (Codex article version 1553172, from 3 November 2026, no end date), whose rows keep their columns; the Codex copy of 13 December 2026 lists the same annex part in its version from 3 November 2026 with no later version (table of contents passage p-163d5435da6cc55abca26505 or p-bc153c37fcd7fc92ab859d2b). Whether a given installation is classified, and in which class, depends on facts (capacity, depth, material, permanence) that the company or its permit establishes; Flie must not conclude that a company or site is classified.","The article sets no retention period or form for the register. Personal data: the register asks for the carrier (vervoerder); Flie should record the carrier company, not a driver's identity, unless the company needs more for a defined purpose.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines, and it does not establish that a company, site or installation is covered or complies."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0eb3ad8f-ba22-4b86-89d6-a226dabcc395","evidenceIds":["e1"],"note":"Atomic successor for art. 5.60.3, § 4 (delivery register)."},{"type":"MERGED_FROM","target":"lk-501532f6-85d9-4289-85fd-06bbff45140b","evidenceIds":["e1","e2"],"note":"lk-501532f6-85d9-4289-85fd-06bbff45140b stated art. 5.60.3, § 4 together with § 2 with the same quotations; its § 4 part is merged into this record."}]}
```

## lk-8c77a728-0fdd-4533-92af-0dba058a63ab

- inputSha256: `2fc07d960ec898ac826cd36ed381263c2add7e744baf7b5fe3aa15f28dffc31a`
- dependencyDigests: `{"lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385": "b3190b43b30405ea083b2a7af868f6592097d3426dc6a2967485c5a697df5cd1"}`
- passages: flemish-vlarem-ii-1995/p-3a6d192b84dcdb5e83ea6b86 (context), flemish-vlarem-ii-1995/p-59ce9ca44525dc3de2016390 (cited), flemish-vlarem-ii-1995/p-d06f68e6f91a5127c2d98cd6 (context), flemish-vlarem-ii-1995/p-f6480546b3323e0e3525f091 (context), flemish-vlarem-ii-1995/p-28136c51a8ff752e516df673 (cited), flemish-vlarem-ii-1995/p-dfc476515043af462dff1c4d (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-9691dbddea79ed479596f1e5 (context), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ed608898a619ca194c9ecd1c (cited), flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03/p-ee0280d08b9e5c6b36bd2608 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8c77a728-0fdd-4533-92af-0dba058a63ab","kind":"obligation","title":"VLAREM II art. 5.60.3, § 2 (version from 1 April 2019), rubric 60 pit fillings: soil materials may be accepted only if they are non-polluted soil materials under art. 5.60.2, all provisions of VLAREBO title III, chapter XIII are complied with, and their origin is known and their composition established; on delivery their conformity with the intended use is checked, with representative sampling and analysis where relevant (no permit reservation in the text)","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-59ce9ca44525dc3de2016390","versionStart":"2019-04-01","quote":"§ 2. De bodemmaterialen mogen in de inrichting alleen worden aanvaard als aan al de volgende voorwaarden is voldaan :"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-59ce9ca44525dc3de2016390","versionStart":"2019-04-01","quote":"1° het betreft niet-verontreinigde bodemmaterialen als vermeld in artikel 5.60.2;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-59ce9ca44525dc3de2016390","versionStart":"2019-04-01","quote":"2° alle bepalingen van titel III, hoofdstuk XIII, van het VLAREBO-besluit van 14 december 2007 zijn nageleefd;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-59ce9ca44525dc3de2016390","versionStart":"2019-04-01","quote":"3° de oorsprong en herkomst van de bodemmaterialen zijn bekend en de samenstelling ervan is vastgelegd."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-59ce9ca44525dc3de2016390","versionStart":"2019-04-01","quote":"Bij de aanvoer van de bodemmaterialen wordt de conformiteit van de aangevoerde bodemmaterialen met het beoogde gebruik nagegaan. Als dat relevant is, worden de aangevoerde bodemmaterialen daarvoor op een representatieve wijze bemonsterd en geanalyseerd."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28136c51a8ff752e516df673","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen, ingedeeld onder rubriek 60 van de indelingslijst."},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Het diepste punt van de onderkant van de put bevindt zich op minimaal 1,5 m beneden het maaiveld. Hierbij wordt gekeken naar het diepste punt op het moment vóór de eerste opvulling."},{"id":"e8","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"60. | 1° | | met een capaciteit van 1000 tot en met 10.000 m³ | | 2"},{"id":"e9","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"60. | 2° | | met een capaciteit van meer dan 10.000 m³ | | 1"},{"id":"e10","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Opmerking: Als afvalstoffen worden gebruikt voor de opvulling, geldt rubriek 2."},{"id":"e11","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Onder deze rubriek valt niet het gebruik van bodemmaterialen in het kader van functionele ophogingen en aanvullingen die worden uitgevoerd boven het maaiveld met als doel terreinen bouwrijp te maken of een grond- of bouwwerk te realiseren."},{"id":"e12","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"Het volledig of gedeeltelijk opvullen met bodemmaterialen die voldoen aan de voorwaarden voor het gebruik als bodem, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007, van constructies die zich onder het maaiveld bevinden en die (al dan niet tijdelijk) vrij komen te liggen in het kader van bouw- of sloopwerken (bijvoorbeeld kelders) vallen niet onder deze rubriek."},{"id":"e13","sourceId":"flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03","passageId":"p-ed608898a619ca194c9ecd1c","versionId":"1553172","versionStart":"2026-11-03","quote":"volledig of gedeeltelijk opvullen van groeven, graverijen en andere putten Voor de toepassing van deze rubriek wordt met put bedoeld: een diepte die in de grond gemaakt is (met inbegrip van waterplassen en vijvers), al dan niet waterhoudend."}],"actor":{"text":"The operator of an installation classified under rubric 60 that wholly or partly fills a quarry, excavation or other pit.","evidenceIds":["e1","e6"]},"action":{"text":"Accepts soil materials only when all three acceptance conditions are met, and checks on delivery that the delivered soil materials conform to the intended use, sampling and analysing them representatively where relevant.","evidenceIds":["e1","e5"]},"conditions":[{"text":"All three conditions must be met: (1) the soil materials are non-polluted soil materials as referred to in art. 5.60.2; (2) all provisions of title III, chapter XIII of the VLAREBO decree of 14 December 2007 are complied with; (3) the origin and provenance of the soil materials are known and their composition is established.","evidenceIds":["e1","e2","e3","e4"]},{"text":"Scope: chapter 5.60 of VLAREM II applies only to installations classified under rubric 60 of the classification list (art. 5.60.1).","evidenceIds":["e6"]},{"text":"Rubric 60 (version from 3 November 2026) covers the whole or partial filling of quarries, excavations and other pits, a pit being a hollow made in the ground (including water bodies and ponds, with or without water) whose deepest point, measured before the first filling, lies at least 1.5 m below ground level; capacity 1,000 to 10,000 m³ is class 2 and more than 10,000 m³ class 1. The rubric lists no class below 1,000 m³.","evidenceIds":["e13","e7","e8","e9"]}],"exceptions":[{"text":"Not rubric 60 (and so not chapter 5.60): filling with waste, which falls under rubric 2.","evidenceIds":["e10"]},{"text":"Not rubric 60: the use of soil materials for functional raising and backfilling above ground level to make land ready for building or to build an earthwork or building.","evidenceIds":["e11"]},{"text":"Not rubric 60: filling, with soil materials that meet the Soil Decree and VLAREBO conditions for use as soil, of below-ground structures (for example cellars) exposed, temporarily or not, during building or demolition works. Backfilling such a structure during building or demolition works with soil fit for use is therefore not a rubric 60 filling.","evidenceIds":["e12"]}],"timing":[{"text":"The conformity check takes place at the delivery of the soil materials.","evidenceIds":["e5"]}],"limitations":["LR5 improvement 2026-12-16: split from the compound record lk-0eb3ad8f-ba22-4b86-89d6-a226dabcc395 after the blind Opus initial reviews of package lp-65ef1edd8fa7c600a0cb3ef8 (sessions run-lr5-opus-w19-65ef-a and run-lr5-opus-w19-65ef-b); this successor holds only § 2. It is also the surviving record for the § 2 part of lk-501532f6-85d9-4289-85fd-06bbff45140b (package lp-532444defb52af1c39d4d0dc, sessions run-lr5-opus-w19-5324-a and run-lr5-opus-w19-5324-b), which stated the same rule and is retired as MERGED into this record and lk-783027f4-8a6a-4c86-9020-33f16ea58c08. § 2 contains no reservation for the environmental permit, unlike §§ 3 and 4.","Force (checked 2026-12-16): the Codex Vlaanderen copies of VLAREM II of 10 and 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-10 and -2026-12-13; art. 5.60.3: passages p-e40e07145333a5c3d05bfea8 and p-ac6e17dea0cdbb1a9dcd058c; art. 5.60.1: passages p-6ff7f8fd95e7e24cd0dc8e2b and p-a9623a5508c473317d0b3977) list art. 5.60.3 and art. 5.60.1 in the version from 1 April 2019 (art. 5.60.1: undated version) with no end date and no later or future version, and their article text is identical to the quoted copy. The authentic Belgian Official Gazette text and the amending decrees were not read.","Art. 5.60.1 (scope): the archived copies show no start date for its version ('(vanaf )'); its bracketed note says it was inserted by the decree of 31 May 2002, art. 4, in force 29 June 2002, and the chapter heading was replaced by the decree of 16 May 2014, art. 415, in force 4 October 2014 (table of contents passage p-1b493723d3a4f33914d905eb). A search of the 13 December 2026 Codex copy for references to chapter 5.60 found no transitional rule for existing installations.","The classification-list rows are quoted from the per-rubric Codex source flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 (Codex article version 1553172, from 3 November 2026, no end date), whose rows keep their columns; the Codex copy of 13 December 2026 lists the same annex part in its version from 3 November 2026 with no later version (table of contents passage p-163d5435da6cc55abca26505 or p-bc153c37fcd7fc92ab859d2b). Whether a given installation is classified, and in which class, depends on facts (capacity, depth, material, permanence) that the company or its permit establishes; Flie must not conclude that a company or site is classified.","Non-polluted soil materials are those of art. 5.60.2 (operator rule in lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385). VLAREBO title III, chapter XIII ('Het gebruik en de traceerbaarheid van bodemmaterialen', replaced from 1 April 2019) and its section IV on traceability were not read for this record; the documents a delivering contractor must hand over follow from those provisions, not from this article. What counts as 'relevant' for sampling is not defined in the paragraph.","For Flie: a contractor delivering excavated soil to such an installation may record the delivery and the soil-movement documents as company-entered data; Flie must not decide that soil is non-polluted or conforming.","Research proposition only, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions, exceptions or deadlines, and it does not establish that a company, site or installation is covered or complies."],"relationships":[{"type":"SPLIT_FROM","target":"lk-0eb3ad8f-ba22-4b86-89d6-a226dabcc395","evidenceIds":["e1"],"note":"Atomic successor for art. 5.60.3, § 2 (acceptance conditions and conformity check)."},{"type":"MERGED_FROM","target":"lk-501532f6-85d9-4289-85fd-06bbff45140b","evidenceIds":["e1","e5"],"note":"lk-501532f6-85d9-4289-85fd-06bbff45140b stated art. 5.60.3, § 2 together with § 4 with the same quotations; its § 2 part is merged into this record."},{"type":"DEPENDS_ON","target":"lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385","evidenceIds":["e2"],"note":"Condition 1° refers to the non-polluted soil materials of art. 5.60.2, stated in lk-e190dba2-f7b8-4b78-8cf2-1c9301b0a385."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e7","e1","e6"],"note":"Latest start among the parts the record relies on: the classification list (annex 1, rubric 60), which sets the scope, is quoted in its version from 3 November 2026. Art. 5.60.3 stands in the archived Codex Vlaanderen in its version from 1 April 2019, so for the main rule the date is later than strictly necessary. The scope article 5.60.1 has no version date in the Codex, but its own marker says that it was inserted with effect from 29 June 2002. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-944c1352-d9b8-4010-977c-fce0a8ebe086

- inputSha256: `23b826eee887e7e7dc4864b8b7f27ba2fb101174b871217e92446c6988188384`
- dependencyDigests: `{"lk-690f254e-cdec-424f-aa1d-c1a61849b3f5": "5405ce6984f4a6fea43ff2728413e8ad43051dbbe38f0fb7f05cf3f55f13171a"}`
- passages: brussels-planning-code-cobat-2004/p-f7e96d9b8bc4728a3abe8db6 (cited), brussels-planning-code-cobat-2004/p-6cdfd03d113dd56f0741a8c4 (cited), brussels-planning-code-cobat-2004/p-43dfc1cd6c442368cb33d0c9 (context), brussels-planning-code-cobat-2004/p-7f073a4c4e5acbc039aa5e86 (context), brussels-planning-code-cobat-2004/p-84186d5fbbb3dd1c8bb9820d (context), brussels-planning-code-cobat-2004/p-62f595df2caef1ad2cdd0abf (cited), brussels-planning-code-cobat-2004/p-03724212f03e227ac65f67d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-944c1352-d9b8-4010-977c-fce0a8ebe086","kind":"deadline","title":"Brussels Planning Code art. 175/16, third paragraph and following: before filing an application for a certificate or permit for a project subject to an impact report, the applicant may ask the competent authority for an opinion on the information to be provided; the administration sends its opinion to the applicant and the authority within thirty days of receipt of the request and the authority gives its opinion within forty-five days; without the authority's opinion in time the applicant relies on the administration's opinion; the opinion does not prevent later requests for additional information (fourth paragraph), except that from 20 August 2026, in derogation from that rule, for a project concerning only renewable energy the scope and level of detail of the information may not be widened as a result of the opinion given","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-6cdfd03d113dd56f0741a8c4","quote":"De aanvrager kan, voorafgaandelijk aan de indiening van de aanvraag om attest of vergunning, de bevoegde overheid om advies vragen over de in het kader van de effectenevaluatieprocedure te verschaffen inlichtingen. Daartoe raadpleegt de bevoegde overheid het bestuur over de aard en de omvang van de vereiste inlichtingen. Het bestuur maakt zijn advies over aan de aanvrager en aan de bevoegde overheid binnen dertig dagen na de ontvangst van de aanvraag en de bevoegde overheid brengt haar advies uit binnen de vijfenveertig dagen na de ontvangst van de aanvraag."},{"id":"e2","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-f7e96d9b8bc4728a3abe8db6","quote":"Aan een effectenverslag worden onderworpen, de projecten vermeld in bijlage B van dit Wetboek die niet zijn vermeld in bijlage A."},{"id":"e3","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-6cdfd03d113dd56f0741a8c4","quote":"Bij ontstentenis van een advies van de bevoegde overheid binnen de toegestane termijn, baseert de aanvrager zich op het advies van het Bestuur."},{"id":"e4","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-6cdfd03d113dd56f0741a8c4","quote":"Het feit dat de bevoegde overheid een advies heeft uitgebracht over de in het kader van de effectenevaluatieprocedure te verschaffen inlichtingen, belet de bevoegde overheid of de bestuursorganen die in de effectenevaluatieprocedure tussenbeide komen niet om de bouwheer later te vragen bijkomende inlichtingen voor te leggen."},{"id":"e5","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-6cdfd03d113dd56f0741a8c4","quote":"In afwijking van het vierde lid mag het toepassingsgebied en het detailniveau van de informatie die in het kader van de effectenbeoordeling moet worden verstrekt, niet worden uitgebreid als gevolg van het uitgebrachte advies, in het geval van een project dat uitsluitend betrekking heeft op hernieuwbare energie."},{"id":"e6","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-6cdfd03d113dd56f0741a8c4","quote":"(2)<BESL 2026-07-09/28, art. 3, 032; Inwerkingtreding : 20-08-2026>"},{"id":"e7","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-6cdfd03d113dd56f0741a8c4","quote":"(1)<Ingevoegd bij ORD 2017-11-30/19, art. 125, 025; Inwerkingtreding : 01-09-2019>"},{"id":"e8","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-62f595df2caef1ad2cdd0abf","quote":"Voor de toepassing van dit Wetboek, worden de termijnen gerekend vanaf de dag na de dag van ontvangst van een akte, een aanvraag, een advies of een beroep, behalve wanneer bepaald is dat een termijn uitdrukkelijk begint te lopen vanaf een andere datum."},{"id":"e9","sourceId":"brussels-planning-code-cobat-2004","passageId":"p-62f595df2caef1ad2cdd0abf","quote":"De vervaldag, met inbegrip van de dag van de afsluiting van het openbaar onderzoek, wordt meegerekend in de termijn. Wanneer die dag evenwel een zaterdag, een zondag of een wettelijke feestdag is, wordt de vervaldag verschoven naar de eerstvolgende werkdag."}],"actor":{"text":"Applicant for a certificate or permit for a project subject to an impact report (annex B, not annex A); the competent authority and the administration give the opinions.","evidenceIds":["e1","e2"]},"action":{"text":"May, before filing the application, ask the competent authority for an opinion on the information to be provided in the impact assessment; the authority consults the administration on the nature and extent of the required information.","evidenceIds":["e1"]},"conditions":[{"text":"The request is optional ('kan') and is made before the application for a certificate or permit is filed.","evidenceIds":["e1"]}],"exceptions":[{"text":"In derogation from the fourth paragraph of art. 175/16 (the rule that the opinion does not prevent later requests for additional information, timing[2]), for a project that concerns only renewable energy the scope and level of detail of the information to be provided in the impact assessment may not be widened as a result of the opinion given (fifth paragraph, added by the Government decree of 9 July 2026, in force 20 August 2026). For such a project the competent authority and the bodies involved can therefore not use a later request to widen the scope or level of detail beyond the opinion.","evidenceIds":["e4","e5","e6"]}],"timing":[{"text":"The administration sends its opinion to the applicant and to the competent authority within thirty days of receipt of the request; the competent authority gives its opinion within forty-five days of receipt. Under art. 12/1 of the Code these periods run from the day after the day of receipt of the request; the expiry day is included and, if it falls on a Saturday, Sunday or public holiday, moves to the next working day.","evidenceIds":["e1","e8","e9"]},{"text":"If the competent authority gives no opinion within that period, the applicant relies on the administration's opinion.","evidenceIds":["e3"]},{"text":"The opinion does not prevent the competent authority or the bodies involved in the assessment from later asking the developer for additional information (fourth paragraph), except that from 20 August 2026, for a project concerning only renewable energy, the scope and level of detail of the information may not be widened as a result of the opinion given (fifth paragraph, derogating from the fourth).","evidenceIds":["e4","e5","e6"]}],"quantities":[{"text":"Thirty days (administration) and forty-five days (competent authority) from receipt of the request.","evidenceIds":["e1"]}],"limitations":["Archived Justel Dutch consolidation of the Brussels Planning Code (BWRO/CoBAT) of 9 April 2004, text updated to 27 October 2026 (SHA-256 35ad18cc…); the passages carry no version ID. The equally authentic French text and any amendment after 27 October 2026 were not checked. The extraction renders the section and degree signs and some accented letters as U+FFFD, so quotes stop before those characters or keep them as extracted.","The scoping paragraphs were inserted by ORD 2017-11-30/19, art. 125 (in force 1 September 2019); the renewable-energy derogation was added by the Government decree of 9 July 2026 (BESL 2026-07-09/28, art. 3), in force 20 August 2026 per the Justel marker. That amending decree itself is not archived. The derogation refers to 'het vierde lid'. In the archived Justel text art. 175/16 has four paragraphs before the 2026 addition, separated by line breaks: (1) the impact report with its elements 1° to 9°, (2) the Government's power to specify them, (3) the optional scoping opinion with the thirty- and forty-five-day periods and the fallback, (4) the rule that the opinion does not prevent later requests for additional information. The derogation therefore limits the fourth paragraph, the later-request rule, not the scoping-opinion rule. It bars widening the scope and level of detail; whether a later request for additional information that stays within the opinion's scope remains possible for a renewable-energy-only project is not settled by the text. The French text was not checked.","Time limits: art. 12/1 of the Code (archived, p-62f595df2caef1ad2cdd0abf; inserted by ORD 2009-05-14/09, in force 1 January 2010) counts periods from the day after the day of receipt of an act, request, opinion or appeal unless a period expressly starts from another date; the expiry day is included and an expiry on a Saturday, Sunday or public holiday moves to the next working day. The thirty- and forty-five-day periods of art. 175/16 are expressed in days, not working days.","The impact-report duty itself is record lk-690f254e-cdec-424f-aa1d-c1a61849b3f5.","LR5 improvement 2026-12-16 (run-lr5-opus-w21-ea76-imp): split from the compound record lk-3c93ce18-83b8-4e2c-b433-900bebec592c, which blind Opus initial reviews run-lr5-opus-w21-ea76-a and -b (package lp-ea76e0c1ad36a6848c4183c8) found joined the impact-report duty with this optional scoping procedure; this successor states the scoping opinion with its deadlines, the fallback on the administration's opinion, the later-request rule and the renewable-energy derogation in force 20 August 2026, quoted rather than only noted. Quotations re-read in p-6cdfd03d113dd56f0741a8c4 and p-f7e96d9b8bc4728a3abe8db6.","LR5 improvement 2026-12-16 (run-lr5-opus-w21-fy1-fix): blind Opus final reviews run-lr5-opus-w21-r1-fa and -fb (package lp-557c805789d562900b8780ec) found that the 2026 renewable-energy paragraph derogates from the fourth paragraph (the later-request rule), not from the scoping-opinion rule (MAJOR), and that the art. 12/1 counting rule was left unread (MINOR). Verified in the archived text (p-6cdfd03d113dd56f0741a8c4, p-62f595df2caef1ad2cdd0abf); title, exception, timing[0], timing[2] and the limitations on paragraph counting and time limits were corrected.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e7"],"note":"Scoping paragraphs inserted by ORD 2017-11-30/19, art. 125; the renewable-energy derogation applies from 20 August 2026 (e6)."},"applicationFrom":{"status":"KNOWN","value":"2019-09-01","evidenceIds":["e7"],"note":"Justel marker of art. 175/16; renewable-energy derogation from 2026-08-20."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text."},"verifiedOn":"2026-12-16"},"relationships":[{"type":"SPLIT_FROM","target":"lk-3c93ce18-83b8-4e2c-b433-900bebec592c","evidenceIds":["e1"],"note":"Atomic successor: art. 175/16, third paragraph and following (optional scoping opinion, thirty/forty-five days, renewable-energy derogation from 20 August 2026)."},{"type":"DEPENDS_ON","target":"lk-690f254e-cdec-424f-aa1d-c1a61849b3f5","evidenceIds":["e2"],"note":"The scoping opinion concerns the information for the impact report required for annex B projects."}]}
```

## lk-cc9dabfc-c795-4a70-9abf-4275a6f469cb

- inputSha256: `fa41fb0bd898f0476e2d2b2a109d8a4796508f0b6af5bd20433c0c6c2c24ea49`
- dependencyDigests: `{"lk-349a1333-7f41-4ac3-aee0-3d21d7aab860": "06c0c40276905ecff29028e91e6526bb234cce3d418083db0ee7fb410f09a1c0", "lk-b87d920d-5f09-43a2-ad79-8b7cc37f0daa": "ab6a2e304047b1ac9f3f0c7db2b7281cc504df5781b164e06d078e7a9feb18d9"}`
- passages: brussels-brudalex-2016/p-88fa75306343117f24b960be (cited), brussels-brudalex-2016/p-4af54cb81c573440ef962d58 (cited), brussels-brudalex-2016/p-f0f9987fce4c41dd4bedde18 (cited), brussels-brudalex-2016/p-ffa04b194e33f2685d9064d1 (context), brussels-brudalex-2016/p-988c73ae428f0b4152ed934a (cited), brussels-brudalex-2016/p-6c6119eeb7a4a70e2a61e28b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cc9dabfc-c795-4a70-9abf-4275a6f469cb","kind":"obligation","title":"Brudalex art. 4.8.2 § 1 (crushers, inserted by the decree of 24 October 2024, in force from 1 August 2025): within the scope of chapter 8 on recycled aggregates (art. 4.8.1 §§ 1, 5 and 6, including aggregates for use in or on the soil under chapter 9), operating a fixed crusher in the Brussels-Capital Region is subject to an environmental permit for rubric 48 of the classified-installations list of 4 March 1999","jurisdiction":"BE-BRU","regulatoryIds":["REG-c7c04735-ee42-4472-93d3-adda0b5d6c4a","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-brudalex-2016","passageId":"p-4af54cb81c573440ef962d58","quote":"Art. 4.8.2. [1 § 1. De uitbating van een vaste breker binnen het Brussels Hoofdstedelijk Gewest is onderworpen aan milieuvergunning voor de rubriek 48 van het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, IC, ID, II en III in uitvoering van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen."},{"id":"e2","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"Art. 4.8.1. [1 § 1. Dit hoofdstuk is van toepassing op de productie en het gebruik van gerecycleerde granulaten die op duurzame wijze toegepast worden en die:\n1. verwerkt worden in een ander materiaal met behulp van een bindmiddel, of;\n2. zich niet vermengen met de bodem."},{"id":"e3","sourceId":"brussels-brudalex-2016","passageId":"p-88fa75306343117f24b960be","quote":"Afdeling 2. [1 - Toelatingen voor de productie van gerecycleerde granulaten met behulp van een breker]1"},{"id":"e4","sourceId":"brussels-brudalex-2016","passageId":"p-f0f9987fce4c41dd4bedde18","quote":"(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>"},{"id":"e5","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"§ 5. Een tijdelijke toepassing van gerecycleerde granulaten op een werf is toegestaan op voorwaarde dat:"},{"id":"e6","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"§ 6. De gerecycleerde granulaten toegepast volgens de bepalingen van hoofdstuk 9 van titel IV voldoen aan huidig hoofdstuk, met uitzondering van onderafdeling 1 van afdeling 4 en artikelen 4.8.16 en 4.8.17, en aan hoofdstuk 9."},{"id":"e7","sourceId":"brussels-brudalex-2016","passageId":"p-988c73ae428f0b4152ed934a","quote":"§ 7. Tenzij anders of specifiek bepaald, zijn titels I en III van toepassing.]1"}],"actor":{"text":"Operator of a fixed crusher in the Brussels-Capital Region producing recycled aggregates.","evidenceIds":["e1","e3"]},"action":{"text":"Holds an environmental permit for rubric 48 before operating the fixed crusher.","evidenceIds":["e1"]},"conditions":[{"text":"Scope: chapter 8 of Title IV applies under art. 4.8.1 § 1 to the production and use of recycled aggregates applied durably that are either bound in another material with a binder or do not mix with the soil; § 5 also allows their temporary use on a worksite where they meet sections 4 and 5 of the chapter; and by § 6 recycled aggregates applied under chapter 9 of Title IV (use in or on the soil) also comply with chapter 8, except subsection 1 of section 4 and arts. 4.8.16-4.8.17. Section 2 (arts. 4.8.2-4.8.3, authorisations for producing recycled aggregates with a crusher) is not among the § 6 exceptions, so it also covers crushers producing aggregates for use in or on the soil under chapter 9. By § 7, titles I and III apply unless otherwise provided.","evidenceIds":["e2","e3","e5","e6","e7"]}],"timing":[{"text":"In force from 1 August 2025 (inserted by the decree of 24 October 2024, art. 2).","evidenceIds":["e4"]}],"limitations":["Archived Justel consolidation of the Brudalex decree of 1 December 2016 (SHA-256 97fb31bc…; text updated to 13 February 2025 per its header), Dutch text. Whether the article is unchanged on 16 December 2026 was not verified beyond that consolidation; the own transitional provisions of the amending decree of 24 October 2024 are not in the consolidation and were not read.","Rubric 48 classes (mechanical treatment of non-hazardous waste by total motive power, class 2 from 2 to 20 kW, 1B above) are recorded from the 2016 table in lk-349a1333-7f41-4ac3-aee0-3d21d7aab860; the current consolidated classification list is not archived. The application requirements of art. 4.8.3 are separate records (lk-5f6e1832-311f-4b6f-96d9-50b8e827d823 application form and applicant conditions; lk-0e477f84-9dd6-4184-a93d-bdb75cd820e5 prior affiliation). Mobile crushers on building and demolition sites register under § 2 instead (lk-70015619-4f26-4909-8d8f-ab850f25c646).","LR5 improvement 2026-12-16: split from lk-f457ed41-dca2-4de8-b4e2-df6169a0e7b8 after both blind Opus initial reviews of package lp-874112277439f9c54183729c (run-lr5-opus-w20-8741-a f1 and -b f2, ATOMICITY) found that it joined the fixed-crusher permit, the registration of mobile and out-of-region crushers and the application requirements of art. 4.8.3; reviewer b (f1, SCOPE) found the chapter 8 scope of art. 4.8.1 § 1 missing, added here as a condition with a DEPENDS_ON edge to the scope record lk-b87d920d-5f09-43a2-ad79-8b7cc37f0daa. This record holds only art. 4.8.2 § 1.","LR5 improvement 2026-12-16: the blind Opus final reviews run-lr5-opus-w20-g4-fa (f1, MAJOR) and -g4-fb (f1, MINOR) found the scope condition too narrow because it stated chapter 8 only through art. 4.8.1 § 1; verified in the archived art. 4.8.1 (passage p-988c73ae428f0b4152ed934a) that § 5 allows temporary worksite use and § 6 brings recycled aggregates applied under chapter 9 (in or on the soil) under chapter 8 except subsection 1 of section 4 and arts. 4.8.16-4.8.17, so section 2 (arts. 4.8.2-4.8.3) is not excepted. The scope condition now states §§ 1, 5, 6 and 7 with quoted evidence and no longer leaves crushing for chapter 9 uses undecided.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-brudalex-2016 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"authorityType":"LEGISLATION","legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2025-08-01","evidenceIds":["e4"],"note":"Inserted by the Brussels Government decree of 24 October 2024, art. 2; Justel gives entry into force on 1 August 2025."},"verifiedOn":"2026-12-16"},"relationships":[{"type":"SPLIT_FROM","target":"lk-f457ed41-dca2-4de8-b4e2-df6169a0e7b8","evidenceIds":["e1"],"note":"Atomic successor: art. 4.8.2 § 1 (environmental permit for a fixed crusher)."},{"type":"DEPENDS_ON","target":"lk-b87d920d-5f09-43a2-ad79-8b7cc37f0daa","evidenceIds":["e2","e6"],"note":"Chapter 8 scope (art. 4.8.1, target record for §§ 1-5): the crusher duties concern the production of recycled aggregates covered by the chapter; § 6 (quoted here, not covered by the target) extends the chapter, including section 2, to aggregates applied under chapter 9."},{"type":"DEPENDS_ON","target":"lk-349a1333-7f41-4ac3-aee0-3d21d7aab860","evidenceIds":["e1"],"note":"The permit is required for rubric 48 of the classification list of 4 March 1999 (target record: rubric 48 row as inserted by Brudalex art. 5.1)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-air-climate-energy-code-2013 p-9548939a016bd318fac66902 (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 2.3.51. Met het oog op de toepassing van dit hoofdstuk, verstaat men onder :
1° " Aanvraag " : een aanvraag om milieuvergunning in de zin van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen, een aanvraag om milieucertificaat in de zin van artikel 8 van dezelfde ordonnantie of een aanvraag tot verlenging van een milieuvergunning in de zin van artikel 62 van dezelfde ordonnantie;
2° " Aanvrager " : elke publieke of privépersoon die een aanvraag indient;
3° " Parkeerplaats " : een plaats buiten de openbare weg voor het stationeren van een autovoertuig op twee tot vier wielen en waarvan de toegang voorbehouden is aan sommige gebruikers, in tegenstelling tot de openbare parking;
4° " Overtollige parkeerplaats " : een parkeerplaats zoals gedefinieerd in punt 3° die het aantal toegestane plaatsen, zoals bepaald krachtens de artikelen 2.3.53 en 2.3.54, met inbegrip van § 4 van artikel 2.3.54 overschrijdt;
5° " Woning " : geheel van lokalen bestemd voor bewoning, die samen een wooneenheid vormen;
6° " Parking " : elke ingedeelde inrichting in de zin van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen die parkeerplaatsen of overtollige parkeerplaatsen behelst in de zin van punten 3° en 4° van onderhavig artikel;
7° " Openbare parking " : elke parking die, gratis of tegen betaling, toegankelijk is voor het publiek en die voldoet aan de voorwaarden van de ordonnantie van 22 januari 2009 houdende de organisatie van het parkeerbeleid en de oprichting van het Brussels Hoofdstedelijk Parkeeragentschap, of als dusdanig erkend is in de milieuvergunning waaraan ze onderworpen is, met inbegrip van die welke aan het Gewest of elke andere publiekrechtelijke rechtspersoon toebehoren, met inbegrip van de transitparkings;
8° " Milieuvergunning " of " milieucertificaat " : de vergunning of het certificaat uitgereikt met toepassing van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen;
9° " Vloeroppervlakte " : som van de overdekte vloeren met een vrije hoogte van minstens 2,20 meter in alle lokalen, met uitsluiting van de lokalen gelegen onder het terreinniveau die voor parkeerplaatsen, kelders, technische voorzieningen en opslagplaatsen bestemd zijn;
10° " Dienstvoertuig " : voertuig bestemd voor leveringen of diensten of een ander voertuig nodig voor de technische activiteiten van een onderneming, met uitsluiting van dienstwagens met chauffeur en van de ter beschikking van het personeel gestelde wagens, zoals de bedrijfswagens.
Afdeling 2. - Toepassingsgebied
```

### brussels-air-climate-energy-code-2013 p-9c63b938fd01460c91772054 (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 2.3.52.§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de aan te leggen parkings in het Brussels Hoofdstedelijk Gewest, evenals op de bestaande parkings die minstens drie overtollige plaatsen tellen in de zin van de artikel 2.3.51, 4°.
§ 2. Het aantal toegestane parkeerplaatsen in een parking wordt bepaald volgens de regels waarin voorzien in de artikelen 2.3.53 en 2.3.54 rekening houdend met :
- enerzijds, de bereikbaarheidszone gedefinieerd in artikel 2.3.53 waarin het gebouw of deel van het gebouw gelegen is dat de inrichting moet bedienen waarvoor een milieuvergunning, een milieucertificaat of een verlenging van milieuvergunning wordt aangevraagd;
- en anderzijds, de vloeroppervlakte van dat gebouw of deel van gebouw.
§ 3. Die bepalingen zijn echter niet van toepassing :
1° op de parkeerplaatsen bestemd voor een woonfunctie;
2° op de parkeerplaatsen die fungeren als publieke parking;
3° op de parkeerplaatsen die exclusief bestemd zijn voor ambachts-, nijverheids-, logistieke, opslagactiviteiten of voor activiteiten voor de vervaardiging van materiële diensten, voor handelszaken, voor groothandel, voor grote speciaalzaken, voor voorzieningen van collectief belang of van openbare dienst en voor hotelinrichtingen. Al deze begrippen moeten worden verstaan in de zin van het Gewestelijk Bestemmingsplan;
4° op de parkeerplaatsen die exclusief bestemd zijn voor taxidiensten zoals gedefinieerd onder artikel 2, 1° van de ordonnantie van 27 april 1995 betreffende de taxidiensten, voor de diensten voor het verhuren van voertuigen met chauffeur of voor een autodeeldienst. In voorkomend geval, zal de aanvrager, in zijn aanvraag, het aantal parkeerplaatsen vermelden die voor deze functies gebruikt moeten worden.
De Regering kan een begeleidingsdienst aanstellen voor aanvragers die al hun parkeerplaatsen of een deel daarvan wensen te herbestemmen als parkeerplaatsen bestemd voor een woonfunctie, openbare parking in de zin van artikel 2.3.51, 7° of andere bestemmingen dan parkeerplaatsen voor voertuigen.
Om de vergunningsaanvrager te garanderen dat hij zich slechts tot één instantie moet richten tijdens de aanvraagprocedure van de milieuvergunning, zal [1 Leefmilieu Brussel]1 de contactinstantie voor de aanvrager zijn voor alles wat die milieuvergunning betreft (van de aanvraag van de vergunning tot de aflevering ervan). Deze opdracht zal worden uitgevoerd met de steun van het Parkeeragentschap voor wat de aspecten betreft die betrekking hebben op de terbeschikkingstelling van parkeerplaatsen als " openbare parking ".
Na de aflevering van de vergunning zal het Parkeeragentschap de taak hebben om voor de milieuvergunningshouder de instantie te worden voor wat de aspecten betreft die betrekking hebben op de terbeschikkingstelling van parkeerplaatsen als " openbare parkings " (eventuele bijstand, controle van de naleving van de voorwaarden verbonden aan de toekenning van het label " openbaar gebouw ", bijwerking van het kadaster, eventuele exploitatie van plaatsen enz.).
Op verzoek van de milieuvergunningshouder zal het Parkeeragentschap het beheer van de overtollige parkeerplaatsen in de zin van artikel 2.3.51,4° met een herbestemming als openbare parking in de zin van artikel 2.3.51, 7° op zich kunnen nemen.
----------
(1)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
Afdeling 3. - Aantal toegestane parkeerplaatsen
```

### brussels-air-climate-energy-code-2013 p-96c25bc039f1a61bd5adcbd2 (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 2.3.53. § 1. Met het oog op de toepassing van de bepalingen van onderhavig hoofdstuk, wordt het gewestelijk grondgebied opgedeeld in drie zones op grond van de bereikbaarheid met het openbaar vervoer :
1° zone A, met een zeer goede bediening door het openbaar vervoer;
2° zone B, met een goede bediening door het openbaar vervoer;
3° zone C, met een matige bediening door het openbaar vervoer.
§ 2. Zone A omvat de terreinen grenzend aan de wegen of delen van wegen gelegen :
1° op een wandelafstand van minder dan 500 meter van een IC/IR-spoorwegstation waar, op weekdagen, beide richtingen samengeteld, minstens tien reizigerstreinen per uur stoppen, tijdens minstens een volledig uur en dit twee keer per dag;
2° op een wandelafstand van minder dan 400 meter :
- van een metrostation waar, op weekdagen, beide richtingen samengeteld, minstens vijfendertig metrostellen per uur stoppen, tijdens minstens een volledig uur en dit twee keer per dag;
- of van een premetrostation, vanaf het Zuidstation tot en met het Noordstation, waar, op weekdagen, beide richtingen samengeteld, minstens vijfendertig tramstellen per uur stoppen, tijdens minstens een volledig uur en dit twee keer per dag.
§ 3. Zone B omvat de terreinen grenzend aan de wegen of delen van wegen gelegen :
1° op een wandelafstand van minder dan 400 meter :
- van een spoorwegstation of -halte die niet bedoeld is in § 2 en waar, op weekdagen, beide richtingen samengeteld, minstens zes reizigerstreinen per uur stoppen, tijdens minstens een volledig uur en dit twee keer per dag;
- of van een metrostation dat niet wordt bedoeld in § 2;
- of van een premetrostation dat niet wordt bedoeld in § 2;
- of van een tramhalte voor zover deze op weekdagen bediend wordt, beide richtingen samengeteld, door minstens vijftien tramstellen per uur, tijdens minstens een volledig uur en dit twee keer per dag;
2° op een wandelafstand tussen 500 meter en 800 meter van een spoorwegstation dat wordt bedoeld in § 2, 1° ;
3° op een wandelafstand tussen 400 meter en 700 meter van een metro- of een premetrostation dat wordt bedoeld in § 2, 2°.
§ 4. Zone C omvat de terreinen grenzend aan de wegen of delen van wegen die niet vallen onder de zones bepaald in § 2 en § 3.
§ 5. De volgende regels zijn van toepassing op de bereikbaarheidszones bedoeld in § 1 tot 4 :
1° de afstanden worden berekend vanaf de as van de weg;
```

### brussels-air-climate-energy-code-2013 p-5312be34b6f182cdafe1106a (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 2.3.50. § 1. De Regering definieert milieuprestatie-eisen die van toepassing zijn voor de aan te kopen of te leasen voertuigen van natuurlijke of rechtspersonen die op het grondgebied van het Gewest één of meer van de volgende activiteiten uitoefenen :
1° een taxidienst;
2° een dienst voor het verhuren van voertuigen met of zonder chauffeur of voor autodelen;
3° een toeristische busdienst.
§ 2. De Regering kan premies toekennen om de aankoop van voertuigen die beantwoorden aan de milieudoelstellingen gedefinieerd krachtens § 1 aan te moedigen.
HOOFDSTUK 3. - Parkings buiten de openbare weg
Afdeling 1. - Algemeenheden
```

### brussels-air-climate-energy-code-2013 p-4f2064ac05f420f5837e3ff6 (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 4.1.1. § 1. In artikel 10 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen wordt punt 5° " indien het project onderworpen is aan de bepalingen van de ordonnantie betreffende de energieprestatie en het binnenklimaat van gebouwen, een exemplaar van het EPB-voorstel " opgeheven.
§ 2. In artikel 18, § 2, 3° van dezelfde ordonnantie worden de woorden " en de elementen van het EPB-voorstel " opgeheven.
§ 3. In artikel 37, 4° worden de woorden " en het EPB-voorstel, met inbegrip van de haalbaarheidsstudie, indien die vereist is " opgeheven.
§ 4. Aan dezelfde ordonnantie wordt een artikel 13bis alsook een artikel 13ter toegevoegd die als volgt luiden :
" Artikel 13bis. Parkeerplaatsen
Een milieucertificaat of -vergunning voor parkeerplaatsen bij een gebouw of deel van een gebouw mag slechts worden uitgereikt binnen de grens van het aantal plaatsen voortvloeiend uit de toepassing van artikelen 2.3.53 en 2.3.54 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing.
```

### brussels-air-climate-energy-code-2013 p-c4e081732cb1019a5445fade (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 13ter. § 1. De houder van een lopende milieuvergunning op de dag van de inwerkingtreding van artikelen 2.3.53 en 2.3.54 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing die overtollige parkeerplaatsen in de zin van dat Wetboek toestaat kan, te allen tijde, volledig of gedeeltelijk afzien van het behoud van deze overtollige parkeerplaatsen.
Deze verzaking neemt de vorm aan, hetzij van een volledige of gedeeltelijke afschaffing van die plaatsen, of van een omzetting van alle of een deel van die plaatsen in parkeerplaatsen die exclusief ter beschikking gesteld worden van de buurtbewoners, via verhuur, verkoop of enig ander mechanisme dat hun een exclusief gebruiksrecht verleent, of een combinatie van beide, of van hun herbestemming voor de andere doeleinden beschreven in artikel 2.3.52, § 3, punt 4°, van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing.
De gevolgen van die verzaking zijn definitief en onherroepbaar.
De verzaking wordt betekend overeenkomstig artikel 7bis.
§ 2. Zolang hij niet heeft afgezien van de overtollige parkeerplaatsen, mag de houder van een milieuvergunning bedoeld in § 1 echter de verlenging ervan aanvragen mits behoud van alle toegestane of overtollige parkeerplaatsen op voorwaarde dat hij de belasting bedoeld in artikel 2.3.55 van het Brussels Wetboek van lucht, klimaat en energiebeheersing betaalt.
§ 3. Voor de installaties die gedekt zijn door een milieuvergunning bedoeld in § 1 kan de bevoegde overheid, bij het verstrijken van de vergunning en als de exploitant daarom verzoekt, een nieuwe milieuvergunning uitreiken die betrekking heeft op bestaande en voordien toegekende overtollige plaatsen, mits betaling van de belasting bedoeld in artikel 2.3.55 van het Brussels Wetboek van lucht, klimaat en energiebeheersing. In zover ze betrekking heeft op overtollige plaatsen in de zin van dit Wetboek, kan de Regering de duur van deze vergunning beperken vanaf de uitreiking ervan.
§ 4. De houders van vergunningen bedoeld in §§ 2 en 3 hiervoor mogen, naar aanleiding van hun vraag tot verlenging of aanvraag van een nieuwe milieuvergunning, de bepalingen van artikel 2.3.54, § 4 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing inroepen.
In voorkomend geval zal de persoon die om de verlenging of de nieuwe milieuvergunning verzoekt, in zijn aanvraag, het aantal parkeerplaatsen opgeven dat opnieuw moet worden aangewend voor de functies bepaald in artikel 2.3.52, § 3, punt 3°, van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing.
In zover ze op toegestane parkeerplaatsen in toepassing van de voorgaande leden betrekking heeft, is de duur van de nieuwe vergunning niet beperkt in toepassing van § 3 van onderhavig artikel. ".
§ 5. Aan artikel 18, § 2, van dezelfde ordonnantie, zoals gewijzigd door de ordonnantie van 7 juni 2007, wordt het volgende punt toegevoegd :
" 5° in voorkomend geval, de vermelding van een afwijkingsaanvraag krachtens artikel 2.3.54, § 4 van het Brussels Wetboek van Lucht, Klimaat en energiebeheersing alsook van de redenen die tot staving ervan worden ingeroepen; ".
Punten 5°, 6° en 7° van deze bepaling worden respectievelijk punten 6°, 7° en 8°.
§ 6. Aan artikel 26, eerste lid van dezelfde ordonnantie, wordt het volgende punt toegevoegd :
" 7° in voorkomend geval, de gedetailleerde en nauwkeurige beschrijving en beoordeling van de redenen die een afwijking krachtens artikel 2.3.54, § 4 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing rechtvaardigen; ".
Punten 7° en 8° van deze bepaling worden respectievelijk punten 8° en 9°.
§ 7. Artikel 37 van dezelfde ordonnantie wordt als volgt gewijzigd.
a) Aan het tweede lid wordt de volgende bepaling toegevoegd :
" 7° in voorkomend geval, de gedetailleerde en nauwkeurige beschrijving en beoordeling van de redenen die een afwijking krachtens artikel 2.3.54, § 4 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing rechtvaardigen; ".
Punten 7° en 8° van deze bepaling worden respectievelijk punten 8° en 9°.
b) Er wordt een nieuw derde lid toegevoegd dat als volgt luidt : " Conform artikel 2.3.54, § 4, van het Brussels Wetboek voor Lucht, Klimaat en Energiebeheersing en als de aanvraag een afwijking behelst die verband houdt met meer dan tien bijkomende plaatsen, moet het in het vorige lid bedoelde effectenrapport worden opgemaakt door een daartoe erkende persoon. ".
```

### brussels-air-climate-energy-code-2013 p-5369be22c8aada4a914f7689 (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Het huidige derde lid wordt het vierde lid.
§ 8. Aan artikel 48, § 1, van dezelfde ordonnantie wordt een nieuw tweede lid toegevoegd dat als volgt luidt :
" Indien de aanvraag een afwijking krachtens artikel 2.3.54, § 4 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing behelst, bevat ze ook een effectenrapport opgemaakt door een daartoe erkende of geregistreerde persoon. Conform artikel 2.3.54, § 4, van het Brussels Wetboek voor Lucht, Klimaat en Energiebeheersing en als de aanvraag een afwijking behelst die verband houdt met meer dan tien bijkomende plaatsen, moet het effectenrapport worden opgesteld door een te dien einde geregistreerd of erkend persoon. Dat effectenrapport bevat een gedetailleerde en nauwkeurige beschrijving van de redenen die deze afwijking rechtvaardigen, van haar gevolgen voor het milieu en de mobiliteit en van de maatregelen om ze te vermijden, te verwijderen of te verminderen. ".
Het huidige tweede lid wordt het derde lid.
§ 9. Artikel 62 van dezelfde ordonnantie wordt als volgt gewijzigd.
§ 3, eerste lid, wordt als volgt aangevuld :
" 4° in voorkomend geval, een evaluatie opgemaakt door een daartoe erkende of geregistreerde persoon dat een gedetailleerde en nauwkeurige beschrijving bevat van de redenen die een afwijking krachtens artikel 2.3.54, § 4 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing rechtvaardigen, van haar gevolgen voor het milieu en de mobiliteit en van de maatregelen om ze te vermijden, te verwijderen of te verminderen. Als de aanvraag een afwijking behelst die verband houdt met meer dan tien bijkomende plaatsen, moet de effectenevaluatie worden opgesteld door een te dien einde geregistreerd of erkend persoon. ".
De tweede zin van § 6, eerste lid, wordt als volgt aangevuld : " en zich, in voorkomend geval, uitspreken over de rechtvaardiging van het aantal parkeerplaatsen toegestaan in toepassing van artikel 2.3.54, § 4 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing in afwijking van artikelen 2.3.53 en 2.3.54, §§ 1 tot 3 van datzelfde Wetboek. ".
§ 6 wordt aangevuld met een nieuw tweede lid dat als volgt luidt : " Onverminderd artikel 13ter, § 2 weigert de bevoegde overheid deels de verlenging voor het gedeelte van de milieuvergunning dat betrekking heeft op overtollige parkeerplaatsen in de zin van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing. ".
De tweede zin van § 6, tweede lid (nieuw derde lid) wordt als volgt aangevuld :
" In zover ze verband houdt met het gedeelte van de milieuvergunning dat betrekking heeft op parkeerplaatsen die de normen vastgelegd in artikelen 2.3.53 en 2.3.54, §§ 1 tot 3 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing overschrijden, wordt de vergunning verlengd volgens de voorwaarden die in de verlengingsaanvraag zijn vermeld, onverminderd artikel 13ter, § 2. ".
HOOFDSTUK 2. - Wijzigingen van de ordonnantie van 25 maart 1999 betreffende de opsporing, de vaststelling, de vervolging en de bestraffing van misdrijven inzake leefmilieu
```

### brussels-air-climate-energy-code-2013 p-5ec4ac65c5f1e8d077a3f5cf (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
2° in het bijzondere geval van een ingesloten terrein geldt de regeling van het terrein dat dit ingesloten terrein de voornaamste voetgangerstoegang verschaft tot de openbare weg;
3° de afstanden worden berekend vanaf de as van de weg die het dichtst ligt bij elke toegang tot een spoorweghalte of -station, tot een metro-, premetro- of tramstation zoals bedoeld in § 2 en § 3;
§ 6. In het geval van gebouwen met meerdere ingangen die uitgeven op verschillende wegen, wordt de regeling van de meest restrictieve zone toegepast.
§ 7. De Regering maakt en publiceert om de twee jaar een kaart die door het Ministerie van het Brussels Hoofdstedelijk Gewest wordt bijgewerkt.
```

### brussels-air-climate-energy-code-2013 p-e429e9799c94a226938d932b (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 2.3.54. § 1. Onverminderd § 4 van onderhavig artikel, laat een milieucertificaat, een milieuvergunning of een verlenging van milieuvergunning maximum het volgend aantal parkeerplaatsen bij gebouwen of delen van gebouwen toe :
1° voor de gebouwen gelegen in zone A : 2 parkeerplaatsen voor de eerste schijf van 250 m2 vloeroppervlakte plus 1 parkeerplaats per bijkomende schijf van 200 m2 vloeroppervlakte;
2° voor de gebouwen gelegen in zone B : 1 parkeerplaats per schijf van 100 m2 vloeroppervlakte;
3° voor de gebouwen gelegen in zone C : 1 parkeerplaats per schijf van 60 m2 vloeroppervlakte.
§ 2. Het aantal toegestane parkeerplaatsen dat overeenkomstig de vorige paragraaf wordt bepaald, wordt naar de hogere eenheid afgerond.
§ 3. Het aantal toegestane parkeerplaatsen wordt bepaald rekening houdend met het gebied waarin het gebouw of deel van het gebouw zich bevindt op het ogenblik dat de vergunningsaanvraag wordt ingediend. De wijziging van de gebieden in de loop van de daaropvolgende jaren doet geen afbreuk aan de geldigheid van de lopende milieuvergunning.
§ 4. In afwijking van §§ 1 tot 3 van onderhavig artikel, mag de bevoegde overheid, op verzoek van de aanvrager, een milieucertificaat of een milieuvergunning of een verlenging van milieuvergunning uitreiken die een hoger aantal parkeerplaatsen toestaat dan dat wat voortvloeit uit de toepassing van §§ 1 en 3. In dat geval, worden de parkeerplaatsen niet beschouwd als overtollige parkeerplaatsen.
Deze afwijking mag slechts worden verleend als ze afdoende gerechtvaardigd is door de noodzaak om over bijkomende plaatsen te beschikken voor de dienstvoertuigen, de bezoekers of de klanten, door de economische of sociale noodwendigheden eigen aan de beoogde activiteit in het gebouw of deel van het gebouw dat door de parking bediend wordt of door zijn beperkte bereikbaarheid gelet op de algemene kenmerken van de zone, gedefinieerd in toepassing van artikel 2.3.53 van onderhavig Wetboek, waarin dat gebouw of deel van gebouw gelegen is.
Indien die afwijking verband houdt met een overschrijding van meer dan tien bijkomende plaatsen ten opzichte van het aantal dat voortvloeit uit de toepassing van § 1 tot § 3, voegt de aanvrager die om een dergelijke afwijking verzoekt, bij zijn aanvraag van milieucertificaat of -vergunning een raming van de impact van de gevraagde overschrijding op het milieu.
Deze beoordeling wordt onafhankelijk opgemaakt door een daartoe geregistreerde of erkende persoon, in overeenstemming met titel 5.
De houders van de erkenning die vereist is om een effectenbeoordeling uit te voeren, worden geacht erkend of geregistreerd te zijn met toepassing van deze bepaling.
De kosten van de effectenbeoordeling vallen ten laste van de aanvrager.
Afdeling 4. - Milieubelasting
```

### brussels-air-climate-energy-code-2013 p-97c4c86e8bb8712b1f6f278e (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 2.3.55. § 1. Er bestaat een jaarlijkse belasting, " milieubelasting " genoemd, verschuldigd door de houders van de milieuvergunningen die, bij een aanvraag tot verlenging krachtens artikel 62 van de verordening van 5 juni 1997 betreffende de milieuvergunningen of van een nieuwe vergunning voor een bestaande installatie die voordien toegestaan was overeenkomstig artikel 13ter, § 2 of § 3 van dezelfde ordonnantie, ervoor gekozen hebben één of meer overtollige parkeerplaatsen te behouden, alsook door de personen die dergelijke plaatsen zonder vergunning of in strijd met de voorwaarden van hun milieuvergunning behouden of ingericht hebben.
§ 2. Deze belasting is verschuldigd op 1 januari van het jaar volgend op het ogenblik van de beslissing tot verlenging of vernieuwing van de milieuvergunning waarbij de schuldenaar heeft gekozen voor de toepassing van artikel 13ter, § 2 of § 3, van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen.
De belasting is ook verschuldigd op 1 januari van het jaar volgend op de verjaardag van de verlenging of de uitreiking van een nieuwe milieuvergunning die aanleiding gaf tot de belasting die in het vorige lid vermeld wordt.
```

### brussels-air-climate-energy-code-2013 p-c0d15aa179e2104c5b1ce900 (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 4.1.2.§ 1. In artikel 2 van de ordonnantie van 25 maart 1999 betreffende de opsporing, de vaststelling, de vervolging en de bestraffing van misdrijven inzake leefmilieu worden de volgende wijzigingen aangebracht :
1° punt 4° wordt als volgt vervangen : " 4° het Brussels Wetboek van lucht, klimaat en energiebeheersing ";
2° punt 19° wordt opgeheven;
3° punt 20° wordt opgeheven;
4° punten 21°, 22°, 23°, 24°, 25°, 26°, 27°, 28° en 29° worden respectievelijk punten 19°, 20°, 21°, 22°, 23°, 24°, 25°, 26° en 27°.
§ 2. In artikel 4 van dezelfde ordonnantie worden de woorden " en van hoofdstuk 1 van titel 2 van boek 2 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing " toegevoegd na de woorden " de wet van 26 maart 1971 op de bescherming van de grondwateren ".
§ 3. In artikel 32, 1°, van dezelfde ordonnantie worden de woorden " de ordonnantie van 25 maart 1999 betreffende de beoordeling en de verbetering van de luchtkwaliteit " vervangen door de woorden " het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing ".
§ 4. Artikel 32, 13°, van dezelfde ordonnantie wordt vervangen als volgt :
" 13° in de zin van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing, hij die :
a) als aangever nalaat de wijziging te betekenen van de aangever, EPB-adviseur of architect overeenkomstig de voorschriften van artikel 2.2.9 § 2;
b) als architect de verplichtingen waarin artikel 2.2.10 voorziet of die vastgelegd werden door de Regering krachtens artikel 2.2.10 niet nakomt;
c) als aangever de verplichtingen opgelegd door artikel 2.2.9, § 4 en artikel 2.2.10, § 6 niet nakomt. ".
§ 5. Artikel 33, 14°, van dezelfde ordonnantie wordt als volgt vervangen :
" 14° in de zin van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing, hij die :
a) als aangever nalaat een EPB-adviseur aan te wijzen overeenkomstig het voorschrift van artikel 2.2.9, § 1;
b) als aangever de kennisgeving van het begin van de werkzaamheden niet bezorgt overeenkomstig de voorschriften van artikel 2.2.8;
c) als architect of aangever respectievelijk het rekenbestand of de EPB-aangifte niet bezorgt in de vormen en binnen de termijnen voorzien in artikel 2.2.11;
d) als de persoon die de verplichtingen volgens de voorwaarden vastgesteld door de Regering krachtens artikel 2.2.17 niet naleeft;
e) zijnde onderworpen aan de erkenning bedoeld in artikel 2.5.1. zonder erkenning werkt;
f) zijnde onderworpen aan de verplichting opgelegd in artikel 2.2.14, § 1, 1° deze niet naleeft;
```

### brussels-air-climate-energy-code-2013 p-8230b467ff4b6eb6a6b4466e (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 4.3.1.§ 1. Artikel 2.2.3, artikelen 2.2.5 tot 2.2.11 en artikel 2.2.13, § 1 zijn niet van toepassing op de aanvragen ingediend vóór de inwerkingtreding van deze artikelen of afdelingen, zoals zal worden bepaald door de Regering.
§ 2. Artikel 2.2.13, § 2 is van toepassing :
1° op de overeenkomsten gesloten na de inwerkingtreding van deze bepaling;
2° op de openbare verkopen waarvan de verkoopvoorwaarden worden bepaald na de inwerkingtreding van deze bepaling en op voorwaarde dat de eerste zitting ten minste veertig dagen na de inwerkingtreding van deze bepaling plaatsvindt.
§ 3. Artikelen 2.3.51 tot 2.3.62 en paragrafen 4 tot 9 van artikel 4.1.1 zijn slechts van toepassing op de aanvragen van milieuvergunning of -certificaat of op de aanvragen tot verlenging van vergunning waarvan de datum van het indieningsattest dat aan de aanvrager uitgereikt werd, na hun inwerkingtreding valt.
[1 § 4. De artikelen 33 en 34, f) van de ordonnantie van 7 juni 2007 betreffende de energieprestatie en het binnenklimaat van de gebouwen blijven van toepassing zolang de artikelen 20 en 21 van dezelfde ordonnantie van kracht zijn.
De punten h) en l) van artikel 34 van de voornoemde ordonnantie van 7 juni 2007 blijven van toepassing zolang respectievelijk de artikelen 25 en 26 van dezelfde ordonnantie van kracht zijn.
De definities in artikel 3 van de voornoemde ordonnantie van 7 juni 2007, evenals de artikelen 4 en 5, blijven van toepassing op bepalingen van dezelfde ordonnantie die nog van kracht zijn.
§ 5. De artikelen 11 tot en met 16, 30, 33 en 34, a), b), c), d), e), j) en m) van de voornoemde ordonnantie van 7 juni 2007 blijven van toepassing voor de aanvragen zoals bedoeld in artikel 3, 15° en ingediend vóór de dag van de inwerkingtreding van artikel 4.2.2 van dit wetboek.
§ 6. De artikelen van de voornoemde ordonnantie van 7 juni 2007, bedoeld in de paragrafen 4 en 5, zijn onderworpen aan het Wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven, en milieuaansprakelijkheid.
§ 7. De artikelen 2.5.2, 2.5.3, 2.5.4 en 2.5.5. van dit wetboek zijn van toepassing op personen onderworpen aan de toekenning van een erkenning op grond van de bepalingen van de voornoemde ordonnantie van 7 juni 2007 die nog van kracht zijn.]1
----------
(1)<ORD 2015-12-18/51, art. 17, 004; Inwerkingtreding : 23-01-2016>
TITEL 4. - Inwerkingtreding
```

### brussels-air-climate-energy-code-2013 p-cc6b6b5e6ab53b9cbd7c32c8 (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 4.4.1.(vroeger artikel 4.4.2)
De Regering bepaalt de datum waarop de bepalingen van boek 2 in werking treden. Artikel 4.2.4. treedt in werking samen met de bepaling van boek 2, titel 3. De Regering bepaalt ook de datum van inwerkingtreding van artikelen 4.1.2, § 1, 2°, § 2, § 4, § 5, § 6, en 4.2.2.
(NOTA : Inwerkingtreding van art. 2.3.51 tot en met 2.3.61 en 2.5.1 vastgesteld op 05-02-2014, door BESL 2014-01-16/14, art. 13)
(NOTA : Inwerkingtreding van art. 2.1.1 tem 2.2.12, 2.2.13, § 1, 2.2.18, 2.5.1 tem 2.5.5, 2.6.1, 2.6.4, 2.6.5, 4.1.2, § 1, 2°, 4.1.2, § 2, 4.1.2, § 4, 4.1.2, § 5 en bijlagen 2.1 en 2.2 vastgesteld op 01-01-2015, door BESL 2014-04-03/35, art. 37, L1)
(NOTA : Inwerkingtreding van Artikel 4.2.2 vastgesteld op 01-01-2015, , behalve wat de volgende artikelen van de ordonnantie van 7 juni 2007 betreffende de energieprestatie en het binnenklimaat van gebouwen betreft :
1° artikelen 18, §§ 2 tem 5, 25 en 26;
2° artikelen 19, 20, 21 en 32,
door BESL 2014-04-03/35, art. 37, L2)
(NOTA : Inwerkingtreding van artikel 2.5.6 vastgesteld op 30-05-2014 door BESL 2014-04-24/36, art. 20)
(NOTA : Inwerkingtreding van art. 2.4.5 en 2.4.7 vastgesteld op 01-08-2014 door BESL 2014-05-15/60, art. 16)
(NOTA : Inwerkingtreding van art. 2.2.13, § 2 en § 4; 2.2.14, § 1 en § 3 vastgesteld op 01-01-2017 door BESL 2016-10-06/14, art. 50, eerste lid)
(NOTA : Inwerkingtreding van art. 2.2.13, § 3 en 2.2.14, § 2 vastgesteld op 01-07-2015 door BESL 2016-10-06/14, art. 50, tweede lid)
(NOTA : Inwerkingtreding van art. 4.2.2 vastgesteld op 01-01-2017 - in wat betreft art. 18, §§ 2 tot en met 5; 25 van ORD 2007-06-07/70 - door BESL 2016-10-06/14, art. 50, derde lid, 1°)
(NOTA : Inwerkingtreding van art. 4.2.2 vastgesteld op 01-07-2015 - in wat betreft art. 26 van ORD 2007-06-07/70 - door BESL 2016-10-06/14, art. 50, derde lid, 2°)
(NOTA : Inwerkingtreding van artikelen 2.2.21 tot 2.2.25 ; 2.4.3 ; 2.6.3 ; 2.6.6 vastgesteld op 01-07-2019 door BESL 2018-06-14/19, art. 27)
(NOTA : Inwerkingtreding van artikelen 2.2.15 ; 2.2.16 ; 2.6.2 vastgesteld op 01-01-2019 door BESL 2018-06-21/16, art. 6.2.2)
(NOTA : Inwerkingtreding van artikel 4.2.2 vastgesteld op 01-01-2019 door BESL 2018-06-21/15, art. 7.3.2, voor wat artikelen 20 en 21 van de ordonnantie van 7 juni 2007 houdende de energieprestatie en het binnenklimaat van gebouwen betreft.)
(NOTA : Inwerkingtreding van artikel 4.2.2 vastgesteld op 01-01-2019 door BESL 2018-06-21/16, art. 6.2.2, voor wat artikelen 32 en 19 van de ordonnantie van 7 juni 2007 houdende de energieprestatie en het binnenklimaat van gebouwen betreft.)TITEL 5. - Algemene coördinatie
```

### brussels-air-climate-energy-code-2013 p-21e0361630066555ee7d9d86 (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 4.5.1. § 1. De Regering kan de bepalingen coördineren van onderhavig Wetboek met de bepalingen die ze uitdrukkelijk of impliciet zouden hebben gewijzigd.
§ 2. Daartoe kan zij :
1° de volgorde, de nummering en, meer in het algemeen, de voorstelling van de te coördineren bepalingen wijzigen;
2° de verwijzingen opgenomen in de te coördineren bepalingen wijzigen teneinde ze overeen te laten stemmen met de nieuwe nummering;
3° de redactie van de te coördineren bepalingen wijzigen ten einde de overeenstemming ervan te verzekeren en de terminologie ervan eenvormig te maken zonder dat afbreuk kan worden gedaan aan de beginselen ingeschreven in deze bepalingen;
4° de voorstelling aanpassen van de verwijzingen naar de bepalingen opgenomen in de coördinatie door andere bepalingen die er niet in opgenomen zijn.
```

### brussels-air-climate-energy-code-2013 p-4c6b368c2336eddcb6e1385f (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 4.2.4. De ordonnantie van 14 mei 2009 betreffende de vervoerplannen wordt opgeheven.
TITEL 3. - Overgangsbepalingen
```

### brussels-air-climate-energy-code-2013-fr p-265199e5891336f119908fbb (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 4.1.1. § 1er. A l'article 10 de l'ordonnance du 5 juin 1997 relative aux permis d'environnement, le point 5° " en cas de projet soumis aux dispositions de l'ordonnance relative à la performance énergétique et au climat intérieur des bâtiments, un exemplaire de la proposition PEB " est abrogé.
§ 2. A l'article 18, § 2, 3°, de la même ordonnance, les mots " et les éléments de la proposition PEB " sont abrogés.
§ 3. A l'article 37, 4°, de la même ordonnance, les mots " et la proposition PEB, en ce compris l'étude de faisabilité, si elle est requise " sont abrogés.
§ 4. Dans la même ordonnance, il est inséré un article 13bis, ainsi qu'un article 13ter rédigés comme suit :
" Article 13bis. - Emplacements de parcage
Un permis ou un certificat d'environnement portant sur des emplacements de parcage accessoires à un immeuble ou à une partie d'immeuble ne pourra être délivré que dans la limite du nombre d'emplacements résultant de l'application des articles 2.3.53 et 2.3.54 du Code bruxellois de l'Air, du Climat et de la maîtrise de l'énergie.
```

### brussels-air-climate-energy-code-2013-fr p-b9624af50e97b094757a5d41 (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 13ter. § 1er. Le titulaire d'un permis d'environnement en cours au jour de l'entrée en vigueur des articles 2.3.53 et 2.3.54 du Code bruxellois de l'Air, du Climat et de la maîtrise de l'énergie autorisant des emplacements de parcage excédentaires au sens de ce Code, peut, à tout moment, renoncer en tout ou en partie au maintien de ces emplacements de parcage excédentaires.
Cette renonciation prend la forme soit d'une suppression totale ou partielle de ces emplacements, soit d'une conversion de tout ou partie de ces emplacements en places de parkings mises à disposition exclusive des riverains, par voie de location, de vente ou de tout autre mécanisme conférant à ceux-ci un droit d'utilisation exclusive, soit d'une combinaison de ces deux procédés, soit de leur réaffectation aux autres fins décrites à l'article 2.3.52, § 3, point 4°, du Code bruxellois de l'Air, du Climat et de la maîtrise de l'Energie.
Les effets de cette renonciation sont définitifs et irrévocables.
La renonciation est notifiée conformément à l'article 7bis.
§ 2. Tant qu'il n'a pas renoncé aux emplacements de parcage excédentaires, le titulaire d'un permis d'environnement visé au paragraphe 1er peut cependant en demander la prolongation en conservant l'ensemble de ces emplacements de parcage, même excédentaires, moyennant le paiement de la charge visée à l'article 2.3.55 du Code bruxellois de l'Air, du Climat et de la maîtrise de l'énergie.
§ 3. Pour les installations couvertes par un permis d'environnement visé au § 1er, l'autorité compétente peut délivrer, à l'expiration du permis et de sa prolongation et si l'exploitant en fait la demande, un nouveau permis d'environnement portant sur des emplacements de parcage excédentaires existants et précédemment autorisés, moyennant le paiement de la charge visée à l'article 2.3.55 du Code bruxellois de l'Air, du Climat et de la maîtrise de l'énergie. Le Gouvernement peut limiter la durée de ce permis à dater de sa délivrance en tant qu'il vise des emplacements de parcage excédentaires au sens de ce Code.
§ 4. Les titulaires de permis visés aux paragraphes 2 et 3 sont admis, à l'occasion de leur demande de prolongation ou de demande d'un nouveau permis d'environnement, à invoquer les dispositions de l'article 2.3.54, § 4 du Code bruxellois de l'air, du climat et de la maîtrise de l'énergie.
Le cas échéant, la personne qui sollicite la prolongation ou le nouveau permis d'environnement déterminera, dans sa demande, le nombre d'emplacements de parcage devant être réaffectés aux fonctions déterminées à l'article 2.3.52, § 3, point 3°, du Code bruxellois de l'air, du climat et de la maîtrise de l'énergie.
En tant qu'il porte sur des emplacements de parcage autorisés par application des alinéas qui précèdent, la durée du nouveau permis n'est pas limitée en application du paragraphe 3 du présent article. ".
§ 5. A l'article 18, § 2, de la même ordonnance, tel que modifié par l'ordonnance du 7 juin 2007, est inséré le point suivant :
" 5° le cas échéant, la mention d'une demande de dérogation en vertu de l'article 2.3.54, § 4, du Code bruxellois de l'air, du climat et de la maîtrise de l'énergie, ainsi que des raisons invoquées à l'appui de celle-ci; ".
Les points 5°, 6° et 7° de cette disposition deviennent respectivement les points 6°, 7° et 8°.
§ 6. A l'article 26, alinéa 1er, de la même ordonnance, est inséré le point suivant :
" 7° le cas échéant, la description et l'évaluation détaillées et précises des raisons justifiant une dérogation en vertu de l'article 2.3.54, § 4, du Code bruxellois de l'Air, du Climat et de la maîtrise de l'énergie; ".
Les points 7° et 8° de cette disposition deviennent respectivement les points 8° et 9°.
§ 7. L'article 37 de la même ordonnance est modifié comme suit :
a) A l'alinéa 2 est insérée la disposition suivante :
" 7° le cas échéant, la description et l'évaluation détaillées et précises des raisons justifiant une dérogation en vertu de l'article 2.3.54, § 4, du Code bruxellois de l'air, du climat et de la maîtrise de l'énergie; ".
Les points 7° et 8° de cette disposition deviennent respectivement les points 8° et 9°.
b) Il est inséré un nouvel alinéa 3, rédigé comme suit : " Conformément à l'article 2.3.54, § 4, du Code bruxellois de l'Air, du Climat et de la maîtrise de l'Energie, si la demande implique une dérogation qui concerne plus de dix emplacements supplémentaires, le rapport d'incidences visé à l'alinéa précédent doit être établi par une personne agréée à cet effet. ".
```

### brussels-air-climate-energy-code-2013-fr p-440a7abdd1dc5ac721240cee (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
L'actuel alinéa 3 devient l'alinéa 4.
§ 8. Dans l'article 48, § 1er, de la même ordonnance est inséré un nouvel alinéa 2 rédigé comme suit :
" Si la demande implique une dérogation en vertu de l'article 2.3.54, § 4, du Code bruxellois de l'Air, du Climat et de la maîtrise de l'Energie, elle contient également un rapport d'incidences établi par une personne enregistrée ou agréée à cet effet. Conformément à l'article 2.3.54, § 4, du Code bruxellois de l'Air, du Climat et de la maîtrise de l'Energie, si la demande implique une dérogation qui concerne plus de dix emplacements supplémentaires, le rapport d'incidences doit être établi par une personne enregistrée ou agréée à cet effet. Ce rapport d'incidences comporte une description et une évaluation détaillées et précises des raisons justifiant cette dérogation, de ses incidences sur l'environnement et la mobilité et ainsi que des mesures visant à éviter, supprimer ou réduire celles-ci. ".
L'actuel alinéa 2 devient l'alinéa 3.
§ 9. L'article 62 de la même ordonnance est modifié comme suit.
Le paragraphe 3, alinéa 1er, est complété comme suit :
" 4° le cas échéant, une évaluation, établie par une personne enregistrée ou agréée à cet effet, comportant une description et une évaluation détaillées et précises des raisons justifiant une dérogation en vertu de l'article 2.3.54, § 4, du Code bruxellois de l'Air, du Climat et de la maîtrise de l'Energie, de ses incidences sur l'environnement et la mobilité ainsi que des mesures visant à éviter, supprimer ou réduire celles-ci. Si la demande implique une dérogation qui concerne plus de dix emplacements supplémentaires, l'évaluation des incidences est établie par une personne enregistrée ou agréée à cet effet. ".
La seconde phrase du paragraphe 6, alinéa 1er, est complétée comme suit : ", et statue le cas échéant sur la justification du nombre d'emplacements de parcage autorisé en application de l'article 2.3.54, § 4 du Code bruxellois de l'Air, du Climat et de la maîtrise de l'Energie, en dérogation aux articles 2.3.53 et 2.3.54, §§ 1er à 3 du même Code. ".
Un nouvel alinéa 2, rédigé comme suit, est ajouté au paragraphe 6 : " Sans préjudice de l'article 13ter, § 2, l'autorité compétente refuse partiellement la prolongation pour la partie du permis d'environnement qui concerne des emplacements de parcage excédentaires au sens du Code bruxellois de l'Air, du Climat et de la maîtrise de l'énergie. ".
La seconde phrase du paragraphe 6, alinéa 2 (devenu alinéa 3), est complétée comme suit :
" Toutefois, en tant qu'elle porte sur la partie du permis d'environnement qui concerne des emplacements de parcage excédant les normes fixées par les articles 2.3.53 et 2.3.54, §§ 1er à 3, du Code bruxellois de l'Air, du Climat et de la maîtrise de l'énergie, le permis est prolongé aux conditions contenues dans la demande de prolongation, sans préjudice de l'article 13ter, § 2. ".
CHAPITRE 2. - Modifications de l'ordonnance du 25 mars 1999 relative à la recherche, la constatation, la poursuite et la répression des infractions en matière d'environnement
```

### brussels-air-climate-energy-code-2013-fr p-0d34d72a15d66319d23b62ae (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8)

```text
Art. 4.1.2.§ 1er. A l'article 2 de l'ordonnance du 25 mars 1999 relative à la recherche, la constatation, la poursuite et la répression des infractions en matière d'environnement, sont apportées les modifications suivantes :
1° le point 4° est remplacé par ce qui suit : " 4° le Code bruxellois de l'air, du climat et de la maîtrise de l'énergie ";
2° le point 19° est abrogé;
3° le point 20° est abrogé;
4° les points 21°, 22°, 23°, 24°, 25°, 26°, 27°, 28° et 29° deviennent respectivement les points 19°, 20°, 21°, 22°, 23°, 24°, 25°, 26° et 27°.
§ 2. A l'article 4 de la même ordonnance, les mots " et du chapitre 1er du titre 2 du livre 2 du Code bruxellois de l'Air, du Climat et de la maîtrise de l'Energie " sont insérés après les mots " la loi du 26 mars 1971 sur la protection des eaux souterraines ".
§ 3. A l'article 32, 1°, de la même ordonnance, les mots " de l'ordonnance du 25 mars 1999 relative à l'évaluation et l'amélioration de la qualité de l'air ambiant " sont remplacés par les termes " du Code bruxellois de l'Air, du Climat et de la maîtrise de l'énergie ".
§ 4. L'article 32, 13°, de la même ordonnance est remplacé par ce qui suit :
" 13° au sens du Code bruxellois de l'Air, du Climat et de la maîtrise de l'énergie, celui qui :
a) étant déclarant, omet de notifier le changement de déclarant, de conseiller PEB ou de l'architecte chargé du contrôle de l'exécution des travaux conformément au prescrit de l'article 2.2.9, § 2;
b) étant architecte, ne respecte pas les obligations imposées par l'article 2.2.10 ou arrêtées par le Gouvernement en vertu de l'article 2.2.10;
c) étant déclarant, ne respecte pas les obligations imposées par l'article 2.2.9, § 4 et l'article 2.2.10, § 6. ".
§ 5. L'article 33, 14°, de la même ordonnance est remplacé par ce qui suit :
" 14° au sens du Code bruxellois de l'Air, du Climat et de maîtrise de l'énergie :
a) étant déclarant, omet de désigner un conseiller PEB conformément au prescrit de l'article 2.2.9, § 1er;
b) étant déclarant, ne transmet pas la notification de début des travaux conformément au prescrit de l'article 2.2.8;
c) étant architecte ou déclarant, ne notifie pas respectivement le fichier de calcul ou la déclaration PEB dans les formes et délais prévus à l'article 2.2.11;
d) étant la personne à qui il incombe de respecter les obligations dans les conditions arrêtées par le Gouvernement en vertu de l'article 2.2.17, ne les respecte pas;
e) étant la personne soumise à agrément visée à l'article 2.5.1, exerce sans être agréée;
f) étant soumis à l'obligation imposée à l'article 2.2.14, § 1er, 1°, ne la respecte pas;
```

### brussels-brudalex-2016 p-4af54cb81c573440ef962d58 (cited by lk-0e477f84-9dd6-4184-a93d-bdb75cd820e5, lk-5f6e1832-311f-4b6f-96d9-50b8e827d823, lk-70015619-4f26-4909-8d8f-ab850f25c646, lk-cc9dabfc-c795-4a70-9abf-4275a6f469cb)

```text
Art. 4.8.2. [1 § 1. De uitbating van een vaste breker binnen het Brussels Hoofdstedelijk Gewest is onderworpen aan milieuvergunning voor de rubriek 48 van het besluit van de Brusselse Hoofdstedelijke Regering van 4 maart 1999 tot vaststelling van de ingedeelde inrichtingen van klasse IB, IC, ID, II en III in uitvoering van artikel 4 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen.
§ 2. Laat zich registreren volgens de voorwaarden van de ordonnantie betreffende de milieuvergunningen en de voorwaarden van artikel 4.8.3, de natuurlijke of rechtspersoon die:
1. een mobiele breker op een bouw- en sloopwerf uitbaat binnen het Brussels Hoofdstedelijk Gewest;
2. een mobiele of vaste breker uitbaat buiten het Brussels Hoofdstedelijk Gewest en die de einde-afvalfase wil bekomen voor gerecycleerde granulaten voor gebruik in het Brussels Hoofdstedelijk Gewest.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-f0f9987fce4c41dd4bedde18 (cited by lk-0e477f84-9dd6-4184-a93d-bdb75cd820e5, lk-5f6e1832-311f-4b6f-96d9-50b8e827d823, lk-70015619-4f26-4909-8d8f-ab850f25c646, lk-cc9dabfc-c795-4a70-9abf-4275a6f469cb)

```text
Art. 4.8.3. [1 Toelatingsaanvraag
§ 1. De aanvrager van een milieuvergunning of de verlenging ervan, zoals bepaald in artikel 4.8.2, § 1, voegt aan de aanvraag het bijkomend formulier toe dat Leefmilieu Brussel ter beschikking stelt.
§ 2. De aanvrager van een registratie, zoals bepaald in artikel 4.8.2, § 2, voegt aan de aanvraag het bijkomend formulier toe dat Leefmilieu Brussel ter beschikking stelt.
§ 3. De minimale inhoud van het formulier opgenomen in paragrafen 1 en 2 is vastgelegd in bijlage 20 van huidig besluit.
§ 4. De aanvrager van een milieuvergunning of een registratie met het oog op breekactiviteiten van gerecycleerde granulaten voldoet aan de bepalingen vermeld in artikel 3.1.3. Paragrafen 1 en 2 van artikel 3.1.4 zijn niet van toepassing.
§ 5. De uitbater van een breker sluit, voorafgaand aan de milieuvergunnings- of de registratieaanvraag, aan bij een geregistreerde beheerorganisatie. Het kwaliteitbeheersysteem zoals bepaald in artikel 4.8.5 wordt voorafgaand goedgekeurd door de geregistreerde beheerorganisatie.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
Afdeling 3. [1 - Productie van gerecycleerde granulaten]1
----------
(1)<BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-6c6119eeb7a4a70e2a61e28b (context by lk-0e477f84-9dd6-4184-a93d-bdb75cd820e5, lk-5f6e1832-311f-4b6f-96d9-50b8e827d823, lk-70015619-4f26-4909-8d8f-ab850f25c646, lk-cc9dabfc-c795-4a70-9abf-4275a6f469cb)

```text
Art. 4.8.4.TOEKOMSTIG_RECHT.
[1 § 1. De breker beschikt over een webgebaseerd informatiesysteem dat gekoppeld is met een GPS-volgsysteem dat autonoom en draadloos informatie doorstuurt naar een centrale server die door de geregistreerde beheerorganisatie opgevolgd wordt. Deze informatie omvat minstens:
1. de correcte positie van de installatie;
2. de activiteitsstatus van de installatie;
3. de productieperiode.
§ 2. Leefmilieu Brussel kan te allen tijde de gegevens van deze centrale server raadplegen.
§ 3. Een mobiele breker op een bouw- of sloopwerf verwerkt enkel puin van de desbetreffende werf.
§ 4. Alleen puin dat niet schadelijk is voor het milieu en de gezondheid en dat na verwerking milieuhygiënische en bouwtechnische verantwoorde eindeafvalmaterialen oplevert, wordt aanvaard door de uitbater van de breker.
Asfaltpuin wordt bij aanvaarding door de uitbater van de breker bijkomend gecontroleerd met de PAK-spraytest. Leefmilieu Brussel kan de technische details voor deze test bepalen via een code van goede praktijken.
§ 5. Het puin bevat de volgende stoffen en materialen niet:
1. teerhoudend asfalt;
2. roofing;
3. spoorwegballast;
4. vlieg- en bodemassen, slakken.
Het puin is niet:
1. visueel of organoleptisch verontreinigd met asbestvezels of asbestverdachte materialen, teer, andere gevaarlijke afvalstoffen en verontreinigende stoffen zoals roet, loodhoudende verven, minerale oliën, ...;
2. afkomstig van een site waar een brand heeft plaatsgevonden;
3. afkomstig van bodembehandelingswerken conform de ordonnantie bodem;
4. fysisch verontreinigd met meer dan 5 % (massa/massa) van gips, glas, hout, cellenbeton en kunststoffen.
De fysische verontreiniging van het puin met grond en zand mag de productie van conforme gerecycleerde granulaten in de installatie niet belemmeren. De criteria worden vastgelegd in het kwaliteitbeheersysteem.
```

### brussels-brudalex-2016 p-ffa04b194e33f2685d9064d1 (context by lk-0e477f84-9dd6-4184-a93d-bdb75cd820e5, lk-5f6e1832-311f-4b6f-96d9-50b8e827d823, lk-70015619-4f26-4909-8d8f-ab850f25c646, lk-cc9dabfc-c795-4a70-9abf-4275a6f469cb)

```text
Art. 4.7.14. [1 Inrichting voor de verwerking door desinfectie
§ 1. De inrichting voor verwerking door desinfectie voldoet minimum aan de volgende vereisten:
1. de reductie van het aantal micro-organismen, gemeten door telling van de levensvatbare aerobe bacterieflora, is gelijk aan of hoger dan 5 log10;
2. het monster omvat geen specifieke bacteriële indicatoren zoals enterobacteriën, Staphylococcus aureus, Pseudomonas aeruginosa, en andere indicator micro-organismes als daartoe aanleiding is;
3. indien de wijziging van het uitzicht van de afvalstoffen wordt veroorzaakt door vermaling, heeft minstens 80 % van het verwerkte afval een granulometrie kleiner dan 30 mm.
§ 2. De inrichting voor de verwerking door desinfectie is uitgerust met middelen voor continue controle van het goede procesverloop. Een alarmsysteem meldt alle onregelmatigheden. In het geval van een onregelmatigheid en/of wanneer het resultaat van de verwerking door desinfectie niet gegarandeerd kan worden, wordt de afvalstoffen verwerkt als risicohoudende afvalstoffen van de zorg.
§ 3. In de inrichting voor de verwerking door desinfectie mogen enkel risicohoudende afvalstoffen van de zorg worden gehanteerd die verpakt zijn conform bijlage 18.
§ 4. De verwerking door desinfectie van risicohoudende afvalstoffen van de zorg vindt plaats binnen een termijn die toelaat dat alle gevaar en hinder voor het leefmilieu en de volksgezondheid vermeden wordt.
§ 5. Er wordt een register van verwerking van risicohoudende afvalstoffen van de zorg bijgehouden. Voor elke cyclus van de verwerking door desinfectie vermeldt het:
1. de registratie van gedetailleerde gegevens betreffende de kritieke parameters voor beheersing van de behandeling;
2. het verslag van de vastgestelde technische problemen en de eventueel uitgevoerde herstellingen.
De gegevens worden geregistreerd voor elke cyclus en bijgehouden op zodanige manier dat de exploitant en de bevoegde overheid de werking van de inrichting kunnen controleren. ]1
----------
(1)<Ingevoegd bij BESL 2022-06-23/14, art. 7, 005; Inwerkingtreding : 29-07-2023>
HOOFDSTUK 8. [1 - Gerecycleerde granulaten]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
Afdeling 1. [1 - Algemeen]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-988c73ae428f0b4152ed934a (cited by lk-0e477f84-9dd6-4184-a93d-bdb75cd820e5, lk-5f6e1832-311f-4b6f-96d9-50b8e827d823, lk-70015619-4f26-4909-8d8f-ab850f25c646, lk-cc9dabfc-c795-4a70-9abf-4275a6f469cb)

```text
Art. 4.8.1. [1 § 1. Dit hoofdstuk is van toepassing op de productie en het gebruik van gerecycleerde granulaten die op duurzame wijze toegepast worden en die:
1. verwerkt worden in een ander materiaal met behulp van een bindmiddel, of;
2. zich niet vermengen met de bodem.
§ 2. De aard van het bindmiddel van de gerecycleerde granulaten die overeenkomstig paragraaf 1, punt 1, worden gebruikt, voorkomt dat de gerecycleerde granulaten zich vermengen met en uitlogen naar de bodem of het grondwater. Het bindmiddel zelf dat wordt gebruikt bij het toepassen van de gerecycleerde granulaten vermengt zich niet met, of loogt niet uit naar de bodem of het grondwater.
§ 3. De gerecycleerde granulaten die overeenkomstig paragraaf 1, punt 2, worden gebruikt, voldoen aan de volgende cumulatieve voorwaarden:
1. ze brengen geen bodem- en grondwaterverontreiniging teweeg in de zin van de ordonnantie bodem;
2. ze komen niet in contact met het afstromend water en het grondwater. De verharding of de afdekking is zo aangebracht dat het water maximaal wegstroomt van het toepassingsgebied;
3. ze zijn duidelijk te onderscheiden van de onderliggende en omringende bodem, zodanig dat ze eenvoudig en afzonderlijk te verwijderen zijn bij het wegvallen van de functie;
4. ze hebben een stabiliserende of dragende functie voor de constructie;
5. ze hebben een functionele toepassing en waarvan de dikte gemotiveerd is in de aanvraag van stedenbouwvergunning, milieuvergunning of, in voorkomend geval, in het typebestek;
6. deze voorwaarden worden vermeld in het typebestek indien aanwezig.
§ 4. Wie beroep wilt doen op een toepassing die niet is opgenomen in paragraaf 2 of 3, dient een schriftelijke aanvraag in bij Leefmilieu Brussel. De aanvraag bevat een gedetailleerde beschrijving van de geplande toepassing van gerecycleerde granulaten en een rechtvaardiging waaruit blijkt dat de toepassing geen bodem- en grondwaterverontreiniging teweegbrengt. Leefmilieu Brussel beschikt over 30 dagen om de aanvraag goed te keuren of te weigeren.
§ 5. Een tijdelijke toepassing van gerecycleerde granulaten op een werf is toegestaan op voorwaarde dat:
1. de gerecycleerde granulaten voldoen aan de voorwaarden van afdeling 4 en 5 van dit hoofdstuk;
2. het gebruik functioneel noodzakelijk is voor het verloop van de werf en duidelijk omschreven is in de aanvraag tot stedenbouwkundige vergunning, milieuvergunning of werftoelating;
3. het gebruik beperkt is tot de duur van de werf en voor maximaal drie jaar. Deze termijn is niet hernieuwbaar;
4. de gerecycleerde granulaten op het einde van de werf, en ten laatste drie jaar na hun plaatsing, volledig verwijderd worden.
§ 6. De gerecycleerde granulaten toegepast volgens de bepalingen van hoofdstuk 9 van titel IV voldoen aan huidig hoofdstuk, met uitzondering van onderafdeling 1 van afdeling 4 en artikelen 4.8.16 en 4.8.17, en aan hoofdstuk 9.
§ 7. Tenzij anders of specifiek bepaald, zijn titels I en III van toepassing.]1
----------
```

### brussels-brudalex-2016 p-88fa75306343117f24b960be (cited by lk-0e477f84-9dd6-4184-a93d-bdb75cd820e5, lk-5f6e1832-311f-4b6f-96d9-50b8e827d823, lk-70015619-4f26-4909-8d8f-ab850f25c646, lk-cc9dabfc-c795-4a70-9abf-4275a6f469cb)

```text
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
Afdeling 2. [1 - Toelatingen voor de productie van gerecycleerde granulaten met behulp van een breker]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 01-08-2025>
```

### brussels-brudalex-2016 p-acebd09b5b612318ffb3d40f (context by lk-0e477f84-9dd6-4184-a93d-bdb75cd820e5)

```text
§ 6. Andere stoffen in een hoeveelheid waarmee de kwaliteit van de gerecycleerde granulaten in gevaar kan komen, zoals bepaald in artikel 4.8.7, zijn verboden.]1
----------
(1)<BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>
```

### brussels-brudalex-2016 p-b3e09bfb412663a20dd55ada (cited by lk-0e477f84-9dd6-4184-a93d-bdb75cd820e5)

```text
Art. 4.8.5.TOEKOMSTIG_RECHT.
[1 Kwaliteitbeheersysteem
§ 1. De uitbater van de breker beschikt over een kwaliteitbeheersysteem zoals bepaald in artikel 3.5.4 en dit bevat bijkomend volgende elementen:
1. acceptatiecriteria en -procedure;
2. strategie voor staalname en analyses;
3. procedure bij aanlevering van afvalstoffen die niet voldoen aan de acceptatiecriteria.
§ 2. De acceptatiecriteria zijn op elk moment beschikbaar voor de afvalstoffenhouder en worden aan iedere offerte toegevoegd.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>
```

### brussels-brudalex-2016 p-e9c3a053333f978c381ad1ee (context by lk-0e477f84-9dd6-4184-a93d-bdb75cd820e5)

```text
Art. 4.8.6.TOEKOMSTIG_RECHT.
[1 Algemene voorwaarden
§ 1. De breker voldoet aan artikel 3.5.2.
§ 2. De uitbater van de breker is steeds aangesloten bij een geregistreerde beheerorganisatie.
§ 3. De uitbater van de breker beschikt over voldoende en gekwalificeerd personeel om:
1. asbest en andere gevaarlijke stoffen te herkennen;
2. doeltreffend in te staan voor het toezicht op en de controle van de productie van gerecycleerde granulaten.
§ 4. De uitbater van de breker beschikt over het certificaat, zoals vermeld in artikel 4.8.28, voor de productie van gerecycleerde granulaten voor gebruik in het Brussels Hoofdstedelijk Gewest.]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>
Afdeling 4.TOEKOMSTIG_RECHT.
[1 - Voorwaarden voor gebruik van gerecycleerde granulaten]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>
Onderafdeling 1.TOEKOMSTIG_RECHT.
[1 - Kwaliteits- en gebruikscriteria tot het bekomen van de einde-afvalfase van gerecycleerde granulaten]1
----------
(1)<Ingevoegd bij BESL 2024-10-24/16, art. 2, 006; Inwerkingtreding : 13-08-2027>
```

### brussels-planning-code-cobat-2004 p-4ac4efe40d47e88d026e4c19 (cited by lk-50472125-f40c-4fac-849b-855fe40a869f)

```text
Art. 204. � 1. Het stedenbouwkundig attest vervalt wanneer er, binnen de twee jaar na de afgifte ervan, geen enkele aanvraag om vergunning is ingediend of wanneer de binnen die termijn ingediende aanvraag om vergunning achteraf het voorwerp is van een definitieve beslissing tot weigering.
� 2. Betreft het een gemengd project, dan wordt het stedenbouwkundig attest geschorst zolang geen definitief milieuattest verkregen werd.
Het afgeven van een negatief milieuattest houdt van rechtswege de nietigheid van het stedenbouwkundig attest in.
De in � 1 bedoelde termijn van twee jaar wordt geschorst zolang het overeenkomstige definitieve milieuattest niet is verkregen. (426)
```

### brussels-planning-code-cobat-2004 p-b431338dee4f067749534853 (cited by lk-50472125-f40c-4fac-849b-855fe40a869f)

```text
Art. 205.[1 � 1.]1 Wanneer de aanvraag om een stedenbouwkundig attest aan speciale regelen van openbaarmaking is onderworpen, is de vergunningsaanvraag daarvan vrijgesteld, op voorwaarde dat er geen nieuwe redenen die dergelijke maatregelen zouden rechtvaardigen, zijn ontstaan. Het advies van de overlegcommissie blijft evenwel vereist indien dat wordt voorgeschreven door een in een plan, of in een stedenbouwkundige verordening opgenomen bepaling.
[1 � 2. Wanneer de aanvraag voor een stedenbouwkundig attest werd onderworpen aan een effectenbeoordeling en de vergunningsaanvraag die werd ingediend binnen de in artikel 204 ingestelde termijn overeenstemt met het afgegeven attest of er enkel van afwijkt voor aspecten die niet vallen onder het toepassingsgebied van bijlage A of B van onderhavig Wetboek, wordt de vergunningsaanvraag vrijgesteld van de formaliteiten inzake de effectenbeoordeling.
Wanneer de wijzigingen die in het project werden aangebracht tussen de afgifte van het attest en de indiening van de in het voorgaande lid bedoelde vergunningsaanvraag, vallen onder het toepassingsgebied van :
- bijlage A van onderhavig Wetboek, is de vergunningsaanvraag onderworpen aan een effectenbeoordeling overeenkomstig de artikelen 175/2 en volgende;
- bijlage B van onderhavig Wetboek, moet bij de vergunningsaanvraag een effectenrapport worden gevoegd overeenkomstig de artikelen 175/15 en volgende.]1
----------
(1)<ORD 2017-11-30/19, art. 183, 025; Inwerkingtreding : 01-09-2019>
HOOFDSTUK V.
<Opgeheven bij ORD 2017-11-30/19, art. 184, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-d6b0a1409dc6339dd6fad51e (context by lk-50472125-f40c-4fac-849b-855fe40a869f)

```text
Art. 205/1.
<Opgeheven bij ORD 2017-11-30/19, art. 184, 025; Inwerkingtreding : 01-09-2019>
TITEL V. - BESCHERMING VAN HET ONROERENDE ERFGOED.
HOOFDSTUK I. - Algemeen.
```

### brussels-planning-code-cobat-2004 p-6fb946b9f231c98e6a3bf011 (context by lk-50472125-f40c-4fac-849b-855fe40a869f)

```text
Art. 203.Onder voorbehoud van de resultaten van de grondige behandeling die zou plaatsvinden indien een vergunningsaanvraag zou worden ingediend, duidt het stedenbouwkundig attest aan in welke mate de [1 ...]1 bestemming [1 en, in voorkomend geval, het voorgenomen gebruik]1 voor het goed en de handelingen en werken die erop zouden worden uitgevoerd, kunnen worden aanvaard. (424)
----------
(1)<ORD 2017-11-30/19, art. 182, 025; Inwerkingtreding : 01-09-2019>
```

### flemish-dabm-decree-1995 p-6a702f06902d2b58e7f37fa6 (context by lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b)

```text
ART. 3.1.2. (vanaf 2026-11-03)
De definities van de verordening, vermeld in artikel 3.1.1, derde lid, zijn van toepassing voor deze titel van het decreet.
In deze titel van het decreet wordt verstaan onder:
1° inrichtingen: de inrichtingen, vermeld in artikel 5.1.1, 9°;
2° activiteiten: de activiteiten, vermeld in artikel 5.1.1, 1°;
3° ingedeelde inrichting of activiteit: de ingedeelde inrichting of activiteit, vermeld in artikel 5.1.1, 8°;
4° vergunningverlenende overheid: de overheid die de omgevingsvergunning, vermeld in het decreet van 25 april 2014 betreffende de omgevingsvergunning, kan afleveren;
5° exploitant: de exploitant, vermeld in artikel 5.1.1, 4°;
6° certificatie: een bevestiging door een onafhankelijke derde partij, op basis van een conformiteitsbeoordeling, dat aan de eisen van internationale normen, industriële specificaties of technische regels wordt voldaan;
7° milieuaudit: een beheersinstrument dat een systematische, gedocumenteerde, periodieke en objectieve evaluatie omvat van de wijze van functioneren van de ingedeelde inrichting of activiteit, van het beheersysteem en van de werkwijzen en processen die voor de milieubescherming bedoeld zijn, om:
a) de beheerscontrole op de activiteiten die van invloed kunnen zijn op het milieu, te vergemakkelijken;
b) erop toe te zien dat het milieubeleid van de ingedeelde inrichting of activiteit wordt nageleefd;
8° milieubeheersysteem: het gedeelte van het algemene beheersysteem dat de organisatiestructuur, planning, verantwoordelijkheden, praktijken, procedures, processen en middelen omvat die nodig zijn voor het ontwikkelen, uitvoeren, realiseren, toetsen en continu verbeteren van het milieubeleid en het beheren van de milieuaspecten;
9° milieubeleid: de algemene plannen en het beleid van een ingedeelde inrichting of activiteit met betrekking tot haar milieuprestatie, zoals officieel vastgesteld door het hoogste leidinggevende niveau van de ingedeelde inrichting of activiteit, met inbegrip van de naleving van alle toepasselijke wettelijke milieuvoorschriften en ook van een verbintenis tot voortdurende verbetering van de milieuprestaties. Dat beleid biedt een kader voor maatregelen en de vaststelling van milieudoelstellingen en streefcijfers;
10° milieudoelstelling: de door een ingedeelde inrichting of activiteit voor zichzelf vastgestelde algemene, uit het milieubeleid voortvloeiende, doelstelling ten aanzien van de met milieubewust handelen te behalen resultaten, die een ingedeelde inrichting of activiteit nastreeft en die waar mogelijk wordt gekwantificeerd.
```

### flemish-dabm-decree-1995 p-499ac9397219a75b8466f424 (cited by lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b)

```text
ART. 3.2.1. (vanaf 2026-11-03)
```

### flemish-dabm-decree-1995 p-b9009d272fb4fd9b48083387 (cited by lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b)

```text
§1. De exploitant van een ingedeelde inrichting of activiteit van de eerste klasse stelt een milieucoördinator aan. De Vlaamse Regering kan een vrijstelling verlenen voor bepaalde categorieën van inrichtingen of activiteiten.
```

### flemish-dabm-decree-1995 p-673d574fc6a45ed59149b7e0 (cited by lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b)

```text
§2. De Vlaamse Regering wijst de ingedeelde inrichtingen of activiteiten van de tweede klasse aan waarvoor de exploitant een milieucoördinator aanstelt.
```

### flemish-dabm-decree-1995 p-8396367cbb4965c960513e53 (cited by lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b)

```text
§3. De vergunningverlenende overheid kan de exploitant van een ingedeelde inrichting of activiteit die niet vermeld is in paragraaf 1 of 2, opleggen een milieucoördinator aan te stellen als de aard van de ingedeelde inrichting of activiteit, de
milieueffecten of milieuaspecten dat verantwoorden. Ze bepaalt daarbij ook het vereiste niveau van de milieucoördinator.
```

### flemish-dabm-decree-1995 p-7f75a1dcf9d75403cb114c4e (cited by lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b)

```text
§4. De milieucoördinator kan een werknemer zijn van de exploitant of een externe persoon.
Als dat geen afbreuk doet aan een goede en kwaliteitsvolle taakvervulling, kan voor twee of meer ingedeelde inrichtingen of activiteiten een gezamenlijke milieucoördinator worden aangesteld.
```

### flemish-dabm-decree-1995 p-41c7498fd8f9f15c46b534e6 (context by lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b)

```text
§5. Als verschillende ingedeelde inrichtingen of activiteiten een milieutechnische eenheid vormen, kan de vergunningverlenende overheid de aanstelling van een gezamenlijke milieucoördinator verplicht stellen.
```

### flemish-dabm-amendment-decree-2026-07-10 p-ed5d33457c8a4da5b98b54c7 (context by lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b)

```text
Art. 22. In artikel 2, eerste lid, 1°, van het decreet van 25 april 2014 betreffende de omgevingsvergunning, wordt de zinsnede "die zich voor milieubescherming inzetten," vervangen door de zinsnede "die zich inzetten voor de bescherming van de menselijke gezondheid of milieubescherming,".
HOOFDSTUK 4. - Slotbepaling
```

### flemish-dabm-amendment-decree-2026-07-10 p-4b8541450932728292c2c06f (cited by lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b)

```text
Art. 23. Dit decreet treedt in werking op een datum die de Vlaamse Regering vaststelt en uiterlijk op 1 januari 2027.
```

### flemish-dabm-amendment-decree-2026-07-10 p-1617ea96699932cd15cd39db (context by lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b)

```text
Parlementaire werkzaamheden
Zitting 2025-2026 Documenten: - Ontwerp van decreet : 876 - Nr. 1 - Amendementen : 876 - Nr. 2 - Verslag : 876 - Nr. 3 - Tekst aangenomen door de plenaire vergadering : 876 - Nr. 4 Handelingen - Bespreking en aanneming: Vergadering van 8 juli 2026.
```

### flemish-dabm-amendment-decree-2026-07-10 p-b03b1fd714e1b5e4a69bbc08 (context by lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b)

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
Dossiernummer : 2026071013
Naar boven
Naar boven
```

### flemish-dabm-amendment-decree-2026-07-10 p-2eb49c51635a1563937dfca9 (cited by lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b)

```text
Titel
2026006084
10 JULI 2026. - Decreet tot wijziging van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 25 april 2014 betreffende de omgevingsvergunning, wat betreft de omzetting van richtlijn (EU) 2024/1785 van het Europees Parlement en de Raad van 24 april 2024 tot wijziging van Richtlijn 2010/75/EU van het Europees Parlement en de Raad inzake industriële emissies (geïntegreerde preventie en bestrijding van verontreiniging) en Richtlijn 1999/31/EG van de Raad betreffende het storten van afvalstoffen en andere diverse wijzigingen ter optimalisatie
Bron: Vlaamse Overheid
Publicatie: 13 augustus 2026
Nummer: 2026006084
bladzijde: 43798
Dossiernummer: 2026-07-10/13
Inwerkingtreding : 3 november 2026
Deze tekst heeft de volgende teksten gewijzigd:
1995035716 2014036510
1 uitvoeringbesluit
```

### flemish-dabm-amendment-decree-2026-07-10 p-2073aaaddb336c361efe1d0b (context by lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepalingen
```

### flemish-dabm-amendment-decree-2026-07-10 p-1e61df1bab9a97b678c2c249 (context by lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b)

```text
Art. 4. Artikel 3.1.2 van hetzelfde decreet, ingevoegd bij het decreet van 19 april 1995 en gewijzigd bij de decreten van 18 december 2002, 21 december 2007 en 25 april 2014, wordt vervangen door wat volgt:
"Art. 3.1.2. De definities van de verordening, vermeld in artikel 3.1.1, derde lid, zijn van toepassing voor deze titel van het decreet.
In deze titel van het decreet wordt verstaan onder:
1° inrichtingen: de inrichtingen, vermeld in artikel 5.1.1, 9° ;
2° activiteiten: de activiteiten, vermeld in artikel 5.1.1, 1° ;
3° ingedeelde inrichting of activiteit: de ingedeelde inrichting of activiteit, vermeld in artikel 5.1.1, 8° ;
4° vergunningverlenende overheid: de overheid die de omgevingsvergunning, vermeld in het decreet van 25 april 2014 betreffende de omgevingsvergunning, kan afleveren;
5° exploitant: de exploitant, vermeld in artikel 5.1.1, 4° ;
6° certificatie: een bevestiging door een onafhankelijke derde partij, op basis van een conformiteitsbeoordeling, dat aan de eisen van internationale normen, industriële specificaties of technische regels wordt voldaan;
7° milieuaudit: een beheersinstrument dat een systematische, gedocumenteerde, periodieke en objectieve evaluatie omvat van de wijze van functioneren van de ingedeelde inrichting of activiteit, van het beheersysteem en van de werkwijzen en processen die voor de milieubescherming bedoeld zijn, om:
a) de beheerscontrole op de activiteiten die van invloed kunnen zijn op het milieu, te vergemakkelijken;
b) erop toe te zien dat het milieubeleid van de ingedeelde inrichting of activiteit wordt nageleefd;
8° milieubeheersysteem: het gedeelte van het algemene beheersysteem dat de organisatiestructuur, planning, verantwoordelijkheden, praktijken, procedures, processen en middelen omvat die nodig zijn voor het ontwikkelen, uitvoeren, realiseren, toetsen en continu verbeteren van het milieubeleid en het beheren van de milieuaspecten;
9° milieubeleid: de algemene plannen en het beleid van een ingedeelde inrichting of activiteit met betrekking tot haar milieuprestatie, zoals officieel vastgesteld door het hoogste leidinggevende niveau van de ingedeelde inrichting of activiteit, met inbegrip van de naleving van alle toepasselijke wettelijke milieuvoorschriften en ook van een verbintenis tot voortdurende verbetering van de milieuprestaties. Dat beleid biedt een kader voor maatregelen en de vaststelling van milieudoelstellingen en streefcijfers;
10° milieudoelstelling: de door een ingedeelde inrichting of activiteit voor zichzelf vastgestelde algemene, uit het milieubeleid voortvloeiende, doelstelling ten aanzien van de met milieubewust handelen te behalen resultaten, die een ingedeelde inrichting of activiteit nastreeft en die waar mogelijk wordt gekwantificeerd.".
```

### flemish-dabm-amendment-decree-2026-07-10 p-b56c7a9d9ec2c19527654f9a (cited by lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b)

```text
Art. 5. Artikel 3.2.1 van hetzelfde decreet, ingevoegd bij het decreet van 19 april 1995 en gewijzigd bij de decreten van 27 maart 2009, 23 december 2010, 25 april 2014 en 26 april 2019, wordt vervangen door wat volgt:
"Art. 3.2.1. § 1. De exploitant van een ingedeelde inrichting of activiteit van de eerste klasse stelt een milieucoördinator aan. De Vlaamse Regering kan een vrijstelling verlenen voor bepaalde categorieën van inrichtingen of activiteiten.
§ 2. De Vlaamse Regering wijst de ingedeelde inrichtingen of activiteiten van de tweede klasse aan waarvoor de exploitant een milieucoördinator aanstelt.
§ 3. De vergunningverlenende overheid kan de exploitant van een ingedeelde inrichting of activiteit die niet vermeld is in paragraaf 1 of 2, opleggen een milieucoördinator aan te stellen als de aard van de ingedeelde inrichting of activiteit, de milieueffecten of milieuaspecten dat verantwoorden. Ze bepaalt daarbij ook het vereiste niveau van de milieucoördinator.
§ 4. De milieucoördinator kan een werknemer zijn van de exploitant of een externe persoon.
Als dat geen afbreuk doet aan een goede en kwaliteitsvolle taakvervulling, kan voor twee of meer ingedeelde inrichtingen of activiteiten een gezamenlijke milieucoördinator worden aangesteld.
§ 5. Als verschillende ingedeelde inrichtingen of activiteiten een milieutechnische eenheid vormen, kan de vergunningverlenende overheid de aanstelling van een gezamenlijke milieucoördinator verplicht stellen.".
```

### flemish-dabm-amendment-decree-2026-07-10 p-8d406cff1cdef8f3bbb9c89b (context by lk-5dbc1ec9-6f6b-497f-b7ea-8115bc1e526b)

```text
Art. 6. Artikel 3.2.2 van hetzelfde decreet, ingevoegd bij het decreet van 19 april 1995 en gewijzigd bij de decreten van 23 december 2011 en 25 april 2014, wordt vervangen door wat volgt:
"Art. 3.2.2. De aanstelling van een milieucoördinator heeft onder meer als doel:
1° te waken over de naleving van de milieuwetgeving binnen de ingedeelde inrichting of activiteit en eventuele vastgestelde tekortkomingen te rapporteren aan de exploitant en voorstellen te doen om deze te verhelpen;
2° bij te dragen aan de ontwikkeling, uitvoering en evaluatie van het milieubeleid van de ingedeelde inrichting of activiteit;
3° advies te verlenen aan de exploitant over milieuaspecten en de impact ervan op de milieuprestaties van de ingedeelde inrichting of activiteit;
4° aan de exploitant te adviseren en te rapporteren over de milieueffecten van de ingedeelde inrichting of activiteit;
5° bij te dragen aan de interne en externe communicatie van het milieubeleid en het beheer van de milieuaspecten van de ingedeelde inrichting of activiteit;
6° medewerking te verlenen aan evaluaties door de overheid in het kader van milieu.
De Vlaamse Regering bepaalt de nadere regels met betrekking tot de opdracht van de milieucoördinator om de doelen, vermeld in het eerste lid, te vervullen.".
```

### flemish-vlarem-ii-1995 p-d06f68e6f91a5127c2d98cd6 (context by lk-783027f4-8a6a-4c86-9020-33f16ea58c08, lk-8c77a728-0fdd-4533-92af-0dba058a63ab)

```text
§ 3. Tenzij het anders bepaald is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, mag de normale aanvoer van bodemmaterialen niet vóór 7 uur en na 19 uur plaatsvinden.
```

### flemish-vlarem-ii-1995 p-3c3aced08615a1cc32c86673 (cited by lk-783027f4-8a6a-4c86-9020-33f16ea58c08)

```text
§ 4. Tenzij het anders bepaald is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, houdt de exploitant een register bij waarin ten minste de volgende gegevens worden genoteerd over de aanvoer van de niet-verontreinigde bodemmaterialen :
1° het volgnummer, de datum en het uur van de aanvoer;
2° de herkomst en de oorsprong;
3° de vervoerder;
4° de aangevoerde hoeveelheid;
5° opmerkingen over de aangevoerde partij, met inbegrip van de geweigerde vrachten, als dat van toepassing is.
```

### flemish-vlarem-ii-1995 p-c4c3a4e6ec867ac8165b6d9a (context by lk-783027f4-8a6a-4c86-9020-33f16ea58c08)

```text
ART. 5.61.1. (vanaf 2019-04-01)
```

### flemish-vlarem-ii-1995 p-f6480546b3323e0e3525f091 (context by lk-783027f4-8a6a-4c86-9020-33f16ea58c08, lk-8c77a728-0fdd-4533-92af-0dba058a63ab)

```text
ART. 5.53.4.4. (vanaf )
[Gedurende ten minste twee maanden voorafgaand aan het oppompen van grondwater moe­ten wekelijkse peilme­tingen worden uitgevoerd in de peilputten, bedoeld in artikel 5.53.4.1. (ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999)]
```

### flemish-vlarem-ii-1995 p-28136c51a8ff752e516df673 (cited by lk-783027f4-8a6a-4c86-9020-33f16ea58c08, lk-8c77a728-0fdd-4533-92af-0dba058a63ab)

```text
ART. 5.60.1. (vanaf )
[De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen, ingedeeld onder rubriek 60 van de indelingslijst. (ing. B.V.R. 31 mei 2002, art. 4, I: 29 juni 2002)]
```

### flemish-vlarem-ii-1995 p-dfc476515043af462dff1c4d (context by lk-783027f4-8a6a-4c86-9020-33f16ea58c08, lk-8c77a728-0fdd-4533-92af-0dba058a63ab)

```text
ART. 6.3.0.2. (vanaf )
Het gebruik en de intensiteit van licht­bronnen in open lucht zijn beperkt tot de noodwen­digheden inzake uitba­ting en vei­ligheid. De verlich­ting is dermate geconcipieerd dat niet-functionele lichtover­dracht naar de omgeving maximaal wordt beperkt.
```

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-9691dbddea79ed479596f1e5 (context by lk-783027f4-8a6a-4c86-9020-33f16ea58c08, lk-8c77a728-0fdd-4533-92af-0dba058a63ab)

```text
59.9. | impregneren van houten oppervlakken elke activiteit waarbij een houtverduurzamingsmiddel in het hout wordt gebracht
59.9. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 25 ton | 1 | | A | M2 | B
59.10. | coating van leder Daaronder valt niet de coating van substraten met metalen met behulp van elektroforese en chemische spuittechnieken. Als de coatingactiviteit ook een stap omvat waarbij hetzelfde artikel wordt bedrukt, ongeacht de daarbij gebruikte techniek, wordt die stap als onderdeel van de coatingactiviteit beschouwd. Drukactiviteiten die als afzonderlijke activiteiten plaatsvinden, vallen daar niet onder.
59.10. | 1° | | | met een jaarlijks oplosmiddelverbruik van 10 ton tot en met 25 ton | 2 | | | | B
59.10. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 25 ton | 1 | | A | M2 | B
59.11. | fabricage van schoeisel elke activiteit met betrekking tot de fabricage van volledig schoeisel of delen daarvan
59.11. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 5 ton | 1 | | A | M2 | B
59.12. | lamineren van hout en kunststof elke activiteit met het oog op het aaneenhechten van hout of kunststof voor de vervaardiging van laminaten
59.12. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 5 ton | 1 | | A | M2 | B
59.13. | aanbrengen van lijmlagen activiteiten waarbij een kleefstof op een oppervlak wordt aangebracht, met uitzondering van het aanbrengen van lijmlagen en lamineren samenhangend met drukprocessen
59.13. | 1° | | | met een jaarlijks oplosmiddelverbruik van 5 ton tot en met 15 ton | 2 | | | | B
59.13. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 15 ton | 1 | | A | M2 | B
59.14. | vervaardiging van coatingmengsels, lak, inkt en kleefstoffen de vervaardiging van de bovenvermelde eindproducten en, als dat in dezelfde inrichting gebeurt, van halffabrikaten door het mengen van pigmenten, hars en kleefstoffen met organische oplosmiddelen of andere draagstoffen, waaronder dispergeren en predispergeren, aanpassen van de viscositeit en de kleur en bewerkingen om de verpakking te vullen met het eindproduct
59.14. | 1° | | | met een jaarlijks oplosmiddelverbruik van 100 ton tot en met 1000 ton | 2 | | | | B
59.14. | 2° | | | met een jaarlijks oplosmiddelverbruik van meer dan 1000 ton | 1 | | A | M2 | B
59.15. | bewerking van natuurlijke of synthetische rubber elke activiteit met betrekking tot het mengen, malen, vermengen, kalanderen, extruderen en vulkaniseren van natuurlijke of synthetische rubber en alle nevenbewerkingen om natuurlijke of synthetische rubber te bewerken tot eindproduct
59.15. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 15 ton | 1 | | A | M2 | B
59.16. | extractie van plantaardige oliën en dierlijke vetten en raffinage van plantaardige oliën alle activiteiten waarbij plantaardige olie uit zaden en ander plantaardig materiaal wordt geëxtraheerd, droge residuen tot diervoeder worden verwerkt, of vetten en plantaardige olie uit zaden, plantaardig materiaal of dierlijk materiaal worden geraffineerd
59.16. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 10 ton | 1 | | A | M2 | A
59.17. | vervaardiging van geneesmiddelen de chemische synthese, fermentatie, extractie, formulering en afwerking van geneesmiddelen en de vervaardiging van halffabrikaten, voor zover die op dezelfde plaats gebeuren
```

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-ed608898a619ca194c9ecd1c (cited by lk-783027f4-8a6a-4c86-9020-33f16ea58c08, lk-8c77a728-0fdd-4533-92af-0dba058a63ab)

```text
59.17. | 1° | | | met een jaarlijks oplosmiddelverbruik van meer dan 50 ton | 1 | | A | M2 | B
60. | volledig of gedeeltelijk opvullen van groeven, graverijen en andere putten Voor de toepassing van deze rubriek wordt met put bedoeld: een diepte die in de grond gemaakt is (met inbegrip van waterplassen en vijvers), al dan niet waterhoudend. Het diepste punt van de onderkant van de put bevindt zich op minimaal 1,5 m beneden het maaiveld. Hierbij wordt gekeken naar het diepste punt op het moment vóór de eerste opvulling. Opmerking: Als afvalstoffen worden gebruikt voor de opvulling, geldt rubriek 2. Onder deze rubriek valt niet het gebruik van bodemmaterialen in het kader van functionele ophogingen en aanvullingen die worden uitgevoerd boven het maaiveld met als doel terreinen bouwrijp te maken of een grond- of bouwwerk te realiseren. Beperkte mechanische activiteiten, zoals het sorteren of zeven van bodemmaterialen, vallen in deze rubriek en zijn niet vergunningsplichtig volgens rubriek 30. Het volledig of gedeeltelijk opvullen met bodemmaterialen die voldoen aan de voorwaarden voor het gebruik als bodem, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007, van constructies die zich onder het maaiveld bevinden en die (al dan niet tijdelijk) vrij komen te liggen in het kader van bouw- of sloopwerken (bijvoorbeeld kelders) vallen niet onder deze rubriek.
60. | 1° | | met een capaciteit van 1000 tot en met 10.000 m³ | | 2 | N,O,W
60. | 2° | | met een capaciteit van meer dan 10.000 m³ | | 1 | N,O,W | N | | O
61. | Tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 Dit zijn permanente inrichtingen (die langer dan 1 jaar in exploitatie zullen zijn) voor grondpartijen die er tijdelijk worden gestockeerd. Beperkte mechanische activiteiten, zoals het sorteren of zeven van uitgegraven bodem zijn begrepen in deze rubriek, en zijn niet vergunningsplichtig volgens rubriek 30.
61.1. | intensieve aquacultuur (Er kan overlapping zijn met rubriek 62.2.)
61.1. | 1° intensieve aquacultuur van vis met een jaarproductiecapaciteit aan levend gewicht vanaf 100 ton tot 500 ton | | | | 2 | M
61.1. | 2° intensieve aquacultuur van vis of schelpdieren met een jaarproductiecapaciteit vanaf 500 ton of meer | | | | 1 | M | B | M1
61.2 | tussentijdse opslagplaats voor uitgegraven bodem die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007
61.2 | 1° | | | met een capaciteit van 1000 m³ tot en met 10.000 m³ | 3
61.2 | 2° | | | met een capaciteit van meer dan 10.000 m³ | 2 | N,O | N | | O
62. | aquacultuur
62.1. | intensieve aquacultuur (Er kan overlapping zijn met rubriek 62.2.)
62.1. | 1° | | intensieve aquacultuur van vis met een jaarproductiecapaciteit aan levend gewicht vanaf 100 ton tot 1000 ton | | 2 | M
62.1. | 2° | | intensieve aquacultuur van vis of schelpdieren met een jaarproductiecapaciteit vanaf 1000 ton of meer | | 1 | M | N
62.2. | Gebruik van uitheemse en plaatselijk niet-voorkomende soorten in de aquacultuur als vermeld in de verordening aquacultuur Uitzondering: vallen niet onder deze indelingsrubriek: • het houden van (niet kweken of telen) sierwaterdieren of -planten: • in dierenwinkels, tuincentra, afgesloten tuinvijvers of aquaria die voldoen aan artikel 6 van beschikking 2006/656/EG van de Commissie van 20 september 2006; • in voorzieningen die zijn uitgerust met effluentbehandelingssystemen die aan de doelstellingen van artikel 1 van de verordening aquacultuur voldoen; • translocaties van plaatselijk niet-voorkomende soorten binnen een lidstaat, tenzij wetenschappelijk advies duidt op mogelijke gevaren voor het milieu als gevolg van de translocatie. (Er kan overlapping zijn met rubriek 62.1.)
62.2. | 1° | | in gesloten aquacultuurvoorziening | | 2 | M
62.2. | 2° | | in open aquacultuurvoorziening | | 1 | | N
63 | opslag en ontwatering van bagger- of ruimingsspecie die voldoet aan de bepalingen voor het gebruik van bodemmaterialen, vermeld in titel III, hoofdstuk XIII van het Bodemdecreet van 27 oktober 2006 en titel III, hoofdstuk XIII van het VLAREBO-besluit van 14 december 2007: Uitzondering: De tijdelijke oeverdeponie bij de ontwatering van bagger- of ruimingsspecie die wordt uitgevoerd conform titel III, hoofdstuk XIII van het VLAREBO-besluit van 14 december 2007, is niet vergunningsplichtig en is dus niet ingedeeld in deze rubriek. Beperkte mechanische activiteiten, zoals het sorteren of zeven van bagger- of ruimingsspecie zijn begrepen in deze rubriek, en zijn niet vergunningsplichtig volgens rubriek 30.
| 1° opslag in afwachting van ontwatering | | | | 2 | O,T
```

### flemish-vlarem-ii-annex-1-rubrics-57-63-2026-11-03 p-ee0280d08b9e5c6b36bd2608 (context by lk-783027f4-8a6a-4c86-9020-33f16ea58c08, lk-8c77a728-0fdd-4533-92af-0dba058a63ab)

```text
| 2° opslag en ontwatering | | | | 2 | O,T
64 | irrigatie voor landbouwdoeleinden Irrigatie door bevloeiing en beregening, zowel oppervlakkig als rechtstreeks in de wortelzone
64 | een irrigatieproject van 100 ha en meer voor landbouwdoeleinden | | | | 1 | W | N
65 | droogleggingsprojecten via regelbare constructies voor landbouwdoeleinden Droogleggingsprojecten via een andere regelbare constructie voor landbouwdoeleinden dan de constructies, vermeld in rubriek 53.3. Er kan overlapping zijn met een of meer subrubrieken van rubriek 56. Uitzondering: projecten die onder het toepassingsgebied vallen van, en in overeenstemming zijn met, een goedgekeurd peilbesluit als vermeld in artikel 26/2 van het besluit van de Vlaamse Regering van 5 mei 2023 over het peilbeheer op onbevaarbare waterlopen en grachten.
65 | 1° een droogleggingsproject via regelbare constructie van 50 ha of meer | | | | 1 | | N
65 | 2° een droogleggingsproject via regelbare constructie van 15 ha of meer, dat een aanzienlijke verlaging van de freatische grondwatertafel in een bijzonder beschermd gebied tot gevolg kan hebben | | | | 1 | | N
noot: A. Maximale grenswaarden voor het VOS-gehalte van verven en vernissen
| productsubcategorie | type | fase I (VOS g/l gebruiksklaar product) vanaf 1 januari 2007 | fase II (VOS g/l gebruiksklaar product) vanaf 1 januari 2010
a) | matte coatings voor wanden en plafonds (glans ≤ 25@60°) | WG | 75 | 30
a) | matte coatings voor wanden en plafonds (glans ≤ 25@60°) | SG | 400 | 30
b) | glanzende coatings voor wanden en plafonds (glans > 25@60°) | WG | 150 | 100
b) | glanzende coatings voor wanden en plafonds (glans > 25@60°) | SG | 400 | 100
c) | buitenmuren met minerale ondergrond | WG | 75 | 40
c) | buitenmuren met minerale ondergrond | SG | 450 | 430
d) | hout- en metaalverven voor binnen- en buitendecoratie en voor interieur- en gevelbekleding | WG | 150 | 130
d) | hout- en metaalverven voor binnen- en buitendecoratie en voor interieur- en gevelbekleding | SG | 400 | 300
e) | vernissen en houtbeitsen voor houtwerk binnen en buiten, inclusief dekkende houtbeitsen | WG | 150 | 130
e) | vernissen en houtbeitsen voor houtwerk binnen en buiten, inclusief dekkende houtbeitsen | SG | 500 | 400
f) | houtbeitsen met minimale laagdikte voor binnen en buiten | WG | 150 | 130
f) | houtbeitsen met minimale laagdikte voor binnen en buiten | SG | 700 | 700
```

### flemish-vlarem-ii-1995 p-3a6d192b84dcdb5e83ea6b86 (context by lk-8c77a728-0fdd-4533-92af-0dba058a63ab)

```text
§ 1. De aanvoer, de aanvaarding en de opvulling zijn enkel toegestaan voorzover dit gebeurt onder het toezicht van de exploitant of zijn afgevaardigde. De exploitant deelt de naam van die bevoegde afgevaardigde schriftelijk mee aan de toezichthoudende overheid.
```

### flemish-vlarem-ii-1995 p-59ce9ca44525dc3de2016390 (cited by lk-8c77a728-0fdd-4533-92af-0dba058a63ab)

```text
§ 2. De bodemmaterialen mogen in de inrichting alleen worden aanvaard als aan al de volgende voorwaarden is voldaan :
1° het betreft niet-verontreinigde bodemmaterialen als vermeld in artikel 5.60.2;
2° alle bepalingen van titel III, hoofdstuk XIII, van het VLAREBO-besluit van 14 december 2007 zijn nageleefd;
3° de oorsprong en herkomst van de bodemmaterialen zijn bekend en de samenstelling ervan is vastgelegd.
Bij de aanvoer van de bodemmaterialen wordt de conformiteit van de aangevoerde bodemmaterialen met het beoogde gebruik nagegaan. Als dat relevant is, worden de aangevoerde bodemmaterialen daarvoor op een representatieve wijze bemonsterd en geanalyseerd.
```

### brussels-planning-code-cobat-2004 p-f7e96d9b8bc4728a3abe8db6 (cited by lk-944c1352-d9b8-4010-977c-fce0a8ebe086)

```text
Art. 175/15. (oud artikel 142) [1 � 1. [1 Aan een effectenverslag worden onderworpen, de projecten vermeld in bijlage B van dit Wetboek die niet zijn vermeld in bijlage A.
De lijst van de projecten hernomen in bijlage B wordt vastgelegd rekening houdend met hun aard, hun afmetingen of hun ligging, evenals met de selectiecriteria opgesomd in bijlage E.]1
� 2. [1 ...]1]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 124, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-6cdfd03d113dd56f0741a8c4 (cited by lk-944c1352-d9b8-4010-977c-fce0a8ebe086)

```text
Art. 175/16.(Oud artikel 143) [1 [1 Bij de vergunningsaanvraag voor ieder in bijlage B van dit Wetboek vermeld project, wordt een effectenrapport gevoegd, dat ten minste uit de volgende elementen bestaat :
1� een beschrijving van het project en van zijn doelstellingen, met informatie over de site, de conceptie, de afmetingen en andere relevante kenmerken van het project en van het bouwterrein, met inbegrip van het tijdschema voor de uitvoering;
2� een beschrijving van de vermoedelijke aanzienlijke milieueffecten van het project en van het bouwterrein, met inbegrip van de beschrijving van de elementen en het geografische gebied die effecten kunnen ondervinden;
3� een beschrijving van de kenmerken van het project en/of de geplande maatregelen om de vermoedelijke aanzienlijke negatieve milieueffecten van het project en van het bouwterrein te vermijden, te voorkomen of te beperken en indien mogelijk te compenseren;
4� een beschrijving van de redelijke alternatieven die de aanvrager heeft onderzocht met het oog op het project en zijn specifieke kenmerken, en een indicatie van de voornaamste redenen voor zijn keuze, gelet op de milieueffecten van het project en het bouwterrein;
5� het EPB-voorstel dat eventueel wordt ge�ist krachtens de ordonnantie van 2 mei 2013 houdende het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing;
6� wanneer deze vereist is, de gepaste effectenbeoordeling, opgelegd door de gewestelijke wetgeving aangaande het natuurbehoud;
7� alle aanvullende informatie, verduidelijkt in bijlage F van het Wetboek, afhankelijk van de specifieke kenmerken van het project of projecttype en van de milieuelementen die effecten zouden kunnen ondervinden. De bevoegde overheden kunnen deze aanvullende informatie eisen tijdens de behandeling van de vergunningsaanvraag indien zij van oordeel zijn dat deze informatie rechtstreeks nuttig is voor de beoordeling van de aanzienlijke milieueffecten van het project;
8� een niet-technische samenvatting van de bovenvermelde elementen;
9� de contactgegevens van de auteur van het effectenrapport en de elementen waaruit blijkt dat hij een bevoegd expert is.]1
De Regering kan de in het eerste lid bedoelde elementen nader bepalen en aanvullen; ze kan tevens de voorstellingsmodaliteiten van het effectenverslag bepalen.
De aanvrager kan, voorafgaandelijk aan de indiening van de aanvraag om attest of vergunning, de bevoegde overheid om advies vragen over de in het kader van de effectenevaluatieprocedure te verschaffen inlichtingen. Daartoe raadpleegt de bevoegde overheid het bestuur over de aard en de omvang van de vereiste inlichtingen. Het bestuur maakt zijn advies over aan de aanvrager en aan de bevoegde overheid binnen dertig dagen na de ontvangst van de aanvraag en de bevoegde overheid brengt haar advies uit binnen de vijfenveertig dagen na de ontvangst van de aanvraag. Bij ontstentenis van een advies van de bevoegde overheid binnen de toegestane termijn, baseert de aanvrager zich op het advies van het Bestuur.
Het feit dat de bevoegde overheid een advies heeft uitgebracht over de in het kader van de effectenevaluatieprocedure te verschaffen inlichtingen, belet de bevoegde overheid of de bestuursorganen die in de effectenevaluatieprocedure tussenbeide komen niet om de bouwheer later te vragen bijkomende inlichtingen voor te leggen.]1
[2 In afwijking van het vierde lid mag het toepassingsgebied en het detailniveau van de informatie die in het kader van de effectenbeoordeling moet worden verstrekt, niet worden uitgebreid als gevolg van het uitgebrachte advies, in het geval van een project dat uitsluitend betrekking heeft op hernieuwbare energie.]2
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 125, 025; Inwerkingtreding : 01-09-2019>
(2)<BESL 2026-07-09/28, art. 3, 032; Inwerkingtreding : 20-08-2026>
```

### brussels-planning-code-cobat-2004 p-43dfc1cd6c442368cb33d0c9 (context by lk-944c1352-d9b8-4010-977c-fce0a8ebe086)

```text
Art. 175/17. (oud artikel 144) [1 De gemachtigde ambtenaar controleert de volledigheid van het effectenverslag in het kader van zijn onderzoek van de volledigheid van het dossier, overeenkomstig artikel 176, derde lid en volgende.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 126, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-7f073a4c4e5acbc039aa5e86 (context by lk-944c1352-d9b8-4010-977c-fce0a8ebe086)

```text
Art. 175/14. (oud artikel 141) [1 � 1. [1 Binnen vijftien dagen na ontvangst van het dossier, het]1 college van burgemeester en schepenen van elke betrokken gemeente onderwerpt het dossier aan de speciale regelen van openbaarmaking.
Het openbaar onderzoek verloopt in elke gemeente en duurt dertig dagen.
Het Bestuur bepaalt de datum waarop de verschillende openbare onderzoeken uiterlijk moeten worden gesloten.
� 2. Het college van burgemeester en schepenen van de gemeente op wier grondgebied het belangrijkste gedeelte van het project moet worden uitgevoerd, maakt het dossier aanhangig bij de overlegcommissie die uitgebreid wordt met de vertegenwoordigers van elke gemeente die betrokken is bij de effecten van het project, binnen vijftien dagen na de sluiting van het openbaar onderzoek.
De overlegcommissie brengt haar advies uit bij het [1 bestuur belast met stedenbouw]1 en bij het college van burgemeester en schepenen binnen [1 vijfenveertig]1 dagen na de be�indiging van het openbaar onderzoek.
Wanneer de overlegcommissie haar advies niet kenbaar heeft gemaakt binnen de gestelde termijn, wordt de procedure voortgezet zonder dat er [1 rekening moet worden gehouden met een advies dat wordt uitgebracht na de termijn]1.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 123, 025; Inwerkingtreding : 01-09-2019>
Onderonderafdeling 1.3. [1 - Aanvragen die onderworpen worden aan een effectenverslag.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 108, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-84186d5fbbb3dd1c8bb9820d (context by lk-944c1352-d9b8-4010-977c-fce0a8ebe086)

```text
Art. 12.[1 Er wordt een Stedenbouwkundig College opgericht dat belast wordt met het uitbrengen van een advies in het kader van de procedure tot opschorting en nietigverklaring van de vergunningen [3 ...]3 en van de beroepen die bij de Regering worden ingediend tegen de beslissingen van het college van burgemeester en schepenen of van de gemachtigde ambtenaar [3 ...]3.]1
Het Stedenbouwkundig College bestaat uit negen deskundigen benoemd door de Regering op een dubbele lijst van kandidaten voorgedragen door [2 het Brussels Hoofdstedelijk Parlement]2. De mandaten worden voor zes jaar toegekend en zijn hernieuwbaar. [1 Het Stedenbouwkundig College wordt om de drie jaar voor ��n derde hernieuwd.]1.
De Regering bepaalt de organisatie en de werking van het Stedenbouwkundig College, de vergoeding van zijn leden alsmede de onverenigbaarheidsregels. Het secretariaat wordt door ambtenaren [3 van het bestuur belast met stedenbouw]3 waargenomen. (26)
----------
(1)<ORD 2009-05-14/09, art. 6, 005; Inwerkingtreding : 01-01-2010>
(2)<ORD 2017-11-30/19, art. 2, 025; Inwerkingtreding : 01-09-2019>
(3)<ORD 2017-11-30/19, art. 13, 025; Inwerkingtreding : 01-09-2019>
HOOFDSTUK VI. [1 - Termijnen [2 en communicatiemiddelen]2]1
----------
(1)<Ingevoegd bij ORD 2009-05-14/09, art. 7, 005; Inwerkingtreding : 01-01-2010>
(2)<ORD 2017-11-30/19, art. 14, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-62f595df2caef1ad2cdd0abf (cited by lk-944c1352-d9b8-4010-977c-fce0a8ebe086)

```text
Art. 12/1.[1 Voor de toepassing van dit Wetboek, worden de termijnen gerekend vanaf de dag na de dag van ontvangst van een akte, een aanvraag, een advies of een beroep, behalve wanneer bepaald is dat een termijn uitdrukkelijk begint te lopen vanaf een andere datum.
De vervaldag, met inbegrip van de dag van de afsluiting van het openbaar onderzoek, wordt meegerekend in de termijn. Wanneer die dag evenwel een zaterdag, een zondag of een wettelijke feestdag is, wordt de vervaldag verschoven naar de eerstvolgende werkdag.
De verzending van schriftelijke bezwaren of opmerkingen, van een akte, een aanvraag, een advies, een beroep of een beslissing, moet gebeuren binnen de termijn berekend overeenkomstig het eerste en tweede lid.]1
[2 Voor de toepassing van dit Wetboek wordt de kennisgeving gerekend vanaf de datum van verzending, behalve in geval van andersluidende bepaling.
In uitvoering van de bepalingen van dit Wetboek die verwijzen naar deze vakantieperiodes, is de Regering gemachtigd om de begin- en einddata van de zomer-, kerst- en paasvakantie vast te leggen.]2
----------
(1)<Ingevoegd bij ORD 2009-05-14/09, art. 7, 005; Inwerkingtreding : 01-01-2010>
(2)<ORD 2017-11-30/19, art. 15, 025; Inwerkingtreding : 01-09-2019>
```

### brussels-planning-code-cobat-2004 p-03724212f03e227ac65f67d5 (context by lk-944c1352-d9b8-4010-977c-fce0a8ebe086)

```text
Art. 12/2. [1 De Regering kan andere, met name elektronische, communicatievormen toestaan en organiseren, voor alle mededelingen waarvoor dit Wetboek een aangetekend schrijven of de overhandiging per bode voorschrijft.
De indiening van vergunningsaanvragen en alle communicatie die er in het kader van het onderzoek van deze aanvragen gebeurt tussen de aanvrager en de bevoegde overheden, kunnen gebeuren via elektronische weg, volgens de modaliteiten die door de Regering moeten worden bepaald.
De Regering kan de modaliteiten organiseren voor de terbeschikkingstelling aan het publiek, op het internet, van elk document dat onder het Wetboek of de uitvoeringsbesluiten van het Wetboek valt, met name de documenten die zijn onderworpen aan het openbaar onderzoek.]1
----------
(1)<Ingevoegd bij ORD 2017-11-30/19, art. 16, 025; Inwerkingtreding : 01-09-2019>
TITEL II. - PLANNING.
HOOFDSTUK I. - Algemene bepalingen.
```

