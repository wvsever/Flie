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
  "seconds": 13.3,
  "detail": "run by the remote factory executor at 93144df364f6a36e607574c63f2a08f2025e53d6"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.5,
  "detail": "run by the remote factory executor at 93144df364f6a36e607574c63f2a08f2025e53d6"
 }
]
```

## lk-1ce1a9c7-2252-4662-8e27-927af72d68b3

- inputSha256: `0fad82db6c6018ae0f9ee2481fac9edd34b0a0ef6f6b3910f708aef48b4f240b`
- dependencyDigests: `{"lk-3564fd64-75b1-475a-93a3-6018870a2914": "5fbae78834e397079ba71a46a025f9616fcdd6168aae36fd336d370f7bb1df51"}`
- passages: brugel-electricity-technical-regulation-2026-nl/p-86c4344940f90e0ee1569bc0 (context), brugel-electricity-technical-regulation-2026-nl/p-2fb4899c868f6f723f0ec967 (cited), brugel-electricity-technical-regulation-2026-nl/p-8449faa37da8f4b1bfd87fb1 (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-d6d3a898991e3b8db5afc8d3 (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-a1cd1869105c230f328b28dd (cited), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-9b67d9dca12ccd6c16614325 (context), brugel-electricity-technical-regulation-2026-nl/p-6d09216cc22d4464ae87c9ec (context), brugel-electricity-technical-regulation-2026-nl/p-80c633dee1a7ecf29befe8e8 (cited), brugel-decision-259-2024-electricity-technical-regulation/p-2a1a123a1f9b4e10779e453d (context), brugel-decision-259-2024-electricity-technical-regulation/p-17d2836c3b9426565496717f (cited), brugel-decision-259-2024-electricity-technical-regulation/p-1b89c597002ad74e646eaa96 (cited), brugel-decision-259-2024-electricity-technical-regulation/p-3e44f42e476d713c1dc3057e (context), brugel-electricity-technical-regulation-2026-nl/p-74913edd4f1b085fd443c19c (cited), brugel-electricity-technical-regulation-2026-nl/p-ce68fe99c0db777e5041c3d9 (context), brugel-electricity-technical-regulation-2026-nl/p-e923796c6a4363d57337b74e (context), brugel-electricity-technical-regulation-2026-nl/p-cb29e0697dc669c84c7fa919 (cited), brugel-electricity-technical-regulation-2026-nl/p-27faa47ca825737e6586d874 (cited), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-64799d3976f0289b257d8c4b (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-b730bd2b45adf17a70dba392 (cited), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-61747db20ef1587b6ea8d9fa (context), brugel-electricity-technical-regulation-2026-nl/p-ba3a5edce08eabb237a3d081 (context), brugel-electricity-technical-regulation-2026-nl/p-4a6dcae49b06915c173da9c9 (context), brugel-electricity-technical-regulation-2026-nl/p-594b11149fd19a4bbf2dc666 (cited), brugel-electricity-technical-regulation-2026-nl/p-5fbf1eacbff89a8e9d23b414 (context), brugel-electricity-technical-regulation-2026-nl/p-d15499fa52e1d9d36902537a (context), brugel-electricity-technical-regulation-2026-nl/p-12b10edbf746057a4d6472de (cited), brugel-electricity-technical-regulation-2026-nl/p-2db110df700d325e4fb1baaf (context), brugel-electricity-technical-regulation-2026-nl/p-28a2479553117f0f2818724b (context), brugel-electricity-technical-regulation-2026-nl/p-e6b01b04d8242a70966e60da (cited), brugel-electricity-technical-regulation-2026-nl/p-574aa19f2d2d1fb434dfc193 (context), brugel-electricity-technical-regulation-2026-nl/p-f428d6e384cf5264dbc48680 (context), brugel-electricity-technical-regulation-2026-nl/p-d3c53c6dfcc1507550003e08 (cited), brugel-electricity-technical-regulation-2026-nl/p-eac666f150086ab76689b4a1 (context), brugel-electricity-technical-regulation-2026-nl/p-33bfb49205df76b71297c4d1 (context), brugel-electricity-technical-regulation-2026-nl/p-70e10bf337516a175e86fbe6 (cited), brugel-electricity-technical-regulation-2026-nl/p-5df4c3a71acd6321c3329661 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1ce1a9c7-2252-4662-8e27-927af72d68b3","kind":"obligation","title":"Brussels electricity distribution technical regulation (approved by Brugel decision 259, in force since 1 April 2024; coordinated text at 1 April 2026) art. 4.34, § 2: the distribution network operator gives the network user concerned the reasons for its decision to suspend access as soon as possible, and informs the user if changes to the installations or connection are needed to restore access","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-2fb4899c868f6f723f0ec967","quote":"§2. De distributienetbeheerder motiveert zijn beslissing zo spoedig mogelijk aan de betrokken\ndistributienetgebruiker. Als er wijzigingen aan de installaties of de aansluiting van de distributienetgebruiker\nnodig zijn om de toegang tot het net te herstellen, brengt de distributienetbeheerder de\ndistributienetgebruiker hiervan op de hoogte."},{"id":"e2","sourceId":"brussels-electricity-technical-regulation-coordinated-2026-04-01","passageId":"p-a1cd1869105c230f328b28dd","quote":"§2. Le gestionnaire du réseau de distribution justifie, dans les plus brefs délais, sa décision à l’utilisateur du\nréseau de distribution concerné. Si des modifications sur les installations de l’utilisateur du réseau de\ndistribution ou sur son raccordement sont nécessaires afin de rétablir l’accès au réseau, le gestionnaire du\nréseau de distribution en informe l’utilisateur du réseau de distribution."},{"id":"e3","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-80c633dee1a7ecf29befe8e8","quote":"Art. 4.34. §1. De distributienetbeheerder mag, op eigen initiatief of op vraag van de\ntoegangsgerechtigde, de toegang van de distributienetgebruiker tot het distributienet tot het distributienet\nin de volgende gevallen geheel of gedeeltelijk opschorten:\n1° krachtens het toegangscontract;\n2° in noodsituaties;\n3° indien de veiligheid, betrouwbaarheid, efficiëntie van het distributienet of de veiligheid van\npersonen of goederen in gevaar zijn, onder meer doordat de werken zoals beoogd in Art. 1.39, Art.\n1.46, Art. 3.90 en Art. 3.92 niet binnen de toegedeelde termijn uitgevoerd werden;\n4° wanneer het vermogen dat werkelijk door een op hoogspanning aangesloten\ndistributienetgebruiker afgenomen of geïnjecteerd wordt, het aansluitingsvermogen bij herhaling\nmet meer dan 10% overschrijdt. Indien het schijnbaar vermogen niet wordt gemeten, wordt\nrekening gehouden met een vermogensfactor (cos phi) van 0,9;\n5° onverminderd de toepasselijke ordonnanties, wanneer een distributienetgebruiker of diens\ntoegangsgerechtigde, na ingebrekestelling waarin een redelijke regularisatietermijn vastgelegd\nwordt, zijn financiële verplichtingen tegenover de distributienetbeheerder niet nakomt;\n6° onverminderd de toepasselijke ordonnanties, wanneer de distributienetbeheerder een manipulatie\nof aantasting van de integriteit van de meetinrichting of aansluitapparatuur vaststelt;\n7° wanneer de distributienetgebruiker nalaat een leveringscontract terugkoopcontract voor\nelektriciteit af te sluiten met een toegangsgerechtigde en/of dergelijk contract voor te leggen. De\ndistributienetbeheerder vraagt de distributienetgebruiker eerst om zijn toestand te regulariseren;"},{"id":"e4","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-17d2836c3b9426565496717f","quote":"Article 2 : D’abroger toutes les précédentes versions des règlements techniques et de les\nremplacer par celui-ci dès son entrée en vigueur ;"},{"id":"e5","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-1b89c597002ad74e646eaa96","quote":"Article 3 : Que le règlement technique entre en vigueur le 1er avril 2024 ;"},{"id":"e6","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-74913edd4f1b085fd443c19c","quote":"Gecoördineerde versie bijgewerkt op 1 april 2026\nDe oorspronkelijke versie is het Technisch reglement voor het beheer van het distributienet voor elektriciteit in het\nBrussels Hoofdstedelijk Gewest en de toegang ertoe, opgesteld op basis van artikel 9ter, eerste lid, van de\nordonnantie van 19 juli 2001 betreffende de organisatie van de elektriciteitsmarkt in het Brussels Hoofdstedelijk\nGewest, goedgekeurd door BRUGEL (beslissing nr. 259 van 21 februari 2024, Belgisch Staatsblad, 18 maart 2024).\nDe wijzigingen aan het technisch reglement aangebracht door beslissing nr. 305 van BRUGEL van 18 december 2024\nstaan tussen vierkante haken [xxx].\nDe wijzigingen aan het technisch reglement aangebracht door beslissing nr. 380 van BRUGEL van 26 februari 2026\nstaan tussen dubbele haken [[xxx]]."},{"id":"e7","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-cb29e0697dc669c84c7fa919","quote":"Art. 1.15. §1. Behoudens andersluidend beding dient elke kennisgeving of mededeling ter uitvoering\nvan voorliggend Technisch Reglement schriftelijk te geschieden, in overeenstemming met de ordonnantie\nvan 13 februari 2014 betreffende communicatie via elektronische weg in het kader van de betrekkingen met\nde overheden van het Brussels Hoofdstedelijk Gewest.\nAlle correspondentie van de distributienetbeheerder moet de naam, de voornaam, de functie, het\nadministratief adres, het telefoonnummer en het e-mailadres bevatten van de persoon die meer informatie\nkan geven over het dossier.\n[In afwijking van alinea 2 kan correspondentie van dezelfde aard, gepubliceerd in het kader van een\nalgemene informatie of automatisch aangemaakt in de systemen in het kader van een marktproces,\nverzonden aan meer dan honderd geadresseerden, worden beperkt tot het vermelden van het\nadministratieve adres, het telefoonnummer en, indien beschikbaar, het specifieke e-mailadres van de\nbevoegde administratieve eenheid."},{"id":"e8","sourceId":"brussels-electricity-technical-regulation-coordinated-2026-04-01","passageId":"p-b730bd2b45adf17a70dba392","quote":"Art. 1.15. §1er. Sauf disposition contraire, toute notification ou communication faite en exécution du\nprésent règlement technique a lieu par écrit, et conformément l’ordonnance du 13 février 2014 relative à la\ncommunication par voie électronique dans le cadre des relations avec les autorités publiques de la Région\nde Bruxelles-Capitale.\nToute correspondance du gestionnaire du réseau de distribution indique le nom, le prénom, la qualité,\nl'adresse administrative, le numéro de téléphone et l'adresse courriel de la personne en mesure de fournir\nde plus amples informations sur le dossier."},{"id":"e9","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-27faa47ca825737e6586d874","quote":"§2. In noodgevallen mag informatie mondeling worden uitgewisseld. Deze mondeling uitgewisselde\ninformatie wordt in elk geval zo spoedig mogelijk bevestigd volgens de vormvoorschriften zoals in §1 gesteld."},{"id":"e10","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-594b11149fd19a4bbf2dc666","quote":"Art. 1.44. §1. In dit Technisch Reglement wordt als noodsituatie beschouwd, elke situatie die vanwege\nde distributienetbeheerder een dringende en aangepaste tussenkomst vereist om de veilige en betrouwbare\nwerking van het distributienet te kunnen waarborgen en/of herstellen, en/of om mogelijke schade aan\npersonen en/of goederen te voorkomen.\nDe distributienetbeheerder rechtvaardigt deze interventie a posteriori bij distributienetgebruikers die bij\ndeze tussenkomst betrokken zijn."},{"id":"e11","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-12b10edbf746057a4d6472de","quote":"Behalve in noodsituaties informeert de netbeheerder de distributienetgebruiker zo spoedig mogelijk nadat\nhij een situatie als bedoeld in alinea 2 heeft vastgesteld. De distributienetbeheerder informeert de\ndistributienetgebruiker met name over het risico van opschorting van de toegang tot het distributienet."},{"id":"e12","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-e6b01b04d8242a70966e60da","quote":"Art. 1.17. Een distributienetgebruiker kan altijd een derde partij, zoals zijn toegangsgerechtigde,\nmachtigen om contact op te nemen en te communiceren met de distributienetbeheerder in het kader van\neen of meer procedures die in dit Technisch Reglement worden beschreven. Deze gemachtigde moet altijd\nkunnen aantonen dat hij gemachtigd is om te handelen in naam van de distributienetgebruiker. Alle\ncommunicatie van de distributienetbeheerder naar de distributienetgebruiker wordt dan geadresseerd aan\ndeze gemachtigde."},{"id":"e13","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-d3c53c6dfcc1507550003e08","quote":"Art. 4.35. §1. Als een toegangspunt uit meerdere servicepunten bestaat, heeft de opschorting van de\ntoegang betrekking op:\n- het volledige toegangspunt, als de opschorting van de toegang het primaire servicepunt betreft. In\ndit geval brengt de primaire distributienetgebruiker de betrokken secundaire\ndistributienetgebruikers op de hoogte van de opschorting en de reden daarvoor."},{"id":"e14","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-70e10bf337516a175e86fbe6","quote":"§2. De partij die haar verplichtingen opschort, brengt alle betrokken partijen op de hoogte van de redenen\nwaarom zij haar verplichtingen geheel of gedeeltelijk heeft opgeschort alsook, in de mate van het mogelijke,\nvan de verwachte duur van die opschorting.\nDe partij deelt die informatie zo snel mogelijk mee, en, in afwijking van Art. 1.15, via het\ncommunicatiemiddel dat zij het meest geschikt acht."}],"actor":{"text":"The distribution network operator, towards the network user concerned. If the user has authorised a third party for its communication with the operator in a procedure of the regulation, the operator addresses its communications to that third party (art. 1.17).","evidenceIds":["e1","e2","e12"]},"action":{"text":"Give the reasons for the decision; where changes to the user's installations or connection are needed to restore access, inform the user of this.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Access is suspended under § 1.","evidenceIds":["e3"]},{"text":"Form: every notification or communication under the regulation is in writing, in accordance with the Ordinance of 13 February 2014 on electronic communication, unless a contrary stipulation (Dutch) or provision (French) applies. The operator's correspondence names a contact person who can give more information about the file; bulk mail of the same kind to more than one hundred addressees may give only general contact details (art. 1.15, § 1).","evidenceIds":["e7","e8"]},{"text":"If the suspension concerns the primary service point of an access point with several service points, the primary network user passes on the suspension and its reason to the secondary users concerned (art. 4.35, § 1).","evidenceIds":["e13"]}],"exceptions":[{"text":"In urgent cases information may be given orally; it is then confirmed in writing as soon as possible (art. 1.15, § 2).","evidenceIds":["e9"]},{"text":"A party that suspends its own obligations because of an emergency gives the reasons by the means of communication it finds most suitable, by derogation from art. 1.15 (art. 1.48, § 2). The text does not say that this covers a decision to suspend a user's access.","evidenceIds":["e14"]}],"timing":[{"text":"The reasons are given as soon as possible; no number of days is set.","evidenceIds":["e1","e2"]},{"text":"Emergency: the operator justifies its urgent intervention afterwards to the network users involved (art. 1.44, § 1).","evidenceIds":["e10"]},{"text":"Suspension under art. 3.20 (harmful effects of the user's installations): except in an emergency, the operator informs the user as soon as possible after finding the situation, including of the risk of suspension. The text does not say that this replaces the reasons for the decision.","evidenceIds":["e11"]},{"text":"In force since 1 April 2024. The coordinated text at 1 April 2026 marks no change to this provision.","evidenceIds":["e4","e5","e6"]}],"limitations":["Text basis: the coordinated versions updated to 1 April 2026, Dutch from Brugel and French from Sibelga. They are coordinations, not the Gazette text. They mark changes by Brugel decisions 305 (2024) and 380 (2026) with brackets; no bracket stands in art. 4.34. The Gazette of 18 March 2024 (archived PDF, pages 32521-32522 in Dutch and 32696-32697 in French) has no usable text layer; its page images were read by eye by the author and show the same rule. The binding text cannot be quoted by the index.","The Ordinance of 19 July 2001 on the Brussels electricity market is not archived. Its definitions apply to the regulation (art. 1.2, § 1) and it may contain stricter or protective rules; their effect on this rule is UNKNOWN.","Outside emergencies the paragraph does not say whether the reasons must come before the suspension. Formal notices that must come first under arts. 1.39, 1.46, 3.90 and 3.92 are in record lk-3564fd64-75b1-475a-93a3-6018870a2914. The means of appeal were not researched.","Art. 1.15, § 1 opens with \"Behoudens andersluidend beding\" in Dutch and \"Sauf disposition contraire\" in French. Whether an agreement alone can set aside the written form is therefore not settled. The Ordinance of 13 February 2014 was not read.","The 2018 rule (art. 173, record lk-0f34bbf3-aa94-463e-917d-c49eef4ef87d) was repealed from 1 April 2024.","LR5 improvement 2026-12-24: added the written form and the exception for urgent cases (art. 1.15), the later justification in an emergency (art. 1.44), the prior information under art. 3.20, the derogation of art. 1.48, communication to an authorised third party (art. 1.17) and to secondary users (art. 4.35). The earlier text said that no form was stated.","LR5 improvement 2026-12-24: the added articles were compared in Dutch and French in the coordinated texts and with the page images of the Gazette of 18 March 2024 (PDF pages 22-24, 41, 44, 64 and 101 in Dutch, 196, 198, 216, 218, 239 and 277 in French), which say the same in substance; only the bulk-mail exception of art. 1.15 was reworded later.","Research record only: not legal advice, no executable rule, no compliance conclusion or government submission. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e4","e5"],"note":"Brugel decision 259 of 21 February 2024, arts. 2-3: the regulation replaces all earlier versions from 1 April 2024."},"applicationUntil":{"status":"UNKNOWN","note":"No end date is stated in the coordinated text at 1 April 2026."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-3564fd64-75b1-475a-93a3-6018870a2914","evidenceIds":["e3"],"note":"Applies to a suspension of access decided under § 1."}],"lifecycle":{"state":"ACTIVE","reason":"New record for issue #630; the older record on the 2018 regulation describes repealed law."}}
```

## lk-3564fd64-75b1-475a-93a3-6018870a2914

