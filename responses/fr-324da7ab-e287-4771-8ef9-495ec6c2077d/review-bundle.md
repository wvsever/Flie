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
  "seconds": 14.4,
  "detail": "run by the remote factory executor at 4127be30033aeedfc55090e0999d8b948c425fcb"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.7,
  "detail": "run by the remote factory executor at 4127be30033aeedfc55090e0999d8b948c425fcb"
 }
]
```

## lk-00302ab6-fac6-4326-bea6-f519b56d7678

- inputSha256: `fcea66da96454955858c44457ad4d35c1e5f3b10532ab02034f5c4f0f2988a21`
- dependencyDigests: `{}`
- passages: brussels-lez-decree-2018/p-90ee082d2bb9e46366e49dfa (context), brussels-lez-decree-2018/p-ed6ab233811665d8f3de93d4 (cited), brussels-lez-decree-2018/p-2ca86ec131eef202410f4b89 (context), brussels-lez-decree-2018-consolidated-2026-11/p-8fcd60803821c02055d9771a (context), brussels-lez-decree-2018-consolidated-2026-11/p-d38834dddedde8f7220c418e (cited), brussels-lez-decree-2018-consolidated-2026-11/p-44d840455479b30ef6a4024d (context), brussels-lez-decree-2018/p-0f0f1b63555f874deb6f11dc (context), brussels-lez-decree-2018/p-d707dbd13a7f05c28be02561 (cited), brussels-lez-decree-2018/p-b3ea4e20b1294d8e0f15a547 (context), brussels-lez-decree-2018-consolidated-2026-11/p-2870a172cbab2cf97a27f60d (context), brussels-lez-decree-2018-consolidated-2026-11/p-99d42a57000233a4893b95ad (cited), brussels-lez-decree-2018-consolidated-2026-11/p-8aa4990fe358c97d792fb51a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-00302ab6-fac6-4326-bea6-f519b56d7678","kind":"exception","title":"Brussels LEZ decree of 25 January 2018 art. 5 § 6 (consolidated to 9 July 2026): when a traffic diversion imposed by the police or the road manager forces through traffic from outside the zone through the low-emission zone, no administrative fine is imposed on a vehicle that does not meet the access criteria and enters the zone because of it","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-lez-decree-2018","passageId":"p-ed6ab233811665d8f3de93d4","quote":"tekstbijwerking tot 09-07-2026"},{"id":"e2","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-d38834dddedde8f7220c418e","quote":"tekstbijwerking tot 09-07-2026"},{"id":"e3","sourceId":"brussels-lez-decree-2018","passageId":"p-d707dbd13a7f05c28be02561","quote":"6. Indien, in geval een verkeersgeleiding of wegomleiding door politie of wegbeheerder wordt opgelegd, het doorgaand verkeer van buiten de lage-emissiezone verplicht wordt omgeleid via de lage-emissiezone en dat deze situatie ervoor zorgt dat een voertuig, dat niet beantwoordt aan de toelatingscriteria, de lage-emissiezone binnen rijdt, zal er voor dit voertuig geen administratieve boete worden opgelegd"},{"id":"e4","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-99d42a57000233a4893b95ad","quote":"6. Indien, in geval een verkeersgeleiding of wegomleiding door politie of wegbeheerder wordt opgelegd, het doorgaand verkeer van buiten de lage-emissiezone verplicht wordt omgeleid via de lage-emissiezone en dat deze situatie ervoor zorgt dat een voertuig, dat niet beantwoordt aan de toelatingscriteria, de lage-emissiezone binnen rijdt, zal er voor dit voertuig geen administratieve boete worden opgelegd"}],"actor":{"text":"A vehicle that does not meet the LEZ access criteria and enters because of the compulsory diversion; the passage does not identify the person liable for a fine.","evidenceIds":["e3","e4"]},"action":{"text":"No administrative fine is imposed on that vehicle for entry caused by the compulsory diversion; this is not general permission to access the LEZ.","evidenceIds":["e3","e4"]},"conditions":[{"text":"The police or the road manager imposes a traffic diversion; through traffic from outside the zone is compulsorily diverted through the zone; that situation causes the non-compliant vehicle to enter.","evidenceIds":["e3","e4"]}],"timing":[{"text":"Text consolidated up to 9 July 2026 in both archived copies.","evidenceIds":["e1","e2"]}],"limitations":["Two archived Justel copies of the consolidated decree of 25 January 2018 are quoted, brussels-lez-decree-2018 (SHA-256 2305d759…) and brussels-lez-decree-2018-consolidated-2026-11 (SHA-256 dd566fbd…); both say 'tekstbijwerking tot 09-07-2026' and the quoted passages are identical. Amendments after 9 July 2026 (for example the decree of 17 September 2026 renaming Brussel Fiscaliteit, reported in docs/legal-sources.md) are not worked into these copies and were not checked here.","How a driver proves that the entry was caused by the diversion, and whether camera fines are cancelled automatically or on objection, is not stated in the passage.","Relevant when road works lead the road manager to divert traffic into the zone; it does not exempt vehicles going to a site inside the zone.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","LR5 improvement 2026-12-11 (GPT-6.2, owner-requested): Clarified that the quoted consequence concerns the vehicle and its causally compelled entry, not an unrestricted access authorization or a determination of the person liable for a fine. Current amendments after the archived consolidation remain unchecked."]}
```

## lk-227ee8a2-5b0f-4664-a9f5-df17107ffe8a

- inputSha256: `733f793f9f3e55e2f1ed92cb5ba13057cb30cc8509e99e37d25c4c294afbb795`
- dependencyDigests: `{}`
- passages: brussels-lez-decree-2018/p-90ee082d2bb9e46366e49dfa (context), brussels-lez-decree-2018/p-ed6ab233811665d8f3de93d4 (cited), brussels-lez-decree-2018/p-2ca86ec131eef202410f4b89 (context), brussels-lez-decree-2018-consolidated-2026-11/p-8fcd60803821c02055d9771a (context), brussels-lez-decree-2018-consolidated-2026-11/p-d38834dddedde8f7220c418e (cited), brussels-lez-decree-2018-consolidated-2026-11/p-44d840455479b30ef6a4024d (context), brussels-lez-decree-2018/p-62126454be8c4b8c5f1790ce (context), brussels-lez-decree-2018/p-8870b3c75181e81c4c0ab962 (cited), brussels-lez-decree-2018/p-ed521c5d25d10ea0e412ae64 (context), brussels-lez-decree-2018-consolidated-2026-11/p-fff56aae6c4aafceb5a2d174 (context), brussels-lez-decree-2018-consolidated-2026-11/p-f2fc9059583bcdf96a96d108 (cited), brussels-lez-decree-2018-consolidated-2026-11/p-a4a349373cc0624f3992e882 (context), brussels-lez-decree-2018/p-d707dbd13a7f05c28be02561 (context), brussels-lez-decree-2018/p-b3ea4e20b1294d8e0f15a547 (cited), brussels-lez-decree-2018/p-b9617764152e06ee84ac3c25 (context), brussels-lez-decree-2018-consolidated-2026-11/p-99d42a57000233a4893b95ad (context), brussels-lez-decree-2018-consolidated-2026-11/p-8aa4990fe358c97d792fb51a (cited), brussels-lez-decree-2018-consolidated-2026-11/p-4a2d2913cc3af35b2a46166a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-227ee8a2-5b0f-4664-a9f5-df17107ffe8a","kind":"financial","title":"Brussels LEZ decree of 25 January 2018 arts. 1, 18° and 6 (consolidated to 9 July 2026): any motor vehicle may use an LEZ day pass, valid for the calendar day bought until 6.00 the next day, at most 8 times per calendar year per number plate and at most 24 times from 15 July 2022; it must be bought online before entering the zone, or if that was impossible at the latest on the fifth day after; the fee is 20 EUR for category L, 50 EUR for N2 and N3 and 35 EUR for other vehicles, paid electronically, and the purchase is unconditional and non-refundable","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-lez-decree-2018","passageId":"p-ed6ab233811665d8f3de93d4","quote":"tekstbijwerking tot 09-07-2026"},{"id":"e2","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-d38834dddedde8f7220c418e","quote":"tekstbijwerking tot 09-07-2026"},{"id":"e3","sourceId":"brussels-lez-decree-2018","passageId":"p-8870b3c75181e81c4c0ab962","quote":"18� LEZ-dagpas: een betalende toelating die een specifiek motorvoertuig de toegang verschaft tot de lage-emissiezone en die enkel geldig is op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en met 6.00 uur van de kalenderdag nadien;"},{"id":"e4","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-f2fc9059583bcdf96a96d108","quote":"18� LEZ-dagpas: een betalende toelating die een specifiek motorvoertuig de toegang verschaft tot de lage-emissiezone en die enkel geldig is op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en met 6.00 uur van de kalenderdag nadien;"},{"id":"e5","sourceId":"brussels-lez-decree-2018","passageId":"p-b3ea4e20b1294d8e0f15a547","quote":"1 Alle motorvoertuigen komen in aanmerking voor een LEZ-dagpas."},{"id":"e6","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-8aa4990fe358c97d792fb51a","quote":"1 Alle motorvoertuigen komen in aanmerking voor een LEZ-dagpas."},{"id":"e7","sourceId":"brussels-lez-decree-2018","passageId":"p-b3ea4e20b1294d8e0f15a547","quote":"2 De LEZ-dagpas kan maximaal 8 keer per kalenderjaar aangekocht en gebruikt worden door de betrokken nummerplaat [2 en maximaal 24 keer per kalenderjaar vanaf 15 juli 2022]2. Een kalenderjaar loopt steeds van 1 januari en eindigt op 31 december."},{"id":"e8","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-8aa4990fe358c97d792fb51a","quote":"2 De LEZ-dagpas kan maximaal 8 keer per kalenderjaar aangekocht en gebruikt worden door de betrokken nummerplaat [2 en maximaal 24 keer per kalenderjaar vanaf 15 juli 2022]2. Een kalenderjaar loopt steeds van 1 januari en eindigt op 31 december."},{"id":"e9","sourceId":"brussels-lez-decree-2018","passageId":"p-b3ea4e20b1294d8e0f15a547","quote":"Bij de aanvraag van een LEZ-dagpas moeten minstens de onderstaande gegevens worden vermeld:\n1� de nummerplaat van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;\n2� het type van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;\n3� de euronorm van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;\n4� het merk van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;\n5� land van inschrijving van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;\n6� datum van eerste inschrijving van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;\n7� de brandstof van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;\n8� identiteit van de aanvrager."},{"id":"e10","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-8aa4990fe358c97d792fb51a","quote":"Bij de aanvraag van een LEZ-dagpas moeten minstens de onderstaande gegevens worden vermeld:\n1� de nummerplaat van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;\n2� het type van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;\n3� de euronorm van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;\n4� het merk van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;\n5� land van inschrijving van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;\n6� datum van eerste inschrijving van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;\n7� de brandstof van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;\n8� identiteit van de aanvrager."},{"id":"e11","sourceId":"brussels-lez-decree-2018","passageId":"p-b3ea4e20b1294d8e0f15a547","quote":"Elke LEZ-dagpas dient te worden aangeschaft voordat het betrokken voertuig in de lage-emissiezone rijdt. Indien de bestuurder in de onmogelijkheid was om vooraf een LEZ-dagpas te kopen, kan deze nog aangeschaft worden, uiterlijk op de vijfde dag die volgt op de dag waarop het betrokken voertuig in de lage-emissiezone reed. Indien het voertuig tegengehouden wordt door de mobiele controle, gebeurt deze regularisatie ter plaatse]3."},{"id":"e12","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-8aa4990fe358c97d792fb51a","quote":"Elke LEZ-dagpas dient te worden aangeschaft voordat het betrokken voertuig in de lage-emissiezone rijdt. Indien de bestuurder in de onmogelijkheid was om vooraf een LEZ-dagpas te kopen, kan deze nog aangeschaft worden, uiterlijk op de vijfde dag die volgt op de dag waarop het betrokken voertuig in de lage-emissiezone reed. Indien het voertuig tegengehouden wordt door de mobiele controle, gebeurt deze regularisatie ter plaatse]3."},{"id":"e13","sourceId":"brussels-lez-decree-2018","passageId":"p-b3ea4e20b1294d8e0f15a547","quote":"4 [2 Het retributietarief wordt vastgesteld op 20 EUR voor motorvoertuigen die vallen onder de categorie L1, L2, L3, L4, L5, L6 en L7, op 50 EUR voor de voertuigen die vallen onder categorie N2 en N3 en op 35 EUR voor alle andere betrokken voertuigen]2. De LEZ-dagpas kan uitsluitend online worden aangekocht. De betaling van het retributietarief moet via elektronische betaalwijze."},{"id":"e14","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-8aa4990fe358c97d792fb51a","quote":"4 [2 Het retributietarief wordt vastgesteld op 20 EUR voor motorvoertuigen die vallen onder de categorie L1, L2, L3, L4, L5, L6 en L7, op 50 EUR voor de voertuigen die vallen onder categorie N2 en N3 en op 35 EUR voor alle andere betrokken voertuigen]2. De LEZ-dagpas kan uitsluitend online worden aangekocht. De betaling van het retributietarief moet via elektronische betaalwijze."},{"id":"e15","sourceId":"brussels-lez-decree-2018","passageId":"p-b3ea4e20b1294d8e0f15a547","quote":"5 De aankoop van een LEZ-dagpas is onvoorwaardelijk en niet-restitueerbaar. In geen enkel geval kan er na de aankoop van een LEZ-dagpas terugbetaling worden gevraagd. De datum van de geldigheid van de LEZ-dagpas kan niet meer worden gewijzigd."},{"id":"e16","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-8aa4990fe358c97d792fb51a","quote":"5 De aankoop van een LEZ-dagpas is onvoorwaardelijk en niet-restitueerbaar. In geen enkel geval kan er na de aankoop van een LEZ-dagpas terugbetaling worden gevraagd. De datum van de geldigheid van de LEZ-dagpas kan niet meer worden gewijzigd."},{"id":"e17","sourceId":"brussels-lez-decree-2018","passageId":"p-b3ea4e20b1294d8e0f15a547","quote":"(NOTA : Inwerkingtreding van artikel 6 vastgesteld op 01-10-2018"},{"id":"e18","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-8aa4990fe358c97d792fb51a","quote":"(NOTA : Inwerkingtreding van artikel 6 vastgesteld op 01-10-2018"}],"actor":{"text":"Driver or keeper of any motor vehicle that does not otherwise meet the access criteria.","evidenceIds":["e5","e6"]},"action":{"text":"Buys a day pass online for the number plate, giving at least plate, vehicle type, Euro standard, make, country of registration, date of first registration, fuel and the applicant's identity, and pays electronically.","evidenceIds":["e9","e10","e13","e14"]},"exceptions":[{"text":"No refund in any case; the validity date cannot be changed after purchase.","evidenceIds":["e15","e16"]}],"timing":[{"text":"Valid on the calendar day for which it was bought until 6.00 the next calendar day.","evidenceIds":["e3","e4"]},{"text":"To be bought before the vehicle enters the zone; if the driver could not buy it beforehand, at the latest on the fifth day after the day of entry; on a mobile check the regularisation is done on the spot.","evidenceIds":["e11","e12"]},{"text":"Art. 6 entered into force on 1 October 2018; text consolidated up to 9 July 2026 in both archived copies.","evidenceIds":["e17","e18","e1","e2"]}],"quantities":[{"text":"Fee: 20 EUR for categories L1-L7, 50 EUR for N2 and N3, 35 EUR for all other vehicles. Maximum 8 passes per calendar year per number plate, and 24 from 15 July 2022.","evidenceIds":["e7","e8","e13","e14"]}],"limitations":["Two archived Justel copies of the consolidated decree of 25 January 2018 are quoted, brussels-lez-decree-2018 (SHA-256 2305d759…) and brussels-lez-decree-2018-consolidated-2026-11 (SHA-256 dd566fbd…); both say 'tekstbijwerking tot 09-07-2026' and the quoted passages are identical. Amendments after 9 July 2026 (for example the decree of 17 September 2026 renaming Brussel Fiscaliteit, reported in docs/legal-sources.md) are not worked into these copies and were not checked here.","The text keeps both '8 keer per kalenderjaar' and '24 keer per kalenderjaar vanaf 15 juli 2022' in one sentence; reading 24 as the cap from 15 July 2022 onward is the natural reading, not verified against an official explanation. An earlier proposition on the amending decree of 14 March 2024 (late purchase up to the fifth day) exists; this one restates the consolidated article.","Fees may have been changed after 9 July 2026; check the current Brussels LEZ site before showing amounts.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-265f9eb8-5c76-463d-8f18-062a17e04d8c

- inputSha256: `0c94be2231e423c93bb41b5225c11fd7c0e041f50dec0466a506d65b523796f1`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-1477b75a5bf145cb2606f0dc (context), brussels-air-climate-energy-code-2013/p-81a1b3e07d000963097c155b (cited), brussels-air-climate-energy-code-2013/p-d13143edbf86ea94470ccf25 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-265f9eb8-5c76-463d-8f18-062a17e04d8c","kind":"financial","title":"COBRACE art. 3.4.1/1: every breach of arts. 3.2.16 to 3.2.27 gives rise to an administrative fine of 350 euro after the transition period; the government may set tolerance periods (uninterrupted periods during which no fine is imposed for breaches committed with the same vehicle) and transition periods at the start of each LEZ phase (warnings instead of fines); refusing, inaccurate or late information and inaccurate registration data cost 25 euro; failing to register for LEZ access costs 150 euro outside transition periods","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-81a1b3e07d000963097c155b","quote":"Een administratieve boete wordt opgelegd voor elke inbreuk op de artikelen 3.2.16 tot en met 3.2.27 en de uitvoeringsbesluiten ervan."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-81a1b3e07d000963097c155b","quote":"Na afloop van de overgangsperiode, bedraagt de boete 350 euro."},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-81a1b3e07d000963097c155b","quote":"Tijdens deze ononderbroken periodes, wordt er geen administratieve boete opgelegd voor elke inbreuk begaan met hetzelfde voertuig."},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-81a1b3e07d000963097c155b","quote":"Er worden nog steeds controles uitgevoerd tijdens deze periodes, maar de bestuurders en/of eigenaars van de voertuigen in overtreding krijgen een verwittiging in plaats van een boete."},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-81a1b3e07d000963097c155b","quote":"Elke weigering tot het verstrekken van inlichtingen en elke onjuiste of onvolledige mededeling van inlichtingen leidt tot een administratieve boete van 25 euro."},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-81a1b3e07d000963097c155b","quote":"Het niet-naleven van de verplichting tot registratie voor de toegang tot de lage-emissiezone(s) leidt tot een administratieve boete van 150 euro buiten de overgangsperiodes.]1"},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-81a1b3e07d000963097c155b","quote":"Deze inlichtingen dienen verstrekt te worden binnen de maand na het verzoek om inlichtingen of onmiddellijk in het geval van een controle op de openbare weg."}],"actor":{"text":"The person owing the LEZ fine (driver or registration holder).","evidenceIds":["e1"]},"action":{"text":"Pays the administrative fine for LEZ breaches; provides requested information within the month.","evidenceIds":["e1","e2","e7"]},"exceptions":[{"text":"No fine within a tolerance period for breaches committed with the same vehicle; warnings instead of fines during transition periods.","evidenceIds":["e3","e4"]}],"timing":[{"text":"Information within one month of the request or immediately at a roadside check.","evidenceIds":["e7"]}],"quantities":[{"text":"350 euro per breach; 25 euro for information failures; 150 euro for failure to register.","evidenceIds":["e2","e5","e6"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 3.4.1/1. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Extraction anomaly: the archived copy replaces accented letters, ° and § by the replacement character U+FFFD (shown as �); the quotations keep it exactly. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","The length of the tolerance period and what starts it are set by government decree, not read here; the Code itself only says that during the period no fine is imposed for breaches committed with the same vehicle and that an appeal does not suspend it.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-48846062-50a7-4786-b4e2-0b5c0cdfe30e

