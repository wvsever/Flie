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
  "seconds": 12.1,
  "detail": "run by the remote factory executor at e4f69b63a14bf006486ea00c1441caf0509f4e4f"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.0,
  "detail": "run by the remote factory executor at e4f69b63a14bf006486ea00c1441caf0509f4e4f"
 }
]
```

## lk-110377b1-8485-4e3d-a7bd-856be708a419

- inputSha256: `b33aa2367931a847ab02165338d897a18058b2e9497ee1ba44252ca4fcc7d2bd`
- dependencyDigests: `{}`
- passages: pc124-cao-2019-09-30-travel/p-fc1636ff40310e1a9f2150de (context), pc124-cao-2019-09-30-travel/p-4819a2ab68bd4209906f1bc3 (cited), pc124-cao-2019-09-30-travel/p-43f9ce0dcb244d3b48eab490 (cited), pc124-cao-2019-09-30-travel/p-64e5cffe60d8112a01a355a9 (cited), pc124-cao-2019-09-30-travel/p-614438400750d4ea88618e54 (cited), pc124-cao-2019-09-30-travel/p-264f6e03578ba20b36661db6 (cited), pc124-cao-2019-09-30-travel/p-4a910bceff0f4254eb4fbd28 (context), pc124-cao-2019-09-30-travel/p-50b5ec290cac86673e76c17a (cited), pc124-cao-2019-09-30-travel/p-8dbfdef2d688257b87aea9eb (context), pc124-cao-2019-09-30-travel/p-ad7d129ea825d1542ad3d7ff (cited), pc124-cao-2019-09-30-travel/p-5745ea50a274910ddb0803a2 (context), pc124-cao-2019-09-30-travel/p-3fd7ab4fee623bcf7bf369cd (cited), pc124-cao-2019-09-30-travel/p-5324fda7d3e7536fdc511653 (context), pc124-travel-cao-2019-binding-2020-09-06/p-e44829585be2fbef060941d4 (context), pc124-travel-cao-2019-binding-2020-09-06/p-4aea565dda6372420894a8dd (cited), pc124-travel-cao-2019-binding-2020-09-06/p-c40548867028329640005dea (context), pc124-travel-cao-2019-binding-2020-09-06/p-b2e31b08ac953248532881dc (cited), pc124-travel-cao-2019-binding-2020-09-06/p-2ea7b7bdf00ece43f5a51340 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-a53255fc3d1bd0c39471a5c5 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-8f1e22026bff8b2811e48e85 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-e039303bf87e4359f6a75525 (context), pc124-travel-cao-2019-binding-2020-09-06/p-49dfe9b21cff230147645817 (context), pc124-travel-cao-2019-binding-2020-09-06/p-f225974f6fee2172acb7043b (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f0ca026f5264d89acb617943 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-110377b1-8485-4e3d-a7bd-856be708a419","kind":"financial","title":"PC 124 travel CAO 2019 art. 5 §§ 1-3: mobility allowance due for all kilometres when the daily distance is at least 10 km; 2019 per-km base amounts","actor":{"text":"PC 124 blue-collar worker travelling between home and work (or pick-up point).","evidenceIds":["e1"]},"action":{"text":"Receives a mobility allowance for all actually travelled kilometres when the actual total daily distance is at least 10 km (for a worker driving staff, see the exception for § 5).","evidenceIds":["e1","e2","e3","e13"]},"exceptions":[{"text":"A worker who travels by bicycle receives a bicycle allowance instead of the travel-cost reimbursement and the mobility allowance (art. 6).","evidenceIds":["e7","e8"]},{"text":"The § 3 base amounts do not apply where § 4 (worker travelling alone to the site in a company vehicle at the employer's request, no collective transport possible) or § 5 (worker driving staff to and from the workplace outside working hours in a vehicle provided by the employer) sets a different amount. The § 5 allowance is set per kilometre actually travelled from the first kilometre, not only from a daily distance of 10 km; it is recorded in lk-5c6e3d64-05e7-47b7-a494-1af97f74784c.","evidenceIds":["e9","e10","e12","e13"]}],"timing":[{"text":"General binding force: the agreement (156421/CO/124) was made generally binding by the royal decree of 6 September 2020 (Belgian Official Gazette of 7 October 2020), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 December 2019, less than a year before 7 October 2020, so this rule is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 December 2019.","evidenceIds":["e14","e15","e16","e17","e18","e19","e20","e21"]}],"quantities":[{"text":"2019 text: train travellers EUR 0.0870 per km on the train card (§ 2); other means: base amount per km (return) by daily distance band, from EUR 0.0619 (0-59 km) to EUR 0.0868 (260 km and more), multiplied by total kilometres (§ 3).","evidenceIds":["e4","e5","e6"]}],"limitations":["Research package rq-7323e0d163ed8f43588d8c8de1993d79 (batch P1-039).","Source is the deposited PC 124 collective agreement of 30 September 2019 on travel costs (156421/CO/124), not legislation. It was made generally binding by the royal decree of 6 September 2020 (Belgian Official Gazette of 7 October 2020), archived as pc124-travel-cao-2019-binding-2020-09-06 (see timing). Art. 12: in force 1 December 2019, indefinite, replaces the CAO of 12 June 2014 (123377/CO/124); arts. 1 and 10 apply from 1 January 2019. Amended by the PC 124 agreements of 26 June 2023 (181686/CO/124, in force 1 September 2023; royal decree of 1 September 2024, Gazette of 7 January 2025, archived as pc124-travel-cao-binding-2024-09-01, so generally binding from 7 January 2024) and 5 February 2026 (198496/CO/124, in force 1 January 2026, art. 4 from 1 October 2026; no royal decree making it generally binding is archived); check for later amendments and indexation.","Only the 260 km row of the § 3 table (p-614438400750d4ea88618e54) and § 1 were assigned; §§ 2-3 were read as context. The amounts are the 2019 values. The amending agreements of 26 June 2023 (which replaced the § 4 table) and 5 February 2026 do not amend art. 5 §§ 1-3 or § 5, and a signatory union's copy of scale B valid from 1 February 2026 (pc124-barema-b-2026-02-01, secondary source) applies the same § 3 rates (1 km EUR 0.0619; 60 km EUR 4.0560; 260 km EUR 22.5680). The § 2 train rate was not cross-checked against scale A, and indexation by any other text was not checked.","LR5 improvement 2026-12-11: the stale limitation narrowed: art. 5 §§ 1-3 are unchanged by the 2023 and 2026 amending agreements and the 2026 scale B applies the same § 3 rates.","Art. 5 § 5 derogates in terms from §§ 3 and 4 and not from § 1; that the 10 km minimum does not apply to it is read from the words 'vanaf de eerste kilometer'. The union's copy of scale B valid from 1 February 2026 (pc124-barema-b-2026-02-01, secondary source) lists the staff-driver amount from 1 km in the same way.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-4819a2ab68bd4209906f1bc3","quote":"Artikel 5. § 1. Voor zover de werkelijke totale Article 5. § 1er. Pour autant que la distance totale"},{"id":"e2","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-4819a2ab68bd4209906f1bc3","quote":"afstand die per dag wordt afgelegd minstens 10 km réelle parcourue par jour est d'au moins 10 km,"},{"id":"e3","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-4819a2ab68bd4209906f1bc3","quote":"voor alle werkelijk afgelegde kilometers. kilomètres réellement parcourus."},{"id":"e4","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-43f9ce0dcb244d3b48eab490","quote":"mobiliteitsvergoeding gelijk aan € 0,0870 égal à € 0,0870 multiplié par le nombre de"},{"id":"e5","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-64e5cffe60d8112a01a355a9","quote":"o tot 59 km € 0,0619 o à 59 km € 0,0619"},{"id":"e6","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-614438400750d4ea88618e54","quote":"260 km en meer € 0,0868 260 km et plus € 0,0868"},{"id":"e7","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-50b5ec290cac86673e76c17a","quote":"Artikel 6. De arbeider die zich met de fiets Article 6. Le travailleur qui se déplace à vélo reçoit"},{"id":"e8","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-50b5ec290cac86673e76c17a","quote":"mobiliteitsvergoeding bedoeld in de artikelen 4 en de l'indemnité de mobilité visés aux articles 4 et 5"},{"id":"e9","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-264f6e03578ba20b36661db6","quote":"§ 4. In afwijking op paragraaf 3 zijn de § 4. Par dérogation au paragraphe 3, les montants"},{"id":"e10","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-ad7d129ea825d1542ad3d7ff","quote":"§ 5. In afwijking op paragrafen 3 en 4, heeft de § 5. Par dérogation aux paragraphes 3 et 4,"},{"id":"e11","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-3fd7ab4fee623bcf7bf369cd","quote":"Artikel 12. Deze cao treedt in werking op 1 §1er Cette CCT entre en vigueur le t= décembre\ndecember 2019 en wordt gesloten voor 2019 et est conclue pour une durée indéterminée,"},{"id":"e12","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-4aea565dda6372420894a8dd","quote":"heeft de arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever"},{"id":"e13","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-4aea565dda6372420894a8dd","quote":"Deze is gelijk aan 0,1579 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer."},{"id":"e14","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-b2e31b08ac953248532881dc","quote":"Inhoudstafel van 7 oktober 2020"},{"id":"e15","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-2ea7b7bdf00ece43f5a51340","quote":"6 SEPTEMBER 2020. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 30 september 2019"},{"id":"e16","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-a53255fc3d1bd0c39471a5c5","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 30 september 2019, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de tegemoetkoming in de reiskosten."},{"id":"e17","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-8f1e22026bff8b2811e48e85","quote":"(Overeenkomst geregistreerd op 16 januari 2020 onder het nummer 156421/CO/124)"},{"id":"e18","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019 en wordt gesloten voor onbepaalde duur"},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-12-01","evidenceIds":["e11"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 5, Art. 6."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1983b488-67dc-458e-af80-61a4e74a59df

- inputSha256: `d33d9ed26d285d118a5667033276e28a07b94a1093baa24f113a711d8c57a89d`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-travel/p-8a6f3caa73d093cb06cb5991 (context), pc124-cao-2023-06-26-travel/p-63d2a114ab4a458129ee08e7 (cited), pc124-cao-2023-06-26-travel/p-e5851a9e49adc33f11df431f (cited), pc124-cao-2023-06-26-travel/p-b0402e8414bda4cacbce3074 (cited), pc124-cao-2026-02-05-travel/p-5b1e1b74edfb9dc667719693 (context), pc124-cao-2026-02-05-travel/p-06bbf511c15d67ac256e6d15 (cited), pc124-cao-2026-02-05-travel/p-3de8125b7bcca19d74ec9788 (cited), pc124-cao-2026-02-05-travel/p-b408f177a0c7fc3829e14a26 (context), pc124-cao-2026-02-05-travel/p-d8aa833bce7307c9268be136 (cited), pc124-deposit-notice-2026-04-01/p-ed1aea246f83e2481c787390 (cited), pc124-deposit-notice-2026-04-01/p-acc3cc21040ffcb18262bd3c (context), pc124-deposit-notice-2026-04-01/p-ae128e204eef00d406019586 (context), pc124-deposit-notice-2026-04-01/p-83cc8f26ed3a0eb4a76c103f (cited), pc124-deposit-notice-2026-04-01/p-47f8677e9bf403c017b835b9 (context), collective-agreements-act-1968/p-7e368a41bca44b22b1a24544 (context), collective-agreements-act-1968/p-a697d61c3b1144682431b98f (cited), collective-agreements-act-1968/p-37886b99f618efb80ac3e3f7 (context), pc124-travel-cao-binding-2024-09-01/p-e48e5738f9a37663b00c4bf9 (context), pc124-travel-cao-binding-2024-09-01/p-e2546be1be955c0f2a6e3c91 (cited), pc124-travel-cao-binding-2024-09-01/p-48f90d63dc4170dea69a6f19 (context), pc124-travel-cao-binding-2024-09-01/p-bf5a564835d225cf78d2f020 (cited), pc124-travel-cao-binding-2024-09-01/p-6891b8ffff0f71a68f016629 (context), pc124-travel-cao-binding-2024-09-01/p-c9161992e2d90cd627b15edb (cited), pc124-travel-cao-binding-2024-09-01/p-764f2e088b03c8b93b717d9d (context), pc124-travel-cao-binding-2024-09-01/p-ec08af7588c73f51f927e13e (cited), pc124-travel-cao-binding-2024-09-01/p-c35d901a488c4c48d9861cb4 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-1983b488-67dc-458e-af80-61a4e74a59df","kind":"financial","title":"PC 124 bicycle allowance replaces travel reimbursement and mobility allowance: CAO no. 164 rate from 1 September 2023; EUR 0.32 per km (or the higher CAO no. 164 rate) from 1 October 2026","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-63d2a114ab4a458129ee08e7","quote":"Artikel 4. Artikel 6 van de voormelde cao van 30"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-63d2a114ab4a458129ee08e7","quote":"verplaatst, ontvangt een fietsvergoeding in plaats"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-63d2a114ab4a458129ee08e7","quote":"van de terugbetaling van de reiskosten en de"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-63d2a114ab4a458129ee08e7","quote":"per werkelijk afgemegde kilometer is gelijk aan het"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-e5851a9e49adc33f11df431f","quote":"artikel 6 van de cao nr. 164 betreffende de"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-b0402e8414bda4cacbce3074","quote":"Artikel 6. Deze cao treedt in werking op 1"},{"id":"e7","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-06bbf511c15d67ac256e6d15","quote":"Artikel4. Artikel6 van de voormelde collectieve"},{"id":"e8","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-06bbf511c15d67ac256e6d15","quote":"komst. De fietsvergoeding bedraagt 0,32 euro"},{"id":"e9","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-06bbf511c15d67ac256e6d15","quote":"per werkelijk afgelegde kilometer."},{"id":"e10","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-06bbf511c15d67ac256e6d15","quote":"ln afwijldng op het vorige lid is het bedrag van de"},{"id":"e11","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-3de8125b7bcca19d74ec9788","quote":"de collectieve arbeidsovereenkomst nr. 164"},{"id":"e12","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-3de8125b7bcca19d74ec9788","quote":"2023 in de Nationale Arbeidsraad, wanneer dit"},{"id":"e13","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-3de8125b7bcca19d74ec9788","quote":"bedrag hoger zou zijn dan het in vorige lid"},{"id":"e14","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-d8aa833bce7307c9268be136","quote":"ln afwijking op het vorige lid, treedt artikel4 van"},{"id":"e15","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-d8aa833bce7307c9268be136","quote":"werking op 1 oktober 2026."},{"id":"e16","sourceId":"pc124-deposit-notice-2026-04-01","passageId":"p-ed1aea246f83e2481c787390","quote":"Inhoudstafel van 1 april 2026"},{"id":"e17","sourceId":"pc124-deposit-notice-2026-04-01","passageId":"p-83cc8f26ed3a0eb4a76c103f","quote":"- wijziging van overeenkomst nummer 156421 van 30/09/2019"},{"id":"e18","sourceId":"pc124-deposit-notice-2026-04-01","passageId":"p-83cc8f26ed3a0eb4a76c103f","quote":"- registratienummer : 198496/CO/1240000."},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"zijn de bedingen die verband houden met de individuele betrekkingen tussen werkgever en werknemer, bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde"},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen."},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid."},{"id":"e22","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-e2546be1be955c0f2a6e3c91","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023"},{"id":"e23","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-bf5a564835d225cf78d2f020","quote":"Inhoudstafel van 7 januari 2025"},{"id":"e24","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-c9161992e2d90cd627b15edb","quote":"Het bedrag van de fietsvergoeding per werkelijk afgelegde kilometer is gelijk aan het bedrag per kilometer bepaald overeenkomstig artikel 6 van de collectieve arbeidsovereenkomst nr. 164"},{"id":"e25","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-ec08af7588c73f51f927e13e","quote":"Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2023."},{"id":"e26","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e28","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"}],"actor":{"text":"PC 124 employer of a worker who travels by bicycle (art. 6 of the travel-cost CAO of 30 September 2019 as replaced).","evidenceIds":["e1","e2","e7"]},"action":{"text":"Pays a bicycle allowance per kilometre actually travelled instead of the travel-cost reimbursement and the mobility allowance of arts. 4 and 5 of that CAO.","evidenceIds":["e2","e3","e4","e8","e9"]},"conditions":[{"text":"From 1 September 2023: the per-km amount equals the amount set under art. 6 of national CAO no. 164 of 24 January 2023 (National Labour Council).","evidenceIds":["e4","e5","e6"]},{"text":"From 1 October 2026: EUR 0.32 per km actually travelled, unless the CAO no. 164 per-km amount is higher, in which case that higher amount applies.","evidenceIds":["e8","e9","e10","e11","e12","e13","e14","e15"]}],"timing":[{"text":"2023 wording in force from 1 September 2023; the 2026 replacement of art. 6 (art. 4 of the CAO of 5 February 2026) enters into force on 1 October 2026, by derogation from that CAO's general start of 1 January 2026.","evidenceIds":["e6","e14","e15"]},{"text":"General binding force of the 2023 wording: under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication. The royal decree of 1 September 2024 was published on 7 January 2025, so it makes the 2023 wording generally binding from 7 January 2024. From 1 September 2023 to 6 January 2024 that wording bound the signatory organisations and the employers that are members of them (art. 19 of the Act). Other PC 124 employers could be bound in that period only under art. 26, which leaves room for a written clause to the contrary in the individual contract and applies from fifteen days after the publication of the notice of deposit (art. 25); that notice is not archived, so their position in that period is unknown.","evidenceIds":["e22","e23","e24","e25","e26","e27","e28","e20","e21"]},{"text":"Binding on non-signatory employers: the Gazette deposit notice listing agreement 198496 (amending agreement 156421 of 30 September 2019) appears in the table of contents of 1 April 2026. Under art. 26 of the Act of 5 December 1968 its clauses on individual relations between employer and worker bind the other PC 124 employers and workers within its scope fifteen days after that notice, so from 16 April 2026 by this reader's count, before the EUR 0.32 rate starts on 1 October 2026, unless the individual employment contract contains a contrary written clause.","evidenceIds":["e16","e17","e18","e19","e20","e21"]}],"quantities":[{"text":"EUR 0.32 per km from 1 October 2026, or the higher CAO no. 164 per-km rate.","evidenceIds":["e8","e12","e13"]}],"limitations":["Research packages rq-d1350639728522e18d84143ddce8e7eb (2023 amendment) and rq-9a8ae15894fef6bcaab9384b3947c926 (2026 amendment). The 2023 wording of art. 6 is superseded from 1 October 2026.","National CAO no. 164 is archived (nar-cao-164-bicycle, p-34540cdb280ebc7f5f541afe): art. 6 sets a base amount of EUR 0.145 per km travelled by bicycle, adjusted yearly by the indexation mechanism of art. 178, § 3, first paragraph, 2° CIR 92, and states EUR 0.27 per km for 2023. The indexed amount for 2026 and later years is not archived, so whether the sector amount of EUR 0.32 or the CAO no. 164 amount is higher must still be checked per period.","The OCR reads \"afgemegde\" (for \"afgelegde\") and \"afwijldng\" (for \"afwijking\"); quotes keep the extracted spelling.","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The amending CAO of 26 June 2023 (181686/CO/124) was declared generally binding by royal decree of 1 September 2024 (archived as pc124-travel-cao-binding-2024-09-01, Official Gazette 7 January 2025), so generally binding from 7 January 2024 (see timing); for the amending CAO of 5 February 2026 (198496/CO/124) no royal decree declaring it generally binding is archived in the repository, so it is not established that it binds non-signatory employers by royal decree. Under art. 26 of the Act of 5 December 1968 (collective-agreements-act-1968, p-a697d61c3b1144682431b98f) its individual normative clauses bind the other employers and workers of the joint committee within its scope fifteen days after the art. 25 Gazette notice, unless the individual employment contract contains a contrary written clause; that notice for 198496 is archived (pc124-deposit-notice-2026-04-01, table of contents of 1 April 2026), so art. 26 applies from 16 April 2026 by this reader's count (see timing). The claims on the content of both agreements are quoted from the deposited copies; the Gazette annex gives the same 2023 wording of art. 6.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","LR5 improvement 2026-12-11: replaced the note that national CAO no. 164 was not read with its archived art. 6, and added the binding effect of art. 26 of the Act of 5 December 1968 for agreement 198496.","LR5 improvement 2026-12-11: the stale note that the art. 25 deposit notice for 198496 was not checked is replaced by the archived notice (Gazette table of contents of 1 April 2026) and a timing entry for the art. 26 effect on non-signatory employers from 16 April 2026.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00

- inputSha256: `e48b2e5add41785ec255f5d0d65f7435028d7fe73c13cf4f29d4f6ec91b17de8`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-9e70c505d1ebf27a9aeb4366 (cited), pc124-cao-2023-06-26-training-employment/p-56375bf9e2c1c74657e012ea (cited), pc124-cao-2023-06-26-training-employment/p-17462de56474b17cf070df18 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-6fb6f9b06cf3b552c9993be8 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b36aa9abe8b2f8d01317d50b (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0c8e2ed747542323c4706280 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-3af220cdf5396c6fc0236d2c (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-8068c2dc14a2949aa9da50f5 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0fc40ce24092c291da26dd52 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-25ced9cd9132df652cf7c6dd (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-5a94dd69d9d4f1ec3f394453 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-5c92c18ff1920566e9a21bf2 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-adfc99af00704334efd41c91 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-cebf55e7cf24a249ca03bea0 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00","kind":"amendment","title":"PC 124 training CAO 2023 (181689/CO/124): registry erratum correcting art. 13 § 1 (NL), art. 48 § 2 (NL), a French chapter number and a section heading","actor":{"text":"FPS Employment registry (Directorate of the Registry) for PC 124 agreement 181689/CO/124.","evidenceIds":["e1"]},"action":{"text":"Corrects the Dutch text of art. 13 § 1 (premium after successful first year) and art. 48 § 2 (mentor absent for a continuous period of more than six weeks), renumbers the second French 'chapitre 4' of Title III as chapter 5 ('Le régime des formations ...', i.e. the chapter on in-company training with a master-mentor that follows chapter 4 on evening or Saturday training), and deletes 'Section 1' in Title IV chapter 2 in both languages.","evidenceIds":["e2","e3","e4","e5"]},"timing":[{"text":"General binding force: the agreement (181689/CO/124) was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2023, more than a year before 27 August 2024, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 27 August 2023. The Gazette annex prints art. 48 § 2 in the wording of the erratum (the weeks as a figure). The agreements that extend the fixed-term parts after 31 December 2024 have their own binding decrees (see limitations).","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14"]}],"limitations":["Research package rq-38c75107f0dfff927c644994a98723b3 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. It was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), archived as pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 (see timing). Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (made binding by royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026 respectively, all archived; the agreement of 5 February 2026 also inserts art. 42/1 on monitoring of winter training); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","The decision date of the erratum is not legible in the extraction. Evidence quotes interleave French and Dutch columns.","The erratum quotes only the opening words 'Le régime des formations ...'; that it is the master-mentor chapter follows from the body text, where the French heading before art. 44 has no legible number, the Dutch heading reads 'Hoofdstuk 5' and art. 44 § 2 refers to 'ce Chapitre 5'. The Gazette annex of the binding decree confirms it: it prints the heading before art. 44 as 'CHAPITRE V. — Le régime des formations internes en entreprise avec un maître-mentor' (passage p-ef20c3f882882d00896545ae).","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-9e70c505d1ebf27a9aeb4366","quote":"ERRATUM ERRATUM"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-9e70c505d1ebf27a9aeb4366","quote":"L'article 48, § 2 doit être modifié comme Artikel 48, § 2 moet als volgt verbeterd wor-"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-9e70c505d1ebf27a9aeb4366","quote":"suit: « ... die gedurende een aaneengesloten peri- den: \" ... die gedurende een aaneengesloten pe-"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-56375bf9e2c1c74657e012ea","quote":"Le 2ème chapitre 4 doit être corrigé comme suit: Het 2de hoofdstuk 4 moet als volgt verbeterd"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-56375bf9e2c1c74657e012ea","quote":"Au chapitre 2 du titre IV, « Section 1. » doit être In hoofdstuk 2 van titel IV moet \"Afdeling I.\""},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"98576 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"12 AUGUSTUS 2024. — Koninklijk besluit waarbij algemeen verbin- 12 AOUT 2024. — Arrêté royal rendant obligatoire la convention"},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-0c8e2ed747542323c4706280","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-3af220cdf5396c6fc0236d2c","quote":"geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)"},{"id":"e10","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-25ced9cd9132df652cf7c6dd","quote":"overeenkomst gesloten voor bepaalde duur. Zij treedt in werking op durée déterminée. Elle entre en vigueur le 1er janvier 2023 et prend fin\n1 januari 2023 en verstrijkt op 31 december 2024. le 31 décembre 2024."},{"id":"e11","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-adfc99af00704334efd41c91","quote":"De werkgever moet de meester-mentor die gedurende een aaneenge- L’employeur est tenu de remplacer le maître-mentor qui est absent de\nsloten periode van meer dan 6 weken afwezig is, vervangen en l’entreprise pendant une période continue de plus de 6 semaines et d’en"},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}]}
```

## lk-3175bff1-bdcc-4f3a-80e0-ae809a540c48

- inputSha256: `773842b86b263409579293caa90c45093d295fd12015b2ef52bc3bd26112eed7`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-8da58a11db1ffa490d618585 (context), pc124-cao-2023-06-26-training-employment/p-8258c04deb2cd7f9796c69db (cited), pc124-cao-2023-06-26-training-employment/p-58891b24c28186e374293b86 (cited), pc124-cao-2023-06-26-training-employment/p-e6612c2d5ba609ca04a2348d (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-6fb6f9b06cf3b552c9993be8 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b36aa9abe8b2f8d01317d50b (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0c8e2ed747542323c4706280 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-3af220cdf5396c6fc0236d2c (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-8068c2dc14a2949aa9da50f5 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-25ced9cd9132df652cf7c6dd (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-5a94dd69d9d4f1ec3f394453 (cited), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3175bff1-bdcc-4f3a-80e0-ae809a540c48","kind":"threshold","title":"PC 124 training CAO 2023 art. 17 § 2: growth path of the individual training right from 2.5 days (2023-2025) to 5 days per full-time worker from 2030","actor":{"text":"Full-time workers of PC 124 companies with at least 20 workers (art. 17 § 1).","evidenceIds":["e1"]},"action":{"text":"The growth path (art. 53 § 2 of the Act of 3 October 2022) towards an individual training right of 5 days per full-time worker per year is defined in steps.","evidenceIds":["e1","e7"]},"conditions":[{"text":"For workers who are not full-time and/or not under contract for the whole calendar year, the right is determined under art. 50 § 3 of the Act; the growth path is to be filled as far as possible with weekday training under the CAO, monitored by Constructiv's committee.","evidenceIds":["e8","e9"]}],"timing":[{"text":"General binding force: the agreement (181689/CO/124) was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2023, more than a year before 27 August 2024, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 27 August 2023. Art. 17 belongs to the part concluded for an indefinite period (art. 82 § 2).","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e17"]}],"quantities":[{"text":"2.5 days per year from 1 January 2023 to 31 December 2025; 3 days in 2026; 3.5 in 2027; 4 in 2028; 4.5 in 2029; 5 days from 1 January 2030.","evidenceIds":["e2","e3","e4","e5","e6","e7"]}],"limitations":["Research package rq-38c75107f0dfff927c644994a98723b3 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. It was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), archived as pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 (see timing). Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (made binding by royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026 respectively, all archived; the agreement of 5 February 2026 also inserts art. 42/1 on monitoring of winter training); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","Indefinite part of the CAO (art. 82 § 2), but statutory changes to the Act of 3 October 2022 after June 2023 were not checked.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8258c04deb2cd7f9796c69db","quote":"§ 2. Krachtens artikel53, §2 van deze wet wordt het § 2. Conformément à l'article 53, §2 de cette loi, la"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8258c04deb2cd7f9796c69db","quote":"- van 1 januari 2023 tot 31 december 2025: 2,5 - du 1er janvier 2023 au 31 décembre 2025: 2,5"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8258c04deb2cd7f9796c69db","quote":"- van 1 januari 2026 tot 31 december 2026: 3 - du 1er janvier 2026 au 31 décembre 2026: 3 jours"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8258c04deb2cd7f9796c69db","quote":"- van 1 januari 2027 tot 31 december 2027: 3,5 - du 1er janvier 2027 au 31 décembre 2027 : 3,5"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8258c04deb2cd7f9796c69db","quote":"- van 1 januari 2028 tot 31 december 2028: 4 - du 1er janvier 2028 au 31 décembre 2028: 4 jours"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8258c04deb2cd7f9796c69db","quote":"- van 1 januari 2029 tot 31 december 2029: 4,5 - du 1er janvier 2029 au 31 décembre 2029: 4,5"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8258c04deb2cd7f9796c69db","quote":"- vanaf 1 januari 2030: 5 dagen. - à partir du 1er janvier 2030 : 5 jours."},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8258c04deb2cd7f9796c69db","quote":"Voor werknemers die niet voltijds worden Pour les travailleurs qui ne sont pas occupés à"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-58891b24c28186e374293b86","quote":"Het groeipad zal maximaal worden ingevuld met La trajectoire de croissance sera réalisée au"},{"id":"e10","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"98576 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"12 AUGUSTUS 2024. — Koninklijk besluit waarbij algemeen verbin- 12 AOUT 2024. — Arrêté royal rendant obligatoire la convention"},{"id":"e12","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-0c8e2ed747542323c4706280","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission"},{"id":"e13","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-3af220cdf5396c6fc0236d2c","quote":"geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)"},{"id":"e14","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-5a94dd69d9d4f1ec3f394453","quote":"overeenkomst worden voor onbepaalde duur afgesloten. Zij treden in convention sont conclus pour une durée indéterminée et entrent en\nwerking op 1 januari 2023."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}]}
```

## lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6

- inputSha256: `141ff06cd162b183f3237586fd4b0aeb4280de0f606af3485d8a50d1b95f8fce`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-working-time-organisation/p-45152e490aad215039e3c6a2 (context), pc124-cao-2014-06-12-working-time-organisation/p-acc7bbf57f64b7e2fda1c1e9 (cited), pc124-cao-2014-06-12-working-time-organisation/p-202bad0f8f3bc0762923070d (context), pc124-cao-2014-06-12-working-time-organisation/p-e531cf2d67ec3bc7c84428b0 (cited), pc124-cao-2014-06-12-working-time-organisation/p-d8adf89176f884dcb1eed993 (cited), pc124-cao-2014-06-12-working-time-organisation/p-9df649aa6ff5733ce7b86891 (cited), pc124-cao-2014-06-12-working-time-organisation/p-6a4e6bb684fc0f9040f26060 (cited), pc124-cao-2014-06-12-working-time-organisation/p-1a3a759d24ed8328955d1db2 (context), pc124-cao-2014-06-12-working-time-organisation/p-1182da4cc16037ac6cd8124c (context), pc124-cao-2014-06-12-working-time-organisation/p-e90d85483f36adb78f2e2c2a (context), pc124-cao-2014-06-12-working-time-organisation/p-c71a18cc05c3e7fcdd88258d (cited), pc124-cao-2014-06-12-working-time-organisation/p-049878b4abf79434a42911b9 (context), pc124-cao-2014-06-12-working-time-organisation/p-b05771bdf817d336a54d6a31 (cited), pc124-cao-2014-06-12-working-time-organisation/p-ee793ac7622b9a3c29ff5127 (context), pc124-cao-2014-06-12-working-time-organisation/p-fe7437c7a5d96fc606e52fd4 (context), pc124-cao-2014-06-12-working-time-organisation/p-7d5aaa3f1ac2f5173032ec19 (context), pc124-cao-2014-06-12-working-time-organisation/p-4b41ac51315f844bc06b6c5e (cited), pc124-cao-2014-06-12-working-time-organisation/p-5bedb022b48629b69219fe68 (context), pc124-cao-2014-06-12-working-time-organisation/p-6e5f04348efbb0f794ad0884 (context), pc124-cao-2014-06-12-working-time-organisation/p-a0bcdb909fd2de118d0e473e (cited), labour-act-1971/p-e680b244339027f674172ea0 (context), labour-act-1971/p-121770d601780853e9c32a7a (cited), labour-act-1971/p-b1b2620b0375fa0dd3c87764 (cited), labour-act-1971/p-46e096d631cc5f1c5a58fbb5 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-591fc85f3c2105a6185b3e34 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-cf7e33d11324c9a35fd44088 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-5149cec3fcd17412981dd2ce (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-3550dab3ca1ccd0acbd60be7 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-f193eaf0f2bf28465df842aa (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-78c6857f57648896d8929002 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-7608da496ba98b97c7b804da (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-901c244c7e09e0ba09998904 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6","kind":"obligation","title":"PC 124 (2014): adhesion act procedure for firms without union delegation and under 50 workers: copy to each worker, 8-day observations register, signature and dispatch in duplicate","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-acc7bbf57f64b7e2fda1c1e9","quote":"§ 2. De ondernemingen die geen § 2. Les entreprises qui n'ont pas de délégation"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-acc7bbf57f64b7e2fda1c1e9","quote":"syndicale et qui occupent moins de 50 travailleurs,"},{"id":"e3","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-acc7bbf57f64b7e2fda1c1e9","quote":"d'adhésion ad hoc intitulé \"acte d'adhésion\"."},{"id":"e4","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-e531cf2d67ec3bc7c84428b0","quote":"7, paragraaf 2, overhandigt de werkgever elke paragraphe 2, l'employeur communique à chacun"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-e531cf2d67ec3bc7c84428b0","quote":"Pendant 8 jours à dater de la communication visée"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-e531cf2d67ec3bc7c84428b0","quote":"ouvriers un registre où ceux-ci peuvent consigner"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-e531cf2d67ec3bc7c84428b0","quote":"observations au chef de district de l'Inspection des"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-e531cf2d67ec3bc7c84428b0","quote":"de arbeider mag niet meegedeeld of ruchtbaar divulgué."},{"id":"e9","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-e531cf2d67ec3bc7c84428b0","quote":"• tekent en dagtekent de werkgever de • signe et date l'acte d'adhésion;"},{"id":"e10","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-6a4e6bb684fc0f9040f26060","quote":"Le soussigné s'engage à joindre au règlement de travail de l'entreprise, l'acte"},{"id":"e11","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-6a4e6bb684fc0f9040f26060","quote":"Le soussigné joint le registre d'observations mis à la disposition des ouvriers durant"},{"id":"e12","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-6a4e6bb684fc0f9040f26060","quote":"tweevoud (origineel en door de werkgever eensluidend verklaarde kopie) worden"},{"id":"e13","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-9df649aa6ff5733ce7b86891","quote":"Le soussigné atteste qu'il n'y a pas de délégation syndicale dans l'entreprise et que la"},{"id":"e14","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-c71a18cc05c3e7fcdd88258d","quote":"Cet acte d'adhésion dûment complété, daté et signé doit être envoyé en double exemplaire"},{"id":"e15","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-b05771bdf817d336a54d6a31","quote":"Toetredingsakte van 1 van de onderneming"},{"id":"e16","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-d8adf89176f884dcb1eed993","quote":"se fait en double exemplaire, la copie étant"},{"id":"e17","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-4b41ac51315f844bc06b6c5e","quote":"et/ou le nombre d'heures pour lesquelles l'ouvrier"},{"id":"e18","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-a0bcdb909fd2de118d0e473e","quote":"interne de 91 heures à 143 heures maximum par"},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"overschrijden met meer dan 143 uren."},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-b1b2620b0375fa0dd3c87764","quote":"(2)<W 2017-03-05/03, art. 5, 038; Inwerkingtreding : 01-02-2017>"},{"id":"e21","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-591fc85f3c2105a6185b3e34","quote":"Inhoudstafel van 6 mei 2015"},{"id":"e22","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-cf7e33d11324c9a35fd44088","quote":"10 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e23","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-5149cec3fcd17412981dd2ce","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie"},{"id":"e24","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-3550dab3ca1ccd0acbd60be7","quote":"(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123050/CO/124)"},{"id":"e25","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-7608da496ba98b97c7b804da","quote":"Ze treedt in werking op 1 januari 2014."},{"id":"e26","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e28","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"PC 124 companies without a union delegation and with fewer than 50 workers declared to the RSZ/ONSS on 30 June of the year before adhesion.","evidenceIds":["e1","e2"]},"action":{"text":"Use the 'adhesion act' form; the employer gives each worker a copy of the completed act, keeps for 8 days a register in which workers may record observations (workers may also send observations to the Social Law Inspection district head, without the worker's name being disclosed), then signs and dates the act, attests the absence of a union delegation and the consultation, attaches the observations register, sends the act in duplicate (original and certified copy) for approval by the Restricted Committee, and undertakes to annex the approved act to the work rules.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16"]},"conditions":[{"text":"The procedure applies only where the employer adheres to raise from 91 to at most 143 hours a year the number of art. 25 or art. 26 § 1, 3° overtime hours a worker may choose not to recover (Labour Act art. 26bis § 2bis; CAO art. 5 § 1).","evidenceIds":["e17"]},{"text":"Until 31 January 2017 it also served to raise the art. 26bis § 1bis internal limit from 91 to at most 143 hours (CAO art. 4); since 1 February 2017 the Labour Act sets that limit at 143 hours.","evidenceIds":["e18","e19","e20"]}],"timing":[{"text":"Observation period of 8 days from handing over the copies.","evidenceIds":["e5"]},{"text":"General binding force: the agreement (123050/CO/124) was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2014, more than a year before 6 May 2015, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 6 May 2014.","evidenceIds":["e21","e22","e23","e24","e25","e26","e27","e28"]}],"quantities":[{"text":"Fewer than 50 workers on 30 June of the preceding year.","evidenceIds":["e2"]}],"limitations":["Research package rq-ff0462c9bc79f542c754f2e974ac3b60. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 June 2014 on modernisation of labour law and working-time organisation, in force 1 January 2014 for an indefinite period (Art. 14 § 1); it was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015), archived as pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 (see timing); later amendment of the articles cited (other than Art. 53bis, replaced in 2023) was not verified. The underlying statutory limits are in Art. 26bis of the Labour Act of 16 March 1971 (see existing proposition lk-55db2d4e-9368-4791-8cbd-e0f22d61e444 on art. 26bis §§ 1bis and 2bis).","LR5 improvement 2026-12-11: added the trigger (adhesion to raise the § 2bis non-recovery quota; the § 1bis internal-limit purpose ended on 31 January 2017). The dispatch in duplicate of the adhesion act now rests on the Dutch adhesion-act header (e15, same passage p-b05771bdf817d336a54d6a31 as its duplicate wording), CAO art. 8 last paragraph (e16) and the French act header (e14). e12 comes from the header of the Dutch model collective adhesion agreement ('Toetredingsovereenkomst'), which repeats the same duplicate requirement for that form; it is kept as parallel context, not as the act's own wording.","Companies with a union delegation or 50 or more workers use the collective adhesion agreement, which must be signed by representatives of each union sitting in PC 124 and represented in the delegation, or without delegation by at least two most representative unions (passages p-7cdb9f4de95145b93fd784c5, p-1ea7b62f1009932c1e6584c8, read but not separately proposed). The same structure in the 2005 agreement is in existing propositions lk-d445b94b-bfe1-4c69-9563-b626e44319d0 and lk-fea31cde-b1f1-4c21-9ec0-2116db9b1c99. Personal data fields of the form are not reproduced.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."]}
```

## lk-5c5995e8-9851-4725-b652-e0c9cc0cd6d6

- inputSha256: `10497ec804184934ab44b3ef900930de5a260d37590ea0a01199aeb7b1c6a9fe`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-12-04-constructiv-information/p-49e3783bc0fd7a36fd0bd49f (context), pc124-cao-2014-12-04-constructiv-information/p-11acb159fefcaa078e9b978a (cited), pc124-cao-2014-12-04-constructiv-information/p-d06bdd954ff94ba353c9ddfd (cited), pc124-cao-2014-12-04-constructiv-information/p-ddb5190661feb992fb852c09 (context), pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02/p-7ba75ebf40ea0441b04147cf (cited), pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02/p-ff217e74da140f6296ab797e (context), pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02/p-6ea4fdf2b9c82d291cf79b68 (cited), pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02/p-7ccebcd5dbe423674f3b8282 (cited), pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02/p-11165624951941b44d645cb9 (context), pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02/p-d0713ea55d7d908069395d93 (context), pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02/p-6ce0389b7c74ff4fc1a575dd (cited), pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02/p-33ba2d775932c651921f40af (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5c5995e8-9851-4725-b652-e0c9cc0cd6d6","kind":"obligation","title":"PC 124 CAO 4 December 2014 art. 4 § 1: a PC 124 company that declares works to RSZ keeps a copy of the declaration accessible on site from start to end","actor":{"text":"PC 124 company that itself must declare the works to RSZ under art. 30bis § 7.","evidenceIds":["e1","e2"]},"action":{"text":"Makes a copy of the declaration of works available on the site at a place easily accessible to staff and other interested persons.","evidenceIds":["e3","e4","e5"]},"timing":[{"text":"From the start until the end of the works; the CAO applies from 1 January 2014 (art. 5).","evidenceIds":["e5","e6"]},{"text":"General binding force: the agreement (125599/CO/124) was made generally binding by the royal decree of 2 July 2015 (Belgian Official Gazette of 24 July 2015), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2014, more than a year before 24 July 2015, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 24 July 2014.","evidenceIds":["e8","e9","e10","e11","e12","e13","e14","e15"]}],"limitations":["Research package rq-d85896140a2c2e50b840b8ce9c7cb252 (batch P1-039).","Source is the deposited PC 124 collective agreement of 4 December 2014 (125599/CO/124); a collective agreement, not legislation. It was made generally binding by the royal decree of 2 July 2015 (Belgian Official Gazette of 24 July 2015), archived as pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02 (see timing). Art. 5: in force 1 January 2014 (retroactive to before signature), indefinite duration, replaces the CAO of 13 October 2011; later changes not checked.","The CAO does not prescribe paper or electronic form of the copy; whether a digital display satisfies 'ter beschikking stellen' on site is unverified.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-11acb159fefcaa078e9b978a","quote":"Artikel 4. § 1. Indien de in artikel 2 bedoelde Article 4. § 1. Si les travaux visés à l'article 2"},{"id":"e2","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-11acb159fefcaa078e9b978a","quote":"werken aan de RSZ moeten aangegeven worden doivent être déclarés à I'ONSS par une entreprise"},{"id":"e3","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-11acb159fefcaa078e9b978a","quote":"deze onderneming een kopie van de aangifte op disposition une copie de la déclaration à un endroit"},{"id":"e4","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-11acb159fefcaa078e9b978a","quote":"een voor het personeel en andere facilement accessible au personnel et aux autres"},{"id":"e5","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-11acb159fefcaa078e9b978a","quote":"op de bouwplaats ter beschikking stellen vanaf de fin des travaux."},{"id":"e6","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-d06bdd954ff94ba353c9ddfd","quote":"ArtikelS. Deze collectieve arbeidsovereenkomst Article 5. La présente convention collective de"},{"id":"e7","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-d06bdd954ff94ba353c9ddfd","quote":"treedt in werking op 1 januari 2014. Zij vervangt de travail entre en vigueur le 1er janvier 2014. Elle"},{"id":"e8","sourceId":"pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02","passageId":"p-7ba75ebf40ea0441b04147cf","quote":"47434 MONITEUR BELGE — 24.07.2015 — BELGISCH STAATSBLAD"},{"id":"e9","sourceId":"pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02","passageId":"p-7ba75ebf40ea0441b04147cf","quote":"2 JUILLET 2015. — Arrêté royal rendant obligatoire la convention 2 JULI 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e10","sourceId":"pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02","passageId":"p-6ea4fdf2b9c82d291cf79b68","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage\ndu 4 décembre 2014, reprise en annexe, conclue au sein de la overgenomen collectieve arbeidsovereenkomst van 4 december 2014,"},{"id":"e11","sourceId":"pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02","passageId":"p-7ccebcd5dbe423674f3b8282","quote":"sous le numéro 125599/CO/124) onder het nummer 125599/CO/124)"},{"id":"e12","sourceId":"pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02","passageId":"p-6ce0389b7c74ff4fc1a575dd","quote":"Art. 5. La présente convention collective de travail entre en vigueur Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking\nle 1er janvier 2014. Elle remplace la convention collective de travail op 1 januari 2014. Zij vervangt de collectieve arbeidsovereenkomst"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e7"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 4."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-61a7956c-991d-45d2-91b6-ec2778742ca5

- inputSha256: `b5f1456a5211d6f88f347d2cbc5b8825512ce81eb169268fc02f34ed8051a9d6`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-working-time-organisation/p-b504ace78b675cc9a7849805 (context), pc124-cao-2014-06-12-working-time-organisation/p-947f30e4948809623f756d17 (cited), pc124-cao-2014-06-12-working-time-organisation/p-f625b53adbfc599f8cf51b9d (cited), pc124-cao-2014-06-12-working-time-organisation/p-a72fc973e826775bfaeb421e (context), pc124-cao-2014-06-12-working-time-organisation/p-fe7437c7a5d96fc606e52fd4 (context), pc124-cao-2014-06-12-working-time-organisation/p-22bff2fb6029b164e38a19ea (cited), pc124-cao-2014-06-12-working-time-organisation/p-36d2b6d503811a773a397f8c (context), pc124-cao-2014-06-12-working-time-organisation/p-62e7e8e2ccfe2933185c0027 (context), pc124-cao-2014-06-12-working-time-organisation/p-8f9a966615213d70d76ebe81 (cited), pc124-cao-2014-06-12-working-time-organisation/p-049878b4abf79434a42911b9 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-591fc85f3c2105a6185b3e34 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-cf7e33d11324c9a35fd44088 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-5149cec3fcd17412981dd2ce (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-3550dab3ca1ccd0acbd60be7 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-f193eaf0f2bf28465df842aa (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-78c6857f57648896d8929002 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-7608da496ba98b97c7b804da (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-901c244c7e09e0ba09998904 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-61a7956c-991d-45d2-91b6-ec2778742ca5","kind":"obligation","title":"PC 124 working-time CAO of 12 June 2014: who must sign the collective accession agreement","actor":{"text":"PC 124 employer and trade unions concluding the collective accession agreement under the 2014 working-time CAO (now used to raise the art. 26bis § 2bis non-recovery quota; until 31 January 2017 also the § 1bis internal limit).","evidenceIds":["e1","e5"]},"action":{"text":"The agreement identifies the company (including its workforce of blue- and white-collar workers at 30 June of the year before accession) and is signed by the employer and by a representative of each trade union sitting in PC 124 that is represented in the company's union delegation.","evidenceIds":["e1","e2","e3","e5","e6","e7"]},"exceptions":[{"text":"Without a union delegation, it is signed by the employer and by a representative of at least two trade unions sitting in PC 124 that are the most representative of the company's blue-collar workers.","evidenceIds":["e4","e6"]}],"timing":[{"text":"General binding force: the agreement (123050/CO/124) was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2014, more than a year before 6 May 2015, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 6 May 2014.","evidenceIds":["e9","e10","e11","e12","e13","e14","e15","e16"]}],"limitations":["Research package rq-a703b5e596631fadf2e0d0cbd726af1c (batch P1-039).","LR5 improvement 2026-12-11: the action and exception now name the employer's signature (CAO art. 9 § 1, second and third paragraphs, p-22bff2fb6029b164e38a19ea), and the actor no longer describes the agreement as being on the internal limit only: since 1 February 2017 the Labour Act sets the art. 26bis § 1bis internal limit at 143 hours, so the agreement's remaining purpose is the § 2bis non-recovery quota (lk-ee8be655-010c-4ce4-8927-636e8c204e33).","Source is the deposited PC 124 collective agreement of 12 June 2014 (deposit 20 June 2014, registered 19 August 2014, registration number 123050/CO/124, extracted by OCR from the deposited copy as '1230501C0/124') with its annexed model forms; a collective agreement, not legislation. It was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, archived as pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10), so it also binds PC 124 employers outside the signatory organisations (see timing). Art. 14 § 1 states indefinite duration and entry into force on 1 January 2014; check whether later PC 124 agreements (for example pc124-cao-2023-06-26-working-time-organisation, which amends other working-time agreements but was not seen to change these annexes) or the Labour Act 16 March 1971 art. 26bis as currently in force changed the procedure.","Model-form footnote repeating art. 9 § 1 of the CAO (context evidence e5); union names (CSC/ACV, Centrale Générale/ABVV, CGSLB/ACLVB) as printed in 2014. Form fields for names of representatives contain no personal data in the source.","The PDF extraction contains scanning noise lines; the checkbox glyph of the model form is extracted as 'D' or '•'. Quotes keep the extracted characters.","Index labels are mechanical: passage p-22bff2fb6029b164e38a19ea is labelled 'Art. 7' but contains art. 9 § 1 of the CAO, and the 'Art. 1' passages are art. 1 of the annexed model accession agreement, not of the CAO.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-947f30e4948809623f756d17","quote":"Article 1 er. Cette convention collective de travail est conclue entre:"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-947f30e4948809623f756d17","quote":"- occupant travailleurs (ouvriers et employés) au 30 juin de."},{"id":"e3","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-947f30e4948809623f756d17","quote":"2 Cette convention doit être signée par un représentant de chacune des organisations syndicales\nsiégeant dans la Commission paritaire de la Construction qui sont représentées au sein de la délégation"},{"id":"e4","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-f625b53adbfc599f8cf51b9d","quote":"syndicale de l'entreprise. A défaut de délégation syndicale, la convention doit être signée par un\nreprésentant d'au moins deux organisations syndicales siégeant au sein de la Commission paritaire de\nla construction et qui sont les plus représentatives du personnel ouvrier de l'entreprise."},{"id":"e5","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-22bff2fb6029b164e38a19ea","quote":"La convention collective d'adhésion est signée par"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-22bff2fb6029b164e38a19ea","quote":"l'employeur et par un représentant de chacune des"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-22bff2fb6029b164e38a19ea","quote":"getekend door de werkgever en een"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-8f9a966615213d70d76ebe81","quote":"onbepaalde duur. Ze treedt in werking op 1 januari durée indéterminée. Elle entre en vigueur le\n2014. Zij kan door één der partijen worden 1er janvier 2014. Elle peut être dénoncée par l'une"},{"id":"e9","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-591fc85f3c2105a6185b3e34","quote":"Inhoudstafel van 6 mei 2015"},{"id":"e10","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-cf7e33d11324c9a35fd44088","quote":"10 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e11","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-5149cec3fcd17412981dd2ce","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie"},{"id":"e12","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-3550dab3ca1ccd0acbd60be7","quote":"(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123050/CO/124)"},{"id":"e13","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-7608da496ba98b97c7b804da","quote":"Ze treedt in werking op 1 januari 2014."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 1, Art. 7."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-63c980e7-bc52-41cc-9b94-653dd26fd52c

- inputSha256: `3e2436b123b7126e46d35c9d176a7b7b8b120b37a97f700e2a4cb68d183b3fc4`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-283e85980cab99394e63c678 (context), pc124-cao-2023-06-26-training-employment/p-111b0a2835a309c10601b91a (cited), pc124-cao-2023-06-26-training-employment/p-8da58a11db1ffa490d618585 (cited), pc124-cao-2023-06-26-training-employment/p-8258c04deb2cd7f9796c69db (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (context), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-6fb6f9b06cf3b552c9993be8 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b36aa9abe8b2f8d01317d50b (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0c8e2ed747542323c4706280 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-3af220cdf5396c6fc0236d2c (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-8068c2dc14a2949aa9da50f5 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-25ced9cd9132df652cf7c6dd (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-5a94dd69d9d4f1ec3f394453 (cited), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-63c980e7-bc52-41cc-9b94-653dd26fd52c","kind":"threshold","title":"PC 124 training CAO 2023 art. 17 § 1: individual training right (Act of 3 October 2022, chapter 12) applied through the sector schemes in companies with at least 20 workers","actor":{"text":"PC 124 companies employing at least 20 workers.","evidenceIds":["e1","e2"]},"action":{"text":"The individual right to training introduced by chapter 12 of the Act of 3 October 2022 on various labour provisions is implemented in accordance with Title III of the CAO.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Whether the 20-worker threshold is reached is determined under art. 50 § 2 of that Act.","evidenceIds":["e4","e5"]}],"timing":[{"text":"Art. 1 and Title III chapter 1 are concluded for an indefinite period from 1 January 2023 (art. 82 § 2).","evidenceIds":["e6"]},{"text":"General binding force: the agreement (181689/CO/124) was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2023, more than a year before 27 August 2024, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 27 August 2023. Art. 17 belongs to the part concluded for an indefinite period (art. 82 § 2).","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14"]}],"limitations":["Research package rq-38c75107f0dfff927c644994a98723b3 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. It was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), archived as pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 (see timing). Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (made binding by royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026 respectively, all archived; the agreement of 5 February 2026 also inserts art. 42/1 on monitoring of winter training); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","The Act of 3 October 2022 (arts. 49-55) was not read here; the statutory rules for companies with fewer than 20 workers and for 10-19 workers are not covered.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-111b0a2835a309c10601b91a","quote":"Artikel17. § 1. In de ondernemingen bedoeld in Article 17. § 1er. Dans les entreprises visées à"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-111b0a2835a309c10601b91a","quote":"werknemers tewerkstellen, wordt het individueel moins 20 travailleurs, le droit individuel à la"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-111b0a2835a309c10601b91a","quote":"recht op opleiding, ingevoerd door hoofdstuk 12 van formation, instauré par le Chapitre 12 de la loi du 3"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8da58a11db1ffa490d618585","quote":"1 van deze overeenkomst de drempel van 20 de cette convention atteint le seuil de 20"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-8da58a11db1ffa490d618585","quote":"de regels van artikel 50 , § 2, van deze wet. fixées par l'article 50 , § 2 de cette loi."},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-50c3905ee5bfae91ddbb233f","quote":"Titel III van deze overeenkomst worden voor Titre III de cette convention sont conclus pour une"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"98576 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE"},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"12 AUGUSTUS 2024. — Koninklijk besluit waarbij algemeen verbin- 12 AOUT 2024. — Arrêté royal rendant obligatoire la convention"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-0c8e2ed747542323c4706280","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission"},{"id":"e10","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-3af220cdf5396c6fc0236d2c","quote":"geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-5a94dd69d9d4f1ec3f394453","quote":"overeenkomst worden voor onbepaalde duur afgesloten. Zij treden in convention sont conclus pour une durée indéterminée et entrent en\nwerking op 1 januari 2023."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}]}
```

## lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d

- inputSha256: `905b8bdccee2a24bc544e667e2c3c41ecb46b8ec06d70c67208f74ed77af63a0`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-working-time-organisation/p-4b41ac51315f844bc06b6c5e (context), pc124-cao-2014-06-12-working-time-organisation/p-5bedb022b48629b69219fe68 (cited), pc124-cao-2014-06-12-working-time-organisation/p-3ba6f49fd6a07bba27b9ac7d (cited), pc124-cao-2014-06-12-working-time-organisation/p-d447cf6b7daa9813f1402742 (context), pc124-cao-2014-06-12-working-time-organisation/p-62e7e8e2ccfe2933185c0027 (context), pc124-cao-2014-06-12-working-time-organisation/p-8f9a966615213d70d76ebe81 (cited), pc124-cao-2014-06-12-working-time-organisation/p-049878b4abf79434a42911b9 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-591fc85f3c2105a6185b3e34 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-cf7e33d11324c9a35fd44088 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-5149cec3fcd17412981dd2ce (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-3550dab3ca1ccd0acbd60be7 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-f193eaf0f2bf28465df842aa (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-78c6857f57648896d8929002 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-7608da496ba98b97c7b804da (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-901c244c7e09e0ba09998904 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d","kind":"threshold","title":"PC 124: hours under art. 7 of RD 213 are outside the 91/143-hour no-recovery quota; combined maximum 180 hours; free choice of the worker","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-5bedb022b48629b69219fe68","quote":"§ 2. Zijn niet begrepen in dit maximum van 91 uur § 2. Ne sont pas comprises dans ce maximum de"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-5bedb022b48629b69219fe68","quote":"KB nr. 213 van 26 september 1983. l'arrêté royal n° 213 du 26 septembre 1983."},{"id":"e3","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-5bedb022b48629b69219fe68","quote":"est égal à 180 heures maximum par"},{"id":"e4","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-5bedb022b48629b69219fe68","quote":"niet af te zien van inhaalrust voor deze uren. tion ou non de ces heures"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-5bedb022b48629b69219fe68","quote":"De syndicale delegatie heeft de bevoegdheid om La délégation syndicale a la compétence"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-3ba6f49fd6a07bba27b9ac7d","quote":"wanneer de vrije keuze van de arbeider niet wordt d'intervenir auprès de l'employeur si la liberté de"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-8f9a966615213d70d76ebe81","quote":"onbepaalde duur. Ze treedt in werking op 1 januari durée indéterminée. Elle entre en vigueur le\n2014. Zij kan door één der partijen worden 1er janvier 2014. Elle peut être dénoncée par l'une"},{"id":"e8","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-591fc85f3c2105a6185b3e34","quote":"Inhoudstafel van 6 mei 2015"},{"id":"e9","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-cf7e33d11324c9a35fd44088","quote":"10 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e10","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-5149cec3fcd17412981dd2ce","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie"},{"id":"e11","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-3550dab3ca1ccd0acbd60be7","quote":"(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123050/CO/124)"},{"id":"e12","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-7608da496ba98b97c7b804da","quote":"Ze treedt in werking op 1 januari 2014."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"PC 124 blue-collar workers who may choose not to take recovery rest for overtime.","evidenceIds":["e1"]},"action":{"text":"Hours based on Art. 7 of royal decree no. 213 of 26 September 1983 do not count towards the 91-hour (143 with adhesion) yearly maximum; where the company uses Art. 7 RD 213 and the worker also exceeds normal limits under Art. 25 and/or 26 § 1, 3° of the Labour Act, the number of hours the worker may choose not to recover is at most 180 a year; the choice remains free and the union delegation may intervene with the employer if it is not respected.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"timing":[{"text":"General binding force: the agreement (123050/CO/124) was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2014, more than a year before 6 May 2015, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 6 May 2014.","evidenceIds":["e8","e9","e10","e11","e12","e13","e14","e15"]}],"quantities":[{"text":"91 (143 with adhesion); combined maximum 180 hours per year.","evidenceIds":["e1","e3"]}],"limitations":["Research package rq-ff0462c9bc79f542c754f2e974ac3b60. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 June 2014 on modernisation of labour law and working-time organisation, in force 1 January 2014 for an indefinite period (Art. 14 § 1); it was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015), archived as pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 (see timing); later amendment of the articles cited (other than Art. 53bis, replaced in 2023) was not verified. The underlying statutory limits are in Art. 26bis of the Labour Act of 16 March 1971 (see existing proposition lk-55db2d4e-9368-4791-8cbd-e0f22d61e444 on art. 26bis §§ 1bis and 2bis).","Passage p-3ba6f49fd6a07bba27b9ac7d is outside the assigned passages and cited as context. The interaction with the 2005 agreement's 9-hour-day rules (Art. 7 RD 213) was not analysed.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e7"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 26."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-737b051b-8de5-4804-84c8-c66cc06bf473

- inputSha256: `f3a5b7e8485ef6e10315bcb0be2a13e9540c80c77359074e3cb29152d079e012`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-d7d4bc7190bf0c91070f635d (context), pc124-cao-2023-06-26-training-employment/p-0f3eed337f04bd3aa4ff9d02 (cited), pc124-cao-2023-06-26-training-employment/p-89fee623eeb0e1e808d5d714 (cited), pc124-cao-2023-06-26-training-employment/p-283e85980cab99394e63c678 (context), pc124-cao-2023-06-26-risk-groups/p-5548ed66abf404f0b8428dbc (context), pc124-cao-2023-06-26-risk-groups/p-43ad716e96479a11d93bdd36 (cited), pc124-cao-2023-06-26-risk-groups/p-b4bf6ce8ecb5e36c7e7c84d8 (cited), pc124-cao-2023-06-26-risk-groups/p-5bb3fc7e19ea5a678ab2894b (cited), pc124-cao-2023-06-26-risk-groups/p-86f75e7dcc79f7413bc9d9f0 (context), pc124-cao-2025-09-25-risk-groups-extension/p-76b22febeb043c218a2e1546 (context), pc124-cao-2025-09-25-risk-groups-extension/p-24b23a8c81657e7e781024c6 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-6fb6f9b06cf3b552c9993be8 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b36aa9abe8b2f8d01317d50b (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0c8e2ed747542323c4706280 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-3af220cdf5396c6fc0236d2c (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-8068c2dc14a2949aa9da50f5 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0fc40ce24092c291da26dd52 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-25ced9cd9132df652cf7c6dd (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-5a94dd69d9d4f1ec3f394453 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-737b051b-8de5-4804-84c8-c66cc06bf473","kind":"reference","title":"PC 124 training CAO 2023 art. 14: complementary premium after one year in a construction growth-path job, governed by the risk-groups CAO of 26 June 2023","actor":{"text":"Young person who received a premium under art. 13 and has worked one year under the BIB scheme.","evidenceIds":["e1","e2","e16","e17"]},"action":{"text":"Is also granted a complementary premium, whose terms are set by chapter 5 of the PC 124 CAO of 26 June 2023 on sustainable integration, reintegration and training of risk groups. In that chapter, art. 28 has Constructiv grant a premium of EUR 700 after one year of employment in the BIB scheme.","evidenceIds":["e2","e3","e4","e5","e6","e7"]},"conditions":[{"text":"Under art. 28 of the risk-groups CAO the premium goes to the young person who followed and successfully completed an alternating training organised by the communities and regions and recognised by Constructiv's management committee, and who was then hired by a PC 124 undertaking under a construction growth-path contract (BIB).","evidenceIds":["e7","e8","e9","e10","e11","e18","e19"]}],"timing":[{"text":"After one year of employment in the BIB scheme.","evidenceIds":["e1","e5"]},{"text":"The risk-groups CAO, as last extended by the agreement of 25 September 2025, runs from 1 January 2023 and expires on 31 December 2026.","evidenceIds":["e14","e15"]},{"text":"General binding force: the agreement (181689/CO/124) was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2023, more than a year before 27 August 2024, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 27 August 2023. The agreements that extend the fixed-term parts after 31 December 2024 have their own binding decrees (see limitations).","evidenceIds":["e20","e21","e22","e23","e24","e25","e26","e27"]}],"quantities":[{"text":"EUR 700 (risk-groups CAO art. 28), paid within the limits of Constructiv's available means (art. 29).","evidenceIds":["e7","e12","e13"]}],"limitations":["Research package rq-38c75107f0dfff927c644994a98723b3 (batch P1-039).","Source is the deposited PC 124 collective agreement of 26 June 2023 on training and employment schemes (181689/CO/124) with the registry's erratum; a collective agreement, not legislation. It was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), archived as pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 (see timing). Art. 82 § 1: fixed term 1 January 2023-31 December 2024, extended to 31 December 2026 by the agreements of 3 July 2025, 11 December 2025 and 5 February 2026 (made binding by royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026 respectively, all archived; the agreement of 5 February 2026 also inserts art. 42/1 on monitoring of winter training); art. 1 and Title III chapter 1 (arts. 17-18) are indefinite (art. 82 § 2). What applies from 1 January 2027 is unknown. Financial interventions depend on the separate financing CAO and Constructiv's budget.","The referenced risk-groups CAO of 26 June 2023 (181718/CO/124) is now archived (source pc124-cao-2023-06-26-risk-groups); its chapter 5 (arts. 12-29) is the construction growth-jobs scheme. Art. 28 is the only premium in that chapter for the young person after one year in the scheme, so it is read here as the complementary premium of training CAO art. 14; art. 28 itself does not use the word 'complementary' and is not limited to holders of an art. 13 (3-year training) premium, so this identification is a reading, not a statement of either text. Art. 28 leaves further practical payment terms to Constructiv's management committee, which were not read. Unlike the employer premium of art. 27 (proposition lk-56491fea-1aad-4d88-b659-589244004378), art. 28 contains no contract-date window. Art. 27 limits the EUR 1,000 employer premium to contracts concluded between 1 January 2023 and 31 December 2024; Constructiv's page (source constructiv-bib-growth-jobs-page, checked 8 December 2026) still offers it without a date limit, and no published source establishes that it is paid for contracts concluded in 2025 or 2026, so confirm with Constructiv; Constructiv's annual report 2025 (read in full, 43 pages; growth-job page archived as source constructiv-annual-report-2025-growth-jobs; a report, not law) counts 1,424 growth jobs started in 2025 and mentions financial support, 'bv. premies', in general terms, but nowhere gives a premium amount, a number of premiums paid or contract dates, so it does not show that the art. 27 premium was paid for a contract concluded in 2025. The report's 'premies' can equally cover this EUR 700, which it does not name either. The risk-groups CAO is a sectoral collective agreement, not legislation; it was made generally binding by royal decree of 25 January 2024 (Belgian Official Gazette 13 February 2024, source pc124-risk-groups-cao-binding-2024-01-25) and its extension 195667/CO/124 by royal decree of 23 January 2026 (Gazette 16 February 2026, source pc124-risk-groups-extension-cao-2025-09-25-binding-2026-01-23), both now archived with the agreement annexed. The decrees name no start date of their own, so art. 32 of the Act of 5 December 1968 on collective labour agreements (source collective-agreements-act-1968; proposition lk-3c96b801-afdb-44a2-b792-8c48a0704b56): a decree declaring an agreement generally binding takes effect from the date on which the agreement enters into force, but can never reach back more than one year before the decree's publication. On that rule 181718/CO/124 (in force 1 January 2023, Gazette 13 February 2024) is generally binding from 13 February 2023, not from 1 January 2023, and its extension 195667/CO/124 (in force 1 January 2026, Gazette 16 February 2026) from 1 January 2026. The extension in between, 194542/CO/124 (in force 1 January 2025; royal decree of 11 January 2026, Gazette 23 January 2026, source pc124-extension-cao-2025-07-03-binding-2026-01-11), is on the same rule generally binding from 23 January 2025, not from 1 January 2025. The cap is counted here as publication date minus one year; no archived authority confirms the day count (13 or 14 February 2023; 23 or 24 January 2025). Before or without a decree, the organisations that concluded the agreement and their member employers are bound from the agreement's own entry into force (art. 19 of the Act), and other employers in the committee's remit only by the clauses on individual employment relations, unless a written clause in the individual contract departs from them, from fifteen days after the Gazette notice of deposit (art. 26; the notice dates are not archived).","Validity: art. 34 first paragraph of the risk-groups CAO (originally 1 January 2023-31 December 2024) was replaced by the agreement of 3 July 2025 (194542/CO/124, art. 9: to 31 December 2025) and again by the agreement of 25 September 2025 (195667/CO/124, source pc124-cao-2025-09-25-risk-groups-extension, in force 1 January 2026 to 31 December 2026: to 31 December 2026). Both this premium's basis and the training CAO (art. 82 § 1) therefore run to 31 December 2026 and now line up; what applies from 1 January 2027 is unknown. Under art. 34 second paragraph the risk-groups CAO keeps its effect during the term of contracts concluded under chapter 5 within its validity period. Art. 14 refers only to a premium under art. 13 (3-year training), not art. 12; premiums are paid within Constructiv's budget (art. 15).","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-0f3eed337f04bd3aa4ff9d02","quote":"Artikel 14. Na een jaar tewerkstelling in het kader Article 14. Après un an d'occupation dans le cadre"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-0f3eed337f04bd3aa4ff9d02","quote":"wordt ook een aanvullende premie toegekend aan une prime complémentaire est également accordée"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-89fee623eeb0e1e808d5d714","quote":"aanvullende premie wordt bepaald door de complémentaire est déterminée par les dispositions"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-89fee623eeb0e1e808d5d714","quote":"bepalingen van Hoofdstuk 5 van de cao van 26 juni du Chapitre 5 de la CCT du 26 juin 2023 relative à"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-43ad716e96479a11d93bdd36","quote":"Artikel28. Na een jaar tewerkstelling in de regeling"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-43ad716e96479a11d93bdd36","quote":"van de bouwingroeibaan (BIB), kent Constructiv"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-b4bf6ce8ecb5e36c7e7c84d8","quote":"een premie van € 700 toe aan de jongere die een"},{"id":"e8","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-b4bf6ce8ecb5e36c7e7c84d8","quote":"georganiseerde alternerende opleiding heeft"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-b4bf6ce8ecb5e36c7e7c84d8","quote":"gevolgd en met succes heeft voltooid, die door het"},{"id":"e10","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-b4bf6ce8ecb5e36c7e7c84d8","quote":"bedoelde Beheerscomité is erkend en die daarna"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-b4bf6ce8ecb5e36c7e7c84d8","quote":"kader van een bouwingroeibaanovereenkomst"},{"id":"e12","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-5bb3fc7e19ea5a678ab2894b","quote":"Artikel 29. De door artikelen 27 en 28 bepaalde"},{"id":"e13","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-5bb3fc7e19ea5a678ab2894b","quote":"beschikbare middelen van Constructiv uitbetaald."},{"id":"e14","sourceId":"pc124-cao-2025-09-25-risk-groups-extension","passageId":"p-24b23a8c81657e7e781024c6","quote":"werking op 1 januari 2023 en verstrijkt op 31"},{"id":"e15","sourceId":"pc124-cao-2025-09-25-risk-groups-extension","passageId":"p-24b23a8c81657e7e781024c6","quote":"december 2026.\""},{"id":"e16","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-0f3eed337f04bd3aa4ff9d02","quote":"de jongere die een premie genoot overeenkomstig"},{"id":"e17","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-89fee623eeb0e1e808d5d714","quote":"artikel 13 van deze overeenkomst. Deze"},{"id":"e18","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-b4bf6ce8ecb5e36c7e7c84d8","quote":"door de gemeenschappen en gewesten"},{"id":"e19","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-b4bf6ce8ecb5e36c7e7c84d8","quote":"werd aangeworven door een onderneming"},{"id":"e20","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"98576 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE"},{"id":"e21","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"12 AUGUSTUS 2024. — Koninklijk besluit waarbij algemeen verbin- 12 AOUT 2024. — Arrêté royal rendant obligatoire la convention"},{"id":"e22","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-0c8e2ed747542323c4706280","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission"},{"id":"e23","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-3af220cdf5396c6fc0236d2c","quote":"geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)"},{"id":"e24","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-25ced9cd9132df652cf7c6dd","quote":"overeenkomst gesloten voor bepaalde duur. Zij treedt in werking op durée déterminée. Elle entre en vigueur le 1er janvier 2023 et prend fin\n1 januari 2023 en verstrijkt op 31 december 2024. le 31 décembre 2024."},{"id":"e25","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e26","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}]}
```

## lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0

- inputSha256: `a4006a1913c277291c41d621951c8be46f94e7e302ff8773088ccbd68d19b6fb`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-working-time-organisation/p-c5a96c0153c34f6189fde5f2 (context), pc124-cao-2023-06-26-working-time-organisation/p-85244ef82725765788e7f837 (cited), pc124-cao-2023-06-26-working-time-organisation/p-05855a55006c11c994b3134c (cited), pc124-cao-2023-06-26-working-time-organisation/p-149e2b740d8f833b8d880bba (context), pc124-cao-2005-12-22-working-time/p-1cb175964a2c8a4ba378d5e7 (context), pc124-cao-2005-12-22-working-time/p-6a4a6acde2616fc0174c6872 (cited), pc124-cao-2005-12-22-working-time/p-13b09560f1ab1d8787bbded3 (context), pc124-cao-2023-06-26-working-time-organisation/p-e7ddbc5d0e4d0221750d8750 (context), pc124-cao-2023-06-26-working-time-organisation/p-d7e5b08b518595318aebcd1b (cited), pc124-cao-2009-10-08-working-time-amendment/p-cbb77b635638f7e296100605 (context), pc124-cao-2009-10-08-working-time-amendment/p-185983b95ce1a685f9468f56 (cited), pc124-cao-2009-10-08-working-time-amendment/p-dcbce402e73e173f235012f8 (cited), pc124-cao-2009-10-08-working-time-amendment/p-7c3d1b2fc7316ae46e927bf6 (cited), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-2508c7e43975513fcf6270e4 (context), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-9afaa515fc4c689bd0e3cc7a (cited), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-4ff111a395ef8108b12423c4 (cited), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-170e5d5eb1ec0ea4b82c41d5 (cited), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-1c41607ea0aa0faa98ff19c6 (context), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-70c34d53e1085a923e1f6011 (context), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-bc696f8ead638c1101099069 (cited), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-224633bbed8d3ab9f5692e2f (context), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-5564e5bcf0aaf1a7edf03b8c (context), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-19d76d8d6c7e89ed79ec3554 (cited), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-2041d9f2eef38fbfa6259bbb (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0","kind":"exception","title":"PC 124 Saturday delivery of building materials by specific authorisation, with at least the category II wage (art. 54 CAO 22 December 2005, supplemented 2023)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-85244ef82725765788e7f837","quote":"ArtikelS. Artikel 54 van de cao van 22 december"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"\"Via een specifieke machtiging kan ook"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"afgeweken worden van de verplichte rust op"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"zaterdag voor levering van bouwmaterialen"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"(levering stortklaar beton uitgezonderd). De"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"specifieke machtiging wordt verleend via dezelfde"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"procedure en onder dezelfde voorwaarden als"},{"id":"e8","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"voor de arbeiders die op zaterdag ten dienste"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"die effectief op zaterdag leveren, moeten"},{"id":"e10","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-05855a55006c11c994b3134c","quote":"minimaal het loon van categorie II ontvangen.\""},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6a4a6acde2616fc0174c6872","quote":"In akkoord met de arbeider en mits"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6a4a6acde2616fc0174c6872","quote":"machtiging van het Paritair Comité voor het"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6a4a6acde2616fc0174c6872","quote":"heeft recht op een inhaalrust waarvan de duur"},{"id":"e14","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-d7e5b08b518595318aebcd1b","quote":"Artikel 8. Deze CAO is gesloten voor een"},{"id":"e15","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-d7e5b08b518595318aebcd1b","quote":"onbepaalde duur. Ze treedt in werking op 1 juli"},{"id":"e16","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-185983b95ce1a685f9468f56","quote":"Artikel 3. Artikel 54 van de voormelde CAO van 22 Article 3. L'article 54 de la CCT du 22 décembre\ndecember 2005 wordt door volgende bepaling 2005 précitée est remplacé par la disposition\nvervangen: suivante:\n\"Artikel 54. In akkoord met de arbeider en mits \"Article 54. Avec l'accord de l'ouvrier et moyennant\nmachtiging van het Paritair Comité voor het l'autorisation de la Commission paritaire de la\nBouwbedrijf, mag er afgeweken worden van de Construction, il peut être dérogé au repos obligatoire\nverplichte rust op zaterdag voor de arbeider die die du samedi pour l'ouvrier au service de la clientèle ce\ndag ten dienste staat van het cliënteel in de jour dans les entreprises de négoce de matériaux de\nondernemingen voor de handel in bouwmaterialen. construction.\nDe aanvraag tôt machtiging moet worden ingediend La demande d'autorisation doit être introduite auprès\nbij de voorzitter van het Paritair Comité voor het du président de la Commission paritaire de la\nBouwbedrijf door toedoen van een werkgeversorga- construction à l'intervention d'une organisation\nnisatie die deze collectieve arbeidsovereenkomst patronale signataire de cette convention collective\nheeft ondertekend of door de betrokken onderne- de travail ou directement par l'entreprise intéressée,\nming rechtstreeks bij middel van een bijzonder à l'aide d'un formulaire spécial.\nformulier.\nDe werkman die op zaterdag wordt tewerkgesteld L'ouvrier occupé le samedi a droit à un repos\nheeft recht op een inhaairust waarvan de duur gelijk compensatoire d'une durée équivalente aux heures\nis aan de op zaterdag gepresteerde uren. De prestées le samedi. Ce repos compensatoire d'une\ninhaairust van gelijke duur wordt toegekend hetzij op durée équivalente est octroyé soit un jour fixe dans"},{"id":"e17","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-dcbce402e73e173f235012f8","quote":"een vaste dag in de loop van de volgende week, le courant de la semaine suivante soit, par tranches\nhetzij, per schijf van 8 uur, in voile dagen op een de 8 heures, sous forme de journées complètes un\nmaandag.\" lundi.\""},{"id":"e18","sourceId":"pc124-cao-2009-10-08-working-time-amendment","passageId":"p-7c3d1b2fc7316ae46e927bf6","quote":"Artikel 4. Deze overeenkomst treedt in werking op Article 4. Cette convention entre en vigueur le 1 e r\n1 oktober 2009. Zij heeft dezelfde geldigheidsduur octobre 2009. Elle a une durée identique et des"},{"id":"e19","sourceId":"pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25","passageId":"p-9afaa515fc4c689bd0e3cc7a","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023"},{"id":"e20","sourceId":"pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25","passageId":"p-170e5d5eb1ec0ea4b82c41d5","quote":"Inhoudstafel van 23 januari 2024"},{"id":"e21","sourceId":"pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25","passageId":"p-4ff111a395ef8108b12423c4","quote":"(Overeenkomst geregistreerd op 21 augustus 2023 onder het nummer 181723/CO/124)"},{"id":"e22","sourceId":"pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25","passageId":"p-bc696f8ead638c1101099069","quote":"\"Via een specifieke machtiging kan ook afgeweken worden van de verplichte rust op zaterdag voor levering van bouwmaterialen (levering stortklaar beton uitgezonderd)."},{"id":"e23","sourceId":"pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25","passageId":"p-19d76d8d6c7e89ed79ec3554","quote":"Ze treedt in werking op 1 juli 2023."},{"id":"e24","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e25","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"PC 124 undertaking that delivers building materials on Saturday, and its workers serving customers on Saturday.","evidenceIds":["e4","e9"]},"action":{"text":"May derogate from the compulsory Saturday rest for delivery of building materials if it obtains a specific authorisation; workers serving customers on Saturday in undertakings that actually deliver must receive at least the category II wage.","evidenceIds":["e1","e2","e3","e4","e9","e10"]},"conditions":[{"text":"The specific authorisation is granted by the same procedure and on the same conditions as for workers serving customers on Saturday (art. 54, second and third paragraphs).","evidenceIds":["e6","e7","e8"]},{"text":"Context (art. 54 as replaced by art. 3 of the agreement of 8 October 2009, 96322/CO/124, in force 1 October 2009, the wording to which the 2023 paragraph refers): with the worker's agreement and authorisation of Joint Committee 124, the compulsory Saturday rest may be derogated from for a worker serving customers that day in undertakings trading in building materials; the request goes to the chair of the Joint Committee through a signatory employers' organisation or directly by the undertaking, on a special form; the worker has a right to compensatory rest equal to the Saturday hours, granted either on a fixed day in the following week or, per block of 8 hours, as full days on a Monday. The original 2005 wording (e11 to e13), which the 2009 text replaced, is kept as history and knew only the fixed day in the following week.","evidenceIds":["e16","e17","e18","e11","e12","e13"]}],"exceptions":[{"text":"Delivery of ready-mixed concrete is excluded from this derogation.","evidenceIds":["e5"]}],"timing":[{"text":"Amending CAO concluded for an indefinite period, in force from 1 July 2023.","evidenceIds":["e14","e15"]},{"text":"General binding force: the amending agreement (181723/CO/124) was made generally binding by the royal decree of 25 December 2023 (Belgian Official Gazette of 23 January 2024), which reproduces it, including the new paragraph of art. 54, as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 July 2023, less than a year before 23 January 2024, so it is generally binding from 1 July 2023.","evidenceIds":["e19","e20","e21","e22","e23","e24","e25"]}],"quantities":[{"text":"Minimum wage level: category II.","evidenceIds":["e10"]}],"limitations":["Research package rq-e445a9cac33070f2020ea38e635f6253 (p-85244ef82725765788e7f837, p-05855a55006c11c994b3134c). Context from the 2005 CAO, art. 54 (p-6a4a6acde2616fc0174c6872).","Whether the category II minimum applies only to workers serving customers or to all Saturday delivery workers is ambiguous in the wording read; it is stated as written.","The amending CAO states that art. 54 had been replaced by the CAO of 8 October 2009 (96322/CO/124), now archived as source pc124-cao-2009-10-08-working-time-amendment (current wording: proposition lk-beeeaf8e-832c-4e0d-afe2-508c519f9396). The second and third paragraphs to which the new paragraph refers are those of the 2009 version: the second paragraph is the request procedure (request to the chair of the Joint Committee, through a signatory employers' organisation or directly by the undertaking, on a special form) and the third is the compensatory rest (equal in duration to the Saturday hours, granted either on a fixed day in the following week or, per block of 8 hours, as full days on a Monday). The context quoted here from the original 2005 wording (worker agreement, Joint Committee authorisation, undertakings trading in building materials, compensatory rest) matches the 2009 text in substance, except that the 2005 text knew only the fixed day in the following week and not the Monday option. The worker's agreement and the Joint Committee authorisation stand in the first paragraph, to which the 2023 paragraph does not expressly refer.","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The amending agreement of 26 June 2023 (181723/CO/124) was made generally binding by the royal decree of 25 December 2023 (Belgian Official Gazette of 23 January 2024, archived as pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25), whose art. 5 of the annex gives the new paragraph of art. 54 (see timing). The amending agreement of 8 October 2009 (96322/CO/124), whose art. 54 the 2023 paragraph supplements, was made generally binding by the royal decree of 13 June 2010 (Gazette of 20 August 2010, archived as pc124-working-time-cao-binding-2010-06-13).","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","LR5 improvement 2026-12-11: the context condition now cites art. 54 as replaced by the 2009 agreement (archived text) instead of the superseded 2005 wording, which stays as history evidence.","LR5 improvement 2026-12-11: stale limitation removed (the authorisation procedure is cited from art. 54 as replaced in 2009, e16 and e17, not from the 2005 text).","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-9747ec07-467f-4889-8ef5-66d5a5dcd787

- inputSha256: `42d4839247928a1238cd38bb95685efc3825db0b105a9fdf6e36eee156f231b1`
- dependencyDigests: `{}`
- passages: pc124-cao-2019-09-30-travel/p-3ee22c1f441bc55334569a5b (context), pc124-cao-2019-09-30-travel/p-222b8229f807b0af64a20df2 (cited), pc124-cao-2019-09-30-travel/p-fc1636ff40310e1a9f2150de (cited), pc124-cao-2019-09-30-travel/p-4819a2ab68bd4209906f1bc3 (context), pc124-cao-2019-09-30-travel/p-4a910bceff0f4254eb4fbd28 (context), pc124-cao-2019-09-30-travel/p-50b5ec290cac86673e76c17a (cited), pc124-cao-2019-09-30-travel/p-8dbfdef2d688257b87aea9eb (context), pc124-cao-2023-06-26-travel/p-8a6f3caa73d093cb06cb5991 (context), pc124-cao-2023-06-26-travel/p-63d2a114ab4a458129ee08e7 (cited), pc124-cao-2023-06-26-travel/p-e5851a9e49adc33f11df431f (context), pc124-cao-2026-02-05-travel/p-5b1e1b74edfb9dc667719693 (context), pc124-cao-2026-02-05-travel/p-06bbf511c15d67ac256e6d15 (cited), pc124-cao-2026-02-05-travel/p-3de8125b7bcca19d74ec9788 (context), pc124-cao-2026-02-05-travel/p-b408f177a0c7fc3829e14a26 (context), pc124-cao-2026-02-05-travel/p-d8aa833bce7307c9268be136 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-07202676326dc00d245a7580 (context), pc124-travel-cao-2019-binding-2020-09-06/p-85a59317d3973ab6969be3e4 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-64c733c503a868bb4f127292 (context), pc124-travel-cao-2019-binding-2020-09-06/p-8aa3cbef3ac35284d294b7b9 (context), pc124-travel-cao-2019-binding-2020-09-06/p-b89727b6d49ff2e7e3191202 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-b2e31b08ac953248532881dc (cited), pc124-travel-cao-2019-binding-2020-09-06/p-2ea7b7bdf00ece43f5a51340 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-a53255fc3d1bd0c39471a5c5 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-8f1e22026bff8b2811e48e85 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-e039303bf87e4359f6a75525 (context), pc124-travel-cao-2019-binding-2020-09-06/p-49dfe9b21cff230147645817 (context), pc124-travel-cao-2019-binding-2020-09-06/p-f225974f6fee2172acb7043b (cited), pc124-travel-cao-2019-binding-2020-09-06/p-f0ca026f5264d89acb617943 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9747ec07-467f-4889-8ef5-66d5a5dcd787","kind":"financial","title":"PC 124 travel CAO 2019 art. 4: travel-cost reimbursement from the first kilometre under scale A (train) or B (own means other than the train), combined modes calculated separately","actor":{"text":"PC 124 employer reimbursing blue-collar workers' travel costs.","evidenceIds":["e1"]},"action":{"text":"Reimburses travel costs from the first kilometre: scale A gives the weekly amount per train-card distance for train travellers; scale B gives the weekly amount for the actual total daily distance for workers who travel by their own means other than the train.","evidenceIds":["e2","e3","e4","e5","e17"]},"conditions":[{"text":"When several means of transport are used, the contribution is calculated separately for the train part (scale A) and the other part (scale B) and added up.","evidenceIds":["e7","e8"]}],"exceptions":[{"text":"A worker travelling by bicycle receives a bicycle allowance instead of the travel-cost reimbursement of art. 4 and the mobility allowance (art. 6, in the 2019 wording and as replaced from 1 September 2023 and 1 October 2026, which keep this substitution).","evidenceIds":["e9","e10","e11","e12","e16"]},{"text":"Where the employer provides a vehicle for the journeys, the travel costs are reimbursed only for any journey between the home and the pick-up point agreed at company level; for the journey in that vehicle no travel costs are reimbursed, but the mobility allowance of art. 5 is due over the whole route (art. 2 § 2).","evidenceIds":["e18","e19"]}],"timing":[{"text":"Scales A and B are adapted at each change in railway tariffs; each new scale is deposited at the FPS Employment registry after agreement of the signatory parties.","evidenceIds":["e6"]},{"text":"General binding force: the agreement (156421/CO/124) was made generally binding by the royal decree of 6 September 2020 (Belgian Official Gazette of 7 October 2020), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 December 2019, less than a year before 7 October 2020, so this rule is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 December 2019.","evidenceIds":["e20","e21","e22","e23","e24","e25","e26","e27"]}],"limitations":["Research package rq-7323e0d163ed8f43588d8c8de1993d79 (batch P1-039).","Source is the deposited PC 124 collective agreement of 30 September 2019 on travel costs (156421/CO/124), not legislation. It was made generally binding by the royal decree of 6 September 2020 (Belgian Official Gazette of 7 October 2020), archived as pc124-travel-cao-2019-binding-2020-09-06 (see timing). Art. 12: in force 1 December 2019, indefinite, replaces the CAO of 12 June 2014 (123377/CO/124); arts. 1 and 10 apply from 1 January 2019. Amended by the PC 124 agreements of 26 June 2023 (181686/CO/124, in force 1 September 2023; royal decree of 1 September 2024, Gazette of 7 January 2025, archived as pc124-travel-cao-binding-2024-09-01, so generally binding from 7 January 2024) and 5 February 2026 (198496/CO/124, in force 1 January 2026, art. 4 from 1 October 2026; no royal decree making it generally binding is archived); check for later amendments and indexation.","The scale amounts are in separately deposited scale documents (archived scale sources pc124-barema-a-2026-02-01 and pc124-barema-b-2026-02-01 were not read for this proposition).","LR5 improvement 2026-12-11: added the bicycle allowance (art. 6) as an exception to the art. 4 reimbursement.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-222b8229f807b0af64a20df2","quote":"Artikel 4. De terugbetaling van de reiskosten Article 4. Le remboursement des frais de"},{"id":"e2","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-222b8229f807b0af64a20df2","quote":"gebeurt vanaf de eerste km. déplacement est effectif dès le premier kilomètre."},{"id":"e3","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-222b8229f807b0af64a20df2","quote":"de reiskosten opgenomen in barema A. Dit barema déplacement est repris dans le barème A. Ce"},{"id":"e4","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-222b8229f807b0af64a20df2","quote":"opgenomen in barema B. Dit barema bepaalt het repris dans le barème B. Ce barème détermine le"},{"id":"e5","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-222b8229f807b0af64a20df2","quote":"totale afstand die per dag wordt afgelegd. réellement parcourue par jour."},{"id":"e6","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-fc1636ff40310e1a9f2150de","quote":"dat, na akkoord van de ondertekenende partijen des parties signataires de cette CCT, est déposé"},{"id":"e7","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-fc1636ff40310e1a9f2150de","quote":"Ingeval de arbeider voor zijn verplaatsing gebruik Dans le cas où l'ouvrier utilise plusieurs moyens de"},{"id":"e8","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-fc1636ff40310e1a9f2150de","quote":"(barema A) en voor het traject dat hij met andere pour lequel il utilise autres moyens de transport"},{"id":"e9","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-50b5ec290cac86673e76c17a","quote":"Artikel 6. De arbeider die zich met de fiets Article 6. Le travailleur qui se déplace à vélo reçoit"},{"id":"e10","sourceId":"pc124-cao-2019-09-30-travel","passageId":"p-50b5ec290cac86673e76c17a","quote":"mobiliteitsvergoeding bedoeld in de artikelen 4 en de l'indemnité de mobilité visés aux articles 4 et 5"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-travel","passageId":"p-63d2a114ab4a458129ee08e7","quote":"verplaatst, ontvangt een fietsvergoeding in plaats une indemnité de déplacement à bicyclette au lieu"},{"id":"e12","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-06bbf511c15d67ac256e6d15","quote":"plaats van de terugbetaling van de reiskosten en bicyclette au lieu d'un remboursement des frais"},{"id":"e16","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-d8aa833bce7307c9268be136","quote":"werking op 1 oktober 2026."},{"id":"e17","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-85a59317d3973ab6969be3e4","quote":"Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen, is het bedrag van de terugbetaling van de reiskosten opgenomen in barema B."},{"id":"e18","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-b89727b6d49ff2e7e3191202","quote":"Deze tussenkomst omvat een terugbetaling van de reiskosten berekend op basis van de tarieven van het spoorwegvervoer wanneer de arbeider zich op eigen kracht verplaatst."},{"id":"e19","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-b89727b6d49ff2e7e3191202","quote":"Wanneer de werkgever voor de verplaatsingen een voertuig ter beschikking stelt, genieten de arbeiders van een terugbetaling van de reiskosten zoals hierna bepaald voor de eventuele verplaatsing tussen hun woonplaats en de opstapplaats en van de mobiliteitsvergoeding over het ganse traject."},{"id":"e20","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-b2e31b08ac953248532881dc","quote":"Inhoudstafel van 7 oktober 2020"},{"id":"e21","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-2ea7b7bdf00ece43f5a51340","quote":"6 SEPTEMBER 2020. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 30 september 2019"},{"id":"e22","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-a53255fc3d1bd0c39471a5c5","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 30 september 2019, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de tegemoetkoming in de reiskosten."},{"id":"e23","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-8f1e22026bff8b2811e48e85","quote":"(Overeenkomst geregistreerd op 16 januari 2020 onder het nummer 156421/CO/124)"},{"id":"e24","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-f225974f6fee2172acb7043b","quote":"Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019 en wordt gesloten voor onbepaalde duur"},{"id":"e25","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e26","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-12-01","evidenceIds":["e24"],"note":"Art. 12 § 1 of the agreement of 30 September 2019: the reimbursement rule of Art. 4 has applied since 1 December 2019. The bicycle allowance has replaced the reimbursement since that date too; the wordings of Art. 6 that apply from 1 September 2023 and 1 October 2026 keep this substitution."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-97bd6450-8ae7-420f-bd35-e9bff2754e74

- inputSha256: `e2a65f9993a4da2e6b11931f13fb3bd7633d538cecba64e5976971b79f4063ff`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-worker-categories/p-4450e199c96195c8fbfb7918 (context), pc124-cao-2014-06-12-worker-categories/p-217e707b42c30b48cca0c5cc (cited), pc124-cao-2014-06-12-worker-categories/p-1b64a89200ca7adeb71294a9 (context), pc124-cao-2014-06-12-worker-categories/p-29428bb129ef0b7681e39688 (cited), pc124-cao-2014-06-12-worker-categories/p-d88f10bd1a5b74549c3e4950 (context), pc124-cao-2014-06-12-worker-categories/p-7207cce3b408a1f752c3ca3c (cited), pc124-cao-2014-06-12-worker-categories/p-329bf2281c057d8c08e6b249 (cited), pc124-cao-2014-06-12-worker-categories/p-2141938c9f7229aa9628aa59 (context), pc124-cao-2014-06-12-worker-categories/p-f7c24ccf32523a0794b6c081 (context), pc124-cao-2014-06-12-worker-categories/p-0b3f3f55c4cf977d0fece055 (cited), pc124-cao-2014-06-12-worker-categories/p-eb71579dab24306c596eab3f (context), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2014-06-12-worker-categories/p-3acc66e2a51a845db13ece8e (context), pc124-cao-2014-06-12-worker-categories/p-816e27f930a336af4d77439a (cited), pc124-worker-categories-cao-binding-2015-04-10/p-b256d3d1dc83811d2733949d (context), pc124-worker-categories-cao-binding-2015-04-10/p-e66567acab60cdc8a8565a3b (cited), pc124-worker-categories-cao-binding-2015-04-10/p-ae9af0b546140dc8994fe9d5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-97bd6450-8ae7-420f-bd35-e9bff2754e74","kind":"amendment","title":"PC 124 worker-categories CAO of 12 June 2014 replaced chapters 3, 4 and 9 of the 2011 agreement from 1 July 2014, restating category II A, IV and foreman rules","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-217e707b42c30b48cca0c5cc","quote":"Artikel 15. Deze CAO treedt in werking op 1 juli 2014 Article 15 La présente CCT entre en vigueur le"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-217e707b42c30b48cca0c5cc","quote":"en vervangt de hoofdstukken 3, 4 en 9 van de CAO l er juillet 2014 et remplace les chapitres 3, 4 et 9 de"},{"id":"e3","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-29428bb129ef0b7681e39688","quote":"ais arbeiders van de categorie II A. comme des ouvriers de la catégorie II A."},{"id":"e4","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-29428bb129ef0b7681e39688","quote":"De chauffeurs van bedrijfsvoertuigen met een laad- Les chauffeurs de véhicules automobiles utilitaires de"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-329bf2281c057d8c08e6b249","quote":"vermogen ontwikkelen van minstens 50 PK, het loon veloppent une puissance de 50 CV au moins, ont à"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-329bf2281c057d8c08e6b249","quote":"minstens twee jaar praktijk hebben (de praktijk- ont une expérience pratique de deux années au"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-0b3f3f55c4cf977d0fece055","quote":"op een uurloon dat ten minste 20% hoger ligt dan het horaire dépassant d'au moins 20% le salaire de l'ou-"},{"id":"e8","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e9","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e10","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e11","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e12","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e15","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-816e27f930a336af4d77439a","quote":"De bestuurders van motorvoertuigen met een nuttig"},{"id":"e16","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-816e27f930a336af4d77439a","quote":"draagvermogen van 18 ton en meer worden gelijk-"},{"id":"e17","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-7207cce3b408a1f752c3ca3c","quote":"stuurders van de andere vrachtwagens worden even-"},{"id":"e18","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-7207cce3b408a1f752c3ca3c","quote":"als zij ten minste 3 jaren ervaring hebben."},{"id":"e19","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e66567acab60cdc8a8565a3b","quote":"De bestuurders van de andere vrachtwagens worden"},{"id":"e20","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e66567acab60cdc8a8565a3b","quote":"minste 3 jaar ervaring hebben."}],"actor":{"text":"Chapters 3, 4 and 9 of the PC 124 CAO of 13 October 2011 on working conditions (worker categories, classification and foremen).","evidenceIds":["e2"]},"action":{"text":"Were replaced from 1 July 2014 by the CAO of 12 June 2014 on worker categories, which restates among others that drivers of commercial vehicles under 18 tonnes payload are category II A (subject to the 3-year experience rule for lorry drivers in art. 8, see exceptions), that operators of listed machines of at least 50 hp with at least two years' practice receive the category IV wage, and that a qualified foreman is entitled to at least 20% above the category IV wage.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"exceptions":[{"text":"The category II A rule for drivers under 18 tonnes (art. 7, third paragraph) is limited by art. 8 (category III), last paragraph, of the same agreement, repeated in the generally binding annex of the royal decree of 10 April 2015: drivers of motor vehicles of 18 tonnes or more payload are assimilated to category III, and drivers of the other lorries ('andere vrachtwagens', that is lorries under 18 tonnes payload) are also assimilated to category III when they have at least 3 years' experience. A lorry driver under 18 tonnes is therefore category II A only until reaching 3 years' experience. The same rule is recorded in lk-ef249b10-115b-424c-9502-a48d47669865 and, for the 2011 wording, in lk-e6c17041-c675-454d-a202-c4d5122f36b8. Whether every commercial vehicle ('bedrijfsvoertuig') under 18 tonnes, such as a van, is a lorry ('vrachtwagen') in this sense is not settled by the text.","evidenceIds":["e15","e16","e17","e18","e19","e20"]}],"timing":[{"text":"From 1 July 2014.","evidenceIds":["e1","e2"]},{"text":"Agreement 123570/CO/124 of 12 June 2014 was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015), which reproduces the agreement as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2014, less than a year before 29 April 2015, so it binds all PC 124 employers and workers from 1 July 2014.","evidenceIds":["e8","e9","e10","e11","e12","e13","e14"]}],"quantities":[{"text":"18 tonnes; 50 hp; two years' practice; at least +20%; 3 years' experience (lorry drivers under 18 tonnes assimilated to category III).","evidenceIds":["e4","e5","e6","e7","e18","e20"]}],"limitations":["Research package rq-38520710fc24fdff4a0e9ef4b9fa5cf3. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 June 2014 on worker categories (123570/CO/124), in force 1 July 2014 for an indefinite period, replacing chapters 3, 4 and 9 of the CAO of 13 October 2011. The archived amendment of 30 September 2019 only adds a category I A case (Art. 5). The royal decree of 10 April 2015 making the 2014 worker-categories agreement generally binding is archived since 9 December 2026 (pc124-worker-categories-cao-binding-2015-04-10); later replacement was not verified.","The restated rules match existing propositions lk-e6c17041-c675-454d-a202-c4d5122f36b8, lk-d8834d9f-1065-4251-bc28-88b037e5f2a0 and lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0 (2011 decree text), which should be read with this replacement; they are not duplicated. The one-year reduced practice period for trained operators is in the source but not analysed. Passage p-217e707b42c30b48cca0c5cc is outside the assigned passages and cited as context.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","Update 2026-12-09: the royal decree of 10 April 2015 is now archived as pc124-worker-categories-cao-binding-2015-04-10 (Gazette of 29 April 2015, pages 23728 to 23733, Dutch and French in two columns) and was read. It settles the open point on binding force: the first limitation was corrected and a timing entry with quotes from the decree and from art. 32 of the Act of 5 December 1968 was added. The start of general binding force (1 July 2014) follows from applying art. 32 to the dates in the decree and the agreement. The claims were not re-compared word for word with the Gazette annex; the articles cited here appear in it under the same numbers. The binding decrees for the amendments of 9 January 2020 (157427: royal decree of 22 June 2020, Gazette of 3 August 2020, pc124-worker-categories-amendment-cao-binding-2020-06-22) and of 20 January 2022 (172483: royal decree of 14 October 2022, Gazette of 22 December 2022, pc124-worker-categories-amendment-cao-binding-2022-10-14) are archived too. The amendment of 30 September 2019 (155214/CO/124, in force 1 September 2019) was made generally binding by the royal decree of 6 March 2020 (Gazette of 13 May 2020), archived as pc124-cao-binding-2020-03-06-worker-categories-155214 (passages p-ba8afcf862e55dadc8dc80f5, p-97e942f67aa2d19acfc56197 and p-0fea81d1ee1ffa7ef86d4108); under art. 32 of the Act of 5 December 1968 it is generally binding from 1 September 2019. Amendments after 2022 were not searched for.","LR5 improvement 2026-12-11: the amendment of 30 September 2019 (155214/CO/124) only adds an indent to art. 5 (category I A, art. 3 of the amendment); like the amendments of 9 January 2020 and 20 January 2022 (art. 5, and art. 6 and new art. 11bis), it leaves arts. 7, 9, 13 and 15 recorded here unchanged. Amendments after 2022 were not searched for.","LR5 improvement 2026-12-11: the restated category II A rule for drivers under 18 tonnes is limited by the counter-rule in art. 8, last paragraph, of the same agreement (drivers of 18 tonnes or more payload, and drivers of other lorries with at least 3 years' experience, are assimilated to category III). An exception quoting the deposited text (p-816e27f930a336af4d77439a, p-7207cce3b408a1f752c3ca3c) and the binding annex of the royal decree of 10 April 2015 (p-e66567acab60cdc8a8565a3b) was added, the action now points to it and the 3-year figure is in the quantities, consistent with the 2011 counterpart lk-e6c17041-c675-454d-a202-c4d5122f36b8. The amendments of 2019, 2020 and 2022 leave art. 8 unchanged.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-98628534-b3b9-40be-a772-20a71cb5b72d

- inputSha256: `824db58b204cce55aa761cf98c98e86d880d11c3af8488e823d13be1054a6740`
- dependencyDigests: `{}`
- passages: pc124-cao-2026-07-02-rest-days/p-dbaf41ad8bc31479443fefae (cited), pc124-cao-2026-07-02-rest-days/p-a94bf975356e4547e441caec (cited), pc124-cao-2026-07-02-rest-days/p-4b8091147951353753ffdd62 (cited), pc124-cao-2026-07-02-rest-days/p-4ac674d93e127c7d50961746 (context), pc124-cao-2026-07-02-rest-days/p-ee08ed2f68b95b4bcaf935f1 (cited), pc124-cao-2026-07-02-rest-days/p-3083ccfa31ebbd64494e812b (context), pc124-cao-2026-07-02-rest-days/p-8e796c9308e33012be9f24c4 (context), pc124-cao-2026-07-02-rest-days/p-df0c2846f757a89324db3862 (cited), pc124-cao-2026-07-02-rest-days/p-484d43d3114f13e8a1ad6189 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-98628534-b3b9-40be-a772-20a71cb5b72d","kind":"deadline","title":"PC 124 rest days 2027-2028 (CAO 2 July 2026 art. 8, corrected 24 November 2026): compensatory rest within 7 months (intense activity) or 6 weeks (customer service at building-materials traders, transport excluded, and Sunday-work cases); untaken days stated on the C4 at termination","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-a94bf975356e4547e441caec","quote":"Artikel 8. De arbeiders die gedurende de Article 8. Les ouvriers occupés au travail"},{"id":"e2","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-a94bf975356e4547e441caec","quote":"tewerkgesteld, hebben recht op inhaalrust. Deze et 6 ont droit au repos compensatoire. Ces jours"},{"id":"e3","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-a94bf975356e4547e441caec","quote":"1° Binnen 7 maanden die volgen op de dag 1° Dans les 7 mois qui suivent le jour au cours"},{"id":"e4","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-a94bf975356e4547e441caec","quote":"artikel9,tweede lid, 1°; application de l'article @, alinéa 2, 1°;"},{"id":"e5","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-a94bf975356e4547e441caec","quote":"2° Binnen 6 weken die volgen op de dag waarop 2° Dans les 6 semaines qui suivent le jour au"},{"id":"e6","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4b8091147951353753ffdd62","quote":"artikel 3,tweede lid, 2° en 3°. application de l'article 3, alinéa 2,2° et 3°."},{"id":"e7","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4b8091147951353753ffdd62","quote":"Bij beëindiging van de arbeidsovereenkomst, Lorsque le contrat de travail prend fin,"},{"id":"e8","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4b8091147951353753ffdd62","quote":"moet de werkgever het aantal niet-toegekende l'employeur doit mentionner sur le certificat de"},{"id":"e9","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-4b8091147951353753ffdd62","quote":"volledige werkloosheid C4. repos compensatoire qui n'ont pas été octroyés."},{"id":"e10","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-ee08ed2f68b95b4bcaf935f1","quote":"- A l'article 8 points 1° et 2°, la référence à l'ar­ - In artikel 8, punten 1° en 2° moet de verwij­"},{"id":"e11","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-ee08ed2f68b95b4bcaf935f1","quote":"(...)\". door \"artikel 7,(...)\"."},{"id":"e12","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le"},{"id":"e13","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"verstrijkt op 31 december 2028. 31 décembre 2028."},{"id":"e14","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-df0c2846f757a89324db3862","quote":"Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le\nverstrijkt op 31 december 2028."},{"id":"e15","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-dbaf41ad8bc31479443fefae","quote":"2° Wanneer zij belast zijn met de klantendienst 2° Lorsqu'ils sont chargés du service à la"},{"id":"e16","sourceId":"pc124-cao-2026-07-02-rest-days","passageId":"p-dbaf41ad8bc31479443fefae","quote":"bij handelaars in bouwmaterialen, met clientèle des négociants en matériaux de\nuitzondering van het vervoer; construction, à l'exclusion du transport ;"}],"actor":{"text":"PC 124 employer of a blue-collar worker who worked on a collective rest day of art. 3 or 6 under one of the exceptions of art. 7.","evidenceIds":["e1","e2"]},"action":{"text":"Grants the worker compensatory rest days; on termination of the employment contract, states the number of compensatory rest days not granted on the unemployment certificate C4.","evidenceIds":["e2","e7","e8","e9"]},"conditions":[{"text":"By the erratum of 24 November 2026, the references in art. 8, 1° and 2° are to art. 7, second paragraph (the exceptions), not art. 3 or the misprinted article in the extracted text.","evidenceIds":["e4","e6","e10","e11"]}],"timing":[{"text":"Within 7 months following the day worked, when the work was done because of a usual period of intense activity (art. 7, second paragraph, 1°).","evidenceIds":["e3","e4"]},{"text":"Within 6 weeks following the day worked, when the work was done in customer service at building-materials traders (transport excluded) or in Sunday-work cases (art. 7, second paragraph, 2° and 3°).","evidenceIds":["e5","e6","e15","e16"]},{"text":"Agreement in force from 1 November 2026 to 31 December 2028.","evidenceIds":["e12","e13"]}],"limitations":["Research package rq-b0e6a6da72b8b1f53883dfd2e0ffc00e (batch P1-041). Assigned passages: p-a94bf975356e4547e441caec (art. 8, first part), p-4b8091147951353753ffdd62 (end of art. 8; the index labels it 'Art. 3') and p-ee08ed2f68b95b4bcaf935f1 (erratum).","Deposited sectoral collective agreement (CAO) of Joint Committee 124 of 2 July 2026 on reduction of working time (rest days 2027-2028), registration number 200903/CO/124, deposited 9 July 2026 and registered 16 July 2026; it is a collective agreement, not legislation. Art. 19: concluded for a fixed term, in force 1 November 2026 and expiring 31 December 2028. An erratum decided on 24 November 2026 (p-ee08ed2f68b95b4bcaf935f1) replaces the reference to 'artikel 3' in art. 8, 1° and 2°, by 'artikel 7' and the reference to 'artikel 11' in art. 14, 5° by 'artikel 15'. The Gazette deposit notice of 17 August 2026 (archived as cao-deposit-notice-2026-08-17) lists the agreement with validity 01/11/2026 to 31/12/2028. No royal decree declaring this agreement generally binding is archived; FOD WASO's agreement search, read 8 December 2026 (not archived), shows the binding declaration as requested with no royal decree yet, so the agreement is not shown to be generally binding.","Predecessor: the CAO of 10 February 2022 (172954/CO/124), declared generally binding by royal decree of 8 January 2023 (archived as pc124-rest-days-cao-binding-2023-01-08, Official Gazette 30 March 2023), governed the rest days 2023-2026; the equivalent 2022 provisions have their own propositions (for example lk-ef4f5403, lk-c0b84be1, lk-ed95c563, lk-91adaa61, lk-e4935b41, lk-c81f3777, lk-2b169cbb). This agreement covers only 2027 and 2028.","The extracted Dutch line for 1° reads 'artikel9' and the French 'article @' (OCR damage); the extracted 2° reads 'artikel 3'. The erratum states that the reference in 1° and 2° must read 'artikel 7'. The proposition follows the erratum; check the original PDF.","Whether compensatory rest is paid, and by whom, is not stated in art. 8; the allowance in art. 9 attaches to the rest days themselves.","The archived PDF is a two-column Dutch/French text extracted line by line, so Dutch and French fragments share lines; evidence quotes are short fragments on one extracted line and keep OCR errors exactly as extracted (for example 'elkjaarin', 'Is ergeen', 'voor15'). The index's article labels for this PDF are partly mechanical (for example p-4b8091147951353753ffdd62 is labelled 'Art. 3' but is the end of art. 8); each proposition names the real article.","For Flie: a day worked on a collective rest day creates a compensatory-rest balance with a deadline (7 months or 6 weeks from the day worked) and must be reported at contract end (C4); Flie can show the deadline and balance but the C4 is filed by the employer or its social secretariat.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","For work on the rest days of December 2028 the 7-month and 6-week periods end in 2029, after the agreement has expired on 31 December 2028. The agreement has no express clause on this. Its end date concerns the rest days it covers and does not by itself cancel compensatory rest already earned."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-01","evidenceIds":["e14"],"note":"Art. 19: the agreement is in force from 1 November 2026. This is the start under the agreement itself; general binding force can begin later."},"applicationUntil":{"status":"KNOWN","value":"2029-01-01","evidenceIds":["e14"],"note":"Exclusive. Art. 19: the agreement expires on 31 December 2028."},"verifiedOn":"2026-12-24"}}
```

## lk-9e97f20c-5644-46dd-b312-06e58f04057b

- inputSha256: `d25847117a304fd0885a682a9044156c08194808a8a81a5769387b3f7346cc4f`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-working-time-organisation/p-e5922c1906aef793097309e4 (context), pc124-cao-2014-06-12-working-time-organisation/p-5d0f09fb799fd522602b151b (cited), pc124-cao-2014-06-12-working-time-organisation/p-2b444c0684f87b10b1e0ac6e (context), pc124-cao-2014-06-12-working-time-organisation/p-f794ebb8be7c6023635e7b93 (context), pc124-cao-2014-06-12-working-time-organisation/p-5490ae22f26347893dd3c8ae (cited), pc124-cao-2014-06-12-working-time-organisation/p-7acec496d7aa41efda7be3c8 (context), pc124-cao-2014-06-12-working-time-organisation/p-3ba6f49fd6a07bba27b9ac7d (context), pc124-cao-2014-06-12-working-time-organisation/p-d447cf6b7daa9813f1402742 (cited), pc124-cao-2014-06-12-working-time-organisation/p-806bca6eb584aedca571d9e1 (cited), pc124-cao-2014-06-12-working-time-organisation/p-45152e490aad215039e3c6a2 (context), pc124-cao-2014-06-12-working-time-organisation/p-62e7e8e2ccfe2933185c0027 (context), pc124-cao-2014-06-12-working-time-organisation/p-8f9a966615213d70d76ebe81 (cited), pc124-cao-2014-06-12-working-time-organisation/p-049878b4abf79434a42911b9 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-591fc85f3c2105a6185b3e34 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-cf7e33d11324c9a35fd44088 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-5149cec3fcd17412981dd2ce (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-3550dab3ca1ccd0acbd60be7 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-f193eaf0f2bf28465df842aa (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-78c6857f57648896d8929002 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-7608da496ba98b97c7b804da (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-901c244c7e09e0ba09998904 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9e97f20c-5644-46dd-b312-06e58f04057b","kind":"deadline","title":"PC 124 working-time CAO of 12 June 2014, model collective accession agreement art. 5: duration options and termination at least 6 months before the end of a one-year reference period","actor":{"text":"PC 124 employer and the trade-union signatories of a company-level collective accession agreement (the model 'collectieve toetredingsovereenkomst' / 'convention d'adhésion' annexed to the CAO), used to raise the art. 26bis § 2bis non-recovery quota from 91 to 143 hours (and, until 31 January 2017, also the art. 26bis § 1bis internal limit).","evidenceIds":["e1","e5"]},"action":{"text":"The parties tick one of three durations: indefinite (terminable), a fixed 2 years renewed tacitly unless opposed, or a maximum of 2 years without tacit renewal.","evidenceIds":["e2","e3","e4","e5","e6"]},"conditions":[{"text":"Termination of an indefinite agreement, or opposition to tacit renewal of a 2-year agreement, is made by registered letter sent to the employer.","evidenceIds":["e2","e3"]}],"timing":[{"text":"The registered letter must be sent at the latest 6 months before the end of each one-year reference period defined by art. 6 of the CAO of 12 June 2014.","evidenceIds":["e2","e3"]},{"text":"Art. 6 sets the one-year recovery (reference) period from 1 April to 31 March, or from 1 July to 30 June for companies installing heating, ventilation, air conditioning or sanitary installations.","evidenceIds":["e7","e8"]},{"text":"General binding force: the agreement (123050/CO/124) was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2014, more than a year before 6 May 2015, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 6 May 2014.","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e17"]}],"limitations":["Research package rq-a703b5e596631fadf2e0d0cbd726af1c (batch P1-039).","LR5 improvement 2026-12-11: the actor described the agreement as raising the internal limit and the non-recovery quota; since 1 February 2017 the Labour Act sets the art. 26bis § 1bis internal limit at 143 hours (Act of 5 March 2017, art. 5; lk-55db2d4e-9368-4791-8cbd-e0f22d61e444), so only the § 2bis quota purpose is current (lk-ee8be655-010c-4ce4-8927-636e8c204e33). The duration options and the 6-month notice are unaffected.","Source is the deposited PC 124 collective agreement of 12 June 2014 (deposit 20 June 2014, registered 19 August 2014, registration number 123050/CO/124, extracted by OCR from the deposited copy as '1230501C0/124') with its annexed model forms; a collective agreement, not legislation. It was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, archived as pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10), so it also binds PC 124 employers outside the signatory organisations (see timing). Art. 14 § 1 states indefinite duration and entry into force on 1 January 2014; check whether later PC 124 agreements (for example pc124-cao-2023-06-26-working-time-organisation, which amends other working-time agreements but was not seen to change these annexes) or the Labour Act 16 March 1971 art. 26bis as currently in force changed the procedure.","This is the text of a model form annexed to the CAO, not an operative article; the duration chosen in a concrete company agreement governs. A form limited to 2 years requires a new accession act to keep applying art. 26bis (stated in the accession-act model, not quoted here).","The PDF extraction contains scanning noise lines; the checkbox glyph of the model form is extracted as 'D' or '•'. Quotes keep the extracted characters.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-5d0f09fb799fd522602b151b","quote":"Artikel 5. Deze toetredingsovereenkomst wordt afgesloten3:"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-5d0f09fb799fd522602b151b","quote":"D voor onbepaalde duur. De overeenkomst kan worden opgezegd per\naangetekend schrijven dat ten laatste 6 maanden vôôr het einde van elke\nreferentieperiode van één jaar, zoals bepaald door artikel 6 van de cao van\n12 juni 2014, naar de werkgever wordt verzonden."},{"id":"e3","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-5d0f09fb799fd522602b151b","quote":"D voor een bepaalde duur van 2 jaar. De overeenkomst wordt stilzwijgend\nverlengd, behoudens verzet per aangetekend schrijven dat ten laatste 6"},{"id":"e4","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-5d0f09fb799fd522602b151b","quote":"D voor een duur beperkt tot 2 jaar zonder stilzwijgende verlenging."},{"id":"e5","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-5490ae22f26347893dd3c8ae","quote":"Article 5. Cette convention d'adhésion est conclue3:"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-5490ae22f26347893dd3c8ae","quote":"• pour une durée limitée à 2 ans sans tacite reconduction."},{"id":"e7","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-d447cf6b7daa9813f1402742","quote":"1 april tot 31 maart."},{"id":"e8","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-806bca6eb584aedca571d9e1","quote":"30 juni vbor de ondernemingen waarvan de"},{"id":"e9","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-8f9a966615213d70d76ebe81","quote":"onbepaalde duur. Ze treedt in werking op 1 januari durée indéterminée. Elle entre en vigueur le\n2014. Zij kan door één der partijen worden 1er janvier 2014. Elle peut être dénoncée par l'une"},{"id":"e10","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-591fc85f3c2105a6185b3e34","quote":"Inhoudstafel van 6 mei 2015"},{"id":"e11","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-cf7e33d11324c9a35fd44088","quote":"10 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e12","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-5149cec3fcd17412981dd2ce","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie"},{"id":"e13","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-3550dab3ca1ccd0acbd60be7","quote":"(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123050/CO/124)"},{"id":"e14","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-7608da496ba98b97c7b804da","quote":"Ze treedt in werking op 1 januari 2014."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e9"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 5, Art. 6."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a

- inputSha256: `70a1c51f2badc7275cda29bc7bb6eda8cabcc47be636f54f8f9e500a7cf93e55`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-working-time-organisation/p-3ba6f49fd6a07bba27b9ac7d (context), pc124-cao-2014-06-12-working-time-organisation/p-d447cf6b7daa9813f1402742 (cited), pc124-cao-2014-06-12-working-time-organisation/p-806bca6eb584aedca571d9e1 (cited), pc124-cao-2014-06-12-working-time-organisation/p-45152e490aad215039e3c6a2 (context), labour-act-1971/p-e680b244339027f674172ea0 (context), labour-act-1971/p-121770d601780853e9c32a7a (cited), labour-act-1971/p-b1b2620b0375fa0dd3c87764 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-591fc85f3c2105a6185b3e34 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-cf7e33d11324c9a35fd44088 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-5149cec3fcd17412981dd2ce (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-3550dab3ca1ccd0acbd60be7 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-f193eaf0f2bf28465df842aa (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-78c6857f57648896d8929002 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-7608da496ba98b97c7b804da (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-901c244c7e09e0ba09998904 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a","kind":"deadline","title":"PC 124: one-year recovery period for overtime runs 1 April-31 March, or 1 July-30 June for heating, ventilation, air-conditioning and sanitary installers","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-d447cf6b7daa9813f1402742","quote":"riode voor de overschrijdingen van de arbeidsduur récupération des dépassements de la durée du"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-d447cf6b7daa9813f1402742","quote":"van 1 april tot 31 maart. 1 er avril au 31 mars."},{"id":"e3","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-806bca6eb584aedca571d9e1","quote":"inhaalperiode van één jaar vastgesteld van 1 juli tot annuelle de récupération est fixée du 1er juillet au"},{"id":"e4","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-806bca6eb584aedca571d9e1","quote":"• het aanleggen van installaties voor verwar- • de travaux d'installation de chauffage, de"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-806bca6eb584aedca571d9e1","quote":"• het aanleggen van sanitaire installaties • de travaux d'installations sanitaires."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Ze kan echter enkel worden verlengd door de Koning of door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst indien ze toepasselijk is op nachtarbeiders."},{"id":"e7","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-591fc85f3c2105a6185b3e34","quote":"Inhoudstafel van 6 mei 2015"},{"id":"e8","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-cf7e33d11324c9a35fd44088","quote":"10 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e9","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-5149cec3fcd17412981dd2ce","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie"},{"id":"e10","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-3550dab3ca1ccd0acbd60be7","quote":"(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123050/CO/124)"},{"id":"e11","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-7608da496ba98b97c7b804da","quote":"Ze treedt in werking op 1 januari 2014."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"PC 124 employers applying Art. 26bis of the Labour Act to overtime.","evidenceIds":["e1"]},"action":{"text":"The recovery period for exceeding working time is one year, from 1 April to 31 March.","evidenceIds":["e1","e2"]},"conditions":[{"text":"For night workers (workers usually employed in a regime of Labour Act art. 38 § 4) the reference period can be extended to one year only by the King or by a collective agreement declared generally binding by the King. The PC 124 agreement of 12 June 2014 was made generally binding by the royal decree of 10 April 2015, so this condition is met from 6 May 2014 (see timing).","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14"]}],"exceptions":[{"text":"For companies whose activity is installing heating, ventilation and air-conditioning, or sanitary installations, the one-year recovery period runs from 1 July to 30 June.","evidenceIds":["e3","e4","e5"]}],"timing":[{"text":"1 April-31 March; 1 July-30 June for HVAC and sanitary installers.","evidenceIds":["e2","e3"]},{"text":"General binding force: the agreement (123050/CO/124) was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2014, more than a year before 6 May 2015, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 6 May 2014.","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14"]}],"limitations":["Research package rq-ff0462c9bc79f542c754f2e974ac3b60. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 June 2014 on modernisation of labour law and working-time organisation, in force 1 January 2014 for an indefinite period (Art. 14 § 1); it was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015), archived as pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 (see timing); later amendment of the articles cited (other than Art. 53bis, replaced in 2023) was not verified. The underlying statutory limits are in Art. 26bis of the Labour Act of 16 March 1971 (see existing proposition lk-55db2d4e-9368-4791-8cbd-e0f22d61e444 on art. 26bis §§ 1bis and 2bis).","LR5 improvement 2026-12-11: added the night-worker condition of Labour Act art. 26bis § 1 (sentence added by the Act of 4 December 1998, p-121770d601780853e9c32a7a). The agreement is generally binding from 6 May 2014 (royal decree of 10 April 2015, archived as pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10; see timing), so from that date the one-year period also applies to night workers.","Art. 6 § 1 (p-d447cf6b7daa9813f1402742) is outside the assigned passages and cited as context. How 'activity consists of' is determined for mixed companies was not analysed.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."]}
```

## lk-caec6365-8166-4c80-b551-83772d65952b

- inputSha256: `2c7a2bd99dadb48c69c222c298809c9395c342d799b8da5c55a64a34b8e352fb`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-working-time-organisation/p-bd70deb8bff18c17a1f207f3 (context), pc124-cao-2014-06-12-working-time-organisation/p-39e6e5878da28573cb26b6a5 (cited), pc124-cao-2014-06-12-working-time-organisation/p-c8b8171120786a44943da725 (context), pc124-cao-2014-06-12-working-time-organisation/p-d2ca8b9298e38a1feaddaa38 (context), pc124-cao-2014-06-12-working-time-organisation/p-2a7cc5943fd7a93f7153881a (cited), pc124-cao-2014-06-12-working-time-organisation/p-119962e3159f3a08032b7d52 (context), pc124-cao-2014-06-12-working-time-organisation/p-1182da4cc16037ac6cd8124c (context), pc124-cao-2014-06-12-working-time-organisation/p-9df649aa6ff5733ce7b86891 (cited), pc124-cao-2014-06-12-working-time-organisation/p-6a4e6bb684fc0f9040f26060 (context), pc124-cao-2014-06-12-working-time-organisation/p-62e7e8e2ccfe2933185c0027 (context), pc124-cao-2014-06-12-working-time-organisation/p-8f9a966615213d70d76ebe81 (cited), pc124-cao-2014-06-12-working-time-organisation/p-049878b4abf79434a42911b9 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-591fc85f3c2105a6185b3e34 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-cf7e33d11324c9a35fd44088 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-5149cec3fcd17412981dd2ce (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-3550dab3ca1ccd0acbd60be7 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-f193eaf0f2bf28465df842aa (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-78c6857f57648896d8929002 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-7608da496ba98b97c7b804da (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-901c244c7e09e0ba09998904 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-caec6365-8166-4c80-b551-83772d65952b","kind":"deadline","title":"PC 124 (2014): Restricted Committee decides on adhesion within 6 weeks (extendable by 2); no decision means approval; motivated refusal means no effect","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-39e6e5878da28573cb26b6a5","quote":"van de aanwezige leden, binnen een termijn van membres présents, dans un délai de six semaines"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-39e6e5878da28573cb26b6a5","quote":"Beperkt Comité, kan de bij lid 1 bedoelde termijn restreint, le délai de six semaines visé à l'alinéa 1er"},{"id":"e3","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-2a7cc5943fd7a93f7153881a","quote":"informe l'employeur dans les 8 jours de la décision"},{"id":"e4","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-2a7cc5943fd7a93f7153881a","quote":"A défaut d'une décision dans le délai visé à l'article"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-2a7cc5943fd7a93f7153881a","quote":"est considéré comme ayant été approuvé."},{"id":"e6","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-2a7cc5943fd7a93f7153881a","quote":"En cas de refus motivé d'approbation dans le délai"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-2a7cc5943fd7a93f7153881a","quote":"ayant été établis en exécution de cette convention."},{"id":"e8","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-9df649aa6ff5733ce7b86891","quote":"Cet acte est établi sous réserve de son approbation par le Comité restreint de la"},{"id":"e9","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-8f9a966615213d70d76ebe81","quote":"onbepaalde duur. Ze treedt in werking op 1 januari durée indéterminée. Elle entre en vigueur le\n2014. Zij kan door één der partijen worden 1er janvier 2014. Elle peut être dénoncée par l'une"},{"id":"e10","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-591fc85f3c2105a6185b3e34","quote":"Inhoudstafel van 6 mei 2015"},{"id":"e11","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-cf7e33d11324c9a35fd44088","quote":"10 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e12","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-5149cec3fcd17412981dd2ce","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie"},{"id":"e13","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-3550dab3ca1ccd0acbd60be7","quote":"(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123050/CO/124)"},{"id":"e14","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-7608da496ba98b97c7b804da","quote":"Ze treedt in werking op 1 januari 2014."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"The PC 124 Restricted Committee and its chair, deciding on adhesion acts and agreements under the 2014 agreement.","evidenceIds":["e1","e8"]},"action":{"text":"The committee decides by motivated decision, by unanimity of the members present, within six weeks of the chair receiving the complete file, extendable by two weeks on a member's motivated request; the chair informs the employer within 8 days of the decision; without a decision in time the adhesion is deemed approved; after a motivated refusal in time it cannot be regarded as made under the agreement.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"timing":[{"text":"Six weeks (+ two) for the decision; 8 days to inform the employer.","evidenceIds":["e1","e2","e3"]},{"text":"General binding force: the agreement (123050/CO/124) was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2014, more than a year before 6 May 2015, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 6 May 2014.","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e17"]}],"limitations":["Research package rq-ff0462c9bc79f542c754f2e974ac3b60. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 June 2014 on modernisation of labour law and working-time organisation, in force 1 January 2014 for an indefinite period (Art. 14 § 1); it was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015), archived as pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 (see timing); later amendment of the articles cited (other than Art. 53bis, replaced in 2023) was not verified. The underlying statutory limits are in Art. 26bis of the Labour Act of 16 March 1971 (see existing proposition lk-55db2d4e-9368-4791-8cbd-e0f22d61e444 on art. 26bis §§ 1bis and 2bis).","LR5 improvement 2026-12-11: the action now says 'by unanimity of the members present' ('bij eenparigheid van de aanwezige leden' / 'à l'unanimité des membres présents', art. 10 § 1). The art. 10 rule is also stated from the FPS guidance sheet in lk-cda80e0d-c449-44a2-8530-05d4cb8c3912 (overlap recorded there; not merged).","Art. 10 § 1 (p-39e6e5878da28573cb26b6a5) is outside the assigned passages and cited as context. The parallel 2005 rule is in existing proposition lk-6dc16ad6-c5c1-43bb-b00c-89ec1a9dfb09.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e9"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 10, Art. 11, Art. 14."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4

- inputSha256: `3eb1ab00e7ac0e0738f033f8334de5d7142f6d5549e7b66683c503fab9c0f5aa`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-training-employment/p-d87d4aada5ae01d33d9bd49d (context), pc124-cao-2023-06-26-training-employment/p-d31e7c07ee34d06eeeadc61c (cited), pc124-cao-2023-06-26-training-employment/p-2a293d3b0c9d6abdd33584d2 (cited), pc124-cao-2023-06-26-training-employment/p-7c4916a697ae1524159d220e (context), pc124-cao-2023-06-26-training-employment/p-1cf8d2a2b908a6fecc3002d6 (context), pc124-cao-2023-06-26-training-employment/p-1f69a1b81527a627d3ce11ab (cited), pc124-cao-2023-06-26-training-employment/p-50c3905ee5bfae91ddbb233f (context), pc124-cao-2023-06-26-risk-groups/p-5548ed66abf404f0b8428dbc (context), pc124-cao-2023-06-26-risk-groups/p-43ad716e96479a11d93bdd36 (cited), pc124-cao-2023-06-26-risk-groups/p-b4bf6ce8ecb5e36c7e7c84d8 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-6fb6f9b06cf3b552c9993be8 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b36aa9abe8b2f8d01317d50b (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0c8e2ed747542323c4706280 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-3af220cdf5396c6fc0236d2c (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-8068c2dc14a2949aa9da50f5 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-0fc40ce24092c291da26dd52 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-25ced9cd9132df652cf7c6dd (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-5a94dd69d9d4f1ec3f394453 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-b7635140a570fbebcfed27eb (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-ca304a997dca7daff3ae5a48 (cited), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-381facbd2526f592906fc688 (context), pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12/p-2c11c245fd0ffe5975492a2d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4","kind":"financial","title":"PC 124 mentor scheme: Constructiv premium of EUR 1,000 per year per master-mentor (CAO 26 June 2023 art. 55)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-d31e7c07ee34d06eeeadc61c","quote":"Artikel55. Binnen de grenzen van de beschikbare"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-d31e7c07ee34d06eeeadc61c","quote":"middelen van Constructiv geniet de werkgever een"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-d31e7c07ee34d06eeeadc61c","quote":"premie die jaarlijks 1.000,00 euro per meester-"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-d31e7c07ee34d06eeeadc61c","quote":"betaald in de loop van de 13de maand volgend op"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-d31e7c07ee34d06eeeadc61c","quote":"cumuleerbaar met de door artikel27 van de cao van"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-d31e7c07ee34d06eeeadc61c","quote":"Bij voortijdig vertrek van de arbeider wordt het"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-d31e7c07ee34d06eeeadc61c","quote":"bedrag van de jaarlijkse premie berekend op basis"},{"id":"e8","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-2a293d3b0c9d6abdd33584d2","quote":"mentorperiode overeengekomen in de bij artikel 49"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-1f69a1b81527a627d3ce11ab","quote":"2023 en verstrijkt op 31 december 2024."},{"id":"e10","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-43ad716e96479a11d93bdd36","quote":"Artikel 27. Voor zover de overeenkomst bedoeld"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-43ad716e96479a11d93bdd36","quote":"arbeidsovereenkomst, afgesloten wordt tussen 1"},{"id":"e12","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-43ad716e96479a11d93bdd36","quote":"januari 2023 en 31 december 2024, geniet de"},{"id":"e13","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-43ad716e96479a11d93bdd36","quote":"werkgevervan een premie van € 1000,00 per jonge"},{"id":"e14","sourceId":"pc124-cao-2023-06-26-training-employment","passageId":"p-d31e7c07ee34d06eeeadc61c","quote":"het afsluiten van de bij artikel 49 van deze"},{"id":"e15","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-43ad716e96479a11d93bdd36","quote":"bij artikel 12 van deze collectieve"},{"id":"e16","sourceId":"pc124-cao-2023-06-26-risk-groups","passageId":"p-43ad716e96479a11d93bdd36","quote":"13 van deze collectieve arbeidsovereenkomst"},{"id":"e17","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"98576 BELGISCH STAATSBLAD — 27.08.2024 — MONITEUR BELGE"},{"id":"e18","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-6fb6f9b06cf3b552c9993be8","quote":"12 AUGUSTUS 2024. — Koninklijk besluit waarbij algemeen verbin- 12 AOUT 2024. — Arrêté royal rendant obligatoire la convention"},{"id":"e19","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-0c8e2ed747542323c4706280","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail\novergenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission"},{"id":"e20","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-3af220cdf5396c6fc0236d2c","quote":"geregistreerd op 21 augustus 2023 onder het nummer 181689/CO/124) enregistrée le 21 août 2023 sous le numéro 181689/CO/124)"},{"id":"e21","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-25ced9cd9132df652cf7c6dd","quote":"overeenkomst gesloten voor bepaalde duur. Zij treedt in werking op durée déterminée. Elle entre en vigueur le 1er janvier 2023 et prend fin\n1 januari 2023 en verstrijkt op 31 december 2024. le 31 décembre 2024."},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e24","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e25","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-ca304a997dca7daff3ae5a48","quote":"§ 2. Werkgevers die nog betalingen verschuldigd zijn aan Constructiv, § 2. Les employeurs qui sont débiteurs envers Constructiv, en ce\nmet inbegrip van het stelsel van de getrouwheids- en weerverletzegels, compris le régime des timbres fidélité et intempéries, sont exclus de\nworden uitgesloten van de toepassing van deze sectorale regeling."},{"id":"e26","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-ca304a997dca7daff3ae5a48","quote":"staat de betaling van de sectorale tussenkomst toe aan werkgevers die, vention sectorielle aux employeurs qui, devenus débiteurs envers\nnadat ze bedragen verschuldigd waren aan Constructiv, hun situatie Constructiv, ont régularisé leur situation.\ngeregulariseerd hebben."},{"id":"e27","sourceId":"pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12","passageId":"p-b7635140a570fbebcfed27eb","quote":"overheden wordt de sectorale regeling van ″terugbetaling- ″remboursement-subrogation″ prévu par l’article 39, § 2 de cette"}],"actor":{"text":"PC 124 employer with a master-mentor who has provided in-company training under the mentoring track.","evidenceIds":["e2","e3"]},"action":{"text":"Receives from Constructiv an annual premium per master-mentor, within the limits of Constructiv's available budget.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Paid at the earliest during the 13th month after the annex to the employment contract (art. 49) was concluded.","evidenceIds":["e4","e14"]}],"exceptions":[{"text":"Not cumulable with the EUR 1,000 premium of art. 27 of the CAO of 26 June 2023 on sustainable integration, reintegration and training of risk groups. Under that art. 27 the employer receives EUR 1,000.00 per young worker meeting the conditions of its art. 13, in so far as the construction growth-job contract of its art. 12 is concluded between 1 January 2023 and 31 December 2024.","evidenceIds":["e5","e10","e11","e12","e13","e15","e16"]},{"text":"If the worker leaves early, the annual premium is calculated on the months elapsed of the mentoring period agreed in the annex.","evidenceIds":["e6","e7","e8"]},{"text":"Employers who still owe payments to Constructiv, including under the loyalty and bad-weather stamps scheme, are excluded from the application of 'this sector scheme'; the management committee allows payment of the sector intervention to employers who have regularised their situation (art. 56 § 2). Art. 56 follows art. 55 in the same section on financial interventions, but the text does not say expressly that the exclusion covers the art. 55 premium: 'this sector scheme' can also be read as only the refund and subrogation scheme named in art. 56 § 1.","evidenceIds":["e25","e26","e27"]}],"timing":[{"text":"Agreement period originally 1 January 2023 to 31 December 2024 for the fixed-term parts; extended to 31 December 2026 by later agreements (see limitations).","evidenceIds":["e9"]},{"text":"General binding force: the agreement (181689/CO/124) was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2023, more than a year before 27 August 2024, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 27 August 2023. The agreements that extend the fixed-term parts after 31 December 2024 have their own binding decrees (see limitations).","evidenceIds":["e17","e18","e19","e20","e21","e22","e23","e24"]}],"quantities":[{"text":"EUR 1,000.00 per master-mentor per year; pro rata by months on early departure.","evidenceIds":["e3","e7"]}],"limitations":["Research package rq-b6c5cf0701ddeb8b5e3efb36124ab91a. Index label \"Art. 48 § 3\" is mechanical; the text is art. 55.","CAO of 26 June 2023 (181689/CO/124): art. 82 § 1 originally set a fixed term from 1 January 2023 to 31 December 2024, except art. 1 and Title III chapter 1, which are open-ended (art. 82 § 2). Art. 82 § 1 was then replaced three times, each time keeping the start of 1 January 2023: end date 31 December 2025 (CAO of 3 July 2025, 194542/CO/124, in force 1 January 2025), 31 March 2026 (CAO of 11 December 2025, 197114/CO/124) and 31 December 2026 (CAO of 5 February 2026, 198497/CO/124, which otherwise only adds art. 42/1 on monitoring of winter training). These three agreements were read in the Gazette texts of the royal decrees declaring them generally binding (archived as pc124-extension-cao-2025-07-03-binding-2026-01-11, pc124-extension-cao-2025-12-11-binding-2026-03-30 and pc124-training-extension-cao-2026-02-05-binding-2026-08-27); they do not change the article cited here. The provision therefore runs to 31 December 2026; any extension beyond that date was not found in the repository (research date 8 December 2026).","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The CAO of 26 June 2023 itself was made generally binding by the royal decree of 12 August 2024 (Belgian Official Gazette of 27 August 2024), archived as pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 (see timing); the three extension agreements are generally binding too (royal decrees of 11 January 2026, 30 March 2026 and 27 August 2026, archived).","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","This is a sector-fund subsidy to the employer, not a payroll element; Constructiv procedures and budget limits were not verified. The risk-groups CAO of 26 June 2023 (181718/CO/124) named in the non-cumulation rule is now archived (source pc124-cao-2023-06-26-risk-groups). Its art. 27 premium is paid at the earliest in the 7th month after the growth-job contract is concluded, within Constructiv's available means (arts. 27 and 29). The agreement was extended to 31 December 2025 (CAO of 3 July 2025, art. 9) and to 31 December 2026 (CAO of 25 September 2025, 195667/CO/124, source pc124-cao-2025-09-25-risk-groups-extension), but both extensions replace only art. 34 first paragraph and leave the wording of art. 27 unchanged. On the texts the art. 27 premium therefore applies only to growth-job contracts concluded between 1 January 2023 and 31 December 2024 (such a contract keeps the premium even if it is paid later) and not to contracts concluded in 2025 or 2026, although those fall under chapter 5 (art. 34 second paragraph); see proposition lk-56491fea-1aad-4d88-b659-589244004378. Constructiv's web page (source constructiv-bib-growth-jobs-page; guidance, not law; checked again on 8 December 2026) still offers EUR 1,000 per hired worker without a date limit. No published source establishes that the fund pays, or refuses, the art. 27 premium for contracts concluded in 2025 or 2026: the sector's reports to the FPS Employment stop at 31 July 2024, the final report on the 2024-2025 project was not published, and Constructiv's annual report 2025 (read in full, 43 pages; growth-job page archived as source constructiv-annual-report-2025-growth-jobs; a report, not law) counts 1,424 growth jobs started in 2025 and mentions financial support, 'bv. premies', in general terms, without giving anywhere a premium amount, a number of premiums paid or contract dates. Confirm with Constructiv before relying on either premium for such a contract, also for the non-cumulation rule. The risk-groups CAO is a sectoral collective agreement, not legislation; it was made generally binding by royal decree of 25 January 2024 (Belgian Official Gazette 13 February 2024, source pc124-risk-groups-cao-binding-2024-01-25) and its extension 195667/CO/124 by royal decree of 23 January 2026 (Gazette 16 February 2026, source pc124-risk-groups-extension-cao-2025-09-25-binding-2026-01-23), both now archived with the agreement annexed. The decrees name no start date of their own, so art. 32 of the Act of 5 December 1968 on collective labour agreements (source collective-agreements-act-1968; proposition lk-3c96b801-afdb-44a2-b792-8c48a0704b56): a decree declaring an agreement generally binding takes effect from the date on which the agreement enters into force, but can never reach back more than one year before the decree's publication. On that rule 181718/CO/124 (in force 1 January 2023, Gazette 13 February 2024) is generally binding from 13 February 2023, not from 1 January 2023, and its extension 195667/CO/124 (in force 1 January 2026, Gazette 16 February 2026) from 1 January 2026. The extension in between, 194542/CO/124 (in force 1 January 2025; royal decree of 11 January 2026, Gazette 23 January 2026, source pc124-extension-cao-2025-07-03-binding-2026-01-11), is on the same rule generally binding from 23 January 2025, not from 1 January 2025. The cap is counted here as publication date minus one year; no archived authority confirms the day count (13 or 14 February 2023; 23 or 24 January 2025). Before or without a decree, the organisations that concluded the agreement and their member employers are bound from the agreement's own entry into force (art. 19 of the Act), and other employers in the committee's remit only by the clauses on individual employment relations, unless a written clause in the individual contract departs from them, from fifteen days after the Gazette notice of deposit (art. 26; the notice dates are not archived).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-ee8be655-010c-4ce4-8927-636e8c204e33

- inputSha256: `829aa8ab96d50f051de48b86e5444c5ea2eda281d98f26b69e40e06f0619ba52`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-working-time-organisation/p-a0bcdb909fd2de118d0e473e (context), pc124-cao-2014-06-12-working-time-organisation/p-7d5aaa3f1ac2f5173032ec19 (cited), pc124-cao-2014-06-12-working-time-organisation/p-4b41ac51315f844bc06b6c5e (cited), pc124-cao-2014-06-12-working-time-organisation/p-5bedb022b48629b69219fe68 (context), pc124-cao-2014-06-12-working-time-organisation/p-2688698f0d5fae4f0416e78b (context), pc124-cao-2014-06-12-working-time-organisation/p-9a5624df4e32b292b0ce1e56 (cited), pc124-cao-2014-06-12-working-time-organisation/p-e5922c1906aef793097309e4 (context), pc124-cao-2014-06-12-working-time-organisation/p-ee793ac7622b9a3c29ff5127 (context), pc124-cao-2014-06-12-working-time-organisation/p-12060ed289e63dd6dec66a61 (cited), pc124-cao-2014-06-12-working-time-organisation/p-e90d85483f36adb78f2e2c2a (context), pc124-cao-2014-06-12-working-time-organisation/p-1182da4cc16037ac6cd8124c (context), pc124-cao-2014-06-12-working-time-organisation/p-9df649aa6ff5733ce7b86891 (cited), pc124-cao-2014-06-12-working-time-organisation/p-6a4e6bb684fc0f9040f26060 (context), pc124-cao-2014-06-12-working-time-organisation/p-36f621e0751e4a410341dac2 (context), pc124-cao-2014-06-12-working-time-organisation/p-c39ab18ded84cc6680f0c087 (cited), pc124-cao-2014-06-12-working-time-organisation/p-ca291e5747203eed95ecb051 (context), pc124-cao-2014-06-12-working-time-organisation/p-62e7e8e2ccfe2933185c0027 (context), pc124-cao-2014-06-12-working-time-organisation/p-8f9a966615213d70d76ebe81 (cited), pc124-cao-2014-06-12-working-time-organisation/p-049878b4abf79434a42911b9 (context), labour-act-1971/p-e680b244339027f674172ea0 (context), labour-act-1971/p-121770d601780853e9c32a7a (cited), labour-act-1971/p-b1b2620b0375fa0dd3c87764 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-591fc85f3c2105a6185b3e34 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-cf7e33d11324c9a35fd44088 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-5149cec3fcd17412981dd2ce (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-3550dab3ca1ccd0acbd60be7 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-f193eaf0f2bf28465df842aa (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-78c6857f57648896d8929002 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-7608da496ba98b97c7b804da (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-901c244c7e09e0ba09998904 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ee8be655-010c-4ce4-8927-636e8c204e33","kind":"threshold","title":"PC 124 CAO of 12 June 2014, art. 5 § 1: the number of overtime hours under Labour Act art. 25 or art. 26 § 1, 3° that a blue-collar worker may choose not to recover (art. 26bis § 2bis non-recovery quota, 91 hours a year by law) can be raised to at most 143 hours a year through the sectoral adhesion act or agreement procedure","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-7d5aaa3f1ac2f5173032ec19","quote":"Artikel 5. §1. Zijn de overuren gebaseerd op artikel"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-4b41ac51315f844bc06b6c5e","quote":"OCT doit être suivie pour porter de 91 heures à"},{"id":"e3","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-4b41ac51315f844bc06b6c5e","quote":"et/ou le nombre d'heures pour lesquelles l'ouvrier"},{"id":"e4","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-4b41ac51315f844bc06b6c5e","quote":"(travaux commandés par une nécessité imprévue)"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-9a5624df4e32b292b0ce1e56","quote":"maximaal 143 uur per jaar gebracht."},{"id":"e6","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-12060ed289e63dd6dec66a61","quote":"maximaal 143 uur per jaar gebracht."},{"id":"e7","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-9df649aa6ff5733ce7b86891","quote":"récupérer en application de l'article 26bis, § 2bis, de la même loi est porté à 143"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-c39ab18ded84cc6680f0c087","quote":"• de l'arrêté royal du 11 septembre 2013"},{"id":"e9","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-8f9a966615213d70d76ebe81","quote":"onbepaalde duur. Ze treedt in werking op 1 januari durée indéterminée. Elle entre en vigueur le"},{"id":"e10","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-4b41ac51315f844bc06b6c5e","quote":"arbeider kan kiezen om niet te recupereren bij"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Op vraag van de werknemer worden 91 uren per kalenderjaar, gepresteerd overeenkomstig artikel 25 of artikel 26"},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Deze 91 uren kunnen worden verhoogd tot 130 uren of tot 143 uren volgens de procedures vastgesteld door de Koning."},{"id":"e13","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-591fc85f3c2105a6185b3e34","quote":"Inhoudstafel van 6 mei 2015"},{"id":"e14","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-cf7e33d11324c9a35fd44088","quote":"10 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e15","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-5149cec3fcd17412981dd2ce","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie"},{"id":"e16","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-3550dab3ca1ccd0acbd60be7","quote":"(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123050/CO/124)"},{"id":"e17","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-7608da496ba98b97c7b804da","quote":"Ze treedt in werking op 1 januari 2014."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"PC 124 employers wishing to raise the art. 26bis § 2bis non-recovery quota for their blue-collar workers.","evidenceIds":["e1","e2"]},"action":{"text":"Must follow the adhesion act or adhesion agreement procedure of arts. 7 ff. of the agreement to raise from 91 to at most 143 hours a year the number of overtime hours based on art. 25 (extraordinary increase of work) or art. 26 § 1, 3° (work required by an unforeseen necessity) that the worker may choose not to recover under art. 26bis § 2bis (art. 5 § 1); the model adhesion act and agreement bring that number to at most 143 hours a year; the agreement is concluded in execution of, among others, the royal decree of 11 September 2013 on the negotiation procedures for this increase.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e10"]},"conditions":[{"text":"Only overtime based on Labour Act art. 25 or art. 26 § 1, 3° counts towards the quota.","evidenceIds":["e3","e4","e10"]},{"text":"By law the quota is 91 hours per calendar year, not counted on the worker's request, and can be raised to 130 or 143 hours under procedures set by the King.","evidenceIds":["e11","e12"]}],"timing":[{"text":"The agreement is in force from 1 January 2014, for an indefinite period.","evidenceIds":["e9"]},{"text":"General binding force: the agreement (123050/CO/124) was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2014, more than a year before 6 May 2015, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 6 May 2014.","evidenceIds":["e13","e14","e15","e16","e17","e18","e19","e20"]}],"quantities":[{"text":"From 91 to at most 143 hours a year.","evidenceIds":["e2","e5","e6","e7","e12"]}],"limitations":["Split from lk-0a960278-e03e-40bf-b1be-f538ef987416 (LR5 improvement 2026-12-11). The original joined two increases of the PC 124 CAO of 12 June 2014 with different legal lives: the art. 26bis § 1bis internal limit, which the Labour Act itself has set at 143 hours since 1 February 2017, and the art. 26bis § 2bis non-recovery quota, still 91 hours by law. The original stays as history. This record states the § 2bis non-recovery quota route, which is the procedure's remaining function only.","Research package rq-ff0462c9bc79f542c754f2e974ac3b60. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 June 2014 on modernisation of labour law and working-time organisation, in force 1 January 2014 for an indefinite period (Art. 14 § 1); it was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015), archived as pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 (see timing); later amendment of the articles cited (other than Art. 53bis, replaced in 2023) was not verified. The underlying statutory limits are in Art. 26bis of the Labour Act of 16 March 1971 (see existing proposition lk-55db2d4e-9368-4791-8cbd-e0f22d61e444 on art. 26bis §§ 1bis and 2bis).","This quota is not the voluntary-overtime regime of Labour Act art. 25bis, which is separate. Art. 26bis § 2bis carries only the amendment note of its insertion by the Act of 17 August 2013 (in force 1 October 2013) in the archived Justel text, so its 91/130/143 figures have not changed since. The royal decree of 11 September 2013 setting the procedures for the increase was not read (not archived), so whether the 2014 adhesion procedure still meets it was not verified from that decree. The royal decree of 10 April 2015 (Gazette of 6 May 2015) making this agreement generally binding is archived as pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 (see timing). Hours under art. 7 of royal decree no. 213 are outside this quota (art. 5 § 2, lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d). The former internal-limit route is in lk-7573c2dc-76de-4bb5-a0af-6c9b3475874c.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e9"]},"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e9"]},"applicationUntil":{"status":"OPEN_ENDED","note":"The agreement is concluded for an indefinite period (art. 14 § 1); a later termination or amendment of arts. 5 and 7 ff. was not found, but was not exhaustively searched."},"verifiedOn":"2026-12-11"},"relationships":[{"type":"SPLIT_FROM","target":"lk-0a960278-e03e-40bf-b1be-f538ef987416","evidenceIds":["e2","e3","e10"],"note":"Successor for the art. 26bis § 2bis non-recovery quota increase (CAO art. 5 § 1), the procedure's current function."}]}
```

## lk-eea45eb7-203b-4829-be69-59c1fa108c52

- inputSha256: `752881b946f7930b4493bc43b1e413c01b4c2a217f571c1900dcc9ab24dc0d26`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-12-04-constructiv-information/p-719828eedf318678850d2b10 (context), pc124-cao-2014-12-04-constructiv-information/p-f9f9c844d5f6047bc41250f9 (cited), pc124-cao-2014-12-04-constructiv-information/p-49e3783bc0fd7a36fd0bd49f (cited), pc124-cao-2014-12-04-constructiv-information/p-11acb159fefcaa078e9b978a (context), pc124-cao-2014-12-04-constructiv-information/p-d06bdd954ff94ba353c9ddfd (cited), pc124-cao-2014-12-04-constructiv-information/p-ddb5190661feb992fb852c09 (context), pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02/p-7ba75ebf40ea0441b04147cf (cited), pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02/p-ff217e74da140f6296ab797e (context), pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02/p-6ea4fdf2b9c82d291cf79b68 (cited), pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02/p-7ccebcd5dbe423674f3b8282 (cited), pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02/p-11165624951941b44d645cb9 (context), pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02/p-d0713ea55d7d908069395d93 (context), pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02/p-6ce0389b7c74ff4fc1a575dd (cited), pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02/p-33ba2d775932c651921f40af (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-eea45eb7-203b-4829-be69-59c1fa108c52","kind":"exception","title":"PC 124 Constructiv information duty (CAO 4 December 2014 arts. 2-3): no separate declaration to Constructiv; it takes the data from the RSZ declaration of works (art. 30bis § 7)","actor":{"text":"PC 124 companies executing works that must be declared to RSZ under art. 30bis § 7 of the Act of 27 June 1969 (declaration of works).","evidenceIds":["e2","e3","e4"]},"action":{"text":"Need not send a specific declaration to navb-cnac Constructiv (the national safety and health action committee); Constructiv obtains the information from the RSZ declarations of works.","evidenceIds":["e1","e4","e5","e6"]},"conditions":[{"text":"Also applies where the duty to declare the works to RSZ lies with a company outside PC 124.","evidenceIds":["e7"]}],"timing":[{"text":"General binding force: the agreement (125599/CO/124) was made generally binding by the royal decree of 2 July 2015 (Belgian Official Gazette of 24 July 2015), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2014, more than a year before 24 July 2015, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 24 July 2014.","evidenceIds":["e9","e10","e11","e12","e13","e14","e15","e16"]}],"limitations":["Research package rq-d85896140a2c2e50b840b8ce9c7cb252 (batch P1-039).","Source is the deposited PC 124 collective agreement of 4 December 2014 (125599/CO/124); a collective agreement, not legislation. It was made generally binding by the royal decree of 2 July 2015 (Belgian Official Gazette of 24 July 2015), archived as pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02 (see timing). Art. 5: in force 1 January 2014 (retroactive to before signature), indefinite duration, replaces the CAO of 13 October 2011; later changes not checked.","The declaration of works itself (who declares, thresholds, timing) is governed by art. 30bis § 7 and its royal decrees, not by this CAO; see the existing declaration-of-works propositions.","Research proposition only (PROPOSED, review null), not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-f9f9c844d5f6047bc41250f9","quote":"Artikel 2. Het Nationaal Actiecomité voor Article 2. Le Comité National d'Action pour la"},{"id":"e2","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-f9f9c844d5f6047bc41250f9","quote":"werken die de in artikel 1 bedoelde ondernemingen exécutés par les entreprises visées à l'article 1 et"},{"id":"e3","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-f9f9c844d5f6047bc41250f9","quote":"worden in toepassing van artikel 30bis, §7 van de 30bis, §7 de la loi du 27 juin 1969 révisant I'arrêté-"},{"id":"e4","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-49e3783bc0fd7a36fd0bd49f","quote":"Artikel 3. De in artikel 1 bedoelde ondernemingen Article 3. Les entreprises visées à l'article 1 ne"},{"id":"e5","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-49e3783bc0fd7a36fd0bd49f","quote":"moeten voor de in artikel 2 bedoelde werken geen doivent pas adresser de déclaration spécifique au"},{"id":"e6","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-49e3783bc0fd7a36fd0bd49f","quote":"Navb-cnac Constructiv haalt de nodige inlichtingen Navb-cnac Constructiv obtient les informations"},{"id":"e7","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-49e3783bc0fd7a36fd0bd49f","quote":"eveneens voor de werken die de in artikel 1 valent également pour les travaux qu'exécutent les"},{"id":"e8","sourceId":"pc124-cao-2014-12-04-constructiv-information","passageId":"p-d06bdd954ff94ba353c9ddfd","quote":"treedt in werking op 1 januari 2014. Zij vervangt de travail entre en vigueur le 1er janvier 2014. Elle"},{"id":"e9","sourceId":"pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02","passageId":"p-7ba75ebf40ea0441b04147cf","quote":"47434 MONITEUR BELGE — 24.07.2015 — BELGISCH STAATSBLAD"},{"id":"e10","sourceId":"pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02","passageId":"p-7ba75ebf40ea0441b04147cf","quote":"2 JUILLET 2015. — Arrêté royal rendant obligatoire la convention 2 JULI 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e11","sourceId":"pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02","passageId":"p-6ea4fdf2b9c82d291cf79b68","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage\ndu 4 décembre 2014, reprise en annexe, conclue au sein de la overgenomen collectieve arbeidsovereenkomst van 4 december 2014,"},{"id":"e12","sourceId":"pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02","passageId":"p-7ccebcd5dbe423674f3b8282","quote":"sous le numéro 125599/CO/124) onder het nummer 125599/CO/124)"},{"id":"e13","sourceId":"pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02","passageId":"p-6ce0389b7c74ff4fc1a575dd","quote":"Art. 5. La présente convention collective de travail entre en vigueur Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking\nle 1er janvier 2014. Elle remplace la convention collective de travail op 1 januari 2014. Zij vervangt de collectieve arbeidsovereenkomst"},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e15","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 2, Art. 3."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### pc124-cao-2019-09-30-travel p-fc1636ff40310e1a9f2150de (cited by lk-110377b1-8485-4e3d-a7bd-856be708a419, lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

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

### pc124-cao-2019-09-30-travel p-4819a2ab68bd4209906f1bc3 (cited by lk-110377b1-8485-4e3d-a7bd-856be708a419, lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

```text
Artikel 5. § 1. Voor zover de werkelijke totale Article 5. § 1er. Pour autant que la distance totale
afstand die per dag wordt afgelegd minstens 10 km réelle parcourue par jour est d'au moins 10 km,
bedraagt, is de mobiliteitsvergoeding verschuldigd l'indemnité de mobilité est due pour tous les
voor alle werkelijk afgelegde kilometers. kilomètres réellement parcourus.
```

### pc124-cao-2019-09-30-travel p-43f9ce0dcb244d3b48eab490 (cited by lk-110377b1-8485-4e3d-a7bd-856be708a419)

```text
§ 2. Voor de arbeiders die zich met de trein § 2. Pour les ouvriers qui se déplacent en train, le
verplaatsen is het dagbedrag van de montant journalier de l'indemnité de mobilité est
mobiliteitsvergoeding gelijk aan € 0,0870 égal à € 0,0870 multiplié par le nombre de
vermenigvuldigd met het aantal kilometers vermeld kilomètres mentionné sur la carte-train ou sur le
op de treinkaart of op de website van de NMBS. site web de la SNCB.
```

### pc124-cao-2019-09-30-travel p-64e5cffe60d8112a01a355a9 (cited by lk-110377b1-8485-4e3d-a7bd-856be708a419)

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

### pc124-cao-2019-09-30-travel p-614438400750d4ea88618e54 (cited by lk-110377b1-8485-4e3d-a7bd-856be708a419)

```text
260 km en meer € 0,0868 260 km et plus € 0,0868
Tegemoetkoming in de reiskosten - CAO - 30/09/2019 - CCT -Intervention dans les frais de déplacement - 3
```

### pc124-cao-2019-09-30-travel p-264f6e03578ba20b36661db6 (cited by lk-110377b1-8485-4e3d-a7bd-856be708a419)

```text
§ 4. In afwijking op paragraaf 3 zijn de § 4. Par dérogation au paragraphe 3, les montants
basisbedragen van de mobiliteitsvergoeding voor de base de l'indemnité de mobilité pour les
de arbeiders die op vraag van de werkgever met l'ouvriers qui, à la demande de l'employeur, se
een bedrijfsvoertuig zich alleen verplaatsen naar rendent seul au chantier avec un véhicule de
de werf en voor wie geen collectief vervoer l'entreprise et pour lesquels un transport collectif
mogelijk is, als volgt vastgesteld: n'est pas possible, sont fixés comme suit:
Werkelijke totale Mobiliteitsvergoeding Distance totale Indemnité de mobilité
afgelegde afstand per km heen en terug réellement par- par km aller et retour
perdag courue par jour
o tot 59 km € 0,0650 o à 59 km € 0,0650
60 tot 77 km € 0,0710 60 à 77 km €0,0710
78 tot 103 km € 0,0735 78 à 103 km € 0,0735
104 tot 129 km € 0,0760 104 à 129 km € 0,0760
130 tot 155 km € 0,0812 130 à 155 km € 0,0812
156 tot 207 km € 0,0859 156 à 207 km € 0,0859
208 tot 259 km € 0,0886 208 à 259 km € 0,0886
260 km en meer € 0,0911 260 km et plus € 0,0911
```

### pc124-cao-2019-09-30-travel p-4a910bceff0f4254eb4fbd28 (context by lk-110377b1-8485-4e3d-a7bd-856be708a419, lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

```text
§ 6. De bestuurder die geen personeel vervoert en § 6. Le chauffeur qui ne conduit pas de personnel
niet voldoet aan de voorwaarden bepaald in et qui ne répond pas aux conditions fixées au
paragraaf 4, ontvangt de mobiliteitsvergoeding paragraphe 4, reçoit l'indemnité "passager",
passagier zoals bepaald in paragraaf 3. comme fixée au paragraphe 3.
Tegemoetkoming in de reiskosten - CAO - 30/09/2019 - CCT -Intervention dans les frais de déplacement - 4
```

### pc124-cao-2019-09-30-travel p-50b5ec290cac86673e76c17a (cited by lk-110377b1-8485-4e3d-a7bd-856be708a419, lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

```text
Artikel 6. De arbeider die zich met de fiets Article 6. Le travailleur qui se déplace à vélo reçoit
verplaatst, ontvangt een fietsvergoeding in plaats une indemnité de déplacement à bicyclette au lieu
van de terugbetaling van de reiskosten en de d'un remboursement des frais de déplacement et
mobiliteitsvergoeding bedoeld in de artikelen 4 en de l'indemnité de mobilité visés aux articles 4 et 5
5 van deze cao. De fietsvergoeding bedraagt de cette CCT. L'indemnité de déplacement à
€ 0,24 per werkelijk afgelegde kilometer. bicyclette s'élève à € 0,24 par kilomètre
effectivement parcouru.
```

### pc124-cao-2019-09-30-travel p-8dbfdef2d688257b87aea9eb (context by lk-110377b1-8485-4e3d-a7bd-856be708a419, lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

```text
Artikel 7. De patronale tussenkomst wordt, voor Article 7. L'intervention patronale est scindée pour
wat betreft zijn berekeningswijze, in twee delen sa comptabilisation en deux parties. La première
gesplitst. Het eerste deel betreft de normale concerne le déplacement normal courant entre le
verplaatsing tussen de woonplaats en de sociale domicile et le siège social ou l'endroit de prise en
zetel of de opstapplaats. Het tweede deel betreft charge. La deuxième concerne le déplacement
de ex-sedentaire verplaatsing tot aan de werf. excédentaire jusqu'au chantier.
```

### pc124-cao-2019-09-30-travel p-ad7d129ea825d1542ad3d7ff (cited by lk-110377b1-8485-4e3d-a7bd-856be708a419)

```text
§ 5. In afwijking op paragrafen 3 en 4, heeft de § 5. Par dérogation aux paragraphes 3 et 4,
arbeider die personeel naar en van de werkplaats l'ouvrier qui conduit du personnel jusqu'au et du
vervoert, buiten de werkuren met een voertuig ter lieu de travail, en dehors des heures de travail,
beschikking gesteld door de werkgever, gelet op de avec un véhicule mis à disposition par l'employeur,
afstanden die moeten worden afgelegd en de a droit, eu égard aux distances à parcourir et aux
bijzondere onkosten eigen aan de werkgever, recht frais particuliers exposés pour compte de
ten titel van forfaitaire compensatie op een l'employeur, à une indemnité corrigée de mobilité à
gecorrigeerde mobiliteitsvergoeding. Deze is gelijk titre de compensation forfaitaire. Celle-ci est égale
aan € 0,1579 per werkelijk afgelegde kilometer à € 0,1579 par kilomètre réellement parcouru dès
vanaf de eerste kilometer. Bestaande le premier kilomètre. Les défraiements de frais
onkostenvergoedingen die minstens gelijkwaardig existants, au moins équivalents, restent
zijn blijven van kracht. d'application.
Indien de reistijd per rit de 2 uur overschrijdt, zijn er Si, par déplacement, le temps de parcours
twee chauffeurs. dépasse 2 heures, il doit y avoir deux chauffeurs.
De chauffeur die in opdracht van de werkgever Le chauffeur qui, à la demande de l'employeur,
personeel naar de plaats van tewerkstelling conduit du personnel jusqu'au lieu de travail et/ou
vervoert en/of terug met een voertuig van de retour avec un véhicule de l'employeur reçoit
werkgever, ontvangt de mobiliteitsvergoeding l'indemnité de mobilité "chauffeur" pour le trajet
chauffeur voor de volledige rit, dus ook voor het complet, donc également pour le trajet qu'il
traject dat hij alleen rijdt. parcourt seul.
```

### pc124-cao-2019-09-30-travel p-5745ea50a274910ddb0803a2 (context by lk-110377b1-8485-4e3d-a7bd-856be708a419)

```text
Article 12.
```

### pc124-cao-2019-09-30-travel p-3fd7ab4fee623bcf7bf369cd (cited by lk-110377b1-8485-4e3d-a7bd-856be708a419)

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

### pc124-cao-2019-09-30-travel p-5324fda7d3e7536fdc511653 (context by lk-110377b1-8485-4e3d-a7bd-856be708a419)

```text
§2. Deze cao vervangt de cao van 12 juni 2014 §2. La présente convention collective de travail
betreffende de tegemoetkoming in de reiskosten remplace la CCT du 12 juin 2014 relative aux
(registratienummer 123377IC0/1240000) interventions dans les frais de déplacement
(numéro d'enregistrement: 123377ICOI 1240000).
```

### pc124-travel-cao-2019-binding-2020-09-06 p-e44829585be2fbef060941d4 (context by lk-110377b1-8485-4e3d-a7bd-856be708a419)

```text
§ 4. In afwijking op § 3 zijn de basisbedragen van de mobiliteitsvergoeding voor de arbeiders die op vraag van de werkgever met een bedrijfsvoertuig zich alleen verplaatsen naar de werf en voor wie geen collectief vervoer mogelijk is, als volgt vastgesteld :
Werkelijke totale afgelegde afstand per dag Mobiliteitsvergoeding per km heen en terug Distance totale réellement parcourue par jour Indemnité de mobilité par km aller et retour
0 tot 59 km 0,0650 EUR 0 à 59 km 0,0650 EUR
60 tot 77 km 0,0710 EUR 60 à 77 km 0,0710 EUR
78 tot 103 km 0,0735 EUR 78 à 103 km 0,0735 EUR
104 tot 129 km 0,0760 EUR 104 à 129 km 0,0760 EUR
130 tot 155 km 0,0812 EUR 130 à 155 km 0,0812 EUR
156 tot 207 km 0,0859 EUR 156 à 207 km 0,0859 EUR
208 tot 259 km 0,0886 EUR 208 à 259 km 0,0886 EUR
260 km en meer 0,0911 EUR 260 km et plus 0,0911 EUR
```

### pc124-travel-cao-2019-binding-2020-09-06 p-4aea565dda6372420894a8dd (cited by lk-110377b1-8485-4e3d-a7bd-856be708a419)

```text
§ 5. In afwijking op §§ 3 en 4 heeft de arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever, gelet op de afstanden die moeten worden afgelegd en de bijzondere onkosten eigen aan de werkgever, recht ten titel van forfaitaire compensatie op een gecorrigeerde mobiliteitsvergoeding. Deze is gelijk aan 0,1579 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht.
Indien de reistijd per rit de 2 uur overschrijdt, zijn er twee chauffeurs.
De chauffeur die in opdracht van de werkgever personeel naar de plaats van tewerkstelling vervoert en/of terug met een voertuig van de werkgever, ontvangt de mobiliteitsvergoeding "chauffeur" voor de volledige rit, dus ook voor het traject dat hij alleen rijdt.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-c40548867028329640005dea (context by lk-110377b1-8485-4e3d-a7bd-856be708a419)

```text
§ 6. De bestuurder die geen personeel vervoert en niet voldoet aan de voorwaarden bepaald in § 4, ontvangt de mobiliteitsvergoeding "passagier" zoals bepaald in § 3.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-b2e31b08ac953248532881dc (cited by lk-110377b1-8485-4e3d-a7bd-856be708a419, lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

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
Inhoudstafel van 7 oktober 2020
Numac : 2020042670
2020042670
```

### pc124-travel-cao-2019-binding-2020-09-06 p-2ea7b7bdf00ece43f5a51340 (cited by lk-110377b1-8485-4e3d-a7bd-856be708a419, lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
6 SEPTEMBER 2020. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 30 september 2019, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de tegemoetkoming in de reiskosten (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-travel-cao-2019-binding-2020-09-06 p-a53255fc3d1bd0c39471a5c5 (cited by lk-110377b1-8485-4e3d-a7bd-856be708a419, lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 30 september 2019, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de tegemoetkoming in de reiskosten.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-8f1e22026bff8b2811e48e85 (cited by lk-110377b1-8485-4e3d-a7bd-856be708a419, lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 6 september 2020.
FILIP
Van Koningswege :
De Minister van Werk,
N. MUYLLE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 30 september 2019
Tegemoetkoming in de reiskosten
(Overeenkomst geregistreerd op 16 januari 2020 onder het nummer 156421/CO/124)
```

### pc124-travel-cao-2019-binding-2020-09-06 p-e039303bf87e4359f6a75525 (context by lk-110377b1-8485-4e3d-a7bd-856be708a419, lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" verstaat men : de arbeiders en arbeidsters tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
De bepalingen van deze collectieve arbeidsovereenkomst betreffende de toekenning van een mobiliteitsvergoeding zijn eveneens van toepassing op de jongeren tewerkgesteld met een overeenkomst in een stelsel van duaal leren.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-49dfe9b21cff230147645817 (context by lk-110377b1-8485-4e3d-a7bd-856be708a419, lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

```text
Art. 11. De ondernemingen werken op bedrijfsniveau een mobiliteitsplan uit in overleg met de syndicale delegatie en de werknemers.
De werkgever zal de principes opstellen voor het vervoer van de arbeiders naar de bouwplaatsen, waarbij zal rekening gehouden worden met volgende elementen : de plaats van de bouwplaats, de woonplaats van de arbeiders en de competenties nodig op de bouwplaats.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-f225974f6fee2172acb7043b (cited by lk-110377b1-8485-4e3d-a7bd-856be708a419, lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

```text
Art. 12. § 1. Deze collectieve arbeidsovereenkomst treedt in werking op 1 december 2019 en wordt gesloten voor onbepaalde duur, met dien verstande dat deze ten allen tijde kan worden aangepast aan de bepalingen van andere collectieve arbeidsovereenkomsten gesloten in het Paritair Comité voor het bouwbedrijf.
Zij kan door één der ondertekenende partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-f0ca026f5264d89acb617943 (context by lk-110377b1-8485-4e3d-a7bd-856be708a419, lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

```text
§ 2. Deze collectieve arbeidsovereenkomst vervangt de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de tegemoetkoming in de reiskosten (registratienummer : 123377/CO/124).
```

### collective-agreements-act-1968 p-a7ce1092ff0d21bb87c13459 (context by lk-110377b1-8485-4e3d-a7bd-856be708a419, lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00, lk-3175bff1-bdcc-4f3a-80e0-ae809a540c48, lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-5c5995e8-9851-4725-b652-e0c9cc0cd6d6, lk-61a7956c-991d-45d2-91b6-ec2778742ca5, lk-63c980e7-bc52-41cc-9b94-653dd26fd52c, lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d, lk-737b051b-8de5-4804-84c8-c66cc06bf473, lk-9747ec07-467f-4889-8ef5-66d5a5dcd787, lk-9e97f20c-5644-46dd-b312-06e58f04057b, lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a, lk-caec6365-8166-4c80-b551-83772d65952b, lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4, lk-ee8be655-010c-4ce4-8927-636e8c204e33, lk-eea45eb7-203b-4829-be69-59c1fa108c52)

```text
Art. 30. Het beschikkend gedeelte van de algemeen verbindend verklaarde overeenkomst wordt als bijlage bij het koninklijk besluit tot algemeen verbindend verklaring in het Belgisch Staatsblad bekendgemaakt.
Wanneer de overeenkomst in een taal is gesteld, geschiedt de bekendmaking ervan evenwel in het Nederlands en in het Frans.
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (cited by lk-110377b1-8485-4e3d-a7bd-856be708a419, lk-1983b488-67dc-458e-af80-61a4e74a59df, lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00, lk-3175bff1-bdcc-4f3a-80e0-ae809a540c48, lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-5c5995e8-9851-4725-b652-e0c9cc0cd6d6, lk-61a7956c-991d-45d2-91b6-ec2778742ca5, lk-63c980e7-bc52-41cc-9b94-653dd26fd52c, lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d, lk-737b051b-8de5-4804-84c8-c66cc06bf473, lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0, lk-9747ec07-467f-4889-8ef5-66d5a5dcd787, lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-9e97f20c-5644-46dd-b312-06e58f04057b, lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a, lk-caec6365-8166-4c80-b551-83772d65952b, lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4, lk-ee8be655-010c-4ce4-8927-636e8c204e33, lk-eea45eb7-203b-4829-be69-59c1fa108c52)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-110377b1-8485-4e3d-a7bd-856be708a419, lk-1983b488-67dc-458e-af80-61a4e74a59df, lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00, lk-3175bff1-bdcc-4f3a-80e0-ae809a540c48, lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-5c5995e8-9851-4725-b652-e0c9cc0cd6d6, lk-61a7956c-991d-45d2-91b6-ec2778742ca5, lk-63c980e7-bc52-41cc-9b94-653dd26fd52c, lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d, lk-737b051b-8de5-4804-84c8-c66cc06bf473, lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0, lk-9747ec07-467f-4889-8ef5-66d5a5dcd787, lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-9e97f20c-5644-46dd-b312-06e58f04057b, lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a, lk-caec6365-8166-4c80-b551-83772d65952b, lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4, lk-ee8be655-010c-4ce4-8927-636e8c204e33, lk-eea45eb7-203b-4829-be69-59c1fa108c52)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-110377b1-8485-4e3d-a7bd-856be708a419, lk-1983b488-67dc-458e-af80-61a4e74a59df, lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00, lk-3175bff1-bdcc-4f3a-80e0-ae809a540c48, lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-5c5995e8-9851-4725-b652-e0c9cc0cd6d6, lk-61a7956c-991d-45d2-91b6-ec2778742ca5, lk-63c980e7-bc52-41cc-9b94-653dd26fd52c, lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d, lk-737b051b-8de5-4804-84c8-c66cc06bf473, lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0, lk-9747ec07-467f-4889-8ef5-66d5a5dcd787, lk-97bd6450-8ae7-420f-bd35-e9bff2754e74, lk-9e97f20c-5644-46dd-b312-06e58f04057b, lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a, lk-caec6365-8166-4c80-b551-83772d65952b, lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4, lk-ee8be655-010c-4ce4-8927-636e8c204e33, lk-eea45eb7-203b-4829-be69-59c1fa108c52)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### pc124-cao-2023-06-26-travel p-8a6f3caa73d093cb06cb5991 (context by lk-1983b488-67dc-458e-af80-61a4e74a59df, lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

```text
104 tot 129 km € 0,1110 104 à 129 km € 0,1110
130 tot 155 km € 0,1162 130 à 155 km € 0,1162
Mobiliteit - cao - 26/06/2023 - CCT - Mobilité - 1
156 tot 207 km € 0,1209 156 à 207 km € 0,1209
208 tot 259 km € 0,1236 208 à 259 km € 0,1236
260 km en meer € 0,1261 260 km et plus € 0,1261
```

### pc124-cao-2023-06-26-travel p-63d2a114ab4a458129ee08e7 (cited by lk-1983b488-67dc-458e-af80-61a4e74a59df, lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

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

### pc124-cao-2023-06-26-travel p-e5851a9e49adc33f11df431f (cited by lk-1983b488-67dc-458e-af80-61a4e74a59df, lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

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

### pc124-cao-2023-06-26-travel p-b0402e8414bda4cacbce3074 (cited by lk-1983b488-67dc-458e-af80-61a4e74a59df)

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

### pc124-cao-2026-02-05-travel p-5b1e1b74edfb9dc667719693 (context by lk-1983b488-67dc-458e-af80-61a4e74a59df, lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

```text
Artikel 2. Deze collectieve arbeidsovereen- Article 2. La présente convention collective de
kornst heeft tot doel de collectieve arbeids- travail a pour but de modifier la convention
overeenkomst van 30 september 2019 collective de travail du 30 septembre 2019
betreffende de tegemoetkoming in de reiskosten relative à l'intervention dans les frais de
(registratienummer: 156421/CO/124) te déplacement (numéro d'enregistrement
wijzigen. 156421/CO/124).
Hootdstuk 2 - Wijzigende bepalingen Chapitre 2 - Dispositions modificatives
Artikel3. Artikel 1 van de voormelde collectieve Article 3. L'article 1er de la convention collective
arbeidsovereenkomst van 30 september 2019 de travail précitée du 30 septembre 2019 relative
betreffende de tegemoetkoming in de à l'intervention dans les frais de déplacement,
reiskosten, wordt aangevuld met een 4 lid, dat
e
est complété par un 4ième alinéa, rédigé comme
als volgt luidt: suit:
"De verplaatsingen van en naar de plaats waar "Les déplacements de et vers les lieux où des
geprogrammeerde winteropleidingen worden formations hivernales planifiées sont
gegeven, geven aanleiding tot tussenkomsten dispensées, donnent lieu aux interventions
(terugbetaling reiskosten en mobiliteits- (remboursement des frais de déplacement et
vergoeding) overeenkomstig de regels en indemnité de mobilité) conformément aux
voorwaarden zoals bepaald in deze collectieve règles et conditions fixées par la présente
```

### pc124-cao-2026-02-05-travel p-06bbf511c15d67ac256e6d15 (cited by lk-1983b488-67dc-458e-af80-61a4e74a59df, lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

```text
arbeidsovereen komst." convention collective de travail."
Mobiliteit - cao - 05/02/2026 CCT- Mobilité - 1
Artikel4. Artikel6 van de voormelde collectieve Article 4. L'article 6 de la la convention
arbeidsovereenkomst van 30 september 2019 collective de travail précitée du
betreffende de tegemoetkoming in de 30 septembre 2019 relative à l'intervention dans
reiskosten, zoals gewijzigd door de collectieve les frais de déplacement, tel que modifié par la
arbeidsovereenkomst van 26 juni 2023 convention collective de travail du 26 juin 2023
(registratienummer: 181686/CO/124), wordt (numéro d'enregistrement: 181686/CO/124),
vervangen door de volgende bepalingen: est remplacé par les dispositions suivantes:
"Artikel 6. De arbeider die zich met de fiets "Article 6. Le travailleur qui se déplace à vélo
verplaatst, ontvangt een fietsvergoeding in reçoit une indemnité de déplacement à
plaats van de terugbetaling van de reiskosten en bicyclette au lieu d'un remboursement des frais
de mobiliteitsvergoeding bedoeld in de artikelen de déplacement et de l'indemnité de mobilité
4 en 5 van deze collectieve arbeidsovereen- visés aux articles 4 et 5 de cette convention
komst. De fietsvergoeding bedraagt 0,32 euro collective de travail. L'indemnité de déplace-
per werkelijk afgelegde kilometer. ment à bicyclette s'élève à 0,32 euros par
kilomètre effectivement parcouru.
ln afwijldng op het vorige lid is het bedrag van de Par dérogation à l'alinéa précédent, le montant
fietsvergoeding gelijk aan het bedrag per de l'indemnité de déplacement à bicyclette est
kilometer bepaald overeenkomstig artikel 6 van égal au montant par kilomètre fixé
```

### pc124-cao-2026-02-05-travel p-3de8125b7bcca19d74ec9788 (cited by lk-1983b488-67dc-458e-af80-61a4e74a59df, lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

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

### pc124-cao-2026-02-05-travel p-b408f177a0c7fc3829e14a26 (context by lk-1983b488-67dc-458e-af80-61a4e74a59df, lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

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

### pc124-cao-2026-02-05-travel p-d8aa833bce7307c9268be136 (cited by lk-1983b488-67dc-458e-af80-61a4e74a59df, lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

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

### pc124-deposit-notice-2026-04-01 p-ed1aea246f83e2481c787390 (cited by lk-1983b488-67dc-458e-af80-61a4e74a59df)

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

### pc124-deposit-notice-2026-04-01 p-acc3cc21040ffcb18262bd3c (context by lk-1983b488-67dc-458e-af80-61a4e74a59df)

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

### pc124-deposit-notice-2026-04-01 p-ae128e204eef00d406019586 (context by lk-1983b488-67dc-458e-af80-61a4e74a59df)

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

### pc124-deposit-notice-2026-04-01 p-83cc8f26ed3a0eb4a76c103f (cited by lk-1983b488-67dc-458e-af80-61a4e74a59df)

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

### pc124-deposit-notice-2026-04-01 p-47f8677e9bf403c017b835b9 (context by lk-1983b488-67dc-458e-af80-61a4e74a59df)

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

### collective-agreements-act-1968 p-7e368a41bca44b22b1a24544 (context by lk-1983b488-67dc-458e-af80-61a4e74a59df)

```text
Art. 25. Van een in een paritair orgaan gesloten overeenkomst wordt het onderwerp, de datum, de duur, de werkingssfeer en de plaats van neerlegging bekendgemaakt door een bericht in het Belgisch Staatsblad.
Wordt eveneens door een bericht in het Belgisch Staatsblad bekendgemaakt, de opzegging van een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding.
```

### collective-agreements-act-1968 p-a697d61c3b1144682431b98f (cited by lk-1983b488-67dc-458e-af80-61a4e74a59df)

```text
Art. 26. Van een in een paritair orgaan gesloten overeenkomst zijn de bedingen die verband houden met de individuele betrekkingen tussen werkgever en werknemer, bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde die behoren tot het ressort van het paritair orgaan en voor zover zijvallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald, tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen.
Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid.
(De in het paritair orgaan gesloten overeenkomst is niet vatbaar voor vernietiging door de Raad van State, afdeling administratie, als bedoeld in artikel 14, eerste lid, van de op 12 januari 1973 gecoördineerde wetten op de Raad van State.) <W 1991-07-20/31, art. 107, 004; Inwerkingtreding : 1991-08-11>
```

### collective-agreements-act-1968 p-37886b99f618efb80ac3e3f7 (context by lk-1983b488-67dc-458e-af80-61a4e74a59df)

```text
Art. 27.[1 Bij overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37 blijven de daarin gesloten overeenkomsten bindend voor de werkgevers en werknemers die vóór die overgang eronder vielen, totdat het paritair comité of subcomité waaronder zij na die overgang ressorteren, de toepassing van de in zijn schoot geldende overeenkomsten op die werkgevers en werknemers heeft geregeld.
Voor de toepassing van het eerste lid wordt bedoeld met:
"overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37": de overgang naar een ander paritair comité of subcomité ingevolge de wijziging van de werkingssfeer van een paritair comité of subcomité of ingevolge de oprichting of de opheffing van een paritair comité of subcomité.
Het eerste lid is eveneens van toepassing op de werkgevers en de werknemers waarvan de overgang van een paritair comité of van een paritair subcomité naar een ander paritair comité of paritair subcomité heeft plaatsgevonden tussen 15 februari 2018 en 31 december 2022.]1
----------
(1)<W 2022-12-26/27, art. 4, 034; Inwerkingtreding : 01-01-2023>
AFDELING V. _ ALGEMEEN VERBINDEND VERKLARING.
```

### pc124-travel-cao-binding-2024-09-01 p-e48e5738f9a37663b00c4bf9 (context by lk-1983b488-67dc-458e-af80-61a4e74a59df)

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

### pc124-travel-cao-binding-2024-09-01 p-e2546be1be955c0f2a6e3c91 (cited by lk-1983b488-67dc-458e-af80-61a4e74a59df)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten.
```

### pc124-travel-cao-binding-2024-09-01 p-48f90d63dc4170dea69a6f19 (context by lk-1983b488-67dc-458e-af80-61a4e74a59df)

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

### pc124-travel-cao-binding-2024-09-01 p-bf5a564835d225cf78d2f020 (cited by lk-1983b488-67dc-458e-af80-61a4e74a59df)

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

### pc124-travel-cao-binding-2024-09-01 p-6891b8ffff0f71a68f016629 (context by lk-1983b488-67dc-458e-af80-61a4e74a59df)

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

### pc124-travel-cao-binding-2024-09-01 p-c9161992e2d90cd627b15edb (cited by lk-1983b488-67dc-458e-af80-61a4e74a59df)

```text
Art. 4. Artikel 6 van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt vervangen door de volgende bepaling :
"Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van de terugbetaling van de reiskosten en de mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze collectieve arbeidsovereenkomst. Het bedrag van de fietsvergoeding per werkelijk afgelegde kilometer is gelijk aan het bedrag per kilometer bepaald overeenkomstig artikel 6 van de collectieve arbeidsovereenkomst nr. 164 betreffende de tegemoetkoming van de werkgever voor de verplaatsingen per fiets van de werknemer tussen zijn woonplaats en zijn plaats van tewerkstelling, gesloten op 24 januari 2023 in de Nationale Arbeidsraad.".
```

### pc124-travel-cao-binding-2024-09-01 p-764f2e088b03c8b93b717d9d (context by lk-1983b488-67dc-458e-af80-61a4e74a59df)

```text
Art. 5. Artikel 10, 1ste lid van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt vervangen door de volgende bepaling :
"De arbeider die op jaarbasis (januari-december) een mobiliteitsvergoeding ontvangt voor in totaal 30 000 km of meer, heeft recht op een "mobiliteitsdag", op te nemen in onderling akkoord met de werkgever.".
HOOFDSTUK III. - Geldigheidsduur
```

### pc124-travel-cao-binding-2024-09-01 p-ec08af7588c73f51f927e13e (cited by lk-1983b488-67dc-458e-af80-61a4e74a59df)

```text
Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2023.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 1 september 2024.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-travel-cao-binding-2024-09-01 p-c35d901a488c4c48d9861cb4 (context by lk-1983b488-67dc-458e-af80-61a4e74a59df)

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

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-1983b488-67dc-458e-af80-61a4e74a59df)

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

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-1983b488-67dc-458e-af80-61a4e74a59df)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-1983b488-67dc-458e-af80-61a4e74a59df)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### pc124-cao-2023-06-26-training-employment p-9e70c505d1ebf27a9aeb4366 (cited by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00)

```text
Service public fédéral Emploi, Travail et Federale overheidsdienst
Concertation sociale Werkgelegenheid, Arbeid
en SociaalOverleg
DIRECTION GÉNÉRALE ALGEMENE DIRECTIE
RELATIONS COLLECTIVES DU COLLECTIEVE ARBEIDSBE-
TRAVAIL TREKKINGEN
Direction du Greffe Directie van de Griffie
ERRATUM ERRATUM
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
CCT n? 181689/CO/124 CAO nr. 181689/CO/124
du 26/06/2023 van 26/06/2023
Correction du texte néerlandais : Verbetering van de Nederlandstalige tekst:
Le 1er alinéa de l' article 13, § 1er doit être modifié - Het 1ste lid van artikel 13, § 1 moet als volgt
comme suit: « ... een aanmoedigingspremie van verbeterd worden : " ... een aanmoedigingspre-
€ 400 toegekend aan de jongere die met succes mie van € 400 toegekend aan de jongere die
zijn eerste opleidingsjaar heeft voltooid op met succes zijn eerste opleidingajaar heeft
voorwaarde dat ... ». voltooid op voorwaarde dat ... ".
L'article 48, § 2 doit être modifié comme Artikel 48, § 2 moet als volgt verbeterd wor-
suit: « ... die gedurende een aaneengesloten peri- den: " ... die gedurende een aaneengesloten pe-
ode van meer dan zes weken afwezig is, ... ». riode van meer dan zes weken afwezig is, ... ".
```

### pc124-cao-2023-06-26-training-employment p-56375bf9e2c1c74657e012ea (cited by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00)

```text
Correction du texte français : Verbetering van de Franstalige tekst:
Le 2ème chapitre 4 doit être corrigé comme suit: Het 2de hoofdstuk 4 moet als volgt verbeterd
« Chapitre-4 5. Le régime des formations ... ». worden: "Chapitre-4 5. Le régime des forma-
tions ... ".
Correction dans les deux langues : Verbetering van beide talen:
Au chapitre 2 du titre IV, « Section 1. » doit être In hoofdstuk 2 van titel IV moet "Afdeling I."
supprimée. geschrapt worden."
Décision du Beslissing van
n :.l
Neerlegging-Dépôt: 24107/2023
Regisl.-Enregistr.: 21/08/2023
W: 181689/CO/124
PARITAIR COMITÉ VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 26 juni 2023 CCT du 26 juin 2023
Organisatie van opleidings- en Organisation des régimes de
tewerkstellingsstelsels formation et d'emploi
Titel I. Algemene bepalingen Titre 1er• Dispositions générales
Hoofdstuk 1. Toepassingsgebied, Chapitre 1er• Champ d'application,
referenties en definities références et définitions
```

### pc124-cao-2023-06-26-training-employment p-17462de56474b17cf070df18 (context by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00)

```text
Artikel 1. Deze overeenkomst is van toepassing op Article 1er• Cette convention est applicable aux
de werkgevers van de ondernemingen die onder employeurs et aux ouvriers des entreprises qui
het Paritair Comité voor het Bouwbedrijf ressortissent à la Commission Paritaire de la
ressorteren en op de arbeiders die zij tewerkstellen. Construction.
Onder arbeiders wordt verstaan de arbeiders en ar- Par ouvriers, on entend les ouvriers et ouvrières.
beidsters.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-6fb6f9b06cf3b552c9993be8 (cited by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00, lk-3175bff1-bdcc-4f3a-80e0-ae809a540c48, lk-63c980e7-bc52-41cc-9b94-653dd26fd52c, lk-737b051b-8de5-4804-84c8-c66cc06bf473, lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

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

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-b36aa9abe8b2f8d01317d50b (context by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00, lk-3175bff1-bdcc-4f3a-80e0-ae809a540c48, lk-63c980e7-bc52-41cc-9b94-653dd26fd52c, lk-737b051b-8de5-4804-84c8-c66cc06bf473, lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre du Travail,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-0c8e2ed747542323c4706280 (cited by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00, lk-3175bff1-bdcc-4f3a-80e0-ae809a540c48, lk-63c980e7-bc52-41cc-9b94-653dd26fd52c, lk-737b051b-8de5-4804-84c8-c66cc06bf473, lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten du 26 juin 2023, reprise en annexe, conclue au sein de la Commission
in het Paritair Comité voor het bouwbedrijf, betreffende de organisatie paritaire de la construction, relative à l’organisation des régimes de
van opleidings- en tewerkstellingsstelsels. formation et d’emploi.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-3af220cdf5396c6fc0236d2c (cited by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00, lk-3175bff1-bdcc-4f3a-80e0-ae809a540c48, lk-63c980e7-bc52-41cc-9b94-653dd26fd52c, lk-737b051b-8de5-4804-84c8-c66cc06bf473, lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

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

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-8068c2dc14a2949aa9da50f5 (context by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00, lk-3175bff1-bdcc-4f3a-80e0-ae809a540c48, lk-63c980e7-bc52-41cc-9b94-653dd26fd52c, lk-737b051b-8de5-4804-84c8-c66cc06bf473, lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

```text
Artikel 1. Deze overeenkomst is van toepassing op de werkgevers Article 1er. Cette convention est applicable aux employeurs et aux
van de ondernemingen die onder het Paritair Comité voor het ouvriers des entreprises qui ressortissent à la Commission paritaire de
bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen. la construction.
Onder ″arbeiders″ wordt verstaan : de arbeiders en arbeidsters. Par ″ouvriers″, on entend : les ouvriers et ouvrières.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-0fc40ce24092c291da26dd52 (context by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00, lk-737b051b-8de5-4804-84c8-c66cc06bf473, lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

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

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-25ced9cd9132df652cf7c6dd (cited by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00, lk-3175bff1-bdcc-4f3a-80e0-ae809a540c48, lk-63c980e7-bc52-41cc-9b94-653dd26fd52c, lk-737b051b-8de5-4804-84c8-c66cc06bf473, lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

```text
Art. 82. § 1. Onder voorbehoud van artikel 1 en van hoofdstuk I van Art. 82. § 1er. Sous réserve de l’article 1er et du chapitre Ier du titre
titel III die worden onderworpen aan afzonderlijke bepalingen met III qui font l’objet de dispositions distinctes quant à leur durée de
betrekking tot hun geldigheidsduur, wordt deze collectieve arbeids- validité, cette convention collective de travail est conclue pour une
overeenkomst gesloten voor bepaalde duur. Zij treedt in werking op durée déterminée. Elle entre en vigueur le 1er janvier 2023 et prend fin
1 januari 2023 en verstrijkt op 31 december 2024. le 31 décembre 2024.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-5a94dd69d9d4f1ec3f394453 (cited by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00, lk-3175bff1-bdcc-4f3a-80e0-ae809a540c48, lk-63c980e7-bc52-41cc-9b94-653dd26fd52c, lk-737b051b-8de5-4804-84c8-c66cc06bf473, lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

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

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-5c92c18ff1920566e9a21bf2 (context by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00)

```text
Art. 48. § 1. De meester-mentor is verplicht alle noodzakelijke Art. 48. § 1er. Le maître-mentor est tenu de développer toutes les
initiatieven te nemen voor de praktische en theoretische opleiding van actions nécessaires à la formation pratique et théorique de l’ouvrier
de arbeider waarvoor hij instaat. dont il a la responsabilité.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-adfc99af00704334efd41c91 (cited by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00)

```text
§ 2. De werkgever ziet erop toe dat de meester-mentor op dezelfde § 2. L’employeur veille à ce que le maître-mentor soit occupé sur le
arbeidsplaats wordt tewerkgesteld als de arbeider waarvoor hij instaat. même lieu de travail que l’ouvrier dont il a la responsabilité.
De werkgever moet de meester-mentor die gedurende een aaneenge- L’employeur est tenu de remplacer le maître-mentor qui est absent de
sloten periode van meer dan 6 weken afwezig is, vervangen en l’entreprise pendant une période continue de plus de 6 semaines et d’en
Constructiv erover inlichten. informer Constructiv.
Afdeling 3. — Bijlage bij de arbeidsovereenkomst Section 3. — Annexe au contrat de travail
er
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-cebf55e7cf24a249ca03bea0 (context by lk-2a6e913a-fe01-4e3d-84bb-299d11ed6b00)

```text
Art. 49. §1. Ten laatste binnen de 30 dagen vanaf het begin van het Art. 49. § 1 . Une annexe au contrat de travail est établie au plus
mentortraject wordt een bijlage bij de arbeidsovereenkomst opgemaakt. tard dans les 30 jours du début du trajet d’accompagnement. Cette
Deze bijlage wordt door de werkgever, de arbeider en Constructiv annexe est signée par l’employeur, l’ouvrier et Constructiv.
ondertekend.
```

### pc124-cao-2023-06-26-training-employment p-8da58a11db1ffa490d618585 (cited by lk-3175bff1-bdcc-4f3a-80e0-ae809a540c48, lk-63c980e7-bc52-41cc-9b94-653dd26fd52c)

```text
1 van deze overeenkomst de drempel van 20 de cette convention atteint le seuil de 20
werknemers bereikt, moet worden verwezen naar travailleurs, il y a lieu de se référer aux règles
de regels van artikel 50 , § 2, van deze wet. fixées par l'article 50 , § 2 de cette loi.
```

### pc124-cao-2023-06-26-training-employment p-8258c04deb2cd7f9796c69db (cited by lk-3175bff1-bdcc-4f3a-80e0-ae809a540c48, lk-63c980e7-bc52-41cc-9b94-653dd26fd52c)

```text
§ 2. Krachtens artikel53, §2 van deze wet wordt het § 2. Conformément à l'article 53, §2 de cette loi, la
groeipad in de zin van artikel 50 van deze wet om trajectoire de croissance au sens de l'article 50 de
een individueel recht op opleiding van 5 dagen te cette loi pour arriver à un droit individuel à la
bereiken voor een voltijdse tewerkgestelde formation de 5 jours pour un travailleur occupé à
werknemer als volgt gedefinieerd: temps plein est définie comme suit:
- van 1 januari 2023 tot 31 december 2025: 2,5 - du 1er janvier 2023 au 31 décembre 2025: 2,5
dagen per jaar, jours par an,
- van 1 januari 2026 tot 31 december 2026: 3 - du 1er janvier 2026 au 31 décembre 2026: 3 jours
dagen per jaar, par an,
- van 1 januari 2027 tot 31 december 2027: 3,5 - du 1er janvier 2027 au 31 décembre 2027 : 3,5
dagen per jaar, jours par an,
- van 1 januari 2028 tot 31 december 2028: 4 - du 1er janvier 2028 au 31 décembre 2028: 4 jours
dagen per jaar, par an,
- van 1 januari 2029 tot 31 december 2029: 4,5 - du 1er janvier 2029 au 31 décembre 2029: 4,5
dagen per jaar, jours par an,
- vanaf 1 januari 2030: 5 dagen. - à partir du 1er janvier 2030 : 5 jours.
Voor werknemers die niet voltijds worden Pour les travailleurs qui ne sont pas occupés à
tewerkgesteld en/of die niet door een temps plein et/ou qui ne sont pas couverts par un
arbeidsovereenkomst zijn verbonden gedurende contrat de travail pendant toute l'année calendrier,
het ganse kalenderjaar, wordt het recht op opleiding le droit à la formation est déterminé conformément
```

### pc124-cao-2023-06-26-training-employment p-58891b24c28186e374293b86 (cited by lk-3175bff1-bdcc-4f3a-80e0-ae809a540c48)

```text
vastgesteld overeenkomstig artikel50, §3 van deze à l'article 50, §3 de cette loi.
wet.
Het groeipad zal maximaal worden ingevuld met La trajectoire de croissance sera réalisée au
weekdagopleidingen in de zin van deze maximum par des formations en semaine au sens
overeenkomst. Hiertoe zal een continue monitoring de cette convention. A cette fin, un monitoring
gebeuren door het Beheerscomité bedoeld in artikel continu sera assuré par le comité de gestion prévu
23 van de statuten van Constructiv. à l'article 23 des statuts de Constructiv.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi -7
```

### pc124-cao-2023-06-26-training-employment p-e6612c2d5ba609ca04a2348d (context by lk-3175bff1-bdcc-4f3a-80e0-ae809a540c48)

```text
§ 3. Voor de toepassing van Titelill van deze CAO § 3. Pour l'application du Titre III de cette CCT, on
wordt verstaan onder: entend par:
a) formele opleiding: door lesgevers of sprekers a) formation formelle: les cours et stages conçus
ontwikkelde cursussen en stages. Deze par des formateurs ou des orateurs. Ces
opleidingen worden gekenmerkt door een hoge formations sont caractérisées par un haut degré
graad van organisatie van de opleider of d'organisation du formateur ou de l'institution de
opleidingsinstelling. Ze gaan door op een plaats die formation. Elles se déroulent dans un lieu
duidelijk van de werkplek gescheiden is. Ze richten nettement séparé du lieu de travail. Ces formations
zich tot een groep cursisten. Die opleidingen s'adressent à un groupe d'apprenants. Ces
kunnen ontwikkeld en beheerd worden door de formations peuvent être conçues et gérées par
onderneming zelf of door een externe instelling; l'entreprise elle-même ou par un organisme
extérieur à l'entreprise;
b) informele opleiding: de opleidingsactiviteiten, b) formation informelle: les activités de formation,
andere dan deze bedoeld onder a) die rechtstreeks autres que celles visées sous a), et qui sont en
betrekking hebben op het werk. Deze opleidingen relation directe avec le travail. Ces formations sont
worden gekenmerkt door een hoge graad van caractérisées par un haut degré d'auto-
zelforganisatie door de individuele leerling of door organisation par l'apprenant individuel ou par un
een groep leerlingen met betrekking tot de tijd, de groupe d'apprenants en ce qui concerne l'horaire,
plaats en de inhoud, een inhoud die gekozen wordt le lieu et le contenu, un contenu déterminé en
volgens de individuele behoeften van de cursist op fonction des besoins individuels de l'apprenant sur
```

### pc124-cao-2014-06-12-working-time-organisation p-45152e490aad215039e3c6a2 (context by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-9e97f20c-5644-46dd-b312-06e58f04057b, lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Artikel 7. § 1. De werkgever gebruikt, afhankelijk Article 7. § 1'. L'employeur utilise, selon le cas, le
van het geval, het toetredingsformulier met ais formulaire d'adhésion intitulé "acte d'adhésion" ou
opschrift "toetredingsakte" of "collectieve "convention collective d'adhésion", dont les
toetredingsovereenkomst" waarvan de modellen bij modèles sont joints en annexe à cette CCT.
deze overeenkomst zijn gevoegd
```

### pc124-cao-2014-06-12-working-time-organisation p-acc7bbf57f64b7e2fda1c1e9 (cited by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6)

```text
§ 2. De ondernemingen die geen § 2. Les entreprises qui n'ont pas de délégation
vakbondsafvaardiging hebben en op 30 juni van syndicale et qui occupent moins de 50 travailleurs,
het aan de toetreding voorafgaande jaar minder déclarés à l'O.N.S.S. au 30 juin de l'année qui
dan 50 aan de R.S.Z. aangegeven werknemers précède celle de l'adhésion, utilisent le formulaire
fewerkstellen, gebruiken het ad hoc- d'adhésion ad hoc intitulé "acte d'adhésion".
toetredingsformulier met het opsc h rift
"toetredingsakte".
```

### pc124-cao-2014-06-12-working-time-organisation p-202bad0f8f3bc0762923070d (context by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6)

```text
§ 3. De andere ondernemingen gebruiken het ad § 3. Les autres entreprises utilisent le formulaire
hoc-toetredingsformulier met het opschrift d'adhésion ad hoc intitulé "convention collective
"collectieve toetredingsovereenkomst". d'adhésion".
```

### pc124-cao-2014-06-12-working-time-organisation p-e531cf2d67ec3bc7c84428b0 (cited by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6)

```text
Artikel 8. In de ondernemingen bedoeld bij artikel Article 8. Pour les entreprises visées à l'article 7,
7, paragraaf 2, overhandigt de werkgever elke paragraphe 2, l'employeur communique à chacun
arbeider een kopie van de behoorlijk ingevulde de ses ouvriers une copie de l'acte d'adhésion
toetredingsakte. dûment complété.
Gedurende 8 dagen vanaf de bij lid 1 bedoelde Pendant 8 jours à dater de la communication visée
overhandiging, houdt de werkgever een register ter à l'alinéa 1, l'employeur tient à la disposition des
beschikking van de arbeiders waarin ze hun ouvriers un registre où ceux-ci peuvent consigner
opmerkingen kunnen optekenen. leurs observations.
Gedurende deze termijn van 8 dagen kan de Pendant ce même délai de 8 jours, l'ouvrier ou son
Arbeidstijdorganisatie — CAO — 12/06/2014— CCT — Organisation du temps de travail —3
d.*:‹ • ey //.." /e /ffleekewe; /A: Fee.afeeigeeelMV"
arbeider of zijn vertegenwoordiger eveneens zijn représentant peut également communiquer les
opmerkingen meedelen aan het districtshoofd van observations au chef de district de l'Inspection des
de lnspectie der Sociale Wetten van de plaats lois sociales du lieu d'établissement de l'entreprise.
waar de onderneming gevestigd is. De naam van Le nom de l'ouvrier ne peut être ni communiqué, ni
de arbeider mag niet meegedeeld of ruchtbaar divulgué.
gemaakt worden.
Na afloop van de bij paragraaf 2 bedoelde termijn Au terme du délai de 8 jours visé au paragraphe 2,
van 8 dagen: l'employeur:
• tekent en dagtekent de werkgever de • signe et date l'acte d'adhésion;
```

### pc124-cao-2014-06-12-working-time-organisation p-d8adf89176f884dcb1eed993 (cited by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6)

```text
toetredingsakte;
• stuurt de werkgever deze toetredingsakte • communique cet acte d'adhésion ainsi que le
evenals het bij hetzelfde lid bedoelde register registre d'observations, visé au même alinéa,
met opmerkingen naar de Voorzitter van het au Président de la Commission paritaire de la
Paritair Comité voor het Bouwbedrijf. construction.
De bij lid 1 bedoelde documenten worden in twee La communication des documents visés à l'alinéa
exemplaren verstuurd waarbij de kopie door de 1 er se fait en double exemplaire, la copie étant
werkgever voor eensluidend met het origineel is certifiée conforme à l'original par l'employeur.
verklaard.
```

### pc124-cao-2014-06-12-working-time-organisation p-9df649aa6ff5733ce7b86891 (cited by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-caec6365-8166-4c80-b551-83772d65952b, lk-ee8be655-010c-4ce4-8927-636e8c204e33)

```text
... 1 I/ /7 //I" /.. /L I/// wee.
récupérer en application de l'article 26bis, § 2bis, de la même loi est porté à 143
heures maximum par année.
4. Durée de validité de l'acte d'adhésion3
Cet acte d'adhésion est valable
D pour une durée indéterminée. Il peut être dénoncé par lettre recommandée
adressée à l'employeur au plus tard 6 mois avant la fin de chaque période de
référence d'un an définie par l'article 6 de la CCT du 12 juin 2014.
D pour une durée déterminée de 2 ans. Il est reconduit tacitement sauf
opposition exprimée par lettre recommandée adressée à l'employeur au plus
tard 6 mois avant la fin de chaque période de référence d'un an définie par
l'article 6 de la CCT du 12 juin 2014.
D pour une durée limitée à 2 ans sans tacite reconduction. Dans ce cas, un
nouvel acte d'adhésion est nécessaire pour remettre en oeuvre l'article 26 bis
de la loi du 16 mars 1971 dans l'entreprise.
Cet acte est établi sous réserve de son approbation par le Comité restreint de la
Commission paritaire de la construction. Il entre en vigueur le
5. Déclarations de l'employeur
Le soussigné atteste qu'il n'y a pas de délégation syndicale dans l'entreprise et que la
procédure de consultation des ouvriers de l'entreprise a été appliquée conformément
```

### pc124-cao-2014-06-12-working-time-organisation p-6a4e6bb684fc0f9040f26060 (cited by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-caec6365-8166-4c80-b551-83772d65952b, lk-ee8be655-010c-4ce4-8927-636e8c204e33)

```text
aux dispositions de l'article 7 de la CCT du 12 juin 2014.
Le soussigné s'engage à joindre au règlement de travail de l'entreprise, l'acte
d'adhésion approuvé par le Comité restreint de la Commission paritaire de la
construction.
6. Annexes
Le soussigné joint le registre d'observations mis à la disposition des ouvriers durant
la procédure de consultation organisée par l'article 7 de la CCT du 12 juin 2014.
J'affirme sur l'honneur que la présente déclaration est sincère et complète.
Fait à , le
(signature et identité de l'employeur ou de son délégué)
3
La durée de validité de l'acte d'adhésion doit être précisée en noircissant la case qui convient.
"e#M1 OWM ed rd:Tee/m.:aiméom, e /ee
PARITAIR COMITÉ VOOR HET BOUWBEDRIJF
Toetredingsovereenkomst van ...m 1
van de onderneming
Deze behoorlijk ingevulde, gedateerde en ondertekende toetredingsakte moet in
tweevoud (origineel en door de werkgever eensluidend verklaarde kopie) worden
verzonden, ter goedkeuring, naar het Beperkt Comité van het Paritair Comité voor
het Bouwbedrijf, ter attentie van:
```

### pc124-cao-2014-06-12-working-time-organisation p-1a3a759d24ed8328955d1db2 (context by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6)

```text
de Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningsstraat 132 bus 1
1000 Brussel
```

### pc124-cao-2014-06-12-working-time-organisation p-1182da4cc16037ac6cd8124c (context by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-caec6365-8166-4c80-b551-83772d65952b, lk-ee8be655-010c-4ce4-8927-636e8c204e33)

```text
Nombre de travailleurs (ouvriers et employés) déclarés à l'O.N.S.S. (au 30 juin de
l'année précédant celle de l'adhésion)"
2. Mise en œuvre de l'article 26bis, §1erbis de la loi du 16 mars 1971 sur le travail
(augmentation de la limite interne)
En exécution de l'article 26bis, §ebis de la loi du 16 mars 1971 sur le travail, la limite
interne est portée de 91 heures à 143 heures maximum sur base annuelle.
3. Mise en oeuvre de l'article 26bis, § 2bis de la loi du 16 mars 1971 sur le travail
(augmentation du quota d'heures supplémentaires)
En exécution de l'article 26bis, § 2bis de la loi du 16 mars 1971 sur le travail, la limite
interne de 91 heures est portée à 143 heures pour autant que les heures
supplémentaires soient fondées sur l'article 25 (surcroît extraordinaire de travail) ou
sur l'article 26, § er, 3° (travaux commandés par une nécessité imprévue) de la loi du
16 mars 1971 sur le travail.
Le nombre d'heures supplémentaires fondées sur l'article 25 (surcroît extraordinaire
de travail) ou sur l'article 26, § 1 eI, 3° (travaux commandés par une nécessité
imprévue) de la loi du 16 mars 1971 sur le travail que l'ouvrier peut choisir de ne pas
1 Date de la signature de l'acte d'adhésion dans l'entreprise.
2 Ou de son délégué. L'identité mentionnée ici doit correspondre à celle du signataire figurant à la fin du
formulaire.
zeeeze/ ....... ........
```

### pc124-cao-2014-06-12-working-time-organisation p-e90d85483f36adb78f2e2c2a (context by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-ee8be655-010c-4ce4-8927-636e8c204e33)

```text
van de cao van 12 juni 2014, naar de werkgever wordt verzonden.
D voor een duur beperkt tot 2 iaar zonder stilzwiigende verlenging. In dit geval is
een nieuwe toetredingsakte vereist om artikel 26bis van de wet van 16 maart
1971 opnieuw te doen uitvoeren binnen de onderneming.
Deze akte wordt opgemaakt onder voorbehoud van zijn goedkeuring door het Beperkt
Comité van het Paritair Comité voor het Bouwbedrijf. De akte treedt in werking op
5. Verklarinqen van de werkqever
Ondergetekende bevestigt dat er geen vakbondsdelegatie is in de onderneming en
dat de procedure van raadpleging van de arbeiders van de onderneming werd
toegepast overeenkomstig de bepalingen van artikel 7 van de cao van 12 juni 2014.
Ondergetekende verbindt zich ertoe om de toetredingsakte, goedgekeurd door het
Beperkt Comité van het Paritair Comité voor het Bouwbedrijf, bij het arbeidsreglement
te voegen.
6. Bijlaqen
Ondergetekende voegt hierbij het register van opmerkingen dat ter beschikking van
de arbeiders werd gesteld tijdens de raadplegingsprocedure die werd georganiseerd
bij toepassing van artikel 7 van de cao van 12 juni 2014.
lk verklaar op mijn erewoord dat deze verklaring oprecht en volledig is.
Opgemaakt op , te
(handtekening en identiteit van de werkgever of zijn gedelegeerde)
```

### pc124-cao-2014-06-12-working-time-organisation p-c71a18cc05c3e7fcdd88258d (cited by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6)

```text
3 De geldigheidsduur van de toetredingsakte moet worden aangegeven door het juiste vakje zwart te maken.
geeef .
COMMISSION PARITAIRE DE LA CONSTRUCTION
Acte d'adhésion du 1 de l'entreprise
Cet acte d'adhésion dûment complété, daté et signé doit être envoyé en double exemplaire
(original et copie certifiée conforme par l'employeur), pour approbation par le Comité restreint
de la Commission paritaire de la construction, au :
Président de la Commission paritaire de la construction
Fonds de Sécurité d'Existence des Ouvriers de la Construction
Rue Royale 132 bte 1
1000 BRUXELLES
1: Identification de l'employeur
Nom et prénom ou raison sociale:
Domicile ou siège social: Rue
n°.
Code postal: Commune:
Téléphone"
Identité de l'employeur 2'
Fonction:
Numéro d'immatriculation à l'O.N.S.S •
```

### pc124-cao-2014-06-12-working-time-organisation p-049878b4abf79434a42911b9 (context by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-61a7956c-991d-45d2-91b6-ec2778742ca5, lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d, lk-9e97f20c-5644-46dd-b312-06e58f04057b, lk-caec6365-8166-4c80-b551-83772d65952b, lk-ee8be655-010c-4ce4-8927-636e8c204e33)

```text
§ 2. Artikel 12 van deze CAO treedt in werking op § 2. L'article 12 de cette CCT entre en vigueur en
hetzelfde ogenblik ais de CAO over de même temps que la CCT relative aux règles de
procedureregels en de bijzondere voorwaarden procédure et aux modalités particulières
voor de tewerkstelling op zaterdag van studenten d'occupation le samedi des étudiants qui suivent
die bouwonderwijs volgen. un enseignement construction.
```

### pc124-cao-2014-06-12-working-time-organisation p-b05771bdf817d336a54d6a31 (cited by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6)

```text
§ 3. De cao van 29 september 2005 tot uitvoering § 3. La CCT du 29 septembre 2005 portant
van artikel 26bis van de arbeidswet van 16 maart exécution de l'article 26bis de la loi du 16 mars
1971 (geregistreerd onder het nr. 77062/C0/124) 1971 sur le travail (enregistrée sous le n°
wordt opgeheven op de datum waarop deze cao 77062/C0/124) est abrogée à la date d'entrée en
van kracht wordt. vigueur de cette CCT.
Arbeidstijdorganisatie — CAO — 12/06/2014— CCT — Organisation du temps de travail —6
erefeffe ,e-er/eArozeeeroremiemseeezoemfozeefre>.w?y ,eeeeerewm
PARITAIR COMITÉ VOOR HET BOUWBEDRIJF
Toetredingsakte van 1 van de onderneming
Deze behoorlijk ingevulde, gedateerde en ondertekende toetredingsakte moet in tweevoud
(origineel en door de werkgever eensluidend verklaarde kopie) worden verzonden, ter
goedkeuring, naar het Beperkt Comité van het Paritair Comité voor het Bouwbedrijf, ter
attentie van:
de Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningsstraat 132 bus 1
1000 BRUSSEL
1. identificatie van de werkqever
Naam en voornaam of handelsnaam•
Woonplaats of maatschappelijke zetel: Straat
```

### pc124-cao-2014-06-12-working-time-organisation p-ee793ac7622b9a3c29ff5127 (context by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-ee8be655-010c-4ce4-8927-636e8c204e33)

```text
nr •
Postcode• Gemeente:
Telefoon-
ldentiteit van de werkgever2.
Functie:
lnschrijvingsnummer bij de R.S.Z •
Aantal bij de R.S.Z. aangegeven werknemers (arbeiders en bedienden) (op 30 juni
van het jaar voorafgaand aan het jaar van
toetreding).
2. Tenuitvoerleqqinq van artikel 26bis, §1 bis van de arbeidswet van 16 maart 1971
(verhoqinq van de interne qrens)
In uitvoering van artikel 26bis, §1 bis van de arbeidswet van 16 maart 1971 wordt de
interne grens verhoogd van 91 uur tot maximaal 143 uur op jaarbasis.
3. Tenuitvoerleqqinq van artikel 26bis, §2bis van de arbeidswet van 16 maart 1971
(verhoqinq van het quotum overuren)
In uitvoering van artikel 26bis, §2bis van de arbeidswet van 16 maart 1971 wordt de
interne grens verhoogd van 91 uur tot 143 uur op voorwaarde dat de overuren
gebaseerd zijn op artikel 25 (buitengewone vermeerdering van werk) of op artikel 26,
```

### pc124-cao-2014-06-12-working-time-organisation p-fe7437c7a5d96fc606e52fd4 (context by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-61a7956c-991d-45d2-91b6-ec2778742ca5)

```text
Artikel 9. § 1. Voor de ondernemingen bedoeld in Article 9. § ler. Pour les entreprises visées à
```

### pc124-cao-2014-06-12-working-time-organisation p-7d5aaa3f1ac2f5173032ec19 (cited by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-ee8be655-010c-4ce4-8927-636e8c204e33)

```text
Artikel 5. §1. Zijn de overuren gebaseerd op artikel Article 5. §ler. Lorsque les heures supplémen-
25 (buitengewone vermeerdering van werk) of taires sont fondées sur l'article 25 (surcroît
```

### pc124-cao-2014-06-12-working-time-organisation p-4b41ac51315f844bc06b6c5e (cited by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d, lk-ee8be655-010c-4ce4-8927-636e8c204e33)

```text
artikel 26, § 1, 3° (arbeid die door een onvoorziene extraordinaire de travail) ou sur l'article 26, § 1', 3°
noodzakelijkheid wordt vereist) van de arbeidswet (travaux commandés par une nécessité imprévue)
van 16 maart 1971, dan moet de procedure van de de la loi du 16 mars 1971 sur le travail, la
toetredingsakte of van de toetredingsovereen- procédure des actes ou des OCT d'adhésion
komsten die door de artikelen 7 en volgende van déterminée par les articles 7 et suivants de cette
deze cao wordt bepaald nageleefd worden om de OCT doit être suivie pour porter de 91 heures à
interne grens en/of het aantal uren waarvoor de 143 heures maximum par année la limite interne
arbeider kan kiezen om niet te recupereren bij et/ou le nombre d'heures pour lesquelles l'ouvrier
toepassing van artikel 26bis, §2bis, van dezelfde peut choisir de ne pas récupérer en application de
wet van 91 uur tot 143 uur maximum per jaar te l'article 26bis, §2bis, de la même loi.»
verhogen.'
```

### pc124-cao-2014-06-12-working-time-organisation p-5bedb022b48629b69219fe68 (cited by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d, lk-ee8be655-010c-4ce4-8927-636e8c204e33)

```text
§ 2. Zijn niet begrepen in dit maximum van 91 uur § 2. Ne sont pas comprises dans ce maximum de
(143 uur in geval van toetreding) per jaar waarvoor 91 heures (143 heures en cas d'adhésion) par
de arbeider kan kiezen om af te zien van année que l'ouvrier peut choisir de ne pas
inhaalrust, de uren gebaseerd op artikel 7 van het récupérer, les heures fondées sur l'article 7 de
KB nr. 213 van 26 september 1983. l'arrêté royal n° 213 du 26 septembre 1983.
Niettemin, wanneer de onderneming gebruik maakt Néanmoins, lorsque l'entreprise utilise l'article 7 de
van artikel 7 van het voormelde KB nr. 213, en de l'AR n° 213 précité et que l'ouvrier, outre
arbeider, naast de toepassing van deze l'application de ce régime de travail, dépasse
arbeidsregeling, ook overschrijdingen kent van de également les limites normales du temps de travail
normale arbeidsduurgrenzen in toepassing van de en application des articles 25 et/ou 26, §1 er, 3° de
artikelen 25 en/of 26, §1, 3° van de Arbeidswet van la loi du 16 mars 1971 sur le travail, le nombre
16 maart 1971, bedraagt het aantal uren waarvoor d'heures que l'ouvrier peut choisir de ne pas
de arbeider kan kiezen om af te zien van inhaalrust récupérer est égal à 180 heures maximum par
maximaal 180 uur per jaar. année.
Arbeidstijdorganisatie - CAO - 12/06/2014 - CCT - Organisation du temps de travail -2
mgeeveugagragreed, eV/ ,e.weeige2.r., /7.e/ .."/ „fgraffleSeffly/zize,y ././. y4
t
Het blijft de vrije keuze van de arbeider om al dan L'ouvrier garde la liberté du choix pour la récupéra-
niet af te zien van inhaalrust voor deze uren. tion ou non de ces heures
De syndicale delegatie heeft de bevoegdheid om La délégation syndicale a la compétence
```

### pc124-cao-2014-06-12-working-time-organisation p-6e5f04348efbb0f794ad0884 (context by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6)

```text
artikel 26bis, § ibis en § 2bis, van de l'article 26bis § 1erbis et § 2bis de la loi du 16
arbeidswet van 16 maart 1971. mars 1971 sur travail.
Hoofdstuk 3- Uitvoering van artikel 26bis Chapitre 3- Mise en oeuvre de l'article
van de arbeidswet van 16 maart 1971 26bis de la loi du 16 mars 1971 sur le
travail
```

### pc124-cao-2014-06-12-working-time-organisation p-a0bcdb909fd2de118d0e473e (cited by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-ee8be655-010c-4ce4-8927-636e8c204e33)

```text
Artikel 4. De procedure van de toetredingsakte of Article 4. La procédure des actes ou des CCT
van de toetredingsovereenkomsten die door d'adhésion déterminée par les articles 7 et suivants
artikelen 7 en volgende van deze CAO wordt de cette CCT doit être suivie pour porter la limite
bepaald, moet nageleefd worden om de interne interne de 91 heures à 143 heures maximum par
grens in toepassing van artikel 26bis, §1 bis van de année en exécution de l'article 26bis, §1"bis de la
arbeidswet van 16 maart 1971 van 91 uur tot 143 loi du 16 mars 1971 sur le travail.
uur maximum per jaar te verhogen.
```

### labour-act-1971 p-e680b244339027f674172ea0 (context by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a, lk-ee8be655-010c-4ce4-8927-636e8c204e33)

```text
Art. 26. <KBN225 07-12-1983,art. 5> § 1. De grenzen vastgesteld bij of krachtens de bepalingen van deze afdeling mogen door de werknemers van de onderneming overschreden worden voor het verrichten van :
1° arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
2° dringende arbeid aan machines of materieel voor zover de uitvoering ervan buiten de arbeidsuren onontbeerlijk is om een ernstige belemmering van de normale werking van het bedrijf te voorkomen;
3° arbeid die door een onvoorziene noodzakelijkheid wordt vereist mits het voorafgaande akkoord van de vakbondsafvaardiging van de onderneming of indien men in de onmogelijkheid is om het akkoord te vragen, mits mededeling achteraf; de door de Koning aangewezen ambtenaar wordt in beide gevallen op de hoogte gebracht.
§ 2. De grenzen vastgesteld bij of krachtens de bepalingen van deze afdeling mogen worden overschreden voor de uitvoering voor rekening van een derde van :
1° arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
2° dringende arbeid aan machines of materieel.
§ 3. De bepalingen van dit artikel doen geen afbreuk aan die van de artikelen 76 en 77 van de wetten op de mijnen, groeven en graverijen, gecoördineerd bij koninklijk besluit van 15 september 1919.
```

### labour-act-1971 p-121770d601780853e9c32a7a (cited by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a, lk-ee8be655-010c-4ce4-8927-636e8c204e33)

```text
Art. 26bis.<KBN 07-12-1983, art. 6> (§ 1. De overschrijdingen bedoeld in de artikelen 22, 1° en 2°, 23, 24, 25, en 26, § 1, 3°, en § 2, zijn enkel toegelaten op voorwaarde dat gedurende een periode van een trimester, gemiddeld niet langer dan 40 uren per week wordt gewerkt.
Die bepaling is eveneens van toepassing op de overschrijdingen begaan in strijd met de bepalingen van deze wet of van andere wetsbepalingen.
De referteperiode van een trimester kan worden verlengd tot ten hoogste een jaar :
- door de Koning;
- door een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- of bij ontstentenis, door het arbeidsreglement (....) <W 1996-07-26/32, art. 38, 015; Inwerkingtreding : onbepaald >
(Ze kan echter enkel worden verlengd door de Koning of door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst indien ze toepasselijk is op nachtarbeiders. Voor de toepassing van dit lid dient onder nachtarbeider te worden verstaan, diegene die gewoonlijk tewerkgesteld wordt in een arbeidsregeling bedoeld in artikel 38, § 4.) <W 1998-12-04/31, art. 5, 1°, 019; Inwerkingtreding : 27-12-1998>
In geval van toepassing van de door artikel 20bis bepaalde afwijking, is de periode bedoeld in het eerste lid, voor de toepassing van de artikelen 25 en 26, dezelfde als de periode vastgesteld door de collectieve arbeidsovereenkomst of het arbeidsreglement.
Om dit gemiddelde te berekenen, wordt geen rekening gehouden met de overschrijdingen van de in de artikelen 19 en 20 vastgestelde grenzen die voortvloeien uit de toepassing [2 van de artikelen 25bis en]2 26, § 1, 1° en 2°.
De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen, alsmede door of krachtens een collectieve arbeidsovereenkomst, de periodes van schorsing van de uitvoering van de arbeidsovereenkomst bepaald in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en de rustdagen toegekend met toepassing van artikel 29, § 4, van deze wet, gelden als arbeidsduur voor de berekening van de gemiddelde arbeidsduur, bedoeld in het eerste lid.
[1 Achtste lid opgeheven.]1
Onder trimester in de zin van dit artikel wordt verstaan de periode gedekt door de uitbetalingen waarvan de sluitingsdag in eenzelfde kalenderkwartaal is gelegen.) <W 1994-12-21/31, art. 79, 011; Inwerkingtreding : 02-01-1995>
[1 § 1bis. [2 In de loop van de in paragraaf 1 bedoelde referteperiode mag op geen enkel ogenblik de totale duur van de verrichte arbeid de toegelaten gemiddelde arbeidsduur over dezelfde referteperiode, vermenigvuldigd met het aantal weken of delen van een week die reeds in deze referteperiode verlopen zijn, overschrijden met meer dan 143 uren.
Een collectieve arbeidsovereenkomst die door de Koning algemeen verbindend verklaard is, kan die grens van 143 uren verhogen.
[3 ...]3.]2]1
§ 2. De bij artikel 22, 3°, bedoelde overschrijdingen zijn enkel toegelaten op voorwaarde dat de inhaalrust die overeenstemt met de overschrijdingen van de bij artikel 19 vastgestelde grens van de wekelijkse arbeidsduur, toegekend worden binnen dertien weken die volgen op die overschrijdingen.
§ 2bis. [1 Op vraag van de werknemer worden 91 uren per kalenderjaar, gepresteerd overeenkomstig artikel 25 of artikel 26, § 1, 3°, niet aangerekend bij de berekening van het gemiddelde bedoeld in paragraaf 1 en niet in aanmerking genomen voor de naleving van de grens bedoeld bij paragraaf 1bis.
De werknemer moet deze vraag gesteld hebben nog voor de betaalperiode gedurende welke de prestaties werden verricht, verlopen is.
Deze 91 uren kunnen worden verhoogd tot 130 uren of tot 143 uren volgens de procedures vastgesteld door de Koning. In het kader van deze procedures kan de Koning toelaten om af te wijken van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen. Bij de toepassing van deze procedures, zal bijzondere aandacht besteed worden aan de werkgelegenheid, de gezondheid en veiligheid van de werknemers en de kwaliteit van de arbeid.]1
§ 3. (In geval van toepassing van de artikelen 25 en 26, § 2, en voor zover er niet gelijktijdig gebruik wordt gemaakt van de afwijking bedoeld bij artikel 20bis, mag het gemiddelde over de bij paragraaf 1 bepaalde periode overschreden worden ten belope van 65 uren of met een bij de Koning vastgesteld hoger aantal uren, op voorwaarde dat de inhaalrust toegekend wordt binnen drie maanden of binnen een door de Koning vastgestelde langere periode, volgend op de bij § 1 bedoelde periode waarin de overschrijding is gebeurd). <W 1985-01-22/30, art. 80, 002>
```

### labour-act-1971 p-b1b2620b0375fa0dd3c87764 (cited by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a, lk-ee8be655-010c-4ce4-8927-636e8c204e33)

```text
[1 Ingeval een hoger maximum dan 65 uren werd vastgesteld op grond van het vorige lid, kan de Koning de grens vastgesteld in paragraaf 1bis verhogen.]1
De inhaalrust moet worden toegekend naar rata van een volledige rustdag per overschrijding die de bij artikel 19 vastgestelde dagelijkse arbeidsduur bereikt. Zij moet samenvallen met een dag waarop de werknemer normaal zou hebben gewerkt indien hij in toepassing van dit artikel geen inhaalrust had genoten en telt als arbeidstijd voor de berekening van het bij § 1 bedoelde gemiddelde.
In de gevallen waarin zij niet binnen de bij het eerste lid bedoelde periode kan worden toegekend (wegens het bepaalde in het derde lid), wordt de inhaalrust toegekend binnen drie maanden die volgen op het einde van de periode waarin de inhaalrust niet kon worden toegekend. Indien de duur van deze laatste periode evenwel zes maanden overschrijdt, wordt de inhaalrust niet meer toegekend. <W 2005-07-03/46, art. 16, 024; Inwerkingtreding : 19-07-2005>
----------
(1)<W 2013-08-17/26, art. 3, 035; Inwerkingtreding : 01-10-2013 (zie KB 2013-09-11/02, art. 8). Overgangsbepalingen: art. 4>
(2)<W 2017-03-05/03, art. 5, 038; Inwerkingtreding : 01-02-2017>
(3)<W 2026-05-18/09, art. 3, 051; Inwerkingtreding : 01-04-2026>
```

### labour-act-1971 p-46e096d631cc5f1c5a58fbb5 (context by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6)

```text
Art. 26ter. (opgeheven) <W 1996-07-26/32, art. 39, 015; Inwerkingtreding : onbepaald >
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-591fc85f3c2105a6185b3e34 (cited by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-61a7956c-991d-45d2-91b6-ec2778742ca5, lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d, lk-9e97f20c-5644-46dd-b312-06e58f04057b, lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a, lk-caec6365-8166-4c80-b551-83772d65952b, lk-ee8be655-010c-4ce4-8927-636e8c204e33)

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
Numac : 2015012066
2015012066
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-cf7e33d11324c9a35fd44088 (cited by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-61a7956c-991d-45d2-91b6-ec2778742ca5, lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d, lk-9e97f20c-5644-46dd-b312-06e58f04057b, lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a, lk-caec6365-8166-4c80-b551-83772d65952b, lk-ee8be655-010c-4ce4-8927-636e8c204e33)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
10 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-5149cec3fcd17412981dd2ce (cited by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-61a7956c-991d-45d2-91b6-ec2778742ca5, lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d, lk-9e97f20c-5644-46dd-b312-06e58f04057b, lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a, lk-caec6365-8166-4c80-b551-83772d65952b, lk-ee8be655-010c-4ce4-8927-636e8c204e33)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-3550dab3ca1ccd0acbd60be7 (cited by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-61a7956c-991d-45d2-91b6-ec2778742ca5, lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d, lk-9e97f20c-5644-46dd-b312-06e58f04057b, lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a, lk-caec6365-8166-4c80-b551-83772d65952b, lk-ee8be655-010c-4ce4-8927-636e8c204e33)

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
Modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf
(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123050/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-f193eaf0f2bf28465df842aa (context by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-61a7956c-991d-45d2-91b6-ec2778742ca5, lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d, lk-9e97f20c-5644-46dd-b312-06e58f04057b, lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a, lk-caec6365-8166-4c80-b551-83772d65952b, lk-ee8be655-010c-4ce4-8927-636e8c204e33)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" wordt verstaan : de arbeiders en de arbeidsters.
HOOFDSTUK II. - Doel van de collectieve arbeidsovereenkomst
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-78c6857f57648896d8929002 (context by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-61a7956c-991d-45d2-91b6-ec2778742ca5, lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d, lk-9e97f20c-5644-46dd-b312-06e58f04057b, lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a, lk-caec6365-8166-4c80-b551-83772d65952b, lk-ee8be655-010c-4ce4-8927-636e8c204e33)

```text
Art. 13. In het 2de lid van artikel 4 van de collectieve arbeidsovereenkomst van 27 november 2008 worden de termen "koninklijk besluit van 12 augustus 2008" vervangen door "koninklijk besluit van 12 juli 2009". Deze wijziging treedt in werking op de datum waarop het koninklijk besluit van 12 juli 2009 van kracht wordt.
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-7608da496ba98b97c7b804da (cited by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-61a7956c-991d-45d2-91b6-ec2778742ca5, lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d, lk-9e97f20c-5644-46dd-b312-06e58f04057b, lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a, lk-caec6365-8166-4c80-b551-83772d65952b, lk-ee8be655-010c-4ce4-8927-636e8c204e33)

```text
Art. 14. § 1. Deze collectieve arbeidsovereenkomst is gesloten voor een onbepaalde duur. Ze treedt in werking op 1 januari 2014. Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-901c244c7e09e0ba09998904 (context by lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6, lk-61a7956c-991d-45d2-91b6-ec2778742ca5, lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d, lk-9e97f20c-5644-46dd-b312-06e58f04057b, lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a, lk-caec6365-8166-4c80-b551-83772d65952b, lk-ee8be655-010c-4ce4-8927-636e8c204e33)

```text
§ 2. Artikel 12 van deze collectieve arbeidsovereenkomst treedt in werking op hetzelfde ogenblik als de collectieve arbeidsovereenkomst over de procedureregels en de bijzondere voorwaarden voor de tewerkstelling op zaterdag van studenten die bouwonderwijs volgen.
```

### pc124-cao-2014-12-04-constructiv-information p-49e3783bc0fd7a36fd0bd49f (cited by lk-5c5995e8-9851-4725-b652-e0c9cc0cd6d6, lk-eea45eb7-203b-4829-be69-59c1fa108c52)

```text
Artikel 3. De in artikel 1 bedoelde ondernemingen Article 3. Les entreprises visées à l'article 1 ne
moeten voor de in artikel 2 bedoelde werken geen doivent pas adresser de déclaration spécifique au
specifieke aangifte verrichten aan het navb-cnac navb-cnac Constructiv pour les travaux visés à
Constructiv. l'article 2.
Navb-cnac Constructiv haalt de nodige inlichtingen Navb-cnac Constructiv obtient les informations
uit de in artikel 2 bedoelde aangiftes aan de RSZ. nécessaires des déclarations visées à l'article 2
adressées à I'ONSS.
Het eerste en tweede lid van dit artikel gelden Les premier et deuxième alinéas du présent article
eveneens voor de werken die de in artikel 1 valent également pour les travaux qu'exécutent les
bedoelde ondernemingen uitvoeren, maar entreprises visées à l'article 1 mais pour lesquels
waarvoor de verplichting om ze aan de RSZ aan te l'obligation de les déclarer à I'ONSS incombe à
geven, berust bij een onderneming die niet une entreprise qui n'est pas visée à l'article 1.
bedoeld is in artikel 1.
Informatieplicht navb -- CAO - 04/12/2014 - CCT - Obligation d'information cnac - 1
```

### pc124-cao-2014-12-04-constructiv-information p-11acb159fefcaa078e9b978a (cited by lk-5c5995e8-9851-4725-b652-e0c9cc0cd6d6, lk-eea45eb7-203b-4829-be69-59c1fa108c52)

```text
Artikel 4. § 1. Indien de in artikel 2 bedoelde Article 4. § 1. Si les travaux visés à l'article 2
werken aan de RSZ moeten aangegeven worden doivent être déclarés à I'ONSS par une entreprise
door een onderneming bedoeld in artikel 1, moet visée à l'article 1, cette entreprise doit mettre à
deze onderneming een kopie van de aangifte op disposition une copie de la déclaration à un endroit
een voor het personeel en andere facilement accessible au personnel et aux autres
belanghebbenden gemakkelijk toegankelijke plek personnes intéressées sur le chantier du début à la
op de bouwplaats ter beschikking stellen vanaf de fin des travaux.
aanvang tot het einde van de werken.
```

### pc124-cao-2014-12-04-constructiv-information p-d06bdd954ff94ba353c9ddfd (cited by lk-5c5995e8-9851-4725-b652-e0c9cc0cd6d6, lk-eea45eb7-203b-4829-be69-59c1fa108c52)

```text
§ 2. Indien de in artikel 2 bedoelde werken aan de § 2. Si les travaux visés à l'article 2 doivent être
RSZ moeten aangegeven worden door een déclarés à I'ONSS par une entreprise qui n'est pas
onderneming niet bedoeld in artikel 1, ontvangt de visée à l'article 1, l'entreprise qui est reprise dans
onderneming die in deze aangifte is opgenomen cette déclaration et qui est considérée comme
en die geacht wordt als eerste onderneming première entreprise visée à l'article 1 à effectuer
bedoeld in artikel 1 activiteiten op de bouwplaats des travaux sur le chantier, reçoit une copie de la
uit te voeren, een kopie van de aangifte. De déclaration. L'entreprise qui reçoit cette copie doit
onderneming die deze kopie ontvangt moet ze op la mettre à disposition à un endroit facilement
een voor het personeel en andere accessible au personnel et à d'autres personnes
belanghebbenden gemakkelijk toegankelijke plek intéressées sur le chantier du début à la fin des
op de bouwplaats ter beschikking stellen vanaf de travaux.
aanvang tot het einde van de werken.
ArtikelS. Deze collectieve arbeidsovereenkomst Article 5. La présente convention collective de
treedt in werking op 1 januari 2014. Zij vervangt de travail entre en vigueur le 1er janvier 2014. Elle
cao van 13 oktober 2011 betreffende de remplace la CCT du 13 octobre 2011 concernant
meldingsplicht aan het navb-cnac Constructiv l'obligation d'information au navb-cnac Constructiv
(registratienummer: 106853/CO/1240000). (numéro d'enregistrement: 106853/CO/1240000).
Zij wordt gesloten voor een onbepaalde duur met Elle est conclue pour une durée indéterminée,
dien verstande dat ze te allen tijde kan worden étant entendu qu'elle peut, en tout temps, être
aangepast aan bepalingen van andere in het mise en concordance avec les dispositions
```

### pc124-cao-2014-12-04-constructiv-information p-ddb5190661feb992fb852c09 (context by lk-5c5995e8-9851-4725-b652-e0c9cc0cd6d6, lk-eea45eb7-203b-4829-be69-59c1fa108c52)

```text
Paritair Comité voor het Bouwbedrijf besloten d'autres conventions collectives de travail conclues
cao's. au sein de la Commission paritaire de la
construction.
Zij kan door één der partijen worden opgezegd met. Elle peut être dénoncée par une des parties,
in achtneming van een opzeggingstermijn van zes moyennant un préavis de six mois. La
maanden. De opzegging wordt betekend bij dénonciation est signifiée par lettre recommandée,
aangetekend schrijven, gericht aan de Voorzitter adressée au Président de la Commission paritaire
van het Paritair Comité voor het bouwbedrijf. de la construction.
Informatieplicht navb -- CAO - 04/12/2014 - CCT - Obligation d'information cnac - 2
```

### pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02 p-7ba75ebf40ea0441b04147cf (cited by lk-5c5995e8-9851-4725-b652-e0c9cc0cd6d6, lk-eea45eb7-203b-4829-be69-59c1fa108c52)

```text
47434 MONITEUR BELGE — 24.07.2015 — BELGISCH STAATSBLAD
LOIS, DECRETS, ORDONNANCES ET REGLEMENTS
WETTEN, DECRETEN, ORDONNANTIES EN VERORDENINGEN
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[2015/202795] [2015/202795]
2 JUILLET 2015. — Arrêté royal rendant obligatoire la convention 2 JULI 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 4 décembre 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 4 decem-
Commission paritaire de la construction, relative à l’obligation ber 2014, gesloten in het Paritair Comité voor het bouwbedrijf,
d’information au navb-cnac Constructiv (1) betreffende de informatieplicht aan het navb-cnac Constructiv (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02 p-ff217e74da140f6296ab797e (context by lk-5c5995e8-9851-4725-b652-e0c9cc0cd6d6, lk-eea45eb7-203b-4829-be69-59c1fa108c52)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02 p-6ea4fdf2b9c82d291cf79b68 (cited by lk-5c5995e8-9851-4725-b652-e0c9cc0cd6d6, lk-eea45eb7-203b-4829-be69-59c1fa108c52)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 4 décembre 2014, reprise en annexe, conclue au sein de la overgenomen collectieve arbeidsovereenkomst van 4 december 2014,
Commission paritaire de la construction, relative à l’obligation d’infor- gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de
mation au navb-cnac Constructiv. informatieplicht aan het navb-cnac Constructiv.
```

### pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02 p-7ccebcd5dbe423674f3b8282 (cited by lk-5c5995e8-9851-4725-b652-e0c9cc0cd6d6, lk-eea45eb7-203b-4829-be69-59c1fa108c52)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 2 juillet 2015. Gegeven te Brussel, 2 juli 2015.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 4 décembre 2014 Collectieve arbeidsovereenkomst van 4 december 2014
Obligation d’information au navb-cnac Constructiv Informatieplicht aan het navb-cnac Constructiv
(Convention enregistrée le 3 mars 2014 (Overeenkomst geregistreerd op 3 maart 2015
sous le numéro 125599/CO/124) onder het nummer 125599/CO/124)
```

### pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02 p-11165624951941b44d645cb9 (context by lk-5c5995e8-9851-4725-b652-e0c9cc0cd6d6, lk-eea45eb7-203b-4829-be69-59c1fa108c52)

```text
Article 1er. La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs et ouvriers des entreprises relevant de la compétence op de werkgevers en de arbeiders van de ondernemingen die onder de
de la Commission paritaire de la construction. bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteren.
On entend par ″ouvriers″ : les ouvriers et les ouvrières. Onder ″arbeiders″ wordt verstaan : de arbeiders en de arbeidsters.
```

### pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02 p-d0713ea55d7d908069395d93 (context by lk-5c5995e8-9851-4725-b652-e0c9cc0cd6d6, lk-eea45eb7-203b-4829-be69-59c1fa108c52)

```text
§ 2. Si les travaux visés à l’article 2 doivent être déclarés à l’ONSS par § 2. Indien de in artikel 2 bedoelde werken aan de RSZ moeten
une entreprise qui n’est pas visée à l’article 1er, l’entreprise qui est aangegeven worden door een onderneming niet bedoeld in artikel 1,
reprise dans cette déclaration et qui est considérée comme première ontvangt de onderneming die in deze aangifte is opgenomen en die
entreprise visée à l’article 1er à effectuer des travaux sur le chantier, geacht wordt als eerste onderneming bedoeld in artikel 1 activiteiten op
reçoit une copie de la déclaration. L’entreprise qui reçoit cette copie doit de bouwplaats uit te voeren, een kopie van de aangifte. De onderne-
la mettre à disposition à un endroit facilement accessible au personnel ming die deze kopie ontvangt moet ze op een voor het personeel en
et à d’autres personnes intéressées sur le chantier du début à la fin des andere belanghebbenden gemakkelijk toegankelijke plek op de bouw-
travaux. plaats ter beschikking stellen vanaf de aanvang tot het einde van de
werken.
```

### pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02 p-6ce0389b7c74ff4fc1a575dd (cited by lk-5c5995e8-9851-4725-b652-e0c9cc0cd6d6, lk-eea45eb7-203b-4829-be69-59c1fa108c52)

```text
Art. 5. La présente convention collective de travail entre en vigueur Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking
le 1er janvier 2014. Elle remplace la convention collective de travail op 1 januari 2014. Zij vervangt de collectieve arbeidsovereenkomst
du 13 octobre 2011 concernant l’obligation d’information au navb-cnac van 13 oktober 2011 betreffende de meldingsplicht aan het navb-cnac
Constructiv (numéro d’enregistrement : 106853/CO/124). Constructiv (registratienummer : 106853/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde duur met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeids-
Commission paritaire de la construction. overeenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 2 juillet 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
2 juli 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
*
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[2015/202787] [2015/202787]
```

### pc124-cao-2014-12-04-constructiv-information-binding-royal-decree-2015-07-02 p-33ba2d775932c651921f40af (context by lk-5c5995e8-9851-4725-b652-e0c9cc0cd6d6, lk-eea45eb7-203b-4829-be69-59c1fa108c52)

```text
2 JUILLET 2015. — Arrêté royal rendant obligatoire la convention 2 JULI 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 4 décembre 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 4 decem-
Commission paritaire de la construction, modifiant la convention ber 2014, gesloten in het Paritair Comité voor het bouwbedrijf, tot
collective de travail du 29 janvier 2004 organisant le statut des wijziging van de collectieve arbeidsovereenkomst van
délégations syndicales (1) 29 januari 2004 betreffende het statuut van de syndicale afvaardi-
gingen (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-cao-2014-06-12-working-time-organisation p-b504ace78b675cc9a7849805 (context by lk-61a7956c-991d-45d2-91b6-ec2778742ca5)

```text
l'entreprise
Cette convention d'adhésion dûment complétée, datée et signée doit être envoyée
en double exemplaire (original et copie certifiée conforme par l'employeur), pour
approbation par le Comité restreint de la Commission paritaire de la Construction,
au:
Président de la Commission paritaire de la Construction
Fonds de Sécurité d'Existence des Ouvriers de la Construction
Rue Royale 132 bte 1
1000 Bruxelles
```

### pc124-cao-2014-06-12-working-time-organisation p-947f30e4948809623f756d17 (cited by lk-61a7956c-991d-45d2-91b6-ec2778742ca5)

```text
Article 1 er. Cette convention collective de travail est conclue entre:
• L'entreprise •
- domicile ou siège social :
- code postal • commune •
- téléphone •
- numéro d'immatriculation à l'O.N.S.S. •
- occupant travailleurs (ouvriers et employés) au 30 juin de.
l'année précédant celle de l'adhésion.
- représentée par
(nom et fonction)
et les organisations représentatives des travailleurs suivantes: 2
- La C.S.C. Bâtiment et Industrie, représentée par
(nom et fonction)
- La Centrale Générale, représentée par
(nom et fonction)
- La C.G.S.L.B., représentée par
(nom et fonction)
Date de la conclusion de la convention d'adhésion dans l'entreprise.
2 Cette convention doit être signée par un représentant de chacune des organisations syndicales
siégeant dans la Commission paritaire de la Construction qui sont représentées au sein de la délégation
```

### pc124-cao-2014-06-12-working-time-organisation p-f625b53adbfc599f8cf51b9d (cited by lk-61a7956c-991d-45d2-91b6-ec2778742ca5)

```text
syndicale de l'entreprise. A défaut de délégation syndicale, la convention doit être signée par un
représentant d'au moins deux organisations syndicales siégeant au sein de la Commission paritaire de
la construction et qui sont les plus représentatives du personnel ouvrier de l'entreprise.
......... . 4›.-....zemezofflezereeemeeze. Amegemareye-ezeze effleerdevereed.." ....feWeeelea
```

### pc124-cao-2014-06-12-working-time-organisation p-a72fc973e826775bfaeb421e (context by lk-61a7956c-991d-45d2-91b6-ec2778742ca5)

```text
Article 2. Cette convention est applicable à l'employeur et aux ouvriers de
l'entreprise visée à l'article 1er.
```

### pc124-cao-2014-06-12-working-time-organisation p-22bff2fb6029b164e38a19ea (cited by lk-61a7956c-991d-45d2-91b6-ec2778742ca5)

```text
artikel 7, paragraaf 3, bezorgt de werkgever een l'article 7, paragraphe 3, l'employeur remet à la
kopie van de behoorlijk ingevulde collectieve délégation syndicale une copie de la convention
toetredingsovereenkomst aan de vakbondsaf- collective d'adhésion dûment complétée.
vaardiging.
De collectieve toetredingsovereenkomst wordt La convention collective d'adhésion est signée par
getekend door de werkgever en een l'employeur et par un représentant de chacune des
vertegenwoordiger van elk van de vakorganisaties organisations syndicales siégeant au sein de la
die zitting hebben in het Paritair Comité voor het Commission paritaire de la construction et
Bouwbedrijf en die vertegenwoordigd zijn in de représentées au sein de la délégation syndicale de
vakbondsafvaardiging van de onderneming. l'entreprise.
Bij ontstentenis van een vakbondsafvaardiging in A défaut de délégation syndicale dans l'entreprise,
de onderneming, wordt de bij lid 1 bedoelde la convention visée à l'alinéa 1 er est signée par
overeenkomst getekend door de werkgever en een l'employeur et par un représentant d'au moins deux
vertegenwoordiger van minstens twee organisations syndicales qui siègent au sein de la
vakorganisaties die zitting hebben in het Paritair Commission paritaire de la construction et qui sont
Comité voor het Bouwbedrijf en die het meest les plus représentatives du personnel ouvrier de
representatief zijn voor het arbeiderspersoneel van l'entreprise.
de onderneming.
```

### pc124-cao-2014-06-12-working-time-organisation p-36d2b6d503811a773a397f8c (context by lk-61a7956c-991d-45d2-91b6-ec2778742ca5)

```text
§ 2. De werkgever stuurt de overeenkomstig de § 2. L'employeur communique au Président de la
bepalingen van lid 1 en 2 van paragraaf 1 Commission paritaire de la construction la
ondertekende collectieve toetredingsovereenkomst convention collective d'adhésion signée confor-
naar de Voorzitter van het Paritair Comité voor het mément aux dispositions des alinéas 2 et 3 du
Bouwbedrijf. Deze overeenkomst wordt in twee paragraphe 1 er. Cette convention est communiquée
exemplaren opgestuurd, waarbij de kopie door de en double exemplaire, la copie étant certifiée
werkgever voor eensluidend met het origineel is conforme à l'original par l'employeur.
verklaard.
```

### pc124-cao-2014-06-12-working-time-organisation p-62e7e8e2ccfe2933185c0027 (context by lk-61a7956c-991d-45d2-91b6-ec2778742ca5, lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d, lk-9e97f20c-5644-46dd-b312-06e58f04057b, lk-caec6365-8166-4c80-b551-83772d65952b, lk-ee8be655-010c-4ce4-8927-636e8c204e33)

```text
Artikel 13. ln het 2de lid van artikel 4 van de cao Article 13. Au 2ème alinéa de l'article 4 de la CCT
van 27 november 2008 worden de termen du 27 novembre 2008, les termes «arrêté royal du
`koninklijk besluit van 12 augustus 2008' vervangen 12 août 2008» sont remplacés par «arrêté royal du
door `koninklijk besluit van 12 juli 2009'. Deze 12 juillet 2009». Cette modification entre en vigueur
wijziging treedt in werking op de datum waarop het à la date d'entrée en vigueur de l'arrêté royal du 12
koninklijk besluit van 12 juli 2009 van kracht wordt. juillet 2009.
Hoofdstuk 6 — Geldigheidsduur Chapitre 6 — Durée de validité
```

### pc124-cao-2014-06-12-working-time-organisation p-8f9a966615213d70d76ebe81 (cited by lk-61a7956c-991d-45d2-91b6-ec2778742ca5, lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d, lk-9e97f20c-5644-46dd-b312-06e58f04057b, lk-caec6365-8166-4c80-b551-83772d65952b, lk-ee8be655-010c-4ce4-8927-636e8c204e33)

```text
Artikel 14. § 1. Deze CAO is gesloten voor een Article 14. § 1. Cette CCT est conclue pour une
onbepaalde duur. Ze treedt in werking op 1 januari durée indéterminée. Elle entre en vigueur le
2014. Zij kan door één der partijen worden 1er janvier 2014. Elle peut être dénoncée par l'une
opgezegd met in achtneming van een des parties, moyennant un préavis de six mois,
qpzeggingstermijn van zes maanden. De signifié par lettre recommandée au Président de la
opzegging wordt betekend bij aangetekend Commission paritaire de la construction.
schrijven, gericht aan de Voorzitter van het Paritair
Comité voor het Bouwbedrijf.
```

### pc124-cao-2023-06-26-training-employment p-283e85980cab99394e63c678 (context by lk-63c980e7-bc52-41cc-9b94-653dd26fd52c, lk-737b051b-8de5-4804-84c8-c66cc06bf473)

```text
Artikel 15. Het Beheerscomité bedoeld in artikel 23 Article 15. Le Comité de gestion prévu à l'article 23
van de statuten van Constructiv bepaalt, zo nodig, des statuts de Constructiv détermine, si nécessaire,
• wat bedoeld wordt onder "jongere die met • ce qu'il y a lieu d'entendre par "jeune qui a
succes een alternerende opleiding heeft terminé avec succès une formation en
voltooid", alternance",
• aanvullende praktische modaliteiten voor de • des modalités pratiques complémentaires pour
betaling van de door artikelen 11 tot 14 van le paiement des primes définies aux articles 11
deze overeenkomst bepaalde premies. à 14 de cette convention.
Deze premies worden binnen de grenzen van de Ces primes sont payées dans les limites des
beschikbare middelen van Constructiv uitbetaald. disponibilités budgétaires de Constructiv.
Hoofdstuk 3. Andere maatregelen Chapitre 3. Autres dispositifs
Artikel16. De regimes van alternerende opleiding Article 16. Les régimes de formation en alternance
ontwikkeld door de gemeenschappen en gewesten organisés par les communautés et les régions et
en erkend op basis van artikel 2, § 3 van deze reconnus sur la base de l'article 2, § 3 de cette
overeenkomst beletten niet dat andere regelingen of convention ne font pas obstacle à l'application par
instrumenten ter bevordering van de opleiding en de les entreprises visées à l'article 1er d'autres régimes
tewerkstelling van jongeren die aan de deeltijdse ou instruments en faveur de l'emploi et de la
leerplicht zijn onderworpen, worden toegepast door formation des jeunes soumis à l'obligation scolaire
de ondernemingen bedoeld in artikel 1. à temps partiel.
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi -6
```

### pc124-cao-2023-06-26-training-employment p-111b0a2835a309c10601b91a (cited by lk-63c980e7-bc52-41cc-9b94-653dd26fd52c)

```text
Het verdient aanbeveling dat die andere stelsels of II est recommandé que ces autres régimes ou
instrumenten ter bevordering van de opleiding en de instruments en faveur de l'emploi et de la formation
tewerkstelling van jongeren voldoen aan de des jeunes rencontrent les objectifs fixés dans le
doelstellingen die in het sectoraal referentiekader cadre de référence sectoriel.
zijn vastgelegd.
Titel III. Opleidings- en Titre III. Régimes de formation et
tewerkstellingsregelingen voor d'emploi des ouvriers
arbeiders
Hoofdstuk 1. Algemene bepalingen Chapitre 1er. Dispositions générales
Artikel17. § 1. In de ondernemingen bedoeld in Article 17. § 1er. Dans les entreprises visées à
artikel t van deze overeenkomst die minstens 20 l'article 1er de cette convention qui occupent au
werknemers tewerkstellen, wordt het individueel moins 20 travailleurs, le droit individuel à la
recht op opleiding, ingevoerd door hoofdstuk 12 van formation, instauré par le Chapitre 12 de la loi du 3
de wet van 3 oktober 2022 houdende diverse
octobre 2022 portant des dispositions diverses
arbeidsbepalingen, toegepast overeenkomstig de
relatives au travail, est mis en œuvre
bepalingen van deze titellil.
conformément aux dispositions de ce Titre III.
Om te bepalen of de onderneming bedoeld in artikel Pour déterminer si l'entreprise visée à l'article 1er
```

### pc124-cao-2023-06-26-training-employment p-1f69a1b81527a627d3ce11ab (cited by lk-63c980e7-bc52-41cc-9b94-653dd26fd52c, lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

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

### pc124-cao-2023-06-26-training-employment p-50c3905ee5bfae91ddbb233f (cited by lk-63c980e7-bc52-41cc-9b94-653dd26fd52c, lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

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

### pc124-cao-2014-06-12-working-time-organisation p-3ba6f49fd6a07bba27b9ac7d (cited by lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d, lk-9e97f20c-5644-46dd-b312-06e58f04057b, lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
wanneer de vrije keuze van de arbeider niet wordt d'intervenir auprès de l'employeur si la liberté de
gerespecteerd, bij de werkgever tussen te komen. choix de l'ouvrier n'est pas respectée.
```

### pc124-cao-2014-06-12-working-time-organisation p-d447cf6b7daa9813f1402742 (cited by lk-6c05e5c3-b61b-4f1a-b156-03d38f59fb8d, lk-9e97f20c-5644-46dd-b312-06e58f04057b, lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Artikel 6 § 1. In uitvoering van artikel 26bis van de Article 6 § ler. En exécution de l'article 26bis de la
arbeidswet van 16 maart 1971, wordt de inhaalpe- loi du 16 mars 1971 sur le travail, la période de
riode voor de overschrijdingen van de arbeidsduur récupération des dépassements de la durée du
op één jaar gebracht. travail est portée à une année.
De inhaalperiode van één jaar wordt vastgesteld La période annuelle de récupération est fixée du
van 1 april tot 31 maart. 1 er avril au 31 mars.
```

### pc124-cao-2023-06-26-training-employment p-d7d4bc7190bf0c91070f635d (context by lk-737b051b-8de5-4804-84c8-c66cc06bf473)

```text
§ 3. Wanneer een jongere met succes een § 3. Lorsqu'un jeune ayant terminé avec succès
alternerende opleiding heeft voltooid die voldoet une formation en alternance répondant aux
aan de voorwaarden bedoeld bij paragraaf 1 van dit conditions prévues par le paragraphe 1er de cet
artikel wordt aangeworven in een onderneming article est embauché dans une entreprise visée à
bedoeld bij artikel 1 van deze overeenkomst in het l'article 1er de cette convention dans le cadre d'une
kader van een bouwingroeibaanovereenkomst convention d'emploi-tremplin construction (ETC),
(BIB), zoals bepaald bij Hoofdstuk 5 van de cao van telle que définie par le Chapitre 5 de la CCT du 26
26 juni 2023 over de duurzame beroepsintegratie, juin 2023 relative à l'insertion durable, réinsertion et
herintegratie en opleiding van risicogroepen, dan formation professionnelle des groupes à risque, la
wordt de aanmoedigingspremie bepaald bij artikel prime d'encouragement prévue par l'article 11 de
11 van deze overeenkomst hem door Constructiv cette convention lui est octroyée par Constructiv.
toegekend.
Wanneer aan deze voorwaarden is voldaan, wordt Lorsque ces conditions sont réunies, la prime est
de premie ten vroegste betaald aan het einde van payée au plus tôt à la fin du premier trimestre
het eerste kwartaal dat volgt op de aanwerving in suivant l'engagement dans le cadre d'un ETC.
het kader van een BIB.
```

### pc124-cao-2023-06-26-training-employment p-0f3eed337f04bd3aa4ff9d02 (cited by lk-737b051b-8de5-4804-84c8-c66cc06bf473)

```text
Artikel 14. Na een jaar tewerkstelling in het kader Article 14. Après un an d'occupation dans le cadre
van de bouwingroeibaanregeling (BIB-regeling) du régime de l'emploi-tremplin construction (ETC),
wordt ook een aanvullende premie toegekend aan une prime complémentaire est également accordée
de jongere die een premie genoot overeenkomstig au jeune qui a bénéficié d'une prime conformément
```

### pc124-cao-2023-06-26-training-employment p-89fee623eeb0e1e808d5d714 (cited by lk-737b051b-8de5-4804-84c8-c66cc06bf473)

```text
artikel 13 van deze overeenkomst. Deze à l'article 13 de cette convention. Cette prime
aanvullende premie wordt bepaald door de complémentaire est déterminée par les dispositions
bepalingen van Hoofdstuk 5 van de cao van 26 juni du Chapitre 5 de la CCT du 26 juin 2023 relative à
2023 over de duurzame beroepsintegratie, l'insertion durable, réinsertion et formation
herintegratie en opleiding van risicogroepen. professionnelle des groupes à risque.
```

### pc124-cao-2023-06-26-risk-groups p-5548ed66abf404f0b8428dbc (context by lk-737b051b-8de5-4804-84c8-c66cc06bf473, lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

```text
Artikel 26. Uiterlijk op het einde van de 6de maand, Article 26. Au plus tard à la fin du 6éme mois,
zal de werkgever een functionneringsgesprek met l'employeur aura un entretien de fonctionnement
de jonge arbeider hebben op basis van een model avec le jeune ouvrier sur la base d'un modèle établi
dat door Constructiv werd opgesteld. par Constructiv.
```

### pc124-cao-2023-06-26-risk-groups p-43ad716e96479a11d93bdd36 (cited by lk-737b051b-8de5-4804-84c8-c66cc06bf473, lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

```text
Artikel 27. Voor zover de overeenkomst bedoeld Article 27. Pour autant que le contrat visé à l'article
bij artikel 12 van deze collectieve 12 de cette convention collective de travail ait été
arbeidsovereenkomst, afgesloten wordt tussen 1 conclu entre le L" janvier 2023 et le 31 décembre
januari 2023 en 31 december 2024, geniet de 2024, l'employeur bénéficie d'une prime de
werkgevervan een premie van € 1000,00 per jonge 1.000,00 € par jeune ouvrier répondant aux
arbeider die de voorwaarden bepaald door artikel conditions fixées par l'article 13 de cette
13 van deze collectieve arbeidsovereenkomst convention collective de travail.
vervult.
Deze premie wordt ten vroegste betaald in de loop Cette prime est payée, au plus tôt dans le courant
van de 7de maand volgend op het afsluiten van de du r= mois qui suit la conclusion du contrat visé
overeenkomst bedoeld bij artikel 12 van deze à l'article 12 de cette convention collective de
Risicogroepen - CAO - 26/06/2023 - CCT - Groupes à risque - 8
collectieve arbeidsovereenkomst, binnen de travail, dans les limites des disponibilités
grenzen van de beschikbare middelen van budgétaires de Constructiv.
Constructiv.
Het Beheerscomité bedoeld in artikel 23 van de Le Comité de gestion prévu à l'article 23 des statuts
statuten van Constructiv bepaalt de de Constructiv détermine les modalités de
betalingsmodaliteiten van deze premie. paiement de cette prime.
Artikel28. Na een jaar tewerkstelling in de regeling Article 28. Après un an d'occupation dans le cadre
van de bouwingroeibaan (BIB), kent Constructiv du régime de l'emploi-tremplin construction (ETC),
```

### pc124-cao-2023-06-26-risk-groups p-b4bf6ce8ecb5e36c7e7c84d8 (cited by lk-737b051b-8de5-4804-84c8-c66cc06bf473, lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

```text
een premie van € 700 toe aan de jongere die een Constructiv octroie une prime de 700 € au jeune
door de gemeenschappen en gewesten qui a suivi et terminé avec succès un régime de
georganiseerde alternerende opleiding heeft formation en alternance organisé par les
gevolgd en met succes heeft voltooid, die door het communautés et les régions qui a été reconnu par
in artikel 23 van de statuten van Constructiv le Comité de gestion prévu à l'article 23 des statuts
bedoelde Beheerscomité is erkend en die daarna de Constructiv et qui a ensuite été embauché dans
werd aangeworven door een onderneming une entreprise visée à l'article 1er de cette
bedoeld bij artikel1 van deze overeenkomst in het convention dans le cadre d'une convention
kader van een bouwingroeibaanovereenkomst d'emploi-tremplin construction (ETC).
(BIB).
Het Beheerscomité bedoeld in artikel 23 van de Le Comité de gestion prévu à l'article 23 des statuts
statuten van Constructiv bepaalt, zo nodig, de de Constructiv détermine, si nécessaire, les
aanvullende praktische modaliteiten voor de modalités pratiques complémentaires pour le
betaling van deze premie." paiement de cette prime
```

### pc124-cao-2023-06-26-risk-groups p-5bb3fc7e19ea5a678ab2894b (cited by lk-737b051b-8de5-4804-84c8-c66cc06bf473)

```text
Artikel 29. De door artikelen 27 en 28 bepaalde Article 29. Les primes définies aux articles 27 et 28
premies worden binnen de grenzen van de sont payées dans les limites des disponibilités
beschikbare middelen van Constructiv uitbetaald. budgétaires de Constructiv.
Hoofdstuk 6 - Algemene steunmaatregel Chapitre 6 - Mesure générale de soutien à
voor alle acties ten bate van de doelgroepen toutes les actions en faveur des groupes
bedoeld in de hoofdstukken 2 tot 5 van deze cibles visés aUK chapitres 2 à 5 de cette
overeenkomst convention
```

### pc124-cao-2023-06-26-risk-groups p-86f75e7dcc79f7413bc9d9f0 (context by lk-737b051b-8de5-4804-84c8-c66cc06bf473)

```text
Artikel 30. § 1. Voor de verwezenlijking van de in Article 30. § L". Pour la réalisation des objectifs
deze overeenkomst beoogde doelstellingen kan visés par cette convention, Constructiv peut
Constructiv bijdragen: intervenir:
0
1 tot de financiering van een specifiek collectief 1° dans le financement d'un programme collectif
steunprogramma ten bate van de spécifique d'aide en faveur des centres de
opleidingscentra; formation;
2° tot het medebeheer en de cofinanciering van 2° dans la cogestion et le cofinancement des
de opleidingsacties verduidelijkt in de actions de formation précisées dans les
samenwerkingsovereenkomsten met de conventions de collaboration avec Ie FOREm,
VDAB, de FOREm, Bruxelles-Formation en het le VDAB, Bruxelles-Formation et le Arbeitsamt;
Arbeitsamt;
3° tot de oprichting van een netwerk van punten 30
dans la création d'un réseau de points de
waar de vraag en het aanbod van rencontre entre l'offre et la demande de main-
arbeidskrachten elkaar kunnen vinden. d'œuvre.
```

### pc124-cao-2025-09-25-risk-groups-extension p-76b22febeb043c218a2e1546 (context by lk-737b051b-8de5-4804-84c8-c66cc06bf473)

```text
de arbeidsters. ouvrières.
Artil<el 2. Deze collectieve arbeidsovereen- Article 2. Cette convention collective de travail
kornst heeft tot doel de geldigheidsduur te a pour objet de prolonger la durée de validité de
verlengen van de collectieve arbeidsovereen- la convention collective de travail du 26 juin
komstvan 26 juni 2023 betreffende de duurzame 2023 relative à l'insertion durable, la réinsertion
beroepsintegratie, herintegratie en opleidingvan et la formation professionnelle des groupes à
nsrcogrcepen (registratienummer: 181718/ risque (numéro d'enregistrement: 181718/CO/
CO/124). De geldigheidsduur van deze collee- 124). La durée de validité de cette convention
tieve arbeidsovereenkomst werd verlengd tot collective de travail a été prolongée jusqu'à la fin
eind 2025 door de collectieve arbeidsovereen- de 2025 par la convention collective de travail du
kornst van 3 juli 2025 houdende verlenglng van 3 juillet 2025 prolongeant certaines conventions
bepaalde collectieve arbeidsovereenkomsten collectives de travail conclues en exécution de
afgesloten in uitvoering van het sectoraal l'accord sectoriel 2023-2024 (numéro d'enre-
akkoord 2023-2024 (registratienummer: gistrement: 194542/CO/124). La présente
194542/CO/124). De huidige collectieve convention collective de travail prolonge la
arbeidsovereenkomst verlengt de geldigheids- durée de validité jusqu'à la fin de 2026.
duur tot eind 2026.
CAO verlenging cao risicogroepen - 25.09.2025 - CCT prolongation CCT groupes à risque - 1
Hoofdstul< 2 - Verlengingsbepaling Chapitre 2 - Disposition de prolongation
```

### pc124-cao-2025-09-25-risk-groups-extension p-24b23a8c81657e7e781024c6 (cited by lk-737b051b-8de5-4804-84c8-c66cc06bf473)

```text
Artikel 3. Artikel 34, 1e lid van de voormelde Article 3.L'article 34, alinéa 1er, de la
collectieve arbeidsovereenkomst van 26 juni convention collective de travail précitée du 26
2023 betreffende de duurzame beroeps- juin 2023 relative à l'insertion durable, la
integratie, herintegratie en opleiding van réinsertion et la formation professionnelle des
risicogroepen, zoals gewijzigd door de groupes à risque, tel que modifié par la
voormelde collectieve arbeidsovereenkomst convention collective de travail précitée du 3
van 3 juli 2025, wordt vervangen door de juillet 2025, est remplacé par le disposition
volgende bepaling: suivante:
"Deze collectieve arbeidsovereenkomst wordt "Cette convention collective de travail est
gesloten voor een bepaalde duur. Zij treedt in conclue pour une durée déterminée. Elle entre
werking op 1 januari 2023 en verstrijkt op 31 en vigueur le 1er janvier 2023 et expire le 31
december 2026." décembre 2026."
Hoofdstul< 3 - Geldigheidsduur Chapitre 3 - Durée de validité
Artlkel 4. Deze collectieve arbeidsovereen- Article 4. Cette convention collective de travail
kornst is gesloten voor een bepaalde duur. Ze est conclue pour une durée déterminée. Elle
treedt in werking op 1 januari 2026 en houdt op entre en vigueur le 'l " janvier 2026 et expire le 31
van kracht te zijn op 31 december 2026. décembre 2026.
CAO verlenging cao risicogroepen - 25.09.2025 - CCT prolongation CCT groupes à risque - 2
```

### pc124-cao-2023-06-26-working-time-organisation p-c5a96c0153c34f6189fde5f2 (context by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Artikel 3. Deze CAO is gesloten onder meer in Article 3. Cette CCT est notamment conclue en
toepassing van de bepalingen van: exécution des dispositions:
II het sectoraal akkoord van 26 juni 2023, Il de l'accord sectoriel du 26 juin 2023,
II de arbeidswet van 16 maart 1971, Il de la loi du 16 mars 1971 sur le travail,
Arbeidstijdorganisatie - CAO - 26/06/20234 - CCT - Organisation du temps de travail - 1
41 de wet van 17 maart 1987 en de collectieve 41 de la loi du 17 mars 1987 et de la convention
arbeidsovereenkomst nr. 42 van 2 juni 1987 collective de travail n° 42 du 2 juin 1987
betreffende de invoering van nieuwe arbeids- relatives à l'instauration de nouveaux régimes
regelingen in de ondernemingen. de travail dans les entreprises.
Hoofdstuk 3 - Wijzigingen van de cao van Chapitre 3 - Modifications à la CCTdu 22
22 december 2005 décembre 2005
```

### pc124-cao-2023-06-26-working-time-organisation p-85244ef82725765788e7f837 (cited by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Artikel 4. Artikel 53bis van de cao van 22 Article 4. L'article 53bis de la CCT du 22 décembre
december 2005 (Arbeidstijdorganisatie), 2005 (Organisation du temps de travail), inséré
ingevoegd bij de cao van 12 juni 2014 par la CCTdu 12 juin 2014 (Modernisation du droit
(Modernisering van het arbeidsrecht en wijziging du travail et modification de différentes CCT
van verschillende CAO's over arbeidstijd- relatives à l'organisation du temps de travail dans
organisatie in de ondernemingen die ressorteren les entreprises qui ressortissent à la Commission
onder het Paritair Comité voor het Bouwbedrijf) paritaire de la construction), est remplacé par la
wordt vervangen door de volgende bepaling: disposition suivante:
"Artikel 53bis. Bij afwijking van artikel4,2° van de "Article 53bis. Par dérogation à l'article 4, 2° de la
wet van 6 april 1960 betreffende de uitvoering loi du 6 avril 1960 concernant l'exécution de
van bouwwerken, is het toegestaan om in de travaux de construction, il est permis dans les
ondernemingen zoals bedoeld in artikel 1 op entreprises visées à l'article I'" d'occuper des
zaterdag studenten te werk te stellen. Deze étudiants le samedi. Cette occupation s'effectue
tewerkstelling heeft plaats overeenkomstig de conformément aux règles relatives à l'occupation
regels betreffende de tewerkstelling van des étudiants, notamment en ce qui concerne la
studenten, meer bepaald met betrekking tot de réglementation de la sécurité. Une CCT distincte
veiligheidsreglementering. Een afzonderlijke CAO détermine les règles de procédure et les
regelt de procedureregels en de bijzondere modalités particulières relatives à cette
voorwaarden voor deze tewerkstelling." occupation."
ArtikelS. Artikel 54 van de cao van 22 december Article 5. L'article 54 de la CCT du 22 décembre
```

### pc124-cao-2023-06-26-working-time-organisation p-05855a55006c11c994b3134c (cited by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
2005 (Arbeidstijdorganisatie), vervangen bij de 2005 (Organisation du temps de travail), remplacé
cao van 8 oktober 2009 (Wijziging van de cao van par la CCT du 8 octobre 2009 (Modification de la
22 december 2005 betreffende de CCTdu 22 décembre 2005 relative à l'organisation
arbeidstijdorganisatie registratienummer du temps de travail - n° d'enregistrement
96322/CO/124) wordt aangevuld met het 96322/CO/124), est complété par l'alinéa
volgende lid: suivant:
"Via een specifieke machtiging kan ook "Moyennant une autorisation spécifique, il peut
afgeweken worden van de verplichte rust op aussi être dérogé au repos obligatoire du samedi
zaterdag voor levering van bouwmaterialen pour la livraison de matériaux de construction (à
(levering stortklaar beton uitgezonderd). De l'exception de la livraison de béton prêt à
specifieke machtiging wordt verleend via dezelfde l'emploi). L'autorisation spécifique est accordée
procedure en onder dezelfde voorwaarden als via la même procédure et aux mêmes conditions
voor de arbeiders die op zaterdag ten dienste que pour les ouvriers qui sont au service de la
staan van het cliënteel, zoals bepaald in het 2e en clientèle le samedi, comme le prévoit les alinéas 2
3e lid van dit artikel. De arbeiders die ten dienste et 3 de cet article. Les ouvriers qui sont au service
staan van het cliënteel op zaterdag en de la clientèle le samedi et qui sont occupés dans
tewerkgesteld in bedrijven, bedoeld in artikel l, des entreprises, visées à l'article l, qui livrent
die effectief op zaterdag leveren, moeten effectivement le samedi, doivent recevoir au
minimaal het loon van categorie II ontvangen." moins le salaire de la catégorie Il.''
Arbeidstijdorganisatie - CAO - 26/06/20234 - CCT - Organisation du temps de travail - 2
```

### pc124-cao-2023-06-26-working-time-organisation p-149e2b740d8f833b8d880bba (context by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Hoofdstuk 4 - Wijziging van de cao van 11 Chapitre 4 - Modification à la CCTdu 11
september 2014 septembre 2014
```

### pc124-cao-2005-12-22-working-time p-1cb175964a2c8a4ba378d5e7 (context by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Artikel 53. De in artikel 8 bedoelde wekelijkse Article 53. La répartition de la durée
arbeidsduur mag worden gespreid over de zes hebdomadaire des prestations de travail visée à
dagen van de week volgens een akkoord tussen l'article 8 peut s'effectuer sur les six jours de la
de werkgever en de vakbondsafvaardiging in de semaine de commun accord entre l'employeur et la
volgende gevallen: délégation syndicale dans les cas suivants:
• werken die worden beïnvloed door de getijden; • les travaux subissant l'influence des marées;
• werken die, wegens hun bijzondere aard, on- • les travaux qui, en raison de leur nature
derhevig zijn aan onderbrekingen van verschil- particulière, subissent des interruptions de
lende duur; durée variable;
• werken die worden uitgevoerd door gespeciali- • les travaux effectués par des équipes
seerde ploegen voor het onderhoud en de her- spécialisées chargées de procéder à l'entretien
stelling van bedrijfsmaterieel. et à la réparation du matériel d'entreprise.
Bij ontstentenis van een vakbondsafvaardiging kan A défaut d'une délégation syndicale, la répartition
de spreiding bedoeld in lid 1 gebeuren volgens een visée à l'alinéa 1 e r s'effectue de commun accord
akkoord tussen de werkgever en de arbeider. entre l'employeur et l'ouvrier.
```

### pc124-cao-2005-12-22-working-time p-6a4a6acde2616fc0174c6872 (cited by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Artikel 54. In akkoord met de arbeider en mits Article 54. Avec l'accord de l'ouvrier et moyennant
machtiging van het Paritair Comité voor het l'autorisation de la Commission paritaire de la
Bouwbedrijf, mag er afgeweken worden van de Construction, il peut être dérogé au repos
verplichte rust op zaterdag voor de arbeider die die obligatoire du samedi pour l'ouvrier au service de
dag ten dienste staat van het cliënteel in de la clientèle ce jour dans les entreprises de négoce
ondernemingen voor de handel in bouwmaterialen. de matériaux de construction.
CAO 22/12/2005 15 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
De aanvraag tôt machtiging moet worden La demande d'autorisation doit être introduite
ingediend bij de voorzitter van net Paritair Comité auprès du président de la Commission paritaire de
voor net Bouwbedrijf door toedoen van een la construction à l'intervention d'une organisation
werkgeversorganisatie die deze collectieve patronale signataire de cette convention collective
arbeidsovereenkomst heeft ondertekend of door de de travail ou directement par l'entreprise
betrokken ondememing rechtstreeks bij middel van intéressée, à l'aide d'un formulaire spécial.
een bijzonder formulier.
De werkman die op zaterdag wordt tewerkgesteld L'ouvrier occupé le samedi a droit à un repos
heeft recht op een inhaalrust waarvan de duur compensatoire d'une durée équivalente aux
gelijk is aan de op zaterdag gepresteerde uren die heures prestées le samedi octroyée un jour fixe
op een vaste dag in de loop van de volgende week dans le courant de la semaine suivante.
wordt toegekend.
```

### pc124-cao-2005-12-22-working-time p-13b09560f1ab1d8787bbded3 (context by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Hoofdstuk 8 - Verlegging van de grenzen Chapitre 8 - Elargissement des limites de
van het begin en het einde van de arbeids- début et de fin de la journée de travail
dag
```

### pc124-cao-2023-06-26-working-time-organisation p-e7ddbc5d0e4d0221750d8750 (context by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Artikel 7. Een artikel 8bis wordt in Hoofdstuk 3 Article 7. Un article 8bis est ajouté dans le
(Specifieke bepalingen voor sectorintreders) van Chapitre 3 (Dispositions spécifiques pour les
de CAO van 12 mei 2022 entrants dans le secteur) de la CCTdu 12 mai 2022
Basisveiligheidsopleidingen toegevoegd. Dit - Formations à la sécurité de base. Cet article est
artikelluidt als volgt: libellé comme suit:
"Artikel 8bis. Voor de studenten die op zaterdag "Article 8bis. Pour les étudiants qui sont occupés
worden tewerkgesteld conform de regels bepaald le samedi conformément aux règles fixées par
door artikel 53bis van de CAO van 22 december l'article 53bis de la CCT du 22 décembre 2005 -
2005 Arbeidstijdorganisatie, moet de Organisation du temps de travail, la formation à la
basisveiligheidsopleiding gevolgd worden binnen sécurité de base doit être suivie par l'étudiant
de 5 werkdagen zoals door bepaald door het de dans les 5 jours de travail tels que déterminés par
arbeidsregime van deze student, onverminderd le régime de travail de cet étudiant, sans préjudice
de bepalingen van het 1<8 van 7 april 2023 des dispositions de l' AR du 7 avril 2023 (formation
(opleiding basisveiligheid tijdelijke en mobiele de base à la sécurité concernant les chantiers
bouwplaatsen)." temporaires et mobiles)."
Hoofdstuk 6 - Geldigheidsduur Chapitre 6 - Dispositions finales
```

### pc124-cao-2023-06-26-working-time-organisation p-d7e5b08b518595318aebcd1b (cited by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Artikel 8. Deze CAO is gesloten voor een Article 8. Cette CCT est conclue pour une durée
onbepaalde duur. Ze treedt in werking op 1 juli indéterminée. Elle entre en vigueur le 1er juillet
2023. Zij kan door één der partijen worden 2023. Elle peut être dénoncée par l'une des
opgezegd met in achtneming van een parties, moyennant un préavis de six mois. La
opzeggingstermijn van zes maanden. De dénonciation est signifiée par lettre
opzegging wordt betekend bij aangetekend recommandée au Président de la Commission
schrijven, gericht aan de Voorzitter van het paritaire de la construction.
Paritair Comité voor het Bouwbedrijf.
Arbeidstijdorganisatie - CAO - 26/06/20234 - CCT - Organisation du temps de travail - 3
```

### pc124-cao-2009-10-08-working-time-amendment p-cbb77b635638f7e296100605 (context by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Artikel 2. Deze overeenkomst heeft tôt doel de CAO Article 2. La présente convention a pour objet de
van 22 december 2005 betreffende de modifier la CCT du 22 décembre 2005 relative à
arbeidstijdorganisatie te wijzigen. l'organisation du temps de travail.
```

### pc124-cao-2009-10-08-working-time-amendment p-185983b95ce1a685f9468f56 (cited by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Artikel 3. Artikel 54 van de voormelde CAO van 22 Article 3. L'article 54 de la CCT du 22 décembre
december 2005 wordt door volgende bepaling 2005 précitée est remplacé par la disposition
vervangen: suivante:
"Artikel 54. In akkoord met de arbeider en mits "Article 54. Avec l'accord de l'ouvrier et moyennant
machtiging van het Paritair Comité voor het l'autorisation de la Commission paritaire de la
Bouwbedrijf, mag er afgeweken worden van de Construction, il peut être dérogé au repos obligatoire
verplichte rust op zaterdag voor de arbeider die die du samedi pour l'ouvrier au service de la clientèle ce
dag ten dienste staat van het cliënteel in de jour dans les entreprises de négoce de matériaux de
ondernemingen voor de handel in bouwmaterialen. construction.
De aanvraag tôt machtiging moet worden ingediend La demande d'autorisation doit être introduite auprès
bij de voorzitter van het Paritair Comité voor het du président de la Commission paritaire de la
Bouwbedrijf door toedoen van een werkgeversorga- construction à l'intervention d'une organisation
nisatie die deze collectieve arbeidsovereenkomst patronale signataire de cette convention collective
heeft ondertekend of door de betrokken onderne- de travail ou directement par l'entreprise intéressée,
ming rechtstreeks bij middel van een bijzonder à l'aide d'un formulaire spécial.
formulier.
De werkman die op zaterdag wordt tewerkgesteld L'ouvrier occupé le samedi a droit à un repos
heeft recht op een inhaairust waarvan de duur gelijk compensatoire d'une durée équivalente aux heures
is aan de op zaterdag gepresteerde uren. De prestées le samedi. Ce repos compensatoire d'une
inhaairust van gelijke duur wordt toegekend hetzij op durée équivalente est octroyé soit un jour fixe dans
```

### pc124-cao-2009-10-08-working-time-amendment p-dcbce402e73e173f235012f8 (cited by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
een vaste dag in de loop van de volgende week, le courant de la semaine suivante soit, par tranches
hetzij, per schijf van 8 uur, in voile dagen op een de 8 heures, sous forme de journées complètes un
maandag." lundi."
```

### pc124-cao-2009-10-08-working-time-amendment p-7c3d1b2fc7316ae46e927bf6 (cited by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Artikel 4. Deze overeenkomst treedt in werking op Article 4. Cette convention entre en vigueur le 1 e r
1 oktober 2009. Zij heeft dezelfde geldigheidsduur octobre 2009. Elle a une durée identique et des
en dezelfde opzeggingsmodaliteiten als de modalités de préavis identiques à la convention
collectieve arbeidsovereenkomst die zij wijzigt. collective de travail qu'elle modifie.
Wijziging arbeidstijdorganisatie - CAO - 08/10/2009 - CCT - Modification organisation temps de travail - 1
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-2508c7e43975513fcf6270e4 (context by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
25 DECEMBER 2023. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-9afaa515fc4c689bd0e3cc7a (cited by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf.
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-4ff111a395ef8108b12423c4 (cited by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 25 december 2023.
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
Wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf (Overeenkomst geregistreerd op 21 augustus 2023 onder het nummer 181723/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-170e5d5eb1ec0ea4b82c41d5 (cited by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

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
Inhoudstafel van 23 januari 2024
Numac : 2023206413
2023206413
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-1c41607ea0aa0faa98ff19c6 (context by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" wordt verstaan : de arbeiders en de arbeidsters.
HOOFDSTUK II. - Doel van de collectieve arbeidsovereenkomst
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-70c34d53e1085a923e1f6011 (context by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Art. 4. Artikel 53bis van de collectieve arbeidsovereenkomst van 22 december 2005 (Arbeidstijdorganisatie), ingevoegd bij de collectieve arbeidsovereenkomst van 12 juni 2014 (Modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf) wordt vervangen door de volgende bepaling :
"Art. 53bis. Bij afwijking van artikel 4, 2° van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken, is het toegestaan om in de ondernemingen zoals bedoeld in artikel 1 op zaterdag studenten te werk te stellen. Deze tewerkstelling heeft plaats overeenkomstig de regels betreffende de tewerkstelling van studenten, meer bepaald met betrekking tot de veiligheidsreglementering. Een afzonderlijke collectieve arbeidsovereenkomst regelt de procedureregels en de bijzondere voorwaarden voor deze tewerkstelling.".
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-bc696f8ead638c1101099069 (cited by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Art. 5. Artikel 54 van de collectieve arbeidsovereenkomst van 22 december 2005 (Arbeidstijdorganisatie), vervangen bij de collectieve arbeidsovereenkomst van 8 oktober 2009 (wijziging van de collectieve arbeidsovereenkomst van 22 december 2005 betreffende de arbeidstijdorganisatie - registratienummer 96322/CO/124), wordt aangevuld met het volgende lid :
"Via een specifieke machtiging kan ook afgeweken worden van de verplichte rust op zaterdag voor levering van bouwmaterialen (levering stortklaar beton uitgezonderd). De specifieke machtiging wordt verleend via dezelfde procedure en onder dezelfde voorwaarden als voor de arbeiders die op zaterdag ten dienste staan van het cliënteel, zoals bepaald in het 2de en 3de lid van dit artikel. De arbeiders die ten dienste staan van het cliënteel op zaterdag en tewerkgesteld in bedrijven, bedoeld in artikel 1, die effectief op zaterdag leveren, moeten minimaal het loon van categorie II ontvangen.".
HOOFDSTUK IV. - Wijziging van de collectieve arbeidsovereenkomst van 11 september 2014
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-224633bbed8d3ab9f5692e2f (context by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Art. 6. Een artikel 8bis wordt op het einde van hoofdstuk IV (Veiligheidsregels) van de collectieve arbeidsovereenkomst van 11 september 2014 - Studentenarbeid op zaterdag in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf ingevoegd. Dit artikel luidt als volgt :
"Art. 8bis. De bepalingen van dit hoofdstuk doen geen afbreuk aan de bepalingen over de basisveiligheidsopleidingen bepaald door de collectieve arbeidsovereenkomst van 12 mei 2022 en door het koninklijk besluit van 7 april 2023 (opleiding basisveiligheid tijdelijke en mobiele bouwplaatsen).".
HOOFDSTUK V. - Wijziging aan de collectieve arbeidsovereenkomst van 12 mei 2022
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-5564e5bcf0aaf1a7edf03b8c (context by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Art. 7. Een artikel 8bis wordt in hoofdstuk III (Specifieke bepalingen voor sectorintreders) van de collectieve arbeidsovereenkomst van 12 mei 2022 - Basisveiligheidsopleidingen toegevoegd. Dit artikel luidt als volgt :
"Art. 8bis. Voor de studenten die op zaterdag worden tewerkgesteld conform de regels bepaald door artikel 53bis van de collectieve arbeidsovereenkomst van 22 december 2005 - Arbeidstijdorganisatie, moet de basisveiligheidsopleiding gevolgd worden binnen de 5 werkdagen zoals door bepaald door het arbeidsregime van deze student, onverminderd de bepalingen van het koninklijk besluit van 7 april 2023 (opleiding basisveiligheid tijdelijke en mobiele bouwplaatsen).".
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-19d76d8d6c7e89ed79ec3554 (cited by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Art. 8. Deze collectieve arbeidsovereenkomst is gesloten voor een onbepaalde duur. Ze treedt in werking op 1 juli 2023. Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 25 december 2023.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-2041d9f2eef38fbfa6259bbb (context by lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2024-01-23&lg_txt=n&numac_search=2023206413 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 23 januari 2024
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

### pc124-cao-2019-09-30-travel p-3ee22c1f441bc55334569a5b (context by lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

```text
Artikel 3. Het bedrag van de tussenkomsten van Article 3. Le montant des interventions de
de werkgever wordt bepaald op basis van het l'employeur est calculé sur la base du nombre réel
aantal werkelijk afgelegde kilometers. De wijze en de kilomètres parcourus. Le mode et les modalités
de modaliteiten van de berekening van de werkelijk du calcul de la distance réellement parcourue sont
afgelegde afstand, worden in overleg op fixés en concertation au niveau de l'entreprise. En
ondernemingsniveau vastgesteld. Voor cas de déplacements en train, la distance
verplaatsingen met de trein geldt als werkelijk réellement parcourue sera toujours égale au
afgelegde afstand steeds het aantal kilometer nombre de kilomètres mentionné sur la carte-train
vermeld op de treinkaart of op de website van de ou sur le site web de la SNCB (distance à consulter
NMBS (afstand te raadplegen via de module "welk via le module "Quel titre de transport me convient
biljet of abonnement past bij mij?" onder "Biljetten le mieux?" sous "Billets & abonnements" sur
en abonnementen" op www.belgiantrain.be). www.belgiantrain.be ).
Indien de berekeningswijze niet is vastgelegd op Si le mode de calcul n'est pas fixé au niveau de
ondernemingsniveau of bij betwisting wordt het l'entreprise ou en cas de contestation, le nombre
aantal te vergoeden kilometers bepaald met de kilomètres à indemniser est alors déterminé à
toepassing van de routeplanner Google Maps l'aide du calculateur d'itinéraires Google Maps,
beschikbaar op het internet disponible sur internet
(https://www.google.be/maps). Bij het gebruik van (https://www.google.be/maps). Lors de l'usage de
deze routeplanner moet rekening gehouden ce calculateur d'itinéraires, il y a lieu de tenir
worden met het reëel afgelegde traject. compte du trajet réellement parcouru.
```

### pc124-cao-2019-09-30-travel p-222b8229f807b0af64a20df2 (cited by lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

```text
Artikel 4. De terugbetaling van de reiskosten Article 4. Le remboursement des frais de
gebeurt vanaf de eerste km. déplacement est effectif dès le premier kilomètre.
Voor de arbeiders die zich met de trein Pour les ouvriers qui se déplacent en train, le
verplaatsten is het bedrag van de terugbetaling van montant du remboursement des frais de
de reiskosten opgenomen in barema A. Dit barema déplacement est repris dans le barème A. Ce
bepaalt het wekelijks verschuldigd bedrag per barème détermine le montant hebdomadaire dû
afstand in kilometer, zoals vermeld op de treinkaart pour la distance en kilomètres mentionnée sur la
of op de website van de NMBS. carte-train ou sur le site web de la SNCB.
Voor de arbeiders die zich op eigen kracht met een Pour les ouvriers qui utilisent un autre moyen de
ander vervoermiddel dan de trein verplaatsen is het transport que le train, le montant du
bedrag van de terugbetaling van de reiskosten remboursement des frais de déplacement est
opgenomen in barema B. Dit barema bepaalt het repris dans le barème B. Ce barème détermine le
wekelijks verschuldigd bedrag voor de werkelijke montant hebdomadaire dû pour la distance totale
totale afstand die per dag wordt afgelegd. réellement parcourue par jour.
Tegemoetkoming in de reiskosten - CAO - 30/09/2019 - CCT - Intervention dans les frais de déplacement - 2
Bij elke wIJziging van de tarieven van het A chaque modification des tarifs des chemins de
spoorwegvervoer wordt het bedrag van de fer, le montant du remboursement des frais de
terugbetaling van de reiskosten vermeld in de déplacement mentionné dans les barèmes A et B
barema's A en B aangepast. De nieuwe barema's est adapté. Les nouveaux barèmes feront à
maken telkens het voorwerp uit van een document chaque fois l'objet d'un document qui, après accord
```

### pc124-travel-cao-2019-binding-2020-09-06 p-07202676326dc00d245a7580 (context by lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

```text
Art. 3. Het bedrag van de tussenkomsten van de werkgever wordt bepaald op basis van het aantal werkelijk afgelegde kilometers. De wijze en de modaliteiten van de berekening van de werkelijk afgelegde afstand worden in overleg op ondernemingsniveau vastgesteld. Voor verplaatsingen met de trein geldt als werkelijk afgelegde afstand steeds het aantal kilometer vermeld op de treinkaart of op de website van de NMBS (afstand te raadplegen via de module "Welk biljet of abonnement past bij mij?" onder "Biljetten en abonnementen" op www.belgiantrain.be).
Indien de berekeningswijze niet is vastgelegd op ondernemingsniveau of bij betwisting, wordt het aantal te vergoeden kilometers bepaald met toepassing van de routeplanner Google Maps beschikbaar op het internet (https://www.google.be/maps). Bij het gebruik van deze routeplanner moet rekening gehouden worden met het reëel afgelegde traject.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-85a59317d3973ab6969be3e4 (cited by lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

```text
Art. 4. De terugbetaling van de reiskosten gebeurt vanaf de eerste kilometer.
Voor de arbeiders die zich met de trein verplaatsten, is het bedrag van de terugbetaling van de reiskosten opgenomen in barema A. Dit barema bepaalt het wekelijks verschuldigd bedrag per afstand in kilometer, zoals vermeld op de treinkaart of op de website van de NMBS.
Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen, is het bedrag van de terugbetaling van de reiskosten opgenomen in barema B. Dit barema bepaalt het wekelijks verschuldigd bedrag voor de werkelijke totale afstand die per dag wordt afgelegd.
Bij elke wijziging van de tarieven van het spoorwegvervoer wordt het bedrag van de terugbetaling van de reiskosten vermeld in de barema's A en B aangepast. De nieuwe barema's maken telkens het voorwerp uit van een document dat, na akkoord van de ondertekenende partijen van deze collectieve arbeidsovereenkomst, wordt neergelegd op de Griffie van de Administratie van de Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
Ingeval de arbeider voor zijn verplaatsing gebruik maakt van meerdere vervoermiddelen (trein, autobus, persoonlijk vervoermiddel, enz.), moet de tegemoetkoming afzonderlijk berekend worden voor het traject dat de arbeider per trein aflegt (barema A) en voor het traject dat hij met andere vervoermiddelen aflegt (barema B), en worden de aldus bekomen bedragen opgeteld.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-64c733c503a868bb4f127292 (context by lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

```text
Art. 5. § 1. Voor zover de werkelijke totale afstand die per dag wordt afgelegd minstens 10 kilometers bedraagt, is de mobiliteitsvergoeding verschuldigd voor alle werkelijk afgelegde kilometers.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-8aa3cbef3ac35284d294b7b9 (context by lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

```text
Art. 2. § 1. De verplaatsingen die de arbeiders moeten doen tussen hun woonplaats en de sociale zetel of de plaats van tewerkstelling, dienen te gebeuren op eigen kracht, uitgezonderd indien de werkgever voor deze verplaatsingen een voertuig ter beschikking stelt.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-b89727b6d49ff2e7e3191202 (cited by lk-9747ec07-467f-4889-8ef5-66d5a5dcd787)

```text
§ 2. De werkgever moet tussenkomen in de kosten die de arbeider daarvoor maakt. Deze tussenkomst omvat een terugbetaling van de reiskosten berekend op basis van de tarieven van het spoorwegvervoer wanneer de arbeider zich op eigen kracht verplaatst. Ze wordt aangevuld met een mobiliteitsvergoeding die de arbeider eveneens geniet wanneer hij zich verplaatst met een voertuig dat de werkgever ter beschikking stelt.
De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van een terugbetaling van de reiskosten en de mobiliteitsvergoeding.
Wanneer de werkgever voor de verplaatsingen een voertuig ter beschikking stelt, genieten de arbeiders van een terugbetaling van de reiskosten zoals hierna bepaald voor de eventuele verplaatsing tussen hun woonplaats en de opstapplaats en van de mobiliteitsvergoeding over het ganse traject. Onder "opstapplaat"s wordt verstaan : de op ondernemingsniveau afgesproken plaats van waaruit en tot waar de arbeider gebruik maakt van het voertuig dat de werkgever ter beschikking stelt.
```

### pc124-cao-2014-06-12-worker-categories p-4450e199c96195c8fbfb7918 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Artikel 14. De ploegbazen Article 14. Les chefs d'équipe
Onder ploegbaas wordt verstaan de arbeider die ge- Le chef d'équipe est celui qui est aidé de plusieurs
holpen wordt door verschillende arbeiders en die toe- ouvriers et qui surveille un travail requérant sa parti-
zicht houdt op de uit te voeren werken waarbij hij cipation manuelle.
handenarbeid pleegt te verrichten.
De ploegbaas heeft recht op een uurloon dat ten Le chef d'équipe a droit à un salaire horaire dépas-
minste 10% hoger Iigt dan datgene wat overeenkomt sant d'au moins 10% celui correspondant à sa propre
met zijn eigen beroepsbekwaamheid. qualification professionnelle.
Wanneer het een ploegbaas betreft die aan het hoofd Dans le cas du chef d'une équipe composée d'ou-
staat van een ploeg bestaande uit arbeiders met ver- vriers de qualifications professionnelles différentes, le
schillende beroepsbekwaamheden dan mag het aan salaire dû à ce chef d'équipe ne peut être inférieur au
deze ploegbaas verschuldigde bon niet lager liggen salaire conventionnel de l'ouvrier de la qualification
dan het regelingsloon van de arbeider met de hoog- professionnelle la plus élevée, majoré de 10%.
ste beroepsbekwaamheid, verhoogd met 10%.
Hoofdstuk 5 - Geldigheidsduur Chapitre 5 — Durée de validité
```

### pc124-cao-2014-06-12-worker-categories p-217e707b42c30b48cca0c5cc (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Artikel 15. Deze CAO treedt in werking op 1 juli 2014 Article 15 La présente CCT entre en vigueur le
.
en vervangt de hoofdstukken 3, 4 en 9 van de CAO l er juillet 2014 et remplace les chapitres 3, 4 et 9 de
van 13 oktober 2011 betreffende de la CCT du 13 octobre 2011 relative aux conditions de
arbeidsvoorwaarden (registratienummer: 106851/C0/ travail (numéro d'enregistrement :
1240000). 106851/C0/1240000).
Zij wordt gesloten voor een onbepaalde tijd met dien Elle est conclue pour une durée indéterminée, étant
verstande dat ze te allen tijde kan worden aangepast entendu qu'elle peut, en tout temps, être mise en
aan bepalingen van andere in het Paritair Comité concordance avec les dispositions d'autres CCT
voor het Bouwbedrijf gesloten CAO's. conclues au sein de la Commission Paritaire de la
Construction.
Zij kan door één der partijen worden opgezegd met in Elle peut être dénoncée par une des parties, moyen-
achtneming van een opzeggingstermijn van zes nant un préavis de six mois. La dénonciation est si-
maanden. De opzegging wordt betekend bij gnifiée par lettre recommandée, adressée au Prési-
aarigetekend schrijven, gericht aan de Voorzitter van dent de la Commission Paritaire de la Construction.
het Pàritair Comité voor het Bouwbedrijf.
Arbeiderscategorien - CAO - 12/06/2014 - CCT - Catégories d'ouvriers -10
```

### pc124-cao-2014-06-12-worker-categories p-1b64a89200ca7adeb71294a9 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Artikel 7. Categorie II A Article 7. Catégorie II A
Tot de categorie II A behoren de arbeiders bedoeld in Appartiennent à la catégorie II A, les ouvriers visés à
```

### pc124-cao-2014-06-12-worker-categories p-29428bb129ef0b7681e39688 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
artikel 6 die naar het oordeel van de werkgever blijk l'article 6 qui selon l'appréciation de l'employeur ont
geven van een meer dan gemiddelde bekwaamheid. une aptitude supérieure à la moyenne.
In de ondernemingen van marmerbewerking en in de Dans les entreprises de marbrerie et de taille de pier-
ondernemingen waar witte en blauwe steen wordt re bleue et blanche, les ouvriers tels que visés à l'ar-
gehouwen, worden de arbeiders zoals bedoeld in ar- ticle 6 sont considérés comme des ouvriers de la ca-
tikel 6 beschouwd ais arbeiders van de categorie II A. tégorie Il A.
De chauffeurs van bedrijfsvoertuigen met een laad- Les chauffeurs de véhicules automobiles utilitaires de
Vermogen van minder dan 18 ton worden beschouwd moins de 18 tonnes de charge utile sont considérés
ais arbeiders van de categorie II A. comme des ouvriers de la catégorie II A.
```

### pc124-cao-2014-06-12-worker-categories p-d88f10bd1a5b74549c3e4950 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Artikel 8. Categorie III Article 8. Catégorie III
Tot de categorie III behoren de arbeiders die hun vak Appartiennent à la catégorie III, les ouvriers qui pos-
grondig kennen, welke kennis slechts verworven sèdent la connaissance approfondie d'un métier qui
wordt dankzij een ernstige leertijd in de werkplaats, ne s'acquiert qu'à la faveur d'un apprentissage sé-
op de bouwplaats of in een vakschool, en dit vak se- rieux, soit à l'atelier ou sur un chantier, soit dans une
dert ten minste drie jaar met een normale vaardig- école professionnelle et exercent celui-ci depuis trois
heid en een normaal rendement uitoefenen. ans au moins avec une habileté et un rendement nor-
mal.
Dit driejarig tijdvak kan naar het oordeel van de Cette période de trois ans peut être réduite, selon
werkgever worden verminderd: l'appréciation de l'employeur:
- voor de arbeiders die in het bezit zijn van een - pour les ouvriers porteurs d'un diplôme de fin
einddiploma, uitgereikt door een vakschool; d'études d'une école professionnelle;
Arbeiderscategorien — CAO — 12/06/2014— CCT — Catégories d'ouvriers —3
- voor de afbrekers en verwijderaars van asbest of - pour les ouvriers affectés à la démolition et au re-
van asbesthoudende materialen. trait de l'asbeste ou de matériaux contenant de
l'asbeste.
Voor zover aan bovenvermelde eisen is voldaan, Sont notamment exercés par des ouvriers de la caté-
worden onder meer volgende taken en beroepen gorie III, pour autant que soient remplies les condi-
door arbeiders van de categorie Hl uitgeoefend: tions formulées ci-dessus, les fonctions et métiers
suivants:
```

### pc124-cao-2014-06-12-worker-categories p-7207cce3b408a1f752c3ca3c (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
stuurders van de andere vrachtwagens worden even- camions sont également assimilés à des ouvriers de
eens gelijkgesteld met arbeiders van de categorie III la catégorie III s'ils possèdent une expérience de 3
als zij ten minste 3 jaren ervaring hebben. ans au moins.
Arbeiderscategorieën — CAO — 12/06/2014 — CCT — Catégories d'ouvriers — 4
```

### pc124-cao-2014-06-12-worker-categories p-329bf2281c057d8c08e6b249 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Artikel 9. Categorie IV Article 9. Catégorie IV
Tot de categorie IV behoren de arbeiders wier be- Appartiennent à la catégorie IV, les ouvriers possé-
roepsbekwaamheid kennelijk hoger ligt dan die van dant des aptitudes nettement supérieures à celles
de arbeiders van categorie III. des ouvriers de la catégorie III.
Hun aantal ten opzichte van het totaal der arbeiders Leur nombre par rapport à l'effectif total peut varier
kan varièren naar gelang van de beschouwde beroe- suivant les' métiers en cause, entre autres:
pen, onder meer:
a) in de ruwbouwondernemingen kan het aantal ar- a) dans les entreprises de gros oeuvre, le nombre
beiders van de categorie IV de verhouding van één d'ouvriers de la catégorie IV peut excéder la pro-
op vijf tewerkgestelde arbeiders overtreffen, onge- portion d'un ouvrier par tranche de cinq ouvriers oc-
acht de beroepsbekwaamheid van deze laatsten. cupés, quelle que soit la qualification professionnelle
de ceux-ci.
De arbeiders die de onderstaande machines bestu- Toutefois, les ouvriers qui conduisent les engins
ren, dienen evenwel, wanneer deze machines een mentionnés ci-après, dès lors que ces engins dé-
vermogen ontwikkelen van minstens 50 PK, het loon veloppent une puissance de 50 CV au moins, ont à
van de arbeider van categorie IV te krijgen, als zij recevoir le salaire de l'ouvrier de la catégorie IV s'ils
minstens twee jaar praktijk hebben (de praktijk- ont une expérience pratique de deux années au
periode wordt tot één jaar teruggebracht voor arbei- moins (cette période de pratique est réduite à un an
ders die in centra voor bestuurders van machines pour les ouvriers ayant terminé avec succès les
van burgerlijke bouwkunde erkend door het Fonds cours d'un cycle de formation ou de formation accé-
```

### pc124-cao-2014-06-12-worker-categories p-2141938c9f7229aa9628aa59 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
voor Vakopleiding voor het Bouwbedrijf, met succes lérée dans les centres pour conducteurs d'engins de
vakcursussen of cursussen voor versnelde beroeps- génie civil agréés par le Fonds de Formation profes-
opleiding hebben gevolgd): sionnelle de la Construction):
- asfaltgietmachines met doseerinrichting en silos; - asphalt-plants avec prédoseur et silos;
- drukwalsen op ballast banden, motorisch aange- - compacteurs sur pneus à ballaster, automoteurs
dreven of gesleept; ou à tracter;
- dieseldumpers; - dumpers diesel;
- emmergraafmachines op rupsbanden, diesel of - excavateurs à godets sur chenilles, diesel ou
elektrisch; électriques;
- portaalkranen; - grues-portique;
- torenkranen met een minimumcapaciteit van - grues-tour d'une capacité minimum de 50 ton-
50 ton/m; nes/mètre;
- wegenschaafmachines voor koolwaterstofverhar- - machines racleuses pour revêtement hydrocarbo-
dingen; né;
- dieselmotorscrapers met 2 of 3 assen, zelfladers, - motor-scrapers diesel à 2 ou 3 essieux, autochar-
diesel of elektrisch; geurs, diesel-électriques;
- nivelleermachines met dieselmotor; - niveleuses automotrices diesel;
- lepelexcavatoren, grijpers of draglines, op rups- - pelles mécaniques, excavateurs à grappin ou
banden, elektrisch, diesel of dieselelektrisch; draglines, sur chenilles, électriques, diesel ou die-
sel-électrique;
```

### pc124-cao-2014-06-12-worker-categories p-f7c24ccf32523a0794b6c081 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Artikel 12. Alleen de werkgever oordeelt de graad Article 12. Il appartient au seul employeur d'appré-
van beroepsbekwaamheid van ieder bij hem in dienst cier le degré de qualification professionnelle de cha-
zijnde arbeider. De werkgever bepaalt ook het hier- que ouvrier qu'il occupe. C'est également l'employeur
mee overeenstemmende loon op grond van de qui fixe la rémunération correspondante d'après les
schaal der regelingslonen. taux du barème conventionnel.
Hoofdstuk 4- Lager leidinggevend Chapitre 4- Personnel subalterne de
personeel maîtrise
```

### pc124-cao-2014-06-12-worker-categories p-0b3f3f55c4cf977d0fece055 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Artikel 13. De meestergasten Article 13. Les contremaîtres
De arbeider die blijk geeft van zijn vakbekwaamheid L'ouvrier qui justifie de sa capacité professionnelle et
en de functie van meestergast uitoefent, heeft recht exerce la fonction de contremaître a droit à un salaire
op een uurloon dat ten minste 20% hoger ligt dan het horaire dépassant d'au moins 20% le salaire de l'ou-
loon van de arbeider van de categorie IV. vrier de la catégorie IV.
Deze vakbekwaamheid wordt beoordeeld in het licht Cette capacité professionnelle est appréciée par ré-
van de kwaliteiten die normaliter van een ais "mees- férence aux qualités pouvant être normalement at-
tergast" aangeduide arbeider mogen yen/vacht wor- tendues de l'ouvrier dénommé "contremaître", et no-
den, inzonderheid: tamment:
- technische en praktische kennis nodig voor het - connaissances techniques et pratiques nécessai-
organiseren, het leiden en coôrdineren van het res pour organiser, diriger et coordonner le travail
werk van verschillende arbeidersploegen; de plusieurs équipes d'ouvriers;
rekening houdend met de vanwege zijn chef ont- compte tenu des directives reçues de son supé-
vangen richtlijnen in staat zijn om persoonlijk de rieur, être en mesure de résoudre personnelle-
daaruit voortvloeiende uitvoeringsmoeilijkheden ment les difficultés d'exécution qui en résultent;
op te lossen;
de verantwoordelijkheid op zich nemen voor de assumer la responsabilité de la bonne exécution
goede uitvoering van de werken die door het on- des ouvrages réalisés par le personnel placé sous
der zijn gezag gestelde personeel worden ver- son autorité.
richt.
```

### pc124-cao-2014-06-12-worker-categories p-eb71579dab24306c596eab3f (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Arbeiderscategorieên — CAO — 12/06/2014 — CCT — Catégories d'ouvriers —9
...feede/e" ..efeilier.e.e.OEMffeeffffeeleMeNgWeee,
SY ./.4.ffeeffle Me:Z.7 /Are
```

### pc124-worker-categories-cao-binding-2015-04-10 p-56365ba80b77603adfd856eb (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Art. 8. La présente convention collective de travail entre en vigueur Art. 8. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres XI, XIV, XVI et XVII de la 1 juli 2014 en vervangt de hoofdstukken XI, XIV, XVI en XVII van de
convention collective de travail du 13 octobre 2011 relative aux collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de
conditions de travail (numéro d’enregistrement : 106851/CO/124). arbeidsvoorwaarden (registratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeids-
Commission paritaire de la construction. overeenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
*
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[2015/201228] [2015/201228]
```

### pc124-worker-categories-cao-binding-2015-04-10 p-643781e84eff6d4a22698310 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative aux catégories gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
d’ouvriers (1) de arbeiderscategorieën (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-worker-categories-cao-binding-2015-04-10 p-11b8609f9cb61900f1cfb7d0 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-worker-categories-cao-binding-2015-04-10 p-f027bc07e4321f64ce4aee15 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
23728 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
```

### pc124-worker-categories-cao-binding-2015-04-10 p-d2909e4e07183525c5114f89 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Art. 7. L’employeur prend à sa charge les frais liés à la carte Art. 7. De werkgever neemt de kosten op zich die verbonden zijn
personnelle pour l’utilisation du tachygraphe. Si l’ouvrier concerné aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de
quitte volontairement l’entreprise ou est licencié pour motif grave dans betrokken arbeider binnen de 5 jaar de onderneming verlaat of
les 5 ans, il doit alors rembourser une partie de ces frais à l’employeur ontslagen wordt om dringende redenen, dan dient hij een deel van deze
(proportionnellement au temps écoulé). kost (pro rata temporis) terug te betalen.
CHAPITRE VI. — Durée de validité HOOFDSTUK VI. — Geldigheidsduur
```

### pc124-worker-categories-cao-binding-2015-04-10 p-efaeb3e59ae2406a53feeb19 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative aux catégories d’ouvriers. ten in het Paritair Comité voor het bouwbedrijf, betreffende de
arbeiderscategorieën.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-e0e0d220b057ce1e1d426af6 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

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
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23729
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 12 juin 2014 Collectieve arbeidsovereenkomst van 12 juni 2014
Catégories d’ouvriers Arbeiderscategorieën
(Convention enregistrée le 25 septembre 2014 (Overeenkomst geregistreerd op 25 september 2014
sous le numéro 123570/CO/124) onder het nummer 123570/CO/124)
CHAPITRE Ier. — Champ d’application HOOFDSTUK I. — Toepassingsgebied
```

### pc124-worker-categories-cao-binding-2015-04-10 p-d5a322884fb004722f7e3360 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Article 1er. La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs des entreprises ressortissant à la Commission paritaire op de werkgevers van de ondernemingen die ressorteren onder het
de la construction et aux ouvriers qu’ils occupent. Paritair Comité voor het bouwbedrijf en op de arbeiders die zij
tewerkstellen.
On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk-
vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld
3 juillet 1978 relative aux contrats de travail. in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen-
komsten.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-84506925f001df52996d2eb0 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Art. 14. Les chefs d’équipe. Art. 14. De ploegbazen.
Le chef d’équipe est celui qui est aidé de plusieurs ouvriers et qui Onder ″ploegbaas″ wordt verstaan : de arbeider die geholpen wordt
surveille un travail requérant sa participation manuelle. door verschillende arbeiders en die toezicht houdt op de uit te voeren
werken waarbij hij handenarbeid pleegt te verrichten.
Le chef d’équipe a droit à un salaire horaire dépassant d’au moins De ploegbaas heeft recht op een uurloon dat ten minste 10 pct. hoger
10 p.c. celui correspondant à sa propre qualification professionnelle. ligt dan datgene wat overeenkomt met zijn eigen beroepsbekwaam-
heid.
Dans le cas du chef d’une équipe composée d’ouvriers de qualifica- Wanneer het een ploegbaas betreft die aan het hoofd staat van een
tions professionnelles différentes, le salaire dû à ce chef d’équipe ne ploeg bestaande uit arbeiders met verschillende beroepsbekwaamhe-
peut être inférieur au salaire conventionnel de l’ouvrier de la qualifi- den dan mag het aan deze ploegbaas verschuldigde loon niet lager
cation professionnelle la plus élevée, majoré de 10 p.c. liggen dan het regelingsloon van de arbeider met de hoogste beroeps-
bekwaamheid, verhoogd met 10 pct.
CHAPITRE V. — Durée de validité HOOFDSTUK V. — Geldigheidsduur
```

### pc124-worker-categories-cao-binding-2015-04-10 p-24e406a644ff851ff24c1896 (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Art. 15. La présente convention collective de travail entre en vigueur Art. 15. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres III, IV et IX de la convention 1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve
collective de travail du 13 octobre 2011 relative aux conditions de travail arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoor-
(numéro d’enregistrement : 106851/CO/124). waarden (registratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsover-
Commission paritaire de la construction. eenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
van het Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
```

### pc124-cao-2014-06-12-worker-categories p-3acc66e2a51a845db13ece8e (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
- Algemene bouwwerken: asfaltwerkers; asfalthak- - Travaux généraux de construction: asphalteurs;
kers en asfalt-profielmeters van koolwaterstof- bétonneurs-spécialistes; boiseurs de galeries;
beton; bestuurders van mixer-wagen; bestuurders boute-feux; carreleurs; charpentiers; charpentiers-
van een voertuig met grindzuiger; betonpolijsters- coffreurs; conducteurs de camion-mixer; conduc-
special isten; betonwerkerspecialisten; bevloer- teurs de véhicule avec aspirateur de grenailles;
ders; bouwslopers-specialisten; bestuurders van couvreurs en ardoises ou en tuiles; cimentiers;
stamp- en trilmachines voor wegenwerken; bouw- débiteurs-appareilleurs de pierres opérant de m-
beeldhouwers; behangers; cementeerders; gidsen anière autonome selon plan; démolisseurs-spé-
van de bedienaar van grondwerkmachines; gips- cialistes; enrocheurs; ferrailleurs; forgerons, gui-
vormers en kartonneerders; glazenmakers voor des de l'opérateur d'engin de travaux de terrasse-
gewoon of kunstglas en spiegelplaatsers; heiers; ment; maçons; marbriers; menuisiers; menuisiers
ijzervlechters; kasseiers; lei- of pannendekkers; d'escaliers; menuisiers de volets mécaniques; mi-
leggers-nivelleerders van waterleidingen; loodgie- neurs; monteurs d'échafaudages; monteurs d'ins-
ters-zinkbewerkers; marmerhouwers, marmer- tallation d'aération; monteurs d'isolation thermi-
moeleerders en -plaatsers; metselaars; mijnleg- que; mosaïstes; mouleurs-cartonniers; mouleurs
gers; mijnontstekers; monteerders van verluch- de marbre; niveleurs-poseurs de rails; niveleurs-
tingsinstallaties; monteerders van thermische iso- poseurs de bordures pour les travaux routiers;
latie; mozaïekbewerkers; nivelleerders-spoorleg- niveleurs-poseurs de tuyaux d'égouts et d'ava-
gers; nivelleerders en leggers van kantstenen loirs; niveleurs-poseurs de conduites d'eau; pa-
voor wegenwerken; paklaagzetters; parketleg- veurs; peintres; piloteurs; placeurs de marbre;
```

### pc124-cao-2014-06-12-worker-categories p-816e27f930a336af4d77439a (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
gers; plafonneerders; putgravers-beschoeiers; plafonneurs; plombiers-zingueurs; polisseurs de
rioolkolkleggers-nivelleerders; rioolleggers-nivel- béton spécialisés; poseurs de dalles; poseurs de
leerders; rolluikmakers; smeden; schrijnwerkers; miroiterie; poseurs de parquets; préposés à la
steigermakers; schilders; steenhouwers van witte conduite de la dameuse ou vibreuse pour les tra-
of blauwe steen; tegelleggers; timmerlieden; tim- vaux routiers; puisatiers-blindeurs; ratisseurs et
merlieden-bekisters; timmerlieden voor galerijen; latteurs de béton hydrocarboné; rejointoyeurs;
trapmakers; voegers; wittesteenzagers; zelfstan- scieurs de pierre blanche; sculpteurs du bâtiment;
dig werkende zager-bereider van stenen volgens tailleurs de pierre blanche ou bleue; tapissiers; vi-
plan; triers; vitriers d'art;
- Werken in samengeperste lucht: sasmeester - Travaux dans l'air comprimé: chefs de sas (pour
(voor het versassen van personnel); aangestelden l'éclusage du personnel); opérateurs de l'érecteur;
voor de erektor; ringplaatsers; duikers; placeurs d'anneaux; scaphandriers;
- Allerlei: boorders (putten); kraanmannen; machi- - Divers: foreurs (puits); grutiers; machinistes d'en-
nisten van mechanische werktuigen; machinisten gins mécaniques; machinistes de locomotives;
van locomotieven; mecaniciens voor het onder- mécaniciens d'entretien, monteurs de paratonner-
houd; monteerders van pylonen; peilers; plaatsers res; monteurs de pylônes; sondeurs.
van bliksemafleiders.
De bestuurders van motorvoertuigen met een nuttig Les chauffeurs de véhicules automobiles de 18 ton-
draagvermogen van 18 ton en meer worden gelijk- nes et plus de charge utile sont assimilés à des ou-
gesteld met arbeiders van de categorie III. De be- vriers de la catégorie III. Les chauffeurs des autres
```

### pc124-worker-categories-cao-binding-2015-04-10 p-b256d3d1dc83811d2733949d (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
autonome selon plan; démolisseurs-spécialistes; enrocheurs; fer- beeldhouwers; behangers; cementeerders; gidsen van de bedienaar van
railleurs; forgerons, guides de l’opérateur d’engin de travaux de grondwerkmachines; gipsvormers en kartonneerders; glazenmakers
terrassement; maçons; marbriers; menuisiers; menuisiers d’escaliers; voor gewoon of kunstglas en spiegelplaatsers; heiers; ijzervlechters;
menuisiers de volets mécaniques; mineurs; monteurs d’échafaudages; kasseiers; lei- of pannendekkers; leggers-nivelleerders van waterleidin-
monteurs d’installation d’aération; monteurs d’isolation thermique; gen; loodgieters-zinkbewerkers; marmerhouwers, marmermoeleerders
mosaïstes; mouleurs-cartonniers; mouleurs de marbre; niveleurs- en -plaatsers; metselaars; mijnleggers; mijnontstekers; monteerders van
poseurs de rails; niveleurs-poseurs de bordures pour les travaux verluchtingsinstallaties; monteerders van thermische isolatie; mozaïek-
routiers; niveleurs-poseurs de tuyaux d’égouts et d’avaloirs; niveleurs- bewerkers; nivelleerders-spoorleggers; nivelleerders en leggers van
poseurs de conduites d’eau; paveurs; peintres; piloteurs; placeurs de kantstenen voor wegenwerken; paklaagzetters; parketleggers; plafon-
marbre; plafonneurs; plombiers-zingueurs; polisseurs de béton spécia- neerders; putgravers-beschoeiers; rioolkolkleggers-nivelleerders;
lisés; poseurs de dalles; poseurs de miroiterie; poseurs de parquets; rioolleggers-nivelleerders; rolluikmakers; smeden; schrijnwerkers; stei-
préposés à la conduite de la dameuse ou vibreuse pour les travaux germakers; schilders; steenhouwers van witte of blauwe steen; tegel-
routiers; puisatiers-blindeurs; ratisseurs et latteurs de béton hydrocar- leggers; timmerlieden; timmerlieden-bekisters; timmerlieden voor gale-
boné; rejointoyeurs; scieurs de pierre blanche; sculpteurs du bâtiment; rijen; trapmakers; voegers; wittesteenzagers; zelfstandig werkende
tailleurs de pierre blanche ou bleue; tapissiers; vitriers; vitriers d’art; zager-bereider van stenen volgens plan;
- Travaux dans l’air comprimé : chefs de sas (pour l’éclusage du - Werken in samengeperste lucht : sasmeester (voor het versassen van
personnel); opérateurs de l’érecteur; placeurs d’anneaux; scaphan- personnel); aangestelden voor de erektor; ringplaatsers; duikers;
driers;
- Divers : foreurs (puits); grutiers; machinistes d’engins mécaniques; - Allerlei : boorders (putten); kraanmannen; machinisten van mecha-
machinistes de locomotives; mécaniciens d’entretien; monteurs de nische werktuigen; machinisten van locomotieven; mecaniciens voor
```

### pc124-worker-categories-cao-binding-2015-04-10 p-e66567acab60cdc8a8565a3b (cited by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
paratonnerres; monteurs de pylônes; sondeurs. het onderhoud; monteerders van pylonen; peilers; plaatsers van
bliksemafleiders.
Les chauffeurs de véhicules automobiles de 18 tonnes et plus de De bestuurders van motorvoertuigen met een nuttig draagvermogen
charge utile sont assimilés à des ouvriers de la catégorie III. Les chauf- van 18 ton en meer worden gelijkgesteld met arbeiders van de
feurs des autres camions sont également assimilés à des ouvriers de la categorie III. De bestuurders van de andere vrachtwagens worden
catégorie III s’ils possèdent une expérience de 3 ans au moins. eveneens gelijkgesteld met arbeiders van de categorie III als zij ten
minste 3 jaar ervaring hebben.
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23731
```

### pc124-worker-categories-cao-binding-2015-04-10 p-ae9af0b546140dc8994fe9d5 (context by lk-97bd6450-8ae7-420f-bd35-e9bff2754e74)

```text
Art. 9. Catégorie IV. Art. 9. Categorie IV.
Appartiennent à la catégorie IV, les ouvriers possé- dant des Tot de categorie IV behoren de arbeiders wier beroepsbekwaamheid
aptitudes nettement supérieures à celles des ouvriers de la catégorie III. kennelijk hoger ligt dan die van de arbeiders van categorie III.
Leur nombre par rapport à l’effectif total peut varier suivant les Hun aantal ten opzichte van het totaal der arbeiders kan variëren
métiers en cause, entre autres : naar gelang van de beschouwde beroepen, onder meer :
a) dans les entreprises de gros œuvre, le nombre d’ouvriers de la a) in de ruwbouwondernemingen kan het aantal arbeiders van de
catégorie IV peut excéder la pro- portion d’un ouvrier par tranche de categorie IV de verhouding van één op vijf tewerkgestelde arbeiders
cinq ouvriers occupés, quelle que soit la qualification professionnelle de overtreffen, ongeacht de beroepsbekwaamheid van deze laatsten.
ceux-ci.
Toutefois, les ouvriers qui conduisent les engins mentionnés ci-après, De arbeiders die de onderstaande machines besturen, dienen even-
dès lors que ces engins développent une puissance de 50 CV au moins, wel, wanneer deze machines een vermogen ontwikkelen van minstens
ont à recevoir le salaire de l’ouvrier de la catégorie IV s’ils ont une 50 PK, het loon van de arbeider van categorie IV te krijgen, als zij
expérience pratique de deux années au moins (cette période de pratique minstens twee jaar praktijk hebben (de praktijkperiode wordt tot één
est réduite à un an pour les ouvriers ayant terminé avec succès les cours jaar teruggebracht voor arbeiders die in centra voor bestuurders van
d’un cycle de formation ou de formation accélérée dans les centres pour machines van burgerlijke bouwkunde erkend door het ″Fonds voor
conducteurs d’engins de génie civil agréés par le ″Fonds de formation vakopleiding voor het bouwbedrijf″, met succes vakcursussen of
professionnelle de la construction″) : cursussen voor versnelde beroepsopleiding hebben gevolgd) :
- asphalt-plants avec prédoseur et silos; - asfaltgietmachines met doseerinrichting en silo’s;
- compacteurs sur pneus à ballaster, automoteurs ou à tracter; - drukwalsen op ballast banden, motorisch aangedreven of gesleept;
- dumpers diesel; - dieseldumpers;
```

### pc124-cao-2026-07-02-rest-days p-dbaf41ad8bc31479443fefae (cited by lk-98628534-b3b9-40be-a772-20a71cb5b72d)

```text
Artikel 7. Het is verboden de bij artikel 1 Article 7. Il est interdit d'occuper des ouvriers
bedoelde arbeiders gedurende de rustdagen visés à l'article 1er pendant les jours de repos
bepaald bij de artikelen 3 en 6 tewerk te stellen. prévus par les articles 3 et 6.
In afwijking van dit verbod mogen de arbeiders Par dérogation à cette interdiction, ces ouvriers
gedurende deze rustdagen worden peuvent être occupés pendant ces jours de
tewerkgesteld: repos :
1° Wanneer de ondernemingen waarin ze 1° Lorsque les entreprises dans lesquelles ils
tewerkgesteld zijn, gewoonlijk een periode sont occupés connaissent habituellement
van intense activiteit kennen op het ogenblik une période d'intense activité à l'époque de
van de toekenning van de rustdagen; l'octroi des jours de repos ;
2° Wanneer zij belast zijn met de klantendienst 2° Lorsqu'ils sont chargés du service à la
bij handelaars in bouwmaterialen, met clientèle des négociants en matériaux de
uitzondering van het vervoer; construction, à l'exclusion du transport ;
3° In de gevallen waar arbeid op zondag is 3° Dans les cas où le travail est autorisé le
toegestaan bij artikel 12 van de Arbeidswet dimanche en vertu de l'article 12 de la loi du
van 16 maart 1971. 16 mars 1971 sur le travail.
```

### pc124-cao-2026-07-02-rest-days p-a94bf975356e4547e441caec (cited by lk-98628534-b3b9-40be-a772-20a71cb5b72d)

```text
Artikel 8. De arbeiders die gedurende de Article 8. Les ouvriers occupés au travail
rustdagen bepaald bij de artikelen 3 en 6 worden pendant les jours de repos prévus aux articles 3
tewerkgesteld, hebben recht op inhaalrust. Deze et 6 ont droit au repos compensatoire. Ces jours
inhaalrustdagen moeten worden toegekend: de repos compensatoire doivent être octroyés :
1° Binnen 7 maanden die volgen op de dag 1° Dans les 7 mois qui suivent le jour au cours
waarop arbeid werd verricht, in het geval de duquel il a été travaillé, dans le cas où
tewerkstelling is gebeurd in toepassing van l'occupation au travail s'est faite en
artikel9,tweede lid, 1°; application de l'article @, alinéa 2, 1°;
7 1
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 — CCT Réduction de la durée de travail 2027-2028 - 4
2° Binnen 6 weken die volgen op de dag waarop 2° Dans les 6 semaines qui suivent le jour au
arbeid werd verricht, in het geval de cours duquel il a été travaillé, dans les cas
tewerkstelling is gebeurd in toepassing van où l'occupation au travail s'est faite en
```

### pc124-cao-2026-07-02-rest-days p-4b8091147951353753ffdd62 (cited by lk-98628534-b3b9-40be-a772-20a71cb5b72d)

```text
artikel 3,tweede lid, 2° en 3°. application de l'article 3, alinéa 2,2° et 3°.
Bij beëindiging van de arbeidsovereenkomst, Lorsque le contrat de travail prend fin,
moet de werkgever het aantal niet-toegekende l'employeur doit mentionner sur le certificat de
inhaalrustdagen vermelden op het bewijs van chômage complet C4 le nombre de jours de
volledige werkloosheid C4. repos compensatoire qui n'ont pas été octroyés.
```

### pc124-cao-2026-07-02-rest-days p-4ac674d93e127c7d50961746 (context by lk-98628534-b3b9-40be-a772-20a71cb5b72d)

```text
Artikel 9. § 1. De rustdagen bepaald bij de Article 9. § 1. Les jours de repos visés aux
artikelen 3 en 6 schorsen de uitvoering van de articles 3 et 6 suspendent l'exécution du contrat
arbeidsovereenkomst en geven recht op een de travail et donnent droit à une indemnité
dagelijkse forfaitaire vergoeding die gelijk is aan forfaitaire quotidienne égale à l'allocation de
de werkloosheidsuitkering, vermeerderd met de chômage, augmentée de l'allocation
aanvullende werkloosheidsuitkering die door complémentaire de chômage octroyée par
Constructiv wordt toegekend. Constructiv.
```

### pc124-cao-2026-07-02-rest-days p-ee08ed2f68b95b4bcaf935f1 (cited by lk-98628534-b3b9-40be-a772-20a71cb5b72d)

```text
FEDERALE OVERHEIDSDIENST SERVICE PUBLIC FEDERAL
Werkgelegenheid, Arbeid Emploi, Travail et
en Sociaal Overleg Concertation sociale
Algemene Directie Collectieve Arbeidsbetrekkingen Direction générale Relations collectives de travail
Afdeling van het sectoraal overleg Division de la concertation sectorielle
ERRATUM ERRATUM
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
CCT n° 200903/CO/124 CAO nr. 200903/CO/124
du 02/07/2026 van 02/07/2026
Correction dans les deux langues : Verbetering in beide talen :
- A l'article 8 points 1° et 2°, la référence à l'ar­ - In artikel 8, punten 1° en 2° moet de verwij­
ticle 3, (...)" doit être remplacé par "article 7, zing naar "artikel 3,(...)" worden vervangen
(...)". door "artikel 7,(...)".
- A l'article 14, point 5, la référence à l'"article 11" - In artikel 14, punt 5 moet volgens de verwij­
doit être remplacé par "article 15". zing naar "artikel 11" worden vervangen door
"artikel 15".
Décision du Beslissing van
24NOV.2026
Neerlegging-Dépôt: 09/07/2026
Regist-Enregistr.: 16/07/2026
```

### pc124-cao-2026-07-02-rest-days p-3083ccfa31ebbd64494e812b (context by lk-98628534-b3b9-40be-a772-20a71cb5b72d)

```text
N°: 200903/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
Collectieve arbeidsovereenkomst Convention collective de travail du
van 2juli 2026 2 juillet 2026
Arbeidsduurvermindering Réduction de la durée du travail
Hoofdstuk 1-Toepassingsgebied Chapitre 1er - Champ d'application
```

### pc124-cao-2026-07-02-rest-days p-8e796c9308e33012be9f24c4 (context by lk-98628534-b3b9-40be-a772-20a71cb5b72d)

```text
Artikel 18. Indien de arbeider in de Article 18. Si au cours de la période de
referteperiode bij meerdere werkgevers was référence, l'ouvrier a été occupé chez plusieurs
tewerkgesteld, wordt er enkel overgegaan tot employeurs, la récupération se fait uniquement
terugvordering bij die werkgever(s) bij wie er een chez le(s) employeur(s) chez le(s)quel(s) il y a eu
overmatig gebruik van economische une utilisation excessive du chômage
werkloosheid geweest is voor de betrokken économique pour l'ouvrier concerné dans la
arbeider in de referteperiode. période de référence.
Er is een overmatig gebruik van economische Il y a une utilisation excessive du chômage
werkloosheid in de zin van vorig lid wanneer het économique au sens de l'alinéa précédent
resultaat van de volgende formule groter of gelijk lorsque le résultat de la formule suivante est
is aan 0,2185: égal ou supérieur à 0,2185 :
Aantal dagen eco bijWG Nombre de jours eco chez EMPL
Aantal dagen DmfA bij WG -vakantiedagen - rustdagen Nombre de jours Dmfa EMPL-jours vacances -jours repos
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 — CCT Réduction de la durée de travail 2027-2028 - 8
Het terug te vorderen bedrag wordt als volgt Le montant à récupérer est calculé comme suit :
berekend:
Aantal dagen eco bijWG Nombre de jours eco chez EMPL
Aantal vergoede dagen € 60 x---------------------- —------------------------------ Nombre de jours indemnisés € 60 x —------- ---------------------- ------------- ----- —
Aantal dagen eco in referteperiode Nombre de jours eco dans période de réf.
Hoofdstuk 5 - Geldigheidsduur Chapitre 5 - Durée de validité
```

### pc124-cao-2026-07-02-rest-days p-df0c2846f757a89324db3862 (cited by lk-98628534-b3b9-40be-a772-20a71cb5b72d)

```text
Artikel 19. Deze collectieve arbeidsovereen­ Article 19. Cette convention collective de travail
komst wordt gesloten voor een bepaalde duur. est conclue pour une durée déterminée. Elle
Ze treedt in werking op 1 november 2026 en entre en vigueur le 1er novembre 2026 et expire le
verstrijkt op 31 december 2028. 31 décembre 2028.
CAO Arbeidsduurvermindering 2027-2028 -02/07/2026 — CCT Réduction de la durée de travail 2027-2028 - 9
```

### pc124-cao-2026-07-02-rest-days p-484d43d3114f13e8a1ad6189 (context by lk-98628534-b3b9-40be-a772-20a71cb5b72d)

```text
Artikel 6. Voor 2028 moeten de rustdagen Article 6. Pour 2028, les jours de repos visés à
bedoeld in artikel 2 genomen worden op de l'article 2 doivent être pris aux dates suivantes :
volgende data:
Dinsdag 31 oktober 2028; Le mardi 31 octobre 2028 ;
Donderdag 2 november 2028; Le jeudi 2 novembre 2028 ;
Vrijdag 3 november 2028; Le vendredi 3 novembre 2028 ;
Woensdag 27 december 2028; Le mercredi 27 décembre 2028 ;
Donderdag 28 december 2028; Le jeudi 28 décembre 2028 ;
Vrijdag 29 december 2028. Le vendredi 29 décembre 2028.
```

### pc124-cao-2014-06-12-working-time-organisation p-e5922c1906aef793097309e4 (context by lk-9e97f20c-5644-46dd-b312-06e58f04057b, lk-ee8be655-010c-4ce4-8927-636e8c204e33)

```text
Artikel 4. Deze toetredingsovereenkomst, goedgekeurd door het Beperkt Comité van
het Paritair Comité voor het Bouwbedrijf, wordt bij het arbeidsreglement van de
onderneming gevoegd.
```

### pc124-cao-2014-06-12-working-time-organisation p-5d0f09fb799fd522602b151b (cited by lk-9e97f20c-5644-46dd-b312-06e58f04057b)

```text
Artikel 5. Deze toetredingsovereenkomst wordt afgesloten3:
D voor onbepaalde duur. De overeenkomst kan worden opgezegd per
aangetekend schrijven dat ten laatste 6 maanden vôôr het einde van elke
referentieperiode van één jaar, zoals bepaald door artikel 6 van de cao van
12 juni 2014, naar de werkgever wordt verzonden.
D voor een bepaalde duur van 2 jaar. De overeenkomst wordt stilzwijgend
verlengd, behoudens verzet per aangetekend schrijven dat ten laatste 6
maanden vôôr het einde van elke referentieperiode van één jaar, zoals
bepaald door artikel 6 van de cao van 12 juni 2014, naar de werkgever wordt
verzonden.
3
De geldigheidsduur van de toetredingsovereenkomst moet worden aangegeven door het juiste vakje
zwart te maken.
fifee.«'-,f7/e/eMree // .e////ele// Afflreinffardrejlegiedeereiffe. Ale.rAM
D voor een duur beperkt tot 2 jaar zonder stilzwijgende verlenging.
```

### pc124-cao-2014-06-12-working-time-organisation p-2b444c0684f87b10b1e0ac6e (context by lk-9e97f20c-5644-46dd-b312-06e58f04057b)

```text
Artikel 6. Deze overeenkomst treedt in werking op en
wordt gesloten onder voorbehoud van goedkeuring door het Beperkt Comité van het
Paritair Comité voor het Bouwbedrijf.
De ondertekenende partijen:
• Voor de onderneming:
(naam)
(functie)
(handtekening)
• Voor elke vakbondsorganisatie:
(naam)
(functie)
(handtekening)
(naam)
(functie)
(handtekening)
(naam)
(functie)
(handtekening)
COMMISSION PARITAIRE DE LA CONSTRUCTION
Convention d'adhésion du .. de
```

### pc124-cao-2014-06-12-working-time-organisation p-f794ebb8be7c6023635e7b93 (context by lk-9e97f20c-5644-46dd-b312-06e58f04057b)

```text
Article 4. Cette convention d'adhésion, approuvée par le Comité restreint de la
Commission paritaire de la construction, sera jointe au règlement de travail de
l'entreprise.
```

### pc124-cao-2014-06-12-working-time-organisation p-5490ae22f26347893dd3c8ae (cited by lk-9e97f20c-5644-46dd-b312-06e58f04057b)

```text
Article 5. Cette convention d'adhésion est conclue3:
• pour une durée indéterminée. Elle peut être dénoncé par lettre recommandée
adressée à l'employeur au plus tard 6 mois avant la fin de chaque période de
référence d'un an définie par l'article 6 de la CCT du 12 juin 2014.
D pour une durée déterminée de 2 ans. Elle est reconduite tacitement sauf
opposition exprimée par lettre recommandée adressée à l'employeur au plus
tard 6 mois avant la fin de chaque période de référence d'un an définie par
l'article 6 de la CCT du 12 juin 2014.
• pour une durée limitée à 2 ans sans tacite reconduction.
3
La durée de validité de l'acte d'adhésion doit être précisée en noircissant la case qui convient.
eff-,>«9«e ...15:747.4fezemenv •e.m.seuve "e:/.. ///,/,:e« er///// ezeifflaiaren
```

### pc124-cao-2014-06-12-working-time-organisation p-7acec496d7aa41efda7be3c8 (context by lk-9e97f20c-5644-46dd-b312-06e58f04057b)

```text
Article 6. Cette convention entre en vigueur le et est
conclue sous réserve d'approbation par le Comité restreint de la Commission
paritaire.
Les parties signataires:
• Pour l'entreprise:
(nom)
(fonction)
(signature)
• Pour chacune des organisations syndicales:
(nom)
(fonction)
(signature)
(nom)
(fonction)
(signature)
(nom)
(fonction)
(signature)
```

### pc124-cao-2014-06-12-working-time-organisation p-806bca6eb584aedca571d9e1 (cited by lk-9e97f20c-5644-46dd-b312-06e58f04057b, lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
§ 2. In afwijking van paragraaf 1, wordt de § 2. Par dérogation au paragraphe 1 er, la période
inhaalperiode van één jaar vastgesteld van 1 juli tot annuelle de récupération est fixée du 1er juillet au
30 juni vbor de ondernemingen waarvan de 30 juin pour l'es entreprises dont l'activité consiste
activiteit bestaat uit het uitvoeren van: en l'exécution:
• het aanleggen van installaties voor verwar- • de travaux d'installation de chauffage, de
ming, luchtverversing en klimaatregeling; ventilation et de conditionnement d'air;
• het aanleggen van sanitaire installaties • de travaux d'installations sanitaires.
Afdelinq 1. Toetredinqsmodaliteiten Section 1. Modalités d'adhésion
```

### pc124-cao-2014-06-12-working-time-organisation p-bd70deb8bff18c17a1f207f3 (context by lk-caec6365-8166-4c80-b551-83772d65952b)

```text
§1 bis) of van het quotum overuren (artikel années de la limite interne (article 26bis,
26bis, §2bis) tot maximum 143 uur per jaar, §1erbis) ou du quota d'heures supplémentaires
(article 26bis, §2bis),
• niet te onderhandelen over bijkomende • à ne pas négocier d'avantages
voordelen bij de verhoging van de interne supplémentaires lors de l'augmentation à 143
grens (artikel 26bis, §1 bis) of van het quotum heures maximum par année de la limite interne
overuren (artikel 26bis, §2bis) tot maximum (article 26bis, §1erbis) ou du quota d'heures
143 per uur.jaar. supplémentaires (article 26bis, §2bis).
Afdeling 2. Goedkeurinasprocedure Section 2. Procédure d'approbation
```

### pc124-cao-2014-06-12-working-time-organisation p-39e6e5878da28573cb26b6a5 (cited by lk-caec6365-8166-4c80-b551-83772d65952b)

```text
Artikel 10. § 1. Het Beperkt Comité (artikel 44 van Article 10. § 1". Le Comité restreint (article 44 de
de CAC van 22 december 2005) spreekt zich uit bij la CCT du 22 décembre 2005) se prononce par
gemotiveerde beslissing. décision motivée.
Deze beslissing wordt genomen bij eenparigheid Cette décision est prise, à l'unanimité des
van de aanwezige leden, binnen een termijn van membres présents, dans un délai de six semaines
zes weken vanaf de datum waarop de Voorzitter à dater du jour de la réception, par le Président de
van het Paritair comité het volledige dossier heeft la Commission paritaire, du dossier complet tel que
ontvangen, zoals omschreven in paragraaf 2. défini au paragraphe 2.
Op gemotiveerd verzoek van een lid van het Sur demande motivée d'un membre du Comité
Beperkt Comité, kan de bij lid 1 bedoelde termijn restreint, le délai de six semaines visé à l'alinéa 1er
van zes weken met twee weken worden verlengd. peut être prolongé d'une période de deux
De Voorzitter van het Paritair comité brengt de semaines. Le Président de la Commission paritaire
werkgever op de hoogte van de verlenging van de informe l'employeur de la prolongation du délai.
termijn.
```

### pc124-cao-2014-06-12-working-time-organisation p-c8b8171120786a44943da725 (context by lk-caec6365-8166-4c80-b551-83772d65952b)

```text
§ 2. Het dossier is volledig wanneer het aile in § 2. Le dossier est complet lorsqu'il comporte tous
deze overeenkomst vastgestelde documenten en les documents et éléments déterminés par cette
elementen bevat. convention.
```

### pc124-cao-2014-06-12-working-time-organisation p-d2ca8b9298e38a1feaddaa38 (context by lk-caec6365-8166-4c80-b551-83772d65952b)

```text
§ 3. De bevoegdheid van het Beperkt Comité is § 3. La compétence du Comité restreint est
strikt beperkt tot het nazicht van de conformiteit strictement limitée à la vérification de la conformité
van de toetredingsovereenkomsten en -akten met des actes et des conventions d'adhésion aux
de bepalingen van deze overeenkomst. dispositions de cette convention.
```

### pc124-cao-2014-06-12-working-time-organisation p-2a7cc5943fd7a93f7153881a (cited by lk-caec6365-8166-4c80-b551-83772d65952b)

```text
Artikel 11. De Voorzitter van het Paritair comité Article 11. Le président de la Commission paritaire
brengt de werkgever binnen 8 dagen op de hoogte informe l'employeur dans les 8 jours de la décision
van de beslissing van het beperkt comité. arrêtée par le Comité restreint.
Indien binnen de in artikel 10 bedoelde termijn A défaut d'une décision dans le délai visé à l'article
geen beslissing wordt genomen, wordt de 10, la convention d'adhésion ou l'acte d'adhésion
toetredingsovereenkomst of -akte ais goedgekeurd est considéré comme ayant été approuvé.
beschouwd.
In geval van een gemotiveerde weigering tot En cas de refus motivé d'approbation dans le délai
goedkeuring binnen de in artikel 10 bedoelde visé à l'article 10, la convention ou l'acte
termijn, kan de toetredingsovereenkomst of -akte d'adhésion ne peuvent être considérés comme
niet worden beschouwd ais opgesteld in uitvoering ayant été établis en exécution de cette convention.
van deze overeenkomst.
Arbeidstijdorganisatie - CAO - 12/06/2014 - CCT - Organisation du temps de travail -5
Areme 7 4t 41/ .1e/A eeid:
Hoofdstuk 4 — Wijziging van de CAO van 22 Chapitre 4— Modification à la CCT du 22
december 2005 décembre 2005
```

### pc124-cao-2014-06-12-working-time-organisation p-119962e3159f3a08032b7d52 (context by lk-caec6365-8166-4c80-b551-83772d65952b)

```text
Artikel 12. Er wordt een artikel 53b1s toegevoegd Article 12. Un article 53bis est ajouté dans le
in Hoofdstuk 7 (Andere arbeidsregelingen) van de Chapitre 7 (Autres régimes de travail) de la CCT du
CAO van 22 december 2005. Dit artikel luidt ais 22 décembre 2005. Cet article est libellé comme
volgt: suit:
"Artikel 53bis. § 1. Bi] afwijking van artikel 4,2° van "Article 53bis. § 1 er. Par dérogation à l'article 4, 2°
de wet van 6 april 1960 betreffende de uitvoering de la loi du 6 avril 1960 concernant l'exécution de
van bouvvwerken, is het toegestaan om in de travaux de construction, il est permis dans les
ondernemingen zoals bedoeld in artikel 1 op entreprises visées à l'article 1 er d'occuper le
zaterdag studenten te werk te stellen die samedi des étudiants qui suivent un enseignement
bouwonderwijs volgen. Deze tewerkstelling heeft construction. Cette occupation s'effectue
plaats overeenkomstig de regels betreffende de conformément aux règles relatives à l'occupation
tewerkstelling van studenten, meer bepaald met des étudiants, notamment en ce qui concerne la
betrekking tot de veiligheidsreglementering. Een réglementation de la sécurité. Une CCT distincte
afzonderlijke CAO regelt de procedureregels en de détermine les règles de procédure et les modalités
bijzondere voorwaarden voor deze tewerkstelling." particulières relatives à cette occupation."
Hoofdstuk 5— Wijziging van de CAO van 27 Chapitre 5— Modification à la CCT du 27
november 2008 novembre 2008
```

### pc124-cao-2023-06-26-training-employment p-d87d4aada5ae01d33d9bd49d (context by lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

```text
§ 2. Voor het deel van het opleidingsprogrammadat § 2. Pour la partie du programme de formation qui
betrekking heeft op de aanvullende theoretische concerne la formation théorique complémentaire
opleiding aangepast aan het beroep mag een adaptée au métier, un maître-mentor peut assurer
meester-mentor gelijktijdig maximaal 9 arbeiders simultanément l'accompagnement de maximum
begeleiden 9 ouvriers.
```

### pc124-cao-2023-06-26-training-employment p-d31e7c07ee34d06eeeadc61c (cited by lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

```text
§ 3. Voor de uren bedrijfsinterne opleiding heeft de § 3. L'ouvrier a droit à sa rémunération normale à
arbeider recht op de betaling, door de werkgever, charge de l'employeur pour les heures de
van zijn normale loon. formation interne en entreprise.
Afdeiing 6. Financiële tussenkomsten Section 6. Interventions financières
Artikel55. Binnen de grenzen van de beschikbare Article 55. Dans les limites des disponibilités
middelen van Constructiv geniet de werkgever een budgétaires de Constructiv, l'employeur bénéficie
premie die jaarlijks 1.000,00 euro per meester- d'une prime d'un montant annuel de 1.000,00 € par
mentor die een bedrijfsinterne opleiding op zich un maître-mentor qui a assuré une formation
heeft genomen. Deze premie wordt ten vroegste interne en entreprise. Cette prime est payée, au
betaald in de loop van de 13de maand volgend op plus tôt dans le courant du 13ème mois qui suit la
het afsluiten van de bij artikel 49 van deze conclusion de l'annexe visée à l'article 49 de cette
overeenkomst bedoelde bijlage. Deze premie is niet convention. Cette prime n'est pas cumulable avec
cumuleerbaar met de door artikel27 van de cao van la prime de 1.000,00 € visée par l'article 27 de la
26 juni 2023 over duurzame beroepsintegratie, cet du 26 juin 2023 relative à l'insertion durable,
herintegratie en opleiding van risicogroepen réinsertion et formation professionnelle des
bepaalde premie van € 1.000,00. groupes à risque.
Bij voortijdig vertrek van de arbeider wordt het En cas de départ anticipé de l'ouvrier, le montant
bedrag van de jaarlijkse premie berekend op basis de la prime annuelle est calculé en fonction du
van het aantal verstreken maanden van de nombre de mois écoulés de la période
Organisatie opleidings/tewerkstellingsstelsels - CAO - 26/06/2023 - CCT - Organisation régimes formation/emploi - 20
```

### pc124-cao-2023-06-26-training-employment p-2a293d3b0c9d6abdd33584d2 (cited by lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

```text
mentorperiode overeengekomen in de bij artikel 49 d'accompagnement convenue dans l'annexe visée
van deze overeenkomst bedoelde bijlage. à l'article 49 de cette convention.
Artikel56. § 1. Onverminderd de tussenkomsten Article 56. § 1er• Sans préjudice des interventions
bedoeld in de artikelen 38 en 39 van deze prévues aux articles 38 et 39 de cette convention,
overeenkomst, en binnen de grenzen van de dans les limites des disponibilités budgétaires,
beschikbare middelen, betaalt Constructiv aan de Constructiv paie à l'employeur un montant
werkgever een forfaitair bedrag van € 25,00 per forfaitaire de 25,00 € par heure de formation
effectief gevolgd opleidingsuur. Voor de effectivement suivie. Pour les heures de formation
opleidingsuren in de onderneming die in en entreprise qui peuvent bénéficier d'une
aanmerking kunnen komen voor een tussenkomst intervention des autorités régionales ou
van de gewestelijke of gemeenschapsoverheden communautaires, le système sectoriel de
wordt de sectorale regeling van "terugbetaling- "remboursement-subrogation" prévu par l'article
indeplaatsstelling" bepaald bij artikel 39, § 2 in 39, § 2 de cette convention est mis en œuvre dans
werking gesteld in het kader van de toepassing van le cadre de l'application de ce chapitre 5.
dit hoofdstuk 5.
```

### pc124-cao-2023-06-26-training-employment p-7c4916a697ae1524159d220e (context by lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

```text
§ 2. Werkgevers die nog betalingen verschuldigd § 2. Les employeurs qui sont débiteurs envers
zijn aan Constructiv, met inbegrip van het stelsel Constructiv, en ce compris le régime des timbres
van de getrouwheids- en weerverletzegels, worden fidélité et intempéries, sont exclus de l'application
uitgesloten van de toepassing van deze sectorale de ce système sectoriel. Le Comité de gestion
regeling. Het in artikel 23 van de statuten van prévu à l'article 23 des statuts de Constructiv
Constructiv bedoelde Beheerscomité staat de autorise le paiement de l'intervention sectorielle
betaling van de sectorale tussenkomst toe aan aux employeurs qui, devenus débiteurs envers
werkgevers die, nadat ze bedragen verschuldigd Constructiv, ont régularisé leur situation.
waren aan Constructiv, hun situatie geregulariseerd
hebben.
Hoofdstuk 6. Gemeenschappelijke Chapitre 6. Dispositions communes
bepalingen
Artikel57. Constructiv is belast met de organisatie Article 57. Constructiv est chargé de
van en de controle op de toepassing van de door l'organisation et du contrôle de l'application des
deze titel georganiseerde opleidingsstelsels. régimes de formation organisés par ce titre.
Artikel58. Het Beheerscomité bedoeld in artikel 23 Article 58. Le Comité de gestion prévu à l'article
van de statuten van Constructiv stelt jaarlijks een 23 des statuts de Constructiv établira un rapport
evaluatieverslag op met de volgende gegevens: d'évaluation annuel qui contiendra les données
suivantes:
• de deelname van alle looncategorieën en leef- • la participation de toutes les catégories
```

### pc124-cao-2023-06-26-training-employment p-1cf8d2a2b908a6fecc3002d6 (context by lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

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

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-b7635140a570fbebcfed27eb (cited by lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

```text
Art. 56. § 1. Onverminderd de tussenkomsten bedoeld in de Art. 56. § 1er. Sans préjudice des interventions prévues aux articles
artikelen 38 en 39 van deze overeenkomst, en binnen de grenzen van de 38 et 39 de cette convention, dans les limites des disponibilités
beschikbare middelen, betaalt Constructiv aan de werkgever een budgétaires, Constructiv paie à l’employeur un montant forfaitaire de
forfaitair bedrag van 25,00 EUR per effectief gevolgd opleidingsuur. 25,00 EUR par heure de formation effectivement suivie. Pour les heures
Voor de opleidingsuren in de onderneming die in aanmerking kunnen de formation en entreprise qui peuvent bénéficier d’une intervention
komen voor een tussenkomst van de gewestelijke of gemeenschaps- des autorités régionales ou communautaires, le système sectoriel de
overheden wordt de sectorale regeling van ″terugbetaling- ″remboursement-subrogation″ prévu par l’article 39, § 2 de cette
indeplaatsstelling″ bepaald bij artikel 39, § 2 in werking gesteld in het convention est mis en œuvre dans le cadre de l’application de ce
kader van de toepassing van dit hoofdstuk V. chapitre V.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-ca304a997dca7daff3ae5a48 (cited by lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

```text
§ 2. Werkgevers die nog betalingen verschuldigd zijn aan Constructiv, § 2. Les employeurs qui sont débiteurs envers Constructiv, en ce
met inbegrip van het stelsel van de getrouwheids- en weerverletzegels, compris le régime des timbres fidélité et intempéries, sont exclus de
worden uitgesloten van de toepassing van deze sectorale regeling. Het l’application de ce système sectoriel. Le comité de gestion prévu à
in artikel 23 van de statuten van Constructiv bedoelde beheerscomité l’article 23 des statuts de Constructiv autorise le paiement de l’inter-
staat de betaling van de sectorale tussenkomst toe aan werkgevers die, vention sectorielle aux employeurs qui, devenus débiteurs envers
nadat ze bedragen verschuldigd waren aan Constructiv, hun situatie Constructiv, ont régularisé leur situation.
geregulariseerd hebben.
HOOFDSTUK VI. — Gemeenschappelijke bepalingen CHAPITRE VI. — Dispositions communes
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-381facbd2526f592906fc688 (context by lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

```text
Art. 57. Constructiv is belast met de organisatie van en de controle Art. 57. Constructiv est chargé de l’organisation et du contrôle de
op de toepassing van de door deze titel georganiseerde opleidingsstel- l’application des régimes de formation organisés par ce titre.
sels.
```

### pc124-cao-2023-06-26-training-employment-binding-royal-decree-2024-08-12 p-2c11c245fd0ffe5975492a2d (context by lk-e79dfb09-4500-4353-9a5f-ac5a85a125a4)

```text
Art. 55. Binnen de grenzen van de beschikbare middelen van Art. 55. Dans les limites des disponibilités budgétaires de Cons-
Constructiv geniet de werkgever een premie die jaarlijks 1 000,00 EUR tructiv, l’employeur bénéficie d’une prime d’un montant annuel
per meester-mentor die een bedrijfsinterne opleiding op zich heeft de 1000,00 EUR par un maître-mentor qui a assuré une formation
genomen. Deze premie wordt ten vroegste betaald in de loop van de interne en entreprise. Cette prime est payée, au plus tôt dans le courant
13de maand volgend op het afsluiten van de bij artikel 49 van deze du 13ème mois qui suit la conclusion de l’annexe visée à l’article 49 de
overeenkomst bedoelde bijlage. Deze premie is niet cumuleerbaar met cette convention. Cette prime n’est pas cumulable avec la prime de
de door artikel 27 van de collectieve arbeidsovereenkomst van 1 000,00 EUR visée par l’article 27 de la convention collective de travail
26 juni 2023 over duurzame beroepsintegratie, herintegratie en oplei- du 26 juin 2023 relative à l’insertion durable, la réinsertion et la
ding van risicogroepen bepaalde premie van 1 000,00 EUR. formation professionnelle des groupes à risque.
Bij voortijdig vertrek van de arbeider wordt het bedrag van de En cas de départ anticipé de l’ouvrier, le montant de la prime
jaarlijkse premie berekend op basis van het aantal verstreken maanden annuelle est calculé en fonction du nombre de mois écoulés de la
van de mentorperiode overeengekomen in de bij artikel 49 van deze période d’accompagnement convenue dans l’annexe visée à l’article 49
overeenkomst bedoelde bijlage. de cette convention.
```

### pc124-cao-2014-06-12-working-time-organisation p-2688698f0d5fae4f0416e78b (context by lk-ee8be655-010c-4ce4-8927-636e8c204e33)

```text
Artikel 3. Deze overeenkomst heeft tot doel:
1. artikel 26bis, §1 bis van de arbeidswet van 16 maart 1971 ten uitvoer te leqqen
(verhoqinq van de interne qrens)
In uitvoering van artikel 26bis, §1 bis van de arbeidswet van 16 maart 1971 wordt de
interne grens van 91 uur verhoogd tot maximaal 143 uur op jaarbasis.
2. artikel 26bis, §2bis van de arbeidswet van 16 maart 1971 ten uitvoer te leqqen
(verhoqinq van het quotum overuren)
In uitvoering van artikel 26bis, §2bis van de arbeidswet van 16 maart 1971 wordt de
interne grens van 91 uur verhoogd tot 143 uur op voorwaarde dat de overuren
gebaseerd zijn op artikel 25 (buitengewone vermeerdering van werk) of op artikel 26,
```

### pc124-cao-2014-06-12-working-time-organisation p-9a5624df4e32b292b0ce1e56 (cited by lk-ee8be655-010c-4ce4-8927-636e8c204e33)

```text
§1, 3° (arbeid die door een onvoorziene noodzakelijkheid wordt vereist) van de
arbeidswet van 16 maart 1971.
Het aantal overuren op basis van artikel 25 (buitengewone vermeerdering van werk)
of van artikel 26, §1, 3° (arbeid die door een onvoorziene noodzakelijkheid wordt
vereist) van de arbeidswet van 16 maart 1971 dat de arbeider mag kiezen om niet te
recupereren bij toepassing van artikel 26bis, §2bis, van dezelfde wet, wordt op
maximaal 143 uur per jaar gebracht.
```

### pc124-cao-2014-06-12-working-time-organisation p-12060ed289e63dd6dec66a61 (cited by lk-ee8be655-010c-4ce4-8927-636e8c204e33)

```text
§1, 30 (arbeid die door een onvoorziene noodzakelijkheid wordt vereist) van de
arbeidswet van 16 maart 1971.
1 Datum van ondertekening van de toetredingsakte in de onderneming.
2 of van zijn gedelegeerde. De hier opgegeven identiteit moet dezelfde zijn ais die van de ondertekenaar
onderaan het formulier.
dv/. /..(///,05 efflra ..anegffleraffle::,:kee:MAW .e..e/Me F;y" ////, /edx«,="ee:::ffl
Het aantal overuren op basis van artikel 25 (buitengewone vermeerdering van werk)
of van artikel 26, §1, 30 (arbeid die door een onvoorziene noodzakelijkheid wordt
vereist) van de arbeidswet van 16 maart 1971 dat de arbeider mag kiezen om niet te
recupereren bij toepassing van artikel 26bis, §2bis, van dezelfde wet, wordt op
maximaal 143 uur per jaar gebracht.
4. Geldiqheidsduur van de toetredin sakte3
Deze toetredingsakte is geldig
• voor onbepaalde duur. De aide kan worden opgezegd per aangetekend
schrijven dat ten laatste 6 maanden vex5r het einde van elke referentieperiode
van één jaar, zoals bepaald door artikel 6 van de cao van 12 juni 2014, naar
de werkgever wordt verzonden.
D voor een bepaalde duur van 2 iaar. De akte wordt stilzwijgend verlengd,
behoudens verzet per aangetekend schrijven dat ten laatste 6 maanden vôôr
het einde van elke referentieperiode van één jaar, zoals bepaald door artikel 6
```

### pc124-cao-2014-06-12-working-time-organisation p-36f621e0751e4a410341dac2 (context by lk-ee8be655-010c-4ce4-8927-636e8c204e33)

```text
Artikel 1. Deze CAO is van toepassing op Article 1. Cette CCT s'applique aux employeurs
werkgevers van de ondernemingen die ressorteren des entreprises ressortissant à la Commission
onder het Paritair Comité voor het Bouwbedrijf en paritaire de la Construction et aux ouvriers qu'ils
op de arbeiders die zij tewerkstellen. occupent.
Onder "arbeiders" wordt verstaan de arbeiders en Par "ouvriers", on entend les ouvriers et les ouvriè-
de arbeidsters. res.
Hoofdstuk 2 — Doel van de CAO Chapitre 2 — Objet de la CCT
Art ikel 2. Deze CAO heeft tot doel de wet van 17 Article 2. Cette CCT a pour objet de mettre en
augustus 2013 over de modernisering van het oeuvre la loi du 17 août 2013 relative à la
arbeidsrecht uit te voeren en de volgende CAO's te modernisation du droit du travail et de modifier les
wijzigen: CCT suivantes:
• CAO van 22 december 2005 betreffende de • CCT du 22 décembre 2005 relative à
arbeidstijdorganisatie (registratienummer l'organisation du temps de travail (n°
78810/C0/124); d'enregistrement 78810/C0/124);
• CAO van 27 november 2008 tot vaststelling • CCT du 27 novembre 2008 fixant des règles
van nadere regels inzake de toepassing van de d'application du temps de disponibilité
voorziene beschikbaarheidtijd voor bepaalde prévisible pour certaines entreprises qui
ondernemingen die ressorteren onder het ressortissent à la Commission paritaire de la
Paritair Comité voor het Bouwbedrijf Construction (n° d'enregistrement
(registratienummer 91407/C0/124). 91407/C0/124).
```

### pc124-cao-2014-06-12-working-time-organisation p-c39ab18ded84cc6680f0c087 (cited by lk-ee8be655-010c-4ce4-8927-636e8c204e33)

```text
Artikel 3. Deze CAO is gesloten onder meer in Article 3. Cette CCT est notamment conclue en
toepassing van de bepalingen van: exécution des dispositions:
• het sectoraal akkoord van 10 april 2014, • de l'accord sectoriel du 10 avril 2014,
• de arbeidswet van 16 maart 1971, • de la loi du 16 mars 1971 sur le travail,
• de wet van 17 maart 1987 en de collectieve • de la loi du 17 mars 1987 et de la convention
arbeidsovereenkomst nr. 42 van 2 juni 1987 collective de travail n° 42 du 2 juin 1987
betreffende de invoering van nieuwe arbeids- relatives à l'instauration de nouveaux régimes
regelingen in de ondernemingen, de travail dans les entreprises,
Arbeidstijdorganisatie CAO — 12/06/2014— CCT — Organisation du temps de travail — 1
e effee7 yMed:
". fe,94.,e17 Affleffl...jeeleeraggreeXaMereeee efflgedffleffleeelYeeeDY.eoe, • "•<«. A«*.•<$.
• de wet van 17 augustus 2013 betreffende de • de la loi du 17 août 2013 relative à la
modernisering van het arbeidsrecht en modernisation du droit du travail et portant des
houdende diverse bepalingen dispositions diverses
• het koninklijk besluit van 11 september 2013 • de l'arrêté royal du 11 septembre 2013
tot vaststelling van de onderhandelingsproce- déterminant les procédures de négociations
dures voor het verhogen van de interne grens pour augmenter la limite interne de la durée du
van de arbeidsduur die in de loop van een travail à respecter dans le courant d'une
referteperiode moet worden nageleefd en van période de référence et le quota d'heures
het quotum overuren waarvoor de werknemer supplémentaires pour lesquelles le travailleur
```

### pc124-cao-2014-06-12-working-time-organisation p-ca291e5747203eed95ecb051 (context by lk-ee8be655-010c-4ce4-8927-636e8c204e33)

```text
kan afzien van de inhaalrust in toepassing van peut renoncer à la récupération en vertu de
```

### pc124-cao-2014-12-04-constructiv-information p-719828eedf318678850d2b10 (context by lk-eea45eb7-203b-4829-be69-59c1fa108c52)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is Article 1 • La présente convention collective de
van toepassing op de werkgevers en de arbeiders travail s'applique aux employeurs et ouvriers des
van de ondernemingen die onder de bevoegdheid entreprises relevant de la compétence de la
van het Paritair Comité voor het Bouwbedrijf Commission paritaire de la construction.
ressorteren.
Onder "arbeiders" wordt verstaan, de arbeiders en On entend par "ouvriers", les ouvriers et les
de arbeidsters. ouvrières.
```

### pc124-cao-2014-12-04-constructiv-information p-f9f9c844d5f6047bc41250f9 (cited by lk-eea45eb7-203b-4829-be69-59c1fa108c52)

```text
Artikel 2. Het Nationaal Actiecomité voor Article 2. Le Comité National d'Action pour la
Veiligheid en Hygiëne in het Bouwbedrijf - navb- sécurité et l'hygiène dans la Construction - navb-
cnac Constructiv (navb-cnac Constructiv) moet cnac Constructiv (navb-cnac Constructiv) doit
beschikken over inlichtingen betreffende de disposer d'informations à propos des travaux
werken die de in artikel 1 bedoelde ondernemingen exécutés par les entreprises visées à l'article 1 et
uitvoeren en die aan de Rijksdienst voor de qui doivent être déclarés à l'Office National de
Sociale Zekerheid (RSZ) moeten aangegeven Sécurité Sociale (ONSS) en application de l'article
worden in toepassing van artikel 30bis, §7 van de 30bis, §7 de la loi du 27 juin 1969 révisant I'arrêté-
wet van 27 juni 1969 tot herziening van de loi du 28 décembre 1944 concernant la sécurité
besluitwet van 28 december 1944 betreffende de sociale des ouvriers.
maatschappelijke zekerheid der arbeiders.
Het bekomt deze inlichtingen volgens de II obtient ces informations conformément aux
modaliteiten vastgelegd in deze collectieve modalités fixées dans la présente convention
arbeidsovereenkomst. collective du travail.
```

