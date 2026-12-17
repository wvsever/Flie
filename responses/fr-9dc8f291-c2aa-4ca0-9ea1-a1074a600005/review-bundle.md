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
  "seconds": 12.3,
  "detail": "run by the remote factory executor at 067f3f23d36323452820746a1f7c5063b7d03034"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.4,
  "detail": "run by the remote factory executor at 067f3f23d36323452820746a1f7c5063b7d03034"
 }
]
```

## lk-028cb308-2d55-49ea-855d-4c5ea73d391a

- inputSha256: `6593ebf6c07618c4d0c21c61958e34f2540bccd5cc238f4e1c7ea78219601bef`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-2810816b518b890a08cd77e2 (context), flemish-energy-decree-2009/p-504bc532561cc058cf0dbe8c (cited), flemish-energy-decree-2009/p-9723766962829dff467316c9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-028cb308-2d55-49ea-855d-4c5ea73d391a","kind":"reference","title":"Designation of general energy-decree supervisors","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-504bc532561cc058cf0dbe8c","versionId":"1311450","versionStart":"2017-04-01","quote":"§ 1. Tenzij dit decreet in een specifieke toezichthouder voorziet, worden de personeelsleden die bevoegd zijn om toezicht uit te oefenen op de naleving van de bepalingen van dit decreet en de uitvoeringsbesluiten ervan en om de niet-naleving hiervan vast te stellen in een verslag van vaststelling, aangeduid door de Vlaamse Regering."}],"actor":{"text":"Flemish Government","evidenceIds":["e1"]},"action":{"text":"Designate staff authorised to supervise compliance with the decree and implementing provisions and record noncompliance in a findings report.","evidenceIds":["e1"]},"conditions":[{"text":"No specific supervisor is provided by the decree.","evidenceIds":["e1"]}],"limitations":["Article 13.1.1 §1. Scope and inspection powers require separate verification; designation does not confer authority on Flie.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-1ce016eb-f9e2-4c6a-9f4b-5fa353ca4d1f

- inputSha256: `2202a82a4729dfb9aa7c90c3855c7f96dbb9ad65025b3c64c6c149da127bc0eb`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-33aa0f1a8e0abe7401267136 (context), flemish-energy-decree-2009/p-e369fce7f9dc173e60a4808b (cited), flemish-energy-decree-2009/p-14c6e3d9ff649aeca3c50e1b (cited), flemish-energy-decree-2009/p-e8e8ad12db72c133fe4a08f4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1ce016eb-f9e2-4c6a-9f4b-5fa353ca4d1f","kind":"reference","title":"Energy regulatory sandbox enabling power and limits","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-e369fce7f9dc173e60a4808b","versionId":"1507436","versionStart":"2025-01-01","quote":"§ 1. De Vlaamse Regering kan regelluwe zones vaststellen waarbinnen in afwijking van de door of krachtens titel IV, IV/1, VII, IX, XI, vastgestelde bepalingen binnen een bepaald kader en binnen een beperkt geografisch afgebakend gebied tijdelijk kan worden geëxperimenteerd met een andere toepassing dan de door of krachtens die bepalingen vastgelegde regels. Indien het een afwijking betreft van de door of krachtens titel IV vastgestelde bepalingen, dan wint de Vlaamse Regering hierbij het advies in van de Vlaamse Nutsregulator."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-e369fce7f9dc173e60a4808b","versionId":"1507436","versionStart":"2025-01-01","quote":"De Vlaamse Regering kan categorieën van regelluwe zones bepalen. De Vlaamse Regering stelt de voorwaarden vast waaronder dan binnen een dergelijke regelluwe zone voor een bepaald doel wordt opgetreden en bepaalt van welke bepalingen mag worden afgeweken. De Vlaamse Regering kan voor de toepassing in die zones echter geen bepalingen aannemen of afwijkingen toestaan die strijdig zijn met artikel 4.1.7 tot en met artikel 4.1.8/1, of met de verplichtingen van Europese richtlijnen, verordeningen en besluiten."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-14c6e3d9ff649aeca3c50e1b","versionId":"1507436","versionStart":"2025-01-01","quote":"§ 2. De Vlaamse Regering legt de voorwaarden vast waaraan een project moet voldoen om in aanmerking te komen voor de erkenning als regelluwe zone. De Vlaamse Regering legt de procedure en de voorwaarden voor de aanvraag en voor de erkenning als regelluwe zone vast."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-14c6e3d9ff649aeca3c50e1b","versionId":"1507436","versionStart":"2025-01-01","quote":"De Vlaamse Regering legt de voorwaarden voor de schorsing of intrekking van de erkenning als regelluwe zone vast."}],"actor":{"text":"Flemish Government","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"May establish geographically limited temporary experimental regulatory zones with defined purpose, conditions and specified derogations; determine recognition, suspension and withdrawal conditions and procedures.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Experiment under specified titles; regulator advice for title IV derogations.","evidenceIds":["e1","e2","e3","e4"]}],"exceptions":[{"text":"No derogation conflicting with articles 4.1.7 through 4.1.8/1 or obligations of EU directives, regulations and decisions.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 14/1.1.1. No automatic exemption for innovative construction or energy projects; verify zone recognition and conditions.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-3d057073-1418-4cb0-9969-c4b6552b126e

- inputSha256: `e9610f674b9d34c826fa1a7e00249b663f2b1a3f9f20ee7615ea22c98b693479`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-dfe2f351bd4dd0d3d8658448 (context), flemish-energy-decree-2009/p-ad8261f934ec6cc278ea44e9 (cited), flemish-energy-decree-2009/p-c6cf87c17d29888d8de1e246 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3d057073-1418-4cb0-9969-c4b6552b126e","kind":"financial","title":"Access holder levy bad-debt allowance and reconciliation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-ad8261f934ec6cc278ea44e9","versionId":"1492785","versionStart":"2024-01-01","quote":"§ 3. Om rekening te houden met de heffingen die hem niet volledig gestort zouden worden door afnemers, mag elke toegangshouder een forfait van 0,5 procent afhouden van de heffingen die in rekening worden gebracht op de afrekeningsfacturen en slotfacturen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-ad8261f934ec6cc278ea44e9","versionId":"1492785","versionStart":"2024-01-01","quote":"Bij de jaarlijkse afsluiting van de rekeningen, uiterlijk zes maanden later, deelt de toegangshouder aan de Vlaamse Belastingdienst het bedrag van de boekhoudkundig geregistreerde niet-invorderbare schuldvorderingen van de heffing mee dat betrekking heeft op de leveringen onderworpen aan deze heffing."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-ad8261f934ec6cc278ea44e9","versionId":"1492785","versionStart":"2024-01-01","quote":"Als het totaal bedrag van de niet-invorderbare schuldvorderingen hoger is dan het jaarlijks bedrag van het forfait bedoeld in het eerste lid, wordt het verschil door de toegangshouder in mindering gebracht van het bedrag van de heffing dat de toegangshouder op de volgende vervaldatum moet storten."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-ad8261f934ec6cc278ea44e9","versionId":"1492785","versionStart":"2024-01-01","quote":"Als het totaal bedrag van de niet-invorderbare schuldvorderingen lager is dan het jaarlijks bedrag van het forfait bedoeld in het eerste lid, wordt het verschil door de toegangshouder opgeteld bij het bedrag van de heffing dat de toegangshouder op de volgende vervaldatum moet storten."}],"actor":{"text":"Access holder","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"May retain flat-rate allowance for potentially unpaid levies; report accounting-recorded uncollectible receivables to Flemish Tax Service and reconcile difference against next levy remittance.","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"Report at annual account closing, no later than six months afterwards.","evidenceIds":["e1","e2","e3","e4"]}],"quantities":[{"text":"Flat-rate allowance 0.5% of levies billed on settlement and final invoices.","evidenceIds":["e1","e2","e3","e4"]}],"limitations":["Article 14.2.2 §3. Verify accounting treatment, applicable levy and settlement schedule.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-5adfac94-4fe9-4ad8-bc0d-1741d9e40cf1

- inputSha256: `a5f5f7cb89d7f3f118dce49098bd66d200a8fed20beca8be173f53eeef830237`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-ae08539b4afa946bf68373d8 (context), flemish-energy-decree-2009/p-2810816b518b890a08cd77e2 (cited), flemish-energy-decree-2009/p-504bc532561cc058cf0dbe8c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5adfac94-4fe9-4ad8-bc0d-1741d9e40cf1","kind":"financial","title":"Energy levy exemption for eligible international institutions","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-2810816b518b890a08cd77e2","versionId":"1296225","versionStart":"2016-09-01","quote":"Internationale organisaties en Europese instellingen die op basis van een zetelakkoord of een verdrag in België van belastingen op hun officieel gebruik zijn vrijgesteld, en die in de loop van het heffingsjaar volgens het toegangsregister titularis waren van een afnamepunt als vermeld in artikel 14.1.1, worden vrijgesteld van de heffing, vermeld in deze titel."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-2810816b518b890a08cd77e2","versionId":"1296225","versionStart":"2016-09-01","quote":"De organisaties en instellingen, vermeld in het eerste lid, kunnen bij de toegangshouder van het afnamepunt de terugbetaling vragen van de bij hen, conform artikel 14.2.2, § 1, door de toegangshouder van het afnamepunt geïnde bedragen. Indien die toegangshouder dat bedrag op basis van de procedure, vermeld in artikel 14.2.2, § 2, al ten gunste van het Energiefonds heeft doorgestort, dan wordt het verschil door hem in mindering gebracht van het bedrag van de heffing dat de toegangshouder op de volgende vervaldatum moet storten."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-2810816b518b890a08cd77e2","versionId":"1296225","versionStart":"2016-09-01","quote":"De Vlaamse Regering kan nadere regels vastleggen met betrekking tot de procedure voor de teruggave of verrekening, vermeld in het tweede lid."}],"actor":{"text":"Qualifying international organisation or European institution and access holder","evidenceIds":["e1","e2","e3"]},"action":{"text":"Exempt qualifying institutions from specified levy; institution may request repayment from access holder, which offsets sums already transferred to Energy Fund against next remittance.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Institution exempt from taxes on official use in Belgium under headquarters agreement or treaty and recorded as holder of consumption point during levy year.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 14.1.4. Verify treaty, official-use scope, access register and repayment procedure.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-75045854-28a0-4f66-9c33-e91bba289a40

- inputSha256: `edc77c26d76df2a91ffc54e6194ed119298afb699865a3004037e27aab566b52`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-0506af4db383af3b72bca235 (context), flemish-energy-decree-2009/p-1fc515686d71589290e77db1 (cited), flemish-energy-decree-2009/p-4baca40bc815c9d976cf0f70 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-75045854-28a0-4f66-9c33-e91bba289a40","kind":"obligation","title":"Flemish in-period distribution tariff revision request","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-1fc515686d71589290e77db1","versionId":"1540842","versionStart":"2026-03-21","quote":"kan een distributienetbeheerder, voor zover dat strikt noodzakelijk wordt geacht, binnen de reguleringsperiode een gemotiveerde vraag tot herziening van zijn tarieven ter goedkeuring voorleggen aan de Vlaamse Nutsregulator."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-1fc515686d71589290e77db1","versionId":"1540842","versionStart":"2026-03-21","quote":"Het gemotiveerd verzoek tot herziening van de tarieven houdt rekening met de tariefmethodologie, zonder de integriteit van de bestaande tariefstructuur te wijzigen."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-1fc515686d71589290e77db1","versionId":"1540842","versionStart":"2026-03-21","quote":"Het gemotiveerd verzoek tot herziening van de tarieven wordt door de distributienetbeheerder ingediend en door de Vlaamse Nutsregulator behandeld overeenkomstig de geldende procedure, vermeld in paragraaf 3."}],"actor":{"text":"Distribution network operator requesting revision during the regulatory period.","evidenceIds":["e1"]},"action":{"text":"Article 4.1.33(4) permits a reasoned tariff revision request where strictly necessary, taking tariff methodology into account without changing the integrity of the existing tariff structure; paragraph 3 procedure applies. This does not prejudice the regulator's own initiative power.","evidenceIds":["e1","e2","e3"]},"limitations":["P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026. Verify authentic current version and date conditions.","Network operator procedure only. Not a right for customers to change approved distribution tariffs; verify applicable regulatory methodology.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-7a1206bc-1a44-46fc-9daa-a178c423c52a

- inputSha256: `7a5d6bc1ab972ec814d8ee72a851cc935425105b9783aada0012658459bcec2a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-d916cead1eab083d5dce658a (context), flemish-energy-decree-2009/p-2e55f9ff5c354597b7e657cc (cited), flemish-energy-decree-2009/p-1cdbd8cded5838463b086d65 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7a1206bc-1a44-46fc-9daa-a178c423c52a","kind":"reference","title":"Energy-house cooperation conditions for noncommercial lending","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-2e55f9ff5c354597b7e657cc","versionId":"1450012","versionStart":"2022-06-14","quote":"§ 2. De Vlaamse Regering bepaalt de minimale voorwaarden waaraan de energiehuizen, vermeld in § 1, eerste lid, 1°, dienen te voldoen. Tussen het Vlaamse Gewest en elke energiehuis wordt een samenwerkingsovereenkomst gesloten. De Vlaamse Regering kan een tegemoetkoming geven in de personeels- en werkingskosten van de energiehuizen."}],"actor":{"text":"Flemish Government and Flemish Region","evidenceIds":["e1"]},"action":{"text":"Set minimum conditions for energy houses in referenced lending channel, conclude cooperation agreement with each energy house and optionally contribute personnel and operating costs.","evidenceIds":["e1"]},"limitations":["Article 8.4.2 §2. Verify §1 and implementing rules; not a direct lending entitlement.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-93c0fb26-a348-4bd0-8dcb-26af2cac4681

