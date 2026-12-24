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
  "seconds": 12.5,
  "detail": "run by the remote factory executor at 0b8db12a844891b0e88dffe35bb0c263818d4ca8"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.2,
  "detail": "run by the remote factory executor at 0b8db12a844891b0e88dffe35bb0c263818d4ca8"
 }
]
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

## lk-37b06ff4-9670-4afe-a6dc-a6dd64046e00

- inputSha256: `4bf04349449517ae7482ddc32edd310e29826af7f92b21146ae2f6cb1e952d48`
- dependencyDigests: `{}`
- passages: brugel-electricity-technical-regulation-2026-nl/p-0b3f448c48805de03f0e45d5 (context), brugel-electricity-technical-regulation-2026-nl/p-f428d6e384cf5264dbc48680 (cited), brugel-electricity-technical-regulation-2026-nl/p-d3c53c6dfcc1507550003e08 (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-bbf026c99493ccca4e4f592d (context), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-cfe583f39da86aa4e6c7f8b8 (cited), brussels-electricity-technical-regulation-coordinated-2026-04-01/p-67085946927af8f8c4be8b04 (context), brugel-decision-259-2024-electricity-technical-regulation/p-2a1a123a1f9b4e10779e453d (context), brugel-decision-259-2024-electricity-technical-regulation/p-17d2836c3b9426565496717f (cited), brugel-decision-259-2024-electricity-technical-regulation/p-1b89c597002ad74e646eaa96 (cited), brugel-decision-259-2024-electricity-technical-regulation/p-3e44f42e476d713c1dc3057e (context), brugel-electricity-technical-regulation-2026-nl/p-74913edd4f1b085fd443c19c (cited), brugel-electricity-technical-regulation-2026-nl/p-ce68fe99c0db777e5041c3d9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-37b06ff4-9670-4afe-a6dc-a6dd64046e00","kind":"financial","title":"Brussels electricity distribution technical regulation (approved by Brugel decision 259, in force since 1 April 2024; coordinated text at 1 April 2026) art. 4.34, § 6: unless laws or regulations provide otherwise, the network user bears the costs of closing the meter and of any additional measures the distribution network operator must take because access is not given voluntarily; if the user is unknown, the owner of the dwelling or installation connected to the access point bears them","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-f428d6e384cf5264dbc48680","quote":"§6. Tenzij anders bepaald door de wet- of regelgeving, draagt de distributienetgebruiker de kosten voor het\nsluiten van de meter en alle eventuele bijkomende maatregelen die de distributienetbeheerder hiertoe moet\nnemen als er geen spontane toegang wordt verleend.\nIndien de distributienetgebruiker onbekend is, worden de in alinea 1 bedoelde kosten gedragen door de\neigenaar van de woning of installatie die op het toegangspunt is aangesloten."},{"id":"e2","sourceId":"brussels-electricity-technical-regulation-coordinated-2026-04-01","passageId":"p-cfe583f39da86aa4e6c7f8b8","quote":"§6. Sauf dispositions légales ou réglementaires contraires, l'utilisateur du réseau de distribution prend en\ncharge les coûts de la fermeture du compteur et des éventuelles mesures complémentaires que le\ngestionnaire du réseau de distribution doit prendre à cet effet si l'accès spontané n'est pas accordé.\nSi l’utilisateur du réseau de distribution n'est pas connu, les coûts visés à l’alinéa 1er sont à charge du\npropriétaire du logement ou de l'installation raccordé(e) au point d'accès."},{"id":"e3","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-17d2836c3b9426565496717f","quote":"Article 2 : D’abroger toutes les précédentes versions des règlements techniques et de les\nremplacer par celui-ci dès son entrée en vigueur ;"},{"id":"e4","sourceId":"brugel-decision-259-2024-electricity-technical-regulation","passageId":"p-1b89c597002ad74e646eaa96","quote":"Article 3 : Que le règlement technique entre en vigueur le 1er avril 2024 ;"},{"id":"e5","sourceId":"brugel-electricity-technical-regulation-2026-nl","passageId":"p-74913edd4f1b085fd443c19c","quote":"Gecoördineerde versie bijgewerkt op 1 april 2026\nDe oorspronkelijke versie is het Technisch reglement voor het beheer van het distributienet voor elektriciteit in het\nBrussels Hoofdstedelijk Gewest en de toegang ertoe, opgesteld op basis van artikel 9ter, eerste lid, van de\nordonnantie van 19 juli 2001 betreffende de organisatie van de elektriciteitsmarkt in het Brussels Hoofdstedelijk\nGewest, goedgekeurd door BRUGEL (beslissing nr. 259 van 21 februari 2024, Belgisch Staatsblad, 18 maart 2024).\nDe wijzigingen aan het technisch reglement aangebracht door beslissing nr. 305 van BRUGEL van 18 december 2024\nstaan tussen vierkante haken [xxx].\nDe wijzigingen aan het technisch reglement aangebracht door beslissing nr. 380 van BRUGEL van 26 februari 2026\nstaan tussen dubbele haken [[xxx]]."}],"actor":{"text":"The network user; if the user is unknown, the owner of the dwelling or installation connected to the access point.","evidenceIds":["e1","e2"]},"action":{"text":"Bear the costs of closing the meter and of any additional measures the operator must take for that purpose if access is not given voluntarily.","evidenceIds":["e1","e2"]},"conditions":[{"text":"For the owner: the network user is not known.","evidenceIds":["e1","e2"]}],"exceptions":[{"text":"Laws or regulations may provide otherwise.","evidenceIds":["e1","e2"]}],"timing":[{"text":"In force since 1 April 2024. The coordinated text at 1 April 2026 marks no change to this provision.","evidenceIds":["e3","e4","e5"]}],"limitations":["Text basis: the coordinated versions updated to 1 April 2026, Dutch from Brugel and French from Sibelga. They are coordinations, not the Gazette text. They mark changes by Brugel decisions 305 (2024) and 380 (2026) with brackets; no bracket stands in the quoted provision. The Gazette of 18 March 2024 (archived PDF, pages 32521-32522 in Dutch and 32696-32697 in French) has no usable text layer; its page images were read by eye by the author and show the same rule. The binding text cannot be quoted by the index.","The Ordinance of 19 July 2001 on the Brussels electricity market is not archived. Its definitions apply to the regulation (art. 1.2, § 1) and it may contain stricter or protective rules; their effect on this rule is UNKNOWN.","It is not clear whether the condition \"if access is not given voluntarily\" covers only the additional measures or also the closing of the meter itself. The provisions that may provide otherwise were not researched.","The amounts are in the tariffs of the network operator, which were not researched.","The 2018 rule (art. 173, record lk-0f34bbf3-aa94-463e-917d-c49eef4ef87d) was repealed from 1 April 2024.","Research record only: not legal advice, no executable rule, no compliance conclusion or government submission. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e3","e4"],"note":"Brugel decision 259 of 21 February 2024, arts. 2-3: the regulation replaces all earlier versions from 1 April 2024."},"applicationUntil":{"status":"UNKNOWN","note":"No end date is stated in the coordinated text at 1 April 2026."},"verifiedOn":"2026-12-23"},"lifecycle":{"state":"ACTIVE","reason":"New record for issue #630; the older record on the 2018 regulation describes repealed law."}}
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

