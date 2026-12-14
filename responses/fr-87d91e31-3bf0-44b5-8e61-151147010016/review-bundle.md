# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 7.4,
  "detail": "run by the remote factory executor at 9b457fa190e0e285972cdcab78df8d8d5d1f8178"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.3,
  "detail": "run by the remote factory executor at 9b457fa190e0e285972cdcab78df8d8d5d1f8178"
 }
]
```

## lk-ab3c253d-552b-40cb-a59a-8d9028da2711

- inputSha256: `edf0c45dbe63569b346babce9acd286bb39f6bc907461c5df923f47d90e0f08c`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-ab3c253d-552b-40cb-a59a-8d9028da2711",
 "kind": "deadline",
 "title": "Flemish fallback distribution tariff approval procedure",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-0506af4db383af3b72bca235",
   "versionId": "1540842",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "§ 3. De Vlaamse Nutsregulator stelt de indienings- en goedkeuringsprocedure voor de tariefvoorstellen op met akkoord van en in samenspraak met de distributienetbeheerders. Bij gebrek aan een akkoord is de procedure als volgt:"
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-0506af4db383af3b72bca235",
   "versionId": "1540842",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "1° de distributienetbeheerder dient binnen dertig dagen op voorstel van de Vlaamse Nutsregulator zijn tariefvoorstel in voor het volgende jaar in de vorm van het rapporteringsmodel dat de Vlaamse Nutsregulator vaststelt overeenkomstig artikel 4.1.32, § 1, 1° ;"
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-0506af4db383af3b72bca235",
   "versionId": "1540842",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "2° de distributienetbeheerder bezorgt het tariefvoorstel in één exemplaar met een aangetekende brief aan de Vlaamse Nutsregulator of geeft het af tegen ontvangstbewijs. De distributienetbeheerder bezorgt tegelijk een elektronische versie van het tariefvoorstel dat de Vlaamse Nutsregulator kan bewerken;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-0506af4db383af3b72bca235",
   "versionId": "1540842",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "3° binnen vijftien dagen na de ontvangst van het tariefvoorstel bevestigt de Vlaamse Nutsregulator aan de distributienetbeheerder met een aangetekende brief of door afgifte tegen ontvangstbewijs, alsook per e-mail, dat het dossier volledig is of bezorgt de distributienetbeheerder een lijst van aanvullende inlichtingen of vragen die de distributienetbeheerder moet verstrekken of beantwoorden. Binnen vijftien dagen na ontvangst van de voormelde lijst, verstrekt de distributienetbeheerder de gevraagde aanvullende inlichtingen, antwoorden en, in voorkomend geval, een aangepast tariefvoorstel met een aangetekende brief of door afgifte tegen ontvangstbewijs, en tegelijk op elektronische wijze aan de Vlaamse Nutsregulator. De onder dit punt vermelde procedure tot bekomen van bijkomende inlichtingen kan herhaald worden indien de Vlaamse Nutsregulator dit nuttig acht;"
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-0506af4db383af3b72bca235",
   "versionId": "1540842",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "4° binnen vijftien dagen na ontvangst van het tariefvoorstel, vermeld in punt 2°, of, in voorkomend geval, binnen vijftien dagen na ontvangst van de laatste antwoorden en de laatste aanvullende inlichtingen en, in voorkomend geval, een aangepast tariefvoorstel, van de distributienetbeheerder, vermeld in punt 3°, brengt de Vlaamse Nutsregulator de distributienetbeheerder met een aangetekende brief of door afgifte tegen ontvangstbewijs, en tegelijk op elektronische wijze op de hoogte van zijn ontwerp van beslissing over het tariefvoorstel in kwestie. Ingeval de Vlaamse Nutsregulator in zijn ontwerp beslist tot weigering van het tariefvoorstel geeft de Vlaamse Nutsregulator op gemotiveerde wijze aan welke punten de distributienetbeheerder moet aanpassen overeenkomstig de tariefmethodologie om een beslissing tot goedkeuring van de Vlaamse Nutsregulator te verkrijgen;"
  },
  {
   "id": "e6",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-0506af4db383af3b72bca235",
   "versionId": "1540842",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "5° als de Vlaamse Nutsregulator een ontwerp van beslissing tot weigering van het tariefvoorstel aan de distributienetbeheerder bezorgt, kan de distributienetbeheerder binnen vijftien dagen na ontvangst van dat ontwerp van beslissing zijn bezwaren daarover meedelen aan de Vlaamse Nutsregulator. Die bezwaren worden afgegeven tegen ontvangstbewijs of met een aangetekende brief verzonden aan de Vlaamse Nutsregulator, en tegelijk op elektronische wijze. De distributienetbeheerder kan binnen vijftien dagen na ontvangst van het ontwerp van beslissing tot weigering van het tariefvoorstel, zijn aangepaste tariefvoorstel in één exemplaar met een aangetekende brief of door afgifte met ontvangstbewijs aan de Vlaamse Nutsregulator bezorgen. De distributienetbeheerder bezorgt tegelijk een elektronische kopie aan de Vlaamse Nutsregulator. Binnen vijftien dagen nadat de Vlaamse Nutsregulator het ontwerp van de beslissing over het tariefvoorstel of, in voorkomend geval, binnen vijftien dagen na ontvangst van de bezwaren en in voorkomend geval het aangepaste tariefvoorstel, heeft verzonden, brengt de Vlaamse Nutsregulator de distributienetbeheerder met een aangetekende brief of door afgifte tegen ontvangstbewijs, alsook elektronisch, op de hoogte van zijn beslissing tot goedkeuring of weigering van het in voorkomend geval aangepaste tariefvoorstel;"
  },
  {
   "id": "e7",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-0506af4db383af3b72bca235",
   "versionId": "1540842",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "6° als de distributienetbeheerder zijn verplichtingen niet nakomt binnen de termijnen, vermeld in de punten 1° tot 5°, of als de Vlaamse Nutsregulator een beslissing heeft genomen tot weigering van het tariefvoorstel of tot weigering van het aangepaste tariefvoorstel, zijn voorlopige tarieven die de Vlaamse Nutsregulator oplegt, van kracht, tot de distributienetbeheerder zijn verplichtingen, vermeld in de punten 1° tot 5°, alsnog is nagekomen, tot alle rechtsmiddelen van de distributienetbeheerder of van de Vlaamse Nutsregulator zijn uitgeput, of tot over de twistpunten tussen de Vlaamse Nutsregulator en de distributienetbeheerder een akkoord wordt bereikt. De Vlaamse Nutsregulator is bevoegd om te besluiten tot passende compenserende maatregelen als de definitieve tarieven afwijken van de voorlopige tarieven."
  }
 ],
 "actor": {
  "text": "Distribution network operator and Flemish Utilities Regulator.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 4.1.33(3) establishes a negotiated procedure and a fallback in the absence of agreement. The fallback includes thirty-day submission on the regulator's proposal, fifteen-day information/completeness and response stages, draft decision, objections or adjusted proposal after draft refusal, and final decision. Provisional tariffs apply for specified noncompliance or refusal.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5",
   "e6",
   "e7"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026. Verify authentic current version and date conditions.",
  "The 15-day stages have distinct triggers and information requests may repeat; do not model a fixed overall deadline. Compensatory measures may apply. This is not a consumer or construction permit procedure.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-fc5712f058a013e3bd118ede (context)

```text
§ 2. De Vlaamse Nutsregulator onderzoekt het tariefvoorstel, beslist over de goedkeuring ervan en deelt zijn gemotiveerde beslissing mee aan de distributienetbeheerder met inachtneming van de indienings- en goedkeuringsprocedure voor de tariefvoorstellen.
```

### flemish-energy-decree-2009 p-0506af4db383af3b72bca235 (cited)

```text
§ 3. De Vlaamse Nutsregulator stelt de indienings- en goedkeuringsprocedure voor de tariefvoorstellen op met akkoord van en in samenspraak met de distributienetbeheerders. Bij gebrek aan een akkoord is de procedure als volgt:
1° de distributienetbeheerder dient binnen dertig dagen op voorstel van de Vlaamse Nutsregulator zijn tariefvoorstel in voor het volgende jaar in de vorm van het rapporteringsmodel dat de Vlaamse Nutsregulator vaststelt overeenkomstig artikel 4.1.32, § 1, 1° ;
2° de distributienetbeheerder bezorgt het tariefvoorstel in één exemplaar met een aangetekende brief aan de Vlaamse Nutsregulator of geeft het af tegen ontvangstbewijs. De distributienetbeheerder bezorgt tegelijk een elektronische versie van het tariefvoorstel dat de Vlaamse Nutsregulator kan bewerken;
3° binnen vijftien dagen na de ontvangst van het tariefvoorstel bevestigt de Vlaamse Nutsregulator aan de distributienetbeheerder met een aangetekende brief of door afgifte tegen ontvangstbewijs, alsook per e-mail, dat het dossier volledig is of bezorgt de distributienetbeheerder een lijst van aanvullende inlichtingen of vragen die de distributienetbeheerder moet verstrekken of beantwoorden. Binnen vijftien dagen na ontvangst van de voormelde lijst, verstrekt de distributienetbeheerder de gevraagde aanvullende inlichtingen, antwoorden en, in voorkomend geval, een aangepast tariefvoorstel met een aangetekende brief of door afgifte tegen ontvangstbewijs, en tegelijk op elektronische wijze aan de Vlaamse Nutsregulator. De onder dit punt vermelde procedure tot bekomen van bijkomende inlichtingen kan herhaald worden indien de Vlaamse Nutsregulator dit nuttig acht;
4° binnen vijftien dagen na ontvangst van het tariefvoorstel, vermeld in punt 2°, of, in voorkomend geval, binnen vijftien dagen na ontvangst van de laatste antwoorden en de laatste aanvullende inlichtingen en, in voorkomend geval, een aangepast tariefvoorstel, van de distributienetbeheerder, vermeld in punt 3°, brengt de Vlaamse Nutsregulator de distributienetbeheerder met een aangetekende brief of door afgifte tegen ontvangstbewijs, en tegelijk op elektronische wijze op de hoogte van zijn ontwerp van beslissing over het tariefvoorstel in kwestie. Ingeval de Vlaamse Nutsregulator in zijn ontwerp beslist tot weigering van het tariefvoorstel geeft de Vlaamse Nutsregulator op gemotiveerde wijze aan welke punten de distributienetbeheerder moet aanpassen overeenkomstig de tariefmethodologie om een beslissing tot goedkeuring van de Vlaamse Nutsregulator te verkrijgen;
5° als de Vlaamse Nutsregulator een ontwerp van beslissing tot weigering van het tariefvoorstel aan de distributienetbeheerder bezorgt, kan de distributienetbeheerder binnen vijftien dagen na ontvangst van dat ontwerp van beslissing zijn bezwaren daarover meedelen aan de Vlaamse Nutsregulator. Die bezwaren worden afgegeven tegen ontvangstbewijs of met een aangetekende brief verzonden aan de Vlaamse Nutsregulator, en tegelijk op elektronische wijze. De distributienetbeheerder kan binnen vijftien dagen na ontvangst van het ontwerp van beslissing tot weigering van het tariefvoorstel, zijn aangepaste tariefvoorstel in één exemplaar met een aangetekende brief of door afgifte met ontvangstbewijs aan de Vlaamse Nutsregulator bezorgen. De distributienetbeheerder bezorgt tegelijk een elektronische kopie aan de Vlaamse Nutsregulator. Binnen vijftien dagen nadat de Vlaamse Nutsregulator het ontwerp van de beslissing over het tariefvoorstel of, in voorkomend geval, binnen vijftien dagen na ontvangst van de bezwaren en in voorkomend geval het aangepaste tariefvoorstel, heeft verzonden, brengt de Vlaamse Nutsregulator de distributienetbeheerder met een aangetekende brief of door afgifte tegen ontvangstbewijs, alsook elektronisch, op de hoogte van zijn beslissing tot goedkeuring of weigering van het in voorkomend geval aangepaste tariefvoorstel;
6° als de distributienetbeheerder zijn verplichtingen niet nakomt binnen de termijnen, vermeld in de punten 1° tot 5°, of als de Vlaamse Nutsregulator een beslissing heeft genomen tot weigering van het tariefvoorstel of tot weigering van het aangepaste tariefvoorstel, zijn voorlopige tarieven die de Vlaamse Nutsregulator oplegt, van kracht, tot de distributienetbeheerder zijn verplichtingen, vermeld in de punten 1° tot 5°, alsnog is nagekomen, tot alle rechtsmiddelen van de distributienetbeheerder of van de Vlaamse Nutsregulator zijn uitgeput, of tot over de twistpunten tussen de Vlaamse Nutsregulator en de distributienetbeheerder een akkoord wordt bereikt. De Vlaamse Nutsregulator is bevoegd om te besluiten tot passende compenserende maatregelen als de definitieve tarieven afwijken van de voorlopige tarieven.
```

### flemish-energy-decree-2009 p-1fc515686d71589290e77db1 (context)

```text
§ 4. Onverminderd de mogelijkheid van de Vlaamse Nutsregulator om de tarieven gedurende de reguleringsperiode te allen tijde en in afwijking van de termijnen uit de procedure, vermeld in paragraaf 3, op eigen initiatief te wijzigen, kan een distributienetbeheerder, voor zover dat strikt noodzakelijk wordt geacht, binnen de reguleringsperiode een gemotiveerde vraag tot herziening van zijn tarieven ter goedkeuring voorleggen aan de Vlaamse Nutsregulator. Het gemotiveerd verzoek tot herziening van de tarieven houdt rekening met de tariefmethodologie, zonder de integriteit van de bestaande tariefstructuur te wijzigen. Het gemotiveerd verzoek tot herziening van de tarieven wordt door de distributienetbeheerder ingediend en door de Vlaamse Nutsregulator behandeld overeenkomstig de geldende procedure, vermeld in paragraaf 3.
```

## lk-b1ba6d21-3858-4423-a87f-ff6061994dda

- inputSha256: `2f71663f3ebcfd7c2b9096750f021218826bd39f606dd0caf3c1c9e61a5991bc`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-b1ba6d21-3858-4423-a87f-ff6061994dda",
 "kind": "threshold",
 "title": "Flemish certificate quota review triggers",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-1b9bf07febef307ac233e18d",
   "versionId": "1540849",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "§ 4. Het VEKA legt hoogstens eenmaal per twaalf maanden een evaluatie van de quota- en productiedoelstellingen, vermeld in § 2, voor aan de Vlaamse Regering indien :"
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-1b9bf07febef307ac233e18d",
   "versionId": "1540849",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "1° het aantal beschikbare certificaten minder dan 105 % of meer dan 125 % bedraagt van het aantal voor te leggen certificaten;"
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-1b9bf07febef307ac233e18d",
   "versionId": "1540849",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "2° de verhouding tussen het aantal toegekende voor de certificatenverplichting aanvaardbare certificaten en de totale bruto geproduceerde groene stroom meer dan 5 % afwijkt van de verhouding bij de vorige evaluatie;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-1b9bf07febef307ac233e18d",
   "versionId": "1540849",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "3° de werkelijke productie per hernieuwbare energiebron meer dan 10 % afwijkt van de subdoelstellingen per hernieuwbare energiebron, vermeld in § 2. In dat geval wordt tevens geëvalueerd welke de oorzaken zijn van die afwijkingen en worden remediërende maatregelen of bijsturing van de subdoelstellingen voorgesteld."
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-1b9bf07febef307ac233e18d",
   "versionId": "1540849",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "De resultaten van de evaluatie worden door het VEKA publiek gemaakt."
  },
  {
   "id": "e6",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-be19ed68e151595c3c2366ea",
   "versionId": "1540850",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "§ 3. Het VEKA legt hoogstens eenmaal per twaalf maanden een evaluatie van de quotadoelstellingen, vermeld in § 2, voor aan de Vlaamse Regering indien :"
  },
  {
   "id": "e7",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-be19ed68e151595c3c2366ea",
   "versionId": "1540850",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "1° het aantal beschikbare certificaten minder dan 105 % of meer dan 125 % bedraagt van het aantal voor te leggen certificaten;"
  },
  {
   "id": "e8",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-be19ed68e151595c3c2366ea",
   "versionId": "1540850",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "2° de verhouding tussen het aantal toegekende voor de certificatenverplichting aanvaardbare certificaten en de gerealiseerde warmte-krachtbesparing meer dan 5 % afwijkt van de verhouding bij de vorige evaluatie."
  },
  {
   "id": "e9",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-be19ed68e151595c3c2366ea",
   "versionId": "1540850",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "De resultaten van de evaluatie worden door het VEKA publiek gemaakt."
  },
  {
   "id": "e10",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-be19ed68e151595c3c2366ea",
   "versionId": "1540850",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "De Vlaamse Regering kan onder meer op basis van die evaluatie de quotadoelstelling zoals vermeld in dit artikel aanpassen."
  }
 ],
 "actor": {
  "text": "VEKA and Flemish Government.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Articles 7.1.10(4) and 7.1.11(3) provide evaluation at most once per twelve months if available certificates are below 105% or above 125% of required certificates, or if the relevant certificate-to-production or savings ratio deviates by more than 5% from the previous evaluation. The green electricity regime also evaluates actual renewable-source production deviations above 10% from subtargets. VEKA publishes results.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5",
   "e6",
   "e7",
   "e8",
   "e9",
   "e10"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026. Verify authentic current version and date conditions.",
  "Evaluation triggers are not automatic quota changes or company obligations. Read separate government adjustment and proposal clauses and current decisions.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-883643dd6a8a7fb2e7bd4929 (context)

```text
§ 3. In afwijking van paragraaf 2 wordt Ev vanaf 31 maart 2017 verminderd met de volgende hoeveelheden:
1° voor de afname tussen 1000 MWh en 20.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 47% van die afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was. Die vermindering geldt alleen voor bedrijfsvestigingen waarvan de hoofdactiviteit behoort tot NACE-BEL 2025 RSZ-code 05 tot en met 33 (industrie en winning van delfstoffen), RSZ-code 46391, RSZ-code 52100 of RSZ-code 52241 en geldt enkel voor bedrijfsvestigingen waarvan hogervermelde RSZ-codes op 31 december van het afnamejaar door de toegangshouder in het toegangsregister zijn geregistreerd. Hiertoe dient de afnemer de betreffende RSZ-code mee te delen aan zijn toegangshouder;
2° voor de afname tussen 20.000 MWh en 100.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 80% van die afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;
3° voor de afname tussen 100.000 MWh en 250.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 80% van die afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;
4° voor de afname boven 250.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 98% van die afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;
5° de hoeveelheid elektriciteit waarvoor grote verbruikers of gegroepeerde verbruikers met een totaal verbruik van meer dan 5 GWh in naam van de certificaatplichtige groenestroomcertificaten hebben ingediend.
De modaliteiten en de te volgen procedure voor de indiening van de groenestroomcertificaten door grote verbruikers of gegroepeerde verbruikers zullen worden bepaald door de Vlaamse Regering.
Het geheel van afnamepunten van afnemers op een op 1 juli 2011 bestaand net dat voldoet aan de criteria van artikel 1.1.3, 56°/2, wordt als één afnamepunt beschouwd.
Het geheel van afnamepunten van afnemers van een na 1 juli 2011 aangelegd net dat voldoet aan de criteria van artikel 1.1.3, 56°/2, wordt als één afnamepunt beschouwd, voor zover het gesloten distributienet is aangesloten op het transmissienet of het plaatselijk vervoersnet van elektriciteit.
In afwijking van het derde en vierde lid wordt het geheel van afnemers die instaan voor het verzorgen van openbaar vervoer niet als één afnamepunt beschouwd.
§ 3/1. In afwijking van paragraaf 2 wordt voor de afnamepunten van stationaire elektriciteitsopslagfaciliteiten die rechtstreeks op het elektriciteitsdistributienet, het plaatselijk vervoernet van elektriciteit of het transmissienet zijn aangesloten en voor zover deze elektriciteitsopslagfaciliteit als enige aangesloten is op dit toegangspunt, de factor Ev, vermeld in paragraaf 2, verminderd met 100% van de hoeveelheid elektriciteit die in n-1 werd afgenomen op het afnamepunt van de betrokken elektriciteitsopslagfaciliteiten en die via het toegangspunt van de betrokken elektriciteitsopslagfaciliteiten gedurende de periode in het jaar n-1 waarvan de certificaatplichtige, vermeld in paragraaf 1, toegangshouder was, terug werd geïnjecteerd in het net.
```

### flemish-energy-decree-2009 p-1b9bf07febef307ac233e18d (cited)

```text
§ 4. Het VEKA legt hoogstens eenmaal per twaalf maanden een evaluatie van de quota- en productiedoelstellingen, vermeld in § 2, voor aan de Vlaamse Regering indien :
1° het aantal beschikbare certificaten minder dan 105 % of meer dan 125 % bedraagt van het aantal voor te leggen certificaten;
2° de verhouding tussen het aantal toegekende voor de certificatenverplichting aanvaardbare certificaten en de totale bruto geproduceerde groene stroom meer dan 5 % afwijkt van de verhouding bij de vorige evaluatie;
3° de werkelijke productie per hernieuwbare energiebron meer dan 10 % afwijkt van de subdoelstellingen per hernieuwbare energiebron, vermeld in § 2. In dat geval wordt tevens geëvalueerd welke de oorzaken zijn van die afwijkingen en worden remediërende maatregelen of bijsturing van de subdoelstellingen voorgesteld.
De resultaten van de evaluatie worden door het VEKA publiek gemaakt.
Indien uit deze evaluatie blijkt dat een verwachte daling van het bruto binnenlands elektriciteitsverbruik groter zal zijn dan de verplichte stijging van de doelstelling, vermeld in § 2, doet de Vlaamse Regering een voorstel om de doelstellingen, vermeld in § 2 te verhogen.
Indien Europese verplichtingen aanleiding geven tot een met de in § 2 vermelde doelstellingen niet haalbaar aandeel groene stroom, doet de Vlaamse Regering een voorstel om de doelstellingen, vermeld in § 2, te verhogen.
Indien de Vlaamse Regering certificaten aanvaardt voor groene stroom die niet is geproduceerd in het Vlaamse Gewest, doet de Vlaamse Regering een voorstel om de doelstellingen, vermeld in § 2, te verhogen.
```

### flemish-energy-decree-2009 p-e21e2ce9d5e5c222a032ef91 (context)

```text
§ 1. Iedere persoon die in het jaar n-1 geregistreerd stond als toegangshouder in het toegangsregister van een elektriciteitsdistributienetbeheerder, een beheerder van een gesloten distributienet, de beheerder van het plaatselijk vervoernet van elektriciteit of transmissienetbeheerder, op een afnamepunt in het Vlaamse Gewest, en geen netbeheerder is, is verplicht jaarlijks, uiterlijk op 31 oktober van het jaar n, bij de Vlaamse Nutsregulator het aantal warmtekrachtcertificaten in te dienen dat bepaald wordt met toepassing van § 2.
```

### flemish-energy-decree-2009 p-4203c9bf685781684bb463ff (context)

```text
§ 2/1. In afwijking van paragraaf 2 wordt Ev vanaf 31 maart 2017 verminderd met de volgende hoeveelheden:
1° voor de afname tussen 1000 MWh en 5000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 47% van deze afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was. De vermindering geldt enkel voor bedrijfsvestigingen waarvan de hoofdactiviteit behoort tot NACE-BEL 2025 RSZ-code 05 tot en met 33 (industrie en winning van delfstoffen), RSZ-code 46391 of RSZ-code 52100 of code 52241;
2° voor de afname tussen 5000 MWh en 20.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 47% van deze afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was. De vermindering geldt enkel voor bedrijfsvestigingen waarvan de hoofdactiviteit behoort tot NACE-BEL 2025 RSZ-code 05 tot en met 33 (industrie en winning van delfstoffen), RSZ-code 46391 of RSZ-code 52100 of RSZ-code 52241;
3° voor de afname tussen 20.000 MWh en 100.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 50% van deze afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;
4° voor de afname tussen 100.000 MWh en 250.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 80% van deze afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;
5° voor de afname boven 250.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 85% van deze afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was.
Het geheel van afnamepunten van afnemers op een op 1 juli 2011 bestaand net dat voldoet aan de criteria van artikel 1.1.3, 56° /2, wordt als één afnamepunt beschouwd.
Het geheel van afnamepunten van afnemers van een na 1 juli 2011 aangelegd net dat voldoet aan de criteria van artikel 1.1.3, 56° /2, wordt als één afnamepunt beschouwd, voor zover het gesloten distributienet is aangesloten op het transmissienet of het plaatselijke vervoersnet van elektriciteit.
De vermindering zoals bepaald in punt 1° en 2° van het eerste lid geldt enkel voor bedrijfsvestigingen waarvan de hogervermelde RSZ-codes op 31 december van het afnamejaar door de toegangshouder in het toegangsregister zijn opgenomen. Hiertoe dient de afnemer de betreffende RSZ-code mee te delen aan zijn toegangshouder.
§ 2/2. In afwijking van paragraaf 2 wordt voor de afnamepunten van stationaire elektriciteitsopslagfaciliteiten die rechtstreeks aan het elektriciteitsdistributienet, het plaatselijk vervoernet van elektriciteit of het transmissienet zijn aangesloten en voor zover deze elektriciteitsopslagfaciliteit als enige aangesloten is op dit toegangspunt, de factor Ev, vermeld in paragraaf 2, verminderd met 100% van de hoeveelheid elektriciteit die in n-1 werd afgenomen op het afnamepunt van de betrokken elektriciteitsopslagfaciliteiten en die via het toegangspunt van de betrokken elektriciteitsopslagfaciliteiten gedurende de periode in het jaar n-1 waarvan de certificaatplichtige, vermeld in paragraaf 1, toegangshouder was, terug werd geïnjecteerd in het net.
```

### flemish-energy-decree-2009 p-be19ed68e151595c3c2366ea (cited)

```text
§ 3. Het VEKA legt hoogstens eenmaal per twaalf maanden een evaluatie van de quotadoelstellingen, vermeld in § 2, voor aan de Vlaamse Regering indien :
1° het aantal beschikbare certificaten minder dan 105 % of meer dan 125 % bedraagt van het aantal voor te leggen certificaten;
2° de verhouding tussen het aantal toegekende voor de certificatenverplichting aanvaardbare certificaten en de gerealiseerde warmte-krachtbesparing meer dan 5 % afwijkt van de verhouding bij de vorige evaluatie.
De resultaten van de evaluatie worden door het VEKA publiek gemaakt.
De Vlaamse Regering kan onder meer op basis van die evaluatie de quotadoelstelling zoals vermeld in dit artikel aanpassen.
```

### flemish-energy-decree-2009 p-364c92f3c44f7c626007c6da (context)

```text
§ 1. De Vlaamse Regering bepaalt onder welke voorwaarden de Vlaamse Nutsregulator een garantie van oorsprong toekent aan de eigenaar van een productie-installatie die in het Vlaamse Gewest ligt, of aan de natuurlijke persoon of rechtspersoon die de eigenaar daarvoor heeft aangewezen, voor:
1° elke MWh elektriciteit die in de installatie wordt opgewekt uit hernieuwbare energiebronnen of kwalitatieve warmte-krachtkoppeling;
2° elke MWh gas die in de installatie wordt opgewekt uit hernieuwbare energiebronnen;
3° elke MWh warmte of koude die in de installatie wordt opgewekt uit hernieuwbare energiebronnen.
De Vlaamse Regering kan beslissen om ook garanties van oorsprong toe te laten kennen voor elektriciteit, gas, warmte of koude die is opgewekt uit andere energiebronnen, en voor vloeibare of vaste brandstoffen.
De Vlaamse Nutsregulator kent die garanties van oorsprong toe op basis van de productiewaarden en gegevens die met dat doel worden bezorgd door de instantie die de Vlaamse Regering daarvoor heeft aangewezen.
```

## lk-b2e1f7af-e92b-4290-9cac-ddca7e07993f

- inputSha256: `1a844401deabc136d69dd980fb6b22deceb37fcd720f86bdc1d4d73fa13989d9`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-b2e1f7af-e92b-4290-9cac-ddca7e07993f",
 "kind": "obligation",
 "title": "Flemish private distribution network public-domain crossing consent",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-73c4159b553688da0b29791b",
   "versionId": "1540846",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Een privédistributienet kan een openbare weg, waterloop, treinspoor of ander openbaar domein alleen kruisen als hiertoe toestemming van de distributienetbeheerder verkregen is."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-73c4159b553688da0b29791b",
   "versionId": "1540846",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "De netbeheerder beslist over de toestemming binnen een termijn van zestig dagen na ontvangst van de aanvraag."
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-73c4159b553688da0b29791b",
   "versionId": "1540846",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "dan deelt de netbeheerder aan de aanvrager mee dat de termijn van zestig dagen verlengd wordt tot een termijn van negentig dagen. De verlengingsbeslissing vermeldt de reden of de redenen voor het uitstel."
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-73c4159b553688da0b29791b",
   "versionId": "1540846",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "zijn de procedure en de voorwaarden, vermeld in artikel 4.1.27 en artikel 4.1.28, van overeenkomstige toepassing."
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-73c4159b553688da0b29791b",
   "versionId": "1540846",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "De procedure kan door de beheerder van het privédistributienet pas worden aangevat als de toelating van de distributienetbeheerder, vermeld in het tweede lid, verworven is."
  }
 ],
 "actor": {
  "text": "Proposed private distribution network operator and distribution network operator.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 4.7.1(2) permits crossings of public roads, waterways, railway tracks or other public domain only with distribution network operator consent. Decision is due within sixty days of receipt, with reasoned extension to ninety days in the specified circumstances. Public-domain or municipal-road crossing procedures under articles 4.1.27 and 4.1.28 follow only after that consent.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "Decision within sixty days of receipt; specified reasoned extension to ninety days.",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026, as indexed. Verify authentic, current version and special implementing provisions.",
  "Network operator permission is not itself a road-opening, environmental or other public-domain permit. Verify referenced procedures and applicable network classification.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-676f6c7ad2801aa2cc389340 (context)

```text
§ 1. De aanleg en het beheer van een privédistributienet is principieel verboden.
```

### flemish-energy-decree-2009 p-73c4159b553688da0b29791b (cited)

```text
§ 2. In afwijking van paragraaf 1 is de aanleg en het beheer van volgende privédistributienetten toegelaten :
1° privédistributienetten waarbij de distributie van elektriciteit of aardgas een inherent en ondergeschikt karakter heeft ten opzichte van het geheel van diensten die door de beheerder van het privédistributienet aan de achterliggende afnemer worden geleverd, zoals bij garageverhuur, bij verhuur van een studentenkamer, een verblijfplaats in een recreatie- of vakantiepark, een kamer in een rusthuis, de terbeschikkingstelling van een standplaats bij markten, evenementen en kermissen;
2° laadpunten voor voertuigen.
Een privédistributienet kan een openbare weg, waterloop, treinspoor of ander openbaar domein alleen kruisen als hiertoe toestemming van de distributienetbeheerder verkregen is. De netbeheerder beslist over de toestemming binnen een termijn van zestig dagen na ontvangst van de aanvraag. Als de netbeheerder oordeelt dat de toetsing van de aanvraag aan de voorwaarden uit dit hoofdstuk moeilijk tijdig uit te voeren is, dan deelt de netbeheerder aan de aanvrager mee dat de termijn van zestig dagen verlengd wordt tot een termijn van negentig dagen. De verlengingsbeslissing vermeldt de reden of de redenen voor het uitstel.
Als door de aanleg van een privédistributienet het openbaar domein of een gemeenteweg moet worden doorkruist, zijn de procedure en de voorwaarden, vermeld in artikel 4.1.27 en artikel 4.1.28, van overeenkomstige toepassing. De procedure kan door de beheerder van het privédistributienet pas worden aangevat als de toelating van de distributienetbeheerder, vermeld in het tweede lid, verworven is.
```

### flemish-energy-decree-2009 p-e3eaad15925407f74be605a1 (context)

```text
De door de Vlaamse Nutsregulator toegekende groenestroom-certificaten en warmtekrachtcertificaten worden geregistreerd in een centrale databank. De Vlaamse Regering bepaalt de specificaties die per certificaat in de centrale databank moeten worden vermeld.
Voor de uitvoering van zijn taken heeft het VEKA lees- en schrijfrecht in die centrale databank.
De netbeheerders en de transmissienetbeheerder hebben lees- en schrijfrecht in die centrale databank, wat betreft de uitvoering van de taken die hen door of krachtens artikel 7.1.3 zijn opgedragen.
Jaarlijks wordt door de Vlaamse Nutsregulator uiterlijk op 31 januari het aantal groenestroomcertificaten en warmte-krachtcertificaten dat gedurende het vorige kalenderjaar aan rechtspersonen is toegekend, actief openbaar gemaakt. De voormelde openbaar- making bevat al de volgende elementen per rechtspersoon:
1° het ondernemingsnummer, vermeld in artikel III.17 van het Wetboek van economisch recht, van de certificaatgerechtigde en ook de naam, het postnummer, de gemeente en het land die aan dat ondernemingsnummer of vergelijk- baar identificatienummer gekoppeld zijn;
2° het adres van de productie-installatie waar de certificaten terechtkomen, op basis van het postnummer van het vestigingsnummer of de andere lokalisatieparameter in het dossierbehandelingssysteem;
3° per productie-installatie en per ondernemingsnummer: het vermogen en de datum van indienstname, de technologie, het aantal groenestroomcertificaten en warmte-krachtcertificaten dat per jaar gedurende de vorige tien jaar is toe- gekend, en de minimumsteunwaarde ervan, vermeld in artikel 7.1.6 en 7.1.7 van dit decreet.
De Vlaamse Nutsregulator kan voor de unieke identificatie van de gebruikers van de databank het ondernemingsnummer, het rijksregisternummer of het vreemdelingennummer opvragen en gebruiken.
De databank dient voor het verwerken en opvolgen van de aanvraag, de behandeling, de toekenning, de verhandeling, de vernietiging en de inlevering van groenestroomcertificaten en warmte-krachtcertificaten, alsook voor de handhaving van de certificatenverplichtingen, de verkoop van elektriciteit als groene stroom, en voor controle en transparantie van de certificatenmarkt, en de rapportering en controle van andere verplichtingen die door of krachtens titel V en VII van dit decreet worden ingesteld.
De Vlaamse Nutsregulator is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De persoonsgegevens die in het kader van het toekennen van groenestroomcertificaten of warmte-krachtcertificaten worden verwerkt, worden bewaard tot één jaar na het verstrijken van de periode waarin de groenestroomcertificaten of warmte-krachtcertificaten geldig zijn als bedoeld in artikel 7.1.5.
```

## lk-bd494c1e-1e1e-4458-b88c-5827fbcb9bee

- inputSha256: `ff1fd453365f87daa9c5333f2c09de3df6f56639337befe674df9d1cd9df5de6`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-bd494c1e-1e1e-4458-b88c-5827fbcb9bee",
 "kind": "financial",
 "title": "Flemish cogeneration quota consumption reductions",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-4203c9bf685781684bb463ff",
   "versionId": "1540850",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "§ 2/1. In afwijking van paragraaf 2 wordt Ev vanaf 31 maart 2017 verminderd met de volgende hoeveelheden:"
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-4203c9bf685781684bb463ff",
   "versionId": "1540850",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "1° voor de afname tussen 1000 MWh en 5000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 47% van deze afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was. De vermindering geldt enkel voor bedrijfsvestigingen waarvan de hoofdactiviteit behoort tot NACE-BEL 2025 RSZ-code 05 tot en met 33 (industrie en winning van delfstoffen), RSZ-code 46391 of RSZ-code 52100 of code 52241;"
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-4203c9bf685781684bb463ff",
   "versionId": "1540850",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "2° voor de afname tussen 5000 MWh en 20.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 47% van deze afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was. De vermindering geldt enkel voor bedrijfsvestigingen waarvan de hoofdactiviteit behoort tot NACE-BEL 2025 RSZ-code 05 tot en met 33 (industrie en winning van delfstoffen), RSZ-code 46391 of RSZ-code 52100 of RSZ-code 52241;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-4203c9bf685781684bb463ff",
   "versionId": "1540850",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "3° voor de afname tussen 20.000 MWh en 100.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 50% van deze afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;"
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-4203c9bf685781684bb463ff",
   "versionId": "1540850",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "4° voor de afname tussen 100.000 MWh en 250.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 80% van deze afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;"
  },
  {
   "id": "e6",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-4203c9bf685781684bb463ff",
   "versionId": "1540850",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "5° voor de afname boven 250.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 85% van deze afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was."
  },
  {
   "id": "e7",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-4203c9bf685781684bb463ff",
   "versionId": "1540850",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "Het geheel van afnamepunten van afnemers op een op 1 juli 2011 bestaand net dat voldoet aan de criteria van artikel 1.1.3, 56° /2, wordt als één afnamepunt beschouwd."
  },
  {
   "id": "e8",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-4203c9bf685781684bb463ff",
   "versionId": "1540850",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "Het geheel van afnamepunten van afnemers van een na 1 juli 2011 aangelegd net dat voldoet aan de criteria van artikel 1.1.3, 56° /2, wordt als één afnamepunt beschouwd, voor zover het gesloten distributienet is aangesloten op het transmissienet of het plaatselijke vervoersnet van elektriciteit."
  },
  {
   "id": "e9",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-4203c9bf685781684bb463ff",
   "versionId": "1540850",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "De vermindering zoals bepaald in punt 1° en 2° van het eerste lid geldt enkel voor bedrijfsvestigingen waarvan de hogervermelde RSZ-codes op 31 december van het afnamejaar door de toegangshouder in het toegangsregister zijn opgenomen. Hiertoe dient de afnemer de betreffende RSZ-code mee te delen aan zijn toegangshouder."
  }
 ],
 "actor": {
  "text": "Certificate-liable access holder calculating Ev for eligible offtake points.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 7.1.11(2/1) specifies 47% reductions for each 1,000–5,000 and 5,000–20,000 MWh slice subject to listed NACE-BEL 2025 RSZ main activities and year-end registration, 50% for 20,000–100,000 MWh, 80% for 100,000–250,000 MWh, and 85% above 250,000 MWh.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5",
   "e6",
   "e7",
   "e8",
   "e9"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026. Verify authentic current version and date conditions.",
  "Apply proportional consumption during the relevant registered period and statutory aggregation conditions. No electricity invoice discount or executable calculation follows without checking scope, version and implementation.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-cbfa908e395a77df7fdf3e81 (context)

```text
§ 2. Het aantal warmte-krachtcertificaten dat in een bepaald jaar n moet worden ingediend, wordt vastgesteld met de formule :
Cw = W x Ev, waarbij :
Cw gelijk is aan het aantal in het jaar n in te dienen warmte-krachtcertificaten door een bepaalde toegangshouder; W gelijk is aan :
1° 0,0119 als het jaar n gelijk is aan 2006;
2° 0,0216 als het jaar n gelijk is aan 2007;
3° 0,0296 als het jaar n gelijk is aan 2008;
4° 0,0373 als het jaar n gelijk is aan 2009;
5° 0,0439 als het jaar n gelijk is aan 2010;
6° 0,0490 als het jaar n gelijk is aan 2011;
7° 0,0760 als het jaar n gelijk is aan 2012;
8° 0,086 als het jaar n gelijk is aan 2013;
9° 0,098 als het jaar n gelijk is aan 2014;
10° 0,105 als het jaar n gelijk is aan 2015;
11° 0,112 als het jaar n gelijk is aan 2016;
12° 0,112 als het jaar n gelijk is aan 2017;
13° 0,112 als het jaar n gelijk is aan 2018;
14° 0,112 als het jaar n gelijk is aan 2019 tot en met 2024;
15° 0,14 als het jaar n gelijk is aan 2025 tot en met 2031
Ev gelijk is aan de totale hoeveelheid elektriciteit, uitgedrukt in MWh die in het jaar n-1 afgenomen werd op afnamepunten in het Vlaamse Gewest waarop de betrokken persoon geregistreerd stond als toegangshouder in het toegangsregister van de betrokken elektriciteitsdistributienetbeheerder, beheerder van een gesloten distributienet, beheerder van het plaatselijke vervoernet van elektriciteit of transmissienetbeheerder. Daarbij wordt de afname per afnamepunt beperkt tot de afname tijdens de periode waarin de betrokken persoon geregistreerd stond als toegangshouder.
Wanneer een bandingfactor wordt vastgelegd voor een warmte-krachtinstallatie met een nominaal elektrisch vermogen van meer dan 50 MW, wordt het aantal in te dienen warmte-krachtcertificaten geëvalueerd en eventueel verhoogd door de Vlaamse Regering.
```

### flemish-energy-decree-2009 p-4203c9bf685781684bb463ff (cited)

```text
§ 2/1. In afwijking van paragraaf 2 wordt Ev vanaf 31 maart 2017 verminderd met de volgende hoeveelheden:
1° voor de afname tussen 1000 MWh en 5000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 47% van deze afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was. De vermindering geldt enkel voor bedrijfsvestigingen waarvan de hoofdactiviteit behoort tot NACE-BEL 2025 RSZ-code 05 tot en met 33 (industrie en winning van delfstoffen), RSZ-code 46391 of RSZ-code 52100 of code 52241;
2° voor de afname tussen 5000 MWh en 20.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 47% van deze afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was. De vermindering geldt enkel voor bedrijfsvestigingen waarvan de hoofdactiviteit behoort tot NACE-BEL 2025 RSZ-code 05 tot en met 33 (industrie en winning van delfstoffen), RSZ-code 46391 of RSZ-code 52100 of RSZ-code 52241;
3° voor de afname tussen 20.000 MWh en 100.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 50% van deze afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;
4° voor de afname tussen 100.000 MWh en 250.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 80% van deze afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;
5° voor de afname boven 250.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 85% van deze afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was.
Het geheel van afnamepunten van afnemers op een op 1 juli 2011 bestaand net dat voldoet aan de criteria van artikel 1.1.3, 56° /2, wordt als één afnamepunt beschouwd.
Het geheel van afnamepunten van afnemers van een na 1 juli 2011 aangelegd net dat voldoet aan de criteria van artikel 1.1.3, 56° /2, wordt als één afnamepunt beschouwd, voor zover het gesloten distributienet is aangesloten op het transmissienet of het plaatselijke vervoersnet van elektriciteit.
De vermindering zoals bepaald in punt 1° en 2° van het eerste lid geldt enkel voor bedrijfsvestigingen waarvan de hogervermelde RSZ-codes op 31 december van het afnamejaar door de toegangshouder in het toegangsregister zijn opgenomen. Hiertoe dient de afnemer de betreffende RSZ-code mee te delen aan zijn toegangshouder.
§ 2/2. In afwijking van paragraaf 2 wordt voor de afnamepunten van stationaire elektriciteitsopslagfaciliteiten die rechtstreeks aan het elektriciteitsdistributienet, het plaatselijk vervoernet van elektriciteit of het transmissienet zijn aangesloten en voor zover deze elektriciteitsopslagfaciliteit als enige aangesloten is op dit toegangspunt, de factor Ev, vermeld in paragraaf 2, verminderd met 100% van de hoeveelheid elektriciteit die in n-1 werd afgenomen op het afnamepunt van de betrokken elektriciteitsopslagfaciliteiten en die via het toegangspunt van de betrokken elektriciteitsopslagfaciliteiten gedurende de periode in het jaar n-1 waarvan de certificaatplichtige, vermeld in paragraaf 1, toegangshouder was, terug werd geïnjecteerd in het net.
```

### flemish-energy-decree-2009 p-be19ed68e151595c3c2366ea (context)

```text
§ 3. Het VEKA legt hoogstens eenmaal per twaalf maanden een evaluatie van de quotadoelstellingen, vermeld in § 2, voor aan de Vlaamse Regering indien :
1° het aantal beschikbare certificaten minder dan 105 % of meer dan 125 % bedraagt van het aantal voor te leggen certificaten;
2° de verhouding tussen het aantal toegekende voor de certificatenverplichting aanvaardbare certificaten en de gerealiseerde warmte-krachtbesparing meer dan 5 % afwijkt van de verhouding bij de vorige evaluatie.
De resultaten van de evaluatie worden door het VEKA publiek gemaakt.
De Vlaamse Regering kan onder meer op basis van die evaluatie de quotadoelstelling zoals vermeld in dit artikel aanpassen.
```

## lk-bf7c323d-eec8-49c5-b41d-4c62a506ff6a

- inputSha256: `71c7c52e393a2f293688ec790ba5b401c7ed7e426476e8faa7990c6492d1a904`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-bf7c323d-eec8-49c5-b41d-4c62a506ff6a",
 "kind": "deadline",
 "title": "Flemish green electricity certificate submission deadline",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-b43722a93b1a28ac88a30bc2",
   "versionId": "1540849",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "Iedere persoon die in het jaar n-1 als toegangshouder geregistreerd stond in het toegangsregister van een elektriciteitsdistributienetbeheerder, een beheerder van een gesloten distributienet de beheerder van het plaatselijk vervoernet van elektriciteit of transmissienetbeheerder, op een afnamepunt in het Vlaamse Gewest, en geen netbeheerder is"
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-b43722a93b1a28ac88a30bc2",
   "versionId": "1540849",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "is verplicht jaarlijks uiterlijk op 31 oktober van het jaar n, bij de Vlaamse Nutsregulator het aantal groenestroomcertificaten in te dienen dat bepaald wordt met toepassing van § 2 of § 4 in voorkomend geval."
  }
 ],
 "actor": {
  "text": "Non-network-operator registered as access holder in year n-1 at a Flemish offtake point in one of the specified network registers.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 7.1.10(1) requires annual submission of the applicable number of green electricity certificates to the Flemish Utilities Regulator by 31 October of year n.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "31 October of year n; prior-year access holder status.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026. Verify authentic current version and date conditions.",
  "Indexed version 1540849 ends 31 October 2027; check successor version, calculation, exemptions and any quota changes before use. Ordinary electricity consumption does not establish access-holder status.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-e3eaad15925407f74be605a1 (context)

```text
De door de Vlaamse Nutsregulator toegekende groenestroom-certificaten en warmtekrachtcertificaten worden geregistreerd in een centrale databank. De Vlaamse Regering bepaalt de specificaties die per certificaat in de centrale databank moeten worden vermeld.
Voor de uitvoering van zijn taken heeft het VEKA lees- en schrijfrecht in die centrale databank.
De netbeheerders en de transmissienetbeheerder hebben lees- en schrijfrecht in die centrale databank, wat betreft de uitvoering van de taken die hen door of krachtens artikel 7.1.3 zijn opgedragen.
Jaarlijks wordt door de Vlaamse Nutsregulator uiterlijk op 31 januari het aantal groenestroomcertificaten en warmte-krachtcertificaten dat gedurende het vorige kalenderjaar aan rechtspersonen is toegekend, actief openbaar gemaakt. De voormelde openbaar- making bevat al de volgende elementen per rechtspersoon:
1° het ondernemingsnummer, vermeld in artikel III.17 van het Wetboek van economisch recht, van de certificaatgerechtigde en ook de naam, het postnummer, de gemeente en het land die aan dat ondernemingsnummer of vergelijk- baar identificatienummer gekoppeld zijn;
2° het adres van de productie-installatie waar de certificaten terechtkomen, op basis van het postnummer van het vestigingsnummer of de andere lokalisatieparameter in het dossierbehandelingssysteem;
3° per productie-installatie en per ondernemingsnummer: het vermogen en de datum van indienstname, de technologie, het aantal groenestroomcertificaten en warmte-krachtcertificaten dat per jaar gedurende de vorige tien jaar is toe- gekend, en de minimumsteunwaarde ervan, vermeld in artikel 7.1.6 en 7.1.7 van dit decreet.
De Vlaamse Nutsregulator kan voor de unieke identificatie van de gebruikers van de databank het ondernemingsnummer, het rijksregisternummer of het vreemdelingennummer opvragen en gebruiken.
De databank dient voor het verwerken en opvolgen van de aanvraag, de behandeling, de toekenning, de verhandeling, de vernietiging en de inlevering van groenestroomcertificaten en warmte-krachtcertificaten, alsook voor de handhaving van de certificatenverplichtingen, de verkoop van elektriciteit als groene stroom, en voor controle en transparantie van de certificatenmarkt, en de rapportering en controle van andere verplichtingen die door of krachtens titel V en VII van dit decreet worden ingesteld.
De Vlaamse Nutsregulator is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De persoonsgegevens die in het kader van het toekennen van groenestroomcertificaten of warmte-krachtcertificaten worden verwerkt, worden bewaard tot één jaar na het verstrijken van de periode waarin de groenestroomcertificaten of warmte-krachtcertificaten geldig zijn als bedoeld in artikel 7.1.5.
```

### flemish-energy-decree-2009 p-b43722a93b1a28ac88a30bc2 (cited)

```text
§ 1. Iedere persoon die in het jaar n-1 als toegangshouder geregistreerd stond in het toegangsregister van een elektriciteitsdistributienetbeheerder, een beheerder van een gesloten distributienet de beheerder van het plaatselijk vervoernet van elektriciteit of transmissienetbeheerder, op een afnamepunt in het Vlaamse Gewest, en geen netbeheerder is, is verplicht jaarlijks uiterlijk op 31 oktober van het jaar n, bij de Vlaamse Nutsregulator het aantal groenestroomcertificaten in te dienen dat bepaald wordt met toepassing van § 2 of § 4 in voorkomend geval.
```

### flemish-energy-decree-2009 p-f8822928f778a2f1b90ab6be (context)

```text
§ 2. Het aantal groenestroomcertificaten dat in een bepaald jaar n moet worden ingediend, wordt tot en met 31 maart 2012 vastgesteld met de formule :
C = G x Ev, waarbij :
C gelijk is aan het aantal in het jaar n in te dienen groenestroomcertificaten door een bepaalde toegangshouder;
G gelijk is aan :
1° 0,008 als het jaar n gelijk is aan 2003;
2° 0,012 als het jaar n gelijk is aan 2004;
3° 0,020 als het jaar n gelijk is aan 2005;
4° 0,025 als het jaar n gelijk is aan 2006;
5° 0,030 als het jaar n gelijk is aan 2007;
6° 0,0375 als het jaar n gelijk is aan 2008;
7° 0,0490 als het jaar n gelijk is aan 2009;
8° 0,0525 als het jaar n gelijk is aan 2010;
9° 0,0600 als het jaar n gelijk is aan 2011;
10° 0,0700 als het jaar n gelijk is aan 2012;
Ev gelijk is aan de totale hoeveelheid elektriciteit, uitgedrukt in MWh die in het jaar n-1 afgenomen werd op afnamepunten in het Vlaamse Gewest waarop de betrokken persoon geregistreerd stond als toegangshouder in het toegangsregister van de betrokken elektriciteitsdistributienetbeheerder, beheerder van een gesloten distributienet, beheerder van het plaatselijke vervoernet van elektriciteit of transmissienetbeheerder. Daarbij wordt de afname per afnamepunt beperkt tot de afname tijdens de periode waarin de betrokken persoon geregistreerd stond als toegangshouder.
Het aantal groenestroomcertificaten dat in een bepaald jaar n moet worden ingediend, wordt vanaf 31 maart 2013 vastgesteld met de formule :
C = Gr x Ev, waarbij :
C gelijk is aan het aantal in het jaar in te dienen groenestroomcertificaten door een bepaalde toegangshouder;
Ev gelijk is aan de totale hoeveelheid elektriciteit, uitgedrukt in MWh die in het jaar n-1 afgenomen werd op afnamepunten in het Vlaamse Gewest waarop de betrokken persoon geregistreerd stond als toegangshouder in het toegangsregister van de betrokken elektriciteitsdistributienetbeheerder, beheerder van een gesloten distributienet, beheerder van het plaatselijke vervoernet van elektriciteit of transmissienetbeheerder. Daarbij wordt de afname per afnamepunt beperkt tot de afname tijdens de periode waarin de betrokken persoon geregistreerd stond als toegangshouder;
Gr gelijk is aan :
```

## lk-d3d389f8-8484-45ca-9ce4-664d4dd12314

- inputSha256: `699fd0f0cfd3bf87ee5d1b1b24ce80f522689f700d655063d7ca7a2d2c4c3a35`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-d3d389f8-8484-45ca-9ce4-664d4dd12314",
 "kind": "financial",
 "title": "Flemish green electricity certificate quota formula in version 1540849",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-f8822928f778a2f1b90ab6be",
   "versionId": "1540849",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "Ev gelijk is aan de totale hoeveelheid elektriciteit, uitgedrukt in MWh die in het jaar n-1 afgenomen werd op afnamepunten in het Vlaamse Gewest waarop de betrokken persoon geregistreerd stond als toegangshouder in het toegangsregister van de betrokken elektriciteitsdistributienetbeheerder, beheerder van een gesloten distributienet, beheerder van het plaatselijke vervoernet van elektriciteit of transmissienetbeheerder. Daarbij wordt de afname per afnamepunt beperkt tot de afname tijdens de periode waarin de betrokken persoon geregistreerd stond als toegangshouder."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-f8822928f778a2f1b90ab6be",
   "versionId": "1540849",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "Het aantal groenestroomcertificaten dat in een bepaald jaar n moet worden ingediend, wordt vanaf 31 maart 2013 vastgesteld met de formule :"
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-f8822928f778a2f1b90ab6be",
   "versionId": "1540849",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "C = Gr x Ev, waarbij :"
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-f8822928f778a2f1b90ab6be",
   "versionId": "1540849",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "C gelijk is aan het aantal in het jaar in te dienen groenestroomcertificaten door een bepaalde toegangshouder;"
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-f8822928f778a2f1b90ab6be",
   "versionId": "1540849",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "Ev gelijk is aan de totale hoeveelheid elektriciteit, uitgedrukt in MWh die in het jaar n-1 afgenomen werd op afnamepunten in het Vlaamse Gewest waarop de betrokken persoon geregistreerd stond als toegangshouder in het toegangsregister van de betrokken elektriciteitsdistributienetbeheerder, beheerder van een gesloten distributienet, beheerder van het plaatselijke vervoernet van elektriciteit of transmissienetbeheerder. Daarbij wordt de afname per afnamepunt beperkt tot de afname tijdens de periode waarin de betrokken persoon geregistreerd stond als toegangshouder;"
  },
  {
   "id": "e6",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-d030e7d678baa89435ee3b0e",
   "versionId": "1540849",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "10° 0,11 in 2026;"
  },
  {
   "id": "e7",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-d030e7d678baa89435ee3b0e",
   "versionId": "1540849",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "11° 0,11 in 2027;"
  }
 ],
 "actor": {
  "text": "Statutory certificate-liable access holder.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 7.1.10(2) specifies C = Gr × Ev for the regime from 31 March 2013. Ev is prior-year Flemish electricity offtake in MWh during periods of registered access-holder status. The indexed version lists Gr = 0.11 for 2026 and 2027, subject to statutory adjustments and version validity.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5",
   "e6",
   "e7"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026. Verify authentic current version and date conditions.",
  "Historical pre-2013 G formula is not a current formula. Version metadata ends 31 October 2027; later coefficients do not establish later applicable law. Review reductions, evaluation provisions and rounding.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-b43722a93b1a28ac88a30bc2 (context)

```text
§ 1. Iedere persoon die in het jaar n-1 als toegangshouder geregistreerd stond in het toegangsregister van een elektriciteitsdistributienetbeheerder, een beheerder van een gesloten distributienet de beheerder van het plaatselijk vervoernet van elektriciteit of transmissienetbeheerder, op een afnamepunt in het Vlaamse Gewest, en geen netbeheerder is, is verplicht jaarlijks uiterlijk op 31 oktober van het jaar n, bij de Vlaamse Nutsregulator het aantal groenestroomcertificaten in te dienen dat bepaald wordt met toepassing van § 2 of § 4 in voorkomend geval.
```

### flemish-energy-decree-2009 p-f8822928f778a2f1b90ab6be (cited)

```text
§ 2. Het aantal groenestroomcertificaten dat in een bepaald jaar n moet worden ingediend, wordt tot en met 31 maart 2012 vastgesteld met de formule :
C = G x Ev, waarbij :
C gelijk is aan het aantal in het jaar n in te dienen groenestroomcertificaten door een bepaalde toegangshouder;
G gelijk is aan :
1° 0,008 als het jaar n gelijk is aan 2003;
2° 0,012 als het jaar n gelijk is aan 2004;
3° 0,020 als het jaar n gelijk is aan 2005;
4° 0,025 als het jaar n gelijk is aan 2006;
5° 0,030 als het jaar n gelijk is aan 2007;
6° 0,0375 als het jaar n gelijk is aan 2008;
7° 0,0490 als het jaar n gelijk is aan 2009;
8° 0,0525 als het jaar n gelijk is aan 2010;
9° 0,0600 als het jaar n gelijk is aan 2011;
10° 0,0700 als het jaar n gelijk is aan 2012;
Ev gelijk is aan de totale hoeveelheid elektriciteit, uitgedrukt in MWh die in het jaar n-1 afgenomen werd op afnamepunten in het Vlaamse Gewest waarop de betrokken persoon geregistreerd stond als toegangshouder in het toegangsregister van de betrokken elektriciteitsdistributienetbeheerder, beheerder van een gesloten distributienet, beheerder van het plaatselijke vervoernet van elektriciteit of transmissienetbeheerder. Daarbij wordt de afname per afnamepunt beperkt tot de afname tijdens de periode waarin de betrokken persoon geregistreerd stond als toegangshouder.
Het aantal groenestroomcertificaten dat in een bepaald jaar n moet worden ingediend, wordt vanaf 31 maart 2013 vastgesteld met de formule :
C = Gr x Ev, waarbij :
C gelijk is aan het aantal in het jaar in te dienen groenestroomcertificaten door een bepaalde toegangshouder;
Ev gelijk is aan de totale hoeveelheid elektriciteit, uitgedrukt in MWh die in het jaar n-1 afgenomen werd op afnamepunten in het Vlaamse Gewest waarop de betrokken persoon geregistreerd stond als toegangshouder in het toegangsregister van de betrokken elektriciteitsdistributienetbeheerder, beheerder van een gesloten distributienet, beheerder van het plaatselijke vervoernet van elektriciteit of transmissienetbeheerder. Daarbij wordt de afname per afnamepunt beperkt tot de afname tijdens de periode waarin de betrokken persoon geregistreerd stond als toegangshouder;
Gr gelijk is aan :
```

### flemish-energy-decree-2009 p-d030e7d678baa89435ee3b0e (context)

```text
1° 0,14 in 2013;
2° 0,155 in 2014;
3° 0,168 in 2015;
4° 0,18 in 2016;
5° 0,23 in 2017;
6° 0,205 in 2018;
7° 0,215 in 2019 tot 2023;
8° 0,18 in 2024;
9° 0,11 in 2025;
10° 0,11 in 2026;
11° 0,11 in 2027;
12° 0,11 in 2028;
13° 0,10 in 2029;
14° 0,09 in 2030;
15° 0,08 in 2031 en daarna.
Wanneer een bandingfactor wordt vastgelegd voor een installatie voor de productie van groene stroom met een nominaal elektrisch vermogen van meer dan 20 MW, wordt het aantal in te dienen groenestroomcertificaten geëvalueerd en eventueel verhoogd door de Vlaamse Regering.
De Vlaamse Regering stelt ook voor elk jaar een bruto binnenlandse groenestroomproductie voorop en legt indicatieve subdoelstellingen per hernieuwbare energiebron vast die erop gericht zijn de vooropgestelde bruto binnenlandse groenestroomproductie te bereiken.
```

### flemish-energy-decree-2009 p-883643dd6a8a7fb2e7bd4929 (context)

```text
§ 3. In afwijking van paragraaf 2 wordt Ev vanaf 31 maart 2017 verminderd met de volgende hoeveelheden:
1° voor de afname tussen 1000 MWh en 20.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 47% van die afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was. Die vermindering geldt alleen voor bedrijfsvestigingen waarvan de hoofdactiviteit behoort tot NACE-BEL 2025 RSZ-code 05 tot en met 33 (industrie en winning van delfstoffen), RSZ-code 46391, RSZ-code 52100 of RSZ-code 52241 en geldt enkel voor bedrijfsvestigingen waarvan hogervermelde RSZ-codes op 31 december van het afnamejaar door de toegangshouder in het toegangsregister zijn geregistreerd. Hiertoe dient de afnemer de betreffende RSZ-code mee te delen aan zijn toegangshouder;
2° voor de afname tussen 20.000 MWh en 100.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 80% van die afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;
3° voor de afname tussen 100.000 MWh en 250.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 80% van die afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;
4° voor de afname boven 250.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 98% van die afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;
5° de hoeveelheid elektriciteit waarvoor grote verbruikers of gegroepeerde verbruikers met een totaal verbruik van meer dan 5 GWh in naam van de certificaatplichtige groenestroomcertificaten hebben ingediend.
De modaliteiten en de te volgen procedure voor de indiening van de groenestroomcertificaten door grote verbruikers of gegroepeerde verbruikers zullen worden bepaald door de Vlaamse Regering.
Het geheel van afnamepunten van afnemers op een op 1 juli 2011 bestaand net dat voldoet aan de criteria van artikel 1.1.3, 56°/2, wordt als één afnamepunt beschouwd.
Het geheel van afnamepunten van afnemers van een na 1 juli 2011 aangelegd net dat voldoet aan de criteria van artikel 1.1.3, 56°/2, wordt als één afnamepunt beschouwd, voor zover het gesloten distributienet is aangesloten op het transmissienet of het plaatselijk vervoersnet van elektriciteit.
In afwijking van het derde en vierde lid wordt het geheel van afnemers die instaan voor het verzorgen van openbaar vervoer niet als één afnamepunt beschouwd.
§ 3/1. In afwijking van paragraaf 2 wordt voor de afnamepunten van stationaire elektriciteitsopslagfaciliteiten die rechtstreeks op het elektriciteitsdistributienet, het plaatselijk vervoernet van elektriciteit of het transmissienet zijn aangesloten en voor zover deze elektriciteitsopslagfaciliteit als enige aangesloten is op dit toegangspunt, de factor Ev, vermeld in paragraaf 2, verminderd met 100% van de hoeveelheid elektriciteit die in n-1 werd afgenomen op het afnamepunt van de betrokken elektriciteitsopslagfaciliteiten en die via het toegangspunt van de betrokken elektriciteitsopslagfaciliteiten gedurende de periode in het jaar n-1 waarvan de certificaatplichtige, vermeld in paragraaf 1, toegangshouder was, terug werd geïnjecteerd in het net.
```

## lk-e6ae2795-e83d-4c52-981b-bc5fcad1736b

- inputSha256: `e80feb2569909da7f6fa776d4d43d00c5e8d061740a2e8e10b0ee77aa1f1743e`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-e6ae2795-e83d-4c52-981b-bc5fcad1736b",
 "kind": "exception",
 "title": "Flemish stationary electricity storage quota deductions",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-883643dd6a8a7fb2e7bd4929",
   "versionId": "1540849",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "§ 3/1. In afwijking van paragraaf 2 wordt voor de afnamepunten van stationaire elektriciteitsopslagfaciliteiten die rechtstreeks op het elektriciteitsdistributienet, het plaatselijk vervoernet van elektriciteit of het transmissienet zijn aangesloten en voor zover deze elektriciteitsopslagfaciliteit als enige aangesloten is op dit toegangspunt, de factor Ev, vermeld in paragraaf 2, verminderd met 100% van de hoeveelheid elektriciteit die in n-1 werd afgenomen op het afnamepunt van de betrokken elektriciteitsopslagfaciliteiten en die via het toegangspunt van de betrokken elektriciteitsopslagfaciliteiten gedurende de periode in het jaar n-1 waarvan de certificaatplichtige, vermeld in paragraaf 1, toegangshouder was, terug werd geïnjecteerd in het net."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-4203c9bf685781684bb463ff",
   "versionId": "1540850",
   "versionStart": "2026-03-21",
   "versionEnd": "2027-10-31",
   "quote": "§ 2/2. In afwijking van paragraaf 2 wordt voor de afnamepunten van stationaire elektriciteitsopslagfaciliteiten die rechtstreeks aan het elektriciteitsdistributienet, het plaatselijk vervoernet van elektriciteit of het transmissienet zijn aangesloten en voor zover deze elektriciteitsopslagfaciliteit als enige aangesloten is op dit toegangspunt, de factor Ev, vermeld in paragraaf 2, verminderd met 100% van de hoeveelheid elektriciteit die in n-1 werd afgenomen op het afnamepunt van de betrokken elektriciteitsopslagfaciliteiten en die via het toegangspunt van de betrokken elektriciteitsopslagfaciliteiten gedurende de periode in het jaar n-1 waarvan de certificaatplichtige, vermeld in paragraaf 1, toegangshouder was, terug werd geïnjecteerd in het net."
  }
 ],
 "actor": {
  "text": "Certificate-liable access holder for qualifying stationary electricity storage facilities.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 7.1.10(3/1) and 7.1.11(2/2) reduce Ev by 100% of qualifying prior-year offtake reinjected into the grid through the relevant access point during the registered access-holder period. The facility must be directly connected to a specified network and alone connected at that access point.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026. Verify authentic current version and date conditions.",
  "Not a blanket battery deduction or subsidy. Establish dedicated access point, eligible network, period and metered reinjection; check the two distinct legal versions.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-d030e7d678baa89435ee3b0e (context)

```text
1° 0,14 in 2013;
2° 0,155 in 2014;
3° 0,168 in 2015;
4° 0,18 in 2016;
5° 0,23 in 2017;
6° 0,205 in 2018;
7° 0,215 in 2019 tot 2023;
8° 0,18 in 2024;
9° 0,11 in 2025;
10° 0,11 in 2026;
11° 0,11 in 2027;
12° 0,11 in 2028;
13° 0,10 in 2029;
14° 0,09 in 2030;
15° 0,08 in 2031 en daarna.
Wanneer een bandingfactor wordt vastgelegd voor een installatie voor de productie van groene stroom met een nominaal elektrisch vermogen van meer dan 20 MW, wordt het aantal in te dienen groenestroomcertificaten geëvalueerd en eventueel verhoogd door de Vlaamse Regering.
De Vlaamse Regering stelt ook voor elk jaar een bruto binnenlandse groenestroomproductie voorop en legt indicatieve subdoelstellingen per hernieuwbare energiebron vast die erop gericht zijn de vooropgestelde bruto binnenlandse groenestroomproductie te bereiken.
```

### flemish-energy-decree-2009 p-883643dd6a8a7fb2e7bd4929 (cited)

```text
§ 3. In afwijking van paragraaf 2 wordt Ev vanaf 31 maart 2017 verminderd met de volgende hoeveelheden:
1° voor de afname tussen 1000 MWh en 20.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 47% van die afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was. Die vermindering geldt alleen voor bedrijfsvestigingen waarvan de hoofdactiviteit behoort tot NACE-BEL 2025 RSZ-code 05 tot en met 33 (industrie en winning van delfstoffen), RSZ-code 46391, RSZ-code 52100 of RSZ-code 52241 en geldt enkel voor bedrijfsvestigingen waarvan hogervermelde RSZ-codes op 31 december van het afnamejaar door de toegangshouder in het toegangsregister zijn geregistreerd. Hiertoe dient de afnemer de betreffende RSZ-code mee te delen aan zijn toegangshouder;
2° voor de afname tussen 20.000 MWh en 100.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 80% van die afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;
3° voor de afname tussen 100.000 MWh en 250.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 80% van die afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;
4° voor de afname boven 250.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 98% van die afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;
5° de hoeveelheid elektriciteit waarvoor grote verbruikers of gegroepeerde verbruikers met een totaal verbruik van meer dan 5 GWh in naam van de certificaatplichtige groenestroomcertificaten hebben ingediend.
De modaliteiten en de te volgen procedure voor de indiening van de groenestroomcertificaten door grote verbruikers of gegroepeerde verbruikers zullen worden bepaald door de Vlaamse Regering.
Het geheel van afnamepunten van afnemers op een op 1 juli 2011 bestaand net dat voldoet aan de criteria van artikel 1.1.3, 56°/2, wordt als één afnamepunt beschouwd.
Het geheel van afnamepunten van afnemers van een na 1 juli 2011 aangelegd net dat voldoet aan de criteria van artikel 1.1.3, 56°/2, wordt als één afnamepunt beschouwd, voor zover het gesloten distributienet is aangesloten op het transmissienet of het plaatselijk vervoersnet van elektriciteit.
In afwijking van het derde en vierde lid wordt het geheel van afnemers die instaan voor het verzorgen van openbaar vervoer niet als één afnamepunt beschouwd.
§ 3/1. In afwijking van paragraaf 2 wordt voor de afnamepunten van stationaire elektriciteitsopslagfaciliteiten die rechtstreeks op het elektriciteitsdistributienet, het plaatselijk vervoernet van elektriciteit of het transmissienet zijn aangesloten en voor zover deze elektriciteitsopslagfaciliteit als enige aangesloten is op dit toegangspunt, de factor Ev, vermeld in paragraaf 2, verminderd met 100% van de hoeveelheid elektriciteit die in n-1 werd afgenomen op het afnamepunt van de betrokken elektriciteitsopslagfaciliteiten en die via het toegangspunt van de betrokken elektriciteitsopslagfaciliteiten gedurende de periode in het jaar n-1 waarvan de certificaatplichtige, vermeld in paragraaf 1, toegangshouder was, terug werd geïnjecteerd in het net.
```

### flemish-energy-decree-2009 p-1b9bf07febef307ac233e18d (context)

```text
§ 4. Het VEKA legt hoogstens eenmaal per twaalf maanden een evaluatie van de quota- en productiedoelstellingen, vermeld in § 2, voor aan de Vlaamse Regering indien :
1° het aantal beschikbare certificaten minder dan 105 % of meer dan 125 % bedraagt van het aantal voor te leggen certificaten;
2° de verhouding tussen het aantal toegekende voor de certificatenverplichting aanvaardbare certificaten en de totale bruto geproduceerde groene stroom meer dan 5 % afwijkt van de verhouding bij de vorige evaluatie;
3° de werkelijke productie per hernieuwbare energiebron meer dan 10 % afwijkt van de subdoelstellingen per hernieuwbare energiebron, vermeld in § 2. In dat geval wordt tevens geëvalueerd welke de oorzaken zijn van die afwijkingen en worden remediërende maatregelen of bijsturing van de subdoelstellingen voorgesteld.
De resultaten van de evaluatie worden door het VEKA publiek gemaakt.
Indien uit deze evaluatie blijkt dat een verwachte daling van het bruto binnenlands elektriciteitsverbruik groter zal zijn dan de verplichte stijging van de doelstelling, vermeld in § 2, doet de Vlaamse Regering een voorstel om de doelstellingen, vermeld in § 2 te verhogen.
Indien Europese verplichtingen aanleiding geven tot een met de in § 2 vermelde doelstellingen niet haalbaar aandeel groene stroom, doet de Vlaamse Regering een voorstel om de doelstellingen, vermeld in § 2, te verhogen.
Indien de Vlaamse Regering certificaten aanvaardt voor groene stroom die niet is geproduceerd in het Vlaamse Gewest, doet de Vlaamse Regering een voorstel om de doelstellingen, vermeld in § 2, te verhogen.
```

### flemish-energy-decree-2009 p-cbfa908e395a77df7fdf3e81 (context)

```text
§ 2. Het aantal warmte-krachtcertificaten dat in een bepaald jaar n moet worden ingediend, wordt vastgesteld met de formule :
Cw = W x Ev, waarbij :
Cw gelijk is aan het aantal in het jaar n in te dienen warmte-krachtcertificaten door een bepaalde toegangshouder; W gelijk is aan :
1° 0,0119 als het jaar n gelijk is aan 2006;
2° 0,0216 als het jaar n gelijk is aan 2007;
3° 0,0296 als het jaar n gelijk is aan 2008;
4° 0,0373 als het jaar n gelijk is aan 2009;
5° 0,0439 als het jaar n gelijk is aan 2010;
6° 0,0490 als het jaar n gelijk is aan 2011;
7° 0,0760 als het jaar n gelijk is aan 2012;
8° 0,086 als het jaar n gelijk is aan 2013;
9° 0,098 als het jaar n gelijk is aan 2014;
10° 0,105 als het jaar n gelijk is aan 2015;
11° 0,112 als het jaar n gelijk is aan 2016;
12° 0,112 als het jaar n gelijk is aan 2017;
13° 0,112 als het jaar n gelijk is aan 2018;
14° 0,112 als het jaar n gelijk is aan 2019 tot en met 2024;
15° 0,14 als het jaar n gelijk is aan 2025 tot en met 2031
Ev gelijk is aan de totale hoeveelheid elektriciteit, uitgedrukt in MWh die in het jaar n-1 afgenomen werd op afnamepunten in het Vlaamse Gewest waarop de betrokken persoon geregistreerd stond als toegangshouder in het toegangsregister van de betrokken elektriciteitsdistributienetbeheerder, beheerder van een gesloten distributienet, beheerder van het plaatselijke vervoernet van elektriciteit of transmissienetbeheerder. Daarbij wordt de afname per afnamepunt beperkt tot de afname tijdens de periode waarin de betrokken persoon geregistreerd stond als toegangshouder.
Wanneer een bandingfactor wordt vastgelegd voor een warmte-krachtinstallatie met een nominaal elektrisch vermogen van meer dan 50 MW, wordt het aantal in te dienen warmte-krachtcertificaten geëvalueerd en eventueel verhoogd door de Vlaamse Regering.
```

### flemish-energy-decree-2009 p-4203c9bf685781684bb463ff (cited)

```text
§ 2/1. In afwijking van paragraaf 2 wordt Ev vanaf 31 maart 2017 verminderd met de volgende hoeveelheden:
1° voor de afname tussen 1000 MWh en 5000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 47% van deze afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was. De vermindering geldt enkel voor bedrijfsvestigingen waarvan de hoofdactiviteit behoort tot NACE-BEL 2025 RSZ-code 05 tot en met 33 (industrie en winning van delfstoffen), RSZ-code 46391 of RSZ-code 52100 of code 52241;
2° voor de afname tussen 5000 MWh en 20.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 47% van deze afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was. De vermindering geldt enkel voor bedrijfsvestigingen waarvan de hoofdactiviteit behoort tot NACE-BEL 2025 RSZ-code 05 tot en met 33 (industrie en winning van delfstoffen), RSZ-code 46391 of RSZ-code 52100 of RSZ-code 52241;
3° voor de afname tussen 20.000 MWh en 100.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 50% van deze afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;
4° voor de afname tussen 100.000 MWh en 250.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 80% van deze afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was;
5° voor de afname boven 250.000 MWh elektriciteit in het jaar n-1 op een bepaald afnamepunt, 85% van deze afnameschijf, uitgedrukt in MWh, naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarin de betrokken persoon toegangshouder was.
Het geheel van afnamepunten van afnemers op een op 1 juli 2011 bestaand net dat voldoet aan de criteria van artikel 1.1.3, 56° /2, wordt als één afnamepunt beschouwd.
Het geheel van afnamepunten van afnemers van een na 1 juli 2011 aangelegd net dat voldoet aan de criteria van artikel 1.1.3, 56° /2, wordt als één afnamepunt beschouwd, voor zover het gesloten distributienet is aangesloten op het transmissienet of het plaatselijke vervoersnet van elektriciteit.
De vermindering zoals bepaald in punt 1° en 2° van het eerste lid geldt enkel voor bedrijfsvestigingen waarvan de hogervermelde RSZ-codes op 31 december van het afnamejaar door de toegangshouder in het toegangsregister zijn opgenomen. Hiertoe dient de afnemer de betreffende RSZ-code mee te delen aan zijn toegangshouder.
§ 2/2. In afwijking van paragraaf 2 wordt voor de afnamepunten van stationaire elektriciteitsopslagfaciliteiten die rechtstreeks aan het elektriciteitsdistributienet, het plaatselijk vervoernet van elektriciteit of het transmissienet zijn aangesloten en voor zover deze elektriciteitsopslagfaciliteit als enige aangesloten is op dit toegangspunt, de factor Ev, vermeld in paragraaf 2, verminderd met 100% van de hoeveelheid elektriciteit die in n-1 werd afgenomen op het afnamepunt van de betrokken elektriciteitsopslagfaciliteiten en die via het toegangspunt van de betrokken elektriciteitsopslagfaciliteiten gedurende de periode in het jaar n-1 waarvan de certificaatplichtige, vermeld in paragraaf 1, toegangshouder was, terug werd geïnjecteerd in het net.
```

### flemish-energy-decree-2009 p-be19ed68e151595c3c2366ea (context)

```text
§ 3. Het VEKA legt hoogstens eenmaal per twaalf maanden een evaluatie van de quotadoelstellingen, vermeld in § 2, voor aan de Vlaamse Regering indien :
1° het aantal beschikbare certificaten minder dan 105 % of meer dan 125 % bedraagt van het aantal voor te leggen certificaten;
2° de verhouding tussen het aantal toegekende voor de certificatenverplichting aanvaardbare certificaten en de gerealiseerde warmte-krachtbesparing meer dan 5 % afwijkt van de verhouding bij de vorige evaluatie.
De resultaten van de evaluatie worden door het VEKA publiek gemaakt.
De Vlaamse Regering kan onder meer op basis van die evaluatie de quotadoelstelling zoals vermeld in dit artikel aanpassen.
```

## lk-e6af6767-061b-4590-a124-ef6efdc9d085

- inputSha256: `f39b62720bdd5fb2ea45b56aaa166464625525efaad064f2ca0381e3aa2ebc4e`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-e6af6767-061b-4590-a124-ef6efdc9d085",
 "kind": "deadline",
 "title": "Flemish guarantees of origin disclosure and retention",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-66a0edf05becc1915f8f41a8",
   "versionId": "1540851",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Jaarlijks wordt door de Vlaamse Nutsregulator uiterlijk op 31 januari het aantal garanties van oorsprong dat gedurende het vorige kalenderjaar aan rechtspersonen is toegekend actief openbaar gemaakt."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-66a0edf05becc1915f8f41a8",
   "versionId": "1540851",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "De Vlaamse Nutsregulator is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming."
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-66a0edf05becc1915f8f41a8",
   "versionId": "1540851",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "De persoonsgegevens die in het kader van het toekennen van garanties van oorsprong worden verwerkt, worden bewaard tot één jaar na het verstrijken van de periode waarin de garanties van oorsprong geldig zijn."
  }
 ],
 "actor": {
  "text": "Flemish Utilities Regulator as controller for the guarantees-of-origin database.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 7.1/1.1(3) requires annual public disclosure by 31 January of guarantees of origin awarded to legal persons in the previous calendar year; personal data processed for awards are kept until one year after validity expiry.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "Annual disclosure by 31 January; retention until one year after validity expiry.",
   "evidenceIds": [
    "e1",
    "e3"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026. Verify authentic current version and date conditions.",
  "Guarantees of origin are distinct from support certificates. Read public disclosure fields and authorised database access in full; no general private-sector retention duty inferred.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-e34a3c7201ca98ee7888c183 (context)

```text
§ 2. De Vlaamse Regering legt de nadere toepassingsregels en procedures vast voor de vorm, de inhoud, de aanvraag en de toekenning van de garanties van oorsprong, en voor de meting, bepaling en controle van de geproduceerde hoeveelheid elektriciteit, gas, warmte of koude waarvoor de garanties van oorsprong worden toegekend.
§ 2/1. De Vlaamse Regering kan uitzonderingen vastleggen voor de toekenning van garanties van oorsprong, afhankelijk van een minimumcapaciteit van de productie-installatie, het ontvangen van financiële steun en het al dan niet verbruiken van energie ter plaatse op de site van opwekking.
```

### flemish-energy-decree-2009 p-66a0edf05becc1915f8f41a8 (cited)

```text
§ 3. De garanties van oorsprong die de Vlaamse Nutsregulator toegekend heeft, worden geregistreerd in een centrale databank. De Vlaamse Regering bepaalt de specificaties die per garantie van oorsprong in de centrale databank worden opgenomen.
Voor de uitvoering van zijn taken heeft het VEKA lees- en schrijfrecht in die centrale databank.
Voor de uitvoering van de taken die hen door of krachtens dit artikel zijn opgedragen hebben de volgende instanties lees- en schrijfrecht in de centrale databank:
1° wat betreft elektriciteit: de elektriciteitsdistributienetbeheerders, de beheerder van het plaatselijk vervoersnet van elektriciteit en de transmissienetbeheerder;
2° wat betreft gas: de aardgasdistributienetbeheerder en de beheerder van het vervoersnet;
3° wat betreft warmte of koude: de warmte- en koudenetbeheerders.
Jaarlijks wordt door de Vlaamse Nutsregulator uiterlijk op 31 januari het aantal garanties van oorsprong dat gedurende het vorige kalenderjaar aan rechtspersonen is toegekend actief openbaar gemaakt. De voormelde openbaarmaking bevat al de volgende elementen per rechtspersoon:
1° het ondernemingsnummer, vermeld in artikel III.17 van het Wetboek van economisch recht, van de ontvanger van de garanties van oorsprong en ook de naam, het postnummer, de gemeente en het land die aan dat ondernemingsnummer of vergelijkbaar identificatienummer gekoppeld zijn;
2° het adres van de productie-installatie waar de garanties van oorsprong terechtkomen, op basis van het postnummer van het vestigingsnummer of de andere lokalisatieparameter in het dossierbehandelingssysteem;
3° per productie-installatie, vermeld in paragraaf 1, en per ondernemingsnummer: het vermogen en de datum van indienstname, de technologie, het aantal garanties van oorsprong dat per jaar gedurende de vorige tien jaar is toegekend.
De databank dient voor het verwerken en opvolgen van de aanvraag, de behandeling, de toekenning, de verhandeling, de import, de export, de vernietiging en de inlevering van garanties van oorsprong, alsook voor de handhaving van de certificatenverplichtingen, de verkoop van elektriciteit als groene stroom, en voor controle en transparantie van de markt, en de rapportering en controle van andere verplichtingen die door of krachtens titel V en VII van dit decreet worden ingesteld.
De Vlaamse Nutsregulator is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De persoonsgegevens die in het kader van het toekennen van garanties van oorsprong worden verwerkt, worden bewaard tot één jaar na het verstrijken van de periode waarin de garanties van oorsprong geldig zijn.
```

### flemish-energy-decree-2009 p-3684105e16f48011aa3ed40a (context)

```text
§1. De Vlaamse Regering kan de natuurlijke persoon of rechtspersoon die de eigenaar, erfpachter of opstalhouder van een gebouw is, verplichten om op een deel of het geheel van de dakoppervlakte fotovoltaïsche zonnepanelen te installeren. De Vlaamse Regering kan met betrekking tot die verplichting de nadere modaliteiten vastleggen met betrekking tot het te installeren vermogen, de technische vereisten en de randvoorwaarden met betrekking tot de termijn waarbinnen de plaatsing ervan gebeurt.
De verplichting, vermeld in het eerste lid, is dan van toepassing op de eigenaar, erfpachter of opstalhouder van gebouwen met op jaarbasis een afgenomen brutohoeveelheid elektriciteit van meer dan 1 GWh.
In afwijking van het tweede lid is de verplichting, vermeld in het eerste lid, van toepassing op gebouwen van publieke organisaties met op jaarbasis een afgenomen brutohoeveelheid elektriciteit met een drempelwaarde van minimaal 500 MWh. Tussen 1 januari 2023 en 31 december 2025 kan de Vlaamse Regering deze drempel waarde verlagen naar minimaal 250 MWh. Vanaf 1 januari 2026 geldt een drempel waarde van minimaal 100 MWh.
De Vlaamse Regering kan hierbij bepalen dat de verplichting, vermeld in het eerste lid, niet van toepassing is als het gemiddelde elektriciteitsverbruik van de drie voorafgaande kalenderjaren meer dan 10 procent lager is dan de verbruiken, vermeld in het tweede en derde lid. De Vlaamse Regering kan in afwijking hiervan bepalen dat de verplichting, vermeld in het eerste lid en tweede lid, van toepassing blijft als er in minstens een van de voorgaande drie kalenderjaren op het afnamepunt geen elektriciteitsverbruik is.
De Vlaamse Regering kan de voorwaarden bepalen waaronder fotovoltaïsche zonnepanelen niet in dienst genomen op de dakoppervlakte, andere vormen van hernieuwbare energie of participatie in een hernieuwbare-energieproject ook in aanmerking worden genomen voor het voldoen aan de verplichting, vermeld in het eerste lid.
De Vlaamse Regering kan uitzonderingen of een uitstel vaststellen voor de verplichting, vermeld in het eerste lid, voor gebouwen of delen van gebouwen, en kan daartoe de randvoorwaarden vastleggen. Het uitstel kan nooit meer dan vijf jaar bedragen vanaf het ingaan van het uitstel. De Vlaamse Regering kan in ieder geval uitzonderingen of een uitstel vaststellen voor de verplichting, vermeld in het eerste lid, voor gebouwen of delen van gebouwen die zullen worden gesloopt of waarvan het dak of een deel van het dak zal worden vervangen binnen een door de Vlaamse Regering te bepalen termijn. Het voormelde uitstel in geval van sloop van een gebouw of dakvervanging vervalt als de natuurlijke persoon of rechtspersoon die de eigenaar, erfpachter of opstalhouder is van een gebouw, niet binnen drie jaar na het ingaan van het uitstel een omgevingsvergunning voor stedenbouwkundige handelingen met betrekking tot sloop kan voorleggen, voor zover een omgevingsvergunning voor sloop is vereist, of niet binnen twee jaar na het ingaan van het uitstel een door een aannemer getekende offerte voor de vervanging van het dak kan voorleggen. Het voormelde uitstel in geval van sloop van een gebouw of dakvervanging vervalt ook als binnen vijf jaar na het ingaan van het uitstel dat aan de aanvrager is toegekend, het gebouw niet is gesloopt of het dak niet is vervangen.
```