- inputSha256: `5fbae78834e397079ba71a46a025f9616fcdd6168aae36fd336d370f7bb1df51`
- dependencyDigests: `{}`
- passages: brugel-electricity-technical-regulation-2026-nl/p-6d09216cc22d4464ae87c9ec (context), brugel-electricity-technical-regulation-2026-nl/p-80c633dee1a7ecf29befe8e8 (cited), brugel-electricity-technical-regulation-2026-nl/p-86c4344940f90e0ee1569bc0 (cited), brugel-electricity-technical-regulation-2026-nl/p-2fb4899c868f6f723f0ec967 (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-8a5049eb63f4a698abb91316 (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-8688991247104a5562272cc3 (cited), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-0fa28c2cdbeb5b1f24cb8afb (cited), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-d6d3a898991e3b8db5afc8d3 (context), brugel-electricity-technical-regulation-2026-nl/p-faf5f53dff6dd0ba5e301f01 (context), brugel-electricity-technical-regulation-2026-nl/p-a8714923eeb7fe3e8235e738 (cited), brugel-electricity-technical-regulation-2026-nl/p-72a017c01c58216be9f5afbe (context), brugel-electricity-technical-regulation-2026-nl/p-dcaa4577edc5c3bf433edcbe (context), brugel-electricity-technical-regulation-2026-nl/p-e2743edb3471169a60331f4c (cited), brugel-electricity-technical-regulation-2026-nl/p-a34926ce843b294d153fbda8 (context), brugel-electricity-technical-regulation-2026-nl/p-424354d5b2bd8d950f06556c (context), brugel-electricity-technical-regulation-2026-nl/p-14ae60a0b577b62eb0310830 (cited), brugel-electricity-technical-regulation-2026-nl/p-3ef4180ec4835a6fe37abc4f (context), brugel-electricity-technical-regulation-2026-nl/p-1e02537664d4a4463e12b824 (context), brugel-electricity-technical-regulation-2026-nl/p-27f851ca13b2bdae66479ac0 (cited), brugel-electricity-technical-regulation-2026-nl/p-0eec482478f0d2d5a9597f79 (context), brugel-decision-259-2024-electricity-technical-regulation/p-2a1a123a1f9b4e10779e453d (context), brugel-decision-259-2024-electricity-technical-regulation/p-17d2836c3b9426565496717f (cited), brugel-decision-259-2024-electricity-technical-regulation/p-1b89c597002ad74e646eaa96 (cited), brugel-decision-259-2024-electricity-technical-regulation/p-3e44f42e476d713c1dc3057e (context), brugel-electricity-technical-regulation-2026-nl/p-74913edd4f1b085fd443c19c (cited), brugel-electricity-technical-regulation-2026-nl/p-ce68fe99c0db777e5041c3d9 (context), brugel-electricity-technical-regulation-2026-nl/p-e9464395c7687321f7ad8a90 (context), brugel-electricity-technical-regulation-2026-nl/p-05639a93bbf67c18e4862ed5 (cited), brugel-electricity-technical-regulation-2026-nl/p-a7b785308fd11902e4caabb0 (cited), brugel-electricity-technical-regulation-2026-nl/p-7ce16b8ac71bbd497a9978c6 (context), brugel-electricity-technical-regulation-2026-nl/p-995414996e8594a7807fa888 (cited), brugel-electricity-technical-regulation-2026-nl/p-a49996aa48e7760b2a83ccb0 (context), brugel-electricity-technical-regulation-2026-nl/p-39b3509103fe2b07922847f1 (context), brugel-electricity-technical-regulation-2026-nl/p-a7402626a7aa1de16f546537 (cited), brugel-electricity-technical-regulation-2026-nl/p-4d3de3d5c1dbecfe85104ff2 (context), brugel-electricity-technical-regulation-2026-nl/p-d15499fa52e1d9d36902537a (context), brugel-electricity-technical-regulation-2026-nl/p-12b10edbf746057a4d6472de (cited), brugel-electricity-technical-regulation-2026-nl/p-2db110df700d325e4fb1baaf (context), brugel-electricity-technical-regulation-2026-nl/p-2865d4841bbf778b2edb748b (context), brugel-electricity-technical-regulation-2026-nl/p-34ca8e0c16f6ae8db955bd0b (cited), brugel-electricity-technical-regulation-2026-nl/p-e5dd1a5c26b6ccae10434c76 (context), brugel-electricity-technical-regulation-2026-nl/p-f7e1f4b9a1fc23bc091ae8fe (context), brugel-electricity-technical-regulation-2026-nl/p-2244b1b20a8e54bf0e4d66b2 (cited), brugel-electricity-technical-regulation-2026-nl/p-c26664a26d44102945bbca24 (context), brugel-electricity-technical-regulation-2026-nl/p-00906218e3e22894d0d35056 (context), brugel-electricity-technical-regulation-2026-nl/p-c6ad7c5599df4f7128ac5a9b (cited), brugel-electricity-technical-regulation-2026-nl/p-d33d3f020df5cf212f333f87 (context), brugel-electricity-technical-regulation-2026-nl/p-35c154de7668faf2889f8aff (context), brugel-electricity-technical-regulation-2026-nl/p-dd182b63ae6ebadb33831636 (cited), brugel-electricity-technical-regulation-2026-nl/p-ab11526c7a1763190ed5d874 (context), brugel-electricity-technical-regulation-2026-nl/p-6e9746662f9ad5f9894c1682 (context), brugel-electricity-technical-regulation-2026-nl/p-b754e23c0388be142d2d57e9 (cited), brugel-electricity-technical-regulation-2026-nl/p-324f02100ac96c4117ed8c0d (context), brugel-electricity-technical-regulation-2026-nl/p-1ef1f1049a165ba21bdbded2 (context), brugel-electricity-technical-regulation-2026-nl/p-f84b118090f826187c80666f (cited), brugel-electricity-technical-regulation-2026-nl/p-9f1100d2b140227cac5d8547 (context), brugel-electricity-technical-regulation-2026-nl/p-7f98a4657249c5d0d65fdcd2 (context), brugel-electricity-technical-regulation-2026-nl/p-8ff2ec654909d3dc6ca2c029 (cited), brugel-electricity-technical-regulation-2026-nl/p-6b3dadf77b7c76d059d92401 (context), brugel-electricity-technical-regulation-2026-nl/p-f428d6e384cf5264dbc48680 (context), brugel-electricity-technical-regulation-2026-nl/p-d3c53c6dfcc1507550003e08 (cited), brugel-electricity-technical-regulation-2026-nl/p-eac666f150086ab76689b4a1 (context), brugel-electricity-technical-regulation-2026-nl/p-4a6dcae49b06915c173da9c9 (context), brugel-electricity-technical-regulation-2026-nl/p-594b11149fd19a4bbf2dc666 (cited), brugel-electricity-technical-regulation-2026-nl/p-5fbf1eacbff89a8e9d23b414 (cited), brugel-electricity-technical-regulation-2026-nl/p-7f3df84f88c7cad69594f6a8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3564fd64-75b1-475a-93a3-6018870a2914","kind":"exception","title":"Brussels electricity distribution technical regulation (approved by Brugel decision 259, in force since 1 April 2024; coordinated text at 1 April 2026) art. 4.34, § 1: the distribution network operator may, on its own initiative or at the request of the access holder, suspend a network user's access to the distribution network in whole or in part in eleven listed situations, and only for as long as strictly necessary to regularise them","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-80c633dee1a7ecf29befe8e8","quote":"Art. 4.34. §1. De distributienetbeheerder mag, op eigen initiatief of op vraag van de\ntoegangsgerechtigde, de toegang van de distributienetgebruiker tot het distributienet tot het distributienet\nin de volgende gevallen geheel of gedeeltelijk opschorten:\n1° krachtens het toegangscontract;\n2° in noodsituaties;\n3° indien de veiligheid, betrouwbaarheid, efficiëntie van het distributienet of de veiligheid van\npersonen of goederen in gevaar zijn, onder meer doordat de werken zoals beoogd in Art. 1.39, Art.\n1.46, Art. 3.90 en Art. 3.92 niet binnen de toegedeelde termijn uitgevoerd werden;\n4° wanneer het vermogen dat werkelijk door een op hoogspanning aangesloten\ndistributienetgebruiker afgenomen of geïnjecteerd wordt, het aansluitingsvermogen bij herhaling\nmet meer dan 10% overschrijdt. Indien het schijnbaar vermogen niet wordt gemeten, wordt\nrekening gehouden met een vermogensfactor (cos phi) van 0,9;\n5° onverminderd de toepasselijke ordonnanties, wanneer een distributienetgebruiker of diens\ntoegangsgerechtigde, na ingebrekestelling waarin een redelijke regularisatietermijn vastgelegd\nwordt, zijn financiële verplichtingen tegenover de distributienetbeheerder niet nakomt;\n6° onverminderd de toepasselijke ordonnanties, wanneer de distributienetbeheerder een manipulatie\nof aantasting van de integriteit van de meetinrichting of aansluitapparatuur vaststelt;\n7° wanneer de distributienetgebruiker nalaat een leveringscontract terugkoopcontract voor\nelektriciteit af te sluiten met een toegangsgerechtigde en/of dergelijk contract voor te leggen. De\ndistributienetbeheerder vraagt de distributienetgebruiker eerst om zijn toestand te regulariseren;"},{"id":"e2","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-86c4344940f90e0ee1569bc0","quote":"8° in de gevallen voorzien in het technisch reglement\n9° wanneer er niet langer een primaire toegangsgerechtigde is;\n10° wanneer een prosumer geen bidirectionele of slimme meter heeft;\n11° wanneer een distributienetgebruiker stroom injecteert zonder contract voor de terugkoop van\nelektriciteit.\nDe toegang wordt enkel opgeschort gedurende de tijd die strikt nodig is om de toestanden zoals vermeld in\nalinea 1 te regulariseren."},{"id":"e3","sourceId":"brussels-electricity-technical-regulation-coordinated-2026-04-01","passageId":"p-8688991247104a5562272cc3","quote":"Art. 4.34. §1er. Le gestionnaire du réseau de distribution peut, d’initiative ou à la demande du\ndétenteur d’accès, suspendre, en tout ou en partie, l’accès de l’utilisateur du réseau de distribution au\nréseau de distribution dans les situations suivantes :\n1° en vertu du contrat d’accès ;\n2° en cas de situation d’urgence ;\n3° si la sécurité, la fiabilité, l’efficacité du réseau de distribution ou la sécurité des personnes ou des\nbiens sont menacées, notamment du fait de l’inexécution des travaux visés à l’Art. 1.39, Art. 1.46,"},{"id":"e4","sourceId":"brussels-electricity-technical-regulation-coordinated-2026-04-01","passageId":"p-0fa28c2cdbeb5b1f24cb8afb","quote":"Art. 3.90 et Art. 3.92, dans le délai imparti ;\n4° lorsque la puissance réellement prélevée ou injectée par un utilisateur du réseau de distribution\nraccordé en haute tension dépasse la puissance de raccordement de plus de 10% de manière\nrécurrente. Dans le cas où la puissance apparente n'est pas mesurée, il est tenu compte d'un facteur\nde puissance (cos phi) de 0,9 ;\n5° sans préjudice des ordonnances applicables, si un utilisateur du réseau de distribution ou son\ndétenteur d’accès, après mise en demeure fixant un délai raisonnable de régularisation, ne respecte\npas ses obligations financières vis-à-vis du gestionnaire du réseau de distribution ;\n6° sans préjudice des ordonnances applicables, lorsque le gestionnaire du réseau de distribution\nconstate une manipulation ou une atteinte à l’intégrité de l’équipement de comptage ou d’un\néquipement de raccordement ;\n7° lorsque l’utilisateur du réseau de distribution reste en défaut de conclure et/ou de produire le\ncontrat de fourniture ou le contrat de rachat d’électricité qu’il doit conclure avec un détenteur\nd’accès. Le gestionnaire du réseau de distribution invite, au préalable l’utilisateur du réseau de\ndistribution concerné à régulariser sa situation ;\n8° dans les cas prévus dans le règlement technique;\n9° lorsqu’il n'y a plus de détenteur d’accès primaire ;\n10° lorsqu’un prosumer n’a pas de compteur bidirectionnel ou de compteur intelligent ;\n11° lorsqu’un utilisateur du réseau de distribution injecte de l’électricité sans contrat de rachat\nd’électricité."},{"id":"e5","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-a8714923eeb7fe3e8235e738","quote":"31°) Toegangsgerechtigde: leverancier die een toegangscontract gesloten heeft met de\ndistributienetbeheerder;"},{"id":"e6","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-e2743edb3471169a60331f4c","quote":"Indien de aanpassingen niet binnen de in alinea 2 bedoelde termijn uitgevoerd worden, mag de\ndistributienetbeheerder de elektriciteitstoevoer opschorten na afloop van een nieuwe termijn die in een\ntweede ingebrekestelling wordt vastgelegd."},{"id":"e7","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-14ae60a0b577b62eb0310830","quote":"Wanneer de distributienetgebruiker of de betrokken eigenaar in noodsituaties weigert tussen te komen,\nheeft de distributienetbeheerder het recht om, na een zonder gevolg gebleven voorafgaande\ningebrekestelling, de stroomtoevoer tijdelijk op te schorten of zich de plaats te stellen van de in gebreke\nblijvende distributienetgebruiker of eigenaar, en hem de kosten voor zijn tussenkomst aan te rekenen."},{"id":"e8","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-27f851ca13b2bdae66479ac0","quote":"De distributienetbeheerder mag de aansluiting buiten dienst stellen indien de gevraagde maatregelen\nbinnen de twee dagen na de ingebrekestelling niet getroffen zijn."},{"id":"e9","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-17d2836c3b9426565496717f","quote":"Article 2 : D’abroger toutes les précédentes versions des règlements techniques et de les\nremplacer par celui-ci dès son entrée en vigueur ;"},{"id":"e10","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-1b89c597002ad74e646eaa96","quote":"Article 3 : Que le règlement technique entre en vigueur le 1er avril 2024 ;"},{"id":"e11","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-74913edd4f1b085fd443c19c","quote":"Gecoördineerde versie bijgewerkt op 1 april 2026\nDe oorspronkelijke versie is het Technisch reglement voor het beheer van het distributienet voor elektriciteit in het\nBrussels Hoofdstedelijk Gewest en de toegang ertoe, opgesteld op basis van artikel 9ter, eerste lid, van de\nordonnantie van 19 juli 2001 betreffende de organisatie van de elektriciteitsmarkt in het Brussels Hoofdstedelijk\nGewest, goedgekeurd door BRUGEL (beslissing nr. 259 van 21 februari 2024, Belgisch Staatsblad, 18 maart 2024).\nDe wijzigingen aan het technisch reglement aangebracht door beslissing nr. 305 van BRUGEL van 18 december 2024\nstaan tussen vierkante haken [xxx].\nDe wijzigingen aan het technisch reglement aangebracht door beslissing nr. 380 van BRUGEL van 26 februari 2026\nstaan tussen dubbele haken [[xxx]]."},{"id":"e12","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-05639a93bbf67c18e4862ed5","quote":"§3. Indien de distributienetgebruiker of de eigenaar van het gebouw / de site in kwestie de aanpassingen\nvermeld in paragraaf 1 of in Art. 3.86 niet binnen de vastgelegde termijn heeft uitgevoerd, stelt de\ndistributienetbeheerder hem per aangetekende brief in gebreke. De distributienetbeheerder informeert de\ndistributienetgebruiker duidelijk over de procedure."},{"id":"e13","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-a7b785308fd11902e4caabb0","quote":"§4. Behoudens andersluidend akkoord tussen de betrokken partijen heeft de distributienetbeheerder het\nrecht de aansluiting buiten dienst te stellen indien de aanpassingen niet zijn uitgevoerd."},{"id":"e14","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-995414996e8594a7807fa888","quote":"Art. 1.3. §1. Behoudens andersluidende bepaling lopen de in dagen uitgedrukte termijnen in\nvoorliggend Technisch Reglement van middernacht tot middernacht. Ze vangen aan op de werkdag volgend\nop de dag van de ontvangst van de officiële kennisgeving. Bij gebrek aan officiële kennisgeving gaan de\ntermijnen in op de werkdag volgend op de dag van kennisname van de gebeurtenis in kwestie. De ontvangst\nvan de kennisgeving wordt geacht te hebben plaatsgevonden op de derde werkdag na de kennisgeving,\ntenzij een kortere periode wordt aangetoond.\nBehoudens andersluidende opgave gelden de termijnen in werkdagen.\n[De vervaldag is in de termijn inbegrepen. Wanneer deze dag op een zaterdag, een zondag of een wettelijke\nfeestdag valt, wordt de vervaldag echter tot de volgende werkdag uitgesteld.]"},{"id":"e15","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-a7402626a7aa1de16f546537","quote":"De distributienetbeheerder mag de nodige maatregelen treffen om de in alinea 1 bedoelde ingrepen door\nte voeren, inclusief de opschorting van de toegang. Deze maatregelen worden desgevallend in overleg met\nde distributienetgebruiker getroffen en, indien verschillend van deze laatste, de eigenaar van het gebouw /\nde site of, in voorkomend geval, zijn gemachtigde."},{"id":"e16","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-12b10edbf746057a4d6472de","quote":"Indien de distributienetgebruiker nalaat maatregelen\nte treffen, kan de distributienetbeheerder de toegang opschorten met inachtneming van de procedure\nbeoogd in Art. 4.34.\nBehalve in noodsituaties informeert de netbeheerder de distributienetgebruiker zo spoedig mogelijk nadat\nhij een situatie als bedoeld in alinea 2 heeft vastgesteld. De distributienetbeheerder informeert de\ndistributienetgebruiker met name over het risico van opschorting van de toegang tot het distributienet."},{"id":"e17","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-34ca8e0c16f6ae8db955bd0b","quote":"§4. De distributienetbeheerder kan de toegang het net opschorten wanneer de veiligheid van personen in\ngevaar is of, indien, in uitzonderlijke omstandigheden, de specifieke eigenschappen van het net dit vereisen.\nDe toegang kan opgeschort worden, overeenkomstig Art. 4.34, onverminderd de naleving van de technische\nen aanvullende voorschriften zoals beoogd in paragraaf 1."},{"id":"e18","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-2244b1b20a8e54bf0e4d66b2","quote":"Art. 4.34, indien de distributienetgebruiker nalaat de distributienetbeheerder in kennis te stellen van de\ninstallatie, ingebruikneming of wijziging van een oplaadpunt of een gedecentraliseerde productie-installatie.\nDe toegang wordt slechts opgeschort gedurende de tijd die de distributienetgebruiker strikt nodig heeft om\nde distributienetbeheerder in kennis te stellen van de in paragraaf 1 bedoelde informatie."},{"id":"e19","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-c6ad7c5599df4f7128ac5a9b","quote":"Art. 4.34, indien de distributienetgebruiker nalaat de distributienetbeheerder in kennis te stellen van de\ninstallatie, ingebruikneming of wijziging van een opslageenheid.\nDe toegang wordt slechts opgeschort gedurende de tijd die de distributienetgebruiker strikt nodig heeft om\nde distributienetbeheerder in kennis te stellen van de in paragraaf 1 bedoelde informatie."},{"id":"e20","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-dd182b63ae6ebadb33831636","quote":"Art. 5.11. Als de distributienetgebruiker weigert geschikte meetapparatuur voor afname en injectie te\ninstalleren, kan de distributienetbeheerder de toegang opschorten overeenkomstig Art. 4.34."},{"id":"e21","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-b754e23c0388be142d2d57e9","quote":"Het toegangspunt wordt niet buiten dienst gesteld op de datum van de beëindiging van de\ntoegang die de primaire toegangshouder heeft gevraagd."},{"id":"e22","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-f84b118090f826187c80666f","quote":"§4. Tijdens de winterperiode blijft de hierboven beschreven procedure van toepassing voor alleen het\nprimaire servicepunt en wordt, desgevallend, het injectiepunt automatisch overgenomen door de\nnoodleverancier tot het einde van de winterperiode. Het toegangspunt wordt niet buiten dienst gesteld op\nde datum van de toegestane beëindiging van de toegang tot het net."},{"id":"e23","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-8ff2ec654909d3dc6ca2c029","quote":"§6. In elk geval zal de distributienetbeheerder bij elk bezoek de distributienetgebruiker ervan op de hoogte\nbrengen dat indien hij zich niet regulariseert, de toegang tot het net zal worden opgeschort"},{"id":"e24","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-d3c53c6dfcc1507550003e08","quote":"Art. 4.35. §1. Als een toegangspunt uit meerdere servicepunten bestaat, heeft de opschorting van de\ntoegang betrekking op:\n- het volledige toegangspunt, als de opschorting van de toegang het primaire servicepunt betreft. In\ndit geval brengt de primaire distributienetgebruiker de betrokken secundaire\ndistributienetgebruikers op de hoogte van de opschorting en de reden daarvoor.\n- het/de secundaire servicepunt(en)."},{"id":"e25","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-e2743edb3471169a60331f4c","quote":"De ingebrekestelling wordt met redenen omkleed en gebeurt schriftelijk. Ze bevat een beschrijving van de\nvereiste aanpassingen en de termijn om die uit te voeren."},{"id":"e26","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-594b11149fd19a4bbf2dc666","quote":"Art. 1.44. §1. In dit Technisch Reglement wordt als noodsituatie beschouwd, elke situatie die vanwege\nde distributienetbeheerder een dringende en aangepaste tussenkomst vereist om de veilige en betrouwbare\nwerking van het distributienet te kunnen waarborgen en/of herstellen, en/of om mogelijke schade aan\npersonen en/of goederen te voorkomen."},{"id":"e27","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-5fbf1eacbff89a8e9d23b414","quote":"§2. Een situatie die het gevolg is van een geval van overmacht, wordt automatisch als een noodsituatie\nbeschouwd."}],"actor":{"text":"The distribution network operator decides. The access holder (the supplier with an access contract, art. 1.2, § 2, 31°) may ask for it. The network user undergoes it.","evidenceIds":["e1","e3","e5"]},"action":{"text":"May suspend access wholly or partly.","evidenceIds":["e1","e3"]},"conditions":[{"text":"One of these situations exists: 1° under the access contract; 2° an emergency; 3° danger to the safety, reliability or efficiency of the network or to the safety of persons or property, among others because works under arts. 1.39, 1.46, 3.90 and 3.92 were not done in time; 4° a user connected at high voltage repeatedly exceeds the connection power by more than 10%; 5° the user or its access holder does not meet its financial obligations to the network operator after a formal notice with a reasonable period, without prejudice to the applicable ordinances; 6° tampering with or damage to the integrity of the metering or connection equipment, without prejudice to the applicable ordinances.","evidenceIds":["e1","e2","e3","e4"]},{"text":"Or: 7° the user fails to conclude or produce the supply contract or buy-back contract, after the operator first asked the user to regularise; 8° the cases provided for in the technical regulation; 9° there is no primary access holder any more; 10° a prosumer has no bidirectional or smart meter; 11° a user injects electricity without a buy-back contract.","evidenceIds":["e1","e2","e3","e4"]},{"text":"The articles named under 3° have their own steps. Art. 1.39: a written first formal notice with reasons and a period, then a second formal notice with a new period. Art. 1.46: the user or owner refuses to act in an emergency, and a prior formal notice has had no effect. Art. 3.90, §§ 3-4: the adaptations were not made in the period set; the operator gives formal notice by registered letter and informs the user clearly of the procedure; it may put the connection out of service if the adaptations were not made, unless the parties agreed otherwise. Art. 3.92: the operator may put the connection out of service if the measures it asked for were not taken within two days of the formal notice.","evidenceIds":["e25","e6","e7","e8","e12","e13"]},{"text":"An emergency (ground 2°) is a situation that requires urgent and suitable action by the operator to ensure or restore the safe and reliable working of the network or to prevent harm to persons or property; a situation resulting from force majeure counts as one automatically (art. 1.44, §§ 1-2).","evidenceIds":["e26","e27"]},{"text":"Cases provided for elsewhere in the regulation (ground 8°) include: measures needed for the operator to work on its own equipment, taken where appropriate in consultation with the user and the owner (art. 3.3, § 1); a user who does not take the measures asked for against harmful effects of its installations, where the operator, except in an emergency, informs the user as soon as possible of the situation and of the risk of suspension (art. 3.20); decentralised production where the safety of persons is in danger or, in exceptional circumstances, the network requires it (art. 3.22, § 4); a charging point, decentralised production installation or storage unit that was not notified, only for the time needed to notify it (arts. 3.25, § 4 and 3.27bis, § 3); refusal of suitable metering equipment for consumption and injection (art. 5.11).","evidenceIds":["e2","e4","e15","e16","e17","e18","e19","e20"]},{"text":"Missing contract (relevant to grounds 7° and 9°): where electricity is used without a contract, the operator tells the user at each visit that access will be suspended if the situation is not regularised (art. 1.13, § 6). When a residential contract is ended by the access holder during the winter period, the supplier of last resort takes over and the access point is not put out of service on the requested or authorised end date (arts. 1.23, § 4 and 1.24, § 4).","evidenceIds":["e23","e21","e22"]},{"text":"If the access point has several service points, a suspension at the primary service point covers the whole access point; otherwise it covers the secondary service point or points concerned (art. 4.35, § 1).","evidenceIds":["e24"]}],"timing":[{"text":"Access is suspended only for the time strictly necessary to regularise the situation.","evidenceIds":["e2"]},{"text":"Unless stated otherwise, periods in days are working days and start on the working day after receipt of the official notification; receipt is presumed on the third working day after the notification unless a shorter period is shown (art. 1.3, § 1). The last day counts, and moves to the next working day if it is a Saturday, Sunday or public holiday; the coordinated text marks this sentence as added by decision 305. Art. 3.92 states nothing different for its two days.","evidenceIds":["e8","e14"]},{"text":"In force since 1 April 2024. The coordinated text at 1 April 2026 marks no change to this provision.","evidenceIds":["e9","e10","e11"]}],"quantities":[{"text":"Ground 4°: more than 10% above the connection power, repeatedly; a power factor (cos phi) of 0.9 is used if apparent power is not measured.","evidenceIds":["e1","e2","e4"]}],"limitations":["Text basis: the coordinated versions updated to 1 April 2026, Dutch from Brugel and French from Sibelga. They are coordinations, not the Gazette text. They mark changes by Brugel decisions 305 (2024) and 380 (2026) with brackets; no bracket stands in art. 4.34. The Gazette of 18 March 2024 (archived PDF, pages 32521-32522 in Dutch and 32696-32697 in French) has no usable text layer; its page images were read by eye by the author and show the same rule. The binding text cannot be quoted by the index.","The Ordinance of 19 July 2001 on the Brussels electricity market is not archived. Its definitions apply to the regulation (art. 1.2, § 1) and it may contain stricter or protective rules; their effect on this rule is UNKNOWN.","In the Gazette of 18 March 2024 the Dutch text of ground 3° refers to arts. 3.86 and 3.88, the French text to arts. 3.90 and 3.92. These are the same articles: the Dutch Gazette text numbers them 3.86 and 3.88. Both coordinated texts now say 3.90 and 3.92, without a mark in the Dutch text. The Dutch Gazette text of ground 10° says \"intelligente meter\" where the coordinated text says \"slimme meter\", also without a mark. The marks therefore do not show every change.","The article itself sets no general notice period before suspension. The cases listed for ground 8° are those found by searching the regulation for suspension of access; the list may not be complete.","Not treated as suspension under this article: interruption of supply where access to the operator's installations is refused (art. 1.40, § 5), limitation of flexibility and vehicle charging (art. 2.31), planned and unplanned interruptions (arts. 4.31-4.33), disconnection (arts. 3.94-3.97) and putting out of service at the end of a contract (arts. 1.21-1.26). Whether arts. 1.21-1.26 exclude grounds 7° and 9° or apply beside them is not stated; this is UNKNOWN.","Ground 1°: the access contract sets its own conditions (art. 4.25, § 2). The model contract in Annex II deals with the access holder's own access to the network and was not analysed. Private networks (arts. 3.98-3.109 and 4.50-4.54) were not analysed either.","\"Repeatedly\" (4°) and \"reasonable period\" (5°) are not defined in the article. Protective rules for household or protected customers in the Ordinance were not read.","The 2018 rule (art. 173, record lk-0f34bbf3-aa94-463e-917d-c49eef4ef87d) was repealed from 1 April 2024.","LR5 improvement 2026-12-24: added the steps of art. 3.90, the trigger of art. 1.46, the first notice of art. 1.39, the meaning of emergency (art. 1.44), the counting of days (art. 1.3), the cases of ground 8° found in the regulation, the rules on missing contracts and the winter period, and the scope under art. 4.35.","LR5 improvement 2026-12-24: the added articles were compared in Dutch and French in the coordinated texts and, in Dutch, with the page images of the Gazette of 18 March 2024 (PDF pages 12, 20, 27, 28, 39, 41, 43, 56, 64-66, 84, 85, 101 and 117). They say the same in substance, except: art. 3.27bis on storage units was added later; the Dutch text of art. 3.25, § 4 then named only charging points, while the French text already named decentralised production; and arts. 1.23 and 1.24 were reworded, but the access point was already not put out of service in the winter period.","Research record only: not legal advice, no executable rule, no compliance conclusion or government submission. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e9","e10"],"note":"Brugel decision 259 of 21 February 2024, arts. 2-3: the regulation replaces all earlier versions from 1 April 2024."},"applicationUntil":{"status":"UNKNOWN","note":"No end date is stated in the coordinated text at 1 April 2026."},"verifiedOn":"2026-12-24"},"lifecycle":{"state":"ACTIVE","reason":"New record for issue #630; the older record on the 2018 regulation describes repealed law."}}
```

## lk-37b06ff4-9670-4afe-a6dc-a6dd64046e00

- inputSha256: `4bf04349449517ae7482ddc32edd310e29826af7f92b21146ae2f6cb1e952d48`
- dependencyDigests: `{}`
- passages: brugel-electricity-technical-regulation-2026-nl/p-0b3f448c48805de03f0e45d5 (context), brugel-electricity-technical-regulation-2026-nl/p-f428d6e384cf5264dbc48680 (cited), brugel-electricity-technical-regulation-2026-nl/p-d3c53c6dfcc1507550003e08 (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-bbf026c99493ccca4e4f592d (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-cfe583f39da86aa4e6c7f8b8 (cited), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-67085946927af8f8c4be8b04 (context), brugel-decision-259-2024-electricity-technical-regulation/p-2a1a123a1f9b4e10779e453d (context), brugel-decision-259-2024-electricity-technical-regulation/p-17d2836c3b9426565496717f (cited), brugel-decision-259-2024-electricity-technical-regulation/p-1b89c597002ad74e646eaa96 (cited), brugel-decision-259-2024-electricity-technical-regulation/p-3e44f42e476d713c1dc3057e (context), brugel-electricity-technical-regulation-2026-nl/p-74913edd4f1b085fd443c19c (cited), brugel-electricity-technical-regulation-2026-nl/p-ce68fe99c0db777e5041c3d9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-37b06ff4-9670-4afe-a6dc-a6dd64046e00","kind":"financial","title":"Brussels electricity distribution technical regulation (approved by Brugel decision 259, in force since 1 April 2024; coordinated text at 1 April 2026) art. 4.34, § 6: unless laws or regulations provide otherwise, the network user bears the costs of closing the meter and of any additional measures the distribution network operator must take because access is not given voluntarily; if the user is unknown, the owner of the dwelling or installation connected to the access point bears them","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-f428d6e384cf5264dbc48680","quote":"§6. Tenzij anders bepaald door de wet- of regelgeving, draagt de distributienetgebruiker de kosten voor het\nsluiten van de meter en alle eventuele bijkomende maatregelen die de distributienetbeheerder hiertoe moet\nnemen als er geen spontane toegang wordt verleend.\nIndien de distributienetgebruiker onbekend is, worden de in alinea 1 bedoelde kosten gedragen door de\neigenaar van de woning of installatie die op het toegangspunt is aangesloten."},{"id":"e2","sourceId":"brussels-electricity-technical-regulation-coordinated-2026-04-01","passageId":"p-cfe583f39da86aa4e6c7f8b8","quote":"§6. Sauf dispositions légales ou réglementaires contraires, l'utilisateur du réseau de distribution prend en\ncharge les coûts de la fermeture du compteur et des éventuelles mesures complémentaires que le\ngestionnaire du réseau de distribution doit prendre à cet effet si l'accès spontané n'est pas accordé.\nSi l’utilisateur du réseau de distribution n'est pas connu, les coûts visés à l’alinéa 1er sont à charge du\npropriétaire du logement ou de l'installation raccordé(e) au point d'accès."},{"id":"e3","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-17d2836c3b9426565496717f","quote":"Article 2 : D’abroger toutes les précédentes versions des règlements techniques et de les\nremplacer par celui-ci dès son entrée en vigueur ;"},{"id":"e4","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-1b89c597002ad74e646eaa96","quote":"Article 3 : Que le règlement technique entre en vigueur le 1er avril 2024 ;"},{"id":"e5","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-74913edd4f1b085fd443c19c","quote":"Gecoördineerde versie bijgewerkt op 1 april 2026\nDe oorspronkelijke versie is het Technisch reglement voor het beheer van het distributienet voor elektriciteit in het\nBrussels Hoofdstedelijk Gewest en de toegang ertoe, opgesteld op basis van artikel 9ter, eerste lid, van de\nordonnantie van 19 juli 2001 betreffende de organisatie van de elektriciteitsmarkt in het Brussels Hoofdstedelijk\nGewest, goedgekeurd door BRUGEL (beslissing nr. 259 van 21 februari 2024, Belgisch Staatsblad, 18 maart 2024).\nDe wijzigingen aan het technisch reglement aangebracht door beslissing nr. 305 van BRUGEL van 18 december 2024\nstaan tussen vierkante haken [xxx].\nDe wijzigingen aan het technisch reglement aangebracht door beslissing nr. 380 van BRUGEL van 26 februari 2026\nstaan tussen dubbele haken [[xxx]]."}],"actor":{"text":"The network user; if the user is unknown, the owner of the dwelling or installation connected to the access point.","evidenceIds":["e1","e2"]},"action":{"text":"Bear the costs of closing the meter and of any additional measures the operator must take for that purpose if access is not given voluntarily.","evidenceIds":["e1","e2"]},"conditions":[{"text":"For the owner: the network user is not known.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Laws or regulations may provide otherwise.","evidenceIds":["e1","e2"]}],"timing":[{"text":"In force since 1 April 2024. The coordinated text at 1 April 2026 marks no change to this provision.","evidenceIds":["e3","e4","e5"]}],"limitations":["Text basis: the coordinated versions updated to 1 April 2026, Dutch from Brugel and French from Sibelga. They are coordinations, not the Gazette text. They mark changes by Brugel decisions 305 (2024) and 380 (2026) with brackets; no bracket stands in the quoted provision. The Gazette of 18 March 2024 (archived PDF, pages 32521-32522 in Dutch and 32696-32697 in French) has no usable text layer; its page images were read by eye by the author and show the same rule. The binding text cannot be quoted by the index.","The Ordinance of 19 July 2001 on the Brussels electricity market is not archived. Its definitions apply to the regulation (art. 1.2, § 1) and it may contain stricter or protective rules; their effect on this rule is UNKNOWN.","It is not clear whether the condition \"if access is not given voluntarily\" covers only the additional measures or also the closing of the meter itself. The provisions that may provide otherwise were not researched.","The amounts are in the tariffs of the network operator, which were not researched.","The 2018 rule (art. 173, record lk-0f34bbf3-aa94-463e-917d-c49eef4ef87d) was repealed from 1 April 2024.","Research record only: not legal advice, no executable rule, no compliance conclusion or government submission. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e3","e4"],"note":"Brugel decision 259 of 21 February 2024, arts. 2-3: the regulation replaces all earlier versions from 1 April 2024."},"applicationUntil":{"status":"UNKNOWN","note":"No end date is stated in the coordinated text at 1 April 2026."},"verifiedOn":"2026-12-23"},"lifecycle":{"state":"ACTIVE","reason":"New record for issue #630; the older record on the 2018 regulation describes repealed law."}}
```

## lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e

- inputSha256: `5759fafb8f4784648b5dc8f457f23777737550fda46a28f5f12d7a0c7abc6a27`
- dependencyDigests: `{}`
- passages: brugel-electricity-technical-regulation-2026-nl/p-12b10edbf746057a4d6472de (context), brugel-electricity-technical-regulation-2026-nl/p-2db110df700d325e4fb1baaf (cited), brugel-electricity-technical-regulation-2026-nl/p-e49169490103edbd451ff00a (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-0741f46429f672dda1663974 (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-5079bb0cadb4fd9f822eac65 (cited), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-7f6f6ba9b9b29fb7c3116ff7 (context), brugel-decision-259-2024-electricity-technical-regulation/p-2a1a123a1f9b4e10779e453d (context), brugel-decision-259-2024-electricity-technical-regulation/p-17d2836c3b9426565496717f (cited), brugel-decision-259-2024-electricity-technical-regulation/p-1b89c597002ad74e646eaa96 (cited), brugel-decision-259-2024-electricity-technical-regulation/p-3e44f42e476d713c1dc3057e (context), brugel-electricity-technical-regulation-2026-nl/p-74913edd4f1b085fd443c19c (cited), brugel-electricity-technical-regulation-2026-nl/p-ce68fe99c0db777e5041c3d9 (context), brugel-electricity-technical-regulation-2026-nl/p-c7c4e672b680fe372aa41b9d (context), brugel-electricity-technical-regulation-2026-nl/p-39b3509103fe2b07922847f1 (cited), brugel-electricity-technical-regulation-2026-nl/p-a7402626a7aa1de16f546537 (cited), brugel-electricity-technical-regulation-2026-nl/p-4d3de3d5c1dbecfe85104ff2 (context), brugel-electricity-technical-regulation-2026-nl/p-7f2658ca4e8441e0faec9a24 (context), brugel-electricity-technical-regulation-2026-nl/p-059d551a609cfba46cab18a3 (cited), brugel-electricity-technical-regulation-2026-nl/p-668a9bec97d7aebe5889a1f3 (cited), brugel-electricity-technical-regulation-2026-nl/p-fd75fe52685602278ee619c5 (context), brugel-electricity-technical-regulation-2026-nl/p-93b070bf49f41ca7f8ab7d59 (context), brugel-electricity-technical-regulation-2026-nl/p-491d0a61edc1aa56c616d441 (cited), brugel-electricity-technical-regulation-2026-nl/p-1f65263493a1bc6ba7abd18a (context), brugel-electricity-technical-regulation-2026-nl/p-573a34945c67ebbcc91ed2d8 (context), brugel-electricity-technical-regulation-2026-nl/p-b0cfc72c09579b04eb5fc045 (cited), brugel-electricity-technical-regulation-2026-nl/p-58a8941083c9e7b3b8d0f649 (context), brugel-electricity-technical-regulation-2026-nl/p-274b0f7c2cba6a03305f4621 (context), brugel-electricity-technical-regulation-2026-nl/p-758583baa56148ed99e9b32d (cited), brugel-electricity-technical-regulation-2026-nl/p-7ae94cfe21b0ed7f88586bbc (context), brugel-electricity-technical-regulation-2026-nl/p-433038ab3a6c32800fd2e397 (context), brugel-electricity-technical-regulation-2026-nl/p-f5669cfa28896a5375251861 (cited), brugel-electricity-technical-regulation-2026-nl/p-bbe9cebee81a9dd43305ae03 (context), brugel-electricity-technical-regulation-2026-nl/p-06dd97e1a5b0fe92c182a134 (context), brugel-electricity-technical-regulation-2026-nl/p-36d8d4ecfcf449e5011831da (cited), brugel-electricity-technical-regulation-2026-nl/p-02f853e1670fc5837b0aa857 (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-5b851650ed51fbc4f4255e6f (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-7af11e3bf430f7667f239dc4 (cited), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-f65fa93c739ee0051069aad1 (context), brugel-electricity-technical-regulation-2026-nl/p-da35b3d05e6b61ffdd0e4656 (context), brugel-electricity-technical-regulation-2026-nl/p-837960fe770916d51f5345b4 (cited), brugel-electricity-technical-regulation-2026-nl/p-c2d255e6ab6ba8b42c6efb3f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e","kind":"threshold","title":"Brussels electricity distribution technical regulation (approved by Brugel decision 259, in force since 1 April 2024; coordinated text at 1 April 2026) art. 3.21, first paragraph: the branch cable on private land may not be longer than ten metres; if it is, either the meter or meters are placed at the street front in a specific cabinet, or they are placed in the building and the distribution network operator installs a cabinet with fuses to protect the branch","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-2db110df700d325e4fb1baaf","quote":"Art. 3.21. De aftakkingskabels op een privéterrein mag niet langer dan tien meter zijn. Als dit het geval\nis, zijn er twee oplossingen:\n- de meter(s) worden aan de straatkant geïnstalleerd in een speciale kast ;\n- de meter(s) worden in het gebouw geplaatst. In dit geval, installeert de distributienetbeheerder een\nkast met zekeringen voor de bescherming van de aftakking."},{"id":"e2","sourceId":"brussels-electricity-technical-regulation-coordinated-2026-04-01","passageId":"p-5079bb0cadb4fd9f822eac65","quote":"Art. 3.21. La longueur du câble de branchement en site privatif ne peut excéder dix mètres. Si c’est le\ncas, il y a deux solutions:\n- Le ou les compteurs sont installés à front de rue dans une armoire spécifique ;\n- Le ou les compteurs sont placés dans l’immeuble. Dans ce cas, le gestionnaire du réseau de\ndistribution installe une armoire équipée de fusibles pour la protection du branchement."},{"id":"e3","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-17d2836c3b9426565496717f","quote":"Article 2 : D’abroger toutes les précédentes versions des règlements techniques et de les\nremplacer par celui-ci dès son entrée en vigueur ;"},{"id":"e4","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-1b89c597002ad74e646eaa96","quote":"Article 3 : Que le règlement technique entre en vigueur le 1er avril 2024 ;"},{"id":"e5","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-74913edd4f1b085fd443c19c","quote":"Gecoördineerde versie bijgewerkt op 1 april 2026\nDe oorspronkelijke versie is het Technisch reglement voor het beheer van het distributienet voor elektriciteit in het\nBrussels Hoofdstedelijk Gewest en de toegang ertoe, opgesteld op basis van artikel 9ter, eerste lid, van de\nordonnantie van 19 juli 2001 betreffende de organisatie van de elektriciteitsmarkt in het Brussels Hoofdstedelijk\nGewest, goedgekeurd door BRUGEL (beslissing nr. 259 van 21 februari 2024, Belgisch Staatsblad, 18 maart 2024).\nDe wijzigingen aan het technisch reglement aangebracht door beslissing nr. 305 van BRUGEL van 18 december 2024\nstaan tussen vierkante haken [xxx].\nDe wijzigingen aan het technisch reglement aangebracht door beslissing nr. 380 van BRUGEL van 26 februari 2026\nstaan tussen dubbele haken [[xxx]]."},{"id":"e6","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-39b3509103fe2b07922847f1","quote":"Art. 3.2. Ongeacht de tussenkomst van de distributienetgebruiker in de kosten is de\ndistributienetbeheerder eigenaar van de aansluiting en van de meetinrichting die op de markt wordt\ngebruikt."},{"id":"e7","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-a7402626a7aa1de16f546537","quote":"Art. 3.3. §1. Behoudens bijzondere wettelijke of reglementaire bepaling is de\ndistributienetbeheerder als enige gemachtigd om de inrichtingen waarvan hij eigenaar is, aan te leggen, aan\nte passen, te verplaatsen, te vervangen, te verwijderen, te onderhouden en uit te baten."},{"id":"e8","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-059d551a609cfba46cab18a3","quote":"Art. 3.63. De aansluitingswerken worden uitgevoerd onder de verantwoordelijkheid van de\ndistributienetbeheerder, in overleg met de eigenaar van het gebouw of de distributienetgebruiker,\nafhankelijk van de aard van het vereiste werk.\nAlle of een deel van de voorbereidende of afrondende werken op privéterrein, met uitzondering van het\nrealiseren van de aftakking, mogen echter worden uitgevoerd door de eigenaar van het betreffende gebouw.\nDit werk wordt gespecificeerd in het aansluitingsproject of in de aansluitingsofferte. Desgevallend moet de\neigenaar van het betrokken gebouw de veiligheidsmaatregelen van de distributienetbeheerder naleven."},{"id":"e9","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-668a9bec97d7aebe5889a1f3","quote":"Art. 3.64. Het tracé van de aansluiting alsmede de opstelling en de kenmerken van de samenstellende\ndelen worden door de distributienetbeheerder goedgekeurd zodat de algemene veiligheid en de normale\nwerking van de deelelementen van de aansluiting gewaarborgd zijn en dat de opname van de\nverbruiksmeters, het toezicht, het nazicht en het onderhoud gemakkelijk kunnen geschieden."},{"id":"e10","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-491d0a61edc1aa56c616d441","quote":"Daartoe is hij als enige gemachtigd om de meetinrichtingen te plaatsen, te exploiteren, ook op afstand, te\nonderhouden, aan te passen of te vervangen"},{"id":"e11","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-b0cfc72c09579b04eb5fc045","quote":"Afdeling 1.6. Regels die van toepassing zijn op elke aansluiting en op installaties van de\ndistributienetgebruiker"},{"id":"e12","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-758583baa56148ed99e9b32d","quote":"Art. 3.110. De overeenkomsten met betrekking tot een aansluiting die afgesloten zijn vóór het in voege\ntreden van voorliggend Technisch Reglement, blijven van toepassing in de mate waarin zij niet in tegenstrijd\nzijn met het technisch reglement en zolang er geen aansluitingscontract voor in de plaats is gekomen."},{"id":"e13","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-f5669cfa28896a5375251861","quote":"§3. De distributienetbeheerder is als enige gemachtigd om te oordelen of de ouderdom van een aansluiting\nde vernieuwing ervan vereist.\nDe vernieuwing van aansluitingsinstallaties wegens ouderdom wordt ten laste genomen volgens de\ngeldende tarieven. De distributienetbeheerder bepaalt de kenmerken van de nieuwe aansluiting, die niet\ndezelfde hoeven te zijn als van de bestaande aansluiting."},{"id":"e14","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-36d8d4ecfcf449e5011831da","quote":"§ 4. Behoudens uitdrukkelijke andersluidende toestemming vanwege de distributienetbeheerder is de\nlengte van het distributienet op de privéterrein beperkt tot tien meter per kabel, te rekenen vanaf de\nscheidingsgrens met de openbare weg."},{"id":"e15","sourceId":"brussels-electricity-technical-regulation-coordinated-2026-04-01","passageId":"p-7af11e3bf430f7667f239dc4","quote":"§ 4. Sauf accord exprès du gestionnaire du réseau de distribution, la longueur du raccordement en domaine\nprivé est limitée à dix mètres, calculés à partir de la limite de séparation avec la voie publique."},{"id":"e16","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-837960fe770916d51f5345b4","quote":"Behoudens uitdrukkelijke andersluidende toestemming vanwege de distributienetbeheerder is de lengte\nvan de aansluiting op de privélocatie beperkt tot tien meter per kabel, te rekenen vanaf de scheidingsgrens\nmet de openbare weg."}],"actor":{"text":"The distribution network operator. Art. 3.21 itself names it only for the fuse cabinet of the second solution, but the rest follows from other articles of the regulation. The operator owns the connection and the metering equipment, whatever the network user contributes to the costs (art. 3.2). Subject to special legal or regulatory provisions, only the operator may lay, adapt, move, replace or remove the equipment it owns (art. 3.3, § 1), and only the operator may install metering equipment (art. 5.2, § 2). Works on low-voltage connections are done under the operator's responsibility; the owner of the building may do preparatory or finishing works on private land, as specified in the connection project or offer, but not the branch itself (art. 3.63). The operator approves the route of the connection and the arrangement of its parts (art. 3.64).","evidenceIds":["e1","e2","e6","e7","e8","e9","e10"]},"action":{"text":"Keep the branch cable on private land to at most ten metres; above that length, use one of the two solutions: meters at the street front in a specific cabinet, or meters in the building with a fuse cabinet installed by the network operator.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The article stands in section 1.6, whose heading says that its rules apply to every connection. It states no exception for a type of connection.","evidenceIds":["e1","e11"]}],"timing":[{"text":"In force since 1 April 2024. The coordinated text at 1 April 2026 marks no change to this provision.","evidenceIds":["e3","e4","e5"]},{"text":"Older connections: agreements on a connection made before the regulation took effect stay in force as far as they do not conflict with it and until a connection contract replaces them (art. 3.110). When a low-voltage connection is renewed because of its age, the operator sets the features of the new connection, which need not be those of the existing one (art. 3.80, § 3).","evidenceIds":["e12","e13"]}],"quantities":[{"text":"Ten metres of branch cable on private land.","evidenceIds":["e1","e2"]},{"text":"Separate ten-metre limits, not to be confused with this one, are measured from the boundary with the public road and yield to the operator's express agreement: art. 3.13, § 4 (in Dutch for the distribution network, per cable; in French for the connection) and art. 3.11, second paragraph (high-voltage connection, per cable). Art. 3.21 states neither that measuring point nor that exception.","evidenceIds":["e1","e2","e14","e15","e16"]}],"limitations":["Text basis: the coordinated versions updated to 1 April 2026, Dutch from Brugel and French from Sibelga. They are coordinations, not the Gazette text. They mark changes by Brugel decisions 305 (2024) and 380 (2026) with brackets; no bracket stands in art. 3.21. The Gazette of 18 March 2024 (archived PDF, pages 32485 in Dutch and 32660 in French) has no usable text layer; its page images were read by eye by the author and show the same rule. The binding text cannot be quoted by the index.","The Ordinance of 19 July 2001 on the Brussels electricity market is not archived. Its definitions apply to the regulation (art. 1.2, § 1) and it may contain stricter or protective rules; their effect on this rule is UNKNOWN.","\"Site privatif\" / \"privéterrein\" is not defined as such, and art. 3.21 does not state from which point the ten metres are measured. Which of the two solutions is used, and who chooses, is not stated; the operator's approval under art. 3.64 is the only related rule found.","Arts. 3.13, § 4 and 3.21 overlap in the French text, where § 4 limits \"la longueur du raccordement\"; the Dutch text of § 4 limits \"de lengte van het distributienet\". The same difference stands in the Gazette. How the express agreement under art. 3.13, § 4 relates to art. 3.21, which has no such exception, is UNKNOWN.","Whether an existing cable longer than ten metres, laid before 1 April 2024, must be adapted is not stated: art. 3.110 speaks only of agreements. This stays UNKNOWN.","Separate duty, not part of this rule: the operator may require the owner of the building to drill the wall and dig the trench for the cable of a low-voltage connection, following the operator's instructions (art. 3.65).","Private networks have their own chapter (arts. 3.98-3.109), which was not analysed for this rule.","The 2018 rule (art. 81bis, record lk-34e5b890-8383-4df1-a88d-968e0ec3910f) used 25 metres and put the cost on the network operator; it no longer applies.","LR5 improvement 2026-12-24: added who carries out the works (arts. 3.2, 3.3, 3.63, 3.64 and 5.2), the scope of section 1.6, the rules on older connections (arts. 3.80 and 3.110) and the separate ten-metre limits (arts. 3.11 and 3.13). The earlier text left open who installs the street-front cabinet.","LR5 improvement 2026-12-24: the added articles were compared in Dutch and French in the coordinated texts and, in Dutch, with the page images of the Gazette of 18 March 2024 (PDF pages 56, 60-62, 77, 82, 88 and 114), which say the same in substance. The Dutch Gazette numbers arts. 3.80 and 3.110 as 3.76 and 3.106.","Research record only: not legal advice, no executable rule, no compliance conclusion or government submission. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e3","e4"],"note":"Brugel decision 259 of 21 February 2024, arts. 2-3: the regulation replaces all earlier versions from 1 April 2024."},"applicationUntil":{"status":"UNKNOWN","note":"No end date is stated in the coordinated text at 1 April 2026."},"verifiedOn":"2026-12-24"},"lifecycle":{"state":"ACTIVE","reason":"New record for issue #630; the older record on the 2018 regulation describes repealed law."}}
```

## lk-6edb38a2-4a41-4257-8752-e3d75a985c11

- inputSha256: `4d7cba0a59025b357c5ed91708e4f42c158b45ede73f82f69d7d93f2f9239155`
- dependencyDigests: `{"lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e": "5759fafb8f4784648b5dc8f457f23777737550fda46a28f5f12d7a0c7abc6a27"}`
- passages: brugel-electricity-technical-regulation-2026-nl/p-12b10edbf746057a4d6472de (context), brugel-electricity-technical-regulation-2026-nl/p-2db110df700d325e4fb1baaf (cited), brugel-electricity-technical-regulation-2026-nl/p-e49169490103edbd451ff00a (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-0741f46429f672dda1663974 (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-5079bb0cadb4fd9f822eac65 (cited), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-7f6f6ba9b9b29fb7c3116ff7 (context), brugel-decision-259-2024-electricity-technical-regulation/p-2a1a123a1f9b4e10779e453d (context), brugel-decision-259-2024-electricity-technical-regulation/p-17d2836c3b9426565496717f (cited), brugel-decision-259-2024-electricity-technical-regulation/p-1b89c597002ad74e646eaa96 (cited), brugel-decision-259-2024-electricity-technical-regulation/p-3e44f42e476d713c1dc3057e (context), brugel-electricity-technical-regulation-2026-nl/p-74913edd4f1b085fd443c19c (cited), brugel-electricity-technical-regulation-2026-nl/p-ce68fe99c0db777e5041c3d9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6edb38a2-4a41-4257-8752-e3d75a985c11","kind":"financial","title":"Brussels electricity distribution technical regulation (approved by Brugel decision 259, in force since 1 April 2024; coordinated text at 1 April 2026) art. 3.21, last paragraph: the network user bears the cost of placing the cabinet that is needed when the branch cable on private land is longer than ten metres","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-2db110df700d325e4fb1baaf","quote":"De installatiekosten komen ten laste van de distributienetgebruiker."},{"id":"e2","sourceId":"brussels-electricity-technical-regulation-coordinated-2026-04-01","passageId":"p-5079bb0cadb4fd9f822eac65","quote":"Les frais de placement de cette armoire sont à la charge de l’utilisateur du réseau de distribution."},{"id":"e3","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-2db110df700d325e4fb1baaf","quote":"Art. 3.21. De aftakkingskabels op een privéterrein mag niet langer dan tien meter zijn. Als dit het geval\nis, zijn er twee oplossingen:\n- de meter(s) worden aan de straatkant geïnstalleerd in een speciale kast ;\n- de meter(s) worden in het gebouw geplaatst. In dit geval, installeert de distributienetbeheerder een\nkast met zekeringen voor de bescherming van de aftakking."},{"id":"e4","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-17d2836c3b9426565496717f","quote":"Article 2 : D’abroger toutes les précédentes versions des règlements techniques et de les\nremplacer par celui-ci dès son entrée en vigueur ;"},{"id":"e5","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-1b89c597002ad74e646eaa96","quote":"Article 3 : Que le règlement technique entre en vigueur le 1er avril 2024 ;"},{"id":"e6","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-74913edd4f1b085fd443c19c","quote":"Gecoördineerde versie bijgewerkt op 1 april 2026\nDe oorspronkelijke versie is het Technisch reglement voor het beheer van het distributienet voor elektriciteit in het\nBrussels Hoofdstedelijk Gewest en de toegang ertoe, opgesteld op basis van artikel 9ter, eerste lid, van de\nordonnantie van 19 juli 2001 betreffende de organisatie van de elektriciteitsmarkt in het Brussels Hoofdstedelijk\nGewest, goedgekeurd door BRUGEL (beslissing nr. 259 van 21 februari 2024, Belgisch Staatsblad, 18 maart 2024).\nDe wijzigingen aan het technisch reglement aangebracht door beslissing nr. 305 van BRUGEL van 18 december 2024\nstaan tussen vierkante haken [xxx].\nDe wijzigingen aan het technisch reglement aangebracht door beslissing nr. 380 van BRUGEL van 26 februari 2026\nstaan tussen dubbele haken [[xxx]]."}],"actor":{"text":"The distribution network user.","evidenceIds":["e1","e2"]},"action":{"text":"Bear the placement cost of the cabinet.","evidenceIds":["e1","e2"]},"conditions":[{"text":"A cabinet is placed because the branch cable on private land is longer than ten metres.","evidenceIds":["e3"]}],"timing":[{"text":"In force since 1 April 2024. The coordinated text at 1 April 2026 marks no change to this provision.","evidenceIds":["e4","e5","e6"]}],"limitations":["Text basis: the coordinated versions updated to 1 April 2026, Dutch from Brugel and French from Sibelga. They are coordinations, not the Gazette text. They mark changes by Brugel decisions 305 (2024) and 380 (2026) with brackets; no bracket stands in the quoted provision. The Gazette of 18 March 2024 (archived PDF, pages 32485 in Dutch and 32660 in French) has no usable text layer; its page images were read by eye by the author and show the same rule. The binding text cannot be quoted by the index.","The Ordinance of 19 July 2001 on the Brussels electricity market is not archived. Its definitions apply to the regulation (art. 1.2, § 1) and it may contain stricter or protective rules; their effect on this rule is UNKNOWN.","The French text says \"the placement costs of this cabinet\"; the Dutch text says only \"the installation costs\". The narrower French wording is followed here. The text speaks of the cabinet \"referred to in the first paragraph\", but that paragraph names two: the cabinet with the meters at the street front and the fuse cabinet of the network operator. Whether one or both are meant is UNKNOWN.","The amount is not in the article; the tariffs of the network operator were not researched. How the cost is divided between an owner, a client and a contractor is a matter of contract.","The 2018 rule (art. 81bis, record lk-34e5b890-8383-4df1-a88d-968e0ec3910f) used 25 metres and put the cost on the network operator; it no longer applies.","Research record only: not legal advice, no executable rule, no compliance conclusion or government submission. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e4","e5"],"note":"Brugel decision 259 of 21 February 2024, arts. 2-3: the regulation replaces all earlier versions from 1 April 2024."},"applicationUntil":{"status":"UNKNOWN","note":"No end date is stated in the coordinated text at 1 April 2026."},"verifiedOn":"2026-12-23"},"relationships":[{"type":"DEPENDS_ON","target":"lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e","evidenceIds":["e3"],"note":"The cost arises only where the ten-metre limit of the first paragraph is exceeded."}],"lifecycle":{"state":"ACTIVE","reason":"New record for issue #630; the older record on the 2018 regulation describes repealed law."}}
```