### brugel-electricity-technical-regulation-2026-nl p-0b3f448c48805de03f0e45d5 (cited by lk-37b06ff4-9670-4afe-a6dc-a6dd64046e00, lk-79ef2d3c-b5ac-4f94-b794-1dd29f028f18, lk-94d8a8fa-22be-439f-99d1-666411ab366c)

```text
§5. Als de distributienetbeheerder geen toegang krijgt tot de installaties van de distributienetgebruiker op
de vermelde datum van opschorting van de toegang als gevolg van de in §1 opgesomde situaties, neemt de
distributienetbeheerder de nodige maatregelen om de elektriciteitslevering te onderbreken.
```

### brugel-electricity-technical-regulation-2026-nl p-f428d6e384cf5264dbc48680 (cited by lk-37b06ff4-9670-4afe-a6dc-a6dd64046e00, lk-94d8a8fa-22be-439f-99d1-666411ab366c)

```text
§6. Tenzij anders bepaald door de wet- of regelgeving, draagt de distributienetgebruiker de kosten voor het
sluiten van de meter en alle eventuele bijkomende maatregelen die de distributienetbeheerder hiertoe moet
nemen als er geen spontane toegang wordt verleend.
Indien de distributienetgebruiker onbekend is, worden de in alinea 1 bedoelde kosten gedragen door de
eigenaar van de woning of installatie die op het toegangspunt is aangesloten.
```

### brugel-electricity-technical-regulation-2026-nl p-d3c53c6dfcc1507550003e08 (context by lk-37b06ff4-9670-4afe-a6dc-a6dd64046e00)

```text
Art. 4.35. §1. Als een toegangspunt uit meerdere servicepunten bestaat, heeft de opschorting van de
toegang betrekking op:
- het volledige toegangspunt, als de opschorting van de toegang het primaire servicepunt betreft. In
dit geval brengt de primaire distributienetgebruiker de betrokken secundaire
distributienetgebruikers op de hoogte van de opschorting en de reden daarvoor.
- het/de secundaire servicepunt(en).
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