- inputSha256: `55a811965aba8cb1a7984653ba4561f50925024bee8a48237c28c648ee4b4706`
- dependencyDigests: `{}`
- passages: brussels-lez-decree-2018/p-90ee082d2bb9e46366e49dfa (context), brussels-lez-decree-2018/p-ed6ab233811665d8f3de93d4 (cited), brussels-lez-decree-2018/p-2ca86ec131eef202410f4b89 (context), brussels-lez-decree-2018-consolidated-2026-11/p-8fcd60803821c02055d9771a (context), brussels-lez-decree-2018-consolidated-2026-11/p-d38834dddedde8f7220c418e (cited), brussels-lez-decree-2018-consolidated-2026-11/p-44d840455479b30ef6a4024d (context), brussels-lez-decree-2018/p-0f0f1b63555f874deb6f11dc (context), brussels-lez-decree-2018/p-d707dbd13a7f05c28be02561 (cited), brussels-lez-decree-2018/p-b3ea4e20b1294d8e0f15a547 (context), brussels-lez-decree-2018-consolidated-2026-11/p-2870a172cbab2cf97a27f60d (context), brussels-lez-decree-2018-consolidated-2026-11/p-99d42a57000233a4893b95ad (cited), brussels-lez-decree-2018-consolidated-2026-11/p-8aa4990fe358c97d792fb51a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-48846062-50a7-4786-b4e2-0b5c0cdfe30e","kind":"definition","title":"Brussels LEZ decree of 25 January 2018 art. 5 §§ 4-5 (consolidated to 9 July 2026): when a vehicle's Euro standard is unknown (for a Belgian vehicle, not in the vehicle registration database; for a foreign vehicle, not on the registration certificate) it is determined from the date of first registration according to annex 1; if the EC certificate of conformity or another document accepted by a public body shows another emission standard, category or fuel than the DIV or LEZ database, the keeper can have the LEZ database corrected by a derogation request to Brussel Fiscaliteit","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-lez-decree-2018","passageId":"p-ed6ab233811665d8f3de93d4","quote":"tekstbijwerking tot 09-07-2026"},{"id":"e2","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-d38834dddedde8f7220c418e","quote":"tekstbijwerking tot 09-07-2026"},{"id":"e3","sourceId":"brussels-lez-decree-2018","passageId":"p-d707dbd13a7f05c28be02561","quote":"4. Zonder afbreuk te doen aan de afwijking bedoeld in paragraaf 5 wordt de euronorm van een voertuig wanneer deze niet gekend is overeenkomstig het volgende lid, bepaald op basis van de datum van eerste inschrijving van het voertuig, in overeenstemming met bijlage 1.\nDe emissienorm van een nationaal voertuig is niet gekend wanneer dit gegeven niet in de databank van de openbare dienst belast met de inschrijving van de voertuigen is opgenomen. De emissienorm van een buitenlands voertuig is niet gekend wanneer dit gegeven niet op het inschrijvingsbewijs staat."},{"id":"e4","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-99d42a57000233a4893b95ad","quote":"4. Zonder afbreuk te doen aan de afwijking bedoeld in paragraaf 5 wordt de euronorm van een voertuig wanneer deze niet gekend is overeenkomstig het volgende lid, bepaald op basis van de datum van eerste inschrijving van het voertuig, in overeenstemming met bijlage 1.\nDe emissienorm van een nationaal voertuig is niet gekend wanneer dit gegeven niet in de databank van de openbare dienst belast met de inschrijving van de voertuigen is opgenomen. De emissienorm van een buitenlands voertuig is niet gekend wanneer dit gegeven niet op het inschrijvingsbewijs staat."},{"id":"e5","sourceId":"brussels-lez-decree-2018","passageId":"p-d707dbd13a7f05c28be02561","quote":"5. Indien op basis van het Europese gelijkvormigheidsattest of een ander document aanvaard door een overheidsinstantie, een andere emissienorm, een andere categorie of een ander brandstoftype van het voertuig dan vermeld in de DIV en/of LEZ-databank kan worden aangetoond, kan de houder van het voertuig de emissienorm, de categorie of het brandstoftype in de LEZ-databank laten aanpassen met behulp van deze documenten door een aanvraag tot afwijking in te dienen bij Brussel Fiscaliteit, zoals bepaald in artikel 8, leden 1 tot en met 9."},{"id":"e6","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-99d42a57000233a4893b95ad","quote":"5. Indien op basis van het Europese gelijkvormigheidsattest of een ander document aanvaard door een overheidsinstantie, een andere emissienorm, een andere categorie of een ander brandstoftype van het voertuig dan vermeld in de DIV en/of LEZ-databank kan worden aangetoond, kan de houder van het voertuig de emissienorm, de categorie of het brandstoftype in de LEZ-databank laten aanpassen met behulp van deze documenten door een aanvraag tot afwijking in te dienen bij Brussel Fiscaliteit, zoals bepaald in artikel 8, leden 1 tot en met 9."}],"actor":{"text":"The keeper of the vehicle, who may ask Brussel Fiscaliteit to correct the LEZ database (§ 5); § 4 is worded in the passive and does not say who determines an unknown Euro standard.","evidenceIds":["e3","e4","e5","e6"]},"action":{"text":"An unknown Euro standard is derived from the first registration date under annex 1; the keeper may have a wrong emission standard, category or fuel corrected in the LEZ database with supporting documents through a derogation request.","evidenceIds":["e3","e4","e5","e6"]},"conditions":[{"text":"Unknown means: for a national vehicle, not recorded in the database of the public service in charge of vehicle registration; for a foreign vehicle, not on the registration certificate.","evidenceIds":["e3","e4"]},{"text":"Correction requires that the EC certificate of conformity or another document accepted by a public body shows the other standard, category or fuel.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Text consolidated up to 9 July 2026 in both archived copies.","evidenceIds":["e1","e2"]}],"limitations":["Two archived Justel copies of the consolidated decree of 25 January 2018 are quoted, brussels-lez-decree-2018 (SHA-256 2305d759…) and brussels-lez-decree-2018-consolidated-2026-11 (SHA-256 dd566fbd…); both say 'tekstbijwerking tot 09-07-2026' and the quoted passages are identical. Amendments after 9 July 2026 (for example the decree of 17 September 2026 renaming Brussel Fiscaliteit, reported in docs/legal-sources.md) are not worked into these copies and were not checked here.","Annex 1 (Euro standard by date of first registration) is not in the extracted Justel text ('Beeld niet opgenomen om technische redenen'). It is archived as page images in the Gazette of 11 July 2022 (brussels-lez-gazette-2022-07-11) and in a secondary copy of those pages (brussels-lez-annex-1-gazette-2022); the text layer of both is garbled. The decree of 14 March 2024, art. 7 (brussels-lez-decree-2024-03-14, proposition lk-87dcd732-4c20-456a-a0dc-d63b93e96314) changed one cell of it (Euro Ve to Euro VIe). docs/legal-sources.md reports that the Dutch and French versions differ for the Euro II lorry row.","A company could keep the certificate of conformity with the vehicle record so the office can request a correction; Flie must not infer the Euro standard itself.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-5c88221f-c2d8-413e-9a3f-b36ed2ee36ee

- inputSha256: `12ff3735f1f756b217519d805154ca77e8f9e87a5bf3965ba80511c70e14281e`
- dependencyDigests: `{}`
- passages: brussels-lez-decree-2018/p-90ee082d2bb9e46366e49dfa (context), brussels-lez-decree-2018/p-ed6ab233811665d8f3de93d4 (cited), brussels-lez-decree-2018/p-2ca86ec131eef202410f4b89 (context), brussels-lez-decree-2018-consolidated-2026-11/p-8fcd60803821c02055d9771a (context), brussels-lez-decree-2018-consolidated-2026-11/p-d38834dddedde8f7220c418e (cited), brussels-lez-decree-2018-consolidated-2026-11/p-44d840455479b30ef6a4024d (context), brussels-lez-decree-2018/p-b8a284f41651daa72bb20bfd (context), brussels-lez-decree-2018/p-067a15848125a12cd32d51de (cited), brussels-lez-decree-2018/p-7c60c6d21806e38ddf94ec68 (context), brussels-lez-decree-2018-consolidated-2026-11/p-61ad6382c8ce2c216485d577 (context), brussels-lez-decree-2018-consolidated-2026-11/p-756546e065983f62f9a84f8a (cited), brussels-lez-decree-2018-consolidated-2026-11/p-376702a5e35ed2a1a0106489 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5c88221f-c2d8-413e-9a3f-b36ed2ee36ee","kind":"deadline","title":"Brussels LEZ decree of 25 January 2018 art. 8 (consolidated to 9 July 2026): a derogation request is filed beforehand with supporting documents; Brussel Fiscaliteit decides within 62 days counted from the seventh day after receipt, silence counts as refusal, a fine can be incurred until a final decision, a written appeal to the director-general is possible within 30 days, a derogation is valid five years while the conditions remain met, renewal must be requested at least three months before expiry, and the applicant must report at once when the conditions are no longer met","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-lez-decree-2018","passageId":"p-ed6ab233811665d8f3de93d4","quote":"tekstbijwerking tot 09-07-2026"},{"id":"e2","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-d38834dddedde8f7220c418e","quote":"tekstbijwerking tot 09-07-2026"},{"id":"e3","sourceId":"brussels-lez-decree-2018","passageId":"p-067a15848125a12cd32d51de","quote":"De bewijsstukken van de afwijkingsaanvraag worden bij het formulier gevoegd.\nBrussel Fiscaliteit spreekt zich uit over de afwijkingsaanvraag binnen een termijn van 62 dagen, te rekenen vanaf de zevende dag volgend op de ontvangst van het verzoek door de voormelde ambtenaar.\nHet uitblijven van een beslissing betekend binnen deze termijn wordt gelijkgesteld met een weigering van de afwijking."},{"id":"e4","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-756546e065983f62f9a84f8a","quote":"De bewijsstukken van de afwijkingsaanvraag worden bij het formulier gevoegd.\nBrussel Fiscaliteit spreekt zich uit over de afwijkingsaanvraag binnen een termijn van 62 dagen, te rekenen vanaf de zevende dag volgend op de ontvangst van het verzoek door de voormelde ambtenaar.\nHet uitblijven van een beslissing betekend binnen deze termijn wordt gelijkgesteld met een weigering van de afwijking."},{"id":"e5","sourceId":"brussels-lez-decree-2018","passageId":"p-067a15848125a12cd32d51de","quote":"Zolang geen definitieve beslissing werd genomen door Brussel Fiscaliteit omtrent de aanvraag tot afwijking, kan een boete zoals bedoeld in artikel 3.4.1/1 van het Wetboek worden opgelopen."},{"id":"e6","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-756546e065983f62f9a84f8a","quote":"Zolang geen definitieve beslissing werd genomen door Brussel Fiscaliteit omtrent de aanvraag tot afwijking, kan een boete zoals bedoeld in artikel 3.4.1/1 van het Wetboek worden opgelopen."},{"id":"e7","sourceId":"brussels-lez-decree-2018","passageId":"p-067a15848125a12cd32d51de","quote":"In geval van weigering, eventueel stilzwijgend, kan de aanvrager schriftelijk beroep instellen bij de Directeur-generaal van Brussel Fiscaliteit zoals bepaald in artikel 3.2.23 � 1, 2de alinea van het Wetboek. Dit beroep moet ingesteld worden binnen een termijn van 30 dagen te rekenen vanaf de zevende dag volgend op de beslissing van weigering tot afwijking bedoeld in artikel 3.2.16, � 2."},{"id":"e8","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-756546e065983f62f9a84f8a","quote":"In geval van weigering, eventueel stilzwijgend, kan de aanvrager schriftelijk beroep instellen bij de Directeur-generaal van Brussel Fiscaliteit zoals bepaald in artikel 3.2.23 � 1, 2de alinea van het Wetboek. Dit beroep moet ingesteld worden binnen een termijn van 30 dagen te rekenen vanaf de zevende dag volgend op de beslissing van weigering tot afwijking bedoeld in artikel 3.2.16, � 2."},{"id":"e9","sourceId":"brussels-lez-decree-2018","passageId":"p-067a15848125a12cd32d51de","quote":"De afwijking is geldig voor zover de aanvrager blijft voldoen aan de voorwaarden, en dit gedurende [2 vijf]2 jaar volgend op de datum van toekenning.\nDe aanvraag om de afwijking te verlengen, moet minstens drie maanden v��r het verstrijken van de afwijking ingediend worden volgens dezelfde procedure.\nDe aanvrager brengt Brussel Fiscaliteit onverwijld op de hoogte indien hij niet langer voldoet aan de voorwaarden van de afwijking."},{"id":"e10","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-756546e065983f62f9a84f8a","quote":"De afwijking is geldig voor zover de aanvrager blijft voldoen aan de voorwaarden, en dit gedurende [2 vijf]2 jaar volgend op de datum van toekenning.\nDe aanvraag om de afwijking te verlengen, moet minstens drie maanden v��r het verstrijken van de afwijking ingediend worden volgens dezelfde procedure.\nDe aanvrager brengt Brussel Fiscaliteit onverwijld op de hoogte indien hij niet langer voldoet aan de voorwaarden van de afwijking."}],"actor":{"text":"Applicant for an LEZ derogation (keeper of the vehicle).","evidenceIds":["e3","e4","e9","e10"]},"action":{"text":"Attaches the supporting documents, waits for Brussel Fiscaliteit's decision, applies for renewal in time and reports without delay when the derogation conditions are no longer met.","evidenceIds":["e3","e4","e9","e10"]},"conditions":[{"text":"Until Brussel Fiscaliteit takes a final decision on the request, a fine under art. 3.4.1/1 of the Code can be incurred.","evidenceIds":["e5","e6"]}],"timing":[{"text":"Decision within 62 days from the seventh day after receipt of the request; no decision notified within that period equals refusal.","evidenceIds":["e3","e4"]},{"text":"Written appeal to the director-general of Brussel Fiscaliteit within 30 days from the seventh day after the refusal decision.","evidenceIds":["e7","e8"]},{"text":"Derogation valid for five years from the grant while the conditions remain met; renewal request at least three months before expiry, by the same procedure.","evidenceIds":["e9","e10"]},{"text":"Text consolidated up to 9 July 2026 in both archived copies.","evidenceIds":["e1","e2"]}],"limitations":["Two archived Justel copies of the consolidated decree of 25 January 2018 are quoted, brussels-lez-decree-2018 (SHA-256 2305d759…) and brussels-lez-decree-2018-consolidated-2026-11 (SHA-256 dd566fbd…); both say 'tekstbijwerking tot 09-07-2026' and the quoted passages are identical. Amendments after 9 July 2026 (for example the decree of 17 September 2026 renaming Brussel Fiscaliteit, reported in docs/legal-sources.md) are not worked into these copies and were not checked here.","The word 'vijf' is an amendment of 17 December 2020 (marked [2 vijf]2 in the text). Art. 3.2.16 § 2, 3.2.23 and 3.4.1/1 of the Brussels Air, Climate and Energy Code (appeal rules, fine) were not read.","How 'the seventh day after receipt' and 'the seventh day after the decision' are counted (calendar days, notification by eBox under art. 14/2) was not verified.","A Flie reminder for renewal three months before expiry would rest on company-entered dates; the office remains responsible for applying.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-6daa3bbe-c924-4b9d-a4bc-a60324da2c54

- inputSha256: `c54290342eeffc68e6f8be4168d53d2df72de0ba7a680366da6c717a17c60b8e`
- dependencyDigests: `{}`
- passages: brussels-lez-decree-2018/p-90ee082d2bb9e46366e49dfa (context), brussels-lez-decree-2018/p-ed6ab233811665d8f3de93d4 (cited), brussels-lez-decree-2018/p-2ca86ec131eef202410f4b89 (context), brussels-lez-decree-2018-consolidated-2026-11/p-8fcd60803821c02055d9771a (context), brussels-lez-decree-2018-consolidated-2026-11/p-d38834dddedde8f7220c418e (cited), brussels-lez-decree-2018-consolidated-2026-11/p-44d840455479b30ef6a4024d (context), brussels-lez-decree-2018/p-b6f1e0847ae358388e3a60c6 (context), brussels-lez-decree-2018/p-0f0f1b63555f874deb6f11dc (cited), brussels-lez-decree-2018/p-d707dbd13a7f05c28be02561 (cited), brussels-lez-decree-2018-consolidated-2026-11/p-2990ba9189feb9dae10cdd1e (context), brussels-lez-decree-2018-consolidated-2026-11/p-2870a172cbab2cf97a27f60d (cited), brussels-lez-decree-2018-consolidated-2026-11/p-99d42a57000233a4893b95ad (cited), brussels-lez-decree-2018/p-b3ea4e20b1294d8e0f15a547 (context), brussels-lez-decree-2018-consolidated-2026-11/p-8aa4990fe358c97d792fb51a (context), brussels-lez-decree-2018/p-b8a284f41651daa72bb20bfd (context), brussels-lez-decree-2018/p-067a15848125a12cd32d51de (cited), brussels-lez-decree-2018/p-7c60c6d21806e38ddf94ec68 (context), brussels-lez-decree-2018-consolidated-2026-11/p-61ad6382c8ce2c216485d577 (context), brussels-lez-decree-2018-consolidated-2026-11/p-756546e065983f62f9a84f8a (cited), brussels-lez-decree-2018-consolidated-2026-11/p-376702a5e35ed2a1a0106489 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6daa3bbe-c924-4b9d-a4bc-a60324da2c54","kind":"exception","title":"Brussels LEZ decree of 25 January 2018 art. 5 §§ 2-3 and art. 8 (consolidated to 9 July 2026): considering the nature, type or use of the vehicle, Brussel Fiscaliteit may grant a derogation giving LEZ access to, among others, vehicles used in emergencies or rescue work at the request of the fire service, police, army, civil protection or road authorities, vehicles specially equipped for maintenance and inspection of public-utility infrastructure and installations, exceptional transport with a valid permit, and mobile cranes; for these categories the derogation must be requested beforehand with an electronic form","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-lez-decree-2018","passageId":"p-ed6ab233811665d8f3de93d4","quote":"tekstbijwerking tot 09-07-2026"},{"id":"e2","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-d38834dddedde8f7220c418e","quote":"tekstbijwerking tot 09-07-2026"},{"id":"e3","sourceId":"brussels-lez-decree-2018","passageId":"p-0f0f1b63555f874deb6f11dc","quote":"2. Gelet op de aard, het type of het gebruik van het betreffende motorvoertuig, evenals socio-economische criteria, kan de toegang tot de lage-emissiezone toegelaten worden na een afwijking voor de volgende motorvoertuigen:"},{"id":"e4","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-2870a172cbab2cf97a27f60d","quote":"2. Gelet op de aard, het type of het gebruik van het betreffende motorvoertuig, evenals socio-economische criteria, kan de toegang tot de lage-emissiezone toegelaten worden na een afwijking voor de volgende motorvoertuigen:"},{"id":"e5","sourceId":"brussels-lez-decree-2018","passageId":"p-0f0f1b63555f874deb6f11dc","quote":"8� de voertuigen die in noodsituaties of bij reddingswerken worden gebruikt op verzoek van de brandweer, de politie, het leger, de civiele bescherming of de wegenautoriteiten;\n9� de voertuigen die speciaal uitgerust zijn voor het onderhoud en de controle van infrastructuren en installaties van algemeen nut;"},{"id":"e6","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-2870a172cbab2cf97a27f60d","quote":"8� de voertuigen die in noodsituaties of bij reddingswerken worden gebruikt op verzoek van de brandweer, de politie, het leger, de civiele bescherming of de wegenautoriteiten;\n9� de voertuigen die speciaal uitgerust zijn voor het onderhoud en de controle van infrastructuren en installaties van algemeen nut;"},{"id":"e7","sourceId":"brussels-lez-decree-2018","passageId":"p-d707dbd13a7f05c28be02561","quote":"11� uitzonderlijk vervoer met een geldige vergunning voor uitzonderlijk vervoer afgeleverd door de bevoegde autoriteit;\n12� mobiele kranen, zoals bedoeld in artikel 1, � 1, 9 van het koninklijk besluit van 15 maart 1968;"},{"id":"e8","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-99d42a57000233a4893b95ad","quote":"11� uitzonderlijk vervoer met een geldige vergunning voor uitzonderlijk vervoer afgeleverd door de bevoegde autoriteit;\n12� mobiele kranen, zoals bedoeld in artikel 1, � 1, 9 van het koninklijk besluit van 15 maart 1968;"},{"id":"e9","sourceId":"brussels-lez-decree-2018","passageId":"p-d707dbd13a7f05c28be02561","quote":"3. De afwijkingen voorzien in paragraaf 2 worden toegekend door Brussel Fiscaliteit volgens de procedure voorzien in artikel 8."},{"id":"e10","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-99d42a57000233a4893b95ad","quote":"3. De afwijkingen voorzien in paragraaf 2 worden toegekend door Brussel Fiscaliteit volgens de procedure voorzien in artikel 8."},{"id":"e11","sourceId":"brussels-lez-decree-2018","passageId":"p-067a15848125a12cd32d51de","quote":"Art. 8.Elke aanvraag tot afwijking [3 met betrekking tot een voertuig opgenomen in artikel 5, � 2, 1� (indien het voertuig niet ingeschreven is in Belgi�), 2�[4 2� /1,]4 , 3�, 4� en 7� tot en met 14�]3 dient vooraf aan de hand van een elektronisch formulier te worden aangevraagd bij Brussel Fiscaliteit. In geval van een technisch probleem of bij iedere verhindering inzake de elektronische communicatie, zal de aanvraag in kwestie gebeuren op papier."},{"id":"e12","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-756546e065983f62f9a84f8a","quote":"Art. 8.Elke aanvraag tot afwijking [3 met betrekking tot een voertuig opgenomen in artikel 5, � 2, 1� (indien het voertuig niet ingeschreven is in Belgi�), 2�[4 2� /1,]4 , 3�, 4� en 7� tot en met 14�]3 dient vooraf aan de hand van een elektronisch formulier te worden aangevraagd bij Brussel Fiscaliteit. In geval van een technisch probleem of bij iedere verhindering inzake de elektronische communicatie, zal de aanvraag in kwestie gebeuren op papier."}],"actor":{"text":"Keepers of vehicles in the listed use categories, applying to Brussel Fiscaliteit.","evidenceIds":["e9","e10","e11","e12"]},"action":{"text":"May obtain LEZ access on a derogation granted by Brussel Fiscaliteit under the art. 8 procedure, without meeting the art. 5 § 1 Euro criteria.","evidenceIds":["e3","e4","e9","e10"]},"conditions":[{"text":"For a derogation under art. 5 § 2, 2°, 2°/1, 3°, 4° and 7° to 14° (so including 8°, 9°, 11° and 12°), and 1° for vehicles not registered in Belgium, the request is made beforehand with an electronic form to Brussel Fiscaliteit, on paper only in case of a technical problem or any other impediment to electronic communication.","evidenceIds":["e11","e12"]}],"exceptions":[{"text":"Listed in art. 5 § 2 among others: 8° vehicles used in emergencies or rescue work at the request of the fire service, police, army, civil protection or road authorities; 9° vehicles specially equipped for maintenance and inspection of infrastructures and installations of general interest; 11° exceptional transport with a valid exceptional-transport permit from the competent authority; 12° mobile cranes as defined in art. 1, § 1, 9 of the royal decree of 15 March 1968.","evidenceIds":["e5","e6","e7","e8"]}],"timing":[{"text":"Text consolidated up to 9 July 2026 in both archived copies.","evidenceIds":["e1","e2"]}],"limitations":["Two archived Justel copies of the consolidated decree of 25 January 2018 are quoted, brussels-lez-decree-2018 (SHA-256 2305d759…) and brussels-lez-decree-2018-consolidated-2026-11 (SHA-256 dd566fbd…); both say 'tekstbijwerking tot 09-07-2026' and the quoted passages are identical. Amendments after 9 July 2026 (for example the decree of 17 September 2026 renaming Brussel Fiscaliteit, reported in docs/legal-sources.md) are not worked into these copies and were not checked here.","The remaining derogation categories (campers, disability, carers, old-timers, markets, school transport, priority, military and agricultural vehicles, and the 18° transitional derogation) are not summarised here. The art. 8 procedure, deadlines and validity are in a separate proposition from the same batch.","'Specially equipped for the maintenance and inspection of infrastructures and installations of general interest' is not defined in the passage; whether a contractor's utility-works van qualifies is for Brussel Fiscaliteit to decide. Art. 1, § 1, 9 of the royal decree of 15 March 1968 was not read here; docs/legal-sources.md cites a mobile-crane definition in art. 1, § 2, 74 of that decree.","Flie could keep the derogation reference and expiry date of a fleet vehicle as company data and remind the office; it must not tell users a vehicle is admitted.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-766bc02f-0305-4a79-92e1-9460925d1c16

