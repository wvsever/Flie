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
  "seconds": 14.2,
  "detail": "run by the remote factory executor at 4e610ab0d730311df95b43b4a14a86bf54081146"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.6,
  "detail": "run by the remote factory executor at 4e610ab0d730311df95b43b4a14a86bf54081146"
 }
]
```

## lk-0bbbee60-3d35-464b-b883-64106c39d2f8

- inputSha256: `29b916457bb32b6b5c8e49331d67abc9144b7d7f25c55aa7ab14802a9648e8a3`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-9548939a016bd318fac66902 (cited), brussels-air-climate-energy-code-2013/p-9c63b938fd01460c91772054 (cited), brussels-air-climate-energy-code-2013/p-96c25bc039f1a61bd5adcbd2 (context), brussels-air-climate-energy-code-2013/p-5312be34b6f182cdafe1106a (context), brussels-air-climate-energy-code-2013/p-4f2064ac05f420f5837e3ff6 (context), brussels-air-climate-energy-code-2013/p-c4e081732cb1019a5445fade (cited), brussels-air-climate-energy-code-2013/p-5369be22c8aada4a914f7689 (cited), brussels-air-climate-energy-code-2013/p-5ec4ac65c5f1e8d077a3f5cf (context), brussels-air-climate-energy-code-2013/p-e429e9799c94a226938d932b (cited), brussels-air-climate-energy-code-2013/p-97c4c86e8bb8712b1f6f278e (context), brussels-air-climate-energy-code-2013/p-c0d15aa179e2104c5b1ce900 (context), brussels-air-climate-energy-code-2013/p-8230b467ff4b6eb6a6b4466e (cited), brussels-air-climate-energy-code-2013/p-cc6b6b5e6ab53b9cbd7c32c8 (cited), brussels-air-climate-energy-code-2013/p-21e0361630066555ee7d9d86 (context), brussels-air-climate-energy-code-2013/p-4c6b368c2336eddcb6e1385f (context), brussels-air-climate-energy-code-2013-fr/p-265199e5891336f119908fbb (context), brussels-air-climate-energy-code-2013-fr/p-b9624af50e97b094757a5d41 (cited), brussels-air-climate-energy-code-2013-fr/p-440a7abdd1dc5ac721240cee (cited), brussels-air-climate-energy-code-2013-fr/p-0d34d72a15d66319d23b62ae (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0bbbee60-3d35-464b-b883-64106c39d2f8","kind":"exception","title":"Brussels environmental permits, art. 13ter, §§ 2 to 4 (inserted by CoBrACE): excess parking spaces may be kept through an extension, or through a new permit after expiry (Dutch and French texts differ on the moment), against payment of the yearly charge of art. 2.3.55","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9c63b938fd01460c91772054","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de aan te leggen parkings in het Brussels Hoofdstedelijk Gewest, evenals op de bestaande parkings die minstens drie overtollige plaatsen tellen in de zin van de artikel 2.3.51, 4°."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9c63b938fd01460c91772054","quote":"1° op de parkeerplaatsen bestemd voor een woonfunctie;"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9c63b938fd01460c91772054","quote":"2° op de parkeerplaatsen die fungeren als publieke parking;"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9c63b938fd01460c91772054","quote":"3° op de parkeerplaatsen die exclusief bestemd zijn voor ambachts-, nijverheids-, logistieke, opslagactiviteiten of voor activiteiten voor de vervaardiging van materiële diensten, voor handelszaken, voor groothandel, voor grote speciaalzaken, voor voorzieningen van collectief belang of van openbare dienst en voor hotelinrichtingen."},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9c63b938fd01460c91772054","quote":"4° op de parkeerplaatsen die exclusief bestemd zijn voor taxidiensten"},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9548939a016bd318fac66902","quote":"die het aantal toegestane plaatsen, zoals bepaald krachtens de artikelen 2.3.53 en 2.3.54, met inbegrip van § 4 van artikel 2.3.54 overschrijdt;"},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"Zolang hij niet heeft afgezien van de overtollige parkeerplaatsen, mag de houder van een milieuvergunning bedoeld in § 1 echter de verlenging ervan aanvragen mits behoud van alle toegestane of overtollige parkeerplaatsen op voorwaarde dat hij de belasting bedoeld in artikel 2.3.55 van het Brussels Wetboek van lucht, klimaat en energiebeheersing betaalt."},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"kan de bevoegde overheid, bij het verstrijken van de vergunning en als de exploitant daarom verzoekt, een nieuwe milieuvergunning uitreiken die betrekking heeft op bestaande en voordien toegekende overtollige plaatsen, mits betaling van de belasting bedoeld in artikel 2.3.55"},{"id":"e9","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"In zover ze betrekking heeft op overtollige plaatsen in de zin van dit Wetboek, kan de Regering de duur van deze vergunning beperken vanaf de uitreiking ervan."},{"id":"e10","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"De houders van vergunningen bedoeld in §§ 2 en 3 hiervoor mogen, naar aanleiding van hun vraag tot verlenging of aanvraag van een nieuwe milieuvergunning, de bepalingen van artikel 2.3.54, § 4"},{"id":"e11","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"het aantal parkeerplaatsen opgeven dat opnieuw moet worden aangewend voor de functies bepaald in artikel 2.3.52, § 3, punt 3°,"},{"id":"e12","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"is de duur van de nieuwe vergunning niet beperkt in toepassing van § 3 van onderhavig artikel."},{"id":"e13","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e429e9799c94a226938d932b","quote":"In dat geval, worden de parkeerplaatsen niet beschouwd als overtollige parkeerplaatsen."},{"id":"e14","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e429e9799c94a226938d932b","quote":"Deze afwijking mag slechts worden verleend als ze afdoende gerechtvaardigd is"},{"id":"e15","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e429e9799c94a226938d932b","quote":"Indien die afwijking verband houdt met een overschrijding van meer dan tien bijkomende plaatsen ten opzichte van het aantal dat voortvloeit uit de toepassing van § 1 tot § 3, voegt de aanvrager die om een dergelijke afwijking verzoekt, bij zijn aanvraag van milieucertificaat of -vergunning een raming van de impact van de gevraagde overschrijding op het milieu."},{"id":"e16","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e429e9799c94a226938d932b","quote":"Deze beoordeling wordt onafhankelijk opgemaakt door een daartoe geregistreerde of erkende persoon"},{"id":"e17","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-5369be22c8aada4a914f7689","quote":"§ 6 wordt aangevuld met een nieuw tweede lid dat als volgt luidt : \" Onverminderd artikel 13ter, § 2 weigert de bevoegde overheid deels de verlenging voor het gedeelte van de milieuvergunning dat betrekking heeft op overtollige parkeerplaatsen in de zin van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing. \"."},{"id":"e18","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-cc6b6b5e6ab53b9cbd7c32c8","quote":"(NOTA : Inwerkingtreding van art. 2.3.51 tot en met 2.3.61 en 2.5.1 vastgesteld op 05-02-2014, door BESL 2014-01-16/14, art. 13)"},{"id":"e19","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8230b467ff4b6eb6a6b4466e","quote":"zijn slechts van toepassing op de aanvragen van milieuvergunning of -certificaat of op de aanvragen tot verlenging van vergunning waarvan de datum van het indieningsattest dat aan de aanvrager uitgereikt werd, na hun inwerkingtreding valt."},{"id":"e20","sourceId":"brussels-air-climate-energy-code-2013-fr","passageId":"p-b9624af50e97b094757a5d41","quote":"l'autorité compétente peut délivrer, à l'expiration du permis et de sa prolongation et si l'exploitant en fait la demande, un nouveau permis d'environnement portant sur des emplacements de parcage excédentaires existants et précédemment autorisés"},{"id":"e21","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-5369be22c8aada4a914f7689","quote":"Indien de aanvraag een afwijking krachtens artikel 2.3.54, § 4 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing behelst, bevat ze ook een effectenrapport opgemaakt door een daartoe erkende of geregistreerde persoon."},{"id":"e22","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-5369be22c8aada4a914f7689","quote":"4° in voorkomend geval, een evaluatie opgemaakt door een daartoe erkende of geregistreerde persoon dat een gedetailleerde en nauwkeurige beschrijving bevat van de redenen die een afwijking krachtens artikel 2.3.54, § 4"},{"id":"e23","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-5369be22c8aada4a914f7689","quote":"Als de aanvraag een afwijking behelst die verband houdt met meer dan tien bijkomende plaatsen, moet de effectenevaluatie worden opgesteld door een te dien einde geregistreerd of erkend persoon."},{"id":"e24","sourceId":"brussels-air-climate-energy-code-2013-fr","passageId":"p-440a7abdd1dc5ac721240cee","quote":"elle contient également un rapport d'incidences établi par une personne enregistrée ou agréée à cet effet."},{"id":"e25","sourceId":"brussels-air-climate-energy-code-2013-fr","passageId":"p-440a7abdd1dc5ac721240cee","quote":"4° le cas échéant, une évaluation, établie par une personne enregistrée ou agréée à cet effet, comportant une description et une évaluation détaillées et précises des raisons justifiant une dérogation"}],"actor":{"text":"The holder of an environmental permit that was running on the day arts. 2.3.53 and 2.3.54 of the Code entered into force and that allows excess parking spaces, and the authority that decides on the permit.","evidenceIds":["e7","e8"]},"action":{"text":"As long as the holder has not given up the excess spaces, the holder may ask for an extension that keeps all allowed or excess spaces. After expiry, at the moment described under timing, the authority may, at the operator's request, issue a new permit for existing excess spaces that were granted before.","evidenceIds":["e7","e8","e20"]},"conditions":[{"text":"Scope of the chapter (art. 2.3.52, § 1): car parks still to be built in the Brussels-Capital Region, and existing car parks with at least three excess spaces.","evidenceIds":["e1"]},{"text":"An excess space is a parking space above the number allowed under arts. 2.3.53 and 2.3.54, including a derogation under art. 2.3.54, § 4 (art. 2.3.51, 4°).","evidenceIds":["e6"]},{"text":"Both routes require payment of the charge of art. 2.3.55 of the Code.","evidenceIds":["e7","e8"]},{"text":"Without prejudice to art. 13ter, § 2, the authority partly refuses the extension for the part of the permit that concerns excess spaces (art. 62, § 6).","evidenceIds":["e17"]},{"text":"With the extension or new-permit application the holder may ask for the derogation of art. 2.3.54, § 4, and then states how many spaces will be used again for the functions of art. 2.3.52, § 3, 3°. The derogation needs sufficient justification.","evidenceIds":["e10","e11","e14"]},{"text":"Impact assessment in the permit file, without a minimum number of spaces: under the inserted art. 48, § 1, second paragraph, an application that includes a derogation under art. 2.3.54, § 4, also contains an impact report by a recognised or registered person; under the inserted art. 62, § 3, first paragraph, 4°, an extension application contains, where applicable, an evaluation by such a person that describes the reasons for the derogation.","evidenceIds":["e21","e22","e24","e25"]},{"text":"More than ten additional spaces compared with art. 2.3.54, §§ 1 to 3: under art. 2.3.54, § 4, the applicant adds an assessment of the environmental impact, drawn up independently by a registered or recognised person; art. 62, § 3, 4°, repeats that such a person draws up the evaluation.","evidenceIds":["e15","e16","e23"]}],"exceptions":[{"text":"Outside the chapter (art. 2.3.52, § 3): spaces for housing; spaces that serve as a public car park; spaces exclusively for craft, industry, logistics, storage or the production of material services, shops, wholesale, large specialised stores, facilities of collective interest or public service and hotels; and spaces exclusively for taxis, hire with driver or car sharing.","evidenceIds":["e2","e3","e4","e5"]},{"text":"Spaces allowed by the derogation of art. 2.3.54, § 4, are not excess spaces, and the duration of the new permit is not limited under § 3 for them.","evidenceIds":["e13","e12"]}],"timing":[{"text":"New permit, moment (art. 13ter, § 3): the Dutch text says when the permit expires (\"bij het verstrijken van de vergunning\"); the French text says on expiry of the permit and of its extension (\"à l'expiration du permis et de sa prolongation\"). The difference is unresolved and no reading is chosen. For excess spaces the Government may limit the duration of the new permit from its issue.","evidenceIds":["e8","e20","e9"]},{"text":"Arts. 2.3.51 to 2.3.61 of the Code entered into force on 5 February 2014 (Justel note).","evidenceIds":["e18"]},{"text":"Under art. 4.3.1, § 3, arts. 2.3.51 to 2.3.62 and art. 4.1.1, §§ 4 to 9, apply only to applications whose filing certificate is dated after their entry into force.","evidenceIds":["e19"]}],"quantities":[{"text":"More than ten additional spaces: art. 2.3.54, § 4, expressly requires an independent impact assessment. The inserted arts. 48, § 1, and 62, § 3, 4°, ask for a report or evaluation with a derogation request without stating this threshold for the duty itself.","evidenceIds":["e15","e16","e21","e22"]}],"limitations":["Archived Justel consolidations of the Brussels ordinance of 2 May 2013 (CoBrACE), Dutch and French text, the Dutch text updated to 28 March 2025. Later amendments were not checked.","Art. 13ter is quoted from the provision of the Code (art. 4.1.1) that inserts it into the ordinance of 5 June 1997 on environmental permits. The consolidated ordinance is not archived, so whether the inserted text still stands unchanged was not verified.","The Dutch and French texts of art. 13ter, § 3, differ on the moment from which a new permit is possible. Both are quoted; which one prevails is not settled by a text read here.","How the general duty of the inserted arts. 48, § 1, and 62, § 3, 4°, relates to the threshold of more than ten spaces is not explained in the texts read here: both provisions name a recognised or registered person in the general sentence and again above ten spaces. Whether a lighter form or another author is accepted up to ten spaces is not established.","The grounds that can justify a derogation are listed in art. 2.3.54, § 4, and are not repeated here.","Giving up the spaces: lk-6e6bba0c-c7b6-4e82-baac-59dde68d66f6. The yearly charge: lk-478cb13e-325a-4d0c-8934-898d5b272530.","Relevance to a construction company is indirect: an office car park of its own or of a client. The zone rules and the number of allowed spaces (arts. 2.3.53 and 2.3.54, §§ 1 to 3) are not worked out here.","LR7-D correction 2026-12-23: split from lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae. Keeping excess parking spaces through an extension or a new permit (art. 13ter, §§ 2 to 4).","Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company, building or product is covered or that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-02-05","evidenceIds":["e18"],"note":"Entry into force of the parking chapter of the Code as shown by Justel."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"},"relationships":[{"type":"SPLIT_FROM","target":"lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae","evidenceIds":["e1"],"note":"Keeping excess parking spaces through an extension or a new permit (art. 13ter, §§ 2 to 4)."}]}
```

## lk-1ce1a9c7-2252-4662-8e27-927af72d68b3

