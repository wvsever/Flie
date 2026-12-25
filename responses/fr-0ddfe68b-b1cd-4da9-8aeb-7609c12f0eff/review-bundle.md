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
  "detail": "run by the remote factory executor at 4127be30033aeedfc55090e0999d8b948c425fcb"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.4,
  "detail": "run by the remote factory executor at 4127be30033aeedfc55090e0999d8b948c425fcb"
 }
]
```

## lk-741a77c3-da64-4ca0-8126-0def0a19af8a

- inputSha256: `9b83bc96ff64b390829e22083ac762b81b2217e2dc49d5338c7daa99d869b34a`
- dependencyDigests: `{}`
- passages: accidents-at-work-act-1971/p-607c66e2f1ee24230d5f0e01 (context), accidents-at-work-act-1971/p-73cc1a51b5debd01730d8e59 (cited), accidents-at-work-act-1971/p-8e159b3478147580a51c6efd (cited), accidents-at-work-act-1971/p-d5a44eb328160807ebc2bb94 (cited), accidents-at-work-act-1971/p-b25f2eb5860e2a40288fe31a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-741a77c3-da64-4ca0-8126-0def0a19af8a","kind":"threshold","title":"Accidents at work: the annual wage counts for compensation only up to a legal maximum (base amount EUR 36,841.97 at index 102.10, base 2004 = 100, from 1 January 2024); for minors temporarily unable to work it is at least EUR 5,496.09 at the same index; the amounts follow the index and those in force on the date of the accident apply (Accidents at Work Act art. 39)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-f8914123-76ae-408a-ad42-755998d8c635","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"accidents-at-work-act-1971","passageId":"p-73cc1a51b5debd01730d8e59","quote":"Overschrijdt het jaarloon het bedrag dat hierna wordt vermeld, dan komt het, voor de vaststelling van de vergoedingen en renten, slechts ten belope van dat bedrag in aanmerking"},{"id":"e2","sourceId":"accidents-at-work-act-1971","passageId":"p-d5a44eb328160807ebc2bb94","quote":"is het grensloon waarvan de vergoedingen en renten door de verzekeringsondernemingen worden ten laste genomen vastgesteld op 26 410 EUR."},{"id":"e3","sourceId":"accidents-at-work-act-1971","passageId":"p-d5a44eb328160807ebc2bb94","quote":"wordt ten laste genomen door"},{"id":"e4","sourceId":"accidents-at-work-act-1971","passageId":"p-8e159b3478147580a51c6efd","quote":"zijn uitsluitend deze die van kracht zijn op de datum van het ongeval."},{"id":"e5","sourceId":"accidents-at-work-act-1971","passageId":"p-73cc1a51b5debd01730d8e59","quote":"vanaf 1 januari 2024: 36.841,97 EUR (index 102,10; basis 2004=100)."},{"id":"e6","sourceId":"accidents-at-work-act-1971","passageId":"p-8e159b3478147580a51c6efd","quote":"(7)<W 2024-03-21/22, art. 9, 104; Inwerkingtreding : 01-01-2024>"},{"id":"e7","sourceId":"accidents-at-work-act-1971","passageId":"p-8e159b3478147580a51c6efd","quote":"Deze loonbedragen worden gekoppeld aan de schommelingen van het indexcijfer van de consumptieprijzen op de wijze bepaald door de Koning."},{"id":"e8","sourceId":"accidents-at-work-act-1971","passageId":"p-73cc1a51b5debd01730d8e59","quote":"de minderjarige werknemers die tijdelijk arbeidsongeschikt zijn, kan het in aanmerking te nemen loon niet lager zijn dan 5 496,09 EUR (index 102,10; basis 2004 = 100)."},{"id":"e9","sourceId":"accidents-at-work-act-1971","passageId":"p-73cc1a51b5debd01730d8e59","quote":"(NOTA : vanaf 1 januari 2018 : 43.460,34 EUR; zie <VARIA 2018-01-15/01, art. M, 091; Inwerkingtreding : 01-01-2018> )"},{"id":"e10","sourceId":"accidents-at-work-act-1971","passageId":"p-8e159b3478147580a51c6efd","quote":"(NOTA : vanaf 1 januari 2018 : 6.699,73 EUR; zie <VARIA 2018-01-15/01, art. M, 091; Inwerkingtreding : 01-01-2018> )"}],"actor":{"text":"Accident-at-work insurer or Fedris determining compensation and annuities: under art. 39bis the insurers bear compensation up to a limit wage (EUR 26,410 in the archived text, which the King may raise; not verified as current) and Fedris bears the difference between the compensation under art. 39 first paragraph and that limit wage; the employer is relevant as the source of the wage data on the accident declaration (the author's inference, not stated in art. 39).","evidenceIds":["e1","e2","e3"]},"action":{"text":"Takes the annual wage into account only up to the statutory ceiling when setting compensation and annuities.","evidenceIds":["e1"]},"conditions":[{"text":"The wage amounts used are exclusively those in force on the date of the accident.","evidenceIds":["e4"]}],"timing":[{"text":"The ceiling of EUR 36,841.97 (index 102.10, base 2004=100) applies from 1 January 2024, inserted by the law of 21 March 2024.","evidenceIds":["e5","e6"]}],"quantities":[{"text":"Base maximum EUR 36,841.97 at index 102.10 (base 2004=100), linked to the consumer price index in the manner set by the King.","evidenceIds":["e5","e7"]},{"text":"For minors temporarily unable to work, the wage taken into account is at least EUR 5,496.09 (index 102.10, base 2004=100); this minimum is also linked to the consumer price index through the paragraph on 'these wage amounts'.","evidenceIds":["e8","e7"]},{"text":"Archived notes to the Act: indexed amounts from 1 January 2018 (an earlier base amount) EUR 43,460.34 and EUR 6,699.73.","evidenceIds":["e9","e10"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-6eb5f9a0-f90a-4ebf-b1c4-44dc27a5d5e3, which joined rules with different periods. This record holds the rule and the base amounts of art. 39. The original keeps its text and history.","Source: Accidents at Work Act of 10 April 1971 (accidents-at-work-act-1971), Justel consolidated Dutch text as archived. The passages have no version ID and the registry records no effective dates, so force on the research date (8 December 2026) and later amendments were not verified against the Belgian Official Gazette.","The base amounts must not be used as the current figures. The indexed amounts are in lk-ee4c6b3b-839b-46bb-a9d9-9124ea728e5e (accidents in 2026) and lk-1598c586-85c2-418c-bdc6-4279a9be706e (accidents in 2025). The archived notes to the Act show indexed amounts only up to 2018 (EUR 43,460.34 and EUR 6,699.73 from 1 January 2018). The amounts from 1 January 2027 are not archived.","Art. 38/1 (basic wage for apprentices and the persons of art. 1/1) and the definition of the basic wage (arts. 34-38) were not read for this proposition.","Art. 39 refers for the accident-date rule to the wage amounts 'bedoeld in het (eerste en) derde lid'; the minimum for minors stands in the second paragraph and is reached through the index paragraph ('deze loonbedragen'). Applying the accident-date rule to both amounts is the natural reading (the title does so) but it is a reading, not the literal text.","Flie does not calculate accident compensation; the ceiling is context for the wage fields of the declaration form.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e5","e6"],"note":"Art. 39, first paragraph, 12°, inserted by the Act of 21 March 2024 (art. 9): base amount from 1 January 2024. Earlier base amounts applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The King may change the amounts; later amendments not checked."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-6eb5f9a0-f90a-4ebf-b1c4-44dc27a5d5e3","evidenceIds":["e1"],"note":"This record holds the rule and the base amounts of art. 39."}]}
```

## lk-7b973718-2cd1-4219-9e21-81221d70c22b

- inputSha256: `3a60fdd79bc06764af37cda1a93d9a8ef28871538ead55b229487c38afd84173`
- dependencyDigests: `{}`
- passages: constructiv-statutes-cao-2016/p-cb8c96eaf2c2fdf5a73fa4d2 (context), constructiv-statutes-cao-2016/p-fd789a0d37a62ef7fddcb624 (cited), constructiv-statutes-cao-2016/p-2a871ff6d1e2bc50489419c8 (cited), constructiv-statutes-cao-2016/p-a87b4e59f736235def3aa39f (context), constructiv-statutes-cao-2016/p-684397030b681d19795b0ccb (context), constructiv-statutes-cao-2016/p-e5a147b874f611703a4082a7 (cited), constructiv-statutes-cao-2016/p-6a63f2ab013b8268ceac5ef5 (context), constructiv-statutes-cao-2016/p-9038edb5d8182f1d4d83f28b (context), constructiv-statutes-cao-2016/p-2fdfba92833b0ebbe21c9624 (cited), constructiv-statutes-cao-2016/p-4f97826d90cc980fe9736584 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-6ee9b98ca4e33f7e140a7fb4 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-ad41b42967da3c1081679444 (cited), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-dbcd90176cb96568fdda19c1 (context), constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11/p-709f2f04ea5fa5326245041c (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-47214855143fd3676d202ff0 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-b6560837f44889b97e619711 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-4e7c30784d3b74ed24b6d0ab (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-513fbebe137d3401f59a5072 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-6b5a167b51b51c7924a42bb4 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-8ff9d35300c0a405aa66fdd8 (cited), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-bcd089dfdbbc01f8287841ea (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-90e1cd85c384c02939c518f5 (context), constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03/p-e1b32dab4b0c2f889f679ca8 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-7b973718-2cd1-4219-9e21-81221d70c22b","kind":"financial","title":"Constructiv statutes (agreement of 30 June 2016, from 1 October 2016): the contributions of PC 124 employers are fixed by generally binding agreements, as separate contributions for the listed benefits","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"constructiv-statutes-cao-2016","passageId":"p-fd789a0d37a62ef7fddcb624","quote":"koninklijk besluit algemeen verbindend verklaarde"},{"id":"e2","sourceId":"constructiv-statutes-cao-2016","passageId":"p-fd789a0d37a62ef7fddcb624","quote":"Het gaat om het bedrag van:"},{"id":"e3","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2a871ff6d1e2bc50489419c8","quote":"4a de bijdrage ter financiering van de bij artikel 4 § 4 des cotisations servant au financement de"},{"id":"e4","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2a871ff6d1e2bc50489419c8","quote":"50 de bijdrage ter financiering van het bij artikel 4 § 50 des cotisations servant au financement des"},{"id":"e5","sourceId":"constructiv-statutes-cao-2016","passageId":"p-2a871ff6d1e2bc50489419c8","quote":"6 de forfaitaire bijdrage ter financiering van de"},{"id":"e6","sourceId":"constructiv-statutes-cao-2016","passageId":"p-e5a147b874f611703a4082a7","quote":"§ 2. De inning en de invordering van de bijdrage § 2. La perception et le recouvrement de la\nbedoeld in artikel 29, 6 wordt verricht volgens de\n0\ncotisation visée à l'article 29, 6 est effectuée selon\n0\nmodaliteiten vastgesteld bij een bij koninklijk besluit les modalités fixées par une convention collective\nalgemeen verbindend verklaarde collectieve de travail rendue obligatoire par arrêté royal fixant\narbeidsovereenkomst tot vaststelling van de la cotisation forfaitaire due au Fonds de sécurité"},{"sourceId":"constructiv-statutes-cao-2016","passageId":"p-2fdfba92833b0ebbe21c9624","quote":"treedt in werking op 1 oktober 2016 en wordt entre en vigueur le 1er octobre 2016 et est conclue","id":"e7"},{"id":"e8","sourceId":"constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11","passageId":"p-ad41b42967da3c1081679444","quote":"Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage\ndu 30 juin 2016, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 30 juni 2016,\nparitaire de la construction, relative à la modification et la coordination gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de\ndes statuts du ″Fonds de sécurité d’existence des ouvriers de la wijziging en de coördinatie van de statuten van het ″Fonds voor\nconstruction - fbz-fse Constructiv″ dans le cadre de l’intégration des bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse\nfonds sectoriels. Constructiv″ in het kader van de integratie van de sectorfondsen."},{"id":"e9","sourceId":"constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11","passageId":"p-709f2f04ea5fa5326245041c","quote":"MONITEUR BELGE — 07.09.2017 — BELGISCH STAATSBLAD 82473"},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e11","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-b6560837f44889b97e619711","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de statuten van het fonds voor bestaanszekerheid \"Constructiv\"."},{"id":"e12","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-513fbebe137d3401f59a5072","quote":"Inhoudstafel van 18 december 2026"},{"id":"e13","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-8ff9d35300c0a405aa66fdd8","quote":"Artikel 4, § 1 van de statuten van Constructiv wordt aangevuld met een punt 16° dat als volgt luidt :\n\"16° een aanvullende vergoeding ten voordele van de arbeiders in een landingsbaan.\""},{"id":"e14","sourceId":"constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03","passageId":"p-e1b32dab4b0c2f889f679ca8","quote":"De als bijlage opgenomen wijziging treedt in werking op 1 januari 2026."}],"actor":{"text":"Employers referred to in art. 27 (PC 124 employers) owing contributions to Constructiv.","evidenceIds":["e1"]},"action":{"text":"The amount of contributions due is fixed by collective agreements made generally binding by royal decree; art. 29 lists separate numbered contributions, each financing benefits referred to in art. 4, and a flat-rate contribution financing the other art. 4 benefits.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"The flat-rate contribution of art. 29, 6° is collected as laid down in a generally binding agreement that fixes it (art. 32, § 2).","evidenceIds":["e6"]}],"timing":[{"text":"The agreement is generally binding under the royal decree of 11 August 2017 (Gazette 7 September 2017), with effect from 1 October 2016: under art. 32 of the Act of 5 December 1968 such a decree takes effect on the day the agreement enters into force, but never more than one year before its publication.","evidenceIds":["e8","e9","e10","e7"]},{"text":"The agreement of 19 March 2026, made generally binding by the royal decree of 3 December 2026 (Gazette 18 December 2026), only adds point 16° (a supplementary allowance for workers in an end-of-career job) to art. 4, § 1, of the statutes from 1 January 2026; it does not change art. 29.","evidenceIds":["e11","e12","e13","e14"]}],"limitations":["Research package rq-e929ab12b9da432196f0751d6e640ea5; reading of the deposited PC 124 collective agreement of 30 June 2016 (134501/CO/124, deposited 6 July 2016, registered 10 August 2016) amending and coordinating the statutes of the subsistence-security fund fbz-fse Constructiv (CAO text with annexes; bilingual two-column PDF, Dutch quoted).","The agreement entered into force on 1 October 2016 for an indefinite period and is generally binding from that date (royal decree of 11 August 2017, archived as constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11). The agreement of 19 March 2026 (199672/CO/124, archived as constructiv-statutes-cao-2026) states in its art. 2 that the statutes were last amended by the agreement of 30 June 2016; amendments after 19 March 2026 were not checked.","Two-column extraction interleaves Dutch and French on each line and has OCR errors (e.g. '9°' rendered as 'go', '1°' as 't,'); quotes keep the extracted characters.","Art. 29 passage p-2a871ff6d1e2bc50489419c8 is badly extracted (numbering split over lines, OCR '4a', '50' for 4°, 5°); the mapping of each contribution to an art. 4 item is read from fragments and must be checked against the original PDF.","Amounts and calculation: flat-rate amounts lk-17cc968d-1970-42f2-986e-5f87cbad773c (third quarter of 2026), lk-3d73761e-43ca-47c3-9e79-2ad477b9ac9d (fourth quarter of 2026) and lk-f8bfb664-d06f-4fe4-b4b1-d9bf6652bec5 (first quarter of 2027); calculation lk-4e73aa46-efcb-4919-897d-d59f6222cddf; wage-based contributions lk-332f1873-a5e5-436c-a591-c294e7148184. The duty to pay and its exceptions, among them the flexi-job exception from 1 July 2026 to 30 June 2027, are in lk-a152829a-8c45-46fc-bb89-cc7000f202b0.","Split on 25 December 2026 from lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45; this record states only arts. 27 to 29 and 32 of the statutes: how the contributions are fixed.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-10-01","evidenceIds":["e7"],"note":"Start of the agreement of 30 June 2016; generally binding from the same day (see timing)."},"applicationUntil":{"status":"OPEN_ENDED","note":"Concluded for an indefinite period; the amendment of 19 March 2026 does not change art. 29."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45","evidenceIds":["e1"],"note":"Successor for arts. 27 to 29 and 32 of the statutes: how the contributions are fixed."}]}
```

## lk-7c9dc345-e1ee-4633-bda8-9234cb2c0e9d

- inputSha256: `5167ed84f90287c56aa1aaa4323bf477913190876510c312b22516375c93d7e9`
- dependencyDigests: `{}`
- passages: cao-deposit-notice-2023-12-15/p-a7470766299776fe83ff3631 (context), cao-deposit-notice-2023-12-15/p-223ef70bab11ccc32e565a7d (cited), cao-deposit-notice-2023-12-15/p-d028f9ec1a4b05b54823d619 (context), pc124-cao-2023-10-12-adapted-availability-exemption-binding-royal-decree-2024-03-24/p-d13538fb6b5353aab8733a47 (context), pc124-cao-2023-10-12-adapted-availability-exemption-binding-royal-decree-2024-03-24/p-3833e3947f79f9c9e9719cb8 (cited), pc124-cao-2023-10-12-adapted-availability-exemption-binding-royal-decree-2024-03-24/p-d4fdb13e4eedfb931cc94e47 (context), pc124-cao-2023-10-12-adapted-availability-exemption-binding-royal-decree-2024-03-24/p-cabee284364d6197ad7eb094 (cited), pc124-cao-2023-10-12-adapted-availability-exemption-binding-royal-decree-2024-03-24/p-29180ce57df58fd2a13d715f (context), pc124-cao-2023-10-12-adapted-availability-exemption-binding-royal-decree-2024-03-24/p-c54e833660d0eab8670a2941 (context), pc124-cao-2023-10-12-adapted-availability-exemption-binding-royal-decree-2024-03-24/p-b654c649156885eaf5e92b74 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (cited), collective-agreements-act-1968/p-36a9cc3e736c8903030147ce (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7c9dc345-e1ee-4633-bda8-9234cb2c0e9d","kind":"reference","title":"PC 124 deposit notice (2023) identifies agreement 183494 on exemption from adapted availability, valid from 1 January 2025 until 31 December 2026","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"cao-deposit-notice-2023-12-15","passageId":"p-223ef70bab11ccc32e565a7d","quote":"PARITAIR COMITE VOOR HET BOUWBEDRIJF\nCollectieve arbeidsovereenkomst gesloten op 12/10/2023, neergelegd op 18/10/2023 en geregistreerd op 31/10/2023.\n- onderwerp : Vrijstelling van de verplichting van aangepaste beschikbaarheid 2025-2026"},{"id":"e2","sourceId":"cao-deposit-notice-2023-12-15","passageId":"p-223ef70bab11ccc32e565a7d","quote":"- vervanging van overeenkomst nummer 181693 van 26/06/2023\n- geldigheidsduur : van 01/01/2025 tot 31/12/2026\n- registratienummer : 183494/CO/1240000."},{"id":"e3","sourceId":"pc124-cao-2023-10-12-adapted-availability-exemption-binding-royal-decree-2024-03-24","passageId":"p-3833e3947f79f9c9e9719cb8","quote":"overgenomen collectieve arbeidsovereenkomst van 12 oktober 2023, du 12 octobre 2023, reprise en annexe, conclue au sein de la\ngesloten in het Paritair Comité voor het bouwbedrijf, tot vaststelling, Commission paritaire de la construction, fixant, pour la période allant\nvoor de periode van 1 januari 2025 tot 31 december 2026, van de du 1er janvier 2025 au 31 décembre 2026, les conditions d’octroi de la"},{"id":"e4","sourceId":"pc124-cao-2023-10-12-adapted-availability-exemption-binding-royal-decree-2024-03-24","passageId":"p-3833e3947f79f9c9e9719cb8","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e5","sourceId":"pc124-cao-2023-10-12-adapted-availability-exemption-binding-royal-decree-2024-03-24","passageId":"p-cabee284364d6197ad7eb094","quote":"BELGISCH STAATSBLAD — 19.04.2024 — MONITEUR BELGE"},{"id":"e6","sourceId":"pc124-cao-2023-10-12-adapted-availability-exemption-binding-royal-decree-2024-03-24","passageId":"p-b654c649156885eaf5e92b74","quote":"een bepaalde duur. Ze treedt in werking op 1 januari 2025 en houdt op"},{"id":"e7","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e8","sourceId":"collective-agreements-act-1968","passageId":"p-6f9801d9ef90a1d85a94b6e4","quote":"Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd."},{"id":"e9","sourceId":"pc124-cao-2023-10-12-adapted-availability-exemption-binding-royal-decree-2024-03-24","passageId":"p-b654c649156885eaf5e92b74","quote":"van kracht te zijn op 31 december 2026."}],"actor":{"text":"PC 124 joint committee for the construction industry, as identified by the deposit notice.","evidenceIds":["e1"]},"action":{"text":"The notice identifies an agreement of 12 October 2023 on exemption from the obligation of adapted availability for 2025-2026, replacing agreement 181693 of 26 June 2023.","evidenceIds":["e1","e2"]},"timing":[{"text":"Concluded 12/10/2023, deposited 18/10/2023, registered 31/10/2023; stated validity 1 January 2025 to 31 December 2026.","evidenceIds":["e1","e2"]},{"text":"Agreement 183494 is generally binding from 1 January 2025: the royal decree of 24 March 2024 (Official Gazette of 19 April 2024) declares the agreement generally binding, and under art. 32 of the Act of 5 December 1968 such a decree takes effect from the date the agreement enters into force (1 January 2025). It stops having effect when the agreement expires on 31 December 2026.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9"]}],"limitations":["Research package rq-9a4d8e79db252956a8b302383079fe47; Belgian Official Gazette notice of 15 December 2023 (NUMAC 2023205951, per the source manifest) listing deposited collective agreements under art. 25 of the Act of 5 December 1968. A deposit notice (CAO deposit notice) records subject, dates, scope and registration number; it is not the text of the collective agreement.","The validity dates in the notice are a summary; the agreement text is archived (pc124-cao-2023-10-12-adapted-availability-exemption) and is annexed to the royal decree of 24 March 2024 (pc124-cao-2023-10-12-adapted-availability-exemption-binding-royal-decree-2024-03-24). Under its art. 3 (annex, p-17d94199319056eae6112edb and p-c54e833660d0eab8670a2941) the workers referred to in art. 3, §§ 1, 3 and 7, of the royal decree of 3 May 2007 can ask for the exemption from 1 January 2025 to 31 December 2026 only if they are dismissed by 30 June 2025 at the latest and were aged 60 or more by that date and at the end of the contract, and only if at the time of the request they are 62 or can show 42 years of career. The deposit notice itself states neither these conditions nor the royal decree, which came later. Later amendments are unverified. Under art. 26 of the 1968 Act (p-a697d61c3b1144682431b98f) the clauses of a joint-committee agreement on individual employment relations also bind the other employers and workers in its scope, 15 days after the notice, unless the individual contract contains a contrary written clause; for this agreement that matters only apart from the general binding force.","Concerns unemployment with company supplement / older workers' availability (SWT) rules, not time recording. The agreement ends on 31 December 2026. No successor agreement for 2027 is archived and no other record holds one; what applies from 1 January 2027 is unknown here.","No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e6","e2"],"note":"Art. 4 of the agreement and the deposit notice: in force from 1 January 2025."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e9","e2"],"note":"Exclusive. Art. 4: the agreement ceases to be in force on 31 December 2026. No successor is archived."},"verifiedOn":"2026-12-25"}}
```

## lk-7e37c98a-899f-4462-9bde-b587c569701d

- inputSha256: `951e0efa85788871c27f6b36dabbf6a4e0da42770c70f9fcc179ba7e75e5cfb9`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-3a219d4181e6e7494907924a (context), employment-contracts-act-1978/p-0106a7dc2c31f62a0b3d9246 (cited), employment-contracts-act-1978/p-6e84e365305c5a137ed37b5f (cited), employment-contracts-act-1978/p-2400fd446a6de41f5c360b48 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7e37c98a-899f-4462-9bde-b587c569701d","kind":"obligation","title":"Foster-parent leave (long-term placement): four extra weeks for requests and leave from 1 January 2025 to 31 December 2026, on top of the maximum of six weeks per foster parent (Employment Contracts Act, art. 30sexies, § 1)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-0106a7dc2c31f62a0b3d9246","quote":"eenmalig recht op pleegouderverlof gedurende een aaneengesloten periode van maximum zes weken."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-6e84e365305c5a137ed37b5f","quote":"pleegzorg waarvan bij aanvang duidelijk is dat het kind voor minstens zes maanden in hetzelfde pleeggezin bij dezelfde pleegouder of dezelfde pleegouders zal verblijven."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-0106a7dc2c31f62a0b3d9246","quote":"Het pleegouderverlof van zes weken per ouder wordt als volgt opgetrokken voor de pleegouder of voor beide pleegouders samen :"},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-0106a7dc2c31f62a0b3d9246","quote":"week vanaf 1 januari 2019;"},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-0106a7dc2c31f62a0b3d9246","quote":"met twee weken vanaf 1 januari 2021;"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-0106a7dc2c31f62a0b3d9246","quote":"met drie weken vanaf 1 januari 2023;"},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-0106a7dc2c31f62a0b3d9246","quote":"met vier weken vanaf 1 januari 2025;"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-0106a7dc2c31f62a0b3d9246","quote":"met vijf weken vanaf 1 januari 2027."},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-0106a7dc2c31f62a0b3d9246","quote":"Het tweede lid is enkel van toepassing op aanvragen gebeurd overeenkomstig paragraaf 4 vanaf de inwerkingtreding van de betrokken optrekking en voor zover het pleegouderverlof ten vroegste aanvangt vanaf diezelfde datum van inwerkingtreding."},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-0106a7dc2c31f62a0b3d9246","quote":"De Koning kan een vroegere datum van inwerkingtreding vastleggen voor het recht op de bijkomende weken"},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-0106a7dc2c31f62a0b3d9246","quote":"worden de bijkomende weken bedoeld in het tweede lid onderling tussen hen verdeeld, waarbij er, in voorkomend geval, rekening wordt gehouden met het recht op pleegouderverlof van de andere pleegouder als bedoeld in artikel 18bis"}],"actor":{"text":"Employee appointed foster parent who takes in a minor child in long-term foster care.","evidenceIds":["e1","e2"]},"action":{"text":"Has a right to four extra weeks of foster-parent leave on top of the maximum of six weeks per foster parent. The four weeks are for the foster parent or for both foster parents together.","evidenceIds":["e1","e7","e3"]},"conditions":[{"text":"The request to the employer (art. 30sexies, § 4) is made on or after 1 January 2025 and the leave starts on or after that date.","evidenceIds":["e7","e3","e9"]},{"text":"With two foster parents the extra weeks are divided between them, taking into account, where applicable, the leave of a self-employed co-parent under art. 18bis of royal decree no. 38 of 27 July 1967. The King may set how this is proved.","evidenceIds":["e11"]}],"exceptions":[{"text":"The King may set an earlier starting date for the second to fifth extra week.","evidenceIds":["e10"]}],"timing":[{"text":"The four weeks apply until the fifth extra week starts on 1 January 2027 (lk-4c06d796-0254-4961-ada3-8b56c0ed504f). A leave requested or started before 1 January 2027 does not get the fifth week, so a leave requested in 2026 that starts in 2027 keeps four extra weeks.","evidenceIds":["e7","e3","e8","e9"]},{"text":"Earlier steps: one extra week from 1 January 2019, two from 1 January 2021 and three from 1 January 2023, each under the same condition on the request and the start of the leave.","evidenceIds":["e3","e4","e5","e6","e9"]}],"quantities":[{"text":"Four extra weeks, once for both foster parents together.","evidenceIds":["e7","e3","e11"]}],"limitations":["Read in the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts, updated to 15 June 2026; later amendments and implementing royal decrees were not checked. Some characters in the quotations are damaged in the archived file and are kept as they are.","Whether a royal decree set an earlier starting date for one of the extra weeks was not checked.","The basic six weeks, doubling for a child with a disability, extra weeks for several children, notice, benefit and protection against dismissal are in lk-3347dd9d-76b7-46d3-98c8-9c95c2d5478c.","Split on 25 December 2026 from lk-ec9b74cb-750b-47e4-bab8-a5a86df4da33; this record states only the four extra weeks (1 January 2025 to 31 December 2026).","Research proposition, not validated; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e7","e3"],"note":"art. 30sexies, § 1, second paragraph, 4°."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e8"],"note":"Exclusive: from 1 January 2027 the increase is five weeks."},"transitional":[{"text":"A leave requested or started before 1 January 2027 keeps four extra weeks, also for the part of the leave after that day.","evidenceIds":["e8","e9"]}],"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-ec9b74cb-750b-47e4-bab8-a5a86df4da33","evidenceIds":["e7"],"note":"Successor for the four extra weeks (1 January 2025 to 31 December 2026)."}]}
```

## lk-9d9c2292-bbc0-4915-94b3-6c6d2b0ac5f8

- inputSha256: `28054377c44f0630598b09768b3c09d7d02147f0072fe2d2e18612f397b217d9`
- dependencyDigests: `{}`
- passages: circular-2020-c-38-withholding-exemption-construction-teams/p-38eced12d8a2de3ca2992734 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-639b638ae2c4040d7b96f04c (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-3ce906f3f5101a4ee59ad8fc (context), circular-2020-c-38-withholding-exemption-construction-teams/p-6490e9c4b767e939e1318d64 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-4378bc5f9a5a0216fceb0c33 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-78e3f990d86dfb99d9e909a6 (context), income-tax-code-art-275-5-income-2027/p-260e749426cb893288df202a (context), income-tax-code-art-275-5-income-2027/p-42491392f68060728172f5e4 (cited), income-tax-code-art-275-5-income-2027/p-05c5ecaf689b1bf8e6a66cf4 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-1e99ee0d9dc452a2e83c011f (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-7c4da57482dac34c321a12f2 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-c4bf7784f5dbe85ee5e355b7 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-d8e185b8e10a58ba4ad6e96a (context), circular-2020-c-38-withholding-exemption-construction-teams/p-b67d898f4f815b63f2a0f7e1 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-7d8792875c46fbe584f8ba55 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-650cfa7ff621856bf6509bde (context), various-tax-provisions-act-2019-04-28/p-95f24975b37324cb2eb091f1 (context), various-tax-provisions-act-2019-04-28/p-7b184f43cf9283808e2336ab (cited), various-tax-provisions-act-2019-04-28/p-450822446c0a333248627521 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-5882015f21569746d2604e0d (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-af18d544520f525f1e235e0a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9d9c2292-bbc0-4915-94b3-6c6d2b0ac5f8","kind":"threshold","title":"Construction team-work exemption: minimum gross hourly wage of EUR 13.75 (base amount, indexed every 1 January), deemed a shift premium (art. 275/5, § 5 WIB 92)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-639b638ae2c4040d7b96f04c","quote":"“- en in zover deze ondernemingen aan de betrokken werknemers in de voormelde ploeg een bruto-uurloon toekennen of betalen, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 13,75 euro.”;"},{"id":"e2","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-4378bc5f9a5a0216fceb0c33","quote":"Indien deze ondernemingen het in het vorige lid beoogde bruto uurloon, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 13,75 euro, betalen of toekennen, worden zij geacht een ploegenpremie als bedoeld in § 1, eerste lid te hebben betaald of toegekend."},{"id":"e3","sourceId":"income-tax-code-art-275-5-income-2027","passageId":"p-42491392f68060728172f5e4","quote":"van minstens 13,75 euro"},{"id":"e4","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-7c4da57482dac34c321a12f2","quote":"Neen. Om aanspraak te maken op deze steunmaatregel, moet de werkgever een bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 13,75 euro (voor indexering) betalen."},{"id":"e5","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-c4bf7784f5dbe85ee5e355b7","quote":"De steunmaatregel kan evenwel enkel toegepast worden op de bezoldigingen van die werknemers van de ploeg van wie het bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, minstens 13,75 euro (voor indexering) bedraagt."},{"id":"e6","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-1e99ee0d9dc452a2e83c011f","quote":"Hierbij wordt geen rekening gehouden met de eventuele premies en toeslagen die de werkgever zou betalen of toekennen. Ook met de eventuele betaling of toekenning van een overloon wordt geen rekening gehouden voor de bepaling van het bruto-uurloon."},{"id":"e7","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-1e99ee0d9dc452a2e83c011f","quote":"Het bruto-uurloon is een absoluut bedrag en moet niet in relatie gebracht worden tot een weekstelsel."},{"id":"e8","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-4378bc5f9a5a0216fceb0c33","quote":"Op 1 januari van elk jaar wordt dat bedrag, desgevallend verhoogd bij toepassing van het achtste lid, aangepast"},{"id":"e9","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-4378bc5f9a5a0216fceb0c33","quote":"Die verhoging mag telkens niet meer bedragen dan 10 pct."},{"id":"e10","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-7d8792875c46fbe584f8ba55","quote":"Het geïndexeerd bedrag voor 2019 bedraagt 13,99 euro en voor 2020 14,19 euro."},{"id":"e11","sourceId":"various-tax-provisions-act-2019-04-28","passageId":"p-7b184f43cf9283808e2336ab","quote":"Artikel 5, 5° tot 9°, is van toepassing op de bezoldigingen die vanaf 1 januari 2018 worden betaald of toegekend."},{"id":"e12","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-5882015f21569746d2604e0d","quote":"Artikel 5, 5° tot 9°, is van toepassing op de bezoldigingen die vanaf 1 januari 2018 worden betaald of toegekend."}],"actor":{"text":"Employer claiming the construction team-work withholding exemption of art. 275/5, § 5 WIB 92.","evidenceIds":["e1","e2"]},"action":{"text":"Can apply the exemption only insofar as it pays or grants the team employees concerned a gross hourly wage, before deduction of the personal social security contribution, of at least the § 5 amount (EUR 13.75 base amount, indexed). Paying that wage counts as paying the shift premium that § 1 requires.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Guidance (circular 2020/C/38): a shift premium on top of a lower hourly wage is not enough. The exemption applies only to the remuneration of the team members who reach the amount.","evidenceIds":["e4","e5"]},{"text":"Guidance (circular 2020/C/38): the hourly wage excludes premiums, supplements and overtime pay, and is an absolute amount not related to a weekly working regime.","evidenceIds":["e6","e7"]}],"timing":[{"text":"The amount is adjusted on 1 January each year by the smoothed health index (base September 2017 = 103.42; index of September of the preceding year). The King may raise it by at most 10 per cent each time, subject to confirmation by law.","evidenceIds":["e8","e9"]}],"quantities":[{"text":"EUR 13.75 base amount, linked to the smoothed health index of September 2017 (103.42).","evidenceIds":["e1","e2"]},{"text":"Past amounts per circular 2020/C/38: EUR 13.99 for 2019 and EUR 14.19 for 2020.","evidenceIds":["e10"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-3efcbd27-046d-4ef6-a470-6639d8fc0ebe, which joined rules with different periods. This record holds the lasting rule with the base amount. The original keeps its text and history.","The amount in force changes every 1 January: EUR 17.64 applies only to income 2026 (lk-17d16042-741b-4cb2-b832-ee1664c1d415). The amount for 2027 is not in the archive; take it from the figure FOD Financiën publishes and do not calculate it here.","Read in the FisconetPlus versions of art. 275/5 WIB 92 (administrative consolidation, not the authentic Gazette text). Circular 2020/C/38 of 2 March 2020 is guidance; it does not bind courts.","The other conditions of the exemption are in lk-e43c62b9-0e40-4c9a-86ab-810506fca10b; the rule that not every team member must reach the wage is in lk-947a7889-0c75-4b3d-8346-cc35af856a2b.","The Act of 26 March 2018 first indexed the amount under art. 178, § 4 WIB 92; the Act of 28 April 2019 replaced this by the smoothed health index. The King's power to raise the amount (art. 5, 10° and 11° of the 2019 Act) is not in the list that applies from 1 January 2018.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","relationships":[{"type":"SPLIT_FROM","target":"lk-3efcbd27-046d-4ef6-a470-6639d8fc0ebe","evidenceIds":["e1","e2"],"note":"This record holds the lasting rule with the base amount."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-01-01","evidenceIds":["e11","e12"],"note":"The wage condition, the deemed shift premium and the link to the health index apply to remuneration paid or granted from 1 January 2018 (Act of 28 April 2019, art. 7)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The version for income 2027 keeps the base amount and the indexation. Later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-a6a40b74-29b6-44c2-9ec8-530090aa4c19

- inputSha256: `1f350a40d90e08c9919c1e4ee198c82a4d13047ffc2b36dabd329de1671198b4`
- dependencyDigests: `{}`
- passages: cao-deposit-notice-2026-08-17/p-d7775e56fefc91e4569c3343 (context), cao-deposit-notice-2026-08-17/p-bec96b88cca92a836bde5ec1 (cited), cao-deposit-notice-2026-08-17/p-bfc834ff94f5e3060579e364 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a6a40b74-29b6-44c2-9ec8-530090aa4c19","kind":"reference","title":"PC 124 deposit notice: agreement 200905 of 2 July 2026 on the quarterly flat-rate contribution to Constructiv for the fourth quarter of 2026 only (1 October to 31 December 2026)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"cao-deposit-notice-2026-08-17","passageId":"p-bec96b88cca92a836bde5ec1","quote":"PARITAIR COMITE VOOR HET BOUWBEDRIJF\nCollectieve arbeidsovereenkomst gesloten op 02/07/2026, neergelegd op 09/07/2026 en geregistreerd op 16/07/2026.\n- toepassingsgebied :\n- uitzendkantoren inbegrepen\n- onderwerp : Vaststelling van het kwartaalbedrag van de forfaitaire bijdrage aan het fonds voor bestaanszekerheid Constructiv\n- uitvoering van overeenkomst nummer 072150 van 03/06/2004\n- geldigheidsduur : van 01/10/2026 tot 31/12/2026\n- registratienummer : 200905/CO/1240000."}],"actor":{"text":"PC 124 joint committee for the construction industry, as identified by the deposit notice.","evidenceIds":["e1"]},"action":{"text":"The notice identifies an agreement fixing the quarterly flat-rate contribution to Constructiv and implementing agreement 072150.","evidenceIds":["e1"]},"conditions":[{"text":"Notice expressly includes temporary employment agencies.","evidenceIds":["e1"]}],"timing":[{"text":"Valid only from 1 October to 31 December 2026, according to the notice.","evidenceIds":["e1"]}],"limitations":["Research package rq-5a16b5661c36c3121f7633fbfb34aa37. Gazette notice of 17 August 2026, NUMAC 2026202088. The notice records registration, subject and stated validity; it is not the text of the collective agreement.","The notice does not specify the contribution amount or calculation basis. The agreement text is archived (pc124-cao-2026-07-02-constructiv-quarterly-contribution): for the fourth quarter of 2026 EUR 644.00 (category A), EUR 633.00 (B), EUR 633.00 (C) and EUR 553.00 (D) (art. 2, p-9ff6ca824a03ef8812c10586); for workers hired after 30 June 2007 who were not yet 25 when first hired by the employer concerned, EUR 444.00, EUR 433.00, EUR 433.00 and EUR 353.00 in the quarter of that first hiring and the 7 quarters that follow (art. 3, p-10a9a851e82505ae44d8c3c3). No royal decree making 200905 generally binding was found in the archive; verify applicability and binding status before financial implementation.","For the first quarter of 2027 the amounts of the RSZ table (instruction, not law) are in lk-a737f6c1-ce47-48ab-839e-67a4e89d8b45, which also holds the amounts for the fourth quarter of 2026; no agreement for 2027 is archived.","Independent review required. No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-10-01","evidenceIds":["e1"],"note":"Start of validity stated in the deposit notice."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e1"],"note":"Exclusive: the notice gives validity until 31 December 2026."},"verifiedOn":"2026-12-25"}}
```

## lk-af28442c-efe7-45ce-b7b3-15ea6f595905

- inputSha256: `82c6b23dbc4b4d8f348ff5aa2f9c4a2b7bb631151982a7cac89e44867748ff08`
- dependencyDigests: `{}`
- passages: circular-2018-c-73-withholding-exemption-construction-shift-work/p-d113a8a680a544027efd127c (context), circular-2018-c-73-withholding-exemption-construction-shift-work/p-32c278e0d843876193942920 (cited), circular-2018-c-73-withholding-exemption-construction-shift-work/p-909115e5d634a1c6f3e64552 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-6490e9c4b767e939e1318d64 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-4378bc5f9a5a0216fceb0c33 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-78e3f990d86dfb99d9e909a6 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-8f331ef9ded151e3365c2e05 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-89d32cf1a1c6ec516fdee619 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-2a93c42ba04f64b9e369ae16 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-50068e189c17fd06c144ced6 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-fb6c49377876ce144a0ee430 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-b1e112499b5cb78b3bdeef2a (context), agency-agreement-team-work-royal-decree-2024-09-16/p-b93ab71aa7298a26c7401d53 (context), agency-agreement-team-work-royal-decree-2024-09-16/p-6fe2a00225364278eca4cabd (cited), agency-agreement-team-work-royal-decree-2024-09-16/p-891e7b192044f67c52e647e4 (context), agency-agreement-team-work-royal-decree-2024-09-16/p-572a05b3e164d7fb6793e897 (context), agency-agreement-team-work-royal-decree-2024-09-16/p-3058c4c742a1c9db7fdc8eda (cited), agency-agreement-team-work-royal-decree-2024-09-16/p-5d888860d67a6632312d46d2 (context), itc-royal-decree-art-95-2-income-2026/p-0657d7cfdcfc0b5e880833df (context), itc-royal-decree-art-95-2-income-2026/p-e39b278de038908f1da27f48 (cited), itc-royal-decree-art-95-2-income-2026/p-b76d7228b827c0f68b12b85e (context), itc-royal-decree-art-95-2-historical/p-157ff5b71537d1cbf0310091 (context), itc-royal-decree-art-95-2-historical/p-b832327fcc19f06f342dfb7a (cited), itc-royal-decree-art-95-2-historical/p-0fbe1d2f2e62ce3b7003b6db (context), itc-royal-decree-art-95-2-historical/p-0fdb971d27b7e1b064703ba3 (context), itc-royal-decree-art-95-2-historical/p-8026ba4a707abb367d291712 (cited), itc-royal-decree-art-95-2-historical/p-27c9452db953d196f636b77a (context), economic-growth-social-cohesion-act-2018-03-26/p-25fe60fca0642f935065d107 (context), economic-growth-social-cohesion-act-2018-03-26/p-2a1735492197e926af86c112 (cited), economic-growth-social-cohesion-act-2018-03-26/p-3e5318dd317914cb8317a67e (cited), income-tax-code-art-275-5-income-2026/p-4500cac5b5f4a47e21e163d6 (context), income-tax-code-art-275-5-income-2026/p-8e67ee0e9ea68f8ac2f18d59 (cited), income-tax-code-art-275-5-income-2026/p-5df3128b5bbbadbb8420ed5f (context), income-tax-code-art-275-5-income-2027/p-260e749426cb893288df202a (context), income-tax-code-art-275-5-income-2027/p-42491392f68060728172f5e4 (cited), income-tax-code-art-275-5-income-2027/p-05c5ecaf689b1bf8e6a66cf4 (context), economic-growth-social-cohesion-act-2018-03-26/p-4434867f3e7294df3bdb2112 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-af28442c-efe7-45ce-b7b3-15ea6f595905","kind":"definition","title":"Calculation base for the construction team-work withholding exemption","actor":{"text":"Employer computing the construction team-work exemption.","evidenceIds":["e2"]},"action":{"text":"Computes the exemption on the taxable salaries and wages (art. 31, second paragraph, 1° and 2° WIB 92), including the shift premium, of employees who perform works in immovable property in a team on site only; per circular 2020/C/38, FAQ 18 (guidance), this includes the benefits in kind they obtained from their professional activity.","evidenceIds":["e1","e2","e7"]},"exceptions":[{"text":"Excluded: premiums and supplements other than the shift premium, holiday pay, end-of-year bonus and arrears; per circular 2020/C/38 also termination indemnities and compensation for temporary loss of remuneration.","evidenceIds":["e1","e3","e4","e5"]},{"text":"Holiday pay: § 5 of the Code excludes 'het vakantiegeld'. The return rule (art. 95/2, § 3, first paragraph, c), 7°/4 KB/WIB 92, as amended with effect from 1 April 2022) excludes 'het dubbel vakantiegeld'; before, art. 95/2 also said 'het vakantiegeld'. The archived texts do not settle whether single holiday pay is therefore part of the base.","evidenceIds":["e3","e22","e16","e17","e18","e19","e20"]}],"timing":[{"text":"This base has been in § 5 for remuneration paid or granted from 1 January 2018 (Act of 26 March 2018, arts. 74 and 75). The versions for income 2026 and income 2027 give it in the same words.","evidenceIds":["e21","e24","e22","e23"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","FOD Financien circulars 2018/C/73 (11.06.2018) and 2020/C/38 (02.03.2020) are administrative guidance (FisconetPlus), not law; they bind the administration's interpretation only and do not bind courts. The operative rule is article 275/5 WIB 92 (extracted as 'Artikel 2755'), as inserted by article 74 of the law of 26.03.2018 and amended by article 5 of the law of 28.04.2019; Cross-check 2026-12-08: FisconetPlus consolidated versions of art. 275/5 for income 2026 and income 2027 are now archived (income-tax-code-art-275-5-income-2026, income-tax-code-art-275-5-income-2027; see the consolidated-text cross-check below); the authentic Belgian Official Gazette texts of the 2018 and 2019 amending acts are still not archived.","The exclusion of termination indemnities and of compensation for temporary loss of remuneration is stated in the 2020 FAQ, not in the text of § 5; they fall under 3° and 4° of art. 31, second paragraph, and so outside 1° and 2° (see the line on art. 31 below).","Cross-check 2026-12-08: consolidated art. 275/5 WIB 92 is now archived in two FisconetPlus versions (administrative publication, not the authentic Gazette text): income-tax-code-art-275-5-income-2026 (indexed amounts for income 2026; § 5 at p-8e67ee0e9ea68f8ac2f18d59) and income-tax-code-art-275-5-income-2027 (version with the paragraphs in force from 1 January 2027; § 5 at p-42491392f68060728172f5e4). In both, § 5 treats as undertakings where shift work is performed those that owe the withholding tax under art. 270, first paragraph, 1°, withhold it in full, work in one or more teams of at least two persons (students under title VII of the Act of 3 July 1978 and alternating-training learners not counted) doing the same or complementary work in content and extent, carry out works within art. 20, § 2, of VAT royal decree no. 1 that, where art. 30bis of the Act of 27 June 1969 applies, were declared to RSZ, and pay the team members a gross hourly wage, before personal social security contribution, of at least the § 5 amount, which is deemed a shift premium. The exemption is 18 pct. of the total taxable remuneration of the workers concerned, applies only to remuneration of workers doing team works in immovable property on location, and only where those workers spend at least one third of their working time in the month on such work; it cannot be granted where another art. 275/5 exemption is applied to the same remuneration. The hourly amount reads EUR 17.64 (indexed amount) in the income 2026 version and EUR 13.75 (base amount) in the income 2027 version; it is linked to the smoothed health index of September 2017 (103.42) and adjusted each 1 January, and the King may raise it by at most 10 pct. at a time, subject to confirmation by law. The circulars' EUR 13.75 (2018), 13.99 (2019) and 14.19 (2020) and their 18 pct. match this base amount and percentage; the indexed amount for income 2027 is not in the archive. The income 2027 version adds (Programme Act 2026 arts. 24 and 33) that the amount not paid over, which may in no case exceed the withholding tax withheld on the remuneration of the workers concerned, is reduced in proportion to the correction factor of art. 275/0/2. The Act of 21 December 2022 is now archived: various-fiscal-provisions-act-2022-12-21 art. 30, 4° (p-ccf12a835df92647c7290ca6) only requires agencies to obtain the user's agreement 'in the manner set by the King' and does not change the § 5 percentage or amount. Current force not certified.","The inclusion of benefits in kind in the base is stated by the 2020 FAQ 18, guidance ('de wedden en lonen van de werknemers evenals de voordelen van alle aard', `circular-2020-c-38-withholding-exemption-construction-teams` `p-fb6c49377876ce144a0ee430`); the consolidated § 5 refers only to 'artikel 31, tweede lid, 1° en 2°' (`income-tax-code-art-275-5-income-2026` `p-8e67ee0e9ea68f8ac2f18d59`), and art. 31, second paragraph, 2° covers benefits of any kind obtained because of or in the course of the professional activity (see the line on art. 31 below).","Cross-check 2026-12-09: this answers in part the statement above that the 2018 and 2019 amending acts are not archived: both are now archived as Justel texts (consolidated database, text updated by Justel); the authentic Gazette images are still not archived. economic-growth-social-cohesion-act-2018-03-26 (Act of 26 March 2018, published 30 March 2018, p-6b5533515547a569f75a1064) art. 74, 4° (p-2a1735492197e926af86c112) added § 5 to art. 275/5 WIB 92 in its first form: undertakings working in one or more teams of at least two persons doing the same or complementary work in content and extent, for works within art. 20, § 2, of VAT royal decree no. 1; a gross hourly wage of at least EUR 13.75 assimilated to a shift premium, indexed yearly under art. 178, § 4; an exemption of 3 pct. of the total taxable remuneration of all workers concerned, 6 pct. from 1 January 2019 and 18 pct. from 1 January 2020; only for the taxable remuneration of workers doing team works in immovable property on location, determined under art. 31, second paragraph, 1° and 2°, shift premiums included but premiums, holiday pay, end-of-year bonus and arrears excluded; and recognised temporary work agencies assimilated to the user undertakings without further condition. Its art. 75 (p-3e5318dd317914cb8317a67e) applies that chapter to remuneration paid or granted from 1 January 2018. various-tax-provisions-act-2019-04-28 (Act of 28 April 2019, published 6 May 2019, p-2931da5a3843555110e48b38) art. 5, 6° to 11° (p-4fad49bc37918d611a6e22f7, p-0c953f93306c3908c6670e80) leaves students and alternating-training learners out of the team count, adds the indent requiring a gross hourly wage, before personal social security contribution, of at least EUR 13.75, rewrites the second paragraph on the deemed shift premium, links the amount to the smoothed health index of September 2017 (103.42) adjusted each 1 January, and lets the King raise it by at most 10 pct. at a time, the decree lapsing if not confirmed by law within twelve months; its art. 7 (p-95f24975b37324cb2eb091f1, p-7b184f43cf9283808e2336ab) applies art. 5, 5° to 9°, to remuneration paid or granted from 1 January 2018 (and art. 4 and art. 5, 1° to 4°, which concern art. 275/1 and § 2 of art. 275/5, from 1 January 2017; art. 7 gives no earlier date for art. 5, 10° and 11°, the King's power to raise the amount). Neither act contains the RSZ-declaration condition, the agency proof and user's-agreement conditions or the bar on applying another art. 275/5 exemption to the same remuneration, and neither puts a one-third norm of its own in § 5; these appear only in later versions. The 2018 § 5 does set 'de vrijstelling bedoeld in paragraaf 1' at 3 pct., and art. 74, 3° amends § 1, fourth paragraph ('wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die'), the paragraph that holds the one-third norm in the 2022 replacement of § 1 (labour-charges-reduction-act-2022-03-28, p-943f579cb25197a054d3a7a0). The version of § 1 for remuneration from 1 January 2018 (income-tax-code-art-275-5-historical, FisconetPlus administrative publication, p-de48088fafd7c76cc789f292, p-c4950aafd65aada4a1129a34) already holds the norm in its fourth paragraph ('tenminste een derde van hun arbeidstijd in ploegen- of nachtarbeid'). That is consistent with the circulars' reading that the § 1 norm applied to construction team work from 2018. The one-third paragraph of § 5 itself was inserted by art. 50, 4° of the Act of 20 November 2022 (tax-financial-provisions-act-2022-11-20, p-0aa0eaf49c8a3796dbdc04f4), published on 30 November 2022 and in force on 10 December 2022 (Justel header, p-5fc6eecc39d4fc0066e4fe66; the FisconetPlus note gives the same date, income-tax-code-art-275-5-income-2022, p-b6a18067a114c33bf0161af8). The archived Act of 28 March 2022 (art. 10, 7° to 9°) accounts for the other three items. Before 10 December 2022 circular 2021/C/99 applied the norm to § 5 on the basis of circular 2020/C/38 (guidance). The 'wet van 2 mei 2019' that the Act of 28 March 2022 names as the last amendment of art. 275/5 is a different act: various-tax-provisions-act-2019-05-02 (published 15 May 2019, p-d129f24acb3f24d0fe739ce5) art. 16 (p-f03f8dc0b5c26ac55cb7b962) only replaces 'règlement de travail' by 'régime de travail' in the French text of § 2, 2°, and does not touch § 5. Current force not certified.","Cross-check 2026-12-09: the calculation base in the claim comes from the law itself: economic-growth-social-cohesion-act-2018-03-26 art. 74, 4° (p-2a1735492197e926af86c112) limits the § 5 exemption to the taxable remuneration of workers doing team works in immovable property on location and defines it, shift premiums included, as the taxable remuneration determined under art. 31, second paragraph, 1° and 2°, excluding premiums, holiday pay, end-of-year bonus and arrears. The exclusion of termination indemnities and of compensation for temporary loss of remuneration is not in that text and rests on circular 2020/C/38, read with art. 31 (see the next line). Current force not certified.","Cross-check 2026-12-09 (round N): art. 31 WIB 92 is archived as income-tax-code-art-31-income-2026 (FisconetPlus, administrative publication; its note says a fifth paragraph inserted by the Act of 15 July 2026 applies to income paid or granted from 1 January 2026 for taxable periods ending after 30 December 2026), passage p-1a10fa0000e1df682ee5a91f. Its second paragraph lists 1° salaries, wages, commissions, bonuses, premiums, allowances and similar rewards; 2° benefits of any kind ('voordelen van alle aard') obtained because of or in the course of the professional activity; 3° indemnities for stopping work or ending an employment contract; 4° indemnities for full or partial compensation of a temporary loss of remuneration; 5° remuneration paid to successors. So the benefits in kind in the claim fall within art. 31, second paragraph, 2°, which the law text of § 5 names, and termination indemnities (3°) and compensation for temporary loss of remuneration (4°) fall outside 1° and 2°, which is consistent with the circular 2020/C/38 exclusion. Current force not certified.","Register entries: 'Employment, PC 124 and mobility' applies because this is a payroll withholding-tax measure that depends on wages and hours worked on site; the entry 'Invoice withholding and joint liability' concerns withholding on payments to contractors, a different mechanism.","LR5 improvement 2026-12-10: the inclusion of benefits in kind is now evidenced by circular 2020/C/38, FAQ 18 (guidance) and labelled as such.","LR5 improvement 2026-12-25: this record now holds only the calculation base, which is the same in every period. The amounts, which differ per period, were removed: the percentage, the limit at the tax withheld and the correction factor from 1 January 2027 are in lk-3117214e-6aa6-4ecf-9145-dca406be4374, lk-527d4839-b4d6-4135-ad4f-080da99733ce, lk-05454704-4d1f-4ba7-94f5-080ba88ab062, lk-beda6ec3-e0fc-4f2f-b2a7-4ec0d9306eb4 and lk-6b67c2de-1de1-4267-b035-744c7577f464; the correction factor for all exemptions is in lk-711fc805-b672-4921-a249-07837543b912; the returns are in lk-12f34629-cbf7-4f6f-9c93-d9bab7c81bbe and lk-5b44de28-dfa3-4721-8eee-189cd88224b7."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"circular-2018-c-73-withholding-exemption-construction-shift-work","passageId":"p-32c278e0d843876193942920","quote":"De berekeningsgrondslag bestaat uit de belastbare bezoldigingen van de werknemers, inclusief ploegenpremies, beoogd in art. 31, tweede lid, 1° en 2°, WIB 92, met uitzondering van:"},{"id":"e2","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-4378bc5f9a5a0216fceb0c33","quote":"In afwijking van paragraaf 1 geldt de vrijstelling van bedrijfsvoorheffing enkel voor de belastbare bezoldigingen van de werknemers die in ploegverband werken in onroerende staat verrichten op locatie."},{"id":"e3","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-89d32cf1a1c6ec516fdee619","quote":"met uitsluiting van de premies, het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen."},{"id":"e4","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-fb6c49377876ce144a0ee430","quote":"- alle premies (met uitzondering van de ploegenpremie) en toeslagen, ongeacht of deze premies en toeslagen onderworpen zijn aan de maandelijkse schalen van de bedrijfsvoorheffing dan wel aan de exceptionele bedrijfsvoorheffing"},{"id":"e5","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-fb6c49377876ce144a0ee430","quote":"- de vergoedingen verkregen uit hoofde of naar aanleiding van het stopzetten van de arbeid of het beëindigen van een arbeidsovereenkomst\n- vergoedingen verkregen tot volledig of gedeeltelijk herstel van een tijdelijke derving van bezoldigingen."},{"id":"e7","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-fb6c49377876ce144a0ee430","quote":"Hieronder wordt verstaan de wedden en lonen van de werknemers evenals de voordelen van alle aard die zij hebben verkregen uit hoofde of naar aanleiding van het uitoefenen van de beroepswerkzaamheid"},{"id":"e16","sourceId":"agency-agreement-team-work-royal-decree-2024-09-16","passageId":"p-6fe2a00225364278eca4cabd","quote":"e) in paragraaf 3, eerste lid, c, 7° /4, eerste streepje, worden de woorden \"met uitsluiting van het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen\" vervangen door de woorden \"met uitsluiting van de premies, het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen\"."},{"id":"e17","sourceId":"agency-agreement-team-work-royal-decree-2024-09-16","passageId":"p-3058c4c742a1c9db7fdc8eda","quote":"Art. 4. Artikel 1 is van toepassing op de vanaf 1 april 2022 betaalde of toegekende bezoldigingen."},{"id":"e18","sourceId":"itc-royal-decree-art-95-2-income-2026","passageId":"p-e39b278de038908f1da27f48","quote":"- 18 %, van de overeenkomstig artikel 31, tweede lid, 1° en 2°, van hetzelfde Wetboek, vastgestelde belastbare bezoldigingen van de in artikel 2755, § 5, van hetzelfde Wetboek bedoelde werknemers met uitsluiting van de premies, het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;"},{"id":"e19","sourceId":"itc-royal-decree-art-95-2-historical","passageId":"p-b832327fcc19f06f342dfb7a","quote":"voor de in artikel 2755, § 5, van hetzelfde Wetboek bedoelde ondernemingen, aan 18 % van de overeenkomstig artikel 31, tweede lid, 1° en 2°, van hetzelfde Wetboek, vastgestelde belastbare bezoldigingen, ploegenpremies of systeemvaartpremies inbegrepen, maar met uitsluiting van het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen."},{"id":"e20","sourceId":"itc-royal-decree-art-95-2-historical","passageId":"p-8026ba4a707abb367d291712","quote":"Art. 952, § 3, c, 7°, is van toepassing vanaf 01.01.2020 op de bezoldigingen die vanaf diezelfde datum worden betaald of toegekend"},{"id":"e21","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-2a1735492197e926af86c112","quote":"De in het vorige lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van de premies, het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen."},{"id":"e22","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-8e67ee0e9ea68f8ac2f18d59","quote":"De in het vorige lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van de premies, het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen."},{"id":"e23","sourceId":"income-tax-code-art-275-5-income-2027","passageId":"p-42491392f68060728172f5e4","quote":"De in het vorige lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van de premies, het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen."},{"id":"e24","sourceId":"economic-growth-social-cohesion-act-2018-03-26","passageId":"p-3e5318dd317914cb8317a67e","quote":"Dit hoofdstuk is van toepassing op de bezoldigingen die vanaf 1 januari 2018 worden betaald of toegekend."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-01-01","evidenceIds":["e24"],"note":"Applies to remuneration paid or granted from 1 January 2018 (Act of 26 March 2018, art. 75)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The version for income 2027 keeps the same base. Later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-c5ef4909-718e-42ba-9e7e-2d3d38197ccc

- inputSha256: `2bcfcae08b0219864ee3767f08a026816e2447113a043669de45861662f83496`
- dependencyDigests: `{}`
- passages: cao-deposit-notice-2023-12-15/p-d028f9ec1a4b05b54823d619 (context), cao-deposit-notice-2023-12-15/p-10de4f8baeabfc96ab093ef3 (cited), cao-deposit-notice-2023-12-15/p-2a374b4baa71645bd9ce41de (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c5ef4909-718e-42ba-9e7e-2d3d38197ccc","kind":"reference","title":"Expired: deposit notice (15 December 2023) of PC 111 agreement 183498, purchasing-power premium for bridge and metal-frame assembly, valid from 31 August to 31 December 2023","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"cao-deposit-notice-2023-12-15","passageId":"p-10de4f8baeabfc96ab093ef3","quote":"PARITAIR COMITE VOOR DE METAAL-, MACHINE- EN ELEKTRISCHE BOUW\nCollectieve arbeidsovereenkomst gesloten op 09/10/2023, neergelegd op 18/10/2023 en geregistreerd op 31/10/2023.\n- toepassingsgebied :\n- Ondernemingen welke bruggen en metalen gebinten monteren\n- niet van toepassing op :\n- Sector van de ondernemingen der metaalverwerking\n- onderwerp : Koopkrachtpremie\n- geldigheidsduur : van 31/08/2023 tot 31/12/2023\n- registratienummer : 183498/CO/1110000."}],"actor":{"text":"PC 111 joint committee for metal, machine and electrical construction, for undertakings assembling bridges and metal frames (not metal processing).","evidenceIds":["e1"]},"action":{"text":"The notice identifies agreement 183498 of 9 October 2023 on a purchasing-power premium.","evidenceIds":["e1"]},"exceptions":[{"text":"Scope excludes undertakings of the metal-processing sector.","evidenceIds":["e1"]}],"timing":[{"text":"Valid from 31 August 2023 to 31 December 2023 (expired).","evidenceIds":["e1"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-7e31c352-99f5-4c33-b5fa-30fb9d494e71, which joined rules with different periods. This record holds agreement 183498. The original keeps its text and history.","Research package rq-9a4d8e79db252956a8b302383079fe47; Belgian Official Gazette notice of 15 December 2023 (NUMAC 2023205951, per the source manifest) listing deposited collective agreements under art. 25 of the Act of 5 December 1968. A deposit notice (CAO deposit notice) records subject, dates, scope and registration number; it is not the text of the collective agreement.","Whether the agreement is generally binding by royal decree, its full content, later amendments, current applicability and effective period are unverified; the stated validity is the notice's summary only. Under art. 26 of the 1968 Act normative clauses of a joint-committee agreement apply 15 days after the notice (not verified for this entry).","Construction-adjacent (steel structure erection) only; Flie's construction audience is mainly PC 124.","Agreement 183497 (national agreement 2023-2024) is in lk-6b40cd8e-bd77-481b-bb73-db7351645882.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"CAO","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-08-31","evidenceIds":["e1"],"note":"Start of validity stated in the deposit notice."},"applicationUntil":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e1"],"note":"Exclusive: the notice gives validity until 31 December 2023."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-7e31c352-99f5-4c33-b5fa-30fb9d494e71","evidenceIds":["e1"],"note":"This record holds agreement 183498."}]}
```

## lk-cf1274b7-36a8-4c90-8ac5-a40d20ba5d4a

- inputSha256: `d2ee6841a935820fe70de62c6931f0f1e868b877994e180cecb74921a51c9ac3`
- dependencyDigests: `{}`
- passages: cao-deposit-notice-2022-08-05/p-b02e0e80c41dec76a8f3cfec (context), cao-deposit-notice-2022-08-05/p-d10f75546f2641921ece1ff6 (cited), cao-deposit-notice-2022-08-05/p-37d9ace0c1876636354b51a3 (context), pc14901-cao-2022-03-30-transport-costs/p-5b0dbad9b36989981919f340 (context), pc14901-cao-2022-03-30-transport-costs/p-9c6619bd9490117c9bac5eed (cited), pc14901-cao-2022-03-30-transport-costs/p-b7325a9a4466191c3785c776 (context), pc14901-cao-2026-02-11-transport-costs/p-e9a887a91129dfcf36e5c497 (cited), pc14901-cao-2026-02-11-transport-costs/p-6f7070893b01e92e815f197b (context), pc14901-cao-2026-02-11-transport-costs/p-c568cd03f20a319fef8193c0 (context), pc14901-cao-2026-02-11-transport-costs/p-02ebe2bff87c978ed7c2f86e (cited), pc14901-cao-2026-02-11-transport-costs/p-5791813ba41cf2d21d45328f (cited), pc14901-cao-2026-02-11-transport-costs/p-4e7ac48d34963c4074a462b4 (context), cao-deposit-notice-2023-12-15/p-2a374b4baa71645bd9ce41de (context), cao-deposit-notice-2023-12-15/p-122d9885c548002599a6d196 (cited), cao-deposit-notice-2023-12-15/p-75072585d51f96525ed93e55 (cited), cao-deposit-notice-2023-12-15/p-8d86f2bfe2c0534cf8c4a1f4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cf1274b7-36a8-4c90-8ac5-a40d20ba5d4a","kind":"reference","title":"Historical (1 January 2022 to 31 December 2022): deposit notice 5 August 2022 of the PSC 149.01 (electricians: installation and distribution) agreement of 30 March 2022 on transport costs, registered 174155, concluded for an indefinite period and replaced from 1 January 2023 by agreement 183588 of 16 October 2023 (per the deposit notice of 15 December 2023), itself replaced from 1 January 2026 by 199103","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"cao-deposit-notice-2022-08-05","passageId":"p-d10f75546f2641921ece1ff6","quote":"PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE\nCollectieve arbeidsovereenkomst gesloten op 30/03/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.\n- onderwerp : Vervoerskosten\n- vervanging van overeenkomst nummer 142852 van 27/09/2017"},{"id":"e2","sourceId":"cao-deposit-notice-2022-08-05","passageId":"p-d10f75546f2641921ece1ff6","quote":"- geldigheidsduur : m.i.v. 01/01/2022, voor onbepaalde duur\n- registratienummer : 174155/CO/1490100."},{"id":"e3","sourceId":"pc14901-cao-2022-03-30-transport-costs","passageId":"p-9c6619bd9490117c9bac5eed","quote":"werking op 1 januari 2022 en geldt voor onbepaalde"},{"id":"e4","sourceId":"pc14901-cao-2022-03-30-transport-costs","passageId":"p-9c6619bd9490117c9bac5eed","quote":"deze van 27 september 2017 inzake vervoerkosten,"},{"id":"e5","sourceId":"pc14901-cao-2022-03-30-transport-costs","passageId":"p-9c6619bd9490117c9bac5eed","quote":"klaard bij koninklijk besluit van 13 juni 2018"},{"id":"e6","sourceId":"pc14901-cao-2026-02-11-transport-costs","passageId":"p-e9a887a91129dfcf36e5c497","quote":"199103/CO/149.01"},{"id":"e7","sourceId":"pc14901-cao-2026-02-11-transport-costs","passageId":"p-02ebe2bff87c978ed7c2f86e","quote":"werking op 1 januari 2026 en geldt voor onbepaalde"},{"id":"e8","sourceId":"pc14901-cao-2026-02-11-transport-costs","passageId":"p-5791813ba41cf2d21d45328f","quote":"deze van 16 oktober 2023 inzake vervoerkosten"},{"id":"e9","sourceId":"pc14901-cao-2026-02-11-transport-costs","passageId":"p-5791813ba41cf2d21d45328f","quote":"registreerd onder het nummer 183.588 /CO/149.01"},{"id":"e10","sourceId":"pc14901-cao-2026-02-11-transport-costs","passageId":"p-5791813ba41cf2d21d45328f","quote":"sluit van 3 mei 2024 (BS 6 juni 2024)."},{"id":"e11","sourceId":"cao-deposit-notice-2022-08-05","passageId":"p-d10f75546f2641921ece1ff6","quote":"- uitvoering van overeenkomst nummer 151392 van 23/04/2019\n- uitvoering van overeenkomst nummer 171523 van 02/12/2021"},{"id":"e12","sourceId":"cao-deposit-notice-2023-12-15","passageId":"p-122d9885c548002599a6d196","quote":"PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE\nCollectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 18/10/2023 en geregistreerd op 07/11/2023.\n- onderwerp : Vervoerskosten"},{"id":"e13","sourceId":"cao-deposit-notice-2023-12-15","passageId":"p-75072585d51f96525ed93e55","quote":"- vervanging van overeenkomst nummer 174155 van 30/03/2022\n- geldigheidsduur : m.i.v. 01/01/2023, voor onbepaalde duur\n- registratienummer : 183588/CO/1490100."}],"actor":{"text":"Joint subcommittee for electricians: installation and distribution (PSC 149.01).","evidenceIds":["e1"]},"action":{"text":"Concluded a collective agreement on transport costs on 30 March 2022 (deposited 5 April 2022, registered 15 July 2022) replacing agreement 142852 of 27 September 2017 and executing agreements 151392 of 23 April 2019 and 171523 of 2 December 2021.","evidenceIds":["e1","e11"]},"timing":[{"text":"Valid from 1 January 2022 for an indefinite period.","evidenceIds":["e2"]},{"text":"The agreement text itself (174155/CO/149.01, art. 37 and 38) confirms entry into force on 1 January 2022 for an indefinite period and that it replaces the transport-costs agreement of 27 September 2017 (142852/CO/149.01), made generally binding by royal decree of 13 June 2018.","evidenceIds":["e3","e4","e5"]},{"text":"Later: the Gazette deposit notice of 15 December 2023 lists the PSC 149.01 agreement on transport costs concluded on 16 October 2023 (deposited 18 October 2023, registered 7 November 2023), replacing agreement 174155 of 30 March 2022, valid from 1 January 2023 for an indefinite period, registration 183588/CO/1490100; the text of 183588 is not archived. The PSC 149.01 transport-costs agreement of 11 February 2026 (199103/CO/149.01, arts. 37 and 38), in force 1 January 2026 for an indefinite period, replaces the transport-costs agreement of 16 October 2023 (183588/CO/149.01), made generally binding by royal decree of 3 May 2024 (Gazette 6 June 2024). Agreement 174155 is therefore historical: replaced from 1 January 2023 according to the deposit notice.","evidenceIds":["e12","e13","e6","e7","e8","e9","e10"]}],"quantities":[{"text":"Registration number 174155/CO/1490100.","evidenceIds":["e2"]}],"limitations":["Belgian Official Gazette notice of 5 August 2022 listing deposited collective agreements (archived web page). A deposit notice only records registration of an agreement; it does not reproduce its content, does not show whether it was made generally binding by royal decree, and is not itself the agreement. Apart from the validity clauses of agreements 174155 and 199103, content, scope and binding status were not verified.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Relevant to field-service electrical installers that fall under PSC 149.01 rather than PC 124. The texts of agreement 174155 (pc14901-cao-2022-03-30-transport-costs, with a French-language erratum to the title of art. 18) and of its 2026 successor 199103 (pc14901-cao-2026-02-11-transport-costs) are archived and were read only for their validity clauses. Flie's mileage and travel features (E3) would need the transport-cost rules of 199103, which no proposition records yet, before any PSC 149.01 travel-allowance calculation.","The chain is 142852 (2017) -> 174155 (2022) -> 183588 (2023) -> 199103 (2026). The replacement of 174155 rests on the deposit notice of 15 December 2023, because the text of 183588 is not archived. The binding royal decrees of 174155 and 199103 are not archived, so whether they are generally binding was not checked."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-01-01","evidenceIds":["e2","e3"],"note":"Agreement 174155, art. 37, and the deposit notice: in force from 1 January 2022."},"applicationUntil":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e12","e13"],"note":"Exclusive. The Gazette deposit notice of 15 December 2023 shows that agreement 183588 replaces 174155 and is valid from 1 January 2023. Agreement 183588 was concluded only on 16 October 2023, so the replacement works back to that day; its text is not archived."},"verifiedOn":"2026-12-25"}}
```

## lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29

- inputSha256: `1bc02adb2deebe1e28922352ae154d1677eb81071ee79bfc3cbc3a5ae3bddfa5`
- dependencyDigests: `{}`
- passages: circular-2026-c-40-overtime-road-rail-works/p-5f0ad1f52094601c3f81fb45 (context), circular-2026-c-40-overtime-road-rail-works/p-aa00c3b5da4207dc76905d84 (cited), circular-2026-c-40-overtime-road-rail-works/p-c2a7d7af22e58996220b598b (context), circular-2026-c-40-overtime-road-rail-works/p-f48f77b49cde126349cad9d2 (context), circular-2026-c-40-overtime-road-rail-works/p-6020d3f6273baf0bde43375b (cited), circular-2026-c-40-overtime-road-rail-works/p-71d51ec4984d0c1bd8aae3db (cited), circular-2026-c-40-overtime-road-rail-works/p-0aed704a21af0181cc9f28b5 (context), circular-2026-c-40-overtime-road-rail-works/p-649b141c8c5c9cf338028392 (cited), circular-2026-c-40-overtime-road-rail-works/p-1156b18bc7e5d201eeb89536 (cited), circular-2026-c-40-overtime-road-rail-works/p-d96ed5a6fd1e310303291a05 (context), circular-2026-c-40-overtime-road-rail-works/p-530d79d826043ee9ecd20da4 (cited), circular-2026-c-40-overtime-road-rail-works/p-54a4292a98469e7f1caf0de4 (context), circular-2026-c-40-overtime-road-rail-works/p-d969d9f06716b8e9512a32c3 (context), circular-2026-c-40-overtime-road-rail-works/p-596e6752503f43ff94af052a (cited), circular-2026-c-40-overtime-road-rail-works/p-5538591b852157a63e547879 (context), circular-2026-c-40-overtime-road-rail-works/p-622059d831de21185a08567e (context), circular-2026-c-40-overtime-road-rail-works/p-c35789d6576604266c7d7b47 (cited), circular-2026-c-40-overtime-road-rail-works/p-f27aa50910b9d99a35c56cfe (context), income-tax-code-art-154bis-income-2025/p-9a454a626b374c263eaa3d4b (cited), income-tax-code-art-154bis-income-2026/p-bd5564e7bd99a335b4e4526d (cited), income-tax-code-art-154bis-income-2026/p-4d5df833993fc858c5ad4607 (cited), income-tax-code-art-154bis-income-2027/p-35121709d459f320b5bdbdd0 (cited), programme-act-2025-07-18/p-3d67c113b833c52aaa9f906d (context), programme-act-2025-07-18/p-8f51c4d254188891ed8d1d75 (cited), programme-act-2025-07-18/p-980a8e01e7306a54855f5784 (cited), programme-act-2025-07-18/p-ff31efde1626f3f3401068be (cited), programme-act-2025-07-18/p-a8497067759df0dfcd9fa88f (context), programme-act-2025-07-18/p-afcde47aa5ecb7c400c805c6 (context), programme-act-2025-07-18/p-811de9cd5127e512dff09065 (cited), programme-act-2025-07-18/p-08acbc123e5fd3613dc8e95c (context), income-tax-code-art-275-1-historical/p-b1ca695592cb0ae9d1e9a940 (context), income-tax-code-art-275-1-historical/p-0550529dd339d4094583f07d (cited), income-tax-code-art-275-1-historical/p-328394a86a3ae9478b4af5b5 (cited), income-tax-code-art-275-1-historical/p-4123cde08d7215830c475750 (context), income-tax-code-art-275-1-income-2026/p-0c61dd0d642cda39f6a10ef7 (context), income-tax-code-art-275-1-income-2026/p-7be0f569a2c820eb982d6790 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29","kind":"threshold","title":"Circular 2026/C/40 (guidance, only for overtime performed from 1 June 2024 to 31 December 2025): 280-hour road/rail overtime ceiling — 'mainly', subcontractors, actual road/rail hours, agency workers and the yearly choice","jurisdiction":"BE","regulatoryIds":["REG-2c4bad74-a7af-4510-89b3-81d0c6065a48","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-aa00c3b5da4207dc76905d84","quote":"Deze circulaire heeft betrekking op de bezoldigingen betaald of toegekend voor fiscaal voordelige overuren met overwerktoeslag die tot 31.12.2025 worden gepresteerd"},{"id":"e2","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-6020d3f6273baf0bde43375b","quote":"Bijgevolg is dit een feitenkwestie waarbij de werkgever moet aantonen dat deze voorwaarde vervuld is"},{"id":"e3","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-649b141c8c5c9cf338028392","quote":"Wat de onderaannemers betreft, is het in dat verband niet vereist dat de overheid die verplichting rechtstreeks aan hen oplegt."},{"id":"e4","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-649b141c8c5c9cf338028392","quote":"Het volstaat dat in het kader van een aanbestedingsprocedure deze verplichting door de overheid wordt opgelegd aan de hoofdaannemer."},{"id":"e5","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-530d79d826043ee9ecd20da4","quote":"gelden ook wanneer de werkgever op het vlak van de vrijstelling van doorstorting van bedrijfsvoorheffing kiest voor de toepassing van het specifieke plafond van 280 overuren"},{"id":"e6","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-71d51ec4984d0c1bd8aae3db","quote":"Hierbij is het niet vereist dat die overuren ook effectief gepresteerd zijn in het weekend"},{"id":"e7","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-71d51ec4984d0c1bd8aae3db","quote":"in het atelier van de werkgever niet in aanmerking"},{"id":"e8","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-71d51ec4984d0c1bd8aae3db","quote":"daadwerkelijk betrekking hebben op de uitvoering van wegenwerken of spoorwegwerken"},{"id":"e9","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-596e6752503f43ff94af052a","quote":"Dus niet alle overuren moeten bij de uitvoering van dergelijke wegenwerken of spoorwegwerken zijn gepresteerd."},{"id":"e10","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-1156b18bc7e5d201eeb89536","quote":"niet vervuld zijn in hoofde van het erkende uitzendkantoor maar wel in hoofde van de gebruiker"},{"id":"e11","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-71d51ec4984d0c1bd8aae3db","quote":"elk jaar en per werknemer een keuze moet maken tussen de toepassing van:"},{"id":"e12","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-596e6752503f43ff94af052a","quote":"De toepassingsvoorwaarden voor de belastingvermindering worden immers beoordeeld per werknemer, in voorkomend geval over meerdere werkgevers heen."},{"id":"e13","sourceId":"circular-2026-c-40-overtime-road-rail-works","passageId":"p-c35789d6576604266c7d7b47","quote":"zijn van toepassing op het overwerk dat vanaf 01.06.2024 wordt gepresteerd"},{"id":"e14","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"280 uren voor de werknemers tewerkgesteld bij werkgevers die hoofdzakelijk wegenwerken uitvoeren"},{"id":"e15","sourceId":"income-tax-code-art-154bis-income-2025","passageId":"p-9a454a626b374c263eaa3d4b","quote":"op voorwaarde en in de mate dat die werknemers daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken hebben uitgevoerd"},{"id":"e16","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-bd5564e7bd99a335b4e4526d","quote":"heeft uitwerking op 01.01.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd"},{"id":"e17","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of 's nachts te werken"},{"id":"e18","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en in de mate dat die werknemers en uitzendkrachten daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd"},{"id":"e19","sourceId":"income-tax-code-art-154bis-income-2026","passageId":"p-4d5df833993fc858c5ad4607","quote":"hetzij als uitzendkrachten tewerkgesteld zijn en ter beschikking worden gesteld van de in het eerste streepje bedoelde werkgevers."},{"id":"e20","sourceId":"income-tax-code-art-154bis-income-2027","passageId":"p-35121709d459f320b5bdbdd0","quote":"treedt in werking op 31.12.2026 en is van toepassing op de overuren die vanaf 01.01.2027 worden gepresteerd"},{"id":"e21","sourceId":"income-tax-code-art-154bis-income-2027","passageId":"p-35121709d459f320b5bdbdd0","quote":"wordt opgetrokken tot 280 uren voor de werknemers en de uitzendkrachten"},{"id":"e22","sourceId":"programme-act-2025-07-18","passageId":"p-8f51c4d254188891ed8d1d75","quote":"HOOFDSTUK 9. - VERLENGING VAN DE BESTAANDE REGELINGEN INZAKE OVERWERK"},{"id":"e23","sourceId":"programme-act-2025-07-18","passageId":"p-980a8e01e7306a54855f5784","quote":"In artikel 154bis, derde lid, van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 23 maart 2019 en gewijzigd bij de wetten van 12 december 2021 en 31 juli 2023"},{"id":"e24","sourceId":"programme-act-2025-07-18","passageId":"p-ff31efde1626f3f3401068be","quote":"In artikel 275.1, zevende lid, van hetzelfde Wetboek, ingevoegd bij de wet van 23 maart 2019 en gewijzigd bij de wetten van 12 december 2021 en 31 juli 2023"},{"id":"e25","sourceId":"programme-act-2025-07-18","passageId":"p-811de9cd5127e512dff09065","quote":"Dit hoofdstuk heeft uitwerking met ingang van 1 juli 2025."},{"id":"e26","sourceId":"income-tax-code-art-275-1-historical","passageId":"p-0550529dd339d4094583f07d","quote":"Art. 2751, zevende lid, is van toepassing vanaf 01.07.2025"},{"id":"e27","sourceId":"income-tax-code-art-275-1-historical","passageId":"p-0550529dd339d4094583f07d","quote":"- 280 uren voor de werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken"},{"id":"e28","sourceId":"income-tax-code-art-275-1-historical","passageId":"p-0550529dd339d4094583f07d","quote":"op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd"},{"id":"e29","sourceId":"income-tax-code-art-275-1-historical","passageId":"p-0550529dd339d4094583f07d","quote":"De Koning kan de nadere modaliteiten bepalen voor de toepassing van dit streepje."},{"id":"e30","sourceId":"income-tax-code-art-275-1-historical","passageId":"p-328394a86a3ae9478b4af5b5","quote":"van toepassing op het overwerk dat vanaf die datum wordt gepresteerd (01.06.2024) (art. 66 en 67, W 12.05.2024"},{"id":"e31","sourceId":"income-tax-code-art-275-1-historical","passageId":"p-0550529dd339d4094583f07d","quote":"op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem"},{"id":"e32","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem"},{"id":"e33","sourceId":"income-tax-code-art-275-1-income-2026","passageId":"p-7be0f569a2c820eb982d6790","quote":"voor de ondernemingen die erkend zijn voor uitzendarbeid op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de uitzendkrachten die ter beschikking zijn gesteld van de in het eerste streepje bedoelde werkgevers"}],"actor":{"text":"Employers that mainly carry out road works (excluding underground pipes and cables) or rail works, their subcontractors, and recognised temporary work agencies placing workers with such employers.","evidenceIds":["e2","e3","e10"]},"action":{"text":"For overtime performed from 1 June 2024 to 31 December 2025 only: guidance on how the administration reads the 280-hour overtime ceiling of arts. 154bis (employee tax reduction) and 2751 (employer withholding exemption) WIB 92 as worded by the Act of 12 May 2024.","evidenceIds":["e1","e13"]},"conditions":[{"text":"'Mainly' is a question of fact the employer must prove, for example by the share of road and rail works in turnover or in total hours worked.","evidenceIds":["e2"]},{"text":"Subcontractors: the authority need not impose weekend, holiday or night work on the subcontractor directly; it suffices that it was imposed on the main contractor in the tender procedure, so the subcontractor bears it indirectly. This applies to both the tax reduction and the withholding exemption.","evidenceIds":["e3","e4","e5"]},{"text":"The overtime need not itself be worked at weekends, on holidays or at night; it must be worked on road or rail works for which the authority imposed such schedules. Maintenance or preparatory work in the employer's workshop does not count.","evidenceIds":["e6","e7"]},{"text":"Withholding exemption: all of a worker's exempted overtime in the year must concern such road or rail works, so the employer chooses each year per worker between the 180-hour and the 280-hour ceiling. Tax reduction: the increase applies 'to the extent' of such hours, assessed per worker and across employers, so not all overtime must concern such works.","evidenceIds":["e8","e9","e11","e12"]},{"text":"Agency work: the employer conditions (mainly road/rail works, imposed schedule, use of the electronic presence registration system) must be met by the user undertaking, not by the agency.","evidenceIds":["e10"]},{"text":"Legislation, not circular: the 280-hour ceiling for the employer applies only on condition that the employer uses an electronic presence registration system within chapter V, section 4 of the Act of 4 August 1996 (art. 275/1 as applicable from 1 July 2025 and in its income 2026 version; for the tax reduction, art. 154bis income 2026, e18); for agency workers the circular places this condition with the user undertaking.","evidenceIds":["e31","e32","e18","e10"]}],"timing":[{"text":"Covers remuneration for overtime performed until 31 December 2025; the 280-hour rules apply to overtime performed from 1 June 2024.","evidenceIds":["e1","e13"]},{"text":"Statutory wording, legislation (art. 154bis WIB 92): the income-2025 version, which the circular comments on, says the authority 'oplegt' the schedule and grants the 280 hours 'op voorwaarde en in de mate dat' workers actually did those works. The income-2026 version, for overtime performed from 1 January 2026, says 'rechtstreeks of onrechtstreeks oplegt', 'in de mate dat', and names agency workers placed with qualifying employers; the income-2027 version (FUTURE_EFFECTIVE, overtime from 1 January 2027) keeps that 280-hour wording.","evidenceIds":["e14","e15","e16","e17","e18","e19","e20","e21"]},{"text":"Legislation (Programme Act of 18 July 2025, chapter 9 'extension of the existing overtime rules', effect 1 July 2025 under art. 69), the last change the circular takes into account: arts. 65 and 66 amend only the third paragraph of art. 154bis and the seventh paragraph of art. 2751 WIB 92, the temporary all-sector 180-hour paragraphs; they do not amend the 280-hour road/rail wording the circular comments on.","evidenceIds":["e22","e23","e24","e25"]},{"text":"Statutory wording on the employer side, legislation (FisconetPlus's historical art. 2751, version applicable from 1 July 2025, the text the circular comments on; the 280-hour dash dates from the Act of 12 May 2024 for overtime performed from 1 June 2024): 280 hours for employers mainly doing road works (excluding underground pipes and cables) or rail works 'voor wie de overheid oplegt' weekend, holiday or night work, using the presence registration system, and only for workers who did such works 'tijdens alle overuren' for which the exemption is claimed; the King may set the details. The text says neither 'rechtstreeks of onrechtstreeks' nor anything on agency workers in that dash; the circular's subcontractor and agency readings are therefore the administration's interpretation for pre-2026 overtime. On the employer side the income 2026 text of art. 275/1 (income-tax-code-art-275-1-income-2026) says 'rechtstreeks of onrechtstreeks oplegt' and has a separate indent for recognised temporary work agencies, limiting the 280 hours to agency workers placed with those employers who actually did such works during all exempted overtime hours; the employee-side counterpart is art. 154bis income 2026.","evidenceIds":["e26","e27","e28","e29","e30","e32","e33"]}],"quantities":[{"text":"280 hours instead of 180 for qualifying road and rail works.","evidenceIds":["e5"]}],"limitations":["Guidance only: circular 2026/C/40 of 16 March 2026 (circular-2026-c-40-overtime-road-rail-works, INSTRUCTION), not law. It states that it does not take into account changes to arts. 154bis and 2751 after the Programme Act of 18 July 2025, so it does not cover the Act of 15 July 2026 (overtime from 1 January 2026). Verified 2026-12-08 from programme-act-2025-07-18 (legislation): that Programme Act changes only the temporary all-sector paragraphs (arts. 65 and 66, see lk-dce3d43b-2196-4423-9978-b7db8309f0fb), so it did not change the 280-hour wording the circular comments on. The 2026 statute keeps the 280-hour rule with the registration condition and now says 'rechtstreeks of onrechtstreeks' (directly or indirectly) imposed, which is consistent with the circular's subcontractor reading; whether the administration applies the rest of the circular unchanged to 2026 is not stated. Verified on the employee side 2026-12-08 from art. 154bis (income-tax-code-art-154bis-income-2026, legislation): the 2026 text writes the circular's subcontractor reading ('rechtstreeks of onrechtstreeks') and agency workers ('uitzendkrachten ... ter beschikking gesteld') into the statute, and itself attaches the conditions of mainly ('hoofdzakelijk') carrying out road or rail works, the imposed schedule and the registration system to the employer with whom the agency worker is placed (p-4d5df833993fc858c5ad4607). It does not say how 'mainly' is measured or how workshop hours are treated; on those points there is only the circular's guidance, for overtime performed until 31 December 2025. See the art. 154bis proposition (lk-afe1853b-9049-4d80-aa73-173dbe78ea04).","Next version, for overtime performed from 1 January 2026: art. 154bis (employee) in lk-afe1853b-9049-4d80-aa73-173dbe78ea04 and art. 275/1 (employer) in lk-d90aedcc-e5a2-4a6d-afa3-801a2fda39e7. The statutory text for the period of this circular is, on the employer side, in lk-c6fc3274-ffe6-4173-bf07-f28faa5a9f3e.","Notable for Flie: the conditions turn on which site and which works each overtime hour was worked on (imposed-schedule road/rail works vs other immovable works vs workshop), per worker and per year. Flie's time records per site could help payroll document this, but Flie must not decide eligibility, 'mainly', or the 180/280 choice, and is not the statutory presence registration system. Withholding-tax declarations and fiches 281.10 are made by the employer or social secretariat, not by Flie. Research proposition based on the saved texts, not validated, not legal advice; empty claim arrays do not establish absence of conditions or exceptions. No executable rule.","Follow-up 2026-12-10: read the pre-2026 employer-side text in FisconetPlus's historical art. 2751 (income-tax-code-art-275-1-historical, LEGISLATION): the version applicable from 1 July 2025 has the 280-hour dash with 'voor wie de overheid oplegt' (no 'rechtstreeks of onrechtstreeks'), the 'all overtime hours' condition and a power for the King to set details, which confirms that the subcontractor and agency-worker points of circular 2026/C/40 were guidance before the 2026 statute adopted them. No royal decree under that power was found among the archived texts.","LR5 improvement 2026-12-10: added the statutory condition that the employer (for agency workers, the user per the circular) uses an electronic presence registration system within the Welfare Act, chapter V, section 4, as a condition with legislative evidence, and cited the employer-side income 2026 text of art. 275/1 for the claim that the subcontractor and agency readings were written into the 2026 statute (employer side, in addition to the employee side). Other claims unchanged."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-06-01","evidenceIds":["e13","e30"],"note":"Point 57 of the circular: the changes apply to overtime performed from 1 June 2024. The condition on the presence registration system is quoted from the version of art. 275/1 applicable from 1 July 2025; the 280-hour paragraph itself dates from 1 June 2024."},"applicationUntil":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e1","e16"],"note":"Exclusive. The circular covers overtime performed until 31 December 2025; another wording of the law applies to overtime performed from 1 January 2026. The date of the overtime decides, so the circular still matters for tax returns and checks on that overtime."},"verifiedOn":"2026-12-25"}}
```

## lk-ee4c6b3b-839b-46bb-a9d9-9124ea728e5e

- inputSha256: `13ba14cb03ce2d367c54650886b3e86ae41dae63b52d263bce7bbcef91aaecda`
- dependencyDigests: `{}`
- passages: accidents-at-work-act-1971/p-607c66e2f1ee24230d5f0e01 (context), accidents-at-work-act-1971/p-73cc1a51b5debd01730d8e59 (cited), accidents-at-work-act-1971/p-8e159b3478147580a51c6efd (cited), accidents-at-work-act-1971/p-d5a44eb328160807ebc2bb94 (cited), accidents-at-work-act-1971/p-b25f2eb5860e2a40288fe31a (context), fedris-terminology-accidents-at-work/p-a245fe8636442d9884cf80fe (context), fedris-terminology-accidents-at-work/p-b7d56900a2caa83712689200 (cited), fedris-terminology-accidents-at-work/p-0a4edefe6c0a4fb39cb28fc0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ee4c6b3b-839b-46bb-a9d9-9124ea728e5e","kind":"threshold","title":"Accidents at work from 1 January to 31 December 2026: compensation is calculated on an annual wage of at most EUR 58,096.10; the minimum basic wage is EUR 8,666.78 (Fedris guidance)","jurisdiction":"BE","regulatoryIds":["REG-600e2dda-9c52-4d23-9743-554e20fddcca","REG-f8914123-76ae-408a-ad42-755998d8c635","REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"],"evidence":[{"id":"e1","sourceId":"accidents-at-work-act-1971","passageId":"p-73cc1a51b5debd01730d8e59","quote":"Overschrijdt het jaarloon het bedrag dat hierna wordt vermeld, dan komt het, voor de vaststelling van de vergoedingen en renten, slechts ten belope van dat bedrag in aanmerking"},{"id":"e2","sourceId":"accidents-at-work-act-1971","passageId":"p-d5a44eb328160807ebc2bb94","quote":"is het grensloon waarvan de vergoedingen en renten door de verzekeringsondernemingen worden ten laste genomen vastgesteld op 26 410 EUR."},{"id":"e3","sourceId":"accidents-at-work-act-1971","passageId":"p-d5a44eb328160807ebc2bb94","quote":"wordt ten laste genomen door"},{"id":"e4","sourceId":"fedris-terminology-accidents-at-work","passageId":"p-b7d56900a2caa83712689200","quote":"01.01.2026 58 096,10 € 8 666,78 €"},{"id":"e5","sourceId":"accidents-at-work-act-1971","passageId":"p-8e159b3478147580a51c6efd","quote":"zijn uitsluitend deze die van kracht zijn op de datum van het ongeval."},{"id":"e6","sourceId":"fedris-terminology-accidents-at-work","passageId":"p-b7d56900a2caa83712689200","quote":"01.01.2025 55 841,37 € 8 330,42 €\n01.01.2024 54 743,48 € 8 166,64 €"},{"id":"e7","sourceId":"fedris-terminology-accidents-at-work","passageId":"p-b7d56900a2caa83712689200","quote":"De bedragen van het minimum- en maximumbasisloon zijn gekoppeld aan het indexcijfer van de consumptieprijzen en worden automatisch aangepast."}],"actor":{"text":"Accident-at-work insurer or Fedris determining compensation and annuities.","evidenceIds":["e1","e2","e3"]},"action":{"text":"For an accident in 2026: takes the annual wage into account only up to EUR 58,096.10 when setting compensation and annuities.","evidenceIds":["e1","e4"]},"conditions":[{"text":"The wage amounts used are exclusively those in force on the date of the accident.","evidenceIds":["e5"]}],"timing":[{"text":"For accidents from 1 January to 31 December 2026; the date of the accident decides, also when compensation is paid later.","evidenceIds":["e4","e5"]}],"quantities":[{"text":"Maximum basic wage EUR 58,096.10; minimum basic wage EUR 8,666.78.","evidenceIds":["e4"]}],"limitations":["LR5 improvement 2026-12-25: split from lk-6eb5f9a0-f90a-4ebf-b1c4-44dc27a5d5e3, which joined rules with different periods. This record holds the amounts for accidents in 2026. The original keeps its text and history.","The amounts come from Fedris guidance (INSTRUCTION, not law). The notice that publishes them in the Belgian Official Gazette is not archived.","Fedris calls the second amount the minimum basic wage in general, whereas art. 39 of the Accidents at Work Act sets it for minors who are temporarily unable to work. Fedris adds that the basic wage may also not be lower than the minimum wages of collective agreements and the guaranteed average minimum monthly income.","The rule and the base amounts are in lk-741a77c3-da64-4ca0-8126-0def0a19af8a. Accidents in 2025: lk-1598c586-85c2-418c-bdc6-4279a9be706e. The amounts for accidents from 1 January 2027 are not archived.","Art. 39 refers for the accident-date rule to the wage amounts 'bedoeld in het (eerste en) derde lid'; the minimum for minors stands in the second paragraph and is reached through the index paragraph ('deze loonbedragen'). Applying the accident-date rule to both amounts is the natural reading but it is a reading, not the literal text.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"MIXED","legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e4"],"note":"Fedris table: amounts for accidents from 1 January 2026."},"applicationUntil":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e4","e6","e7"],"note":"Exclusive: the last day is 31 December 2026. The amounts follow the index and the table has a new row for each 1 January. The amounts from 1 January 2027 are not archived; if they are published, they replace these for accidents from that date."},"verifiedOn":"2026-12-25"},"relationships":[{"type":"SPLIT_FROM","target":"lk-6eb5f9a0-f90a-4ebf-b1c4-44dc27a5d5e3","evidenceIds":["e1"],"note":"This record holds the amounts for accidents in 2026."}]}
```

## lk-f03b1fce-9a65-45ad-9750-6da2b02b4870

- inputSha256: `a9ebb1e34329d3197ec4e9af63b3fed1f180eee98e023742ebbeeb580960240a`
- dependencyDigests: `{}`
- passages: cao-deposit-notice-2026-08-17/p-f7d165ce44d538b48e9cf3da (context), cao-deposit-notice-2026-08-17/p-d7775e56fefc91e4569c3343 (cited), cao-deposit-notice-2026-08-17/p-bec96b88cca92a836bde5ec1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f03b1fce-9a65-45ad-9750-6da2b02b4870","kind":"reference","title":"PC 124 deposit notice: agreement 200903 of 2 July 2026 on working-time reduction (rest days 2027 and 2028), valid from 1 November 2026 to 31 December 2028","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"cao-deposit-notice-2026-08-17","passageId":"p-d7775e56fefc91e4569c3343","quote":"PARITAIR COMITE VOOR HET BOUWBEDRIJF\nCollectieve arbeidsovereenkomst gesloten op 02/07/2026, neergelegd op 09/07/2026 en geregistreerd op 16/07/2026.\n- onderwerp : Arbeidsduurvermindering\n- geldigheidsduur : van 01/11/2026 tot 31/12/2028\n- registratienummer : 200903/CO/1240000."}],"actor":{"text":"PC 124 joint committee for the construction industry, as identified by the deposit notice.","evidenceIds":["e1"]},"action":{"text":"The Gazette notice identifies agreement 200903/CO/1240000 as concerning working-time reduction.","evidenceIds":["e1"]},"timing":[{"text":"The notice lists the validity period as 1 November 2026 through 31 December 2028.","evidenceIds":["e1"]}],"limitations":["Research package rq-5a16b5661c36c3121f7633fbfb34aa37. Gazette notice of 17 August 2026, NUMAC 2026202088. The notice records registration, subject and stated validity; it is not the text of the collective agreement.","The notice establishes no number of reduction days, holiday calendar or payment obligation. The agreement text is archived (pc124-cao-2026-07-02-rest-days, with erratum of 24 November 2026): 6 rest days in each of 2027 and 2028, on top of the rest days under art. 2 of royal decree no. 213 (art. 2, p-050ea9750804db43f089030d and p-765ef5c26c137eee7503429b), on fixed dates (arts. 3 and 6; for 2027 regime A or B by region, chosen by the undertaking in Brussels under art. 5 and open to a different choice elsewhere under art. 4). A daily flat-rate allowance is charged to Constructiv (art. 9, p-4ac674d93e127c7d50961746 and p-e2a944e169d37944f68e92c7); Constructiv recovers EUR 60 per compensated rest day from the employer or employers of a worker with at least 50 days of economic unemployment in the reference period (arts. 16 to 18, p-cbe1b8ae40c4ec86349a2d3b). No royal decree making 200903 generally binding was found in the archive.","The content of the agreement is held by other records, among them lk-c3dc6a5e-5961-48aa-a30c-6aa198fe2426 (six rest days a year and the 2027 dates), lk-80c4b108-dbd6-41c3-a8a2-0fc74775b58d (2028 dates) and lk-577ae462-a20c-410c-817e-be20f4f4774e (allowance). The rest days until 31 December 2026 are in lk-ef4f5403-e1af-454e-9e3e-3148464036c2 and, for 2026, lk-f6b5eca5-515e-4c34-9d55-065ee539f3e6.","Independent review required. No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-01","evidenceIds":["e1"],"note":"Start of validity stated in the deposit notice."},"applicationUntil":{"status":"KNOWN","value":"2029-01-01","evidenceIds":["e1"],"note":"Exclusive: the notice gives validity until 31 December 2028."},"verifiedOn":"2026-12-25"}}
```

## lk-f8e1751c-6f67-4cce-9523-082ce148c825

- inputSha256: `246febb8538f77d38c6e4ced210b779667d2a6a352ef04798fc05ff38d7501b0`
- dependencyDigests: `{}`
- passages: circular-2020-c-38-withholding-exemption-construction-teams/p-c4bf7784f5dbe85ee5e355b7 (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-d8e185b8e10a58ba4ad6e96a (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-58148b924d12bd322ea905a8 (context), income-tax-code-art-275-5-income-2026/p-4500cac5b5f4a47e21e163d6 (context), income-tax-code-art-275-5-income-2026/p-8e67ee0e9ea68f8ac2f18d59 (cited), income-tax-code-art-275-5-income-2026/p-5df3128b5bbbadbb8420ed5f (context), circular-2020-c-38-withholding-exemption-construction-teams/p-7c4da57482dac34c321a12f2 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-47ba75e2fcb0b5b5a7c9aba1 (context), circular-2020-c-38-withholding-exemption-construction-teams/p-3283763616e650de594f425d (cited), circular-2020-c-38-withholding-exemption-construction-teams/p-8d20b50cacc897b59edaa19f (context), income-tax-code-art-275-5-income-2022/p-b6a18067a114c33bf0161af8 (cited), income-tax-code-art-275-5-income-2022/p-98597c50c724db335fe998b3 (context), income-tax-code-art-275-5-income-2026/p-d7356a0779aadeba1702d2fc (cited), income-tax-code-art-275-5-income-2026/p-54f596b7fda72274795960da (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f8e1751c-6f67-4cce-9523-082ce148c825","kind":"definition","title":"Employees covered by the construction team-work exemption (circular 2020/C/38, FAQ 10, guidance): not limited to category 1 employees, but only workers who meet the hourly-wage and one-third conditions of art. 275/5, § 5; frontier workers excluded according to the circular","actor":{"text":"Employer claiming the exemption.","evidenceIds":["e1"]},"action":{"text":"Per circular 2020/C/38, FAQ 10 (guidance, not law), the exemption is not limited to category 1 employees of article 330 of the Programme Law (I) of 24 December 2002: employees of categories 2 and 3 and statutory and contractual public-sector staff can also qualify, if they perform works in immovable property in a team on location and meet the conditions below.","evidenceIds":["e1","e2","e9"]},"conditions":[{"text":"The worker concerned is paid a gross hourly wage, before deduction of the personal social security contribution, of at least the indexed § 5 amount. The amount changes every 1 January: EUR 17.64 applies only to remuneration for 2026, until 31 December 2026; the amount for 2027 is not in the archive. A team member who is paid less counts for the team, but the exemption does not apply to that worker's remuneration (art. 275/5, § 5, first paragraph, third indent; circular 2020/C/38, FAQ 9, guidance).","evidenceIds":["e4","e5","e6","e11"]},{"text":"The worker spends, under the applicable working-time arrangement, at least one third of the working time in the month concerned on team works in immovable property on location (art. 275/5, § 5; circular 2020/C/38, FAQ 13, guidance).","evidenceIds":["e7","e8"]}],"exceptions":[{"text":"According to circular 2020/C/38, FAQ 10 (guidance, not law), frontier workers do not qualify; § 5 itself does not mention them.","evidenceIds":["e3"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","FOD Financien circulars 2018/C/73 (11.06.2018) and 2020/C/38 (02.03.2020) are administrative guidance (FisconetPlus), not law; they bind the administration's interpretation only and do not bind courts. The operative rule is article 275/5 WIB 92 (extracted as 'Artikel 2755'), as inserted by article 74 of the law of 26.03.2018 and amended by article 5 of the law of 28.04.2019; Cross-check 2026-12-08: FisconetPlus consolidated versions of art. 275/5 for income 2026 and income 2027 are now archived (income-tax-code-art-275-5-income-2026, income-tax-code-art-275-5-income-2027; see the consolidated-text cross-check below); the authentic Belgian Official Gazette texts of the 2018 and 2019 amending acts are still not archived.","The categories of employees covered and the exclusion of frontier workers rest on an administrative FAQ interpretation; the hourly-wage and one-third conditions are statutory (art. 275/5, § 5). The other conditions of § 5 for the undertaking and the works (team of at least two persons, works within art. 20, § 2, of VAT royal decree no. 1, RSZ declaration, withholding tax withheld in full) are summarised below and are not repeated as conditions here.","Cross-check 2026-12-08: consolidated art. 275/5 WIB 92 is now archived in two FisconetPlus versions (administrative publication, not the authentic Gazette text): income-tax-code-art-275-5-income-2026 (indexed amounts for income 2026; § 5 at p-8e67ee0e9ea68f8ac2f18d59) and income-tax-code-art-275-5-income-2027 (version with the paragraphs in force from 1 January 2027; § 5 at p-42491392f68060728172f5e4). In both, § 5 treats as undertakings where shift work is performed those that owe the withholding tax under art. 270, first paragraph, 1°, withhold it in full, work in one or more teams of at least two persons (students under title VII of the Act of 3 July 1978 and alternating-training learners not counted) doing the same or complementary work in content and extent, carry out works within art. 20, § 2, of VAT royal decree no. 1 that, where art. 30bis of the Act of 27 June 1969 applies, were declared to RSZ, and pay the team members a gross hourly wage, before personal social security contribution, of at least the § 5 amount, which is deemed a shift premium. The exemption is 18 pct. of the total taxable remuneration of the workers concerned, applies only to remuneration of workers doing team works in immovable property on location, and only where those workers spend at least one third of their working time in the month on such work; it cannot be granted where another art. 275/5 exemption is applied to the same remuneration. The hourly amount reads EUR 17.64 (indexed amount) in the income 2026 version and EUR 13.75 (base amount) in the income 2027 version; it is linked to the smoothed health index of September 2017 (103.42) and adjusted each 1 January, and the King may raise it by at most 10 pct. at a time, subject to confirmation by law. The circulars' EUR 13.75 (2018), 13.99 (2019) and 14.19 (2020) and their 18 pct. match this base amount and percentage; the indexed amount for income 2027 is not in the archive. The income 2027 version adds (Programme Act 2026 arts. 24 and 33) that the amount not paid over, which may in no case exceed the withholding tax withheld on the remuneration of the workers concerned, is reduced in proportion to the correction factor of art. 275/0/2. The Act of 21 December 2022 is now archived: various-fiscal-provisions-act-2022-12-21 art. 30, 4° (p-ccf12a835df92647c7290ca6) only requires agencies to obtain the user's agreement 'in the manner set by the King' and does not change the § 5 percentage or amount. Current force not certified.","Cross-check 2026-12-08: consolidated § 5 (income-tax-code-art-275-5-income-2026, p-8e67ee0e9ea68f8ac2f18d59) does not mention frontier workers (search for 'grensarbeider' found nothing); it requires the employer to owe and fully withhold the withholding tax on the remuneration, so the exclusion of frontier workers rests on the FAQ and on whether Belgian withholding tax is due.","Cross-check 2026-12-09: this answers in part the statement above that the 2018 and 2019 amending acts are not archived: both are now archived as Justel texts (consolidated database, text updated by Justel); the authentic Gazette images are still not archived. economic-growth-social-cohesion-act-2018-03-26 (Act of 26 March 2018, published 30 March 2018, p-6b5533515547a569f75a1064) art. 74, 4° (p-2a1735492197e926af86c112) added § 5 to art. 275/5 WIB 92 in its first form: undertakings working in one or more teams of at least two persons doing the same or complementary work in content and extent, for works within art. 20, § 2, of VAT royal decree no. 1; a gross hourly wage of at least EUR 13.75 assimilated to a shift premium, indexed yearly under art. 178, § 4; an exemption of 3 pct. of the total taxable remuneration of all workers concerned, 6 pct. from 1 January 2019 and 18 pct. from 1 January 2020; only for the taxable remuneration of workers doing team works in immovable property on location, determined under art. 31, second paragraph, 1° and 2°, shift premiums included but premiums, holiday pay, end-of-year bonus and arrears excluded; and recognised temporary work agencies assimilated to the user undertakings without further condition. Its art. 75 (p-3e5318dd317914cb8317a67e) applies that chapter to remuneration paid or granted from 1 January 2018. various-tax-provisions-act-2019-04-28 (Act of 28 April 2019, published 6 May 2019, p-2931da5a3843555110e48b38) art. 5, 6° to 11° (p-4fad49bc37918d611a6e22f7, p-0c953f93306c3908c6670e80) leaves students and alternating-training learners out of the team count, adds the indent requiring a gross hourly wage, before personal social security contribution, of at least EUR 13.75, rewrites the second paragraph on the deemed shift premium, links the amount to the smoothed health index of September 2017 (103.42) adjusted each 1 January, and lets the King raise it by at most 10 pct. at a time, the decree lapsing if not confirmed by law within twelve months; its art. 7 (p-95f24975b37324cb2eb091f1, p-7b184f43cf9283808e2336ab) applies art. 5, 5° to 9°, to remuneration paid or granted from 1 January 2018 (and art. 4 and art. 5, 1° to 4°, which concern art. 275/1 and § 2 of art. 275/5, from 1 January 2017; art. 7 gives no earlier date for art. 5, 10° and 11°, the King's power to raise the amount). Neither act contains the RSZ-declaration condition, the agency proof and user's-agreement conditions or the bar on applying another art. 275/5 exemption to the same remuneration, and neither puts a one-third norm of its own in § 5; these appear only in later versions. The 2018 § 5 does set 'de vrijstelling bedoeld in paragraaf 1' at 3 pct., and art. 74, 3° amends § 1, fourth paragraph ('wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die'), the paragraph that holds the one-third norm in the 2022 replacement of § 1 (labour-charges-reduction-act-2022-03-28, p-943f579cb25197a054d3a7a0). The version of § 1 for remuneration from 1 January 2018 (income-tax-code-art-275-5-historical, FisconetPlus administrative publication, p-de48088fafd7c76cc789f292, p-c4950aafd65aada4a1129a34) already holds the norm in its fourth paragraph ('tenminste een derde van hun arbeidstijd in ploegen- of nachtarbeid'). That is consistent with the circulars' reading that the § 1 norm applied to construction team work from 2018. The one-third paragraph of § 5 itself was inserted by art. 50, 4° of the Act of 20 November 2022 (tax-financial-provisions-act-2022-11-20, p-0aa0eaf49c8a3796dbdc04f4), published on 30 November 2022 and in force on 10 December 2022 (Justel header, p-5fc6eecc39d4fc0066e4fe66; the FisconetPlus note gives the same date, income-tax-code-art-275-5-income-2022, p-b6a18067a114c33bf0161af8). The archived Act of 28 March 2022 (art. 10, 7° to 9°) accounts for the other three items. Before 10 December 2022 circular 2021/C/99 applied the norm to § 5 on the basis of circular 2020/C/38 (guidance). The 'wet van 2 mei 2019' that the Act of 28 March 2022 names as the last amendment of art. 275/5 is a different act: various-tax-provisions-act-2019-05-02 (published 15 May 2019, p-d129f24acb3f24d0fe739ce5) art. 16 (p-f03f8dc0b5c26ac55cb7b962) only replaces 'règlement de travail' by 'régime de travail' in the French text of § 2, 2°, and does not touch § 5. Current force not certified.","Register entries: 'Employment, PC 124 and mobility' applies because this is a payroll withholding-tax measure that depends on wages and hours worked on site; the entry 'Invoice withholding and joint liability' concerns withholding on payments to contractors, a different mechanism.","LR5 improvement 2026-12-25: the condition on the hourly wage now says that EUR 17.64 ends on 31 December 2026. The rule on the wage is in lk-9d9c2292-bbc0-4915-94b3-6c6d2b0ac5f8 and the 2026 amount in lk-17d16042-741b-4cb2-b832-ee1664c1d415."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-d8e185b8e10a58ba4ad6e96a","quote":"De werkgever kan aanspraak maken op deze steunmaatregel voor al de werknemers die werken in onroerende staat in ploegverband verrichten op locatie."},{"id":"e2","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-d8e185b8e10a58ba4ad6e96a","quote":"Zo komen ook o.m. de werknemers behorende tot categorie 2 en 3 bedoeld in artikel 330 van de programmawet (I) van 24.12.2002 alsook de statutaire en contractuele personeelsleden van de openbare sector in aanmerking."},{"id":"e3","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-d8e185b8e10a58ba4ad6e96a","quote":"Grensarbeiders komen, daarentegen, niet in aanmerking voor deze steunmaatregel."},{"id":"e4","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-8e67ee0e9ea68f8ac2f18d59","quote":"en in zover deze ondernemingen aan de betrokken werknemers in de voormelde ploeg een bruto-uurloon toekennen of betalen, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 17,64 euro (geïndexeerd bedrag)."},{"id":"e5","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-c4bf7784f5dbe85ee5e355b7","quote":"De steunmaatregel kan evenwel enkel toegepast worden op de bezoldigingen van die werknemers van de ploeg van wie het bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, minstens 13,75 euro (voor indexering) bedraagt."},{"id":"e6","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-8e67ee0e9ea68f8ac2f18d59","quote":"Op 1 januari van elk jaar wordt dat bedrag, desgevallend verhoogd bij toepassing van het achtste lid, aangepast"},{"id":"e7","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-8e67ee0e9ea68f8ac2f18d59","quote":"over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegverband werken in onroerende staat verrichten op locatie."},{"id":"e8","sourceId":"circular-2020-c-38-withholding-exemption-construction-teams","passageId":"p-3283763616e650de594f425d","quote":"over de betrokken maand tenminste één derde van hun arbeidstijd in ploegenarbeid werken in onroerende staat op locatie verrichten."},{"id":"e9","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-8e67ee0e9ea68f8ac2f18d59","quote":"De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing geldt enkel voor de belastbare bezoldigingen van de werknemers die in ploegverband werken in onroerende staat verrichten op locatie."},{"id":"e10","sourceId":"income-tax-code-art-275-5-income-2022","passageId":"p-b6a18067a114c33bf0161af8","quote":"Art. 2755, § 5, eerste, derde, vierde, zesde (invoeging) en tiende lid, is van toepassing 10 dagen na publicatie van de wet in het Belgisch Staatsblad (10.12.2022)"},{"id":"e11","sourceId":"income-tax-code-art-275-5-income-2026","passageId":"p-d7356a0779aadeba1702d2fc","quote":"[geïndexeerde bedragen - inkomsten 2026 - Automatische indexering - aanslagjaar 2027"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-12-10","evidenceIds":["e10"],"note":"Date from which § 5 itself contains the one-third condition. Before, the administration already applied that norm (circulars 2020/C/38 and 2021/C/99)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The version for income 2027 keeps these conditions. Later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### accidents-at-work-act-1971 p-607c66e2f1ee24230d5f0e01 (context by lk-741a77c3-da64-4ca0-8126-0def0a19af8a, lk-ee4c6b3b-839b-46bb-a9d9-9124ea728e5e)

```text
Art. 38/1.[1 Voor de leerlingen en de bij artikel 1/1, behoudens de uitzonderingen bepaald op grond van het vierde lid ervan, bedoelde personen wordt het basisloon voor de berekening van de vergoedingen voor tijdelijke arbeidsongeschiktheid vastgesteld op 12 maal het gewaarborgd gemiddeld minimum maandinkomen, zoals het op het ogenblik van het ongeval is vastgesteld bij een collectieve arbeidsovereenkomst die afgesloten is in de Nationale Arbeidsraad [2 ...]2.
In afwijking van het eerste lid wordt het basisloon voor de berekening van de vergoedingen voor tijdelijke arbeidsongeschiktheid vastgesteld op het minimumbedrag vastgesteld in artikel 39, tweede lid, zolang de getroffene minderjarig is en de vorming of het leercontract geen einde neemt.
Wanneer het ongeval een blijvende arbeidsongeschiktheid of het overlijden van de getroffene veroorzaakt, wordt het basisloon voor de berekening van de vergoedingen vastgesteld op 18 maal het gewaarborgd gemiddeld minimum maandinkomen, zoals het op het ogenblik van het ongeval is vastgesteld bij een collectieve arbeidsovereenkomst die afgesloten is in de Nationale Arbeidsraad [2 ...]2.]1
----------
(1)<Ingevoegd bij W 2018-12-21/49, art. 6, 095; Inwerkingtreding : 01-01-2020>
(2)<W 2024-03-21/22, art. 8, 104; Inwerkingtreding : 01-04-2022>
```

### accidents-at-work-act-1971 p-73cc1a51b5debd01730d8e59 (cited by lk-741a77c3-da64-4ca0-8126-0def0a19af8a, lk-ee4c6b3b-839b-46bb-a9d9-9124ea728e5e)

```text
Art. 39.[1 Overschrijdt het jaarloon het bedrag dat hierna wordt vermeld, dan komt het, voor de vaststelling van de vergoedingen en renten, slechts ten belope van dat bedrag in aanmerking dat als volgt wordt bepaald :
1° vóór 1 september 2004 : 24 400,16 EUR (index 103,14; basis 1996 = 100)
2° vanaf 1 september 2004 : 31 578 EUR (index 111,64; basis 1996 = 100)
3° vanaf 1 januari 2005 : 32 106,79 EUR (index 111,64; basis 1996 = 100)
4° vanaf 1 januari 2007 : 33 737,51 EUR (index 102,10; basis 2004 = 100)
5° vanaf 1 januari 2009 : 34 008,45 EUR (index 102,10; basis 2004 = 100)
6° vanaf 1 januari 2012 : 34 247,87 EUR (index 102,10; basis 2004 = 100)
7° vanaf 1 januari 2013 : 34 932,83 EUR (index 102,10; basis 2004 = 100);
[2 8° vanaf 1 januari 2016: 35 369,49 EUR (index 102,10; basis 2004 = 100);]2
[3 9° vanaf 1 januari 2018 : 35.652,45 EUR (index 102,10; basis 2004 = 100);]3
[4 10° vanaf 1 januari 2020 : 36 044,63 EUR (index 102,10; basis 2004 = 100);]4
[6 11° vanaf 1 januari 2022: 36 441,12 EUR (index 102,10; basis 2004=100);]6
[7 12° vanaf 1 januari 2024: 36.841,97 EUR (index 102,10; basis 2004=100).]7
(NOTA : vanaf 1 januari 2013 : 40.927,18 EUR; zie <VARIA 2013-07-25/01, art. M, 074; Inwerkingtreding : 01-01-2013>)
(NOTA : vanaf 1 januari 2014 : 40.927,18 EUR; zie <VARIA 2014-01-22/01, art. M, 076; Inwerkingtreding : 01-01-2014>)
(NOTA : vanaf 1 januari 2015 : 40.927,18 EUR; zie <VARIA 2015-01-15/02, art. M, 079; Inwerkingtreding : 01-01-2015>)
(NOTA : vanaf 1 januari 2016 : 41.442,43 EUR; zie <VARIA 2016-02-12/03, art. M, 087; Inwerkingtreding : 01-01-2016>)
(NOTA : vanaf 1 januari 2017 : 42.270,08 EUR; zie <VARIA 2017-02-02/01, art. M, 088; Inwerkingtreding : 01-01-2017>)
(NOTA : vanaf 1 januari 2018 : 43.460,34 EUR; zie <VARIA 2018-01-15/01, art. M, 091; Inwerkingtreding : 01-01-2018> )
Voor [5 ...]5 de minderjarige werknemers die tijdelijk arbeidsongeschikt zijn, kan het in aanmerking te nemen loon niet lager zijn dan 5 496,09 EUR (index 102,10; basis 2004 = 100).]1
```

### accidents-at-work-act-1971 p-8e159b3478147580a51c6efd (cited by lk-741a77c3-da64-4ca0-8126-0def0a19af8a, lk-ee4c6b3b-839b-46bb-a9d9-9124ea728e5e)

```text
(NOTA : vanaf 1 januari 2013 : 6.439,20 EUR; zie <VARIA 2013-07-25/01, art. M, 074; Inwerkingtreding : 01-01-2013>)
(NOTA : vanaf 1 januari 2014 : 6.439,20 EUR; zie <VARIA 2014-01-22/01, art. M, 076; Inwerkingtreding : 01-01-2014>)
(NOTA : vanaf 1 januari 2015 : 6.439,20 EUR; zie <VARIA 2015-01-15/02, art. M, 079; Inwerkingtreding : 01-01-2015>)
(NOTA : vanaf 1 januari 2016 : 6.439,20 EUR; zie <VARIA 2016-02-12/03, art. M, 087; Inwerkingtreding : 01-01-2016>)
(NOTA : vanaf 1 januari 2017 : 6.568,38 EUR; zie <VARIA 2017-02-02/01, art. M, 088; Inwerkingtreding : 01-01-2017>)
(NOTA : vanaf 1 januari 2018 : 6.699,73 EUR; zie <VARIA 2018-01-15/01, art. M, 091; Inwerkingtreding : 01-01-2018> )
Deze loonbedragen worden gekoppeld aan de schommelingen van het indexcijfer van de consumptieprijzen op de wijze bepaald door de Koning.
De Koning kan deze bedragen wijzigen na advies van de Nationale Arbeidsraad.
(De loonbedragen, bedoeld in het (eerste en) derde lid, die in aanmerking genomen worden voor de vaststelling van de vergoedingen en renten, zijn uitsluitend deze die van kracht zijn op de datum van het ongeval.) <W 1993-08-06/30, art. 30, 021; Inwerkingtreding : 01-07-1993> <W 2005-07-11/30, art. 4, 049; Inwerkingtreding : 01-09-2004>
----------
(1)<W 2013-06-28/04, art. 38, 073; Inwerkingtreding : 01-01-2013>
(2)<W 2015-04-23/01, art. 8, 080; Inwerkingtreding : 01-01-2016>
(3)<W 2017-09-30/01, art. 26, 089; Inwerkingtreding : 01-01-2018>
(4)<W 2019-05-26/09, art. 7, 096; Inwerkingtreding : 27-06-2019>
(5)<W 2018-12-21/49, art. 7, 095; Inwerkingtreding : 01-01-2020>
(6)<W 2021-12-27/01, art. 149, 099; Inwerkingtreding : 01-01-2022>
(7)<W 2024-03-21/22, art. 9, 104; Inwerkingtreding : 01-01-2024>
```

### accidents-at-work-act-1971 p-d5a44eb328160807ebc2bb94 (cited by lk-741a77c3-da64-4ca0-8126-0def0a19af8a, lk-ee4c6b3b-839b-46bb-a9d9-9124ea728e5e)

```text
Art. 39bis.<Ingevoegd bij W 2004-07-09/30, art. 279; Inwerkingtreding : 25-07-2004> Onverminderd de toepassing van artikel 39, eerste (en derde) lid, is het grensloon waarvan de vergoedingen en renten door de verzekeringsondernemingen worden ten laste genomen vastgesteld op 26 410 EUR. De Koning verhoogt voormeld bedrag, desgevallend trapsgewijs, bij een besluit vastgesteld na overleg in de Ministerraad, mits de kosten voor de werkgevers, veroorzaakt door deze verhoging, gecompenseerd worden. <W 2005-07-11/30, art. 5, 049; Inwerkingtreding : 01-09-2004>
Het verschil tussen de vergoedingen en renten vastgesteld overeenkomstig artikel 39, eerste lid, en het vorig lid wordt ten laste genomen door [1 Fedris]1 onder de voorwaarden en volgens de financieringstechnieken bepaald door de Koning, bij besluit vastgesteld na overleg in de Ministerraad.
----------
(1)<KB 2017-11-23/22, art. 101, 090; Inwerkingtreding : 01-01-2017>
```

### accidents-at-work-act-1971 p-b25f2eb5860e2a40288fe31a (context by lk-741a77c3-da64-4ca0-8126-0def0a19af8a, lk-ee4c6b3b-839b-46bb-a9d9-9124ea728e5e)

```text
Art. 40. Het (gemiddeld dagbedrag) is gelijk aan het basisloon gedeeld door 365. <KB 2002-11-05/43, art. 11, 042; Inwerkingtreding : 01-01-2003>
(Wanneer het quotiënt van de deling een gedeelte van een eurocent bedraagt, komt dit gedeelte niet in aanmerking wanneer het geen halve eurocent bereikt, en wordt het voor één eurocent aangerekend wanneer het de halve eurocent bereikt of overtreft.) <KB 2000-07-20/69, art. 5, 035; Inwerkingtreding : 01-01-2002>
Afdeling 5- Betaling.
```

### constructiv-statutes-cao-2016 p-cb8c96eaf2c2fdf5a73fa4d2 (context by lk-7b973718-2cd1-4219-9e21-81221d70c22b)

```text
Artikel 29. Het bedrag van de bijdragen die de bij Article 29. Le montant des cotisations dues à
```

### constructiv-statutes-cao-2016 p-fd789a0d37a62ef7fddcb624 (cited by lk-7b973718-2cd1-4219-9e21-81221d70c22b)

```text
artikel 27 beoogde werkgevers aan Constructiv Constructiv par les employeurs visés à l'article 14,
verschuldigd zijn, wordt vastgesteld bij een bij est fixé par convention collective de travail, rendue
koninklijk besluit algemeen verbindend verklaarde obligatoire par arrêté royal.
collectieve arbeidsovereenkomsten. II s'agit du montant:
Het gaat om het bedrag van:
iade bijdrage ter financiering van de bij artikel 4 § iOdes cotisations servant au financement des
t, 9 bedoelde voordelen;
0
avantages visés à l'article 4 § t, 9 0
;
2 de bijdragen ter financiering van het bij artikel 4
0
2 des cotisations servant au financement de
0
§ t, 8 bedoelde voordeel;
0
l'avantage visé à l'article 4 § t, 8 0
;
3 de bijdrage ter financiering van het bij artikel 4 §
0
```

### constructiv-statutes-cao-2016 p-2a871ff6d1e2bc50489419c8 (cited by lk-7b973718-2cd1-4219-9e21-81221d70c22b)

```text
3 des cotisations servant au financement de
0
i, 10 bedoelde voordeel;
0
l'avantage visé à l'article 4 § 'l, 10 0
;
4a de bijdrage ter financiering van de bij artikel 4 § 4 des cotisations servant au financement de
0
t, 15 bedoelde voordelen;
0
l'intervention visée à l'article 4 § t, 15 0
;
50 de bijdrage ter financiering van het bij artikel 4 § 50 des cotisations servant au financement des
3, 3 bedoelde tegemoetkoming;
0
avantages visés à l'article 4 § 3, 3 0
;
6 de forfaitaire bijdrage ter financiering van de
0
6 de la cotisation forfaitaire servant au
```

### constructiv-statutes-cao-2016 p-a87b4e59f736235def3aa39f (context by lk-7b973718-2cd1-4219-9e21-81221d70c22b)

```text
0
andere bij artikel 4 § i, § 2 en § 3 bedoelde financement des autres avantages et
voordelen en tegemoetkomingen. interventions visés à l'article 4 § t, § 2 en § 3.
```

### constructiv-statutes-cao-2016 p-684397030b681d19795b0ccb (context by lk-7b973718-2cd1-4219-9e21-81221d70c22b)

```text
vakantiegeld van de arbeiders, conform de wetten conformément aux lois relatives aux vacances
in verband met de jaarlijkse vakantie van de annuelles des travailleurs salariés.
loontrekkenden.
```

### constructiv-statutes-cao-2016 p-e5a147b874f611703a4082a7 (cited by lk-7b973718-2cd1-4219-9e21-81221d70c22b)

```text
§ 2. De inning en de invordering van de bijdrage § 2. La perception et le recouvrement de la
bedoeld in artikel 29, 6 wordt verricht volgens de
0
cotisation visée à l'article 29, 6 est effectuée selon
0
modaliteiten vastgesteld bij een bij koninklijk besluit les modalités fixées par une convention collective
algemeen verbindend verklaarde collectieve de travail rendue obligatoire par arrêté royal fixant
arbeidsovereenkomst tot vaststelling van de la cotisation forfaitaire due au Fonds de sécurité
Constructiv _ statuten_ 30.06.2016 Constructiv_statuts_30.06.2016 21/23
forfaitaire bijdrage aan het Fonds voor d'existence des ouvriers de la construction.
bestaanszekerheid van de werklieden uit het
bouwbedrijf.
```

### constructiv-statutes-cao-2016 p-6a63f2ab013b8268ceac5ef5 (context by lk-7b973718-2cd1-4219-9e21-81221d70c22b)

```text
Artikel 33. De inning en de invordering van de Article 33. La perception et le recouvrement des
bijdragen bedoeld in artikel 29, 1 worden door de
0
cotisations visées à l'article 29, 1 sont effectuées
0
bij artikel 12 beoogde instelling verricht voor par l'organisme visé à l'article 12 pour le compte de
rekening van Constructiv, volgens de modaliteiten Constructiv, selon les modalités fixées par une
vastgesteld bij een afzonderlijke, bij koninklijk convention collective de travail, rendue obligatoire
besluit algemeen verbindend verklaarde collectieve par arrêté royal.
arbeidsovereenkomst.
```

### constructiv-statutes-cao-2016 p-9038edb5d8182f1d4d83f28b (context by lk-7b973718-2cd1-4219-9e21-81221d70c22b)

```text
Artikel 4. De statuten van het fonds voor Article 4. Les statuts du fonds de sécurité
bestaanszekerheid, "Fonds voor bestaanszekerheid d'existence, dénommé «Fonds de sécurité
van de werklieden uit het bouwbedrijf - fbz-fse d'existence des ouvriers de la construction - fbz-fse
Constructiv" genaamd, opgericht bij beslissing van Constructiv», institué par décision du 29 septembre
29 september 1960 van het Paritair Comité voor het 1960 de la Commission paritaire de la construction,
bouwbedrijf, algemeen verbindend verklaard bij rendue obligatoire par arrêté royal du 25 octobre
koninklijk besluit van 25 oktober 1960, zoals 1960, telle que modifiée par des décisions et
gewijzigd bij latere algemeen verbindend verklaarde conventions collectives de travail rendues obligatoires
beslissingen en collectieve arbeidsovereenkomsten, ultérieurement, sont modifiés et coordonnés tels qu'ils
worden gewijzigd en gecoördineerd zoals figurent à l'annexe 2 de la présente convention
opgenomen in bijlage 2 bij deze collectieve collective de travail.
arbeidsovereenkomst.
```

### constructiv-statutes-cao-2016 p-2fdfba92833b0ebbe21c9624 (cited by lk-7b973718-2cd1-4219-9e21-81221d70c22b)

```text
Artikel 5. Deze collectieve arbeidsovereenkomst Article 5. La présente convention collective de travail
treedt in werking op 1 oktober 2016 en wordt entre en vigueur le 1er octobre 2016 et est conclue
gesloten voor onbepaalde duur. pour une durée indéterminée.
```

### constructiv-statutes-cao-2016 p-4f97826d90cc980fe9736584 (context by lk-7b973718-2cd1-4219-9e21-81221d70c22b)

```text
Artikel 6. Deze collectieve arbeidsovereenkomst Article 6. La présente convention collective de travail
kan slechts opgezegd worden volgens de ne peut être dénoncée que selon les modalités
Constructiv _statuten_ 30.06.2016 Constructiv_statuts_30.06.2016 2/23
,,/
modaliteiten voorzien bij de initiële beslissing tot prévues par la décision initiale d'institution du fonds
oprichting van het fonds voor bestaanszekerheid de sécurité d'existence dénommé {( Fonds de
genaamd "Fonds voor bestaanszekerheid van de sécurité d'existence des ouvriers de la construction ».
werklieden uit het bouwbedrijf'.
***** *****
Constructiv_statuten_30.06.2016 Constructiv_statuts_30.06.2016 3/23
Bijlage 1 bij de CAO van 30 juni Annexe 1 à la CCT du 30 juin 2016
2016 houdende wijziging en portant modification et
coördinatie van de statuten van coordination des statuts du Fonds
het Fonds voor bestaanszekerheid de sécurité d'existence des
van de werklieden uit het ouvriers de la construction - fbz-
bouwbedrijf - fbz-fse Constructiv fse Constructiv dans Ie cadre de
in het kader van de integratie van l'intégration des fonds sectoriels
de sectorfondsen
```

### constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11 p-6ee9b98ca4e33f7e140a7fb4 (context by lk-7b973718-2cd1-4219-9e21-81221d70c22b)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11 p-ad41b42967da3c1081679444 (cited by lk-7b973718-2cd1-4219-9e21-81221d70c22b)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 30 juin 2016, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 30 juni 2016,
paritaire de la construction, relative à la modification et la coordination gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de
des statuts du ″Fonds de sécurité d’existence des ouvriers de la wijziging en de coördinatie van de statuten van het ″Fonds voor
construction - fbz-fse Constructiv″ dans le cadre de l’intégration des bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse
fonds sectoriels. Constructiv″ in het kader van de integratie van de sectorfondsen.
```

### constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11 p-dbcd90176cb96568fdda19c1 (context by lk-7b973718-2cd1-4219-9e21-81221d70c22b)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 11 août 2017. Gegeven te Brussel, 11 augustus 2017.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 30 juin 2016 Collectieve arbeidsovereenkomst van 30 juni 2016
Modification et coordination des statuts du ″Fonds de sécurité d’exis- Wijziging en coördinatie van de statuten van het ″Fonds voor
tence des ouvriers de la construction - fbz-fse Constructiv″ dans le bestaanszekerheid van de werklieden uit het bouwbedrijf -
cadre de l’intégration des fonds sectoriels (Convention enregistrée le fbz-fse Constructiv″ in het kader van de integratie van de
10 août 2016 sous le numéro 134501/CO/124) sectorfondsen (Overeenkomst geregistreerd op 10 augustus 2016
onder het nummer 134501/CO/124)
```

### constructiv-statutes-cao-2016-binding-royal-decree-2017-08-11 p-709f2f04ea5fa5326245041c (cited by lk-7b973718-2cd1-4219-9e21-81221d70c22b)

```text
MONITEUR BELGE — 07.09.2017 — BELGISCH STAATSBLAD 82473
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[2017/200915] [2017/200915]
11 AOUT 2017. — Arrêté royal rendant obligatoire la convention 11 AUGUSTUS 2017. — Koninklijk besluit waarbij algemeen verbin-
collective de travail du 30 juin 2016, conclue au sein de la dend wordt verklaard de collectieve arbeidsovereenkomst van
Commission paritaire de la construction, relative à la modification 30 juni 2016, gesloten in het Paritair Comité voor het bouwbedrijf,
et la coordination des statuts du ″Fonds de sécurité d’existence des betreffende de wijziging en de coördinatie van de statuten van het
ouvriers de la construction - fbz-fse Constructiv″ dans le cadre de ″Fonds voor bestaanszekerheid van de werklieden uit het bouw-
l’intégration des fonds sectoriels (1) bedrijf - fbz-fse Constructiv″ in het kader van de integratie van de
sectorfondsen (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-7b973718-2cd1-4219-9e21-81221d70c22b, lk-7c9dc345-e1ee-4633-bda8-9234cb2c0e9d)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-7b973718-2cd1-4219-9e21-81221d70c22b, lk-7c9dc345-e1ee-4633-bda8-9234cb2c0e9d)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (cited by lk-7b973718-2cd1-4219-9e21-81221d70c22b, lk-7c9dc345-e1ee-4633-bda8-9234cb2c0e9d)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-47214855143fd3676d202ff0 (context by lk-7b973718-2cd1-4219-9e21-81221d70c22b)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
3 DECEMBER 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de statuten van het fonds voor bestaanszekerheid "Constructiv" (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-b6560837f44889b97e619711 (cited by lk-7b973718-2cd1-4219-9e21-81221d70c22b)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de statuten van het fonds voor bestaanszekerheid "Constructiv".
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-4e7c30784d3b74ed24b6d0ab (context by lk-7b973718-2cd1-4219-9e21-81221d70c22b)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 3 december 2026.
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
Wijziging van de statuten van het fonds voor bestaanszekerheid "Constructiv" (Overeenkomst geregistreerd op 8 mei 2026 onder het nummer 199672/CO/124)
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-513fbebe137d3401f59a5072 (cited by lk-7b973718-2cd1-4219-9e21-81221d70c22b)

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
Inhoudstafel van 18 december 2026
Numac : 2026202652
2026202652
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-6b5a167b51b51c7924a42bb4 (context by lk-7b973718-2cd1-4219-9e21-81221d70c22b)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2026 en wordt gesloten voor onbepaalde duur en kan slechts opgezegd worden volgens de modaliteiten voorzien bij de initiële beslissing tot oprichting van het fonds voor bestaanszekerheid.
Gezien om te worden gevoegd bij het koninklijk besluit van 3 december 2026.
De Minister van Werk,
D. CLARINVAL
Bijlage aan de collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de statuten van het fonds voor bestaanszekerheid "Constructiv"
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-8ff9d35300c0a405aa66fdd8 (cited by lk-7b973718-2cd1-4219-9e21-81221d70c22b)

```text
Artikel 1. Artikel 4, § 1 van de statuten van Constructiv wordt aangevuld met een punt 16° dat als volgt luidt :
"16° een aanvullende vergoeding ten voordele van de arbeiders in een landingsbaan."
Gezien om te worden gevoegd bij het koninklijk besluit van 3 december 2026.
De Minister van Werk,
D. CLARINVAL
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-bcd089dfdbbc01f8287841ea (context by lk-7b973718-2cd1-4219-9e21-81221d70c22b)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2026-12-18&lg_txt=n&numac_search=2026202652 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 18 december 2026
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

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-90e1cd85c384c02939c518f5 (context by lk-7b973718-2cd1-4219-9e21-81221d70c22b)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de statuten te wijzigen van het fonds voor bestaanszekerheid "Constructiv". Het voornoemde fonds voor bestaanszekerheid werd opgericht bij beslissing van 29 september 1960 van het Nationaal Paritair Comité voor het bouwbedrijf, algemeen verbindend verklaard bij koninklijk besluit van 25 oktober 1960. Zijn statuten werden het laatst gewijzigd en gecoördineerd bij de collectieve arbeidsovereenkomst van 30 juni 2016 tot wijziging en coördinatie van de statuten van het "Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse Constructiv" in het kader van de integratie van de sectorfondsen (registratienummer : 134501/CO/124). Deze statuten worden nu gewijzigd zoals opgenomen als bijlage tot deze collectieve arbeidsovereenkomst.
```

### constructiv-statutes-cao-2026-binding-royal-decree-2026-12-03 p-e1b32dab4b0c2f889f679ca8 (cited by lk-7b973718-2cd1-4219-9e21-81221d70c22b)

```text
Art. 3. De als bijlage opgenomen wijziging treedt in werking op 1 januari 2026.
```

### cao-deposit-notice-2023-12-15 p-a7470766299776fe83ff3631 (context by lk-7c9dc345-e1ee-4633-bda8-9234cb2c0e9d)

```text
- registratienummer : 183479/CO/1020400.
PARITAIR SUBCOMITE VOOR HET BEDRIJF DER HARDSTEENGROEVEN EN DER GROEVEN VAN UIT TE HOUWEN KALKSTEEN IN DE PROVINCIE HENEGOUWEN
Collectieve arbeidsovereenkomst gesloten op 04/10/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Tijdskrediet
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : m.i.v. 01/07/2023, voor onbepaalde duur
- registratienummer : 183488/CO/1020100.
PARITAIR SUBCOMITE VOOR HET BEDRIJF DER HARDSTEENGROEVEN EN DER GROEVEN VAN UIT TE HOUWEN KALKSTEEN IN DE PROVINCIE HENEGOUWEN
Collectieve arbeidsovereenkomst gesloten op 04/10/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Vrijstelling van de verplichting van aangepaste beschikbaarheid 2025-2026
- geldigheidsduur : van 01/01/2025 tot 31/12/2026
- registratienummer : 183489/CO/1020100.
PARITAIR SUBCOMITE VOOR HET BEDRIJF DER HARDSTEENGROEVEN EN DER GROEVEN VAN UIT TE HOUWEN KALKSTEEN IN DE PROVINCIE HENEGOUWEN
Collectieve arbeidsovereenkomst gesloten op 04/10/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - Lange loopbaan
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183490/CO/1020100.
PARITAIR SUBCOMITE VOOR HET BEDRIJF DER HARDSTEENGROEVEN EN DER GROEVEN VAN UIT TE HOUWEN KALKSTEEN IN DE PROVINCIE HENEGOUWEN
Collectieve arbeidsovereenkomst gesloten op 04/10/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Stelsel van werkloosheid met bedrijfstoeslag - 33/20
```

### cao-deposit-notice-2023-12-15 p-223ef70bab11ccc32e565a7d (cited by lk-7c9dc345-e1ee-4633-bda8-9234cb2c0e9d)

```text
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183491/CO/1020100.
PARITAIR SUBCOMITE VOOR HET BEDRIJF DER HARDSTEENGROEVEN EN DER GROEVEN VAN UIT TE HOUWEN KALKSTEEN IN DE PROVINCIE HENEGOUWEN
Collectieve arbeidsovereenkomst gesloten op 04/10/2023, neergelegd op 10/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Landingsbanen
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183492/CO/1020100.
PARITAIR SUBCOMITE VOOR DE DIENSTEN VOOR GEZINS- EN BEJAARDENHULP VAN DE VLAAMSE GEMEENSCHAP
Collectieve arbeidsovereenkomst gesloten op 12/10/2023, neergelegd op 18/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Landingsbaan
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183493/CO/3180200.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 12/10/2023, neergelegd op 18/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Vrijstelling van de verplichting van aangepaste beschikbaarheid 2025-2026
- vervanging van overeenkomst nummer 181693 van 26/06/2023
- geldigheidsduur : van 01/01/2025 tot 31/12/2026
- registratienummer : 183494/CO/1240000.
```

### cao-deposit-notice-2023-12-15 p-d028f9ec1a4b05b54823d619 (context by lk-7c9dc345-e1ee-4633-bda8-9234cb2c0e9d, lk-c5ef4909-718e-42ba-9e7e-2d3d38197ccc)

```text
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 14/09/2023, neergelegd op 18/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Toekenning van een promotievergoeding voor het bouwbedrijf
- uitvoering van overeenkomst nummer 072150 van 03/06/2004
- vervanging van overeenkomst nummer 155203 van 30/09/2019
- geldigheidsduur : m.i.v. 01/01/2023, voor onbepaalde duur
- registratienummer : 183495/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 14/09/2023, neergelegd op 18/10/2023 en geregistreerd op 31/10/2023.
- onderwerp : Basisveiligheidsopleidingen
- wijziging van overeenkomst nummer 174204 van 12/05/2022
- geldigheidsduur : m.i.v. 15/04/2023, voor onbepaalde duur
- registratienummer : 183496/CO/1240000.
PARITAIR COMITE VOOR DE METAAL-, MACHINE- EN ELEKTRISCHE BOUW
Collectieve arbeidsovereenkomst gesloten op 09/10/2023, neergelegd op 18/10/2023 en geregistreerd op 31/10/2023.
- toepassingsgebied :
- Ondernemingen welke bruggen en metalen gebinten monteren
- niet van toepassing op :
- Ondernemingen die tot de sector van de metaalverwerking behoren
- onderwerp : Nationaal akkoord 2023-2024
```

### pc124-cao-2023-10-12-adapted-availability-exemption-binding-royal-decree-2024-03-24 p-d13538fb6b5353aab8733a47 (context by lk-7c9dc345-e1ee-4633-bda8-9234cb2c0e9d)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre du Travail,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2023-10-12-adapted-availability-exemption-binding-royal-decree-2024-03-24 p-3833e3947f79f9c9e9719cb8 (cited by lk-7c9dc345-e1ee-4633-bda8-9234cb2c0e9d)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 12 oktober 2023, du 12 octobre 2023, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, tot vaststelling, Commission paritaire de la construction, fixant, pour la période allant
voor de periode van 1 januari 2025 tot 31 december 2026, van de du 1er janvier 2025 au 31 décembre 2026, les conditions d’octroi de la
voorwaarden voor de toekenning van de vrijstelling van de verplich- dispense de l’obligation de disponibilité adaptée pour les ouvriers âgés
ting van aangepaste beschikbaarheid voor oudere arbeiders die worden licenciés dans le cadre d’un régime de chômage avec complément
ontslagen in het raam van een stelsel van werkloosheid met bedrijfs- d’entreprise.
toeslag.
```

### pc124-cao-2023-10-12-adapted-availability-exemption-binding-royal-decree-2024-03-24 p-d4fdb13e4eedfb931cc94e47 (context by lk-7c9dc345-e1ee-4633-bda8-9234cb2c0e9d)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a le Travail dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te Brussel, 24 maart 2024. Donné à Bruxelles, le 24 mars 2024.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
44406 BELGISCH STAATSBLAD — 19.04.2024 — MONITEUR BELGE
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 12 oktober 2023 Convention collective de travail du 12 octobre 2023
Vaststelling, voor de periode van 1 januari 2025 tot 31 december 2026, Fixation, pour la période allant du 1er janvier 2025 au 31 décembre 2026,
van de voorwaarden voor de toekenning van de vrijstelling van de des conditions d’octroi de la dispense de l’obligation de disponibilité
verplichting van aangepaste beschikbaarheid voor oudere arbeiders adaptée pour les ouvriers âgés licenciés dans le cadre d’un régime de
die worden ontslagen in het raam van een stelsel van werkloosheid chômage avec complément d’entreprise (Convention enregistrée le
met bedrijfstoeslag (Overeenkomst geregistreerd op 31 oktober 2023 31 octobre 2023 sous le numéro 183494/CO/124)
onder het nummer 183494/CO/124)
```

### pc124-cao-2023-10-12-adapted-availability-exemption-binding-royal-decree-2024-03-24 p-cabee284364d6197ad7eb094 (cited by lk-7c9dc345-e1ee-4633-bda8-9234cb2c0e9d)

```text
BELGISCH STAATSBLAD — 19.04.2024 — MONITEUR BELGE 44405
```

### pc124-cao-2023-10-12-adapted-availability-exemption-binding-royal-decree-2024-03-24 p-29180ce57df58fd2a13d715f (context by lk-7c9dc345-e1ee-4633-bda8-9234cb2c0e9d)

```text
Art. 7. De Minister van Economie, de Minister van Justitie en de Art. 7. Le Ministre de l’Economie, le Ministre de la Justice et le
Minister bevoegd voor het Wegverkeer zijn belast met de uitvoering Ministre qui a la Circulation routière dans ses attributions sont chargés
van dit besluit. de l’exécution du présent arrêté.
Gegeven te Brussel, op 14 april 2024. Donné à Bruxelles, le 14 avril 2024.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Economie, Le Ministre de l’Economie,
P.-Y. DERMAGNE P.-Y. DERMAGNE
De Minister van Mobiliteit, Le Ministre de la Mobilité,
G. GILKINET G. GILKINET
De Minister van Justitie, Le Ministre de la Justice,
P. VAN TIGCHELT P. VAN TIGCHELT
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2024/201179] [2024/201179]
24 MAART 2024. — Koninklijk besluit waarbij algemeen verbindend 24 MARS 2024. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 12 okto- collective de travail du 12 octobre 2023, conclue au sein de la
ber 2023, gesloten in het Paritair Comité voor het bouwbedrijf, tot Commission paritaire de la construction, fixant, pour la période
vaststelling, voor de periode van 1 januari 2025 tot 31 decem- allant du 1er janvier 2025 au 31 décembre 2026, les conditions
```

### pc124-cao-2023-10-12-adapted-availability-exemption-binding-royal-decree-2024-03-24 p-c54e833660d0eab8670a2941 (context by lk-7c9dc345-e1ee-4633-bda8-9234cb2c0e9d)

```text
§ 2. Tijdens de periode van 1 januari 2025 tot 31 december 2026 § 2. Pendant la période allant du 1er janvier 2025 au 31 décem-
kunnen de arbeiders bedoeld in § 1, vragen vrijgesteld te worden van bre 2026, les ouvriers visés au § 1er peuvent demander la dispense de
de verplichting van aangepaste beschikbaarheid voor de arbeidsmarkt, l’obligation de disponibilité adaptée pour le marché de l’emploi, pour
voor zover ze op het ogenblik van hun aanvraag ofwel de leeftijd van autant qu’au moment de leur demande soit ils aient atteint l’âge de
62 jaar hebben bereikt, ofwel 42 jaar beroepsverleden kunnen aantonen. 62 ans, soit ils justifient de 42 ans de passé professionnel.
HOOFDSTUK III. — Geldigheidsduur CHAPITRE III. — Durée de validité
```

### pc124-cao-2023-10-12-adapted-availability-exemption-binding-royal-decree-2024-03-24 p-b654c649156885eaf5e92b74 (cited by lk-7c9dc345-e1ee-4633-bda8-9234cb2c0e9d)

```text
Art. 4. Deze collectieve arbeidsovereenkomst wordt gesloten voor Art. 4. La présente convention collective de travail est conclue pour
een bepaalde duur. Ze treedt in werking op 1 januari 2025 en houdt op une durée déterminée. Elle entre en vigueur le 1er janvier 2025 et expire
van kracht te zijn op 31 december 2026. le 31 décembre 2026.
Deze collectieve arbeidsovereenkomst vervangt de collectieve arbeids- Cette convention collective de travail remplace la convention collec-
overeenkomst van 26 juni 2023 tot vaststelling, voor de periode van tive de travail du 26 juin 2023 fixant, pour la période allant du
1 januari 2025 tot 31 december 2026, van de voorwaarden voor de 1er janvier 2025 au 31 décembre 2026, les conditions d’octroi de la
toekenning van de vrijstelling van de verplichting van aangepaste dispense de l’obligation de disponibilité adaptée pour les ouvriers âgés
beschikbaarheid voor oudere arbeiders die worden ontslagen in het licenciés dans le cadre d’un régime de chômage avec complément
raam van een stelsel van werkloosheid met bedrijfstoeslag (registratienum- d’entreprise (numéro d’enregistrement : 181693/CO/124).
mer : 181693/CO/124).
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 24 mars 2024.
24 maart 2024.
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
```

### collective-agreements-act-1968 p-36a9cc3e736c8903030147ce (context by lk-7c9dc345-e1ee-4633-bda8-9234cb2c0e9d)

```text
Art. 34. De Koning kan het besluit tot algemeen verbindend verklaring geheel of gedeeltelijk opheffen, in de mate waarin de overeenkomst niet meer beantwoordt aan de toestand en de voorwaarden die de algemeen verbindend verklaring hebben verantwoord.
De Minister kan evenwel slechts dan de Koning voorstellen dit besluit op te heffen indien het paritair orgaan, waarin de overeenkomst werd gesloten, met deze opheffing zijn instemming betuigd heeft.
De Koning kan eveneens het besluit tot algemeen verbindend verklaring opheffen wanneer de overeenkomst een bepaling bevat die ingevolge artikel 9 of 10 nietig is. Is de nietigheid ontstaan na de inwerkingtreding van het besluit, dan wordt dit opgeheven met ingang van de datum waarop de nietigheid is ontstaan.
Indien de Minister overweegt aan de Koning voor te stellen het besluit op te heffen in toepassing van het bij het derde lid bepaalde, verwittigt hij vooraf het betrokken paritair orgaan.
HOOFDSTUK III. _ PARITAIRE COMITES.
AFDELING I. _ OPRICHTING EN BEVOEGDHEID.
```

### employment-contracts-act-1978 p-3a219d4181e6e7494907924a (context by lk-7e37c98a-899f-4462-9bde-b587c569701d)

```text
Art. 30quinquies. [1 De uitvoering van de arbeidsovereenkomst wordt geschorst in geval van gebrek aan werk wegens economische oorzaken zoals bepaald in de artikelen 51 en 77/1 tot 77/8 van deze wet.
Het gebrek aan werk bedoeld in het eerste lid moet onafhankelijk zijn van de wil van de werkgever, wat niet het geval is wanneer hij het werk, dat normaal had moeten worden verricht door de werknemers tijdens de duur van de schorsing van de uitvoering van hun arbeidsovereenkomst, uitbesteedt aan derden.
In geval van niet naleving van het tweede lid is de werkgever er toe gehouden om het normale loon te betalen aan zijn werknemer voor de dagen tijdens welke hij aan derden het werk heeft uitbesteed dat normaal wordt uitgevoerd door deze werknemer.]1
----------
(1)<Ingevoegd bij W 2018-01-15/02, art. 8, 086; Inwerkingtreding : 15-02-2018>
```

### employment-contracts-act-1978 p-0106a7dc2c31f62a0b3d9246 (cited by lk-7e37c98a-899f-4462-9bde-b587c569701d)

```text
Art. 30sexies. [1 � 1. Onverminderd artikel 30quater, heeft de werknemer die is aangesteld als pleegouder door de rechtbank, door een door de gemeenschap erkende dienst voor pleegzorg, door de diensten van l'Aide � la Jeunesse of door het Comit� Bijzondere Jeugdbijstand en die naar aanleiding van een plaatsing in het kader van een langdurige pleegzorg een minderjarig kind in zijn gezin onthaalt, met het oog op de zorg voor dit kind, eenmalig recht op pleegouderverlof gedurende een aaneengesloten periode van maximum zes weken. Indien de werknemer ervoor kiest om niet het toegestane maximum aantal weken pleegouderverlof op te nemen, dient het verlof ten minste een week of een veelvoud van een week te bedragen.
Het pleegouderverlof van zes weken per ouder wordt als volgt opgetrokken voor de pleegouder of voor beide pleegouders samen :
1� met ��n week vanaf 1 januari 2019;
2� met twee weken vanaf 1 januari 2021;
3� met drie weken vanaf 1 januari 2023;
4� met vier weken vanaf 1 januari 2025;
5� met vijf weken vanaf 1 januari 2027.
De Koning kan een vroegere datum van inwerkingtreding vastleggen voor het recht op de bijkomende weken als bedoeld in het tweede lid, 2� tot en met 5�.
Het tweede lid is enkel van toepassing op aanvragen gebeurd overeenkomstig paragraaf 4 vanaf de inwerkingtreding van de betrokken optrekking en voor zover het pleegouderverlof ten vroegste aanvangt vanaf diezelfde datum van inwerkingtreding.
Indien het pleeggezin bestaat uit twee personen, die beiden zijn aangesteld als pleegouder van het kind, worden de bijkomende weken bedoeld in het tweede lid onderling tussen hen verdeeld, waarbij er, in voorkomend geval, rekening wordt gehouden met het recht op pleegouderverlof van de andere pleegouder als bedoeld in artikel 18bis, � 4, van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen. De Koning kan bepalen op welke wijze de werknemer hiervan het bewijs levert.
De maximumduur van het pleegouderverlof wordt verdubbeld wanneer het kind getroffen is door een lichamelijke of geestelijke ongeschiktheid van ten minste 66 pct of een aandoening heeft die tot gevolg heeft dat ten minste 4 punten toegekend worden in pijler 1 van de medisch-sociale schaal in de zin van de regelgeving betreffende de kinderbijslag of dat tenminste 9 punten toegekend worden in de drie pijlers samen van de medisch-sociale schaal in de zin van de regelgeving betreffende de kinderbijslag.
De maximumduur van het pleegouderverlof wordt met twee weken per pleegouder verlengd ingeval van gelijktijdig onthaal van meerdere minderjarige kinderen naar aanleiding van een plaatsing in het kader van langdurige pleegzorg.
� 2. Om het recht op pleegouderverlof te kunnen uitoefenen, moet dit verlof een aanvang nemen binnen twaalf maanden volgend op de inschrijving van het kind als deel uitmakend van het gezin van de werknemer in het bevolkingsregister of in het vreemdelingenregister van de gemeente waar hij zijn verblijfplaats heeft.
De Koning kan een ander aanknopingspunt bepalen voor de aanvang van de termijn van twaalf maanden als bedoeld in het eerste lid.
� 3. Tijdens het pleegouderverlof geniet de werknemer een uitkering, waarvan het bedrag wordt bepaald door de Koning, en die hem wordt uitbetaald in het raam van de verzekering voor geneeskundige verzorging en uitkeringen.
De Koning kan evenwel bepalen dat de werknemer voor een gedeelte van het pleegouderverlof zijn recht op loon blijft behouden ten laste van de werkgever.
� 4. De werknemer die gebruik wenst te maken van het recht op pleegouderverlof dient zijn werkgever ten minste ��n maand v��r de opname van het verlof hiervan schriftelijk op de hoogte te brengen. Deze termijn kan in overeenstemming tussen de werkgever en de werknemer worden ingekort.
De kennisgeving gebeurt door middel van een aangetekend schrijven of door overhandiging van een geschrift, waarvan het duplicaat voor ontvangst wordt ondertekend door de werkgever. De kennisgeving dient de begin- en einddatum van het pleegouderverlof te vermelden.
De werknemer dient, uiterlijk op het ogenblik waarop het pleegouderverlof ingaat, aan de werkgever de documenten te verstrekken ter staving van de gebeurtenis die het recht op pleegouderverlof doet ontstaan.
� 5. De werkgever mag geen handeling stellen die ertoe strekt eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer die gebruik maakt van zijn recht op pleegouderverlof gedurende een periode die ingaat twee maanden v��r de opname van dit verlof en eindigt ��n maand na het einde ervan, behalve om redenen die vreemd zijn aan de opname van het pleegouderverlof.
```

### employment-contracts-act-1978 p-6e84e365305c5a137ed37b5f (cited by lk-7e37c98a-899f-4462-9bde-b587c569701d)

```text
De werkgever dient te bewijzen dat zulke redenen voorhanden zijn.
indien de ingeroepen reden tot staving van het ontslag niet beantwoordt aan het bepaalde in het eerste lid of bij ontstentenis van reden, moet de werkgever aan de werknemer een forfaitaire vergoeding betalen gelijk aan het loon voor drie maanden, onverminderd de vergoedingen verschuldigd in geval van verbreking van de arbeidsovereenkomst.
Deze vergoeding mag evenwel niet worden samen genoten met andere vergoedingen die zijn bepaald in het kader van een bijzondere beschermingsprocedure tegen ontslag.
� 6. Voor de toepassing van dit artikel wordt onder langdurige pleegzorg verstaan : pleegzorg waarvan bij aanvang duidelijk is dat het kind voor minstens zes maanden in hetzelfde pleeggezin bij dezelfde pleegouder of dezelfde pleegouders zal verblijven.
De Koning kan voor de toepassing van dit artikel de begrippen onthaal en langdurige pleegzorg verder verduidelijken.]1
----------
(1)<Ingevoegd bij W 2018-09-06/12, art. 3, 092; Inwerkingtreding : 01-01-2019>
```

### employment-contracts-act-1978 p-2400fd446a6de41f5c360b48 (context by lk-7e37c98a-899f-4462-9bde-b587c569701d; excerpt; retrieve the complete passage with source.passages)

```text
Art. 31.<W 1999-06-13/61, art. 8, 043; Inwerkingtreding : 01-12-2002> � 1. De onmogelijkheid voor de werknemer om zijn werk te verrichten ten gevolge van ziekte of ongeval, schorst de uitvoering van de overeenkomst.
� 2. De werknemer is verplicht zijn werkgever onmiddellijk op de hoogte te brengen van zijn arbeidsongeschiktheid.
Indien een collectieve arbeidsovereenkomst of het arbeidsreglement dit voorschrijft of bij ontstentenis van dergelijk voorschrift, op verzoek van de werkgever, legt de werknemer aan deze laatste een geneeskundig getuigschrift voor. Het geneeskundig getuigschrift maakt melding van de arbeidsongeschiktheid, alsmede van de waarschijnlijke duur ervan, en of de werknemer zich met het oog op de controle al dan niet naar een andere plaats mag begeven.
Behoudens in geval van overmacht zendt de werknemer het geneeskundig getuigschrift op of geeft hij het af op de onderneming, binnen twee werkdagen vanaf de dag van de ongeschiktheid of de dag van de ontvangst van het verzoek, tenzij een andere termijn bij collectieve arbeidsovereenkomst of door het arbeidsreglement is bepaald. [1 ...]1
[2 � 2/1. In afwijking van � 2, tweede en derde lid, is de werknemer er [3 tweemaal]3 per kalenderjaar niet toe gehouden een geneeskundig getuigschrift voor te leggen voor de eerste dag van een arbeidsongeschiktheid. In voorkomend geval deelt hij de werkgever onmiddellijk mee op welk adres hij zal verblijven tijdens deze eerste dag van arbeidsongeschiktheid, tenzij dit adres overeenstemt met zijn gewoonlijke verblijfplaats die bij de werkgever gekend is.
De ondernemingen die minder dan 50 werknemers tewerkstellen op 1 januari van het kalenderjaar waarin de arbeidsongeschiktheid zich voordoet, kunnen afwijken van het eerste lid door middel van een collectieve arbeidsovereenkomst of het arbeidsreglement.]2
� 3. Bovendien mag de werknemer niet weigeren een door de werkgever gemachtigd en betaald arts die voldoet aan de bepalingen van de wet van 13 juni 1999 betreffende de controlegeneeskunde, hierna controlearts genoemd, te ontvangen, noch zich door deze te laten onderzoeken. Behoudens wanneer diegene die het geneeskundig getuigschrift aan de werknemer heeft afgeleverd oordeelt dat zijn gezondheidstoestand hem niet toelaat zich naar een andere plaats te begeven, moet de werknemer zich desgevraagd bij de controlearts aanbieden. De reiskosten van de werknemer zijn ten laste van de werkgever.
[1 Een collectieve arbeidsovereenkomst gesloten hetzij in een paritair comit� of subcomit�, hetzij buiten een paritair orgaan, of het arbeidsreglement kan een dagdeel bepalen van maximum 4 aaneengesloten uren die zich tussen 7 uur en 20 uur bevinden, gedurende hetwelk de werknemer zich in zijn woonplaats of een aan de werkgever meegedeelde verblijfplaats ter beschikking houdt voor een bezoek van een controlearts.]1
De controlearts gaat na of de werknemer werkelijk arbeidsongeschikt is, verifieert de waarschijnlijke duur van de arbeidsongeschiktheid en, in voorkomend geval, de andere medische gegevens voorzover die noodzakelijk zijn voor de toepassing van de bepalingen van deze wet; alle andere vaststellingen blijven onder het beroepsgeheim.
De controlearts oefent zijn opdracht uit overeenkomstig de bepalingen van artikel 3 van de wet van 13 juni 1999 betreffende de controlegeneeskunde.
[1 � 3/1. De werknemer die :
- in strijd met paragraaf 2, eerste lid, behoudens overmacht, nalaat zijn werkgever onmiddellijk op de hoogte te brengen van zijn arbeidsongeschiktheid of;
- in strijd met paragraaf 2, derde lid, nalaat om het geneeskundig getuigschrift binnen de voorgeschreven termijn voor te leggen of;
- in strijd met paragraaf 3, behoudens wettige reden, zich aan de controle onttrekt,
kan het recht worden ontzegd op het in de artikelen 52, 70, 71 en 112 bedoelde loon voor de dagen van ongeschiktheid die de dag van deze verwittiging, voorlegging of controle voorafgaan.]1
� 4. De controlearts overhandigt zo spoedig mogelijk, eventueel na raadpleging van diegene die het in � 2 bedoelde geneeskundig getuigschrift heeft afgeleverd, zijn bevindingen schriftelijk aan de werknemer. Indien de werknemer op dat ogenblik kenbaar maakt dat hij niet akkoord gaat met de bevindingen van de controlearts, wordt dit door deze laatste vermeld op voornoemd geschrift. Vanaf de datum van het eerste controleonderzoek waartoe de werknemer werd uitgenodigd of de datum van het eerste huisbezoek van de controlearts, kan aan de werknemer het recht worden ontzegd op het in de artikelen 52, 70, 71, 112, 119.10 en 119.12 bedoelde loon, met uitzondering van de periode van arbeidsongeschiktheid waarover er geen betwisting is.
� 5. Onverminderd de bevoegdheid van de hoven en rechtbanken worden de geschillen van medische aard welke rijzen tussen de werknemer en de controlearts bij wijze van scheidsrechterlijke procedure beslecht. De beslissing die voortvloeit uit deze scheidsrechterlijke procedure is definitief en bindt de partijen.
Binnen twee werkdagen na de overhandiging van de in � 4 bedoelde bevindingen door de controlearts, kan de meest gerede partij met het oog op het beslechten van het medisch geschil een arts-scheidsrechter aanwijzen die voldoet aan de bepalingen van de wet van 13 juni 1999 betreffende de controlegeneeskunde en voorkomt op de lijst die in uitvoering van voornoemde wet werd vastgesteld, voorzover over de aanwijzing van de arts-scheidsrechter binnen voornoemde termijn geen akkoord kon worden bereikt. De werkgever kan de controlearts en de werknemer diegene die hem het geneeskundig getuigschrift overhandigd heeft, uitdrukkelijk machtiging geven om de arts-scheidsrechter aan te wijzen.
De arts-scheidsrechter voert het medisch onderzoek uit en beslist in het medisch geschil binnen drie werkdagen na zijn aanwijzing. Alle andere vaststellingen blijven onder het beroepsgeheim.
De kosten van deze procedure, alsmede de eventuele verplaatsingskosten van de werknemer, vallen ten laste van de verliezende partij. De Koning bepaalt de ko
[... 22 more characters]
```

### circular-2020-c-38-withholding-exemption-construction-teams p-38eced12d8a2de3ca2992734 (context by lk-9d9c2292-bbc0-4915-94b3-6c6d2b0ac5f8)

```text
III. Wet van 28.04.2019 houdende diverse fiscale bepalingen en tot wijziging van artikel 1, § 1ter, van de wet van 05.04.1955 (BS 06.05.2019)
```

### circular-2020-c-38-withholding-exemption-construction-teams p-639b638ae2c4040d7b96f04c (cited by lk-9d9c2292-bbc0-4915-94b3-6c6d2b0ac5f8)

```text
Artikel 5
In artikel 2755, van hetzelfde Wetboek, ingevoegd bij de wet van 23 december 2005 en laatstelijk gewijzigd bij de wet van 26 maart 2018, worden de volgende wijzigingen aangebracht:
1° …
2° …
3° …
4° …
5° in paragraaf 3, eerste lid, worden de woorden “van het totaal van de belastbare bezoldigingen van al de werknemers op wie deze paragraaf van toepassing is samen”, ingevoegd tussen de woorden “met 2,2 procentpunten” en de woorden “voor ondernemingen”;
6° in paragraaf 5, eerste lid, eerste streepje, worden de woorden “zonder rekening te houden met studenten zoals bedoeld in titel VII van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en leerlingen in een alternerende opleiding als bedoeld in artikel 1bis van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, “ ingevoegd tussen de woorden “minstens twee personen,” en de woorden “die hetzelfde”.
7° paragraaf 5, eerste lid, wordt aangevuld met een gedachtestreepje, luidende:
“- en in zover deze ondernemingen aan de betrokken werknemers in de voormelde ploeg een bruto-uurloon toekennen of betalen, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 13,75 euro.”;
8° paragraaf 5, tweede lid wordt vervangen als volgt:
“Indien deze ondernemingen het in het vorige lid beoogde bruto uurloon, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 13,75 euro, betalen of toekennen, worden zij geacht een ploegenpremie als bedoeld in § 1, eerste lid te hebben betaald of toegekend.”;
9° paragraaf 5, zevende lid, wordt vervangen als volgt:
“Het in het eerste lid, derde streepje, en tweede lid vermelde bedrag is gekoppeld aan de afgevlakte gezondheidsindex als bedoeld in artikel 2, § 2, van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van ’s lands concurrentievermogen, bekrachtigd bij de wet van 30 maart 1994 houdende sociale bepalingen voor de maand september 2017 (103,42). Op 1 januari van elk jaar wordt dat bedrag aangepast door het te vermenigvuldigen met het cijfer van de afgevlakte gezondheidsindex voor de maand september van het jaar voorafgaand aan het jaar waarin het nieuwe bedrag van toepassing zal zijn en gedeeld door het cijfer van de afgevlakte gezondheidsindex voor de maand september 2017. Het aldus bekomen bedrag wordt afgerond tot de hogere of lagere eurocent naargelang het cijfer van de duizendsten al dan niet 5 bereikt.';
10° in paragraaf 5, zevende lid, zoals vervangen door de bepaling onder 9°, wordt in de tweede zin de zinsnede ', desgevallend verhoogd bij toepassing van het achtste lid,' ingevoegd tussen de woorden 'dat bedrag' en het woord 'aangepast';
11° in paragraaf 5 worden tussen het zevende en het achtste lid, dat het tiende lid wordt, twee leden ingevoegd, luidende:
'De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het eerste lid, derde streepje, en tweede lid vermelde bedrag, verhogen. Die verhoging mag telkens niet meer bedragen dan 10 pct. van het in het eerste lid, derde streepje en tweede lid vermelde bedrag, desgevallend na toepassing van reeds in uitvoering van dit lid toegepaste verhogingen die overeenkomstig het volgende lid zijn bekrachtigd.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de ter uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.'.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-3ce906f3f5101a4ee59ad8fc (context by lk-9d9c2292-bbc0-4915-94b3-6c6d2b0ac5f8)

```text
Artikel 7
…
```

### circular-2020-c-38-withholding-exemption-construction-teams p-6490e9c4b767e939e1318d64 (context by lk-9d9c2292-bbc0-4915-94b3-6c6d2b0ac5f8, lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
§ 1. De ondernemingen waarin ploegenarbeid of nachtarbeid wordt verricht, die een ploegenpremie betalen of toekennen en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die premie, worden ervan vrijgesteld een bedrag aan bedrijfsvoorheffing gelijk aan 22,8 pct. van het totaal van de belastbare bezoldigingen van al de werknemers op wie deze paragraaf van toepassing is samen waarin die ploegenpremies zijn begrepen, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen en premies wordt ingehouden.
De in het vorige lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers voor wie de vrijstelling voorzien in dit artikel wordt gevraagd ploegenarbeid hebben verricht tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
Deze vrijstelling van doorstorting van de bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegen- of nachtarbeid zijn tewerkgesteld. Voor de toepassing van deze norm worden, naast de effectieve arbeidsprestaties, ook de schorsingen van de uitvoering van de arbeidsovereenkomst waarvoor het loon wordt doorbetaald, mee in de teller opgenomen. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet meegerekend in de noemer.
…
```

### circular-2020-c-38-withholding-exemption-construction-teams p-4378bc5f9a5a0216fceb0c33 (cited by lk-9d9c2292-bbc0-4915-94b3-6c6d2b0ac5f8, lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
§ 5. In afwijking van de vorige paragrafen worden voor de toepassing van dit artikel eveneens verstaan onder ondernemingen waar ploegenarbeid wordt verricht:
- de ondernemingen waar het werk wordt verricht in één of meerdere ploegen van minstens twee personen, zonder rekening te houden met studenten zoals bedoeld in titel VII van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en leerlingen in een alternerende opleiding als bedoeld in artikel 1bis van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, die hetzelfde of complementair werk doen zowel qua inhoud als qua omvang
- en in zover het gaat om werken bedoeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde
- en in zover deze ondernemingen aan de betrokken werknemers in de voormelde ploeg een bruto-uurloon toekennen of betalen, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 13,75 euro.
Indien deze ondernemingen het in het vorige lid beoogde bruto uurloon, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 13,75 euro, betalen of toekennen, worden zij geacht een ploegenpremie als bedoeld in § 1, eerste lid te hebben betaald of toegekend.
Voor de ondernemingen bedoeld in het eerste lid wordt de vrijstelling bedoeld in paragraaf 1 bepaald op 3 pct. van het totaal van de belastbare bezoldigingen van al de betrokken werknemers samen.
In afwijking van paragraaf 1 geldt de vrijstelling van bedrijfsvoorheffing enkel voor de belastbare bezoldigingen van de werknemers die in ploegverband werken in onroerende staat verrichten op locatie.
De in het vorige lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van de premies, het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van ondernemingen bedoeld in het eerste lid, zijn voor wat betreft de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van deze uitzendkrachten, gelijkgesteld met die ondernemingen.
Het in het eerste lid, derde streepje, en tweede lid vermelde bedrag is gekoppeld aan de afgevlakte gezondheidsindex als bedoeld in artikel 2, § 2, van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van ’s lands concurrentievermogen, bekrachtigd bij de wet van 30 maart 1994 houdende sociale bepalingen voor de maand september 2017 (103,42). Op 1 januari van elk jaar wordt dat bedrag, desgevallend verhoogd bij toepassing van het achtste lid, aangepast door het te vermenigvuldigen met het cijfer van de afgevlakte gezondheidsindex voor de maand september van het jaar voorafgaand aan het jaar waarin het nieuwe bedrag van toepassing zal zijn en gedeeld door het cijfer van de afgevlakte gezondheidsindex voor de maand september 2017. Het aldus bekomen bedrag wordt afgerond tot de hogere of lagere eurocent naargelang het cijfer van de duizendsten al dan niet 5 bereikt.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het eerste lid, derde streepje, en tweede lid vermelde bedrag, verhogen. Die verhoging mag telkens niet meer bedragen dan 10 pct. van het in het eerste lid, derde streepje en tweede lid vermelde bedrag, desgevallend na toepassing van reeds in uitvoering van dit lid toegepaste verhogingen die overeenkomstig het volgende lid zijn bekrachtigd.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de ter uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
Vanaf 1 januari 2019 bedraagt het percentage bedoeld in het derde lid 6 pct. en vanaf 1 januari 2020 bedraagt het percentage 18 pct.
…
```

### circular-2020-c-38-withholding-exemption-construction-teams p-78e3f990d86dfb99d9e909a6 (context by lk-9d9c2292-bbc0-4915-94b3-6c6d2b0ac5f8, lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
V. Commentaar
```

### income-tax-code-art-275-5-income-2027 p-260e749426cb893288df202a (context by lk-9d9c2292-bbc0-4915-94b3-6c6d2b0ac5f8, lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
§ 4. In afwijking van de paragrafen worden 1 tot 3 voor de toepassing van dit artikel eveneens verstaan onder ondernemingen waar ploegenarbeid wordt verricht:
- de ondernemingen die onder het paritair comité voor de binnenscheepvaart ressorteren, met uitzondering van hun sleepdienstactiviteit;
- en in zover het gaat om werken onder het regime van systeemvaart, waar werknemers, die evenveel rustdagen als arbeidsdagen hebben, worden tewerkgesteld overeenkomstig de collectieve arbeidsovereenkomst van 3 oktober 2012 met betrekking tot het invoeren van een regime van systeemvaart en waarbij de periode aan boord niet meer bedraagt dan 30 opeenvolgende dagen.
De in paragraaf 1 bedoelde vrijstelling wordt aan ondernemingen bedoeld in het eerste lid enkel toegekend voor de werknemers aan wie een premie van 18,5 % van het basisloon wordt toegekend, zoals bepaald door de in het eerste lid vermelde collectieve arbeidsovereenkomst, en die overeenkomstig voormelde collectieve arbeidsovereenkomst over de betrokken maand waarvoor het voordeel wordt gevraagd, minstens een derde van hun werktijd in het regime van de systeemvaart tewerkgesteld zijn.
Voor de in het eerste lid bedoelde ondernemingen wordt de in paragraaf 1 bedoelde vrijstelling berekend op het totaal van de belastbare bezoldigingen van al de betrokken werknemers samen, met uitzondering van de belastbare bezoldigingen van de werknemers die niet voldoen aan de in het eerste en tweede lid bedoelde voorwaarden.
De in deze paragraaf bedoelde vrijstelling kan niet worden toegekend aan een in het eerste lid bedoelde onderneming, indien het totaal van de krachtens deze paragraaf toegekende vrijstelling en andere door de federale overheid of door een gewest toegekende steun die onder het toepassingsgebied valt van Verordening (EU) nr. 1407/2013 van de Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het Verdrag betreffende de werking van de Europese Unie op de-minimissteun, en die in de loop van het huidige en de laatste twee afgesloten belastbare tijdperken werd toegekend aan deze onderneming of aan een vennootschap die deel uitmaakt van dezelfde groep van vennootschappen als deze onderneming, meer bedraagt dan 200.000 euro.
De in het derde lid bedoelde belastbare bezoldigingen, premie inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van ondernemingen die voldoen aan de in het eerste lid bedoelde voorwaarden, worden voor wat betreft de vrijstelling van doorstorting van bedrijfsvoorheffing op de in het derde lid bedoelde belastbare bezoldigingen van deze uitzendkrachten gelijkgesteld met de in het eerste lid bedoelde ondernemingen waarvoor zij uitzendkrachten ter beschikking stellen op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen. De in dit lid bedoelde gelijkstelling van de ondernemingen die erkend zijn voor uitzendarbeid wordt voor de belastbare bezoldigingen van uitzendkrachten die vanaf 1 oktober 2022 worden betaald of toegekend bovendien enkel toegestaan op voorwaarde dat zij op de door de Koning bepaalde wijze het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld om de in deze paragraaf bedoelde vrijstelling toe te passen.
De in deze paragraaf bedoelde vrijstelling kan slechts worden toegekend indien samen met de aangifte een verklaring wordt overgemaakt, waarvan het model door de Koning wordt vastgelegd, en waarin het geheel is opgenomen van de krachtens deze paragraaf toegekende vrijstelling en andere door de federale overheid of door een gewest toegekende steun die onder het toepassingsgebied valt van de in het vierde lid bedoelde Verordening, en die in de loop van het huidige en de laatste twee afgesloten belastbare tijdperken werd toegekend aan deze onderneming of aan een vennootschap die deel uitmaakt van dezelfde groep van vennootschappen als deze onderneming.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een andere in dit artikel bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
Het bedrag van de bedrijfsvoorheffing dat op grond van de bepalingen van de samenlezing van deze paragraaf en paragraaf 1 niet in de Schatkist moet worden gestort, en dat in geen geval hoger kan zijn dan de bedrijfsvoorheffing die op de bezoldigingen van de werknemers op wie deze paragraaf van toepassing is, wordt ingehouden, wordt gereduceerd in verhouding tot de in artikel 2750/2 bedoelde correctiefactor.
```

### income-tax-code-art-275-5-income-2027 p-42491392f68060728172f5e4 (cited by lk-9d9c2292-bbc0-4915-94b3-6c6d2b0ac5f8, lk-af28442c-efe7-45ce-b7b3-15ea6f595905; excerpt; retrieve the complete passage with source.passages)

```text
[... 168 characters before]
op de in vierde en vijfde lid bedoelde belastbare bezoldigingen en op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden, eveneens aangemerkt als ondernemingen waar ploegenarbeid wordt verricht:
- de ondernemingen waar het werk wordt verricht in één of meerdere ploegen van minstens twee personen, zonder rekening te houden met studenten zoals bedoeld in titel VII van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en leerlingen in een alternerende opleiding als bedoeld in artikel 1bis van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, die hetzelfde of complementair werk doen zowel qua inhoud als qua omvang;
- en in zover het gaat om werken bedoeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde die, indien ze onder het toepassingsgebied van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders vallen, overeenkomstig dat artikel bij de Rijksdienst van Sociale Zekerheid werden aangemeld;
- en in zover deze ondernemingen aan de betrokken werknemers in de voormelde ploeg een bruto-uurloon toekennen of betalen, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 13,75 euro (basisbedrag).
Indien deze ondernemingen het in het vorige lid beoogde bruto uurloon, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 13,75 euro (basisbedrag), betalen of toekennen, worden zij geacht een ploegenpremie als bedoeld in § 1, eerste lid te hebben betaald of toegekend.
Voor de ondernemingen bedoeld in het eerste lid wordt de vrijstelling bedoeld in paragraaf 1 bepaald op 18 % van het totaal van de belastbare bezoldigingen van al de betrokken werknemers samen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing geldt enkel voor de belastbare bezoldigingen van de werknemers die in ploegverband werken in onroerende staat verrichten op locatie.
De in het vorige lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van de premies, het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegverband werken in onroerende staat verrichten op locatie. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen. Voor de toepassing van deze norm omvat:
- de teller: het aantal effectief in ploegverband gepresteerde arbeidsuren evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, in ploegverband werken in onroerende staat op locatie zou verrichten;
- de noemer: het totaal aantal effectief gepresteerde arbeidsuren evenals het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van ondernemingen bedoeld in het eerste lid, zijn voor wat betreft de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van deze uitzendkrachten, gelijkgesteld met die ondernemingen, op voorwaarde dat zij het bewijs kunnen leveren dat
[... 2849 characters after]
```

### income-tax-code-art-275-5-income-2027 p-05c5ecaf689b1bf8e6a66cf4 (context by lk-9d9c2292-bbc0-4915-94b3-6c6d2b0ac5f8, lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
§ 6. De Koning bepaalt de formaliteiten die moeten worden vervuld voor de toepassing van dit artikel. Hij bepaalt inzonderheid de nadere regels en modaliteiten voor het indienen van de in paragraaf 4, zevende lid, bedoelde verklaring.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-1e99ee0d9dc452a2e83c011f (cited by lk-9d9c2292-bbc0-4915-94b3-6c6d2b0ac5f8)

```text
7. Wat wordt er verstaan onder het begrip 'bruto-uurloon'?
Hieronder wordt verstaan het bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdragen.
Hierbij wordt geen rekening gehouden met de eventuele premies en toeslagen die de werkgever zou betalen of toekennen. Ook met de eventuele betaling of toekenning van een overloon wordt geen rekening gehouden voor de bepaling van het bruto-uurloon.
Het bruto-uurloon is een absoluut bedrag en moet niet in relatie gebracht worden tot een weekstelsel.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-7c4da57482dac34c321a12f2 (cited by lk-9d9c2292-bbc0-4915-94b3-6c6d2b0ac5f8, lk-f8e1751c-6f67-4cce-9523-082ce148c825)

```text
8. Indien het bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, minder is dan 13,75 euro, maar de werkgever betaalt een ploegenpremie, kan deze dan aanspraak maken op deze steunmaatregel?
Neen. Om aanspraak te maken op deze steunmaatregel, moet de werkgever een bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 13,75 euro (voor indexering) betalen.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-c4bf7784f5dbe85ee5e355b7 (cited by lk-9d9c2292-bbc0-4915-94b3-6c6d2b0ac5f8, lk-f8e1751c-6f67-4cce-9523-082ce148c825)

```text
9. Moet het bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage van elke werknemer die deel uitmaakt van de ploeg minstens 13,75 euro zijn?
Neen. Het bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage hoeft niet voor elke werknemer die deel uitmaakt van de ploeg minstens 13,75 euro (voor indexering) te zijn. De steunmaatregel kan evenwel enkel toegepast worden op de bezoldigingen van die werknemers van de ploeg van wie het bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, minstens 13,75 euro (voor indexering) bedraagt.
Voorbeeld
De ploeg bestaat uit een werknemer A met een bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van 15,00 euro, een werknemer B met hetzelfde bruto-uurloon en een werknemer C met een bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van 10,00 euro. De ploeg verricht werken in onroerende staat op locatie.
In de veronderstelling dat aan alle andere voorwaarden voldaan is, vormen de werknemers A, B en C een ploeg van minstens 2 personen.
De vrijstelling van doorstorting van de bedrijfsvoorheffing geldt enkel voor de bezoldigingen van de werknemers A en B. Deze vrijstelling kan niet worden toegepast op de bezoldigingen van werknemer C, vermits zijn uurloon minder dan 13,75 euro bedraagt.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-d8e185b8e10a58ba4ad6e96a (cited by lk-9d9c2292-bbc0-4915-94b3-6c6d2b0ac5f8, lk-f8e1751c-6f67-4cce-9523-082ce148c825)

```text
10. Voor welke werknemers kan de werkgever aanspraak maken op deze steunmaatregel?
De werkgever kan aanspraak maken op deze steunmaatregel voor al de werknemers die werken in onroerende staat in ploegverband verrichten op locatie.
Het begrip 'werknemer' is hier niet beperkt tot de werknemers behorende tot categorie 1 bedoeld in artikel 330 van de programmawet (I) van 24.12.2002. Zo komen ook o.m. de werknemers behorende tot categorie 2 en 3 bedoeld in artikel 330 van de programmawet (I) van 24.12.2002 alsook de statutaire en contractuele personeelsleden van de openbare sector in aanmerking.
Grensarbeiders komen, daarentegen, niet in aanmerking voor deze steunmaatregel.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-b67d898f4f815b63f2a0f7e1 (context by lk-9d9c2292-bbc0-4915-94b3-6c6d2b0ac5f8)

```text
6. Worden werkzaamheden van intellectuele aard betreffende werken in onroerende staat beschouwd als 'werken in onroerende staat'?
Neen. De studie- en controlewerkzaamheden uitgeoefend door, bijvoorbeeld, een architect, een landmeter, een ingenieur, een calculator, een veiligheidscoördinator, een werf- of projectleider … met het oog op de voorbereiding of de coördinatie van werken in onroerende staat zijn geen 'werken in onroerende staat'.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-7d8792875c46fbe584f8ba55 (cited by lk-9d9c2292-bbc0-4915-94b3-6c6d2b0ac5f8)

```text
1. Welke werkgevers komen in aanmerking voor deze steunmaatregel?
Om in aanmerking te komen voor deze steunmaatregel, moet de werkgever aan de volgende voorwaarden voldoen:
a. de werkgever is een onderneming waar ploegenarbeid wordt verricht volgens de definitie hiervan voor ondernemingen waarvan de werknemers werken in onroerende staat op locatie verrichten
b. de werkgever betaalt of kent aan de werknemers van de ploeg een bruto-uurloon, voor inhouding van de persoonlijke sociale zekerheidsbijdrage van minstens 13,75 euro toe (1); in dat geval wordt hij geacht aan de vereiste een ploegenpremie betaald of toegekend te hebben, te voldoen
c. de werkgever is schuldenaar van de bedrijfsvoorheffing op die premie krachtens artikel 270, eerste lid, 1°, WIB 92.
d. de werkgever houdt de bedrijfsvoorheffing volledig in op de bezoldigingen van de betrokken werknemers.
(1) Bedrag van toepassing voor 2018.
Dit bedrag is gekoppeld aan de afgevlakte gezondheidsindex als bedoeld in artikel 2, § 2, van het koninklijk besluit van 24.12.1993 ter uitvoering van de wet van 06.01.1989 tot vrijwaring van ’s lands concurrentievermogen, bekrachtigd bij de wet van 30.03.1994 houdende sociale bepalingen voor de maand september 2017 (103,42).
Het geïndexeerd bedrag voor 2019 bedraagt 13,99 euro en voor 2020 14,19 euro.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-650cfa7ff621856bf6509bde (context by lk-9d9c2292-bbc0-4915-94b3-6c6d2b0ac5f8)

```text
2. Wat wordt er verstaan onder het begrip 'ondernemingen waar ploegenarbeid wordt verricht' wanneer het gaat om werken in onroerende staat?
Voor de toepassing van deze steunmaatregel verstaat men onder het begrip 'ondernemingen waar ploegenarbeid wordt verricht':
- het werk wordt verricht in één of meerdere ploegen (2)
- de ploegen omvatten minstens twee personen zonder rekening te houden met studenten (3) en leerlingen in een alternerende opleiding (4)
- de ploegen doen hetzelfde of complementair werk zowel qua inhoud als qua omvang
- de ploegen verrichten het werk op locatie (zie FAQ 12)
- het gaat om werken in onroerende staat (zie FAQ 5)(5).
(2) Opdat er sprake zou zijn van een 'ploeg', moeten in principe alle leden van die ploeg hetzelfde uurrooster hebben.
(3) Als bedoeld in titel VII van de wet van 03.07.1978 betreffende de arbeidsovereenkomsten.
(4) Als bedoeld in artikel 1bis van het koninklijk besluit van 28.11.1969 tot uitvoering van de wet van 27.06.1969 tot herziening van de besluitwet van 28.12.1944 betreffende de maatschappelijke zekerheid der arbeiders.
(5) Deze voorwaarde houdt in dat alle leden van een ploeg werken in onroerende staat moeten verrichten.
De definitie van dit begrip voor ondernemingen waarvan werknemers werken in onroerende staat verrichten, verschilt dus van die voor andere activiteiten. Zo is de voorwaarde dat de ploegen elkaar niet mogen overlappen en elkaar zonder onderbreking moeten opvolgen ter zake niet van toepassing.
```

### various-tax-provisions-act-2019-04-28 p-95f24975b37324cb2eb091f1 (context by lk-9d9c2292-bbc0-4915-94b3-6c6d2b0ac5f8)

```text
Art. 7. Artikel 4 en artikel 5, 1° tot 4°, zijn van toepassing op de bezoldigingen die vanaf 1 januari 2017 zijn betaald of toegekend.
```

### various-tax-provisions-act-2019-04-28 p-7b184f43cf9283808e2336ab (cited by lk-9d9c2292-bbc0-4915-94b3-6c6d2b0ac5f8)

```text
Artikel 5, 5° tot 9°, is van toepassing op de bezoldigingen die vanaf 1 januari 2018 worden betaald of toegekend.
```

### various-tax-provisions-act-2019-04-28 p-450822446c0a333248627521 (context by lk-9d9c2292-bbc0-4915-94b3-6c6d2b0ac5f8)

```text
Artikel 6 heeft uitwerking op de bezoldigingen die vanaf 1 april 2016 worden betaald of toegekend.
HOOFDSTUK 3. - Bekrachtiging van koninklijke besluiten
```

### circular-2020-c-38-withholding-exemption-construction-teams p-5882015f21569746d2604e0d (cited by lk-9d9c2292-bbc0-4915-94b3-6c6d2b0ac5f8)

```text
Artikel 5, 5° tot 9°, is van toepassing op de bezoldigingen die vanaf 1 januari 2018 worden betaald of toegekend.
…
```

### circular-2020-c-38-withholding-exemption-construction-teams p-af18d544520f525f1e235e0a (context by lk-9d9c2292-bbc0-4915-94b3-6c6d2b0ac5f8)

```text
IV. Gecoördineerde wettekst
```

### cao-deposit-notice-2026-08-17 p-d7775e56fefc91e4569c3343 (cited by lk-a6a40b74-29b6-44c2-9ec8-530090aa4c19, lk-f03b1fce-9a65-45ad-9750-6da2b02b4870)

```text
- geldigheidsduur : m.i.v. 29/06/2026, voor onbepaalde duur
- registratienummer : 200901/CO/3300000.
PARITAIR COMITE VOOR DE GEZONDHEIDSINRICHTINGEN EN -DIENSTEN
Collectieve arbeidsovereenkomst gesloten op 29/06/2026, neergelegd op 02/07/2026 en geregistreerd op 16/07/2026.
- niet van toepassing op :
- sector van de tandprothese
- onderwerp : Vormingsproject #kiesvoordezorg
- vervanging van overeenkomst nummer 195821 van 08/09/2025
- geldigheidsduur : van 01/01/2026 tot 31/12/2029
- registratienummer : 200902/CO/3300000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 02/07/2026, neergelegd op 09/07/2026 en geregistreerd op 16/07/2026.
- onderwerp : Arbeidsduurvermindering
- geldigheidsduur : van 01/11/2026 tot 31/12/2028
- registratienummer : 200903/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 02/07/2026, neergelegd op 09/07/2026 en geregistreerd op 16/07/2026.
- niet van toepassing op :
- studenten en werknemers tewerkgesteld in het Kader van een flexi-jobarbeidsovereenkomst
- onderwerp : Toekenning van maaltijdcheques en opheffing van de sectorale ecocheques
```

### cao-deposit-notice-2026-08-17 p-bec96b88cca92a836bde5ec1 (cited by lk-a6a40b74-29b6-44c2-9ec8-530090aa4c19, lk-f03b1fce-9a65-45ad-9750-6da2b02b4870)

```text
- uitvoering van overeenkomst nummer 199088 van 19/03/2026
- geldigheidsduur : m.i.v. 01/07/2026, voor onbepaalde duur
- registratienummer : 200904/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 02/07/2026, neergelegd op 09/07/2026 en geregistreerd op 16/07/2026.
- toepassingsgebied :
- uitzendkantoren inbegrepen
- onderwerp : Vaststelling van het kwartaalbedrag van de forfaitaire bijdrage aan het fonds voor bestaanszekerheid Constructiv
- uitvoering van overeenkomst nummer 072150 van 03/06/2004
- geldigheidsduur : van 01/10/2026 tot 31/12/2026
- registratienummer : 200905/CO/1240000.
PARITAIR SUBCOMITE VOOR DE TERUGWINNING VAN METALEN
Collectieve arbeidsovereenkomst gesloten op 09/06/2026, neergelegd op 06/07/2026 en geregistreerd op 27/07/2026.
- onderwerp : Nationaal akkoord 2025-2026
- vervanging van overeenkomst nummer 200411 van 17/03/2026
- geldigheidsduur : van 01/01/2025 tot 31/12/2026
- registratienummer : 200958/CO/1420100.
PARITAIR SUBCOMITE VOOR DE TERUGWINNING VAN METALEN
Collectieve arbeidsovereenkomst gesloten op 09/06/2026, neergelegd op 06/07/2026 en geregistreerd op 27/07/2026.
- onderwerp : Recht op tijdskrediet, loopbaanvermindering en landingsbanen
```

### cao-deposit-notice-2026-08-17 p-bfc834ff94f5e3060579e364 (context by lk-a6a40b74-29b6-44c2-9ec8-530090aa4c19)

```text
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- vervanging van overeenkomst nummer 199466 van 17/03/2026
- geldigheidsduur : m.i.v. 01/06/2026, voor onbepaalde duur, behoudens andersluidende bepalingen
- registratienummer : 200959/CO/1420100.
PARITAIR COMITE VOOR HET TABAKSBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 23/06/2026, neergelegd op 09/07/2026 en geregistreerd op 27/07/2026.
- toepassingsgebied :
- ondernemingen die hoofdzakelijk rook-, pruim- en snuiftabak vervaardigen
- onderwerp : Toevoeging van een bijlage aan de cao van 21 januari 2026 tot vaststelling van arbeidsvoorwaarden in de ondernemingen van rook- pruim- en snuiftabak
- wijziging van overeenkomst nummer 197759 van 21/01/2026
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur
- registratienummer : 200960/CO/1330000.
PARITAIR COMITE VOOR HET TABAKSBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 23/06/2026, neergelegd op 09/07/2026 en geregistreerd op 27/07/2026.
- toepassingsgebied :
- ondernemingen die sigaren en cigarillo's vervaardigen
- onderwerp : Toevoeging van een bijlage aan de cao van 21 januari 2026 tot vaststelling van arbeidsvoorwaarden in de ondernemingen die sigaren en cigarillo's vervaardigen
- wijziging van overeenkomst nummer 198674 van 21/01/2026
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur
- registratienummer : 200961/CO/1330000.
```

### circular-2018-c-73-withholding-exemption-construction-shift-work p-d113a8a680a544027efd127c (context by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
4. Wat zijn werken in onroerende staat?
Dit zijn werken zoals beoogd in art. 20, § 2, van het KB nr. 1 van 29.12.1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, zijnde:
1. in hoofdzaak de werken in onroerende staat in de zin van artikel 19, § 2, tweede lid van het Btw-Wetboek, zijnde het bouwen, het verbouwen, het afwerken, het inrichten, het herstellen, het onderhouden, het reinigen en het afbreken, geheel of ten dele, van een uit zijn aard onroerend goed, en de handeling die erin bestaat een roerend goed te leveren en het op zodanige wijze aan te brengen aan een onroerend goed dat het onroerend uit zijn aard wordt;
2. de andere handelingen, opgesomd in art. 20, § 2 van voormeld KB nr. 1, zijnde:
a. iedere handeling die tot voorwerp heeft zowel de levering als de aanhechting aan een gebouw:
- van de bestanddelen of een gedeelte van de bestanddelen van een installatie voor centrale verwarming of airconditioning, daaronder begrepen de branders, de reservoirs en de regel- en controletoestellen verbonden aan de ketels of aan de radiatoren;
- van de bestanddelen of een gedeelte van de bestanddelen van een sanitaire installatie van een gebouw en, meer algemeen, van alle vaste toestellen voor sanitair of hygiënisch gebruik aangesloten op een waterleiding of een riool;
- van de bestanddelen of een gedeelte van de bestanddelen van een elektrische installatie van een gebouw, met uitzondering van toestellen voor de verlichting en van lampen;
- van de bestanddelen of een gedeelte van de bestanddelen van een elektrische belinstallatie, van brandalarmtoestellen, van alarmtoestellen tegen diefstal en van een huistelefoon;
- van opbergkasten, gootstenen, gootsteenkasten en meubels met ingebouwde gootsteen, wastafels en meubels met ingebouwde wasbak, zuigkappen, ventilators en luchtverversers waarmee een keuken of badkamer is uitgerust;
- van luiken, rolluiken en rolgordijnen die aan de buitenkant van het gebouw geplaatst worden;
b. iedere handeling die tot voorwerp heeft zowel de levering van wandbekleding of vloerbedekking als de plaatsing ervan in een gebouw, ongeacht of die bekleding of bedekking aan het gebouw wordt vastgehecht of eenvoudig ter plaatse op maat wordt gesneden volgens de afmetingen van de te bedekken oppervlakte;
c. ieder werk dat bestaat in het aanhechten, het plaatsen, het herstellen, het onderhouden en het reinigen van goederen bedoeld in a. of b. hierboven.
Wordt eveneens beoogd, de terbeschikkingstelling van personeel met het oog op het verrichten van werken in onroerende staat of van handelingen bedoeld in a., b. of c. hierboven.
```

### circular-2018-c-73-withholding-exemption-construction-shift-work p-32c278e0d843876193942920 (cited by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
5. Wat is de berekeningsgrondslag van de gedeeltelijke vrijstelling van doorstorting van de bedrijfsvoorheffing?
De berekeningsgrondslag bestaat uit de belastbare bezoldigingen van de werknemers, inclusief ploegenpremies, beoogd in art. 31, tweede lid, 1° en 2°, WIB 92, met uitzondering van:
- premies, andere dan de ploegenpremie;
- het vakantiegeld;
- de eindejaarspremie en
- achterstallige bezoldigingen.
```

### circular-2018-c-73-withholding-exemption-construction-shift-work p-909115e5d634a1c6f3e64552 (context by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
6. Hoeveel bedraagt het vrijstellingspercentage?
Het percentage aan vrijstelling van doorstorting van bedrijfsvoorheffing bedraagt:
a. 3 % van de bezoldigingen betaald of toegekend vanaf 01.01.2018;
b. 6 % van de bezoldigingen betaald of toegekend vanaf 01.01.2019;
c. 18 % van de bezoldigingen betaald of toegekend vanaf 01.01.2020.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-8f331ef9ded151e3365c2e05 (context by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
II. Wet van 26.03.2018 betreffende de versterking van de economische groei en de sociale cohesie (BS 30.03.2018 - Ed. 2)
```

### circular-2020-c-38-withholding-exemption-construction-teams p-89d32cf1a1c6ec516fdee619 (cited by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
Artikel 74
In artikel 2755, van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 23 december 2005 en laatstelijk gewijzigd bij de wet van 26 december 2015, worden de volgende wijzigingen aangebracht:
1° …
2° …
3° …
4° het artikel wordt aangevuld met een paragraaf 5 luidende:
'§ 5. In afwijking van de vorige paragrafen worden voor de toepassing van dit artikel eveneens verstaan onder ondernemingen waar ploegenarbeid wordt verricht:
- de ondernemingen waar het werk wordt verricht in één of meerdere ploegen van minstens twee personen, die hetzelfde of complementair werk doen zowel qua inhoud als qua omvang;
- en in zover het gaat om werken bedoeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde.
Voor de ondernemingen bedoeld in het eerste lid, wordt een bruto-uurloon van minstens 13,75 euro gelijkgesteld met een ploegenpremie als bedoeld in § 1, eerste lid.
Voor de ondernemingen bedoeld in het eerste lid wordt de vrijstelling bedoeld in paragraaf 1 bepaald op 3 pct. van het totaal van de belastbare bezoldigingen van al de betrokken werknemers samen.
In afwijking van paragraaf 1 geldt de vrijstelling van bedrijfsvoorheffing enkel voor de belastbare bezoldigingen van de werknemers die in ploegverband werken in onroerende staat verrichten op locatie.
De in het vorige lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van de premies, het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van ondernemingen bedoeld in het eerste lid, zijn voor wat betreft de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van deze uitzendkrachten, gelijkgesteld met die ondernemingen.
Het bedrag bedoeld in het tweede lid wordt jaarlijks geïndexeerd overeenkomstig artikel 178, § 4.
Vanaf 1 januari 2019 bedraagt het percentage bedoeld in het derde lid 6 pct. en vanaf 1 januari 2020 bedraagt het percentage 18 pct.'.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-2a93c42ba04f64b9e369ae16 (context by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
Artikel 75
Dit hoofdstuk is van toepassing op de bezoldigingen die vanaf 1 januari 2018 worden betaald of toegekend.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-50068e189c17fd06c144ced6 (context by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
17. Hoeveel bedraagt deze vrijstelling van doorstorting van de bedrijfsvoorheffing?
De vrijstelling van doorstorting van de bedrijfsvoorheffing is gelijk aan 3 % van de belastbare bezoldigingen van al de werknemers die in aanmerking komen voor deze steunmaatregel.
Vanaf 01.01.2019 bedraagt dit percentage 6 % en vanaf 01.01.2020 bedraagt dit percentage 18 %.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-fb6c49377876ce144a0ee430 (cited by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
18. Wat wordt er verstaan onder belastbare bezoldigingen voor de toepassing van deze steunmaatregel?
Hieronder wordt verstaan de wedden en lonen van de werknemers evenals de voordelen van alle aard die zij hebben verkregen uit hoofde of naar aanleiding van het uitoefenen van de beroepswerkzaamheid, met uitsluiting van:
- alle premies (met uitzondering van de ploegenpremie) en toeslagen, ongeacht of deze premies en toeslagen onderworpen zijn aan de maandelijkse schalen van de bedrijfsvoorheffing dan wel aan de exceptionele bedrijfsvoorheffing
- het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen
- de vergoedingen verkregen uit hoofde of naar aanleiding van het stopzetten van de arbeid of het beëindigen van een arbeidsovereenkomst
- vergoedingen verkregen tot volledig of gedeeltelijk herstel van een tijdelijke derving van bezoldigingen.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-b1e112499b5cb78b3bdeef2a (context by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
19. Wat met de bedrijfsvoorheffing die betrekking heeft op premies en toeslagen die zijn onderworpen aan de maandelijkse schalen van de bedrijfsvoorheffing?
Het bedrag van de vrijstelling is beperkt tot de bedrijfsvoorheffing die op de in aanmerking te nemen bezoldigingen (FAQ 18) werkelijk werd ingehouden.
```

### agency-agreement-team-work-royal-decree-2024-09-16 p-b93ab71aa7298a26c7401d53 (context by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
Tekst
```

### agency-agreement-team-work-royal-decree-2024-09-16 p-6fe2a00225364278eca4cabd (cited by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
Artikel 1. In artikel 952 van het KB/WIB 92, laatstelijk gewijzigd bij het koninklijk besluit van 9 april 2024, worden de volgende wijzigingen aangebracht:
a) in paragraaf 3, eerste lid, c, 7°, eerste streepje, worden in de Nederlandstalige tekst de woorden "met uitsluiting van het vakantiegeld" vervangen door de woorden "met uitsluiting van het dubbel vakantiegeld";
b) in paragraaf 3, eerste lid, c, 7° /1, eerste streepje worden in de Nederlandstalige tekst de woorden "met uitsluiting van het vakantiegeld" vervangen door de woorden "met uitsluiting van het dubbel vakantiegeld";
c) in paragraaf 3, eerste lid, c, 7° /2, eerste streepje, worden in de Nederlandstalige tekst de woorden "met uitsluiting van het vakantiegeld" vervangen door de woorden "met uitsluiting van het dubbel vakantiegeld";
d) in paragraaf 3, eerste lid, c, 7° /3, eerste streepje, worden in de Nederlandstalige tekst de woorden "met uitsluiting van het vakantiegeld" vervangen door de woorden "met uitsluiting van het dubbel vakantiegeld";
e) in paragraaf 3, eerste lid, c, 7° /4, eerste streepje, worden de woorden "met uitsluiting van het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen" vervangen door de woorden "met uitsluiting van de premies, het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen".
```

### agency-agreement-team-work-royal-decree-2024-09-16 p-891e7b192044f67c52e647e4 (context by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
Art. 2. In hoofdstuk 2, afdeling 2bis van het KB/WIB 92, wordt een artikel 954/2 ingevoegd, luidende:
"Art. 954/2. Een onderneming die erkend is voor uitzendarbeid, die één of meerdere uitzendkrachten ter beschikking stelt van een in artikel 2755, § 1, of een in artikel 2755, § 1/1, van het Wetboek van de inkomstenbelastingen 1992, bedoelde onderneming die deze uitzendkrachten tewerkstelt in een systeem van ploegenarbeid of in een volcontinu arbeidssysteem, van een in artikel 2755, § 2, van hetzelfde Wetboek, bedoelde onderneming die deze uitzendkrachten tewerkstelt in een systeem van nachtarbeid, van een in artikel 2755, § 4, van hetzelfde Wetboek, bedoelde onderneming die deze uitzendkrachten tewerkstelt onder het regime van systeemvaart, of van een in artikel 2755, § 5, van hetzelfde Wetboek, bedoelde onderneming die deze uitzendkrachten in ploegverband werken in onroerende staat laat verrichten op locatie, toont voor de prestatie, die door deze uitzendkrachten wordt geleverd, aan dat zij het akkoord hebben verkregen van deze onderneming die de uitzendkrachten tewerkstelt om de in artikel 2755 van hetzelfde Wetboek bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing toe te passen wanneer aan de in dit artikel bedoelde voorwaarden wordt voldaan.
De in het eerste lid bedoelde onderneming die erkend is voor uitzendarbeid en de in het eerste lid bedoelde onderneming die de uitzendkracht tewerkstelt sluiten op schriftelijke wijze een overeenkomst, of nemen bepalingen op in de commerciële overeenkomst die beide partijen met elkaar sluiten, waarin het procedureel kader wordt vastgelegd dat voorziet op welke wijze de in het eerste lid bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt toegepast en op welke wijze het bewijs wordt geleverd dat aan alle toepassingsvoorwaarden van deze vrijstelling wordt voldaan. Deze overeenkomst omvat ten minste de volgende bepalingen:
- er wordt overeengekomen dat de in het eerste lid bedoelde onderneming die erkend is voor uitzendarbeid de in het eerste lid bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing enkel kan toepassen voor zover het prestaties betreft waarvoor de in het eerste lid bedoelde onderneming die de uitzendkracht tewerkstelt, na de uitvoering van de prestatie, een verklaring heeft opgemaakt waaruit ondubbelzinnig de vaststelling van deze onderneming blijkt dat de uitzendkracht voor die prestaties daadwerkelijk respectievelijk werd tewerkgesteld ofwel in een systeem van ploegenarbeid, ofwel in een systeem van volcontinu ploegenarbeid, ofwel in een systeem van nachtarbeid, ofwel onder het regime van systeemvaart ofwel in ploegverband werken in onroerende staat heeft verricht op locatie, zoals bedoeld in het eerste lid, en waarin wordt bevestigd dat deze onderneming in de mogelijkheid is om het bewijs te leveren dat aan de toepassingsvoorwaarden daarvan is voldaan;
- er wordt overeengekomen dat wanneer de uitzendkracht werd tewerkgesteld in een systeem van ploegenarbeid bedoeld in artikel 2755, § 1/1, van hetzelfde Wetboek of in een systeem van volcontinu ploegenarbeid bedoeld in artikel 2755, § 3/1 van hetzelfde Wetboek, de in het eerste lid bedoelde onderneming die erkend is voor uitzendarbeid de in het eerste lid bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing enkel kan toepassen voor zover in de in het eerste streepje bedoelde verklaring ook het percentage is opgenomen van de in de artikel 2755, § 1/1, vierde lid, 3), van hetzelfde Wetboek bedoelde afwijking op de omvang van het werk dat voor de onderneming die de uitzendkracht tewerkstelt van toepassing is voor de maand waarin de prestaties door de uitzendkracht werden geleverd;
- de wijze wordt vastgelegd waarop de in het eerste lid bedoelde onderneming die erkend is voor uitzendarbeid schriftelijk en ondubbelzinnig aan de fiscale administratie het bestaan en het tijdstip kan aantonen van de in het eerste streepje bedoelde verklaring;
- er wordt overeengekomen dat de medewerking wordt gegarandeerd door de in het eerste lid bedoelde onderneming die de uitzendkracht tewerkstelt aan de in het eerste lid bedoelde onderneming die erkend is voor uitzendarbeid voor het leveren van het bewijs, in het bijzonder in het geval dat de fiscale administratie aan de in het eerste lid bedoelde onderneming die erkend is voor uitzendarbeid vraagt het bewijs te leveren dat de uitzendkracht daadwerkelijk werd tewerkgesteld zoals bedoeld in het eerste streepje;
- de aansprakelijkheid wordt vastgelegd van de in het eerste lid bedoelde onderneming die de uitzendkracht tewerkstelt ten aanzien van de in het eerste lid bedoelde onderneming die erkend is voor uitzendarbeid voor de schade die wordt geleden door deze laatstgenoemde onderneming in het geval de eerstgenoemde onderneming heeft verklaard dat de uitzendkracht werd tewerkgesteld zoals bedoeld in het eerste streepje, maar het bewijs ervan niet levert.
Indien de administratie vaststelt dat de bepalingen van het in het tweede lid bedoelde procedurele kader die in de tweede lid bedoelde overeenkomst zijn opgenomen, niet daadwerkelijk worden toegepast, wordt het in het eerste lid bedoelde akkoord geacht niet te zijn verkregen.".
```

### agency-agreement-team-work-royal-decree-2024-09-16 p-572a05b3e164d7fb6793e897 (context by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
Art. 3. In bijlage IIIter, van hetzelfde besluit, ingevoegd bij het koninklijk besluit van 22 augustus 2006 en laatstelijk gewijzigd bij het koninklijk besluit van 9 april 2024, worden de volgende wijzigingen aangebracht:
a) het punt V wordt aangevuld met een lid, luidende:
"Indien de schuldenaar een onderneming is die erkend is voor uitzendarbeid, houdt deze de in artikel 954/2, tweede lid, bedoelde overeenkomst evenals de in artikel 954/2, tweede lid, eerste streepje, bedoelde verklaringen ter beschikking van de administratie.";
b) het punt V/1 wordt aangevuld met een lid, luidende:
"Indien de schuldenaar een onderneming is die erkend is voor uitzendarbeid, houdt deze de in artikel 954/2, tweede lid, bedoelde overeenkomst evenals de in artikel 954/2, tweede lid, eerste streepje bedoelde verklaringen ter beschikking van de administratie.";
c) het punt V/2 wordt aangevuld met een lid, luidende:
"Indien de schuldenaar een onderneming is die erkend is voor uitzendarbeid, houdt deze de in artikel 954/2, tweede lid, bedoelde overeenkomst evenals de in artikel 954/2, tweede lid, eerste streepje bedoelde verklaringen ter beschikking van de administratie.";
d) het punt V/3 wordt aangevuld met een lid, luidende:
"Indien de schuldenaar een onderneming is die erkend is voor uitzendarbeid, houdt deze de in artikel 954/2, tweede lid, bedoelde overeenkomst evenals de in artikel 954/2, tweede lid, eerste streepje bedoelde verklaringen ter beschikking van de administratie.".
```

### agency-agreement-team-work-royal-decree-2024-09-16 p-3058c4c742a1c9db7fdc8eda (cited by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
Art. 4. Artikel 1 is van toepassing op de vanaf 1 april 2022 betaalde of toegekende bezoldigingen.
De overige artikelen van dit koninklijk besluit zijn van toepassing op de vanaf 1 januari 2025 betaalde of toegekende bezoldigingen.
```

### agency-agreement-team-work-royal-decree-2024-09-16 p-5d888860d67a6632312d46d2 (context by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
Art. 5. De minister die bevoegd is voor Financiën is belast met de uitvoering van dit besluit.
```

### itc-royal-decree-art-95-2-income-2026 p-0657d7cfdcfc0b5e880833df (context by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
§ 3. De tweede aangifte in de bedrijfsvoorheffing heeft uitsluitend betrekking op de bezoldigingen van werknemers waarvoor een deel of het geheel van de verschuldigde bedrijfsvoorheffing niet in de Schatkist moet worden gestort en moet, afhankelijk van de schuldenaars, de volgende specifieke vermeldingen bevatten:
a) in het vak "aard der inkomsten": de code die is opgenomen in bijlage IIIbis;
b) in het vak "belastbare inkomsten":
1° voor de in § 1, derde lid, 1°, bedoelde schuldenaars: de berekeningsgrondslag die heeft gediend voor de berekening van de overwerktoeslag van de werkelijk gepresteerde overuren in die periode;
2° voor de in § 1, derde lid, 2°, bedoelde schuldenaars: de door de werkgever voor die periode betaalde of toegekende belastbare bezoldigingen aan hun werknemers die zij als communautaire zeelieden tewerkstellen aan boord van in een lidstaat van de Europese Economische Ruimte geregistreerde schepen waarvoor een zeebrief wordt voorgelegd;
3° voor de in § 1, derde lid, 3° tot 6° en 10°, bedoelde schuldenaars: de door de werkgever voor die periode betaalde of toegekende belastbare bezoldigingen;
4° voor de schuldenaars bedoeld in § 1, derde lid, 7°:
- het totaal van de bruto bezoldigingen vóór inhouding van de persoonlijke bijdragen voor de sociale zekerheid wanneer die bezoldigingen of een deel ervan aan de sociale zekerheid zijn onderworpen;
- het totaal van de bruto belastbare bezoldigingen zoals die in aanmerking worden genomen voor de berekening van de bedrijfsvoorheffing wanneer die bezoldigingen niet aan de sociale zekerheid zijn onderworpen;
4°/1 voor de in § 1, derde lid, 8° tot 9°, bedoelde schuldenaars: de door de werkgever voor die periode betaalde of toegekende belastbare bezoldigingen die voldoen aan de voorwaarden van artikel 2758, § 4, van hetzelfde Wetboek;
4° /2 voor de in paragraaf 1, derde lid, 9° /1, bedoelde schuldenaars: de door de werkgever voor die periode betaalde of toegekende belastbare bezoldigingen die voldoen aan de voorwaarden van artikel 2759/1, § 2, van hetzelfde Wetboek;
5° voor de in § 1, derde lid, 11°, bedoelde schuldenaars: het bedrag van de door de werkgever in die periode betaalde of toegekende compenserende toeslagen als bedoeld in artikel 33bis, § 4, van de wet van 24 december 1999 ter bevordering van de werkgelegenheid;
6° voor de in § 1, derde lid, 12°, bedoelde schuldenaars: de door de werkgever voor die periode betaalde of toegekende belastbare bezoldigingen die voldoen aan de voorwaarden van artikel 27512, § 4, van hetzelfde Wetboek;
7° voor de in § 1, derde lid, 13°, bedoelde schuldenaars: het aantal uren gepresteerd als gelegenheidsarbeider in de fruit- of groenteteelt waarvoor in de betrokken aangifteperiode voor het eerst bezoldigingen worden betaald of toegekend;
c) in het vak "verschuldigde bedrijfsvoorheffing":
1° voor de in § 1, derde lid, 1°, bedoelde schuldenaars: een negatief bedrag gelijk aan:
- 32,19 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag wanneer een wettelijke overwerktoeslag van 20 % is toegepast;
- 41,25 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag wanneer een wettelijke overwerktoeslag van 50 of 100 % is toegepast;
2° voor de in § 1, derde lid, 2°, bedoelde schuldenaars: een negatief bedrag gelijk aan de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen betaald of toegekend aan hun werknemers die zijn tewerkgesteld aan boord van in een lidstaat van de Europese Unie geregistreerde schepen waarvoor een zeebrief wordt voorgelegd;
3° voor de in § 1, derde lid, 3°, a tot e, bedoelde schuldenaars: een negatief bedrag gelijk aan 80 % van de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen;
```

### itc-royal-decree-art-95-2-income-2026 p-e39b278de038908f1da27f48 (cited by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
4° voor de in § 1, derde lid, 3°, f, bedoelde schuldenaars: een negatief bedrag gelijk aan 40 % van de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen, evenwel beperkt tot 25 % van het totale bedrag van de vrijstelling van storting van de bedrijfsvoorheffing voor de ondernemingen die bezoldigingen uitbetalen of toekennen aan onderzoekers die zijn tewerkgesteld in onderzoeks- of ontwikkelingsprojecten of -programma's en die een in artikel 2753, § 2, 1° of 2°, van hetzelfde Wetboek bedoeld diploma hebben;
5° voor de in § 1, derde lid, 3°, g, bedoelde schuldenaars: een negatief bedrag gelijk aan 40 % van de ingehouden bedrijfsvoorheffingop de belastbare bezoldigingen, evenwel beperkt tot 50 % van het totale bedrag van de vrijstelling van storting van de bedrijfsvoorheffing voor de vennootschappen die op grond van artikel 1:24, §§ 1 tot 6, van het Wetboek van vennootschappen en verenigingen als kleine vennootschappen worden aangemerkt voor het aanslagjaar dat verbonden is aan het belastbaar tijdperk waarin de bezoldigingen zijn betaald;
6° voor de in § 1, derde lid, 4°, bedoelde schuldenaars: een negatief bedrag gelijk aan de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen, volgens het volgende onderscheid:
- wanneer het bedrag van de ingehouden bedrijfsvoorheffing lager is dan het bedrag van de fictieve bedrijfsvoorheffing als bedoeld in artikel 2754, § 1, derde lid, van hetzelfde Wetboek, dan moet uitsluitend het positieve verschil worden vermeld tussen de fictieve bedrijfsvoorheffing en de ingehouden bedrijfsvoorheffing;
- wanneer het bedrag van de ingehouden bedrijfsvoorheffing meer bedraagt dan het bedrag van de fictieve bedrijfsvoorheffing als bedoeld in artikel 2754, § 1, vijfde lid, van hetzelfde Wetboek, moet uitsluitend het negatieve verschil worden vermeld tussen de fictieve bedrijfsvoorheffing en de ingehouden bedrijfsvoorheffing;
7° voor de in § 1, derde lid, 5°, a), bedoelde schuldenaars: een negatief bedrag gelijk aan het laagste van de volgende twee bedragen dat in voorkomend geval vervolgens wordt verminderd overeenkomstig artikel 2755, § 1/1, vierde lid, van hetzelfde Wetboek:
- 22,8 % van de van de overeenkomstig artikel 31, tweede lid, 1° en 2°, van hetzelfde Wetboek, vastgestelde belastbare bezoldigingen van de in artikel 2755, § 1, van hetzelfde Wetboek, bedoelde werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;
- de bedrijfsvoorheffing die werd ingehouden op de in het vorige streepje bedoelde bezoldigingen, in de mate dat deze zonder de toepassing van de in artikel 2755, § 1, van hetzelfde Wetboek bedoelde vrijstelling, daadwerkelijk aan de Schatkist zou zijn doorgestort;
7°/1 voor de in § 1, derde lid, 5°, b), bedoelde schuldenaars: een negatief bedrag gelijk aan het laagste van de volgende twee bedragen:
- 22,8 % van de overeenkomstig artikel 31, tweede lid, 1° en 2°, van hetzelfde Wetboek, vastgestelde belastbare bezoldigingen van de in artikel 2755, § 2, van hetzelfde Wetboek bedoelde werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;
- de bedrijfsvoorheffing die werd ingehouden op de in het vorige streepje bedoelde bezoldigingen, in de mate dat deze zonder de toepassing van de in artikel 2755, § 2, van hetzelfde Wetboek bedoelde vrijstelling, daadwerkelijk aan de Schatkist zou zijn doorgestort;
7° /2 voor de in § 1, derde lid, 5°, c), bedoelde schuldenaars: een negatief bedrag gelijk aan het laagste van de volgende twee bedragen dat in voorkomend geval vervolgens wordt verminderd overeenkomstig artikel 2755, § 1/1, vierde lid, van hetzelfde Wetboek:
- 25 % van de overeenkomstig artikel 31, tweede lid, 1° en 2°, van hetzelfde Wetboek vastgestelde belastbare bezoldigingen van de in artikel 2755, § 3, van hetzelfde Wetboek, bedoelde werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;
- de bedrijfsvoorheffing die werd ingehouden op de in het vorige streepje bedoelde bezoldigingen, in de mate dat deze zonder de toepassing van de in artikel 2755, § 3, van hetzelfde Wetboek bedoelde vrijstelling, daadwerkelijk aan de Schatkist zou zijn doorgestort;
7°/3 voor de in § 1, derde lid, 5°, d), bedoelde schuldenaars: een negatief bedrag gelijk aan het laagste van de volgende twee bedragen:
- 22,8 % van de overeenkomstig artikel 31, tweede lid, 1° en 2°, van hetzelfde Wetboek, vastgestelde belastbare bezoldigingen van de in artikel 2755, § 4, van hetzelfde Wetboek bedoelde werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;
- de bedrijfsvoorheffing die werd ingehouden op de in het vorige streepje bedoelde bezoldigingen, in de mate dat deze zonder de toepassing van de in artikel 2755, § 4, van hetzelfde Wetboek bedoelde vrijstelling, daadwerkelijk aan de Schatkist zou zijn doorgestort;
7°/4 voor de in § 1, derde lid, 5°, e), bedoelde schuldenaars: een negatief bedrag gelijk aan het laagste van de volgende twee bedragen:
- 18 %, van de overeenkomstig artikel 31, tweede lid, 1° en 2°, van hetzelfde Wetboek, vastgestelde belastbare bezoldigingen van de in artikel 2755, § 5, van hetzelfde Wetboek bedoelde werknemers met uitsluiting van de premies, het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen;
- de bedrijfsvoorheffing die werd ingehouden op de in het vorige streepje bedoelde bezoldigingen, in de mate dat deze zonder de toepassing van de in artikel 2755, § 5, van hetzelfde Wetboek, bedoelde vrijstelling, daadwerkelijk aan de Schatkist zou zijn doorgestort;
```

### itc-royal-decree-art-95-2-income-2026 p-b76d7228b827c0f68b12b85e (context by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
8° voor de in § 1, derde lid, 6°, bedoelde schuldenaars: een negatief bedrag gelijk aan 75 % van de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen;
9° voor de in § 1, derde lid, 7°, bedoelde schuldenaars: een negatief bedrag gelijk aan 0,12 % of, voor de in artikel 2757, tweede lid, b en c, van het voormelde Wetboek bedoelde werkgevers, een negatief bedrag gelijk aan 1 %, of, voor de in artikel 2757, derde lid, b, 2°, van hetzelfde Wetboek bedoelde werkgevers, een negatief bedrag gelijk aan 1,12 % van:
- het totaal van de bruto bezoldigingen vóór inhouding van de persoonlijke bijdragen voor de sociale zekerheid wanneer die bezoldigingen of een deel ervan aan de sociale zekerheid zijn onderworpen;
- het totaal van de bruto belastbare bezoldigingen zoals die in aanmerking worden genomen voor de berekening van de bedrijfsvoorheffing wanneer die bezoldigingen niet aan de sociale zekerheid zijn onderworpen;
10° voor de in § 1, derde lid, 8° en 9° bedoelde schuldenaars: een negatief bedrag gelijk aan 25 % van de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen;
10° /1 voor de in paragraaf 1, derde lid, 9° /1 bedoelde schuldenaars: een negatief bedrag gelijk aan 30 pct. van de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen, in de mate dat het totale bedrag aan vrijstelling van doorstorting van bedrijfsvoorheffing, die krachtens artikel 2759/1, § 3, van hetzelfde Wetboek per werkgever en per natuurramp wordt toegestaan, niet overschreden wordt;
11° voor de in § 1, derde lid, 10°, bedoelde schuldenaars: een negatief bedrag gelijk aan 10 % of, voor de in artikel 27510, vierde lid, van hetzelfde Wetboek beoogde werkgevers, gelijk aan 20 % van de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen;
12° voor de in § 1, derde lid, 11°, bedoelde schuldenaars: een negatief bedrag gelijk aan de in die periode betaalde of toegekende compenserende toeslagen als bedoeld in artikel 33bis, § 4, van de wet van 24 december 1999 ter bevordering van de werkgelegenheid die effectief in mindering worden gebracht van de voor die periode verschuldigde bedrijfsvoorheffing, desgevallend vermeerderd met de compenserende toeslagen als bedoeld in artikel 33bis, § 4, van de wet van 24 december 1999 ter bevordering van de werkgelegenheid die werden betaald of toegekend in een vorige periode die tot hetzelfde kalenderjaar behoort en nog niet in mindering konden worden gebracht van de voor een vorige periode verschuldigde bedrijfsvoorheffing;
13° voor de in § 1, derde lid, 12°, bedoelde schuldenaars: een negatief bedrag gelijk aan 11,75 % van het totaal van de in artikel 27512, § 4, van hetzelfde Wetboek, bedoelde bezoldigingen van alle in artikel 27512, § 2, van hetzelfde Wetboek, bedoelde werknemers.
14° voor de in § 1, derde lid, 13°, bedoelde schuldenaars: een negatief bedrag gelijk aan het aantal in het vak "belastbare inkomsten" vermelde uren vermenigvuldigd met het overeenkomstig artikel 27513, § 5, van het Wetboek van de inkomstenbelastingen 1992 geïndexeerde bedrag van 1,30 euro per uur, desgevallend beperkt tot de beschikbare bedrijfsvoorheffing.
```

### itc-royal-decree-art-95-2-historical p-157ff5b71537d1cbf0310091 (context by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
§ 3. De tweede aangifte in de bedrijfsvoorheffing heeft uitsluitend betrekking op de bezoldigingen van werknemers waarvoor een deel of het geheel van de verschuldigde bedrijfsvoorheffing niet in de Schatkist moet worden gestort en moet, afhankelijk van de schuldenaars, de volgende specifieke vermeldingen bevatten:
a) in het vak "aard der inkomsten": de code die is opgenomen in bijlage IIIbis;
b) in het vak "belastbare inkomsten":
1° voor de in § 1, derde lid, 1°, bedoelde schuldenaars: de berekeningsgrondslag die heeft gediend voor de berekening van de overwerktoeslag van de werkelijk gepresteerde overuren in die periode;
2° voor de in § 1, derde lid, 2°, bedoelde schuldenaars: de door de werkgever voor die periode betaalde of toegekende belastbare bezoldigingen aan hun werknemers die zij als communautaire zeelieden tewerkstellen aan boord van in een lidstaat van de Europese Economische Ruimte geregistreerde schepen waarvoor een zeebrief wordt voorgelegd;
3° voor de in § 1, derde lid, 3° tot 6° en 10°, bedoelde schuldenaars: de door de werkgever voor die periode betaalde of toegekende belastbare bezoldigingen;
4° voor de schuldenaars bedoeld in § 1, derde lid, 7°:
- het totaal van de bruto bezoldigingen vóór inhouding van de persoonlijke bijdragen voor de sociale zekerheid wanneer die bezoldigingen of een deel ervan aan de sociale zekerheid zijn onderworpen;
- het totaal van de bruto belastbare bezoldigingen zoals die in aanmerking worden genomen voor de berekening van de bedrijfsvoorheffing wanneer die bezoldigingen niet aan de sociale zekerheid zijn onderworpen;
4°/1 voor de in § 1, derde lid, 8° tot 9°, bedoelde schuldenaars: de door de werkgever voor die periode betaalde of toegekende belastbare bezoldigingen die voldoen aan de voorwaarden van artikel 2758, § 4, van hetzelfde Wetboek;
5° voor de in § 1, derde lid, 11°, bedoelde schuldenaars: het bedrag van de door de werkgever in die periode betaalde of toegekende compenserende toeslagen als bedoeld in artikel 33bis, § 4, van de wet van 24 december 1999 ter bevordering van de werkgelegenheid;
c) in het vak "verschuldigde bedrijfsvoorheffing":
1° voor de in § 1, derde lid, 1°, bedoelde schuldenaars: een negatief bedrag gelijk aan:
- 32,19 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag wanneer een wettelijke overwerktoeslag van 20 % is toegepast;
- 41,25 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag wanneer een wettelijke overwerktoeslag van 50 of 100 % is toegepast;
2° voor de in § 1, derde lid, 2°, bedoelde schuldenaars: een negatief bedrag gelijk aan de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen betaald of toegekend aan hun werknemers die zijn tewerkgesteld aan boord van in een lidstaat van de Europese Unie geregistreerde schepen waarvoor een zeebrief wordt voorgelegd;
3° voor de in § 1, derde lid, 3°, a tot e, bedoelde schuldenaars: een negatief bedrag gelijk aan 80 % van de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen;
4° voor de in § 1, derde lid, 3°, f, bedoelde schuldenaars: een negatief bedrag gelijk aan 40 % van de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen, evenwel beperkt tot 25 % van het totale bedrag van de vrijstelling van storting van de bedrijfsvoorheffing voor de ondernemingen die bezoldigingen uitbetalen of toekennen aan onderzoekers die zijn tewerkgesteld in onderzoeks- of ontwikkelingsprojecten of -programma's en die een in artikel 2753, § 2, 1° of 2°, van hetzelfde Wetboek bedoeld diploma hebben;
5° voor de in § 1, derde lid, 3°, g, bedoelde schuldenaars: een negatief bedrag gelijk aan 40 % van de ingehouden bedrijfsvoorheffingop de belastbare bezoldigingen, evenwel beperkt tot 50 % van het totale bedrag van de vrijstelling van storting van de bedrijfsvoorheffing voor de vennootschappen die op grond van artikel 1:24, §§ 1 tot 6, van het Wetboek van vennootschappen en verenigingen als kleine vennootschappen worden aangemerkt voor het aanslagjaar dat verbonden is aan het belastbaar tijdperk waarin de bezoldigingen zijn betaald;
6° voor de in § 1, derde lid, 4°, bedoelde schuldenaars: een negatief bedrag gelijk aan de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen, volgens het volgende onderscheid:
```

### itc-royal-decree-art-95-2-historical p-b832327fcc19f06f342dfb7a (cited by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
- wanneer het bedrag van de ingehouden bedrijfsvoorheffing lager is dan het bedrag van de fictieve bedrijfsvoorheffing als bedoeld in artikel 2754, § 1, derde lid, van hetzelfde Wetboek, dan moet uitsluitend het positieve verschil worden vermeld tussen de fictieve bedrijfsvoorheffing en de ingehouden bedrijfsvoorheffing;
- wanneer het bedrag van de ingehouden bedrijfsvoorheffing meer bedraagt dan het bedrag van de fictieve bedrijfsvoorheffing als bedoeld in artikel 2754, § 1, vijfde lid, van hetzelfde Wetboek, moet uitsluitend het negatieve verschil worden vermeld tussen de fictieve bedrijfsvoorheffing en de ingehouden bedrijfsvoorheffing;
7° voor de in § 1, derde lid, 5°, bedoelde schuldenaars: een negatief bedrag gelijk aan 22,8 % of, voor de in artikel 2755, § 3, van hetzelfde Wetboek bedoelde ondernemingen, aan 25 % of, voor de in artikel 2755, § 5, van hetzelfde Wetboek bedoelde ondernemingen, aan 18 % van de overeenkomstig artikel 31, tweede lid, 1° en 2°, van hetzelfde Wetboek, vastgestelde belastbare bezoldigingen, ploegenpremies of systeemvaartpremies inbegrepen, maar met uitsluiting van het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
8° voor de in § 1, derde lid, 6°, bedoelde schuldenaars: een negatief bedrag gelijk aan 80 % van de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen;
9° voor de in § 1, derde lid, 7°, bedoelde schuldenaars: een negatief bedrag gelijk aan 0,12 % of, voor de in artikel 2757, tweede lid, b en c, van het voormelde Wetboek bedoelde werkgevers, een negatief bedrag gelijk aan 1 %, of, voor de in artikel 2757, derde lid, b, 2°, van hetzelfde Wetboek bedoelde werkgevers, een negatief bedrag gelijk aan 1,12 % van:
- het totaal van de bruto bezoldigingen vóór inhouding van de persoonlijke bijdragen voor de sociale zekerheid wanneer die bezoldigingen of een deel ervan aan de sociale zekerheid zijn onderworpen;
- het totaal van de bruto belastbare bezoldigingen zoals die in aanmerking worden genomen voor de berekening van de bedrijfsvoorheffing wanneer die bezoldigingen niet aan de sociale zekerheid zijn onderworpen;
10° voor de in § 1, derde lid, 8° en 9° bedoelde schuldenaars: een negatief bedrag gelijk aan 25 % van de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen;
11° voor de in § 1, derde lid, 10°, bedoelde schuldenaars: een negatief bedrag gelijk aan 10 % of, voor de in artikel 27510, vierde lid, van hetzelfde Wetboek beoogde werkgevers, gelijk aan 20 % van de ingehouden bedrijfsvoorheffing op de belastbare bezoldigingen;
12° voor de in § 1, derde lid, 11°, bedoelde schuldenaars: een negatief bedrag gelijk aan de in die periode betaalde of toegekende compenserende toeslagen als bedoeld in artikel 33bis, § 4, van de wet van 24 december 1999 ter bevordering van de werkgelegenheid die effectief in mindering worden gebracht van de voor die periode verschuldigde bedrijfsvoorheffing, desgevallend vermeerderd met de compenserende toeslagen als bedoeld in artikel 33bis, § 4, van de wet van 24 december 1999 ter bevordering van de werkgelegenheid die werden betaald of toegekend in een vorige periode die tot hetzelfde kalenderjaar behoort en nog niet in mindering konden worden gebracht van de voor een vorige periode verschuldigde bedrijfsvoorheffing;
```

### itc-royal-decree-art-95-2-historical p-0fbe1d2f2e62ce3b7003b6db (context by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
§ 3bis. De derde aangifte in de bedrijfsvoorheffing van de in § 1, tweede lid, beoogde werkgevers heeft uitsluitend betrekking op het bedrag van de vrijstelling van doorstorting van bedrijfsvoorheffing dat onmiddellijk wordt besteed aan de financiering van de Sociale Maribelfondsen, en moet de volgende specifieke vermeldingen bevatten:
a) in het vak "aard van de inkomsten": code 47;
b) in het vak "belastbare inkomsten": het deel van de in § 3, c, 9°, bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing dat uitsluitend betrekking heeft op de werknemers die ressorteren onder het toepassingsgebied van de paritaire comités en subcomités opgesomd in artikel 1, 1°, a) tot en met p), van het koninklijk besluit van 18 juli 2002 houdende maatregelen met het oog op de bevordering van de tewerkstelling in de non-profit sector;
c) in het vak "verschuldigde bedrijfsvoorheffing": een positief bedrag dat gelijk is aan drie vierden van de in b vermelde vrijstelling van doorstorting van de bedrijfsvoorheffing.
```

### itc-royal-decree-art-95-2-historical p-0fdb971d27b7e1b064703ba3 (context by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
§ 5. De in uitvoering van artikel 2753, § 1, tweede lid, van het Wetboek van de inkomstenbelastingen 1992 erkende instellingen zijn opgenomen in bijlage IIIquater bij dit besluit.
```

### itc-royal-decree-art-95-2-historical p-8026ba4a707abb367d291712 (cited by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
Art. 952, § 3, c, 7°, is van toepassing vanaf 01.01.2020 op de bezoldigingen die vanaf diezelfde datum worden betaald of toegekend (art. 12, e, en 19, 10de lid, KB 20.12.2020 - B.S. 29.12.2020 - Numac: 2020044549)
```

### itc-royal-decree-art-95-2-historical p-27c9452db953d196f636b77a (context by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
§ 1. De in het derde lid vermelde schuldenaars van bedrijfsvoorheffing moeten voor de periode waarin zij bezoldigingen hebben toegekend waarvoor zij een deel of het geheel van de verschuldigde bedrijfsvoorheffing niet in de Schatkist moeten storten, twee afzonderlijke aangiften in de bedrijfsvoorheffing overleggen volgens het in §§ 2 en 3 vermelde onderscheid.
De in artikel 2757 van het Wetboek van de inkomstenbelastingen 1992 beoogde werkgevers van werknemers die ressorteren onder het toepassingsgebied van de paritaire comités en subcomités opgesomd in artikel 1, 1°, a) tot en met p), van het koninklijk besluit van 18 juli 2002 houdende maatregelen met het oog op de bevordering van de tewerkstelling in de non-profit sector, die een deel van de vrijstelling van doorstorting van bedrijfsvoorheffing onmiddellijk moeten besteden aan de financiering van de Sociale Maribelfondsen, zijn er evenwel toe gehouden drie afzonderlijke aangiften in de bedrijfsvoorheffing over te leggen volgens het in de §§ 2, 3 en 3bis vermelde onderscheid.
De in het eerste lid bedoelde schuldenaars zijn:
1° de werkgevers omschreven in artikel 2751, tweede lid, van hetzelfde Wetboek die bezoldigingen betalen of toekennen die betrekking hebben op door een werknemer gepresteerd overwerk;
2° de werkgevers beoogd in artikel 2752 van hetzelfde Wetboek die behoren tot de koopvaardij-, de bagger- en de sleepvaartsector;
3° a) de universiteiten en hogescholen beoogd in artikel 2753, § 1, eerste lid, van hetzelfde Wetboek, die bezoldigingen uitbetalen of toekennen aan assistentonderzoekers en het Federaal Fonds voor Wetenschappelijk Onderzoek - het Fonds fédéral de la Recherche scientifique - FFWO/FFRS, het Fonds voor Wetenschappelijk Onderzoek-Vlaanderen - FWO en het Fonds de la Recherche scientifique - FNRS - FRS-FNRS die bezoldigingen uitbetalen of toekennen aan postdoctorale onderzoekers;
b) de wetenschappelijke instellingen beoogd in artikel 2753, § 1, tweede lid, van hetzelfde Wetboek, die daartoe worden erkend bij een besluit vastgesteld na overleg in de Ministerraad en die bezoldigingen uitbetalen of toekennen ofwel aan assistent-onderzoekers ofwel aan postdoctorale onderzoekers;
c) de ondernemingen beoogd in artikel 2753, § 1, derde lid, 1°, van hetzelfde Wetboek, die bezoldigingen uitbetalen of toekennen aan onderzoekers die aan onderzoeksprojecten werken ter uitvoering van samenwerkingsovereenkomsten afgesloten met in a) en b) bedoelde universiteiten of hogescholen, gevestigd in de Europese Economische Ruimte, of erkende wetenschappelijke instellingen;
d) de vennootschappen beoogd in artikel 2753, § 1, derde lid, 2°, van hetzelfde Wetboek, die onder de definitie van "Young Innovative Company" vallen en die bezoldigingen uitbetalen of toekennen aan wetenschappelijk personeel dat als werknemer door deze vennootschap wordt tewerkgesteld;
e) de ondernemingen beoogd in artikel 2753, § 1, derde lid, 3°, van hetzelfde Wetboek, die bezoldigingen uitbetalen of toekennen aan onderzoekers die zijn tewerkgesteld in onderzoeks- en ontwikkelingsprogramma's en die een in artikel 2753, § 2, 1° of 2°, vermeld diploma hebben.
f) de ondernemingen beoogd in artikel 2753, § 1, zesde lid, van hetzelfde Wetboek, die bezoldigingen uitbetalen of toekennen aan onderzoekers die zijn tewerkgesteld in onderzoeks- en ontwikkelingsprogramma's en die een in artikel 2753, § 2, 3° of 4°, vermeld diploma hebben.
g ) de ondernemingen beoogd in artikel 2753, § 1, zesde lid, van hetzelfde Wetboek, die bezoldigingen uitbetalen of toekennen aan onderzoekers die zijn tewerkgesteld in onderzoeks- en ontwikkelingsprogramma's en die een in artikel 2753, § 2, 3° of 4°, vermeld diploma hebben, en die op grond van artikel 1:24, §§ 1 tot 6, van het Wetboek van vennootschappen en verenigingen als kleine vennootschappen worden aangemerkt voor het aanslagjaar dat verbonden is aan het belastbaar tijdperk waarin de bezoldigingen zijn betaald.
4° de werkgevers beoogd in artikel 2754 van hetzelfde Wetboek, die behoren tot de sector van de zeevisserij;
5° de ondernemingen beoogd in artikel 2755 van hetzelfde Wetboek, waarin ploegenarbeid of nachtarbeid wordt verricht, die een ploegenpremie of een systeemvaartpremie betalen of toekennen.
6° de schuldenaars beoogd in artikel 2756 van hetzelfde Wetboek, die bezoldigingen betalen of toekennen aan sportbeoefenaars;
7° de werkgevers omschreven in artikel 2757, tweede lid, van hetzelfde Wetboek die bezoldigingen betalen of toekennen;
8° de in artikel 2758, § 1, eerste lid, van hetzelfde Wetboek beoogde werkgevers, de hiermee in toepassing van artikel 2758, § 1, negende lid, van hetzelfde Wetboek gelijkgestelde vennootschappen en de in artikel 2758, § 1, achtste lid, van hetzelfde Wetboek beoogde ondernemingen die erkend zijn voor uitzendarbeid, die bezoldigingen bedoeld in artikel 2758, § 4, van hetzelfde Wetboek betalen of toekennen;
9° de in artikel 2759, § 1, eerste lid, van hetzelfde Wetboek beoogde werkgevers, de hiermee in toepassing van artikel 2759, § 1, tiende lid, van hetzelfde Wetboek gelijkgestelde vennootschappen en de in artikel 2759, § 1, negende lid, van hetzelfde Wetboek beoogde ondernemingen die erkend zijn voor uitzendarbeid, die bezoldigingen bedoeld in artikel 2758, § 4, van hetzelfde Wetboek betalen of toekennen;
10° de werkgevers beoogd in artikel 27510, tweede lid, van hetzelfde Wetboek, die bezoldigingen betalen of toekennen;
11° de werkgevers beoogd in artikel 27511 van hetzelfde Wetboek, die compenserende toeslagen als bedoeld in artikel 33bis, § 4, van de wet van 24 december 1999 ter bevordering van de werkgelegenheid betalen of toekennen.
```

### economic-growth-social-cohesion-act-2018-03-26 p-25fe60fca0642f935065d107 (context by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
Art. 73. Artikel 72 treedt in werking op de eerste dag van de maand die volgt op het verstrijken van een termijn van tien dagen die ingaat de dag na de bekendmaking ervan in het Belgisch Staatsblad en is van toepassing op de vergoedingen die worden betaald of toegekend vanaf 1 januari 2018, met uitzondering van de vergoedingen tot volledig of gedeeltelijk herstel van een tijdelijke derving van winst of baten die reeds vóór 1 januari 2018 werden vastgesteld of vermoed en van de vergoedingen tot volledig of gedeeltelijk herstel van een tijdelijke derving van winst of baten die vanaf 1 januari 2018 werden vastgesteld of vermoed en verbonden zijn aan een belastbaar tijdperk dat vóór de datum van inwerkingtreding van het artikel wordt afgesloten.
HOOFDSTUK 7. - Vrijstelling van doorstorting van bedrijfsvoorheffing
```

### economic-growth-social-cohesion-act-2018-03-26 p-2a1735492197e926af86c112 (cited by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
Art. 74. In artikel 2755 van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 23 december 2005 en laatstelijk gewijzigd bij de wet van 26 december 2015 worden de volgende wijzigingen aangebracht :
1° in paragraaf 1, eerste lid, worden de woorden "van de belastbare bezoldigingen" vervangen door de woorden "van het totaal van de belastbare bezoldigingen van al de werknemers op wie deze paragraaf van toepassing is samen";
2° in paragraaf 1, derde lid, worden de woorden "in hoofde van wie de vrijstelling wordt gevraagd" vervangen door de woorden "voor wie de vrijstelling voorzien in dit artikel wordt gevraagd";
3° in paragraaf 1, vierde lid, worden de woorden "voor zover het bezoldigingen betreft" ingevoegd tussen de woorden "wordt enkel toegekend" en de woorden "voor werknemers die";
4° het artikel wordt aangevuld met een paragraaf 5 luidende :
" § 5. In afwijking van de vorige paragrafen worden voor de toepassing van dit artikel eveneens verstaan onder ondernemingen waar ploegenarbeid wordt verricht :
- de ondernemingen waar het werk wordt verricht in één of meerdere ploegen van minstens twee personen, die hetzelfde of complementair werk doen zowel qua inhoud als qua omvang;
- en in zover het gaat om werken bedoeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde.
Voor de ondernemingen bedoeld in het eerste lid, wordt een bruto-uurloon van minstens 13,75 euro gelijkgesteld met een ploegenpremie als bedoeld in § 1, eerste lid.
Voor de ondernemingen bedoeld in het eerste lid wordt de vrijstelling bedoeld in paragraaf 1 bepaald op 3 pct. van het totaal van de belastbare bezoldigingen van al de betrokken werknemers samen.
In afwijking van paragraaf 1 geldt de vrijstelling van bedrijfsvoorheffing enkel voor de belastbare bezoldigingen van de werknemers die in ploegverband werken in onroerende staat verrichten op locatie.
De in het vorige lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van de premies, het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van ondernemingen bedoeld in het eerste lid, zijn voor wat betreft de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van deze uitzendkrachten, gelijkgesteld met die ondernemingen.
Het bedrag bedoeld in het tweede lid wordt jaarlijks geïndexeerd overeenkomstig artikel 178, § 4.
Vanaf 1 januari 2019 bedraagt het percentage bedoeld in het derde lid 6 pct. en vanaf 1 januari 2020 bedraagt het percentage 18 pct.".
```

### economic-growth-social-cohesion-act-2018-03-26 p-3e5318dd317914cb8317a67e (cited by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
Art. 75. Dit hoofdstuk is van toepassing op de bezoldigingen die vanaf 1 januari 2018 worden betaald of toegekend.
HOOFDSTUK 8. - Financiële bepalingen
Afdeling 1. - Wijziging van het koninklijk besluit van 14 november 2008 tot uitvoering van de crisismaatregelen voorzien in de wet van 22 februari 1998 tot vaststelling van het organiek statuut van de Nationale Bank van België, voor wat betreft de oprichting van het Garantiefonds voor financiële diensten
```

### income-tax-code-art-275-5-income-2026 p-4500cac5b5f4a47e21e163d6 (context by lk-af28442c-efe7-45ce-b7b3-15ea6f595905, lk-f8e1751c-6f67-4cce-9523-082ce148c825)

```text
§ 4. In afwijking van de paragrafen worden 1 tot 3 voor de toepassing van dit artikel eveneens verstaan onder ondernemingen waar ploegenarbeid wordt verricht:
- de ondernemingen die onder het paritair comité voor de binnenscheepvaart ressorteren, met uitzondering van hun sleepdienstactiviteit;
- en in zover het gaat om werken onder het regime van systeemvaart, waar werknemers, die evenveel rustdagen als arbeidsdagen hebben, worden tewerkgesteld overeenkomstig de collectieve arbeidsovereenkomst van 3 oktober 2012 met betrekking tot het invoeren van een regime van systeemvaart en waarbij de periode aan boord niet meer bedraagt dan 30 opeenvolgende dagen.
De in paragraaf 1 bedoelde vrijstelling wordt aan ondernemingen bedoeld in het eerste lid enkel toegekend voor de werknemers aan wie een premie van 18,5 % van het basisloon wordt toegekend, zoals bepaald door de in het eerste lid vermelde collectieve arbeidsovereenkomst, en die overeenkomstig voormelde collectieve arbeidsovereenkomst over de betrokken maand waarvoor het voordeel wordt gevraagd, minstens een derde van hun werktijd in het regime van de systeemvaart tewerkgesteld zijn.
Voor de in het eerste lid bedoelde ondernemingen wordt de in paragraaf 1 bedoelde vrijstelling berekend op het totaal van de belastbare bezoldigingen van al de betrokken werknemers samen, met uitzondering van de belastbare bezoldigingen van de werknemers die niet voldoen aan de in het eerste en tweede lid bedoelde voorwaarden.
De in deze paragraaf bedoelde vrijstelling kan niet worden toegekend aan een in het eerste lid bedoelde onderneming, indien het totaal van de krachtens deze paragraaf toegekende vrijstelling en andere door de federale overheid of door een gewest toegekende steun die onder het toepassingsgebied valt van Verordening (EU) nr. 1407/2013 van de Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het Verdrag betreffende de werking van de Europese Unie op de-minimissteun, en die in de loop van het huidige en de laatste twee afgesloten belastbare tijdperken werd toegekend aan deze onderneming of aan een vennootschap die deel uitmaakt van dezelfde groep van vennootschappen als deze onderneming, meer bedraagt dan 200.000 euro.
De in het derde lid bedoelde belastbare bezoldigingen, premie inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van ondernemingen die voldoen aan de in het eerste lid bedoelde voorwaarden, worden voor wat betreft de vrijstelling van doorstorting van bedrijfsvoorheffing op de in het derde lid bedoelde belastbare bezoldigingen van deze uitzendkrachten gelijkgesteld met de in het eerste lid bedoelde ondernemingen waarvoor zij uitzendkrachten ter beschikking stellen op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen. De in dit lid bedoelde gelijkstelling van de ondernemingen die erkend zijn voor uitzendarbeid wordt voor de belastbare bezoldigingen van uitzendkrachten die vanaf 1 oktober 2022 worden betaald of toegekend bovendien enkel toegestaan op voorwaarde dat zij op de door de Koning bepaalde wijze het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld om de in deze paragraaf bedoelde vrijstelling toe te passen.
De in deze paragraaf bedoelde vrijstelling kan slechts worden toegekend indien samen met de aangifte een verklaring wordt overgemaakt, waarvan het model door de Koning wordt vastgelegd, en waarin het geheel is opgenomen van de krachtens deze paragraaf toegekende vrijstelling en andere door de federale overheid of door een gewest toegekende steun die onder het toepassingsgebied valt van de in het vierde lid bedoelde Verordening, en die in de loop van het huidige en de laatste twee afgesloten belastbare tijdperken werd toegekend aan deze onderneming of aan een vennootschap die deel uitmaakt van dezelfde groep van vennootschappen als deze onderneming.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een andere in dit artikel bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
```

### income-tax-code-art-275-5-income-2026 p-8e67ee0e9ea68f8ac2f18d59 (cited by lk-af28442c-efe7-45ce-b7b3-15ea6f595905, lk-f8e1751c-6f67-4cce-9523-082ce148c825)

```text
§ 5. Voor de toepassing van dit artikel worden de volgende ondernemingen, indien die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op de in vierde en vijfde lid bedoelde belastbare bezoldigingen en op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden, eveneens aangemerkt als ondernemingen waar ploegenarbeid wordt verricht:
- de ondernemingen waar het werk wordt verricht in één of meerdere ploegen van minstens twee personen, zonder rekening te houden met studenten zoals bedoeld in titel VII van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en leerlingen in een alternerende opleiding als bedoeld in artikel 1bis van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, die hetzelfde of complementair werk doen zowel qua inhoud als qua omvang;
- en in zover het gaat om werken bedoeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde die, indien ze onder het toepassingsgebied van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders vallen, overeenkomstig dat artikel bij de Rijksdienst van Sociale Zekerheid werden aangemeld;
- en in zover deze ondernemingen aan de betrokken werknemers in de voormelde ploeg een bruto-uurloon toekennen of betalen, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 17,64 euro (geïndexeerd bedrag).
Indien deze ondernemingen het in het vorige lid beoogde bruto uurloon, voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van minstens 17,64 euro (geïndexeerd bedrag), betalen of toekennen, worden zij geacht een ploegenpremie als bedoeld in § 1, eerste lid te hebben betaald of toegekend.
Voor de ondernemingen bedoeld in het eerste lid wordt de vrijstelling bedoeld in paragraaf 1 bepaald op 18 % van het totaal van de belastbare bezoldigingen van al de betrokken werknemers samen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing geldt enkel voor de belastbare bezoldigingen van de werknemers die in ploegverband werken in onroerende staat verrichten op locatie.
De in het vorige lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van de premies, het vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegverband werken in onroerende staat verrichten op locatie. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen. Voor de toepassing van deze norm omvat:
- de teller: het aantal effectief in ploegverband gepresteerde arbeidsuren evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, in ploegverband werken in onroerende staat op locatie zou verrichten;
- de noemer: het totaal aantal effectief gepresteerde arbeidsuren evenals het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van ondernemingen bedoeld in het eerste lid, zijn voor wat betreft de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van deze uitzendkrachten, gelijkgesteld met die ondernemingen, op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen. De in dit lid bedoelde gelijkstelling van de ondernemingen die erkend zijn voor uitzendarbeid wordt voor de belastbare bezoldigingen van uitzendkrachten die vanaf 1 oktober 2022 worden betaald of toegekend bovendien enkel toegestaan op voorwaarde dat zij op de door de Koning bepaalde wijze het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld om de in deze paragraaf bedoelde vrijstelling toe te passen.
Het in het eerste lid, derde streepje, en tweede lid vermelde bedrag is gekoppeld aan de afgevlakte gezondheidsindex als bedoeld in artikel 2, § 2, van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van `s lands concurrentievermogen, bekrachtigd bij de wet van 30 maart 1994 houdende sociale bepalingen voor de maand september 2017 (103,42). Op 1 januari van elk jaar wordt dat bedrag, desgevallend verhoogd bij toepassing van het achtste lid, aangepast door het te vermenigvuldigen met het cijfer van de afgevlakte gezondheidsindex voor de maand september van het jaar voorafgaand aan het jaar waarin het nieuwe bedrag van toepassing zal zijn en gedeeld door het cijfer van de afgevlakte gezondheidsindex voor de maand september 2017. Het aldus bekomen bedrag wordt afgerond tot de hogere of lagere eurocent naargelang het cijfer van de duizendsten al dan niet 5 bereikt.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het eerste lid, derde streepje, en tweede lid vermelde bedrag, verhogen. Die verhoging mag telkens niet meer bedragen dan 10 % van het in het eerste lid, derde streepje en tweede lid vermelde bedrag, desgevallend na toepassing van reeds in uitvoering van dit lid toegepaste verhogingen die overeenkomstig het volgende lid zijn bekrachtigd.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de ter uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een andere in dit artikel bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
```

### income-tax-code-art-275-5-income-2026 p-5df3128b5bbbadbb8420ed5f (context by lk-af28442c-efe7-45ce-b7b3-15ea6f595905, lk-f8e1751c-6f67-4cce-9523-082ce148c825)

```text
§ 6. De Koning bepaalt de formaliteiten die moeten worden vervuld voor de toepassing van dit artikel. Hij bepaalt inzonderheid de nadere regels en modaliteiten voor het indienen van de in paragraaf 4, zevende lid, bedoelde verklaring.
```

### economic-growth-social-cohesion-act-2018-03-26 p-4434867f3e7294df3bdb2112 (context by lk-af28442c-efe7-45ce-b7b3-15ea6f595905)

```text
Art. 76. In artikel 8, paragraaf 1, eerste lid, van het koninklijk besluit van 14 november 2008 tot uitvoering van de crisismaatregelen voorzien in de wet van 22 februari 1998 tot vaststelling van het organiek statuut van de Nationale Bank van België, voor wat betreft de oprichting van het Garantiefonds voor financiële diensten, laatstelijk gewijzigd bij de wet van 31 juli 2017, wordt 1° bis vervangen door :
(Beeld niet opgenomen om technische redenen, zie B.St. van 30-03-2018, p. 31636)
Na akkoord van de Nationale Bank van België kan de Koning de intervallen die de individuele risicoscore (IRS) bepalen die aan elke risico-indicator (Aj) moet worden toegekend, in functie van zijn waarde, aanpassen.
De koninklijke besluiten tot aanpassing van de intervallen die de individuele risicoscore (IRS) bepalen die aan elke risico-indicator (Aj) moet worden toegekend, in functie van zijn waarde, hebben geen gevolg meer indien zij niet worden bekrachtigd door de wet binnen de twaalf maanden vanaf hun datum van inwerkingtreding. De bekrachtiging werkt terug tot op de datum van inwerkingtreding van de koninklijke besluiten.
Na akkoord van de Nationale Bank, kan de Koning, bij een in de ministerraad overlegd besluit, bijkomende risico-indicatoren vastleggen die gebruikt dienen te worden bij de berekening van de op de risico's gebaseerde bijdragen.
De Nationale Bank van België deelt jaarlijks aan het Garantiefonds, op zijn verzoek, de door de Nationale Bank berekende waarde van de indicatoren mee van de kredietinstellingen naar Belgisch recht die toelaten hun individuele risicoscore te bepalen;".
Afdeling 2. - Opheffingsbepaling
```

### cao-deposit-notice-2023-12-15 p-10de4f8baeabfc96ab093ef3 (cited by lk-c5ef4909-718e-42ba-9e7e-2d3d38197ccc)

```text
- verlenging van overeenkomst nummer 173795 van 21/02/2022
- verlenging van overeenkomst nummer 174554 van 16/05/2022
- geldigheidsduur : van 01/07/2023 tot 31/12/2024
- registratienummer : 183497/CO/1110000.
PARITAIR COMITE VOOR DE METAAL-, MACHINE- EN ELEKTRISCHE BOUW
Collectieve arbeidsovereenkomst gesloten op 09/10/2023, neergelegd op 18/10/2023 en geregistreerd op 31/10/2023.
- toepassingsgebied :
- Ondernemingen welke bruggen en metalen gebinten monteren
- niet van toepassing op :
- Sector van de ondernemingen der metaalverwerking
- onderwerp : Koopkrachtpremie
- geldigheidsduur : van 31/08/2023 tot 31/12/2023
- registratienummer : 183498/CO/1110000.
PARITAIR SUBCOMITE VOOR DE TERUGWINNING VAN METALEN
Collectieve arbeidsovereenkomst gesloten op 14/09/2023, neergelegd op 26/09/2023 en geregistreerd op 07/11/2023.
- onderwerp : Vorming en opleiding/ingroeibanen
- vervanging van overeenkomst nummer 172493 van 20/01/2022
- uitvoering van overeenkomst nummer 183189 van 14/09/2023
- geldigheidsduur : m.i.v. 01/01/2023, voor onbepaalde duur, behoudens andersluidende bepalingen
- registratienummer : 183581/CO/1420100.
```

### cao-deposit-notice-2023-12-15 p-2a374b4baa71645bd9ce41de (context by lk-c5ef4909-718e-42ba-9e7e-2d3d38197ccc, lk-cf1274b7-36a8-4c90-8ac5-a40d20ba5d4a)

```text
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 18/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Koopkrachtpremie
- geldigheidsduur : van 01/10/2023 tot 31/12/2024
- registratienummer : 183582/CO/1490100.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 18/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Overuren
- uitvoering van overeenkomst nummer 151393 van 23/04/2019
- vervanging van overeenkomst nummer 181238 van 03/07/2023
- geldigheidsduur : van 01/01/2024 tot 30/06/2025
- registratienummer : 183583/CO/1490100.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 18/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Outplacement, sectorale tewerkstellingscel en informatie / oriëntatie
- uitvoering van overeenkomst nummer 063401 van 10/07/2002
- vervanging van overeenkomst nummer 172508 van 21/01/2022
- geldigheidsduur : van 01/07/2023 tot 30/06/2025
- registratienummer : 183584/CO/1490100.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
```

### cao-deposit-notice-2022-08-05 p-b02e0e80c41dec76a8f3cfec (context by lk-cf1274b7-36a8-4c90-8ac5-a40d20ba5d4a)

```text
- onderwerp : Functieclassificatie
- vervanging van overeenkomst nummer 125906 van 22/01/2015
- vervanging van overeenkomst nummer 151588 van 25/04/2019
- geldigheidsduur : m.i.v. 01/04/2022, voor onbepaalde duur
- registratienummer : 174150/CO/1400400.
PARITAIR COMITE VOOR DE BEDIENDEN UIT DE KLEINHANDEL IN VOEDINGSWAREN
Collectieve arbeidsovereenkomst gesloten op 13/01/2022, neergelegd op 01/04/2022 en geregistreerd op 15/07/2022.
- niet van toepassing op :
- Paritair subcomité voor de middelgrote levensmiddelenbedrijven (PSC 202.01)
- onderwerp : Lonen
- opheffing van overeenkomst nummer 154920 van 23/09/2019
- geldigheidsduur : m.i.v. 01/12/2021, voor onbepaalde duur
- registratienummer : 174151/CO/2020000.
PARITAIR COMITE VOOR DE CASINOBEDIENDEN
Collectieve arbeidsovereenkomst gesloten op 15/02/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
- onderwerp : Landingsbanen 2023
- geldigheidsduur : van 01/01/2023 tot 30/06/2023
- registratienummer : 174152/CO/2170000.
PARITAIR COMITE VOOR DE CASINOBEDIENDEN
Collectieve arbeidsovereenkomst gesloten op 29/03/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
```

### cao-deposit-notice-2022-08-05 p-d10f75546f2641921ece1ff6 (cited by lk-cf1274b7-36a8-4c90-8ac5-a40d20ba5d4a)

```text
- onderwerp : Cao van 29 maart 2022 in uitvoering van het protocolakkoord 2021-2022
- geldigheidsduur : van 01/01/2021 tot 31/12/2022, met opzeggingsbeding, behoudens andersluidende bepalingen
- registratienummer : 174153/CO/2170000.
PARITAIR COMITE VOOR DE CASINOBEDIENDEN
Collectieve arbeidsovereenkomst gesloten op 15/02/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
- onderwerp : Landingsbanen 2021-2022
- geldigheidsduur : van 01/01/2021 tot 31/12/2022
- registratienummer : 174154/CO/2170000.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 30/03/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
- onderwerp : Vervoerskosten
- vervanging van overeenkomst nummer 142852 van 27/09/2017
- uitvoering van overeenkomst nummer 151392 van 23/04/2019
- uitvoering van overeenkomst nummer 171523 van 02/12/2021
- geldigheidsduur : m.i.v. 01/01/2022, voor onbepaalde duur
- registratienummer : 174155/CO/1490100.
PARITAIR SUBCOMITE VOOR DE BETONINDUSTRIE
Collectieve arbeidsovereenkomst gesloten op 25/03/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
- onderwerp : Vervoerkosten
- geldigheidsduur : van 01/02/2022 tot 31/01/2023, met opzeggingsbeding
```

### cao-deposit-notice-2022-08-05 p-37d9ace0c1876636354b51a3 (context by lk-cf1274b7-36a8-4c90-8ac5-a40d20ba5d4a)

```text
- registratienummer : 174156/CO/1060200.
PARITAIR SUBCOMITE VOOR DE BETONINDUSTRIE
Collectieve arbeidsovereenkomst gesloten op 25/03/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
- onderwerp : Aanvullende vergoeding bij tijdskrediet landingsbaan
- geldigheidsduur : van 01/01/2022 tot 31/12/2022, met opzeggingsbeding, behoudens andersluidende bepalingen
- registratienummer : 174157/CO/1060200.
PARITAIR SUBCOMITE VOOR DE BETONINDUSTRIE
Collectieve arbeidsovereenkomst gesloten op 25/03/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
- onderwerp : Tijdskrediet 2021-2022
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : van 01/01/2022 tot 31/12/2022
- registratienummer : 174158/CO/1060200.
PARITAIR SUBCOMITE VOOR DE BETONINDUSTRIE
Collectieve arbeidsovereenkomst gesloten op 25/03/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
- onderwerp : Tijdskrediet 2023
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : van 01/01/2023 tot 30/06/2023
- registratienummer : 174159/CO/1060200.
PARITAIR SUBCOMITE VOOR DE HAVEN VAN ANTWERPEN, 'NATIONAAL PARITAIR COMITE DER HAVEN VAN ANTWERPEN' GENAAMD
Collectieve arbeidsovereenkomst gesloten op 04/04/2022, neergelegd op 05/04/2022 en geregistreerd op 15/07/2022.
```

### pc14901-cao-2022-03-30-transport-costs p-5b0dbad9b36989981919f340 (context by lk-cf1274b7-36a8-4c90-8ac5-a40d20ba5d4a)

```text
De bepalingen van deze collectieve arbeidsovereen- Les dispositions de la présente convention collective
komst zijn minimum voordelen die andere in de on- de travail sont des avantages minima qui ne portent
dernemingen bestaande voordeliger regelingen on- pas préjudice aux situations plus favorables existant
verkort laten. dans les entreprises.
Art.36. Art. 36.
Voor de toepassing van de artikelen 15, 16, 20, 25 en Pour l'application des articles 15, 16,20, 25 et 26, le
26, wordt de berekening van de afstand indien deze calcul de la distance, si celle-ci n'est pas prouvée par
niet door de arbeiders aan de hand van vervoerdo- les ouvriers au moyen de titres de transport, est dé-
cumenten bewezen wordt, in gemeenschappelijk terminé dans chaque entreprise, de commun accord
overleg tussen partijen bepaald in elke onderne- entre parties, pour tenir compte des particularités
ming, dit teneinde rekening te houden met de geo- géographiques.
grafische bijzonderheden.
De arbeider mag hierbij niet weigeren eventuele ver- L'ouvrier ne peut refuser de remettre à l'employeur
voerbewijzen of, bij ontstentenis, een door hem on- les titres de transport éventuels ou, à défaut, une
dertekende verklaring, nodig voor het vaststellen déclaration signée par lui, nécessaire, pour détermi-
van de afgelegde afstand, aan de werkgever voor te ner la distance parcourue.
leggen.
Deze afstand mag tegensprekelijk gecontroleerd Cette distance peut être contrôlée contradictoire-
worden. ment.
HOOFDSTUK VII. - Geldigheid. CHAPITRE VII. - Validité.
```

### pc14901-cao-2022-03-30-transport-costs p-9c6619bd9490117c9bac5eed (cited by lk-cf1274b7-36a8-4c90-8ac5-a40d20ba5d4a)

```text
Art.37. Art.37.
Deze collectieve arbeidsovereenkomst treedt in Cette convention collective de travail entre en vi-
werking op 1 januari 2022 en geldt voor onbepaalde gueur le L'" janvier 2022 et est valable pour une du-
duur. rée indéterminée.
PSC 149.01 - Elektriciens SCP 149.01 - Electriciens
Vervoerskosten 9/12 Frais de transport
30 maart 2022 30 mars 2022
Zij kan door één van de partijen worden opgezegd, Elle peut être dénoncée par une des parties, au plus
ten vroegste vanaf 1 januari 2024, met een opzeg- tôt à partir du 1"janvier 2024, moyennant un préavis
ging van zes maanden bij een ter post aangetekende de six mois, notifié par lettre recommandée à la
brief, gericht aan de voorzitter van het Paritair Sub- poste, adressée au président de la Sous-commission
comité voor de elektriciens: installatie en distributie. paritaire des électriciens: installation et distribution.
Art.38. Art.38.
Deze collectieve arbeidsovereenkomst vervangt La présente convention collective de travail rem-
deze van 27 september 2017 inzake vervoerkosten, place celle du 27 septembre 2017 relative aux frais
geregistreerd onder het nummer de transport, enregistrée sous le numéro
142.852/CO/149.01 en algemeen verbindend ver- 142.852/CO/149.01 et rendue obligatoire par arrêté
klaard bij koninklijk besluit van 13 juni 2018 (Belgisch royal du 13 juin 2018 (Moniteur belge du 10 juillet
Staatsblad van 10 juli 2018). 2018).
PSC 149.01 - Elektriciens SCP 149.01 ~ Electriciens
```

### pc14901-cao-2022-03-30-transport-costs p-b7325a9a4466191c3785c776 (context by lk-cf1274b7-36a8-4c90-8ac5-a40d20ba5d4a)

```text
Vervoerskosten 10/12 Frais de transport
30 maart 2022 30 mars 2022
PARITAIR SUBCOMITE VOOR DE ELEI<TRICIENS: SOUS-COMMISSION PARITAIRE DES ELECTRICIENS:
INSTALLATIE EN DISTRIBUTIE INSTALLATION ET DISTRIBUTION
Bijlage aan de colleerleve arbeidsovereenkomst inzake Annexe à la convention collective de travail concernant
vervoerskosten van 30 maart 2022 les frais de transport du 30 mars 2022
In uitvoering van hoofdstuk II, afdeling 2 En exécution du chapitre Il, section 2
De werkgeversbijdragen in het maandabonnement of Les interventions de l'employeur dans l'abonnement
weekabonnement worden op 1 februari 2021 als volgt mensuel ou hebdomadaire sont fixées comme suit au 1er
vastgelegd' février 2021 .
Wekelijkse Maandelijkse Wekelijkse Maandelijkse
Aantal km. bijdrage bijdrage Aantal km. bijdrage bijdrage
van de werkgever van de werkgever van de werkgever van de werkgever
Intervention Intervention Intervention Intervention
Distance Distance
hebdomadaire mensuelle hebdomadaire mensuelle
en km. en km.
de l'employeur de l'employeur de l'employeur de l'employeur
1 5,48 18,26 43 - 45 28,34 94,50
2 6,13 20,45 46 -48 30,12 99,56
```

### pc14901-cao-2026-02-11-transport-costs p-e9a887a91129dfcf36e5c497 (cited by lk-cf1274b7-36a8-4c90-8ac5-a40d20ba5d4a)

```text
FEDERALE OVERH El DSDIENST SERVICE PUBLIC FEDERAL
Werkgelegenheid, Arbeid Emploi, Travail et
en Sociaal Overleg Concertation sociale
Algemene Directie Collectieve Arbeidsbetrekkingen Direction générale Relations collectives de travail
Afdeling van het sectoraal overleg Division de La concertation sectorielle
ERRATUM ERRATUM
Sous-commission paritaire des électriciens : ins­ Paritair Subcomité voor de elektriciens : ins-
tallation et distribution tallatie en distributie
CCT n° 199103/CO/149.01 CAO nr. 199103/CO/149.01
du 11/02/2026 van 11/02/2026
Correction dans les deux langues : Verbetering in beide talen :
- Le préambule à la CCT doit être corrigé comme - De inleiding van de CAO moet als volgt
suit : "En exécution de l'article 8 de l'accord natio­ verbeterd worden ; "In uitvoering van arti-
nal 2025-2026 du 11 février 2026.". kel 8 van het nationaal akkoord 2025-2026
van 11 februari 2026.".
Décision du Beslissing van
Neerlegging-Dépôt: 25/03/2026
Regist.-Enregistr.: 07/04/2026
N°: 199103/CO/149.01
SOUS-COMMISSION PARITAIRE DES ELECTRICIENS:
```

### pc14901-cao-2026-02-11-transport-costs p-6f7070893b01e92e815f197b (context by lk-cf1274b7-36a8-4c90-8ac5-a40d20ba5d4a)

```text
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATION ET DISTRIBUTION
INSTALLATIE EN DISTRIBUEE
Collectieve arbeidsovereenkomst van Convention collective de travail du
11 februari 2026 11 février 2026
VERVOERSKOSTEN FRAIS DE TRANSPORT
§ s
In uitvoering van artikel*van het nationaal akkoord En exécution de l'article de l'accord national 2025-
2025-2026 van 11 februari 2026. 2026 du 11 février 2026.
HOOFDSTUK I. - Toepassingsgebied. CHAPITRE I. - Champ d'application.
```

### pc14901-cao-2026-02-11-transport-costs p-c568cd03f20a319fef8193c0 (context by lk-cf1274b7-36a8-4c90-8ac5-a40d20ba5d4a)

```text
Art. 36. Art. 36.
Voor de toepassing van de artikelen 15,16,20, 25 en Pour l'application des articles 15,16, 20, 25 et 26, le
26, wordt de berekening van de afstand indien deze calcul de la distance, si celle-ci n'est pas prouvée par
niet door de arbeiders aan de hand van vervoerdo- les ouvriers au moyen de titres de transport, est dé­
cumenten bewezen wordt, in gemeenschappelijk terminé dans chaque entreprise, de commun accord
overleg tussen partijen bepaald in elke onderne­ entre parties, pour tenir compte des particularités
ming, dit teneinde rekening te houden met de geo- géographiques.
grafische bijzonderheden.
De arbeider mag hierbij niet weigeren eventuele ver- L'ouvrier ne peut refuser de remettre à l'employeur
voerbewijzen of, bij ontstentenis, een door hem on- les titres de transport éventuels ou, à défaut, une
dertekende verklaring, nodig voor het vaststellen
PSC 149.01 - Elektriciens SCP 149.01 - Electriciens
Vervoerskosten 9/12 Frais de transport
11 februari 2026 11 février 2026
van de afgelegde afstand, aan de werkgever voor te déclaration signée par lui, nécessaire, pour détermi­
leggen. ner la distance parcourue.
Deze afstand mag tegensprekelijk gecontroleerd Cette distance peut être contrôlée contradictoire­
worden. ment.
HOOFDSTUK VII. - Geldigheid. CHAPITRE VII.-Validité.
```

### pc14901-cao-2026-02-11-transport-costs p-02ebe2bff87c978ed7c2f86e (cited by lk-cf1274b7-36a8-4c90-8ac5-a40d20ba5d4a)

```text
Art. 37. Art. 37.
Deze collectieve arbeidsovereenkomst treedt in Cette convention collective de travail entre en vi­
werking op 1 januari 2026 en geldt voor onbepaalde gueur le 1er janvier 2026 et est valable pour une du­
duur. rée indéterminée.
Zij kan door één van de partijen worden opgezegd, Elle peut être dénoncée par une des parties, au plus
ten vroegste vanaf 1 januari 2028 , met een opzeg- tôt à partir du lerjanvier 2028 , moyennant un préa­
ging van zes maanden bij een ter post aangetekende vis de six mois, notifié par lettre recommandée à la
brief, gericht aan de voorzitter van het Paritair Sub­ poste, adressée au président de la Sous-commission
comité voor de elektriciens: installatie en distributie. paritaire des électriciens : installation et distribution.
```

### pc14901-cao-2026-02-11-transport-costs p-5791813ba41cf2d21d45328f (cited by lk-cf1274b7-36a8-4c90-8ac5-a40d20ba5d4a)

```text
Art. 38. Art. 38.
Deze collectieve arbeidsovereenkomst vervangt La présente convention collective de travail rem­
deze van 16 oktober 2023 inzake vervoerkosten, ge- place celle du 16 octobre 2023 relative aux frais de
registreerd onder het nummer 183.588 /CO/149.01 transport, enregistrée sous le numéro
en algemeen verbindend verklaard bij koninklijk be- 183.588/CO/149.01 et rendue obligatoire par arrêté
sluit van 3 mei 2024 (BS 6 juni 2024). royal du 3 mai 2024 (MB 06 juin 2024).
PSC 149.01 - Elektriciens SCP 149.01 - Electriciens
Vervoerskosten 10/12 Frais de transport
11 februari 2026 11 février 2026
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: SOUS-COMMISSION PARITAIRE DES ELECTRI­
INSTALLATIE EN DISTRIBUEE CIENS: INSTALLATION ET DISTRIBUTION
Bijlage aan de collectieve arbeidsovereenkomst inzake Annexe à la convention collective de travail concer­
vervoerskosten van 11 februari 2026 nant les frais de transport du 11 février 2026
In uitvoering van hoofdstuk II, afdeling 2 En exécution du chapitre II, section 2
De werkgeversbijdragen in het maandabonnement of Les interventions de l'employeur dans l'abonnement
weekabonnement worden op 1 februari 2026 als volgt mensuel ou hebdomadaire sont fixées comme suit au 1er
vastgelegd: février 2026 :
Aantal km. Wekelijkse Maandelijkse Aantal km. Wekelijkse Maandelijkse
Distance en Distance en
km. bijdrage bijdrage km. bijdrage bijdrage
```

### pc14901-cao-2026-02-11-transport-costs p-4e7ac48d34963c4074a462b4 (context by lk-cf1274b7-36a8-4c90-8ac5-a40d20ba5d4a)

```text
van de van de van de van de
werkgever werkgever werkgever werkgever
Intervention Intervention Intervention Intervention
hebdomadaire mensuelle de hebdomadaire mensuelle de
de l'employeur l’employeur de l'employeur l’employeur
i 6,87 22,91 43-45 35,56 118,56
2 7,70 25,66 46 - 48 37,78 124,91
3 8,46 27,88 49-51 39,53 132,96
4 9A4 30,43 52-54 40,82 137,75
5 9,92 32,69 55-57 42,45 140,94
6 10,56 34,93 58 - 60 44.05 145,77
7 11,04 37.17 61 - 65 45.68 150,59
8 11,72 39.08 66 - 70 48,07 158,61
9 12,34 41,64 71-75 49.66 166,61
10 12,97 43.27 76 - 80 52,88 172,99
11 13,80 46,46 81-85 54.45 181,03
12 14,41 48,07 86 - 90 56,87 188,99
13 15.06 49.66 91-95 59.24 195.41
14 15.69 52.88 96 - 100 60,86 203,44
15 16,35 54.45 101 -105 63.24 211,42
```

### cao-deposit-notice-2023-12-15 p-122d9885c548002599a6d196 (cited by lk-cf1274b7-36a8-4c90-8ac5-a40d20ba5d4a)

```text
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 18/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Statuut van de vakbondsafvaardigingen
- vervanging van overeenkomst nummer 172506 van 21/01/2022
- geldigheidsduur : m.i.v. 01/01/2024, voor onbepaalde duur
- registratienummer : 183585/CO/1490100.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 18/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Wijziging en coördinatie van de statuten van het fonds voor bestaanszekerheid
- vervanging van overeenkomst nummer 173805 van 23/02/2022
- geldigheidsduur : m.i.v. 01/01/2024, voor onbepaalde duur
- registratienummer : 183586/CO/1490100.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 18/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Nieuwe arbeidsregelingen
- vervanging van overeenkomst nummer 181239 van 03/07/2023
- geldigheidsduur : van 01/01/2024 tot 30/06/2025
- registratienummer : 183587/CO/1490100.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 18/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Vervoerskosten
```

### cao-deposit-notice-2023-12-15 p-75072585d51f96525ed93e55 (cited by lk-cf1274b7-36a8-4c90-8ac5-a40d20ba5d4a)

```text
- uitvoering van overeenkomst nummer 151392 van 23/04/2019
- vervanging van overeenkomst nummer 174155 van 30/03/2022
- geldigheidsduur : m.i.v. 01/01/2023, voor onbepaalde duur
- registratienummer : 183588/CO/1490100.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 18/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Werkbaar werk en instroom
- vervanging van overeenkomst nummer 173806 van 23/02/2022
- geldigheidsduur : m.i.v. 01/01/2024, voor onbepaalde duur, behoudens andersluidende bepalingen
- registratienummer : 183589/CO/1490100.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 18/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Nationaal akkoord 2023-2024
- geldigheidsduur : van 01/01/2023 tot 31/12/2024, behoudens andersluidende bepalingen
- registratienummer : 183590/CO/1490100.
PARITAIR SUBCOMITE VOOR DE TERUGWINNING VAN LOMPEN
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 20/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Nationaal akkoord 2023-2024
- geldigheidsduur : van 01/01/2023 tot 31/12/2024, met opzeggingsbeding
- registratienummer : 183591/CO/1420200.
```

### cao-deposit-notice-2023-12-15 p-8d86f2bfe2c0534cf8c4a1f4 (context by lk-cf1274b7-36a8-4c90-8ac5-a40d20ba5d4a)

```text
PARITAIR SUBCOMITE VOOR DE TERUGWINNING VAN LOMPEN
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 20/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Koopkrachtpremie
- geldigheidsduur : van 01/10/2023 tot 31/12/2024
- registratienummer : 183592/CO/1420200.
PARITAIR SUBCOMITE VOOR DE TERUGWINNING VAN LOMPEN
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 20/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Vervoerkosten
- vervanging van overeenkomst nummer 173490 van 18/01/2022
- uitvoering van overeenkomst nummer 183591 van 16/10/2023
- geldigheidsduur : m.i.v. 01/11/2023, voor onbepaalde duur
- registratienummer : 183593/CO/1420200.
PARITAIR SUBCOMITE VOOR DE TERUGWINNING VAN LOMPEN
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 20/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Wijziging en coördinatie van de statuten van het sociaal fonds
- vervanging van overeenkomst nummer 177363 van 08/12/2022
- geldigheidsduur : m.i.v. 01/09/2023, voor onbepaalde duur
- registratienummer : 183594/CO/1420200.
PARITAIR SUBCOMITE VOOR DE TERUGWINNING VAN LOMPEN
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 20/10/2023 en geregistreerd op 07/11/2023.
```

### circular-2026-c-40-overtime-road-rail-works p-5f0ad1f52094601c3f81fb45 (context by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
2. Werkgever die hoofdzakelijk wegenwerken of spoorwegwerken uitvoert
3. Op voorwaarde dat
4. Bezoldigingen betaald of toegekend in 2024
5. Onderaannemers
6. Uitzendarbeid
7. Aangifte in de bedrijfsvoorheffing
III. Inwerkingtreding
IV. W 12.05.2024 – gecoördineerde versie van het WIB 92
V. KB 20.12.2024 – gecoördineerde versie van het KB/WIB 92
VI. Regelgeving
```

### circular-2026-c-40-overtime-road-rail-works p-aa00c3b5da4207dc76905d84 (cited by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
I. Inleiding
OPGELET: Deze circulaire heeft betrekking op de bezoldigingen betaald of toegekend voor fiscaal voordelige overuren met overwerktoeslag die tot 31.12.2025 worden gepresteerd en houdt geen rekening met de wijzigingen aangebracht aan de artikelen 154bis en 2751, WIB 92 na de programmawet van 18.07.2025 (BS 29.07.2025 – Numac: 2025005578) noch met de wijzigingen aangebracht aan bijlage III, KB/WIB 92 na het KB 18.08.2025 tot wijziging van de bijlage III van het KB/WIB 92 inzake overwerk (BS 22.08.2025, Ed. 3 – Numac: 2025005810).
1. Om tegemoet te komen aan de vraag van de sociale partners in het Paritair comité voor het bouwbedrijf besliste de regering in 2021 om:
- het aantal fiscaal voordelige overuren in de bouwsector te verhogen naar 220 uren en
- het aantal fiscaal voordelige overuren te verhogen naar 280 uren voor de werknemers die tewerkgesteld zijn bij werkgevers die hoofzakelijk wegenwerken (met uitsluiting van het aanleggen van ondergrondse leidingen en kabels) of spoorwegwerken verrichten en aan wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken voor die werkgevers (1).
(1) Art. 154bis, vierde lid van het Wetboek van de inkomstenbelastingen 1992 (WIB 92) en art. 2751, achtste lid, WIB 92 zoals gewijzigd door respectievelijk art. 29 en 30 van de programmawet van 27.12.2021 (BS 31.12.2021 – Numac: 2021043625) (hierna PW 27.12.2021).
2. Die maatregelen konden pas in werking treden nadat de Europese Commissie haar goedkeuring had gegeven (2).
(2) Art. 31, PW 27.12.2021 bepaalde dan ook: 'De inwerkingtreding van deze afdeling wordt door de Koning bepaald op de eerste dag van de tweede maand die volgt op de voorafgaande goedkeuring door de Europese Commissie en is van toepassing op het overwerk dat vanaf die datum wordt gepresteerd.'.
Verhoging fiscaal voordelige overuren in de bouwsector naar 220 overuren
3. Volgens de Europese Commissie valt de gewenste verhoging van het aantal fiscaal voordelige overuren in de bouwsector naar 220 uren niet in overeenstemming te brengen met de Europese staatssteunregels.
4. Logischerwijs besliste de regering dan ook om deze verhoging geen uitwerking te laten hebben (3).
(3) Art. 64 van de wet van 12.05.2024 houdende diverse fiscale bepalingen (BS 29.05.2024 - Numac: 2024004641) (hierna W 12.05.2024) heeft de art. 29 tot en met 31, PW 27.12.2021 dan ook ingetrokken.
5. De bestaande sectorspecifieke verhoging voor de bouwsector van het aantal fiscaal voordelige overuren van 130 naar 180 uren (4) blijft wel behouden (5).
(4) Zoals die destijds werd ingevoerd door art. 33, 1° en 34, 1° van de wet van 16.11.2015 houdende diverse bepalingen inzake sociale zaken (BS 26.11.2015 – Numac: 2015205102).
(5) Art. 154bis, vierde lid, eerste streepje, WIB 92 en art. 2751, achtste lid, eerste streepje, WIB 92 zoals vervangen door de art. 65 en 66, W 12.05.2024.
Verhoging fiscaal voordelige overuren naar 280 overuren voor werknemers tewerkgesteld bij werkgevers die hoofzakelijk wegenwerken of spoorwegwerken verrichten
6. Wat de verhoging betreft van de fiscaal voordelige overuren naar 280 uren voor de werknemers die tewerkgesteld zijn bij werkgevers die hoofzakelijk wegenwerken of spoorwegwerken verrichten, oordeelde de Europese Commissie dat deze maatregel in principe wel in overeenstemming te brengen valt met de Europese staatssteunregels voor zover kruissubsidiëring met, of indirecte subsidiëring van andere economische activiteiten wordt vermeden.
7. Om tegemoet te komen aan deze bezorgdheid van de Europese Commissie werden art. 154bis, vierde lid, tweede streepje, WIB 92 en art. 2751, achtste lid, tweede streepje, WIB 92 aangepast (6).
(6) Art 65 en 66, W 12.05.2024.
8. Die maatregel wordt hierna besproken.
```

### circular-2026-c-40-overtime-road-rail-works p-c2a7d7af22e58996220b598b (context by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
II. Verhoging fiscaal voordelige overuren naar 280 overuren voor werknemers tewerkgesteld bij werkgevers die hoofzakelijk wegenwerken of spoorwegwerken verrichten
```

### circular-2026-c-40-overtime-road-rail-works p-f48f77b49cde126349cad9d2 (context by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
1. Voorwaarden
36. Wat de vrijstelling van doorstorting van bedrijfsvoorheffing voor de werkgevers betreft, voorziet de W 12.05.2024 een verhoging van het maximum aantal overuren met een wettelijke overwerktoeslag (11) naar 280 uren voor:
- de werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren
- en voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken
- op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 04.08.1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk (BS 18.09.1996 – Numac: 1996012650) bedoeld elektronisch aanwezigheidsregistratiesysteem
- en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd.
(11) Het gaat hier om overwerk dat overeenkomstig art. 29 van de arbeidswet van 16.03.1971 (BS 30.03.1971 – Numac: 1971031602) of art. 7 van het koninklijk besluit nr. 213 van 26.09.1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren (BS 07.10.1983 – Numac: 1983021152) recht geeft op een overwerktoeslag.
De Koning kan de nadere modaliteiten bepalen voor de toepassing hiervan.
```

### circular-2026-c-40-overtime-road-rail-works p-6020d3f6273baf0bde43375b (cited by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
2. Werkgever die hoofdzakelijk wegenwerken of spoorwegwerken uitvoert
37. De werkgever moet hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren.
38. Noch de regelgeving noch de voorbereidende werken verduidelijken hoe het begrip 'hoofdzakelijk' in deze voorwaarde moet worden beoordeeld. Bijgevolg is dit een feitenkwestie waarbij de werkgever moet aantonen dat deze voorwaarde vervuld is, bijvoorbeeld aan de hand van het aandeel van de wegen- en spoorwegwerken in de omzet of in het totaal aantal door de werknemers gepresteerde uren.
```

### circular-2026-c-40-overtime-road-rail-works p-71d51ec4984d0c1bd8aae3db (cited by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
3. Op voorwaarde dat
39. Dit betekent dat de verhoging van het plafond van 180 (12) naar 280 uren enkel wordt toegestaan op voorwaarde dat alle door een werknemer in een bepaald jaar gepresteerde overuren waarvoor de vrijstelling van doorstorting van bedrijfsvoorheffing wordt gevraagd, daadwerkelijk betrekking hebben op de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
(12) Als bedoeld in art. 2751, zevende lid en achtste lid, eerste streepje, WIB 92.
40. Hierbij is het niet vereist dat die overuren ook effectief gepresteerd zijn in het weekend, op feestdagen of 's nachts. Het volstaat dat de overuren zijn gepresteerd bij de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
41. De overuren moeten wel effectief zijn gepresteerd bij de uitvoering van wegenwerken of spoorwegwerken. Zo komen bijvoorbeeld overuren gepresteerd tijdens de uitvoering van onderhoudswerkzaamheden of voorbereidende werkzaamheden in het atelier van de werkgever niet in aanmerking.
42. Concreet houdt dit in dat een werkgever die voldoet aan de voorwaarden vermeld in art. 2751, achtste lid, tweede streepje, WIB 92 en die de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk wil toepassen, elk jaar en per werknemer een keuze moet maken tussen de toepassing van:
- het 'normale' plafond van 180 overuren (13) of
- het specifieke plafond van 280 overuren in het kader van de wegenwerken of spoorwegwerken.
(13) Als bedoeld in art. 2751, zevende lid en achtste lid, eerste streepje, WIB 92.
43. Dit heeft tot gevolg dat een volledige benutting van het plafond van 280 uren enkel mogelijk is indien de werknemer ten minste 280 overuren heeft gepresteerd die betrekking hebben op de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
Voorbeelden
Een werknemer presteert tijdens de periode van 01.01.2025 tot en met 30.09.2025 voor zijn werkgever 200 overuren in het kader van werken in onroerende staat die recht geven op een wettelijke overwerktoeslag. Vervolgens presteert die werknemer tijdens de periode van 01.10.2025 tot en met 31.12.2025 voor dezelfde werkgever nog 70 overuren die recht geven op een wettelijke overwerktoeslag en die betrekking hebben op de uitvoering van wegenwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken. De werkgever gebruikt altijd een elektronisch aanwezigheidsregistratiesysteem en voert maandelijks hoofdzakelijk wegenwerken uit waardoor hij ook werken in onroerende staat verricht. Hij betaalt de bezoldigingen voor deze overuren uit in de maand waarin de overuren zijn gepresteerd.
Deze werkgever heeft de keuze:
- ofwel vraagt hij voor deze werknemer de toepassing van de vrijstelling van doorstorting van bedrijfsvoorheffing voor in totaal 180 overuren (de 200 overuren gepresteerd vóór 01.10.2025 worden beperkt tot het plafond van 180 overuren) door in de maanden waarin de eerste 130 overuren zijn gepresteerd telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code 44 of 45 en door in de maanden waarin de eerstvolgende 50 overuren in het kader van werken in onroerende staat zijn gepresteerd telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code 51 of 52
- ofwel vraagt hij voor deze werknemer de toepassing van de vrijstelling van doorstorting van bedrijfsvoorheffing voor in totaal 70 overuren in het kader van wegenwerken (de 70 overuren hoeven niet te worden beperkt) door in de maanden waarin deze 70 overuren zijn gepresteerd telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code 82 of 83.
Een werknemer presteert tijdens de periode van 01.01.2025 tot en met 30.09.2025 voor zijn werkgever 120 overuren in het kader van werken in onroerende staat die recht geven op een wettelijke overwerktoeslag. Vervolgens presteert die werknemer tijdens de periode van 01.10.2025 tot en met 31.12.2025 voor dezelfde werkgever nog 200 overuren die recht geven op een wettelijke overwerktoeslag en die betrekking hebben op de uitvoering van wegenwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken. De werkgever gebruikt altijd een elektronisch aanwezigheidsregistratiesysteem en voert maandelijks hoofdzakelijk wegenwerken uit waardoor hij ook werken in onroerende staat verricht. Hij betaalt de bezoldigingen voor deze overuren uit in de maand waarin de overuren zijn gepresteerd.
Deze werkgever heeft de keuze:
- ofwel vraagt hij voor deze werknemer de toepassing van de vrijstelling van doorstorting van bedrijfsvoorheffing voor in totaal 180 overuren (de 120 overuren gepresteerd vóór 01.10.2025 hoeven niet te worden beperkt en de 200 overuren gepresteerd vanaf 01.10.2025 moeten worden beperkt tot 60 overuren) door in de maanden waarin de eerste 130 overuren zijn gepresteerd telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code 44 of 45 en door in de maanden waarin de eerstvolgende 50 overuren in het kader van werken in onroerende staat zijn gepresteerd telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code 51 of 52
- ofwel vraagt hij voor deze werknemer de toepassing van de vrijstelling van doorstorting van bedrijfsvoorheffing voor in totaal 200 overuren in het kader van wegenwerken (de 200 overuren hoeven niet te worden beperkt) door in de maanden waarin deze 200 overuren zijn gepresteerd telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code 82 of 83.
```

### circular-2026-c-40-overtime-road-rail-works p-0aed704a21af0181cc9f28b5 (context by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
4. Inkomstenjaar 2024, aanslagjaar 2025
23. Voor het inkomstenjaar 2024, aanslagjaar 2025, gaat die verhoging evenwel pas in vanaf 01.06.2024.
24. Concreet betekent dit dat enkel de overuren die recht geven op een wettelijke overwerktoeslag en die betrekking hebben op de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken, gepresteerd in de periode van 01.06.2024 tot en met 31.12.2024, in aanmerking komen voor de verhoging van 180 naar 280 overuren.
Voorbeeld
Een werknemer is in 2024 tewerkgesteld bij een werkgever die hoofdzakelijk wegenwerken uitvoert en dus ook werken in onroerende staat verricht. Die werkgever maakt altijd gebruik van een elektronisch aanwezigheidsregistratiesysteem. In de periode van 01.01.2024 tot en met 31.05.2024 presteert de werknemer het volgende overwerk met recht op een wettelijke overwerktoeslag:
- 75 overuren in het kader van wegenwerken zonder overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken
- 80 overuren in het kader van wegenwerken met overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken.
In de periode van 01.06.2024 tot en met 31.12.2024 presteert de werknemer het volgende overwerk met recht op een wettelijke overwerktoeslag:
- 90 overuren in het kader van wegenwerken zonder overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken
- 103 overuren in het kader van wegenwerken met overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken en effectief gepresteerd in het weekend, op feestdagen of 's nachts
- 2 overuren in het kader van wegenwerken met overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken maar niet effectief gepresteerd in het weekend, op feestdagen of 's nachts.
Deze werknemer kan voor het belastbaar tijdperk 2024 aanspraak maken op een belastingvermindering voor de gepresteerde overuren. Die belastingvermindering wordt proportioneel beperkt tot 280 overuren van de in totaal 350 gepresteerde overuren. Dit maximum van 280 overuren is als volgt vastgesteld: enkel de 103 en de 2 overuren komen in beginsel in aanmerking voor de verhoging naar 280 overuren, de 75, 80 en 90 overuren worden beperkt tot 180 overuren (245 overuren > begrenzing van 180 overuren), en vervolgens worden de 105 overuren beperkt tot 100 overuren (180 en 105 overuren > begrenzing van 280 overuren).
```

### circular-2026-c-40-overtime-road-rail-works p-649b141c8c5c9cf338028392 (cited by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
5. Onderaannemers
25. Eén van de voorwaarden voor de verhoging van het aantal overuren naar 280 uren voor wegenwerken en spoorwegwerken is dat het moet gaan om werkgevers voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken.
26. Wat de onderaannemers betreft, is het in dat verband niet vereist dat de overheid die verplichting rechtstreeks aan hen oplegt. Het volstaat dat in het kader van een aanbestedingsprocedure deze verplichting door de overheid wordt opgelegd aan de hoofdaannemer. Aangezien de hoofdaannemer aansprakelijk is voor al zijn aangestelde onderaannemers werkt deze verplichting dan ook door naar die onderaannemers (onrechtstreekse verplichting). Kortom, om te kunnen voldoen aan deze voorwaarde, moet er op de onderaannemer rechtstreeks of onrechtstreeks een door de overheid opgelegde verplichting rusten om in het weekend, op feestdagen of 's nachts te werken.
```

### circular-2026-c-40-overtime-road-rail-works p-1156b18bc7e5d201eeb89536 (cited by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
6. Uitzendarbeid
27. De verhoging van het aantal overuren naar 280 uren voor wegenwerken en spoorwegwerken is eveneens van toepassing op uitzendarbeid.
28. De specifieke voorwaarden die voor de werkgevers gelden, moeten in dat geval dan niet vervuld zijn in hoofde van het erkende uitzendkantoor maar wel in hoofde van de gebruiker aan wie het erkende uitzendkantoor de uitzendkracht ter beschikking stelt. Concreet betekent dit dat:
- de gebruiker hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen of kabels, of spoorwegwerken moet uitvoeren
- de overheid aan de gebruiker de verplichting moet hebben opgelegd om de werken in het weekend, op feestdagen of 's nachts uit te voeren
- de gebruiker gebruik moet maken van een elektronisch aanwezigheidsregistratiesysteem.
```

### circular-2026-c-40-overtime-road-rail-works p-d96ed5a6fd1e310303291a05 (context by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
4. Bezoldigingen betaald of toegekend in 2024
44. Voor de bezoldigingen die in 2024 worden betaald of toegekend, gaat die verhoging pas in vanaf 01.06.2024.
45. Concreet betekent dit dat enkel de overuren die recht geven op een wettelijke overwerktoeslag en die betrekking hebben op de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken, gepresteerd in de periode van 01.06.2024 tot en met 31.12.2024, in aanmerking komen voor de verhoging van 180 naar 280 overuren.
46. In 2024 moet een werkgever die voldoet aan de voorwaarden vermeld in art. 2751, achtste lid, tweede streepje, WIB 92 en die de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk wil toepassen, bijgevolg per werknemer een keuze maken tussen de toepassing van:
- het 'normale' plafond van 180 overuren (14) of
- het specifieke plafond van 280 overuren in het kader van wegenwerken of spoorwegwerken maar dan alleen voor de overuren die vanaf 01.06.2024 zijn gepresteerd.
(14) Als bedoeld in art. 2751, zevende lid en achtste lid, eerste streepje, WIB 92.
47. Dit heeft tot gevolg dat een volledige benutting van het plafond van 280 uren in 2024 enkel mogelijk is indien de werknemer vanaf 01.06.2024 ten minste 280 overuren heeft gepresteerd die betrekking hebben op de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
Voorbeeld
Een werknemer is tewerkgesteld bij een werkgever die in 2024 maandelijks hoofdzakelijk wegenwerken uitvoert en dus ook werken in onroerende staat verricht. Die werkgever maakt altijd gebruik van een elektronisch aanwezigheidsregistratiesysteem. Hij betaalt de bezoldigingen voor deze overuren uit in de maand waarin de overuren zijn gepresteerd. In de periode van 01.01.2024 tot en met 31.05.2024 presteert de werknemer het volgende overwerk met recht op een wettelijke overwerktoeslag:
- 75 overuren in het kader van wegenwerken zonder overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken
- 80 overuren in het kader van wegenwerken met overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken.
In de periode van 01.06.2024 tot en met 31.12.2024 presteert de werknemer het volgende overwerk met recht op een wettelijke overwerktoeslag:
- 90 overuren in het kader van wegenwerken zonder overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken
- 103 overuren in het kader van wegenwerken met overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken en effectief gepresteerd in het weekend, op feestdagen of 's nachts
- 2 overuren in het kader van wegenwerken met overheidsverplichting om in het weekend, op feestdagen of 's nachts te werken maar niet effectief gepresteerd in het weekend, op feestdagen of 's nachts.
De werkgever heeft in 2024 de keuze:
- ofwel vraagt hij voor deze werknemer de toepassing van de vrijstelling van doorstorting van bedrijfsvoorheffing voor in totaal 180 overuren (de 75 en 80 overuren gepresteerd vóór 01.06.2024 hoeven niet te worden beperkt en de 90 daaropvolgende overuren moeten worden beperkt tot 25 overuren) door in de maanden waarin de eerste 130 overuren zijn gepresteerd en betaald telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code 44 of 45 en door in de maanden waarin de eerstvolgende 50 overuren in het kader van werken in onroerende staat zijn gepresteerd telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code 51 of 52
- ofwel vraagt hij voor deze werknemer de toepassing van de vrijstelling van doorstorting van bedrijfsvoorheffing voor in totaal 105 overuren in het kader van wegenwerken (enkel de 103 en de 2 overuren komen in aanmerking voor de verhoging naar 280 overuren en hoeven niet te worden beperkt) door in de maanden waarin deze 105 overuren zijn gepresteerd en betaald telkens een tweede aangifte in de bedrijfsvoorheffing in te dienen met als code 82 of 83.
```

### circular-2026-c-40-overtime-road-rail-works p-530d79d826043ee9ecd20da4 (cited by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
5. Onderaannemers
48. De verduidelijkingen die voor onderaannemers opgenomen zijn in de randnrs 25 en 26 van deze circulaire gelden ook wanneer de werkgever op het vlak van de vrijstelling van doorstorting van bedrijfsvoorheffing kiest voor de toepassing van het specifieke plafond van 280 overuren in het kader van wegenwerken of spoorwegwerken.
```

### circular-2026-c-40-overtime-road-rail-works p-54a4292a98469e7f1caf0de4 (context by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
6. Uitzendarbeid
49. De verduidelijkingen die voor uitzendarbeid opgenomen zijn in de randnrs 27 en 28 van deze circulaire gelden ook wanneer de werkgever op het vlak van de vrijstelling van doorstorting van bedrijfsvoorheffing kiest voor de toepassing van het specifieke plafond van 280 overuren in het kader van wegenwerken of spoorwegwerken.
```

### circular-2026-c-40-overtime-road-rail-works p-d969d9f06716b8e9512a32c3 (context by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
2. Werkgever die hoofdzakelijk wegenwerken of spoorwegwerken uitvoert
15. De werknemers moeten tewerkgesteld zijn bij een werkgever die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoert.
16. Noch de regelgeving noch de voorbereidende werken verduidelijken hoe het begrip 'hoofdzakelijk' in deze voorwaarde moet worden beoordeeld. Bijgevolg is dit een feitenkwestie waarbij de werkgever moet aantonen dat deze voorwaarde vervuld is, bijvoorbeeld aan de hand van het aandeel van de wegen- en spoorwegwerken in de omzet of in het totaal aantal door de werknemers gepresteerde uren.
```

### circular-2026-c-40-overtime-road-rail-works p-596e6752503f43ff94af052a (cited by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
3. In de mate dat
17. Concreet betekent dit dat de verhoging van het plafond van 180 (8) naar 280 uren enkel wordt toegestaan in de mate dat er ook overuren werden gepresteerd die recht geven op een wettelijke overwerktoeslag en die daadwerkelijk betrekking hebben op de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
(8) Als bedoeld in art. 154bis, derde lid en vierde lid, eerste streepje, WIB 92.
18. Hierbij is het niet vereist dat die overuren ook effectief gepresteerd zijn in het weekend, op feestdagen of 's nachts. Het volstaat dat de overuren zijn gepresteerd bij de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
19. De overuren moeten wel effectief zijn gepresteerd bij de uitvoering van wegenwerken of spoorwegwerken. Zo komen bijvoorbeeld overuren gepresteerd tijdens de uitvoering van onderhoudswerkzaamheden of voorbereidende werkzaamheden in het atelier van de werkgever niet in aanmerking.
20. Een volledige verhoging van het plafond van 180 naar 280 uren is enkel mogelijk indien de werknemer ten minste 100 overuren zou hebben gepresteerd die recht geven op een wettelijke overwerktoeslag en die betrekking hebben op de uitvoering van wegenwerken of spoorwegwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
21. Dus niet alle overuren moeten bij de uitvoering van dergelijke wegenwerken of spoorwegwerken zijn gepresteerd.
22. De toepassingsvoorwaarden voor de belastingvermindering worden immers beoordeeld per werknemer, in voorkomend geval over meerdere werkgevers heen. Het feit dat een werknemer van werkgever of sector verandert tijdens een belastbaar tijdperk mag niet beletten dat het overwerk dat hij/zij effectief heeft gepresteerd bij de uitvoering van dergelijke wegenwerken of spoorwegwerken in aanmerking zou komen voor de verhoging van het plafond.
Voorbeelden
Een werknemer (die niet werkt in de horeca) presteert tijdens de periode van 01.01.2025 tot en met 30.06.2025 voor werkgever A 200 overuren die recht geven op een wettelijke overwerktoeslag. Vervolgens presteert die werknemer tijdens de periode van 01.07.2025 tot en met 31.12.2025 voor werkgever B nog 70 overuren die recht geven op een wettelijke overwerktoeslag en die betrekking hebben op de uitvoering van wegenwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
Werkgever A gebuikt geen elektronisch aanwezigheidsregistratiesysteem en verricht werken in onroerende staat. Werkgever B gebruikt altijd een elektronisch aanwezigheidsregistratiesysteem en doet in 2025 hoofdzakelijk wegenwerken en verricht dus ook werken in onroerende staat.
Deze werknemer kan voor het belastbaar tijdperk 2025 aanspraak maken op een belastingvermindering voor de gepresteerde overuren. Die belastingvermindering wordt proportioneel beperkt tot 250 overuren van de in totaal 270 gepresteerde overuren. Dit maximum van 250 overuren is als volgt vastgesteld: van de 200 overuren bij werkgever A komen er slechts 180 in aanmerking (200 overuren > begrenzing van 180 overuren), terwijl de 70 overuren bij werkgever B volledig meetellen (180 + 70 overuren < begrenzing van 280 overuren).
Een werknemer (die niet werkt in de horeca) presteert tijdens de periode van 01.01.2025 tot en met 30.06.2025 voor werkgever A 120 overuren die recht geven op een wettelijke overwerktoeslag. Vervolgens presteert die werknemer tijdens de periode van 01.07.2025 tot en met 31.12.2025 voor werkgever B nog 200 overuren die recht geven op een wettelijke overwerktoeslag en die betrekking hebben op de uitvoering van wegenwerken waarvoor de overheid heeft opgelegd om in het weekend, op feestdagen of 's nachts te werken.
Werkgever A gebruikt geen elektronisch aanwezigheidsregistratiesysteem en verricht werken in onroerende staat. Werkgever B gebruikt altijd een elektronisch aanwezigheidsregistratiesysteem en doet in 2025 hoofdzakelijk wegenwerken en verricht dus ook werken in onroerende staat.
Deze werknemer kan voor het belastbaar tijdperk 2025 aanspraak maken op een belastingvermindering voor de gepresteerde overuren. Die belastingvermindering wordt proportioneel beperkt tot 280 overuren van de in totaal 320 gepresteerde overuren. Dit maximum van 280 overuren is als volgt vastgesteld: de 120 overuren bij werkgever A tellen volledig mee (120 overuren < begrenzing van 180 overuren), terwijl de 200 overuren bij werkgever B moeten worden beperkt tot 160 overuren (120 + 200 overuren > begrenzing van 280 overuren).
```

### circular-2026-c-40-overtime-road-rail-works p-5538591b852157a63e547879 (context by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
7. Vermindering in de bedrijfsvoorheffing
29. De belastingvermindering voor overwerk wordt ook in de bedrijfsvoorheffing verrekend. Voor de toepassing van de bedrijfsvoorheffing wordt dan ook rekening gehouden met voormelde verhoging van het aantal fiscaal voordelige overuren naar 280 uren, voor zover uiteraard die uren overwerk zijn gepresteerd vanaf 01.06.2024 (9).
(9) Zie toepassingsregels 45.2 en 111.2 van de bijlage III van het koninklijk besluit tot uitvoering van het Wetboek van de inkomstenbelastingen 1992 (KB/WIB 92), zoals vervangen bij KB 11.12.2023 tot wijziging van het KB/WIB 92, op het stuk van de bedrijfsvoorheffing (BS 15.12.2023 - Numac: 2023048149), van toepassing op de bezoldigingen die vanaf 01.01.2024 worden betaald of toegekend, gewijzigd door art. 2 en 5, tweede lid, KB 15.05.2024 tot wijziging van de bedrijfsvoorheffing (BS 28.05.2024 - Numac: 2024005241), en zoals vervangen bij KB 12.12.2024 tot wijziging van het KB/WIB 92, op het stuk van de bedrijfsvoorheffing (BS 18.12.2024, Ed. 2 – Numac: 2024011273), van toepassing op de bezoldigingen die vanaf 01.01.2025 worden betaald of toegekend, en laatst gewijzigd door het KB 18.08.2025 tot wijziging van de bijlage III van het KB/WIB 92 inzake overwerk (BS 22.08.2025, Ed. 3 - Numac: 2025005810).
30. Wanneer een uitzendkantoor het éénvormige tarief inzake bedrijfsvoorheffing van 11,11 % (10) zou toepassen op de bezoldigingen van haar uitzendkrachten, dan mag de belastingvermindering voor overwerk voor maximaal (naargelang het geval) 180, 280 of 360 overuren niet worden verrekend met de verschuldigde bedrijfsvoorheffing. Het betreft hier immers een éénvormig tarief van 11,11 % waarbij geen verminderingen in de bedrijfsvoorheffing toegepast mogen worden.
(10) Zie toepassingsregels nr. 76.4 en 77 van voormelde bijlage III, KB/WIB 92.
```

### circular-2026-c-40-overtime-road-rail-works p-622059d831de21185a08567e (context by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
7. Aangifte in de bedrijfsvoorheffing
50. Om aanspraak te maken op de verhoging van het plafond tot 280 uren moet de werkgever voor de maanden of kwartalen waarin deze overuren zijn betaald (en gepresteerd vanaf 01.06.2024) een tweede aangifte in de bedrijfsvoorheffing indienen met vermelding van de code 82 (voor overuren met een wettelijke overwerktoeslag van 20 %) en/of de code 83 (voor overuren met een wettelijke overwerktoeslag van 50 of 100 %) (15). Dit wordt geïllustreerd in de voorbeelden in de randnrs 43 en 47.
(15) Art. 2, i) van het koninklijk besluit van 20.12.2024 tot wijziging van de bepalingen inzake de vrijstelling van doorstorting van bedrijfsvoorheffing in het KB/WIB 92 (BS 31.12.2024 – Numac: 2024011886)(hierna KB 20.12.2024).
51. Teneinde de naleving van de bij wet vastgelegde voorwaarden voor de toepassing van het verhoogde plafond van de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk goed te kunnen opvolgen, zijn de opschriften van de andere codes voor overwerk (nl. codes 44, 45, 51, 52, 55, 58, 59), die opgenomen zijn in de bijlage IIIbis, KB/WIB 92, gewijzigd (16).
(16) Art. 2, a) tot en met g), KB 20.12.2024.
52. Aangezien de wijze waarop de toepassing van het verhoogde plafond van 280 overuren in de tweede aangifte van de bedrijfsvoorheffing moet worden verwerkt, afwijkt van de reeds bestaande regelingen voor overwerk, zijn er bijzondere regels toegevoegd in de bijlage IIIbis, KB/WIB 92 (17). Deze regels verduidelijken:
- enerzijds dat de indiening van een aangifte in de bedrijfsvoorheffing met vermelding van de code '51', '52', '55', '58' of '59' enkel mogelijk is wanneer de werkgever in hetzelfde jaar voor dezelfde werknemer reeds de toepassing vroeg van de vrijstelling van doorstorting van bedrijfsvoorheffing voor de eerste 130 uren aan overwerk door indiening van een aangifte in de bedrijfsvoorheffing met vermelding van de code '44' of '45'
- anderzijds dat de indiening van een aangifte in de bedrijfsvoorheffing met vermelding van de code '82' of '83' enkel mogelijk is indien de werkgever in hetzelfde jaar voor dezelfde werknemer nog geen toepassing vroeg van de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk door indiening van een aangifte in de bedrijfsvoorheffing met vermelding van de code '44', '45', '51', '52', '55', '58' of '59'.'
(17) Art. 2, j), KB 20.12.2024.
53. Uit de formulering van deze bijzondere regels blijkt ook dat een werkgever die voldoet aan de voorwaarden vermeld in art. 2751, achtste lid, tweede streepje, WIB 92 en die de vrijstelling van doorstorting van bedrijfsvoorheffing voor overwerk wil toepassen steeds een keuzemogelijkheid heeft zoals omschreven in de randnrs 42 en 46 van deze circulaire.
54. Deze keuzemogelijkheid mag niet leiden tot het uitstellen van het indienen van een tweede aangifte in de bedrijfsvoorheffing met een code voor overwerk tot op het moment dat de werkgever kennis heeft van het aantal overuren die door de werknemer zijn gepresteerd gedurende het volledige jaar en de aard van deze overuren.
Zoals bevestigd in het antwoord op de schriftelijke parlementaire vraag nr. 1201 van Wouter Vermeersch van 25.10.2022 (18) moet in principe de tweede aangifte in de bedrijfsvoorheffing waarbij de toepassing wordt gevraagd van een vrijstelling van doorstorting van de bedrijfsvoorheffing, worden gedaan op hetzelfde moment en voor dezelfde periode als de eerste aangifte in de bedrijfsvoorheffing waarop de bezoldigingen betrekking hebben (dus binnen de 15 dagen na het verstrijken van de maand waarin de bezoldigingen zijn betaald of toegekend).
(18) QRVA, Kamer, 2019-2024, nr. 099, p 131- 133.
55. Indien op een later tijdstip blijkt dat de aanvankelijk door de werkgever gemaakte keuze niet de beste keuze is, blijven uiteraard wel correcties op de reeds ingediende tweede aangiften in de bedrijfsvoorheffing met een code voor overwerk mogelijk.
56. Deze correcties kunnen gebeuren via het indienen van corrigerende tweede aangiften in de bedrijfsvoorheffing in de toepassing FinprofLegacy en dit per aangifteperiode en zolang deze toepassing voor het betreffende inkomstenjaar nog niet gesloten is. Er zijn dan automatisch nalatigheidsintresten verschuldigd wanneer deze keuzewijziging voor een bepaalde aangifteperiode resulteert in een extra bedrag aan te betalen bedrijfsvoorheffing.
```

### circular-2026-c-40-overtime-road-rail-works p-c35789d6576604266c7d7b47 (cited by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
III. Inwerkingtreding
57. Deze wijzigingen treden in werking op 01.06.2024 en zijn van toepassing op het overwerk dat vanaf 01.06.2024 wordt gepresteerd (19).
(19) Art. 67, W 12.05.2024 en art. 4, derde lid, KB 20.12.2024.
```

### circular-2026-c-40-overtime-road-rail-works p-f27aa50910b9d99a35c56cfe (context by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
IV. W 12.05.2024 – gecoördineerde versie van het WIB 92
58. De gecoördineerde versie van art. 154bis, WIB 92 zoals laatst gewijzigd door art. 65 van de programmawet van 18.07.2025 (BS 29.07.2025 – Numac: 2025005578) en met de wijzigingen door art. 65, W 12.05.2024 aangeduid in vet, luidt als volgt:
Er wordt een belastingvermindering verleend aan de werknemers die gedurende het belastbare tijdperk overwerk hebben gepresteerd dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een overwerktoeslag en die:
- hetzij onderworpen zijn aan de arbeidswet van 16 maart 1971 en die tewerkgesteld zijn door een werkgever onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door één van de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus, de naamloze vennootschap van publiek recht bpost, de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door de naamloze vennootschap van publiek recht HR Rail.
De belastingvermindering is gelijk aan 24,75 % van het totaal van de berekeningsgrondslagen voor de overwerktoeslag betreffende de uren die de werknemer tijdens het belastbare tijdperk als overwerk heeft gepresteerd. Indien meer dan 130 uren als overwerk zijn gepresteerd, wordt dat totaal slechts in aanmerking genomen ten belope van een deel dat wordt bepaald door de verhouding tussen, eensdeels, 130 uren en, anderdeels, het totaal van de uren die als overwerk zijn gepresteerd.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de aanslagjaren 2020, 2021, 2023, 2024, 2025 en 2026. Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor het aanslagjaar 2022 voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot:
- 180 uren voor de werknemers tewerkgesteld bij werkgevers die werken in onroerende staat verrichten op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem
- 280 uren voor de werknemers tewerkgesteld bij werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of `s nachts te werken, op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde en in de mate dat die werknemers daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of `s nachts te werken hebben uitgevoerd tijdens de overuren die voor die werkgevers worden gepresteerd. De Koning kan de nadere regels bepalen voor de toepassing van dit streepje.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 360 uren voor de werknemers tewerkgesteld bij werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage verhogen tot maximaal:
- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is
- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een ontwerp van wet indienen tot bekrachtiging van de ter uitvoering van het zesde lid genomen besluiten. Deze besluiten houden op uitwerking te hebben indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van de bekendmaking ervan in het Belgisch Staatsblad. De bekrachtiging heeft uitwerking vanaf die datum. Bij gebreke van deze bekrachtiging binnen de voormelde termijn worden de besluiten geacht nooit uitwerking te hebben gehad.
De belastingvermindering mag evenwel niet meer bedragen dan de belasting Staat met betrekking tot het netto bedrag van de in artikel 30, 1°, bedoelde bezoldigingen die overeenkomstig artikel 130 zijn belast, andere dan de vergoedingen verkregen tot volledig of gedeeltelijk herstel van een tijdelijke derving van bezoldigingen.
De belastingvermindering is niet van toepassing op het overwerk:
a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 30°
b) waarvoor de belasting op de bezoldiging die erop betrekking heeft, wordt verminderd bij toepassing van de artikelen 155 of 156.
```

### income-tax-code-art-154bis-income-2025 p-9a454a626b374c263eaa3d4b (cited by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
Art. 154bis, derde lid, is van toepassing vanaf 01.07.2025 (art. 65 en 69; progW 18.07.2025; B.S. 29.07.2025; Numac: 2025005578)
Er wordt een belastingvermindering verleend aan de werknemers die gedurende het belastbare tijdperk overwerk hebben gepresteerd dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een overwerktoeslag en die:
- hetzij onderworpen zijn aan de arbeidswet van 16 maart 1971 en die tewerkgesteld zijn door een werkgever onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door één van de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus, de naamloze vennootschap van publiek recht bpost, de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door de naamloze vennootschap van publiek recht HR Rail
De belastingvermindering is gelijk aan 24,75 % van het totaal van de berekeningsgrondslagen voor de overwerktoeslag betreffende de uren die de werknemer tijdens het belastbare tijdperk als overwerk heeft gepresteerd. Indien meer dan 130 uren als overwerk zijn gepresteerd, wordt dat totaal slechts in aanmerking genomen ten belope van een deel dat wordt bepaald door de verhouding tussen, eensdeels, 130 uren en, anderdeels, het totaal van de uren die als overwerk zijn gepresteerd.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de aanslagjaren 2020, 2021, 2023, 2024, 2025 en 2026. Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor het aanslagjaar 2022 voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021 (...).
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot:
- 180 uren voor de werknemers tewerkgesteld bij werkgevers die werken in onroerende staat verrichten op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem;
- 280 uren voor de werknemers tewerkgesteld bij werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde en in de mate dat die werknemers daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken hebben uitgevoerd tijdens de overuren die voor die werkgevers worden gepresteerd. De Koning kan de nadere regels bepalen voor de toepassing van dit streepje.
Het in het tweede lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 360 uren voor de werknemers tewerkgesteld bij werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage verhogen tot maximaal:
- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een ontwerp van wet indienen tot bekrachtiging van de ter uitvoering van het zesde lid genomen besluiten. Deze besluiten houden op uitwerking te hebben indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van de bekendmaking ervan in het Belgisch Staatsblad. De bekrachtiging heeft uitwerking vanaf die datum. Bij gebreke van deze bekrachtiging binnen de voormelde termijn worden de besluiten geacht nooit uitwerking te hebben gehad.
De belastingvermindering mag evenwel niet meer bedragen dan de belasting Staat met betrekking tot het netto bedrag van de in artikel 30, 1°, bedoelde bezoldigingen die overeenkomstig artikel 130 zijn belast, andere dan de vergoedingen verkregen tot volledig of gedeeltelijk herstel van een tijdelijke derving van bezoldigingen.
De belastingvermindering is niet van toepassing op het overwerk:
a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 30°;
b) waarvoor de belasting op de bezoldiging die erop betrekking heeft, wordt verminderd bij toepassing van de artikelen 155 of 156.
```

### income-tax-code-art-154bis-income-2026 p-bd5564e7bd99a335b4e4526d (cited by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
Art. 154bis, eerste lid, vierde streepje (ingevoerd), en tweede lid, en derde lid (opgeheven), en vierde lid, dat derde lid wordt (vervangen), en vijfde lid, dat vierde lid wordt, heeft uitwerking op 01.01.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 47 en 49, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
```

### income-tax-code-art-154bis-income-2026 p-4d5df833993fc858c5ad4607 (cited by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
Art. 154bis, negende lid, a), treedt in werking op 01.04.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 44 en 46, 1ste lid, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
Er wordt een belastingvermindering verleend aan de werknemers die gedurende het belastbare tijdperk overwerk hebben gepresteerd dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een overwerktoeslag en die:
- hetzij onderworpen zijn aan de arbeidswet van 16 maart 1971 en die tewerkgesteld zijn door een werkgever onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door één van de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus, de naamloze vennootschap van publiek recht bpost, de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door de naamloze vennootschap van publiek recht HR Rail
- hetzij als uitzendkrachten tewerkgesteld zijn en ter beschikking worden gesteld van de in het eerste streepje bedoelde werkgevers.
De belastingvermindering is gelijk aan 24,75 % van het totaal van de berekeningsgrondslagen voor de overwerktoeslag betreffende de uren die de werknemer tijdens het belastbare tijdperk als overwerk heeft gepresteerd. Indien meer dan 180 uren als overwerk zijn gepresteerd, wordt dat totaal slechts in aanmerking genomen ten belope van een deel dat wordt bepaald door de verhouding tussen, eensdeels, 180 uren en, anderdeels, het totaal van de uren die als overwerk zijn gepresteerd.
(...)
Het in het tweede lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren en waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en in de mate dat die werknemers en uitzendkrachten daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens de overuren die voor die werkgevers worden gepresteerd. De Koning kan de nadere regels bepalen voor de toepassing van dit lid.
Het in het tweede lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 360 uren voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage verhogen tot maximaal:
- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een ontwerp van wet indienen tot bekrachtiging van de ter uitvoering van het zesde lid genomen besluiten. Deze besluiten houden op uitwerking te hebben indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van de bekendmaking ervan in het Belgisch Staatsblad. De bekrachtiging heeft uitwerking vanaf die datum. Bij gebreke van deze bekrachtiging binnen de voormelde termijn worden de besluiten geacht nooit uitwerking te hebben gehad.
De belastingvermindering mag evenwel niet meer bedragen dan de belasting Staat met betrekking tot het netto bedrag van de in artikel 30, 1°, bedoelde bezoldigingen die overeenkomstig artikel 130 zijn belast, andere dan de vergoedingen verkregen tot volledig of gedeeltelijk herstel van een tijdelijke derving van bezoldigingen.
De belastingvermindering is niet van toepassing op het overwerk:
a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°;
b) waarvoor de belasting op de bezoldiging die erop betrekking heeft, wordt verminderd bij toepassing van de artikelen 155 of 156.
```

### income-tax-code-art-154bis-income-2027 p-35121709d459f320b5bdbdd0 (cited by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
Art. 154bis, achtste lid, c) (ingevoegd), treedt in werking op 31.12.2026 en is van toepassing op de overuren die vanaf 01.01.2027 worden gepresteerd (art. 52 en 54, 1ste en 2de lid, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
Er wordt een belastingvermindering verleend aan de werknemers die gedurende het belastbare tijdperk overwerk hebben gepresteerd dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een overwerktoeslag en die:
- hetzij onderworpen zijn aan de arbeidswet van 16 maart 1971 en die tewerkgesteld zijn door een werkgever onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door één van de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus, de naamloze vennootschap van publiek recht bpost, de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel;
- hetzij als de contractuele of statutaire werknemers tewerkgesteld zijn door de naamloze vennootschap van publiek recht HR Rail
- hetzij als uitzendkrachten tewerkgesteld zijn en ter beschikking worden gesteld van de in het eerste streepje bedoelde werkgevers.
De belastingvermindering is gelijk aan 24,75 % van het totaal van de berekeningsgrondslagen voor de overwerktoeslag betreffende de uren die de werknemer tijdens het belastbare tijdperk als overwerk heeft gepresteerd. Indien meer dan 180 uren als overwerk zijn gepresteerd, wordt dat totaal slechts in aanmerking genomen ten belope van een deel dat wordt bepaald door de verhouding tussen, eensdeels, 180 uren en, anderdeels, het totaal van de uren die als overwerk zijn gepresteerd.
Het in het tweede lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren en waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat die werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en in de mate dat die werknemers en uitzendkrachten daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens de overuren die voor die werkgevers worden gepresteerd. De Koning kan de nadere regels bepalen voor de toepassing van dit lid.
Het in het tweede lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 360 uren voor de werknemers en de uitzendkrachten die respectievelijk tewerkgesteld zijn bij of ter beschikking gesteld zijn van werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het tweede lid bedoelde percentage verhogen tot maximaal:
- 66,81 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 57,75 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een ontwerp van wet indienen tot bekrachtiging van de ter uitvoering van het zesde lid genomen besluiten. Deze besluiten houden op uitwerking te hebben indien ze niet bij wet zijn bekrachtigd binnen twaalf maanden na de datum van de bekendmaking ervan in het Belgisch Staatsblad. De bekrachtiging heeft uitwerking vanaf die datum. Bij gebreke van deze bekrachtiging binnen de voormelde termijn worden de besluiten geacht nooit uitwerking te hebben gehad.
De belastingvermindering mag evenwel niet meer bedragen dan de belasting Staat met betrekking tot het netto bedrag van de in artikel 30, 1°, bedoelde bezoldigingen die overeenkomstig artikel 130 zijn belast, andere dan de vergoedingen verkregen tot volledig of gedeeltelijk herstel van een tijdelijke derving van bezoldigingen.
De belastingvermindering is niet van toepassing op het overwerk:
a) dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°;
b) waarvoor de belasting op de bezoldiging die erop betrekking heeft, wordt verminderd bij toepassing van de artikelen 155 of 156.
c) dat in aanmerking komt voor de toepassing van artikel 171, 1°, e) of k).
```

### programme-act-2025-07-18 p-3d67c113b833c52aaa9f906d (context by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
Art. 63. In boek II, titel X, van het Wetboek diverse rechten en taksen wordt een artikel 201/9/6 ingevoegd, luidende:
"Art. 201/9/6. § 1. Voor de toepassing van dit artikel, wordt verstaan onder:
1° omzetting: de omzetting van financiële instrumenten die zijn ingeschreven op een effectenrekening naar financiële instrumenten die niet zijn ingeschreven op een dergelijke rekening, met behoud van alle andere kenmerken van het financieel instrument, voor zover dat onmiddellijk voor deze omzetting, de totale waarde van de belastbare financiële instrumenten op de betreffende rekening meer bedraagt dan 1.000.000 euro;
2° overdracht: de overdracht, naar een of meer effectenrekeningen, van een deel van de belastbare financiële instrumenten ingeschreven op een effectenrekening waarop, onmiddellijk voor deze overdracht, dergelijke instrumenten zijn ingeschreven voor een waarde van meer dan 1.000.000 euro, op voorwaarde dat:
a) de titularis van de betrokken rekeningen dezelfde is; of
b) de titularis van de rekening vanaf dewelke de overdracht wordt gedaan mede-titularis is van de rekening naar dewelke de overdracht wordt gedaan.
Uiterlijk op de laatste dag van de maand die volgt op het einde van de referentieperiode geeft de Belgische tussenpersoon of de aansprakelijke vertegenwoordiger kennis aan de administratie die belast is met de vestiging van de taksen bepaald in Boek II van elke omzetting en elke overdracht bedoeld in het eerste lid, 1° en 2°, die tijdens deze referentieperiode hebben plaatsgevonden.
Wanneer het gaat om een effectenrekening die in het buitenland wordt aangehouden en waarvoor geen aansprakelijke vertegenwoordiger is aangeduid, rust de verplichting tot kennisgeving aan de administratie, bedoeld in het tweede lid, op de titularis van de rekening.
Wordt bestraft met een boete, gaande van 250 tot 2.500 euro, volgens een schaal waarvan de trappen door de Koning worden vastgelegd, het ontbreken van de kennisgeving bedoeld in het tweede en het derde lid evenals een laattijdige, onnauwkeurige of onvolledige kennisgeving.
Bij ontstentenis van kwade trouw is er geen boete verschuldigd.
§ 2. Voor de toepassing van deze taks en om een heffing overeenkomstig het doel van de wet toe te laten kunnen, wat de titularis betreft, de omzetting en de overdracht aan de administratie niet worden tegengeworpen behalve indien de titularis bewijst dat ze hoofdzakelijk verantwoord zijn door een ander motief dan het ontwijken van de taks.
De titularis is de taks verschuldigd onder aftrek van het bedrag dat de Belgische tussenpersoon of de aansprakelijke vertegenwoordiger moet inhouden, aangeven en betalen.
De bepalingen van artikel 201/9/3 zijn van toepassing op de titularis bedoeld in het tweede lid.
§ 3. De Koning bepaalt de nadere regels van de kennisgevingsverplichtingen bedoeld in paragraaf 1.
De Koning kan in het bijzonder de vermelding voorschrijven van het identificatienummer van een natuurlijke persoon in het Rijksregister van de natuurlijke personen of in de registers van de Kruispuntbank van de sociale zekerheid wanneer deze natuurlijke persoon titularis of mede-titularis is van een effectenrekening die betrokken is bij een omzetting of een overdracht.".
```

### programme-act-2025-07-18 p-8f51c4d254188891ed8d1d75 (cited by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
Art. 64. Dit hoofdstuk treedt in werking op de dag van de bekendmaking van deze wet in het Belgisch Staatsblad.
Evenwel moet de informatieverplichting bedoeld in artikel 201/9/6, § 1, tweede lid, van het Wetboek diverse rechten en taksen uiterlijk op 31 december 2025 voor het eerst worden uitgevoerd.
HOOFDSTUK 9. - VERLENGING VAN DE BESTAANDE REGELINGEN INZAKE OVERWERK
Afdeling 1. - Wijzigingen van het Wetboek van de inkomstenbelastingen 1992 inzake overwerk met overwerktoeslag
```

### programme-act-2025-07-18 p-980a8e01e7306a54855f5784 (cited by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
Art. 65. In artikel 154bis, derde lid, van het Wetboek van de inkomstenbelastingen 1992, ingevoegd bij de wet van 23 maart 2019 en gewijzigd bij de wetten van 12 december 2021 en 31 juli 2023, worden de volgende wijzigingen aangebracht:
1° de woorden "2024 en 2025" worden vervangen door de woorden "2024, 2025 en 2026";
2° de woorden "en voor het aanslagjaar 2026 voor zover zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 januari 2025 tot en met 30 juni 2025" worden opgeheven.
```

### programme-act-2025-07-18 p-ff31efde1626f3f3401068be (cited by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
Art. 66. In artikel 275.1, zevende lid, van hetzelfde Wetboek, ingevoegd bij de wet van 23 maart 2019 en gewijzigd bij de wetten van 12 december 2021 en 31 juli 2023, worden de volgende wijzigingen aangebracht:
1° de woorden "31 december 2024" worden vervangen door de woorden "31 december 2025";
2° de woorden "en voor de bezoldigingen die in 2025 worden betaald of toegekend, voor zover dat zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk in de periode van 1 januari 2025 tot en met 30 juni 2025 worden gepresteerd" worden opgeheven.
Afdeling 2. - Wijzigingen van de wet van 31 juli 2023 tot uitvoering van het afsprakenkader in het kader van de interprofessionele onderhandelingen voor de periode 2023-2024 inzake de relance-uren
```

### programme-act-2025-07-18 p-a8497067759df0dfcd9fa88f (context by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
Art. 67. In artikel 2, §§ 1 tot 3, van de wet van 31 juli 2023 tot uitvoering van het afsprakenkader in het kader van de interprofessionele onderhandelingen voor de periode 2023-2024, worden de woorden "30 juni 2025" telkens vervangen door de woorden "31 december 2025".
```

### programme-act-2025-07-18 p-afcde47aa5ecb7c400c805c6 (context by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
Art. 68. In artikel 9, § 1, eerste lid, van dezelfde wet, worden in de bepaling onder 3° de woorden "30 juni 2025" vervangen door de woorden "31 december 2025".
Afdeling 3. - Inwerkingtreding
```

### programme-act-2025-07-18 p-811de9cd5127e512dff09065 (cited by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
Art. 69. Dit hoofdstuk heeft uitwerking met ingang van 1 juli 2025.
TITEL 3. - VOLKSGEZONDHEID
ENIG HOOFDSTUK. ETHISCHE COMITES
```

### programme-act-2025-07-18 p-08acbc123e5fd3613dc8e95c (context by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
Art. 70. In artikel 14/18, § 1, eerste lid, van de wet van 20 juli 2006 betreffende de oprichting en de werking van het Federaal Agentschap voor Geneesmiddelen en Gezondheidsproducten, ingevoegd bij de wet van 11 maart 2018, worden de woorden "en 14/14" vervangen door de woorden ", 14/14 en 14/28".
```

### income-tax-code-art-275-1-historical p-b1ca695592cb0ae9d1e9a940 (context by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
Art. 2751, zesde lid, en zevende lid (opgeheven), en achtste lid, dat zevende lid wordt (vervangen), en negende lid, dat achtste lid wordt, en tiende lid, dat negende lid wordt, heeft uitwerking op 01.01.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 48 en 49, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
De in het tweede lid omschreven werkgevers die bezoldigingen betalen of toekennen die betrekking hebben op door de werknemer gepresteerd overwerk, en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die bezoldigingen, worden ervan vrijgesteld een deel van de bedrijfsvoorheffing die verschuldigd is op de belastbare bezoldigingen waarin de bezoldigingen zijn begrepen die betrekking hebben op door de werknemer gepresteerd overwerk dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een wettelijke overwerktoeslag, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden.
De bepalingen van dit artikel zijn van toepassing op:
- werkgevers onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités wat de werknemers betreft die zijn onderworpen aan de arbeidswet van 16 maart 1971 en die vallen onder categorie 1 zoals bedoeld in artikel 330 van de programmawet van 24 december 2002;
- de ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van in het eerste streepje bedoelde ondernemingen voorzover de uitzendkrachten worden tewerkgesteld in de functie van een werknemer van categorie 1 en voorzover zij overwerk presteren;
- de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
- de naamloze vennootschap van publiek recht HR Rail met uitzondering van het door haar ter beschikking gesteld personeel aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening.
De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage verhogen tot maximaal:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de in uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen de 12 maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 180 uren die hij als overwerk presteert.
(...)
Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren overwerk:
- voor de werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd;
- voor de ondernemingen die erkend zijn voor uitzendarbeid op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de uitzendkrachten die ter beschikking zijn gesteld van de in het eerste streepje bedoelde werkgevers en die daadwerkelijk de in het eerste streepje bedoelde wegenwerken of spoorwegwerken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd.
Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf en voor de ondernemingen die erkend zijn voor uitzendarbeid voor de uitzendkrachten die ter beschikking gesteld zijn aan de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers in hoofde van wie de vrijstelling wordt gevraagd overwerk hebben gepresteerd dat overeenkomstig het eerste lid recht geeft op een wettelijke overwerktoeslag tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs. De Koning kan eveneens de nadere modaliteiten bepalen voor de toepassing van het zevende lid.
De vrijstelling van doorstorting van de bedrijfsvoorheffing is niet van toepassing op het overwerk dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 30°.
```

### income-tax-code-art-275-1-historical p-0550529dd339d4094583f07d (cited by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29; excerpt; retrieve the complete passage with source.passages)

```text
Art. 2751, zevende lid, is van toepassing vanaf 01.07.2025 (art. 66 en 69; progW 18.07.2025; B.S. 29.07.2025; Numac: 2025005578)
De in het tweede lid omschreven werkgevers die bezoldigingen betalen of toekennen die betrekking hebben op door de werknemer gepresteerd overwerk, en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die bezoldigingen, worden ervan vrijgesteld een deel van de bedrijfsvoorheffing die verschuldigd is op de belastbare bezoldigingen waarin de bezoldigingen zijn begrepen die betrekking hebben op door de werknemer gepresteerd overwerk dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een wettelijke overwerktoeslag, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden.
De bepalingen van dit artikel zijn van toepassing op:
- werkgevers onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités wat de werknemers betreft die zijn onderworpen aan de arbeidswet van 16 maart 1971 en die vallen onder categorie 1 zoals bedoeld in artikel 330 van de programmawet van 24 december 2002;
- de ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van in het eerste streepje bedoelde ondernemingen voorzover de uitzendkracht
[... 1290 characters]
g van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen de 12 maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 130 uren die hij als overwerk presteert.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de bezoldigingen die vanaf 1 januari 2019 tot en met 31 december 2020 en vanaf 1 januari 2022 tot en met 31 december 2025 worden betaald of toegekend. Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor de bezoldigingen die in 2021 worden betaald of toegekend voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021 (...). Om te bepalen of het om de eerste 180 uren gaat die als overwerk worden gepresteerd in 2021, worden voor de uren overwerk gepresteerd in de periode van 1 januari 2021 tot 30 juni 2021 voor maximum 130 uren in rekening gebracht.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot:
- 180 uren voor de werkgevers die werken in onroerende staat verrichten op voorwaarde dat deze werkgevers gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem;
- 280 uren voor de werkgevers die hoofdzakelijk wegenwerken uitvoeren, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken en voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk wegenwerken of spoorwegwerken waarvoor de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd De Koning kan de nadere modaliteiten bepalen voor de toepassing van dit streepje.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers in hoofde van wie de vrijstelling wordt gevraagd overwerk hebben gepresteerd dat overeenkomstig het eerste lid recht geeft op een wettelijke overwerktoeslag tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
De vrijstelling van doorstorting van de bedrijfsvoorheffing is niet van toepassing op het overwerk dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 30°.
```

### income-tax-code-art-275-1-historical p-328394a86a3ae9478b4af5b5 (cited by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29; excerpt; retrieve the complete passage with source.passages)

```text
Art. 2751, achtste lid (vervangen), treedt in werking op de eerste dag van de maand die volgt op de maand waarin de wet in het Belgisch Staatsblad wordt bekendgemaakt en is van toepassing op het overwerk dat vanaf die datum wordt gepresteerd (01.06.2024) (art. 66 en 67, W 12.05.2024 - B.S. 29.05.2024; Numac: 2024004641)
De in het tweede lid omschreven werkgevers die bezoldigingen betalen of toekennen die betrekking hebben op door de werknemer gepresteerd overwerk, en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die bezoldigingen, worden ervan vrijgesteld een deel van de bedrijfsvoorheffing die verschuldigd is op de belastbare bezoldigingen waarin de bezoldigingen zijn begrepen die betrekking hebben op door de werknemer gepresteerd overwerk dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een wettelijke overwerktoeslag, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden.
De bepalingen van dit artikel zijn van toepassing op:
- werkgevers onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités wat de werknemers betreft die zijn onderworpen aan de arbeidswet van 16 maart 1971 en die vallen onder categorie 1 zoals bedoeld in artikel 330 van de programmawet van 24 december 2002;
- de ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van in het eerste streepje bedoelde ondernemingen voorzover de uitzendkrachten worden tewerkgesteld in de fu
[... 4831 characters after]
```

### income-tax-code-art-275-1-historical p-4123cde08d7215830c475750 (context by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
Art. 2751, zevende lid, treedt in werking op 01.07.2023 en is van toepassing op de bezoldigingen die vanaf die datum worden betaald of toegekend (art. 7 en 8, W 31.07.2023; B.S. 05.09.2023; Numac: 2023044881)
De in het tweede lid omschreven werkgevers die bezoldigingen betalen of toekennen die betrekking hebben op door de werknemer gepresteerd overwerk, en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die bezoldigingen, worden ervan vrijgesteld een deel van de bedrijfsvoorheffing die verschuldigd is op de belastbare bezoldigingen waarin de bezoldigingen zijn begrepen die betrekking hebben op door de werknemer gepresteerd overwerk dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een wettelijke overwerktoeslag, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden.
De bepalingen van dit artikel zijn van toepassing op:
- werkgevers onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités wat de werknemers betreft die zijn onderworpen aan de arbeidswet van 16 maart 1971 en die vallen onder categorie 1 zoals bedoeld in artikel 330 van de programmawet van 24 december 2002;
- de ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van in het eerste streepje bedoelde ondernemingen voorzover de uitzendkrachten worden tewerkgesteld in de functie van een werknemer van categorie 1 en voorzover zij overwerk presteren;
- de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
- de naamloze vennootschap van publiek recht HR Rail met uitzondering van het door haar ter beschikking gesteld personeel aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening.
De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage verhogen tot maximaal:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de in uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen de 12 maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 130 uren die hij als overwerk presteert.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de bezoldigingen die vanaf 1 januari 2019 tot en met 31 december 2020 en vanaf 1 januari 2022 tot en met 31 december 2024 worden betaald of toegekend. Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt eveneens opgetrokken tot 180 uren voor de bezoldigingen die in 2021 worden betaald of toegekend voor zover dat die bijkomende 50 uren overwerk worden gepresteerd in de periode van 1 juli 2021 tot en met 31 december 2021 en voor de bezoldigingen die in 2025 worden betaald of toegekend, voor zover dat zowel het basiscontingent van 130 uren als die bijkomende 50 uren overwerk in de periode van 1 januari 2025 tot en met 30 juni 2025 worden gepresteerd. Om te bepalen of het om de eerste 180 uren gaat die als overwerk worden gepresteerd in 2021, worden voor de uren overwerk gepresteerd in de periode van 1 januari 2021 tot 30 juni 2021 voor maximum 130 uren in rekening gebracht.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 180 uren voor de werkgevers die werken in onroerende staat verrichten op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem.
Het in het zesde lid bepaalde maximum van 130 uren overwerk wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf of onder het paritair comité voor de uitzendarbeid indien de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers in hoofde van wie de vrijstelling wordt gevraagd overwerk hebben gepresteerd dat overeenkomstig het eerste lid recht geeft op een wettelijke overwerktoeslag tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
De vrijstelling van doorstorting van de bedrijfsvoorheffing is niet van toepassing op het overwerk dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 30°.
```

### income-tax-code-art-275-1-income-2026 p-0c61dd0d642cda39f6a10ef7 (context by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
Art. 2751, elfde lid, treedt in werking op 01.04.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 45 en 46, 1ste lid, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
```

### income-tax-code-art-275-1-income-2026 p-7be0f569a2c820eb982d6790 (cited by lk-d4b2a9d3-7ab1-47fa-b89a-aa141d232b29)

```text
Art. 2751, zesde lid, en zevende lid (opgeheven), en achtste lid, dat zevende lid wordt (vervangen), en negende lid, dat achtste lid wordt, en tiende lid, dat negende lid wordt, heeft uitwerking op 01.01.2026 en is van toepassing op de overuren die vanaf die datum worden gepresteerd (art. 48 en 49, W 15.07.2026 - B.S. 29.07.2026; Numac: 2026005724)
De in het tweede lid omschreven werkgevers die bezoldigingen betalen of toekennen die betrekking hebben op door de werknemer gepresteerd overwerk, en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die bezoldigingen, worden ervan vrijgesteld een deel van de bedrijfsvoorheffing die verschuldigd is op de belastbare bezoldigingen waarin de bezoldigingen zijn begrepen die betrekking hebben op door de werknemer gepresteerd overwerk dat, overeenkomstig artikel 29 van de arbeidswet van 16 maart 1971 of artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, recht geeft op een wettelijke overwerktoeslag, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen wordt ingehouden.
De bepalingen van dit artikel zijn van toepassing op:
- werkgevers onderworpen aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités wat de werknemers betreft die zijn onderworpen aan de arbeidswet van 16 maart 1971 en die vallen onder categorie 1 zoals bedoeld in artikel 330 van de programmawet van 24 december 2002;
- de ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van in het eerste streepje bedoelde ondernemingen voorzover de uitzendkrachten worden tewerkgesteld in de functie van een werknemer van categorie 1 en voorzover zij overwerk presteren;
- de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
- de naamloze vennootschap van publiek recht HR Rail met uitzondering van het door haar ter beschikking gesteld personeel aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening.
De niet te storten bedrijfsvoorheffing bedraagt 24,75 % van het bruto bedrag van de bezoldigingen dat als berekeningsgrondslag heeft gediend voor de berekening van de overwerktoeslag.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in het derde lid bedoelde percentage verhogen tot maximaal:
- 32,19 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 20 % van toepassing is;
- 41,25 % voor een gepresteerd uur waarop een wettelijke overwerktoeslag van 50 of 100 % van toepassing is.
De Koning zal bij de Kamer van volksvertegenwoordigers, onmiddellijk indien ze in zitting is, zo niet bij de opening van de eerstvolgende zitting, een wetsontwerp indienen tot bekrachtiging van de in uitvoering van het vorige lid genomen besluiten. Deze besluiten worden geacht geen uitwerking te hebben gehad indien ze niet bij wet zijn bekrachtigd binnen de 12 maanden na de datum van hun bekendmaking in het Belgisch Staatsblad.
De vrijstelling geldt per jaar en per werknemer slechts voor de eerste 180 uren die hij als overwerk presteert.
(...)
Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 280 uren overwerk:
- voor de werkgevers die hoofdzakelijk wegenwerken, met uitsluiting van het aanleggen van ondergrondse leidingen en kabels, of spoorwegwerken uitvoeren waarvoor de overheid rechtstreeks of onrechtstreeks oplegt om in het weekend, op feestdagen of 's nachts te werken, op voorwaarde dat zij gebruik maken van een in hoofdstuk V, afdeling 4, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk bedoeld elektronisch aanwezigheidsregistratiesysteem en op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de werknemers die daadwerkelijk deze wegenwerken of spoorwegwerken hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd;
- voor de ondernemingen die erkend zijn voor uitzendarbeid op voorwaarde dat het verhoogde maximum enkel wordt toegepast voor de uitzendkrachten die ter beschikking zijn gesteld van de in het eerste streepje bedoelde werkgevers en die daadwerkelijk de in het eerste streepje bedoelde wegenwerken of spoorwegwerken, hebben uitgevoerd tijdens alle overuren waarvoor de vrijstelling wordt gevraagd.
Het in het zesde lid bepaalde maximum van 180 uren overwerk wordt opgetrokken tot 360 uren voor de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf en voor de ondernemingen die erkend zijn voor uitzendarbeid voor de uitzendkrachten die ter beschikking gesteld zijn aan de werkgevers die ressorteren onder het paritair comité voor het hotelbedrijf.
Om de in het eerste lid bedoelde vrijstelling van storting van de bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers in hoofde van wie de vrijstelling wordt gevraagd overwerk hebben gepresteerd dat overeenkomstig het eerste lid recht geeft op een wettelijke overwerktoeslag tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs. De Koning kan eveneens de nadere modaliteiten bepalen voor de toepassing van het zevende lid.
De vrijstelling van doorstorting van de bedrijfsvoorheffing is niet van toepassing op het overwerk dat in aanmerking komt voor de toepassing van artikel 38, § 1, eerste lid, 29°/1 en 30°.
```

### fedris-terminology-accidents-at-work p-a245fe8636442d9884cf80fe (context by lk-ee4c6b3b-839b-46bb-a9d9-9124ea728e5e)

```text
Zie ook
Arbeidsongevallenwet van 10.04.1971 (pdf ), art. 35 en volgende voor meer uitleg over het begrip loon
Rechtspraak in verband met het basisloon
```

### fedris-terminology-accidents-at-work p-b7d56900a2caa83712689200 (cited by lk-ee4c6b3b-839b-46bb-a9d9-9124ea728e5e)

```text
Minimum- en maximumbedrag van het basisloon
De arbeidsongevallenwet bepaalt een minimumbasisloon en een maximumbasisloon.
Deze grenzen hebben betrekking op het loon dat als basis dient voor de berekening van vergoedingen en renten.
Het maximumbasisloon bepaalt het hoogste loonbedrag dat in aanmerking wordt genomen voor de berekening. Het gedeelte van het loon dat boven deze grens ligt, wordt niet meegerekend.
Het minimumbasisloon is een technische ondergrens binnen de arbeidsongevallenwet. Het bepaalt hoe laag het loon mag zijn dat als berekeningsbasis dient, maar staat niet los van andere geldende minimumlonen.
In de praktijk mag het basisloon:
niet hoger zijn dan het wettelijk vastgelegde maximumbasisloon;
niet lager zijn dan de geldende minimumlonen die voortvloeien uit collectieve arbeidsovereenkomsten (CAO’s);
en in geen geval lager zijn dan het gewaarborgd gemiddeld minimummaandinkomen (GGMMI), dat de absolute ondergrens vormt.
De bedragen van het minimum- en maximumbasisloon zijn gekoppeld aan het indexcijfer van de consumptieprijzen en worden automatisch aangepast.
Voor arbeidsongevallen en beroepsziekten vanaf maximumbasisloon minimumbasisloon
01.01.2026 58 096,10 € 8 666,78 €
01.01.2025 55 841,37 € 8 330,42 €
01.01.2024 54 743,48 € 8 166,64 €
01.01.2023 53 087,42 € 8 006,70 €
01.01.2022 48 084,06 € 7 252,09 €
01.01.2021 45 711,80 € 6 970,14 €
01.01.2020 44 817,89 € 6 833,84 €
01.01.2019 44 330,26 € 6 833,84 €
01.01.2018 43 460,34 € 6 699,73 €
```

### fedris-terminology-accidents-at-work p-0a4edefe6c0a4fb39cb28fc0 (context by lk-ee4c6b3b-839b-46bb-a9d9-9124ea728e5e)

```text
01.01.2017 42 270,08 € 6 568,38 €
01.01.2016 41 442,43 € 6 439,20 €
01.01.2015 40 927,18 € 6 439,20 €
01.01.2014 40 927,18 € 6 439,20 €
01.01.2013 40 927,18 € 6 439,20 €
01.01.2012 38 564,91 € 6 188,85 €
01.01.2011 (Arbeidsongevallen) 37 545,92 € 6 067,83 €
01.01.2011 (Beroepsziekten) 37.808,74 € 6 067,83 €
01.01.2010 36 809,73 € 5 948,76 €
01.01.2009 36 809,73 € 5 948,76 €
01.01.2008 35 099,83 € 5 717,93 €
01.01.2007 34 411,60 € 5 605,69 €
01.01.2006 33 403,08 € 5 495,89 €
01.01.2005 32 748,12 € 5 388,04 €
01.09.2004 31 578,00 € 5 282,14 €
01.01.2004 26 410,73 € 5 282,14 €
01.01.2003 25 893,45 € 5 178,69 €
01.01.2002 25 386,29 € 5 077,25 €
01.01.2001 24 888,76 € 4 977,75 €
01.01.2000 24 400,16 € 4 880,03 €
```

### cao-deposit-notice-2026-08-17 p-f7d165ce44d538b48e9cf3da (context by lk-f03b1fce-9a65-45ad-9750-6da2b02b4870)

```text
- registratienummer : 200898/CO/2010000.
PARITAIR SUBCOMITE VOOR DE PANNENBAKKERIJEN
Collectieve arbeidsovereenkomst gesloten op 05/02/2026, neergelegd op 11/02/2026 en geregistreerd op 16/07/2026.
- onderwerp : arbeidsvoorwaarden
- geldigheidsduur : van 01/01/2025 tot 31/12/2026
- registratienummer : 200899/CO/1130400.
PARITAIR COMITE VOOR DE GEZONDHEIDSINRICHTINGEN EN -DIENSTEN
Collectieve arbeidsovereenkomst gesloten op 29/06/2026, neergelegd op 02/07/2026 en geregistreerd op 16/07/2026.
- toepassingsgebied :
- werknemers in het bezit van een diploma bachelor medische technologie van de ondernemingen in de bedrijfstak van de tandprothese
- onderwerp : Wijziging van de cao van 8 november 2021 tot vaststelling van de arbeids- en beloningsvoorwaarden voor de ondernemingen in de bedrijfstak van de tandprothesen
- wijziging van overeenkomst nummer 171601 van 08/11/2021
- geldigheidsduur : m.i.v. 01/07/2026, voor onbepaalde duur
- registratienummer : 200900/CO/3300000.
PARITAIR COMITE VOOR DE GEZONDHEIDSINRICHTINGEN EN -DIENSTEN
Collectieve arbeidsovereenkomst gesloten op 29/06/2026, neergelegd op 02/07/2026 en geregistreerd op 16/07/2026.
- toepassingsgebied :
- ondernemingen uit de bedrijfstak van de tandprothese
- onderwerp : Overplaatsing van de zetel van het fonds voor bestaanszekerheid genaamd 'Sociaal Fonds voor de dentaaltechniek'
- wijziging van overeenkomst nummer 122626 van 12/05/2014
```

### circular-2020-c-38-withholding-exemption-construction-teams p-58148b924d12bd322ea905a8 (context by lk-f8e1751c-6f67-4cce-9523-082ce148c825)

```text
11. Kan de werkgever deze steunmaatregel toepassen op de studenten en leerlingen in een alternerende opleiding die deel uitmaken van de ploeg?
Wanneer de werkgever aan een student (6) of leerling in een alternerende opleiding (7) een bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage van minstens 13,75 euro (voor indexering) betaalt of toekent, kan hij de steunmaatregel op hun bezoldigingen toepassen voor zover ze deel uitmaken van een ploeg van minstens twee andere personen die geen studenten of leerlingen in een alternerende opleiding zijn.
(6) Als bedoeld in titel VII van de wet van 03.07.1978 betreffende de arbeidsovereenkomsten.
(7) Als bedoeld in artikel 1bis van het koninklijk besluit van 28.11.1969 tot uitvoering van de wet van 27.06.1969 tot herziening van de besluitwet van 28.12.1944 betreffende de maatschappelijke zekerheid der arbeiders.
Concreet betekent dit dat er in twee stappen gewerkt wordt. In de eerste stap wordt nagegaan of er sprake is van een ploeg van minstens twee personen zonder rekening te houden met studenten en leerlingen in een alternerende opleiding.
Indien er sprake is van een ploeg, kan overgegaan worden naar de tweede stap: op wie mag deze steunmaatregel worden toegepast. De steunmaatregel mag toegepast worden op alle werknemers van de ploeg, met inbegrip van de studenten en leerlingen in een alternerende opleiding van wie het bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage minstens 13,75 euro (voor indexering) bedraagt.
Voorbeeld 1
De ploeg bestaat uit een werknemer A met een bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van 15,00 euro, een werknemer B met hetzelfde bruto-uurloon en een student C met een bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van 10,00 euro. De ploeg verricht werken in onroerende staat op locatie.
In de veronderstelling dat aan alle andere voorwaarden voldaan is, vormen de werknemers A en B een ploeg van minstens 2 personen. Student C wordt buiten beschouwing gelaten, alhoewel hij tot de ploeg behoort.
De vrijstelling van doorstorting van de bedrijfsvoorheffing geldt voor de bezoldigingen van de werknemers A en B. Deze vrijstelling kan niet worden toegepast op de bezoldigingen van student C, vermits zijn uurloon minder dan 13,75 euro bedraagt.
Voorbeeld 2
De ploeg bestaat uit een werknemer A met een bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van 15,00 euro, een werknemer B met hetzelfde bruto-uurloon en een student C met een bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van 14,00 euro. De ploeg verricht werken in onroerende staat op locatie.
In de veronderstelling dat aan alle andere voorwaarden voldaan is, vormen de werknemers A en B een ploeg van minstens 2 personen. Student C wordt buiten beschouwing gelaten, alhoewel hij tot de ploeg behoort.
De vrijstelling van doorstorting van de bedrijfsvoorheffing geldt zowel voor de bezoldigingen van de werknemers A en B als voor de bezoldigingen van student C. Het bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, bedraagt zowel de werknemers A en B als de student C immers minstens 13,75 euro.
Voorbeeld 3
De ploeg bestaat uit een werknemer A met een bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van 15,00 euro, en een student B met een bruto-uurloon voor inhouding van de persoonlijke sociale zekerheidsbijdrage, van 14,00 euro. De ploeg verricht werken in onroerende staat op locatie.
Aangezien de ploeg slechts bestaat uit één werknemer is niet voldaan aan één van de voorwaarden om te kunnen spreken van een onderneming waarin ploegenarbeid wordt verricht.
Bijgevolg kan de werkgever deze vrijstelling van doorstorting van de bedrijfsvoorheffing niet toepassen, noch op de bezoldigingen van werknemer A, noch op de bezoldigingen van student B.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-47ba75e2fcb0b5b5a7c9aba1 (context by lk-f8e1751c-6f67-4cce-9523-082ce148c825)

```text
12. Wanneer verrichten ploegen werken in onroerende staat 'op locatie'?
De werken in onroerende staat uitgevoerd op de hoofdzetel of een vestigingseenheid van de werkgever door een ploeg die daar gewoonlijk werkt, zijn niet uitgevoerd op locatie.
De werken in onroerende staat uitgevoerd door een ploeg op een werf bij een klant van de werkgever zijn wel uitgevoerd op locatie.
Het voorgaande wordt geïllustreerd aan de hand van enkele voorbeelden.
Voorbeeld 1
Een werkgever/onderneming actief in de bouwsector heeft een ploeg van 5 werknemers tewerkgesteld op een werf van haar klant waar deze ploeg werken in onroerende staat uitvoert.
In dit voorbeeld verricht de ploeg werken in onroerende staat op locatie.
Voorbeeld 2
Een werkgever/onderneming stelt in haar fabriek een onderhoudsploeg van 4 werknemers tewerk. Deze onderhoudsploeg werkt gewoonlijk in deze fabriek. Het werk verricht door deze onderhoudsploeg beantwoordt aan de definitie van werken in onroerende staat in de mate dat deze diensten betrekking hebben op bijvoorbeeld de muren, de ramen, de plafonds en de vloeren van de fabriek. In de mate dat de onderhouds- en reinigingswerken evenwel betrekking hebben op andere goederen, zoals bijvoorbeeld meubelen, zijn ze geen werk in onroerende staat (zie ook FAQ 5).
In dit voorbeeld werkt de onderhoudsploeg niet op locatie.
Voorbeeld 3
Een werkgever/onderneming actief in de onderhoudssector organiseert het onderhoudswerk in ploegen van minstens 2 werknemers. Deze ploegen verrichten onderhoudswerkzaamheden zowel in de onderneming zelf als bij klanten van die onderneming. Die onderhoudswerken voldoen aan de definitie van 'werken in onroerende staat'.
In dit voorbeeld zijn de onderhoudswerkzaamheden die de ploeg bij de klanten verricht, werken in onroerende staat op locatie.
Voorbeeld 4
Een werkgever/gemeente heeft een groendienst die verantwoordelijk is voor het onderhoud van het groen en de infrastructuur op de begraafplaatsen, de gemeenteschool, het gemeentemuseum en de gemeentelijke kinderopvang. De groendienst organiseert haar werk in ploegen bestaande uit 3 medewerkers die werken in onroerende staat op de hierboven vermelde plaatsen uitvoeren. Deze medewerkers vertrekken 's ochtends vanuit het magazijn van de groendienst.
In dit voorbeeld verrichten de ploegen werken in onroerende staat op locatie.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-3283763616e650de594f425d (cited by lk-f8e1751c-6f67-4cce-9523-082ce148c825)

```text
13. Is de één derde-norm van toepassing op deze steunmaatregel?
Ja. De één derde-norm is van toepassing op deze steunmaatregel.
Dit betekent dus dat deze vrijstelling van doorstorting van de bedrijfsvoorheffing, enkel wordt toegekend aan werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand tenminste één derde van hun arbeidstijd in ploegenarbeid werken in onroerende staat op locatie verrichten.
Meer uitleg over de één derde-norm vindt u in de FAQ hierover op Fisconetplus.
```

### circular-2020-c-38-withholding-exemption-construction-teams p-8d20b50cacc897b59edaa19f (context by lk-f8e1751c-6f67-4cce-9523-082ce148c825)

```text
14. Mag voor de bepaling van de één derde-norm zowel rekening gehouden worden met de arbeidstijd waarin de werknemer in ploegenarbeid werken in onroerende staat heeft verricht op locatie, als met de arbeidstijd waarin de werknemer in ploegen- en nachtarbeid werd tewerkgesteld overeenkomstig de 'klassieke' definitie van onderneming waar ploegen- of nachtarbeid wordt verricht of in een volcontinu arbeidssysteem werd tewerkgesteld?
Neen.
Indien de werkgever aanspraak wenst te maken op de 'klassieke' vrijstelling van doorstorting van de bedrijfsvoorheffing voor ploegen- of nachtarbeid of op de 'verhoogde' vrijstelling van doorstorting van de bedrijfsvoorheffing voor een volcontinu arbeidssysteem, dan moet de werknemer tenminste één derde van zijn arbeidstijd in ploegen- of nachtarbeid ('klassieke' vrijstelling) zijn tewerkgesteld, of in een volcontinu arbeidssysteem ('verhoogde' vrijstelling).
Indien de werkgever aanspraak wenst te maken op de 'specifieke' vrijstelling van doorstorting van de bedrijfsvoorheffing voor ondernemingen die werken in onroerende staat, in ploegenarbeid op locatie verrichten, dan moet de werknemer tenminste één derde van zijn arbeidstijd in ploegenarbeid werken in onroerende staat op locatie verrichten.
```

### income-tax-code-art-275-5-income-2022 p-b6a18067a114c33bf0161af8 (cited by lk-f8e1751c-6f67-4cce-9523-082ce148c825)

```text
Art. 2755, § 5, eerste, derde, vierde, zesde (invoeging) en tiende lid, is van toepassing 10 dagen na publicatie van de wet in het Belgisch Staatsblad (10.12.2022) (art. 50, W 20.11.2022 - B.S. 30.11.2022; Numac: 2022034191; erratum B.S. 05.12.2022)
```

### income-tax-code-art-275-5-income-2022 p-98597c50c724db335fe998b3 (context by lk-f8e1751c-6f67-4cce-9523-082ce148c825)

```text
Art. 2755, § 1, § 2, § 3, tweede lid en nieuw derde lid, § 4, zesde lid en nieuw achtste lid, § 5, eerste lid, tweede streepje, zesde lid en nieuw elfde lid, is van toepassing op de bezoldigingen die worden betaald of toegekend vanaf 01.04.2022 (art. 10 en 11, W 28.03.2022 - B.S. 31.03.2022; Numac: 2022031434)
[geïndexeerde bedragen aanslagjaar 2023; B.S. 25.02.2022; Numac: 2022040081​​]
```

### income-tax-code-art-275-5-income-2026 p-d7356a0779aadeba1702d2fc (cited by lk-f8e1751c-6f67-4cce-9523-082ce148c825)

```text
Art. 2755, § 1, zevende lid (vervangen), en § 2, tweede lid, en zesde lid (vervangen), is van toepassing op de bezoldigingen die vanaf 01.06.2026 worden betaald of toegekend (art. 34 en 35, progW 30.05.2026 - B.S. 01.06.2026; Numac: 2026003986)
[geïndexeerde bedragen - inkomsten 2026 - Automatische indexering - aanslagjaar 2027​​]
```

### income-tax-code-art-275-5-income-2026 p-54f596b7fda72274795960da (context by lk-f8e1751c-6f67-4cce-9523-082ce148c825; excerpt; retrieve the complete passage with source.passages)

```text
§ 1. De ondernemingen waarin ploegenarbeid wordt verricht, die een ploegenpremie betalen of toekennen en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die premie, worden ervan vrijgesteld een bedrag aan bedrijfsvoorheffing gelijk aan 22,8 % van het totaal van de belastbare bezoldigingen van al de werknemers op wie deze paragraaf van toepassing is samen waarin die ploegenpremies zijn begrepen, in de Schatkist te storten, op voorwaarde dat de genoemde voorheffing volledig op die bezoldigingen en premies wordt ingehouden.
Voor de toepassing van het eerste lid wordt onder ondernemingen waar ploegenarbeid wordt verricht, de ondernemingen begrepen waar het werk wordt verricht in minstens twee ploegen van minstens twee werknemers, die hetzelfde werk doen, zowel qua inhoud als qua omvang en die elkaar in de loop van de dag opvolgen zonder dat er een onderbreking is tussen de opeenvolgende ploegen, zonder dat de overlapping meer bedraagt dan een vierde van hun dagtaak en waarbij alle werknemers die ploegenarbeid verrichten een ploegenpremie ontvangen:
a) hetzij door werknemers van categorie 1 bedoeld in artikel 330 van de programmawet (I) van 24 december 2002;
b) hetzij door statutaire werknemers bij de volgende autonome overheidsbedrijven: de naamloze vennootschap van publiek recht Proximus en de naamloze vennootschap van publiek recht bpost;
c) hetzij door werknemers bij de naamloze vennootschap van publiek recht HR Rail met uitzondering van de door haar ter beschikking gestelde werknemers aan de naamloze vennootschap van publiek recht NMBS en de naamloze vennootschap van publiek recht Infrabel in het kader van hun activiteiten van openbare dienstverlening;
Voor de toepassing van het tweede lid wordt een onderbreking tussen de opeenvolgende ploegen die 15 minuten of minder bedraagt, niet in aanmerking genomen.
De in het eerste lid bedoelde belastbare bezoldigingen, ploegenpremies inbegrepen, zijn de overeenkomstig artikel 31, tweede lid, 1° en 2°, vastgestelde belastbare bezoldigingen van de werknemers met uitsluiting van het dubbel vakantiegeld, de eindejaarspremie en de achterstallige bezoldigingen.
De in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing wordt enkel toegekend voor zover het bezoldigingen betreft voor werknemers die, overeenkomstig de arbeidsregeling waarin zij tewerkgesteld zijn, over de betrokken maand waarvoor het voordeel wordt gevraagd, tenminste een derde van hun arbeidstijd in ploegenarbeid zijn tewerkgesteld. Perioden van schorsing van de uitvoering van de arbeidsovereenkomst zonder loon, worden niet in aanmerking genomen. Voor de toepassing van deze norm omvat:
- de teller: het aantal effectief in ploegenarbeid gepresteerde arbeidsuren waarvoor de werknemer eveneens een ploegenpremie heeft verkregen evenals de uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst en waarvoor het loon door de werkgever werd doorbetaald, indien kan worden aangetoond dat de betrokken werknemer, overeenkomstig zijn arbeidsregeling, zou tewerkgesteld zijn in ploegenarbeid en hiervoor eveneens een ploegenpremie zou hebben verkregen;
- de noemer: het totaal aantal effectief gepresteerde arbeidsuren evenals het totale aantal uren waarvoor de uitvoering van de arbeidsovereenkomst werd geschorst maar waarvoor het loon wordt doorbetaald.
De in deze paragraaf bedoelde vrijstelling van doorstorting kan niet worden verleend indien een in paragraaf 2, 4 of 5 bedoelde vrijstelling op dezelfde bezoldiging wordt toegepast.
Voor de toepassing van deze paragraaf en paragraaf 3 wordt onder ploegenpremie, een premie verstaan die wordt toegekend naar aanleiding van de uitoefening van ploegenarbeid, die de bezoldiging die aan de werknemer wordt toegekend voor een in ploegenarbeid gepresteerd uur ten minste 2 % doet toenemen en indien deze bij cao, in het arbeidsreglement of in een arbeidsovereenkomst tussen de werkgever en de werknemer is vastgelegd. Een nachtpremie bedoeld in paragraaf 2, zesde lid, wordt voor de toepassing van deze paragraaf en paragraaf 3 eveneens als ploegenpremie aangemerkt.
De ondernemingen die erkend zijn voor uitzendarbeid die uitzendkrachten ter beschikking stellen van de in deze paragraaf bedoelde ondernemingen die deze uitzendkrachten tewerkstellen in een systeem van ploegenarbeid in de functie van een werknemer van categorie 1, worden, wat de vrijstelling van doorstorting van bedrijfsvoorheffing op de belastbare bezoldigingen van die uitzendkrachten waarin ploegenpremies zijn begrepen, betreft, gelijkgesteld met die ondernemingen, op voorwaarde dat zij het bewijs kunnen leveren dat zij aan al de toepassingsvoorwaarden van dit artikel voldoen. De in dit lid bedoelde gelijkstelling van de ondernemingen die erkend zijn voor uitzendarbeid wordt voor de belastbare bezoldigingen van uitzendkrachten die vanaf 1 oktober 2022 worden betaald of toegekend bovendien enkel toegestaan op voorwaarde dat zij op de door de Koning bepaalde wijze het akkoord hebben gekregen van de onderneming waarin de uitzendkrachten zijn tewerkgesteld om de in deze paragraaf bedoelde vrijstelling toe te passen.
Om de in deze paragraaf bedoelde vrijstelling van doorstorting van bedrijfsvoorheffing te verkrijgen, moet de werkgever, ter gelegenheid van zijn aangifte in de bedrijfsvoorheffing, het bewijs leveren dat de werknemers voor wie de vrijstelling wordt gevraagd ploegenarbeid hebben verricht en voor deze prestaties ploegenpremies hebben verkregen tijdens de periode waarop die aangifte betrekking heeft. De Koning bepaalt de nadere modaliteiten voor het leveren van dit bewijs.
§ 1/1. De ondernemingen waarin ploegenarbeid wordt verricht, die een ploegenpremie betalen of toekennen en die krachtens artikel 270, eerste lid, 1°, schuldenaar zijn van de bedrijfsvoorheffing op die premie, worden ervan vrijgesteld het in het vierde lid bedoelde bedrag aan bedrijfsvoorheffing in de Schatkist te storten, op voorwaarde dat de genoemde v
[... 1358 more characters]
```