- inputSha256: `a4e7d85a49de78dcbed7aed820c132560ad0d16c61ee70152e439bb6aa3e11a9`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-711776a812fb9497d0747af8 (context), brussels-air-climate-energy-code-2013/p-6afc8fd670db5e6fa3bd5283 (cited), brussels-air-climate-energy-code-2013/p-1716ac5cc80dced0f6897aa3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-766bc02f-0305-4a79-92e1-9460925d1c16","kind":"obligation","title":"COBRACE art. 3.2.18: the LEZ fine is owed by the driver at the time of the facts, presumed until proof to the contrary to be the person in whose name the vehicle is registered; to rebut the presumption that person must also give the driver's identity; the registration holder remains jointly liable when the driver is insolvent, in a listed social situation or has not paid in time; where a legal person contests the presumption, its legal representatives must identify the driver or, failing that, the natural person responsible for the vehicle","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6afc8fd670db5e6fa3bd5283","quote":"De persoon die de boete waarin voorzien in artikel 3.4.1/1 verschuldigd is, is de bestuurder van het voertuig op het moment van de feiten."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6afc8fd670db5e6fa3bd5283","quote":"Er wordt vermoed, tot bewijs van het tegendeel, dat dit de persoon is op wiens naam het voertuig ingeschreven of geregistreerd is"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6afc8fd670db5e6fa3bd5283","quote":"Om het vermoeden om te keren, dient voornoemde persoon bovendien de identiteit van de bestuurder op het ogenblik van de feiten mee te delen."},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6afc8fd670db5e6fa3bd5283","quote":"de betaling van de boete is niet binnen de voorgeschreven termijn uitgevoerd."},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6afc8fd670db5e6fa3bd5283","quote":"Indien het vermoeden betwist wordt door een rechtspersoon, zijn de natuurlijke personen die de rechtspersoon in rechte vertegenwoordigen verplicht de identiteit van de bestuurder op het ogenblik van de betrokken feiten mee te delen of, indien ze deze niet kennen, de identiteit van de natuurlijke persoon verantwoordelijk voor het voertuig.]1"},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-6afc8fd670db5e6fa3bd5283","quote":"blijft hoofdelijk gehouden tot betaling van de boete wegens het gebruik van zijn voertuig in een lage-emissiezone in het geval dat hij niet de bestuurder was en aan één van onderstaande voorwaarden voldaan is :"}],"actor":{"text":"Driver of the vehicle; the registration holder, including a company owning the fleet, and its legal representatives.","evidenceIds":["e1","e2","e5"]},"action":{"text":"The driver owes the fine; to rebut the presumption, the holder identifies the driver; a legal person's representatives identify the driver or the person responsible for the vehicle.","evidenceIds":["e1","e2","e3","e5"]},"conditions":[{"text":"The holder remains jointly liable if the driver is insolvent, in a listed social situation, or did not pay in time.","evidenceIds":["e6","e4"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 3.2.18 §§ 1 and 3. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Justel amendment markers such as '[3 … ]3' are part of the quoted text.","Possible Flie function (E3): the existing vehicle assignment history could help the office identify who drove a company vehicle at a given time; disclosing a worker's identity to an authority is a personal-data decision for the company and must stay a manual office action.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-air-climate-energy-code-2013 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-79580889-f2a1-4f41-9581-ad14854a4f64

