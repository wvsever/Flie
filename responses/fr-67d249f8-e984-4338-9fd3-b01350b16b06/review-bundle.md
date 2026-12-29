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
  "detail": "run by the remote factory executor at 35103871d29efa2dc98c4daad36b95de13ed7fc6"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.8,
  "detail": "run by the remote factory executor at 35103871d29efa2dc98c4daad36b95de13ed7fc6"
 }
]
```

## lk-1ce1a9c7-2252-4662-8e27-927af72d68b3

- inputSha256: `f3e165d754af232b735b5cdec95570147fa6b37fe19dcec3da6e6bb4cf65ad41`
- dependencyDigests: `{"lk-3564fd64-75b1-475a-93a3-6018870a2914": "ee217c68b91b46aaa4df3d3149df478121fde7308c8f59cb874d0dd3b8721d56"}`
- passages: brugel-electricity-technical-regulation-2026-nl/p-86c4344940f90e0ee1569bc0 (context), brugel-electricity-technical-regulation-2026-nl/p-2fb4899c868f6f723f0ec967 (cited), brugel-electricity-technical-regulation-2026-nl/p-8449faa37da8f4b1bfd87fb1 (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-d6d3a898991e3b8db5afc8d3 (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-a1cd1869105c230f328b28dd (cited), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-9b67d9dca12ccd6c16614325 (context), brugel-electricity-technical-regulation-2026-nl/p-6d09216cc22d4464ae87c9ec (context), brugel-electricity-technical-regulation-2026-nl/p-80c633dee1a7ecf29befe8e8 (cited), brugel-decision-259-2024-electricity-technical-regulation/p-2a1a123a1f9b4e10779e453d (context), brugel-decision-259-2024-electricity-technical-regulation/p-17d2836c3b9426565496717f (cited), brugel-decision-259-2024-electricity-technical-regulation/p-1b89c597002ad74e646eaa96 (cited), brugel-decision-259-2024-electricity-technical-regulation/p-3e44f42e476d713c1dc3057e (context), brugel-electricity-technical-regulation-2026-nl/p-74913edd4f1b085fd443c19c (cited), brugel-electricity-technical-regulation-2026-nl/p-ce68fe99c0db777e5041c3d9 (context), brugel-electricity-technical-regulation-2026-nl/p-e923796c6a4363d57337b74e (context), brugel-electricity-technical-regulation-2026-nl/p-cb29e0697dc669c84c7fa919 (cited), brugel-electricity-technical-regulation-2026-nl/p-27faa47ca825737e6586d874 (cited), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-64799d3976f0289b257d8c4b (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-b730bd2b45adf17a70dba392 (cited), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-61747db20ef1587b6ea8d9fa (context), brugel-electricity-technical-regulation-2026-nl/p-ba3a5edce08eabb237a3d081 (context), brugel-electricity-technical-regulation-2026-nl/p-4a6dcae49b06915c173da9c9 (context), brugel-electricity-technical-regulation-2026-nl/p-594b11149fd19a4bbf2dc666 (cited), brugel-electricity-technical-regulation-2026-nl/p-5fbf1eacbff89a8e9d23b414 (context), brugel-electricity-technical-regulation-2026-nl/p-d15499fa52e1d9d36902537a (context), brugel-electricity-technical-regulation-2026-nl/p-12b10edbf746057a4d6472de (cited), brugel-electricity-technical-regulation-2026-nl/p-2db110df700d325e4fb1baaf (context), brugel-electricity-technical-regulation-2026-nl/p-28a2479553117f0f2818724b (context), brugel-electricity-technical-regulation-2026-nl/p-e6b01b04d8242a70966e60da (cited), brugel-electricity-technical-regulation-2026-nl/p-574aa19f2d2d1fb434dfc193 (context), brugel-electricity-technical-regulation-2026-nl/p-f428d6e384cf5264dbc48680 (context), brugel-electricity-technical-regulation-2026-nl/p-d3c53c6dfcc1507550003e08 (cited), brugel-electricity-technical-regulation-2026-nl/p-eac666f150086ab76689b4a1 (context), brugel-electricity-technical-regulation-2026-nl/p-33bfb49205df76b71297c4d1 (context), brugel-electricity-technical-regulation-2026-nl/p-70e10bf337516a175e86fbe6 (cited), brugel-electricity-technical-regulation-2026-nl/p-5df4c3a71acd6321c3329661 (context), be-2001031386-faolex-fr/p-1b85070a37862ae20e04ab88 (context), be-2001031386-faolex-fr/p-2c8a64b381ce47dfabb888d6 (cited), be-2001031386-faolex-fr/p-58faa581f1f81143d89b6251 (context), be-2001031386-faolex-fr/p-0f380a87c700fb0aece4b9fd (context), be-2001031386-faolex-fr/p-7dcc3d84890772f7a09e2b96 (cited), be-2001031386-faolex-fr/p-0b6d1d5a1103ff33aa77434e (context), be-2001031386-faolex-fr/p-895b5c25f8d69c0cbf06cc8f (context), be-2001031386-faolex-fr/p-22e04de8f84fa6f1d65745fd (cited), be-2001031386-faolex-fr/p-840060ce9e64f971b1953cc9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1ce1a9c7-2252-4662-8e27-927af72d68b3","kind":"obligation","title":"Brussels electricity distribution technical regulation (approved by Brugel decision 259, in force since 1 April 2024; coordinated text at 1 April 2026) art. 4.34, § 2: the distribution network operator gives the network user concerned the reasons for its decision to suspend access as soon as possible, and informs the user if changes to the installations or connection are needed to restore access","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-2fb4899c868f6f723f0ec967","quote":"§2. De distributienetbeheerder motiveert zijn beslissing zo spoedig mogelijk aan de betrokken\ndistributienetgebruiker. Als er wijzigingen aan de installaties of de aansluiting van de distributienetgebruiker\nnodig zijn om de toegang tot het net te herstellen, brengt de distributienetbeheerder de\ndistributienetgebruiker hiervan op de hoogte."},{"id":"e2","sourceId":"brussels-electricity-technical-regulation-coordinated-2026-04-01","passageId":"p-a1cd1869105c230f328b28dd","quote":"§2. Le gestionnaire du réseau de distribution justifie, dans les plus brefs délais, sa décision à l’utilisateur du\nréseau de distribution concerné. Si des modifications sur les installations de l’utilisateur du réseau de\ndistribution ou sur son raccordement sont nécessaires afin de rétablir l’accès au réseau, le gestionnaire du\nréseau de distribution en informe l’utilisateur du réseau de distribution."},{"id":"e3","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-80c633dee1a7ecf29befe8e8","quote":"Art. 4.34. §1. De distributienetbeheerder mag, op eigen initiatief of op vraag van de\ntoegangsgerechtigde, de toegang van de distributienetgebruiker tot het distributienet tot het distributienet\nin de volgende gevallen geheel of gedeeltelijk opschorten:\n1° krachtens het toegangscontract;\n2° in noodsituaties;\n3° indien de veiligheid, betrouwbaarheid, efficiëntie van het distributienet of de veiligheid van\npersonen of goederen in gevaar zijn, onder meer doordat de werken zoals beoogd in Art. 1.39, Art.\n1.46, Art. 3.90 en Art. 3.92 niet binnen de toegedeelde termijn uitgevoerd werden;\n4° wanneer het vermogen dat werkelijk door een op hoogspanning aangesloten\ndistributienetgebruiker afgenomen of geïnjecteerd wordt, het aansluitingsvermogen bij herhaling\nmet meer dan 10% overschrijdt. Indien het schijnbaar vermogen niet wordt gemeten, wordt\nrekening gehouden met een vermogensfactor (cos phi) van 0,9;\n5° onverminderd de toepasselijke ordonnanties, wanneer een distributienetgebruiker of diens\ntoegangsgerechtigde, na ingebrekestelling waarin een redelijke regularisatietermijn vastgelegd\nwordt, zijn financiële verplichtingen tegenover de distributienetbeheerder niet nakomt;\n6° onverminderd de toepasselijke ordonnanties, wanneer de distributienetbeheerder een manipulatie\nof aantasting van de integriteit van de meetinrichting of aansluitapparatuur vaststelt;\n7° wanneer de distributienetgebruiker nalaat een leveringscontract terugkoopcontract voor\nelektriciteit af te sluiten met een toegangsgerechtigde en/of dergelijk contract voor te leggen. De\ndistributienetbeheerder vraagt de distributienetgebruiker eerst om zijn toestand te regulariseren;"},{"id":"e4","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-17d2836c3b9426565496717f","quote":"Article 2 : D’abroger toutes les précédentes versions des règlements techniques et de les\nremplacer par celui-ci dès son entrée en vigueur ;"},{"id":"e5","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-1b89c597002ad74e646eaa96","quote":"Article 3 : Que le règlement technique entre en vigueur le 1er avril 2024 ;"},{"id":"e6","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-74913edd4f1b085fd443c19c","quote":"Gecoördineerde versie bijgewerkt op 1 april 2026\nDe oorspronkelijke versie is het Technisch reglement voor het beheer van het distributienet voor elektriciteit in het\nBrussels Hoofdstedelijk Gewest en de toegang ertoe, opgesteld op basis van artikel 9ter, eerste lid, van de\nordonnantie van 19 juli 2001 betreffende de organisatie van de elektriciteitsmarkt in het Brussels Hoofdstedelijk\nGewest, goedgekeurd door BRUGEL (beslissing nr. 259 van 21 februari 2024, Belgisch Staatsblad, 18 maart 2024).\nDe wijzigingen aan het technisch reglement aangebracht door beslissing nr. 305 van BRUGEL van 18 december 2024\nstaan tussen vierkante haken [xxx].\nDe wijzigingen aan het technisch reglement aangebracht door beslissing nr. 380 van BRUGEL van 26 februari 2026\nstaan tussen dubbele haken [[xxx]]."},{"id":"e7","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-cb29e0697dc669c84c7fa919","quote":"Art. 1.15. §1. Behoudens andersluidend beding dient elke kennisgeving of mededeling ter uitvoering\nvan voorliggend Technisch Reglement schriftelijk te geschieden, in overeenstemming met de ordonnantie\nvan 13 februari 2014 betreffende communicatie via elektronische weg in het kader van de betrekkingen met\nde overheden van het Brussels Hoofdstedelijk Gewest.\nAlle correspondentie van de distributienetbeheerder moet de naam, de voornaam, de functie, het\nadministratief adres, het telefoonnummer en het e-mailadres bevatten van de persoon die meer informatie\nkan geven over het dossier.\n[In afwijking van alinea 2 kan correspondentie van dezelfde aard, gepubliceerd in het kader van een\nalgemene informatie of automatisch aangemaakt in de systemen in het kader van een marktproces,\nverzonden aan meer dan honderd geadresseerden, worden beperkt tot het vermelden van het\nadministratieve adres, het telefoonnummer en, indien beschikbaar, het specifieke e-mailadres van de\nbevoegde administratieve eenheid."},{"id":"e8","sourceId":"brussels-electricity-technical-regulation-coordinated-2026-04-01","passageId":"p-b730bd2b45adf17a70dba392","quote":"Art. 1.15. §1er. Sauf disposition contraire, toute notification ou communication faite en exécution du\nprésent règlement technique a lieu par écrit, et conformément l’ordonnance du 13 février 2014 relative à la\ncommunication par voie électronique dans le cadre des relations avec les autorités publiques de la Région\nde Bruxelles-Capitale.\nToute correspondance du gestionnaire du réseau de distribution indique le nom, le prénom, la qualité,\nl'adresse administrative, le numéro de téléphone et l'adresse courriel de la personne en mesure de fournir\nde plus amples informations sur le dossier."},{"id":"e9","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-27faa47ca825737e6586d874","quote":"§2. In noodgevallen mag informatie mondeling worden uitgewisseld. Deze mondeling uitgewisselde\ninformatie wordt in elk geval zo spoedig mogelijk bevestigd volgens de vormvoorschriften zoals in §1 gesteld."},{"id":"e10","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-594b11149fd19a4bbf2dc666","quote":"Art. 1.44. §1. In dit Technisch Reglement wordt als noodsituatie beschouwd, elke situatie die vanwege\nde distributienetbeheerder een dringende en aangepaste tussenkomst vereist om de veilige en betrouwbare\nwerking van het distributienet te kunnen waarborgen en/of herstellen, en/of om mogelijke schade aan\npersonen en/of goederen te voorkomen.\nDe distributienetbeheerder rechtvaardigt deze interventie a posteriori bij distributienetgebruikers die bij\ndeze tussenkomst betrokken zijn."},{"id":"e11","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-12b10edbf746057a4d6472de","quote":"Behalve in noodsituaties informeert de netbeheerder de distributienetgebruiker zo spoedig mogelijk nadat\nhij een situatie als bedoeld in alinea 2 heeft vastgesteld. De distributienetbeheerder informeert de\ndistributienetgebruiker met name over het risico van opschorting van de toegang tot het distributienet."},{"id":"e12","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-e6b01b04d8242a70966e60da","quote":"Art. 1.17. Een distributienetgebruiker kan altijd een derde partij, zoals zijn toegangsgerechtigde,\nmachtigen om contact op te nemen en te communiceren met de distributienetbeheerder in het kader van\neen of meer procedures die in dit Technisch Reglement worden beschreven. Deze gemachtigde moet altijd\nkunnen aantonen dat hij gemachtigd is om te handelen in naam van de distributienetgebruiker. Alle\ncommunicatie van de distributienetbeheerder naar de distributienetgebruiker wordt dan geadresseerd aan\ndeze gemachtigde."},{"id":"e13","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-d3c53c6dfcc1507550003e08","quote":"Art. 4.35. §1. Als een toegangspunt uit meerdere servicepunten bestaat, heeft de opschorting van de\ntoegang betrekking op:\n- het volledige toegangspunt, als de opschorting van de toegang het primaire servicepunt betreft. In\ndit geval brengt de primaire distributienetgebruiker de betrokken secundaire\ndistributienetgebruikers op de hoogte van de opschorting en de reden daarvoor."},{"id":"e14","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-70e10bf337516a175e86fbe6","quote":"§2. De partij die haar verplichtingen opschort, brengt alle betrokken partijen op de hoogte van de redenen\nwaarom zij haar verplichtingen geheel of gedeeltelijk heeft opgeschort alsook, in de mate van het mogelijke,\nvan de verwachte duur van die opschorting.\nDe partij deelt die informatie zo snel mogelijk mee, en, in afwijking van Art. 1.15, via het\ncommunicatiemiddel dat zij het meest geschikt acht."},{"id":"e15","sourceId":"be-2001031386-faolex-fr","passageId":"p-2c8a64b381ce47dfabb888d6","quote":"Toute coupure effectuée sans l'autorisation du juge de paix sur la base du présent article"},{"id":"e16","sourceId":"be-2001031386-faolex-fr","passageId":"p-2c8a64b381ce47dfabb888d6","quote":"mesure d'information par lettre recommandée, mentionnant au consommateur les raisons précises qui ont\njustifié cette coupure, ainsi que la durée de celle-ci. Une copie de la lettre est adressée à Brugel."},{"id":"e17","sourceId":"be-2001031386-faolex-fr","passageId":"p-7dcc3d84890772f7a09e2b96","quote":"le gestionnaire du réseau de distribution l'avertit par lettre recommandée de la date à laquelle il a l'intention\nd'exécuter la coupure, au minimum trois semaines avant celle-ci."},{"id":"e18","sourceId":"be-2001031386-faolex-fr","passageId":"p-22e04de8f84fa6f1d65745fd","quote":"Tout intéressé saisit le Service des litiges après avoir vainement tenté d'obtenir satisfaction soit auprès de\nl'interlocuteur concerné, soit auprès du service de traitement des plaintes des fournisseurs et des gestionnaires\nde réseau."},{"id":"e19","sourceId":"be-2001031386-faolex-fr","passageId":"p-22e04de8f84fa6f1d65745fd","quote":"Les décisions du Service des litiges sont motivées et contraignantes."},{"id":"e20","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-cb29e0697dc669c84c7fa919","quote":"[In afwijking van alinea 2 kan correspondentie van dezelfde aard, gepubliceerd in het kader van een\nalgemene informatie of automatisch aangemaakt in de systemen in het kader van een marktproces,\nverzonden aan meer dan honderd geadresseerden"},{"id":"e21","sourceId":"be-2001031386-faolex-fr","passageId":"p-2c8a64b381ce47dfabb888d6","quote":"[1 Cette disposition n'est pas d'application lorsque la coupure est requise au motif que la sécurité des biens ou\ndes personnes, ou le bon fonctionnement du réseau de distribution est gravement menacé."},{"id":"e22","sourceId":"be-2001031386-faolex-fr","passageId":"p-2c8a64b381ce47dfabb888d6","quote":"lorsque le gestionnaire du réseau de distribution est chargé par un fournisseur de couper un point\nde prélèvement non couvert par un contrat ou non fourni par défaut, il prend les mesures nécessaires pour\nvérifier la présence éventuelle d'un client final et l'invite à régulariser sa situation contractuelle dans les quarante\njours."},{"id":"e23","sourceId":"be-2001031386-faolex-fr","passageId":"p-2c8a64b381ce47dfabb888d6","quote":"A défaut de régularisation de la part du client final dans le délai de quarante\njours ou dès que l'absence d'un client final est confirmée, l'autorisation du juge de paix pour la coupure n'est plus\nrequise."},{"id":"e24","sourceId":"be-2001031386-faolex-fr","passageId":"p-22e04de8f84fa6f1d65745fd","quote":"Dès lors que le Service des litiges décide de poursuivre le traitement de la plainte, conformément à son\nrèglement intérieur, sa saisine a un effet suspensif."},{"id":"e25","sourceId":"be-2001031386-faolex-fr","passageId":"p-22e04de8f84fa6f1d65745fd","quote":"En cas d'urgence, et lorsque le requérant fait valoir un risque de préjudice grave et difficilement réparable, le\nService peut prendre des mesures provisoires contraignantes."}],"actor":{"text":"The distribution network operator, towards the network user concerned. If the user has authorised a third party for its communication with the operator in a procedure of the regulation, the operator addresses its communications to that third party (art. 1.17).","evidenceIds":["e1","e2","e12"]},"action":{"text":"Give the reasons for the decision; where changes to the user's installations or connection are needed to restore access, inform the user of this.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Access is suspended under § 1.","evidenceIds":["e3"]},{"text":"Form: every notification or communication under the regulation is in writing, in accordance with the Ordinance of 13 February 2014 on electronic communication, unless a contrary stipulation (Dutch) or provision (French) applies. The operator's correspondence names a contact person who can give more information about the file; mail of the same kind to more than one hundred addressees may give only general contact details, but only if it is general information or generated automatically in a market process (art. 1.15, § 1).","evidenceIds":["e7","e8","e20"]},{"text":"If the suspension concerns the primary service point of an access point with several service points, the primary network user passes on the suspension and its reason to the secondary users concerned (art. 4.35, § 1).","evidenceIds":["e13"]},{"text":"Under the Ordinance (text to 18 February 2025), a household may be cut off without permission of the justice of the peace in two cases: a serious threat to the safety of property or persons or to the proper working of the network; and a cut that a supplier asks for at a point without a contract, once the final customer has not regularised the situation within forty days or it is confirmed that there is no final customer. For every cut made without that permission on the basis of the article, the consumer is told the precise reasons and the duration by registered letter, with a copy to Brugel (art. 25sexies, § 4). Before a remote closing of a smart meter that the user did not ask for, the operator warns the user by registered letter at least three weeks ahead (art. 26decies). Whether a suspension under art. 4.34 always counts as such a cut is UNKNOWN.","evidenceIds":["e15","e16","e17","e21","e22","e23"]},{"text":"Remedy: after first trying to settle the matter with the operator, an interested person can go to the disputes service of Brugel, whose decisions are reasoned and binding. Once the service decides to go on with the complaint, under its internal rules, bringing the case has suspensive effect; in an emergency, where the applicant shows a risk of serious harm that is hard to repair, it may take binding provisional measures (Ordinance, art. 30novies, § 2, text to 18 February 2025).","evidenceIds":["e18","e19","e24","e25"]}],"exceptions":[{"text":"In urgent cases information may be given orally; it is then confirmed in writing as soon as possible (art. 1.15, § 2).","evidenceIds":["e9"]},{"text":"A party that suspends its own obligations because of an emergency gives the reasons by the means of communication it finds most suitable, by derogation from art. 1.15 (art. 1.48, § 2). The text does not say that this covers a decision to suspend a user's access.","evidenceIds":["e14"]}],"timing":[{"text":"The reasons are given as soon as possible; no number of days is set.","evidenceIds":["e1","e2"]},{"text":"Emergency: the operator justifies its urgent intervention afterwards to the network users involved (art. 1.44, § 1).","evidenceIds":["e10"]},{"text":"Suspension under art. 3.20 (harmful effects of the user's installations): except in an emergency, the operator informs the user as soon as possible after finding the situation, including of the risk of suspension. The text does not say that this replaces the reasons for the decision.","evidenceIds":["e11"]},{"text":"In force since 1 April 2024. The coordinated text at 1 April 2026 marks no change to this provision.","evidenceIds":["e4","e5","e6"]}],"limitations":["Text basis: the coordinated versions updated to 1 April 2026, Dutch from Brugel and French from Sibelga. They are coordinations, not the Gazette text. They mark changes by Brugel decisions 305 (2024) and 380 (2026) with brackets; no bracket stands in art. 4.34. The Gazette of 18 March 2024 (archived PDF, pages 32521-32522 in Dutch and 32696-32697 in French) has no usable text layer; its page images were read by eye by the author and show the same rule. The binding text cannot be quoted by the index.","The Ordinance of 19 July 2001 on the Brussels electricity market was read in an archived secondary copy (be-2001031386-faolex-fr): a French print of the Justel page with changes up to 18 February 2025, without the contents of annexes 2 to 6. The Dutch text, equally authentic, is not archived. What this record takes from the Ordinance is the text of that date; later changes were not checked, so its current applicability is UNKNOWN. Its chapter on compensation (arts. 32bis and following) was not analysed for this rule.","Outside emergencies the paragraph does not say whether the reasons must come before the suspension. Formal notices that must come first under arts. 1.39, 1.46, 3.90 and 3.92 are in record lk-3564fd64-75b1-475a-93a3-6018870a2914. Other means of appeal than the disputes service were not researched.","Art. 1.15, § 1 opens with \"Behoudens andersluidend beding\" in Dutch and \"Sauf disposition contraire\" in French. Whether an agreement alone can set aside the written form is therefore not settled. The Ordinance of 13 February 2014 was not read.","The 2018 rule (art. 173, record lk-0f34bbf3-aa94-463e-917d-c49eef4ef87d) was repealed from 1 April 2024.","LR5 improvement 2026-12-24: added the written form and the exception for urgent cases (art. 1.15), the later justification in an emergency (art. 1.44), the prior information under art. 3.20, the derogation of art. 1.48, communication to an authorised third party (art. 1.17) and to secondary users (art. 4.35). The earlier text said that no form was stated.","LR5 improvement 2026-12-24: the added articles were compared in Dutch and French in the coordinated texts and with the page images of the Gazette of 18 March 2024 (PDF pages 22-24, 41, 43, 64 and 101 in Dutch, 196, 198, 216, 218, 239 and 277 in French), which say the same in substance; only the bulk-mail exception of art. 1.15 was reworded later.","Research record only: not legal advice, no executable rule, no compliance conclusion or government submission. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e4","e5"],"note":"Brugel decision 259 of 21 February 2024, arts. 2-3: the regulation replaces all earlier versions from 1 April 2024."},"applicationUntil":{"status":"UNKNOWN","note":"No end date is stated in the coordinated text at 1 April 2026."},"verifiedOn":"2026-12-29"},"relationships":[{"type":"DEPENDS_ON","target":"lk-3564fd64-75b1-475a-93a3-6018870a2914","evidenceIds":["e3"],"note":"Applies to a suspension of access decided under § 1."}],"lifecycle":{"state":"ACTIVE","reason":"New record for issue #630; the older record on the 2018 regulation describes repealed law."}}
```

## lk-33499f3f-cf77-478a-965e-f6251b246055