- inputSha256: `a0db3f19b039a1e822655e13eb9ea227992c93f80cbd8be8db1200f2b2672221`
- dependencyDigests: `{"lk-3564fd64-75b1-475a-93a3-6018870a2914": "626b6ba20e6aa3957a586d67e8da533eb03fdeea03b84cebf0dc8652d6869f20"}`
- passages: brugel-electricity-technical-regulation-2026-nl/p-86c4344940f90e0ee1569bc0 (context), brugel-electricity-technical-regulation-2026-nl/p-2fb4899c868f6f723f0ec967 (cited), brugel-electricity-technical-regulation-2026-nl/p-8449faa37da8f4b1bfd87fb1 (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-d6d3a898991e3b8db5afc8d3 (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-a1cd1869105c230f328b28dd (cited), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-9b67d9dca12ccd6c16614325 (context), brugel-electricity-technical-regulation-2026-nl/p-6d09216cc22d4464ae87c9ec (context), brugel-electricity-technical-regulation-2026-nl/p-80c633dee1a7ecf29befe8e8 (cited), brugel-decision-259-2024-electricity-technical-regulation/p-2a1a123a1f9b4e10779e453d (context), brugel-decision-259-2024-electricity-technical-regulation/p-17d2836c3b9426565496717f (cited), brugel-decision-259-2024-electricity-technical-regulation/p-1b89c597002ad74e646eaa96 (cited), brugel-decision-259-2024-electricity-technical-regulation/p-3e44f42e476d713c1dc3057e (context), brugel-electricity-technical-regulation-2026-nl/p-74913edd4f1b085fd443c19c (cited), brugel-electricity-technical-regulation-2026-nl/p-ce68fe99c0db777e5041c3d9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1ce1a9c7-2252-4662-8e27-927af72d68b3","kind":"obligation","title":"Brussels electricity distribution technical regulation (approved by Brugel decision 259, in force since 1 April 2024; coordinated text at 1 April 2026) art. 4.34, § 2: the distribution network operator gives the network user concerned the reasons for its decision to suspend access as soon as possible, and informs the user if changes to the installations or connection are needed to restore access","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-2fb4899c868f6f723f0ec967","quote":"§2. De distributienetbeheerder motiveert zijn beslissing zo spoedig mogelijk aan de betrokken\ndistributienetgebruiker. Als er wijzigingen aan de installaties of de aansluiting van de distributienetgebruiker\nnodig zijn om de toegang tot het net te herstellen, brengt de distributienetbeheerder de\ndistributienetgebruiker hiervan op de hoogte."},{"id":"e2","sourceId":"brussels-electricity-technical-regulation-coordinated-2026-04-01","passageId":"p-a1cd1869105c230f328b28dd","quote":"§2. Le gestionnaire du réseau de distribution justifie, dans les plus brefs délais, sa décision à l’utilisateur du\nréseau de distribution concerné. Si des modifications sur les installations de l’utilisateur du réseau de\ndistribution ou sur son raccordement sont nécessaires afin de rétablir l’accès au réseau, le gestionnaire du\nréseau de distribution en informe l’utilisateur du réseau de distribution."},{"id":"e3","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-80c633dee1a7ecf29befe8e8","quote":"Art. 4.34. §1. De distributienetbeheerder mag, op eigen initiatief of op vraag van de\ntoegangsgerechtigde, de toegang van de distributienetgebruiker tot het distributienet tot het distributienet\nin de volgende gevallen geheel of gedeeltelijk opschorten:\n1° krachtens het toegangscontract;\n2° in noodsituaties;\n3° indien de veiligheid, betrouwbaarheid, efficiëntie van het distributienet of de veiligheid van\npersonen of goederen in gevaar zijn, onder meer doordat de werken zoals beoogd in Art. 1.39, Art.\n1.46, Art. 3.90 en Art. 3.92 niet binnen de toegedeelde termijn uitgevoerd werden;\n4° wanneer het vermogen dat werkelijk door een op hoogspanning aangesloten\ndistributienetgebruiker afgenomen of geïnjecteerd wordt, het aansluitingsvermogen bij herhaling\nmet meer dan 10% overschrijdt. Indien het schijnbaar vermogen niet wordt gemeten, wordt\nrekening gehouden met een vermogensfactor (cos phi) van 0,9;\n5° onverminderd de toepasselijke ordonnanties, wanneer een distributienetgebruiker of diens\ntoegangsgerechtigde, na ingebrekestelling waarin een redelijke regularisatietermijn vastgelegd\nwordt, zijn financiële verplichtingen tegenover de distributienetbeheerder niet nakomt;\n6° onverminderd de toepasselijke ordonnanties, wanneer de distributienetbeheerder een manipulatie\nof aantasting van de integriteit van de meetinrichting of aansluitapparatuur vaststelt;\n7° wanneer de distributienetgebruiker nalaat een leveringscontract terugkoopcontract voor\nelektriciteit af te sluiten met een toegangsgerechtigde en/of dergelijk contract voor te leggen. De\ndistributienetbeheerder vraagt de distributienetgebruiker eerst om zijn toestand te regulariseren;"},{"id":"e4","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-17d2836c3b9426565496717f","quote":"Article 2 : D’abroger toutes les précédentes versions des règlements techniques et de les\nremplacer par celui-ci dès son entrée en vigueur ;"},{"id":"e5","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-1b89c597002ad74e646eaa96","quote":"Article 3 : Que le règlement technique entre en vigueur le 1er avril 2024 ;"},{"id":"e6","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-74913edd4f1b085fd443c19c","quote":"Gecoördineerde versie bijgewerkt op 1 april 2026\nDe oorspronkelijke versie is het Technisch reglement voor het beheer van het distributienet voor elektriciteit in het\nBrussels Hoofdstedelijk Gewest en de toegang ertoe, opgesteld op basis van artikel 9ter, eerste lid, van de\nordonnantie van 19 juli 2001 betreffende de organisatie van de elektriciteitsmarkt in het Brussels Hoofdstedelijk\nGewest, goedgekeurd door BRUGEL (beslissing nr. 259 van 21 februari 2024, Belgisch Staatsblad, 18 maart 2024).\nDe wijzigingen aan het technisch reglement aangebracht door beslissing nr. 305 van BRUGEL van 18 december 2024\nstaan tussen vierkante haken [xxx].\nDe wijzigingen aan het technisch reglement aangebracht door beslissing nr. 380 van BRUGEL van 26 februari 2026\nstaan tussen dubbele haken [[xxx]]."}],"actor":{"text":"The distribution network operator, towards the network user concerned.","evidenceIds":["e1","e2"]},"action":{"text":"Give the reasons for the decision; where changes to the user's installations or connection are needed to restore access, inform the user of this.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Access is suspended under § 1.","evidenceIds":["e3"]}],"timing":[{"text":"The reasons are given as soon as possible; no number of days is set.","evidenceIds":["e1","e2"]},{"text":"In force since 1 April 2024. The coordinated text at 1 April 2026 marks no change to this provision.","evidenceIds":["e4","e5","e6"]}],"limitations":["Text basis: the coordinated versions updated to 1 April 2026, Dutch from Brugel and French from Sibelga. They are coordinations, not the Gazette text. They mark changes by Brugel decisions 305 (2024) and 380 (2026) with brackets; no bracket stands in the quoted provision. The Gazette of 18 March 2024 (archived PDF, pages 32521-32522 in Dutch and 32696-32697 in French) has no usable text layer; its page images were read by eye by the author and show the same rule. The binding text cannot be quoted by the index.","The Ordinance of 19 July 2001 on the Brussels electricity market is not archived. Its definitions apply to the regulation (art. 1.2, § 1) and it may contain stricter or protective rules; their effect on this rule is UNKNOWN.","The paragraph does not say whether the reasons must come before the suspension, nor in what form. The means of appeal were not researched.","The 2018 rule (art. 173, record lk-0f34bbf3-aa94-463e-917d-c49eef4ef87d) was repealed from 1 April 2024.","Research record only: not legal advice, no executable rule, no compliance conclusion or government submission. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e4","e5"],"note":"Brugel decision 259 of 21 February 2024, arts. 2-3: the regulation replaces all earlier versions from 1 April 2024."},"applicationUntil":{"status":"UNKNOWN","note":"No end date is stated in the coordinated text at 1 April 2026."},"verifiedOn":"2026-12-23"},"relationships":[{"type":"DEPENDS_ON","target":"lk-3564fd64-75b1-475a-93a3-6018870a2914","evidenceIds":["e3"],"note":"Applies to a suspension of access decided under § 1."}],"lifecycle":{"state":"ACTIVE","reason":"New record for issue #630; the older record on the 2018 regulation describes repealed law."}}
```

## lk-3564fd64-75b1-475a-93a3-6018870a2914

- inputSha256: `626b6ba20e6aa3957a586d67e8da533eb03fdeea03b84cebf0dc8652d6869f20`
- dependencyDigests: `{}`
- passages: brugel-electricity-technical-regulation-2026-nl/p-6d09216cc22d4464ae87c9ec (context), brugel-electricity-technical-regulation-2026-nl/p-80c633dee1a7ecf29befe8e8 (cited), brugel-electricity-technical-regulation-2026-nl/p-86c4344940f90e0ee1569bc0 (cited), brugel-electricity-technical-regulation-2026-nl/p-2fb4899c868f6f723f0ec967 (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-8a5049eb63f4a698abb91316 (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-8688991247104a5562272cc3 (cited), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-0fa28c2cdbeb5b1f24cb8afb (cited), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-d6d3a898991e3b8db5afc8d3 (context), brugel-electricity-technical-regulation-2026-nl/p-faf5f53dff6dd0ba5e301f01 (context), brugel-electricity-technical-regulation-2026-nl/p-a8714923eeb7fe3e8235e738 (cited), brugel-electricity-technical-regulation-2026-nl/p-72a017c01c58216be9f5afbe (context), brugel-electricity-technical-regulation-2026-nl/p-dcaa4577edc5c3bf433edcbe (context), brugel-electricity-technical-regulation-2026-nl/p-e2743edb3471169a60331f4c (cited), brugel-electricity-technical-regulation-2026-nl/p-a34926ce843b294d153fbda8 (context), brugel-electricity-technical-regulation-2026-nl/p-424354d5b2bd8d950f06556c (context), brugel-electricity-technical-regulation-2026-nl/p-14ae60a0b577b62eb0310830 (cited), brugel-electricity-technical-regulation-2026-nl/p-3ef4180ec4835a6fe37abc4f (context), brugel-electricity-technical-regulation-2026-nl/p-1e02537664d4a4463e12b824 (context), brugel-electricity-technical-regulation-2026-nl/p-27f851ca13b2bdae66479ac0 (cited), brugel-electricity-technical-regulation-2026-nl/p-0eec482478f0d2d5a9597f79 (context), brugel-decision-259-2024-electricity-technical-regulation/p-2a1a123a1f9b4e10779e453d (context), brugel-decision-259-2024-electricity-technical-regulation/p-17d2836c3b9426565496717f (cited), brugel-decision-259-2024-electricity-technical-regulation/p-1b89c597002ad74e646eaa96 (cited), brugel-decision-259-2024-electricity-technical-regulation/p-3e44f42e476d713c1dc3057e (context), brugel-electricity-technical-regulation-2026-nl/p-74913edd4f1b085fd443c19c (cited), brugel-electricity-technical-regulation-2026-nl/p-ce68fe99c0db777e5041c3d9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3564fd64-75b1-475a-93a3-6018870a2914","kind":"exception","title":"Brussels electricity distribution technical regulation (approved by Brugel decision 259, in force since 1 April 2024; coordinated text at 1 April 2026) art. 4.34, § 1: the distribution network operator may, on its own initiative or at the request of the access holder, suspend a network user's access to the distribution network in whole or in part in eleven listed situations, and only for as long as strictly necessary to regularise them","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-80c633dee1a7ecf29befe8e8","quote":"Art. 4.34. §1. De distributienetbeheerder mag, op eigen initiatief of op vraag van de\ntoegangsgerechtigde, de toegang van de distributienetgebruiker tot het distributienet tot het distributienet\nin de volgende gevallen geheel of gedeeltelijk opschorten:\n1° krachtens het toegangscontract;\n2° in noodsituaties;\n3° indien de veiligheid, betrouwbaarheid, efficiëntie van het distributienet of de veiligheid van\npersonen of goederen in gevaar zijn, onder meer doordat de werken zoals beoogd in Art. 1.39, Art.\n1.46, Art. 3.90 en Art. 3.92 niet binnen de toegedeelde termijn uitgevoerd werden;\n4° wanneer het vermogen dat werkelijk door een op hoogspanning aangesloten\ndistributienetgebruiker afgenomen of geïnjecteerd wordt, het aansluitingsvermogen bij herhaling\nmet meer dan 10% overschrijdt. Indien het schijnbaar vermogen niet wordt gemeten, wordt\nrekening gehouden met een vermogensfactor (cos phi) van 0,9;\n5° onverminderd de toepasselijke ordonnanties, wanneer een distributienetgebruiker of diens\ntoegangsgerechtigde, na ingebrekestelling waarin een redelijke regularisatietermijn vastgelegd\nwordt, zijn financiële verplichtingen tegenover de distributienetbeheerder niet nakomt;\n6° onverminderd de toepasselijke ordonnanties, wanneer de distributienetbeheerder een manipulatie\nof aantasting van de integriteit van de meetinrichting of aansluitapparatuur vaststelt;\n7° wanneer de distributienetgebruiker nalaat een leveringscontract terugkoopcontract voor\nelektriciteit af te sluiten met een toegangsgerechtigde en/of dergelijk contract voor te leggen. De\ndistributienetbeheerder vraagt de distributienetgebruiker eerst om zijn toestand te regulariseren;"},{"id":"e2","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-86c4344940f90e0ee1569bc0","quote":"8° in de gevallen voorzien in het technisch reglement\n9° wanneer er niet langer een primaire toegangsgerechtigde is;\n10° wanneer een prosumer geen bidirectionele of slimme meter heeft;\n11° wanneer een distributienetgebruiker stroom injecteert zonder contract voor de terugkoop van\nelektriciteit.\nDe toegang wordt enkel opgeschort gedurende de tijd die strikt nodig is om de toestanden zoals vermeld in\nalinea 1 te regulariseren."},{"id":"e3","sourceId":"brussels-electricity-technical-regulation-coordinated-2026-04-01","passageId":"p-8688991247104a5562272cc3","quote":"Art. 4.34. §1er. Le gestionnaire du réseau de distribution peut, d’initiative ou à la demande du\ndétenteur d’accès, suspendre, en tout ou en partie, l’accès de l’utilisateur du réseau de distribution au\nréseau de distribution dans les situations suivantes :\n1° en vertu du contrat d’accès ;\n2° en cas de situation d’urgence ;\n3° si la sécurité, la fiabilité, l’efficacité du réseau de distribution ou la sécurité des personnes ou des\nbiens sont menacées, notamment du fait de l’inexécution des travaux visés à l’Art. 1.39, Art. 1.46,"},{"id":"e4","sourceId":"brussels-electricity-technical-regulation-coordinated-2026-04-01","passageId":"p-0fa28c2cdbeb5b1f24cb8afb","quote":"Art. 3.90 et Art. 3.92, dans le délai imparti ;\n4° lorsque la puissance réellement prélevée ou injectée par un utilisateur du réseau de distribution\nraccordé en haute tension dépasse la puissance de raccordement de plus de 10% de manière\nrécurrente. Dans le cas où la puissance apparente n'est pas mesurée, il est tenu compte d'un facteur\nde puissance (cos phi) de 0,9 ;\n5° sans préjudice des ordonnances applicables, si un utilisateur du réseau de distribution ou son\ndétenteur d’accès, après mise en demeure fixant un délai raisonnable de régularisation, ne respecte\npas ses obligations financières vis-à-vis du gestionnaire du réseau de distribution ;\n6° sans préjudice des ordonnances applicables, lorsque le gestionnaire du réseau de distribution\nconstate une manipulation ou une atteinte à l’intégrité de l’équipement de comptage ou d’un\néquipement de raccordement ;\n7° lorsque l’utilisateur du réseau de distribution reste en défaut de conclure et/ou de produire le\ncontrat de fourniture ou le contrat de rachat d’électricité qu’il doit conclure avec un détenteur\nd’accès. Le gestionnaire du réseau de distribution invite, au préalable l’utilisateur du réseau de\ndistribution concerné à régulariser sa situation ;\n8° dans les cas prévus dans le règlement technique;\n9° lorsqu’il n'y a plus de détenteur d’accès primaire ;\n10° lorsqu’un prosumer n’a pas de compteur bidirectionnel ou de compteur intelligent ;\n11° lorsqu’un utilisateur du réseau de distribution injecte de l’électricité sans contrat de rachat\nd’électricité."},{"id":"e5","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-a8714923eeb7fe3e8235e738","quote":"31°) Toegangsgerechtigde: leverancier die een toegangscontract gesloten heeft met de\ndistributienetbeheerder;"},{"id":"e6","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-e2743edb3471169a60331f4c","quote":"Indien de aanpassingen niet binnen de in alinea 2 bedoelde termijn uitgevoerd worden, mag de\ndistributienetbeheerder de elektriciteitstoevoer opschorten na afloop van een nieuwe termijn die in een\ntweede ingebrekestelling wordt vastgelegd."},{"id":"e7","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-14ae60a0b577b62eb0310830","quote":"Wanneer de distributienetgebruiker of de betrokken eigenaar in noodsituaties weigert tussen te komen,\nheeft de distributienetbeheerder het recht om, na een zonder gevolg gebleven voorafgaande\ningebrekestelling, de stroomtoevoer tijdelijk op te schorten of zich de plaats te stellen van de in gebreke\nblijvende distributienetgebruiker of eigenaar, en hem de kosten voor zijn tussenkomst aan te rekenen."},{"id":"e8","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-27f851ca13b2bdae66479ac0","quote":"De distributienetbeheerder mag de aansluiting buiten dienst stellen indien de gevraagde maatregelen\nbinnen de twee dagen na de ingebrekestelling niet getroffen zijn."},{"id":"e9","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-17d2836c3b9426565496717f","quote":"Article 2 : D’abroger toutes les précédentes versions des règlements techniques et de les\nremplacer par celui-ci dès son entrée en vigueur ;"},{"id":"e10","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-1b89c597002ad74e646eaa96","quote":"Article 3 : Que le règlement technique entre en vigueur le 1er avril 2024 ;"},{"id":"e11","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-74913edd4f1b085fd443c19c","quote":"Gecoördineerde versie bijgewerkt op 1 april 2026\nDe oorspronkelijke versie is het Technisch reglement voor het beheer van het distributienet voor elektriciteit in het\nBrussels Hoofdstedelijk Gewest en de toegang ertoe, opgesteld op basis van artikel 9ter, eerste lid, van de\nordonnantie van 19 juli 2001 betreffende de organisatie van de elektriciteitsmarkt in het Brussels Hoofdstedelijk\nGewest, goedgekeurd door BRUGEL (beslissing nr. 259 van 21 februari 2024, Belgisch Staatsblad, 18 maart 2024).\nDe wijzigingen aan het technisch reglement aangebracht door beslissing nr. 305 van BRUGEL van 18 december 2024\nstaan tussen vierkante haken [xxx].\nDe wijzigingen aan het technisch reglement aangebracht door beslissing nr. 380 van BRUGEL van 26 februari 2026\nstaan tussen dubbele haken [[xxx]]."}],"actor":{"text":"The distribution network operator decides. The access holder (the supplier with an access contract, art. 1.2, § 2, 31°) may ask for it. The network user undergoes it.","evidenceIds":["e1","e3","e5"]},"action":{"text":"May suspend access wholly or partly.","evidenceIds":["e1","e3"]},"conditions":[{"text":"One of these situations exists: 1° under the access contract; 2° an emergency; 3° danger to the safety, reliability or efficiency of the network or to the safety of persons or property, among others because works under arts. 1.39, 1.46, 3.90 and 3.92 were not done in time; 4° a user connected at high voltage repeatedly exceeds the connection power by more than 10%; 5° the user or its access holder does not meet its financial obligations to the network operator after a formal notice with a reasonable period, without prejudice to the applicable ordinances; 6° tampering with or damage to the integrity of the metering or connection equipment, without prejudice to the applicable ordinances.","evidenceIds":["e1","e2","e3","e4"]},{"text":"Or: 7° the user fails to conclude or produce the supply contract or buy-back contract, after the operator first asked the user to regularise; 8° the cases provided for in the technical regulation; 9° there is no primary access holder any more; 10° a prosumer has no bidirectional or smart meter; 11° a user injects electricity without a buy-back contract.","evidenceIds":["e1","e2","e3","e4"]},{"text":"The articles named under 3° have their own steps: a second formal notice with a new period under art. 1.39; a prior formal notice without effect under art. 1.46; two days after the formal notice under art. 3.92.","evidenceIds":["e6","e7","e8"]}],"timing":[{"text":"Access is suspended only for the time strictly necessary to regularise the situation.","evidenceIds":["e2"]},{"text":"In force since 1 April 2024. The coordinated text at 1 April 2026 marks no change to this provision.","evidenceIds":["e9","e10","e11"]}],"quantities":[{"text":"Ground 4°: more than 10% above the connection power, repeatedly; a power factor (cos phi) of 0.9 is used if apparent power is not measured.","evidenceIds":["e1","e2","e4"]}],"limitations":["Text basis: the coordinated versions updated to 1 April 2026, Dutch from Brugel and French from Sibelga. They are coordinations, not the Gazette text. They mark changes by Brugel decisions 305 (2024) and 380 (2026) with brackets; no bracket stands in the quoted provision. The Gazette of 18 March 2024 (archived PDF, pages 32521-32522 in Dutch and 32696-32697 in French) has no usable text layer; its page images were read by eye by the author and show the same rule. The binding text cannot be quoted by the index.","The Ordinance of 19 July 2001 on the Brussels electricity market is not archived. Its definitions apply to the regulation (art. 1.2, § 1) and it may contain stricter or protective rules; their effect on this rule is UNKNOWN.","In the Gazette of 18 March 2024 the Dutch text of ground 3° refers to arts. 3.86 and 3.88, the French text to arts. 3.90 and 3.92. Both coordinated texts now say 3.90 and 3.92, without a mark in the Dutch text; the reason was not found.","The article itself sets no general notice period before suspension. Other articles of the regulation that allow suspension (ground 8°, for example arts. 3.20, 3.22 and 3.25) are not listed here in full.","\"Repeatedly\" (4°) and \"reasonable period\" (5°) are not defined in the article. Protective rules for household or protected customers in the Ordinance were not read.","The 2018 rule (art. 173, record lk-0f34bbf3-aa94-463e-917d-c49eef4ef87d) was repealed from 1 April 2024.","Research record only: not legal advice, no executable rule, no compliance conclusion or government submission. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e9","e10"],"note":"Brugel decision 259 of 21 February 2024, arts. 2-3: the regulation replaces all earlier versions from 1 April 2024."},"applicationUntil":{"status":"UNKNOWN","note":"No end date is stated in the coordinated text at 1 April 2026."},"verifiedOn":"2026-12-23"},"lifecycle":{"state":"ACTIVE","reason":"New record for issue #630; the older record on the 2018 regulation describes repealed law."}}
```

## lk-478cb13e-325a-4d0c-8934-898d5b272530

- inputSha256: `6ab1f3106354be0107ae603f813d7e1ed0e9374ee4da8e92649fc36f8e824f39`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-9548939a016bd318fac66902 (cited), brussels-air-climate-energy-code-2013/p-9c63b938fd01460c91772054 (cited), brussels-air-climate-energy-code-2013/p-96c25bc039f1a61bd5adcbd2 (context), brussels-air-climate-energy-code-2013/p-5312be34b6f182cdafe1106a (context), brussels-air-climate-energy-code-2013/p-e429e9799c94a226938d932b (cited), brussels-air-climate-energy-code-2013/p-97c4c86e8bb8712b1f6f278e (cited), brussels-air-climate-energy-code-2013/p-4f38ddc269d0f31c37a106d9 (cited), brussels-air-climate-energy-code-2013/p-0adc82dcd5a69454e34f92e1 (context), brussels-air-climate-energy-code-2013/p-5ec4ac65c5f1e8d077a3f5cf (context), brussels-air-climate-energy-code-2013/p-2959f57087e412cacb45f3bd (context), brussels-air-climate-energy-code-2013/p-7815f896f8bb96b4612a6ecf (cited), brussels-air-climate-energy-code-2013/p-4ae5c5c91d5582b8be0be9b8 (context), brussels-air-climate-energy-code-2013/p-8230b467ff4b6eb6a6b4466e (cited), brussels-air-climate-energy-code-2013/p-cc6b6b5e6ab53b9cbd7c32c8 (cited), brussels-air-climate-energy-code-2013/p-21e0361630066555ee7d9d86 (context), brussels-air-climate-energy-code-2013/p-4c6b368c2336eddcb6e1385f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-478cb13e-325a-4d0c-8934-898d5b272530","kind":"financial","title":"CoBrACE arts. 2.3.55, 2.3.56 and 2.3.59: yearly environmental charge per excess parking space, base EUR 450, 350 or 250 by zone, indexed and raised by 10 % a year, doubled or tripled for unlawful spaces","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9c63b938fd01460c91772054","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de aan te leggen parkings in het Brussels Hoofdstedelijk Gewest, evenals op de bestaande parkings die minstens drie overtollige plaatsen tellen in de zin van de artikel 2.3.51, 4°."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9c63b938fd01460c91772054","quote":"1° op de parkeerplaatsen bestemd voor een woonfunctie;"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9c63b938fd01460c91772054","quote":"2° op de parkeerplaatsen die fungeren als publieke parking;"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9c63b938fd01460c91772054","quote":"3° op de parkeerplaatsen die exclusief bestemd zijn voor ambachts-, nijverheids-, logistieke, opslagactiviteiten of voor activiteiten voor de vervaardiging van materiële diensten, voor handelszaken, voor groothandel, voor grote speciaalzaken, voor voorzieningen van collectief belang of van openbare dienst en voor hotelinrichtingen."},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9c63b938fd01460c91772054","quote":"4° op de parkeerplaatsen die exclusief bestemd zijn voor taxidiensten"},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9548939a016bd318fac66902","quote":"die het aantal toegestane plaatsen, zoals bepaald krachtens de artikelen 2.3.53 en 2.3.54, met inbegrip van § 4 van artikel 2.3.54 overschrijdt;"},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-97c4c86e8bb8712b1f6f278e","quote":"Er bestaat een jaarlijkse belasting, \" milieubelasting \" genoemd, verschuldigd door de houders van de milieuvergunningen die,"},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-97c4c86e8bb8712b1f6f278e","quote":"ervoor gekozen hebben één of meer overtollige parkeerplaatsen te behouden, alsook door de personen die dergelijke plaatsen zonder vergunning of in strijd met de voorwaarden van hun milieuvergunning behouden of ingericht hebben."},{"id":"e9","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-97c4c86e8bb8712b1f6f278e","quote":"Deze belasting is verschuldigd op 1 januari van het jaar volgend op het ogenblik van de beslissing tot verlenging of vernieuwing van de milieuvergunning"},{"id":"e10","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-97c4c86e8bb8712b1f6f278e","quote":"De belasting is ook verschuldigd op 1 januari van het jaar volgend op de verjaardag van de verlenging of de uitreiking van een nieuwe milieuvergunning"},{"id":"e11","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4f38ddc269d0f31c37a106d9","quote":"De schuldenaars van de milieubelasting zijn de houders van een milieuvergunning bedoeld in artikel 2.3.54, § 1, 1° en 2°, en vanaf 1 januari 2022 die bedoeld in artikel 2.3.54, § 1, 3°."},{"id":"e12","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4f38ddc269d0f31c37a106d9","quote":"Indien meerdere personen samen houder zijn van een milieuvergunning, zal de milieubelasting hoofdelijk en ondeelbaar aan elk van hen opgelegd worden."},{"id":"e13","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4f38ddc269d0f31c37a106d9","quote":"a) 450 euro voor de houders van een milieuvergunning bedoeld in artikel 2.3.54, § 1, 1° ;"},{"id":"e14","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4f38ddc269d0f31c37a106d9","quote":"b) 350 euro voor de houders van een milieuvergunning bedoeld in artikel 2.3.54, § 1, 2° ;"},{"id":"e15","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4f38ddc269d0f31c37a106d9","quote":"c) 250 euro voor de houders van een milieuvergunning bedoeld in artikel 2.3.54, § 1, 3°."},{"id":"e16","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4f38ddc269d0f31c37a106d9","quote":"Die basisbedragen worden jaarlijks, op 1 januari, aangepast aan het indexcijfer der consumptieprijzen van het Koninkrijk van de maand december van het voorafgaande jaar."},{"id":"e17","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4f38ddc269d0f31c37a106d9","quote":"De milieubelasting voor het eerste volledige jaar waarin één of meer overtollige parkeerplaatsen behouden worden, is gelijk aan het basisbedrag vermenigvuldigd met het aantal overtollige parkeerplaatsen."},{"id":"e18","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4f38ddc269d0f31c37a106d9","quote":"Voor de volgende jaren, wordt het basisbedrag jaarlijks met 10 % vermeerderd tijdens de geldigheidsduur van de milieuvergunning waarin de parkeerplaatsen worden toegestaan. Die verhoging wordt van jaar tot jaar gecumuleerd en dat gedurende een periode van 15 jaar."},{"id":"e19","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e429e9799c94a226938d932b","quote":"1° voor de gebouwen gelegen in zone A :"},{"id":"e20","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e429e9799c94a226938d932b","quote":"2° voor de gebouwen gelegen in zone B :"},{"id":"e21","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-e429e9799c94a226938d932b","quote":"3° voor de gebouwen gelegen in zone C :"},{"id":"e22","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-7815f896f8bb96b4612a6ecf","quote":"In dat geval, wordt het bedrag ervan verdubbeld."},{"id":"e23","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-7815f896f8bb96b4612a6ecf","quote":"alsook voor de vijf verstreken jaren sedert de inwerkingtreding van de taks waarvoor die dienst over bewijselementen beschikt"},{"id":"e24","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-7815f896f8bb96b4612a6ecf","quote":"De betaling van de milieubelasting door de overtreder geeft hem niet het recht om de onwettige plaatsen te behouden."},{"id":"e25","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-7815f896f8bb96b4612a6ecf","quote":"Indien die plaatsen behouden worden of een nieuwe inbreuk tijdens een daaropvolgend jaar gepleegd wordt, wordt het bedrag van de milieubelasting verdrievoudigd."},{"id":"e26","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-cc6b6b5e6ab53b9cbd7c32c8","quote":"(NOTA : Inwerkingtreding van art. 2.3.51 tot en met 2.3.61 en 2.5.1 vastgesteld op 05-02-2014, door BESL 2014-01-16/14, art. 13)"},{"id":"e27","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8230b467ff4b6eb6a6b4466e","quote":"zijn slechts van toepassing op de aanvragen van milieuvergunning of -certificaat of op de aanvragen tot verlenging van vergunning waarvan de datum van het indieningsattest dat aan de aanvrager uitgereikt werd, na hun inwerkingtreding valt."}],"actor":{"text":"Permit holders who, on an extension or a new permit under art. 13ter, § 2 or § 3, chose to keep one or more excess spaces; and persons who keep or laid out such spaces without a permit or against its conditions.","evidenceIds":["e7","e8"]},"action":{"text":"Owe the yearly charge called 'milieubelasting' for the excess spaces.","evidenceIds":["e7","e8"]},"conditions":[{"text":"Scope of the chapter (art. 2.3.52, § 1): car parks still to be built in the Brussels-Capital Region, and existing car parks with at least three excess spaces.","evidenceIds":["e1"]},{"text":"An excess space is a parking space above the number allowed under arts. 2.3.53 and 2.3.54, including a derogation under art. 2.3.54, § 4 (art. 2.3.51, 4°).","evidenceIds":["e6"]},{"text":"Debtors are holders of permits for buildings in zones A and B, and from 1 January 2022 also in zone C. Joint holders are each liable for the whole charge.","evidenceIds":["e11","e12","e19","e20","e21"]}],"exceptions":[{"text":"Outside the chapter (art. 2.3.52, § 3): spaces for housing; spaces that serve as a public car park; spaces exclusively for craft, industry, logistics, storage or the production of material services, shops, wholesale, large specialised stores, facilities of collective interest or public service and hotels; and spaces exclusively for taxis, hire with driver or car sharing.","evidenceIds":["e2","e3","e4","e5"]}],"timing":[{"text":"Due on 1 January of the year after the decision to extend or renew the permit, and then on 1 January of the year after each anniversary of the extension or new permit.","evidenceIds":["e9","e10"]},{"text":"Unlawful spaces: the charge is entered for the year in which the breach is found and for the five past years since the charge started for which the inspecting service has evidence.","evidenceIds":["e23"]},{"text":"Arts. 2.3.51 to 2.3.61 of the Code entered into force on 5 February 2014 (Justel note).","evidenceIds":["e26"]},{"text":"Under art. 4.3.1, § 3, arts. 2.3.51 to 2.3.62 and art. 4.1.1, §§ 4 to 9, apply only to applications whose filing certificate is dated after their entry into force.","evidenceIds":["e27"]}],"quantities":[{"text":"Base amount per excess space: EUR 450 (zone A), EUR 350 (zone B), EUR 250 (zone C), adjusted every 1 January to the consumer price index of the preceding December.","evidenceIds":["e13","e14","e15","e19","e20","e21","e16"]},{"text":"First full year: base amount times the number of excess spaces. In later years the base amount rises by 10 % a year, cumulatively, for 15 years while the permit that allows the spaces is valid.","evidenceIds":["e17","e18"]},{"text":"Unlawful spaces: the amount is doubled, and tripled if the spaces are kept or a new breach occurs in a later year. Paying does not give a right to keep them.","evidenceIds":["e22","e24","e25"]}],"limitations":["Archived Justel consolidation of the Brussels ordinance of 2 May 2013 (CoBrACE), Dutch text, updated to 28 March 2025. Later amendments were not checked.","Only the base amounts are given. The indexed amounts for a given year were not looked up, and the text does not show a worked example of how the yearly 10 % and the index are combined; no amount may be computed from this record.","Collection, objections and reductions (arts. 2.3.57, 2.3.58, 2.3.60 and 2.3.61) are not covered, except that giving up spaces reduces the charge (lk-6e6bba0c-c7b6-4e82-baac-59dde68d66f6). Keeping spaces: lk-0bbbee60-3d35-464b-b883-64106c39d2f8.","Relevance to a construction company is indirect: an office car park of its own or of a client. The zone rules and the number of allowed spaces (arts. 2.3.53 and 2.3.54, §§ 1 to 3) are not worked out here.","LR7-D correction 2026-12-23: split from lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae. The yearly charge on excess parking spaces (arts. 2.3.55, 2.3.56 and 2.3.59 of the Code).","Research proposition only, not validated, not legal advice and not an executable rule; it does not establish that a company, building or product is covered or that anyone complies. Empty arrays do not establish the absence of further conditions or exceptions."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-02-05","evidenceIds":["e26"],"note":"Entry into force of arts. 2.3.51 to 2.3.61 as shown by Justel; zone C holders owe the charge only from 1 January 2022."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"},"relationships":[{"type":"SPLIT_FROM","target":"lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae","evidenceIds":["e1"],"note":"The yearly charge on excess parking spaces (arts. 2.3.55, 2.3.56 and 2.3.59 of the Code)."}]}
```

## lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e

- inputSha256: `616dfc11e9b117838488e5f200100d6b3c8555ababf80bdf09e3f13f345cca61`
- dependencyDigests: `{}`
- passages: brugel-electricity-technical-regulation-2026-nl/p-12b10edbf746057a4d6472de (context), brugel-electricity-technical-regulation-2026-nl/p-2db110df700d325e4fb1baaf (cited), brugel-electricity-technical-regulation-2026-nl/p-e49169490103edbd451ff00a (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-0741f46429f672dda1663974 (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-5079bb0cadb4fd9f822eac65 (cited), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-7f6f6ba9b9b29fb7c3116ff7 (context), brugel-decision-259-2024-electricity-technical-regulation/p-2a1a123a1f9b4e10779e453d (context), brugel-decision-259-2024-electricity-technical-regulation/p-17d2836c3b9426565496717f (cited), brugel-decision-259-2024-electricity-technical-regulation/p-1b89c597002ad74e646eaa96 (cited), brugel-decision-259-2024-electricity-technical-regulation/p-3e44f42e476d713c1dc3057e (context), brugel-electricity-technical-regulation-2026-nl/p-74913edd4f1b085fd443c19c (cited), brugel-electricity-technical-regulation-2026-nl/p-ce68fe99c0db777e5041c3d9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e","kind":"threshold","title":"Brussels electricity distribution technical regulation (approved by Brugel decision 259, in force since 1 April 2024; coordinated text at 1 April 2026) art. 3.21, first paragraph: the branch cable on private land may not be longer than ten metres; if it is, either the meter or meters are placed at the street front in a specific cabinet, or they are placed in the building and the distribution network operator installs a cabinet with fuses to protect the branch","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-2db110df700d325e4fb1baaf","quote":"Art. 3.21. De aftakkingskabels op een privéterrein mag niet langer dan tien meter zijn. Als dit het geval\nis, zijn er twee oplossingen:\n- de meter(s) worden aan de straatkant geïnstalleerd in een speciale kast ;\n- de meter(s) worden in het gebouw geplaatst. In dit geval, installeert de distributienetbeheerder een\nkast met zekeringen voor de bescherming van de aftakking."},{"id":"e2","sourceId":"brussels-electricity-technical-regulation-coordinated-2026-04-01","passageId":"p-5079bb0cadb4fd9f822eac65","quote":"Art. 3.21. La longueur du câble de branchement en site privatif ne peut excéder dix mètres. Si c’est le\ncas, il y a deux solutions:\n- Le ou les compteurs sont installés à front de rue dans une armoire spécifique ;\n- Le ou les compteurs sont placés dans l’immeuble. Dans ce cas, le gestionnaire du réseau de\ndistribution installe une armoire équipée de fusibles pour la protection du branchement."},{"id":"e3","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-17d2836c3b9426565496717f","quote":"Article 2 : D’abroger toutes les précédentes versions des règlements techniques et de les\nremplacer par celui-ci dès son entrée en vigueur ;"},{"id":"e4","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-1b89c597002ad74e646eaa96","quote":"Article 3 : Que le règlement technique entre en vigueur le 1er avril 2024 ;"},{"id":"e5","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-74913edd4f1b085fd443c19c","quote":"Gecoördineerde versie bijgewerkt op 1 april 2026\nDe oorspronkelijke versie is het Technisch reglement voor het beheer van het distributienet voor elektriciteit in het\nBrussels Hoofdstedelijk Gewest en de toegang ertoe, opgesteld op basis van artikel 9ter, eerste lid, van de\nordonnantie van 19 juli 2001 betreffende de organisatie van de elektriciteitsmarkt in het Brussels Hoofdstedelijk\nGewest, goedgekeurd door BRUGEL (beslissing nr. 259 van 21 februari 2024, Belgisch Staatsblad, 18 maart 2024).\nDe wijzigingen aan het technisch reglement aangebracht door beslissing nr. 305 van BRUGEL van 18 december 2024\nstaan tussen vierkante haken [xxx].\nDe wijzigingen aan het technisch reglement aangebracht door beslissing nr. 380 van BRUGEL van 26 februari 2026\nstaan tussen dubbele haken [[xxx]]."}],"actor":{"text":"The rule addresses the connection itself. The distribution network operator installs the fuse cabinet in the second solution. The text does not say who installs the street-front cabinet or who chooses between the two solutions.","evidenceIds":["e1","e2"]},"action":{"text":"Keep the branch cable on private land to at most ten metres; above that length, use one of the two solutions: meters at the street front in a specific cabinet, or meters in the building with a fuse cabinet installed by the network operator.","evidenceIds":["e1","e2"]},"timing":[{"text":"In force since 1 April 2024. The coordinated text at 1 April 2026 marks no change to this provision.","evidenceIds":["e3","e4","e5"]}],"quantities":[{"text":"Ten metres of branch cable on private land.","evidenceIds":["e1","e2"]}],"limitations":["Text basis: the coordinated versions updated to 1 April 2026, Dutch from Brugel and French from Sibelga. They are coordinations, not the Gazette text. They mark changes by Brugel decisions 305 (2024) and 380 (2026) with brackets; no bracket stands in the quoted provision. The Gazette of 18 March 2024 (archived PDF, pages 32485 in Dutch and 32660 in French) has no usable text layer; its page images were read by eye by the author and show the same rule. The binding text cannot be quoted by the index.","The Ordinance of 19 July 2001 on the Brussels electricity market is not archived. Its definitions apply to the regulation (art. 1.2, § 1) and it may contain stricter or protective rules; their effect on this rule is UNKNOWN.","\"Site privatif\" / \"privéterrein\" is not defined as such; whether the ten metres are measured from the boundary with the public domain is not stated. Which connections made before 1 April 2024 must follow the rule was not established.","The 2018 rule (art. 81bis, record lk-34e5b890-8383-4df1-a88d-968e0ec3910f) used 25 metres and put the cost on the network operator; it no longer applies.","Research record only: not legal advice, no executable rule, no compliance conclusion or government submission. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e3","e4"],"note":"Brugel decision 259 of 21 February 2024, arts. 2-3: the regulation replaces all earlier versions from 1 April 2024."},"applicationUntil":{"status":"UNKNOWN","note":"No end date is stated in the coordinated text at 1 April 2026."},"verifiedOn":"2026-12-23"},"lifecycle":{"state":"ACTIVE","reason":"New record for issue #630; the older record on the 2018 regulation describes repealed law."}}
```

