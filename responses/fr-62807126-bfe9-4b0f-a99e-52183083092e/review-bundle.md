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
  "seconds": 11.7,
  "detail": "run by the remote factory executor at 133890c77699aba9ad5a6b1ac18b712437e467ea"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.2,
  "detail": "run by the remote factory executor at 133890c77699aba9ad5a6b1ac18b712437e467ea"
 }
]
```

## lk-9eb3f3e0-7489-40fe-ab2b-99a7ba09eb12

- inputSha256: `49cabc5f05933def7d2e2f9bea51212d4df16cb4dc50b1c5dcdcf3e434681348`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-1d3f4089f3b7895d549a4867 (context), flemish-enforcement-framework-decree-2023/p-a16c32852eed0d0c7bb4d2af (cited), flemish-enforcement-framework-decree-2023/p-fa2b8a9d6214ac207c3e5925 (context), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context), flemish-enforcement-framework-decree-2023-codex/p-01f5ed32816bd788b6dd5a5f (context), flemish-enforcement-framework-decree-2023-codex/p-f4c9967f12bc5cbefc9dedc0 (cited), flemish-enforcement-framework-decree-2023-codex/p-bf4f62768b9fd35662cb40c0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9eb3f3e0-7489-40fe-ab2b-99a7ba09eb12","kind":"prohibition","title":"Flemish enforcement decree art. 59 § 2: a public restoration measure in a final decision excludes a new public restoration measure for the same public damage, unless it is no longer current or has been revoked","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-a16c32852eed0d0c7bb4d2af","quote":"Een publieke herstelmaatregel die met toepassing van dit hoofdstuk in een definitieve beslissing is opgelegd"},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-a16c32852eed0d0c7bb4d2af","quote":"sluit het opleggen van een nieuwe publieke herstelmaatregel voor dezelfde publieke schade uit, tenzij de maatregel niet langer actueel is of is herroepen."},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-a16c32852eed0d0c7bb4d2af","quote":"In het eerste lid wordt verstaan onder een definitieve beslissing: een beslissing die niet meer vatbaar is voor een georganiseerd administratief beroep of een jurisdictioneel beroep."},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-f4c9967f12bc5cbefc9dedc0","versionId":"1483348","versionStart":"2023-09-08","quote":"De regels in deze paragraaf verhinderen nooit dat dezelfde publieke herstelmaatregel die in een definitieve rechterlijke of bestuurlijke beslissing is opgelegd voor dezelfde schade, bijkomend wordt opgelegd aan andere overtreders die voorheen niet zijn vervolgd."}],"actor":{"text":"Authorities and courts that impose public restoration measures; the text names no specific actor.","evidenceIds":["e1"]},"action":{"text":"May not impose a new public restoration measure for the same public damage once such a measure has been imposed in a final decision.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The decree applies to a body of Flemish regulation only where another decree says so, in full or in part and under the conditions of that decree (art. 3).","evidenceIds":["e3"]},{"text":"A final decision is one that is no longer open to an organised administrative appeal or a judicial appeal.","evidenceIds":["e4"]}],"exceptions":[{"text":"The measure is no longer current or has been revoked.","evidenceIds":["e2"]},{"text":"The same measure may still be imposed for the same damage on other offenders who were not prosecuted before.","evidenceIds":["e5"]}],"limitations":["Research package(s) rq-04c89736bd9f1c398f1b09faaf38d46d, rq-6bbccecc1b253002cb5175f4b72d7b49, rq-bd59536a23915fc452b179c4719fec67. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","The records on Flemish rules that have been brought under this decree were not checked (environment, spatial planning, soil, waste, energy, heritage).","Split on 23 December 2026 from lk-54c4cbd5-6d6e-4f8f-96f2-c5cbed3e26c9; this record states only no new measure for the same public damage (art. 59 § 2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-54c4cbd5-6d6e-4f8f-96f2-c5cbed3e26c9","evidenceIds":["e1"],"note":"Atomic successor: no new measure for the same public damage (art. 59 § 2)."}]}
```

## lk-a634ac50-fd2f-4ab2-a9cb-305423251d05

