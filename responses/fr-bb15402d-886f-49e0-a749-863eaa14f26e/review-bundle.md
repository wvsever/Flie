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
  "seconds": 12.8,
  "detail": "run by the remote factory executor at 05e6cdea1bf5909acefb873465a51d2dcbe07985"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.4,
  "detail": "run by the remote factory executor at 05e6cdea1bf5909acefb873465a51d2dcbe07985"
 }
]
```

## lk-05eeba3d-7f20-4ad9-8703-a5d491127a00

- inputSha256: `bb68dca004205404114984282d5dee163f4e1ef8fd2a58d90e56fc72295af4db`
- dependencyDigests: `{}`
- passages: pc124-cao-2025-10-28-rest-days-2026/p-727c9d178eacf98d951a0113 (context), pc124-cao-2025-10-28-rest-days-2026/p-07eb2cd67a2076f555a9aba0 (cited), pc124-cao-2025-10-28-rest-days-2026/p-614668f932fd2b12c3858033 (cited), pc124-cao-2025-10-28-rest-days-2026/p-59b4db834bf4e76cc18fd38e (cited), pc124-cao-2025-10-28-rest-days-2026/p-88fe8ae9543b0cd815d1dcf4 (context), pc124-cao-2025-10-28-rest-days-2026/p-0219c10de99ece440716d7c0 (cited), pc124-rest-days-cao-binding-2026-03-05/p-ca6ad86ad4b9023c526ab096 (context), pc124-rest-days-cao-binding-2026-03-05/p-46f9a1f20e8aa686bf6380fc (cited), pc124-rest-days-cao-binding-2026-03-05/p-0920d4583f58b258014450e4 (cited), pc124-rest-days-cao-binding-2026-03-05/p-2ce1eef9587b705d2cb86c02 (cited), pc124-rest-days-cao-binding-2026-03-05/p-abddc378476a2135ce324f22 (context), pc124-rest-days-cao-binding-2026-03-05/p-c6c7fdb63a753135a21b9d90 (context), pc124-rest-days-cao-binding-2026-03-05/p-dd4a6679fe7e0795e1d0a49a (cited), pc124-rest-days-cao-binding-2026-03-05/p-f9c76f696e1c979aa01c24ce (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-05eeba3d-7f20-4ad9-8703-a5d491127a00","kind":"deadline","title":"PC 124 rest days 2026: opting for the other regime by 1 December 2025 (written agreement with the union delegation) or, without a delegation, by an employer decision before 1 December 2025 posted before 15 December 2025, notified to Constructiv","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-07eb2cd67a2076f555a9aba0","quote":"\"Artikel 2/1. Wanneer voor de rustdagen voor"},{"id":"e2","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-614668f932fd2b12c3858033","quote":"gekozen worden voor de toepassing van het"},{"id":"e3","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-614668f932fd2b12c3858033","quote":"andere regime mits toepassing van de volgende"},{"id":"e4","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-614668f932fd2b12c3858033","quote":"• Indien er een syndicale afvaardiging"},{"id":"e5","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-614668f932fd2b12c3858033","quote":"samen in een schriftelijk akkoord met de"},{"id":"e6","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-614668f932fd2b12c3858033","quote":"syndicale afvaardiging beslist tegen"},{"id":"e7","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-614668f932fd2b12c3858033","quote":"1 december 2025;"},{"id":"e8","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-614668f932fd2b12c3858033","quote":"• Is er geen syndicale afvaardiging, dan moet"},{"id":"e9","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-614668f932fd2b12c3858033","quote":"wenst toe te passen, daartoe een beslissing"},{"id":"e10","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-614668f932fd2b12c3858033","quote":"nemen voor 1 december 2025 en een bericht"},{"id":"e11","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-614668f932fd2b12c3858033","quote":"met deze beslissing aanplakken in de"},{"id":"e12","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-614668f932fd2b12c3858033","quote":"lokalen van de onderneming voor 15"},{"id":"e13","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-614668f932fd2b12c3858033","quote":"Il De werkgever stelt Constructiv in kennis van"},{"id":"e14","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-59b4db834bf4e76cc18fd38e","quote":"modaliteiten bepaald door het"},{"id":"e15","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-59b4db834bf4e76cc18fd38e","quote":"Il Bij gebrek aan akkoord of beslissing om het"},{"id":"e16","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-59b4db834bf4e76cc18fd38e","quote":"voormelde data, is het regime zoals bepaald"},{"id":"e17","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-0219c10de99ece440716d7c0","quote":"is gesloten voor een bepaalde duur. Ze treedt in"},{"id":"e18","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-0219c10de99ece440716d7c0","quote":"werking op 1januari 2026 en houdt op van kracht"},{"id":"e19","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-0219c10de99ece440716d7c0","quote":"te zijn op 31 december 2026."},{"id":"e20","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-0219c10de99ece440716d7c0","quote":"werking op 1januari 2026 en houdt op van kracht entre en vigueur le 1er janvier 2026 et expire le 31\nte zijn op 31 december 2026."},{"id":"e21","sourceId":"pc124-rest-days-cao-binding-2026-03-05","passageId":"p-46f9a1f20e8aa686bf6380fc","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 28 oktober 2025"},{"id":"e22","sourceId":"pc124-rest-days-cao-binding-2026-03-05","passageId":"p-2ce1eef9587b705d2cb86c02","quote":"Publicatie van 17 maart 2026"},{"id":"e23","sourceId":"pc124-rest-days-cao-binding-2026-03-05","passageId":"p-0920d4583f58b258014450e4","quote":"(Overeenkomst geregistreerd op 17 november 2025 onder het nummer 196413/CO/124)"},{"id":"e24","sourceId":"pc124-rest-days-cao-binding-2026-03-05","passageId":"p-dd4a6679fe7e0795e1d0a49a","quote":"Ze treedt in werking op 1 januari 2026 en houdt op van kracht te zijn op 31 december 2026."},{"id":"e25","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e26","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."}],"actor":{"text":"PC 124 employer whose establishment units fall under regime A or B for the 2026 rest days by region (art. 2/1); establishment units in the Brussels region follow art. 2/2 instead, which is not covered here.","evidenceIds":["e1","e2"]},"action":{"text":"May opt at company level for the other regime, following the prescribed procedure and notifying Constructiv.","evidenceIds":["e2","e3","e13","e14"]},"conditions":[{"text":"With a union delegation: decision taken jointly in a written agreement with the delegation by 1 December 2025.","evidenceIds":["e4","e5","e6","e7"]},{"text":"Without a union delegation: the employer takes a decision before 1 December 2025 and posts a notice of it in the company premises before 15 December 2025.","evidenceIds":["e8","e9","e10","e11","e12"]},{"text":"The employer informs Constructiv of the agreement or decision according to the modalities of the Constructiv management committee.","evidenceIds":["e13","e14"]}],"exceptions":[{"text":"Without a timely agreement or decision, the regime of art. 2 (by region of the establishment unit) applies.","evidenceIds":["e15","e16"]}],"timing":[{"text":"Deadlines: 1 December 2025 (agreement or decision) and 15 December 2025 (posting where there is no union delegation).","evidenceIds":["e7","e10","e12"]},{"text":"Fixed-term CAO in force from 1 January 2026 to 31 December 2026.","evidenceIds":["e17","e18","e19"]},{"text":"Binding force: the agreement of 28 October 2025 (196413/CO/124) was made generally binding by the royal decree of 5 March 2026 (art. 1), published in the Belgian Official Gazette of 17 March 2026. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement started on 1 January 2026, less than a year before 17 March 2026, so it is generally binding from 1 January 2026 for all employers and workers within its scope (art. 31). That is after both deadlines of December 2025.","evidenceIds":["e21","e22","e23","e24","e25","e26","e27"]}],"limitations":["Research package rq-8258f1c0c6c4911a49cc4a06e95a3413 (p-614668f932fd2b12c3858033, p-59b4db834bf4e76cc18fd38e); art. 2/1 starts on the preceding passage p-07eb2cd67a2076f555a9aba0 (context).","The deadlines are in the past relative to research date (8 December 2026); this matters for reconstructing which regime a company applied in 2026. The Constructiv notification modalities were not read.","Covers only rest days for 2026 (amendment of the CAO of 10 February 2022 on reduction of working time, 172954/CO/124). Rest days for 2027-2028 are governed by the separate CAO of 2 July 2026 (archived as pc124-cao-2026-07-02-rest-days), not read here.","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The CAO of 28 October 2025 (196413/CO/124) was declared generally binding by royal decree of 5 March 2026 (archived as pc124-rest-days-cao-binding-2026-03-05, Official Gazette 17 March 2026), whose annex reproduces the agreement. Evidence quotes come from the deposited copy, not from the Gazette text. The agreement is generally binding from 1 January 2026 (see timing).","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Reading note: with a union delegation the Dutch text says 'tegen 1 december 2025' (by 1 December), without a delegation 'voor 1 december 2025' (before 1 December); whether the date itself is inside the first deadline is not stated beyond the wording. Art. 2/1 applies by region under art. 2; Brussels establishment units follow art. 2/2 (written agreement with the union delegation by 1 December 2025; without a delegation or an agreement, an employer decision posted before 15 December 2025), not covered here. The amending agreement enters into force on 1 January 2026 (art. 7) while its deadlines lie in December 2025; general binding force also starts only on 1 January 2026, so whether the December 2025 deadlines bound an employer that is not a member of a signatory organisation is not settled by the texts read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e20"],"note":"Art. 7: the amending agreement takes effect on 1 January 2026. General binding force runs from the same date (see timing)."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e20"],"note":"Exclusive. Art. 7: the amending agreement ceases to have effect on 31 December 2026."},"verifiedOn":"2026-12-24"}}
```

## lk-23236fa4-f425-4b38-80bf-a78114252b06

