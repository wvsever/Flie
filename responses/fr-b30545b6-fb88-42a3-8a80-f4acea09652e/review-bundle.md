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
  "detail": "run by the remote factory executor at fdd6c3ab006f4c63cf09b4fa808a7b49251b9d9f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.1,
  "detail": "run by the remote factory executor at fdd6c3ab006f4c63cf09b4fa808a7b49251b9d9f"
 }
]
```

## lk-02d62557-3187-425e-95fe-bfb49004fbc9

- inputSha256: `35aed18367d71e355ad477956d8639914954828b415b3aeddf02f03d316fefee`
- dependencyDigests: `{}`
- passages: antwerp-lez-regulation-2023-12-18/p-5fadb1193f0269aebb2b39dc (context), antwerp-lez-regulation-2023-12-18/p-8682ff6698bb0b894003f5fe (cited), antwerp-lez-regulation-2023-12-18/p-a189872acb13c94c62abd10d (cited), antwerp-lez-regulation-2023-12-18/p-2be695f9fd6d20a4d956afb2 (context), antwerp-lez-regulation-2023-12-18/p-2f8cedd02a0858fd8421690c (cited), antwerp-lez-regulation-2023-12-18/p-06a5448d7c0423312d3a3f66 (cited), antwerp-lez-regulation-2023-12-18/p-1e7333672c742ae3fcd4f38e (context), antwerp-lez-regulation-2023-12-18/p-556edeecefc82a40fa114d26 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-02d62557-3187-425e-95fe-bfb49004fbc9","kind":"financial","title":"Antwerp LEZ regulation arts. 7.1-7.2: entering the LEZ with a non-admitted motor vehicle is sanctioned with an administrative fine or immediate collection under art. 10 of the Flemish LEZ decree; for offences from 1 January 2018 the fine is EUR 150 for the first offence, EUR 250 for a second within 12 months after the first and EUR 350 for the third and following within 12 months after the previous one (EUR 125 per offence in 2017), imposed by the fining officer appointed by the council","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-8682ff6698bb0b894003f5fe","quote":"§1. Dit hoofdstuk is van toepassing op de niet-toegelaten motorvoertuigen zoals bedoeld in artikel 2.3. van dit reglement."},{"id":"e2","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-a189872acb13c94c62abd10d","quote":"§2. Een overtreding wordt gesanctioneerd met een administratieve geldboete of onmiddellijke inning zoals bedoeld in artikel 10 van het LEZ-decreet die ten laste wordt gelegd van de overtreder."},{"id":"e3","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-2f8cedd02a0858fd8421690c","quote":"§1. De administratieve geldboete wordt als volgt bepaald:\nvoor de overtredingen begaan vanaf 1 februari 2017 tot en met 31 december 2017: 125,00 euro per overtreding;\nvoor de overtredingen begaan vanaf 1 januari 2018:\n150,00 euro voor de eerste overtreding;\n250,00 euro voor de tweede overtreding begaan binnen een periode van 12 maanden na de eerste overtreding na 1 januari 2018;\n350,00 euro voor de derde en volgende overtredingen begaan binnen een periode van 12 maanden na de vorige overtreding na 1 januari 2018."},{"id":"e4","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-06a5448d7c0423312d3a3f66","quote":"§2. De administratieve geldboete wordt opgelegd door de beboetingsambtenaar, die hiertoe specifiek door de gemeenteraad wordt aangesteld."},{"id":"e5","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-556edeecefc82a40fa114d26","quote":"De wijzigingen, zoals vastgesteld door de gemeenteraad in december 2023, treden in werking op 1 januari 2024."}],"actor":{"text":"Offender driving a non-admitted motor vehicle in the LEZ; the fining officer imposes the fine.","evidenceIds":["e1","e2","e4"]},"action":{"text":"An offence is sanctioned with an administrative fine or immediate collection.","evidenceIds":["e2"]},"conditions":[{"text":"Applies to motor vehicles not admitted under art. 2.3.","evidenceIds":["e1"]}],"timing":[{"text":"Escalation counts offences within 12 months after the first or previous offence after 1 January 2018.","evidenceIds":["e3"]}],"quantities":[{"text":"EUR 125 per offence from 1 February to 31 December 2017; from 1 January 2018 EUR 150 (first), EUR 250 (second within 12 months), EUR 350 (third and following within 12 months of the previous).","evidenceIds":["e3"]}],"limitations":["Archived coordinated text of the Antwerp municipal LEZ regulation as amended by council decision 2023_GR_00845 of 18 December 2023 (DOCX, SHA-256 42ca882e…); chapter 8 says the December 2023 changes take effect on 1 January 2024. Whether this text is still the version in force on 9 December 2026, and any later amendment, was not verified.","Exemptions for calamities and special circumstances are in art. 7.4 (separate proposition); immediate collection and consignment follow the Flemish LEZ decree and order (art. 7.3), not re-read here.","The amounts are those of the municipal text as amended in December 2023. Art. 10 § 1 of the Flemish LEZ decree as archived (source flemish-lez-decree-2015, article version dated from 20 July 2024, so later than this municipal text) puts the administrative fine at a minimum of EUR 15 and a maximum of EUR 60, increased by the surcharges (opdeciemen) that apply to criminal fines, and art. 10 § 9 puts immediate collection at EUR 15 plus those surcharges. The decree amounts are stated before those surcharges, whose multiplier was not checked, so they cannot be compared directly with the municipal amounts. Whether earlier versions of art. 10 set other amounts (only the 2024 version is archived), whether Antwerp adapted the amounts of art. 7.2, and which amounts apply to an offence today, was not verified.","Art. 10 § 1 of the Flemish LEZ decree says the administrative fine is for the account of the offender ('overtreder'); who counts as the offender (driver, plate holder or company) follows from the decree's procedure (arts. 8/1 and 10) and was not analysed.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e5","e3"],"note":"Chapter 8 of the Antwerp LEZ regulation: the changes decided in December 2023 take effect on 1 January 2024, and that is the start of the archived coordinated text. Arts. 7.1 and 7.2 are older: chapter 7 is in force from 1 February 2017, and the amounts of 150, 250 and 350 euro are set for offences from 1 January 2018. Which of these words changed in 2024 is not shown. The amount of 125 euro is history."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. Whether the city council changed the regulation after December 2023 was not checked. The Flemish limits on the fine changed later (archived version from 20 July 2024), as the record says."},"verifiedOn":"2026-12-25"}}
```

## lk-0b62cfe6-7b69-4ca9-b5d2-d8136ff3a0b7

- inputSha256: `b143c8dbd5c20e95d13a8f90bd46a2503cb3a19f1d06612a20b42fe937e58581`
- dependencyDigests: `{"lk-ea2865be-9437-4fe8-b504-38ba451e1e72": "83d113560290fdde709ff5fd954f75c5666c04299c85f3307d2a5d18d35cde47"}`
- passages: brussels-air-climate-energy-code-2013/p-03601477bc93960a44b94021 (context), brussels-air-climate-energy-code-2013/p-aa014181145c5c13d5b24e6c (cited), brussels-air-climate-energy-code-2013/p-21b3c583b5ba9447fd37390f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b62cfe6-7b69-4ca9-b5d2-d8136ff3a0b7","kind":"obligation","title":"COBRACE art. 2.2.17, §§ 1 and 2: the accessible parts of heating systems (such as heat generators, control systems and circulation pumps) and of air-conditioning systems (such as cooling installations, control systems and circulation pumps) are checked by an EPB controller at installation, at modification and at regular intervals; the checks cover compliance with the requirements set for those systems under art. 2.2.15, and the government sets the frequency, content and implementing conditions","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-aa014181145c5c13d5b24e6c","quote":"De toegankelijke delen van de verwarmingssystemen zoals de [2 warmtegenerator(en)]2, het (de) controlesyste(e)-m(en) en de circulatiepomp(en) worden bij de installatie, wijziging en met regelmatige tussenpozen gecontroleerd door een [4 EPB-controleur]4."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-aa014181145c5c13d5b24e6c","quote":"Deze controles omvatten de controle van de inachtneming van de eisen die voor de verwarmingssystemen zijn vastgesteld krachtens artikel 2.2.15."},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-aa014181145c5c13d5b24e6c","quote":"De toegankelijke delen van de klimaatregelingssystemen zoals de koelinstallaties, de controlesystemen, de circulatiepompen worden bij de installatie, wijziging en op regelmatige tijdstippen door een EPB-controleur gecontroleerd]3."},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-aa014181145c5c13d5b24e6c","quote":"Deze controles omvatten de controle van de inachtneming van de eisen die voor de klimaatregelingssystemen zijn vastgesteld krachtens artikel 2.2.15."},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-aa014181145c5c13d5b24e6c","quote":"De Regering stelt de regelmaat en de inhoud van de controle vast in functie van het type technische installatie, haar afmetingen en rekening gehouden met de kosten van de controle en de waarde van de energiebesparingen die worden geacht te kunnen voortvloeien uit de controle."},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-aa014181145c5c13d5b24e6c","quote":"§ 4. De Regering stelt de uitvoeringsvoorwaarden van de bovenstaande paragrafen vast en kan ook de controle van andere technische installaties opleggen."},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-aa014181145c5c13d5b24e6c","quote":"(3)<ORD 2024-03-07/16, art. 43, 017; Inwerkingtreding : 01-04-2024>"},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-aa014181145c5c13d5b24e6c","quote":"(4)<ORD 2024-03-07/16, art. 10,3°, 017; Inwerkingtreding : 01-04-2024>"}],"actor":{"text":"Not named: the article is passive ('worden ... gecontroleerd door een EPB-controleur'); who must have the check carried out is left to the government's implementing conditions (§ 4), which were not read.","evidenceIds":["e1","e6"]},"action":{"text":"The accessible parts of heating and air-conditioning systems are checked by an EPB controller at installation, at modification and at regular intervals; the checks cover compliance with the requirements set under art. 2.2.15.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"Checks at installation, at modification and at regular intervals; the government sets the frequency and content according to the type and size of installation, the cost of the check and the expected energy savings.","evidenceIds":["e1","e3","e5"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.2.17, §§ 1, 2 and 4. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Justel amendment markers such as '[3 … ]3' are part of the quoted text; the archived file and passages carry the correct accented characters.","Where relevant the heating check also evaluates the efficiency and sizing of the heat generators, and the air-conditioning check the energy performance and sizing of the cold production (art. 2.2.17, §§ 1 and 2, third paragraphs); § 4 lets the government impose checks of other technical installations and lighten or reduce them where a building automation and control system is installed; § 5 lets it impose maintenance. These parts are not stated as separate records here.","The concrete requirements and check intervals are in the government decree on heating and air-conditioning systems (not read). The controller's reporting duty is in lk-65edacfb-8bf4-4b23-800d-d01249387ce6; the fine for a breach shown by the check document is in art. 2.6.2 (lk-8cd56516-3aef-4a13-a258-a199c6866487).","A heating installer's job in Flie could carry a field for the EPB controller's acceptance report reference; Flie must not state that a check was not required.","LR5 improvement 2026-12-24: split from lk-ebb0c557-69e7-48b0-9f0a-3d1d0345ada1; this record holds the art. 2.2.17, §§ 1-2 checks of heating and air-conditioning systems.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-ebb0c557-69e7-48b0-9f0a-3d1d0345ada1","evidenceIds":["e1","e3"],"note":"Art. 2.2.17, §§ 1-2: checks by an EPB controller."},{"type":"DEPENDS_ON","target":"lk-ea2865be-9437-4fe8-b504-38ba451e1e72","evidenceIds":["e2","e4"],"note":"The checks cover compliance with the requirements set under art. 2.2.15."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e7","e8"],"note":"Start of the present wording of Art. 2.2.17 §§ 1 and 2 of the Brussels Code of Air, Climate and Energy Management: the first sentence of § 2 and the term \"EPB-controleur\" are marked with the Ordinance of 7 March 2024, in force 1 April 2024. The article was replaced from 1 January 2019, so similar checks applied before. The transitional rules of the Ordinance of 7 March 2024 are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-1b48f075-bc5f-48e2-a9e5-83e35b688503

- inputSha256: `638d22f6539a814ea147531985ed91931f649e3d5fccbbc563b7f6ba3f6f41fd`
- dependencyDigests: `{}`
- passages: antwerp-lez-regulation-2023-12-18/p-128276644a968606f0ba0504 (context), antwerp-lez-regulation-2023-12-18/p-ae717644462ac177dd4ea855 (cited), antwerp-lez-regulation-2023-12-18/p-22445b2ceeb3c03b07de0623 (context), antwerp-lez-regulation-2023-12-18/p-9ef238f779d238560a141965 (cited), antwerp-lez-regulation-2023-12-18/p-d3d8f424702879365ff7bbf4 (cited), antwerp-lez-regulation-2023-12-18/p-f23c5dd76691447ca4bbf536 (cited), antwerp-lez-regulation-2023-12-18/p-02efb05e2e101902e8950974 (context), antwerp-lez-regulation-2023-12-18/p-f21b170595a11ebb892c8351 (cited), antwerp-lez-regulation-2023-12-18/p-c8700730493c34b4122ad6ee (context), antwerp-lez-regulation-2023-12-18/p-89179cb36f650f07e94ef558 (context), antwerp-lez-regulation-2023-12-18/p-2aaf63df5e5d14801892458d (cited), antwerp-lez-regulation-2023-12-18/p-e033ee7eb63c5c0c3b63b8c4 (context), flemish-lez-government-decree-2016/p-cf8d891e07476c5bd28d61e3 (context), flemish-lez-government-decree-2016/p-761ac3c954463815e1dbd353 (cited), flemish-lez-government-decree-2016/p-204aa6b2137addf802d32781 (context), antwerp-lez-regulation-2023-12-18/p-1e7333672c742ae3fcd4f38e (context), antwerp-lez-regulation-2023-12-18/p-556edeecefc82a40fa114d26 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-1b48f075-bc5f-48e2-a9e5-83e35b688503","kind":"deadline","title":"Antwerp LEZ regulation arts. 6.1-6.3 § 1: a registration to adjust a vehicle's data in the LEZ database (art. 2 § 5 of the Flemish LEZ order) is made within the term of that order, possibly through an e-counter, and is free; the plate holder supplies the EEC certificate or other relevant documents, incomplete requests are rejected, and if the registration is late, missing or rejected the emission norm in the LEZ database is kept; a late registration still lifts the fine if done, with proof of approval and of the late fee sent by secured consignment to the fining officer, within 30 calendar days of notification of the fine","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-ae717644462ac177dd4ea855","quote":"Dit hoofdstuk regelt de registratieprocedure voor aanpassing van de voertuiggegevens in de LEZ-databank zoals bedoeld in artikel 2, §5 van het LEZ-besluit."},{"id":"e2","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-9ef238f779d238560a141965","quote":"§1. De registratieaanvraag moet ten laatste binnen de termijn voorgeschreven in het LEZ-besluit uitgevoerd zijn. De aanvraag kan gebeuren via een e-loket."},{"id":"e3","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-f23c5dd76691447ca4bbf536","quote":"§3. Om een motorvoertuig geldig te kunnen registreren, moet de titularis van de nummerplaat het EEG-certificaat of andere relevante bewijsstukken bezorgen. Onvolledige aanvragen worden afgewezen. Bij laattijdige registratie, het gebrek aan registratie binnen de in §1 en §2 van dit artikel voorgeschreven termijn of in het geval de registratieaanvraag werd afgekeurd, zal de emissienorm zoals opgenomen in de LEZ-databank behouden blijven."},{"id":"e4","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-d3d8f424702879365ff7bbf4","quote":"§2. De registratie bedoeld in artikel 2.2, 5° van dit reglement moet ten laatste binnen de 30 kalenderdagen na de kennisgeving van de administratieve geldboete bedoeld in artikel 7.2. van dit reglement, uitgevoerd zijn."},{"id":"e5","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-d3d8f424702879365ff7bbf4","quote":"Wanneer aan deze voorwaarden cumulatief is voldaan, wordt het voertuig alsnog als een toegelaten voertuig beschouwd en vervalt de administratieve geldboete, wat zal worden vastgesteld door de beboetingsambtenaar."},{"id":"e6","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-d3d8f424702879365ff7bbf4","quote":"De aanvrager dient het bewijs van de goedgekeurde registratie en het bewijs van betaling van de in het retributiereglement op de lage-emissiezone vastgestelde retributie voor laattijdige registratie uiterlijk binnen voormelde periode van 30 kalenderdagen met een beveiligde zending te bezorgen aan de beboetingsambtenaar bedoeld in artikel 7.2. van dit reglement."},{"id":"e7","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-f21b170595a11ebb892c8351","quote":"§1. De registratie bedoeld in artikel 6.2, §1 van dit reglement is kosteloos."},{"id":"e8","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-f23c5dd76691447ca4bbf536","quote":"De lijst met relevante bewijsstukken voor de periode tot en met 26 april 2024 is opgenomen in bijlage 2 van dit reglement. De lijst met relevante bewijsstukken voor registraties die geldig zijn vanaf 27 april 2024 is opgenomen in bijlage 3 van dit reglement."},{"id":"e9","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-2aaf63df5e5d14801892458d","quote":"5° de motorvoertuigen vermeld in artikel 2, §1, 2° en 3° van het LEZ-besluit die zich in toepassing van artikel 2, §5 van het LEZ-besluit binnen de in het LEZ-besluit voorgeschreven termijn moeten registreren, maar deze registratie pas verrichten na deze termijn."},{"id":"e10","sourceId":"flemish-lez-government-decree-2016","passageId":"p-761ac3c954463815e1dbd353","versionId":"1535122","versionStart":"2025-12-15","quote":"§5. Als uit het EEG-certificaat van overeenstemming of uit een ander document dat door een overheidsinstantie is aanvaard, een andere emissienorm, een andere categorie of een ander brandstoftype voor het voertuig kan worden afgeleid dan de emissienorm, de categorie of het brandstoftype die in de LEZ-databank is opgenomen, dan kan de titularis van het voertuig de emissienorm, de categorie of het brandstoftype in de LEZ-databank laten aanpassen aan de hand van de voormelde documenten. Dat gebeurt door registratie bij de gemeente die een LEZ op haar grondgebied invoert, uiterlijk de dag na het betreden van een LEZ."},{"id":"e11","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-556edeecefc82a40fa114d26","quote":"De wijzigingen, zoals vastgesteld door de gemeenteraad in december 2023, treden in werking op 1 januari 2024."}],"actor":{"text":"Plate holder of a vehicle whose data in the LEZ database are to be adjusted under art. 2 § 5 of the Flemish LEZ order, that is where the EEC certificate of conformity or another document accepted by a public authority shows another emission norm, category or fuel type than the one in the LEZ database.","evidenceIds":["e1","e3","e10"]},"action":{"text":"Apply for the data adjustment with the EEC certificate or other relevant documents within the term.","evidenceIds":["e2","e3","e8"]},"conditions":[{"text":"Incomplete requests are rejected.","evidenceIds":["e3"]}],"exceptions":[{"text":"Late registration (art. 2.2, 5°: vehicles of art. 2 § 1, 2° and 3° of the Flemish LEZ order that had to register under art. 2 § 5 of that order but did so after the term): still possible within 30 calendar days of notification of the fine; if the proof of approval and of payment of the late fee reaches the fining officer by secured consignment in that period, the vehicle counts as admitted and the fine lapses.","evidenceIds":["e9","e4","e5","e6"]}],"timing":[{"text":"Within the term of the Flemish LEZ order, which art. 2 § 5 of that order (archived version dated from 15 December 2025) puts at the day after entering an LEZ at the latest; late variant within 30 calendar days after notification of the fine.","evidenceIds":["e2","e10","e4"]}],"quantities":[{"text":"The timely registration is free; the late one carries the late-registration fee of the price regulation.","evidenceIds":["e7","e6"]}],"limitations":["Archived coordinated text of the Antwerp municipal LEZ regulation as amended by council decision 2023_GR_00845 of 18 December 2023 (DOCX, SHA-256 42ca882e…); chapter 8 says the December 2023 changes take effect on 1 January 2024. Whether this text is still the version in force on 9 December 2026, and any later amendment, was not verified.","Art. 2 § 5 of the Flemish LEZ order of 26 February 2016 is quoted from source flemish-lez-government-decree-2016 in its article version dated from 15 December 2025, which is later than this municipal text of December 2023; the wording the municipal text referred to when adopted was not compared. The vehicle categories and emission norms of art. 2 § 1 of that order were not re-read for this proposition; fee amounts are in the separate Antwerp LEZ price regulation (source antwerp-lez-price-regulation-2026-2027).","Consequence stated in § 3: without a timely, approved registration the emission norm recorded in the LEZ database stays, so the vehicle is judged on those data.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-12-15","evidenceIds":["e10","e11"],"note":"Latest start among the quoted parts: art. 2 § 5 of the Flemish LEZ order, archived in the version from 15 December 2025, which gives the term (the day after entering a zone at the latest). The Antwerp rules in arts. 6.1 to 6.3 apply in the archived wording from 1 January 2024 (chapter 8 of the Antwerp LEZ regulation), and annex 3 from 27 April 2024. An earlier version of the Flemish term may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. Whether the city council changed the regulation after December 2023 was not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-1ec45898-945a-4dbf-b88c-01306d47172a

- inputSha256: `9d8e11f55440a33f8ee8b658f6dce9da7ca3ccc2e854f184887f08e6cb03bada`
- dependencyDigests: `{}`
- passages: antwerp-lez-regulation-2023-12-18/p-dd6cb7880f3e8e8ebd182b59 (context), antwerp-lez-regulation-2023-12-18/p-4ca4c649b13ea736c84b7dfb (cited), antwerp-lez-regulation-2023-12-18/p-8af25e6e1ed296fa68da9646 (context), antwerp-lez-regulation-2023-12-18/p-bc79129eb8285bd35eb7af40 (cited), antwerp-lez-regulation-2023-12-18/p-a070d0018610583f74b7eef5 (cited), antwerp-lez-regulation-2023-12-18/p-941f812ebf81d01769d0a23c (cited), antwerp-lez-regulation-2023-12-18/p-89179cb36f650f07e94ef558 (context), antwerp-lez-regulation-2023-12-18/p-1e7333672c742ae3fcd4f38e (context), antwerp-lez-regulation-2023-12-18/p-556edeecefc82a40fa114d26 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-1ec45898-945a-4dbf-b88c-01306d47172a","kind":"definition","title":"Antwerp LEZ regulation arts. 1.3, 4° and 5°, and 1.4: an LEZ permission (LEZ-toelating) is a paid individual permission giving one specific motor vehicle access, limited to at most one year and renewable if the conditions are met; an LEZ day pass is a paid permission for one specific vehicle valid on the calendar day for which it was bought until 6:00 the next day; a calendar day runs 0:00-23:59, a week is 7 consecutive calendar days and periods in months or years run from a date up to the day before the same date","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-4ca4c649b13ea736c84b7dfb","quote":"4° LEZ-toelating: een betalende individuele toelating die een specifiek motorvoertuig toegang verschaft tot de LEZ. Deze toelating wordt in de tijd beperkt tot maximaal 1 jaar en is, mits voldaan aan de voorwaarden, hernieuwbaar. De retributietarieven worden door de gemeenteraad vastgesteld in het retributiereglement op de lage-emissiezone."},{"id":"e2","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-4ca4c649b13ea736c84b7dfb","quote":"5° LEZ-dagpas: een betalende toelating die een specifiek motorvoertuig toegang verschaft tot de lage-emissiezone en enkel geldig is op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en met 6.00 uur van de kalenderdag nadien. Het retributietarief wordt door de gemeenteraad vastgesteld in het retributiereglement op de lage-emissiezone."},{"id":"e3","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-bc79129eb8285bd35eb7af40","quote":"§1. Onder een kalenderdag wordt in dit reglement begrepen: een kalenderdag van 0.00 uur tot en met 23.59 uur."},{"id":"e4","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-a070d0018610583f74b7eef5","quote":"§2. Onder een week wordt in dit reglement begrepen: de periode van 7 opeenvolgende kalenderdagen."},{"id":"e5","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-941f812ebf81d01769d0a23c","quote":"§3. Elke termijn die in dit reglement in maanden of in jaren uitgedrukt wordt, wordt gerekend van de zoveelste tot en met de dag vóór de zoveelste."},{"id":"e6","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-941f812ebf81d01769d0a23c","quote":"Bijvoorbeeld: een LEZ-toelating met een geldigheidsduur van 1 maand die ingaat op 15/03/2024, zal geldig zijn tot en met 14/04/2024."},{"id":"e7","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-556edeecefc82a40fa114d26","quote":"De wijzigingen, zoals vastgesteld door de gemeenteraad in december 2023, treden in werking op 1 januari 2024."}],"actor":{"text":"Holder or applicant of an Antwerp LEZ permission or day pass for a specific motor vehicle.","evidenceIds":["e1","e2"]},"action":{"text":"Defines the two paid access titles and how the regulation counts days, weeks, months and years.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"The LEZ permission is individual, for one specific vehicle, at most one year and renewable if the conditions are still met; the fee is set in the LEZ price regulation.","evidenceIds":["e1"]},{"text":"The day pass is for one specific vehicle and valid only on the calendar day bought, until 6:00 the following day; the fee is set in the LEZ price regulation.","evidenceIds":["e2"]}],"timing":[{"text":"Calendar day 0:00 to 23:59; week = 7 consecutive calendar days; month or year periods run up to and including the day before the same date (a one-month permission from 15 March 2024 is valid up to and including 14 April 2024).","evidenceIds":["e3","e4","e5","e6"]}],"quantities":[{"text":"Permission at most 1 year; day pass valid to 6:00 the next calendar day.","evidenceIds":["e1","e2"]}],"limitations":["Archived coordinated text of the Antwerp municipal LEZ regulation as amended by council decision 2023_GR_00845 of 18 December 2023 (DOCX, SHA-256 42ca882e…); chapter 8 says the December 2023 changes take effect on 1 January 2024. Whether this text is still the version in force on 9 December 2026, and any later amendment, was not verified.","The admission criteria themselves (vehicle categories and emission norms of art. 2 and the registration duties of arts. 2 § 5 and 4 of the Flemish LEZ order of 26 February 2016) are in the Flemish LEZ decree and order (sources flemish-lez-decree-2015, flemish-lez-government-decree-2016, flemish-lez-government-decree-2025-11-28), not in this regulation, and were not re-read for this proposition; fee amounts are in the separate Antwerp LEZ price regulation (source antwerp-lez-price-regulation-2026-2027).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e7"],"note":"Chapter 8 of the Antwerp LEZ regulation: the changes decided in December 2023 take effect on 1 January 2024, and that is the start of the archived coordinated text. The definitions in art. 1.3, 4° and 5°, and the rules on periods in art. 1.4 are read in that text; the example in art. 1.4 uses March 2024. Similar definitions may have applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. Whether the city council changed the regulation after December 2023 was not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-1f398836-7ee1-4dd4-bfa2-d119a58e91fd