## lk-79ef2d3c-b5ac-4f94-b794-1dd29f028f18

- inputSha256: `28addedea4f099d7ad4b96d8e5a2365bf0ad3dfb67b357e87d5a812e5f29c37f`
- dependencyDigests: `{"lk-3564fd64-75b1-475a-93a3-6018870a2914": "5fbae78834e397079ba71a46a025f9616fcdd6168aae36fd336d370f7bb1df51"}`
- passages: brugel-electricity-technical-regulation-2026-nl/p-8449faa37da8f4b1bfd87fb1 (context), brugel-electricity-technical-regulation-2026-nl/p-0ee74868837fda991d3f1c80 (cited), brugel-electricity-technical-regulation-2026-nl/p-0b3f448c48805de03f0e45d5 (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-9b67d9dca12ccd6c16614325 (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-ac28e485b553b6978a2f544a (cited), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-bbf026c99493ccca4e4f592d (context), brugel-electricity-technical-regulation-2026-nl/p-6d09216cc22d4464ae87c9ec (context), brugel-electricity-technical-regulation-2026-nl/p-80c633dee1a7ecf29befe8e8 (cited), brugel-electricity-technical-regulation-2026-nl/p-86c4344940f90e0ee1569bc0 (context), brugel-decision-259-2024-electricity-technical-regulation/p-2a1a123a1f9b4e10779e453d (context), brugel-decision-259-2024-electricity-technical-regulation/p-17d2836c3b9426565496717f (cited), brugel-decision-259-2024-electricity-technical-regulation/p-1b89c597002ad74e646eaa96 (cited), brugel-decision-259-2024-electricity-technical-regulation/p-3e44f42e476d713c1dc3057e (context), brugel-electricity-technical-regulation-2026-nl/p-74913edd4f1b085fd443c19c (cited), brugel-electricity-technical-regulation-2026-nl/p-ce68fe99c0db777e5041c3d9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-79ef2d3c-b5ac-4f94-b794-1dd29f028f18","kind":"financial","title":"Brussels electricity distribution technical regulation (approved by Brugel decision 259, in force since 1 April 2024; coordinated text at 1 April 2026) art. 4.34, § 4: the costs of suspending and restoring access are borne by the network user or the access holder, whichever caused the suspension, under the applicable tariffs; in all other cases the distribution network operator bears them","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-0ee74868837fda991d3f1c80","quote":"§4. De kosten voor het opschorten en herstellen van de toegang zijn voor rekening van de\ndistributienetgebruiker of de toegangsgerechtigde in kwestie, naargelang van het geval, wanneer de"},{"id":"e2","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-0ee74868837fda991d3f1c80","quote":"opschorting aan één van beide te wijten is, overeenkomstig de geldende tarieven. In de andere gevallen zijn\nkosten voor rekening van de distributienetbeheerder."},{"id":"e3","sourceId":"brussels-electricity-technical-regulation-coordinated-2026-04-01","passageId":"p-ac28e485b553b6978a2f544a","quote":"§4. Les frais de suspension d’accès et de son rétablissement sont à la charge de l’utilisateur du réseau de\ndistribution concerné ou du détenteur d’accès, selon le cas, concerné lorsque la suspension est due à son\nfait, conformément aux tarifs applicables. Dans les autres cas, les frais sont à la charge du gestionnaire du\nréseau de distribution."},{"id":"e4","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-80c633dee1a7ecf29befe8e8","quote":"Art. 4.34. §1. De distributienetbeheerder mag, op eigen initiatief of op vraag van de\ntoegangsgerechtigde, de toegang van de distributienetgebruiker tot het distributienet tot het distributienet\nin de volgende gevallen geheel of gedeeltelijk opschorten:\n1° krachtens het toegangscontract;\n2° in noodsituaties;\n3° indien de veiligheid, betrouwbaarheid, efficiëntie van het distributienet of de veiligheid van\npersonen of goederen in gevaar zijn, onder meer doordat de werken zoals beoogd in Art. 1.39, Art.\n1.46, Art. 3.90 en Art. 3.92 niet binnen de toegedeelde termijn uitgevoerd werden;\n4° wanneer het vermogen dat werkelijk door een op hoogspanning aangesloten\ndistributienetgebruiker afgenomen of geïnjecteerd wordt, het aansluitingsvermogen bij herhaling\nmet meer dan 10% overschrijdt. Indien het schijnbaar vermogen niet wordt gemeten, wordt\nrekening gehouden met een vermogensfactor (cos phi) van 0,9;\n5° onverminderd de toepasselijke ordonnanties, wanneer een distributienetgebruiker of diens\ntoegangsgerechtigde, na ingebrekestelling waarin een redelijke regularisatietermijn vastgelegd\nwordt, zijn financiële verplichtingen tegenover de distributienetbeheerder niet nakomt;\n6° onverminderd de toepasselijke ordonnanties, wanneer de distributienetbeheerder een manipulatie\nof aantasting van de integriteit van de meetinrichting of aansluitapparatuur vaststelt;\n7° wanneer de distributienetgebruiker nalaat een leveringscontract terugkoopcontract voor\nelektriciteit af te sluiten met een toegangsgerechtigde en/of dergelijk contract voor te leggen. De\ndistributienetbeheerder vraagt de distributienetgebruiker eerst om zijn toestand te regulariseren;"},{"id":"e5","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-17d2836c3b9426565496717f","quote":"Article 2 : D’abroger toutes les précédentes versions des règlements techniques et de les\nremplacer par celui-ci dès son entrée en vigueur ;"},{"id":"e6","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-1b89c597002ad74e646eaa96","quote":"Article 3 : Que le règlement technique entre en vigueur le 1er avril 2024 ;"},{"id":"e7","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-74913edd4f1b085fd443c19c","quote":"Gecoördineerde versie bijgewerkt op 1 april 2026\nDe oorspronkelijke versie is het Technisch reglement voor het beheer van het distributienet voor elektriciteit in het\nBrussels Hoofdstedelijk Gewest en de toegang ertoe, opgesteld op basis van artikel 9ter, eerste lid, van de\nordonnantie van 19 juli 2001 betreffende de organisatie van de elektriciteitsmarkt in het Brussels Hoofdstedelijk\nGewest, goedgekeurd door BRUGEL (beslissing nr. 259 van 21 februari 2024, Belgisch Staatsblad, 18 maart 2024).\nDe wijzigingen aan het technisch reglement aangebracht door beslissing nr. 305 van BRUGEL van 18 december 2024\nstaan tussen vierkante haken [xxx].\nDe wijzigingen aan het technisch reglement aangebracht door beslissing nr. 380 van BRUGEL van 26 februari 2026\nstaan tussen dubbele haken [[xxx]]."}],"actor":{"text":"The network user or the access holder to whom the suspension is due; otherwise the distribution network operator.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Bear the costs of suspending and restoring access.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"For the user or access holder: the suspension is due to them.","evidenceIds":["e2","e3"]},{"text":"The costs follow the applicable tariffs.","evidenceIds":["e2","e3"]}],"timing":[{"text":"In force since 1 April 2024. The coordinated text at 1 April 2026 marks no change to this provision.","evidenceIds":["e5","e6","e7"]}],"limitations":["Text basis: the coordinated versions updated to 1 April 2026, Dutch from Brugel and French from Sibelga. They are coordinations, not the Gazette text. They mark changes by Brugel decisions 305 (2024) and 380 (2026) with brackets; no bracket stands in the quoted provision. The Gazette of 18 March 2024 (archived PDF, pages 32521-32522 in Dutch and 32696-32697 in French) has no usable text layer; its page images were read by eye by the author and show the same rule. The binding text cannot be quoted by the index.","The Ordinance of 19 July 2001 on the Brussels electricity market is not archived. Its definitions apply to the regulation (art. 1.2, § 1) and it may contain stricter or protective rules; their effect on this rule is UNKNOWN.","The amounts are in the tariffs of the network operator, which were not researched. The costs of closing the meter when access to the installations is refused have their own rule in § 6.","The 2018 rule (art. 173, record lk-0f34bbf3-aa94-463e-917d-c49eef4ef87d) was repealed from 1 April 2024.","Research record only: not legal advice, no executable rule, no compliance conclusion or government submission. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e5","e6"],"note":"Brugel decision 259 of 21 February 2024, arts. 2-3: the regulation replaces all earlier versions from 1 April 2024."},"applicationUntil":{"status":"UNKNOWN","note":"No end date is stated in the coordinated text at 1 April 2026."},"verifiedOn":"2026-12-23"},"relationships":[{"type":"DEPENDS_ON","target":"lk-3564fd64-75b1-475a-93a3-6018870a2914","evidenceIds":["e4"],"note":"Applies to a suspension of access decided under § 1."}],"lifecycle":{"state":"ACTIVE","reason":"New record for issue #630; the older record on the 2018 regulation describes repealed law."}}
```

## lk-94d8a8fa-22be-439f-99d1-666411ab366c

- inputSha256: `cf6623e8f74f4973814c1c1fddd7c36c998f2de627f7e1e053491991b103e6dd`
- dependencyDigests: `{"lk-3564fd64-75b1-475a-93a3-6018870a2914": "5fbae78834e397079ba71a46a025f9616fcdd6168aae36fd336d370f7bb1df51"}`
- passages: brugel-electricity-technical-regulation-2026-nl/p-0ee74868837fda991d3f1c80 (context), brugel-electricity-technical-regulation-2026-nl/p-0b3f448c48805de03f0e45d5 (cited), brugel-electricity-technical-regulation-2026-nl/p-f428d6e384cf5264dbc48680 (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-ac28e485b553b6978a2f544a (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-bbf026c99493ccca4e4f592d (cited), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-cfe583f39da86aa4e6c7f8b8 (context), brugel-electricity-technical-regulation-2026-nl/p-6d09216cc22d4464ae87c9ec (context), brugel-electricity-technical-regulation-2026-nl/p-80c633dee1a7ecf29befe8e8 (cited), brugel-electricity-technical-regulation-2026-nl/p-86c4344940f90e0ee1569bc0 (context), brugel-decision-259-2024-electricity-technical-regulation/p-2a1a123a1f9b4e10779e453d (context), brugel-decision-259-2024-electricity-technical-regulation/p-17d2836c3b9426565496717f (cited), brugel-decision-259-2024-electricity-technical-regulation/p-1b89c597002ad74e646eaa96 (cited), brugel-decision-259-2024-electricity-technical-regulation/p-3e44f42e476d713c1dc3057e (context), brugel-electricity-technical-regulation-2026-nl/p-74913edd4f1b085fd443c19c (cited), brugel-electricity-technical-regulation-2026-nl/p-ce68fe99c0db777e5041c3d9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-94d8a8fa-22be-439f-99d1-666411ab366c","kind":"obligation","title":"Brussels electricity distribution technical regulation (approved by Brugel decision 259, in force since 1 April 2024; coordinated text at 1 April 2026) art. 4.34, § 5: if the distribution network operator gets no access to the network user's installations on the announced date of suspension, it takes the measures needed to interrupt the electricity supply","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-0b3f448c48805de03f0e45d5","quote":"§5. Als de distributienetbeheerder geen toegang krijgt tot de installaties van de distributienetgebruiker op\nde vermelde datum van opschorting van de toegang als gevolg van de in §1 opgesomde situaties, neemt de\ndistributienetbeheerder de nodige maatregelen om de elektriciteitslevering te onderbreken."},{"id":"e2","sourceId":"brussels-electricity-technical-regulation-coordinated-2026-04-01","passageId":"p-bbf026c99493ccca4e4f592d","quote":"§5. Si le gestionnaire du réseau de distribution n'obtient pas l’accès aux installations de l’utilisateur du réseau\nde distribution à la date indiquée de suspension de l’accès résultant des situations reprises au §1er, le\ngestionnaire du réseau de distribution prend les mesures nécessaires pour interrompre l’alimentation en\nélectricité."},{"id":"e3","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-80c633dee1a7ecf29befe8e8","quote":"Art. 4.34. §1. De distributienetbeheerder mag, op eigen initiatief of op vraag van de\ntoegangsgerechtigde, de toegang van de distributienetgebruiker tot het distributienet tot het distributienet\nin de volgende gevallen geheel of gedeeltelijk opschorten:\n1° krachtens het toegangscontract;\n2° in noodsituaties;\n3° indien de veiligheid, betrouwbaarheid, efficiëntie van het distributienet of de veiligheid van\npersonen of goederen in gevaar zijn, onder meer doordat de werken zoals beoogd in Art. 1.39, Art.\n1.46, Art. 3.90 en Art. 3.92 niet binnen de toegedeelde termijn uitgevoerd werden;\n4° wanneer het vermogen dat werkelijk door een op hoogspanning aangesloten\ndistributienetgebruiker afgenomen of geïnjecteerd wordt, het aansluitingsvermogen bij herhaling\nmet meer dan 10% overschrijdt. Indien het schijnbaar vermogen niet wordt gemeten, wordt\nrekening gehouden met een vermogensfactor (cos phi) van 0,9;\n5° onverminderd de toepasselijke ordonnanties, wanneer een distributienetgebruiker of diens\ntoegangsgerechtigde, na ingebrekestelling waarin een redelijke regularisatietermijn vastgelegd\nwordt, zijn financiële verplichtingen tegenover de distributienetbeheerder niet nakomt;\n6° onverminderd de toepasselijke ordonnanties, wanneer de distributienetbeheerder een manipulatie\nof aantasting van de integriteit van de meetinrichting of aansluitapparatuur vaststelt;\n7° wanneer de distributienetgebruiker nalaat een leveringscontract terugkoopcontract voor\nelektriciteit af te sluiten met een toegangsgerechtigde en/of dergelijk contract voor te leggen. De\ndistributienetbeheerder vraagt de distributienetgebruiker eerst om zijn toestand te regulariseren;"},{"id":"e4","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-17d2836c3b9426565496717f","quote":"Article 2 : D’abroger toutes les précédentes versions des règlements techniques et de les\nremplacer par celui-ci dès son entrée en vigueur ;"},{"id":"e5","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-1b89c597002ad74e646eaa96","quote":"Article 3 : Que le règlement technique entre en vigueur le 1er avril 2024 ;"},{"id":"e6","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-74913edd4f1b085fd443c19c","quote":"Gecoördineerde versie bijgewerkt op 1 april 2026\nDe oorspronkelijke versie is het Technisch reglement voor het beheer van het distributienet voor elektriciteit in het\nBrussels Hoofdstedelijk Gewest en de toegang ertoe, opgesteld op basis van artikel 9ter, eerste lid, van de\nordonnantie van 19 juli 2001 betreffende de organisatie van de elektriciteitsmarkt in het Brussels Hoofdstedelijk\nGewest, goedgekeurd door BRUGEL (beslissing nr. 259 van 21 februari 2024, Belgisch Staatsblad, 18 maart 2024).\nDe wijzigingen aan het technisch reglement aangebracht door beslissing nr. 305 van BRUGEL van 18 december 2024\nstaan tussen vierkante haken [xxx].\nDe wijzigingen aan het technisch reglement aangebracht door beslissing nr. 380 van BRUGEL van 26 februari 2026\nstaan tussen dubbele haken [[xxx]]."}],"actor":{"text":"The distribution network operator.","evidenceIds":["e1","e2"]},"action":{"text":"Take the measures needed to interrupt the electricity supply.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Access is to be suspended because of a situation listed in § 1.","evidenceIds":["e1","e3"]},{"text":"The operator gets no access to the user's installations on the indicated date.","evidenceIds":["e1","e2"]}],"timing":[{"text":"In force since 1 April 2024. The coordinated text at 1 April 2026 marks no change to this provision.","evidenceIds":["e4","e5","e6"]}],"limitations":["Text basis: the coordinated versions updated to 1 April 2026, Dutch from Brugel and French from Sibelga. They are coordinations, not the Gazette text. They mark changes by Brugel decisions 305 (2024) and 380 (2026) with brackets; no bracket stands in the quoted provision. The Gazette of 18 March 2024 (archived PDF, pages 32521-32522 in Dutch and 32696-32697 in French) has no usable text layer; its page images were read by eye by the author and show the same rule. The binding text cannot be quoted by the index.","The Ordinance of 19 July 2001 on the Brussels electricity market is not archived. Its definitions apply to the regulation (art. 1.2, § 1) and it may contain stricter or protective rules; their effect on this rule is UNKNOWN.","The paragraph does not say which measures are meant and gives no right of entry. The definition of closing the meter (art. 1.2, § 2, 53°) mentions closing on the public road if the meter cannot be reached.","The 2018 rule (art. 173, record lk-0f34bbf3-aa94-463e-917d-c49eef4ef87d) was repealed from 1 April 2024.","Research record only: not legal advice, no executable rule, no compliance conclusion or government submission. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e4","e5"],"note":"Brugel decision 259 of 21 February 2024, arts. 2-3: the regulation replaces all earlier versions from 1 April 2024."},"applicationUntil":{"status":"UNKNOWN","note":"No end date is stated in the coordinated text at 1 April 2026."},"verifiedOn":"2026-12-23"},"relationships":[{"type":"DEPENDS_ON","target":"lk-3564fd64-75b1-475a-93a3-6018870a2914","evidenceIds":["e3"],"note":"Applies to a suspension of access decided under § 1."}],"lifecycle":{"state":"ACTIVE","reason":"New record for issue #630; the older record on the 2018 regulation describes repealed law."}}
```