- inputSha256: `ef14e7359ce2ad3977789729dd3b1c4d5f59ae9abb66ca47dbd7e9bd72a7c06d`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-71790c4164a455d6318b777b (context), flemish-energy-decree-2009/p-4d75801e13e1667bd954725a (cited), flemish-energy-decree-2009/p-0762a7d99d7c7b4f4bcbe22c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-93c0fb26-a348-4bd0-8dcb-26af2cac4681","kind":"financial","title":"Energy specialist and reporter fees","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-4d75801e13e1667bd954725a","versionId":"1410207","versionStart":"2011-12-15","quote":"De retributie is hoofdelijk verschuldigd door de verslaggever of de energiedeskundige. De retributie moet binnen de door de Vlaamse Regering bepaalde termijn worden betaald aan de door de Vlaamse Regering aangewezen ontvangers."}],"actor":{"text":"EPB reporter or energy expert","evidenceIds":["e1"]},"action":{"text":"Pay the fee to the recipient designated by the Flemish Government.","evidenceIds":["e1"]},"timing":[{"text":"Within the period determined by the Flemish Government.","evidenceIds":["e1"]}],"limitations":["Article 11.3.1 §3: §§1–2 concern examinations or training and delegated fee rules; verify when fees actually apply.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-9972e52d-3d6c-4c75-9e44-4c104986450e

- inputSha256: `ad04bd56961a7f89391b604e250754a3c9d7fdd322cb7963850112bcfd939a97`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-11c1666eff56d1bbe1a20e1a (context), flemish-energy-decree-2009/p-ece2138c7fba1978dc5c6c4a (cited), flemish-energy-decree-2009/p-83fd66b81172fddba6f832a4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9972e52d-3d6c-4c75-9e44-4c104986450e","kind":"reference","title":"Delegated technical conditions for EV charging installations","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-ece2138c7fba1978dc5c6c4a","versionId":"1409363","versionStart":"2020-12-05","quote":"§ 4. De Vlaamse Regering kan de voorwaarden bepalen waaraan de onderdelen van de elektrische installatie, zoals de oplaadpunten, leidingen, goten, aansluiting en hoofdschakelen verdeelbord, moeten voldoen."}],"actor":{"text":"Flemish Government","evidenceIds":["e1"]},"action":{"text":"May determine conditions for electrical installation components, including charging points, conduits, cable trays, connection and switchboards.","evidenceIds":["e1"]},"limitations":["Article 11/1.1.1 §4. Delegation only; verify implementing regulations and electrical installation requirements.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-ab3c253d-552b-40cb-a59a-8d9028da2711

- inputSha256: `edf0c45dbe63569b346babce9acd286bb39f6bc907461c5df923f47d90e0f08c`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-fc5712f058a013e3bd118ede (context), flemish-energy-decree-2009/p-0506af4db383af3b72bca235 (cited), flemish-energy-decree-2009/p-1fc515686d71589290e77db1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ab3c253d-552b-40cb-a59a-8d9028da2711","kind":"deadline","title":"Flemish fallback distribution tariff approval procedure","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-0506af4db383af3b72bca235","versionId":"1540842","versionStart":"2026-03-21","quote":"§ 3. De Vlaamse Nutsregulator stelt de indienings- en goedkeuringsprocedure voor de tariefvoorstellen op met akkoord van en in samenspraak met de distributienetbeheerders. Bij gebrek aan een akkoord is de procedure als volgt:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-0506af4db383af3b72bca235","versionId":"1540842","versionStart":"2026-03-21","quote":"1° de distributienetbeheerder dient binnen dertig dagen op voorstel van de Vlaamse Nutsregulator zijn tariefvoorstel in voor het volgende jaar in de vorm van het rapporteringsmodel dat de Vlaamse Nutsregulator vaststelt overeenkomstig artikel 4.1.32, § 1, 1° ;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-0506af4db383af3b72bca235","versionId":"1540842","versionStart":"2026-03-21","quote":"2° de distributienetbeheerder bezorgt het tariefvoorstel in één exemplaar met een aangetekende brief aan de Vlaamse Nutsregulator of geeft het af tegen ontvangstbewijs. De distributienetbeheerder bezorgt tegelijk een elektronische versie van het tariefvoorstel dat de Vlaamse Nutsregulator kan bewerken;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-0506af4db383af3b72bca235","versionId":"1540842","versionStart":"2026-03-21","quote":"3° binnen vijftien dagen na de ontvangst van het tariefvoorstel bevestigt de Vlaamse Nutsregulator aan de distributienetbeheerder met een aangetekende brief of door afgifte tegen ontvangstbewijs, alsook per e-mail, dat het dossier volledig is of bezorgt de distributienetbeheerder een lijst van aanvullende inlichtingen of vragen die de distributienetbeheerder moet verstrekken of beantwoorden. Binnen vijftien dagen na ontvangst van de voormelde lijst, verstrekt de distributienetbeheerder de gevraagde aanvullende inlichtingen, antwoorden en, in voorkomend geval, een aangepast tariefvoorstel met een aangetekende brief of door afgifte tegen ontvangstbewijs, en tegelijk op elektronische wijze aan de Vlaamse Nutsregulator. De onder dit punt vermelde procedure tot bekomen van bijkomende inlichtingen kan herhaald worden indien de Vlaamse Nutsregulator dit nuttig acht;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-0506af4db383af3b72bca235","versionId":"1540842","versionStart":"2026-03-21","quote":"4° binnen vijftien dagen na ontvangst van het tariefvoorstel, vermeld in punt 2°, of, in voorkomend geval, binnen vijftien dagen na ontvangst van de laatste antwoorden en de laatste aanvullende inlichtingen en, in voorkomend geval, een aangepast tariefvoorstel, van de distributienetbeheerder, vermeld in punt 3°, brengt de Vlaamse Nutsregulator de distributienetbeheerder met een aangetekende brief of door afgifte tegen ontvangstbewijs, en tegelijk op elektronische wijze op de hoogte van zijn ontwerp van beslissing over het tariefvoorstel in kwestie. Ingeval de Vlaamse Nutsregulator in zijn ontwerp beslist tot weigering van het tariefvoorstel geeft de Vlaamse Nutsregulator op gemotiveerde wijze aan welke punten de distributienetbeheerder moet aanpassen overeenkomstig de tariefmethodologie om een beslissing tot goedkeuring van de Vlaamse Nutsregulator te verkrijgen;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-0506af4db383af3b72bca235","versionId":"1540842","versionStart":"2026-03-21","quote":"5° als de Vlaamse Nutsregulator een ontwerp van beslissing tot weigering van het tariefvoorstel aan de distributienetbeheerder bezorgt, kan de distributienetbeheerder binnen vijftien dagen na ontvangst van dat ontwerp van beslissing zijn bezwaren daarover meedelen aan de Vlaamse Nutsregulator. Die bezwaren worden afgegeven tegen ontvangstbewijs of met een aangetekende brief verzonden aan de Vlaamse Nutsregulator, en tegelijk op elektronische wijze. De distributienetbeheerder kan binnen vijftien dagen na ontvangst van het ontwerp van beslissing tot weigering van het tariefvoorstel, zijn aangepaste tariefvoorstel in één exemplaar met een aangetekende brief of door afgifte met ontvangstbewijs aan de Vlaamse Nutsregulator bezorgen. De distributienetbeheerder bezorgt tegelijk een elektronische kopie aan de Vlaamse Nutsregulator. Binnen vijftien dagen nadat de Vlaamse Nutsregulator het ontwerp van de beslissing over het tariefvoorstel of, in voorkomend geval, binnen vijftien dagen na ontvangst van de bezwaren en in voorkomend geval het aangepaste tariefvoorstel, heeft verzonden, brengt de Vlaamse Nutsregulator de distributienetbeheerder met een aangetekende brief of door afgifte tegen ontvangstbewijs, alsook elektronisch, op de hoogte van zijn beslissing tot goedkeuring of weigering van het in voorkomend geval aangepaste tariefvoorstel;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-0506af4db383af3b72bca235","versionId":"1540842","versionStart":"2026-03-21","quote":"6° als de distributienetbeheerder zijn verplichtingen niet nakomt binnen de termijnen, vermeld in de punten 1° tot 5°, of als de Vlaamse Nutsregulator een beslissing heeft genomen tot weigering van het tariefvoorstel of tot weigering van het aangepaste tariefvoorstel, zijn voorlopige tarieven die de Vlaamse Nutsregulator oplegt, van kracht, tot de distributienetbeheerder zijn verplichtingen, vermeld in de punten 1° tot 5°, alsnog is nagekomen, tot alle rechtsmiddelen van de distributienetbeheerder of van de Vlaamse Nutsregulator zijn uitgeput, of tot over de twistpunten tussen de Vlaamse Nutsregulator en de distributienetbeheerder een akkoord wordt bereikt. De Vlaamse Nutsregulator is bevoegd om te besluiten tot passende compenserende maatregelen als de definitieve tarieven afwijken van de voorlopige tarieven."}],"actor":{"text":"Distribution network operator and Flemish Utilities Regulator.","evidenceIds":["e1"]},"action":{"text":"Article 4.1.33(3) establishes a negotiated procedure and a fallback in the absence of agreement. The fallback includes thirty-day submission on the regulator's proposal, fifteen-day information/completeness and response stages, draft decision, objections or adjusted proposal after draft refusal, and final decision. Provisional tariffs apply for specified noncompliance or refusal.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"limitations":["P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026. Verify authentic current version and date conditions.","The 15-day stages have distinct triggers and information requests may repeat; do not model a fixed overall deadline. Compensatory measures may apply. This is not a consumer or construction permit procedure.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-b072a4b7-6159-450d-9693-7d29d29119a4