- inputSha256: `d5f09e861e55d455da2d03dbbd3aad8db2a32765d0129d313b9a989a6968df37`
- dependencyDigests: `{}`
- passages: brussels-lez-amendment-2026-09-17/p-07cadd71f198a9ebb05dc3a7 (context), brussels-lez-amendment-2026-09-17/p-c3c607b823e188b555f77704 (cited), brussels-lez-amendment-2026-09-17/p-f678d05191f5f7381ef98ead (context), brussels-lez-amendment-2026-09-17/p-aebe422b496f183e3712dfc0 (context), brussels-lez-amendment-2026-09-17/p-3c0ca8afe16d6b981922df71 (cited), brussels-lez-amendment-2026-09-17/p-2c4495a53d3f7230d872dda9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-79580889-f2a1-4f41-9581-ad14854a4f64","kind":"amendment","title":"Brussels LEZ decree of 25 January 2018, art. 1, 2°: the authority \"Gewestelijke Overheidsdienst Brussel Fiscaliteit\" becomes the Fiscal Services department of Atlas.brussels, from the integration date set by the minister or, without such a decision, from 1 January 2027 (whether the minister has set another date is not known)","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-lez-amendment-2026-09-17","passageId":"p-c3c607b823e188b555f77704","quote":"worden de woorden \"Gewestelijke Overheidsdienst Brussel Fiscaliteit\" vervangen door de woorden \"het departement Fiscale Diensten van Atlas.brussels\"."},{"id":"e2","sourceId":"brussels-lez-amendment-2026-09-17","passageId":"p-3c0ca8afe16d6b981922df71","quote":"Dit besluit treedt, met uitzondering van de artikelen 11, 14 en 20, in werking op de datum van integratie van de opdrachten"},{"id":"e3","sourceId":"brussels-lez-amendment-2026-09-17","passageId":"p-3c0ca8afe16d6b981922df71","quote":"die wordt bepaald door de minister die bevoegd is voor het openbaar Ambt of de minister die bevoegd is voor de Financiën"},{"id":"e4","sourceId":"brussels-lez-amendment-2026-09-17","passageId":"p-3c0ca8afe16d6b981922df71","quote":"of bij ontstentenis van dergelijke beslissing, op 1 januari 2027"}],"actor":{"text":"Fiscal Services department of Atlas.brussels, replacing the former regional public service designation in the LEZ decree.","evidenceIds":["e1"]},"action":{"text":"Amend the authority designation in article 1(2°) of the Brussels LEZ decree of 25 January 2018.","evidenceIds":["e1"]},"timing":[{"text":"Effective on the minister-determined integration date or, absent such a decision, 1 January 2027; article 29 is not among the listed exceptions.","evidenceIds":["e2","e3","e4"]}],"limitations":["This is an extraction limitation, not a change to the legal wording.","Research package rq-5078890bfafd9b292dd947d2e28a45b5; archived Brussels decree of 17 September 2026, NUMAC 2026007333, published 30 November 2026. Relevant operative articles 29–30 are contextual passages beyond the assigned signals; article 48 is an assigned passage.","The precise effective date for articles 29–30 depends on the integration decision under article 23 of the 9 July 2026 Atlas.brussels decree; verify authentic publication, that decision, and the consolidated LEZ text. The archive's general metadata lists 10 December 2026 and 1 January 2027, but neither establishes the article-specific date without this verification.","No executable rule. Empty collections do not imply absence. No change to LEZ vehicle emission thresholds is inferred.","This is a designation change, not evidence that a specific portal, API, payment account or registration channel changes.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from brussels-lez-amendment-2026-09-17 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"UNKNOWN","note":"Conditional start. Under art. 48 of the decree of 17 September 2026, art. 29 starts on the integration date set by the competent minister or, without such a decision, on 1 January 2027. No ministerial decision is archived, nor the Atlas.brussels decree of 9 July 2026 whose art. 23, §§ 2 and 3, governs that date. If the minister set no date, the start is 1 January 2027. The Justel header lists 10 December 2026 and 1 January 2027 without saying which articles they concern."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-910c345d-ab13-491f-a033-b7c545c75b20

- inputSha256: `2308b08952673bd33da3daf6ac96a69c8fa976c2230936a38ef48b0140b31bc9`
- dependencyDigests: `{}`
- passages: antwerp-lez-price-regulation-2026-2027/p-0cce1677d77bfe637d8cc2b1 (context), antwerp-lez-price-regulation-2026-2027/p-86854c5b78ba029076c088af (cited), antwerp-lez-price-regulation-2026-2027/p-8cc0195d918f2709bf13580e (context), antwerp-lez-price-regulation-2026-2027/p-afd5fcfe543068f7a61d82b1 (context), antwerp-lez-price-regulation-2026-2027/p-48b447cdbbf192925474d73d (cited), antwerp-lez-price-regulation-2026-2027/p-c22d4a76358daa1a6d0cbf04 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-910c345d-ab13-491f-a033-b7c545c75b20","kind":"financial","title":"Antwerp LEZ paid admission fee schedule","jurisdiction":"BE-VLG","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-86854c5b78ba029076c088af","quote":"Gewoon tarief 1 week 1 maand 4 maanden 1 jaar\n(in euro)\nTariefklasse A € 35 € 60 € 170 € 455\n(M1)\nTariefklasse B € 50 € 135 € 455 € 1.275\n(M2/N1)\nTariefklasse C € 60 € 175 € 630 € 1.815\n(M3/N2/N3)"},{"id":"e2","sourceId":"antwerp-lez-price-regulation-2026-2027","passageId":"p-48b447cdbbf192925474d73d","quote":"De tarieven in dit reglement zijn exclusief btw"}],"actor":{"text":"Eligible paid-admission applicant.","evidenceIds":["e1"]},"action":{"text":"Article 4 sets fees by class and admission duration; the stated amounts exclude VAT under Article 1.","evidenceIds":["e1","e2"]},"quantities":[{"text":"Class A, 1 week / 1 month / 4 months / 1 year: EUR 35 / 60 / 170 / 455.","evidenceIds":["e1","e2"]},{"text":"Class B, same periods: EUR 50 / 135 / 455 / 1275.","evidenceIds":["e1","e2"]},{"text":"Class C, same periods: EUR 60 / 175 / 630 / 1815.","evidenceIds":["e1","e2"]}],"limitations":["Research package rq-edf0ec0c88b752d0b8626eefd8c175e0. Municipal decision 2025_GR_01030 of 15 December 2025. Only Antwerp LEZ, 2026–2027. Official five-page PDF visually cross-checked against the archived extraction.","Do not infer that any non-compliant vehicle may purchase this admission; Article 4 restricts eligibility. Table columns checked visually against official PDF page 2.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b

- inputSha256: `ec7ac73f9fcdc5929ff57b5f26ec2cd2c5cfa460c09e070f305111a48fb34c57`
- dependencyDigests: `{}`
- passages: brussels-lez-decree-2018/p-90ee082d2bb9e46366e49dfa (context), brussels-lez-decree-2018/p-ed6ab233811665d8f3de93d4 (cited), brussels-lez-decree-2018/p-2ca86ec131eef202410f4b89 (context), brussels-lez-decree-2018-consolidated-2026-11/p-8fcd60803821c02055d9771a (context), brussels-lez-decree-2018-consolidated-2026-11/p-d38834dddedde8f7220c418e (cited), brussels-lez-decree-2018-consolidated-2026-11/p-44d840455479b30ef6a4024d (context), brussels-lez-decree-2018/p-5bb6753fe4da9e289f0929dc (cited), brussels-lez-decree-2018/p-be047b4948f84d28857e77de (cited), brussels-lez-decree-2018/p-d69054d5736271127fb7a237 (context), brussels-lez-decree-2018-consolidated-2026-11/p-6824bbe639d1df3c541d2474 (cited), brussels-lez-decree-2018-consolidated-2026-11/p-550b20685396844a876f436d (cited), brussels-lez-decree-2018-consolidated-2026-11/p-059115d72cf63d9696d7f169 (context), brussels-lez-decree-2018/p-1993de7e9c4ea9f6a5bc17af (context), brussels-lez-decree-2018-consolidated-2026-11/p-0201175b6ba69f80658a85c4 (context), brussels-air-climate-energy-code-2013/p-1477b75a5bf145cb2606f0dc (context), brussels-air-climate-energy-code-2013/p-81a1b3e07d000963097c155b (cited), brussels-air-climate-energy-code-2013/p-d13143edbf86ea94470ccf25 (context), brussels-lez-postponement-ordinance-2024-10-17/p-877546c31862994a74bdc3ec (context), brussels-lez-postponement-ordinance-2024-10-17/p-499b552dfe31a0d2e8662ddf (cited), brussels-lez-postponement-ordinance-2024-10-17/p-9d255a26f8fabfe444bfeeb7 (cited), brussels-lez-postponement-ordinance-2024-10-17/p-55525d5a8dae4508ffb033e6 (context), constitutional-court-2025-174/p-65a3e5b300cb4a38a3d961ec (context), constitutional-court-2025-174/p-dd1f8558cdecd411b99ba9a9 (cited), constitutional-court-2025-174/p-395aca3b886c5ccf844cb3b5 (context), constitutional-court-2025-174/p-2958b4db38b046a869fd0928 (context), constitutional-court-2025-174/p-e6ab5d3f1932a75eddede661 (cited), constitutional-court-2025-174/p-f8b0173257b0f9dd44e7abae (context)

```json
{"schemaVersion":"1.1.0","id":"lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b","kind":"exception","title":"Brussels LEZ decree of 25 January 2018 art. 20 (consolidated to 9 July 2026): no administrative fine is imposed during the transition periods; for vehicles excluded by the tightened criteria from 2025 or later years, the transition period ends per vehicle on the first day an infringement is established for that vehicle","jurisdiction":"BE-BRU","regulatoryIds":["REG-a369e077-a654-4e3f-b307-d2831aaaa87f"],"evidence":[{"id":"e1","sourceId":"brussels-lez-decree-2018","passageId":"p-ed6ab233811665d8f3de93d4","quote":"tekstbijwerking tot 09-07-2026"},{"id":"e2","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-d38834dddedde8f7220c418e","quote":"tekstbijwerking tot 09-07-2026"},{"id":"e3","sourceId":"brussels-lez-decree-2018","passageId":"p-be047b4948f84d28857e77de","quote":"[2 Voor de voertuigen die door de verstrenging van de toegangscriteria van de lage-emissiezone niet meer toegelaten zijn vanaf 2019, 2020 en 2022, is in uitvoering van artikel 3.4.1/1 � 3 van het Wetboek een overgangsperiode van 3 maanden voorzien."},{"id":"e4","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-550b20685396844a876f436d","quote":"[2 Voor de voertuigen die door de verstrenging van de toegangscriteria van de lage-emissiezone niet meer toegelaten zijn vanaf 2019, 2020 en 2022, is in uitvoering van artikel 3.4.1/1 � 3 van het Wetboek een overgangsperiode van 3 maanden voorzien."},{"id":"e5","sourceId":"brussels-lez-decree-2018","passageId":"p-be047b4948f84d28857e77de","quote":"Voor voertuigen die niet meer toegelaten zijn sinds de verstrenging van de toegangscriteria in 2025 of latere jaren, eindigt de overgangsperiode, zoals voorzien in artikel 3.4.1/1, � 3 van het Wetboek, per betrokken voertuig, de eerste dag dat een overtreding wordt vastgesteld voor het voertuig]2."},{"id":"e6","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-550b20685396844a876f436d","quote":"Voor voertuigen die niet meer toegelaten zijn sinds de verstrenging van de toegangscriteria in 2025 of latere jaren, eindigt de overgangsperiode, zoals voorzien in artikel 3.4.1/1, � 3 van het Wetboek, per betrokken voertuig, de eerste dag dat een overtreding wordt vastgesteld voor het voertuig]2."},{"id":"e7","sourceId":"brussels-lez-decree-2018","passageId":"p-be047b4948f84d28857e77de","quote":"Tijdens deze ononderbroken overgangsperiodes wordt er geen admistratieve boete opgelegd aan de desbetreffende voertuigen."},{"id":"e8","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-550b20685396844a876f436d","quote":"Tijdens deze ononderbroken overgangsperiodes wordt er geen admistratieve boete opgelegd aan de desbetreffende voertuigen."},{"id":"e9","sourceId":"brussels-lez-decree-2018","passageId":"p-5bb6753fe4da9e289f0929dc","quote":"Deze gedoogperiodes worden bepaald als de ononderbroken periode vanaf de overtreding waarvoor een boete [1 of een verwitting in het geval van een overgangsperiode in uitvoering van artikel 20 van dit besluit]1 werd opgelegd.\nDeze periode bedraagt drie maanden."},{"id":"e10","sourceId":"brussels-lez-decree-2018-consolidated-2026-11","passageId":"p-6824bbe639d1df3c541d2474","quote":"Deze gedoogperiodes worden bepaald als de ononderbroken periode vanaf de overtreding waarvoor een boete [1 of een verwitting in het geval van een overgangsperiode in uitvoering van artikel 20 van dit besluit]1 werd opgelegd.\nDeze periode bedraagt drie maanden."},{"id":"e11","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-81a1b3e07d000963097c155b","quote":"Er worden nog steeds controles uitgevoerd tijdens deze periodes, maar de bestuurders en/of eigenaars van de voertuigen in overtreding krijgen een verwittiging in plaats van een boete."},{"id":"e12","sourceId":"brussels-lez-postponement-ordinance-2024-10-17","passageId":"p-499b552dfe31a0d2e8662ddf","quote":"die beantwoorden aan de normen bedoeld in 5, � 1, 3�, derde kolom van het besluit van 25 januari 2018 betreffende het instellen van een lage-emissiezone of die beantwoorden aan hoger normen, zijn toegelaten tot de lage-emissiezone tot en met 31 december 2026."},{"id":"e13","sourceId":"brussels-lez-postponement-ordinance-2024-10-17","passageId":"p-9d255a26f8fabfe444bfeeb7","quote":"Art. 3. Deze ordonnantie treedt in werking op 1 januari 2025."},{"id":"e14","sourceId":"constitutional-court-2025-174","passageId":"p-dd1f8558cdecd411b99ba9a9","quote":"artikel 3.2.16, § 6, zoals ingevoegd bij die ordonnantie, dat er geen enkele wijziging werd\ndoorgevoerd voor de voertuigen die vanaf 2025 worden toegelaten en verboden in de lage-\nemissiezone."},{"id":"e15","sourceId":"constitutional-court-2025-174","passageId":"p-dd1f8558cdecd411b99ba9a9","quote":"zijn de toegangsbeperkingen voor de lage-emissiezone bedoeld in het met het besluit van\n30 juni 2022 ingevoerde tijdschema bijgevolg in werking getreden op 1 januari 2025."},{"id":"e16","sourceId":"constitutional-court-2025-174","passageId":"p-e6ab5d3f1932a75eddede661","quote":"vernietigt de ordonnantie van het Brusselse Hoofdstedelijke Gewest van 21 maart 2025"}],"actor":{"text":"Keepers of vehicles newly excluded by a stricter stage of the LEZ criteria.","evidenceIds":["e5","e6"]},"action":{"text":"Are not fined during the transition period.","evidenceIds":["e7","e8"]},"timing":[{"text":"Vehicles excluded from 2019, 2020 and 2022: three months' transition. Vehicles excluded from 2025 or later: the transition ends, per vehicle, on the first day an infringement is established for it.","evidenceIds":["e3","e4","e5","e6"]},{"text":"During a transition period checks continue and the driver or owner of a vehicle in breach gets a warning instead of a fine (Code art. 3.4.1/1, § 3). Art. 19 of the decree adds a tolerance period of three months, uninterrupted, counted from the infringement for which a fine, or a warning during an art. 20 transition period, was imposed.","evidenceIds":["e11","e9","e10"]},{"text":"Text consolidated up to 9 July 2026 in both archived copies.","evidenceIds":["e1","e2"]},{"text":"Disputed 2025 stage: the ordinance of 17 October 2024 (in force 1 January 2025) added art. 3.2.16, § 6 to the Brussels Air, Climate and Energy Code, admitting until 31 December 2026 the vehicles that meet the standards of the third column of the art. 5 § 1, 3° table (the 2025 column) or higher standards. The Constitutional Court (ruling 174/2025 of 11 December 2025, B.1.4 and B.1.5) reads that paragraph as changing nothing for the vehicles admitted and banned from 2025, holds that the timetable of the decree of 30 June 2022 entered into force on 1 January 2025, and annuls the ordinance of 21 March 2025.","evidenceIds":["e12","e13","e14","e15","e16"]}],"limitations":["Two archived Justel copies of the consolidated decree of 25 January 2018 are quoted, brussels-lez-decree-2018 (SHA-256 2305d759…) and brussels-lez-decree-2018-consolidated-2026-11 (SHA-256 dd566fbd…); both say 'tekstbijwerking tot 09-07-2026' and the quoted passages are identical. Amendments after 9 July 2026 (for example the decree of 17 September 2026 renaming Brussel Fiscaliteit, reported in docs/legal-sources.md) are not worked into these copies and were not checked here.","Art. 20, first paragraph (nine months' transition from 1 January 2018 for the vehicles excluded in 2018) is not part of this proposition.","The first detected entry of a vehicle excluded from 2025 or later therefore leads to a warning, not a fine, and starts the three-month tolerance period of art. 19 (quoted above; checked against art. 3.4.1/1, §§ 2 and 3 of the Code in the archived copy brussels-air-climate-energy-code-2013, updated to 28 March 2025). The earlier wording of this limitation, that entries after the first day can be fined, left out that tolerance period; a fine becomes possible only once it has run. How Brussel Fiscaliteit applies the two periods together in practice was not verified. The fine after the transition period is 350 euro under art. 3.4.1/1, § 1 of the same copy of the Code.","The texts on the disputed 2025 stage are archived and were read for the second opinion of 10 December 2026: the ordinance of 17 October 2024 (brussels-lez-postponement-ordinance-2024-10-17), the ordinance of 21 March 2025 (brussels-lez-ordinance-2025-03-21), which replaced art. 3.2.16, § 6 of the Code with retroactive effect to 1 January 2025 and re-admitted until 31 December 2026 M and N1 vehicles with a Euro 5 diesel or Euro 2 petrol or gas engine and all N2, N3 and L vehicles, and Constitutional Court rulings 115/2025 (suspension) and 174/2025 (annulment, no effects maintained in the operative part); see propositions lk-a215f39e-5ae2-4d9c-81ba-2dc5a49f8f40 and lk-33a546b7-bec6-41cf-934f-40b783a71a78. The archived copy of the Code (brussels-air-climate-energy-code-2013) is updated only to 28 March 2025 and still prints the annulled § 6. Whether an ordinance or decree adopted after 11 December 2025 changed the timetable, or what follows from the 31 December 2026 date in the 2024 ordinance, cannot be told from the archive; check this before the table is shown as the current criteria.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-lez-decree-2018 p-90ee082d2bb9e46366e49dfa (context by lk-00302ab6-fac6-4326-bea6-f519b56d7678, lk-227ee8a2-5b0f-4664-a9f5-df17107ffe8a, lk-48846062-50a7-4786-b4e2-0b5c0cdfe30e, lk-5c88221f-c2d8-413e-9a3f-b36ed2ee36ee, lk-6daa3bbe-c924-4b9d-a4bc-a60324da2c54, lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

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
Dossiernummer : 2018012503
Naar boven
Naar boven
```

### brussels-lez-decree-2018 p-ed6ab233811665d8f3de93d4 (cited by lk-00302ab6-fac6-4326-bea6-f519b56d7678, lk-227ee8a2-5b0f-4664-a9f5-df17107ffe8a, lk-48846062-50a7-4786-b4e2-0b5c0cdfe30e, lk-5c88221f-c2d8-413e-9a3f-b36ed2ee36ee, lk-6daa3bbe-c924-4b9d-a4bc-a60324da2c54, lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Titel
2018030279
25 JANUARI 2018. - Besluit van de Brusselse Hoofdstedelijke Regering betreffende het instellen van een lage-emissiezone(NOTA : Raadpleging van vroegere versies vanaf 02-02-2018 en tekstbijwerking tot 09-07-2026)
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 2 februari 2018
Nummer: 2018030279
bladzijde: 8008
Dossiernummer: 2018-01-25/03
Inwerkingtreding : 2 februari 2018
9 gearchiveerde versies
10 uitvoeringbesluiten
```

### brussels-lez-decree-2018 p-2ca86ec131eef202410f4b89 (context by lk-00302ab6-fac6-4326-bea6-f519b56d7678, lk-227ee8a2-5b0f-4664-a9f5-df17107ffe8a, lk-48846062-50a7-4786-b4e2-0b5c0cdfe30e, lk-5c88221f-c2d8-413e-9a3f-b36ed2ee36ee, lk-6daa3bbe-c924-4b9d-a4bc-a60324da2c54, lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Inhoudstafel
HOOFDSTUK 1. - Definities
```

### brussels-lez-decree-2018-consolidated-2026-11 p-8fcd60803821c02055d9771a (context by lk-00302ab6-fac6-4326-bea6-f519b56d7678, lk-227ee8a2-5b0f-4664-a9f5-df17107ffe8a, lk-48846062-50a7-4786-b4e2-0b5c0cdfe30e, lk-5c88221f-c2d8-413e-9a3f-b36ed2ee36ee, lk-6daa3bbe-c924-4b9d-a4bc-a60324da2c54, lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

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
Dossiernummer : 2018012503
Naar boven
Naar boven
```

### brussels-lez-decree-2018-consolidated-2026-11 p-d38834dddedde8f7220c418e (cited by lk-00302ab6-fac6-4326-bea6-f519b56d7678, lk-227ee8a2-5b0f-4664-a9f5-df17107ffe8a, lk-48846062-50a7-4786-b4e2-0b5c0cdfe30e, lk-5c88221f-c2d8-413e-9a3f-b36ed2ee36ee, lk-6daa3bbe-c924-4b9d-a4bc-a60324da2c54, lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Titel
2018030279
25 JANUARI 2018. - Besluit van de Brusselse Hoofdstedelijke Regering betreffende het instellen van een lage-emissiezone(NOTA : Raadpleging van vroegere versies vanaf 02-02-2018 en tekstbijwerking tot 09-07-2026)
Bron: Brussels Hoofdstedelijk Gewest
Publicatie: 2 februari 2018
Nummer: 2018030279
bladzijde: 8008
Dossiernummer: 2018-01-25/03
Inwerkingtreding : 2 februari 2018
9 gearchiveerde versies
10 uitvoeringbesluiten
```

### brussels-lez-decree-2018-consolidated-2026-11 p-44d840455479b30ef6a4024d (context by lk-00302ab6-fac6-4326-bea6-f519b56d7678, lk-227ee8a2-5b0f-4664-a9f5-df17107ffe8a, lk-48846062-50a7-4786-b4e2-0b5c0cdfe30e, lk-5c88221f-c2d8-413e-9a3f-b36ed2ee36ee, lk-6daa3bbe-c924-4b9d-a4bc-a60324da2c54, lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Inhoudstafel
HOOFDSTUK 1. - Definities
```

### brussels-lez-decree-2018 p-0f0f1b63555f874deb6f11dc (cited by lk-00302ab6-fac6-4326-bea6-f519b56d7678, lk-48846062-50a7-4786-b4e2-0b5c0cdfe30e, lk-6daa3bbe-c924-4b9d-a4bc-a60324da2c54)

```text
L3, L4, L5, L6, L7 Diesel Verbod Interdiction Verbod Interdiction Verbod Interdiction Verbod Interdiction Verbod Interdiction
Benzine, LPG, CNG
Essence, LPG, CNG Minimum Euro 3** Minimum Euro 4 Minimum Euro 5 Verbod Interdiction Verbod Interdiction
*alleen voor N2 waarvan de referentiemassa meer dan 2.610 kg bedraagt en voor N3/
uniquement pour N2 dont la masse r�f. > 2 610 kg et les N3
** alleen voor L3, L4, L5/
uniquement pour L3, L4, L5
(1)<BESL 2024-03-14/05, art. 2, 009; Inwerkingtreding : 05-04-2024>
� 2. Gelet op de aard, het type of het gebruik van het betreffende motorvoertuig, evenals socio-economische criteria, kan de toegang tot de lage-emissiezone toegelaten worden na een afwijking voor de volgende motorvoertuigen:
1� de voertuigen voor speciale doeleinden in de betekenis van het koninklijk besluit van 15 maart 1968 die voldoen aan de definitie van kampeerwagen;
2� [3 de voertuigen, waarbij de nummerplaathouder geregistreerd is als huisvesting verlenende ouder in de bevolkingsregisters of het vreemdelingenregister als vermeld in artikel 1, eerste lid, 31� en 32�, van het koninklijk besluit van 16 juli 1992 tot vaststelling van de informatie die opgenomen wordt in de bevolkingsregisters en in het vreemdelingenregister of als ouder vermeld staat op de geboorteakte en waarbij het kind houder is van de speciale kaart bedoeld in artikel 27.4.3. van de Wegcode of van een gelijkgesteld document zoals bedoeld in artikel 27.4.1van de Wegcode. Indien het kind reeds meerderjarig is, is het noodzakelijk dat hij of zij gedomicilieerd is op het adres van de andere ouder. De afwijking kan per ouder slechts voor ��n enkel voertuig worden gevraagd;]3
[3 2/1� de voertuigen waarvan de nummerplaathouder of een persoon die op het adres van de nummerplaathouder gedomicilieerd is, erkend is als mantelzorger met sociale rechten. De afwijking kan per mantelzorger slechts voor ��n enkel voertuig worden gevraagd;]3
3� de voertuigen waarvan de titularis van de nummerplaat of een persoon die op het adres van de nummerplaathouder gedomicilieerd is, [3 ...]3 houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode. De afwijking kan per speciale kaart slechts voor ��n enkel voertuig worden gevraagd;
4� de voertuigen die uitgerust zijn met een ge�ntegreerd systeem dat in of aan het voertuig gemonteerd is en dat bestemd is om te worden gebruikt om de rolstoel samen met de gebruiker in het voertuig te plaatsen en die niet zijn vermeld in punt 2�. Deze afwijking wordt niet toegekend aan de voertuigen van categorie M2 en M3, klasse A, koetswerkcode CV, klasse I, koetswerkcode CE, CF, CG en CH en klasse II, koetswerkcode CM, CN, CO en CP, zoals bedoeld in artikel 1, � 1, van het koninklijk besluit van 15 maart 1968 ;
5� de voertuigen die niet in Belgi� ingeschreven zijn die sedert meer dan dertig jaar in gebruik zijn genomen;
6� de voertuigen ingeschreven in Belgi� onder ��n van de kentekenplaten bedoeld [2 artikel 4, � 2]2 van het ministerieel besluit van 23 juli 2001 betreffende de inschrijving van voertuigen, indien ze meer dan dertig jaar in gebruik zijn genomen;
7� de voertuigen die sedert meer dan dertig jaar in gebruik zijn genomen en die gebruikt worden voor toeristische vrijetijdsdoeleinden of andere commerci�le doeleinden waarvoor het "oldtimer voertuig" deel uitmaakt van het "businessconcept";
8� de voertuigen die in noodsituaties of bij reddingswerken worden gebruikt op verzoek van de brandweer, de politie, het leger, de civiele bescherming of de wegenautoriteiten;
9� de voertuigen die speciaal uitgerust zijn voor het onderhoud en de controle van infrastructuren en installaties van algemeen nut;
10� de voertuigen die speciaal aangepast zijn voor markten, kermissen, optochten en ambulante handel, evenals voor de productie van audiovisuele films;
```

### brussels-lez-decree-2018 p-d707dbd13a7f05c28be02561 (cited by lk-00302ab6-fac6-4326-bea6-f519b56d7678, lk-227ee8a2-5b0f-4664-a9f5-df17107ffe8a, lk-48846062-50a7-4786-b4e2-0b5c0cdfe30e, lk-6daa3bbe-c924-4b9d-a4bc-a60324da2c54)

```text
11� uitzonderlijk vervoer met een geldige vergunning voor uitzonderlijk vervoer afgeleverd door de bevoegde autoriteit;
12� mobiele kranen, zoals bedoeld in artikel 1, � 1, 9 van het koninklijk besluit van 15 maart 1968;
13� de voertuigen van klasse M2 en M3 van klasse I, II en A met een plug-in hybride motorisatie die uitgerust zijn met geofencingtechnologie.
14� de voertuigen van categorie M1 met 8 zitplaatsen, die van de bestuurder niet meegerekend, van categorie M2, van categorie M3 en van categorie N1-I, N1-II en N1-III die exclusief worden ingezet voor het schoolvervoer en voor het collectief vervoer van personen met een handicap, in voorvallend geval, samen met hun materiaal of goederen,en die voor het eerst ingeschreven zijn voor 31 december 2025, en dit tot het voertuig in kwestie de levensduur van 11 jaar bereikt vanaf de eerste inschrijving;
15� de prioritaire voertuigen, bedoeld in artikel 37 van de Wegcode;
16� de voertuigen van de krijgsmacht;
17� de landbouwvoertuigen;
18� tot en met 31 december 2024, de motorvoertuigen die niet beantwoorden aan de categorie�n M1, M2, M3 klasse I, klasse II, klasse III, klasse A, klasse B, en N1-I, N1-II en N1-III, en de motorvoertuigen van categorie N1 met carrosseriecode BC zoals opgenomen in artikel 1.2. van het Koninklijk Besluit van 15 maart 1968.
� 3. De afwijkingen voorzien in paragraaf 2 worden toegekend door Brussel Fiscaliteit volgens de procedure voorzien in artikel 8.
� 4. Zonder afbreuk te doen aan de afwijking bedoeld in paragraaf 5 wordt de euronorm van een voertuig wanneer deze niet gekend is overeenkomstig het volgende lid, bepaald op basis van de datum van eerste inschrijving van het voertuig, in overeenstemming met bijlage 1.
De emissienorm van een nationaal voertuig is niet gekend wanneer dit gegeven niet in de databank van de openbare dienst belast met de inschrijving van de voertuigen is opgenomen. De emissienorm van een buitenlands voertuig is niet gekend wanneer dit gegeven niet op het inschrijvingsbewijs staat.
� 5. Indien op basis van het Europese gelijkvormigheidsattest of een ander document aanvaard door een overheidsinstantie, een andere emissienorm, een andere categorie of een ander brandstoftype van het voertuig dan vermeld in de DIV en/of LEZ-databank kan worden aangetoond, kan de houder van het voertuig de emissienorm, de categorie of het brandstoftype in de LEZ-databank laten aanpassen met behulp van deze documenten door een aanvraag tot afwijking in te dienen bij Brussel Fiscaliteit, zoals bepaald in artikel 8, leden 1 tot en met 9.
� 6. Indien, in geval een verkeersgeleiding of wegomleiding door politie of wegbeheerder wordt opgelegd, het doorgaand verkeer van buiten de lage-emissiezone verplicht wordt omgeleid via de lage-emissiezone en dat deze situatie ervoor zorgt dat een voertuig, dat niet beantwoordt aan de toelatingscriteria, de lage-emissiezone binnen rijdt, zal er voor dit voertuig geen administratieve boete worden opgelegd ]1.
----------
(1)<BESL 2022-06-30/02, art. 3, 008; Inwerkingtreding : 11-07-2022>
(2)<BESL 2024-03-14/05, art. 3, 009; Inwerkingtreding : 05-04-2024>
(3)<BESL 2024-03-14/05, art. 3,a,b,c, 009; Inwerkingtreding : 01-01-2025>
```

### brussels-lez-decree-2018 p-b3ea4e20b1294d8e0f15a547 (cited by lk-00302ab6-fac6-4326-bea6-f519b56d7678, lk-227ee8a2-5b0f-4664-a9f5-df17107ffe8a, lk-48846062-50a7-4786-b4e2-0b5c0cdfe30e, lk-6daa3bbe-c924-4b9d-a4bc-a60324da2c54)

```text
Art. 6.� 1 Alle motorvoertuigen komen in aanmerking voor een LEZ-dagpas.
� 2 De LEZ-dagpas kan maximaal 8 keer per kalenderjaar aangekocht en gebruikt worden door de betrokken nummerplaat [2 en maximaal 24 keer per kalenderjaar vanaf 15 juli 2022]2. Een kalenderjaar loopt steeds van 1 januari en eindigt op 31 december.
Bij de aanvraag van een LEZ-dagpas moeten minstens de onderstaande gegevens worden vermeld:
1� de nummerplaat van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
2� het type van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
3� de euronorm van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
4� het merk van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
5� land van inschrijving van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
6� datum van eerste inschrijving van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
7� de brandstof van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
8� identiteit van de aanvrager.
� 3 De LEZ-dagpas is geldig na betaling van het retributietarief bedoeld in � 4 van dit artikel en geeft aan het motorvoertuig waarvoor de LEZ-dagpas werd aangeschaft het recht op toegang tot de lage-emissiezone op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en met 6.00 uur van de kalenderdag nadien.
[3 Elke LEZ-dagpas dient te worden aangeschaft voordat het betrokken voertuig in de lage-emissiezone rijdt. Indien de bestuurder in de onmogelijkheid was om vooraf een LEZ-dagpas te kopen, kan deze nog aangeschaft worden, uiterlijk op de vijfde dag die volgt op de dag waarop het betrokken voertuig in de lage-emissiezone reed. Indien het voertuig tegengehouden wordt door de mobiele controle, gebeurt deze regularisatie ter plaatse]3.
De LEZ-dagpas wordt geacht betaald te zijn nadat de gebruikte betalingsinstantie bevestigt dat het retributietarief zoals bepaald in � 4 van dit artikel zal uitgevoerd worden.
� 4 [2 Het retributietarief wordt vastgesteld op 20 EUR voor motorvoertuigen die vallen onder de categorie L1, L2, L3, L4, L5, L6 en L7, op 50 EUR voor de voertuigen die vallen onder categorie N2 en N3 en op 35 EUR voor alle andere betrokken voertuigen]2. De LEZ-dagpas kan uitsluitend online worden aangekocht. De betaling van het retributietarief moet via elektronische betaalwijze.
� 5 De aankoop van een LEZ-dagpas is onvoorwaardelijk en niet-restitueerbaar. In geen enkel geval kan er na de aankoop van een LEZ-dagpas terugbetaling worden gevraagd. De datum van de geldigheid van de LEZ-dagpas kan niet meer worden gewijzigd.
(NOTA : Inwerkingtreding van artikel 6 vastgesteld op 01-10-2018 door MB 2018-09-13/06, art. 1)
----------
(1)<BESL 2019-12-12/22, art. 2, 003; Inwerkingtreding : 01-01-2020>
(2)<BESL 2022-06-30/02, art. 4, 008; Inwerkingtreding : 11-07-2022>
```

### brussels-lez-decree-2018-consolidated-2026-11 p-2870a172cbab2cf97a27f60d (cited by lk-00302ab6-fac6-4326-bea6-f519b56d7678, lk-48846062-50a7-4786-b4e2-0b5c0cdfe30e, lk-6daa3bbe-c924-4b9d-a4bc-a60324da2c54)

```text
L3, L4, L5, L6, L7 Diesel Verbod Interdiction Verbod Interdiction Verbod Interdiction Verbod Interdiction Verbod Interdiction
Benzine, LPG, CNG
Essence, LPG, CNG Minimum Euro 3** Minimum Euro 4 Minimum Euro 5 Verbod Interdiction Verbod Interdiction
*alleen voor N2 waarvan de referentiemassa meer dan 2.610 kg bedraagt en voor N3/
uniquement pour N2 dont la masse réf. > 2 610 kg et les N3
** alleen voor L3, L4, L5/
uniquement pour L3, L4, L5
(1)<BESL 2024-03-14/05, art. 2, 009; Inwerkingtreding : 05-04-2024>
§ 2. Gelet op de aard, het type of het gebruik van het betreffende motorvoertuig, evenals socio-economische criteria, kan de toegang tot de lage-emissiezone toegelaten worden na een afwijking voor de volgende motorvoertuigen:
1° de voertuigen voor speciale doeleinden in de betekenis van het koninklijk besluit van 15 maart 1968 die voldoen aan de definitie van kampeerwagen;
2° [3 de voertuigen, waarbij de nummerplaathouder geregistreerd is als huisvesting verlenende ouder in de bevolkingsregisters of het vreemdelingenregister als vermeld in artikel 1, eerste lid, 31° en 32°, van het koninklijk besluit van 16 juli 1992 tot vaststelling van de informatie die opgenomen wordt in de bevolkingsregisters en in het vreemdelingenregister of als ouder vermeld staat op de geboorteakte en waarbij het kind houder is van de speciale kaart bedoeld in artikel 27.4.3. van de Wegcode of van een gelijkgesteld document zoals bedoeld in artikel 27.4.1van de Wegcode. Indien het kind reeds meerderjarig is, is het noodzakelijk dat hij of zij gedomicilieerd is op het adres van de andere ouder. De afwijking kan per ouder slechts voor één enkel voertuig worden gevraagd;]3
[3 2/1° de voertuigen waarvan de nummerplaathouder of een persoon die op het adres van de nummerplaathouder gedomicilieerd is, erkend is als mantelzorger met sociale rechten. De afwijking kan per mantelzorger slechts voor één enkel voertuig worden gevraagd;]3
3° de voertuigen waarvan de titularis van de nummerplaat of een persoon die op het adres van de nummerplaathouder gedomicilieerd is, [3 ...]3 houder is van de speciale kaart, vermeld in artikel 27.4.3 van de Wegcode. De afwijking kan per speciale kaart slechts voor één enkel voertuig worden gevraagd;
4° de voertuigen die uitgerust zijn met een geïntegreerd systeem dat in of aan het voertuig gemonteerd is en dat bestemd is om te worden gebruikt om de rolstoel samen met de gebruiker in het voertuig te plaatsen en die niet zijn vermeld in punt 2°. Deze afwijking wordt niet toegekend aan de voertuigen van categorie M2 en M3, klasse A, koetswerkcode CV, klasse I, koetswerkcode CE, CF, CG en CH en klasse II, koetswerkcode CM, CN, CO en CP, zoals bedoeld in artikel 1, § 1, van het koninklijk besluit van 15 maart 1968 ;
5° de voertuigen die niet in België ingeschreven zijn die sedert meer dan dertig jaar in gebruik zijn genomen;
6° de voertuigen ingeschreven in België onder één van de kentekenplaten bedoeld [2 artikel 4, § 2]2 van het ministerieel besluit van 23 juli 2001 betreffende de inschrijving van voertuigen, indien ze meer dan dertig jaar in gebruik zijn genomen;
7° de voertuigen die sedert meer dan dertig jaar in gebruik zijn genomen en die gebruikt worden voor toeristische vrijetijdsdoeleinden of andere commerciële doeleinden waarvoor het "oldtimer voertuig" deel uitmaakt van het "businessconcept";
8° de voertuigen die in noodsituaties of bij reddingswerken worden gebruikt op verzoek van de brandweer, de politie, het leger, de civiele bescherming of de wegenautoriteiten;
9° de voertuigen die speciaal uitgerust zijn voor het onderhoud en de controle van infrastructuren en installaties van algemeen nut;
10° de voertuigen die speciaal aangepast zijn voor markten, kermissen, optochten en ambulante handel, evenals voor de productie van audiovisuele films;
```

### brussels-lez-decree-2018-consolidated-2026-11 p-99d42a57000233a4893b95ad (cited by lk-00302ab6-fac6-4326-bea6-f519b56d7678, lk-227ee8a2-5b0f-4664-a9f5-df17107ffe8a, lk-48846062-50a7-4786-b4e2-0b5c0cdfe30e, lk-6daa3bbe-c924-4b9d-a4bc-a60324da2c54)

```text
11° uitzonderlijk vervoer met een geldige vergunning voor uitzonderlijk vervoer afgeleverd door de bevoegde autoriteit;
12° mobiele kranen, zoals bedoeld in artikel 1, § 1, 9 van het koninklijk besluit van 15 maart 1968;
13° de voertuigen van klasse M2 en M3 van klasse I, II en A met een plug-in hybride motorisatie die uitgerust zijn met geofencingtechnologie.
14° de voertuigen van categorie M1 met 8 zitplaatsen, die van de bestuurder niet meegerekend, van categorie M2, van categorie M3 en van categorie N1-I, N1-II en N1-III die exclusief worden ingezet voor het schoolvervoer en voor het collectief vervoer van personen met een handicap, in voorvallend geval, samen met hun materiaal of goederen,en die voor het eerst ingeschreven zijn voor 31 december 2025, en dit tot het voertuig in kwestie de levensduur van 11 jaar bereikt vanaf de eerste inschrijving;
15° de prioritaire voertuigen, bedoeld in artikel 37 van de Wegcode;
16° de voertuigen van de krijgsmacht;
17° de landbouwvoertuigen;
18° tot en met 31 december 2024, de motorvoertuigen die niet beantwoorden aan de categorieën M1, M2, M3 klasse I, klasse II, klasse III, klasse A, klasse B, en N1-I, N1-II en N1-III, en de motorvoertuigen van categorie N1 met carrosseriecode BC zoals opgenomen in artikel 1.2. van het Koninklijk Besluit van 15 maart 1968.
§ 3. De afwijkingen voorzien in paragraaf 2 worden toegekend door Brussel Fiscaliteit volgens de procedure voorzien in artikel 8.
§ 4. Zonder afbreuk te doen aan de afwijking bedoeld in paragraaf 5 wordt de euronorm van een voertuig wanneer deze niet gekend is overeenkomstig het volgende lid, bepaald op basis van de datum van eerste inschrijving van het voertuig, in overeenstemming met bijlage 1.
De emissienorm van een nationaal voertuig is niet gekend wanneer dit gegeven niet in de databank van de openbare dienst belast met de inschrijving van de voertuigen is opgenomen. De emissienorm van een buitenlands voertuig is niet gekend wanneer dit gegeven niet op het inschrijvingsbewijs staat.
§ 5. Indien op basis van het Europese gelijkvormigheidsattest of een ander document aanvaard door een overheidsinstantie, een andere emissienorm, een andere categorie of een ander brandstoftype van het voertuig dan vermeld in de DIV en/of LEZ-databank kan worden aangetoond, kan de houder van het voertuig de emissienorm, de categorie of het brandstoftype in de LEZ-databank laten aanpassen met behulp van deze documenten door een aanvraag tot afwijking in te dienen bij Brussel Fiscaliteit, zoals bepaald in artikel 8, leden 1 tot en met 9.
§ 6. Indien, in geval een verkeersgeleiding of wegomleiding door politie of wegbeheerder wordt opgelegd, het doorgaand verkeer van buiten de lage-emissiezone verplicht wordt omgeleid via de lage-emissiezone en dat deze situatie ervoor zorgt dat een voertuig, dat niet beantwoordt aan de toelatingscriteria, de lage-emissiezone binnen rijdt, zal er voor dit voertuig geen administratieve boete worden opgelegd ]1.
----------
(1)<BESL 2022-06-30/02, art. 3, 008; Inwerkingtreding : 11-07-2022>
(2)<BESL 2024-03-14/05, art. 3, 009; Inwerkingtreding : 05-04-2024>
(3)<BESL 2024-03-14/05, art. 3,a,b,c, 009; Inwerkingtreding : 01-01-2025>
```

### brussels-lez-decree-2018-consolidated-2026-11 p-8aa4990fe358c97d792fb51a (cited by lk-00302ab6-fac6-4326-bea6-f519b56d7678, lk-227ee8a2-5b0f-4664-a9f5-df17107ffe8a, lk-48846062-50a7-4786-b4e2-0b5c0cdfe30e, lk-6daa3bbe-c924-4b9d-a4bc-a60324da2c54)

```text
Art. 6.§ 1 Alle motorvoertuigen komen in aanmerking voor een LEZ-dagpas.
§ 2 De LEZ-dagpas kan maximaal 8 keer per kalenderjaar aangekocht en gebruikt worden door de betrokken nummerplaat [2 en maximaal 24 keer per kalenderjaar vanaf 15 juli 2022]2. Een kalenderjaar loopt steeds van 1 januari en eindigt op 31 december.
Bij de aanvraag van een LEZ-dagpas moeten minstens de onderstaande gegevens worden vermeld:
1° de nummerplaat van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
2° het type van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
3° de euronorm van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
4° het merk van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
5° land van inschrijving van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
6° datum van eerste inschrijving van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
7° de brandstof van het voertuig waarvoor de LEZ-dagpas wordt aangeschaft;
8° identiteit van de aanvrager.
§ 3 De LEZ-dagpas is geldig na betaling van het retributietarief bedoeld in § 4 van dit artikel en geeft aan het motorvoertuig waarvoor de LEZ-dagpas werd aangeschaft het recht op toegang tot de lage-emissiezone op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en met 6.00 uur van de kalenderdag nadien.
[3 Elke LEZ-dagpas dient te worden aangeschaft voordat het betrokken voertuig in de lage-emissiezone rijdt. Indien de bestuurder in de onmogelijkheid was om vooraf een LEZ-dagpas te kopen, kan deze nog aangeschaft worden, uiterlijk op de vijfde dag die volgt op de dag waarop het betrokken voertuig in de lage-emissiezone reed. Indien het voertuig tegengehouden wordt door de mobiele controle, gebeurt deze regularisatie ter plaatse]3.
De LEZ-dagpas wordt geacht betaald te zijn nadat de gebruikte betalingsinstantie bevestigt dat het retributietarief zoals bepaald in § 4 van dit artikel zal uitgevoerd worden.
§ 4 [2 Het retributietarief wordt vastgesteld op 20 EUR voor motorvoertuigen die vallen onder de categorie L1, L2, L3, L4, L5, L6 en L7, op 50 EUR voor de voertuigen die vallen onder categorie N2 en N3 en op 35 EUR voor alle andere betrokken voertuigen]2. De LEZ-dagpas kan uitsluitend online worden aangekocht. De betaling van het retributietarief moet via elektronische betaalwijze.
§ 5 De aankoop van een LEZ-dagpas is onvoorwaardelijk en niet-restitueerbaar. In geen enkel geval kan er na de aankoop van een LEZ-dagpas terugbetaling worden gevraagd. De datum van de geldigheid van de LEZ-dagpas kan niet meer worden gewijzigd.
(NOTA : Inwerkingtreding van artikel 6 vastgesteld op 01-10-2018 door MB 2018-09-13/06, art. 1)
----------
(1)<BESL 2019-12-12/22, art. 2, 003; Inwerkingtreding : 01-01-2020>
(2)<BESL 2022-06-30/02, art. 4, 008; Inwerkingtreding : 11-07-2022>
```

### brussels-lez-decree-2018 p-62126454be8c4b8c5f1790ce (context by lk-227ee8a2-5b0f-4664-a9f5-df17107ffe8a)

```text
Tekst
HOOFDSTUK 1. - Definities
```

### brussels-lez-decree-2018 p-8870b3c75181e81c4c0ab962 (cited by lk-227ee8a2-5b0f-4664-a9f5-df17107ffe8a)

```text
Artikel 1.[1 Voor de toepassing van dit besluit wordt verstaan onder:
1� Wetboek: de ordonnantie van 2 mei 2013 houdende het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing;
2� Brussel Fiscaliteit: Gewestelijke Overheidsdienst Brussel Fiscaliteit;
3� CIBG: Het Centrum voor Informatica voor het Brusselse Gewest;
4� Motorvoertuigen van categorie M1: motorvoertuigen uit categorie M1, bedoeld in artikel 1, � 1, 1., van het Koninklijk besluit van 15 maart 1968;
5� Motorvoertuigen van categorie M2 en M3 van Klasse I, Klasse II, Klasse III, Klasse A, Klasse B: de motorvoertuigen uit deze categorie�n zoals bedoeld in artikel 1, � 1, 1., van het Koninklijk besluit van 15 maart 1968;
6� Motorvoertuigen van categorie N1-I: motorvoertuigen uit categorie N1, bedoeld in artikel 1, � 1, 2., van het koninklijk besluit van 15 maart 1968 en waarvan de referentiemassa minder is dan of gelijk is aan 1.305 kg, overeenstemmend met gewichtsklassen N1-I;
7� Motorvoertuigen van categorie N1-II: motorvoertuigen uit categorie N1, bedoeld in artikel 1, � 1, 2., van het koninklijk besluit van 15 maart 1968 en waarvan de referentiemassa meer bedraagt dan 1.305 kg, en niet meer dan of gelijk is aan 1.760 kg, overeenstemmend met gewichtsklassen N1-II;
8� Motorvoertuigen van categorie N1-III: motorvoertuigen uit categorie N1, bedoeld in artikel 1, � 1, 2�, van het koninklijk besluit van 15 maart 1968 en waarvan de referentiemassa meer bedraagt dan 1.760 kg, overeenstemmend met gewichtsklassen N1-III;
9� Referentiemassa: de referentiemassa, opgenomen in artikel 3, 3, van Verordening (EG) nr. 715/2007 van het Europees Parlement en de Raad van 20 juni 2007 betreffende de typegoedkeuring van motorvoertuigen met betrekking tot emissies van lichte personen- en bedrijfsvoertuigen (Euro 5 en Euro 6) en de toegang tot reparatie- en onderhoudsinformatie; het betreft de massa van het voertuig in rijklare toestand, verminderd met een massa van 75 kg voor de bestuurder en vermeerderd met een massa van 100 kg;
10� Motorvoertuigen van categorie N2 en N3: motorvoertuigen uit categorie N2 en N3, bedoeld in artikel 1, � 1, 2, van het koninklijk besluit van 15 maart 1968;
11� Motorvoertuigen van categorie L1, L2, L3, L4, L5, L6, L7: motorvoertuigen uit categorie L1, L2, L3, L4, L5, L6, L7, bedoeld in het koninklijk besluit van 10 oktober 1974 houdende algemeen reglement op de technische eisen waaraan de bromfietsen, de motorfietsen en hun aanhangwagens moeten voldoen.;
12� Euronorm I, II, III, IV, V, EEV, VI, VId ou VIe: de norm die van toepassing is op de voertuigen uit de categorie�n M3 die voldoen aan de emissienormen, bedoeld in de Europese richtlijnen 88/77/EEG en 2005/55/EG en in de verordening (EG) nr. 595/2009;
13� Euronorm 1, 2, 3, 4, 5, 6, 6d-TEMP of 6d: de norm die van toepassing is op de personenwagens en lichte bedrijfsvoertuigen die voldoen aan de corresponderende emissienormen, bedoeld in richtlijn 70/220/EEG en in de verordeningen (EG) nrs. 715/2007 en 136/2014;
14� Aardgas: vloeibaar of samengeperst aardgas;
15� Koninklijk besluit van 15 maart 1968: het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen;
16� Ring: openbare weg ingedeeld in de categorie van de autosnelwegen en "Ring om Brussel" genoemd in het koninklijk besluit van 15 mei 1981 waarbij de autosnelweg "Ring om Brussel" aan het stelsel van de wet van 12 juli 1956 tot vaststelling van het statuut der autosnelwegen wordt onderworpen;
17� Verhoogde tegemoetkoming: de verhoogde tegemoetkoming, bedoeld bij artikel 37, � 19, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, geco�rdineerd op 14 juli 1994;
18� LEZ-dagpas: een betalende toelating die een specifiek motorvoertuig de toegang verschaft tot de lage-emissiezone en die enkel geldig is op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en met 6.00 uur van de kalenderdag nadien;
19� ANPR camera: camera die automatisch nummerplaten herkent;
```

### brussels-lez-decree-2018 p-ed521c5d25d10ea0e412ae64 (context by lk-227ee8a2-5b0f-4664-a9f5-df17107ffe8a)

```text
20� Elektrisch voertuig: voertuig dat uitsluitend aangedreven wordt door een elektromotor;
21� Voertuig dat werkt op waterstof: voertuig dat waterstof gebruikt als enige energiebron;
22� Brussel Mobiliteit: Administratie van de Gewestelijk Overheidsdienst Brussel belast met uitrustingen, infrastructuur en vervoer;
23� Brussel Preventie en Veiligheid: Brussel Preventie en Veiligheid zoals opgericht door de Ordonnantie van 28 mei 2015 tot oprichting van een instelling van openbaar nut waarin het beheer van het preventie- en veiligheidsbeleid in het Brussels Hoofdstedelijk Gewest is samengebracht;
24� Voertuig met plug-in hybride motorisatie: voertuig dat een dubbele motor combineert, een verbrandingsmotor enerzijds en een elektromotor anderzijds, waarvan de tractiebatterij ontworpen is om te worden opgeladen door aansluiting op een externe energiebron;
25� Geofencingtechnologie: geolokaliseringstechnologie waarmee gegarandeerd kan worden dat het plug-in hybride voertuig uitsluitend de elektromotor gebruikt binnen de Lage-emissiezone.
26� : Landbouwvoertuigen: voertuigen van categorie T en C zoals opgenomen in artikel 1, � 1, 5. en 6. van het Koninklijk Besluit van 15 maart 1968]1.
[2 27� mantelzorger met sociale rechten: de mantelzorger die erkend is voor de toekenning van sociale rechten in de zin van artikel 4/1 van de wet van 12 mei 2014 betreffende de erkenning van de mantelzorger;
28� mobiele controle: de controle op de openbare weg zoals bedoeld in artikel 3.2.19 van het Wetboek.]2
----------
(1)<BESL 2022-06-30/02, art. 1, 008; Inwerkingtreding : 11-07-2022>
(2)<BESL 2024-03-14/05, art. 1, 009; Inwerkingtreding : 05-04-2024>
```

### brussels-lez-decree-2018-consolidated-2026-11 p-fff56aae6c4aafceb5a2d174 (context by lk-227ee8a2-5b0f-4664-a9f5-df17107ffe8a)

```text
Tekst
HOOFDSTUK 1. - Definities
```

### brussels-lez-decree-2018-consolidated-2026-11 p-f2fc9059583bcdf96a96d108 (cited by lk-227ee8a2-5b0f-4664-a9f5-df17107ffe8a)

```text
Artikel 1.[1 Voor de toepassing van dit besluit wordt verstaan onder:
1° Wetboek: de ordonnantie van 2 mei 2013 houdende het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing;
2° Brussel Fiscaliteit: Gewestelijke Overheidsdienst Brussel Fiscaliteit;
3° CIBG: Het Centrum voor Informatica voor het Brusselse Gewest;
4° Motorvoertuigen van categorie M1: motorvoertuigen uit categorie M1, bedoeld in artikel 1, § 1, 1., van het Koninklijk besluit van 15 maart 1968;
5° Motorvoertuigen van categorie M2 en M3 van Klasse I, Klasse II, Klasse III, Klasse A, Klasse B: de motorvoertuigen uit deze categorieën zoals bedoeld in artikel 1, § 1, 1., van het Koninklijk besluit van 15 maart 1968;
6° Motorvoertuigen van categorie N1-I: motorvoertuigen uit categorie N1, bedoeld in artikel 1, § 1, 2., van het koninklijk besluit van 15 maart 1968 en waarvan de referentiemassa minder is dan of gelijk is aan 1.305 kg, overeenstemmend met gewichtsklassen N1-I;
7° Motorvoertuigen van categorie N1-II: motorvoertuigen uit categorie N1, bedoeld in artikel 1, § 1, 2., van het koninklijk besluit van 15 maart 1968 en waarvan de referentiemassa meer bedraagt dan 1.305 kg, en niet meer dan of gelijk is aan 1.760 kg, overeenstemmend met gewichtsklassen N1-II;
8° Motorvoertuigen van categorie N1-III: motorvoertuigen uit categorie N1, bedoeld in artikel 1, § 1, 2°, van het koninklijk besluit van 15 maart 1968 en waarvan de referentiemassa meer bedraagt dan 1.760 kg, overeenstemmend met gewichtsklassen N1-III;
9° Referentiemassa: de referentiemassa, opgenomen in artikel 3, 3, van Verordening (EG) nr. 715/2007 van het Europees Parlement en de Raad van 20 juni 2007 betreffende de typegoedkeuring van motorvoertuigen met betrekking tot emissies van lichte personen- en bedrijfsvoertuigen (Euro 5 en Euro 6) en de toegang tot reparatie- en onderhoudsinformatie; het betreft de massa van het voertuig in rijklare toestand, verminderd met een massa van 75 kg voor de bestuurder en vermeerderd met een massa van 100 kg;
10° Motorvoertuigen van categorie N2 en N3: motorvoertuigen uit categorie N2 en N3, bedoeld in artikel 1, § 1, 2, van het koninklijk besluit van 15 maart 1968;
11° Motorvoertuigen van categorie L1, L2, L3, L4, L5, L6, L7: motorvoertuigen uit categorie L1, L2, L3, L4, L5, L6, L7, bedoeld in het koninklijk besluit van 10 oktober 1974 houdende algemeen reglement op de technische eisen waaraan de bromfietsen, de motorfietsen en hun aanhangwagens moeten voldoen.;
12° Euronorm I, II, III, IV, V, EEV, VI, VId ou VIe: de norm die van toepassing is op de voertuigen uit de categorieën M3 die voldoen aan de emissienormen, bedoeld in de Europese richtlijnen 88/77/EEG en 2005/55/EG en in de verordening (EG) nr. 595/2009;
13° Euronorm 1, 2, 3, 4, 5, 6, 6d-TEMP of 6d: de norm die van toepassing is op de personenwagens en lichte bedrijfsvoertuigen die voldoen aan de corresponderende emissienormen, bedoeld in richtlijn 70/220/EEG en in de verordeningen (EG) nrs. 715/2007 en 136/2014;
14° Aardgas: vloeibaar of samengeperst aardgas;
15° Koninklijk besluit van 15 maart 1968: het koninklijk besluit van 15 maart 1968 houdende algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen;
16° Ring: openbare weg ingedeeld in de categorie van de autosnelwegen en "Ring om Brussel" genoemd in het koninklijk besluit van 15 mei 1981 waarbij de autosnelweg "Ring om Brussel" aan het stelsel van de wet van 12 juli 1956 tot vaststelling van het statuut der autosnelwegen wordt onderworpen;
17° Verhoogde tegemoetkoming: de verhoogde tegemoetkoming, bedoeld bij artikel 37, § 19, van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994;
18° LEZ-dagpas: een betalende toelating die een specifiek motorvoertuig de toegang verschaft tot de lage-emissiezone en die enkel geldig is op de kalenderdag waarvoor de LEZ-dagpas werd aangekocht tot en met 6.00 uur van de kalenderdag nadien;
19° ANPR camera: camera die automatisch nummerplaten herkent;
```

### brussels-lez-decree-2018-consolidated-2026-11 p-a4a349373cc0624f3992e882 (context by lk-227ee8a2-5b0f-4664-a9f5-df17107ffe8a)

```text
20° Elektrisch voertuig: voertuig dat uitsluitend aangedreven wordt door een elektromotor;
21° Voertuig dat werkt op waterstof: voertuig dat waterstof gebruikt als enige energiebron;
22° Brussel Mobiliteit: Administratie van de Gewestelijk Overheidsdienst Brussel belast met uitrustingen, infrastructuur en vervoer;
23° Brussel Preventie en Veiligheid: Brussel Preventie en Veiligheid zoals opgericht door de Ordonnantie van 28 mei 2015 tot oprichting van een instelling van openbaar nut waarin het beheer van het preventie- en veiligheidsbeleid in het Brussels Hoofdstedelijk Gewest is samengebracht;
24° Voertuig met plug-in hybride motorisatie: voertuig dat een dubbele motor combineert, een verbrandingsmotor enerzijds en een elektromotor anderzijds, waarvan de tractiebatterij ontworpen is om te worden opgeladen door aansluiting op een externe energiebron;
25° Geofencingtechnologie: geolokaliseringstechnologie waarmee gegarandeerd kan worden dat het plug-in hybride voertuig uitsluitend de elektromotor gebruikt binnen de Lage-emissiezone.
26° : Landbouwvoertuigen: voertuigen van categorie T en C zoals opgenomen in artikel 1, § 1, 5. en 6. van het Koninklijk Besluit van 15 maart 1968]1.
[2 27° mantelzorger met sociale rechten: de mantelzorger die erkend is voor de toekenning van sociale rechten in de zin van artikel 4/1 van de wet van 12 mei 2014 betreffende de erkenning van de mantelzorger;
28° mobiele controle: de controle op de openbare weg zoals bedoeld in artikel 3.2.19 van het Wetboek.]2
----------
(1)<BESL 2022-06-30/02, art. 1, 008; Inwerkingtreding : 11-07-2022>
(2)<BESL 2024-03-14/05, art. 1, 009; Inwerkingtreding : 05-04-2024>
```

### brussels-lez-decree-2018 p-b9617764152e06ee84ac3c25 (context by lk-227ee8a2-5b0f-4664-a9f5-df17107ffe8a)

```text
(3)<BESL 2024-03-14/05, art. 4, 009; Inwerkingtreding : 26-03-2024>
HOOFDSTUK 3. - Afwijkingen en registraties
Afdeling 1. - Aanduiding van de personeelsleden
```

### brussels-lez-decree-2018-consolidated-2026-11 p-4a2d2913cc3af35b2a46166a (context by lk-227ee8a2-5b0f-4664-a9f5-df17107ffe8a)

```text
(3)<BESL 2024-03-14/05, art. 4, 009; Inwerkingtreding : 26-03-2024>
HOOFDSTUK 3. - Afwijkingen en registraties
Afdeling 1. - Aanduiding van de personeelsleden
```

### brussels-air-climate-energy-code-2013 p-1477b75a5bf145cb2606f0dc (context by lk-265f9eb8-5c76-463d-8f18-062a17e04d8c, lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 3.4.1.Voor elke ton kooldioxide-equivalent die een installatie uitstoot en waarvoor de exploitant geen emissierechten heeft ingeleverd, bedraagt de boete, ten laste van de exploitant, 100 euro.
[2 Voor elke ton uitgestoten kooldioxide waarvoor de gereglementeerde entiteit geen emissierechten heeft ingeleverd, uiterlijk op 30 september van elk jaar, overeenkomstig artikel 3.3.16/10, bedraagt de boete, ten laste van de gereglementeerde entiteit, 100 euro.]2
[2 Deze bedragen worden]2 op 1 januari van elk jaar aangepast aan het [1 Europese]1 indexcijfer der consumptieprijzen [1 ...]1 van de maand december die eraan voorafgaat.
De betaling van de boete op de overtollige emissies ontheft de exploitant [2 of de gereglementeerde entiteit]2 niet van de verplichting, bij de inlevering van de emissierechten die overeenstemmen met het volgende kalenderjaar, een hoeveelheid emissierechten in te leveren die gelijk is aan deze overtollige emissies.
----------
(1)<ORD 2015-12-18/51, art. 15, 004; Inwerkingtreding : 23-01-2016>
(2)<ORD 2025-02-13/04, art. 36, 020; Inwerkingtreding : 18-02-2025>
```