- inputSha256: `1597f9953842fb7838ea011c293af16aa93f6f69c5c75d7ad9371ecc6fb14fa4`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-afe74e8e30f4004fb79b57a3 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-638e29f8862107375ff24e08 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-5f7be50f40f1a0ddca275855 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-150b85320014a83cf4898dfc (cited), pc124-travel-cao-binding-2015-04-10/p-1cd0f8e16e414ccd4c827a74 (context), pc124-travel-cao-binding-2015-04-10/p-2c36695fa71be414be30c851 (cited), pc124-travel-cao-binding-2015-04-10/p-24ff730dd2565320c7e476ad (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (context), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (cited), pc124-travel-cao-binding-2015-04-10/p-67b327980df3f5b98664e477 (context), pc124-travel-cao-binding-2015-04-10/p-299fe52dcba03a63b09da961 (context), pc124-travel-cao-binding-2015-04-10/p-c4cff17a2a082e1f1c296475 (cited), pc124-travel-cao-binding-2015-04-10/p-410d04a0d55473da687e6bcd (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2df1826967734ad49ebf559c (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-9c80802500f02a3c75c49c3c (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-68550cecf3f2c69f0b4e8c77 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-bc9109a6b689bfcb9933c61f (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-b7fa779292bd989a25679cc1 (cited), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-travel-cao-2019-binding-2020-09-06/p-49dfe9b21cff230147645817 (context), pc124-travel-cao-2019-binding-2020-09-06/p-f225974f6fee2172acb7043b (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f0ca026f5264d89acb617943 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-5b840e083428d4c78d360f4c (context), pc124-travel-cao-2019-binding-2020-09-06/p-47a0d51bd5e07fe4c6e6d87e (context), pc124-travel-cao-2019-binding-2020-09-06/p-1e2cfa2094d9c720769c7c00 (cited), pc124-travel-cao-binding-2015-04-10/p-d9f4596174759da3571e8d14 (context), pc124-travel-cao-binding-2015-04-10/p-86ce34c41bf059fa55b0816c (cited), pc124-travel-cao-binding-2015-04-10/p-f9690e14723a534efa59fd75 (context), pc124-travel-cao-binding-2015-04-10/p-0aa82286abc791a91a873144 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-605abf84e2d27269a214178b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-23236fa4-f425-4b38-80bf-a78114252b06","kind":"obligation","title":"PC 124 employer contribution to commuting costs and mobility allowance (historical: 2011 text and 2014 agreement, until 30 November 2019)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-638e29f8862107375ff24e08","quote":"De verplaatsingen die de arbeiders moeten doen tussen hun woonplaats en de sociale zetel of de plaats van tewerkstelling dienen te gebeuren op eigen kracht uitgezonderd indien de werkgever voor deze verplaatsingen een voertuig ter beschikking stelt."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-5f7be50f40f1a0ddca275855","quote":"De werkgever moet tussenkomen in de kosten die de arbeider daarvoor maakt. Deze tussenkomst omvat een terugbetaling van de reiskosten berekend op basis van de tarieven van het spoorwegvervoer wanneer de arbeider zich op eigen kracht verplaatst."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-5f7be50f40f1a0ddca275855","quote":"Ze wordt aangevuld met een mobiliteitsvergoeding die de arbeider eveneens geniet wanneer hij zich verplaatst met een voertuig dat de werkgever ter beschikking stelt."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-5f7be50f40f1a0ddca275855","quote":"genieten de arbeiders van een terugbetaling van de reiskosten zoals hierna bepaald voor de eventuele verplaatsing tussen hun woonplaats en de opstapplaats en van de mobiliteitsvergoeding over het ganse traject."},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-5f7be50f40f1a0ddca275855","quote":"Onder opstapplaats wordt verstaan de op ondernemingsniveau afgesproken plaats van waaruit en tot waar de arbeider gebruik maakt van het voertuig dat de werkgever ter beschikking stelt."},{"id":"e6","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-2c36695fa71be414be30c851","quote":"§ 2. De werkgever moet tussenkomen in de kosten die de arbeider"},{"id":"e7","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-2c36695fa71be414be30c851","quote":"De arbeider die zich met de fiets verplaatst ontvangt een fietsvergoe-"},{"id":"e8","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e9","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e10","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-952176e8187fc951aa2fc823","quote":"geregistreerd op 16 september 2014 onder het nummer 123377/CO/124)"},{"id":"e11","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-c4cff17a2a082e1f1c296475","quote":"1 juli 2014 en vervangt hoofdstuk 15 van de collectieve arbeidsovereen-"},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e14","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-9c80802500f02a3c75c49c3c","quote":"Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011"},{"id":"e15","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-b7fa779292bd989a25679cc1","quote":"Beeld van het Belgisch Staatsblad (pdf) van 11 oktober 2012"},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e17","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019"},{"id":"e18","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f0ca026f5264d89acb617943","quote":"§ 2. Deze collectieve arbeidsovereenkomst vervangt de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de tegemoetkoming in de reiskosten (registratienummer : 123377/CO/124)."},{"id":"e19","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-1e2cfa2094d9c720769c7c00","quote":"Beeld van het Belgisch Staatsblad (pdf) van 7 oktober 2020"},{"id":"e20","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-86ce34c41bf059fa55b0816c","quote":"Art. 5. Voor zover de werkelijke totale afstand die per dag wordt"},{"id":"e21","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-86ce34c41bf059fa55b0816c","quote":"afgelegd minstens 10 km bedraagt, is de mobiliteitsvergoeding ver-"},{"id":"e22","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-86ce34c41bf059fa55b0816c","quote":"schuldigd voor alle werkelijk afgelegde kilometers."},{"id":"e23","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-0aa82286abc791a91a873144","quote":"Art. 4. De terugbetaling van de reiskosten gebeurt vanaf de eerste"},{"id":"e24","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"De werkgever is echter vrijgesteld van de betaling van de tussenkomsten indien de werkelijke totale afstand die die per dag wordt afgelegd minder dan 10 km bedraagt."},{"id":"e25","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"Deze vrijstelling geldt niet voor de terugbetaling van de reiskosten :"},{"id":"e26","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"- voor de verplaatsingen met de trein;"},{"id":"e27","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"- wanneer de werkgever geen collectief vervoer organiseert en wanneer de arbeider zich op vraag van de werkgever met zijn eigen vervoermiddel van bij hem thuis rechtstreeks naar de mobiele bouwplaats moet verplaatsen."},{"id":"e28","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"In afwijking op artikel 35 van deze collectieve arbeidsovereenkomst, treedt het vorige lid, laatste streepje, in werking op 1 januari 2012."}],"actor":{"text":"PC 124 employers of workers commuting between home and the registered office or place of work.","evidenceIds":["e1","e2"]},"action":{"text":"HISTORICAL rule (2011 text from 1 January 2011, continued by the 2014 agreement until 30 November 2019): had to contribute to commuting costs: reimbursement of travel costs based on rail tariffs when the worker travels by own means, plus a mobility allowance, which is also due when travelling in an employer-provided vehicle (for the 10 km minimum per day, see the conditions and exceptions).","evidenceIds":["e2","e3"]},"conditions":[{"text":"Workers travel by their own means unless the employer provides a vehicle.","evidenceIds":["e1"]},{"text":"With an employer vehicle, travel-cost reimbursement covers home to pick-up point, and the mobility allowance covers the whole trajectory; the pick-up point is agreed at company level.","evidenceIds":["e4","e5"]},{"text":"From 1 July 2014 (2014 agreement, arts. 4 and 5): the mobility allowance is due only if the actual total distance travelled per day is at least 10 km, and then for all kilometres actually travelled; the reimbursement of travel costs is due from the first kilometre.","evidenceIds":["e20","e21","e22","e23"]}],"exceptions":[{"text":"Until 30 June 2014 (art. 30, § 3, of the 2011 text): the employer was exempt from the interventions when the actual total distance travelled per day was below 10 km; this exemption did not apply to the reimbursement of travel costs for train travel nor, from 1 January 2012, where the employer organises no collective transport and the worker must travel at the employer's request with his own means directly from home to the mobile site.","evidenceIds":["e24","e25","e26","e27","e28"]}],"timing":[{"text":"The 2011 agreement entered into force on 1 January 2011 (art. 35); the royal decree of 20 September 2012 making it generally binding was published in the Gazette of 11 October 2012, so under art. 32 of the Act of 5 December 1968 its general binding effect runs from 11 October 2011 at the earliest. Before that date it bound the signatory organisations and their member employers (art. 19); its effect on other PC 124 employers in that period (art. 26) was not established.","evidenceIds":["e14","e15","e12","e13","e16"]},{"text":"Art. 30 of the agreement of 13 October 2011 (chapter XV) applied until 30 June 2014. From 1 July 2014 art. 11 of the PC 124 agreement of 12 June 2014 on travel costs (123377/CO/124) replaces chapter 15 of the 2011 agreement, and art. 2 of the 2014 agreement repeats the employer contribution (rail-tariff based reimbursement plus mobility allowance, also with an employer vehicle, and the pick-up point rule) and adds that a worker travelling by bicycle receives a bicycle allowance instead of both. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition), which reproduces it with its scales as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014.","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13"]},{"text":"The 2014 agreement applied until 30 November 2019: the agreement of 30 September 2019 (156421/CO/124) enters into force on 1 December 2019 (art. 12, § 1) and replaces the agreement of 12 June 2014 (art. 12, § 2). It was made generally binding by the royal decree of 6 September 2020 (Gazette of 7 October 2020), less than one year after 1 December 2019, so under art. 32 from 1 December 2019.","evidenceIds":["e17","e18","e19","e12","e13"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter XV (art. 30 and annexes 1 to 4) was replaced from 1 July 2014 by the travel agreement of 12 June 2014 (see timing), itself replaced from 1 December 2019.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Change 2026-12-08: the stale limitation was completed. The archive shows that chapter 15 of this agreement (art. 30 and the scales in annexes 1 to 4) was replaced from 1 July 2014 by the PC 124 agreement of 12 June 2014 on travel costs (pc124-cao-2014-06-12-travel-costs, 123377/CO/124, art. 11), which was itself replaced by the agreement of 30 September 2019 (pc124-cao-2019-09-30-travel, art. 12, § 2; amended in 2023 and 2026). This proposition therefore records the 2011 wording and amounts as history only; the rule and amounts in force must be read from the later agreements and were not compared in this check.","Follow-up 2026-12-09: historical text only; do not use as the current rule. The current rule is art. 2 of the PC 124 travel agreement of 30 September 2019 (pc124-cao-2019-09-30-travel): lk-940116fc-c2fe-44fd-b947-c654e43af560; the mobility allowance itself is in lk-110377b1-8485-4e3d-a7bd-856be708a419, the bicycle allowance that replaces both in lk-1983b488-67dc-458e-af80-61a4e74a59df. Travel: the agreement of 12 June 2014 (123377/CO/124; made generally binding by the royal decree of 10 April 2015, Gazette of 6 May 2015, now archived as pc124-travel-cao-binding-2015-04-10) was replaced from 1 December 2019 by the agreement of 30 September 2019 (156421/CO/124), generally binding by the archived royal decree of 6 September 2020 (lk-184a284d-0122-40b1-b4f1-5dfc6732683f); it was amended by the agreement of 26 June 2023 (181686/CO/124, generally binding by the archived royal decree of 1 September 2024, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9) and by the agreement of 5 February 2026 (198496/CO/124), for which no binding royal decree is archived (the French posting sheet of 13 October 2026, guidance, says binding force was requested).","Follow-up 2026-12-10: the royal decree of 10 April 2015 making the travel agreement of 12 June 2014 (123377/CO/124) generally binding is now archived as pc124-travel-cao-binding-2015-04-10 (Gazette of 6 May 2015, second edition, pages 24712 to 24721) and was read; a timing entry quoting it, art. 11 of the annexed agreement and art. 32 of the Act of 5 December 1968 was added, and the statement that no binding decree is archived was corrected. Art. 2 of the annexed text was quoted for the 2014 wording, and arts. 4 and 5 for the first kilometre and the 10 km minimum. The effective date from 1 July 2014 is this reader's application of art. 32, to be confirmed. The 2014 agreement is itself history from 1 December 2019 (see the follow-up of 2026-12-09).","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: title, action and timing now show that the 2011 text is historical, with its start and the end of the 2014 agreement."]}
```

## lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260

- inputSha256: `eefe66ec3fc3b12202f7bbeb4104a32fb7257802d4602b63357272c8c826b693`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-5f7be50f40f1a0ddca275855 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-150b85320014a83cf4898dfc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-605abf84e2d27269a214178b (context), pc124-travel-cao-binding-2015-04-10/p-2c36695fa71be414be30c851 (context), pc124-travel-cao-binding-2015-04-10/p-24ff730dd2565320c7e476ad (cited), pc124-travel-cao-binding-2015-04-10/p-0aa82286abc791a91a873144 (cited), pc124-travel-cao-binding-2015-04-10/p-d9f4596174759da3571e8d14 (context), pc124-travel-cao-binding-2015-04-10/p-86ce34c41bf059fa55b0816c (cited), pc124-travel-cao-binding-2015-04-10/p-f9690e14723a534efa59fd75 (context), pc124-cao-2016-02-11-travel-baremas/p-8d994aa9657e5de7c9726964 (context), pc124-cao-2016-02-11-travel-baremas/p-92c5224ff56643e9da7c8f5c (cited), pc124-cao-2016-02-11-travel-baremas/p-9b9e9ab7b1f1726c8ca23618 (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (context), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (cited), pc124-travel-cao-binding-2015-04-10/p-67b327980df3f5b98664e477 (context), pc124-travel-cao-binding-2015-04-10/p-299fe52dcba03a63b09da961 (context), pc124-travel-cao-binding-2015-04-10/p-c4cff17a2a082e1f1c296475 (cited), pc124-travel-cao-binding-2015-04-10/p-410d04a0d55473da687e6bcd (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2df1826967734ad49ebf559c (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-9c80802500f02a3c75c49c3c (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-68550cecf3f2c69f0b4e8c77 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-bc9109a6b689bfcb9933c61f (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-b7fa779292bd989a25679cc1 (cited), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-travel-cao-2019-binding-2020-09-06/p-49dfe9b21cff230147645817 (context), pc124-travel-cao-2019-binding-2020-09-06/p-f225974f6fee2172acb7043b (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f0ca026f5264d89acb617943 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-5b840e083428d4c78d360f4c (context), pc124-travel-cao-2019-binding-2020-09-06/p-47a0d51bd5e07fe4c6e6d87e (context), pc124-travel-cao-2019-binding-2020-09-06/p-1e2cfa2094d9c720769c7c00 (cited), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-099803f8e87e1387671a964d (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-07fb667b657e2a8c8f873841 (cited), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-fffa21a26c4704f4e255424a (cited), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-7c48a25a1e09b89e24e97084 (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-ffa9e9e9a8fcf59d39dde69f (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-352e75901ce936080c8738a4 (cited), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-e36143b882a0bbc66224ad4f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260","kind":"threshold","title":"PC 124 commuting allowances: actual kilometres and 10 km exemption (historical: 2011 text from 1 January 2011 to 30 June 2014)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"Het bedrag van de tussenkomsten van de werkgever wordt bepaald op basis van het aantal werkelijk afgelegde kilometers. De wijze en de modaliteiten van de berekening van de werkelijk afgelegde afstand, worden in overleg op ondernemingsniveau vastgesteld."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"Indien de berekeningswijze niet is vastgelegd op ondernemingsniveau of bij betwisting wordt het aantal te vergoeden kilometers bepaald met toepassing van de routeplanner Mappy"},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"De werkgever is echter vrijgesteld van de betaling van de tussenkomsten indien de werkelijke totale afstand die die per dag wordt afgelegd minder dan 10 km bedraagt."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"- voor de verplaatsingen met de trein;"},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"- wanneer de werkgever geen collectief vervoer organiseert en wanneer de arbeider zich op vraag van de werkgever met zijn eigen vervoermiddel van bij hem thuis rechtstreeks naar de mobiele bouwplaats moet verplaatsen."},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"treedt het vorige lid, laatste streepje, in werking op 1 januari 2012."},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"Voor verplaatsingen met de trein geldt ais werkelijk afgelegde afstand steeds het aantal kilometer vermeld op de treinkaart."},{"id":"e8","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-24ff730dd2565320c7e476ad","quote":"Art. 3. Het bedrag van de tussenkomsten van de werkgever wordt"},{"id":"e9","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-24ff730dd2565320c7e476ad","quote":"met toepassing van de routeplanner Mappy beschikbaar op het internet"},{"id":"e10","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-0aa82286abc791a91a873144","quote":"Art. 4. De terugbetaling van de reiskosten gebeurt vanaf de eerste"},{"id":"e11","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-86ce34c41bf059fa55b0816c","quote":"Art. 5. Voor zover de werkelijke totale afstand die per dag wordt"},{"id":"e12","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-86ce34c41bf059fa55b0816c","quote":"afgelegd minstens 10 km bedraagt, is de mobiliteitsvergoeding ver-"},{"id":"e13","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-92c5224ff56643e9da7c8f5c","quote":"Vanaf 1 februari 2016 met toepassing van de"},{"id":"e14","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-92c5224ff56643e9da7c8f5c","quote":"routeplanner Google Maps beschikbaar op het"},{"id":"e15","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e16","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e17","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-952176e8187fc951aa2fc823","quote":"geregistreerd op 16 september 2014 onder het nummer 123377/CO/124)"},{"id":"e18","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-c4cff17a2a082e1f1c296475","quote":"1 juli 2014 en vervangt hoofdstuk 15 van de collectieve arbeidsovereen-"},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e21","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-9c80802500f02a3c75c49c3c","quote":"Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011"},{"id":"e22","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-b7fa779292bd989a25679cc1","quote":"Beeld van het Belgisch Staatsblad (pdf) van 11 oktober 2012"},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e24","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019"},{"id":"e25","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f0ca026f5264d89acb617943","quote":"§ 2. Deze collectieve arbeidsovereenkomst vervangt de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de tegemoetkoming in de reiskosten (registratienummer : 123377/CO/124)."},{"id":"e26","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-1e2cfa2094d9c720769c7c00","quote":"Beeld van het Belgisch Staatsblad (pdf) van 7 oktober 2020"},{"id":"e27","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-07fb667b657e2a8c8f873841","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bij-\ndu 11 février 2016, reprise en annexe, conclue au sein de la Commission lage overgenomen collectieve arbeidsovereenkomst van 11 februari 2016,"},{"id":"e28","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-07fb667b657e2a8c8f873841","quote":"30640 MONITEUR BELGE — 27.02.2017 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e29","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-fffa21a26c4704f4e255424a","quote":"treerd op 7 april 2016 onder het nummer 132620/CO/124)"},{"id":"e30","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-352e75901ce936080c8738a4","quote":"Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op\nle 1er février 2016. 1 februari 2016."}],"actor":{"text":"PC 124 employers paying commuting reimbursements and mobility allowances.","evidenceIds":["e1"]},"action":{"text":"HISTORICAL rule (2011 text, until 30 June 2014; see timing for the 2014 agreement): had to calculate the contributions on actually travelled kilometres, with the method agreed at company level, or by the Mappy route planner when not agreed or disputed.","evidenceIds":["e1","e2"]},"conditions":[{"text":"For train journeys the distance is always the kilometres stated on the train ticket.","evidenceIds":["e7"]}],"exceptions":[{"text":"Until 30 June 2014: the employer is exempt where the actual total daily distance is under 10 km.","evidenceIds":["e3"]},{"text":"The exemption does not apply to travel-cost reimbursement for train journeys, nor where the employer organises no collective transport and asks the worker to travel with own means directly from home to the mobile site.","evidenceIds":["e4","e5"]}],"timing":[{"text":"The 2011 agreement entered into force on 1 January 2011 (art. 35); the royal decree of 20 September 2012 making it generally binding was published in the Gazette of 11 October 2012, so under art. 32 of the Act of 5 December 1968 its general binding effect runs from 11 October 2011 at the earliest. Before that date it bound the signatory organisations and their member employers (art. 19); its effect on other PC 124 employers in that period (art. 26) was not established.","evidenceIds":["e21","e22","e19","e20","e23"]},{"text":"The last exception (own means directly to mobile site) applies from 1 January 2012.","evidenceIds":["e6"]},{"text":"Art. 30 of the agreement of 13 October 2011 (chapter XV) applied until 30 June 2014. From 1 July 2014 art. 11 of the PC 124 agreement of 12 June 2014 on travel costs (123377/CO/124) replaces chapter 15 of the 2011 agreement, and the 2014 agreement changes the 10 km rule: art. 3 keeps actual kilometres, the company-level method and the Mappy route planner on dispute, art. 4 makes the travel-cost reimbursement due from the first kilometre, and art. 5 keeps the 10 km minimum only for the mobility allowance (due for all kilometres once the actual daily distance is at least 10 km). That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition), which reproduces it with its scales as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014.","evidenceIds":["e8","e9","e10","e11","e12","e15","e16","e17","e18","e19","e20"]},{"text":"From 1 February 2016 the PC 124 agreement of 11 February 2016 (132620/CO/124) replaces art. 3, second paragraph, of the 2014 agreement: on dispute or without a company-level method, kilometres are set with Mappy until 31 January 2016 and with Google Maps from 1 February 2016, taking the route actually travelled into account. That agreement was made generally binding by the royal decree of 20 January 2017 (Belgian Official Gazette of 27 February 2017, second edition), which reproduces it with its scales as its annex; it entered into force on 1 February 2016, more than a year before that publication, so under art. 32 of the Act of 5 December 1968 it is generally binding only from 27 February 2016. From 1 to 26 February 2016 it bound the signatory organisations and their member employers (art. 19); its effect on other PC 124 employers in that period (art. 26) was not established.","evidenceIds":["e13","e14","e27","e28","e29","e30","e19","e20","e23"]},{"text":"The 2014 agreement applied until 30 November 2019: the agreement of 30 September 2019 (156421/CO/124) enters into force on 1 December 2019 (art. 12, § 1) and replaces the agreement of 12 June 2014 (art. 12, § 2). It was made generally binding by the royal decree of 6 September 2020 (Gazette of 7 October 2020), less than one year after 1 December 2019, so under art. 32 from 1 December 2019.","evidenceIds":["e24","e25","e26","e19","e20"]}],"quantities":[{"text":"Actual total daily distance below 10 km.","evidenceIds":["e3"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter XV (art. 30 and annexes 1 to 4) was replaced from 1 July 2014 by the travel agreement of 12 June 2014 (see timing), itself replaced from 1 December 2019.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Change 2026-12-08: the stale limitation was completed. The archive shows that chapter 15 of this agreement (art. 30 and the scales in annexes 1 to 4) was replaced from 1 July 2014 by the PC 124 agreement of 12 June 2014 on travel costs (pc124-cao-2014-06-12-travel-costs, 123377/CO/124, art. 11), which was itself replaced by the agreement of 30 September 2019 (pc124-cao-2019-09-30-travel, art. 12, § 2; amended in 2023 and 2026). This proposition therefore records the 2011 wording and amounts as history only; the rule and amounts in force must be read from the later agreements and were not compared in this check.","Follow-up 2026-12-09: historical text only; do not use as the current rule. The current rules are art. 3 of the PC 124 travel agreement of 30 September 2019 (actual kilometres, method agreed at company level, Google Maps instead of Mappy on dispute): lk-ce83c28d-5293-42c2-acc3-f4278fcfb23c; and art. 5 § 1 (mobility allowance for all kilometres once the actual daily distance is at least 10 km): lk-110377b1-8485-4e3d-a7bd-856be708a419. Travel: the agreement of 12 June 2014 (123377/CO/124; made generally binding by the royal decree of 10 April 2015, Gazette of 6 May 2015, now archived as pc124-travel-cao-binding-2015-04-10) was replaced from 1 December 2019 by the agreement of 30 September 2019 (156421/CO/124), generally binding by the archived royal decree of 6 September 2020 (lk-184a284d-0122-40b1-b4f1-5dfc6732683f); it was amended by the agreement of 26 June 2023 (181686/CO/124, generally binding by the archived royal decree of 1 September 2024, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9) and by the agreement of 5 February 2026 (198496/CO/124), for which no binding royal decree is archived (the French posting sheet of 13 October 2026, guidance, says binding force was requested).","Follow-up 2026-12-10: the royal decree of 10 April 2015 making the travel agreement of 12 June 2014 (123377/CO/124) generally binding is now archived as pc124-travel-cao-binding-2015-04-10 (Gazette of 6 May 2015, second edition, pages 24712 to 24721) and was read; a timing entry quoting it, art. 11 of the annexed agreement and art. 32 of the Act of 5 December 1968 was added, and the statement that no binding decree is archived was corrected. This also corrects the reading of the 10 km exemption: from 1 July 2014 the travel-cost reimbursement is due from the first kilometre (art. 4) and only the mobility allowance keeps the 10 km minimum (art. 5); the exemption recorded here is now marked as applying until 30 June 2014. The limitation that Mappy might have been changed is settled: agreement 132620/CO/124 of 11 February 2016 (pc124-cao-2016-02-11-travel-baremas, made generally binding by the royal decree of 20 January 2017, Gazette of 27 February 2017, second edition, archived as pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20, so generally binding from 27 February 2016, see timing) switched to Google Maps from 1 February 2016, as the 2019 agreement also has. The effective date from 1 July 2014 is this reader's application of art. 32, to be confirmed. The 2014 agreement is itself history from 1 December 2019 (see the follow-up of 2026-12-09).","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: title, action and timing now show that the 2011 text is historical, with its start and the end of the 2014 agreement."]}
```

## lk-3b102188-c037-49c3-877b-2961aa4166af

- inputSha256: `930db8199aac8f115e604efce9a23529c2e3a26c13f0d94e977142b8be2a80f2`
- dependencyDigests: `{}`
- passages: pc124-cao-2022-05-12-basic-safety/p-7e145d9c047ccaa6c8c68ecc (context), pc124-cao-2022-05-12-basic-safety/p-a3992c388a5891f083792ca6 (cited), pc124-cao-2022-05-12-basic-safety/p-8a99ee7ae640a11384c9d707 (context), pc124-cao-2023-09-14-basic-safety/p-50257cbc9555c43d957381b9 (context), pc124-cao-2023-09-14-basic-safety/p-99c5c84c755036d3a3a3e8ba (cited), pc124-cao-2023-09-14-basic-safety/p-ed1ad95963db515084fc936c (cited), pc124-cao-2023-09-14-basic-safety/p-2726273ffb67ef35f507dc50 (context), pc124-cao-2023-09-14-basic-safety/p-4e9883341f0130ad1473d921 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), pc124-basic-safety-cao-binding-2024-02-21/p-cbf01bad75754215a5b5da84 (context), pc124-basic-safety-cao-binding-2024-02-21/p-f0e70de9983ded90a29997a0 (cited), pc124-basic-safety-cao-binding-2024-02-21/p-e8e6fbefd4eaab90e1499abd (cited), pc124-basic-safety-cao-binding-2024-02-21/p-d44663b779870467cbc263ea (cited), pc124-basic-safety-cao-binding-2024-02-21/p-e0359f6decdf1e23a8871772 (context), pc124-basic-safety-cao-binding-2024-02-21/p-dad394501340f0f18b9483f7 (context), pc124-basic-safety-cao-binding-2024-02-21/p-bc4991cfb8ef381c0eb2008e (cited), pc124-basic-safety-cao-binding-2024-02-21/p-6fe461a171376d6f6283c0a6 (context), pc124-basic-safety-cao-binding-2023-02-17/p-16f45454e1bbba0147a397d8 (context), pc124-basic-safety-cao-binding-2023-02-17/p-073fd42fb36d3093f47ed18f (cited), pc124-basic-safety-cao-binding-2023-02-17/p-08546f96345aea0ace976af8 (context), pc124-basic-safety-cao-binding-2023-02-17/p-e9ec1e765e8492caca75ca2b (cited), pc124-basic-safety-cao-binding-2023-02-17/p-a43633d23f1dcaf078e8eba9 (context), pc124-basic-safety-cao-binding-2023-02-17/p-7ef5f5aecb9df77b3b37590c (cited), pc124-basic-safety-cao-binding-2023-02-17/p-cafe608f19836975f51d89ce (context), royal-decree-2001-01-25/p-e5fae1dd03b7a050504d5ff7 (context), royal-decree-2001-01-25/p-919cede66e6cf5a677f21423 (cited), royal-decree-2001-01-25/p-c991d05c6ff8dd53b9f60246 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3b102188-c037-49c3-877b-2961aa4166af","kind":"exception","title":"PC 124 basic safety training: experience-based exemption narrowed to 5 years in the last 10 years from 15 April 2023","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-a3992c388a5891f083792ca6","quote":"indien ze het bewijs leveren dat"},{"id":"e2","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-a3992c388a5891f083792ca6","quote":"• ze in de afgelopen 15 jaar ten minste 5 jaar"},{"id":"e3","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-99c5c84c755036d3a3a3e8ba","quote":"Artikel 4. § 1. In artikel 6 van de cao van 12 mei"},{"id":"e4","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-99c5c84c755036d3a3a3e8ba","quote":"2022 wordt 3de bullet vervangen door volgende"},{"id":"e5","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-99c5c84c755036d3a3a3e8ba","quote":"ze in de afgelopen 10 jaar ten minste 5 jaar"},{"id":"e6","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-99c5c84c755036d3a3a3e8ba","quote":"ervaring in de bouwsector hebben opgedaan,"},{"id":"e7","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-ed1ad95963db515084fc936c","quote":"§ 2. Vanaf 15 april 2023 moeten de arbeiders"},{"id":"e8","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-ed1ad95963db515084fc936c","quote":"die aan de voorwaarden van de oude 3e bullet"},{"id":"e9","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-ed1ad95963db515084fc936c","quote":"voldeden (5 jaar binnen 15 jaar), maar niet aan de"},{"id":"e10","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-ed1ad95963db515084fc936c","quote":"nieuwe voorwaarde (5 jaar binnen 10 jaar), een"},{"id":"e11","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-ed1ad95963db515084fc936c","quote":"basisveiligheidsopleiding volgen."},{"id":"e12","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-a3992c388a5891f083792ca6","quote":"• ze reeds in het bezit zijn van een geldig VCA-"},{"id":"e13","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-4e9883341f0130ad1473d921","quote":"Artikel7. Deze overeenkomst wordt gesloten voor"},{"id":"e14","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-4e9883341f0130ad1473d921","quote":"onbepaalde duur. Zij treedt in werking op 15 april"},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e18","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-f0e70de9983ded90a29997a0","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 14 september 2023"},{"id":"e19","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-d44663b779870467cbc263ea","quote":"Publicatie van 6 maart 2024"},{"id":"e20","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-e8e6fbefd4eaab90e1499abd","quote":"(Overeenkomst geregistreerd op 31 oktober 2023 onder het nummer 183496/CO/124)"},{"id":"e21","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-bc4991cfb8ef381c0eb2008e","quote":"Zij treedt in werking op 15 april 2023."},{"id":"e22","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-073fd42fb36d3093f47ed18f","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e23","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-e9ec1e765e8492caca75ca2b","quote":"Publicatie van 24 april 2023"},{"id":"e24","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-7ef5f5aecb9df77b3b37590c","quote":"Zij treedt in werking op 1 april 2022."},{"id":"e25","sourceId":"royal-decree-2001-01-25","passageId":"p-919cede66e6cf5a677f21423","quote":"§ 2. De werknemers die werkzaamheden uitvoeren op een tijdelijke of mobiele bouwplaats worden vermoed te\nbeschikken over de in dit artikel bedoelde basisveiligheidsopleiding"},{"id":"e26","sourceId":"royal-decree-2001-01-25","passageId":"p-919cede66e6cf5a677f21423","quote":"1° ofwel beschikken zij over een attest waaruit blijkt dat zij de kennis bedoeld in § 1 hebben verworven door het\nvolgen van een andere opleiding;"},{"id":"e27","sourceId":"royal-decree-2001-01-25","passageId":"p-919cede66e6cf5a677f21423","quote":"2° ofwel kunnen zij aantonen dat zij in de afgelopen tien jaar tenminste vijf jaar ervaring hebben verworven"},{"id":"e28","sourceId":"royal-decree-2001-01-25","passageId":"p-919cede66e6cf5a677f21423","quote":"door het uitvoeren van werkzaamheden op een tijdelijke of mobiele bouwplaats."}],"actor":{"text":"PC 124 worker relying on construction experience to meet the basic safety training obligation (third bullet of art. 6 of the CAO of 12 May 2022).","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Is treated as meeting the basic safety training obligation only with proof of at least 5 years of construction-sector experience in the last 10 years (previously 15 years).","evidenceIds":["e1","e2","e4","e5","e6"]},"conditions":[{"text":"Workers who met the old condition (5 years within 15) but not the new one (5 years within 10) must follow basic safety training from 15 April 2023.","evidenceIds":["e7","e8","e9","e10","e11"]},{"text":"Other exemption routes in art. 6 (for example a valid VCA certificate) are not changed by this amendment.","evidenceIds":["e12"]},{"text":"Law that applies alongside, royal decree of 25 January 2001, art. 50bis, § 2 (in force 15 April 2023): a worker is presumed to have the basic safety training with a certificate showing that the knowledge was acquired through another training, or on showing at least five years of experience in the last ten years from work on a temporary or mobile site. The agreement speaks more broadly of experience in the construction sector.","evidenceIds":["e25","e26","e27","e28","e5","e6"]}],"timing":[{"text":"Amending CAO concluded for an indefinite period, in force from 15 April 2023.","evidenceIds":["e13","e14"]},{"text":"Binding force of the amendment: the agreement of 14 September 2023 (183496/CO/124) was made generally binding by the royal decree of 21 February 2024 (art. 1), published in the Belgian Official Gazette of 6 March 2024. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement started on 15 April 2023, less than a year before 6 March 2024, so it is generally binding from 15 April 2023 for all employers and workers within its scope (art. 31).","evidenceIds":["e18","e19","e20","e21","e15","e16","e17"]},{"text":"Binding force of the amended agreement: the agreement of 12 May 2022 (174204/CO/124), with the earlier condition of 5 years within 15, entered into force on 1 April 2022 and was made generally binding by the royal decree of 17 February 2023, published in the Belgian Official Gazette of 24 April 2023; because of the one-year limit of art. 32 it is generally binding only from 24 April 2022.","evidenceIds":["e22","e23","e24","e15","e16"]}],"quantities":[{"text":"At least 5 years of experience within the last 10 years.","evidenceIds":["e5","e6"]}],"limitations":["Research package rq-be91b64ef67cfcf8cd15135bf9d16194 (p-99c5c84c755036d3a3a3e8ba, p-ed1ad95963db515084fc936c). Context: art. 6 of the CAO of 12 May 2022 (p-a3992c388a5891f083792ca6).","The royal decree of 7 April 2023 (arts. 50bis-50septies of the royal decree of 25 January 2001, in force 15 April 2023) sets the statutory basic safety training regime. Art. 50quinquies (p-b2a40388aa5d26d62593c74e) lets a collective agreement set the conditions for exempting workers who can show that they acquired the knowledge and skills in another way, without prejudice to art. 50bis, § 2; art. 50ter leaves stricter rules of a sector or undertaking in place. Art. 3 of the 2023 decree (p-6fe996fac710615354b96193) gave persons already active on temporary or mobile sites on 15 April 2023 until 15 April 2024 to have followed the training; how that period relates to art. 4, § 2, of the agreement, which requires the training from 15 April 2023, is not settled by the texts read. The royal decree of 2001 was read in a Justel text of 18 April 2023; later amendments were not checked.","The CAO of 19 March 2026 adds a 10-yearly refresher obligation that also applies to workers who meet the obligation via art. 6 (see the separate proposition on the refresher).","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The CAO of 12 May 2022 (174204/CO/124) was declared generally binding by royal decree of 17 February 2023 (archived as pc124-basic-safety-cao-binding-2023-02-17, Official Gazette 24 April 2023) and the amending CAO of 14 September 2023 (183496/CO/124) was declared generally binding by royal decree of 21 February 2024 (archived as pc124-basic-safety-cao-binding-2024-02-21, Official Gazette 6 March 2024). Evidence quotes come from the deposited copy, not from the Gazette text. For the dates of general binding force see timing.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6

- inputSha256: `f59aaaa3f202ee67905ec6d33ba1818f78e4ed1302d0b4894659c3d0d336fcea`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-508541dfef0bcab145f74053 (context), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-2061dc798424c68dab4aea1e (cited), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-927acc6d06ba78886a452eaf (cited), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-e9c2f6a1c2229f14cca7c263 (cited), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-5b6100036b3d0d1d1c13fd7a (cited), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-671451bbcf20e727765a0dca (context), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-477f740024154757ab82286e (context), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-40242da123239211dac8adde (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-178665fce925f4138e9727f4 (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-820b1d019443bbba5e87a059 (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-6a0595aee902b3ef6999339c (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-7de17f325e2ea96aa16445cd (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-415354cbf074d458b1e3f21e (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-22fe59e43e635d93bfd91e50 (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-e63ae39aa7295325930e6aa1 (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-a3ca05d5aa8a8962789d71f2 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6","kind":"financial","title":"PC 124: Constructiv recovers legal indemnities from the employer above 24 days of bad-weather or economic temporary unemployment, frost periods excluded (CAO 5 February 2026 art. 15)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-2061dc798424c68dab4aea1e","quote":"Artil<el 15. § 1. Onverminderd de bepalingen"},{"id":"e2","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-2061dc798424c68dab4aea1e","quote":"bepaald, de terugbetaling van de bij artikel 13"},{"id":"e3","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-2061dc798424c68dab4aea1e","quote":"bedoelde wettelijke vergoedingen (of het"},{"id":"e4","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-2061dc798424c68dab4aea1e","quote":"gedeelte van de vergoedingen-bouw dat"},{"id":"e5","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-2061dc798424c68dab4aea1e","quote":"a) Er zijn wettelijke vergoedingen toegekend"},{"id":"e6","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-2061dc798424c68dab4aea1e","quote":"werkloosheid ingevolge weerverlet (in de 6-"},{"id":"e7","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-927acc6d06ba78886a452eaf","quote":"b) Er zijn wettelijl<e vergoedingen toegekend"},{"id":"e8","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-927acc6d06ba78886a452eaf","quote":"werkloosheid wegens gebrek aan werk om"},{"id":"e9","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-927acc6d06ba78886a452eaf","quote":"Bij de berekening van deze drempels wordt"},{"id":"e10","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-927acc6d06ba78886a452eaf","quote":"vorstperiodes of periodes van blijvende sneeuw"},{"id":"e11","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-927acc6d06ba78886a452eaf","quote":"blijvende sneeuw worden niet teruggevorderd."},{"id":"e12","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-e9c2f6a1c2229f14cca7c263","quote":"§ 2. Voor de arbeiders die houder zijn van een"},{"id":"e13","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-e9c2f6a1c2229f14cca7c263","quote":"vergoedingen (als gedeelte van de vergoeding-"},{"id":"e14","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-e9c2f6a1c2229f14cca7c263","quote":"a) Voor de eerste 24 dagen tijdelijke"},{"id":"e15","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-e9c2f6a1c2229f14cca7c263","quote":"b) Voor de eerste 24 dagen tijdelijl<e"},{"id":"e16","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-5b6100036b3d0d1d1c13fd7a","quote":"§ 3. Voor de arbeiders die niet bedoeld zijn"},{"id":"e17","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-5b6100036b3d0d1d1c13fd7a","quote":"voor alle dagen tijdelijke werkloosheid"},{"id":"e18","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-5b6100036b3d0d1d1c13fd7a","quote":"60ste dag), ook al werd slechts één van de twee"},{"id":"e19","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-5b6100036b3d0d1d1c13fd7a","quote":"15 €/dag vanaf de 36ste t.e.m. de 44ste dag:"},{"id":"e20","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-5b6100036b3d0d1d1c13fd7a","quote":"30 €/dag vanaf de 45ste t.e.m. de 60ste dag."},{"id":"e21","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-40242da123239211dac8adde","quote":"Ze treedt in werking op 1 oktober 2025 en houdt"},{"id":"e22","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-40242da123239211dac8adde","quote":"op van kracht te zijn op 30 september 2027."},{"id":"e23","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-40242da123239211dac8adde","quote":"(registratienummer 181715/CO/124) op."},{"id":"e24","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-820b1d019443bbba5e87a059","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 5 februari 2026"},{"id":"e25","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-7de17f325e2ea96aa16445cd","quote":"Inhoudstafel van 12 november 2026"},{"id":"e26","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-6a0595aee902b3ef6999339c","quote":"(Overeenkomst geregistreerd op 7 april 2026 onder het nummer 199120/CO/124)"},{"id":"e27","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-e63ae39aa7295325930e6aa1","quote":"Ze treedt in werking op 1 oktober 2025 en houdt op van kracht te zijn op 30 september 2027."},{"id":"e28","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e29","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e30","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e31","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"PC 124 employer that put workers on temporary unemployment during the current service year.","evidenceIds":["e1"]},"action":{"text":"Must reimburse Constructiv the legal indemnities (art. 13; paid alone or as part of the construction allowance) paid by the payment institutions, once one or both 24-day thresholds are exceeded.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Thresholds: legal indemnities granted for more than 24 days of temporary unemployment due to bad weather, or for more than 24 days for economic reasons (6-day week).","evidenceIds":["e5","e6","e7","e8"]},{"text":"Workers holding a valid \"rechthebbende\" legitimation card: recovery of the legal-indemnity part of the construction allowance for the first 24 days of the category whose threshold is exceeded.","evidenceIds":["e12","e13","e14","e15"]},{"text":"Other workers: recovery for all days of bad-weather and economic temporary unemployment (up to the 60th day), even if only one of the two thresholds is exceeded.","evidenceIds":["e16","e17","e18"]}],"exceptions":[{"text":"Legal indemnities paid for frost or persistent-snow periods (art. 2) do not count towards the thresholds and are not recovered.","evidenceIds":["e9","e10","e11"]}],"timing":[{"text":"Fixed-term CAO in force from 1 October 2025 to 30 September 2027; it abrogates the CAO of 26 June 2023 (181715/CO/124) from 1 October 2025.","evidenceIds":["e21","e22","e23"]},{"text":"Binding force: the agreement of 5 February 2026 (199120/CO/124) was made generally binding by the royal decree of 22 October 2026 (art. 1), published in the Belgian Official Gazette of 12 November 2026. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement started on 1 October 2025, more than a year before 12 November 2026, so it is generally binding only from 12 November 2025, for all employers and workers within its scope (art. 31). From 1 October to 11 November 2025 it bound the signatory organisations and their member employers (art. 19); its effect on other PC 124 employers in that period (art. 26) was not established.","evidenceIds":["e24","e25","e26","e27","e28","e29","e30","e31"]}],"quantities":[{"text":"24-day thresholds; for non-card-holders with economic unemployment, a surcharge of EUR 15 per day for days 36-44 and EUR 30 per day for days 45-60.","evidenceIds":["e5","e7","e19","e20"]}],"limitations":["Research package rq-53a2e2a5a315944b9ae73fd50877a856 (p-2061dc798424c68dab4aea1e, p-927acc6d06ba78886a452eaf, p-e9c2f6a1c2229f14cca7c263, p-5b6100036b3d0d1d1c13fd7a, p-40242da123239211dac8adde). Index labels \"Art. 14\" are mechanical; the text is art. 15.","Reading of § 2 (card holders, first 24 days) together with art. 12 (days 25-60 of the construction allowance) as a combined recovery from day 1 once the threshold is passed is an interpretation to verify with Constructiv.","The replaced CAO of 26 June 2023 (181715/CO/124) is not archived in the repository. \"Service year\" (dienstjaar) is Constructiv's year running 1 October-30 September (see art. 7 § 2 of this CAO); this reading of the term was not separately verified.","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The CAO of 5 February 2026 on supplementary unemployment allowances (199120/CO/124) was declared generally binding by royal decree of 22 October 2026 (archived as pc124-supplementary-unemployment-cao-binding-2026-10-22, Official Gazette 12 November 2026), whose annex reproduces the agreement. Evidence quotes come from the deposited copy, not from the Gazette text. The agreement is generally binding from 12 November 2025 (see timing).","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-56637bd9-12f9-4482-8997-b5c8009cb75e

- inputSha256: `e891238d8007d1cd4605d1268cdf26f39d439f5df41fe2679e6c3a3eea0252ed`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-03-19-safety-refresher/p-0a46e497f255a8a6d76c7e5d (context), pc124-cao-2026-03-19-safety-refresher/p-0de4de82c43787c4fa7cfe2a (cited), pc124-cao-2026-03-19-safety-refresher/p-0456e8ae4afacef362f6435f (cited), pc124-cao-2026-03-19-safety-refresher/p-5de3a6555acf30cc909a9f7a (cited), pc124-safety-cao-binding-2026-09-03/p-580f556e467b26436cc9acf9 (context), pc124-safety-cao-binding-2026-09-03/p-0ab7eb48116467c2e3840ec6 (cited), pc124-safety-cao-binding-2026-09-03/p-a794b47587c4b1359a0ba1e0 (context), pc124-safety-cao-binding-2026-09-03/p-09950557de83032859c83924 (cited), pc124-safety-cao-binding-2026-09-03/p-5dabd3bbccf46c2a792afb9f (context), pc124-safety-cao-binding-2026-09-03/p-c5490138f5b76d2b59951341 (cited), pc124-safety-cao-binding-2026-09-03/p-49ad5a807ce57d98bbe5bb28 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-56637bd9-12f9-4482-8997-b5c8009cb75e","kind":"definition","title":"PC 124 safety refresher: at least 8 hours (half general prevention, half welfare or job-specific risks); a new VCA diploma also counts","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-0de4de82c43787c4fa7cfe2a","quote":"§ 4. Het behalen van een nieuw VCA-diploma"},{"id":"e2","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-0de4de82c43787c4fa7cfe2a","quote":"geldt eveneens als alternatief voor de verplichte"},{"id":"e3","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-0de4de82c43787c4fa7cfe2a","quote":"opfrissing van de (basis)veiligheidsopleiding"},{"id":"e4","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-0de4de82c43787c4fa7cfe2a","quote":"overeenkomst bedoelde herhalingsopleiding"},{"id":"e5","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-0de4de82c43787c4fa7cfe2a","quote":"duurt minstens 8 uur. Ze zal voor de helft"},{"id":"e6","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-0de4de82c43787c4fa7cfe2a","quote":"belangrijkste algemene preventiemaatregelen"},{"id":"e7","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-0de4de82c43787c4fa7cfe2a","quote":"en voor de andere helft aan thema's die zijn"},{"id":"e8","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-0de4de82c43787c4fa7cfe2a","quote":"opgenomen in de welzijnswetgeving of te maken"},{"id":"e9","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-0de4de82c43787c4fa7cfe2a","quote":"hebben met de risico's van het specifiek"},{"id":"e10","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-0456e8ae4afacef362f6435f","quote":"het opstellen van de inhoud van een half"},{"id":"e11","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-5de3a6555acf30cc909a9f7a","quote":"Artlkel 5. Deze overeenkomst wordt gesloten"},{"id":"e12","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-5de3a6555acf30cc909a9f7a","quote":"1 april 2026. Zij is onderworpen aan dezelfde"},{"id":"e13","sourceId":"pc124-safety-cao-binding-2026-09-03","passageId":"p-0ab7eb48116467c2e3840ec6","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen."},{"id":"e14","sourceId":"pc124-safety-cao-binding-2026-09-03","passageId":"p-09950557de83032859c83924","quote":"Publicatie van 28 september 2026"},{"id":"e15","sourceId":"pc124-safety-cao-binding-2026-09-03","passageId":"p-c5490138f5b76d2b59951341","quote":"Zij treedt in werking op 1 april 2026."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"PC 124 worker subject to the 10-yearly safety refresher (art. 11/1 of the CAO of 12 May 2022 as inserted in 2026).","evidenceIds":["e1","e4"]},"action":{"text":"Meets the refresher obligation by a refresher course of at least 8 hours, or alternatively by obtaining a new VCA diploma.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Half of the course refreshes the most important general prevention measures; the other half covers themes from welfare legislation or risks of the specific occupation.","evidenceIds":["e5","e6","e7","e8","e9"]},{"text":"The Constructiv management committee drafts the content of a half-day of the course and may vary it by sub-sector.","evidenceIds":["e10"]}],"timing":[{"text":"Amending CAO concluded for an indefinite period, in force from 1 April 2026.","evidenceIds":["e11","e12"]},{"text":"General binding force: the agreement (199090/CO/124) was made generally binding by the royal decree of 3 September 2026 (Belgian Official Gazette of 28 September 2026), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 April 2026, less than a year before 28 September 2026, so it is generally binding from 1 April 2026.","evidenceIds":["e13","e14","e15","e16"]}],"quantities":[{"text":"Minimum 8 hours.","evidenceIds":["e5"]}],"limitations":["Research package rq-aa37315d9354a7e3b19d752c876ba375 (p-0de4de82c43787c4fa7cfe2a). Art. 11/2 § 2 (p-0456e8ae4afacef362f6435f) is context.","Validity period of a VCA diploma and recognition of refresher providers were not read.","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The amending CAO of 19 March 2026 (199090/CO/124) was declared generally binding by royal decree of 3 September 2026 (archived as pc124-safety-cao-binding-2026-09-03, Official Gazette 28 September 2026), whose annex reproduces the agreement. The amended CAO of 12 May 2022 was declared generally binding by royal decree of 17 February 2023 (archived as pc124-basic-safety-cao-binding-2023-02-17, Official Gazette 24 April 2023); it entered into force on 1 April 2022, more than a year earlier, so under art. 32 of the Act of 5 December 1968 it is generally binding from 24 April 2022. Evidence quotes come from the deposited copy, not from the Gazette text; the start of the general binding force is in the timing claims.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-5c39045c-33e8-425e-9bf5-6930d5531c70

- inputSha256: `12ea430cf4bdc04ebdee0de03a987a89d80dcd50dd542347bfb3db77dc4a3bc6`
- dependencyDigests: `{}`
- passages: pc124-cao-2025-10-28-rest-days-2026/p-614668f932fd2b12c3858033 (context), pc124-cao-2025-10-28-rest-days-2026/p-59b4db834bf4e76cc18fd38e (cited), pc124-cao-2025-10-28-rest-days-2026/p-88fe8ae9543b0cd815d1dcf4 (cited), pc124-cao-2025-10-28-rest-days-2026/p-0219c10de99ece440716d7c0 (cited), pc124-cao-2025-10-28-rest-days-2026/p-055670c3c6fffe4e4de0a93b (context), pc124-cao-2025-10-28-rest-days-2026/p-727c9d178eacf98d951a0113 (cited), pc124-cao-2025-10-28-rest-days-2026/p-07eb2cd67a2076f555a9aba0 (context), pc124-cao-2025-10-28-rest-days-2026/p-efab1d46acad19e07d9efa8c (context), pc124-cao-2025-10-28-rest-days-2026/p-dad0d0d609ca2e400bb7eab3 (cited), pc124-rest-days-cao-binding-2026-03-05/p-ca6ad86ad4b9023c526ab096 (context), pc124-rest-days-cao-binding-2026-03-05/p-46f9a1f20e8aa686bf6380fc (cited), pc124-rest-days-cao-binding-2026-03-05/p-0920d4583f58b258014450e4 (context), pc124-rest-days-cao-binding-2026-03-05/p-2ce1eef9587b705d2cb86c02 (cited), pc124-rest-days-cao-binding-2026-03-05/p-c6c7fdb63a753135a21b9d90 (context), pc124-rest-days-cao-binding-2026-03-05/p-dd4a6679fe7e0795e1d0a49a (cited), pc124-rest-days-cao-binding-2026-03-05/p-f9c76f696e1c979aa01c24ce (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5c39045c-33e8-425e-9bf5-6930d5531c70","kind":"deadline","title":"PC 124 rest days 2026 in Brussels: regime chosen by written union agreement by 1 December 2025 or employer decision posted before 15 December 2025","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-59b4db834bf4e76cc18fd38e","quote":"\"Artikel 2/2. Wanneer voor de rustdagen voor"},{"id":"e2","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-59b4db834bf4e76cc18fd38e","quote":"2026 het toepasselijke regime op"},{"id":"e3","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-59b4db834bf4e76cc18fd38e","quote":"ondernemingsvlak moet bepaald worden,"},{"id":"e4","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-59b4db834bf4e76cc18fd38e","quote":"III Indien er een syndicale afvaardiging"},{"id":"e5","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-88fe8ae9543b0cd815d1dcf4","quote":"samen in een schriftelijk akkoord met de"},{"id":"e6","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-88fe8ae9543b0cd815d1dcf4","quote":"1 december 2025;"},{"id":"e7","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-88fe8ae9543b0cd815d1dcf4","quote":"III Is er geen syndicale afvaardiging of bij gebrek"},{"id":"e8","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-88fe8ae9543b0cd815d1dcf4","quote":"aan akkoord met de syndicale afvaardiging,"},{"id":"e9","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-88fe8ae9543b0cd815d1dcf4","quote":"beslist de werkgever voor 15 december 2025"},{"id":"e10","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-88fe8ae9543b0cd815d1dcf4","quote":"en een bericht met deze beslissing wordt in"},{"id":"e11","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-88fe8ae9543b0cd815d1dcf4","quote":"de lokalen van de onderneming aangeplakt"},{"id":"e12","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-88fe8ae9543b0cd815d1dcf4","quote":"ID De werkgever stelt Constructiv in kennis van"},{"id":"e13","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-727c9d178eacf98d951a0113","quote":"gelegen in het Brussels Gewest, van de"},{"id":"e14","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-0219c10de99ece440716d7c0","quote":"is gesloten voor een bepaalde duur. Ze treedt in"},{"id":"e15","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-0219c10de99ece440716d7c0","quote":"werking op 1januari 2026 en houdt op van kracht"},{"id":"e16","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-0219c10de99ece440716d7c0","quote":"te zijn op 31 december 2026."},{"id":"e17","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-dad0d0d609ca2e400bb7eab3","quote":"Deze collectieve arbeidsovereenkomst is Cette convention collective de travail s'applique\neveneens van toepassing op de uitzendkrachten également aux intérimaires occupés par une\ntewerkgesteld bij een onderneming bedoeld in entreprise visée à l'alinéa 1er et aux agences\nhet 1e lid, en op het uitzendkantoor dat hen ter d'intérim qui les mettent à disposition.\nbeschikking stelt."},{"id":"e18","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-0219c10de99ece440716d7c0","quote":"regime A en B bepaalt het Beheerscomité, B, le Comité de gestion, visé à l'article 21 des\nbedoeld in artikel 21 van de statuten van statuts de Constructiv, détermine les modalités\nConstructiv, de toepassingsmodaliteiten voor d'application pour les cas particuliers, tels\nqu'en cas de changement d'employeur, ainsi\nde bijzondere gevallen, zoals bij wijziging van\nque pour les intérimaires.\"\nwerkgever, en voor de uitzendkrachten.\""},{"id":"e19","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-0219c10de99ece440716d7c0","quote":"werking op 1januari 2026 en houdt op van kracht entre en vigueur le 1er janvier 2026 et expire le 31\nte zijn op 31 december 2026."},{"id":"e20","sourceId":"pc124-rest-days-cao-binding-2026-03-05","passageId":"p-46f9a1f20e8aa686bf6380fc","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 28 oktober 2025, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 10 februari 2022 betreffende de arbeidsduurvermindering (rustdagen 2026)."},{"id":"e21","sourceId":"pc124-rest-days-cao-binding-2026-03-05","passageId":"p-2ce1eef9587b705d2cb86c02","quote":"Publicatie van 17 maart 2026"},{"id":"e22","sourceId":"pc124-rest-days-cao-binding-2026-03-05","passageId":"p-dd4a6679fe7e0795e1d0a49a","quote":"Ze treedt in werking op 1 januari 2026 en houdt op van kracht te zijn op 31 december 2026."},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"PC 124 employer with establishment units in the Brussels-Capital Region (regime to be determined at company level). The amending agreement also applies to agency workers placed with such an undertaking and to the agency that places them (art. 1); for the allowance for the 2026 rest days that differ between regimes A and B, the Constructiv management committee sets the application rules for special cases, including agency workers (art. 5, § 5 of the 2022 agreement, added by art. 6).","evidenceIds":["e1","e2","e3","e13","e17","e18"]},"action":{"text":"Determines whether regime A or B applies to the 2026 rest days and informs Constructiv of the agreement or decision.","evidenceIds":["e1","e2","e3","e12"]},"conditions":[{"text":"With a union delegation: joint written agreement with the delegation by 1 December 2025.","evidenceIds":["e4","e5","e6"]},{"text":"Without a union delegation, or failing agreement with it: the employer decides before 15 December 2025 and posts a notice of the decision in the company premises before that date.","evidenceIds":["e7","e8","e9","e10","e11"]}],"timing":[{"text":"Deadlines: 1 December 2025 (union agreement); 15 December 2025 (employer decision and posting).","evidenceIds":["e6","e9"]},{"text":"Fixed-term CAO in force from 1 January 2026 to 31 December 2026.","evidenceIds":["e14","e15","e16"]},{"text":"General binding force: the agreement (196413/CO/124) was made generally binding by the royal decree of 5 March 2026 (Belgian Official Gazette of 17 March 2026), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2026, less than a year before 17 March 2026, so it is generally binding from 1 January 2026.","evidenceIds":["e20","e21","e22","e23"]}],"limitations":["Research package rq-8258f1c0c6c4911a49cc4a06e95a3413 (p-59b4db834bf4e76cc18fd38e, p-88fe8ae9543b0cd815d1dcf4).","The text gives no default regime for a Brussels employer that fails to decide, unlike the opt-out article 2/1 of the same agreement, under which the regime of art. 2 applies 'Bij gebrek aan akkoord of beslissing' (see lk-05eeba3d). This is a gap in one text, not a conflict between legal sources; the 2027 agreement repeats it (lk-29269499). Constructiv's guidance on the point was not searched. The gap is recorded in the open-question register as Q-3da18fd8-1110-4e3f-9ea7-eba0e267d95c: absent a legal instrument the default is unknown, and the company's administrator records the regime it applies as its own unvalidated value.","Covers only rest days for 2026 (amendment of the CAO of 10 February 2022 on reduction of working time, 172954/CO/124). Rest days for 2027-2028 are governed by the separate CAO of 2 July 2026 (archived as pc124-cao-2026-07-02-rest-days), not read here.","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The CAO of 28 October 2025 (196413/CO/124) was declared generally binding by royal decree of 5 March 2026 (archived as pc124-rest-days-cao-binding-2026-03-05, Official Gazette 17 March 2026), whose annex reproduces the agreement. Evidence quotes come from the deposited copy, not from the Gazette text; the start of the general binding force is in the timing claims.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","LR5 improvement 2026-12-11: added the coverage of agency workers and the placing agency (art. 1) to the actor and linked open question Q-3da18fd8-1110-4e3f-9ea7-eba0e267d95c.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","The deadlines of December 2025 fall before the start of the amending agreement on 1 January 2026 and before the publication of the binding royal decree on 17 March 2026, and have passed. Whether they bound employers not bound by the agreement under art. 19 of the Act of 5 December 1968 is not settled by the texts read. The rule now serves to establish which regime an employer applied in 2026."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e19","e20","e21","e22","e23"],"note":"Art. 7: the amending agreement takes effect on 1 January 2026. The general binding force runs from the same date (royal decree of 5 March 2026, Gazette of 17 March 2026; art. 32 of the Act of 5 December 1968)."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e19"],"note":"Exclusive. Art. 7: the amending agreement ceases to have effect on 31 December 2026."},"verifiedOn":"2026-12-24"}}
```

## lk-77bda091-5e7d-4363-8746-dedbe7612fcc

- inputSha256: `c2dfa231dab7b726f54c25f0193f3886414ea1ed519d3c61bc5ec1332ec33687`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-03-19-wage-scales/p-88cb85192d6c6d462b3ebea6 (cited), pc124-cao-2026-03-19-wage-scales/p-079976db765c7d8375289568 (cited), pc124-cao-2026-03-19-wage-scales/p-1f48dd69719f144b2775c294 (context), pc124-cao-2026-03-19-wage-scales/p-f88a903671b318cb5bebb6b6 (cited), pc124-wage-scales-cao-binding-2026-09-15/p-9d4962d4f1f47897d048447e (context), pc124-wage-scales-cao-binding-2026-09-15/p-39be859d5fa10df36c3d8d33 (cited), pc124-wage-scales-cao-binding-2026-09-15/p-129446ddbf8be24ffa04c06a (context), pc124-wage-scales-cao-binding-2026-09-15/p-f2ccec3880456e06204156cf (cited), pc124-wage-scales-cao-binding-2026-09-15/p-075400cfd85e849c087911a7 (context), pc124-wage-scales-cao-binding-2026-09-15/p-119270b42376ae94f319fa92 (cited), pc124-wage-scales-cao-binding-2026-09-15/p-2cff09d857b9eee8915077a1 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-77bda091-5e7d-4363-8746-dedbe7612fcc","kind":"obligation","title":"PC 124 health surveillance during working time: time paid as working time and travel costs borne by the employer (art. 8/1 wage-scale CAO, from 1 April 2026)","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-03-19-wage-scales","passageId":"p-079976db765c7d8375289568","quote":"Artil<eL 3. Hoofdstuk 5 (Vaststelling van de"},{"id":"e2","sourceId":"pc124-cao-2026-03-19-wage-scales","passageId":"p-079976db765c7d8375289568","quote":"overeenkomst van 12 juni 2014 betreffende de"},{"id":"e3","sourceId":"pc124-cao-2026-03-19-wage-scales","passageId":"p-079976db765c7d8375289568","quote":"\"Artikel8/1. In overeenstemming met artikell.4-"},{"id":"e4","sourceId":"pc124-cao-2026-03-19-wage-scales","passageId":"p-079976db765c7d8375289568","quote":"11 van de Codex over het welzijn op het werk,"},{"id":"e5","sourceId":"pc124-cao-2026-03-19-wage-scales","passageId":"p-079976db765c7d8375289568","quote":"moet het gezondheidstoezicht op de arbeiders"},{"id":"e6","sourceId":"pc124-cao-2026-03-19-wage-scales","passageId":"p-079976db765c7d8375289568","quote":"plaatsvinden tijdens de arbeidstijd. De tijd die de"},{"id":"e7","sourceId":"pc124-cao-2026-03-19-wage-scales","passageId":"p-079976db765c7d8375289568","quote":"arbeider hieraan besteed wordt als arbeidstijd"},{"id":"e8","sourceId":"pc124-cao-2026-03-19-wage-scales","passageId":"p-079976db765c7d8375289568","quote":"bezoldigd en de verplaatsingskosten zijn ten"},{"id":"e9","sourceId":"pc124-cao-2026-03-19-wage-scales","passageId":"p-079976db765c7d8375289568","quote":"laste van de werkgever.\""},{"id":"e10","sourceId":"pc124-cao-2026-03-19-wage-scales","passageId":"p-f88a903671b318cb5bebb6b6","quote":"I<omsttreedt in werl<ing op 1 apri12026."},{"id":"e11","sourceId":"pc124-cao-2026-03-19-wage-scales","passageId":"p-f88a903671b318cb5bebb6b6","quote":"Zij heeft dezelfde geldigheidsduur en"},{"id":"e12","sourceId":"pc124-cao-2026-03-19-wage-scales","passageId":"p-88cb85192d6c6d462b3ebea6","quote":"arbeiders die zij tewerkstellen."},{"id":"e13","sourceId":"pc124-wage-scales-cao-binding-2026-09-15","passageId":"p-39be859d5fa10df36c3d8d33","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen."},{"id":"e14","sourceId":"pc124-wage-scales-cao-binding-2026-09-15","passageId":"p-f2ccec3880456e06204156cf","quote":"Publicatie van 7 oktober 2026"},{"id":"e15","sourceId":"pc124-wage-scales-cao-binding-2026-09-15","passageId":"p-119270b42376ae94f319fa92","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 april 2026."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"PC 124 employer, for the manual workers (arbeiders, under a contract of employment for manual workers) it employs (new art. 8/1 of the wage-scale CAO of 12 June 2014).","evidenceIds":["e1","e2","e3","e12"]},"action":{"text":"Has the health surveillance take place during working hours, pays the time spent as working time and bears the travel costs.","evidenceIds":["e5","e6","e7","e8","e9"]},"conditions":[{"text":"Stated as applying art. I.4-11 of the Code on well-being at work.","evidenceIds":["e3","e4"]}],"timing":[{"text":"In force from 1 April 2026, with the same validity and notice terms as the CAO of 12 June 2014 it amends.","evidenceIds":["e10","e11"]},{"text":"General binding force: the agreement (199089/CO/124) was made generally binding by the royal decree of 15 September 2026 (Belgian Official Gazette of 7 October 2026), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 April 2026, less than a year before 7 October 2026, so it is generally binding from 1 April 2026.","evidenceIds":["e13","e14","e15","e16"]}],"limitations":["Research package rq-6fd78c0403253c6e97708f1b385798fa (p-079976db765c7d8375289568). The assigned passage contains no wage table: the 2026 CAO inserts art. 8/1 (health surveillance) and replaces art. 10 (student minimum hourly wage EUR 16.000 from 1 April 2026, indexed each 1 July, on p-1f48dd69719f144b2775c294, outside this package). No wage-scale amounts are stated here.","Art. I.4-11 of the Code on well-being at work (the statutory basis) was not read; OCR renders it \"artikell.4-11\".","For Flie, medical-examination time should be recorded as paid working time and any travel as an employer cost.","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The amending CAO of 19 March 2026 (199089/CO/124) was declared generally binding by royal decree of 15 September 2026 (archived as pc124-wage-scales-cao-binding-2026-09-15, Official Gazette 7 October 2026), whose annex reproduces the agreement. Evidence quotes come from the deposited copy, not from the Gazette text; the start of the general binding force is in the timing claims.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","LR5 improvement 2026-12-10: actor limited to the manual workers (arbeiders) of PC 124 employers per art. 1 of the agreement (p-88cb85192d6c6d462b3ebea6).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5

- inputSha256: `0bcf1d93c181e4dd0ed271d6ae8231aef253fb78eb1e8d13a6c57ccab0bc873e`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-02-05-special-frost-allowance/p-9b1428bbf1c69602091b7986 (context), pc124-cao-2026-02-05-special-frost-allowance/p-d7e1db03494adaa063b2dca0 (cited), pc124-cao-2026-02-05-special-frost-allowance/p-48a02a4815d61f398db12bfe (cited), pc124-cao-2026-02-05-special-frost-allowance/p-4fa60e8017073ad929b1ace2 (cited), pc124-cao-2026-02-05-special-frost-allowance/p-ff743263432eb3e2ae791e43 (cited), pc124-frost-allowance-cao-binding-2026-10-22/p-74b2983a37aeb1a97e5d37f9 (context), pc124-frost-allowance-cao-binding-2026-10-22/p-e1b317f43f114b740cfd560b (cited), pc124-frost-allowance-cao-binding-2026-10-22/p-68463ed5995582570f8cc08d (context), pc124-frost-allowance-cao-binding-2026-10-22/p-2b414d13ba3c8d114aa4c723 (cited), pc124-frost-allowance-cao-binding-2026-10-22/p-aec7793199330205ea199cbd (context), pc124-frost-allowance-cao-binding-2026-10-22/p-ce04b1587e2c6c7ba1095a3a (cited), pc124-frost-allowance-cao-binding-2026-10-22/p-2e23de1f99482586f80ad717 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5","kind":"financial","title":"PC 124 special supplementary frost allowance of EUR 6 gross per day paid by Constructiv for bad-weather temporary unemployment in winters 2024-2025 and 2025-2026","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-02-05-special-frost-allowance","passageId":"p-d7e1db03494adaa063b2dca0","quote":"Artikel 2. Constructiv kent een bijzondere"},{"id":"e2","sourceId":"pc124-cao-2026-02-05-special-frost-allowance","passageId":"p-d7e1db03494adaa063b2dca0","quote":"waarop zij in de periode van 1 oktober 2024 tot"},{"id":"e3","sourceId":"pc124-cao-2026-02-05-special-frost-allowance","passageId":"p-d7e1db03494adaa063b2dca0","quote":"en met 30 april 2025 en in de periode van 1"},{"id":"e4","sourceId":"pc124-cao-2026-02-05-special-frost-allowance","passageId":"p-d7e1db03494adaa063b2dca0","quote":"oktober 2025 tot en met 30 april 2026 door hun"},{"id":"e5","sourceId":"pc124-cao-2026-02-05-special-frost-allowance","passageId":"p-d7e1db03494adaa063b2dca0","quote":"werkgever tijdelijk werkloos werden gesteld"},{"id":"e6","sourceId":"pc124-cao-2026-02-05-special-frost-allowance","passageId":"p-d7e1db03494adaa063b2dca0","quote":"wegens weerverlet en waarvoor zij"},{"id":"e7","sourceId":"pc124-cao-2026-02-05-special-frost-allowance","passageId":"p-d7e1db03494adaa063b2dca0","quote":"vorstvergoedingen hebben ontvangen."},{"id":"e8","sourceId":"pc124-cao-2026-02-05-special-frost-allowance","passageId":"p-48a02a4815d61f398db12bfe","quote":"aan 6,00 euro bruto, in het stelsel van de 6-"},{"id":"e9","sourceId":"pc124-cao-2026-02-05-special-frost-allowance","passageId":"p-48a02a4815d61f398db12bfe","quote":"2026 en juni 2027 uitbetaald door Constructiv,"},{"id":"e10","sourceId":"pc124-cao-2026-02-05-special-frost-allowance","passageId":"p-4fa60e8017073ad929b1ace2","quote":"wanneer ze minimum 15 euro bedraagt, In"},{"id":"e11","sourceId":"pc124-cao-2026-02-05-special-frost-allowance","passageId":"p-ff743263432eb3e2ae791e43","quote":"Ze treedt in werking op 1 oktober 2025 en houdt"},{"id":"e12","sourceId":"pc124-cao-2026-02-05-special-frost-allowance","passageId":"p-ff743263432eb3e2ae791e43","quote":"op van kracht te zijn op 30 september 2027."},{"id":"e13","sourceId":"pc124-cao-2026-02-05-special-frost-allowance","passageId":"p-ff743263432eb3e2ae791e43","quote":"vanaf 1 oktober 2025 de collectieve arbeids-"},{"id":"e14","sourceId":"pc124-cao-2026-02-05-special-frost-allowance","passageId":"p-ff743263432eb3e2ae791e43","quote":"toekenning door Constructivvan een bijzondere"},{"id":"e15","sourceId":"pc124-cao-2026-02-05-special-frost-allowance","passageId":"p-ff743263432eb3e2ae791e43","quote":"nummer 181716/ CO/124) op."},{"id":"e16","sourceId":"pc124-frost-allowance-cao-binding-2026-10-22","passageId":"p-e1b317f43f114b740cfd560b","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 5 februari 2026, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning door Constructiv van een bijzondere aanvullende vorstvergoeding."},{"id":"e17","sourceId":"pc124-frost-allowance-cao-binding-2026-10-22","passageId":"p-2b414d13ba3c8d114aa4c723","quote":"Inhoudstafel van 12 november 2026"},{"id":"e18","sourceId":"pc124-frost-allowance-cao-binding-2026-10-22","passageId":"p-ce04b1587e2c6c7ba1095a3a","quote":"Ze treedt in werking op 1 oktober 2025 en houdt op van kracht te zijn op 30 september 2027."},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding"}],"actor":{"text":"Constructiv (PC 124 social security fund), for PC 124 workers.","evidenceIds":["e1"]},"action":{"text":"Grants a special supplementary frost allowance for qualifying days.","evidenceIds":["e1"]},"conditions":[{"text":"Days in 1 October 2024 - 30 April 2025 or 1 October 2025 - 30 April 2026 on which the employer put the worker on temporary unemployment due to bad weather and for which the worker received frost allowances.","evidenceIds":["e2","e3","e4","e5","e6","e7"]},{"text":"Paid only if it amounts to at least EUR 15; otherwise carried forward and paid with the next year's allowance once the total reaches EUR 15.","evidenceIds":["e10"]}],"timing":[{"text":"Paid by Constructiv in June 2026 and June 2027 respectively.","evidenceIds":["e9"]},{"text":"Fixed-term CAO in force from 1 October 2025 to 30 September 2027; from 1 October 2025 it abrogates the CAO of 26 June 2023 on the same allowance (181716/CO/124).","evidenceIds":["e11","e12","e13","e14","e15"]},{"text":"General binding force: the agreement (199118/CO/124) was made generally binding by the royal decree of 22 October 2026 (Belgian Official Gazette of 12 November 2026), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 October 2025, more than a year before 12 November 2026, so it is generally binding only from 12 November 2025. From 1 October to 11 November 2025 it bound the signatory organisations, the employers that are members of them or signed it, and their workers (art. 19 of that Act); the position of other PC 124 employers in that period is not settled here. Both payment months, June 2026 and June 2027, fall after 12 November 2025.","evidenceIds":["e16","e17","e18","e19","e20"]}],"quantities":[{"text":"EUR 6.00 gross per day in the 6-day-week regime; EUR 15 minimum payment.","evidenceIds":["e8","e10"]}],"limitations":["Research package rq-91d86a33d82302352fe8cc4e78858923. Only p-ff743263432eb3e2ae791e43 (art. 7, duration and abrogation) is assigned; arts. 2-4 (p-d7e1db03494adaa063b2dca0, p-48a02a4815d61f398db12bfe, p-4fa60e8017073ad929b1ace2) are context. The index labels the assigned passage \"Art. 8\"; the text is art. 7.","The replaced CAO of 26 June 2023 (181716/CO/124) is now archived as pc124-cao-2023-06-26-special-frost-allowance (deposited text): EUR 5.35 gross a day (art. 3) for the winters 1 October 2022 - 30 April 2023 and 1 October 2023 - 30 April 2024 (art. 2), paid by Constructiv in June 2024 and June 2025 (art. 4), in force 1 October 2023 to 30 September 2025 (art. 7); its binding royal decree of 25 January 2024 (Official Gazette 15 February 2024) is archived as pc124-frost-allowance-binding-royal-decree-2024-01-25. The agreement of 3 July 2025 (made generally binding by royal decree of 11 January 2026, Official Gazette 23 January 2026, archived as pc124-extension-cao-2025-07-03-binding-2026-01-11) extended it to 31 December 2025 (art. 4, p-f46b02ed20d9b6c550a4695b), but the agreement of 5 February 2026 abrogates it from 1 October 2025.","Possible drafting inconsistency in the source: art. 2 names the winters 1 October 2024 - 30 April 2025 and 1 October 2025 - 30 April 2026, while art. 4 pays in June 2026 and June 2027 and the CAO runs from 1 October 2025 to 30 September 2027. The deposited Dutch and French columns and the Gazette annex of the binding royal decree all carry the same dates, so the proposition states them as written; whether the winters 2025-2026 and 2026-2027 were meant, and which winter each June payment covers, must be checked with Constructiv. The predecessor agreement of 26 June 2023 has the same pattern (in force 1 October 2023, it names the winters 2022-2023 and 2023-2024 and pays in June 2024 and June 2025), which suggests the dates follow the sector's usual drafting rather than an error; this is an indication only, not a confirmation.","Paid by the sector fund via payment institutions, not by the employer. For Flie this is relevant only to explain worker income during bad-weather temporary unemployment; the employer still has to record the bad-weather days correctly for ONEM/RVA.","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The CAO of 5 February 2026 (199118/CO/124) was declared generally binding by royal decree of 22 October 2026 (archived as pc124-frost-allowance-cao-binding-2026-10-22, Official Gazette 12 November 2026), whose annex reproduces the agreement. Evidence quotes come from the deposited copy, not from the Gazette text; the start of the general binding force is in the timing claims.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-8b66ad3e-e77a-4eea-9afc-831601c0d947

- inputSha256: `c828f17ed2e8927d5252c801753bbace7b0cddd7ba43207e3a2a37e39bbc39b6`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-150b85320014a83cf4898dfc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-605abf84e2d27269a214178b (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-4a124631df4b1cfc024252cc (context), pc124-travel-cao-binding-2015-04-10/p-24ff730dd2565320c7e476ad (context), pc124-travel-cao-binding-2015-04-10/p-0aa82286abc791a91a873144 (cited), pc124-travel-cao-binding-2015-04-10/p-d9f4596174759da3571e8d14 (context), pc124-cao-2016-02-11-travel-baremas/p-92c5224ff56643e9da7c8f5c (context), pc124-cao-2016-02-11-travel-baremas/p-9b9e9ab7b1f1726c8ca23618 (cited), pc124-cao-2016-02-11-travel-baremas/p-d75b395b1f6d6ae1e89a6564 (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (context), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (cited), pc124-travel-cao-binding-2015-04-10/p-67b327980df3f5b98664e477 (context), pc124-travel-cao-binding-2015-04-10/p-299fe52dcba03a63b09da961 (context), pc124-travel-cao-binding-2015-04-10/p-c4cff17a2a082e1f1c296475 (cited), pc124-travel-cao-binding-2015-04-10/p-410d04a0d55473da687e6bcd (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-travel-cao-binding-2015-04-10/p-35eb8cbe9a74438b62dc567b (context), pc124-travel-cao-binding-2015-04-10/p-14e191b543b3daaed826bb53 (cited), pc124-travel-cao-binding-2015-04-10/p-23058a67c2b04ad83fecbe2f (context), pc124-travel-cao-2019-binding-2020-09-06/p-c40548867028329640005dea (context), pc124-travel-cao-2019-binding-2020-09-06/p-cced9b5fcab7ed9996a0ea7d (cited), pc124-travel-cao-2019-binding-2020-09-06/p-395fa474b54ce7bd07c581f1 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-5f7be50f40f1a0ddca275855 (context), pc124-travel-cao-2019-binding-2020-09-06/p-49dfe9b21cff230147645817 (context), pc124-travel-cao-2019-binding-2020-09-06/p-f225974f6fee2172acb7043b (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f0ca026f5264d89acb617943 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-5b840e083428d4c78d360f4c (context), pc124-travel-cao-2019-binding-2020-09-06/p-47a0d51bd5e07fe4c6e6d87e (context), pc124-travel-cao-2019-binding-2020-09-06/p-1e2cfa2094d9c720769c7c00 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2df1826967734ad49ebf559c (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-9c80802500f02a3c75c49c3c (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-68550cecf3f2c69f0b4e8c77 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-bc9109a6b689bfcb9933c61f (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-b7fa779292bd989a25679cc1 (cited), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-099803f8e87e1387671a964d (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-07fb667b657e2a8c8f873841 (cited), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-fffa21a26c4704f4e255424a (cited), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-7c48a25a1e09b89e24e97084 (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-ffa9e9e9a8fcf59d39dde69f (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-352e75901ce936080c8738a4 (cited), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-e36143b882a0bbc66224ad4f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8b66ad3e-e77a-4eea-9afc-831601c0d947","kind":"financial","title":"PC 124 travel-cost reimbursement scales A and B (historical: 2011 text and 2014 agreement, until 30 November 2019)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-605abf84e2d27269a214178b","quote":"Voor de arbeiders die zich met de trein verplaatsten is het bedrag van de terugbetaling van de reiskosten opgenomen in barema A. Dit barema bepaalt het wekelijks verschuldigd bedrag per afstand in kilometer, zoals vermeld op de treinkaart."},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-605abf84e2d27269a214178b","quote":"Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen is het bedrag van de terugbetaling van de reiskosten opgenomen in barema B."},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-605abf84e2d27269a214178b","quote":"Bij elke wijziging van de tarieven van het spoorwegvervoer wordt het bedrag van de terugbetaling van de reiskosten vermeld in de barema's A en B aangepast."},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-605abf84e2d27269a214178b","quote":"moet de tegemoetkoming afzonderlijk berekend worden voor het traject dat de arbeider per trein aflegt (barema A) en voor het traject dat hij met andere vervoermiddelen aflegt (barema B), en worden de aldus bekomen bedragen opgeteld."},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-605abf84e2d27269a214178b","quote":"wordt voor de ontbrekende afstanden van minder dan 10 km gebruik gemaakt van een eenvormig valorisatietarief van 0,25 EUR per wekelijk afgelegde km."},{"id":"e6","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-0aa82286abc791a91a873144","quote":"Art. 4. De terugbetaling van de reiskosten gebeurt vanaf de eerste"},{"id":"e7","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-0aa82286abc791a91a873144","quote":"de terugbetaling van de reiskosten opgenomen in barema A. Dit"},{"id":"e8","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-0aa82286abc791a91a873144","quote":"barema’s A en B aangepast. De nieuwe barema’s maken telkens het"},{"id":"e9","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-9b9e9ab7b1f1726c8ca23618","quote":"2016. De barema's A en B geldig vanaf 1 februari"},{"id":"e10","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e11","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e12","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-952176e8187fc951aa2fc823","quote":"geregistreerd op 16 september 2014 onder het nummer 123377/CO/124)"},{"id":"e13","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-c4cff17a2a082e1f1c296475","quote":"1 juli 2014 en vervangt hoofdstuk 15 van de collectieve arbeidsovereen-"},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e16","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-14e191b543b3daaed826bb53","quote":"Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een"},{"id":"e17","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-14e191b543b3daaed826bb53","quote":"fietsvergoeding in plaats van de terugbetaling van de reiskosten en de"},{"id":"e18","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-14e191b543b3daaed826bb53","quote":"mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze"},{"id":"e19","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-cced9b5fcab7ed9996a0ea7d","quote":"Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van de terugbetaling van de reiskosten en de mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze collectieve arbeidsovereenkomst."},{"id":"e20","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"De werkgever is echter vrijgesteld van de betaling van de tussenkomsten indien de werkelijke totale afstand die die per dag wordt afgelegd minder dan 10 km bedraagt."},{"id":"e21","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"Deze vrijstelling geldt niet voor de terugbetaling van de reiskosten :"},{"id":"e22","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"- voor de verplaatsingen met de trein;"},{"id":"e23","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"- wanneer de werkgever geen collectief vervoer organiseert en wanneer de arbeider zich op vraag van de werkgever met zijn eigen vervoermiddel van bij hem thuis rechtstreeks naar de mobiele bouwplaats moet verplaatsen."},{"id":"e24","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"In afwijking op artikel 35 van deze collectieve arbeidsovereenkomst, treedt het vorige lid, laatste streepje, in werking op 1 januari 2012."},{"id":"e25","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019"},{"id":"e26","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f0ca026f5264d89acb617943","quote":"§ 2. Deze collectieve arbeidsovereenkomst vervangt de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de tegemoetkoming in de reiskosten (registratienummer : 123377/CO/124)."},{"id":"e27","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-1e2cfa2094d9c720769c7c00","quote":"Beeld van het Belgisch Staatsblad (pdf) van 7 oktober 2020"},{"id":"e28","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-9c80802500f02a3c75c49c3c","quote":"Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011"},{"id":"e29","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-b7fa779292bd989a25679cc1","quote":"Beeld van het Belgisch Staatsblad (pdf) van 11 oktober 2012"},{"id":"e30","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e31","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-07fb667b657e2a8c8f873841","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bij-\ndu 11 février 2016, reprise en annexe, conclue au sein de la Commission lage overgenomen collectieve arbeidsovereenkomst van 11 februari 2016,"},{"id":"e32","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-07fb667b657e2a8c8f873841","quote":"30640 MONITEUR BELGE — 27.02.2017 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e33","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-fffa21a26c4704f4e255424a","quote":"treerd op 7 april 2016 onder het nummer 132620/CO/124)"},{"id":"e34","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-352e75901ce936080c8738a4","quote":"Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op\nle 1er février 2016. 1 februari 2016."}],"actor":{"text":"PC 124 employers reimbursing commuting costs.","evidenceIds":["e1","e2"]},"action":{"text":"HISTORICAL rule (2011 text from 1 January 2011, continued by art. 4 of the 2014 agreement until 30 November 2019): must reimburse weekly amounts from scale A (train, per ticket distance) or scale B (other own means, per actual total daily distance), adjusted at every rail tariff change.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"For multimodal trips, train and other segments are calculated separately on scales A and B and added.","evidenceIds":["e4"]}],"exceptions":[{"text":"Bicycle (from 1 July 2014, art. 6 of agreement 123377/CO/124; kept from 1 December 2019 by art. 6 of agreement 156421/CO/124): a worker who travels by bicycle receives a bicycle allowance instead of the travel-cost reimbursement and the mobility allowance of arts. 4 and 5; the allowance amounts are outside this record.","evidenceIds":["e16","e17","e18","e19"]},{"text":"Until 30 June 2014 (art. 30, § 3, of the 2011 text): the employer was exempt from the interventions when the actual total distance travelled per day was below 10 km; this exemption did not apply to the reimbursement of travel costs for train travel nor, from 1 January 2012, where the employer organises no collective transport and the worker must travel at the employer's request with his own means directly from home to the mobile site.","evidenceIds":["e20","e21","e22","e23","e24"]}],"timing":[{"text":"The 2011 agreement entered into force on 1 January 2011 (art. 35); the royal decree of 20 September 2012 making it generally binding was published in the Gazette of 11 October 2012, so under art. 32 of the Act of 5 December 1968 its general binding effect runs from 11 October 2011 at the earliest. Before that date it bound the signatory organisations and their member employers (art. 19); its effect on other PC 124 employers in that period (art. 26) was not established.","evidenceIds":["e28","e29","e14","e15","e30"]},{"text":"Art. 30 of the agreement of 13 October 2011 (chapter XV) applied until 30 June 2014. From 1 July 2014 art. 11 of the PC 124 agreement of 12 June 2014 on travel costs (123377/CO/124) replaces chapter 15 of the 2011 agreement, and art. 4 of the 2014 agreement keeps scale A (train) and scale B (other own means), their adjustment at every rail tariff change and the separate calculation for combined means, and makes reimbursement due from the first kilometre; it no longer contains the flat EUR 0.25 rate for missing distances under 10 km. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition), which reproduces it with its scales as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014.","evidenceIds":["e6","e7","e8","e10","e11","e12","e13","e14","e15"]},{"text":"New scales A and B valid from 1 February 2016 were annexed to the PC 124 agreement of 11 February 2016 (132620/CO/124), adapted to the rail tariffs of 1 February 2016 under art. 4 of the 2014 agreement. That agreement was made generally binding by the royal decree of 20 January 2017 (Belgian Official Gazette of 27 February 2017, second edition), which reproduces it with its scales as its annex; it entered into force on 1 February 2016, more than a year before that publication, so under art. 32 of the Act of 5 December 1968 it is generally binding only from 27 February 2016. From 1 to 26 February 2016 it bound the signatory organisations and their member employers (art. 19); its effect on other PC 124 employers in that period (art. 26) was not established.","evidenceIds":["e9","e31","e32","e33","e34","e14","e15","e30"]},{"text":"The 2014 agreement applied until 30 November 2019: the agreement of 30 September 2019 (156421/CO/124) enters into force on 1 December 2019 (art. 12, § 1) and replaces the agreement of 12 June 2014 (art. 12, § 2). It was made generally binding by the royal decree of 6 September 2020 (Gazette of 7 October 2020), less than one year after 1 December 2019, so under art. 32 from 1 December 2019. Its art. 4 keeps scales A and B from the first kilometre (current rule: lk-9747ec07-467f-4889-8ef5-66d5a5dcd787).","evidenceIds":["e25","e26","e27","e14","e15"]}],"quantities":[{"text":"Until 30 June 2014: missing distances under 10 km not in the scales: flat 0.25 EUR per weekly travelled km.","evidenceIds":["e5"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter XV (art. 30 and annexes 1 to 4) was replaced from 1 July 2014 by the travel agreement of 12 June 2014 (see timing), itself replaced from 1 December 2019.","Amounts are historical (2011/2012 base) and subject to indexation and later sectoral agreements; do not use as current rates.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Change 2026-12-08: the stale limitation was completed. The archive shows that chapter 15 of this agreement (art. 30 and the scales in annexes 1 to 4) was replaced from 1 July 2014 by the PC 124 agreement of 12 June 2014 on travel costs (pc124-cao-2014-06-12-travel-costs, 123377/CO/124, art. 11), which was itself replaced by the agreement of 30 September 2019 (pc124-cao-2019-09-30-travel, art. 12, § 2; amended in 2023 and 2026). This proposition therefore records the 2011 wording and amounts as history only; the rule and amounts in force must be read from the later agreements and were not compared in this check.","Follow-up 2026-12-09: historical text only; do not use as the current rule. The current rule is art. 4 of the PC 124 travel agreement of 30 September 2019 (scale A train, scale B other means, from the first kilometre): lk-9747ec07-467f-4889-8ef5-66d5a5dcd787; the scales in force from 1 February 2026 (union copy, secondary) are in lk-5309b0e4-be5c-462b-ac73-1713538c8623 and lk-e50847e7-af5c-4a78-a322-36c3079f3d7c. Travel: the agreement of 12 June 2014 (123377/CO/124; made generally binding by the royal decree of 10 April 2015, Gazette of 6 May 2015, now archived as pc124-travel-cao-binding-2015-04-10) was replaced from 1 December 2019 by the agreement of 30 September 2019 (156421/CO/124), generally binding by the archived royal decree of 6 September 2020 (lk-184a284d-0122-40b1-b4f1-5dfc6732683f); it was amended by the agreement of 26 June 2023 (181686/CO/124, generally binding by the archived royal decree of 1 September 2024, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9) and by the agreement of 5 February 2026 (198496/CO/124), for which no binding royal decree is archived (the French posting sheet of 13 October 2026, guidance, says binding force was requested).","Follow-up 2026-12-10: the royal decree of 10 April 2015 making the travel agreement of 12 June 2014 (123377/CO/124) generally binding is now archived as pc124-travel-cao-binding-2015-04-10 (Gazette of 6 May 2015, second edition, pages 24712 to 24721) and was read; a timing entry quoting it, art. 11 of the annexed agreement and art. 32 of the Act of 5 December 1968 was added, and the statement that no binding decree is archived was corrected. Art. 4 of the annexed text and the 2016 scales agreement (pc124-cao-2016-02-11-travel-baremas, made generally binding by the royal decree of 20 January 2017, Gazette of 27 February 2017, second edition, archived as pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20, so generally binding from 27 February 2016, see timing) were quoted; the flat-rate quantity is now marked as applying until 30 June 2014. The effective date from 1 July 2014 is this reader's application of art. 32, to be confirmed. The 2014 agreement is itself history from 1 December 2019 (see the follow-up of 2026-12-09).","LR5 improvement 2026-12-11: added two exceptions, quoted from the binding texts: the bicycle allowance that replaces the reimbursement and mobility allowance from 1 July 2014 (art. 6 of 123377, Gazette annex of 10 April 2015; kept by art. 6 of 156421, Gazette annex of the royal decree of 6 September 2020; art. 6 was later replaced by the agreement of 26 June 2023 with the CAO no. 164 rate, lk-1983b488-67dc-458e-af80-61a4e74a59df) and the under-10-km exemption of art. 30, § 3, of the 2011 text with its two exceptions (train; from 1 January 2012, travel from home to a mobile site at the employer's request with own means). Added timing entries for the end of the 2014 agreement on 30 November 2019 (art. 12, §§ 1-2, of 156421) and for the general binding effect of the 2011 text from 11 October 2011 (art. 32; Gazette of 11 October 2012); the title and action now mark the rule as historical.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: wording about the record's editing history was shortened; no legal content changed."]}
```

## lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7

- inputSha256: `41ba0dce2c992252a2bd23f8413c6ce6478ac7449a5f91f4f7b5033231a50dda`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-797736335d705e6b4d1521e3 (context), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-05d5d9a728afb4c1fb637acb (cited), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-c3c33c3569ca843015e7de4d (context), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-9746cc2ea87a082b13778d73 (cited), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-508541dfef0bcab145f74053 (cited), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-2061dc798424c68dab4aea1e (context), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-477f740024154757ab82286e (context), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-40242da123239211dac8adde (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-178665fce925f4138e9727f4 (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-820b1d019443bbba5e87a059 (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-6a0595aee902b3ef6999339c (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-7de17f325e2ea96aa16445cd (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-22fe59e43e635d93bfd91e50 (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-e63ae39aa7295325930e6aa1 (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-a3ca05d5aa8a8962789d71f2 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-415354cbf074d458b1e3f21e (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-f9861c850f8b55981cd291d4 (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-1d8b15ef759f7e833d1b5eec (context)

```json
{"schemaVersion":"1.1.0","id":"lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7","kind":"obligation","title":"PC 124 employer pays the legal indemnity of at least EUR 2 per day of temporary unemployment when Constructiv pays none (CAO 5 February 2026 art. 14 c)","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-05d5d9a728afb4c1fb637acb","quote":"§ 8 van de wet van 3 juli 1978 betreffende de"},{"id":"e2","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-9746cc2ea87a082b13778d73","quote":"c) Voor de dagen tijdelijke werkloosheid"},{"id":"e3","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-9746cc2ea87a082b13778d73","quote":"wegens schorsing van de arbeids-"},{"id":"e4","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-508541dfef0bcab145f74053","quote":"50 en 51 van de voormelde wet van 3 juli"},{"id":"e5","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-508541dfef0bcab145f74053","quote":"1978 waarvoor Constructiv noch een"},{"id":"e6","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-508541dfef0bcab145f74053","quote":"de wettelijke vergoeding toekent, betaalt de"},{"id":"e7","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-508541dfef0bcab145f74053","quote":"werkgever de wettelijke vergoeding aan de"},{"id":"e8","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-508541dfef0bcab145f74053","quote":"Als bewijs van uitputting van zijn rechten bij"},{"id":"e9","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-508541dfef0bcab145f74053","quote":"uitbetalingsinstelling een attest dat hij aan"},{"id":"e10","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-508541dfef0bcab145f74053","quote":"zijn werkgever moet overhandigen om de"},{"id":"e11","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-508541dfef0bcab145f74053","quote":"datum vanaf wanneer de werkgever moet"},{"id":"e12","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-508541dfef0bcab145f74053","quote":"tussenkomen tot op het einde van het"},{"id":"e13","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-508541dfef0bcab145f74053","quote":"vergoeding bedraagt minimum 2 € per dag"},{"id":"e14","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-9746cc2ea87a082b13778d73","quote":"belope van 60 dagen per dienstjaar"},{"id":"e15","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-40242da123239211dac8adde","quote":"Ze treedt in werking op 1 oktober 2025 en houdt"},{"id":"e16","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-40242da123239211dac8adde","quote":"op van kracht te zijn op 30 september 2027."},{"id":"e17","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-40242da123239211dac8adde","quote":"(registratienummer 181715/CO/124) op."},{"id":"e18","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-820b1d019443bbba5e87a059","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 5 februari 2026, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning van aanvullende werkloosheidsuitkeringen en van de wettelijke vergoeding."},{"id":"e19","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-7de17f325e2ea96aa16445cd","quote":"Inhoudstafel van 12 november 2026"},{"id":"e20","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-e63ae39aa7295325930e6aa1","quote":"Ze treedt in werking op 1 oktober 2025 en houdt op van kracht te zijn op 30 september 2027."},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding"},{"id":"e23","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-f9861c850f8b55981cd291d4","quote":"Deze collectieve arbeidsovereenkomst is eveneens van toepassing op de uitzendkrachten tewerkgesteld bij een onderneming bedoeld in § 1, 1ste lid, en op het uitzendkantoor dat hen ter beschikking stelt."}],"actor":{"text":"PC 124 employer of a worker on temporary unemployment under arts. 49, 50 or 51 of the Employment Contracts Act of 3 July 1978 (bad weather, technical breakdown, economic reasons). The agreement also applies to agency workers placed with such an undertaking and to the agency that places them (art. 1, § 2).","evidenceIds":["e2","e3","e4","e23"]},"action":{"text":"Pays the worker the legal indemnity (supplement under art. 51 § 8 of the Employment Contracts Act) for the days for which Constructiv grants neither a frost allowance, a construction allowance nor the legal indemnity.","evidenceIds":["e1","e5","e6","e7"]},"conditions":[{"text":"The worker proves exhaustion of his Constructiv rights with an attestation from his payment institution and hands it to the employer to obtain payment; the attestation states from which date until the end of the service year the employer must pay.","evidenceIds":["e8","e9","e10","e11","e12"]},{"text":"Context: for holders of a valid \"rechthebbende\" card the legal indemnity is included in the frost and construction allowances (art. 14 a); for other workers receiving the main unemployment benefit the payment institutions pay it (EUR 2 per day in a 5-day week) for frost days and for up to 60 other days of economic, bad-weather or technical temporary unemployment per service year (art. 14 b). The employer's duty covers the days for which Constructiv grants none of these.","evidenceIds":["e14"]}],"timing":[{"text":"From the date stated on the attestation until the end of the service year.","evidenceIds":["e11","e12"]},{"text":"Fixed-term CAO in force from 1 October 2025 to 30 September 2027; it abrogates the CAO of 26 June 2023 (181715/CO/124) from 1 October 2025.","evidenceIds":["e15","e16","e17"]},{"text":"General binding force: the agreement (199120/CO/124) was made generally binding by the royal decree of 22 October 2026 (Belgian Official Gazette of 12 November 2026), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 October 2025, more than a year before 12 November 2026, so it is generally binding only from 12 November 2025. From 1 October to 11 November 2025 it bound the signatory organisations, the employers that are members of them or signed it, and their workers (art. 19 of that Act); the position of other PC 124 employers in that period is not settled here.","evidenceIds":["e18","e19","e20","e21","e22"]}],"quantities":[{"text":"At least EUR 2 per day of temporary unemployment.","evidenceIds":["e13"]}],"limitations":["Research package rq-53a2e2a5a315944b9ae73fd50877a856 (p-508541dfef0bcab145f74053, p-40242da123239211dac8adde). Art. 14 c starts on the preceding passage p-9746cc2ea87a082b13778d73 (context).","The statutory supplement itself (art. 51 § 8 of the Act of 3 July 1978, at least EUR 2 per day not worked) is recorded in lk-2999ef4b-ec18-43e4-9771-f22ab0ab85e4 and, together with this agreement, in lk-829a947b-1d97-4472-94db-ac9edd53818f; this agreement only organises who pays it in PC 124.","The replaced CAO of 26 June 2023 (181715/CO/124) is not archived in the repository. The agreement of 3 July 2025 (made generally binding by royal decree of 11 January 2026, Official Gazette 23 January 2026, archived as pc124-extension-cao-2025-07-03-binding-2026-01-11) extended it to 31 December 2025 (art. 3, p-dc25936b21812f56c7487233), but the agreement of 5 February 2026 abrogates it from 1 October 2025. \"Service year\" (dienstjaar) is Constructiv's year running 1 October-30 September (see art. 7 § 2 of this CAO); this reading of the term was not separately verified.","For Flie, an attestation from the worker triggers an employer payroll item per temporary-unemployment day; amount and day count should come from the payroll provider.","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The CAO of 5 February 2026 on supplementary unemployment allowances (199120/CO/124) was declared generally binding by royal decree of 22 October 2026 (archived as pc124-supplementary-unemployment-cao-binding-2026-10-22, Official Gazette 12 November 2026), whose annex reproduces the agreement. Evidence quotes come from the deposited copy, not from the Gazette text; the start of the general binding force is in the timing claims.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57

- inputSha256: `d14095084099be84dd8b278cb92f87bd57110a0034c753ead462ab719bdccae5`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-2948dc404ba31f41886950e8 (context), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-5453c2c5112bc2f5c7b45822 (cited), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-0ea898163a1e40d7fa3afd09 (context), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-d16a56faadbf462865fda424 (cited), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-0e6e0c103d353545e4f57ec3 (context), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-e67d877084703633e9a4f6b0 (context), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-ff1364b00a66687dc78d3fbd (cited), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-1f6d6708cf524a0cd8bde090 (cited), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-8e74cbfa4c9ad384e4bfda26 (cited), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-797736335d705e6b4d1521e3 (cited), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-05d5d9a728afb4c1fb637acb (context), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-477f740024154757ab82286e (context), pc124-cao-2026-02-05-supplementary-unemployment-allowances/p-40242da123239211dac8adde (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-178665fce925f4138e9727f4 (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-820b1d019443bbba5e87a059 (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-6a0595aee902b3ef6999339c (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-7de17f325e2ea96aa16445cd (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-22fe59e43e635d93bfd91e50 (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-e63ae39aa7295325930e6aa1 (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-a3ca05d5aa8a8962789d71f2 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-415354cbf074d458b1e3f21e (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-f9861c850f8b55981cd291d4 (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-1d8b15ef759f7e833d1b5eec (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-0f467bce42cf53ba9aa15334 (context), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-e36b614ca2907dd347815613 (cited), pc124-supplementary-unemployment-cao-binding-2026-10-22/p-2dbc7ed67d4974624a43feb3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57","kind":"financial","title":"PC 124: Constructiv recovers construction allowances from the employer above 24 days of bad-weather or economic temporary unemployment, with surcharges for economic days 36-60","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-5453c2c5112bc2f5c7b45822","quote":"Artil<el 4. De vergoeding-bouw wordt"},{"id":"e2","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-d16a56faadbf462865fda424","quote":"60 dagen (kredietdagen) per dienstjaar, met"},{"id":"e3","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-ff1364b00a66687dc78d3fbd","quote":"Artikel 12. § 1. Onverminderd de bepalingen"},{"id":"e4","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-ff1364b00a66687dc78d3fbd","quote":"arbeidsovereenkomst, vordert Constructiv van"},{"id":"e5","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-ff1364b00a66687dc78d3fbd","quote":"bepaald, de terugbetaling van de aanvullende"},{"id":"e6","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-ff1364b00a66687dc78d3fbd","quote":"werden gesteld door die werkgever tijdens het"},{"id":"e7","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-ff1364b00a66687dc78d3fbd","quote":"volgende twee drempels overschrijdt:"},{"id":"e8","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-ff1364b00a66687dc78d3fbd","quote":"meer dan 24 dagen tijdelijke werl<loosheid"},{"id":"e9","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-ff1364b00a66687dc78d3fbd","quote":"ingevolge weerverlet (in de 6-dagenweel<);"},{"id":"e10","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-1f6d6708cf524a0cd8bde090","quote":"wegens gebrek aan werk om economische"},{"id":"e11","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-8e74cbfa4c9ad384e4bfda26","quote":"werkloosheid ingevolge weerverlet boven de"},{"id":"e12","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-8e74cbfa4c9ad384e4bfda26","quote":"vermelde drempel van 24 dagen (tot en met de"},{"id":"e13","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-8e74cbfa4c9ad384e4bfda26","quote":"so= dag)."},{"id":"e14","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-797736335d705e6b4d1521e3","quote":"de dagen tijdelijl<e werl<loosheid wegens gebrek"},{"id":"e15","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-797736335d705e6b4d1521e3","quote":"aan werk om economische redenen boven de"},{"id":"e16","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-797736335d705e6b4d1521e3","quote":"60sle dag), In dat geval wordt het bedrag dat de"},{"id":"e17","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-797736335d705e6b4d1521e3","quote":"werkgever moet terugbetalen verhoogd met:"},{"id":"e18","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-797736335d705e6b4d1521e3","quote":"15 €/dag vanaf de 36sle t.e.m. de 44sle dag;"},{"id":"e19","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-797736335d705e6b4d1521e3","quote":"- 30 €/dag vanaf de 45sle t.e.m. de 60sle dag."},{"id":"e20","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-40242da123239211dac8adde","quote":"Ze treedt in werking op 1 oktober 2025 en houdt"},{"id":"e21","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-40242da123239211dac8adde","quote":"op van kracht te zijn op 30 september 2027."},{"id":"e22","sourceId":"pc124-cao-2026-02-05-supplementary-unemployment-allowances","passageId":"p-40242da123239211dac8adde","quote":"(registratienummer 181715/CO/124) op."},{"id":"e23","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-820b1d019443bbba5e87a059","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 5 februari 2026, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning van aanvullende werkloosheidsuitkeringen en van de wettelijke vergoeding."},{"id":"e24","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-7de17f325e2ea96aa16445cd","quote":"Inhoudstafel van 12 november 2026"},{"id":"e25","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-e63ae39aa7295325930e6aa1","quote":"Ze treedt in werking op 1 oktober 2025 en houdt op van kracht te zijn op 30 september 2027."},{"id":"e26","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding"},{"id":"e28","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-f9861c850f8b55981cd291d4","quote":"Deze collectieve arbeidsovereenkomst is eveneens van toepassing op de uitzendkrachten tewerkgesteld bij een onderneming bedoeld in § 1, 1ste lid, en op het uitzendkantoor dat hen ter beschikking stelt."},{"id":"e29","sourceId":"pc124-supplementary-unemployment-cao-binding-2026-10-22","passageId":"p-e36b614ca2907dd347815613","quote":"komen de vergoedingen-bouw uitbetaald tijdens geprogrammeerde winteropleidingen niet in mindering op het aantal kredietdagen"}],"actor":{"text":"PC 124 employer that put workers on temporary unemployment during the current service year. The agreement also applies to agency workers placed with such an undertaking and to the agency that places them (art. 1, § 2).","evidenceIds":["e4","e6","e28"]},"action":{"text":"Must reimburse Constructiv the supplementary construction allowances (vergoeding-bouw) paid to its workers beyond the 24-day threshold.","evidenceIds":["e1","e3","e4","e5","e7"]},"conditions":[{"text":"Threshold (a): construction allowances granted for more than 24 days of temporary unemployment due to bad weather (6-day week); recovery covers the bad-weather days above 24, up to the 60th day.","evidenceIds":["e8","e9","e11","e12","e13"]},{"text":"Threshold (b): construction allowances granted for more than 24 days of temporary unemployment for economic reasons (6-day week); recovery covers the economic days above 24, up to the 60th day.","evidenceIds":["e10","e14","e15","e16"]},{"text":"The construction allowance is paid for at most 60 credit days per service year; allowances paid during programmed winter training are not deducted from those credit days (art. 5, § 2).","evidenceIds":["e2","e29"]}],"timing":[{"text":"Fixed-term CAO in force from 1 October 2025 to 30 September 2027; it abrogates the CAO of 26 June 2023 (181715/CO/124) from 1 October 2025.","evidenceIds":["e20","e21","e22"]},{"text":"General binding force: the agreement (199120/CO/124) was made generally binding by the royal decree of 22 October 2026 (Belgian Official Gazette of 12 November 2026), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 October 2025, more than a year before 12 November 2026, so it is generally binding only from 12 November 2025. From 1 October to 11 November 2025 it bound the signatory organisations, the employers that are members of them or signed it, and their workers (art. 19 of that Act); the position of other PC 124 employers in that period is not settled here.","evidenceIds":["e23","e24","e25","e26","e27"]}],"quantities":[{"text":"Recovery from day 25 up to day 60 per category; for economic unemployment the amount is increased by EUR 15 per day for days 36-44 and EUR 30 per day for days 45-60.","evidenceIds":["e12","e13","e16","e17","e18","e19"]}],"limitations":["Research package rq-53a2e2a5a315944b9ae73fd50877a856 (p-ff1364b00a66687dc78d3fbd, p-8e74cbfa4c9ad384e4bfda26, p-797736335d705e6b4d1521e3, p-40242da123239211dac8adde). Threshold (b) continues on p-1f6d6708cf524a0cd8bde090 (context).","OCR: \"so= dag\" in § 2 and \"60sle\" in § 3 are read as \"60ste\" (60th day); the French column of § 3 also reads \"so=\" while the surcharge lines read \"60sle\"/\"60ème\". The Gazette annex of the binding royal decree reads \"60ste dag\" in both paragraphs and confirms the surcharge brackets (36th to 44th day, 45th to 60th day).","The daily allowance amounts of art. 7 § 1 (EUR 6.34-10.85 by wage category, raised by EUR 0.50 to EUR 6.84-11.35 from 1 April 2026) are outside the assigned passages and were not proposed here.","This record covers art. 12 only, which applies without prejudice to chapter VIII of the agreement. Under art. 15 of that chapter Constructiv also recovers the legal indemnity from the employer, including for the first 24 days once a threshold is exceeded; that recovery is recorded in lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6.","The replaced CAO of 26 June 2023 (181715/CO/124) is not archived in the repository. The agreement of 3 July 2025 (made generally binding by royal decree of 11 January 2026, Official Gazette 23 January 2026, archived as pc124-extension-cao-2025-07-03-binding-2026-01-11) extended it to 31 December 2025 (art. 3, p-dc25936b21812f56c7487233), but the agreement of 5 February 2026 abrogates it from 1 October 2025. \"Service year\" (dienstjaar) is Constructiv's year running 1 October-30 September (see art. 7 § 2 of this CAO); this reading of the term was not separately verified.","For Flie, the employer's count of bad-weather and economic temporary unemployment days per service year is cost-relevant; Constructiv calculates the recovery.","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The CAO of 5 February 2026 on supplementary unemployment allowances (199120/CO/124) was declared generally binding by royal decree of 22 October 2026 (archived as pc124-supplementary-unemployment-cao-binding-2026-10-22, Official Gazette 12 November 2026), whose annex reproduces the agreement. Evidence quotes come from the deposited copy, not from the Gazette text; the start of the general binding force is in the timing claims.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-aeab4141-11d3-4367-9a17-29192da1327c

- inputSha256: `734d1f7c668bb103c1dcc8a71427a8db5a78eb35d15b344c7eb08f4df2faa965`
- dependencyDigests: `{}`
- passages: pc124-conditions-cao-2011-binding-2012-09-20-a/p-68550cecf3f2c69f0b4e8c77 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-c08c2d5735bed063f12ca113 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-e62ec8f3e163a3bc368ec3d0 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-20b371f39fe7d2c1e614de38 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-3584e7c8b10aff7c282c4396 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-1cb9e8912d8cdb4518420f97 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-850a641e092b883b9cfee188 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-6eb79df602c7bac53e83d817 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-9ded36e78378a8a556dcf46b (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-c4482b64f0342c888313801f (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-3db7e2cded4cebdef0d376f6 (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-361fb58c775d0aeec5ef0350 (context), pc124-travel-cao-binding-2015-04-10/p-c4cff17a2a082e1f1c296475 (cited), pc124-travel-cao-binding-2015-04-10/p-410d04a0d55473da687e6bcd (cited), pc124-travel-cao-binding-2015-04-10/p-c25e6a35afa155fe950f00f5 (context), pc124-cao-2016-02-11-travel-baremas/p-485696c976d3466102fc50ab (context), pc124-cao-2016-02-11-travel-baremas/p-be0b0d189a43f90eb4d943e2 (cited), pc124-cao-2016-02-11-travel-baremas/p-d83b6988f87a543f8cd39f1b (context), pc124-travel-cao-binding-2015-04-10/p-3dd5dc2ffa780e7d52e631c4 (cited), pc124-travel-cao-binding-2015-04-10/p-f75dff7ef885f5e110c7999e (context), pc124-travel-cao-binding-2015-04-10/p-4746db85f08f33c27ef4746f (context), pc124-travel-cao-binding-2015-04-10/p-952176e8187fc951aa2fc823 (cited), pc124-travel-cao-binding-2015-04-10/p-67b327980df3f5b98664e477 (context), pc124-travel-cao-binding-2015-04-10/p-299fe52dcba03a63b09da961 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2df1826967734ad49ebf559c (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-9c80802500f02a3c75c49c3c (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-bc9109a6b689bfcb9933c61f (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-b7fa779292bd989a25679cc1 (cited), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-099803f8e87e1387671a964d (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-07fb667b657e2a8c8f873841 (cited), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-fffa21a26c4704f4e255424a (cited), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-7c48a25a1e09b89e24e97084 (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-ffa9e9e9a8fcf59d39dde69f (context), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-352e75901ce936080c8738a4 (cited), pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20/p-e36143b882a0bbc66224ad4f (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-5f7be50f40f1a0ddca275855 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-150b85320014a83cf4898dfc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-605abf84e2d27269a214178b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-aeab4141-11d3-4367-9a17-29192da1327c","kind":"reference","title":"PC 124 mobility scales A and B annexed for 2011 and 2012","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-c08c2d5735bed063f12ca113","quote":"Barema A. Arbeiders die met de trein reizen"},{"id":"e2","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-c08c2d5735bed063f12ca113","quote":"(geldig vanaf 1 februari 2011)"},{"id":"e3","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-3584e7c8b10aff7c282c4396","quote":"150 82,00 12,2700"},{"id":"e4","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-3584e7c8b10aff7c282c4396","quote":"Barema B. Arbeiders die zich met andere"},{"id":"e5","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-6eb79df602c7bac53e83d817","quote":"* De werkelijke totale afstand per dag is het totaal aantal km dat de arbeider werkelijk per dag aflegt, dus heen en terug opgeteld (10 km is bijv. gelijk aan 5 km heen en 5 km terug)."},{"id":"e6","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-6eb79df602c7bac53e83d817","quote":"(geldig vanaf 1 februari 2012)"},{"id":"e7","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-3db7e2cded4cebdef0d376f6","quote":"150 82,00 13,0500"},{"id":"e8","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-3db7e2cded4cebdef0d376f6","quote":"vemermiddelen verplaatsen (geldig vanaf 1 februari 2012)"},{"id":"e9","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-410d04a0d55473da687e6bcd","quote":"(valable à partir du 1er juillet 2014/geldig vanaf 1 juli 2014)"},{"id":"e10","sourceId":"pc124-cao-2016-02-11-travel-baremas","passageId":"p-be0b0d189a43f90eb4d943e2","quote":"(valable à partir du / geldig vanaf 01.02.2016)"},{"id":"e11","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e12","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-3dd5dc2ffa780e7d52e631c4","quote":"24712 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e13","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-952176e8187fc951aa2fc823","quote":"geregistreerd op 16 september 2014 onder het nummer 123377/CO/124)"},{"id":"e14","sourceId":"pc124-travel-cao-binding-2015-04-10","passageId":"p-c4cff17a2a082e1f1c296475","quote":"1 juli 2014 en vervangt hoofdstuk 15 van de collectieve arbeidsovereen-"},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e17","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-9c80802500f02a3c75c49c3c","quote":"Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011"},{"id":"e18","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-b7fa779292bd989a25679cc1","quote":"Beeld van het Belgisch Staatsblad (pdf) van 11 oktober 2012"},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e20","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-07fb667b657e2a8c8f873841","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bij-\ndu 11 février 2016, reprise en annexe, conclue au sein de la Commission lage overgenomen collectieve arbeidsovereenkomst van 11 februari 2016,"},{"id":"e21","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-07fb667b657e2a8c8f873841","quote":"30640 MONITEUR BELGE — 27.02.2017 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e22","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-fffa21a26c4704f4e255424a","quote":"treerd op 7 april 2016 onder het nummer 132620/CO/124)"},{"id":"e23","sourceId":"pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20","passageId":"p-352e75901ce936080c8738a4","quote":"Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op\nle 1er février 2016. 1 februari 2016."},{"id":"e24","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"De werkgever is echter vrijgesteld van de betaling van de tussenkomsten indien de werkelijke totale afstand die die per dag wordt afgelegd minder dan 10 km bedraagt."},{"id":"e25","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"Deze vrijstelling geldt niet voor de terugbetaling van de reiskosten :"},{"id":"e26","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"- voor de verplaatsingen met de trein;"},{"id":"e27","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"- wanneer de werkgever geen collectief vervoer organiseert en wanneer de arbeider zich op vraag van de werkgever met zijn eigen vervoermiddel van bij hem thuis rechtstreeks naar de mobiele bouwplaats moet verplaatsen."},{"id":"e28","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-150b85320014a83cf4898dfc","quote":"In afwijking op artikel 35 van deze collectieve arbeidsovereenkomst, treedt het vorige lid, laatste streepje, in werking op 1 januari 2012."}],"actor":{"text":"PC 124 employers applying the Art. 30 travel-cost reimbursement and mobility allowance.","evidenceIds":["e1","e4"]},"action":{"text":"Annexes 1-4 set the weekly train-ticket reimbursement and daily mobility allowance (scale A) and the weekly reimbursement and daily passenger/driver mobility allowance (scale B) per kilometre band.","evidenceIds":["e1","e4"]},"conditions":[{"text":"For scale B the actual total daily distance is the round-trip total (e.g. 10 km = 5 km out and 5 km back).","evidenceIds":["e5"]}],"exceptions":[{"text":"Until 30 June 2014 (art. 30, § 3, of the 2011 text): the employer was exempt from the interventions when the actual total distance travelled per day was below 10 km; this exemption did not apply to the reimbursement of travel costs for train travel nor, from 1 January 2012, where the employer organises no collective transport and the worker must travel at the employer's request with his own means directly from home to the mobile site.","evidenceIds":["e24","e25","e26","e27","e28"]}],"timing":[{"text":"Annex 1-2 scales valid from 1 February 2011; Annex 3-4 scales valid from 1 February 2012.","evidenceIds":["e2","e6","e8"]},{"text":"General binding effect of the scales: The 2011 agreement entered into force on 1 January 2011 (art. 35); the royal decree of 20 September 2012 making it generally binding was published in the Gazette of 11 October 2012, so under art. 32 of the Act of 5 December 1968 its general binding effect runs from 11 October 2011 at the earliest. Before that date it bound the signatory organisations and their member employers (art. 19); its effect on other PC 124 employers in that period (art. 26) was not established.","evidenceIds":["e17","e18","e15","e16","e19"]},{"text":"Art. 30 of the agreement of 13 October 2011 (chapter XV) applied until 30 June 2014. From 1 July 2014 art. 11 of the PC 124 agreement of 12 June 2014 on travel costs (123377/CO/124) replaces chapter 15 of the 2011 agreement, and the 2014 agreement annexes new scales A and B valid from 1 July 2014. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition), which reproduces it with its scales as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014.","evidenceIds":["e9","e11","e12","e13","e14","e15","e16"]},{"text":"Scales valid from 1 February 2016 were annexed to the PC 124 agreement of 11 February 2016 (132620/CO/124). That agreement was made generally binding by the royal decree of 20 January 2017 (Belgian Official Gazette of 27 February 2017, second edition), which reproduces it with its scales as its annex; it entered into force on 1 February 2016, more than a year before that publication, so under art. 32 of the Act of 5 December 1968 it is generally binding only from 27 February 2016. From 1 to 26 February 2016 it bound the signatory organisations and their member employers (art. 19); its effect on other PC 124 employers in that period (art. 26) was not established.","evidenceIds":["e10","e20","e21","e22","e23","e15","e16","e19"]}],"quantities":[{"text":"Example (scale A, 150 km): weekly train-ticket amount 82.00 EUR and daily mobility allowance 12.2700 EUR (2011) and 13.0500 EUR (2012), consistent with 0.0818 and 0.0870 EUR/km x 150.","evidenceIds":["e3","e7"]}],"limitations":["Archived Belgisch Staatsblad text of the royal decree of 20 September 2012 making binding the PC 124 collective agreement of 13 October 2011 on working conditions (in force 1 January 2011, indefinite duration per Art. 35). Chapter XV (art. 30 and annexes 1 to 4) was replaced from 1 July 2014 by the travel agreement of 12 June 2014 (see timing), itself replaced from 1 December 2019.","Amounts are historical (2011/2012 base) and subject to indexation and later sectoral agreements; do not use as current rates.","Table rows were extracted from HTML and column alignment was inferred; verify against the Belgisch Staatsblad image. Art. 37 (social peace clause until 31 December 2012) shares passage p-c08c2d5735bed063f12ca113 and was not proposed as it does not concern workforce management.","Research proposition only; empty arrays do not establish absence of conditions or exceptions. Not legal advice and no executable rule.","Change 2026-12-08: the stale limitation was completed. The archive shows that chapter 15 of this agreement (art. 30 and the scales in annexes 1 to 4) was replaced from 1 July 2014 by the PC 124 agreement of 12 June 2014 on travel costs (pc124-cao-2014-06-12-travel-costs, 123377/CO/124, art. 11), which was itself replaced by the agreement of 30 September 2019 (pc124-cao-2019-09-30-travel, art. 12, § 2; amended in 2023 and 2026). This proposition therefore records the 2011 wording and amounts as history only; the rule and amounts in force must be read from the later agreements and were not compared in this check.","Follow-up 2026-12-09: historical text only; do not use as the current rule. The current scales are those issued under the PC 124 travel agreement of 30 September 2019; the scales in force from 1 February 2026 (union copy, secondary) are in lk-5309b0e4-be5c-462b-ac73-1713538c8623, lk-e50847e7-af5c-4a78-a322-36c3079f3d7c and lk-b8a1565d-56d8-401f-b010-ab69549d513a; the 2019 per-km base amounts are in lk-110377b1-8485-4e3d-a7bd-856be708a419 and the 2023 company-vehicle table in lk-626f9514-9255-4ffa-bcc1-726b7479ea6b. Travel: the agreement of 12 June 2014 (123377/CO/124; made generally binding by the royal decree of 10 April 2015, Gazette of 6 May 2015, now archived as pc124-travel-cao-binding-2015-04-10) was replaced from 1 December 2019 by the agreement of 30 September 2019 (156421/CO/124), generally binding by the archived royal decree of 6 September 2020 (lk-184a284d-0122-40b1-b4f1-5dfc6732683f); it was amended by the agreement of 26 June 2023 (181686/CO/124, generally binding by the archived royal decree of 1 September 2024, lk-a33bf5cb-9ff2-4a63-8ada-4e5db6e00fd9) and by the agreement of 5 February 2026 (198496/CO/124), for which no binding royal decree is archived (the French posting sheet of 13 October 2026, guidance, says binding force was requested).","Follow-up 2026-12-10: the royal decree of 10 April 2015 making the travel agreement of 12 June 2014 (123377/CO/124) generally binding is now archived as pc124-travel-cao-binding-2015-04-10 (Gazette of 6 May 2015, second edition, pages 24712 to 24721) and was read; a timing entry quoting it, art. 11 of the annexed agreement and art. 32 of the Act of 5 December 1968 was added, and the statement that no binding decree is archived was corrected. The 2014 scales (valid from 1 July 2014) and the 2016 scales (valid from 1 February 2016; pc124-cao-2016-02-11-travel-baremas, made generally binding by the royal decree of 20 January 2017, Gazette of 27 February 2017, second edition, archived as pc124-cao-2016-02-11-travel-baremas-binding-royal-decree-2017-01-20, so generally binding from 27 February 2016, see timing) are cited only to date the replacement; their rows were not compared with the 2011 and 2012 tables. The effective date from 1 July 2014 is this reader's application of art. 32, to be confirmed. The 2014 agreement is itself history from 1 December 2019 (see the follow-up of 2026-12-09).","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the date from which the 2011 scales bound employers outside the signatory organisations was added."]}
```

## lk-d756ee0c-d4ec-4833-bbdc-447092947c15

- inputSha256: `d62358d83b03b1e2a04e1f5e87955c21477ea45800b72b9dd27f9600fb580c95`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-09-14-basic-safety/p-99c5c84c755036d3a3a3e8ba (cited), pc124-cao-2023-09-14-basic-safety/p-ed1ad95963db515084fc936c (cited), pc124-cao-2023-09-14-basic-safety/p-2726273ffb67ef35f507dc50 (cited), pc124-cao-2023-09-14-basic-safety/p-4e9883341f0130ad1473d921 (cited), pc124-cao-2023-09-14-basic-safety/p-5333735d7b5b1e64ac8aee04 (cited), pc124-cao-2023-09-14-basic-safety/p-7442816d555ebd4f062826e5 (context), pc124-cao-2022-05-12-basic-safety/p-7e145d9c047ccaa6c8c68ecc (context), pc124-cao-2022-05-12-basic-safety/p-a3992c388a5891f083792ca6 (cited), pc124-cao-2022-05-12-basic-safety/p-8a99ee7ae640a11384c9d707 (context), pc124-cao-2023-09-14-basic-safety/p-50257cbc9555c43d957381b9 (context), pc124-cao-2022-05-12-basic-safety/p-3fdb61c5a1b7c6be3241d7f8 (cited), pc124-cao-2022-05-12-basic-safety/p-39892f31937d369241507dfc (context), pc124-cao-2022-05-12-basic-safety/p-b14f8248f188cd10de314836 (context), pc124-cao-2022-05-12-basic-safety/p-069cab15d631b3b09edfecee (cited), pc124-cao-2022-05-12-basic-safety/p-96e3f835cf084d42042268c6 (context), royal-decree-2001-01-25/p-919cede66e6cf5a677f21423 (context), royal-decree-2001-01-25/p-c991d05c6ff8dd53b9f60246 (cited), royal-decree-2001-01-25/p-7d9f59110285e28a51b491d7 (context), pc124-basic-safety-cao-binding-2024-02-21/p-cbf01bad75754215a5b5da84 (context), pc124-basic-safety-cao-binding-2024-02-21/p-f0e70de9983ded90a29997a0 (cited), pc124-basic-safety-cao-binding-2024-02-21/p-e8e6fbefd4eaab90e1499abd (context), pc124-basic-safety-cao-binding-2024-02-21/p-d44663b779870467cbc263ea (cited), pc124-basic-safety-cao-binding-2024-02-21/p-dad394501340f0f18b9483f7 (context), pc124-basic-safety-cao-binding-2024-02-21/p-bc4991cfb8ef381c0eb2008e (cited), pc124-basic-safety-cao-binding-2024-02-21/p-6fe461a171376d6f6283c0a6 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d756ee0c-d4ec-4833-bbdc-447092947c15","kind":"deadline","title":"PC 124 sector entrants: basic safety training before starting site work if possible, and in any case within the month after starting on a site (from 15 April 2023)","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-ed1ad95963db515084fc936c","quote":"ArtikelS. § 1. Tweede lid van artikel 8 van de cao"},{"id":"e2","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-ed1ad95963db515084fc936c","quote":"\"Vanaf 15 april 2023, zullen de sectorintreders de"},{"id":"e3","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-ed1ad95963db515084fc936c","quote":"basisveiligheidsopleiding gevolgd moeten hebben"},{"id":"e4","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-ed1ad95963db515084fc936c","quote":"indien mogelijk vooraleer de werkzaamheden op"},{"id":"e5","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-ed1ad95963db515084fc936c","quote":"de tijdelijke of mobiele bouwplaats aan te vatten,"},{"id":"e6","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-ed1ad95963db515084fc936c","quote":"en in elk geval, binnen een termijn van de maand"},{"id":"e7","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-ed1ad95963db515084fc936c","quote":"die volgt op het begin van hun tewerkstelling op"},{"id":"e8","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-2726273ffb67ef35f507dc50","quote":"§ 2. Eerste lid van artikel8 vervalt op 15 april 2023."},{"id":"e9","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-4e9883341f0130ad1473d921","quote":"Artikel7. Deze overeenkomst wordt gesloten voor"},{"id":"e10","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-4e9883341f0130ad1473d921","quote":"onbepaalde duur. Zij treedt in werking op 15 april"},{"id":"e11","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-5333735d7b5b1e64ac8aee04","quote":"het Bouwbedrijfressorteren en op de arbeiders die"},{"id":"e12","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-a3992c388a5891f083792ca6","quote":"bedoelde arbeiders voldoen aan de verplichting"},{"id":"e13","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-a3992c388a5891f083792ca6","quote":"indien ze het bewijs leveren dat"},{"id":"e14","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-a3992c388a5891f083792ca6","quote":"• ze reeds in het bezit zijn van een geldig VCA-"},{"id":"e15","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-99c5c84c755036d3a3a3e8ba","quote":"\"ze in de afgelopen 10 jaar ten minste 5 jaar"},{"id":"e16","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-3fdb61c5a1b7c6be3241d7f8","quote":"deze heeft geleid tot een geldig VCA-certificaat en"},{"id":"e17","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-3fdb61c5a1b7c6be3241d7f8","quote":"gelijkgesteld met de in het kader van deze"},{"id":"e18","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-069cab15d631b3b09edfecee","quote":"Deze bepaling doet geen afbreuk aan de regels die"},{"id":"e19","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-069cab15d631b3b09edfecee","quote":"125614/CO/124) die integraal van toepassing"},{"id":"e20","sourceId":"royal-decree-2001-01-25","passageId":"p-c991d05c6ff8dd53b9f60246","quote":"maand nadat deze werknemer de werkzaamheden heeft aangevat."},{"id":"e21","sourceId":"pc124-cao-2023-09-14-basic-safety","passageId":"p-ed1ad95963db515084fc936c","quote":"qui suit le début de leur occupation.\""},{"id":"e22","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-f0e70de9983ded90a29997a0","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 14 september 2023, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen."},{"id":"e23","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-d44663b779870467cbc263ea","quote":"Publicatie van 6 maart 2024"},{"id":"e24","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-bc4991cfb8ef381c0eb2008e","quote":"Zij treedt in werking op 15 april 2023."},{"id":"e25","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Manual workers (arbeiders) who enter the sector (sectorintreders), employed by employers under Joint Committee 124; the CAO applies to those employers and the manual workers they employ. The statutory duty to give the training within one month lies with the contractor that employs them (royal decree of 25 January 2001, art. 50bis §§ 1 and 3; lk-79448326-cb1b-4a88-9693-aeafd60330cd).","evidenceIds":["e2","e11","e20"]},"action":{"text":"Must have followed the basic safety training.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Art. 6 of the 2022 CAO: manual workers meet the basic safety training obligation if they prove that they already hold a valid VCA certificate, a certificate issued or validated by Constructiv, at least five years' construction experience in the last 10 years (third bullet as replaced by art. 4 § 1 of the 2023 CAO from 15 April 2023), a construction safety training validated by Constructiv, or meet art. 3 of the temporary agency work CAO of 4 December 2014. Recorded in detail in lk-3c1ab3a6-94b1-4427-b824-2b7feb65702f and lk-3b102188-c037-49c3-877b-2961aa4166af.","evidenceIds":["e12","e13","e14","e15"]},{"text":"Art. 7 § 1 of the 2022 CAO: basic safety training followed in another EU country is assimilated when it led to a valid VCA certificate and proof is given; § 2 sets other conditions (lk-178dea15-bd6a-4026-bab9-f6c81a58f637).","evidenceIds":["e16","e17"]},{"text":"Art. 8, last paragraph, of the 2022 CAO (left unchanged by the 2023 CAO): the rule does not affect art. 3 of the temporary agency work CAO of 4 December 2014 (125614/CO/124), which remains fully applicable; that CAO was not read.","evidenceIds":["e18","e19"]}],"timing":[{"text":"If possible before starting work on the temporary or mobile construction site, and in any case within the month following the start of their employment on a site (Dutch text); the French text counts from the start of their occupation, without 'on a site'.","evidenceIds":["e4","e5","e6","e7","e21"]},{"text":"Replaces the second paragraph of art. 8 of the CAO of 12 May 2022 from 15 April 2023; the first paragraph of art. 8 lapses on that date.","evidenceIds":["e1","e8"]},{"text":"Amending CAO concluded for an indefinite period, in force from 15 April 2023.","evidenceIds":["e9","e10"]},{"text":"General binding force: the agreement (183496/CO/124) was made generally binding by the royal decree of 21 February 2024 (Belgian Official Gazette of 6 March 2024), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 15 April 2023, less than a year before 6 March 2024, so it is generally binding from 15 April 2023.","evidenceIds":["e22","e23","e24","e25"]}],"quantities":[{"text":"One month after the start of employment on a site (maximum).","evidenceIds":["e6","e7"]}],"limitations":["Research package rq-be91b64ef67cfcf8cd15135bf9d16194 (p-ed1ad95963db515084fc936c). 'Sectorintreder' (sector entrant) is not defined in the 2022 or 2023 CAO: art. 1 of each defines only 'arbeiders' and 'Constructiv'; chapter 3 of the 2022 CAO is headed 'Specifieke bepalingen voor sectorintreders'.","Computing the month: the Dutch CAO text says 'binnen een termijn van de maand die volgt op het begin van hun tewerkstelling op een bouwplaats'; the French text says 'dans un délai d'un mois qui suit le début de leur occupation', without 'sur un chantier', so the two language versions differ on what starts the period (employment on a site, or employment). The statutory text (royal decree of 25 January 2001, art. 50bis § 3, inserted by the royal decree of 7 April 2023, in force 15 April 2023) says 'binnen een termijn van één maand nadat deze werknemer de werkzaamheden heeft aangevat', a period of one month after the worker started the works. Whether the month runs to the same date of the next month or otherwise is not settled by these texts.","The royal decree has its own presumption of training (art. 50bis § 2: an attestation of other training giving the § 1 knowledge, or at least five years' experience on temporary or mobile sites in the last ten years); how it relates to the CAO's art. 6 list is not settled here. lk-c1325838-7886-4c24-b5df-cbf601f3c681 records art. 8 of the 2022 CAO with the same 2023 replacement; this record keeps the amending CAO's wording.","Not triggered: a sector entrant who proves a valid VCA certificate or one of the other art. 6 grounds already meets the obligation and has no one-month deadline; a worker of an employer outside Joint Committee 124 is not covered by this CAO (the statutory duty of art. 50bis may still apply).","Students working on Saturday have a separate 5-working-day deadline (art. 8bis inserted by the CAO of 26 June 2023).","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The amending CAO of 14 September 2023 (183496/CO/124) was declared generally binding by royal decree of 21 February 2024 (archived as pc124-basic-safety-cao-binding-2024-02-21, Official Gazette 6 March 2024); the amended CAO of 12 May 2022 by royal decree of 17 February 2023 (archived as pc124-basic-safety-cao-binding-2023-02-17, Official Gazette 24 April 2023); it entered into force on 1 April 2022, more than a year earlier, so under art. 32 of the Act of 5 December 1968 it is generally binding from 24 April 2022. Evidence quotes come from the deposited copy, not from the Gazette text; the start of the general binding force is in the timing claims.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: two independent reviews found the exceptions empty although arts. 6 and 7 and art. 8, last paragraph, of the 2022 CAO set how the obligation is otherwise met; added them with evidence (e12 to e19). The actor now names the employer's statutory duty (art. 50bis, e20) and the CAO's scope (e11); the note on the month cites art. 50bis § 3 and the French wording (e21) instead of deferring to an unread decree, and the claim that the 2022 CAO defines 'sector entrant' was corrected."]}
```

## lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6

- inputSha256: `24d46473129dc475c0f3273fa5e37444c3365d6e6b15b880b29108507752cae8`
- dependencyDigests: `{}`
- passages: pc124-cao-2025-10-28-rest-days-2026/p-efab1d46acad19e07d9efa8c (context), pc124-cao-2025-10-28-rest-days-2026/p-dad0d0d609ca2e400bb7eab3 (cited), pc124-cao-2025-10-28-rest-days-2026/p-055670c3c6fffe4e4de0a93b (cited), pc124-cao-2025-10-28-rest-days-2026/p-727c9d178eacf98d951a0113 (cited), pc124-cao-2025-10-28-rest-days-2026/p-07eb2cd67a2076f555a9aba0 (context), pc124-cao-2025-10-28-rest-days-2026/p-59b4db834bf4e76cc18fd38e (context), pc124-cao-2025-10-28-rest-days-2026/p-88fe8ae9543b0cd815d1dcf4 (cited), pc124-cao-2025-10-28-rest-days-2026/p-0219c10de99ece440716d7c0 (cited), pc124-rest-days-cao-binding-2026-03-05/p-ca6ad86ad4b9023c526ab096 (context), pc124-rest-days-cao-binding-2026-03-05/p-46f9a1f20e8aa686bf6380fc (cited), pc124-rest-days-cao-binding-2026-03-05/p-0920d4583f58b258014450e4 (context), pc124-rest-days-cao-binding-2026-03-05/p-2ce1eef9587b705d2cb86c02 (cited), pc124-rest-days-cao-binding-2026-03-05/p-c6c7fdb63a753135a21b9d90 (context), pc124-rest-days-cao-binding-2026-03-05/p-dd4a6679fe7e0795e1d0a49a (cited), pc124-rest-days-cao-binding-2026-03-05/p-f9c76f696e1c979aa01c24ce (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6","kind":"obligation","title":"PC 124 collective rest days 2026: regime A (Flanders and German-speaking municipalities) and regime B (Wallonia) dates, Brussels decided at company level","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-dad0d0d609ca2e400bb7eab3","quote":"eveneens van toepassing op de uitzendkrachten"},{"id":"e2","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-dad0d0d609ca2e400bb7eab3","quote":"het 1e lid, en op het uitzendkantoor dat hen ter"},{"id":"e3","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-dad0d0d609ca2e400bb7eab3","quote":"mer: 172954/CO/124) te wijzigen wat betreft de"},{"id":"e4","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-dad0d0d609ca2e400bb7eab3","quote":"rustdagen voor 2026."},{"id":"e5","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-055670c3c6fffe4e4de0a93b","quote":"• Dinsdag 7 april2026;"},{"id":"e6","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-055670c3c6fffe4e4de0a93b","quote":"El Woensdag 8 april2026;"},{"id":"e7","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-055670c3c6fffe4e4de0a93b","quote":"El Maandag 28 december 2026;"},{"id":"e8","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-055670c3c6fffe4e4de0a93b","quote":"El Dinsdag 29 december 2026;"},{"id":"e9","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-055670c3c6fffe4e4de0a93b","quote":"El Woensdag 30 december 2026;"},{"id":"e10","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-055670c3c6fffe4e4de0a93b","quote":"El Donderdag 31 december 2026."},{"id":"e11","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-055670c3c6fffe4e4de0a93b","quote":"El Woensdag 29 april2026;"},{"id":"e12","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-055670c3c6fffe4e4de0a93b","quote":"• Donderdag 30 april2026;"},{"id":"e13","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-055670c3c6fffe4e4de0a93b","quote":"• Maandag 28 december 2026;"},{"id":"e14","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-055670c3c6fffe4e4de0a93b","quote":"• Woensdag 30 december 2026;"},{"id":"e15","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-055670c3c6fffe4e4de0a93b","quote":"vestigingseenheden, gelegen in het Vlaamse"},{"id":"e16","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-055670c3c6fffe4e4de0a93b","quote":"Gewest en in de gemeenten die behoren tot de"},{"id":"e17","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-727c9d178eacf98d951a0113","quote":"Het regime B is van toepassing op de arbeiders,"},{"id":"e18","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-727c9d178eacf98d951a0113","quote":"vestigingseenheden, gelegen in het Waalse"},{"id":"e19","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-727c9d178eacf98d951a0113","quote":"Gewest (met uitzondering van de gemeenten die"},{"id":"e20","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-727c9d178eacf98d951a0113","quote":"gelegen in het Brussels Gewest, van de"},{"id":"e21","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-727c9d178eacf98d951a0113","quote":"toepasselijke regime (A of B) bepaald op"},{"id":"e22","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-88fe8ae9543b0cd815d1dcf4","quote":"\"§ 5. Voor de toekenning van de vergoeding van"},{"id":"e23","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-0219c10de99ece440716d7c0","quote":"werkgever, en voor de uitzendkrachten.\""},{"id":"e24","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-0219c10de99ece440716d7c0","quote":"is gesloten voor een bepaalde duur. Ze treedt in"},{"id":"e25","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-0219c10de99ece440716d7c0","quote":"werking op 1januari 2026 en houdt op van kracht"},{"id":"e26","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-0219c10de99ece440716d7c0","quote":"te zijn op 31 december 2026."},{"id":"e27","sourceId":"pc124-cao-2025-10-28-rest-days-2026","passageId":"p-0219c10de99ece440716d7c0","quote":"werking op 1januari 2026 en houdt op van kracht entre en vigueur le 1er janvier 2026 et expire le 31\nte zijn op 31 december 2026."},{"id":"e28","sourceId":"pc124-rest-days-cao-binding-2026-03-05","passageId":"p-46f9a1f20e8aa686bf6380fc","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 28 oktober 2025, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 10 februari 2022 betreffende de arbeidsduurvermindering (rustdagen 2026)."},{"id":"e29","sourceId":"pc124-rest-days-cao-binding-2026-03-05","passageId":"p-2ce1eef9587b705d2cb86c02","quote":"Publicatie van 17 maart 2026"},{"id":"e30","sourceId":"pc124-rest-days-cao-binding-2026-03-05","passageId":"p-dd4a6679fe7e0795e1d0a49a","quote":"Ze treedt in werking op 1 januari 2026 en houdt op van kracht te zijn op 31 december 2026."},{"id":"e31","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"PC 124 employers and their workers, including agency workers placed with a PC 124 undertaking and the temporary-work agency.","evidenceIds":["e1","e2"]},"action":{"text":"Apply the 2026 rest days (working-time reduction) of the regime that applies to the worker's establishment unit.","evidenceIds":["e3","e4","e15","e17"]},"conditions":[{"text":"Regime A applies to workers in establishment units in the Flemish Region and in municipalities of the German-speaking Community, unless the company opted for the other regime under art. 2/1.","evidenceIds":["e15","e16"]},{"text":"Regime B applies to workers in establishment units in the Walloon Region (excluding German-speaking municipalities), unless the company opted otherwise under art. 2/1.","evidenceIds":["e17","e18","e19"]},{"text":"For establishment units in the Brussels-Capital Region, the regime (A or B) is determined at company level under art. 2/2.","evidenceIds":["e20","e21"]},{"text":"The Constructiv management committee sets the modalities for the rest-day compensation in special cases such as change of employer and for agency workers (new art. 5 § 5).","evidenceIds":["e22","e23"]}],"timing":[{"text":"Regime A: Tuesday 7 April, Wednesday 8 April, Monday 28, Tuesday 29, Wednesday 30 and Thursday 31 December 2026.","evidenceIds":["e5","e6","e7","e8","e9","e10"]},{"text":"Regime B: Wednesday 29 April, Thursday 30 April, Monday 28, Tuesday 29, Wednesday 30 and Thursday 31 December 2026.","evidenceIds":["e11","e12","e13","e8","e14","e10"]},{"text":"Fixed-term CAO in force from 1 January 2026 to 31 December 2026.","evidenceIds":["e24","e25","e26"]},{"text":"General binding force: the agreement (196413/CO/124) was made generally binding by the royal decree of 5 March 2026 (Belgian Official Gazette of 17 March 2026), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2026, less than a year before 17 March 2026, so it is generally binding from 1 January 2026.","evidenceIds":["e28","e29","e30","e31"]}],"quantities":[{"text":"Six CAO rest days in 2026 under each regime; four December days are common to both. These six come on top of the rest days fixed by royal decree (see limitations).","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12","e13","e14"]}],"limitations":["Research package rq-8258f1c0c6c4911a49cc4a06e95a3413 (p-dad0d0d609ca2e400bb7eab3, p-055670c3c6fffe4e4de0a93b, p-727c9d178eacf98d951a0113, p-88fe8ae9543b0cd815d1dcf4).","The bullet glyphs are OCR noise (\"El\", \"•\", \"CD\", \"Il\"); dates were read in both Dutch and French columns and match. 31 December 2026 appears in both regimes.","Covers only rest days for 2026 (amendment of the CAO of 10 February 2022 on reduction of working time, 172954/CO/124). Rest days for 2027-2028 are governed by the separate CAO of 2 July 2026 (archived as pc124-cao-2026-07-02-rest-days), not read here.","These six CAO rest days are additional to the rest days fixed under art. 2 of royal decree no. 213 of 26 September 1983 (art. 2 of the CAO of 10 February 2022: \"Onverminderd het aantal rustdagen vastgesteld in toepassing van artikel 2 van het koninklijk besluit nr. 213\"). For 2026 the royal decree of 19 December 2025 (archived as pc124-rest-days-royal-decree-2025-12-19) fixes six further rest days for all PC 124 workers regardless of regime: Friday 2 January, Friday 15 May and Monday 21 to Thursday 24 December 2026. A 2026 calendar therefore needs both sets (12 days).","Payment of rest days (via Constructiv or the employer) and the ban on employing workers on rest days with its exceptions (art. 3) are governed by the 2022 CAO, not read here. For Flie, these dates are candidates for a sector calendar of non-working days per establishment region.","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The CAO of 28 October 2025 (196413/CO/124) was declared generally binding by royal decree of 5 March 2026 (archived as pc124-rest-days-cao-binding-2026-03-05, Official Gazette 17 March 2026), whose annex reproduces the agreement. Evidence quotes come from the deposited copy, not from the Gazette text; the start of the general binding force is in the timing claims.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e27","e28","e29","e30","e31"],"note":"Art. 7: the amending agreement takes effect on 1 January 2026. The general binding force runs from the same date (royal decree of 5 March 2026, Gazette of 17 March 2026; art. 32 of the Act of 5 December 1968)."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e27"],"note":"Exclusive. Art. 7: the amending agreement ceases to have effect on 31 December 2026."},"verifiedOn":"2026-12-24"}}
```

## lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209

- inputSha256: `5295a53db98606e20b12ae5666e39daf8add9158aa02fc5bf366fadcd5edfa5c`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-03-19-safety-refresher/p-c9c1dbb72ed187b97a391bc1 (context), pc124-cao-2026-03-19-safety-refresher/p-38c8db9108822a7fc4463fa5 (cited), pc124-cao-2026-03-19-safety-refresher/p-eb5fee3748cd0d2f04168e9f (cited), pc124-cao-2026-03-19-safety-refresher/p-5493d6dd668d969204b44ab9 (cited), pc124-cao-2026-03-19-safety-refresher/p-9e1d23ab0625e152f92765f6 (cited), pc124-cao-2026-03-19-safety-refresher/p-0a46e497f255a8a6d76c7e5d (cited), pc124-cao-2026-03-19-safety-refresher/p-0de4de82c43787c4fa7cfe2a (cited), pc124-cao-2026-03-19-safety-refresher/p-0456e8ae4afacef362f6435f (context), pc124-cao-2026-03-19-safety-refresher/p-5de3a6555acf30cc909a9f7a (cited), pc124-cao-2022-05-12-basic-safety/p-08c5b326d37ea8a81584a5f9 (cited), pc124-cao-2022-05-12-basic-safety/p-91124188e214001beb8fd084 (context), pc124-safety-cao-binding-2026-09-03/p-580f556e467b26436cc9acf9 (context), pc124-safety-cao-binding-2026-09-03/p-0ab7eb48116467c2e3840ec6 (cited), pc124-safety-cao-binding-2026-09-03/p-a794b47587c4b1359a0ba1e0 (context), pc124-safety-cao-binding-2026-09-03/p-09950557de83032859c83924 (cited), pc124-safety-cao-binding-2026-09-03/p-5dabd3bbccf46c2a792afb9f (context), pc124-safety-cao-binding-2026-09-03/p-c5490138f5b76d2b59951341 (cited), pc124-safety-cao-binding-2026-09-03/p-49ad5a807ce57d98bbe5bb28 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209","kind":"obligation","title":"PC 124 workers must refresh their basic safety training every 10 years from 1 April 2026; transitional deadline 31 December 2035 for workers exempted under art. 6 who entered before 1 April 2026","jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-38c8db9108822a7fc4463fa5","quote":"overeenkomstig de wet van 4 augustus 1996"},{"id":"e2","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-38c8db9108822a7fc4463fa5","quote":"\"Artil<el 11/1. § 1. Vanaf 1 april 2026 zijn de"},{"id":"e3","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-eb5fee3748cd0d2f04168e9f","quote":"collectieve overeenkomst verplicht orn, naar"},{"id":"e4","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-eb5fee3748cd0d2f04168e9f","quote":"analogie met de verplichte hernieuwing van"},{"id":"e5","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-eb5fee3748cd0d2f04168e9f","quote":"VCA-diploma's, een opfrissing van de"},{"id":"e6","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-eb5fee3748cd0d2f04168e9f","quote":"(basis)veiligheidsopleiding te volgen."},{"id":"e7","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-5493d6dd668d969204b44ab9","quote":"(basis)veiligheidsopleiding moet elke 10 jaar"},{"id":"e8","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-5493d6dd668d969204b44ab9","quote":"plaatsvinden. De eerste maal 10 jaar nadat de"},{"id":"e9","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-5493d6dd668d969204b44ab9","quote":"veiligheid is gevolgd. Deze termijn van 10 jaar"},{"id":"e10","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-5493d6dd668d969204b44ab9","quote":"gaat in op de datum die vermeld staat op het"},{"id":"e11","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-5493d6dd668d969204b44ab9","quote":"attest dat is afgegeven bij het volgen van de"},{"id":"e12","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-9e1d23ab0625e152f92765f6","quote":"de (basis)veiligheidsopleiding geldt ook voor de"},{"id":"e13","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-9e1d23ab0625e152f92765f6","quote":"overeenkomst die overeenkomstig artikel 6"},{"id":"e14","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-9e1d23ab0625e152f92765f6","quote":"paragraaf die vcor 1 april 2026 in de sector zijn"},{"id":"e15","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-9e1d23ab0625e152f92765f6","quote":"van de (basis) veiligheidsopleiding uiterlijk op 31"},{"id":"e16","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-9e1d23ab0625e152f92765f6","quote":"december 2035 plaatsvinden. Vervolgens"},{"id":"e17","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-9e1d23ab0625e152f92765f6","quote":"paragraaf die na 31 maart 2026 in de sector"},{"id":"e18","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-9e1d23ab0625e152f92765f6","quote":"uiterlijk 10 jaar na hun intrede in de sector."},{"id":"e19","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-0a46e497f255a8a6d76c7e5d","quote":"Vervolgens moeten zij elke 10 jaar een nieuwe"},{"id":"e20","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-0a46e497f255a8a6d76c7e5d","quote":"verplichte opfrissing van de (basis)"},{"id":"e21","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-5de3a6555acf30cc909a9f7a","quote":"geïntegreerd in deze verplichte bijscholings- of"},{"id":"e22","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-5de3a6555acf30cc909a9f7a","quote":"Artlkel 5. Deze overeenkomst wordt gesloten"},{"id":"e23","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-5de3a6555acf30cc909a9f7a","quote":"1 april 2026. Zij is onderworpen aan dezelfde"},{"id":"e24","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-0de4de82c43787c4fa7cfe2a","quote":"§ 4. Het behalen van een nieuw VCA-diploma"},{"id":"e25","sourceId":"pc124-cao-2026-03-19-safety-refresher","passageId":"p-0de4de82c43787c4fa7cfe2a","quote":"geldt eveneens als alternatief voor de verplichte"},{"id":"e26","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-08c5b326d37ea8a81584a5f9","quote":"het Bouwbedrijf ressorteren en op de arbeiders die"},{"id":"e27","sourceId":"pc124-safety-cao-binding-2026-09-03","passageId":"p-0ab7eb48116467c2e3840ec6","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen."},{"id":"e28","sourceId":"pc124-safety-cao-binding-2026-09-03","passageId":"p-09950557de83032859c83924","quote":"Publicatie van 28 september 2026"},{"id":"e29","sourceId":"pc124-safety-cao-binding-2026-09-03","passageId":"p-c5490138f5b76d2b59951341","quote":"Zij treedt in werking op 1 april 2026."},{"id":"e30","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Manual workers (arbeiders) employed by PC 124 employers: art. 1 of the basic safety training CAO of 12 May 2022, which this CAO amends, limits it to those employers and the manual workers they employ.","evidenceIds":["e2","e3","e26"]},"action":{"text":"Must follow a refresher of the (basic) safety training, by analogy with the mandatory renewal of VCA diplomas.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Workers who followed the basic safety training: first refresher 10 years after that training, counted from the date on the attestation issued for it (chapter 2 of the 2022 CAO), then every 10 years.","evidenceIds":["e7","e8","e9","e10","e11"]},{"text":"The refresher also applies to workers who meet the basic safety training obligation through art. 6 of the 2022 CAO (exemptions such as VCA or experience).","evidenceIds":["e12","e13"]},{"text":"For those art. 6 workers who entered the sector before 1 April 2026: first refresher by 31 December 2035 at the latest; for those entering after 31 March 2026: within 10 years of entering the sector; then every 10 years.","evidenceIds":["e14","e15","e16","e17","e18","e19","e20"]},{"text":"Posted workers: the Constructiv management committee of art. 23 of its statutes is tasked with analysing how they can be integrated into the refresher (art. 11/3); this is not an exception, and their coverage is not settled.","evidenceIds":["e21"]}],"exceptions":[{"text":"Obtaining a new VCA diploma is also a valid alternative to the mandatory refresher (art. 11/1 § 4). The refresher's minimum content and duration (at least 8 hours, art. 11/2) are recorded in lk-56637bd9-12f9-4482-8997-b5c8009cb75e.","evidenceIds":["e24","e25"]}],"timing":[{"text":"Amending CAO concluded for an indefinite period, in force from 1 April 2026.","evidenceIds":["e22","e23"]},{"text":"Obligation applies from 1 April 2026.","evidenceIds":["e2"]},{"text":"General binding force: the agreement (199090/CO/124) was made generally binding by the royal decree of 3 September 2026 (Belgian Official Gazette of 28 September 2026), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 April 2026, less than a year before 28 September 2026, so it is generally binding from 1 April 2026.","evidenceIds":["e27","e28","e29","e30"]}],"quantities":[{"text":"Every 10 years; transitional deadline 31 December 2035.","evidenceIds":["e7","e15","e16"]}],"limitations":["Research package rq-aa37315d9354a7e3b19d752c876ba375 (p-38c8db9108822a7fc4463fa5, p-eb5fee3748cd0d2f04168e9f, p-5493d6dd668d969204b44ab9, p-9e1d23ab0625e152f92765f6, p-0a46e497f255a8a6d76c7e5d).","The CAO does not state who bears the cost or whether refresher time is paid working time in the passages read. The Constructiv management committee is to analyse how posted workers can be integrated (art. 11/3, context); posted workers are not clearly covered yet.","The statutory basic safety training also has a repetition duty: under the royal decree of 25 January 2001, art. 50bis § 3, second paragraph (inserted by the royal decree of 7 April 2023), the training is repeated at regular intervals unless the employer can show that the workers' knowledge stays current (lk-46b2da9b-92ec-4930-9baa-4b136ed4cab9). The 10-year refresher here is the sectoral CAO duty. For Flie, the attestation date and sector-entry date per worker would drive a refresher deadline.","Not settled by the text: for workers who followed the basic safety training itself and whose attestation is more than 10 years old on 1 April 2026, § 2 gives no transitional deadline (the 31 December 2035 deadline of § 3 covers only the art. 6 workers). Not triggered: a worker who obtains a new VCA diploma meets the refresher through § 4; a white-collar employee is outside the CAO.","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The amending CAO of 19 March 2026 (199090/CO/124) was declared generally binding by royal decree of 3 September 2026 (archived as pc124-safety-cao-binding-2026-09-03, Official Gazette 28 September 2026), whose annex reproduces the agreement. The amended CAO of 12 May 2022 was declared generally binding by royal decree of 17 February 2023 (archived as pc124-basic-safety-cao-binding-2023-02-17, Official Gazette 24 April 2023); it entered into force on 1 April 2022, more than a year earlier, so under art. 32 of the Act of 5 December 1968 it is generally binding from 24 April 2022. Evidence quotes come from the deposited copy, not from the Gazette text; the start of the general binding force is in the timing claims.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: two independent reviews found the § 4 alternative (a new VCA diploma) missing; added as the exception (e24, e25). The posted-workers point is not an exception and moved to conditions as an open point; the actor now says manual workers (arbeiders) with the 2022 CAO's art. 1 (e26); the claim that the statutory training has no repetition duty was corrected (art. 50bis § 3)."]}
```

## lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1

- inputSha256: `658833a7cd2f8fd3d87fcea710706ce5cc329bf520a82f8fdaaad3c1ea513cc5`
- dependencyDigests: `{}`
- passages: pc124-frost-allowance-cao-binding-2026-10-22/p-2b414d13ba3c8d114aa4c723 (cited), pc124-frost-allowance-cao-binding-2026-10-22/p-74b2983a37aeb1a97e5d37f9 (context), pc124-frost-allowance-cao-binding-2026-10-22/p-e1b317f43f114b740cfd560b (cited), pc124-frost-allowance-cao-binding-2026-10-22/p-68463ed5995582570f8cc08d (cited), pc124-frost-allowance-cao-binding-2026-10-22/p-0b9d784ee296c1515f31e12b (cited), pc124-frost-allowance-cao-binding-2026-10-22/p-aec7793199330205ea199cbd (context), pc124-frost-allowance-cao-binding-2026-10-22/p-ce04b1587e2c6c7ba1095a3a (cited), pc124-frost-allowance-cao-binding-2026-10-22/p-2e23de1f99482586f80ad717 (context), pc124-frost-allowance-cao-binding-2026-10-22/p-3ecf8d6fe3b0810663b0d6d6 (context), pc124-frost-allowance-binding-royal-decree-2024-01-25/p-aaca73633bd0c594d0a9885b (cited), pc124-frost-allowance-binding-royal-decree-2024-01-25/p-d02693866e6fd6015d86aa28 (context), pc124-frost-allowance-binding-royal-decree-2024-01-25/p-720d476872879c25be56962e (cited), pc124-frost-allowance-binding-royal-decree-2024-01-25/p-a5298f5f76e3e046bbf545e0 (cited), pc124-frost-allowance-binding-royal-decree-2024-01-25/p-746162a0c9474b2ef944a6ec (context), pc124-frost-allowance-binding-royal-decree-2024-01-25/p-7be01f6da141a5e6107f0ad2 (context), pc124-frost-allowance-binding-royal-decree-2024-01-25/p-29dcde44c655e801fa4cba10 (cited), pc124-frost-allowance-binding-royal-decree-2024-01-25/p-37e70d16c9e564d609779d3c (context), pc124-frost-allowance-binding-royal-decree-2024-01-25/p-90d9f928caf5e92a5115033c (context), pc124-frost-allowance-binding-royal-decree-2024-01-25/p-f25afb6117ae18f7e10ebd5f (cited), pc124-frost-allowance-binding-royal-decree-2024-01-25/p-52f5a3edfb216d840a7eefbe (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-dc25936b21812f56c7487233 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-f46b02ed20d9b6c550a4695b (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-305534be350c536eb620f16c (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-a55451a476d8bf4a01688b77 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-ad492a1848842f83193deeff (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-2d9531bf87846732f48f85de (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-fa62c8147e946f7cb029fb13 (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-570a9cf8be09073fa704809f (cited), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-a90632d1e1e2ae50188db9df (context), pc124-extension-cao-2025-07-03-binding-2026-01-11/p-45832e2b742ea7f37a7887e7 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1","kind":"reference","title":"Royal decree of 22 October 2026 (Official Gazette 12 November 2026) makes generally binding the PC 124 CAO of 5 February 2026 on Constructiv's special supplementary frost allowance (199118/CO/124), which runs from 1 October 2025 to 30 September 2027 and repeals 181716/CO/124 from 1 October 2025","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-frost-allowance-cao-binding-2026-10-22","passageId":"p-2b414d13ba3c8d114aa4c723","quote":"Inhoudstafel van 12 november 2026"},{"id":"e2","sourceId":"pc124-frost-allowance-cao-binding-2026-10-22","passageId":"p-e1b317f43f114b740cfd560b","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 5 februari 2026"},{"id":"e3","sourceId":"pc124-frost-allowance-cao-binding-2026-10-22","passageId":"p-68463ed5995582570f8cc08d","quote":"Toekenning door Constructiv van een bijzondere aanvullende vorstvergoeding (Overeenkomst geregistreerd op 7 april 2026 onder het nummer 199118/CO/124)"},{"id":"e4","sourceId":"pc124-frost-allowance-cao-binding-2026-10-22","passageId":"p-ce04b1587e2c6c7ba1095a3a","quote":"Art. 7. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Ze treedt in werking op 1 oktober 2025 en houdt op van kracht te zijn op 30 september 2027."},{"id":"e5","sourceId":"pc124-frost-allowance-cao-binding-2026-10-22","passageId":"p-ce04b1587e2c6c7ba1095a3a","quote":"Deze collectieve arbeidsovereenkomst heft vanaf 1 oktober 2025 de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de toekenning door Constructiv van een bijzondere aanvullende vorstvergoeding (registratienummer 181716/CO/124) op."},{"id":"e6","sourceId":"pc124-frost-allowance-cao-binding-2026-10-22","passageId":"p-0b9d784ee296c1515f31e12b","quote":"Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comit"},{"id":"e7","sourceId":"pc124-frost-allowance-binding-royal-decree-2024-01-25","passageId":"p-aaca73633bd0c594d0a9885b","quote":"Inhoudstafel van 15 februari 2024"},{"id":"e8","sourceId":"pc124-frost-allowance-binding-royal-decree-2024-01-25","passageId":"p-720d476872879c25be56962e","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023"},{"id":"e9","sourceId":"pc124-frost-allowance-binding-royal-decree-2024-01-25","passageId":"p-a5298f5f76e3e046bbf545e0","quote":"(Overeenkomst geregistreerd op 21 augustus 2023 onder het nummer 181716/CO/124)"},{"id":"e10","sourceId":"pc124-frost-allowance-binding-royal-decree-2024-01-25","passageId":"p-29dcde44c655e801fa4cba10","quote":"Art. 3. Het forfaitair dagbedrag van de bijzondere aanvullende vorstvergoeding is gelijk aan 5,35 EUR bruto"},{"id":"e11","sourceId":"pc124-frost-allowance-binding-royal-decree-2024-01-25","passageId":"p-f25afb6117ae18f7e10ebd5f","quote":"Ze treedt in werking op 1 oktober 2023 en houdt op van kracht te zijn op 30 september 2025."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"de bekendmaking ervan terugwerken."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding"},{"id":"e16","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-f46b02ed20d9b6c550a4695b","quote":"(registratienummer : 181716/CO/124) wordt artikel 7 vervangen door de volgende bepaling :\n\"Art. 7. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Ze treedt in werking op 1 oktober 2023 en houdt op van kracht te zijn op 31 december 2025.\"."},{"id":"e17","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-ad492a1848842f83193deeff","quote":"In afwijking op het 1ste lid treden de artikelen 3 en 4 in werking op 1 oktober 2025 en houden op van kracht te zijn op 31 december 2025."},{"id":"e18","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-570a9cf8be09073fa704809f","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 3 juli 2025"},{"id":"e19","sourceId":"pc124-extension-cao-2025-07-03-binding-2026-01-11","passageId":"p-45832e2b742ea7f37a7887e7","quote":"Inhoudstafel van 23 januari 2026"}],"actor":{"text":"Employers and blue-collar workers under Joint Committee 124 (construction).","evidenceIds":["e6"]},"action":{"text":"The royal decree declares generally binding the annexed agreement of 5 February 2026 on the special supplementary frost allowance paid by Constructiv (registered 7 April 2026 under 199118/CO/124).","evidenceIds":["e2","e3"]},"timing":[{"text":"The agreement is concluded for a fixed term from 1 October 2025 to 30 September 2027 and repeals from 1 October 2025 the agreement of 26 June 2023 on the same allowance (181716/CO/124).","evidenceIds":["e4","e5"]},{"text":"Royal decree published in the Official Gazette of 12 November 2026.","evidenceIds":["e1"]},{"text":"Under art. 32 of the Act of 5 December 1968 the general-binding royal decree takes effect from the agreement's entry into force but can never take effect more than one year before its publication: with publication on 12 November 2026, the decree takes effect from 12 November 2025, not from 1 October 2025. From 1 October 2025 to 11 November 2025 the agreement binds only the signatory organisations, the employers that are members of them or signed it, and their workers (art. 19); which rules on this allowance bind other PC 124 employers in that period, including the extended agreement of 26 June 2023, is not settled here. Under art. 33 the decree ceases to have effect when the fixed term ends (30 September 2027).","evidenceIds":["e1","e4","e12","e13","e14","e15"]},{"text":"The repealed agreement of 26 June 2023 (registered 21 August 2023 under 181716/CO/124) had itself been made generally binding by royal decree of 25 January 2024 (Official Gazette 15 February 2024); its Gazette annex gives EUR 5.35 gross a day and a term from 1 October 2023 to 30 September 2025. The agreement of 3 July 2025 (made generally binding by royal decree of 11 January 2026, Official Gazette 23 January 2026) extended that term to 31 December 2025 (art. 4, in force from 1 October 2025 under art. 14), but the agreement of 5 February 2026 repeals the 2023 agreement from 1 October 2025.","evidenceIds":["e7","e8","e9","e10","e11","e16","e17","e18","e19","e5"]}],"limitations":["Research package rq-5b7fb757f2bb01f37c6974ca5b6db628 (batch P1-041). Assigned passage: p-ce04b1587e2c6c7ba1095a3a (art. 7 of the annexed agreement and the closing formula); art. 1 of the decree, the annex heading and art. 1 of the agreement are context.","Royal decree of 22 October 2026 (legislation, Numac 2026202561) under art. 28 of the Act of 5 December 1968; the annex is the sectoral agreement. The decree itself contains no entry-into-force clause in the archived text; its effect follows arts. 32 and 33 of the Act of 5 December 1968 (see timing).","The substance of the agreement (EUR 6 gross per day for bad-weather days with frost allowance in the winters named in art. 2, paid by Constructiv in June 2026 and June 2027, minimum EUR 15) is already stated, from the deposited agreement, in lk-86a0cd96 (batch P1-040), which also records this binding decree; this proposition does not repeat it. The Gazette annex carries the same dates as the deposited text, including the drafting question on which winters are meant (noted in lk-86a0cd96). The repealed agreement 181716/CO/124 is now archived as pc124-cao-2023-06-26-special-frost-allowance (deposited text) and its binding royal decree of 25 January 2024 (Official Gazette 15 February 2024, numac 2024200094) as pc124-frost-allowance-binding-royal-decree-2024-01-25, whose annex matches the deposited text on arts. 2, 3, 4 and 7 (compared 9 December 2026): EUR 5.35 gross a day (art. 3) for the winters 1 October 2022 - 30 April 2023 and 1 October 2023 - 30 April 2024 (art. 2), paid by Constructiv in June 2024 and June 2025 (art. 4), in force 1 October 2023 to 30 September 2025 (art. 7), a term that the agreement of 3 July 2025 (194542/CO/124, archived as pc124-extension-cao-2025-07-03-binding-2026-01-11, art. 4) extended to 31 December 2025.","HTML Gazette or Justel text extracted per block; accented characters are partly replaced by '�' in the extraction and quotes stop before them.","For Flie: the frost allowance agreement is generally binding on every PC 124 employer from 12 November 2025 (art. 32 of the Act of 5 December 1968) until 30 September 2027; for 1 October 2025 to 11 November 2025 it binds only employers bound under art. 19 of that Act (see timing for the extended 2023 agreement). Constructiv pays the allowance, the employer only records bad-weather days correctly.","LR5 improvement 2026-12-16: the date of general binding effect, previously 'not analysed' and described as 'normally the agreement's own start, retroactively', is now derived from art. 32 of the Act of 5 December 1968 (archived as collective-agreements-act-1968): no more than one year before publication on 12 November 2026, so from 12 November 2025; art. 19 (binding on signatories and members before that) and art. 33 (end of effect at expiry of the fixed term) added; the Flie note is dated accordingly.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### pc124-cao-2025-10-28-rest-days-2026 p-727c9d178eacf98d951a0113 (cited by lk-05eeba3d-7f20-4ad9-8703-a5d491127a00, lk-5c39045c-33e8-425e-9bf5-6930d5531c70, lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6)

```text
afwijking bepaald op ondernemingsvlak au niveau de l'entreprise conformément à
overeenkomstig artikel 2/1 van deze collectieve l'article 2/1 de cette convention collective de
arbeidsovereenkomst. travail.
Het regime B is van toepassing op de arbeiders, Le régime B s'applique aux ouvriers visés à
bedoeld in artikel1, die tewerkgesteld zijn in de l'article 'l " qui sont occupés dans les unités
vestigingseenheden, gelegen in het Waalse d'établissement situées dans la Région
Gewest (met uitzondering van de gemeenten die Wallonne des entreprises visées à l'article 1er (à
behoren tot de Duitstalige Gemeenschap), van l'exception des communes relevant de la
de ondernemingen bedoeld in artikel 1, Communauté germanophone), sauf dérogation
behoudens afwijking bepaald op ondernemings- déterminée au niveau de l'entreprise
vlak overeenkomstig artikel 2/1 van deze conformément à l'article 2/1 de cette
collectieve arbeidsovereenkomst. convention collective de travail.
Voor de arbeiders, bedoeld in artikel 1, die Pour les ouvriers visés à l'article 1er qui sont
tewerkgesteld zijn in de vestigingseenheden, occupés dans les unités d'établissement
gelegen in het Brussels Gewest, van de situées en Région de Bruxelles-Capitale des
ondernemingen bedoeld in artikel 1, wordt het entreprises visées à l'article 1er, le régime
toepasselijke regime (A of B) bepaald op applicable (A ou B) est déterminé au niveau de
ondernemingsvlak overeenkomstig artikel 2/2 l'entreprise conformément à l'article 2/2 de
van deze collectieve overeenkomst." cette convention collective de travail."
CAO wllzlging rustdagen 2026 - 28.10.2025 - CCT modification jours de repos 2026 - 2
```

### pc124-cao-2025-10-28-rest-days-2026 p-07eb2cd67a2076f555a9aba0 (cited by lk-05eeba3d-7f20-4ad9-8703-a5d491127a00, lk-5c39045c-33e8-425e-9bf5-6930d5531c70, lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6)

```text
Artil<el 4. In de voormelde collectieve Article 4. Dans la convention collective de
arbeidsovereenkomst van 10 februari 2022 travail précitée du 10 février 2022, est inséré un
wordt een artiket 2/1 ingevoegd dat als volgt article 2/1 libellé comme suit:
luidt:
"Artikel 2/1. Wanneer voor de rustdagen voor "Article 2/1. Lorsque pour les jours de repos
2026 regime A of B van toepassing is volgens pour 2026, le régime A ou B est applicable selon
```

### pc124-cao-2025-10-28-rest-days-2026 p-614668f932fd2b12c3858033 (cited by lk-05eeba3d-7f20-4ad9-8703-a5d491127a00, lk-5c39045c-33e8-425e-9bf5-6930d5531c70)

```text
artikel 2 van deze collectieve arbeids- l'article 2 de cette convention collective de
overeenkomst, kan op ondernemingsvlak travail, il est possible, au niveau de l'entreprise,
gekozen worden voor de toepassing van het d'opter pour l'application de l'autre régime
andere regime mits toepassing van de volgende moyennant le respect des modalités suivantes:
modaliteiten:
• Indien er een syndicale afvaardiging • S'il Y a une délégation syndicale dans
aanwezig is in de onderneming, wordt dit l'entreprise, la décision sera prise
samen in een schriftelijk akkoord met de conjointement avec la délégation syndicale
syndicale afvaardiging beslist tegen dans un accord écrit pour le 1er décembre
1 december 2025; 2025 ;
• Is er geen syndicale afvaardiging, dan moet • S'il n'y a pas de délégation syndicale,
de werkgever, indien hij het andere regime l'employeur, s'il souhaite appliquer l'autre
wenst toe te passen, daartoe een beslissing régime, doit prendre une décision avant le 1er
nemen voor 1 december 2025 en een bericht décembre 2025 et afficher un avis reprenant
met deze beslissing aanplakken in de cette décision dans les locaux de
lokalen van de onderneming voor 15 l'entreprise avant le 15 décembre 2025.
december 2025;
Il De werkgever stelt Constructiv in kennis van • L'employeur informe Constructiv de
het akkoord of de beslissing om het andere l'accord ou de la décision d'appliquer l'autre
regime toe te passen, volgens de régime, selon les modalités fixées par le
```

### pc124-cao-2025-10-28-rest-days-2026 p-59b4db834bf4e76cc18fd38e (cited by lk-05eeba3d-7f20-4ad9-8703-a5d491127a00, lk-5c39045c-33e8-425e-9bf5-6930d5531c70, lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6)

```text
modaliteiten bepaald door het Comité de gestion visé à l'article 21 des
Beheerscomité bedoeld in artikel 21 van de statuts de Constructiv ;
statuten van Constructiv;
Il Bij gebrek aan akkoord of beslissing om het • A défaut d'accord ou de décision d'appliquer
andere regime toe te passen tegen de l'autre régime dans les délais précités, le
voormelde data, is het regime zoals bepaald régime tel que déterminé à l'article 2 de
in artikel 2 van deze collectieve arbeids- cette convention collective de travail est
overeenkomst van toepassing." d'application."
Artil<el 5. In de voormelde collectieve Article 5. Dans la convention collective de
arbeidsovereenkomst van 10 februari 2022 travail précitée du 10 février 2022, est inséré un
wordt een artikel 2/2 ingevoegd dat als volgt article 2/2 libellé comme suit:
luidt:
"Artikel 2/2. Wanneer voor de rustdagen voor "Article 2/2. Lorsque le régime applicable pour
2026 het toepasselijke regime op les jours de repos de 2026 doit être déterminé au
ondernemingsvlak moet bepaald worden, niveau de l'entreprise, cela se fait selon les
gebeurt dit mits toepassing van de volgende modalités suivantes:
modaliteiten:
CAO wijziging rustdagen 2026 - 28.10.2025 - CCT modification jours de repos 2026 - 3
III Indien er een syndicale afvaardiging III S'il Y a une délégation syndicale dans
aanwezig is in de onderneming, wordt dit l'entreprise, la décision sera prise
```

### pc124-cao-2025-10-28-rest-days-2026 p-88fe8ae9543b0cd815d1dcf4 (cited by lk-05eeba3d-7f20-4ad9-8703-a5d491127a00, lk-5c39045c-33e8-425e-9bf5-6930d5531c70, lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6)

```text
samen in een schriftelijk akkoord met de conjointement avec la délégation syndicale
syndicale afvaardiging beslist tegen dans un accord écrit pour le 1er décembre
1 december 2025; 2025 ;
III Is er geen syndicale afvaardiging of bij gebrek III S'il n'y a pas de délégation syndicale ou à
aan akkoord met de syndicale afvaardiging, défaut d'accord avec la délégation
beslist de werkgever voor 15 december 2025 syndicale, l'employeur décide avant le 15
en een bericht met deze beslissing wordt in décembre 2025 et un avis reprenant cette
de lokalen van de onderneming aangeplakt décision est affiché dans les locaux de
voor de voormelde datum; l'entreprise avant la date susmentionnée:
ID De werkgever stelt Constructiv in kennis van ID L'employeur informe Constructiv de
het akkoord of de beslissing, volgens de l'accord ou de la décision selon les
modaliteiten bepaald door het modalités fixées par le Comité de gestion
Beheerscomité bedoeld in artikel 21 van de visé à l'article 21 des statuts de
statuten van Constructiv." Constructiv."
Artil<el 6. In artikel 5 van de voormelde Article 6. A l'article 5 de la convention collective
collectieve arbeidsovereenkomst van 10 de travail précitée du 10 février 2022, est ajouté
februari 2022, wordt een § 5 toegevoegd die als un § 5 libellé comme suit:
volgt luidt:
"§ 5. Voor de toekenning van de vergoeding van "§ 5. Pour l'octroi de l'indemnité des jours de
de rustdagen in 2026 die verschillend zijn in het repos en 2026 qui diffèrent selon le régime A et
```

### pc124-cao-2025-10-28-rest-days-2026 p-0219c10de99ece440716d7c0 (cited by lk-05eeba3d-7f20-4ad9-8703-a5d491127a00, lk-5c39045c-33e8-425e-9bf5-6930d5531c70, lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6)

```text
regime A en B bepaalt het Beheerscomité, B, le Comité de gestion, visé à l'article 21 des
bedoeld in artikel 21 van de statuten van statuts de Constructiv, détermine les modalités
Constructiv, de toepassingsmodaliteiten voor d'application pour les cas particuliers, tels
qu'en cas de changement d'employeur, ainsi
de bijzondere gevallen, zoals bij wijziging van
que pour les intérimaires."
werkgever, en voor de uitzendkrachten."
Hoofdstul< 3 - Geldigheidsduur Chapitre 3 - Durée de validité
Artil<el7 Deze collectieve arbeidsovereenkomst Article 7. Cette convention collective de travail
is gesloten voor een bepaalde duur. Ze treedt in est conclue pour une durée déterminée. Elle
werking op 1januari 2026 en houdt op van kracht entre en vigueur le 1er janvier 2026 et expire le 31
te zijn op 31 december 2026. décembre 2026.
CAO wijziging rustdagen 2026 - 28.1 0.2025 - CCT modification jours de repos 2026 - 4
```

### pc124-rest-days-cao-binding-2026-03-05 p-ca6ad86ad4b9023c526ab096 (context by lk-05eeba3d-7f20-4ad9-8703-a5d491127a00, lk-5c39045c-33e8-425e-9bf5-6930d5531c70, lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
5 MAART 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 28 oktober 2025, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 10 februari 2022 betreffende de arbeidsduurvermindering (rustdagen 2026) (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-rest-days-cao-binding-2026-03-05 p-46f9a1f20e8aa686bf6380fc (cited by lk-05eeba3d-7f20-4ad9-8703-a5d491127a00, lk-5c39045c-33e8-425e-9bf5-6930d5531c70, lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 28 oktober 2025, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 10 februari 2022 betreffende de arbeidsduurvermindering (rustdagen 2026).
```

### pc124-rest-days-cao-binding-2026-03-05 p-0920d4583f58b258014450e4 (cited by lk-05eeba3d-7f20-4ad9-8703-a5d491127a00, lk-5c39045c-33e8-425e-9bf5-6930d5531c70, lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 5 maart 2026.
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
Collectieve arbeidsovereenkomst van 28 oktober 2025
Wijziging van de collectieve arbeidsovereenkomst van 10 februari 2022 betreffende de arbeidsduurvermindering (rustdagen 2026) (Overeenkomst geregistreerd op 17 november 2025 onder het nummer 196413/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-rest-days-cao-binding-2026-03-05 p-2ce1eef9587b705d2cb86c02 (cited by lk-05eeba3d-7f20-4ad9-8703-a5d491127a00, lk-5c39045c-33e8-425e-9bf5-6930d5531c70, lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6)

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
Numac : 2026200374
Publicatie van 17 maart 2026
2026200374
```

### pc124-rest-days-cao-binding-2026-03-05 p-abddc378476a2135ce324f22 (context by lk-05eeba3d-7f20-4ad9-8703-a5d491127a00)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" wordt verstaan : de arbeiders en de arbeidsters.
Deze collectieve arbeidsovereenkomst is eveneens van toepassing op de uitzendkrachten tewerkgesteld bij een onderneming bedoeld in het 1ste lid, en op het uitzendkantoor dat hen ter beschikking stelt.
```

### pc124-rest-days-cao-binding-2026-03-05 p-c6c7fdb63a753135a21b9d90 (context by lk-05eeba3d-7f20-4ad9-8703-a5d491127a00, lk-5c39045c-33e8-425e-9bf5-6930d5531c70, lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6)

```text
Art. 6. In artikel 5 van de voormelde collectieve arbeidsovereenkomst van 10 februari 2022, wordt een § 5 toegevoegd die als volgt luidt :
" § 5. Voor de toekenning van de vergoeding van de rustdagen in 2026 die verschillend zijn in het regime A en B bepaalt het beheerscomité, bedoeld in artikel 21 van de statuten van Constructiv, de toepassingsmodaliteiten voor de bijzondere gevallen, zoals bij wijziging van werkgever, en voor de uitzendkrachten.".
HOOFDSTUK III. - Geldigheidsduur
```

### pc124-rest-days-cao-binding-2026-03-05 p-dd4a6679fe7e0795e1d0a49a (cited by lk-05eeba3d-7f20-4ad9-8703-a5d491127a00, lk-5c39045c-33e8-425e-9bf5-6930d5531c70, lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6)

```text
Art. 7. Deze collectieve arbeidsovereenkomst is gesloten voor een bepaalde duur. Ze treedt in werking op 1 januari 2026 en houdt op van kracht te zijn op 31 december 2026.
Gezien om te worden gevoegd bij het koninklijk besluit van 5 maart 2026.
De Minister van Werk,
D. CLARINVAL
```

### pc124-rest-days-cao-binding-2026-03-05 p-f9c76f696e1c979aa01c24ce (context by lk-05eeba3d-7f20-4ad9-8703-a5d491127a00, lk-5c39045c-33e8-425e-9bf5-6930d5531c70, lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2026-03-17&lg_txt=N&numac_search=2026200374 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 17 maart 2026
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

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (cited by lk-05eeba3d-7f20-4ad9-8703-a5d491127a00, lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-3b102188-c037-49c3-877b-2961aa4166af, lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6, lk-56637bd9-12f9-4482-8997-b5c8009cb75e, lk-5c39045c-33e8-425e-9bf5-6930d5531c70, lk-77bda091-5e7d-4363-8746-dedbe7612fcc, lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7, lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57, lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-d756ee0c-d4ec-4833-bbdc-447092947c15, lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6, lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209, lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-05eeba3d-7f20-4ad9-8703-a5d491127a00, lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-3b102188-c037-49c3-877b-2961aa4166af, lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6, lk-56637bd9-12f9-4482-8997-b5c8009cb75e, lk-5c39045c-33e8-425e-9bf5-6930d5531c70, lk-77bda091-5e7d-4363-8746-dedbe7612fcc, lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7, lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57, lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-d756ee0c-d4ec-4833-bbdc-447092947c15, lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6, lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209, lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (cited by lk-05eeba3d-7f20-4ad9-8703-a5d491127a00, lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-3b102188-c037-49c3-877b-2961aa4166af, lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6, lk-56637bd9-12f9-4482-8997-b5c8009cb75e, lk-5c39045c-33e8-425e-9bf5-6930d5531c70, lk-77bda091-5e7d-4363-8746-dedbe7612fcc, lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7, lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57, lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-d756ee0c-d4ec-4833-bbdc-447092947c15, lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6, lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209, lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### collective-agreements-act-1968 p-a7ce1092ff0d21bb87c13459 (context by lk-05eeba3d-7f20-4ad9-8703-a5d491127a00, lk-3b102188-c037-49c3-877b-2961aa4166af, lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6)

```text
Art. 30. Het beschikkend gedeelte van de algemeen verbindend verklaarde overeenkomst wordt als bijlage bij het koninklijk besluit tot algemeen verbindend verklaring in het Belgisch Staatsblad bekendgemaakt.
Wanneer de overeenkomst in een taal is gesteld, geschiedt de bekendmaking ervan evenwel in het Nederlands en in het Frans.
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

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6, lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7, lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57, lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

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

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6, lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7, lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57, lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260, lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6, lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5, lk-8b66ad3e-e77a-4eea-9afc-831601c0d947, lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7, lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57, lk-aeab4141-11d3-4367-9a17-29192da1327c, lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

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

### pc124-travel-cao-binding-2015-04-10 p-86ce34c41bf059fa55b0816c (cited by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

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

### pc124-travel-cao-binding-2015-04-10 p-f9690e14723a534efa59fd75 (context by lk-23236fa4-f425-4b38-80bf-a78114252b06, lk-238ccbaf-e0d4-438e-9acf-1f46cb65a260)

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

### pc124-cao-2022-05-12-basic-safety p-7e145d9c047ccaa6c8c68ecc (context by lk-3b102188-c037-49c3-877b-2961aa4166af, lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
organiseren, richt zich tot een opleidingscentrum base en interne s'adresse à un centre de formation
erkend door het Beheerscomité bedoeld bij artikel agréé par le Comité de gestion visé à l'article 23
23 van de statuten van Constructiv. des statuts de Constructiv.
Afdeling 4. Vrijstellingen - gelijkstellingen en Section 4. Dispenses - équivalences et
assimilaties assimilations
```

### pc124-cao-2022-05-12-basic-safety p-a3992c388a5891f083792ca6 (cited by lk-3b102188-c037-49c3-877b-2961aa4166af, lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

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

### pc124-cao-2022-05-12-basic-safety p-8a99ee7ae640a11384c9d707 (context by lk-3b102188-c037-49c3-877b-2961aa4166af, lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
december 2014 tot vaststelling van de du 4 décembre 2014 fixant les conditions et les
voorwaarden en modaliteiten van de modalités du travail intérimaire dans la
uitzendarbeid in het bouwbedrijf (registratienr. construction (n° d'enregistrement
125614/CO/124). 125614/CO/124).
```

### pc124-cao-2023-09-14-basic-safety p-50257cbc9555c43d957381b9 (context by lk-3b102188-c037-49c3-877b-2961aa4166af, lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
Artikel 3. Artikei 4 van de cao van 12 mei 2022 Article 3. L'article 4 de la cet du 12 mai 2022 est
wordt door volgende bepaling vervolledigd: complété par l'alinéa suivant:
"Conform artikel 50quater van het koninklijk "Conformément à l'article 50quater de l'arrêté
besluit van 25 januari 2001, moeten de door vorige royal du 25 janvier 2001, les centres de formation
lid geviseerde opleidingscentra een visés à l'alinéa précédent doivent aussi appliquer
kwaliteitsborgingssysteem toepassen." un système de contrôle de la qualité."
```

### pc124-cao-2023-09-14-basic-safety p-99c5c84c755036d3a3a3e8ba (cited by lk-3b102188-c037-49c3-877b-2961aa4166af, lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
Artikel 4. § 1. In artikel 6 van de cao van 12 mei Article 4. § 1. La 3ème boule de l'article 6 de la cet
2022 wordt 3de bullet vervangen door volgende du 12 mai 2022 est remplacé par la disposition
bepaling: suivante:
.. "ze in de afgelopen 10 jaar ten minste 5 jaar Il "qu'ils ont au moins 5 ans d'expérience dans
ervaring in de bouwsector hebben opgedaan, le secteur de la construction dans les 10
of". dernières années, ou".
Wijziging cao basisveiligheidsopleidingen-CAO - 14/09/2023 - CCT -Modification cet formations sécurité base- 1
```

### pc124-cao-2023-09-14-basic-safety p-ed1ad95963db515084fc936c (cited by lk-3b102188-c037-49c3-877b-2961aa4166af, lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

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

### pc124-cao-2023-09-14-basic-safety p-2726273ffb67ef35f507dc50 (cited by lk-3b102188-c037-49c3-877b-2961aa4166af, lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
§ 2. Eerste lid van artikel8 vervalt op 15 april 2023. § 2. L'alinéa premier de l'article 8 cesse d'être en
vigueur le 15 avril 2023.
```

### pc124-cao-2023-09-14-basic-safety p-4e9883341f0130ad1473d921 (cited by lk-3b102188-c037-49c3-877b-2961aa4166af, lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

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

### pc124-basic-safety-cao-binding-2024-02-21 p-cbf01bad75754215a5b5da84 (context by lk-3b102188-c037-49c3-877b-2961aa4166af, lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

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

### pc124-basic-safety-cao-binding-2024-02-21 p-f0e70de9983ded90a29997a0 (cited by lk-3b102188-c037-49c3-877b-2961aa4166af, lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 14 september 2023, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen.
```

### pc124-basic-safety-cao-binding-2024-02-21 p-e8e6fbefd4eaab90e1499abd (cited by lk-3b102188-c037-49c3-877b-2961aa4166af, lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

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

### pc124-basic-safety-cao-binding-2024-02-21 p-d44663b779870467cbc263ea (cited by lk-3b102188-c037-49c3-877b-2961aa4166af, lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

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

### pc124-basic-safety-cao-binding-2024-02-21 p-e0359f6decdf1e23a8871772 (context by lk-3b102188-c037-49c3-877b-2961aa4166af)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
In deze collectieve arbeidsovereenkomst verstaat men onder :
- "arbeiders" : de arbeiders en arbeidsters;
- "Constructiv" : het fonds voor bestaanszekerheid opgericht voor de bouwsector (PC 124).
```

### pc124-basic-safety-cao-binding-2024-02-21 p-dad394501340f0f18b9483f7 (context by lk-3b102188-c037-49c3-877b-2961aa4166af, lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
Art. 6. Artikel 14 van de voormelde collectieve arbeidsovereenkomst van 12 mei 2002 wordt vervangen door de volgende bepaling :
"Het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv wordt belast met een evaluatie om de 2 jaar van de toepassing van deze overeenkomst en van de opleidingen die door deze overeenkomst worden georganiseerd.".
```

### pc124-basic-safety-cao-binding-2024-02-21 p-bc4991cfb8ef381c0eb2008e (cited by lk-3b102188-c037-49c3-877b-2961aa4166af, lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
Art. 7. Deze overeenkomst wordt gesloten voor onbepaalde duur. Zij treedt in werking op 15 april 2023. Zij is onderworpen aan dezelfde opzeggingsmodaliteiten als de collectieve arbeidsovereenkomst die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 21 februari 2024.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-basic-safety-cao-binding-2024-02-21 p-6fe461a171376d6f6283c0a6 (context by lk-3b102188-c037-49c3-877b-2961aa4166af, lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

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

### pc124-basic-safety-cao-binding-2023-02-17 p-16f45454e1bbba0147a397d8 (context by lk-3b102188-c037-49c3-877b-2961aa4166af)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
17 FEBRUARI 2023. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 mei 2022, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de basisveiligheidsopleidingen (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-basic-safety-cao-binding-2023-02-17 p-073fd42fb36d3093f47ed18f (cited by lk-3b102188-c037-49c3-877b-2961aa4166af)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 mei 2022, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de basisveiligheidsopleidingen.
```

### pc124-basic-safety-cao-binding-2023-02-17 p-08546f96345aea0ace976af8 (context by lk-3b102188-c037-49c3-877b-2961aa4166af)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 17 februari 2023.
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
Collectieve arbeidsovereenkomst van 12 mei 2022
Basisveiligheidsopleidingen (Overeenkomst geregistreerd op 18 juli 2022 onder het nummer 174204/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-basic-safety-cao-binding-2023-02-17 p-e9ec1e765e8492caca75ca2b (cited by lk-3b102188-c037-49c3-877b-2961aa4166af)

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
Numac : 2023200455
Publicatie van 24 april 2023
2023200455
```

### pc124-basic-safety-cao-binding-2023-02-17 p-a43633d23f1dcaf078e8eba9 (context by lk-3b102188-c037-49c3-877b-2961aa4166af)

```text
Art. 11. Het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv is gemachtigd alle aanvullende maatregelen te nemen die niet in deze overeenkomst zijn vastgesteld, of deze nader te omschrijven.
In het bijzonder is het aan dit comité om aan te geven hoe de voltooiing van deze basisveiligheidsopleiding zal moeten worden aangetoond.
HOOFDSTUK V. - Overgangs- en slotbepalingen
```

### pc124-basic-safety-cao-binding-2023-02-17 p-7ef5f5aecb9df77b3b37590c (cited by lk-3b102188-c037-49c3-877b-2961aa4166af)

```text
Art. 12. Deze overeenkomst wordt gesloten voor onbepaalde duur met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten. Zij treedt in werking op 1 april 2022.
Ze kan worden opgezegd door één der partijen met inachtneming van een opzeggingstermijn van 6 maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-basic-safety-cao-binding-2023-02-17 p-cafe608f19836975f51d89ce (context by lk-3b102188-c037-49c3-877b-2961aa4166af)

```text
Art. 13. Om alle personen op wie de bepalingen van deze overeenkomst van toepassing zijn de gelegenheid te geven aan deze nieuwe verplichting te voldoen, geldt een overgangsperiode van 6 maanden vanaf de inwerkingtreding van deze overeenkomst.
Indien het om objectieve en/of praktische organisatorische redenen voor de betrokkenen niet mogelijk is uiterlijk binnen de 6 maanden zoals bedoeld in vorig lid aan de overeenkomst te voldoen, kan deze termijn in overleg met de syndicale afvaardiging met maximaal 6 maanden worden verlengd. Voor bedrijven die niet over een syndicale afvaardiging beschikken, kan deze termijn mits melding aan Constructiv met maximaal 6 maanden worden verlengd. Dit uitstel mag in geen geval langer duren dan tot 31 maart 2023.
```

### royal-decree-2001-01-25 p-e5fae1dd03b7a050504d5ff7 (context by lk-3b102188-c037-49c3-877b-2961aa4166af)

```text
Art. 50bis. [1 § 1. Om op een tijdelijke of mobiele bouwplaats werkzaamheden uit te voeren met betrekking tot
het realiseren van het bouwwerk, is elke aannemer ertoe gehouden aan zijn werknemers een
basisveiligheidsopleiding met betrekking tot tijdelijke of mobiele bouwplaatsen te verstrekken.
Deze basisveiligheidsopleiding heeft tot doel de werknemers bewust te maken van de risico's die aanwezig
kunnen zijn op een tijdelijke of mobiele bouwplaats, ongeacht of deze risico's voortvloeien uit hun eigen
activiteiten of uit de activiteiten van andere aannemers die aanwezig zijn of zullen zijn op de bouwplaats.
Zonder afbreuk te doen aan de eventuele wettelijke verplichting tot het volgen van een specifieke opleiding,
beoogt deze basisveiligheidsopleiding ten minste de volgende doelstellingen:
1° beschikken over een basiskennis van de rol en de taken van de actoren betrokken bij tijdelijke of mobiele
bouwplaatsen;
2° beschikken over een basiskennis betreffende de organisatie van een efficiënte samenwerking op een
tijdelijke of mobiele bouwplaats, met het oog op de veiligheid en gezondheid op de bouwplaats en het welzijn op
het werk;
3° beschikken over een basiskennis van de algemene preventiebeginselen bedoeld in artikel 5 van de wet;
4° kennis hebben van de toepassing van de passende preventiemaatregelen;
5° inzicht hebben in en toepassen van veilig en gezond gedrag op een tijdelijke of mobiele bouwplaats.
De aannemer moet op elk ogenblik kunnen aantonen dat de basisveiligheidsopleiding die zijn werknemers
hebben gevolgd, beantwoordt aan de in het derde lid beoogde doelstellingen.
Deze opleiding heeft een totale duur van tenminste acht uur.
```

### royal-decree-2001-01-25 p-919cede66e6cf5a677f21423 (cited by lk-3b102188-c037-49c3-877b-2961aa4166af, lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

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

### royal-decree-2001-01-25 p-c991d05c6ff8dd53b9f60246 (cited by lk-3b102188-c037-49c3-877b-2961aa4166af, lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
§ 3. De in § 1 bedoelde opleiding wordt aan de werknemer verstrekt, indien mogelijk vooraleer de
werkzaamheden op de tijdelijke of mobiele bouwplaats aan te vatten, en in elk geval, binnen een termijn van één
maand nadat deze werknemer de werkzaamheden heeft aangevat.
De basisveiligheidsopleiding wordt op regelmatige tijdstippen herhaald, tenzij de werkgever kan aantonen dat de
kennis van de werknemers actueel blijft, door middel van regelmatige of continue opleiding en
informatieverstrekking, en door praktijkervaring.
```

### pc124-cao-2026-02-05-supplementary-unemployment-allowances p-508541dfef0bcab145f74053 (cited by lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6, lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7)

```text
50 en 51 van de voormelde wet van 3 juli précitée du 3 juillet 1978, pour lesquels
1978 waarvoor Constructiv noch een Constructiv n'octroie ni d'indemnité-gel ou
vorstvergoeding of vergoodlng-bouw, noch d'indemnité-construction, ni l'indemnité
de wettelijke vergoeding toekent, betaalt de légale, c'est l'employeur qui paie
werkgever de wettelijke vergoeding aan de l'indemnité légale à l'ouvrier.
arbeider.
Als bewijs van uitputting van zijn rechten bij Comme preuve de l'épuisement de ses
Constructiv, ontvangt de arbeider van zijn droits auprès de Constructiv, l'ouvrier reçoit
uitbetalingsinstelling een attest dat hij aan de son organisme de paiement une
zijn werkgever moet overhandigen om de attestation qu'il doit remettre à son
betaling te bekomen. Het attest vermeldt de employeur pour obtenir le paiement de
datum vanaf wanneer de werkgever moet l'indemnité légale. Sur l'attestation figure la
tussenkomen tot op het einde van het date à partir de laquelle l'employeur doit
dienstjaar. De door de werkgever te betalen intervenir jusqu'à la fin de l'exercice.
vergoeding bedraagt minimum 2 € per dag L'indemnité que l'employeur doit payer
tijdelijke werkloosheid. s'élève au moins à 2 € par jour de chômage
temporaire.
Hoofdstul< 8 - Chapitre 8 - Modalités de récupération
Terugvorderingsmodaliteiten van de de l'indemnité légale
wettelijl<e vergoeding
```

### pc124-cao-2026-02-05-supplementary-unemployment-allowances p-2061dc798424c68dab4aea1e (cited by lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6, lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7)

```text
Artil<el 15. § 1. Onverminderd de bepalingen Article 15. § 'l ". Sous réserve des dispositions
van hootdstuk 6 van deze collectieve arbeids- du chapitre 6 de la présente convention
overeenkomst, vordert Constructiv van de collective de travail, Constructiv réclamera à
werkgever, binnen de perken zoals hierna l'employeur, dans les limites telles que fixées
bepaald, de terugbetaling van de bij artikel 13 ci-après, le remboursement des indemnités
bedoelde wettelijke vergoedingen (of het légales visées à l'article 13 (ou la partie
gedeelte van de vergoedingen-bouw dat correspondante des indemnités-construction),
daarmee overeenstemt), die de instellingen que les institutions visées à l'article 8 ont
bedoeld in artikel 8 uitbetaald hebben aan de payées aux ouvriers qui ont été mis en chômage
arbeiders die tijdelijk werkloos werden gesteld temporaire par l'employeur durant l'exercice en
door die werkgever tijdens het lopende cours, si le nombre d'indemnités légales (soit
dienstjaar, wanneer het aantal wettelijke octroyées seules, soit en tant que partie des
vergoedingen (hetzij alleen toegekend, hetzij als indemnités-construction) dépasse l'un ou les
gedeelte van de vergoedingen- bouw) één of deux seuils suivants:
beide van de volgende twee drempels
overschrijdt:
a) Er zijn wettelijke vergoedingen toegekend a) Des indemnités légales sont octroyées pour
voor meer dan 24 dagen tijdelijke plus de 24 jours de chômage temporaire
werkloosheid ingevolge weerverlet (in de 6- pour cause d'intempéries (dans un régime 6
dagenweek); jours semaine) ;
```

### pc124-cao-2026-02-05-supplementary-unemployment-allowances p-927acc6d06ba78886a452eaf (cited by lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6)

```text
b) Er zijn wettelijl<e vergoedingen toegekend b) Des indemnités légales sont octroyées pour
voor meer dan 24 dagen tijdelijke plus de 24 jours de chômage temporaire par
werkloosheid wegens gebrek aan werk om suite de manque de travail résultant de
economische redenen (in de 6-dagenweek). causes économiques (dans un régime 6
jours semaine).
Aanvullende werkloosheidsuitkeringen - CAO - 05/02/2026 - CCT - Allocations complémentaires de chômage - 8
Bij de berekening van deze drempels wordt Lors du calcul de ces seuils, les indemnités
geen rekening gehouden met de wettelijke légales payées (soit seules, soit comme partie
vergoedingen betaald (hetzij alleen, hetzij als des indemnités-gel) pour les périodes de gel ou
gedeelte van de vergoedingen-vorst) voor de pour les périodes de neige persistante visées à
vorstperiodes of periodes van blijvende sneeuw l'article 2 ne sont pas prise en compte. Les
bedoeld in artikel2. De wettelijke vergoedingen indemnités légales payées pour ces périodes
betaald voor deze vorstperiodes of periodes van de gel ou de neige persistante ne sont pas
blijvende sneeuw worden niet teruggevorderd. récupérées.
```

### pc124-cao-2026-02-05-supplementary-unemployment-allowances p-e9c2f6a1c2229f14cca7c263 (cited by lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6)

```text
§ 2. Voor de arbeiders die houder zijn van een § 2. Pour les ouvriers détenteurs d'une carte de
legitimatiekaart "rechthebbende" geldig voor légitimation "ayant droit" valable pour
het lopende dienstjaar, vordert Constructiv van l'exercice en cours, Constructiv réclame à
de werkgever de terugbetaling van de wettelijke l'employeur le remboursement des indemnités
vergoedingen (als gedeelte van de vergoeding- légales (comme partie de l'indemnité-
bouw): construction) :
a) Voor de eerste 24 dagen tijdelijke a) Pour les 24 premiers jours de chômage
werl<loosheid ingevolge weerverlet wanneer temporaire pour cause d'intempérie
vergoedingen-bouw zijn toegekend voor lorsque des indemnités-construction sont
meer dan 24 dagen tijdelijke werkloosheid octroyées pour plus de 24 jours chômage
ingevolge weerverlet (in de 6-dagenweek); temporaire pour cause d'intempérie (dans
un régime 6 jours semaine) ;
b) Voor de eerste 24 dagen tijdelijl<e b) Pour les 24 premiers jours de chômage
werkloosheid wegens gebrek aan werk om temporaire par suite de manque de travail
economische redenen wanneer résultant de causes économiques lorsque
vergoedingen-bouw zijn toegekend voor des indemnités-construction sont
meer dan 24 dagen tijdelijke werkloosheid octroyées pour plus de 24 jours chômage
wegens gebrek aan werk om economische temporaire par suite de manque de travail
redenen (in de 6-dagenweek). résultant de causes économiques (dans un
régime 6 jours semaine).
```

### pc124-cao-2026-02-05-supplementary-unemployment-allowances p-5b6100036b3d0d1d1c13fd7a (cited by lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6)

```text
§ 3. Voor de arbeiders die niet bedoeld zijn § 3. Pour les ouvriers qui ne sont pas visés au §
onder § 2 vordert Constructiv van de werkgever 2, Constructiv réclame à l'employeur le
de terugbetaling van de wettelijke vergoedingen remboursement des indemnités légales pour
voor alle dagen tijdelijke werkloosheid tous les jours de chômage économique pour
lngevolge weerverlet en wegens gebrel< aan cause d'intempéries et par suite de manque de
werl< om economische redenen (tot en met de travail résultant de causes économiques
60ste dag), ook al werd slechts één van de twee (jusqu'au 60ème jour inclus), même si l'un de ces
voormelde drempels overschreden. deux seuils seulement a été dépassé.
Indien de wettelijke vergoeding werd uitbetaald Au cas où l'indemnité légale aurait été payée
voor tijdelijke werkloosheid wegens gebrek aan pour du chômage temporaire par suite de
werk om economische redenen, wordt het manque de travail résultant de causes
bedrag dat de werkgever moet terugbetalen économiques, le montant à rembourser par
verhoogd met: l'employeur est majoré de :
15 €/dag vanaf de 36ste t.e.m. de 44ste dag: 15 €/jour du 36ème au 44ème jour inclus;
30 €/dag vanaf de 45ste t.e.m. de 60ste dag. - 30 €/jour du 45ème au 60ème jour inclus.
Aanvullende werl<loosheidsuitl<eringen - CAO 05/02/2026 - CCT - Allocations complémentaires de chômage - 9
Hoofdstul< 9 - Algemene bepalingen Chapitre 9 - Dispositions générales
Artikel16. De bij artikel12 van de statuten van Article 16. L'organisme patronal prévu par
Constructiv voorziene patronale instelling is l'article 12 des statuts de Constructiv est
belast met de administratieve, chargé de l'organisation administrative,
```

### pc124-cao-2026-02-05-supplementary-unemployment-allowances p-671451bbcf20e727765a0dca (context by lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6)

```text
boekhoudkundige en financiële organisatie van comptable et financière des opérations
de verrichtingen die voortspruiten uit de résultant de l'application de cette convention
toepassing van deze collectieve arbeids- collective de travail.
overeenkomst.
```

### pc124-cao-2026-02-05-supplementary-unemployment-allowances p-477f740024154757ab82286e (context by lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6, lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7, lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
Artikel 17. De bijzondere gevallen die niet op Article 17. Les cas particuliers qui ne peuvent
grond van de bepalingen van deze collectieve être résolus conformément aux dispositions de
arbeidsovereenkomst kunnen worden opgelost cette convention collective de travail sont
worden door de meest gerede partij voorgelegd soumis par la partie la plus diligente au Comité
aan het Beheerscomité bedoeld in artikel 21 de gestion prévu à l'article 21 des statuts de
van de statuten van Constructiv. Constructiv.
Hoofdstul< 10 - Geldigheidsduur Chapitre 10 - Durée de validité
```

### pc124-cao-2026-02-05-supplementary-unemployment-allowances p-40242da123239211dac8adde (cited by lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6, lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7, lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
Artikel 18. Deze collectieve arbeidsovereen- Article 18. Cette convention collective de
komst wordt gesloten voor een bepaalde duur. travail est conclue pour une durée déterminée.
Ze treedt in werking op 1 oktober 2025 en houdt Elle entre en vigueur le 1er octobre 2025 et
op van kracht te zijn op 30 september 2027. expire le 30 septembre 2027.
Deze collectieve arbeidsovereenkomst heft Cette convention collective de travail abroge la
vanaf 1 oktober 2025 de collectieve arbeids- convention collective de travail du 26 juin 2023
overeenkomst van 26 juni 2023 betreffende de relative à l'octroi des allocations complémen-
toekenning van aanvullende werkloosheids- taires de chômage et de l'indemnité légale
uitkeringen en van de wettelijke vergoeding (numéro d'enregistrement 181715/CO/124) à
(registratienummer 181715/CO/124) op. partir du 1er octobre 2025.
Aanvullende werkloosheidsuitl<eringen - CAO - 05/02/2026 - CCT - Allocations complémentaires de chômage -10
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-178665fce925f4138e9727f4 (context by lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6, lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7, lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
22 OKTOBER 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 5 februari 2026, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning van aanvullende werkloosheidsuitkeringen en van de wettelijke vergoeding (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-820b1d019443bbba5e87a059 (cited by lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6, lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7, lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 5 februari 2026, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning van aanvullende werkloosheidsuitkeringen en van de wettelijke vergoeding.
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-6a0595aee902b3ef6999339c (cited by lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6, lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7, lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 22 oktober 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad:
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 5 februari 2026
Toekenning van aanvullende werkloosheidsuitkeringen en van de wettelijke vergoeding (Overeenkomst geregistreerd op 7 april 2026 onder het nummer 199120/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-7de17f325e2ea96aa16445cd (cited by lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6, lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7, lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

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
Inhoudstafel van 12 november 2026
Numac : 2026202557
2026202557
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-415354cbf074d458b1e3f21e (context by lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6, lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7, lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
Artikel 1. § 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
In deze collectieve arbeidsovereenkomst verstaat men onder :
- "arbeiders" : de arbeiders en arbeidsters tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten;
- "Constructiv" : het fonds voor bestaanszekerheid opgericht voor de sector van het bouwbedrijf (PC 124).
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-22fe59e43e635d93bfd91e50 (context by lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6, lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7, lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
Art. 17. De bijzondere gevallen die niet op grond van de bepalingen van deze collectieve arbeidsovereenkomst kunnen worden opgelost worden door de meest gerede partij voorgelegd aan het beheerscomité bedoeld in artikel 21 van de statuten van Constructiv.
HOOFDSTUK X. - Geldigheidsduur
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-e63ae39aa7295325930e6aa1 (cited by lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6, lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7, lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
Art. 18. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Ze treedt in werking op 1 oktober 2025 en houdt op van kracht te zijn op 30 september 2027.
Deze collectieve arbeidsovereenkomst heft vanaf 1 oktober 2025 de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de toekenning van aanvullende werkloosheidsuitkeringen en van de wettelijke vergoeding (registratienummer 181715/CO/124) op.
Gezien om te worden gevoegd bij het koninklijk besluit van 22 oktober 2026.
De Minister van Werk,
D. CLARINVAL
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-a3ca05d5aa8a8962789d71f2 (context by lk-4b347b4e-7760-4daf-8164-6a42cb0ef0c6, lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7, lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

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

### pc124-cao-2026-03-19-safety-refresher p-0a46e497f255a8a6d76c7e5d (cited by lk-56637bd9-12f9-4482-8997-b5c8009cb75e, lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

```text
Vervolgens moeten zij elke 10 jaar een nieuwe leur entrée dans le secteur. Ils doivent ensuite
suivre tous les 10 ans une nouvelle remise à
Opfrissing basisveiligheidsopleiding - cao -19/03/2026 - CCT - Remise à jour formation à la sécurité de base - 2
verplichte opfrissing van de (basis) jour obligatoire de la formation (de base) en
veiligheidsopleiding volgen. sécurité.
```

### pc124-cao-2026-03-19-safety-refresher p-0de4de82c43787c4fa7cfe2a (cited by lk-56637bd9-12f9-4482-8997-b5c8009cb75e, lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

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

### pc124-cao-2026-03-19-safety-refresher p-0456e8ae4afacef362f6435f (cited by lk-56637bd9-12f9-4482-8997-b5c8009cb75e, lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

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

### pc124-cao-2026-03-19-safety-refresher p-5de3a6555acf30cc909a9f7a (cited by lk-56637bd9-12f9-4482-8997-b5c8009cb75e, lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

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

### pc124-safety-cao-binding-2026-09-03 p-580f556e467b26436cc9acf9 (context by lk-56637bd9-12f9-4482-8997-b5c8009cb75e, lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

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

### pc124-safety-cao-binding-2026-09-03 p-0ab7eb48116467c2e3840ec6 (cited by lk-56637bd9-12f9-4482-8997-b5c8009cb75e, lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen.
```

### pc124-safety-cao-binding-2026-09-03 p-a794b47587c4b1359a0ba1e0 (context by lk-56637bd9-12f9-4482-8997-b5c8009cb75e, lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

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

### pc124-safety-cao-binding-2026-09-03 p-09950557de83032859c83924 (cited by lk-56637bd9-12f9-4482-8997-b5c8009cb75e, lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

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

### pc124-safety-cao-binding-2026-09-03 p-5dabd3bbccf46c2a792afb9f (context by lk-56637bd9-12f9-4482-8997-b5c8009cb75e, lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

```text
Art. 11/3. Het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv is belast met de taak om te analyseren hoe gedetacheerde werknemers kunnen worden geïntegreerd in deze verplichte bijscholings- of opfrissingscursus.".
```

### pc124-safety-cao-binding-2026-09-03 p-c5490138f5b76d2b59951341 (cited by lk-56637bd9-12f9-4482-8997-b5c8009cb75e, lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

```text
Art. 5. Deze overeenkomst wordt gesloten voor onbepaalde duur. Zij treedt in werking op 1 april 2026. Zij is onderworpen aan dezelfde opzeggingsmodaliteiten als de collectieve arbeidsovereenkomst die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 3 september 2026.
De Minister van Werk,
D. CLARINVAL
```

### pc124-safety-cao-binding-2026-09-03 p-49ad5a807ce57d98bbe5bb28 (context by lk-56637bd9-12f9-4482-8997-b5c8009cb75e, lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209)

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

### pc124-cao-2025-10-28-rest-days-2026 p-055670c3c6fffe4e4de0a93b (cited by lk-5c39045c-33e8-425e-9bf5-6930d5531c70, lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6)

```text
Regime A: Régime A :
• Dinsdag 7 april2026; • Le mardi 7 avril 2026 ;
El Woensdag 8 april2026; El Le mercredi 8 avril 2026 ;
El Maandag 28 december 2026; El Le lundi 28 décembre 2026 ;
El Dinsdag 29 december 2026; El Le mardi 29 décembre 2026;
El Woensdag 30 december 2026; • Le mercredi 30 décembre 2026 ;
El Donderdag 31 december 2026. CD Le jeudi 31 décembre 2026.
Regime B: Régime B:
El Woensdag 29 april2026; Il Le mercredi 29 avril 2026 ;
• Donderdag 30 april2026; CD Le jeudi 30 avril 2026 ;
• Maandag 28 december 2026; Il Le lundi 28 décembre 2026 ;
El Dinsdag 29 december 2026; Il Le mardi 29 décembre 2026 ;
• Woensdag 30 december 2026; CD Le mercredi 30 décembre 2026 ;
El Donderdag 31 december 2026. • Le jeudi 31 décembre 2026.
Het regime A is van toepassing op de arbeiders, Le régime A s'applique aux ouvriers visés à
bedoeld in artikel 1, die tewerkgesteld zijn in de l'article 1er qui sont occupés dans les unités
vestigingseenheden, gelegen in het Vlaamse d'établissement, situées dans la Région
Gewest en in de gemeenten die behoren tot de Flamande et dans les communes relevant de la
Duitstalige Gemeenschap, van de Communauté germanophone, des entreprises
ondernemingen bedoeld in artikel 1, behoudens visées à l'article 1er, sauf dérogation déterminée
```

### pc124-cao-2025-10-28-rest-days-2026 p-efab1d46acad19e07d9efa8c (context by lk-5c39045c-33e8-425e-9bf5-6930d5531c70, lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6)

```text
Neerlegging-Dépôt: 06/11/2025
Regist.-Enregistr.: 17/11/2025
W: 196413/(0/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CoLLectieve arbeidsovereenkomst Convention collective de travail
van 28 oktober 2025 du 28 octobre 2025
Wijziging van de coLlectieve Modification de Laconvention
arbeidsovereenkomst van collective de travail du 10 février
10 februari 2022 betreffende de 2022 relative à Laréduction de La
arbeidsduurvermindering durée du travaiL üours de repos
(rustdagen 2026) 2026)
Hoofdstul< 1 - Toepassingsgebied Chapitre 1er - Champ d'application
Artil<el Deze collectieve arbeidsovereen-
1. Article 1 er. Cette convention collective de travail
kornst is van toepassing op de werkgevers van de s'applique aux employeurs des entreprises
ondernemingen die onder het Paritair Comité ressortissant à la Commission paritaire de la
voor het Bouwbedrijf ressorteren en op de Construction et aux ouvriers qu'ils occupent.
arbeiders die zij tewerkstellen.
Onder arbeiders wordt verstaan de arbeiders en Par ouvriers, on entend les ouvriers et les
```

### pc124-cao-2025-10-28-rest-days-2026 p-dad0d0d609ca2e400bb7eab3 (cited by lk-5c39045c-33e8-425e-9bf5-6930d5531c70, lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6)

```text
de arbeidsters. ouvrières.
Deze collectieve arbeidsovereenkomst is Cette convention collective de travail s'applique
eveneens van toepassing op de uitzendkrachten également aux intérimaires occupés par une
tewerkgesteld bij een onderneming bedoeld in entreprise visée à l'alinéa 1er et aux agences
het 1e lid, en op het uitzendkantoor dat hen ter d'intérim qui les mettent à disposition.
beschikking stelt.
Artil<el2. Deze collectieve arbeidsovereen- Article 2. Cette convention collective de travail
komst heeft tot doel de collectieve arbeids- a pour objet de modifier la convention collective
overeenkomst van 10 februari 2022 betreffende de travail du 10 février 2022 relative à la
de arbeidsduurvermindering (registratienum- réduction de la durée du travail (numéro
mer: 172954/CO/124) te wijzigen wat betreft de d'enregistrement: 172954/CO/124) pour ce qui
rustdagen voor 2026. concerne les jours de repos pour 2026.
Hoofdstul< 2 - Wijzigende bepalingen Chapitre 2 - Dispositions de modification
Artil<el3. Artikel 2, laatste lid van de voormelde Article 3. L'article 2, dernier alinéa, de la
collectieve arbeidsovereenkomst van 10 convention collective de travail précitée du 10
februari 2022 betreffende de arbeidsduur- février 2022 relative à réduction de la durée de
vermindering, wordtvervangen doordevolgende travail, est remplacé par la disposition suivante:
bepaling:
CAO wijziging rustdagen 2026 - 28.1 0.2025 - CCT modification jours de repos 2026 - 1
"Voor 2026: "Pour2026:
```

### pc124-cao-2026-03-19-wage-scales p-88cb85192d6c6d462b3ebea6 (cited by lk-77bda091-5e7d-4363-8746-dedbe7612fcc)

```text
Neerlegging-Dépôt: 25/03/2026
Regist. -Enregistr.: 07/04/2026
W: 199089/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRUF CONSTRUCTION
CoUectieve arbeidsovereenkomst Convention collective de travail
van 19 maart 2026 du 19 mars 2026
Wijziging van de cao van 12 [uni Modification de la CCT du
2014 betreffende de sectoraLe 12juin 2014 relative aux barèmes
LoonschaLen des salaires sectoriels
Hoofdstul< 1 - Toepassingsgebied Chapitre T" - Champ d'application
Artil<el 1. Deze collectieve arbeidsovereen- Article 1er• La présente convention collective de
komst is van toepassing op de werkgevers van travail s'applique aux employeurs des
de ondernemingen die ressorteren onder het entreprises ressortissant à la Commission
Paritair Comité voor het Bouwbedrijf en op de paritaire de la Construction et aux ouvriers qu'ils
arbeiders die zij tewerkstellen. occupent.
Onder "arbeiders" verstaat men, de arbeiders en On entend par "ouvriers", les ouvriers et les
arbeidsters tewerkgesteld krachtens een ouvrières occupés en vertu d'un contrat de
arbeidsovereenkomst voor werldieden, bedoeld travail d'ouvrier, visé à l'article 2 de la loi du 3
in artikel2 van de wet van 3 juli 1978 betreffende juillet 1978 relative aux contrats de travail.
```

### pc124-cao-2026-03-19-wage-scales p-079976db765c7d8375289568 (cited by lk-77bda091-5e7d-4363-8746-dedbe7612fcc)

```text
de arbeidsovereenkomsten.
Artil<el 2. Deze collectieve arbeidsovereen- Article 2. La présente convention collective de
komst heeft tot doel de collectieve arbeids- travail a pour but de modifier la convention
overeenkomst van 12 juni 2014 betreffende de collective de travail du 12 juin 2014 relative aux
sectorale loonschalen (registratienummer: barèmes des salaires sectoriels (numéro
123027/CO/124) te wijzigen. d'enregistrement: 123027/CO/124).
Hoofdstul< 2 - Wijzigende bepalingen Chapitre 2 - Dispositions modificatives
Artil<eL 3. Hoofdstuk 5 (Vaststelling van de Article 3. Le chapitre 5 (Fixation des salaires) de
lonen) van de voormelde collectieve arbeids- la convention collective de travail précitée du 12
overeenkomst van 12 juni 2014 betreffende de juin 2014 relative aux barèmes des salaires
sectorale loonschalen, wordt aangevuld met sectorielles, est complété par un article 8/1,
een artikel8/1, dat als volgt luidt: rédigé comme suit:
"Artikel8/1. In overeenstemming met artikell.4- "Article 8/1. Conformément à l'article 1.4-11 du
11 van de Codex over het welzijn op het werk, Code du bien-être au travail, la surveillance de la
moet het gezondheidstoezicht op de arbeiders santé des ouvriers doit avoir lieu pendant les
plaatsvinden tijdens de arbeidstijd. De tijd die de heures de travail. Le temps que l'ouvrier y
arbeider hieraan besteed wordt als arbeidstijd consacre est rémunéré comme temps de travail
bezoldigd en de verplaatsingskosten zijn ten et les frais de déplacement sont à charge de
laste van de werkgever." l'employeur."
Secotrale loonschalen - cao -19/03/2026 - CCT- Barèmes des salaires sectoriels - 1
```

### pc124-cao-2026-03-19-wage-scales p-1f48dd69719f144b2775c294 (context by lk-77bda091-5e7d-4363-8746-dedbe7612fcc)

```text
Artlkel 4. Artil<el 10 van de voormelde Article 4. L'article 10 de la convention collective
collectieve arbeidsovereenl<omst van de travail précitée du 12 juin 2014 relative aux
12 juni 2014 betreffende de sectorale barèmes des salaires sectoriels est remplacé
loonschalen wordt vervangen door de volgende par les dispositions suivantes:
bepalingen:
"Artikel 1O. Het minimum uurloon voor de "Article 10. Le salaire horaire minimum des
studenten die tewerl<gesteld zijn in het I<adervan étudiants mis au travail dans le cadre d'un
een overeenl<omst voor studenten, bedoeld bij contrat d'occupation d'étudiants, visé au titre VII
titel VII van de wet 3 juli 1978 op de de la loi du 3 juillet 1978 relative aux contrats de
arbeidsovereenl<omsten, wordt vastgesteld op travail, est fixé à 16,000 euros, quelle que soit
16,000 euro, ongeacht de periode van leur période d'occupation."
tewerl<stelling."
Dit uurloon wordt ieder jaar per 1 juli Ce salaire horaire est indexé au l' juillet de
geïndexeerd. Het nieuwe minimumloon is gelijk chaque année. Le nouveau salaire minimum est
aan het basisbedrag vermenigvuldigd met het égal au montant de base, multiplié par le nouvel
nieuwe indexcijfer en gedeeld door het indice et divisé par l'indice de départ.
aanvangsindexcijfe r.
Voor de toepassing van het 2de lid wordt verstaan Pour l'application de l'alinéa 2, il faut entendre
onder: par:
Basisbedrag: het bedrag geldig op 1 april Montant de base: le montant en vigueur au
```

### pc124-cao-2026-03-19-wage-scales p-f88a903671b318cb5bebb6b6 (cited by lk-77bda091-5e7d-4363-8746-dedbe7612fcc)

```text
2026; 1er avril 2026 ;
Het nieuwe indexcijfer: het gemiddelde van Le nouvel indice: la moyenne des indices
de viermaandelijl<se gezondheidsindex- santés quadrimestriels des mois d'avril et
cijfers voor april en mei van het jaar waarin mai de l'année au cours de laquelle
de aanpassing gebeurt; l'adaptation a lieu;
Het aanvangsindexcijfer: 98,935 (basisjaar L'indice de départ: 98,935 (année de base
2025 = 100)." 2025 = 100)."
Hoofdstul< 3 - Geldigheidsduur Chapitre 3 - Durée de validité
Artlkel 5. Deze collectieve arbeidsovereen- Article 5. La présente convention collective de
I<omsttreedt in werl<ing op 1 apri12026. travail entre en vigueur le 1er avril 2026.
Zij heeft dezelfde geldigheidsduur en Sa durée de validité et ses modalités de
opzegmodaliteiten ats de voormelde collectieve dénonciation sont identiques à celles de la
arbeidsovereenl<omst van 12 juni 2014 convention collective de travail précitée du
betreffende de sectorale loonschalen die zij 12 juin 2014 relative aux barèmes des salaires
wijzigt. sectoriels qu'elle modifie.
Secotrale loonschalen - cao - 19/03/2026 - CCT- Barèmes des salaires sectoriels - 2
```

### pc124-wage-scales-cao-binding-2026-09-15 p-9d4962d4f1f47897d048447e (context by lk-77bda091-5e7d-4363-8746-dedbe7612fcc)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
15 SEPTEMBER 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-wage-scales-cao-binding-2026-09-15 p-39be859d5fa10df36c3d8d33 (cited by lk-77bda091-5e7d-4363-8746-dedbe7612fcc)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen.
```

### pc124-wage-scales-cao-binding-2026-09-15 p-129446ddbf8be24ffa04c06a (context by lk-77bda091-5e7d-4363-8746-dedbe7612fcc)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 15 september 2026.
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
Wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen (Overeenkomst geregistreerd op 7 april 2026 onder het nummer 199089/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-wage-scales-cao-binding-2026-09-15 p-f2ccec3880456e06204156cf (cited by lk-77bda091-5e7d-4363-8746-dedbe7612fcc)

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
Numac : 2026202196
Publicatie van 7 oktober 2026
2026202196
```

### pc124-wage-scales-cao-binding-2026-09-15 p-075400cfd85e849c087911a7 (context by lk-77bda091-5e7d-4363-8746-dedbe7612fcc)

```text
Art. 4. Artikel 10 van de voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen wordt vervangen door de volgende bepalingen :
"Art. 10. Het minimum uurloon voor de studenten die tewerkgesteld zijn in het kader van een overeenkomst voor studenten, bedoeld bij titel VII van de wet van 3 juli 1978 op de arbeidsovereenkomsten, wordt vastgesteld op 16,000 EUR, ongeacht de periode van tewerkstelling.
Dit uurloon wordt ieder jaar per 1 juli geïndexeerd. Het nieuwe minimumloon is gelijk aan het basisbedrag vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer.
Voor de toepassing van het 2de lid wordt verstaan onder :
- "Basisbedrag" : het bedrag geldig op 1 april 2026;
- "Het nieuwe indexcijfer" : het gemiddelde van de viermaandelijkse gezondheidsindexcijfers voor april en mei van het jaar waarin de aanpassing gebeurt;
- "Het aanvangsindexcijfer" : 98,935 (basisjaar 2025 = 100).".
HOOFDSTUK III. - Geldigheidsduur
```

### pc124-wage-scales-cao-binding-2026-09-15 p-119270b42376ae94f319fa92 (cited by lk-77bda091-5e7d-4363-8746-dedbe7612fcc)

```text
Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op 1 april 2026.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de sectorale loonschalen die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 15 september 2026.
De Minister van Werk,
D. CLARINVAL
```

### pc124-wage-scales-cao-binding-2026-09-15 p-2cff09d857b9eee8915077a1 (context by lk-77bda091-5e7d-4363-8746-dedbe7612fcc)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2026-10-07&lg_txt=N&numac_search=2026202196 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 7 oktober 2026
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

### pc124-cao-2026-02-05-special-frost-allowance p-9b1428bbf1c69602091b7986 (context by lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5)

```text
Artikel 1. Deze collectieve arbeidsovereen- Article 1er• Cette convention collective de
komst is van toepassing op de werkgevers van travail s'applique aux employeurs des
de ondernemingen die onder het Paritair entreprises ressortissant à la Commission
Comité voor het Bouwbedrijf ressorteren en op Paritaire de la Construction et aux ouvriers
de arbeiders die zij tewerkstellen. qu'ils occupent.
ln deze collectieve arbeidsovereenkomst Dans cette convention collective de travail, on
verstaat men onder: entend par:
Arbeiders: de arbeiders en arbeidsters; Ouvriers: les ouvriers et les ouvrières;
Constructiv: het fonds voor Constructiv le fonds de sécurité
bestaanszekerheid opgericht voor de sector d'existence institué pour le secteur de la
van het bouwbedrijf (PC 124). construction (CP 124).
Hoofdstul< 2 - Toel<enningsvoorwaarden Chapitre 2 - Conditions d'octroi
```

### pc124-cao-2026-02-05-special-frost-allowance p-d7e1db03494adaa063b2dca0 (cited by lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5)

```text
Artikel 2. Constructiv kent een bijzondere Article 2. Constructiv octroie une indemnité-
aanvullende vorstvergoeding toe aan de gel complémentaire spéciale aux ouvriers,
arbeiders, bedoeld in artikel 1, voor de dagen visés à l'article 1er, pour les jours situés dans la
waarop zij in de periode van 1 oktober 2024 tot période du t " octobre 2024 jusqu'au 30 avril
en met 30 april 2025 en in de periode van 1 2025 inclus et dans la période du t " octobre
oktober 2025 tot en met 30 april 2026 door hun 2025 jusqu'au 30 avril 2026 inclus, pendant
werkgever tijdelijk werkloos werden gesteld lesquels leur employeur les a mis en chômage
wegens weerverlet en waarvoor zij temporaire pour cause d'intempéries et pour
vorstvergoedingen hebben ontvangen. lesquels ils ont bénéficié d'indemnités-gel.
Hoofdstuk 3 - Bedrag van de bijzondere Chapitre 3 - Montant de l'indemnité-gel
aanvullende vorstvergoeding complémentaire
```

### pc124-cao-2026-02-05-special-frost-allowance p-48a02a4815d61f398db12bfe (cited by lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5)

```text
Artikel 3. Het forfaitair dagbedrag van de Article 3. Le montant journalier forfaitaire de
bijzondere aanvullende vorstvergoeding is gelijl< l'indemnité-gel complémentaire spéciale est
aan 6,00 euro bruto, in het stelsel van de 6- fixé à 6,00 euros brut, dans le régime de la
dagenweek. semaine de 6 jours.
Bijzondere aanvullende vorstvergoeding - cao - 05/02/2026 - CCT -Indemnité-gel complémentaire spéciale-1
Hootdstuk 4 - Diverse bepalingen Chapitre 4 - Dispositions diverses
Artil<el 4. De bijzondere aanvullende Article 4. L'indemnité-gel complémentaire
vorstvergoeding wordt aan de gerechtigden spéciale est payée aux ayants droit
respectievelijk in de loop van de maanden juni respectivement pendant le mois de juin 2026 et
2026 en juni 2027 uitbetaald door Constructiv, de juin 2027 par Constructiv, sur la base des
op basis van de inlichtingen verstrekt door de bij renseignements fournis par les organismes de
```

### pc124-cao-2026-02-05-special-frost-allowance p-4fa60e8017073ad929b1ace2 (cited by lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5)

```text
artikel 8 van de statuten van Constructiv paiement, visés à l'article 8 des statuts de
beoogde uitbetalingsinstellingen. Constructiv.
De vergoedlng wordt slechts uitbetaald L'indemnité n'est payée que lorsqu'elle s'élève
wanneer ze minimum 15 euro bedraagt, In à minimum 15 euros. Le cas échéant, elle est
voorkomend geval wordt ze samen met de payée ensemble avec l'indemnité pour
vergoeding voor het volgende dienstjaar l'exercice suivant lorsque le montant total des
uitbetaald indien het totaal van de indemnités s'élève à minimum 15 euros.
vergoedingen minimum 15 euro bedraagt.
Artil<el5. De dienst bedoeld bij artikel12 van de Article 5. Le service visé à l'article 12 des
statuten van Constructiv is belast met de statuts de Constructiv est chargé de
administratieve, boekhoudkundige en l'organisation administrative, comptable et
financiële organisatie van de verrichtingen die financière des opérations découlant de
voortvloeien uit de toepassing van deze cao. l'application de cette CCT.
Artil<el 6. De bijzondere gevallen die niet op Article 6. Les cas particuliers qui ne peuvent
grond van deze collectieve arbeidsovereen- être résolus sur la base de cette convention
komst kunnen worden opgelost, worden door collective de travail, sont présentés par la partie
de meest gerede partij voorgelegd aan het la plus diligente au Comité de gestion prévu à
Beheerscomité bedoeld in artikel 21 van de l'article 21 des statuts de Constructiv.
statuten van Constructiv.
Hoofdstuk 5 - Geldigheidsduur Chapitre 5 - Durée de validité
```

### pc124-cao-2026-02-05-special-frost-allowance p-ff743263432eb3e2ae791e43 (cited by lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5)

```text
Artil<el 7. Deze collectieve arbeidsovereen- Article 7. Cette convention collective de travail
komst wordt gesloten voor een bepaalde duur. est conclue pour une durée déterminée. Elle
Ze treedt in werking op 1 oktober 2025 en houdt entre en vigueur le 1er octobre 2025 et expire le
op van kracht te zijn op 30 september 2027. 30 septembre 2027.
Deze collectieve arbeidsovereenkomst heft Cette convention collective de travail abroge la
vanaf 1 oktober 2025 de collectieve arbeids- convention collective de travail du 26 juin 2023
overeenkomst van 26 juni 2023 betreffende de relative à l'octroi par Constructiv d'une
toekenning door Constructivvan een bijzondere indemnité-gel complémentaire spéciale
aanvullende vorstvergoeding (registratie- (numéro d'enregistrement 181716/CO/124) à
nummer 181716/ CO/124) op. partir du 1er octobre 2025.
Bijzondere aanvullende vorstvergoeding - cao - 05/02/2026 - CCT -Jndernnfté-get complémentaire spéciale - 2
```

### pc124-frost-allowance-cao-binding-2026-10-22 p-74b2983a37aeb1a97e5d37f9 (context by lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5, lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
22 OKTOBER 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 5 februari 2026, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning door Constructiv van een bijzondere aanvullende vorstvergoeding (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-frost-allowance-cao-binding-2026-10-22 p-e1b317f43f114b740cfd560b (cited by lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5, lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 5 februari 2026, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning door Constructiv van een bijzondere aanvullende vorstvergoeding.
```

### pc124-frost-allowance-cao-binding-2026-10-22 p-68463ed5995582570f8cc08d (cited by lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5, lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 22 oktober 2026.
FILIP
Van Koningswege :
De Minister van Werk,
D. CLARINVAL
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad:
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 5 februari 2026
Toekenning door Constructiv van een bijzondere aanvullende vorstvergoeding (Overeenkomst geregistreerd op 7 april 2026 onder het nummer 199118/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-frost-allowance-cao-binding-2026-10-22 p-2b414d13ba3c8d114aa4c723 (cited by lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5, lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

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
Inhoudstafel van 12 november 2026
Numac : 2026202561
2026202561
```

### pc124-frost-allowance-cao-binding-2026-10-22 p-aec7793199330205ea199cbd (context by lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5, lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Art. 6. De bijzondere gevallen die niet op grond van deze collectieve arbeidsovereenkomst kunnen worden opgelost, worden door de meest gerede partij voorgelegd aan het beheerscomité bedoeld in artikel 21 van de statuten van Constructiv.
HOOFDSTUK V. - Geldigheidsduur
```

### pc124-frost-allowance-cao-binding-2026-10-22 p-ce04b1587e2c6c7ba1095a3a (cited by lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5, lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Art. 7. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Ze treedt in werking op 1 oktober 2025 en houdt op van kracht te zijn op 30 september 2027.
Deze collectieve arbeidsovereenkomst heft vanaf 1 oktober 2025 de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de toekenning door Constructiv van een bijzondere aanvullende vorstvergoeding (registratienummer 181716/CO/124) op.
Gezien om te worden gevoegd bij het koninklijk besluit van 22 oktober 2026.
De Minister van Werk,
D. CLARINVAL
```

### pc124-frost-allowance-cao-binding-2026-10-22 p-2e23de1f99482586f80ad717 (context by lk-86a0cd96-3bd7-43dc-b47a-7d686bb9c8d5, lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2026-11-12&lg_txt=n&numac_search=2026202561 Link kopiëren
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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-4a124631df4b1cfc024252cc (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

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

### pc124-travel-cao-binding-2015-04-10 p-35eb8cbe9a74438b62dc567b (context by lk-8b66ad3e-e77a-4eea-9afc-831601c0d947)

```text
″passager″. vergoeding passagier.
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

### pc124-cao-2026-02-05-supplementary-unemployment-allowances p-797736335d705e6b4d1521e3 (cited by lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7, lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
§ 3. Wanneer vergoedingen-bouw werden § 3. Lorsque des indemnités-construction ont
toegekend voor meer dan 24 dagen tijdelijke été octroyées pour plus de 24 jours de chômage
werkloosheid wegens gebrek aan werk om temporaire par suite de manque de travail
economische redenen (in de 6-dagenweek), résultant de causes économiques (dans un
vordert Constructiv van de werkgever de régime 6 jours semaine), Constructiv réclame à
terugbetaling van de vergoedingen-bouw voor l'employeur le remboursement des
de dagen tijdelijl<e werl<loosheid wegens gebrek indemnités-construction pour les jours de
aan werk om economische redenen boven de chômage temporaire par suite de manque de
vermelde drempel van 24 dagen (tot en met de travail résultant de causes économiques
60sle dag), In dat geval wordt het bedrag dat de dépassant le seuil précité des 24 jours
werkgever moet terugbetalen verhoogd met: (jusqu'au so= jour inclus). Dans ce cas, le
montant à rembourser par l'employeur est
majoré de:
15 €/dag vanaf de 36sle t.e.m. de 44sle dag; 15 €/jour du 36ème au 44ème jour inclus;
- 30 €/dag vanaf de 45sle t.e.m. de 60sle dag. - 30 €/jour du 45ème au 60ème jour inclus.
Aanvullende werkloosheidsuitkeringen - CAO - 05/02/2026 - CCT - Allocations complémentaires de chômage 6
Hoofdstuk 7 - Betalingsmodaliteiten van Chapitre 7 - Modalités de paiement de
de wettelijke vergoeding l'indemnité légale
Artikel13. De vergoeding bedoeld in artikel51, Article 13. L'indemnité visée à l'article 51, § 8
```

### pc124-cao-2026-02-05-supplementary-unemployment-allowances p-05d5d9a728afb4c1fb637acb (cited by lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7, lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
§ 8 van de wet van 3 juli 1978 betreffende de de la loi du 3 juillet 1978 relative aux contrats de
arbeidsovereenkomsten (hierna "wettelijke travail (ci-après dénommé "indemnité légale")
vergoeding" genoemd) wordt uitbetaald door de est effectué par les organismes de paiement
bij artikel 8 van de statuten van Constructiv visés à l'article 8 des statuts de Constructiv, en
beoogde uitbetalingsinstellingen, mits naleving observant les procédures arrêtées de commun
van de procedures die ter zake in gemeen accord avec le Conseil d'administration de
overleg worden vastgesteld met de Raad van Constructiv.
Bestuur van Constructiv.
```

### pc124-cao-2026-02-05-supplementary-unemployment-allowances p-c3c33c3569ca843015e7de4d (context by lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7)

```text
Artikel 14. De betaling van de wettelijke Article 14. Le paiement de l'indemnité légale
vergoeding is als volgt geregeld: s'effectue selon les règles suivantes:
a) Voor de arbeiders die houder zijn van een a) Pour les ouvriers détenteurs d'une carte de
Iegitimatiekaart "rechthebbende" geldlg légitimation "ayant droit" valable pour
voor het lopende dienstjaar is de wettelijke l'exercice en cours, l'indemnité légale est
vergoeding begrepen in de comprise dans les indemnités-gel ou les
vorstvergoedingen en vergoedingen-bouw indemnités-construction octroyées en
die in toepassing van deze collectieve vertu de la présente convention collective
arbeidsovereenkomst worden toegekend. de travail.
b) Aan de arbeiders die niet bedoeld zijn onder b) Aux ouvriers autres que ceux visés sous a)
a) en die de hoofdwerl<loosheidsuitkering et qui bénéficient de l'allocation principale
genieten, betalen de ultbetallngs- de chômage, les organismes de paiement
instellingen de wettelijke vergoeding: paient l'indemnité légale:
El Voor de dagen tijdelijke werkloosheid El Pour les jours de chômage temporaire
waarvoor zij de vorstvergoeding in pour lesquels ils auraient pu bénéficier
toepassing van hoofdstuk 2 van deze de l'indemnité-gel en application du
overeenkomst hadden kunnen chapitre 2 de la présente convention,
genieten, mochten zij recht hebben s'ils avaient eu le droit à cette
gehad op deze vergoeding; indemnité;
El Voor de andere dagen tijdelijke El Pour les autres jours de chômage
```

### pc124-cao-2026-02-05-supplementary-unemployment-allowances p-9746cc2ea87a082b13778d73 (cited by lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7)

```text
werkloosheid ten gevolge van gebrek temporaire par suite de manque de
aan werk om economische redenen, travail résultant de causes
weerverlet of technische stoornis, ten économiques, d'intempéries ou d'un
belope van 60 dagen per dienstjaar accident technique, à concurrence de
(uitgedrukt in een regeling van 6 60 jours par exercice (exprimé dans un
vergoedbare dagen per week). régime de 6 jours indemnisables par
semaine).
De vergoeding bedraagt 2 € per dagtijdelijke L'indemnité s'élève à 2 € par jour de
werkloosheid uitgedrukt in een regeling van chômage temporaire exprimé dans un
5 vergoedbare dagen per week (het aantal régime de 5 jours indemnisables par
vergoede dagen dat uitgedrukt is in een semaine (le nombre de jours indemnisés
regeling van 6 vergoedbare dagen per week exprimé dans un régime de 6 jours
wordt omgezet naar het overeenstemmend indemnisables par semaine est converti
aantal dagen in een regeling van 5 pour obtenir le nombre de jours
vergoedbare dagen per week). correspondant dans un régime de 5 jours
indemnisables par semaine).
Aanvullende werkloosheidsuitkeringen - CAO - 05/02/2026 - CCT - Allocations complémentaires de chômage - 7
c) Voor de dagen tijdelijke werkloosheid c) Pour les jours de chômage temporaire
wegens schorsing van de arbeids- résultant d'une suspension du contrat de
overeenkomst bedoeld in de artikelen 49, travail visée aux articles 49,50 et 51 de la loi
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-f9861c850f8b55981cd291d4 (cited by lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7, lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
§ 2. Deze collectieve arbeidsovereenkomst is eveneens van toepassing op de uitzendkrachten tewerkgesteld bij een onderneming bedoeld in § 1, 1ste lid, en op het uitzendkantoor dat hen ter beschikking stelt.
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-1d8b15ef759f7e833d1b5eec (context by lk-9f43e14c-0c87-4a61-b94c-bbe1cb3eb8c7, lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
§ 3. Deze collectieve arbeidsovereenkomst heeft tot doel de verordenende bepalingen vast te stellen in verband met de toekenning van de vorstvergoeding en de vergoeding-bouw aan de arbeiders die gerechtigd zijn de hoofdwerkloosheidsuitkering te ontvangen. Zij stelt ook de verordenende bepalingen vast met betrekking tot de toekenning van de wettelijke vergoeding bedoeld bij artikel 51, § 8 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
HOOFDSTUK II. Toekenningsvoorwaarden van de vorstvergoeding
```

### pc124-cao-2026-02-05-supplementary-unemployment-allowances p-2948dc404ba31f41886950e8 (context by lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
vorstperiodes of periodes van blijvende persistante reconnues indemnisables par le
sneeuw, waarvan de raad van bestuur van conseil d'administration de Constructiv pour la
Constructiv heeft aanvaard dat ze voor zone d'indemnisation dans laquelle est situé le
vergoeding in aanmerking komen voor de lieu d'occupation, s'ils ont été mis en chômage
vergoedingszone waarin de plaats van de temporaire par suite de gel ou de neige
tewerkstelling gelegen is, indien zij wegens persistante ou pour la zone d'indemnisation
vorst of blijvende sneeuw tijdelijk werkloos dans laquelle est situé leur domicile s'ils sont
gesteld worden of voor de vergoedingszone en chômage temporaire pour un autre motif.
waarin hun woonplaats gelegen is, indien zij
voor een andere reden tijdelijk werkloos zijn.
Artikel3. De vorstvergoeding wordt aan de in Article 3. L'indemnité-gel n'est pas payée aux
```

### pc124-cao-2026-02-05-supplementary-unemployment-allowances p-5453c2c5112bc2f5c7b45822 (cited by lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
artikel 1 beoogde arbeiders niet uitbetaald ouvriers visés à l'article 1er pendant les périodes
gedurende de rustperiodes vastgesteld in de repos fixées en exécution de l'arrêté royal n°
uitvoering van het koninl<lijk besluit nr. 213 van 213 du 26 septembre 1983 relatif à la durée du
26 september 1983 betreffende de arbeidsduur travail dans les entreprises ressortissant à la
in de ondernemingen die onder het Paritair Commission paritaire de la construction, ni
Comité voor het Bouwbedrijf ressorteren, noch pendant les périodes de repos fixées par une
gedurende de rustperiodes vastgesteld bij een convention collective de travail conclue au sein
collectieve arbeidsovereenkomst gesloten in de la Commission paritaire de la construction.
het Paritair Comité voor het Bouwbedrijf.
Hoofdstuk 3 - Toekenningsvoorwaarden Chapitre 3 - Conditions d'octroi de
van de vergoeding-bouw l'indemnité-construction
Artil<el 4. De vergoeding-bouw wordt Article 4. L'indemnité-construction est
toegekend aan de arbeiders die houder zijn van octroyée aux ouvriers détenteurs de la carte de
een legitimatiekaart "rechthebbende", geldig légitimation "ayant droit" valable pour l'exercice
voor het lopende dienstjaar, die door een in en cours, mis en chômage par un employeur
```

### pc124-cao-2026-02-05-supplementary-unemployment-allowances p-0ea898163a1e40d7fa3afd09 (context by lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
artikel 1 beoogde werkgever werkloos worden visé à l'article 1er pendant les périodes de
gesteld gedurende de werl<loosheidsperiodes, chômage autres que celles couvertes par
andere dan deze vergoed door de l'indemnité-gel.
vorstvergoed lng,
```

### pc124-cao-2026-02-05-supplementary-unemployment-allowances p-d16a56faadbf462865fda424 (cited by lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
Artikel 5. § 1. De vergoeding-bouw wordt Article 5. § 1er. L'indemnité-construction est
uitbetaald aan de begunstigden ten belope van payée aux bénéficiaires jusqu'à concurrence de
60 dagen (kredietdagen) per dienstjaar, met 60 jours (jours de crédit) par exercice, étant
dien verstande dat dit aantal is uitgedrukt entendu que ce nombre est exprimé en régime
rekening houdend met een regeling van zes d'indemnisation de 6 jours par semaine.
vergoedbare dagen per week.
Aanvullende werkloosheidsuitkeringen - CAO - 05/02/2026 - CCT - Allocations complémentaires de chômage - 2
```

### pc124-cao-2026-02-05-supplementary-unemployment-allowances p-0e6e0c103d353545e4f57ec3 (context by lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
§ 2. In afwijking op de 1ste paragraaf komen de § 2. Par dérogation au paragraphe 1er, les
vergoedingen-bouw uitbetaald tijdens indemnités-construction payées durant les
geprogrammeerde winteropleidingen niet in formations hivernales planifiées ne sont pas
mindering op het aantal kredietdagen bepaald déduites du nombre de jours de crédit fixé au
in de 1ste paragraaf. paragraphe 1er.
```

### pc124-cao-2026-02-05-supplementary-unemployment-allowances p-e67d877084703633e9a4f6b0 (context by lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
Artikel 11. De aanvullende werkloos- Article 11. Les allocations complémentairesde
heidsultkeringen worden niet ultgekeerd aan de chômage ne sont pas payées aux ouvriers qui
arbeiders die tevens het statu ut hebben van ont également le statut d'indépendant à titre
zelfstandige in bijberoep in het bouwbedrijf. complémentaire dans le secteur de la
construction.
Hoofdstul< 6- Chapitre 6 - Modalités de récupération
Terugvorderingsmodaliteiten van de des allocations complémentaires de
aanvullende werldoosheidsuitl<eringen chômage
```

### pc124-cao-2026-02-05-supplementary-unemployment-allowances p-ff1364b00a66687dc78d3fbd (cited by lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
Artikel 12. § 1. Onverminderd de bepalingen Article 12. § 1er. Sous réserve des dispositions
van hoofdstuk 8 van deze collectieve du chapitre 8 de cette convention collective de
arbeidsovereenkomst, vordert Constructiv van traval, Constructiv réclamera à l'employeur,
de werkgever, binnen de perken zoals hierna dans les limites fixées ci-après, le
bepaald, de terugbetaling van de aanvullende remboursement des indemnités-construction
vergoeding-bouw, bedoeld bij artikel 4, die de visées à l'article 4, que les institutions visées à
Aanvullende werkloosheidsuitkeringen - CAO - 05/02/2026 - CCT - Allocations complémentaires de chômage - 5
instellingen bedoeld in artikel 8 uitbetaald l'article 8 ont payées aux ouvriers qui ont été
hebben aan de arbeiders die tijdelijk werkloos mis en chômage temporaire par l'employeur
werden gesteld door die werkgever tijdens het durant l'exercice en cours, si le nombre de
lopende dienstjaar, wanneer het aantal jours-construction dépasse l'un ou les deux
vergoedingen-bouw één of beide van de seuils suivants:
volgende twee drempels overschrijdt:
a) Er zijn vergoedingen-bouw toegekend voor a) Des indemnités-construction sont
meer dan 24 dagen tijdelijke werl<loosheid octroyées pour plus de 24 jours de
ingevolge weerverlet (in de 6-dagenweel<); chômage temporaire pour cause
d'intempéries (dans un régime 6 jours
semaine) ;
b) Er zijn vergoedingen-bouw toegekend voor b) Des indemnités-construction sont
meer dan 24 dagen tijdelijke werkloosheid octroyées pour plus de 24 jours de
```

### pc124-cao-2026-02-05-supplementary-unemployment-allowances p-1f6d6708cf524a0cd8bde090 (cited by lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
wegens gebrek aan werk om economische chômage temporaire par suite de manque
redenen (in de 6-dagenweek). de travail résultant de causes
économiques (dans un régime 6 jours
semaine).
```

### pc124-cao-2026-02-05-supplementary-unemployment-allowances p-8e74cbfa4c9ad384e4bfda26 (cited by lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
§ 2. Wanneer vergoedingen-bouw werden § 2. Lorsque des indemnités-construction ont
toegekend voor meer dan 24 dagen tijdelijke été octroyées pour plus de 24 jours de chômage
werkloosheid ingevolge weerverlet (in de 6- temporaire pour cause d'intempéries (dans un
dagenweek), vordert Constructiv van de régime 6 jours semaine), Constructiv réclame à
werkgever de terugbetaling van de l'employeur le remboursement, des
vergoedingen-bouw voor de dagen tijdelijke indemnités-construction pour les jours de
werkloosheid ingevolge weerverlet boven de chômage temporaire pour cause d'intempéries
vermelde drempel van 24 dagen (tot en met de dépassant le seuil précité des 24 jours
so= dag). (jusqu'au so= jour inclus).
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-0f467bce42cf53ba9aa15334 (context by lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
Art. 5. § 1. De vergoeding-bouw wordt uitbetaald aan de begunstigden ten belope van 60 dagen (kredietdagen) per dienstjaar, met dien verstande dat dit aantal is uitgedrukt rekening houdend met een regeling van 6 vergoedbare dagen per week.
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-e36b614ca2907dd347815613 (cited by lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
§ 2. In afwijking op de 1ste paragraaf komen de vergoedingen-bouw uitbetaald tijdens geprogrammeerde winteropleidingen niet in mindering op het aantal kredietdagen bepaald in de 1ste paragraaf.
```

### pc124-supplementary-unemployment-cao-binding-2026-10-22 p-2dbc7ed67d4974624a43feb3 (context by lk-a3d5adf2-e7da-41ae-bc18-5b277cfe6d57)

```text
Art. 6. De vergoeding-bouw wordt niet uitbetaald gedurende de periodes tijdens welke het recht op de vorstvergoeding openstaat, noch gedurende de rustperiodes vastgesteld in uitvoering van voormeld koninklijk besluit nr. 213 van 26 september 1983, noch gedurende de rustperiodes vastgesteld bij een collectieve arbeidsovereenkomst gesloten in het Paritair Comité voor het bouwbedrijf.
HOOFDSTUK IV. - Bedrag van de aanvullende werkloosheidsuitkeringen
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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-20b371f39fe7d2c1e614de38 (context by lk-aeab4141-11d3-4367-9a17-29192da1327c)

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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-3584e7c8b10aff7c282c4396 (cited by lk-aeab4141-11d3-4367-9a17-29192da1327c)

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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-1cb9e8912d8cdb4518420f97 (context by lk-aeab4141-11d3-4367-9a17-29192da1327c)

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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-3db7e2cded4cebdef0d376f6 (cited by lk-aeab4141-11d3-4367-9a17-29192da1327c)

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

### pc124-conditions-cao-2011-binding-2012-09-20-a p-361fb58c775d0aeec5ef0350 (context by lk-aeab4141-11d3-4367-9a17-29192da1327c)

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

### royal-decree-2001-01-25 p-7d9f59110285e28a51b491d7 (context by lk-d756ee0c-d4ec-4833-bbdc-447092947c15)

```text
§ 4. In elk geval zorgt de werkgever ervoor dat de werknemers, voorafgaand aan de tewerkstelling op de
bouwplaats, de nodige informatie over de risico's en preventiemaatregelen verbonden aan het werken op een
tijdelijke of mobiele bouwplaats hebben ontvangen en kan hij aantonen dat de werknemers deze informatie wel
degelijk hebben ontvangen en begrepen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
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

### pc124-frost-allowance-cao-binding-2026-10-22 p-0b9d784ee296c1515f31e12b (cited by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
In deze collectieve arbeidsovereenkomst verstaat men onder :
- "arbeiders" : de arbeiders en arbeidsters;
- "Constructiv" : het fonds voor bestaanszekerheid opgericht voor de sector van het bouwbedrijf (PC 124).
HOOFDSTUK II. - Toekenningsvoorwaarden
```

### pc124-frost-allowance-cao-binding-2026-10-22 p-3ecf8d6fe3b0810663b0d6d6 (context by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Art. 2. Constructiv kent een bijzondere aanvullende vorstvergoeding toe aan de arbeiders, bedoeld in artikel 1, voor de dagen waarop zij in de periode van 1 oktober 2024 tot en met 30 april 2025 en in de periode van 1 oktober 2025 tot en met 30 april 2026 door hun werkgever tijdelijk werkloos werden gesteld wegens weerverlet en waarvoor zij vorstvergoedingen hebben ontvangen.
HOOFDSTUK III. - Bedrag van de bijzondere aanvullende vorstvergoeding
```

### pc124-frost-allowance-binding-royal-decree-2024-01-25 p-aaca73633bd0c594d0a9885b (cited by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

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
Inhoudstafel van 15 februari 2024
Numac : 2024200094
2024200094
```

### pc124-frost-allowance-binding-royal-decree-2024-01-25 p-d02693866e6fd6015d86aa28 (context by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
25 JANUARI 2024. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning door Constructiv van een bijzondere aanvullende vorstvergoeding (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-frost-allowance-binding-royal-decree-2024-01-25 p-720d476872879c25be56962e (cited by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning door Constructiv van een bijzondere aanvullende vorstvergoeding.
```

### pc124-frost-allowance-binding-royal-decree-2024-01-25 p-a5298f5f76e3e046bbf545e0 (cited by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te 25 januari 2024.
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
Toekenning door Constructiv van een bijzondere aanvullende vorstvergoeding (Overeenkomst geregistreerd op 21 augustus 2023 onder het nummer 181716/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-frost-allowance-binding-royal-decree-2024-01-25 p-746162a0c9474b2ef944a6ec (context by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
In deze collectieve arbeidsovereenkomst verstaat men onder :
- "arbeiders" : de arbeiders en arbeidsters;
- "Constructiv" : het fonds voor bestaanszekerheid opgericht voor de sector van het bouwbedrijf (PC 124).
HOOFDSTUK II. - Toekenningsvoorwaarden
```

### pc124-frost-allowance-binding-royal-decree-2024-01-25 p-7be01f6da141a5e6107f0ad2 (context by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Art. 2. Constructiv kent een bijzondere aanvullende vorstvergoeding toe aan de arbeiders, bedoeld in artikel 1, voor de dagen waarop zij in de periode van 1 oktober 2022 tot en met 30 april 2023 en in de periode van 1 oktober 2023 tot en met 30 april 2024 door hun werkgever tijdelijk werkloos werden gesteld wegens weerverlet en waarvoor zij vorstvergoedingen hebben ontvangen.
HOOFDSTUK III. - Bedrag van de bijzondere aanvullende vorstvergoeding
```

### pc124-frost-allowance-binding-royal-decree-2024-01-25 p-29dcde44c655e801fa4cba10 (cited by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Art. 3. Het forfaitair dagbedrag van de bijzondere aanvullende vorstvergoeding is gelijk aan 5,35 EUR bruto, in het stelsel van de 6-dagenweek.
HOOFDSTUK IV. - Diverse bepalingen
```

### pc124-frost-allowance-binding-royal-decree-2024-01-25 p-37e70d16c9e564d609779d3c (context by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Art. 4. De bijzondere aanvullende vorstvergoeding wordt aan de gerechtigden respectievelijk in de loop van de maanden juni 2024 en juni 2025 uitbetaald door Constructiv, op basis van de inlichtingen verstrekt door de bij artikel 8 van de statuten van Constructiv beoogde uitbetalingsinstellingen.
De vergoeding wordt slechts uitbetaald wanneer ze minimum 15 EUR bedraagt. In voorkomend geval wordt ze samen met de vergoeding voor het volgende dienstjaar uitbetaald indien het totaal van de vergoedingen minimum 15 EUR bedraagt.
```

### pc124-frost-allowance-binding-royal-decree-2024-01-25 p-90d9f928caf5e92a5115033c (context by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Art. 6. De bijzondere gevallen die niet op grond van deze collectieve arbeidsovereenkomst kunnen worden opgelost, worden door de meest gerede partij voorgelegd aan het beheerscomité bedoeld in artikel 21 van de statuten van Constructiv.
HOOFDSTUK V. - Geldigheidsduur
```

### pc124-frost-allowance-binding-royal-decree-2024-01-25 p-f25afb6117ae18f7e10ebd5f (cited by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Art. 7. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Ze treedt in werking op 1 oktober 2023 en houdt op van kracht te zijn op 30 september 2025.
Gezien om te worden gevoegd bij het koninklijk besluit van 25 januari 2024.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-frost-allowance-binding-royal-decree-2024-01-25 p-52f5a3edfb216d840a7eefbe (context by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2024-02-15&lg_txt=n&numac_search=2024200094 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 15 februari 2024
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

### collective-agreements-act-1968 p-36a9cc3e736c8903030147ce (context by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Art. 34. De Koning kan het besluit tot algemeen verbindend verklaring geheel of gedeeltelijk opheffen, in de mate waarin de overeenkomst niet meer beantwoordt aan de toestand en de voorwaarden die de algemeen verbindend verklaring hebben verantwoord.
De Minister kan evenwel slechts dan de Koning voorstellen dit besluit op te heffen indien het paritair orgaan, waarin de overeenkomst werd gesloten, met deze opheffing zijn instemming betuigd heeft.
De Koning kan eveneens het besluit tot algemeen verbindend verklaring opheffen wanneer de overeenkomst een bepaling bevat die ingevolge artikel 9 of 10 nietig is. Is de nietigheid ontstaan na de inwerkingtreding van het besluit, dan wordt dit opgeheven met ingang van de datum waarop de nietigheid is ontstaan.
Indien de Minister overweegt aan de Koning voor te stellen het besluit op te heffen in toepassing van het bij het derde lid bepaalde, verwittigt hij vooraf het betrokken paritair orgaan.
HOOFDSTUK III. _ PARITAIRE COMITES.
AFDELING I. _ OPRICHTING EN BEVOEGDHEID.
```

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-dc25936b21812f56c7487233 (context by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Art. 3. In de collectieve arbeidsovereenkomst van 26 juni 2023 tot toekenning van aanvullende werkloosheidsuitkeringen en van de wettelijke vergoeding (registratienummer : 181715/CO/124) wordt artikel 18 vervangen door de volgende bepaling :
"Art. 18. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Ze treedt in werking op 1 oktober 2023 en houdt op van kracht te zijn op 31 december 2025.".
```

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-f46b02ed20d9b6c550a4695b (cited by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Art. 4. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de toekenning door Constructiv van een bijzondere aanvullende vorstvergoeding (registratienummer : 181716/CO/124) wordt artikel 7 vervangen door de volgende bepaling :
"Art. 7. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Ze treedt in werking op 1 oktober 2023 en houdt op van kracht te zijn op 31 december 2025.".
```

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-305534be350c536eb620f16c (context by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Art. 5. In de collectieve arbeidsovereenkomst van 26 juni 2023 betreffende de toekenning van een vakantiegeld aan sommige invalide arbeiders van de bouwnijverheid (registratienummer : 181719/CO/124) wordt artikel 12 vervangen door de volgende bepaling :
"Art. 12. Deze collectieve arbeidsovereenkomst wordt gesloten voor een bepaalde duur. Ze treedt in werking op 1 januari 2023 en houdt op van kracht te zijn op 31 december 2025.".
HOOFDSTUK III. - Verlenging van de collectieve arbeidsovereenkomst betreffende het tijdskrediet met motief
```

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-a55451a476d8bf4a01688b77 (context by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Art. 13. In de collectieve arbeidsovereenkomst van 14 september 2023 betreffende de organisatie van een sectoraal outplacement (registratienummer : 183902/CO/124), wordt artikel 24, 1ste lid vervangen door de volgende bepaling :
"Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2023 en verstrijkt op 31 december 2025.".
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-ad492a1848842f83193deeff (cited by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Art. 14. Deze collectieve arbeidsovereenkomst is gesloten voor een bepaalde duur. Ze treedt in werking op 1 januari 2025 en houdt op van kracht te zijn op 31 december 2025.
In afwijking op het 1ste lid treden de artikelen 3 en 4 in werking op 1 oktober 2025 en houden op van kracht te zijn op 31 december 2025.
In afwijking op het 1ste lid treden de artikelen 6 en 13 in werking op 1 juli 2025 en houden op van kracht te zijn op 31 december 2025.
Gezien om te worden gevoegd bij het koninklijk besluit van 11 januari 2026.
De Minister van Werk,
D. CLARINVAL
```

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-2d9531bf87846732f48f85de (context by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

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

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-fa62c8147e946f7cb029fb13 (context by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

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

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-570a9cf8be09073fa704809f (cited by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 3 juli 2025, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de verlenging van bepaalde collectieve arbeidsovereenkomsten afgesloten in uitvoering van het sectoraal akkoord 2023-2024.
```

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-a90632d1e1e2ae50188db9df (context by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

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

### pc124-extension-cao-2025-07-03-binding-2026-01-11 p-45832e2b742ea7f37a7887e7 (cited by lk-fb4a76d0-a38d-42a9-ad64-4f392a61caf1)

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