- inputSha256: `c9674aef4012940fd3c03eb9c964fc33f74b8d2a8eac5da95e839f7fb081d089`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-483b83aea2c3bb683c206722 (context), brussels-air-climate-energy-code-2013/p-3f1e6a806880c00e6b194740 (cited), brussels-air-climate-energy-code-2013/p-9ee1ef4f2da877d54fb5c987 (context), brussels-air-climate-energy-code-2013/p-0a18e3c4040fc7d363f5d4ae (cited), brussels-air-climate-energy-code-2013/p-d0c231e97ab1819000d6f76a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1f398836-7ee1-4dd4-bfa2-d119a58e91fd","kind":"definition","title":"COBRACE art. 2.1.1, 9° (current version): the 'EPB-aangifte' (EPB declaration) is the document that describes the measures carried out on site with a view to meeting the EPB requirements and that determines by calculation whether or not those requirements are met","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-3f1e6a806880c00e6b194740","quote":"\" EPB-aangifte \" : het document dat de [3 op werf uitgevoerde maatregelen, met het oog op de naleving van de EPB-eisen beschrijft,]3 en dat door berekening bepaalt of die eisen [3 al dan niet]3 nageleefd zijn;"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0a18e3c4040fc7d363f5d4ae","quote":"(3)<ORD 2018-07-23/10, art. 4,1°-4,3° ; 4,5°-4,7° ; 4,9°-4,10°, 007; Inwerkingtreding : 01-01-2019>"}],"actor":{"text":"Not named in the definition; it defines a document used in the EPB procedure for building and renovation works in Brussels.","evidenceIds":["e1"]},"action":{"text":"The EPB declaration is the document that describes the measures carried out on site to meet the EPB requirements and determines by calculation whether or not those requirements are met.","evidenceIds":["e1"]},"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.1.1, 9° (current version). Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Justel amendment markers such as '[3 … ]3' are part of the quoted text; the archived file and passages carry the correct accented characters.","Justel prints a second version of art. 2.1.1 headed 'TOEKOMSTIG RECHT' (future law) whose changes enter into force on a date not yet set ('Inwerkingtreding : onbepaald', ORD 2024-03-07/16, art. 9, §§ 12-13); the proposition separates what the current version says from that future text.","The 'TOEKOMSTIG RECHT' version has the same wording for point 9° (passage p-f72e9d8bb406563a4a98dd5e); who draws up and files the declaration is set in other articles, not read for this record.","LR5 improvement 2026-12-24: split from lk-71b090da-6c31-4634-9fd3-2021da923625, which joined five definitions of art. 2.1.1; this record holds point 9° only (EPB-aangifte).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-71b090da-6c31-4634-9fd3-2021da923625","evidenceIds":["e1"],"note":"Point 9° (EPB declaration)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e2"],"note":"Start of the present wording of Art. 2.1.1, 9° of the Brussels Code of Air, Climate and Energy Management: the marked words come from the Ordinance of 23 July 2018, in force 1 January 2019. An earlier wording applied before. The separate definition of \"EPB-eisen\" (point 6°) was widened from 1 April 2024; this record does not state it."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-3388642f-75a6-4747-b09c-dafa175e2a48

- inputSha256: `788e98ff1f300b84b40793adc9ddfaf6addb9fdd47142e3895eec1d52970b557`
- dependencyDigests: `{}`
- passages: antwerp-lez-regulation-2023-12-18/p-782e41006cfb2217a70f82e0 (context), antwerp-lez-regulation-2023-12-18/p-2365575f30b7a1144bec9667 (cited), antwerp-lez-regulation-2023-12-18/p-dd6cb7880f3e8e8ebd182b59 (cited), antwerp-lez-regulation-2023-12-18/p-4ca4c649b13ea736c84b7dfb (context), antwerp-lez-regulation-2023-12-18/p-1e7333672c742ae3fcd4f38e (context), antwerp-lez-regulation-2023-12-18/p-556edeecefc82a40fa114d26 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-3388642f-75a6-4747-b09c-dafa175e2a48","kind":"definition","title":"Antwerp LEZ regulation arts. 1.1-1.2 (coordinated text, changes from 1 January 2024): the Antwerp low-emission zone, introduced on 1 February 2017, covers the municipal and regional roads in the area coloured on the map of annex 1: on the right bank the roads within the R1, extended beyond it with parts of the Schijnpoortweg and Posthofbrug, the Zurenborgbrug and Borsbeeksebrug, bounded north and south as listed and without three listed sections of the Singel (R10); on the left bank the roads between the R1, Beatrijslaan, Blancefloerlaan and the Scheldt; the zone signs are fixed in a supplementary traffic regulation","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-2365575f30b7a1144bec9667","quote":"De stad voert in toepassing van het Vlaamse decreet betreffende lage-emissiezones van 27 november 2015 en in toepassing van het besluit van de Vlaamse regering betreffende de lage-emissiezones van 26 februari 2016 op 1 februari 2017 een lage-emissiezone in op haar grondgebied."},{"id":"e2","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-dd6cb7880f3e8e8ebd182b59","quote":"De lage-emissiezone omvat de gemeente- en gewestwegen in het gebied zoals ingekleurd op de kaart in bijlage 1."},{"id":"e3","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-dd6cb7880f3e8e8ebd182b59","quote":"Op rechteroever bestaat de lage-emissiezone uit de gemeente- en gewestwegen\nbinnen de R1, zoals ingekleurd op de kaart in bijlage 1, uitgebreid met (tot buiten de R1):\ndeel Schijnpoortweg;\ndeel Posthofbrug;\nZurenborgbrug;\nBorsbeeksebrug,"},{"id":"e4","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-dd6cb7880f3e8e8ebd182b59","quote":"in het noorden begrensd door Kattendijkbrug, Mexicobruggen, Noorderlaan ten zuiden Groenendaallaan en de oever van Albertkanaal tot Lobroekdok, telkens zoals ingekleurd op de kaart in bijlage 1;"},{"id":"e5","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-dd6cb7880f3e8e8ebd182b59","quote":"in het zuiden begrensd door D’Herbouvillekaai ten noorden van Generaal Armstrongweg, zoals ingekleurd op de kaart in bijlage 1;"},{"id":"e6","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-dd6cb7880f3e8e8ebd182b59","quote":"en met uitzondering van volgende wegvakkken van de Singel (R10):\ntussen afrit Zuid en Kolonel Silvertopstraat voor verkeer rijdend richting Kiel;\ntussen Jan Van Rijswijcklaan en Generaal Lemanstraat in beide richtingen;\ntussen Turnhoutsebaan en Stenenbrug/Herentalsebaan in beide richtingen."},{"id":"e7","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-dd6cb7880f3e8e8ebd182b59","quote":"Op linkeroever bestaat de lage-emissiezone uit de gemeente- en gewestwegen gelegen tussen R1, Beatrijslaan vanaf ter hoogte van het Kaypad, Blancefloerlaan vanaf ter hoogte van Mariette Druartstraat, tot de Schelde, telkens zoals ingekleurd op de kaart in bijlage 1."},{"id":"e8","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-dd6cb7880f3e8e8ebd182b59","quote":"De plaatsing van de verkeersborden die het begin en het einde van de lage-emissiezone aanduiden wordt vastgesteld in een aanvullend verkeersreglement."},{"id":"e9","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-556edeecefc82a40fa114d26","quote":"De wijzigingen, zoals vastgesteld door de gemeenteraad in december 2023, treden in werking op 1 januari 2024."}],"actor":{"text":"City of Antwerp, which introduced the zone under the Flemish LEZ decree and order; drivers of motor vehicles on the listed roads are affected.","evidenceIds":["e1","e2"]},"action":{"text":"The LEZ consists of the municipal and regional roads in the area shown on the annex 1 map, delimited per river bank as described.","evidenceIds":["e2","e3","e7"]},"conditions":[{"text":"Right bank: roads within the R1, extended outside the R1 with part of the Schijnpoortweg, part of the Posthofbrug, the Zurenborgbrug and the Borsbeeksebrug.","evidenceIds":["e3"]},{"text":"Right bank limits: north at the Kattendijkbrug, Mexicobruggen, Noorderlaan south of the Groenendaallaan and the Albert Canal bank up to the Lobroekdok; south at the D'Herbouvillekaai north of the Generaal Armstrongweg.","evidenceIds":["e4","e5"]},{"text":"Left bank: roads between the R1, the Beatrijslaan from the Kaypad, the Blancefloerlaan from the Mariette Druartstraat, up to the Scheldt.","evidenceIds":["e7"]}],"exceptions":[{"text":"Three sections of the Singel (R10) are excluded: between exit Zuid and Kolonel Silvertopstraat for traffic towards Kiel, between Jan Van Rijswijcklaan and Generaal Lemanstraat in both directions, and between Turnhoutsebaan and Stenenbrug/Herentalsebaan in both directions.","evidenceIds":["e6"]}],"timing":[{"text":"The zone was introduced on 1 February 2017.","evidenceIds":["e1"]},{"text":"The position of the start and end signs is set in a separate supplementary traffic regulation.","evidenceIds":["e8"]}],"limitations":["Archived coordinated text of the Antwerp municipal LEZ regulation as amended by council decision 2023_GR_00845 of 18 December 2023 (DOCX, SHA-256 42ca882e…); chapter 8 says the December 2023 changes take effect on 1 January 2024. Whether this text is still the version in force on 9 December 2026, and any later amendment, was not verified.","The DOCX extraction drops list numbering, bullets and indentation, so the attachment of unnumbered list items to their introductory sentence follows the order of the paragraphs; check the original layout before relying on it. Here the north and south limits are read as belonging to the right-bank description.","The annex 1 map is not part of the extracted text and was not inspected; the exact boundary, and whether a given site address or access route is inside the zone, must be checked on the official map.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e9","e1"],"note":"Chapter 8 of the Antwerp LEZ regulation: the changes decided in December 2023 take effect on 1 January 2024, and that is the start of the archived coordinated text. The zone itself exists from 1 February 2017 (art. 1.1). The text does not show when the present boundary in art. 1.2 was set, so the same boundary may have applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. Whether the city council changed the regulation after December 2023 was not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-476c699b-7452-4617-8384-795522f950bb

- inputSha256: `704c0136c612e0897c746bf21db09857900e12e125ed8f469de0a9dee3898abc`
- dependencyDigests: `{}`
- passages: antwerp-lez-regulation-2023-12-18/p-fe67500dff6dbba199686d5d (context), antwerp-lez-regulation-2023-12-18/p-db06e6677cad823c55270108 (cited), antwerp-lez-regulation-2023-12-18/p-1e870dd51e48db4ff2b43afb (context), antwerp-lez-regulation-2023-12-18/p-481d1d85147663c1ad2c4a30 (context), antwerp-lez-regulation-2023-12-18/p-90667587e70b3ee8b8dfc345 (cited), antwerp-lez-regulation-2023-12-18/p-76bc73b03b2b4788fb1ecec5 (context), antwerp-lez-regulation-2023-12-18/p-1e7333672c742ae3fcd4f38e (context), antwerp-lez-regulation-2023-12-18/p-556edeecefc82a40fa114d26 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-476c699b-7452-4617-8384-795522f950bb","kind":"deadline","title":"Antwerp LEZ regulation arts. 3.3 § 3 and 4.3 § 4: any change concerning an approved registration, a registered vehicle or the conditions of an LEZ permission must be reported in writing to the LEZ manager by the plate holder or the applicant within 3 calendar days; a permission whose conditions are no longer met is withdrawn without refund","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-db06e6677cad823c55270108","quote":"§3. Elke mogelijke wijziging met betrekking tot een goedgekeurde registratie moet door de titularis van de nummerplaat of de aanvrager binnen de 3 kalenderdagen aan de LEZ-beheerder schriftelijk"},{"id":"e2","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-90667587e70b3ee8b8dfc345","quote":"§4. Elke mogelijke wijziging met betrekking tot het geregistreerde voertuig of de toelatingsvoorwaarden moet door de titularis van de nummerplaat of de aanvrager binnen de 3 kalenderdagen aan de LEZ-beheerder schriftelijk worden gemeld. Indien vastgesteld wordt dat niet meer aan de toelatingsvoorwaarden voldaan is, wordt de LEZ-toelating ingetrokken zonder terugbetaling."},{"id":"e3","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-556edeecefc82a40fa114d26","quote":"De wijzigingen, zoals vastgesteld door de gemeenteraad in december 2023, treden in werking op 1 januari 2024."}],"actor":{"text":"Plate holder or applicant of an approved LEZ registration or LEZ permission.","evidenceIds":["e1","e2"]},"action":{"text":"Report in writing to the LEZ manager every possible change concerning the approved registration, the registered vehicle or the permission conditions.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Consequence: if the permission conditions are found no longer met, the LEZ permission is withdrawn without refund.","evidenceIds":["e2"]}],"timing":[{"text":"Within 3 calendar days ('binnen de 3 kalenderdagen'); the text does not say from which moment the period runs.","evidenceIds":["e1","e2"]}],"limitations":["Archived coordinated text of the Antwerp municipal LEZ regulation as amended by council decision 2023_GR_00845 of 18 December 2023 (DOCX, SHA-256 42ca882e…); chapter 8 says the December 2023 changes take effect on 1 January 2024. Whether this text is still the version in force on 9 December 2026, and any later amendment, was not verified.","Art. 3.3 § 3 names a preferred e-mail channel of the city; the address is an institutional contact and is not repeated here.","What counts as a 'possible change' (for example a new plate, a sale or a technical modification) is not defined in the quoted text.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e3"],"note":"Chapter 8 of the Antwerp LEZ regulation: the changes decided in December 2023 take effect on 1 January 2024, and that is the start of the archived coordinated text. The duty to report changes within 3 calendar days (arts. 3.3 § 3 and 4.3 § 4) may be older; the text does not mark which paragraphs changed."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. Whether the city council changed the regulation after December 2023 was not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-4f8e3219-b559-4d7c-90b2-dbd441ddabdf

- inputSha256: `bd9f69f6543daeacc97c1744cf591c55d557da8be97b292357f6cd53f7cab9de`
- dependencyDigests: `{}`
- passages: antwerp-lez-regulation-2023-12-18/p-89179cb36f650f07e94ef558 (context), antwerp-lez-regulation-2023-12-18/p-2aaf63df5e5d14801892458d (cited), antwerp-lez-regulation-2023-12-18/p-e033ee7eb63c5c0c3b63b8c4 (context), antwerp-lez-regulation-2023-12-18/p-e4b31eb2d1e5d0fe6ea85523 (context), antwerp-lez-regulation-2023-12-18/p-b582b21e4753162338ff70e6 (cited), antwerp-lez-regulation-2023-12-18/p-7ae85ce09688ab66be4e744f (context), antwerp-lez-regulation-2023-12-18/p-e36164ea8b2c4822ab4f0760 (context), antwerp-lez-regulation-2023-12-18/p-eda32163746dd57e1109bcb2 (cited), antwerp-lez-regulation-2023-12-18/p-59e7dd92ff01d412d73abfa8 (context), antwerp-lez-regulation-2023-12-18/p-1e7333672c742ae3fcd4f38e (context), antwerp-lez-regulation-2023-12-18/p-556edeecefc82a40fa114d26 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-4f8e3219-b559-4d7c-90b2-dbd441ddabdf","kind":"deadline","title":"Antwerp LEZ regulation arts. 2.2, 4°, 3.2 § 2 and 3.4 § 2: a vehicle that had to register under art. 4 of the Flemish LEZ order but registered late is still treated as admitted, and the administrative fine lapses, if within 30 calendar days of notification of the fine the registration is done and the proof of the approved registration and of payment of the late-registration fee reach the fining officer by secured consignment","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-2aaf63df5e5d14801892458d","quote":"4° de motorvoertuigen die vallen onder één of meer van de categorieën zoals opgesomd in artikel 2, §1, 2° tot en met 4° van het LEZ-besluit en die zich in toepassing van artikel 4 van het LEZ-besluit verplicht en binnen de in het LEZ-besluit voorgeschreven termijn moeten registreren,"},{"id":"e2","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-b582b21e4753162338ff70e6","quote":"§2. De registratie bedoeld in artikel 2.2, 4° van dit reglement moet ten laatste binnen de 30 kalenderdagen na de kennisgeving van de administratieve geldboete bedoeld in artikel 7.2. van dit reglement, uitgevoerd zijn."},{"id":"e3","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-b582b21e4753162338ff70e6","quote":"De aanvrager dient het bewijs van de goedgekeurde registratie en het bewijs van betaling van de in het retributiereglement op de lage-emissiezone vastgestelde retributie voor laattijdige registratie uiterlijk binnen voormelde periode van 30 kalenderdagen met een beveiligde zending te bezorgen aan de beboetingsambtenaar bedoeld in artikel 7.2. van dit reglement."},{"id":"e4","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-b582b21e4753162338ff70e6","quote":"Wanneer aan deze voorwaarden cumulatief is voldaan, wordt het voertuig alsnog als een toegelaten voertuig beschouwd en vervalt de administratieve geldboete, wat zal worden vastgesteld door de beboetingsambtenaar. De registratie kan gebeuren via een specifiek hiervoor voorzien e-loket."},{"id":"e5","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-eda32163746dd57e1109bcb2","quote":"§2. Het retributietarief voor de registratie bedoeld in artikel 3.2, §2 van dit reglement wordt door de gemeenteraad vastgesteld in het retributiereglement op de lage-emissiezone."},{"id":"e6","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-556edeecefc82a40fa114d26","quote":"De wijzigingen, zoals vastgesteld door de gemeenteraad in december 2023, treden in werking op 1 januari 2024."}],"actor":{"text":"Applicant for a vehicle of art. 2 § 1, 2° to 4° of the Flemish LEZ order that had to register under art. 4 of that order and did so late; the fining officer decides.","evidenceIds":["e1","e3","e4"]},"action":{"text":"Complete the registration and send the proof of approval and of payment of the late-registration fee by secured consignment to the fining officer.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Both conditions are cumulative; the fining officer records that the vehicle counts as admitted and that the fine lapses.","evidenceIds":["e4"]}],"timing":[{"text":"Within 30 calendar days after notification of the administrative fine of art. 7.2.","evidenceIds":["e2","e3"]}],"quantities":[{"text":"A late-registration fee set by the council in the LEZ price regulation is payable.","evidenceIds":["e3","e5"]}],"limitations":["Archived coordinated text of the Antwerp municipal LEZ regulation as amended by council decision 2023_GR_00845 of 18 December 2023 (DOCX, SHA-256 42ca882e…); chapter 8 says the December 2023 changes take effect on 1 January 2024. Whether this text is still the version in force on 9 December 2026, and any later amendment, was not verified.","The admission criteria themselves (vehicle categories and emission norms of art. 2 and the registration duties of arts. 2 § 5 and 4 of the Flemish LEZ order of 26 February 2016) are in the Flemish LEZ decree and order (sources flemish-lez-decree-2015, flemish-lez-government-decree-2016, flemish-lez-government-decree-2025-11-28), not in this regulation, and were not re-read for this proposition; fee amounts are in the separate Antwerp LEZ price regulation (source antwerp-lez-price-regulation-2026-2027).","'Beveiligde zending' is defined by reference to art. 2 of the Flemish LEZ decree (art. 1.3, 12°), which was not re-read here.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e6"],"note":"Chapter 8 of the Antwerp LEZ regulation: the changes decided in December 2023 take effect on 1 January 2024, and that is the start of the archived coordinated text. The late-registration rules (arts. 2.2, 4°, 3.2 § 2 and 3.4 § 2) may be older. The fee is set in a separate price regulation, whose present version runs from 1 January 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. Whether the city council changed the regulation after December 2023 was not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-53e159d4-a4e0-48af-b55e-f0e8939c91c6