### brussels-air-climate-energy-code-2013 p-81a1b3e07d000963097c155b (cited by lk-265f9eb8-5c76-463d-8f18-062a17e04d8c, lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 3.4.1/1. [1 § 1. Een administratieve boete wordt opgelegd voor elke inbreuk op de artikelen 3.2.16 tot en met 3.2.27 en de uitvoeringsbesluiten ervan.
Na afloop van de overgangsperiode, bedraagt de boete 350 euro.
§ 2. Gedoogperiode
In afwijking van § 1, mag de Regering gedoogperiodes inlassen. Tijdens deze ononderbroken periodes, wordt er geen administratieve boete opgelegd voor elke inbreuk begaan met hetzelfde voertuig.
Het instellen van een beroep schorst deze gedoogperiode niet.
§ 3. Overgangsperiode
De Regering kan, in afwijking van § 1, voorzien in overgangsperiodes voor de toepassing. Tijdens deze ononderbroken periodes aan het begin van elke nieuwe fase van de lage-emissiezone, wordt voor geen enkele begane overtreding een administratieve boete opgelegd.
Er worden nog steeds controles uitgevoerd tijdens deze periodes, maar de bestuurders en/of eigenaars van de voertuigen in overtreding krijgen een verwittiging in plaats van een boete.
§ 4. De personen die betaling verschuldigd zijn, zijn gehouden om, mondeling of schriftelijk, op verzoek van de op basis van de wetgeving betreffende de lage-emissiezones in het Brussels Hoofdstedelijk Gewest betrokken ambtenaren, alle inlichtingen te verstrekken die aan hen gevraagd worden, om de precieze inning te controleren van de bedragen vermeld in § 1, te hunner laste of ten laste van derden. Elke weigering tot het verstrekken van inlichtingen en elke onjuiste of onvolledige mededeling van inlichtingen leidt tot een administratieve boete van 25 euro.
Deze inlichtingen dienen verstrekt te worden binnen de maand na het verzoek om inlichtingen of onmiddellijk in het geval van een controle op de openbare weg. Het niet-naleven van deze verplichting leidt tot een administratieve boete van 25 euro.
Elke onjuiste of onvolledig informatie verstrekt tijdens een registratie met betrekking tot de lage-emissiezone(s) geeft desgevallend aanleiding tot een administratieve boete van 25 euro.
§ 5. In afwijking van artikel 3.4.2, zijn de modaliteiten voor de boete- en de beroepsprocedures deze die bepaald worden in de artikelen 3.2.16 tot en met 3.2.27 en in dit artikel.
§ 6. Het niet-naleven van de verplichting tot registratie voor de toegang tot de lage-emissiezone(s) leidt tot een administratieve boete van 150 euro buiten de overgangsperiodes.]1
----------
(1)<Ingevoegd bij ORD 2017-12-07/03, art. 15, 006; Inwerkingtreding : 01-01-2018>
```

### brussels-air-climate-energy-code-2013 p-d13143edbf86ea94470ccf25 (context by lk-265f9eb8-5c76-463d-8f18-062a17e04d8c, lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 3.4.2.Onder voorbehoud van het tweede lid, zijn de procedureregels voor het opleggen van boetes en het instellen van beroep die welke zijn vastgelegd door [1 [3 de artikelen 45, leden 1, 2, 4 en 6, 47, 49, 50, 51, 52, 53 et 54]3 van het Wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven, en milieuaansprakelijkheid]1.
In afwijking van artikel [1 45, vijfde lid, van het Wetboek voor de inspectie, de preventie, de bestraffing van misdrijven en voor de milieuaansprakelijkheid]1, worden de ontvangsten gestort in het Klimaatfonds bedoeld in artikel 4.1.4 van onderhavig Wetboek en de beslissing om een administratieve boete op te leggen wordt niet aan de Procureur des Konings meegedeeld.
----------
(1)<ORD 2014-05-08/54, art. 152, 002; Inwerkingtreding : 01-01-2015; zie ook ORD 2014-05-08/54, art. 159>
(2)<ORD 2018-07-23/10, art. 33, 007; Inwerkingtreding : 01-11-2018>
(3)<ORD 2022-12-15/26, art. 7, 016; Inwerkingtreding : 01-06-2023>
HOOFDSTUK 2. - Strafrechtelijke sancties
```