- inputSha256: `93beec39694039146a52b52b87728d344d6ab9c5dd3928c4915317630fc3f8e9`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-d32ff53954b9b758119f4f10 (context), flemish-energy-decree-2009/p-132f4121102cbf2aa97c9bf7 (cited), flemish-energy-decree-2009/p-b589f9b92863daad79e3ee96 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b072a4b7-6159-450d-9693-7d29d29119a4","kind":"reference","title":"Energy-house cooperation conditions for cooperative lending","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-132f4121102cbf2aa97c9bf7","versionId":"1450011","versionStart":"2022-06-14","quote":"§ 2. De Vlaamse Regering bepaalt de minimale voorwaarden waaraan de energiehuizen, vermeld in § 1, eerste lid, 1°, dienen te voldoen. Tussen het Vlaamse Gewest en elke energiehuis wordt een samenwerkingsovereenkomst gesloten. De Vlaamse Regering kan een tegemoetkoming geven in de personeels- en werkingskosten van de energiehuizen."}],"actor":{"text":"Flemish Government and Flemish Region","evidenceIds":["e1"]},"action":{"text":"Set minimum conditions for energy houses in referenced lending channel, conclude cooperation agreement with each energy house and optionally contribute personnel and operating costs.","evidenceIds":["e1"]},"limitations":["Article 8.3.1/1 §2. Verify §1 and implementing rules; not a direct lending entitlement.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-b2e1f7af-e92b-4290-9cac-ddca7e07993f

- inputSha256: `1a844401deabc136d69dd980fb6b22deceb37fcd720f86bdc1d4d73fa13989d9`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-676f6c7ad2801aa2cc389340 (context), flemish-energy-decree-2009/p-73c4159b553688da0b29791b (cited), flemish-energy-decree-2009/p-e3eaad15925407f74be605a1 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b2e1f7af-e92b-4290-9cac-ddca7e07993f","kind":"obligation","title":"Flemish private distribution network public-domain crossing consent","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-73c4159b553688da0b29791b","versionId":"1540846","versionStart":"2026-03-21","quote":"Een privédistributienet kan een openbare weg, waterloop, treinspoor of ander openbaar domein alleen kruisen als hiertoe toestemming van de distributienetbeheerder verkregen is."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-73c4159b553688da0b29791b","versionId":"1540846","versionStart":"2026-03-21","quote":"De netbeheerder beslist over de toestemming binnen een termijn van zestig dagen na ontvangst van de aanvraag."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-73c4159b553688da0b29791b","versionId":"1540846","versionStart":"2026-03-21","quote":"dan deelt de netbeheerder aan de aanvrager mee dat de termijn van zestig dagen verlengd wordt tot een termijn van negentig dagen. De verlengingsbeslissing vermeldt de reden of de redenen voor het uitstel."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-73c4159b553688da0b29791b","versionId":"1540846","versionStart":"2026-03-21","quote":"zijn de procedure en de voorwaarden, vermeld in artikel 4.1.27 en artikel 4.1.28, van overeenkomstige toepassing."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-73c4159b553688da0b29791b","versionId":"1540846","versionStart":"2026-03-21","quote":"De procedure kan door de beheerder van het privédistributienet pas worden aangevat als de toelating van de distributienetbeheerder, vermeld in het tweede lid, verworven is."}],"actor":{"text":"Proposed private distribution network operator and distribution network operator.","evidenceIds":["e1"]},"action":{"text":"Article 4.7.1(2) permits crossings of public roads, waterways, railway tracks or other public domain only with distribution network operator consent. Decision is due within sixty days of receipt, with reasoned extension to ninety days in the specified circumstances. Public-domain or municipal-road crossing procedures under articles 4.1.27 and 4.1.28 follow only after that consent.","evidenceIds":["e1","e2","e3","e4","e5"]},"timing":[{"text":"Decision within sixty days of receipt; specified reasoned extension to ninety days.","evidenceIds":["e2","e3"]}],"limitations":["P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026, as indexed. Verify authentic, current version and special implementing provisions.","Network operator permission is not itself a road-opening, environmental or other public-domain permit. Verify referenced procedures and applicable network classification.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-e6af6767-061b-4590-a124-ef6efdc9d085