- inputSha256: `051b5f2fd1340147b7e600ea7b290a75c84a53834e10b7274e580b23dbb8e565`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-8486f8462bd69beb9967c27f (context), flemish-single-desk-premiums-decree-2022-02-04/p-6ce5dd2390983c235d4ca200 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-1a60af34109104b553abeeed (context), flemish-energy-climate-amending-decree-2026-05-29/p-0360603777c6b42f29da643f (context), flemish-energy-climate-amending-decree-2026-05-29/p-7369de9097f82bead196f68d (cited), flemish-energy-climate-amending-decree-2026-05-29/p-cb907779d5159db7e3920032 (context), flemish-energy-climate-amending-decree-2026-05-29/p-46045bb50572ae134e67d5df (context), flemish-energy-climate-amending-decree-2026-05-29/p-af3bdf0dcf39ffa497ece9d5 (cited), flemish-energy-climate-amending-decree-2026-05-29/p-737d3511083b71c08399e922 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a634ac50-fd2f-4ab2-a9cb-305423251d05","kind":"financial","title":"Flemish single-desk premiums decree of 4 February 2022, art. 22 (Energy Decision art. 6.4.1/5/2, § 2 in its 2022 wording): premium of 0.035 euro per saved kWh of primary energy, at most 25,000 euro per project and year, for non-residential investments shown by an energy study or audit with a payback period over two years","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-6ce5dd2390983c235d4ca200","quote":"Elke elektriciteitsdistributienetbeheerder verleent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen in het Vlaamse Gewest die op datum van de premieaanvraag"},{"id":"e2","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-6ce5dd2390983c235d4ca200","quote":"die op datum van de premieaanvraag minstens 5 jaar oud zijn, een premie als een uitgevoerde energiestudie of energieaudit aantoont dat een investering in het gebouw een belangrijke energiebesparing oplevert in vergelijking met de bestaande situatie en als die investering ook daadwerkelijk is uitgevoerd."},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-6ce5dd2390983c235d4ca200","quote":"De premie bedraagt 0,035 euro per bespaarde kWh primaire energie, zoals berekend in de energiestudie of energieaudit, tot maximaal 25.000 euro per project en per jaar, als de terugverdientermijn van de investering langer is dan twee jaar."},{"id":"e4","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-6ce5dd2390983c235d4ca200","quote":"Als na controle blijkt dat de terugverdientermijn kleiner is dan of gelijk is aan twee jaar, wordt de premie tot 0 euro teruggebracht."},{"id":"e5","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-6ce5dd2390983c235d4ca200","quote":"In geval van nieuwe installaties of uitbreidingen worden alleen de meerkosten en de meerbesparing ten opzichte van de standaardinvestering in rekening gebracht."},{"id":"e6","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-6ce5dd2390983c235d4ca200","quote":"De premie kan niet worden toegekend voor de maatregelen, vermeld in artikel 6.4.1/5, artikel 6.4.1/5/1 en artikel 6.4.1/5/2, § 1, en kan niet worden gecumuleerd met andere premies of groenestroomcertificaten of warmtekrachtcertificaten van de Vlaamse overheid voor dezelfde investering."},{"id":"e7","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-6ce5dd2390983c235d4ca200","quote":"Cumulatie met waarborgen die verleend zijn door de Vlaamse overheid, of ecologiesteun voor dezelfde investering is wel toegelaten."},{"id":"e8","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-7369de9097f82bead196f68d","quote":"1° paragraaf 1 wordt opgeheven;\n2° paragraaf 2 wordt opgeheven;\n3° paragraaf 4 wordt opgeheven;"},{"id":"e9","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-af3bdf0dcf39ffa497ece9d5","quote":"Artikelen 17, 18 en 26 treden in werking op 1 januari 2027."}],"actor":{"text":"Investors in buildings other than dwellings, housing units or residential buildings in the Flemish Region.","evidenceIds":["e1"]},"action":{"text":"May receive from the electricity distribution system operator a premium for an investment that an energy study or audit shows to give an important energy saving.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The building is at least 5 years old on the date of the application, and the investment has actually been carried out.","evidenceIds":["e2"]},{"text":"The payback period of the investment is longer than two years; if a check shows two years or less, the premium is reduced to EUR 0.","evidenceIds":["e3","e4"]},{"text":"For new installations or extensions only the extra cost and extra saving compared with the standard investment count.","evidenceIds":["e5"]}],"exceptions":[{"text":"The energy-study premium is not granted for the measures of arts. 6.4.1/5, 6.4.1/5/1 and 6.4.1/5/2 § 1 and cannot be combined with other premiums or green-power or cogeneration certificates of the Flemish government for the same investment.","evidenceIds":["e6"]},{"text":"Combination with guarantees granted by the Flemish government or with ecology support for the same investment is allowed.","evidenceIds":["e7"]}],"timing":[{"text":"This is the 2022 wording. In the archived version from 1 January to 31 December 2026 § 2 no longer has this rate (see the limitations), and it is repealed from 1 January 2027 (decree of 29 May 2026, art. 17). The date on which the 2022 rate stopped applying is not established here.","evidenceIds":["e3","e8","e9"]}],"quantities":[{"text":"EUR 0.035 per saved kWh of primary energy as calculated in the study or audit, at most EUR 25,000 per project and per year.","evidenceIds":["e3"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums and amending the Energy Decision of 19 November 2010 and the Decision Flemish Housing Code 2021 (Belgian Official Journal 6 May 2022, no. 2022020665), archived consolidated text updated to 20 June 2025 (SHA-256 45e5fcbe…).","Most articles of this decree replace or insert articles of the Energy Decision of 19 November 2010 or the Decision Flemish Housing Code 2021 as they read in 2022; the current consolidated versions of those decisions were not read when this proposition was written (a later limitation records what they say now), so the amounts, dates and conditions may since have been changed, closed or replaced (for example by the later 'Mijn VerbouwPremie' rules). Treat this as the 2022 wording, not as the rule in force today.","The premium is requested by the investor or resident, not by the contractor; a construction company's role is to issue compliant invoices and certificates. Flie should not compute or claim premium eligibility for a client.","Checked on 10 December 2026 against the saved texts: Energy Decision art. 6.4.1/5/2 as archived (flemish-energy-decree-2010, article version from 1 January to 31 December 2026) keeps § 1 (indoor lighting, at most 20,000 euro, building at least 15 years old), but § 2 no longer has the rate of 0.035 euro per kWh: the premium is activated by a request before the investment is carried out, VEKA decides whether the investor qualifies, and the premium is a percentage of the extra cost of the investment. In the version from 1 January 2027 §§ 1 and 2 are shown without text ('...').","Split on 23 December 2026 from lk-6b97a075-4b9c-4480-98af-c3eda83964c4; this record states only the energy-study premium (§ 2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-6b97a075-4b9c-4480-98af-c3eda83964c4","evidenceIds":["e1"],"note":"Atomic successor: the energy-study premium (§ 2)."}]}
```

## lk-b15bcd95-535b-48bd-ac98-e3e40787157f

- inputSha256: `f6b5d94bf95f10d243bc2c26ab98dbee5e28d04efbd5a1fbd5dbde32fc3cecf9`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-071af930883186021b691e8e (context), flemish-enforcement-framework-decree-2023/p-9489bb6cd8d0c765abaf18f9 (cited), flemish-enforcement-framework-decree-2023/p-8ad028c2358a19d2bf23bbd3 (cited), flemish-enforcement-framework-decree-2023-codex/p-d5de12d4d3637dd78f7be3d8 (context), flemish-enforcement-framework-decree-2023-codex/p-312d253755cc6238d8305d57 (cited), flemish-enforcement-framework-decree-2023-codex/p-1460e0416ba8b3f8fc8df6c6 (context), flemish-enforcement-framework-decree-2023-codex/p-3e146d2c0b39da5dd3c4bf19 (context), flemish-enforcement-framework-decree-2023-codex/p-472dcd8922df03d2271ab223 (cited), flemish-enforcement-framework-decree-2023-codex/p-7be479cfd700c6b8340abbb3 (context), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context), flemish-enforcement-framework-decree-2023/p-d4a3d6d6e0f57389e397ebd0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b15bcd95-535b-48bd-ac98-e3e40787157f","kind":"prohibition","title":"Flemish enforcement decree arts. 18 and 19: supervisors may enter any place day or night, but need prior written consent or a police judge's warrant for inhabited spaces, and prior consent or such a warrant for an IT system","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-9489bb6cd8d0c765abaf18f9","quote":"hebben toezichthouders het recht om bij dag en bij nacht, zonder voorafgaande aankondiging, elke plaats, met inbegrip van vervoermiddelen, vrij te betreden. Bij het betreden van bedrijfsruimten nemen de toezichthouders de interne en externe veiligheidsprocedures in acht."},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-9489bb6cd8d0c765abaf18f9","quote":"Betreding is alleen mogelijk tussen 5 uur en 21 uur"},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-9489bb6cd8d0c765abaf18f9","quote":"De bedrijfsruimten worden gelijkgesteld met bewoonde ruimtes als vermeld in het eerste lid, als de daar ontwikkelde activiteiten een privékarakter vertonen."},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-312d253755cc6238d8305d57","versionId":"1483307","versionStart":"2023-09-08","quote":"De politierechter bepaalt de geldigheidsduur van de machtiging, vermeld in het eerste lid, 2°, die niet langer mag zijn dan één maand."},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023-codex","passageId":"p-472dcd8922df03d2271ab223","versionId":"1483308","versionStart":"2023-09-08","quote":"Voordat het onderzoek wordt aangevat, wordt elke externe verbinding van dat informaticasysteem verhinderd."},{"id":"e7","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-9489bb6cd8d0c765abaf18f9","quote":"1° de persoon die het werkelijk genot heeft van de ruimte, heeft er voorafgaandelijk en schriftelijk toestemming voor gegeven;"},{"id":"e8","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."},{"id":"e9","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-9489bb6cd8d0c765abaf18f9","quote":"§ 3. De toezichthouder heeft altijd toegang tot bewoonde ruimtes als dat noodzakelijk is om dringende redenen bij nakend onheil of bij ramp."},{"id":"e10","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-9489bb6cd8d0c765abaf18f9","quote":"2° de politierechter heeft daarvoor vooraf een machtiging tot betreding verleend."},{"id":"e11","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-8ad028c2358a19d2bf23bbd3","quote":"Het nemen van toegang tot een informaticasysteem in het kader van de uitoefening van toezichtrechten is, bij gebreke aan de voorafgaande toestemming van de verantwoordelijke voor het informaticasysteem, onderworpen aan de machtiging van de politierechter, bedoeld in artikel 18, § 2."}],"actor":{"text":"Supervisor.","evidenceIds":["e1"]},"action":{"text":"May enter any place, including vehicles, day or night without prior notice, and observes the internal and external safety procedures of business premises. Has access to inhabited spaces only with the prior written consent of the person who actually uses the space, or with a prior warrant of the police judge. Access to an IT system requires the prior consent of the person responsible for it, or the police judge's warrant; art. 19 does not require that consent to be in writing.","evidenceIds":["e1","e7","e10","e11"]},"conditions":[{"text":"The decree applies to a body of Flemish regulation only where another decree says so, in full or in part and under the conditions of that decree (art. 3).","evidenceIds":["e8"]},{"text":"Business premises count as inhabited spaces when the activities there are private in nature.","evidenceIds":["e3"]},{"text":"External connections of an IT system are cut off before examination.","evidenceIds":["e6"]}],"exceptions":[{"text":"A supervisor always has access to inhabited spaces where that is necessary for urgent reasons in case of imminent danger or a disaster (art. 18 § 3).","evidenceIds":["e9"]}],"timing":[{"text":"Warrant entry only between 05:00 and 21:00 unless the judge allows otherwise; warrant valid at most one month.","evidenceIds":["e2","e5"]}],"limitations":["Research package(s) rq-04c89736bd9f1c398f1b09faaf38d46d, rq-80340dbdbdf3f6437f19e1dce05c8d66. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Scope: under article 3 the decree applies to a body of Flemish regulation only where a decree declares it applicable (arts. 25, 26 and 84 apply to all Flemish regulation; arts. 4, 6 and 77-83 when the Flemish Government so decides). Which Flemish rules relevant to construction companies (environment, spatial planning, soil, waste, energy, heritage) have been brought under it was not checked.","Articles 18 and 19. For Flie: inspectors may arrive unannounced on a site; site safety instructions still apply to them.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-enforcement-framework-decree-2023 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the two consent rules are separated, § 3 is quoted and the scope rule of art. 3 is a condition."]}
```

## lk-bc801d32-2a8e-4646-8705-06b3074457ff

- inputSha256: `d7e4693f3ecb9d261a9ef67ac21648da757096e370fa5f815c5f2bc68eab8931`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-10b8243bc8adc8a568eddf2f (context), flemish-single-desk-premiums-decree-2022-02-04/p-4bd7238da36d2fdc080c179c (cited), flemish-single-desk-premiums-decree-2022-02-04/p-47db456af5ceb687e608594b (cited), flemish-single-desk-premiums-decree-2022-02-04/p-3680731ae76994b8848db06e (cited), flemish-single-desk-premiums-decree-2022-02-04/p-99bcb84f4825cd156b62f97d (cited), flemish-single-desk-premiums-decree-2022-02-04/p-4446943e673b5019ed2288f3 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-8486f8462bd69beb9967c27f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-bc801d32-2a8e-4646-8705-06b3074457ff","kind":"financial","title":"Flemish single-desk premiums decree of 4 February 2022, arts. 19-21 (Energy Decision arts. 6.4.1/5 and 6.4.1/5/1): investors in existing non-residential buildings in Flanders receive premiums for insulation and glazing placed by a contractor (on the same per-m² basis as dwellings) and for solar collectors, heat pumps and heat-pump boilers placed by a contractor, with power-based amounts; the premiums of art. 6.4.1/5/1 for solar collectors, heat pumps and heat-pump boilers are refused to a customer in a target group with an approved energy policy agreement that the customer has not signed or does not respect","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4bd7238da36d2fdc080c179c","quote":"worden premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in andere bestaande gebouwen dan premiewoningen, woongebouwen en collectieve woongebouwen"},{"id":"e2","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4bd7238da36d2fdc080c179c","quote":"een premie van 4 euro per m2 voor door een aannemer nieuw geplaatste dak- of zoldervloerisolatie"},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-47db456af5ceb687e608594b","quote":"een premie van 200 euro per m2 apertuuroppervlakte voor een door een aannemer nieuw geplaatst thermisch zonnecollectorsysteem voor de productie van sanitair warm water"},{"id":"e4","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-3680731ae76994b8848db06e","quote":"een premie voor een door een aannemer nieuw geplaatste warmtepompboiler"},{"id":"e5","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-99bcb84f4825cd156b62f97d","quote":"niet verleend aan een afnemer die behoort tot een doelgroep waarvoor de Vlaamse Regering een energiebeleidsovereenkomst definitief heeft goedgekeurd, die de afnemer niet heeft ondertekend of niet naleeft."},{"id":"e6","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4446943e673b5019ed2288f3","quote":"hybride lucht-waterwarmtepomp 1) tot en met 10 kW: 800 euro"},{"id":"e7","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4bd7238da36d2fdc080c179c","quote":"gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw"},{"id":"e8","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-47db456af5ceb687e608594b","quote":"gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw"},{"id":"e9","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4bd7238da36d2fdc080c179c","quote":"een premie van 5 euro per m2 voor door een aannemer nieuw geplaatste spouwmuurisolatie in een buitenmuur, op voorwaarde dat de gebruikte materialen, de plaatsingstechnieken en de plaatsers volledig voldoen aan de STS, vermeld in artikel 1, 1°, van het Koninklijk Besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties, voor de plaatsing van isolatie in spouwmuren;"},{"id":"e10","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4bd7238da36d2fdc080c179c","quote":"een premie van 30 euro per m2 voor door een aannemer nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 3 m2K/W bedraagt;"},{"id":"e11","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4bd7238da36d2fdc080c179c","quote":"een premie van 15 euro per m2 voor door een aannemer nieuw geplaatste isolatie aan de binnenkant van een buitenmuur, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt."},{"id":"e12","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4bd7238da36d2fdc080c179c","quote":"een premie van 6 euro per m2 voor door een aannemer nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt;"},{"id":"e13","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4bd7238da36d2fdc080c179c","quote":"een premie van 16 euro per m2 voor door een aannemer nieuw geplaatste oppervlakte beglazing, op voorwaarde dat de nieuw geplaatste beglazing een warmtedoorgangscoëfficiënt U van maximaal 1,0 W/m2K heeft."},{"id":"e14","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4bd7238da36d2fdc080c179c","quote":"op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 4,5 m2K/W bedraagt"},{"id":"e15","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4bd7238da36d2fdc080c179c","quote":"De uitgevoerde werkzaamheden moeten worden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden, of de isolatiematerialen moeten worden geplaatst door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid als vermeld in artikel 8.5.1, § 1, 8°"},{"id":"e16","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4bd7238da36d2fdc080c179c","quote":"Als de voormelde aannemer niet beschikt over het voormelde certificaat van bekwaamheid, moet de kwaliteitsvolle uitvoering gevalideerd worden"},{"id":"e17","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-3680731ae76994b8848db06e","quote":"De premies voor een thermisch zonnecollectorsysteem en een warmtepompboiler zijn niet cumuleerbaar met elkaar."},{"id":"e18","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-3680731ae76994b8848db06e","quote":"zijn alleen cumuleerbaar met elkaar als de plaatsing van de warmtepompboiler voorafgaat aan die van de warmtepomp."},{"id":"e19","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-3680731ae76994b8848db06e","quote":"kan enkel worden aangevraagd tot en met 31 december 2025."},{"id":"e20","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-47db456af5ceb687e608594b","quote":"een premie van 200 euro per m2 apertuuroppervlakte voor een door een aannemer nieuw geplaatst thermisch zonnecollectorsysteem voor de productie van sanitair warm water, beperkt tot 20.000 euro per geplaatste installatie;"},{"id":"e21","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-3680731ae76994b8848db06e","quote":"tot en met 2 kW 300 euro per geplaatste warmtepompboiler"},{"id":"e22","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-3680731ae76994b8848db06e","quote":"hoger dan 2 kW 300 euro + 60 euro * (vermogen-2) met een maximum van 3.780 euro per geplaatste warmtepompboiler"},{"id":"e23","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-4bd7238da36d2fdc080c179c","quote":"De premies, vermeld in het eerste lid, worden telkens begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw."},{"id":"e24","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-3680731ae76994b8848db06e","quote":"De premies, vermeld in het eerste lid, worden telkens begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw."}],"actor":{"text":"The investor who applies for the premium, for works in existing buildings in the Flemish Region other than premium dwellings, residential buildings and collective residential buildings, or in buildings wholly or partly converted into them.","evidenceIds":["e1","e7","e8"]},"action":{"text":"May receive premiums for contractor-installed insulation, glazing, solar collectors and heat pumps.","evidenceIds":["e1","e2","e3","e4","e6"]},"conditions":[{"text":"Internal wall insulation (art. 6.4.1/5): supervision by an architect, or placement by a contractor whose manager or an employee holds the certificate of competence; if the contractor does not hold it, a person who does must validate the quality of the work.","evidenceIds":["e15","e16"]},{"text":"Solar-collector and heat-pump-boiler premiums cannot be combined. A premium for a geothermal or air-water heat pump and one for a heat-pump boiler can be combined only if the boiler is placed before the heat pump.","evidenceIds":["e17","e18"]}],"exceptions":[{"text":"The premiums of art. 6.4.1/5/1, first paragraph, 1° to 3° (solar collectors, heat pumps, heat-pump boilers) are not granted to a customer in a target group with a finally approved energy policy agreement that it has not signed or does not respect. Art. 6.4.1/5 (insulation and glazing) has no such refusal in the 2022 wording.","evidenceIds":["e5"]}],"timing":[{"text":"In the 2022 wording the heat-pump-boiler premium can be applied for only up to 31 December 2025.","evidenceIds":["e19"]}],"quantities":[{"text":"Art. 6.4.1/5, per m²: roof or attic floor EUR 4 (Rd at least 4.5 m²K/W); cavity wall EUR 5 (materials, techniques and installers meet the technical specifications); outside of an external wall EUR 30 (Rd at least 3); inside of an external wall EUR 15 (at least 2); floor or cellar ceiling EUR 6 (at least 2); glazing EUR 16 (U at most 1.0 W/m²K).","evidenceIds":["e2","e14","e9","e10","e11","e12","e13"]},{"text":"Art. 6.4.1/5/1: solar thermal collectors EUR 200 per m² of aperture, at most EUR 20,000 per installation; heat pumps by power; heat-pump boiler EUR 300 up to 2 kW, above that EUR 300 + 60 x (power - 2), at most EUR 3,780.","evidenceIds":["e20","e21","e22"]},{"text":"Each premium is capped at 40% of the eligible investment costs, excluding VAT.","evidenceIds":["e23","e24"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums and amending the Energy Decision of 19 November 2010 and the Decision Flemish Housing Code 2021 (Belgian Official Journal 6 May 2022, no. 2022020665), archived consolidated text updated to 20 June 2025 (SHA-256 45e5fcbe…).","Most articles of this decree replace or insert articles of the Energy Decision of 19 November 2010 or the Decision Flemish Housing Code 2021 as they read in 2022; the current consolidated versions of those decisions were not read when this proposition was written (a later limitation records what they say now), so the amounts, dates and conditions may since have been changed, closed or replaced (for example by the later 'Mijn VerbouwPremie' rules). Treat this as the 2022 wording, not as the rule in force today.","The premium is requested by the investor or resident, not by the contractor; a construction company's role is to issue compliant invoices and certificates. Flie should not compute or claim premium eligibility for a client.","The power-based tables for heat pumps (p-47db456a, p-3680731a, p-4446943e, p-8486f846) were read but not transcribed. The increases for asbestos removal, the lower amounts for older final invoices, the doubling of the heat-pump premium in areas without a gas grid and the lower solar-collector ceiling for final invoices up to 30 June 2022 are in the cited articles but not stated here. Art. 21, which adds hybrid air-water heat pumps, was changed by the decree of 20 May 2022; its date of entry into force was not established.","Checked on 10 December 2026 against the saved texts: the Energy Decision as archived (flemish-energy-decree-2010, article versions from 1 January 2026) is narrower. Art. 6.4.1/5 grants the insulation and glazing premiums only to an investor that is a non-commercial institution or a cooperative company, that owns the building or holds a real right on it, and where the building is for its own use; art. 6.4.1/5/1 has the same ownership and own-use condition for solar collectors and heat pumps and still refuses those premiums to a customer under an energy policy agreement it has not signed or does not respect. Several amounts now depend on the request date (before 1 July 2025, or from 1 July 2025 to 28 February 2026).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-single-desk-premiums-decree-2022-02-04 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the refusal under an energy policy agreement is limited to art. 6.4.1/5/1, and the thermal values, amounts and the 40% cap are stated."]}
```

## lk-c5cdf1b8-5037-4f59-9128-a905f3ce4f18

- inputSha256: `a7cbd177d7479520b7bb22229cb38c65c785a1c78772a20a0ff255bde038eded`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-bec001bd0351034ff2d3ed40 (context), flemish-enforcement-framework-decree-2023/p-fa7723ef1ea9db8565432c76 (cited), flemish-enforcement-framework-decree-2023/p-1417ddfc7bfa27768abb48a8 (cited), flemish-enforcement-framework-decree-2023/p-bf42ff51af49705fb805ac38 (context), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c5cdf1b8-5037-4f59-9128-a905f3ce4f18","kind":"prohibition","title":"Flemish enforcement decree art. 104, first paragraph: preventing supervisors from regularly using their supervision powers is punishable (new penalty from 8 September 2026)","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-fa7723ef1ea9db8565432c76","quote":"Het verhinderen van de regelmatige inzet van toezichtrechten door toezichthouders wordt gestraft met een geldboete van 250 tot 250.000 euro."},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-1417ddfc7bfa27768abb48a8","quote":"Het verhinderen van de regelmatige inzet van toezichtrechten door toezichthouders wordt gestraft met een [1 straf van niveau 1."},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-1417ddfc7bfa27768abb48a8","quote":"(1)<DVR 2026-06-05/07, art. 86, 006; Inwerkingtreding : 08-09-2026>"},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-1417ddfc7bfa27768abb48a8","quote":"In afwijking van artikel 36, negende lid, en artikel 38, negende lid, van het Strafwetboek"},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-1417ddfc7bfa27768abb48a8","quote":"bedraagt de maximale geldboete 2.000.000 euro]1."}],"actor":{"text":"Anyone who prevents supervisors from using their powers; the text names no specific person.","evidenceIds":["e1"]},"action":{"text":"Preventing the regular use of supervision powers by supervisors is punishable.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The decree applies to a body of Flemish regulation only where another decree says so, in full or in part and under the conditions of that decree (art. 3).","evidenceIds":["e3"]}],"timing":[{"text":"The new penalty applies from 8 September 2026 (decree of 5 June 2026, art. 86).","evidenceIds":["e4"]}],"quantities":[{"text":"Before 8 September 2026: a fine of EUR 250 to 250,000.","evidenceIds":["e1"]},{"text":"From 8 September 2026: a level 1 penalty; by way of derogation from arts. 36 and 38, ninth paragraph, of the Criminal Code the maximum fine is EUR 2,000,000.","evidenceIds":["e2","e5","e6"]}],"limitations":["Research package(s) rq-d64a1211036631394c2001701637275f. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","The records on Flemish rules that have been brought under this decree were not checked (environment, spatial planning, soil, waste, energy, heritage).","Art. 104, second paragraph (breaking a seal) is a separate rule and is not stated here. The new Criminal Code's level 1 penalties and arts. 36 and 38 were not read; fines may be subject to surcharge decimes. For Flie: refusing an inspector access to records may fall under this offence.","Split on 23 December 2026 from lk-346b55f3-7e10-4449-9834-6ef55c25bb11; this record states only obstructing supervision (art. 104, first paragraph).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-346b55f3-7e10-4449-9834-6ef55c25bb11","evidenceIds":["e1"],"note":"Atomic successor: obstructing supervision (art. 104, first paragraph)."}]}
```

## lk-c615dc04-f69a-4b37-bee7-8ee3d2a69988

- inputSha256: `e310b6440dc9c5485383e36acf02182cc0f6b55829cdf0ed318cecb6c84ec792`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-d625ce3f9b0ea9628688c485 (context), flemish-enforcement-framework-decree-2023/p-85fe6779ec4eab71a7ce8efb (cited), flemish-enforcement-framework-decree-2023/p-a836f2c096ebf9638cc463da (context), flemish-enforcement-framework-decree-2023/p-fa7723ef1ea9db8565432c76 (context), flemish-enforcement-framework-decree-2023/p-1417ddfc7bfa27768abb48a8 (cited), flemish-enforcement-framework-decree-2023/p-bf42ff51af49705fb805ac38 (context), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c615dc04-f69a-4b37-bee7-8ee3d2a69988","kind":"prohibition","title":"Flemish enforcement decree arts. 65 § 4 and 104, third paragraph: disregarding an administrative security decision of general scope is punished with an administrative fine of EUR 100 to 10,000","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-85fe6779ec4eab71a7ce8efb","quote":"De miskenning van een bestuurlijke beveiligingsbeslissing met algemene strekking wordt ten aanzien van personen die niet in die beveiligingsbeslissing worden geïdentificeerd, gesanctioneerd met de sanctie, vermeld in artikel 104, derde lid, onverminderd de mogelijkheid tot toepassing van bestuursdwang, maar met uitsluiting van de dwangsom."},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-85fe6779ec4eab71a7ce8efb","quote":"Hetzelfde geldt voor de in de beveiligingsbeslissing individueel geïdentificeerde adressanten, wanneer hen geen dwangsom werd opgelegd of zolang de hen opgelegde dwangsom niet kan verbeuren met toepassing van artikel 70, § 4."},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-1417ddfc7bfa27768abb48a8","quote":"De personen, vermeld in artikel 65, § 4, tweede lid, worden gesanctioneerd met een bestuurlijke geldboete van 100 tot 10.000 euro."},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."}],"actor":{"text":"Persons who are not identified in the security decision; also individually identified addressees on whom no penalty payment was imposed, or as long as the penalty payment imposed on them cannot be forfeited (art. 65 § 4, second paragraph).","evidenceIds":["e1","e2"]},"action":{"text":"Disregarding an administrative security decision of general scope is sanctioned with the administrative fine of art. 104, third paragraph.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The decree applies to a body of Flemish regulation only where another decree says so, in full or in part and under the conditions of that decree (art. 3).","evidenceIds":["e4"]}],"exceptions":[{"text":"For these persons a penalty payment (dwangsom) is excluded; administrative coercion remains possible.","evidenceIds":["e1"]}],"quantities":[{"text":"Administrative fine of EUR 100 to 10,000.","evidenceIds":["e3"]}],"limitations":["Research package(s) rq-d64a1211036631394c2001701637275f. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","The records on Flemish rules that have been brought under this decree were not checked (environment, spatial planning, soil, waste, energy, heritage).","The third paragraph reads the same in the versions before and from 8 September 2026.","Split on 23 December 2026 from lk-346b55f3-7e10-4449-9834-6ef55c25bb11; this record states only disregarding a general security decision (art. 104, third paragraph).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-346b55f3-7e10-4449-9834-6ef55c25bb11","evidenceIds":["e1"],"note":"Atomic successor: disregarding a general security decision (art. 104, third paragraph)."}]}
```

## lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882

- inputSha256: `b92ceadc7ec5125b7a35f33335e50df3d67eca9aa278782d53759fc7524698f5`
- dependencyDigests: `{}`
- passages: flemish-foreign-workers-amendment-2024-04-26/p-cff6e523b84a916ed8bdb3dd (context), flemish-foreign-workers-amendment-2024-04-26/p-94695c74fea9c5629d42f6c6 (cited), flemish-foreign-workers-amendment-2024-04-26/p-e17a667ea6a931b334f1d51f (context), flemish-social-supervision-amendment-decree-2023-10-27/p-8095ef04504b79054e1ff000 (context), flemish-social-supervision-amendment-decree-2023-10-27/p-4850a00d0dfa9caa77eaaab2 (cited), flemish-social-supervision-amendment-decree-2023-10-27/p-386eb0535ffd1a70e846ea91 (context), flemish-social-supervision-amendment-decree-2023-10-27/p-7cced9f068becbbf3c6c634d (context), flemish-social-supervision-amendment-decree-2023-10-27/p-466ae65c68eba9c12bcd3c72 (cited), flemish-social-supervision-amendment-decree-2023-10-27/p-548b2ce54fac4d2c47aa8152 (context), flemish-foreign-workers-amendment-2024-04-26-gazette/p-79f0f7668a59f1d4c16af349 (context), flemish-foreign-workers-amendment-2024-04-26-gazette/p-dfcdc5f09b1e6b0f24f24440 (cited), flemish-foreign-workers-amendment-2024-04-26-gazette/p-f3650ac01364fd62518bbbc8 (context), flemish-foreign-workers-amendment-2024-04-26-gazette/p-4cb7e19a25de7e73d296a709 (context), flemish-foreign-workers-amendment-2024-04-26-gazette/p-9bd465e8d6ac9df0f73e5c74 (cited), flemish-foreign-workers-amendment-2024-04-26-gazette/p-f55da3ffd7c936379c4113ff (context), flemish-foreign-workers-amendment-2024-12-20/p-4772b98c8efc917e6930d370 (cited), flemish-foreign-workers-amendment-2024-12-20/p-84d487f67eab8f1fb546a962 (cited), flemish-foreign-workers-amendment-2024-12-20/p-2c7a94324071413467302c5e (cited), flemish-foreign-workers-amendment-2024-12-20/p-dd93c4d1190dfdc98c4752b3 (context), foreign-workers-act-1999/p-ac4635f9c9cf11d58d29efa7 (context), foreign-workers-act-1999/p-8c702c801b37e52b62548619 (cited), foreign-workers-act-1999/p-17de30dafa592b7fe1c5fd10 (cited), foreign-workers-act-1999/p-5a3b1dfa4c688a1d5462a504 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882","kind":"deadline","title":"Entry into force of the Flemish due-diligence duty: 1 January 2026 after the decree of 20 December 2024 postponed the 1 January 2025 of the decree of 26 April 2024","jurisdiction":"BE-VLG","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"flemish-foreign-workers-amendment-2024-04-26","passageId":"p-94695c74fea9c5629d42f6c6","versionId":"1504348","versionStart":"2026-01-01","quote":"De volgende regelgevende teksten treden in werking op 1 januari 2026:"},{"id":"e2","sourceId":"flemish-foreign-workers-amendment-2024-04-26","passageId":"p-94695c74fea9c5629d42f6c6","versionId":"1504348","versionStart":"2026-01-01","quote":"1° de artikelen 6 en 8, 2°, van het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers"},{"id":"e3","sourceId":"flemish-social-supervision-amendment-decree-2023-10-27","passageId":"p-4850a00d0dfa9caa77eaaab2","quote":"Art. 15. Artikel 6, 8, 2°, en artikel 14 treden in werking op een datum die de Vlaamse Regering vaststelt."},{"id":"e4","sourceId":"flemish-social-supervision-amendment-decree-2023-10-27","passageId":"p-466ae65c68eba9c12bcd3c72","quote":"Besluit Vlaamse Regering van 26-04-2024 gepubliceerd op 04-06-2024"},{"id":"e6","sourceId":"flemish-foreign-workers-amendment-2024-04-26-gazette","passageId":"p-dfcdc5f09b1e6b0f24f24440","quote":"De volgende regelgevende teksten treden in werking op 1 januari 2025"},{"id":"e7","sourceId":"flemish-foreign-workers-amendment-2024-04-26-gazette","passageId":"p-9bd465e8d6ac9df0f73e5c74","quote":"Les textes réglementaires suivants entrent en vigueur le 1er janvier 2025"},{"id":"e8","sourceId":"flemish-foreign-workers-amendment-2024-04-26-gazette","passageId":"p-dfcdc5f09b1e6b0f24f24440","quote":"de artikelen 6 en 8, 2°, van het decreet van 27 oktober 2023"},{"id":"e9","sourceId":"flemish-foreign-workers-amendment-2024-12-20","passageId":"p-84d487f67eab8f1fb546a962","versionId":"1521432","versionStart":"2024-12-31","quote":"wordt het jaartal “2025” vervangen door het jaartal “2026”"},{"id":"e10","sourceId":"flemish-foreign-workers-amendment-2024-12-20","passageId":"p-2c7a94324071413467302c5e","versionId":"1521433","versionStart":"2024-12-31","quote":"Dit besluit treedt in werking op 31 december 2024."},{"id":"e11","sourceId":"flemish-foreign-workers-amendment-2024-12-20","passageId":"p-4772b98c8efc917e6930d370","versionId":"1521431","quote":"wordt uitgesteld naar 1 januari 2026"},{"id":"e12","sourceId":"foreign-workers-act-1999","passageId":"p-8c702c801b37e52b62548619","quote":"een opdrachtgever of]4 een aannemer, buiten het kader van een keten van onderaannemers, of een intermediaire aannemer, in het kader van een dergelijke keten"},{"id":"e13","sourceId":"foreign-workers-act-1999","passageId":"p-17de30dafa592b7fe1c5fd10","quote":"Deze paragraaf is niet van toepassing op de opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend"},{"id":"e14","sourceId":"foreign-workers-act-1999","passageId":"p-8c702c801b37e52b62548619","quote":"als hun rechtstreekse aannemer of onderaannemer behoort tot de risicosectoren [5 of -activiteiten]5, passen de opdrachtgever, de aannemer en de intermediaire aannemer bij de aanstelling van hun rechtstreekse aannemer of onderaannemer de gepaste zorgvuldigheid toe"},{"id":"e15","sourceId":"foreign-workers-act-1999","passageId":"p-17de30dafa592b7fe1c5fd10","quote":"(4)<Ingevoegd bij DVR 2025-06-27/09, art. 3, 021; Inwerkingtreding : 01-01-2026>"},{"id":"e16","sourceId":"foreign-workers-act-1999","passageId":"p-17de30dafa592b7fe1c5fd10","quote":"(5)<DVR 2026-06-19/09, art. 2, 025; Inwerkingtreding : 19-07-2026>"}],"actor":{"text":"Contractors and intermediate contractors in a chain (Act of 30 April 1999, Flemish art. 12/4 as amended by art. 6 of the decree of 27 October 2023) and, from the same 1 January 2026, principals (opdrachtgevers), added by art. 3 of the decree of 27 June 2025.","evidenceIds":["e2","e12","e15"]},"action":{"text":"The amended art. 12/4 (written statement plus due diligence, request and report) and the art. 8, 2° amendment enter into force on the date the Flemish Government set in art. 2 of its decree of 26 April 2024: originally 1 January 2025, replaced by 1 January 2026 by the decree of 20 December 2024 before that date arrived.","evidenceIds":["e6","e9","e10","e1"]},"conditions":[{"text":"The decree of 27 October 2023, art. 15, leaves the entry into force of arts. 6, 8, 2° and 14 to the Flemish Government; the Vlaamse Codex record names the government decree of 26 April 2024 (published 4 June 2024) for arts. 6 and 8.","evidenceIds":["e3","e4"]},{"text":"In the wording that applies from 1 January 2026 the due diligence is required where the direct contractor or subcontractor belongs to the risk sectors; since 19 July 2026 (decree of 19 June 2026, art. 2) the text refers to risk sectors or risk activities, which the Flemish Government determines.","evidenceIds":["e14","e15","e16"]}],"exceptions":[{"text":"Art. 12/4, § 1 does not apply to a principal who is a natural person and uses a contractor only for private purposes.","evidenceIds":["e13","e15"]}],"timing":[{"text":"Originally 1 January 2025 under art. 2, 1° of the decree of 26 April 2024 as published in the Gazette of 4 June 2024 (Dutch and French).","evidenceIds":["e6","e7","e8"]},{"text":"Postponed to 1 January 2026 by art. 1 of the decree of 20 December 2024, in force 31 December 2024, because the reporting application would not be operational on 1 January 2025; the Vlaamse Codex shows the amended art. 2 from 1 January 2026.","evidenceIds":["e9","e10","e11","e1","e2"]},{"text":"Art. 12/4 was amended again by art. 3 of the decree of 27 June 2025, in force on 1 January 2026, the same day as the amendment of 2023. The wording of 2023, addressed to contractors only, therefore never applied unchanged.","evidenceIds":["e15"]}],"limitations":["Research package rq-86d1d8da2fa8068fd8c5cd4c953a9e5f; Flemish government decree of 26 April 2024, art. 2 (version 1504348), read with the decree of 27 October 2023 (Vlaamse Codex HTML), art. 15 and its amendment record, and Justel's consolidated Act of 30 April 1999.","Two archived texts give 1 January 2025: art. 2 of the government decree of 26 April 2024 as first published (Gazette of 4 June 2024) and Justel's note to the consolidated Act for art. 6 of the decree of 27 October 2023. That date never took effect: art. 1 of the decree of 20 December 2024 (Gazette of 10 January 2025), in force 31 December 2024, replaced 2025 by 2026. The date is 1 January 2026; Justel's note does not show the postponement.","The wording quoted for the principal and the risk sectors comes from the version of art. 12/4 that the archived consolidation prints under the heading 'Toekomstig recht'. The decrees of 27 June 2025 and 19 June 2026 were read only through that consolidation.","No executable rule; empty collections do not imply absence of conditions, exceptions or timing.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-social-supervision-amendment-decree-2023-10-27 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the principal, the exclusion for private purposes and the risk sectors were added from the wording in force on 1 January 2026; superseded remarks on the date were replaced by the settled explanation."]}
```

## lk-db838fb0-2e22-4568-9299-9f87b45c3612