## lk-6edb38a2-4a41-4257-8752-e3d75a985c11

- inputSha256: `4d7cba0a59025b357c5ed91708e4f42c158b45ede73f82f69d7d93f2f9239155`
- dependencyDigests: `{"lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e": "616dfc11e9b117838488e5f200100d6b3c8555ababf80bdf09e3f13f345cca61"}`
- passages: brugel-electricity-technical-regulation-2026-nl/p-12b10edbf746057a4d6472de (context), brugel-electricity-technical-regulation-2026-nl/p-2db110df700d325e4fb1baaf (cited), brugel-electricity-technical-regulation-2026-nl/p-e49169490103edbd451ff00a (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-0741f46429f672dda1663974 (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-5079bb0cadb4fd9f822eac65 (cited), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-7f6f6ba9b9b29fb7c3116ff7 (context), brugel-decision-259-2024-electricity-technical-regulation/p-2a1a123a1f9b4e10779e453d (context), brugel-decision-259-2024-electricity-technical-regulation/p-17d2836c3b9426565496717f (cited), brugel-decision-259-2024-electricity-technical-regulation/p-1b89c597002ad74e646eaa96 (cited), brugel-decision-259-2024-electricity-technical-regulation/p-3e44f42e476d713c1dc3057e (context), brugel-electricity-technical-regulation-2026-nl/p-74913edd4f1b085fd443c19c (cited), brugel-electricity-technical-regulation-2026-nl/p-ce68fe99c0db777e5041c3d9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6edb38a2-4a41-4257-8752-e3d75a985c11","kind":"financial","title":"Brussels electricity distribution technical regulation (approved by Brugel decision 259, in force since 1 April 2024; coordinated text at 1 April 2026) art. 3.21, last paragraph: the network user bears the cost of placing the cabinet that is needed when the branch cable on private land is longer than ten metres","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-2db110df700d325e4fb1baaf","quote":"De installatiekosten komen ten laste van de distributienetgebruiker."},{"id":"e2","sourceId":"brussels-electricity-technical-regulation-coordinated-2026-04-01","passageId":"p-5079bb0cadb4fd9f822eac65","quote":"Les frais de placement de cette armoire sont à la charge de l’utilisateur du réseau de distribution."},{"id":"e3","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-2db110df700d325e4fb1baaf","quote":"Art. 3.21. De aftakkingskabels op een privéterrein mag niet langer dan tien meter zijn. Als dit het geval\nis, zijn er twee oplossingen:\n- de meter(s) worden aan de straatkant geïnstalleerd in een speciale kast ;\n- de meter(s) worden in het gebouw geplaatst. In dit geval, installeert de distributienetbeheerder een\nkast met zekeringen voor de bescherming van de aftakking."},{"id":"e4","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-17d2836c3b9426565496717f","quote":"Article 2 : D’abroger toutes les précédentes versions des règlements techniques et de les\nremplacer par celui-ci dès son entrée en vigueur ;"},{"id":"e5","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-1b89c597002ad74e646eaa96","quote":"Article 3 : Que le règlement technique entre en vigueur le 1er avril 2024 ;"},{"id":"e6","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-74913edd4f1b085fd443c19c","quote":"Gecoördineerde versie bijgewerkt op 1 april 2026\nDe oorspronkelijke versie is het Technisch reglement voor het beheer van het distributienet voor elektriciteit in het\nBrussels Hoofdstedelijk Gewest en de toegang ertoe, opgesteld op basis van artikel 9ter, eerste lid, van de\nordonnantie van 19 juli 2001 betreffende de organisatie van de elektriciteitsmarkt in het Brussels Hoofdstedelijk\nGewest, goedgekeurd door BRUGEL (beslissing nr. 259 van 21 februari 2024, Belgisch Staatsblad, 18 maart 2024).\nDe wijzigingen aan het technisch reglement aangebracht door beslissing nr. 305 van BRUGEL van 18 december 2024\nstaan tussen vierkante haken [xxx].\nDe wijzigingen aan het technisch reglement aangebracht door beslissing nr. 380 van BRUGEL van 26 februari 2026\nstaan tussen dubbele haken [[xxx]]."}],"actor":{"text":"The distribution network user.","evidenceIds":["e1","e2"]},"action":{"text":"Bear the placement cost of the cabinet.","evidenceIds":["e1","e2"]},"conditions":[{"text":"A cabinet is placed because the branch cable on private land is longer than ten metres.","evidenceIds":["e3"]}],"timing":[{"text":"In force since 1 April 2024. The coordinated text at 1 April 2026 marks no change to this provision.","evidenceIds":["e4","e5","e6"]}],"limitations":["Text basis: the coordinated versions updated to 1 April 2026, Dutch from Brugel and French from Sibelga. They are coordinations, not the Gazette text. They mark changes by Brugel decisions 305 (2024) and 380 (2026) with brackets; no bracket stands in the quoted provision. The Gazette of 18 March 2024 (archived PDF, pages 32485 in Dutch and 32660 in French) has no usable text layer; its page images were read by eye by the author and show the same rule. The binding text cannot be quoted by the index.","The Ordinance of 19 July 2001 on the Brussels electricity market is not archived. Its definitions apply to the regulation (art. 1.2, § 1) and it may contain stricter or protective rules; their effect on this rule is UNKNOWN.","The French text says \"the placement costs of this cabinet\"; the Dutch text says only \"the installation costs\". The narrower French wording is followed here. The text speaks of the cabinet \"referred to in the first paragraph\", but that paragraph names two: the cabinet with the meters at the street front and the fuse cabinet of the network operator. Whether one or both are meant is UNKNOWN.","The amount is not in the article; the tariffs of the network operator were not researched. How the cost is divided between an owner, a client and a contractor is a matter of contract.","The 2018 rule (art. 81bis, record lk-34e5b890-8383-4df1-a88d-968e0ec3910f) used 25 metres and put the cost on the network operator; it no longer applies.","Research record only: not legal advice, no executable rule, no compliance conclusion or government submission. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e4","e5"],"note":"Brugel decision 259 of 21 February 2024, arts. 2-3: the regulation replaces all earlier versions from 1 April 2024."},"applicationUntil":{"status":"UNKNOWN","note":"No end date is stated in the coordinated text at 1 April 2026."},"verifiedOn":"2026-12-23"},"relationships":[{"type":"DEPENDS_ON","target":"lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e","evidenceIds":["e3"],"note":"The cost arises only where the ten-metre limit of the first paragraph is exceeded."}],"lifecycle":{"state":"ACTIVE","reason":"New record for issue #630; the older record on the 2018 regulation describes repealed law."}}
```

## lk-79ef2d3c-b5ac-4f94-b794-1dd29f028f18

- inputSha256: `28addedea4f099d7ad4b96d8e5a2365bf0ad3dfb67b357e87d5a812e5f29c37f`
- dependencyDigests: `{"lk-3564fd64-75b1-475a-93a3-6018870a2914": "626b6ba20e6aa3957a586d67e8da533eb03fdeea03b84cebf0dc8652d6869f20"}`
- passages: brugel-electricity-technical-regulation-2026-nl/p-8449faa37da8f4b1bfd87fb1 (context), brugel-electricity-technical-regulation-2026-nl/p-0ee74868837fda991d3f1c80 (cited), brugel-electricity-technical-regulation-2026-nl/p-0b3f448c48805de03f0e45d5 (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-9b67d9dca12ccd6c16614325 (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-ac28e485b553b6978a2f544a (cited), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-bbf026c99493ccca4e4f592d (context), brugel-electricity-technical-regulation-2026-nl/p-6d09216cc22d4464ae87c9ec (context), brugel-electricity-technical-regulation-2026-nl/p-80c633dee1a7ecf29befe8e8 (cited), brugel-electricity-technical-regulation-2026-nl/p-86c4344940f90e0ee1569bc0 (context), brugel-decision-259-2024-electricity-technical-regulation/p-2a1a123a1f9b4e10779e453d (context), brugel-decision-259-2024-electricity-technical-regulation/p-17d2836c3b9426565496717f (cited), brugel-decision-259-2024-electricity-technical-regulation/p-1b89c597002ad74e646eaa96 (cited), brugel-decision-259-2024-electricity-technical-regulation/p-3e44f42e476d713c1dc3057e (context), brugel-electricity-technical-regulation-2026-nl/p-74913edd4f1b085fd443c19c (cited), brugel-electricity-technical-regulation-2026-nl/p-ce68fe99c0db777e5041c3d9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-79ef2d3c-b5ac-4f94-b794-1dd29f028f18","kind":"financial","title":"Brussels electricity distribution technical regulation (approved by Brugel decision 259, in force since 1 April 2024; coordinated text at 1 April 2026) art. 4.34, § 4: the costs of suspending and restoring access are borne by the network user or the access holder, whichever caused the suspension, under the applicable tariffs; in all other cases the distribution network operator bears them","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-0ee74868837fda991d3f1c80","quote":"§4. De kosten voor het opschorten en herstellen van de toegang zijn voor rekening van de\ndistributienetgebruiker of de toegangsgerechtigde in kwestie, naargelang van het geval, wanneer de"},{"id":"e2","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-0ee74868837fda991d3f1c80","quote":"opschorting aan één van beide te wijten is, overeenkomstig de geldende tarieven. In de andere gevallen zijn\nkosten voor rekening van de distributienetbeheerder."},{"id":"e3","sourceId":"brussels-electricity-technical-regulation-coordinated-2026-04-01","passageId":"p-ac28e485b553b6978a2f544a","quote":"§4. Les frais de suspension d’accès et de son rétablissement sont à la charge de l’utilisateur du réseau de\ndistribution concerné ou du détenteur d’accès, selon le cas, concerné lorsque la suspension est due à son\nfait, conformément aux tarifs applicables. Dans les autres cas, les frais sont à la charge du gestionnaire du\nréseau de distribution."},{"id":"e4","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-80c633dee1a7ecf29befe8e8","quote":"Art. 4.34. §1. De distributienetbeheerder mag, op eigen initiatief of op vraag van de\ntoegangsgerechtigde, de toegang van de distributienetgebruiker tot het distributienet tot het distributienet\nin de volgende gevallen geheel of gedeeltelijk opschorten:\n1° krachtens het toegangscontract;\n2° in noodsituaties;\n3° indien de veiligheid, betrouwbaarheid, efficiëntie van het distributienet of de veiligheid van\npersonen of goederen in gevaar zijn, onder meer doordat de werken zoals beoogd in Art. 1.39, Art.\n1.46, Art. 3.90 en Art. 3.92 niet binnen de toegedeelde termijn uitgevoerd werden;\n4° wanneer het vermogen dat werkelijk door een op hoogspanning aangesloten\ndistributienetgebruiker afgenomen of geïnjecteerd wordt, het aansluitingsvermogen bij herhaling\nmet meer dan 10% overschrijdt. Indien het schijnbaar vermogen niet wordt gemeten, wordt\nrekening gehouden met een vermogensfactor (cos phi) van 0,9;\n5° onverminderd de toepasselijke ordonnanties, wanneer een distributienetgebruiker of diens\ntoegangsgerechtigde, na ingebrekestelling waarin een redelijke regularisatietermijn vastgelegd\nwordt, zijn financiële verplichtingen tegenover de distributienetbeheerder niet nakomt;\n6° onverminderd de toepasselijke ordonnanties, wanneer de distributienetbeheerder een manipulatie\nof aantasting van de integriteit van de meetinrichting of aansluitapparatuur vaststelt;\n7° wanneer de distributienetgebruiker nalaat een leveringscontract terugkoopcontract voor\nelektriciteit af te sluiten met een toegangsgerechtigde en/of dergelijk contract voor te leggen. De\ndistributienetbeheerder vraagt de distributienetgebruiker eerst om zijn toestand te regulariseren;"},{"id":"e5","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-17d2836c3b9426565496717f","quote":"Article 2 : D’abroger toutes les précédentes versions des règlements techniques et de les\nremplacer par celui-ci dès son entrée en vigueur ;"},{"id":"e6","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-1b89c597002ad74e646eaa96","quote":"Article 3 : Que le règlement technique entre en vigueur le 1er avril 2024 ;"},{"id":"e7","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-74913edd4f1b085fd443c19c","quote":"Gecoördineerde versie bijgewerkt op 1 april 2026\nDe oorspronkelijke versie is het Technisch reglement voor het beheer van het distributienet voor elektriciteit in het\nBrussels Hoofdstedelijk Gewest en de toegang ertoe, opgesteld op basis van artikel 9ter, eerste lid, van de\nordonnantie van 19 juli 2001 betreffende de organisatie van de elektriciteitsmarkt in het Brussels Hoofdstedelijk\nGewest, goedgekeurd door BRUGEL (beslissing nr. 259 van 21 februari 2024, Belgisch Staatsblad, 18 maart 2024).\nDe wijzigingen aan het technisch reglement aangebracht door beslissing nr. 305 van BRUGEL van 18 december 2024\nstaan tussen vierkante haken [xxx].\nDe wijzigingen aan het technisch reglement aangebracht door beslissing nr. 380 van BRUGEL van 26 februari 2026\nstaan tussen dubbele haken [[xxx]]."}],"actor":{"text":"The network user or the access holder to whom the suspension is due; otherwise the distribution network operator.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Bear the costs of suspending and restoring access.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"For the user or access holder: the suspension is due to them.","evidenceIds":["e2","e3"]},{"text":"The costs follow the applicable tariffs.","evidenceIds":["e2","e3"]}],"timing":[{"text":"In force since 1 April 2024. The coordinated text at 1 April 2026 marks no change to this provision.","evidenceIds":["e5","e6","e7"]}],"limitations":["Text basis: the coordinated versions updated to 1 April 2026, Dutch from Brugel and French from Sibelga. They are coordinations, not the Gazette text. They mark changes by Brugel decisions 305 (2024) and 380 (2026) with brackets; no bracket stands in the quoted provision. The Gazette of 18 March 2024 (archived PDF, pages 32521-32522 in Dutch and 32696-32697 in French) has no usable text layer; its page images were read by eye by the author and show the same rule. The binding text cannot be quoted by the index.","The Ordinance of 19 July 2001 on the Brussels electricity market is not archived. Its definitions apply to the regulation (art. 1.2, § 1) and it may contain stricter or protective rules; their effect on this rule is UNKNOWN.","The amounts are in the tariffs of the network operator, which were not researched. The costs of closing the meter when access to the installations is refused have their own rule in § 6.","The 2018 rule (art. 173, record lk-0f34bbf3-aa94-463e-917d-c49eef4ef87d) was repealed from 1 April 2024.","Research record only: not legal advice, no executable rule, no compliance conclusion or government submission. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e5","e6"],"note":"Brugel decision 259 of 21 February 2024, arts. 2-3: the regulation replaces all earlier versions from 1 April 2024."},"applicationUntil":{"status":"UNKNOWN","note":"No end date is stated in the coordinated text at 1 April 2026."},"verifiedOn":"2026-12-23"},"relationships":[{"type":"DEPENDS_ON","target":"lk-3564fd64-75b1-475a-93a3-6018870a2914","evidenceIds":["e4"],"note":"Applies to a suspension of access decided under § 1."}],"lifecycle":{"state":"ACTIVE","reason":"New record for issue #630; the older record on the 2018 regulation describes repealed law."}}
```