## lk-fc8af4ae-b255-4384-8948-d8b79eb05c2e

- inputSha256: `80e3e502e1bcb939ffad97e9776f4afe94fcb67517b17e25eaa37c79fb0b94d2`
- dependencyDigests: `{"lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e": "5759fafb8f4784648b5dc8f457f23777737550fda46a28f5f12d7a0c7abc6a27"}`
- passages: brugel-electricity-technical-regulation-2026-nl/p-12b10edbf746057a4d6472de (context), brugel-electricity-technical-regulation-2026-nl/p-2db110df700d325e4fb1baaf (cited), brugel-electricity-technical-regulation-2026-nl/p-e49169490103edbd451ff00a (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-0741f46429f672dda1663974 (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-5079bb0cadb4fd9f822eac65 (cited), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-7f6f6ba9b9b29fb7c3116ff7 (context), brugel-electricity-technical-regulation-2026-nl/p-88ad5877b60ec0e4e03e1d0a (context), brugel-electricity-technical-regulation-2026-nl/p-a0f3233b674a809c4c41f155 (cited), brugel-electricity-technical-regulation-2026-nl/p-711ea36c389ce865cadbaf02 (context), brugel-decision-259-2024-electricity-technical-regulation/p-2a1a123a1f9b4e10779e453d (context), brugel-decision-259-2024-electricity-technical-regulation/p-17d2836c3b9426565496717f (cited), brugel-decision-259-2024-electricity-technical-regulation/p-1b89c597002ad74e646eaa96 (cited), brugel-decision-259-2024-electricity-technical-regulation/p-3e44f42e476d713c1dc3057e (context), brugel-electricity-technical-regulation-2026-nl/p-74913edd4f1b085fd443c19c (cited), brugel-electricity-technical-regulation-2026-nl/p-ce68fe99c0db777e5041c3d9 (context), brugel-electricity-technical-regulation-2026-nl/p-c7c4e672b680fe372aa41b9d (context), brugel-electricity-technical-regulation-2026-nl/p-39b3509103fe2b07922847f1 (cited), brugel-electricity-technical-regulation-2026-nl/p-a7402626a7aa1de16f546537 (cited), brugel-electricity-technical-regulation-2026-nl/p-4d3de3d5c1dbecfe85104ff2 (context), brugel-electricity-technical-regulation-2026-nl/p-7f2658ca4e8441e0faec9a24 (context), brugel-electricity-technical-regulation-2026-nl/p-059d551a609cfba46cab18a3 (cited), brugel-electricity-technical-regulation-2026-nl/p-668a9bec97d7aebe5889a1f3 (cited), brugel-electricity-technical-regulation-2026-nl/p-fd75fe52685602278ee619c5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fc8af4ae-b255-4384-8948-d8b79eb05c2e","kind":"obligation","title":"Brussels electricity distribution technical regulation (approved by Brugel decision 259, in force since 1 April 2024; coordinated text at 1 April 2026) art. 3.21, second and third paragraphs: the cabinet is installed in consultation with the network user on private land if it can stand one metre from the boundary with the public domain and at most four metres from the branch cable; if that is technically impossible it is installed on public land; the cabinet is part of the connection","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-2db110df700d325e4fb1baaf","quote":"De in alinea 1 bedoelde kast wordt in overleg met de netgebruiker op privéterrein geïnstalleerd voor zover\nde kast op een meter afstand van het openbare terrein en op maximaal vier meter van de aftakkingskabel\nkan worden geïnstalleerd. Als de in alinea 1 bedoelde kast op privéterrein technisch gezien niet kan worden\ngeïnstalleerd, wordt ze op openbaar terrein geïnstalleerd."},{"id":"e2","sourceId":"brussels-electricity-technical-regulation-coordinated-2026-04-01","passageId":"p-5079bb0cadb4fd9f822eac65","quote":"L’armoire visée à l’alinéa 1er est installée, en concertation avec l’utilisateur du réseau, en domaine privé pour\nautant que l’armoire puisse être installée à un mètre de la séparation avec le domaine public et à maximum\nquatre mètres du câble de branchement. Si l’armoire visée à l’alinéa 1er en domaine privé ne peut pas\ntechniquement être installée, elle est installée en domaine public."},{"id":"e3","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-2db110df700d325e4fb1baaf","quote":"De in alinea 1 bedoelde kast maakt deel uit van de aansluiting."},{"id":"e4","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-2db110df700d325e4fb1baaf","quote":"Art. 3.21. De aftakkingskabels op een privéterrein mag niet langer dan tien meter zijn. Als dit het geval\nis, zijn er twee oplossingen:\n- de meter(s) worden aan de straatkant geïnstalleerd in een speciale kast ;\n- de meter(s) worden in het gebouw geplaatst. In dit geval, installeert de distributienetbeheerder een\nkast met zekeringen voor de bescherming van de aftakking."},{"id":"e5","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-a0f3233b674a809c4c41f155","quote":"74°) Aansluiting: uit de aftakking en de meetinrichtingen bestaand geheel van uitrustingen dat de\ninstallaties van de distributienetgebruiker met het distributienet verbindt;"},{"id":"e6","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-17d2836c3b9426565496717f","quote":"Article 2 : D’abroger toutes les précédentes versions des règlements techniques et de les\nremplacer par celui-ci dès son entrée en vigueur ;"},{"id":"e7","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-1b89c597002ad74e646eaa96","quote":"Article 3 : Que le règlement technique entre en vigueur le 1er avril 2024 ;"},{"id":"e8","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-74913edd4f1b085fd443c19c","quote":"Gecoördineerde versie bijgewerkt op 1 april 2026\nDe oorspronkelijke versie is het Technisch reglement voor het beheer van het distributienet voor elektriciteit in het\nBrussels Hoofdstedelijk Gewest en de toegang ertoe, opgesteld op basis van artikel 9ter, eerste lid, van de\nordonnantie van 19 juli 2001 betreffende de organisatie van de elektriciteitsmarkt in het Brussels Hoofdstedelijk\nGewest, goedgekeurd door BRUGEL (beslissing nr. 259 van 21 februari 2024, Belgisch Staatsblad, 18 maart 2024).\nDe wijzigingen aan het technisch reglement aangebracht door beslissing nr. 305 van BRUGEL van 18 december 2024\nstaan tussen vierkante haken [xxx].\nDe wijzigingen aan het technisch reglement aangebracht door beslissing nr. 380 van BRUGEL van 26 februari 2026\nstaan tussen dubbele haken [[xxx]]."},{"id":"e9","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-39b3509103fe2b07922847f1","quote":"Art. 3.2. Ongeacht de tussenkomst van de distributienetgebruiker in de kosten is de\ndistributienetbeheerder eigenaar van de aansluiting en van de meetinrichting die op de markt wordt\ngebruikt."},{"id":"e10","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-a7402626a7aa1de16f546537","quote":"Art. 3.3. §1. Behoudens bijzondere wettelijke of reglementaire bepaling is de\ndistributienetbeheerder als enige gemachtigd om de inrichtingen waarvan hij eigenaar is, aan te leggen, aan\nte passen, te verplaatsen, te vervangen, te verwijderen, te onderhouden en uit te baten."},{"id":"e11","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-059d551a609cfba46cab18a3","quote":"Art. 3.63. De aansluitingswerken worden uitgevoerd onder de verantwoordelijkheid van de\ndistributienetbeheerder, in overleg met de eigenaar van het gebouw of de distributienetgebruiker,\nafhankelijk van de aard van het vereiste werk.\nAlle of een deel van de voorbereidende of afrondende werken op privéterrein, met uitzondering van het\nrealiseren van de aftakking, mogen echter worden uitgevoerd door de eigenaar van het betreffende gebouw.\nDit werk wordt gespecificeerd in het aansluitingsproject of in de aansluitingsofferte. Desgevallend moet de\neigenaar van het betrokken gebouw de veiligheidsmaatregelen van de distributienetbeheerder naleven."},{"id":"e12","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-668a9bec97d7aebe5889a1f3","quote":"Art. 3.64. Het tracé van de aansluiting alsmede de opstelling en de kenmerken van de samenstellende\ndelen worden door de distributienetbeheerder goedgekeurd zodat de algemene veiligheid en de normale\nwerking van de deelelementen van de aansluiting gewaarborgd zijn en dat de opname van de\nverbruiksmeters, het toezicht, het nazicht en het onderhoud gemakkelijk kunnen geschieden."}],"actor":{"text":"The distribution network operator installs the cabinet; the network user is consulted. The second paragraph is in the passive voice, and the first names the operator only for the fuse cabinet, but the rest follows from other provisions: the cabinet is part of the connection (third paragraph). The operator owns the connection, whatever the network user contributes to the costs (art. 3.2). Subject to special legal or regulatory provisions, only the operator may lay, adapt, move, replace or remove the equipment it owns (art. 3.3, § 1). Works on low-voltage connections are done under its responsibility; the owner of the building may do preparatory or finishing works on private land, as specified in the connection project or offer, but not the branch itself (art. 3.63).","evidenceIds":["e1","e2","e3","e4","e9","e10","e11"]},"action":{"text":"Install the cabinet, in consultation with the network user, on private land at the stated distances, or on public land where private land is technically impossible. The cabinet is part of the connection.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The branch cable on private land is longer than ten metres, so that a cabinet is needed.","evidenceIds":["e4"]},{"text":"Connection means the whole of the branch and the metering equipment linking the user's installations to the distribution network (art. 1.2, § 2, 74°).","evidenceIds":["e5"]},{"text":"The operator approves the route of the connection and the arrangement and features of its parts, so that safety, meter reading, inspection and maintenance are ensured (art. 3.64).","evidenceIds":["e12"]},{"text":"Under art. 3.63 the works are done in consultation with the owner of the building or the network user, depending on the work; art. 3.21 names only the network user.","evidenceIds":["e1","e2","e11"]}],"exceptions":[{"text":"Where the cabinet cannot technically be installed on private land, it is installed on public land.","evidenceIds":["e1","e2"]}],"timing":[{"text":"In force since 1 April 2024. The coordinated text at 1 April 2026 marks no change to this provision.","evidenceIds":["e6","e7","e8"]}],"quantities":[{"text":"One metre from the boundary with the public domain; at most four metres from the branch cable.","evidenceIds":["e1","e2"]}],"limitations":["Text basis: the coordinated versions updated to 1 April 2026, Dutch from Brugel and French from Sibelga. They are coordinations, not the Gazette text. They mark changes by Brugel decisions 305 (2024) and 380 (2026) with brackets; no bracket stands in art. 3.21. The Gazette of 18 March 2024 (archived PDF, pages 32485 in Dutch and 32660 in French) has no usable text layer; its page images were read by eye by the author and show the same rule. The binding text cannot be quoted by the index.","The Ordinance of 19 July 2001 on the Brussels electricity market is not archived. Its definitions apply to the regulation (art. 1.2, § 1) and it may contain stricter or protective rules; their effect on this rule is UNKNOWN.","The text speaks of the cabinet \"referred to in the first paragraph\", but that paragraph names two: the cabinet with the meters at the street front and the fuse cabinet of the network operator. Whether one or both are meant is UNKNOWN.","The text gives two tests: the stated distances (\"voor zover\" / \"pour autant que\") and technical impossibility. It does not say where the cabinet goes if private land is technically possible but not at these distances. This is UNKNOWN.","The article does not say what applies if the operator and the network user do not agree in the consultation.","Any permit needed to place a cabinet on public land is not dealt with in this article and was not researched.","The 2018 rule (art. 81bis, record lk-34e5b890-8383-4df1-a88d-968e0ec3910f) used 25 metres and put the cost on the network operator; it no longer applies.","LR5 improvement 2026-12-24: added who installs the cabinet (arts. 3.2, 3.3 and 3.63), the operator's approval (art. 3.64) and the gap between the two tests. The earlier text named an installer only for the fuse cabinet.","LR5 improvement 2026-12-24: the added articles were compared in Dutch and French in the coordinated texts and with the page images of the Gazette of 18 March 2024 (PDF pages 56 and 77 in Dutch, 231 and 252 in French), which say the same.","Research record only: not legal advice, no executable rule, no compliance conclusion or government submission. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e6","e7"],"note":"Brugel decision 259 of 21 February 2024, arts. 2-3: the regulation replaces all earlier versions from 1 April 2024."},"applicationUntil":{"status":"UNKNOWN","note":"No end date is stated in the coordinated text at 1 April 2026."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e","evidenceIds":["e4"],"note":"The cabinet is needed only where the ten-metre limit of the first paragraph is exceeded."}],"lifecycle":{"state":"ACTIVE","reason":"New record for issue #630; the older record on the 2018 regulation describes repealed law."}}
```

## lk-fd571624-b450-4939-9b82-6c8aed44d77b

- inputSha256: `08aa7f6d776c3992cb55814886e4a9b4d90ccbf80b8d13d4b574a37e3ab967d6`
- dependencyDigests: `{"lk-3564fd64-75b1-475a-93a3-6018870a2914": "5fbae78834e397079ba71a46a025f9616fcdd6168aae36fd336d370f7bb1df51"}`
- passages: brugel-electricity-technical-regulation-2026-nl/p-2fb4899c868f6f723f0ec967 (context), brugel-electricity-technical-regulation-2026-nl/p-8449faa37da8f4b1bfd87fb1 (cited), brugel-electricity-technical-regulation-2026-nl/p-0ee74868837fda991d3f1c80 (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-a1cd1869105c230f328b28dd (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-9b67d9dca12ccd6c16614325 (cited), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-ac28e485b553b6978a2f544a (context), brugel-electricity-technical-regulation-2026-nl/p-6d09216cc22d4464ae87c9ec (context), brugel-electricity-technical-regulation-2026-nl/p-80c633dee1a7ecf29befe8e8 (cited), brugel-electricity-technical-regulation-2026-nl/p-86c4344940f90e0ee1569bc0 (context), brugel-decision-259-2024-electricity-technical-regulation/p-2a1a123a1f9b4e10779e453d (context), brugel-decision-259-2024-electricity-technical-regulation/p-17d2836c3b9426565496717f (cited), brugel-decision-259-2024-electricity-technical-regulation/p-1b89c597002ad74e646eaa96 (cited), brugel-decision-259-2024-electricity-technical-regulation/p-3e44f42e476d713c1dc3057e (context), brugel-electricity-technical-regulation-2026-nl/p-74913edd4f1b085fd443c19c (cited), brugel-electricity-technical-regulation-2026-nl/p-ce68fe99c0db777e5041c3d9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fd571624-b450-4939-9b82-6c8aed44d77b","kind":"reference","title":"Brussels electricity distribution technical regulation (approved by Brugel decision 259, in force since 1 April 2024; coordinated text at 1 April 2026) art. 4.34, § 3: every suspension of access under § 1 takes the form of temporarily putting the access point concerned out of service, which may be done remotely in accordance with art. 26decies of the Ordinance","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-8449faa37da8f4b1bfd87fb1","quote":"§3. Elke opschorting van toegang zoals bedoeld in §1 gaat gepaard met het tijdelijk buiten dienst stellen van\nhet betrokken toegangspunt. Deze buitendienststelling kan op afstand worden uitgevoerd in\novereenstemming met artikel 26decies van de Ordonnantie."},{"id":"e2","sourceId":"brussels-electricity-technical-regulation-coordinated-2026-04-01","passageId":"p-9b67d9dca12ccd6c16614325","quote":"§3. Toute suspension d'accès visée au §1er se traduit par la mise hors service temporaire du point d'accès\nconcerné. Cette mise hors service peut être faite à distance conformément à l’article 26decies de\nl’ordonnance."},{"id":"e3","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-80c633dee1a7ecf29befe8e8","quote":"Art. 4.34. §1. De distributienetbeheerder mag, op eigen initiatief of op vraag van de\ntoegangsgerechtigde, de toegang van de distributienetgebruiker tot het distributienet tot het distributienet\nin de volgende gevallen geheel of gedeeltelijk opschorten:\n1° krachtens het toegangscontract;\n2° in noodsituaties;\n3° indien de veiligheid, betrouwbaarheid, efficiëntie van het distributienet of de veiligheid van\npersonen of goederen in gevaar zijn, onder meer doordat de werken zoals beoogd in Art. 1.39, Art.\n1.46, Art. 3.90 en Art. 3.92 niet binnen de toegedeelde termijn uitgevoerd werden;\n4° wanneer het vermogen dat werkelijk door een op hoogspanning aangesloten\ndistributienetgebruiker afgenomen of geïnjecteerd wordt, het aansluitingsvermogen bij herhaling\nmet meer dan 10% overschrijdt. Indien het schijnbaar vermogen niet wordt gemeten, wordt\nrekening gehouden met een vermogensfactor (cos phi) van 0,9;\n5° onverminderd de toepasselijke ordonnanties, wanneer een distributienetgebruiker of diens\ntoegangsgerechtigde, na ingebrekestelling waarin een redelijke regularisatietermijn vastgelegd\nwordt, zijn financiële verplichtingen tegenover de distributienetbeheerder niet nakomt;\n6° onverminderd de toepasselijke ordonnanties, wanneer de distributienetbeheerder een manipulatie\nof aantasting van de integriteit van de meetinrichting of aansluitapparatuur vaststelt;\n7° wanneer de distributienetgebruiker nalaat een leveringscontract terugkoopcontract voor\nelektriciteit af te sluiten met een toegangsgerechtigde en/of dergelijk contract voor te leggen. De\ndistributienetbeheerder vraagt de distributienetgebruiker eerst om zijn toestand te regulariseren;"},{"id":"e4","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-17d2836c3b9426565496717f","quote":"Article 2 : D’abroger toutes les précédentes versions des règlements techniques et de les\nremplacer par celui-ci dès son entrée en vigueur ;"},{"id":"e5","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-1b89c597002ad74e646eaa96","quote":"Article 3 : Que le règlement technique entre en vigueur le 1er avril 2024 ;"},{"id":"e6","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-74913edd4f1b085fd443c19c","quote":"Gecoördineerde versie bijgewerkt op 1 april 2026\nDe oorspronkelijke versie is het Technisch reglement voor het beheer van het distributienet voor elektriciteit in het\nBrussels Hoofdstedelijk Gewest en de toegang ertoe, opgesteld op basis van artikel 9ter, eerste lid, van de\nordonnantie van 19 juli 2001 betreffende de organisatie van de elektriciteitsmarkt in het Brussels Hoofdstedelijk\nGewest, goedgekeurd door BRUGEL (beslissing nr. 259 van 21 februari 2024, Belgisch Staatsblad, 18 maart 2024).\nDe wijzigingen aan het technisch reglement aangebracht door beslissing nr. 305 van BRUGEL van 18 december 2024\nstaan tussen vierkante haken [xxx].\nDe wijzigingen aan het technisch reglement aangebracht door beslissing nr. 380 van BRUGEL van 26 februari 2026\nstaan tussen dubbele haken [[xxx]]."}],"actor":{"text":"The distribution network operator carries out the suspension.","evidenceIds":["e1","e2","e3"]},"action":{"text":"The access point concerned is temporarily put out of service; this may be done remotely.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Access is suspended under § 1.","evidenceIds":["e3","e1"]},{"text":"Remote action must be in accordance with art. 26decies of the Ordinance.","evidenceIds":["e1","e2"]}],"timing":[{"text":"In force since 1 April 2024. The coordinated text at 1 April 2026 marks no change to this provision.","evidenceIds":["e4","e5","e6"]}],"limitations":["Text basis: the coordinated versions updated to 1 April 2026, Dutch from Brugel and French from Sibelga. They are coordinations, not the Gazette text. They mark changes by Brugel decisions 305 (2024) and 380 (2026) with brackets; no bracket stands in the quoted provision. The Gazette of 18 March 2024 (archived PDF, pages 32521-32522 in Dutch and 32696-32697 in French) has no usable text layer; its page images were read by eye by the author and show the same rule. The binding text cannot be quoted by the index.","The Ordinance of 19 July 2001 on the Brussels electricity market is not archived. Its definitions apply to the regulation (art. 1.2, § 1) and it may contain stricter or protective rules; their effect on this rule is UNKNOWN.","The content of art. 26decies of the Ordinance is UNKNOWN here, so the conditions for remote action are not stated.","Where an access point has several service points, art. 4.35 says how far the suspension reaches; it is not recorded here.","The 2018 rule (art. 173, record lk-0f34bbf3-aa94-463e-917d-c49eef4ef87d) was repealed from 1 April 2024.","Research record only: not legal advice, no executable rule, no compliance conclusion or government submission. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e4","e5"],"note":"Brugel decision 259 of 21 February 2024, arts. 2-3: the regulation replaces all earlier versions from 1 April 2024."},"applicationUntil":{"status":"UNKNOWN","note":"No end date is stated in the coordinated text at 1 April 2026."},"verifiedOn":"2026-12-23"},"relationships":[{"type":"DEPENDS_ON","target":"lk-3564fd64-75b1-475a-93a3-6018870a2914","evidenceIds":["e3"],"note":"Applies to a suspension of access decided under § 1."}],"lifecycle":{"state":"ACTIVE","reason":"New record for issue #630; the older record on the 2018 regulation describes repealed law."}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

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

### brugel-decision-259-2024-electricity-technical-regulation p-2a1a123a1f9b4e10779e453d (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-3564fd64-75b1-475a-93a3-6018870a2914, lk-37b06ff4-9670-4afe-a6dc-a6dd64046e00, lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e, lk-6edb38a2-4a41-4257-8752-e3d75a985c11, lk-79ef2d3c-b5ac-4f94-b794-1dd29f028f18, lk-94d8a8fa-22be-439f-99d1-666411ab366c, lk-fc8af4ae-b255-4384-8948-d8b79eb05c2e, lk-fd571624-b450-4939-9b82-6c8aed44d77b)

```text
Article 1 : D’approuver la proposition de SIBELGA de règlement technique pour la gestion de
réseau de distribution d’électricité et l'accès à celui-ci ;
```

### brugel-decision-259-2024-electricity-technical-regulation p-17d2836c3b9426565496717f (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-3564fd64-75b1-475a-93a3-6018870a2914, lk-37b06ff4-9670-4afe-a6dc-a6dd64046e00, lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e, lk-6edb38a2-4a41-4257-8752-e3d75a985c11, lk-79ef2d3c-b5ac-4f94-b794-1dd29f028f18, lk-94d8a8fa-22be-439f-99d1-666411ab366c, lk-fc8af4ae-b255-4384-8948-d8b79eb05c2e, lk-fd571624-b450-4939-9b82-6c8aed44d77b)

```text
Article 2 : D’abroger toutes les précédentes versions des règlements techniques et de les
remplacer par celui-ci dès son entrée en vigueur ;
```

### brugel-decision-259-2024-electricity-technical-regulation p-1b89c597002ad74e646eaa96 (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-3564fd64-75b1-475a-93a3-6018870a2914, lk-37b06ff4-9670-4afe-a6dc-a6dd64046e00, lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e, lk-6edb38a2-4a41-4257-8752-e3d75a985c11, lk-79ef2d3c-b5ac-4f94-b794-1dd29f028f18, lk-94d8a8fa-22be-439f-99d1-666411ab366c, lk-fc8af4ae-b255-4384-8948-d8b79eb05c2e, lk-fd571624-b450-4939-9b82-6c8aed44d77b)

```text
Article 3 : Que le règlement technique entre en vigueur le 1er avril 2024 ;
```

### brugel-decision-259-2024-electricity-technical-regulation p-3e44f42e476d713c1dc3057e (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-3564fd64-75b1-475a-93a3-6018870a2914, lk-37b06ff4-9670-4afe-a6dc-a6dd64046e00, lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e, lk-6edb38a2-4a41-4257-8752-e3d75a985c11, lk-79ef2d3c-b5ac-4f94-b794-1dd29f028f18, lk-94d8a8fa-22be-439f-99d1-666411ab366c, lk-fc8af4ae-b255-4384-8948-d8b79eb05c2e, lk-fd571624-b450-4939-9b82-6c8aed44d77b)

```text
Article 4 : De publier la version approuvée du règlement technique sur son site ainsi qu’au
Moniteur belge.
* *
*
9/9 21/02/2024
```

### brugel-electricity-technical-regulation-2026-nl p-74913edd4f1b085fd443c19c (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-3564fd64-75b1-475a-93a3-6018870a2914, lk-37b06ff4-9670-4afe-a6dc-a6dd64046e00, lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e, lk-6edb38a2-4a41-4257-8752-e3d75a985c11, lk-79ef2d3c-b5ac-4f94-b794-1dd29f028f18, lk-94d8a8fa-22be-439f-99d1-666411ab366c, lk-fc8af4ae-b255-4384-8948-d8b79eb05c2e, lk-fd571624-b450-4939-9b82-6c8aed44d77b)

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

### brugel-electricity-technical-regulation-2026-nl p-ce68fe99c0db777e5041c3d9 (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-3564fd64-75b1-475a-93a3-6018870a2914, lk-37b06ff4-9670-4afe-a6dc-a6dd64046e00, lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e, lk-6edb38a2-4a41-4257-8752-e3d75a985c11, lk-79ef2d3c-b5ac-4f94-b794-1dd29f028f18, lk-94d8a8fa-22be-439f-99d1-666411ab366c, lk-fc8af4ae-b255-4384-8948-d8b79eb05c2e, lk-fd571624-b450-4939-9b82-6c8aed44d77b)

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

### brugel-electricity-technical-regulation-2026-nl p-e923796c6a4363d57337b74e (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
§3. De vaststelling en facturering vinden plaats in overeenstemming met Art. 1.9 en volgende.
Hoofdstuk 3. Uitwisseling van informatie en vertrouwelijkheid
Afdeling 3. 1. Uitwisseling van informatie
```