- inputSha256: `eae31b8973de675133b7e2b334dc5519ced8c98256b4ae2a84974aba4ea54494`
- dependencyDigests: `{}`
- passages: antwerp-lez-regulation-2023-12-18/p-e033ee7eb63c5c0c3b63b8c4 (context), antwerp-lez-regulation-2023-12-18/p-3e311b59e2a01339609e4ca0 (cited), antwerp-lez-regulation-2023-12-18/p-2beec8979a625351e9294aee (context), antwerp-lez-regulation-2023-12-18/p-e4b31eb2d1e5d0fe6ea85523 (cited), antwerp-lez-regulation-2023-12-18/p-b582b21e4753162338ff70e6 (context), antwerp-lez-regulation-2023-12-18/p-7ae85ce09688ab66be4e744f (cited), antwerp-lez-regulation-2023-12-18/p-a406765ba432d2ef882ca129 (context), antwerp-lez-regulation-2023-12-18/p-4efd3f8fdf20cc45b70c4cdc (cited), antwerp-lez-regulation-2023-12-18/p-fe67500dff6dbba199686d5d (cited), antwerp-lez-regulation-2023-12-18/p-db06e6677cad823c55270108 (context), antwerp-lez-regulation-2023-12-18/p-1e870dd51e48db4ff2b43afb (context), antwerp-lez-regulation-2023-12-18/p-e36164ea8b2c4822ab4f0760 (cited), antwerp-lez-regulation-2023-12-18/p-eda32163746dd57e1109bcb2 (context), antwerp-lez-regulation-2023-12-18/p-1e7333672c742ae3fcd4f38e (context), antwerp-lez-regulation-2023-12-18/p-556edeecefc82a40fa114d26 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-53e159d4-a4e0-48af-b55e-f0e8939c91c6","kind":"deadline","title":"Antwerp LEZ regulation arts. 3.1-3.4 § 1: a motor vehicle that must register under art. 4 of the Flemish LEZ order registers at the latest within the term of that order, at the earliest 4 months before entering the zone, possibly through an e-counter; the applicant proves the vehicle's category with the documents listed in annex 2 (up to 26 April 2024) or annex 3 (from 27 April 2024); the registration is final only on express approval by the LEZ manager, stays valid while the vehicle and plate meet the access conditions, and is free of charge","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-3e311b59e2a01339609e4ca0","quote":"De motorvoertuigen die vallen onder één of meer van de categorieën zoals opgesomd in artikel 2 van het LEZ-besluit en die zich in toepassing van artikel 4 van het LEZ-besluit verplicht moeten registreren."},{"id":"e2","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-e4b31eb2d1e5d0fe6ea85523","quote":"§1. De registratie bedoeld in artikel 2.2, 1° van dit reglement moet ten laatste binnen de termijn voorgeschreven in het LEZ-besluit uitgevoerd zijn. De registratieprocedure kan ten vroegste 4 maanden voor het betreden van de lage-emissiezone opgestart worden. De registratie kan gebeuren via een e-loket."},{"id":"e3","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-7ae85ce09688ab66be4e744f","quote":"§3. Om een motorvoertuig geldig te kunnen registreren, moet de aanvrager bewijzen dat het betreffende motorvoertuig waarvoor de aanvraag gebeurt onder één of meer van de categorieën van artikel 2 van het LEZ-besluit valt. De aanvrager maakt bij zijn aanvraag alle relevante (bewijs)stukken over."},{"id":"e4","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-7ae85ce09688ab66be4e744f","quote":"De lijst met relevante bewijsstukken voor de periode tot en met 26 april 2024 is opgenomen in bijlage 2 van dit reglement. De lijst met relevante bewijsstukken voor registraties die geldig zijn vanaf 27 april 2024 is opgenomen in bijlage 3 van dit reglement. Het college van burgemeester en schepenen is bevoegd om deze lijst te wijzigen en/of aan te vullen."},{"id":"e5","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-4efd3f8fdf20cc45b70c4cdc","quote":"§1. De registratie van het motorvoertuig is definitief vanaf de uitdrukkelijke goedkeuring ervan door de LEZ-beheerder."},{"id":"e6","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-fe67500dff6dbba199686d5d","quote":"§2. De registratie is geldig zolang het geregistreerde motorvoertuig met de nummerplaat waaronder het geregistreerd werd, voldoet aan de toegangsvoorwaarden zoals vastgelegd in artikel 2 van het LEZ-besluit."},{"id":"e7","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-e36164ea8b2c4822ab4f0760","quote":"§1. De registratie bedoeld in artikel 3.2, §1 van dit reglement is kosteloos."},{"id":"e8","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-556edeecefc82a40fa114d26","quote":"De wijzigingen, zoals vastgesteld door de gemeenteraad in december 2023, treden in werking op 1 januari 2024."}],"actor":{"text":"Applicant (usually the plate holder) for a vehicle that must register under art. 4 of the Flemish LEZ order; the LEZ manager approves.","evidenceIds":["e1","e3","e5"]},"action":{"text":"Register the vehicle in time, proving its category with the relevant documents, before relying on the registration to enter the zone.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The vehicle falls under a category of art. 2 of the Flemish LEZ order and must register under art. 4 of that order.","evidenceIds":["e1"]},{"text":"The applicant proves the category and supplies all relevant documents; the document lists are annex 2 (to 26 April 2024) and annex 3 (registrations valid from 27 April 2024), which the college may change.","evidenceIds":["e3","e4"]},{"text":"The registration becomes final only on the LEZ manager's express approval and remains valid while the vehicle under that plate meets the art. 2 access conditions.","evidenceIds":["e5","e6"]}],"timing":[{"text":"At the latest within the term set by the Flemish LEZ order; at the earliest 4 months before entering the zone.","evidenceIds":["e2"]}],"quantities":[{"text":"The timely registration is free of charge.","evidenceIds":["e7"]}],"limitations":["Archived coordinated text of the Antwerp municipal LEZ regulation as amended by council decision 2023_GR_00845 of 18 December 2023 (DOCX, SHA-256 42ca882e…); chapter 8 says the December 2023 changes take effect on 1 January 2024. Whether this text is still the version in force on 9 December 2026, and any later amendment, was not verified.","The admission criteria themselves (vehicle categories and emission norms of art. 2 and the registration duties of arts. 2 § 5 and 4 of the Flemish LEZ order of 26 February 2016) are in the Flemish LEZ decree and order (sources flemish-lez-decree-2015, flemish-lez-government-decree-2016, flemish-lez-government-decree-2025-11-28), not in this regulation, and were not re-read for this proposition; fee amounts are in the separate Antwerp LEZ price regulation (source antwerp-lez-price-regulation-2026-2027).","Annexes 2 and 3 (lists of evidence documents) were not read for this proposition.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-27","evidenceIds":["e4","e8"],"note":"Latest start among the parts: the list of evidence in annex 3 of the Antwerp LEZ regulation counts for registrations valid from 27 April 2024 (art. 3.2 § 3). The other rules of arts. 3.1 to 3.4 apply in the archived wording from 1 January 2024 (chapter 8), until 26 April 2024 with annex 2. An earlier wording may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. Whether the city council changed the regulation after December 2023 was not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-56b1347e-4ad8-45b0-ad56-ea0a0b2fb9bd