## lk-94d8a8fa-22be-439f-99d1-666411ab366c

- inputSha256: `cf6623e8f74f4973814c1c1fddd7c36c998f2de627f7e1e053491991b103e6dd`
- dependencyDigests: `{"lk-3564fd64-75b1-475a-93a3-6018870a2914": "626b6ba20e6aa3957a586d67e8da533eb03fdeea03b84cebf0dc8652d6869f20"}`
- passages: brugel-electricity-technical-regulation-2026-nl/p-0ee74868837fda991d3f1c80 (context), brugel-electricity-technical-regulation-2026-nl/p-0b3f448c48805de03f0e45d5 (cited), brugel-electricity-technical-regulation-2026-nl/p-f428d6e384cf5264dbc48680 (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-ac28e485b553b6978a2f544a (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-bbf026c99493ccca4e4f592d (cited), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-cfe583f39da86aa4e6c7f8b8 (context), brugel-electricity-technical-regulation-2026-nl/p-6d09216cc22d4464ae87c9ec (context), brugel-electricity-technical-regulation-2026-nl/p-80c633dee1a7ecf29befe8e8 (cited), brugel-electricity-technical-regulation-2026-nl/p-86c4344940f90e0ee1569bc0 (context), brugel-decision-259-2024-electricity-technical-regulation/p-2a1a123a1f9b4e10779e453d (context), brugel-decision-259-2024-electricity-technical-regulation/p-17d2836c3b9426565496717f (cited), brugel-decision-259-2024-electricity-technical-regulation/p-1b89c597002ad74e646eaa96 (cited), brugel-decision-259-2024-electricity-technical-regulation/p-3e44f42e476d713c1dc3057e (context), brugel-electricity-technical-regulation-2026-nl/p-74913edd4f1b085fd443c19c (cited), brugel-electricity-technical-regulation-2026-nl/p-ce68fe99c0db777e5041c3d9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-94d8a8fa-22be-439f-99d1-666411ab366c","kind":"obligation","title":"Brussels electricity distribution technical regulation (approved by Brugel decision 259, in force since 1 April 2024; coordinated text at 1 April 2026) art. 4.34, § 5: if the distribution network operator gets no access to the network user's installations on the announced date of suspension, it takes the measures needed to interrupt the electricity supply","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-0b3f448c48805de03f0e45d5","quote":"§5. Als de distributienetbeheerder geen toegang krijgt tot de installaties van de distributienetgebruiker op\nde vermelde datum van opschorting van de toegang als gevolg van de in §1 opgesomde situaties, neemt de\ndistributienetbeheerder de nodige maatregelen om de elektriciteitslevering te onderbreken."},{"id":"e2","sourceId":"brussels-electricity-technical-regulation-coordinated-2026-04-01","passageId":"p-bbf026c99493ccca4e4f592d","quote":"§5. Si le gestionnaire du réseau de distribution n'obtient pas l’accès aux installations de l’utilisateur du réseau\nde distribution à la date indiquée de suspension de l’accès résultant des situations reprises au §1er, le\ngestionnaire du réseau de distribution prend les mesures nécessaires pour interrompre l’alimentation en\nélectricité."},{"id":"e3","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-80c633dee1a7ecf29befe8e8","quote":"Art. 4.34. §1. De distributienetbeheerder mag, op eigen initiatief of op vraag van de\ntoegangsgerechtigde, de toegang van de distributienetgebruiker tot het distributienet tot het distributienet\nin de volgende gevallen geheel of gedeeltelijk opschorten:\n1° krachtens het toegangscontract;\n2° in noodsituaties;\n3° indien de veiligheid, betrouwbaarheid, efficiëntie van het distributienet of de veiligheid van\npersonen of goederen in gevaar zijn, onder meer doordat de werken zoals beoogd in Art. 1.39, Art.\n1.46, Art. 3.90 en Art. 3.92 niet binnen de toegedeelde termijn uitgevoerd werden;\n4° wanneer het vermogen dat werkelijk door een op hoogspanning aangesloten\ndistributienetgebruiker afgenomen of geïnjecteerd wordt, het aansluitingsvermogen bij herhaling\nmet meer dan 10% overschrijdt. Indien het schijnbaar vermogen niet wordt gemeten, wordt\nrekening gehouden met een vermogensfactor (cos phi) van 0,9;\n5° onverminderd de toepasselijke ordonnanties, wanneer een distributienetgebruiker of diens\ntoegangsgerechtigde, na ingebrekestelling waarin een redelijke regularisatietermijn vastgelegd\nwordt, zijn financiële verplichtingen tegenover de distributienetbeheerder niet nakomt;\n6° onverminderd de toepasselijke ordonnanties, wanneer de distributienetbeheerder een manipulatie\nof aantasting van de integriteit van de meetinrichting of aansluitapparatuur vaststelt;\n7° wanneer de distributienetgebruiker nalaat een leveringscontract terugkoopcontract voor\nelektriciteit af te sluiten met een toegangsgerechtigde en/of dergelijk contract voor te leggen. De\ndistributienetbeheerder vraagt de distributienetgebruiker eerst om zijn toestand te regulariseren;"},{"id":"e4","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-17d2836c3b9426565496717f","quote":"Article 2 : D’abroger toutes les précédentes versions des règlements techniques et de les\nremplacer par celui-ci dès son entrée en vigueur ;"},{"id":"e5","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-1b89c597002ad74e646eaa96","quote":"Article 3 : Que le règlement technique entre en vigueur le 1er avril 2024 ;"},{"id":"e6","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-74913edd4f1b085fd443c19c","quote":"Gecoördineerde versie bijgewerkt op 1 april 2026\nDe oorspronkelijke versie is het Technisch reglement voor het beheer van het distributienet voor elektriciteit in het\nBrussels Hoofdstedelijk Gewest en de toegang ertoe, opgesteld op basis van artikel 9ter, eerste lid, van de\nordonnantie van 19 juli 2001 betreffende de organisatie van de elektriciteitsmarkt in het Brussels Hoofdstedelijk\nGewest, goedgekeurd door BRUGEL (beslissing nr. 259 van 21 februari 2024, Belgisch Staatsblad, 18 maart 2024).\nDe wijzigingen aan het technisch reglement aangebracht door beslissing nr. 305 van BRUGEL van 18 december 2024\nstaan tussen vierkante haken [xxx].\nDe wijzigingen aan het technisch reglement aangebracht door beslissing nr. 380 van BRUGEL van 26 februari 2026\nstaan tussen dubbele haken [[xxx]]."}],"actor":{"text":"The distribution network operator.","evidenceIds":["e1","e2"]},"action":{"text":"Take the measures needed to interrupt the electricity supply.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Access is to be suspended because of a situation listed in § 1.","evidenceIds":["e1","e3"]},{"text":"The operator gets no access to the user's installations on the indicated date.","evidenceIds":["e1","e2"]}],"timing":[{"text":"In force since 1 April 2024. The coordinated text at 1 April 2026 marks no change to this provision.","evidenceIds":["e4","e5","e6"]}],"limitations":["Text basis: the coordinated versions updated to 1 April 2026, Dutch from Brugel and French from Sibelga. They are coordinations, not the Gazette text. They mark changes by Brugel decisions 305 (2024) and 380 (2026) with brackets; no bracket stands in the quoted provision. The Gazette of 18 March 2024 (archived PDF, pages 32521-32522 in Dutch and 32696-32697 in French) has no usable text layer; its page images were read by eye by the author and show the same rule. The binding text cannot be quoted by the index.","The Ordinance of 19 July 2001 on the Brussels electricity market is not archived. Its definitions apply to the regulation (art. 1.2, § 1) and it may contain stricter or protective rules; their effect on this rule is UNKNOWN.","The paragraph does not say which measures are meant and gives no right of entry. The definition of closing the meter (art. 1.2, § 2, 53°) mentions closing on the public road if the meter cannot be reached.","The 2018 rule (art. 173, record lk-0f34bbf3-aa94-463e-917d-c49eef4ef87d) was repealed from 1 April 2024.","Research record only: not legal advice, no executable rule, no compliance conclusion or government submission. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e4","e5"],"note":"Brugel decision 259 of 21 February 2024, arts. 2-3: the regulation replaces all earlier versions from 1 April 2024."},"applicationUntil":{"status":"UNKNOWN","note":"No end date is stated in the coordinated text at 1 April 2026."},"verifiedOn":"2026-12-23"},"relationships":[{"type":"DEPENDS_ON","target":"lk-3564fd64-75b1-475a-93a3-6018870a2914","evidenceIds":["e3"],"note":"Applies to a suspension of access decided under § 1."}],"lifecycle":{"state":"ACTIVE","reason":"New record for issue #630; the older record on the 2018 regulation describes repealed law."}}
```

## lk-fc8af4ae-b255-4384-8948-d8b79eb05c2e

- inputSha256: `0d65477220583c12f83307bc0c22663062044b8a41c954611faa8f585100dfdb`
- dependencyDigests: `{"lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e": "616dfc11e9b117838488e5f200100d6b3c8555ababf80bdf09e3f13f345cca61"}`
- passages: brugel-electricity-technical-regulation-2026-nl/p-12b10edbf746057a4d6472de (context), brugel-electricity-technical-regulation-2026-nl/p-2db110df700d325e4fb1baaf (cited), brugel-electricity-technical-regulation-2026-nl/p-e49169490103edbd451ff00a (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-0741f46429f672dda1663974 (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-5079bb0cadb4fd9f822eac65 (cited), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-7f6f6ba9b9b29fb7c3116ff7 (context), brugel-electricity-technical-regulation-2026-nl/p-88ad5877b60ec0e4e03e1d0a (context), brugel-electricity-technical-regulation-2026-nl/p-a0f3233b674a809c4c41f155 (cited), brugel-electricity-technical-regulation-2026-nl/p-711ea36c389ce865cadbaf02 (context), brugel-decision-259-2024-electricity-technical-regulation/p-2a1a123a1f9b4e10779e453d (context), brugel-decision-259-2024-electricity-technical-regulation/p-17d2836c3b9426565496717f (cited), brugel-decision-259-2024-electricity-technical-regulation/p-1b89c597002ad74e646eaa96 (cited), brugel-decision-259-2024-electricity-technical-regulation/p-3e44f42e476d713c1dc3057e (context), brugel-electricity-technical-regulation-2026-nl/p-74913edd4f1b085fd443c19c (cited), brugel-electricity-technical-regulation-2026-nl/p-ce68fe99c0db777e5041c3d9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fc8af4ae-b255-4384-8948-d8b79eb05c2e","kind":"obligation","title":"Brussels electricity distribution technical regulation (approved by Brugel decision 259, in force since 1 April 2024; coordinated text at 1 April 2026) art. 3.21, second and third paragraphs: the cabinet is installed in consultation with the network user on private land if it can stand one metre from the boundary with the public domain and at most four metres from the branch cable; if that is technically impossible it is installed on public land; the cabinet is part of the connection","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-2db110df700d325e4fb1baaf","quote":"De in alinea 1 bedoelde kast wordt in overleg met de netgebruiker op privéterrein geïnstalleerd voor zover\nde kast op een meter afstand van het openbare terrein en op maximaal vier meter van de aftakkingskabel\nkan worden geïnstalleerd. Als de in alinea 1 bedoelde kast op privéterrein technisch gezien niet kan worden\ngeïnstalleerd, wordt ze op openbaar terrein geïnstalleerd."},{"id":"e2","sourceId":"brussels-electricity-technical-regulation-coordinated-2026-04-01","passageId":"p-5079bb0cadb4fd9f822eac65","quote":"L’armoire visée à l’alinéa 1er est installée, en concertation avec l’utilisateur du réseau, en domaine privé pour\nautant que l’armoire puisse être installée à un mètre de la séparation avec le domaine public et à maximum\nquatre mètres du câble de branchement. Si l’armoire visée à l’alinéa 1er en domaine privé ne peut pas\ntechniquement être installée, elle est installée en domaine public."},{"id":"e3","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-2db110df700d325e4fb1baaf","quote":"De in alinea 1 bedoelde kast maakt deel uit van de aansluiting."},{"id":"e4","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-2db110df700d325e4fb1baaf","quote":"Art. 3.21. De aftakkingskabels op een privéterrein mag niet langer dan tien meter zijn. Als dit het geval\nis, zijn er twee oplossingen:\n- de meter(s) worden aan de straatkant geïnstalleerd in een speciale kast ;\n- de meter(s) worden in het gebouw geplaatst. In dit geval, installeert de distributienetbeheerder een\nkast met zekeringen voor de bescherming van de aftakking."},{"id":"e5","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-a0f3233b674a809c4c41f155","quote":"74°) Aansluiting: uit de aftakking en de meetinrichtingen bestaand geheel van uitrustingen dat de\ninstallaties van de distributienetgebruiker met het distributienet verbindt;"},{"id":"e6","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-17d2836c3b9426565496717f","quote":"Article 2 : D’abroger toutes les précédentes versions des règlements techniques et de les\nremplacer par celui-ci dès son entrée en vigueur ;"},{"id":"e7","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-1b89c597002ad74e646eaa96","quote":"Article 3 : Que le règlement technique entre en vigueur le 1er avril 2024 ;"},{"id":"e8","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-74913edd4f1b085fd443c19c","quote":"Gecoördineerde versie bijgewerkt op 1 april 2026\nDe oorspronkelijke versie is het Technisch reglement voor het beheer van het distributienet voor elektriciteit in het\nBrussels Hoofdstedelijk Gewest en de toegang ertoe, opgesteld op basis van artikel 9ter, eerste lid, van de\nordonnantie van 19 juli 2001 betreffende de organisatie van de elektriciteitsmarkt in het Brussels Hoofdstedelijk\nGewest, goedgekeurd door BRUGEL (beslissing nr. 259 van 21 februari 2024, Belgisch Staatsblad, 18 maart 2024).\nDe wijzigingen aan het technisch reglement aangebracht door beslissing nr. 305 van BRUGEL van 18 december 2024\nstaan tussen vierkante haken [xxx].\nDe wijzigingen aan het technisch reglement aangebracht door beslissing nr. 380 van BRUGEL van 26 februari 2026\nstaan tussen dubbele haken [[xxx]]."}],"actor":{"text":"The text is in the passive voice; the distribution network operator installs the fuse cabinet (first paragraph). The network user is consulted.","evidenceIds":["e1","e2","e4"]},"action":{"text":"Install the cabinet, in consultation with the network user, on private land at the stated distances, or on public land where private land is technically impossible. The cabinet is part of the connection.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The branch cable on private land is longer than ten metres, so that a cabinet is needed.","evidenceIds":["e4"]},{"text":"Connection means the whole of the branch and the metering equipment linking the user's installations to the distribution network (art. 1.2, § 2, 74°).","evidenceIds":["e5"]}],"exceptions":[{"text":"Where the cabinet cannot technically be installed on private land, it is installed on public land.","evidenceIds":["e1","e2"]}],"timing":[{"text":"In force since 1 April 2024. The coordinated text at 1 April 2026 marks no change to this provision.","evidenceIds":["e6","e7","e8"]}],"quantities":[{"text":"One metre from the boundary with the public domain; at most four metres from the branch cable.","evidenceIds":["e1","e2"]}],"limitations":["Text basis: the coordinated versions updated to 1 April 2026, Dutch from Brugel and French from Sibelga. They are coordinations, not the Gazette text. They mark changes by Brugel decisions 305 (2024) and 380 (2026) with brackets; no bracket stands in the quoted provision. The Gazette of 18 March 2024 (archived PDF, pages 32485 in Dutch and 32660 in French) has no usable text layer; its page images were read by eye by the author and show the same rule. The binding text cannot be quoted by the index.","The Ordinance of 19 July 2001 on the Brussels electricity market is not archived. Its definitions apply to the regulation (art. 1.2, § 1) and it may contain stricter or protective rules; their effect on this rule is UNKNOWN.","The text speaks of the cabinet \"referred to in the first paragraph\", but that paragraph names two: the cabinet with the meters at the street front and the fuse cabinet of the network operator. Whether one or both are meant is UNKNOWN.","Any permit needed to place a cabinet on public land is not dealt with in this article and was not researched.","The 2018 rule (art. 81bis, record lk-34e5b890-8383-4df1-a88d-968e0ec3910f) used 25 metres and put the cost on the network operator; it no longer applies.","Research record only: not legal advice, no executable rule, no compliance conclusion or government submission. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e6","e7"],"note":"Brugel decision 259 of 21 February 2024, arts. 2-3: the regulation replaces all earlier versions from 1 April 2024."},"applicationUntil":{"status":"UNKNOWN","note":"No end date is stated in the coordinated text at 1 April 2026."},"verifiedOn":"2026-12-23"},"relationships":[{"type":"DEPENDS_ON","target":"lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e","evidenceIds":["e4"],"note":"The cabinet is needed only where the ten-metre limit of the first paragraph is exceeded."}],"lifecycle":{"state":"ACTIVE","reason":"New record for issue #630; the older record on the 2018 regulation describes repealed law."}}
```

## lk-fd571624-b450-4939-9b82-6c8aed44d77b

- inputSha256: `08aa7f6d776c3992cb55814886e4a9b4d90ccbf80b8d13d4b574a37e3ab967d6`
- dependencyDigests: `{"lk-3564fd64-75b1-475a-93a3-6018870a2914": "626b6ba20e6aa3957a586d67e8da533eb03fdeea03b84cebf0dc8652d6869f20"}`
- passages: brugel-electricity-technical-regulation-2026-nl/p-2fb4899c868f6f723f0ec967 (context), brugel-electricity-technical-regulation-2026-nl/p-8449faa37da8f4b1bfd87fb1 (cited), brugel-electricity-technical-regulation-2026-nl/p-0ee74868837fda991d3f1c80 (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-a1cd1869105c230f328b28dd (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-9b67d9dca12ccd6c16614325 (cited), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-ac28e485b553b6978a2f544a (context), brugel-electricity-technical-regulation-2026-nl/p-6d09216cc22d4464ae87c9ec (context), brugel-electricity-technical-regulation-2026-nl/p-80c633dee1a7ecf29befe8e8 (cited), brugel-electricity-technical-regulation-2026-nl/p-86c4344940f90e0ee1569bc0 (context), brugel-decision-259-2024-electricity-technical-regulation/p-2a1a123a1f9b4e10779e453d (context), brugel-decision-259-2024-electricity-technical-regulation/p-17d2836c3b9426565496717f (cited), brugel-decision-259-2024-electricity-technical-regulation/p-1b89c597002ad74e646eaa96 (cited), brugel-decision-259-2024-electricity-technical-regulation/p-3e44f42e476d713c1dc3057e (context), brugel-electricity-technical-regulation-2026-nl/p-74913edd4f1b085fd443c19c (cited), brugel-electricity-technical-regulation-2026-nl/p-ce68fe99c0db777e5041c3d9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fd571624-b450-4939-9b82-6c8aed44d77b","kind":"reference","title":"Brussels electricity distribution technical regulation (approved by Brugel decision 259, in force since 1 April 2024; coordinated text at 1 April 2026) art. 4.34, § 3: every suspension of access under § 1 takes the form of temporarily putting the access point concerned out of service, which may be done remotely in accordance with art. 26decies of the Ordinance","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-8449faa37da8f4b1bfd87fb1","quote":"§3. Elke opschorting van toegang zoals bedoeld in §1 gaat gepaard met het tijdelijk buiten dienst stellen van\nhet betrokken toegangspunt. Deze buitendienststelling kan op afstand worden uitgevoerd in\novereenstemming met artikel 26decies van de Ordonnantie."},{"id":"e2","sourceId":"brussels-electricity-technical-regulation-coordinated-2026-04-01","passageId":"p-9b67d9dca12ccd6c16614325","quote":"§3. Toute suspension d'accès visée au §1er se traduit par la mise hors service temporaire du point d'accès\nconcerné. Cette mise hors service peut être faite à distance conformément à l’article 26decies de\nl’ordonnance."},{"id":"e3","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-80c633dee1a7ecf29befe8e8","quote":"Art. 4.34. §1. De distributienetbeheerder mag, op eigen initiatief of op vraag van de\ntoegangsgerechtigde, de toegang van de distributienetgebruiker tot het distributienet tot het distributienet\nin de volgende gevallen geheel of gedeeltelijk opschorten:\n1° krachtens het toegangscontract;\n2° in noodsituaties;\n3° indien de veiligheid, betrouwbaarheid, efficiëntie van het distributienet of de veiligheid van\npersonen of goederen in gevaar zijn, onder meer doordat de werken zoals beoogd in Art. 1.39, Art.\n1.46, Art. 3.90 en Art. 3.92 niet binnen de toegedeelde termijn uitgevoerd werden;\n4° wanneer het vermogen dat werkelijk door een op hoogspanning aangesloten\ndistributienetgebruiker afgenomen of geïnjecteerd wordt, het aansluitingsvermogen bij herhaling\nmet meer dan 10% overschrijdt. Indien het schijnbaar vermogen niet wordt gemeten, wordt\nrekening gehouden met een vermogensfactor (cos phi) van 0,9;\n5° onverminderd de toepasselijke ordonnanties, wanneer een distributienetgebruiker of diens\ntoegangsgerechtigde, na ingebrekestelling waarin een redelijke regularisatietermijn vastgelegd\nwordt, zijn financiële verplichtingen tegenover de distributienetbeheerder niet nakomt;\n6° onverminderd de toepasselijke ordonnanties, wanneer de distributienetbeheerder een manipulatie\nof aantasting van de integriteit van de meetinrichting of aansluitapparatuur vaststelt;\n7° wanneer de distributienetgebruiker nalaat een leveringscontract terugkoopcontract voor\nelektriciteit af te sluiten met een toegangsgerechtigde en/of dergelijk contract voor te leggen. De\ndistributienetbeheerder vraagt de distributienetgebruiker eerst om zijn toestand te regulariseren;"},{"id":"e4","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-17d2836c3b9426565496717f","quote":"Article 2 : D’abroger toutes les précédentes versions des règlements techniques et de les\nremplacer par celui-ci dès son entrée en vigueur ;"},{"id":"e5","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-1b89c597002ad74e646eaa96","quote":"Article 3 : Que le règlement technique entre en vigueur le 1er avril 2024 ;"},{"id":"e6","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-74913edd4f1b085fd443c19c","quote":"Gecoördineerde versie bijgewerkt op 1 april 2026\nDe oorspronkelijke versie is het Technisch reglement voor het beheer van het distributienet voor elektriciteit in het\nBrussels Hoofdstedelijk Gewest en de toegang ertoe, opgesteld op basis van artikel 9ter, eerste lid, van de\nordonnantie van 19 juli 2001 betreffende de organisatie van de elektriciteitsmarkt in het Brussels Hoofdstedelijk\nGewest, goedgekeurd door BRUGEL (beslissing nr. 259 van 21 februari 2024, Belgisch Staatsblad, 18 maart 2024).\nDe wijzigingen aan het technisch reglement aangebracht door beslissing nr. 305 van BRUGEL van 18 december 2024\nstaan tussen vierkante haken [xxx].\nDe wijzigingen aan het technisch reglement aangebracht door beslissing nr. 380 van BRUGEL van 26 februari 2026\nstaan tussen dubbele haken [[xxx]]."}],"actor":{"text":"The distribution network operator carries out the suspension.","evidenceIds":["e1","e2","e3"]},"action":{"text":"The access point concerned is temporarily put out of service; this may be done remotely.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Access is suspended under § 1.","evidenceIds":["e3","e1"]},{"text":"Remote action must be in accordance with art. 26decies of the Ordinance.","evidenceIds":["e1","e2"]}],"timing":[{"text":"In force since 1 April 2024. The coordinated text at 1 April 2026 marks no change to this provision.","evidenceIds":["e4","e5","e6"]}],"limitations":["Text basis: the coordinated versions updated to 1 April 2026, Dutch from Brugel and French from Sibelga. They are coordinations, not the Gazette text. They mark changes by Brugel decisions 305 (2024) and 380 (2026) with brackets; no bracket stands in the quoted provision. The Gazette of 18 March 2024 (archived PDF, pages 32521-32522 in Dutch and 32696-32697 in French) has no usable text layer; its page images were read by eye by the author and show the same rule. The binding text cannot be quoted by the index.","The Ordinance of 19 July 2001 on the Brussels electricity market is not archived. Its definitions apply to the regulation (art. 1.2, § 1) and it may contain stricter or protective rules; their effect on this rule is UNKNOWN.","The content of art. 26decies of the Ordinance is UNKNOWN here, so the conditions for remote action are not stated.","Where an access point has several service points, art. 4.35 says how far the suspension reaches; it is not recorded here.","The 2018 rule (art. 173, record lk-0f34bbf3-aa94-463e-917d-c49eef4ef87d) was repealed from 1 April 2024.","Research record only: not legal advice, no executable rule, no compliance conclusion or government submission. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e4","e5"],"note":"Brugel decision 259 of 21 February 2024, arts. 2-3: the regulation replaces all earlier versions from 1 April 2024."},"applicationUntil":{"status":"UNKNOWN","note":"No end date is stated in the coordinated text at 1 April 2026."},"verifiedOn":"2026-12-23"},"relationships":[{"type":"DEPENDS_ON","target":"lk-3564fd64-75b1-475a-93a3-6018870a2914","evidenceIds":["e3"],"note":"Applies to a suspension of access decided under § 1."}],"lifecycle":{"state":"ACTIVE","reason":"New record for issue #630; the older record on the 2018 regulation describes repealed law."}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-air-climate-energy-code-2013 p-9548939a016bd318fac66902 (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8, lk-478cb13e-325a-4d0c-8934-898d5b272530)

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

### brussels-air-climate-energy-code-2013 p-9c63b938fd01460c91772054 (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8, lk-478cb13e-325a-4d0c-8934-898d5b272530)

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

### brussels-air-climate-energy-code-2013 p-96c25bc039f1a61bd5adcbd2 (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8, lk-478cb13e-325a-4d0c-8934-898d5b272530)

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

### brussels-air-climate-energy-code-2013 p-5312be34b6f182cdafe1106a (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8, lk-478cb13e-325a-4d0c-8934-898d5b272530)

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

### brussels-air-climate-energy-code-2013 p-5ec4ac65c5f1e8d077a3f5cf (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8, lk-478cb13e-325a-4d0c-8934-898d5b272530)

```text
2° in het bijzondere geval van een ingesloten terrein geldt de regeling van het terrein dat dit ingesloten terrein de voornaamste voetgangerstoegang verschaft tot de openbare weg;
3° de afstanden worden berekend vanaf de as van de weg die het dichtst ligt bij elke toegang tot een spoorweghalte of -station, tot een metro-, premetro- of tramstation zoals bedoeld in § 2 en § 3;
§ 6. In het geval van gebouwen met meerdere ingangen die uitgeven op verschillende wegen, wordt de regeling van de meest restrictieve zone toegepast.
§ 7. De Regering maakt en publiceert om de twee jaar een kaart die door het Ministerie van het Brussels Hoofdstedelijk Gewest wordt bijgewerkt.
```

### brussels-air-climate-energy-code-2013 p-e429e9799c94a226938d932b (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8, lk-478cb13e-325a-4d0c-8934-898d5b272530)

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

### brussels-air-climate-energy-code-2013 p-97c4c86e8bb8712b1f6f278e (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8, lk-478cb13e-325a-4d0c-8934-898d5b272530)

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

### brussels-air-climate-energy-code-2013 p-8230b467ff4b6eb6a6b4466e (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8, lk-478cb13e-325a-4d0c-8934-898d5b272530)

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

### brussels-air-climate-energy-code-2013 p-cc6b6b5e6ab53b9cbd7c32c8 (cited by lk-0bbbee60-3d35-464b-b883-64106c39d2f8, lk-478cb13e-325a-4d0c-8934-898d5b272530)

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

### brussels-air-climate-energy-code-2013 p-21e0361630066555ee7d9d86 (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8, lk-478cb13e-325a-4d0c-8934-898d5b272530)

```text
Art. 4.5.1. § 1. De Regering kan de bepalingen coördineren van onderhavig Wetboek met de bepalingen die ze uitdrukkelijk of impliciet zouden hebben gewijzigd.
§ 2. Daartoe kan zij :
1° de volgorde, de nummering en, meer in het algemeen, de voorstelling van de te coördineren bepalingen wijzigen;
2° de verwijzingen opgenomen in de te coördineren bepalingen wijzigen teneinde ze overeen te laten stemmen met de nieuwe nummering;
3° de redactie van de te coördineren bepalingen wijzigen ten einde de overeenstemming ervan te verzekeren en de terminologie ervan eenvormig te maken zonder dat afbreuk kan worden gedaan aan de beginselen ingeschreven in deze bepalingen;
4° de voorstelling aanpassen van de verwijzingen naar de bepalingen opgenomen in de coördinatie door andere bepalingen die er niet in opgenomen zijn.
```

### brussels-air-climate-energy-code-2013 p-4c6b368c2336eddcb6e1385f (context by lk-0bbbee60-3d35-464b-b883-64106c39d2f8, lk-478cb13e-325a-4d0c-8934-898d5b272530)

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

### brugel-electricity-technical-regulation-2026-nl p-86c4344940f90e0ee1569bc0 (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-3564fd64-75b1-475a-93a3-6018870a2914, lk-79ef2d3c-b5ac-4f94-b794-1dd29f028f18, lk-94d8a8fa-22be-439f-99d1-666411ab366c, lk-fd571624-b450-4939-9b82-6c8aed44d77b)

```text
8° in de gevallen voorzien in het technisch reglement
9° wanneer er niet langer een primaire toegangsgerechtigde is;
10° wanneer een prosumer geen bidirectionele of slimme meter heeft;
11° wanneer een distributienetgebruiker stroom injecteert zonder contract voor de terugkoop van
elektriciteit.
De toegang wordt enkel opgeschort gedurende de tijd die strikt nodig is om de toestanden zoals vermeld in
alinea 1 te regulariseren.
```

### brugel-electricity-technical-regulation-2026-nl p-2fb4899c868f6f723f0ec967 (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-3564fd64-75b1-475a-93a3-6018870a2914, lk-fd571624-b450-4939-9b82-6c8aed44d77b)

```text
§2. De distributienetbeheerder motiveert zijn beslissing zo spoedig mogelijk aan de betrokken
distributienetgebruiker. Als er wijzigingen aan de installaties of de aansluiting van de distributienetgebruiker
nodig zijn om de toegang tot het net te herstellen, brengt de distributienetbeheerder de
distributienetgebruiker hiervan op de hoogte.
```

### brugel-electricity-technical-regulation-2026-nl p-8449faa37da8f4b1bfd87fb1 (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-79ef2d3c-b5ac-4f94-b794-1dd29f028f18, lk-fd571624-b450-4939-9b82-6c8aed44d77b)

```text
§3. Elke opschorting van toegang zoals bedoeld in §1 gaat gepaard met het tijdelijk buiten dienst stellen van
het betrokken toegangspunt. Deze buitendienststelling kan op afstand worden uitgevoerd in
overeenstemming met artikel 26decies van de Ordonnantie.
```

### brussels-electricity-technical-regulation-coordinated-2026-04-01 p-d6d3a898991e3b8db5afc8d3 (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
L’accès n’est suspendu que durant le temps strictement nécessaire à la régularisation des situations visées
à l’alinéa 1er.
117
```

### brussels-electricity-technical-regulation-coordinated-2026-04-01 p-a1cd1869105c230f328b28dd (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-fd571624-b450-4939-9b82-6c8aed44d77b)

```text
§2. Le gestionnaire du réseau de distribution justifie, dans les plus brefs délais, sa décision à l’utilisateur du
réseau de distribution concerné. Si des modifications sur les installations de l’utilisateur du réseau de
distribution ou sur son raccordement sont nécessaires afin de rétablir l’accès au réseau, le gestionnaire du
réseau de distribution en informe l’utilisateur du réseau de distribution.
```

### brussels-electricity-technical-regulation-coordinated-2026-04-01 p-9b67d9dca12ccd6c16614325 (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-79ef2d3c-b5ac-4f94-b794-1dd29f028f18, lk-fd571624-b450-4939-9b82-6c8aed44d77b)

```text
§3. Toute suspension d'accès visée au §1er se traduit par la mise hors service temporaire du point d'accès
concerné. Cette mise hors service peut être faite à distance conformément à l’article 26decies de
l’ordonnance.
```

### brugel-electricity-technical-regulation-2026-nl p-6d09216cc22d4464ae87c9ec (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-3564fd64-75b1-475a-93a3-6018870a2914, lk-79ef2d3c-b5ac-4f94-b794-1dd29f028f18, lk-94d8a8fa-22be-439f-99d1-666411ab366c, lk-fd571624-b450-4939-9b82-6c8aed44d77b)

```text
§2. Bij ongeplande onderbrekingen van de toegang op hoogspanning stelt de distributienetbeheerder de
primaire distributienetgebruiker alsook de toegangsgerechtigden die op eigen verzoek zijn ingeschreven op
de kennisgevingslijst van de distributienetbeheerder zo snel mogelijk in kennis van de aard en van de
vermoedelijke duur ervan.
113
Voor de distributienetgebruikers aangesloten op laagspanning geeft de distributienetbeheerder op hun
vraag of op vraag van hun toegangsgerechtigde(n) binnen tien dagen na ontvangst van de vraag nadere uitleg
over de oorsprong van de ongeplande onderbrekingen. Desgevallend informeert de distributienetbeheerder
de aanvrager over de mogelijkheid van schadevergoeding.
Afdeling 3.3. Opschorting van de toegang
```

### brugel-electricity-technical-regulation-2026-nl p-80c633dee1a7ecf29befe8e8 (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-3564fd64-75b1-475a-93a3-6018870a2914, lk-79ef2d3c-b5ac-4f94-b794-1dd29f028f18, lk-94d8a8fa-22be-439f-99d1-666411ab366c, lk-fd571624-b450-4939-9b82-6c8aed44d77b)

```text
Art. 4.34. §1. De distributienetbeheerder mag, op eigen initiatief of op vraag van de
toegangsgerechtigde, de toegang van de distributienetgebruiker tot het distributienet tot het distributienet
in de volgende gevallen geheel of gedeeltelijk opschorten:
1° krachtens het toegangscontract;
2° in noodsituaties;
3° indien de veiligheid, betrouwbaarheid, efficiëntie van het distributienet of de veiligheid van
personen of goederen in gevaar zijn, onder meer doordat de werken zoals beoogd in Art. 1.39, Art.
1.46, Art. 3.90 en Art. 3.92 niet binnen de toegedeelde termijn uitgevoerd werden;
4° wanneer het vermogen dat werkelijk door een op hoogspanning aangesloten
distributienetgebruiker afgenomen of geïnjecteerd wordt, het aansluitingsvermogen bij herhaling
met meer dan 10% overschrijdt. Indien het schijnbaar vermogen niet wordt gemeten, wordt
rekening gehouden met een vermogensfactor (cos phi) van 0,9;
5° onverminderd de toepasselijke ordonnanties, wanneer een distributienetgebruiker of diens
toegangsgerechtigde, na ingebrekestelling waarin een redelijke regularisatietermijn vastgelegd
wordt, zijn financiële verplichtingen tegenover de distributienetbeheerder niet nakomt;
6° onverminderd de toepasselijke ordonnanties, wanneer de distributienetbeheerder een manipulatie
of aantasting van de integriteit van de meetinrichting of aansluitapparatuur vaststelt;
7° wanneer de distributienetgebruiker nalaat een leveringscontract terugkoopcontract voor
elektriciteit af te sluiten met een toegangsgerechtigde en/of dergelijk contract voor te leggen. De
distributienetbeheerder vraagt de distributienetgebruiker eerst om zijn toestand te regulariseren;
```

### brugel-decision-259-2024-electricity-technical-regulation p-2a1a123a1f9b4e10779e453d (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-3564fd64-75b1-475a-93a3-6018870a2914, lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e, lk-6edb38a2-4a41-4257-8752-e3d75a985c11, lk-79ef2d3c-b5ac-4f94-b794-1dd29f028f18, lk-94d8a8fa-22be-439f-99d1-666411ab366c, lk-fc8af4ae-b255-4384-8948-d8b79eb05c2e, lk-fd571624-b450-4939-9b82-6c8aed44d77b)

```text
Article 1 : D’approuver la proposition de SIBELGA de règlement technique pour la gestion de
réseau de distribution d’électricité et l'accès à celui-ci ;
```

### brugel-decision-259-2024-electricity-technical-regulation p-17d2836c3b9426565496717f (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-3564fd64-75b1-475a-93a3-6018870a2914, lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e, lk-6edb38a2-4a41-4257-8752-e3d75a985c11, lk-79ef2d3c-b5ac-4f94-b794-1dd29f028f18, lk-94d8a8fa-22be-439f-99d1-666411ab366c, lk-fc8af4ae-b255-4384-8948-d8b79eb05c2e, lk-fd571624-b450-4939-9b82-6c8aed44d77b)

```text
Article 2 : D’abroger toutes les précédentes versions des règlements techniques et de les
remplacer par celui-ci dès son entrée en vigueur ;
```

### brugel-decision-259-2024-electricity-technical-regulation p-1b89c597002ad74e646eaa96 (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-3564fd64-75b1-475a-93a3-6018870a2914, lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e, lk-6edb38a2-4a41-4257-8752-e3d75a985c11, lk-79ef2d3c-b5ac-4f94-b794-1dd29f028f18, lk-94d8a8fa-22be-439f-99d1-666411ab366c, lk-fc8af4ae-b255-4384-8948-d8b79eb05c2e, lk-fd571624-b450-4939-9b82-6c8aed44d77b)

```text
Article 3 : Que le règlement technique entre en vigueur le 1er avril 2024 ;
```

### brugel-decision-259-2024-electricity-technical-regulation p-3e44f42e476d713c1dc3057e (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-3564fd64-75b1-475a-93a3-6018870a2914, lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e, lk-6edb38a2-4a41-4257-8752-e3d75a985c11, lk-79ef2d3c-b5ac-4f94-b794-1dd29f028f18, lk-94d8a8fa-22be-439f-99d1-666411ab366c, lk-fc8af4ae-b255-4384-8948-d8b79eb05c2e, lk-fd571624-b450-4939-9b82-6c8aed44d77b)

```text
Article 4 : De publier la version approuvée du règlement technique sur son site ainsi qu’au
Moniteur belge.
* *
*
9/9 21/02/2024
```

### brugel-electricity-technical-regulation-2026-nl p-74913edd4f1b085fd443c19c (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-3564fd64-75b1-475a-93a3-6018870a2914, lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e, lk-6edb38a2-4a41-4257-8752-e3d75a985c11, lk-79ef2d3c-b5ac-4f94-b794-1dd29f028f18, lk-94d8a8fa-22be-439f-99d1-666411ab366c, lk-fc8af4ae-b255-4384-8948-d8b79eb05c2e, lk-fd571624-b450-4939-9b82-6c8aed44d77b)

```text
Technisch reglement voor het beheer van het
elektriciteitsdistributienet in het Brussels
Hoofdstedelijk Gewest en de toegang ertoe
Gecoördineerde versie bijgewerkt op 1 april 2026
De oorspronkelijke versie is het Technisch reglement voor het beheer van het distributienet voor elektriciteit in het
Brussels Hoofdstedelijk Gewest en de toegang ertoe, opgesteld op basis van artikel 9ter, eerste lid, van de
ordonnantie van 19 juli 2001 betreffende de organisatie van de elektriciteitsmarkt in het Brussels Hoofdstedelijk
Gewest, goedgekeurd door BRUGEL (beslissing nr. 259 van 21 februari 2024, Belgisch Staatsblad, 18 maart 2024).
De wijzigingen aan het technisch reglement aangebracht door beslissing nr. 305 van BRUGEL van 18 december 2024
staan tussen vierkante haken [xxx].
De wijzigingen aan het technisch reglement aangebracht door beslissing nr. 380 van BRUGEL van 26 februari 2026
staan tussen dubbele haken [[xxx]].
1
Inhoud
Titel I: Algemene bepalingen ............................................................................................................................ 6
Hoofdstuk 1. Algemene beginselen ............................................................................................................ 6
Afdeling 1. 1. Toepassingsgebied en definities ...................................................................................... 6
Afdeling 1. 2. Taken en verplichtingen van de distributienetbeheerder ............................................. 13
Hoofdstuk 2. Niet door een toegangsgerechtigde gefactureerde verbruikte elektriciteit ......................... 16
Afdeling 2.1. Niet-gemeten verbruik ...................................................................................................... 16
```

### brugel-electricity-technical-regulation-2026-nl p-ce68fe99c0db777e5041c3d9 (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-3564fd64-75b1-475a-93a3-6018870a2914, lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e, lk-6edb38a2-4a41-4257-8752-e3d75a985c11, lk-79ef2d3c-b5ac-4f94-b794-1dd29f028f18, lk-94d8a8fa-22be-439f-99d1-666411ab366c, lk-fc8af4ae-b255-4384-8948-d8b79eb05c2e, lk-fd571624-b450-4939-9b82-6c8aed44d77b)

```text
Afdeling 2.2. Verbruik zonder contract ................................................................................................... 19
Afdeling 2.3. Niet-gemeten verbruik zonder contractuele basis ............................................................ 22
Hoofdstuk 3. Uitwisseling van informatie en vertrouwelijkheid .............................................................. 22
Afdeling 3. 1. Uitwisseling van informatie ............................................................................................ 22
Afdeling 3. 2. Vertrouwelijkheid ........................................................................................................... 38
Afdeling 3. 3. Openbaarheid van informatie ........................................................................................ 39
Hoofdstuk 4. Toegankelijkheid van de installaties ................................................................................... 42
Afdeling 4. 1. Algemene voorschriften betreffende de veiligheid van personen en goederen ........... 42
Afdeling 4. 2. Toegankelijkheid van de installaties van de distributienetbeheerder ........................... 42
Afdeling 4. 3. Toegankelijkheid van de installaties van de distributienetgebruiker en bijzondere
voorwaarden betreffende de installaties die functioneel deel uitmaken van het distributienet of die een
niet te verwaarlozen invloed op dit net hebben .................................................................................... 44
Hoofdstuk 5. Tussenkomst van de distributienetbeheerder bij noodsituaties en gevallen van overmacht
45
Afdeling 5. 1. Definitie van een noodsituatie.......................................................................................... 45
Afdeling 5. 2. Overmacht ........................................................................................................................ 45
Afdeling 5.3. Tussenkomst van de distributienetbeheerder ............................................................... 46
Afdeling 5. 4. Opschorting van de verplichtingen ................................................................................ 47
Hoofdstuk 6. Ingraving van elektrische leidingen..................................................................................... 47
Hoofdstuk 7. De infrastructuren van het distributienet ........................................................................... 47
```

### brussels-electricity-technical-regulation-coordinated-2026-04-01 p-8a5049eb63f4a698abb91316 (context by lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
§2. En cas d’interruption non planifiée de l’accès en haute tension, le gestionnaire du réseau de distribution
informe le plus rapidement possible l’utilisateur du réseau de distribution primaire et les détenteurs d’accès
inscrits, à leur demande, sur la liste de notification du gestionnaire du réseau de distribution, de la nature et
de la durée supposée de cette interruption.
Pour ce qui concerne les utilisateurs du réseau de distribution raccordés en basse tension, le gestionnaire
du réseau de distribution donne, à leur demande ou à la demande de leur(s) détenteur(s) d’accès, une
explication sur l’origine des interruptions non planifiées dans les dix jours de la réception de la demande. Si
applicable, le gestionnaire du réseau de distribution informe le demandeur de la possibilité d’indemnisation.
Section 3.3. Suspensions de l’accès
```

### brussels-electricity-technical-regulation-coordinated-2026-04-01 p-8688991247104a5562272cc3 (cited by lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
Art. 4.34. §1er. Le gestionnaire du réseau de distribution peut, d’initiative ou à la demande du
détenteur d’accès, suspendre, en tout ou en partie, l’accès de l’utilisateur du réseau de distribution au
réseau de distribution dans les situations suivantes :
1° en vertu du contrat d’accès ;
2° en cas de situation d’urgence ;
3° si la sécurité, la fiabilité, l’efficacité du réseau de distribution ou la sécurité des personnes ou des
biens sont menacées, notamment du fait de l’inexécution des travaux visés à l’Art. 1.39, Art. 1.46,
```

### brussels-electricity-technical-regulation-coordinated-2026-04-01 p-0fa28c2cdbeb5b1f24cb8afb (cited by lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
Art. 3.90 et Art. 3.92, dans le délai imparti ;
4° lorsque la puissance réellement prélevée ou injectée par un utilisateur du réseau de distribution
raccordé en haute tension dépasse la puissance de raccordement de plus de 10% de manière
récurrente. Dans le cas où la puissance apparente n'est pas mesurée, il est tenu compte d'un facteur
de puissance (cos phi) de 0,9 ;
5° sans préjudice des ordonnances applicables, si un utilisateur du réseau de distribution ou son
détenteur d’accès, après mise en demeure fixant un délai raisonnable de régularisation, ne respecte
pas ses obligations financières vis-à-vis du gestionnaire du réseau de distribution ;
6° sans préjudice des ordonnances applicables, lorsque le gestionnaire du réseau de distribution
constate une manipulation ou une atteinte à l’intégrité de l’équipement de comptage ou d’un
équipement de raccordement ;
7° lorsque l’utilisateur du réseau de distribution reste en défaut de conclure et/ou de produire le
contrat de fourniture ou le contrat de rachat d’électricité qu’il doit conclure avec un détenteur
d’accès. Le gestionnaire du réseau de distribution invite, au préalable l’utilisateur du réseau de
distribution concerné à régulariser sa situation ;
8° dans les cas prévus dans le règlement technique;
9° lorsqu’il n'y a plus de détenteur d’accès primaire ;
10° lorsqu’un prosumer n’a pas de compteur bidirectionnel ou de compteur intelligent ;
11° lorsqu’un utilisateur du réseau de distribution injecte de l’électricité sans contrat de rachat
d’électricité.
```

### brugel-electricity-technical-regulation-2026-nl p-faf5f53dff6dd0ba5e301f01 (context by lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
24°) Toegangscontract: contract tussen de distributienetbeheerder en een toegangsgerechtigde dat
gesloten is overeenkomstig Titel IV en dat, onder meer, de bijzondere voorwaarden inzake toegang tot het
net bevat;
25°) Coördinatiecontract voor de inschakeling van de productie-eenheden: contract gesloten tussen de
transmissienetbeheerder en een evenwichtsverantwoordelijke voor een of meer injectiepunten, dat meer
bepaald de voorwaarden betreffende de coördinatie van de inschakeling van productie-eenheden bevat;
26°) Toegangscontract voor flexibiliteit: contract tussen de leverancier van flexibiliteitsdiensten en de
distributienetbeheerder in het kader van de levering van flexibiliteitsdiensten door gebruik te maken van de
flexibiliteit van distributienetgebruikers. Dit document bevat in het bijzonder de voorwaarden waaronder de
leverancier van flexibiliteitsdiensten de injectie of de afname van een of meer distributienetgebruikers kan
moduleren ten opzichte van het normale gebruik, afhankelijk van externe signalen;
27°) Aansluitingscontract: contract, overeenkomstig Titel III gesloten, tussen de distributienetbeheerder
en de eigenaar van een klantcabine of een privénetcabine en dat de wederzijdse rechten, plichten en
verantwoordelijkheden aangeeft, alsook de technische kenmerken en bijzondere overeenkomsten met
betrekking tot de betreffende aansluiting;
28°) Geplande onderbreking: door de distributienetbeheerder geplande onderbreking van de
stroomvoorziening om werken of schakelingen uit te voeren op het distributienet;
29°) Belastingscurve: reeks van datum en tijdstip voorziene gemiddelde waarden van het geïnjecteerd of
onttrokken actief of reactief vermogen over elementaire perioden;
30°) Samenwerkingsovereenkomst: overeenkomst tussen de distributienetbeheerder en de
```

### brugel-electricity-technical-regulation-2026-nl p-a8714923eeb7fe3e8235e738 (cited by lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
transmissienetbeheerder;
31°) Toegangsgerechtigde: leverancier die een toegangscontract gesloten heeft met de
distributienetbeheerder;
32°) Meetgegeven: in de zin van voorliggend Technisch Reglement, elk gegeven dat dient om het verbruik
en/of de injectie van elektriciteit over een bepaalde periode te meten, onder meer de opgenomen
meterstanden en de fysische gegevens van de meter (Master Data);
33°) Actieve energie: integraal van het actief vermogen gedurende een bepaalde tijdsperiode;
34°) Reactieve energie: integraal van het reactief vermogen gedurende een bepaalde tijdsperiode;
35°) Meetinrichting: door de distributienetbeheerder bij een eindafnemer geïnstalleerde apparatuur
inclusief de eventuele teleopnameapparatuur, die de energiestromen, en, desgevallend, het actieve
vermogen en het reactieve vermogen (inductief of capacitief) meet gedurende een welbepaalde
tijdseenheid die niet korter kan zijn dan de in Art. 1.4 bedoelde elementaire periode;
36°) Significante fout: fout in een meetgegeven groter dan de totale nauwkeurigheid van het geheel van
meetuitrustingen dat dit meetgegeven bepaalt, en die het industrieel proces of de facturering verbonden
met dit meetgegeven kan beïnvloeden;
37°) Frequentie: aantal cycli per seconde van de fundamentele component van de spanning. De
frequentie wordt uitgedrukt in Hertz (Hz);
38°) Gewestelijke transmissienetbeheerder: rechtspersoon die aangesteld is overeenkomstig artikel 3
van de Ordonnantie;
8
```