### brugel-electricity-technical-regulation-2026-nl p-cb29e0697dc669c84c7fa919 (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
Art. 1.15. §1. Behoudens andersluidend beding dient elke kennisgeving of mededeling ter uitvoering
van voorliggend Technisch Reglement schriftelijk te geschieden, in overeenstemming met de ordonnantie
van 13 februari 2014 betreffende communicatie via elektronische weg in het kader van de betrekkingen met
de overheden van het Brussels Hoofdstedelijk Gewest.
Alle correspondentie van de distributienetbeheerder moet de naam, de voornaam, de functie, het
administratief adres, het telefoonnummer en het e-mailadres bevatten van de persoon die meer informatie
kan geven over het dossier.
[In afwijking van alinea 2 kan correspondentie van dezelfde aard, gepubliceerd in het kader van een
algemene informatie of automatisch aangemaakt in de systemen in het kader van een marktproces,
verzonden aan meer dan honderd geadresseerden, worden beperkt tot het vermelden van het
administratieve adres, het telefoonnummer en, indien beschikbaar, het specifieke e-mailadres van de
bevoegde administratieve eenheid. Voor de in deze alinea bedoelde correspondentie hoeft de
distributienetbeheerder geen individuele verzendingsbewijzen bij te houden. In geval van een geschil neemt
Sibelga de verantwoordelijkheid op voor deze keuze.]
De distributienetbeheerder mag, na voorafgaande kennisgeving aan Brugel, bepalen in welk
documentformaat deze informatie wordt uitgewisseld.
```

### brugel-electricity-technical-regulation-2026-nl p-27faa47ca825737e6586d874 (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
§2. In noodgevallen mag informatie mondeling worden uitgewisseld. Deze mondeling uitgewisselde
informatie wordt in elk geval zo spoedig mogelijk bevestigd volgens de vormvoorschriften zoals in §1 gesteld.
```

### brussels-electricity-technical-regulation-coordinated-2026-04-01 p-64799d3976f0289b257d8c4b (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
§3. Le constat et la facturation seront effectués conformément aux Art. 1.9 et suivants.
Chapitre 3. Echange d’informations et confidentialité
Section 3. 1. Echange d’informations
```

### brussels-electricity-technical-regulation-coordinated-2026-04-01 p-b730bd2b45adf17a70dba392 (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
Art. 1.15. §1er. Sauf disposition contraire, toute notification ou communication faite en exécution du
présent règlement technique a lieu par écrit, et conformément l’ordonnance du 13 février 2014 relative à la
communication par voie électronique dans le cadre des relations avec les autorités publiques de la Région
de Bruxelles-Capitale.
Toute correspondance du gestionnaire du réseau de distribution indique le nom, le prénom, la qualité,
l'adresse administrative, le numéro de téléphone et l'adresse courriel de la personne en mesure de fournir
de plus amples informations sur le dossier.
[Par dérogation à l'alinéa 2, les correspondances de même nature, qu’elles soient publipostées dans le cadre
d’une information générale ou automatiquement générées au départ des systèmes dans le cadre d’un
processus de marché, envoyées à plus de cent destinataires peuvent se limiter à mentionner l'adresse
administrative, le numéro de téléphone et, si elle existe, l'adresse courriel spécifique de l'unité
administrative compétente. Pour les correspondances visées au présent alinéa, le gestionnaire du réseau de
distribution peut ne pas conserver la preuve individuelle de l’envoi. En cas de litige, Sibelga supporte la
responsabilité de ce choix.]
Le gestionnaire du réseau de distribution peut préciser, après en avoir préalablement informé BRUGEL, le
format des documents par lesquels ces informations sont échangées.
22
```

### brussels-electricity-technical-regulation-coordinated-2026-04-01 p-61747db20ef1587b6ea8d9fa (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
§2. En cas d’urgence, des informations peuvent être échangées oralement. Dans tous les cas, ces
informations orales sont confirmées, le plus rapidement possible, dans les formes requises par le §1er.
```

### brugel-electricity-technical-regulation-2026-nl p-ba3a5edce08eabb237a3d081 (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
§3. De distributienetbeheerder kan informatie met distributienetgebruikers uitwisselen via sociale
netwerken en elektronische toepassingen, met inachtneming van de regelgeving inzake de bescherming van
persoonsgegevens.
22
```

### brugel-electricity-technical-regulation-2026-nl p-4a6dcae49b06915c173da9c9 (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
§3. Alvorens de in §2 vermelde inspecties, tests, proeven of interventies uit te voeren, stelt de
distributienetgebruiker de distributienetbeheerder schriftelijk in kennis van de toepasselijke
veiligheidsvoorschriften. Doet hij dat niet, dan volgt de distributienetbeheerder zijn eigen
veiligheidsvoorschriften.
Hoofdstuk 5. Tussenkomst van de distributienetbeheerder bij noodsituaties en
gevallen van overmacht
Afdeling 5. 1. Definitie van een noodsituatie.
```

### brugel-electricity-technical-regulation-2026-nl p-594b11149fd19a4bbf2dc666 (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
Art. 1.44. §1. In dit Technisch Reglement wordt als noodsituatie beschouwd, elke situatie die vanwege
de distributienetbeheerder een dringende en aangepaste tussenkomst vereist om de veilige en betrouwbare
werking van het distributienet te kunnen waarborgen en/of herstellen, en/of om mogelijke schade aan
personen en/of goederen te voorkomen.
De distributienetbeheerder rechtvaardigt deze interventie a posteriori bij distributienetgebruikers die bij
deze tussenkomst betrokken zijn.
```

### brugel-electricity-technical-regulation-2026-nl p-5fbf1eacbff89a8e9d23b414 (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
§2. Een situatie die het gevolg is van een geval van overmacht, wordt automatisch als een noodsituatie
beschouwd.
```

### brugel-electricity-technical-regulation-2026-nl p-d15499fa52e1d9d36902537a (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
§2. Wanneer twee elektrische installaties die door afzonderlijke aansluitingen worden gevoed, binnen
dezelfde eenheid worden gegroepeerd, moet(en) de eigenaar(s) van de elektrische installaties de
distributienetbeheerder zo snel mogelijk op de hoogte brengen, en dit voordat de werken beginnen.
De netbeheerder nodigt de netgebruiker of desgevallend de eigenaars van de installaties uit om hun meters
te groeperen onder een enkele aansluiting, binnen een termijn van minimaal twee maanden. De
netgebruiker groepeert zijn meters onder dezelfde aansluiting binnen de door de distributienetbeheerder
bepaalde termijn.
In de tussentijd neemt de distributienetbeheerder de nodige tijdelijke maatregelen (bv. duidelijke
signalisatie) om de veiligheid van het net, personen en goederen te garanderen.
```

### brugel-electricity-technical-regulation-2026-nl p-12b10edbf746057a4d6472de (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-3564fd64-75b1-475a-93a3-6018870a2914, lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e, lk-6edb38a2-4a41-4257-8752-e3d75a985c11, lk-fc8af4ae-b255-4384-8948-d8b79eb05c2e)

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

### brugel-electricity-technical-regulation-2026-nl p-2db110df700d325e4fb1baaf (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-3564fd64-75b1-475a-93a3-6018870a2914, lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e, lk-6edb38a2-4a41-4257-8752-e3d75a985c11, lk-fc8af4ae-b255-4384-8948-d8b79eb05c2e)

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

### brugel-electricity-technical-regulation-2026-nl p-28a2479553117f0f2818724b (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
§7. Behoudens andersluidende wettelijke of regelgevende bepalingen worden de gegevens die tussen de
verschillende betrokken partijen worden uitgewisseld en in de MIG zijn opgenomen, geleverd via een
beveiligd elektronisch systeem dat voldoende transparantie en traceerbaarheid biedt aan de gebruikers
ervan, in overeenstemming met het protocol waarnaar in §1 wordt verwezen.
```

### brugel-electricity-technical-regulation-2026-nl p-e6b01b04d8242a70966e60da (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
Art. 1.17. Een distributienetgebruiker kan altijd een derde partij, zoals zijn toegangsgerechtigde,
machtigen om contact op te nemen en te communiceren met de distributienetbeheerder in het kader van
een of meer procedures die in dit Technisch Reglement worden beschreven. Deze gemachtigde moet altijd
kunnen aantonen dat hij gemachtigd is om te handelen in naam van de distributienetgebruiker. Alle
communicatie van de distributienetbeheerder naar de distributienetgebruiker wordt dan geadresseerd aan
deze gemachtigde.
Als de derde naar behoren is gemachtigd, worden de kosten in verband met de prestaties van de
distributienetbeheerder ook via de gemachtigde aan de distributienetbeheerder betaald.
De alinea's 1 en 2 doen geen afbreuk aan de mogelijkheid voor de distributienetgebruiker om,
overeenkomstig artikel 26tredecies van de Ordonnantie, een andere partij toegang te verlenen tot de door
de distributienetbeheerder verzamelde gegevens afkomstig van de slimme meter.
```

### brugel-electricity-technical-regulation-2026-nl p-574aa19f2d2d1fb434dfc193 (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
Art. 1.18. Onverminderd nadere bepalingen ter zake in voorliggend Technisch Reglement of de op
grond daarvan afgesloten contracten doen de distributienetbeheerder, de distributienetgebruikers, de
dienstverleners en de evenwichtsverantwoordelijken al het nodige om de krachtens voorliggend Technisch
Reglement vereiste informatie binnen redelijke termijnen mee te delen.
```

### brugel-electricity-technical-regulation-2026-nl p-f428d6e384cf5264dbc48680 (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-3564fd64-75b1-475a-93a3-6018870a2914, lk-37b06ff4-9670-4afe-a6dc-a6dd64046e00, lk-94d8a8fa-22be-439f-99d1-666411ab366c)

```text
§6. Tenzij anders bepaald door de wet- of regelgeving, draagt de distributienetgebruiker de kosten voor het
sluiten van de meter en alle eventuele bijkomende maatregelen die de distributienetbeheerder hiertoe moet
nemen als er geen spontane toegang wordt verleend.
Indien de distributienetgebruiker onbekend is, worden de in alinea 1 bedoelde kosten gedragen door de
eigenaar van de woning of installatie die op het toegangspunt is aangesloten.
```

### brugel-electricity-technical-regulation-2026-nl p-d3c53c6dfcc1507550003e08 (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-3564fd64-75b1-475a-93a3-6018870a2914, lk-37b06ff4-9670-4afe-a6dc-a6dd64046e00)

```text
Art. 4.35. §1. Als een toegangspunt uit meerdere servicepunten bestaat, heeft de opschorting van de
toegang betrekking op:
- het volledige toegangspunt, als de opschorting van de toegang het primaire servicepunt betreft. In
dit geval brengt de primaire distributienetgebruiker de betrokken secundaire
distributienetgebruikers op de hoogte van de opschorting en de reden daarvoor.
- het/de secundaire servicepunt(en).
```

### brugel-electricity-technical-regulation-2026-nl p-eac666f150086ab76689b4a1 (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
§2. Als de opschorting betrekking heeft op het primaire servicepunt, brengt de distributienetbeheerder de
dienstverleners verbonden aan de secundaire servicepunten binnen de tien dagen op de hoogte.
```

### brugel-electricity-technical-regulation-2026-nl p-33bfb49205df76b71297c4d1 (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
Art. 1.48. §1. De partij die zich op de noodsituatie beroept, dient redelijkerwijs alles in het werk te
stellen om:
1° de gevolgen van de niet-uitvoering van haar verplichtingen tot een minimum te beperken;
2° haar opgeschorte verplichtingen zo spoedig mogelijk opnieuw na te komen.
```

### brugel-electricity-technical-regulation-2026-nl p-70e10bf337516a175e86fbe6 (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
§2. De partij die haar verplichtingen opschort, brengt alle betrokken partijen op de hoogte van de redenen
waarom zij haar verplichtingen geheel of gedeeltelijk heeft opgeschort alsook, in de mate van het mogelijke,
van de verwachte duur van die opschorting.
De partij deelt die informatie zo snel mogelijk mee, en, in afwijking van Art. 1.15, via het
communicatiemiddel dat zij het meest geschikt acht.
Hoofdstuk 6. Ingraving van elektrische leidingen
```

### brugel-electricity-technical-regulation-2026-nl p-5df4c3a71acd6321c3329661 (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
Art. 1.49. Bij verbetering, vernieuwing of uitbreiding van het net onderzoekt de
distributienetbeheerder met voorrang de mogelijkheid om de elektrische leidingen in te graven.
De distributienetbeheerder houdt rekening met de gevolgen voor de weg, de technische haalbaarheid van
het ingraven en de kostprijs daarvan.
Hoofdstuk 7. De infrastructuren van het distributienet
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