- inputSha256: `6a2cc2b42a2ebeadd269fc3ffadcb2e6894ee66a8bda4b3df872563098ca115d`
- dependencyDigests: `{}`
- passages: flemish-enforcement-framework-decree-2023/p-a52a327e2e055e740903b4bb (context), flemish-enforcement-framework-decree-2023/p-4afd6041582b60248bdea64e (cited), flemish-enforcement-framework-decree-2023/p-f744e31c03d8860b622c3226 (cited), flemish-enforcement-framework-decree-2023/p-3ef2416e7e6f31b79f75d3f7 (context), flemish-enforcement-framework-decree-2023/p-0684d32fe3afaa69f10edd69 (cited), flemish-enforcement-framework-decree-2023/p-c1c60852399454e8235df631 (context), flemish-enforcement-framework-decree-2023/p-50f3a7d49dc7727cdbf7cc31 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-db838fb0-2e22-4568-9299-9f87b45c3612","kind":"obligation","title":"Flemish enforcement decree art. 85 § 1: summonses seeking public restoration measures with direct impact on real estate are transcribed on pain of inadmissibility; notifications and settlements within sixty days","jurisdiction":"BE-VLG","evidence":[{"id":"e1","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-4afd6041582b60248bdea64e","quote":"worden op straffe van onontvankelijkheid overgeschreven conform artikel 84 van de hypotheekwet van 16 december 1851."},{"id":"e2","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-4afd6041582b60248bdea64e","quote":"worden de volgende zaken overgeschreven binnen zestig dagen na hun dagtekening:"},{"id":"e3","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-4afd6041582b60248bdea64e","quote":"Dagvaardingen en andere gedinginleidende akten die als doel hebben om publieke herstelmaatregelen op te leggen met rechtstreekse impact op specifieke onroerende goederen of de zakelijke rechten die daaraan verbonden zijn"},{"id":"e4","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-4afd6041582b60248bdea64e","quote":"1° kennisgevingen als vermeld in artikel 53 en 57;"},{"id":"e5","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-4afd6041582b60248bdea64e","quote":"2° herstelschikkingen."},{"id":"e6","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-0684d32fe3afaa69f10edd69","quote":"Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet."},{"id":"e7","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-4afd6041582b60248bdea64e","quote":"1° verplichten om werkzaamheden uit te voeren die principieel door Vlaamse regelgeving aan een vergunning of toelating zijn onderworpen;"},{"id":"e8","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-4afd6041582b60248bdea64e","quote":"2° verplichten om een activiteit te staken of te wijzigen die aan het onroerend goed verbonden is en principieel door Vlaamse regelgeving aan een vergunning of toelating is onderworpen."},{"id":"e9","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-f744e31c03d8860b622c3226","quote":"[1 3° leiden tot het gedogen van een aan een onroerend goed verbonden onregelmatigheid in de zin van artikel 70, § 7]1."},{"id":"e10","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-f744e31c03d8860b622c3226","quote":"(1)<DVR 2026-06-05/07, art. 83, 006; Inwerkingtreding : 08-09-2026>"},{"id":"e11","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-4afd6041582b60248bdea64e","quote":"De overschrijving, vermeld in paragraaf 1, is niet langer verplicht als het over te schrijven document al is opgenomen in het maatregelenregister, vermeld in artikel 81."},{"id":"e12","sourceId":"flemish-enforcement-framework-decree-2023","passageId":"p-4afd6041582b60248bdea64e","quote":"Wanneer, in toepassing van het eerste lid, het in het maatregelenregister opgenomen document niet wordt overgeschreven, blijft de instrumenterende ambtenaar verplicht de afzonderlijke akte, vermeld in paragraaf 4, te verlijden, zolang het attest van doorhaling, vermeld in paragraaf 3, niet is opgenomen in het maatregelenregister."}],"actor":{"text":"Not named in the text; it concerns whoever brings the claim, and the restoration authority for notifications and settlements.","evidenceIds":["e1","e2"]},"action":{"text":"Summonses and other documents starting proceedings that seek public restoration measures with direct impact on specific real estate, or on real rights in it, are transcribed under art. 84 of the Mortgage Act of 16 December 1851, on pain of inadmissibility. Notifications under arts. 53 and 57 and restoration settlements with such impact are transcribed too.","evidenceIds":["e3","e1","e2","e4","e5"]},"conditions":[{"text":"The decree applies to a body of Flemish regulation only where another decree says so, in full or in part and under the conditions of that decree (art. 3).","evidenceIds":["e6"]},{"text":"Direct impact means that the intended or imposed measures require works that in principle need a permit or authorisation under Flemish regulation, or require stopping or changing an activity tied to the property that in principle needs one; from 8 September 2026 also that they lead to tolerating an irregularity tied to the property within the meaning of art. 70 § 7.","evidenceIds":["e7","e8","e9","e10"]}],"exceptions":[{"text":"Transcription is not required if the document is already in the register of measures of art. 81. The duty of the notary to draw up a separate deed (§ 4) then remains.","evidenceIds":["e11","e12"]}],"timing":[{"text":"Notifications and settlements: within sixty days of their date.","evidenceIds":["e2"]}],"limitations":["Research package(s) rq-d64a1211036631394c2001701637275f. Sources: archived Justel consolidated Dutch text of the Flemish framework decree of 14 July 2023 on the enforcement of Flemish regulation (Kaderdecreet Vlaamse Handhaving; decree, LEGISLATION; title block: published 29 August 2023, in force 8 September 2023, text updated to 12 June 2026) and, where cited, the Codex Vlaanderen consolidated JSON of the same decree (publisher article-version IDs and dates are metadata, not verified). Passages headed 'TOEKOMSTIG RECHT' in Justel carry the amendments of the decree of 5 June 2026 with entry into force 8 September 2026 per their footnotes.","Current applicability and effective period are unverified beyond the archived footnotes and Codex version dates; check the authentic publication, the implementing decrees and the sectoral decree that declares this framework applicable. No executable rule; empty collections do not imply absence.","The records on Flemish rules that have been brought under this decree were not checked (environment, spatial planning, soil, waste, energy, heritage).","The actor for the transcription is an inference; the text is passive.","Split on 23 December 2026 from lk-5e79b77f-b0c8-4b2a-9e26-6427841de80f; this record states only transcription in the mortgage register (art. 85 § 1).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-5e79b77f-b0c8-4b2a-9e26-6427841de80f","evidenceIds":["e3"],"note":"Atomic successor: transcription in the mortgage register (art. 85 § 1)."}]}
```

## lk-e3d873a3-be88-40e7-87d6-2767c21e8eca

- inputSha256: `91943b011dce976263dda6a8ae9541d008c7f6147a37243a5b3b32663a9dd4f2`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-9e58fda7c7ea67a2b47893ea (context), flemish-single-desk-premiums-decree-2022-02-04/p-5aac8428acc08e5870de7092 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-3cf81c80075861fa8b37649b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e3d873a3-be88-40e7-87d6-2767c21e8eca","kind":"financial","title":"Flemish single-desk premiums decree of 4 February 2022, art. 12 (Energy Decision art. 6.4.1/1/2 in its 2022 wording): declining premium for a rooftop PV installation up to 10 kVA placed by a contractor and put into service in 2021 to 2024, requested within three months","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-5aac8428acc08e5870de7092","quote":"wordt door de elektriciteitsdistributienetbeheerder een premie verleend voor een door een aannemer nieuwe op een dak geplaatste fotovoltaïsche installatie met een maximaal AC-vermogen van de omvormer van 10 kVA volgens de volgende criteria:"},{"id":"e2","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-5aac8428acc08e5870de7092","quote":"Aan de investeerder die daarvoor een aanvraag indient"},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-5aac8428acc08e5870de7092","quote":"kan alleen worden toegekend als voldaan is aan een van de volgende voorwaarden:"},{"id":"e4","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-5aac8428acc08e5870de7092","quote":"1° het gebouw is aangesloten op het elektriciteitsdistributienet vóór 1 januari 2014;"},{"id":"e5","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-5aac8428acc08e5870de7092","quote":"2° de omgevingsvergunning voor stedenbouwkundige handelingen is meer dan vijf jaar geleden verleend en het gebouw voldoet, als dat van toepassing is, aan de EPB-eisen die erop van toepassing zijn, en de EPB-aangifte is ingediend binnen de termijn, vermeld in artikel 11.1.8, § 1, tweede lid, van het Energiedecreet van 8 mei 2009."},{"id":"e6","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-5aac8428acc08e5870de7092","quote":"Per gebouw kan maar één premie voor een fotovoltaïsche installatie worden toegekend, op voorwaarde dat achter het aansluitingspunt in kwestie nog geen andere fotovoltaïsche installatie in dienst is gesteld, met uitzondering van het geval van een eigendomsoverdracht waarbij voorafgaand aan de eigendomsoverdracht de installatie is verwijderd."},{"id":"e7","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-5aac8428acc08e5870de7092","quote":"De fotovoltaïsche installatie mag gedurende een periode van minstens vijftien jaar na de indienstname niet worden verplaatst naar een ander perceel."},{"id":"e8","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-5aac8428acc08e5870de7092","quote":"De premie kan alleen worden toegekend als er binnen de termijn, vermeld in artikel 3.1.52, § 1, vijfde lid, op het toegangspunt een digitale meter is geplaatst."},{"id":"e9","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-5aac8428acc08e5870de7092","quote":"De premie wordt op straffe van onontvankelijkheid aangevraagd samen met de aanmelding van de fotovoltaïsche installatie bij de elektriciteitsdistributienetbeheerder binnen uiterlijk drie maanden na de indienstname van de fotovoltaïsche installatie."},{"id":"e10","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-5aac8428acc08e5870de7092","quote":"1/1/2021-31/12/2022 300 euro vermenigvuldigd met het geïnstalleerde vermogen van de geplaatste zonnepanelen, uitgedrukt in kilowattpiek voor de eerste 4 kilowattpiek, en 150 euro vermenigvuldigd met het extra geïnstalleerde vermogen van de geplaatste zonnepanelen bovenop de eerste 4 kilowattpiek."},{"id":"e11","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-5aac8428acc08e5870de7092","quote":"1/1/2023-31/12/2023 150 euro vermenigvuldigd met het geïnstalleerde vermogen van de geplaatste zonnepanelen, uitgedrukt in kilowattpiek voor de eerste 4 kilowattpiek, en 75 euro vermenigvuldigd met het extra geïnstalleerde vermogen van de geplaatste zonnepanelen bovenop de eerste 4 kilowattpiek."},{"id":"e12","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-5aac8428acc08e5870de7092","quote":"1/1/2024-31/12/2024 75 euro vermenigvuldigd met het geïnstalleerde vermogen"},{"id":"e13","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-5aac8428acc08e5870de7092","quote":"De datum van de indienstname van de fotovoltaïsche installatie bepaalt de premiebedragen en de premievoorwaarden die van toepassing zijn."},{"id":"e14","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-5aac8428acc08e5870de7092","quote":"kan alleen worden uitbetaald voor investeringen met eindfactuur vanaf 2021 en voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum."},{"id":"e15","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-5aac8428acc08e5870de7092","quote":"1/1/2024-31/12/2024 75 euro vermenigvuldigd met het geïnstalleerde vermogen van de geplaatste zonnepanelen, uitgedrukt in kilowattpiek voor de eerste 4 kilowattpiek, en 37,50 euro vermenigvuldigd met het extra geïnstalleerde vermogen van de geplaatste zonnepanelen bovenop de eerste 4 kilowattpiek. Dat extra vermogen komt in aanmerking tot maximaal 2 kilowattpiek extra vermogen van de geplaatste zonnepanelen."},{"id":"e16","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-5aac8428acc08e5870de7092","quote":"is begrensd tot 40% van de investeringskosten, exclusief btw, vermeld op de betreffende facturen."}],"actor":{"text":"The investor who applies for the premium.","evidenceIds":["e1"]},"action":{"text":"May receive from the electricity distribution system operator a premium for a new rooftop photovoltaic installation placed by a contractor, with a maximum inverter AC power of 10 kVA.","evidenceIds":["e2","e1"]},"conditions":[{"text":"The building was connected to the electricity distribution grid before 1 January 2014, or its planning permit was granted more than five years ago, it meets the EPB requirements that apply to it and the EPB declaration was filed in time.","evidenceIds":["e3","e4","e5"]},{"text":"Only one such premium per building, and no other photovoltaic installation may already be in service behind the connection point, except after a transfer of ownership before which the installation was removed. The installation may not be moved to another plot for at least fifteen years after it was put into service.","evidenceIds":["e6","e7"]},{"text":"A digital meter must be placed at the access point within the regulatory period.","evidenceIds":["e8"]}],"timing":[{"text":"The premium is requested, on pain of inadmissibility, together with the registration of the installation, at the latest three months after it was put into service.","evidenceIds":["e9"]},{"text":"Put into service from 1 January 2021 to 31 December 2024 in the 2022 wording; the date of commissioning decides which amount applies.","evidenceIds":["e10","e11","e12","e13"]},{"text":"Paid only for final invoices from 2021 and invoices dated in the 24 months before the application date.","evidenceIds":["e14"]}],"quantities":[{"text":"Per kilowatt-peak for the first 4 kWp, and for at most 2 kWp more: EUR 300 and 150 (2021 and 2022), EUR 150 and 75 (2023), EUR 75 and 37.50 (2024).","evidenceIds":["e10","e11","e15"]},{"text":"Capped at 40% of the investment costs, excluding VAT, on the invoices concerned.","evidenceIds":["e16"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums and amending the Energy Decision of 19 November 2010 and the Decision Flemish Housing Code 2021 (Belgian Official Journal 6 May 2022, no. 2022020665), archived consolidated text updated to 20 June 2025 (SHA-256 45e5fcbe…).","Most articles of this decree replace or insert articles of the Energy Decision of 19 November 2010 or the Decision Flemish Housing Code 2021 as they read in 2022; the current consolidated versions of those decisions were not read when this proposition was written (a later limitation records what they say now), so the amounts, dates and conditions may since have been changed, closed or replaced (for example by the later 'Mijn VerbouwPremie' rules). Treat this as the 2022 wording, not as the rule in force today.","The premium is requested by the investor or resident, not by the contractor; a construction company's role is to issue compliant invoices and certificates. Flie should not compute or claim premium eligibility for a client.","Checked on 10 December 2026 against the saved texts: in the Energy Decision as archived (flemish-energy-decree-2010), art. 6.4.1/1/2 (version from 1 January 2025) lists the premium only for installations put into service in 2021-2022 and in 2023; the 2024 row of the 2022 text is not in it. The three-month rule is still there.","Split on 23 December 2026 from lk-64e1ed08-c35a-472c-8d89-ee43384e5269; this record states only rooftop photovoltaic installations (art. 12; art. 6.4.1/1/2).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-64e1ed08-c35a-472c-8d89-ee43384e5269","evidenceIds":["e2"],"note":"Atomic successor: rooftop photovoltaic installations (art. 12; art. 6.4.1/1/2)."}]}
```

## lk-ed813351-ad08-463d-a170-5de3754575eb