### brugel-electricity-technical-regulation-2026-nl p-72a017c01c58216be9f5afbe (context by lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
39°) Transmissienetbeheerder: rechtspersoon die aangesteld is overeenkomstig artikel 10 van de Wet
van 29 april 1999;
40°) Beheerder van een privénet: rechts- of natuurlijke persoon die instaat voor het beheer van een
privénet en die de eindafnemer is voor de hoeveelheid elektriciteit die hij voor eigen gebruik aankoopt;
41°) Hoogspanning (afgekort als 'HS'): spanningsniveau hoger dan 1 kilovolt (1 kV);
42°) Injectie: elektriciteitsstroom van een installatie van de distributienetgebruiker naar het
distributienet;
43°) Meetinstallatie met aftrektellingen: meetsysteem van de distributienetbeheerder bestaande uit een
geheel van meters dat het in een privénet mogelijk maakt om het eigen actief verbruik van de
privénetbeheerder te berekenen door meetwaarden met elkaar te combineren;
44°) Installatie van de distributienetgebruiker: installatie die stroomafwaarts van het aansluitingspunt op
het distributienet is aangesloten;
45°) Installatie die functioneel deel uitmaakt van het distributienet: installatie waarop een
distributienetgebruiker een eigendoms- of genotsrecht heeft, maar die dezelfde functionaliteit heeft als een
installatie van het distributienet; deze installatie wordt in het aansluitingscontract geïdentificeerd;
46°) Railstel: driefasig geheel van drie metalen rails of drie geleiders die voor elke fase van een driefasig
systeem afzonderlijk een gemeenschappelijk en identiek spanningspunt vormen en waarop de verschillende
installaties (instrumenten, lijnen, kabels) zijn aangesloten teneinde onderling verbonden te worden;
47°) Dag D: kalenderdag;
48°) Dag D-1: kalenderdag vóór dag D;
```

### brugel-electricity-technical-regulation-2026-nl p-dcaa4577edc5c3bf433edcbe (context by lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
Art. 1.38. De toepasselijke wettelijke en reglementaire bepalingen inzake de veiligheid van personen
en goederen, en in het bijzonder het ARAB, het AREI, de Codex betreffende het welzijn op het werk alsook
de normen NBN EN 50110-1 'Exploitatie van elektrische installaties' en NBN EN 50110-2 'Exploitatie van
elektrische installaties (nationale bijlagen)' zijn van toepassing op iedere persoon die op het distributienet
kan tussenkomen.
```

