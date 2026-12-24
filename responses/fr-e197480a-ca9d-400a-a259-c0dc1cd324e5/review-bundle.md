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
  "seconds": 13.4,
  "detail": "run by the remote factory executor at c0b04d2bca33431c6f4c749c39a62bdf65973fb1"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.6,
  "detail": "run by the remote factory executor at c0b04d2bca33431c6f4c749c39a62bdf65973fb1"
 }
]
```

## lk-1d03b9ac-7087-448d-8b51-6aa666b3bead

- inputSha256: `22f51a812b611316f8f66761d643af0820e4d0f21a8d5b707a6318ad09a99519`
- dependencyDigests: `{}`
- passages: pc124-wage-scales-cao-binding-2015-04-10/p-5872aa79f2686d24bb20b939 (context), pc124-wage-scales-cao-binding-2015-04-10/p-e2b8c5b88e47eeee9a034075 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-00407e8b060a8b7ea89297ad (context), pc124-wage-scales-cao-binding-2015-04-10/p-99713c8655cb1befaf26bedd (context), pc124-wage-scales-cao-binding-2015-04-10/p-069a7d65cf9989efc6ed0de6 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-6926ea9932cf28451ca813cd (context), pc124-wage-scales-cao-binding-2015-04-10/p-d5eba4aea34d80da9eaa7685 (context), pc124-wage-scales-cao-binding-2015-04-10/p-efd654be7d561dbf05b1eae7 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-39ac4e92aa0e38a268a17fbc (context), programme-act-2026/p-f213934d6810efc081cd4681 (cited), programme-act-2026/p-4706fdcae1579d7590d21e03 (cited), programme-act-2026/p-d42c6588c92330adc657a591 (cited), programme-act-2026/p-92c633ae72c8adfefd68aa51 (context), programme-act-2026/p-7112f73158e086df0f18ea08 (context), programme-act-2026/p-da9119f4a57261d0a5799a49 (cited), programme-act-2026/p-385220488e8a6cbcf6a31f8f (context), programme-act-2026/p-b6ccf84820ed6d103e96b3a9 (cited), programme-act-2026/p-385d25ca99d1d9232e71ebd3 (context), pc124-wage-scales-cao-binding-2015-04-10/p-372a1a2ae52f30f5b81e6fbd (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1d03b9ac-7087-448d-8b51-6aa666b3bead","kind":"obligation","title":"PC 124 wage-scales CAO 2014 art. 6, fourth paragraph (generally binding, royal decree of 10 April 2015): an employer paying above the minimum adds the agreed increases, including quarterly index adjustments, to all wages actually paid, the index part subject since 1 June 2026 to the statutory wage moderation (Programme Act of 30 May 2026)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-e2b8c5b88e47eeee9a034075","quote":"Zo de werkgever hogere lonen uitkeert, dan moeten de bij overeenkomst bepaalde verhogingen, inclusief de kwartaalaanpassingen ten gevolge van de koppeling van de minimumlonen aan het gezondheidsindexcijfer, gevoegd worden bij al de lonen die werkelijk uitbetaald worden op het ogenblik waarop de wijziging intreedt."},{"id":"e2","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-e2b8c5b88e47eeee9a034075","quote":"De loonsverhogingen ten gevolge van de wijzigingen van de minimumlonen en de effectieve lonen gaan in op de in artikel 4 opgegeven datum."},{"id":"e3","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-e2b8c5b88e47eeee9a034075","quote":"Onverminderd het bepaalde in de volgende zin, is de werkgever in orde met zijn verplichtingen"},{"id":"e4","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-069a7d65cf9989efc6ed0de6","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2014 en vervangt de hoofdstukken 2, 5, 6, 7 en 8 van de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden"},{"id":"e5","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-efd654be7d561dbf05b1eae7","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e6","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-e2b8c5b88e47eeee9a034075","quote":"Voor de ondernemingen waar de betaalperioden niet op de eerste dag van de maand beginnen te lopen, geldt de regel dat de loonaanpassingen ten gevolge van de koppeling aan het gezondheidsindexcijfer van kracht worden met ingang van de eerstkomende betaalperiode na de wijziging."},{"id":"e7","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"Vanaf 1 juni 2026 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen, die voorzien in de koppeling van de baremieke en reële basislonen aan een indexeringsmechanisme, slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro."},{"id":"e8","sourceId":"programme-act-2026","passageId":"p-f213934d6810efc081cd4681","quote":"Art. 58. De bepalingen van dit hoofdstuk zijn van toepassing op de personen bedoeld in artikel 57 wiens referteloon het bedrag van 4000 euro overschrijdt.\nOm de in het eerste lid bedoelde overschrijding te bepalen, wordt het referteloon beoordeeld op het moment waarop het indexeringsmechanisme wordt toegepast."},{"id":"e9","sourceId":"programme-act-2026","passageId":"p-da9119f4a57261d0a5799a49","quote":"bepaald door het uurloon te vermenigvuldigen met de voltijdse wekelijkse arbeidsduur voor de functie, vermenigvuldigd met dertien en gedeeld door drie."},{"id":"e10","sourceId":"programme-act-2026","passageId":"p-da9119f4a57261d0a5799a49","quote":"of wanneer het contractueel loon hoger is dan het baremiek basisloon."},{"id":"e11","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"door de optelling van de indexpercentages die sinds de aanvang van de matigingsperiode van toepassing zijn, zou zijn geïndexeerd tot een totaal van 2 procent."},{"id":"e12","sourceId":"programme-act-2026","passageId":"p-4706fdcae1579d7590d21e03","quote":"hoger is dan 2 procent, wordt het volledige referteloon geïndexeerd ten belope van het verschil tussen dit reële indexeringspercentage en 2 procent.\n§ 5. Vanaf het ogenblik waarop het effect van de loonmatiging overeenkomstig paragrafen 2 en 3 is bereikt, hebben de in paragraaf 1 bedoelde indexeringsmechanismen opnieuw volledige uitwerking."},{"id":"e13","sourceId":"programme-act-2026","passageId":"p-d42c6588c92330adc657a591","quote":"Art. 60. § 1. Vanaf 1 januari 2028 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen"},{"id":"e14","sourceId":"programme-act-2026","passageId":"p-b6ccf84820ed6d103e96b3a9","quote":"toe te passen overeenkomstig de bepalingen van deze wet. Elk tegenstrijdig beding wordt als niet-bestaande beschouwd."},{"id":"e15","sourceId":"programme-act-2026","passageId":"p-da9119f4a57261d0a5799a49","quote":"5° tweede matigingsperiode: periode die aanvangt op 1 januari 2028 of op de dag vastgesteld door de Koning in toepassing van artikel 60, § 7"},{"id":"e16","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-372a1a2ae52f30f5b81e6fbd","quote":"Inhoudstafel van 6 mei 2015"},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"A PC 124 employer that pays its workers wages higher than the art. 4 minimum wages of the wage-scales agreement of 12 June 2014.","evidenceIds":["e1"]},"action":{"text":"Must add the increases fixed by agreement, including the quarterly adjustments resulting from the link of the minimum wages to the health index, to all wages actually paid at the moment the change takes effect; since 1 June 2026 the index adjustments are added only within the limits of the statutory wage moderation (see exceptions).","evidenceIds":["e1","e7"]},"conditions":[{"text":"Applies only where the employer pays higher wages; otherwise the employer complies by paying the art. 4 minimum wages (the sentence before e1 is expressly 'without prejudice to' this rule).","evidenceIds":["e1","e3"]}],"exceptions":[{"text":"Since 1 June 2026 the index part of this rule is limited for workers whose reference wage exceeds EUR 4,000 a month at the moment the index is applied (Programme Act of 30 May 2026, arts. 56 to 61; see lk-9c245777-4bd8-40a0-b16b-6098eb3df50e). A clause of a collective agreement that links scale and real basic wages to an index then has effect only up to 2 percent of the reference wage capped at EUR 4,000, until, for that worker, the index percentages since the start of the moderation period add up to 2 percent; any part above 2 percent is then applied to the whole reference wage, and indexation again has full effect. The contractual wage is the reference wage where it is higher than the scale wage; for hourly wages it is the hourly wage multiplied by the full-time weekly working time for the function, multiplied by thirteen and divided by three. Contrary clauses are treated as non-existent.","evidenceIds":["e7","e8","e9","e10","e11","e12","e14"]},{"text":"The limit concerns index links only: agreed increases that are not index adjustments still have to be added in full to the wages actually paid.","evidenceIds":["e1","e7"]}],"timing":[{"text":"Increases to minimum and actual wages take effect on the date stated in art. 4; in undertakings whose pay periods do not start on the first day of the month, adjustments resulting from the link to the health index take effect from the first pay period after the change (art. 6, second paragraph). Agreement in force from 1 July 2014, replacing chapters 2, 5, 6, 7 and 8 of the 2011 working-conditions agreement; generally binding by royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015): under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication, so here from 1 July 2014.","evidenceIds":["e2","e4","e5","e6","e16","e17"]},{"text":"Statutory wage moderation: first period from 1 June 2026 until the end date set by the King; a second period, with the EUR 4,000 limit first adjusted to the index, from 1 January 2028 or a later date set by the King (Programme Act of 30 May 2026, arts. 56, 59 and 60).","evidenceIds":["e7","e13","e15"]}],"quantities":[{"text":"Wage moderation: reference wage above EUR 4,000 a month (at a full-time week of 40 hours, an hourly wage above about EUR 23.08: EUR 4,000 x 3 / 13 / 40); index effect limited to 2 percent of at most EUR 4,000 per moderation period.","evidenceIds":["e7","e8","e9"]}],"limitations":["This record states the current text of the rule that historical proposition lk-350a901b-b074-4ac6-b67f-f6455c9fae30 records from art. 15 of the 2011 working-conditions agreement (chapter 6, replaced from 1 July 2014). The other sentences of art. 6 are already stated from the 2014 text in lk-d27f29c3-54d8-4b9d-846a-ef7621b5d3dd (index adjustments from the first pay period, compliance with the art. 4 minimum), lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1 (pay day, final pay, new-employer rule) and lk-ec262ecf-1e1b-43e0-a0b6-aebccd539101 (stamp cards, equal pay); except for the start of the index adjustments, given in the timing, they are not repeated.","Instrument: the deposited agreement (123027/CO/124, archived as pc124-cao-2014-06-12-wage-scales) is a sectoral collective agreement, not legislation; the source cited is the royal decree of 10 April 2015 declaring it generally binding, with the agreement as annex (Gazette 6 May 2015 per the table of contents and footer of the archived page). The Gazette annex wording of art. 6 matches the deposited Dutch text read from the PDF.","Later amendments: the archived binding decrees of 12 December 2016, 31 January 2018, 3 December 2019 and 26 June 2022 bind agreements that add §§ 2 to 5 to art. 4 (further increases of minimum and actual wages); those of 8 January 2024 and 15 September 2026 replace art. 10 and insert art. 8/1. None of them amends art. 6, as far as their amending articles were scanned on 9 December 2026. Agreements after the 2026 amendment were not looked for. The art. 4 amounts and dates themselves were not read for this proposition.","Wage moderation: that art. 6, fourth paragraph, is a clause within art. 59, § 1, of the Programme Act of 30 May 2026 follows from its wording (it carries the index adjustment of the minimum wages over to all wages actually paid). No archived text shows how PC 124 applies the moderation, and none shows when the 2 percent is reached; no royal decree under art. 62 or ending the first period was found in the archive.","Differing guidance: the FOD WASO minimum-wage page for PC 124 (pc124-minimum-wages-2026, last edited 8 October 2026, p-f05d945692af1c368dbca72d) says that in case of indexation under the sector agreements only the minimum wages are indexed ('worden enkel de minimumlonen geïndexeerd'). That page is guidance, not law; the generally binding text of art. 6, fourth paragraph, says that the quarterly index adjustments are added to all wages actually paid where the employer pays higher wages.","Whether a wage above the minimum that results from an individual contract or a company agreement is a 'hoger loon' in this sense, and how the increase is computed when the higher wage is not hourly, is not addressed by the text and was not researched.","For Flie: wages and indexation belong to payroll, which Flie exports; Flie should not compute indexed actual wages.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-23236fa4-f425-4b38-80bf-a78114252b06

- inputSha256: `c48e071a77908ccc456832b8b9b2a695469cd874979bc6ca8a68e64f6638a360`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-afe74e8e30f4004fb79b57a3 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-638e29f8862107375ff24e08 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-5f7be50f40f1a0ddca275855 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-150b85320014a83cf4898dfc (cited), pc124-travel-cao-binding-2015-04-10/p-1cd0f8e16e414ccd4c827a74 (context), pc124-travel-cao-binding-2015-04-10/p-2c36695fa71be414be30c851 (cited), pc124-travel-cao-binding-2015-04-10/p-24ff730dd2565320c7e476ad (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (context), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (cited), pc124-travel-cao-binding-2015-04-10/p-67b327980df3f5b98664e477 (context), pc124-travel-cao-binding-2015-04-10/p-299fe52dcba03a63b09da961 (context), pc124-travel-cao-binding-2015-04-10/p-c4cff17a2a082e1f1c296475 (cited), pc124-travel-cao-binding-2015-04-10/p-410d04a0d55473da687e6bcd (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2df1826967734ad49ebf559c (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-9c80802500f02a3c75c49c3c (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-68550cecf3f2c69f0b4e8c77 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-bc9109a6b689bfcb9933c61f (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-b7fa779292bd989a25679cc1 (cited), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-travel-cao-2019-binding-2020-09-06/p-49dfe9b21cff230147645817 (context), pc124-travel-cao-2019-binding-2020-09-06/p-f225974f6fee2172acb7043b (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f0ca026f5264d89acb617943 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-5b840e083428d4c78d360f4c (context), pc124-travel-cao-2019-binding-2020-09-06/p-47a0d51bd5e07fe4c6e6d87e (context), pc124-travel-cao-2019-binding-2020-09-06/p-1e2cfa2094d9c720769c7c00 (cited), pc124-travel-cao-binding-2015-04-10/p-d9f4596174759da3571e8d14 (context), pc124-travel-cao-binding-2015-04-10/p-86ce34c41bf059fa55b0816c (cited), pc124-travel-cao-binding-2015-04-10/p-f9690e14723a534efa59fd75 (cited), pc124-travel-cao-binding-2015-04-10/p-0aa82286abc791a91a873144 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-605abf84e2d27269a214178b (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-4a124631df4b1cfc024252cc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-84ef1c28f35ee93a2936a3f2 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-20b371f39fe7d2c1e614de38 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-3584e7c8b10aff7c282c4396 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-1cb9e8912d8cdb4518420f97 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-908af538f7b48cd2a5488059 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-3db7e2cded4cebdef0d376f6 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-361fb58c775d0aeec5ef0350 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-1774c025f5c2f40e3e9cbad6 (context), pc124-travel-cao-binding-2015-04-10/p-35eb8cbe9a74438b62dc567b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-23236fa4-f425-4b38-80bf-a78114252b06","kind":"obligation","title":"PC 124 employer contribution to commuting costs and mobility allowance (historical: 2011 text and 2014 agreement, until 30 November 2019)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-638e29f8862107375ff24e08","quote":"De verplaatsingen die de arbeiders moeten doen tussen hun woonplaats en de sociale zetel of de plaats van tewerkstelling dienen te gebeuren op eigen kracht uitgezonderd indien de werkgever voor deze verplaatsingen een voertuig ter beschikking stelt."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-5f7be50f40f1a0ddca275855","quote":"De werkgever moet tussenkomen in de kosten die de arbeider daarvoor maakt. Deze tussenkomst omvat een terugbetaling van de reiskosten berekend op basis van de tarieven van het spoorwegvervoer wanneer de arbeider zich op eigen kracht verplaatst."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-5f7be50f40f1a0ddca275855","quote":"Ze wordt aangevuld met een mobiliteitsvergoeding die de arbeider eveneens geniet wanneer hij zich verplaatst met een voertuig dat de werkgever ter beschikking stelt."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-5f7be50f40f1a0ddca275855","quote":"genieten de arbeiders van een terugbetaling van de reiskosten zoals hierna bepaald voor de eventuele verplaatsing tussen hun woonplaats en de opstapplaats en van de mobiliteitsvergoeding over het ganse traject."},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-5f7be50f40f1a0ddca275855","quote":"Onder opstapplaats wordt verstaan de op ondernemingsniveau afgesproken plaats van waaruit en tot waar de arbeider gebruik maakt van het voertuig dat de werkgever ter beschikking stelt."},{"id":"e6","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-2c36695fa71be414be30c851","quote":"§ 2. De werkgever moet tussenkomen in de kosten die de arbeider"},{"id":"e7","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-2c36695fa71be414be30c851","quote":"De arbeider die zich met de fiets verplaatst ontvangt een fietsvergoe-"},{"id":"e8","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e9","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e10","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-952176e8187fc951aa2fc823","quote":"geregistreerd op 16 september 2014 onder het nummer 123377/CO/124)"},{"id":"e11","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-c4cff17a2a082e1f1c296475","quote":"1 juli 2014 en vervangt hoofdstuk 15 van de collectieve arbeidsovereen-"},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e14","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-9c80802500f02a3c75c49c3c","quote":"Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011"},{"id":"e15","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-b7fa779292bd989a25679cc1","quote":"Beeld van het Belgisch Staatsblad (pdf) van 11 oktober 2012"},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e17","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019"},{"id":"e18","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f0ca026f5264d89acb617943","quote":"§ 2. Deze collectieve arbeidsovereenkomst vervangt de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de tegemoetkoming in de reiskosten (registratienummer : 123377/CO/124)."},{"id":"e19","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-1e2cfa2094d9c720769c7c00","quote":"Beeld van het Belgisch Staatsblad (pdf) van 7 oktober 2020"},{"id":"e20","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-86ce34c41bf059fa55b0816c","quote":"Art. 5. Voor zover de werkelijke totale afstand die per dag wordt"},{"id":"e21","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-86ce34c41bf059fa55b0816c","quote":"afgelegd minstens 10 km bedraagt, is de mobiliteitsvergoeding ver-"},{"id":"e22","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-86ce34c41bf059fa55b0816c","quote":"schuldigd voor alle werkelijk afgelegde kilometers."},{"id":"e23","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-0aa82286abc791a91a873144","quote":"Art. 4. De terugbetaling van de reiskosten gebeurt vanaf de eerste"},{"id":"e24","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"De werkgever is echter vrijgesteld van de betaling van de tussenkomsten indien de werkelijke totale afstand die die per dag wordt afgelegd minder dan 10 km bedraagt."},{"id":"e25","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"Deze vrijstelling geldt niet voor de terugbetaling van de reiskosten :"},{"id":"e26","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"- voor de verplaatsingen met de trein;"},{"id":"e27","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"- wanneer de werkgever geen collectief vervoer organiseert en wanneer de arbeider zich op vraag van de werkgever met zijn eigen vervoermiddel van bij hem thuis rechtstreeks naar de mobiele bouwplaats moet verplaatsen."},{"id":"e28","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"In afwijking op artikel 35 van deze collectieve arbeidsovereenkomst, treedt het vorige lid, laatste streepje, in werking op 1 januari 2012."},{"id":"e29","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"De arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever"},{"id":"e30","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"Deze is gelijk aan 0,1237 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Met ingang van 1 januari 2012 wordt dit laatste bedrag verhoogd tot 0,1316 EUR per werkelijk afgelegde kilometer."},{"id":"e31","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht."},{"id":"e32","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-3584e7c8b10aff7c282c4396","quote":"1 0,1237"},{"id":"e33","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-1cb9e8912d8cdb4518420f97","quote":"9 1,1133\n10 11,20 0,4850 1,2370"},{"id":"e34","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-361fb58c775d0aeec5ef0350","quote":"1 3,90 0,1316"},{"id":"e35","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-f9690e14723a534efa59fd75","quote":"buiten de werkuren met een voertuig ter beschikking gesteld door de"},{"id":"e36","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-f9690e14723a534efa59fd75","quote":"Deze is gelijk aan 0,1316 EUR per werkelijk afgelegde kilometer vanaf"},{"id":"e37","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-f9690e14723a534efa59fd75","quote":"de eerste kilometer. Bestaande onkostenvergoedingen die minstens"}],"actor":{"text":"PC 124 employers of workers commuting between home and the registered office or place of work.","evidenceIds":["e1","e2"]},"action":{"text":"HISTORICAL rule (2011 text from 1 January 2011, continued by the 2014 agreement until 30 November 2019): had to contribute to commuting costs: reimbursement of travel costs based on rail tariffs when the worker travels by own means, plus a mobility allowance, which is also due when travelling in an employer-provided vehicle (for the 10 km minimum per day and the driver of staff, whose allowance is set from the first kilometre, see the conditions and exceptions).","evidenceIds":["e2","e3","e30"]},"conditions":[{"text":"Workers travel by their own means unless the employer provides a vehicle.","evidenceIds":["e1"]},{"text":"With an employer vehicle, travel-cost reimbursement covers home to pick-up point, and the mobility allowance covers the whole trajectory; the pick-up point is agreed at company level.","evidenceIds":["e4","e5"]},{"text":"From 1 July 2014 (2014 agreement, arts. 4 and 5): the ordinary mobility allowance is due only if the actual total distance travelled per day is at least 10 km, and then for all kilometres actually travelled; the reimbursement of travel costs is due from the first kilometre. The corrected mobility allowance of the driver of staff is set from the first kilometre (see exceptions).","evidenceIds":["e20","e21","e22","e23","e36","e37"]}],"exceptions":[{"text":"Until 30 June 2014 (art. 30, § 3, of the 2011 text): the employer was exempt from the interventions when the actual total distance travelled per day was below 10 km; this exemption did not apply to the reimbursement of travel costs for train travel nor, from 1 January 2012, where the employer organises no collective transport and the worker must travel at the employer's request with his own means directly from home to the mobile site. For the driver of staff, see the next exception.","evidenceIds":["e24","e25","e26","e27","e28"]},{"text":"Driver of staff until 30 June 2014 (art. 30, § 5, of the 2011 text): the worker who, outside working hours, carries staff to and from the workplace with a vehicle provided by the employer receives a corrected mobility allowance per kilometre actually travelled from the first kilometre, so not only from a daily distance of 10 km: EUR 0.1237 per kilometre, EUR 0.1316 from 1 January 2012. The annexed scales B list driver amounts from 1 km and no passenger amounts below 10 km. Existing expense allowances that are at least equivalent stay in force.","evidenceIds":["e29","e30","e31","e32","e33","e34"]},{"text":"Driver of staff from 1 July 2014 (art. 5 of the 2014 agreement): the same corrected mobility allowance, EUR 0.1316 per kilometre actually travelled from the first kilometre, for the worker who, outside working hours, carries staff to and from the workplace with a vehicle provided by the employer (for its end, see lk-37729e04-d652-4635-9d60-c67f5b99ee87).","evidenceIds":["e35","e36","e37"]}],"timing":[{"text":"The 2011 agreement entered into force on 1 January 2011 (art. 35); the royal decree of 20 September 2012 making it generally binding was published in the Gazette of 11 October 2012, so under art. 32 of the Act of 5 December 1968 its general binding effect runs from 11 October 2011 at the earliest. Before that date it bound the signatory organisations and their member employers (art. 19); its effect on other PC 124 employers in that period (art. 26) was not established.","evidenceIds":["e14","e15","e12","e13","e16"]},{"text":"Art. 30 of the agreement of 13 October 2011 (chapter XV) applied until 30 June 2014. From 1 July 2014 art. 11 of the PC 124 agreement of 12 June 2014 on travel costs (123377/CO/124) replaces chapter 15 of the 2011 agreement, and art. 2 of the 2014 agreement repeats the employer contribution (rail-tariff based reimbursement plus mobility allowance, also with an employer vehicle, and the pick-up point rule) and adds that a worker travelling by bicycle receives a bicycle allowance instead of both. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition), which reproduces it with its scales as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13"]},{"text":"The 2014 agreement applied until 30 November 2019: the agreement of 30 September 2019 (156421/CO/124) enters into force on 1 December 2019 (art. 12, § 1) and replaces the agreement of 12 June 2014 (art. 12, § 2). It was made generally binding by the royal decree of 6 September 2020 (Gazette of 7 October 2020), less than one year after 1 December 2019, so under art. 32 from 1 December 2019.","evidenceIds":["e17","e18","e19","e12","e13"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter XV (art. 30 and annexes 1 to 4) was replaced from 1 July 2014 by the travel agreement of 12 June 2014 (see timing), itself replaced from 1 December 2019.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Chapter 15 of this agreement (art. 30 and the scales in annexes 1 to 4) was replaced from 1 July 2014 by the PC 124 agreement of 12 June 2014 on travel costs (pc124-cao-2014-06-12-travel-costs, 123377/CO/124, art. 11), which was itself replaced by the agreement of 30 September 2019 (pc124-cao-2019-09-30-travel, art. 12, § 2; amended in 2023 and 2026). This proposition therefore records the 2011 wording and amounts as history only; the rule and amounts in force must be read from the later agreements and are not compared here.","Historical text only; do not use as the current rule. The current rule is art. 2 of the PC 124 travel agreement of 30 September 2019 (pc124-cao-2019-09-30-travel): lk-940116fc-c2fe-44fd-b947-c654e43af560; the mobility allowance itself is in lk-110377b1-8485-4e3d-a7bd-856be708a419, the bicycle allowance that replaces both in lk-1983b488-67dc-458e-af80-61a4e74a59df. Travel: the agreement of 12 June 2014 (123377/CO/124; made generally binding by the royal decree of 10 April 2015, Gazette of 6 May 2015, archived as pc124-travel-cao-binding-2015-04-10) was replaced from 1 December 2019 by the agreement of 30 September 2019 (156421/CO/124), generally binding by the archived royal decree of 6 September 2020 (lk-184a284d-0122-40b1-b4f1-5dfc6732683f); it was amended by the agreement of 26 June 2023 (181686/CO/124, generally binding by the archived royal decree of 1 September 2024, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9) and by the agreement of 5 February 2026 (198496/CO/124), for which no binding royal decree is archived (the French posting sheet of 13 October 2026, guidance, says binding force was requested).","The royal decree of 10 April 2015 making the travel agreement of 12 June 2014 (123377/CO/124) generally binding is archived as pc124-travel-cao-binding-2015-04-10 (Gazette of 6 May 2015, second edition, pages 24712 to 24721). General binding force from 1 July 2014 is an application of art. 32 of the Act of 5 December 1968; the decree itself is not quoted for that date. The 2014 agreement is itself history from 1 December 2019.","That the 10 km minimum does not apply to the driver of staff is read from the words 'vanaf de eerste kilometer' and from scale B, which lists driver amounts from 1 km. Art. 30, § 3, of the 2011 text exempts the employer below 10 km without naming this driver among its exceptions, and the opening sentences of art. 30, § 5, and of art. 5 of the 2014 agreement tie the mobility allowance to that minimum; neither text settles the relation expressly."]}
```

## lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260

- inputSha256: `6c26ef004b765aaa09a804a25d3bd67d5b201baea7500f3664a0dcea73442149`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-5f7be50f40f1a0ddca275855 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-150b85320014a83cf4898dfc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-605abf84e2d27269a214178b (context), pc124-travel-cao-binding-2015-04-10/p-2c36695fa71be414be30c851 (context), pc124-travel-cao-binding-2015-04-10/p-24ff730dd2565320c7e476ad (cited), pc124-travel-cao-binding-2015-04-10/p-0aa82286abc791a91a873144 (cited), pc124-travel-cao-binding-2015-04-10/p-d9f4596174759da3571e8d14 (context), pc124-travel-cao-binding-2015-04-10/p-86ce34c41bf059fa55b0816c (cited), pc124-travel-cao-binding-2015-04-10/p-f9690e14723a534efa59fd75 (cited), pc124-cao-2016-02-11-travel-baremas/p-8d994aa9657e5de7c9726964 (context), pc124-cao-2016-02-11-travel-baremas/p-92c5224ff56643e9da7c8f5c (cited), pc124-cao-2016-02-11-travel-baremas/p-9b9e9ab7b1f1726c8ca23618 (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (context), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (cited), pc124-travel-cao-binding-2015-04-10/p-67b327980df3f5b98664e477 (context), pc124-travel-cao-binding-2015-04-10/p-299fe52dcba03a63b09da961 (context), pc124-travel-cao-binding-2015-04-10/p-c4cff17a2a082e1f1c296475 (cited), pc124-travel-cao-binding-2015-04-10/p-410d04a0d55473da687e6bcd (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2df1826967734ad49ebf559c (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-9c80802500f02a3c75c49c3c (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-68550cecf3f2c69f0b4e8c77 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-bc9109a6b689bfcb9933c61f (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-b7fa779292bd989a25679cc1 (cited), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-travel-cao-2019-binding-2020-09-06/p-49dfe9b21cff230147645817 (context), pc124-travel-cao-2019-binding-2020-09-06/p-f225974f6fee2172acb7043b (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f0ca026f5264d89acb617943 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-5b840e083428d4c78d360f4c (context), pc124-travel-cao-2019-binding-2020-09-06/p-47a0d51bd5e07fe4c6e6d87e (context), pc124-travel-cao-2019-binding-2020-09-06/p-1e2cfa2094d9c720769c7c00 (cited), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-099803f8e87e1387671a964d (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-07fb667b657e2a8c8f873841 (cited), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-fffa21a26c4704f4e255424a (cited), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-7c48a25a1e09b89e24e97084 (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-ffa9e9e9a8fcf59d39dde69f (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-352e75901ce936080c8738a4 (cited), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-e36143b882a0bbc66224ad4f (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-4a124631df4b1cfc024252cc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-84ef1c28f35ee93a2936a3f2 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-20b371f39fe7d2c1e614de38 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-3584e7c8b10aff7c282c4396 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-1cb9e8912d8cdb4518420f97 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-908af538f7b48cd2a5488059 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-3db7e2cded4cebdef0d376f6 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-361fb58c775d0aeec5ef0350 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-1774c025f5c2f40e3e9cbad6 (context), pc124-travel-cao-binding-2015-04-10/p-35eb8cbe9a74438b62dc567b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260","kind":"threshold","title":"PC 124 commuting allowances: actual kilometres and 10 km exemption (historical: 2011 text from 1 January 2011 to 30 June 2014)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"Het bedrag van de tussenkomsten van de werkgever wordt bepaald op basis van het aantal werkelijk afgelegde kilometers. De wijze en de modaliteiten van de berekening van de werkelijk afgelegde afstand, worden in overleg op ondernemingsniveau vastgesteld."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"Indien de berekeningswijze niet is vastgelegd op ondernemingsniveau of bij betwisting wordt het aantal te vergoeden kilometers bepaald met toepassing van de routeplanner Mappy"},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"De werkgever is echter vrijgesteld van de betaling van de tussenkomsten indien de werkelijke totale afstand die die per dag wordt afgelegd minder dan 10 km bedraagt."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"- voor de verplaatsingen met de trein;"},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"- wanneer de werkgever geen collectief vervoer organiseert en wanneer de arbeider zich op vraag van de werkgever met zijn eigen vervoermiddel van bij hem thuis rechtstreeks naar de mobiele bouwplaats moet verplaatsen."},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"treedt het vorige lid, laatste streepje, in werking op 1 januari 2012."},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"Voor verplaatsingen met de trein geldt ais werkelijk afgelegde afstand steeds het aantal kilometer vermeld op de treinkaart."},{"id":"e8","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-24ff730dd2565320c7e476ad","quote":"Art. 3. Het bedrag van de tussenkomsten van de werkgever wordt"},{"id":"e9","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-24ff730dd2565320c7e476ad","quote":"met toepassing van de routeplanner Mappy beschikbaar op het internet"},{"id":"e10","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-0aa82286abc791a91a873144","quote":"Art. 4. De terugbetaling van de reiskosten gebeurt vanaf de eerste"},{"id":"e11","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-86ce34c41bf059fa55b0816c","quote":"Art. 5. Voor zover de werkelijke totale afstand die per dag wordt"},{"id":"e12","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-86ce34c41bf059fa55b0816c","quote":"afgelegd minstens 10 km bedraagt, is de mobiliteitsvergoeding ver-"},{"id":"e13","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-92c5224ff56643e9da7c8f5c","quote":"Vanaf 1 februari 2016 met toepassing van de"},{"id":"e14","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-92c5224ff56643e9da7c8f5c","quote":"routeplanner Google Maps beschikbaar op het"},{"id":"e15","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e16","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e17","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-952176e8187fc951aa2fc823","quote":"geregistreerd op 16 september 2014 onder het nummer 123377/CO/124)"},{"id":"e18","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-c4cff17a2a082e1f1c296475","quote":"1 juli 2014 en vervangt hoofdstuk 15 van de collectieve arbeidsovereen-"},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e21","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-9c80802500f02a3c75c49c3c","quote":"Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011"},{"id":"e22","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-b7fa779292bd989a25679cc1","quote":"Beeld van het Belgisch Staatsblad (pdf) van 11 oktober 2012"},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e24","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019"},{"id":"e25","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f0ca026f5264d89acb617943","quote":"§ 2. Deze collectieve arbeidsovereenkomst vervangt de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de tegemoetkoming in de reiskosten (registratienummer : 123377/CO/124)."},{"id":"e26","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-1e2cfa2094d9c720769c7c00","quote":"Beeld van het Belgisch Staatsblad (pdf) van 7 oktober 2020"},{"id":"e27","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-07fb667b657e2a8c8f873841","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bij-\ndu 11 février 2016, reprise en annexe, conclue au sein de la Commission lage overgenomen collectieve arbeidsovereenkomst van 11 februari 2016,"},{"id":"e28","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-07fb667b657e2a8c8f873841","quote":"30640 MONITEUR BELGE — 27.02.2017 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e29","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-fffa21a26c4704f4e255424a","quote":"treerd op 7 april 2016 onder het nummer 132620/CO/124)"},{"id":"e30","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-352e75901ce936080c8738a4","quote":"Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op\nle 1er février 2016. 1 februari 2016."},{"id":"e31","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"De arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever"},{"id":"e32","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"Deze is gelijk aan 0,1237 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Met ingang van 1 januari 2012 wordt dit laatste bedrag verhoogd tot 0,1316 EUR per werkelijk afgelegde kilometer."},{"id":"e33","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht."},{"id":"e34","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-3584e7c8b10aff7c282c4396","quote":"1 0,1237"},{"id":"e35","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-1cb9e8912d8cdb4518420f97","quote":"9 1,1133\n10 11,20 0,4850 1,2370"},{"id":"e36","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-361fb58c775d0aeec5ef0350","quote":"1 3,90 0,1316"},{"id":"e37","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-f9690e14723a534efa59fd75","quote":"buiten de werkuren met een voertuig ter beschikking gesteld door de"},{"id":"e38","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-f9690e14723a534efa59fd75","quote":"Deze is gelijk aan 0,1316 EUR per werkelijk afgelegde kilometer vanaf"},{"id":"e39","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-f9690e14723a534efa59fd75","quote":"de eerste kilometer. Bestaande onkostenvergoedingen die minstens"}],"actor":{"text":"PC 124 employers paying commuting reimbursements and mobility allowances.","evidenceIds":["e1"]},"action":{"text":"HISTORICAL rule (2011 text, until 30 June 2014; see timing for the 2014 agreement): had to calculate the contributions on actually travelled kilometres, with the method agreed at company level, or by the Mappy route planner when not agreed or disputed.","evidenceIds":["e1","e2"]},"conditions":[{"text":"For train journeys the distance is always the kilometres stated on the train ticket.","evidenceIds":["e7"]}],"exceptions":[{"text":"Until 30 June 2014: the employer is exempt where the actual total daily distance is under 10 km (for the driver of staff, see below).","evidenceIds":["e3"]},{"text":"The exemption does not apply to travel-cost reimbursement for train journeys, nor where the employer organises no collective transport and asks the worker to travel with own means directly from home to the mobile site.","evidenceIds":["e4","e5"]},{"text":"Driver of staff until 30 June 2014 (art. 30, § 5, of the 2011 text): the worker who, outside working hours, carries staff to and from the workplace with a vehicle provided by the employer receives a corrected mobility allowance per kilometre actually travelled from the first kilometre, so not only from a daily distance of 10 km: EUR 0.1237 per kilometre, EUR 0.1316 from 1 January 2012. The annexed scales B list driver amounts from 1 km and no passenger amounts below 10 km. Existing expense allowances that are at least equivalent stay in force.","evidenceIds":["e31","e32","e33","e34","e35","e36"]},{"text":"Driver of staff from 1 July 2014 (art. 5 of the 2014 agreement): the same corrected mobility allowance, EUR 0.1316 per kilometre actually travelled from the first kilometre, for the worker who, outside working hours, carries staff to and from the workplace with a vehicle provided by the employer (for its end, see lk-37729e04-d652-4635-9d60-c67f5b99ee87).","evidenceIds":["e37","e38","e39"]}],"timing":[{"text":"The 2011 agreement entered into force on 1 January 2011 (art. 35); the royal decree of 20 September 2012 making it generally binding was published in the Gazette of 11 October 2012, so under art. 32 of the Act of 5 December 1968 its general binding effect runs from 11 October 2011 at the earliest. Before that date it bound the signatory organisations and their member employers (art. 19); its effect on other PC 124 employers in that period (art. 26) was not established.","evidenceIds":["e21","e22","e19","e20","e23"]},{"text":"The last exception (own means directly to mobile site) applies from 1 January 2012.","evidenceIds":["e6"]},{"text":"Art. 30 of the agreement of 13 October 2011 (chapter XV) applied until 30 June 2014. From 1 July 2014 art. 11 of the PC 124 agreement of 12 June 2014 on travel costs (123377/CO/124) replaces chapter 15 of the 2011 agreement, and the 2014 agreement changes the 10 km rule: art. 3 keeps actual kilometres, the company-level method and the Mappy route planner on dispute, art. 4 makes the travel-cost reimbursement due from the first kilometre, and art. 5 keeps the 10 km minimum only for the ordinary mobility allowance (due for all kilometres once the actual daily distance is at least 10 km), while the corrected mobility allowance of the worker who carries staff outside working hours with a vehicle provided by the employer (EUR 0.1316 per kilometre) is set from the first kilometre. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition), which reproduces it with its scales as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014.","evidenceIds":["e8","e9","e10","e11","e12","e15","e16","e17","e18","e19","e20","e37","e38","e39"]},{"text":"From 1 February 2016 the PC 124 agreement of 11 February 2016 (132620/CO/124) replaces art. 3, second paragraph, of the 2014 agreement: on dispute or without a company-level method, kilometres are set with Mappy until 31 January 2016 and with Google Maps from 1 February 2016, taking the route actually travelled into account. That agreement was made generally binding by the royal decree of 20 January 2017 (Belgian Official Gazette of 27 February 2017, second edition), which reproduces it with its scales as its annex; it entered into force on 1 February 2016, more than a year before that publication, so under art. 32 of the Act of 5 December 1968 it is generally binding only from 27 February 2016. From 1 to 26 February 2016 it bound the signatory organisations and their member employers (art. 19); its effect on other PC 124 employers in that period (art. 26) was not established.","evidenceIds":["e13","e14","e27","e28","e29","e30","e19","e20","e23"]},{"text":"The 2014 agreement applied until 30 November 2019: the agreement of 30 September 2019 (156421/CO/124) enters into force on 1 December 2019 (art. 12, § 1) and replaces the agreement of 12 June 2014 (art. 12, § 2). It was made generally binding by the royal decree of 6 September 2020 (Gazette of 7 October 2020), less than one year after 1 December 2019, so under art. 32 from 1 December 2019.","evidenceIds":["e24","e25","e26","e19","e20"]}],"quantities":[{"text":"Actual total daily distance below 10 km; for the driver of staff the allowance is set from the first kilometre.","evidenceIds":["e3","e32"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter XV (art. 30 and annexes 1 to 4) was replaced from 1 July 2014 by the travel agreement of 12 June 2014 (see timing), itself replaced from 1 December 2019.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Chapter 15 of this agreement (art. 30 and the scales in annexes 1 to 4) was replaced from 1 July 2014 by the PC 124 agreement of 12 June 2014 on travel costs (pc124-cao-2014-06-12-travel-costs, 123377/CO/124, art. 11), which was itself replaced by the agreement of 30 September 2019 (pc124-cao-2019-09-30-travel, art. 12, § 2; amended in 2023 and 2026). This proposition therefore records the 2011 wording and amounts as history only; the rule and amounts in force must be read from the later agreements and are not compared here.","Historical text only; do not use as the current rule. The current rules are art. 3 of the PC 124 travel agreement of 30 September 2019 (actual kilometres, method agreed at company level, Google Maps instead of Mappy on dispute): lk-ce83c28d-5293-42c2-acc3-f4278fcfb23c; and art. 5 § 1 (mobility allowance for all kilometres once the actual daily distance is at least 10 km): lk-110377b1-8485-4e3d-a7bd-856be708a419; the allowance of the driver of staff (art. 5 § 5, from the first kilometre) is in lk-5c6e3d64-05e7-47b7-a494-1af97f74784c. Travel: the agreement of 12 June 2014 (123377/CO/124; made generally binding by the royal decree of 10 April 2015, Gazette of 6 May 2015, archived as pc124-travel-cao-binding-2015-04-10) was replaced from 1 December 2019 by the agreement of 30 September 2019 (156421/CO/124), generally binding by the archived royal decree of 6 September 2020 (lk-184a284d-0122-40b1-b4f1-5dfc6732683f); it was amended by the agreement of 26 June 2023 (181686/CO/124, generally binding by the archived royal decree of 1 September 2024, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9) and by the agreement of 5 February 2026 (198496/CO/124), for which no binding royal decree is archived (the French posting sheet of 13 October 2026, guidance, says binding force was requested).","The royal decree of 10 April 2015 making the travel agreement of 12 June 2014 (123377/CO/124) generally binding is archived as pc124-travel-cao-binding-2015-04-10 (Gazette of 6 May 2015, second edition, pages 24712 to 24721). From 1 July 2014 the travel-cost reimbursement is due from the first kilometre (art. 4) and only the ordinary mobility allowance keeps the 10 km minimum (art. 5); the exemption recorded here applies until 30 June 2014. Agreement 132620/CO/124 of 11 February 2016 (pc124-cao-2016-02-11-travel-baremas, made generally binding by the royal decree of 20 January 2017, Gazette of 27 February 2017, second edition, archived as pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20, so generally binding from 27 February 2016, see timing) switched from Mappy to Google Maps from 1 February 2016, as the 2019 agreement also has. General binding force from 1 July 2014 is an application of art. 32 of the Act of 5 December 1968; the decree itself is not quoted for that date. The 2014 agreement is itself history from 1 December 2019.","That the 10 km minimum does not apply to the driver of staff is read from the words 'vanaf de eerste kilometer' and from scale B, which lists driver amounts from 1 km. Art. 30, § 3, of the 2011 text exempts the employer below 10 km without naming this driver among its exceptions, and the opening sentences of art. 30, § 5, and of art. 5 of the 2014 agreement tie the mobility allowance to that minimum; neither text settles the relation expressly."]}
```

## lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b

- inputSha256: `65a42677675166bb0036e09eb0b6432830df553546dc5555cae364b5eb86919a`
- dependencyDigests: `{}`
- passages: pc124-training-employment-cao-2021-12-16/p-f48cc3b9071087234b4a5cfb (context), pc124-training-employment-cao-2021-12-16/p-97cf4ef9bf02cb59cfaae34f (cited), pc124-training-employment-cao-2021-12-16/p-ef9f186acb43d7a2ccb549b3 (context), pc124-training-employment-cao-2021-12-16/p-dbc951de9dbd883139962086 (context), pc124-training-employment-cao-2021-12-16/p-24eb0f022bb574667f1d0703 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-d23c1f7b072a5a3b99b2cf34 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eb3a2d1677a64b7bcf231253 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-b44c42ae752b8896aed383dc (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a17050e697340b125590ae0d (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-eac2f8ce51a973bfacd70aed (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-8220d9e19788b00445e04ddd (context), pc124-risk-groups-binding-royal-decree-2022-05-01/p-72f270dfdf7203208cea3a5e (cited), pc124-risk-groups-binding-royal-decree-2022-05-01/p-a77e2baf103be1ce379f10a1 (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-e5b5894c2a8210eeca97848a (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-e89b9189068e49fdb1ba4650 (cited), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-f111dbf440ba5d3cc695216c (context), pc124-training-cao-2021-binding-royal-decree-2022-10-07/p-a51bd7ac6dd42a008c852ece (context)

```json
{"schemaVersion":"1.2.0","id":"lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b","kind":"financial","title":"PC 124 training CAO 2021 art. 48 (historical, 2021-2022): Constructiv premium of EUR 1,000 per year per master-mentor, paid at the earliest in the 13th month after the annex, pro rata on early departure, not cumulable with the risk-groups premium","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-97cf4ef9bf02cb59cfaae34f","quote":"middelen van Constructiv geniet de werkgever een"},{"id":"e2","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-97cf4ef9bf02cb59cfaae34f","quote":"premie die jaarlijks 1000 euro per meester-mentor"},{"id":"e3","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-97cf4ef9bf02cb59cfaae34f","quote":"die een bedrijfsinterne opleiding op zich heeft"},{"id":"e4","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-97cf4ef9bf02cb59cfaae34f","quote":"in de loop van de 13de maand volgend op het"},{"id":"e5","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-97cf4ef9bf02cb59cfaae34f","quote":"overeenkomst bedoelde bijlage. Deze premie is niet"},{"id":"e6","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-97cf4ef9bf02cb59cfaae34f","quote":"cumuleerbaar met de door artikel27 van de cao van"},{"id":"e7","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-97cf4ef9bf02cb59cfaae34f","quote":"risicogroepen bepaalde premie van € 1.000,00."},{"id":"e8","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-97cf4ef9bf02cb59cfaae34f","quote":"Bij voortijdig vertrek van de arbeider wordt het"},{"id":"e9","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-97cf4ef9bf02cb59cfaae34f","quote":"van het aantal verstreken maanden van de"},{"id":"e10","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-97cf4ef9bf02cb59cfaae34f","quote":"Artikel 48. Binnen de grenzen van de beschikbare"},{"id":"e11","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december"},{"id":"e12","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-d23c1f7b072a5a3b99b2cf34","quote":"Inhoudstafel van 30 januari 2023"},{"id":"e13","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021"},{"id":"e14","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-a17050e697340b125590ae0d","quote":"(Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)"},{"id":"e15","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-b44c42ae752b8896aed383dc","quote":"b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan"},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e19","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-72f270dfdf7203208cea3a5e","quote":"afgesloten wordt tussen 1 januari 2021 en 31 december 2022, geniet de werkgever van een premie van 1 000,00 EUR per jonge arbeider"},{"id":"e20","sourceId":"pc124-risk-groups-binding-royal-decree-2022-05-01","passageId":"p-72f270dfdf7203208cea3a5e","quote":"Deze premie wordt ten vroegste betaald in de loop van de 7de maand"},{"id":"e21","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre\n2022."},{"id":"e22","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"Ze behoudt echter haar uitwerking tijdens de"},{"id":"e23","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"looptijd van de overeenkomsten die tijdens de in"},{"id":"e24","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"lid 1 vastgestelde geldigheidsperiode werden"},{"id":"e25","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"gesloten overeenkomstig de bepalingen van titel II"},{"id":"e26","sourceId":"pc124-training-employment-cao-2021-12-16","passageId":"p-24eb0f022bb574667f1d0703","quote":"en van hoofdstuk 5 van titellil."},{"id":"e27","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-e89b9189068e49fdb1ba4650","quote":"§ 2. Werkgevers die nog betalingen verschuldigd zijn aan Constructiv, met inbegrip van het stelsel van de getrouwheids- en weerverletzegels, worden uitgesloten van de toepassing van deze sectorale regeling."},{"id":"e28","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-e89b9189068e49fdb1ba4650","quote":"staat de betaling van de sectorale tussenkomst toe aan werkgevers die, nadat ze bedragen verschuldigd waren aan Constructiv, hun situatie geregulariseerd hebben."},{"id":"e29","sourceId":"pc124-training-cao-2021-binding-royal-decree-2022-10-07","passageId":"p-e5b5894c2a8210eeca97848a","quote":"wordt de sectorale regeling van \"terugbetaling-indeplaatsstelling\" bepaald bij artikel 31, § 2 in werking gesteld in het kader van de toepassing van dit hoofdstuk V."}],"actor":{"text":"PC 124 employer with a master-mentor who has provided in-company training.","evidenceIds":["e1","e3"]},"action":{"text":"HISTORICAL rule (1 September 2021 - 31 December 2022): The employer receives from Constructiv a premium of EUR 1,000 per year per master-mentor who has provided in-company training.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Within the limits of Constructiv's available resources.","evidenceIds":["e10","e1"]}],"exceptions":[{"text":"Not cumulable with the EUR 1,000 premium of art. 27 of the CAO of 16 December 2021 on sustainable integration, reintegration and training of risk groups: the premium for the employer per young worker meeting art. 13 of that agreement whose art. 12 contract is concluded between 1 January 2021 and 31 December 2022, paid at the earliest in the 7th month.","evidenceIds":["e5","e6","e7","e19","e20"]},{"text":"If the worker leaves early, the annual premium is calculated on the number of elapsed months of the mentor period agreed in the art. 42 annex.","evidenceIds":["e8","e9"]},{"text":"Employers who still owe payments to Constructiv, including under the loyalty and bad-weather stamps scheme, are excluded from the application of 'this sector scheme'; the management committee allows payment of the sector intervention to employers who have regularised their situation (art. 49 § 2). Art. 49 follows art. 48 in the same chapter, but the text does not say expressly that the exclusion covers the art. 48 premium: 'this sector scheme' can also be read as only the refund and subrogation scheme named in art. 49 § 1.","evidenceIds":["e27","e28","e29"]}],"timing":[{"text":"Paid at the earliest in the course of the 13th month after the conclusion of the art. 42 annex; agreement in force 1 September 2021 to 31 December 2022, annexes surviving under art. 75.","evidenceIds":["e4","e11"]},{"text":"Generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023): art. 1 a) declares binding this agreement, reproduced as annex 1 (registered 8 March 2022 under 170940/CO/124); art. 1 b) declares binding the amending agreement of 12 May 2022 (174205/CO/124), reproduced as annex 2. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the agreement's entry into force but never more than one year before its publication, so the general binding effect runs from 30 January 2022, not from 1 September 2021; from 1 September 2021 to 29 January 2022 the agreement (and the amending agreement of 12 May 2022, retroactive to 1 September 2021) bound the signatory organisations and their member employers (art. 19).","evidenceIds":["e12","e13","e14","e15","e16","e17","e18"]},{"text":"Art. 75, second paragraph: for master-mentor tracks concluded from 1 September 2021 to 31 December 2022 the agreement keeps its effect for the duration of the track, also after 31 December 2022.","evidenceIds":["e22","e23","e24","e25","e26"]}],"quantities":[{"text":"EUR 1,000 per year per master-mentor; pro rata by elapsed months on early departure.","evidenceIds":["e2","e9"]}],"limitations":["Research package rq-d708d598b8761c8a988612f635e0d84f. Passage p-97cf4ef9bf02cb59cfaae34f (art. 48).","PC 124 collective agreement (CAO) of 16 December 2021 on the organisation of training and employment schemes (170940/CO/124); a sectoral collective agreement, not legislation. Art. 75 (p-24eb0f022bb574667f1d0703): concluded for a fixed term, in force 1 September 2021 and ending 31 December 2022, but it keeps its effects for the duration of agreements concluded during that period under Title II and Chapter 5 of Title III (the master-mentor annexes). From 1 January 2023 the subject is governed by the successor CAO of 26 June 2023 (181689/CO/124, archived as pc124-cao-2023-06-26-training-employment); no express repeal clause for the 2021 text was found in the 2023 text. The rule stated here is therefore historical (1 September 2021 to 31 December 2022, plus the survival of annexes concluded in that period).","Binding status: made generally binding by royal decree of 7 October 2022 (Official Gazette 30 January 2023, numac 2022205126; archived as pc124-training-cao-2021-binding-royal-decree-2022-10-07), whose art. 1 declares binding this agreement as annex 1 and the amending agreement of 12 May 2022 (174205/CO/124) as annex 2; this confirms the date FOD WASO's agreement search gave. The amending agreement only replaces art. 37 (scope of the master-mentor track), in force 1 September 2021. A word-level comparison on 9 December 2026 of the Dutch annex 1 with the deposited Dutch text found editorial differences only ('Art.' for 'Artikel', 'collectieve arbeidsovereenkomst' for 'cao', amounts written as '700 EUR' or '10,00 EUR' for '€ 700' or '€ 10'), so the deposited-text quotes stand; the French Gazette text (pc124-training-cao-2021-binding-royal-decree-2022-10-07-fr, Moniteur belge of 30 January 2023, numac 2022205126) was read on 2026-12-11 and agrees with the Dutch annex on art. 48.","The CAO of 16 December 2021 on risk groups (169183/CO/124) is archived as pc124-cao-2021-12-16-risk-groups (deposited text) and with its binding royal decree of 1 May 2022 (pc124-risk-groups-binding-royal-decree-2022-05-01); its art. 27 (p-72f270dfdf7203208cea3a5e, quoted in e19 and e20) grants the employer EUR 1,000 per young worker meeting art. 13 where the art. 12 contract is concluded between 1 January 2021 and 31 December 2022, paid at the earliest in the course of the 7th month.","Successor 2023 rule: existing proposition lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4 (art. 55 of the CAO of 26 June 2023).","The archived PDF is a two-column Dutch/French text extracted line by line; quotes are fragments of the Dutch column on one extracted line and keep extraction errors exactly.","For Flie, the premium is an employer receivable from Constructiv; the track start date and early departure date are the facts that drive it.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: the binding-status timing entry now applies art. 32 of the Act of 5 December 1968 (e16, e17, e18): the decree published on 30 January 2023 makes the agreement generally binding from 30 January 2022, not from 1 September 2021; before that date it bound the signatory organisations and their members (art. 19), and whether it bound other PC 124 employers in that period (for example under art. 26 of the Act) is not established. Under art. 33 the binding decree of a fixed-term agreement ceases to have effect when its term expires (31 December 2022); whether the general binding effect covers annexes surviving under art. 75 after that date is not settled by the texts read and stays unknown. The stale note that the French Gazette text could not be read was replaced: it is archived and was read; the risk-groups premium of art. 27 of 169183/CO/124 is now read and quoted (e19, e20) instead of being recorded as not archived."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-09-01","evidenceIds":["e21"],"note":"Art. 75: the agreement is in force from 1 September 2021. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"UNKNOWN","note":"The agreement ended on 31 December 2022, so no new track could be concluded under it from 1 January 2023. For tracks concluded before, the rule continued for their duration (see transitional); the source gives no single end date."},"verifiedOn":"2026-12-24","transitional":[{"text":"Art. 75, second paragraph: the agreement keeps its effect for the duration of the agreements concluded from 1 September 2021 to 31 December 2022 under Title II and chapter 5 of Title III (master-mentor tracks). The premium for such a track is therefore still governed by this agreement when it falls due after 31 December 2022 (at the earliest in the 13th month after the annex).","evidenceIds":["e22","e23","e24","e25","e26"]}]}}
```

## lk-626f9514-9255-4ffa-bcc1-726b7479ea6b

- inputSha256: `e31ea3783bc2043c6da5233bb8eaf207f79d78204fa060ff9a0b3973fe66c2dc`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-travel/p-f42b2432d458aa550b1caf99 (cited), pc124-cao-2023-06-26-travel/p-c0c94abef20616faad8ff87c (context), pc124-cao-2023-06-26-travel/p-67358ca5d03f89bd103065c0 (cited), pc124-cao-2023-06-26-travel/p-8a6f3caa73d093cb06cb5991 (cited), pc124-cao-2023-06-26-travel/p-63d2a114ab4a458129ee08e7 (context), pc124-cao-2019-09-30-travel/p-43f9ce0dcb244d3b48eab490 (context), pc124-cao-2019-09-30-travel/p-64e5cffe60d8112a01a355a9 (cited), pc124-cao-2019-09-30-travel/p-614438400750d4ea88618e54 (context), pc124-cao-2023-06-26-travel/p-e5851a9e49adc33f11df431f (context), pc124-cao-2023-06-26-travel/p-b0402e8414bda4cacbce3074 (cited), pc124-cao-2019-09-30-travel/p-fc1636ff40310e1a9f2150de (context), pc124-cao-2019-09-30-travel/p-4819a2ab68bd4209906f1bc3 (cited), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (context), pc124-travel-cao-binding-2024-09-01/p-e48e5738f9a37663b00c4bf9 (context), pc124-travel-cao-binding-2024-09-01/p-e2546be1be955c0f2a6e3c91 (cited), pc124-travel-cao-binding-2024-09-01/p-48f90d63dc4170dea69a6f19 (context), pc124-travel-cao-binding-2024-09-01/p-bf5a564835d225cf78d2f020 (cited), pc124-travel-cao-binding-2024-09-01/p-f10d37be0057b8e753a4cd24 (context), pc124-travel-cao-binding-2024-09-01/p-6891b8ffff0f71a68f016629 (cited), pc124-travel-cao-binding-2024-09-01/p-c9161992e2d90cd627b15edb (context), pc124-travel-cao-binding-2024-09-01/p-764f2e088b03c8b93b717d9d (context), pc124-travel-cao-binding-2024-09-01/p-ec08af7588c73f51f927e13e (cited), pc124-travel-cao-binding-2024-09-01/p-c35d901a488c4c48d9861cb4 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), collective-agreements-act-1968/p-7e368a41bca44b22b1a24544 (context), collective-agreements-act-1968/p-a697d61c3b1144682431b98f (cited), collective-agreements-act-1968/p-37886b99f618efb80ac3e3f7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-626f9514-9255-4ffa-bcc1-726b7479ea6b","kind":"financial","title":"PC 124 mobility allowance base amounts for a worker travelling alone to the site in a company vehicle (CAO 26 June 2023, from 1 September 2023)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-f42b2432d458aa550b1caf99","quote":"CAO van 26 juni 2023"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-67358ca5d03f89bd103065c0","quote":"Artikel3. In artikelS, § 4 van de voormelde cao van"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-67358ca5d03f89bd103065c0","quote":"mobiliteitsvergoeding voor de arbeider die op"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-67358ca5d03f89bd103065c0","quote":"vraag van de werkgever met een bedrijfsvoertuig"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-67358ca5d03f89bd103065c0","quote":"zich alleen verplaatst naar de werf en voor wie"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-67358ca5d03f89bd103065c0","quote":"geen collectiefvervoer mogelijk is, vervangen door"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-67358ca5d03f89bd103065c0","quote":"a tot 59 km € 0,1000"},{"id":"e8","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-67358ca5d03f89bd103065c0","quote":"60 tot 77 km € 0,1060"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-67358ca5d03f89bd103065c0","quote":"78 tot 103 km € 0,1085"},{"id":"e10","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-8a6f3caa73d093cb06cb5991","quote":"104 tot 129 km € 0,1110"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-8a6f3caa73d093cb06cb5991","quote":"130 tot 155 km € 0,1162"},{"id":"e12","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-8a6f3caa73d093cb06cb5991","quote":"156 tot 207 km € 0,1209"},{"id":"e13","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-8a6f3caa73d093cb06cb5991","quote":"208 tot 259 km € 0,1236"},{"id":"e14","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-8a6f3caa73d093cb06cb5991","quote":"260 km en meer € 0,1261"},{"id":"e15","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-64e5cffe60d8112a01a355a9","quote":"basis bed rag te vermenigvuldigen met het totaal"},{"id":"e16","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-b0402e8414bda4cacbce3074","quote":"Artikel 6. Deze cao treedt in werking op 1"},{"id":"e17","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-b0402e8414bda4cacbce3074","quote":"opzegmodaliteiten als de voormelde cao van 30"},{"id":"e18","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-4819a2ab68bd4209906f1bc3","quote":"afstand die per dag wordt afgelegd minstens 10 km"},{"id":"e19","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-4819a2ab68bd4209906f1bc3","quote":"bedraagt, is de mobiliteitsvergoeding verschuldigd"},{"id":"e20","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-b0402e8414bda4cacbce3074","quote":"Artikel 6. Deze cao treedt in werking op 1 Article 6. La présente CCT entre en vigueur le\nseptember 2023. 1er septembre 2023."},{"id":"e21","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre\ndecember 2019 en wordt gesloten voor 2019 et est conclue pour une durée indéterminée,"},{"id":"e22","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-e2546be1be955c0f2a6e3c91","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023"},{"id":"e23","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-bf5a564835d225cf78d2f020","quote":"Inhoudstafel van 7 januari 2025"},{"id":"e24","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-6891b8ffff0f71a68f016629","quote":"de tabel met de basisbedragen van de mobiliteitsvergoeding voor de arbeider die op vraag van de werkgever met een bedrijfsvoertuig zich alleen verplaatst naar de werf en voor wie geen collectief vervoer mogelijk is"},{"id":"e25","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-ec08af7588c73f51f927e13e","quote":"Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2023."},{"id":"e26","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e28","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e29","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen."},{"id":"e30","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid."}],"actor":{"text":"PC 124 employer of a worker who, at the employer's request, travels alone to the site with a company vehicle and for whom collective transport is not possible.","evidenceIds":["e3","e4","e5","e6"]},"action":{"text":"Pays the mobility allowance using the replaced table of base amounts in art. 5 § 4 of the travel-cost CAO of 30 September 2019.","evidenceIds":["e1","e2","e6"]},"conditions":[{"text":"Band chosen by the actual total distance travelled per day (outward and return); the daily amount is the base amount multiplied by the total kilometres actually travelled (rule of the 2019 CAO).","evidenceIds":["e7","e14","e15"]},{"text":"The mobility allowance is due only if the actual total distance travelled per day is at least 10 km; it is then due for all kilometres actually travelled (art. 5 § 1 of the 2019 CAO, not amended in 2023). The first band of the table (0 to 59 km) therefore only pays from 10 km per day.","evidenceIds":["e18","e19"]}],"timing":[{"text":"Applies from 1 September 2023; same validity and notice terms as the 2019 CAO it amends.","evidenceIds":["e16","e17"]},{"text":"General binding force of the 2023 table: under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication. The royal decree of 1 September 2024 was published on 7 January 2025, so it makes the table generally binding from 7 January 2024. From 1 September 2023 to 6 January 2024 the table bound the signatory organisations and the employers that are members of them (art. 19 of the Act). Other PC 124 employers could be bound in that period only under art. 26, which leaves room for a written clause to the contrary in the individual contract and applies from fifteen days after the publication of the notice of deposit (art. 25); that notice is not archived, so their position in that period is unknown.","evidenceIds":["e22","e23","e24","e25","e26","e27","e28","e29","e30"]}],"quantities":[{"text":"Base amount per km (outward and return) by actual total daily distance: 0-59 km EUR 0.1000; 60-77 km EUR 0.1060; 78-103 km EUR 0.1085; 104-129 km EUR 0.1110; 130-155 km EUR 0.1162; 156-207 km EUR 0.1209; 208-259 km EUR 0.1236; 260 km and more EUR 0.1261.","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14"]}],"limitations":["Research package rq-d1350639728522e18d84143ddce8e7eb (passages p-f42b2432d458aa550b1caf99, p-67358ca5d03f89bd103065c0, p-b0402e8414bda4cacbce3074). Rows from 104 km onwards are on the next extracted passage p-8a6f3caa73d093cb06cb5991 (context).","Table geometry checked: each extracted line holds one band with the Dutch amount and the identical French amount; the first band reads \"a tot 59 km\" in the extraction, an OCR error for \"0 tot 59 km\" (the 2019 table reads \"o tot 59 km\").","These are 2023 base amounts. The CAO of 5 February 2026 (198496/CO/124) amends arts. 1, 6 and 10 of the 2019 CAO but, as read, not art. 5 § 4; later indexation or replacement of these base amounts by other agreements was not verified. Do not use as current rates without checking.","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The CAO of 30 September 2019 (156421/CO/124) was declared generally binding by royal decree of 6 September 2020 (archived as pc124-travel-cao-2019-binding-2020-09-06, Official Gazette 7 October 2020) and the amending CAO of 26 June 2023 (181686/CO/124) was declared generally binding by royal decree of 1 September 2024 (archived as pc124-travel-cao-binding-2024-09-01, Official Gazette 7 January 2025), so generally binding from 7 January 2024 (see timing); the Gazette annex of the latter confirms the table, including the first band 0 to 59 km. Evidence quotes come from the deposited copy, not from the Gazette text, except in the timing entry on general binding force.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-09-01","evidenceIds":["e20","e21"],"note":"Art. 6 of the agreement of 26 June 2023: in force from 1 September 2023. This is the start under the agreement itself; general binding force runs only from 7 January 2024 (see timing)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-8b66ad3e-e77a-4eea-9afc-831601c0d947

- inputSha256: `f2802aecba306a2399548332e2b71f1a5415f0928f86a649c4b8ce80c825b0a0`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-150b85320014a83cf4898dfc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-605abf84e2d27269a214178b (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-4a124631df4b1cfc024252cc (cited), pc124-travel-cao-binding-2015-04-10/p-24ff730dd2565320c7e476ad (context), pc124-travel-cao-binding-2015-04-10/p-0aa82286abc791a91a873144 (cited), pc124-travel-cao-binding-2015-04-10/p-d9f4596174759da3571e8d14 (context), pc124-cao-2016-02-11-travel-baremas/p-92c5224ff56643e9da7c8f5c (context), pc124-cao-2016-02-11-travel-baremas/p-9b9e9ab7b1f1726c8ca23618 (cited), pc124-cao-2016-02-11-travel-baremas/p-d75b395b1f6d6ae1e89a6564 (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (context), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (cited), pc124-travel-cao-binding-2015-04-10/p-67b327980df3f5b98664e477 (context), pc124-travel-cao-binding-2015-04-10/p-299fe52dcba03a63b09da961 (context), pc124-travel-cao-binding-2015-04-10/p-c4cff17a2a082e1f1c296475 (cited), pc124-travel-cao-binding-2015-04-10/p-410d04a0d55473da687e6bcd (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-travel-cao-binding-2015-04-10/p-35eb8cbe9a74438b62dc567b (context), pc124-travel-cao-binding-2015-04-10/p-14e191b543b3daaed826bb53 (cited), pc124-travel-cao-binding-2015-04-10/p-23058a67c2b04ad83fecbe2f (context), pc124-travel-cao-2019-binding-2020-09-06/p-c40548867028329640005dea (context), pc124-travel-cao-2019-binding-2020-09-06/p-cced9b5fcab7ed9996a0ea7d (cited), pc124-travel-cao-2019-binding-2020-09-06/p-395fa474b54ce7bd07c581f1 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-5f7be50f40f1a0ddca275855 (context), pc124-travel-cao-2019-binding-2020-09-06/p-49dfe9b21cff230147645817 (context), pc124-travel-cao-2019-binding-2020-09-06/p-f225974f6fee2172acb7043b (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f0ca026f5264d89acb617943 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-5b840e083428d4c78d360f4c (context), pc124-travel-cao-2019-binding-2020-09-06/p-47a0d51bd5e07fe4c6e6d87e (context), pc124-travel-cao-2019-binding-2020-09-06/p-1e2cfa2094d9c720769c7c00 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2df1826967734ad49ebf559c (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-9c80802500f02a3c75c49c3c (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-68550cecf3f2c69f0b4e8c77 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-bc9109a6b689bfcb9933c61f (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-b7fa779292bd989a25679cc1 (cited), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-099803f8e87e1387671a964d (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-07fb667b657e2a8c8f873841 (cited), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-fffa21a26c4704f4e255424a (cited), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-7c48a25a1e09b89e24e97084 (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-ffa9e9e9a8fcf59d39dde69f (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-352e75901ce936080c8738a4 (cited), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-e36143b882a0bbc66224ad4f (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-84ef1c28f35ee93a2936a3f2 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-20b371f39fe7d2c1e614de38 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-3584e7c8b10aff7c282c4396 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-1cb9e8912d8cdb4518420f97 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-908af538f7b48cd2a5488059 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-3db7e2cded4cebdef0d376f6 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-361fb58c775d0aeec5ef0350 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-1774c025f5c2f40e3e9cbad6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8b66ad3e-e77a-4eea-9afc-831601c0d947","kind":"financial","title":"PC 124 travel-cost reimbursement scales A and B (historical: 2011 text and 2014 agreement, until 30 November 2019)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-605abf84e2d27269a214178b","quote":"Voor de arbeiders die zich met de trein verplaatsten is het bedrag van de terugbetaling van de reiskosten opgenomen in barema A. Dit barema bepaalt het wekelijks verschuldigd bedrag per afstand in kilometer, zoals vermeld op de treinkaart."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-605abf84e2d27269a214178b","quote":"Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen is het bedrag van de terugbetaling van de reiskosten opgenomen in barema B."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-605abf84e2d27269a214178b","quote":"Bij elke wijziging van de tarieven van het spoorwegvervoer wordt het bedrag van de terugbetaling van de reiskosten vermeld in de barema's A en B aangepast."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-605abf84e2d27269a214178b","quote":"moet de tegemoetkoming afzonderlijk berekend worden voor het traject dat de arbeider per trein aflegt (barema A) en voor het traject dat hij met andere vervoermiddelen aflegt (barema B), en worden de aldus bekomen bedragen opgeteld."},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-605abf84e2d27269a214178b","quote":"wordt voor de ontbrekende afstanden van minder dan 10 km gebruik gemaakt van een eenvormig valorisatietarief van 0,25 EUR per wekelijk afgelegde km."},{"id":"e6","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-0aa82286abc791a91a873144","quote":"Art. 4. De terugbetaling van de reiskosten gebeurt vanaf de eerste"},{"id":"e7","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-0aa82286abc791a91a873144","quote":"de terugbetaling van de reiskosten opgenomen in barema A. Dit"},{"id":"e8","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-0aa82286abc791a91a873144","quote":"barema’s A en B aangepast. De nieuwe barema’s maken telkens het"},{"id":"e9","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-9b9e9ab7b1f1726c8ca23618","quote":"2016. De barema's A en B geldig vanaf 1 februari"},{"id":"e10","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e11","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e12","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-952176e8187fc951aa2fc823","quote":"geregistreerd op 16 september 2014 onder het nummer 123377/CO/124)"},{"id":"e13","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-c4cff17a2a082e1f1c296475","quote":"1 juli 2014 en vervangt hoofdstuk 15 van de collectieve arbeidsovereen-"},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e16","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-14e191b543b3daaed826bb53","quote":"Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een"},{"id":"e17","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-14e191b543b3daaed826bb53","quote":"fietsvergoeding in plaats van de terugbetaling van de reiskosten en de"},{"id":"e18","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-14e191b543b3daaed826bb53","quote":"mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze"},{"id":"e19","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-cced9b5fcab7ed9996a0ea7d","quote":"Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van de terugbetaling van de reiskosten en de mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze collectieve arbeidsovereenkomst."},{"id":"e20","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"De werkgever is echter vrijgesteld van de betaling van de tussenkomsten indien de werkelijke totale afstand die die per dag wordt afgelegd minder dan 10 km bedraagt."},{"id":"e21","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"Deze vrijstelling geldt niet voor de terugbetaling van de reiskosten :"},{"id":"e22","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"- voor de verplaatsingen met de trein;"},{"id":"e23","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"- wanneer de werkgever geen collectief vervoer organiseert en wanneer de arbeider zich op vraag van de werkgever met zijn eigen vervoermiddel van bij hem thuis rechtstreeks naar de mobiele bouwplaats moet verplaatsen."},{"id":"e24","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"In afwijking op artikel 35 van deze collectieve arbeidsovereenkomst, treedt het vorige lid, laatste streepje, in werking op 1 januari 2012."},{"id":"e25","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019"},{"id":"e26","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f0ca026f5264d89acb617943","quote":"§ 2. Deze collectieve arbeidsovereenkomst vervangt de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de tegemoetkoming in de reiskosten (registratienummer : 123377/CO/124)."},{"id":"e27","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-1e2cfa2094d9c720769c7c00","quote":"Beeld van het Belgisch Staatsblad (pdf) van 7 oktober 2020"},{"id":"e28","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-9c80802500f02a3c75c49c3c","quote":"Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011"},{"id":"e29","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-b7fa779292bd989a25679cc1","quote":"Beeld van het Belgisch Staatsblad (pdf) van 11 oktober 2012"},{"id":"e30","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e31","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-07fb667b657e2a8c8f873841","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bij-\ndu 11 février 2016, reprise en annexe, conclue au sein de la Commission lage overgenomen collectieve arbeidsovereenkomst van 11 februari 2016,"},{"id":"e32","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-07fb667b657e2a8c8f873841","quote":"30640 MONITEUR BELGE — 27.02.2017 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e33","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-fffa21a26c4704f4e255424a","quote":"treerd op 7 april 2016 onder het nummer 132620/CO/124)"},{"id":"e34","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-352e75901ce936080c8738a4","quote":"Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op\nle 1er février 2016. 1 februari 2016."},{"id":"e35","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"De arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever"},{"id":"e36","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"Deze is gelijk aan 0,1237 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Met ingang van 1 januari 2012 wordt dit laatste bedrag verhoogd tot 0,1316 EUR per werkelijk afgelegde kilometer."},{"id":"e37","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht."},{"id":"e38","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-3584e7c8b10aff7c282c4396","quote":"1 0,1237"},{"id":"e39","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-1cb9e8912d8cdb4518420f97","quote":"9 1,1133\n10 11,20 0,4850 1,2370"},{"id":"e40","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-361fb58c775d0aeec5ef0350","quote":"1 3,90 0,1316"}],"actor":{"text":"PC 124 employers reimbursing commuting costs.","evidenceIds":["e1","e2"]},"action":{"text":"HISTORICAL rule (2011 text from 1 January 2011, continued by art. 4 of the 2014 agreement until 30 November 2019): must reimburse weekly amounts from scale A (train, per ticket distance) or scale B (other own means, per actual total daily distance), adjusted at every rail tariff change.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"For multimodal trips, train and other segments are calculated separately on scales A and B and added.","evidenceIds":["e4"]}],"exceptions":[{"text":"Bicycle (from 1 July 2014, art. 6 of agreement 123377/CO/124; kept from 1 December 2019 by art. 6 of agreement 156421/CO/124): a worker who travels by bicycle receives a bicycle allowance instead of the travel-cost reimbursement and the mobility allowance of arts. 4 and 5; the allowance amounts are outside this record.","evidenceIds":["e16","e17","e18","e19"]},{"text":"Until 30 June 2014 (art. 30, § 3, of the 2011 text): the employer was exempt from the interventions when the actual total distance travelled per day was below 10 km; this exemption did not apply to the reimbursement of travel costs for train travel nor, from 1 January 2012, where the employer organises no collective transport and the worker must travel at the employer's request with his own means directly from home to the mobile site. For the mobility allowance of the driver of staff, see the next exception.","evidenceIds":["e20","e21","e22","e23","e24"]},{"text":"Driver of staff until 30 June 2014 (art. 30, § 5, of the 2011 text): the worker who, outside working hours, carries staff to and from the workplace with a vehicle provided by the employer receives a corrected mobility allowance (not a travel-cost reimbursement of scale A or B) per kilometre actually travelled from the first kilometre, so not only from a daily distance of 10 km: EUR 0.1237 per kilometre, EUR 0.1316 from 1 January 2012. The annexed scales B list driver amounts from 1 km and no passenger amounts below 10 km. Existing expense allowances that are at least equivalent stay in force.","evidenceIds":["e35","e36","e37","e38","e39","e40"]}],"timing":[{"text":"The 2011 agreement entered into force on 1 January 2011 (art. 35); the royal decree of 20 September 2012 making it generally binding was published in the Gazette of 11 October 2012, so under art. 32 of the Act of 5 December 1968 its general binding effect runs from 11 October 2011 at the earliest. Before that date it bound the signatory organisations and their member employers (art. 19); its effect on other PC 124 employers in that period (art. 26) was not established.","evidenceIds":["e28","e29","e14","e15","e30"]},{"text":"Art. 30 of the agreement of 13 October 2011 (chapter XV) applied until 30 June 2014. From 1 July 2014 art. 11 of the PC 124 agreement of 12 June 2014 on travel costs (123377/CO/124) replaces chapter 15 of the 2011 agreement, and art. 4 of the 2014 agreement keeps scale A (train) and scale B (other own means), their adjustment at every rail tariff change and the separate calculation for combined means, and makes reimbursement due from the first kilometre; it no longer contains the flat EUR 0.25 rate for missing distances under 10 km. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition), which reproduces it with its scales as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014.","evidenceIds":["e6","e7","e8","e10","e11","e12","e13","e14","e15"]},{"text":"New scales A and B valid from 1 February 2016 were annexed to the PC 124 agreement of 11 February 2016 (132620/CO/124), adapted to the rail tariffs of 1 February 2016 under art. 4 of the 2014 agreement. That agreement was made generally binding by the royal decree of 20 January 2017 (Belgian Official Gazette of 27 February 2017, second edition), which reproduces it with its scales as its annex; it entered into force on 1 February 2016, more than a year before that publication, so under art. 32 of the Act of 5 December 1968 it is generally binding only from 27 February 2016. From 1 to 26 February 2016 it bound the signatory organisations and their member employers (art. 19); its effect on other PC 124 employers in that period (art. 26) was not established.","evidenceIds":["e9","e31","e32","e33","e34","e14","e15","e30"]},{"text":"The 2014 agreement applied until 30 November 2019: the agreement of 30 September 2019 (156421/CO/124) enters into force on 1 December 2019 (art. 12, § 1) and replaces the agreement of 12 June 2014 (art. 12, § 2). It was made generally binding by the royal decree of 6 September 2020 (Gazette of 7 October 2020), less than one year after 1 December 2019, so under art. 32 from 1 December 2019. Its art. 4 keeps scales A and B from the first kilometre (current rule: lk-9747ec07-467f-4889-8ef5-66d5a5dcd787).","evidenceIds":["e25","e26","e27","e14","e15"]}],"quantities":[{"text":"Until 30 June 2014: missing distances under 10 km not in the scales: flat 0.25 EUR per weekly travelled km.","evidenceIds":["e5"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter XV (art. 30 and annexes 1 to 4) was replaced from 1 July 2014 by the travel agreement of 12 June 2014 (see timing), itself replaced from 1 December 2019.","Amounts are historical (2011/2012 base) and subject to indexation and later sectoral agreements; do not use as current rates.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Chapter 15 of this agreement (art. 30 and the scales in annexes 1 to 4) was replaced from 1 July 2014 by the PC 124 agreement of 12 June 2014 on travel costs (pc124-cao-2014-06-12-travel-costs, 123377/CO/124, art. 11), which was itself replaced by the agreement of 30 September 2019 (pc124-cao-2019-09-30-travel, art. 12, § 2; amended in 2023 and 2026). This proposition therefore records the 2011 wording and amounts as history only; the rule and amounts in force must be read from the later agreements and are not compared here.","Historical text only; do not use as the current rule. The current rule is art. 4 of the PC 124 travel agreement of 30 September 2019 (scale A train, scale B other means, from the first kilometre): lk-9747ec07-467f-4889-8ef5-66d5a5dcd787; the scales in force from 1 February 2026 (union copy, secondary) are in lk-5309b0e4-be5c-462b-ac73-1713538c8623 and lk-e50847e7-af5c-4a78-a322-36c3079f3d7c. Travel: the agreement of 12 June 2014 (123377/CO/124; made generally binding by the royal decree of 10 April 2015, Gazette of 6 May 2015, archived as pc124-travel-cao-binding-2015-04-10) was replaced from 1 December 2019 by the agreement of 30 September 2019 (156421/CO/124), generally binding by the archived royal decree of 6 September 2020 (lk-184a284d-0122-40b1-b4f1-5dfc6732683f); it was amended by the agreement of 26 June 2023 (181686/CO/124, generally binding by the archived royal decree of 1 September 2024, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9) and by the agreement of 5 February 2026 (198496/CO/124), for which no binding royal decree is archived (the French posting sheet of 13 October 2026, guidance, says binding force was requested).","The royal decree of 10 April 2015 making the travel agreement of 12 June 2014 (123377/CO/124) generally binding is archived as pc124-travel-cao-binding-2015-04-10 (Gazette of 6 May 2015, second edition, pages 24712 to 24721). The 2016 scales agreement (pc124-cao-2016-02-11-travel-baremas) was made generally binding by the royal decree of 20 January 2017 (Gazette of 27 February 2017, second edition, archived as pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20), so generally binding from 27 February 2016 (see timing). General binding force from 1 July 2014 is an application of art. 32 of the Act of 5 December 1968; the decree itself is not quoted for that date. The 2014 agreement is itself history from 1 December 2019.","The bicycle allowance of art. 6 of the 2019 agreement was later replaced by the agreement of 26 June 2023 with the CAO no. 164 rate (lk-1983b488-67dc-458e-af80-61a4e74a59df).","That the 10 km minimum does not apply to the driver of staff is read from the words 'vanaf de eerste kilometer' and from scale B, which lists driver amounts from 1 km. Art. 30, § 3, of the 2011 text exempts the employer below 10 km without naming this driver among its exceptions, and the opening sentence of art. 30, § 5, ties the mobility allowance to that minimum; the text does not settle the relation expressly. The same allowance from 1 July 2014 (art. 5 of the 2014 agreement) is in lk-37729e04-d652-4635-9d60-c67f5b99ee87."]}
```

## lk-9c66213c-40cf-4b7d-a71d-a82ec0939f61

- inputSha256: `2cf9661ca1458740d302d1c57ddc0b30f801e66c9147bf92ad49f09a3c0f7aab`
- dependencyDigests: `{}`
- passages: programme-act-2022-12-26/p-5b3e6ec1dcce75a07c447afe (context), programme-act-2022-12-26/p-43d4c4a22fcd32381611ec58 (cited), programme-act-2022-12-26/p-62be14c5f6fd6727c6ce4bb3 (context), temporary-work-act-1987/p-ec9736e0e062a0560d9ca04b (context), temporary-work-act-1987/p-fc06f506f0299ed63b7d6473 (cited), temporary-work-act-1987/p-e58adcbb4e3ad1f76b2dec2d (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (context), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context), temporary-work-act-1987/p-83b6f4c0b6525891177bdedb (context), temporary-work-act-1987/p-39a3c8128c903413f00bfe78 (cited), temporary-work-act-1987/p-e68014e152d7be0b110948e8 (context), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9c66213c-40cf-4b7d-a71d-a82ec0939f61","kind":"obligation","title":"Presence registration for cleaning and/or maintenance activities within Programme Act 2022 art. 22, 2°: for temporary agency workers the employer's presence-registration duties under the chapter rest on the user (Programme Act 26 December 2022, art. 39, with art. 19 of the Act of 24 July 1987)","actor":{"text":"The user (gebruiker) to whom temporary agency workers are made available, for the presence-registration obligations that under the chapter would rest on the employer of those workers.","evidenceIds":["e1"]},"action":{"text":"Bears, in accordance with art. 19 of the Act of 24 July 1987 on temporary work, temporary agency work and making workers available to users, the presence-registration obligations that under the chapter rest on the employer.","evidenceIds":["e1"]},"conditions":[{"text":"Applies only to cleaning and/or maintenance activities as defined in article 22, 2° (as replaced by the Act of 5 November 2023, art. 17, in force 3 December 2023): a cleaning and/or maintenance activity within article 1 § 1, fifth paragraph, of the royal decree of 9 February 1971 establishing certain joint committees, that is also work in immovable property within article 19 § 2, 2°, third paragraph, of the VAT Code and that is subject to a declaration under article 30bis § 7 of the Act of 27 June 1969, whatever the joint committee of the performing undertaking; the three elements are cumulative (scope recorded in lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8).","evidenceIds":["e5","e6","e7","e8"]},{"text":"During the period in which the temporary agency worker works at the user (art. 19, first paragraph, of the Act of 24 July 1987).","evidenceIds":["e2"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Scope: Title 4 Chapter 1 of the archived consolidated Programme Act (I) of 26 December 2022 (programme-act-2022-12-26, Dutch text consolidated up to 1 April 2026) governs presence registration at workplaces where cleaning and/or maintenance activities are carried out (arts. 22-23, see lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8); it is distinct from the construction-site presence registration of the Wellbeing at Work Act (Checkinatwork). A construction company is concerned only where a presence-registration duty rests on an employer under the chapter, i.e. for cleaning and/or maintenance activities within art. 22, 2° (see the scope condition) performed as contractor or subcontractor (art. 23, 2°); engaging another firm to perform them does not by itself create such a duty.","Commencement of the chapter depends on a royal decree (art. 48, at the latest 1 January 2024; see lk-7a3e90a5-8c1f-4bfa-8abb-2dc5a6d68a47). The Justel annotation of social-penal-code-2010 art. 137/3 (passage p-f4757ca2ab640871041b1e6b, inserted by art. 41 of this Act) gives 1 January 2024. Current force not certified.","The archived eJustice HTML contains legacy-encoded characters rendered as U+FFFD by the current UTF-8 extractor (e.g. the paragraph and degree signs); evidence quotes avoid them. Consult the original before independent review.","Art. 39 transfers the employer's presence-registration duties under the chapter as a whole; it does not list them. They include at least the art. 37, first paragraph duty recorded in lk-d140d99d-3fec-496c-8de5-c319a92e287b. No typed edge is added because the set of transferred duties is not enumerated in the text.","Art. 39 cites the 1987 Act by its full title, which also covers making workers available to users, but refers to its art. 19, which speaks of the temporary agency worker (uitzendkracht). Whether workers made available outside temporary agency work (arts. 31-32 of that Act) are covered was not verified and remains unknown.","Art. 39 has no own sanction line in social-penal-code-2010 art. 137/3 (passage p-f4757ca2ab640871041b1e6b); how a user's breach of a transferred employer duty is sanctioned was not verified.","Cross-check 2026-12-08 (guidance, not law): rsz-ciao-who passage p-1a5c618601d342f94901b74c says organisations using an agency worker must make the registration means available to that worker and/or fix the registration method by contract. It settles nothing beyond art. 39.","Negative scenario: a construction company that uses temporary agency workers for renovation work in a building where an unrelated firm performs the cleaning is not concerned by this transfer, because no presence-registration duty rests on an employer under the chapter for that renovation work; nor is a company that uses no temporary agency workers.","LR5 improvement 2026-12-11: split from the compound record lk-5e43ecbb-4227-458d-8ca9-e3dec70293fb, which joined three duty bearers with different triggers and sanctions; this successor keeps only the user's duties for temporary agency workers under art. 39 (with temporary-work-act-1987 art. 19, evidence e2 added). Quotations are unchanged from the original.","LR5 improvement 2026-12-11: the place where the activities are carried out does not by itself create a duty for the user: art. 39 transfers only duties that rest on an employer under the chapter (art. 23, 2°, programme-act-2022-12-26 passage p-b4dba33c250c01ca9294a416). Quotations are unchanged."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"programme-act-2022-12-26","passageId":"p-43d4c4a22fcd32381611ec58","quote":"De verplichtingen in verband met de aanwezigheidsregistratie, die met toepassing van dit hoofdstuk berusten bij de werkgever zijn,"},{"id":"e2","sourceId":"temporary-work-act-1987","passageId":"p-fc06f506f0299ed63b7d6473","quote":"Gedurende de periode waarin de uitzendkracht bij de gebruiker werkt staat deze in voor de toepassing van de bepalingen van de wetgeving inzake de reglementering en de bescherming van de arbeid welke gelden op de plaats van het werk."},{"id":"e3","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"},{"id":"e4","sourceId":"temporary-work-act-1987","passageId":"p-39a3c8128c903413f00bfe78","quote":"Inwerkingtreding : 30 augustus 1987"},{"id":"e5","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e6","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e7","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e8","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"<W 2023-11-05/04, art. 17, 005; Inwerkingtreding : 03-12-2023>"}],"relationships":[{"type":"SPLIT_FROM","target":"lk-5e43ecbb-4227-458d-8ca9-e3dec70293fb","evidenceIds":["e1"],"note":"Atomic successor: the user's duties under art. 39, which the original combined with the employer's and the contractors' duties."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e3","e4"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 39, Art. 19. The King could set an earlier date; none was found in the archive. The implementing royal decree of 15 May 2024 applies from 1 September 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-aeab4141-11d3-4367-9a17-29192da1327c

- inputSha256: `cd531ad7fae17adfe79932246ba68ce0963bc806804703d526bf901f86ff71bb`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-68550cecf3f2c69f0b4e8c77 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-c08c2d5735bed063f12ca113 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-e62ec8f3e163a3bc368ec3d0 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-20b371f39fe7d2c1e614de38 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-3584e7c8b10aff7c282c4396 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-1cb9e8912d8cdb4518420f97 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-850a641e092b883b9cfee188 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-6eb79df602c7bac53e83d817 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-9ded36e78378a8a556dcf46b (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-c4482b64f0342c888313801f (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-3db7e2cded4cebdef0d376f6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-361fb58c775d0aeec5ef0350 (cited), pc124-travel-cao-binding-2015-04-10/p-c4cff17a2a082e1f1c296475 (cited), pc124-travel-cao-binding-2015-04-10/p-410d04a0d55473da687e6bcd (cited), pc124-travel-cao-binding-2015-04-10/p-c25e6a35afa155fe950f00f5 (context), pc124-cao-2016-02-11-travel-baremas/p-485696c976d3466102fc50ab (context), pc124-cao-2016-02-11-travel-baremas/p-be0b0d189a43f90eb4d943e2 (cited), pc124-cao-2016-02-11-travel-baremas/p-d83b6988f87a543f8cd39f1b (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (context), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (cited), pc124-travel-cao-binding-2015-04-10/p-67b327980df3f5b98664e477 (context), pc124-travel-cao-binding-2015-04-10/p-299fe52dcba03a63b09da961 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2df1826967734ad49ebf559c (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-9c80802500f02a3c75c49c3c (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-bc9109a6b689bfcb9933c61f (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-b7fa779292bd989a25679cc1 (cited), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-099803f8e87e1387671a964d (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-07fb667b657e2a8c8f873841 (cited), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-fffa21a26c4704f4e255424a (cited), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-7c48a25a1e09b89e24e97084 (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-ffa9e9e9a8fcf59d39dde69f (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-352e75901ce936080c8738a4 (cited), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-e36143b882a0bbc66224ad4f (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-5f7be50f40f1a0ddca275855 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-150b85320014a83cf4898dfc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-605abf84e2d27269a214178b (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-4a124631df4b1cfc024252cc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-84ef1c28f35ee93a2936a3f2 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-908af538f7b48cd2a5488059 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-1774c025f5c2f40e3e9cbad6 (context), pc124-travel-cao-binding-2015-04-10/p-86ce34c41bf059fa55b0816c (context), pc124-travel-cao-binding-2015-04-10/p-f9690e14723a534efa59fd75 (cited), pc124-travel-cao-binding-2015-04-10/p-35eb8cbe9a74438b62dc567b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-aeab4141-11d3-4367-9a17-29192da1327c","kind":"reference","title":"PC 124 mobility scales A and B annexed for 2011 and 2012","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-c08c2d5735bed063f12ca113","quote":"Barema A. Arbeiders die met de trein reizen"},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-c08c2d5735bed063f12ca113","quote":"(geldig vanaf 1 februari 2011)"},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-3584e7c8b10aff7c282c4396","quote":"150 82,00 12,2700"},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-3584e7c8b10aff7c282c4396","quote":"Barema B. Arbeiders die zich met andere"},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-6eb79df602c7bac53e83d817","quote":"* De werkelijke totale afstand per dag is het totaal aantal km dat de arbeider werkelijk per dag aflegt, dus heen en terug opgeteld (10 km is bijv. gelijk aan 5 km heen en 5 km terug)."},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-6eb79df602c7bac53e83d817","quote":"(geldig vanaf 1 februari 2012)"},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-3db7e2cded4cebdef0d376f6","quote":"150 82,00 13,0500"},{"id":"e8","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-3db7e2cded4cebdef0d376f6","quote":"vemermiddelen verplaatsen (geldig vanaf 1 februari 2012)"},{"id":"e9","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-410d04a0d55473da687e6bcd","quote":"(valable à partir du 1er juillet 2014/geldig vanaf 1 juli 2014)"},{"id":"e10","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-be0b0d189a43f90eb4d943e2","quote":"(valable à partir du / geldig vanaf 01.02.2016)"},{"id":"e11","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e12","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e13","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-952176e8187fc951aa2fc823","quote":"geregistreerd op 16 september 2014 onder het nummer 123377/CO/124)"},{"id":"e14","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-c4cff17a2a082e1f1c296475","quote":"1 juli 2014 en vervangt hoofdstuk 15 van de collectieve arbeidsovereen-"},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e17","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-9c80802500f02a3c75c49c3c","quote":"Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011"},{"id":"e18","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-b7fa779292bd989a25679cc1","quote":"Beeld van het Belgisch Staatsblad (pdf) van 11 oktober 2012"},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e20","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-07fb667b657e2a8c8f873841","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bij-\ndu 11 février 2016, reprise en annexe, conclue au sein de la Commission lage overgenomen collectieve arbeidsovereenkomst van 11 februari 2016,"},{"id":"e21","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-07fb667b657e2a8c8f873841","quote":"30640 MONITEUR BELGE — 27.02.2017 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e22","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-fffa21a26c4704f4e255424a","quote":"treerd op 7 april 2016 onder het nummer 132620/CO/124)"},{"id":"e23","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-352e75901ce936080c8738a4","quote":"Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op\nle 1er février 2016. 1 februari 2016."},{"id":"e24","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"De werkgever is echter vrijgesteld van de betaling van de tussenkomsten indien de werkelijke totale afstand die die per dag wordt afgelegd minder dan 10 km bedraagt."},{"id":"e25","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"Deze vrijstelling geldt niet voor de terugbetaling van de reiskosten :"},{"id":"e26","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"- voor de verplaatsingen met de trein;"},{"id":"e27","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"- wanneer de werkgever geen collectief vervoer organiseert en wanneer de arbeider zich op vraag van de werkgever met zijn eigen vervoermiddel van bij hem thuis rechtstreeks naar de mobiele bouwplaats moet verplaatsen."},{"id":"e28","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"In afwijking op artikel 35 van deze collectieve arbeidsovereenkomst, treedt het vorige lid, laatste streepje, in werking op 1 januari 2012."},{"id":"e29","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"De arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever"},{"id":"e30","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"Deze is gelijk aan 0,1237 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Met ingang van 1 januari 2012 wordt dit laatste bedrag verhoogd tot 0,1316 EUR per werkelijk afgelegde kilometer."},{"id":"e31","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht."},{"id":"e32","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-3584e7c8b10aff7c282c4396","quote":"1 0,1237"},{"id":"e33","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-1cb9e8912d8cdb4518420f97","quote":"9 1,1133\n10 11,20 0,4850 1,2370"},{"id":"e34","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-361fb58c775d0aeec5ef0350","quote":"1 3,90 0,1316"},{"id":"e35","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-f9690e14723a534efa59fd75","quote":"buiten de werkuren met een voertuig ter beschikking gesteld door de"},{"id":"e36","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-f9690e14723a534efa59fd75","quote":"Deze is gelijk aan 0,1316 EUR per werkelijk afgelegde kilometer vanaf"},{"id":"e37","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-f9690e14723a534efa59fd75","quote":"de eerste kilometer. Bestaande onkostenvergoedingen die minstens"},{"id":"e38","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"gelijk aan 0,0818 EUR vermenigvuldigd met het aantal kilometers vermeld op de treinkaart. Met ingang van 1 januari 2012 wordt dit bedrag verhoogd tot 0,0870 EUR."},{"id":"e39","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-4a124631df4b1cfc024252cc","quote":"Bedrag per 1 januari 2011 Bedrag vanaf 1 januari 2012"}],"actor":{"text":"PC 124 employers applying the Art. 30 travel-cost reimbursement and mobility allowance.","evidenceIds":["e1","e4"]},"action":{"text":"Annexes 1-4 set the weekly train-ticket reimbursement and daily mobility allowance (scale A) and the weekly reimbursement and daily passenger/driver mobility allowance (scale B) per kilometre band.","evidenceIds":["e1","e4"]},"conditions":[{"text":"For scale B the actual total daily distance is the round-trip total (e.g. 10 km = 5 km out and 5 km back).","evidenceIds":["e5"]}],"exceptions":[{"text":"Until 30 June 2014 (art. 30, § 3, of the 2011 text): the employer was exempt from the interventions when the actual total distance travelled per day was below 10 km; this exemption did not apply to the reimbursement of travel costs for train travel nor, from 1 January 2012, where the employer organises no collective transport and the worker must travel at the employer's request with his own means directly from home to the mobile site. For the driver of staff, see the next exception.","evidenceIds":["e24","e25","e26","e27","e28"]},{"text":"Driver of staff until 30 June 2014 (art. 30, § 5, of the 2011 text): the worker who, outside working hours, carries staff to and from the workplace with a vehicle provided by the employer receives a corrected mobility allowance per kilometre actually travelled from the first kilometre, so not only from a daily distance of 10 km: EUR 0.1237 per kilometre, EUR 0.1316 from 1 January 2012. The annexed scales B list driver amounts from 1 km and no passenger amounts below 10 km. Existing expense allowances that are at least equivalent stay in force.","evidenceIds":["e29","e30","e31","e32","e33","e34"]},{"text":"Driver of staff from 1 July 2014 (art. 5 of the 2014 agreement): the same corrected mobility allowance, EUR 0.1316 per kilometre actually travelled from the first kilometre, for the worker who, outside working hours, carries staff to and from the workplace with a vehicle provided by the employer (for its end, see lk-37729e04-d652-4635-9d60-c67f5b99ee87).","evidenceIds":["e35","e36","e37"]}],"timing":[{"text":"Annex 1-2 scales valid from 1 February 2011; Annex 3-4 scales valid from 1 February 2012. Art. 30, § 5, raises the mobility allowance per kilometre already from 1 January 2012, one month before the date printed on annexes 3 and 4 (train EUR 0.0818 to 0.0870; driver of staff EUR 0.1237 to 0.1316; the distance bands for other own means likewise).","evidenceIds":["e2","e6","e8","e38","e39","e30"]},{"text":"General binding effect of the scales: The 2011 agreement entered into force on 1 January 2011 (art. 35); the royal decree of 20 September 2012 making it generally binding was published in the Gazette of 11 October 2012, so under art. 32 of the Act of 5 December 1968 its general binding effect runs from 11 October 2011 at the earliest. Before that date it bound the signatory organisations and their member employers (art. 19); its effect on other PC 124 employers in that period (art. 26) was not established.","evidenceIds":["e17","e18","e15","e16","e19"]},{"text":"Art. 30 of the agreement of 13 October 2011 (chapter XV) applied until 30 June 2014. From 1 July 2014 art. 11 of the PC 124 agreement of 12 June 2014 on travel costs (123377/CO/124) replaces chapter 15 of the 2011 agreement, and the 2014 agreement annexes new scales A and B valid from 1 July 2014. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition), which reproduces it with its scales as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014.","evidenceIds":["e9","e11","e12","e13","e14","e15","e16"]},{"text":"Scales valid from 1 February 2016 were annexed to the PC 124 agreement of 11 February 2016 (132620/CO/124). That agreement was made generally binding by the royal decree of 20 January 2017 (Belgian Official Gazette of 27 February 2017, second edition), which reproduces it with its scales as its annex; it entered into force on 1 February 2016, more than a year before that publication, so under art. 32 of the Act of 5 December 1968 it is generally binding only from 27 February 2016. From 1 to 26 February 2016 it bound the signatory organisations and their member employers (art. 19); its effect on other PC 124 employers in that period (art. 26) was not established.","evidenceIds":["e10","e20","e21","e22","e23","e15","e16","e19"]}],"quantities":[{"text":"Example (scale A, 150 km): weekly train-ticket amount 82.00 EUR and daily mobility allowance 12.2700 EUR (2011) and 13.0500 EUR (2012), consistent with 0.0818 and 0.0870 EUR/km x 150.","evidenceIds":["e3","e7"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter XV (art. 30 and annexes 1 to 4) was replaced from 1 July 2014 by the travel agreement of 12 June 2014 (see timing), itself replaced from 1 December 2019.","Amounts are historical (2011/2012 base) and subject to indexation and later sectoral agreements; do not use as current rates.","Table rows were extracted from HTML and column alignment was inferred; verify against the Belgisch Staatsblad image. Art. 37 (social peace clause until 31 December 2012) shares passage p-c08c2d5735bed063f12ca113 and was not proposed as it does not concern workforce management.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Chapter 15 of this agreement (art. 30 and the scales in annexes 1 to 4) was replaced from 1 July 2014 by the PC 124 agreement of 12 June 2014 on travel costs (pc124-cao-2014-06-12-travel-costs, 123377/CO/124, art. 11), which was itself replaced by the agreement of 30 September 2019 (pc124-cao-2019-09-30-travel, art. 12, § 2; amended in 2023 and 2026). This proposition therefore records the 2011 wording and amounts as history only; the rule and amounts in force must be read from the later agreements and are not compared here.","Historical text only; do not use as the current rule. The current scales are those issued under the PC 124 travel agreement of 30 September 2019; the scales in force from 1 February 2026 (union copy, secondary) are in lk-5309b0e4-be5c-462b-ac73-1713538c8623, lk-e50847e7-af5c-4a78-a322-36c3079f3d7c and lk-b8a1565d-56d8-401f-b010-ab69549d513a; the 2019 per-km base amounts are in lk-110377b1-8485-4e3d-a7bd-856be708a419 and the 2023 company-vehicle table in lk-626f9514-9255-4ffa-bcc1-726b7479ea6b. Travel: the agreement of 12 June 2014 (123377/CO/124; made generally binding by the royal decree of 10 April 2015, Gazette of 6 May 2015, archived as pc124-travel-cao-binding-2015-04-10) was replaced from 1 December 2019 by the agreement of 30 September 2019 (156421/CO/124), generally binding by the archived royal decree of 6 September 2020 (lk-184a284d-0122-40b1-b4f1-5dfc6732683f); it was amended by the agreement of 26 June 2023 (181686/CO/124, generally binding by the archived royal decree of 1 September 2024, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9) and by the agreement of 5 February 2026 (198496/CO/124), for which no binding royal decree is archived (the French posting sheet of 13 October 2026, guidance, says binding force was requested).","The royal decree of 10 April 2015 making the travel agreement of 12 June 2014 (123377/CO/124) generally binding is archived as pc124-travel-cao-binding-2015-04-10 (Gazette of 6 May 2015, second edition, pages 24712 to 24721). The 2014 scales (valid from 1 July 2014) and the 2016 scales (valid from 1 February 2016; pc124-cao-2016-02-11-travel-baremas, made generally binding by the royal decree of 20 January 2017, Gazette of 27 February 2017, second edition, archived as pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20, so generally binding from 27 February 2016, see timing) are cited only to date the replacement; their rows are not compared with the 2011 and 2012 tables. General binding force from 1 July 2014 is an application of art. 32 of the Act of 5 December 1968; the decree itself is not quoted for that date. The 2014 agreement is itself history from 1 December 2019.","That the 10 km minimum does not apply to the driver of staff is read from the words 'vanaf de eerste kilometer' and from scale B, which lists driver amounts from 1 km. Art. 30, § 3, of the 2011 text exempts the employer below 10 km without naming this driver among its exceptions, and the opening sentences of art. 30, § 5, and of art. 5 of the 2014 agreement tie the mobility allowance to that minimum; neither text settles the relation expressly."]}
```

## lk-b426181c-df27-4fe4-ab00-f89406c6d538

- inputSha256: `7aef907f0a0c0d078b42beb68aca73085d4e5b167e3241646a5be2d1133ae18b`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-177ed527e5742e84cee5e772 (context), pc124-cao-2023-06-26-training-employment/p-25e088715bef206eaaddba10 (cited), pc124-cao-2023-06-26-training-employment/p-e87364401f58e911993b397b (cited), pc124-cao-2023-06-26-training-employment/p-9fb7d284a495a802198491a8 (cited), pc124-cao-2023-06-26-training-employment/p-eef3771984463551c03ab672 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-6fb6f9b06cf3b552c9993be8 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b36aa9abe8b2f8d01317d50b (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0c8e2ed747542323c4706280 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-3af220cdf5396c6fc0236d2c (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-8068c2dc14a2949aa9da50f5 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0fc40ce24092c291da26dd52 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-25ced9cd9132df652cf7c6dd (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-5a94dd69d9d4f1ec3f394453 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-45832e2b742ea7f37a7887e7 (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-fa62c8147e946f7cb029fb13 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-570a9cf8be09073fa704809f (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-a90632d1e1e2ae50188db9df (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-eeb072ac42033c73336c40c8 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-b5528c425be2fd5f050ae298 (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-14a815b99e2f90cf284a7ec7 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-a55451a476d8bf4a01688b77 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-ad492a1848842f83193deeff (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-2d9531bf87846732f48f85de (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-2ce5038896c5a1f964abfa58 (cited), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-ec4cb03e970685678ed18c89 (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-58e88cffefe068c557136e98 (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-28346577f41908ccc240b74f (cited), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-7fc6ed8e8c34888d80f6382c (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c7eab7fa81c14d1aa65787b9 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b9fb6dfb444d47445cce1e82 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b6ca515416c651065e621c86 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-0ebf6cebaec868fc0a59dfe9 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-329e7aa1f160672b1caf3a3c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b426181c-df27-4fe4-ab00-f89406c6d538","kind":"definition","title":"PC 124 training CAO 2023 arts. 27-28: digital training (classroom or remote), at most 20 participants, minimum 2 hours","actor":{"text":"PC 124 blue-collar workers following digital training (all or part of a trade or safety training using digital tools, in person or remotely).","evidenceIds":["e1"]},"action":{"text":"Digital training may be followed in a training centre meeting the CAO's conditions or on company premises; the number of participants may not exceed 20.","evidenceIds":["e2","e3","e4"]},"timing":[{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e6"]},{"text":"General binding force: the agreement (181689/CO/124) was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2023, more than a year before 27 August 2024, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 27 August 2023. That decree ceased to have effect when the original term ended on 31 December 2024 (art. 33 of that Act). The agreement of 3 July 2025, which extends the fixed-term parts from 1 January 2025, was made generally binding by the royal decree of 11 January 2026 (Belgian Official Gazette of 23 January 2026), so on the same rule only from 23 January 2025; no binding decree covers 1 to 22 January 2025. The decrees for the two later extensions reach back to the start of those agreements (1 January and 1 April 2026; see limitations).","evidenceIds":["e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e22","e23","e24","e25"]}],"quantities":[{"text":"Minimum duration 2 hours, by derogation from the 4-hour minimum of art. 20 § 2; maximum 20 participants.","evidenceIds":["e4","e5"]}],"limitations":["Research package rq-e0f8ed87fc5fc2c1b00b48a753350611 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. It was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), archived as pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 (see timing). Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (made binding by royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026 respectively, all archived; the agreement of 5 February 2026 also inserts art. 42/1 on monitoring of winter training); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-25e088715bef206eaaddba10","quote":"Artikel27. Onder digitale opleiding in de zin van Article 27. Par formation digitale au sens de cette"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-e87364401f58e911993b397b","quote":"Deze kan door de arbeider worden gevolgd in een Elle peut être suivie par l'ouvrier dans un centre de"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-e87364401f58e911993b397b","quote":"lokalen van de onderneming. Om de kwaliteit van l'entreprise. Afin d'assurer une formation de"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-e87364401f58e911993b397b","quote":"deelnemers niet meer dan 20 bedragen. dépasser 20 personnes."},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-9fb7d284a495a802198491a8","quote":"Artikel 28. In afwijking van artikel20, § 2, bedraagt Article 28. Par dérogation à l'article 20, § 2, une"},{"id":"e6","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e8","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"98576 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE"},{"id":"e10","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"12 AUGUSTUS 2024. — Koninklijk besluit waarbij algemeen verbin- 12 AOUT 2024. — Arrêté royal rendant obligatoire la convention"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-0c8e2ed747542323c4706280","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission"},{"id":"e12","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-3af220cdf5396c6fc0236d2c","quote":"geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)"},{"id":"e13","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-25ced9cd9132df652cf7c6dd","quote":"overeenkomst gesloten voor bepaalde duur. Zij treedt in werking op durée déterminée. Elle entre en vigueur le 1er janvier 2023 et prend fin\n1 januari 2023 en verstrijkt op 31 december 2024. le 31 décembre 2024."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e18","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-45832e2b742ea7f37a7887e7","quote":"Inhoudstafel van 23 januari 2026"},{"id":"e19","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-570a9cf8be09073fa704809f","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 3 juli 2025"},{"id":"e20","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-b5528c425be2fd5f050ae298","quote":"In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124), wordt artikel 82, § 1 vervangen"},{"id":"e21","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-ad492a1848842f83193deeff","quote":"Ze treedt in werking op 1 januari 2025 en houdt op van kracht te zijn op 31 december 2025."},{"id":"e22","sourceId":"pc124-extension-cao-2025-12-11-binding-2026-03-30","passageId":"p-2ce5038896c5a1f964abfa58","quote":"Inhoudstafel van 20 april 2026"},{"id":"e23","sourceId":"pc124-extension-cao-2025-12-11-binding-2026-03-30","passageId":"p-28346577f41908ccc240b74f","quote":"Ze treedt in werking op 1 januari 2026 en houdt op van kracht te zijn op 31 maart 2026."},{"id":"e24","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-c7eab7fa81c14d1aa65787b9","quote":"Inhoudstafel van 21 september 2026"},{"id":"e25","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-0ebf6cebaec868fc0a59dfe9","quote":"Ze treedt in werking op 1 april 2026 en houdt op van kracht te zijn op 31 december 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e7"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e8"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4

- inputSha256: `193e0b77ee5d834f1920ec77db0aa32b6e7eeb13e5f2ca92fb3107122fa0e4bd`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-travel/p-63d2a114ab4a458129ee08e7 (context), pc124-cao-2023-06-26-travel/p-e5851a9e49adc33f11df431f (cited), pc124-cao-2023-06-26-travel/p-b0402e8414bda4cacbce3074 (cited), pc124-cao-2026-02-05-travel/p-3de8125b7bcca19d74ec9788 (context), pc124-cao-2026-02-05-travel/p-b408f177a0c7fc3829e14a26 (cited), pc124-cao-2026-02-05-travel/p-d8aa833bce7307c9268be136 (cited), pc124-cao-2019-09-30-travel/p-b58ae6a35eb29b7e06bee24b (context), pc124-cao-2019-09-30-travel/p-1afff080f2d15a104b222dca (cited), pc124-cao-2019-09-30-travel/p-c88d93ec392b712f2f892b8f (cited), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (context), pc124-cao-2019-09-30-travel/p-947d98ea79dbc5e3b8097220 (context), pc124-travel-cao-binding-2024-09-01/p-e48e5738f9a37663b00c4bf9 (context), pc124-travel-cao-binding-2024-09-01/p-e2546be1be955c0f2a6e3c91 (cited), pc124-travel-cao-binding-2024-09-01/p-48f90d63dc4170dea69a6f19 (context), pc124-travel-cao-binding-2024-09-01/p-bf5a564835d225cf78d2f020 (cited), pc124-travel-cao-binding-2024-09-01/p-c9161992e2d90cd627b15edb (context), pc124-travel-cao-binding-2024-09-01/p-764f2e088b03c8b93b717d9d (cited), pc124-travel-cao-binding-2024-09-01/p-ec08af7588c73f51f927e13e (cited), pc124-travel-cao-binding-2024-09-01/p-c35d901a488c4c48d9861cb4 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), collective-agreements-act-1968/p-7e368a41bca44b22b1a24544 (context), collective-agreements-act-1968/p-a697d61c3b1144682431b98f (cited), collective-agreements-act-1968/p-37886b99f618efb80ac3e3f7 (context), pc124-deposit-notice-2026-04-01/p-ed1aea246f83e2481c787390 (cited), pc124-deposit-notice-2026-04-01/p-acc3cc21040ffcb18262bd3c (context), pc124-deposit-notice-2026-04-01/p-ae128e204eef00d406019586 (context), pc124-deposit-notice-2026-04-01/p-83cc8f26ed3a0eb4a76c103f (cited), pc124-deposit-notice-2026-04-01/p-47f8677e9bf403c017b835b9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4","kind":"threshold","title":"PC 124 mobility day: one day off after a yearly mobility allowance for 30,000 km (from 1 September 2023), lowered to 28,500 km from 1 January 2026","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-e5851a9e49adc33f11df431f","quote":"ArtikelS. Artikell0, le lid van de voormelde cao"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-e5851a9e49adc33f11df431f","quote":"De arbeider die op jaarbasis (januari-december)"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-e5851a9e49adc33f11df431f","quote":"30.000 km of meer, heeft recht op een"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-e5851a9e49adc33f11df431f","quote":"akkoord met de werkgever.\""},{"id":"e5","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-b0402e8414bda4cacbce3074","quote":"Artikel 6. Deze cao treedt in werking op 1"},{"id":"e6","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-b408f177a0c7fc3829e14a26","quote":"Artikel 5. Artikel 10, 1e lid van de voormelde"},{"id":"e7","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-b408f177a0c7fc3829e14a26","quote":"voor in totaal 28.500 km of meer, heeft recht op"},{"id":"e8","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-b408f177a0c7fc3829e14a26","quote":"een \"mobiliteitsdag\", op te nemen in onderling"},{"id":"e9","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-d8aa833bce7307c9268be136","quote":"komst treedt in werking op 1 januari 2026."},{"id":"e10","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1afff080f2d15a104b222dca","quote":"De werkgever betaalt voor de \"mobiliteitsdag\" het"},{"id":"e11","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1afff080f2d15a104b222dca","quote":"normaal loon, berekend conform het KB van 18"},{"id":"e12","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1afff080f2d15a104b222dca","quote":"de werkgever opgenomen uiterlijk op 31 maart"},{"id":"e13","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1afff080f2d15a104b222dca","quote":"verschuldigd indien de \"mobiliteitsdag\" effectief"},{"id":"e14","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1afff080f2d15a104b222dca","quote":"voor in totaa143.000 km of meer, heeft recht op een"},{"id":"e15","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-d8aa833bce7307c9268be136","quote":"komst treedt in werking op 1 januari 2026. 1er janvier 2026."},{"id":"e16","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-b0402e8414bda4cacbce3074","quote":"Artikel 6. Deze cao treedt in werking op 1 Article 6. La présente CCT entre en vigueur le\nseptember 2023. 1er septembre 2023."},{"id":"e17","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre\ndecember 2019 en wordt gesloten voor 2019 et est conclue pour une durée indéterminée,"},{"id":"e18","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-1afff080f2d15a104b222dca","quote":"niet uitbetalen indien de arbeider de prend pas le {(jour mobilité» ou s'il n'a pas pu le"},{"id":"e19","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-c88d93ec392b712f2f892b8f","quote":"opnemen ingevolge schorsing of beëindiging van rupture de son contrat."},{"id":"e20","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-e2546be1be955c0f2a6e3c91","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023"},{"id":"e21","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-bf5a564835d225cf78d2f020","quote":"Inhoudstafel van 7 januari 2025"},{"id":"e22","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-764f2e088b03c8b93b717d9d","quote":"De arbeider die op jaarbasis (januari-december) een mobiliteitsvergoeding ontvangt voor in totaal 30 000 km of meer"},{"id":"e23","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-ec08af7588c73f51f927e13e","quote":"Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2023."},{"id":"e24","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e25","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e26","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen."},{"id":"e28","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid."},{"id":"e29","sourceId":"pc124-deposit-notice-2026-04-01","passageId":"p-ed1aea246f83e2481c787390","quote":"Inhoudstafel van 1 april 2026"},{"id":"e30","sourceId":"pc124-deposit-notice-2026-04-01","passageId":"p-83cc8f26ed3a0eb4a76c103f","quote":"- wijziging van overeenkomst nummer 156421 van 30/09/2019"},{"id":"e31","sourceId":"pc124-deposit-notice-2026-04-01","passageId":"p-83cc8f26ed3a0eb4a76c103f","quote":"- registratienummer : 198496/CO/1240000."},{"id":"e32","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"zijn de bedingen die verband houden met de individuele betrekkingen tussen werkgever en werknemer, bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde"}],"actor":{"text":"PC 124 worker who, over a calendar year (January-December), receives a mobility allowance for the threshold number of kilometres or more.","evidenceIds":["e2","e3","e7"]},"action":{"text":"Is entitled to one \"mobility day\", taken by mutual agreement with the employer; the employer pays the normal wage for it (unchanged second paragraph of art. 10 of the 2019 CAO).","evidenceIds":["e3","e4","e8","e10","e11"]},"conditions":[{"text":"The normal wage is due only if the mobility day is actually taken; nothing is owed if the worker does not take it or could not take it because of suspension or termination of the contract. The day is taken by agreement at the latest on 31 March of the following year (2019 CAO, art. 10, not amended by the passages read).","evidenceIds":["e12","e13","e18","e19"]}],"timing":[{"text":"30,000 km threshold from 1 September 2023 (2023 amendment of art. 10, first paragraph).","evidenceIds":["e1","e5"]},{"text":"General binding force of the 30,000 km threshold: under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication. The royal decree of 1 September 2024 was published on 7 January 2025, so it makes the threshold generally binding from 7 January 2024. From 1 September 2023 to 6 January 2024 the threshold bound the signatory organisations and the employers that are members of them (art. 19 of the Act). Other PC 124 employers could be bound in that period only under art. 26, which leaves room for a written clause to the contrary in the individual contract and applies from fifteen days after the publication of the notice of deposit (art. 25); that notice is not archived, so their position in that period is unknown.","evidenceIds":["e20","e21","e22","e23","e24","e25","e26","e27","e28"]},{"text":"28,500 km threshold from 1 January 2026 (2026 amendment of the same paragraph).","evidenceIds":["e6","e9"]},{"text":"28,500 km threshold, employers outside the signatory organisations: the Gazette deposit notice listing agreement 198496 (amending agreement 156421 of 30 September 2019) appears in the table of contents of 1 April 2026. Under art. 26 of the Act of 5 December 1968 its clauses on individual relations between employer and worker bind the other PC 124 employers and workers within its scope fifteen days after that notice, so from 16 April 2026 by this reader's count, unless the individual employment contract contains a contrary written clause. From 1 January 2026 it binds the signatory organisations and the employers that are members of them (art. 19). No royal decree making it generally binding is archived.","evidenceIds":["e29","e30","e31","e32","e27","e28","e26","e9"]}],"quantities":[{"text":"Threshold: 30,000 km per calendar year (from 1 September 2023); 28,500 km per calendar year (from 1 January 2026). The original 2019 wording used 43,000 km (context; OCR \"totaa143.000\").","evidenceIds":["e3","e7","e14"]}],"limitations":["Research packages rq-d1350639728522e18d84143ddce8e7eb (p-e5851a9e49adc33f11df431f) and rq-9a8ae15894fef6bcaab9384b3947c926 (p-b408f177a0c7fc3829e14a26, p-d8aa833bce7307c9268be136). Context from the 2019 CAO, art. 10 (p-1afff080f2d15a104b222dca).","How the 30,000 km threshold applies to calendar year 2023 (amendment effective 1 September 2023) and the transition between thresholds were not resolved in the text.","For Flie this matters if mobility-allowance kilometres are totalled per worker per calendar year (E3 mileage data); the payroll provider remains responsible for the allowance.","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The CAO of 30 September 2019 (156421/CO/124) was declared generally binding by royal decree of 6 September 2020 (archived as pc124-travel-cao-2019-binding-2020-09-06, Official Gazette 7 October 2020) and the amending CAO of 26 June 2023 (181686/CO/124) was declared generally binding by royal decree of 1 September 2024 (archived as pc124-travel-cao-binding-2024-09-01, Official Gazette 7 January 2025), so generally binding from 7 January 2024 (see timing); for the amending CAO of 5 February 2026 (198496/CO/124) no royal decree declaring it generally binding is archived in the repository, so it is not established that it binds non-signatory employers by royal decree; art. 26 of the Act of 5 December 1968 applies to its individual normative clauses from 16 April 2026 (see timing). Evidence quotes on the content come from the deposited copies, except the Gazette quote of the 30,000 km threshold in the timing entry on general binding force.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Research proposition based on the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e15","e16","e17"],"note":"1 January 2026 is the start of the current threshold of 28,500 km (agreement of 5 February 2026). The threshold of 30,000 km applied from 1 September 2023 (agreement of 26 June 2023; see timing)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-bf9ea381-4e35-4068-b5ff-8f87c17ef1ef

- inputSha256: `cb35f0edaf52a21c08f504a6c775e6376310c2fef98aa1c63c729197c0d9cda8`
- dependencyDigests: `{}`
- passages: programme-act-2022-12-26/p-7a8ba394d30c01cd4d4566f6 (context), programme-act-2022-12-26/p-bfd190c47798070e3704145e (cited), programme-act-2022-12-26/p-5b3e6ec1dcce75a07c447afe (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (context), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bf9ea381-4e35-4068-b5ff-8f87c17ef1ef","kind":"obligation","title":"Presence registration for cleaning and/or maintenance activities within Programme Act 2022 art. 22, 2°: a contractor or subcontractor engaging a self-employed person ensures that person holds a compatible registration means, otherwise supplies one or contractually provides another registration method; a contractor working in person is responsible for its own compatible means (Programme Act 26 December 2022, art. 37, second to fourth paragraphs)","actor":{"text":"A contractor or subcontractor that engages a self-employed person for cleaning and/or maintenance activities at a workplace within the chapter; and a contractor that itself performs such activities in person.","evidenceIds":["e1","e3"]},"action":{"text":"The contractor or subcontractor engaging a self-employed person must make sure that the self-employed person holds a registration means compatible with the registration device at the workplace; if not, it must either supply one or contractually provide that it will carry out the self-employed person's registration through another registration method referred to in art. 24, section 1, first paragraph, 2°. A contractor that itself performs maintenance and/or cleaning activities in person bears responsibility for a registration means compatible with the registration device used at the workplace.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Applies only to cleaning and/or maintenance activities as defined in article 22, 2° (as replaced by the Act of 5 November 2023, art. 17, in force 3 December 2023): a cleaning and/or maintenance activity within article 1 § 1, fifth paragraph, of the royal decree of 9 February 1971 establishing certain joint committees, that is also work in immovable property within article 19 § 2, 2°, third paragraph, of the VAT Code and that is subject to a declaration under article 30bis § 7 of the Act of 27 June 1969, whatever the joint committee of the performing undertaking; the three elements are cumulative (scope recorded in lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8).","evidenceIds":["e6","e7","e8","e9"]},{"text":"What counts as compatible is defined by royal decree deliberated in the Council of Ministers after advice of the Data Protection Authority (art. 37, fifth paragraph).","evidenceIds":["e4"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Scope: Title 4 Chapter 1 of the archived consolidated Programme Act (I) of 26 December 2022 (programme-act-2022-12-26, Dutch text consolidated up to 1 April 2026) governs presence registration at workplaces where cleaning and/or maintenance activities are carried out (arts. 22-23, see lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8); it is distinct from the construction-site presence registration of the Wellbeing at Work Act (Checkinatwork). A construction company is concerned only where it is itself a contractor or subcontractor for cleaning and/or maintenance activities within art. 22, 2° (see the scope condition), that is, where it undertakes for a price to carry them out or have them carried out (art. 22, 5° and 6°); ordering them as a client does not by itself make it one.","Commencement of the chapter depends on a royal decree (art. 48, at the latest 1 January 2024; see lk-7a3e90a5-8c1f-4bfa-8abb-2dc5a6d68a47). The Justel annotation of social-penal-code-2010 art. 137/3 (passage p-f4757ca2ab640871041b1e6b, inserted by art. 41 of this Act) gives 1 January 2024. Current force not certified.","The archived eJustice HTML contains legacy-encoded characters rendered as U+FFFD by the current UTF-8 extractor (e.g. the paragraph and degree signs); evidence quotes avoid them. Consult the original before independent review.","Compatibility is set by the royal decree of 15 May 2024 (cleaning-attendance-royal-decree-2024, in force 1 September 2024): art. 12 (passage p-971fc297d1ed247a2000ce8d) requires the device at the workplace to accept the art. 5 means listed in lk-3198b52c-6d13-4b68-8fe2-93a163b10c4d. Not linked as a typed edge here; read that record for what counts as compatible.","The 'other registration method' of art. 24, section 1, first paragraph, 2° is recorded in lk-e83c30d0-5465-40f4-9ebf-b8776daf3f91 (not linked as a typed edge here).","Sanction: social-penal-code-2010 art. 137/3, 1° (passage p-f4757ca2ab640871041b1e6b) punishes contractors and subcontractors, their appointees or agents with a level 3 sanction for a breach of art. 37, second, third and fourth paragraphs, the fine multiplied by the number of persons concerned; see lk-db569018-5d31-4d40-a247-49a71adc4ff6.","Not split further: the second to fourth paragraphs share the contractor/subcontractor as duty bearer and the same sanction line (art. 137/3, 1°); the fourth paragraph (contractor working in person) is kept here as the contractor's own-means duty.","Negative scenario: a contractor that engages only employees (no self-employed person) and does not itself work in person has no duty under these paragraphs; the employer duty of the first paragraph is in lk-d140d99d-3fec-496c-8de5-c319a92e287b.","LR5 improvement 2026-12-11: split from the compound record lk-5e43ecbb-4227-458d-8ca9-e3dec70293fb, which joined three duty bearers with different triggers and sanctions; this successor keeps only the contractors' and subcontractors' duties of art. 37, second to fourth paragraphs (sanction art. 137/3, 1°). Quotations are unchanged from the original.","LR5 improvement 2026-12-11: the action now states the art. 37 fourth-paragraph duty of the contractor working in person, whom the actor names."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"programme-act-2022-12-26","passageId":"p-bfd190c47798070e3704145e","quote":"De aannemer of de onderaannemer die een beroep doet op een zelfstandige, moet zich ervan vergewissen dat deze zelfstandige in het bezit is van een registratiemiddel"},{"id":"e2","sourceId":"programme-act-2022-12-26","passageId":"p-bfd190c47798070e3704145e","quote":"Zo niet dient de aannemer of de onderaannemer er hem een te bezorgen of contractueel te bepalen dat hij de registratie van de zelfstandige zal uitvoeren via een andere registratiewijze"},{"id":"e3","sourceId":"programme-act-2022-12-26","passageId":"p-bfd190c47798070e3704145e","quote":"De aannemer die zelf in persoon onderhouds- en/of reinigingsactiviteiten verricht draagt de verantwoordelijkheid voor het registratiemiddel"},{"id":"e4","sourceId":"programme-act-2022-12-26","passageId":"p-bfd190c47798070e3704145e","quote":"wat er onder deze compatibiliteit wordt verstaan."},{"id":"e5","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"},{"id":"e6","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e7","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e8","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e9","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"<W 2023-11-05/04, art. 17, 005; Inwerkingtreding : 03-12-2023>"}],"relationships":[{"type":"SPLIT_FROM","target":"lk-5e43ecbb-4227-458d-8ca9-e3dec70293fb","evidenceIds":["e1","e3"],"note":"Atomic successor: the contractors' and subcontractors' duties under art. 37, second to fourth paragraphs, which the original combined with the employer's and the user's duties."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e5"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 37. The King could set an earlier date; none was found in the archive. The implementing royal decree of 15 May 2024 applies from 1 September 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c31dec2d-91cf-478a-9747-2b3d679f0e55

- inputSha256: `75c30fb5b8d4f548d1cd85220deeecc8696390126f98f7579fcffcda416d0578`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-3c7b8a0ff32d6c0975115112 (context), pc124-cao-2023-06-26-training-employment/p-fe705578bd3ff753e5f654f9 (cited), pc124-cao-2023-06-26-training-employment/p-5681b932c8176face94b4ec8 (cited), pc124-cao-2023-06-26-training-employment/p-3550d1190688d5db423e9fb8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-6fb6f9b06cf3b552c9993be8 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b36aa9abe8b2f8d01317d50b (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0c8e2ed747542323c4706280 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-3af220cdf5396c6fc0236d2c (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-8068c2dc14a2949aa9da50f5 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0fc40ce24092c291da26dd52 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-25ced9cd9132df652cf7c6dd (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-5a94dd69d9d4f1ec3f394453 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-45832e2b742ea7f37a7887e7 (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-fa62c8147e946f7cb029fb13 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-570a9cf8be09073fa704809f (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-a90632d1e1e2ae50188db9df (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-eeb072ac42033c73336c40c8 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-b5528c425be2fd5f050ae298 (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-14a815b99e2f90cf284a7ec7 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-a55451a476d8bf4a01688b77 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-ad492a1848842f83193deeff (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-2d9531bf87846732f48f85de (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-2ce5038896c5a1f964abfa58 (cited), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-ec4cb03e970685678ed18c89 (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-58e88cffefe068c557136e98 (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-28346577f41908ccc240b74f (cited), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-7fc6ed8e8c34888d80f6382c (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c7eab7fa81c14d1aa65787b9 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b9fb6dfb444d47445cce1e82 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b6ca515416c651065e621c86 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-0ebf6cebaec868fc0a59dfe9 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-329e7aa1f160672b1caf3a3c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c31dec2d-91cf-478a-9747-2b3d679f0e55","kind":"definition","title":"PC 124 training CAO 2023 art. 47: master-mentor is a qualified worker with 8 hours of Constructiv-recognised pedagogical training, a validation title or a teaching diploma","actor":{"text":"Qualified blue-collar worker of the company acting as master-mentor for the accompanied worker.","evidenceIds":["e1","e2"]},"action":{"text":"Is responsible for supervising, following up and training the worker and must have followed a Constructiv-recognised pedagogical training of at least 8 hours, or hold a certificate of experience (validation of competences) or a teaching diploma.","evidenceIds":["e1","e2","e3","e4","e5"]},"exceptions":[{"text":"The employer meeting these conditions may act as master-mentor if no qualified worker meets them or wishes to, or if the young worker is the company's first employee (art. 47 § 2, context).","evidenceIds":["e6"]}],"timing":[{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e7"]},{"text":"General binding force: the agreement (181689/CO/124) was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2023, more than a year before 27 August 2024, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 27 August 2023. That decree ceased to have effect when the original term ended on 31 December 2024 (art. 33 of that Act). The agreement of 3 July 2025, which extends the fixed-term parts from 1 January 2025, was made generally binding by the royal decree of 11 January 2026 (Belgian Official Gazette of 23 January 2026), so on the same rule only from 23 January 2025; no binding decree covers 1 to 22 January 2025. The decrees for the two later extensions reach back to the start of those agreements (1 January and 1 April 2026; see limitations).","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e22","e23","e24","e25","e26"]}],"limitations":["Research package rq-e0f8ed87fc5fc2c1b00b48a753350611 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. It was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), archived as pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 (see timing). Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (made binding by royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026 respectively, all archived; the agreement of 5 February 2026 also inserts art. 42/1 on monitoring of winter training); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-fe705578bd3ff753e5f654f9","quote":"Artikel 47. § 1. De verantwoordelijkheid voor de Article 47. § 1er. La responsabilité de"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-fe705578bd3ff753e5f654f9","quote":"arbeider wordt toevertrouwd aan een geschoolde l'ouvrier est confiée à un ouvrier qualifié de"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-fe705578bd3ff753e5f654f9","quote":"De geschoolde arbeider moet een door Constructiv Cet ouvrier qualifié de l'entreprise doit avoir suivi"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-fe705578bd3ff753e5f654f9","quote":"erkende pedagogische opleiding van een minimale une formation pédagogique à l'accompagnement"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-fe705578bd3ff753e5f654f9","quote":"ervaringsbewijs of een pedagogisch diploma Constructiv ou avoir un titre de validation de"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-5681b932c8176face94b4ec8","quote":"§ 2. De bij artikel 1 van deze overeenkomst § 2. L'employeur visé à l'article 1er de cette"},{"id":"e7","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e9","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"},{"id":"e10","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"98576 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"12 AUGUSTUS 2024. — Koninklijk besluit waarbij algemeen verbin- 12 AOUT 2024. — Arrêté royal rendant obligatoire la convention"},{"id":"e12","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-0c8e2ed747542323c4706280","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission"},{"id":"e13","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-3af220cdf5396c6fc0236d2c","quote":"geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)"},{"id":"e14","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-25ced9cd9132df652cf7c6dd","quote":"overeenkomst gesloten voor bepaalde duur. Zij treedt in werking op durée déterminée. Elle entre en vigueur le 1er janvier 2023 et prend fin\n1 januari 2023 en verstrijkt op 31 december 2024. le 31 décembre 2024."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e19","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-45832e2b742ea7f37a7887e7","quote":"Inhoudstafel van 23 januari 2026"},{"id":"e20","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-570a9cf8be09073fa704809f","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 3 juli 2025"},{"id":"e21","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-b5528c425be2fd5f050ae298","quote":"In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124), wordt artikel 82, § 1 vervangen"},{"id":"e22","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-ad492a1848842f83193deeff","quote":"Ze treedt in werking op 1 januari 2025 en houdt op van kracht te zijn op 31 december 2025."},{"id":"e23","sourceId":"pc124-extension-cao-2025-12-11-binding-2026-03-30","passageId":"p-2ce5038896c5a1f964abfa58","quote":"Inhoudstafel van 20 april 2026"},{"id":"e24","sourceId":"pc124-extension-cao-2025-12-11-binding-2026-03-30","passageId":"p-28346577f41908ccc240b74f","quote":"Ze treedt in werking op 1 januari 2026 en houdt op van kracht te zijn op 31 maart 2026."},{"id":"e25","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-c7eab7fa81c14d1aa65787b9","quote":"Inhoudstafel van 21 september 2026"},{"id":"e26","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-0ebf6cebaec868fc0a59dfe9","quote":"Ze treedt in werking op 1 april 2026 en houdt op van kracht te zijn op 31 december 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e8"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e9"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-d140d99d-3fec-496c-8de5-c319a92e287b

- inputSha256: `105c1b1f1e1e39dd57d026aa7dd7adef293e214387b3475fcfea32744035ff26`
- dependencyDigests: `{"lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8": "5ec41511b04e02df6b996877a82c29e741d4bf4f3871506e58e0336638acb32e"}`
- passages: programme-act-2022-12-26/p-7a8ba394d30c01cd4d4566f6 (context), programme-act-2022-12-26/p-bfd190c47798070e3704145e (cited), programme-act-2022-12-26/p-5b3e6ec1dcce75a07c447afe (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (cited), programme-act-2022-12-26/p-a6b08808d447b97ba370501e (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (context), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d140d99d-3fec-496c-8de5-c319a92e287b","kind":"obligation","title":"Presence registration for cleaning and/or maintenance activities within Programme Act 2022 art. 22, 2°: the employer delivers to its employees a registration means compatible with the device used at the workplace (Programme Act 26 December 2022, art. 37, first paragraph)","actor":{"text":"An employer that, as contractor or subcontractor, itself performs cleaning and/or maintenance activities within art. 22, 2° (art. 23, 2°), towards its employees who carry out those assignments for it (art. 23, 1°).","evidenceIds":["e1","e3"]},"action":{"text":"Is responsible for delivering to its employees a registration means that is compatible with the registration device used at the workplace.","evidenceIds":["e1"]},"conditions":[{"text":"Applies only to cleaning and/or maintenance activities as defined in article 22, 2° (as replaced by the Act of 5 November 2023, art. 17, in force 3 December 2023): a cleaning and/or maintenance activity within article 1 § 1, fifth paragraph, of the royal decree of 9 February 1971 establishing certain joint committees, that is also work in immovable property within article 19 § 2, 2°, third paragraph, of the VAT Code and that is subject to a declaration under article 30bis § 7 of the Act of 27 June 1969, whatever the joint committee of the performing undertaking; the three elements are cumulative (scope recorded in lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8).","evidenceIds":["e5","e6","e7","e8"]},{"text":"The chapter, and so this duty, applies to employers that in the capacity of contractor or subcontractor perform cleaning and/or maintenance activities (art. 23, 2°), and to the employees carrying out assignments for those employers (art. 23, 1°); presence at a workplace where another undertaking performs such activities does not by itself make an employer the bearer of this duty. The scope is recorded in lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8.","evidenceIds":["e3"]},{"text":"What counts as compatible is defined by royal decree deliberated in the Council of Ministers after advice of the Data Protection Authority (art. 37, fifth paragraph).","evidenceIds":["e2"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Scope: Title 4 Chapter 1 of the archived consolidated Programme Act (I) of 26 December 2022 (programme-act-2022-12-26, Dutch text consolidated up to 1 April 2026) governs presence registration at workplaces where cleaning and/or maintenance activities are carried out (arts. 22-23, see lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8); it is distinct from the construction-site presence registration of the Wellbeing at Work Act (Checkinatwork). A construction company is concerned by this employer duty only where it itself performs cleaning and/or maintenance activities within art. 22, 2° (see the scope condition) as contractor or subcontractor (art. 23, 2°); engaging another firm to perform them does not make it the bearer of this duty.","Commencement of the chapter depends on a royal decree (art. 48, at the latest 1 January 2024; see lk-7a3e90a5-8c1f-4bfa-8abb-2dc5a6d68a47). The Justel annotation of social-penal-code-2010 art. 137/3 (passage p-f4757ca2ab640871041b1e6b, inserted by art. 41 of this Act) gives 1 January 2024. Current force not certified.","The archived eJustice HTML contains legacy-encoded characters rendered as U+FFFD by the current UTF-8 extractor (e.g. the paragraph and degree signs); evidence quotes avoid them. Consult the original before independent review.","Compatibility is set by the royal decree of 15 May 2024 (cleaning-attendance-royal-decree-2024, in force 1 September 2024): art. 12 (passage p-971fc297d1ed247a2000ce8d) requires the device at the workplace to accept the art. 5 means listed in lk-3198b52c-6d13-4b68-8fe2-93a163b10c4d. Not linked as a typed edge here; read that record for what counts as compatible.","Sanction: social-penal-code-2010 art. 137/3, 2° (passage p-f4757ca2ab640871041b1e6b) punishes the employer, its appointee or agent with a level 3 sanction for a breach of art. 37, first paragraph, the fine multiplied by the number of persons concerned; see lk-db569018-5d31-4d40-a247-49a71adc4ff6.","For temporary agency workers the employer's presence-registration duties rest on the user (art. 39); see lk-9c66213c-40cf-4b7d-a71d-a82ec0939f61.","Negative scenario: a construction company whose workers renovate a building where an unrelated firm performs the cleaning or maintenance, and which itself performs no cleaning or maintenance activity within art. 22, 2° as contractor or subcontractor, is not bound by art. 37, first paragraph; its construction-site attendance falls under the separate Checkinatwork regime.","LR5 improvement 2026-12-11: split from the compound record lk-5e43ecbb-4227-458d-8ca9-e3dec70293fb, which joined three duty bearers with different triggers and sanctions; this successor keeps only the employer's duty of art. 37, first paragraph (sanction art. 137/3, 2°). Quotations are unchanged from the original.","LR5 improvement 2026-12-11: the duty rests on the employer that itself performs art. 22, 2° activities as contractor or subcontractor, not on every employer at the workplace (art. 23, passage p-b4dba33c250c01ca9294a416, evidence e3; scope record lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8). Existing quotations are unchanged."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"programme-act-2022-12-26","passageId":"p-bfd190c47798070e3704145e","quote":"De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de arbeidsplaats gebruikte registratieapparaat."},{"id":"e2","sourceId":"programme-act-2022-12-26","passageId":"p-bfd190c47798070e3704145e","quote":"wat er onder deze compatibiliteit wordt verstaan."},{"id":"e3","sourceId":"programme-act-2022-12-26","passageId":"p-b4dba33c250c01ca9294a416","quote":"de werkgevers en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer onderhouds- en/of reinigingsactiviteiten verrichten;"},{"id":"e4","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"},{"id":"e5","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e6","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e7","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e8","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"<W 2023-11-05/04, art. 17, 005; Inwerkingtreding : 03-12-2023>"}],"relationships":[{"type":"SPLIT_FROM","target":"lk-5e43ecbb-4227-458d-8ca9-e3dec70293fb","evidenceIds":["e1"],"note":"Atomic successor: the employer's duty under art. 37, first paragraph, which the original combined with the contractors' duties and the user's duties."},{"type":"DEPENDS_ON","target":"lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8","evidenceIds":["e3"],"note":"Art. 23, 2° limits the chapter, and so the art. 37 first-paragraph duty, to employers that perform cleaning and/or maintenance activities as contractor or subcontractor; the scope is recorded in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e4"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 37, Art. 23. The King could set an earlier date; none was found in the archive. The implementing royal decree of 15 May 2024 applies from 1 September 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d756ee0c-d4ec-4833-bbdc-447092947c15

- inputSha256: `73fc3730b989bf3a7b182f60189ebf48a153cf8be1ea84fcd4826d5f51bba064`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-09-14-basic-safety/p-99c5c84c755036d3a3a3e8ba (cited), pc124-cao-2023-09-14-basic-safety/p-ed1ad95963db515084fc936c (cited), pc124-cao-2023-09-14-basic-safety/p-2726273ffb67ef35f507dc50 (cited), pc124-cao-2023-09-14-basic-safety/p-4e9883341f0130ad1473d921 (cited), pc124-cao-2023-09-14-basic-safety/p-5333735d7b5b1e64ac8aee04 (cited), pc124-cao-2023-09-14-basic-safety/p-7442816d555ebd4f062826e5 (context), pc124-cao-2022-05-12-basic-safety/p-7e145d9c047ccaa6c8c68ecc (context), pc124-cao-2022-05-12-basic-safety/p-a3992c388a5891f083792ca6 (cited), pc124-cao-2022-05-12-basic-safety/p-8a99ee7ae640a11384c9d707 (context), pc124-cao-2023-09-14-basic-safety/p-50257cbc9555c43d957381b9 (context), pc124-cao-2022-05-12-basic-safety/p-3fdb61c5a1b7c6be3241d7f8 (cited), pc124-cao-2022-05-12-basic-safety/p-39892f31937d369241507dfc (context), pc124-cao-2022-05-12-basic-safety/p-b14f8248f188cd10de314836 (context), pc124-cao-2022-05-12-basic-safety/p-069cab15d631b3b09edfecee (cited), pc124-cao-2022-05-12-basic-safety/p-96e3f835cf084d42042268c6 (context), royal-decree-2001-01-25/p-919cede66e6cf5a677f21423 (context), royal-decree-2001-01-25/p-c991d05c6ff8dd53b9f60246 (cited), royal-decree-2001-01-25/p-7d9f59110285e28a51b491d7 (context), pc124-basic-safety-cao-binding-2024-02-21/p-cbf01bad75754215a5b5da84 (context), pc124-basic-safety-cao-binding-2024-02-21/p-f0e70de9983ded90a29997a0 (cited), pc124-basic-safety-cao-binding-2024-02-21/p-e8e6fbefd4eaab90e1499abd (context), pc124-basic-safety-cao-binding-2024-02-21/p-d44663b779870467cbc263ea (cited), pc124-basic-safety-cao-binding-2024-02-21/p-dad394501340f0f18b9483f7 (context), pc124-basic-safety-cao-binding-2024-02-21/p-bc4991cfb8ef381c0eb2008e (cited), pc124-basic-safety-cao-binding-2024-02-21/p-6fe461a171376d6f6283c0a6 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-agency-work-binding-2015-10-26/p-b8253394cb8ee94ef9ec5fbd (context), pc124-agency-work-binding-2015-10-26/p-502fe3da9537254ce449a857 (cited), pc124-agency-work-binding-2015-10-26/p-b17925d98682f03f4cfb403c (context), pc124-agency-work-binding-2015-10-26/p-f5954f81477001ba9dd045d4 (cited), pc124-agency-work-binding-2015-10-26/p-ef84c562e88cba7c27aa44d6 (cited), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d756ee0c-d4ec-4833-bbdc-447092947c15","kind":"deadline","title":"PC 124 sector entrants: basic safety training before starting site work if possible, and in any case within the month after starting on a site (from 15 April 2023)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-ed1ad95963db515084fc936c","quote":"ArtikelS. § 1. Tweede lid van artikel 8 van de cao"},{"id":"e2","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-ed1ad95963db515084fc936c","quote":"\"Vanaf 15 april 2023, zullen de sectorintreders de"},{"id":"e3","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-ed1ad95963db515084fc936c","quote":"basisveiligheidsopleiding gevolgd moeten hebben"},{"id":"e4","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-ed1ad95963db515084fc936c","quote":"indien mogelijk vooraleer de werkzaamheden op"},{"id":"e5","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-ed1ad95963db515084fc936c","quote":"de tijdelijke of mobiele bouwplaats aan te vatten,"},{"id":"e6","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-ed1ad95963db515084fc936c","quote":"en in elk geval, binnen een termijn van de maand"},{"id":"e7","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-ed1ad95963db515084fc936c","quote":"die volgt op het begin van hun tewerkstelling op"},{"id":"e8","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-2726273ffb67ef35f507dc50","quote":"§ 2. Eerste lid van artikel8 vervalt op 15 april 2023."},{"id":"e9","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-4e9883341f0130ad1473d921","quote":"Artikel7. Deze overeenkomst wordt gesloten voor"},{"id":"e10","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-4e9883341f0130ad1473d921","quote":"onbepaalde duur. Zij treedt in werking op 15 april"},{"id":"e11","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-5333735d7b5b1e64ac8aee04","quote":"het Bouwbedrijfressorteren en op de arbeiders die"},{"id":"e12","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-a3992c388a5891f083792ca6","quote":"bedoelde arbeiders voldoen aan de verplichting"},{"id":"e13","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-a3992c388a5891f083792ca6","quote":"indien ze het bewijs leveren dat"},{"id":"e14","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-a3992c388a5891f083792ca6","quote":"• ze reeds in het bezit zijn van een geldig VCA-"},{"id":"e15","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-99c5c84c755036d3a3a3e8ba","quote":"\"ze in de afgelopen 10 jaar ten minste 5 jaar"},{"id":"e16","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-3fdb61c5a1b7c6be3241d7f8","quote":"deze heeft geleid tot een geldig VCA-certificaat en"},{"id":"e17","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-3fdb61c5a1b7c6be3241d7f8","quote":"gelijkgesteld met de in het kader van deze"},{"id":"e18","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-069cab15d631b3b09edfecee","quote":"Deze bepaling doet geen afbreuk aan de regels die"},{"id":"e19","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-069cab15d631b3b09edfecee","quote":"125614/CO/124) die integraal van toepassing"},{"id":"e20","sourceId":"royal-decree-2001-01-25","passageId":"p-c991d05c6ff8dd53b9f60246","quote":"maand nadat deze werknemer de werkzaamheden heeft aangevat."},{"id":"e21","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-ed1ad95963db515084fc936c","quote":"qui suit le début de leur occupation.\""},{"id":"e22","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-f0e70de9983ded90a29997a0","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 14 september 2023, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen."},{"id":"e23","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-d44663b779870467cbc263ea","quote":"Publicatie van 6 maart 2024"},{"id":"e24","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-bc4991cfb8ef381c0eb2008e","quote":"Zij treedt in werking op 15 april 2023."},{"id":"e25","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e26","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"In ieder geval dient de gebruiker er op toe te zien dat de uitzendkracht een attest (veiligheidspas) kan voorleggen waaruit blijkt dat hij een veiligheidsopleiding heeft genoten van ten minste 16 uur."},{"id":"e27","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"Dit attest is niet vereist voor de uitzendkrachten die reeds in het bezit zijn van een attest afgeleverd door of door navb-cnac Constructiv conform verklaard, dat afgeleverd werd bij het einde van hun leertijd of die ten minste 5 jaar ervaring hebben in de bouwsector in de laatste 15 jaar of die het bewijs kunnen voorleggen dat zij reeds een veiligheidsopleiding \"bouw\" hebben genoten."},{"id":"e28","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-ef84c562e88cba7c27aa44d6","quote":"Beeld van het Belgisch Staatsblad (pdf) van 24 november 2015"},{"id":"e29","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur."}],"actor":{"text":"Manual workers (arbeiders) who enter the sector (sectorintreders), employed by employers under Joint Committee 124; the CAO applies to those employers and the manual workers they employ. The statutory duty to give the training within one month lies with the contractor that employs them (royal decree of 25 January 2001, art. 50bis §§ 1 and 3; lk-79448326-cb1b-4a88-9693-aeafd60330cd).","evidenceIds":["e2","e11","e20"]},"action":{"text":"Must have followed the basic safety training.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Art. 6 of the 2022 CAO: manual workers meet the basic safety training obligation if they prove that they already hold a valid VCA certificate, a certificate issued or validated by Constructiv, at least five years' construction experience in the last 10 years (third bullet as replaced by art. 4 § 1 of the 2023 CAO from 15 April 2023), a construction safety training validated by Constructiv, or meet art. 3 of the temporary agency work CAO of 4 December 2014. Recorded in detail in lk-3c1ab3a6-94b1-4427-b824-2b7feb65702f and lk-3b102188-c037-49c3-877b-2961aa4166af.","evidenceIds":["e12","e13","e14","e15"]},{"text":"Art. 7 § 1 of the 2022 CAO: basic safety training followed in another EU country is assimilated when it led to a valid VCA certificate and proof is given; § 2 sets other conditions (lk-178dea15-bd6a-4026-bab9-f6c81a58f637).","evidenceIds":["e16","e17"]},{"text":"Art. 8, last paragraph, of the 2022 CAO (left unchanged by the 2023 CAO): the rule does not affect art. 3 of the temporary agency work CAO of 4 December 2014 (125614/CO/124), which remains fully applicable. Under that art. 3 the user sees to it that the agency worker can show an attest (veiligheidspas) of a safety training of at least 16 hours; it is not required of agency workers who already hold an attest issued or validated by Constructiv at the end of their apprenticeship, who have at least 5 years' experience in the construction sector in the last 15 years, or who can prove an earlier construction safety training (lk-17591583-30b3-45b8-9824-bdbf0c74d172). That agreement took effect on 1 October 2014 and was made generally binding by the royal decree of 26 October 2015 (Belgian Official Gazette of 24 November 2015), under art. 32 of the Act of 5 December 1968 from 24 November 2014 at the earliest.","evidenceIds":["e18","e19","e26","e27","e28","e29","e25"]}],"timing":[{"text":"If possible before starting work on the temporary or mobile construction site, and in any case within the month following the start of their employment on a site (Dutch text); the French text counts from the start of their occupation, without 'on a site'.","evidenceIds":["e4","e5","e6","e7","e21"]},{"text":"Replaces the second paragraph of art. 8 of the CAO of 12 May 2022 from 15 April 2023; the first paragraph of art. 8 lapses on that date.","evidenceIds":["e1","e8"]},{"text":"Amending CAO concluded for an indefinite period, in force from 15 April 2023.","evidenceIds":["e9","e10"]},{"text":"General binding force: the agreement (183496/CO/124) was made generally binding by the royal decree of 21 February 2024 (Belgian Official Gazette of 6 March 2024), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 15 April 2023, less than a year before 6 March 2024, so it is generally binding from 15 April 2023.","evidenceIds":["e22","e23","e24","e25"]}],"quantities":[{"text":"One month after the start of employment on a site (maximum).","evidenceIds":["e6","e7"]}],"limitations":["Research package rq-be91b64ef67cfcf8cd15135bf9d16194 (p-ed1ad95963db515084fc936c). 'Sectorintreder' (sector entrant) is not defined in the 2022 or 2023 CAO: art. 1 of each defines only 'arbeiders' and 'Constructiv'; chapter 3 of the 2022 CAO is headed 'Specifieke bepalingen voor sectorintreders'.","Computing the month: the Dutch CAO text says 'binnen een termijn van de maand die volgt op het begin van hun tewerkstelling op een bouwplaats'; the French text says 'dans un délai d'un mois qui suit le début de leur occupation', without 'sur un chantier', so the two language versions differ on what starts the period (employment on a site, or employment). The statutory text (royal decree of 25 January 2001, art. 50bis § 3, inserted by the royal decree of 7 April 2023, in force 15 April 2023) says 'binnen een termijn van één maand nadat deze werknemer de werkzaamheden heeft aangevat', a period of one month after the worker started the works. Whether the month runs to the same date of the next month or otherwise is not settled by these texts.","The royal decree has its own presumption of training (art. 50bis § 2: an attestation of other training giving the § 1 knowledge, or at least five years' experience on temporary or mobile sites in the last ten years); how it relates to the CAO's art. 6 list is not settled here. lk-c1325838-7886-4c24-b5df-cbf601f3c681 records art. 8 of the 2022 CAO with the same 2023 replacement; this record keeps the amending CAO's wording.","Not triggered: a sector entrant who proves a valid VCA certificate or one of the other art. 6 grounds already meets the obligation and has no one-month deadline; a worker of an employer outside Joint Committee 124 is not covered by this CAO (the statutory duty of art. 50bis may still apply).","Students working on Saturday have a separate 5-working-day deadline (art. 8bis inserted by the CAO of 26 June 2023).","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The amending CAO of 14 September 2023 (183496/CO/124) was declared generally binding by royal decree of 21 February 2024 (archived as pc124-basic-safety-cao-binding-2024-02-21, Official Gazette 6 March 2024); the amended CAO of 12 May 2022 by royal decree of 17 February 2023 (archived as pc124-basic-safety-cao-binding-2023-02-17, Official Gazette 24 April 2023); it entered into force on 1 April 2022, more than a year earlier, so under art. 32 of the Act of 5 December 1968 it is generally binding from 24 April 2022. Evidence quotes come from the deposited copy, not from the Gazette text; the start of the general binding force is in the timing claims.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Arts. 6 and 7 and art. 8, last paragraph, of the 2022 CAO set how the obligation is otherwise met or which rules remain applicable (see exceptions). The employer's statutory duty to give the training is that of art. 50bis of the royal decree of 25 January 2001 (lk-79448326-cb1b-4a88-9693-aeafd60330cd). Whether later PC 124 agreements amended art. 3 of the agency work CAO was not checked."]}
```

## lk-db569018-5d31-4d40-a247-49a71adc4ff6

- inputSha256: `c17b509ef95e737ce01da4bee8a73a1261c2cfec9880f35607f7f5bbead542e9`
- dependencyDigests: `{}`
- passages: programme-act-2022-12-26/p-43d4c4a22fcd32381611ec58 (context), programme-act-2022-12-26/p-62be14c5f6fd6727c6ce4bb3 (cited), programme-act-2022-12-26/p-3763d4943f490eacf25d3347 (cited), programme-act-2022-12-26/p-a6f1cf9efffaf50b8edbdd93 (cited), programme-act-2022-12-26/p-d806d6b42985933bebc89ba2 (context), programme-act-2022-12-26/p-ecb70b6f1b047791a186efbb (context), programme-act-2022-12-26/p-9e2f13afb8ba9725839187ef (cited), programme-act-2022-12-26/p-27cb870173d7974c2e43d2a2 (context), programme-act-2022-12-26/p-a7d96bbf0b5867d464604d0e (context), programme-act-2022-12-26/p-c5fc14d2c5c093cce4712085 (cited), programme-act-2022-12-26/p-b4dba33c250c01ca9294a416 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-db569018-5d31-4d40-a247-49a71adc4ff6","kind":"financial","title":"Social Penal Code sanctions for presence registration breaches on cleaning and/or maintenance activities within Programme Act 2022 art. 22, 2° (level 3, multiplied by the persons concerned, for contractors, subcontractors and employers; level 1 for workers, employers and contractors who do not register themselves)","actor":{"text":"Contractors and subcontractors (and their appointees or agents); employers; and individual workers and natural-person employers/contractors who fail to register.","evidenceIds":["e2","e3","e4"]},"action":{"text":"Infringements are detected, established and punished under the Social Penal Code; new article 137/3 punishes with a level 3 sanction breaches by contractors/subcontractors of articles 24, 34, 35, 36 and 37 second to fourth paragraphs, and by employers of article 37 first paragraph; new article 137/4 punishes with a level 1 sanction failure by workers (article 38 first paragraph) and by employers/contractors/subcontractors (article 38 second paragraph) to register.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Applies only to cleaning and/or maintenance activities as defined in article 22, 2° (as replaced by the Act of 5 November 2023, art. 17, in force 3 December 2023): a cleaning and/or maintenance activity within article 1 § 1, fifth paragraph, of the royal decree of 9 February 1971 establishing certain joint committees, that is also work in immovable property within article 19 § 2, 2°, third paragraph, of the VAT Code and that is subject to a declaration under article 30bis § 7 of the Act of 27 June 1969, whatever the joint committee of the performing undertaking; the three elements are cumulative (scope recorded in lk-f51f8e8a-73ad-4f7a-b927-6874824e42c8).","evidenceIds":["e7","e8","e9","e10"]}],"quantities":[{"text":"For level 3 infringements under article 137/3 the fine is multiplied by the number of persons concerned.","evidenceIds":["e5"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Title 4 Chapter 1 of the archived consolidated Programme Act (I) of 26 December 2022 (NUMAC 2022043127, Dutch text consolidated up to 1 April 2026) governs presence registration at workplaces where cleaning and/or maintenance activities within art. 22, 2° are carried out (see the scope condition); it is a regime distinct from the construction-site presence registration in Chapter V Section 4 of the Wellbeing at Work Act of 4 August 1996 (Checkinatwork for construction).","The archived eJustice HTML contains legacy-encoded characters rendered as U+FFFD by the current UTF-8 extractor (e.g. the paragraph and degree signs); evidence quotes avoid or retain them exactly as extracted. Consult the original before independent review.","Commencement of Title 4 Chapter 1 depends on a royal decree (article 48, at the latest 1 January 2024). Cross-check 2026-12-08: no commencement royal decree was found in the archive (search for 'programmawet van 26 december 2022' across sources); the Justel annotations of social-penal-code-2010 art. 137/3 (passage p-f4757ca2ab640871041b1e6b, inserted by art. 41 of this Act) and of programme-act-1989-12-22 arts. 157, 159, 164 and 169 (e.g. passage p-a2214e8810700ba60336c21a, arts. 43 to 46 of this Act) give 1 January 2024 as entry into force. The implementing royal decree of 15 May 2024 (executing arts. 24 § 1, 25 § 3, 31 and 37 fifth paragraph) is archived as cleaning-attendance-royal-decree-2024, in force 1 September 2024 (art. 13, passage p-1f28e9376a85a3ca085e3fd0). Current force not certified.","Cross-check 2026-12-08: social-penal-code-2010 art. 137/3 (passage p-f4757ca2ab640871041b1e6b) and art. 137/4 (passage p-c387356c0c7ff835bc958666) contain the inserted level 3 and level 1 offences, annotated in force 1 January 2024. Current force not certified.","Fine amounts (current statement; it replaces the cross-check lines of 8 to 10 December 2026 on art. 101 and the surcharges, which corrected one another). Social Penal Code art. 101 has two versions relevant here. (1) As replaced by subcontracting-act-2024-05-15 art. 45 (passage p-d65a1f4731be8238e6669c1e; Justel header p-1c1034a374b5e7dd7bf7ee48 gives entry into force 1 July 2024): level 1 is an administrative fine of EUR 10 to 100 and level 3 a criminal fine of EUR 200 to 2,000 or an administrative fine of EUR 100 to 1,000, before surcharges; rsz-checkinatwork-faq-2025-10-15 (passage p-3209cbd18bfc20410b12e240; guidance) gives these amounts. (2) As replaced by social-criminal-law-amendment-act-2026-03-16 art. 21 (passage p-5ed616d21d3cf9c0e780426d), shown in the consolidated social-penal-code-2010 (passages p-ff956e1f5040ea3564f20762, p-a82d57cfa4ba78d7371d4f6a): level 1 is an administrative fine of EUR 80 to 800 and level 3 a criminal fine of EUR 1,600 to 16,000 or an administrative fine of EUR 800 to 8,000. Its art. 64 (passage p-439bc5a4d1330db3b847801d) brings arts. 2 and 21 into force with the Acts of 29 February 2024 introducing Books I and II of the Criminal Code, which enter into force on 1 September 2026 (criminal-code-book-1-introduction-act-2024-02-29 art. 38, passage p-f0803676ea34e8a468ce19c1; criminal-code-book-2-introduction-act-2024-02-29 art. 119, passage p-ce2ef0664a868b7435acb04e), the date inserted by criminal-code-harmonisation-act-2026-03-30-ii arts. 252 and 253 (passages p-82f93da23d70421128814fe3, p-7a567d8a5cccb5ea499242aa), in force on 3 April 2026 under its art. 261 (passage p-556916083d80ee6504a7be6c). Surcharges: Social Penal Code art. 102 (passage p-739c3b86722262f5c7dc1e2f) applies the opdeciemen of art. 1, first paragraph, of the Act of 5 March 1952 to the Code's administrative fines; that article read seventy decimes until 31 January 2026, ninety decimes from 1 February 2026 (social-penal-code-aggravation-act-2025-12-19 art. 2, passage p-bb94911432f8080c435524d0; commencement under its art. 6, passage p-f41f154089c7bf345ae6da53, and Justel p-896b7e4c44bf199b92deda4b), and '2,5 opdecimes' from 1 September 2026 (social-criminal-law-amendment-act-2026-03-16 art. 2, passage p-c5d5cfd0758a573963a998bf; criminal-surcharges-act-1952-03-05 art. 1, passage p-ffcd467d4bd7204ab2e43494). No Act states the resulting factor; only parliamentary documents do (times 8, times 10 and times 1.25: chamber-doc-56-1373-001-social-penal-code-bill passage p-12fe0c0cad775cd933962218; chamber-doc-56-1373-002-social-penal-code-report passages p-7c1eeb0c5b98255fac3af47f, p-974015060c968671e03cd479). On that reading, with surcharges, level 1 is EUR 80 to 800 until 31 January 2026 and EUR 100 to 1,000 from 1 February 2026, and level 3 is a criminal fine of EUR 1,600 to 16,000 or an administrative fine of EUR 800 to 8,000 until 31 January 2026 and EUR 2,000 to 20,000 or 1,000 to 10,000 from 1 February 2026, under either version of art. 101 (own arithmetic). Criminal Code Book I art. 78 (passage p-2c025f9cf55afa75c207eb8e) multiplies by 8 the fines of special laws that set no level; the Act of 16 March 2026 art. 2, 3° and the Social Penal Code art. 101/3 it inserts (art. 24) point to the 2.5 opdecimes rather than art. 78 for the Social Penal Code, but no archived text says so in terms. Which version applies to a given infringement (the time of the facts or of the decision) is not settled by these texts. Only the level 3 fine of art. 137/3 is multiplied by the number of persons concerned, within the cap of art. 103 (passage p-1fa7b17269a71bb96f79837b, 'niet meer dan het honderdvoud van de maximumgeldboete'). Do not compute or display a payable amount. Current force not certified.","Art. 137/4 amendment (current statement; it replaces the round L line and its correction of 9 December 2026): social-criminal-law-amendment-act-2026-03-16 art. 36 (passage p-86b955e0403ba989e51f627b) amends art. 137/4: in 1° 'op het ogenblik waarop ze beginnen en eindigen', and in 2° the employer, contractor or subcontractor is punished for not registering 'op het ogenblik waarop hij aankomt op de arbeidsplaats en op het ogenblik waarop hij vertrekt van de arbeidsplaats'; its art. 60 (passage p-635972b9950236b8a8a65ea2) rewrites art. 38, second paragraph, of the Programme Act of 26 December 2022 in the same words. Arts. 36 and 60 are not in the list of art. 64 (passage p-439bc5a4d1330db3b847801d), and the Act sets no date for them; the Justel annotation '(2)<W 2026-03-16/16, art. 36, 073; Inwerkingtreding : 11-04-2026>' is in social-penal-code-2010 passage p-4bf3b5a5ab08ff3195a6f141 (mechanically labelled 'Art. 38'), an annotation, not an archived instrument. The level 1 sanction itself is unchanged. Current force not certified.","LR5 improvement 2026-12-10: the eleven cross-check lines of 8 to 10 December 2026 on the fine amounts, surcharges and the art. 137/4 amendment, several of which stated as open what later lines settled (for example that the Acts of 5 March 1952 and 16 March 2026 were not archived), are consolidated into the two current statements above; no claim, evidence or conclusion changed."],"jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48"],"evidence":[{"id":"e1","sourceId":"programme-act-2022-12-26","passageId":"p-62be14c5f6fd6727c6ce4bb3","quote":"De inbreuken op de bepalingen van dit hoofdstuk en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek."},{"id":"e2","sourceId":"programme-act-2022-12-26","passageId":"p-3763d4943f490eacf25d3347","quote":"Met een sanctie van niveau 3 wordt bestraft:"},{"id":"e3","sourceId":"programme-act-2022-12-26","passageId":"p-3763d4943f490eacf25d3347","quote":"de werkgever, zijn aangestelde of lasthebber die een inbreuk heeft gepleegd op artikel 37, eerste lid, van de programmawet van 26 december 2022"},{"id":"e4","sourceId":"programme-act-2022-12-26","passageId":"p-a6f1cf9efffaf50b8edbdd93","quote":"Met een sanctie van niveau 1 wordt bestraft:"},{"id":"e5","sourceId":"programme-act-2022-12-26","passageId":"p-3763d4943f490eacf25d3347","quote":"Voor de inbreuken, bedoeld in het eerste lid, wordt de geldboete vermenigvuldigd met het aantal bij de inbreuk betrokken personen."},{"id":"e6","sourceId":"programme-act-2022-12-26","passageId":"p-9e2f13afb8ba9725839187ef","quote":"Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024"},{"id":"e7","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"\"activiteit van reiniging en/of onderhoud\": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1"},{"id":"e8","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die ook werk in onroerende staat is in de zin van artikel 19"},{"id":"e9","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"die onderworpen is aan een verklaring met toepassing van artikel 30bis"},{"id":"e10","sourceId":"programme-act-2022-12-26","passageId":"p-c5fc14d2c5c093cce4712085","quote":"<W 2023-11-05/04, art. 17, 005; Inwerkingtreding : 03-12-2023>"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e6"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 40, Art. 41, Art. 42. The King could set an earlier date; none was found in the archive. The implementing royal decree of 15 May 2024 applies from 1 September 2024."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93

- inputSha256: `f059cd046dfb46d4c349a9eb0148222285de8e8cb76ca659f9baebf6e064982d`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-8ae0abdbda14d1d1eb5718b6 (context), pc124-cao-2023-06-26-training-employment/p-177ed527e5742e84cee5e772 (cited), pc124-cao-2023-06-26-training-employment/p-25e088715bef206eaaddba10 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-6fb6f9b06cf3b552c9993be8 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b36aa9abe8b2f8d01317d50b (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0c8e2ed747542323c4706280 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-3af220cdf5396c6fc0236d2c (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-8068c2dc14a2949aa9da50f5 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0fc40ce24092c291da26dd52 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-25ced9cd9132df652cf7c6dd (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-5a94dd69d9d4f1ec3f394453 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-45832e2b742ea7f37a7887e7 (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-fa62c8147e946f7cb029fb13 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-570a9cf8be09073fa704809f (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-a90632d1e1e2ae50188db9df (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-eeb072ac42033c73336c40c8 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-b5528c425be2fd5f050ae298 (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-14a815b99e2f90cf284a7ec7 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-a55451a476d8bf4a01688b77 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-ad492a1848842f83193deeff (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-2d9531bf87846732f48f85de (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-2ce5038896c5a1f964abfa58 (cited), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-ec4cb03e970685678ed18c89 (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-58e88cffefe068c557136e98 (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-28346577f41908ccc240b74f (cited), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-7fc6ed8e8c34888d80f6382c (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c7eab7fa81c14d1aa65787b9 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b9fb6dfb444d47445cce1e82 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b6ca515416c651065e621c86 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-0ebf6cebaec868fc0a59dfe9 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-329e7aa1f160672b1caf3a3c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93","kind":"reference","title":"PC 124 training CAO 2023 art. 25: workers with less than 5 years in the sector can follow at least 16 hours of safety training (8 theory, 8 trade-specific)","actor":{"text":"PC 124 blue-collar workers with less than 5 years' seniority in the sector.","evidenceIds":["e1","e2"]},"action":{"text":"May follow a safety training of at least 16 hours, split into 8 hours of theoretical safety training and 8 hours of safety training specific to their trade in the company.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Application and possible exemption are governed by a specific collective agreement.","evidenceIds":["e5"]}],"timing":[{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e6"]},{"text":"General binding force: the agreement (181689/CO/124) was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2023, more than a year before 27 August 2024, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 27 August 2023. That decree ceased to have effect when the original term ended on 31 December 2024 (art. 33 of that Act). The agreement of 3 July 2025, which extends the fixed-term parts from 1 January 2025, was made generally binding by the royal decree of 11 January 2026 (Belgian Official Gazette of 23 January 2026), so on the same rule only from 23 January 2025; no binding decree covers 1 to 22 January 2025. The decrees for the two later extensions reach back to the start of those agreements (1 January and 1 April 2026; see limitations).","evidenceIds":["e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e22","e23","e24","e25"]}],"limitations":["Research package rq-38c75107f0dfff927c644994a98723b3 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. It was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), archived as pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 (see timing). Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (made binding by royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026 respectively, all archived; the agreement of 5 February 2026 also inserts art. 42/1 on monitoring of winter training); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","Worded as an option ('kunnen ... volgen'), not as an obligation; the specific CAO it refers to was not identified. Distinct from the basic safety training obligation (CAO 12 May 2022) and from the 16-hour agency-worker certificate.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-177ed527e5742e84cee5e772","quote":"Artikel 25. De arbeiders die geen 5 jaar anciënniteit Article 25. Les ouvriers qui n'ont pas 5 ans"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-177ed527e5742e84cee5e772","quote":"in de sector hebben, kunnen een d'ancienneté dans le secteur peuvent bénéficier"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-177ed527e5742e84cee5e772","quote":"veiligheidsopleiding van minimaal 16 uur volgen. d'une formation en matière de sécurité d'une durée"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-177ed527e5742e84cee5e772","quote":"Deze opleiding wordt verdeeld in 8 uur theoretische minimale de 16 heures. Cette formation se répartit"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-177ed527e5742e84cee5e772","quote":"Een specifieke collectieve arbeidsovereenkomst Les modalités d'application et de dispense"},{"id":"e6","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e8","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"98576 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE"},{"id":"e10","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"12 AUGUSTUS 2024. — Koninklijk besluit waarbij algemeen verbin- 12 AOUT 2024. — Arrêté royal rendant obligatoire la convention"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-0c8e2ed747542323c4706280","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission"},{"id":"e12","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-3af220cdf5396c6fc0236d2c","quote":"geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)"},{"id":"e13","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-25ced9cd9132df652cf7c6dd","quote":"overeenkomst gesloten voor bepaalde duur. Zij treedt in werking op durée déterminée. Elle entre en vigueur le 1er janvier 2023 et prend fin\n1 januari 2023 en verstrijkt op 31 december 2024. le 31 décembre 2024."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e18","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-45832e2b742ea7f37a7887e7","quote":"Inhoudstafel van 23 januari 2026"},{"id":"e19","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-570a9cf8be09073fa704809f","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 3 juli 2025"},{"id":"e20","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-b5528c425be2fd5f050ae298","quote":"In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124), wordt artikel 82, § 1 vervangen"},{"id":"e21","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-ad492a1848842f83193deeff","quote":"Ze treedt in werking op 1 januari 2025 en houdt op van kracht te zijn op 31 december 2025."},{"id":"e22","sourceId":"pc124-extension-cao-2025-12-11-binding-2026-03-30","passageId":"p-2ce5038896c5a1f964abfa58","quote":"Inhoudstafel van 20 april 2026"},{"id":"e23","sourceId":"pc124-extension-cao-2025-12-11-binding-2026-03-30","passageId":"p-28346577f41908ccc240b74f","quote":"Ze treedt in werking op 1 januari 2026 en houdt op van kracht te zijn op 31 maart 2026."},{"id":"e24","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-c7eab7fa81c14d1aa65787b9","quote":"Inhoudstafel van 21 september 2026"},{"id":"e25","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-0ebf6cebaec868fc0a59dfe9","quote":"Ze treedt in werking op 1 april 2026 en houdt op van kracht te zijn op 31 december 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e7"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e8"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-f9b11850-9934-406e-999a-b3d6aba92c56

- inputSha256: `8bb911d2f13da2190ee38468c14376a7e8bc578b484ed2642950e28116760135`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-2ebe6be4272acfa6802767ea (context), pc124-cao-2023-06-26-training-employment/p-dfb4f4878b6e00b444138bc1 (cited), pc124-cao-2023-06-26-training-employment/p-17881dc80a0a02a7e6d4c7a5 (context), pc124-cao-2023-06-26-training-employment/p-dac5eb6c15a6c2c38837a111 (context), pc124-cao-2023-06-26-training-employment/p-c4cef2d828418dbf6257b785 (cited), pc124-cao-2023-06-26-training-employment/p-44f849a4699c3a027341e84f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b5198522dfd29a11290768f2 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-2c100c88cccbc40878edc7d1 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-5d5f9851b9e9c4b65444fe68 (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-e18c42587ddaa2f9ade6ebe8 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-6e3e2857f626a447929f0a1b (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c54ba54530c301a1630269e6 (context), pc124-cao-2023-06-26-training-employment/p-177ed527e5742e84cee5e772 (context), pc124-cao-2023-06-26-training-employment/p-25e088715bef206eaaddba10 (cited), pc124-cao-2023-06-26-training-employment/p-e87364401f58e911993b397b (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-6fb6f9b06cf3b552c9993be8 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b36aa9abe8b2f8d01317d50b (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0c8e2ed747542323c4706280 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-3af220cdf5396c6fc0236d2c (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-8068c2dc14a2949aa9da50f5 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0fc40ce24092c291da26dd52 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-25ced9cd9132df652cf7c6dd (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-5a94dd69d9d4f1ec3f394453 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-a293f9acda9197bb3b30bd5a (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-ec7fecd9a989c88978e32fe3 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-34f43d37d392bd1a5ec3bc2e (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-45832e2b742ea7f37a7887e7 (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-fa62c8147e946f7cb029fb13 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-570a9cf8be09073fa704809f (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-a90632d1e1e2ae50188db9df (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-eeb072ac42033c73336c40c8 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-b5528c425be2fd5f050ae298 (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-14a815b99e2f90cf284a7ec7 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-a55451a476d8bf4a01688b77 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-ad492a1848842f83193deeff (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-2d9531bf87846732f48f85de (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-2ce5038896c5a1f964abfa58 (cited), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-ec4cb03e970685678ed18c89 (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-58e88cffefe068c557136e98 (context), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-28346577f41908ccc240b74f (cited), pc124-extension-cao-2025-12-11-binding-2026-03-30/p-7fc6ed8e8c34888d80f6382c (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-c7eab7fa81c14d1aa65787b9 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b9fb6dfb444d47445cce1e82 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-b6ca515416c651065e621c86 (context), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-0ebf6cebaec868fc0a59dfe9 (cited), pc124-training-extension-cao-2026-02-05-binding-2026-08-27/p-329e7aa1f160672b1caf3a3c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f9b11850-9934-406e-999a-b3d6aba92c56","kind":"obligation","title":"PC 124 training CAO 2023 art. 31: attendance at digital training is attested through the sector module Checkin@Learning","actor":{"text":"Training centres and companies organising digital training under the CAO.","evidenceIds":["e1","e8"]},"action":{"text":"Attendance of participants is attested by means of the sector-level management module Checkin@Learning, by derogation from art. 36 (which otherwise has the training centre, or for in-company training a body designated by Constructiv, attest effective participation).","evidenceIds":["e1","e2","e3","e4"]},"timing":[{"text":"Valid within the CAO's term, extended to 31 December 2026.","evidenceIds":["e5"]},{"text":"General binding force: the agreement (181689/CO/124) was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2023, more than a year before 27 August 2024, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 27 August 2023. That decree ceased to have effect when the original term ended on 31 December 2024 (art. 33 of that Act). The agreement of 3 July 2025, which extends the fixed-term parts from 1 January 2025, was made generally binding by the royal decree of 11 January 2026 (Belgian Official Gazette of 23 January 2026), so on the same rule only from 23 January 2025; no binding decree covers 1 to 22 January 2025. The decrees for the two later extensions reach back to the start of those agreements (1 January and 1 April 2026; see limitations).","evidenceIds":["e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e22","e23","e24","e25","e26"]}],"limitations":["Research package rq-e0f8ed87fc5fc2c1b00b48a753350611 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. It was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), archived as pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 (see timing). Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (made binding by royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026 respectively, all archived); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","Checkin@Learning is a sector tool, unrelated to the statutory Checkinatwork/CIAW attendance registration; Flie must not treat one as the other. Technical access and data model not researched.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-dfb4f4878b6e00b444138bc1","quote":"Artikel 31. In afwijking van artikel 36 wordt de Article 31. Par dérogation à l'article 36,"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-dfb4f4878b6e00b444138bc1","quote":"attestatie van de aanwezigheid van de cursisten l'attestation de la présence des participants se fait"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-dfb4f4878b6e00b444138bc1","quote":"ontwikkelde beheermodule Checkin@Learning. niveau sectoriel Checkin@Learning."},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-c4cef2d828418dbf6257b785","quote":"Artikel 36. De effectieve deelname van de Article 36. La participation effective des ouvriers"},{"id":"e5","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-2c100c88cccbc40878edc7d1","quote":"§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst."},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.\n2023 en verstrijkt op 31 december 2024."},{"id":"e7","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-6e3e2857f626a447929f0a1b","quote":"Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026"},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-25e088715bef206eaaddba10","quote":"Afdeling 3. Specifieke bepalingen voor digitale Section 3. Dispositions spécifiques aux\nopleidingen formations digitales"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"98576 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE"},{"id":"e10","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"12 AUGUSTUS 2024. — Koninklijk besluit waarbij algemeen verbin- 12 AOUT 2024. — Arrêté royal rendant obligatoire la convention"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-0c8e2ed747542323c4706280","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission"},{"id":"e12","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-3af220cdf5396c6fc0236d2c","quote":"geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)"},{"id":"e13","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-25ced9cd9132df652cf7c6dd","quote":"overeenkomst gesloten voor bepaalde duur. Zij treedt in werking op durée déterminée. Elle entre en vigueur le 1er janvier 2023 et prend fin\n1 januari 2023 en verstrijkt op 31 december 2024. le 31 décembre 2024."},{"id":"e14","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-ec7fecd9a989c88978e32fe3","quote":"sectoraal niveau ontwikkelde beheermodule Checkin@Learning. niveau sectoriel Checkin@Learning."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e19","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-45832e2b742ea7f37a7887e7","quote":"Inhoudstafel van 23 januari 2026"},{"id":"e20","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-570a9cf8be09073fa704809f","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 3 juli 2025"},{"id":"e21","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-b5528c425be2fd5f050ae298","quote":"In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124), wordt artikel 82, § 1 vervangen"},{"id":"e22","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-ad492a1848842f83193deeff","quote":"Ze treedt in werking op 1 januari 2025 en houdt op van kracht te zijn op 31 december 2025."},{"id":"e23","sourceId":"pc124-extension-cao-2025-12-11-binding-2026-03-30","passageId":"p-2ce5038896c5a1f964abfa58","quote":"Inhoudstafel van 20 april 2026"},{"id":"e24","sourceId":"pc124-extension-cao-2025-12-11-binding-2026-03-30","passageId":"p-28346577f41908ccc240b74f","quote":"Ze treedt in werking op 1 januari 2026 en houdt op van kracht te zijn op 31 maart 2026."},{"id":"e25","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-c7eab7fa81c14d1aa65787b9","quote":"Inhoudstafel van 21 september 2026"},{"id":"e26","sourceId":"pc124-training-extension-cao-2026-02-05-binding-2026-08-27","passageId":"p-0ebf6cebaec868fc0a59dfe9","quote":"Ze treedt in werking op 1 april 2026 en houdt op van kracht te zijn op 31 december 2026."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e6"],"note":"Art. 82, para. 1: the fixed-term parts of the agreement are in force from 1 January 2023. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e7"],"note":"Exclusive. Art. 82, para. 1, as replaced by the agreement of 5 February 2026: the fixed-term parts expire on 31 December 2026. The original end date was 31 December 2024."},"verifiedOn":"2026-12-24"}}
```

## lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209

- inputSha256: `741d90b5fc69f40bc1ccb0a2e806b5e5d018b20c88ed00632488414ab49c21c8`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-03-19-safety-refresher/p-c9c1dbb72ed187b97a391bc1 (context), pc124-cao-2026-03-19-safety-refresher/p-38c8db9108822a7fc4463fa5 (cited), pc124-cao-2026-03-19-safety-refresher/p-eb5fee3748cd0d2f04168e9f (cited), pc124-cao-2026-03-19-safety-refresher/p-5493d6dd668d969204b44ab9 (cited), pc124-cao-2026-03-19-safety-refresher/p-9e1d23ab0625e152f92765f6 (cited), pc124-cao-2026-03-19-safety-refresher/p-0a46e497f255a8a6d76c7e5d (cited), pc124-cao-2026-03-19-safety-refresher/p-0de4de82c43787c4fa7cfe2a (cited), pc124-cao-2026-03-19-safety-refresher/p-0456e8ae4afacef362f6435f (context), pc124-cao-2026-03-19-safety-refresher/p-5de3a6555acf30cc909a9f7a (cited), pc124-cao-2022-05-12-basic-safety/p-08c5b326d37ea8a81584a5f9 (cited), pc124-cao-2022-05-12-basic-safety/p-91124188e214001beb8fd084 (context), pc124-safety-cao-binding-2026-09-03/p-580f556e467b26436cc9acf9 (context), pc124-safety-cao-binding-2026-09-03/p-0ab7eb48116467c2e3840ec6 (cited), pc124-safety-cao-binding-2026-09-03/p-a794b47587c4b1359a0ba1e0 (context), pc124-safety-cao-binding-2026-09-03/p-09950557de83032859c83924 (cited), pc124-safety-cao-binding-2026-09-03/p-5dabd3bbccf46c2a792afb9f (context), pc124-safety-cao-binding-2026-09-03/p-c5490138f5b76d2b59951341 (cited), pc124-safety-cao-binding-2026-09-03/p-49ad5a807ce57d98bbe5bb28 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209","kind":"obligation","title":"PC 124 workers must refresh their basic safety training every 10 years from 1 April 2026; transitional deadline 31 December 2035 for workers exempted under art. 6 who entered before 1 April 2026","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-38c8db9108822a7fc4463fa5","quote":"overeenkomstig de wet van 4 augustus 1996"},{"id":"e2","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-38c8db9108822a7fc4463fa5","quote":"\"Artil<el 11/1. § 1. Vanaf 1 april 2026 zijn de"},{"id":"e3","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-eb5fee3748cd0d2f04168e9f","quote":"collectieve overeenkomst verplicht orn, naar"},{"id":"e4","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-eb5fee3748cd0d2f04168e9f","quote":"analogie met de verplichte hernieuwing van"},{"id":"e5","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-eb5fee3748cd0d2f04168e9f","quote":"VCA-diploma's, een opfrissing van de"},{"id":"e6","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-eb5fee3748cd0d2f04168e9f","quote":"(basis)veiligheidsopleiding te volgen."},{"id":"e7","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-5493d6dd668d969204b44ab9","quote":"(basis)veiligheidsopleiding moet elke 10 jaar"},{"id":"e8","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-5493d6dd668d969204b44ab9","quote":"plaatsvinden. De eerste maal 10 jaar nadat de"},{"id":"e9","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-5493d6dd668d969204b44ab9","quote":"veiligheid is gevolgd. Deze termijn van 10 jaar"},{"id":"e10","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-5493d6dd668d969204b44ab9","quote":"gaat in op de datum die vermeld staat op het"},{"id":"e11","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-5493d6dd668d969204b44ab9","quote":"attest dat is afgegeven bij het volgen van de"},{"id":"e12","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-9e1d23ab0625e152f92765f6","quote":"de (basis)veiligheidsopleiding geldt ook voor de"},{"id":"e13","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-9e1d23ab0625e152f92765f6","quote":"overeenkomst die overeenkomstig artikel 6"},{"id":"e14","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-9e1d23ab0625e152f92765f6","quote":"paragraaf die vcor 1 april 2026 in de sector zijn"},{"id":"e15","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-9e1d23ab0625e152f92765f6","quote":"van de (basis) veiligheidsopleiding uiterlijk op 31"},{"id":"e16","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-9e1d23ab0625e152f92765f6","quote":"december 2035 plaatsvinden. Vervolgens"},{"id":"e17","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-9e1d23ab0625e152f92765f6","quote":"paragraaf die na 31 maart 2026 in de sector"},{"id":"e18","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-9e1d23ab0625e152f92765f6","quote":"uiterlijk 10 jaar na hun intrede in de sector."},{"id":"e19","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-0a46e497f255a8a6d76c7e5d","quote":"Vervolgens moeten zij elke 10 jaar een nieuwe"},{"id":"e20","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-0a46e497f255a8a6d76c7e5d","quote":"verplichte opfrissing van de (basis)"},{"id":"e21","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-5de3a6555acf30cc909a9f7a","quote":"geïntegreerd in deze verplichte bijscholings- of"},{"id":"e22","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-5de3a6555acf30cc909a9f7a","quote":"Artlkel 5. Deze overeenkomst wordt gesloten"},{"id":"e23","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-5de3a6555acf30cc909a9f7a","quote":"1 april 2026. Zij is onderworpen aan dezelfde"},{"id":"e24","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-0de4de82c43787c4fa7cfe2a","quote":"§ 4. Het behalen van een nieuw VCA-diploma"},{"id":"e25","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-0de4de82c43787c4fa7cfe2a","quote":"geldt eveneens als alternatief voor de verplichte"},{"id":"e26","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-08c5b326d37ea8a81584a5f9","quote":"het Bouwbedrijf ressorteren en op de arbeiders die"},{"id":"e27","sourceId":"pc124-safety-cao-binding-2026-09-03","passageId":"p-0ab7eb48116467c2e3840ec6","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen."},{"id":"e28","sourceId":"pc124-safety-cao-binding-2026-09-03","passageId":"p-09950557de83032859c83924","quote":"Publicatie van 28 september 2026"},{"id":"e29","sourceId":"pc124-safety-cao-binding-2026-09-03","passageId":"p-c5490138f5b76d2b59951341","quote":"Zij treedt in werking op 1 april 2026."},{"id":"e30","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Manual workers (arbeiders) employed by PC 124 employers: art. 1 of the basic safety training CAO of 12 May 2022, which this CAO amends, limits it to those employers and the manual workers they employ.","evidenceIds":["e2","e3","e26"]},"action":{"text":"Must follow a refresher of the (basic) safety training, by analogy with the mandatory renewal of VCA diplomas.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Workers who followed the basic safety training: first refresher 10 years after that training, counted from the date on the attestation issued for it (chapter 2 of the 2022 CAO), then every 10 years.","evidenceIds":["e7","e8","e9","e10","e11"]},{"text":"The refresher also applies to workers who meet the basic safety training obligation through art. 6 of the 2022 CAO (exemptions such as VCA or experience).","evidenceIds":["e12","e13"]},{"text":"For those art. 6 workers who entered the sector before 1 April 2026: first refresher by 31 December 2035 at the latest; for those entering after 31 March 2026: within 10 years of entering the sector; then every 10 years.","evidenceIds":["e14","e15","e16","e17","e18","e19","e20"]},{"text":"Posted workers: the Constructiv management committee of art. 23 of its statutes is tasked with analysing how they can be integrated into the refresher (art. 11/3); this is not an exception, and their coverage is not settled.","evidenceIds":["e21"]}],"exceptions":[{"text":"Obtaining a new VCA diploma is also a valid alternative to the mandatory refresher (art. 11/1 § 4). The refresher's minimum content and duration (at least 8 hours, art. 11/2) are recorded in lk-56637bd9-12f9-4482-8997-b5c8009cb75e.","evidenceIds":["e24","e25"]}],"timing":[{"text":"Amending CAO concluded for an indefinite period, in force from 1 April 2026.","evidenceIds":["e22","e23"]},{"text":"Obligation applies from 1 April 2026.","evidenceIds":["e2"]},{"text":"General binding force: the agreement (199090/CO/124) was made generally binding by the royal decree of 3 September 2026 (Belgian Official Gazette of 28 September 2026), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 April 2026, less than a year before 28 September 2026, so it is generally binding from 1 April 2026.","evidenceIds":["e27","e28","e29","e30"]}],"quantities":[{"text":"Every 10 years; transitional deadline 31 December 2035.","evidenceIds":["e7","e15","e16"]}],"limitations":["Research package rq-aa37315d9354a7e3b19d752c876ba375 (p-38c8db9108822a7fc4463fa5, p-eb5fee3748cd0d2f04168e9f, p-5493d6dd668d969204b44ab9, p-9e1d23ab0625e152f92765f6, p-0a46e497f255a8a6d76c7e5d).","The CAO does not state who bears the cost or whether refresher time is paid working time in the passages read. The Constructiv management committee is to analyse how posted workers can be integrated (art. 11/3, context); posted workers are not clearly covered yet.","The statutory basic safety training also has a repetition duty: under the royal decree of 25 January 2001, art. 50bis § 3, second paragraph (inserted by the royal decree of 7 April 2023), the training is repeated at regular intervals unless the employer can show that the workers' knowledge stays current (lk-46b2da9b-92ec-4930-9baa-4b136ed4cab9). The 10-year refresher here is the sectoral CAO duty. For Flie, the attestation date and sector-entry date per worker would drive a refresher deadline.","Not settled by the text: for workers who followed the basic safety training itself and whose attestation is more than 10 years old on 1 April 2026, § 2 gives no transitional deadline (the 31 December 2035 deadline of § 3 covers only the art. 6 workers). Not triggered: a worker who obtains a new VCA diploma meets the refresher through § 4; a white-collar employee is outside the CAO.","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The amending CAO of 19 March 2026 (199090/CO/124) was declared generally binding by royal decree of 3 September 2026 (archived as pc124-safety-cao-binding-2026-09-03, Official Gazette 28 September 2026), whose annex reproduces the agreement. The amended CAO of 12 May 2022 was declared generally binding by royal decree of 17 February 2023 (archived as pc124-basic-safety-cao-binding-2023-02-17, Official Gazette 24 April 2023); it entered into force on 1 April 2022, more than a year earlier, so under art. 32 of the Act of 5 December 1968 it is generally binding from 24 April 2022. Evidence quotes come from the deposited copy, not from the Gazette text; the start of the general binding force is in the timing claims.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","The exception for a new VCA diploma rests on art. 11/1 § 4. The posted-workers point of art. 11/3 is an open point, not an exception (see conditions)."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### pc124-wage-scales-cao-binding-2015-04-10 p-5872aa79f2686d24bb20b939 (context by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead)

```text
Art. 5. De in artikel 4 opgenomen minimumlonen worden per kwartaal aangepast aan de evolutie van het gezondheidsindexcijfer waarbij het indexpercentage gelijk is aan de breuk van het gemiddelde van de eerste twee maanden van het laatste kwartaal gedeeld door het gemiddelde van de eerste twee maanden van het voorlaatste kwartaal, hetzij :
a) de minimumlonen voor het 1ste kwartaal (januari, februari, maart) worden verkregen door de minimumlonen van het 4de kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor oktober en november, gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor juli en augustus;
b) de minimumlonen voor het 2de kwartaal (april, mei, juni) worden verkregen door de minimumlonen van het 1ste kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor januari en februari, gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor oktober en november;
c) de minimumlonen voor het 3de kwartaal (juli, augustus, september) worden verkregen door de minimumlonen van het 2de kwartaal te vermenigvuldigen met het gemiddelde van de viermaandelijkse indexcijfers voor april en mei, gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor januari en februari;
d) de minimumlonen voor het 4de kwartaal (oktober, november, december) worden verkregen door de minimumlonen van het 3de kwartaal te vermenigvuldigden met het gemiddelde van de viermaandelijkse indexcijfer van juli en augustus, gedeeld door het gemiddelde van de viermaandelijkse indexcijfers voor april en mei.
Indien het resultaat van deze berekening een negatief bedrag geeft, wordt dit bedrag niet toegepast, maar verrekend met het volgend kwartaal. In dit geval worden de minimumlonen van dat volgend kwartaal aangepast, rekening houdend met het feit dat de noemer van de breuk gevormd wordt door de noemer dienstig voor de berekening van de lonen van het voorgaand kwartaal.
Het op deze wijze verkregen uurloon, wordt afgerond tot op drie decimalen volgens volgende methode :
- indien de vierde decimaal gelijk is aan of kleiner dan 4, blijft de derde decimaal ongewijzigd;
- indien de vierde decimaal gelijk is aan of hoger dan 5, wordt de derde decimaal met één eenheid vermeerderd.
HOOFDSTUK IV. - Verschillende modaliteiten
```

### pc124-wage-scales-cao-binding-2015-04-10 p-e2b8c5b88e47eeee9a034075 (cited by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead)

```text
Art. 6. De loonsverhogingen ten gevolge van de wijzigingen van de minimumlonen en de effectieve lonen gaan in op de in artikel 4 opgegeven datum.
Voor de ondernemingen waar de betaalperioden niet op de eerste dag van de maand beginnen te lopen, geldt de regel dat de loonaanpassingen ten gevolge van de koppeling aan het gezondheidsindexcijfer van kracht worden met ingang van de eerstkomende betaalperiode na de wijziging.
Onverminderd het bepaalde in de volgende zin, is de werkgever in orde met zijn verplichtingen, zodra hij de lonen welke voorkomen in artikel 4 betaalt; de toekenning van hogere lonen wordt alleen door de werkgever beoordeeld.
Zo de werkgever hogere lonen uitkeert, dan moeten de bij overeenkomst bepaalde verhogingen, inclusief de kwartaalaanpassingen ten gevolge van de koppeling van de minimumlonen aan het gezondheidsindexcijfer, gevoegd worden bij al de lonen die werkelijk uitbetaald worden op het ogenblik waarop de wijziging intreedt.
Wanneer een arbeider van een vorige werkgever een hoger loon verkregen heeft dan in artikel 4 is vastgelegd, bestaat er voor de nieuwe werkgever geen verplichting hem hetzelfde loon uit te betalen.
De indienstneming mag bijgevolg altijd geschieden met strikte toepassing van de bedragen die voorkomen in artikel 4.
De uitbetaling van het loon aan de arbeiders geschiedt normaal vóór het einde van de arbeidsdag tijdens dewelke het loon overeenkomstig het arbeidsreglement wordt betaald.
Onverminderd de bepalingen van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers wordt, in geval van afdanking van een arbeider, het hem verschuldigde loon vereffend op het einde van de opzeggingstermijn of uiterlijk binnen vier dagen na het einde van deze termijn.
Binnen de termijnen bepaald bij de desbetreffende overeenkomst, moet hem eveneens zijn "weerverletkaart" en zijn "getrouwheidskaart" voorzien van de nodige zegels, overhandigd worden.
Overeenkomstig artikel 141 van het Verdrag van 25 maart 1957 tot oprichting van de europese Gemeenschap wordt de gelijke beloning verzekerd aan de arbeiders en arbeidsters die hetzelfde werk verrichten.
Gelijkheid van beloning in de zin van vorig lid houdt in :
a) dat de beloning voor gelijke arbeid in stukloon wordt vastgesteld op basis van eenzelfde maatstaf;
b) dat de beloning voor arbeid in tijdloon dezelfde is voor eenzelfde functie.
HOOFDSTUK V. - Vaststelling van de lonen
```

### pc124-wage-scales-cao-binding-2015-04-10 p-00407e8b060a8b7ea89297ad (context by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead)

```text
Art. 7. De lonen worden bepaald naar gelang van :
a) de beroepsbekwaamheid van de arbeiders (zie collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de arbeiders-categorieën);
b) de leeftijd van de jonge arbeiders (zie artikel 9).
```

### pc124-wage-scales-cao-binding-2015-04-10 p-99713c8655cb1befaf26bedd (context by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead)

```text
Art. 10. Het minimum uurloon voor de studenten die tewerkgesteld zijn in het kader van een overeenkomst voor studenten, bedoeld bij titel VII van de wet van 3 juli 1978 op de arbeidsovereenkomsten, wordt per 1 juli 2014 als volgt vastgesteld, ongeacht de periode van tewerkstelling :
- voor de studenten die een bouwopleiding volgen : 9,775 EUR;
- voor de overige studenten : 8,967 EUR.
Deze uurlonen worden ieder jaar per 1 juli geïndexeerd. Het nieuwe minimumloon is gelijk aan het basisbedrag vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer.
Voor de toepassing van het 2de lid wordt verstaan onder :
- "basisbedrag" : het bedrag geldig op 1 juli 2014;
- het "nieuwe indexcijfer" : het gemiddelde van de viermaandelijkse gezondheidsindexcijfers voor april en mei van het jaar waarin de aanpassing gebeurt;
- het "aanvangsindexcijfer" : 100,61.
HOOFDSTUK VII. - Geldigheidsduur
```

### pc124-wage-scales-cao-binding-2015-04-10 p-069a7d65cf9989efc6ed0de6 (cited by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead)

```text
Art. 11. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2014 en vervangt de hoofdstukken 2, 5, 6, 7 en 8 van de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden (registratienummer : 106851/CO/124).
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-wage-scales-cao-binding-2015-04-10 p-6926ea9932cf28451ca813cd (context by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead)

```text
Art. 12. In afwijking op artikel 11, 1ste lid heeft artikel 8, 3de lid van deze overeenkomst pas uitwerking nadat een koninklijk besluit in uitvoering van artikel 19 van de arbeidswet van 16 maart 1971 werd genomen op verzoek van het paritair comité.
Gezien om te worden gevoegd bij het koninklijk besluit van 10 april 2015.
De Minister van Werk,
K. PEETERS
```

### pc124-wage-scales-cao-binding-2015-04-10 p-d5eba4aea34d80da9eaa7685 (context by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
10 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de sectorale loonschalen (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-wage-scales-cao-binding-2015-04-10 p-efd654be7d561dbf05b1eae7 (cited by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de sectorale loonschalen.
```

### pc124-wage-scales-cao-binding-2015-04-10 p-39ac4e92aa0e38a268a17fbc (context by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 10 april 2015.
FILIP
Van Koningswege :
De Minister van Werk,
K. PEETERS
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 12 juni 2014
Sectorale loonschalen
(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123027/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### programme-act-2026 p-f213934d6810efc081cd4681 (cited by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead)

```text
Art. 58. De bepalingen van dit hoofdstuk zijn van toepassing op de personen bedoeld in artikel 57 wiens referteloon het bedrag van 4000 euro overschrijdt.
Om de in het eerste lid bedoelde overschrijding te bepalen, wordt het referteloon beoordeeld op het moment waarop het indexeringsmechanisme wordt toegepast.
Dit hoofdstuk is eveneens van toepassing op de loonschalen, bedragen en barema's vastgesteld op sectoraal of ondernemingsniveau Binnen sectoren en ondernemingen die onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités vallen.
```

### programme-act-2026 p-4706fdcae1579d7590d21e03 (cited by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead)

```text
Art. 59. § 1. Vanaf 1 juni 2026 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen, die voorzien in de koppeling van de baremieke en reële basislonen aan een indexeringsmechanisme, slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro.
Het in het eerste lid vastgestelde grensbedrag van 4000 euro is een vast bedrag dat gedurende de eerste matigingsperiode niet wordt geïndexeerd.
§ 2. Het effect van de loonmatiging bestaat, per werknemer, in het verschil tussen:
1° het loon dat de werknemer zou hebben ontvangen indien geen loonmatiging was toegepast verhoogd met de daarop verschuldigde globale werkgeversbijdrage; en
2° het overeenkomstig paragraaf 1 gematigde loon verschuldigd aan de werknemer, verhoogd met de daarop verschuldigde globale werkgeversbijdrage.
§ 3. Het in paragraaf 2 bedoelde effect van de loonmatiging wordt geacht te zijn bereikt op het ogenblik waarop het referteloon van de betrokken werknemer, zonder toepassing van de loonmatiging, door de optelling van de indexpercentages die sinds de aanvang van de matigingsperiode van toepassing zijn, zou zijn geïndexeerd tot een totaal van 2 procent.
§ 4. Indien op het in paragraaf 3 bedoelde ogenblik het reële cumulatieve indexpercentage, hoger is dan 2 procent, wordt het volledige referteloon geïndexeerd ten belope van het verschil tussen dit reële indexeringspercentage en 2 procent.
§ 5. Vanaf het ogenblik waarop het effect van de loonmatiging overeenkomstig paragrafen 2 en 3 is bereikt, hebben de in paragraaf 1 bedoelde indexeringsmechanismen opnieuw volledige uitwerking.
De volgende indexaanpassingen geschieden op basis van de lonen, geïndexeerd overeenkomstig de bepalingen van dit hoofdstuk.
§ 6. Het referteloon van de personen bedoeld in artikel 57 die in dienst zijn getreden na de aanvangsdatum van de eerste matigingsperiode, wordt geacht de indexaanpassingen te hebben ondergaan vanaf de aanvangsdatum van de eerste matigingsperiode.
```

### programme-act-2026 p-d42c6588c92330adc657a591 (cited by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead)

```text
Art. 60. § 1. Vanaf 1 januari 2028 hebben de wettelijke, reglementaire en statutaire bepalingen evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten en eenzijdige beslissingen, die voorzien in een koppeling van de baremieke en reële basislonen aan een indexeringsmechanisme, slechts uitwerking ten belope van 2 procent van het referteloon begrensd tot een bedrag van 4000 euro.
Op de eerste dag van de tweede matigingsperiode wordt het in het eerste lid en het in artikel 58, eerste lid, bedoelde grensbedrag van 4000 euro, gekoppeld aan de spilindex die van kracht is op 1 juni 2026 en wordt het geïndexeerd overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de openbare schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmee rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld.
Het overeenkomstig het eerste en tweede lid vastgestelde grensbedrag betreft een vast bedrag dat gedurende de tweede matigingsperiode niet wordt geïndexeerd.
§ 2. Het effect van de loonmatiging bestaat, per werknemer in het verschil tussen:
1° het loon dat de werknemer zou hebben ontvangen indien geen loonmatiging was toegepast verhoogd met de daarop verschuldigde globale werkgeversbijdrage; en
2° het overeenkomstig paragraaf 1 gematigd loon verschuldigd aan de werknemer, verhoogd met de daarop verschuldigde globale werkgeversbijdrage.
§ 3. Het in paragraaf 2 bedoelde effect van de loonmatiging wordt geacht te zijn bereikt op het ogenblik waarop het referteloon van de betrokken werknemer, zonder toepassing van de loonmatiging, door de optelling van de indexpercentages die sinds de aanvang van de matigingsperiode van toepassing zijn, zou zijn geïndexeerd tot een totaal van 2 procent.
§ 4. Indien op het in paragraaf 3 bedoelde ogenblik het reële cumulatieve indexpercentage hoger is dan 2 procent, wordt het volledige referteloon geïndexeerd ten belope van het verschil tussen dit reële indexpercentage en 2 procent.
§ 5. Vanaf het ogenblik waarop het effect van de loonmatiging overeenkomstig paragrafen 2 en 3 is bereikt, hebben de in paragraaf 1 bedoelde indexeringsmechanismen opnieuw volledige uitwerking.
De volgende indexaanpassingen geschieden op basis van de lonen, geïndexeerd overeenkomstig de bepalingen van dit hoofdstuk.
§ 6. Het referteloon van de in artikel 57 bedoelde personen die na 1 januari 2028 in dienst zijn getreden bij betreffende werkgever, wordt geacht de indexaanpassingen te hebben ondergaan vanaf de aanvang van de tweede matigingsperiode op 1 januari 2028.
§ 7. Wanneer het in artikel 59 beoogde matigingseffect nog niet op 1 januari 2028 werd bereikt voor alle lonen waarop een indexmechanisme van toepassing is, dan wordt de in dit artikel vermelde datum van 1 januari 2028, bij een besluit vastgesteld na overleg in de Ministerraad, telkens vervangen door de datum vastgesteld door de Koning.
```

### programme-act-2026 p-92c633ae72c8adfefd68aa51 (context by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead)

```text
§ 4. De Koning kan het toepassingsgebied van deze bepaling nader bepalen bij een besluit vastgesteld na overleg in de Ministerraad.
```

### programme-act-2026 p-7112f73158e086df0f18ea08 (context by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead)

```text
Art. 55. In dezelfde wet wordt een artikel 28/1 ingevoegd, luidende:
"Art. 28/1. In afwijking van artikel 22 worden de in bewaring gegeven goederen waarvan de in artikel 22, eerste lid, 1° en 2° bedoelde verjaringstermijnen op het moment van de inwerkingtreding van dit artikel zijn verstreken, onmiddellijk aan de Schatkist toegewezen.".
TITEL 3. - Maatregelen met betrekking tot de index
HOOFDSTUK 1. - Loonmatiging door tijdelijke beperking van de aanpassing van de lonen overeenkomstig een indexeringsmechanisme
```

### programme-act-2026 p-da9119f4a57261d0a5799a49 (cited by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead)

```text
Art. 56. Voor de toepassing van dit hoofdstuk wordt verstaan onder:
1° referteloon: het geïndexeerd vast baremiek maandelijks basisloon of, in voorkomend geval, het geïndexeerd contractueel maandelijks basisloon uitgedrukt op voltijdse basis.
Het in het eerste lid, 1°, bedoelde referteloon wordt bepaald op basis van het geïndexeerd contractueel basisloon wanneer geen baremiek basisloon werd vastgesteld of wanneer het contractueel loon hoger is dan het baremiek basisloon.
Het in het eerste lid, 1°, bedoelde referteloon wordt voor deeltijdse werknemers bepaald door het deeltijds loon overeenkomstig de tewerkstellingsbreuk om te rekenen naar voltijdse basis.
Het in het eerste lid, 1°, bedoelde referteloon wordt voor werknemers voor wie het basisloon wordt uitgedrukt als uurloon, bepaald door het uurloon te vermenigvuldigen met de voltijdse wekelijkse arbeidsduur voor de functie, vermenigvuldigd met dertien en gedeeld door drie.
Voor werknemers van wie het basisloon wordt uitgedrukt als dagloon wordt het maandloon in een vijfdagenweek bepaald door het dagloon te vermenigvuldigen met vijfenzestig en te delen door drie.
2° tewerkstellingsbreuk: de verhouding tussen het gemiddeld aantal uren per week gedurende dewelke de werknemer geacht wordt arbeid te verrichten en het gemiddeld aantal uren per week gedurende dewelke de maatpersoon geacht wordt deze arbeid te verrichten;
3° globale werkgeversbijdrage: de som van de basiswerkgeversbijdrage bedoeld in artikel 38, § 3, eerste lid, 1°, 2° of 3°, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers, en de loonmatigingsbijdrage bedoeld in artikel 38, § 3bis, van dezelfde wet;
4° eerste matigingsperiode: periode die aanvangt op 1 juni 2026 en eindigt op de dag waarop het in artikel 59 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals vastgesteld door de Koning bij een besluit vastgesteld na overleg in de Ministerraad;
5° tweede matigingsperiode: periode die aanvangt op 1 januari 2028 of op de dag vastgesteld door de Koning in toepassing van artikel 60, § 7, en die eindigt op de dag waarop het in artikel 60 beoogde matigingseffect werd bereikt voor alle lonen waarop een indexeringsmechanisme van toepassing is, zoals vastgesteld door de Koning bij een besluit vastgesteld na overleg in de Ministerraad.
```

### programme-act-2026 p-385220488e8a6cbcf6a31f8f (context by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead)

```text
Art. 57. § 1. De bepalingen van dit hoofdstuk zijn van toepassing op de werknemers en de werkgevers verbonden door een arbeidsovereenkomst en op de hiermee gelijkgestelde personen als bedoeld in de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en diens uitvoeringsbesluiten.
§ 2. De bepalingen van dit hoofdstuk zijn eveneens van toepassing op de in vast verband benoemde, stagedoende, contractuele en hulppersoneelsleden van de werkgevers van de publieke sector, met name:
1° de administraties en andere diensten van de federale overheid, met inbegrip van het Ministerie van Defensie, de federale politie, de rechterlijke macht, de Raad van State en het Grondwettelijk Hof;
2° de instellingen van openbaar nut en de openbare instellingen onderworpen aan het toezicht van de federale overheid;
3° de autonome overheidsbedrijven die vallen onder het toepassingsgebied van de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven en HR Rail;
4° de administraties en andere diensten van de Gemeenschappen en de Gewesten;
5° de instellingen van openbaar nut en de openbare instellingen onderworpen aan het toezicht van de gemeenschappen en de gewesten, de Gemeenschappelijke Gemeenschapscommissie, de Vlaamse Gemeenschapscommissie en de Franse Gemeenschapscommissie;
6° de administraties en diensten van de provincies en gemeenten, evenals de instellingen van openbaar nut en publiekrechtelijke verenigingen onderworpen aan hun toezicht of voogdij, de agglomeraties en federaties van gemeenten en van elke publiekrechtelijke rechtspersoon opgericht en ingericht door of krachtens een wet, een decreet of een ordonnantie;
7° de door de gemeenschappen of de federale overheid gesubsidieerde officiële en vrije onderwijsinrichtingen, met daarin begrepen het universitair onderwijs en de door de gemeenschappen gesubsidieerde officiële en vrije psycho-medico-sociale centra;
8° de verenigingen van openbare besturen of gemengde economie, de verenigingen zonder winstoogmerk en de instellingen van openbaar nut in wiens oprichting of beheer een overwicht van de openbare overheid aanwezig is;
9° de lokale politie;
10° de administratieve rechtscolleges ingesteld krachtens artikel 161 van de Grondwet;
11° de wetgevende vergaderingen en de diensten die ervan afhangen behoudens andersluidende wettelijke, reglementaire of statutaire bepalingen die voorzien in een meer verregaande beperking van de indexering.
§ 3. De bepalingen van dit hoofdstuk zijn eveneens van toepassing op:
1° de ministers en Staatssecretarissen behoudens andersluidende wettelijke, reglementaire of statutaire bepalingen die voorzien in een meer verregaande beperking van de indexering, de magistraten van de hoven en rechtbanken en van de Raad van State, de leden van het Rekenhof en het Grondwettelijk Hof en van de Vaste Comités van toezicht op de politie- en inlichtingendiensten;
2° de Gemeenschaps- en Gewestministers, de gewestelijke Staatssecretarissen behoudens andersluidende wettelijke, reglementaire of statutaire bepalingen die voorzien in een meer verregaande beperking van de indexering;
3° de bedienaars van erkende erediensten en de lekenraadgevers die op de begroting van een ministerieel departement zijn ingeschreven;
4° de provinciegouverneurs, de vice-gouverneur van Brabant, de leden van de bestendige deputaties, de arrondissementscommissarissen, en adjunct-arrondissementscommissarissen, de provinciale griffiers, de gewestelijke ontvangers, de burgemeesters en de schepenen, de voorzitters van de Raden voor maatschappelijk welzijn en op het geheel der mandatarissen die genieten van een wedde ten laste van de in paragraaf 2, 2°, 3°, 4° en 6° bedoelde rechtspersonen;
5° de leden van de raad van bestuur, het beheerscomité en andere beheersorganen van de in paragraaf 2, 2°, 3°, 5°, 6° en 8° bedoelde rechtspersonen;
6° de werknemers, werkgevers en hiermee gelijkgestelde personen die onder het toepassingsgebied vallen van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, voor zover zij niet reeds door de paragrafen 1 tot 3, 1° tot 5°, zijn omvat.
```

### programme-act-2026 p-b6ccf84820ed6d103e96b3a9 (cited by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead)

```text
Art. 61. De in artikel 57 bedoelde werkgevers worden voor de toepassing van dit hoofdstuk geacht de wettelijke en reglementaire bepalingen, evenals de bedingen van de individuele en collectieve arbeidsovereenkomsten, waardoor baremieke en reële basislonen gekoppeld worden aan een indexmechanisme, toe te passen overeenkomstig de bepalingen van deze wet. Elk tegenstrijdig beding wordt als niet-bestaande beschouwd.
```

### programme-act-2026 p-385d25ca99d1d9232e71ebd3 (context by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead)

```text
Art. 62. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels en voorwaarden voor de loonmatiging bepalen.
```

### pc124-wage-scales-cao-binding-2015-04-10 p-372a1a2ae52f30f5b81e6fbd (cited by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead)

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
Inhoudstafel van 6 mei 2015
Numac : 2015012048
2015012048
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (cited by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead, lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b, lk-626f9514-9255-4ffa-bcc1-726b7479ea6b, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-d756ee0c-d4ec-4833-bbdc-447092947c15, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56, lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead, lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b, lk-626f9514-9255-4ffa-bcc1-726b7479ea6b, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-d756ee0c-d4ec-4833-bbdc-447092947c15, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56, lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (cited by lk-1d03b9ac-7087-448d-8b51-6aa666b3bead, lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b, lk-626f9514-9255-4ffa-bcc1-726b7479ea6b, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-d756ee0c-d4ec-4833-bbdc-447092947c15, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56, lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-afe74e8e30f4004fb79b57a3 (context by lk-23236fa4-f425-4b38-80bf-a78114252b06)

```text
Art. 29. A. Vergoeding voor slijtage aan gereedschap
1° Een vergoeding voor slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid, dient uitgekeerd te worden aan de marnnerbewerkers en steenhouwers, die in het bezit zijn van het gereedschap, vermeld in de lijsten die op hen betrekking hebben.
2° Een vergoeding voor slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de schrijnwerkers, timmerlieden en trapmakers, werkzaam in een schrijnwerkerij, en in het bezit van het gereedschap, vermeld in de lijsten die op hen betrekking hebben.
3° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de loodgieters-zinkbewerkers die in het bezit zijn van het in goede staat verkerende gereedschap, vermeld in de lijst die op hen betrekking heeft.
4° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,035 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de stukadoors die in het bezit zijn van het gereedschap vermeld in de lijst die op hen betrekking heeft.
5° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de timmerlieden en timmerlieden-bekisters van ruwbouwondernemingen, die op de bouwplaats in het bezit zijn van het gereedschap vermeld in de lijst die op hen betrekking heeft.
6° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,035 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de metselaars die op de bouwplaats in het bezit zijn van het gereedschap vermeld in de lijst die op hen betrekking heeft.
7° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,04 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de witsteenzagers en -houwers, beeldhouwers en beeldhouwers ornamentwerkers, die met eigen gereedschap werken.
8° Een vergoeding wegens slijtage aan gereedschap ten belope van 0,035 EUR per uur werkelijke arbeid dient uitgekeerd te worden aan de bevloerders die in het bezit zijn van het gereedschap vermeld in de lijst die op hen betrekking heett.
De gereedschapslijsten waarvan hierboven sprake zijn die welke het voorwerp uitmaken van artikel 3 van de beslissing van 27 juni 1963 van het Paritair Comité voor het bouwbedrijf, algemeen verbindend verklaard bij koninklijk besluit van 5 september 1963 (Belgisch Staatsblad van 21 september 1963).
De betaling van de vergoeding wegens slijtage aan gereedschap wordt afhankelijk gesteld van het bezitten van alle in de lijst opgenomen werktuigen.
Het gebeurlijk ontbreken van bepaalde werktuigen die niet noodzakelijk zijn voor het uitvoeren van een werk op een bepaalde dag, mag geen reden betekenen om de vergoeding niet te betalen.
De vergoedingen moeten tweemaal per jaar worden uitgekeerd : dit wil zeggen respectievelijk op 15 april en 15 oktober (wanneer de arbeider niet meer tot het bedrijf behoort, dient men hem het verschuldigde bedrag uit te betalen tegelijk met de eindloonafrekening).
B. Verlening van gereedschap
De ruwbouwondernemingen zijn verplicht aan de grondwerkers en ijzervlechters alle gereedschappen ter hand te stellen die zij voor hun werk nodig hebben.
HOOFDSTUK XV. - Tegemoetkoming in de reiskosten
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-638e29f8862107375ff24e08 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06)

```text
Art. 30. § 1. De verplaatsingen die de arbeiders moeten doen tussen hun woonplaats en de sociale zetel of de plaats van tewerkstelling dienen te gebeuren op eigen kracht uitgezonderd indien de werkgever voor deze verplaatsingen een voertuig ter beschikking stelt.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-5f7be50f40f1a0ddca275855 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
§ 2. De werkgever moet tussenkomen in de kosten die de arbeider daarvoor maakt. Deze tussenkomst omvat een terugbetaling van de reiskosten berekend op basis van de tarieven van het spoorwegvervoer wanneer de arbeider zich op eigen kracht verplaatst. Ze wordt aangevuld met een mobiliteitsvergoeding die de arbeider eveneens geniet wanneer hij zich verplaatst met een voertuig dat de werkgever ter beschikking stelt.
Wanneer de werkgever voor de verplaatsingen een voertuig ter beschikking stelt, genieten de arbeiders van een terugbetaling van de reiskosten zoals hierna bepaald voor de eventuele verplaatsing tussen hun woonplaats en de opstapplaats en van de mobiliteitsvergoeding over het ganse traject. Onder opstapplaats wordt verstaan de op ondernemingsniveau afgesproken plaats van waaruit en tot waar de arbeider gebruik maakt van het voertuig dat de werkgever ter beschikking stelt.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-150b85320014a83cf4898dfc (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
§ 3. Het bedrag van de tussenkomsten van de werkgever wordt bepaald op basis van het aantal werkelijk afgelegde kilometers. De wijze en de modaliteiten van de berekening van de werkelijk afgelegde afstand, worden in overleg op ondernemingsniveau vastgesteld. Voor verplaatsingen met de trein geldt ais werkelijk afgelegde afstand steeds het aantal kilometer vermeld op de treinkaart.
Indien de berekeningswijze niet is vastgelegd op ondernemingsniveau of bij betwisting wordt het aantal te vergoeden kilometers bepaald met toepassing van de routeplanner Mappy beschikbaar op het internet ().
De werkgever is echter vrijgesteld van de betaling van de tussenkomsten indien de werkelijke totale afstand die die per dag wordt afgelegd minder dan 10 km bedraagt.
Deze vrijstelling geldt niet voor de terugbetaling van de reiskosten :
- voor de verplaatsingen met de trein;
- wanneer de werkgever geen collectief vervoer organiseert en wanneer de arbeider zich op vraag van de werkgever met zijn eigen vervoermiddel van bij hem thuis rechtstreeks naar de mobiele bouwplaats moet verplaatsen.
In afwijking op artikel 35 van deze collectieve arbeidsovereenkomst, treedt het vorige lid, laatste streepje, in werking op 1 januari 2012.
```

### pc124-travel-cao-binding-2015-04-10 p-1cd0f8e16e414ccd4c827a74 (context by lk-23236fa4-f425-4b38-80bf-a78114252b06)

```text
Art. 2. § 1er. Les travailleurs doivent effectuer le déplacement entre Art. 2. § 1. De verplaatsingen die de arbeiders moeten doen tussen
leur domicile et le siège social ou le lieu de travail par leurs propres hun woonplaats en de sociale zetel of de plaats van tewerkstelling
moyens sauf si l’employeur met un véhicule à disposition pour ces dienen te gebeuren op eigen kracht uitgezonderd indien de werkgever
déplacements. voor deze verplaatsingen een voertuig ter beschikking stelt.
```

### pc124-travel-cao-binding-2015-04-10 p-2c36695fa71be414be30c851 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

```text
§ 2. L’employeur est tenu d’intervenir dans les frais supportés par § 2. De werkgever moet tussenkomen in de kosten die de arbeider
l’ouvrier. Cette intervention prend la forme d’un remboursement des daarvoor maakt. Deze tussenkomst omvat een terugbetaling van de
frais de déplacement, calculé sur la base des tarifs des chemins de fer, reiskosten berekend op basis van de tarieven van het spoorwegvervoer
lorsque l’ouvrier se déplace par ses propres moyens. Elle est complétée wanneer de arbeider zich op eigen kracht verplaatst. Ze wordt
par une indemnité de mobilité, dont l’ouvrier bénéficie également aangevuld met een mobiliteitsvergoeding die de arbeider eveneens
lorsqu’il se déplace avec un véhicule mis à disposition par l’employeur. geniet wanneer hij zich verplaatst met een voertuig dat de werkgever
ter beschikking stelt.
Le travailleur qui se déplace à vélo reçoit une indemnité de De arbeider die zich met de fiets verplaatst ontvangt een fietsvergoe-
déplacement à bicyclette au lieu d’un remboursement des frais de ding in plaats van een terugbetaling van de reiskosten en de
déplacement et de l’indemnité de mobilité. mobiliteitsvergoeding.
Lorsque l’employeur met un véhicule à disposition pour les dépla- Wanneer de werkgever voor de verplaatsingen een voertuig ter
cements, les travailleurs bénéficient du remboursement des frais de beschikking stelt, genieten de arbeiders van een terugbetaling van de
déplacement tel que prévu ci-après pour leur déplacement éventuel reiskosten zoals hierna bepaald voor de eventuele verplaatsing tussen
entre leur domicile et l’endroit de prise en charge, ainsi que de hun woonplaats en de opstapplaats en van de mobiliteitsvergoeding
l’indemnité de mobilité pour la totalité du trajet. L’endroit de ″prise en over het ganse traject. Onder ″opstapplaats″ wordt verstaan : de op
charge″ est : l’endroit convenu au niveau de l’entreprise à partir duquel ondernemingsniveau afgesproken plaats van waaruit en tot waar de
et jusqu’où l’ouvrier peut utiliser le véhicule mis à disposition par arbeider gebruik maakt van het voertuig dat de werkgever ter
l’employeur. beschikking stelt.
MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24713
```

### pc124-travel-cao-binding-2015-04-10 p-24ff730dd2565320c7e476ad (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Art. 3. Le montant des interventions de l’employeur est calculé sur Art. 3. Het bedrag van de tussenkomsten van de werkgever wordt
la base du nombre réel de kilomètres parcourus. Le mode et les bepaald op basis van het aantal werkelijk afgelegde kilometers. De
modalités du calcul de la distance réellement parcourue sont fixés en wijze en de modaliteiten van de berekening van de werkelijk afgelegde
concertation au niveau de l’entreprise. En cas de déplacements en train, afstand, worden in overleg op ondernemingsniveau vastgesteld. Voor
la distance réellement parcourue sera toujours égale au nombre de verplaatsingen met de trein geldt als werkelijk afgelegde afstand steeds
kilomètres mentionné sur la carte-train ou sur le site web de la SNCB het aantal kilometer vermeld op de treinkaart of op de website van de
(distance à consulter via le module ″Recherche billets et abonnements″ NMBS (afstand te raadplegen via de module ″zoek biljetten en
sous ″titres de transport″ sur www.belgianrail.be). abonnementen″ onder ″vervoersbewijzen″ op www.belgianrail.be).
Si le mode de calcul n’est pas fixé au niveau de l’entreprise ou en cas Indien de berekeningswijze niet is vastgelegd op ondernemingsni-
de contestation, le nombre de kilomètres à indemniser est alors veau of bij betwisting wordt het aantal te vergoeden kilometers bepaald
déterminé à l’aide du calculateur d’itinéraires Mappy, disponible sur met toepassing van de routeplanner Mappy beschikbaar op het internet
internet (http://www.mappy.be). (http://www.mappy.be).
```

### pc124-travel-cao-binding-2015-04-10 p-3dd5dc2ffa780e7d52e631c4 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[C − 2015/12046] [C − 2015/12046]
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative à l’intervention gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
dans les frais de déplacement (1) de tegemoetkoming in de reiskosten (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-travel-cao-binding-2015-04-10 p-f75dff7ef885f5e110c7999e (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-travel-cao-binding-2015-04-10 p-4746db85f08f33c27ef4746f (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative à l’intervention dans les frais de ten in het Paritair Comité voor het bouwbedrijf, betreffende de
déplacement. tegemoetkoming in de reiskosten.
```

### pc124-travel-cao-binding-2015-04-10 p-952176e8187fc951aa2fc823 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 10 avril 2015. Gegeven te Brussel, 10 april 2015.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 12 juin 2014 Collectieve arbeidsovereenkomst van 12 juni 2014
Intervention dans les frais de déplacement (Convention Tegemoetkoming in de reiskosten (Overeenkomst
enregistrée le 16 septembre 2014 sous le numéro 123377/CO/124) geregistreerd op 16 september 2014 onder het nummer 123377/CO/124)
```

### pc124-travel-cao-binding-2015-04-10 p-67b327980df3f5b98664e477 (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
Article 1er. La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs des entreprises ressortissant à la Commission paritaire op de werkgevers van de ondernemingen die onder het Paritair Comité
de la construction et aux ouvriers qu’ils occupent. voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstel-
len.
On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters
vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden,
3 juillet 1978 relative aux contrats de travail. bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de
arbeidsovereenkomsten.
```

### pc124-travel-cao-binding-2015-04-10 p-299fe52dcba03a63b09da961 (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
Art. 10. Les entreprises établissent un plan de mobilité au niveau de Art. 10. De ondernemingen werken op bedrijfsniveau een mobili-
l’entreprise en concertation avec la délégation syndicale et les tra- teitsplan uit in overleg met de syndicale delegatie en de werknemers.
vailleurs.
L’employeur établira les principes pour le transport des ouvriers vers De werkgever zal de principes opstellen voor het vervoer van de
les chantiers, en tenant compte des éléments suivants : l’emplacement arbeiders naar de bouwplaatsen, waarbij zal rekening gehouden
du chantier, le lieu de résidence des ouvriers et les compétences worden met volgende elementen : de plaats van de bouwplaats, de
nécessaires sur le chantier. woonplaats van de arbeiders en de competenties nodig op de
bouwplaats.
```

### pc124-travel-cao-binding-2015-04-10 p-c4cff17a2a082e1f1c296475 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
Art. 11. La présente convention collective de travail entre en vigueur Art. 11. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace le chapitre 15 de la convention collective 1 juli 2014 en vervangt hoofdstuk 15 van de collectieve arbeidsovereen-
de travail du 13 octobre 2011 relative aux conditions de travail (numéro komst van 13 oktober 2011 betreffende de arbeidsvoorwaarden (regis-
d’enregistrement : 106851/CO/124). tratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsover-
Commission paritaire de la construction. eenkomsten.
Elle peut être dénoncée par une des parties, moyen- nant un préavis Zij kan door één der partijen worden opgezegd met in achtneming
de six mois. La dénonciation est signifiée par lettre recommandée, van een opzeggingstermijn van zes maanden. De opzegging wordt
adressée au président de la Commission paritaire de la construction. berekend bij aangetekend schrijven, gericht aan de voorzitter van het
Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24715
Annexe à la convention collective de travail du 12 juin 2014, conclue au sein
de la Commission paritaire de la construction, relative à l’intervention dans les frais de déplacement
—
```

### pc124-travel-cao-binding-2015-04-10 p-410d04a0d55473da687e6bcd (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
Bijlage aan de collectieve arbeidsovereenkomst van 12 juni 2014, gesloten
in het Paritair Comité voor het bouwbedrijf, betreffende de tegemoetkoming in de reiskosten
Barème A : Ouvriers qui se déplacent par chemin de fer
—
Barema A : Arbeiders die met de trein reizen
(valable à partir du 1er juillet 2014/geldig vanaf 1 juli 2014)
Déplacement Indemnité Déplacement Indemnité
quotidien de mobilité quotidien de mobilité
— — — —
Treinkaart Dagbedrag Treinkaart Dagbedrag
Distance en km per week Distance en km per week
— —
Afstand in km Carte train Montant Afstand in km Carte train Montant
hebdomadaire journalier hebdomadaire journalier
— — — —
Dagelijkse Mobiliteits- Dagelijkse Mobiliteits-
verplaatsing vergoeding verplaatsing vergoeding
1 10,00 39 35,50 3,3930
2 10,00 40 37,00 3,4800
3 10,00 41 37,00 3,5670
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-2df1826967734ad49ebf559c (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
Art. 34. De werkgever neemt de kosten op zich die verbonden zijn aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de betrokken arbeider binnen de 5 jaar de onderneming verlaat of ontslagen wordt om dringende redenen, dan dient hij een deel van deze kost (pro rata temporis) terug te betalen.
HOOFDSTUK XVIII. - Geldigheidsduur
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-9c80802500f02a3c75c49c3c (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011 en vervangt de collectieve arbeidsovereenkomst van 21 juni 2007 betreffende de arbeidsvoorwaarden en de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden, geldig van 1 januari 2009 tot 31 december 2010.
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-68550cecf3f2c69f0b4e8c77 (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
Art. 36. In afwijking op artikel 35, 1ste lid heeft artikel 17, 3de lid van deze overeenkomst pas uitwerking nadat een koninklijk besluit in uitvoering van artikel 19 van de arbeidswet van 16 maart 1971 werd genomen op verzoek van het paritair comité.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-bc9109a6b689bfcb9933c61f (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
339 102,00 24,5097 44,6124
340 102,00 24,5820 44,7440
341 102,00 24,6543 44,8756
342 102,00 24,7266 45,0072
343 102,00 24,7989 45,1388
344 102,00 24,8712 45,2704
345 102,00 24,9435 45,4020
346 102,00 25,0158 45,5336
347 102,00 25,0881 45,6652
348 102,00 25,1604 45,7968
349 102,00 25,2327 45,9284
350 102,00 25,3050 46,0600
* De werkelijke totale afstand per dag is het totaal aantal km dat de arbeider werkelijk per dag aflegt, dus heen en terug opgeteld (10 km is bijv. gelijk aan 5 km heen en 5 km terug).
Gezien om te worden gevoegd bij het koninklijk besluit van 20 september 2012.
De Minister van Werk,
Mevr. M. DE CONINCK
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-b7fa779292bd989a25679cc1 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2012-10-11&lg_txt=n&numac_search=2012012040 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 11 oktober 2012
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

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b, lk-626f9514-9255-4ffa-bcc1-726b7479ea6b, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

```text
Art. 18.[1 § 1. De overeenkomst, de toetreding van een organisatie of een werkgever tot de overeenkomst en de opzegging van een overeenkomst voor onbepaalde tijd of van een overeenkomst voor bepaalde tijd met verlengingsbeding, worden neergelegd bij de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
De neerlegging van een overeenkomst, toetreding of opzegging, op papier opgemaakt en ondertekend met de handgeschreven handtekening, moet gebeuren bij de Griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen, via post of aanbieding ter Griffie.
De neerlegging van een overeenkomst, toetreding of opzegging die werd ondertekend met de elektronische handtekening, zoals bepaald in artikel 2, § 1, tweede lid, punt 6, moet gebeuren op elektronische wijze op de door de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg op haar website gepreciseerde manier.
§ 2. De neerlegging wordt geweigerd, wanneer de overeenkomst niet voldoet aan het bepaalde in de artikelen 13, 14 en 16.
§ 3. De Koning regelt alle nadere modaliteiten van de neerlegging.]1
----------
(1)<KB 37 2020-06-24/10, art. 2, 030; Inwerkingtreding : 01-03-2020>
AFDELING III. _ BINDING.
```

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b, lk-626f9514-9255-4ffa-bcc1-726b7479ea6b, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b, lk-626f9514-9255-4ffa-bcc1-726b7479ea6b, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-49dfe9b21cff230147645817 (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Art. 11. De ondernemingen werken op bedrijfsniveau een mobiliteitsplan uit in overleg met de syndicale delegatie en de werknemers.
De werkgever zal de principes opstellen voor het vervoer van de arbeiders naar de bouwplaatsen, waarbij zal rekening gehouden worden met volgende elementen : de plaats van de bouwplaats, de woonplaats van de arbeiders en de competenties nodig op de bouwplaats.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-f225974f6fee2172acb7043b (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019 en wordt gesloten voor onbepaalde duur, met dien verstande dat deze ten allen tijde kan worden aangepast aan de bepalingen van andere collectieve arbeidsovereenkomsten gesloten in het Paritair Comité voor het bouwbedrijf.
Zij kan door één der ondertekenende partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-f0ca026f5264d89acb617943 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
§ 2. Deze collectieve arbeidsovereenkomst vervangt de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de tegemoetkoming in de reiskosten (registratienummer : 123377/CO/124).
```

### pc124-travel-cao-2019-binding-2020-09-06 p-5b840e083428d4c78d360f4c (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
§ 3. In afwijking van § 1 hebben de bepalingen van artikelen 1 en 10 uitwerking vanaf 1 januari 2019 en worden gesloten voor dezelfde geldigheidsduur en onder dezelfde voorwaarde als deze bepaald in § 1.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-47a0d51bd5e07fe4c6e6d87e (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
§ 4. In afwijking van § 1 heeft de bepaling van artikel 5, § 5 slechts uitwerking op het ogenblik van de inwerkingtreding van het koninklijk besluit waarbij het grensbedrag van de mobiliteitsvergoeding, bepaald in het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, minimaal wordt verhoogd tot 0,1579 EUR.
Tot het ogenblik van de inwerkingtreding van het koninklijk besluit waarbij het grensbedrag van de mobiliteitsvergoeding, bepaald in het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, minimaal wordt verhoogd tot 0,1579 EUR, blijven de volgende bepalingen van kracht :
1. De arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever, heeft, gelet op de afstanden die moeten worden afgelegd en de bijzondere onkosten eigen aan de werkgever, recht ten titel van forfaitaire compensatie op een gecorrigeerde mobiliteitsvergoeding. Deze is gelijk aan 0,1316 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht;
2. Indien de reistijd per rit de 2 uur overschrijdt, zijn er twee chauffeurs;
3. De chauffeur die in opdracht van de werkgever personeel naar de plaats van tewerkstelling vervoert en/of terug met een voertuig van de werkgever, ontvangt de mobiliteitsvergoeding "chauffeur" voor de volledige rit, dus ook voor het traject dat hij alleen rijdt.
Gezien om te worden gevoegd bij het koninklijk besluit van 6 september 2020.
De Minister van Werk,
N. MUYLLE
```

### pc124-travel-cao-2019-binding-2020-09-06 p-1e2cfa2094d9c720769c7c00 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2020-10-07&lg_txt=n&numac_search=2020042670 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 7 oktober 2020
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

### pc124-travel-cao-binding-2015-04-10 p-d9f4596174759da3571e8d14 (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
autobus, véhicule personnel, etc.) pour son déplacement, l’intervention meerdere vervoermiddelen (trein, autobus, persoonlijk vervoermiddel,
doit être calculée séparément pour le trajet pour lequel l’ouvrier utilise enz.), moet de tegemoetkoming afzonderlijk berekend worden voor het
le train (barème A) et pour le trajet pour lequel il utilise d’autres traject dat de arbeider per trein aflegt (barema A) en voor het traject dat
moyens de transport (barème B), et les montants ainsi obtenus sont hij met andere vervoermiddelen aflegt (barema B), en worden de aldus
ensuite additionnés. bekomen bedragen opgeteld.
```

### pc124-travel-cao-binding-2015-04-10 p-86ce34c41bf059fa55b0816c (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
Art. 5. Pour autant que la distance totale réelle parcourue par jour Art. 5. Voor zover de werkelijke totale afstand die per dag wordt
est d’au moins 10 km, l’indemnité de mobilité est due pour tous les afgelegd minstens 10 km bedraagt, is de mobiliteitsvergoeding ver-
kilomètres réellement parcourus. schuldigd voor alle werkelijk afgelegde kilometers.
Pour les ouvriers qui se déplacent en train, le mon- tant journalier de Voor de arbeiders die zich met de trein verplaatsen is het dagbedrag
l’indemnité de mobilité est égal à 0,0870 EUR multiplié par le nombre van de mobiliteitsvergoeding gelijk aan 0,0870 EUR vermenigvuldigd
de kilomètres mentionné sur la carte-train ou sur le site web de la met het aantal kilometers vermeld op de treinkaart of op de website van
SNCB. de NMBS.
Pour les ouvriers qui utilisent un autre moyen de transport que le Voor de arbeiders die zich op eigen kracht met een ander vervoer-
train, le montant de l’indemnité de mobilité varie en fonction de la middel dan de trein verplaatsen is het basisbedrag van de mobiliteits-
distance totale réellement parcourue par jour, conformément au tableau vergoeding vastgesteld in functie van de werkelijke totale afstand die
ci-après. Le montant journalier de l’indemnité de mobilité est obtenu en per dag wordt afgelegd, overeenkomstig de hieronder vermelde tabel.
multipliant le montant de base par le nombre total de kilomètres Het per dag verschuldigde bedrag van de mobiliteitsvergoeding wordt
réellement parcourus. bekomen door het basisbedrag te vermenigvuldigen met het totaal
aantal werkelijk afgelegde kilometers.
Distance totale Indemnité de mobilité Werkelijke totale Mobiliteitsvergoeding
réellement parcourue par jour par km aller et retour afgelegde afstand per dag per km heen en terug
0 à 59 km 0,0516 EUR 0 tot 59 km 0,0516 EUR
60 à 77 km 0,0563 EUR 60 tot 77 km 0,0563 EUR
78 à 103 km 0,0583 EUR 78 tot 103 km 0,0583 EUR
104 à 129 km 0,0603 EUR 104 tot 129 km 0,0603 EUR
```

### pc124-travel-cao-binding-2015-04-10 p-f9690e14723a534efa59fd75 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
130 à 155 km 0,0644 EUR 130 tot 155 km 0,0644 EUR
156 à 207 km 0,0682 EUR 156 tot 207 km 0,0682 EUR
208 à 259 km 0,0703 EUR 208 tot 259 km 0,0703 EUR
260 km et plus 0,0723 EUR 260 km en meer 0,0723 EUR
L’ouvrier qui conduit du personnel jusqu’au et du lieu de travail, en De arbeidser die personeel naar en van de werkplaats vervoert,
dehors des heures de travail, avec un véhicule mis à disposition par buiten de werkuren met een voertuig ter beschikking gesteld door de
l’employeur, a droit, eu égard aux distances à parcourir et aux frais werkgever, heeft, gelet op de afstanden die moeten worden afgelegd en
particuliers exposés pour compte de l’employeur, à une indemnité de bijzondere onkosten eigen aan de werkgever, recht ten titel van
corrigée de mobilité à titre de compensation forfaitaire. Celle-ci est forfaitaire compensatie op een gecorrigeerde mobiliteitsvergoeding.
égale à 0,1316 EUR par kilomètre réellement parcouru dès le premier Deze is gelijk aan 0,1316 EUR per werkelijk afgelegde kilometer vanaf
kilomètre. Les défraiements de frais existants, au moins équivalents, de eerste kilometer. Bestaande onkostenvergoedingen die minstens
restent d’application. gelijkwaardig zijn blijven van kracht.
Si, par déplacement, le temps de parcours dépasse 2 heures, il doit y Indien de reistijd per rit de 2 uur overschrijdt, zijn er twee chauffeurs.
avoir deux chauffeurs.
24714 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD
Le chauffeur qui, à la demande de l’employeur, conduit du personnel De chauffeur die in opdracht van de werkgever personeel naar de
jusqu’au lieu de travail et/ou retour avec un véhicule de l’employeur plaats van tewerkstelling vervoert en/of terug met een voertuig van de
reçoit l’indemnité de mobilité ″chauffeur″ pour le trajet complet, donc werkgever, ontvangt de mobiliteitsvergoeding chauffeur voor de
également pour le trajet qu’il parcourt seul. volledig rit, dus ook voor het traject dat hij alleen rijdt.
Le chauffeur qui ne conduit pas de personnel reçoit l’indemnité De bestuurder die geen personeel vervoert ontvangt de mobiliteits-
```

### pc124-travel-cao-binding-2015-04-10 p-0aa82286abc791a91a873144 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Art. 4. Le remboursement des frais de déplacement est effectif dès le Art. 4. De terugbetaling van de reiskosten gebeurt vanaf de eerste
premier kilomètre. kilometer.
Pour les ouvriers qui se déplacent en train, le montant du rembour- Voor de arbeiders die zich met de trein verplaatsten is het bedrag van
sement des frais de déplacement est repris dans le barème A. Ce barème de terugbetaling van de reiskosten opgenomen in barema A. Dit
détermine le montant hebdomadaire dû pour la distance en kilomètres barema bepaalt het wekelijks verschuldigd bedrag per afstand in
mentionnée sur la carte-train ou sur le site web de la SNCB. kilometer, zoals vermeld op de treinkaart of op de website van de
NMBS.
Pour les ouvriers qui utilisent un autre moyen de transport que le Voor de arbeiders die zich op eigen kracht met een ander vervoer-
train, le montant du remboursement des frais de déplacement est repris middel dan de trein verplaatsen is het bedrag van de terugbetaling van
dans le barème B. Ce barème détermine le montant hebdomadaire dû de reiskosten opgenomen in barema B. Dit barema bepaalt het
pour la distance totale réellement parcourue par jour. wekelijks verschuldigd bedrag voor de werkelijke totale afstand die per
dag wordt afgelegd.
A chaque modification des tarifs des chemins de fer, le montant du Bij elke wijziging van de tarieven van het spoorwegvervoer wordt
remboursement des frais de déplacement mentionné dans les barèmes het bedrag van de terugbetaling van de reiskosten vermeld in de
A et B est adapté. Les nouveaux barèmes feront à chaque fois l’objet barema’s A en B aangepast. De nieuwe barema’s maken telkens het
d’un document qui, après accord des parties signataires de la présente voorwerp uit van een document dat, na akkoord van de onderteken-
convention, est déposé au Greffe de l’Administration des Relations ende partijen van deze overeenkomst, wordt neergelegd op de Griffie
collectives de travail du Service Public Fédéral Emploi, Travail et van de Administratie van de Collectieve Arbeidsbetrekkingen van de
Concertation sociale. Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
Dans le cas où l’ouvrier utilise plusieurs moyens de transport (train, Ingeval de arbeider voor zijn verplaatsing gebruik maakt van
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-605abf84e2d27269a214178b (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
§ 4. Voor de arbeiders die zich met de trein verplaatsten is het bedrag van de terugbetaling van de reiskosten opgenomen in barema A. Dit barema bepaalt het wekelijks verschuldigd bedrag per afstand in kilometer, zoals vermeld op de treinkaart.
Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen is het bedrag van de terugbetaling van de reiskosten opgenomen in barema B. Dit barema bepaalt het wekelijks verschuldigd bedrag voor de werkelijke totale afstand die per dag wordt afgelegd.
Bij elke wijziging van de tarieven van het spoorwegvervoer wordt het bedrag van de terugbetaling van de reiskosten vermeld in de barema's A en B aangepast. De nieuwe barema's maken telkens het voorwerp uit van een document dat, na akkoord van de ondertekenende partijen van deze overeenkomst, wordt neergelegd op de Griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
Ingeval de arbeider voor zijn verplaatsing gebruik maakt van meerdere vervoermiddelen (trein, autobus, persoonlijk vervoermiddel, enz.), moet de tegemoetkoming afzonderlijk berekend worden voor het traject dat de arbeider per trein aflegt (barema A) en voor het traject dat hij met andere vervoermiddelen aflegt (barema B), en worden de aldus bekomen bedragen opgeteld.
Als alle nodige gegevens voor de berekening van het overeenstemmend bedrag niet kunnen worden teruggevonden in de barema's, wordt voor de ontbrekende afstanden van minder dan 10 km gebruik gemaakt van een eenvormig valorisatietarief van 0,25 EUR per wekelijk afgelegde km.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-4a124631df4b1cfc024252cc (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
§ 5. Voor zover de minimumafstand bepaald in § 3, laatste lid bereikt wordt, is de mobiliteitsvergoeding verschuldigd voor alle werkelijk afgelegde kilometers.
Voor de arbeiders die zich met de trein verplaatsen is het dagbedrag van de mobiliteitsvergoeding gelijk aan 0,0818 EUR vermenigvuldigd met het aantal kilometers vermeld op de treinkaart. Met ingang van 1 januari 2012 wordt dit bedrag verhoogd tot 0,0870 EUR.
Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen is het basisbedrag van de mobiliteitsvergoeding vastgesteld in functie van de werkelijke totale afstand die per dag wordt afgelegd, overeenkomstig de hieronder vermelde tabel. Het per dag verschuldigde bedrag van de mobiliteitsvergoeding wordt bekomen door het basisbedrag te vermenigvuldigen met het totaal aantal werkelijk afgelegde kilometers.
Werkelijke totale afgelegde afstand
per dag Mobiliteitsvergoeding per km heen en terug Distance totale
réllement parcourue
par jour Indemnité de mobilité par km aller et retour
Bedrag per 1 januari 2011 Bedrag vanaf 1 januari 2012 Montant au
1er janvier 2011 Montant à partir
du 1er janvier 2012
0 tot 59 km 0,0485 EUR 0,0516 EUR 0 à 59 km 0,0485 EUR 0,0516 EUR
60 tot 77 km 0,0529 EUR 0,0563 EUR 60 à 77 km 0,0529 EUR 0,0563 EUR
78 tot 103 km 0,0548 EUR 0,0583 EUR 78 à 103 km 0,0548 EUR 0,0583 EUR
104 tot 129 km 0,0567 EUR 0,0603 EUR 104 à 129 km 0,0567 EUR 0,0603 EUR
130 tot 155 km 0,0605 EUR 0,0644 EUR 130 à 155 km 0,0605 EUR 0,0644 EUR
156 tot 207 km 0,0641 EUR 0,0682 EUR 156 à 207 km 0,0641 EUR 0,0682 EUR
208 tot 259 km 0,0661 EUR 0,0703 EUR 208 à 259 km 0,0661 EUR 0,0703 EUR
260 km en meer 0,0680 EUR 0,0723 EUR 260 km et plus 0,0680 EUR 0,0723 EUR
De arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever, heeft, gelet op de afstanden die moeten worden afgelegd en de bijzondere onkosten eigen aan de werkgever, recht ten titel van forfaitaire compensatie op en gecorrigeerde mobiliteitsvergoeding. Deze is gelijk aan 0,1237 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Met ingang van 1 januari 2012 wordt dit laatste bedrag verhoogd tot 0,1316 EUR per werkelijk afgelegde kilometer. Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht.
Indien de reistijd per rit de 2 uur overschrijdt, zijn er twee chauffeurs.
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-84ef1c28f35ee93a2936a3f2 (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
De chauffeur die in opdracht van de werkgever personeel naar de plaats van tewerkstelling vervoert en/of terug met een voertuig van de werkgever, ontvangt de mobiliteitsvergoeding "chauffeur" voor de volledige rit, dus ook voor het traject dat hij alleen rijdt.
De bestuurder die geen personeel vervoert ontvangt de mobiliteitsvergoeding "passagier".
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-20b371f39fe7d2c1e614de38 (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
125 71,00 10,2250
126 73,00 10,3068
127 73,00 10,3886
128 73,00 10,4704
129 73,00 10,5522
130 73,00 10,6340
131 75,00 10,7158
132 75,00 10,7976
133 75,00 10,8794
134 75,00 10,9612
135 75,00 11,0430
136 77,00 11,1248
137 77,00 11,2066
138 77,00 11,2884
139 77,00 11,3702
140 77,00 11,4520
141 80,00 11,5338
142 80,00 11,6156
143 80,00 11,6974
144 80,00 11,7792
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-3584e7c8b10aff7c282c4396 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
145 80,00 11,8610
146 82,00 11,9428
147 82,00 12,0246
148 82,00 12,1064
149 82,00 12,1882
150 82,00 12,2700
Gezien om te worden gevoegd bij het koninklijk besluit van 20 september 2012.
De Minister van Werk,
Mevr. M. DE CONINCK
Bijlage 2 aan de collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden
Barema B. Arbeiders die zich met andere
vemermiddelen verplaatsen
(geldig vanaf 1 februari 2011)
Afstand in km Dagelijkse verplaatsing Mobiliteitsvergoeding
Bedrag per dag
Werkelijke totale afstand per dag * Bedrag per week Passagier Bestuurder
Distance en km Dagelijkse verplaatsing Indemnité de mobilité
Montant par jour
Distance totale réelle par jour * Montant par semaine Passager Chauffeur
1 0,1237
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-1cb9e8912d8cdb4518420f97 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
2 0,2474
3 0,3711
4 0,4948
5 0,6185
6 0,7422
7 0,8659
8 0,9896
9 1,1133
10 11,20 0,4850 1,2370
11 11,55 0,5335 1,3607
12 11,90 0,5820 1,4844
13 12,25 0,6305 1,6081
14 12,60 0,6790 1,7318
15 12,95 0,7275 1,8555
16 13,30 0,7760 1,9792
17 14,05 0,8245 2,1029
18 14,80 0,8730 2,2266
19 15,15 0,9215 2,3503
20 15,50 0,9700 2,4740
21 15,85 1,0185 2,5977
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-908af538f7b48cd2a5488059 (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
22 16,20 1,0670 2,7214
23 16,55 1,1155 2,8451
24 16,90 1,1640 2,9688
25 17,25 1,2125 3,0925
26 17,60 1,2610 3,2162
27 17,95 1,3095 3,3399
28 18,30 1,3580 3,4636
29 18,70 1,4065 3,5873
30 19,10 1,4550 3,7110
31 19,45 1,5035 3,8347
32 19,80 1,5520 3,9584
33 20,15 1,6005 4,0821
34 20,50 1,6490 4,2058
35 21,20 1,6975 4,3295
36 21,90 1,7460 4,4532
37 21,90 1,7945 4,5769
38 21,90 1,8430 4,7006
39 22,25 1,8915 4,8243
40 22,60 1,9400 4,9480
41 23,00 1,9885 5,0717
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-3db7e2cded4cebdef0d376f6 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
141 80,00 12,2670
142 80,00 12,3540
143 80,00 12,4410
144 80,00 12,5280
145 80,00 12,6150
146 82,00 12,7020
147 82,00 12,7890
148 82,00 12,8760
149 82,00 12,9630
150 82,00 13,0500
Gezien om te worden gevoegd bij het koninklijk besluit van 20 september 2012.
De Minister van Werk,
Mevr. M. DE CONINCK
Bijlage 4 aan de collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden
Barema B. Arbeiders die zich met andere
vemermiddelen verplaatsen (geldig vanaf 1 februari 2012)
Afstand in km Dagelijkse verplaatsing Mobiliteitsvergoeding
Bedrag per dag
Werkelijke totale afstand per dag * Bedrag per week Passagier Bestuurder
Distance en km Dagelijkse verplaatsing Indemnité de mobilité
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-361fb58c775d0aeec5ef0350 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
Montant par jour
Distance totale réelle par jour * Montant par semaine Passager Chauffeur
1 3,90 0,1316
2 7,80 0,2632
3 8,25 0,3948
4 8,70 0,5264
5 9,10 0,6580
6 9,50 0,7896
7 9,90 0,9212
8 10,30 1,0528
9 10,75 1,1844
10 11,20 0,5160 1,3160
11 11,55 0,5676 1,4476
12 11,90 0,6192 1,5792
13 12,25 0,6708 1,7108
14 12,60 0,7224 1,8424
15 12,95 0,7740 1,9740
16 13,30 0,8256 2,1056
17 14,05 0,8772 2,2372
18 14,80 0,9288 2,3688
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-1774c025f5c2f40e3e9cbad6 (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
19 15,15 0,9804 2,5004
20 15,50 1,0320 2,6320
21 15,85 1,0836 2,7636
22 16,20 1,1352 2,8952
23 16,55 1,1868 3,0268
24 16,90 1,2384 3,1584
25 17,25 1,2900 3,2900
26 17,60 1,3416 3,4216
27 17,95 1,3932 3,5532
28 18,30 1,4448 3,6848
29 18,70 1,4964 3,8164
30 19,10 1,5480 3,9480
31 19,45 1,5996 4,0796
32 19,80 1,6512 4,2112
33 20,15 1,7028 4,3428
34 20,50 1,7544 4,4744
35 21,20 1,8060 4,6060
36 21,90 1,8576 4,7376
37 21,90 1,9092 4,8692
38 21,90 1,9608 5,0008
```

### pc124-travel-cao-binding-2015-04-10 p-35eb8cbe9a74438b62dc567b (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
″passager″. vergoeding passagier.
```

### pc124-cao-2016-02-11-travel-baremas p-8d994aa9657e5de7c9726964 (context by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

```text
Artikel 2. Deze cao heeft tot doel de cao van 12 juni Article 2. La présente CCT a pour but de modifier la
2014 betreffende de tegoemoetkoming in de CCT du 12 juin 2014 relative à l'intervention dans les
reiskosten (registratienummer: 123377/CO/124) te frais de déplacement (numéro d'enregistrement:
wijzigen. 123377/CO/124).
Hoofdstuk 2 - Wijzigende bepaling Chapitre 2 - Disposition modificative
```

### pc124-cao-2016-02-11-travel-baremas p-92c5224ff56643e9da7c8f5c (cited by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Artikel 3. Artikel 3, lid 2, van de voormelde cao van Article 3. L'article 3, alinéa 2, de la CGT précitée du
12 juni 2014 betreffende de tegoemoetkoming in de 12 juin 2014 relative à l'intervention dans les frais de
reiskosten, wordt vervangen door de volgende déplacement, est remplacé par la disposition
bepaling: suivante:
"Indien de berekeningswijze niet is vastgelegd op "Si le mode de calcul n'est pas fixé au niveau de l'en-
ondernemingsniveau of bij betwisting, wordt het treprise ou en cas de contestation, le nombre de kilo-
aantal te vergoeden kilometers bepaald: mètres à indemniser est alors déterminé:
- Tot 31 januari 2016 met toepassing van de - Jusqu'au 31 janvier 2016, à l'aide du calculateur
routeplanner Mappy beschikbaar op het internet d'itinéraires Mappy, disponible sur internet
(http://www.mappy.be); (http://www.mappy.be);
- Vanaf 1 februari 2016 met toepassing van de - A partir du 1er février 2016, à l'aide du calculateur
routeplanner Google Maps beschikbaar op het d'itinéraires Google Maps, disponible sur internet
internet (https://www.google.be/maps). Bij het (https://www.google.be/maps). Lors de l'usage de
gebruik van deze routeplanner moet rekening ce calculateur d'itinéraires, il y a lieu de tenir
gehouden worden met het reëel afgelegde compte du trajet réellement parcouru."
traject."
Tegemoetkoming reiskosten - CAO - 11/02/2016 - CCT -Intervention frais de déplacement - 1
Hoofdstuk 3 - Nieuwe barema's A en B Chapitre 3 - Nouveaux barèmes A et B
```

### pc124-cao-2016-02-11-travel-baremas p-9b9e9ab7b1f1726c8ca23618 (cited by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Artikel 4. Conform artikel 4, 4e lid van de voormelde Article 4. Conformément à l'article 4, alinéa 4 de la
cao van 12 juni 2014, worden de bedragen van de CCT précitée du 12 juin 2014, les montants du
terugbetaling van de reiskosten aangepast aan de remboursement des frais de déplacement sont
wijziging van de tarieven van de NMBS per 1 februari adaptés à la modification des tarifs de la SNCB au
2016. De barema's A en B geldig vanaf 1 februari 1er février 2016. Les barèmes A et B valables à partir
2016 zijn als bijlage bij deze cao gevoegd. du 1er février 2016 sont mis en annexe de la présente
CCT.
Hoofdstuk 4 - Geldigheidsduur Chapitre 4 - Durée de validité
```

### pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20 p-099803f8e87e1387671a964d (context by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
er
```

### pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20 p-07fb667b657e2a8c8f873841 (cited by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
Article 1 . Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bij-
du 11 février 2016, reprise en annexe, conclue au sein de la Commission lage overgenomen collectieve arbeidsovereenkomst van 11 februari 2016,
paritaire de la construction, modifiant la convention collective de gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van
travail du 12 juin 2014 relative à l’intervention dans les frais de de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de
déplacement. tegemoetkoming in de reiskosten.
30640 MONITEUR BELGE — 27.02.2017 − Ed. 2 — BELGISCH STAATSBLAD
```

### pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20 p-fffa21a26c4704f4e255424a (cited by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 20 janvier 2017. Gegeven te Brussel, 20 januari 2017.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 11 février 2016 Collectieve arbeidsovereenkomst van 11 februari 2016
Modification de la convention collective de travail du 12 juin 2014 rela- Wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 betref-
tive à l’intervention dans les frais de déplacement (Convention fende de tegemoetkoming in de reiskosten (Overeenkomst geregis-
enregistrée le 7 avril 2016 sous le numéro 132620/CO/124) treerd op 7 april 2016 onder het nummer 132620/CO/124)
CHAPITRE Ier. — Champ d’application HOOFDSTUK I. — Toepassingsgebied
er
```

### pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20 p-7c48a25a1e09b89e24e97084 (context by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
Article 1 . La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs des entreprises ressortissant à la Commission paritaire op de werkgevers van de ondernemingen die ressorteren onder het
de la construction et aux ouvriers qu’ils occupent. Paritair Comité voor het bouwbedrijf en op de arbeiders die zij
tewerkstellen.
On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters
vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden,
3 juillet 1978 relative aux contrats de travail. bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de
arbeidsovereenkomsten.
```

### pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20 p-ffa9e9e9a8fcf59d39dde69f (context by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
Art. 4. Conformément à l’article 4, alinéa 4 de la convention Art. 4. Conform artikel 4, 4de lid van de voormelde collectieve
collective de travail précitée du 12 juin 2014, les montants du arbeidsovereenkomst van 12 juni 2014, worden de bedragen van de
remboursement des frais de déplacement sont adaptés à la modification terugbetaling van de reiskosten aangepast aan de wijziging van de
des tarifs de la SNCB au 1er février 2016. Les barèmes A et B valables à tarieven van de NMBS per 1 februari 2016. De barema’s A en B geldig
partir du 1er février 2016 sont mis en annexe de la présente convention vanaf 1 februari 2016 zijn als bijlage bij deze collectieve arbeids-
collective de travail. overeenkomst gevoegd.
CHAPITRE IV. — Durée de validité HOOFDSTUK IV. — Geldigheidsduur
```

### pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20 p-352e75901ce936080c8738a4 (cited by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
Art. 5. La présente convention collective de travail entre en vigueur Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er février 2016. 1 februari 2016.
Sa durée de validité et ses modalités de dénonciation sont identiques Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de
à celles de la convention collective de travail précitée du 12 juin 2014 rela- voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref-
tive à l’intervention dans les frais de déplacement, qu’elle modifie. fende de tegemoetkoming in de reiskosten, die zij wijzigt.
Vu pour être annexé à l’arrêté royal du 20 janvier 2017. Gezien om te worden gevoegd bij het koninklijk besluit van
20 januari 2017.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
MONITEUR BELGE — 27.02.2017 − Ed. 2 — BELGISCH STAATSBLAD 30641
Bijlage aan de collectieve arbeidsovereenkomst van 11 februari 2016, gesloten in het Paritair Comité voor het
bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de tegemoetko-
ming in de reiskosten
Annexe à la convention collective de travail du 11 février 2016, conclue au sein de la Commission paritaire de la
construction, modifiant la convention collective de travail du 12 juin 2014 relative à l’intervention dans les frais de
déplacement
Barema A : Arbeiders die met de trein reizen (geldig vanaf 1 februari 2016)
Barème A : Ouvriers qui se déplacent par chemin de fer (valable à partir du 1er février 2016)
Bedrag per week Dagbedrag
Afstand in km
```

### pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20 p-e36143b882a0bbc66224ad4f (context by lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
Dagelijkse verplaatsing Mobiliteits-vergoeding
Déplacement quotidien Indemnité de mobilité
Distance en km
Montant hebdomadaire Montant journalier
1 10,05
2 10,05
3 10,05
4 10,95
5 11,85 0,4350
6 12,60 0,5220
7 13,35 0,6090
8 14,25 0,6960
9 15,00 0,7830
10 15,60 0,8700
11 16,50 0,9570
12 17,10 1,0440
13 18,00 1,1310
14 18,60 1,2180
15 19,50 1,3050
16 20,40 1,3920
```

### pc124-training-employment-cao-2021-12-16 p-f48cc3b9071087234b4a5cfb (context by lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b)

```text
§3. Voor de uren bedrijfsinterne opleiding heeft de § 3. L'ouvrier a droit à sa rémunération normale à
arbeider recht op de betaling, door de werkgever, charge de l'employeur pour les heures de
van zijn normale loon. formation interne en entreprise.
Organisatie opleidings/tewerkstellingsstelsels - CAO -16/12/2021 - CCT - Organisation régimes formation/emploi -17
```

### pc124-training-employment-cao-2021-12-16 p-97cf4ef9bf02cb59cfaae34f (cited by lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b)

```text
Artikel 48. Binnen de grenzen van de beschikbare Article 48. Dans les limites des disponibilités
middelen van Constructiv geniet de werkgever een budgétaires de Constructiv, l'employeur bénéficie
premie die jaarlijks 1000 euro per meester-mentor d'une prime d'un montant annuel de 1.000,00 € par
die een bedrijfsinterne opleiding op zich heeft un maître-mentor qui a assuré une formation
genomen. Deze premie wordt ten vroegste betaald interne en entreprise. Cette prime est payée, au
in de loop van de 13de maand volgend op het plus tôt dans le courant du 13ème mois qui suit la
afsluiten van de bij artikel 42 van deze conclusion de l'annexe visée à l'article 42 de cette
overeenkomst bedoelde bijlage. Deze premie is niet convention. Cette prime n'est pas cumulable avec
cumuleerbaar met de door artikel27 van de cao van la prime de 1.000,00 € visée par l'article 27 de la
16 december 2021 over duurzame cet du 16 décembre 2021 relative à l'insertion
beroepsintegratie, herintegratie en opleiding van durable, réinsertion et formation professionnelle
risicogroepen bepaalde premie van € 1.000,00. des groupes à risque.
Bij voortijdig vertrek van de arbeider wordt het En cas de départ anticipé de l'ouvrier, le montant
bedrag van de jaarlijkse premie berekend op basis de la prime annuelle est calculé en fonction du
van het aantal verstreken maanden van de nombre de mois écoulés de la période
mentorperiode overeengekomen in de bij artikel 42 d'accompagnement convenue dans l'annexe visée
van deze overeenkomst bedoelde bijlage. à l'article 42 de cette convention.
```

### pc124-training-employment-cao-2021-12-16 p-ef9f186acb43d7a2ccb549b3 (context by lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b)

```text
Artikel 49. § 1. Onverminderd de tussenkomsten Article 49. § 1er. Sans préjudice des interventions
bedoeld in de artikelen 30 en 31 van deze prévues aux articles 30 et 31 de cette convention,
overeenkomst, en binnen de grenzen van de dans les limites des disponibilités budgétaires,
beschikbare middelen, betaalt Constructiv aan de Constructiv paie à l'employeur un montant
werkgever een forfaitair bedrag van € 25 per forfaitaire de 25,00 € par heure de formation
effectief gevolgd opleidingsuur. Voor de effectivement suivie. Pour les heures de formation
opleidingsuren in de onderneming die in en entreprise qui peuvent bénéficier d'une
aanmerking kunnen komen voor een tussenkomst intervention des autorités régionales ou
van de gewestelijke of gemeenschapsoverheden communautaires, le système sectoriel de
wordt de sectorale regeling van "terugbetaling- "remboursement-subrogation" prévu par l'article
indeplaatsstelling" bepaald bij artikel 31, §2 in 31, § 2 de cette convention est mis en œuvre dans
werking gesteld in het kader van de toepassing van le cadre de l'application de ce chapitre 5.
dit hoofdstuk 5.
```

### pc124-training-employment-cao-2021-12-16 p-dbc951de9dbd883139962086 (context by lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b)

```text
§ 4. Het uitvoerend bureau van het regionale § 4. Le bureau exécutif de la plateforme régionale
platform van Constructiv Building on People is de Constructiv Building on People, composé, de
paritair samengesteld uit vertegenwoordigers van manière paritaire, de représentants des
de patronale en syndicale organisaties van de organisations patronales et syndicales du secteur
bouwsector. Het spant zich over het algemeen in de la construction s'efforce de manière générale:
om: • de promouvoir la formation dans les métiers
• bouwopleidingen te bevorderen; de la construction;
• de beroepsoriëntatie van met name de .. de stimuler l'orientation professionnelle,
jongeren naar de bouwsector te stimuleren; notamment des jeunes, vers les emplois dans
.. de bijzonderheden van de plaatselijke le secteur de la construction;
arbeidsmarkt te analyseren en er de lessen uit ti d'analyser les particularités du marché local
te trekken voor de volbrenging van de du travail et d'en tirer les enseignements pour
algemene promotieactie. l'accomplissement de l'action générale de
promotion.
Organisatie opleidings/tewerkstellingsstelsels - CAO -16/12/2021 - CCT - Organisation régimes formation/emploi - 26
Titel VI. Slotbepalingen Titre VI. Dispositions finales
```

### pc124-training-employment-cao-2021-12-16 p-24eb0f022bb574667f1d0703 (cited by lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b)

```text
Artikel 75. Deze collectieve arbeidsovereenkomst Article 75. Cette convention collective de travail
wordt gesloten voor bepaalde duur. Deze est conclue pour une durée déterminée. Cette
collectieve arbeidsovereenkomst treedt in werking convention collective de travail entre en vigueur le
op 1 september 2021 en eindigt op 31 december 1er septembre 2021 et prend fin le 31 décembre
2022. 2022.
Ze behoudt echter haar uitwerking tijdens de Elle maintient toutefois ses effets pendant la durée
looptijd van de overeenkomsten die tijdens de in de validité des conventions conclues en application
lid 1 vastgestelde geldigheidsperiode werden des dispositions du Titre II et du Chapitre 5 du
gesloten overeenkomstig de bepalingen van titel II Titre III pendant la période de validité déterminée à
en van hoofdstuk 5 van titellil. l'alinéa 1er.
Organisatie opleidings/tewerkstellingsstelsels - CAO -16/12/2021 - CCT - Organisation régimes formation/emploi - 27
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-d23c1f7b072a5a3b99b2cf34 (cited by lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b)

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
Inhoudstafel van 30 januari 2023
Numac : 2022205126
2022205126
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-eb3a2d1677a64b7bcf231253 (context by lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
7 OKTOBER 2022. - Koninklijk besluit waarbij algemeen verbindend worden verklaard : a) de collectieve arbeidsovereenkomst van 16 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de organisatie van opleidings- en tewerkstellingsstelsels; b) de collectieve arbeidsovereenkomst van 12 mei 2022, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 16 december 2021 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-b44c42ae752b8896aed383dc (cited by lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b)

```text
Artikel 1. Algemeen verbindend worden verklaard :
a) de als bijlage 1 overgenomen collectieve arbeidsovereenkomst van 16 december 2021, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de organisatie van opleidings- en tewerkstellingsstelsels;
b) de als bijlage 2 overgenomen collectieve arbeidsovereenkomst van 12 mei 2022, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 16 december 2021 betreffende de organisatie van opleidings- en tewerkstellingsstelsels.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-a17050e697340b125590ae0d (cited by lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 7 oktober 2022.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage 1
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 16 december 2021
Organisatie van opleidings- en tewerkstellingsstelsels (Overeenkomst geregistreerd op 8 maart 2022 onder het nummer 170940/CO/124)
TITEL I. - Algemene bepalingen
HOOFDSTUK I. - Toepassingsgebied, referenties en definities
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-eac2f8ce51a973bfacd70aed (context by lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b)

```text
Artikel 1. Deze overeenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" wordt verstaan : de arbeiders en arbeidsters.
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-8220d9e19788b00445e04ddd (context by lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b)

```text
Art. 26. Uiterlijk op het einde van de 6de maand, zal de werkgever een functionneringsgesprek met de jonge arbeider hebben op basis van een model dat door Constructiv werd opgesteld.
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-72f270dfdf7203208cea3a5e (cited by lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b)

```text
Art. 27. Voor zover de overeenkomst bedoeld bij artikel 12 van deze collectieve arbeidsovereenkomst, afgesloten wordt tussen 1 januari 2021 en 31 december 2022, geniet de werkgever van een premie van 1 000,00 EUR per jonge arbeider die de voorwaarden bepaald door artikel 13 van deze collectieve arbeidsovereenkomst vervult.
Deze premie wordt ten vroegste betaald in de loop van de 7de maand volgend op het afsluiten van de overeenkomst bedoeld bij artikel 12 van deze collectieve arbeidsovereenkomst, binnen de grenzen van de beschikbare middelen van Constructiv.
Het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv bepaalt de betalingsmodaliteiten van deze premie.
```

### pc124-risk-groups-binding-royal-decree-2022-05-01 p-a77e2baf103be1ce379f10a1 (context by lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b)

```text
Art. 28. Na een jaar tewerkstelling in de regeling van de bouwingroeibaan (BIB), kent Constructiv een premie van 700 EUR toe aan de jongere die een door de gemeenschappen en gewesten georganiseerde alternerende opleiding heeft gevolgd en met succes heeft voltooid, die door het in artikel 23 van de statuten van Constructiv bedoelde Beheerscomité is erkend en die daarna werd aangeworven door een onderneming bedoeld bij artikel 1 van deze overeenkomst in het kader van een bouwingroeibaanovereenkomst (BIB).
Het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv bepaalt, zo nodig, de aanvullende praktische modaliteiten voor de betaling van deze premie.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-e5b5894c2a8210eeca97848a (cited by lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b)

```text
Art. 49. § 1. Onverminderd de tussenkomsten bedoeld in de artikelen 30 en 31 van deze overeenkomst, en binnen de grenzen van de beschikbare middelen, betaalt Constructiv aan de werkgever een forfaitair bedrag van 25,00 EUR per effectief gevolgd opleidingsuur. Voor de opleidingsuren in de onderneming die in aanmerking kunnen komen voor een tussenkomst van de gewestelijke of gemeenschapsoverheden, wordt de sectorale regeling van "terugbetaling-indeplaatsstelling" bepaald bij artikel 31, § 2 in werking gesteld in het kader van de toepassing van dit hoofdstuk V.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-e89b9189068e49fdb1ba4650 (cited by lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b)

```text
§ 2. Werkgevers die nog betalingen verschuldigd zijn aan Constructiv, met inbegrip van het stelsel van de getrouwheids- en weerverletzegels, worden uitgesloten van de toepassing van deze sectorale regeling. Het in artikel 23 van de statuten van Constructiv bedoelde beheerscomité staat de betaling van de sectorale tussenkomst toe aan werkgevers die, nadat ze bedragen verschuldigd waren aan Constructiv, hun situatie geregulariseerd hebben.
HOOFDSTUK VI. - Gemeenschappelijke bepalingen
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-f111dbf440ba5d3cc695216c (context by lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b)

```text
Art. 50. Constructiv is belast met de organisatie van en de controle op de toepassing van de door deze titel georganiseerde opleidingsstelsels.
```

### pc124-training-cao-2021-binding-royal-decree-2022-10-07 p-a51bd7ac6dd42a008c852ece (context by lk-514f7002-db09-4d42-bf1f-9cc89d7bfd5b)

```text
Art. 48. Binnen de grenzen van de beschikbare middelen van Constructiv geniet de werkgever een premie die jaarlijks 1 000,00 EUR per meester-mentor die een bedrijfsinterne opleiding op zich heeft genomen. Deze premie wordt ten vroegste betaald in de loop van de 13de maand volgend op het afsluiten van de bij artikel 42 van deze overeenkomst bedoelde bijlage. Deze premie is niet cumuleerbaar met de door artikel 27 van de collectieve arbeidsovereenkomst van 16 december 2021 over duurzame beroepsintegratie, herintegratie en opleiding van risicogroepen bepaalde premie van 1 000,00 EUR.
Bij voortijdig vertrek van de arbeider wordt het bedrag van de jaarlijkse premie berekend op basis van het aantal verstreken maanden van de mentorperiode overeengekomen in de bij artikel 42 van deze overeenkomst bedoelde bijlage.
```

### pc124-cao-2023-06-26-travel p-f42b2432d458aa550b1caf99 (cited by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b)

```text
Neerlegging-Dépôt: 24/07/2023
Regis!. -Enregistr.: 21/08/2023
N": 181686/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 26 juni 2023 CCT du 26 juin 2023
Wijziging van de cao van 30 Modification de la CCT du 30
september 2019 betreffende de septembre 2019 relative à
tegemoetkoming in de reiskosten l'intervention dans les frais de
déplacement
Hoofdstuk 1 - Toepassingsgebied Chapitre 1er - Champ d'application
```

### pc124-cao-2023-06-26-travel p-c0c94abef20616faad8ff87c (context by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b)

```text
Artikel 1. Deze cao is van toepassing op de werk- Article 1er• La présente convention collective de
gevers van de ondernemingen die ressorteren travail s'applique aux employeurs des entreprises
onder het Paritair Comité voor het Bouwbedrijf en ressortissant à la Commission paritaire de la
op de arbeiders die zij tewerkstellen. Construction et aux ouvriers qu'ils occupent.
Onder "arbeiders" verstaat men, de arbeiders en On entend par "ouvriers", les ouvriers et les
arbeidsters tewerkgesteld krachtens een arbeids- ouvrières occupés en vertu d'un contrat de travail
overeenkomst voor werklieden, bedoeld in artikel d'ouvrier, visé à l'article 2 de la loi du 3 juillet 1978
2 van de wet van 3 juli 1978 betreffende de relative aux contrats de travail.
arbeidsovereenkomsten.
```

### pc124-cao-2023-06-26-travel p-67358ca5d03f89bd103065c0 (cited by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b)

```text
Artikel 2. Deze cao heeft tot doel de cao van 30 Article 2. La présente CCTa pour but de modifier la
september 2019 betreffende de tegemoetkoming CCT du 30 septembre 2019 relative à l'intervention
in de reiskosten (registratienummer: dans les frais de déplacement (numéro
156421/CO/124) te wijzigen. d'enregistrement: 156421/CO/124).
Hoofdstuk 2 - Wijzigende bepalingen Chapitre 2 - Dispositions modificatives
Artikel3. In artikelS, § 4 van de voormelde cao van Article 3. Dans l'article S, § 4 de la CCT précitée du
30 september 2019 betreffende de 30 septembre 2019 relative à l'intervention dans
tegemoetkoming in de reiskosten, wordt de tabel les frais de déplacement, le tableau reprenant les
met de basisbedragen van de montants de base de l'indemnité de mobilité pour
mobiliteitsvergoeding voor de arbeider die op l'ouvrier qui, à la demande de l'employeur, se rend
vraag van de werkgever met een bedrijfsvoertuig seul au chantier avec un véhicule de l'entreprise et
zich alleen verplaatst naar de werf en voor wie pour qui un transport collectif n'est pas possible,
geen collectiefvervoer mogelijk is, vervangen door est remplacé par le tableau suivant:
de volgende tabel:
Werkelijke totale Mobiliteitsvergoeding Distance totale Indemnité de mobilité
afgelegde afstand per km heen en terug réellement par- par km aller et retour
per dag courue par jour
a tot 59 km € 0,1000 a à 59 km € 0,1000
60 tot 77 km € 0,1060 60 à 77 km € 0,1060
78 tot 103 km € 0,1085 78 à 103 km € 0,1085
```

### pc124-cao-2023-06-26-travel p-8a6f3caa73d093cb06cb5991 (cited by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b)

```text
104 tot 129 km € 0,1110 104 à 129 km € 0,1110
130 tot 155 km € 0,1162 130 à 155 km € 0,1162
Mobiliteit - cao - 26/06/2023 - CCT - Mobilité - 1
156 tot 207 km € 0,1209 156 à 207 km € 0,1209
208 tot 259 km € 0,1236 208 à 259 km € 0,1236
260 km en meer € 0,1261 260 km et plus € 0,1261
```

### pc124-cao-2023-06-26-travel p-63d2a114ab4a458129ee08e7 (context by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b, lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

```text
Artikel 4. Artikel 6 van de voormelde cao van 30 Article 4. L'article 6 de la la CCT précitée du
september 2019 betreffende de tegemoetkoming 30 septembre 2019 relative à l'intervention dans
in de reiskosten, wordt vervangen door de les frais de déplacement, est remplacé par la
volgende bepaling: disposition suivante:
"Artikel 6. De arbeider die zich met de fiets "Article 6. Le travailleur qui se déplace à vélo reçoit
verplaatst, ontvangt een fietsvergoeding in plaats une indemnité de déplacement à bicyclette au lieu
van de terugbetaling van de reiskosten en de d'un remboursement des frais de déplacement et
mobiliteitsvergoeding bedoeld in de artikelen 4 en de l'indemnité de mobilité visés aux articles 4 et 5
5 van deze cao. Het bedrag van de fietsvergoeding de cette CCT. Le montant de l'indemnité de
per werkelijk afgemegde kilometer is gelijk aan het déplacement à bicyclette par kilomètre
bedrag per kilometer bepaald overeenkomstig effectivement parcouru est égale au montant par
```

### pc124-cao-2019-09-30-travel p-43f9ce0dcb244d3b48eab490 (context by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b)

```text
§ 2. Voor de arbeiders die zich met de trein § 2. Pour les ouvriers qui se déplacent en train, le
verplaatsen is het dagbedrag van de montant journalier de l'indemnité de mobilité est
mobiliteitsvergoeding gelijk aan € 0,0870 égal à € 0,0870 multiplié par le nombre de
vermenigvuldigd met het aantal kilometers vermeld kilomètres mentionné sur la carte-train ou sur le
op de treinkaart of op de website van de NMBS. site web de la SNCB.
```

### pc124-cao-2019-09-30-travel p-64e5cffe60d8112a01a355a9 (cited by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b)

```text
§ 3. Voor de arbeiders die zich op eigen kracht met § 3. Pour les ouvriers qui utilisent un autre moyen
een ander vervoermiddel dan de trein verplaatsen de transport que le train, le montant de base de
is het basisbedrag van de mobiliteitsvergoeding l'indemnité de mobilité varie en fonction de la
vastgesteld in functie van de werkelijke totale distance totale réellement parcourue par jour,
afstand die per dag wordt afgelegd, conformément au tableau ci-après. Le montant
overeenkomstig de hieronder vermelde tabel. Het journalier de l'indemnité de mobilité est obtenu en
per dag verschuldigde bedrag van de multipliant le montant de base par le nombre total
mobiliteitsvergoeding wordt bekomen door het de kilomètres réellement parcourus.
basis bed rag te vermenigvuldigen met het totaal
aantal werkelijk afgelegde kilometers.
Werkelijke totale Mobiliteitsvergoeding Distance totale Indemnité de mobilité
afgelegde afstand per km heen en terug réellement par- par km aller et retour
perdag courue par jour
o tot 59 km € 0,0619 o à 59 km € 0,0619
60 tot 77 km € 0,0676 60à 77 km € 0,0676
78 tot 103 km € 0,0700 78à103km € 0,0700
104 tot 129 km € 0,0724 104 à 129 km € 0,0724
130 tot 155 km € 0,0773 130 à 155 km € 0,0773
156 tot 207 km € 0,0818 156 à 207 km € 0,0818
208 tot 259 km € 0,0844 208 à 259 km € 0,0844
```

### pc124-cao-2019-09-30-travel p-614438400750d4ea88618e54 (context by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b)

```text
260 km en meer € 0,0868 260 km et plus € 0,0868
Tegemoetkoming in de reiskosten - CAO - 30/09/2019 - CCT -Intervention dans les frais de déplacement - 3
```

### pc124-cao-2023-06-26-travel p-e5851a9e49adc33f11df431f (cited by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b, lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

```text
artikel 6 van de cao nr. 164 betreffende de kilomètre fixé conformément à l'article 6 de la CCT
tegemoetkoming van de werkgever voor de n° 164, conclu par le Conseil national du Travaille
verplaatsingen per fiets van de werknemer tussen 24 janvier 2023, concernant l'intervention de
zijn woonplaats en zijn plaats van tewerkstelling, l'employeur pour les déplacements effectués à
gesloten op 24 januari 2023 in de Nationale vélo par le travailleur entre son domicile et son lieu
Arbeidsraad." de travail."
ArtikelS. Artikell0, le lid van de voormelde cao Article 5. L'article 10, alinéa 1 de la la CCT précitée
van 30 september 2019 betreffende de du 30 septembre 2019 relative à l'intervention
tegemoetkoming in de reiskosten, wordt dans les frais de déplacement, est remplacé par la
vervangen door de volgende bepaling: disposition suivante:
"De arbeider die op jaarbasis (januari-december) "L'ouvrier qui sur base annuelle (janvier-
een mobiliteitsvergoeding ontvangt voor in totaal décembre) reçoit une indemnité de mobilité pour
30.000 km of meer, heeft recht op een un total de 30.000 km ou plus, a droit à un « jour
"mobiliteitsdag", op te nemen in onderling mobilité », à prendre en accord avec l'employeur."
akkoord met de werkgever."
Hoofdstuk 3 - Geldigheidsduur Chapitre 3 - Durée de validité
```

### pc124-cao-2023-06-26-travel p-b0402e8414bda4cacbce3074 (cited by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b, lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

```text
Artikel 6. Deze cao treedt in werking op 1 Article 6. La présente CCT entre en vigueur le
september 2023. 1er septembre 2023.
Zij heeft dezelfde geldigheidsduur en Sa durée de validité et ses modalités de
opzegmodaliteiten als de voormelde cao van 30 dénonciation sont identiques à celles de la CCT
september 2019 betreffende de tegemoetkoming précitée du 30 septembre 2019 relative à
in de reiskosten die zij wijzigt. l'intervention dans les frais de déplacement qu'elle
modifie.
Mobiliteit - cao - 26/06/2023 - CCT - Mobilité - 2
```

### pc124-cao-2019-09-30-travel p-fc1636ff40310e1a9f2150de (context by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b)

```text
dat, na akkoord van de ondertekenende partijen des parties signataires de cette CCT, est déposé
van deze cao, wordt neergelegd op de griffie van au greffe de l'administration des relations
de administratie van de collectieve collectives de travail du Service Public Fédéral
arbeidsbetrekkingen van de Federale Emploi, Travail et Concertation sociale.
Overheidsdienst Werkgelegenheid, Arbeid en
SociaalOverleg.
Ingeval de arbeider voor zijn verplaatsing gebruik Dans le cas où l'ouvrier utilise plusieurs moyens de
maakt van meerdere vervoermiddelen (trein, transport (train, autobus, véhicule personnel, etc.)
autobus, persoonlijk vervoermiddel, enz.), moet de pour son déplacement, l'intervention doit être
tegemoetkoming afzonderlijk berekend worden calculée séparément pour le trajet pour lequel
voor het traject dat de arbeider per trein aflegt l'ouvrier utilise le train (barème A) et pour le trajet
(barema A) en voor het traject dat hij met andere pour lequel il utilise autres moyens de transport
vervoermiddelen aflegt (barema B), en worden de (barème B), et les montants ainsi obtenus sont
aldus bekomen bedragen opgeteld. ensuite additionnés.
```

### pc124-cao-2019-09-30-travel p-4819a2ab68bd4209906f1bc3 (cited by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b)

```text
Artikel 5. § 1. Voor zover de werkelijke totale Article 5. § 1er. Pour autant que la distance totale
afstand die per dag wordt afgelegd minstens 10 km réelle parcourue par jour est d'au moins 10 km,
bedraagt, is de mobiliteitsvergoeding verschuldigd l'indemnité de mobilité est due pour tous les
voor alle werkelijk afgelegde kilometers. kilomètres réellement parcourus.
```

### pc124-cao-2019-09-30-travel p-5745ea50a274910ddb0803a2 (context by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b, lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

```text
Article 12.
```

### pc124-cao-2019-09-30-travel p-3fd7ab4fee623bcf7bf369cd (cited by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b, lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

```text
Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre
december 2019 en wordt gesloten voor 2019 et est conclue pour une durée indéterminée,
onbepaalde duur, met dien verstande dat deze ten étant entendu qu'elle peut être modifiée à tout
allen tijde kan worden aangepast aan de moment pour tenir compte des dispositions
bepalingen van andere cao's gesloten in het d'autres CCT conclues au sein de la Commission
Paritair Comité voor het Bouwbedrijf. paritaire de la construction. .
Zij kan door één der partijen worden opgezegd met Elle peut être dénoncée par chaque partie
in achtneming van een opzeggingstermijn van zes signataire, moyennant un préavis de six mois. La
maanden. De opzegging wordt betekend bij dénonciation doit être signifiée par lettre
aangetekend schrijven, gericht aan de Voorzitter recommandée au Président de la Commission
van het Paritair Comité voor het Bouwbedrijf. paritaire.
```

### pc124-cao-2019-09-30-travel p-5324fda7d3e7536fdc511653 (context by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b, lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

```text
§2. Deze cao vervangt de cao van 12 juni 2014 §2. La présente convention collective de travail
betreffende de tegemoetkoming in de reiskosten remplace la CCT du 12 juin 2014 relative aux
(registratienummer 123377IC0/1240000) interventions dans les frais de déplacement
(numéro d'enregistrement: 123377ICOI 1240000).
```

### pc124-travel-cao-binding-2024-09-01 p-e48e5738f9a37663b00c4bf9 (context by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b, lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
1 SEPTEMBER 2024. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-travel-cao-binding-2024-09-01 p-e2546be1be955c0f2a6e3c91 (cited by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b, lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten.
```

### pc124-travel-cao-binding-2024-09-01 p-48f90d63dc4170dea69a6f19 (context by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b, lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 1 september 2024.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 26 juni 2023
Wijziging van de collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten (Overeenkomst geregistreerd op 21 augustus 2023 onder het nummer 181686/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-travel-cao-binding-2024-09-01 p-bf5a564835d225cf78d2f020 (cited by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b, lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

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
Inhoudstafel van 7 januari 2025
Numac : 2024007948
2024007948
```

### pc124-travel-cao-binding-2024-09-01 p-f10d37be0057b8e753a4cd24 (context by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten (registratienummer : 156421/CO/124) te wijzigen.
HOOFDSTUK II. - Wijzigende bepalingen
```

### pc124-travel-cao-binding-2024-09-01 p-6891b8ffff0f71a68f016629 (cited by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b)

```text
Art. 3. In artikel 5, § 4 van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt de tabel met de basisbedragen van de mobiliteitsvergoeding voor de arbeider die op vraag van de werkgever met een bedrijfsvoertuig zich alleen verplaatst naar de werf en voor wie geen collectief vervoer mogelijk is, vervangen door de volgende tabel :
Werkelijke totale afgelegde afstand per dag/
Distance totale réellement parcourue par jour Mobiliteitsvergoeding per km heen en terug/
Indemnité de mobilité par km aller et retour
0 tot/à 59 km 0,1000 EUR
60 tot/à 77 km 0,1060 EUR
78 tot/à 103 km 0,1085 EUR
104 tot/à 129 km 0,1110 EUR
130 tot/à 155 km 0,1162 EUR
156 tot/à 207 km 0,1209 EUR
208 tot/à 259 km 0,1236 EUR
260 km en meer/et plus 0,1261 EUR
```

### pc124-travel-cao-binding-2024-09-01 p-c9161992e2d90cd627b15edb (context by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b, lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

```text
Art. 4. Artikel 6 van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt vervangen door de volgende bepaling :
"Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van de terugbetaling van de reiskosten en de mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze collectieve arbeidsovereenkomst. Het bedrag van de fietsvergoeding per werkelijk afgelegde kilometer is gelijk aan het bedrag per kilometer bepaald overeenkomstig artikel 6 van de collectieve arbeidsovereenkomst nr. 164 betreffende de tegemoetkoming van de werkgever voor de verplaatsingen per fiets van de werknemer tussen zijn woonplaats en zijn plaats van tewerkstelling, gesloten op 24 januari 2023 in de Nationale Arbeidsraad.".
```

### pc124-travel-cao-binding-2024-09-01 p-764f2e088b03c8b93b717d9d (cited by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b, lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

```text
Art. 5. Artikel 10, 1ste lid van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt vervangen door de volgende bepaling :
"De arbeider die op jaarbasis (januari-december) een mobiliteitsvergoeding ontvangt voor in totaal 30 000 km of meer, heeft recht op een "mobiliteitsdag", op te nemen in onderling akkoord met de werkgever.".
HOOFDSTUK III. - Geldigheidsduur
```

### pc124-travel-cao-binding-2024-09-01 p-ec08af7588c73f51f927e13e (cited by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b, lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

```text
Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2023.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 1 september 2024.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-travel-cao-binding-2024-09-01 p-c35d901a488c4c48d9861cb4 (context by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b, lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2025-01-07&lg_txt=n&numac_search=2024007948 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 7 januari 2025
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

### collective-agreements-act-1968 p-7e368a41bca44b22b1a24544 (context by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b, lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

```text
Art. 25. Van een in een paritair orgaan gesloten overeenkomst wordt het onderwerp, de datum, de duur, de werkingssfeer en de plaats van neerlegging bekendgemaakt door een bericht in het Belgisch Staatsblad.
Wordt eveneens door een bericht in het Belgisch Staatsblad bekendgemaakt, de opzegging van een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding.
```

### collective-agreements-act-1968 p-a697d61c3b1144682431b98f (cited by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b, lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

```text
Art. 26. Van een in een paritair orgaan gesloten overeenkomst zijn de bedingen die verband houden met de individuele betrekkingen tussen werkgever en werknemer, bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde die behoren tot het ressort van het paritair orgaan en voor zover zijvallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald, tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen.
Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid.
(De in het paritair orgaan gesloten overeenkomst is niet vatbaar voor vernietiging door de Raad van State, afdeling administratie, als bedoeld in artikel 14, eerste lid, van de op 12 januari 1973 gecoördineerde wetten op de Raad van State.) <W 1991-07-20/31, art. 107, 004; Inwerkingtreding : 1991-08-11>
```

### collective-agreements-act-1968 p-37886b99f618efb80ac3e3f7 (context by lk-626f9514-9255-4ffa-bcc1-726b7479ea6b, lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

```text
Art. 27.[1 Bij overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37 blijven de daarin gesloten overeenkomsten bindend voor de werkgevers en werknemers die vóór die overgang eronder vielen, totdat het paritair comité of subcomité waaronder zij na die overgang ressorteren, de toepassing van de in zijn schoot geldende overeenkomsten op die werkgevers en werknemers heeft geregeld.
Voor de toepassing van het eerste lid wordt bedoeld met:
"overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37": de overgang naar een ander paritair comité of subcomité ingevolge de wijziging van de werkingssfeer van een paritair comité of subcomité of ingevolge de oprichting of de opheffing van een paritair comité of subcomité.
Het eerste lid is eveneens van toepassing op de werkgevers en de werknemers waarvan de overgang van een paritair comité of van een paritair subcomité naar een ander paritair comité of paritair subcomité heeft plaatsgevonden tussen 15 februari 2018 en 31 december 2022.]1
----------
(1)<W 2022-12-26/27, art. 4, 034; Inwerkingtreding : 01-01-2023>
AFDELING V. _ ALGEMEEN VERBINDEND VERKLARING.
```

### pc124-cao-2016-02-11-travel-baremas p-d75b395b1f6d6ae1e89a6564 (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Artikel 5. Deze cao treedt in werking op 1 februari Article 5. La présente CCT entre en vigueur le
2016. 1er février 2016.
Zij heeft dezelfde geldigheidsduur en Sa durée de validité et ses modalités de dénonciation
opzegmodaliteiten als de voormelde cao van 12 juni sont identiques à celles de la CCT précitée du
2014 betreffende de tegoemoetkoming in de 12 juin 2014 relative à l'intervention dans les frais de
reiskosten, die zij wijzigt. déplacement, qu'elle modifie.
Tegemoetkoming reiskosten - CAO - 11/02/2016 - CCT -:-Intervention frais de déplacement - 2
Barème A: Ouvriers qui se déplacent par chemin de fer
Barema A: Arbeiders die met de trein reizen
(valable à partir du / geldig vanaf 01.02.2016)
Distance Déplacement Indemnité Distance Déplacement Indemnité
en km quotidien de mobilité en km uotidien de mobilité
Montant Montant journalier Montant Montant journalier
hebdomadaire hebdomadaire
1 10,05 39 36,00 3,3930
2 10,05 40 37,80 3,4800
3 10,05 41 37,80 3,5670
4 10,95 42 37,80 3,6540
5 11,85 0,4350 43 39,60 3,7410
6 12,60 0,5220 44 39,60 3,8280
```

### pc124-travel-cao-binding-2015-04-10 p-14e191b543b3daaed826bb53 (cited by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Art. 6. Le travailleur qui se déplace à vélo reçoit une indemnité de Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een
déplacement à bicyclette au lieu d’un remboursement des frais de fietsvergoeding in plaats van de terugbetaling van de reiskosten en de
déplacement et de l’indemnité de mobilité visés aux articles 4 et 5 de la mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze
présente convention collective de travail. L’indemnité de déplacement collectieve arbeidsovereenkomst. De fietsvergoeding bedraagt 0,22 EUR
à bicyclette s’élève à 0,22 EUR par kilomètre effectivement parcouru. per werkelijk afgelegde kilometer.
```

### pc124-travel-cao-binding-2015-04-10 p-23058a67c2b04ad83fecbe2f (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Art. 7. L’intervention patronale est scindée pour sa comptabilisation Art. 7. De patronale tussenkomst wordt, voor wat betreft zijn
en deux parties. La première concerne le déplacement normal courant berekeningswijze, in twee delen gesplitst. Het eerste deel betreft de
entre le domicile et le siège social ou l’endroit de prise en charge. La normale verplaatsing tussen de woonplaats en de sociale zetel of de
deuxième concerne le déplacement excédentaire jusqu’au chantier. opstapplaats. Het tweede deel betreft de ex-sedentaire verplaatsing tot
aan de werf.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-c40548867028329640005dea (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
§ 6. De bestuurder die geen personeel vervoert en niet voldoet aan de voorwaarden bepaald in § 4, ontvangt de mobiliteitsvergoeding "passagier" zoals bepaald in § 3.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-cced9b5fcab7ed9996a0ea7d (cited by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van de terugbetaling van de reiskosten en de mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze collectieve arbeidsovereenkomst. De fietsvergoeding bedraagt 0,24 EUR per werkelijk afgelegde kilometer.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-395fa474b54ce7bd07c581f1 (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
Art. 7. De patronale tussenkomst wordt, voor wat betreft zijn berekeningswijze, in twee delen gesplitst. Het eerste deel betreft de normale verplaatsing tussen de woonplaats en de sociale zetel of de opstapplaats. Het tweede deel betreft de ex-sedentaire verplaatsing tot aan de werf.
```

### programme-act-2022-12-26 p-5b3e6ec1dcce75a07c447afe (context by lk-9c66213c-40cf-4b7d-a71d-a82ec0939f61, lk-bf9ea381-4e35-4068-b5ff-8f87c17ef1ef, lk-d140d99d-3fec-496c-8de5-c319a92e287b)

```text
Art. 38.Elke natuurlijke persoon bedoeld in artikel 23, 1�, die zich aanbiedt op een arbeidsplaats, is ertoe gehouden het begin en het einde van zijn activiteiten op de arbeidsplaats evenals zijn rustpauzes te registreren op het ogenblik dat deze activiteiten beginnen en dat ze eindigen.
[1 Elke natuurlijke persoon, bedoeld in artikel 23, 2� en 3�, die zich aanbiedt op een arbeidsplaats, is ertoe gehouden zijn aankomst op en vertrek van de arbeidsplaats te registreren op het ogenblik waarop hij aankomt op de arbeidsplaats en op het ogenblik waarop hij vertrekt van de arbeidsplaats]1.
----------
(1)<W 2026-03-16/16, art. 60, 009; Inwerkingtreding : 11-04-2026>
Onderafdeling 11. - Verplichtingen ten hoofde van de gebruiker
```

### programme-act-2022-12-26 p-43d4c4a22fcd32381611ec58 (cited by lk-9c66213c-40cf-4b7d-a71d-a82ec0939f61, lk-db569018-5d31-4d40-a247-49a71adc4ff6)

```text
Art. 39. De verplichtingen in verband met de aanwezigheidsregistratie, die met toepassing van dit hoofdstuk berusten bij de werkgever zijn, overeenkomstig artikel 19 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, ten laste van de gebruiker.
Afdeling 5. - Sancties
Onderafdeling 1. - Toezicht
```

### programme-act-2022-12-26 p-62be14c5f6fd6727c6ce4bb3 (cited by lk-9c66213c-40cf-4b7d-a71d-a82ec0939f61, lk-db569018-5d31-4d40-a247-49a71adc4ff6)

```text
Art. 40. De inbreuken op de bepalingen van dit hoofdstuk en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de in de artikelen 23 tot 39 van het Sociaal Strafwetboek bedoelde bevoegdheden wanneer zij, ambtshalve of op verzoek, optreden in het kader van hun opdracht tot informatie, bemiddeling en toezicht inzake de naleving van de bepalingen van dit hoofdstuk en van de uitvoeringsbesluiten ervan.
Onderafdeling 2. - Wijzigingen van het Sociaal Strafwetboek
```

### temporary-work-act-1987 p-ec9736e0e062a0560d9ca04b (context by lk-9c66213c-40cf-4b7d-a71d-a82ec0939f61)

```text
Art. 18.[1 Wanneer de uitzendkracht vanuit een ander land ter beschikking wordt gesteld aan een gebruiker gevestigd in Belgi�, informeert de gebruiker het uitzendkantoor, via geschrift op papier of op elektronische wijze, van de arbeids-, en tewerkstellingsvoorwaarden die van toepassing zijn in zijn onderneming en die betrekking hebben op de arbeidstijd, overwerk, pauze, rusttijden, nachtarbeid, vakantie, feestdagen, loon, bescherming van zwangere vrouwen en moeders tijdens de lactatie, bescherming van kinderen en jongeren, gelijke behandeling van mannen en vrouwen en alle maatregelen ter bestrijding van discriminatie op grond van geslacht, ras of etnische afstamming, godsdienst of overtuiging, handicap, leeftijd of seksuele geaardheid.]1
----------
(1)<W 2020-06-12/05, art. 13, 030; Inwerkingtreding : 30-07-2020>
Afdeling 3. - Verplichtingen van de gebruiker.
```

### temporary-work-act-1987 p-fc06f506f0299ed63b7d6473 (cited by lk-9c66213c-40cf-4b7d-a71d-a82ec0939f61)

```text
Art. 19.Gedurende de periode waarin de uitzendkracht bij de gebruiker werkt staat deze in voor de toepassing van de bepalingen van de wetgeving inzake de reglementering en de bescherming van de arbeid welke gelden op de plaats van het werk.
[1 Voor de toepassing van het eerste lid, worden de bepalingen die betrekking hebben op de bestrijding van discriminatie, de gelijke behandeling van mannen en vrouwen, de arbeidsduur, de feestdagen, de zondagsrust, de vrouwenarbeid, de moederschapsbescherming, de bescherming van zogende moeders, de arbeid van jeugdige personen, de nachtarbeid, de arbeidsreglementen, de bepalingen inzake het toezicht op de prestaties van de deeltijdse werknemers zoals bepaald in de artikelen 157 tot 169 van de programmawet van 22 december 1989, [2 de bepalingen inzake het toezicht op de prestaties van de flexi-jobwerknemers zoals bepaald in artikel 24 van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, de bepalingen inzake het bijhouden van een register voor werktijdregeling in de ondernemingen die onder het Paritair Comit� voor het hotelbedrijf ressorteren, de bepalingen inzake het bijhouden van de overeenkomst voor een tewerkstelling van student die men tewerkstelt op de plaats waar de student is tewerkgesteld en inzake het treffen van de nodige maatregelen opdat de overeenkomst voor tewerkstelling van deze student te allen tijde ter beschikking van de met het toezicht belaste ambtenaren en beambten wordt gehouden]2 de gezondheid en de veiligheid van de werknemers, alsmede de salubriteit van het werk en van de werkplaatsen, beschouwd als bepalingen die gelden op de plaats van het werk.]1
De Koning kan, na advies van het Paritair Comit� voor de uitzendarbeid en voor wat de bepalingen betreft inzake de gezondheid en de veiligheid van de werknemers, evenals inzake de salubriteit van het werk en van de werkplaatsen na advies van de Hoge Raad voor veiligheid, gezondheid en verfraaiing van de werkplaatsen :
1� de in het tweede lid vermelde opsomming wijzigen of aanvullen;
2� bepalen welke de verplichtingen van genoemde wetgevingen zijn die respectievelijk op de gebruiker en op het uitzendbureau rusten.
----------
(1)<W 2012-07-09/04, art. 4, 016; Inwerkingtreding : 05-08-2012>
(2)<W 2024-05-15/19, art. 133, 033; Inwerkingtreding : 01-07-2024>
```

### temporary-work-act-1987 p-e58adcbb4e3ad1f76b2dec2d (context by lk-9c66213c-40cf-4b7d-a71d-a82ec0939f61)

```text
Art. 20.De gebruiker en de uitzendkracht worden beschouwd als verbonden door een arbeidsovereenkomst voor onbepaalde tijd wanneer :
1� de gebruiker doorgaat met de tewerkstelling van een uitzendkracht terwijl het uitzendbureau hem kennis heeft gegeven van zijn beslissing die werknemer terug te trekken;
2� de gebruiker een uitzendkracht tewerkstelt in strijd met de bepalingen van de artikelen 21 en 23.
[1 3� de gebruiker foutieve informatie doorgeeft aan het uitzendbureau omtrent het aantal verschillende uitzendkrachten dat met toepassing van artikel 1, � 1bis te zijner beschikking werd gesteld voor de invulling van eenzelfde vacante betrekking, waardoor het maximaal aantal verschillende uitzendkrachten wordt overschreden dat krachtens artikel 1, � 5bis mag worden ter beschikking gesteld voor deze vacante betrekking.]1
----------
(1)<W 2013-06-26/04, art. 5, 018; Inwerkingtreding : 01-09-2013>
```

### programme-act-2022-12-26 p-ecb70b6f1b047791a186efbb (context by lk-9c66213c-40cf-4b7d-a71d-a82ec0939f61, lk-bf9ea381-4e35-4068-b5ff-8f87c17ef1ef, lk-d140d99d-3fec-496c-8de5-c319a92e287b, lk-db569018-5d31-4d40-a247-49a71adc4ff6)

```text
Art. 47. Afdeling 4 van Hoofdstuk V van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk is niet van toepassing op de natuurlijke personen en activiteiten, bedoeld in artikel 23.
```

### programme-act-2022-12-26 p-9e2f13afb8ba9725839187ef (cited by lk-9c66213c-40cf-4b7d-a71d-a82ec0939f61, lk-bf9ea381-4e35-4068-b5ff-8f87c17ef1ef, lk-d140d99d-3fec-496c-8de5-c319a92e287b, lk-db569018-5d31-4d40-a247-49a71adc4ff6)

```text
Art. 48. Dit hoofdstuk treedt in werking op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024.
HOOFDSTUK 2. - Wijzigingen van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
Afdeling 1. - Aangifte van activiteiten in de Sector van onderhoud
```

### programme-act-2022-12-26 p-27cb870173d7974c2e43d2a2 (context by lk-9c66213c-40cf-4b7d-a71d-a82ec0939f61, lk-bf9ea381-4e35-4068-b5ff-8f87c17ef1ef, lk-d140d99d-3fec-496c-8de5-c319a92e287b, lk-db569018-5d31-4d40-a247-49a71adc4ff6)

```text
Art. 49.In artikel 30bis, � 9, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, vervangen door de wet van 8 december 2013 en gewijzigd door de wet van 20 juli 2015, worden de volgende wijzigingen aangebracht:
1� [1 het eerste lid wordt aangevuld als volgt:
"De mogelijke beperking van toepassing van � 7, geldt niet voor activiteiten van reiniging en/of onderhoud, zoals gedefinieerd in artikel 22, eerste lid, 2�, van de programmawet van 26 december 2022.";]1
2� [1 het tweede lid wordt aangevuld als volgt:
"De mogelijke beperking van toepassing van � 7, geldt niet voor activiteiten van reiniging en/of onderhoud, zoals gedefinieerd in artikel 22, eerste lid, 2�, van de programmawet van 26 december 2022.".]1
----------
(1)<W 2023-11-05/04, art. 18, 005; Inwerkingtreding : 03-12-2023>
Afdeling 2. - Gelegenheidswerk in de begrafenissector
```

### temporary-work-act-1987 p-83b6f4c0b6525891177bdedb (context by lk-9c66213c-40cf-4b7d-a71d-a82ec0939f61)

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
Dossiernummer : 1987072431
Naar boven
Naar boven
```

### temporary-work-act-1987 p-39a3c8128c903413f00bfe78 (cited by lk-9c66213c-40cf-4b7d-a71d-a82ec0939f61)

```text
Titel
1987012597
24 JULI 1987. - Wet betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers. (NOTA : Raadpleging van vroegere versies vanaf 30-12-1989 en tekstbijwerking tot 01-06-2026)
Bron: Tewerkstelling en Arbeid - Sociale Voorzorg
Publicatie: 20 augustus 1987
Nummer: 1987012597
bladzijde: 12405
Dossiernummer: 1987-07-24/31
Inwerkingtreding : 30 augustus 1987
Deze tekst wijzigt de volgende tekst:
1971063001
34 gearchiveerde versies
51 uitvoeringbesluiten
```

### temporary-work-act-1987 p-e68014e152d7be0b110948e8 (context by lk-9c66213c-40cf-4b7d-a71d-a82ec0939f61)

```text
Inhoudstafel
HOOFDSTUK I. - Reglementering van de tijdelijke arbeid en van de arbeidsovereenkomst voor uitvoering van tijdelijke arbeid.
Afdeling 1. - De tijdelijke arbeid.
```

### programme-act-2022-12-26 p-a7d96bbf0b5867d464604d0e (context by lk-9c66213c-40cf-4b7d-a71d-a82ec0939f61, lk-bf9ea381-4e35-4068-b5ff-8f87c17ef1ef, lk-d140d99d-3fec-496c-8de5-c319a92e287b, lk-db569018-5d31-4d40-a247-49a71adc4ff6)

```text
Art. 21. Dit hoofdstuk treedt in werking de dag waarop deze wet in het Belgisch Staatsblad wordt bekendgemaakt.
TITEL 4. - Werk
HOOFDSTUK 1. - Aanwezigheidsregistratie voor onderhouds- en/of reinigingsactiviteiten
Afdeling 1. - Definities
```

### programme-act-2022-12-26 p-c5fc14d2c5c093cce4712085 (cited by lk-9c66213c-40cf-4b7d-a71d-a82ec0939f61, lk-bf9ea381-4e35-4068-b5ff-8f87c17ef1ef, lk-d140d99d-3fec-496c-8de5-c319a92e287b, lk-db569018-5d31-4d40-a247-49a71adc4ff6)

```text
Art. 22.Voor de toepassing van dit hoofdstuk, wordt verstaan onder:
1� "natuurlijke persoon": elke natuurlijke persoon bedoeld in artikel 23 van dit hoofdstuk;
2� [1 "activiteit van reiniging en/of onderhoud": elke activiteit van reiniging en/of onderhoud in de zin van artikel 1, � 1, vijfde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comit�s en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat is in de zin van artikel 19, � 2, 2�, derde lid, van het Wetboek van de belasting over de toegevoegde waarde, die onderworpen is aan een verklaring met toepassing van artikel 30bis, � 7, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, en dit ongeacht het paritair comit� waartoe de onderneming die deze activiteit uitvoert, behoort;]1
3� "arbeidsplaats": elk onroerend goed waar onderhouds- en/of reinigingsactiviteiten worden verricht;
4� "registratiesysteem": elektronisch aanwezigheids- registratiesysteem;
5� "aannemer":
- eenieder die zich ertoe verbindt om tegen een prijs voor een opdrachtgever onderhouds- en/of reinigingsactiviteiten uit te voeren of te laten uitvoeren;
- de aannemer, bedoeld in artikel 30bis, � 7, vijfde lid, a) en b), van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
6� "onderaannemer": eenieder die zich ertoe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welke fase ook, tegen een prijs de aan de aannemer toevertrouwde onderhouds- en/of reinigingsactiviteit of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen.
----------
(1)<W 2023-11-05/04, art. 17, 005; Inwerkingtreding : 03-12-2023>
Afdeling 2. - Toepassingsgebied
```

### programme-act-2022-12-26 p-b4dba33c250c01ca9294a416 (cited by lk-9c66213c-40cf-4b7d-a71d-a82ec0939f61, lk-bf9ea381-4e35-4068-b5ff-8f87c17ef1ef, lk-d140d99d-3fec-496c-8de5-c319a92e287b, lk-db569018-5d31-4d40-a247-49a71adc4ff6)

```text
Art. 23. Dit hoofdstuk is van toepassing op:
1� de werknemers die opdrachten uitvoeren voor de in 2� bedoelde werkgevers;
Voor de toepassing van dit hoofdstuk worden gelijkgesteld met de werknemers:
a) de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon, behoudens de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1� bis, van het Wetboek van de inkomstenbelastingen 1992;
b) de gedetacheerde werknemers en de gedetacheerde zelfstandigen, bedoeld in artikel 137 en volgende van de programmawet van 27 december 2006;
c) de personen die een beroepsopleiding volgen waarvan het studieprogramma voorziet in een vorm van arbeid die al dan niet in de opleidingsinstelling wordt verricht;
d) de personen verbonden door een leerovereenkomst;
e) de stagiairs;
f) de leerlingen en studenten die een studierichting volgen waarvan het opleidingsprogramma voorziet in een vorm van arbeid die in de onderwijsinstelling wordt verricht;
g) de zelfstandigen en hun helpers bedoeld in het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen;
2� de werkgevers en de daarmee gelijkgestelde personen die in de hoedanigheid van aannemer of onderaannemer onderhouds- en/of reinigingsactiviteiten verrichten;
3� de aannemers en onderaannemers.
Dit hoofdstuk is van toepassing op de arbeidsplaatsen waar onderhouds- en/of reinigingsactiviteit worden verricht.
Afdeling 3. - Elektronisch aanwezigheidsregistratiesysteem
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-c08c2d5735bed063f12ca113 (cited by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
Art. 37. 1° Gedurende een periode die verstrijkt op 31 december 2012, ontzeggen de ondertekenende partijen zich iedere actie buiten het paritair comité teneinde de overeengekomen bepalingen te wijzigen. Zij gaan de verbintenis aan alles in het werk te stellen om te zorgen voor de veralgemening en de strikte naleving ervan.
Tenslotte gaan de partijen de verbintenis aan geen bijzondere regelingen te treffen buiten het paritair comité die een streek of één der beroepen aanbelangen uit de bouwnijverheid welke afhangen van het Paritair Comité voor het bouwbedrijf.
2° Tijdens de duur van de periode waarvan sprake in 1°, zijn de partijen nochtans gemachtigd in het paritair comité een kwestie voor te leggen waarvan het onderzoek wenselijk wordt geoordeeld, zelfs indien het een wijziging betreft aan één der clausules van de van kracht zijnde collectieve arbeidsovereenkomst of een nieuwe bepaling.
Na uitspraak van het paritair comité zullen de partijen zich neerleggen bij de beslissing en de aangegane verbintenis niet trachten te wijzigen door middel van stappen en acties gevoerd buiten het paritair comité.
3° Ten vroegste zes maanden vóór de datum waarop de onder 1° bedoelde periode verstrijkt moeten de partijen hun voorstellen tot gedeeltelijke of totale herziening indienen door een omstandige mededeling, gericht aan de voorzitter van het paritair comité.
4° De partijen zijn het eens over het principe dat de voorstellen waarvan sprake in 30 moeten ingediend en onderzocht worden op geordende wijze.
Gezien om te worden gevoegd bij het koninklijk besluit van 20 september 2012.
De Minister van Werk,
Mevr. M. DE CONINCK
Bijlage 1 aan de collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden
Barema A. Arbeiders die met de trein reizen
(geldig vanaf 1 februari 2011)
Afstand in km Dagelijkse verplaatsing Mobiliteits- vergoeding
Treinkaart per week Dagbedrag
Distance en km Déplacement quotidien Indemnité de mobilité
Carte train hebdomadaire Montant journalier
1 5,50
2 6,10
3 6,70
4 7,30
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-e62ec8f3e163a3bc368ec3d0 (context by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
5 11,20 0,4090
6 11,90 0,4908
7 12,60 0,5726
8 13,30 0,6544
9 14,10 0,7362
10 14,80 0,8180
11 15,50 0,8998
12 16,20 0,9816
13 16,90 1,0634
14 17,60 1,1452
15 18,30 1,2270
16 19,10 1,3088
17 19,80 1,3906
18 20,50 1,4724
19 21,20 1,5542
20 21,90 1,6360
21 22,60 1,7178
22 23,40 1,7996
23 24,10 1,8814
24 24,80 1,9632
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-850a641e092b883b9cfee188 (context by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
322 102,00 21,8960 39,8314
323 102,00 21,9640 39,9551
324 102,00 22,0320 40,0788
325 102,00 22,1000 40,2025
326 102,00 22,1680 40,3262
327 102,00 22,2360 40,4499
328 102,00 22,3040 40,5736
329 102,00 22,3720 40,6973
330 102,00 22,4400 40,8210
331 102,00 22,5080 40,9447
332 102,00 22,5760 41,0684
333 102,00 22,6440 41,1921
334 102,00 22,7120 41,3158
335 102,00 22,7800 41,4395
336 102,00 22,8480 41,5632
337 102,00 22,9160 41,6869
338 102,00 22,9840 41,8106
339 102,00 23,0520 41,9343
340 102,00 23,1200 42,0580
341 102,00 23,1880 42,1817
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-6eb79df602c7bac53e83d817 (cited by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
342 102,00 23,2560 42,3054
343 102,00 23,3240 42,4291
344 102,00 23,3920 42,5528
345 102,00 23,4600 42,6765
346 102,00 23,5280 42,8002
347 102,00 23,5960 42,9239
348 102,00 23,6640 43,0476
349 102,00 23,7320 43,1713
350 102,00 23,8000 43,2950
* De werkelijke totale afstand per dag is het totaal aantal km dat de arbeider werkelijk per dag aflegt, dus heen en terug opgeteld (10 km is bijv. gelijk aan 5 km heen en 5 km terug).
Gezien om te worden gevoegd bij het koninklijk besluit van 20 september 2012.
De Minister van Werk,
Mevr. M. DE CONINCK
Bijlage 3 aan de collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden
Barema A. Arbeiders die met de trein reizen
(geldig vanaf 1 februari 2012)
Afstand in km Dagelijkse verplaatsing Mobiliteitsvergoeding
Treinkaart per week Dagbedrag
Distance en km Déplacement quotidien Indemnité de mobilité
Carte train hebdomadaire Montant journalier
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-9ded36e78378a8a556dcf46b (context by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
1 5,50
2 6,10
3 6,70
4 7,30
5 11,20 0,4350
6 11,90 0,5220
7 12,60 0,6090
8 13,30 0,6960
9 14,10 0,7830
10 14,80 0,8700
11 15,50 0,9570
12 16,20 1,0440
13 16,90 1,1310
14 17,60 1,2180
15 18,30 1,3050
16 19,10 1,3920
17 19,80 1,4790
18 20,50 1,5660
19 21,20 1,6530
20 21,90 1,7400
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-c4482b64f0342c888313801f (context by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
121 71,00 10,5270
122 71,00 10,6140
123 71,00 10,7010
124 71,00 10,7880
125 71,00 10,8750
126 73,00 10,9620
127 73,00 11,0490
128 73,00 11,1360
129 73,00 11,2230
130 73,00 11,3100
131 75,00 11,3970
132 75,00 11,4840
133 75,00 11,5710
134 75,00 11,6580
135 75,00 11,7450
136 77,00 11,8320
137 77,00 11,9190
138 77,00 12,0060
139 77,00 12,0930
140 77,00 12,1800
```

### pc124-travel-cao-binding-2015-04-10 p-c25e6a35afa155fe950f00f5 (context by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
4 10,90 42 37,00 3,6540
5 11,70 0,4350 43 39,00 3,7410
6 12,50 0,5220 44 39,00 3,8280
7 13,20 0,6090 45 39,00 3,9150
8 14,00 0,6960 46 41,00 4,0020
9 14,70 0,7830 47 41,00 4,0890
10 15,50 0,8700 48 41,00 4,1760
11 16,20 0,9570 49 43,00 4,2630
12 17,00 1,0440 50 43,00 4,3500
13 17,70 1,1310 51 43,00 4,4370
14 18,50 1,2180 52 44,00 4,5240
15 19,20 1,3050 53 44,00 4,6110
16 20,00 1,3920 54 44,00 4,6980
17 20,70 1,4790 55 45,50 4,7850
18 21,50 1,5660 56 45,50 4,8720
19 22,20 1,6530 57 45,50 4,9590
20 23,00 1,7400 58 46,50 5,0460
21 23,70 1,8270 59 46,50 5,1330
22 24,50 1,9140 60 46,50 5,2200
23 25,00 2,0010 61 48,50 5,3070
```

### pc124-cao-2016-02-11-travel-baremas p-485696c976d3466102fc50ab (context by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
7 13,35 0,6090 45 39,60 3,9150
8 14,25 0,6960 46 41,40 4,0020
9 15,00 0,7830 47 41,40 4,0890
10 15,60 0,8700 48 41,40 4,1760
11 16,50 0,9570 49 43,50 4,2630
12 17,10 1,0440 50 43,50 4,3500
13 18,00 1,1310 51 43,50 4,4370
14 18,60 1,2180 52 44,70 4,5240
15 19,50 1,3050 53 44,70 4,6110
16 20,40 1,3920 54 44,70 4,6980
17 21,00 1,4790 55 45,90 4,7850
18 21,90 1,5660 56 . 45,90 4,8720
19 22,50 1,6530 57 45,90 4,9590
20 23,40 1,7400 58 47,40 5,0460
21 24,00 1,8270 59 47,40 5,1330
22 24,90 1,9140 60 47,40 5,2200
23 25,50 2,0010 61 49,20 5,3070
24 26,40 2,0880 62 49,20 5,3940
25 27,00 2,1750 63 49,20 5,4810
26 27,90 2,2620 64 49,20 5,5680
```

### pc124-cao-2016-02-11-travel-baremas p-be0b0d189a43f90eb4d943e2 (cited by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
27 28,50 2,3490 65 49,20 5,6550
28 29,40 2,4360 66 51,30 5,7420
29 30,30 2,5230 67 51,30 5,8290
30 30,90 2,6100 68 51,30 5,9160
31 32,10 2,6970 69 51,30 6,0030
32 32,10 2,7840 70 51,30 6,0900
33 32,10 2,8710 71 53,70 6,1770
34 33,90 2,9580 72 53,70 6,2640
35 33,90 3,0450 73 53,70 6,3510
36 33,90 3,1320 74 53,70 6,4380
37 36,00 3,2190 75 53,70 6,5250
38 36,00 3,3060 . 76 55,80 6,6120
Afstand Bedrag Dagbedrag Afstand Bedrag Dagbedrag
in km per week in km erweek
Dagelijkse Mobiliteits- Dagelijkse Mobiliteits-
verolaatsinq vergoeding verplaatsin
Tegemoetkoming reiskosten - CAO - 11/02/2016 - CCT -Intervention frais de déplacement - 3
Barème A: Ouvriers qui se déplacent par chemin de fer
Barema A: Arbeiders die met de trein reizen
(valable à partir du / geldig vanaf 01.02.2016)
```

### pc124-cao-2016-02-11-travel-baremas p-d83b6988f87a543f8cd39f1b (context by lk-aeab4141-11d3-4367-9a17-29192da1327c)

```text
Distance Déplacement Indemnité Distance Déplacement Indemnité
en km quotidien de mobilité en km quotidien de mobilité
Montant Montant journalier Montant Montant journalier
hebdomadaire hebdomadaire
77 55,80 6,6990 114 71,40 9,9180
78 55,80 6,7860 115 71,40 10,0050
79 55,80 6,8730 116 73,50 10,0920
80 55,80 6,9600 117 73,50 10,1790
81 57,90 7,0470 118 73,50 10,2660
82 57,90 7,1340 119 73,50 10,3530
83 57,90 7,2210 120 73,50 10,4400
84 57,90 7,3080 121 75,60 10,5270
85 57,90 7,3950 122 75,60 10,6140
86 60,30 7,4820 123 75,60 10,7010
87 60,30 7,5690 124 75,60 10,7880
88 60,30 7,6560 125 75,60 10,8750
89 60,30 7,7430 126 78,00 10,9620
90 60,30 7,8300 127 78,00 11,0490
91 62,40 7,9170 128 78,00 11,1360
92 62,40 8,0040 129 78,00 11,2230
```

### pc124-cao-2023-06-26-training-employment p-177ed527e5742e84cee5e772 (cited by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Artikel 25. De arbeiders die geen 5 jaar anciënniteit Article 25. Les ouvriers qui n'ont pas 5 ans
in de sector hebben, kunnen een d'ancienneté dans le secteur peuvent bénéficier
veiligheidsopleiding van minimaal 16 uur volgen. d'une formation en matière de sécurité d'une durée
Deze opleiding wordt verdeeld in 8 uur theoretische minimale de 16 heures. Cette formation se répartit
veiligheidsopleiding en 8 uur veiligheidsopleiding en 8 heures de formation théorique à la sécurité et
die specifiek gericht is op het beroep dat de en 8 heures de formation à la sécurité spécifique
arbeider in de onderneming uitoefent. au métier que l'ouvrier exerce dans l'entreprise
Een specifieke collectieve arbeidsovereenkomst Les modalités d'application et de dispense
regelt de toepassing en de eventuele vrijstelling van éventuelle font l'objet d'une convention collective
de regels. de travail spécifique.
```

### pc124-cao-2023-06-26-training-employment p-25e088715bef206eaaddba10 (cited by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Artikel 26. De sectorintreders zonder Article 26. Les ouvriers entrant dans le secteur
bouwopleiding dienen een veiligheidsopleiding te sans formation en construction doivent pouvoir
kunnen volgen. De inhoud ervan dient aangepast te suivre une formation sécurité. Le contenu de celle-
zijn aan de aard van de functie en van het bedrijf en ci doit être adapté à la nature de la fonction et de
voorziet in een gefaseerde invulling. Deze l'entreprise et prévoir la posslbillté d'être complété
opleidingen worden ontwikkeld door Constructiv. de manière échelonnée. Ces formations sont
développées par Constructiv.
Afdeling 3. Specifieke bepalingen voor digitale Section 3. Dispositions spécifiques aux
opleidingen formations digitales
Artikel27. Onder digitale opleiding in de zin van Article 27. Par formation digitale au sens de cette
deze collectieve arbeidsovereenkomst wordt convention collective de travail, on entend tout ou
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 10
verstaan de gehele of gedeeltelijke opleiding in partie d'une formation en lien avec l'exercice de la
verband met de uitoefening van het beroep of op profession ou en matière de sécurité destinée aux
het gebied van de veiligheid die bestemd is voor de ouvriers des entreprises visées à l'article 1er de
arbeiders van de in artikelivan deze cette convention, qui repose sur l'utilisation d'outils
overeenkomst bedoelde ondernemingen, die digitaux et qui permet aux apprenants de se former
gebaseerd is op het gebruik van digitale autrement, tant en présentiel qu'en distanciel.
hulpmiddelen en die de lerenden in staat stelt om
op een andere manier, zowel in een opleidings-
```

### pc124-cao-2023-06-26-training-employment p-e87364401f58e911993b397b (cited by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
centrum als van thuis uit, een opleiding te volgen.
Deze kan door de arbeider worden gevolgd in een Elle peut être suivie par l'ouvrier dans un centre de
opleidingscentrum dat voldoet aan de voorwaarden formation répondant aux conditions fixées dans
van deze collectieve arbeidsovereenkomst of in de cette convention collective ou dans les locaux de
lokalen van de onderneming. Om de kwaliteit van l'entreprise. Afin d'assurer une formation de
de opleiding te vrijwaren, mag het aantal qualité, le nombre de participants ne peut
deelnemers niet meer dan 20 bedragen. dépasser 20 personnes.
```

### pc124-cao-2023-06-26-training-employment p-9fb7d284a495a802198491a8 (cited by lk-b426181c-df27-4fe4-ab00-f89406c6d538)

```text
Artikel 28. In afwijking van artikel20, § 2, bedraagt Article 28. Par dérogation à l'article 20, § 2, une
de minimale duurtijd van een digitale opleiding 2 formation digitale a une durée minimale de
uur. 2 heures.
```

### pc124-cao-2023-06-26-training-employment p-eef3771984463551c03ab672 (context by lk-b426181c-df27-4fe4-ab00-f89406c6d538)

```text
Artikel 29. Een digitale opleiding komt slechts voor Article 29. Pour qu'une formation digitale ouvre le
sectorale ondersteuning in aanmerking indien zij droit à une intervention sectorielle, elle doit être
wordt verstrekt door een centrum dat beschikt over assurée par un centre qui dispose d'un agrément
een structurele sectorale erkenning in de zin van sectoriel structurel au sens de l'article 40, § 1er.
artikel40, § 1.
Het opleidingscentrum beschikt over de nodige Le centre de formation dispose de l'équipement
digitale technische apparatuur. Deze apparatuur technique digital approprié. Cet équipement
voldoet aan de kwaliteitseisen van Constructiv. Het répond aux exigences de qualité requises par
beschikt ook over opleidingsfaciliteiten die voldoen Constructiv. " dispose également de lieux de
aan de kwaliteitseisen voor digitale opleiding. formation adaptés aux exigences de qualité d'une
formation digitale.
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-b5198522dfd29a11290768f2 (context by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
§ 2. De geldigheidsduur van deze verschillende overeenkomsten was aanvankelijk verlengd tot eind 2025 door de collectieve arbeidsovereenkomst van 3 juli 2025 (registratienummer : 194542/CO/124) en tot 31 maart 2026 door de collectieve arbeidsovereenkomst van 11 december 2025 (registratienummer : 197114/CO/124).
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-2c100c88cccbc40878edc7d1 (cited by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
§ 3. De huidige overeenkomst verlengt de geldigheidsduur nogmaals tot 31 december 2026 van de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124) en wijzigt deze overeenkomst.
Zij verlengt daarnaast de geldigheidsduur nogmaals tot 31 december 2026 van de volgende collectieve arbeidsovereenkomsten :
- De collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de financiering van de sectorale opleidingsregelingen (registratienummer : 181690/CO/124);
- De collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de toekenning van een opleidingspremie (registratienummer : 181720/CO/124);
- De collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van de toepassingsprocedures voor de opleidings- en tewerkstellingsregelingen voor werknemers (registratienummer : 181722/CO/124);
- De collectieve arbeidsovereenkomst van 17 november 2022 betreffende de uitvoering van hoofdstuk 9 - Opleidingsplannen van de wet van 3 oktober 2022 houdende diverse arbeidsbepalingen (registratienummer : 176761/CO/124).
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-5d5f9851b9e9c4b65444fe68 (context by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Art. 3. De huidige overeenkomst heeft ook tot doel de geldigheidsduur van de collectieve arbeidsovereenkomst van 14 september 2023 betreffende de organisatie van een sectorale outplacement (registratienummer : 183902/CO/124) nogmaals te verlengen tot 31 december 2026 en te wijzigen naar aanleiding van de opheffing van afdeling 3 van hoofdstuk V van de wet van 5 september 2001 tot de verbetering van de werkgelegenheidsgraad van de werknemers door artikel 165 van de programmawet van 26 december 2022.
HOOFDSTUK II. - Verlenging van collectieve arbeidsovereenkomsten betreffende opleiding en tewerkstelling
```

### pc124-cao-2023-06-26-training-employment p-1cf8d2a2b908a6fecc3002d6 (context by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
§ 4. Het uitvoerend bureau van het regionale § 4. Le bureau exécutif de la plateforme régionale
platform van Constructiv Building on People (BOP) de Constructiv Building on People (BOP),
is paritair samengesteld uit vertegenwoordigers van composé, de manière paritaire, de représentants
de patronale en syndicale organisaties van de des organisations patronales et syndicales du
bouwsector. Het spant zich over het algemeen in secteur de la construction s'efforce de manière
om: générale:
" bouwopleidingen te bevorderen; " de promouvoir la formation dans les métiers
de la construction;
" de beroepsoriëntatie van met name de " de stimuler l'orientation professionnelle,
jongeren naar de bouwsector te stimuleren; notamment des jeunes, vers les emplois dans
le secteur de la construction;
" de bijzonderheden van de plaatselijke " d'analyser les particularités du marché local
arbeidsmarkt te analyseren en er de lessen uit du travail et d'en tirer les enseignements pour
te trekken voor de volbrenging van de l'accomplissement de l'action générale de
algemene promotieactie. promotion.
Titel VI. Slotbepalingen Titre VI. Dispositions finales
```

### pc124-cao-2023-06-26-training-employment p-1f69a1b81527a627d3ce11ab (cited by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Artikel 82. § 1. Onder voorbehoud van artikel 1 en Article 82. § 1. Sous réserve de l'article 1er et du
van Hoofdstuk 1 van Titel III die worden Chapitre 1 du Titre III qui font l'objet de dispositions
onderworpen aan afzonderlijke bepalingen met distinctes quant à leur durée de validité, cette
betrekking tot hun geldigheidsduur, wordt deze convention collective de travail est conclue pour
collectieve arbeidsovereenkomst gesloten voor une durée déterminée. Elle entre en vigueur le 1er
bepaalde duur. Zij treedt in werking op 1 januari janvier 2023 et prend fin le 31 décembre 2024.
2023 en verstrijkt op 31 december 2024.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 29
```

### pc124-cao-2023-06-26-training-employment p-50c3905ee5bfae91ddbb233f (context by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
§ 2. Artikel 1 en de bepalingen van Hoofdstuk 1 van § 2. L'article 1er et les dispositions du Chapitre 1 du
Titel III van deze overeenkomst worden voor Titre III de cette convention sont conclus pour une
onbepaalde duur afgesloten. Zij treden in werking durée indéterminée et entrent en vigueur le 1er
op 1 januari 2023. Dit onderdeel van deze janvier 2023. Cette partie de la convention peut
overeenkomst kan worden opgezegd door één der être dénoncée par chacune des parties moyennant
partijen met een opzegtermijn van zes maanden un préavis de six mois notifié par lettre
betekend bij een ter post aangetekende brief recommandée adressée au Président de la
gericht aan de Voorzitter van het Paritair Comité Commission paritaire de la construction.
voor het Bouwbedrijf.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 30
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-e18c42587ddaa2f9ade6ebe8 (context by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Art. 4. § 1. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124), waarvan de geldigheidsduur werd verlengd door de collectieve arbeidsovereenkomsten van 3 juli 2025 en 11 december 2025 (registratienummers : 194542/CO/124 en 197114/CO/124), wordt in hoofdstuk III (De regeling van de winteropleidingen) van titel III (Opleidings- en tewerkstellingsregelingen voor arbeiders) een artikel 42/1 toegevoegd dat als volgt luidt :
"Art. 42/1. Het Beheerscomité Building on People, bedoeld in artikel 23 van de statuten van Constructiv, is belast met de regelmatige monitoring van de winteropleidingen en met de kwaliteitscontrole van deze winteropleidingen. Binnen drie maanden na afloop van de toepassingsperiode van de winteropleidingen wordt verslag uitgebracht aan het voormelde Beheerscomité over de evolutie van het gebruik, de inhouden en de kwaliteit, de verhouding tot de andere opleidingsstelsels van deze winteropleidingen.".
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-6e3e2857f626a447929f0a1b (cited by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
§ 2. In de voormelde collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels, wordt artikel 82, § 1, vervangen door de volgende bepaling :
"Onder voorbehoud van artikel 1 en van hoofdstuk I van titel III die worden onderworpen aan afzonderlijke bepalingen met betrekking tot hun geldigheidsduur, wordt deze collectieve arbeidsovereenkomst gesloten voor bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026.".
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-c54ba54530c301a1630269e6 (context by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Art. 5. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de financiering van de sectorale opleidingsregelingen (registratienummer : 181690/CO/124), waarvan de geldigheidsduur werd verlengd door de collectieve arbeidsovereenkomsten van 3 juli 2025 en 11 december 2025 (registratienummers : 194542/CO/124 en 197114/CO/124), wordt artikel 5 vervangen door de volgende bepaling :
"Art. 5. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2026.".
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-6fb6f9b06cf3b552c9993be8 (cited by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
98576 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE
WETTEN, DECRETEN, ORDONNANTIES EN VERORDENINGEN
LOIS, DECRETS, ORDONNANCES ET REGLEMENTS
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2024/202832] [2024/202832]
12 AUGUSTUS 2024. — Koninklijk besluit waarbij algemeen verbin- 12 AOUT 2024. — Arrêté royal rendant obligatoire la convention
dend wordt verklaard de collectieve arbeidsovereenkomst van collective de travail du 26 juin 2023, conclue au sein de la
26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, Commission paritaire de la construction, relative à l’organisation
betreffende de organisatie van opleidings- en tewerkstellingsstel- des régimes de formation et d’emploi (1)
sels (1)
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-b36aa9abe8b2f8d01317d50b (context by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre du Travail,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-0c8e2ed747542323c4706280 (cited by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission
in het Paritair Comité voor het bouwbedrijf, betreffende de organisatie paritaire de la construction, relative à l’organisation des régimes de
van opleidings- en tewerkstellingsstelsels. formation et d’emploi.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-3af220cdf5396c6fc0236d2c (cited by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a le Travail dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te L’lle-d’Yeu, 12 augustus 2024. Donné à L’lle-d’Yeu, le 12 aoù̂t 2024.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 26 juni 2023 Convention collective de travail du 26 juin 2023
Organisatie van opleidings- en tewerkstellingsstelsels (Overeenkomst Organisation des régimes de formation et d’emploi (Convention
geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)
TITEL I. — Algemene bepalingen TITRE I. — Dispositions générales
HOOFDSTUK I. — Toepassingsgebied, referenties en definities CHAPITRE Ier. — Champ d’application, références et définitions
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-8068c2dc14a2949aa9da50f5 (context by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Artikel 1. Deze overeenkomst is van toepassing op de werkgevers Article 1er. Cette convention est applicable aux employeurs et aux
van de ondernemingen die onder het Paritair Comité voor het ouvriers des entreprises qui ressortissent à la Commission paritaire de
bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen. la construction.
Onder ″arbeiders″ wordt verstaan : de arbeiders en arbeidsters. Par ″ouvriers″, on entend : les ouvriers et ouvrières.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-0fc40ce24092c291da26dd52 (context by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
§ 4. Het uitvoerend bureau van het regionale platform van Constructiv § 4. Le bureau exécutif de la plateforme régionale de Constructiv
Building on People (BOP) is paritair samengesteld uit vertegenwoor- Building on People (BOP), composé, de manière paritaire, de représen-
digers van de patronale en syndicale organisaties van de bouwsector. tants des organisations patronales et syndicales du secteur de la
Het spant zich over het algemeen in om : construction s’efforce de manière générale :
- bouwopleidingen te bevorderen; - de promouvoir la formation dans les métiers de la construction;
- de beroepsoriëntatie van met name de jongeren naar de bouwsector - de stimuler l’orientation professionnelle, notamment des jeunes,
te stimuleren; vers les emplois dans le secteur de la construction;
- de bijzonderheden van de plaatselijke arbeidsmarkt te analyseren - d’analyser les particularités du marché local du travail et d’en tirer
en er de lessen uit te trekken voor de volbrenging van de algemene les enseignements pour l’accomplissement de l’action générale de
promotieactie. promotion.
TITEL VI. — Slotbepalingen TITRE VI. — Dispositions finales
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-25ced9cd9132df652cf7c6dd (cited by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Art. 82. § 1. Onder voorbehoud van artikel 1 en van hoofdstuk I van Art. 82. § 1er. Sous réserve de l’article 1er et du chapitre Ier du titre
titel III die worden onderworpen aan afzonderlijke bepalingen met III qui font l’objet de dispositions distinctes quant à leur durée de
betrekking tot hun geldigheidsduur, wordt deze collectieve arbeids- validité, cette convention collective de travail est conclue pour une
overeenkomst gesloten voor bepaalde duur. Zij treedt in werking op durée déterminée. Elle entre en vigueur le 1er janvier 2023 et prend fin
1 januari 2023 en verstrijkt op 31 december 2024. le 31 décembre 2024.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-5a94dd69d9d4f1ec3f394453 (context by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
§ 2. Artikel 1 en de bepalingen van hoofdstuk I van titel III van deze § 2. L’article 1er et les dispositions du chapitre Ier du titre III de cette
overeenkomst worden voor onbepaalde duur afgesloten. Zij treden in convention sont conclus pour une durée indéterminée et entrent en
werking op 1 januari 2023. Dit onderdeel van deze overeenkomst kan vigueur le 1er janvier 2023. Cette partie de la convention peut être
worden opgezegd door één der partijen met een opzegtermijn van dénoncée par chacune des parties moyennant un préavis de six mois,
zes maanden betekend bij een ter post aangetekende brief gericht aan notifié par lettre recommandée à la poste adressée au président de la
de voorzitter van het Paritair Comité voor het bouwbedrijf. Commission paritaire de la construction.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 12 aoù̂t 2024.
12 augustus 2024.
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
```

### collective-agreements-act-1968 p-a7ce1092ff0d21bb87c13459 (context by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Art. 30. Het beschikkend gedeelte van de algemeen verbindend verklaarde overeenkomst wordt als bijlage bij het koninklijk besluit tot algemeen verbindend verklaring in het Belgisch Staatsblad bekendgemaakt.
Wanneer de overeenkomst in een taal is gesteld, geschiedt de bekendmaking ervan evenwel in het Nederlands en in het Frans.
```

### collective-agreements-act-1968 p-36a9cc3e736c8903030147ce (context by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Art. 34. De Koning kan het besluit tot algemeen verbindend verklaring geheel of gedeeltelijk opheffen, in de mate waarin de overeenkomst niet meer beantwoordt aan de toestand en de voorwaarden die de algemeen verbindend verklaring hebben verantwoord.
De Minister kan evenwel slechts dan de Koning voorstellen dit besluit op te heffen indien het paritair orgaan, waarin de overeenkomst werd gesloten, met deze opheffing zijn instemming betuigd heeft.
De Koning kan eveneens het besluit tot algemeen verbindend verklaring opheffen wanneer de overeenkomst een bepaling bevat die ingevolge artikel 9 of 10 nietig is. Is de nietigheid ontstaan na de inwerkingtreding van het besluit, dan wordt dit opgeheven met ingang van de datum waarop de nietigheid is ontstaan.
Indien de Minister overweegt aan de Koning voor te stellen het besluit op te heffen in toepassing van het bij het derde lid bepaalde, verwittigt hij vooraf het betrokken paritair orgaan.
HOOFDSTUK III. _ PARITAIRE COMITES.
AFDELING I. _ OPRICHTING EN BEVOEGDHEID.
```

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-45832e2b742ea7f37a7887e7 (cited by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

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
Inhoudstafel van 23 januari 2026
Numac : 2025202474
2025202474
```

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-fa62c8147e946f7cb029fb13 (context by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
11 JANUARI 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 3 juli 2025, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de verlenging van bepaalde collectieve arbeidsovereenkomsten afgesloten in uitvoering van het sectoraal akkoord 2023-2024 (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-570a9cf8be09073fa704809f (cited by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 3 juli 2025, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de verlenging van bepaalde collectieve arbeidsovereenkomsten afgesloten in uitvoering van het sectoraal akkoord 2023-2024.
```

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-a90632d1e1e2ae50188db9df (context by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 11 januari 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 3 juli 2025
Verlenging van bepaalde collectieve arbeidsovereenkomsten afgesloten in uitvoering van het sectoraal akkoord 2023-2024 (Overeenkomst geregistreerd op 23 juli 2025 onder het nummer 194542/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-eeb072ac42033c73336c40c8 (context by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Art. 6. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende het tijdskrediet met motief (registratienummer : 181695/CO/124), wordt artikel 5, 1ste lid vervangen door de volgende bepaling :
"Deze collectieve arbeidsovereenkomst is gesloten voor een bepaalde duur. Zij treedt in werking op 1 juli 2023 en houdt op van kracht te zijn op 31 december 2025.".
HOOFDSTUK IV. - Verlenging van collectieve arbeidsovereenkomsten betreffende opleiding en tewerkstelling
```

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-b5528c425be2fd5f050ae298 (cited by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Art. 7. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de organisatie van opleidings- en tewerkstellingsstelsels (registratienummer : 181689/CO/124), wordt artikel 82, § 1 vervangen door de volgende bepaling :
"Onder voorbehoud van artikel 1 en van hoofdstuk I van titel III die worden onderworpen aan afzonderlijke bepalingen met betrekking tot hun geldigheidsduur, wordt deze collectieve arbeidsovereenkomst gesloten voor bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2025.".
```

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-14a815b99e2f90cf284a7ec7 (context by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Art. 8. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de financiering van de sectorale opleidingsregelingen (registratienummer : 181690/CO/124), wordt artikel 5 vervangen door de volgende bepaling :
"Art. 5. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Zij treedt in werking op 1 januari 2023 en verstrijkt op 31 december 2025.".
```

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-a55451a476d8bf4a01688b77 (context by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Art. 13. In de collectieve arbeidsovereenkomst van 14 september 2023 betreffende de organisatie van een sectoraal outplacement (registratienummer : 183902/CO/124), wordt artikel 24, 1ste lid vervangen door de volgende bepaling :
"Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2023 en verstrijkt op 31 december 2025.".
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-ad492a1848842f83193deeff (cited by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Art. 14. Deze collectieve arbeidsovereenkomst is gesloten voor een bepaalde duur. Ze treedt in werking op 1 januari 2025 en houdt op van kracht te zijn op 31 december 2025.
In afwijking op het 1ste lid treden de artikelen 3 en 4 in werking op 1 oktober 2025 en houden op van kracht te zijn op 31 december 2025.
In afwijking op het 1ste lid treden de artikelen 6 en 13 in werking op 1 juli 2025 en houden op van kracht te zijn op 31 december 2025.
Gezien om te worden gevoegd bij het koninklijk besluit van 11 januari 2026.
De Minister van Werk,
D. CLARINVAL
```

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-2d9531bf87846732f48f85de (context by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2026-01-23&lg_txt=n&numac_search=2025202474 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 23 januari 2026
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

### pc124-extension-cao-2025-12-11-binding-2026-03-30 p-2ce5038896c5a1f964abfa58 (cited by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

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
Inhoudstafel van 20 april 2026
Numac : 2026200825
2026200825
```

### pc124-extension-cao-2025-12-11-binding-2026-03-30 p-ec4cb03e970685678ed18c89 (context by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
30 MAART 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 11 december 2025, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de verlenging van bepaalde collectieve arbeidsovereenkomsten afgesloten in uitvoering van het sectoraal akkoord 2023-2024 (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-extension-cao-2025-12-11-binding-2026-03-30 p-58e88cffefe068c557136e98 (context by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Art. 12. In de collectieve arbeidsovereenkomst van 14 september 2023 betreffende de organisatie van een sectoraal outplacement (registratienummer : 183902/CO/124), waarvan de geldigheidsduur werd verlengd door de collectieve arbeidsovereenkomst van 3 juli 2025 (registratienummer : 194542/CO/124), wordt artikel 24, 1ste lid, vervangen door de volgende bepaling :
"Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2023 en verstrijkt op 31 maart 2026.".
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-extension-cao-2025-12-11-binding-2026-03-30 p-28346577f41908ccc240b74f (cited by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Art. 13. Deze collectieve arbeidsovereenkomst is gesloten voor een bepaalde duur. Ze treedt in werking op 1 januari 2026 en houdt op van kracht te zijn op 31 maart 2026.
Gezien om te worden gevoegd bij het koninklijk besluit van 30 maart 2026.
De Minister van Werk,
D. CLARINVAL
```

### pc124-extension-cao-2025-12-11-binding-2026-03-30 p-7fc6ed8e8c34888d80f6382c (context by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2026-04-20&lg_txt=n&numac_search=2026200825 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 20 april 2026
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

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-c7eab7fa81c14d1aa65787b9 (cited by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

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
Inhoudstafel van 21 september 2026
Numac : 2026201855
2026201855
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-b9fb6dfb444d47445cce1e82 (context by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
27 AUGUSTUS 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 5 februari 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging en verlenging van de collectieve arbeidsovereenkomsten betreffende de tewerkstelling en opleiding en het sectoraal outplacement (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-b6ca515416c651065e621c86 (context by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Art. 9. In de collectieve arbeidsovereenkomst van 14 september 2023 betreffende de organisatie van een sectoraal outplacement (registratienummer : 183902/CO/124), waarvan de geldigheidsduur werd verlengd door de collectieve arbeidsovereenkomsten 3 juli 2025 en 11 december 2025 (registratienummers : 194542/CO/124 en 197114/CO/124), wordt artikel 24 vervangen door de volgende bepalingen :
"Art. 24. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2023 en verstrijkt op 31 december 2026.
In afwijking op het vorige lid hebben de specifieke bepalingen over het sectoraal outplacement in toepassing van de bijzondere regeling wanneer de werkgever zich beroept op medische overmacht om een einde te stellen aan de arbeidsovereenkomst, alsook de terugbetaling van de kosten in het kader van deze regeling, een einde genomen op 31 maart 2024, gelet op de inwerkingtreding op 1 april 2024 van artikel 165 van de programmawet van 26 december 2022 (opheffing van afdeling 3 van hoofdstuk V van de wet van 5 september 2001 tot de verbetering van de werkgelegenheidsgraad van de werknemers).
Het paritair comité zal jaarlijks een evaluatie maken over de resultaten van de outplacementbegeleiding. Hiertoe zal Constructiv de nodige gegevens ter beschikking stellen.".
HOOFDSTUK IV. - Geldigheidsduur
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-0ebf6cebaec868fc0a59dfe9 (cited by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Art. 10. Deze collectieve arbeidsovereenkomst is gesloten voor een bepaalde duur. Ze treedt in werking op 1 april 2026 en houdt op van kracht te zijn op 31 december 2026.
Gezien om te worden gevoegd bij het koninklijk besluit van 27 augustus 2026.
De Minister van Werk,
D. CLARINVAL
```

### pc124-training-extension-cao-2026-02-05-binding-2026-08-27 p-329e7aa1f160672b1caf3a3c (context by lk-b426181c-df27-4fe4-ab00-f89406c6d538, lk-c31dec2d-91cf-478a-9747-2b3d679f0e55, lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93, lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2026-09-21&lg_txt=n&numac_search=2026201855 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 21 september 2026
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

### pc124-cao-2026-02-05-travel p-3de8125b7bcca19d74ec9788 (context by lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

```text
de collectieve arbeidsovereenkomst nr. 164 conformément à l'article 6 de la convention
betreffende de tegemoetkoming van de collective de travail n° 164, conclu par le Conseil
werkgever voor de verplaatsingen per fiets van national du Travail le 24 janvier 2023,
de werknemer tussen zijn woonplaats en zijn concernant l'intervention de l'employeur pour
plaats van tewerkstelling, gesloten op 24 januari les déplacements effectués à vélo par le
2023 in de Nationale Arbeidsraad, wanneer dit travailleur entre son domicile et son lieu de
bedrag hoger zou zijn dan het in vorige lid travail, si ce montant serait supérieur au
bepaalde bedrag." montantfixé à l'alinéa précédent."
```

### pc124-cao-2026-02-05-travel p-b408f177a0c7fc3829e14a26 (cited by lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

```text
Artikel 5. Artikel 10, 1e lid van de voormelde Article 5. L'article 10, alinéa 1 de la convention
collectieve arbeidsovereenkomst van collective de travail précitée du
30 september 2019 betreffende de 30 septembre 2019 relative à l'intervention dans
tegemoetkoming in de reiskosten, zoals les frais de déplacement, tel que modifié par la
gewijzigd door de collectieve arbeids- convention collective de travail du 26 juin 2023
overeenkomst van 26 juni 2023 (registratie- (numéro d'enregistrement: 181686/CO/124),
nummer: 181686/CO/124), wordt vervangen est remplacé par la disposition suivante:
door de volgende bepaling:
"De arbeider die op jaarbasis (jan uari- "L'ouvrier qui sur base annuelle (janvier-
december) een mobiliteitsvergoeding ontvangt décembre) reçoit une indemnité de mobilité
voor in totaal 28.500 km of meer, heeft recht op pour un total de 28.500 km ou plus, a droit à un
een "mobiliteitsdag", op te nemen in onderling «jour mobilité », à prendre en accord avec
akkoord met de werkgever." l'employeur."
Hoofdstul< 3 - Geldigheidsduur Chapitre 3 - Durée de validité
```

### pc124-cao-2026-02-05-travel p-d8aa833bce7307c9268be136 (cited by lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

```text
Artikel 6. Deze collectieve arbeidsovereen- Article 6. La présente CCT entre en vigueur le
komst treedt in werking op 1 januari 2026. 1er janvier 2026.
ln afwijking op het vorige lid, treedt artikel4 van Par dérogation à l'alinéa précédent, l'article 4 de
deze collectieve arbeidsovereenkomst in la présente convention collective de travail entre
werking op 1 oktober 2026. en vigueur le t " octobre 2026.
Mobiliteit - cao - 05/02/2026 - CCT- Mobilité 2
De geldigheidsduur en opzegmodaliteiten van La durée de validité et les modalités de
deze collectieve arbeidsovereenkomst zijn dénonciation de la présente convention
dezelfde als deze van de voormelde collectieve collective de travail sont identiques à celles de
arbeidsovereenkomst van 30 september 2019 la convention collective de travail précitée du
betreffende de tegemoetkoming in de reiskosten 30 septembre 2019 relative à l'intervention dans
die zij wijzigt. les frais de déplacement qu'elle modifie.
Mobiliteit - cao - 05/02/2026 - CCT - Mobilité - 3
```

### pc124-cao-2019-09-30-travel p-b58ae6a35eb29b7e06bee24b (context by lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

```text
Artikel 9. Op de loonfiche staat het bedrag vermeld Article 9. La fiche de salaire comprend le montant
van de mobiliteitsvergoeding. de l'indemnité de mobilité.
De werkgever is verplicht om per maand een L'employeur est tenu de délivrer par mois un détail
schriftelijk detail af te geven aan de arbeider. écrit à l'ouvrier.
Het detail vermeldt per dag het aantal werkelijk Le détail comprend par jour le nombre réel de
afgelegde kilometers volgens de berekeningswijze kilomètres parcourus selon le mode de calcul
die de werkgever toepast conform artikel 3 van appliqué par l'employeur conformément à l'article 3
deze cao, en het toegekende bedrag. Het wordt de cette CCT et le montant octroyé. Le détail est
samen met de loonfiche afgegeven. délivré en même temps que la fiche de salaire.
De arbeider individueel of de syndicale L'ouvrier individuellement ou la délégation
afvaardiging collectief kunnen de werkgever syndicale collectivement peuvent dispenser
vrijstellen van deze verplichting. l'employeur de cette obligation.
Er wordt geen afbreuk gedaan aan de bestaande Aucune modification n'est apportée aux
regelingen op ondernemingsniveau met betrekking dispositions existantes au niveau de l'entreprise et
tot de wijze en de modaliteiten van de berekening relatives au mode et modalités de calcul de la
van de werkelijk afgelegde afstand. distance réellement parcourue.
```

### pc124-cao-2019-09-30-travel p-1afff080f2d15a104b222dca (cited by lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

```text
Artikel 10. De arbeider die op jaarbasis (januari- Article 10. l'ouvrier qui sur base annuelle (janvier-
december) een mobiliteitsvergoeding ontvangt décembre) reçoit une indemnité de mobilité pour
voor in totaa143.000 km of meer, heeft recht op een un total de 43.000 km ou plus, a droit à un « jour
"mobiliteitsdag", op te nemen in onderling akkoord mobilité », à prendre en accord avec l'employeur.
met de werkgever.
De werkgever betaalt voor de "mobiliteitsdag" het L'employeur paie le salaire normal pour le « jour
normaal loon, berekend conform het KB van 18 mobilité », calculé conformément à l'AR du 18 avril
april 1974 tot bepaling van de algemene wijze van 1974 déterminant les modalités générales
uitvoering van de wet van 4 januari 1974 d'exécution de la loi du 4 janvier 1974 relative aux
betreffende de feestdagen. jours fériés.
Tegemoetkoming in de reiskosten - CAO - 30/09/2019 - CCT - Intervention dans les frais de déplacement - 5
De "mobiliteitsdag" wordt in onderling akkoord met Le {(jour mobilité» est prise en accord avec
de werkgever opgenomen uiterlijk op 31 maart l'employeur au plus tard le 31 mars suivant l'année
volgend op het jaar waarop de "mobiliteitsdag" à laquelle se rapporte le {(jour mobilté ».
betrekking heeft.
De werkgever is het normaal loon enkel L'employeur ne doit le salaire normal que si le
verschuldigd indien de "mobiliteitsdag" effectief {(jour mobilité» est effectivement pris. II ne doit
wordt opgenomen. Hij moet het loon voor die dag pas verser de salaire pour ce jour si l'ouvrier ne
niet uitbetalen indien de arbeider de prend pas le {(jour mobilité» ou s'il n'a pas pu le
"mobiliteitsdag" niet opneemt of niet heeft kunnen prendre en raison d'une suspension ou de la
```

### pc124-cao-2019-09-30-travel p-c88d93ec392b712f2f892b8f (cited by lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

```text
opnemen ingevolge schorsing of beëindiging van rupture de son contrat.
de overeenkomst.
```

### pc124-cao-2019-09-30-travel p-947d98ea79dbc5e3b8097220 (context by lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

```text
Artikel 11. De ondernemingen werken op Article 11. Les entreprises établissent un plan de
bedrijfsniveau een mobiliteitsplan uit in overleg mobilité au niveau de l'entreprise en concertation
met de syndicale delegatie en de werknemers. avec la délégation syndicale et les travailleurs.
De werkgever zal de principes opstellen voor het L'employeur établira les principes pour le transport
vervoer van de arbeiders naar de bouwplaatsen, des ouvriers vers les chantiers, en tenant compte
waarbij zal rekening gehouden worden met des éléments suivants: l'emplacement du chantier,
volgende elementen: de plaats van de bouwplaats, le lieu de résidence des ouvriers et les
de woonplaats van de arbeiders en de compétences nécessaires sur le chantier.
competenties nodig op de bouwplaats.
```

### pc124-deposit-notice-2026-04-01 p-ed1aea246f83e2481c787390 (cited by lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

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
Inhoudstafel van 1 april 2026
Numac : 2026200879
2026200879
```

### pc124-deposit-notice-2026-04-01 p-acc3cc21040ffcb18262bd3c (context by lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
Neerlegging van collectieve arbeidsovereenkomsten
De hierna vermelde collectieve arbeidsovereenkomsten werden geregistreerd door de Algemene Directie Collectieve arbeidsbetrekkingen van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg.
Deze collectieve arbeidsovereenkomsten zijn te raadplegen en te downloaden op de volgende website: http://www.werk.belgie.be via de module 'CAO zoeken'.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 11/02/2026, neergelegd op 26/02/2026 en geregistreerd op 10/03/2026.
- onderwerp : Recht op tijdskrediet, loopbaanvermindering en landingsbanen
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- vervanging van overeenkomst nummer 194549 van 08/07/2025
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur, behoudens andersluidende bepalingen
- registratienummer : 198440/CO/1490100.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 11/02/2026, neergelegd op 26/02/2026 en geregistreerd op 10/03/2026.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag voor sommige oudere mindervalide werknemers en werknemers met ernstige lichamelijke problemen
- geldigheidsduur : van 01/01/2026 tot 31/12/2027
- registratienummer : 198441/CO/1490100.
PARITAIR COMITE VOOR HET KLEDING- EN CONFECTIEBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 18/02/2026, neergelegd op 26/02/2026 en geregistreerd op 10/03/2026.
- onderwerp : Landingsbanen 2028-2029
- geldigheidsduur : van 01/01/2028 tot 30/06/2029
```

### pc124-deposit-notice-2026-04-01 p-ae128e204eef00d406019586 (context by lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

```text
- registratienummer : 198491/CO/2250100.
PARITAIR SUBCOMITE VOOR DE BEDIENDEN VAN DE INRICHTINGEN VAN HET GESUBSIDIEERD VRIJ ONDERWIJS VAN DE VLAAMSE GEMEENSCHAP
Collectieve arbeidsovereenkomst gesloten op 02/03/2026, neergelegd op 03/03/2026 en geregistreerd op 12/03/2026.
- toepassingsgebied :
- Inrichtingen van het gesubsidieerd vrij onderwijs waarvan de maatschappelijke zetel gevestigd is in het Vlaams Gewest, en inrichtingen gesubsidieerd door de Vlaamse Gemeenschap, waarvan de maatschappelijke zetel in het Brussel Hoofdstedelijk Gewest gevestigd is en die bij de Rijksdienst voor Sociale Zekerheid ingeschreven zijn op de Nederlandse taalrol
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag voor sommige mindervalide werknemers en werknemers met ernstige lichamelijke problemen indien zij worden ontslagen
- geldigheidsduur : van 01/01/2028 tot 30/06/2029
- registratienummer : 198492/CO/2250100.
PARITAIR COMITE VOOR DE HANDEL IN VOEDINGSWAREN
Collectieve arbeidsovereenkomst gesloten op 05/03/2026, neergelegd op 05/03/2026 en geregistreerd op 12/03/2026.
- niet van toepassing op :
- Handel in bier en drinkwaters en technische functies in de slagerij, spekslagerij en penserij
- onderwerp : Lonen
- vervanging van overeenkomst nummer 191692 van 15/01/2025
- geldigheidsduur : m.i.v. 01/01/2022, voor onbepaalde duur
- registratienummer : 198493/CO/1190000.
PARITAIR COMITE VOOR DE HANDEL IN VOEDINGSWAREN
Collectieve arbeidsovereenkomst gesloten op 05/03/2026, neergelegd op 05/03/2026 en geregistreerd op 12/03/2026.
- onderwerp : Maaltijdcheques
- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur
```

### pc124-deposit-notice-2026-04-01 p-83cc8f26ed3a0eb4a76c103f (cited by lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

```text
- registratienummer : 198494/CO/1190000.
PARITAIR COMITE VOOR DE HANDEL IN VOEDINGSWAREN
Collectieve arbeidsovereenkomst gesloten op 05/03/2026, neergelegd op 05/03/2026 en geregistreerd op 12/03/2026.
- onderwerp : Gebruik van de responsabiliseringsbijdrage
- geldigheidsduur : m.i.v. 01/03/2026, voor onbepaalde duur
- registratienummer : 198495/CO/1190000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 05/02/2026, neergelegd op 26/02/2026 en geregistreerd op 12/03/2026.
- toepassingsgebied :
- arbeiders en arbeidsters tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978
- onderwerp : Wijziging van de cao van 30 september 2019 betreffende de tegemoetkoming in de reiskosten
- wijziging van overeenkomst nummer 156421 van 30/09/2019
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur, behoudens andersluidende bepalingen
- registratienummer : 198496/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 05/02/2026, neergelegd op 26/02/2026 en geregistreerd op 12/03/2026.
- onderwerp : Wijziging en verlenging van de cao's over tewerkstelling en opleidingen het sectoraal outplacement
- wijziging van overeenkomst nummer 176761 van 17/11/2022
- verlenging van overeenkomst nummer 176761 van 17/11/2022
- wijziging van overeenkomst nummer 181690 van 26/06/2023
```

### pc124-deposit-notice-2026-04-01 p-47f8677e9bf403c017b835b9 (context by lk-bb5b8562-4c48-40a0-ac89-33f9eb0268a4)

```text
- verlenging van overeenkomst nummer 181690 van 26/06/2023
- wijziging van overeenkomst nummer 181689 van 26/06/2023
- verlenging van overeenkomst nummer 181689 van 26/06/2023
- wijziging van overeenkomst nummer 181722 van 26/06/2023
- verlenging van overeenkomst nummer 181722 van 26/06/2023
- wijziging van overeenkomst nummer 181720 van 26/06/2023
- verlenging van overeenkomst nummer 181720 van 26/06/2023
- wijziging van overeenkomst nummer 183902 van 14/09/2023
- verlenging van overeenkomst nummer 183902 van 14/09/2023
- geldigheidsduur : van 01/04/2026 tot 31/12/2026
- registratienummer : 198497/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 05/02/2026, neergelegd op 26/02/2026 en geregistreerd op 12/03/2026.
- onderwerp : Toekenning aan sommige oudere arbeiders van een aanvullende vergoeding
- vervanging van overeenkomst nummer 197250 van 11/12/2025
- geldigheidsduur : van 01/01/2026 tot 31/12/2026
- registratienummer : 198498/CO/1240000.
PARITAIR SUBCOMITE VOOR DE ERKENDE MAATSCHAPPIJEN VOOR SOCIALE HUISVESTING VAN HET WAALSE GEWEST
Collectieve arbeidsovereenkomst gesloten op 03/03/2026, neergelegd op 10/03/2026 en geregistreerd op 12/03/2026.
- toepassingsgebied :
```

### programme-act-2022-12-26 p-7a8ba394d30c01cd4d4566f6 (context by lk-bf9ea381-4e35-4068-b5ff-8f87c17ef1ef, lk-d140d99d-3fec-496c-8de5-c319a92e287b)

```text
Art. 36. Elke aannemer en elke onderaannemer zorgt ervoor dat de in artikel 25, � 1, bedoelde gegevens die betrekking hebben op zijn onderneming, daadwerkelijk en correct worden geregistreerd en doorgestuurd naar de gegevensbank.
Elke aannemer en elke onderaannemer die een beroep doet op een onderaannemer, neemt maatregelen opdat zijn medecontractant alle gegevens daadwerkelijk en correct registreert en doorstuurt naar de gegevensbank.
Elke aannemer en elke onderaannemer zorgt er voor dat elke natuurlijke persoon die in zijn opdracht activiteiten verricht, het begin en het einde van zijn activiteiten op de arbeidsplaats evenals de rustpauzes registreert op het ogenblik dat deze activiteiten beginnen en dat ze eindigen.
De Koning kan, na advies van de Gegevens-beschermingsautoriteit, de maatregelen, bedoeld in het tweede lid, nader bepalen.
```

### programme-act-2022-12-26 p-bfd190c47798070e3704145e (cited by lk-bf9ea381-4e35-4068-b5ff-8f87c17ef1ef, lk-d140d99d-3fec-496c-8de5-c319a92e287b)

```text
Art. 37. De werkgever is verantwoordelijk voor de aflevering van het registratiemiddel aan zijn werknemers, dat compatibel is met het op de arbeidsplaats gebruikte registratieapparaat.
De aannemer of de onderaannemer die een beroep doet op een zelfstandige, moet zich ervan vergewissen dat deze zelfstandige in het bezit is van een registratiemiddel dat compatibel is met het registratieapparaat op de arbeidsplaats.
Zo niet dient de aannemer of de onderaannemer er hem een te bezorgen of contractueel te bepalen dat hij de registratie van de zelfstandige zal uitvoeren via een andere registratiewijze, bedoeld in artikel 24, � 1, eerste lid, 2�.
De aannemer die zelf in persoon onderhouds- en/of reinigingsactiviteiten verricht draagt de verantwoordelijkheid voor het registratiemiddel dat compatibel is met het op de arbeidsplaats gebruikte registratieapparaat.
De Koning bepaalt, na advies van de gegevensbeschermingsautoriteit, bij een besluit vastgesteld na overleg in de Ministerraad, wat er onder deze compatibiliteit wordt verstaan.
Onderafdeling 10. - Verplichtingen ten hoofde van de natuurlijke personen
```

### pc124-cao-2023-06-26-training-employment p-3c7b8a0ff32d6c0975115112 (context by lk-c31dec2d-91cf-478a-9747-2b3d679f0e55)

```text
§ 2. Bij afwijking op artikel 20, § 2 wordt het aantal § 2. Par dérogation à l'article 20, § 2, le nombre
opleidingsuren in de onderneming bepaald in het d'heures de formation en entreprise est déterminé
opleidingsprogramma bedoeld bij artikel53. Dit dans le programme de formation visé à l'article 53.
aantal moet een minimum van 80 uur bereiken over Ce nombre doit atteindre un minimum de 80
de duur bedoeld bij § 1 als de opleiding wordt heures sur la durée prévue au § 1er lorsque la
gegeven door een meester-mentor in het kader van formation est assurée par un maître-mentor dans
een begeleidingstraject georganiseerd le cadre d'un trajet d'accompagnement organisé
overeenkomstig de bepalingen van dit hoofdstuk 5. conformément aux dispositions de ce chapitre 5.
Afdeling 2. De meester-mentor Section 2. Le maÎtre-mentor
```

### pc124-cao-2023-06-26-training-employment p-fe705578bd3ff753e5f654f9 (cited by lk-c31dec2d-91cf-478a-9747-2b3d679f0e55)

```text
Artikel 47. § 1. De verantwoordelijkheid voor de Article 47. § 1er. La responsabilité de
begeleiding, de opvolging en de opleiding van de l'encadrement, du suivi et de la formation de
arbeider wordt toevertrouwd aan een geschoolde l'ouvrier est confiée à un ouvrier qualifié de
arbeider van de onderneming die als meester- l'entreprise qui agit en qualité de maître-mentor de
mentor van de in artikel 45 van deze overeenkomst l'ouvrier visé à l'article 45 de cette convention.
bedoelde arbeider optreedt.
De geschoolde arbeider moet een door Constructiv Cet ouvrier qualifié de l'entreprise doit avoir suivi
erkende pedagogische opleiding van een minimale une formation pédagogique à l'accompagnement
duur van 8 uur hebben gevolgd of een d'une durée minimale de 8 heures reconnue par
ervaringsbewijs of een pedagogisch diploma Constructiv ou avoir un titre de validation de
hebben. compétences ou encore un diplôme pédagogique.
```

### pc124-cao-2023-06-26-training-employment p-5681b932c8176face94b4ec8 (cited by lk-c31dec2d-91cf-478a-9747-2b3d679f0e55)

```text
§ 2. De bij artikel 1 van deze overeenkomst § 2. L'employeur visé à l'article 1er de cette
bedoelde werkgever, die voldoet aan de convention, qui satisfait aux conditions
voorwaarden, bepaald in paragraaf 1, kan de déterminées par le § 1er, peut exercer la fonction
functie van meester-mentor op zich nemen ingeval: de maître-mentor dans les cas où:
• de onderneming geen geschoolde arbeider • l'entreprise ne compte pas d'ouvrier qualifié
heeft die voldoet aan de voorwaarden van § 1 of satisfaisant aux conditions du § 1er ou désireux
die de functie van meester-mentor op zich wenst d'exercer la fonction de maître-mentor;
te nemen;
• de jonge arbeider de eerste werknemer van de • le jeune ouvrier est le premier travailleur
onderneming is. occupé dans l'entreprise.
```

### pc124-cao-2023-06-26-training-employment p-3550d1190688d5db423e9fb8 (context by lk-c31dec2d-91cf-478a-9747-2b3d679f0e55)

```text
§ 3. Constructiv kan een aanvullende opleiding voor § 3. Constructiv peut élaborer une formation
de meester-mentor uitwerken. Het beheerscomité complémentaire pour le maître-mentor. Le Comité
bedoeld in artikel 23 van de statuten van de gestion prévu à l'article 23 des statuts de
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 18
Gonstructiv wordt belast met de validering van deze Gonstructiv est chargé de valider cette formation
aanvullende opleiding. complémentaire.
```

### programme-act-2022-12-26 p-a6b08808d447b97ba370501e (context by lk-d140d99d-3fec-496c-8de5-c319a92e287b)

```text
Art. 24. � 1. Voor elke arbeidsplaats, worden de aanwezigheid en de rustpauzes van elke natuurlijke persoon, geregistreerd:
1� door middel van een registratiesysteem; of
2� door een andere automatische registratiewijze, indien dit apparaat of deze apparaten gelijkwaardige waarborgen bieden als het registratiesysteem bedoeld in 1�, en het bewijs geleverd wordt van het feit dat het begin en het einde van de activiteiten van de natuurlijke personen op de arbeidsplaats daadwerkelijk worden geregistreerd.
De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de gelijkwaardige waarborgen waaraan de in het eerste lid, 2� bedoelde registratie ten minste moet beantwoorden.
� 2. Het registratiesysteem, bedoeld in � 1, eerste lid, 1�, omvat:
1� een gegevensbank beheerd door de overheid die bepaalde gegevens verzamelt met het oog op de controle en de exploitatie van deze gegevens;
2� een registratieapparaat waarin de gegevens kunnen geregistreerd worden en dat toelaat om deze gegevens door te zenden naar de gegevensbank of een systeem dat toelaat om de voormelde gegevens te registreren en door te zenden naar de gegevensbank;
3� een registratiemiddel dat elke natuurlijke persoon moet gebruiken om zijn identiteit te bewijzen bij de registratie.
Afdeling 4. - Registratiegegevens en verwerking ervan
Onderafdeling 1. - Registratiegegevens
```

### pc124-cao-2023-09-14-basic-safety p-99c5c84c755036d3a3a3e8ba (cited by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
Artikel 4. § 1. In artikel 6 van de cao van 12 mei Article 4. § 1. La 3ème boule de l'article 6 de la cet
2022 wordt 3de bullet vervangen door volgende du 12 mai 2022 est remplacé par la disposition
bepaling: suivante:
.. "ze in de afgelopen 10 jaar ten minste 5 jaar Il "qu'ils ont au moins 5 ans d'expérience dans
ervaring in de bouwsector hebben opgedaan, le secteur de la construction dans les 10
of". dernières années, ou".
Wijziging cao basisveiligheidsopleidingen-CAO - 14/09/2023 - CCT -Modification cet formations sécurité base- 1
```

### pc124-cao-2023-09-14-basic-safety p-ed1ad95963db515084fc936c (cited by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
§ 2. Vanaf 15 april 2023 moeten de arbeiders § 2. A partir du 15 avril 2023, les ouvriers occupés
tewerkgesteld in bedrijven, bedoeld in artikel l, par les entreprises visées à l'article 1er de cette
die aan de voorwaarden van de oude 3e bullet convention qui répondaient aux conditions fixées
voldeden (5 jaar binnen 15 jaar), maar niet aan de
par l'ancien 3ème bullet (5 ans dans les 15 ans) mais
nieuwe voorwaarde (5 jaar binnen 10 jaar), een
qui ne répondent pas à la nouvelle condition (5
basisveiligheidsopleiding volgen.
ans dans les 10 ans) doivent suivre une formation
à la sécurité de base.
ArtikelS. § 1. Tweede lid van artikel 8 van de cao Article 5. § 1. L'alinéa 2 de l'article 8 de la cct du
van 12 mei 2022 wordt door volgende bepaling 12 mai 2022 est remplacé par la disposition
vervangen: suivante:
"Vanaf 15 april 2023, zullen de sectorintreders de "A partir du 15 avril 2023, les entrants dans le
basisveiligheidsopleiding gevolgd moeten hebben secteur devront avoir suivi la formation à la
indien mogelijk vooraleer de werkzaamheden op sécurité de base si possible avant de commencer
de tijdelijke of mobiele bouwplaats aan te vatten, les travaux sur le chantier temporaire ou mobile
en in elk geval, binnen een termijn van de maand et, en tout état de cause, dans un délai d'un mois
die volgt op het begin van hun tewerkstelling op qui suit le début de leur occupation."
een bouwplaats."
```

### pc124-cao-2023-09-14-basic-safety p-2726273ffb67ef35f507dc50 (cited by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
§ 2. Eerste lid van artikel8 vervalt op 15 april 2023. § 2. L'alinéa premier de l'article 8 cesse d'être en
vigueur le 15 avril 2023.
```

### pc124-cao-2023-09-14-basic-safety p-4e9883341f0130ad1473d921 (cited by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
Artikel 6. Artikel 14 van de voormelde cao van 12 Article 6. L'article 14 de la CCT du 12 mai 2022
mei 2002 wordt vervangen door de volgende précitée est remplacé par la disposition suivante:
bepaling:
"Het Beheerscomité bedoeld in artikel 23 van de "Le Comité de gestion prévu à l'article 23 des
statuten van Constructiv wordt belast met een statuts de Constructiv est chargé d'une évaluation
evaluatie om de 2 jaar van de toepassing van deze tous les 2 ans de l'application de cette convention
overeenkomst en van de opleidingen die door deze et des formations organisées par cette
overeenkomst worden georganiseerd." convention."
Artikel7. Deze overeenkomst wordt gesloten voor Article 7. Cette convention est conclue pour une
onbepaalde duur. Zij treedt in werking op 15 april durée indéterminée. Elle entre en vigueur le 15
2023 Zij is onderworpen aan dezelfde avril 2023. Elle est soumise aux mêmes modalités
opzeggingsmodaliteiten als de cao die zij wijzigt. de dénonciation que la cet qu'elle modifie.
Wijziging cao basisveiligheidsopleidingen-CAO - 14/09/2023 - CCT -Modification cet formations sécurité base- 2
```

### pc124-cao-2023-09-14-basic-safety p-5333735d7b5b1e64ac8aee04 (cited by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
Neerlegging-Dépôt: 18/10/2023
RegisL-Enregistr.: 31/10/2023
W: 183496/CO/124
PARITAIR COMITE VOOR HET BOUWBEDRIJF COMMISSION PARITAIRE DE LA CONSTRUCTION
CAO van 14 september 2023 CCT du 14 septembre 2023
Wijziging van de cao van 12 mei 2022 over de Modification de la CCT du 12 mai 2022 sur les
basisveiligheidsopleidingen formations à la sécurité de base
Artikell. Deze collectieve arbeidsovereenkomst is Article 1er• Cette convention collective de travail
van toepassing op de werkgevers van de s'applique aux employeurs des entreprises
ondernemingen die onder het Paritair Comité voor ressortissant à la Commission paritaire de la
het Bouwbedrijfressorteren en op de arbeiders die construction et aux ouvriers qu'ils occupent.
zij tewerkstellen.
In deze CAO verstaat men onder: Dans cette CCT, on entend par:
• arbeiders: de arbeiders en arbeidsters; .. ouvriers: les ouvriers et les ouvrières;
• Constructiv: het fonds voor bestaanszekerheid Il Constructiv: le fonds de sécurité d'existence
opgericht voor de bouwsector (PC 124). institué pour le secteur de la construction (CP
124).
Artikel2. Deze overeenkomst heeft tot doel de cao Article 2. Cette convention a pour but de modifier
van 12 mei 2022 over de basisveiligheidsoplei- la cet du 12 mai 2022 sur les formations à la
dingen te wijzigen (registratienummer sécurité de base (numéro d'enregistrement
```

### pc124-cao-2023-09-14-basic-safety p-7442816d555ebd4f062826e5 (context by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
174204/CO/124) om haar in overeenstemming te 174204/CO/124) afin de la mettre en conformité
brengen met de artikelen 50bis t.e.m. 50septies aux articles 50bis à 50septies de l'arrêté royal du
van het koninklijk besluit van 25 januari 2001 25 janvier 2001 concernant les chantiers
betreffende de tijdelijke of mobiele bouwplaatsen, temporaires ou mobiles, tels qu'ajoutés par
zoals toegevoegd door het koninklijk besluit van 7 l'arrêté royal du 7 avril 2023 fixant une formation
april 2023 tot vaststelling van een de base en sécurité concernant les chantiers
basisveiligheidsopleiding met betrekking tot temporaires ou mobiles et visant l'amélioration
tijdelijke of mobiele bouwplaatsen en tot de la communication sur les chantiers
verbetering van de communicatie op tijdelijke of temporaires ou mobiles (Moniteur du 14 avril
mobiele bouwplaatsen (Staatsblad van 14 april 2023).
2023).
```

### pc124-cao-2022-05-12-basic-safety p-7e145d9c047ccaa6c8c68ecc (context by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
organiseren, richt zich tot een opleidingscentrum base en interne s'adresse à un centre de formation
erkend door het Beheerscomité bedoeld bij artikel agréé par le Comité de gestion visé à l'article 23
23 van de statuten van Constructiv. des statuts de Constructiv.
Afdeling 4. Vrijstellingen - gelijkstellingen en Section 4. Dispenses - équivalences et
assimilaties assimilations
```

### pc124-cao-2022-05-12-basic-safety p-a3992c388a5891f083792ca6 (cited by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
Artikel 6. De bij artikel t van deze overeenkomst Article 6. Les ouvriers visés à l'article 1er de cette
bedoelde arbeiders voldoen aan de verplichting convention répondent à l'obligation d'avoir suivi
een basisveiligheidsopleiding te hebben gevolgd une formation à la sécurité de base lorsqu'ils
indien ze het bewijs leveren dat apportent la preuve:
• ze reeds in het bezit zijn van een geldig VCA- • qu'ils sont déjà en possession d'une attestation
certificaat, of VCA en cours de validité, ou
• dat ze reeds in het bezit zijn van een door • qu'ils sont déjà détenteurs d'une attestation
Constructiv afgegeven of gevalideerd délivrée par ou validée par Constructiv dont il
getuigschrift waaruit blijkt dat de gevolgde ressort que la formation à la sécurité de base
basisveiligheidsopleiding voldoet aan de suivie répond aux conditions fixées par
voorwaarden bepaald door artikel 3 van deze l'article 3 de cette convention, ou
overeenkomst, of
• ze in de afgelopen 15 jaar ten minste 5 jaar • qu'ils ont au moins 5 ans d'expérience dans le
ervaring in de bouwsector hebben opgedaan, secteur de la construction dans les 15
of dernières années, ou
• ze reeds een door Constructiv gevalideerde • qu'ils ont déjà bénéficié d'une formation à la
veiligheidsopleiding voor de bouw hebben sécurité "construction" validée par Constructiv,
gevolgd, of ou
• ze voldoen aan de voorwaarden van artikel 3 • qu'ils répondent aux conditions fixées par
van de collectieve arbeidsovereenkomst van 4 l'article 3 de la convention collective de travail
```

### pc124-cao-2022-05-12-basic-safety p-8a99ee7ae640a11384c9d707 (context by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
december 2014 tot vaststelling van de du 4 décembre 2014 fixant les conditions et les
voorwaarden en modaliteiten van de modalités du travail intérimaire dans la
uitzendarbeid in het bouwbedrijf (registratienr. construction (n° d'enregistrement
125614/CO/124). 125614/CO/124).
```

### pc124-cao-2023-09-14-basic-safety p-50257cbc9555c43d957381b9 (context by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
Artikel 3. Artikei 4 van de cao van 12 mei 2022 Article 3. L'article 4 de la cet du 12 mai 2022 est
wordt door volgende bepaling vervolledigd: complété par l'alinéa suivant:
"Conform artikel 50quater van het koninklijk "Conformément à l'article 50quater de l'arrêté
besluit van 25 januari 2001, moeten de door vorige royal du 25 janvier 2001, les centres de formation
lid geviseerde opleidingscentra een visés à l'alinéa précédent doivent aussi appliquer
kwaliteitsborgingssysteem toepassen." un système de contrôle de la qualité."
```

### pc124-cao-2022-05-12-basic-safety p-3fdb61c5a1b7c6be3241d7f8 (cited by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
Artikel 7. § 1. Wanneer de basisveiligheidsoplei- Article 7. § 1er. Lorsque la formation à la sécurité
ding in een ander EU-land is gevolgd, wordt deze de base a été suivie dans un autre pays de l'Union
gelijkgesteld met de in het kader van deze européenne, elle est assimilée aux formations
overeenkomst georganiseerde opleiding indien organisées par cette convention lorsqu'elle a donné
deze heeft geleid tot een geldig VCA-certificaat en lieu à une attestation VCA en cours de validité et
daarvan een bewijs wordt voorgelegd. que la preuve en est apportée.
```

### pc124-cao-2022-05-12-basic-safety p-39892f31937d369241507dfc (context by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
§ 2. Wanneer een basisveiligheidsopleiding in een § 2. Lorsque la formation à la sécurité de base
ander EU-land niet heeft geleid tot een VCA- suivie dans un autre pays de l'Union européenne
certificaat, moet deze opleiding de deelnemers de n'a pas donné lieu à délivrance d'une attestation
nodige basiskennis en -vaardigheden bezorgen VCA, elle doit procurer aux participants les
connaissances et compétences de base
Basisveiligheidsopleidingen - CAO -12/05/2022 - CCT - Formations à la sécurité de base - 3
inzake preventie en bescherming op bouwplaatsen, nécessaires en matière de prévention et de
meer bepaald in verband met: protection sur les chantiers, notamment en ce qui
concerne:
• de wettelijke principes en hiërarchie van • les principes juridiques et la hiérarchie des
preventiemaatregelen; mesures de prévention;
• het belang van risicoanalyse voor aanvang van • l'importance de l'analyse des risques avant le
werken; début des travaux;
• de mogelijke preventieve maatregelen bij • les mesures de prévention possibles en cas de
risico's op de bouwplaats; risques sur le chantier;
• het veilig stellen van de werkplek en • le fait de rendre sûr le lieu de travail et si
desgevallend de installatie; nécessaire l'installation;
• de gebods-, verbods- en waarschuwings- • les panneaux d'obligation, d'interdiction et
borden; d'avertissement;
• de aangepaste persoonlijke beschermings- • l'équipement de protection individuelle
```

### pc124-cao-2022-05-12-basic-safety p-b14f8248f188cd10de314836 (context by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
§ 3. Wanneer de in een ander land van de EU § 3. Lorsque la formation à la sécurité de base
gevolgde basisveiligheidsopleiding niet voldoet aan suivie dans un autre pays de l'Union européenne ne
de door § 2 van dit artikel bepaalde voorwaarden of répond pas aux conditions définies au § 2 de cet
wanneer het bewijs daarvan niet is voorgelegd of article ou que la preuve n'en a pas été apportée ou
wanneer een van de door artikel 6 van deze qu'une des dispenses prévues par l'article 6 de
overeenkomst voorziene gelijkstellingen niet kan cette convention ne peut être invoquée, une
worden ingeroepen, moet een basisveiligheids- formation à la sécurité de base répondant aux
opleiding die voldoet aan de voorwaarden van deze conditions prévues dans cette convention doit être
overeenkomst door de werknemer worden gevolgd suivie par le travailleur dans le mois suivant le début
binnen de maand die volgt op het begin van de de l'occupation sur un chantier. Selon le cas, cette
tewerkstelling op een bouwplaats. Naargelang het formation à la sécurité de base sera dispensée
Basisveiligheidsopleidingen - CAO -12/05/2022 - CCT - Formations à la sécurité de base - 4
geval wordt deze basisveiligheidsopleiding verstrekt conformément aux règles fixées à l'article 4
volgens de regels van artikel 4 (bouwplaatsen waar (chantier où un coordinateur de sécurité est
een veiligheidscoördinator verplicht is) of artikel 5 obligatoire) ou à l'article 5 (autres chantiers pour
(andere bouwplaatsen waarvoor een lesquels un coordinateur de sécurité n'est pas
veiligheidscoördinator niet verplicht is) van deze obligatoire) de cette convention.
overeenkomst.
Hoofdstuk 3 - Specifieke bepalingen voor Chapitre 3 - Dispositions spécifiques pour
sectorintreders les entrants dans le secteur
```

### pc124-cao-2022-05-12-basic-safety p-069cab15d631b3b09edfecee (cited by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
Artikel 8. Vanaf de bij artikel 13 vastgestelde Article 8. A partir de la date fixée à l'article 13, les
datum zullen de sectorintreders de entrants dans le secteur devront avoir suivi la
basisveiligheidsopleiding moeten hebben gevolgd formation à la sécurité de base dans le mois
binnen de maand die volgt op het begin van hun suivant le début de leur occupation sur un chantier.
tewerkstelling op een bouwplaats.
In afwijking van vorig lid, wanneer het begin van de Par dérogation à l'alinéa précédent, lorsque le
tewerkstelling op de bouwplaats plaats grijpt in de début de l'occupation sur chantier a lieu pendant
maanden juli of augustus, moet de les mois de juillet ou août, la formation à la sécurité
basisveiligheidsopleiding ten laatste op 30 de base doit avoir été suivie pour le 30 septembre
september gevolgd zijn. au plus tard.
Deze bepaling doet geen afbreuk aan de regels die Cette disposition ne porte pas préjudice aux règles
staan bij artikel 3 van de collectieve prévues par l'article 3 de la convention collective
arbeidsovereenkomst van 4 december 2014 tot de travail du 4 décembre 2014 fixant les conditions
vaststelling van de voorwaarden en modaliteiten et les modalités du travail intérimaire dans la
van uitzendarbeid in het bouwbedrijf (registratienr. construction (n° d'enregistrement 125614/CO/124)
125614/CO/124) die integraal van toepassing qui restent intégralement d'application.
blijven.
Hoofdstuk 4 - Basisveiligheidsopleiding Chapitre 4 - Formation à la sécurité de
beter aangepast aan de sector base mieux adaptée au secteur
```

### pc124-cao-2022-05-12-basic-safety p-96e3f835cf084d42042268c6 (context by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
Artikel 9. Constructiv wordt belast met het Article 9. Constructiv est chargé de développer
ontwikkelen van een basisveiligheidsopleiding met une formation à la sécurité de base d'une durée de
een duur van 8 uur. Deze opleiding zal aangepast 8 heures. Cette formation devra être adaptée au
aan de sector moeten zijn en zal praktische secteur et comprendra des compléments pratiques
aanvullingen omvatten die aangepast zijn aan de adaptés aux métiers. A cette fin, les métiers seront
beroepen. Daartoe zullen de beroepen worden regroupés sous les catégories suivantes:
gegroepeerd in de volgende categorieën:
• basisveiligheidsopleiding voor de ruwbouw- • formation à la sécurité de base pour les
beroepen; métiers du gros-œuvre;
• basisveiligheidsopleiding voor de afwerkings- • formation à la sécurité de base pour les
beroepen; métiers du parachèvement;
• basisveiligheidsopleiding voor de dakwerk- • formation à la sécurité de base pour les
beroepen; métiers de la toiture;
• basisveiligheidsopleiding voor de wegenbouw- • formation à la sécurité de base pour les
beroepen; métiers de la voirie;
• basisveiligheidsopleiding voor de schrijnwerk- • formation à la sécurité de base pour les
beroepen; métiers de la menuiserie
• basisveiligheidsopleiding voor niet hierboven • formation à la sécurité de base pour les
vermelde beroepen métiers qui ne sont pas mentionnés ci-dessus.
Basisveiligheidsopleidingen - CAO -12/05/2022 - CCT - Formations à la sécurité de base - 5
```

### royal-decree-2001-01-25 p-919cede66e6cf5a677f21423 (context by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
§ 2. De werknemers die werkzaamheden uitvoeren op een tijdelijke of mobiele bouwplaats worden vermoed te
beschikken over de in dit artikel bedoelde basisveiligheidsopleiding, indien één van de volgende voorwaarden is
vervuld:
1° ofwel beschikken zij over een attest waaruit blijkt dat zij de kennis bedoeld in § 1 hebben verworven door het
volgen van een andere opleiding;
2° ofwel kunnen zij aantonen dat zij in de afgelopen tien jaar tenminste vijf jaar ervaring hebben verworven
Pagina 16 van 37 Copyright Belgisch S taatsblad 18-04-2023
door het uitvoeren van werkzaamheden op een tijdelijke of mobiele bouwplaats.
```

### royal-decree-2001-01-25 p-c991d05c6ff8dd53b9f60246 (cited by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
§ 3. De in § 1 bedoelde opleiding wordt aan de werknemer verstrekt, indien mogelijk vooraleer de
werkzaamheden op de tijdelijke of mobiele bouwplaats aan te vatten, en in elk geval, binnen een termijn van één
maand nadat deze werknemer de werkzaamheden heeft aangevat.
De basisveiligheidsopleiding wordt op regelmatige tijdstippen herhaald, tenzij de werkgever kan aantonen dat de
kennis van de werknemers actueel blijft, door middel van regelmatige of continue opleiding en
informatieverstrekking, en door praktijkervaring.
```

### royal-decree-2001-01-25 p-7d9f59110285e28a51b491d7 (context by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
§ 4. In elk geval zorgt de werkgever ervoor dat de werknemers, voorafgaand aan de tewerkstelling op de
bouwplaats, de nodige informatie over de risico's en preventiemaatregelen verbonden aan het werken op een
tijdelijke of mobiele bouwplaats hebben ontvangen en kan hij aantonen dat de werknemers deze informatie wel
degelijk hebben ontvangen en begrepen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### pc124-basic-safety-cao-binding-2024-02-21 p-cbf01bad75754215a5b5da84 (context by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
21 FEBRUARI 2024. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 14 september 2023, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-basic-safety-cao-binding-2024-02-21 p-f0e70de9983ded90a29997a0 (cited by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 14 september 2023, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen.
```

### pc124-basic-safety-cao-binding-2024-02-21 p-e8e6fbefd4eaab90e1499abd (context by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 21 februari 2024.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 14 september 2023
Wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen (Overeenkomst geregistreerd op 31 oktober 2023 onder het nummer 183496/CO/124)
```

### pc124-basic-safety-cao-binding-2024-02-21 p-d44663b779870467cbc263ea (cited by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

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
Inhoudstafel van 0 x
Zoeken
Lijst
Numac : 2024200697
Publicatie van 6 maart 2024
2024200697
```

### pc124-basic-safety-cao-binding-2024-02-21 p-dad394501340f0f18b9483f7 (context by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
Art. 6. Artikel 14 van de voormelde collectieve arbeidsovereenkomst van 12 mei 2002 wordt vervangen door de volgende bepaling :
"Het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv wordt belast met een evaluatie om de 2 jaar van de toepassing van deze overeenkomst en van de opleidingen die door deze overeenkomst worden georganiseerd.".
```

### pc124-basic-safety-cao-binding-2024-02-21 p-bc4991cfb8ef381c0eb2008e (cited by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
Art. 7. Deze overeenkomst wordt gesloten voor onbepaalde duur. Zij treedt in werking op 15 april 2023. Zij is onderworpen aan dezelfde opzeggingsmodaliteiten als de collectieve arbeidsovereenkomst die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 21 februari 2024.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-basic-safety-cao-binding-2024-02-21 p-6fe461a171376d6f6283c0a6 (context by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2024-03-06&lg_txt=N&numac_search=2024200697 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 6 maart 2024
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

### pc124-agency-work-binding-2015-10-26 p-b8253394cb8ee94ef9ec5fbd (context by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
Art. 2. Deze collectieve arbeidsovereenkomst stelt de voorwaarden en de modaliteiten vast waarbij uitzendarbeid in het bouwbedrijf toegelaten is en bepaalt de voorwaarden waaraan de gebruikers moeten voldoen.
```

### pc124-agency-work-binding-2015-10-26 p-502fe3da9537254ce449a857 (cited by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
Art. 3. Uitzendarbeid is in het bouwbedrijf enkel toegelaten in de volgende drie gevallen :
- bij vervanging van een werkonbekwame vaste arbeider die met een arbeidsovereenkomst verbonden is met een onderneming bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst;
- bij tijdelijke vermeerdering van het werkvolume;
- bij invulling van een vacante betrekking bij de gebruiker met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking (instroom).
In ieder geval dient de gebruiker er op toe te zien dat de uitzendkracht een attest (veiligheidspas) kan voorleggen waaruit blijkt dat hij een veiligheidsopleiding heeft genoten van ten minste 16 uur.
Het programma voor deze veiligheidsopleidingen wordt opgesteld en het attest wordt afgeleverd door navb-cnac Constructiv.
Dit attest is niet vereist voor de uitzendkrachten die reeds in het bezit zijn van een attest afgeleverd door of door navb-cnac Constructiv conform verklaard, dat afgeleverd werd bij het einde van hun leertijd of die ten minste 5 jaar ervaring hebben in de bouwsector in de laatste 15 jaar of die het bewijs kunnen voorleggen dat zij reeds een veiligheidsopleiding "bouw" hebben genoten.
Daarenboven moet de uitzendkracht in het bezit zijn van een C 3.2 A werkloosheidsdocument dat afgeleverd werd door fbz-fse Constructiv op naam van het uitzendkantoor en door hen vervolledigd wordt met de naam en het adres van de uitzendkracht.
Commentaar
Onderhavige collectieve arbeidsovereenkomst geldt als verduidelijking van de beperkingen en voorwaarden vastgelegd in de collectieve arbeidsovereenkomst nr. 108 van de Nationale Arbeidsraad van 16 juli 2013 betreffende de tijdelijke arbeid en de uitzendarbeid. Overeenkomstig de bepalingen van deze collectieve arbeidsovereenkomst kunnen de ondernemingen bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst enkel beroep doen op uitzendkrachten in de drie opgesomde gevallen.
De beperkingen op het gebruik van uitzendarbeid in de ondernemingen bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst zijn ingegeven door veiligheidsoverwegingen als bescherming van de uitzendkracht. Zo is het noodzakelijk dat de uitzendkracht een attest kan voorleggen waaruit blijkt dat hij een veiligheidsopleiding bouw heeft gevolgd. Het programma van deze veiligheidsopleidingen wordt opgesteld door het sectoraal instituut voor de veiligheid en de preventie in de bouwsector "navb-cnac Constructiv".
De statistieken arbeidsongevallen tonen aan dat de ongevallen zich vooral situeren in sectoren waar voornamelijk handenarbeid wordt verricht. Arbeiders die actief zijn in de bouwsector en de uitzendsector lopen een groter risico op arbeidsongevallen dan arbeiders tewerkgesteld in andere minder arbeidsintensieve sectoren.
Bovendien tonen dezelfde statistieken aan dat uitzendkrachten twee keer meer kansen hebben op een arbeidsongeval dan een vaste arbeider. Zo lag in 2012 het aantal arbeidsongevallen bij de uitzendkrachten op 129 voor 1000 uitzendkrachten terwijl het aantal arbeidsongevallen amper op 64 voor 1000 arbeiders ligt bij de bedrijven van de privésector zonder uitzendkrachten.
Deze vaststellingen rechtvaardigen het nemen van bijzondere maatregelen ter bescherming van de veiligheid en de gezondheid van de uitzendkrachten.
```

### pc124-agency-work-binding-2015-10-26 p-b17925d98682f03f4cfb403c (context by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
§ 1. De vervanging van een werkonbekwame vaste arbeider
```

### pc124-agency-work-binding-2015-10-26 p-f5954f81477001ba9dd045d4 (cited by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
Art. 17. Deze collectieve arbeidsovereenkomst vervangt deze van 24 juni 2005, gesloten in het Paritair Comité voor het bouwbedrijf, houdende vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienummer : 76243/CO/124) en deze van 13 juni 2013, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 24 juni 2005 houdende vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienummer : 116030/CO/124).
Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur.
Zij kan door elk van de ondertekenende partijen worden opgezegd mits inachtneming van een opzeggingstermijn van 12 maanden bij een ter post aangetekende brief gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 26 oktober 2015.
De Minister van Werk,
K. PEETERS
```

### pc124-agency-work-binding-2015-10-26 p-ef84c562e88cba7c27aa44d6 (cited by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2015-11-24&lg_txt=n&numac_search=2015204214 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 24 november 2015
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

### pc124-agency-work-binding-2015-10-26 p-678d0f38b769f0c626480bac (context by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
Art. 16. Het Paritair Comité voor het bouwbedrijf dient jaarlijks het activiteitenverslag, opgesteld door de uitzendkantoren, te ontvangen. Deze verslagen dienen als basis voor de evaluatie van de uitzendarbeid bouw.
Het Paritair Comité voor het bouwbedrijf zal de uitzendarbeid in de bouwsector evalueren.
HOOFDSTUK VI. - Geldigheidsduur
```

### programme-act-2022-12-26 p-3763d4943f490eacf25d3347 (cited by lk-db569018-5d31-4d40-a247-49a71adc4ff6)

```text
Art. 41. In boek 2, hoofdstuk 1, afdeling 5, van het Sociaal Strafwetboek, wordt een artikel 137/3 ingevoegd, luidende:
"Art. 137/3. Aanwezigheidsregistratie op de arbeidsplaatsen waar onderhouds- en/of reinigingsactiviteiten worden uitgevoerd
Met een sanctie van niveau 3 wordt bestraft:
1� de aannemers en de onderaannemers, hun aangestelden of lasthebbers die een inbreuk hebben gepleegd op artikel 24, op artikel 34, op artikel 35, op artikel 36 en op artikel 37, tweede, derde en vierde lid, van de programmawet van 26 december 2022 en de uitvoeringsbesluiten;
2� de werkgever, zijn aangestelde of lasthebber die een inbreuk heeft gepleegd op artikel 37, eerste lid, van de programmawet van 26 december 2022 en de uitvoeringsbesluiten.
Voor de inbreuken, bedoeld in het eerste lid, wordt de geldboete vermenigvuldigd met het aantal bij de inbreuk betrokken personen.".
```

### programme-act-2022-12-26 p-a6f1cf9efffaf50b8edbdd93 (cited by lk-db569018-5d31-4d40-a247-49a71adc4ff6)

```text
Art. 42. In dezelfde afdeling 5 wordt een artikel 137/4 ingevoegd, luidende:
"Art. 137/4. Aanwezigheidsregistratieplicht van de werknemers en van andere natuurlijke personen op de arbeidsplaatsen waar onderhouds- en/of reinigingsactiviteiten worden uitgevoerd.
Met een sanctie van niveau 1 wordt bestraft:
1� de werknemer, bedoeld in artikel 23, 1� van de programmawet van 26 december 2022 die zich, in strijd met artikel 38, eerste lid, van dezelfde programmawet van 26 december 2022, aanbiedt op een arbeidsplaats en het begin en het einde van zijn activiteiten op de arbeidsplaats evenals zijn rustpauzes niet registreert op het ogenblik ze beginnen en eindigen;
2� de werkgever, de aannemer, de onderaannemer, bedoeld in artikel 23, 2� en 3� van de programmawet van 26 december 2022 die zich, in strijd met artikel 38, tweede lid, van dezelfde programmawet van 26 december 2022, aanbiedt op een arbeidsplaats en zijn aankomst op en vertrek van de arbeidsplaats niet registreert op het ogenblik dat ze aankomt en de arbeidsplaats.".
Afdeling 6. - Wijzigingen van de programmawet van 22 december 1989
```

### programme-act-2022-12-26 p-d806d6b42985933bebc89ba2 (context by lk-db569018-5d31-4d40-a247-49a71adc4ff6)

```text
Art. 43. Artikel 157 van de programmawet van 22 december 1989, laatstelijk gewijzigd bij de wet van 5 maart 2017, wordt aangevuld met een tweede lid, luidend als volgt:
"Het eerste lid is niet van toepassing wanneer de onderneming een aanwezigheidsregistratiesysteem toepast als bedoeld in artikel 24, � 1, eerste lid, van de programmawet van 26 december 2022, op voorwaarde dat de gegevens bedoeld in het eerste lid, zijn opgeslagen in de gegevensbank bijgehouden door de Rijksdienst voor Sociale Zekerheid, bedoeld in artikel 24, � 2, van voormelde wet en dat het afschrift van de arbeidsovereenkomst van de deeltijdse werknemer of het uittreksel van deze arbeidsovereenkomst, bedoeld in het eerste lid, bij controle onverwijld in elektronische vorm aan de sociale inspecteurs kan worden voorgelegd.".
```

### pc124-cao-2023-06-26-training-employment p-8ae0abdbda14d1d1eb5718b6 (context by lk-e5d7ab60-9b7e-49ff-a478-fbd70dfc1e93)

```text
Artikel 24. Het Beheerscomité bedoeld in artikel 23 Article 24. Le Comité de gestion prévu à l'article
van de statuten van Constructiv bepaalt de 23 des statuts de Constructiv détermine les
voorwaarden waarbij de uitzendkrachten conditions selon lesquelles les travailleurs
technische- of beroepsopleidingen kunnen volgen intérimaires pourront suivre des formations
tijdens de duurtijd van hun uitzendcontract. techniques ou professionnelles pendant la durée
de leur contrat de travail intérimaire.
Afdeling 2. Specifieke regels voor veiligheids- Section 2. Règles spécifiques aux formations
opleidingen en matière de sécurité
```

### pc124-cao-2023-06-26-training-employment p-2ebe6be4272acfa6802767ea (context by lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
§ 3. Het opleidingscentrum eontroleert de interactie § 3. Le centre de formation vérifie l'interaction
tussen de lesgever en de cursisten. Ook wordt entre le formateur et les participants. " vérifie
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 11
gecontroleerd of de lesgever hier tijdens de également que le formateur y accorde une
opleiding bijzondere aandacht aan besteedt. attention particulière durant la session de
formation.
```

### pc124-cao-2023-06-26-training-employment p-dfb4f4878b6e00b444138bc1 (cited by lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Artikel 31. In afwijking van artikel 36 wordt de Article 31. Par dérogation à l'article 36,
attestatie van de aanwezigheid van de cursisten l'attestation de la présence des participants se fait
verricht door middel van de op sectoraal niveau au moyen du module de gestion développé au
ontwikkelde beheermodule Checkin@Learning. niveau sectoriel Checkin@Learning.
```

### pc124-cao-2023-06-26-training-employment p-17881dc80a0a02a7e6d4c7a5 (context by lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Artikel 32. De digitale opleidingsmodules moeten Article 32. Les modules de formations digitales
door Constructiv worden erkend. Daartoe gaat devront être reconnus par Constructiv. A cette fin,
Constructiv na of het opleidingscentrum voldoet les services de Constructiv vérifient que le centre
aan de verschillende voorwaarden van deze de formation satisfait aux différentes conditions
collectieve arbeidsovereenkomst en aan de andere fixées dans cette convention collective ainsi qu'aux
kwaliteitseisen die in deze afdeling zijn vastgesteld. autres exigences de qualité requises dans le cadre
de cette section.
In zijn opleidingsaanbod voor de in artikel 1 van Dans son offre de formations à destination des
deze collectieve arbeidsovereenkomst bedoelde entreprises visées à l'article 1er de cette convention
ondernemingen vermeldt het opleidingscentrum dat collective, le centre de formation mentionne que
de door hem georganiseerde digitale opleidingen les formations digitales qu'il organise sont
erkend zijn door Constructiv. reconnues par Constructiv.
```

### pc124-cao-2023-06-26-training-employment p-dac5eb6c15a6c2c38837a111 (context by lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Artikel 35. Een afzonderlijke collectieve Article 35. Une convention collective de travail
arbeidsovereenkomst regelt de procedureregels en distincte détermine les règles de procédure et les
de bijzondere voorwaarden voor de toepassing van modalités particulières d'application des régimes
de door dit hoofdstuk georganiseerde de formation organisés par ce chapitre.
opleidingsstelsels.
```

### pc124-cao-2023-06-26-training-employment p-c4cef2d828418dbf6257b785 (cited by lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Artikel 36. De effectieve deelname van de Article 36. La participation effective des ouvriers
arbeiders wordt door het bevoegde est attestée par le centre de formation compétent
opleidingscentrum bewezen of in geval van ou, en cas de formation dans l'entreprise, par une
opleiding in de onderneming, door een bij het autorité déterminée par le Comité de gestion prévu
Beheerscomité bedoeld in artikel 23 van de statuten à l'article 23 des statuts de Constructiv.
van Constructiv bepaalde instantie.
Afdeling 6. Bezoldiging van de opleidingsdagen Section 6. Rémunération des journées de
formation
```

### pc124-cao-2023-06-26-training-employment p-44f849a4699c3a027341e84f (context by lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Artikel 37. De arbeider die betrokken is bij de Article 37. L'ouvrier concerné par l'application du
toepassing van de regeling van de régime de la formation en semaine a droit, à
weekdagopleiding heeft, ten laste van zijn charge de l'employeur, au paiement de sa
werkgever, recht op de betaling van zijn normale rémunération normale pour les heures de
loon voor de uren opleiding die in toepassing van formation dispensées en application de ce régime.
deze regelingen worden verstrekt.
Afdeling 7. Sectorale tussenkomst in de kosten Section 7. Intervention sectorielle dans les
van weekdagopleidingen coats de la formation en semaine
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-a293f9acda9197bb3b30bd5a (context by lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
§ 3. Het opleidingscentrum controleert de interactie tussen de § 3. Le centre de formation vérifie l’interaction entre le formateur et
lesgever en de cursisten. Ook wordt gecontroleerd of de lesgever hier les participants. Il vérifie également que le formateur y accorde une
tijdens de opleiding bijzondere aandacht aan besteedt. attention particulière durant la session de formation.
98582 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-ec7fecd9a989c88978e32fe3 (cited by lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Art. 31. In afwijking van artikel 36 wordt de attestatie van de Art. 31. Par dérogation à l’article 36, l’attestation de la présence des
aanwezigheid van de cursisten verricht door middel van de op participants se fait au moyen du module de gestion développé au
sectoraal niveau ontwikkelde beheermodule Checkin@Learning. niveau sectoriel Checkin@Learning.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-34f43d37d392bd1a5ec3bc2e (context by lk-f9b11850-9934-406e-999a-b3d6aba92c56)

```text
Art. 32. De digitale opleidingsmodules moeten door Constructiv Art. 32. Les modules de formations digitales devront être reconnus
worden erkend. Daartoe gaat Constructiv na of het opleidingscentrum par Constructiv. A cette fin, les services de Constructiv vérifient que le
voldoet aan de verschillende voorwaarden van deze collectieve arbeids- centre de formation satisfait aux différentes conditions fixées dans cette
overeenkomst en aan de andere kwaliteitseisen die in deze afdeling zijn convention collective de travail ainsi qu’aux autres exigences de qualité
vastgesteld. requises dans le cadre de cette section.
In zijn opleidingsaanbod voor de in artikel 1 van deze collectieve Dans son offre de formations à destination des entreprises visées à
arbeidsovereenkomst bedoelde ondernemingen vermeldt het opleidings- l’article 1er de cette convention collective de travail, le centre de
centrum dat de door hem georganiseerde digitale opleidingen erkend formation mentionne que les formations digitales qu’il organise sont
zijn door Constructiv. reconnues par Constructiv.
```

### pc124-cao-2026-03-19-safety-refresher p-c9c1dbb72ed187b97a391bc1 (context by lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

```text
bestaanszekerheid opgericht voor de d'existence institué pour le secteur de la
bouwsector (PC 124). construction (CP 124).
Artikel2. § 1. Deze overeenkomst heeft tot doel Article 2. § 1er• Cette convention a pour but de
de collectieve arbeidsovereenkomst van 12 mei modifier la convention collective de travail du
2022 over de basisveiligheidsopleidingen te 12 mai 2022 sur les formations de base en
wijzigen (registratienummer 174204/CO/124) sécurité de base (numéro d'enregistrement
om daarin een nieuwe verplichting op te nemen 174204/CO/ 124) afin d'y intégrer une nouvelle
tot opfrissing van de basisveiligheidsopleiding obligation de remise à niveau de la formation
zoals geregeld in deze collectieve de base en sécurité organisée par cette
arbeidsovereenkomst van 12 mei 2022. convention collective de travail du 12 mai 2022.
```

### pc124-cao-2026-03-19-safety-refresher p-38c8db9108822a7fc4463fa5 (cited by lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

```text
§ 2. Deze overeenkomst is gesloten § 2. Cette convention est conclue en exécution
overeenkomstig de wet van 4 augustus 1996 de la loi du 4 août 1996 relative au bien-être des
betreffende het welzijn van de werknemers bij travailleurs lors de l'exécution de leurtravail, loi
de uitvoering van hun werk, die de kaderrichtlijn qui transpose en droit belge de la directive
89/391/EEG van de Raad van 12 juni 1989 cadre 89/391/CEE du Conseil du 12 juin 1989
betreffende de tenuitvoerlegging van concernant la mise en œuvre des mesures
maatregelen ter bevordering van de verbetering visant à promouvoir l'amélioration de la
van de veiligheid en de gezondheid van de sécurité et de la santé des travailleurs au
werknemers op het werk, in Belgisch recht travail.
omzet.
Opfrissing basisveiligheidsopleiding cao - 19/03/2026 - CCT - Remise à jour formation à la sécurité de base-1
Artil<el3. Een nieuw hoctdstuk 4bis met de titel Article 3. Un nouveau Chapitre 4bis intitulé
"Verplichte opfrissing van de « Remise à jour obligatoire de la formation (de
(basis)veiligheidsopleiding" wordt tcegevoegd base) en sécurité » est ajouté dans la
aan de bovengenoemde collectieve convention collective de travail précitée du 12
arbeidsovereenkomst van 12 mei 2022. mai 2022.
Artil<el4. In dit nieuwe hoofdstuk 4bis worden Article 4. Dans ce nouveau Chapitre 4bis, les
de artikelen 11/1, 11/2 en 11/3 toegevoegd, die articles 11/1, 11/2 et 11/3 sont ajoutés, rédigés
als volgt luiden: comme suit:
"Artil<el 11/1. § 1. Vanaf 1 april 2026 zijn de "Article 11/1. § 1. A partir du 1er avril 2026, les
```

### pc124-cao-2026-03-19-safety-refresher p-eb5fee3748cd0d2f04168e9f (cited by lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

```text
arbeiders bedoeld in artikel 1 van deze ouvriers visés à l'article 1er de cette convention
collectieve overeenkomst verplicht orn, naar collective sont tenus, à l'instar du
analogie met de verplichte hernieuwing van renouvellement obligatoire des diplômes VCA,
VCA-diploma's, een opfrissing van de de suivre une remise à jour de la formation (de
(basis)veiligheidsopleiding te volgen. base) en sécurité.
```

### pc124-cao-2026-03-19-safety-refresher p-5493d6dd668d969204b44ab9 (cited by lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

```text
§ 2. Deze verplichte opfrissing van de § 2. Cette remise a Jour obligatoire de la
(basis)veiligheidsopleiding moet elke 10 jaar formation (de base) en sécurité doit avoir lieu
plaatsvinden. De eerste maal 10 jaar nadat de tous les 10 ans. La première fois 10 ans après
verplichte basisopleiding op het gebied van que la formation de base obligatoire en matière
veiligheid is gevolgd. Deze termijn van 10 jaar de sécurité a été suivie. Ce délai de 10 ans
gaat in op de datum die vermeld staat op het prend cours à la date figurant sur l'attestation
attest dat is afgegeven bij het volgen van de délivrée lors du suivi de la formation de base en
basisveiligheidsopleiding bedoeld in sécurité visée par le Chapitre 2 de cette
hoofdstuk 2 van deze collectieve arbeids- convention collective de travail. Ensuite, tous
overeenkomst. Vervolgens moet elke 10 jaar les 10 ans, une nouvelle remise à jour
een nieuwe verplichte opfrissing van de obligatoire de la formation (de base) en
(basis)veiligheidsopleiding gevolgd worden. sécurité doit être suivie.
```

### pc124-cao-2026-03-19-safety-refresher p-9e1d23ab0625e152f92765f6 (cited by lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

```text
§ 3. Het volgen van een verplichte opfrissing van § 3. La remise à jour obligatoire de la formation
de (basis)veiligheidsopleiding geldt ook voor de (de base) en sécurité s'applique également aux
arbeiders bedoeld in artikel 1 van deze ouvriers visés à l'article 1er de cette convention
overeenkomst die overeenkomstig artikel 6 collective de travail qui, conformément à
voldoen aan de verplichting een l'article 6, répondent à l'obligation d'avoir suivi
basisveiligheidsopleiding te hebben gevolgd. une formation de base en sécurité.
Voor de arbeiders bedoeld in het 1e lid van deze Pour les ouvriers visés à l'alinéa 1er de ce
paragraaf die vcor 1 april 2026 in de sector zijn paragraphe qui sont entrés dans le secteur
getreden moet de eerste verplichte opfrissing avant le 1er avril 2026, la première remise à jour
van de (basis) veiligheidsopleiding uiterlijk op 31 obligatoire de la formation (de base) en
december 2035 plaatsvinden. Vervolgens sécurité doit avoir lieu au plus tard le 31
moeten zij elke 10 jaar een nieuwe verplichte décembre 2035. Ils doivent ensuite suivre tous
opfrissing van de (basis) veiligheidsopleiding les 10 ans une nouvelle remise à jour
volgen. obligatoire de la formation (de base) en
sécurité.
Voor de arbeiders bedoeld in het 1e lid van deze Pour les ouvriers vises à l'alinéa 'l " de ce
paragraaf die na 31 maart 2026 in de sector paragraphe qui entrent dans le secteur après le
treden moeten een eerste verplichte opfrissing 31 mars 2026, la première remise à jour
van de (basis) veiligheidsopleiding plaatsvinden obligatoire de la formation (de base) en
uiterlijk 10 jaar na hun intrede in de sector. sécurité doit avoir lieu au plus tard 10 ans après
```

### pc124-cao-2026-03-19-safety-refresher p-0a46e497f255a8a6d76c7e5d (cited by lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

```text
Vervolgens moeten zij elke 10 jaar een nieuwe leur entrée dans le secteur. Ils doivent ensuite
suivre tous les 10 ans une nouvelle remise à
Opfrissing basisveiligheidsopleiding - cao -19/03/2026 - CCT - Remise à jour formation à la sécurité de base - 2
verplichte opfrissing van de (basis) jour obligatoire de la formation (de base) en
veiligheidsopleiding volgen. sécurité.
```

### pc124-cao-2026-03-19-safety-refresher p-0de4de82c43787c4fa7cfe2a (cited by lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

```text
§ 4. Het behalen van een nieuw VCA-diploma § 4. L'obtentiond'un nouveau diplôme VCA est
geldt eveneens als alternatief voor de verplichte également une alternative valable à la remise à
opfrissing van de (basis)veiligheidsopleiding jour obligatoire de la formation (de base) en
bedoeld in dit hoofdstuk. sécurité visée par le présent chapitre.
Artikel11/2. § 1. De in artikel 11/1 van deze "Article 11/2. § 1. La formation de recyclage
overeenkomst bedoelde herhalingsopleiding visée à l'article 11/1 de cette convention aura
duurt minstens 8 uur. Ze zal voor de helft une durée d'au moins 8 heures. Elle sera
worden gewijd aan de opfrissing van de consacrée pour moitié à la remise à jour des
belangrijkste algemene preventiemaatregelen mesures générales de prévention les plus
en voor de andere helft aan thema's die zijn importantes et pour l'autre moitié à des thèmes
opgenomen in de welzijnswetgeving of te maken qui sont repris dans la législation sur le bien-
hebben met de risico's van het specifiek être ou qui sont liés aux risques de la
uitgeoefende beroep. profession spécifiquement exercée."
```

### pc124-cao-2026-03-19-safety-refresher p-0456e8ae4afacef362f6435f (context by lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

```text
§ 2. Het beheerscomité bedoeld in artikel23 van § 2. Le comité de gestion visé à l'article 23 des
de statuten van Constructiv, op advies van zijn statuts de Constructiv, sur avis de son groupe
technische stuurgroep, is verantwoordelijk voor de pilotage technique, est chargé d'élaborer le
het opstellen van de inhoud van een half contenu d'une demi-journée de ce cours de
dagdeel van deze opfrissingscursus en kunnen remise à niveau et peuvent développer
verschillende leerinhouden in functie van différents contenus de formation en fonction
subsectoren ontwikkelen. Onder subsectoren des sous-secteurs. Par sous-secteurs, il y a lieu
worden verstaan de activiteiten die worden d'entendre les activités énumérées à l'article 9
opgesomd in artikel 9 van deze overeenkomst. de la présente convention. Le comité de
Het beheerscomité bedoeld in artikel 23 van de gestion visé à l'article 23 des statuts de
statuten van Constructiv kan als nodig andere Constructiv peut si nécessaire rajouter
act~~e~entoevoegen. d'autres activités.
Artlkel 11/3. Het beheerscomité bedoeld in Article 11/3. Le comité de gestion vise a
```

### pc124-cao-2026-03-19-safety-refresher p-5de3a6555acf30cc909a9f7a (cited by lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

```text
artikel 23 van de statuten van Constructiv is l'article 23 des statuts de Constructiv est
belast met de taak om te analyseren hoe chargé d'analyser comment les travailleurs
gedetacheerde werknemers kunnen worden détachés peuvent être intégrés dans cette
geïntegreerd in deze verplichte bijscholings- of formation complémentaire ou de remise à
opfrissingscursus." niveau obligatoire."
Artlkel 5. Deze overeenkomst wordt gesloten Article 5. Cette convention est conclue pour
voor onbepaalde duur. Zij treedt in werking op une durée indéterminée. Elle entre en vigueur
1 april 2026. Zij is onderworpen aan dezelfde le 1er avril 2026. Elle est soumise aux mêmes
opzeggingsmodaliteiten als de collectieve modalités de dénonciation que la convention
arbeidsovereenkomst die zij wijzigt. collective de travail qu'elle modifie.
Opfrissing basisveiligheidsopleiding - cao - 19/03/2026 - CCT - Remise à jour formation à la sécurité de base 3
```

### pc124-cao-2022-05-12-basic-safety p-08c5b326d37ea8a81584a5f9 (cited by lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

```text
Neerlegging-Dépôt: 20/05/2022
Regist.-Enregistr.: 18/07/2022
W: 174204/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 12 mei 2022 CCT du 12 mai 2022
Basisveiligheidsopleidingen Formations à la sécurité de base
Hoofdstuk 1 - Toepassingsgebied Chapitre 1er - Champ d'application
Artikel1. Deze collectieve arbeidsovereenkomst is Article 1er. Cette convention collective de travail
van toepassing op de werkgevers van de s'applique aux employeurs des entreprises
ondernemingen die onder het Paritair Comité voor ressortissant à la Commission paritaire de la
het Bouwbedrijf ressorteren en op de arbeiders die construction et aux ouvriers qu'ils occupent.
zij tewerkstellen.
In deze CAO verstaat men onder: Dans cette CCT, on entend par:
• arbeiders: de arbeiders en arbeidsters; • ouvriers: les ouvriers et les ouvrières;
• Constructiv: het fonds voor bestaanszekerheid • Constructiv: le fonds de sécurité d'existence
opgericht voor de bouwsector (PC 124). institué pour le secteur de la construction (CP
124).
```

### pc124-cao-2022-05-12-basic-safety p-91124188e214001beb8fd084 (context by lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

```text
Artikel 2. § 1. Deze overeenkomst heeft tot doel de Article 2. § 1er. Cette convention a pour but de
bijzondere regelgevingsbepalingen vast te stellen fixer les dispositions réglementaires particulières
betreffende de basisveiligheidsopleidingen voor de relatives aux formations à la sécurité de base pour
arbeiders bedoeld bij artikel 1 van deze les ouvriers visés à l'article 1er de cette convention.
overeenkomst.
```

### pc124-safety-cao-binding-2026-09-03 p-580f556e467b26436cc9acf9 (context by lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
3 SEPTEMBER 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-safety-cao-binding-2026-09-03 p-0ab7eb48116467c2e3840ec6 (cited by lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen.
```

### pc124-safety-cao-binding-2026-09-03 p-a794b47587c4b1359a0ba1e0 (context by lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 3 september 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 19 maart 2026
Wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen (Overeenkomst geregistreerd op 7 april 2026 onder het nummer 199090/CO/124)
```

### pc124-safety-cao-binding-2026-09-03 p-09950557de83032859c83924 (cited by lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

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
Inhoudstafel van 0 x
Zoeken
Lijst
Numac : 2026202192
Publicatie van 28 september 2026
2026202192
```

### pc124-safety-cao-binding-2026-09-03 p-5dabd3bbccf46c2a792afb9f (context by lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

```text
Art. 11/3. Het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv is belast met de taak om te analyseren hoe gedetacheerde werknemers kunnen worden geïntegreerd in deze verplichte bijscholings- of opfrissingscursus.".
```

### pc124-safety-cao-binding-2026-09-03 p-c5490138f5b76d2b59951341 (cited by lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

```text
Art. 5. Deze overeenkomst wordt gesloten voor onbepaalde duur. Zij treedt in werking op 1 april 2026. Zij is onderworpen aan dezelfde opzeggingsmodaliteiten als de collectieve arbeidsovereenkomst die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 3 september 2026.
De Minister van Werk,
D. CLARINVAL
```

### pc124-safety-cao-binding-2026-09-03 p-49ad5a807ce57d98bbe5bb28 (context by lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2026-09-28&lg_txt=N&numac_search=2026202192 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 28 september 2026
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