- inputSha256: `03f9963991034999e0cb1a5f4b0e29bac6a631a6e0f114c5703ee713a31fde59`
- dependencyDigests: `{}`
- passages: road-code-1975/p-b3f415516615927788474732 (context), road-code-1975/p-2b1dedac0bcd49515cca219d (cited), road-code-1975/p-51edaa91f897d024451bb8b5 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-c6811e36d20ff58989a2dc30 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-07eb2ebb82cb67391885fc34 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-ee1947cf76b3130ca81e50d7 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-50ca62741d7cd66cc20924e6 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-b5f39022c3539bebdd0f242a (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-da66ec27b48244ef0bde6917 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-5266f9d7f33372debb099edc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ed813351-ad08-463d-a170-5de3754575eb","kind":"obligation","title":"Road Code art. 78.1.1 (Flemish Region from 1 June 2027: Flemish traffic regulation art. 55): whoever carries out works on the public road must signal them; priority, prohibition, mandatory and parking signs need prior authorisation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"road-code-1975","passageId":"p-2b1dedac0bcd49515cca219d","quote":"78.1.1. Het signaleren van de op de openbare weg aangebrachte werken valt ten laste van diegene die de werken uitvoert."},{"id":"e2","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"Art. 55. Het signaleren van werken op de openbare weg valt ten laste van diegene die de werken uitvoert."},{"id":"e3","sourceId":"road-code-1975","passageId":"p-2b1dedac0bcd49515cca219d","quote":"78.1.2. De verkeerstekens moeten weggenomen worden door diegene die de werken uitvoert zodra deze beëindigd zijn."},{"id":"e4","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"Diegene die de werken uitvoert neemt de verkeerstekens, vermeld in het tweede lid, weg, zodra de werken zijn beëindigd."},{"id":"e5","sourceId":"road-code-1975","passageId":"p-2b1dedac0bcd49515cca219d","quote":"Wanneer verkeersborden betreffende de voorrang, verbodsborden, gebodsborden, verkeersborden betreffende het stilstaan en parkeren of voorlopige markeringen die de rijstroken aanduiden moeten worden aangewend, mag deze signalisatie slechts worden aangebracht op voorwaarde dat daartoe toelating is gegeven :"},{"id":"e6","sourceId":"road-code-1975","passageId":"p-2b1dedac0bcd49515cca219d","quote":"- door de Minister tot wiens bevoegdheid het beheer van de autosnelwegen behoort of door zijn gemachtigde, zo het een autosnelweg betreft;"},{"id":"e7","sourceId":"road-code-1975","passageId":"p-2b1dedac0bcd49515cca219d","quote":"- door de burgemeester of zijn gemachtigde zo het een andere openbare weg betreft."},{"id":"e8","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"Als verkeersborden betreffende de voorrang, verbodsborden, gebodsborden, verkeersborden betreffende het stilstaan en parkeren of voorlopige markeringen die de rijstroken aanduiden, moeten worden gebruikt, mogen die verkeerstekens alleen worden aangebracht op voorwaarde dat daarvoor toelating is gegeven door een van de volgende personen:"},{"id":"e9","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"1° de Vlaamse minister, bevoegd voor weggebonden mobiliteit en transport, of de gemachtigde van de minister, als het een autosnelweg betreft;"},{"id":"e10","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"2° de burgemeester of de gemachtigde van de burgemeester, als het een andere openbare weg betreft dan de openbare weg, vermeld in punt 1°."},{"id":"e11","sourceId":"road-code-1975","passageId":"p-2b1dedac0bcd49515cca219d","quote":"<Opgeheven bij DWG 2018-07-17/04, art. 89, 079; Inwerkingtreding : 01-01-2019>"},{"id":"e12","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b5f39022c3539bebdd0f242a","quote":"Art. 61. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt opgeheven."},{"id":"e13","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-da66ec27b48244ef0bde6917","quote":"Art. 62.Dit besluit treedt in werking op [1 1 juni 2027]1."}],"actor":{"text":"Whoever carries out the works on the public road.","evidenceIds":["e1","e2"]},"action":{"text":"Signals the works at its own charge and removes the traffic signs as soon as the works have ended.","evidenceIds":["e1","e3","e2","e4"]},"conditions":[{"text":"Priority signs, prohibition signs, mandatory signs, stopping and parking signs and temporary lane markings may be placed only with authorisation: from the competent minister or the delegate on motorways, from the mayor or the delegate on other public roads. The authorisation states the signs to be used.","evidenceIds":["e5","e6","e7","e8","e9","e10"]}],"timing":[{"text":"Road Code of 1 December 1975, art. 78; repealed in the Walloon Region from 1 January 2019.","evidenceIds":["e1","e11"]},{"text":"In the Flemish Region the Flemish traffic regulation of 19 July 2024 repeals the 1975 regulation (art. 61) and holds the same duty in art. 55, from 1 June 2027 (art. 62).","evidenceIds":["e2","e12","e13"]}],"limitations":["Sources: Road Code of 1 December 1975 (`road-code-1975`) and Flemish government decree of 19 July 2024 (`flemish-traffic-regulation-government-decree-2024-07-19`), Justel consolidations. The Walloon rules that replaced art. 78 there are not stated here.","The repeal in art. 61 has effect only in the Flemish Region; that reading follows from the competence of the Flemish government and is not spelled out in the quoted article.","Split on 23 December 2026 from lk-4decdd2d-ec7a-4049-b184-138f9d1678ab; this record states only the general duty to signal works on the public road.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-4decdd2d-ec7a-4049-b184-138f9d1678ab","evidenceIds":["e1"],"note":"Atomic successor: the general duty to signal works on the public road."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-enforcement-framework-decree-2023 p-1d3f4089f3b7895d549a4867 (context by lk-9eb3f3e0-7489-40fe-ab2b-99a7ba09eb12)

```text
Art. 58. De herstelinstantie kan beslissen tot een gezamenlijke procedure tegen verschillende vermoedelijke overtreders met herstelplicht voor dezelfde publieke schade. De voormelde gezamenlijke procedure heeft al de volgende gevolgen:
1° het voornemen, vermeld in artikel 53, § 1, wordt op hetzelfde ogenblik bekendgemaakt aan alle betrokkenen;
2° de hoorzittingen, vermeld in artikel 53, § 2, eerste lid, 4°, worden gezamenlijk gehouden als dat mogelijk is;
3° over alle betrokkenen wordt beslist in één akte.
Afdeling 5. - Samenloop op het vlak van herstel
```

### flemish-enforcement-framework-decree-2023 p-a16c32852eed0d0c7bb4d2af (cited by lk-9eb3f3e0-7489-40fe-ab2b-99a7ba09eb12)

```text
Art. 59. § 1. Als een vordering die gericht is op het herstel van schade aan private belangen die veroorzaakt zijn door een misdrijf, inbreuk of normschending, niet verenigbaar is met het herstel van publieke schade dat conform artikel 48 is vereist, bepaalt de rechter de verenigbare maatregelen die hij redelijkerwijze passend acht.
Voor de toepassing van deze paragraaf wordt het herstel door een terugkeer naar de referentietoestand die is aangepast aan de wettelijke verplichtingen die er rechtstreeks op van toepassing zijn, altijd als verenigbaar beschouwd met het herstel van publieke schade dat vereist is conform artikel 48.
§ 2. Een publieke herstelmaatregel die met toepassing van dit hoofdstuk in een definitieve beslissing is opgelegd, sluit het opleggen van een nieuwe publieke herstelmaatregel voor dezelfde publieke schade uit, tenzij de maatregel niet langer actueel is of is herroepen.
In het eerste lid wordt verstaan onder een definitieve beslissing: een beslissing die niet meer vatbaar is voor een georganiseerd administratief beroep of een jurisdictioneel beroep.
De regels in deze paragraaf verhinderen nooit dat dezelfde publieke herstelmaatregel die in een definitieve rechterlijke of bestuurlijke beslissing is opgelegd voor dezelfde schade, bijkomend wordt opgelegd aan andere overtreders die voorheen niet zijn vervolgd.
§ 3. Een publieke herstel- en beveiligingsmaatregel opleggen doet geen afbreuk aan de mogelijkheid die aan een bevoegde autoriteit geboden wordt door Vlaamse regelgeving om een bestuurlijke beslissing van schorsing of intrekking van een verleende toestemming, erkenning of vergunning te nemen.
Afdeling 6. - Herstelschikking
```

### flemish-enforcement-framework-decree-2023 p-fa2b8a9d6214ac207c3e5925 (context by lk-9eb3f3e0-7489-40fe-ab2b-99a7ba09eb12)

```text
Art. 60. De herstelinstantie kan onder de volgende voorwaarden met overtreders of andere belanghebbenden een herstelschikking aangaan die gericht is op het vrijwillige herstel van publieke schade:
1° het afgesproken herstel is in overeenstemming met de bepalingen van artikel 48 en is hoofdelijk uit te voeren door de personen met wie de herstelschikking wordt gesloten, onverminderd artikel 61, eerste lid, 6° ;
2° de personen met wie de herstelschikking gesloten wordt, beschikken over de nodige zakelijke en andere rechten om het afgesproken herstel te kunnen uitvoeren;
3° de herstelschikking doet geen afbreuk aan het gezag van gewijsde van overeenkomstig dit decreet tussengekomen rechterlijke beslissingen;
4° de herstelschikking voorziet in een herstel- en betalingstermijn die gefaseerd is als dat nodig is;
5° de herstelschikking stelt een bij miskenning van de gemaakte afspraken te verbeuren dwangsom vast, hetzij op een bedrag ineens, hetzij op een bedrag per tijdseenheid of per overtreding. De dwangsom wordt verbonden aan het geheel van de oplegde maatregelen of aan elke maatregel afzonderlijk, zonder dat de dwangsom betrekking kan hebben op de betaling van geldsommen;
6° de herstelschikking voorziet in de mogelijkheid tot bestuursdwang bij miskenning van de gemaakte afspraken, tenzij dat niet mogelijk of zinvol is gelet op de te herstellen schade.
```

### flemish-enforcement-framework-decree-2023 p-3ef2416e7e6f31b79f75d3f7 (context by lk-9eb3f3e0-7489-40fe-ab2b-99a7ba09eb12, lk-b15bcd95-535b-48bd-ac98-e3e40787157f, lk-c5cdf1b8-5037-4f59-9128-a905f3ce4f18, lk-c615dc04-f69a-4b37-bee7-8ee3d2a69988, lk-db838fb0-2e22-4568-9299-9f87b45c3612)

```text
33° Vlaamse regelgeving: de normen die rechtstreeks op de rechtsonderhorige van toepassing zijn en die een aangelegenheid regelen waarvoor het Vlaamse Gewest of de Vlaamse Gemeenschap bevoegd is;
34° Vlaamse Toezichtcommissie voor de verwerking van persoonsgegevens: de Vlaamse Toezichtcommissie voor de verwerking van persoonsgegevens, vermeld in artikel 10/1 van het decreet van 18 juli 2008 betreffende het elektronische bestuurlijke gegevensverkeer.
----------
(1)<DVR 2026-06-05/07, art. 68, 006; Inwerkingtreding : 08-09-2026>
```

### flemish-enforcement-framework-decree-2023 p-0684d32fe3afaa69f10edd69 (cited by lk-9eb3f3e0-7489-40fe-ab2b-99a7ba09eb12, lk-b15bcd95-535b-48bd-ac98-e3e40787157f, lk-c5cdf1b8-5037-4f59-9128-a905f3ce4f18, lk-c615dc04-f69a-4b37-bee7-8ee3d2a69988, lk-db838fb0-2e22-4568-9299-9f87b45c3612)

```text
Art. 3. Dit decreet is volledig of gedeeltelijk van toepassing op Vlaamse regelgeving als dat bij decreet wordt bepaald en conform de voorwaarden die bepaald zijn in dat voormelde decreet.
In afwijking van het eerste lid zijn artikel 25, 26 en 84 van toepassing op alle Vlaamse regelgeving.
In afwijking van het eerste lid zijn artikel 4, 6 en 77 tot en met 83 van toepassing op Vlaamse regelgeving als de Vlaamse Regering dat bepaalt conform de voorwaarden die de Vlaamse Regering bepaalt.
Dit decreet is niet van toepassing bij de uitoefening van het administratief toezicht, vermeld in artikel 7 van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen.
```

### flemish-enforcement-framework-decree-2023 p-c1c60852399454e8235df631 (context by lk-9eb3f3e0-7489-40fe-ab2b-99a7ba09eb12, lk-b15bcd95-535b-48bd-ac98-e3e40787157f, lk-c5cdf1b8-5037-4f59-9128-a905f3ce4f18, lk-c615dc04-f69a-4b37-bee7-8ee3d2a69988, lk-db838fb0-2e22-4568-9299-9f87b45c3612)

```text
Art. 4. § 1. Met behoud van de mogelijkheid om afschriften op analoge informatiedragers af te leveren, en behoudens technische onmogelijkheid, worden de volgende bestuursdocumenten, die worden opgesteld door de Vlaamse overheid, uitsluitend opgemaakt in elektronische vorm, en voorzien van een gekwalificeerde elektronische handtekening als vermeld in artikel 3, punt 12, van de verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG:
1° de schriftelijke raadgevingen en de waarschuwingen, vermeld in artikel 10;
2° de processen-verbaal, de verslagen van vaststelling, de controleverslagen, vermeld in artikel 9, § 2, van dit decreet, en de administratieve verslagen, vermeld in artikel 9, § 3, van dit decreet;
3° de beslissingen en de kennisgevingen van de beboetingsinstanties, vermeld in artikel 38, § 2, eerste lid, artikel 39 tot en met 41, en artikel 44, 89 en 90 van dit decreet;
4° de geïntegreerde beslissingen, vermeld in artikel 57 van dit decreet, als de beboetingsinstantie en de herstelinstantie die de voormelde beslissingen hebben genomen, tot de Vlaamse overheid behoren;
5° de bestuursdocumenten, vermeld in artikel 82, eerste lid, 4°, van dit decreet, met uitzondering van herstelschikkingen die in een authentieke akte zijn opgenomen.
De Vlaamse Regering kan bijkomende voorwaarden opleggen voor de bestuursdocumenten, vermeld in het eerste lid, en categorieën van bestuursdocumenten uitsluiten voor bepaalde Vlaamse regelgeving. Zij bepaalt welke bestuursdocumenten, opgesteld op basis van Vlaamse regelgeving waarop dit decreet niet van toepassing is, overeenkomen met de in het eerste lid vermelde categorieën.
De in het eerste lid vermelde bestuursdocumenten worden bewaard in een digitaal klassement dat door de Vlaamse Regering ter beschikking wordt gesteld. Het digitaal klassement wordt beheerd door de entiteit die bevoegd is voor het beleidsveld Justitie en Handhaving.
Het digitaal klassement garandeert gedurende de volledige levenscyclus van de bestuursdocumenten dat:
1° er geen informatieverlies optreedt;
2° de leesbaarheid op lange termijn gegarandeerd blijft;
3° er geen wijzigingen doorgevoerd kunnen worden;
4° de vertrouwelijkheid van de persoonsgegevens gegarandeerd blijft;
5° elke actie die impact kan hebben op de integriteit en de authenticiteit van het bestuursdocument, wordt geregistreerd, met inbegrip van de gegevens die het mogelijk maken de identiteit van de dader of daders vast te stellen.
§ 2. De volgende bestuursdocumenten worden ook opgenomen in het digitaal klassement, vermeld in paragraaf 1, derde lid:
1° andere bestuursdocumenten dan de bestuursdocumenten, vermeld in paragraaf 1, die door de beboetingsinstantie of de herstelinstantie worden toegevoegd aan respectievelijk het bestuurlijk sanctiedossier of het hersteldossier;
2° de beslissingen die genomen zijn naar aanleiding van een administratief of jurisdictioneel beroep tegen de beslissingen, vermeld in paragraaf 1, eerste lid.
§ 3. Behoudens technische onmogelijkheid worden de toegankelijkheid en kennisgeving van de bestuursdocumenten, vermeld in paragraaf 1 en 2, voor bestuurlijke overheden en het openbaar ministerie, verzekerd op elektronische wijze, via een beveiligd portaal.
In de mate waarin deze registers toegang verlenen tot de bestuursdocumenten, vermeld in paragraaf 1 en 2, worden ook het bestuurlijk sanctieregister, vermeld in artikel 77, en het maatregelenregister, vermeld in artikel 81, beschouwd als een beveiligd portaal als vermeld in het eerste lid.
De overheidsinstantie die bevoegd is voor de kennisgeving of om de digitale toegang te verlenen, verifieert het recht om de bestuursdocumenten via het beveiligd portaal, vermeld in het eerste lid, te raadplegen. De voormelde verificatie gebeurt met een techniek of procedure die het gebruiksrecht van de persoon waarborgt op een aantoonbare wijze, die aan de omstandigheden is aangepast. De overheidsinstantie stelt die techniek of procedure en de daarbij geraadpleegde informatiebronnen vast.
```

### flemish-enforcement-framework-decree-2023-codex p-01f5ed32816bd788b6dd5a5f (context by lk-9eb3f3e0-7489-40fe-ab2b-99a7ba09eb12)

```text
§1. Als een vordering die gericht is op het herstel van schade aan private belangen die veroorzaakt zijn door een misdrijf, inbreuk of normschending, niet verenigbaar is met het herstel van publieke schade dat conform artikel 48 is vereist, bepaalt de rechter de verenigbare maatregelen die hij redelijkerwijze passend acht.
Voor de toepassing van deze paragraaf wordt het herstel door een terugkeer naar de referentietoestand die is aangepast aan de wettelijke verplichtingen die er rechtstreeks op van toepassing zijn, altijd als verenigbaar beschouwd met het herstel van publieke schade dat vereist is conform artikel 48.
```

### flemish-enforcement-framework-decree-2023-codex p-f4c9967f12bc5cbefc9dedc0 (cited by lk-9eb3f3e0-7489-40fe-ab2b-99a7ba09eb12)

```text
§2. Een publieke herstelmaatregel die met toepassing van dit hoofdstuk in een definitieve beslissing is opgelegd, sluit het opleggen van een nieuwe publieke herstelmaatregel voor dezelfde publieke schade uit, tenzij de maatregel niet langer actueel is of is herroepen.
In het eerste lid wordt verstaan onder een definitieve beslissing: een beslissing die niet meer vatbaar is voor een georganiseerd administratief beroep of een jurisdictioneel beroep.
De regels in deze paragraaf verhinderen nooit dat dezelfde publieke herstelmaatregel die in een definitieve rechterlijke of bestuurlijke beslissing is opgelegd voor dezelfde schade, bijkomend wordt opgelegd aan andere overtreders die voorheen niet zijn vervolgd.
```

### flemish-enforcement-framework-decree-2023-codex p-bf4f62768b9fd35662cb40c0 (context by lk-9eb3f3e0-7489-40fe-ab2b-99a7ba09eb12)

```text
§3. Een publieke herstel- en beveiligingsmaatregel opleggen doet geen afbreuk aan de mogelijkheid die aan een bevoegde autoriteit geboden wordt door Vlaamse regelgeving om een bestuurlijke beslissing van schorsing of intrekking van een verleende toestemming, erkenning of vergunning te nemen.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-8486f8462bd69beb9967c27f (context by lk-a634ac50-fd2f-4ab2-a9cb-305423251d05, lk-bc801d32-2a8e-4646-8705-06b3074457ff)

```text
6) hoger dan 100 kW: 17.400 euro + 60 euro * (vermogen-100) met een maximum van 23.500 euro
";
2° in het vierde lid wordt de zinsnede "of een lucht-waterwarmtepomp" vervangen door de zinsnede ", een lucht-waterwarmtepomp of een hybride lucht-waterwarmtepomp".]1
----------
(1)<BVR 2022-05-20/19, art. 21, 002; Inwerkingtreding : 01-07-2022>
```

### flemish-single-desk-premiums-decree-2022-02-04 p-6ce5dd2390983c235d4ca200 (cited by lk-a634ac50-fd2f-4ab2-a9cb-305423251d05; excerpt; retrieve the complete passage with source.passages)

```text
Art. 22. In titel VI, hoofdstuk IV, afdeling I, onderafdeling 1, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en het laatst gewijzigd bij het besluit van 9 juli 2021, wordt een artikel 6.4.1/5/2 ingevoegd, dat luidt als volgt:
"Art. 6.4.1/5/2. § 1. Elke elektriciteitsdistributienetbeheerder verleent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen in het Vlaamse Gewest die aangesloten zijn op het elektriciteitsdistributienet en op de aanvraagdatum minstens 15 jaar oud zijn, een premie van maximaal 20.000 euro voor de energiezuinige aanpassing van de binnenverlichting, uitgevoerd door een aannemer.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties, vermeld in het eerste lid, of de uitvoerders respectievelijk aannemers van die werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de premie voor de energiezuinige aanpassing van de binnenverlichting. De minister stelt de hoogte van de premie vast aan de hand van de technische prestaties en het geïnstalleerde vermogen van de installatie.
De ouderdom van het gebouw wordt gecontroleerd aan de hand van de aansluitingsdatum op het elektriciteitsdistributienet of op basis van de meest recente gegevens van de Federale Overheidsdienst Financiën. Bij betwisting geldt de oudste van de twee data.
§ 2. Elke elektriciteitsdistributienetbeheerder verleent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen in het Vlaamse Gewest die op datum van de premieaanvraag minstens 5 jaar oud zijn, een premie als een uitgevoerde energiestudie of energieaudit aantoont dat een investering in het gebouw een belangrijke energiebesparing oplevert in vergelijking met de bestaande situatie en als die investering ook daadwerkelijk is uitgevoerd.
De premie bedraagt 0,035 euro per bespaarde kWh primaire energie, zoals berekend in de energiestudie of energieaudit, tot maximaal 25.000 euro per project en per jaar, als de terugverdientermijn van de investering langer is dan twee jaar. In geval van nieuwe installaties of uitbreidingen worden alleen de meerkosten en de meerbesparing ten opzichte van de standaardinvestering in rekening gebracht. De elektriciteitsdistributienetbeheerder voert een administratieve controle uit op de energiestudies of de energieaudits die bij een premieaanvraag zijn gevoegd. Het VEKA voert steekproefsgewijs inhoudelijke en technische controles uit op de energiestudies of de energieaudits die bij een premieaanvraag zijn gevoegd. De elektriciteitsdistributienetbeheerder houdt bij het verdere beheer van de premieaanvraag, tot zes maanden na de indiening ervan, rekening met de opmerkingen die het VEKA gemaakt heeft naar aanleiding van een controle. Als na controle blijkt dat de bespaarde hoeveelheid primaire energie verkeerd is berekend in de energiestudie of in de energieaudit, wordt de steun berekend op basis van de gecorrigeerde hoeveelheid primaire energiebesparing. Als na controle blijkt dat de terugverdientermijn kleiner is dan of gelijk is aan twee jaar, wordt de premie tot 0 euro teruggebracht.
Het VEKA kan nadere regels vastleggen over de manier waarop de terugverdientermijn en de primaire energiebesparing in de energiestudie of energieaudit moeten worden berekend.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden, producten en installaties of de uitvoerders respectievelijk plaatsers van die werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de investeringssteun.
De premie kan niet worden toegekend voor de maatregelen, vermeld in artikel 6.4.1/5, artikel 6.4.1/5/1 en artikel 6.4.1/5/2, § 1, en kan niet worden gecumuleerd met andere premies of groenestroomcertificaten of warmtekrachtcertificaten van de Vlaamse overheid voor dezelfde investering. Cumulatie met waarborgen die verleend zijn door de Vlaamse overheid, of ecologiesteun voor dezelfde investering is wel toegelaten.
§ 3. Elke elektriciteitsdistributienetbeheerder verleent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen die zijn aangesloten op het elektriciteitsdistributienet, een premie van 12 euro per m2 dakoppervlakte voor de gelijktijdige investering in de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak en de plaatsing van een nieuwe fotovoltaïsche installatie op het dak van een gebouw op de eigen site en waarbij de oppervlakte van de nieuw geplaatste fotovoltaïsche zonnepanelen in verhouding tot de totale gesaneerde dakoppervlakte minstens 10% bedraagt. De premie wordt begrensd tot 50% van de investeringskosten aangaande de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak en de afvoer van het asbesthoudend materiaal, vermeld op de betreffende facturen, exclusief btw.
De premie, vermeld in het eerste lid, kan alleen worden toegekend als het gebouw is aangesloten op het elektriciteitsdistributienet voor 1 januari 2006 of als de aanvraag van een stedenbouwkundige vergunning voor het gebouw dateert van voor 1 januari 2006. Een herbouw, vermeld in artikel 1.1.1, 47/2°, komt niet in aanmerking.
De premie, vermeld in het eerste lid, kan alleen worden toegekend als de fotovoltaïsche installatie wordt geplaatst of gevalideerd door een persoon die beschikt over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 1°.
De premie, vermeld in het eerste lid
[... 2891 characters after]
```

### flemish-single-desk-premiums-decree-2022-02-04 p-1a60af34109104b553abeeed (context by lk-a634ac50-fd2f-4ab2-a9cb-305423251d05)

```text
1° het ingevulde aanvraagformulier met minstens de volgende vermeldingen:
a) het aantal nieuw geplaatste fotovoltaïsche zonnepanelen;
b) de oppervlakte per nieuw geplaatst fotovoltaïsch zonnepaneel;
c) het g-nummer dat door de elektriciteitsdistributienetbeheerder toegekend wordt aan de fotovoltaïsche installatie bij aanmelding;
d) een verklaring dat de fotovoltaïsche zonnepanelen werden geplaatst op het dak van een gebouw op de eigen site;
e) een verklaring dat de persoon die de kwaliteitsvolle uitvoering van de plaatsing van de fotovoltaïsche zonnepanelen valideert, beschikt over een certificaat van bekwaamheid, vermeld in artikel 8.5.1, § 1, 1°, alsook het certificeringsnummer van deze persoon;
2° de door de aannemer ingevulde en ondertekende attesten en de facturen die samen met het aanvraagformulier meegeleverd worden en die betrekking hebben op de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak en de afvoer van het asbesthoudend materiaal, die samen minstens volgende vermeldingen bevatten:
a) de kostprijs van de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak;
b) de kostprijs van de afvoer van het asbesthoudend materiaal;
c) de asbesthoudende dak- of onderdakoppervlakte in vierkante meter per type asbesthoudend materiaal (asbestcement onderdak, dakleien, golfplaten) dat werd verwijderd;
d) de datum van aangifte gevaarlijke werken 30bis bij de Sociale Zekerheid of de datum van melding van de uitvoering van de asbestverwijdering bij de FOD Werkgelegenheid, Arbeid en Sociaal Overleg, conform de bepalingen in de Codex over het welzijn op het werk;
e) een verklaring dat het asbest volledig werd verwijderd van het dak of onderdak;
f) een verklaring dat het volledige asbesthoudende dakdeel werd vernieuwd;
g) een verklaring dat de verwijdering van de volledige asbesthoudende dakbedekking of het volledige asbesthoudend onderdak betrekking heeft op een niet-verwarmd gebouw, dat geen woning, wooneenheid of woongebouw is;
h) een verklaring dat de persoon die de asbestverwijdering uitvoerde, beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
i) een verklaring dat de uitvoerende werknemers of de zelfstandige aannemer het asbest verwijderde volgens de code van goede praktijk van OVAM "Veilig werken met asbestdaken en -gevels" ofwel de vermelding dat de aannemer lid is van het `Asbestcharter voor dakaannemers'.
In afwijking van het achtste lid, 2°, moeten investeerders die deelnemen aan een sectorprotocol asbestafbouwbeleid waar de aanbesteding voor de afvoer van het asbesthoudend materiaal mee deel van uitmaakt, geen factuur voorleggen voor wat betreft de afvoer van het asbesthoudend materiaal.
Per gebouw, vermeld in het eerste lid, kan maar één premie voor de gelijktijdige asbestverwijdering en plaatsing van een fotovoltaïsche installatie worden toegekend.
§ 4. De beheerder van het plaatselijk vervoernet van elektriciteit verleent aan investeerders in andere gebouwen dan woningen, wooneenheden, woongebouwen of collectieve woongebouwen die zijn aangesloten op het plaatselijk vervoernet van elektriciteit of die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan zijn plaatselijk vervoernet van elektriciteit, investeringssteun voor energiebesparende werkzaamheden in de gebouwen in kwestie, als die gebouwen in het Vlaamse Gewest liggen.
De investeringssteun kan alleen worden toegekend als een uitgevoerde energiestudie of energieaudit aantoont dat een investering in het gebouw een belangrijke energiebesparing oplevert in vergelijking met de bestaande situatie, als de investering een terugverdientermijn heeft die langer is dan twee jaar en als de investering ook daadwerkelijk is uitgevoerd.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-0360603777c6b42f29da643f (context by lk-a634ac50-fd2f-4ab2-a9cb-305423251d05)

```text
Art. 16. In artikel 5.7.1, eerste lid, 1°, o) van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022, worden de woorden "professioneel invorderingsbureau" vervangen door de zinsnede "onderneming die voor rekening van de leverancier onbetaalde schulden minnelijk zal invorderen of die tegen betaling overgenomen schuldvorderingen minnelijk zal invorderen, in het kader van de toepassing van artikel XIX.20, § 1 van het Wetboek van economisch recht".
```

### flemish-energy-climate-amending-decree-2026-05-29 p-7369de9097f82bead196f68d (cited by lk-a634ac50-fd2f-4ab2-a9cb-305423251d05)

```text
Art. 17. In artikel 6.4.1/5/2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 12 december 2025 worden de volgende wijzigingen aangebracht:
1° paragraaf 1 wordt opgeheven;
2° paragraaf 2 wordt opgeheven;
3° paragraaf 4 wordt opgeheven;
4° in paragraaf 5, eerste lid wordt de zin "De premie vermeld in paragraaf 1, wordt altijd begrensd tot maximum 40% van de in aanmerking komende investeringskosten, exclusief btw." opgeheven;
5° in paragraaf 5, eerste lid wordt de zinsnede "2," opgeheven;
6° in paragraaf 5, eerste lid wordt de zinsnede "en 4," opgeheven;
7° in paragraaf 5, worden het tweede lid tot en met het derde lid opgeheven;
8° in paragraaf 6 wordt de zinsnede "1, 2," opgeheven;
9° in paragraaf 6 wordt de zinsnede "en 4" opgeheven.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-cb907779d5159db7e3920032 (context by lk-a634ac50-fd2f-4ab2-a9cb-305423251d05)

```text
Art. 18. In artikel 6.4.1/6, § 5, eerste lid van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022, wordt de zinsnede "6.4.1/5/2, § 1," vervangen door de zinsnede "6.4.1/5/1,".
```

### flemish-energy-climate-amending-decree-2026-05-29 p-46045bb50572ae134e67d5df (context by lk-a634ac50-fd2f-4ab2-a9cb-305423251d05)

```text
Artikel 35 en 53 zijn uitsluitend van toepassing op alle EPB-dossiers waarvoor op de datum van inwerkingtreding van artikel 53 de definitieve EPB-aangifte nog niet werd ingediend.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-af3bdf0dcf39ffa497ece9d5 (cited by lk-a634ac50-fd2f-4ab2-a9cb-305423251d05)

```text
Art. 69. Artikel 48 treedt in werking op de dag van de bekendmaking ervan in het Belgisch Staatsblad.
Artikelen 31 en 42 treden in werking op 1 juli 2026.
Artikelen 43 tot en met 47 treden in werking op 1 september 2026.
Artikelen 17, 18 en 26 treden in werking op 1 januari 2027.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-737d3511083b71c08399e922 (context by lk-a634ac50-fd2f-4ab2-a9cb-305423251d05)

```text
Art. 70. De Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het klimaat, zijn, ieder wat de eigen bevoegdheid betreft, belast met de uitvoering van dit besluit.
Brussel, 29 mei 2026.
De minister-president van de Vlaamse Regering,
M. DIEPENDAELE
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
H. BONTE
```

### flemish-enforcement-framework-decree-2023 p-071af930883186021b691e8e (context by lk-b15bcd95-535b-48bd-ac98-e3e40787157f)

```text
Art. 17. § 1. Toezichthouders hebben het recht om dieren, voorwerpen, dragers van informatie en documenten in welke vorm ook in bewaring te nemen of op een andere wijze in zekerheid te brengen als ze voor het bewijs van een misdrijf of inbreuk van belang kunnen zijn of het voorwerp kunnen uitmaken van een strafrechtelijk beslag of van een bestuurlijk beslag als vermeld in hoofdstuk 10, afdeling 3. Toezichthouders kunnen daarvoor tot verzegeling overgaan.
De houder van de voorwerpen, dragers of documenten legt die op het eerste verzoek van de toezichthouder voor en overhandigt ze aan de toezichthouder.
§ 2. Toezichthouders maken zo spoedig mogelijk en als dat mogelijk is ter plaatse, een akte van bewaring op met vermelding van de dieren, voorwerpen, dragers en documenten die in bewaring worden genomen of op een andere wijze in zekerheid worden gebracht. Toezichthouders bezorgen de houder onmiddellijk een afschrift van de akte en delen de houder mee waar de dieren, voorwerpen, dragers en documenten worden bewaard of in zekerheid gebracht. De akte vermeldt of de houder kennis heeft genomen van de akte en of de houder al dan niet akkoord gaat met de bewaring of verzekering.
§ 3. De dieren, voorwerpen, dragers en documenten worden teruggegeven aan de rechthebbende of de houder als de maatregel van bewaring niet binnen twee weken is omgezet naar een strafrechtelijk of bestuurlijk beslag.
```

### flemish-enforcement-framework-decree-2023 p-9489bb6cd8d0c765abaf18f9 (cited by lk-b15bcd95-535b-48bd-ac98-e3e40787157f)

```text
Art. 18. § 1. Behalve in de gevallen, vermeld in paragraaf 2, hebben toezichthouders het recht om bij dag en bij nacht, zonder voorafgaande aankondiging, elke plaats, met inbegrip van vervoermiddelen, vrij te betreden. Bij het betreden van bedrijfsruimten nemen de toezichthouders de interne en externe veiligheidsprocedures in acht.
§ 2. Toezichthouders hebben toegang tot de bewoonde ruimtes in een van de volgende gevallen:
1° de persoon die het werkelijk genot heeft van de ruimte, heeft er voorafgaandelijk en schriftelijk toestemming voor gegeven;
2° de politierechter heeft daarvoor vooraf een machtiging tot betreding verleend. Betreding is alleen mogelijk tussen 5 uur en 21 uur, tenzij de rechter op gemotiveerd verzoek de betreding ook buiten die uren heeft toegestaan, met opgave van de toezichtrechten die daarbij mogen worden ingezet en de bijzondere redenen waarom dat alleen doelmatig kan buiten die uren.
De bedrijfsruimten worden gelijkgesteld met bewoonde ruimtes als vermeld in het eerste lid, als de daar ontwikkelde activiteiten een privékarakter vertonen.
De politierechter bepaalt de geldigheidsduur van de machtiging, vermeld in het eerste lid, 2°, die niet langer mag zijn dan één maand. De toezichthouder toont onmiddellijk de machtiging die voor de betreding verleend is.
§ 3. De toezichthouder heeft altijd toegang tot bewoonde ruimtes als dat noodzakelijk is om dringende redenen bij nakend onheil of bij ramp.
§ 4. Naar aanleiding van een betreding op grond van paragraaf 2 en 3 wordt een volledige lijst van alle tijdens de betreding uitgeoefende toezichtrechten opgenomen in het proces-verbaal of verslag van vaststelling dat naar aanleiding daarvan wordt opgesteld, of in een betredingsrapport als er geen proces-verbaal of verslag is opgemaakt.
```

### flemish-enforcement-framework-decree-2023 p-8ad028c2358a19d2bf23bbd3 (cited by lk-b15bcd95-535b-48bd-ac98-e3e40787157f)