### brugel-electricity-technical-regulation-2026-nl p-e2743edb3471169a60331f4c (cited by lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
Art. 1.39. Wanneer de installaties van de distributienetgebruiker die functioneel deel uitmaken van
het distributienet of een significante invloed hebben, aangepast moeten worden met het oog op de
veiligheid of bedrijfszekerheid van het distributienet, mag de distributienetbeheerder deze
distributienetgebruiker in gebreke stellen om de vereiste aanpassingen door te voeren.
De ingebrekestelling wordt met redenen omkleed en gebeurt schriftelijk. Ze bevat een beschrijving van de
vereiste aanpassingen en de termijn om die uit te voeren.
Indien de aanpassingen niet binnen de in alinea 2 bedoelde termijn uitgevoerd worden, mag de
distributienetbeheerder de elektriciteitstoevoer opschorten na afloop van een nieuwe termijn die in een
tweede ingebrekestelling wordt vastgelegd.
Afdeling 4. 2. Toegankelijkheid van de installaties van de distributienetbeheerder
42
```

### brugel-electricity-technical-regulation-2026-nl p-a34926ce843b294d153fbda8 (context by lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
Art. 1.40. §1. De toegang tot elke installatie, tot elk roerend of onroerend goed waarvan de
distributienetbeheerder het eigendoms- of genotsrecht heeft, geschiedt te allen tijde overeenkomstig de
toegangsprocedures en de door de distributienetbeheerder opgestelde veiligheidsvoorschriften en met zijn
voorafgaande toestemming.
```