### brussels-lez-decree-2018 p-b8a284f41651daa72bb20bfd (context by lk-5c88221f-c2d8-413e-9a3f-b36ed2ee36ee, lk-6daa3bbe-c924-4b9d-a4bc-a60324da2c54)

```text
Art. 7. De in artikel 3.2.16 � 2, 3e lid van het Wetboek bedoelde contractuele of statutaire ambtenaar zijn de ambtenaren die deel uitmaken van de directie inkohiering van Brussel Fiscaliteit.
Deze personen moeten de in artikel 3.2.19 van het Wetboek bedoelde eed hebben afgelegd in de handen van de Directeur-generaal van Gewestelijke Overheidsdienst Brussel Fiscaliteit.
Afdeling 2. - Afwijkingen
```

### brussels-lez-decree-2018 p-067a15848125a12cd32d51de (cited by lk-5c88221f-c2d8-413e-9a3f-b36ed2ee36ee, lk-6daa3bbe-c924-4b9d-a4bc-a60324da2c54)

```text
Art. 8.Elke aanvraag tot afwijking [3 met betrekking tot een voertuig opgenomen in artikel 5, � 2, 1� (indien het voertuig niet ingeschreven is in Belgi�), 2�[4 2� /1,]4 , 3�, 4� en 7� tot en met 14�]3 dient vooraf aan de hand van een elektronisch formulier te worden aangevraagd bij Brussel Fiscaliteit. In geval van een technisch probleem of bij iedere verhindering inzake de elektronische communicatie, zal de aanvraag in kwestie gebeuren op papier.
De bewijsstukken van de afwijkingsaanvraag worden bij het formulier gevoegd.
Brussel Fiscaliteit spreekt zich uit over de afwijkingsaanvraag binnen een termijn van 62 dagen, te rekenen vanaf de zevende dag volgend op de ontvangst van het verzoek door de voormelde ambtenaar.
Het uitblijven van een beslissing betekend binnen deze termijn wordt gelijkgesteld met een weigering van de afwijking.
Zolang geen definitieve beslissing werd genomen door Brussel Fiscaliteit omtrent de aanvraag tot afwijking, kan een boete zoals bedoeld in artikel 3.4.1/1 van het Wetboek worden opgelopen.
In geval van weigering, eventueel stilzwijgend, kan de aanvrager schriftelijk beroep instellen bij de Directeur-generaal van Brussel Fiscaliteit zoals bepaald in artikel 3.2.23 � 1, 2de alinea van het Wetboek. Dit beroep moet ingesteld worden binnen een termijn van 30 dagen te rekenen vanaf de zevende dag volgend op de beslissing van weigering tot afwijking bedoeld in artikel 3.2.16, � 2.
De afwijking is geldig voor zover de aanvrager blijft voldoen aan de voorwaarden, en dit gedurende [2 vijf]2 jaar volgend op de datum van toekenning.
De aanvraag om de afwijking te verlengen, moet minstens drie maanden v��r het verstrijken van de afwijking ingediend worden volgens dezelfde procedure.
De aanvrager brengt Brussel Fiscaliteit onverwijld op de hoogte indien hij niet langer voldoet aan de voorwaarden van de afwijking.
[3 Brussel Fiscaliteit kent afwijkingen toe met betrekking tot de voertuigen opgenomen in artikel 5, � 2, 1� (indien de voertuigen ingeschreven zijn in Belgi�), 5�, 6�, en 15� tot en met 18� op basis van de informatie opgenomen in artikel 17, 1� en 5�. Brussel Fiscaliteit publiceert de afwijkingen op zijn website.]3
In geval van fraude met betrekking tot de afwijking legt een ambtenaar aangesteld krachtens artikel 3.2.19, � 1 van het Wetboek een boete op volgens de bepalingen van artikel 3.2.21 van het Wetboek.
----------
(1)<BESL 2020-05-20/07, art. 2, 004; Inwerkingtreding : 28-05-2020>
(2)<BESL 2020-12-17/21, art. 3, 005; Inwerkingtreding : 08-01-2021>
(3)<BESL 2022-06-30/02, art. 5, 008; Inwerkingtreding : 11-07-2022>
(4)<BESL 2024-03-14/05, art. 5, 009; Inwerkingtreding : 05-04-2024>
Afdeling 3. - Registratie
```

### brussels-lez-decree-2018 p-7c60c6d21806e38ddf94ec68 (context by lk-5c88221f-c2d8-413e-9a3f-b36ed2ee36ee, lk-6daa3bbe-c924-4b9d-a4bc-a60324da2c54)

```text
Art. 9.In uitvoering van artikel 3.2.16 van het Wetboek is de registratie bij Brussel Fiscaliteit verplicht voor voertuigen met een buitenlandse nummerplaat [5 ...]5.
Deze registratie gebeurt op basis van de volgende documenten:
1� Het inschrijvingsbewijs;
2� [1 ...]1
3� Elk ander document dat informatie bevat om de juistheid van de meegedeelde gegevens te controleren.
[1 [4 Elke registratie dient, voordat het betrokken voertuig in de lage-emissiezone rijdt, aan de hand van een elektronisch formulier te worden aangevraagd bij Brussel Fiscaliteit. Indien de bestuurder in de onmogelijkheid was om zich vooraf te registreren, kan de registratie, nog worden aangevraagd uiterlijk de vijfde dag die volgt op de dag waarop het betrokken voertuig in de lage-emissiezone reed. In geval van een technisch probleem of bij iedere verhindering inzake de elektronische communicatie, zal de aanvraag in kwestie gebeuren op papier. Indien het voertuig tegengehouden wordt door de mobiele controle, gebeurt deze regularisatie ter plaatse.]4.
De hiervoor vermelde documenten moeten bij het registratieformulier worden gevoegd.
De registratie is geldig voor zover de nummerplaat van het voertuig niet wijzigt en dit gedurende [3 vijf]3 jaar.
De registratie van de in het buitenland ingeschreven voertuigen is niet verplicht voor de nummerplaten ingeschreven in landen waarvan Brussel Fiscaliteit beschikt over de informatie die noodzakelijk is om de toegangscriteria te controleren, met name in het kader van internationale akkoorden. Deze landen worden aangeduid in het informaticaportaal van de aanvragen tot registratie.
Indien de in het kader van de registratie verstrekte informatie onjuist/onvolledig is legt een ambtenaar aangesteld krachtens artikel 3.2.19, � 1 van het Wetboek een boete op volgens de bepalingen van artikel 3.2.21 van het Wetboek.
----------
(1)<BESL 2019-12-12/22, art. 3, 003; Inwerkingtreding : 01-01-2020>
(2)<BESL 2020-05-20/07, art. 3, 004; Inwerkingtreding : 28-05-2020>
(3)<BESL 2021-09-22/07, art. 1, 007; Inwerkingtreding : 14-10-2021>
(4)<BESL 2024-03-14/05, art. 6,b, 009; Inwerkingtreding : 26-03-2024>
(5)<BESL 2024-03-14/05, art. 6,a, 009; Inwerkingtreding : 01-01-2025>
HOOFDSTUK 4. - Controle
Afdeling 1. - Aangeduiding van de personeelsleden
```

### brussels-lez-decree-2018-consolidated-2026-11 p-61ad6382c8ce2c216485d577 (context by lk-5c88221f-c2d8-413e-9a3f-b36ed2ee36ee, lk-6daa3bbe-c924-4b9d-a4bc-a60324da2c54)

```text
Art. 7. De in artikel 3.2.16 § 2, 3e lid van het Wetboek bedoelde contractuele of statutaire ambtenaar zijn de ambtenaren die deel uitmaken van de directie inkohiering van Brussel Fiscaliteit.
Deze personen moeten de in artikel 3.2.19 van het Wetboek bedoelde eed hebben afgelegd in de handen van de Directeur-generaal van Gewestelijke Overheidsdienst Brussel Fiscaliteit.
Afdeling 2. - Afwijkingen
```

### brussels-lez-decree-2018-consolidated-2026-11 p-756546e065983f62f9a84f8a (cited by lk-5c88221f-c2d8-413e-9a3f-b36ed2ee36ee, lk-6daa3bbe-c924-4b9d-a4bc-a60324da2c54)

```text
Art. 8.Elke aanvraag tot afwijking [3 met betrekking tot een voertuig opgenomen in artikel 5, § 2, 1° (indien het voertuig niet ingeschreven is in België), 2°[4 2° /1,]4 , 3°, 4° en 7° tot en met 14°]3 dient vooraf aan de hand van een elektronisch formulier te worden aangevraagd bij Brussel Fiscaliteit. In geval van een technisch probleem of bij iedere verhindering inzake de elektronische communicatie, zal de aanvraag in kwestie gebeuren op papier.
De bewijsstukken van de afwijkingsaanvraag worden bij het formulier gevoegd.
Brussel Fiscaliteit spreekt zich uit over de afwijkingsaanvraag binnen een termijn van 62 dagen, te rekenen vanaf de zevende dag volgend op de ontvangst van het verzoek door de voormelde ambtenaar.
Het uitblijven van een beslissing betekend binnen deze termijn wordt gelijkgesteld met een weigering van de afwijking.
Zolang geen definitieve beslissing werd genomen door Brussel Fiscaliteit omtrent de aanvraag tot afwijking, kan een boete zoals bedoeld in artikel 3.4.1/1 van het Wetboek worden opgelopen.
In geval van weigering, eventueel stilzwijgend, kan de aanvrager schriftelijk beroep instellen bij de Directeur-generaal van Brussel Fiscaliteit zoals bepaald in artikel 3.2.23 § 1, 2de alinea van het Wetboek. Dit beroep moet ingesteld worden binnen een termijn van 30 dagen te rekenen vanaf de zevende dag volgend op de beslissing van weigering tot afwijking bedoeld in artikel 3.2.16, § 2.
De afwijking is geldig voor zover de aanvrager blijft voldoen aan de voorwaarden, en dit gedurende [2 vijf]2 jaar volgend op de datum van toekenning.
De aanvraag om de afwijking te verlengen, moet minstens drie maanden vóór het verstrijken van de afwijking ingediend worden volgens dezelfde procedure.
De aanvrager brengt Brussel Fiscaliteit onverwijld op de hoogte indien hij niet langer voldoet aan de voorwaarden van de afwijking.
[3 Brussel Fiscaliteit kent afwijkingen toe met betrekking tot de voertuigen opgenomen in artikel 5, § 2, 1° (indien de voertuigen ingeschreven zijn in België), 5°, 6°, en 15° tot en met 18° op basis van de informatie opgenomen in artikel 17, 1° en 5°. Brussel Fiscaliteit publiceert de afwijkingen op zijn website.]3
In geval van fraude met betrekking tot de afwijking legt een ambtenaar aangesteld krachtens artikel 3.2.19, § 1 van het Wetboek een boete op volgens de bepalingen van artikel 3.2.21 van het Wetboek.
----------
(1)<BESL 2020-05-20/07, art. 2, 004; Inwerkingtreding : 28-05-2020>
(2)<BESL 2020-12-17/21, art. 3, 005; Inwerkingtreding : 08-01-2021>
(3)<BESL 2022-06-30/02, art. 5, 008; Inwerkingtreding : 11-07-2022>
(4)<BESL 2024-03-14/05, art. 5, 009; Inwerkingtreding : 05-04-2024>
Afdeling 3. - Registratie
```

### brussels-lez-decree-2018-consolidated-2026-11 p-376702a5e35ed2a1a0106489 (context by lk-5c88221f-c2d8-413e-9a3f-b36ed2ee36ee, lk-6daa3bbe-c924-4b9d-a4bc-a60324da2c54)

