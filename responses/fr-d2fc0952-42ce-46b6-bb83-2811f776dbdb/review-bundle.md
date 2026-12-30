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
  "seconds": 15.4,
  "detail": "run by the remote factory executor at 63f27dcffd92bc8a33d82ca979da36e3b7272b38"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 10.1,
  "detail": "run by the remote factory executor at 63f27dcffd92bc8a33d82ca979da36e3b7272b38"
 }
]
```

## lk-1ce1a9c7-2252-4662-8e27-927af72d68b3

- inputSha256: `57c168468ed3f229a6d8b200fc588835d28c869b1e9b6cb60bb77ae870995aa0`
- dependencyDigests: `{"lk-3564fd64-75b1-475a-93a3-6018870a2914": "ee217c68b91b46aaa4df3d3149df478121fde7308c8f59cb874d0dd3b8721d56"}`
- passages: brugel-electricity-technical-regulation-2026-nl/p-86c4344940f90e0ee1569bc0 (context), brugel-electricity-technical-regulation-2026-nl/p-2fb4899c868f6f723f0ec967 (cited), brugel-electricity-technical-regulation-2026-nl/p-8449faa37da8f4b1bfd87fb1 (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-d6d3a898991e3b8db5afc8d3 (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-a1cd1869105c230f328b28dd (cited), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-9b67d9dca12ccd6c16614325 (context), brugel-electricity-technical-regulation-2026-nl/p-6d09216cc22d4464ae87c9ec (context), brugel-electricity-technical-regulation-2026-nl/p-80c633dee1a7ecf29befe8e8 (cited), brugel-decision-259-2024-electricity-technical-regulation/p-2a1a123a1f9b4e10779e453d (context), brugel-decision-259-2024-electricity-technical-regulation/p-17d2836c3b9426565496717f (cited), brugel-decision-259-2024-electricity-technical-regulation/p-1b89c597002ad74e646eaa96 (cited), brugel-decision-259-2024-electricity-technical-regulation/p-3e44f42e476d713c1dc3057e (context), brugel-electricity-technical-regulation-2026-nl/p-74913edd4f1b085fd443c19c (cited), brugel-electricity-technical-regulation-2026-nl/p-ce68fe99c0db777e5041c3d9 (context), brugel-electricity-technical-regulation-2026-nl/p-e923796c6a4363d57337b74e (context), brugel-electricity-technical-regulation-2026-nl/p-cb29e0697dc669c84c7fa919 (cited), brugel-electricity-technical-regulation-2026-nl/p-27faa47ca825737e6586d874 (cited), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-64799d3976f0289b257d8c4b (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-b730bd2b45adf17a70dba392 (cited), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-61747db20ef1587b6ea8d9fa (context), brugel-electricity-technical-regulation-2026-nl/p-ba3a5edce08eabb237a3d081 (context), brugel-electricity-technical-regulation-2026-nl/p-4a6dcae49b06915c173da9c9 (context), brugel-electricity-technical-regulation-2026-nl/p-594b11149fd19a4bbf2dc666 (cited), brugel-electricity-technical-regulation-2026-nl/p-5fbf1eacbff89a8e9d23b414 (context), brugel-electricity-technical-regulation-2026-nl/p-d15499fa52e1d9d36902537a (context), brugel-electricity-technical-regulation-2026-nl/p-12b10edbf746057a4d6472de (cited), brugel-electricity-technical-regulation-2026-nl/p-2db110df700d325e4fb1baaf (context), brugel-electricity-technical-regulation-2026-nl/p-28a2479553117f0f2818724b (context), brugel-electricity-technical-regulation-2026-nl/p-e6b01b04d8242a70966e60da (cited), brugel-electricity-technical-regulation-2026-nl/p-574aa19f2d2d1fb434dfc193 (context), brugel-electricity-technical-regulation-2026-nl/p-f428d6e384cf5264dbc48680 (context), brugel-electricity-technical-regulation-2026-nl/p-d3c53c6dfcc1507550003e08 (cited), brugel-electricity-technical-regulation-2026-nl/p-eac666f150086ab76689b4a1 (context), brugel-electricity-technical-regulation-2026-nl/p-33bfb49205df76b71297c4d1 (context), brugel-electricity-technical-regulation-2026-nl/p-70e10bf337516a175e86fbe6 (cited), brugel-electricity-technical-regulation-2026-nl/p-5df4c3a71acd6321c3329661 (context), be-2001031386-faolex-fr/p-1b85070a37862ae20e04ab88 (context), be-2001031386-faolex-fr/p-2c8a64b381ce47dfabb888d6 (cited), be-2001031386-faolex-fr/p-58faa581f1f81143d89b6251 (cited), be-2001031386-faolex-fr/p-0f380a87c700fb0aece4b9fd (context), be-2001031386-faolex-fr/p-7dcc3d84890772f7a09e2b96 (cited), be-2001031386-faolex-fr/p-0b6d1d5a1103ff33aa77434e (context), be-2001031386-faolex-fr/p-895b5c25f8d69c0cbf06cc8f (context), be-2001031386-faolex-fr/p-22e04de8f84fa6f1d65745fd (cited), be-2001031386-faolex-fr/p-840060ce9e64f971b1953cc9 (context), be-2001031386-faolex-fr/p-420cb469cded224ba20d46f2 (context), be-2001031386-faolex-fr/p-dc1c9b7020e8771ce535d57e (context), be-2001031386-faolex-fr/p-d6a998ce8f697bdfe8666d9f (cited), be-2001031386-faolex-fr/p-5abca6e053a53258a4dba285 (context), be-2001031386-faolex-fr/p-d99b3a6e1e57f96d0aa9a43b (context), be-2001031386-faolex-fr/p-d788bbd42dae8b35cd2d2b20 (cited), be-2001031386-faolex-fr/p-9afbf4322c26fe8a0ea18e95 (context), be-2001031386-faolex-fr/p-842546dd2173119ea11f5c2a (context), be-2001031386-faolex-fr/p-3f706822b113f413cccf6141 (cited), be-2001031386-faolex-fr/p-6e74952daa83327e849a0546 (context), be-2001031386-faolex-fr/p-b5bcb900714577b20ba4b30b (context), be-2001031386-faolex-fr/p-a123941742dd12c450ab7efe (cited), be-2001031386-faolex-fr/p-5570a7c124d09ff9a100bbaf (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1ce1a9c7-2252-4662-8e27-927af72d68b3","kind":"obligation","title":"Brussels electricity distribution technical regulation (approved by Brugel decision 259, in force since 1 April 2024; coordinated text at 1 April 2026) art. 4.34, § 2: the distribution network operator gives the network user concerned the reasons for its decision to suspend access as soon as possible, and informs the user if changes to the installations or connection are needed to restore access","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-2fb4899c868f6f723f0ec967","quote":"§2. De distributienetbeheerder motiveert zijn beslissing zo spoedig mogelijk aan de betrokken\ndistributienetgebruiker. Als er wijzigingen aan de installaties of de aansluiting van de distributienetgebruiker\nnodig zijn om de toegang tot het net te herstellen, brengt de distributienetbeheerder de\ndistributienetgebruiker hiervan op de hoogte."},{"id":"e2","sourceId":"brussels-electricity-technical-regulation-coordinated-2026-04-01","passageId":"p-a1cd1869105c230f328b28dd","quote":"§2. Le gestionnaire du réseau de distribution justifie, dans les plus brefs délais, sa décision à l’utilisateur du\nréseau de distribution concerné. Si des modifications sur les installations de l’utilisateur du réseau de\ndistribution ou sur son raccordement sont nécessaires afin de rétablir l’accès au réseau, le gestionnaire du\nréseau de distribution en informe l’utilisateur du réseau de distribution."},{"id":"e3","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-80c633dee1a7ecf29befe8e8","quote":"Art. 4.34. §1. De distributienetbeheerder mag, op eigen initiatief of op vraag van de\ntoegangsgerechtigde, de toegang van de distributienetgebruiker tot het distributienet tot het distributienet\nin de volgende gevallen geheel of gedeeltelijk opschorten:\n1° krachtens het toegangscontract;\n2° in noodsituaties;\n3° indien de veiligheid, betrouwbaarheid, efficiëntie van het distributienet of de veiligheid van\npersonen of goederen in gevaar zijn, onder meer doordat de werken zoals beoogd in Art. 1.39, Art.\n1.46, Art. 3.90 en Art. 3.92 niet binnen de toegedeelde termijn uitgevoerd werden;\n4° wanneer het vermogen dat werkelijk door een op hoogspanning aangesloten\ndistributienetgebruiker afgenomen of geïnjecteerd wordt, het aansluitingsvermogen bij herhaling\nmet meer dan 10% overschrijdt. Indien het schijnbaar vermogen niet wordt gemeten, wordt\nrekening gehouden met een vermogensfactor (cos phi) van 0,9;\n5° onverminderd de toepasselijke ordonnanties, wanneer een distributienetgebruiker of diens\ntoegangsgerechtigde, na ingebrekestelling waarin een redelijke regularisatietermijn vastgelegd\nwordt, zijn financiële verplichtingen tegenover de distributienetbeheerder niet nakomt;\n6° onverminderd de toepasselijke ordonnanties, wanneer de distributienetbeheerder een manipulatie\nof aantasting van de integriteit van de meetinrichting of aansluitapparatuur vaststelt;\n7° wanneer de distributienetgebruiker nalaat een leveringscontract terugkoopcontract voor\nelektriciteit af te sluiten met een toegangsgerechtigde en/of dergelijk contract voor te leggen. De\ndistributienetbeheerder vraagt de distributienetgebruiker eerst om zijn toestand te regulariseren;"},{"id":"e4","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-17d2836c3b9426565496717f","quote":"Article 2 : D’abroger toutes les précédentes versions des règlements techniques et de les\nremplacer par celui-ci dès son entrée en vigueur ;"},{"id":"e5","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-1b89c597002ad74e646eaa96","quote":"Article 3 : Que le règlement technique entre en vigueur le 1er avril 2024 ;"},{"id":"e6","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-74913edd4f1b085fd443c19c","quote":"Gecoördineerde versie bijgewerkt op 1 april 2026\nDe oorspronkelijke versie is het Technisch reglement voor het beheer van het distributienet voor elektriciteit in het\nBrussels Hoofdstedelijk Gewest en de toegang ertoe, opgesteld op basis van artikel 9ter, eerste lid, van de\nordonnantie van 19 juli 2001 betreffende de organisatie van de elektriciteitsmarkt in het Brussels Hoofdstedelijk\nGewest, goedgekeurd door BRUGEL (beslissing nr. 259 van 21 februari 2024, Belgisch Staatsblad, 18 maart 2024).\nDe wijzigingen aan het technisch reglement aangebracht door beslissing nr. 305 van BRUGEL van 18 december 2024\nstaan tussen vierkante haken [xxx].\nDe wijzigingen aan het technisch reglement aangebracht door beslissing nr. 380 van BRUGEL van 26 februari 2026\nstaan tussen dubbele haken [[xxx]]."},{"id":"e7","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-cb29e0697dc669c84c7fa919","quote":"Art. 1.15. §1. Behoudens andersluidend beding dient elke kennisgeving of mededeling ter uitvoering\nvan voorliggend Technisch Reglement schriftelijk te geschieden, in overeenstemming met de ordonnantie\nvan 13 februari 2014 betreffende communicatie via elektronische weg in het kader van de betrekkingen met\nde overheden van het Brussels Hoofdstedelijk Gewest.\nAlle correspondentie van de distributienetbeheerder moet de naam, de voornaam, de functie, het\nadministratief adres, het telefoonnummer en het e-mailadres bevatten van de persoon die meer informatie\nkan geven over het dossier.\n[In afwijking van alinea 2 kan correspondentie van dezelfde aard, gepubliceerd in het kader van een\nalgemene informatie of automatisch aangemaakt in de systemen in het kader van een marktproces,\nverzonden aan meer dan honderd geadresseerden, worden beperkt tot het vermelden van het\nadministratieve adres, het telefoonnummer en, indien beschikbaar, het specifieke e-mailadres van de\nbevoegde administratieve eenheid."},{"id":"e8","sourceId":"brussels-electricity-technical-regulation-coordinated-2026-04-01","passageId":"p-b730bd2b45adf17a70dba392","quote":"Art. 1.15. §1er. Sauf disposition contraire, toute notification ou communication faite en exécution du\nprésent règlement technique a lieu par écrit, et conformément l’ordonnance du 13 février 2014 relative à la\ncommunication par voie électronique dans le cadre des relations avec les autorités publiques de la Région\nde Bruxelles-Capitale.\nToute correspondance du gestionnaire du réseau de distribution indique le nom, le prénom, la qualité,\nl'adresse administrative, le numéro de téléphone et l'adresse courriel de la personne en mesure de fournir\nde plus amples informations sur le dossier."},{"id":"e9","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-27faa47ca825737e6586d874","quote":"§2. In noodgevallen mag informatie mondeling worden uitgewisseld. Deze mondeling uitgewisselde\ninformatie wordt in elk geval zo spoedig mogelijk bevestigd volgens de vormvoorschriften zoals in §1 gesteld."},{"id":"e10","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-594b11149fd19a4bbf2dc666","quote":"Art. 1.44. §1. In dit Technisch Reglement wordt als noodsituatie beschouwd, elke situatie die vanwege\nde distributienetbeheerder een dringende en aangepaste tussenkomst vereist om de veilige en betrouwbare\nwerking van het distributienet te kunnen waarborgen en/of herstellen, en/of om mogelijke schade aan\npersonen en/of goederen te voorkomen.\nDe distributienetbeheerder rechtvaardigt deze interventie a posteriori bij distributienetgebruikers die bij\ndeze tussenkomst betrokken zijn."},{"id":"e11","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-12b10edbf746057a4d6472de","quote":"Behalve in noodsituaties informeert de netbeheerder de distributienetgebruiker zo spoedig mogelijk nadat\nhij een situatie als bedoeld in alinea 2 heeft vastgesteld. De distributienetbeheerder informeert de\ndistributienetgebruiker met name over het risico van opschorting van de toegang tot het distributienet."},{"id":"e12","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-e6b01b04d8242a70966e60da","quote":"Art. 1.17. Een distributienetgebruiker kan altijd een derde partij, zoals zijn toegangsgerechtigde,\nmachtigen om contact op te nemen en te communiceren met de distributienetbeheerder in het kader van\neen of meer procedures die in dit Technisch Reglement worden beschreven. Deze gemachtigde moet altijd\nkunnen aantonen dat hij gemachtigd is om te handelen in naam van de distributienetgebruiker. Alle\ncommunicatie van de distributienetbeheerder naar de distributienetgebruiker wordt dan geadresseerd aan\ndeze gemachtigde."},{"id":"e13","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-d3c53c6dfcc1507550003e08","quote":"Art. 4.35. §1. Als een toegangspunt uit meerdere servicepunten bestaat, heeft de opschorting van de\ntoegang betrekking op:\n- het volledige toegangspunt, als de opschorting van de toegang het primaire servicepunt betreft. In\ndit geval brengt de primaire distributienetgebruiker de betrokken secundaire\ndistributienetgebruikers op de hoogte van de opschorting en de reden daarvoor."},{"id":"e14","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-70e10bf337516a175e86fbe6","quote":"§2. De partij die haar verplichtingen opschort, brengt alle betrokken partijen op de hoogte van de redenen\nwaarom zij haar verplichtingen geheel of gedeeltelijk heeft opgeschort alsook, in de mate van het mogelijke,\nvan de verwachte duur van die opschorting.\nDe partij deelt die informatie zo snel mogelijk mee, en, in afwijking van Art. 1.15, via het\ncommunicatiemiddel dat zij het meest geschikt acht."},{"id":"e15","sourceId":"be-2001031386-faolex-fr","passageId":"p-2c8a64b381ce47dfabb888d6","quote":"Toute coupure effectuée sans l'autorisation du juge de paix sur la base du présent article"},{"id":"e16","sourceId":"be-2001031386-faolex-fr","passageId":"p-2c8a64b381ce47dfabb888d6","quote":"mesure d'information par lettre recommandée, mentionnant au consommateur les raisons précises qui ont\njustifié cette coupure, ainsi que la durée de celle-ci. Une copie de la lettre est adressée à Brugel."},{"id":"e17","sourceId":"be-2001031386-faolex-fr","passageId":"p-7dcc3d84890772f7a09e2b96","quote":"le gestionnaire du réseau de distribution l'avertit par lettre recommandée de la date à laquelle il a l'intention\nd'exécuter la coupure, au minimum trois semaines avant celle-ci."},{"id":"e18","sourceId":"be-2001031386-faolex-fr","passageId":"p-22e04de8f84fa6f1d65745fd","quote":"Tout intéressé saisit le Service des litiges après avoir vainement tenté d'obtenir satisfaction soit auprès de\nl'interlocuteur concerné, soit auprès du service de traitement des plaintes des fournisseurs et des gestionnaires\nde réseau."},{"id":"e19","sourceId":"be-2001031386-faolex-fr","passageId":"p-22e04de8f84fa6f1d65745fd","quote":"Les décisions du Service des litiges sont motivées et contraignantes."},{"id":"e20","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-cb29e0697dc669c84c7fa919","quote":"[In afwijking van alinea 2 kan correspondentie van dezelfde aard, gepubliceerd in het kader van een\nalgemene informatie of automatisch aangemaakt in de systemen in het kader van een marktproces,\nverzonden aan meer dan honderd geadresseerden"},{"id":"e21","sourceId":"be-2001031386-faolex-fr","passageId":"p-2c8a64b381ce47dfabb888d6","quote":"[1 Cette disposition n'est pas d'application lorsque la coupure est requise au motif que la sécurité des biens ou\ndes personnes, ou le bon fonctionnement du réseau de distribution est gravement menacé."},{"id":"e22","sourceId":"be-2001031386-faolex-fr","passageId":"p-2c8a64b381ce47dfabb888d6","quote":"lorsque le gestionnaire du réseau de distribution est chargé par un fournisseur de couper un point\nde prélèvement non couvert par un contrat ou non fourni par défaut, il prend les mesures nécessaires pour\nvérifier la présence éventuelle d'un client final et l'invite à régulariser sa situation contractuelle dans les quarante\njours."},{"id":"e23","sourceId":"be-2001031386-faolex-fr","passageId":"p-2c8a64b381ce47dfabb888d6","quote":"A défaut de régularisation de la part du client final dans le délai de quarante\njours ou dès que l'absence d'un client final est confirmée, l'autorisation du juge de paix pour la coupure n'est plus\nrequise."},{"id":"e24","sourceId":"be-2001031386-faolex-fr","passageId":"p-22e04de8f84fa6f1d65745fd","quote":"Dès lors que le Service des litiges décide de poursuivre le traitement de la plainte, conformément à son\nrèglement intérieur, sa saisine a un effet suspensif."},{"id":"e25","sourceId":"be-2001031386-faolex-fr","passageId":"p-22e04de8f84fa6f1d65745fd","quote":"En cas d'urgence, et lorsque le requérant fait valoir un risque de préjudice grave et difficilement réparable, le\nService peut prendre des mesures provisoires contraignantes."},{"id":"e26","sourceId":"be-2001031386-faolex-fr","passageId":"p-2c8a64b381ce47dfabb888d6","quote":"§ 4. Aucune coupure d'électricité [1 sur un point de fourniture alimentant une résidence principale ou à\nutilisation principalement]1 domestique ne peut être effectuée sans l'autorisation du juge de paix."},{"id":"e27","sourceId":"be-2001031386-faolex-fr","passageId":"p-2c8a64b381ce47dfabb888d6","quote":"Ces mesures consistent en une enquête administrative suivie, en cas de non régularisation par le client\nfinal, d'une courte enquête sur place."},{"id":"e28","sourceId":"be-2001031386-faolex-fr","passageId":"p-58faa581f1f81143d89b6251","quote":"[3 Lorsque le gestionnaire du réseau de distribution est chargé par un fournisseur de couper un point de\nprélèvement non couvert par un contrat ou non fourni par défaut, et qu'il résulte de l'enquête administrative ou\nde l'enquête sur place visée à l'alinéa 4 que le client final est le dernier occupant connu du gestionnaire du réseau\nde distribution, le gestionnaire du réseau de distribution ne coupe pas le point de prélèvement et demande au\nfournisseur d'annuler la demande de coupure. Le gestionnaire du réseau de distribution en informe Brugel.]3"},{"id":"e29","sourceId":"be-2001031386-faolex-fr","passageId":"p-d6a998ce8f697bdfe8666d9f","quote":"la coupure d'un ménage ne peut intervenir pendant la période\nhivernale, période durant laquelle la fourniture à charge du ménage est assurée par le fournisseur de dernier\nressort."},{"id":"e30","sourceId":"be-2001031386-faolex-fr","passageId":"p-d6a998ce8f697bdfe8666d9f","quote":"Cette interdiction de coupure d'un ménage concerne les demandes de\ncoupure sur autorisation du juge de paix et les demandes de coupure d'un point de prélèvement pour lequel le\ncontrat arrive à terme durant la période hivernale. Cette interdiction de coupure ne concerne pas les coupures\npour raisons de sécurité."},{"id":"e31","sourceId":"be-2001031386-faolex-fr","passageId":"p-d6a998ce8f697bdfe8666d9f","quote":"- [3 Sans préjudice de l'article 25sexies, § 4"},{"id":"e32","sourceId":"be-2001031386-faolex-fr","passageId":"p-d6a998ce8f697bdfe8666d9f","quote":"Il peut exceptionnellement prolonger la période hivernale au-delà\ndu 31 mars si le climat l'exige [3 ou dans un cas de force majeure]3."},{"id":"e33","sourceId":"be-2001031386-faolex-fr","passageId":"p-d788bbd42dae8b35cd2d2b20","quote":"78° période hivernale : période comprise entre le 1er octobre et le 31 mars"},{"id":"e34","sourceId":"be-2001031386-faolex-fr","passageId":"p-3f706822b113f413cccf6141","quote":"A l'échéance du délai de douze mois et en l'absence de contrat de fourniture pour le point de prélèvement\nconcerné ou de renouvellement du droit à la fourniture garantie, le gestionnaire du réseau de distribution\nprocède à la coupure du point de prélèvement concerné. La coupure d'un ménage en vertu du présent\nparagraphe ne peut intervenir pendant la période hivernale conformément au paragraphe 6."},{"id":"e35","sourceId":"be-2001031386-faolex-fr","passageId":"p-a123941742dd12c450ab7efe","quote":"En ce qui concerne les contrats de fourniture d'électricité destinés exclusivement à\nl'approvisionnement électrique d'un point de recharge, les obligations de service public reprises dans l'article\n25quater, alinéa 4, et dans les articles 25sexies, 25septies, 25octies, 25decies, 25undecies et 25tredies ne\ns'appliquent pas ]1"},{"id":"e36","sourceId":"be-2001031386-faolex-fr","passageId":"p-7dcc3d84890772f7a09e2b96","quote":"Dans tous les cas, l'utilisateur est obligatoirement informé des raisons de cette intervention."}],"actor":{"text":"The distribution network operator, towards the network user concerned. If the user has authorised a third party for its communication with the operator in a procedure of the regulation, the operator addresses its communications to that third party (art. 1.17).","evidenceIds":["e1","e2","e12"]},"action":{"text":"Give the reasons for the decision; where changes to the user's installations or connection are needed to restore access, inform the user of this.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Access is suspended under § 1.","evidenceIds":["e3"]},{"text":"Form: every notification or communication under the regulation is in writing, in accordance with the Ordinance of 13 February 2014 on electronic communication, unless a contrary stipulation (Dutch) or provision (French) applies. The operator's correspondence names a contact person who can give more information about the file; mail of the same kind to more than one hundred addressees may give only general contact details, but only if it is general information or generated automatically in a market process (art. 1.15, § 1).","evidenceIds":["e7","e8","e20"]},{"text":"If the suspension concerns the primary service point of an access point with several service points, the primary network user passes on the suspension and its reason to the secondary users concerned (art. 4.35, § 1).","evidenceIds":["e13"]},{"text":"Under the Ordinance (text to 18 February 2025), the consumer is told the precise reasons and the duration by registered letter, with a copy to Brugel, for every cut made without permission of the justice of the peace on the basis of art. 25sexies, § 4. That paragraph forbids a cut without that permission at a point that supplies a main residence or is mainly for domestic use. It names these cases in which the permission is not needed: a serious threat to the safety of property or persons or to the proper working of the network; and a cut that a supplier asks for at a point without a contract, once the final customer has not regularised the situation within forty days of the operator's invitation or it is confirmed that there is no final customer. The next conditions state the limits on such a cut. Whether a suspension under art. 4.34 always counts as such a cut is UNKNOWN.","evidenceIds":["e15","e16","e21","e22","e23","e26"]},{"text":"Remedy: after first trying to settle the matter with the operator, an interested person can go to the disputes service of Brugel, whose decisions are reasoned and binding. Once the service decides to go on with the complaint, under its internal rules, bringing the case has suspensive effect; in an emergency, where the applicant shows a risk of serious harm that is hard to repair, it may take binding provisional measures (Ordinance, art. 30novies, § 2, text to 18 February 2025).","evidenceIds":["e18","e19","e24","e25"]},{"text":"Limit on a cut at a point without a contract (Ordinance, art. 25sexies, § 4, text to 18 February 2025): the operator first makes an administrative inquiry and, if the customer does not regularise, a short inquiry on the spot. If either shows that the final customer is the last occupant known to the operator, the operator does not cut off the point, asks the supplier to cancel the request and informs Brugel.","evidenceIds":["e27","e28"]},{"text":"Winter period (Ordinance, arts. 2, 78° and 25octies, § 6, text to 18 February 2025): a household is not cut off from 1 October to 31 March, a period the Government may extend, except for safety reasons. The ban is said to concern cuts with permission of the justice of the peace and cuts at a point whose contract ends during the winter period, and it applies without prejudice to art. 25sexies, § 4. Whether it also covers a point whose contract ended before the winter period is UNKNOWN.","evidenceIds":["e29","e30","e31","e33","e32"]},{"text":"Other cut of a household in the Ordinance (art. 25octies, § 9, text to 18 February 2025): when the guaranteed supply ends after twelve months without a supply contract or a renewal, the operator cuts off the point, but not in the winter period. The paragraph names no permission of the justice of the peace; whether art. 25sexies, § 4 still requires one is UNKNOWN.","evidenceIds":["e34"]},{"text":"Remote closing of a smart meter (Ordinance, art. 26decies, text to 18 February 2025): if the user did not ask for the closing, the operator warns the user by registered letter of the intended date at least three weeks ahead. The article ends by saying that the user must in all cases be told the reasons for 'this intervention'; that sentence follows the rule on other remote acts, so whether it also covers a remote closing is UNKNOWN.","evidenceIds":["e17","e36"]},{"text":"Scope: arts. 25sexies and 25octies of the Ordinance do not apply to supply contracts meant only for a charging point (art. 25ter/1, printed as 'Art. 25te/1' in the archived copy; text to 18 February 2025).","evidenceIds":["e35"]}],"exceptions":[{"text":"In urgent cases information may be given orally; it is then confirmed in writing as soon as possible (art. 1.15, § 2).","evidenceIds":["e9"]},{"text":"A party that suspends its own obligations because of an emergency gives the reasons by the means of communication it finds most suitable, by derogation from art. 1.15 (art. 1.48, § 2). The text does not say that this covers a decision to suspend a user's access.","evidenceIds":["e14"]}],"timing":[{"text":"The reasons are given as soon as possible; no number of days is set.","evidenceIds":["e1","e2"]},{"text":"Emergency: the operator justifies its urgent intervention afterwards to the network users involved (art. 1.44, § 1).","evidenceIds":["e10"]},{"text":"Suspension under art. 3.20 (harmful effects of the user's installations): except in an emergency, the operator informs the user as soon as possible after finding the situation, including of the risk of suspension. The text does not say that this replaces the reasons for the decision.","evidenceIds":["e11"]},{"text":"In force since 1 April 2024. The coordinated text at 1 April 2026 marks no change to this provision.","evidenceIds":["e4","e5","e6"]}],"limitations":["Text basis: the coordinated versions updated to 1 April 2026, Dutch from Brugel and French from Sibelga. They are coordinations, not the Gazette text. They mark changes by Brugel decisions 305 (2024) and 380 (2026) with brackets; no bracket stands in art. 4.34. The Gazette of 18 March 2024 (archived PDF, pages 32521-32522 in Dutch and 32696-32697 in French) has no usable text layer; its page images were read by eye by the author and show the same rule. The binding text cannot be quoted by the index.","The Ordinance of 19 July 2001 on the Brussels electricity market was read in an archived secondary copy (be-2001031386-faolex-fr): a French print of the Justel page with changes up to 18 February 2025, without the contents of annexes 2 to 6. The Dutch text, equally authentic, is not archived. What this record takes from the Ordinance is the text of that date; later changes were not checked, so its current applicability is UNKNOWN. Its chapter on compensation (arts. 32bis and following) was not analysed for this rule.","The conditions taken from the Ordinance cover cuts without permission of the justice of the peace. The steps a supplier must follow before asking for that permission (arts. 25sexies to 25octies) are not stated here. The grounds for suspension are in lk-3564fd64-75b1-475a-93a3-6018870a2914.","Outside emergencies the paragraph does not say whether the reasons must come before the suspension. Formal notices that must come first under arts. 1.39, 1.46, 3.90 and 3.92 are in record lk-3564fd64-75b1-475a-93a3-6018870a2914. Other means of appeal than the disputes service were not researched.","Art. 1.15, § 1 opens with \"Behoudens andersluidend beding\" in Dutch and \"Sauf disposition contraire\" in French. Whether an agreement alone can set aside the written form is therefore not settled. The Ordinance of 13 February 2014 was not read.","The 2018 rule (art. 173, record lk-0f34bbf3-aa94-463e-917d-c49eef4ef87d) was repealed from 1 April 2024.","LR5 improvement 2026-12-24: added the written form and the exception for urgent cases (art. 1.15), the later justification in an emergency (art. 1.44), the prior information under art. 3.20, the derogation of art. 1.48, communication to an authorised third party (art. 1.17) and to secondary users (art. 4.35). The earlier text said that no form was stated.","LR5 improvement 2026-12-24: the added articles were compared in Dutch and French in the coordinated texts and with the page images of the Gazette of 18 March 2024 (PDF pages 22-24, 41, 43, 64 and 101 in Dutch, 196, 198, 216, 218, 239 and 277 in French), which say the same in substance; only the bulk-mail exception of art. 1.15 was reworded later.","Research record only: not legal advice, no executable rule, no compliance conclusion or government submission. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e4","e5"],"note":"Brugel decision 259 of 21 February 2024, arts. 2-3: the regulation replaces all earlier versions from 1 April 2024."},"applicationUntil":{"status":"UNKNOWN","note":"No end date is stated in the coordinated text at 1 April 2026."},"verifiedOn":"2026-12-29"},"relationships":[{"type":"DEPENDS_ON","target":"lk-3564fd64-75b1-475a-93a3-6018870a2914","evidenceIds":["e3"],"note":"Applies to a suspension of access decided under § 1."}],"lifecycle":{"state":"ACTIVE","reason":"New record for issue #630; the older record on the 2018 regulation describes repealed law."}}
```

## lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1

- inputSha256: `3f4df9a6e773e845aa74086a042dc2714711d69c2b9230a2d942d56f0f58523d`
- dependencyDigests: `{}`
- passages: subcontracting-act-2024-05-15/p-1ae8874e7bd71226e0701f79 (context), subcontracting-act-2024-05-15/p-cb1643e119db2f18ea0fb3c0 (cited), subcontracting-act-2024-05-15/p-1deed6bd109dfc19ea25614a (cited), subcontracting-act-2024-05-15/p-281147da8d5991ef81f293d4 (cited), subcontracting-act-2024-05-15/p-ee8edb3763b03a3aeaf9a89a (context), employment-contracts-act-1978-recopy-2026-12/p-f10374f34bbefefe08db081d (context), employment-contracts-act-1978-recopy-2026-12/p-f15a9a60a7cea4e37ef7aab0 (cited), employment-contracts-act-1978-recopy-2026-12/p-e0939b533a03a3e41ab1caf9 (context), unified-status-act-2013-12-26/p-8625fb7fc8534d711469c8a2 (context), unified-status-act-2013-12-26/p-feaec25a417a101fad006eb9 (cited), unified-status-act-2013-12-26/p-b11c385528a7dd98e713336d (context), employment-contracts-act-1978-recopy-2026-12/p-045c7c94a290f9f00d18b0c7 (context), employment-contracts-act-1978-recopy-2026-12/p-3efe4ea3dd606134099805c9 (cited), employment-contracts-act-1978-recopy-2026-12/p-f0f3a4fa988681b7b50f1bcc (context), labour-act-2026-05-18/p-1716dd217ba265e7c67b0859 (context), labour-act-2026-05-18/p-f8b8c21d2b3ecefc6036adf2 (cited), labour-act-2026-05-18/p-133366f3c17fbe7a268d210a (context), labour-act-2026-05-18/p-30d26be42ffcabbbb390ff23 (context), labour-act-2026-05-18/p-8a0f7a3ef613eb49b427f769 (cited), labour-act-2026-05-18/p-7ae0356ddb5dfc79a6e21ecd (context), be-2025203331-gazette-article/p-3926df5d77a4429539b5393e (context), be-2025203331-gazette-article/p-6eb5cd030bb310d00067a6c0 (cited), be-2025203331-gazette-article/p-9162b00b88610d01ed0beecc (context), fod-waso-employment-contracts-amounts-2027-01-01/p-80f6f83ad1912dfdac96436c (context), fod-waso-employment-contracts-amounts-2027-01-01/p-06f48c8987dbcf5aee2aa5f6 (cited), fod-waso-employment-contracts-amounts-2027-01-01/p-6bd786f05c48a80be7fbe324 (context), subcontracting-act-2024-05-15/p-576f7660a80cc9ea97f6c8cf (cited), subcontracting-act-2024-05-15/p-36af735a326828024168b48d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1","kind":"amendment","title":"Employment Contracts Act art. 39ter (replaced): EUR 1,800 (base amount, indexed yearly) employability budget for dismissed employees with a notice of at least 30 weeks (Act of 15 May 2024, art. 139)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"subcontracting-act-2024-05-15","passageId":"p-cb1643e119db2f18ea0fb3c0","quote":"Wanneer een werknemer bij ontslag gegeven door de werkgever recht heeft op een opzeggingstermijn die, berekend overeenkomstig de bepalingen van deze wet, theoretisch minstens 30 weken bedraagt op het ogenblik van het door de werkgever gegeven ontslag, heeft hij recht op een eenmalig forfaitair budget van 1.800 euro"},{"id":"e2","sourceId":"subcontracting-act-2024-05-15","passageId":"p-cb1643e119db2f18ea0fb3c0","quote":"Het in dit artikel bedoelde budget wordt gefinancierd door middel van de werkgeversbijdragen die verschuldigd zijn op het theoretische gedeelte van de opzeggingstermijn dat meer bedraagt dan twee derden van de opzeggingstermijn, met een minimum evenwel van 26 weken"},{"id":"e3","sourceId":"subcontracting-act-2024-05-15","passageId":"p-cb1643e119db2f18ea0fb3c0","quote":"heeft hij vanaf het begin van de opzeggingstermijn het recht om, met behoud van loon, van het werk afwezig te zijn om de inzetbaarheidsverhogende maatregelen te volgen"},{"id":"e4","sourceId":"subcontracting-act-2024-05-15","passageId":"p-cb1643e119db2f18ea0fb3c0","quote":"De bepalingen van dit artikel zijn niet van toepassing op de werknemers die worden ontslagen in het kader van een herstructurering"},{"id":"e5","sourceId":"subcontracting-act-2024-05-15","passageId":"p-281147da8d5991ef81f293d4","quote":"tot een maximumbedrag dat overeenstemt met het eenmalig forfaitair budget"},{"id":"e6","sourceId":"subcontracting-act-2024-05-15","passageId":"p-cb1643e119db2f18ea0fb3c0","quote":"heeft de werknemer die in toepassing van artikel 37/13 een transitietraject volgt, tijdens de duurtijd van dit transitietraject niet het recht om met behoud van loon van het werk afwezig te zijn om inzetbaarheidsbevorderende maatregelen te volgen."},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f15a9a60a7cea4e37ef7aab0","quote":"heeft hij recht op een eenmalig forfaitair budget van 1.800 euro met het oog op het volgen en bekostigen van inzetbaarheidsbevorderende maatregelen."},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f15a9a60a7cea4e37ef7aab0","quote":"(1)<W 2024-05-15/19, art. 139, 116; Inwerkingtreding : 01-04-2025>"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f15a9a60a7cea4e37ef7aab0","quote":"(2)<W 2026-05-18/10, art. 10, 119; Inwerkingtreding : 11-06-2026>"},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f15a9a60a7cea4e37ef7aab0","quote":"Wanneer de werknemer is ontslagen met toepassing van een opzeggingsvergoeding, dient hij zich beschikbaar te houden om de inzetbaarheidsbevorderende maatregelen te volgen die hem worden voorgesteld."},{"id":"e11","sourceId":"unified-status-act-2013-12-26","passageId":"p-feaec25a417a101fad006eb9","quote":"Per bedrijfstak dient tegen uiterlijk 1 januari 2019 in het paritair comit"},{"id":"e12","sourceId":"unified-status-act-2013-12-26","passageId":"p-feaec25a417a101fad006eb9","quote":"voor het resterende derde, maatregelen die de inzetbaarheid van de werknemer op de arbeidsmarkt verhogen."},{"id":"e13","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1deed6bd109dfc19ea25614a","quote":"In artikel 131, tweede lid, van dezelfde wet, laatstelijk gewijzigd bij de wet van 5 november 2023, worden de woorden"},{"id":"e14","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3efe4ea3dd606134099805c9","quote":"evenals het budget bepaald door of krachtens artikel 39ter"},{"id":"e15","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3efe4ea3dd606134099805c9","quote":"aangepast aan het indexcijfer van de conventionele lonen voor bedienden van het derde trimester overeenkomstig de volgende formule"},{"id":"e16","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3efe4ea3dd606134099805c9","quote":"De nieuwe bedragen worden in het Belgisch Staatsblad bekendgemaakt. Zij treden in werking op 1 januari van het jaar dat volgt op dat van hun aanpassing."},{"id":"e17","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3efe4ea3dd606134099805c9","quote":"(4)<W 2024-05-15/19, art. 140, 116; Inwerkingtreding : 01-04-2025>"},{"id":"e18","sourceId":"subcontracting-act-2024-05-15","passageId":"p-cb1643e119db2f18ea0fb3c0","quote":"of op de met dat gedeelte overeenstemmende opzeggingsvergoeding"},{"id":"e19","sourceId":"labour-act-2026-05-18","passageId":"p-f8b8c21d2b3ecefc6036adf2","quote":"in paragraaf 2, tweede lid, worden de woorden \"op het loon\" opgeheven;"},{"id":"e20","sourceId":"labour-act-2026-05-18","passageId":"p-f8b8c21d2b3ecefc6036adf2","quote":"in paragraaf 5 worden de woorden \"binnen een termijn van twee jaar te rekenen vanaf de inwerkingtreding ervan\" vervangen door de woorden \"voor 1 juni 2026\"."},{"id":"e21","sourceId":"labour-act-2026-05-18","passageId":"p-8a0f7a3ef613eb49b427f769","quote":"Inwerkingtreding : 11 juni 2026"},{"id":"e22","sourceId":"be-2025203331-gazette-article","passageId":"p-6eb5cd030bb310d00067a6c0","quote":"Op 1 januari 2026 wordt bijgevolg het bedrag van:"},{"id":"e23","sourceId":"be-2025203331-gazette-article","passageId":"p-6eb5cd030bb310d00067a6c0","quote":"d) 1.800 EUR, bedoeld bij het artikel 39ter (dat overeenstemt met een basisbedrag van 666,67 EUR op 1 januari 1985) op 1.840 EUR gebracht."},{"id":"e24","sourceId":"fod-waso-employment-contracts-amounts-2027-01-01","passageId":"p-06f48c8987dbcf5aee2aa5f6","quote":"wordt op 01/01/2027 op 1.892 EUR gebracht"},{"id":"e25","sourceId":"subcontracting-act-2024-05-15","passageId":"p-576f7660a80cc9ea97f6c8cf","quote":"Art. 143. Dit hoofdstuk treedt in werking op de door de Koning te bepalen datum en uiterlijk op 1 april 2025, en is van toepassing op de ontslagen die zich voordoen vanaf die datum."},{"id":"e26","sourceId":"subcontracting-act-2024-05-15","passageId":"p-281147da8d5991ef81f293d4","quote":"de terugbetaling verzekeren, onder de voorwaarden en modaliteiten bepaald door de Koning, van het bedrag van de effectief gemaakte kosten van de inzetbaarheidsbevorderende maatregelen"},{"id":"e27","sourceId":"subcontracting-act-2024-05-15","passageId":"p-281147da8d5991ef81f293d4","quote":"Worden uitgesloten van het toepassingsgebied van de terugbetaling bedoeld in § 1, derde lid, zh):\n1° kosten met betrekking tot maatregelen die werden gevolgd door werknemers die werden ontslagen in het kader van een herstructurering, bedoeld bij artikel 31 van de wet van 23 december 2005 betreffende het generatiepact;\n2° kosten die ten laste worden genomen door een andere publieke instelling overeenkomstig een bepaling voorzien bij of krachtens een wet, decreet of ordonnantie;\n3° de kosten met betrekking tot een procedure van outplacement bedoeld in artikel 6, § 1, IX, 12° van de besluitwet van 8 augustus 1980 tot hervorming der instellingen."}],"actor":{"text":"An employee dismissed by the employer with a theoretical notice period of at least 30 weeks.","evidenceIds":["e1"]},"action":{"text":"Is entitled to a one-off flat budget for employability-enhancing measures (EUR 1,800 base amount, indexed yearly; see quantities), financed by employer contributions on part of the notice period; the National Employment Office reimburses actual costs up to that budget, under conditions and rules set by the King.","evidenceIds":["e1","e2","e5","e26"]},"conditions":[{"text":"Where notice is worked, the employee may be absent with pay from the start of the notice period to follow the measures.","evidenceIds":["e3"]},{"text":"An employee dismissed with an indemnity in lieu of notice must remain available for the employability measures offered, until starting a new employment or self-employed activity (art. 39ter, § 3, fourth paragraph, consolidated text).","evidenceIds":["e10"]},{"text":"History: the earlier art. 39ter, inserted by art. 92 of the unified-status Act of 26 December 2013, asked each sector to provide by collective agreement, by 1 January 2019 at the latest, a dismissal package of two thirds notice and one third employability measures for a notice of at least 30 weeks; the Act of 15 May 2024 replaced it by the flat budget.","evidenceIds":["e11","e12"]}],"exceptions":[{"text":"Not applicable to employees dismissed in a restructuring under art. 31 of the Act of 23 December 2005.","evidenceIds":["e4"]},{"text":"An employee who follows a transition trajectory under art. 37/13 has no right to paid absence for these measures during that trajectory (§ 3, third paragraph).","evidenceIds":["e6"]},{"text":"Excluded from the reimbursement (Act of 15 May 2024, art. 141, inserting § 1nonies in art. 7 of the Decree-Law of 28 December 1944): costs of measures followed by workers dismissed in a restructuring under art. 31 of the Act of 23 December 2005; costs borne by another public institution under a rule laid down by or under an act, decree or ordinance; and costs of an outplacement procedure as meant in art. 6, § 1, IX, 12° of the law of 8 August 1980 on institutional reform.","evidenceIds":["e27"]}],"timing":[{"text":"Art. 39ter in this wording is in force from 1 April 2025 (Justel annotation to the consolidated Employment Contracts Act, updated to 15 June 2026); the Act of 18 May 2026 (labour provisions, art. 10, in force 11 June 2026) changed only § 2, second paragraph, and the date of the evaluation in § 5: in § 2, second paragraph, it deleted the words 'op het loon', so the text no longer says that the employer contributions for the part of a worked notice above two thirds are withheld 'on the wage' (the French text replaces 'déduites' by 'retenues'), and in § 5 it replaced the two-year evaluation term by 'voor 1 juni 2026'.","evidenceIds":["e8","e9","e19","e20"]},{"text":"The article applies to dismissals that take place from 1 April 2025 (Act of 15 May 2024, art. 143).","evidenceIds":["e25","e8"]}],"quantities":[{"text":"EUR 1,800 is the base amount of the budget in art. 39ter, § 1 (the King may change it). It is financed by the employer contributions due on the part of the theoretical notice that exceeds two thirds of the notice, that threshold being at least 26 weeks (so the part above two thirds of the notice or above 26 weeks, whichever of the two is longer), or on the matching part of an indemnity in lieu of notice.","evidenceIds":["e1","e2","e7","e18"]},{"text":"Yearly indexation: art. 131, second and third paragraphs, of the Employment Contracts Act, as amended by art. 140 of the Act of 15 May 2024 (in force 1 April 2025), adjusts the budget determined by or under art. 39ter, § 1, every year to the index of conventional wages of white-collar workers of the third quarter; the new amounts are published in the Belgian Official Gazette and apply from 1 January of the year after their adjustment. From 1 January 2026 it is EUR 1,840 (the Belgian Official Gazette notice of 13 November 2025 (NUMAC 2025203331)). From 1 January 2027 the FOD WASO (official information, not law) gives EUR 1,892, referring to the Belgian Official Gazette of 30 November 2026; that notice is not archived, so the legal basis for 2027 is UNKNOWN here.","evidenceIds":["e13","e14","e15","e16","e17","e22","e23","e24"]}],"limitations":["Sources: the amending Act of 15 May 2024 (Belgian Official Gazette of 21 June 2024) and the consolidated Employment Contracts Act, both from Justel. The consolidated text shows the replaced art. 39ter in force from 1 April 2025 and one later amendment, by art. 10 of the Act of 18 May 2026 on labour provisions. The quotations from the Act of 3 July 1978 cite the fresh official Justel copy (employment-contracts-act-1978-recopy-2026-12), because the earlier archived file has permanently lost characters.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","Relevant only if Flie records absences during notice; Flie does not compute notice periods.","Neighbouring rules not used as evidence here: CBA 82 and the Act of 5 September 2001 (nlc-cba-82-outplacement-45-plus, employment-rate-outplacement-act-2001-09-05) concern the separate outplacement right, which art. 39ter names as one possible measure. The Act of 3 June 2026 on notice periods (notice-periods-act-2026-06-03, in force 1 August 2026) changes notice scales for short seniority only, not art. 39ter or its threshold of 30 weeks.","The Gazette notice of 13 November 2025 gives EUR 666.67 as the base amount of the budget on 1 January 1985. Art. 131, fourth paragraph, defines the base amount as the amount in force on 1 January 1985 and the starting index as that of the third quarter of 1984.","Art. 39ter, § 2, no longer says on what the contributions for the last part of a worked notice are withheld. Who bears them after that deletion is not stated in the archived text and is not recorded as a claim.","The rules on reimbursement are read in the amending Act of 15 May 2024. The consolidated Decree-Law of 28 December 1944, later changes to it and the royal decree that sets the conditions were not read for this record."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-11","evidenceIds":["e9","e8","e21"],"note":"Start of the latest wording that this record states: art. 10 of the Act of 18 May 2026 changed § 2 and § 5 of art. 39ter. The right to the budget of EUR 1,800 and its yearly indexation are older: they apply from 1 April 2025, to dismissals from that date (art. 143 of the Act of 15 May 2024; Justel)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-29"}}
```

## lk-92a95cf9-b547-4644-a79b-cd465c07e596

- inputSha256: `c706e698d9cba173ac223fac7481a86102fd09c3d958e4fcde58cd8f6512f561`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978-recopy-2026-12/p-f10374f34bbefefe08db081d (context), employment-contracts-act-1978-recopy-2026-12/p-f15a9a60a7cea4e37ef7aab0 (cited), employment-contracts-act-1978-recopy-2026-12/p-e0939b533a03a3e41ab1caf9 (context), employment-contracts-act-1978-recopy-2026-12/p-045c7c94a290f9f00d18b0c7 (context), employment-contracts-act-1978-recopy-2026-12/p-3efe4ea3dd606134099805c9 (cited), employment-contracts-act-1978-recopy-2026-12/p-f0f3a4fa988681b7b50f1bcc (context), be-2025203331-gazette-article/p-3926df5d77a4429539b5393e (context), be-2025203331-gazette-article/p-6eb5cd030bb310d00067a6c0 (cited), be-2025203331-gazette-article/p-9162b00b88610d01ed0beecc (context), fod-waso-employment-contracts-amounts-2027-01-01/p-80f6f83ad1912dfdac96436c (context), fod-waso-employment-contracts-amounts-2027-01-01/p-06f48c8987dbcf5aee2aa5f6 (cited), fod-waso-employment-contracts-amounts-2027-01-01/p-6bd786f05c48a80be7fbe324 (context), subcontracting-act-2024-05-15/p-ee8edb3763b03a3aeaf9a89a (context), subcontracting-act-2024-05-15/p-576f7660a80cc9ea97f6c8cf (cited), subcontracting-act-2024-05-15/p-36af735a326828024168b48d (context), labour-act-2026-05-18/p-1716dd217ba265e7c67b0859 (context), labour-act-2026-05-18/p-f8b8c21d2b3ecefc6036adf2 (cited), labour-act-2026-05-18/p-133366f3c17fbe7a268d210a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-92a95cf9-b547-4644-a79b-cd465c07e596","kind":"financial","title":"Employability budget (EUR 1,800 base amount, indexed yearly) for workers dismissed by the employer with a theoretical notice of at least 30 weeks, financed by employer contributions on the part of the theoretical notice beyond two thirds of it and in any case beyond 26 weeks (Employment Contracts Act, art. 39ter, since 1 April 2025)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f15a9a60a7cea4e37ef7aab0","quote":"theoretisch minstens 30 weken bedraagt op het ogenblik van het door de werkgever gegeven ontslag, heeft hij recht op een eenmalig forfaitair budget van 1.800 euro"},{"id":"e2","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f15a9a60a7cea4e37ef7aab0","quote":"dat meer bedraagt dan twee derden van de opzeggingstermijn, met een minimum evenwel van 26 weken"},{"id":"e3","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f15a9a60a7cea4e37ef7aab0","quote":"heeft hij vanaf het begin van de opzeggingstermijn het recht om, met behoud van loon, van het werk afwezig te zijn om de inzetbaarheidsverhogende maatregelen te volgen"},{"id":"e4","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f15a9a60a7cea4e37ef7aab0","quote":"De bepalingen van dit artikel zijn niet van toepassing op de werknemers die worden ontslagen in het kader van een herstructurering"},{"id":"e5","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f15a9a60a7cea4e37ef7aab0","quote":"dient daartoe een aanvraag in bij de Rijksdienst voor Arbeidsvoorziening overeenkomstig de door de Koning vastgestelde modaliteiten."},{"id":"e6","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f15a9a60a7cea4e37ef7aab0","quote":"De Rijksdienst voor Sociale Zekerheid houdt deze werkgeversbijdragen in en stort deze door naar de Rijksdienst voor Arbeidsvoorziening"},{"id":"e7","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f15a9a60a7cea4e37ef7aab0","quote":"(1)<W 2024-05-15/19, art. 139, 116; Inwerkingtreding : 01-04-2025>"},{"id":"e8","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3efe4ea3dd606134099805c9","quote":"evenals het budget bepaald door of krachtens artikel 39ter"},{"id":"e9","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3efe4ea3dd606134099805c9","quote":"aangepast aan het indexcijfer van de conventionele lonen voor bedienden van het derde trimester overeenkomstig de volgende formule"},{"id":"e10","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3efe4ea3dd606134099805c9","quote":"De nieuwe bedragen worden in het Belgisch Staatsblad bekendgemaakt. Zij treden in werking op 1 januari van het jaar dat volgt op dat van hun aanpassing."},{"id":"e11","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-3efe4ea3dd606134099805c9","quote":"(4)<W 2024-05-15/19, art. 140, 116; Inwerkingtreding : 01-04-2025>"},{"id":"e12","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f15a9a60a7cea4e37ef7aab0","quote":"(2)<W 2026-05-18/10, art. 10, 119; Inwerkingtreding : 11-06-2026>"},{"id":"e13","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f15a9a60a7cea4e37ef7aab0","quote":"de werknemer die in toepassing van artikel 37/13 een transitietraject volgt, tijdens de duurtijd van dit transitietraject niet het recht om met behoud van loon van het werk afwezig te zijn"},{"id":"e14","sourceId":"be-2025203331-gazette-article","passageId":"p-6eb5cd030bb310d00067a6c0","quote":"Op 1 januari 2026 wordt bijgevolg het bedrag van:"},{"id":"e15","sourceId":"be-2025203331-gazette-article","passageId":"p-6eb5cd030bb310d00067a6c0","quote":"d) 1.800 EUR, bedoeld bij het artikel 39ter (dat overeenstemt met een basisbedrag van 666,67 EUR op 1 januari 1985) op 1.840 EUR gebracht."},{"id":"e16","sourceId":"fod-waso-employment-contracts-amounts-2027-01-01","passageId":"p-06f48c8987dbcf5aee2aa5f6","quote":"wordt op 01/01/2027 op 1.892 EUR gebracht"},{"id":"e17","sourceId":"subcontracting-act-2024-05-15","passageId":"p-576f7660a80cc9ea97f6c8cf","quote":"Art. 143. Dit hoofdstuk treedt in werking op de door de Koning te bepalen datum en uiterlijk op 1 april 2025, en is van toepassing op de ontslagen die zich voordoen vanaf die datum."},{"id":"e18","sourceId":"employment-contracts-act-1978-recopy-2026-12","passageId":"p-f15a9a60a7cea4e37ef7aab0","quote":"Wanneer de werknemer is ontslagen met toepassing van een opzeggingsvergoeding, dient hij zich beschikbaar te houden om de inzetbaarheidsbevorderende maatregelen te volgen die hem worden voorgesteld. Deze verplichting voor de werknemer vervalt van zodra de werknemer een nieuwe arbeidsrelatie aangaat of een zelfstandige beroepsbezigheid ontplooit."},{"id":"e19","sourceId":"labour-act-2026-05-18","passageId":"p-f8b8c21d2b3ecefc6036adf2","quote":"1° in paragraaf 2, tweede lid, worden de woorden \"op het loon\" opgeheven;\n2° in paragraaf 2, tweede lid, wordt in de Franse tekst het woord \"déduites\" vervangen door het woord \"retenues\";\n3° in paragraaf 5 worden de woorden \"binnen een termijn van twee jaar te rekenen vanaf de inwerkingtreding ervan\" vervangen door de woorden \"voor 1 juni 2026\"."}],"actor":{"text":"Worker dismissed by the employer with a theoretical notice of at least 30 weeks.","evidenceIds":["e1"]},"action":{"text":"Is entitled to a one-off budget for employability measures, requested from the RVA/ONEM; may be absent with pay during notice to follow the measures.","evidenceIds":["e1","e3","e5"]},"conditions":[{"text":"A worker dismissed with an indemnity in lieu of notice must stay available to follow the employability measures offered; the duty ends when the worker starts a new employment relationship or a self-employed activity (art. 39ter, § 3, fourth paragraph).","evidenceIds":["e18"]}],"exceptions":[{"text":"Not for dismissals in a restructuring under the Generation Pact Act.","evidenceIds":["e4"]},{"text":"No paid absence for these measures during a transition path under art. 37/13 (§ 3, third paragraph).","evidenceIds":["e13"]}],"timing":[{"text":"Article 39ter in this wording was replaced by the Act of 15 May 2024, art. 139, in force 1 April 2025 per the archived footnote, and applies to dismissals that take place from that date (art. 143 of the same Act); the Act of 18 May 2026, art. 10 (in force 11 June 2026 per the archived footnote), did not change the budget or its 30-week threshold: in § 2, second paragraph, on withholding the employer contributions during a worked notice, it deleted the words 'op het loon' (and changed one word of the French text), and in § 5 it changed the evaluation date. What the deletion means for how the contributions are withheld is UNKNOWN.","evidenceIds":["e7","e12","e17","e19"]},{"text":"The indexed budget amounts take effect on 1 January of the year after their adjustment (art. 131).","evidenceIds":["e10"]}],"quantities":[{"text":"EUR 1,800 is the base amount of the budget in art. 39ter, § 1 (the King may raise or lower it). It is financed by the employer social contributions due on the part of the theoretical notice beyond two thirds of the notice, that threshold being at least 26 weeks (for a 30-week notice: the part beyond 26 weeks, i.e. 4 weeks), or on the matching part of an indemnity in lieu of notice; the RSZ withholds these contributions and transfers them to the RVA.","evidenceIds":["e1","e2","e6"]},{"text":"Yearly indexation: art. 131, second paragraph, of the same Act, as amended by the Act of 15 May 2024, art. 140 (in force 1 April 2025), adjusts the budget determined by or under art. 39ter, § 1, every year to the index of conventional wages of white-collar workers of the third quarter; the new amounts are published in the Belgian Official Gazette and apply from 1 January of the following year. From 1 January 2026 it is EUR 1,840 (the Belgian Official Gazette notice of 13 November 2025 (NUMAC 2025203331); see lk-057a7bdd-6eee-439e-a260-082dacbcd041). From 1 January 2027 the FOD WASO (official information, not law) gives EUR 1,892, referring to the Belgian Official Gazette of 30 November 2026; that notice is not archived, so the legal basis for 2027 is UNKNOWN here.","evidenceIds":["e8","e9","e10","e11","e14","e15","e16"]}],"limitations":["Read in the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts, updated to 15 June 2026; later amendments and implementing royal decrees were not checked. The quotations from the Act of 3 July 1978 cite the fresh official Justel copy (employment-contracts-act-1978-recopy-2026-12), because the earlier archived file has permanently lost characters.","An evaluation was due before 1 June 2026 (§ 5); its outcome is not in the archive.","The same article is also recorded, from the amending Act, in lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1.","Split on 25 December 2026 from lk-ab77fcd7-98a0-4660-902d-74fa3babb4a2; this record states only the right to the budget, its base amount, its yearly indexation and its financing.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-04-01","evidenceIds":["e7","e11","e17"],"note":"Entry into force of the present art. 39ter and of the indexation in art. 131; the article applies to dismissals from this date. The change of 11 June 2026 did not touch the amount of the budget or its indexation."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; the indexed amount changes each year on 1 January."},"verifiedOn":"2026-12-29"},"relationships":[{"type":"SPLIT_FROM","target":"lk-ab77fcd7-98a0-4660-902d-74fa3babb4a2","evidenceIds":["e1"],"note":"Successor for the right to the budget, its base amount, its yearly indexation and its financing."}]}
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

### brugel-decision-259-2024-electricity-technical-regulation p-2a1a123a1f9b4e10779e453d (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
Article 1 : D’approuver la proposition de SIBELGA de règlement technique pour la gestion de
réseau de distribution d’électricité et l'accès à celui-ci ;
```

### brugel-decision-259-2024-electricity-technical-regulation p-17d2836c3b9426565496717f (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
Article 2 : D’abroger toutes les précédentes versions des règlements techniques et de les
remplacer par celui-ci dès son entrée en vigueur ;
```

### brugel-decision-259-2024-electricity-technical-regulation p-1b89c597002ad74e646eaa96 (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
Article 3 : Que le règlement technique entre en vigueur le 1er avril 2024 ;
```

### brugel-decision-259-2024-electricity-technical-regulation p-3e44f42e476d713c1dc3057e (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
Article 4 : De publier la version approuvée du règlement technique sur son site ainsi qu’au
Moniteur belge.
* *
*
9/9 21/02/2024
```

### brugel-electricity-technical-regulation-2026-nl p-74913edd4f1b085fd443c19c (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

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

### brugel-electricity-technical-regulation-2026-nl p-ce68fe99c0db777e5041c3d9 (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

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

### be-2001031386-faolex-fr p-58faa581f1f81143d89b6251 (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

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

### be-2001031386-faolex-fr p-420cb469cded224ba20d46f2 (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
§ 5. [3 A moins que le ménage ait précédemment refusé la communication de son nom en application du
paragraphe 1er, le C.P.A.S. peut réaliser une enquête sociale auprès du ménage concerné et proposer des
mesures de guidance au ménage, éventuellement avec l'aide d'un service de médiation de dettes.]3
```

### be-2001031386-faolex-fr p-dc1c9b7020e8771ce535d57e (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
§ 5. [2 Dans l'hypothèse où le ménage est domicilié à l'adresse de consommation, le fournisseur ne peut faire
procéder à la coupure qu'un mois après, d'une part, la signification au ménage du jugement de résolution et,
d'autre part, la communication par écrit ou par voie électronique de sa décision de procéder à cette coupure en
exécution de ce jugement au C.P.A.S. de la commune du domicile de son client, sauf si le ménage a
précédemment refusé la communication de son nom en application de l'article 25sexies, § 1er.]2
```

### be-2001031386-faolex-fr p-d6a998ce8f697bdfe8666d9f (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
§ 6. - [3 Sans préjudice de l'article 25sexies, § 4, la coupure d'un ménage ne peut intervenir pendant la période
hivernale, période durant laquelle la fourniture à charge du ménage est assurée par le fournisseur de dernier
ressort. Dans l'hypothèse où le fournisseur de dernier ressort alimente le ménage en électricité et en gaz, l'article
25undecies, alinéa 2 s'applique à celui-ci. Cette interdiction de coupure d'un ménage concerne les demandes de
coupure sur autorisation du juge de paix et les demandes de coupure d'un point de prélèvement pour lequel le
contrat arrive à terme durant la période hivernale. Cette interdiction de coupure ne concerne pas les coupures
pour raisons de sécurité. Lorsque le motif de la demande de coupure d'un point de prélèvement est l'échéance
du contrat durant la période hivernale, la demande de coupure est exécutée à l'expiration de la période hivernale,
sauf si le ménage dispose d'un nouveau contrat de fourniture portant sur le point de prélèvement concerné.]3
[3 ...]3
Le Gouvernement peut, après avis de Brugel, arrêter les modalités et conditions complémentaires relatives aux
fournitures hivernales du présent paragraphe. Il peut exceptionnellement prolonger la période hivernale au-delà
du 31 mars si le climat l'exige [3 ou dans un cas de force majeure]3.
```

### be-2001031386-faolex-fr p-5abca6e053a53258a4dba285 (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
§ 7. - Le fournisseur et le fournisseur de dernier ressort se communiquent réciproquement et semestriellement
l'état de suivi du plan d'apurement.
```

### be-2001031386-faolex-fr p-d99b3a6e1e57f96d0aa9a43b (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
65° unité de stockage : une installation où est stockée de l'énergie ;
Page 6 de 67 Copyright Moniteur belge 01-05-2025
66° contrôle effectif : contrôle au sens de l'article 1:14 du Code des sociétés et des associations ;
67° partage d'électricité : consommation partagée entre clients actifs agissant conjointement ou membres
d'une communauté d'énergie raccordés au réseau de transport régional ou au réseau de distribution, sur une
même période quart-horaire, en tout ou en partie, de l'électricité produite par une ou plusieurs installations de
production raccordées au réseau de transport régional ou au réseau de distribution et injectée sur le réseau de
transport régional ou le réseau de distribution ;
68° échange de pair à pair : échange d'électricité issue de sources d'énergie renouvelables entre clients actifs
sur la base d'un contrat contenant des conditions préétablies régissant l'exécution et le règlement automatiques
de la transaction soit directement entre les clients actifs, soit par un intermédiaire ;
69° responsable d'équilibre : le responsable d'équilibre au sens de l'article 2, 65°, de la loi ;
70° données de comptage : données obtenues par ou basées sur un comptage ou une mesure au moyen d'un
équipement de comptage ;
71° données d'identification : données permettant l'identification de l'utilisateur du réseau ;
72° données techniques : données qui décrivent le raccordement, la qualité et la continuité de l'alimentation en
électricité ou l'état technique et les spécifications de l'équipement de comptage ;
73° contrat de fourniture d'électricité : un contrat conclu avec un fournisseur portant sur la fourniture
d'électricité, à l'exclusion des instruments dérivés sur l'électricité ;
74° contrat de fourniture à tarification dynamique : un contrat de fourniture d'électricité conclu entre un
```

### be-2001031386-faolex-fr p-d788bbd42dae8b35cd2d2b20 (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
fournisseur et un client final qui reflète les variations de prix sur les marchés au comptant, y compris les
marchés journaliers et infrajournaliers, à des intervalles équivalant au moins à la fréquence du règlement du
marché ;
75° efficacité énergétique : le rapport entre les résultats, le service, la marchandise ou l'énergie que l'on obtient
et l'énergie consacrée à cet effet ;
76° fonction communicante du compteur intelligent : capacité du compteur intelligent de transmettre à
distance des données à caractère personnel issues du compteur intelligent ;
77° production distribuée : les installations de production reliées au réseau de distribution ;
78° période hivernale : période comprise entre le 1er octobre et le 31 mars ; la période pouvant être prolongée
conformément à l'article 25octies, § 6, alinéa 2.]5
[5 Pour l'application des points 62° et 63°, on entend par " entreprise " : entreprise au sens de l'article I.1, alinéa
1er, 1° du Code de droit économique.]5
----------
(1)<ORD 2011-07-20/28, art. 4, 008; En vigueur : 20-08-2011>
(2)<ORD 2014-05-08/36, art. 3, 010; En vigueur : 21-06-2014>
(3)<ORD 2018-07-23/07, art. 3, 016; En vigueur : 30-09-2018>
(4)<ORD 2018-05-03/03, art. 3, 018; En vigueur : 24-05-2018>
(5)<ORD 2022-03-17/21, art. 5, 021; En vigueur : 30-04-2022>
CHAPITRE II. - Gestion du réseau de transport régional et du réseau de distribution.
Section I. - Gestion du réseau de transport régional.
```

### be-2001031386-faolex-fr p-9afbf4322c26fe8a0ea18e95 (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
Art. 3.§ 1er. Le Gouvernement désigne, en qualité de gestionnaire du réseau de transport régional, soit une
société qui dispose du droit de propriété ou d'usage sur ce réseau et qui se conforme aux exigences énoncées
par ou en vertu de l'article 9 de la loi, soit une intercommunale qui dispose d'un des droits susdits, dont les
statuts sont conformes à l'article 8 de la présente ordonnance et qui respecte les exigences posées à l'article 9
de la présente ordonnance.
```

### be-2001031386-faolex-fr p-842546dd2173119ea11f5c2a (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
§ 8. - Si le client protégé a toutefois constitué des dettes à l'égard du fournisseur de dernier ressort, celui-ci
peut recouvrer ses créances par toute voie de droit.
[3 Si le client protégé ne respecte pas son plan d'apurement vis-à-vis de son fournisseur tout en payant ses
fournitures au fournisseur de dernier ressort, le fournisseur de dernier ressort rappelle au ménage la nécessité
de respecter son plan d'apurement pour conserver son statut de client protégé et en informe le C.P.A.S.]3
Si le client protégé reste en défaut de paiement vis-à-vis du fournisseur de dernier ressort, après que celui-ci l'a
mis en demeure, ce fournisseur transmet au C.P.A.S. de la commune du point de fourniture, le nom et l'adresse
du client protégé. Si au plus tard soixante jours après la transmission du nom du client protégé au C.P.A.S., ce
dernier n'a pas fait savoir au fournisseur de dernier ressort que ce client bénéficie d'une aide sociale par le
C.P.A.S. ou n'a pas transmis au fournisseur de dernier ressort une proposition de plan d'apurement pour toutes
les dettes vis-à-vis du fournisseur de dernier ressort, contresignée pour accord par le client, le fournisseur de
dernier ressort peut demander devant le juge de paix la résolution du contrat de fourniture de dernier ressort
avec preuve du respect de la procédure prévue. De même, le fournisseur de dernier ressort peut demander la
résolution du contrat de fourniture de dernier ressort en cas de non-respect du plan d'apurement évoqué ci-
dessus. La résolution du contrat de fourniture de dernier ressort entraîne de plein droit la résolution du contrat
avec le fournisseur initial. Le Gouvernement peut préciser les modalités de ces procédures.]1
[3 § 9. Dans l'hypothèse où l'alimentation d'un ménage fait défaut ou dans l'hypothèse où le ménage a des
dettes auprès d'au moins deux fournisseurs, le C.P.A.S. peut, après enquête sociale, imposer au fournisseur de
dernier ressort une fourniture garantie à charge du ménage pour une durée déterminée de douze mois.
Le fournisseur de dernier ressort peut refuser la fourniture garantie dans l'hypothèse où le ménage a une
```

### be-2001031386-faolex-fr p-3f706822b113f413cccf6141 (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
dette de 300 euros ou plus auprès du fournisseur de dernier ressort et qu'aucun plan d'apurement raisonnable
n'est conclu pour cette dette.
La fourniture garantie prend fin à l'expiration d'un délai de douze mois à compter du premier jour de la
fourniture garantie par le fournisseur de dernier ressort, sauf si elle a pris fin préalablement à la demande du
ménage ou si le ménage a conclu un contrat de fourniture portant sur le point de prélèvement concerné.
Le C.P.A.S. peut, après enquête sociale, renouveler pour une nouvelle durée déterminée de douze mois la
fourniture garantie.
A l'échéance du délai de douze mois et en l'absence de contrat de fourniture pour le point de prélèvement
concerné ou de renouvellement du droit à la fourniture garantie, le gestionnaire du réseau de distribution
procède à la coupure du point de prélèvement concerné. La coupure d'un ménage en vertu du présent
paragraphe ne peut intervenir pendant la période hivernale conformément au paragraphe 6.
Au plus tard quatre mois avant la fin de l'expiration du délai de douze mois, le fournisseur de dernier ressort
envoie au ménage bénéficiant de la fourniture garantie une lettre pour :
1° lui rappeler la date d'échéance de son droit à la fourniture garantie ;
2° l'inviter à conclure un contrat de fourniture sortant ses effets au plus tard à l'échéance de son droit à la
fourniture garantie ;
3° lui rappeler la possibilité de renouveler son droit à la fourniture garantie et l'inviter à s'adresser au C.P.A.S.
de sa commune de résidence s'il souhaite demander ce renouvellement ;
4° lui rappeler qu'à l'échéance de son droit à la fourniture garantie, en l'absence de contrat de fourniture ou de
Page 33 de 67 Copyright Moniteur belge 01-05-2025
```

### be-2001031386-faolex-fr p-6e74952daa83327e849a0546 (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
renouvellement du droit à la fourniture garantie, il sera procédé à la coupure du point de prélèvement concerné.
Cette notification se fait par lettre recommandée.
Si le ménage bénéficiant de la fourniture garantie a constitué des dettes à l'égard du fournisseur de dernier
ressort, celui-ci peut recouvrer ses créances par toute voie de droit.
Une évaluation qualitative et quantitative de la mise en oeuvre du présent paragraphe est communiquée au
Parlement de la Région de Bruxelles-Capitale par le Gouvernement, sur proposition du Ministre, au plus tard en
janvier 2025. Cette évaluation comprend au minimum les éléments suivants : le nombre de ménage bénéficiant
d'une fourniture garantie et le coût que représente la mise en oeuvre de ce paragraphe.]3
----------
(1)<ORD 2011-07-20/28, art. 32, 008; En vigueur : 20-08-2011>
(2)<ORD 2018-07-23/07, art. 29, 016; En vigueur : 30-09-2018>
(3)<ORD 2022-03-17/21, art. 31, 021; En vigueur : 30-04-2022>
```

### be-2001031386-faolex-fr p-b5bcb900714577b20ba4b30b (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
Art. 25ter.<inséré par ORD 2006-12-14/45, art. 47; En vigueur : 01-01-2007> [2 § 1er.]2 A tout client qui le lui
demande, le fournisseur [1 fait, dans les 10 jours ouvrables,]1 une proposition raisonnable et non discriminatoire
de contrat de fourniture, [1 et communique]1 les conditions générales de fourniture et notamment, s'il s'agit d'un
client résidentiel, les dispositions de la présente ordonnance relatives aux clients protégés. [2 Cette obligation
s'impose au fournisseur pour tous les types de régime de comptage.]2
[3 A tout client final équipé d'un compteur intelligent qui le lui demande, le fournisseur fait également, dans les
dix jours ouvrables, une proposition raisonnable et non discriminatoire de contrat de fourniture à tarification
dynamique. En plus des informations prévues au 1er alinéa, les fournisseurs communiquent dans la proposition
de contrat de fourniture à tarification dynamique les opportunités, les coûts, les risques et les obligations, y
compris la nécessité d'être équipé d'un compteur intelligent, liés à un contrat de fourniture à tarification
dynamique.
Le fournisseur qui a moins de 200.000 clients finals au niveau national est exempté de l'obligation visée à
l'alinéa précédent.]3
[1 Dans le cas où la demande émane d'un client ou ancien client qui n'a pas apuré entièrement ses dettes
contractées auprès du fournisseur concerné tout en ne respectant pas le plan d'apurement éventuellement
conclu, le fournisseur peut refuser par écrit de faire une proposition de contrat de fourniture ou faire par écrit
une proposition de contrat de fourniture qui sera conclu après que le client aura apporté une caution.
[2 ...]2
[2 § 2. Les fournisseurs notifient à Brugel les conditions générales ainsi que toute modification de ces dernières
relatives aux contrats de fourniture, afin que le régulateur vérifie leur conformité avec la législation bruxelloise.
```

### be-2001031386-faolex-fr p-a123941742dd12c450ab7efe (cited by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
En cas de non-transmission des documents énumérés à l'alinéa précédent, des sanctions sont prévues. Le
Gouvernement en définit les modalités.]2
----------
(1)<ORD 2011-07-20/28, art. 27, 008; En vigueur : 20-08-2011>
(2)<ORD 2018-07-23/07, art. 26, 016; En vigueur : 30-09-2018>
(3)<ORD 2022-03-17/21, art. 26, 021; En vigueur : 30-04-2022>
Art. 25te/1.. [1 En ce qui concerne les contrats de fourniture d'électricité destinés exclusivement à
l'approvisionnement électrique d'un point de recharge, les obligations de service public reprises dans l'article
25quater, alinéa 4, et dans les articles 25sexies, 25septies, 25octies, 25decies, 25undecies et 25tredies ne
s'appliquent pas ]1
----------
(1)<Inséré par ORD 2022-10-13/06, art. 15, 022; En vigueur : 20-10-2022>
```

### be-2001031386-faolex-fr p-5570a7c124d09ff9a100bbaf (context by lk-1ce1a9c7-2252-4662-8e27-927af72d68b3)

```text
Art. 25quater.<inséré par ORD 2006-12-14/45, art. 47; En vigueur : 01-01-2007> Les fournisseurs
garantissent aux ménages une alimentation minimale ininterrompue d'électricité pour la consommation du
ménage à des conditions non discriminatoires. Est considérée comme discriminatoire, toute différence de
traitement, non raisonnablement justifiée, fondée notamment sur le statut, le niveau de revenu ou le lieu de
résidence. [2 ...]2
Cette alimentation n'est pas prévue pour les locaux communs des bâtiments d'habitation, ni pour les secondes
résidences, ni pour des habitations inoccupées.
Pour les immeubles [1 collectifs avec chaudière commune]1, le Gouvernement arrête les modalités de l'obligation
relative à cette alimentation minimale ininterrompue d'électricité.
[1 Sous réserve d'une norme fédérale plus favorable au consommateur, [2 ...]2 et sous réserve également des
délais de résolution prévus au présent chapitre, les contrats de fourniture sont conclus pour une période fixe de
trois ans au moins.
Toutefois, un ménage peut toujours y mettre fin moyennant un délai de résiliation de maximum [2 trois
semaines]2.]1.
----------
(1)<ORD 2011-07-20/28, art. 28, 008; En vigueur : 20-08-2011>
(2)<ORD 2022-03-17/21, art. 27, 021; En vigueur : 30-04-2022>
Page 29 de 67 Copyright Moniteur belge 01-05-2025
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

### employment-contracts-act-1978-recopy-2026-12 p-045c7c94a290f9f00d18b0c7 (context by lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1, lk-92a95cf9-b547-4644-a79b-cd465c07e596)

```text
Art. 130ter. <W 1985-07-17/41, art. 19, 010> De studenten beoogd in deze titel behouden ten aanzien van de verschillende regelingen inzake sociale zekerheid, hun hoedanigheid van personen ten laste.
TITEL VIII. _ (oude TITEL VII) SLOTBEPALINGEN. <W 1996-12-06/30, art. 3, 039; Inwerkingtreding : 1997-03-01>
```

### employment-contracts-act-1978-recopy-2026-12 p-3efe4ea3dd606134099805c9 (cited by lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1, lk-92a95cf9-b547-4644-a79b-cd465c07e596)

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

### employment-contracts-act-1978-recopy-2026-12 p-f0f3a4fa988681b7b50f1bcc (context by lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1, lk-92a95cf9-b547-4644-a79b-cd465c07e596)

```text
Art. 131bis. <Ingevoegd bij W 1992-06-26/30, art. 100, 028; Inwerkingtreding : 10-07-1992> Het orgaan dat met toepassing van deze wet werd geraadpleegd, deelt zijn advies mee binnen twee maanden nadat het verzoek is gedaan; zoniet, wordt er niet op gewacht.
```

### labour-act-2026-05-18 p-1716dd217ba265e7c67b0859 (context by lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1, lk-92a95cf9-b547-4644-a79b-cd465c07e596)

```text
Art. 9. Bij besluit vastgesteld na overleg in de Ministerraad kan de Koning de bij artikel 8 gewijzigde bepaling opheffen, aanvullen, wijzigen of vervangen.
Afdeling 3. - Bevordering van de inzetbaarheid van de ontslagen werknemer bedoeld in artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten
```

### labour-act-2026-05-18 p-f8b8c21d2b3ecefc6036adf2 (cited by lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1, lk-92a95cf9-b547-4644-a79b-cd465c07e596)

```text
Art. 10. In artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 26 december 2013 en vervangen bij de wet van 15 mei 2024, worden de volgende wijzigingen aangebracht:
1° in paragraaf 2, tweede lid, worden de woorden "op het loon" opgeheven;
2° in paragraaf 2, tweede lid, wordt in de Franse tekst het woord "déduites" vervangen door het woord "retenues";
3° in paragraaf 5 worden de woorden "binnen een termijn van twee jaar te rekenen vanaf de inwerkingtreding ervan" vervangen door de woorden "voor 1 juni 2026".
Afdeling 4. - Nachtarbeid
Onderafdeling 1. - Wijzigingen van de Arbeidswet van 16 maart 1971
```

### labour-act-2026-05-18 p-133366f3c17fbe7a268d210a (context by lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1, lk-92a95cf9-b547-4644-a79b-cd465c07e596)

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

### be-2025203331-gazette-article p-3926df5d77a4429539b5393e (context by lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1, lk-92a95cf9-b547-4644-a79b-cd465c07e596)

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

### be-2025203331-gazette-article p-6eb5cd030bb310d00067a6c0 (cited by lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1, lk-92a95cf9-b547-4644-a79b-cd465c07e596)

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

### be-2025203331-gazette-article p-9162b00b88610d01ed0beecc (context by lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1, lk-92a95cf9-b547-4644-a79b-cd465c07e596)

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

### fod-waso-employment-contracts-amounts-2027-01-01 p-80f6f83ad1912dfdac96436c (context by lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1, lk-92a95cf9-b547-4644-a79b-cd465c07e596)

```text
Printen
```

### fod-waso-employment-contracts-amounts-2027-01-01 p-06f48c8987dbcf5aee2aa5f6 (cited by lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1, lk-92a95cf9-b547-4644-a79b-cd465c07e596)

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

### fod-waso-employment-contracts-amounts-2027-01-01 p-6bd786f05c48a80be7fbe324 (context by lk-5f44f4fe-f22e-4d5c-ab91-ff315219e3a1, lk-92a95cf9-b547-4644-a79b-cd465c07e596)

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