### brugel-electricity-technical-regulation-2026-nl p-424354d5b2bd8d950f06556c (context by lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
vanwege de werknemers (of groepen werknemers) of van enig ander sociaal conflict;
7° de onmogelijkheid om tussen te komen op het distributienet of de installaties die er functioneel deel
van uitmaken om reden van het feit dat de toegang onmogelijk is onder de voorwaarden zoals
beoogd in Art. 1.40, §4;
8° brand, explosie, sabotage, terroristische daden, daden van vandalisme, schade veroorzaakt door
criminele daden en bedreigingen van dezelfde aard;
9° al dan niet verklaarde staat van oorlog, oorlogsdreiging, invasie, gewapend conflict, blokkade,
revolutie, opstand;
10° een toestand die een gevaar betekent voor mensen;
11° enigerlei overheidsmaatregel, waaronder inzonderheid situaties waarin de bevoegde overheid de
hoogdringendheid inroept en de distributienetbeheerder of de distributienetgebruikers
uitzonderlijke en tijdelijke maatregelen oplegt teneinde de veilige en betrouwbare werking van alle
netten in stand te houden of te herstellen;
12° een epidemische noodtoestand afgekondigd door de Koning of de federale Minister van
Binnenlandse Zaken.
Afdeling 5.3. Tussenkomst van de distributienetbeheerder
```

### brugel-electricity-technical-regulation-2026-nl p-14ae60a0b577b62eb0310830 (cited by lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
Art. 1.46. Wanneer een noodsituatie ingeroepen wordt, heeft de distributienetbeheerder het recht
alle mogelijke acties te ondernemen die hij nodig acht om de continuïteit van de toelevering, de veiligheid
en de betrouwbaarheid van het distributienet te waarborgen.
De distributienetbeheerder treft alle noodzakelijke preventiemaatregelen om de schadelijke gevolgen van
aangekondigde of redelijkerwijs voorspelbare uitzonderlijke gebeurtenissen te beperken.
Wanneer de distributienetgebruiker of de betrokken eigenaar in noodsituaties weigert tussen te komen,
heeft de distributienetbeheerder het recht om, na een zonder gevolg gebleven voorafgaande
ingebrekestelling, de stroomtoevoer tijdelijk op te schorten of zich de plaats te stellen van de in gebreke
blijvende distributienetgebruiker of eigenaar, en hem de kosten voor zijn tussenkomst aan te rekenen.
In geval een noodsituatie gelijktijdig betrekking heeft op het transmissienet en/of het gewestelijk
transmissienet en de distributienetten, worden de maatregelen genomen overeenkomstig het Technisch
reglement transmissie en/of gewestelijke transmissie.
46
De maatregelen die de distributienetbeheerder treft of oplegt in het kader van dit artikel, binden alle
betrokken personen.
Afdeling 5. 4. Opschorting van de verplichtingen
```

### brugel-electricity-technical-regulation-2026-nl p-3ef4180ec4835a6fe37abc4f (context by lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
Art. 1.47. Indien een noodsituatie ingeroepen wordt, worden de verplichtingen waarvan de uitvoering
onmogelijk wordt gemaakt, opgeschort voor de duurtijd van de gebeurtenis die tot deze noodsituatie
aanleiding heeft gegeven.
De verplichtingen van geldelijke aard die vóór de noodsituatie zijn aangegaan, dienen uitgevoerd te worden.
```

### brugel-electricity-technical-regulation-2026-nl p-1e02537664d4a4463e12b824 (context by lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
Art. 3.91. Wanneer de distributienetbeheerder tussenkomt op het net na hinder of schade
veroorzaakt door de niet-conformiteit van de installatie van een distributienetgebruiker, komen de kosten
van de tussenkomt van de distributienetbeheerder om het net weer in dienst te stellen en de installaties van
de distributienetgebruiker te herstellen en opnieuw in dienst te stellen, ten laste van de
distributienetgebruiker.
```

### brugel-electricity-technical-regulation-2026-nl p-27f851ca13b2bdae66479ac0 (cited by lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
Art. 3.92. Onverminderd het bepaalde in Art. 3.89 mag de distributienetbeheerder eisen dat de
distributienetgebruiker maatregelen treft om te voorkomen dat ten gevolge van de werking van de
installaties van de distributienetgebruiker het in Art. 3.17 bepaalde toelaatbare niveau van storingen wordt
overschreden. De kosten van deze maatregelen komen ten laste van de distributienetgebruiker.
De distributienetbeheerder mag de aansluiting buiten dienst stellen indien de gevraagde maatregelen
binnen de twee dagen na de ingebrekestelling niet getroffen zijn.
```

### brugel-electricity-technical-regulation-2026-nl p-0eec482478f0d2d5a9597f79 (context by lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
Art. 3.93. Een distributienetgebruiker die zelf proeven wil uitvoeren of laten uitvoeren op de
aansluiting of op installaties die een niet te verwaarlozen invloed hebben op het distributienet, op de
aansluiting(en) of op de installaties van een andere distributienetgebruiker, moet te dien einde
voorafgaande schriftelijke toestemming krijgen van de distributienetbeheerder.
Elke aanvraag dient met redenen te zijn omkleed en melding te maken van de installatie(s) waarop de
proeven betrekking hebben, alsook van de aard en de technische gegevens van de proeven, de procedure
(onder meer wie voor de proeven verantwoordelijk is) en het tijdschema.
Op basis van de gegevens in deze aanvraag beslist de distributienetbeheerder over de opportuniteit van
deze aanvraag en voert hij in voorkomend geval overleg met de aanvrager om de het tijdschema voor de
gevraagde proeven te bepalen. Hij waarschuwt de partijen die volgens hem bij de gevraagde proeven
betrokken zijn.
Afdeling 4.7. Afkoppeling van een aansluiting of verwijdering van een klantcabine
```

### brussels-air-climate-energy-code-2013 p-4f38ddc269d0f31c37a106d9 (cited by lk-478cb13e-325a-4d0c-8934-898d5b272530)

```text
Art. 2.3.56. De schuldenaars van de milieubelasting zijn de houders van een milieuvergunning bedoeld in artikel 2.3.54, § 1, 1° en 2°, en vanaf 1 januari 2022 die bedoeld in artikel 2.3.54, § 1, 3°. Die houders zijn zowel de natuurlijke als de privaat- of publiekrechtelijke rechtspersonen die de milieuvergunning voor zichzelf gevraagd en verkregen hebben als de overnemers van dergelijke vergunning, voor zover de overname conform artikel 63, § 1, 6°, van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen gebeurd is.
Indien meerdere personen samen houder zijn van een milieuvergunning, zal de milieubelasting hoofdelijk en ondeelbaar aan elk van hen opgelegd worden.
Het basisbedrag van de milieubelasting is vastgesteld op :
a) 450 euro voor de houders van een milieuvergunning bedoeld in artikel 2.3.54, § 1, 1° ;
b) 350 euro voor de houders van een milieuvergunning bedoeld in artikel 2.3.54, § 1, 2° ;
c) 250 euro voor de houders van een milieuvergunning bedoeld in artikel 2.3.54, § 1, 3°.
Die basisbedragen worden jaarlijks, op 1 januari, aangepast aan het indexcijfer der consumptieprijzen van het Koninkrijk van de maand december van het voorafgaande jaar.
De milieubelasting voor het eerste volledige jaar waarin één of meer overtollige parkeerplaatsen behouden worden, is gelijk aan het basisbedrag vermenigvuldigd met het aantal overtollige parkeerplaatsen.
Voor de volgende jaren, wordt het basisbedrag jaarlijks met 10 % vermeerderd tijdens de geldigheidsduur van de milieuvergunning waarin de parkeerplaatsen worden toegestaan. Die verhoging wordt van jaar tot jaar gecumuleerd en dat gedurende een periode van 15 jaar. De milieubelasting voor deze jaren is gelijk aan het vermeerderde basisbedrag vermenigvuldigd met het aantal overtollige parkeerplaatsen.
```

### brussels-air-climate-energy-code-2013 p-0adc82dcd5a69454e34f92e1 (context by lk-478cb13e-325a-4d0c-8934-898d5b272530)

```text
Art. 2.3.57.De milieubelasting wordt jaarlijks geïnd via een kohier dat op basis van de gegevens van [1 Leefmilieu Brussel]1 opgesteld en uitvoerbaar verklaard wordt.
Deze door [1 Leefmilieu Brussel]1 geleverde gegevens worden ook bezorgd aan het Parkeeragentschap en aan het Ministerie van het Brussels Hoofdstedelijk Gewest.
Het Ministerie van het Brussels Hoofdstedelijk Gewest stuurt elk jaar een aanslagbiljet naar de schuldenaars met vermelding van de indieningstermijn voor de vordering bedoeld in artikel 2.3.60 en de mogelijkheid om een vraag bedoeld in artikel 2.3.61, § 2 in te dienen.
----------
(1)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
```

### brussels-air-climate-energy-code-2013 p-2959f57087e412cacb45f3bd (context by lk-478cb13e-325a-4d0c-8934-898d5b272530)