```text
Art. 19. Het nemen van toegang tot een informaticasysteem in het kader van de uitoefening van toezichtrechten is, bij gebreke aan de voorafgaande toestemming van de verantwoordelijke voor het informaticasysteem, onderworpen aan de machtiging van de politierechter, bedoeld in artikel 18, § 2. Voordat het onderzoek wordt aangevat, wordt elke externe verbinding van dat informaticasysteem verhinderd.
Als in de betrokken informaticasystemen opgeslagen gegevens aangetroffen worden die in aanmerking komen om in bewaring te nemen met toepassing van artikel 17, maar de bewaarneming van de drager daarvan niet wenselijk is, worden die gegevens en de gegevens die noodzakelijk zijn om die te kunnen verstaan, gekopieerd op dragers die toebehoren aan de overheid. In geval van dringendheid of om technische redenen, kunnen dragers gebruikt worden die ter beschikking staan van personen die gerechtigd zijn om het informaticasysteem te gebruiken.
Als de gegevens, vermeld in het tweede lid, het voorwerp van de inbreuk of het misdrijf vormen of voortgekomen zijn uit de inbreuk of het misdrijf of als ze een gevaar opleveren voor de integriteit van informaticasystemen of gegevens die door middel daarvan worden opgeslagen, verwerkt of overgedragen, worden alle passende technische middelen aangewend om die gegevens ontoegankelijk te maken of, nadat daarvan een kopie is genomen, te verwijderen. In andere gevallen kan het verdere gebruik van alle of een deel van die gegevens worden toegestaan als dat geen gevaar voor de vervolging oplevert.
Tenzij de identiteit of woonplaats van de verantwoordelijke van het informaticasysteem redelijkerwijze niet achterhaald kan worden, wordt die verantwoordelijke zo spoedig mogelijk op de hoogte gebracht van het onderzoek van het informaticasysteem. De verantwoordelijke ontvangt in voorkomend geval een samenvatting van de gegevens die zijn gekopieerd, ontoegankelijk gemaakt of verwijderd conform het derde lid.
De passende technische middelen worden aangewend om de integriteit en de vertrouwelijkheid van de gegevens, vermeld in het tweede lid, te waarborgen en om ze te bewaren. De voormelde verplichting geldt ook als gegevens die worden opgeslagen, verwerkt of overgedragen in een informaticasysteem, samen met hun drager in bewaring worden genomen.
Afdeling 3. - Bevoegdheden van de toezichthouder in het kader van opsporing
```

### flemish-enforcement-framework-decree-2023-codex p-d5de12d4d3637dd78f7be3d8 (context by lk-b15bcd95-535b-48bd-ac98-e3e40787157f)

```text
§1. Behalve in de gevallen, vermeld in paragraaf 2, hebben toezichthouders het recht om bij dag en bij nacht, zonder voorafgaande aankondiging, elke plaats, met inbegrip van vervoermiddelen, vrij te betreden. Bij het betreden van bedrijfsruimten nemen de toezichthouders de interne en externe veiligheidsprocedures in acht.
```

### flemish-enforcement-framework-decree-2023-codex p-312d253755cc6238d8305d57 (cited by lk-b15bcd95-535b-48bd-ac98-e3e40787157f)

```text
§2. Toezichthouders hebben toegang tot de bewoonde ruimtes in een van de volgende gevallen:
1° de persoon die het werkelijk genot heeft van de ruimte, heeft er voorafgaandelijk en schriftelijk toestemming voor gegeven;
2° de politierechter heeft daarvoor vooraf een machtiging tot betreding verleend. Betreding is alleen mogelijk tussen 5 uur en 21 uur, tenzij de rechter op gemotiveerd verzoek de betreding ook buiten die uren heeft toegestaan, met opgave van de toezichtrechten die daarbij mogen worden ingezet en de bijzondere redenen waarom dat alleen doelmatig kan buiten die uren.
De bedrijfsruimten worden gelijkgesteld met bewoonde ruimtes als vermeld in het eerste lid, als de daar ontwikkelde activiteiten een privékarakter vertonen.
De politierechter bepaalt de geldigheidsduur van de machtiging, vermeld in het eerste lid, 2°, die niet langer mag zijn dan één maand. De toezichthouder toont onmiddellijk de machtiging die voor de betreding verleend is.
```

### flemish-enforcement-framework-decree-2023-codex p-1460e0416ba8b3f8fc8df6c6 (context by lk-b15bcd95-535b-48bd-ac98-e3e40787157f)

```text
§3. De toezichthouder heeft altijd toegang tot bewoonde ruimtes als dat noodzakelijk is om dringende redenen bij nakend onheil of bij ramp.
```

### flemish-enforcement-framework-decree-2023-codex p-3e146d2c0b39da5dd3c4bf19 (context by lk-b15bcd95-535b-48bd-ac98-e3e40787157f)

```text
§4. Naar aanleiding van een betreding op grond van paragraaf 2 en 3 wordt een volledige lijst van alle tijdens de betreding uitgeoefende toezichtrechten opgenomen in het proces-verbaal of verslag van vaststelling dat naar aanleiding daarvan wordt opgesteld, of in een betredingsrapport als er geen proces-verbaal of verslag is opgemaakt.
```

### flemish-enforcement-framework-decree-2023-codex p-472dcd8922df03d2271ab223 (cited by lk-b15bcd95-535b-48bd-ac98-e3e40787157f)

```text
Het nemen van toegang tot een informaticasysteem in het kader van de uitoefening van toezichtrechten is, bij gebreke aan de voorafgaande toestemming van de verantwoordelijke voor het informaticasysteem, onderworpen aan de machtiging van de politierechter, bedoeld in artikel 18, §2. Voordat het onderzoek wordt aangevat, wordt elke externe verbinding van dat informaticasysteem verhinderd.
Als in de betrokken informaticasystemen opgeslagen gegevens aangetroffen worden die in aanmerking komen om in bewaring te nemen met toepassing van artikel 17, maar de bewaarneming van de drager daarvan niet wenselijk is, worden die gegevens en de gegevens die noodzakelijk zijn om die te kunnen verstaan, gekopieerd op dragers die toebehoren aan de overheid. In geval van dringendheid of om technische redenen, kunnen dragers gebruikt worden die ter beschikking staan van personen die gerechtigd zijn om het informaticasysteem te gebruiken.
Als de gegevens, vermeld in het tweede lid, het voorwerp van de inbreuk of het misdrijf vormen of voortgekomen zijn uit de inbreuk of het misdrijf of als ze een gevaar opleveren voor de integriteit van informaticasystemen of gegevens die door middel daarvan worden opgeslagen, verwerkt of overgedragen, worden alle passende technische middelen aangewend om die gegevens ontoegankelijk te maken of, nadat daarvan een kopie is genomen, te verwijderen. In andere gevallen kan het verdere gebruik van alle of een deel van die gegevens worden toegestaan als dat geen gevaar voor de vervolging oplevert.
Tenzij de identiteit of woonplaats van de verantwoordelijke van het informaticasysteem redelijkerwijze niet achterhaald kan worden, wordt die verantwoordelijke zo spoedig mogelijk op de hoogte gebracht van het onderzoek van het informaticasysteem. De verantwoordelijke ontvangt in voorkomend geval een samenvatting van de gegevens die zijn gekopieerd, ontoegankelijk gemaakt of verwijderd conform het derde lid.
De passende technische middelen worden aangewend om de integriteit en de vertrouwelijkheid van de gegevens, vermeld in het tweede lid, te waarborgen en om ze te bewaren. De voormelde verplichting geldt ook als gegevens die worden opgeslagen, verwerkt of overgedragen in een informaticasysteem, samen met hun drager in bewaring worden genomen.
```

### flemish-enforcement-framework-decree-2023-codex p-7be479cfd700c6b8340abbb3 (context by lk-b15bcd95-535b-48bd-ac98-e3e40787157f)

```text
§1. Naast de bevoegdheden die de toezichthouders rechtstreeks ontlenen aan de hoedanigheden, vermeld in artikel 8, §1, derde lid, beschikken de toezichthouders voor het opsporingsonderzoek over de toezichtrechten, vermeld in afdeling 2, en de bevoegdheden, vermeld in deze afdeling.
```

### flemish-enforcement-framework-decree-2023 p-d4a3d6d6e0f57389e397ebd0 (context by lk-b15bcd95-535b-48bd-ac98-e3e40787157f)

```text
Art. 20. § 1. Naast de bevoegdheden die de toezichthouders rechtstreeks ontlenen aan de hoedanigheden, vermeld in artikel 8, § 1, derde lid, beschikken de toezichthouders voor het opsporingsonderzoek over de toezichtrechten, vermeld in afdeling 2, en de bevoegdheden, vermeld in deze afdeling.
§ 2. Verdachten zijn in het kader van een opsporingsonderzoek nooit verplicht om belastende verklaringen over hun deelname aan het misdrijf of de inbreuk af te leggen.
Verdachten zijn in het kader van een opsporingsonderzoek alleen verplicht om documenten, informatiedragers en ander materiaal te verschaffen die een bestaan kennen onafhankelijk van hun wil en waar specifiek om wordt verzocht.
De toezichthouder brengt de verdachte van de in deze paragraaf vermelde rechten op de hoogte telkens hij hem in het kader van een opsporingsonderzoek om inlichtingen vraagt of hem verzoekt documenten, informatiedragers en ander materiaal te verschaffen.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-10b8243bc8adc8a568eddf2f (context by lk-bc801d32-2a8e-4646-8705-06b3074457ff)

```text
Art. 18. Artikel 6.4.1/4 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 11 december 2020, wordt vervangen door wat volgt:
"Art. 6.4.1/4. De elektriciteitsdistributienetbeheerder biedt een premie van 200 euro voor energiezuinige huishoudtoestellen:
1° aan elke beschermde afnemer die erom verzoekt, in de vorm van een kortingsbon ter waarde van 200 euro voor de aankoop van een nieuwe energiezuinige koelkast met of zonder vriesvak, een nieuwe energiezuinige wasmachine, een nieuwe energiezuinige diepvriezer of een nieuwe energiezuinige droogkast;
2° aan een niet-commerciële instelling of publiekrechtelijke rechtspersoon die erom verzoekt, in het kader van de verhuur met inbegrepen service- en reparatiekosten op een termijn van tien jaar van een nieuwe energiezuinige koelkast met of zonder vriesvak, een nieuwe energiezuinige wasmachine, een nieuwe energiezuinige diepvriezer of een nieuwe energiezuinige droogkast aan een beschermde afnemer en als die verhuur onderdeel vormt van een traject met het oog op begeleiding bij het aanpakken van energiearmoede.
Het VEKA bepaalt, rekening houdend met de Europese energielabels die aan koelkasten, diepvriezers, droogkasten en wasmachines worden toegekend, het minimale kwaliteitslabel waaraan de toestellen moeten voldoen.
Binnen een periode van vierentwintig maanden kan de premie vermeld in het eerste lid, in de vorm van een kortingsbon voor de aankoop per uitvoeringsadres niet meer dan vier keer worden aangevraagd en maar een keer voor hetzelfde type toestel. Bijkomende aanvragen binnen diezelfde periode komen in geen geval in aanmerking voor de kortingsbonnen vermeld in het eerste lid.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-4bd7238da36d2fdc080c179c (cited by lk-bc801d32-2a8e-4646-8705-06b3074457ff; excerpt; retrieve the complete passage with source.passages)

```text
Art. 19. Artikel 6.4.1/5 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 9 juli 2021, wordt vervangen door wat volgt:
"Art. 6.4.1/5. Aan de investeerder die daarvoor een aanvraag indient, worden premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in andere bestaande gebouwen dan premiewoningen, woongebouwen en collectieve woongebouwen, of gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen:
1° een premie van 4 euro per m2 voor door een aannemer nieuw geplaatste dak- of zoldervloerisolatie, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 4,5 m2K/W bedraagt;
2° een premie van 5 euro per m2 voor door een aannemer nieuw geplaatste spouwmuurisolatie in een buitenmuur, op voorwaarde dat de gebruikte materialen, de plaatsingstechnieken en de plaatsers volledig voldoen aan de STS, vermeld in artikel 1, 1°, van het Koninklijk Besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties, voor de plaatsing van isolatie in spouwmuren;
3° een premie van 30 euro per m2 voor door een aannemer nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 3 m2K/W bedraagt;
4° een premie van 15 euro per m2 voor door een aannemer nieuw geplaatste isolatie aan de binnenkant van een buitenmuur, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt. De uitgevoerde werkzaamheden moeten worden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden, of de isolatiematerialen moeten worden geplaatst door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid als vermeld in artikel 8.5.1, § 1, 8°, van dit besluit. Als de voormelde aannemer niet beschikt over het voormelde certificaat van bekwaamheid, moet de kwaliteitsvolle uitvoering gevalideerd worden door een persoon die beschikt over een certificaat van bekwaamheid als vermeld in artikel 8.5.1, § 1, 8° ;
5° een premie van 6 euro per m2 voor door een aannemer nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt;
6° een premie van 16 euro per m2 voor door een aannemer nieuw geplaatste oppervlakte beglazing, op voorwaarde dat de nieuw geplaatste beglazing een warmtedoorgangscoëfficiënt U van maximaal 1,0 W/m2K heeft.
De premies, vermeld in het eerste lid, worden telkens begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw.
De premie voor nieuw geplaatste dak- of zoldervloerisolatie, vermeld in het eerste lid, 1°, wordt verhoogd met 8 euro per m2 als de plaatsing van de dak- of zoldervloerisolatie wordt voorafgegaan door de verwijdering van asbesthoudende dakbedekking of een asbesthoudend onderdak. De som van de premie, vermeld in het eerste lid, 1°, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw. De verhogingen zijn van toepassing op eindfacturen vanaf 1 januari 2021 tot en met 31 december 2022.
De premie voor nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in het eerste lid, 3°, wordt verhoogd met 8 euro per m2 als de plaatsing van isolatie aan de buitenkant van een buitenmuur wordt voorafgegaan door de verwijdering van asbesthoudende gevelbekleding. De som van de premie, vermeld in het eerste lid, 3°, en de verhoging, vermeld in dit lid, is begrensd tot 50% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw. De verhogingen zijn van toepassing op eindfacturen vanaf 1 januari 2021 tot en met 31 december 2022.
Opdat de verwijdering van asbest, vermeld in het derde en vierde lid, wordt beschouwd als voorafgaand aan de plaatsing van nieuwe isolatie, moet voldaan zijn aan de volgende voorwaarden:
1° de eindfacturen van de investeringen in enerzijds dak- of zoldervloerisolatie of muurisolatie en anderzijds asbestverwijdering liggen niet meer dan twaalf maanden uit
[... 1761 characters after]
```

### flemish-single-desk-premiums-decree-2022-02-04 p-47db456af5ceb687e608594b (cited by lk-bc801d32-2a8e-4646-8705-06b3074457ff)

```text
Art. 20. In titel VI, hoofdstuk IV, afdeling I, onderafdeling 1, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 23 september 2011 en het laatst gewijzigd bij het besluit van 9 juli 2021, wordt een artikel 6.4.1/5/1 ingevoegd, dat luidt als volgt:
"Art. 6.4.1/5/1. Aan de investeerder die daarvoor een aanvraag indient, worden de volgende premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in andere bestaande gebouwen dan premiewoningen, woongebouwen of collectieve woongebouwen, of gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen:
1° een premie van 200 euro per m2 apertuuroppervlakte voor een door een aannemer nieuw geplaatst thermisch zonnecollectorsysteem voor de productie van sanitair warm water, beperkt tot 20.000 euro per geplaatste installatie;
2° een premie voor een door een aannemer nieuw geplaatste warmtepomp, volgens de volgende criteria:
type warmtepomp premie naargelang het elektrische compressorvermogen dan wel het geïnstalleerde gasvermogen, uitgedrukt in kW
geothermische warmtepomp 1) tot en met 10 kW: 4000 euro
2) hoger dan 10 kW tot en met 25 kW: 4000 euro + 800 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 16.000 euro + 600 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 28.000 euro + 400 euro * (vermogen-45)
5) hoger dan 60 kW tot en met 100 kW: 34.000 euro + 200 euro * (vermogen-60)
6) hoger dan 100 kW: 42.000 euro + 150 euro * (vermogen-100) met een maximum van 57.000 euro
lucht-waterwarmtepomp 1) tot en met 10 kW: 2250 euro
2) hoger dan 10 kW tot en met 25 kW: 2250 euro + 450 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 9000 euro + 345 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 15.900 euro + 240 euro * (vermogen-45)
5) hoger dan 60 kW tot en met 100 kW: 19.500 euro + 165 euro * (vermogen-60)
6) hoger dan 100 kW: 26.100 euro + 90 euro * (vermogen-100) met een maximum van 32.250 euro
lucht-luchtwarmtepomp 1) tot en met 10 kW: 300 euro
2) hoger dan 10 kW tot en met 25 kW: 300 euro + 60 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 1200 euro + 46 euro (vermogen-25)
```

### flemish-single-desk-premiums-decree-2022-02-04 p-3680731ae76994b8848db06e (cited by lk-bc801d32-2a8e-4646-8705-06b3074457ff)

```text
4) hoger dan 45 kW tot en met 60 kW: 2120 euro + 32 euro * (vermogen-45)
5) hoger dan 60 kW tot en met 100 kW: 2600 euro + 18 euro * (vermogen-60)
6) hoger dan 100 kW: 3320 euro + 14 euro * (vermogen-100) met een maximum van 4800 euro
3° een premie voor een door een aannemer nieuw geplaatste warmtepompboiler die uitsluitend gebruikt wordt voor de productie van sanitair warm water en beschikt over een regeling om de warmwatertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te kunnen doen, volgens de volgende criteria:
vermogen premie
tot en met 2 kW 300 euro per geplaatste warmtepompboiler
hoger dan 2 kW 300 euro + 60 euro * (vermogen-2) met een maximum van 3.780 euro per geplaatste warmtepompboiler
Als de warmtepomp wordt geplaatst in een ander gebouw dan een premiewoning, woongebouw of collectief woongebouw, of gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, gelegen in een gebied waar geen aardgasdistributienet aanwezig is op het ogenblik van de uitvoering van de werken wordt de premie en, in voorkomend geval, het maximum, vermeld in het eerste lid, 2°, verdubbeld voor premieaanvragen ingediend tot en met 31 december 2025.
De premies, vermeld in het eerste lid, worden telkens begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw. De verdubbeling, vermeld in het tweede lid wordt eveneens beperkt tot 40% van de in aanmerking komende investeringskosten, exclusief btw.
De premies voor een thermisch zonnecollectorsysteem en een warmtepompboiler zijn niet cumuleerbaar met elkaar. De premies voor een geothermische warmtepomp of een lucht-waterwarmtepomp en een warmtepompboiler zijn alleen cumuleerbaar met elkaar als de plaatsing van de warmtepompboiler voorafgaat aan die van de warmtepomp.
De premie, vermeld in het eerste lid, 3°, kan enkel worden aangevraagd tot en met 31 december 2025.
In afwijking van het eerste lid, 1°, is het maximum beperkt tot 10.000 euro en begrensd tot 40% van de in aanmerking komende investeringskosten exclusief btw voor investeringen met eindfactuur tot en met 30 juni 2022.
In afwijking van het eerste lid, 2°, zijn volgende premiebedragen en premievoorwaarden van toepassing voor investeringen in lucht-waterwarmtepompen met eindfactuur tot en met 31 december 2021:
type warmtepomp premie naargelang het elektrische compressorvermogen dan wel het geïnstalleerde gasvermogen, uitgedrukt in kW
lucht-waterwarmtepomp 1) tot en met 10 kW: 1500 euro
2) hoger dan 10 kW tot en met 25 kW: 1500 euro + 300 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 6000 euro + 230 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 10.600 euro + 160 euro * (vermogen-45)
5) hoger dan 60 kW tot en met 100 kW: 13.000 euro + 110 euro * (vermogen-60)
6) hoger dan 100 kW: 17.400 euro + 60 euro * (vermogen-100) met een maximum van 23.500 euro en altijd begrensd tot 40% van de in aanmerking komende investeringskosten, exclusief btw
```

### flemish-single-desk-premiums-decree-2022-02-04 p-99bcb84f4825cd156b62f97d (cited by lk-bc801d32-2a8e-4646-8705-06b3074457ff)