### brugel-electricity-technical-regulation-2026-nl p-e9464395c7687321f7ad8a90 (context by lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
§2. De distributienetbeheerder mag borden plaatsen op niet-conforme installaties om duidelijk aan te geven
dat ze niet in overeenstemming zijn en dat de distributienetbeheerder geen schakelingen op de installatie
mag uitvoeren, behalve om die buiten dienst te stellen overeenkomstig §4. De borden zijn rood van kleur en
duidelijk zichtbaar aangebracht.
```

### brugel-electricity-technical-regulation-2026-nl p-05639a93bbf67c18e4862ed5 (cited by lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
§3. Indien de distributienetgebruiker of de eigenaar van het gebouw / de site in kwestie de aanpassingen
vermeld in paragraaf 1 of in Art. 3.86 niet binnen de vastgelegde termijn heeft uitgevoerd, stelt de
distributienetbeheerder hem per aangetekende brief in gebreke. De distributienetbeheerder informeert de
distributienetgebruiker duidelijk over de procedure.
```

### brugel-electricity-technical-regulation-2026-nl p-a7b785308fd11902e4caabb0 (cited by lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
§4. Behoudens andersluidend akkoord tussen de betrokken partijen heeft de distributienetbeheerder het
recht de aansluiting buiten dienst te stellen indien de aanpassingen niet zijn uitgevoerd.
98
```

### brugel-electricity-technical-regulation-2026-nl p-7ce16b8ac71bbd497a9978c6 (context by lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
83°) Zegels: de zegels die zijn aangebracht door de distributienetbeheerder;
84°) Staatszegels: de zegels die zijn aangebracht door de producent van een meetinrichting om de
metrologische integriteit van de meetinrichting te waarborgen;
85°) Ondersteunende diensten: voor de distributienetten, het geheel van de volgende diensten:
- regeling van de spanning en van het reactief vermogen;
- compensatie van verliezen op het net;
86°) Site: afgebakend geografisch gebied dat niet doorkruist wordt door een openbare weg;
87°) Synergrid: de Federatie van de Elektriciteits- en Gasnetbeheerders in België;
88°) Elektrisch systeem: geheel van uitrustingen bestaande uit de gekoppelde netten, de
aansluitingsinstallaties en de installaties van de op deze netten aangesloten gebruikers;
89°) Tarief: tarief dat bekendgemaakt wordt door de distributienetbeheerder en goedgekeurd door
Brugel;
90°) Type of connection (TOC): wijze van aansluiting op het distributienet;
91°) Productie-eenheid: ondeelbaar geheel van uitrustingen die onafhankelijk elektrische energie
kunnen opwekken en die deze energie kunnen leveren aan een distributienet;
92°) Gedecentraliseerde productie-eenheid: productie-eenheid waarvan de inschakeling niet centraal
gecoördineerd wordt.
```

### brugel-electricity-technical-regulation-2026-nl p-995414996e8594a7807fa888 (cited by lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
Art. 1.3. §1. Behoudens andersluidende bepaling lopen de in dagen uitgedrukte termijnen in
voorliggend Technisch Reglement van middernacht tot middernacht. Ze vangen aan op de werkdag volgend
op de dag van de ontvangst van de officiële kennisgeving. Bij gebrek aan officiële kennisgeving gaan de
termijnen in op de werkdag volgend op de dag van kennisname van de gebeurtenis in kwestie. De ontvangst
van de kennisgeving wordt geacht te hebben plaatsgevonden op de derde werkdag na de kennisgeving,
tenzij een kortere periode wordt aangetoond.
Behoudens andersluidende opgave gelden de termijnen in werkdagen.
[De vervaldag is in de termijn inbegrepen. Wanneer deze dag op een zaterdag, een zondag of een wettelijke
feestdag valt, wordt de vervaldag echter tot de volgende werkdag uitgesteld.]
```

### brugel-electricity-technical-regulation-2026-nl p-a49996aa48e7760b2a83ccb0 (context by lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
§2. De responstijden die in de marktprocessen zijn vastgelegd, beginnen op de datum die in het
aanvaardingsbericht van de distributienetbeheerder is vermeld. De responstijd voor een
aanvaardingsbericht is 48 uur.
12
```

### brugel-electricity-technical-regulation-2026-nl p-39b3509103fe2b07922847f1 (cited by lk-3564fd64-75b1-475a-93a3-6018870a2914, lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e, lk-fc8af4ae-b255-4384-8948-d8b79eb05c2e)

```text
Art. 3.2. Ongeacht de tussenkomst van de distributienetgebruiker in de kosten is de
distributienetbeheerder eigenaar van de aansluiting en van de meetinrichting die op de markt wordt
gebruikt.
Onverminderd de inhoud van alinea 1 en behoudens andersluidende overeenkomst is de
distributienetbeheerder geen eigenaar van en niet verantwoordelijk voor de installaties stroomafwaarts van
de aansluiting.
```

### brugel-electricity-technical-regulation-2026-nl p-a7402626a7aa1de16f546537 (cited by lk-3564fd64-75b1-475a-93a3-6018870a2914, lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e, lk-fc8af4ae-b255-4384-8948-d8b79eb05c2e)

```text
Art. 3.3. §1. Behoudens bijzondere wettelijke of reglementaire bepaling is de
distributienetbeheerder als enige gemachtigd om de inrichtingen waarvan hij eigenaar is, aan te leggen, aan
te passen, te verplaatsen, te vervangen, te verwijderen, te onderhouden en uit te baten.
De distributienetbeheerder mag de nodige maatregelen treffen om de in alinea 1 bedoelde ingrepen door
te voeren, inclusief de opschorting van de toegang. Deze maatregelen worden desgevallend in overleg met
de distributienetgebruiker getroffen en, indien verschillend van deze laatste, de eigenaar van het gebouw /
de site of, in voorkomend geval, zijn gemachtigde.
```

### brugel-electricity-technical-regulation-2026-nl p-4d3de3d5c1dbecfe85104ff2 (context by lk-3564fd64-75b1-475a-93a3-6018870a2914, lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e, lk-fc8af4ae-b255-4384-8948-d8b79eb05c2e)

```text
§2. Onverminderd Art. 4.17 worden de installaties waarop de distributienetgebruiker een eigendoms- of
genotsrecht heeft, beheerd en onderhouden door de distributienetgebruiker of de eigenaar van de
installatie overeenkomstig de wetgeving of, in voorkomend geval, volgens de tussen deze twee partijen
gesloten overeenkomsten.
Om de installaties waarvan hij het genotsrecht heeft, te onderhouden, kan de distributienetgebruiker aan
de distributienetbeheerder vragen om zijn aansluitingspunt tijdelijk buiten dienst te stellen. Het
bijbehorende toegangspunt blijft echter 'actief' in het toegangsregister.
66
```

### brugel-electricity-technical-regulation-2026-nl p-2865d4841bbf778b2edb748b (context by lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
§3. Nadat hij de in Art. 2.5 beoogde informatie verkregen heeft, mag de distributienetbeheerder in
voorkomend geval en met opgave van redenen, specifieke aansluitingsvoorschriften vastleggen afhankelijk
van de bijzondere lokale eigenschappen van het distributienet.
```

### brugel-electricity-technical-regulation-2026-nl p-34ca8e0c16f6ae8db955bd0b (cited by lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
§4. De distributienetbeheerder kan de toegang het net opschorten wanneer de veiligheid van personen in
gevaar is of, indien, in uitzonderlijke omstandigheden, de specifieke eigenschappen van het net dit vereisen.
De toegang kan opgeschort worden, overeenkomstig Art. 4.34, onverminderd de naleving van de technische
en aanvullende voorschriften zoals beoogd in paragraaf 1.
```

### brugel-electricity-technical-regulation-2026-nl p-e5dd1a5c26b6ccae10434c76 (context by lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
Art. 3.23. §1. Bij aansluiting van een productie-eenheid op het distributienet en onverminderd de
wettelijke en reglementaire bepalingen, wijst de distributienetbeheerder, zodra de productie-eenheid in
dienst wordt gesteld, één van de drie in paragraaf 2 bedoelde exploitatiewijzen toe aan deze productie-
eenheid, volgens de criteria die zijn vastgelegd in voorschrift C10/11 en in de aanvullende voorschriften van
de distributienetbeheerder.
```

### brugel-electricity-technical-regulation-2026-nl p-f7e1f4b9a1fc23bc091ae8fe (context by lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
§4. De distributienetbeheerder kan de toegang tot het distributienet opschorten in overeenstemming met
```

### brugel-electricity-technical-regulation-2026-nl p-2244b1b20a8e54bf0e4d66b2 (cited by lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
Art. 4.34, indien de distributienetgebruiker nalaat de distributienetbeheerder in kennis te stellen van de
installatie, ingebruikneming of wijziging van een oplaadpunt of een gedecentraliseerde productie-installatie.
De toegang wordt slechts opgeschort gedurende de tijd die de distributienetgebruiker strikt nodig heeft om
de distributienetbeheerder in kennis te stellen van de in paragraaf 1 bedoelde informatie.
```

### brugel-electricity-technical-regulation-2026-nl p-c26664a26d44102945bbca24 (context by lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
§5. Wanneer de distributienetgebruiker wijzigingen aanbrengt aan een installatie als bedoeld in paragraaf 1,
met name wanneer hij het vermogen regelt, verhoogt of verlaagt of de exploitatiewijze wijzigt, stellen de
distributienetgebruiker en, desgevallend, elke persoon die over de informatie beschikt, de
distributienetbeheerder daarvan in kennis volgens de modaliteiten in §1.
```

### brugel-electricity-technical-regulation-2026-nl p-00906218e3e22894d0d35056 (context by lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
§3. De distributienetbeheerder kan de toegang tot het distributienet opschorten in overeenstemming met
```

### brugel-electricity-technical-regulation-2026-nl p-c6ad7c5599df4f7128ac5a9b (cited by lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
Art. 4.34, indien de distributienetgebruiker nalaat de distributienetbeheerder in kennis te stellen van de
installatie, ingebruikneming of wijziging van een opslageenheid.
De toegang wordt slechts opgeschort gedurende de tijd die de distributienetgebruiker strikt nodig heeft om
de distributienetbeheerder in kennis te stellen van de in paragraaf 1 bedoelde informatie.
```

### brugel-electricity-technical-regulation-2026-nl p-d33d3f020df5cf212f333f87 (context by lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
§4. Wanneer de distributienetgebruiker wijzigingen aanbrengt aan een installatie als bedoeld in paragraaf 1,
met name wanneer hij het vermogen regelt, verhoogt of verlaagt of de exploitatiewijze wijzigt, stellen de
distributienetgebruiker en desgevallend elke persoon die over de informatie beschikt, de
distributienetbeheerder daarvan in kennis volgens de modaliteiten in §1.
```

### brugel-electricity-technical-regulation-2026-nl p-35c154de7668faf2889f8aff (context by lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
§2. Indien met het oog op de in paragraaf 1 bedoelde complementaire meetgegevens de impulsuitgangen
van de meter ter beschikking moeten gesteld worden van de distributienetgebruiker, moet de
distributienetbeheerder op kosten van de aanvrager binnen de dertig dagen de nodige aanpassingen aan de
meetinrichting uitvoeren.
Deze termijn kan mits motivatie door de distributienetbeheerder, die met name de verwachte extra termijn
vermeldt, verlengd worden.
```

### brugel-electricity-technical-regulation-2026-nl p-dd182b63ae6ebadb33831636 (cited by lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
Art. 5.11. Als de distributienetgebruiker weigert geschikte meetapparatuur voor afname en injectie te
installeren, kan de distributienetbeheerder de toegang opschorten overeenkomstig Art. 4.34.
De distributienetbeheerder kan ook, na een ingebrekestelling van maximaal een maand, Art. 1.7. toepassen
en, in voorkomend geval, de zaak voorleggen aan de bevoegde rechterlijke instanties.
Hoofdstuk 2: Bepalingen betreffende de meetinrichtingen
Afdeling 2.1. Algemene bepalingen
```

### brugel-electricity-technical-regulation-2026-nl p-ab11526c7a1763190ed5d874 (context by lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
Art. 5.12. De meetinrichtingen voldoen aan de toepasselijke wettelijke en reglementaire
voorschriften, en met name aan het koninklijk besluit van 15 april 2016 betreffende meetinstrumenten en
de Europese Richtlijn 2014/32. De omzendbrieven van de Dienst Metrologie van de Federale
Overheidsdienst Economie, KMO, Middenstand en Energie, alsook de voor meetinrichtingen of hun
onderdelen geldende normen, zijn van toepassing.
```

### brugel-electricity-technical-regulation-2026-nl p-6e9746662f9ad5f9894c1682 (context by lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
secundaire toegangshouder. Het secundaire servicepunt wordt dan pseudoactief.
```

### brugel-electricity-technical-regulation-2026-nl p-b754e23c0388be142d2d57e9 (cited by lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
§4. In de winterperiode blijft de hierboven beschreven procedure van toepassing. De noodleverancier neemt
het afnamepunt en, desgevallend, de injectiepunten, over, op voorwaarde dat ze op naam staan van
dezelfde distributienetgebruiker, tot het eind van de winterperiode, dat een eind maakt aan het contract
van de toegangshouder. De levering van de distributienetgebruiker word verzekerd door de
noodleverancier. Het toegangspunt wordt niet buiten dienst gesteld op de datum van de beëindiging van de
toegang die de primaire toegangshouder heeft gevraagd.
Aan het eind van de winterperiode en bij gebrek aan een contractuele regularisatie door een
toegangshouder start de noodleverancier de in paragraaf 2 voorziene procedure.
```

### brugel-electricity-technical-regulation-2026-nl p-324f02100ac96c4117ed8c0d (context by lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
Art. 1.24. §1. Op basis van een rechterlijke beslissing die de verbreking van een residentieel contract
goedkeurt, brengt de primaire toegangshouder de andere partij minstens één maand op voorhand officieel
op de hoogte van de beslissing.
```

### brugel-electricity-technical-regulation-2026-nl p-1ef1f1049a165ba21bdbded2 (context by lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
§3. Bij gebrek aan een contractuele regularisatie door een toegangshouder ziet de distributienetbeheerder
erop toe dat alles in het werk wordt gesteld om ervoor te zorgen dat het toegangspunt waarvoor na een
vonnis een aanvraag voor de verbreking van een residentieel contract werd ingediend, op de datum van de
29
opzegging van het contract buiten dienst wordt gesteld. Wanneer de meter waarop de aanvraag betrekking
heeft een slimme meter is, heeft de distributienetbeheerder vanaf 1 januari 2026 een resultaatsverbintenis.
De buitendienststelling van het toegangspunt beëindigt het contract voor het primaire servicepunt en,
desgevallend voor het of de secundaire servicepunten.
De netbeheerder informeert de eventuele toegangshouders over het of de secundaire punten van de
buitendienststelling van het primaire servicepunt.
Als de distributienetbeheerder niet in staat is om het toegangspunt buiten dienst te stellen op de datum van
de toegestane beëindiging van de toegang tot het net, blijft de aanvraag tot de beëindiging van de toegang
van kracht tot het betrokken toegangspunt contractueel geregulariseerd is. In dit geval informeert de
distributienetbeheerder de toegangshouder en plant hij de sluiting van de meter zo vaak als nodig opnieuw,
indien nodig met de hulp van de openbare macht.
```

### brugel-electricity-technical-regulation-2026-nl p-f84b118090f826187c80666f (cited by lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
§4. Tijdens de winterperiode blijft de hierboven beschreven procedure van toepassing voor alleen het
primaire servicepunt en wordt, desgevallend, het injectiepunt automatisch overgenomen door de
noodleverancier tot het einde van de winterperiode. Het toegangspunt wordt niet buiten dienst gesteld op
de datum van de toegestane beëindiging van de toegang tot het net.
Aan het eind van de winterperiode en bij gebrek aan een contractuele regularisatie door een
toegangshouder start de noodleverancier de in artikel 1.23., §2 voorziene procedure.
Onderafdeling 3.1.4. Procedure bij verhuizing
```

### brugel-electricity-technical-regulation-2026-nl p-9f1100d2b140227cac5d8547 (context by lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
Art. 1.25. §1. De primaire toegangshouder meldt de verhuizingsaanvraag aan de
distributienetbeheerder binnen drie kalenderdagen na ontvangst van het verhuisformulier of van een ander
tegensprekelijk document, en voegt het overeenkomstige document toe. Dit document bevat ten minste de
volgende informatie:
- de datum waarop hij het oude adres verlaat of zal hebben verlaten;
- indien de distributienetbeheerder ze niet op afstand kan opnemen, de meterstand(en) die de
distributienetgebruiker op de datum van de verhuizing heeft opgenomen;
- de naam en contactgegevens van de nieuwe distributienetgebruiker of de eigenaar van het gebouw
of de installatie waarop het toegangspunt is aangesloten;
- de datum en de meterstanden die tegensprekelijk opgenomen en geformaliseerd zijn door de
inkomende en vertrekkende distributienetgebruikers, of tussen de vertrekkende distributienetgebruiker en
de eigenaar van het gebouw.
```

### brugel-electricity-technical-regulation-2026-nl p-7f98a4657249c5d0d65fdcd2 (context by lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
§5. Er wordt een bezoek gepland als de vaststelling van afgesloten en/of afgekoppelde meter op het
betreffende toegangspunt meer dan 13 maanden oud is of als de distributienetgebruiker zich niet
regulariseert binnen zes weken na de verzending van de in §3 bedoelde brief. In het laatste geval wordt er
een brief naar de eigenaar gestuurd om hem te informeren over de situatie, de gevolgen en het geplande
bezoek.
In het kader van dit bezoek deponeert de distributienetbeheerder een brief met een verzoek tot
regularisering in de ingang die toegang geeft tot de verbruiksplaats. Als de distributienetbeheerder toegang
heeft tot de meetapparatuur, zet hij de vermogensschakelaar omlaag en laat hij de brief met het verzoek tot
regularisering achter in de buurt van de meetapparatuur. Zolang de vermogensschakelaar omlaag staat, zal
de distributienetbeheerder ervoor zorgen dat de locatie niet onmiddellijk wordt verlaten, zodat nuttige
informatie kan worden verstrekt aan wie zich zou melden. Zolang de contractuele situatie niet
geregulariseerd is, zal de distributienetbeheerder zoveel bezoeken plannen als nodig is. De
distributienetbeheerder neemt de nodige maatregelen om een einde te maken aan het niet-contractuele
verbruik.
20
```

### brugel-electricity-technical-regulation-2026-nl p-8ff2ec654909d3dc6ca2c029 (cited by lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
§6. In elk geval zal de distributienetbeheerder bij elk bezoek de distributienetgebruiker ervan op de hoogte
brengen dat indien hij zich niet regulariseert, de toegang tot het net zal worden opgeschort en het verbruik
zal worden gefactureerd tegen een tarief dat hoger is dan het tarief van een toegangsgerechtigde,
onverminderd de (administratieve of technische) kosten die kunnen worden gefactureerd naargelang van
de interventies door de distributienetbeheerder.
```

### brugel-electricity-technical-regulation-2026-nl p-6b3dadf77b7c76d059d92401 (context by lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
§7. De kosten worden als volgt gedefinieerd:
1° De kosten van de elektriciteit verbruikt zonder contractuele basis zoals gedefinieerd in §1.
2° De bedoelde technische kosten omvatten, op basis van de toepasselijke tarieven, een vast bedrag
met één of meerdere bezoeken ter plaatse.
3° De administratieve kosten omvatten, op basis van de toepasselijke tarieven, een vast bedrag zonder
bezoek ter plaatse.
Deze kosten zijn van toepassing als de vaststelling van afgesloten en/of losgekoppelde meter op het
betreffende toegangspunt meer dan 13 maanden oud is of als de distributienetgebruiker zich niet
regulariseert binnen zes weken na de verzending van de in paragraaf 3 bedoelde brief.
```

### brugel-electricity-technical-regulation-2026-nl p-7f3df84f88c7cad69594f6a8 (context by lk-3564fd64-75b1-475a-93a3-6018870a2914)

```text
§3. De distributienetbeheerder stelt na een noodsituatie een verslag op en stuurt dat zo snel mogelijk naar
Brugel.
Afdeling 5. 2. Overmacht
```

### brugel-electricity-technical-regulation-2026-nl p-0b3f448c48805de03f0e45d5 (cited by lk-37b06ff4-9670-4afe-a6dc-a6dd64046e00, lk-79ef2d3c-b5ac-4f94-b794-1dd29f028f18, lk-94d8a8fa-22be-439f-99d1-666411ab366c)

```text
§5. Als de distributienetbeheerder geen toegang krijgt tot de installaties van de distributienetgebruiker op
de vermelde datum van opschorting van de toegang als gevolg van de in §1 opgesomde situaties, neemt de
distributienetbeheerder de nodige maatregelen om de elektriciteitslevering te onderbreken.
```

### brussels-electricity-technical-regulation-coordinated-2026-04-01 p-bbf026c99493ccca4e4f592d (cited by lk-37b06ff4-9670-4afe-a6dc-a6dd64046e00, lk-79ef2d3c-b5ac-4f94-b794-1dd29f028f18, lk-94d8a8fa-22be-439f-99d1-666411ab366c)

```text
§5. Si le gestionnaire du réseau de distribution n'obtient pas l’accès aux installations de l’utilisateur du réseau
de distribution à la date indiquée de suspension de l’accès résultant des situations reprises au §1er, le
gestionnaire du réseau de distribution prend les mesures nécessaires pour interrompre l’alimentation en
électricité.
```

### brussels-electricity-technical-regulation-coordinated-2026-04-01 p-cfe583f39da86aa4e6c7f8b8 (cited by lk-37b06ff4-9670-4afe-a6dc-a6dd64046e00, lk-94d8a8fa-22be-439f-99d1-666411ab366c)

```text
§6. Sauf dispositions légales ou réglementaires contraires, l'utilisateur du réseau de distribution prend en
charge les coûts de la fermeture du compteur et des éventuelles mesures complémentaires que le
gestionnaire du réseau de distribution doit prendre à cet effet si l'accès spontané n'est pas accordé.
Si l’utilisateur du réseau de distribution n'est pas connu, les coûts visés à l’alinéa 1er sont à charge du
propriétaire du logement ou de l'installation raccordé(e) au point d'accès.
```

### brussels-electricity-technical-regulation-coordinated-2026-04-01 p-67085946927af8f8c4be8b04 (context by lk-37b06ff4-9670-4afe-a6dc-a6dd64046e00)

```text
Art. 4.35. §1er. Lorsqu’un point d’accès est composé de plusieurs points de service, la suspension
d’accès concerne :
- l’entièreté du point d’accès, si la suspension d’accès porte sur le point de service primaire. Dans ce
cas l'utilisateur du réseau de distribution primaire notifie aux utilisateurs du réseau de distribution
secondaires impactés la suspension et la raison de cette suspension.
- le ou les point(s) de service secondaire(s) concernés.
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