```text
Art. 9.In uitvoering van artikel 3.2.16 van het Wetboek is de registratie bij Brussel Fiscaliteit verplicht voor voertuigen met een buitenlandse nummerplaat [5 ...]5.
Deze registratie gebeurt op basis van de volgende documenten:
1° Het inschrijvingsbewijs;
2° [1 ...]1
3° Elk ander document dat informatie bevat om de juistheid van de meegedeelde gegevens te controleren.
[1 [4 Elke registratie dient, voordat het betrokken voertuig in de lage-emissiezone rijdt, aan de hand van een elektronisch formulier te worden aangevraagd bij Brussel Fiscaliteit. Indien de bestuurder in de onmogelijkheid was om zich vooraf te registreren, kan de registratie, nog worden aangevraagd uiterlijk de vijfde dag die volgt op de dag waarop het betrokken voertuig in de lage-emissiezone reed. In geval van een technisch probleem of bij iedere verhindering inzake de elektronische communicatie, zal de aanvraag in kwestie gebeuren op papier. Indien het voertuig tegengehouden wordt door de mobiele controle, gebeurt deze regularisatie ter plaatse.]4.
De hiervoor vermelde documenten moeten bij het registratieformulier worden gevoegd.
De registratie is geldig voor zover de nummerplaat van het voertuig niet wijzigt en dit gedurende [3 vijf]3 jaar.
De registratie van de in het buitenland ingeschreven voertuigen is niet verplicht voor de nummerplaten ingeschreven in landen waarvan Brussel Fiscaliteit beschikt over de informatie die noodzakelijk is om de toegangscriteria te controleren, met name in het kader van internationale akkoorden. Deze landen worden aangeduid in het informaticaportaal van de aanvragen tot registratie.
Indien de in het kader van de registratie verstrekte informatie onjuist/onvolledig is legt een ambtenaar aangesteld krachtens artikel 3.2.19, § 1 van het Wetboek een boete op volgens de bepalingen van artikel 3.2.21 van het Wetboek.
----------
(1)<BESL 2019-12-12/22, art. 3, 003; Inwerkingtreding : 01-01-2020>
(2)<BESL 2020-05-20/07, art. 3, 004; Inwerkingtreding : 28-05-2020>
(3)<BESL 2021-09-22/07, art. 1, 007; Inwerkingtreding : 14-10-2021>
(4)<BESL 2024-03-14/05, art. 6,b, 009; Inwerkingtreding : 26-03-2024>
(5)<BESL 2024-03-14/05, art. 6,a, 009; Inwerkingtreding : 01-01-2025>
HOOFDSTUK 4. - Controle
Afdeling 1. - Aangeduiding van de personeelsleden
```

### brussels-lez-decree-2018 p-b6f1e0847ae358388e3a60c6 (context by lk-6daa3bbe-c924-4b9d-a4bc-a60324da2c54)

```text
Essence, LPG, CNG Minimum Euro 3 Minimum Euro 4 Minimum Euro 6d Verbod Interdiction Verbod Interdiction
N1-I Diesel Minimum Euro 6 Minimum Euro 6d Verbod Interdiction Verbod Interdiction Verbod Interdiction
Benzine, LPG, CNG
Essence, LPG, CNG Minimum Euro 3 Minimum Euro 4 Minimum Euro 6d Verbod Interdiction Verbod Interdiction
N1-II; N1-III; M2 Diesel Minimum Euro 6 Minimum Euro 6d- TEMP Minimum Euro 6d Verbod Interdiction Verbod Interdiction
Benzine, LPG, CNG
Essence, LPG, CNG Minimum Euro 3 Minimum Euro 4 Minimum Euro 6d Verbod Interdiction Verbod Interdiction
M3 van klasse I, II en A /
M3 de classe I, II, et A Diesel Minimum Euro VI Minimum Euro VI Minimum Euro VI Minimum Euro VId Verbod Interdiction
Benzine, LPG, CNG
Essence, LPG, CNG Minimum Euro III Minimum Euro IV Minimum Euro VI Minimum Euro VId Verbod Interdiction
M3 van klasse III en B / M3 de classe III et B Diesel Minimum Euro VI Minimum Euro VI Minimum Euro VI Minimum Euro VId Minimum Euro VIe
Benzine, LPG, CNG
Essence LPG, CNG Minimum Euro III Minimum Euro IV Minimum Euro VI Minimum Euro VId Minimum Euro VIe
N2; N3 Diesel Minimum Euro VI Minimum Euro VI Minimum Euro VId Minimum Euro VIe* Minimum Euro VIe*
Benzine, LPG, CNG
Essence, LPG, CNG Minimum Euro III Minimum Euro IV Minimum Euro VId Minimum Euro VIe* Minimum Euro VIe*
L1, L2 Diesel Verbod Interdiction Verbod Interdiction Verbod Interdiction Verbod Interdiction Verbod Interdiction
Benzine, LPG, CNG
Essence, LPG, CNG [1 Autoris�/Toegelaten]1 [1 Minimum Euro 5 ]1 Verbod Interdiction Verbod Interdiction Verbod Interdiction
```

### brussels-lez-decree-2018-consolidated-2026-11 p-2990ba9189feb9dae10cdd1e (context by lk-6daa3bbe-c924-4b9d-a4bc-a60324da2c54)

```text
Essence, LPG, CNG Minimum Euro 3 Minimum Euro 4 Minimum Euro 6d Verbod Interdiction Verbod Interdiction
N1-I Diesel Minimum Euro 6 Minimum Euro 6d Verbod Interdiction Verbod Interdiction Verbod Interdiction
Benzine, LPG, CNG
Essence, LPG, CNG Minimum Euro 3 Minimum Euro 4 Minimum Euro 6d Verbod Interdiction Verbod Interdiction
N1-II; N1-III; M2 Diesel Minimum Euro 6 Minimum Euro 6d- TEMP Minimum Euro 6d Verbod Interdiction Verbod Interdiction
Benzine, LPG, CNG
Essence, LPG, CNG Minimum Euro 3 Minimum Euro 4 Minimum Euro 6d Verbod Interdiction Verbod Interdiction
M3 van klasse I, II en A /
M3 de classe I, II, et A Diesel Minimum Euro VI Minimum Euro VI Minimum Euro VI Minimum Euro VId Verbod Interdiction
Benzine, LPG, CNG
Essence, LPG, CNG Minimum Euro III Minimum Euro IV Minimum Euro VI Minimum Euro VId Verbod Interdiction
M3 van klasse III en B / M3 de classe III et B Diesel Minimum Euro VI Minimum Euro VI Minimum Euro VI Minimum Euro VId Minimum Euro VIe
Benzine, LPG, CNG
Essence LPG, CNG Minimum Euro III Minimum Euro IV Minimum Euro VI Minimum Euro VId Minimum Euro VIe
N2; N3 Diesel Minimum Euro VI Minimum Euro VI Minimum Euro VId Minimum Euro VIe* Minimum Euro VIe*
Benzine, LPG, CNG
Essence, LPG, CNG Minimum Euro III Minimum Euro IV Minimum Euro VId Minimum Euro VIe* Minimum Euro VIe*
L1, L2 Diesel Verbod Interdiction Verbod Interdiction Verbod Interdiction Verbod Interdiction Verbod Interdiction
Benzine, LPG, CNG
Essence, LPG, CNG [1 Autorisé/Toegelaten]1 [1 Minimum Euro 5 ]1 Verbod Interdiction Verbod Interdiction Verbod Interdiction
```

### brussels-air-climate-energy-code-2013 p-711776a812fb9497d0747af8 (context by lk-766bc02f-0305-4a79-92e1-9460925d1c16)