- inputSha256: `66384a53cc38f1f8c476c8c1baf1432e77474c5e2291c4ecaac73605e9524125`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-8d0cf4dedf8512d0ccad99de (context), brussels-air-climate-energy-code-2013/p-0634cd19e3681d8de4af853d (cited), brussels-air-climate-energy-code-2013/p-7fc381cf4484761ac2c48e5c (cited), brussels-air-climate-energy-code-2013/p-7761f05bd798495dcfdd783f (context), brussels-air-climate-energy-code-2013-fr/p-b192a2a9c7e444162026b30e (context), brussels-air-climate-energy-code-2013-fr/p-6a370b099e886d2d8ab944de (cited), brussels-air-climate-energy-code-2013-fr/p-e46ffb8d0e3f72dac5d04d01 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-56b1347e-4ad8-45b0-ad56-ea0a0b2fb9bd","kind":"prohibition","title":"COBRACE art. 2.2.28 § 1: every liquid-fuel boiler placed after 1 June 2025 (French text 'placée après le 1er juin 2025'; the Dutch word before the date is garbled in the saved copy) must run exclusively on a renewable liquid fuel (made exclusively from biomass and meeting sustainability criteria) and have a thermal efficiency and particle emissions equivalent to gas condensing boilers; the government sets derogation criteria where compliance is technically, economically or functionally not feasible and the examination procedure, requests go to Brussels Environment, and the government organises an appeal to the Environment College along the elements the article lists (among them a registered letter within thirty working days)","jurisdiction":"BE-BRU","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0634cd19e3681d8de4af853d","quote":"Elke verwarmingsketel aangedreven met vloeibare brandstof die nss 1 juni 2025 wordt ge"},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0634cd19e3681d8de4af853d","quote":"hij wordt uitsluitend aangedreven door een hernieuwbare vloeibare brandstof; en"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0634cd19e3681d8de4af853d","quote":"zijn thermisch rendement en zijn deeltjesuitstoot zijn gelijkwaardig aan die van gascondensatieketels."},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0634cd19e3681d8de4af853d","quote":"een vloeibare brandstof voor verwarming die uitsluitend gemaakt is op basis van biomassa en die voldoet aan de duurzaamheidscriteria"},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0634cd19e3681d8de4af853d","quote":"De Regering bepaalt de afwijkingscriteria, wanneer de naleving van de in de voorgaande paragrafen genoemde voorwaarden technisch, economisch of functioneel niet haalbaar is]2."},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0634cd19e3681d8de4af853d","quote":"De verzoeken tot afwijking worden bij Leefmilieu Brussel ingediend."},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0634cd19e3681d8de4af853d","quote":"het beroep dient binnen dertig werkdagen na de ontvangst van de kennisgeving van de beslissing of na het verstrijken van de termijn om een uitspraak te doen aan het Milieucollege te worden gericht per aangetekend schrijven ;"},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-7fc381cf4484761ac2c48e5c","quote":"(2)<ORD 2024-03-07/16, art. 45, 017; Inwerkingtreding : 01-04-2024>"},{"id":"e9","sourceId":"brussels-air-climate-energy-code-2013-fr","passageId":"p-6a370b099e886d2d8ab944de","quote":"Toute chaudière alimentée par un combustible liquide, placée après le 1er juin 2025, répond aux conditions suivantes:"},{"id":"e10","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0634cd19e3681d8de4af853d","quote":"De Regering [2 ...]2 bepaalt de onderzoeksprocedure voor de verzoeken tot afwijking."},{"id":"e11","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-0634cd19e3681d8de4af853d","quote":"De Regering organiseert de wijze waarop beroep kan worden ingesteld tegen de afwezigheid van een beslissing binnen de voorziene termijn of tegen de beslissing van Leefmilieu Brussel tot weigering van de afwijking, rekening houdend met de volgende elementen :"}],"actor":{"text":"Installers and owners placing liquid-fuel (oil) boilers in Brussels; art. 2.2.28 § 1 is framed on the boiler and does not name who must comply.","evidenceIds":["e1","e9"]},"action":{"text":"Install only liquid-fuel boilers that run exclusively on renewable liquid fuel and match gas condensing boilers in efficiency and particle emissions.","evidenceIds":["e1","e2","e3","e9"]},"conditions":[{"text":"Renewable liquid fuel: heating fuel made exclusively from biomass meeting the sustainability criteria.","evidenceIds":["e4"]}],"exceptions":[{"text":"Derogation where compliance with the conditions is technically, economically or functionally not feasible: the government sets the derogation criteria and the examination procedure, and requests are filed with Brussels Environment; the implementing government decree was not read.","evidenceIds":["e5","e6","e10"]}],"timing":[{"text":"Boilers placed after 1 June 2025: the equally authentic French text reads 'placée après le 1er juin 2025'; the Dutch copy reads 'nss 1 juni 2025', a garbled word, and cannot settle the boundary by itself.","evidenceIds":["e1","e9"]},{"text":"Appeal: the government organises the appeal against a refusal of a derogation by Brussels Environment or against the absence of a decision in time, taking into account the elements the article lists, among them an appeal to the Environment College by registered letter within thirty working days; the implementing decree was not read.","evidenceIds":["e7","e11"]},{"text":"Wording from the ordinance of 7 March 2024 (in force 1 April 2024).","evidenceIds":["e8"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.2.28 §§ 1 and 2. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the equally authentic French text (brussels-air-climate-energy-code-2013-fr, updated to the same date) was compared for the date in § 1.","Justel amendment markers such as '[3 … ]3' are part of the quoted text; the archived file and passages carry the correct accented characters.","The footnotes for art. 2.2.28 are in the next passage p-7fc381cf4484761ac2c48e5c (context).","Fines for breaches are in art. 2.6.2/1 (lk-ae9f10aa-6480-462a-b466-3ed04a0ac1a8; art. 2.6.2/1 applies to installations not classified under the environmental permit ordinance). Flie must not block a quote for an oil boiler; it may show the rule with its source as information.","LR5 improvement 2026-12-24: the date boundary now follows the French text ('after 1 June 2025', not 'from'); the stale U+FFFD extraction note was replaced; the derogation and appeal are stated as rules the government organises along the listed elements.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-06-02","evidenceIds":["e9","e8"],"note":"Art. 2.2.28 § 1 of the Brussels Code of Air, Climate and Energy Management covers boilers placed after 1 June 2025 (French text), so the first day is 2 June 2025; this day is worked out from the text. The Dutch word before the date is garbled. The paragraph itself, with the power to grant derogations, is in force from 1 April 2024 (Ordinance of 7 March 2024)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-8dc8a07a-4f6b-4d54-86d1-862c4058c95d

- inputSha256: `95472897cf6ca6b7f7ce82f1188f60d5780d80f62467cad8a8bf343cade3cc52`
- dependencyDigests: `{}`
- passages: antwerp-lez-regulation-2023-12-18/p-76bc73b03b2b4788fb1ecec5 (context), antwerp-lez-regulation-2023-12-18/p-d9502739cbfea40b91600be2 (cited), antwerp-lez-regulation-2023-12-18/p-31884373f85a421b191677e4 (context), antwerp-lez-regulation-2023-12-18/p-0fa8b0a513bf78ba52e6b3cf (cited), antwerp-lez-regulation-2023-12-18/p-66c04797018020469c1cdc2e (cited), antwerp-lez-regulation-2023-12-18/p-058154839344b9df5ebc7894 (cited), antwerp-lez-regulation-2023-12-18/p-9a0ed24eab28eb131d0e4d5a (context), antwerp-lez-regulation-2023-12-18/p-ac3123306a4e33e25b073f9e (cited), antwerp-lez-regulation-2023-12-18/p-e0182cda47a80d26e0be7e77 (cited), antwerp-lez-regulation-2023-12-18/p-128276644a968606f0ba0504 (context), antwerp-lez-regulation-2023-12-18/p-1e7333672c742ae3fcd4f38e (context), antwerp-lez-regulation-2023-12-18/p-556edeecefc82a40fa114d26 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-8dc8a07a-4f6b-4d54-86d1-862c4058c95d","kind":"threshold","title":"Antwerp LEZ regulation arts. 5.1-5.3: every motor vehicle can get an LEZ day pass, at most 12 times per calendar year per number plate, bought at the earliest 4 months before and at the latest the calendar day after entering the zone, with plate and country of registration, possibly through an e-counter; it is valid after payment for the calendar day bought until 6:00 the next day, and is neither transferable nor refundable except in the cases of the LEZ price regulation","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-d9502739cbfea40b91600be2","quote":"Alle motorvoertuigen komen in aanmerking voor een LEZ-dagpas."},{"id":"e2","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-0fa8b0a513bf78ba52e6b3cf","quote":"§1. De LEZ-dagpas kan maximum 12 keer per kalenderjaar aangekocht worden voor de betrokken nummerplaat.\nDe LEZ-dagpas kan ten vroegste 4 maanden vóór het betreden van de lage-emissiezone en uiterlijk de kalenderdag na het betreden van de lage-emissiezone aangekocht worden."},{"id":"e3","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-66c04797018020469c1cdc2e","quote":"§2. Bij het aankopen van een LEZ-dagpas worden de nummerplaat en het land van inschrijving aan de LEZ-beheerder bezorgd."},{"id":"e4","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-ac3123306a4e33e25b073f9e","quote":"§1. De LEZ-dagpas is geldig na betaling van de vergoeding bedoeld in het retributiereglement op de lage-emissiezone van de stad Antwerpen en geeft het motorvoertuig waarvoor de LEZ-dagpas aangeschaft werd toegang tot de lage-emissiezone op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en met 6.00 uur van de kalenderdag nadien."},{"id":"e5","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-e0182cda47a80d26e0be7e77","quote":"§2. De verleende LEZ-dagpas is niet overdraagbaar en niet-terugbetaalbaar behoudens in de gevallen bepaald in het retributiereglement op de lage-emissiezone van de stad Antwerpen."},{"id":"e6","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-058154839344b9df5ebc7894","quote":"§3. De aanvraag kan gebeuren via een e-loket."},{"id":"e7","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-556edeecefc82a40fa114d26","quote":"De wijzigingen, zoals vastgesteld door de gemeenteraad in december 2023, treden in werking op 1 januari 2024."}],"actor":{"text":"Buyer of an Antwerp LEZ day pass for a vehicle (any motor vehicle).","evidenceIds":["e1","e3"]},"action":{"text":"Buy a day pass for the plate, giving plate and country of registration; the pass gives access only once paid.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"The request can be made through an e-counter (art. 5.2 § 3).","evidenceIds":["e6"]}],"exceptions":[{"text":"Not transferable and not refundable, except in the cases of the LEZ price regulation.","evidenceIds":["e5"]}],"timing":[{"text":"Buy at the earliest 4 months before and at the latest the calendar day after entering the zone.","evidenceIds":["e2"]},{"text":"Valid on the calendar day bought until 6:00 the next calendar day.","evidenceIds":["e4"]}],"quantities":[{"text":"At most 12 day passes per calendar year per number plate.","evidenceIds":["e2"]}],"limitations":["Archived coordinated text of the Antwerp municipal LEZ regulation as amended by council decision 2023_GR_00845 of 18 December 2023 (DOCX, SHA-256 42ca882e…); chapter 8 says the December 2023 changes take effect on 1 January 2024. Whether this text is still the version in force on 9 December 2026, and any later amendment, was not verified.","Day-pass prices and refund cases are in the LEZ price regulation (source antwerp-lez-price-regulation-2026-2027; see lk-441c3765-7ee3-4612-8430-c707b0b82b43).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e7"],"note":"Chapter 8 of the Antwerp LEZ regulation: the changes decided in December 2023 take effect on 1 January 2024, and that is the start of the archived coordinated text. The day-pass rules in arts. 5.1 to 5.3, with the limit of 12 passes a year, may have applied earlier in the same or another wording."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. Whether the city council changed the regulation after December 2023 was not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-97f9a1f3-1712-49fd-b7ee-c3d5da3b1acd

- inputSha256: `1e30731a07cdcf87fd7e4a1a3d50c5272f1f208da17251860d54bcb4b49bd05c`
- dependencyDigests: `{}`
- passages: antwerp-lez-regulation-2023-12-18/p-1e7333672c742ae3fcd4f38e (context), antwerp-lez-regulation-2023-12-18/p-556edeecefc82a40fa114d26 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-97f9a1f3-1712-49fd-b7ee-c3d5da3b1acd","kind":"exception","title":"Antwerp LEZ regulation art. 7.4: non-admitted vehicles that enter the LEZ because of listed calamities or special circumstances owe no administrative fine, including emergency-plan coordination, exercises and activated disciplinary emergency plans, a traffic diversion imposed by the police or the road manager that forces through traffic from outside the zone through it, police-escorted events and pandemic calls; the responsible body reports the event to the LEZ manager and the fining officer within a week, with the plate lists or certificates that the situation requires","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-556edeecefc82a40fa114d26","quote":"Indien er zich calamiteiten of bijzondere omstandigheden voordoen en er ten gevolge hiervan niet-toegelaten voertuigen de lage-emissiezone betreden, zullen deze geen administratieve geldboete verschuldigd zijn."},{"id":"e2","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-556edeecefc82a40fa114d26","quote":"een operationele coördinatie of een administratieve fase die in het kader van het Koninklijk Besluit van 16 februari 2006 betreffende de nood- en interventieplannen afgekondigd wordt;"},{"id":"e3","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-556edeecefc82a40fa114d26","quote":"een verkeersgeleiding of wegomleiding die door politie of wegbeheerder wordt opgelegd en waardoor doorgaand verkeer van buiten de lage-emissiezone verplicht afgeleid wordt via de lage-emissiezone;\neen evenement waarbij niet-toegelaten voertuigen zich onder begeleiding van de politie doorheen de lage-emissiezone verplaatsen;"},{"id":"e4","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-556edeecefc82a40fa114d26","quote":"een pandemie waarbij niet-toegelaten voertuigen zich in de LEZ-zone begeven ingevolge een uitdrukkelijke schriftelijke oproep of vordering van de stedelijke, provinciale, Vlaamse of federale overheid of ingevolge een algemene beslissing van de stedelijke overheid om de lage-emissiezone tijdelijk buiten werking te stellen."},{"id":"e5","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-556edeecefc82a40fa114d26","quote":"De calamiteiten of bijzondere omstandigheden zoals bedoeld in dit artikel worden uiterlijk binnen de week na de dag waarop de gebeurtenis zich voordeed door de verantwoordelijke instantie gemeld aan de LEZ-beheerder en aan de beboetingsambtenaar."},{"id":"e6","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-556edeecefc82a40fa114d26","quote":"een gemeentelijke, provinciale of federale inzetoefening die in het kader van hetzelfde Koninklijk Besluit op het grondgebied van de stad Antwerpen binnen de lage-emissiezone doorgaat en in de gemeentelijke veiligheidscel afgesproken werd;\neen monodisciplinair noodplan van een discipline dat conform hetzelfde Koninklijk Besluit geactiveerd wordt en waarvoor voertuigen zich binnen het kader van het afgekondigde noodplan in de lage-emissiezone moeten begeven;"},{"id":"e7","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-556edeecefc82a40fa114d26","quote":"Bijkomend wordt naargelang de situatie binnen dezelfde termijn:\nde inzet van niet-toegelaten voertuigen in het kader van een noodplan geattesteerd door het hoofd van de discipline die het monodisciplinair noodplan opstartte;\nna de activatie van de operationele coördinatie, de fase of de oefening een lijst van de nummerplaten van de niet-toegelaten motorvoertuigen die omwille van de interventie de lage-emissiezone binnenreden door de rampenambtenaar van de stad Antwerpen bezorgd. In het geval van een monodisciplinair plan wordt deze lijst door het disciplinehoofd overgemaakt;"},{"id":"e8","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-556edeecefc82a40fa114d26","quote":"door de politie een lijst bezorgd van de nummerplaten van niet-toegelaten voertuigen die zich in het kader van het evenement onder begeleiding van de politie doorheen de lage-emissiezone verplaatst hebben."},{"id":"e9","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-556edeecefc82a40fa114d26","quote":"De wijzigingen, zoals vastgesteld door de gemeenteraad in december 2023, treden in werking op 1 januari 2024."}],"actor":{"text":"Drivers of non-admitted vehicles in the listed situations; the responsible body (emergency services, police, road manager or authority) reports.","evidenceIds":["e1","e5"]},"action":{"text":"No administrative fine is owed for entering the LEZ as a result of a listed calamity or special circumstance.","evidenceIds":["e1"]},"conditions":[{"text":"Listed situations: operational coordination or administrative phase under the royal decree of 16 February 2006 on emergency plans; agreed emergency exercises; an activated single-discipline emergency plan; a traffic diversion imposed by the police or road manager forcing through traffic from outside the zone via the zone; police-escorted events; a pandemic with an express written call or a general city decision to suspend the zone.","evidenceIds":["e2","e3","e4","e6"]}],"timing":[{"text":"The responsible body reports the event to the LEZ manager and the fining officer at the latest within the week after the day it occurred. Within the same period, depending on the situation: the head of the discipline that started a single-discipline emergency plan certifies the use of non-admitted vehicles; the city's disaster officer (or the head of discipline for a single-discipline plan) provides the list of number plates after an operational coordination, phase or exercise; the police provide the list of number plates for a police-escorted event.","evidenceIds":["e5","e7","e8"]}],"limitations":["Archived coordinated text of the Antwerp municipal LEZ regulation as amended by council decision 2023_GR_00845 of 18 December 2023 (DOCX, SHA-256 42ca882e…); chapter 8 says the December 2023 changes take effect on 1 January 2024. Whether this text is still the version in force on 9 December 2026, and any later amendment, was not verified.","The exemption for diversions covers through traffic forced through the zone by a diversion imposed by the police or the road manager; it does not on its face cover a contractor's own vehicles serving a road works site inside the zone, and the report is made by the responsible body, not by the driver.","The DOCX extraction drops list numbering, bullets and indentation, so the attachment of unnumbered list items to their introductory sentence follows the order of the paragraphs; check the original layout before relying on it.","The article lists an additional attestation or plate list only for emergency plans, operational coordination, phases, exercises and police-escorted events; for diversions and the pandemic case it names only the report within the week.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e9"],"note":"Chapter 8 of the Antwerp LEZ regulation: the changes decided in December 2023 take effect on 1 January 2024, and that is the start of the archived coordinated text. Art. 7.4 is older: it was already changed by the council decision of 26 June 2017. The text does not show when each listed situation, such as the pandemic, was added."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. Whether the city council changed the regulation after December 2023 was not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-a423d9d5-4b84-4812-8e73-5a65541046fe

- inputSha256: `c36f82f17a05286064d447b8a64fd6935362355dab52133bc2e7911d4697bcd7`
- dependencyDigests: `{}`
- passages: antwerp-lez-regulation-2023-12-18/p-9c7ac91e47e13876cc2d95dc (context), antwerp-lez-regulation-2023-12-18/p-594b2b399f479d615f20a0ab (cited), antwerp-lez-regulation-2023-12-18/p-72bb52474262069199763a8c (cited), antwerp-lez-regulation-2023-12-18/p-ece6d3a7948c3e6bc2ba072c (cited), antwerp-lez-regulation-2023-12-18/p-41af5655ddd971d3a6076301 (cited), antwerp-lez-regulation-2023-12-18/p-9affef7883ed6d5bb0595781 (cited), antwerp-lez-regulation-2023-12-18/p-9f41cf4efc398141be9869d1 (context), antwerp-lez-regulation-2023-12-18/p-1e7333672c742ae3fcd4f38e (context), antwerp-lez-regulation-2023-12-18/p-556edeecefc82a40fa114d26 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-a423d9d5-4b84-4812-8e73-5a65541046fe","kind":"deadline","title":"Antwerp LEZ regulation art. 4.2: an LEZ permission may be requested at the earliest 4 months before and at the latest the calendar day after entering the zone, possibly through the e-counter; the applicant proves that the vehicle falls under art. 4.1 with the annex 2 or 3 documents and pays the fee within 3 calendar days of the request and at the latest the calendar day after entering; the request is handled only after payment, the LEZ manager decides within 14 calendar days, incomplete or incorrect requests are rejected with refund within 30 calendar days, and entering before the permission is obtained is at the applicant's own risk","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-594b2b399f479d615f20a0ab","quote":"§1. De LEZ-toelating kan ten vroegste 4 maanden vóór het betreden van de lage-emissiezone en uiterlijk de kalenderdag na het betreden van de lage-emissiezone aangevraagd worden."},{"id":"e2","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-72bb52474262069199763a8c","quote":"§2. De aanvraag kan gebeuren via het e-loket. Om op geldige wijze een LEZ-toelating aan te vragen, moet:\nde aanvrager bewijzen dat het betreffende motorvoertuig waarvoor de aanvraag gebeurt onder één van de categorieën van artikel 4.1. van dit reglement valt. De aanvrager voegt bij zijn aanvraag alle relevante bewijsstukken toe."},{"id":"e3","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-72bb52474262069199763a8c","quote":"de vergoeding bedoeld in het retributiereglement op de lage-emissiezone van de stad Antwerpen betaald zijn binnen de 3 kalenderdagen vanaf de dag van de aanvraag en uiterlijk op de kalenderdag na het betreden van de lage-emissiezone."},{"id":"e4","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-72bb52474262069199763a8c","quote":"De lijst met relevante bewijsstukken is opgenomen in bijlage 2 (tot en met 26 april 2024) en bijlage 3 (vanaf 27 april 2024) van dit reglement."},{"id":"e5","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-ece6d3a7948c3e6bc2ba072c","quote":"§3. De aanvraag van een LEZ-toelating zal pas in behandeling worden genomen vanaf het moment dat de vergoeding bedoeld in artikel 4.4. van dit reglement ontvangen werd. Na ontvangst van de betaling zal de LEZ-beheerder binnen een termijn van 14 kalenderdagen aan de aanvrager meedelen of de LEZ-toelating goedgekeurd dan wel afgekeurd werd."},{"id":"e6","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-41af5655ddd971d3a6076301","quote":"§4. Onvolledige en foutieve aanvragen worden afgewezen. De reeds betaalde vergoeding wordt binnen de 30 kalenderdagen terugbetaald aan de persoon die de betaling verricht heeft."},{"id":"e7","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-9affef7883ed6d5bb0595781","quote":"§5. Het betreden van de lage-emissiezone alvorens het bekomen van de LEZ-toelating gebeurt op eigen risico."},{"id":"e8","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-556edeecefc82a40fa114d26","quote":"De wijzigingen, zoals vastgesteld door de gemeenteraad in december 2023, treden in werking op 1 januari 2024."}],"actor":{"text":"Applicant for an Antwerp LEZ permission; the LEZ manager decides.","evidenceIds":["e2","e5"]},"action":{"text":"Request the permission, prove the vehicle's eligibility with the listed documents and pay the fee in time.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"The request is only processed once the fee is received.","evidenceIds":["e5"]}],"exceptions":[{"text":"Incomplete and incorrect requests are rejected; the fee already paid is refunded to the payer within 30 calendar days.","evidenceIds":["e6"]},{"text":"Entering the zone before the permission is obtained is at the applicant's own risk.","evidenceIds":["e7"]}],"timing":[{"text":"Request at the earliest 4 months before and at the latest the calendar day after entering the zone.","evidenceIds":["e1"]},{"text":"Payment within 3 calendar days from the day of the request and at the latest the calendar day after entering.","evidenceIds":["e3"]},{"text":"Decision communicated within 14 calendar days after payment is received.","evidenceIds":["e5"]}],"limitations":["Archived coordinated text of the Antwerp municipal LEZ regulation as amended by council decision 2023_GR_00845 of 18 December 2023 (DOCX, SHA-256 42ca882e…); chapter 8 says the December 2023 changes take effect on 1 January 2024. Whether this text is still the version in force on 9 December 2026, and any later amendment, was not verified.","The admission criteria themselves (vehicle categories and emission norms of art. 2 and the registration duties of arts. 2 § 5 and 4 of the Flemish LEZ order of 26 February 2016) are in the Flemish LEZ decree and order (sources flemish-lez-decree-2015, flemish-lez-government-decree-2016, flemish-lez-government-decree-2025-11-28), not in this regulation, and were not re-read for this proposition; fee amounts are in the separate Antwerp LEZ price regulation (source antwerp-lez-price-regulation-2026-2027).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-27","evidenceIds":["e4","e8"],"note":"Latest start among the parts: annex 3 of the Antwerp LEZ regulation is the list of evidence from 27 April 2024 (art. 4.2 § 2). The procedure, payment and decision periods of art. 4.2 apply in the archived wording from 1 January 2024 (chapter 8), until 26 April 2024 with annex 2. An earlier wording may have applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. Whether the city council changed the regulation after December 2023 was not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-b5852cb5-4206-4dd4-ae12-b999ea94e85c

- inputSha256: `a848d6a9974ba75de21ba981e624771d1c7d62fbdeacc6e40238b0d649c0f43d`
- dependencyDigests: `{}`
- passages: antwerp-lez-regulation-2023-12-18/p-9f41cf4efc398141be9869d1 (context), antwerp-lez-regulation-2023-12-18/p-0939a7c89af2812a376ea3dd (cited), antwerp-lez-regulation-2023-12-18/p-8db8190a6341970ad632f4d4 (cited), antwerp-lez-regulation-2023-12-18/p-481d1d85147663c1ad2c4a30 (cited), antwerp-lez-regulation-2023-12-18/p-90667587e70b3ee8b8dfc345 (context), antwerp-lez-regulation-2023-12-18/p-1e7333672c742ae3fcd4f38e (context), antwerp-lez-regulation-2023-12-18/p-556edeecefc82a40fa114d26 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-b5852cb5-4206-4dd4-ae12-b999ea94e85c","kind":"definition","title":"Antwerp LEZ regulation art. 4.3 §§ 1-3: an LEZ permission is issued, depending on the vehicle category, for a week, a month, four months or a year; it is final only on the LEZ manager's express approval, which states its start and end dates; the end date can never fall after the end of the period in which the vehicle qualifies under art. 4.1 (a four-month permission requested on 5 September 2025 for a Euro 4 diesel ends on 31 December 2025); the permission is not transferable and not refundable except in the cases of the LEZ price regulation","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-0939a7c89af2812a376ea3dd","quote":"§1. Een LEZ-toelating kan in functie van de voertuigcategorie afgeleverd worden met een geldigheidsduur van een week, een maand, vier maanden of een jaar."},{"id":"e2","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-8db8190a6341970ad632f4d4","quote":"§2. De LEZ-toelating is pas definitief vanaf de uitdrukkelijke goedkeuring ervan door de LEZ-beheerder. De ingangs- en einddatum van de LEZ-toelating worden vermeld in de definitieve goedkeuring. De einddatum van de LEZ-toelating kan echter nooit gelegen zijn na de einddatum van de periode waarbinnen het motorvoertuig in aanmerking komt voor een LEZ-toelating zoals vermeld in artikel 4.1. van dit reglement."},{"id":"e3","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-8db8190a6341970ad632f4d4","quote":"Bijvoorbeeld: op 5 september 2025 wordt voor een dieselvoertuig Euro 4 een LEZ-toelating met een looptijd van 4 maanden aangevraagd. Deze LEZ-toelating zal als einddatum 31 december 2025 hebben aangezien vanaf 1 januari 2026 voor een LEZ-toelating minimum Euro 5 vereist is."},{"id":"e4","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-481d1d85147663c1ad2c4a30","quote":"§3. De verleende LEZ-toelating is niet overdraagbaar en niet-terugbetaalbaar behoudens in de gevallen bepaald in het retributiereglement op de lage-emissiezone van de stad Antwerpen."},{"id":"e5","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-556edeecefc82a40fa114d26","quote":"De wijzigingen, zoals vastgesteld door de gemeenteraad in december 2023, treden in werking op 1 januari 2024."}],"actor":{"text":"Holder of an Antwerp LEZ permission; the LEZ manager approves.","evidenceIds":["e2","e4"]},"action":{"text":"The permission applies only from its express approval and for the start and end dates it states.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Validity: one week, one month, four months or one year, depending on the vehicle category.","evidenceIds":["e1"]}],"exceptions":[{"text":"The end date is cut off at the end of the vehicle's eligibility window under art. 4.1.","evidenceIds":["e2","e3"]},{"text":"Not transferable and not refundable, except in the cases set out in the LEZ price regulation.","evidenceIds":["e4"]}],"timing":[{"text":"Example in the text: a four-month permission for a Euro 4 diesel requested on 5 September 2025 ends on 31 December 2025.","evidenceIds":["e3"]}],"limitations":["Archived coordinated text of the Antwerp municipal LEZ regulation as amended by council decision 2023_GR_00845 of 18 December 2023 (DOCX, SHA-256 42ca882e…); chapter 8 says the December 2023 changes take effect on 1 January 2024. Whether this text is still the version in force on 9 December 2026, and any later amendment, was not verified.","The admission criteria themselves (vehicle categories and emission norms of art. 2 and the registration duties of arts. 2 § 5 and 4 of the Flemish LEZ order of 26 February 2016) are in the Flemish LEZ decree and order (sources flemish-lez-decree-2015, flemish-lez-government-decree-2016, flemish-lez-government-decree-2025-11-28), not in this regulation, and were not re-read for this proposition; fee amounts are in the separate Antwerp LEZ price regulation (source antwerp-lez-price-regulation-2026-2027).","Refund cases of the 2026-2027 price regulation are recorded in propositions on source antwerp-lez-price-regulation-2026-2027 (for example lk-441c3765-7ee3-4612-8430-c707b0b82b43 on day passes).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e5"],"note":"Chapter 8 of the Antwerp LEZ regulation: the changes decided in December 2023 take effect on 1 January 2024, and that is the start of the archived coordinated text. Art. 4.3 §§ 1 to 3 may have applied earlier in another wording. The example for a Euro 4 diesel concerns a period that ended on 31 December 2025; the rule it explains goes on."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. Whether the city council changed the regulation after December 2023 was not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-d096a0da-3f3e-450c-b8c8-fb59fc00219c

- inputSha256: `17308aea8b1c17c89aacb2984d2d2f5572920f955de7699b06275c16878a2787`
- dependencyDigests: `{}`
- passages: antwerp-lez-regulation-2023-12-18/p-941f812ebf81d01769d0a23c (context), antwerp-lez-regulation-2023-12-18/p-89179cb36f650f07e94ef558 (cited), antwerp-lez-regulation-2023-12-18/p-2aaf63df5e5d14801892458d (cited), antwerp-lez-regulation-2023-12-18/p-e033ee7eb63c5c0c3b63b8c4 (cited), antwerp-lez-regulation-2023-12-18/p-3e311b59e2a01339609e4ca0 (context), antwerp-lez-regulation-2023-12-18/p-1e7333672c742ae3fcd4f38e (context), antwerp-lez-regulation-2023-12-18/p-556edeecefc82a40fa114d26 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-d096a0da-3f3e-450c-b8c8-fb59fc00219c","kind":"prohibition","title":"Antwerp LEZ regulation arts. 2.1-2.3: motor vehicles in the categories of art. 2 § 1 of the Flemish LEZ order are admitted without formalities if not subject to registration; others are admitted only with an approved (timely or late) registration, an LEZ permission or an LEZ day pass; every other motor vehicle is not admitted and is subject to the chapter 7 sanctions","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-89179cb36f650f07e94ef558","quote":"De motorvoertuigen die vallen onder één of meer van de categorieën zoals opgesomd in artikel 2, §1 van het LEZ-besluit zijn zonder bijkomende formaliteiten toegelaten tot de LEZ, op voorwaarde dat zij niet onderworpen zijn aan de registratie zoals bedoeld in artikel 2, §5 of artikel 4 van het LEZ-besluit."},{"id":"e2","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-2aaf63df5e5d14801892458d","quote":"Tot de lage-emissiezone zijn de volgende motorvoertuigen toegelaten mits aan de vooropgestelde verplichtingen wordt voldaan:\n1° de motorvoertuigen die vallen onder één of meer van de categorieën zoals opgesomd in artikel 2 van het LEZ-besluit en die zich in toepassing van artikel 2, §5 of artikel 4 van het LEZ-besluit binnen de in het LEZ-besluit voorgeschreven termijn moeten registreren, op voorwaarde dat zij deze registratie verricht hebben en de registratie daadwerkelijk wordt goedgekeurd."},{"id":"e3","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-2aaf63df5e5d14801892458d","quote":"2° de motorvoertuigen die beschikken over een LEZ-toelating. De voorwaarden voor het verkrijgen van een LEZ-toelating worden vastgesteld in hoofdstuk 4 van dit reglement;\n3° de motorvoertuigen die beschikken over een LEZ-dagpas. De voorwaarden voor het verkrijgen van een LEZ-dagpas worden vastgesteld in hoofdstuk 5 van dit reglement."},{"id":"e4","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-2aaf63df5e5d14801892458d","quote":"maar deze registratie pas verrichten na deze termijn. Deze voertuigen worden toegelaten op voorwaarde dat voldaan is aan de registratieprocedure en registratievoorwaarden zoals vastgesteld in artikel 3.2, §2 van dit reglement."},{"id":"e5","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-2aaf63df5e5d14801892458d","quote":"5° de motorvoertuigen vermeld in artikel 2, §1, 2° en 3° van het LEZ-besluit die zich in toepassing van artikel 2, §5 van het LEZ-besluit binnen de in het LEZ-besluit voorgeschreven termijn moeten registreren, maar deze registratie pas verrichten na deze termijn. Deze voertuigen worden toegelaten op voorwaarde dat voldaan is aan de registratieprocedure en registratievoorwaarden zoals vastgesteld in artikel 6.2, §2 van dit reglement."},{"id":"e6","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-e033ee7eb63c5c0c3b63b8c4","quote":"De motorvoertuigen die niet onder het toepassingsgebied van artikel 2.1. of artikel 2.2. vallen, zijn niet toegelaten tot de LEZ. Ingeval van overtreding zijn deze motorvoertuigen onderworpen aan de sancties zoals bepaald in hoofdstuk 7 van dit reglement."},{"id":"e7","sourceId":"antwerp-lez-regulation-2023-12-18","passageId":"p-556edeecefc82a40fa114d26","quote":"De wijzigingen, zoals vastgesteld door de gemeenteraad in december 2023, treden in werking op 1 januari 2024."}],"actor":{"text":"Driver, plate holder or operator of a motor vehicle entering the Antwerp LEZ, for example a contractor's van or truck.","evidenceIds":["e1","e6"]},"action":{"text":"Enter the LEZ only with a vehicle admitted without formalities or one covered by an approved registration, an LEZ permission or an LEZ day pass.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Admitted without formalities: vehicles in the categories of art. 2 § 1 of the Flemish LEZ order not subject to registration under art. 2 § 5 or art. 4 of that order.","evidenceIds":["e1"]},{"text":"Admitted with formalities: timely registration actually approved; an LEZ permission (chapter 4); an LEZ day pass (chapter 5).","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Vehicles that had to register but registered late are admitted if the late-registration procedure of art. 3.2 § 2 (or art. 6.2 § 2 for data adjustments) is followed.","evidenceIds":["e4","e5"]}],"limitations":["Archived coordinated text of the Antwerp municipal LEZ regulation as amended by council decision 2023_GR_00845 of 18 December 2023 (DOCX, SHA-256 42ca882e…); chapter 8 says the December 2023 changes take effect on 1 January 2024. Whether this text is still the version in force on 9 December 2026, and any later amendment, was not verified.","The admission criteria themselves (vehicle categories and emission norms of art. 2 and the registration duties of arts. 2 § 5 and 4 of the Flemish LEZ order of 26 February 2016) are in the Flemish LEZ decree and order (sources flemish-lez-decree-2015, flemish-lez-government-decree-2016, flemish-lez-government-decree-2025-11-28), not in this regulation, and were not re-read for this proposition; fee amounts are in the separate Antwerp LEZ price regulation (source antwerp-lez-price-regulation-2026-2027).","Chapter 7 (fines, immediate collection) and art. 7.4 (calamities) are recorded in separate propositions of this batch.","Which vehicles count as motor vehicles under the LEZ rules (for example whether a site machine driven on the road is covered) follows from the Flemish LEZ decree and order, not from these articles.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e7"],"note":"Chapter 8 of the Antwerp LEZ regulation: the changes decided in December 2023 take effect on 1 January 2024, and that is the start of the archived coordinated text. Arts. 2.1 to 2.3 may have applied earlier in another wording. They refer to art. 2 of the Flemish LEZ order, whose list of admitted vehicles changed later (archived version from 15 December 2025); the record does not state that list."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. Whether the city council changed the regulation after December 2023 was not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-dd025dbd-9a9d-4873-8af1-d344cd5b1a1d

- inputSha256: `ce20906f88646dd6159919fadd91326f865b35af15ace3c9391200e79d244a4c`
- dependencyDigests: `{}`
- passages: adaptation-premium-ministerial-decree-2019/p-547b43d41f10503436800627 (context), adaptation-premium-ministerial-decree-2019/p-70df999158c29880dba449b4 (cited), adaptation-premium-ministerial-decree-2019/p-fa01aa29f3df68c358ce4c47 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dd025dbd-9a9d-4873-8af1-d344cd5b1a1d","kind":"obligation","title":"Flemish adaptation premium ministerial decree (2019), art. 7 (version from 1 January 2021): the applicant must, on simple request of the agency, submit the original invoices referred to in art. 5.203, second paragraph, of the Besluit Vlaamse Codex Wonen van 2021","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"adaptation-premium-ministerial-decree-2019","passageId":"p-70df999158c29880dba449b4","versionId":"1415393","versionStart":"2021-01-01","quote":"De aanvrager is verplicht op eenvoudig verzoek van het agentschap de originelen van de facturen, vermeld in artikel 5.203, tweede lid, van het Besluit Vlaamse Codex Wonen van 2021, aan het agentschap voor te leggen."}],"actor":{"text":"The applicant for the Flemish adaptation premium.","evidenceIds":["e1"]},"action":{"text":"Submits the original invoices referred to in art. 5.203, second paragraph, of the Besluit Vlaamse Codex Wonen van 2021 to the agency on simple request.","evidenceIds":["e1"]},"timing":[{"text":"On simple request of the agency; the text sets no time limit or retention period.","evidenceIds":["e1"]}],"limitations":["Source: Flemish ministerial decree of 26 February 2019 on the conditions of the adaptation premium (aanpassingspremie), Codex Vlaanderen open-data JSON archived with SHA-256 d12c0821…; the passage's own article version is used.","In-force status on 9 December 2026 not verified: the Flemish adaptation premium is understood to have been integrated into Mijn VerbouwPremie under other rules (date and transitional rules not checked here); this decree may now govern only older applications or have been amended or repealed after the archived version.","Which invoices art. 5.203, second paragraph, BVCW 2021 covers and any retention period were not read. For Flie this supports keeping the contractor's invoices for adaptation works retrievable for the client; it does not make the contractor the applicant.","Research proposition only (PROPOSED, review null): not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of art. 7 of the Flemish ministerial decree of 26 February 2019, which refers to art. 5.203 of the Besluit Vlaamse Codex Wonen van 2021. The decree itself is in force from 1 June 2019 (art. 8), so an earlier wording may have applied. Applications for the premium filed before 2021 were not looked at."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date. Whether the premium still takes new applications was not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### antwerp-lez-regulation-2023-12-18 p-5fadb1193f0269aebb2b39dc (context by lk-02d62557-3187-425e-95fe-bfb49004fbc9)

```text
Artikel 7.1. Toepassingsgebied
```

### antwerp-lez-regulation-2023-12-18 p-8682ff6698bb0b894003f5fe (cited by lk-02d62557-3187-425e-95fe-bfb49004fbc9)

```text
§1. Dit hoofdstuk is van toepassing op de niet-toegelaten motorvoertuigen zoals bedoeld in artikel 2.3. van dit reglement.
```

### antwerp-lez-regulation-2023-12-18 p-a189872acb13c94c62abd10d (cited by lk-02d62557-3187-425e-95fe-bfb49004fbc9)

```text
§2. Een overtreding wordt gesanctioneerd met een administratieve geldboete of onmiddellijke inning zoals bedoeld in artikel 10 van het LEZ-decreet die ten laste wordt gelegd van de overtreder.
```

### antwerp-lez-regulation-2023-12-18 p-2be695f9fd6d20a4d956afb2 (context by lk-02d62557-3187-425e-95fe-bfb49004fbc9)

```text
Artikel 7.2. Administratieve geldboete
```

### antwerp-lez-regulation-2023-12-18 p-2f8cedd02a0858fd8421690c (cited by lk-02d62557-3187-425e-95fe-bfb49004fbc9)

```text
§1. De administratieve geldboete wordt als volgt bepaald:
voor de overtredingen begaan vanaf 1 februari 2017 tot en met 31 december 2017: 125,00 euro per overtreding;
voor de overtredingen begaan vanaf 1 januari 2018:
150,00 euro voor de eerste overtreding;
250,00 euro voor de tweede overtreding begaan binnen een periode van 12 maanden na de eerste overtreding na 1 januari 2018;
350,00 euro voor de derde en volgende overtredingen begaan binnen een periode van 12 maanden na de vorige overtreding na 1 januari 2018.
```

### antwerp-lez-regulation-2023-12-18 p-06a5448d7c0423312d3a3f66 (cited by lk-02d62557-3187-425e-95fe-bfb49004fbc9)

```text
§2. De administratieve geldboete wordt opgelegd door de beboetingsambtenaar, die hiertoe specifiek door de gemeenteraad wordt aangesteld. De administratieve geldboete wordt geïnd in naam en voor rekening van de stad Antwerpen.
```

### antwerp-lez-regulation-2023-12-18 p-1e7333672c742ae3fcd4f38e (context by lk-02d62557-3187-425e-95fe-bfb49004fbc9, lk-1b48f075-bc5f-48e2-a9e5-83e35b688503, lk-1ec45898-945a-4dbf-b88c-01306d47172a, lk-3388642f-75a6-4747-b09c-dafa175e2a48, lk-476c699b-7452-4617-8384-795522f950bb, lk-4f8e3219-b559-4d7c-90b2-dbd441ddabdf, lk-53e159d4-a4e0-48af-b55e-f0e8939c91c6, lk-8dc8a07a-4f6b-4d54-86d1-862c4058c95d, lk-97f9a1f3-1712-49fd-b7ee-c3d5da3b1acd, lk-a423d9d5-4b84-4812-8e73-5a65541046fe, lk-b5852cb5-4206-4dd4-ae12-b999ea94e85c, lk-d096a0da-3f3e-450c-b8c8-fb59fc00219c)

```text
Artikel 7.3. Onmiddellijke inning en consignatie
De stad past de onmiddellijke inning zoals voorzien in artikel 10, §9 van het LEZ-decreet en in artikel 7 van het LEZ-besluit en de consignatieregeling zoals voorzien in artikel 10, §10 van het LEZ-decreet toe. In overeenstemming met artikel 11, 2° van het LEZ-decreet worden deze taken toevertrouwd aan de LEZ-beheerder. De onmiddellijke inning en consignatie worden uitgevoerd in naam en voor rekening van de stad Antwerpen.
```

### antwerp-lez-regulation-2023-12-18 p-556edeecefc82a40fa114d26 (cited by lk-02d62557-3187-425e-95fe-bfb49004fbc9, lk-1b48f075-bc5f-48e2-a9e5-83e35b688503, lk-1ec45898-945a-4dbf-b88c-01306d47172a, lk-3388642f-75a6-4747-b09c-dafa175e2a48, lk-476c699b-7452-4617-8384-795522f950bb, lk-4f8e3219-b559-4d7c-90b2-dbd441ddabdf, lk-53e159d4-a4e0-48af-b55e-f0e8939c91c6, lk-8dc8a07a-4f6b-4d54-86d1-862c4058c95d, lk-97f9a1f3-1712-49fd-b7ee-c3d5da3b1acd, lk-a423d9d5-4b84-4812-8e73-5a65541046fe, lk-b5852cb5-4206-4dd4-ae12-b999ea94e85c, lk-d096a0da-3f3e-450c-b8c8-fb59fc00219c)

```text
Artikel 7.4 Calamiteiten en bijzondere omstandigheden
Indien er zich calamiteiten of bijzondere omstandigheden voordoen en er ten gevolge hiervan niet-toegelaten voertuigen de lage-emissiezone betreden, zullen deze geen administratieve geldboete verschuldigd zijn. De calamiteiten en bijzondere omstandigheden die beschouwd kunnen worden in de zin van dit artikel zijn:
een operationele coördinatie of een administratieve fase die in het kader van het Koninklijk Besluit van 16 februari 2006 betreffende de nood- en interventieplannen afgekondigd wordt;
een gemeentelijke, provinciale of federale inzetoefening die in het kader van hetzelfde Koninklijk Besluit op het grondgebied van de stad Antwerpen binnen de lage-emissiezone doorgaat en in de gemeentelijke veiligheidscel afgesproken werd;
een monodisciplinair noodplan van een discipline dat conform hetzelfde Koninklijk Besluit geactiveerd wordt en waarvoor voertuigen zich binnen het kader van het afgekondigde noodplan in de lage-emissiezone moeten begeven;
een verkeersgeleiding of wegomleiding die door politie of wegbeheerder wordt opgelegd en waardoor doorgaand verkeer van buiten de lage-emissiezone verplicht afgeleid wordt via de lage-emissiezone;
een evenement waarbij niet-toegelaten voertuigen zich onder begeleiding van de politie doorheen de lage-emissiezone verplaatsen;
een pandemie waarbij niet-toegelaten voertuigen zich in de LEZ-zone begeven ingevolge een uitdrukkelijke schriftelijke oproep of vordering van de stedelijke, provinciale, Vlaamse of federale overheid of ingevolge een algemene beslissing van de stedelijke overheid om de lage-emissiezone tijdelijk buiten werking te stellen.
De calamiteiten of bijzondere omstandigheden zoals bedoeld in dit artikel worden uiterlijk binnen de week na de dag waarop de gebeurtenis zich voordeed door de verantwoordelijke instantie gemeld aan de LEZ-beheerder en aan de beboetingsambtenaar. Bijkomend wordt naargelang de situatie binnen dezelfde termijn:
de inzet van niet-toegelaten voertuigen in het kader van een noodplan geattesteerd door het hoofd van de discipline die het monodisciplinair noodplan opstartte;
na de activatie van de operationele coördinatie, de fase of de oefening een lijst van de nummerplaten van de niet-toegelaten motorvoertuigen die omwille van de interventie de lage-emissiezone binnenreden door de rampenambtenaar van de stad Antwerpen bezorgd. In het geval van een monodisciplinair plan wordt deze lijst door het disciplinehoofd overgemaakt;
door de politie een lijst bezorgd van de nummerplaten van niet-toegelaten voertuigen die zich in het kader van het evenement onder begeleiding van de politie doorheen de lage-emissiezone verplaatst hebben.
Hoofdstuk 8. Inwerkingtreding reglement en overgangsbepalingen
Het reglement, zoals vastgesteld door het gemeenteraadsbesluit van 27 juni 2016, trad in werking op 1 oktober 2016, met uitzondering van hoofdstuk 7. Hoofdstuk 7 trad in werking op 1 februari 2017.
De wijziging van artikel 7.4, zoals vastgesteld door het gemeenteraadsbesluit van 26 juni 2017, trad in werking 5 dagen na publicatie van het gemeenteraadsbesluit.
De wijzigingen, zoals vastgesteld door het gemeenteraadsbesluit van 24 juni 2019, traden in werking op 1 september 2019.
De wijzigingen, zoals vastgesteld door het gemeenteraadsbesluit van 21 oktober 2019, traden in werking op 1 januari 2020.
De wijzigingen, zoals vastgesteld door de gemeenteraad in april 2021, traden in werking op 1 juni 2021.
De wijzigingen, zoals vastgesteld door de gemeenteraad in december 2023, treden in werking op 1 januari 2024.
```

### brussels-air-climate-energy-code-2013 p-03601477bc93960a44b94021 (context by lk-0b62cfe6-7b69-4ca9-b5d2-d8136ff3a0b7)

```text
Art. 2.2.16.§ 1. Een volledige of gedeeltelijke afwijking van de EPB-eisen kan worden toegekend voor technische installaties wanneer de gedeeltelijke of volledige naleving van die eisen technisch, functioneel of economisch niet haalbaar is.
§ 2. De verzoeken tot afwijking worden ingediend bij [2 Leefmilieu Brussel]2 vóór [1 ...]1 de controle bedoeld in artikel 2.2.17 [3 of uiterlijk binnen de door de Regering vastgelegde termijn vanaf de datum van de controle]3.
De Regering bepaalt de procedure voor het onderzoek van de aanvragen tot het bekomen van een afwijking en bepaalt de criteria en drempels voor de toekenning ervan.
De afwijkingen worden toegekend door [2 Leefmilieu Brussel]2. Ze kunnen het voorwerp uitmaken van beroep bij het Milieucollege. De modaliteiten van dat beroep worden bepaald door de Regering.
§ 3. De toekenning van een afwijking van een EPB-eis ontheft de aanvrager niet van de andere verplichtingen die zijn opgelegd door onderhavige ordonnantie.
----------
(1)<ORD 2018-07-23/10, art. 14, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
(3)<ORD 2024-03-07/16, art. 42, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-aa014181145c5c13d5b24e6c (cited by lk-0b62cfe6-7b69-4ca9-b5d2-d8136ff3a0b7)

```text
Art. 2.2.17.[1 § 1. De toegankelijke delen van de verwarmingssystemen zoals de [2 warmtegenerator(en)]2, het (de) controlesyste(e)-m(en) en de circulatiepomp(en) worden bij de installatie, wijziging en met regelmatige tussenpozen gecontroleerd door een [4 EPB-controleur]4.
Deze controles omvatten de controle van de inachtneming van de eisen die voor de verwarmingssystemen zijn vastgesteld krachtens artikel 2.2.15.
In voorkomend geval omvatten deze controles een evaluatie van het rendement van de [2 warmtegenerator(en)]2 en van haar (hun) afmeting ten opzichte van de eisen inzake verwarming van de EPB-eenheid.
De evaluatie van de afmeting van [2 warmtegenerator(en)]2 wordt meer bepaald niet herhaald indien er in de tussentijd geen enkele wijziging is aangebracht aan het verwarmingssysteem of aan de eisen inzake verwarming die op het systeem van toepassing zijn.
§ 2. [3 De toegankelijke delen van de klimaatregelingssystemen zoals de koelinstallaties, de controlesystemen, de circulatiepompen worden bij de installatie, wijziging en op regelmatige tijdstippen door een EPB-controleur gecontroleerd]3.
Deze controles omvatten de controle van de inachtneming van de eisen die voor de klimaatregelingssystemen zijn vastgesteld krachtens artikel 2.2.15.
In voorkomend geval omvatten deze controles een evaluatie van de energieprestaties van de koudeproductie en van haar afmeting ten opzichte van de behoeften inzake koeling van de EPB-eenheid.
De evaluatie van de afmeting wordt meer bepaald niet herhaald indien er in de tussentijd geen enkele wijziging is aangebracht aan het klimaatregelingssysteem of aan de eisen inzake afkoeling die op het systeem van toepassing zijn.
§ 3. De [4 EPB-controleur]4 levert aan de gebruikers de resultaten van de controle en aanbevelingen voor een kostenefficiënte verbetering van de energieprestatie van het gecontroleerde systeem.
§ 4. De Regering stelt de uitvoeringsvoorwaarden van de bovenstaande paragrafen vast en kan ook de controle van andere technische installaties opleggen.
De Regering stelt de regelmaat en de inhoud van de controle vast in functie van het type technische installatie, haar afmetingen en rekening gehouden met de kosten van de controle en de waarde van de energiebesparingen die worden geacht te kunnen voortvloeien uit de controle. De Regering kan de regelmaat van de controle verminderen of kan die controle lichter maken [3 wanneer een systeem voor gebouwautomatisering en -controle is geïnstalleerd en eveneens de voorwaarden te specificeren waaronder de nominale vermogens worden bepaald]3.
§ 5. De Regering kan de technische installaties onderwerpen aan onderhoud volgens de voorwaarden die zij vaststelt.]1
----------
(1)<ORD 2018-07-23/10, art. 15, 007; Inwerkingtreding : 01-01-2019>
(2)<ORD 2020-12-18/18, art. 11, 011; Inwerkingtreding : 21-01-2021>
(3)<ORD 2024-03-07/16, art. 43, 017; Inwerkingtreding : 01-04-2024>
(4)<ORD 2024-03-07/16, art. 10,3°, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-21b3c583b5ba9447fd37390f (context by lk-0b62cfe6-7b69-4ca9-b5d2-d8136ff3a0b7)

```text
Art. 2.2.17/1. [1 Met het oog op de controle van de naleving van de verplichtingen in de voorwaarden die zijn vastgelegd door de Regering krachtens artikel 2.2.17, § 1 van onderhavig Wetboek, wordt elk actief gasleveringspunt - die door de netbeheerder beschouwd wordt als waarschijnlijk aangesloten op een verwarmingsketel op basis van de volgende gegevens betreffende het bovenvermelde gasleveringspunt : de grootte en het adres van de teller en het verbruik.
Om dit vermoeden aan te tonen, verwerkt de netbeheerder de bovenvermelde gegevens en deelt de adressen over de gasleveringspunten die als waarschijnlijk aangesloten op een verwarmingsketel beschouwd worden jaarlijks mee aan Leefmilieu Brussel, teneinde de in het eerste lid beoogde controle mogelijk te maken. Ze worden bijgehouden gedurende een jaar na de ontvangst ervan of tot de beëindiging van de eventuele strafvervolging als een in artikel 2.6.5, g) aangeklaagde overtreding vastgesteld is.
Deze gegevens komen uit het toegangsregister van de netbeheerder.
Ze worden bezorgd aan de ambtenaren die belast zijn met het toezicht.
Voor de toepassing van onderhavige paragraaf wordt verstaan onder :
1° " actief gasleveringspunt " : een open toegangspunt op het gasdistributienet waarvoor een leveringscontract actief is ;
2° " netbeheerder " : de netbeheerder gedefinieerd in artikel 3, 5°, van de ordonnantie van 1 april 2004 betreffende de organisatie van de gasmarkt in het Brussels Hoofdstedelijk Gewest, betreffende wegenisretributies inzake gas en elektriciteit en houdende wijziging van de ordonnantie van 19 juli 2001 betreffende de organisatie van de elektriciteitsmarkt in het Brussels Hoofdstedelijk Gewest ;
3° " toegangsregister : het toegangsregister van de netbeheerder bedoeld in artikel 9bis van de ordonnantie van 1 april 2004 betreffende de organisatie van de gasmarkt in het Brussels Hoofdstedelijk Gewest, betreffende wegenisretributies inzake gas en elektriciteit en houdende wijziging van de ordonnantie van 19 juli 2001 betreffende de organisatie van de elektriciteitsmarkt in het Brussels Hoofdstedelijk Gewest ;
4° " ambtenaren belast met het toezicht " : ambtenaren van Leefmilieu Brussel, aangeduid conform artikel 5, 1, van het Wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven, en milieuaansprakelijkheid.]1
----------
(1)<Ingevoegd bij ORD 2020-12-18/18, art. 12, 011; Inwerkingtreding : 21-01-2021>
Afdeling 6. - Bewaring en verwerking van de gegevens
```

### antwerp-lez-regulation-2023-12-18 p-128276644a968606f0ba0504 (context by lk-1b48f075-bc5f-48e2-a9e5-83e35b688503, lk-8dc8a07a-4f6b-4d54-86d1-862c4058c95d)

```text
Artikel 5.4. Vergoeding LEZ-dagpas
Het retributietarief wordt door de gemeenteraad vastgesteld in het retributiereglement op de lage-emissiezone.
De tenuitvoerlegging, met inbegrip van de oplegging en de inning, wordt in overeenstemming met artikel 11, 1° van het LEZ-decreet toevertrouwd aan de LEZ-beheerder. Deze zal de retributies voor de LEZ-dagpas in eigen naam en voor eigen rekening innen.
Hoofdstuk 6. Aanpassing voertuiggegevens in LEZ-databank
```

### antwerp-lez-regulation-2023-12-18 p-ae717644462ac177dd4ea855 (cited by lk-1b48f075-bc5f-48e2-a9e5-83e35b688503)

```text
Artikel 6.1. Motorvoertuigen die in aanmerking komen voor aanpassing voertuiggegevens
Dit hoofdstuk regelt de registratieprocedure voor aanpassing van de voertuiggegevens in de LEZ-databank zoals bedoeld in artikel 2, §5 van het LEZ-besluit.
```

### antwerp-lez-regulation-2023-12-18 p-22445b2ceeb3c03b07de0623 (context by lk-1b48f075-bc5f-48e2-a9e5-83e35b688503)

```text
Artikel 6.2. Registratieprocedure en -voorwaarden
```

### antwerp-lez-regulation-2023-12-18 p-9ef238f779d238560a141965 (cited by lk-1b48f075-bc5f-48e2-a9e5-83e35b688503)

```text
§1. De registratieaanvraag moet ten laatste binnen de termijn voorgeschreven in het LEZ-besluit uitgevoerd zijn. De aanvraag kan gebeuren via een e-loket.
```

### antwerp-lez-regulation-2023-12-18 p-d3d8f424702879365ff7bbf4 (cited by lk-1b48f075-bc5f-48e2-a9e5-83e35b688503)

```text
§2. De registratie bedoeld in artikel 2.2, 5° van dit reglement moet ten laatste binnen de 30 kalenderdagen na de kennisgeving van de administratieve geldboete bedoeld in artikel 7.2. van dit reglement, uitgevoerd zijn. De aanvrager dient het bewijs van de goedgekeurde registratie en het bewijs van betaling van de in het retributiereglement op de lage-emissiezone vastgestelde retributie voor laattijdige registratie uiterlijk binnen voormelde periode van 30 kalenderdagen met een beveiligde zending te bezorgen aan de beboetingsambtenaar bedoeld in artikel 7.2. van dit reglement. Wanneer aan deze voorwaarden cumulatief is voldaan, wordt het voertuig alsnog als een toegelaten voertuig beschouwd en vervalt de administratieve geldboete, wat zal worden vastgesteld door de beboetingsambtenaar. De registratie kan gebeuren via een specifiek hiervoor voorzien e-loket.
```

### antwerp-lez-regulation-2023-12-18 p-f23c5dd76691447ca4bbf536 (cited by lk-1b48f075-bc5f-48e2-a9e5-83e35b688503)

```text
§3. Om een motorvoertuig geldig te kunnen registreren, moet de titularis van de nummerplaat het EEG-certificaat of andere relevante bewijsstukken bezorgen. Onvolledige aanvragen worden afgewezen. Bij laattijdige registratie, het gebrek aan registratie binnen de in §1 en §2 van dit artikel voorgeschreven termijn of in het geval de registratieaanvraag werd afgekeurd, zal de emissienorm zoals opgenomen in de LEZ-databank behouden blijven.
De lijst met relevante bewijsstukken voor de periode tot en met 26 april 2024 is opgenomen in bijlage 2 van dit reglement. De lijst met relevante bewijsstukken voor registraties die geldig zijn vanaf 27 april 2024 is opgenomen in bijlage 3 van dit reglement. Het college van burgemeester en schepenen is bevoegd om deze lijst te wijzigen en/of aan te vullen.
```

### antwerp-lez-regulation-2023-12-18 p-02efb05e2e101902e8950974 (context by lk-1b48f075-bc5f-48e2-a9e5-83e35b688503)

```text
Artikel 6.3. Vergoeding registratie
```

### antwerp-lez-regulation-2023-12-18 p-f21b170595a11ebb892c8351 (cited by lk-1b48f075-bc5f-48e2-a9e5-83e35b688503)

```text
§1. De registratie bedoeld in artikel 6.2, §1 van dit reglement is kosteloos.
```

### antwerp-lez-regulation-2023-12-18 p-c8700730493c34b4122ad6ee (context by lk-1b48f075-bc5f-48e2-a9e5-83e35b688503)

```text
§2. Het retributietarief voor de registratie bedoeld in artikel 6.2, §2 van dit reglement wordt door de gemeenteraad vastgesteld in het retributiereglement op de lage-emissiezone.
```

### antwerp-lez-regulation-2023-12-18 p-89179cb36f650f07e94ef558 (cited by lk-1b48f075-bc5f-48e2-a9e5-83e35b688503, lk-1ec45898-945a-4dbf-b88c-01306d47172a, lk-4f8e3219-b559-4d7c-90b2-dbd441ddabdf, lk-d096a0da-3f3e-450c-b8c8-fb59fc00219c)

```text
Artikel 2.1.Toegelaten motorvoertuigen zonder bijkomende formaliteiten
De motorvoertuigen die vallen onder één of meer van de categorieën zoals opgesomd in artikel 2, §1 van het LEZ-besluit zijn zonder bijkomende formaliteiten toegelaten tot de LEZ, op voorwaarde dat zij niet onderworpen zijn aan de registratie zoals bedoeld in artikel 2, §5 of artikel 4 van het LEZ-besluit.
```

### antwerp-lez-regulation-2023-12-18 p-2aaf63df5e5d14801892458d (cited by lk-1b48f075-bc5f-48e2-a9e5-83e35b688503, lk-4f8e3219-b559-4d7c-90b2-dbd441ddabdf, lk-d096a0da-3f3e-450c-b8c8-fb59fc00219c)

```text
Artikel 2.2.Toegelaten motorvoertuigen mits registratie, toelating of dagpas
Tot de lage-emissiezone zijn de volgende motorvoertuigen toegelaten mits aan de vooropgestelde verplichtingen wordt voldaan:
1° de motorvoertuigen die vallen onder één of meer van de categorieën zoals opgesomd in artikel 2 van het LEZ-besluit en die zich in toepassing van artikel 2, §5 of artikel 4 van het LEZ-besluit binnen de in het LEZ-besluit voorgeschreven termijn moeten registreren, op voorwaarde dat zij deze registratie verricht hebben en de registratie daadwerkelijk wordt goedgekeurd. De registratieprocedure en registratievoorwaarden worden respectievelijk vastgesteld in artikel 3.2. §1 en §3 en artikel 6.2, §1 en §3 van dit reglement;
2° de motorvoertuigen die beschikken over een LEZ-toelating. De voorwaarden voor het verkrijgen van een LEZ-toelating worden vastgesteld in hoofdstuk 4 van dit reglement;
3° de motorvoertuigen die beschikken over een LEZ-dagpas. De voorwaarden voor het verkrijgen van een LEZ-dagpas worden vastgesteld in hoofdstuk 5 van dit reglement.
4° de motorvoertuigen die vallen onder één of meer van de categorieën zoals opgesomd in artikel 2, §1, 2° tot en met 4° van het LEZ-besluit en die zich in toepassing van artikel 4 van het LEZ-besluit verplicht en binnen de in het LEZ-besluit voorgeschreven termijn moeten registreren, maar deze registratie pas verrichten na deze termijn. Deze voertuigen worden toegelaten op voorwaarde dat voldaan is aan de registratieprocedure en registratievoorwaarden zoals vastgesteld in artikel 3.2, §2 van dit reglement.
5° de motorvoertuigen vermeld in artikel 2, §1, 2° en 3° van het LEZ-besluit die zich in toepassing van artikel 2, §5 van het LEZ-besluit binnen de in het LEZ-besluit voorgeschreven termijn moeten registreren, maar deze registratie pas verrichten na deze termijn. Deze voertuigen worden toegelaten op voorwaarde dat voldaan is aan de registratieprocedure en registratievoorwaarden zoals vastgesteld in artikel 6.2, §2 van dit reglement.
```

### antwerp-lez-regulation-2023-12-18 p-e033ee7eb63c5c0c3b63b8c4 (cited by lk-1b48f075-bc5f-48e2-a9e5-83e35b688503, lk-4f8e3219-b559-4d7c-90b2-dbd441ddabdf, lk-53e159d4-a4e0-48af-b55e-f0e8939c91c6, lk-d096a0da-3f3e-450c-b8c8-fb59fc00219c)

```text
Artikel 2.3.Niet-toegelaten motorvoertuigen
De motorvoertuigen die niet onder het toepassingsgebied van artikel 2.1. of artikel 2.2. vallen, zijn niet toegelaten tot de LEZ. Ingeval van overtreding zijn deze motorvoertuigen onderworpen aan de sancties zoals bepaald in hoofdstuk 7 van dit reglement.
Hoofdstuk 3. Toegelaten motorvoertuigen mits registratie
```

### flemish-lez-government-decree-2016 p-cf8d891e07476c5bd28d61e3 (context by lk-1b48f075-bc5f-48e2-a9e5-83e35b688503)

```text
§4. De emissienorm die op basis van de datum van de eerste inschrijving van het voertuig werd afgeleid, wordt opgenomen in de LEZ-databank.
```

### flemish-lez-government-decree-2016 p-761ac3c954463815e1dbd353 (cited by lk-1b48f075-bc5f-48e2-a9e5-83e35b688503)

```text
§5. Als uit het EEG-certificaat van overeenstemming of uit een ander document dat door een overheidsinstantie is aanvaard, een andere emissienorm, een andere categorie of een ander brandstoftype voor het voertuig kan worden afgeleid dan de emissienorm, de categorie of het brandstoftype die in de LEZ-databank is opgenomen, dan kan de titularis van het voertuig de emissienorm, de categorie of het brandstoftype in de LEZ-databank laten aanpassen aan de hand van de voormelde documenten. Dat gebeurt door registratie bij de gemeente die een LEZ op haar grondgebied invoert, uiterlijk de dag na het betreden van een LEZ. Deze registratie gebeurt enkel in functie van de LEZ en wijzigt de gegevens in de Kruispuntbank niet. Bij laattijdige registratie kunnen de gemeenten aanvullende voorwaarden opleggen met het oog op regularisatie.
```

### flemish-lez-government-decree-2016 p-204aa6b2137addf802d32781 (context by lk-1b48f075-bc5f-48e2-a9e5-83e35b688503)

```text
§6. In dit artikel wordt verstaan onder:
1° emissienorm van fase I, II, IIIa, IIIb, IV en V: de norm voor motorvoertuigen die niet voor de weg bestemd zijn en die voldoen aan de emissiestandaarden, vermeld in richtlijn nr. 97/68/EG van het Europees Parlement en de Raad van 16 december 1997 betreffende de onderlinge aanpassing van de wetgevingen van de lidstaten inzake maatregelen tegen de uitstoot van verontreinigende gassen en deeltjes door inwendige verbrandingsmotoren die worden gemonteerd in niet voor de weg bestemde mobiele machines en verordening (EU) 2016/1628 van het Europees Parlement en de Raad van 14 september 2016 inzake voorschriften met betrekking tot emissiegrenswaarden voor verontreinigende gassen en deeltjes en typegoedkeuring voor in niet voor de weg bestemde mobiele machines gemonteerde interne verbrandingsmotoren, tot wijziging van Verordeningen (EU) nr. 1024/2012 en (EU) nr. 167/2013, en tot wijziging en intrekking van Richtlijn 97/68/EG;
2° Euronorm I, II, III, IV, V, EEV, VI en VIe: de norm voor zwaar vervoer dat voldoet aan de emissiestandaarden, vermeld in richtlijn 88/77/EEG van de Raad van 3 december 1987 inzake de onderlinge aanpassing van de wetgevingen van de Lid-Staten met betrekking tot de maatregelen die moeten worden genomen tegen de emissie van gasvormige verontreinigingen door dieselmotoren, bestemd voor het aandrijven van voertuigen, richtlijn 2005/55/EG van het Europees Parlement en de Raad van 28 september 2005 inzake de onderlinge aanpassing van de wetgevingen van de lidstaten met betrekking tot maatregelen tegen de emissie van verontreinigende gassen en deeltjes door voertuigmotoren met compressieontsteking en de emissie van verontreinigende gassen door op aardgas of vloeibaar petroleumgas lopende voertuigmotoren met elektrische ontsteking en verordening (EG) nr. 595/2009 van het Europees Parlement en de Raad van 18 juni 2009 betreffende de typegoedkeuring van motorvoertuigen en motoren met betrekking tot emissies van zware bedrijfsvoertuigen (Euro VI) en de toegang tot reparatie- en onderhoudsinformatie, tot wijziging van verordening (EG) nr. 715/2007 en richtlijn 2007/46/EG en tot intrekking van de richtlijnen 80/1269/EEG, 2005/55/EG en 2005/78/EG;
3° Euronorm 1, 2, 3, 4, 5, 6, 6d-temp en 6d: voor de voertuigen van categorie M en N de norm voor personenwagens en lichte vrachtauto's die voldoen aan de bijbehorende emissiestandaarden, vermeld in richtlijn 70/220/EEG van de Raad van 20 maart 1970 inzake de onderlinge aanpassing van de wetgevingen der Lid-Staten met betrekking tot de maatregelen die moeten worden genomen tegen de luchtverontreiniging door gassen afkomstig van motoren met elektrische ontsteking in motorvoertuigen, verordening (EG) nr. 715/2007 van het Europees Parlement en de Raad van 20 juni 2007 betreffende de typegoedkeuring van motorvoertuigen met betrekking tot emissies van lichte personen- en bedrijfsvoertuigen (Euro 5 en Euro 6) en de toegang tot reparatie- en onderhoudsinformatie, en verordening (EG) nr. 692/2008 wat de emissies van lichte personen- en bedrijfsvoertuigen (Euro 6) betreft;
4° gewichtsklasse I, II en III: de gewichtsklasse van een bestelwagen, vermeld in bijlage I bij de voormelde verordening (EG) nr. 715/2007;
5° referentiemassa: de referentiemassa, vermeld in artikel 3, punt 3, van de voormelde verordening (EG) nr. 715/2007;
6° verblijfsregister: de vermelding van het feit dat een minderjarige gedeeltelijk, al dan niet op gelijkmatig verdeelde wijze, verblijft bij de ouder die huisvesting verleent, als vermeld in artikel 1, eerste lid, 31° en 32°, van het koninklijk besluit van 16 juli 1992 tot vaststelling van de informatie die opgenomen wordt in de bevolkingsregisters en in het vreemdelingenregister;
7° klasse I, II, III, A en B: de klasse van de voertuigen van categorie M2 en M3, vermeld in artikel 1 van het koninklijk besluit van 15 maart 1968;
8° hybridevoertuig: een voertuig, aangedreven door een elektrische motor en een verbrandingsmotor.
De emissiestandaarden, vermeld in paragraaf 1, 1° tot en met 3°, zijn opgenomen in de bijlage die bij dit besluit is gevoegd.
```

### antwerp-lez-regulation-2023-12-18 p-dd6cb7880f3e8e8ebd182b59 (cited by lk-1ec45898-945a-4dbf-b88c-01306d47172a, lk-3388642f-75a6-4747-b09c-dafa175e2a48)

```text
Artikel 1.2Afbakening lage-emissiezone
De lage-emissiezone omvat de gemeente- en gewestwegen in het gebied zoals ingekleurd op de kaart in bijlage 1.
Op rechteroever bestaat de lage-emissiezone uit de gemeente- en gewestwegen
binnen de R1, zoals ingekleurd op de kaart in bijlage 1, uitgebreid met (tot buiten de R1):
deel Schijnpoortweg;
deel Posthofbrug;
Zurenborgbrug;
Borsbeeksebrug,
zoals ingekleurd op de kaart in bijlage 1.
in het noorden begrensd door Kattendijkbrug, Mexicobruggen, Noorderlaan ten zuiden Groenendaallaan en de oever van Albertkanaal tot Lobroekdok, telkens zoals ingekleurd op de kaart in bijlage 1;
in het zuiden begrensd door D’Herbouvillekaai ten noorden van Generaal Armstrongweg, zoals ingekleurd op de kaart in bijlage 1;
en met uitzondering van volgende wegvakkken van de Singel (R10):
tussen afrit Zuid en Kolonel Silvertopstraat voor verkeer rijdend richting Kiel;
tussen Jan Van Rijswijcklaan en Generaal Lemanstraat in beide richtingen;
tussen Turnhoutsebaan en Stenenbrug/Herentalsebaan in beide richtingen.
Op linkeroever bestaat de lage-emissiezone uit de gemeente- en gewestwegen gelegen tussen R1, Beatrijslaan vanaf ter hoogte van het Kaypad, Blancefloerlaan vanaf ter hoogte van Mariette Druartstraat, tot de Schelde, telkens zoals ingekleurd op de kaart in bijlage 1.
De plaatsing van de verkeersborden die het begin en het einde van de lage-emissiezone aanduiden wordt vastgesteld in een aanvullend verkeersreglement.
```

### antwerp-lez-regulation-2023-12-18 p-4ca4c649b13ea736c84b7dfb (cited by lk-1ec45898-945a-4dbf-b88c-01306d47172a, lk-3388642f-75a6-4747-b09c-dafa175e2a48)

```text
Artikel 1.3.Definities
Voor de toepassing van dit reglement (LEZ-reglement) wordt verstaan onder:
1° LEZ-decreet: het Vlaamse decreet betreffende de lage-emissiezones van 27 november 2015 en latere wijzigingen van dit decreet.
2° LEZ-besluit: het besluit van de Vlaamse regering betreffende lage-emissiezones van 26 februari 2016 en latere wijzigingen van dit besluit.
3° Verhoogde tegemoetkoming: de verhoogde tegemoetkoming, vermeld in artikel 37, §19, van de wet betreffende de verplichte verzekering voor geneeskundige zorgen en uitkeringen, gecoördineerd op 14 juli 1994.
4° LEZ-toelating: een betalende individuele toelating die een specifiek motorvoertuig toegang verschaft tot de LEZ. Deze toelating wordt in de tijd beperkt tot maximaal 1 jaar en is, mits voldaan aan de voorwaarden, hernieuwbaar. De retributietarieven worden door de gemeenteraad vastgesteld in het retributiereglement op de lage-emissiezone.
5° LEZ-dagpas: een betalende toelating die een specifiek motorvoertuig toegang verschaft tot de lage-emissiezone en enkel geldig is op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en met 6.00 uur van de kalenderdag nadien. Het retributietarief wordt door de gemeenteraad vastgesteld in het retributiereglement op de lage-emissiezone.
6° LEZ-toezichthouder: de persoon zoals gedefinieerd in artikel 2 van het LEZ-decreet.
7° LEZ-beheerder: de entiteit waaraan de stad Antwerpen bepaalde taken zoals voorzien in artikel 11 van het LEZ-decreet toevertrouwd heeft.
8° LEZ-databank: de databank zoals bedoeld in artikel 5 van het LEZ-decreet die beheerd wordt door een door de Vlaamse regering aangeduide gemachtigde dienst.
9° Motorvoertuigen van de categorie M: de motorvoertuigen die vallen onder de categorie M zoals bedoeld en gedefinieerd in het LEZ-besluit.
10° Motorvoertuigen van de categorie N: de motorvoertuigen die vallen onder de categorie N zoals bedoeld en gedefinieerd in het LEZ-besluit.
11° Motorvoertuigen van de categorie T: de motorvoertuigen die vallen onder de categorie T zoals bedoeld en gedefinieerd in het LEZ-besluit.
12° Beveiligde zending: een zending zoals bedoeld in artikel 2 van het LEZ-decreet.
13° Ceremonieel vervoer: vervoer vermeld in artikel 2, 1° van het ministerieel besluit van 21 december 2020 over de emissienormen voor ceremonieel vervoer en het vervoer van personen met verminderde mobiliteit (zijnde de voertuigen die uitsluitend ingezet worden voor ceremonieel vervoer die al meer dan veertig jaar in gebruik zijn, te rekenen vanaf hun bouwjaar) én uitsluitend vergund als ceremonievoertuig volgens het decreet van 29 maart 2019 betreffende het individueel bezoldigd personenvervoer.
```

### antwerp-lez-regulation-2023-12-18 p-8af25e6e1ed296fa68da9646 (context by lk-1ec45898-945a-4dbf-b88c-01306d47172a)

```text
Artikel 1.4.Termijnen
```

### antwerp-lez-regulation-2023-12-18 p-bc79129eb8285bd35eb7af40 (cited by lk-1ec45898-945a-4dbf-b88c-01306d47172a)

```text
§1. Onder een kalenderdag wordt in dit reglement begrepen: een kalenderdag van 0.00 uur tot en met 23.59 uur.
```

### antwerp-lez-regulation-2023-12-18 p-a070d0018610583f74b7eef5 (cited by lk-1ec45898-945a-4dbf-b88c-01306d47172a)

```text
§2. Onder een week wordt in dit reglement begrepen: de periode van 7 opeenvolgende kalenderdagen.
```

### antwerp-lez-regulation-2023-12-18 p-941f812ebf81d01769d0a23c (cited by lk-1ec45898-945a-4dbf-b88c-01306d47172a, lk-d096a0da-3f3e-450c-b8c8-fb59fc00219c)

```text
§3. Elke termijn die in dit reglement in maanden of in jaren uitgedrukt wordt, wordt gerekend van de zoveelste tot en met de dag vóór de zoveelste.
Bijvoorbeeld: een LEZ-toelating met een geldigheidsduur van 1 maand die ingaat op 15/03/2024, zal geldig zijn tot en met 14/04/2024. Een LEZ-toelating met een geldigheidsduur van 4 maanden die ingaat op 15/03/2024, zal geldig zijn tot en met 14/07/2024, enz.
Hoofdstuk 2. Toegelaten en niet-toegelaten motorvoertuigen
```

### brussels-air-climate-energy-code-2013 p-483b83aea2c3bb683c206722 (context by lk-1f398836-7ee1-4dd4-bfa2-d119a58e91fd)

```text
Art. 2.1.1.In de zin van onderhavig boek, verstaat men onder :
1° " [7 Energieprestatie]7 " : [7 de evaluatie van]7 de hoeveelheid energie die effectief wordt verbruikt of nodig geacht wordt om te voldoen aan de verschillende behoeften bij een standaard gebruik [7 ...]7, met onder andere verwarming, warm water, koelsysteem, ventilatie en verlichting. [7 Deze evaluatie wordt vertaald]7 in één of meer cijfermatige indicatoren die door berekening worden verkregen, [3 uitgevoerd volgens een van de in bijlage 2.1 gedefinieerde berekeningsmethodes]3;
2° " EPB-eenheid " : een verzameling van [1 lokalen in eenzelfde beschermd volume, ontworpen of gewijzigd om afzonderlijk gebruikt te worden]1 en dat beantwoordt aan de definitie van een bestemming vastgelegd door de Regering;
3° " Nieuw " : kwalificatie gegeven aan een EPB-eenheid die het voorwerp vormt van bouwwerkzaamheden waarvoor een stedenbouwkundige vergunning vereist is;
[7 3° /1 "Met nieuw gelijkgesteld": kwalificatie gegeven aan een EPB-eenheid als ze het voorwerp vormt van werkzaamheden waarvan ten minste een deel ervan aan een stedenbouwkundige vergunning onderworpen is:
a) als er constructiewerkzaamheden en/of afbraak- en heropbouwwerkzaamheden worden uitgevoerd op ten minste 75% van haar warmteverliesoppervlakte die de energieprestatie beïnvloeden, rekening houdend met alle werkzaamheden hernomen in de stedenbouwkundige vergunningsaanvraag;
b) en als ze het voorwerp vormt van werkzaamheden op de technische installaties.
Deze criteria kunnen nader bepaald worden door de Regering;]7
4° " Zwaar gerenoveerd " : [3 als een EPB-eenheid het voorwerp vormt van werkzaamheden waarvan ten minste een deel ervan aan een stedenbouwkundige vergunning onderworpen is, kwalificatie gegeven aan die EPB-eenheid :
a) als er werkzaamheden op ten minste 50 % van haar warmteverliesoppervlakte de energieprestatie beïnvloeden, rekening houdend met alle werkzaamheden hernomen in de stedenbouwkundige vergunningsaanvraag ;
b) en als ze het voorwerp vormt van werkzaamheden op de technische installaties ;
deze criteria kunnen nader bepaald worden door de Regering ;]3
5° " Eenvoudig gerenoveerd " : [3 als een EPB-eenheid het voorwerp vormt van werkzaamheden waarvan ten minste een deel ervan aan een stedenbouwkundige vergunning onderworpen is, kwalificatie gegeven aan die EPB-eenheid :
a) als er werkzaamheden op haar warmteverliesoppervlakte de energieprestatie beïnvloeden, rekening houdend met alle werkzaamheden hernomen in de stedenbouwkundige vergunningsaanvraag ;
b) en als deze werkzaamheden niet onder de criteria voor de kwalificatie van zwaar gerenoveerd vallen ;]3
6° " EPB-eisen " : alle voorwaarden waaraan een EPB-eenheid en/of een technische installatie moet voldoen op het vlak van energieprestatie, thermische isolatie, binnenklimaat [7 , ventilatie, gebruikte energiedrager of aardopwarmingsvermogen]7;
[7 6° /1 "Aardopwarmingsvermogen" of "GWP": indicator voor de kwantificering van de potentiële bijdrage van een EPB-eenheid en/of een technische installatie aan de opwarming van de aarde gedurende hun gehele levenscyclus. Deze indicator wordt berekend volgens een in bijlage 2.1 gedefinieerde berekeningsmethode]7;
7° " Kostenoptimaal niveau " : het energieprestatieniveau dat gedurende de geraamde economische levensduur de laagste kosten met zich meebrengt, die worden bepaald aan de hand van de energiegerelateerde investeringskosten en, desgevallend de onderhouds- en bedrijfskosten (met inbegrip van energiekosten en -besparingen, de categorie van het desbetreffende gebouw, de opbrengst van de energieproductie) en verwijderingskosten. Het kostenoptimaal niveau ligt binnen het scala van prestatieniveaus waarvoor de berekende kosten-batenanalyse over de geraamde economische levensduur van een gebouw positief is;
8° " Zero energieverbruik " : geen of zeer laag energieverbruik, verkregen dankzij een hoge energie-efficiëntie en die in zeer aanzienlijke mate dient te worden geleverd uit hernieuwbare bronnen, met name de energie die [7 in situ]7 of dichtbij uit hernieuwbare bronnen wordt geproduceerd [2 ; het woord " dichtbij " kan door de Regering nader bepaald worden]2;
[7 8° /1 "Zero emissie": een zeer hoge energieprestatie, die geen of een zeer laag energieverbruik vereist, die geen enkel broeikasgasemissie uit fossiele brandstoffen in situ produceert en die geen of een zeer lage hoeveelheid operationele broeikasgasemissie produceert, zoals nader bepaald door de Regering;]7
```

### brussels-air-climate-energy-code-2013 p-3f1e6a806880c00e6b194740 (cited by lk-1f398836-7ee1-4dd4-bfa2-d119a58e91fd)

```text
[7 8° /2 "Operationele broeikasgasemissie": broeikasgasemissie die samenhangt met het energieverbruik van de technische installaties tijdens het gebruik en de exploitatie van de EPB-eenheid;]7
9° " EPB-aangifte " : het document dat de [3 op werf uitgevoerde maatregelen, met het oog op de naleving van de EPB-eisen beschrijft,]3 en dat door berekening bepaalt of die eisen [3 al dan niet]3 nageleefd zijn;
10° " Aangever " : natuurlijke of rechtspersoon die ertoe gehouden is de EPB-eisen na te leven en in wiens naam en voor wiens rekening de bouwwerkzaamheden of de renovatie worden uitgevoerd;
11° " EPB-certificaat " : document dat de indicatoren voor de energieprestatie van een EPB-eenheid in numerieke, alfabetische en grafische vorm weergeeft;
12° " EPB-certificaat openbaar gebouw " : document dat de indicatoren voor de energieprestatie van alle EPB-eenheden die [7 toebehoren aan of gebruikt worden door één of meerdere overheden]7 in eenzelfde gebouw, in numerieke, alfabetische en grafische vorm weergeeft, en daarbij rekening houdt met het [7 gemeten]7 jaarlijkse verbruik;
13° [7 ...]7;
14° " Aanvrager " : natuurlijke of rechtspersoon, openbaar of privé, die een aanvraag [7 van een stedenbouwkundige vergunning, zoals bedoeld in artikel 98 van het BWRO,]7 indient;
15° " EPB-adviseur " : natuurlijke of rechtspersoon erkend om het EPB-voorstel, de kennisgeving van het begin van de werkzaamheden en de EPB-aangifte op te maken;
16° " Certificateur " : natuurlijke of rechtspersoon die erkend is om de EPB-certificaten en of EPB-certificaten openbaar gebouw uit te reiken;
17° [3 ...]3
18° "[8 EPB-controleur]8" : erkende natuurlijke persoon, [3 ...]3 [7 of rechtspersoon]7 belast met de controle van technische installaties;
19° " Kwaliteitswarmtekrachtkoppeling " : de gelijktijdige omzetting van primaire brandstoffen in mechanische of elektrische en thermische energie waarbij voldaan wordt aan de criteria vastgelegd conform artikel 16 van de ordonnantie van 19 juli 2001 betreffende de organisatie van de elektriciteitsmarkt in het Brussels Hoofdstedelijk Gewest;
20° " Klimaatregelingssysteem " : een combinatie van alle noodzakelijke componenten om een vorm van luchtbehandeling te verzekeren in een gebouw, waardoor de temperatuur wordt gecontroleerd of kan worden verlaagd, eventueel in combinatie met een regeling van de verluchting, de vochtigheid en/of de zuiverheid van de lucht;
21° " Verwarmingssysteem " : combinatie van de noodzakelijke componenten om de lucht van een gebouw en/of het sanitaire warme water te verwarmen, met inbegrip van de warmtegenerator(en), [7 de warmtewisselaars, de thermische zonnecollectoren,]7 de verdeel-, opslag- en emissiecircuits en de regelsystemen;
22° " Ketel " : warmtegenerator bestaande uit een brander en een ketellichaam, bedoeld om de door verbranding vrijgekomen warmte af te geven aan een vloeistof;
23° " Technische installatie " :
a) ventilatiesystemen;
b) klimaatregelingssystemen;
c) verwarmingssystemen;
d) [4 ingebouwde]4 verlichtingssystemen;
```

### brussels-air-climate-energy-code-2013 p-9ee1ef4f2da877d54fb5c987 (context by lk-1f398836-7ee1-4dd4-bfa2-d119a58e91fd)

```text
e) vaste systemen voor het vervoeren van personen of lasten van de ene verdieping naar de andere in het gebouw;
f) [7 systemen voor opwekking en opslag van energie uit hernieuwbare bronnen]7;
[4 g) systemen voor gebouwautomatisering en -controle ;]4
[2 h) een combinatie van de van [4 a) tot en met g)]42 24° [5 systeem voor gebouwautomatisering en -controle " : een systeem dat alle producten, software en technische diensten omvat die het energie-efficiënt, zuinig en veilig functioneren van technische bouwinstallaties kunnen ondersteunen door middel van automatische controles en het vergemakkelijken van het handmatig beheer van die technische bouwinstallaties ]5
25° " Warmtepomp " : een inrichting of installatie die bij lage temperatuur warmte opneemt uit de lucht, het water of de aarde en deze afgeeft aan het gebouw;
26° " Beschermd volume " : [3 het volume van de ruimten waarin doorlopend of met tussenpozen energie wordt verbruikt, en zoals bepaald door de regering krachtens artikel 2.2.2, § 3 van onderhavig Wetboek ;]3
27° " Warmteverliesoppervlakte " : de som van alle wanden die het beschermd volume scheiden van het buitenklimaat, van de grond en van een aanpalende ruimte die niet tot het beschermd volume behoort [7 , en zoals bepaald door de Regering krachtens artikel 2.2.2, § 3, van dit Wetboek]7;
28° " PLAGE " : Plan voor lokale actie voor het gebruik van energie;
29° " Energiekadaster " : vergelijkende jaarlijkse inventaris van de energie-efficiëntie van de gebouwen;
30° " Energieboekhouding " : periodieke staat van het energieverbruik, per energievector en per gebouw, volgens een frequentie die door de Regering moet worden bepaald;
31° " PLAGE-coördinator " : natuurlijke persoon die de organen bedoeld in artikel 2.2.22 onder hun personeel aanstellen, en die belast is met de coördinatie en de uitvoering van het PLAGE;
32° " PLAGE-revisor " : [2 ...]2 persoon, onafhankelijk van de instellingen bedoeld in artikel 2.2.22, belast met de controle van de informatie die wordt verstrekt door die instellingen in het kader van de uitvoering van het PLAGE;
33° " Motorvoertuig " : elk voertuig dat is uitgerust met een motor en bestemd is om op eigen kracht te rijden, zoals gedefinieerd door het koninklijk besluit van 1 september 1975 houdende algemeen reglement op de politie van het wegverkeer;
34° " MIVB " : de Maatschappij voor Intercommunaal Vervoer van Brussel, publiekrechtelijke vereniging opgericht krachtens de ordonnantie van 22 november 1990 betreffende de organisatie van het openbaar vervoer in het Brussels Hoofdstedelijk Gewest;
35° " Taxidiensten " : de diensten die het bezoldigde vervoer van personen met bestuurder verzekeren in de zin van de ordonnantie van 27 april 1995 betreffende de taxidiensten en de diensten voor het verhuren van voertuigen met chauffeur;
36° " Diensten voor het verhuren van voertuigen met chauffeur " : alle diensten van bezoldigd vervoer van personen door middel van autovoertuigen die geen taxidiensten zijn en die voldoen aan de voorwaarden vastgelegd in de ordonnantie van 27 april 1995 betreffende de taxidiensten en de diensten voor het verhuren van voertuigen met chauffeur;
37° " Autodeeldienst " : een voor het publiek toegankelijke dienst voor het systematische en beurtelingse door vooraf bepaalde personen gebruik van één of meerdere auto's tegen betaling via een vereniging voor autodelen, met uitzondering van het gebruik van voertuigen bestemd voor gewone verhuur of huurkoop;
38° " Toeristische busdiensten " : de diensten van geregeld vervoer en de bijzondere vormen van geregeld vervoer per autobus of autocar die geheel of gedeeltelijk verzekerd worden in het Brussels Hoofdstedelijk Gewest, zoals bedoeld in de Besluitwet van 30 december 1946 betreffende het bezoldigd vervoer van personen over de weg met autobussen en met autocars, en die door de keuze van het traject en de stopplaatsen of door het aanbieden van aanvullende diensten in hoofdzaak gericht zijn op reizigers die bezienswaardigheden van het Brussels Hoofdstedelijk Gewest wensen te bezichtigen of er informatie over wensen te verkrijgen;
39° " Installateur HE " : [2 natuurlijke of rechtspersoon]2 belast met het plaatsen van systemen voor het gebruik van energie geproduceerd op basis van hernieuwbare energiebronnen zoals verwarmingsketels en kachels op biomassa, fotovoltaïsche of thermische systemen op zonne-energie, ondiepe geothermische systemen, windmolens of warmtepompen.
[6 40° " warmtegenerator " : het onderdeel van een verwarmingssysteem dat nuttige warmte genereert via één of meerdere van de volgende processen :
```

### brussels-air-climate-energy-code-2013 p-0a18e3c4040fc7d363f5d4ae (cited by lk-1f398836-7ee1-4dd4-bfa2-d119a58e91fd)

```text
a) de verbranding van brandstof in bijvoorbeeld een cv-ketel ;
b) het joule-effect, dat plaatsvindt in de verwarmingselementen van een verwarmingssysteem met elektrische weerstand ;
c) het opvangen van warmte uit de lucht, ventilatieafvoerlucht, of een water- of aardwarmtebron) met behulp van een warmtepomp]6;
[7 41° "Openbaar vastgoedbeheerder": een gemeente, een O.C.M.W., een autonome gemeentelijke regie, de Grondregie van het Brussels Hoofdstedelijk Gewest, de Brusselse Gewestelijke Huisvestingsmaatschappij (BGHM), een openbare vastgoedmaatschappij (OVM), het Woningfonds van het Brussels Hoofdstedelijk Gewest en de Gewestelijke Ontwikkelingsmaatschappij voor het Brussels Hoofdstedelijk Gewest (GOMB);
42° "Gebouwenpaspoort": ruimte voor een gebouw en/of EPB-eenheid op een digitaal platform voor dienstenuitwisseling, waar alle relevante gegevens over het gebouw et de EPB-eenheden ervan, waaronder de gegevens over energieprestatie, beschikbaar zijn, waardoor informatie over het gebouw en de EPB-eenheid gemakkelijker kunnen worden gedeeld;
43° "Datacentrum": structuur of groep van structuren die wordt gebruikt voor de hosting, aansluiting en bediening van computersystemen/servers en gelinkte apparatuur voor de opslag, verwerking en/of verspreiding van gegevens, en gerelateerde activiteiten;
44° "EPB-voorstel": document dat voor het project, waarvoor een stedenbouwkundige vergunning wordt aangevraagd, de verdeling in EPB-eenheden en de EPB-eisen waaraan ze onderworpen zijn, bevat;
45° "Titularis van een zakelijk recht": de persoon die titularis is van een van de volgende zakelijke rechten op het bedoelde gebouw of EPB-eenheid: eigendomsrecht, mede-eigendom, recht van vruchtgebruik, erfpachtrecht, opstalrecht;
46° "Bruto oppervlakte": meting uitgedrukt in m2 van de bruto oppervlakken, zoals bepaald door de Regering krachtens artikel 2.2.2, § 3, van dit Wetboek.]7
----------
(1)<ORD 2015-12-18/51, art. 3, 004; Inwerkingtreding : 23-01-2016>
(2)<ORD 2018-07-23/10, art. 4,4°,8°,11°,12°, 007; Inwerkingtreding : 01-11-2018>
(3)<ORD 2018-07-23/10, art. 4,1°-4,3° ; 4,5°-4,7° ; 4,9°-4,10°, 007; Inwerkingtreding : 01-01-2019>
(4)<ORD 2020-12-18/18, art. 6, 011; Inwerkingtreding : 21-01-2021>
(5)<ORD 2020-12-18/18, art. 7, 011; Inwerkingtreding : 21-01-2021>
(6)<ORD 2020-12-18/18, art. 8, 011; Inwerkingtreding : 21-01-2021>
(7)<ORD 2024-03-07/16, art. 9, 017; Inwerkingtreding : 01-04-2024>
(8)<ORD 2024-03-07/16, art. 10,3°, 017; Inwerkingtreding : 01-04-2024>
Art. 2_1.1.TOEKOMSTIG_RECHT.
In de zin van onderhavig boek, verstaat men onder :
```

### brussels-air-climate-energy-code-2013 p-d0c231e97ab1819000d6f76a (context by lk-1f398836-7ee1-4dd4-bfa2-d119a58e91fd)

```text
1° " [7 Energieprestatie]7 " : [7 de evaluatie van]7 de hoeveelheid energie die effectief wordt verbruikt of nodig geacht wordt om te voldoen aan de verschillende behoeften bij een standaard gebruik [7 ...]7, met onder andere verwarming, warm water, koelsysteem, ventilatie en verlichting. [7 Deze evaluatie wordt vertaald]7 in één of meer cijfermatige indicatoren die door berekening worden verkregen, [3 uitgevoerd volgens een van de in bijlage 2.1 gedefinieerde berekeningsmethodes]3;
2° " EPB-eenheid " : een verzameling van [1 lokalen in eenzelfde beschermd volume, ontworpen of gewijzigd om afzonderlijk gebruikt te worden]1 en dat beantwoordt aan de definitie van een bestemming vastgelegd door de Regering;
3° " Nieuw " : kwalificatie gegeven aan een EPB-eenheid die het voorwerp vormt van bouwwerkzaamheden waarvoor een stedenbouwkundige vergunning vereist is;
[7 3° /1 "Met nieuw gelijkgesteld": kwalificatie gegeven aan een EPB-eenheid als ze het voorwerp vormt van werkzaamheden waarvan ten minste een deel ervan aan een stedenbouwkundige vergunning onderworpen is:
a) als er constructiewerkzaamheden en/of afbraak- en heropbouwwerkzaamheden worden uitgevoerd op ten minste 75% van haar warmteverliesoppervlakte die de energieprestatie beïnvloeden, rekening houdend met alle werkzaamheden hernomen in de stedenbouwkundige vergunningsaanvraag;
b) en als ze het voorwerp vormt van werkzaamheden op de technische installaties.
Deze criteria kunnen nader bepaald worden door de Regering;]7
4° " Zwaar gerenoveerd " : [3 als een EPB-eenheid het voorwerp vormt van werkzaamheden waarvan ten minste een deel ervan aan een stedenbouwkundige vergunning onderworpen is, kwalificatie gegeven aan die EPB-eenheid :
a) als er werkzaamheden op ten minste 50 % van haar warmteverliesoppervlakte de energieprestatie beïnvloeden, rekening houdend met alle werkzaamheden hernomen in de stedenbouwkundige vergunningsaanvraag ;
b) en als ze het voorwerp vormt van werkzaamheden op de technische installaties ;
deze criteria kunnen nader bepaald worden door de Regering ;]3
5° " Eenvoudig gerenoveerd " : [3 als een EPB-eenheid het voorwerp vormt van werkzaamheden waarvan ten minste een deel ervan aan een stedenbouwkundige vergunning onderworpen is, kwalificatie gegeven aan die EPB-eenheid :
a) als er werkzaamheden op haar warmteverliesoppervlakte de energieprestatie beïnvloeden, rekening houdend met alle werkzaamheden hernomen in de stedenbouwkundige vergunningsaanvraag ;
b) en als deze werkzaamheden niet onder de criteria voor de kwalificatie van zwaar gerenoveerd vallen ;]3
6° " EPB-eisen " : alle voorwaarden waaraan een EPB-eenheid en/of een technische installatie moet voldoen op het vlak van energieprestatie, thermische isolatie, binnenklimaat [7 , ventilatie, gebruikte energiedrager of aardopwarmingsvermogen]7;
[7 6° /1 "Aardopwarmingsvermogen" of "GWP": indicator voor de kwantificering van de potentiële bijdrage van een EPB-eenheid en/of een technische installatie aan de opwarming van de aarde gedurende hun gehele levenscyclus. Deze indicator wordt berekend volgens een in bijlage 2.1 gedefinieerde berekeningsmethode]7;
7° " Kostenoptimaal niveau " : het energieprestatieniveau dat gedurende de geraamde economische levensduur de laagste kosten met zich meebrengt, die worden bepaald aan de hand van de energiegerelateerde investeringskosten en, desgevallend de onderhouds- en bedrijfskosten (met inbegrip van energiekosten en -besparingen, de categorie van het desbetreffende gebouw, de opbrengst van de energieproductie) en verwijderingskosten. Het kostenoptimaal niveau ligt binnen het scala van prestatieniveaus waarvoor de berekende kosten-batenanalyse over de geraamde economische levensduur van een gebouw positief is;
8° " Zero energieverbruik " : geen of zeer laag energieverbruik, verkregen dankzij een hoge energie-efficiëntie en die in zeer aanzienlijke mate dient te worden geleverd uit hernieuwbare bronnen, met name de energie die [7 in situ]7 of dichtbij uit hernieuwbare bronnen wordt geproduceerd [2 ; het woord " dichtbij " kan door de Regering nader bepaald worden]2;
[7 8° /1 "Zero emissie": een zeer hoge energieprestatie, die geen of een zeer laag energieverbruik vereist, die geen enkel broeikasgasemissie uit fossiele brandstoffen in situ produceert en die geen of een zeer lage hoeveelheid operationele broeikasgasemissie produceert, zoals nader bepaald door de Regering;]7
[7 8° /2 "Operationele broeikasgasemissie": broeikasgasemissie die samenhangt met het energieverbruik van de technische installaties tijdens het gebruik en de exploitatie van de EPB-eenheid;]7
```

### antwerp-lez-regulation-2023-12-18 p-782e41006cfb2217a70f82e0 (context by lk-3388642f-75a6-4747-b09c-dafa175e2a48)

```text
GEMEENTELIJK REGLEMENT LAGE-EMISSIEZONE ANTWERPEN
Hoofdstuk 1. Invoering, definities en termijnen
```

### antwerp-lez-regulation-2023-12-18 p-2365575f30b7a1144bec9667 (cited by lk-3388642f-75a6-4747-b09c-dafa175e2a48)

```text
Artikel 1.1.Invoering lage-emissiezone
De stad voert in toepassing van het Vlaamse decreet betreffende lage-emissiezones van 27 november 2015 en in toepassing van het besluit van de Vlaamse regering betreffende de lage-emissiezones van 26 februari 2016 op 1 februari 2017 een lage-emissiezone in op haar grondgebied.
```

### antwerp-lez-regulation-2023-12-18 p-fe67500dff6dbba199686d5d (cited by lk-476c699b-7452-4617-8384-795522f950bb, lk-53e159d4-a4e0-48af-b55e-f0e8939c91c6)

```text
§2. De registratie is geldig zolang het geregistreerde motorvoertuig met de nummerplaat waaronder het geregistreerd werd, voldoet aan de toegangsvoorwaarden zoals vastgelegd in artikel 2 van het LEZ-besluit.
```

### antwerp-lez-regulation-2023-12-18 p-db06e6677cad823c55270108 (cited by lk-476c699b-7452-4617-8384-795522f950bb, lk-53e159d4-a4e0-48af-b55e-f0e8939c91c6)

```text
§3. Elke mogelijke wijziging met betrekking tot een goedgekeurde registratie moet door de titularis van de nummerplaat of de aanvrager binnen de 3 kalenderdagen aan de LEZ-beheerder schriftelijk (bij voorkeur via e-mail lez@antwerpen.be) worden gemeld.
```

### antwerp-lez-regulation-2023-12-18 p-1e870dd51e48db4ff2b43afb (context by lk-476c699b-7452-4617-8384-795522f950bb, lk-53e159d4-a4e0-48af-b55e-f0e8939c91c6)

```text
Artikel 3.4. Vergoeding registratie
```

### antwerp-lez-regulation-2023-12-18 p-481d1d85147663c1ad2c4a30 (cited by lk-476c699b-7452-4617-8384-795522f950bb, lk-b5852cb5-4206-4dd4-ae12-b999ea94e85c)

```text
§3. De verleende LEZ-toelating is niet overdraagbaar en niet-terugbetaalbaar behoudens in de gevallen bepaald in het retributiereglement op de lage-emissiezone van de stad Antwerpen.
```

### antwerp-lez-regulation-2023-12-18 p-90667587e70b3ee8b8dfc345 (cited by lk-476c699b-7452-4617-8384-795522f950bb, lk-b5852cb5-4206-4dd4-ae12-b999ea94e85c)

```text
§4. Elke mogelijke wijziging met betrekking tot het geregistreerde voertuig of de toelatingsvoorwaarden moet door de titularis van de nummerplaat of de aanvrager binnen de 3 kalenderdagen aan de LEZ-beheerder schriftelijk worden gemeld. Indien vastgesteld wordt dat niet meer aan de toelatingsvoorwaarden voldaan is, wordt de LEZ-toelating ingetrokken zonder terugbetaling.
```

### antwerp-lez-regulation-2023-12-18 p-76bc73b03b2b4788fb1ecec5 (context by lk-476c699b-7452-4617-8384-795522f950bb, lk-8dc8a07a-4f6b-4d54-86d1-862c4058c95d)

```text
Artikel 4.4. Vergoeding LEZ-toelating
De retributietarieven worden door de gemeenteraad vastgesteld in het retributiereglement op de lage-emissiezone.
De tenuitvoerlegging, met inbegrip van de oplegging en de inning, wordt in overeenstemming met artikel 11, 1° van het LEZ-decreet toevertrouwd aan de LEZ-beheerder. Deze zal de retributies voor de LEZ-toelatingen in eigen naam en voor eigen rekening innen.
Hoofdstuk 5. Toegelaten motorvoertuigen mits LEZ-dagpas
```

### antwerp-lez-regulation-2023-12-18 p-e4b31eb2d1e5d0fe6ea85523 (cited by lk-4f8e3219-b559-4d7c-90b2-dbd441ddabdf, lk-53e159d4-a4e0-48af-b55e-f0e8939c91c6)

```text
§1. De registratie bedoeld in artikel 2.2, 1° van dit reglement moet ten laatste binnen de termijn voorgeschreven in het LEZ-besluit uitgevoerd zijn. De registratieprocedure kan ten vroegste 4 maanden voor het betreden van de lage-emissiezone opgestart worden. De registratie kan gebeuren via een e-loket.
```

### antwerp-lez-regulation-2023-12-18 p-b582b21e4753162338ff70e6 (cited by lk-4f8e3219-b559-4d7c-90b2-dbd441ddabdf, lk-53e159d4-a4e0-48af-b55e-f0e8939c91c6)

```text
§2. De registratie bedoeld in artikel 2.2, 4° van dit reglement moet ten laatste binnen de 30 kalenderdagen na de kennisgeving van de administratieve geldboete bedoeld in artikel 7.2. van dit reglement, uitgevoerd zijn. De aanvrager dient het bewijs van de goedgekeurde registratie en het bewijs van betaling van de in het retributiereglement op de lage-emissiezone vastgestelde retributie voor laattijdige registratie uiterlijk binnen voormelde periode van 30 kalenderdagen met een beveiligde zending te bezorgen aan de beboetingsambtenaar bedoeld in artikel 7.2. van dit reglement. Wanneer aan deze voorwaarden cumulatief is voldaan, wordt het voertuig alsnog als een toegelaten voertuig beschouwd en vervalt de administratieve geldboete, wat zal worden vastgesteld door de beboetingsambtenaar. De registratie kan gebeuren via een specifiek hiervoor voorzien e-loket.
```

### antwerp-lez-regulation-2023-12-18 p-7ae85ce09688ab66be4e744f (cited by lk-4f8e3219-b559-4d7c-90b2-dbd441ddabdf, lk-53e159d4-a4e0-48af-b55e-f0e8939c91c6)

```text
§3. Om een motorvoertuig geldig te kunnen registreren, moet de aanvrager bewijzen dat het betreffende motorvoertuig waarvoor de aanvraag gebeurt onder één of meer van de categorieën van artikel 2 van het LEZ-besluit valt. De aanvrager maakt bij zijn aanvraag alle relevante (bewijs)stukken over.
De lijst met relevante bewijsstukken voor de periode tot en met 26 april 2024 is opgenomen in bijlage 2 van dit reglement. De lijst met relevante bewijsstukken voor registraties die geldig zijn vanaf 27 april 2024 is opgenomen in bijlage 3 van dit reglement. Het college van burgemeester en schepenen is bevoegd om deze lijst te wijzigen en/of aan te vullen.
```

### antwerp-lez-regulation-2023-12-18 p-e36164ea8b2c4822ab4f0760 (cited by lk-4f8e3219-b559-4d7c-90b2-dbd441ddabdf, lk-53e159d4-a4e0-48af-b55e-f0e8939c91c6)

```text
§1. De registratie bedoeld in artikel 3.2, §1 van dit reglement is kosteloos.
```

### antwerp-lez-regulation-2023-12-18 p-eda32163746dd57e1109bcb2 (cited by lk-4f8e3219-b559-4d7c-90b2-dbd441ddabdf, lk-53e159d4-a4e0-48af-b55e-f0e8939c91c6)

```text
§2. Het retributietarief voor de registratie bedoeld in artikel 3.2, §2 van dit reglement wordt door de gemeenteraad vastgesteld in het retributiereglement op de lage-emissiezone.
```

### antwerp-lez-regulation-2023-12-18 p-59e7dd92ff01d412d73abfa8 (context by lk-4f8e3219-b559-4d7c-90b2-dbd441ddabdf)

```text
§3. De tenuitvoerlegging, met inbegrip van de oplegging en de inning van de in §2 bedoelde retributie, wordt in overeenstemming met artikel 11, 1° van het LEZ-decreet toevertrouwd aan de LEZ-beheerder. Deze zal de retributie voor de laattijdige registratie innen in naam en voor rekening van de stad Antwerpen.
Hoofdstuk 4. Toegelaten motorvoertuigen mits LEZ-toelating
```

### antwerp-lez-regulation-2023-12-18 p-3e311b59e2a01339609e4ca0 (cited by lk-53e159d4-a4e0-48af-b55e-f0e8939c91c6, lk-d096a0da-3f3e-450c-b8c8-fb59fc00219c)

```text
Artikel 3.1. Motorvoertuigen die zich dienen te registreren
De motorvoertuigen die vallen onder één of meer van de categorieën zoals opgesomd in artikel 2 van het LEZ-besluit en die zich in toepassing van artikel 4 van het LEZ-besluit verplicht moeten registreren.
```

### antwerp-lez-regulation-2023-12-18 p-2beec8979a625351e9294aee (context by lk-53e159d4-a4e0-48af-b55e-f0e8939c91c6)

```text
Artikel 3.2. Registratieprocedure en -voorwaarden
```

### antwerp-lez-regulation-2023-12-18 p-a406765ba432d2ef882ca129 (context by lk-53e159d4-a4e0-48af-b55e-f0e8939c91c6)

```text
Artikel 3.3. Geldigheidsduur van de registratie
```

### antwerp-lez-regulation-2023-12-18 p-4efd3f8fdf20cc45b70c4cdc (cited by lk-53e159d4-a4e0-48af-b55e-f0e8939c91c6)

```text
§1. De registratie van het motorvoertuig is definitief vanaf de uitdrukkelijke goedkeuring ervan door de LEZ-beheerder.
```

### brussels-air-climate-energy-code-2013 p-8d0cf4dedf8512d0ccad99de (context by lk-56b1347e-4ad8-45b0-ad56-ea0a0b2fb9bd)

```text
Art. 2.2.27. [1 anaf 1 september 2021 is het verboden kolengestookte warmtegeneratoren te plaatsen voor de verwarming van lokalen en/of voor de productie van sanitair warm water. ]1
----------
(1)<Ingevoegd bij ORD 2021-06-17/10, art. 20, 012; Inwerkingtreding : 05-07-2021>
```

### brussels-air-climate-energy-code-2013 p-0634cd19e3681d8de4af853d (cited by lk-56b1347e-4ad8-45b0-ad56-ea0a0b2fb9bd)

```text
Art. 2.2.28.[1 ]1§ 1. [2 Elke verwarmingsketel aangedreven met vloeibare brandstof die nss 1 juni 2025 wordt geïnstalleerd, moet aan de volgende voorwaarden voldoen:
1° hij wordt uitsluitend aangedreven door een hernieuwbare vloeibare brandstof; en
2° zijn thermisch rendement en zijn deeltjesuitstoot zijn gelijkwaardig aan die van gascondensatieketels.
Voor de toepassing van dit artikel wordt onder "hernieuwbare vloeibare brandstof" verstaan: een vloeibare brandstof voor verwarming die uitsluitend gemaakt is op basis van biomassa en die voldoet aan de duurzaamheidscriteria aangetoond in overeenstemming met de krachtens artikel 28 van de ordonnantie van 19 juli 2001 betreffende de organisatie van de elektriciteitsmarkt in het Brussels Hoofdstedelijk Gewest opgestelde bepalingen]2.
[2 § 1/1. Vanaf 1 januari 2025 beantwoorden de verwarmingssystemen van een project waarvoor een aanvraag van een stedenbouwkundige vergunning is ingediend, dat uitsluitend uit één of meerdere nieuwe of met nieuw gelijkgestelde EPB-eenheden bestaat, aan de volgende voorwaarden:
1° hun warmtegeneratoren voldoen aan de eisen inzake ecodesign en produceren warmte enkel vanaf elektriciteit en/of energie uit hernieuwbare bronnen;
2° en/of ze zijn aangesloten op een efficiënt thermisch energienet zoals bepaald door de Regering.
Vanaf 1 januari 2030 beantwoorden de verwarmingssystemen van een project zoals vermeld in het eerste lid, dat ook of uitsluitend uit één of meerdere zwaar gerenoveerde EPB-eenheden bestaat, aan de in het eerste lid genoemde voorwaarden.]2
[2 § 1/2. Onverminderd de voorgaande paragrafen, kunnen voorwaarden gericht op het beperken van de plaatsing en het gebruik van inefficiënte warmtegeneratoren, in termen van energierendement of deeltjesuitstoot, worden vastgelegd door de Regering die ze naargelang de categorie, de ouderdom en de grootte van de uitrusting kan onderscheiden.]2
§ 2. [2 De Regering bepaalt de afwijkingscriteria, wanneer de naleving van de in de voorgaande paragrafen genoemde voorwaarden technisch, economisch of functioneel niet haalbaar is]2.
De verzoeken tot afwijking worden bij Leefmilieu Brussel ingediend.
De Regering [2 ...]2 bepaalt de onderzoeksprocedure voor de verzoeken tot afwijking.
De Regering organiseert de wijze waarop beroep kan worden ingesteld tegen de afwezigheid van een beslissing binnen de voorziene termijn of tegen de beslissing van Leefmilieu Brussel tot weigering van de afwijking, rekening houdend met de volgende elementen :
1° het beroep wordt aangetekend bij het Milieucollege ;
2° het beroep dient binnen dertig werkdagen na de ontvangst van de kennisgeving van de beslissing of na het verstrijken van de termijn om een uitspraak te doen aan het Milieucollege te worden gericht per aangetekend schrijven ;
3° de beslissing van het Milieucollege wordt aan de indiener bekendgemaakt binnen zestig dagen na de instellingsdatum van het beroep ;
4° wanneer er binnen deze termijn geen beslissing wordt bekendgemaakt, wordt de aangevochten beslissing, zij het stilzwijgend, als bevestigd beschouwd ;
5° de indiener of zijn raadsman, alsook de overheidsdienst die de beslissing heeft genomen waartegen beroep werd aangetekend, worden op hun verzoek gehoord door het Milieucollege. Wanneer de partijen gehoord worden, wordt de termijn bedoeld in punt 3° verlengd tot vijfenzeventig dagen ;
6° de termijn voor de kennisgeving van de beslissing van het Milieucollege wordt verlengd met vijfenveertig dagen wanneer het beroep wordt ingediend in de periode van 15 juni tot 15 augustus ;
7° de beslissing van het Milieucollege vervangt de beslissing die bij hem aanhangig is gemaakt.
```

### brussels-air-climate-energy-code-2013 p-7fc381cf4484761ac2c48e5c (cited by lk-56b1347e-4ad8-45b0-ad56-ea0a0b2fb9bd)

```text
----------
(1)<Ingevoegd bij ORD 2021-06-17/10, art. 28, 012; Inwerkingtreding : 05-07-2021>
(2)<ORD 2024-03-07/16, art. 45, 017; Inwerkingtreding : 01-04-2024>
HOOFDSTUK 7. [1 Energiezuinig-heidsmaatregelen]1
----------
(1)<Ingevoegd bij ORD 2025-02-13/04, art. 4, 020; Inwerkingtreding : 18-02-2025>
```

### brussels-air-climate-energy-code-2013 p-7761f05bd798495dcfdd783f (context by lk-56b1347e-4ad8-45b0-ad56-ea0a0b2fb9bd)

```text
Art. 2.2.29. [1 In de zin van onderhavig hoofdstuk, verstaat men onder:
1° "uithangbord": ieder opschrift, vorm, beeld of een geheel van deze elementen evenals het apparaat dat het ondersteunt, die geplaatst zijn op een gebouw en die betrekking hebben op een activiteit die er wordt uitgeoefend;
2° "lichtgevend uithangbord": uithangbord bestaande uit een of meerdere lichtbronnen, of waar de boodschap verlichting ontvangt die zij niet zelf produceert, in het bijzonder tekens die verlicht worden door projectie of transparantie;
3° "handelszaak": geheel van voor het publiek toegankelijke lokalen waarin diensten aan het publiek worden verleend of roerende goederen aan het publiek worden verkocht, met inbegrip van de bijbehorende kantoren en lokalen;
4° "kantoren": gebouwen of delen van gebouwen die niet bij een woning horen en die bestemd zijn:
a) hetzij voor beheers- of administratie-werkzaamheden van een onderneming of een openbare dienst;
b) hetzij voor de uitoefening van een vrij beroep;
c) hetzij voor de activiteiten van ondernemingen voor intellectuele dienstverlening;
5° "reclame": ieder opschrift, vorm, beeld of een geheel van deze elementen met als doel het publiek te informeren of de aandacht ervan te trekken, met inbegrip van de drager, uitgezonderd de uithangborden en de bewegwijzering voor wegen, plaatsen en toeristische gebouwen of gebouwen van algemeen nut;
6° "lichtgevende reclame": reclame bestaande uit een of meerdere lichtbronnen of waar de boodschap verlichting ontvangt die zij niet zelf produceert, in het bijzonder tekens die verlicht worden door projectie of transparantie.]1
----------
(1)<Ingevoegd bij ORD 2025-02-13/04, art. 5, 020; Inwerkingtreding : 18-02-2025>
```

### brussels-air-climate-energy-code-2013-fr p-b192a2a9c7e444162026b30e (context by lk-56b1347e-4ad8-45b0-ad56-ea0a0b2fb9bd)

```text
Art. 2.2.27. [1 A partir du 1er septembre 2021, il est interdit de placer des générateurs de chaleur alimentés au charbon destinés au chauffage des locaux et/ou au chauffage d'eau chaude sanitaire. ]1
----------
(1)<Inséré par ORD 2021-06-17/10, art. 20, 012; En vigueur : 05-07-2021>
```

### brussels-air-climate-energy-code-2013-fr p-6a370b099e886d2d8ab944de (cited by lk-56b1347e-4ad8-45b0-ad56-ea0a0b2fb9bd)

```text
Art. 2.2.28.[1 § 1er. [2 Toute chaudière alimentée par un combustible liquide, placée après le 1er juin 2025, répond aux conditions suivantes:
1° elle est alimentée uniquement par un combustible liquide renouvelable; et
2° son rendement thermique ainsi que ses émissions de particules sont équivalents à ceux des chaudières à condensation alimentées en gaz.
Pour l'application du présent article, on entend par " combustible liquide renouvelable ": un combustible liquide destiné au chauffage produit uniquement à partir de la biomasse et respectant les critères de durabilité démontrés suivant les dispositions établies en vertu de l'article 28 de l'ordonnance du 19 juillet 2001 relative à l'organisation du marché de l'électricité en Région de Bruxelles-Capitale]2.
[2 § 1er/1. A partir du 1er janvier 2025, les systèmes de chauffage d'un projet, pour lequel il existe une demande de permis d'urbanisme, qui est constitué uniquement d'une ou plusieurs unités PEB neuves ou assimilées à du neuf, répondent aux conditions suivantes:
1° leurs générateurs de chaleur répondent aux exigences en matière d'écoconception et produisent de la chaleur uniquement à partir d'électricité et/ou d'une énergie produite à partir de sources renouvelables;
2° et/ou ils sont raccordés à un réseau d'énergie thermique efficace tel que défini par le Gouvernement.
A partir du 1er janvier 2030, les systèmes de chauffage d'un projet tel que mentionné à l'alinéa 1er, constitué également ou uniquement d'une ou plusieurs unités PEB rénovées lourdement, répondent aux conditions visées à l'alinéa 1er.]2
[2 § 1er/2. Sans préjudice des paragraphes précédents, des conditions visant à restreindre le placement et l'utilisation de générateurs de chaleur peu performants en termes de rendement énergétique ou d'émissions de particules peuvent être définies par le Gouvernement, qui peut les distinguer suivant la catégorie, l'âge et la taille de l'équipement.]2
§ 2. [2 Le Gouvernement détermine les critères de dérogation, lorsque le respect des conditions formulées aux paragraphes précédents est irréalisable du point de vue technique, économique ou fonctionnel]2.
Les requêtes de dérogation sont introduites auprès de Bruxelles Environnement.
Le Gouvernement [2 ...]2 fixe la procédure d'instruction des requêtes de dérogation.
Le Gouvernement organise les modalités de recours contre l'absence de décision dans le délai imparti ou contre la décision de Bruxelles Environnement de refuser la dérogation, en tenant compte des éléments suivants :
1° le recours est ouvert auprès du Collège d'environnement ;
2° il est adressé au Collège d'environnement, par envoi recommandé dans les trente jours ouvrables de la réception de la décision ou de l'expiration du délai pour statuer ;
3° la décision du Collège d'environnement est notifiée au requérant dans les soixante jours de la date de dépôt du recours ;
4° à défaut de notification de la décision dans ce délai, la décision attaquée, fût-elle tacite, est réputée confirmée ;
5° le requérant ou son conseil ainsi que l'autorité qui a pris la décision, objet de recours, sont, à leur demande, entendus par le Collège d'environnement. Lorsque les parties sont entendues, le délai visé au 3° est porté à septante-cinq jours ;
6° le délai de notification de la décision du Collège d'environnement est prolongé de quarante-cinq jours lorsque le recours est déposé dans la période allant du 15 juin au 15 août ;
7° la décision du Collège d'environnement remplace la décision dont il est saisi. ]1
```

### brussels-air-climate-energy-code-2013-fr p-e46ffb8d0e3f72dac5d04d01 (context by lk-56b1347e-4ad8-45b0-ad56-ea0a0b2fb9bd)

```text
----------
(1)<Inséré par ORD 2021-06-17/10, art. 21, 012; En vigueur : 05-07-2021>
(2)<ORD 2024-03-07/16, art. 45, 017; En vigueur : 01-04-2024>
CHAPITRE 7. [1 Mesures de sobriété énergétique]1
----------
(1)<Inséré par ORD 2025-02-13/04, art. 4, 020; En vigueur : 18-02-2025>
```

### antwerp-lez-regulation-2023-12-18 p-d9502739cbfea40b91600be2 (cited by lk-8dc8a07a-4f6b-4d54-86d1-862c4058c95d)

```text
Artikel 5.1. Motorvoertuigen die in aanmerking komen voor een LEZ-dagpas
Alle motorvoertuigen komen in aanmerking voor een LEZ-dagpas.
```

### antwerp-lez-regulation-2023-12-18 p-31884373f85a421b191677e4 (context by lk-8dc8a07a-4f6b-4d54-86d1-862c4058c95d)

```text
Artikel 5.2. Procedure en voorwaarden
```

### antwerp-lez-regulation-2023-12-18 p-0fa8b0a513bf78ba52e6b3cf (cited by lk-8dc8a07a-4f6b-4d54-86d1-862c4058c95d)

```text
§1. De LEZ-dagpas kan maximum 12 keer per kalenderjaar aangekocht worden voor de betrokken nummerplaat.
De LEZ-dagpas kan ten vroegste 4 maanden vóór het betreden van de lage-emissiezone en uiterlijk de kalenderdag na het betreden van de lage-emissiezone aangekocht worden.
```

### antwerp-lez-regulation-2023-12-18 p-66c04797018020469c1cdc2e (cited by lk-8dc8a07a-4f6b-4d54-86d1-862c4058c95d)

```text
§2. Bij het aankopen van een LEZ-dagpas worden de nummerplaat en het land van inschrijving aan de LEZ-beheerder bezorgd.
```

### antwerp-lez-regulation-2023-12-18 p-058154839344b9df5ebc7894 (cited by lk-8dc8a07a-4f6b-4d54-86d1-862c4058c95d)

```text
§3. De aanvraag kan gebeuren via een e-loket.
```

### antwerp-lez-regulation-2023-12-18 p-9a0ed24eab28eb131d0e4d5a (context by lk-8dc8a07a-4f6b-4d54-86d1-862c4058c95d)

```text
Artikel 5.3. Geldigheidsduur van de LEZ-dagpas
```

### antwerp-lez-regulation-2023-12-18 p-ac3123306a4e33e25b073f9e (cited by lk-8dc8a07a-4f6b-4d54-86d1-862c4058c95d)

```text
§1. De LEZ-dagpas is geldig na betaling van de vergoeding bedoeld in het retributiereglement op de lage-emissiezone van de stad Antwerpen en geeft het motorvoertuig waarvoor de LEZ-dagpas aangeschaft werd toegang tot de lage-emissiezone op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en met 6.00 uur van de kalenderdag nadien.
```

### antwerp-lez-regulation-2023-12-18 p-e0182cda47a80d26e0be7e77 (cited by lk-8dc8a07a-4f6b-4d54-86d1-862c4058c95d)

```text
§2. De verleende LEZ-dagpas is niet overdraagbaar en niet-terugbetaalbaar behoudens in de gevallen bepaald in het retributiereglement op de lage-emissiezone van de stad Antwerpen.
```

### antwerp-lez-regulation-2023-12-18 p-9c7ac91e47e13876cc2d95dc (context by lk-a423d9d5-4b84-4812-8e73-5a65541046fe)

```text
Artikel 4.2. Procedure en voorwaarden
```

### antwerp-lez-regulation-2023-12-18 p-594b2b399f479d615f20a0ab (cited by lk-a423d9d5-4b84-4812-8e73-5a65541046fe)

```text
§1. De LEZ-toelating kan ten vroegste 4 maanden vóór het betreden van de lage-emissiezone en uiterlijk de kalenderdag na het betreden van de lage-emissiezone aangevraagd worden.
```

### antwerp-lez-regulation-2023-12-18 p-72bb52474262069199763a8c (cited by lk-a423d9d5-4b84-4812-8e73-5a65541046fe)

```text
§2. De aanvraag kan gebeuren via het e-loket. Om op geldige wijze een LEZ-toelating aan te vragen, moet:
de aanvrager bewijzen dat het betreffende motorvoertuig waarvoor de aanvraag gebeurt onder één van de categorieën van artikel 4.1. van dit reglement valt. De aanvrager voegt bij zijn aanvraag alle relevante bewijsstukken toe.
de vergoeding bedoeld in het retributiereglement op de lage-emissiezone van de stad Antwerpen betaald zijn binnen de 3 kalenderdagen vanaf de dag van de aanvraag en uiterlijk op de kalenderdag na het betreden van de lage-emissiezone.
De lijst met relevante bewijsstukken is opgenomen in bijlage 2 (tot en met 26 april 2024) en bijlage 3 (vanaf 27 april 2024) van dit reglement. Het college van burgemeester en schepenen is bevoegd om deze lijst te wijzigen en/of aan te vullen.
```

### antwerp-lez-regulation-2023-12-18 p-ece6d3a7948c3e6bc2ba072c (cited by lk-a423d9d5-4b84-4812-8e73-5a65541046fe)

```text
§3. De aanvraag van een LEZ-toelating zal pas in behandeling worden genomen vanaf het moment dat de vergoeding bedoeld in artikel 4.4. van dit reglement ontvangen werd. Na ontvangst van de betaling zal de LEZ-beheerder binnen een termijn van 14 kalenderdagen aan de aanvrager meedelen of de LEZ-toelating goedgekeurd dan wel afgekeurd werd.
```

### antwerp-lez-regulation-2023-12-18 p-41af5655ddd971d3a6076301 (cited by lk-a423d9d5-4b84-4812-8e73-5a65541046fe)

```text
§4. Onvolledige en foutieve aanvragen worden afgewezen. De reeds betaalde vergoeding wordt binnen de 30 kalenderdagen terugbetaald aan de persoon die de betaling verricht heeft.
```

### antwerp-lez-regulation-2023-12-18 p-9affef7883ed6d5bb0595781 (cited by lk-a423d9d5-4b84-4812-8e73-5a65541046fe)

```text
§5. Het betreden van de lage-emissiezone alvorens het bekomen van de LEZ-toelating gebeurt op eigen risico.
```

### antwerp-lez-regulation-2023-12-18 p-9f41cf4efc398141be9869d1 (context by lk-a423d9d5-4b84-4812-8e73-5a65541046fe, lk-b5852cb5-4206-4dd4-ae12-b999ea94e85c)

```text
Artikel 4.3. Geldigheidsduur van de LEZ-toelating
```

### antwerp-lez-regulation-2023-12-18 p-0939a7c89af2812a376ea3dd (cited by lk-b5852cb5-4206-4dd4-ae12-b999ea94e85c)

```text
§1. Een LEZ-toelating kan in functie van de voertuigcategorie afgeleverd worden met een geldigheidsduur van een week, een maand, vier maanden of een jaar.
```

### antwerp-lez-regulation-2023-12-18 p-8db8190a6341970ad632f4d4 (cited by lk-b5852cb5-4206-4dd4-ae12-b999ea94e85c)

```text
§2. De LEZ-toelating is pas definitief vanaf de uitdrukkelijke goedkeuring ervan door de LEZ-beheerder. De ingangs- en einddatum van de LEZ-toelating worden vermeld in de definitieve goedkeuring. De einddatum van de LEZ-toelating kan echter nooit gelegen zijn na de einddatum van de periode waarbinnen het motorvoertuig in aanmerking komt voor een LEZ-toelating zoals vermeld in artikel 4.1. van dit reglement.
Bijvoorbeeld: op 5 september 2025 wordt voor een dieselvoertuig Euro 4 een LEZ-toelating met een looptijd van 4 maanden aangevraagd. Deze LEZ-toelating zal als einddatum 31 december 2025 hebben aangezien vanaf 1 januari 2026 voor een LEZ-toelating minimum Euro 5 vereist is.
```

### adaptation-premium-ministerial-decree-2019 p-547b43d41f10503436800627 (context by lk-dd025dbd-9a9d-4873-8af1-d344cd5b1a1d)

```text
Het agentschap zal op basis van de gegevens van bewoning vermeld in het Rijksregister nagaan of de bewoner , vermeld in artikel 5.196, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, de premiewoning bewoont als hoofdverblijfplaats.
```

### adaptation-premium-ministerial-decree-2019 p-70df999158c29880dba449b4 (cited by lk-dd025dbd-9a9d-4873-8af1-d344cd5b1a1d)

```text
De aanvrager is verplicht op eenvoudig verzoek van het agentschap de originelen van de facturen, vermeld in artikel 5.203, tweede lid, van het Besluit Vlaamse Codex Wonen van 2021, aan het agentschap voor te leggen.
```

### adaptation-premium-ministerial-decree-2019 p-fa01aa29f3df68c358ce4c47 (context by lk-dd025dbd-9a9d-4873-8af1-d344cd5b1a1d)

```text
De volgende twee categorieën van werkzaamheden worden in aanmerking genomen:
1° technische en sanitaire uitrusting:
a) het maken van een badkamer (met minstens een douche en een wastafel) die aangepast is aan de noden van de 65-plusser. Een tweede badkamer kan alleen gesubsidieerd worden als ze zich bevindt op een andere woonverdieping dan de eerste badkamer;
b) het plaatsen van een toilet en zo nodig een tweede toilet op een andere woonverdieping dan het eerste toilet;
c) het installeren van een traplift of rolstoelplateaulift;
d) het aanbrengen van mechanische hulpmiddelen om zich te verplaatsen in de woning voor zover het elementen zijn die vast verankerd zijn aan het gebouw;
e) het aanbrengen van handgrepen en steunmiddelen in de sanitaire lokalen;
f) het automatiseren van de bestaande toegangsdeur, garagepoort of rolluiken;
2° verbouwingswerkzaamheden met het oog op het creëren van voldoende ruimte en veilig beloopbare vloeren en trappen in de woning:
a) het toegankelijk maken van de woning door het aanbrengen van hellende vlakken, het verbreden van de toegangsdeur (al dan niet met automatische bediening) en het wegwerken van hinderlijke toegangsdrempels;
b) het creëren van voldoende ruimte in de woning door het aanpassen van de gangbreedte en de deuropeningen of het vergroten of functioneel herschikken van woonvertrekken of sanitaire lokalen;
c) het overbruggen van niveauverschillen in de woning door het verhogen of verlagen van vloeren zodat er geen niveauverschillen meer zijn op de woonverdieping;
d) het overbruggen van de verdiepingshoogte door het plaatsen van veilig beloopbare trappen;
e) verbouwings- en inrichtingswerkzaamheden om in de woning een entiteit in te richten waarin de 65-plusser zelfstandig en afzonderlijk kan wonen.
```