```text
Art. 2.3.58.§ 1. De schuldenaar van de milieubelasting die beslist om de overtollige parkeerplaatsen niet langer te behouden of hun aantal te verminderen overeenkomstig artikel 13ter, § 1, van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen, deelt dit mee conform artikel 7bis van de vermelde ordonnantie.
[1 Leefmilieu Brussel]1 is gemachtigd om na te gaan of de kennisgeving juist is door bezoeken aan het gebouw of deel van het betrokken gebouw af te leggen.
§ 2. De ingekohierde milieubelasting voor het jaar waarin de kennisgeving bedoeld in § 1 plaatsgevonden heeft, wordt ontheven volgens het aantal nog te verstrijken dagen tussen de kennisgeving en de volgende inkohiering en het aantal geschrapte overtollige parkeerplaatsen.
----------
(1)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
```

### brussels-air-climate-energy-code-2013 p-7815f896f8bb96b4612a6ecf (cited by lk-478cb13e-325a-4d0c-8934-898d5b272530)

```text
Art. 2.3.59. § 1. De milieubelasting wordt ook ingekohierd ten laste van hij die parkeerplaatsen behouden of ingericht heeft in overtreding van de voorwaarden van zijn vergunning of zonder vergunning. In dat geval, wordt het bedrag ervan verdubbeld.
De milieubelasting wordt ingekohierd voor het jaar waarin de inbreuk vastgesteld wordt door de bevoegde dienst die toeziet op de naleving van de milieuvergunningen alsook voor de vijf verstreken jaren sedert de inwerkingtreding van de taks waarvoor die dienst over bewijselementen beschikt die aantonen dat de onwettige parkeerplaatsen bestonden. De betaling van de milieubelasting door de overtreder geeft hem niet het recht om de onwettige plaatsen te behouden.
Indien die plaatsen behouden worden of een nieuwe inbreuk tijdens een daaropvolgend jaar gepleegd wordt, wordt het bedrag van de milieubelasting verdrievoudigd.
§ 2. De bevoegde dienst die toeziet op de naleving van de milieuvergunningen verricht de nodige onderzoeken om overtreders van de bepalingen van onderhavig hoofdstuk op te sporen.
De schuldenaars dienen de ambtenaren die daartoe gemandateerd zijn door de Regering toegang te verschaffen tot de gebouwen of delen van gebouwen waarin zich een parking bevindt. Die ambtenaren zijn gemachtigd om processen-verbaal op te maken en aan de schuldenaars mondelinge of schriftelijke uitleg te vragen zonder dat die laatste verplicht kunnen worden om zich te verplaatsen. De Regering regelt de toepassingsregels van onderhavige paragraaf.
```

### brussels-air-climate-energy-code-2013 p-4ae5c5c91d5582b8be0be9b8 (context by lk-478cb13e-325a-4d0c-8934-898d5b272530)

```text
Art. 2.3.60. De schuldenaar die een element van de milieubelasting betwist, beschikt over een termijn van zes maanden te rekenen vanaf de derde werkdag na de verzending van het aanslagbiljet om een vordering tegen het Gewest, in de persoon van de Minister-President, in te dienen voor de fiscale kamer van de Rechtbank van eerste aanleg te Brussel in de vormen waarin voorzien door artikel 1385decies van het Gerechtelijk Wetboek.
```

### brugel-electricity-technical-regulation-2026-nl p-12b10edbf746057a4d6472de (context by lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e, lk-6edb38a2-4a41-4257-8752-e3d75a985c11, lk-fc8af4ae-b255-4384-8948-d8b79eb05c2e)

```text
Art. 3.20. De distributienetgebruiker zorgt ervoor dat zijn installaties voor de installaties van de
distributienetbeheerder of van derden geen gevaren, schade of hinder veroorzaken welke de grenswaarden
in de algemeen erkende normen te boven gaan.
De distributienetbeheerder kan eisen dat de distributienetgebruiker op eigen kosten maatregelen zou
treffen om te vermijden dat de werking van zijn installaties een nadelige invloed zou hebben op andere
distributienetgebruikers of op de werking van het net. Indien de distributienetgebruiker nalaat maatregelen
te treffen, kan de distributienetbeheerder de toegang opschorten met inachtneming van de procedure
beoogd in Art. 4.34.
Behalve in noodsituaties informeert de netbeheerder de distributienetgebruiker zo spoedig mogelijk nadat
hij een situatie als bedoeld in alinea 2 heeft vastgesteld. De distributienetbeheerder informeert de
distributienetgebruiker met name over het risico van opschorting van de toegang tot het distributienet.
```

### brugel-electricity-technical-regulation-2026-nl p-2db110df700d325e4fb1baaf (cited by lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e, lk-6edb38a2-4a41-4257-8752-e3d75a985c11, lk-fc8af4ae-b255-4384-8948-d8b79eb05c2e)

```text
Art. 3.21. De aftakkingskabels op een privéterrein mag niet langer dan tien meter zijn. Als dit het geval
is, zijn er twee oplossingen:
- de meter(s) worden aan de straatkant geïnstalleerd in een speciale kast ;
- de meter(s) worden in het gebouw geplaatst. In dit geval, installeert de distributienetbeheerder een
kast met zekeringen voor de bescherming van de aftakking.
75
De in alinea 1 bedoelde kast wordt in overleg met de netgebruiker op privéterrein geïnstalleerd voor zover
de kast op een meter afstand van het openbare terrein en op maximaal vier meter van de aftakkingskabel
kan worden geïnstalleerd. Als de in alinea 1 bedoelde kast op privéterrein technisch gezien niet kan worden
geïnstalleerd, wordt ze op openbaar terrein geïnstalleerd.
De in alinea 1 bedoelde kast maakt deel uit van de aansluiting.
De installatiekosten komen ten laste van de distributienetgebruiker.
Hoofdstuk 2. Bepalingen betreffende de aansluiting van gedecentraliseerde
productie-eenheden
```

### brugel-electricity-technical-regulation-2026-nl p-e49169490103edbd451ff00a (context by lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e, lk-6edb38a2-4a41-4257-8752-e3d75a985c11, lk-fc8af4ae-b255-4384-8948-d8b79eb05c2e)

```text
Art. 3.22. §1. De aansluitingen van gedecentraliseerde productie-eenheden voldoen wat de
technische aspecten betreft aan de technische voorschriften van Synergrid C10/11 en de aanvullende
voorschriften van de distributienetbeheerder, met name de aanvullende voorschriften CCLB 111 en CCLB
112 tot en met 116.
Welke voorschriften van toepassing zijn, hangt af van de kenmerken van de installaties en de aan te sluiten
gedecentraliseerde productie-eenheden.
De distributienetbeheerder publiceert deze voorschriften op zijn website.
```

### brussels-electricity-technical-regulation-coordinated-2026-04-01 p-0741f46429f672dda1663974 (context by lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e, lk-6edb38a2-4a41-4257-8752-e3d75a985c11, lk-fc8af4ae-b255-4384-8948-d8b79eb05c2e)

```text
Art. 3.20. L’utilisateur du réseau de distribution veille à ce que ses installations n’occasionnent pas de
risque, de dommage ni de nuisance aux installations du gestionnaire du réseau de distribution ou de tiers,
au-delà des seuils prévus par les normes communément admises.
Le gestionnaire du réseau de distribution peut exiger que l’utilisateur du réseau de distribution prenne à ses
frais des mesures visant à éviter que le fonctionnement de ses installations n’influence défavorablement
d’autres utilisateurs du réseau de distribution ou le fonctionnement du réseau. À défaut de mesures prises
par l’utilisateur du réseau de distribution, le gestionnaire du réseau de distribution peut suspendre l’accès
dans le respect de la procédure visée à l’Art. 4.34.
77
Sauf situation d’urgence, le gestionnaire du réseau informe, dans les meilleurs délais après qu’il a constaté
une situation visée à l’alinéa 2, l’utilisateur du réseau de distribution. Le gestionnaire du réseau de
distribution informe notamment l’utilisateur du réseau de distribution du risque de suspension de l’accès au
réseau de distribution.
```

### brussels-electricity-technical-regulation-coordinated-2026-04-01 p-5079bb0cadb4fd9f822eac65 (cited by lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e, lk-6edb38a2-4a41-4257-8752-e3d75a985c11, lk-fc8af4ae-b255-4384-8948-d8b79eb05c2e)

```text
Art. 3.21. La longueur du câble de branchement en site privatif ne peut excéder dix mètres. Si c’est le
cas, il y a deux solutions:
- Le ou les compteurs sont installés à front de rue dans une armoire spécifique ;
- Le ou les compteurs sont placés dans l’immeuble. Dans ce cas, le gestionnaire du réseau de
distribution installe une armoire équipée de fusibles pour la protection du branchement.
L’armoire visée à l’alinéa 1er est installée, en concertation avec l’utilisateur du réseau, en domaine privé pour
autant que l’armoire puisse être installée à un mètre de la séparation avec le domaine public et à maximum
quatre mètres du câble de branchement. Si l’armoire visée à l’alinéa 1er en domaine privé ne peut pas
techniquement être installée, elle est installée en domaine public.
L’armoire visée à l’alinéa 1er fait partie du raccordement.
Les frais de placement de cette armoire sont à la charge de l’utilisateur du réseau de distribution.
Chapitre 2. Dispositions relatives au raccordement d’unités de production
décentralisées
```

### brussels-electricity-technical-regulation-coordinated-2026-04-01 p-7f6f6ba9b9b29fb7c3116ff7 (context by lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e, lk-6edb38a2-4a41-4257-8752-e3d75a985c11, lk-fc8af4ae-b255-4384-8948-d8b79eb05c2e)

```text
Art. 3.22. §1er. Les raccordements des unités de production décentralisées répondent, pour les aspects
techniques, aux prescriptions techniques de Synergrid C10/11 et prescriptions complémentaires du
gestionnaire du réseau de distribution, notamment les prescriptions complémentaires CCLB 111 et CCLB 112
à 116.
Les prescriptions qui s’appliquent sont fonction des caractéristiques des installations et des unités de
production décentralisées à raccorder.
Le gestionnaire du réseau de distribution publie ces prescriptions sur son site Internet.
```

### brugel-electricity-technical-regulation-2026-nl p-0ee74868837fda991d3f1c80 (cited by lk-79ef2d3c-b5ac-4f94-b794-1dd29f028f18, lk-94d8a8fa-22be-439f-99d1-666411ab366c, lk-fd571624-b450-4939-9b82-6c8aed44d77b)

```text
§4. De kosten voor het opschorten en herstellen van de toegang zijn voor rekening van de
distributienetgebruiker of de toegangsgerechtigde in kwestie, naargelang van het geval, wanneer de
114
opschorting aan één van beide te wijten is, overeenkomstig de geldende tarieven. In de andere gevallen zijn
kosten voor rekening van de distributienetbeheerder.
```

### brugel-electricity-technical-regulation-2026-nl p-0b3f448c48805de03f0e45d5 (cited by lk-79ef2d3c-b5ac-4f94-b794-1dd29f028f18, lk-94d8a8fa-22be-439f-99d1-666411ab366c)

```text
§5. Als de distributienetbeheerder geen toegang krijgt tot de installaties van de distributienetgebruiker op
de vermelde datum van opschorting van de toegang als gevolg van de in §1 opgesomde situaties, neemt de
distributienetbeheerder de nodige maatregelen om de elektriciteitslevering te onderbreken.
```

### brussels-electricity-technical-regulation-coordinated-2026-04-01 p-ac28e485b553b6978a2f544a (cited by lk-79ef2d3c-b5ac-4f94-b794-1dd29f028f18, lk-94d8a8fa-22be-439f-99d1-666411ab366c, lk-fd571624-b450-4939-9b82-6c8aed44d77b)

```text
§4. Les frais de suspension d’accès et de son rétablissement sont à la charge de l’utilisateur du réseau de
distribution concerné ou du détenteur d’accès, selon le cas, concerné lorsque la suspension est due à son
fait, conformément aux tarifs applicables. Dans les autres cas, les frais sont à la charge du gestionnaire du
réseau de distribution.
```

### brussels-electricity-technical-regulation-coordinated-2026-04-01 p-bbf026c99493ccca4e4f592d (cited by lk-79ef2d3c-b5ac-4f94-b794-1dd29f028f18, lk-94d8a8fa-22be-439f-99d1-666411ab366c)

```text
§5. Si le gestionnaire du réseau de distribution n'obtient pas l’accès aux installations de l’utilisateur du réseau
de distribution à la date indiquée de suspension de l’accès résultant des situations reprises au §1er, le
gestionnaire du réseau de distribution prend les mesures nécessaires pour interrompre l’alimentation en
électricité.
```

### brugel-electricity-technical-regulation-2026-nl p-f428d6e384cf5264dbc48680 (context by lk-94d8a8fa-22be-439f-99d1-666411ab366c)

```text
§6. Tenzij anders bepaald door de wet- of regelgeving, draagt de distributienetgebruiker de kosten voor het
sluiten van de meter en alle eventuele bijkomende maatregelen die de distributienetbeheerder hiertoe moet
nemen als er geen spontane toegang wordt verleend.
Indien de distributienetgebruiker onbekend is, worden de in alinea 1 bedoelde kosten gedragen door de
eigenaar van de woning of installatie die op het toegangspunt is aangesloten.
```

### brussels-electricity-technical-regulation-coordinated-2026-04-01 p-cfe583f39da86aa4e6c7f8b8 (context by lk-94d8a8fa-22be-439f-99d1-666411ab366c)

```text
§6. Sauf dispositions légales ou réglementaires contraires, l'utilisateur du réseau de distribution prend en
charge les coûts de la fermeture du compteur et des éventuelles mesures complémentaires que le
gestionnaire du réseau de distribution doit prendre à cet effet si l'accès spontané n'est pas accordé.
Si l’utilisateur du réseau de distribution n'est pas connu, les coûts visés à l’alinéa 1er sont à charge du
propriétaire du logement ou de l'installation raccordé(e) au point d'accès.
```

### brugel-electricity-technical-regulation-2026-nl p-88ad5877b60ec0e4e03e1d0a (context by lk-fc8af4ae-b255-4384-8948-d8b79eb05c2e)

```text
hiervoor de hoeveelheid afgenomen energie meet of raamt;
68°) Toegangsprogramma: redelijke schatting van de injecties en afnamen van actief kwartuurvermogen
voor een bepaald toegangspunt en voor een bepaalde dag;
69°) Actief vermogen: gedeelte van het elektrisch vermogen dat kan worden omgezet in andere vormen
van vermogen, zoals mechanisch of thermisch vermogen. Voor een driefasesysteem is de in waarde gelijk
aan √3.U.I.cos phi waarbij U en I de effectieve waarden zijn van de fundamentele componenten van de
gekoppelde spanning (tussen fasen) en de stroom, en waarbij phi het faseverschil (tijdsverschil) voorstelt
tussen de fundamentele componenten van deze spanning en van deze stroom. Als enkelvoudige spanning
(tussen fase en nulleider) wordt gebruikt, dan luidt de formule 3.U.I.cos phi. Voor een eenfasesysteem is de
waarde gelijk aan U.I.cos phi waarbij U en I de effectieve waarden zijn van de fundamentele componenten
van de gekoppelde spanning en de stroom, en waarbij phi het faseverschil (tijdsverschil) voorstelt tussen de
fundamentele componenten van deze spanning en van deze stroom. Het actief vermogen wordt uitgedrukt
Watt (W) of in veelvouden daarvan;
70°) Schijnbaar vermogen: voor een driefasesysteem, de hoeveelheid gelijk aan √3.U.I, waarbij U en I de
effectieve waarden zijn van de fundamentele componenten van de gekoppelde spanning en de stroom. Als
enkelvoudige spanning wordt gebruikt, dan luidt de formule 3.U.I. Voor een eenfasesysteem is deze waarde
gelijk aan U.I., waarbij U en I de effectieve waarden zijn van de fundamentele componenten van de spanning
en de stroom. Het schijnbaar vermogen wordt uitgedrukt in voltampère (VA) of in veelvouden daarvan;
10
71°) Aansluitingsvermogen: in het aansluitingscontract vastgelegd maximaal vermogen dat de
```

### brugel-electricity-technical-regulation-2026-nl p-a0f3233b674a809c4c41f155 (cited by lk-fc8af4ae-b255-4384-8948-d8b79eb05c2e)

```text
distributienetbeheerder de distributienetgebruiker op diens vraag ter beschikking stelt. Het
aansluitingsvermogen wordt uitgedrukt in voltampère (VA) of in veelvouden daarvan;
72°) Kwartuurvermogen: gemiddeld afgenomen of geïnjecteerd vermogen over een periode van één
kwartier. Het kwartuurvermogen wordt uitgedrukt in Watt (W) in geval van actief vermogen, in var (VAr) in
geval van reactief vermogen, en in voltampère (VA) in geval van schijnbaar vermogen, of in veelvouden van
deze grootheden;
73°) Reactief vermogen: voor een driefasig systeem, hoeveelheid gelijk aan √3.U.I.sin phi, waarbij U en I
de effectieve waarden zijn van de fundamentele componenten van de gekoppelde spanning en de stroom,
en waarbij phi het faseverschil (tijdsverschil) voorstelt tussen de fundamentele componenten van deze
spanning en van deze stroom. Als enkelvoudige spanning wordt gebruikt, dan luidt de formule 3.U.I.sin phi.
Voor een eenfasesysteem is deze waarde gelijk aan U.I.sin phi waarbij U en I de effectieve waarden zijn van
de fundamentele componenten van de gekoppelde spanning en de stroom, en waarbij phi het faseverschil
(tijdsverschil) voorstelt tussen de fundamentele componenten van deze spanning en van deze stroom. Het
reactief vermogen wordt uitgedrukt in VAr of in veelvouden daarvan;
74°) Aansluiting: uit de aftakking en de meetinrichtingen bestaand geheel van uitrustingen dat de
installaties van de distributienetgebruiker met het distributienet verbindt;
75°) Reconciliatie: achteraf doorgevoerde onderlinge verrekening tussen de toegangsgerechtigden en de
evenwichtsverantwoordelijken die aan de markt deelnemen op basis van het verschil tussen de gealloceerde
en de werkelijk gemeten energiehoeveelheden;
76°) Meetregime: kenmerken van de met een slimme meter gemeten en door de
```

### brugel-electricity-technical-regulation-2026-nl p-711ea36c389ce865cadbaf02 (context by lk-fc8af4ae-b255-4384-8948-d8b79eb05c2e)

```text
distributienetbeheerder uitgelezen meetgegevens, met inbegrip van de frequentie en de granulariteit
waarmee deze ter beschikking van de markt worden gesteld;
77°) Toegangsregister: register zoals beoogd in artikel 9bis, alinea 3 en volgende van de Ordonnantie,
met inbegrip van de contractuele relaties met de leveranciers van flexibiliteitsdiensten en gekoppeld aan de
deelactiviteiten; het toegangsregister omvat niet het register voor de activering van de flexibiliteit;
78°) Technisch reglement transmissie: koninklijk besluit van 22 april 2019 houdende een Technisch
Reglement voor het beheer van het transmissienet van elektriciteit en de toegang ertoe;
79°) Gewestelijk Technisch reglement transmissie: Technisch Reglement met daarin de voorschriften en
de regels met betrekking tot het beheer van het gewestelijke transmissienet, goedgekeurd overeenkomstig
```