```text
In afwijking van het eerste lid, 3°, moet de warmtepompboiler voor investeringen met eindfactuur tot en met 31 december 2020 niet beschikken over een regeling om de warmwatertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te kunnen doen.
In afwijking van het eerste lid worden de premies, vermeld in het eerste lid, 1°, 2° en 3°, niet verleend aan een afnemer die behoort tot een doelgroep waarvoor de Vlaamse Regering een energiebeleidsovereenkomst definitief heeft goedgekeurd, die de afnemer niet heeft ondertekend of niet naleeft.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden en de installaties, vermeld in het eerste lid, of de uitvoerders van de werkzaamheden, respectievelijk de plaatsers van de installaties moeten voldoen om in aanmerking te komen voor de premies. De minister kan in het kader van de toepassing van de premies, vermeld in het eerste lid, kwaliteitseisen en kwaliteitscontroles opleggen aan installateurs van warmtepompen, thermische zonnecollectorsystemen en warmtepompboilers. De minister kan nadere regels bepalen voor de manier waarop die eisen en controles worden uitgevoerd. De minister kan eisen bepalen waaraan de personen of organisaties die de controles uitvoeren, moeten voldoen. De minister kan bepalen welke investeringskosten in aanmerking komen voor de premies, vermeld in het eerste lid.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-4446943e673b5019ed2288f3 (cited by lk-bc801d32-2a8e-4646-8705-06b3074457ff)

```text
Art. 21.[1 In artikel 6.4.1/5/1 van hetzelfde besluit, worden de volgende wijzigingen aangebracht:
1° aan het eerste lid, 2°, worden drie rijen toegevoegd, die luiden als volgt:
"
Tot en met 31 december 2021 hybride lucht-waterwarmtepomp 1) tot en met 10 kW: 800 euro
2) hoger dan 10 kW tot en met 25 kW: 800 euro + 160 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 3200 euro + 123 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 5660 euro + 85 euro * (vermogen-45)
5) hoger dan 60 kW tot en met 100 kW: 6935 euro + 58 euro * (vermogen-60)
6) hoger dan 100 kW: 9255 euro + 32 euro * (vermogen-100) met een maximum van 12.500 euro
Vanaf 1 januari 2022 tot en met 31 december 2023 hybride lucht-waterwarmtepomp 1) tot en met 10 kW: 2000 euro
2) hoger dan 10 kW tot en met 25 kW: 2000 euro + 400 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 8000 euro + 307,5 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 14.150 euro + 212,5 euro * (vermogen-45)
5) hoger dan 60 kW tot en met 100 kW: 17.337,5 euro + 145 euro * (vermogen-60)
6) hoger dan 100 kW: 23.137,5 euro + 80 euro * (vermogen-100) met een maximum van 31.250 euro
Vanaf 1 januari 2024 hybride lucht-waterwarmtepomp 1) tot en met 10 kW: 1500 euro
2) hoger dan 10 kW tot en met 25 kW: 1500 euro + 300 euro * (vermogen-10)
3) hoger dan 25 kW tot en met 45 kW: 6000 euro + 230 euro (vermogen-25)
4) hoger dan 45 kW tot en met 60 kW: 10.600 euro + 160 euro * (vermogen-45)
5) hoger dan 60 kW tot en met 100 kW: 13.000 euro + 110 euro * (vermogen-60)
```

### flemish-enforcement-framework-decree-2023 p-bec001bd0351034ff2d3ed40 (context by lk-c5cdf1b8-5037-4f59-9128-a905f3ce4f18)

```text
Art. 103 TOEKOMSTIG RECHT.
Met behoud van de toepassing van de afwijkende bepalingen, vermeld in dit decreet en andere Vlaamse regelgeving, zijn alle personen die informatie verkrijgen op grond van de uitoefening van de aan hen door dit decreet toegekende bevoegdheden, verplicht tot de strikte geheimhouding ervan. Als die geheimhoudingsplicht bewust wordt genegeerd, wordt dat gestraft met een [1 straf van niveau 2. In afwijking van artikel 52 van het Strafwetboek bedraagt de maximale geldboete 8000 euro]1.
In afwijking van het eerste lid kunnen de beboetingsinstanties de verkregen informatie delen met het openbaar ministerie, de hiërarchisch bevoegde minister of andere beboetingsinstanties, als dat noodzakelijk is voor de uitoefening van de bevoegdheden van opsporing en vervolging van die beboetinginstanties.
----------
(1)<DVR 2026-06-05/07, art. 85, 006; Inwerkingtreding : 08-09-2026>
```

### flemish-enforcement-framework-decree-2023 p-fa7723ef1ea9db8565432c76 (cited by lk-c5cdf1b8-5037-4f59-9128-a905f3ce4f18, lk-c615dc04-f69a-4b37-bee7-8ee3d2a69988)

```text
Art. 104. Het verhinderen van de regelmatige inzet van toezichtrechten door toezichthouders wordt gestraft met een geldboete van 250 tot 250.000 euro.
De personen die een verzegeling als vermeld in artikel 63, § 4, van dit decreet, doorbreken of de voorwaarden, verbonden aan de opheffing ervan, schenden, worden gestraft met de straffen, vermeld in artikel 284 tot en met 288 van het Strafwetboek.
De personen, vermeld in artikel 65, § 4, tweede lid, worden gesanctioneerd met een bestuurlijke geldboete van 100 tot 10.000 euro.
```

### flemish-enforcement-framework-decree-2023 p-1417ddfc7bfa27768abb48a8 (cited by lk-c5cdf1b8-5037-4f59-9128-a905f3ce4f18, lk-c615dc04-f69a-4b37-bee7-8ee3d2a69988)

```text
Art. 104 TOEKOMSTIG RECHT.
Het verhinderen van de regelmatige inzet van toezichtrechten door toezichthouders wordt gestraft met een [1 straf van niveau 1. In afwijking van artikel 36, negende lid, en artikel 38, negende lid, van het Strafwetboek bedraagt de maximale geldboete 2.000.000 euro]1.
De personen die een verzegeling als vermeld in artikel 63, § 4, van dit decreet, doorbreken of de voorwaarden, verbonden aan de opheffing ervan, schenden, worden gestraft met de straffen, vermeld [1 artikel 666 en 667]1 van het Strafwetboek.
De personen, vermeld in artikel 65, § 4, tweede lid, worden gesanctioneerd met een bestuurlijke geldboete van 100 tot 10.000 euro.
----------
(1)<DVR 2026-06-05/07, art. 86, 006; Inwerkingtreding : 08-09-2026>
HOOFDSTUK 12. - Slotbepalingen
```

### flemish-enforcement-framework-decree-2023 p-bf42ff51af49705fb805ac38 (context by lk-c5cdf1b8-5037-4f59-9128-a905f3ce4f18, lk-c615dc04-f69a-4b37-bee7-8ee3d2a69988)

```text
Art. 105. § 1. Vanaf de van toepassingstelling van dit decreet op Vlaamse regelgeving, wordt het recht om een bestuurlijke sanctie op te leggen wegens een schending van Vlaamse regelgeving conform de bepalingen van dit decreet uitgeoefend door de beboetingsinstantie die voor de Vlaamse regelgeving in kwestie bevoegd is.
Vanaf de van toepassingstelling van dit decreet op Vlaamse regelgeving, wordt het recht om herstelmaatregelen op te leggen of te doen opleggen met het oog op het herstel van publieke schade als gevolg van een schending van Vlaamse regelgeving uitgeoefend conform de bepalingen van dit decreet door de herstelinstantie die voor de Vlaamse regelgeving in kwestie bevoegd is.
§ 2. In afwijking van paragraaf 1 worden procedures die gericht zijn op het opleggen van bestuurlijke sancties of bestuurlijke publieke herstel- en beveiligingsmaatregelen, met inbegrip van handhavingsverzoeken, die al formeel waren opgestart vóór dit decreet op de Vlaamse regelgeving in kwestie van toepassing werd, afgehandeld volgens de toen geldende procedurele regels, door de instanties die op dat ogenblik bevoegd waren.
§ 3. De verjaringsregels, vervat in artikel 35, 2°, en artikel 50, zijn, met inbegrip van het geval, vermeld in paragraaf 2, onmiddellijk van toepassing, behalve als het recht om de bestuurlijke sanctie of de publieke herstelmaatregel op te leggen, al is vervallen voor dit decreet op de Vlaamse regelgeving in kwestie van toepassing werd.
Als het recht om publieke herstelmaatregelen op te leggen of te doen opleggen is ontstaan vooraleer artikel 50 van dit decreet erop van toepassing werd, beginnen de termijnen, vermeld in artikel 50 van dit decreet, maar te lopen vanaf de dag waarop artikel 50 van dit decreet op dat recht van toepassing werd. De totale duur van de verjaringstermijn mag evenwel de verjaringstermijn die van toepassing is op dat recht voor artikel 50 van dit decreet erop van toepassing werd, niet overschrijden, onverminderd de toepassing van artikel 26 van de wet van 17 april 1878 houdende de voorafgaande titel van het Wetboek van Strafvordering.
§ 4. Publieke herstelvorderingen die bij het parket regelmatig zijn ingeleid of bij de rechter aanhangig zijn gemaakt voor dit decreet op de Vlaamse regelgeving in kwestie van toepassing werd, worden beoordeeld volgens de regels van dit decreet, zonder dat de herstelvordering moet worden hernomen of de motivering ervan moet worden aangepast.
Jurisdictionele beroepen in procedures die gericht zijn op het opleggen van bestuurlijke sancties of bestuurlijke publieke herstel- en beveiligingsmaatregelen, met inbegrip van handhavingsverzoeken, en die al formeel waren ingesteld voor dit decreet op de Vlaamse regelgeving in kwestie van toepassing werd, worden afgehandeld volgens de toen geldende procedurele regels, door de instanties die op dat ogenblik bevoegd waren.
§ 5. Voor de toepassing van artikel 9, § 3, sturen toezichthouders die kennis krijgen van een schending van Vlaamse regelgeving waarop dit decreet niet toepassing is, hun administratief verslag naar de Vlaamse inspectiedienst die belast is met de handhaving van de geschonden Vlaamse regelgeving.
```

### flemish-enforcement-framework-decree-2023 p-d625ce3f9b0ea9628688c485 (context by lk-c615dc04-f69a-4b37-bee7-8ee3d2a69988)

```text
Art. 64. Een bestuurlijk opgelegde publieke beveiligingsmaatregel kan op elk moment worden opgeheven of gewijzigd door een bevoegde toezichthouder of herstelinstantie van hetzelfde bestuursniveau als de toezichthouder of herstelinstantie die ze heeft opgelegd of bekrachtigd. Een bestuurlijk opgelegde publieke beveiligingsmaatregel wordt onmiddellijk opgeheven of gewijzigd als ze niet langer noodzakelijk of actueel is, of niet langer beantwoordt aan de vereisten, vermeld in artikel 63.
Publieke herstelbeslissingen die regelmatig zijn opgelegd na de tussenkomst van een bestuurlijk beveiligingsbevel, heffen dat bevel op in de mate waarin ze er strijdig mee zijn.
Afdeling 2. - Bestuurlijke beveiligingsprocedure
```

### flemish-enforcement-framework-decree-2023 p-85fe6779ec4eab71a7ce8efb (cited by lk-c615dc04-f69a-4b37-bee7-8ee3d2a69988)

```text
Art. 65. § 1. Een beveiligingsmaatregel wordt opgelegd in een bestuurlijke beveiligingsbeslissing, in de vorm van bestuursdwang of een bestuurlijk beveiligingsbevel.
§ 2. Bestuursdwang laat de toezichthouder of de herstelinstantie toe om onmiddellijk tot de uitvoering van de beveiligingsmaatregel over te gaan.
§ 3. In een bestuurlijk beveiligingsbevel wordt aan de adressant van de bestuurlijke beveiligingsbeslissing een termijn toegekend om de opgelegde beveiligingsmaatregel zelf uit te voeren. De overschrijding van die termijn geeft in hoofde van de adressant aanleiding tot het verbeuren van een dwangsom of de toepassing van bestuursdwang.
In afwijking van het eerste lid, moeten bestuurlijke beveiligingsbevelen die een verbod inhouden tot handelen, niet voorzien in een termijn wanneer de spoedeisendheid van de situatie dat vereist. De miskenning van het verbod geeft in hoofde van de adressant aanleiding tot het verbeuren van een dwangsom of de toepassing van bestuursdwang.
Een bestuurlijk beveiligingsbevel waarin tot een dwangsom wordt beslist als vermeld in het eerste lid, vermeldt het bedrag van de dwangsom, en of ze hetzij op een bedrag ineens, hetzij op een bedrag per tijdseenheid of per overtreding wordt vastgesteld. De dwangsom kan worden verbonden aan het geheel van de oplegde maatregelen of aan elke maatregel afzonderlijk, zonder dat ze betrekking kan hebben op de betaling van geldsommen.
§ 4. Dwangsommen kunnen alleen worden opgelegd aan een in de beveiligingsbeslissing individueel geïdentificeerde adressant.
De miskenning van een bestuurlijke beveiligingsbeslissing met algemene strekking wordt ten aanzien van personen die niet in die beveiligingsbeslissing worden geïdentificeerd, gesanctioneerd met de sanctie, vermeld in artikel 104, derde lid, onverminderd de mogelijkheid tot toepassing van bestuursdwang, maar met uitsluiting van de dwangsom. Hetzelfde geldt voor de in de beveiligingsbeslissing individueel geïdentificeerde adressanten, wanneer hen geen dwangsom werd opgelegd of zolang de hen opgelegde dwangsom niet kan verbeuren met toepassing van artikel 70, § 4.
§ 5. Kosten van bestuursdwang worden hoofdelijk verhaald op de in de beveiligingsbeslissing individueel geïdentificeerde adressanten, of, als er geen individueel geïdentificeerde adressanten zijn, op de personen aan wie de noodzaak tot toepassing van bestuursdwang toerekenbaar is.
```

### flemish-enforcement-framework-decree-2023 p-a836f2c096ebf9638cc463da (context by lk-c615dc04-f69a-4b37-bee7-8ee3d2a69988)

```text
Art. 66. Vooraleer beveiligingsmaatregelen op te leggen, kunnen toezichthouders en herstelinstanties raadgevingen en waarschuwingen geven als vermeld in artikel 10, of raadgevingen geven om de dreigende publieke schade te vermijden.
```

### flemish-foreign-workers-amendment-2024-04-26 p-cff6e523b84a916ed8bdb3dd (context by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
In het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, gewijzigd bij de besluiten van de Vlaamse Regering van 27 maart 2020 en 8 januari 2021, wordt een hoofdstuk 11/1, dat bestaat uit artikel 79/1 tot en met 79/2, ingevoegd, dat luidt als volgt:
“Hoofdstuk 11/1. Bepalingen over de gegevens die aangebracht moeten worden bij onderaanneming
Art. 79/1. Om aan te tonen dat de voorwaarde, vermeld in artikel 12/4, §1, tweede lid, 2°, van de wet van 30 april 1999, is vervuld, laten de aannemer en de intermediaire aannemer de volgende gegevens aanbrengen door de rechtstreekse onderaannemer:
1° in geval van de dienstverrichting, vermeld in artikel 16, §1, eerste lid, 7°, van dit besluit, of artikel 2, §2, 5°, van het besluit van de Vlaamse Regering van 17 december 2021 tot uitvoering van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen:
a) het bewijs van een geldig paspoort of een daarmee gelijkgestelde reistitel van alle onderdanen van derde landen die worden tewerkgesteld door de rechtstreekse onderaannemer of die zelfstandige beroepsactiviteiten uitoefenen in opdracht van de rechtstreekse onderaannemer. Als de rechtstreekse onderaannemer een natuurlijke persoon betreft die onderdaan is van een derde land, wordt ook een bewijs van zijn geldige paspoort of een daarmee gelijkgestelde reistitel aangebracht;
b) het bewijs van het recht op verblijf of de verblijfsvergunning van meer dan drie maanden in de lidstaat van de Europese Economische ruimte of de Zwitserse bondsstaat waar de voormelde onderdanen van derde landen verblijven;
c) het bewijs van de inschrijving in het Limosakadaster als de activiteiten kaderen binnen een detachering binnen het toepassingsgebied, vermeld in artikel 138 van de programmawet (I) van 27 december 2006;
d) het bewijs van het document dat is afgegeven door de buitenlandse instelling, en dat verklaart dat de socialezekerheidswetgeving van dat land van toepassing blijft tijdens de tewerkstelling op het Belgische grondgebied;
2° in geval van de tewerkstelling van onderdanen van derde landen voor wie een toelating tot arbeid vereist is, of, in geval van een zelfstandige beroepsactiviteit waarvoor een beroepskaart vereist is met toepassing van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen en de uitvoeringsbesluiten ervan, worden de volgende gegevens aangebracht door de rechtstreekse onderaannemer:
a) het gegeven, vermeld in punt 1°, a);
b) het bewijs van het wettig verblijf;
c) het bewijs van een geldige Belgische toelating tot arbeid of beroepskaart van de voormelde onderdanen van derde landen;
d) in voorkomend geval, het bewijs van onmiddellijke aangifte van tewerkstelling van de onderdanen van derde landen als vermeld in het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels.
In het geval het document, vermeld in punt 1°, d), niet aanwezig is bij de aanvang van de dienstverrichting, vermeld in het eerste lid, punt 1°, volstaat het dat het ontvangstbewijs van de aanvraag van voormeld document aangebracht wordt door de rechtstreekse onderaannemer.
Art. 79/2. De aannemer en de intermediaire aannemer gaan na of de gegevens, vermeld in artikel 79/1, aanwezig zijn in de daartoe voorziene applicatie.
De aannemer en de intermediaire aannemer vragen de gegevens, vermeld in artikel 79/1, waarvoor de applicatie, vermeld in het eerste lid, niet voorziet in de mogelijkheid om de aanwezigheid ervan na te gaan, op bij hun rechtstreekse onderaannemer en gaan na of die gegevens aanwezig zijn. De aannemer en de intermediaire aannemer houden de voormelde gegevens ter beschikking van de sociale inspectiediensten.
Het tweede lid is niet van toepassing op de gegevens, vermeld in artikel 79/1, eerste lid, punt 1°, a) en punt 2°, a). De aannemer en de intermediaire aannemer moeten de aanwezigheid van deze gegevens slechts nagaan indien de mogelijkheid hiertoe wordt voorzien door de applicatie, vermeld in het eerste lid.
De aannemer en de intermediaire aannemer kunnen zich voor de taken, vermeld in het eerste lid, laten bijstaan door een sociale dienstverrichter of erkend sociaal secretariaat, als vermeld in artikel 31ter, §2, 1° en 2° van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.”.
```

### flemish-foreign-workers-amendment-2024-04-26 p-94695c74fea9c5629d42f6c6 (cited by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
De volgende regelgevende teksten treden in werking op 1 januari 2026:
1° de artikelen 6 en 8, 2°, van het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling;
2° dit besluit.
```

### flemish-foreign-workers-amendment-2024-04-26 p-e17a667ea6a931b334f1d51f (context by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
De Vlaamse minister, bevoegd voor werk, is belast met de uitvoering van dit besluit.
```

### flemish-social-supervision-amendment-decree-2023-10-27 p-8095ef04504b79054e1ff000 (context by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
Art. 14. In artikel 3 van het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling, gewijzigd bij de decreten van 13 juli 2012 en 29 maart 2019, worden de volgende wijzigingen aangebracht:
1° punt 2° wordt vervangen door wat volgt:
"2° werknemer:
a) de natuurlijke persoon die een beroepsactiviteit uitoefent of wil uitoefenen onder het gezag van een werkgever. Met werknemer worden zowel werkzoekende als zelfstandige gelijkgesteld;
b) de jonge au pair;";
2° er wordt een punt 14° toegevoegd, dat luidt als volgt:
"14° jonge au pair: de Unieburger, vermeld in artikel 2, 5, van verordening (EU) 2016/399 van het Europees Parlement en de Raad van 9 maart 2016 betreffende een Uniecode voor de overschrijding van de grenzen door personen (Schengengrenscode), of de onderdaan van een derde land, vermeld in artikel 2, 6, van de voormelde verordening (EU) 2016/399, die tijdelijk in een gastgezin wordt opgenomen waar hij kost en inwoning geniet in ruil voor lichte dagdagelijkse huishoudelijke taken, om zijn taalkennis te vervolmaken en zijn algemene ontwikkeling te verruimen door een betere kennis van het land door deel te nemen aan het gezinsleven van het gastgezin.".
HOOFDSTUK 6. - Slotbepaling
```

### flemish-social-supervision-amendment-decree-2023-10-27 p-4850a00d0dfa9caa77eaaab2 (cited by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
Art. 15. Artikel 6, 8, 2°, en artikel 14 treden in werking op een datum die de Vlaamse Regering vaststelt.
```

### flemish-social-supervision-amendment-decree-2023-10-27 p-386eb0535ffd1a70e846ea91 (context by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
Artikel 7 treedt in werking op 1 januari 2024.
```

### flemish-social-supervision-amendment-decree-2023-10-27 p-7cced9f068becbbf3c6c634d (context by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
Aanhef
Het VLAAMS PARLEMENT heeft aangenomen en Wij, REGERING, bekrachtigen hetgeen volgt:
Decreet tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling
```

### flemish-social-supervision-amendment-decree-2023-10-27 p-466ae65c68eba9c12bcd3c72 (cited by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
Wijziging(en)
INWERKINGTREDING DOOR
Besluit Vlaamse Regering van 26-04-2024 gepubliceerd op 04-06-2024
BETROKKEN ART. : 6; 8
```

### flemish-social-supervision-amendment-decree-2023-10-27 p-548b2ce54fac4d2c47aa8152 (context by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
Links
https://www.ejustice.just.fgov.be/eli/decreet/2023/10/27/2023047351/justel Link kopiëren
Beeld van de officiële publicatie
PDF geconsolideerde versie
```

### flemish-foreign-workers-amendment-2024-04-26-gazette p-79f0f7668a59f1d4c16af349 (context by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
Art. 79/2. De aannemer en de intermediaire aannemer gaan na of de gegevens, vermeld in artikel 79/1, aanwezig
zijn in de daartoe voorziene applicatie.
De aannemer en de intermediaire aannemer vragen de gegevens, vermeld in artikel 79/1, waarvoor de applicatie,
vermeld in het eerste lid, niet voorziet in de mogelijkheid om de aanwezigheid ervan na te gaan, op bij hun
rechtstreekse onderaannemer en gaan na of die gegevens aanwezig zijn. De aannemer en de intermediaire aannemer
houden de voormelde gegevens ter beschikking van de sociale inspectiediensten.
Het tweede lid is niet van toepassing op de gegevens, vermeld in artikel 79/1, eerste lid, punt 1°, a) en punt 2°,
a). De aannemer en de intermediaire aannemer moeten de aanwezigheid van deze gegevens slechts nagaan indien de
mogelijkheid hiertoe wordt voorzien door de applicatie, vermeld in het eerste lid.
De aannemer en de intermediaire aannemer kunnen zich voor de taken, vermeld in het eerste lid, laten bijstaan
door een sociale dienstverrichter of erkend sociaal secretariaat, als vermeld in artikel 31ter, § 2, 1° en 2° van de wet van
29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.”.
```

### flemish-foreign-workers-amendment-2024-04-26-gazette p-dfcdc5f09b1e6b0f24f24440 (cited by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
Art. 2. De volgende regelgevende teksten treden in werking op 1 januari 2025:
1° de artikelen 6 en 8, 2°, van het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende
de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het
decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te
stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling;
2° dit besluit.
```

### flemish-foreign-workers-amendment-2024-04-26-gazette p-f3650ac01364fd62518bbbc8 (context by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
Art. 3. De Vlaamse minister, bevoegd voor werk, is belast met de uitvoering van dit besluit.
Brussel, 26 april 2024.
De minister-president van de Vlaamse Regering,
J. JAMBON
De Vlaamse minister van Economie, Innovatie, Werk, Sociale Economie en Landbouw,
J. BROUNS
BELGISCH STAATSBLAD — 04.06.2024 — MONITEUR BELGE 70071
TRADUCTION
AUTORITE FLAMANDE
[C − 2024/005229]
26 AVRIL 2024. — Arrêté du Gouvernement flamand modifiant l’arrêté du Gouvernement flamand du
7 décembre 2018 portant exécution de la loi du 30 avril 1999 relative à l’occupation des travailleurs étrangers,
en ce qui concerne les données à introduire en cas de sous-traitance
Fondement juridique
Le présent arrêté est fondé sur :
- la loi du 30 avril 1999 relative à l’emploi des travailleurs étrangers, article 12/4, § 1er, alinéa 4, inséré par le décret
du 23 décembre 2016 et remplacé par le décret du 27 octobre 2023 ;
- le décret du 27 octobre 2023 modifiant la loi du 30 avril 1999 relative à l’occupation des travailleurs étrangers, le
décret du 30 avril 2004 relatif au contrôle des lois sociales, le décret du 22 décembre 2017 portant une prime pour
stimuler la transition de demandeurs d’emploi à l’entrepreneuriat et le décret du 10 décembre 2010 relatif au placement
```

### flemish-foreign-workers-amendment-2024-04-26-gazette p-4cb7e19a25de7e73d296a709 (context by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
Art. 79/2. L’entrepreneur et l’entrepreneur intermédiaire vérifient que les données visées à l’article 79/1, sont
présentes dans l’application prévue à cet effet.
70072 BELGISCH STAATSBLAD — 04.06.2024 — MONITEUR BELGE
L’entrepreneur et l’entrepreneur intermédiaire demandent à leur sous-traitant direct les données visées à
l’article 79/1, pour lesquelles l’application visée à l’alinéa 1er, ne prévoit pas la possibilité de vérifier leur présence, et
vérifient leur présence. L’entrepreneur et l’entrepreneur intermédiaire tiennent les données précitées à la disposition
des services d’inspection sociale.
L’alinéa 2 ne s’applique pas aux données visées à l’article 79/1, alinéa 1er, 1°, a) et 2°, a). L’entrepreneur et
l’entrepreneur intermédiaire ne doivent vérifier la présence de ces données que si la possibilité de procéder à cette
vérification est prévue par l’application visée à l’alinéa 1er.
L’entrepreneur et l’entrepreneur intermédiaire peuvent se faire assister pour les tâches visées à l’alinéa 1er, par un
prestataire de services sociaux ou un secrétariat social agréé tels que visés à l’article 31ter, § 2, 1° et 2°, de la loi du
29 juin 1981 établissant les principes généraux de la sécurité sociale des travailleurs salariés. ».
```