- inputSha256: `f39b62720bdd5fb2ea45b56aaa166464625525efaad064f2ca0381e3aa2ebc4e`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-e34a3c7201ca98ee7888c183 (context), flemish-energy-decree-2009/p-66a0edf05becc1915f8f41a8 (cited), flemish-energy-decree-2009/p-3684105e16f48011aa3ed40a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e6af6767-061b-4590-a124-ef6efdc9d085","kind":"deadline","title":"Flemish guarantees of origin disclosure and retention","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-66a0edf05becc1915f8f41a8","versionId":"1540851","versionStart":"2026-03-21","quote":"Jaarlijks wordt door de Vlaamse Nutsregulator uiterlijk op 31 januari het aantal garanties van oorsprong dat gedurende het vorige kalenderjaar aan rechtspersonen is toegekend actief openbaar gemaakt."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-66a0edf05becc1915f8f41a8","versionId":"1540851","versionStart":"2026-03-21","quote":"De Vlaamse Nutsregulator is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-66a0edf05becc1915f8f41a8","versionId":"1540851","versionStart":"2026-03-21","quote":"De persoonsgegevens die in het kader van het toekennen van garanties van oorsprong worden verwerkt, worden bewaard tot één jaar na het verstrijken van de periode waarin de garanties van oorsprong geldig zijn."}],"actor":{"text":"Flemish Utilities Regulator as controller for the guarantees-of-origin database.","evidenceIds":["e1"]},"action":{"text":"Article 7.1/1.1(3) requires annual public disclosure by 31 January of guarantees of origin awarded to legal persons in the previous calendar year; personal data processed for awards are kept until one year after validity expiry.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Annual disclosure by 31 January; retention until one year after validity expiry.","evidenceIds":["e1","e3"]}],"limitations":["P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026. Verify authentic current version and date conditions.","Guarantees of origin are distinct from support certificates. Read public disclosure fields and authorised database access in full; no general private-sector retention duty inferred.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-e79327c9-8c70-4fe5-b5a3-4f1d4a3db3fd

- inputSha256: `1c557e85990f35652eb6a18074247dd288e4db5436572983d0f2cd38ad0ccdac`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-f760941ee08764781a375518 (context), flemish-energy-decree-2009/p-6744c877c597dc6bc96f64bd (cited), flemish-energy-decree-2009/p-b0446014140a71b8450e00f3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e79327c9-8c70-4fe5-b5a3-4f1d4a3db3fd","kind":"reference","title":"Delegated training provider and instructor requirements","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-6744c877c597dc6bc96f64bd","versionId":"1312293","versionStart":"2017-03-30","quote":"De Vlaamse Regering kan voorwaarden vastleggen waaraan de opleidingsinstellingen voor de energiedeskundigen, de verslaggevers of de aannemers, vermeld in artikel 10.1.5, dienen te voldoen. De Vlaamse Regering kan ook voorwaarden vastleggen waaraan de lesgevers van een opleidingsinstelling moeten voldoen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-6744c877c597dc6bc96f64bd","versionId":"1312293","versionStart":"2017-03-30","quote":"De Vlaamse Regering kan de procedure voor de erkenning van de opleidingsinstellingen en de procedure en voorwaarden voor de schorsing en intrekking van die erkenning vastleggen. De Vlaamse Regering kan ook kwaliteitseisen vastleggen voor de opleiding en de lesgevers en wijst de instantie aan die belast is met de controle op hun werkzaamheden."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-6744c877c597dc6bc96f64bd","versionId":"1312293","versionStart":"2017-03-30","quote":"De Vlaamse Regering kan tevens de inhoud van de door de erkende opleidingsinstellingen aan de energiedeskundigen, de verslaggevers en de aannemers te verstrekken opleidingen bepalen."}],"actor":{"text":"Flemish Government","evidenceIds":["e1","e2","e3"]},"action":{"text":"May set training provider and instructor conditions, recognition and suspension/withdrawal procedures, quality requirements, supervisory body and curriculum for the relevant professionals.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Training of energy experts, EPB reporters or contractors mentioned in article 10.1.5.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 10.1.4. Delegated authority only; verify implementing requirements and article 10.1.5.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-e7b59cfb-1247-4cfb-a284-e466f9b9ba0b

- inputSha256: `f5f77a1840707486c7b2325dfafc513c19d0fff2a41a590c9aac88bd9305bdef`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-f9cbe443d9dacc3d90df09df (context), flemish-energy-decree-2009/p-7dde096b6596b4ea2102265b (cited), flemish-energy-decree-2009/p-dfe2f351bd4dd0d3d8658448 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e7b59cfb-1247-4cfb-a284-e466f9b9ba0b","kind":"obligation","title":"Energy levy billing by access holder","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-7dde096b6596b4ea2102265b","versionId":"1492785","versionStart":"2024-01-01","quote":"§ 1. De heffing, vermeld in hoofdstuk I, wordt voor rekening van het Vlaamse Gewest geïnd door de toegangshouder van het afnamepunt via diens afrekeningsfacturen en slotfacturen."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-7dde096b6596b4ea2102265b","versionId":"1492785","versionStart":"2024-01-01","quote":"Indien er gedurende een bepaalde kalendermaand voor een afnamepunt echter meerdere achtereenvolgende toegangshouders in het toegangsregister zijn opgenomen, dan wordt de heffing voor die maand pro rata temporis door elk van die toegangshouders aangerekend en geïnd."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-7dde096b6596b4ea2102265b","versionId":"1492785","versionStart":"2024-01-01","quote":"De factuur die naar de afnemer wordt verstuurd, vermeldt de precieze vergoeding die de afnemer verschuldigd is en geldt als verzoek tot betaling van de verschuldigde heffing. De betalingstermijn bedraagt ten minste vijftien dagen en begint te lopen op de verzendingsdatum van het verzoek tot betaling."}],"actor":{"text":"Access holder of consumption point","evidenceIds":["e1","e2","e3"]},"action":{"text":"Collect specified levy for Flemish Region through settlement and final invoices; prorate levy among successive access holders in same calendar month; invoice states precise amount and constitutes payment request.","evidenceIds":["e1","e2","e3"]},"timing":[{"text":"Payment period at least 15 days from dispatch of payment request.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 14.2.2 §1. Verify levy and billing applicability.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-f0f3db2e-4e19-48ee-9a9d-b7fd789fdbaa

- inputSha256: `9c667db9ecb1dd1865b73c9e8e4628ec74516be07f0973e576c7b075f9808173`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-7642a14ea9868ffd34a363b7 (context), flemish-energy-decree-2009/p-fec35aa385277d88b870c83e (cited), flemish-energy-decree-2009/p-ee9fc4812325e08dc7241f7a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f0f3db2e-4e19-48ee-9a9d-b7fd789fdbaa","kind":"obligation","title":"Energy house minimum credit-intermediation requirements","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-fec35aa385277d88b870c83e","versionId":"1462755","versionStart":"2023-01-08","quote":"De Vlaamse Regering bepaalt de voorwaarden waaraan de energiehuizen moeten voldoen om in het kader van de taken, vermeld in artikel 9.1.1, door het Vlaamse Gewest te worden aanvaard."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-fec35aa385277d88b870c83e","versionId":"1462755","versionStart":"2023-01-08","quote":"Onverminderd het eerste lid voldoet elk energiehuis om als kredietbemiddelaar of kredietgever als vermeld in artikel 9.1.1, 1°, op te treden minstens aan de volgende voorwaarden:"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-fec35aa385277d88b870c83e","versionId":"1462755","versionStart":"2023-01-08","quote":"1° het beschikt over rechtspersoonlijkheid;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-fec35aa385277d88b870c83e","versionId":"1462755","versionStart":"2023-01-08","quote":"2° het beschikt over de nodige expertise en kritische capaciteit op technisch, juridisch, financieel en boekhoudkundig vlak;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-fec35aa385277d88b870c83e","versionId":"1462755","versionStart":"2023-01-08","quote":"3° het kan werken volgens het derde-investeerderprincipe en fungeren als lokale ESCO in het kader van de financiering van tussenkomsten voor de door de Vlaamse Regering vastgestelde doelgroep;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-fec35aa385277d88b870c83e","versionId":"1462755","versionStart":"2023-01-08","quote":"4° het kan de sociale begeleiding van de door de Vlaamse Regering vastgestelde doelgroep garanderen."}],"actor":{"text":"Energy house acting as credit intermediary or lender","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"action":{"text":"Have legal personality, technical/legal/financial/accounting expertise and critical capacity, ability to work on third-investor principle and act as local ESCO, and guarantee social guidance for specified target group.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Acting as intermediary or lender referred to in article 9.1.1 point 1.","evidenceIds":["e1","e2","e3","e4","e5","e6"]}],"limitations":["Article 9.1.2. Verify additional government acceptance conditions and credit regulation.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-fdc75573-bd07-47c7-adf6-06d790b44e8e

- inputSha256: `8990500d4f1d10e3d5e1fff430e43583a4fa6a60866e01b9fdc34f663ce56623`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-3be37fe8d318094b3eb6b285 (context), flemish-energy-decree-2009/p-56f2839887e9011e3d142b90 (cited), flemish-energy-decree-2009/p-b86f0832fea0985b8fe38738 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fdc75573-bd07-47c7-adf6-06d790b44e8e","kind":"financial","title":"Direct-line levy indexation for specified customers","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-56f2839887e9011e3d142b90","versionId":"1507434","versionStart":"2025-01-01","quote":"§ 2. In afwijking van paragraaf 1 wordt het tarief voor een directe lijn die de grenzen van de eigen site overschrijdt en waar de afnemer aangesloten is op hoogspanning of in eilandwerking is als vermeld in artikel 14.3.2, 3°, geïndexeerd aan de hand van het gewogen gemiddelde van het gedeelte van het elektriciteitsdistributienettarief per kilowattuur voor afname dat is toegewezen voor de financiering van de openbaredienstverplichtingen dat van toepassing is op zij die rechtstreeks aangesloten zijn op de transformatoren tussen het hoogspanningsnet en het middenspanningsnet."}],"actor":{"text":"Authority applying specified direct-line tariff","evidenceIds":["e1"]},"action":{"text":"Index tariff using weighted average of per-kWh electricity distribution withdrawal tariff component allocated to financing public-service obligations applicable to customers directly connected to high-to-medium-voltage transformers.","evidenceIds":["e1"]},"conditions":[{"text":"Direct line crosses own-site boundary; customer connected at high voltage or in island operation.","evidenceIds":["e1"]}],"limitations":["Article 14.3.3. assigned blocks 2–2. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-2810816b518b890a08cd77e2 (cited by lk-028cb308-2d55-49ea-855d-4c5ea73d391a, lk-5adfac94-4fe9-4ad8-bc0d-1741d9e40cf1)

```text
Internationale organisaties en Europese instellingen die op basis van een zetelakkoord of een verdrag in België van belastingen op hun officieel gebruik zijn vrijgesteld, en die in de loop van het heffingsjaar volgens het toegangsregister titularis waren van een afnamepunt als vermeld in artikel 14.1.1, worden vrijgesteld van de heffing, vermeld in deze titel.
De organisaties en instellingen, vermeld in het eerste lid, kunnen bij de toegangshouder van het afnamepunt de terugbetaling vragen van de bij hen, conform artikel 14.2.2, § 1, door de toegangshouder van het afnamepunt geïnde bedragen. Indien die toegangshouder dat bedrag op basis van de procedure, vermeld in artikel 14.2.2, § 2, al ten gunste van het Energiefonds heeft doorgestort, dan wordt het verschil door hem in mindering gebracht van het bedrag van de heffing dat de toegangshouder op de volgende vervaldatum moet storten.
De Vlaamse Regering kan nadere regels vastleggen met betrekking tot de procedure voor de teruggave of verrekening, vermeld in het tweede lid.
```

### flemish-energy-decree-2009 p-504bc532561cc058cf0dbe8c (cited by lk-028cb308-2d55-49ea-855d-4c5ea73d391a, lk-5adfac94-4fe9-4ad8-bc0d-1741d9e40cf1)

```text
§ 1. Tenzij dit decreet in een specifieke toezichthouder voorziet, worden de personeelsleden die bevoegd zijn om toezicht uit te oefenen op de naleving van de bepalingen van dit decreet en de uitvoeringsbesluiten ervan en om de niet-naleving hiervan vast te stellen in een verslag van vaststelling, aangeduid door de Vlaamse Regering.
```

### flemish-energy-decree-2009 p-9723766962829dff467316c9 (context by lk-028cb308-2d55-49ea-855d-4c5ea73d391a)

```text
§ 2. De Vlaamse Regering wijst de bepalingen van dit decreet aan waarvoor de personeelsleden, vermeld in paragraaf 1, bevoegd zijn.
```

### flemish-energy-decree-2009 p-33aa0f1a8e0abe7401267136 (context by lk-1ce016eb-f9e2-4c6a-9f4b-5fa353ca4d1f)

```text
De elektriciteitsdistributienetbeheerder in wiens geografisch gebied de directe lijn, vermeld in artikel 14.3.1, gelegen is, meet de elektriciteit die op jaarbasis in de directe lijn geïnjecteerd wordt. De Vlaamse Regering kan nadere regels bepalen aangaande hoe die elektriciteit wordt gemeten.
De elektriciteitsdistributienetbeheerder, vermeld in het eerste lid, zorgt ervoor dat voor een nieuwe toegelaten directe lijn als vermeld in artikel 4.5.1, § 2, in gebruik wordt genomen, ze wordt uitgerust met een meter die toelaat de elektriciteit die in de directe lijn geïnjecteerd wordt te meten als vermeld in dit hoofdstuk. De Vlaamse Nutsregulator bezorgt de elektriciteitsdistributienetbeheerders de nodige informatie om die installatie mogelijk te maken. De kost van deze meter en de plaatsing ervan is ten laste van de beheerder van de directe lijn.
De elektriciteitsdistributienetbeheerders, vermeld in het eerste lid, melden voor 1 februari van het jaar dat volgt op het heffingsjaar aan de Vlaamse Belastingdienst voor elke directe lijn die in hun gebied ligt als vermeld in artikel 14.3.1, de hoeveelheid elektriciteit die gedurende het vorige kalenderjaar in die lijn werd geïnjecteerd.
```

### flemish-energy-decree-2009 p-e369fce7f9dc173e60a4808b (cited by lk-1ce016eb-f9e2-4c6a-9f4b-5fa353ca4d1f)

```text
§ 1. De Vlaamse Regering kan regelluwe zones vaststellen waarbinnen in afwijking van de door of krachtens titel IV, IV/1, VII, IX, XI, vastgestelde bepalingen binnen een bepaald kader en binnen een beperkt geografisch afgebakend gebied tijdelijk kan worden geëxperimenteerd met een andere toepassing dan de door of krachtens die bepalingen vastgelegde regels. Indien het een afwijking betreft van de door of krachtens titel IV vastgestelde bepalingen, dan wint de Vlaamse Regering hierbij het advies in van de Vlaamse Nutsregulator.
De Vlaamse Regering kan categorieën van regelluwe zones bepalen. De Vlaamse Regering stelt de voorwaarden vast waaronder dan binnen een dergelijke regelluwe zone voor een bepaald doel wordt opgetreden en bepaalt van welke bepalingen mag worden afgeweken. De Vlaamse Regering kan voor de toepassing in die zones echter geen bepalingen aannemen of afwijkingen toestaan die strijdig zijn met artikel 4.1.7 tot en met artikel 4.1.8/1, of met de verplichtingen van Europese richtlijnen, verordeningen en besluiten.
```

### flemish-energy-decree-2009 p-14c6e3d9ff649aeca3c50e1b (cited by lk-1ce016eb-f9e2-4c6a-9f4b-5fa353ca4d1f)

```text
§ 2. De Vlaamse Regering legt de voorwaarden vast waaraan een project moet voldoen om in aanmerking te komen voor de erkenning als regelluwe zone. De Vlaamse Regering legt de procedure en de voorwaarden voor de aanvraag en voor de erkenning als regelluwe zone vast.
De Vlaamse Regering legt de voorwaarden voor de schorsing of intrekking van de erkenning als regelluwe zone vast.
```

### flemish-energy-decree-2009 p-e8e8ad12db72c133fe4a08f4 (context by lk-1ce016eb-f9e2-4c6a-9f4b-5fa353ca4d1f)

```text
§ 3. Voor zover er door dit decreet niet van wordt afgeweken zijn de bepalingen van artikel III.119 tot en met III.122 van het Bestuursdecreet van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-dfe2f351bd4dd0d3d8658448 (context by lk-3d057073-1418-4cb0-9969-c4b6552b126e, lk-e7b59cfb-1247-4cfb-a284-e466f9b9ba0b)

```text
§ 2. Elke toegangshouder bezorgt uiterlijk de twintigste dag van elke maand aan de Vlaamse Belastingdienst een overzicht van de ten laste van de afnemers aangerekende heffingen die hij in de loop van de vorige maand heeft geboekt.
Het model en de wijze van indienen van dit overzicht wordt door de Vlaamse Regering vastgesteld maar bevat minstens:
1° de benaming van de toegangshouder;
2° zijn maatschappelijke zetel en exploitatiezetel;
3° de personalia van de persoon die instaat voor de inning en de storting van de heffing.
De toegangshouder stort uiterlijk de dertigste dag van elke maand de in de vorige maand geïnde heffingen ten gunste van het Energiefonds op de rekening van de Vlaamse Belastingdienst.
```

### flemish-energy-decree-2009 p-ad8261f934ec6cc278ea44e9 (cited by lk-3d057073-1418-4cb0-9969-c4b6552b126e)

```text
§ 3. Om rekening te houden met de heffingen die hem niet volledig gestort zouden worden door afnemers, mag elke toegangshouder een forfait van 0,5 procent afhouden van de heffingen die in rekening worden gebracht op de afrekeningsfacturen en slotfacturen.
Bij de jaarlijkse afsluiting van de rekeningen, uiterlijk zes maanden later, deelt de toegangshouder aan de Vlaamse Belastingdienst het bedrag van de boekhoudkundig geregistreerde niet-invorderbare schuldvorderingen van de heffing mee dat betrekking heeft op de leveringen onderworpen aan deze heffing.
Als het totaal bedrag van de niet-invorderbare schuldvorderingen hoger is dan het jaarlijks bedrag van het forfait bedoeld in het eerste lid, wordt het verschil door de toegangshouder in mindering gebracht van het bedrag van de heffing dat de toegangshouder op de volgende vervaldatum moet storten.
Als het totaal bedrag van de niet-invorderbare schuldvorderingen lager is dan het jaarlijks bedrag van het forfait bedoeld in het eerste lid, wordt het verschil door de toegangshouder opgeteld bij het bedrag van de heffing dat de toegangshouder op de volgende vervaldatum moet storten.
```

### flemish-energy-decree-2009 p-c6cf87c17d29888d8de1e246 (context by lk-3d057073-1418-4cb0-9969-c4b6552b126e)

```text
§ 1. Het VEKA houdt een databank voor premies en subsidies bij. In die databank worden gegevens bewaard en verwerkt die noodzakelijk zijn voor de voorbereiding, ondersteuning, monitoring en evaluatie van het Vlaamse energie- en klimaatbeleid, voor de aanvraag, toekenning of weigering, uitbetaling en terugvordering van de door of krachtens dit decreet ingevoerde premies en subsidies, voor de correcte toepassing van de voorschriften die op die premies en subsidies van toepassing zijn, voor het voorkomen, detecteren en vaststellen van energiefraude, en om te voldoen aan de rapporteringsverplichtingen die op de diensten van de Vlaamse overheid rusten. Die gegevens omvatten persoons- en identificatiegegevens van natuurlijke personen en rechtspersonen die een dergelijke premie of subsidie aanvragen of hebben aangevraagd, en gegevens over de investeringen waarvoor een premie of subsidie werd aangevraagd en verkregen. De Vlaamse Regering bepaalt binnen die grenzen welke gegevens van welke natuurlijke personen en rechtspersonen in de databank worden bijgehouden, verwerkt, doorgestuurd en opgenomen. Voor de unieke identificatie van de betrokkene kan het ondernemingsnummer, het rijksregisternummer of het BIS-nummer opgevraagd en verwerkt worden in het kader van de behandeling van premie- of subsidieaanvragen.
De databank, vermeld in het eerste lid, heeft de volgende doelstellingen:
1° de voorbereiding en uitvoering van het Vlaamse energie- en klimaatbeleid ondersteunen, en dat beleid monitoren en evalueren;
2° voldoen aan de rapporteringsvereisten voor energie en klimaat die in de federale, gewestelijke en Europese regelgeving zijn opgenomen;
3° de Vlaamse en Europese doelstellingen voor energie- en klimaatbeleid monitoren;
4° data over energie en klimaat voor communicatie en sensibilisering ter beschikking stellen;
5° data aanleveren voor beleidsmatig wetenschappelijk onderzoek rond energie en klimaat;
6° informatie ter beschikking stellen om informatievragen rond energie, klimaat, premies en subsidies te beantwoorden;
7° aangevraagde en toegekende premies en subsidies controleren;
8° informatie ter beschikking stellen om natuurlijke personen en rechtspersonen actief te kunnen informeren over premies en subsidies;
9° energiefraude opsporen en detecteren.
```

### flemish-energy-decree-2009 p-ae08539b4afa946bf68373d8 (context by lk-5adfac94-4fe9-4ad8-bc0d-1741d9e40cf1)

```text
§ 2. De tegemoetkomingen die ter uitvoering van deze titel worden toegekend aan kleine of middelgrote ondernemingen, kunnen maximaal 50 % van de in aanmerking komende kosten bedragen.
Als de onderneming een grote onderneming is, kunnen die tegemoetkomingen maximaal 40 % van de in aanmerking komende kosten bedragen.
De Vlaamse Regering past die maximumpercentages aan overeenkomstig de percentages die opgenomen zijn in de Europese kaderregeling inzake staatssteun ten behoeve van het milieu.
Alleen de extra investeringen die noodzakelijk zijn voor het verwezenlijken van de milieudoeleinden worden in aanmerking genomen, exclusief de voordelen van een eventuele capaciteitsverhoging, de kostenbesparingen gedurende de eerste vijf jaar van de gebruiksduur van de investeringen en de extra bijproducten gedurende diezelfde periode. Gestrande kosten komen niet in aanmerking.
```

### flemish-energy-decree-2009 p-0506af4db383af3b72bca235 (cited by lk-75045854-28a0-4f66-9c33-e91bba289a40, lk-ab3c253d-552b-40cb-a59a-8d9028da2711)

```text
§ 3. De Vlaamse Nutsregulator stelt de indienings- en goedkeuringsprocedure voor de tariefvoorstellen op met akkoord van en in samenspraak met de distributienetbeheerders. Bij gebrek aan een akkoord is de procedure als volgt:
1° de distributienetbeheerder dient binnen dertig dagen op voorstel van de Vlaamse Nutsregulator zijn tariefvoorstel in voor het volgende jaar in de vorm van het rapporteringsmodel dat de Vlaamse Nutsregulator vaststelt overeenkomstig artikel 4.1.32, § 1, 1° ;
2° de distributienetbeheerder bezorgt het tariefvoorstel in één exemplaar met een aangetekende brief aan de Vlaamse Nutsregulator of geeft het af tegen ontvangstbewijs. De distributienetbeheerder bezorgt tegelijk een elektronische versie van het tariefvoorstel dat de Vlaamse Nutsregulator kan bewerken;
3° binnen vijftien dagen na de ontvangst van het tariefvoorstel bevestigt de Vlaamse Nutsregulator aan de distributienetbeheerder met een aangetekende brief of door afgifte tegen ontvangstbewijs, alsook per e-mail, dat het dossier volledig is of bezorgt de distributienetbeheerder een lijst van aanvullende inlichtingen of vragen die de distributienetbeheerder moet verstrekken of beantwoorden. Binnen vijftien dagen na ontvangst van de voormelde lijst, verstrekt de distributienetbeheerder de gevraagde aanvullende inlichtingen, antwoorden en, in voorkomend geval, een aangepast tariefvoorstel met een aangetekende brief of door afgifte tegen ontvangstbewijs, en tegelijk op elektronische wijze aan de Vlaamse Nutsregulator. De onder dit punt vermelde procedure tot bekomen van bijkomende inlichtingen kan herhaald worden indien de Vlaamse Nutsregulator dit nuttig acht;
4° binnen vijftien dagen na ontvangst van het tariefvoorstel, vermeld in punt 2°, of, in voorkomend geval, binnen vijftien dagen na ontvangst van de laatste antwoorden en de laatste aanvullende inlichtingen en, in voorkomend geval, een aangepast tariefvoorstel, van de distributienetbeheerder, vermeld in punt 3°, brengt de Vlaamse Nutsregulator de distributienetbeheerder met een aangetekende brief of door afgifte tegen ontvangstbewijs, en tegelijk op elektronische wijze op de hoogte van zijn ontwerp van beslissing over het tariefvoorstel in kwestie. Ingeval de Vlaamse Nutsregulator in zijn ontwerp beslist tot weigering van het tariefvoorstel geeft de Vlaamse Nutsregulator op gemotiveerde wijze aan welke punten de distributienetbeheerder moet aanpassen overeenkomstig de tariefmethodologie om een beslissing tot goedkeuring van de Vlaamse Nutsregulator te verkrijgen;
5° als de Vlaamse Nutsregulator een ontwerp van beslissing tot weigering van het tariefvoorstel aan de distributienetbeheerder bezorgt, kan de distributienetbeheerder binnen vijftien dagen na ontvangst van dat ontwerp van beslissing zijn bezwaren daarover meedelen aan de Vlaamse Nutsregulator. Die bezwaren worden afgegeven tegen ontvangstbewijs of met een aangetekende brief verzonden aan de Vlaamse Nutsregulator, en tegelijk op elektronische wijze. De distributienetbeheerder kan binnen vijftien dagen na ontvangst van het ontwerp van beslissing tot weigering van het tariefvoorstel, zijn aangepaste tariefvoorstel in één exemplaar met een aangetekende brief of door afgifte met ontvangstbewijs aan de Vlaamse Nutsregulator bezorgen. De distributienetbeheerder bezorgt tegelijk een elektronische kopie aan de Vlaamse Nutsregulator. Binnen vijftien dagen nadat de Vlaamse Nutsregulator het ontwerp van de beslissing over het tariefvoorstel of, in voorkomend geval, binnen vijftien dagen na ontvangst van de bezwaren en in voorkomend geval het aangepaste tariefvoorstel, heeft verzonden, brengt de Vlaamse Nutsregulator de distributienetbeheerder met een aangetekende brief of door afgifte tegen ontvangstbewijs, alsook elektronisch, op de hoogte van zijn beslissing tot goedkeuring of weigering van het in voorkomend geval aangepaste tariefvoorstel;
6° als de distributienetbeheerder zijn verplichtingen niet nakomt binnen de termijnen, vermeld in de punten 1° tot 5°, of als de Vlaamse Nutsregulator een beslissing heeft genomen tot weigering van het tariefvoorstel of tot weigering van het aangepaste tariefvoorstel, zijn voorlopige tarieven die de Vlaamse Nutsregulator oplegt, van kracht, tot de distributienetbeheerder zijn verplichtingen, vermeld in de punten 1° tot 5°, alsnog is nagekomen, tot alle rechtsmiddelen van de distributienetbeheerder of van de Vlaamse Nutsregulator zijn uitgeput, of tot over de twistpunten tussen de Vlaamse Nutsregulator en de distributienetbeheerder een akkoord wordt bereikt. De Vlaamse Nutsregulator is bevoegd om te besluiten tot passende compenserende maatregelen als de definitieve tarieven afwijken van de voorlopige tarieven.
```

### flemish-energy-decree-2009 p-1fc515686d71589290e77db1 (cited by lk-75045854-28a0-4f66-9c33-e91bba289a40, lk-ab3c253d-552b-40cb-a59a-8d9028da2711)

```text
§ 4. Onverminderd de mogelijkheid van de Vlaamse Nutsregulator om de tarieven gedurende de reguleringsperiode te allen tijde en in afwijking van de termijnen uit de procedure, vermeld in paragraaf 3, op eigen initiatief te wijzigen, kan een distributienetbeheerder, voor zover dat strikt noodzakelijk wordt geacht, binnen de reguleringsperiode een gemotiveerde vraag tot herziening van zijn tarieven ter goedkeuring voorleggen aan de Vlaamse Nutsregulator. Het gemotiveerd verzoek tot herziening van de tarieven houdt rekening met de tariefmethodologie, zonder de integriteit van de bestaande tariefstructuur te wijzigen. Het gemotiveerd verzoek tot herziening van de tarieven wordt door de distributienetbeheerder ingediend en door de Vlaamse Nutsregulator behandeld overeenkomstig de geldende procedure, vermeld in paragraaf 3.
```

### flemish-energy-decree-2009 p-4baca40bc815c9d976cf0f70 (context by lk-75045854-28a0-4f66-9c33-e91bba289a40)

```text
§ 5. Met inachtneming van de vertrouwelijkheid van informatie met een persoonlijk karakter of van commercieel gevoelige informatie met betrekking tot de distributienetbeheerders, leveranciers of de netgebruikers publiceert de Vlaamse Nutsregulator op zijn website, op een transparante wijze, de stand van zaken van de goedkeuringsprocedure van de tariefvoorstellen, de ontwerpen van tarifaire beslissingen en, in voorkomend geval, de goedgekeurde tariefvoorstellen die de distributienetbeheerders hebben ingediend.
De Vlaamse Nutsregulator publiceert de tarieven en hun motivering binnen drie werkdagen na hun goedkeuring op zijn website. De Vlaamse Nutsregulator houdt rekening met een redelijke implementatietermijn voor de leveranciers.
```

### flemish-energy-decree-2009 p-d916cead1eab083d5dce658a (context by lk-7a1206bc-1a44-46fc-9daa-a178c423c52a)

```text
§ 1. De Vlaamse Regering kan leningen verstrekken ter ondersteuning van investeringen in het kader van de bevordering van het rationeel energieverbruik of de woningkwaliteit, door:
1° via energiehuizen leningen aan niet-commerciële instellingen te verstrekken voor de financiering van investeringen in gebouwen;
2° het rechtstreeks verstrekken van deze leningen aan niet-commerciële instellingen.
De Vlaamse Regering kan de modaliteiten voor de leningen bepalen evenals de procedure voor aanvraag en toekenning.
De Vlaamse Regering kan voorwaarden koppelen aan het verkrijgen van een lening, zoals de opmaak van een energieprestatiecertificaat, het behalen van een minimaal energieprestatieniveau of het voldoen aan de elementaire veiligheids-, gezondheids- en woonkwaliteitsvereisten, vastgesteld met toepassing van artikel 3.1 van de Vlaamse Codex Wonen van 2021.
De Vlaamse Regering kan bij het verstrekken van de leningen, vermeld in het eerste lid, gebruikmaken van de diensten van het PMV/z-Leningen.
```

### flemish-energy-decree-2009 p-2e55f9ff5c354597b7e657cc (cited by lk-7a1206bc-1a44-46fc-9daa-a178c423c52a)

```text
§ 2. De Vlaamse Regering bepaalt de minimale voorwaarden waaraan de energiehuizen, vermeld in § 1, eerste lid, 1°, dienen te voldoen. Tussen het Vlaamse Gewest en elke energiehuis wordt een samenwerkingsovereenkomst gesloten. De Vlaamse Regering kan een tegemoetkoming geven in de personeels- en werkingskosten van de energiehuizen.
```

### flemish-energy-decree-2009 p-1cdbd8cded5838463b086d65 (context by lk-7a1206bc-1a44-46fc-9daa-a178c423c52a)

```text
§ 3. ...
```

### flemish-energy-decree-2009 p-71790c4164a455d6318b777b (context by lk-93c0fb26-a348-4bd0-8dcb-26af2cac4681)

```text
§ 2. Met inachtneming van de ter zake geldende grondwettelijke regelen bepaalt de Vlaamse Regering het tarief van de retributie alsook de wijze waarop en de instantie waardoor de retributie wordt geïnd.
```

### flemish-energy-decree-2009 p-4d75801e13e1667bd954725a (cited by lk-93c0fb26-a348-4bd0-8dcb-26af2cac4681)

```text
§ 3. De retributie is hoofdelijk verschuldigd door de verslaggever of de energiedeskundige. De retributie moet binnen de door de Vlaamse Regering bepaalde termijn worden betaald aan de door de Vlaamse Regering aangewezen ontvangers.
```

### flemish-energy-decree-2009 p-0762a7d99d7c7b4f4bcbe22c (context by lk-93c0fb26-a348-4bd0-8dcb-26af2cac4681)

```text
§ 1. Het VEKA berekent en actualiseert minstens jaarlijks de onrendabele toppen volgens een procedure en methode die door de Vlaamse Regering wordt vastgelegd, als vermeld in § 3. De Vlaamse Regering bepaalt in dit kader de verschillende categorieën waarvoor een onrendabele top wordt berekend en houdt daarbij minstens rekening met de gehanteerde technologievorm, de vermogensklasse en de gebruikte brandstof.
De onrendabele toppen worden berekend voor representatieve projectcategorieën. De Vlaamse Regering legt deze representatieve projectcategorieën vast. De Vlaamse Regering kan ook niet-representatieve projectcategorieën vastleggen waarvoor per project een specifieke onrendabele top wordt bepaald.
De onrendabele toppen worden berekend voor nieuwe projecten die certificaten kunnen ontvangen op grond van artikel 7.1.1, § 2, of artikel 7.1.2, § 2, volgens een methodiek die de Vlaamse Regering vastlegt, als vermeld in § 4.
De onrendabele toppen worden ook berekend voor lopende projecten voor de periode dat ze certificaten kunnen ontvangen op grond van artikel 7.1.1, § 1, vierde en vijfde lid, en § 2 of § 3 of artikel 7.1.2, § 2 of § 3, volgens een methodiek die de Vlaamse Regering vastlegt, als vermeld in § 4.
Op basis van de onrendabele toppen berekent het VEKA telkens ook de overeenstemmende bandingfactoren.
De bandingfactoren die van toepassing zijn worden zowel voor nieuwe als voor lopende projecten aangepast als de geactualiseerde bandingfactor meer dan 2 % afwijkt van de bandingfactor die van toepassing is.
De geactualiseerde bandingsfactoren voor lopende projecten en voor nieuwe projecten met een startdatum vanaf 1 augustus tot en met 31 december van het lopende kalenderjaar zijn één maand na de actualisering van toepassing.
Het VEKA deelt minstens een keer per jaar en dit in elk geval voor 30 juni het rapport met de berekening van de onrendabele toppen en overeenstemmende bandingfactoren voor de representatieve en niet-representatieve projectcategorieën, bedoeld in het tweede lid mee aan de Vlaamse Regering en aan de minister.
De Vlaamse Regering legt de procedure vast voor aanpassing van de nieuwe banding factoren op basis van het rapport, meegedeeld aan de Vlaamse Regering en de minister.
Voor relevante technologieën en projecten die buiten de vastgestelde representatieve projectcategorieën vallen, legt het VEKA ook een voorstel voor op basis van een berekening van de onrendabele top en de bandingfactor. Daarbij legt het VEKA op basis van het verwachte aantal toe te kennen certificaten een analyse voor van de verwachte impact op de certificatenmarkt en de certificatenverplichting.
```

### flemish-energy-decree-2009 p-11c1666eff56d1bbe1a20e1a (context by lk-9972e52d-3d6c-4c75-9e44-4c104986450e)

```text
§ 3. De Vlaamse Regering kan uitzonderingen bepalen op de verplichtingen, vermeld in paragraaf 1 en paragraaf 2.
```

### flemish-energy-decree-2009 p-ece2138c7fba1978dc5c6c4a (cited by lk-9972e52d-3d6c-4c75-9e44-4c104986450e)

```text
§ 4. De Vlaamse Regering kan de voorwaarden bepalen waaraan de onderdelen van de elektrische installatie, zoals de oplaadpunten, leidingen, goten, aansluiting en hoofdschakelen verdeelbord, moeten voldoen.
```

### flemish-energy-decree-2009 p-83fd66b81172fddba6f832a4 (context by lk-9972e52d-3d6c-4c75-9e44-4c104986450e)

```text
§ 1. De Vlaamse Regering kan de deelname aan examens of opleidingen afhankelijk stellen van de betaling van een retributie.
```

### flemish-energy-decree-2009 p-fc5712f058a013e3bd118ede (context by lk-ab3c253d-552b-40cb-a59a-8d9028da2711)

```text
§ 2. De Vlaamse Nutsregulator onderzoekt het tariefvoorstel, beslist over de goedkeuring ervan en deelt zijn gemotiveerde beslissing mee aan de distributienetbeheerder met inachtneming van de indienings- en goedkeuringsprocedure voor de tariefvoorstellen.
```

### flemish-energy-decree-2009 p-d32ff53954b9b758119f4f10 (context by lk-b072a4b7-6159-450d-9693-7d29d29119a4)

```text
§ 1. De Vlaamse Regering kan leningen verstrekken ter ondersteuning van investeringen in het kader van de bevordering van het rationeel energieverbruik of de woningkwaliteit, door:
1° via energiehuizen leningen aan coöperatieve vennootschappen te verstrekken voor de financiering van investeringen in gebouwen;
2° het rechtstreeks verstrekken van deze leningen aan coöperatieve vennootschappen.
De Vlaamse Regering kan de modaliteiten voor de leningen bepalen evenals de procedure voor aanvraag en toekenning.
De Vlaamse Regering kan voorwaarden koppelen aan het verkrijgen van een lening, zoals de opmaak van een energieprestatiecertificaat , het behalen van een minimaal energieprestatieniveau of het voldoen aan de elementaire veiligheids-, gezondheids- en woonkwaliteitsvereisten, vastgesteld met toepassing van artikel 3.1 van de Vlaamse Codex Wonen van 2021.
De Vlaamse Regering kan bij het verstrekken van de leningen, vermeld in het eerste lid, gebruikmaken van de diensten van het PMV/z-Leningen.
```

### flemish-energy-decree-2009 p-132f4121102cbf2aa97c9bf7 (cited by lk-b072a4b7-6159-450d-9693-7d29d29119a4)

```text
§ 2. De Vlaamse Regering bepaalt de minimale voorwaarden waaraan de energiehuizen, vermeld in § 1, eerste lid, 1°, dienen te voldoen. Tussen het Vlaamse Gewest en elke energiehuis wordt een samenwerkingsovereenkomst gesloten. De Vlaamse Regering kan een tegemoetkoming geven in de personeels- en werkingskosten van de energiehuizen.
```

### flemish-energy-decree-2009 p-b589f9b92863daad79e3ee96 (context by lk-b072a4b7-6159-450d-9693-7d29d29119a4)

```text
§ 3. ...
```

### flemish-energy-decree-2009 p-676f6c7ad2801aa2cc389340 (context by lk-b2e1f7af-e92b-4290-9cac-ddca7e07993f)

```text
§ 1. De aanleg en het beheer van een privédistributienet is principieel verboden.
```

### flemish-energy-decree-2009 p-73c4159b553688da0b29791b (cited by lk-b2e1f7af-e92b-4290-9cac-ddca7e07993f)

```text
§ 2. In afwijking van paragraaf 1 is de aanleg en het beheer van volgende privédistributienetten toegelaten :
1° privédistributienetten waarbij de distributie van elektriciteit of aardgas een inherent en ondergeschikt karakter heeft ten opzichte van het geheel van diensten die door de beheerder van het privédistributienet aan de achterliggende afnemer worden geleverd, zoals bij garageverhuur, bij verhuur van een studentenkamer, een verblijfplaats in een recreatie- of vakantiepark, een kamer in een rusthuis, de terbeschikkingstelling van een standplaats bij markten, evenementen en kermissen;
2° laadpunten voor voertuigen.
Een privédistributienet kan een openbare weg, waterloop, treinspoor of ander openbaar domein alleen kruisen als hiertoe toestemming van de distributienetbeheerder verkregen is. De netbeheerder beslist over de toestemming binnen een termijn van zestig dagen na ontvangst van de aanvraag. Als de netbeheerder oordeelt dat de toetsing van de aanvraag aan de voorwaarden uit dit hoofdstuk moeilijk tijdig uit te voeren is, dan deelt de netbeheerder aan de aanvrager mee dat de termijn van zestig dagen verlengd wordt tot een termijn van negentig dagen. De verlengingsbeslissing vermeldt de reden of de redenen voor het uitstel.
Als door de aanleg van een privédistributienet het openbaar domein of een gemeenteweg moet worden doorkruist, zijn de procedure en de voorwaarden, vermeld in artikel 4.1.27 en artikel 4.1.28, van overeenkomstige toepassing. De procedure kan door de beheerder van het privédistributienet pas worden aangevat als de toelating van de distributienetbeheerder, vermeld in het tweede lid, verworven is.
```

### flemish-energy-decree-2009 p-e3eaad15925407f74be605a1 (context by lk-b2e1f7af-e92b-4290-9cac-ddca7e07993f)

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

### flemish-energy-decree-2009 p-e34a3c7201ca98ee7888c183 (context by lk-e6af6767-061b-4590-a124-ef6efdc9d085)

```text
§ 2. De Vlaamse Regering legt de nadere toepassingsregels en procedures vast voor de vorm, de inhoud, de aanvraag en de toekenning van de garanties van oorsprong, en voor de meting, bepaling en controle van de geproduceerde hoeveelheid elektriciteit, gas, warmte of koude waarvoor de garanties van oorsprong worden toegekend.
§ 2/1. De Vlaamse Regering kan uitzonderingen vastleggen voor de toekenning van garanties van oorsprong, afhankelijk van een minimumcapaciteit van de productie-installatie, het ontvangen van financiële steun en het al dan niet verbruiken van energie ter plaatse op de site van opwekking.
```

### flemish-energy-decree-2009 p-66a0edf05becc1915f8f41a8 (cited by lk-e6af6767-061b-4590-a124-ef6efdc9d085)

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

### flemish-energy-decree-2009 p-3684105e16f48011aa3ed40a (context by lk-e6af6767-061b-4590-a124-ef6efdc9d085)

```text
§1. De Vlaamse Regering kan de natuurlijke persoon of rechtspersoon die de eigenaar, erfpachter of opstalhouder van een gebouw is, verplichten om op een deel of het geheel van de dakoppervlakte fotovoltaïsche zonnepanelen te installeren. De Vlaamse Regering kan met betrekking tot die verplichting de nadere modaliteiten vastleggen met betrekking tot het te installeren vermogen, de technische vereisten en de randvoorwaarden met betrekking tot de termijn waarbinnen de plaatsing ervan gebeurt.
De verplichting, vermeld in het eerste lid, is dan van toepassing op de eigenaar, erfpachter of opstalhouder van gebouwen met op jaarbasis een afgenomen brutohoeveelheid elektriciteit van meer dan 1 GWh.
In afwijking van het tweede lid is de verplichting, vermeld in het eerste lid, van toepassing op gebouwen van publieke organisaties met op jaarbasis een afgenomen brutohoeveelheid elektriciteit met een drempelwaarde van minimaal 500 MWh. Tussen 1 januari 2023 en 31 december 2025 kan de Vlaamse Regering deze drempel waarde verlagen naar minimaal 250 MWh. Vanaf 1 januari 2026 geldt een drempel waarde van minimaal 100 MWh.
De Vlaamse Regering kan hierbij bepalen dat de verplichting, vermeld in het eerste lid, niet van toepassing is als het gemiddelde elektriciteitsverbruik van de drie voorafgaande kalenderjaren meer dan 10 procent lager is dan de verbruiken, vermeld in het tweede en derde lid. De Vlaamse Regering kan in afwijking hiervan bepalen dat de verplichting, vermeld in het eerste lid en tweede lid, van toepassing blijft als er in minstens een van de voorgaande drie kalenderjaren op het afnamepunt geen elektriciteitsverbruik is.
De Vlaamse Regering kan de voorwaarden bepalen waaronder fotovoltaïsche zonnepanelen niet in dienst genomen op de dakoppervlakte, andere vormen van hernieuwbare energie of participatie in een hernieuwbare-energieproject ook in aanmerking worden genomen voor het voldoen aan de verplichting, vermeld in het eerste lid.
De Vlaamse Regering kan uitzonderingen of een uitstel vaststellen voor de verplichting, vermeld in het eerste lid, voor gebouwen of delen van gebouwen, en kan daartoe de randvoorwaarden vastleggen. Het uitstel kan nooit meer dan vijf jaar bedragen vanaf het ingaan van het uitstel. De Vlaamse Regering kan in ieder geval uitzonderingen of een uitstel vaststellen voor de verplichting, vermeld in het eerste lid, voor gebouwen of delen van gebouwen die zullen worden gesloopt of waarvan het dak of een deel van het dak zal worden vervangen binnen een door de Vlaamse Regering te bepalen termijn. Het voormelde uitstel in geval van sloop van een gebouw of dakvervanging vervalt als de natuurlijke persoon of rechtspersoon die de eigenaar, erfpachter of opstalhouder is van een gebouw, niet binnen drie jaar na het ingaan van het uitstel een omgevingsvergunning voor stedenbouwkundige handelingen met betrekking tot sloop kan voorleggen, voor zover een omgevingsvergunning voor sloop is vereist, of niet binnen twee jaar na het ingaan van het uitstel een door een aannemer getekende offerte voor de vervanging van het dak kan voorleggen. Het voormelde uitstel in geval van sloop van een gebouw of dakvervanging vervalt ook als binnen vijf jaar na het ingaan van het uitstel dat aan de aanvrager is toegekend, het gebouw niet is gesloopt of het dak niet is vervangen.
```

### flemish-energy-decree-2009 p-f760941ee08764781a375518 (context by lk-e79327c9-8c70-4fe5-b5a3-4f1d4a3db3fd)

```text
De Vlaamse Regering wijst de personeelsleden aan die belast zijn met de controle en het onderzoek in verband met de toepassing van de heffing, bedoeld in titel XIV. Die personeelsleden zijn van rechtswege gemachtigd om bij de heffingsplichtigen en bij derden inlichtingen te nemen, gegevens op te zoeken en te verzamelen die kunnen leiden tot de juiste heffing ten laste van de heffingsplichtige. De heffingsplichtige of elke derde die over de gevraagde gegevens beschikt, is verplicht die inlichtingen te verstrekken op eenvoudig verzoek van de personeelsleden.
De personeelsleden zijn van rechtswege gemachtigd om bij de heffingsplichtige en bij derden alle boeken, stukken of registers op te vragen en in te kijken die kunnen leiden tot de juiste heffing ten laste van de heffingsplichtige. De heffingsplichtige of elke derde die over de gevraagde boeken, stukken of registers beschikt, is verplicht die voor te leggen op ieder verzoek van de personeelsleden. De personeelsleden kunnen de boeken, stukken of registers ter plaatse inkijken of meenemen tegen afgifte van een ontvangstbewijs.
De personeelsleden hebben toegang, na voorlegging van hun legitimatiebewijs en met een voorafgaande rechterlijke machtiging van de politierechtbank, tot de bedrijfslokalen van de heffingsplichtige om vaststellingen te kunnen doen die kunnen leiden tot de juiste heffing ten laste van de heffingsplichtige.
Alle inlichtingen, stukken, processen-verbaal, of akten die de personeelsleden in de uitoefening van hun functie ontdekken of krijgen, rechtstreeks of door tussenkomst van een bestuursdienst van de Staat, met inbegrip van de parketten en de griffies van de hoven en de rechtbanken, de administraties van de gemeenschappen en gewesten, de provincies en de gemeenten en de organen en de instellingen van openbaar nut, kunnen door het Vlaamse Gewest worden aangewend om de juiste heffing ten laste van de heffingsplichtige vast te stellen.
```

### flemish-energy-decree-2009 p-6744c877c597dc6bc96f64bd (cited by lk-e79327c9-8c70-4fe5-b5a3-4f1d4a3db3fd)

```text
De Vlaamse Regering kan voorwaarden vastleggen waaraan de opleidingsinstellingen voor de energiedeskundigen, de verslaggevers of de aannemers, vermeld in artikel 10.1.5, dienen te voldoen. De Vlaamse Regering kan ook voorwaarden vastleggen waaraan de lesgevers van een opleidingsinstelling moeten voldoen.
De Vlaamse Regering kan de procedure voor de erkenning van de opleidingsinstellingen en de procedure en voorwaarden voor de schorsing en intrekking van die erkenning vastleggen. De Vlaamse Regering kan ook kwaliteitseisen vastleggen voor de opleiding en de lesgevers en wijst de instantie aan die belast is met de controle op hun werkzaamheden.
De Vlaamse Regering kan tevens de inhoud van de door de erkende opleidingsinstellingen aan de energiedeskundigen, de verslaggevers en de aannemers te verstrekken opleidingen bepalen.
```

### flemish-energy-decree-2009 p-b0446014140a71b8450e00f3 (context by lk-e79327c9-8c70-4fe5-b5a3-4f1d4a3db3fd)

```text
De Vlaamse Regering zorgt voor een certificatieregeling voor aannemers van hernieuwbare energiesystemen en energie-efficientiesystemen, in ieder geval voor kleinschalige warmwaterketels en verwarmingsketels op biomassa, fotovoltaïsche en thermische systemen op zonne-energie, ondiepe geothermische systemen en warmtepompen en aannemers van daarmee verband houdende energiediensten.
De Vlaamse Regering legt de procedure voor de certificering en de procedure en voorwaarden voor de schorsing en intrekking van die certificering vast. De Vlaamse Regering legt ook de kwaliteitseisen vast en wijst de instantie aan die belast is met de controle op hun werkzaamheden.
De Vlaamse Regering erkent certificaten als gelijkwaardig die door andere lidstaten of andere gewesten overeenkomstig de criteria van de richtlijn 2009/28/EG zijn afgegeven.
```

### flemish-energy-decree-2009 p-f9cbe443d9dacc3d90df09df (context by lk-e7b59cfb-1247-4cfb-a284-e466f9b9ba0b)

```text
Abol,vaststelling de bij controle vastgestelde waarde van de equivalente boloppervlakte van de betreffende bestemming, in m².
```

### flemish-energy-decree-2009 p-7dde096b6596b4ea2102265b (cited by lk-e7b59cfb-1247-4cfb-a284-e466f9b9ba0b)

```text
§ 1. De heffing, vermeld in hoofdstuk I, wordt voor rekening van het Vlaamse Gewest geïnd door de toegangshouder van het afnamepunt via diens afrekeningsfacturen en slotfacturen.
Indien er gedurende een bepaalde kalendermaand voor een afnamepunt echter meerdere achtereenvolgende toegangshouders in het toegangsregister zijn opgenomen, dan wordt de heffing voor die maand pro rata temporis door elk van die toegangshouders aangerekend en geïnd.
De factuur die naar de afnemer wordt verstuurd, vermeldt de precieze vergoeding die de afnemer verschuldigd is en geldt als verzoek tot betaling van de verschuldigde heffing. De betalingstermijn bedraagt ten minste vijftien dagen en begint te lopen op de verzendingsdatum van het verzoek tot betaling.
§ 1/1. Voor het toepassen van het tarief, vermeld in artikel 14.1.2, eerste lid, 1°, brengt elke elektriciteitsdistributienetbeheerder tegen uiterlijk de vijftiende dag van elke maand en dit voor het eerst uiterlijk op 15 april 2018 iedere toegangshouder op de hoogte van het feit of er op het adres van de afnamepunten waarvoor die toegangshouder als dusdanig in het toegangsregister van die elektriciteitsdistributienetbeheerder staat geregistreerd op de eerste dag van de vorige maand minstens één natuurlijke persoon was gedomicilieerd.
In afwijking van eerste lid brengt elke elektriciteitsdistributienetbeheerder voor het toepassen van het tarief, vermeld in artikel 14.1.2, eerste lid, 1°, vanaf 1 januari 2019 tegen uiterlijk de eerste dag van elke maand iedere toegangshouder op de hoogte van het feit of er op het adres van de afnamepunten waarvoor die toegangshouder als dusdanig in het toegangsregister van die elektriciteitsdistributienetbeheerder staat geregistreerd op de eerste dag van de vorige maand minstens één natuurlijke persoon was gedomicilieerd.
De elektriciteitsdistributienetbeheerder doet voor de taak, vermeld in het eerste lid, een beroep op de gegevens uit een authentieke gegevensbron als vermeld in artikel 2, 2°, van het decreet van 18 juli 2008 betreffende het elektronische bestuurlijke gegevensverkeer. Hieronder wordt minstens verstaan de Kruispuntdatabank van de Sociale Zekerheid en het Rijksregister. De elektriciteitsdistributienetbeheerders bekomen van het Rijksregister voor die afnamepunten de NAW-gegevens, te weten naam, adres en woonplaats, en het rijksregisternummer en kunnen die gebruiken bij de volgende periodieke koppelingen met het Rijksregister. De Vlaamse Regering kan nadere regels bepalen met betrekking tot de procedure van bovenvermelde kennisgevingen.
Als een residentiële afnemer op basis van de gegevens, vermeld in het eerste lid, onterecht het tarief, vermeld in artikel 14.1.2, eerste lid, 1°, b, werd aangerekend, dan bezorgt de betrokken residentiële afnemer aan diens toegangshouder een bewijs waarin aangegeven is dat hij of een andere natuurlijke persoon op de eerste dag van de betrokken heffingsmaand op het adres van het afnamepunt gedomicilieerd was. De toegangshouder corrigeert de aanrekening van de heffing overeenkomstig en stuurt een correctie naar het toegangsregister.
```

### flemish-energy-decree-2009 p-7642a14ea9868ffd34a363b7 (context by lk-f0f3db2e-4e19-48ee-9a9d-b7fd789fdbaa)

```text
Het op ondernemingsniveau of vestigingsniveau verschuldigde bedrag van de door financieringssteun voor hernieuwbare energie en kwalitatieve warmte-krachtkoppeling ontstane kosten wordt beperkt tot 0,5% van de bruto toegevoegde waarde van de betrokken onderneming of vestiging, wanneer deze deel uitmaakt van een sector die een aanzienlijk risico loopt op delokalisatie, en tot 1% van de bruto toegevoegde waarde van de betrokken onderneming of vestiging, wanneer deze deel uitmaakt van een sector die risico loopt op delokalisatie. Dit houdt in dat in afwijking van artikel 7.1.10, § 3, en artikel 7.1.11, § 2/1, de factor Ev, vermeld in artikel 7.1.10, § 2, en artikel 7.1.11, § 2, wordt verminderd met 100% van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt van de betrokken onderneming of vestigingseenheid naar rato van de hoeveelheid elektriciteit die werd afgenomen op het afnamepunt gedurende de periode in het jaar n-1 waarvan de certificaatplichtige, vermeld in artikel 7.1.10, § 1, en artikel 7.1.11, § 1, toegangshouder was.
De Vlaamse Regering bepaalt de te volgen procedures, alsmede de modaliteiten en voorwaarden waaraan moet worden voldaan voor het verkrijgen van deze vermindering. De Vlaamse Regering maakt de toepassing van deze paragraaf afhankelijk van het storten van een bijdrage in het Energiefonds in het jaar n-1.
De Vlaamse Regering zorgt met toepassing van het eerste en het tweede lid en alleen als er op het federale niveau een gelijkaardige regeling bestaat, in het jaar N voor een verrekening of terugbetaling van een bedrag ter grootte van het door de federale overheid vastgestelde op ondernemingsniveau of vestigingsniveau in het jaar N-1 door die onderneming of vestiging verschuldigde en betaalde bedrag van de door financieringssteun voor hernieuwbare energie en kwalitatieve warmtekrachtkoppeling op federaal niveau ontstane kosten. De Vlaamse Regering stelt in het kader van die verrekening of terugbetaling echter een plafond vast van een percentage van het in het jaar n-1 in totaal verschuldigde bedrag, vermeld in het eerste lid, dat die verrekening of terugbetaling niet mag overschrijden.
```

### flemish-energy-decree-2009 p-fec35aa385277d88b870c83e (cited by lk-f0f3db2e-4e19-48ee-9a9d-b7fd789fdbaa)

```text
De Vlaamse Regering bepaalt de voorwaarden waaraan de energiehuizen moeten voldoen om in het kader van de taken, vermeld in artikel 9.1.1, door het Vlaamse Gewest te worden aanvaard.
Onverminderd het eerste lid voldoet elk energiehuis om als kredietbemiddelaar of kredietgever als vermeld in artikel 9.1.1, 1°, op te treden minstens aan de volgende voorwaarden:
1° het beschikt over rechtspersoonlijkheid;
2° het beschikt over de nodige expertise en kritische capaciteit op technisch, juridisch, financieel en boekhoudkundig vlak;
3° het kan werken volgens het derde-investeerderprincipe en fungeren als lokale ESCO in het kader van de financiering van tussenkomsten voor de door de Vlaamse Regering vastgestelde doelgroep;
4° het kan de sociale begeleiding van de door de Vlaamse Regering vastgestelde doelgroep garanderen.
```

### flemish-energy-decree-2009 p-ee9fc4812325e08dc7241f7a (context by lk-f0f3db2e-4e19-48ee-9a9d-b7fd789fdbaa)

```text
§ 1. Als er voor een gebouw EPB-eisen gelden volgens artikel 11.1.1, § 1, is de houder van de omgevingsvergunning voor stedenbouwkundige handelingen of de meldingsplichtige de aangifteplichtige.
Als een gebouw dat gebouwd moet worden of in aanbouw is, door de aangifteplichtige wordt vervreemd voor een EPB-aangifte is ingediend, of als de omgevingsvergunning voor stedenbouwkundige handelingen door de aangifte- plichtige wordt overgedragen voor een EPB-aangifte is ingediend, wordt respectievelijk de nieuwe eigenaar of de nieuwe houder van de omgevingsvergunning voor stedenbouwkundige handelingen de nieuwe aangifteplichtige als aan de volgende voorwaarden is voldaan:
1° op het moment van de vervreemding of overdacht van de omgevingsvergunning voor stedenbouwkundige handelingen is het gebouw nog niet voorlopig opgeleverd;
2° in de authentieke akte wordt vermeld dat de aangifteplicht wordt overgedragen en aan wie;
3° bij de authentieke akte wordt een tussentijds verslag overgedragen dat opgemaakt is door de verslaggever die door de oorspronkelijke aangifteplichtige is aangesteld, en dat is ondertekend door de verslaggever, de oorspronkelijke aangifteplichtige en de nieuwe aangifteplichtige. In het tussentijdse verslag worden alle maatregelen die uitgevoerd zijn of die uitgevoerd moeten worden om aan de EPB-eisen te voldoen, opgesomd en wordt vermeld wie voor de uitvoering van de verschillende maatregelen instaat;
4° de oorspronkelijke aangifteplichtige stelt de nodige gegevens van werken die door hem of in zijn opdracht zijn uitgevoerd, ter beschikking van de nieuwe aangifteplichtige om de definitieve EPB-aangifte op te stellen.
De Vlaamse Regering kan nadere regels bepalen voor de vaststelling van de vorm en de inhoud van het tussentijdse verslag, vermeld in het tweede lid, 3°.
```

### flemish-energy-decree-2009 p-3be37fe8d318094b3eb6b285 (context by lk-fdc75573-bd07-47c7-adf6-06d790b44e8e)

```text
§ 1. De heffing, vermeld in dit hoofdstuk, wordt van rechtswege met ingang van heffingsjaar 2020 jaarlijks op 1 januari geïndexeerd door het tarief, vermeld in artikel 14.3.2, te vermenigvuldigen met het gewogen gemiddelde van het elektriciteitsdistributienettarief per kilowattuur voor afname dat is toegewezen voor de financiering van de openbaredienstverplichtingen, dat per 1 januari van toepassing is, en te delen door het gewogen gemiddelde van het elektriciteitsdistributienettarief per kilowattuur voor afname dat is toegewezen voor de financiering van de openbaredienstverplichtingen dat op 31 december 2018 van toepassing was. De Vlaamse Nutsregulator stelt daarvoor de nodige gegevens ter beschikking aan de Vlaamse Belastingdienst.
```

### flemish-energy-decree-2009 p-56f2839887e9011e3d142b90 (cited by lk-fdc75573-bd07-47c7-adf6-06d790b44e8e)

```text
§ 2. In afwijking van paragraaf 1 wordt het tarief voor een directe lijn die de grenzen van de eigen site overschrijdt en waar de afnemer aangesloten is op hoogspanning of in eilandwerking is als vermeld in artikel 14.3.2, 3°, geïndexeerd aan de hand van het gewogen gemiddelde van het gedeelte van het elektriciteitsdistributienettarief per kilowattuur voor afname dat is toegewezen voor de financiering van de openbaredienstverplichtingen dat van toepassing is op zij die rechtstreeks aangesloten zijn op de transformatoren tussen het hoogspanningsnet en het middenspanningsnet.
```

### flemish-energy-decree-2009 p-b86f0832fea0985b8fe38738 (context by lk-fdc75573-bd07-47c7-adf6-06d790b44e8e)

```text
§ 3. Het gewogen gemiddelde, vermeld in paragraaf 1 en 2, wordt berekend door de optelsom van de getallen die bekomen worden door het van toepassing zijnde standaardtarief voor openbaredienstverplichtingen per netbeheerder te vermenigvuldigen met het aantal afnamepunten waarop dit tarief op de betreffende datum van toepassing is, te delen door het totale aantal afnamepunten in het Vlaamse Gewest die op de betreffende datum zijn aangesloten op het betrokken spanningsniveau.
```