### brugel-electricity-technical-regulation-2026-nl p-c7c4e672b680fe372aa41b9d (context by lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e, lk-fc8af4ae-b255-4384-8948-d8b79eb05c2e)

```text
Art. 3.1. Voorliggende titel beschrijft de rechten en plichten van de distributienetbeheerder en de
rechten en plichten van de distributienetgebruikers met betrekking tot de aansluiting op het distributienet.
Als zodanig is deze titel van toepassing op:
1° de aansluitingsinstallaties;
2° de installaties van de distributienetgebruiker waaronder die welke functioneel deel uitmaken van
het distributienet of die een niet te verwaarlozen invloed hebben op het functioneren van het
distributienet, op de aansluiting(en) of op de installaties van derden;
3° de installaties die via een directe lijn zijn aangesloten en de installaties die deel uitmaken van een
directe lijn.
De meetapparatuur maakt deel uit van de aansluiting en is eigendom van de distributienetbeheerder, met
uitzondering van spannings-/potentiaaltransformatoren (TT/TP) en stroomtransformatoren (TI) op het
hoogspanningsnet. De meetapparatuur valt onder Titel V wat de technische specificaties, het gebruik, het
onderhoud en de verwerking van hun gegevens betreft.
```

### brugel-electricity-technical-regulation-2026-nl p-7f2658ca4e8441e0faec9a24 (context by lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e, lk-fc8af4ae-b255-4384-8948-d8b79eb05c2e)

```text
Art. 3.62. De betaling van de aansluitingskosten houdt een onweerlegbaar vermoeden in dat de
eigenaar van de aangesloten installaties of van de installaties waarvoor een aansluiting aangevraagd is,
kennis heeft genomen van voorliggend Technisch Reglement.
```

### brugel-electricity-technical-regulation-2026-nl p-059d551a609cfba46cab18a3 (cited by lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e, lk-fc8af4ae-b255-4384-8948-d8b79eb05c2e)

```text
Art. 3.63. De aansluitingswerken worden uitgevoerd onder de verantwoordelijkheid van de
distributienetbeheerder, in overleg met de eigenaar van het gebouw of de distributienetgebruiker,
afhankelijk van de aard van het vereiste werk.
Alle of een deel van de voorbereidende of afrondende werken op privéterrein, met uitzondering van het
realiseren van de aftakking, mogen echter worden uitgevoerd door de eigenaar van het betreffende gebouw.
Dit werk wordt gespecificeerd in het aansluitingsproject of in de aansluitingsofferte. Desgevallend moet de
eigenaar van het betrokken gebouw de veiligheidsmaatregelen van de distributienetbeheerder naleven.
Alleen de distributienetbeheerder mag de aansluiting onder spanning plaatsen.
```

### brugel-electricity-technical-regulation-2026-nl p-668a9bec97d7aebe5889a1f3 (cited by lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e, lk-fc8af4ae-b255-4384-8948-d8b79eb05c2e)

```text
Art. 3.64. Het tracé van de aansluiting alsmede de opstelling en de kenmerken van de samenstellende
delen worden door de distributienetbeheerder goedgekeurd zodat de algemene veiligheid en de normale
werking van de deelelementen van de aansluiting gewaarborgd zijn en dat de opname van de
verbruiksmeters, het toezicht, het nazicht en het onderhoud gemakkelijk kunnen geschieden.
```

### brugel-electricity-technical-regulation-2026-nl p-fd75fe52685602278ee619c5 (context by lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e, lk-fc8af4ae-b255-4384-8948-d8b79eb05c2e)

```text
Art. 3.65. De distributienetbeheerder mag de eigenaar van het gebouw in kwestie verplichten tot het
doorboren van de muur en het graven van de sleuf voor het installeren van de aansluitingskabel, en dit
volgens de aanwijzingen van de distributienetbeheerder.
De kabel dient over de gehele lengte mechanisch te worden beschermd, op privédomein, in
overeenstemming met de technische specificaties van de distributienetbeheerder.
90
De muurdoorvoer wordt door de eigenaar van het gebouw afgesloten om deze water- en gasdicht te maken.
Afdeling 3.4. Procedure voor tijdelijke aansluitingen
```

### brugel-electricity-technical-regulation-2026-nl p-93b070bf49f41ca7f8ab7d59 (context by lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e)

```text
Art. 5.2. §1. De distributienetbeheerder is eigenaar van de meetinrichtingen, met uitzondering van
stroomtransformatoren (TI) en spanningstransformatoren (TP) op het hoogspanningsnet.
```

### brugel-electricity-technical-regulation-2026-nl p-491d0a61edc1aa56c616d441 (cited by lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e)

```text
§2. De distributienetbeheerder ziet toe op de kwaliteit en betrouwbaarheid van de metingen.
Daartoe is hij als enige gemachtigd om de meetinrichtingen te plaatsen, te exploiteren, ook op afstand, te
onderhouden, aan te passen of te vervangen, met inbegrip van de meetapparatuur bedoeld in Art. 5.3 al. 2.
De distributienetbeheerder verzamelt, valideert en archiveert de meetgegevens. Hij stelt ze ter beschikking
aan de verschillende actoren met inachtneming van de toepasselijke wettelijke en reglementaire bepalingen.
Op verzoek van de distributienetgebruiker biedt de distributienetbeheerder hulpmiddelen voor het
opvragen en verzenden van gegevens bij metingen met een frequentie van minder dan een kwartier waarbij
geen regels voor energieoverdracht gelden, in overeenstemming met Art. 6.17. Gegevens van deze
repatriëringstools kunnen niet worden gebruikt voor energieoverdracht, energie-uitwisseling of het delen
van elektriciteit.
```

### brugel-electricity-technical-regulation-2026-nl p-1f65263493a1bc6ba7abd18a (context by lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e)

```text
§3. De betrokken partijen respecteren de vertrouwelijkheid van gegevens en de wetgeving inzake de
verwerking en bescherming van persoonsgegevens.
```

### brugel-electricity-technical-regulation-2026-nl p-573a34945c67ebbcc91ed2d8 (context by lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e)

```text
§5. De kosten van de werken komen ten laste van de vragende partij. Indien een noodaansluiting aanwezig
is, dient de distributienetgebruiker een periodiek tarief voor de noodaansluiting te betalen overeenkomstig
de geldende tarieven en toepassingsvoorwaarden.
73
Afdeling 1.5. Tijdelijke aansluitingen
```

### brugel-electricity-technical-regulation-2026-nl p-b0cfc72c09579b04eb5fc045 (cited by lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e)

```text
Art. 3.15. Een tijdelijke aansluiting kan uitgevoerd worden onder de volgende cumulatieve
voorwaarden:
- de aansluiting wordt gebruikt voor de elektriciteitstoevoer naar installaties op bouwterreinen of
tijdelijke voorzieningen op de openbare weg;
- het gebruik van de aansluiting is beperkt in de tijd;
- geen enkele uitbreiding of versterking van het net is noodzakelijk;
- de installatie van een dergelijke aansluiting doet geen afbreuk aan de bedrijfszekerheid van het
distributienet.
De distributienetbeheerder legt de capaciteit van de tijdelijke aansluiting vast in overleg met de
distributienetgebruiker. De distributienetbeheerder kan het vermogen van de tijdelijke aansluiting wijzigen
wanneer deze de bedrijfszekerheid van het distributienet aantast. In dat geval brengt de
distributienetbeheerder de distributienetgebruiker op de hoogte.
De definitieve aansluiting wordt uitgevoerd in overeenstemming met Art. 3.9, ongeacht de voorwaarden van
de tijdelijke aansluiting.
Afdeling 1.6. Regels die van toepassing zijn op elke aansluiting en op installaties van de
distributienetgebruiker
```

### brugel-electricity-technical-regulation-2026-nl p-58a8941083c9e7b3b8d0f649 (context by lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e)

```text
Art. 3.16. Elke aansluiting, alsook elke op de distributienetten aangesloten installatie van een
distributienetgebruiker moet voldoen aan de toepasselijke reglementen en normen voor elektrische
installaties, aan de bepalingen van dit Technisch Reglement en, desgevallend, aan het aansluitingscontract.
Vóór het in dienst stellen van een aansluiting bezorgt de distributienetgebruiker aan de
distributienetbeheerder het bewijs dat zijn installaties aan de wettelijke of reglementaire verplichtingen
voldoen. Dit bewijs moet worden geleverd door een verslag van een erkende keuringsinstelling zoals
bedoeld in het AREI.
```

### brugel-electricity-technical-regulation-2026-nl p-274b0f7c2cba6a03305f4621 (context by lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e)

```text
Art. 3.109. Wanneer een aanvraag wordt ingediend voor de installatie van een gedecentraliseerde
productie-eenheid stroomafwaarts van een privénetcabine, analyseren de distributienetbeheerder en de
privénetbeheerder samen de situatie en passen ze, in het kader van de installatie van deze
gedecentraliseerde productie-eenheid, een oplossing toe om dit privénet te schrappen.
Hoofdstuk 6. Overgangsmaatregel
```

### brugel-electricity-technical-regulation-2026-nl p-758583baa56148ed99e9b32d (cited by lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e)

```text
Art. 3.110. De overeenkomsten met betrekking tot een aansluiting die afgesloten zijn vóór het in voege
treden van voorliggend Technisch Reglement, blijven van toepassing in de mate waarin zij niet in tegenstrijd
zijn met het technisch reglement en zolang er geen aansluitingscontract voor in de plaats is gekomen.
102
Titel IV: Toegangscode
Hoofdstuk 1. Algemene beginselen
```

### brugel-electricity-technical-regulation-2026-nl p-7ae94cfe21b0ed7f88586bbc (context by lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e)

```text
Art. 4.1. De Toegangscode (Titel IV) bevat de bepalingen met betrekking tot de toegang tot het
distributienet voor afname, injectie, flexibiliteit en elektriciteitsdelen.
```

### brugel-electricity-technical-regulation-2026-nl p-433038ab3a6c32800fd2e397 (context by lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e)

```text
§2. De vernieuwing van de apparatuur beoogd in paragraaf 1, alinea 1, om reden dat de installaties van de
distributienetgebruiker gewijzigd zijn en de aanpassingen vanwege een wijziging van de afname- of
injectiekenmerken of een wijziging van het vermogen dat de distributienetgebruiker vraagt, zijn voor
rekening van deze laatste.
```

### brugel-electricity-technical-regulation-2026-nl p-f5669cfa28896a5375251861 (cited by lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e)

```text
§3. De distributienetbeheerder is als enige gemachtigd om te oordelen of de ouderdom van een aansluiting
de vernieuwing ervan vereist.
De vernieuwing van aansluitingsinstallaties wegens ouderdom wordt ten laste genomen volgens de
geldende tarieven. De distributienetbeheerder bepaalt de kenmerken van de nieuwe aansluiting, die niet
dezelfde hoeven te zijn als van de bestaande aansluiting.
```

### brugel-electricity-technical-regulation-2026-nl p-bbe9cebee81a9dd43305ae03 (context by lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e)

```text
§4. Indien de vernieuwing, onverminderd het bepaalde in Art. 3.13, §4, geldt voor een deel van het
distributienet waarvan de lengte op privéterrein het bepaalde in Art. 3.13, §4 overschrijdt, dan is de aan die
vernieuwing verbonden meerkost voor rekening van de eigenaar van het gebouw / de site in kwestie, tegen
de geldende tarieven.
```

### brugel-electricity-technical-regulation-2026-nl p-06dd97e1a5b0fe92c182a134 (context by lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e)

```text
§3. In gebouwen met een collectieve aansluiting stelt de eigenaar van het gebouw / de site of de door hem
gemachtigde partij voor het groeperen van de meetinrichtingen en andere aansluitingsinstallaties een of
meer daartoe geschikte ruimten, of een of meer daartoe geschikte locaties gratis ter beschikking van de
distributienetbeheerder. Deze moeten geschikt zijn voor het doel en voldoen aan de vereisten van de
distributienetbeheerder. Deze ruimte(n) moet(en) net en opgeruimd zijn, en zo dicht mogelijk bij de
openbare weg liggen, bij voorkeur in de gemeenschappelijke delen van het aangesloten gebouw en bij
voorkeur in de kelder. Als er geen kelder is, ligt / liggen de ruimte(n) op de begane grond of op zijn minst op
een gemakkelijk bereikbare plaats.
72
```

### brugel-electricity-technical-regulation-2026-nl p-36d8d4ecfcf449e5011831da (cited by lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e)

```text
§ 4. Behoudens uitdrukkelijke andersluidende toestemming vanwege de distributienetbeheerder is de
lengte van het distributienet op de privéterrein beperkt tot tien meter per kabel, te rekenen vanaf de
scheidingsgrens met de openbare weg. De in §§1 tot 3 bedoelde ruimten of delen van de muur moeten
onder deze omstandigheden voldoen aan deze eis. Desgevallend plaatst de distributienetbeheerder een
aansluitingsinstallatie op de privélocatie.
Afdeling 1.4. Noodaansluitingen
```

### brugel-electricity-technical-regulation-2026-nl p-02f853e1670fc5837b0aa857 (context by lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e)

```text
Art. 3.14. §1. De distributienetbeheerder mag uitzonderlijkerwijs (bijvoorbeeld kritieke infrastructuur
in de zin van de Europese Richtlijn 2008/114) een noodaansluiting installeren op aanvraag van een
distributienetgebruiker die aangesloten is op het hoogspanningsnet. In de zin van voorliggend Technisch
Reglement is een noodaansluiting een aanvullende aansluiting op de eerste aansluiting van het gebouw / de
site. De noodaansluiting is ten opzichte van het distributienet voldoende onafhankelijk van de eerste
aansluiting.
De distributienetgebruiker mag bij onderbreking van de elektriciteitstoevoer op de normale aansluiting
overschakelen op de noodaansluiting zonder technische interventie van de distributienetbeheerder. Het
overschakelingsprotocol wordt gedefinieerd in de exploitatieprocedure die bij het aansluitingscontract is
gevoegd.
De noodaansluiting is naar keuze van de distributienetbeheerder ofwel een specifiek voor de
distributienetgebruiker bestemde aansluiting op een koppelpunt met het transmissienet of gewestelijk
transmissienet, ofwel een aansluiting die via het distributienet wordt geïnstalleerd.
De noodaansluiting wordt geïnstalleerd volgens dezelfde aansluitingswijze als de eerste aansluiting van de
distributienetgebruiker.
```

### brussels-electricity-technical-regulation-coordinated-2026-04-01 p-5b851650ed51fbc4f4255e6f (context by lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e)

```text
§3. Dans les bâtiments avec un branchement collectif, le propriétaire du bien immeuble/ site ou la partie
qu’il a mandatée met gratuitement à la disposition du gestionnaire du réseau de distribution pour le
regroupement des équipements de comptage et autres installations de raccordement, un ou plusieurs
locaux, ou un ou plusieurs emplacements qui satisfont à cet objectif et aux exigences du gestionnaire du
réseau de distribution. Ce ou ces locaux sont salubres et situés le plus près possible de la voirie,
obligatoirement dans les parties communes de l’immeuble raccordé et prioritairement en cave. En l’absence
de cave, le ou les locaux sont situés au rez-de-chaussée ou, à tout le moins, dans un lieu facilement
accessible.
```

### brussels-electricity-technical-regulation-coordinated-2026-04-01 p-7af11e3bf430f7667f239dc4 (cited by lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e)

```text
§ 4. Sauf accord exprès du gestionnaire du réseau de distribution, la longueur du raccordement en domaine
privé est limitée à dix mètres, calculés à partir de la limite de séparation avec la voie publique. Les locaux ou
parties de mur visés aux §§ 1 à 3 devront, dans ces conditions, intégrer cette contrainte. Le cas échéant, le
gestionnaire du réseau de distribution place une installation de raccordement dans le site privatif.
Section 1.4. Raccordements de secours
```

### brussels-electricity-technical-regulation-coordinated-2026-04-01 p-f65fa93c739ee0051069aad1 (context by lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e)

```text
Art. 3.14. §1er. Le gestionnaire du réseau de distribution peut, à titre exceptionnel (par exemple :
infrastructure critique au sens de la Directive Européenne 2008/114), installer un raccordement de secours
au réseau haute tension à la demande de l’utilisateur du réseau de distribution raccordé au réseau haute
tension. Au sens du présent règlement technique, un raccordement de secours est un raccordement
supplémentaire au premier raccordement du bien immeuble/site. Le raccordement de secours est, par
rapport au réseau de distribution, suffisamment indépendant du premier raccordement.
L’utilisateur du réseau de distribution peut, en cas d’interruption de l’alimentation sur le raccordement
normal, basculer sur son raccordement de secours sans intervention technique du gestionnaire du réseau
de distribution. Le protocole de basculement est défini dans la procédure d’exploitation annexée au contrat
de raccordement.
Au choix du gestionnaire du réseau de distribution, le raccordement de secours est, soit, un raccordement
spécifiquement dédicacé à l’utilisateur du réseau de distribution sur un point d’interconnexion avec le
réseau de transport ou de transport régional, soit, installé à partir du réseau de distribution.
Le raccordement de secours est installé selon le même mode de raccordement que le premier raccordement
de l’utilisateur du réseau de distribution.
```

### brugel-electricity-technical-regulation-2026-nl p-da35b3d05e6b61ffdd0e4656 (context by lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e)

```text
§6. Deze paragraaf is van toepassing op aanvragen die geen betrekking hebben op een of meer laadpunten.
Wanneer het in een aanpassingsaanvraag gevraagde ter beschikking gestelde vermogen van een collectieve
aftakking hoger is dan het standaard ter beschikking gestelde vermogen en een aanpassing van deze
collectieve aftakking vereist, informeert de distributienetbeheerder de distributienetgebruiker hierover.
De distributienetgebruiker dient een werkaanvraag in. De in Titel III bedoelde procedure is van toepassing.]
Afdeling 1.3. Terbeschikkingstelling van infrastructuur voor de aansluitingsinstallaties.
```

### brugel-electricity-technical-regulation-2026-nl p-837960fe770916d51f5345b4 (cited by lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e)

```text
Art. 3.11. Voor het plaatsen van de meetinrichting en van andere apparatuur die deel uitmaakt van de
aansluiting op het hoogspanningsnet, stelt de distributienetgebruiker een ruimte ter beschikking van de
distributienetbeheerder, die voldoet aan eisen van laatstgenoemde. De modaliteiten voor deze
terbeschikkingstelling worden in onderling akkoord tussen de betrokken partijen vastgelegd, in
overeenstemming met de geldende technische en aanvullende voorschriften.
Behoudens uitdrukkelijke andersluidende toestemming vanwege de distributienetbeheerder is de lengte
van de aansluiting op de privélocatie beperkt tot tien meter per kabel, te rekenen vanaf de scheidingsgrens
met de openbare weg. De in alinea 1 bedoelde ruimte moet onder deze omstandigheden aan deze eis
voldoen. Desgevallend plaatst de distributienetbeheerder een installatie op de privélocatie.
```

### brugel-electricity-technical-regulation-2026-nl p-c2d255e6ab6ba8b42c6efb3f (context by lk-4cb14ffc-e7d4-4131-a909-b44e452c8c2e)

```text
Art. 3.12. §1. De eigenaar van het gebouw / de site stelt de distributienetbeheerder de nodige
infrastructuren ter beschikking om er de aansluitapparatuur of, desgevallend, distributienetapparatuur op
te stellen. De infrastructuren voldoen aan de geldende technische en aanvullende voorschriften, in het
71
bijzonder CCLB 110 voor meterlokalen en CCLB 160 voor de compartimenten van een klein geprefabriceerd
gebouw voor een commerciële activiteit.
Indien de in alinea 1 bedoelde ter beschikking gestelde infrastructuren enkel dienen voor de
stroomvoorziening van het gebouw / de site in kwestie, gebeurt dit gratis.
Indien de in alinea 1 bedoelde ter beschikking gestelde infrastructuren dienen voor de stroomvoorziening
van andere gebouwen/sites of voor de versterking van het distributienet, betaalt de distributienetbeheerder
daarvoor een vergoeding. Deze vergoeding is eenmalig en forfaitair. Ze wordt door de
distributienetbeheerder bepaald op basis van objectieve en niet-discriminerende criteria. De
vergoedingsmodaliteiten worden gepubliceerd op de website van de distributienetbeheerder na
goedkeuring door Brugel.
```

### brugel-electricity-technical-regulation-2026-nl p-0ee74868837fda991d3f1c80 (cited by lk-79ef2d3c-b5ac-4f94-b794-1dd29f028f18, lk-94d8a8fa-22be-439f-99d1-666411ab366c, lk-fd571624-b450-4939-9b82-6c8aed44d77b)

```text
§4. De kosten voor het opschorten en herstellen van de toegang zijn voor rekening van de
distributienetgebruiker of de toegangsgerechtigde in kwestie, naargelang van het geval, wanneer de
114
opschorting aan één van beide te wijten is, overeenkomstig de geldende tarieven. In de andere gevallen zijn
kosten voor rekening van de distributienetbeheerder.
```

### brussels-electricity-technical-regulation-coordinated-2026-04-01 p-ac28e485b553b6978a2f544a (cited by lk-79ef2d3c-b5ac-4f94-b794-1dd29f028f18, lk-94d8a8fa-22be-439f-99d1-666411ab366c, lk-fd571624-b450-4939-9b82-6c8aed44d77b)

```text
§4. Les frais de suspension d’accès et de son rétablissement sont à la charge de l’utilisateur du réseau de
distribution concerné ou du détenteur d’accès, selon le cas, concerné lorsque la suspension est due à son
fait, conformément aux tarifs applicables. Dans les autres cas, les frais sont à la charge du gestionnaire du
réseau de distribution.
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