### flemish-foreign-workers-amendment-2024-04-26-gazette p-9bd465e8d6ac9df0f73e5c74 (cited by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
Art. 2. Les textes réglementaires suivants entrent en vigueur le 1er janvier 2025 :
1° les articles 6 et 8, 2°, du décret du 27 octobre 2023 modifiant la loi du 30 avril 1999 relative à l’occupation des
travailleurs étrangers, le décret du 30 avril 2004 relatif au contrôle des lois sociales, le décret du 22 décem-
bre 2017 portant une prime pour stimuler la transition de demandeurs d’emploi à l’entrepreneuriat et le décret du
10 décembre 2010 relatif au placement privé ;
2° le présent arrêté.
```

### flemish-foreign-workers-amendment-2024-04-26-gazette p-f55da3ffd7c936379c4113ff (context by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
Art. 3. Le ministre flamand qui a l’emploi dans ses attributions est chargé de l’exécution du présent arrêté.
Bruxelles, le 26 avril 2024.
Le ministre-président du Gouvernement flamand,
J. JAMBON
Le ministre flamand de l’Économie, de l’Innovation, de l’Emploi, de l’Économie sociale et de l’Agriculture,
J. BROUNS
*
VLAAMSE OVERHEID
Werk, Economie, Wetenschap, Innovatie, Landbouw en Sociale Economie
[C − 2024/005065]
19 APRIL 2024. — Ministerieel besluit tot wijziging van het ministerieel besluit van 23 december 2015 tot uitvoering
van diverse bepalingen van het besluit van de Vlaamse Regering van 26 april 2013 houdende vaststelling en
organisatie van de indeling van geslachte runderen en van geslachte varkens
Rechtsgronden
Dit besluit is gebaseerd op:
- het decreet van 28 juni 2013 betreffende het landbouw- en visserijbeleid, artikel 4, 1°, vervangen bij het decreet
van 26 april 2019, 2°, a) en b), en 8°;
- het besluit van de Vlaamse Regering van 26 april 2013 houdende vaststelling en organisatie van de indeling van
geslachte runderen en van geslachte varkens, artikel 47, § 2, derde lid, artikel 48, tweede lid, artikel 51, § 2, § 5, vierde
lid, en § 6, vijfde lid, ingevoegd bij het besluit van de Vlaamse Regering van 18 oktober 2019, en artikel 58, § 2, gewijzigd
```