- inputSha256: `a4b0d5c6a4d4afb700227fdb31caf76f51810b1a8547dd1f73ff61372f54821d`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-4e2c7ab334cdab27ec6d33b1 (context), employment-contracts-act-1978-recopy-2026-12/p-901b432773c3a52aa4f4bd95 (cited), employment-contracts-act-1978-recopy-2026-12/p-669c2d6be90903fcda456fca (context), employment-contracts-act-1978-recopy-2026-12/p-320f97eea3b83950c46aa8c8 (context), employment-contracts-act-1978-recopy-2026-12/p-ad37ccbd2f72669c6c7f03af (cited), employment-contracts-act-1978-recopy-2026-12/p-6a2a0a35e523d800ac92acff (context), employment-contracts-act-1978-recopy-2026-12/p-afab4b4a0761b5a329647668 (context), employment-contracts-act-1978-recopy-2026-12/p-de9fd65be2fb90befd11ddbb (cited), employment-contracts-act-1978-recopy-2026-12/p-9206c05e2de15eb75ff2a5ee (context), fod-waso-employment-contracts-amounts-2026-01-01/p-9fbb45708a37779d4e2f3352 (context), fod-waso-employment-contracts-amounts-2026-01-01/p-bd059509e72943d64bc8bb43 (cited), fod-waso-employment-contracts-amounts-2026-01-01/p-fc6f20bdce0ba7469bbdaf17 (context), be-2025203331-gazette-article/p-3926df5d77a4429539b5393e (context), be-2025203331-gazette-article/p-6eb5cd030bb310d00067a6c0 (cited), be-2025203331-gazette-article/p-9162b00b88610d01ed0beecc (context), fod-waso-employment-contracts-amounts-2027-01-01/p-80f6f83ad1912dfdac96436c (context), fod-waso-employment-contracts-amounts-2027-01-01/p-06f48c8987dbcf5aee2aa5f6 (cited), fod-waso-employment-contracts-amounts-2027-01-01/p-6bd786f05c48a80be7fbe324 (context), employment-contracts-act-1978-recopy-2026-12/p-045c7c94a290f9f00d18b0c7 (context), employment-contracts-act-1978-recopy-2026-12/p-3efe4ea3dd606134099805c9 (cited), employment-contracts-act-1978-recopy-2026-12/p-f0f3a4fa988681b7b50f1bcc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-33499f3f-cf77-478a-965e-f6251b246055","kind":"threshold","title":"Arbitration clause valid only for senior employees above an indexed annual wage threshold","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-901b432773c3a52aa4f4bd95","quote":"In afwijking van artikel 13 is het scheidsrechterlijk beding geldig voor de bediende waarvan het jaarloon hoger is dan ((32 200) EUR) en die met het dagelijks beheer van de onderneming is belast"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-901b432773c3a52aa4f4bd95","quote":"(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.441 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-901b432773c3a52aa4f4bd95","quote":"of in een afdeling of bedrijfseenheid van de onderneming beheersverantwoordelijkheid heeft die kan worden vergeleken met die voor de gehele onderneming"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-ad37ccbd2f72669c6c7f03af","quote":"De werknemers en hun werkgevers mogen zich niet vooraf verbinden geschillen die uit de overeenkomst kunnen ontstaan, aan scheidsrechters voor te leggen."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-901b432773c3a52aa4f4bd95","quote":"<KB 2000-07-20/66, art. 1, 046; Inwerkingtreding : 01-01-2002>"},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-de9fd65be2fb90befd11ddbb","quote":"Inwerkingtreding : 1 september 1978"},{"id":"e7","sourceId":"fod-waso-employment-contracts-amounts-2026-01-01","passageId":"p-bd059509e72943d64bc8bb43","quote":"De nieuwe bedragen op 01/01/2026 zijn:\n44.447 euro,\n88.895 euro."},{"id":"e8","sourceId":"fod-waso-employment-contracts-amounts-2026-01-01","passageId":"p-bd059509e72943d64bc8bb43","quote":"de wettelijkheid van het arbitragebeding van bedienden;"},{"id":"e9","sourceId":"be-2025203331-gazette-article","passageId":"p-6eb5cd030bb310d00067a6c0","quote":"Op 1 januari 2026 wordt bijgevolg het bedrag van:"},{"id":"e10","sourceId":"be-2025203331-gazette-article","passageId":"p-6eb5cd030bb310d00067a6c0","quote":"b) 32.200 EUR, bedoeld bij de artikelen 65 en 69, zoals gewijzigd bij het koninklijk besluit van 20 juli 2000, op 88.895 EUR gebracht."},{"id":"e11","sourceId":"fod-waso-employment-contracts-amounts-2027-01-01","passageId":"p-06f48c8987dbcf5aee2aa5f6","quote":"De nieuwe bedragen op 01/01/2027 zullen zijn:\n45.692 euro,\n91.384 euro."},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3efe4ea3dd606134099805c9","quote":"Art. 131.Voor de toepassing van [1 de artikelen 65, [2 69, 86 en 104]2 ]1 worden de commissielonen en veranderlijke verdiensten berekend naar het loon van de twaalf voorafgaande maanden."}],"actor":{"text":"Employer and white-collar employee.","evidenceIds":["e1"]},"action":{"text":"An arbitration clause, otherwise excluded by article 13, is valid only for an employee earning above the threshold who is in charge of day-to-day management or has comparable management responsibility for a division or business unit.","evidenceIds":["e1","e3","e4"]},"quantities":[{"text":"Annual wage above EUR 32,200 (base amount, indexed). It is EUR 88,895 from 1 January 2026 (the Belgian Official Gazette notice of 13 November 2025 (NUMAC 2025203331), which names art. 69). The federal employment service (FOD WASO; official information, not law) confirms that the amounts decide, among other things, whether an arbitration clause for white-collar employees is lawful. From 1 January 2027 the FOD WASO (official information, not law) gives two yearly amounts, EUR 45,692 and EUR 91,384, without saying which provision each belongs to, referring to the Belgian Official Gazette of 30 November 2026; that notice is not archived, so the legal basis for 2027 is UNKNOWN here. The last amount in the archived text of the Act itself is EUR 66,441, from 1 January 2016. For this threshold commission and variable earnings are calculated on the wage of the twelve preceding months (art. 131, first paragraph).","evidenceIds":["e1","e2","e7","e8","e9","e10","e11","e12"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The quotations from the Act of 3 July 1978 cite the fresh official Justel copy (employment-contracts-act-1978-recopy-2026-12), because the earlier archived file has permanently lost characters.","Article 69, with article 13. The amounts change each year on 1 January; the archived Gazette notice covers 2026 only.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","The proposition is linked to REG-f8914123-76ae-408a-ad42-755998d8c635 (Employment, PC 124 and mobility) because it concerns arbitration clauses in employment contracts of senior white-collar employees."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2002-01-01","evidenceIds":["e5","e6"],"note":"Start of the wording with the base amount of EUR 32,200 in art. 69. The exception itself is older: the archived text also notes a change of art. 69 by a royal decree of 14 December 1984, but gives no start date for it. The indexed amounts have their own yearly start dates (see quantities). Art. 13 is older: the Act has been in force since 1 September 1978."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-29"}}
```

## lk-37b06ff4-9670-4afe-a6dc-a6dd64046e00

- inputSha256: `5216a7c01b3d0228342bc39e5b29664522f7e01a8429f29507d9405e900c24b9`
- dependencyDigests: `{}`
- passages: brugel-electricity-technical-regulation-2026-nl/p-0b3f448c48805de03f0e45d5 (context), brugel-electricity-technical-regulation-2026-nl/p-f428d6e384cf5264dbc48680 (cited), brugel-electricity-technical-regulation-2026-nl/p-d3c53c6dfcc1507550003e08 (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-bbf026c99493ccca4e4f592d (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-cfe583f39da86aa4e6c7f8b8 (cited), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-67085946927af8f8c4be8b04 (context), brugel-decision-259-2024-electricity-technical-regulation/p-2a1a123a1f9b4e10779e453d (context), brugel-decision-259-2024-electricity-technical-regulation/p-17d2836c3b9426565496717f (cited), brugel-decision-259-2024-electricity-technical-regulation/p-1b89c597002ad74e646eaa96 (cited), brugel-decision-259-2024-electricity-technical-regulation/p-3e44f42e476d713c1dc3057e (context), brugel-electricity-technical-regulation-2026-nl/p-74913edd4f1b085fd443c19c (cited), brugel-electricity-technical-regulation-2026-nl/p-ce68fe99c0db777e5041c3d9 (context), be-2001031386-faolex-fr/p-d596c4e1dbabe902125797f6 (context), be-2001031386-faolex-fr/p-068efaec622ee19fcca617e8 (cited), be-2001031386-faolex-fr/p-2f4fdc5f991a3dba59e2d861 (context), brugel-electricity-technical-regulation-2026-nl/p-6d5f3f923fa31ba63004cd85 (context), brugel-electricity-technical-regulation-2026-nl/p-57c2e76f1ba76f534d1c3b7a (cited), brugel-electricity-technical-regulation-2026-nl/p-4147bcf434af1c9cd9622634 (context), brugel-electricity-technical-regulation-2026-nl/p-72a017c01c58216be9f5afbe (context), brugel-electricity-technical-regulation-2026-nl/p-57f0b885ff4053f7d2683cef (cited), brugel-electricity-technical-regulation-2026-nl/p-1f973514110a857a1329d872 (context), be-2001031386-faolex-fr/p-69c1642a4251d592f43dc0fe (context), be-2001031386-faolex-fr/p-05f1d35fb9165f7d888ac498 (cited), be-2001031386-faolex-fr/p-917516c69b4aab551b9b642a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-37b06ff4-9670-4afe-a6dc-a6dd64046e00","kind":"financial","title":"Brussels electricity distribution technical regulation (approved by Brugel decision 259, in force since 1 April 2024; coordinated text at 1 April 2026) art. 4.34, § 6: unless laws or regulations provide otherwise, the network user bears the costs of closing the meter and of any additional measures the distribution network operator must take because access is not given voluntarily; if the user is unknown, the owner of the dwelling or installation connected to the access point bears them","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-f428d6e384cf5264dbc48680","quote":"§6. Tenzij anders bepaald door de wet- of regelgeving, draagt de distributienetgebruiker de kosten voor het\nsluiten van de meter en alle eventuele bijkomende maatregelen die de distributienetbeheerder hiertoe moet\nnemen als er geen spontane toegang wordt verleend.\nIndien de distributienetgebruiker onbekend is, worden de in alinea 1 bedoelde kosten gedragen door de\neigenaar van de woning of installatie die op het toegangspunt is aangesloten."},{"id":"e2","sourceId":"brussels-electricity-technical-regulation-coordinated-2026-04-01","passageId":"p-cfe583f39da86aa4e6c7f8b8","quote":"§6. Sauf dispositions légales ou réglementaires contraires, l'utilisateur du réseau de distribution prend en\ncharge les coûts de la fermeture du compteur et des éventuelles mesures complémentaires que le\ngestionnaire du réseau de distribution doit prendre à cet effet si l'accès spontané n'est pas accordé.\nSi l’utilisateur du réseau de distribution n'est pas connu, les coûts visés à l’alinéa 1er sont à charge du\npropriétaire du logement ou de l'installation raccordé(e) au point d'accès."},{"id":"e3","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-17d2836c3b9426565496717f","quote":"Article 2 : D’abroger toutes les précédentes versions des règlements techniques et de les\nremplacer par celui-ci dès son entrée en vigueur ;"},{"id":"e4","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-1b89c597002ad74e646eaa96","quote":"Article 3 : Que le règlement technique entre en vigueur le 1er avril 2024 ;"},{"id":"e5","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-74913edd4f1b085fd443c19c","quote":"Gecoördineerde versie bijgewerkt op 1 april 2026\nDe oorspronkelijke versie is het Technisch reglement voor het beheer van het distributienet voor elektriciteit in het\nBrussels Hoofdstedelijk Gewest en de toegang ertoe, opgesteld op basis van artikel 9ter, eerste lid, van de\nordonnantie van 19 juli 2001 betreffende de organisatie van de elektriciteitsmarkt in het Brussels Hoofdstedelijk\nGewest, goedgekeurd door BRUGEL (beslissing nr. 259 van 21 februari 2024, Belgisch Staatsblad, 18 maart 2024).\nDe wijzigingen aan het technisch reglement aangebracht door beslissing nr. 305 van BRUGEL van 18 december 2024\nstaan tussen vierkante haken [xxx].\nDe wijzigingen aan het technisch reglement aangebracht door beslissing nr. 380 van BRUGEL van 26 februari 2026\nstaan tussen dubbele haken [[xxx]]."},{"id":"e6","sourceId":"be-2001031386-faolex-fr","passageId":"p-068efaec622ee19fcca617e8","quote":"Art. 32septies.[1 § 1er. - Toute coupure d'électricité réalisée à la demande du fournisseur en violation des\nprescriptions de la présente ordonnance ou de ses arrêtés d'exécution, ou intervenant en suite d'une erreur de\ngestion ou de facturation, ayant conduit à la mise en oeuvre de la procédure de défaut de paiement, commise\npar le fournisseur, oblige celui-ci à payer au client final une indemnité forfaitaire journalière de 125 euros jusqu'à\nla date de la demande de rétablissement de l'alimentation, notifiée de manière non contestable par le fournisseur\nau gestionnaire de réseau."},{"id":"e7","sourceId":"be-2001031386-faolex-fr","passageId":"p-068efaec622ee19fcca617e8","quote":"Les frais de fermeture et de rétablissement de l'alimentation sont\négalement supportés par le fournisseur sans pouvoir être répercutés auprès du client final."},{"id":"e8","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-57c2e76f1ba76f534d1c3b7a","quote":"Tenzij anders bepaald, worden de kosten voor het buiten dienst stellen van een toegangspunt gedragen door\nde toegangshouder, die ze, desgevallend, doorrekent aan de distributienetgebruiker."},{"id":"e9","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-57f0b885ff4053f7d2683cef","quote":"53°) Sluiting van de meter: afsluiting van de elektriciteitslevering van de installaties van de\ndistributienetgebruiker door de distributienetbeheerder aan de meter of, bij gebrek aan toegang tot de\nmeter, op de openbare weg ;"},{"id":"e10","sourceId":"be-2001031386-faolex-fr","passageId":"p-05f1d35fb9165f7d888ac498","quote":"§ 1er. - Toute absence de fourniture d'électricité intervenant en violation des prescriptions de la\nprésente ordonnance ou de ses arrêtés d'exécution en suite d'une erreur administrative commise par le\ngestionnaire de réseau oblige ce gestionnaire a payer au client final une indemnité forfaitaire journalière de 125\neuros jusqu'au rétablissement de l'alimentation, avec un maximum de 1.875 euros."},{"id":"e11","sourceId":"be-2001031386-faolex-fr","passageId":"p-05f1d35fb9165f7d888ac498","quote":"Les frais de fermeture et de\nrétablissement de l'alimentation sont également supportés par le gestionnaire du réseau concerné, sans pouvoir\nêtre répercutés auprès du client final."}],"actor":{"text":"The network user; if the user is unknown, the owner of the dwelling or installation connected to the access point.","evidenceIds":["e1","e2"]},"action":{"text":"Bear the costs of closing the meter and of any additional measures the operator must take for that purpose if access is not given voluntarily.","evidenceIds":["e1","e2"]},"conditions":[{"text":"For the owner: the network user is not known.","evidenceIds":["e1","e2"]},{"text":"Closing the meter means that the operator interrupts the supply at the meter or, if it cannot reach the meter, on the public road (art. 1.2, § 2, 53°).","evidenceIds":["e9"]}],"exceptions":[{"text":"Laws or regulations may provide otherwise.","evidenceIds":["e1","e2"]},{"text":"Example of such a rule in the Ordinance (art. 32septies, § 1, text to 18 February 2025): after a wrongful cut at the supplier's request, or an error of the supplier that led to the default procedure, the supplier bears the costs of closing and restoring and may not pass them on.","evidenceIds":["e6","e7"]},{"text":"Second example in the Ordinance (art. 32ter, § 1, text to 18 February 2025): where electricity is not supplied, in breach of the Ordinance or its implementing orders, after an administrative error of the network operator, that operator bears the costs of closing and restoring the supply and may not pass them on to the final customer.","evidenceIds":["e10","e11"]},{"text":"Another rule in the regulation itself: when a contract with a professional customer ends, the access holder bears the cost of putting the access point out of service, unless provided otherwise, and passes it on to the network user where appropriate (art. 1.22, § 4). Both rules yield to other provisions, so how it relates to § 6 is UNKNOWN.","evidenceIds":["e8"]}],"timing":[{"text":"In force since 1 April 2024. The coordinated text at 1 April 2026 marks no change to this provision.","evidenceIds":["e3","e4","e5"]}],"limitations":["Text basis: the coordinated versions updated to 1 April 2026, Dutch from Brugel and French from Sibelga. They are coordinations, not the Gazette text. They mark changes by Brugel decisions 305 (2024) and 380 (2026) with brackets; no bracket stands in the quoted provision. The Gazette of 18 March 2024 (archived PDF, pages 32521-32522 in Dutch and 32696-32697 in French) has no usable text layer; its page images were read by eye by the author and show the same rule. The binding text cannot be quoted by the index.","The Ordinance of 19 July 2001 on the Brussels electricity market was read in an archived secondary copy (be-2001031386-faolex-fr): a French print of the Justel page with changes up to 18 February 2025, without the contents of annexes 2 to 6. The Dutch text, equally authentic, is not archived. What this record takes from the Ordinance is the text of that date; later changes were not checked, so its current applicability is UNKNOWN. Art. 32septies speaks of cutting off at the supplier's request and art. 32ter of an absence of supply; whether they cover every closing of the meter under art. 4.34, § 6 is UNKNOWN.","Under § 4 the operator bears the costs of a suspension that is due to neither the user nor the access holder (lk-79ef2d3c-b5ac-4f94-b794-1dd29f028f18). The text does not settle how § 4 and § 6 relate when the meter is closed for such a suspension.","It is not clear whether the condition \"if access is not given voluntarily\" covers only the additional measures or also the closing of the meter itself. Provisions that may provide otherwise were searched only in the regulation and in the copy of the Ordinance; the list may not be complete.","The amounts are in the tariffs of the network operator, which were not researched.","The 2018 rule (art. 173, record lk-0f34bbf3-aa94-463e-917d-c49eef4ef87d) was repealed from 1 April 2024.","Research record only: not legal advice, no executable rule, no compliance conclusion or government submission. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e3","e4"],"note":"Brugel decision 259 of 21 February 2024, arts. 2-3: the regulation replaces all earlier versions from 1 April 2024."},"applicationUntil":{"status":"UNKNOWN","note":"No end date is stated in the coordinated text at 1 April 2026."},"verifiedOn":"2026-12-29"},"lifecycle":{"state":"ACTIVE","reason":"New record for issue #630; the older record on the 2018 regulation describes repealed law."}}
```

## lk-504ab0db-b3cd-4992-a3ab-babb82100402

- inputSha256: `fbecf7789dc201236abf3e57b786eb16637ea91485c162077f73fa88bc3172a6`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-aeb3c573e83527c847507389 (context), employment-contracts-act-1978-recopy-2026-12/p-6da5823ce31c279d4669a06a (cited), employment-contracts-act-1978-recopy-2026-12/p-a4a182fe7e9778868bb7e345 (cited), employment-contracts-act-1978-recopy-2026-12/p-591fcd4b5d88b148fb79e94b (context), employment-contracts-act-1978-recopy-2026-12/p-07e5be8cd83386c34e57f5b4 (cited), employment-contracts-act-1978-recopy-2026-12/p-a9fa76766ca65604a478e472 (context), employment-contracts-act-1978-recopy-2026-12/p-afab4b4a0761b5a329647668 (context), employment-contracts-act-1978-recopy-2026-12/p-de9fd65be2fb90befd11ddbb (cited), employment-contracts-act-1978-recopy-2026-12/p-9206c05e2de15eb75ff2a5ee (context), unified-status-act-2013-12-26/p-47141779587a13949be5ac3f (context), unified-status-act-2013-12-26/p-410555a40393beaa1a6aa1c1 (cited), unified-status-act-2013-12-26/p-03bcdd9e4ff062efd4da28e8 (context), fod-waso-employment-contracts-amounts-2026-01-01/p-9fbb45708a37779d4e2f3352 (context), fod-waso-employment-contracts-amounts-2026-01-01/p-bd059509e72943d64bc8bb43 (cited), fod-waso-employment-contracts-amounts-2026-01-01/p-fc6f20bdce0ba7469bbdaf17 (context), employment-contracts-act-1978-recopy-2026-12/p-045c7c94a290f9f00d18b0c7 (context), employment-contracts-act-1978-recopy-2026-12/p-3efe4ea3dd606134099805c9 (cited), employment-contracts-act-1978-recopy-2026-12/p-f0f3a4fa988681b7b50f1bcc (context), be-2025203331-gazette-article/p-3926df5d77a4429539b5393e (context), be-2025203331-gazette-article/p-6eb5cd030bb310d00067a6c0 (cited), be-2025203331-gazette-article/p-9162b00b88610d01ed0beecc (context), fod-waso-employment-contracts-amounts-2027-01-01/p-80f6f83ad1912dfdac96436c (context), fod-waso-employment-contracts-amounts-2027-01-01/p-06f48c8987dbcf5aee2aa5f6 (cited), fod-waso-employment-contracts-amounts-2027-01-01/p-6bd786f05c48a80be7fbe324 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-504ab0db-b3cd-4992-a3ab-babb82100402","kind":"threshold","title":"Commercial representative non-compete: void at or below an indexed wage threshold, otherwise limited, written, with a lump sum capped at three months' wage","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6da5823ce31c279d4669a06a","quote":"In de overeenkomsten waarin het jaarlijks loon ((16.100) EUR) niet te boven gaat, wordt het concurrentiebeding als onbestaande beschouwd."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6da5823ce31c279d4669a06a","quote":"(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.221 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6da5823ce31c279d4669a06a","quote":"is de geldigheid van elk concurrentiebeding afhankelijk van de drievoudige voorwaarde dat het betrekking heeft op soortgelijke activiteiten, niet verder reikt dan twaalf maanden en beperkt is tot het gebied waarbinnen de handelsvertegenwoordiger zijn activiteit uitoefent."},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6da5823ce31c279d4669a06a","quote":"Het concurrentiebeding moet op straffe van nietigheid schriftelijk worden gesteld."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-07e5be8cd83386c34e57f5b4","quote":"De forfaitaire vergoeding waarin de overeenkomst voorziet in geval van schending van het concurrentiebeding, mag niet hoger zijn dan een som gelijk aan drie maanden loon."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-07e5be8cd83386c34e57f5b4","quote":"De werkgever kan evenwel een hogere vergoeding eisen, mits hij het bestaan en de omvang van het nadeel bewijst."},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6da5823ce31c279d4669a06a","quote":"aan de overeenkomst een einde wordt gemaakt door de werkgever zonder dringende reden of door de handelsvertegenwoordiger om een dringende reden."},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-6da5823ce31c279d4669a06a","quote":"gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-a4a182fe7e9778868bb7e345","quote":"<W 2013-12-26/08, art. 20, 080; Inwerkingtreding : 01-01-2014>"},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-de9fd65be2fb90befd11ddbb","quote":"Inwerkingtreding : 1 september 1978"},{"id":"e11","sourceId":"unified-status-act-2013-12-26","passageId":"p-410555a40393beaa1a6aa1c1","quote":"De artikelen 13, 18 tot 20, 22 en 74 zijn van toepassing op de arbeidsovereenkomsten waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf 1 januari 2014."},{"id":"e12","sourceId":"fod-waso-employment-contracts-amounts-2026-01-01","passageId":"p-bd059509e72943d64bc8bb43","quote":"De nieuwe bedragen op 01/01/2026 zijn:\n44.447 euro,"},{"id":"e13","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3efe4ea3dd606134099805c9","quote":"[1 de loonbedragen bepaald bij de artikelen 22bis, [3 29,]3 [2 65, 69, 86 en 104]2 ]1)"},{"id":"e14","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3efe4ea3dd606134099805c9","quote":"Zij treden in werking op 1 januari van het jaar dat volgt op dat van hun aanpassing."},{"id":"e15","sourceId":"be-2025203331-gazette-article","passageId":"p-6eb5cd030bb310d00067a6c0","quote":"Op 1 januari 2026 wordt bijgevolg het bedrag van:"},{"id":"e16","sourceId":"be-2025203331-gazette-article","passageId":"p-6eb5cd030bb310d00067a6c0","quote":"a) 16.100 EUR, bedoeld bij de artikelen 22bis, 65 en 104, zoals gewijzigd bij het koninklijk besluit van 20 juli 2000, op 44.447 EUR gebracht;"},{"id":"e17","sourceId":"fod-waso-employment-contracts-amounts-2027-01-01","passageId":"p-06f48c8987dbcf5aee2aa5f6","quote":"De nieuwe bedragen op 01/01/2027 zullen zijn:\n45.692 euro,\n91.384 euro."},{"id":"e18","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3efe4ea3dd606134099805c9","quote":"Art. 131.Voor de toepassing van [1 de artikelen 65, [2 69, 86 en 104]2 ]1 worden de commissielonen en veranderlijke verdiensten berekend naar het loon van de twaalf voorafgaande maanden."}],"actor":{"text":"Employer and commercial representative agreeing a non-compete clause.","evidenceIds":["e1"]},"action":{"text":"The clause is deemed non-existent at or below the threshold; above it, it is valid only for similar activities, at most twelve months and the representative's territory, and only in writing.","evidenceIds":["e1","e3","e4"]},"exceptions":[{"text":"No effect if the contract ends in the first six months, or later by the employer without urgent reason or by the representative for urgent reason.","evidenceIds":["e7","e8"]}],"quantities":[{"text":"Threshold EUR 16,100 a year (base amount, indexed each 1 January under art. 131): EUR 44,447 from 1 January 2026 (the Belgian Official Gazette notice of 13 November 2025 (NUMAC 2025203331), which names art. 104). From 1 January 2027 the FOD WASO (official information, not law) gives two yearly amounts, EUR 45,692 and EUR 91,384, without saying which provision each belongs to, referring to the Belgian Official Gazette of 30 November 2026; that notice is not archived, so the legal basis for 2027 is UNKNOWN here. The last amount in the archived text of the Act itself is EUR 33,221, from 1 January 2016. For this threshold commission and variable earnings are calculated on the wage of the twelve preceding months (art. 131, first paragraph).","evidenceIds":["e1","e2","e12","e13","e14","e15","e16","e17","e18"]},{"text":"Contractual lump sum for breach at most three months' wage; more only if the employer proves the damage.","evidenceIds":["e5","e6"]}],"limitations":["Research package rq-89fab2f93cdb1efc93503b82af4f507f. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION). The quotations from the Act of 3 July 1978 cite the fresh official Justel copy (employment-contracts-act-1978-recopy-2026-12), because the earlier archived file has permanently lost characters.","Articles 104 and 106. The amounts change each year on 1 January; the archived Gazette notice covers 2026 only.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Art. 105: a non-compete clause raises a presumption in favour of the representative that he or she brought in clients; the employer can prove the contrary. This record does not state the consequences of that presumption."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e9","e10","e11"],"note":"Start of the current rule wording of art. 104. The rule on the first six months applies to contracts whose performance starts from 1 January 2014 (Act of 26 December 2013, arts. 20 and 112). The indexed amounts have their own yearly start dates (see quantities)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-29"}}
```

## lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1

- inputSha256: `378e2f9daa696e22ac135e6963254a5040729b32a395819214034eee76aa43ae`
- dependencyDigests: `{}`
- passages: subcontracting-act-2024-05-15/p-1ae8874e7bd71226e0701f79 (context), subcontracting-act-2024-05-15/p-cb1643e119db2f18ea0fb3c0 (cited), subcontracting-act-2024-05-15/p-1deed6bd109dfc19ea25614a (cited), subcontracting-act-2024-05-15/p-281147da8d5991ef81f293d4 (cited), subcontracting-act-2024-05-15/p-ee8edb3763b03a3aeaf9a89a (context), employment-contracts-act-1978-recopy-2026-12/p-f10374f34bbefefe08db081d (context), employment-contracts-act-1978-recopy-2026-12/p-f15a9a60a7cea4e37ef7aab0 (cited), employment-contracts-act-1978-recopy-2026-12/p-e0939b533a03a3e41ab1caf9 (context), unified-status-act-2013-12-26/p-8625fb7fc8534d711469c8a2 (context), unified-status-act-2013-12-26/p-feaec25a417a101fad006eb9 (cited), unified-status-act-2013-12-26/p-b11c385528a7dd98e713336d (context), employment-contracts-act-1978-recopy-2026-12/p-045c7c94a290f9f00d18b0c7 (context), employment-contracts-act-1978-recopy-2026-12/p-3efe4ea3dd606134099805c9 (cited), employment-contracts-act-1978-recopy-2026-12/p-f0f3a4fa988681b7b50f1bcc (context), labour-act-2026-05-18/p-1716dd217ba265e7c67b0859 (context), labour-act-2026-05-18/p-f8b8c21d2b3ecefc6036adf2 (cited), labour-act-2026-05-18/p-133366f3c17fbe7a268d210a (context), labour-act-2026-05-18/p-30d26be42ffcabbbb390ff23 (context), labour-act-2026-05-18/p-8a0f7a3ef613eb49b427f769 (cited), labour-act-2026-05-18/p-7ae0356ddb5dfc79a6e21ecd (context), be-2025203331-gazette-article/p-3926df5d77a4429539b5393e (context), be-2025203331-gazette-article/p-6eb5cd030bb310d00067a6c0 (cited), be-2025203331-gazette-article/p-9162b00b88610d01ed0beecc (context), fod-waso-employment-contracts-amounts-2027-01-01/p-80f6f83ad1912dfdac96436c (context), fod-waso-employment-contracts-amounts-2027-01-01/p-06f48c8987dbcf5aee2aa5f6 (cited), fod-waso-employment-contracts-amounts-2027-01-01/p-6bd786f05c48a80be7fbe324 (context), subcontracting-act-2024-05-15/p-576f7660a80cc9ea97f6c8cf (cited), subcontracting-act-2024-05-15/p-36af735a326828024168b48d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1","kind":"amendment","title":"Employment Contracts Act art. 39ter (replaced): EUR 1,800 (base amount, indexed yearly) employability budget for dismissed employees with a notice of at least 30 weeks (Act of 15 May 2024, art. 139)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"subcontracting-act-2024-05-15","passageId":"p-cb1643e119db2f18ea0fb3c0","quote":"Wanneer een werknemer bij ontslag gegeven door de werkgever recht heeft op een opzeggingstermijn die, berekend overeenkomstig de bepalingen van deze wet, theoretisch minstens 30 weken bedraagt op het ogenblik van het door de werkgever gegeven ontslag, heeft hij recht op een eenmalig forfaitair budget van 1.800 euro"},{"id":"e2","sourceId":"subcontracting-act-2024-05-15","passageId":"p-cb1643e119db2f18ea0fb3c0","quote":"Het in dit artikel bedoelde budget wordt gefinancierd door middel van de werkgeversbijdragen die verschuldigd zijn op het theoretische gedeelte van de opzeggingstermijn dat meer bedraagt dan twee derden van de opzeggingstermijn, met een minimum evenwel van 26 weken"},{"id":"e3","sourceId":"subcontracting-act-2024-05-15","passageId":"p-cb1643e119db2f18ea0fb3c0","quote":"heeft hij vanaf het begin van de opzeggingstermijn het recht om, met behoud van loon, van het werk afwezig te zijn om de inzetbaarheidsverhogende maatregelen te volgen"},{"id":"e4","sourceId":"subcontracting-act-2024-05-15","passageId":"p-cb1643e119db2f18ea0fb3c0","quote":"De bepalingen van dit artikel zijn niet van toepassing op de werknemers die worden ontslagen in het kader van een herstructurering"},{"id":"e5","sourceId":"subcontracting-act-2024-05-15","passageId":"p-281147da8d5991ef81f293d4","quote":"tot een maximumbedrag dat overeenstemt met het eenmalig forfaitair budget"},{"id":"e6","sourceId":"subcontracting-act-2024-05-15","passageId":"p-cb1643e119db2f18ea0fb3c0","quote":"heeft de werknemer die in toepassing van artikel 37/13 een transitietraject volgt, tijdens de duurtijd van dit transitietraject niet het recht om met behoud van loon van het werk afwezig te zijn om inzetbaarheidsbevorderende maatregelen te volgen."},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f15a9a60a7cea4e37ef7aab0","quote":"heeft hij recht op een eenmalig forfaitair budget van 1.800 euro met het oog op het volgen en bekostigen van inzetbaarheidsbevorderende maatregelen."},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f15a9a60a7cea4e37ef7aab0","quote":"(1)<W 2024-05-15/19, art. 139, 116; Inwerkingtreding : 01-04-2025>"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f15a9a60a7cea4e37ef7aab0","quote":"(2)<W 2026-05-18/10, art. 10, 119; Inwerkingtreding : 11-06-2026>"},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f15a9a60a7cea4e37ef7aab0","quote":"Wanneer de werknemer is ontslagen met toepassing van een opzeggingsvergoeding, dient hij zich beschikbaar te houden om de inzetbaarheidsbevorderende maatregelen te volgen die hem worden voorgesteld."},{"id":"e11","sourceId":"unified-status-act-2013-12-26","passageId":"p-feaec25a417a101fad006eb9","quote":"Per bedrijfstak dient tegen uiterlijk 1 januari 2019 in het paritair comit"},{"id":"e12","sourceId":"unified-status-act-2013-12-26","passageId":"p-feaec25a417a101fad006eb9","quote":"voor het resterende derde, maatregelen die de inzetbaarheid van de werknemer op de arbeidsmarkt verhogen."},{"id":"e13","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1deed6bd109dfc19ea25614a","quote":"In artikel 131, tweede lid, van dezelfde wet, laatstelijk gewijzigd bij de wet van 5 november 2023, worden de woorden"},{"id":"e14","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3efe4ea3dd606134099805c9","quote":"evenals het budget bepaald door of krachtens artikel 39ter"},{"id":"e15","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3efe4ea3dd606134099805c9","quote":"aangepast aan het indexcijfer van de conventionele lonen voor bedienden van het derde trimester overeenkomstig de volgende formule"},{"id":"e16","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3efe4ea3dd606134099805c9","quote":"De nieuwe bedragen worden in het Belgisch Staatsblad bekendgemaakt. Zij treden in werking op 1 januari van het jaar dat volgt op dat van hun aanpassing."},{"id":"e17","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3efe4ea3dd606134099805c9","quote":"(4)<W 2024-05-15/19, art. 140, 116; Inwerkingtreding : 01-04-2025>"},{"id":"e18","sourceId":"subcontracting-act-2024-05-15","passageId":"p-cb1643e119db2f18ea0fb3c0","quote":"of op de met dat gedeelte overeenstemmende opzeggingsvergoeding"},{"id":"e19","sourceId":"labour-act-2026-05-18","passageId":"p-f8b8c21d2b3ecefc6036adf2","quote":"in paragraaf 2, tweede lid, worden de woorden \"op het loon\" opgeheven;"},{"id":"e20","sourceId":"labour-act-2026-05-18","passageId":"p-f8b8c21d2b3ecefc6036adf2","quote":"in paragraaf 5 worden de woorden \"binnen een termijn van twee jaar te rekenen vanaf de inwerkingtreding ervan\" vervangen door de woorden \"voor 1 juni 2026\"."},{"id":"e21","sourceId":"labour-act-2026-05-18","passageId":"p-8a0f7a3ef613eb49b427f769","quote":"Inwerkingtreding : 11 juni 2026"},{"id":"e22","sourceId":"be-2025203331-gazette-article","passageId":"p-6eb5cd030bb310d00067a6c0","quote":"Op 1 januari 2026 wordt bijgevolg het bedrag van:"},{"id":"e23","sourceId":"be-2025203331-gazette-article","passageId":"p-6eb5cd030bb310d00067a6c0","quote":"d) 1.800 EUR, bedoeld bij het artikel 39ter (dat overeenstemt met een basisbedrag van 666,67 EUR op 1 januari 1985) op 1.840 EUR gebracht."},{"id":"e24","sourceId":"fod-waso-employment-contracts-amounts-2027-01-01","passageId":"p-06f48c8987dbcf5aee2aa5f6","quote":"wordt op 01/01/2027 op 1.892 EUR gebracht"},{"id":"e25","sourceId":"subcontracting-act-2024-05-15","passageId":"p-576f7660a80cc9ea97f6c8cf","quote":"Art. 143. Dit hoofdstuk treedt in werking op de door de Koning te bepalen datum en uiterlijk op 1 april 2025, en is van toepassing op de ontslagen die zich voordoen vanaf die datum."}],"actor":{"text":"An employee dismissed by the employer with a theoretical notice period of at least 30 weeks.","evidenceIds":["e1"]},"action":{"text":"Is entitled to a one-off flat budget for employability-enhancing measures (EUR 1,800 base amount, indexed yearly; see quantities), financed by employer contributions on part of the notice period; the National Employment Office reimburses actual costs up to that budget.","evidenceIds":["e1","e2","e5"]},"conditions":[{"text":"Where notice is worked, the employee may be absent with pay from the start of the notice period to follow the measures.","evidenceIds":["e3"]},{"text":"An employee dismissed with an indemnity in lieu of notice must remain available for the employability measures offered, until starting a new employment or self-employed activity (art. 39ter, § 3, fourth paragraph, consolidated text).","evidenceIds":["e10"]},{"text":"History: the earlier art. 39ter, inserted by art. 92 of the unified-status Act of 26 December 2013, asked each sector to provide by collective agreement, by 1 January 2019 at the latest, a dismissal package of two thirds notice and one third employability measures for a notice of at least 30 weeks; the Act of 15 May 2024 replaced it by the flat budget.","evidenceIds":["e11","e12"]}],"exceptions":[{"text":"Not applicable to employees dismissed in a restructuring under art. 31 of the Act of 23 December 2005.","evidenceIds":["e4"]},{"text":"An employee who follows a transition trajectory under art. 37/13 has no right to paid absence for these measures during that trajectory (§ 3, third paragraph).","evidenceIds":["e6"]}],"timing":[{"text":"Art. 39ter in this wording is in force from 1 April 2025 (Justel annotation to the consolidated Employment Contracts Act, updated to 15 June 2026); the Act of 18 May 2026 (labour provisions, art. 10, in force 11 June 2026) changed only § 2, second paragraph, and the date of the evaluation in § 5: in § 2, second paragraph, it deleted the words 'op het loon', so the text no longer says that the employer contributions for the part of a worked notice above two thirds are withheld 'on the wage' (the French text replaces 'déduites' by 'retenues'), and in § 5 it replaced the two-year evaluation term by 'voor 1 juni 2026'.","evidenceIds":["e8","e9","e19","e20"]},{"text":"The article applies to dismissals that take place from 1 April 2025 (Act of 15 May 2024, art. 143).","evidenceIds":["e25","e8"]}],"quantities":[{"text":"EUR 1,800 is the base amount of the budget in art. 39ter, § 1 (the King may change it). It is financed by the employer contributions due on the part of the theoretical notice that exceeds two thirds of the notice, that threshold being at least 26 weeks (so the part above two thirds of the notice or above 26 weeks, whichever of the two is longer), or on the matching part of an indemnity in lieu of notice.","evidenceIds":["e1","e2","e7","e18"]},{"text":"Yearly indexation: art. 131, second and third paragraphs, of the Employment Contracts Act, as amended by art. 140 of the Act of 15 May 2024 (in force 1 April 2025), adjusts the budget determined by or under art. 39ter, § 1, every year to the index of conventional wages of white-collar workers of the third quarter; the new amounts are published in the Belgian Official Gazette and apply from 1 January of the year after their adjustment. From 1 January 2026 it is EUR 1,840 (the Belgian Official Gazette notice of 13 November 2025 (NUMAC 2025203331)). From 1 January 2027 the FOD WASO (official information, not law) gives EUR 1,892, referring to the Belgian Official Gazette of 30 November 2026; that notice is not archived, so the legal basis for 2027 is UNKNOWN here.","evidenceIds":["e13","e14","e15","e16","e17","e22","e23","e24"]}],"limitations":["Sources: the amending Act of 15 May 2024 (Belgian Official Gazette of 21 June 2024) and the consolidated Employment Contracts Act, both from Justel. The consolidated text shows the replaced art. 39ter in force from 1 April 2025 and one later amendment, by art. 10 of the Act of 18 May 2026 on labour provisions. The quotations from the Act of 3 July 1978 cite the fresh official Justel copy (employment-contracts-act-1978-recopy-2026-12), because the earlier archived file has permanently lost characters.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","Relevant only if Flie records absences during notice; Flie does not compute notice periods.","Neighbouring rules not used as evidence here: CBA 82 and the Act of 5 September 2001 (nlc-cba-82-outplacement-45-plus, employment-rate-outplacement-act-2001-09-05) concern the separate outplacement right, which art. 39ter names as one possible measure. The Act of 3 June 2026 on notice periods (notice-periods-act-2026-06-03, in force 1 August 2026) changes notice scales for short seniority only, not art. 39ter or its threshold of 30 weeks.","The Gazette notice of 13 November 2025 gives EUR 666.67 as the base amount of the budget on 1 January 1985. Art. 131, third paragraph, defines the base amount as the amount in force on 1 January 1985 and the starting index as that of the third quarter of 1984.","Art. 39ter, § 2, no longer says on what the contributions for the last part of a worked notice are withheld. Who bears them after that deletion is not stated in the archived text and is not recorded as a claim."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-11","evidenceIds":["e9","e8","e21"],"note":"Start of the latest wording that this record states: art. 10 of the Act of 18 May 2026 changed § 2 and § 5 of art. 39ter. The right to the budget of EUR 1,800 and its yearly indexation are older: they apply from 1 April 2025, to dismissals from that date (art. 143 of the Act of 15 May 2024; Justel)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-29"}}
```

## lk-82b067c1-a315-410e-8251-29fd9f09288d

- inputSha256: `ca68d7cd19ddcfc78cf16d2494313a01509a04e609933a7e03d74d06d18b6307`
- dependencyDigests: `{}`
- passages: rva-temporary-unemployment-wage-ceiling-t66/p-77a5d4c15cc277916d26ea88 (context), rva-temporary-unemployment-wage-ceiling-t66/p-0a11205bdfa64dbc42859f72 (cited), rva-temporary-unemployment-wage-ceiling-t66/p-21128e7e785526e33b96000b (context), employment-contracts-act-1978/p-082e6dc951e2d2aeb52b2e28 (context), employment-contracts-act-1978/p-eca1716041c4fb19970a9bd4 (cited), employment-contracts-act-1978/p-2b10fc13a6f64d1d363ca44e (context), employment-contracts-act-1978/p-d3080e58279770367262458f (context), employment-contracts-act-1978/p-1b253d1764db47c90e70bbce (cited), employment-contracts-act-1978/p-1480a7883b2375ca735b67a7 (context), fod-waso-employment-contracts-amounts-2026-01-01/p-9fbb45708a37779d4e2f3352 (context), fod-waso-employment-contracts-amounts-2026-01-01/p-bd059509e72943d64bc8bb43 (cited), fod-waso-employment-contracts-amounts-2026-01-01/p-fc6f20bdce0ba7469bbdaf17 (context), employment-contracts-act-1978/p-ddc45b91d0859e2734a95fd5 (context), employment-contracts-act-1978/p-64839e5c2bc0c718cd0ff6dd (cited), employment-contracts-act-1978/p-07f0e0b3e3757836f9cc3007 (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-bcad87965378cd70d1d1d41e (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-ab474cfd3cc8fbfc187a0722 (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-2278a1d7feb7f14b6f3e023d (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-5d3e6c0d481ab798eb129a96 (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-14ee0df5c90e16f0410052f6 (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-8fafc9570489895d4a059535 (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-66ddfb44c7d0cad29350e9a2 (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-22fe59e43e635d93bfd91e50 (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-e63ae39aa7295325930e6aa1 (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-a3ca05d5aa8a8962789d71f2 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), be-2025203331-gazette-article/p-3926df5d77a4429539b5393e (context), be-2025203331-gazette-article/p-6eb5cd030bb310d00067a6c0 (cited), be-2025203331-gazette-article/p-9162b00b88610d01ed0beecc (context), fod-waso-employment-contracts-amounts-2027-01-01/p-80f6f83ad1912dfdac96436c (context), fod-waso-employment-contracts-amounts-2027-01-01/p-06f48c8987dbcf5aee2aa5f6 (cited), fod-waso-employment-contracts-amounts-2027-01-01/p-6bd786f05c48a80be7fbe324 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-82b067c1-a315-410e-8251-29fd9f09288d","kind":"reference","title":"RVA leaflet T66 (guidance, not law) on the employer supplements during temporary unemployment, mapped to the Act of 3 July 1978: art. 51, section 8 (manual workers on technical-disruption, bad-weather or economic unemployment, at least EUR 2 a day) and art. 29 (EUR 5 a day, index-linked, any temporary unemployment except force majeure); the binding rules are held in their own records","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-0a11205bdfa64dbc42859f72","quote":"Si vous êtes un ouvrier et vous êtes mis en chômage temporaire pour accident technique, intempéries ou manque de travail pour raisons économiques, vous avez droit à un supplément en plus de vos allocations de chômage pour chaque jour de chômage temporaire."},{"id":"e2","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-0a11205bdfa64dbc42859f72","quote":"Le montant minimal du supplément s'élève à 2 € par jour de chômage."},{"id":"e3","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-0a11205bdfa64dbc42859f72","quote":"Votre employeur doit payer ce supplément, sauf si une CCT rendue obligatoire indique que le paiement est à charge d’un fonds de sécurité d’existence."},{"id":"e4","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-0a11205bdfa64dbc42859f72","quote":"l’article 29 de la loi du 3 juillet 1978 relative aux contrats de travail prévoit que vous avez (*)droit à une indemnité supplémentaire de 5 € (montant de base non indexé) pour chaque jour couvert par une allocation de chômage temporaire"},{"id":"e5","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-0a11205bdfa64dbc42859f72","quote":"Le montant de base de 5 € est lié à l'indice-pivot en vigueur au 1er janvier 2024."},{"id":"e6","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-0a11205bdfa64dbc42859f72","quote":"Vous avez droit à ce supplément pour tous les types de chômage temporaire, à l’exception du chômage temporaire pour force majeure."},{"id":"e7","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-0a11205bdfa64dbc42859f72","quote":"Si votre salaire mensuel brut n’est pas supérieur à 4.000 € (montant de base non indexé), vous avez droit à ce supplément à partir du premier jour de chômage"},{"id":"e8","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-0a11205bdfa64dbc42859f72","quote":"vous avez droit à ce supplément à partir du 27e jour de chômage temporaire dans la même année calendrier et auprès du même employeur."},{"id":"e9","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-0a11205bdfa64dbc42859f72","quote":"Pour le comptage des jours de chômage temporaire, l’on ne tient pas compte des jours de chômage temporaire pour force majeure."},{"id":"e10","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-0a11205bdfa64dbc42859f72","quote":"Votre employeur doit payer ce supplément, sauf si une CCT rendue obligatoire indique que le paiement est à charge du Fonds de sécurité d’existence."},{"id":"e11","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-0a11205bdfa64dbc42859f72","quote":"(*) Exception : Votre employeur ne doit pas payer ce supplément si une CCT garantit un pourcentage du salaire en cas de chômage temporaire"},{"id":"e12","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-0a11205bdfa64dbc42859f72","quote":"Le montant minimal du supplément s'élève à 5 € par jour de chômage."},{"id":"e13","sourceId":"rva-temporary-unemployment-wage-ceiling-t66","passageId":"p-0a11205bdfa64dbc42859f72","quote":"La Commission des plans d’entreprise peut autoriser une dérogation au montant minimum de 5 €, mais celui-ci ne peut pas être inférieur à 2 € par jour."},{"id":"e14","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"heeft de werknemer waarvan het maandloon niet hoger is dan 4.000 euro, voor iedere dag die wordt gedekt door een tijdelijke werkloosheidsuitkering, recht op een toeslag van 5 euro"},{"id":"e15","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"meer dan 26 dagen tijdelijke werkloosheid telt, [2 en dit voor elke dag gedekt door een tijdelijke werkloosheidsuitkering vanaf de 27e dag]2"},{"id":"e16","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"Het bedrag van de in het eerste lid bedoelde toeslag is gekoppeld aan de spilindex geldend op 1 januari 2024"},{"id":"e17","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"De werkgever is ertoe gehouden deze toeslag te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid."},{"id":"e18","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"en alleen voor zover dit percentage de werknemer een bedrag waarborgt dat ten minste gelijkwaardig is aan datgene waarop hij krachtens het eerste lid recht zou hebben."},{"id":"e19","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"Het minimumbedrag van het supplement wordt bepaald op 2 euro per dag waarop hij niet heeft gewerkt in toepassing van dit artikel."},{"id":"e20","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"Dit supplement is eveneens verschuldigd in geval van toepassing van artikel 49 en artikel 50."},{"id":"e21","sourceId":"employment-contracts-act-1978","passageId":"p-eca1716041c4fb19970a9bd4","quote":"(1)<W 2023-11-05/04, art. 21, 113; Inwerkingtreding : 01-01-2024>"},{"id":"e22","sourceId":"fod-waso-employment-contracts-amounts-2026-01-01","passageId":"p-bd059509e72943d64bc8bb43","quote":"Het maandelijks loonbedrag, dat als drempel dient in het kader van de extra toeslag bij tijdelijke werkloosheid buiten het geval van overmacht (artikel 29 WAO), wordt op 01/01/2026 op 4.284 EUR gebracht."},{"id":"e23","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"de loonbedragen bepaald bij de artikelen 22bis, [3 29,]3"},{"id":"e24","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"aangepast aan het indexcijfer van de conventionele lonen voor bedienden van het derde trimester"},{"id":"e25","sourceId":"employment-contracts-act-1978","passageId":"p-64839e5c2bc0c718cd0ff6dd","quote":"Zij treden in werking op 1 januari van het jaar dat volgt op dat van hun aanpassing."},{"id":"e26","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-ab474cfd3cc8fbfc187a0722","quote":"De vergoeding bedoeld in artikel 51, § 8 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten (hierna \"wettelijke vergoeding\" genoemd) wordt uitbetaald door"},{"id":"e27","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"De werkgever is ertoe gehouden dit supplement te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid."},{"id":"e28","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-2278a1d7feb7f14b6f3e023d","quote":"betaalt de werkgever de wettelijke vergoeding aan de arbeider."},{"id":"e29","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-2278a1d7feb7f14b6f3e023d","quote":"De door de werkgever te betalen vergoeding bedraagt minimum 2 EUR per dag tijdelijke werkloosheid."},{"id":"e30","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-5d3e6c0d481ab798eb129a96","quote":"vordert Constructiv van de werkgever, binnen de perken zoals hierna bepaald, de terugbetaling van de bij artikel 13 bedoelde wettelijke vergoedingen"},{"id":"e31","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-5d3e6c0d481ab798eb129a96","quote":"Er zijn wettelijke vergoedingen toegekend voor meer dan 24 dagen tijdelijke werkloosheid ingevolge weerverlet (in de 6-dagenweek);"},{"id":"e32","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-8fafc9570489895d4a059535","quote":"15 EUR/dag vanaf de 36ste tot en met de 44ste dag"},{"id":"e33","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-8fafc9570489895d4a059535","quote":"30 EUR/dag vanaf de 45ste tot en met de 60ste dag."},{"id":"e34","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-e63ae39aa7295325930e6aa1","quote":"Ze treedt in werking op 1 oktober 2025 en houdt op van kracht te zijn op 30 september 2027."},{"id":"e35","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e36","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e37","sourceId":"employment-contracts-act-1978","passageId":"p-1b253d1764db47c90e70bbce","quote":"(1)<W 2011-04-12/05, art. 9, 071; Inwerkingtreding : 01-01-2012>"},{"id":"e38","sourceId":"be-2025203331-gazette-article","passageId":"p-6eb5cd030bb310d00067a6c0","quote":"Op 1 januari 2026 wordt bijgevolg het bedrag van:"},{"id":"e39","sourceId":"be-2025203331-gazette-article","passageId":"p-6eb5cd030bb310d00067a6c0","quote":"c) 4.000 EUR, bedoeld bij artikel 29 (dat overeenstemt met een basisbedrag van 1.551,77 EUR op 1 januari 1985), op 4.284 EUR gebracht."},{"id":"e40","sourceId":"fod-waso-employment-contracts-amounts-2027-01-01","passageId":"p-06f48c8987dbcf5aee2aa5f6","quote":"wordt op 01/01/2027 op 4.404 EUR gebracht."},{"id":"e41","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-14ee0df5c90e16f0410052f6","quote":"Voor de arbeiders die houder zijn van een legitimatiekaart \"rechthebbende\" geldig voor het lopende dienstjaar, vordert Constructiv van de werkgever de terugbetaling van de wettelijke vergoedingen (als gedeelte van de vergoeding-bouw) :\na) Voor de eerste 24 dagen tijdelijke werkloosheid ingevolge weerverlet wanneer vergoedingen-bouw zijn toegekend voor meer dan 24 dagen tijdelijke werkloosheid ingevolge weerverlet (in de 6-dagenweek);\nb) Voor de eerste 24 dagen tijdelijke werkloosheid wegens gebrek aan werk om economische redenen wanneer vergoedingen-bouw zijn toegekend voor meer dan 24 dagen tijdelijke werkloosheid wegens gebrek aan werk om economische redenen (in de 6-dagenweek)."},{"id":"e42","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-14ee0df5c90e16f0410052f6","quote":"b) Voor de eerste 24 dagen tijdelijke werkloosheid wegens gebrek aan werk om economische redenen wanneer vergoedingen-bouw zijn toegekend voor meer dan 24 dagen tijdelijke werkloosheid wegens gebrek aan werk om economische redenen (in de 6-dagenweek)."},{"id":"e43","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-8fafc9570489895d4a059535","quote":"§ 3. Voor de arbeiders die niet bedoeld zijn onder § 2 vordert Constructiv van de werkgever de terugbetaling van de wettelijke vergoedingen voor alle dagen tijdelijke werkloosheid ingevolge weerverlet en wegens gebrek aan werk om economische redenen (tot en met de 60ste dag), ook al werd slechts één van de twee voormelde drempels overschreden."},{"id":"e44","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-8fafc9570489895d4a059535","quote":"Indien de wettelijke vergoeding werd uitbetaald voor tijdelijke werkloosheid wegens gebrek aan werk om economische redenen, wordt het bedrag dat de werkgever moet terugbetalen verhoogd met"},{"id":"e45","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-5d3e6c0d481ab798eb129a96","quote":"De wettelijke vergoedingen betaald voor deze vorstperiodes of periodes van blijvende sneeuw worden niet teruggevorderd."},{"id":"e46","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-5d3e6c0d481ab798eb129a96","quote":"b) Er zijn wettelijke vergoedingen toegekend voor meer dan 24 dagen tijdelijke werkloosheid wegens gebrek aan werk om economische redenen (in de 6-dagenweek)."}],"actor":{"text":"Worker on temporary unemployment, to whom leaflet T66 is addressed; the payment duties it describes fall on the employer under arts. 29 and 51, section 8, of the Act, unless a generally binding agreement charges the subsistence-security fund.","evidenceIds":["e1","e17","e27"]},"action":{"text":"Reference record, stating no rule of its own. The leaflet tells the worker of two supplements on top of the temporary-unemployment benefit, and both match the Act: the supplement of art. 51, section 8 (at least EUR 2 per day not worked, also for arts. 49 and 50) and the additional allowance of art. 29 (EUR 5 per day covered by a temporary-unemployment benefit). The binding rules lead and are held as atomic records: art. 51, section 8, in lk-2999ef4b-ec18-43e4-9771-f22ab0ab85e4 and, for joint committee 124, lk-829a947b-1d97-4472-94db-ac9edd53818f; art. 29 in lk-ac81ed72-edfd-432d-9177-a8d669016410 and lk-1382e93c-dd6f-4dc1-99cc-35f5827219c2; the white-collar supplement of art. 77/4, section 7, in lk-5d00c73c-8c45-4903-be37-16048a905d2f.","evidenceIds":["e1","e2","e4","e19","e20","e14"]},"conditions":[{"text":"Art. 51, section 8 (binding): the manual worker is entitled to a supplement of at least EUR 2 per day not worked, also where art. 49 or art. 50 applies; the employer pays it unless a generally binding agreement charges the subsistence-security fund. Leaflet T66 states the same EUR 2 minimum and fund exception for manual workers on technical-disruption, bad-weather or economic unemployment.","evidenceIds":["e19","e20","e27","e1","e2","e3"]},{"text":"Art. 29 (binding, in force from 1 January 2024): every worker entitled to temporary-unemployment benefits, except for force majeure, is entitled to EUR 5 per covered day, linked to the pivot index of 1 January 2024; from the first day where the monthly wage does not exceed EUR 4,000 (adjusted yearly under art. 131), otherwise from the 27th day of temporary unemployment in the same year with the same employer, force-majeure days not counted. Leaflet T66 states the same base amounts and counting, with 'calendar year'.","evidenceIds":["e14","e15","e16","e21","e4","e5","e6","e7","e8","e9"]},{"text":"Joint committee 124, from 1 October 2025 to 30 September 2027 (agreement of 5 February 2026, made generally binding by the royal decree of 22 October 2026): the art. 51, section 8 'statutory indemnity' is paid by the payment institutions named in Constructiv's statutes within the agreement's limits (art. 13); for days of suspension under arts. 49, 50 or 51 for which Constructiv pays neither a frost or construction allowance nor the statutory indemnity, the employer pays it, at least EUR 2 a day (art. 14, c); detail in lk-829a947b-1d97-4472-94db-ac9edd53818f. No archived generally binding agreement was found that charges the art. 29 allowance to the sector fund; this rests on a search of the saved agreement only, so whether any other agreement does so stays unknown.","evidenceIds":["e26","e28","e29","e17","e34"]},{"text":"Joint committee 124, recovery, from 1 October 2025 to 30 September 2027 (agreement of 5 February 2026, art. 15): Constructiv recovers from the employer statutory indemnities its payment institutions paid to workers whom that employer made temporarily unemployed, where in the service year more than 24 days of bad-weather unemployment or more than 24 days of economic unemployment (six-day week) were indemnified; frost periods and periods of persistent snow do not count and are not recovered (§ 1). For workers who hold a 'rechthebbende' legitimation card valid for the service year it recovers only the first 24 days of the kind of unemployment that passed its 24 days (§ 2); that section sets no increase. For the other workers it recovers all days of bad-weather and economic unemployment up to and including the 60th day, even if only one of the two thresholds was passed, and for economic unemployment the amount rises by EUR 15 a day from the 36th to the 44th day and by EUR 30 a day from the 45th to the 60th day (§ 3). So in construction the employer may bear the art. 51, section 8 cost even where the fund pays it first.","evidenceIds":["e30","e31","e46","e45","e41","e42","e43","e44","e32","e33","e34"]}],"exceptions":[{"text":"Art. 51, section 8, and art. 29: the employer does not pay where a collective agreement made generally binding by the King charges the payment to the subsistence-security fund (for joint committee 124 see the conditions on arts. 13 to 15 of the agreement of 5 February 2026). Leaflet T66 states the same fund exception for both supplements.","evidenceIds":["e27","e17","e3","e10"]},{"text":"Art. 29 only: the allowance is not due by the employer where the worker is covered by a collective agreement guaranteeing, during temporary unemployment, a wage percentage that gives at least the art. 29 amount. Leaflet T66 states the same exception.","evidenceIds":["e18","e11"]}],"timing":[{"text":"The PC 124 agreement applies from 1 October 2025 to 30 September 2027. Under art. 32 of the Act of 5 December 1968 the royal decree making it generally binding takes effect from the agreement's entry into force but never more than one year before its publication; the publication date (Belgian Official Gazette of 12 November 2026) and the resulting binding date are recorded in lk-829a947b-1d97-4472-94db-ac9edd53818f.","evidenceIds":["e34","e35","e36"]}],"quantities":[{"text":"Art. 51, section 8: at least EUR 2 per day (manual workers). Art. 29: EUR 5 base per day; EUR 4,000 base wage threshold; 27th day. Leaflet T66 adds, for white-collar employees on economic suspension (art. 77/4, section 7; record lk-5d00c73c-8c45-4903-be37-16048a905d2f), a minimum of EUR 5 a day, not below EUR 2 a day with a derogation; that point is guidance here.","evidenceIds":["e19","e14","e15","e12","e13"]},{"text":"The two art. 29 amounts move by different rules in the saved Act. The wage threshold is one of the wage amounts that art. 131 adjusts every year to the index of conventional wages for employees, with effect on 1 January; it is EUR 4,284 a month from 1 January 2026 (the Belgian Official Gazette notice of 13 November 2025 (NUMAC 2025203331); the FOD WASO news item gives the same figure). That figure holds only for 2026. From 1 January 2027 the FOD WASO (official information, not law) gives EUR 4,404, referring to the Belgian Official Gazette of 30 November 2026; that notice is not archived, so the legal basis for 2027 is UNKNOWN here. The EUR 5 allowance follows the pivot index under art. 29, second paragraph.","evidenceIds":["e22","e23","e24","e25","e38","e39","e40"]}],"limitations":["Research package rq-68a7c4110bd34d95671d22794ad5825d (p-0a11205bdfa64dbc42859f72).","Source type: RVA/ONEM worker information sheet T66 on the amount of the temporary-unemployment allowance, with the wage ceiling indexed on 1 September 2026; administrative guidance, not legislation.","9 December 2026, archived texts: the art. 29 wage threshold is adjusted yearly under art. 131 of the Act of 3 July 1978 (now cited), which the earlier note missed; the amount from 1 January 2026, EUR 4,284, is set in the Gazette notice of 13 November 2025 (be-2025203331-gazette-article, archived on 25 December 2026). Related existing proposition lk-86a57bd3-b162-4802-890d-6788f9fc1cbd (Dutch E21) and the French E21 page (p-0ab3c62d798a1b56f188197f) state EUR 4,155 and EUR 5.20 per day from 1 February 2025; that is the 2025 threshold, not a different reading. T66 and art. 29 give only the base amounts. The indexed amount of the EUR 5 allowance on a given date after 1 February 2025, in particular after the indexation of 1 September 2026, is in no saved text: the FOD WASO notice and the RVA amounts page (rva-temporary-unemployment-amounts) do not state it.","9 December 2026, archived texts: arts. 29, 51, § 8 and 131 of the Act of 3 July 1978 were read in the saved consolidated text and are cited; art. 77/4, § 7 (employees) was read as context. For PC 124, the sector CAO of 5 February 2026 was first read in an OCR copy (pc124-cao-2026-02-05-supplementary-unemployment-allowances, existing proposition lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7) and is now confirmed against the Gazette annex of the royal decree of 22 October 2026 (pc124-supplementary-unemployment-cao-binding-2026-10-22, now cited): it organises payment of the art. 51, § 8 indemnity and does not mention art. 29. An empty search does not prove that no other generally binding agreement charges the art. 29 allowance to a fund.","For Flie: supplements are payroll items; Flie can at most count temporary-unemployment days per category as unvalidated company data.","Reference record: each binding rule has its own record (see the action). It was not split, because that would only repeat those records.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e38","e39","e22","e21","e34","e37"],"note":"Latest start among the parts stated: the wage threshold of EUR 4,284 (Gazette notice of 13 November 2025). Art. 29 of the Act applies from 1 January 2024, art. 51, section 8, from 1 January 2012 and the PC 124 agreement from 1 October 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for the rules of the Act. Two parts do end: the threshold of EUR 4,284 on 31 December 2026 (art. 131) and the PC 124 agreement on 30 September 2027."},"verifiedOn":"2026-12-29"}}
```

## lk-92a95cf9-b547-4644-a79b-cd465c07e596

- inputSha256: `0ac56a87ff27fcbd5aeb573071fc72acb631697d27a05676050fc8fe0aaeb7f4`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-f10374f34bbefefe08db081d (context), employment-contracts-act-1978-recopy-2026-12/p-f15a9a60a7cea4e37ef7aab0 (cited), employment-contracts-act-1978-recopy-2026-12/p-e0939b533a03a3e41ab1caf9 (context), employment-contracts-act-1978-recopy-2026-12/p-045c7c94a290f9f00d18b0c7 (context), employment-contracts-act-1978-recopy-2026-12/p-3efe4ea3dd606134099805c9 (cited), employment-contracts-act-1978-recopy-2026-12/p-f0f3a4fa988681b7b50f1bcc (context), be-2025203331-gazette-article/p-3926df5d77a4429539b5393e (context), be-2025203331-gazette-article/p-6eb5cd030bb310d00067a6c0 (cited), be-2025203331-gazette-article/p-9162b00b88610d01ed0beecc (context), fod-waso-employment-contracts-amounts-2027-01-01/p-80f6f83ad1912dfdac96436c (context), fod-waso-employment-contracts-amounts-2027-01-01/p-06f48c8987dbcf5aee2aa5f6 (cited), fod-waso-employment-contracts-amounts-2027-01-01/p-6bd786f05c48a80be7fbe324 (context), subcontracting-act-2024-05-15/p-ee8edb3763b03a3aeaf9a89a (context), subcontracting-act-2024-05-15/p-576f7660a80cc9ea97f6c8cf (cited), subcontracting-act-2024-05-15/p-36af735a326828024168b48d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-92a95cf9-b547-4644-a79b-cd465c07e596","kind":"financial","title":"Employability budget (EUR 1,800 base amount, indexed yearly) for workers dismissed by the employer with a theoretical notice of at least 30 weeks, financed by employer contributions on the part of the theoretical notice beyond two thirds of it and in any case beyond 26 weeks (Employment Contracts Act, art. 39ter, since 1 April 2025)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f15a9a60a7cea4e37ef7aab0","quote":"theoretisch minstens 30 weken bedraagt op het ogenblik van het door de werkgever gegeven ontslag, heeft hij recht op een eenmalig forfaitair budget van 1.800 euro"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f15a9a60a7cea4e37ef7aab0","quote":"dat meer bedraagt dan twee derden van de opzeggingstermijn, met een minimum evenwel van 26 weken"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f15a9a60a7cea4e37ef7aab0","quote":"heeft hij vanaf het begin van de opzeggingstermijn het recht om, met behoud van loon, van het werk afwezig te zijn om de inzetbaarheidsverhogende maatregelen te volgen"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f15a9a60a7cea4e37ef7aab0","quote":"De bepalingen van dit artikel zijn niet van toepassing op de werknemers die worden ontslagen in het kader van een herstructurering"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f15a9a60a7cea4e37ef7aab0","quote":"dient daartoe een aanvraag in bij de Rijksdienst voor Arbeidsvoorziening overeenkomstig de door de Koning vastgestelde modaliteiten."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f15a9a60a7cea4e37ef7aab0","quote":"De Rijksdienst voor Sociale Zekerheid houdt deze werkgeversbijdragen in en stort deze door naar de Rijksdienst voor Arbeidsvoorziening"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f15a9a60a7cea4e37ef7aab0","quote":"(1)<W 2024-05-15/19, art. 139, 116; Inwerkingtreding : 01-04-2025>"},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3efe4ea3dd606134099805c9","quote":"evenals het budget bepaald door of krachtens artikel 39ter"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3efe4ea3dd606134099805c9","quote":"aangepast aan het indexcijfer van de conventionele lonen voor bedienden van het derde trimester overeenkomstig de volgende formule"},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3efe4ea3dd606134099805c9","quote":"De nieuwe bedragen worden in het Belgisch Staatsblad bekendgemaakt. Zij treden in werking op 1 januari van het jaar dat volgt op dat van hun aanpassing."},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3efe4ea3dd606134099805c9","quote":"(4)<W 2024-05-15/19, art. 140, 116; Inwerkingtreding : 01-04-2025>"},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f15a9a60a7cea4e37ef7aab0","quote":"(2)<W 2026-05-18/10, art. 10, 119; Inwerkingtreding : 11-06-2026>"},{"id":"e13","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f15a9a60a7cea4e37ef7aab0","quote":"de werknemer die in toepassing van artikel 37/13 een transitietraject volgt, tijdens de duurtijd van dit transitietraject niet het recht om met behoud van loon van het werk afwezig te zijn"},{"id":"e14","sourceId":"be-2025203331-gazette-article","passageId":"p-6eb5cd030bb310d00067a6c0","quote":"Op 1 januari 2026 wordt bijgevolg het bedrag van:"},{"id":"e15","sourceId":"be-2025203331-gazette-article","passageId":"p-6eb5cd030bb310d00067a6c0","quote":"d) 1.800 EUR, bedoeld bij het artikel 39ter (dat overeenstemt met een basisbedrag van 666,67 EUR op 1 januari 1985) op 1.840 EUR gebracht."},{"id":"e16","sourceId":"fod-waso-employment-contracts-amounts-2027-01-01","passageId":"p-06f48c8987dbcf5aee2aa5f6","quote":"wordt op 01/01/2027 op 1.892 EUR gebracht"},{"id":"e17","sourceId":"subcontracting-act-2024-05-15","passageId":"p-576f7660a80cc9ea97f6c8cf","quote":"Art. 143. Dit hoofdstuk treedt in werking op de door de Koning te bepalen datum en uiterlijk op 1 april 2025, en is van toepassing op de ontslagen die zich voordoen vanaf die datum."},{"id":"e18","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f15a9a60a7cea4e37ef7aab0","quote":"Wanneer de werknemer is ontslagen met toepassing van een opzeggingsvergoeding, dient hij zich beschikbaar te houden om de inzetbaarheidsbevorderende maatregelen te volgen die hem worden voorgesteld. Deze verplichting voor de werknemer vervalt van zodra de werknemer een nieuwe arbeidsrelatie aangaat of een zelfstandige beroepsbezigheid ontplooit."}],"actor":{"text":"Worker dismissed by the employer with a theoretical notice of at least 30 weeks.","evidenceIds":["e1"]},"action":{"text":"Is entitled to a one-off budget for employability measures, requested from the RVA/ONEM; may be absent with pay during notice to follow the measures.","evidenceIds":["e1","e3","e5"]},"conditions":[{"text":"A worker dismissed with an indemnity in lieu of notice must stay available to follow the employability measures offered; the duty ends when the worker starts a new employment relationship or a self-employed activity (art. 39ter, § 3, fourth paragraph).","evidenceIds":["e18"]}],"exceptions":[{"text":"Not for dismissals in a restructuring under the Generation Pact Act.","evidenceIds":["e4"]},{"text":"No paid absence for these measures during a transition path under art. 37/13 (§ 3, third paragraph).","evidenceIds":["e13"]}],"timing":[{"text":"Article 39ter in this wording was replaced by the Act of 15 May 2024, art. 139, in force 1 April 2025 per the archived footnote, and applies to dismissals that take place from that date (art. 143 of the same Act); the Act of 18 May 2026, art. 10 (in force 11 June 2026 per the archived footnote), changed only the wording of § 2, second paragraph, and the evaluation date in § 5, not the budget, its 30-week threshold or its financing.","evidenceIds":["e7","e12","e17"]},{"text":"The indexed budget amounts take effect on 1 January of the year after their adjustment (art. 131).","evidenceIds":["e10"]}],"quantities":[{"text":"EUR 1,800 is the base amount of the budget in art. 39ter, § 1 (the King may raise or lower it). It is financed by the employer social contributions due on the part of the theoretical notice beyond two thirds of the notice, that threshold being at least 26 weeks (for a 30-week notice: the part beyond 26 weeks, i.e. 4 weeks), or on the matching part of an indemnity in lieu of notice; the RSZ withholds these contributions and transfers them to the RVA.","evidenceIds":["e1","e2","e6"]},{"text":"Yearly indexation: art. 131, second paragraph, of the same Act, as amended by the Act of 15 May 2024, art. 140 (in force 1 April 2025), adjusts the budget determined by or under art. 39ter, § 1, every year to the index of conventional wages of white-collar workers of the third quarter; the new amounts are published in the Belgian Official Gazette and apply from 1 January of the following year. From 1 January 2026 it is EUR 1,840 (the Belgian Official Gazette notice of 13 November 2025 (NUMAC 2025203331); see lk-057a7bdd-6eee-439e-a260-082dacbcd041). From 1 January 2027 the FOD WASO (official information, not law) gives EUR 1,892, referring to the Belgian Official Gazette of 30 November 2026; that notice is not archived, so the legal basis for 2027 is UNKNOWN here.","evidenceIds":["e8","e9","e10","e11","e14","e15","e16"]}],"limitations":["Read in the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts, updated to 15 June 2026; later amendments and implementing royal decrees were not checked. The quotations from the Act of 3 July 1978 cite the fresh official Justel copy (employment-contracts-act-1978-recopy-2026-12), because the earlier archived file has permanently lost characters.","An evaluation was due before 1 June 2026 (§ 5); its outcome is not in the archive.","The same article is also recorded, from the amending Act, in lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1.","Split on 25 December 2026 from lk-ab77fcd7-98a0-4660-902d-74fa3babb4a2; this record states only the right to the budget, its base amount, its yearly indexation and its financing.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-01","evidenceIds":["e7","e11","e17"],"note":"Entry into force of the present art. 39ter and of the indexation in art. 131; the article applies to dismissals from this date. The change of 11 June 2026 did not touch the amount of the budget or its indexation."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; the indexed amount changes each year on 1 January."},"verifiedOn":"2026-12-29"},"relationships":[{"type":"SPLIT_FROM","target":"lk-ab77fcd7-98a0-4660-902d-74fa3babb4a2","evidenceIds":["e1"],"note":"Successor for the right to the budget, its base amount, its yearly indexation and its financing."}]}
```

## lk-e8d59948-85fa-4a49-b327-117f35ca8130

- inputSha256: `25826a097a6f860a1a2cd97491e84222d86d7d322630aed33b1cd26f65f89195`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-3be9e4e8ed77da626ecc1883 (context), employment-contracts-act-1978-recopy-2026-12/p-af4ca1b32dee560937cf9513 (cited), employment-contracts-act-1978-recopy-2026-12/p-c306b6652645cb47a4c6b43f (cited), employment-contracts-act-1978-recopy-2026-12/p-f95308f099429ce76abbbfe9 (cited), employment-contracts-act-1978-recopy-2026-12/p-5c884887b5315d44bf1efc03 (cited), employment-contracts-act-1978-recopy-2026-12/p-4a9aa5e6674561305fbb1866 (context), unified-status-act-2013-12-26/p-47141779587a13949be5ac3f (context), unified-status-act-2013-12-26/p-410555a40393beaa1a6aa1c1 (cited), unified-status-act-2013-12-26/p-03bcdd9e4ff062efd4da28e8 (context), fod-waso-employment-contracts-amounts-2026-01-01/p-9fbb45708a37779d4e2f3352 (context), fod-waso-employment-contracts-amounts-2026-01-01/p-bd059509e72943d64bc8bb43 (cited), fod-waso-employment-contracts-amounts-2026-01-01/p-fc6f20bdce0ba7469bbdaf17 (context), employment-contracts-act-1978-recopy-2026-12/p-045c7c94a290f9f00d18b0c7 (context), employment-contracts-act-1978-recopy-2026-12/p-3efe4ea3dd606134099805c9 (cited), employment-contracts-act-1978-recopy-2026-12/p-f0f3a4fa988681b7b50f1bcc (context), be-2025203331-gazette-article/p-3926df5d77a4429539b5393e (context), be-2025203331-gazette-article/p-6eb5cd030bb310d00067a6c0 (cited), be-2025203331-gazette-article/p-9162b00b88610d01ed0beecc (context), fod-waso-employment-contracts-amounts-2027-01-01/p-80f6f83ad1912dfdac96436c (context), fod-waso-employment-contracts-amounts-2027-01-01/p-06f48c8987dbcf5aee2aa5f6 (cited), fod-waso-employment-contracts-amounts-2027-01-01/p-6bd786f05c48a80be7fbe324 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e8d59948-85fa-4a49-b327-117f35ca8130","kind":"prohibition","title":"Non-compete clause for blue-collar workers: wage thresholds, four validity conditions, written form, no effect in first six months","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-af4ca1b32dee560937cf9513","quote":"Het concurrentiebeding wordt als niet-bestaande beschouwd in de arbeidsovereenkomsten waarin het jaarloon ((16 100) EUR) niet overschrijdt."},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-af4ca1b32dee560937cf9513","quote":"(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.221 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"3° het mag niet langer lopen dan twaalf maanden vanaf de dag dat de dienstbetrekking een einde heeft genomen;"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"4° het moet voorzien in de betaling van een enige en forfaitaire compensatoire vergoeding door de werkgever, tenzij hij binnen een termijn van vijftien dagen te rekenen vanaf het ogenblik van de stopzetting van de overeenkomst afziet van de werkelijke toepassing van het concurrentiebeding."},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"Het minimumbedrag van die vergoeding is gelijk aan de helft van het brutoloon van de werkman dat overeenstemt met de toepassingsduur van het beding."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"Het beding moet, op straffe van nietigheid, worden vastgelegd in een geschrift dat de toepassingsmodaliteiten van de hierboven opgesomde voorwaarden bepaalt."},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"heeft geen uitwerking wanneer aan de overeenkomst een einde wordt gemaakt, ofwel [1 gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst]1, ofwel na deze periode door de werkgever zonder dringende reden of door de werkman om dringende reden."},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"1° het moet betrekking hebben op soortgelijke activiteiten;"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"is hij ertoe gehouden aan de werkgever het bedrag terug te storten dat deze laatste ter toepassing van het in § 2, vijfde lid, 4°, van onderhavig artikel neergelegde beginsel heeft uitgekeerd en hij zal hem daarenboven een gelijkwaardig bedrag moeten betalen."},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-af4ca1b32dee560937cf9513","quote":"Wanneer het jaarloon tussen ((16 100 EUR)) en ((32 200) EUR) ligt, mag het beding enkel worden toegepast op categorieën van functies of op functies die bij een in paritair comité of paritair subcomité gesloten collectieve arbeidsovereenkomst zijn bepaald."},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-af4ca1b32dee560937cf9513","quote":"Bij ontstentenis van een bij vorengenoemde paritaire organen gesloten overeenkomst, hetzij omdat die organen niet werken, hetzij omdat zij niet tot een akkoord konden komen en na mislukking van de verzoeningsprocedure"},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-af4ca1b32dee560937cf9513","quote":"ondernemingsniveau en op initiatief van de meest gerede partij bij akkoord tussen de werkgever en de representatieve werknemersorganisaties."},{"id":"e13","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c306b6652645cb47a4c6b43f","quote":"Bij blijvend meningsverschil tussen de werkgever en de representatieve werknemersorganisaties, kan de meest gerede partij het advies inwinnen van de commissie van goede diensten"},{"id":"e14","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c306b6652645cb47a4c6b43f","quote":"Wanneer het jaarloon ((32 200) EUR) overschrijdt, kan het concurrentiebeding rechtsgeldig in de arbeidsovereenkomsten worden ingeschreven, behalve voor de categorie"},{"id":"e15","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-c306b6652645cb47a4c6b43f","quote":"gesloten collectieve arbeidsovereenkomst zijn uitgesloten."},{"id":"e16","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.441 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)"},{"id":"e17","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"het moet geografisch worden beperkt tot de plaatsen waar de werkman de werkgever werkelijk concurrentie kan aandoen, gelet op de aard van de onderneming en haar actieradius."},{"id":"e18","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"Het mag niet verder reiken dan 's lands grondgebied;"},{"id":"e19","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"De basis van dat bedrag wordt gevormd door het brutoloon dat de werkman heeft ontvangen gedurende de maand voorafgaand aan de dag waarop de dienstbetrekking een einde heeft genomen."},{"id":"e20","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"Voor de werklieden met een geheel of gedeeltelijk veranderlijk loon wordt dat bedrag voor het veranderlijke gedeelte berekend op het gemiddelde brutoloon van de twaalf maanden die de dag van de beëindiging van de overeenkomst voorafgaan."},{"id":"e21","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"Op verzoek van de werkman kan de rechter evenwel het bedrag van de conventioneel vastgestelde vergoeding verminderen"},{"id":"e22","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"De rechter kan eveneens, op verzoek van de werkgever een hogere schadeloosstelling toewijzen, onder de verplichting het bewijs te leveren van het bestaan en de omvang van de schade."},{"id":"e23","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-5c884887b5315d44bf1efc03","quote":"<W 2013-12-26/08, art. 18, 080; Inwerkingtreding : 01-01-2014>"},{"id":"e24","sourceId":"unified-status-act-2013-12-26","passageId":"p-410555a40393beaa1a6aa1c1","quote":"De artikelen 13, 18 tot 20, 22 en 74 zijn van toepassing op de arbeidsovereenkomsten waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf 1 januari 2014."},{"id":"e25","sourceId":"fod-waso-employment-contracts-amounts-2026-01-01","passageId":"p-bd059509e72943d64bc8bb43","quote":"De nieuwe bedragen op 01/01/2026 zijn:\n44.447 euro,\n88.895 euro."},{"id":"e26","sourceId":"fod-waso-employment-contracts-amounts-2026-01-01","passageId":"p-bd059509e72943d64bc8bb43","quote":"de wettelijkheid van het niet-concurrentiebeding van arbeiders en bedienden;"},{"id":"e27","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3efe4ea3dd606134099805c9","quote":"[1 de loonbedragen bepaald bij de artikelen 22bis, [3 29,]3 [2 65, 69, 86 en 104]2 ]1)"},{"id":"e28","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3efe4ea3dd606134099805c9","quote":"Zij treden in werking op 1 januari van het jaar dat volgt op dat van hun aanpassing."},{"id":"e29","sourceId":"be-2025203331-gazette-article","passageId":"p-6eb5cd030bb310d00067a6c0","quote":"Op 1 januari 2026 wordt bijgevolg het bedrag van:"},{"id":"e30","sourceId":"be-2025203331-gazette-article","passageId":"p-6eb5cd030bb310d00067a6c0","quote":"a) 16.100 EUR, bedoeld bij de artikelen 22bis, 65 en 104, zoals gewijzigd bij het koninklijk besluit van 20 juli 2000, op 44.447 EUR gebracht;"},{"id":"e31","sourceId":"be-2025203331-gazette-article","passageId":"p-6eb5cd030bb310d00067a6c0","quote":"b) 32.200 EUR, bedoeld bij de artikelen 65 en 69, zoals gewijzigd bij het koninklijk besluit van 20 juli 2000, op 88.895 EUR gebracht."},{"id":"e32","sourceId":"fod-waso-employment-contracts-amounts-2027-01-01","passageId":"p-06f48c8987dbcf5aee2aa5f6","quote":"De nieuwe bedragen op 01/01/2027 zullen zijn:\n45.692 euro,\n91.384 euro."},{"id":"e33","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f95308f099429ce76abbbfe9","quote":"De paritaire comités of de paritaire subcomités kunnen deze modaliteiten nader bepalen in het licht van de voorwaarden die eigen zijn aan hun bedrijfstak."},{"id":"e34","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3efe4ea3dd606134099805c9","quote":"Art. 131.Voor de toepassing van [1 de artikelen 65, [2 69, 86 en 104]2 ]1 worden de commissielonen en veranderlijke verdiensten berekend naar het loon van de twaalf voorafgaande maanden."}],"actor":{"text":"Employer and manual worker agreeing a non-compete clause.","evidenceIds":["e1"]},"action":{"text":"A non-compete clause is deemed non-existent where the annual wage does not exceed the lower threshold and is otherwise valid only if it meets the statutory conditions and is in writing.","evidenceIds":["e1","e6"]},"conditions":[{"text":"Annual wage above EUR 16,100 (base amount, indexed each 1 January under art. 131): EUR 44,447 from 1 January 2026 (the Belgian Official Gazette notice of 13 November 2025 (NUMAC 2025203331), which names art. 65 for both amounts). Between EUR 16,100 and EUR 32,200 (base amounts; EUR 44,447 and EUR 88,895 from 1 January 2026): the clause may be applied only to categories of functions or functions determined by an agreement concluded in a joint committee or sub-committee; where there is no such agreement, because those bodies do not function or could not agree and the conciliation procedure failed, the categories or functions may be designated at company level, on the initiative of the most willing party, by agreement between the employer and the representative workers' organisations (in persistent disagreement the most willing party may seek the advice of the commission of good offices set up by the collective agreement of 12 February 1970). Above EUR 32,200 (base amount; EUR 88,895 from 1 January 2026): the clause may be validly included, except for categories of functions or functions excluded by a joint-committee or sub-committee agreement or, failing such an agreement after a failed conciliation, set at company level under the same procedure. The last amounts in the archived text of the Act itself are EUR 33,221 and EUR 66,441, from 1 January 2016. From 1 January 2027 the FOD WASO (official information, not law) gives two yearly amounts, EUR 45,692 and EUR 91,384, without saying which provision each belongs to, referring to the Belgian Official Gazette of 30 November 2026; that notice is not archived, so the legal basis for 2027 is UNKNOWN here. For these thresholds commission and variable earnings are calculated on the wage of the twelve preceding months (art. 131, first paragraph).","evidenceIds":["e1","e2","e10","e11","e12","e13","e14","e15","e16","e25","e26","e27","e28","e29","e30","e31","e32","e34"]},{"text":"Similar activities, geographically limited to where the worker can really compete and never beyond Belgium, at most twelve months after the end of employment, and a single lump-sum compensation by the employer.","evidenceIds":["e8","e17","e18","e3","e4"]},{"text":"Written clause setting out the application of the conditions, on pain of nullity. Joint committees and sub-committees may specify how the conditions are applied in the light of the conditions of their sector (§ 2).","evidenceIds":["e6","e33"]}],"exceptions":[{"text":"No effect if the contract ends in the first six months, or later by the employer without urgent reason or by the worker for urgent reason.","evidenceIds":["e7"]},{"text":"Employer may waive application within fifteen days of the end of the contract and then owes no compensation.","evidenceIds":["e4"]}],"timing":[{"text":"Waiver within 15 days of termination; clause runs at most 12 months.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"Minimum compensation: half the gross wage for the period the clause applies, based on the last month's gross wage (variable pay: 12-month average).","evidenceIds":["e5","e19","e20"]},{"text":"On breach the worker repays the compensation received and pays an equivalent further amount; at the worker's request the court may reduce the contractually fixed amount, in particular having regard to the damage caused and the actual duration of compliance; at the employer's request the court may award higher damages, on proof of the existence and extent of the damage.","evidenceIds":["e9","e21","e22"]}],"limitations":["Research package rq-e7f8a3cc3cfcb7bb897526d65ffdb0bc. Source: archived Justel consolidated Dutch text of the Act of 3 July 1978 on employment contracts (law, LEGISLATION).","Article 65. The amounts change each year on 1 January; the archived Gazette notice covers 2026 only. Whether joint committee 124 has designated functions for the band between the two thresholds, or excluded functions above the higher one, is UNKNOWN: no such agreement was looked up for this record.","Current applicability and effective period for this proposition are unverified beyond the amendment footnotes in the archived consolidated text; check the authentic publication, later amendments and applicable collective agreements. No executable rule; empty collections do not imply absence.","Evidence repair, 29 December 2026: the quotations from employment-contracts-act-1978 now cite the fresh official Justel copy archived as employment-contracts-act-1978-recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e23","e24"],"note":"Start of the wording quoted in this record. The rule that the clause has no effect in the first six months applies to contracts whose performance starts from 1 January 2014 (Act of 26 December 2013, arts. 18 and 112). An earlier wording applied before this date. The indexed amounts have their own yearly start dates (see the first condition)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-29"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brugel-electricity-technical-regulation-2026-nl p-86c4344940f90e0ee1569bc0 (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
8° in de gevallen voorzien in het technisch reglement
9° wanneer er niet langer een primaire toegangsgerechtigde is;
10° wanneer een prosumer geen bidirectionele of slimme meter heeft;
11° wanneer een distributienetgebruiker stroom injecteert zonder contract voor de terugkoop van
elektriciteit.
De toegang wordt enkel opgeschort gedurende de tijd die strikt nodig is om de toestanden zoals vermeld in
alinea 1 te regulariseren.
```

### brugel-electricity-technical-regulation-2026-nl p-2fb4899c868f6f723f0ec967 (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
§2. De distributienetbeheerder motiveert zijn beslissing zo spoedig mogelijk aan de betrokken
distributienetgebruiker. Als er wijzigingen aan de installaties of de aansluiting van de distributienetgebruiker
nodig zijn om de toegang tot het net te herstellen, brengt de distributienetbeheerder de
distributienetgebruiker hiervan op de hoogte.
```

### brugel-electricity-technical-regulation-2026-nl p-8449faa37da8f4b1bfd87fb1 (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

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

### brussels-electricity-technical-regulation-coordinated-2026-04-01 p-a1cd1869105c230f328b28dd (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
§2. Le gestionnaire du réseau de distribution justifie, dans les plus brefs délais, sa décision à l’utilisateur du
réseau de distribution concerné. Si des modifications sur les installations de l’utilisateur du réseau de
distribution ou sur son raccordement sont nécessaires afin de rétablir l’accès au réseau, le gestionnaire du
réseau de distribution en informe l’utilisateur du réseau de distribution.
```

### brussels-electricity-technical-regulation-coordinated-2026-04-01 p-9b67d9dca12ccd6c16614325 (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
§3. Toute suspension d'accès visée au §1er se traduit par la mise hors service temporaire du point d'accès
concerné. Cette mise hors service peut être faite à distance conformément à l’article 26decies de
l’ordonnance.
```

### brugel-electricity-technical-regulation-2026-nl p-6d09216cc22d4464ae87c9ec (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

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

### brugel-electricity-technical-regulation-2026-nl p-80c633dee1a7ecf29befe8e8 (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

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

### brugel-decision-259-2024-electricity-technical-regulation p-2a1a123a1f9b4e10779e453d (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-37b06ff4-9670-4afe-a6dc-a6dd64046e00)

```text
Article 1 : D’approuver la proposition de SIBELGA de règlement technique pour la gestion de
réseau de distribution d’électricité et l'accès à celui-ci ;
```

### brugel-decision-259-2024-electricity-technical-regulation p-17d2836c3b9426565496717f (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-37b06ff4-9670-4afe-a6dc-a6dd64046e00)

```text
Article 2 : D’abroger toutes les précédentes versions des règlements techniques et de les
remplacer par celui-ci dès son entrée en vigueur ;
```

### brugel-decision-259-2024-electricity-technical-regulation p-1b89c597002ad74e646eaa96 (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-37b06ff4-9670-4afe-a6dc-a6dd64046e00)

```text
Article 3 : Que le règlement technique entre en vigueur le 1er avril 2024 ;
```

### brugel-decision-259-2024-electricity-technical-regulation p-3e44f42e476d713c1dc3057e (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-37b06ff4-9670-4afe-a6dc-a6dd64046e00)

```text
Article 4 : De publier la version approuvée du règlement technique sur son site ainsi qu’au
Moniteur belge.
* *
*
9/9 21/02/2024
```

### brugel-electricity-technical-regulation-2026-nl p-74913edd4f1b085fd443c19c (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-37b06ff4-9670-4afe-a6dc-a6dd64046e00)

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

### brugel-electricity-technical-regulation-2026-nl p-ce68fe99c0db777e5041c3d9 (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-37b06ff4-9670-4afe-a6dc-a6dd64046e00)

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

### brugel-electricity-technical-regulation-2026-nl p-f428d6e384cf5264dbc48680 (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-37b06ff4-9670-4afe-a6dc-a6dd64046e00)

```text
§6. Tenzij anders bepaald door de wet- of regelgeving, draagt de distributienetgebruiker de kosten voor het
sluiten van de meter en alle eventuele bijkomende maatregelen die de distributienetbeheerder hiertoe moet
nemen als er geen spontane toegang wordt verleend.
Indien de distributienetgebruiker onbekend is, worden de in alinea 1 bedoelde kosten gedragen door de
eigenaar van de woning of installatie die op het toegangspunt is aangesloten.
```

### brugel-electricity-technical-regulation-2026-nl p-d3c53c6dfcc1507550003e08 (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3, lk-37b06ff4-9670-4afe-a6dc-a6dd64046e00)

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

### be-2001031386-faolex-fr p-1b85070a37862ae20e04ab88 (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
§ 3. [3 Dès que le fournisseur l'a informé de son intention d'entamer une procédure de résolution du contrat, et
au plus tard dans les dix jours suivant la réception de cette information, le gestionnaire du réseau de distribution
avertit le client final des conséquences du non-paiement du montant facturé. Il l'informe également de l'existence
du système de protection des articles 25sexies à 25octies et lui transmet les coordonnées du C.P.A.S. de sa
commune de résidence et du centre d'information aux consommateurs de gaz et d'électricité visé à l'article
33bis. Ces informations sont énoncées dans un langage clair et compréhensible.]3
```

### be-2001031386-faolex-fr p-2c8a64b381ce47dfabb888d6 (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
§ 4. Aucune coupure d'électricité [1 sur un point de fourniture alimentant une résidence principale ou à
utilisation principalement]1 domestique ne peut être effectuée sans l'autorisation du juge de paix.
[1 Cette disposition n'est pas d'application lorsque la coupure est requise au motif que la sécurité des biens ou
des personnes, ou le bon fonctionnement du réseau de distribution est gravement menacé.
Toute coupure effectuée sans l'autorisation du juge de paix sur la base du présent article fait l'objet d'une
Page 30 de 67 Copyright Moniteur belge 01-05-2025
mesure d'information par lettre recommandée, mentionnant au consommateur les raisons précises qui ont
justifié cette coupure, ainsi que la durée de celle-ci. Une copie de la lettre est adressée à Brugel.
[3 En outre, lorsque le gestionnaire du réseau de distribution est chargé par un fournisseur de couper un point
de prélèvement non couvert par un contrat ou non fourni par défaut, il prend les mesures nécessaires pour
vérifier la présence éventuelle d'un client final et l'invite à régulariser sa situation contractuelle dans les quarante
jours. Ces mesures consistent en une enquête administrative suivie, en cas de non régularisation par le client
final, d'une courte enquête sur place. A défaut de régularisation de la part du client final dans le délai de quarante
jours ou dès que l'absence d'un client final est confirmée, l'autorisation du juge de paix pour la coupure n'est plus
requise. Dans le cadre de l'enquête administrative, le gestionnaire du réseau de distribution demande les données
nécessaires à l'identification du propriétaire du lieu de consommation à l'Administration générale de la
Documentation patrimoniale en vertu de l'article 36, 1°, de l'arrêté royal du 30 juillet 2018 relatif à la constitution
et la mise à jour de la documentation cadastrale et fixant les modalités pour la délivrance des extraits
cadastraux. Les modalités de l'enquête administrative et de l'enquête sur place sont fixées par Brugel et le
gestionnaire du réseau de distribution, en concertation.]3
```

### be-2001031386-faolex-fr p-58faa581f1f81143d89b6251 (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
[3 Lorsque le gestionnaire du réseau de distribution est chargé par un fournisseur de couper un point de
prélèvement non couvert par un contrat ou non fourni par défaut, et qu'il résulte de l'enquête administrative ou
de l'enquête sur place visée à l'alinéa 4 que le client final est le dernier occupant connu du gestionnaire du réseau
de distribution, le gestionnaire du réseau de distribution ne coupe pas le point de prélèvement et demande au
fournisseur d'annuler la demande de coupure. Le gestionnaire du réseau de distribution en informe Brugel.]3
```

### be-2001031386-faolex-fr p-0f380a87c700fb0aece4b9fd (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
§ 2. Le compteur intelligent est doté des fonctionnalités minimales précisées à l'annexe 6.
Le Gouvernement peut compléter la liste des fonctionnalités minimales et préciser les modalités de mise en
oeuvre de celles-ci.]1
----------
(1)<Inséré par ORD 2022-03-17/21, art. 47, 021; En vigueur : 30-04-2022>
```

### be-2001031386-faolex-fr p-7dcc3d84890772f7a09e2b96 (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
Art. 26decies. [1 Le gestionnaire du réseau de distribution peut, à distance, ouvrir ou fermer un compteur
intelligent d'un utilisateur et relever l'index lors de ces opérations d'ouverture ou de fermeture dans le strict
respect des conditions et procédures fixées par le Chapitre IVbis de la présente ordonnance ou en exécution de
celui-ci et, s'agissant d'un client résidentiel, du Livre VI du Code de droit économique et de la protection de la vie
privée. Le gestionnaire du réseau de distribution ne peut fermer un compteur intelligent que les jours ouvrables.
Dans l'hypothèse où cette fermeture ne fait pas suite à une demande de l'utilisateur du réseau de distribution,
le gestionnaire du réseau de distribution l'avertit par lettre recommandée de la date à laquelle il a l'intention
d'exécuter la coupure, au minimum trois semaines avant celle-ci. Il lui transmet également les coordonnées du
centre d'information aux consommateurs de gaz et d'électricité visé à l'article 33bis et du C.P.A.S. de la
commune où est situé le point de fourniture.
Le Gouvernement détermine les autres actes que le gestionnaire du réseau de distribution peut poser à
distance sur un compteur intelligent et les cas dans lesquels, pour réaliser ses tâches et respecter ses
obligations et missions de service public, le gestionnaire du réseau de distribution peut poser certains actes à
distance. Dans tous les cas, l'utilisateur est obligatoirement informé des raisons de cette intervention.]1
----------
(1)<Inséré par ORD 2022-03-17/21, art. 48, 021; En vigueur : 30-04-2022>
```

### be-2001031386-faolex-fr p-0b6d1d5a1103ff33aa77434e (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
Art. 26undecies. [1 L'utilisateur du réseau de distribution qui dispose d'un compteur intelligent choisit librement
un des régimes de comptage définis dans le règlement technique. Chaque régime de comptage permet une
facturation fondée sur la consommation réelle. L'établissement des régimes de comptage est sans préjudice du
droit du client final de disposer d'une facture établie sur la base de sa consommation annuelle avec des
paiements par provision.
Le Gouvernement définit un régime de comptage et une fréquence de facturation par défaut ainsi qu'un régime
de comptage et une fréquence de facturation applicables lorsque le gestionnaire du réseau de distribution ne
peut techniquement pas établir une communication à distance sans investissements déraisonnables.]1
----------
(1)<Inséré par ORD 2022-03-17/21, art. 49, 021; En vigueur : 30-04-2022>
Section 2. [1 - Protection de la vie privée.]1
----------
(1)<Inséré par ORD 2022-03-17/21, art. 50, 021; En vigueur : 30-04-2022>
```

### be-2001031386-faolex-fr p-895b5c25f8d69c0cbf06cc8f (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
Art. 30novies.[1 § 1er. - Il est créé, au sein de Brugel, un " Service des litiges " qui statue sur les plaintes :
1° concernant l'application de la présente ordonnance [2 ,]2 de ses arrêtés d'exécution [2 et du MIG en
vigueur]2;
2° concernant l'application de l'ordonnance du 1er avril 2004 relative à l'organisation du marché du gaz en
Région de Bruxelles-Capitale, concernant des redevances de voiries en matière de gaz et d'électricité et portant
modification de l'ordonnance du 19 juillet 2001 relative à l'organisation du marché de l'électricité en Région de
Bruxelles-Capitale [2 ,de]2 ses arrêtés d'exécution [2 et du MIG en vigueur]2;
3° relatives au fonctionnement des marchés du gaz et de l'électricité;
4° ayant trait aux activités d'un fournisseur [2 , d'un fournisseur de service de flexibilité]2, d'un gestionnaire de
réseau [3 , d'une communauté d'énergie, d'un client actif]3 ou d'un intermédiaire [2 ou de toute entreprise active
dans le domaine de l'électricité et/ou du gaz " sont insérés après le mot " intermédiaire]2;
5° [3 ...]3
[2 6° concernant les plaintes relatives au réseau de traction ferroviaire régional et au réseau de gares.]2
Le Service des litiges n'est pas compétent pour statuer sur les plaintes contre les décisions de Brugel.
```

### be-2001031386-faolex-fr p-22e04de8f84fa6f1d65745fd (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
§ 2. - Ce Service est composé d'un ou plusieurs membres du personnel de Brugel qui peuvent se faire assister
par d'autres membres du personnel de Brugel et/ou par des experts.
Brugel désigne les membres de son personnel chargés du Service des litiges. Les membres dudit Service
doivent être indépendants et impartiaux. Le règlement d'ordre intérieur prévoit les modalités qui permettent aux
membres dudit Service d'agir en toute indépendance et en toute impartialité. Les membres du personnel de
Brugel désignés pour ledit Service jouissent de dispositions spécifiques relatives à cette indépendance, insérées
dans leur statut ou contrat de travail.
Tout intéressé saisit le Service des litiges après avoir vainement tenté d'obtenir satisfaction soit auprès de
l'interlocuteur concerné, soit auprès du service de traitement des plaintes des fournisseurs et des gestionnaires
de réseau.
[3 Dès lors que le Service des litiges décide de poursuivre le traitement de la plainte, conformément à son
règlement intérieur, sa saisine a un effet suspensif.]3
Le Service invite les parties qui le souhaitent à comparaître en personne, accompagnées de leur conseil ou
représentées par lui. Il ordonne toute mesure d'instruction et d'enquête qu'il juge utile.
En cas d'urgence, et lorsque le requérant fait valoir un risque de préjudice grave et difficilement réparable, le
Service peut prendre des mesures provisoires contraignantes.
Le Service des litiges rend sa décision dans les deux mois de sa saisine. Ce délai peut être prolongé de deux
mois lorsque le Service des litiges demande des informations complémentaires. Une nouvelle prolongation de ce
délai est possible moyennant l'accord du requérant.
Les décisions du Service des litiges sont motivées et contraignantes.
```

### be-2001031386-faolex-fr p-840060ce9e64f971b1953cc9 (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
Les décisions du Service des litiges sont publiées, moyennant le respect des données confidentielles et/ou
commercialement sensibles, sur le site de Brugel. Un rapport annuel est publié, et mentionne notamment les
dernières tendances de la jurisprudence du Service des litiges.]1
[3 § 2bis. Sans préjudice des voies de recours ordinaires, toute partie concernée par une décision prise par le
Service des litiges peut introduire auprès du Service des litiges une plainte en réexamen contre ladite décision
dans les deux mois suivant sa notification. Cette plainte n'a pas d'effet suspensif.
Le Service rend sa décision dans un délai de deux mois à dater de la réception de la plainte. A défaut d'une
décision rendue dans les délais, la décision initiale est réputée confirmée.]3
[2 § 3. [3 Les décisions du Service des litiges peuvent, dans les soixante jours suivant la date de leur notification,
faire l'objet d'un recours devant le Tribunal de première instance de Bruxelles. Pour l'ensemble des aspects ayant
trait à la procédure devant le Tribunal de première instance de Bruxelles, le Code judiciaire est applicable.
En cas de plainte en réexamen conformément au paragraphe 2bis, le délai visé à l'alinéa 1er est suspendu
jusqu'à la notification de la décision sur plainte du Service des litiges ou, en l'absence de décision du Service des
litiges, jusqu'à l'expiration du délai visé au paragraphe 2bis.]3
```

### employment-contracts-act-1978-recopy-2026-12 p-4e2c7ab334cdab27ec6d33b1 (context by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Art. 68. (opgeheven) <W 1985-01-22/30, art. 63, 009>
```

### employment-contracts-act-1978-recopy-2026-12 p-901b432773c3a52aa4f4bd95 (cited by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Art. 69.In afwijking van artikel 13 is het scheidsrechterlijk beding geldig voor de bediende waarvan het jaarloon hoger is dan ((32 200) EUR) en die met het dagelijks beheer van de onderneming is belast of in een afdeling of bedrijfseenheid van de onderneming beheersverantwoordelijkheid heeft die kan worden vergeleken met die voor de gehele onderneming. <KB 1984-12-14/33, art. 3, 008> <KB 2000-07-20/66, art. 1, 046; Inwerkingtreding : 01-01-2002>
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 50 554 EUR <VARIA 2001-10-30/30, art. M, 048; Inwerkingtreding : 01-01-2002>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 51 842 EUR <VARIA 2002-11-07/30, art. M, 055; Inwerkingtreding : 01-01-2003>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 52 836 EUR <VARIA 2003-11-28/30, art. M, 057; Inwerkingtreding : 01-01-2004>)
(NOTA : het bedrag 32.200 EUR worden bij indexering gebracht op 53.825 EUR <VARIA 2004-12-10/30, art. M, 059; Inwerkingtreding : 01-01-2005>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 55 193 EUR <VARIA 2005-12-02/30, art. M, 061; Inwerkingtreding : 01-01-2006>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 56.187 EUR <VARIA 2006-12-07/31, art. M, 063; Inwerkingtreding : 01-01-2007>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 57.162 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 59.460 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 60.654 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 61.071 EUR )<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 62.934 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 64.508 EUR<VARIA 2012-10-23/04, art. M, 079; Inwerkingtreding : 01-01-2013>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 65.771 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.406 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.441 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
HOOFDSTUK II. _ Loonregeling bij schorsing van de uitvoering van de overeenkomst.
```

### employment-contracts-act-1978-recopy-2026-12 p-669c2d6be90903fcda456fca (context by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Art. 70.De bediende die is aangeworven voor onbepaalde tijd, voor een bepaalde tijd van ten minste drie maanden of voor een duidelijk omschreven werk waarvan de uitvoering normaal een tewerkstelling van ten minste drie maanden vergt, behoudt het recht op zijn loon gedurende de eerste dertig dagen van arbeidsongeschiktheid wegens ziekte of ongeval.
[1 In geval de arbeidsongeschiktheid ten gevolge van ziekte andere dan een beroepsziekte, of ten gevolge van een ongeval, ander dan een arbeidsongeval of een ongeval van of naar het werk aansluit op de afwezigheid wegens het overlijden van de echtgenoot of echtgenote of samenwonende partner, van een kind van de werknemer of van zijn echtgeno(o)t(e) of samenwonende partner, worden deze dagen van afwezigheid die op grond van artikel 2, 5°, van het koninklijk besluit van 28 augustus 1963 betreffende het behoud van het normaal loon van werknemers voor afwezigheidsdagen ter gelegenheid van familiegebeurtenissen of voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachtenartikel worden toegekend, vanaf de vierde dag aangerekend op de periode van dertig dagen bedoeld in het eerste lid, op voorwaarde dat deze vierde dag aansluit op een derde dag afwezigheid toegestaan op grond van artikel 2, 5°, van het voormelde koninklijk besluit.]1 [3 Met betrekking tot de werknemers die niet onder het toepassingsgebied vallen van het voormelde koninklijk besluit, bepaalt de Koning de aanrekening op de periode van het gewaarborgd loon, alsook de nadere regelen van de betrokken aanrekening. De aanrekening mag niet minder voordelig zijn dan deze bedoeld in de eerste zin.]3
[2 In afwijking van de voorgaande leden heeft de bediende die wordt tewerkgesteld in toepassing van artikel 17, § 1, eerste lid, 1° en 3° tot 7°, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en met naleving van alle voorwaarden bepaald in artikel 17 van voormeld koninklijk besluit van 28 november 1969, geen recht op loon verschuldigd in geval van arbeidsongeschiktheid wegens een ziekte, andere dan een beroepsziekte, of wegens een ongeval dat geen arbeidsongeval is of een ongeval op de weg naar of van het werk, tenzij dit loon wordt voorzien door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.]2
----------
(1)<W 2021-06-27/18, art. 7, 100; Inwerkingtreding : 25-07-2021>
(2)<W 2022-03-17/11, art. 6, 102; Inwerkingtreding : 01-01-2022>
(3)<W 2022-11-28/01, art. 2, 109; Inwerkingtreding : 01-03-2023>
```

### employment-contracts-act-1978-recopy-2026-12 p-320f97eea3b83950c46aa8c8 (context by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Art. 12.Bij ontstentenis van een geschrift, is het getuigenbewijs toegelaten ongeacht de waarde van het geschil.
[1 Het document of de documenten bedoeld in artikel 4 van de wet van 7 oktober 2022 houdende gedeeltelijke omzetting van Richtlijn (EU) 2019/1152 van het Europees Parlement en van de Raad van 20 juni 2019 betreffende transparante en voorspelbare arbeidsvoorwaarden in de Europese Unie kunnen niet dienen als bewijs voor het bestaan van andere arbeidsvoorwaarden dan die welke zijn voorzien in de arbeidsovereenkomst gesloten tussen de werkgever en de werknemer.]1
----------
(1)<W 2022-10-07/09, art. 9, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978-recopy-2026-12 p-ad37ccbd2f72669c6c7f03af (cited by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Art. 13. De werknemers en hun werkgevers mogen zich niet vooraf verbinden geschillen die uit de overeenkomst kunnen ontstaan, aan scheidsrechters voor te leggen.
```

### employment-contracts-act-1978-recopy-2026-12 p-6a2a0a35e523d800ac92acff (context by lk-33499f3f-cf77-478a-965e-f6251b246055)

```text
Art. 14.De nietigheid van de overeenkomst kan niet worden ingeroepen ten aanzien van de rechten van de werknemer die voortvloeien uit de toepassing van deze wet wanneer arbeid wordt verricht :
1° ingevolge een overeenkomst nietig wegens inbreuk op de bepalingen die de regelen van de arbeidsverhoudingen tot voorwerp hebben;
2° in de speelzalen;
[1 3° door een werknemer die zich prostitueert.]1
----------
(1)<W 2022-02-21/06, art. 7, 101; Inwerkingtreding : 31-03-2022>
```

### employment-contracts-act-1978-recopy-2026-12 p-afab4b4a0761b5a329647668 (context by lk-33499f3f-cf77-478a-965e-f6251b246055, lk-504ab0db-b3cd-4992-a3ab-babb82100402)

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
Dossiernummer : 1978070301
Naar boven
Naar boven
```

### employment-contracts-act-1978-recopy-2026-12 p-de9fd65be2fb90befd11ddbb (cited by lk-33499f3f-cf77-478a-965e-f6251b246055, lk-504ab0db-b3cd-4992-a3ab-babb82100402)

```text
Titel
1978070303
3 JULI 1978. - Wet betreffende de arbeidsovereenkomsten. (NOTA : art. 3bis-3ter gewijzigd met ingang op een onbepaalde datum bij W 2018-01-15/02, art. 11 en 18; Inwerkingtreding : onbepaald )(NOTA : Raadpleging van vroegere versies vanaf 28-04-1981 en tekstbijwerking tot 15-06-2026)
Publicatie: 22 augustus 1978
Nummer: 1978070303
bladzijde: 9277
Dossiernummer: 1978-07-03/01
Inwerkingtreding : 1 september 1978
119 gearchiveerde versies
1786 uitvoeringbesluiten
```

### employment-contracts-act-1978-recopy-2026-12 p-9206c05e2de15eb75ff2a5ee (context by lk-33499f3f-cf77-478a-965e-f6251b246055, lk-504ab0db-b3cd-4992-a3ab-babb82100402)

```text
Inhoudstafel
TITEL I. _ DE ARBEIDSOVEREENKOMST IN HET ALGEMEEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### fod-waso-employment-contracts-amounts-2026-01-01 p-9fbb45708a37779d4e2f3352 (context by lk-33499f3f-cf77-478a-965e-f6251b246055, lk-504ab0db-b3cd-4992-a3ab-babb82100402, lk-82b067c1-a315-410e-8251-29fd9f09288d, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Deel deze pagina via...
Printen
```

### fod-waso-employment-contracts-amounts-2026-01-01 p-bd059509e72943d64bc8bb43 (cited by lk-33499f3f-cf77-478a-965e-f6251b246055, lk-504ab0db-b3cd-4992-a3ab-babb82100402, lk-82b067c1-a315-410e-8251-29fd9f09288d, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Aanpassing op 1 januari 2026 van de loonbedragen bepaald bij de wet van 3 juli 1978
Gepubliceerd op
24 november 2025
in
Theme
Arbeidsovereenkomsten
Vanaf 1 januari 2026 worden de loonbedragen bepaald bij de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten aangepast aan het algemene indexcijfer van de conventionele lonen voor bedienden (B.S. 13/11/2025).
De nieuwe bedragen op 01/01/2026 zijn:
44.447 euro,
88.895 euro.
Deze bedragen van jaarlijkse verloning van de werknemers bepalen:
de wettelijkheid van het niet-concurrentiebeding van arbeiders en bedienden;
de wettelijkheid van het arbitragebeding van bedienden;
de modaliteiten inzake toepassing van het scholingsbeding.
Het maandelijks loonbedrag, dat als drempel dient in het kader van de extra toeslag bij tijdelijke werkloosheid buiten het geval van overmacht (artikel 29 WAO), wordt op 01/01/2026 op 4.284 EUR gebracht.
Het bedrag van het eenmalig forfaitair budget met het oog op het volgen en bekostigen van inzetbaarheidsbevorderende maatregelen (artikel 39ter WAO), wordt op 01/01/2026 op 1.840 EUR gebracht
```

### fod-waso-employment-contracts-amounts-2026-01-01 p-fc6f20bdce0ba7469bbdaf17 (context by lk-33499f3f-cf77-478a-965e-f6251b246055, lk-504ab0db-b3cd-4992-a3ab-babb82100402, lk-82b067c1-a315-410e-8251-29fd9f09288d, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Nieuwsbrief
Schrijf u in voor onze nieuwsbrief!
E-mail
GDPR
Ik bevestig hierbij dat de informatie die in dit formulier is ingevuld, kan worden gebruikt voor het versturen van de nieuwsbrief (zie onze privacyverklaring)
Laat dit veld leeg
Home
Nieuws
```

### be-2025203331-gazette-article p-3926df5d77a4429539b5393e (context by lk-33499f3f-cf77-478a-965e-f6251b246055, lk-504ab0db-b3cd-4992-a3ab-babb82100402, lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1, lk-82b067c1-a315-410e-8251-29fd9f09288d, lk-92a95cf9-b547-4644-a79b-cd465c07e596, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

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
Belgisch Staatsblad
Inhoudstafel van 13 november 2025
Numac : 2025203331
2025203331
```

### be-2025203331-gazette-article p-6eb5cd030bb310d00067a6c0 (cited by lk-33499f3f-cf77-478a-965e-f6251b246055, lk-504ab0db-b3cd-4992-a3ab-babb82100402, lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1, lk-82b067c1-a315-410e-8251-29fd9f09288d, lk-92a95cf9-b547-4644-a79b-cd465c07e596, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
Aanpassing op 1 januari 2026 van de loonbedragen bepaald bij de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten aan het algemene indexcijfer van de conventionele lonen voor bedienden (artikel 131)
Gezien het algemene indexcijfer van de conventionele lonen voor bedienden voor het derde trimester 1984 was vastgesteld op 185,9 (basis 100 in 1975) en voor het derde trimester 2025 145,78 (basis 100 in 2010) bedroeg, worden op 1 januari 2026 de loonbedragen bepaald bij de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten aangepast volgens de volgende formule:
145,78./185,9 x 0,51362 x 0,736756 x 0, 750638
Dit resultaat wordt vermenigvuldigd met de bedragen die op 1 januari 1985 van toepassing waren.
0,51362 = omzettingscoëfficiënt basis 1975-1988
0,736756 = omzettingscoëfficiënt basis 1988-1997
0,750638 = omzettingscoëfficiënt basis 1997-2010
Op 1 januari 2026 wordt bijgevolg het bedrag van:
a) 16.100 EUR, bedoeld bij de artikelen 22bis, 65 en 104, zoals gewijzigd bij het koninklijk besluit van 20 juli 2000, op 44.447 EUR gebracht;
b) 32.200 EUR, bedoeld bij de artikelen 65 en 69, zoals gewijzigd bij het koninklijk besluit van 20 juli 2000, op 88.895 EUR gebracht.
c) 4.000 EUR, bedoeld bij artikel 29 (dat overeenstemt met een basisbedrag van 1.551,77 EUR op 1 januari 1985), op 4.284 EUR gebracht.
d) 1.800 EUR, bedoeld bij het artikel 39ter (dat overeenstemt met een basisbedrag van 666,67 EUR op 1 januari 1985) op 1.840 EUR gebracht.
```

### be-2025203331-gazette-article p-9162b00b88610d01ed0beecc (context by lk-33499f3f-cf77-478a-965e-f6251b246055, lk-504ab0db-b3cd-4992-a3ab-babb82100402, lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1, lk-82b067c1-a315-410e-8251-29fd9f09288d, lk-92a95cf9-b547-4644-a79b-cd465c07e596, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2025-11-13&lg_txt=n&numac_search=2025203331 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 13 november 2025
JUSTEL - Geconsolideerde wetgeving
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### fod-waso-employment-contracts-amounts-2027-01-01 p-80f6f83ad1912dfdac96436c (context by lk-33499f3f-cf77-478a-965e-f6251b246055, lk-504ab0db-b3cd-4992-a3ab-babb82100402, lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1, lk-82b067c1-a315-410e-8251-29fd9f09288d, lk-92a95cf9-b547-4644-a79b-cd465c07e596, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Printen
```

### fod-waso-employment-contracts-amounts-2027-01-01 p-06f48c8987dbcf5aee2aa5f6 (cited by lk-33499f3f-cf77-478a-965e-f6251b246055, lk-504ab0db-b3cd-4992-a3ab-babb82100402, lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1, lk-82b067c1-a315-410e-8251-29fd9f09288d, lk-92a95cf9-b547-4644-a79b-cd465c07e596, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Aanpassing op 1 januari 2027 van de loonbedragen bepaald bij de wet van 3 juli 1978
Gepubliceerd op
01 december 2026
in
Theme
Arbeidsovereenkomsten
Vanaf 1 januari 2027 worden de loonbedragen bepaald bij de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten aangepast aan het algemene indexcijfer van de conventionele lonen voor bedienden (B.S. 30/11/2026).
De nieuwe bedragen op 01/01/2027 zullen zijn:
45.692 euro,
91.384 euro.
Deze bedragen van jaarlijkse verloning van de werknemers bepalen:
de wettelijkheid van het niet-concurrentiebeding van arbeiders en bedienden;
de wettelijkheid van het arbitragebeding van bedienden;
de modaliteiten inzake toepassing van het scholingsbeding.
Het maandelijks loonbedrag, dat als drempel dient in het kader van de extra toeslag bij tijdelijke werkloosheid buiten het geval van overmacht (artikel 29 WAO), wordt op 01/01/2027 op 4.404 EUR gebracht.
Het bedrag van het eenmalig forfaitair budget met het oog op het volgen en bekostigen van inzetbaarheid bevorderende maatregelen (artikel 39ter, § 1 WAO), wordt op 01/01/2027 op 1.892 EUR gebracht.
```

### fod-waso-employment-contracts-amounts-2027-01-01 p-6bd786f05c48a80be7fbe324 (context by lk-33499f3f-cf77-478a-965e-f6251b246055, lk-504ab0db-b3cd-4992-a3ab-babb82100402, lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1, lk-82b067c1-a315-410e-8251-29fd9f09288d, lk-92a95cf9-b547-4644-a79b-cd465c07e596, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Nieuwsbrief
Schrijf u in voor onze nieuwsbrief!
E-mail
GDPR
Ik bevestig hierbij dat de informatie die in dit formulier is ingevuld, kan worden gebruikt voor het versturen van de nieuwsbrief (zie onze privacyverklaring)
Laat dit veld leeg
Home
Nieuws
```

### employment-contracts-act-1978-recopy-2026-12 p-045c7c94a290f9f00d18b0c7 (context by lk-33499f3f-cf77-478a-965e-f6251b246055, lk-504ab0db-b3cd-4992-a3ab-babb82100402, lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1, lk-92a95cf9-b547-4644-a79b-cd465c07e596, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Art. 130ter. <W 1985-07-17/41, art. 19, 010> De studenten beoogd in deze titel behouden ten aanzien van de verschillende regelingen inzake sociale zekerheid, hun hoedanigheid van personen ten laste.
TITEL VIII. _ (oude TITEL VII) SLOTBEPALINGEN. <W 1996-12-06/30, art. 3, 039; Inwerkingtreding : 1997-03-01>
```

### employment-contracts-act-1978-recopy-2026-12 p-3efe4ea3dd606134099805c9 (cited by lk-33499f3f-cf77-478a-965e-f6251b246055, lk-504ab0db-b3cd-4992-a3ab-babb82100402, lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1, lk-92a95cf9-b547-4644-a79b-cd465c07e596, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Art. 131.Voor de toepassing van [1 de artikelen 65, [2 69, 86 en 104]2 ]1 worden de commissielonen en veranderlijke verdiensten berekend naar het loon van de twaalf voorafgaande maanden.
((Jaarlijks worden [1 de loonbedragen bepaald bij de artikelen 22bis, [3 29,]3 [2 65, 69, 86 en 104]2 ]1) [4 , evenals het budget bepaald door of krachtens artikel 39ter, § 1,]4 aangepast aan het indexcijfer van de conventionele lonen voor bedienden van het derde trimester overeenkomstig de volgende formule : het nieuwe bedrag is gelijk aan het basisbedrag vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer. Het resultaat wordt afgerond (op de euro). <KB 2001-11-28/30, art. 1, 049; Inwerkingtreding : 01-01-2002 en bevestigd door W 2002-06-26/47, art. 9, 053; Inwerkingtreding : 01-01-2002> <W 2006-12-27/32, art. 180, 064; Inwerkingtreding : 07-01-2007>
De nieuwe bedragen worden in het Belgisch Staatsblad bekendgemaakt. Zij treden in werking op 1 januari van het jaar dat volgt op dat van hun aanpassing.
Voor de toepassing van het tweede lid wordt begrepen onder :
1° het indexcijfer van de conventionele lonen voor bedienden : het indexcijfer zoals vastgesteld door [2 de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg]2 op basis van de berekening van het gemiddelde van de lonen, zoals vastgesteld bij collectieve arbeidsovereenkomst van de volwassen bedienden van de particuliere sector;
2° het basisbedrag : het bedrag dat op 1 januari 1985 van kracht is;
3° het nieuwe indexcijfer : het indexcijfer van het derde trimester van 1985 en van de volgende jaren;
4° het aanvangsindexcijfer : het indexcijfer van het derde trimester van 1984.) <W 1985-01-22/30, art. 64, 009>
----------
(1)<W 2011-04-12/05, art. 31, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2013-12-26/08, art. 24, 080; Inwerkingtreding : 01-01-2014>
(3)<W 2023-11-05/04, art. 22, 113; Inwerkingtreding : 01-01-2024>
(4)<W 2024-05-15/19, art. 140, 116; Inwerkingtreding : 01-04-2025>
```

### employment-contracts-act-1978-recopy-2026-12 p-f0f3a4fa988681b7b50f1bcc (context by lk-33499f3f-cf77-478a-965e-f6251b246055, lk-504ab0db-b3cd-4992-a3ab-babb82100402, lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1, lk-92a95cf9-b547-4644-a79b-cd465c07e596, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Art. 131bis. <Ingevoegd bij W 1992-06-26/30, art. 100, 028; Inwerkingtreding : 10-07-1992> Het orgaan dat met toepassing van deze wet werd geraadpleegd, deelt zijn advies mee binnen twee maanden nadat het verzoek is gedaan; zoniet, wordt er niet op gewacht.
```

### brugel-electricity-technical-regulation-2026-nl p-0b3f448c48805de03f0e45d5 (context by lk-37b06ff4-9670-4afe-a6dc-a6dd64046e00)

```text
§5. Als de distributienetbeheerder geen toegang krijgt tot de installaties van de distributienetgebruiker op
de vermelde datum van opschorting van de toegang als gevolg van de in §1 opgesomde situaties, neemt de
distributienetbeheerder de nodige maatregelen om de elektriciteitslevering te onderbreken.
```

### brussels-electricity-technical-regulation-coordinated-2026-04-01 p-bbf026c99493ccca4e4f592d (context by lk-37b06ff4-9670-4afe-a6dc-a6dd64046e00)

```text
§5. Si le gestionnaire du réseau de distribution n'obtient pas l’accès aux installations de l’utilisateur du réseau
de distribution à la date indiquée de suspension de l’accès résultant des situations reprises au §1er, le
gestionnaire du réseau de distribution prend les mesures nécessaires pour interrompre l’alimentation en
électricité.
```

### brussels-electricity-technical-regulation-coordinated-2026-04-01 p-cfe583f39da86aa4e6c7f8b8 (cited by lk-37b06ff4-9670-4afe-a6dc-a6dd64046e00)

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

### be-2001031386-faolex-fr p-d596c4e1dbabe902125797f6 (context by lk-37b06ff4-9670-4afe-a6dc-a6dd64046e00)

```text
Art. 32duosexies. [1 En cas de décision du gestionnaire de réseau refusant ou limitant la puissance délivrée
pour la recharge d'un véhicule électrique ou refusant ou limitant la puissance réinjectée lors de la décharge d'un
véhicule électrique en violation des conditions définies dans le règlement technique, le dommage causé par cette
décision à l'utilisateur du réseau de distribution fait l'objet d'une indemnisation par le gestionnaire de réseau, selon
les modalités fixées par le Gouvernement, après avis de Brugel.]1
----------
(1)<Inséré par ORD 2022-03-17/21, art. 98, 021; En vigueur : 30-04-2022>
Page 60 de 67 Copyright Moniteur belge 01-05-2025
Section 4. - [1 Indemnisation due par les fournisseurs et intermédiaires]1
----------
(1)<Inséré par ORD 2011-07-20/28, art. 60, 008; En vigueur : 20-08-2011>
```

### be-2001031386-faolex-fr p-068efaec622ee19fcca617e8 (cited by lk-37b06ff4-9670-4afe-a6dc-a6dd64046e00)

```text
Art. 32septies.[1 § 1er. - Toute coupure d'électricité réalisée à la demande du fournisseur en violation des
prescriptions de la présente ordonnance ou de ses arrêtés d'exécution, ou intervenant en suite d'une erreur de
gestion ou de facturation, ayant conduit à la mise en oeuvre de la procédure de défaut de paiement, commise
par le fournisseur, oblige celui-ci à payer au client final une indemnité forfaitaire journalière de 125 euros jusqu'à
la date de la demande de rétablissement de l'alimentation, notifiée de manière non contestable par le fournisseur
au gestionnaire de réseau.
Le gestionnaire de réseau rétablit l'alimentation dans les délais prévus par le règlement technique. A défaut, le
client peut recourir à l'application de l'article 32ter.
L'indemnité est plafonnée à 1.875 euros. Les frais de fermeture et de rétablissement de l'alimentation sont
également supportés par le fournisseur sans pouvoir être répercutés auprès du client final.
[2 § 1erbis. [3 ...]3]2
```

### be-2001031386-faolex-fr p-2f4fdc5f991a3dba59e2d861 (context by lk-37b06ff4-9670-4afe-a6dc-a6dd64046e00)

```text
§ 2. - De même, en dehors [3 du cas visé au paragraphe 1er]3, tout client final a droit à une indemnité forfaitaire
mensuelle de 100 euros à charge du fournisseur lorsque, celui-ci n'ayant pas correctement donné suite au
contrat conclu avec le client final, le contrat ne peut effectivement entrer en vigueur à la date convenue entre les
parties.
```

### brugel-electricity-technical-regulation-2026-nl p-6d5f3f923fa31ba63004cd85 (context by lk-37b06ff4-9670-4afe-a6dc-a6dd64046e00)

```text
distributienetbeheerder om de meest effectieve procedure voor de specifieke situatie te bepalen. De
verschillende mogelijke procedures worden bepaald in een akkoord dat uiterlijk op 1 januari 2026 wordt
bereikt. Dit akkoord wordt opgesteld in overleg tussen de distributienetbeheerder en de toegangshouders.
Het houdt met name rekening met de toegangsrechten van de distributienetbeheerder zoals voorzien in
```

### brugel-electricity-technical-regulation-2026-nl p-57c2e76f1ba76f534d1c3b7a (cited by lk-37b06ff4-9670-4afe-a6dc-a6dd64046e00)

```text
artikel 1.40 en met de maatregelen zoals voorzien in artikel 1.7, en identificeert de alternatieve maatregelen
voor de afsluiting op de meter. Deze akkoord is onderworpen aan de goedkeuring van BRUGEL.
27
De distributienetbeheerder bezorgt de toegangshouders elke maand de lijst van de punten die niet drie
maanden na de indiening van de aanvraag buiten dienst konden worden gesteld.
Wanneer de meter waarop de aanvraag betrekking heeft een slimme meter is, heeft de
distributienetbeheerder vanaf 1 januari 2026 een resultaatsverbintenis.
Als de aanvraag alleen betrekking heeft op het secundaire toegangspunt, wordt geen toegangspunt buiten
dienst gesteld. Alleen een administratieve sluiting van het contract dat is gekoppeld aan het secundaire
servicepunt wordt uitgevoerd op de einddatum van het contract die is opgegeven door de secundaire
toegangshouder. Het secundaire servicepunt wordt dan pseudoactief.
Tenzij anders bepaald, worden de kosten voor het buiten dienst stellen van een toegangspunt gedragen door
de toegangshouder, die ze, desgevallend, doorrekent aan de distributienetgebruiker.
Onderafdeling 3.1.3. Verzoeken voor de beëindiging van de toegang tot het net (residentiële klant)
```

### brugel-electricity-technical-regulation-2026-nl p-4147bcf434af1c9cd9622634 (context by lk-37b06ff4-9670-4afe-a6dc-a6dd64046e00)

```text
Art. 1.23. §1. De primaire of secundaire toegangshouder brengt de distributienetbeheerder ten
minste 30 kalenderdagen voor de gevraagde datum van de beëindiging van de toegang op de hoogte van de
beëindiging van het residentiële contract voor het primaire of secundaire servicepunt van een toegangspunt.
De primaire of secundaire toegangshouder informeert de distributienetgebruiker vooraf dat de procedure
voor contractbeëindiging werd opgestart met de distributienetbeheerder.
```

### brugel-electricity-technical-regulation-2026-nl p-72a017c01c58216be9f5afbe (context by lk-37b06ff4-9670-4afe-a6dc-a6dd64046e00)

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

### brugel-electricity-technical-regulation-2026-nl p-57f0b885ff4053f7d2683cef (cited by lk-37b06ff4-9670-4afe-a6dc-a6dd64046e00)

```text
49°) Werkdag: dag van de week, met uitzondering van zaterdagen, zondagen en wettelijke feestdagen;
50°) Meting: registratie door een meettoestel van een fysische waarde op een welbepaald moment;
51°) Indienststelling: het inschakelen van de elektriciteitslevering van de installaties van de
distributienetgebruiker door de distributienetbeheerder als onderdeel van het contract op het primaire
servicepunt;
52°) Buitengebruikstelling: afsluiting van de elektriciteitslevering aan de installaties van de
distributienetgebruiker door de distributienetbeheerder als onderdeel van het einde van het contract op het
primaire servicepunt;
53°) Sluiting van de meter: afsluiting van de elektriciteitslevering van de installaties van de
distributienetgebruiker door de distributienetbeheerder aan de meter of, bij gebrek aan toegang tot de
meter, op de openbare weg ;
54°) Ordonnantie: ordonnantie van 19 juli 2001 betreffende de organisatie van de elektriciteitsmarkt in
het Brussels Hoofdstedelijk Gewest;
55°) Actieve verliezen: dissipatie van actief vermogen in het distributienet zelf, veroorzaakt door het
gebruik van dit distributienet;
56°) Afschakelplan: plan waartoe tot een bevoegde overheid is besloten en dat een nadere omschrijving
bevat van de onderbrekingen, de verminderingen van leveringen en de prioriteiten die de
transmissienetbeheerder moet opleggen als het net in gevaar is;
9
57°) Toegangspunt: administratieve eenheid gekoppeld aan het aansluitingspunt waarop
```

### brugel-electricity-technical-regulation-2026-nl p-1f973514110a857a1329d872 (context by lk-37b06ff4-9670-4afe-a6dc-a6dd64046e00)

```text
netwerktoegang mogelijk is en waaraan servicepunten kunnen worden gekoppeld;
58°) Afnamepunt: de fysieke locatie en het spanningsniveau van het punt waar een belasting is
aangesloten om elektrische spanning af te nemen;
59°) Koppelpunt: tussen netbeheerders onderling overeengekomen fysisch punt waar de koppeling
tussen hun respectievelijke netten gemaakt wordt;
60°) Meetpunt: fysische plaats en spanningsniveau van het punt waar meetapparatuur met een punt van
het elektrisch systeem verbonden is;
61°) Afnamepunt: fysische plaats en spanningsniveau van het punt waar de aansluiting met het
distributienet is verbonden en waar het mogelijk is aan te sluiten en af te koppelen;
62°) Servicepunt: administratieve eenheid gekoppeld aan een toegangspunt waarlangs een dienst
beschikbaar wordt gesteld door de distributienetbeheerder. Het servicepunt wordt geïdentificeerd door de
EAN-GSRN-code van het toegangspunt in combinatie met het bijbehorende achtervoegsel;
63°) Injectiepunt: fysieke locatie en spanningsniveau van een punt waar vermogen kan worden
geïnjecteerd in het net;
64°) Afname: elektriciteitsstroom van het distributienet naar een installatie van de
distributienetgebruiker;
65°) Dienstverlener: marktspeler die behoort tot de groep van actoren die toegangsgerechtigden,
leveranciers van flexibiliteitsdiensten en enige contactpersonen voor elektriciteitsdelen omvat;
66°) Producent: elke natuurlijke of rechtspersoon die elektriciteit opwekt;
67°) Gebruiksprofiel: reeks gegevens waarvan elk verband houdt met een elementaire periode en die
```

### be-2001031386-faolex-fr p-69c1642a4251d592f43dc0fe (context by lk-37b06ff4-9670-4afe-a6dc-a6dd64046e00)

```text
§ 3. - Dans les trente jours calendrier de la date du courrier recommandé, de la télécopie ou du courrier
électronique visé au § 2, le gestionnaire de réseau auquel ce client final est raccordé verse l'indemnité sur le
compte bancaire du client final ou avise celui-ci, le cas échéant, du transfert de sa demande au tiers à l'origine de
l'interruption de fourniture et son maintien pendant plus de six heures consécutives.]1
----------
(1)<Inséré par ORD 2011-07-20/28, art. 60, 008; En vigueur : 20-08-2011>
(2)<ORD 2018-07-23/07, art. 44, 016; En vigueur : 30-09-2018>
Page 58 de 67 Copyright Moniteur belge 01-05-2025
Section 2. - [1 Indemnisation due suite à une erreur administrative ou un retard de raccordement]1
----------
(1)<Inséré par ORD 2011-07-20/28, art. 60, 008; En vigueur : 20-08-2011>
```

### be-2001031386-faolex-fr p-05f1d35fb9165f7d888ac498 (cited by lk-37b06ff4-9670-4afe-a6dc-a6dd64046e00)

```text
Art. 32ter.[1 § 1er. - Toute absence de fourniture d'électricité intervenant en violation des prescriptions de la
présente ordonnance ou de ses arrêtés d'exécution en suite d'une erreur administrative commise par le
gestionnaire de réseau oblige ce gestionnaire a payer au client final une indemnité forfaitaire journalière de 125
euros jusqu'au rétablissement de l'alimentation, avec un maximum de 1.875 euros. Les frais de fermeture et de
rétablissement de l'alimentation sont également supportés par le gestionnaire du réseau concerné, sans pouvoir
être répercutés auprès du client final.
```

### be-2001031386-faolex-fr p-917516c69b4aab551b9b642a (context by lk-37b06ff4-9670-4afe-a6dc-a6dd64046e00)

```text
§ 2. - Le client final adresse la demande d'indemnisation au gestionnaire de réseau auquel il est raccordé, par
courrier recommandé, télécopie ou courrier électronique, dans les [2 soixante]2 jours calendrier de la survenance
de l'absence de fourniture. Le client final y mentionne les données essentielles au traitement de sa demande.
Le gestionnaire de réseau indemnise le client dans les trente jours calendrier de la réception de la demande
d'indemnisation.
Si le gestionnaire de réseau estime que l'absence de fourniture résulte d'une erreur d'un fournisseur, il en
informe le client dans les trente jours calendrier de la réception de la demande d'indemnisation et, dans le même
délai, adresse directement la demande à ce fournisseur.
Le fournisseur est tenu de traiter la demande d'indemnisation et, le cas échéant, de verser celle-ci dans les
mêmes délais que ceux applicables au gestionnaire de réseau.]1
----------
(1)<Inséré par ORD 2011-07-20/28, art. 60, 008; En vigueur : 20-08-2011>
(2)<ORD 2018-07-23/07, art. 45, 016; En vigueur : 30-09-2018>
```

### employment-contracts-act-1978-recopy-2026-12 p-aeb3c573e83527c847507389 (context by lk-504ab0db-b3cd-4992-a3ab-babb82100402)

```text
Art. 103. Wanneer de overeenkomst wordt beëindigd om een aan de werkgever te wijten dringende reden en het bedrag van de in artikel 101 bedoelde uitwinningsvergoeding het werkelijk geleden nadeel niet volledig vergoedt, kan de handelsvertegenwoordiger, mits hij de omvang van het beweerde nadeel bewijst, boven de in artikel 101 bedoelde vergoeding schadeloosstelling verkrijgen ten belope van het verschil tussen het bedrag van het werkelijk geleden nadeel en het bedrag van die vergoeding.
```

### employment-contracts-act-1978-recopy-2026-12 p-6da5823ce31c279d4669a06a (cited by lk-504ab0db-b3cd-4992-a3ab-babb82100402)

```text
Art. 104.In de overeenkomsten waarin het jaarlijks loon ((16.100) EUR) niet te boven gaat, wordt het concurrentiebeding als onbestaande beschouwd. <KB 1984-12-14/33, art. 7, 008> <KB 2000-07-20/66, art. 1, 046; Inwerkingtreding : 01-01-2002>
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 25.277 EUR <VARIA 2001-10-30/30, art. M, 048; Inwerkingtreding : 01-01-2002>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 25.921 EUR <VARIA 2002-11-07/30, art. M, 055; Inwerkingtreding : 01-01-2003>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 26.418 EUR <VARIA 2003-11-28/30, art. M, 057; Inwerkingtreding : 01-01-2004>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 26.912 EUR <VARIA 2004-12-10/30, art. M, 059; Inwerkingtreding : 01-01-2005>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 27.597 EUR <VARIA 2005-12-02/30, art. M, 061; Inwerkingtreding : 01-01-2006>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 28.093 EUR <VARIA 2006-12-07/31, art. M, 063; Inwerkingtreding : 01-01-2007>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 28.580 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 29.729 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 30.327 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 30.535 EUR)<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 31.467 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 32.254 EUR <VARIA 2012-10-23/04, art. M; Inwerkingtreding : 01-01-2013>
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 32.886 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.203 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.221 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
In de overeenkomsten die in een jaarloon voorzien dat groter is dan dit bedrag, is de geldigheid van elk concurrentiebeding afhankelijk van de drievoudige voorwaarde dat het betrekking heeft op soortgelijke activiteiten, niet verder reikt dan twaalf maanden en beperkt is tot het gebied waarbinnen de handelsvertegenwoordiger zijn activiteit uitoefent.
Het concurrentiebeding heeft geen uitwerking wanneer hetzij [1 gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst]1, hetzij [1 na deze periode]1 aan de overeenkomst een einde wordt gemaakt door de werkgever zonder dringende reden of door de handelsvertegenwoordiger om een dringende reden.
Het concurrentiebeding moet op straffe van nietigheid schriftelijk worden gesteld.
----------
```

### employment-contracts-act-1978-recopy-2026-12 p-a4a182fe7e9778868bb7e345 (cited by lk-504ab0db-b3cd-4992-a3ab-babb82100402)

```text
(1)<W 2013-12-26/08, art. 20, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-591fcd4b5d88b148fb79e94b (context by lk-504ab0db-b3cd-4992-a3ab-babb82100402)

```text
Art. 105. Het concurrentiebeding schept ten gunste van de handelsvertegenwoordiger een vermoeden dat hij een cliënteel heeft aangebracht; de werkgever kan eventueel het tegenbewijs leveren.
```

### employment-contracts-act-1978-recopy-2026-12 p-07e5be8cd83386c34e57f5b4 (cited by lk-504ab0db-b3cd-4992-a3ab-babb82100402)

```text
Art. 106. De forfaitaire vergoeding waarin de overeenkomst voorziet in geval van schending van het concurrentiebeding, mag niet hoger zijn dan een som gelijk aan drie maanden loon.
De werkgever kan evenwel een hogere vergoeding eisen, mits hij het bestaan en de omvang van het nadeel bewijst.
```

### employment-contracts-act-1978-recopy-2026-12 p-a9fa76766ca65604a478e472 (context by lk-504ab0db-b3cd-4992-a3ab-babb82100402)

```text
Art. 107. Behoudens in geval van zware fout of van bedrog, kan een beding waardoor de handelsvertegenwoordiger aansprakelijk wordt gesteld voor het onvermogen van de klant, maar uitwerking hebben ten belope van een som gelijk aan het commissieloon dat verband houdt met onverhaalbare vorderingen ten laste van de klant.
Elk delcrederebeding moet geschreven zijn.
TITEL V. _ DE ARBEIDSOVEREENKOMST VOOR DIENSTBODEN.
HOOFDSTUK I. _ Algemene bepalingen.
```

### unified-status-act-2013-12-26 p-47141779587a13949be5ac3f (context by lk-504ab0db-b3cd-4992-a3ab-babb82100402, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Art. 111. De opzeggingen betekend vóór de inwerkingtreding van deze wet blijven al hun gevolgen behouden.
```

### unified-status-act-2013-12-26 p-410555a40393beaa1a6aa1c1 (cited by lk-504ab0db-b3cd-4992-a3ab-babb82100402, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Art. 112. De artikelen 13, 18 tot 20, 22 en 74 zijn van toepassing op de arbeidsovereenkomsten waarvan de uitvoering, zoals overeengekomen door de werkgever en de werknemer, aanvangt vanaf 1 januari 2014.
```

### unified-status-act-2013-12-26 p-03bcdd9e4ff062efd4da28e8 (context by lk-504ab0db-b3cd-4992-a3ab-babb82100402, lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Art. 113. De mogelijkheid van opzegging van een arbeidsovereenkomst voor een bepaalde tijd of voor een duidelijk omschreven werk, bepaald bij artikel 40, § 2, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, gewijzigd door artikel 15, is slechts van toepassing op dergelijke overeenkomsten gesloten vanaf 1 januari 2014.
```

### subcontracting-act-2024-05-15 p-1ae8874e7bd71226e0701f79 (context by lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1)

```text
Art. 138. Artikel 101/1, ingevoegd bij artikel 46 van deze wet, treedt in werking op de dag van de inwerkingtreding van de wet tot invoering van boek 1 van het Strafwetboek.
HOOFDSTUK 10. - Bevordering van de inzetbaarheid van de ontslagen werknemer bedoeld in artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten
```

### subcontracting-act-2024-05-15 p-cb1643e119db2f18ea0fb3c0 (cited by lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1)

```text
Art. 139. Artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, laatstelijk gewijzigd bij de wet van 3 oktober 2022, wordt vervangen als volgt:
"Art. 39ter. § 1. Wanneer een werknemer bij ontslag gegeven door de werkgever recht heeft op een opzeggingstermijn die, berekend overeenkomstig de bepalingen van deze wet, theoretisch minstens 30 weken bedraagt op het ogenblik van het door de werkgever gegeven ontslag, heeft hij recht op een eenmalig forfaitair budget van 1.800 euro met het oog op het volgen en bekostigen van inzetbaarheidsbevorderende maatregelen.
Onder inzetbaarheidsbevorderende maatregelen verstaat men elke maatregel, inzonderheid de opleiding en de begeleiding waaraan de werknemer deelneemt, die wordt verstrekt door een professionele dienstverlener en die bedoeld is om de werknemer in staat te stellen zelf binnen een zo kort mogelijke termijn een betrekking bij een nieuwe werkgever te vinden of een beroepsbezigheid als zelfstandige te ontplooien. Tot die maatregelen behoren met name doch niet uitsluitend: bijkomend outplacement bovenop het outplacement waarop de werknemer reeds recht heeft op grond van de bepalingen van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van de werknemers, een door de bevoegde overheden erkende opleiding of omscholing, loopbaancoaching of -begeleiding.
De Koning kan bij een besluit, vastgesteld na overleg in de Ministerraad, het bedrag van het in het eerste lid bedoelde budget verhogen of verlagen.
§ 2. Het in dit artikel bedoelde budget wordt gefinancierd door middel van de werkgeversbijdragen die verschuldigd zijn op het theoretische gedeelte van de opzeggingstermijn dat meer bedraagt dan twee derden van de opzeggingstermijn, met een minimum evenwel van 26 weken, of op de met dat gedeelte overeenstemmende opzeggingsvergoeding. De Rijksdienst voor Sociale Zekerheid houdt deze werkgeversbijdragen in en stort deze door naar de Rijksdienst voor Arbeidsvoorziening overeenkomstig artikel 38, § 3vicies bis van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.
In geval een opzeggingstermijn wordt toegepast, worden de werkgeversbijdragen die overeenstemmen met het theoretische gedeelte van de opzeggingstermijn dat meer bedraagt dan twee derden van de opzeggingstermijn, met een minimum evenwel van 26 weken, vanaf het begin van de lopende opzeggingstermijn ingehouden op het loon.
§ 3. De werknemer die het budget wil opnemen waarop hij overeenkomstig dit artikel recht heeft, dient daartoe een aanvraag in bij de Rijksdienst voor Arbeidsvoorziening overeenkomstig de door de Koning vastgestelde modaliteiten.
Wanneer de werknemer is ontslagen met toepassing van een opzeggingstermijn heeft hij vanaf het begin van de opzeggingstermijn het recht om, met behoud van loon, van het werk afwezig te zijn om de inzetbaarheidsverhogende maatregelen te volgen waarop hij overeenkomstig dit artikel recht heeft.
In afwijking van het tweede lid, heeft de werknemer die in toepassing van artikel 37/13 een transitietraject volgt, tijdens de duurtijd van dit transitietraject niet het recht om met behoud van loon van het werk afwezig te zijn om inzetbaarheidsbevorderende maatregelen te volgen.
Wanneer de werknemer is ontslagen met toepassing van een opzeggingsvergoeding, dient hij zich beschikbaar te houden om de inzetbaarheidsbevorderende maatregelen te volgen die hem worden voorgesteld. Deze verplichting voor de werknemer vervalt van zodra de werknemer een nieuwe arbeidsrelatie aangaat of een zelfstandige beroepsbezigheid ontplooit.
§ 4. De bepalingen van dit artikel zijn niet van toepassing op de werknemers die worden ontslagen in het kader van een herstructurering, bedoeld bij artikel 31 van de wet van 23 december 2005 betreffende het generatiepact.
§ 5. De bepalingen van dit artikel maken het voorwerp uit van een evaluatie door de Nationale Arbeidsraad en door het Beheerscomité van de Rijksdienst voor Arbeidsvoorziening binnen een termijn van twee jaar te rekenen vanaf de inwerkingtreding ervan.".
```

### subcontracting-act-2024-05-15 p-1deed6bd109dfc19ea25614a (cited by lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1)

```text
Art. 140. In artikel 131, tweede lid, van dezelfde wet, laatstelijk gewijzigd bij de wet van 5 november 2023, worden de woorden ", evenals het budget bepaald door of krachtens artikel 39ter, § 1," ingevoegd tussen de woorden "de loonbedragen bepaald bij de artikelen 22bis, 29, 65, 69, 86 en 104" en de woorden "aangepast aan het indexcijfer van de conventionele lonen".
```

### subcontracting-act-2024-05-15 p-281147da8d5991ef81f293d4 (cited by lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1)

```text
Art. 141. In artikel 7 van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, laatstelijk gewijzigd bij de wet van 7 oktober 2022, worden volgende wijzigingen aangebracht:
1° in § 1, derde lid, worden de bepalingen onder zh) ingevoegd, luidende:
"de terugbetaling verzekeren, onder de voorwaarden en modaliteiten bepaald door de Koning, van het bedrag van de effectief gemaakte kosten van de inzetbaarheidsbevorderende maatregelen, bedoeld in artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten tot een maximumbedrag dat overeenstemt met het eenmalig forfaitair budget zoals vermeld in § 1 van dat artikel.";
2° er wordt een § 1nonies ingevoegd, luidende:
" § 1nonies. Voor de toepassing van § 1, derde lid, zh), wordt onder inzetbaarheidsbevorderende maatregelen verstaan elke maatregel, inzonderheid de opleiding en de begeleiding waaraan de werknemer deelneemt, die wordt verstrekt door een professionele dienstverlener en die bedoeld is om de werknemer in staat te stellen zelf binnen een zo kort mogelijke termijn een betrekking bij een nieuwe werkgever te vinden of een beroepsbezigheid als zelfstandige te ontplooien. Tot die maatregelen behoren met name doch niet uitsluitend: bijkomend outplacement bovenop het outplacement waarop de werknemer reeds recht heeft op grond van de bepalingen van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van de werknemers, een door de bevoegde overheden erkende opleiding of omscholing, loopbaancoaching of -begeleiding.
Worden uitgesloten van het toepassingsgebied van de terugbetaling bedoeld in § 1, derde lid, zh):
1° kosten met betrekking tot maatregelen die werden gevolgd door werknemers die werden ontslagen in het kader van een herstructurering, bedoeld bij artikel 31 van de wet van 23 december 2005 betreffende het generatiepact;
2° kosten die ten laste worden genomen door een andere publieke instelling overeenkomstig een bepaling voorzien bij of krachtens een wet, decreet of ordonnantie;
3° de kosten met betrekking tot een procedure van outplacement bedoeld in artikel 6, § 1, IX, 12° van de besluitwet van 8 augustus 1980 tot hervorming der instellingen.
De terugbetaling bedoeld in § 1, derde lid, zh), wordt voor de toepassing van § § 11 en 13, tweede, derde en vierde lid, gelijkgesteld met een werkloosheidsregeling.
De Koning bepaalt de periode waarin de inzetbaarheidsbevorderende maatregelen moeten zijn gevolgd, de procedure volgens dewelke en de termijnen waarbinnen de terugbetaling wordt aangevraagd, berekend en toegekend. De Koning bepaalt in het bijzonder de nodige stukken opdat de aanvraag tot terugbetaling volledig zou zijn.
De Koning bepaalt de redenen op grond waarvan de Rijksdienst de terugbetaling kan weigeren en de wijze waarop deze beslissing wordt meegedeeld.
De Koning bepaalt de procedure die de Rijksdienst zal volgen om de terugvordering te bevelen van de onverschuldigd betaalde terugbetaling en de voorwaarden voor de terugvordering.".
```

### subcontracting-act-2024-05-15 p-ee8edb3763b03a3aeaf9a89a (context by lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1, lk-92a95cf9-b547-4644-a79b-cd465c07e596)

```text
Art. 142. In artikel 38 van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, wordt paragraaf 3vicies bis, ingevoegd bij de wet van 3 oktober 2022 houdende diverse arbeidsbepalingen, vervangen als volgt:
" § 3vicies bis. Uit de opbrengst van de werkgeversbijdragen ter financiering van de inzetbaarheidsbevorderende maatregelen bedoeld in artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, maakt de Rijksdienst voor Sociale Zekerheid aan de Rijksdienst voor Arbeidsvoorziening, overeenkomstig de modaliteiten bepaald door de Koning, het gedeelte over waarvan het bedrag overeenstemt met het product van:
1° het eenmalig forfaitair budget bedoeld in artikel 39ter, § 1, eerste lid, van de voormelde wet van 3 juli 1978; en
2° het aantal werknemers voor wie tijdens de door de Koning te bepalen periode de eerste keer werkgeversbijdragen ter financiering van de inzetbaarheidsbevorderende maatregelen in artikel 39ter van de voormelde wet van 3 juli 1978 bij de Rijksdienst voor Sociale Zekerheid werden aangegeven.
Het gedeelte van de werkgeversbijdragen ter financiering van de inzetbaarheidsbevorderende maatregelen bedoeld in artikel 39ter van voormelde wet van 3 juli 1978 dat overblijft na de in het eerste lid bedoelde storting aan de Rijksdienst voor Arbeidsvoorziening, wordt in voorkomend geval door de Rijksdienst voor Sociale Zekerheid, overgemaakt aan de RSZ-Globaal Beheer bedoeld in artikel 5, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de sociale zekerheid van de werknemers, overeenkomstig de modaliteiten bepaald door de Koning.
Het gedeelte van het aan de Rijksdienst voor Arbeidsvoorziening gestorte bedrag dat niet voor zijn wettelijk doel wordt aangewend, wordt door de Rijksdienst voor Arbeidsvoorziening overgemaakt aan de RSZ-Globaal Beheer bedoeld in artikel 5, 2°, van de voormelde wet van 27 juni 1969, overeenkomstig de modaliteiten bepaald door de Koning.
De Rijksdienst voor Sociale Zekerheid deelt bij iedere storting aan de Rijksdienst voor Arbeidsvoorziening de volgende persoonsgegevens mee van iedere beëindigde arbeidsovereenkomst waarop de storting betrekking heeft:
1° het ondernemingsnummer van de werkgever;
2° het identificatienummer bedoeld in artikel 8, § 1, 1° of 2°, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid van de werknemer;
3° de naam en voornaam van de werknemer.
```

### employment-contracts-act-1978-recopy-2026-12 p-f10374f34bbefefe08db081d (context by lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1, lk-92a95cf9-b547-4644-a79b-cd465c07e596)

```text
Art. 39bis. <W 1985-01-22/30, art. 60, 009> § 1. De werkgever kan de bij artikel 39, § 1, bedoelde opzeggingsvergoeding in maandtermijnen betalen, wanneer het ontslag wordt gegeven door een onderneming in moeilijkheden of die uitzonderlijk ongunstige economische omstandigheden kent.
De Koning bepaalt bij in Ministerraad overlegd besluit, na advies van de Nationale Arbeidsraad, wat moet worden verstaan onder onderneming in moeilijkheden of die uitzonderlijk ongunstige economische omstandigheden kent.
§ 2. De opzeggingsvergoeding die in maandtermijnen wordt betaald, is gebonden aan de evolutie van het indexcijfer van de consumptieprijzen volgens dezelfde modaliteiten als die welke van toepassing waren op het loon van de werknemer wiens overeenkomst een einde heeft genomen.
```

### employment-contracts-act-1978-recopy-2026-12 p-f15a9a60a7cea4e37ef7aab0 (cited by lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1, lk-92a95cf9-b547-4644-a79b-cd465c07e596)

```text
Art. 39ter.[1 § 1. Wanneer een werknemer bij ontslag gegeven door de werkgever recht heeft op een opzeggingstermijn die, berekend overeenkomstig de bepalingen van deze wet, theoretisch minstens 30 weken bedraagt op het ogenblik van het door de werkgever gegeven ontslag, heeft hij recht op een eenmalig forfaitair budget van 1.800 euro met het oog op het volgen en bekostigen van inzetbaarheidsbevorderende maatregelen.
Onder inzetbaarheidsbevorderende maatregelen verstaat men elke maatregel, inzonderheid de opleiding en de begeleiding waaraan de werknemer deelneemt, die wordt verstrekt door een professionele dienstverlener en die bedoeld is om de werknemer in staat te stellen zelf binnen een zo kort mogelijke termijn een betrekking bij een nieuwe werkgever te vinden of een beroepsbezigheid als zelfstandige te ontplooien. Tot die maatregelen behoren met name doch niet uitsluitend: bijkomend outplacement bovenop het outplacement waarop de werknemer reeds recht heeft op grond van de bepalingen van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van de werknemers, een door de bevoegde overheden erkende opleiding of omscholing, loopbaancoaching of -begeleiding.
De Koning kan bij een besluit, vastgesteld na overleg in de Ministerraad, het bedrag van het in het eerste lid bedoelde budget verhogen of verlagen.
§ 2. Het in dit artikel bedoelde budget wordt gefinancierd door middel van de werkgeversbijdragen die verschuldigd zijn op het theoretische gedeelte van de opzeggingstermijn dat meer bedraagt dan twee derden van de opzeggingstermijn, met een minimum evenwel van 26 weken, of op de met dat gedeelte overeenstemmende opzeggingsvergoeding. De Rijksdienst voor Sociale Zekerheid houdt deze werkgeversbijdragen in en stort deze door naar de Rijksdienst voor Arbeidsvoorziening overeenkomstig artikel 38, § 3vicies bis van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.
In geval een opzeggingstermijn wordt toegepast, worden de werkgeversbijdragen die overeenstemmen met het theoretische gedeelte van de opzeggingstermijn dat meer bedraagt dan twee derden van de opzeggingstermijn, met een minimum evenwel van 26 weken, vanaf het begin van de lopende opzeggingstermijn ingehouden [2 ...]2.
§ 3. De werknemer die het budget wil opnemen waarop hij overeenkomstig dit artikel recht heeft, dient daartoe een aanvraag in bij de Rijksdienst voor Arbeidsvoorziening overeenkomstig de door de Koning vastgestelde modaliteiten.
Wanneer de werknemer is ontslagen met toepassing van een opzeggingstermijn heeft hij vanaf het begin van de opzeggingstermijn het recht om, met behoud van loon, van het werk afwezig te zijn om de inzetbaarheidsverhogende maatregelen te volgen waarop hij overeenkomstig dit artikel recht heeft.
In afwijking van het tweede lid, heeft de werknemer die in toepassing van artikel 37/13 een transitietraject volgt, tijdens de duurtijd van dit transitietraject niet het recht om met behoud van loon van het werk afwezig te zijn om inzetbaarheidsbevorderende maatregelen te volgen.
Wanneer de werknemer is ontslagen met toepassing van een opzeggingsvergoeding, dient hij zich beschikbaar te houden om de inzetbaarheidsbevorderende maatregelen te volgen die hem worden voorgesteld. Deze verplichting voor de werknemer vervalt van zodra de werknemer een nieuwe arbeidsrelatie aangaat of een zelfstandige beroepsbezigheid ontplooit.
§ 4. De bepalingen van dit artikel zijn niet van toepassing op de werknemers die worden ontslagen in het kader van een herstructurering, bedoeld bij artikel 31 van de wet van 23 december 2005 betreffende het generatiepact.
§ 5. De bepalingen van dit artikel maken het voorwerp uit van een evaluatie door de Nationale Arbeidsraad en door het Beheerscomité van de Rijksdienst voor Arbeidsvoorziening [2 voor 1 juni 2026]2.]1
----------
(1)<W 2024-05-15/19, art. 139, 116; Inwerkingtreding : 01-04-2025>
(2)<W 2026-05-18/10, art. 10, 119; Inwerkingtreding : 11-06-2026>
```

### employment-contracts-act-1978-recopy-2026-12 p-e0939b533a03a3e41ab1caf9 (context by lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1, lk-92a95cf9-b547-4644-a79b-cd465c07e596)

```text
Art. 40.[1 § 1. Is de overeenkomst voor een bepaalde tijd of voor een duidelijk omschreven werk aangegaan, dan is de partij die de overeenkomst beëindigt zonder dringende reden vóór het verstrijken van de termijn gehouden de andere partij een vergoeding te betalen, die gelijk is aan het bedrag van het loon dat verschuldigd is tot het bereiken van die termijn, zonder echter het dubbel te mogen overtreffen van het loon dat overeenstemt met de duur van de opzeggingstermijn die in acht had moeten worden genomen indien de overeenkomst zonder tijdsbepaling was gesloten.
§ 2. In afwijking van paragraaf 1, kan elke partij de overeenkomst die voor een bepaalde tijd of voor een duidelijk omschreven werk is aangegaan vóór het verstrijken van de termijn zonder dringende reden beëindigen tijdens de eerste helft van de overeengekomen duurtijd en zonder dat de periode waarin opzegging mogelijk is zes maanden kan overschrijden, mits naleving van de opzeggingstermijnen bepaald in artikel 37/2.
De bepalingen van artikel 37, § 1, gelden voor de in het eerste lid bedoelde opzeggingstermijnen.
De opzeggingstermijnen bedoeld in het eerste lid nemen een aanvang overeenkomstig artikel 37/1.
De partij die de overeenkomst bedoeld in het eerste lid, vóór het verstrijken van de termijn, tijdens de eerste helft van de overeengekomen duurtijd van de overeenkomst en zonder dat de periode van zes maanden is overschreden, beëindigt zonder dringende reden en zonder inachtneming van de opzeggingstermijn vastgesteld in het eerste lid, is gehouden de andere partij een vergoeding te betalen die gelijk is aan het loon dat overeenstemt met hetzij de duur van de opzeggingstermijn bepaald in het eerste lid, hetzij het resterende gedeelte van die termijn.
§ 3. Wanneer de partijen verscheidene opeenvolgende arbeidsovereenkomsten voor een bepaalde tijd of voor een duidelijk omschreven werk hebben gesloten waarvan de opeenvolging gerechtvaardigd is overeenkomstig artikel 10 of 10bis, kan de mogelijkheid van opzegging bepaald bij paragraaf 2 slechts worden toegepast op de eerste overeenkomst die de partijen hebben gesloten.
§ 4. De opzeggingsvergoeding die verschuldigd is met toepassing van dit artikel, wordt berekend overeenkomstig artikel 39.
§ 5. Onverminderd het bepaalde in paragrafen 1 en 2, betaalt de werkgever die het bepaalde in artikel 40 van de arbeidswet van 16 maart 1971 niet in acht neemt, de in het derde lid van voormeld artikel 40 voorziene vergoeding.]1
----------
(1)<W 2013-12-26/08, art. 15, 080; Inwerkingtreding : 01-01-2014>
```

### unified-status-act-2013-12-26 p-8625fb7fc8534d711469c8a2 (context by lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1)

```text
Art. 91. In artikel 17 van dezelfde wet worden de woorden "deze wet" vervangen door de woorden "deze afdeling".
Afdeling 4. - Bevorderen van de inzetbaarheid
```

### unified-status-act-2013-12-26 p-feaec25a417a101fad006eb9 (cited by lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1)

```text
Art. 92. In de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten wordt een artikel 39ter ingevoegd, luidende :
"Art. 39ter. Per bedrijfstak dient tegen uiterlijk 1 januari 2019 in het paritair comité of paritair subcomité een collectieve arbeidsovereenkomst, erin te voorzien dat een werknemer wiens arbeidsovereenkomst door de werkgever wordt beëindigd door middel van een opzeggingstermijn, berekend overeenkomstig de bepalingen van deze wet, van minstens 30 weken, of een vergoeding die gelijk is aan het lopend loon dat overeenstemt hetzij met de duur van een opzeggingstermijn van minstens 30 weken, hetzij met het resterende gedeelte van die termijn, recht heeft op een ontslagpakket bestaande uit een te presteren opzeggingstermijn of een opzeggingsvergoeding, overeenstemmende met de opzeggingstermijn die twee derden van het ontslagpakket beloopt en, voor het resterende derde, maatregelen die de inzetbaarheid van de werknemer op de arbeidsmarkt verhogen.
De regeling kan in geen geval tot gevolg hebben dat de opzeggingstermijn, of vergoeding die gelijk is aan het lopend loon dat overeenstemt met de duur van de opzeggingstermijn, lager wordt dan 26 weken.
De outplacementbegeleiding zoals bedoeld in afdeling 1 van hoofdstuk V van de wet van 5 september 2001 tot de verbetering van de werkgelegenheidsgraad van de werknemers, vormt, wanneer van toepassing, een onderdeel van de één derde inzetbaarheidsverhogende maatregelen.
Tussen 1 januari 2019 en 30 juni 2019 zal de Nationale Arbeidsraad de regelingen per bedrijfstak inventariseren en evalueren.".
Afdeling 5. - Wijziging van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers
```

### unified-status-act-2013-12-26 p-b11c385528a7dd98e713336d (context by lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1)

```text
Art. 93. Artikel 38 van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers wordt aangevuld met een paragraaf 3quaterdecies, luidende :
" § 3quaterdecies. Wanneer na 1 januari 2019 een werknemer die is ontslagen en die voldoet aan de voorwaarden om recht te hebben op een ontslagpakket dat inzetbaarheidsverhogende maatregelen omvat zoals bedoeld in artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, het hele ontslagpakket als opzeggingstermijn presteert of een opzeggingsvergoeding krijgt uitbetaald voor het geheel van die opzeggingstermijn of het nog te lopen deel na onmiddellijke beëindiging tijdens de duurtijd van de opzeggingstermijn, is op het loon betaald tijdens het deel van de opzeggingstermijn dat één derde van het ontslagpakket vertegenwoordigt en dat alleszins 26 weken overschrijdt of op het corresponderende deel van de vervangende opzeggingsvergoeding een bijzondere bijdrage verschuldigd van 1 % ten laste van de werknemer en 3 % ten laste van de werkgever.
Deze bijzondere bijdrage wordt geïnd door de bevoegde inningsinstelling.
Deze bijzondere bijdrage wordt gelijkgesteld met een socialezekerheidsbijdrage, inzonderheid wat betreft de aangiften met verantwoording van de bijdragen, de betalingstermijnen, de toepassing van de burgerlijke sancties en de strafbepalingen, het toezicht, de aanwijzing van de rechter bevoegd in geval van betwisting, de verjaring inzake rechtsvorderingen, het voorrecht en de mededeling van het bedrag van de schuldvordering van de instelling belast met de inning en de invordering van de bijdragen.
De opbrengst van de bijdrage wordt door de inningsinstelling gestort aan de RSZ-globaal beheer, bedoeld in artikel 5, eerste lid, 2°, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.".
Afdeling 6. - Aanvullende vergoedingen bij eenzijdige beëindiging van de arbeidsovereenkomst door de werkgever
```

### labour-act-2026-05-18 p-1716dd217ba265e7c67b0859 (context by lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1)

```text
Art. 9. Bij besluit vastgesteld na overleg in de Ministerraad kan de Koning de bij artikel 8 gewijzigde bepaling opheffen, aanvullen, wijzigen of vervangen.
Afdeling 3. - Bevordering van de inzetbaarheid van de ontslagen werknemer bedoeld in artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten
```

### labour-act-2026-05-18 p-f8b8c21d2b3ecefc6036adf2 (cited by lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1)

```text
Art. 10. In artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013 en vervangen bij de wet van 15 mei 2024, worden de volgende wijzigingen aangebracht:
1° in paragraaf 2, tweede lid, worden de woorden "op het loon" opgeheven;
2° in paragraaf 2, tweede lid, wordt in de Franse tekst het woord "déduites" vervangen door het woord "retenues";
3° in paragraaf 5 worden de woorden "binnen een termijn van twee jaar te rekenen vanaf de inwerkingtreding ervan" vervangen door de woorden "voor 1 juni 2026".
Afdeling 4. - Nachtarbeid
Onderafdeling 1. - Wijzigingen van de Arbeidswet van 16 maart 1971
```

### labour-act-2026-05-18 p-133366f3c17fbe7a268d210a (context by lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1)

```text
Art. 11. In hoofdstuk III, afdeling 4, van de arbeidswet van 16 maart 1971, wordt het opschrift van onderafdeling 1, ingevoegd bij de wet van 17 februari 1997, vervangen als volgt:
"Onderafdeling 1. Definitie van nachtarbeid".
```

### labour-act-2026-05-18 p-30d26be42ffcabbbb390ff23 (context by lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1)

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
Dossiernummer : 2026051810
Naar boven
Naar boven
```

### labour-act-2026-05-18 p-8a0f7a3ef613eb49b427f769 (cited by lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1)

```text
Titel
2026201467
18 MEI 2026. - Wet houdende diverse arbeidsbepalingen
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 1 juni 2026
Nummer: 2026201467
bladzijde: 29770
Dossiernummer: 2026-05-18/10
Inwerkingtreding : 11 juni 2026
Deze tekst heeft de volgende teksten gewijzigd:
1960040602 1960053001 1965040816 1971031602 1987012264 1987012597 1992012943 1998012225 2007012809 2022206360 1978070303 2001012803 2002022559
```

### labour-act-2026-05-18 p-7ae0356ddb5dfc79a6e21ecd (context by lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1)

```text
Inhoudstafel
HOOFDSTUK 1. - Inleidende bepaling
```

### subcontracting-act-2024-05-15 p-576f7660a80cc9ea97f6c8cf (cited by lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1, lk-92a95cf9-b547-4644-a79b-cd465c07e596)

```text
Art. 143. Dit hoofdstuk treedt in werking op de door de Koning te bepalen datum en uiterlijk op 1 april 2025, en is van toepassing op de ontslagen die zich voordoen vanaf die datum.
HOOFDSTUK 11. - Organisatie van de aannemingsketen en de hoofdelijke aansprakelijkheid voor loonschulden
Afdeling 1. - Inleidende bepaling
```

### subcontracting-act-2024-05-15 p-36af735a326828024168b48d (context by lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1, lk-92a95cf9-b547-4644-a79b-cd465c07e596)

```text
Art. 144. Dit hoofdstuk voorziet in de gedeeltelijke omzetting van richtlijn 2014/67/EU van het Europees Parlement en de Raad van 15 mei 2014 inzake de handhaving van richtlijn 96/71/EG betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten en tot wijziging van verordening (EU) nr. 1024/2012 betreffende de administratieve samenwerking via het informatiesysteem interne markt ("de IMI-verordening").
Afdeling 2. - Definities en finaliteit
```

### rva-temporary-unemployment-wage-ceiling-t66 p-77a5d4c15cc277916d26ea88 (context by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
A combien s’élève votre allocation ?
A partir du 01.01.2024, vous percevez :
pour toutes les formes de chômage temporaire (excepté le chômage temporaire pour force majeure), 60 % de votre rémunération (éventuellement plafonnée);
en cas de chômage temporaire pour force majeure, 65 % de votre rémunération (éventuellement plafonnée).
Ces montants sont octroyés quelle que soit votre situation familiale.
Contrairement aux allocations qui sont payées en cas de chômage complet, les allocations en cas de chômage temporaire ne diminuent pas.
Si vous êtes travailleur à temps partiel avec maintien des droits et avec allocation de garantie de revenus, il est tenu compte de l’allocation de référence sur base de laquelle l’allocation de garantie de revenus est calculée.
```

### rva-temporary-unemployment-wage-ceiling-t66 p-0a11205bdfa64dbc42859f72 (cited by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Avez-vous droit à un supplément en plus de vos allocations ?
La loi prévoit deux types de suppléments :
Un supplément prévu par l’article 51, §8 de la loi du 3 juillet 1978 relative aux contrats de travail pour les ouvriers;
Un supplément prévu par l’article 77/4, §7 de la loi du 3 juillet 1978 relative aux contrats de travail pour les employés.
Si vous êtes un ouvrier et vous êtes mis en chômage temporaire pour accident technique, intempéries ou manque de travail pour raisons économiques, vous avez droit à un supplément en plus de vos allocations de chômage pour chaque jour de chômage temporaire.
​Le montant minimal du supplément s'élève à 2 € par jour de chômage.
Si vous êtes un employé et vous êtes mis en chômage temporaire pour raisons économiques, vous avez droit à un supplément en plus de vos allocations de chômage pour chaque jour de chômage temporaire.
Le montant du supplément est fixé dans la CCT ou dans le plan d’entreprise qui prévoit l’introduction d’un régime de chômage temporaire pour cause de manque de travail pour raisons économiques pour les employés.
Le montant minimal du supplément s'élève à 5 € par jour de chômage.
La Commission des plans d’entreprise peut autoriser une dérogation au montant minimum de 5 €, mais celui-ci ne peut pas être inférieur à 2 € par jour.
Votre employeur doit payer ce supplément, sauf si une CCT rendue obligatoire indique que le paiement est à charge d’un fonds de sécurité d’existence.
En outre, l’article 29 de la loi du 3 juillet 1978 relative aux contrats de travail prévoit que vous avez (*)droit à une indemnité supplémentaire de 5 € (montant de base non indexé) pour chaque jour couvert par une allocation de chômage temporaire (en plus du supplément légal prévu à l’article 51, §8 et à l’article 77/4, §4 de la loi relative aux contrats de travail).
Ce supplément compense le fait que le montant de vos allocations de chômage temporaire (à l’exception du chômage temporaire pour force majeure) s’élève à 60 % de la rémunération journalière moyenne à partir du 1er janvier 2024.
Le montant de base de 5 € est lié à l'indice-pivot en vigueur au 1er janvier 2024.
Vous avez droit à ce supplément pour tous les types de chômage temporaire, à l’exception du chômage temporaire pour force majeure.
Si votre salaire mensuel brut n’est pas supérieur à 4.000 € (montant de base non indexé), vous avez droit à ce supplément à partir du premier jour de chômage pour chaque jour couvert par une allocation de chômage temporaire ;
Si votre salaire mensuel brut est supérieur à 4.000 € (montant de base non indexé), vous avez droit à ce supplément à partir du 27e jour de chômage temporaire dans la même année calendrier et auprès du même employeur.
​Pour le comptage des jours de chômage temporaire, l’on ne tient pas compte des jours de chômage temporaire pour force majeure.
Votre employeur doit payer ce supplément, sauf si une CCT rendue obligatoire indique que le paiement est à charge du Fonds de sécurité d’existence.
(*) Exception : Votre employeur ne doit pas payer ce supplément si une CCT garantit un pourcentage du salaire en cas de chômage temporaire qui vous permet de recevoir un supplément au moins égal à l’indemnité supplémentaire.
```

### rva-temporary-unemployment-wage-ceiling-t66 p-21128e7e785526e33b96000b (context by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Pour plus d’informations concernant les montants indexés, consultez le site web du SPF ETCs.
```

### employment-contracts-act-1978 p-082e6dc951e2d2aeb52b2e28 (context by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Art. 28. De uitvoering van de overeenkomst wordt geschorst :
1� de dagen waarop de onderneming wegens jaarlijkse vakantie is gesloten alsook de dagen waarop de werknemer buiten die periode jaarlijkse vakantie neemt;
2� (tijdens de periodes van verlof en arbeidsonderbreking bedoeld in de artikelen 39 en 42 tot 43bis, van de arbeidswet van 16 maart 1971.) <W 1995-04-03/44, art. 11, 035; Inwerkingtreding : onbepaald >
(2�bis. tijdens de duur van de afwezigheid bedoeld in artikel 39bis van de arbeidswet van 16 maart 1971.) <W 1995-04-03/44, art. 11, 035; Inwerkingtreding : 10-05-1995>
3� (gedurende de tijd dat de werknemer als raadsheer of rechter in sociale zaken moet zetelen in de arbeidshoven en -rechtbanken;) <W 1985-07-17/41, art. 4, 010>
4� gedurende de tijd dat de werknemer op het werk afwezig is bij toepassing van :
a) de wet van 1 juli 1963 houdende toekenning van een vergoeding voor sociale promotie;
b) (de afdeling 6 van hoofdstuk IV van de herstelwet van 22 januari 1985 houdende sociale bepalingen;) <W 1985-01-22/30, art. 139, � 1, 009>
c) de wet van 19 juli 1976 tot instelling van een verlof voor de uitoefening van een politiek mandaat.
(5� gedurende de tijd dat de werknemer afwezig is wegens maatregelen van voorlopige vrijheidsberoving waarvan hij het voorwerp is.) <W 1983-11-29/31, art. 1, 006>
```

### employment-contracts-act-1978 p-eca1716041c4fb19970a9bd4 (cited by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Art. 29.[1 In alle gevallen waarin de uitvoering van de arbeidsovereenkomst wordt geschorst en de werknemer recht heeft op uitkeringen wegens tijdelijke werkloosheid, met uitzondering van de schorsing van de uitvoering van de arbeidsovereenkomst wegens overmacht, heeft de werknemer waarvan het maandloon niet hoger is dan 4.000 euro, voor iedere dag die wordt gedekt door een tijdelijke werkloosheidsuitkering, recht op een toeslag van 5 euro, dit onverminderd de wettelijke of conventionele supplementen bedoeld in artikel 51, � 8, en artikel 77/4, � 7. De werknemer waarvan het maandloon hoger is dan 4.000 euro heeft recht op die toeslag van zodra hij in hetzelfde jaar bij dezelfde werkgever meer dan 26 dagen tijdelijke werkloosheid telt, [2 en dit voor elke dag gedekt door een tijdelijke werkloosheidsuitkering vanaf de 27e dag]2, de dagen tijdelijke werkloosheid wegens overmacht buiten beschouwing gelaten.
Het bedrag van de in het eerste lid bedoelde toeslag is gekoppeld aan de spilindex geldend op 1 januari 2024 en wordt verhoogd of verminderd overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de openbare schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld.
De werkgever is ertoe gehouden deze toeslag te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid.
[3 De werkgever is er niet toe gehouden deze toeslag te betalen indien de werknemer de toepassing geniet van een collectieve arbeidsovereenkomst die hem, in geval van tijdelijke werkloosheid, de betaling van een percentage van zijn loon waarborgt en alleen voor zover dit percentage de werknemer een bedrag waarborgt dat ten minste gelijkwaardig is aan datgene waarop hij krachtens het eerste lid recht zou hebben.]3]1
----------
(1)<W 2023-11-05/04, art. 21, 113; Inwerkingtreding : 01-01-2024>
(2)<W 2023-12-22/06, art. 100, 112; Inwerkingtreding : 01-01-2024>
(3)<W 2023-12-22/06, art. 101, 112; Inwerkingtreding : 01-01-2024>
```

### employment-contracts-act-1978 p-2b10fc13a6f64d1d363ca44e (context by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Art. 30.(� 1.) De werknemer heeft het recht om van het werk afwezig te zijn, met behoud van zijn normaal loon, ter gelegenheid van familiegebeurtenissen, voor de vervulling van staatsburgerlijke verplichtingen of van burgerlijke opdrachten en in geval van (verschijning voor het gerecht). <W 1985-07-18/33, art. 6, 011> <W 2001-08-10/59, art. 27, 047; Inwerkingtreding : 01-07-2002>
Om gerechtigd te zijn op het loon moet de werknemer de werkgever vooraf verwittigen; indien dit hem niet mogelijk is, moet hij de werkgever zo spoedig mogelijk verwittigen; hij moet het verlof gebruiken voor het doel waarvoor het is toegestaan.
Onverminderd gunstiger bepalingen van individuele of collectieve arbeidsovereenkomsten, bepaalt de Koning, na advies van de Nationale Arbeidsraad welke familiegebeurtenissen, staatsburgerlijke verplichtingen en burgerlijke opdrachten alsmede welke verschijningen voor het gerecht in aanmerking komen voor de toepassing van het eerste lid. Onder dezelfde voorwaarden stelt de Koning voor alle werknemers het aantal dagen vast gedurende welke de werknemer van het werk mag wegblijven met behoud van loon. Daarenboven kan Hij de vereisten inzake de regelmatige aanwezigheid vaststellen.
[� 2. [4 De werknemer heeft het recht om van het werk afwezig te zijn, ter gelegenheid van de geboorte van een kind waarvan de afstamming langs zijn zijde vaststaat, gedurende vijftien dagen, door hem te kiezen binnen vier maanden te rekenen vanaf de dag van de bevalling.
Het recht op vijftien dagen geboorteverlof, zoals bedoeld in het eerste lid, wordt opgetrokken tot twintig dagen voor de geboortes die plaatsvinden vanaf 1 januari 2023.]4
[1 Bij ontstentenis van een werknemer bedoeld in het [3 eerste lid]3, komt datzelfde recht toe aan de werknemer die op het ogenblik van geboorte :
1� [4 ...]4
2� wettelijk samenwoont met diegene ten aanzien van wie de afstamming vaststaat en bij wie het kind zijn hoofdverblijfplaats heeft, en niet is verbonden door een band van bloedverwantschap die leidt tot een huwelijksverbod waarvoor de Koning geen ontheffing kan verlenen;
3� sedert een onafgebroken periode van drie jaar voorafgaand aan de geboorte op permanente en affectieve wijze samenwoont met diegene ten aanzien van wie de afstamming vaststaat en bij wie het kind zijn hoofdverblijfplaats heeft, en niet is verbonden door een band van bloedverwantschap die leidt tot een huwelijksverbod waarvoor de Koning geen ontheffing kan verlenen. Het bewijs van samenwoning en hoofdverblijf wordt geleverd aan de hand van een uittreksel uit het bevolkingsregister. [4 De voorwaarde onder 2� en 3� inzake de hoofdverblijfplaats van het kind is niet van toepassing wanneer het kind levenloos wordt geboren.]4
Slechts ��n werknemer heeft het recht op [4 geboorteverlof]4, zoals bedoeld in het vorige lid, ter gelegenheid van de geboorte van eenzelfde kind. De werknemers, die recht op [4 geboorteverlof]4 openen door het [3 derde lid]3 respectievelijk [4 ...]4 2� en 3�, hebben achtereenvolgens voorrang op elkaar.
Het recht op moederschapsverlof, zoals bedoeld in artikel 39 van de arbeidswet van 16 maart 1971, sluit, in voorkomend geval, voor een zelfde ouder het recht op [4 geboorteverlof]4 uit, dat wordt geopend door de vorige leden.
Het recht op [4 geboorteverlof]4, dat wordt geopend door het [3 derde lid]3, wordt, in voorkomend geval, in mindering gebracht van het recht op adoptieverlof, zoals bedoeld in artikel 30ter. Het brengt in voorkomend geval, evenmin andere burgerlijke, sociale of economische rechten met zich mee.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels inzake de toekenning van [4 geboorteverlof]4, bij voldoen aan de voorwaarden zoals omschreven in het [3 derde lid]3.]1
Gedurende de eerste drie dagen afwezigheid geniet de werknemer het behoud van zijn loon. <W 2008-12-22/32, art. 131, 069; Inwerkingtreding : 01-04-2009; zie ook art. 135>
Gedurende de volgende [4 twaalf dagen]4 [3 en de bijkomende dagen als bedoeld in het tweede lid, [4 ...]4]3 geniet de werknemer een uitkering waarvan het bedrag wordt bepaald door de Koning en die hem wordt uitbetaald in het raam van de verzekering voor geneeskundige verzorging en uitkeringen.] <W 2001-08-10/59, art. 27, 047; Inwerkingtreding : 01-07-2002>
� 3. (oude � 3) (...) <W 2004-07-09/30, art. 292, 058; Inwerkingtreding : 25-07-2004>
(� 3. (oude � 4) De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, (nadere regels vastleggen) inzake toepassing van het in (� 2) bedoelde recht ten aanzien van bepaalde werknemers die niet worden tewerkgesteld in een arbeidsregeling gespreid over 5 dagen per week. In dit geval kan de Koning de bepaling van artikel 4, � 2 van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen niet toepasselijk verklaren. <Erratum, zie B.St. 04.10.2002, p. 45091>) <W 2002-08-02/45, art. 95, 054 Inwerkingtreding : 29-08-2002> <W 2004-07-09/30, art. 292, 058; Inwerkingtreding : 25-07-2004>
[4 � 3/1. De werknemer die gebruik wenst te maken van het recht op geboorteverlof, zoals bedoeld in paragraaf 2, stelt zijn werkgever hier vooraf van in kennis.]4
[2 � 4. De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer die gebruik maakt van zijn recht op [4 geboorteverlof]4, gedurende een periode die ingaat op het ogenblik [4 van de kennisgeving aan de werkgever en uiterlijk op de eerste dag van het geboorteverlof en eindigt vijf maanden te rekenen vanaf de dag van de bevalling]4, behalve om redenen die vreemd zijn aan de opname van het [4 geboorteverlof]4.
De werkgever levert het bewijs dat zulke redenen voorhanden zijn. [4 Op verzoek van de werknemer stelt de werkgever hem er schriftelijk van in kennis.]4
```

### employment-contracts-act-1978 p-d3080e58279770367262458f (context by lk-82b067c1-a315-410e-8251-29fd9f09288d; excerpt; retrieve the complete passage with source.passages)

```text
[6 4� De verbintenis van de werkgever om de bepalingen van artikel 30quinquies, tweede lid, na te leven.]6
De aanplakking kan worden vervangen door een geschreven kennisgeving aan ieder werkloos gestelde werknemer, ten minste zeven dagen vooraf, de dag van de kennisgeving niet inbegrepen. Die kennisgeving moet de in het derde lid, 2� [6 , 3� en 4�]6, bedoelde vermeldingen aangeven.
[2 Mededeling van de aanplakking of van de individuele kennisgeving wordt de dag zelf van de aanplakking of van de individuele kennisgeving door de werkgever op elektronische wijze overgemaakt aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regelen betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief, verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]2) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
(In deze mededeling vermeldt de werkgever daarenboven de economische redenen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een regeling van gedeeltelijke arbeid rechtvaardigen.) <W 2001-12-30/30, art. 71, 050; Inwerkingtreding : 18-11-2002>
(� 2bis. Dezelfde dag van de bij � 1, tweede lid, 1�, en van de bij � 2, tweede lid, voorziene kennisgeving, moet de werkgever aan de ondernemingsraad of, bij ontstentenis van een ondernemingsraad, aan de vakbondsafvaardiging de economische redenen mededelen die de volledige schorsing van de uitvoering van de overeenkomst of het instellen van een stelsel van gedeeltelijke arbeid rechtvaardigen.) <KB254 1983-12-31/49, art. 2, D, 007>
� 3. De in �� 1 en 2 bedoelde regeling van gedeeltelijke arbeid kan worden ingevoerd voor een duur van ten hoogste drie maanden, indien zij minder dan drie arbeidsdagen per week of minder dan ��n arbeidsweek per twee weken omvat. Wanneer de regeling van gedeeltelijke arbeid de maximumduur van drie maanden heeft bereikt, moet de werkgever gedurende een volledige arbeidsweek de regeling van volledige arbeid opnieuw invoeren, alvorens een volledige schorsing of een nieuwe regeling van gedeeltelijke arbeid kan ingaan. De Koning kan, na advies van het bevoegde paritair comit� of van de Nationale Arbeidsraad, van deze bepaling afwijken, wanneer wegens uitzonderlijke omstandigheden de regeling van gedeeltelijke arbeid onvermijdelijk voor een langere duur dan drie maanden moet worden ingevoerd.
(Wanneer de regeling van gedeeltelijke arbeid minder dan ��n arbeidsweek per twee weken omvat, moet de week waarin er gewerkt wordt, ten minste twee arbeidsdagen omvatten. Bij ontstentenis hiervan, wordt de duur van de regeling van gedeeltelijke arbeid geregeld door de bepalingen van � 2 die van toepassing zijn op de volledige schorsing van de uitvoering van de arbeidsovereenkomst. Dit is eveneens het geval wanneer de regeling wordt beheerst door een koninklijk besluit genomen met toepassing van � 1.) ((De Koning kan, na advies van het Beheerscomit� van het Fonds tot vergoeding van de ingeval van sluiting van ondernemingen ontslagen werknemers en van de Nationale Arbeidsraad, een maximumtermijn vastleggen voor deze regeling van gedeeltelijke arbeid.)) <W 1990-12-29/30, art. 147, 021; Inwerkingtreding : 1991-01-19> <W 1992-06-26/30, art. 99, 028; Inwerkingtreding : 10-07-1992>
Wanneer de in �� 1 en 2 bedoelde regeling van gedeeltelijke arbeid ten minste drie arbeidsdagen per week of ��n arbeidsweek per twee weken omvat, kan zij worden ingevoerd voor een duur die drie maanden kan overschrijden.
(� 3bis. De Koning kan bepalen wat voor de toepassing van dit artikel en de uitvoeringsbesluiten ervan onder het opnieuw invoeren gedurende een volledige arbeidsweek van de regeling van volledige arbeid, wordt verstaan.) <W 1989-12-22/31, art. 151, 019; Inwerkingtreding : 09-01-1990>
(� 3ter. Na advies van het Beheerscomit� van het Fonds tot vergoeding van de ingeval van sluiting van ondernemingen ontslagen werknemers en van de Nationale Arbeidsraad, kan de Koning, per jaar, de duur beperken van de periodes van volledige schorsing van de uitvoering van de arbeidsovereenkomst en van de regelingen van gedeeltelijke arbeid, geregeld door of krachtens dit artikel.) <W 1992-06-26/30, art. 99, 028; Inwerkingtreding : 10-07-1992>
(� 3quater. [3 De werkgever is verplicht de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst, krachtens dit artikel, in elke kalendermaand onmiddellijk op elektronische wijze mee te delen aan de Rijksdienst voor Arbeidsvoorziening. De Koning bepaalt de nadere regels betreffende deze mededeling. Hij bepaalt eveneens de voorwaarden waaronder de elektronische mededeling vervangen kan worden door een mededeling bij een ter post aangetekende brief of door een faxbericht verzonden aan het werkloosheidsbureau van de Rijksdienst voor Arbeidsvoorziening van de plaats waar de onderneming gevestigd is.]3
[4 De werkgever duidt in deze mededeling aan of hij al dan niet over een opleidingsplan bedoeld in artikel 51ter beschikt.]4
De werkgever wordt van deze mededeling vrijgesteld indien gedurende de kalendermaand voor de betrokken werknemer reeds mededeling werd gedaan met toepassing [3 van artikel 49, � 2, eerste lid, of]3 van artikel 50, derde lid.) <W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>
� 4. [5 ...]5
� 5. Telkens als de werkgever het oorspronkelijk voorziene aantal werkloosheidsdagen verhoogt of van een regeling van gedeeltelijke arbeid overgaat naar een volledige schorsing van de uitvoering van de overeenkomst, is hij verplicht de bepalingen van �� 1 of 2 van dit artikel na te leven.
� 5bis. [2 ...]2.
� 6. Voor de berekening van de duur van de volledige schorsing van de uitvoering van de overeenkomst of van de regeling van gedeeltelijke arbeid, wordt er rekening gehouden met de duur welke door de werkgever in zijn kennisgeving wordt aange
[... 1343 more characters]
```

### employment-contracts-act-1978 p-1b253d1764db47c90e70bbce (cited by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
(De werkgever die zich niet gedraagt naar de bepalingen van � 3quater is verplicht aan de werkman zijn normaal loon te betalen voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is. Leeft de werkgever de in � 3quater bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling. Voor de toepassing van dit lid bepaalt de Koning wat dient te worden verstaan onder normaal loon.
De werkgever die zich niet gedraagt naar de in het eerste en het derde lid bedoelde bepalingen, is gehouden aan de werkman zijn normaal loon te betalen tijdens een periode van zeven dagen vanaf de eerste dag van de werkelijke schorsing van de uitvoering van de overeenkomst; hij is tevens gehouden aan de werkman, in de daaropvolgende periode, voor de dagen tijdens welke de uitvoering van de overeenkomst krachtens dit artikel werkelijk geschorst is, een normaal loon te betalen waarvan de Koning het bedrag bepaalt. Leeft de werkgever de in het derde lid bedoelde verplichtingen laattijdig na, dan geldt de verplichting om het loon te betalen enkel gedurende de periode voorafgaand aan de mededeling.) <W 1999-03-26/30, art. 125, 042; Inwerkingtreding : 01-01-1999>
[1 � 8. De werkman heeft recht op een supplement bovenop de werkloosheidsuitkeringen wegens schorsing van de uitvoering van zijn overeenkomst, voor elke dag waarop hij niet heeft gewerkt in toepassing van dit artikel.
Het minimumbedrag van het supplement wordt bepaald op 2 euro per dag waarop hij niet heeft gewerkt in toepassing van dit artikel.
De werkgever is ertoe gehouden dit supplement te betalen, tenzij de betaling daarvan door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst ten laste wordt gelegd van het Fonds voor Bestaanszekerheid.
De Koning kan, bij een in Ministerraad overlegd besluit, het minimumbedrag van het supplement bedoeld in het tweede lid verhogen.
Dit supplement is eveneens verschuldigd in geval van toepassing van artikel 49 en artikel 50.]1
[4De werkgever moet aan de werkman minstens het dubbele betalen van het minimumbedrag van het supplement bedoeld in het tweede en het vijfde lid voor elke werkloosheidsdag in toepassing van de artikelen 49, 50 of dit artikel tijdens de welke de werkman geen recht heeft gehad uit hoofde van de werkgever op de in artikel 51ter, tweede lid, bedoelde opleiding]4
----------
(1)<W 2011-04-12/05, art. 9, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2011-07-04/03, art. 7, 073; Inwerkingtreding : 01-10-2011>
(3)<W 2012-06-22/02, art. 12, 076; Inwerkingtreding : Inwerkingtreding : 01-10-2012 (zie KB 2012-09-20/23, art. 7, 1�)>
(4)<W 2012-12-27/06, art. 47, 077; Inwerkingtreding : onbepaald >
(5)<W 2013-12-26/08, art. 30, 080; Inwerkingtreding : 01-01-2014>
(6)<W 2018-01-15/02, art. 9, 086; Inwerkingtreding : 15-02-2018>
```

### employment-contracts-act-1978 p-1480a7883b2375ca735b67a7 (context by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Art. 51bis. <KB225 1983-12-07/32, art. 16, 005> De uitvoering van de arbeidsovereenkomst kan bij toepassing van de artikelen 49, 50 en 51 maar worden geschorst, wanneer de werknemer al zijn volledige dagen inhaalrust waarop hij recht heeft ingevolge de artikelen 16 en 26bis van de Arbeidswet van 16 maart 1971 (, de artikelen 7, � 3 en 8, � 3 van de wet van 14 december 2000 tot vaststelling van sommige aspecten van de organisatie van de arbeidstijd in de openbare sector) en artikel 11 van de wet van 4 januari 1974 betreffende de feestdagen reeds heeft toegekend gekregen. <W 2003-04-22/40, art. 3, 056; Inwerkingtreding : 13-05-2003>
(De in het eerste lid bedoelde schorsing moet eveneens worden verdaagd zolang, in geval van toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, de prestaties van de werknemer de gemiddelde wekelijkse arbeidsduur over de periode die de schorsing van de uitvoering van de arbeidsovereenkomst voorafgaat, overschrijden.
De werkgever mag volledige rustdagen toekennen om deze gemiddelde wekelijkse arbeidsduur na te leven.) <W 1985-01-22/30, art. 61, 009>
```

### employment-contracts-act-1978 p-ddc45b91d0859e2734a95fd5 (context by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Art. 130ter. <W 1985-07-17/41, art. 19, 010> De studenten beoogd in deze titel behouden ten aanzien van de verschillende regelingen inzake sociale zekerheid, hun hoedanigheid van personen ten laste.
TITEL VIII. _ (oude TITEL VII) SLOTBEPALINGEN. <W 1996-12-06/30, art. 3, 039; Inwerkingtreding : 1997-03-01>
```

### employment-contracts-act-1978 p-64839e5c2bc0c718cd0ff6dd (cited by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Art. 131.Voor de toepassing van [1 de artikelen 65, [2 69, 86 en 104]2 ]1 worden de commissielonen en veranderlijke verdiensten berekend naar het loon van de twaalf voorafgaande maanden.
((Jaarlijks worden [1 de loonbedragen bepaald bij de artikelen 22bis, [3 29,]3 [2 65, 69, 86 en 104]2 ]1) [4 , evenals het budget bepaald door of krachtens artikel 39ter, � 1,]4 aangepast aan het indexcijfer van de conventionele lonen voor bedienden van het derde trimester overeenkomstig de volgende formule : het nieuwe bedrag is gelijk aan het basisbedrag vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer. Het resultaat wordt afgerond (op de euro). <KB 2001-11-28/30, art. 1, 049; Inwerkingtreding : 01-01-2002 en bevestigd door W 2002-06-26/47, art. 9, 053; Inwerkingtreding : 01-01-2002> <W 2006-12-27/32, art. 180, 064; Inwerkingtreding : 07-01-2007>
De nieuwe bedragen worden in het Belgisch Staatsblad bekendgemaakt. Zij treden in werking op 1 januari van het jaar dat volgt op dat van hun aanpassing.
Voor de toepassing van het tweede lid wordt begrepen onder :
1� het indexcijfer van de conventionele lonen voor bedienden : het indexcijfer zoals vastgesteld door [2 de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg]2 op basis van de berekening van het gemiddelde van de lonen, zoals vastgesteld bij collectieve arbeidsovereenkomst van de volwassen bedienden van de particuliere sector;
2� het basisbedrag : het bedrag dat op 1 januari 1985 van kracht is;
3� het nieuwe indexcijfer : het indexcijfer van het derde trimester van 1985 en van de volgende jaren;
4� het aanvangsindexcijfer : het indexcijfer van het derde trimester van 1984.) <W 1985-01-22/30, art. 64, 009>
----------
(1)<W 2011-04-12/05, art. 31, 071; Inwerkingtreding : 01-01-2012>
(2)<W 2013-12-26/08, art. 24, 080; Inwerkingtreding : 01-01-2014>
(3)<W 2023-11-05/04, art. 22, 113; Inwerkingtreding : 01-01-2024>
(4)<W 2024-05-15/19, art. 140, 116; Inwerkingtreding : 01-04-2025>
```

### employment-contracts-act-1978 p-07f0e0b3e3757836f9cc3007 (context by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Art. 131bis. <Ingevoegd bij W 1992-06-26/30, art. 100, 028; Inwerkingtreding : 10-07-1992> Het orgaan dat met toepassing van deze wet werd geraadpleegd, deelt zijn advies mee binnen twee maanden nadat het verzoek is gedaan; zoniet, wordt er niet op gewacht.
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-bcad87965378cd70d1d1d41e (context by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
§ 3. Wanneer vergoedingen-bouw werden toegekend voor meer dan 24 dagen tijdelijke werkloosheid wegens gebrek aan werk om economische redenen (in de 6-dagenweek), vordert Constructiv van de werkgever de terugbetaling van de vergoedingen-bouw voor de dagen tijdelijke werkloosheid wegens gebrek aan werk om economische redenen boven de vermelde drempel van 24 dagen (tot en met de 60ste dag). In dat geval wordt het bedrag dat de werkgever moet terugbetalen verhoogd met :
- 15 EUR/dag vanaf de 36ste tot en met de 44ste dag;
- 30 EUR/dag vanaf de 45ste tot en met de 60ste dag.
HOOFDSTUK VII. - Betalingsmodaliteiten van de wettelijke vergoeding
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-ab474cfd3cc8fbfc187a0722 (cited by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Art. 13. De vergoeding bedoeld in artikel 51, § 8 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten (hierna "wettelijke vergoeding" genoemd) wordt uitbetaald door de bij artikel 8 van de statuten van Constructiv beoogde uitbetalingsinstellingen, mits naleving van de procedures die ter zake in gemeen overleg worden vastgesteld met de raad van bestuur van Constructiv.
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-2278a1d7feb7f14b6f3e023d (cited by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Art. 14. De betaling van de wettelijke vergoeding is als volgt geregeld :
a) Voor de arbeiders die houder zijn van een legitimatiekaart "rechthebbende" geldig voor het lopende dienstjaar is de wettelijke vergoeding begrepen in de vorstvergoedingen en vergoedingen-bouw die in toepassing van deze collectieve arbeidsovereenkomst worden toegekend.
b) Aan de arbeiders die niet bedoeld zijn onder a) en die de hoofdwerkloosheidsuitkering genieten, betalen de uitbetalingsinstellingen de wettelijke vergoeding :
- Voor de dagen tijdelijke werkloosheid waarvoor zij de vorstvergoeding in toepassing van hoofdstuk II van deze overeenkomst hadden kunnen genieten, mochten zij recht hebben gehad op deze vergoeding;
- Voor de andere dagen tijdelijke werkloosheid ten gevolge van gebrek aan werk om economische redenen, weerverlet of technische stoornis, ten belope van 60 dagen per dienstjaar (uitgedrukt in een regeling van 6 vergoedbare dagen per week).
De vergoeding bedraagt 2 EUR per dag tijdelijke werkloosheid uitgedrukt in een regeling van 5 vergoedbare dagen per week (het aantal vergoede dagen dat uitgedrukt is in een regeling van 6 vergoedbare dagen per week wordt omgezet naar het overeenstemmend aantal dagen in een regeling van 5 vergoedbare dagen per week).
c) Voor de dagen tijdelijke werkloosheid wegens schorsing van de arbeidsovereenkomst bedoeld in de artikelen 49, 50 en 51 van de voormelde wet van 3 juli 1978 waarvoor Constructiv noch een vorstvergoeding of vergoeding-bouw, noch de wettelijke vergoeding toekent, betaalt de werkgever de wettelijke vergoeding aan de arbeider.
Als bewijs van uitputting van zijn rechten bij Constructiv, ontvangt de arbeider van zijn uitbetalingsinstelling een attest dat hij aan zijn werkgever moet overhandigen om de betaling te bekomen. Het attest vermeldt de datum vanaf wanneer de werkgever moet tussenkomen tot op het einde van het dienstjaar. De door de werkgever te betalen vergoeding bedraagt minimum 2 EUR per dag tijdelijke werkloosheid.
HOOFDSTUK VIII. - Terugvorderingsmodaliteiten van de wettelijke vergoeding
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-5d3e6c0d481ab798eb129a96 (cited by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Art. 15. § 1. Onverminderd de bepalingen van hoofdstuk VI van deze collectieve arbeidsovereenkomst, vordert Constructiv van de werkgever, binnen de perken zoals hierna bepaald, de terugbetaling van de bij artikel 13 bedoelde wettelijke vergoedingen (of het gedeelte van de vergoedingen-bouw dat daarmee overeenstemt), die de instellingen bedoeld in artikel 8 uitbetaald hebben aan de arbeiders die tijdelijk werkloos werden gesteld door die werkgever tijdens het lopende dienstjaar, wanneer het aantal wettelijke vergoedingen (hetzij alleen toegekend, hetzij als gedeelte van de vergoedingen-bouw) één of beide van de volgende twee drempels overschrijdt :
a) Er zijn wettelijke vergoedingen toegekend voor meer dan 24 dagen tijdelijke werkloosheid ingevolge weerverlet (in de 6-dagenweek);
b) Er zijn wettelijke vergoedingen toegekend voor meer dan 24 dagen tijdelijke werkloosheid wegens gebrek aan werk om economische redenen (in de 6-dagenweek).
Bij de berekening van deze drempels wordt geen rekening gehouden met de wettelijke vergoedingen betaald (hetzij alleen, hetzij als gedeelte van de vergoedingen-vorst) voor de vorstperiodes of periodes van blijvende sneeuw bedoeld in artikel 2. De wettelijke vergoedingen betaald voor deze vorstperiodes of periodes van blijvende sneeuw worden niet teruggevorderd.
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-14ee0df5c90e16f0410052f6 (cited by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
§ 2. Voor de arbeiders die houder zijn van een legitimatiekaart "rechthebbende" geldig voor het lopende dienstjaar, vordert Constructiv van de werkgever de terugbetaling van de wettelijke vergoedingen (als gedeelte van de vergoeding-bouw) :
a) Voor de eerste 24 dagen tijdelijke werkloosheid ingevolge weerverlet wanneer vergoedingen-bouw zijn toegekend voor meer dan 24 dagen tijdelijke werkloosheid ingevolge weerverlet (in de 6-dagenweek);
b) Voor de eerste 24 dagen tijdelijke werkloosheid wegens gebrek aan werk om economische redenen wanneer vergoedingen-bouw zijn toegekend voor meer dan 24 dagen tijdelijke werkloosheid wegens gebrek aan werk om economische redenen (in de 6-dagenweek).
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-8fafc9570489895d4a059535 (cited by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
§ 3. Voor de arbeiders die niet bedoeld zijn onder § 2 vordert Constructiv van de werkgever de terugbetaling van de wettelijke vergoedingen voor alle dagen tijdelijke werkloosheid ingevolge weerverlet en wegens gebrek aan werk om economische redenen (tot en met de 60ste dag), ook al werd slechts één van de twee voormelde drempels overschreden.
Indien de wettelijke vergoeding werd uitbetaald voor tijdelijke werkloosheid wegens gebrek aan werk om economische redenen, wordt het bedrag dat de werkgever moet terugbetalen verhoogd met :
- 15 EUR/dag vanaf de 36ste tot en met de 44ste dag:
- 30 EUR/dag vanaf de 45ste tot en met de 60ste dag.
HOOFDSTUK IX. - Algemene bepalingen
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-66ddfb44c7d0cad29350e9a2 (context by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Art. 16. De bij artikel 12 van de statuten van Constructiv voorziene patronale instelling is belast met de administratieve, boekhoudkundige en financiële organisatie van de verrichtingen die voortspruiten uit de toepassing van deze collectieve arbeidsovereenkomst.
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-22fe59e43e635d93bfd91e50 (context by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Art. 17. De bijzondere gevallen die niet op grond van de bepalingen van deze collectieve arbeidsovereenkomst kunnen worden opgelost worden door de meest gerede partij voorgelegd aan het beheerscomité bedoeld in artikel 21 van de statuten van Constructiv.
HOOFDSTUK X. - Geldigheidsduur
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-e63ae39aa7295325930e6aa1 (cited by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Art. 18. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Ze treedt in werking op 1 oktober 2025 en houdt op van kracht te zijn op 30 september 2027.
Deze collectieve arbeidsovereenkomst heft vanaf 1 oktober 2025 de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de toekenning van aanvullende werkloosheidsuitkeringen en van de wettelijke vergoeding (registratienummer 181715/CO/124) op.
Gezien om te worden gevoegd bij het koninklijk besluit van 22 oktober 2026.
De Minister van Werk,
D. CLARINVAL
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-a3ca05d5aa8a8962789d71f2 (context by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2026-11-12&lg_txt=n&numac_search=2026202557 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 12 november 2026
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-82b067c1-a315-410e-8251-29fd9f09288d)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### employment-contracts-act-1978-recopy-2026-12 p-3be9e4e8ed77da626ecc1883 (context by lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Art. 64.
<Opgeheven bij W 2013-12-26/08, art. 39, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-af4ca1b32dee560937cf9513 (cited by lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Art. 65.§ 1. Onder concurrentiebeding wordt verstaan het beding waarbij de werkman de verbintenis aangaat bij zijn vertrek uit de onderneming geen soortgelijke activiteiten uit te oefenen, hetzij door zelf een onderneming uit te baten, hetzij door in dienst te treden bij een concurrerende werkgever, waardoor hij de mogelijkheid heeft de onderneming, die hij heeft verlaten, nadeel te berokkenen door de kennis, die eigen is aan die onderneming en die hij op industrieel of op handelsgebied in die onderneming heeft verworven, voor zichzelf of ten voordele van een concurrerende onderneming aan te wenden.
§ 2. Het concurrentiebeding wordt als niet-bestaande beschouwd in de arbeidsovereenkomsten waarin het jaarloon ((16 100) EUR) niet overschrijdt. <KB 1984-12-14/33, art. 1, 008> <KB 2000-07-20/66, art. 1, 046; Inwerkingtreding : 01-01-2002>
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 25.277 EUR <VARIA 2001-10-30/30, art. M, 048; Inwerkingtreding : 01-01-2002>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 25.921 EUR <VARIA 2002-11-07/30, art. M, 055; Inwerkingtreding : 01-01-2003>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 26.418 EUR <VARIA 2003-11-28/30, art. M, 057; Inwerkingtreding : 01-01-2004>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 26.912 EUR <VARIA 2004-12-10/30, art. M, 059; Inwerkingtreding : 01-01-2005>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 27.597 EUR <VARIA 2005-12-02/30, art. M, 061; Inwerkingtreding : 01-01-2006>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 28.093 EUR <VARIA 2006-12-07/31, art. M, 063; Inwerkingtreding : 01-01-2007>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 28.580 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 29.729 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 30.327 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 30.535 EUR )<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 31.467 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 32.254 EUR <VARIA 2012-10-23/04, art. M; Inwerkingtreding : 01-01-2013>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 32.886 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.203 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 16.100 EUR wordt bij indexering gebracht op 33.221 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
Wanneer het jaarloon tussen ((16 100 EUR)) en ((32 200) EUR) ligt, mag het beding enkel worden toegepast op categorieën van functies of op functies die bij een in paritair comité of paritair subcomité gesloten collectieve arbeidsovereenkomst zijn bepaald. Bij ontstentenis van een bij vorengenoemde paritaire organen gesloten overeenkomst, hetzij omdat die organen niet werken, hetzij omdat zij niet tot een akkoord konden komen en na mislukking van de verzoeningsprocedure, mogen de categorieën van functies of de functies worden aangeduid op ondernemingsniveau en op initiatief van de meest gerede partij bij akkoord tussen de werkgever en de representatieve werknemersorganisaties. <KB 1984-12-14/33, art. 1, 008> <KB 2000-07-20/66, art. 1, 046; Inwerkingtreding : 01-01-2002>
(NOTA : de bedragen van 16 100 EUR en 32 200 EUR worden bij indexering respectievelijk gebracht op 25.277 EUR) en op 50.554 EUR <VARIA 2001-10-30/30, art. M, 048; Inwerkingtreding : 01-01-2002>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 25.921 EUR en op 51.842 EUR <VARIA 2002-11-07/30, art. M, 055; Inwerkingtreding : 01-01-2003>)
```

### employment-contracts-act-1978-recopy-2026-12 p-c306b6652645cb47a4c6b43f (cited by lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 26.418 EUR en op 52.836 EUR <VARIA 2003-11-28/30, art. M, 057; Inwerkingtreding : 01-01-2004>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 26.912 EUR en 53.825 EUR <VARIA 2004-12-10/30, art. M, 059; Inwerkingtreding : 01-01-2005>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 27.597 EUR en 55.193 EUR <VARIA 2005-12-02/30, art. M, 061; Inwerkingtreding : 01-01-2006>)
(NOTA : de bedragen van 16.100 EUR en van 32.200 EUR worden bij indexering gebracht op 28.093 EUR en op 56.187 EUR <VARIA 2006-12-07/31, art. M, 063; Inwerkingtreding : 01-01-2007>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 28.580 EUR en 57.162 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 29.729 EUR en 59.460 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 30.327 EUR en 60.654 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 30.535 EUR en 61.071 EUR)<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 31.467 EUR en 62.934 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 32.254 EUR en 64.508 EUR <VARIA 2012-10-23/04, art. M; Inwerkingtreding : 01-01-2013>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 32.886 EUR en 65.771 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : de bedragen van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 33.203 EUR en 66.406 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 16.100 EUR en 32.200 EUR worden bij indexering gebracht op 33.221 EUR en 66.441 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
Bij blijvend meningsverschil tussen de werkgever en de representatieve werknemersorganisaties, kan de meest gerede partij het advies inwinnen van de commissie van goede diensten, opgericht bij de collectieve arbeidsovereenkomst van 12 februari 1970 betreffende het afwijkingsbeding van niet-mededinging.
Wanneer het jaarloon ((32 200) EUR) overschrijdt, kan het concurrentiebeding rechtsgeldig in de arbeidsovereenkomsten worden ingeschreven, behalve voor de categorieën van functies of voor de functies die bij een in paritair comité of paritair subcomité gesloten collectieve arbeidsovereenkomst zijn uitgesloten. Bij ontstentenis van bij vorengenoemde paritaire organen gesloten overeenkomst en na mislukking van de verzoeningsprocedure, kunnen deze categorieën van functies of deze functies worden vastgesteld op ondernemingsniveau volgens de in § 2, tweede en derde lid, van onderhavig artikel bepaalde procedure. <KB 1984-12-14/33, art. 1, 008> <KB 2000-07-20/66, art. 1, 046; Inwerkingtreding : 01-01-2002>
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 50.554 EUR <VARIA 2001-10-30/30, art. M, 048; Inwerkingtreding : 01-01-2002>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 51 842 EUR <VARIA 2002-11-07/30, art. M, 055; Inwerkingtreding : 01-01-2003>)
(NOTA : het bedrag van 32 200 EUR wordt bij indexering gebracht op 52.836 EUR <VARIA 2003-11-28/30, art. M, 057; Inwerkingtreding : 01-01-2004>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 53.825 EUR <VARIA 2004-12-10/30, art. M, 059; Inwerkingtreding : 01-01-2005>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 55.193 EUR <VARIA 2005-12-02/30, art. M, 061; Inwerkingtreding : 01-01-2006>)
```

### employment-contracts-act-1978-recopy-2026-12 p-f95308f099429ce76abbbfe9 (cited by lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 56.187 EUR <VARIA 2006-12-07/31, art. M, 063; Inwerkingtreding : 01-01-2007>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 57.162 EUR <VARIA 2007-11-30/31, art. M, Inwerkingtreding : 01-01-2008>
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 59.460 EUR <VARIA 2008-11-12/30, art. M, Inwerkingtreding : 01-01-2009>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 60.654 EUR <VARIA 2009-10-27/01, art. M; Inwerkingtreding : 01-01-2010>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 61.071 EUR )<VARIA 2010-11-12/14, art. M; Inwerkingtreding : 01-01-2011>
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 62.934 EUR <VARIA 2011-11-22/01, art. M, 075; Inwerkingtreding : 01-01-2012>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 64.508 EUR <VARIA 2012-10-23/04, art. M; Inwerkingtreding : 01-01-2013>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 65.771 EUR <VARIA 2013-10-25/01, art. M; Inwerkingtreding : 01-01-2014>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.406 EUR <VARIA 2014-12-09/01, art. M; Inwerkingtreding : 01-01-2015>)
(NOTA : het bedrag van 32.200 EUR wordt bij indexering gebracht op 66.441 EUR <VARIA 2015-11-04/01, art. M; Inwerkingtreding : 01-01-2016>)
De geldigheid van elk concurrentiebeding is bovendien ondergeschikt aan de navolgende voorwaarden :
1° het moet betrekking hebben op soortgelijke activiteiten;
2° het moet geografisch worden beperkt tot de plaatsen waar de werkman de werkgever werkelijk concurrentie kan aandoen, gelet op de aard van de onderneming en haar actieradius. Het mag niet verder reiken dan 's lands grondgebied;
3° het mag niet langer lopen dan twaalf maanden vanaf de dag dat de dienstbetrekking een einde heeft genomen;
4° het moet voorzien in de betaling van een enige en forfaitaire compensatoire vergoeding door de werkgever, tenzij hij binnen een termijn van vijftien dagen te rekenen vanaf het ogenblik van de stopzetting van de overeenkomst afziet van de werkelijke toepassing van het concurrentiebeding.
Het minimumbedrag van die vergoeding is gelijk aan de helft van het brutoloon van de werkman dat overeenstemt met de toepassingsduur van het beding. De basis van dat bedrag wordt gevormd door het brutoloon dat de werkman heeft ontvangen gedurende de maand voorafgaand aan de dag waarop de dienstbetrekking een einde heeft genomen.
Voor de werklieden met een geheel of gedeeltelijk veranderlijk loon wordt dat bedrag voor het veranderlijke gedeelte berekend op het gemiddelde brutoloon van de twaalf maanden die de dag van de beëindiging van de overeenkomst voorafgaan.
Het beding moet, op straffe van nietigheid, worden vastgelegd in een geschrift dat de toepassingsmodaliteiten van de hierboven opgesomde voorwaarden bepaalt. De paritaire comités of de paritaire subcomités kunnen deze modaliteiten nader bepalen in het licht van de voorwaarden die eigen zijn aan hun bedrijfstak.
Het beding dat aan de bepalingen van onderhavig artikel voldoet, heeft geen uitwerking wanneer aan de overeenkomst een einde wordt gemaakt, ofwel [1 gedurende de eerste zes maanden vanaf de aanvang van de overeenkomst]1, ofwel na deze periode door de werkgever zonder dringende reden of door de werkman om dringende reden.
Indien de werkman het concurrentiebeding overtreedt, is hij ertoe gehouden aan de werkgever het bedrag terug te storten dat deze laatste ter toepassing van het in § 2, vijfde lid, 4°, van onderhavig artikel neergelegde beginsel heeft uitgekeerd en hij zal hem daarenboven een gelijkwaardig bedrag moeten betalen. Op verzoek van de werkman kan de rechter evenwel het bedrag van de conventioneel vastgestelde vergoeding verminderen, inzonderheid rekening houdend met de veroorzaakte schade en met de werkelijke duur van de periode tijdens welke het beding werd nagekomen. De rechter kan eveneens, op verzoek van de werkgever een hogere schadeloosstelling toewijzen, onder de verplichting het bewijs te leveren van het bestaan en de omvang van de schade.
```

### employment-contracts-act-1978-recopy-2026-12 p-5c884887b5315d44bf1efc03 (cited by lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
----------
(1)<W 2013-12-26/08, art. 18, 080; Inwerkingtreding : 01-01-2014>
Afdeling 2.
<Opgeheven bij W 2013-12-26/08, art. 40, 080; Inwerkingtreding : 01-01-2014>
```

### employment-contracts-act-1978-recopy-2026-12 p-4a9aa5e6674561305fbb1866 (context by lk-e8d59948-85fa-4a49-b327-117f35ca8130)

```text
Art. 65/1.
<Opgeheven bij W 2013-12-26/08, art. 40, 080; Inwerkingtreding : 01-01-2014>
```

