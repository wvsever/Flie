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
  "seconds": 14.5,
  "detail": "run by the remote factory executor at 93144df364f6a36e607574c63f2a08f2025e53d6"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.5,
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

## lk-fd571624-b450-4939-9b82-6c8aed44d77b

- inputSha256: `08aa7f6d776c3992cb55814886e4a9b4d90ccbf80b8d13d4b574a37e3ab967d6`
- dependencyDigests: `{"lk-3564fd64-75b1-475a-93a3-6018870a2914": "5fbae78834e397079ba71a46a025f9616fcdd6168aae36fd336d370f7bb1df51"}`
- passages: brugel-electricity-technical-regulation-2026-nl/p-2fb4899c868f6f723f0ec967 (context), brugel-electricity-technical-regulation-2026-nl/p-8449faa37da8f4b1bfd87fb1 (cited), brugel-electricity-technical-regulation-2026-nl/p-0ee74868837fda991d3f1c80 (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-a1cd1869105c230f328b28dd (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-9b67d9dca12ccd6c16614325 (cited), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-ac28e485b553b6978a2f544a (context), brugel-electricity-technical-regulation-2026-nl/p-6d09216cc22d4464ae87c9ec (context), brugel-electricity-technical-regulation-2026-nl/p-80c633dee1a7ecf29befe8e8 (cited), brugel-electricity-technical-regulation-2026-nl/p-86c4344940f90e0ee1569bc0 (context), brugel-decision-259-2024-electricity-technical-regulation/p-2a1a123a1f9b4e10779e453d (context), brugel-decision-259-2024-electricity-technical-regulation/p-17d2836c3b9426565496717f (cited), brugel-decision-259-2024-electricity-technical-regulation/p-1b89c597002ad74e646eaa96 (cited), brugel-decision-259-2024-electricity-technical-regulation/p-3e44f42e476d713c1dc3057e (context), brugel-electricity-technical-regulation-2026-nl/p-74913edd4f1b085fd443c19c (cited), brugel-electricity-technical-regulation-2026-nl/p-ce68fe99c0db777e5041c3d9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fd571624-b450-4939-9b82-6c8aed44d77b","kind":"reference","title":"Brussels electricity distribution technical regulation (approved by Brugel decision 259, in force since 1 April 2024; coordinated text at 1 April 2026) art. 4.34, § 3: every suspension of access under § 1 takes the form of temporarily putting the access point concerned out of service, which may be done remotely in accordance with art. 26decies of the Ordinance","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-8449faa37da8f4b1bfd87fb1","quote":"§3. Elke opschorting van toegang zoals bedoeld in §1 gaat gepaard met het tijdelijk buiten dienst stellen van\nhet betrokken toegangspunt. Deze buitendienststelling kan op afstand worden uitgevoerd in\novereenstemming met artikel 26decies van de Ordonnantie."},{"id":"e2","sourceId":"brussels-electricity-technical-regulation-coordinated-2026-04-01","passageId":"p-9b67d9dca12ccd6c16614325","quote":"§3. Toute suspension d'accès visée au §1er se traduit par la mise hors service temporaire du point d'accès\nconcerné. Cette mise hors service peut être faite à distance conformément à l’article 26decies de\nl’ordonnance."},{"id":"e3","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-80c633dee1a7ecf29befe8e8","quote":"Art. 4.34. §1. De distributienetbeheerder mag, op eigen initiatief of op vraag van de\ntoegangsgerechtigde, de toegang van de distributienetgebruiker tot het distributienet tot het distributienet\nin de volgende gevallen geheel of gedeeltelijk opschorten:\n1° krachtens het toegangscontract;\n2° in noodsituaties;\n3° indien de veiligheid, betrouwbaarheid, efficiëntie van het distributienet of de veiligheid van\npersonen of goederen in gevaar zijn, onder meer doordat de werken zoals beoogd in Art. 1.39, Art.\n1.46, Art. 3.90 en Art. 3.92 niet binnen de toegedeelde termijn uitgevoerd werden;\n4° wanneer het vermogen dat werkelijk door een op hoogspanning aangesloten\ndistributienetgebruiker afgenomen of geïnjecteerd wordt, het aansluitingsvermogen bij herhaling\nmet meer dan 10% overschrijdt. Indien het schijnbaar vermogen niet wordt gemeten, wordt\nrekening gehouden met een vermogensfactor (cos phi) van 0,9;\n5° onverminderd de toepasselijke ordonnanties, wanneer een distributienetgebruiker of diens\ntoegangsgerechtigde, na ingebrekestelling waarin een redelijke regularisatietermijn vastgelegd\nwordt, zijn financiële verplichtingen tegenover de distributienetbeheerder niet nakomt;\n6° onverminderd de toepasselijke ordonnanties, wanneer de distributienetbeheerder een manipulatie\nof aantasting van de integriteit van de meetinrichting of aansluitapparatuur vaststelt;\n7° wanneer de distributienetgebruiker nalaat een leveringscontract terugkoopcontract voor\nelektriciteit af te sluiten met een toegangsgerechtigde en/of dergelijk contract voor te leggen. De\ndistributienetbeheerder vraagt de distributienetgebruiker eerst om zijn toestand te regulariseren;"},{"id":"e4","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-17d2836c3b9426565496717f","quote":"Article 2 : D’abroger toutes les précédentes versions des règlements techniques et de les\nremplacer par celui-ci dès son entrée en vigueur ;"},{"id":"e5","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-1b89c597002ad74e646eaa96","quote":"Article 3 : Que le règlement technique entre en vigueur le 1er avril 2024 ;"},{"id":"e6","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-74913edd4f1b085fd443c19c","quote":"Gecoördineerde versie bijgewerkt op 1 april 2026\nDe oorspronkelijke versie is het Technisch reglement voor het beheer van het distributienet voor elektriciteit in het\nBrussels Hoofdstedelijk Gewest en de toegang ertoe, opgesteld op basis van artikel 9ter, eerste lid, van de\nordonnantie van 19 juli 2001 betreffende de organisatie van de elektriciteitsmarkt in het Brussels Hoofdstedelijk\nGewest, goedgekeurd door BRUGEL (beslissing nr. 259 van 21 februari 2024, Belgisch Staatsblad, 18 maart 2024).\nDe wijzigingen aan het technisch reglement aangebracht door beslissing nr. 305 van BRUGEL van 18 december 2024\nstaan tussen vierkante haken [xxx].\nDe wijzigingen aan het technisch reglement aangebracht door beslissing nr. 380 van BRUGEL van 26 februari 2026\nstaan tussen dubbele haken [[xxx]]."}],"actor":{"text":"The distribution network operator carries out the suspension.","evidenceIds":["e1","e2","e3"]},"action":{"text":"The access point concerned is temporarily put out of service; this may be done remotely.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Access is suspended under § 1.","evidenceIds":["e3","e1"]},{"text":"Remote action must be in accordance with art. 26decies of the Ordinance.","evidenceIds":["e1","e2"]}],"timing":[{"text":"In force since 1 April 2024. The coordinated text at 1 April 2026 marks no change to this provision.","evidenceIds":["e4","e5","e6"]}],"limitations":["Text basis: the coordinated versions updated to 1 April 2026, Dutch from Brugel and French from Sibelga. They are coordinations, not the Gazette text. They mark changes by Brugel decisions 305 (2024) and 380 (2026) with brackets; no bracket stands in the quoted provision. The Gazette of 18 March 2024 (archived PDF, pages 32521-32522 in Dutch and 32696-32697 in French) has no usable text layer; its page images were read by eye by the author and show the same rule. The binding text cannot be quoted by the index.","The Ordinance of 19 July 2001 on the Brussels electricity market is not archived. Its definitions apply to the regulation (art. 1.2, § 1) and it may contain stricter or protective rules; their effect on this rule is UNKNOWN.","The content of art. 26decies of the Ordinance is UNKNOWN here, so the conditions for remote action are not stated.","Where an access point has several service points, art. 4.35 says how far the suspension reaches; it is not recorded here.","The 2018 rule (art. 173, record lk-0f34bbf3-aa94-463e-917d-c49eef4ef87d) was repealed from 1 April 2024.","Research record only: not legal advice, no executable rule, no compliance conclusion or government submission. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e4","e5"],"note":"Brugel decision 259 of 21 February 2024, arts. 2-3: the regulation replaces all earlier versions from 1 April 2024."},"applicationUntil":{"status":"UNKNOWN","note":"No end date is stated in the coordinated text at 1 April 2026."},"verifiedOn":"2026-12-23"},"relationships":[{"type":"DEPENDS_ON","target":"lk-3564fd64-75b1-475a-93a3-6018870a2914","evidenceIds":["e3"],"note":"Applies to a suspension of access decided under § 1."}],"lifecycle":{"state":"ACTIVE","reason":"New record for issue #630; the older record on the 2018 regulation describes repealed law."}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brugel-electricity-technical-regulation-2026-nl p-86c4344940f90e0ee1569bc0 (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-fd571624-b450-4939-9b82-6c8aed44d77b)

```text
8° in de gevallen voorzien in het technisch reglement
9° wanneer er niet langer een primaire toegangsgerechtigde is;
10° wanneer een prosumer geen bidirectionele of slimme meter heeft;
11° wanneer een distributienetgebruiker stroom injecteert zonder contract voor de terugkoop van
elektriciteit.
De toegang wordt enkel opgeschort gedurende de tijd die strikt nodig is om de toestanden zoals vermeld in
alinea 1 te regulariseren.
```

### brugel-electricity-technical-regulation-2026-nl p-2fb4899c868f6f723f0ec967 (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-fd571624-b450-4939-9b82-6c8aed44d77b)

```text
§2. De distributienetbeheerder motiveert zijn beslissing zo spoedig mogelijk aan de betrokken
distributienetgebruiker. Als er wijzigingen aan de installaties of de aansluiting van de distributienetgebruiker
nodig zijn om de toegang tot het net te herstellen, brengt de distributienetbeheerder de
distributienetgebruiker hiervan op de hoogte.
```

### brugel-electricity-technical-regulation-2026-nl p-8449faa37da8f4b1bfd87fb1 (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-fd571624-b450-4939-9b82-6c8aed44d77b)

```text
§3. Elke opschorting van toegang zoals bedoeld in §1 gaat gepaard met het tijdelijk buiten dienst stellen van
het betrokken toegangspunt. Deze buitendienststelling kan op afstand worden uitgevoerd in
overeenstemming met artikel 26decies van de Ordonnantie.
```

### brussels-electricity-technical-regulation-coordinated-2026-04-01 p-d6d3a898991e3b8db5afc8d3 (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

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

### brussels-electricity-technical-regulation-coordinated-2026-04-01 p-9b67d9dca12ccd6c16614325 (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-fd571624-b450-4939-9b82-6c8aed44d77b)

```text
§3. Toute suspension d'accès visée au §1er se traduit par la mise hors service temporaire du point d'accès
concerné. Cette mise hors service peut être faite à distance conformément à l’article 26decies de
l’ordonnance.
```

### brugel-electricity-technical-regulation-2026-nl p-6d09216cc22d4464ae87c9ec (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-fd571624-b450-4939-9b82-6c8aed44d77b)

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

### brugel-electricity-technical-regulation-2026-nl p-80c633dee1a7ecf29befe8e8 (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-fd571624-b450-4939-9b82-6c8aed44d77b)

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

### brugel-decision-259-2024-electricity-technical-regulation p-2a1a123a1f9b4e10779e453d (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-fd571624-b450-4939-9b82-6c8aed44d77b)

```text
Article 1 : D’approuver la proposition de SIBELGA de règlement technique pour la gestion de
réseau de distribution d’électricité et l'accès à celui-ci ;
```

### brugel-decision-259-2024-electricity-technical-regulation p-17d2836c3b9426565496717f (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-fd571624-b450-4939-9b82-6c8aed44d77b)

```text
Article 2 : D’abroger toutes les précédentes versions des règlements techniques et de les
remplacer par celui-ci dès son entrée en vigueur ;
```

### brugel-decision-259-2024-electricity-technical-regulation p-1b89c597002ad74e646eaa96 (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-fd571624-b450-4939-9b82-6c8aed44d77b)

```text
Article 3 : Que le règlement technique entre en vigueur le 1er avril 2024 ;
```

### brugel-decision-259-2024-electricity-technical-regulation p-3e44f42e476d713c1dc3057e (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-fd571624-b450-4939-9b82-6c8aed44d77b)

```text
Article 4 : De publier la version approuvée du règlement technique sur son site ainsi qu’au
Moniteur belge.
* *
*
9/9 21/02/2024
```

### brugel-electricity-technical-regulation-2026-nl p-74913edd4f1b085fd443c19c (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-fd571624-b450-4939-9b82-6c8aed44d77b)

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

### brugel-electricity-technical-regulation-2026-nl p-ce68fe99c0db777e5041c3d9 (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-fd571624-b450-4939-9b82-6c8aed44d77b)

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

### brugel-electricity-technical-regulation-2026-nl p-4a6dcae49b06915c173da9c9 (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
§3. Alvorens de in §2 vermelde inspecties, tests, proeven of interventies uit te voeren, stelt de
distributienetgebruiker de distributienetbeheerder schriftelijk in kennis van de toepasselijke
veiligheidsvoorschriften. Doet hij dat niet, dan volgt de distributienetbeheerder zijn eigen
veiligheidsvoorschriften.
Hoofdstuk 5. Tussenkomst van de distributienetbeheerder bij noodsituaties en
gevallen van overmacht
Afdeling 5. 1. Definitie van een noodsituatie.
```

### brugel-electricity-technical-regulation-2026-nl p-594b11149fd19a4bbf2dc666 (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
Art. 1.44. §1. In dit Technisch Reglement wordt als noodsituatie beschouwd, elke situatie die vanwege
de distributienetbeheerder een dringende en aangepaste tussenkomst vereist om de veilige en betrouwbare
werking van het distributienet te kunnen waarborgen en/of herstellen, en/of om mogelijke schade aan
personen en/of goederen te voorkomen.
De distributienetbeheerder rechtvaardigt deze interventie a posteriori bij distributienetgebruikers die bij
deze tussenkomst betrokken zijn.
```

### brugel-electricity-technical-regulation-2026-nl p-5fbf1eacbff89a8e9d23b414 (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
§2. Een situatie die het gevolg is van een geval van overmacht, wordt automatisch als een noodsituatie
beschouwd.
```

### brugel-electricity-technical-regulation-2026-nl p-d15499fa52e1d9d36902537a (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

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

### brugel-electricity-technical-regulation-2026-nl p-12b10edbf746057a4d6472de (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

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

### brugel-electricity-technical-regulation-2026-nl p-2db110df700d325e4fb1baaf (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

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

### brugel-electricity-technical-regulation-2026-nl p-f428d6e384cf5264dbc48680 (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
§6. Tenzij anders bepaald door de wet- of regelgeving, draagt de distributienetgebruiker de kosten voor het
sluiten van de meter en alle eventuele bijkomende maatregelen die de distributienetbeheerder hiertoe moet
nemen als er geen spontane toegang wordt verleend.
Indien de distributienetgebruiker onbekend is, worden de in alinea 1 bedoelde kosten gedragen door de
eigenaar van de woning of installatie die op het toegangspunt is aangesloten.
```

### brugel-electricity-technical-regulation-2026-nl p-d3c53c6dfcc1507550003e08 (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
Art. 4.35. §1. Als een toegangspunt uit meerdere servicepunten bestaat, heeft de opschorting van de
toegang betrekking op:
- het volledige toegangspunt, als de opschorting van de toegang het primaire servicepunt betreft. In
dit geval brengt de primaire distributienetgebruiker de betrokken secundaire
distributienetgebruikers op de hoogte van de opschorting en de reden daarvoor.
- het/de secundaire servicepunt(en).
```

### brugel-electricity-technical-regulation-2026-nl p-eac666f150086ab76689b4a1 (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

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

### brugel-electricity-technical-regulation-2026-nl p-0ee74868837fda991d3f1c80 (context by lk-fd571624-b450-4939-9b82-6c8aed44d77b)

```text
§4. De kosten voor het opschorten en herstellen van de toegang zijn voor rekening van de
distributienetgebruiker of de toegangsgerechtigde in kwestie, naargelang van het geval, wanneer de
114
opschorting aan één van beide te wijten is, overeenkomstig de geldende tarieven. In de andere gevallen zijn
kosten voor rekening van de distributienetbeheerder.
```

### brussels-electricity-technical-regulation-coordinated-2026-04-01 p-ac28e485b553b6978a2f544a (context by lk-fd571624-b450-4939-9b82-6c8aed44d77b)

```text
§4. Les frais de suspension d’accès et de son rétablissement sont à la charge de l’utilisateur du réseau de
distribution concerné ou du détenteur d’accès, selon le cas, concerné lorsque la suspension est due à son
fait, conformément aux tarifs applicables. Dans les autres cas, les frais sont à la charge du gestionnaire du
réseau de distribution.
```