### flemish-foreign-workers-amendment-2024-12-20 p-4772b98c8efc917e6930d370 (cited by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
Rechtsgrond
Dit besluit is gebaseerd op:
- het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling, artikel 15.
Vormvereisten
De volgende vormvereiste is vervuld:
- De Vlaamse minister, bevoegd voor het budgettair beleid, heeft zijn akkoord gegeven op 18 december 2024.
De volgende vormvereisten zijn niet vervuld:
- Er is geen advies gevraagd aan de SERV, gelet op de dringende noodzakelijkheid.
- Er is geen advies gevraagd aan de Raad van State, met toepassing van artikel 3, §1, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973. Er is een dringende noodzakelijkheid omdat de inwerkingtreding van artikel 6 en 8, 2°, van het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling, en het besluit van de Vlaamse Regering van 26 april 2024 tot wijziging van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, wat betreft de aan te brengen gegevens bij onderaanneming, is voorzien op 1 januari 2025. Die inwerkingtredingsdatum is om technische en operationele reden onmogelijk uitvoerbaar en handhaafbaar, en moet met het oog op de rechtszekerheid dringend worden verdaagd. Een aanpassing van het toepassingsgebied, zoals bepaald in het voormelde decreet van 27 oktober 2023, is dringend noodzakelijk. Daardoor zal de meldapplicatie nog niet operationeel kunnen zijn tegen 1 januari 2025. De regelgeving in werking laten treden op die datum zal negatieve gevolgen hebben voor de ondernemingen die aan die verplichtingen moeten voldoen en daarvoor bestraft kunnen worden. Dit ontwerp van besluit betreft alleen de aanpassing van de datum van inwerkingtreding. Voor de inhoudelijke bepalingen in het voormelde decreet en het voormelde besluit werden alle noodzakelijke adviezen ingewonnen.
Motivering
Dit besluit is gebaseerd op het volgende motief:
- De inwerkingtreding van het besluit van de Vlaamse Regering van 26 april 2024 tot wijziging van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, wat betreft de aan te brengen gegevens bij onderaanneming en artikel 6 en 8, 2°, van het decreet van 27 oktober 2023 tot wijziging van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, het decreet houdende sociaalrechtelijk toezicht van 30 april 2004, het decreet van 22 december 2017 houdende een premie om de transitie van werkzoekenden naar ondernemerschap te stimuleren en het decreet van 10 december 2010 betreffende de private arbeidsbemiddeling wordt uitgesteld naar 1 januari 2026 om redenen die verband houden met de aanpassing van het toepassingsgebied, dat in het decreet is opgenomen, en de ontwikkeling van de meldapplicatie, die per 1 januari 2025 niet operationeel zal zijn.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Onderwijs, Justitie en Werk.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-foreign-workers-amendment-2024-12-20 p-84d487f67eab8f1fb546a962 (cited by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
In artikel 2 van het besluit van de Vlaamse Regering van 26 april 2024 tot wijziging van het besluit van de Vlaamse Regering van 7 december 2018 houdende uitvoering van de wet van 30 april 1999 betreffende de tewerkstelling van buitenlandse werknemers, wat betreft de aan te brengen gegevens bij onderaanneming wordt het jaartal “2025” vervangen door het jaartal “2026”.
```

### flemish-foreign-workers-amendment-2024-12-20 p-2c7a94324071413467302c5e (cited by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
Dit besluit treedt in werking op 31 december 2024.
```

### flemish-foreign-workers-amendment-2024-12-20 p-dd93c4d1190dfdc98c4752b3 (context by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
De Vlaamse minister, bevoegd voor werk, is belast met de uitvoering van dit besluit.
```

### foreign-workers-act-1999 p-ac4635f9c9cf11d58d29efa7 (context by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
(3)<DVR 2023-10-27/17, art. 5, 017; Inwerkingtreding : 10-12-2023>
(4)<DVR 2024-04-19/46, art. 22, 019; Inwerkingtreding : 01-08-2024>
(5)<DVR 2025-06-27/09, art. 2, 021; Inwerkingtreding : 26-07-2025>
Art. 12/3_DUITSTALIGE_GEMEENSCHAP. [1 Wordt bestraft hetzij met een strafrechtelijke geldboete van 50 tot 500 euro hetzij met een administratieve geldboete van 25 tot 250 euro, de werkgever, zijn aangestelde of zijn lasthebber die wettelijk verplicht is een woning ter beschikking te stellen van de werknemer of die deze verplichting zelf is aangegaan in het kader van de arbeidsovereenkomst, en die zich niet houdt aan de wettelijke verplichtingen die daarop van toepassing zijn.]1
----------
(1)<Ingevoegd bij DDG 2023-12-14/58, art. 72, 020; Inwerkingtreding : 16-04-2024>
Art. 12/4_VLAAMS_GEWEST.[1 � 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt een aannemer, buiten het kader van een keten van onderaannemers, of een intermediaire aannemer, in het kader van een dergelijke keten, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn rechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, � 1, en artikel 12/2 van deze wet en artikel 22, 1�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt.
[3 In afwijking van het eerste lid worden de aannemer en de intermediaire aannemer niet bestraft als aan al de volgende voorwaarden is voldaan:
1� de aannemer en de intermediaire aannemer hebben een schriftelijke verklaring waarin hun rechtstreekse onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�;
2� de aannemer en de intermediaire aannemer betrachten bij de aanstelling van hun rechtstreekse onderaannemer de gepaste zorgvuldigheid om te voorkomen dat hun rechtstreekse onderaannemer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�.
Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2�, laten de aannemer en de intermediaire aannemer de volgende categorie�n van gegevens aanbrengen door de rechtstreekse onderaannemer:
1� de identificatie- en de contactgegevens van de rechtstreekse onderaannemer;
2� de persoonlijke gegevens, de gegevens over de verblijfsrechtelijke situatie en de gegevens over de tewerkstelling van de buitenlandse werknemers en buitenlandse zelfstandigen van de rechtstreekse onderaannemer.
De Vlaamse Regering bepaalt de concrete gegevens die moeten worden aangebracht, overeenkomstig het derde lid, en de nadere modaliteiten van het opvragen ervan.
In het tweede en het derde lid wordt verstaan onder buitenlandse zelfstandigen: buitenlandse onderdanen als vermeld in artikel 2, 3�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen, die een zelfstandige beroepsactiviteit uitoefenen als vermeld in artikel 2, 8�, van het voormelde decreet.]3
[3 Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2�, spreken de aannemer en de intermediaire aannemer hun rechtstreekse onderaannemer aan als blijkt dat de gegevens, vermeld in het derde lid, niet aanwezig zijn en verzoeken zij hem om deze alsnog aan te brengen. Als de rechtstreekse onderaannemer niet ingaat op het verzoek om de informatiegegevens aan te brengen, brengen de aannemer en de intermediaire aannemer de sociaalrechtelijk inspecteurs daarvan onmiddellijk op de hoogte.
De aannemer en de intermediaire aannemer die voldoen aan de voorwaarden, vermeld in het tweede lid, 1� en 2�, en in het zesde lid, worden toch bestraft als ze voorafgaand aan de inbreuk, vermeld in het eerste lid, op de hoogte zijn van het feit dat hun rechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�. Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.
De geldboete wordt vermenigvuldigd met het aantal buitenlandse onderdanen op wie de inbreuk betrekking heeft. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
De aannemer, de intermediaire aannemer en de rechtstreekse onderaannemer treden op als verwerkingsverantwoordelijken als vermeld in artikel 4, 7), van verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming), voor de verwerking van persoonsgegevens in het kader van de vervulling van de voorwaarde, vermeld in het eerste tot en met het derde lid.
De persoonsgegevens, vermeld in het derde lid, worden bewaard gedurende de noodzakelijke duur voor de doeleinden, vermeld in artikel 12/4, � 1, tweede, derde en zesde lid, van deze wet, met een maximale bewaartermijn die niet meer mag bedragen dan tien jaar na de be�indiging van de aanstelling van de onderaannemer.]3
```

### foreign-workers-act-1999 p-8c702c801b37e52b62548619 (cited by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882; excerpt; retrieve the complete passage with source.passages)

```text
[... 1716 characters before]
se onderdanen]3, pleegt, en als de opdrachtgever, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat zijn aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. [3 Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.]3;
2� de opdrachtgever, binnen het kader van een onderaanneming, als de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een inbreuk als vermeld in artikel 12/2 van deze wet, pleegt, en als de opdrachtgever, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat de na zijn aannemer rechtstreeks of onrechtstreeks komende onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. Het bewijs van dergelijke kennis kan de kennisgeving, vermeld in artikel 12/7 van deze wet, zijn.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 31, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 11, 016; Inwerkingtreding : 01-01-2024>
(3)<DVR 2023-10-27/17, art. 6, 017; Inwerkingtreding : 01-01-2025>
Art. 12/4_VLAAMS_GEWEST. TOEKOMSTIG RECHT.
[1 � 1. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt [4 een opdrachtgever of]4 een aannemer, buiten het kader van een keten van onderaannemers, of een intermediaire aannemer, in het kader van een dergelijke keten, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn rechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, � 1, en artikel 12/2 van deze wet en artikel 22, 1�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt.
[3 In afwijking van het eerste lid worden [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 niet bestraft als aan al de volgende voorwaarden is voldaan:
1� [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 hebben een schriftelijke verklaring waarin hun rechtstreekse [4 aannemer of]4 onderaannemer bevestigt dat hij geen illegaal verblijvende onderdanen van derde landen tewerkstelt en zal tewerkstellen of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�;
2� [4 als hun rechtstreekse aannemer of onderaannemer behoort tot de risicosectoren [5 of -activiteiten]5, passen de opdrachtgever, de aannemer en de intermediaire aannemer bij de aanstelling van hun rechtstreekse aannemer of onderaannemer de gepaste zorgvuldigheid toe om te voorkomen dat hun rechtstreekse aannemer of onderaannemer illegaal verblijvende onderdanen van derde landen tewerkstelt of een zelfstandige beroepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�. [5 De Vlaamse Regering bepaalt, na advies van de SERV, de risicosectoren en -activiteiten. De Vlaamse Regering kan ook de toepasselijkheid van de zorgvuldigheidsplicht aan bijkomende voorwaarden onderwerpen.]5]4.
Om te voldoen aan de voorwaarde, vermeld in het tweede lid, 2�, laten [4 de opdrachtgever, de aannemer en de intermediaire aannemer]4 de volgende categorie�n van gegevens aanbrengen door de rechtstreekse [4 aannemer of]4 onderaannemer:
1� de identificatie- en de contactgegevens van de rechtstreekse [4 aannemer of]4 onderaannemer;
2� de persoonlijke gegevens, de gegevens over de verblijfsrechtelijke situatie en de gegevens over de tewerkstelling van de buitenlandse werknemers en buitenlandse zelfstandigen van de rechtstreekse onderaannemer.
De Vlaamse Regering bepaalt de concrete gegevens die moeten worden aangebracht, overeenkomstig het derde lid, en de nadere modaliteiten van het opvragen ervan.
In het tweede en het derde lid wordt verstaan onder buitenlandse zelfstandigen: buitenlandse onderdanen als vermeld in artikel 2, 3�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen, die een zelfstandige beroepsactiviteit
[... 70 characters after]
```

### foreign-workers-act-1999 p-17de30dafa592b7fe1c5fd10 (cited by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882; excerpt; retrieve the complete passage with source.passages)

```text
[... 986 characters before]
roepsactiviteit uitoefent zonder toegelaten of gemachtigd te zijn tot een verblijf van meer dan drie maanden of tot vestiging in Belgi�. Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.
De geldboete wordt vermenigvuldigd met het aantal buitenlandse onderdanen op wie de inbreuk betrekking heeft. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
[4 De opdrachtgever, de aannemer, de intermediaire aannemer en de rechtstreekse aannemer of onderaannemer treden elk op als verwerkingsverantwoordelijken als vermeld in artikel 4, 7), van verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming), voor de verwerking van de persoonsgegevens, vermeld in het derde lid, in het kader van de vervulling van de voorwaarde, vermeld in het eerste tot en met het derde lid]4.
De persoonsgegevens, vermeld in het derde lid, worden bewaard gedurende de noodzakelijke duur voor de doeleinden, vermeld in artikel 12/4, � 1, tweede, derde en zesde lid, van deze wet, met een maximale bewaartermijn die niet meer mag bedragen dan tien jaar na de be�indiging van de aanstelling van de [4 aannemer of]4 onderaannemer.]3
[4 Deze paragraaf is niet van toepassing op de opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend priv�doeleinden.]4
� 2. Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek worden [4 een opdrachtgever, een hoofdaannemer en een intermediaire aannemer]4, in het kader van een keten van onderaannemers, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als hun onrechtstreekse onderaannemer een inbreuk als vermeld in [3 artikel 12/1, � 1, en 12/2 van deze wet en artikel 22, 1�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen]3, pleegt, als ze, voorafgaand aan de door hen gepleegde inbreuk, op de hoogte zijn van het feit dat hun onrechtstreekse onderaannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt. [3 Het bewijs van de voormelde kennis kan door de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen worden aangetoond.]3.
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.
� 3. [4 Met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek wordt een opdrachtgever-natuurlijke persoon die een beroep doet op een aannemer voor uitsluitend priv�doeleinden, buiten het kader van een onderaanneming, gestraft met een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 6000 euro, of met een van die straffen alleen, als zijn aannemer een van de inbreuken, vermeld in artikel 12/1, � 1, en artikel 12/2 van deze wet, en in artikel 22, 1�, van het decreet van 15 oktober 2021 over de uitoefening van zelfstandige beroepsactiviteiten door buitenlandse onderdanen, pleegt en als de opdrachtgever-natuurlijke persoon, voorafgaand aan de door hem gepleegde inbreuk, op de hoogte is van het feit dat zijn aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt]4.
[4 Het bewijs van de kennis dat de aannemer een of meer illegaal verblijvende onderdanen van derde landen tewerkstelt, vermeld in het eerste lid, kunnen de sociaalrechtelijke inspecteurs met alle mogelijke bewijsmiddelen aantonen.]4
De geldboete wordt vermenigvuldigd met het aantal [2 buitenlandse onderdanen op wie de inbreuk betrekking heeft]2. De vermenigvuldigde geldboete mag evenwel niet meer dan het honderdvoud van de maximumgeldboete bedragen.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 31, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 11, 016; Inwerkingtreding : 01-01-2024>
(3)<DVR 2023-10-27/17, art. 6, 017; Inwerkingtreding : 01-01-2025>
(4)<Ingevoegd bij DVR 2025-06-27/09, art. 3, 021; Inwerkingtreding : 01-01-2026>
(5)<DVR 2026-06-19/09, art. 2, 025; Inwerkingtreding : 19-07-2026>
Art. 12/4_DUITSTALIGE_GEMEENSCHAP. [1 In geval van intrekking van de vergunning met het oog op seizoenarbeid is de werkgever aansprakelijk voor de betaling van een vergoeding aan de seizoenarbeider, tenzij de intrekking toe te schrijven is aan de seizoenarbeider. De aansprakelijkheid dekt iedere verplichting die de werkgever niet heeft nageleefd en die hij had moeten nakomen indien de vergunning met het oog op seizoenarbeid niet was ingetrokken. De werkgever betaalt een vergoeding ten bedrage van het loon dat de seizoenarbeider had moeten ontvangen.]1
----------
(1)<Ingevoegd bij DDG 2023-12-14/58, art. 73, 020; Inwerkingtreding : 16-04-2024>
```

### foreign-workers-act-1999 p-5a3b1dfa4c688a1d5462a504 (context by lk-d2df6b36-f254-49c8-910c-e4cbe8dfa882)

```text
Art. 12/5_VLAAMS_GEWEST.[1 � 1. Voor de inbreuken, vermeld in artikel 12/1 tot en met 12/3, kan de rechter de veroordeelde het verbod opleggen om gedurende een periode van ��n maand tot drie jaar, zelf of via een tussenpersoon, de onderneming of inrichting waar de inbreuk is begaan, geheel of gedeeltelijk uit te baten of er onder gelijk welke hoedanigheid ook in dienst te worden genomen.
Voor de inbreuken, vermeld in artikel 12/1 tot en met 12/3, kan de rechter bovendien, als hij zijn beslissing ter zake met redenen omkleedt, de gehele of gedeeltelijke sluiting van de onderneming of inrichting waar de inbreuken zijn begaan, bevelen voor de duur van ��n maand tot drie jaar.
� 2. De duur van de straf die wordt uitgesproken met toepassing van paragraaf 1, gaat in vanaf de dag waarop de veroordeelde zijn straf heeft ondergaan of waarop zijn straf verjaard is, en, bij voorwaardelijke vrijlating, vanaf de dag van de invrijheidstelling, als die laatste niet ingetrokken wordt.
De gevolgen van de straf die wordt uitgesproken met toepassing van paragraaf 1 zullen evenwel een aanvang nemen zodra de veroordeling op tegenspraak of bij verstek definitief is.
� 3. De rechter kan de straffen, vermeld in paragraaf 1, alleen opleggen als dat noodzakelijk is om de inbreuken te doen stoppen of om te voorkomen dat ze zich herhalen, op voorwaarde dat de veroordeling tot die straffen in verhouding staat tot het geheel van de betrokken sociaal-economische belangen.
De straffen doen geen afbreuk aan de rechten van derden.
� 4. Elke inbreuk op de beschikking van het vonnis of van het arrest waarbij een verbod of sluiting wordt opgelegd met toepassing van paragraaf 1, wordt met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek gestraft met een [2 ...]2 strafrechtelijke geldboete van [2 100 tot 1000 euro]2 [2 ...]2.]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 32, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 12, 016; Inwerkingtreding : 01-01-2024>
Art. 12/6_VLAAMS_GEWEST.[1 � 1. Voor de inbreuken, vermeld in artikel 12/1 tot en met 12/3, kan de rechter, bij de veroordeling van de werkgever, voor eigen rekening of als bestuurder, lid of bediende van een of andere vennootschap, vereniging, organisatie of onderneming, die werkgever verbieden gedurende een periode van ��n maand tot drie jaar het voormelde beroep rechtstreeks of onrechtstreeks en in welke hoedanigheid ook uit te oefenen.
Voor de inbreuken, vermeld in artikel 12/1 tot en met 12/3, kan de rechter bovendien, als hij zijn beslissing ter zake met redenen omkleedt, de gehele of gedeeltelijke sluiting van de onderneming of van de vestigingen van de vennootschap, vereniging, organisatie of onderneming van de veroordeelde of waarvan de veroordeelde bestuurder is, bevelen voor een duur van ��n maand tot drie jaar.
� 2. De duur van de straf die wordt uitgesproken met toepassing van paragraaf 1, gaat in vanaf de dag waarop de veroordeelde zijn straf heeft ondergaan of waarop zijn straf verjaard is en, bij voorwaardelijke vrijlating, vanaf de dag van de invrijheidstelling, als die laatste niet ingetrokken wordt.
Ze wordt evenwel van kracht vanaf de dag waarop de veroordeling, op tegenspraak of bij verstek, definitief geworden is.
� 3. De rechter kan de straffen, vermeld in paragraaf 1, alleen opleggen als dat noodzakelijk is om de inbreuken te doen stoppen of om te voorkomen dat ze zich herhalen, op voorwaarde dat de veroordeling tot die straffen in verhouding staat tot het geheel van de betrokken sociaal-economische belangen.
De straffen doen geen afbreuk aan de rechten van derden.
� 4. Elke inbreuk op de beschikking van het vonnis of van het arrest waarbij een verbod of sluiting wordt opgelegd met toepassing van paragraaf 1, wordt met behoud van de toepassing van artikel 269 tot en met 274 van het Strafwetboek gestraft met een [2 ...]2 strafrechtelijke geldboete van [2 100 tot 1000 euro]2 [2 ...]2. ]1
----------
(1)<Ingevoegd bij DVR 2016-12-23/67, art. 33, 009; Inwerkingtreding : 01-01-2017>
(2)<DVR 2023-10-27/21, art. 13, 016; Inwerkingtreding : 01-01-2024>
```

### flemish-enforcement-framework-decree-2023 p-a52a327e2e055e740903b4bb (context by lk-db838fb0-2e22-4568-9299-9f87b45c3612)

```text
Art. 84. § 1. De entiteit die bevoegd is voor het beleidsveld Justitie en Handhaving neemt alle rechtspraak over de handhaving van Vlaamse regelgeving, met inbegrip van de beslissingen die het met toepassing van paragraaf 2 heeft ontvangen, op in een elektronische databank, die via het internet vrij raadpleegbaar is. De entiteit die bevoegd is voor het beleidsveld Justitie en Handhaving is voor deze databank de verwerkingsverantwoordelijke in de zin van artikel 4, 7), van de algemene verordening gegevensbescherming.
De arrestendatabank biedt een inzicht in de rechterlijke beoordeling van concrete acties van toezicht, opsporing, vervolging, sanctionering, beveiliging en herstel op grond van Vlaamse regelgeving, zowel voor het verleden als het heden.
De beslissingen, vermeld in het eerste lid, kunnen persoonsgegevens bevatten met betrekking tot vervolgde personen, getuigen, magistraten, deskundigen, toezichthouders of andere vaststellers, beboetingsinstanties, herstelinstanties, houders van zakelijke rechten en burgerlijke of tussenkomende partijen.
De beslissingen, vermeld in het eerste lid, worden bekendgemaakt volgens de regels die van toepassing zijn op het rechtscollege dat ze heeft gewezen. Als de voormelde regels ontbreken, worden de beslissingen, vermeld in het eerste lid geanonimiseerd, tenzij hierdoor het doel, vermeld in het tweede lid, niet kan worden bereikt. In dat laatste geval worden gepseudonimiseerde gegevens gebruikt, of, wanneer ook dit niet volstaat, niet-gepseudonimiseerde gegevens.
§ 2. De griffies van de hoven en rechtbanken bezorgen alle beslissingen op strafgebied die gegrond zijn op strafbaarstellingen in Vlaamse regelgeving aan de entiteit, vermeld in paragraaf 1.
De entiteit, vermeld in paragraaf 1, bezorgt de ontvangen beslissingen onmiddellijk aan de bevoegde administratie, die oordeelt of er burgerlijke of administratieve gevolgen aan moeten worden verbonden.
De entiteit, vermeld in paragraaf 1, houdt alleen de volgende gegevens bij over de ontvangen beslissingen:
1° de datum van ontvangst;
2° het rolnummer;
3° de datum van de beslissing;
4° de naam van het rechtscollege;
5° de datum waarop de eindbeslissing is bezorgd aan de bevoegde administratie.
Afdeling 4. - Publiciteitsverplichtingen
```

### flemish-enforcement-framework-decree-2023 p-4afd6041582b60248bdea64e (cited by lk-db838fb0-2e22-4568-9299-9f87b45c3612)

```text
Art. 85. § 1. Dagvaardingen en andere gedinginleidende akten die als doel hebben om publieke herstelmaatregelen op te leggen met rechtstreekse impact op specifieke onroerende goederen of de zakelijke rechten die daaraan verbonden zijn, worden op straffe van onontvankelijkheid overgeschreven conform artikel 84 van de hypotheekwet van 16 december 1851.
Als ze een rechtstreekse impact hebben op specifieke onroerende goederen of de zakelijke rechten die daaraan verbonden zijn, worden de volgende zaken overgeschreven binnen zestig dagen na hun dagtekening:
1° kennisgevingen als vermeld in artikel 53 en 57;
2° herstelschikkingen.
Van rechtstreekse impact als vermeld in het eerste en tweede lid, is sprake als de beoogde of opgelegde herstelmaatregelen:
1° verplichten om werkzaamheden uit te voeren die principieel door Vlaamse regelgeving aan een vergunning of toelating zijn onderworpen;
2° verplichten om een activiteit te staken of te wijzigen die aan het onroerend goed verbonden is en principieel door Vlaamse regelgeving aan een vergunning of toelating is onderworpen.
§ 2. Elke bestuurlijke of gerechtelijke eindbeslissing die in de zaak gewezen is, wordt op de kant van de overschrijving, vermeld in paragraaf 1, ingeschreven. Als een overschrijving ontbreekt, wordt de eindbeslissing ingeschreven op de kant van de overschrijving van de titel van verkrijging.
§ 3. De bevoegde herstelinstantie levert, ambtshalve of op vraag van een belanghebbende of een instrumenterende ambtenaar, een attest van doorhaling af, wanneer de in een bestuurlijke of gerechtelijke eindbeslissing oplegde publieke herstelmaatregelen uitgevoerd, ingetrokken of niet langer uitvoerbaar zijn. Dat attest kan worden ingeschreven onder de kantmelding, vermeld in paragraaf 2.
Voor de toepassing van het eerste lid wordt het attest van uitvoering, vermeld in artikel 72, gelijkgesteld met een attest van doorhaling.
§ 4. Zolang geen attest van doorhaling als vermeld in paragraaf 3, is ingeschreven onder de inschrijving van de bestuurlijke of gerechtelijke eindbeslissing, moet de instrumenterende ambtenaar naar aanleiding van een authentieke akte die strekt tot de overdracht van een zakelijk recht, in een afzonderlijke akte er melding van maken dat er definitieve publieke herstelmaatregelen rusten op het over te dragen goed of recht. De akte verleent de bevoegde herstelinstantie het recht om de publieke herstelmaatregelen in de plaats en op kosten van de nieuwe titularis uit te voeren, onverminderd de verplichtingen van de personen ten aanzien van wie die maatregelen zijn bevolen, en op voorwaarde dat de titel tegen die laatsten nog altijd uitvoerbaar is.
De kosten die verbonden zijn aan de afzonderlijke akte, vermeld in het eerste lid, vallen altijd ten laste van de overdrager van het zakelijk recht. De instrumenterende ambtenaar stuurt een afschrift van die akte naar de bevoegde herstelinstantie, en is ertoe gehouden de grosse op verzoek van de bevoegde herstelinstantie af te leveren.
§ 5. De overschrijving, vermeld in paragraaf 1, is niet langer verplicht als het over te schrijven document al is opgenomen in het maatregelenregister, vermeld in artikel 81.
Zodra een overschrijving als vermeld in paragraaf 1, heeft plaatsgevonden, blijven de navolgende kantmeldingen, vermeld in paragraaf 2 en 3, verplicht, ook al zijn de te kantmelden documenten opgenomen in het maatregelenregister, vermeld in artikel 81.
Wanneer, in toepassing van het eerste lid, het in het maatregelenregister opgenomen document niet wordt overgeschreven, blijft de instrumenterende ambtenaar verplicht de afzonderlijke akte, vermeld in paragraaf 4, te verlijden, zolang het attest van doorhaling, vermeld in paragraaf 3, niet is opgenomen in het maatregelenregister.
```

### flemish-enforcement-framework-decree-2023 p-f744e31c03d8860b622c3226 (cited by lk-db838fb0-2e22-4568-9299-9f87b45c3612)

```text
Art. 85 TOEKOMSTIG RECHT.
§ 1. Dagvaardingen en andere gedinginleidende akten die als doel hebben om publieke herstelmaatregelen op te leggen met rechtstreekse impact op specifieke onroerende goederen of de zakelijke rechten die daaraan verbonden zijn, worden op straffe van onontvankelijkheid overgeschreven conform artikel 84 van de hypotheekwet van 16 december 1851.
Als ze een rechtstreekse impact hebben op specifieke onroerende goederen of de zakelijke rechten die daaraan verbonden zijn, worden de volgende zaken overgeschreven binnen zestig dagen na hun dagtekening:
1° kennisgevingen als vermeld in artikel 53 en 57;
2° herstelschikkingen.
Van rechtstreekse impact als vermeld in het eerste en tweede lid, is sprake als de beoogde of opgelegde herstelmaatregelen:
1° verplichten om werkzaamheden uit te voeren die principieel door Vlaamse regelgeving aan een vergunning of toelating zijn onderworpen;
2° verplichten om een activiteit te staken of te wijzigen die aan het onroerend goed verbonden is en principieel door Vlaamse regelgeving aan een vergunning of toelating is onderworpen;
[1 3° leiden tot het gedogen van een aan een onroerend goed verbonden onregelmatigheid in de zin van artikel 70, § 7]1.
§ 2. Elke bestuurlijke of gerechtelijke eindbeslissing die in de zaak gewezen is, wordt op de kant van de overschrijving, vermeld in paragraaf 1, ingeschreven. Als een overschrijving ontbreekt, wordt de eindbeslissing ingeschreven op de kant van de overschrijving van de titel van verkrijging.
§ 3. De bevoegde herstelinstantie levert, ambtshalve of op vraag van een belanghebbende of een instrumenterende ambtenaar, een attest van doorhaling af, wanneer de in een bestuurlijke of gerechtelijke eindbeslissing oplegde publieke herstelmaatregelen uitgevoerd, ingetrokken of niet langer uitvoerbaar zijn. Dat attest kan worden ingeschreven onder de kantmelding, vermeld in paragraaf 2.
Voor de toepassing van het eerste lid wordt het attest van uitvoering, vermeld in artikel 72, gelijkgesteld met een attest van doorhaling.
§ 4. Zolang geen attest van doorhaling als vermeld in paragraaf 3, is ingeschreven onder de inschrijving van de bestuurlijke of gerechtelijke eindbeslissing, moet de instrumenterende ambtenaar naar aanleiding van een authentieke akte die strekt tot de overdracht van een zakelijk recht, in een afzonderlijke akte er melding van maken dat er definitieve publieke herstelmaatregelen rusten op het over te dragen goed of recht. De akte verleent de bevoegde herstelinstantie het recht om de publieke herstelmaatregelen in de plaats en op kosten van de nieuwe titularis uit te voeren, onverminderd de verplichtingen van de personen ten aanzien van wie die maatregelen zijn bevolen, en op voorwaarde dat de titel tegen die laatsten nog altijd uitvoerbaar is.
De kosten die verbonden zijn aan de afzonderlijke akte, vermeld in het eerste lid, vallen altijd ten laste van de overdrager van het zakelijk recht. De instrumenterende ambtenaar stuurt een afschrift van die akte naar de bevoegde herstelinstantie, en is ertoe gehouden de grosse op verzoek van de bevoegde herstelinstantie af te leveren.
§ 5. De overschrijving, vermeld in paragraaf 1, is niet langer verplicht als het over te schrijven document al is opgenomen in het maatregelenregister, vermeld in artikel 81.
Zodra een overschrijving als vermeld in paragraaf 1, heeft plaatsgevonden, blijven de navolgende kantmeldingen, vermeld in paragraaf 2 en 3, verplicht, ook al zijn de te kantmelden documenten opgenomen in het maatregelenregister, vermeld in artikel 81.
Wanneer, in toepassing van het eerste lid, het in het maatregelenregister opgenomen document niet wordt overgeschreven, blijft de instrumenterende ambtenaar verplicht de afzonderlijke akte, vermeld in paragraaf 4, te verlijden, zolang het attest van doorhaling, vermeld in paragraaf 3, niet is opgenomen in het maatregelenregister.
----------
(1)<DVR 2026-06-05/07, art. 83, 006; Inwerkingtreding : 08-09-2026>
HOOFDSTUK 10. - Aanvullende bepalingen
```

### flemish-enforcement-framework-decree-2023 p-50f3a7d49dc7727cdbf7cc31 (context by lk-db838fb0-2e22-4568-9299-9f87b45c3612)

```text
Afdeling 1. - Algemene bepalingen
```

### flemish-single-desk-premiums-decree-2022-02-04 p-9e58fda7c7ea67a2b47893ea (context by lk-e3d873a3-be88-40e7-87d6-2767c21e8eca)

```text
Vanaf 1 januari 2022 tot en met 31 december 2023 vervanging elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning, voor premieaanvragen tot en met 31 december 2025 4800 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
Vanaf 1 januari 2024 / 2400 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
Vanaf 1 januari 2024 vervanging elektrische weerstandsverwarming in een volledige premiewoning of nieuwe premiewoning, voor premieaanvragen tot en met 31 december 2025 3600 euro, begrensd tot 50% van de in aanmerking komende investeringskosten, exclusief btw
";
3° in het derde lid wordt de zinsnede "een lucht-waterwarmtepomp" vervangen door de zinsnede "of een lucht-waterwarmtepomp of een hybride lucht-waterwarmtepomp".]1
----------
(1)<BVR 2022-05-20/19, art. 20, 002; Inwerkingtreding : 01-07-2022>
```

### flemish-single-desk-premiums-decree-2022-02-04 p-5aac8428acc08e5870de7092 (cited by lk-e3d873a3-be88-40e7-87d6-2767c21e8eca)

```text
Art. 12. Artikel 6.4.1/1/2 van hetzelfde besluit, opnieuw ingevoegd bij het besluit van de Vlaamse Regering van 18 december 2020, wordt vervangen door wat volgt:
"Art. 6.4.1/1/2. Aan de investeerder die daarvoor een aanvraag indient, wordt door de elektriciteitsdistributienetbeheerder een premie verleend voor een door een aannemer nieuwe op een dak geplaatste fotovoltaïsche installatie met een maximaal AC-vermogen van de omvormer van 10 kVA volgens de volgende criteria:
datum van indienstname premie
1/1/2021-31/12/2022 300 euro vermenigvuldigd met het geïnstalleerde vermogen van de geplaatste zonnepanelen, uitgedrukt in kilowattpiek voor de eerste 4 kilowattpiek, en 150 euro vermenigvuldigd met het extra geïnstalleerde vermogen van de geplaatste zonnepanelen bovenop de eerste 4 kilowattpiek. Dat extra vermogen komt in aanmerking tot maximaal 2 kilowattpiek extra vermogen van de geplaatste zonnepanelen.
1/1/2023-31/12/2023 150 euro vermenigvuldigd met het geïnstalleerde vermogen van de geplaatste zonnepanelen, uitgedrukt in kilowattpiek voor de eerste 4 kilowattpiek, en 75 euro vermenigvuldigd met het extra geïnstalleerde vermogen van de geplaatste zonnepanelen bovenop de eerste 4 kilowattpiek. Dat extra vermogen komt in aanmerking tot maximaal 2 kilowattpiek extra vermogen van de geplaatste zonnepanelen.
1/1/2024-31/12/2024 75 euro vermenigvuldigd met het geïnstalleerde vermogen van de geplaatste zonnepanelen, uitgedrukt in kilowattpiek voor de eerste 4 kilowattpiek, en 37,50 euro vermenigvuldigd met het extra geïnstalleerde vermogen van de geplaatste zonnepanelen bovenop de eerste 4 kilowattpiek. Dat extra vermogen komt in aanmerking tot maximaal 2 kilowattpiek extra vermogen van de geplaatste zonnepanelen.
Per gebouw kan maar één premie voor een fotovoltaïsche installatie worden toegekend, op voorwaarde dat achter het aansluitingspunt in kwestie nog geen andere fotovoltaïsche installatie in dienst is gesteld, met uitzondering van het geval van een eigendomsoverdracht waarbij voorafgaand aan de eigendomsoverdracht de installatie is verwijderd. De fotovoltaïsche installatie mag gedurende een periode van minstens vijftien jaar na de indienstname niet worden verplaatst naar een ander perceel.
De premie, vermeld in het eerste lid, kan alleen worden toegekend als voldaan is aan een van de volgende voorwaarden:
1° het gebouw is aangesloten op het elektriciteitsdistributienet vóór 1 januari 2014;
2° de omgevingsvergunning voor stedenbouwkundige handelingen is meer dan vijf jaar geleden verleend en het gebouw voldoet, als dat van toepassing is, aan de EPB-eisen die erop van toepassing zijn, en de EPB-aangifte is ingediend binnen de termijn, vermeld in artikel 11.1.8, § 1, tweede lid, van het Energiedecreet van 8 mei 2009.
De premie, vermeld in het eerste lid, is begrensd tot 40% van de investeringskosten, exclusief btw, vermeld op de betreffende facturen.
De premie wordt op straffe van onontvankelijkheid aangevraagd samen met de aanmelding van de fotovoltaïsche installatie bij de elektriciteitsdistributienetbeheerder binnen uiterlijk drie maanden na de indienstname van de fotovoltaïsche installatie. De premie kan alleen worden toegekend als er binnen de termijn, vermeld in artikel 3.1.52, § 1, vijfde lid, op het toegangspunt een digitale meter is geplaatst. De datum van de indienstname van de fotovoltaïsche installatie bepaalt de premiebedragen en de premievoorwaarden die van toepassing zijn.
De premie, vermeld in het eerste lid, kan alleen worden uitbetaald voor investeringen met eindfactuur vanaf 2021 en voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de werkzaamheden en de installaties, vermeld in het eerste lid, of de uitvoerders van de werkzaamheden, respectievelijk de plaatsers van de installaties, moeten voldoen om in aanmerking te komen voor de premies. De minister kan in het kader van de toepassing van de premies, vermeld in het eerste lid, kwaliteitseisen en kwaliteitscontroles opleggen aan installateurs van fotovoltaïsche zonnepanelen. De minister kan nadere regels bepalen voor de manier waarop die eisen en controles worden uitgevoerd. De minister kan eisen bepalen waaraan de personen of organisaties die de controles uitvoeren, moeten voldoen. De minister kan bepalen welke investeringskosten in aanmerking komen voor de premies, vermeld in het eerste lid.".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-3cf81c80075861fa8b37649b (context by lk-e3d873a3-be88-40e7-87d6-2767c21e8eca)

```text
Art. 13. Aan artikel 6.4.1/1/3, van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 15 juli 2016 en gewijzigd bij het besluit van de Vlaamse Regering van 18 september 2020, worden de volgende wijzigingen aangebracht:
1° in het negende lid wordt tussen de woorden "opheffing ervan" en de zinsnede ", werd toegekend," de zinsnede "bij het besluit van de Vlaamse Regering van 18 september 2020" ingevoegd;
2° er wordt een tiende lid toegevoegd, dat luidt als volgt:
"De elektriciteitsdistributienetbeheerder maakt voor de toekenning van de forfaitaire premiesupplementen, vermeld in dit artikel, gebruik van de gegevens uit de premieaanvragen die bij hem zijn ingediend voor 1 juli 2022 en van de gegevens die vanaf 1 juli 2022 worden ingediend via het unieke loket.".
```

### road-code-1975 p-b3f415516615927788474732 (context by lk-ed813351-ad08-463d-a170-5de3754575eb)

```text
77.8. <Ingevoegd bij KB 1997-07-16/32, art. 14, 2°; Inwerkingtreding : 01-10-1997> Een dambordmarkering die bestaat uit witte vierkanten, mag op de grond worden aangebracht.
[3 Zij bakent af:
- de bijzonder overrijdbare bedding voorbehouden aan voertuigen van geregelde diensten voor gemeenschappelijk vervoer,
- de plaats die deze beddingen met elkaar verbindt of het begin of einde aankondigt van die bedding,
- een overweg.]3
Stilstaan en parkeren op deze markering is verboden.
----------
(1)<W 2022-05-15/07, art. 12, 099; Inwerkingtreding : 01-07-2022>
(2)<KB 2022-07-30/21, art. 26, 100; Inwerkingtreding : 01-10-2022>
(3)<KB 2022-07-30/21, art. 27, 100; Inwerkingtreding : 01-10-2022>
HOOFDSTUK IV. - ALLERHANDE BEPALINGEN.
```

### road-code-1975 p-2b1dedac0bcd49515cca219d (cited by lk-ed813351-ad08-463d-a170-5de3754575eb)

```text
Art. 78. SIGNALEREN VAN WERKEN EN VERKEERSBELEMMERINGEN.
78.1.1. Het signaleren van de op de openbare weg aangebrachte werken valt ten laste van diegene die de werken uitvoert.
Wanneer verkeersborden betreffende de voorrang, verbodsborden, gebodsborden, verkeersborden betreffende het stilstaan en parkeren of voorlopige markeringen die de rijstroken aanduiden moeten worden aangewend, mag deze signalisatie slechts worden aangebracht op voorwaarde dat daartoe toelating is gegeven :
- door de Minister tot wiens bevoegdheid het beheer van de autosnelwegen behoort of door zijn gemachtigde, zo het een autosnelweg betreft;
- door de burgemeester of zijn gemachtigde zo het een andere openbare weg betreft.
De toelating bepaalt in elk geval de verkeerstekens die zullen gebruikt worden.
78.1.2. De verkeerstekens moeten weggenomen worden door diegene die de werken uitvoert zodra deze beëindigd zijn.
78.2. De verkeersbelemmeringen moeten worden gesignaleerd :
- hetzij door de overheid die het beheer van de openbare weg heeft, wanneer het een belemmering betreft die niet te wijten is aan de daad van een derde;
- hetzij door hem die de belemmering in het leven geroepen heeft.
Ingeval deze laatste in gebreke blijft, neemt de overheid die het beheer van de openbare weg heeft, deze verplichting op zich; de kosten die hieruit voortvloeien kunnen door die overheid teruggevorderd worden van de in gebreke gebleven persoon.
Art. 78_WAALS_GEWEST.
<Opgeheven bij DWG 2018-07-17/04, art. 89, 079; Inwerkingtreding : 01-01-2019>
```

### road-code-1975 p-51edaa91f897d024451bb8b5 (context by lk-ed813351-ad08-463d-a170-5de3754575eb)

```text
Art. 79. AFBAKENING VAN DE OPENBARE WEG.
De randen van de openbare weg of van de rijbaan mogen gesignaleerd worden door reflectoren.
Deze reflectoren moeten zodanig aangebracht zijn dat de weggebruikers aan hun rechterzijde slechts de rode of oranje en aan hun linkerzijde slechts de witte reflectoren zien.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-c6811e36d20ff58989a2dc30 (context by lk-ed813351-ad08-463d-a170-5de3754575eb)

```text
Art. 54. Het is verboden op de openbare weg reclameborden, uithangborden of andere inrichtingen aan te brengen die voldoen aan een van de volgende voorwaarden:
1° ze kunnen de bestuurders verblinden;
2° ze kunnen de bestuurders in dwaling brengen;
3° ze stellen verkeersborden voor of bootsen ze na, ook al is het maar gedeeltelijk;
4° ze kunnen van ver met verkeersborden worden verward;
5° ze verminderen op enige andere wijze, dan de wijze, vermeld in punt 1° tot en met 4°, de doelmatigheid van de verkeersborden.
Het is verboden een luminositeit met een rode of groene tint te geven aan alle reclameborden, uithangborden of inrichtingen die zich, binnen een afstand van 75 meter van een verkeerslicht, op minder dan zeven meter boven de grond bevinden.
Afdeling 2. - Signalisatie van werken en verkeersbelemmeringen
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-07eb2ebb82cb67391885fc34 (cited by lk-ed813351-ad08-463d-a170-5de3754575eb)

```text
Art. 55. Het signaleren van werken op de openbare weg valt ten laste van diegene die de werken uitvoert.
Als verkeersborden betreffende de voorrang, verbodsborden, gebodsborden, verkeersborden betreffende het stilstaan en parkeren of voorlopige markeringen die de rijstroken aanduiden, moeten worden gebruikt, mogen die verkeerstekens alleen worden aangebracht op voorwaarde dat daarvoor toelating is gegeven door een van de volgende personen:
1° de Vlaamse minister, bevoegd voor weggebonden mobiliteit en transport, of de gemachtigde van de minister, als het een autosnelweg betreft;
2° de burgemeester of de gemachtigde van de burgemeester, als het een andere openbare weg betreft dan de openbare weg, vermeld in punt 1°.
De toelating, vermeld in het tweede lid, bepaalt altijd de verkeerstekens die zullen worden gebruikt.
Diegene die de werken uitvoert neemt de verkeerstekens, vermeld in het tweede lid, weg, zodra de werken zijn beëindigd.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-ee1947cf76b3130ca81e50d7 (context by lk-ed813351-ad08-463d-a170-5de3754575eb)

```text
Art. 56. Verkeersbelemmeringen worden gesignaleerd door een van de volgende instanties of personen:
1° de overheid die het beheer van de openbare weg heeft, als het een belemmering betreft die niet te wijten is aan de daad van een derde;
2° diegene die de belemmering in het leven geroepen heeft.
Als diegene die de belemmering in het leven geroepen heeft, in gebreke blijft, signaleert de overheid die verantwoordelijk is voor het beheer van de openbare weg de verkeersbelemmeringen.
De kosten die voortvloeien uit de toepassing van het tweede lid, kunnen door die overheid teruggevorderd worden van de in gebreke gebleven persoon.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-50ca62741d7cd66cc20924e6 (context by lk-ed813351-ad08-463d-a170-5de3754575eb)

```text
Art. 60. Het is verboden:
1° de grenswaarden voor het geluidsniveau te overschrijden die zijn vastgesteld in het koninklijk besluit van 15 maart 1968 of het koninklijk besluit van 10 oktober 1974;
2° luchtbezoedelende gassen te verspreiden die de grenswaarden overschrijden die vastgesteld zijn door het koninklijk besluit van 15 maart 1968.
HOOFDSTUK 9. - Slotbepalingen
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-b5f39022c3539bebdd0f242a (cited by lk-ed813351-ad08-463d-a170-5de3754575eb)

```text
Art. 61. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt opgeheven.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-da66ec27b48244ef0bde6917 (cited by lk-ed813351-ad08-463d-a170-5de3754575eb)

```text
Art. 62.Dit besluit treedt in werking op [1 1 juni 2027]1.
----------
(1)<BVR 2026-06-26/11, art. 1, 002; Inwerkingtreding : 20-07-2026>
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-5266f9d7f33372debb099edc (context by lk-ed813351-ad08-463d-a170-5de3754575eb)

```text
Art. 63. De Vlaamse minister, bevoegd voor het gemeenschappelijk vervoer, de Vlaamse minister, bevoegd voor het algemeen mobiliteitsbeleid, en de Vlaamse minister bevoegd voor weggebonden mobiliteit en transport, zijn, ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
```