```text
Art. 3.2.17/1. [1 § 1. Voorafgaand aan de inwerkingtreding van een nieuwe mijlpaal van de lage-emissiezone, kan de dienst, die optreedt als verwerkingsverantwoordelijke in de zin van artikel 4,7, van de AVG, door de regering aangewezen voor de uitvoering van de in dit artikel bedoelde opdrachten de eigenaars van de voertuigen die niet meer zullen voldoen aan de toegangscriteria, zoals bepaald door de Regering, informeren over het nakende verbod.
§ 2. De volgende persoonsgegevens zullen hiervoor worden verwerkt:
1° de identificatiegegevens van de eigenaar van het betrokken voertuig; en, in voorkomend geval, met inbegrip van het rijksregisternummer bedoeld in artikel 2, § 3, van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen en het identificatienummer bedoeld in artikel 4, § 2, derde lid, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid;
2° de nummerplaat en de technische kenmerken met betrekking tot de uitstoot van luchtverontreinigende stoffen zoals door de Regering vastgesteld in uitvoering van artikel 3.2.16, § 2, eerste lid, van het motorvoertuig in kwestie.
§ 3. Bovengenoemde persoonsgegevens worden verkregen, met inachtneming van de wettelijke bepalingen die de toegang en het gebruik ervan regelen:
1° wat de identificatiegegevens van de betrokken natuurlijke personen betreft: van de overheidsinstantie belast met het Rijksregister van de natuurlijke personen bedoeld in artikel 2 van de wet van 8 augustus 1983 tot regeling van een Rijksregister van de natuurlijke personen en van de overheidsinstantie belast met de Kruispuntbankregisters bedoeld in artikel 4, § 1, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid;
2° wat de identificatiegegevens en technische kenmerken van motorvoertuigen betreft: bij de overheidsinstantie belast met het beheer van het repertorium van de voertuigen in toepassing van artikel 8 van de wet van 19 mei 2010 houdende oprichting van de Kruispuntbank van de voertuigen of, in voorkomend geval, bij de buitenlandse overheidsinstantie belast met het beheer van een vergelijkbare databank.
§ 4. Deze gegevens kunnen maximaal één maand tot na het inwerkingtreden van een nieuwe mijlpaal, zoals bepaald door de Regering, worden bewaard.
§ 5. De Regering kan de modaliteiten van de informatieverlening aan de voertuigeigenaars en het gebruik van persoonsgegevens verder preciseren.]1
----------
(1)<Ingevoegd bij ORD 2024-03-07/16, art. 70, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-6afc8fd670db5e6fa3bd5283 (cited by lk-766bc02f-0305-4a79-92e1-9460925d1c16)

```text
Art. 3.2.18. [1 § 1. De persoon die de boete waarin voorzien in artikel 3.4.1/1 verschuldigd is, is de bestuurder van het voertuig op het moment van de feiten. Er wordt vermoed, tot bewijs van het tegendeel, dat dit de persoon is op wiens naam het voertuig ingeschreven of geregistreerd is bij de overheid die belast is met de inschrijving van voertuigen of het buitenlandse equivalent hiervan.
Het bewijs van het tegendeel kan geleverd worden door alle wettelijke bewijsmiddelen, met uitzondering van de eed. Om het vermoeden om te keren, dient voornoemde persoon bovendien de identiteit van de bestuurder op het ogenblik van de feiten mee te delen.
De persoon op wiens naam het voertuig is ingeschreven of geregistreerd bij de instantie verantwoordelijk voor de inschrijving van voertuigen of haar buitenlandse tegenhanger, blijft hoofdelijk gehouden tot betaling van de boete wegens het gebruik van zijn voertuig in een lage-emissiezone in het geval dat hij niet de bestuurder was en aan één van onderstaande voorwaarden voldaan is :
1° de bestuurder is op het ogenblik van de feiten onvermogend ;
2° de bestuurder bevindt zich op het ogenblik van de feiten in één van de situaties zoals bedoeld in artikel 8 van het koninklijk besluit van 15 januari 2014 betreffende de verhoogde verzekeringstegemoetkoming, bedoeld in artikel 37, § 19 van de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994 ;
3° de betaling van de boete is niet binnen de voorgeschreven termijn uitgevoerd.
§ 2. In het geval van een samenstel van voertuigen, dient er rekening gehouden te worden met de inschrijving van het motorvoertuig.
§ 3. Indien het vermoeden betwist wordt door een rechtspersoon, zijn de natuurlijke personen die de rechtspersoon in rechte vertegenwoordigen verplicht de identiteit van de bestuurder op het ogenblik van de betrokken feiten mee te delen of, indien ze deze niet kennen, de identiteit van de natuurlijke persoon verantwoordelijk voor het voertuig.]1
----------
(1)<Ingevoegd bij ORD 2017-12-07/03, art. 5, 006; Inwerkingtreding : 01-01-2018>
```

### brussels-air-climate-energy-code-2013 p-1716ac5cc80dced0f6897aa3 (context by lk-766bc02f-0305-4a79-92e1-9460925d1c16)

```text
Art. 3.2.19.[1 § 1. Onverminderd de bevoegdheden toegekend aan de andere officieren of agenten van gerechtelijke politie en aan de leden van het operationeel kader van de lokale en federale politie, zijn de ambtenaren die belast zijn met het toezicht op de naleving van de artikelen 3.2.16 tot en met [2 3.2.26]2, artikel 3.4.1/1 en de uitvoeringsbesluiten ervan, voor wat betreft de voertuigen die zich op de openbare weg bevinden, statutaire of contractuele ambtenaren die aangeduid zijn door de Regering.
§ 2. De ambtenaren vermeld in § 1 hebben slechts de hoedanigheid van agent of officier van de gerechtelijke politie nadat ze de eed hebben afgelegd.
De formule van de af te leggen eed luidt als volgt : " Ik zweer de verplichtingen van mijn ambt trouw na te komen. ".
De Regering bepaalt de modaliteiten voor de eedaflegging, de wijze en de aanwervingsvoorwaarden voor de bovenvermelde ambtenaren.
§ 3. De ambtenaren bedoeld in § 1 moeten zich bekendmaken, op vraag, door een legitimatie- of verantwoordingsbewijs voor te leggen dat tenminste de naam, voornaam en foto van de titularis van het bewijs bevat, met de vermelding van de reglementering in uitvoering van welke zij handelen. Zij kunnen zich eveneens kenbaar maken door eventueel een uniform te dragen, waarvan de kenmerken en het verplicht karakter ervan bepaald worden door de Regering.
§ 4. Voor de toepassing van dit hoofdstuk, wordt onder de " in te vorderen bedragen " verstaan : de hierna vermelde schulden, in zoverre ze zeker, vaststaand en opeisbaar zijn :
1. de kosten ;
2. de toebehoren ;
3. de opdeciemen ;
4. de opcentiemen ;
5. de gewestelijke taksen ;
6. de boetes ;
7. interesten ;
8. elke andere schuld verschuldigd aan het Gewest.
§ 5. In het kader van de uitoefening van hun taken, zijn de ambtenaren bedoeld in § 1 bevoegd om :
1° instructies te geven aan de bestuurders en het verkeer te regelen, zoals bepaald in artikel 11 van de wet van 16 maart 1968 betreffende de politie over het wegverkeer, en met name aan de bestuurder het bevel te geven het voertuig tot stilstand te brengen ;
2° de nodige administratieve gegevens te laten voorleggen, te raadplegen en er een kopie van te nemen, zoals de wettelijk voorgeschreven documenten die de bestuurder van een voertuig in zijn bezit moet hebben en, in ruimere zin, alle documenten die nuttig zijn voor de identificatie van het voertuig, de bestuurder of de persoon op wiens naam het voertuig staat ingeschreven ;
3° informatie te verzamelen en controles uit te voeren middels het ondervragen van personen en middels het raadplegen van documenten en andere informatiedragers ;
4° de assistentie van de lokale en de federale politie te vorderen in het kader van controles ;
5° over te gaan tot vaststellingen door middel van audiovisuele middelen of vaste en mobiele automatische controletoestellen ;
```

### brussels-lez-amendment-2026-09-17 p-07cadd71f198a9ebb05dc3a7 (context by lk-79580889-f2a1-4f41-9581-ad14854a4f64)

```text
Art. 28. In de artikelen 1, 2, 3, gewijzigd bij het besluit van 13 september 2018, 4, gewijzigd bij het besluit van 13 september 2018, 5, 6, gewijzigd bij het besluit van 7 mei 2026, 7, gewijzigd bij het besluit van 7 mei 2026, 8, 9, 10, 11 en 12 van het besluit van de Brusselse Hoofdstedelijke Regering van 30 november 2017 inzake de aanstelling van ambtenaren in het kader van de overname van de dienst onroerende voorheffing op 1 januari 2018 worden de woorden "de Gewestelijke Overheidsdienst Brussel Fiscaliteit" telkens vervangen door de woorden "het departement Fiscale Diensten van Atlas.brussels".
HOOFDSTUK 21. - Wijziging van het besluit van de Brusselse Hoofdstedelijke Regering van 25 januari 2018 betreffende het instellen van een lage-emissiezone
```

### brussels-lez-amendment-2026-09-17 p-c3c607b823e188b555f77704 (cited by lk-79580889-f2a1-4f41-9581-ad14854a4f64)

```text
Art. 29. In artikel 1, 2°, van het besluit van de Brusselse Hoofdstedelijke Regering van 25 januari 2018 betreffende het instellen van een lage-emissiezone worden de woorden "Gewestelijke Overheidsdienst Brussel Fiscaliteit" vervangen door de woorden "het departement Fiscale Diensten van Atlas.brussels".
```

### brussels-lez-amendment-2026-09-17 p-f678d05191f5f7381ef98ead (context by lk-79580889-f2a1-4f41-9581-ad14854a4f64)

```text
Art. 30. In artikel 7, tweede lid, van hetzelfde besluit worden de volgende wijzigingen aangebracht:
1° in de Franse versie worden de woorden "du Service public régional" vervangen door de woorden "de";
2° in de Nederlandse versie worden de woorden "Gewestelijke Overheidsdienst" opgeheven.
HOOFDSTUK 22. - Wijziging van het besluit van de Brusselse Hoofdstedelijke Regering van 22 februari 2018 tot uitvoering van de ordonnantie van 23 november 2017 houdende wetgevende aanpassingen met het oog op de overname van de dienst onroerende voorheffing door het Brussels Hoofdstedelijk Gewest
```

### brussels-lez-amendment-2026-09-17 p-aebe422b496f183e3712dfc0 (context by lk-79580889-f2a1-4f41-9581-ad14854a4f64)

```text
Art. 47. In de artikelen 1 en 2 van het besluit van de Brusselse Hoofdstedelijke Regering van 20 maart 2025 tot aanwijzing van de ambtenaren bevoegd voor de inning en de invordering van bepaalde bedragen, gewijzigd bij het besluit van 7 mei 2026, worden de woorden "de Gewestelijke Overheidsdienst Brussel Fiscaliteit" telkens vervangen door de woorden "het departement Fiscale Diensten van Atlas.brussels".
HOOFDSTUK 36. - Slotbepalingen
```

### brussels-lez-amendment-2026-09-17 p-3c0ca8afe16d6b981922df71 (cited by lk-79580889-f2a1-4f41-9581-ad14854a4f64)

```text
Art. 48. Dit besluit treedt, met uitzondering van de artikelen 11, 14 en 20, in werking op de datum van integratie van de opdrachten bedoeld in artikel 8 van het besluit van de Brusselse Hoofdstedelijke Regering van 9 juli 2026 tot oprichting van een regionale ondersteunende dienst Atlas.brussels binnen het departement Fiscale Diensten van Atlas.brussels, die wordt bepaald door de minister die bevoegd is voor het openbaar Ambt of de minister die bevoegd is voor de Financiën, in uitvoering van artikel 23, § 2, van het voormelde besluit, of bij ontstentenis van dergelijke beslissing, op 1 januari 2027 in uitvoering van artikel 23, § 3, van het voormelde besluit.
```

### brussels-lez-amendment-2026-09-17 p-2c4495a53d3f7230d872dda9 (context by lk-79580889-f2a1-4f41-9581-ad14854a4f64)

```text
Art. 49. De minister bevoegd voor het Openbaar Ambt en de minister bevoegd voor de Financiën zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### antwerp-lez-price-regulation-2026-2027 p-0cce1677d77bfe637d8cc2b1 (context by lk-910c345d-ab13-491f-a033-b7c545c75b20)

```text
Artikel 4 – Tarieven LEZ-toelating
Een LEZ-toelating kan aangevraagd worden voor volgende voertuigen:
• De motorvoertuigen die vallen onder categorie M of N met een dieselmotor die voldoet
aan Euronorm 4 of IV en die blijkens bouw, uitrusting of andere permanente kenmerken
speciaal zijn uitgerust voor toezicht, controle en onderhoud van infrastructuur en
installaties van algemeen belang;
• De motorvoertuigen die vallen onder categorie M of N met een dieselmotor die voldoet
aan Euronorm 4 of IV en die, door of in opdracht van het leger, de politiediensten, de
wegbeheerder, de civiele bescherming of de brandweer, gebruikt worden voor
noodsituaties of voor reddingsoperaties;
• De motorvoertuigen die vallen onder categorie M of N met een dieselmotor die voldoet
aan Euronorm 4 of IV, waarvan het verkoop- en motorgedeelte onafscheidbaar zijn en die
gebruikt worden voor activiteiten die vallen onder één van volgende stedelijke
reglementen:
o Het retributiereglement standplaatsen openbare markten en standplaatsen
ambulante handel op het openbaar domein;
o Het retributiereglement op inname van het openbaar en privaat domein van de
stad Antwerpen voor evenementen en manifestaties;
o Het retributiereglement op de standplaatsen op de bovenlokale en lokale
kermissen;
```

### antwerp-lez-price-regulation-2026-2027 p-86854c5b78ba029076c088af (cited by lk-910c345d-ab13-491f-a033-b7c545c75b20)

```text
• De motorvoertuigen die vallen onder categorie M of N die bedoeld zijn voor ceremonieel
vervoer (zijnde de voertuigen die uitsluitend ingezet worden voor ceremonieel vervoer die
al meer dan veertig jaar in gebruik zijn, te rekenen vanaf hun bouwjaar én uitsluitend
vergund zijn als ceremonievoertuig volgens het decreet van 29 maart 2019 betreffende
het individueel bezoldigd personenvervoer).
Het tarief bedraagt per periode en per tariefklasse:
Gewoon tarief 1 week 1 maand 4 maanden 1 jaar
(in euro)
Tariefklasse A € 35 € 60 € 170 € 455
(M1)
Tariefklasse B € 50 € 135 € 455 € 1.275
(M2/N1)
Tariefklasse C € 60 € 175 € 630 € 1.815
(M3/N2/N3)
2
Grote Markt 1 – 2000 Antwerpen
info@antwerpen.be
```

### antwerp-lez-price-regulation-2026-2027 p-8cc0195d918f2709bf13580e (context by lk-910c345d-ab13-491f-a033-b7c545c75b20)

```text
Artikel 5 – Tarief LEZ-dagpas
De retributie voor de LEZ-dagpas, zoals bedoeld in hoofdstuk 5 van het LEZ-reglement, bedraagt
voor alle motorvoertuigen 45 euro per afgeleverde LEZ-dagpas.
```

### antwerp-lez-price-regulation-2026-2027 p-afd5fcfe543068f7a61d82b1 (context by lk-910c345d-ab13-491f-a033-b7c545c75b20)

```text
Grote Markt 1 – 2000 Antwerpen
info@antwerpen.be
Lage-emissiezone Antwerpen - Retributiereglement 2026-2027
```

### antwerp-lez-price-regulation-2026-2027 p-48b447cdbbf192925474d73d (cited by lk-910c345d-ab13-491f-a033-b7c545c75b20)

```text
Artikel 1 – Geldigheidsduur en toepassingsgebied
Met ingang van 1 januari 2026 en voor een periode eindigend op 31 december 2027 wordt een
retributie geheven op de diensten verleend aan voertuigen die overeenkomstig het besluit van de
Vlaamse Regering betreffende lage-emissiezones geen toegang hebben tot de lage-emissiezone
Antwerpen, zoals ingevoerd bij gemeenteraadsbesluit van 27 juni 2016 (hierna genoemd ‘LEZ-
reglement’). De diensten bestaan uit het verlenen van de toegang tot de lage-emissiezone,
inclusief het daadwerkelijk faciliteren van die toegang en het waarborgen van een efficiënte en
veilige ontsluiting van de lage-emissiezone waarin milieuhinder wordt beperkt en een verbeterde
luchtkwaliteit wordt beoogd.
De tarieven in dit reglement zijn exclusief btw en volgen de bepalingen van de geldende btw-
regelgeving.
```

### antwerp-lez-price-regulation-2026-2027 p-c22d4a76358daa1a6d0cbf04 (context by lk-910c345d-ab13-491f-a033-b7c545c75b20)

```text
Artikel 2 – Definities
De begrippen in onderhavig reglement moeten worden begrepen in de betekenis van en volgens
de definities van bovenvermeld LEZ-reglement en eventuele latere wijzigingen ervan.
```

### brussels-lez-decree-2018 p-5bb6753fe4da9e289f0929dc (cited by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 19.Er worden gedoogperiodes ingevoerd, zoals bedoeld in artikel 3.4.1/1 � 2, van het Wetboek.
Deze gedoogperiodes worden bepaald als de ononderbroken periode vanaf de overtreding waarvoor een boete [1 of een verwitting in het geval van een overgangsperiode in uitvoering van artikel 20 van dit besluit]1 werd opgelegd.
Deze periode bedraagt drie maanden.
----------
(1)<BESL 2022-06-30/02, art. 10, 008; Inwerkingtreding : 11-07-2022>
Afdeling 2. - Overgangsperiode
```

### brussels-lez-decree-2018 p-be047b4948f84d28857e77de (cited by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 20.Voor de voertuigen die zijn uitgesloten, in uitvoering van artikel 5 van dit besluit, vanaf het jaar 2018 in de lage-emissiezone, wordt de overgangsperiode, zoals voorzien in artikel 3.4.1/1 � 3 van het Wetboek, bepaald op 9 maanden te tellen vanaf 1 januari 2018.
[2 Voor de voertuigen die door de verstrenging van de toegangscriteria van de lage-emissiezone niet meer toegelaten zijn vanaf 2019, 2020 en 2022, is in uitvoering van artikel 3.4.1/1 � 3 van het Wetboek een overgangsperiode van 3 maanden voorzien.
Voor voertuigen die niet meer toegelaten zijn sinds de verstrenging van de toegangscriteria in 2025 of latere jaren, eindigt de overgangsperiode, zoals voorzien in artikel 3.4.1/1, � 3 van het Wetboek, per betrokken voertuig, de eerste dag dat een overtreding wordt vastgesteld voor het voertuig]2.
[1 ...]1
Tijdens deze ononderbroken overgangsperiodes wordt er geen admistratieve boete opgelegd aan de desbetreffende voertuigen.
----------
(1)<BESL 2021-09-22/07, art. 2, 007; Inwerkingtreding : 14-10-2021>
(2)<BESL 2022-06-30/02, art. 11, 008; Inwerkingtreding : 11-07-2022>
Afdeling 3. - Dagpas
```

### brussels-lez-decree-2018 p-d69054d5736271127fb7a237 (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 21. De minister die belast is met financi�n bepaalt de datum van inwerkingtreding van artikel 6 van dit besluit.
Afdeling 4. - Inwerkingtreding
```

### brussels-lez-decree-2018-consolidated-2026-11 p-6824bbe639d1df3c541d2474 (cited by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 19.Er worden gedoogperiodes ingevoerd, zoals bedoeld in artikel 3.4.1/1 § 2, van het Wetboek.
Deze gedoogperiodes worden bepaald als de ononderbroken periode vanaf de overtreding waarvoor een boete [1 of een verwitting in het geval van een overgangsperiode in uitvoering van artikel 20 van dit besluit]1 werd opgelegd.
Deze periode bedraagt drie maanden.
----------
(1)<BESL 2022-06-30/02, art. 10, 008; Inwerkingtreding : 11-07-2022>
Afdeling 2. - Overgangsperiode
```

### brussels-lez-decree-2018-consolidated-2026-11 p-550b20685396844a876f436d (cited by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 20.Voor de voertuigen die zijn uitgesloten, in uitvoering van artikel 5 van dit besluit, vanaf het jaar 2018 in de lage-emissiezone, wordt de overgangsperiode, zoals voorzien in artikel 3.4.1/1 § 3 van het Wetboek, bepaald op 9 maanden te tellen vanaf 1 januari 2018.
[2 Voor de voertuigen die door de verstrenging van de toegangscriteria van de lage-emissiezone niet meer toegelaten zijn vanaf 2019, 2020 en 2022, is in uitvoering van artikel 3.4.1/1 § 3 van het Wetboek een overgangsperiode van 3 maanden voorzien.
Voor voertuigen die niet meer toegelaten zijn sinds de verstrenging van de toegangscriteria in 2025 of latere jaren, eindigt de overgangsperiode, zoals voorzien in artikel 3.4.1/1, § 3 van het Wetboek, per betrokken voertuig, de eerste dag dat een overtreding wordt vastgesteld voor het voertuig]2.
[1 ...]1
Tijdens deze ononderbroken overgangsperiodes wordt er geen admistratieve boete opgelegd aan de desbetreffende voertuigen.
----------
(1)<BESL 2021-09-22/07, art. 2, 007; Inwerkingtreding : 14-10-2021>
(2)<BESL 2022-06-30/02, art. 11, 008; Inwerkingtreding : 11-07-2022>
Afdeling 3. - Dagpas
```

### brussels-lez-decree-2018-consolidated-2026-11 p-059115d72cf63d9696d7f169 (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 21. De minister die belast is met financiën bepaalt de datum van inwerkingtreding van artikel 6 van dit besluit.
Afdeling 4. - Inwerkingtreding
```

### brussels-lez-decree-2018 p-1993de7e9c4ea9f6a5bc17af (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 18.De gegevens zoals bedoeld in de nummers 1�, 2�, 4�, 5�, 7� en 8� van artikel 17 van dit besluit worden gedurende het gehele proces van de controle van de LEZ gebruikt ter identificatie van de voertuigen die zich in deze zone bevinden en hun bestuurders en/of eigenaars.
De gegevens worden gebruikt in het kader van de invordering van eventueel verschuldigde boetes ten gevolge van de overtreding van de LEZ-reglementering [2 , evenals voor het versturen van de waarschuwingen tijdens de overgangsperiode zoals voorzien in artikel 20]2.
De gegevens worden gebruikt om te beoordelen of een voertuig toegang heeft tot de LEZ;
De gegevens zoals bedoeld in de nummers 3� en 6� worden gebruikt in het kader van de toepassing van artikel 3.2.16 en 3.2.23 van het Wetboek om:
Een verzoek tot afwijking te beoordelen en te motiveren;
Controle uit te oefenen over een toegekende afwijking.
[1 De andere instellingen die deze gegevens kunnen ontvangen met oog op de latere verwerking voor historische, statistische enwetenschappelijke doeleinden zijn Brussel Mobiliteit, het CIBG en Brussel Preventie en Veiligheid]1.
In het kader van het latere gebruik van de gegevens zoals beschreven in artikel 3.2.17, � 2 van het Wetboek, doet Leefmilieu Brussel een analyse van de cijfergegevens die door Brussel Fiscaliteit worden aangeleverd, onder meer om de naleving, de impact en de pertinentie van de modaliteiten van de lage-emissiezones te evalueren. Een samenvattend rapport wordt ��nmaal per jaar gecommuniceerd aan de bevolking via de website die gewijd is aan de lage-emissiezone.
Het hierboven omschreven gebruik van de gegevens wordt ge�llustreerd in het schema in bijlage 3 bij dit besluit. Het in deze bijlage vervatte schema is niet exhaustief en moet derhalve dus beschouwd worden als loutere illustratie van de re�le werking van de controlesystemen.
[2 Het jaarlijkse evaluatierapport van de LEZ wordt toegezonden aan het Comit� van klimaatexperts dat is opgericht bij artikel 1.5.1, � 2 van het Wetboek. Op verzoek van de Brusselse Hoofdstedelijke Regering doet het Comit� van klimaatexperts op deze basis aanbevelingen over de ontwikkeling en de geschiktheid van de toegangsbeperking tot de LEZ]2.
----------
(1)<BESL 2018-09-27/04, art. 4, 002; Inwerkingtreding : 20-10-2018>
(2)<BESL 2022-06-30/02, art. 9, 008; Inwerkingtreding : 11-07-2022>
HOOFDSTUK 6. - Inwerkingtreding
Afdeling 1. - Gedoogperiode
```

### brussels-lez-decree-2018-consolidated-2026-11 p-0201175b6ba69f80658a85c4 (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 18.De gegevens zoals bedoeld in de nummers 1°, 2°, 4°, 5°, 7° en 8° van artikel 17 van dit besluit worden gedurende het gehele proces van de controle van de LEZ gebruikt ter identificatie van de voertuigen die zich in deze zone bevinden en hun bestuurders en/of eigenaars.
De gegevens worden gebruikt in het kader van de invordering van eventueel verschuldigde boetes ten gevolge van de overtreding van de LEZ-reglementering [2 , evenals voor het versturen van de waarschuwingen tijdens de overgangsperiode zoals voorzien in artikel 20]2.
De gegevens worden gebruikt om te beoordelen of een voertuig toegang heeft tot de LEZ;
De gegevens zoals bedoeld in de nummers 3° en 6° worden gebruikt in het kader van de toepassing van artikel 3.2.16 en 3.2.23 van het Wetboek om:
Een verzoek tot afwijking te beoordelen en te motiveren;
Controle uit te oefenen over een toegekende afwijking.
[1 De andere instellingen die deze gegevens kunnen ontvangen met oog op de latere verwerking voor historische, statistische enwetenschappelijke doeleinden zijn Brussel Mobiliteit, het CIBG en Brussel Preventie en Veiligheid]1.
In het kader van het latere gebruik van de gegevens zoals beschreven in artikel 3.2.17, § 2 van het Wetboek, doet Leefmilieu Brussel een analyse van de cijfergegevens die door Brussel Fiscaliteit worden aangeleverd, onder meer om de naleving, de impact en de pertinentie van de modaliteiten van de lage-emissiezones te evalueren. Een samenvattend rapport wordt éénmaal per jaar gecommuniceerd aan de bevolking via de website die gewijd is aan de lage-emissiezone.
Het hierboven omschreven gebruik van de gegevens wordt geïllustreerd in het schema in bijlage 3 bij dit besluit. Het in deze bijlage vervatte schema is niet exhaustief en moet derhalve dus beschouwd worden als loutere illustratie van de reële werking van de controlesystemen.
[2 Het jaarlijkse evaluatierapport van de LEZ wordt toegezonden aan het Comité van klimaatexperts dat is opgericht bij artikel 1.5.1, § 2 van het Wetboek. Op verzoek van de Brusselse Hoofdstedelijke Regering doet het Comité van klimaatexperts op deze basis aanbevelingen over de ontwikkeling en de geschiktheid van de toegangsbeperking tot de LEZ]2.
----------
(1)<BESL 2018-09-27/04, art. 4, 002; Inwerkingtreding : 20-10-2018>
(2)<BESL 2022-06-30/02, art. 9, 008; Inwerkingtreding : 11-07-2022>
HOOFDSTUK 6. - Inwerkingtreding
Afdeling 1. - Gedoogperiode
```

### brussels-lez-postponement-ordinance-2024-10-17 p-877546c31862994a74bdc3ec (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Artikel 1. Deze ordonnantie regelt een aangelegenheid als bedoeld in artikel 39 van de Grondwet.
```

### brussels-lez-postponement-ordinance-2024-10-17 p-499b552dfe31a0d2e8662ddf (cited by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 2. In artikel 3.2.16 van de ordonnantie van 2 mei 2013 houdende het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing, ingevoegd bij de ordonnantie van 7 december 2017, worden de volgende wijzigingen aangebracht:
1° in paragraaf 2, eerste lid, worden de woorden ", onder voorbehoud van de toepassing van paragraaf 6," ingevoegd tussen het woord "zoals " en de woorden "bepaald door de Regering.";
2° het artikel wordt aangevuld met een paragraaf 6, luidende:
" § 6. Motorvoertuigen van de categorieën M1, M2 en M3 van Klasse I, Klasse II, Klasse III, Klasse A, Klasse B, en van categorieën N1-I, N1-II et N1-III, N2, N3, L1, L2, L3, L4, L5, L6 en L7 die beantwoorden aan de normen bedoeld in 5, § 1, 3°, derde kolom van het besluit van 25 januari 2018 betreffende het instellen van een lage-emissiezone of die beantwoorden aan hoger normen, zijn toegelaten tot de lage-emissiezone tot en met 31 december 2026.
Elke titularis van de nummerplaat van het motor-voertuig dat in de voormelde periode in de lage-emissiezone rijdt en door middel van nummer-plaatherkenning geïdentificeerd wordt, wordt in kennis gesteld van de datum waarop het motorvoertuig niet meer toegelaten is in de lage-emissiezone, de gevolgen van het rijden met een niet-toegelaten motorvoertuig na deze datum in de lage-emissiezone en de voorziene begeleidende maatregelen. De Regering kan de vorm en de inhoud van de kennisgeving nader bepalen.".
```

### brussels-lez-postponement-ordinance-2024-10-17 p-9d255a26f8fabfe444bfeeb7 (cited by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 3. Deze ordonnantie treedt in werking op 1 januari 2025.
```

### brussels-lez-postponement-ordinance-2024-10-17 p-55525d5a8dae4508ffb033e6 (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Parlementaire werkzaamheden
Documenten van het Parlement: Gewone zitting 2024 A-10/1 Voorstel van ordonnantie Gewone zitting 2024-2025 A-10/2 Verslag A-10/3 Amendementen na verslag Integraal verslag: Bespreking en aanneming: vergadering van vrijdag 4 oktober 2024.
```

### constitutional-court-2025-174 p-65a3e5b300cb4a38a3d961ec (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
Art. 3. Deze ordonnantie treedt in werking op 1 januari 2025 ».
Niettegenstaande de bewoordingen van de voormelde ordonnantie blijkt uit de lezing van
```

### constitutional-court-2025-174 p-dd1f8558cdecd411b99ba9a9 (cited by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
artikel 3.2.16, § 6, zoals ingevoegd bij die ordonnantie, dat er geen enkele wijziging werd
doorgevoerd voor de voertuigen die vanaf 2025 worden toegelaten en verboden in de lage-
emissiezone.
B.1.5. Met toepassing van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing
zijn de toegangsbeperkingen voor de lage-emissiezone bedoeld in het met het besluit van
30 juni 2022 ingevoerde tijdschema bijgevolg in werking getreden op 1 januari 2025.
B.1.6. De bestreden ordonnantie van het Brusselse Hoofdstedelijke Gewest van
21 maart 2025 « tot wijziging van de ordonnantie van 2 mei 2013 houdende het Brussels
Wetboek van Lucht, Klimaat en Energiebeheersing teneinde bepaalde voertuigen toe te laten in
de lage-emissiezone tot 31 december 2026 » (hierna : de ordonnantie van 21 maart 2025)
bepaalt :
ECLI:BE:GHCC:2025:ARR.174
13
« Art. 2. In artikel 3.2.16 van de ordonnantie van 2 mei 2013 houdende het Brussels
Wetboek van Lucht, Klimaat en Energiebeheersing wordt paragraaf 6, ingevoegd bij de
ordonnantie van 17 oktober 2024, vervangen als volgt :
‘ § 6. Naast de motorvoertuigen waarvoor de toegang tot de lage-emissiezone na
1 januari 2025 reeds toegelaten is op grond van het besluit van de Brusselse Hoofdstedelijke
Regering van 25 januari 2018 betreffende het instellen van een lage-emissiezone, zijn
toegelaten om toegang te hebben tot de lage-emissiezone tot en met 31 december 2026 :
```

### constitutional-court-2025-174 p-395aca3b886c5ccf844cb3b5 (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
1° de motorvoertuigen van de categorieën M1, M2 en M3 van Klasse I, Klasse II,
Klasse III, Klasse A, Klasse B, en van categorieën N1-I, N1-II en N1-III, indien ze een
dieselmotor hebben die ten minste voldoet aan euronorm V of 5, 5a of 5b, of een benzine- of
aardgasmotor hebben die ten minste voldoet aan euronorm II of 2;
2° de motorvoertuigen van de categorieën N2, N3, L1, L2, L3, L4, L5, L6 en L7. ’.
```

### constitutional-court-2025-174 p-2958b4db38b046a869fd0928 (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
die studie zijn er doelgroepen die kunnen worden afgebakend, met dien verstande dat « in het
Brussels Gewest […] 5,7 % van de gedepriveerde huishoudens een auto [bezit] » (ibid., p. 45).
Rekening houdend met hetgeen in B.8.2 is vermeld, kan de aangevoerde hoogdringendheid,
namelijk de zeer korte tijdspanne tussen de verkiezingen van 2024 en de datum van
1 januari 2025, op zich niet volstaan om de ontstentenis van specifieke
begeleidingsmaatregelen te verantwoorden.
Een groot aantal personen kan dus, als gevolg van de bestreden veralgemeende maatregel,
verontreinigende stoffen blijven uitstoten die in de eerste plaats de personen zullen treffen die
de maatregel evenwel beoogt te beschermen. In dat opzicht kan de loutere opeenvolging van
gezondheids-, energie- en inflatiecrisissen niet zulk een onevenredige weerslag van de
doorgevoerde wijziging verantwoorden. Ook de verwijzing naar het draagvlak bij de bevolking
kan geen verantwoording bieden voor een maatregel die afbreuk doet aan de rechten van een
bepaalde bevolkingscategorie.
ECLI:BE:GHCC:2025:ARR.174
22
B.8.4. Rekening houdend met die elementen, kan het argument dat is afgeleid uit de
bescherming van de gezinnen met een laag inkomen, de aanzienlijke achteruitgang van het
beschermingsniveau van het recht op gezondheid en van het recht op een gezond leefmilieu die
de bestreden veralgemeende maatregel met zich meebrengt, niet verantwoorden.
B.9. Ten aanzien van de specifieke realiteit van het Brusselse Hoofdstedelijke Gewest,
```

### constitutional-court-2025-174 p-e6ab5d3f1932a75eddede661 (cited by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
met name van de context van het daar bestaande drukke wegverkeer, en bij ontstentenis van
een verplichting tot samenwerking ter zake, kan de omstandigheid dat de andere gewesten het
tijdschema van hun eigen lage-emissiezones hebben uitgesteld, voorts een aanzienlijke
achteruitgang van het beschermingsniveau van het recht op gezondheid en van het recht op een
gezond leefmilieu niet verantwoorden. Het is overigens niet aangetoond dat het niet uitstellen
van de inwerkingtreding van de fase 2025 van de lage-emissiezone tot een economische
afzondering van het Brusselse Hoofdstedelijke Gewest leidt. Het feit dat er tal van pendelaars
zijn, van wie overigens niet is aangetoond dat hun voertuig door het uitstel wordt getroffen,
doet daaraan geen afbreuk.
B.10. Het enige middel is gegrond.
ECLI:BE:GHCC:2025:ARR.174
23
Om die redenen,
het Hof
vernietigt de ordonnantie van het Brusselse Hoofdstedelijke Gewest van 21 maart 2025
« tot wijziging van de ordonnantie van 2 mei 2013 houdende het Brussels Wetboek van Lucht,
Klimaat en Energiebeheersing teneinde bepaalde voertuigen toe te laten in de lage-emissiezone
tot 31 december 2026 ».
Aldus gewezen in het Frans, het Nederlands en het Duits, overeenkomstig artikel 65 van
de bijzondere wet van 6 januari 1989 op het Grondwettelijk Hof, op 11 december 2025.
```

### constitutional-court-2025-174 p-f8b0173257b0f9dd44e7abae (context by lk-96b6f07d-9c18-43cc-b5e3-5b1e6940592b)

```text
De griffier, De voorzitter,
Frank Meersschaut Pierre Nihoul
ECLI:BE:GHCC:2025:ARR.174
```

