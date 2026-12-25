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
  "seconds": 10.9,
  "detail": "run by the remote factory executor at 7ef9832da1e67350776c119c24628716dad8ab83"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.8,
  "detail": "run by the remote factory executor at 7ef9832da1e67350776c119c24628716dad8ab83"
 }
]
```

## lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b

- inputSha256: `b2baca7db334efceb31d97dba0c0bbd1527a0c0ba347e83f4ae2a0c073df4ea4`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-b7ee548cc312a08296f8ac7e (context), annual-holidays-royal-decree-1967/p-774c94e04414badb26e18144 (cited), annual-holidays-royal-decree-1967/p-bd9b0845db93614fff882821 (cited), social-security-principles-act-1981/p-d48fdc9b893a024b32ece90c (context), social-security-principles-act-1981/p-98d4334e48577c8559e3f01d (cited), social-security-principles-act-1981/p-60fb0cad2dc58da9692e1136 (context), annual-holidays-royal-decree-1967/p-4be42df2de7fbf5dae671720 (context), annual-holidays-royal-decree-1967/p-b91f1a86835650338c6caeba (cited), annual-holidays-royal-decree-1967/p-03cfc7f53187f9f1dea30a03 (context), annual-holidays-royal-decree-1967/p-4eb1c4824bccd0468c942afe (context), annual-holidays-royal-decree-1967/p-e1c8a0f79c94a6128df858a2 (context), annual-holidays-royal-decree-1967/p-7d6747837059091324eb5b5f (cited), annual-holidays-royal-decree-1967/p-ac12092e720cf7628d87a75d (cited), annual-holidays-royal-decree-1967/p-d8a3df87a90e91d87bb53f14 (context), annual-holidays-laws-1971/p-79149387101701d4544feb11 (context), annual-holidays-laws-1971/p-f1fa640e9528b2542b5f049e (cited), annual-holidays-laws-1971/p-cb49f6570902d07fba1f17bf (context), annual-holidays-laws-1971/p-936e0c5bb5e3dd7f9fde7d2c (context), annual-holidays-laws-1971/p-567b0b5bb6ff7c0d176ee65a (cited), annual-holidays-laws-1971/p-6d0d6f6dd9798d7c19cdc3a6 (context), flexi-job-act-2015-11-16/p-f6d788e72396472b37b7e3fc (context), flexi-job-act-2015-11-16/p-f8eae5c28d960c8654cbb1c3 (cited), flexi-job-act-2015-11-16/p-e120ea10299a8aedf7039e1f (context), rsz-dmfa-working-time-codification/p-86134ec69646b0ed06219fce (context), rsz-dmfa-working-time-codification/p-65da66fa58cbab6683f4e04a (cited), rsz-dmfa-working-time-codification/p-a43dfaf5965ebda9f0d42810 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b","kind":"financial","title":"Royal decree 30 March 1967 art. 46, para. 1: departing white-collar worker receives departure holiday pay of 15.34% of gross earnings of the current (and, if untaken, previous) service year (subject to the exceptions below)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"of wanneer zijn contract een einde neemt, betaalt zijn werkgever hem, bij zijn vertrek, 15,34 pct. der bij hem tijdens het lopend vakantiedienstjaar verdiende brutowedde, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen van arbeidsonderbreking."},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"Heeft de bediende of de leerling-bediende de op vorig dienstjaar betrekking hebbende vakantie nog niet genoten, dan betaalt de werkgever hem bovendien 15,34 pct. der bij hem tijdens dat vakantiedienstjaar verdiende brutowedden"},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"Wanneer een bediende of de leerling-bediende onder de wapens geroepen wordt of wanneer de beroepsloopbaanonderbreking"},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"De vorige leden zijn ook van toepassing op de bedienden tewerkgesteld in het kader van de wet van 24 juli 1987"},{"id":"e5","sourceId":"social-security-principles-act-1981","passageId":"p-98d4334e48577c8559e3f01d","quote":"vertrekvakantiegeld : het vakantiegeld betaald aan een bediende in uitvoering van artikel 46 van het koninklijk besluit van 30 maart 1967"},{"id":"e6","sourceId":"social-security-principles-act-1981","passageId":"p-98d4334e48577c8559e3f01d","quote":"enkel vertrekvakantiegeld : het gedeelte van het vertrekvakantiegeld dat overeenstemt met 7,67 pct."},{"id":"e7","sourceId":"social-security-principles-act-1981","passageId":"p-98d4334e48577c8559e3f01d","quote":"dubbel vertrekvakantiegeld : het deel van het vertrekvakantiegeld dat overeenstemt met 7,67 pct."},{"id":"e8","sourceId":"social-security-principles-act-1981","passageId":"p-98d4334e48577c8559e3f01d","quote":"is het enkel vertrekvakantiegeld betaald aan een bediende loon in de zin van artikel 23 van deze wet op het moment dat het wordt uitbetaald"},{"id":"e9","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-774c94e04414badb26e18144","quote":"15,34 pct. der bij hem tijdens dat vakantiedienstjaar verdiende brutowedden, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen van arbeidsonderbreking."},{"id":"e10","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-b91f1a86835650338c6caeba","quote":"Voor de toepassing van deze afdeling wordt het deel van de bezoldiging dat niet als basis dient voor de berekening van de sociale zekerheidsbijdragen bedoeld in artikel 38, § 2 of § 3, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers niet in aanmerking genomen voor het berekenen van het bedrag van het vakantiegeld"},{"id":"e11","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-bd9b0845db93614fff882821","quote":"De vaste eindejaarpremies worden niet in aanmerking genomen, dit wil zeggen de premies waarvan de toekenning niet gekoppeld is aan een beoordeling van de prestaties van de bediende, aan zijn productiviteit, aan het resultaat van de onderneming of van een afdeling ervan of aan ieder criterium dat de betaling ervan onzeker en wisselend maakt."},{"id":"e12","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-7d6747837059091324eb5b5f","quote":"betaalt de werkgever aan de werknemer op de gewone datum voor uitbetaling van het loon een bedrag gelijk aan zijn normaal loon voor de dagen aanvullende vakantie."},{"id":"e13","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-ac12092e720cf7628d87a75d","quote":"De aftrek moet gebeuren op het vakantiegeld van het jaar die volgt op de opname van de aanvullende vakantie of in voorkomend geval, de vakantiegelden zoals voorzien in artikel 46."},{"id":"e14","sourceId":"annual-holidays-laws-1971","passageId":"p-f1fa640e9528b2542b5f049e","quote":"wordt de flexi-jobwerknemer als bedoeld in artikel 3, 3°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken beschouwd als hoofdarbeider."},{"id":"e15","sourceId":"annual-holidays-laws-1971","passageId":"p-567b0b5bb6ff7c0d176ee65a","quote":"wordt het flexivakantiegeld als bedoeld in artikel 3, 6°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, bepaald overeenkomstig artikel 5, § 3, van dezelfde wet"},{"id":"e16","sourceId":"flexi-job-act-2015-11-16","passageId":"p-f8eae5c28d960c8654cbb1c3","quote":"Het flexivakantiegeld als bedoeld in artikel 3, 6°, bedraagt 7,67 % van het flexiloon als bedoeld in artikel 3, 2°, en dient samen met het flexiloon te worden uitbetaald aan de werknemer."},{"id":"e17","sourceId":"rsz-dmfa-working-time-codification","passageId":"p-65da66fa58cbab6683f4e04a","quote":"Evenmin is bij vertrek vertrekvakantiegeld verschuldigd (looncodes 7 en 11)."},{"id":"e18","sourceId":"annual-holidays-laws-1971","passageId":"p-f1fa640e9528b2542b5f049e","quote":"(1)<Ingevoegd bij W 2015-11-16/05, art. 21, 034; Inwerkingtreding : 01-12-2015>"},{"id":"e19","sourceId":"annual-holidays-laws-1971","passageId":"p-567b0b5bb6ff7c0d176ee65a","quote":"(2)<W 2015-11-16/05, art. 22, 034; Inwerkingtreding : 01-12-2015>"}],"actor":{"text":"The employer of a white-collar worker or apprentice white-collar worker; for flexi-job workers see the exceptions.","evidenceIds":["e1","e14"]},"action":{"text":"On departure, pays 15.34% of the gross salary earned with that employer in the current holiday service year, possibly increased by a fictitious salary for assimilated days; and, if the previous year's holiday was not yet taken, also 15.34% of the gross salary earned with that employer in that service year, likewise possibly increased by a fictitious salary for assimilated days. Not all pay counts in the gross salary, and amounts already paid may have to be deducted: see the exceptions.","evidenceIds":["e1","e2","e9","e10","e13"]},"conditions":[{"text":"Applies when the contract ends, and also when the worker is called to arms or starts a career break or full time-credit; also applies to agency white-collar workers.","evidenceIds":["e1","e3","e4"]},{"text":"For social security, the single departure holiday pay is wages within art. 23 of the Act of 29 June 1981 when it is paid (art. 23bis, § 2), with exceptions listed there (agency workers and certain public-sector contract staff); the full treatment is in lk-b1ae1a11.","evidenceIds":["e8"]}],"exceptions":[{"text":"Pay that is left out of the calculation: the part of the pay on which the social security contributions of art. 38, § 2 or § 3, of the Act of 29 June 1981 are not calculated does not count for the amount of the holiday pay (art. 38bis, which covers the whole section that contains art. 46).","evidenceIds":["e10"]},{"text":"Fixed year-end bonuses are not counted, i.e. bonuses whose grant is not linked to an assessment of the worker's performance, to productivity, to the result of the undertaking or of a department, or to any criterion that makes payment uncertain and variable (art. 46, § 3). The sentence stands in the paragraph on the settlement after a reduction of working hours; that it also governs the 15.34% of § 1 is a reading, not stated in the text.","evidenceIds":["e11"]},{"text":"Supplementary holiday: the pay that the employer has paid for supplementary holiday days (art. 62bis) is deducted from later holiday pay, either from that of the year after the supplementary holiday was taken or, where applicable, from the departure holiday pay of art. 46 (art. 62ter).","evidenceIds":["e12","e13"]},{"text":"Flexi-job workers, also when they do manual work, are deemed white-collar workers for the annual holidays laws (art. 2ter of the coordinated laws), but their holiday pay is fixed separately: 7.67% of the flexi-wage, paid together with that wage (art. 9, § 2, of those laws; Act of 16 November 2015, art. 5, § 3). The RSZ DmfA instructions (guidance, not law) say that no departure holiday pay is due to them.","evidenceIds":["e14","e15","e16","e17"]}],"timing":[{"text":"At the worker's departure.","evidenceIds":["e1"]}],"quantities":[{"text":"15.34% of gross earnings, possibly increased by a fictitious salary for assimilated days, per holiday service year concerned; the pay named in the exceptions is not counted.","evidenceIds":["e1","e2","e9","e10"]},{"text":"Art. 23bis, § 1, of the Act of 29 June 1981 defines departure holiday pay as the pay under art. 46 of the royal decree of 30 March 1967 and splits it into a single part and a double part of 7.67% each of the salary amounts referred to in art. 46 (together the 15.34%).","evidenceIds":["e5","e6","e7"]},{"text":"Flexi-job workers: 7.67% of the flexi-wage, paid with the wage, instead of the 15.34% on departure (see the exceptions).","evidenceIds":["e16","e17"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; the conditions and exceptions stated are not necessarily complete. No executable rule.","Title III concerns white-collar workers (bedienden), e.g. office or site-management staff of a construction company; it does not govern manual construction workers, whose holiday pay comes from the holiday funds, except flexi-job workers (see the exceptions).","Para. 1/1 (professional footballers) ignored. The 15.34% figure is from the archived royal decree updated to 18 October 2023; the Act of 29 June 1981 (Justel text updated to 1 June 2026) still splits it into 7.67% single and 7.67% double departure pay. A change to art. 46 after October 2023 was not checked in a newer copy of the royal decree.","Follow-up 2026-12-10: art. 23bis of the Act of 29 June 1981 (social-security-principles-act-1981, text updated to 1 June 2026) was read for the contribution treatment: it confirms the 7.67% + 7.67% split of the 15.34% and that single departure pay is wages for contributions when paid. Detailed rules stay in lk-b1ae1a11 (P1-021 to P1-025, not edited here).","Art. 38bis also leaves out the wage supplement under collective agreements on the temporary crisis adjustment of working time (art. 353bis/4 of the Programme Act of 24 December 2002). Holiday taken with a new employer on the basis of the departure certificate (arts. 48 and 49) is not described here."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-12-01","evidenceIds":["e18","e19"],"note":"Latest start of the parts stated: the flexi-job exception (arts. 2ter and 9, § 2 of the annual holidays laws), from 1 December 2015. The 15.34% of art. 46 of the royal decree of 30 March 1967 is older: it applies to departure holiday pay paid after 31 December 2006. Art. 23bis of the Act of 29 June 1981 was last changed from 1 January 2014. The changes of art. 46 in 2022 and 2023 concern footballers and the holiday certificate, which are not stated here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13

- inputSha256: `8e5232d5a758887c12032e1b7650e506516a4faefee3a13335886a58d4504a3a`
- dependencyDigests: `{}`
- passages: annual-holidays-royal-decree-1967/p-774c94e04414badb26e18144 (context), annual-holidays-royal-decree-1967/p-bd9b0845db93614fff882821 (cited), annual-holidays-royal-decree-1967/p-4eb1c4824bccd0468c942afe (context), annual-holidays-royal-decree-1967/p-4be42df2de7fbf5dae671720 (context), annual-holidays-royal-decree-1967/p-b91f1a86835650338c6caeba (cited), annual-holidays-royal-decree-1967/p-03cfc7f53187f9f1dea30a03 (context), annual-holidays-royal-decree-1967/p-e1c8a0f79c94a6128df858a2 (context), annual-holidays-royal-decree-1967/p-7d6747837059091324eb5b5f (cited), annual-holidays-royal-decree-1967/p-ac12092e720cf7628d87a75d (cited), annual-holidays-royal-decree-1967/p-d8a3df87a90e91d87bb53f14 (context), annual-holidays-laws-1971/p-79149387101701d4544feb11 (context), annual-holidays-laws-1971/p-f1fa640e9528b2542b5f049e (cited), annual-holidays-laws-1971/p-cb49f6570902d07fba1f17bf (context), annual-holidays-laws-1971/p-936e0c5bb5e3dd7f9fde7d2c (context), annual-holidays-laws-1971/p-567b0b5bb6ff7c0d176ee65a (cited), annual-holidays-laws-1971/p-6d0d6f6dd9798d7c19cdc3a6 (context), flexi-job-act-2015-11-16/p-f6d788e72396472b37b7e3fc (context), flexi-job-act-2015-11-16/p-f8eae5c28d960c8654cbb1c3 (cited), flexi-job-act-2015-11-16/p-e120ea10299a8aedf7039e1f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13","kind":"financial","title":"Royal decree 30 March 1967 art. 46, para. 3: when a white-collar worker reduces weekly hours with the same employer, holiday pay is regularised with the December pay of the holiday year (7.67% simple and 7.67% double, subject to the exceptions below)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-bd9b0845db93614fff882821","quote":"Wanneer een bediende, die tewerkgesteld is bij een zelfde werkgever, zijn gemiddeld aantal te presteren uren per week verlaagt, behandelt deze werkgever, met de uitbetaling van de maand december van het vakantiejaar, de betaling van het vakantiegeld zoals vermeld in de volgende leden."},{"id":"e2","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-bd9b0845db93614fff882821","quote":"Dit enkel vakantiegeld is gelijk aan 7,67 pct. van de bij deze werkgever gedurende het vakantiedienstjaar verdiende brutowedden"},{"id":"e3","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-bd9b0845db93614fff882821","quote":"Dit dubbel vakantiegeld is gelijk aan 7,67 pct. van de bij deze werkgever gedurende het vakantiedienstjaar verdiende brutowedden"},{"id":"e4","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-bd9b0845db93614fff882821","quote":"De vaste eindejaarpremies worden niet in aanmerking genomen"},{"id":"e5","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-bd9b0845db93614fff882821","quote":"De vorige leden zijn niet van toepassing op de maatregelen voor arbeidsduurverkorting vermeld in de wet van 19 juni 2009"},{"id":"e6","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-bd9b0845db93614fff882821","quote":"verdiende brutowedden, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen van arbeidsonderbreking, verminderd met het enkel vakantiegeld dat de bediende reeds ontvangen heeft en dat berekend werd op basis van het arbeidsregime waarin de bediende is tewerkgesteld op het ogenblik dat hij zijn vakantie opneemt."},{"id":"e7","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-bd9b0845db93614fff882821","quote":"verdiende brutowedden, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen, verminderd met het dubbel vakantiegeld dat de bediende reeds ontvangen heeft en dat berekend werd op basis van het arbeidsregime waarin de bediende is tewerkgesteld op het ogenblik dat hij zijn vakantie opneemt."},{"id":"e8","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-bd9b0845db93614fff882821","quote":"De werkgever betaalt de bediende het enkel vakantiegeld met betrekking tot de niet opgenomen vakantiedagen."},{"id":"e9","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-b91f1a86835650338c6caeba","quote":"Voor de toepassing van deze afdeling wordt het deel van de bezoldiging dat niet als basis dient voor de berekening van de sociale zekerheidsbijdragen bedoeld in artikel 38, § 2 of § 3, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers niet in aanmerking genomen voor het berekenen van het bedrag van het vakantiegeld"},{"id":"e10","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-bd9b0845db93614fff882821","quote":"De vaste eindejaarpremies worden niet in aanmerking genomen, dit wil zeggen de premies waarvan de toekenning niet gekoppeld is aan een beoordeling van de prestaties van de bediende, aan zijn productiviteit, aan het resultaat van de onderneming of van een afdeling ervan of aan ieder criterium dat de betaling ervan onzeker en wisselend maakt."},{"id":"e11","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-7d6747837059091324eb5b5f","quote":"betaalt de werkgever aan de werknemer op de gewone datum voor uitbetaling van het loon een bedrag gelijk aan zijn normaal loon voor de dagen aanvullende vakantie."},{"id":"e12","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-ac12092e720cf7628d87a75d","quote":"De aftrek moet gebeuren op het vakantiegeld van het jaar die volgt op de opname van de aanvullende vakantie of in voorkomend geval, de vakantiegelden zoals voorzien in artikel 46."},{"id":"e13","sourceId":"annual-holidays-laws-1971","passageId":"p-f1fa640e9528b2542b5f049e","quote":"wordt de flexi-jobwerknemer als bedoeld in artikel 3, 3°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken beschouwd als hoofdarbeider."},{"id":"e14","sourceId":"annual-holidays-laws-1971","passageId":"p-567b0b5bb6ff7c0d176ee65a","quote":"wordt het flexivakantiegeld als bedoeld in artikel 3, 6°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, bepaald overeenkomstig artikel 5, § 3, van dezelfde wet"},{"id":"e15","sourceId":"flexi-job-act-2015-11-16","passageId":"p-f8eae5c28d960c8654cbb1c3","quote":"Het flexivakantiegeld als bedoeld in artikel 3, 6°, bedraagt 7,67 % van het flexiloon als bedoeld in artikel 3, 2°, en dient samen met het flexiloon te worden uitbetaald aan de werknemer."},{"id":"e16","sourceId":"annual-holidays-laws-1971","passageId":"p-f1fa640e9528b2542b5f049e","quote":"(1)<Ingevoegd bij W 2015-11-16/05, art. 21, 034; Inwerkingtreding : 01-12-2015>"},{"id":"e17","sourceId":"annual-holidays-laws-1971","passageId":"p-567b0b5bb6ff7c0d176ee65a","quote":"(2)<W 2015-11-16/05, art. 22, 034; Inwerkingtreding : 01-12-2015>"},{"id":"e18","sourceId":"annual-holidays-royal-decree-1967","passageId":"p-bd9b0845db93614fff882821","quote":"(5)<KB 2013-11-07/26, art. 1, 052; Inwerkingtreding : 01-01-2014>"}],"actor":{"text":"The employer of a white-collar worker who reduces average weekly hours while staying with the same employer; for flexi-job workers see the exceptions.","evidenceIds":["e1","e13"]},"action":{"text":"With the December pay of the holiday year, pays simple holiday pay for untaken days and double holiday pay, each computed as 7.67% of the gross salary earned with this employer in the holiday service year, possibly increased by a fictitious salary for assimilated days, minus the simple or double holiday pay already received, which was calculated on the working regime in which the worker was employed when taking the holiday. Not all pay counts in the gross salary, and supplementary holiday pay already paid may have to be deducted: see the exceptions.","evidenceIds":["e1","e2","e3","e6","e7","e8","e9","e12"]},"exceptions":[{"text":"Fixed year-end bonuses are excluded, i.e. bonuses whose grant is not linked to an assessment of the worker's performance, to productivity, to the result of the undertaking or of a department, or to any criterion that makes payment uncertain and variable; the rule does not apply to crisis working-time reductions or reductions under chapter II/1 of title III of the Act of 3 July 1978.","evidenceIds":["e4","e5","e10"]},{"text":"Pay that is left out of the calculation: the part of the pay on which the social security contributions of art. 38, § 2 or § 3, of the Act of 29 June 1981 are not calculated does not count for the amount of the holiday pay (art. 38bis, which covers the whole section that contains art. 46).","evidenceIds":["e9"]},{"text":"Supplementary holiday: the pay that the employer has paid for supplementary holiday days (art. 62bis) is deducted from later holiday pay, either from that of the year after the supplementary holiday was taken or, where applicable, from the holiday pay of art. 46 (art. 62ter; see lk-f5c99bb7-c589-4512-a9a2-9de865c8881c). Art. 62ter names art. 46 as a whole, so also its § 3, without saying more about the settlement in December.","evidenceIds":["e11","e12"]},{"text":"Flexi-job workers, also when they do manual work, are deemed white-collar workers for the annual holidays laws (art. 2ter of the coordinated laws), but their holiday pay is fixed separately: 7.67% of the flexi-wage, paid together with that wage (art. 9, § 2, of those laws; Act of 16 November 2015, art. 5, § 3). That no settlement in December is therefore due on that pay is a reading, not stated in the texts.","evidenceIds":["e13","e14","e15"]}],"timing":[{"text":"With the payment for December of the holiday year.","evidenceIds":["e1"]}],"quantities":[{"text":"7.67% for simple and 7.67% for double holiday pay, each on the service-year gross salary possibly increased by a fictitious salary for assimilated days and less the holiday pay already received; the pay named in the exceptions is not counted.","evidenceIds":["e2","e3","e6","e7","e9","e10"]}],"limitations":["Justel consolidated Dutch text of the royal decree of 30 March 1967 as archived (text updated to 18 October 2023). Amendments after that date, the current consolidated version, effective dates of each insertion and the authentic Belgian Official Gazette publication were not verified.","Research proposition only, not legal advice; the conditions and exceptions stated are not necessarily complete. No executable rule.","Title III concerns white-collar workers (bedienden), e.g. office or site-management staff of a construction company; it does not govern manual construction workers, whose holiday pay comes from the holiday funds, except flexi-job workers (see the exceptions).","Art. 38bis also leaves out the wage supplement under collective agreements on the temporary crisis adjustment of working time (art. 353bis/4 of the Programme Act of 24 December 2002). For holiday that the worker could not take by the end of the holiday year, arts. 67 and 67bis prescribe payment by 31 December at the pay of December; how that relates to the 7.67% on untaken days of art. 46, § 3, is not settled by the texts read."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2015-12-01","evidenceIds":["e16","e17","e18"],"note":"Latest start among the parts the record uses: the rules for flexi-job workers (arts. 2ter and 9, § 2, of the annual holidays laws, inserted by arts. 21 and 22 of the Act of 16 November 2015), in force 1 December 2015. Art. 46, § 3, of the royal decree of 30 March 1967 has had its quoted wording since 1 January 2014, and the later markers of that article (2022 and 2023) are not on the quoted parts. So the main rule applied before this date, without the flexi-job exception."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1bfd87fe-7b67-436b-8c60-d93733da988d

- inputSha256: `faf83dfb004b59a1be82061dee09ab5b23dc736fca7e0dc5979beff11f22a239`
- dependencyDigests: `{}`
- passages: circular-2024-c-88/p-d27fdf22af37700d64270665 (context), circular-2024-c-88/p-6dec674ddf54dd15530b4453 (cited), circular-2024-c-88/p-de8450766563a41f3df0231a (context), judicial-code-part-5-seizure-1967/p-4a1cfe32fbc709e52ef3c59d (context), judicial-code-part-5-seizure-1967/p-a6f2804a015898004e0124fe (cited), judicial-code-part-5-seizure-1967/p-714c3087d9d05bc27e035e78 (context), judicial-code-part-5-seizure-1967/p-ea3a503e609f19841ab32620 (context), judicial-code-part-5-seizure-1967/p-968afc9bcc06a47fb3e40ceb (cited), judicial-code-part-5-seizure-1967/p-0fadd5916d96008c3ec0dd8d (context), judicial-code-part-5-seizure-1967/p-a382efc5f2bbe466a19fedac (context), judicial-code-part-5-seizure-1967/p-909881aa5c4c86e7ca8eabb9 (cited), judicial-code-part-5-seizure-1967/p-26e1b88d6bcb31a794dc8db1 (context), judicial-code-part-5-seizure-1967/p-360138e10449a51d10bfe325 (context), judicial-code-part-5-seizure-1967/p-74941d99224006d7d4dc1895 (cited), judicial-code-part-5-seizure-1967/p-e7aab21dcedf02984885f3e1 (context), recovery-code-art-21/p-ea76e0925be59c83d5e82771 (context), recovery-code-art-21/p-867cfde659a837b390bcbae5 (cited), recovery-code-art-21/p-bdb381f59f30ae3dec986e7e (context), economic-law-code-2013/p-ac5052ec792e7bd776aec4c0 (context), economic-law-code-2013/p-2bac61191c9b3cdb73c6e6fd (cited), economic-law-code-2013/p-10aac9517e60cb5170fa8019 (cited), economic-law-code-2013/p-33d2d43eccade4864c63f061 (context), economic-law-code-2013/p-a6a2e37d83de1d98a0e2d32b (context), economic-law-code-2013/p-e6b58a772c6c2b3517057ca2 (cited), economic-law-code-2013/p-9cf52b22f2baeb0d509639bd (context), economic-law-code-2013/p-19ee32343bde835dead3952d (context), economic-law-code-2013/p-e66f3c187208becbf03be632 (cited), economic-law-code-2013/p-68485e6c6d3f4455c667a417 (context), economic-law-code-2013/p-3483944cf247ce5853127409 (cited), economic-law-code-2013/p-cda55cbe9b1d4f85d02fca9f (context), recovery-code-art-21/p-1d2064d24eeaeb24b82ae0e8 (context), recovery-code-art-21/p-f20f9d75b088bcf538055aa0 (cited), recovery-code-art-21/p-7bf625a65f7affbf6103eb11 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1bfd87fe-7b67-436b-8c60-d93733da988d","kind":"obligation","title":"Circular: simplified third-party garnishment by registered letter; garnishee declaration within 15 days and payment over to the receiver (wages only up to the attachable part; no payment over while a collective debt settlement, judicial reorganisation or bankruptcy suspends the garnishment)","actor":{"text":"Third party garnishee (derde-beslagene) holding sums owed to a debtor or co-debtor, for example an employer owing wages or a principal owing a contractor.","evidenceIds":["e1"]},"action":{"text":"Must not release the garnished sums from the moment the garnishment takes effect; must make a garnishee declaration to the receiver and the debtor; must pay the sums over to the receiver against a copy of the notification to the debtor, subject to the conditions and exceptions below (for wages only the attachable part).","evidenceIds":["e2","e3","e4","e12"]},"conditions":[{"text":"Garnishment takes effect when the document is handed to the addressee (or on electronic acknowledgement where laid electronically).","evidenceIds":["e6"]},{"text":"Payment over is due only where the garnishee's own debt to the debtor is certain and due, and in accordance with its declaration (Judicial Code, art. 1543, applied by art. 21, § 5 of the Recovery Code).","evidenceIds":["e15","e16"]}],"exceptions":[{"text":"Where the garnishee cannot pay over because the debtor or co-debtor opposes the simplified garnishment, the garnishee disputes its debt to the debtor or co-debtor, another creditor has earlier opposed or garnished the sums or items, or items must be realised, the receiver must proceed by ordinary bailiff garnishment within one month from the posting of the opposition or of the garnishee declaration; the simplified garnishment then keeps its conservatory effect and the garnished sums and items remain unavailable.","evidenceIds":["e5","e7","e8","e9","e10"]},{"text":"Wages (Judicial Code, arts. 1409 to 1412): an employer may not withhold and pay over the whole wage. The net monthly wage up to a protected amount cannot be seized at all, the next slices only in part and only the part above the highest amount without limit; the remainder is paid to the worker. The slices, the indexed amounts, the reduction per dependent child and the exceptions, mainly for maintenance, are in lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4.","evidenceIds":["e17","e12"]},{"text":"Collective debt settlement of the debtor, for example a worker (Judicial Code, arts. 1675/7 and 1675/9): once the request is declared admissible, all means of enforcement to obtain payment of a sum of money are suspended, also seizures made before; those keep only their conservatory effect. This runs from the day after the notice of collective debt settlement is drawn up (art. 1675/7, § 6). The court registry notifies the debtor's own debtors concerned, such as the employer; from receipt every payment goes into the account that the debt mediator has opened for this, not to the receiver.","evidenceIds":["e11","e13","e14","e18"]},{"text":"Judicial reorganisation or bankruptcy of the debtor, for example a contractor (Code of Economic Law, book XX). During the suspension of a judicial reorganisation no means of enforcement may be continued or used for claims in the suspension, and earlier seizures keep only their conservatory character (arts. XX.50 and XX.51, § 1). After a bankruptcy judgment the seizures made before it are suspended, enforcement can continue only against the bankruptcy trustees, and payments made to the bankrupt cannot be relied on against the estate (arts. XX.110, § 2, XX.118 and XX.120, § 1).","evidenceIds":["e19","e20","e21","e22","e23"]}],"timing":[{"text":"Garnishee declaration within 15 days of the garnishment; payment over at the earliest 2 days after expiry of the 15-day opposition period of the debtor, unless an exception below prevents it.","evidenceIds":["e3","e4"]},{"text":"Debtor opposition within 15 days from posting of the notification.","evidenceIds":["e5"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","Source is FOD Financiën circular 2024/C/88 of 23.12.2024 (replacing circular 2024/C/11): administrative guidance of the General Administration for Collection and Recovery, not law. It paraphrases the Code on amicable and forced recovery of fiscal and non-fiscal claims (WMGI, law of 13 April 2019), here art. 21, and its royal decree; check their current consolidated versions before any reliance.","Recorded effective period of the archived circular is unknown; current force, later amendments and replacement by a newer circular are unverified.","The passage of the circular does not mention the limits on the garnishment of wages, a collective debt settlement, a judicial reorganisation or a bankruptcy; the exceptions on these points rest on the Judicial Code and the Code of Economic Law. The example actors (employer, principal) are a research reading, not stated in the passage. Flie does not process garnishments.","Statutory basis: recovery-code-art-21 (FisconetPlus; in force 1 January 2020 according to its note, p-f20f9d75b088bcf538055aa0) § 1 lets the receiver lay an executory garnishment with a third party by registered letter, effective from the handing of the document to the addressee (p-7bf625a65f7affbf6103eb11); § 3 requires notice to the debtor or co-debtor by registered letter, gives the debtor or co-debtor 15 days from posting to oppose, and, where the garnishment concerns income within arts. 1409, §§ 1 and 1bis, and 1410 of the Judicial Code, requires the notice to include, on pain of nullity, the dependent-child declaration form of art. 1409ter (p-dc965d9cdb4dcb31f4c13287), which refers to that income but does not itself say that the limits apply (art. 1409 does that in general terms); § 5 applies Judicial Code arts. 1539, 1540, 1542, first and second paragraphs, and 1543, with payment over into the receiver's hands (p-867cfde659a837b390bcbae5). Art. 21 does not itself state the 15-day period for the garnishee declaration; it follows from the Judicial Code articles that § 5 applies: art. 1539, fourth paragraph, applies arts. 1452 to 1455 (judicial-code-part-5-seizure-1967 p-4911d46653085f38af8a1eb3), art. 1452 requires the declaration within fifteen days of the garnishment (p-deea7e6cdd3102e45e10ec94), and art. 1543 requires payment over at the earliest two days after the fifteen days counted from the notice to the debtor (p-74941d99224006d7d4dc1895); Justel consolidation, current force not certified. This matches the circular. The archived text shows future wording ('Toekomstig recht') from the Act of 26 January 2021, given as in force on 1 January 2025, and the Act of 12 May 2024, in force 1 January 2028, notably on garnishment through a secured electronic platform (p-f20f9d75b088bcf538055aa0, p-3a9ce814d42eee873cb294eb); which wording applies on a given date is not certified. Flie does not process garnishments. Current force not certified.","The archived articles on judicial reorganisation and bankruptcy do not say what a garnishee must do with sums that were already garnished but not yet paid over when the suspension or the bankruptcy begins; this is UNKNOWN here.","The exception on payments that cannot be made lists the circular's four grounds, with the one-month period for the bailiff garnishment and the conservatory effect of the simplified garnishment (p-6dec674ddf54dd15530b4453)."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"circular-2024-c-88","passageId":"p-6dec674ddf54dd15530b4453","quote":"Ongeacht de aard van de fiscale en niet-fiscale schuldvorderingen, kan de ontvanger (de beslaglegger) bij aangetekende zending, uitvoerend beslag onder derden (de derde-beslagene) leggen op de aan de schuldenaar of de medeschuldenaar (de beslagene) verschuldigde of toebehorende sommen en zaken"},{"id":"e2","sourceId":"circular-2024-c-88","passageId":"p-6dec674ddf54dd15530b4453","quote":"Vanaf dat ogenblik zijn de sommen en zaken die in beslag zijn genomen in handen van de derde-beslagene onbeschikbaar en mag hij ze niet meer uit handen geven."},{"id":"e3","sourceId":"circular-2024-c-88","passageId":"p-6dec674ddf54dd15530b4453","quote":"- de derde-beslagene moet zijn verklaring van derde-beslagene in principe bij aangetekende zending (of afgifte tegen ontvangstbewijs) doen aan de beslagleggende ontvanger en aan de beslagen schuldenaar/medeschuldenaar binnen 15 dagen vanaf het beslag."},{"id":"e4","sourceId":"circular-2024-c-88","passageId":"p-6dec674ddf54dd15530b4453","quote":"- de derde-beslagene is ertoe gehouden – ten vroegste 2 dagen na het verstrijken van de termijn van 15 dagen voor het verzet van de beslagen schuldenaar/medeschuldenaar – afgifte te doen in handen van de ontvanger op overlegging van een afschrift van de aanzegging van het beslag aan de beslagen schuldenaar/medeschuldenaar (= tegenaanzegging)."},{"id":"e5","sourceId":"circular-2024-c-88","passageId":"p-6dec674ddf54dd15530b4453","quote":"- de schuldenaar/medeschuldenaar kan tegen het beslag bij aangetekende zending verzet aantekenen bij de ontvanger binnen de 15 dagen vanaf de afgifte bij bpost"},{"id":"e6","sourceId":"circular-2024-c-88","passageId":"p-6dec674ddf54dd15530b4453","quote":"Het beslag heeft uitwerking vanaf de overhandiging van het stuk aan de geadresseerde."},{"id":"e7","sourceId":"circular-2024-c-88","passageId":"p-6dec674ddf54dd15530b4453","quote":"geen afgifte kan doen, moet de ontvanger doen overgaan tot een gemeenrechtelijk uitvoerend beslag onder derden bij gerechtsdeurwaardersexploot"},{"id":"e8","sourceId":"circular-2024-c-88","passageId":"p-6dec674ddf54dd15530b4453","quote":"(verzet van de schuldenaar/medeschuldenaar tegen het vereenvoudigd derdenbeslag, betwisting door de derde-beslagene van zijn schuld tegenover de schuldenaar/medeschuldenaar, eerder verzet of beslag onder derden door een andere schuldeiser op de sommen en zaken, zaken die moeten te gelde worden gemaakt)"},{"id":"e9","sourceId":"circular-2024-c-88","passageId":"p-6dec674ddf54dd15530b4453","quote":"binnen de termijn van een maand te rekenen vanaf de afgifte bij bpost van het verzet van de schuldenaar/medeschuldenaar of van de verklaring van derde-beslagene"},{"id":"e10","sourceId":"circular-2024-c-88","passageId":"p-6dec674ddf54dd15530b4453","quote":"In dat geval behoudt het vereenvoudigd derdenbeslag van de ontvanger zijn bewarend effect en blijft de onbeschikbaarheid van de beslagen sommen en zaken voortduren."},{"id":"e11","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a6f2804a015898004e0124fe","quote":"Alle middelen van tenuitvoerlegging die strekken tot de betaling van een geldsom worden geschorst. Hetzelfde geldt voor de beslagen die vóór de beschikking van toelaatbaarheid gelegd werden."},{"id":"e13","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a6f2804a015898004e0124fe","quote":"De gevolgen van de beschikking van toelaatbaarheid vangen aan de eerste dag die volgt op het opmaken van het bericht van collectieve schuldenregeling"},{"id":"e14","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-968afc9bcc06a47fb3e40ceb","quote":"Zij worden ervan op de hoogte gebracht dat iedere betaling, vanaf ontvangst van de beschikking, op een door de schuldbemiddelaar daartoe geopende rekening moet worden gestort"},{"id":"e12","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"per kalendermaand niet te boven gaat, is niet vatbaar voor overdracht of beslag."},{"id":"e15","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-74941d99224006d7d4dc1895","quote":"is de derde beslagene wiens schuld vaststaande en eisbaar is, ertoe gehouden, overeenkomstig zijn verklaring"},{"id":"e16","sourceId":"recovery-code-art-21","passageId":"p-867cfde659a837b390bcbae5","quote":"zijn op dit beslag onder derden de bepalingen toepasselijk van de artikelen 1539, 1540, 1542, eerste en tweede lid en 1543 van het Gerechtelijk Wetboek"},{"id":"e17","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"kunnen onbeperkt overgedragen of in beslag genomen worden voor het gedeelte van hun totaal bedrag boven"},{"id":"e18","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a6f2804a015898004e0124fe","quote":"Deze laatste behouden evenwel hun bewarend karakter."},{"id":"e19","sourceId":"economic-law-code-2013","passageId":"p-2bac61191c9b3cdb73c6e6fd","quote":"kan voor schuldvorderingen in de opschorting geen enkel middel van tenuitvoerlegging op de roerende of onroerende goederen van de schuldenaar worden voortgezet of aangewend."},{"id":"e20","sourceId":"economic-law-code-2013","passageId":"p-10aac9517e60cb5170fa8019","quote":"De reeds eerder gelegde beslagen behouden hun bewarend karakter"},{"id":"e21","sourceId":"economic-law-code-2013","passageId":"p-e6b58a772c6c2b3517057ca2","quote":"het vonnis van faillietverklaring worden geschorst."},{"id":"e22","sourceId":"economic-law-code-2013","passageId":"p-e66f3c187208becbf03be632","quote":"een middel van tenuitvoerlegging op de roerende of onroerende goederen niet voortgezet, ingesteld of aangewend worden dan tegen de curatoren."},{"id":"e23","sourceId":"economic-law-code-2013","passageId":"p-3483944cf247ce5853127409","quote":"alle betalingen aan de gefailleerde gedaan vanaf de dag van het vonnis van faillietverklaring, kunnen niet aan de boedel worden tegengeworpen."},{"id":"e24","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-968afc9bcc06a47fb3e40ceb","quote":"(7)<W 2019-05-05/19, art. 117, 131; Inwerkingtreding : 08-11-2023>"},{"id":"e25","sourceId":"recovery-code-art-21","passageId":"p-f20f9d75b088bcf538055aa0","quote":"Art. 21 treedt in werking op 01.01.2020"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-11-08","evidenceIds":["e24","e25"],"note":"Latest start among the statutory parts the record uses: art. 1675/9, § 1, of the Judicial Code (payments into the debt mediator's account), present wording in force 8 November 2023 according to Justel. The garnishment itself rests on art. 21 of the Recovery Code, in force 1 January 2020; as a rule it does not apply where an enforceable title already existed before that date (circular 2024/C/88, part IV). The quoted rules of the Code of Economic Law start on 1 May 2018 and 1 September 2023. The circular is guidance and does not set the date."},"applicationUntil":{"status":"UNKNOWN","note":"No end date recorded. The archived page of art. 21 lists later amendments as future law (Act of 26 January 2021 from 1 January 2025, Act of 12 May 2024 from 1 January 2028), mainly on garnishment through an electronic platform; the archive does not confirm that they took effect."},"verifiedOn":"2026-12-24"}}
```

## lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d

- inputSha256: `a5d912afcf56ca3f9ab5ab251fa2a2a227a2810eeb43c395ca26f82ea97bb316`
- dependencyDigests: `{}`
- passages: employment-contracts-act-1978/p-01e2236eda6aa43a6844a5cb (context), employment-contracts-act-1978/p-f77167a08001748b66b18ced (cited), employment-contracts-act-1978/p-b909ef42984111f801179c22 (context), flexi-job-act-2015-11-16/p-769088125754519f89086873 (cited), flexi-job-act-2015-11-16/p-eb26e03cd475b85bf7f22b56 (cited), flexi-job-act-2015-11-16/p-484f8869d57f52545d8fc443 (cited), flexi-job-act-2015-11-16/p-38a6af6c8693b61a41b3aedb (cited), flexi-job-act-2015-11-16/p-aed1b12aafaf41b8b5c4a8df (context), flexi-job-act-2015-11-16/p-7a078f2e8fc904fcd4368fb3 (context), flexi-job-act-2015-11-16/p-303ced4ca7b4752238fddeef (cited), fod-waso-flexi-job-contract/p-fc929c8e20320e1c90ae2658 (context), fod-waso-flexi-job-contract/p-86dc2c61b0175bf32a27557a (cited), fod-waso-flexi-job-contract/p-744127048429e5d3882dfe63 (cited), flexi-job-act-2015-11-16/p-aceca4e3bcc3b0310979d3a3 (context), flexi-job-act-2015-11-16/p-c1e140d997c865da3fc9c4f9 (cited), flexi-job-act-2015-11-16/p-c900990aa62751af051ab281 (context), flexi-job-amendment-act-2026-06-28/p-e8c2c4c81462d74c4d919076 (context), flexi-job-amendment-act-2026-06-28/p-0b37c0551110c6976e84df86 (cited), flexi-job-amendment-act-2026-06-28/p-333f981a6e34e58d16610be5 (context), pc124-cao-2026-10-15-flexi-jobs/p-6f96d149865dec9f0607a729 (context), pc124-cao-2026-10-15-flexi-jobs/p-7298866a6eadbe7abb337dc1 (cited), pc124-cao-2026-10-15-flexi-jobs/p-fd31282f00801ccb013ac038 (cited), pc124-cao-2026-10-15-flexi-jobs/p-3b75581616381826aee85d26 (context), pc124-cao-2026-10-15-flexi-jobs/p-8b0f6ed37977fcfbed76c1f2 (cited), pc124-cao-2026-10-15-flexi-jobs/p-d4e3db47c08c1d863046aa36 (cited), pc124-cao-2026-10-15-flexi-jobs/p-9e5fd1d257cf07c94ef1355c (context), pc124-cao-2026-10-15-flexi-jobs/p-b8fbfff853629a0e54116226 (context), pc124-cao-2026-10-15-flexi-jobs/p-43803c41e23c3814476710f5 (cited), pc124-cao-2026-10-15-flexi-jobs/p-f1240f4a203a0decb3b246ad (context), pc124-cao-2026-10-15-flexi-jobs/p-e94e3231a2fd2049aec1685c (cited), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), fod-waso-flexi-job-contract/p-1d76f262cc08fadc971732e4 (context), labour-act-2026-05-18/p-c1973d30ccdf5090c9c3b93a (context), labour-act-2026-05-18/p-d8ee8cb71926dcacf922c9ab (cited), labour-act-2026-05-18/p-1716dd217ba265e7c67b0859 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d","kind":"obligation","title":"Part-time contract in writing by the start, with regime and schedule (or, for a variable schedule, the regime and the fact that the schedule is variable); weekly hours at least one tenth of full time (from 1 June 2026); subject to exceptions, such as flexi-job contracts, which may be oral","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"employment-contracts-act-1978","passageId":"p-f77167a08001748b66b18ced","quote":"De arbeidsovereenkomst gesloten voor deeltijdse arbeid moet voor iedere werknemer afzonderlijk schriftelijk worden vastgesteld, uiterlijk op het tijdstip waarop de werknemer de uitvoering van zijn overeenkomst aanvangt."},{"id":"e2","sourceId":"employment-contracts-act-1978","passageId":"p-f77167a08001748b66b18ced","quote":"Dit geschrift moet de overeengekomen deeltijdse arbeidsregeling en werkrooster vermelden."},{"id":"e3","sourceId":"employment-contracts-act-1978","passageId":"p-f77167a08001748b66b18ced","quote":"In dat geval wordt het vastgesteld volgens de regels bepaald in het arbeidsreglement."},{"id":"e4","sourceId":"employment-contracts-act-1978","passageId":"p-f77167a08001748b66b18ced","quote":"kan de werknemer de deeltijdse arbeidsregeling en werkrooster kiezen die hem het meest gunstig zijn onder dewelke die worden toegepast in de onderneming."},{"id":"e5","sourceId":"employment-contracts-act-1978","passageId":"p-f77167a08001748b66b18ced","quote":"(3)<W 2026-05-18/10, art. 5, 119; Inwerkingtreding : 01-06-2026>"},{"id":"e6","sourceId":"employment-contracts-act-1978","passageId":"p-f77167a08001748b66b18ced","quote":"Wanneer de overeenkomst prestaties vastlegt die lager liggen dan de grenzen die door of krachtens deze wet zijn vastgesteld, is het loon nochtans verschuldigd op basis van deze minimumgrenzen."},{"id":"e7","sourceId":"employment-contracts-act-1978","passageId":"p-f77167a08001748b66b18ced","quote":"moet echter gemiddeld worden gerespecteerd over een periode van maximum"},{"id":"e8","sourceId":"employment-contracts-act-1978","passageId":"p-f77167a08001748b66b18ced","quote":"Dit moet blijken uit de in het eerste lid bedoelde overeenkomst, die daarnaast, in afwijking van het tweede lid, slechts de overeengekomen deeltijdse arbeidsregeling moet vermelden."},{"id":"e9","sourceId":"employment-contracts-act-1978","passageId":"p-f77167a08001748b66b18ced","quote":"Een collectieve arbeidsovereenkomst, gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit"},{"id":"e10","sourceId":"employment-contracts-act-1978","passageId":"p-f77167a08001748b66b18ced","quote":"(of, bij ontstentenis, het arbeidsreglement) kan de periode verlengen tot maximum"},{"id":"e11","sourceId":"employment-contracts-act-1978","passageId":"p-f77167a08001748b66b18ced","quote":"Ze kan verlengd worden door de Koning voor de werknemers en de werkgevers die niet onderworpen zijn aan de wet van 5 december 1968."},{"id":"e12","sourceId":"flexi-job-act-2015-11-16","passageId":"p-eb26e03cd475b85bf7f22b56","quote":"Art. 8. De flexi-jobarbeidsovereenkomst wordt gesloten voor een bepaalde tijd of voor een duidelijk omschreven werk."},{"id":"e13","sourceId":"flexi-job-act-2015-11-16","passageId":"p-484f8869d57f52545d8fc443","quote":"wordt geregeld door de bepalingen van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten behalve voor wat de bijzondere bepalingen in deze afdeling betreft."},{"id":"e14","sourceId":"flexi-job-act-2015-11-16","passageId":"p-38a6af6c8693b61a41b3aedb","quote":"Art. 10. De flexi-jobarbeidsovereenkomst kan schriftelijk of mondeling worden gesloten."},{"id":"e15","sourceId":"flexi-job-act-2015-11-16","passageId":"p-303ced4ca7b4752238fddeef","quote":"De werknemer en de werkgever sluiten voorafgaandelijk aan de aanvang van de eerste tewerkstelling een raamovereenkomst die ten minste de volgende vermeldingen bevat :"},{"id":"e16","sourceId":"flexi-job-act-2015-11-16","passageId":"p-303ced4ca7b4752238fddeef","quote":"Bij ontstentenis van een raamovereenkomst die voldoet aan de bepalingen van het eerste lid, kan de arbeidsovereenkomst die in dat kader wordt gesloten niet worden beschouwd als een flexi-jobarbeidsovereenkomst."},{"id":"e17","sourceId":"flexi-job-act-2015-11-16","passageId":"p-769088125754519f89086873","quote":"Wanneer de werknemer een uitzendkracht is, moet de in artikel 6 bedoelde raamovereenkomst niet worden opgemaakt. In dat geval worden de in artikel 6 opgesomde vermeldingen opgenomen in de overeenkomst"},{"id":"e18","sourceId":"fod-waso-flexi-job-contract","passageId":"p-86dc2c61b0175bf32a27557a","quote":"Deze overeenkomst moet schriftelijk worden vastgesteld en bepaalde vermeldingen bevatten:"},{"id":"e19","sourceId":"flexi-job-act-2015-11-16","passageId":"p-c1e140d997c865da3fc9c4f9","quote":"Dit hoofdstuk is van toepassing op werknemers en werkgevers die onderworpen zijn aan de wet van 27 juni 1969"},{"id":"e20","sourceId":"flexi-job-amendment-act-2026-06-28","passageId":"p-0b37c0551110c6976e84df86","quote":"Art. 17. Deze wet treedt in werking op 1 juli 2026."},{"id":"e21","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-7298866a6eadbe7abb337dc1","quote":"artikel 1 is uitgesloten voor het uitvoeren op een l'article 1er est exclue pour effectuer, sur un\ntijdelijke of mobiele bouwplaats van chantier temporaire ou mobile, des travaux liés"},{"id":"e22","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-fd31282f00801ccb013ac038","quote":"gehouden is een basisveiligheidsopleiding te"},{"id":"e23","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-8b0f6ed37977fcfbed76c1f2","quote":"artikel 3, 1e lid mogen gepensioneerden onder"},{"id":"e24","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-d4e3db47c08c1d863046aa36","quote":"voldoen aan de voorwaarden betreffende de relatives à la formation de base en sécurité"},{"id":"e25","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-43803c41e23c3814476710f5","quote":"Ze treedt in werking op 1juli 2026 en verstrijkt op entre en vigueur le 1er juillet 2026 et expire le 30\n30juni 2027. juin 2027."},{"id":"e26","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-e94e3231a2fd2049aec1685c","quote":"komst van 16juli 2026 betreffende de flexi-jobs"},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e28","sourceId":"fod-waso-flexi-job-contract","passageId":"p-744127048429e5d3882dfe63","quote":"Zo kan de flexi-jobarbeidsovereenkomst niet enkel schriftelijk gesloten worden maar ook mondeling."},{"id":"e29","sourceId":"employment-contracts-act-1978","passageId":"p-f77167a08001748b66b18ced","quote":"toestaan dat afgeweken wordt van de grens van een [3 tiende]3 in de bedrijfstakken"},{"id":"e30","sourceId":"employment-contracts-act-1978","passageId":"p-f77167a08001748b66b18ced","quote":"(Een zelfde afwijking kan eveneens worden vastgesteld in een collectieve arbeidsovereenkomst, gesloten overeenkomstig de wet van 5 december 1968"},{"id":"e31","sourceId":"employment-contracts-act-1978","passageId":"p-f77167a08001748b66b18ced","quote":"Indien deze collectieve arbeidsovereenkomst wordt afgesloten buiten het bevoegd paritair orgaan, dient zij te worden goedgekeurd door dit paritair orgaan."},{"id":"e32","sourceId":"labour-act-2026-05-18","passageId":"p-d8ee8cb71926dcacf922c9ab","quote":"het koninklijk besluit van 21 december 1992 betreffende de afwijkingen van de minimale wekelijkse arbeidsduur van de deeltijds tewerkgestelde werknemers"},{"id":"e33","sourceId":"flexi-job-act-2015-11-16","passageId":"p-c1e140d997c865da3fc9c4f9","quote":"(1)<W 2026-06-28/03, art. 5, 019; Inwerkingtreding : 01-07-2026>"}],"actor":{"text":"Employer concluding a part-time employment contract.","evidenceIds":["e1"]},"action":{"text":"Must record it in writing per worker (subject to the exceptions below), stating the agreed part-time regime and schedule. The schedule may be variable: it is then set under the rules in the work rules, and the contract must show this and state the agreed part-time regime, but need not state the schedule itself.","evidenceIds":["e1","e2","e3","e8"]},"conditions":[{"text":"With a variable schedule, the agreed weekly hours must be respected on average over at most a quarter; a collective agreement under the Act of 5 December 1968 or, in its absence, the work rules may extend this period to at most one year. For workers and employers outside that Act the King may extend it.","evidenceIds":["e7","e9","e10","e11"]}],"exceptions":[{"text":"Without a compliant writing, the worker may choose the most favourable part-time regime and schedule applied in the undertaking.","evidenceIds":["e4"]},{"text":"Flexi-job contracts, which may be part-time (Act of 16 November 2015, arts. 6 to 11): they are governed by the Act of 3 July 1978 except for their own special rules, one of which is that they may be concluded in writing or orally, provided that a framework agreement with the mandatory particulars was concluded before the first employment (in writing according to the federal employment service, guidance; for an agency worker the particulars stand in the agency contract). Without it the contract is not a flexi-job contract and the general rule applies. The Act does not name art. 11bis; that an oral flexi-job contract needs no part-time writing is a reading of arts. 9 and 10, and the Act does not say how it affects the choice of the most favourable schedule. It contains no rule that sets aside the one-tenth minimum. In joint committee 124 flexi-jobs are open in principle since 1 July 2026. The sector agreement of 15 October 2026 (202768/CO/124, from 1 July 2026 to 30 June 2027, replacing that of 16 July 2026) excludes them for work on temporary or mobile construction sites to realise the structure for which the employer must provide basic safety training, except for pensioners who meet the basic safety training conditions (arts. 3, 4 and 8). No royal decree on that exclusion or making the agreement generally binding is archived; without one it binds the signatory organisations and their member employers (Act of 5 December 1968, art. 19).","evidenceIds":["e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e22","e23","e24","e25","e26","e27","e28"]},{"text":"One-tenth minimum: the King (for sectors, undertakings, workers or work where the limit cannot be applied) or a collective agreement may allow lower weekly hours; an agreement concluded outside the competent joint committee needs that committee's approval. The royal decree of 21 December 1992 contains such derogations; it is not archived, so its cases are not stated here.","evidenceIds":["e29","e30","e31","e32"]}],"timing":[{"text":"At the latest when performance starts. The one-tenth minimum (replacing the earlier fraction) applies from 1 June 2026 per footnote 3.","evidenceIds":["e1","e5"]}],"quantities":[{"text":"Weekly hours at least one tenth of the weekly hours of full-time workers of the same category, unless a derogation applies (see exceptions); pay due at least on the minimum limits if fewer hours are agreed.","evidenceIds":["e5","e6","e29","e30"]}],"limitations":["Research package rq-db5a08697a82ca50b51bb98d1b9cf0a0; reading of the archived Justel consolidated text of the Act of 3 July 1978 on employment contracts (law), text updated to 15 June 2026.","Amendments after 15 June 2026, implementing royal decrees, sector agreements, current applicability and effective period are unverified except where the footnoted entry-into-force dates are quoted. The archived HTML renders legacy-encoded characters as U+FFFD; quotes avoid or keep them.","The 'tiende' text in the archive is the 2026 amendment; the earlier fraction is not shown. For Flie: schedules of part-time workers matter for time recording and the separate 'deviation register' rules (not in this source).","No executable rule; empty collections do not imply absence.","Starter jobs: art. 38 of the royal decree of 16 May 2003 inserted a rule allowing part-time work of at least half-time under a starter job contract combined with training (startbaanovereenkomst) to be set on a yearly basis, by derogation from art. 11bis, third paragraph. Whether that rule is still in force was not verified."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e33","e5","e20","e25"],"note":"Latest start among the parts the record uses: the flexi-job exception. Art. 2 of the Act of 16 November 2015, as replaced by the Act of 28 June 2026 (art. 5), and the PC 124 flexi-job agreement of 15 October 2026 both start on 1 July 2026. The one-tenth minimum in art. 11bis of the Employment Contracts Act applies since 1 June 2026 (Act of 18 May 2026, art. 5) and the rest of that article is older, so the main rule applied before 1 July 2026. Uncertain: art. 11bis also shows a marker with an undetermined start (Act of 26 July 1996, art. 40), and the archive does not show which words it concerns."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date for art. 11bis in the archived text. The PC 124 flexi-job agreement named in the exceptions expires on 30 June 2027 (e25). Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287

- inputSha256: `c850113067ad059a29a3691c5e5ac06e2ef3e5175d28cd0c7e5ed7d75d191f4a`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-5888d9675434a7b370962362 (cited), fps-employment-posting-sheet-pc124-en/p-fa9b2c03d4f202f9baf36b5f (cited), fps-employment-posting-sheet-pc124-en/p-e2eec1abb943ba98d0b5dc51 (context), cao-deposit-notice-2026-04-23/p-c4ed2da57cb0153f1f146da6 (context), cao-deposit-notice-2026-04-23/p-6d2c84fc3e7501fffe8a074b (cited), cao-deposit-notice-2026-04-23/p-304f2149250b39257009546a (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-7dc921eff98d1273d6002fc6 (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-4b47f5b037d39ffd79706ea4 (cited), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-4d730d0e1f06e8184c319173 (context), pc124-cao-2026-03-19-ready-mixed-amendment/p-fd76cd7cb0360c900aedb733 (cited), pc124-cao-2026-03-19-ready-mixed-amendment/p-a8b019ec8bb31274bada1a60 (cited), pc124-cao-2026-03-19-ready-mixed-amendment/p-aa493a0d36f8041619027106 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-cccc1acf11550cebf4167fb7 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-6780e0cfdd15b51e9c38671c (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-6b426d513abefead95579bc7 (context), collective-agreements-act-1968/p-7e368a41bca44b22b1a24544 (cited), collective-agreements-act-1968/p-a697d61c3b1144682431b98f (cited), collective-agreements-act-1968/p-37886b99f618efb80ac3e3f7 (context), collective-agreements-act-1968/p-3c6444b488166fbcc6140a58 (context), collective-agreements-act-1968/p-920f95048c6992602c4a3b16 (cited), collective-agreements-act-1968/p-2f84901b25f47bcff4ec264d (context), fps-employment-posting-sheet-pc124-en/p-67c76f2de85f22a2a95fbd7d (context), fps-employment-posting-sheet-pc124-fr/p-cf0392686f3f69cf4a84a08d (context), fps-employment-posting-sheet-pc124-fr/p-32a0d5a30f5087becd450d16 (cited), fps-employment-posting-sheet-pc124-fr/p-35fa68168764e509ddb298c8 (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-5fcc4da260a6cd6853dee24f (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-74bd948084b565bc505d5fc7 (cited), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-62b69b07b8d14c2f459bd7fd (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-acd2d8cfc34886f554f16d85 (cited), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-b86bbe7b0ce133f95547b41a (context), pc124-cao-2026-03-19-ready-mixed-amendment/p-68f439d28bc7cbd10352b8cb (context), pc124-cao-2026-03-19-ready-mixed-amendment/p-7992372b030b85a5940e165f (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-e6ec5df21883f33f8b677d52 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-7e4aa98d8a98db856e7a15cd (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-1e3abba3a25342132e80ac79 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-666ea0bd8932b84f56b5ad24 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-1704ad5484a9f18c80b6c444 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-7106f84ffa33bb2975393248 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-b6a8003232284f9638d4c1f6 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-a93bbef6228a10cf6903ad8f (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-d7cddc7fb9cd4e9e696565c1 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-4b770df28f2cecafbb0ed788 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-c4c4a49c2fcce1687a6241e7 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), collective-agreements-act-1968/p-a7c2d9a5af38a3a91bca6f70 (context), cao-deposit-notice-2026-04-23/p-4bb5229775520e720cd4d5be (cited), cao-deposit-notice-2026-04-23/p-aba2670475c88fdb75e3ad84 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-e0cfae2024fe9528ccc4df48 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287","kind":"financial","title":"PC 124 ready-mixed concrete (agreement 80435, art. 11): meal allowance of EUR 6.00 when working time plus availability time exceeds 9 hours and EUR 3.25 more above 11 hours, from 1 April 2026 (agreement 199091); EUR 5.5 and 2.75 in the generally binding 2006 text","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-fa9b2c03d4f202f9baf36b5f","quote":"Art. 11. A meal allowance of EUROS 6,00 is paid each time the working time combined with the"},{"id":"e2","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-6d2c84fc3e7501fffe8a074b","quote":"- Ondernemingen die stortklaar beton produceren en/of leveren"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-fa9b2c03d4f202f9baf36b5f","quote":"An additional meal allowance of EUROS 3,25 shall be paid, if the working time combined with the"},{"id":"e4","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-4b47f5b037d39ffd79706ea4","quote":"Artikel 11. Een maaltijdvergoeding van Eur 5,5"},{"id":"e5","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-4b47f5b037d39ffd79706ea4","quote":"Een bijkomende maaltijdvergoeding van Eur 2,75"},{"id":"e6","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-a8b019ec8bb31274bada1a60","quote":"montant de 6,00 € est accordée lorsque le"},{"id":"e7","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-a8b019ec8bb31274bada1a60","quote":"montant de 3,25 € est accordée lorsque le"},{"id":"e8","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-6780e0cfdd15b51e9c38671c","quote":"Art. 11. Een maaltijdvergoeding van 5,5 EUR wordt uitbetaald"},{"id":"e9","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-6780e0cfdd15b51e9c38671c","quote":"Een bijkomende maaltijdvergoeding van 2,75 EUR wordt uitbetaald,"},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"Art. 26. Van een in een paritair orgaan gesloten overeenkomst zijn de bedingen die verband houden met de individuele betrekkingen tussen werkgever en werknemer, bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde die behoren tot het ressort van het paritair orgaan en voor zover zijvallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald, tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen."},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"4. de geschreven individuele overeenkomst;"},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-920f95048c6992602c4a3b16","quote":"5. de niet algemeen verbindend verklaarde collectieve arbeidsovereenkomst, gesloten in een paritair orgaan, wanneer de werkgever, hoewel hij de overeenkomst niet ondertekend heeft of niet aangesloten is bij een organisatie die deze heeft ondertekend, behoort tot het ressort van het paritair orgaan waarin de overeenkomst is gesloten;"},{"id":"e13","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-5888d9675434a7b370962362","quote":"Amended by the CLA of 19 March 2026 (199091) (The binding force has been requested.)"},{"id":"e14","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-32a0d5a30f5087becd450d16","quote":"Modifié par la CCT du 19/03/2026 (199091) (La force obligatoire est demandée.)"},{"id":"e15","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-fa9b2c03d4f202f9baf36b5f","quote":"Art.17. This CLA comes into effect on 1 July 2006 and is concluded for an indefinite period"},{"id":"e16","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-74bd948084b565bc505d5fc7","quote":"in werking op 1 juli 2006."},{"id":"e17","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-acd2d8cfc34886f554f16d85","quote":"CAO van 22juni2006 CCT du 22 juin 2006"},{"id":"e18","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-fd76cd7cb0360c900aedb733","quote":"Artlkel 3. Vanaf 1 april 2026 worden de"},{"id":"e19","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-aa493a0d36f8041619027106","quote":"Artikel 4. Vanaf 1 april 2027 worden de"},{"id":"e20","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-7992372b030b85a5940e165f","quote":"entre en vigueur le 1er avril 2026. Elle a une"},{"id":"e21","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7e4aa98d8a98db856e7a15cd","quote":"18 MEI 2008. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e22","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7e4aa98d8a98db856e7a15cd","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2006,"},{"id":"e23","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-e6ec5df21883f33f8b677d52","quote":"BELGISCH STAATSBLAD — 03.07.2008 − Ed. 4 — MONITEUR BELGE"},{"id":"e24","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-1704ad5484a9f18c80b6c444","quote":"mer 80435/CO/124)"},{"id":"e25","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-a93bbef6228a10cf6903ad8f","quote":"een onbepaalde tijd. Zij treedt in werking op 1 juli 2006."},{"id":"e26","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-4b770df28f2cecafbb0ed788","quote":"van 22 juni 2006 betreffende de uitwerking van nieuwe arbeids-"},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e28","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e29","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e30","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"4. alle werknemers van een gebonden werkgever."},{"id":"e31","sourceId":"collective-agreements-act-1968","passageId":"p-7e368a41bca44b22b1a24544","quote":"Art. 25. Van een in een paritair orgaan gesloten overeenkomst wordt het onderwerp, de datum, de duur, de werkingssfeer en de plaats van neerlegging bekendgemaakt door een bericht in het Belgisch Staatsblad."},{"id":"e32","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid."},{"id":"e33","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-4bb5229775520e720cd4d5be","quote":"Inhoudstafel van 23 april 2026"},{"id":"e34","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-6d2c84fc3e7501fffe8a074b","quote":"- wijziging van overeenkomst nummer 080435 van 22/06/2006"},{"id":"e35","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-6d2c84fc3e7501fffe8a074b","quote":"- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur, behoudens andersluidende bepalingen"},{"id":"e36","sourceId":"cao-deposit-notice-2026-04-23","passageId":"p-6d2c84fc3e7501fffe8a074b","quote":"- registratienummer : 199091/CO/1240000."},{"id":"e37","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-aa493a0d36f8041619027106","quote":"montant de 6,50 € est accordée lorsque le"},{"id":"e38","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-aa493a0d36f8041619027106","quote":"montant de 3,75 € est accordée lorsque le"},{"id":"e39","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-b6a8003232284f9638d4c1f6","quote":"Art. 16. Bestaande akkoorden gesloten op het niveau van de Art. 16. Les accords d’entreprise existants qui comportent au moins\nondernemingen die globaal ten minste gelijkwaardige bepalingen globalement des dispositions équivalentes à celles de la présente\nbevatten als deze geregeld door deze overeenkomst, worden door deze convention collective de travail ne sont pas modifiés par la présente\novereenkomst niet gewijzigd. De geldigheidsduur van deze overeen- convention. La durée de validité de ces accords d’entreprise peut être\nkomsten kan verlengd worden tijdens de geldigheidsduur zoals prolongée pendant la période de validité définie à l’article 17.\nbepaald in artikel 17."}],"actor":{"text":"Employer of manual workers in an undertaking producing and/or supplying ready-mixed concrete (joint committee 124).","evidenceIds":["e1","e2"]},"action":{"text":"Pays a meal allowance each time working time plus availability time, rest excluded, exceeds 9 hours, and an additional meal allowance when it exceeds 11 hours: EUR 6.00 and EUR 3.25 under art. 11 as replaced from 1 April 2026 by agreement 199091; EUR 5.5 and EUR 2.75 in the 2006 text, which is generally binding.","evidenceIds":["e1","e3","e4","e5","e6","e7","e8","e9"]},"exceptions":[{"text":"Amended meal allowance (agreement 199091) for an employer not bound under art. 19 of the Act of 5 December 1968: it does not bind the employer towards a worker whose individual employment contract contains, in writing, a clause contrary to the agreement (art. 26). For that worker the generally binding art. 11 of agreement 80435 (EUR 5.5 and EUR 2.75) remains the minimum. Whether a given contract contains such a clause is a company fact.","evidenceIds":["e10","e11","e12","e8","e9"]},{"text":"Existing company agreements that, taken as a whole, contain provisions at least equivalent to those of agreement 80435 are not changed by it, and their validity can be extended while agreement 80435 is in force (art. 16 of the generally binding text). For such a company the allowance follows from the company agreement. The equivalence is judged on the whole agreement, not on the meal allowance alone; whether a company has such an agreement is a company fact. Agreement 80435 does not say how art. 16 works with the amounts raised by agreement 199091.","evidenceIds":["e39"]}],"timing":[{"text":"Agreement 80435 (dated 22 June 2006 in its own text) is in force from 1 July 2006 for an indefinite period. Agreement 199091 of 19 March 2026, in force from 1 April 2026, raises the two amounts of art. 11 by EUR 0.50 from 1 April 2026 (art. 3: EUR 6.00 and 3.25) and again from 1 April 2027 (art. 4: EUR 6.50 and 3.75). The sheet says binding force has been requested for 199091.","evidenceIds":["e13","e14","e15","e16","e17","e18","e19","e20"]},{"text":"Binding force: agreement 80435/CO/124 was made generally binding by the royal decree of 18 May 2008 (Gazette of 3 July 2008, fourth edition), which dates the agreement 26 June 2006 and reproduces it as annex, with art. 11 at EUR 5.5 and EUR 2.75. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2006, more than a year before 3 July 2008, so it binds generally from 3 July 2007 at the earliest. The royal decree of 13 June 2010 that binds the amending agreement 96323 dates the same agreement 22 June 2006.","evidenceIds":["e21","e22","e23","e24","e25","e8","e9","e26","e27","e28"]},{"text":"Binding force of agreement 199091: no royal decree declaring it generally binding is archived (the posting sheet says binding force has been requested; FOD WASO showed no decree on 9 December 2026). Under art. 19 of the Act of 5 December 1968 it binds, from its entry into force on 1 April 2026, the signatory organisations, the employers that are members of them, and all workers of a bound employer. Under art. 26, its clauses on individual relations between employer and worker (the art. 11 meal allowance is read here as such a clause) also bind all other employers and workers within the joint committee's jurisdiction and the agreement's scope (undertakings producing and/or supplying ready-mixed concrete), unless the individual employment contract contains a contrary written clause; this applies fifteen days after the Gazette notice of art. 25. The notice listing agreement 199091 is in the Gazette of 23 April 2026, so this effect starts fifteen days after that publication (8 May 2026 on this reader's count). This supplementary effect is not general binding force: in the hierarchy of art. 51 such an agreement ranks after the written individual agreement. The 2027 amounts (EUR 6.50 and 3.75, art. 4) follow the same rules from 1 April 2027. A later binding royal decree could take effect up to one year before its publication (art. 32).","evidenceIds":["e13","e14","e20","e29","e30","e31","e10","e32","e33","e2","e34","e35","e36","e12","e11","e27","e28"]}],"quantities":[{"text":"Meal allowance: EUR 5.5 and 2.75 in the 2006 text; EUR 6.00 and 3.25 from 1 April 2026; EUR 6.50 and 3.75 from 1 April 2027.","evidenceIds":["e4","e5","e6","e7","e37","e38"]}],"limitations":["Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Ready-mixed concrete CLA 80435, amended by CLA of 8 October 2009 (96323), as summarised on the sheet, which dates 80435 '26 June 2006' in both languages; the agreement itself and the 2026 amendment say 22 June 2006; applies to manual workers of companies producing and/or supplying ready-mixed concrete and their employers.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Text update 2026-12-08 (second): agreement 96323/CO/124 of 8 October 2009 (pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment) is now archived and was read. It does not touch the subject of this proposition: it replaces arts. 3 and 4 of 80435 (start time and working time), inserts arts. 4bis and 4ter (compensatory rest) and adds § 5 to art. 7, from 1 October 2009. Arts. 10 and 11 are not changed by it, so the meal allowance stayed at EUR 5.5 and 2.75 under the archived texts until agreement 199091; no claim changed. Still open: as before, no binding royal decree for 199091; the binding royal decrees for 80435 and 96323 are not in the copies; other amendments between 2009 and 2026 were not searched for.","Split on 23 December 2026 from lk-c04b75c5-817c-4236-9627-4ad593b13db5; this record states only the meal allowance of art. 11.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"CAO","relationships":[{"type":"SPLIT_FROM","target":"lk-c04b75c5-817c-4236-9627-4ad593b13db5","evidenceIds":["e1"],"note":"Atomic successor: the meal allowance of art. 11."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e18","e20","e6","e7"],"note":"Start of the amounts EUR 6.00 and EUR 3.25 (art. 3 of the agreement of 19 March 2026, 199091), for the signatory organisations and their member employers. The amounts of the 2006 agreement (EUR 5.5 and 2.75) applied before and remain the generally binding ones. No royal decree making agreement 199091 generally binding is archived. Other employers are bound under art. 26 of the Act of 5 December 1968 only fifteen days after the Gazette notice of 23 April 2026 (8 May 2026 on the record's count), unless the written individual contract says otherwise."},"applicationUntil":{"status":"UNKNOWN","note":"Agreement 199091 is concluded for an indefinite period, but its art. 4 raises the amounts to EUR 6.50 and EUR 3.75 from 1 April 2027 (e19), so EUR 6.00 and EUR 3.25 hold until 31 March 2027. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d

- inputSha256: `be064e51349516d80fa0a8e3efa6b0b94d9b44caf1cc9d17e2f1e99103d264a8`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-d2868f06c25eb3f900be961d (context), fps-employment-posting-sheet-pc124-en/p-f713545b5b1871805a26fa26 (cited), fps-employment-posting-sheet-pc124-en/p-f7e1aa2f4aacb1961feeb337 (context), pc124-cao-2014-06-12-worker-categories/p-3e7cdf1ddc1ea52ae0cf3913 (context), pc124-cao-2014-06-12-worker-categories/p-f7c24ccf32523a0794b6c081 (cited), pc124-cao-2014-06-12-worker-categories/p-0b3f3f55c4cf977d0fece055 (context), pc124-worker-categories-cao-binding-2015-04-10/p-b99871078c21f47b7dc24b1d (context), pc124-worker-categories-cao-binding-2015-04-10/p-0fc211e347dba439be36ab2a (cited), pc124-worker-categories-cao-binding-2015-04-10/p-4962b864d41cbe12267d8ccc (cited), fps-employment-posting-sheet-pc124-en/p-0f121f79560c13055d43ef34 (cited), fps-employment-posting-sheet-pc124-en/p-5de34b6f9f8ab9ab550d87ac (context), pc124-cao-2014-06-12-worker-categories/p-4450e199c96195c8fbfb7918 (context), pc124-cao-2014-06-12-worker-categories/p-217e707b42c30b48cca0c5cc (cited), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-worker-categories-cao-binding-2015-04-10/p-58984f4370748d1aac169c9d (cited), pc124-worker-categories-cao-binding-2015-04-10/p-3dfae0d117c38193d269bd3f (cited), pc124-worker-categories-cao-binding-2015-04-10/p-bcf32a6264ab20ddcd18d31a (cited), pc124-worker-categories-cao-binding-2015-04-10/p-7947a0d752725f55200be318 (context), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-b80b0175dcfeb138466ecbfc (context), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-7f56deffafe90406ae35edb6 (cited), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-f966896ab3450af27f52254d (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-1422bea9150c247e10453058 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-d5274df2ba7ffa17e903f607 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-aa3f24ea4fc3ae1b631f8777 (context), pc124-worker-categories-cao-binding-2015-04-10/p-b9e32635c48d9dbfaa44adcd (context), pc124-worker-categories-cao-binding-2015-04-10/p-7f1d17a2c7c0ae515dcf59c8 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-f0d4151a0fc2f7ae704f606d (context), pc124-worker-categories-cao-binding-2015-04-10/p-b256d3d1dc83811d2733949d (context), pc124-worker-categories-cao-binding-2015-04-10/p-e66567acab60cdc8a8565a3b (cited), pc124-worker-categories-cao-binding-2015-04-10/p-ae9af0b546140dc8994fe9d5 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-66cde40cb009c8bfec8c7e1c (context), pc124-worker-categories-cao-binding-2015-04-10/p-0f1e3e103e7956f293c9072e (cited), pc124-worker-categories-cao-binding-2015-04-10/p-6707a7a4d48794e1501d1322 (context), pc124-worker-categories-cao-binding-2015-04-10/p-3026227a0bdd2e02567efd58 (context), pc124-worker-categories-cao-binding-2015-04-10/p-940480ddfdeba0f123422c75 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-2064c8990f5f888ef1f485aa (context), pc124-dredging-binding-royal-decree-2014-02-21/p-1ec3a6c108d4c166b9866019 (context), pc124-dredging-binding-royal-decree-2014-02-21/p-c7221b6ba3eed084566aa24e (cited), pc124-dredging-binding-royal-decree-2014-02-21/p-e1bce366edea9824e1ae2bd4 (context), pc124-cao-2009-05-14-part-time-compulsory-education-pay/p-cf9c0910472b7c63962a01a3 (context), pc124-cao-2009-05-14-part-time-compulsory-education-pay/p-1ca7cbf361873acda07795a8 (cited), pc124-cao-2009-05-14-part-time-compulsory-education-pay/p-c4611eb99ff4ddd8378cf1d2 (context), pc124-dredging-binding-royal-decree-2014-02-21/p-3c723680a539f7f1bf3f34d1 (context), pc124-dredging-binding-royal-decree-2014-02-21/p-2109e81955699d9c951b60e1 (cited), pc124-dredging-binding-royal-decree-2014-02-21/p-51baf6717d5dbd4c165b16f4 (cited), pc124-cao-2009-05-14-part-time-compulsory-education-pay-binding-royal-decree-2010-04-28/p-8eab2e664b6b56aec7798a34 (context), pc124-cao-2009-05-14-part-time-compulsory-education-pay-binding-royal-decree-2010-04-28/p-7a49de0b1dddad44fb83095d (cited), pc124-cao-2009-05-14-part-time-compulsory-education-pay-binding-royal-decree-2010-04-28/p-aa0c34b9c52d03e3019b71be (cited), pc124-cao-2009-05-14-part-time-compulsory-education-pay-binding-royal-decree-2010-04-28/p-a87b3bd30f86edebb8543d79 (context), pc124-dredging-binding-royal-decree-2014-02-21/p-529eb1e5026491ad1fa4269b (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-7ed1494b280638212ee21ad5 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-4f2e07555a145042635f2497 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-edac956af605e33e22b2572b (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-db02e47b4ea6e71e7522cf8d (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-e179d7d73ca70c0243586f34 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d","kind":"obligation","title":"PC 124 worker categories (agreement 123570, art. 12): only the employer assesses the degree of professionalism of each worker he employs and sets the corresponding wage on the basis of the scale, within the categories and minimum wages that the agreement itself fixes for certain workers, binding from 1 July 2014","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-f713545b5b1871805a26fa26","quote":"Art. 12. Only the employer shall assess the degree of professionalism of each worker he employs. The"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-f713545b5b1871805a26fa26","quote":"employer shall also determine the corresponding wages on the basis of the scale of the control"},{"id":"e3","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-f7c24ccf32523a0794b6c081","quote":"Article 12. Il appartient au seul employeur d'appré-"},{"id":"e4","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-0fc211e347dba439be36ab2a","quote":"Art. 12. Alleen de werkgever oordeelt de graad van beroepsbekwaam-"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-0f121f79560c13055d43ef34","quote":"Art.15. This CLA comes into effect on 1 July 2014 and is concluded for an indefinite period."},{"id":"e6","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-217e707b42c30b48cca0c5cc","quote":"Artikel 15. Deze CAO treedt in werking op 1 juli 2014"},{"id":"e7","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e8","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e9","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e10","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e11","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e14","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-3dfae0d117c38193d269bd3f","quote":"deze arbeiders evalueert de werkgever uiterlijk na 9 maanden de graad"},{"id":"e15","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-bcf32a6264ab20ddcd18d31a","quote":"bedraagt hun loon minimaal dat van categorie II. Binnen een periode"},{"id":"e16","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-bcf32a6264ab20ddcd18d31a","quote":"categorie II A (zelfde werkgever). Naar het oordeel van de werkgever"},{"id":"e17","sourceId":"pc124-worker-categories-amendment-cao-binding-2020-06-22","passageId":"p-7f56deffafe90406ae35edb6","quote":"individuele beroepsopleiding"},{"id":"e18","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"halen, gaan na 1 jaar automatisch over naar categorie II A."},{"id":"e19","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7f1d17a2c7c0ae515dcf59c8","quote":"De chauffeurs van bedrijfsvoertuigen met een laad- vermogen van"},{"id":"e20","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7f1d17a2c7c0ae515dcf59c8","quote":"zoals bedoeld in artikel 6 beschouwd als arbeiders van de catego-"},{"id":"e21","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e66567acab60cdc8a8565a3b","quote":"van 18 ton en meer worden gelijkgesteld met arbeiders van de"},{"id":"e22","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-ae9af0b546140dc8994fe9d5","quote":"50 PK, het loon van de arbeider van categorie IV te krijgen, als zij"},{"id":"e23","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-ae9af0b546140dc8994fe9d5","quote":"minstens twee jaar praktijk hebben (de praktijkperiode wordt tot één"},{"id":"e24","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-0f1e3e103e7956f293c9072e","quote":"Worden eveneens beschouwd als arbeiders van de categorie IV :"},{"id":"e25","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-940480ddfdeba0f123422c75","quote":"worden beloond aan het niveau dat tegenover hun kwalificatie staat :"},{"id":"e26","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-4962b864d41cbe12267d8ccc","quote":"20 pct. hoger ligt dan het loon van de arbeider van de categorie IV."},{"id":"e27","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-84506925f001df52996d2eb0","quote":"De ploegbaas heeft recht op een uurloon dat ten minste 10 pct. hoger"},{"id":"e28","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-58984f4370748d1aac169c9d","quote":"Art. 3. Een aanvullende overeenkomst regelt bepaalde arbeidsvoor-"},{"id":"e29","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-c7221b6ba3eed084566aa24e","quote":"Het loon van de arbeiders wordt als volgt vastgesteld :"},{"id":"e30","sourceId":"pc124-cao-2009-05-14-part-time-compulsory-education-pay","passageId":"p-1ca7cbf361873acda07795a8","quote":"arbeiders onderworpen aan de deeltijdse leerplicht"},{"id":"e31","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-2109e81955699d9c951b60e1","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 13 juni 2013"},{"id":"e32","sourceId":"pc124-cao-2009-05-14-part-time-compulsory-education-pay-binding-royal-decree-2010-04-28","passageId":"p-7a49de0b1dddad44fb83095d","quote":"overgenomen collectieve arbeidsovereenkomst van 14 mei 2009"},{"id":"e33","sourceId":"pc124-cao-2009-05-14-part-time-compulsory-education-pay-binding-royal-decree-2010-04-28","passageId":"p-aa0c34b9c52d03e3019b71be","quote":"Gegeven te Brussel, 28 april 2010."},{"id":"e34","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-51baf6717d5dbd4c165b16f4","quote":"Gegeven te Brussel, 21 februari 2014."},{"id":"e35","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-4f2e07555a145042635f2497","quote":"1 december 2021"},{"id":"e36","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-db02e47b4ea6e71e7522cf8d","quote":"BELGISCH STAATSBLAD — 22.12.2022 — MONITEUR BELGE"}],"actor":{"text":"Employer of PC 124 manual workers.","evidenceIds":["e1","e4"]},"action":{"text":"Only the employer assesses the degree of professionalism of each worker he employs and sets the corresponding wage on the basis of the scale of the agreement. This assessment stays within the category rules of the same agreement: for some workers it fixes the category or a minimum wage whatever the employer's assessment (see the exceptions).","evidenceIds":["e1","e2","e3","e4","e15","e16","e22","e23"]},"exceptions":[{"text":"Starters (arts. 4 to 6): a starter without a construction diploma after full-time education, or after industrial apprenticeship or alternating construction training, is evaluated after 9 months at the latest and, if the evaluation is positive, gets at least the category I A wage (lk-cb7e2891-6887-4608-8c4d-09d70f2db3af). A starter with such a diploma, and a worker recruited after an individual vocational training (IBO, FPIe, PFI, IBU), gets at least the category II wage after 6 months and moves to category II A within at most 24 months with the same employer (lk-8c17c6ec-6ecd-452f-be3b-7c299b071967). Asbestos workers move up under a fixed scheme (lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25).","evidenceIds":["e14","e15","e16","e17","e18"]},{"text":"Functions with a fixed category or wage: drivers of commercial vehicles under 18 tonnes payload, and the art. 6 workers of marble and stone-cutting firms, are category II A (art. 7); drivers of vehicles of 18 tonnes payload or more, and other lorry drivers with at least 3 years' experience, are category III, unless art. 9 or 11 puts them in category IV (art. 8; lk-ef249b10-115b-424c-9502-a48d47669865). Operators of the machines listed in art. 9, where these develop at least 50 HP, must get the category IV wage once they have two years' practice (one year after a recognised course; lk-d8834d9f-1065-4251-bc28-88b037e5f2a0), and art. 9 also places listed trades, such as furnace masons, in category IV. Tasks in ready-mixed concrete are paid at the level listed in art. 11 (lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44).","evidenceIds":["e19","e20","e21","e22","e23","e24","e25"]},{"text":"Foremen and team leaders: a foreman who proves the professional ability and does the job gets at least 20% above the category IV wage (art. 13; lk-27d24a82-b8a7-42bf-b30d-ad16d5dae8c0). A team leader gets at least 10% above the wage of his own qualification, or of the highest-qualified member of the team (art. 14; lk-510c865b-c1e9-480f-b076-0cf8d9f5900f).","evidenceIds":["e26","e27"]},{"text":"Other agreements fix the wage for particular groups: dredging firms pay by listed function (agreement 116029/CO/124 of 13 June 2013, art. 4, generally binding by the royal decree of 21 February 2014), and for workers still subject to part-time compulsory schooling the minimum wage is a percentage of the category I wage by age, from 54% at 15 to 100% at 18 (agreement 93292/CO/124 of 14 May 2009, art. 2, generally binding by the royal decree of 28 April 2010).","evidenceIds":["e28","e29","e30","e31","e32","e33","e34"]}],"timing":[{"text":"Job classification agreement in effect from 1 July 2014 for an indefinite period.","evidenceIds":["e5","e6"]},{"text":"Binding force: agreement 123570/CO/124 was made generally binding by the royal decree of 10 April 2015 (Gazette of 29 April 2015), which reproduces the agreement as annex, art. 12 included. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication: 123570 therefore binds generally from its start on 1 July 2014 (this reader's application of art. 32).","evidenceIds":["e7","e8","e9","e10","e11","e4","e12","e13"]}],"limitations":["Split from lk-123d339b-82fa-437d-aedb-84ce656e4e37 (improvement of the review package lp-c4307d20e1e561083232f4e0). The original record held the art. 11 task list, art. 11bis and art. 12 of the PC 124 worker-categories agreement as one bundle; it stays unchanged as history and its review binds only that original.","Primary source: the agreement of 12 June 2014 on worker categories (123570/CO/124, source pc124-cao-2014-06-12-worker-categories), made generally binding by the royal decree of 10 April 2015 (Gazette of 29 April 2015, source pc124-worker-categories-cao-binding-2015-04-10, which reproduces the agreement as annex), and, for art. 11bis, the amending agreement 172483/CO/124 and its binding decree of 14 October 2022 (Gazette of 22 December 2022). The FPS Employment posting sheets (guidance, not law) are secondary context only.","Under art. 32 of the Act of 5 December 1968 the effective dates of general binding force are this reader's application of the Act to the dates in the decrees, for the reviewer to confirm. No amendment of the agreement after agreement 172483/CO/124 of 20 January 2022 was found in the archive. Research proposition only: not legal advice, no executable rule; empty arrays do not establish the absence of further conditions or exceptions.","The record states that the employer alone assesses and sets the wage; it does not state how disputes about the assessment are handled (not addressed in the cited passages).","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-123d339b-82fa-437d-aedb-84ce656e4e37","evidenceIds":["e1","e2","e3","e4"],"note":"Atomic successor for the art. 12 competence rule (only the employer assesses professionalism and sets the wage)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-12-22","evidenceIds":["e35","e36","e12","e13","e11"],"note":"Latest start of the parts stated: the fixed scheme for asbestos workers in art. 6. Agreement 172483 starts on 1 December 2021, but its royal decree was published on 22 December 2022 and, under art. 32 of the Act of 5 December 1968, reaches back at most one year. The main rule of art. 12 of agreement 123570 is older and applies since 1 July 2014; the amendments of 2019, 2020 and 2021-2022 do not change it."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e

- inputSha256: `bea22667762179dbe496544b328f2d76a2fd84cb725c0a7cc6b6d4704ee591d3`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-22b95f25081e7fc30208f2da (cited), fps-employment-posting-sheet-pc124-en/p-6f195a710def9d1c0ab605dd (cited), fps-employment-posting-sheet-pc124-en/p-3c1444c69cc4a3119acd70e8 (cited), fps-employment-posting-sheet-pc124-fr/p-564f3c452a33c68f9761aa2c (context), fps-employment-posting-sheet-pc124-fr/p-b2d961c6fef18176a4f06daa (cited), fps-employment-posting-sheet-pc124-fr/p-2e11a8c0aefc76448c6aa7ae (context), fps-employment-posting-sheet-pc124-en/p-9a5c92581bc185db0efa7d86 (context), royal-decree-213-1983/p-14076ff1293f4eedae72d238 (context), royal-decree-213-1983/p-20dca576856104e5d0c74265 (cited), royal-decree-213-1983/p-e9fbc1d0454f447ff2b0bcef (context), fps-employment-posting-sheet-pc124-en/p-64807aaa6661ed3ad0e1451c (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (context), labour-act-1971/p-fdb0b025ce4eb15762f41169 (cited), labour-act-1971/p-5159e3ed5a47f964ed97d39d (cited), labour-act-1971/p-267d9e455235e379c9137f5f (cited), labour-act-1971/p-d4ab5a3e7943bd6840216d67 (context), royal-decree-213-1983/p-260db1982738258eb4f75030 (context), royal-decree-213-1983/p-5ba80df940dd8236e42b830c (cited), royal-decree-213-1983/p-6db6d9cfe8a30502780155aa (context), labour-act-1971/p-5da024104fd972fcea367939 (context), labour-act-1971/p-cfefbe4c84cc587e828a584e (cited), labour-act-1971/p-203d21970c6b22301ebedd20 (context), labour-act-1971/p-0eee8e198ce7f5e34d6a54a9 (context), labour-act-1971/p-1457fc4996abf1e76d9c1b92 (cited), labour-act-1971/p-334bcb8a1bdca3ad7ce53505 (context), labour-act-1971/p-556855eba5bccfe33a59db75 (cited), labour-act-1971/p-18982cf9c145b3edc33bfa04 (context), labour-act-1971/p-cc64248a0e5facaae025e8a0 (context), labour-act-1971/p-9489352f5707f2246a382bf7 (cited), labour-act-1971/p-ad623f544f59068205dde56b (context), labour-act-1971/p-46e096d631cc5f1c5a58fbb5 (context), labour-act-1971/p-02f08231cffd1fe35e64f302 (cited), pc124-cao-2011-07-01-working-time-organisation/p-914bbe914c8d0e05377b1a87 (context), pc124-cao-2011-07-01-working-time-organisation/p-919eccf3fff6dcfeb8e4deb9 (cited), pc124-cao-2011-07-01-working-time-organisation/p-09e1be44690f30373df69aa8 (context), pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10/p-b2ac88b994944e972242086f (context), pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10/p-1ca1c7aaf755574267429a59 (cited), pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10/p-5daf6a29bdcac9f6052b4145 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e","kind":"obligation","title":"PC 124 (royal decree no. 213, art. 7 § 1): up to 180 extra hours a year in summer or peak periods, max 1h30 a day at normal pay, with compensatory rest or a 20% supplement at the worker's choice; not for young workers (Labour Act, art. 31), nor as overtime for pregnant or breastfeeding employees (art. 44); at most 11 hours a day and 50 hours a week in all (art. 27)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-6f195a710def9d1c0ab605dd","quote":"Art. 7. § 1. In companies, the working time limits laid down by art.19 of the Labour Act of 16/03/1971,"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-6f195a710def9d1c0ab605dd","quote":"may be exceeded by 180 hours per calendar year during the summer period or a period of intense"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-6f195a710def9d1c0ab605dd","quote":"activity, to the extent of up to 1 hour and 30 minutes per day, paid at the normal wage."},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-6f195a710def9d1c0ab605dd","quote":"For each additional hour compensatory rest days may be allocated or a wage supplement of 20% may"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-6f195a710def9d1c0ab605dd","quote":"In the absence of choice referred to in the preceding paragraph before the end of the payment period,"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-6f195a710def9d1c0ab605dd","quote":"following the period in which the limits were exceeded, in proportion to one day of rest per 8 additional"},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-b2d961c6fef18176a4f06daa","quote":"du 16/03/1971 sur le travail peuvent être dépassées à concurrence de 180 heures par année civile"},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-22b95f25081e7fc30208f2da","quote":"R.D.213 on working in companies governed by the JBC 124 (R.D. 26/09/1983 – B.O.G. 07/10/1983)"},{"id":"e9","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"Voor de eerste 130 uren van de in het eerste lid bedoelde overschrijding van de grenzen van de arbeidsduur dient de werkgever vooraf het akkoord van de meerderheid van de vakbondsafvaardiging te verkrijgen. Bij ontstentenis van een vakbondsafvaardiging wordt de voorzitter van het paritair"},{"id":"e10","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"Voor de 50 uren die bovenop de eerste 130 uren bedoeld in het vorig lid gepresteerd worden, dienen de bepalingen van paragraaf 2, vierde tot zesde lid, te worden nageleefd."},{"id":"e11","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"Het aantal uren gepresteerd op zaterdag komt in mindering van het aantal uren bepaald in"},{"id":"e12","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-3c1444c69cc4a3119acd70e8","quote":"compensatory rest. The number of hours worked on Saturday shall be deducted of the number of\nhours specified in § 1, 1st paragraph."},{"id":"e13","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"<W 2021-12-12/11, art. 2, 015; Inwerkingtreding : 20-01-2022>"},{"id":"e14","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"<W 2010-04-28/01, art. 113, 012; Inwerkingtreding : 20-05-2010>"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De arbeidsduur voor jeugdige werknemers mag niet meer bedragen dan acht uren per dag en veertig uren per week."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De Koning kan op eensluidend advies van het paritair orgaan bedoeld in artikel 47, een hogere dagelijkse en wekelijkse grens vaststellen tot een maximum van tien uren per dag en vijftig uren per week bij toepassing van artikel 26."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"<W 1995-03-21/32, art. 7, 012; Inwerkingtreding : 01-05-1995>"},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26."},{"id":"e21","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"kunnen de grenzen van de arbeidsduur, vastgesteld bij artikel 19 van de arbeidswet van 16 maart 1971, overschreden worden"},{"id":"e22","sourceId":"royal-decree-213-1983","passageId":"p-5ba80df940dd8236e42b830c","quote":"Dit besluit is van toepassing op de werkgevers die onder het paritair comité voor het bouwbedrijf ressorteren en op de werklieden door hen tewerkgesteld."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-cfefbe4c84cc587e828a584e","quote":"Zwangere werkneemsters mogen geen overwerk in de zin van artikel 29, § 2, verrichten."},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-1457fc4996abf1e76d9c1b92","quote":"arbeid verricht boven 9 uren per dag of 40 uren per week of boven de lagere grenzen vastgesteld overeenkomstig artikel 28."},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-1457fc4996abf1e76d9c1b92","quote":"niet als overwerk aangemerkt."},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-556855eba5bccfe33a59db75","quote":"zijn van toepassing op de zwangere werkneemsters, van zodra zij hun werkgever op de hoogte hebben gebracht van hun toestand."},{"id":"e27","sourceId":"labour-act-1971","passageId":"p-556855eba5bccfe33a59db75","quote":"De bepalingen van de artikelen 42, 43, 43bis en 44 zijn van toepassing op de werkneemsters tijdens de lactatie, van zodra zij hun werkgever op de hoogte hebben gebracht van hun toestand."},{"id":"e28","sourceId":"labour-act-1971","passageId":"p-9489352f5707f2246a382bf7","quote":"wordt als arbeidsduur beschouwd."},{"id":"e29","sourceId":"labour-act-1971","passageId":"p-9489352f5707f2246a382bf7","quote":"die nog onderworpen is aan de deeltijdse leerplicht"},{"id":"e30","sourceId":"labour-act-1971","passageId":"p-fdb0b025ce4eb15762f41169","quote":"de tijd gedurende welke de jeugdige werknemer ter beschikking is van één of meer werkgevers."},{"id":"e31","sourceId":"labour-act-1971","passageId":"p-02f08231cffd1fe35e64f302","quote":"mag de arbeidsduur nooit meer dan elf uren per dag noch vijftig uren per week overschrijden, zelfs niet bij de gelijktijdige toepassing van verschillende bepalingen."},{"id":"e32","sourceId":"pc124-cao-2011-07-01-working-time-organisation","passageId":"p-919eccf3fff6dcfeb8e4deb9","quote":"\"De invoering van deze arbeidsregeling is afhankelijk"},{"id":"e33","sourceId":"pc124-cao-2011-07-01-working-time-organisation","passageId":"p-919eccf3fff6dcfeb8e4deb9","quote":"van het naleven van de toepassingsmodaliteiten"},{"id":"e34","sourceId":"pc124-cao-2011-07-01-working-time-organisation","passageId":"p-919eccf3fff6dcfeb8e4deb9","quote":"zoals de vrijwilligheid voor de werknemer, de"},{"id":"e35","sourceId":"pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10","passageId":"p-1ca1c7aaf755574267429a59","quote":"overgenomen collectieve arbeidsovereenkomst van 1 juli 2011, gesloten"},{"id":"e36","sourceId":"labour-act-1971","passageId":"p-1457fc4996abf1e76d9c1b92","quote":"(2)<W 2022-10-03/06, art. 9, 047; Inwerkingtreding : 20-11-2022>"}],"actor":{"text":"PC 124 companies and the manual workers they employ (royal decree no. 213 of 26 September 1983, art. 1; for young workers and for pregnant or breastfeeding employees, see the exceptions).","evidenceIds":["e1","e8","e22"]},"action":{"text":"May exceed the Labour Act article 19 limits by up to 180 hours per calendar year during summer or a period of intense activity, at most 1 hour 30 minutes per day, paid at the normal wage, subject to the conditions and exceptions below.","evidenceIds":["e1","e2","e3","e7"]},"conditions":[{"text":"For each extra hour the worker chooses, before the end of the pay period, compensatory rest days or a 20% wage supplement; without a choice, rest days are granted.","evidenceIds":["e4","e5"]},{"text":"Not shown on the posting sheet, but in the archived consolidated text of royal decree no. 213, art. 7 § 1 (legislation): for the first 130 hours the employer must first obtain the agreement of the majority of the union delegation (without a union delegation, the chairman of the joint committee is informed); for the 50 hours above the first 130, the rules of § 2, fourth to sixth paragraphs (union-delegation agreement or accession protocol, as for Saturday work) must be followed.","evidenceIds":["e9","e10"]},{"text":"The general ceiling of art. 27, § 1, of the Labour Act stays: working time may never exceed eleven hours a day or fifty hours a week, even when several provisions apply at the same time, for example the extra hours together with Saturday work under art. 7, § 2. The exceptions of art. 27 are in lk-c72c620b-67d4-4732-90b2-9849d7377dd4.","evidenceIds":["e31"]},{"text":"Full-time workers in undertakings with a union delegation: the PC 124 agreement of 22 December 2005 on working time (art. 10, § 2, as supplemented by the agreement of 1 July 2011, generally binding) makes the introduction of the regime depend on conditions such as the worker's voluntary participation. That agreement was written for an earlier text of art. 7; see lk-afc888a5-90d9-47d0-b5c3-f628d8bf37a7.","evidenceIds":["e32","e33","e34","e35"]}],"exceptions":[{"text":"Young workers (art. 2 of the Labour Act: minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; the King may make the youth provisions applicable to workers aged 18 to 21) have their own limit in chapter III, section 3, of the Labour Act: at most eight hours a day and forty hours a week. The King may set a higher daily and weekly limit, up to ten hours a day and fifty hours a week, only where art. 26 applies (art. 31, in this wording since 1 May 1995; see lk-70c8b821-a27d-49c7-8788-86fe44aad10c), and they may do overtime only in the cases of art. 26 (art. 32, § 1). Art. 7, § 1, lets only the limits of art. 19 be exceeded, so the extra hours cannot be used for them. Their working time is the time at the disposal of one or more employers (art. 30, 3°). For a young worker still subject to part-time compulsory schooling, time spent in education with a reduced curriculum, or in training recognised for meeting compulsory schooling, also counts as working time (art. 19bis).","evidenceIds":["e15","e16","e17","e18","e19","e20","e21","e30","e29","e28"]},{"text":"Pregnant employees may not work overtime within the meaning of art. 29, § 2 of the Labour Act (art. 44): no work above nine hours a day or 40 hours a week, or above the lower limits set under art. 28. Work that keeps to the conditions and limits of a schedule under arts. 20, 20bis, 20bis/1, 20ter, 20quater, 22, 1° and 2°, or 23 is not overtime; art. 7 of royal decree no. 213 is not in that list. The ban applies once the employee has informed the employer of her condition, and in the same way to an employee during breastfeeding (art. 41bis). The 180 hours of art. 7, § 1, therefore do not allow overtime for them.","evidenceIds":["e23","e24","e25","e26","e27"]}],"timing":[{"text":"Rest days are agreed within twelve months after the period in which the limits were exceeded, one day per 8 extra hours; the extra hours are then paid when the rest is taken.","evidenceIds":["e6"]},{"text":"The current wording of art. 7 § 1 (the 'up to 1 hour 30 minutes a day' proportion and the twelve-month window for rest days) results from the Act of 12 December 2021, in force 20 January 2022, according to the Justel footnote; the 180 hours and the 130 + 50 hour procedure come from the Act of 28 April 2010, in force 20 May 2010.","evidenceIds":["e13","e14"]}],"quantities":[{"text":"180 h/year; 1 h 30 min/day; 20%; 1 rest day per 8 hours. For young workers at most 8 hours a day and 40 hours a week (Labour Act, art. 31). Pregnant and breastfeeding employees: no overtime (art. 44). Overall ceiling: 11 hours a day and 50 hours a week in all (art. 27, § 1).","evidenceIds":["e2","e3","e4","e6","e17","e23","e31"]},{"text":"The 180 hours are a shared quota: hours worked on Saturday under art. 7 § 2 (up to 96 hours per calendar year per worker, a separate derogation) are deducted from the 180 hours of § 1, first paragraph, so the hours still available under § 1 are 180 minus the Saturday hours already worked in that calendar year.","evidenceIds":["e11","e12"]}],"limitations":["Research package rq-0853f8fa53cce28e580ed95798aeb8c8 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-22b95f25081e7fc30208f2da, p-b2d961c6fef18176a4f06daa.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Royal decree no. 213 (amended by Acts of 28 April 2010, 23 April 2015 and 12 December 2021) is legislation; this is the sheet's summary. Read the decree itself. FR p-b2d961c6fef18176a4f06daa (RD 213 art. 7 § 1) and EN header passage p-22b95f25081e7fc30208f2da are context outside the packages.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","The posting sheet (EN and FR) leaves out the prior union-delegation agreement for the first 130 hours and the procedure for the further 50 hours; both are taken from the archived Justel text of royal decree no. 213, art. 7 § 1, fifth and sixth paragraphs. The version date of that consolidated text was not checked.","The in-force dates of the current § 1 wording are those of the Justel footnotes. The 20 May 2010 date is the footnote of the inserted 180-hour and 130 + 50-hour text in the same passage.","That art. 7, § 1, does not raise the limit of young workers is read from its words, which name only art. 19 of the Labour Act; the decree does not mention young workers. Whether a royal decree sets a higher limit for young workers under art. 31 was not checked."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-20","evidenceIds":["e36","e13"],"note":"Latest start among the parts the record uses: the list of schedules that are not overtime in art. 29, § 2, of the Labour Act, whose present wording (arts. 20bis, 20bis/1, 20ter and 20quater) comes from the Act of 3 October 2022 (art. 9), in force 20 November 2022. Art. 7, § 1, of royal decree no. 213 has had its present wording since 20 January 2022 (Act of 12 December 2021, art. 2), and the 180 hours since 20 May 2010, so the main rule applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30

- inputSha256: `476d6c698951e6755a9105c74e99b698a488a5023d65a48de7408ef51d130337`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-e2e1a4df97b6e1e79fd13dcd (context), fps-employment-posting-sheet-pc124-en/p-37a6eca33d8a2caebf6c1505 (cited), fps-employment-posting-sheet-pc124-en/p-f73262305b26d2200fdbdbfb (cited), fps-employment-posting-sheet-pc124-en/p-eb52ed739533b96a3b4e5b74 (context), fps-employment-posting-sheet-pc124-fr/p-d97cf598863e8beab37bc425 (context), fps-employment-posting-sheet-pc124-fr/p-854acaa8eb7e66ad09e29083 (cited), fps-employment-posting-sheet-pc124-fr/p-7afe4c5e8938c34a84e75191 (cited), fps-employment-posting-sheet-pc124-fr/p-2fe3b97ca0dd7a2b28417be9 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-1422bea9150c247e10453058 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-d5274df2ba7ffa17e903f607 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-aa3f24ea4fc3ae1b631f8777 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-db02e47b4ea6e71e7522cf8d (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-e179d7d73ca70c0243586f34 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-6ea26f519e1685aa3a5966e0 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-24216094460bde8cffb9b40e (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-f55e6a8b622e2d2ada6db90b (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-7ed1494b280638212ee21ad5 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-4f2e07555a145042635f2497 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-edac956af605e33e22b2572b (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-worker-categories-cao-binding-2015-04-10/p-b9e32635c48d9dbfaa44adcd (context), pc124-worker-categories-cao-binding-2015-04-10/p-7f1d17a2c7c0ae515dcf59c8 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-f0d4151a0fc2f7ae704f606d (cited), pc124-worker-categories-cao-binding-2015-04-10/p-b256d3d1dc83811d2733949d (context), pc124-worker-categories-cao-binding-2015-04-10/p-e66567acab60cdc8a8565a3b (cited), pc124-worker-categories-cao-binding-2015-04-10/p-ae9af0b546140dc8994fe9d5 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-3026227a0bdd2e02567efd58 (context), pc124-worker-categories-cao-binding-2015-04-10/p-940480ddfdeba0f123422c75 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-b99871078c21f47b7dc24b1d (cited), pc124-worker-categories-cao-binding-2015-04-10/p-0fc211e347dba439be36ab2a (context), pc124-worker-categories-cao-binding-2015-04-10/p-66cde40cb009c8bfec8c7e1c (context), pc124-worker-categories-cao-binding-2015-04-10/p-0f1e3e103e7956f293c9072e (cited), pc124-worker-categories-cao-binding-2015-04-10/p-6707a7a4d48794e1501d1322 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-a8bfbbfc7c06081c7f3e16f7 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-120a449c2c9f4e735430be90 (context), pc124-worker-categories-cao-binding-2015-04-10/p-3dfae0d117c38193d269bd3f (context), pc124-worker-categories-cao-binding-2015-04-10/p-bcf32a6264ab20ddcd18d31a (cited), pc124-worker-categories-cao-binding-2015-04-10/p-7947a0d752725f55200be318 (context), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-b80b0175dcfeb138466ecbfc (context), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-7f56deffafe90406ae35edb6 (cited), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-f966896ab3450af27f52254d (context), pc124-dredging-binding-royal-decree-2014-02-21/p-b906e9b405fd296b0b473222 (context), pc124-dredging-binding-royal-decree-2014-02-21/p-1ec3a6c108d4c166b9866019 (cited), pc124-dredging-binding-royal-decree-2014-02-21/p-c7221b6ba3eed084566aa24e (cited), pc124-dredging-binding-royal-decree-2014-02-21/p-e1bce366edea9824e1ae2bd4 (context), pc124-dredging-binding-royal-decree-2014-02-21/p-4f766f064a00ed0a02fd4ad1 (context), pc124-dredging-binding-royal-decree-2014-02-21/p-3c723680a539f7f1bf3f34d1 (cited), pc124-dredging-binding-royal-decree-2014-02-21/p-2109e81955699d9c951b60e1 (context), pc124-worker-categories-cao-binding-2015-04-10/p-2064c8990f5f888ef1f485aa (context), pc124-worker-categories-cao-binding-2015-04-10/p-58984f4370748d1aac169c9d (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30","kind":"definition","title":"PC 124 categories IIA and III: above-average category II workers, marble and stone cutters, drivers under 18 t (IIA); skilled tradespeople with three years' practice and drivers of 18 t or more (III); ready-mixed concrete, dredging and category IV functions have their own rules (see exceptions)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-37a6eca33d8a2caebf6c1505","quote":"Art. 7. The blue collar workers belonging to the category II A are, as is laid down in Article 6, those"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-37a6eca33d8a2caebf6c1505","quote":"The drivers of company vehicles with a loading capacity of less than 18 tonnes are regarded as blue"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-f73262305b26d2200fdbdbfb","quote":"Art. 8. The category III includes the blue collar workers who know their job thoroughly and whose"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-f73262305b26d2200fdbdbfb","quote":"• for the workers who are in possession of a final diploma awarded by a vocational training"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-f73262305b26d2200fdbdbfb","quote":"The operators of motor vehicles with a loading capacity of 18 tonnes and more are assimilated to blue"},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-854acaa8eb7e66ad09e29083","quote":"Dans les entreprises de marbrerie et de taille de pierre bleue et blanche, les ouvriers tels que visés à"},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-7afe4c5e8938c34a84e75191","quote":"Cette période de trois ans peut être réduite, selon l'appréciation de l'employeur :"},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-7afe4c5e8938c34a84e75191","quote":"ouvriers de la catégorie III s'ils possèdent une expérience de 3 ans au moins"},{"id":"e9","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"materialen : arbeiders die specifieke beschermingsmiddelen gebruiken"},{"id":"e10","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"en die blootgesteld zijn aan het asbestrisico."},{"id":"e11","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"tot minimaal dat van categorie II A voor zover zij het persoonscertifi-"},{"id":"e12","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"caat hebben behaald na 32 uur basisopleiding en na twee positieve"},{"id":"e13","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"evaluaties bij dezelfde werkgever (een eerste evaluatie 6 maanden na"},{"id":"e14","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"evaluatie gaan ze na 2 jaar over naar categorie III. De evaluatie dient te"},{"id":"e15","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"De nieuwkomers die binnen het jaar na aanwerving niet werden"},{"id":"e16","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"ingeschreven in een opleiding om het bedoelde persoonscertificaat te"},{"id":"e17","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"halen, gaan na 1 jaar automatisch over naar categorie II A."},{"id":"e18","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-db02e47b4ea6e71e7522cf8d","quote":"14 OKTOBER 2022. — Koninklijk besluit waarbij algemeen verbin-"},{"id":"e19","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-db02e47b4ea6e71e7522cf8d","quote":"BELGISCH STAATSBLAD — 22.12.2022 — MONITEUR BELGE"},{"id":"e20","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-24216094460bde8cffb9b40e","quote":"9 mei 2022 onder het nummer 172483/CO/124)"},{"id":"e21","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-4f2e07555a145042635f2497","quote":"Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 5. Cette convention collective de travail entre en vigueur le 1er\n1 december 2021."},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e24","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7f1d17a2c7c0ae515dcf59c8","quote":"naar het oordeel van de werkgever blijk geven van een meer dan"},{"id":"e25","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7f1d17a2c7c0ae515dcf59c8","quote":"De chauffeurs van bedrijfsvoertuigen met een laad- vermogen van"},{"id":"e26","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f0d4151a0fc2f7ae704f606d","quote":"vak sedert ten minste drie jaar met een normale vaardigheid en een"},{"id":"e27","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f0d4151a0fc2f7ae704f606d","quote":"Dit driejarig tijdvak kan naar het oordeel van de werkgever worden"},{"id":"e28","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f0d4151a0fc2f7ae704f606d","quote":"- voor de afbrekers en verwijderaars van asbest of van asbest-"},{"id":"e29","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e66567acab60cdc8a8565a3b","quote":"van 18 ton en meer worden gelijkgesteld met arbeiders van de"},{"id":"e30","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e66567acab60cdc8a8565a3b","quote":"minste 3 jaar ervaring hebben."},{"id":"e31","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-7ed1494b280638212ee21ad5","quote":"″Art. 11bis. De bepalingen over de indeling in categorieën wat betreft"},{"id":"e32","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-7ed1494b280638212ee21ad5","quote":"asbest of van asbesthoudende materialen, zijn eveneens van toepassing"},{"id":"e33","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-7ed1494b280638212ee21ad5","quote":"op de arbeiders actief in de verwerking en het afvoeren van zwak"},{"id":"e34","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-7ed1494b280638212ee21ad5","quote":"gebonden asbestafval."},{"id":"e35","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e36","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e37","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e38","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e39","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-940480ddfdeba0f123422c75","quote":"bereiding of het vervoer van stortklaar beton en met het onderhoud"},{"id":"e40","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-940480ddfdeba0f123422c75","quote":"nieuwkomers in het beroep van betonmixerchauffeur en pomp-"},{"id":"e41","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-940480ddfdeba0f123422c75","quote":"betonmixerchauffeur en pompbedienaar, na 1 jaar"},{"id":"e42","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-940480ddfdeba0f123422c75","quote":"ervaring in dit beroep op voorwaarde dat het attest van betonmixer-"},{"id":"e43","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-940480ddfdeba0f123422c75","quote":"chauffeur en/of pompbedienaar werd behaald. De nieuwkomers die"},{"id":"e44","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-940480ddfdeba0f123422c75","quote":"ingeschreven in de opleiding om het bedoelde attest te halen, gaan"},{"id":"e45","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-b99871078c21f47b7dc24b1d","quote":"automatisch over naar categorie IV;"},{"id":"e46","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-ae9af0b546140dc8994fe9d5","quote":"De arbeiders die de onderstaande machines besturen, dienen even-"},{"id":"e47","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-ae9af0b546140dc8994fe9d5","quote":"50 PK, het loon van de arbeider van categorie IV te krijgen, als zij"},{"id":"e48","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-ae9af0b546140dc8994fe9d5","quote":"minstens twee jaar praktijk hebben (de praktijkperiode wordt tot één"},{"id":"e49","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-ae9af0b546140dc8994fe9d5","quote":"- dieseldumpers;"},{"id":"e50","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-0f1e3e103e7956f293c9072e","quote":"Worden eveneens beschouwd als arbeiders van de categorie IV :"},{"id":"e51","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-6707a7a4d48794e1501d1322","quote":"- de bedienaars van teersproeimachines op vrachtwagen voor"},{"id":"e52","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-a8bfbbfc7c06081c7f3e16f7","quote":"of van asbesthoudende materialen : de arbeiders die zelfstandig de"},{"id":"e53","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-a8bfbbfc7c06081c7f3e16f7","quote":"werkplaats kunnen klaarmaken."},{"id":"e54","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-bcf32a6264ab20ddcd18d31a","quote":"bouwdiploma na voltijds onderwijs hebben behaald. Na 6 maanden"},{"id":"e55","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-bcf32a6264ab20ddcd18d31a","quote":"van maximum 24 maanden vanaf de aanwerving, gaan zij over naar"},{"id":"e56","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-bcf32a6264ab20ddcd18d31a","quote":"categorie II A (zelfde werkgever). Naar het oordeel van de werkgever"},{"id":"e57","sourceId":"pc124-worker-categories-amendment-cao-binding-2020-06-22","passageId":"p-7f56deffafe90406ae35edb6","quote":"Berufsausbilding im Unternehmen″ (IBU via ADG). Na 6 maanden"},{"id":"e58","sourceId":"pc124-worker-categories-amendment-cao-binding-2020-06-22","passageId":"p-7f56deffafe90406ae35edb6","quote":"van maximum 24 maanden vanaf de aanwerving, gaan zij over naar"},{"id":"e59","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-1ec3a6c108d4c166b9866019","quote":"regelt de arbeidsvoorwaarden van de arbeiders die tewerkgesteld zijn aan boord van het baggermaterieel"},{"id":"e60","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-c7221b6ba3eed084566aa24e","quote":"Het loon van de arbeiders wordt als volgt vastgesteld :"},{"id":"e61","sourceId":"pc124-dredging-binding-royal-decree-2014-02-21","passageId":"p-3c723680a539f7f1bf3f34d1","quote":"21 FEBRUARI 2014. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 juni 2013"},{"id":"e62","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-58984f4370748d1aac169c9d","quote":"Voor de bij deze aanvullende overeenkomsten niet beoogde gevallen,"},{"id":"e63","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-58984f4370748d1aac169c9d","quote":"geldt de huidige collectieve arbeidsovereenkomst."}],"actor":{"text":"Employer classifying a PC 124 manual worker in category IIA or III.","evidenceIds":["e1","e3"]},"action":{"text":"Category IIA: category II workers with more than average ability in the employer's opinion; category II workers in marble and white/blue stone cutting companies; drivers of company vehicles under 18 t loading capacity. Category III: workers who know their trade thoroughly through serious apprenticeship and have practised it skilfully for at least three years; drivers of motor vehicles of 18 t or more; drivers of other trucks with at least 3 years' experience (all subject to the exceptions below: experienced concrete-mixer drivers, for example, are in category IV).","evidenceIds":["e1","e2","e3","e5","e6","e8","e24","e25","e26","e29","e30","e41","e42"]},"exceptions":[{"text":"The three-year period may be reduced (at the employer's discretion) for holders of a vocational school final diploma and for asbestos demolition and removal workers (also those of art. 11bis, see below).","evidenceIds":["e4","e7","e27","e28","e31","e32","e33","e34"]},{"text":"Asbestos demolition and removal workers who use specific protective equipment and are exposed to the asbestos risk also move up under art. 6 (category II), as replaced from 1 December 2021: their wage rises to at least that of category II A once they have the person's certificate after 32 hours of basic training and two positive evaluations with the same employer, and after a positive evaluation they move to category III after 2 years. New entrants not enrolled in the certificate training within the year after recruitment move to category II A automatically after 1 year.","evidenceIds":["e9","e10","e11","e12","e13","e14","e15","e16","e17"]},{"text":"Since 1 December 2021 the category provisions for asbestos demolition and removal workers, both above, also apply to workers engaged in processing and removing weakly bound asbestos waste (art. 11bis, inserted by art. 4 of agreement 172483/CO/124; see lk-e9100432-4505-45e0-8f68-dbe1270807b8).","evidenceIds":["e31","e32","e33","e34","e21"]},{"text":"Ready-mixed concrete (art. 11): manual workers who prepare or transport ready-mixed concrete, or do the related maintenance, have their own list of functions, which takes the place of the drivers' rules above. Newcomers to the job of concrete-mixer driver or pump operator are in category III. After one year's experience in that job they are in category IV if they have obtained the attest of concrete-mixer driver and/or pump operator; newcomers who were not enrolled in the training for that attest during their first year move to category IV automatically (see lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44).","evidenceIds":["e39","e40","e41","e42","e43","e44","e45"]},{"text":"Art. 9 places some workers in category IV, even if they also meet a description of category II A or III above. Operators of the machines it lists, among them diesel dumpers, receive the category IV wage when the machine develops at least 50 hp and they have at least two years' practice (one year after certain recognised courses; see lk-d8834d9f-1065-4251-bc28-88b037e5f2a0). Its other cases include operators of lorry-mounted tar-spraying machines and, in asbestos removal undertakings, workers who can prepare the work site independently.","evidenceIds":["e46","e47","e48","e49","e50","e51","e52","e53"]},{"text":"Starters with a construction diploma from full-time education (category I A, art. 5) move to category II A within at most 24 months of recruitment with the same employer, without the test of above-average ability of art. 7. The same applies to workers recruited after an individual vocational training (see lk-8c17c6ec-6ecd-452f-be3b-7c299b071967).","evidenceIds":["e54","e55","e56","e57","e58"]},{"text":"Dredging: for workers on board dredging equipment and certain dump workers of dredging undertakings, art. 4 of the supplementary agreement of 13 June 2013 (116029/CO/124, made generally binding by the royal decree of 21 February 2014) fixes the category for each function, often with a percentage on top. The present agreement applies to them only in cases that the supplementary agreement does not cover (art. 3; see lk-cdf16042-0bae-485c-9609-f7a238c273ed).","evidenceIds":["e59","e60","e61","e62","e63"]}],"timing":[{"text":"Arts. 5, 7, 8, 9 and 11 of agreement 123570/CO/124 are in force from 1 July 2014. The agreement was made generally binding by the royal decree of 10 April 2015 (Gazette of 29 April 2015), whose annex reproduces them. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; 1 July 2014 is less than a year before 29 April 2015, so they are generally binding from 1 July 2014.","evidenceIds":["e24","e26","e35","e36","e37","e38","e22","e23"]},{"text":"The asbestos rule of art. 6 of agreement 123570/CO/124 was replaced by art. 3 of agreement 172483/CO/124 of 20 January 2022, in force from 1 December 2021 and made generally binding by the royal decree of 14 October 2022 (Gazette of 22 December 2022). Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication, so the replaced rule and art. 11bis are generally binding from 22 December 2021.","evidenceIds":["e18","e19","e20","e21","e22","e23","e31"]}],"limitations":["Research packages rq-71b508a05695838280846127844d2d4f, rq-7ced6afe4056f7cb5631b0145eae8fc5 (batch P1-034).","Sources: the royal decree of 10 April 2015 with agreement 123570/CO/124 as annex (pc124-worker-categories-cao-binding-2015-04-10, arts. 3, 5, 7, 8, 9 and 11), the royal decree of 14 October 2022 with agreement 172483/CO/124 as annex, and the FPS Employment posting information sheets for joint committee 124 (English and French versions, latest modification 13/10/2026; official guidance, not law). Art. 8 also lists example functions of category III, which are not set out here. Amendments after 2022 were not searched for.","Category IV (art. 9) and the function list of art. 11 are covered only as far as the exceptions state; art. 9 names more functions, including some that art. 8 does not list.","The asbestos route is set out in full in lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25, and category I A (art. 5) in lk-8c17c6ec-6ecd-452f-be3b-7c299b071967.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Art. 8 also names drivers of mixer lorries among its examples of category III functions. The agreement does not say how that relates to art. 11; art. 11 is read here as the special rule for workers who prepare or transport ready-mixed concrete."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-12-22","evidenceIds":["e19","e21","e22","e23"],"note":"Agreement 172483 (the asbestos rule of art. 6 and art. 11bis) starts on 1 December 2021. The royal decree that makes it generally binding was published on 22 December 2022 and, under art. 32 of the Act of 5 December 1968, reaches back at most one year, so 22 December 2021 is the start for all PC 124 employers; the signatory organisations and their members were bound from 1 December 2021. The other parts are older: agreement 123570 (arts. 5, 7, 8, 9 and 11) from 1 July 2014, its amendment 157427 (individual vocational training) from 1 September 2019 and the dredging agreement 116029 from 1 August 2013."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c

- inputSha256: `b70edf19751b92e337e914d1279177a2a7263240f27af6e2f89edeb431062448`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-73c63ccbbc4ca3b9710e677c (cited), fps-employment-posting-sheet-pc124-en/p-41b446d05349fe404d59b5d4 (cited), fps-employment-posting-sheet-pc124-en/p-927f346d78496cc2a107dc6d (cited), fps-employment-posting-sheet-pc124-en/p-ebd8c5efc7ba1245654f3f0d (context), fps-employment-posting-sheet-pc124-en/p-e88ca8b9108ecb41a68007ab (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-e5aea19b5570f74d9e619730 (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-e9314f53589aeb32f3931dde (cited), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-fba98551d6ff4b4a6abe13e4 (cited), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-510eeb102fe6545ae73a5de3 (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-8e621a5018fba82c21b5d594 (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-541d74391833e1f1e27a5fac (cited), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-e82fb505221191bf9f81339f (context), pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment/p-2daf2afadd7924b219a2c77c (context), pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment/p-bd9b4d8616997908cff4aecb (cited), pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment/p-4d92c63a1e92b15b9297791e (cited), pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment/p-687f69158c9553dc25e22d3b (cited), pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment/p-6c32c084910966b48b099de7 (context), pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment/p-676c6abd1bf6909b1f5b5326 (context), pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment/p-cf6bacf9d2b81d5c8cbabc7a (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-e6ec5df21883f33f8b677d52 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-7e4aa98d8a98db856e7a15cd (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-1e3abba3a25342132e80ac79 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-666ea0bd8932b84f56b5ad24 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-1704ad5484a9f18c80b6c444 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-7106f84ffa33bb2975393248 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-b6a8003232284f9638d4c1f6 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-a93bbef6228a10cf6903ad8f (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-d7cddc7fb9cd4e9e696565c1 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-4b770df28f2cecafbb0ed788 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-c4c4a49c2fcce1687a6241e7 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-2370a287d063c54bcc66f9da (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-5a701f8e812e1ea890d1b5ef (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-0e937fb4b3b1387dc9f25c84 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-b5c57316e61ae87e00f7eaf6 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-5acc2e6829642847142b06f8 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-9ff901e9d70df7ccfee1d7a4 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-1871a46469b2d5845039bf58 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-e912e9fa29063c71aaeaa0eb (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-97ba58746f2ae32abe6948fd (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-67d96507cd12dc7b40c24541 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-7f3cfc57f909cb76c372e81e (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-fe7a0fca80c7dcf63e80acee (context), pc124-cao-2026-03-19-ready-mixed-amendment/p-68f439d28bc7cbd10352b8cb (context), pc124-cao-2026-03-19-ready-mixed-amendment/p-fd76cd7cb0360c900aedb733 (cited), pc124-cao-2026-03-19-ready-mixed-amendment/p-a8b019ec8bb31274bada1a60 (cited), pc124-cao-2026-03-19-ready-mixed-amendment/p-aa493a0d36f8041619027106 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-502f72b2177cc902cc147674 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-207049a491c4d0ee30d27243 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-3b9debf016b10b94e07b14fe (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-e0cfae2024fe9528ccc4df48 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c","kind":"obligation","title":"PC 124 ready-mixed concrete: start between 6 and 9 a.m.; worker entitled to a full 8-hour day, possibly on other plant tasks at the normal function's wage, save shorter days of at least 6 hours under the art. 4bis § 4 regime","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-41b446d05349fe404d59b5d4","quote":"§ 2. Regardless of the starting time of work, the blue collar worker shall be entitled to a full working"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-41b446d05349fe404d59b5d4","quote":"In order to guarantee a daily task of the 8 working hours the workers may be deployed to other tasks"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-41b446d05349fe404d59b5d4","quote":"such a case, the wages of their normal function are guaranteed."},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-73c63ccbbc4ca3b9710e677c","quote":"Art. 3. § 1. The normal starting time of the working day may be established between 6 a.m. and"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-927f346d78496cc2a107dc6d","quote":"§ 3. The working hours are spread over the first five days of the week."},{"id":"e6","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-e9314f53589aeb32f3931dde","quote":"telle que fixée par le règlement de travail soit"},{"id":"e7","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-e9314f53589aeb32f3931dde","quote":"zoals vastgesteld in het arbeidsreglement wordt"},{"id":"e8","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-e9314f53589aeb32f3931dde","quote":"arbeidsdag kan worden vastgesteld tussen 6 uur"},{"id":"e9","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-fba98551d6ff4b4a6abe13e4","quote":"l'ouvrier se voit garantir une journée complète de"},{"id":"e10","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-fba98551d6ff4b4a6abe13e4","quote":"de leur fonction normale est garanti."},{"id":"e11","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-541d74391833e1f1e27a5fac","quote":"cinq premiers jours de la semaine."},{"id":"e12","sourceId":"pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment","passageId":"p-bd9b4d8616997908cff4aecb","quote":"Artikel 3. De artikelen 3 en 4 van de voormelde"},{"id":"e13","sourceId":"pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment","passageId":"p-bd9b4d8616997908cff4aecb","quote":"fixée par le règlement de travail soit respectée."},{"id":"e14","sourceId":"pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment","passageId":"p-4d92c63a1e92b15b9297791e","quote":"l'ouvrier se voit garantir une journée complète de"},{"id":"e15","sourceId":"pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment","passageId":"p-687f69158c9553dc25e22d3b","quote":"cinq premiers jours de la semaine."},{"id":"e16","sourceId":"pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment","passageId":"p-cf6bacf9d2b81d5c8cbabc7a","quote":"treedt in werking op 1 oktober 2009. Zij heeft"},{"id":"e17","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7e4aa98d8a98db856e7a15cd","quote":"18 MEI 2008. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e18","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7e4aa98d8a98db856e7a15cd","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2006,"},{"id":"e19","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-e6ec5df21883f33f8b677d52","quote":"BELGISCH STAATSBLAD — 03.07.2008 − Ed. 4 — MONITEUR BELGE"},{"id":"e20","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-1704ad5484a9f18c80b6c444","quote":"mer 80435/CO/124)"},{"id":"e21","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-a93bbef6228a10cf6903ad8f","quote":"een onbepaalde tijd. Zij treedt in werking op 1 juli 2006."},{"id":"e22","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-4b770df28f2cecafbb0ed788","quote":"13 JUNI 2010. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e23","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-4b770df28f2cecafbb0ed788","quote":"van 22 juni 2006 betreffende de uitwerking van nieuwe arbeids-"},{"id":"e24","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-4b770df28f2cecafbb0ed788","quote":"BELGISCH STAATSBLAD — 20.08.2010 − Ed. 3 — MONITEUR BELGE"},{"id":"e25","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-5a701f8e812e1ea890d1b5ef","quote":"ber 2009 onder het nummer 96323/CO/124)"},{"id":"e26","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-5acc2e6829642847142b06f8","quote":"Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 6. Cette convention collective de travail entre en vigueur le\n1 oktober 2009."},{"id":"e27","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-e912e9fa29063c71aaeaa0eb","quote":"Art. 3. De artikelen 3 en 4 van de voormelde collectieve arbeidsover-"},{"id":"e28","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-67d96507cd12dc7b40c24541","quote":"§ 3. De arbeidsprestaties worden verdeeld over de eerste vijf dagen"},{"id":"e29","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e30","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e31","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7106f84ffa33bb2975393248","quote":"die stortklaar beton produceren en/of leveren;"},{"id":"e32","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7106f84ffa33bb2975393248","quote":"2° de werkgevers die de arbeiders en arbeidsters bedoeld onder 1°"},{"id":"e33","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-fd76cd7cb0360c900aedb733","quote":"déjà modifiée par la convention collective de"},{"id":"e34","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-fd76cd7cb0360c900aedb733","quote":"travail du 8 octobre 2009 (n"},{"id":"e35","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-a8b019ec8bb31274bada1a60","quote":"remplacé par la disposition suivante:"},{"id":"e36","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-207049a491c4d0ee30d27243","quote":"§ 4. Boven een pot van 24 uren die onder de vorm van volledige"},{"id":"e37","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-207049a491c4d0ee30d27243","quote":"uurrelingen van kortere duur dan in de artikel 3, § 2 van deze"},{"id":"e38","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-207049a491c4d0ee30d27243","quote":"dagelijkse arbeidsuur niet korter zijn dan 6 uur. De werkdag kan niet"},{"id":"e39","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-207049a491c4d0ee30d27243","quote":"onderbroken worden. Het is verboden om negatieve saldi te hebben."},{"id":"e40","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"″ § 5. De door paragraaf 4 van artikel 4bis bepaalde arbeidsregeling"},{"id":"e41","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"akkoord van de syndicale afvaardiging."},{"id":"e42","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"Bij ontstentenis van een syndicale afvaardiging, kan deze arbeidsre-"},{"id":"e43","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"akkoord wordt via een werkgeversorganisatie aan het paritair comité"},{"id":"e44","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"ter goedkeuring voorgelegd."},{"id":"e45","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-b6a8003232284f9638d4c1f6","quote":"Art. 16. Bestaande akkoorden gesloten op het niveau van de Art. 16. Les accords d’entreprise existants qui comportent au moins\nondernemingen die globaal ten minste gelijkwaardige bepalingen globalement des dispositions équivalentes à celles de la présente\nbevatten als deze geregeld door deze overeenkomst, worden door deze convention collective de travail ne sont pas modifiés par la présente\novereenkomst niet gewijzigd. De geldigheidsduur van deze overeen- convention. La durée de validité de ces accords d’entreprise peut être\nkomsten kan verlengd worden tijdens de geldigheidsduur zoals prolongée pendant la période de validité définie à l’article 17.\nbepaald in artikel 17."}],"actor":{"text":"Employer of manual workers in a company producing and/or supplying ready-mixed concrete.","evidenceIds":["e1","e31","e32"]},"action":{"text":"Must give the worker a full working day of 8 hours regardless of starting time, save where the shorter-schedule regime of art. 4bis § 4 has been introduced (see exceptions); to fill the day the worker may be deployed on other tasks inherent to the concrete plant, with the wage of the normal function guaranteed.","evidenceIds":["e1","e2","e3","e9","e10","e14"]},"conditions":[{"text":"Normal start between 6 a.m. and 9 a.m. at the latest; the start may change individually and from day to day provided the notification procedure laid down in the work rules is respected (art. 3 § 1, Dutch and French, in the 2006 text and unchanged in the text replaced by agreement 96323; the English sheet wrongly says 'laid down in the Labour Act'); hours spread over the first five days of the week (art. 3 § 3 as replaced).","evidenceIds":["e4","e5","e8","e6","e7","e11","e13","e15"]}],"exceptions":[{"text":"Art. 4bis § 4 of agreement 80435, inserted by art. 3 of agreement 96323 (generally binding from 1 October 2009): above a pot of 24 hours to be recovered as full days, the 40-hour weekly average of art. 4 § 2 may be kept by schedules shorter than the duration prescribed in art. 3 § 2; the daily working time may then not be less than 6 hours, the working day may not be interrupted and negative balances are forbidden. Under art. 7 § 5, added by art. 5 of agreement 96323, this regime may be introduced only with the agreement of the union delegation or, where there is none, of the workers, that agreement being submitted through an employers' organisation to the joint committee for approval. Without that agreement, or within the first 24 hours of the pot, the full 8-hour day of art. 3 § 2 applies. The regime itself is stated in lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d.","evidenceIds":["e27","e36","e37","e38","e39","e40","e41","e42","e43","e44"]},{"text":"Existing company agreements that, taken as a whole, contain provisions at least equivalent to those of agreement 80435 are not changed by it, and their validity can be extended while agreement 80435 is in force (art. 16 of the generally binding text). For such a company the starting time and the length of the working day follow from the company agreement. The equivalence is judged on the whole agreement, not on these points alone; whether a company has such an agreement is a company fact. Agreement 96323, which replaced arts. 3 and 4 from 1 October 2009, does not say how art. 16 works with the replaced articles.","evidenceIds":["e45"]}],"timing":[{"text":"Arts. 3 and 4 of agreement 80435 read as replaced by agreement 96323 of 8 October 2009, in force from 1 October 2009.","evidenceIds":["e12","e16"]},{"text":"Binding force: agreement 80435/CO/124 was made generally binding by the royal decree of 18 May 2008 (Gazette of 3 July 2008, fourth edition) and the amending agreement 96323/CO/124 by the royal decree of 13 June 2010 (Gazette of 20 August 2010, third edition); both reproduce the agreement as annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication: 80435 starts on 1 July 2006 and so binds generally from 3 July 2007 at the earliest; 96323 starts on 1 October 2009, less than a year before 20 August 2010, so the replaced arts. 3 and 4 bind generally from 1 October 2009.","evidenceIds":["e17","e18","e19","e20","e21","e22","e23","e24","e25","e26","e27","e28","e29","e30"]},{"text":"No later amendment of arts. 3 and 4 is recorded: the PC 124 agreement of 19 March 2026 (199091/CO/124, deposited text) describes agreement 80435 as already amended by agreement 96323 of 8 October 2009 only, and itself replaces art. 11 (meal allowance) only.","evidenceIds":["e33","e34","e35"]}],"limitations":["Research package rq-0853f8fa53cce28e580ed95798aeb8c8 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-73c63ccbbc4ca3b9710e677c, p-927f346d78496cc2a107dc6d.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Ready-mixed concrete CLA 80435, amended by CLA of 8 October 2009 (96323), as summarised on the sheet, which dates 80435 '26 June 2006'; the agreement itself says 22 June 2006; applies to manual workers of companies producing and/or supplying ready-mixed concrete and their employers.","EN p-73c63ccbbc4ca3b9710e677c and p-927f346d78496cc2a107dc6d are context outside the packages.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Change 2026-12-08: no claim changed at that time. The French sheet version of art. 3, § 1 (FR p-38d80d16c3feaacb9148a9bd) makes the daily individual change of starting time conditional on 'la procédure de notification telle que fixée par le règlement de travail' (the notification procedure in the work rules), where the English sheet says 'laid down in the Labour Act'. § 2 and § 3 read the same (French: the worker 'se voit garantir' a full day of eight hours).","Text update 2026-12-08: checked against the deposited text of agreement 80435/CO/124 (pc124-cao-2006-06-22-ready-mixed-work-regimes). Art. 3 § 1 says in Dutch ('zoals vastgesteld in het arbeidsreglement') and in French that the notification procedure is the one in the work rules; the condition was corrected and the English sheet's 'Labour Act' is recorded as a sheet error. § 2 (full day of eight hours, other plant tasks, wage of the normal function) and § 3 (first five days of the week, printed after art. 4 § 2 in the 2006 text) are confirmed. Still open: the agreement does not describe the notification procedure, which each company's work rules must contain; for the amending agreement 96323 of 8 October 2009 see the second text update; the 2026 amendment 199091 changes art. 11 only; the royal decree of 18 May 2008 binding 80435 is not in the copy.","Text update 2026-12-08 (second): agreement 96323/CO/124 of 8 October 2009 (pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment) is now archived and was read. It replaces arts. 3 and 4 of 80435 from 1 October 2009. The replaced art. 3 keeps the same wording on the points claimed here: start between 6 and 9 a.m., notification procedure in the work rules, full day of eight hours with other plant tasks at the wage of the normal function (§ 2), and the first five days of the week, now placed as art. 3 § 3 as on the sheet. The claims are unchanged in substance; agreement quotes and a timing entry were added. Not described here: the replaced art. 4 and the new arts. 4bis and 4ter (10-hour day, 11 hours of rest, yearly average of 40 hours, compensatory rest). Still open: the binding royal decrees for 80435 and 96323 are not in the copies; other amendments of arts. 3 and 4 after 2009 were not searched for.","Update 2026-12-09: the royal decrees of 18 May 2008 (pc124-ready-mixed-work-regimes-cao-binding-2008-05-18) and 13 June 2010 (pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13) are now archived and were read. They settle the point left open on 8 December ('the binding royal decrees for 80435 and 96323 are not in the copies'): both agreements are generally binding, 80435 from 3 July 2007 at the earliest and the replaced arts. 3 and 4 from 1 October 2009. The Gazette annexes read as the deposited texts on the points claimed here (6 to 9 a.m.; notification procedure 'zoals vastgesteld in het arbeidsreglement'; full day of eight hours with other plant tasks at the wage of the normal function; first five days of the week as art. 3 § 3 in the 2009 text). The effective dates are this reader's application of art. 32 to the dates in the decrees, to be confirmed. Date of 80435: the royal decree of 18 May 2008 dates the agreement 26 June 2006 (title, art. 1 and annex heading, both languages), as the posting sheet does; the deposited text, the amending agreement 96323 and the royal decree of 13 June 2010 say 22 June 2006. Registration number 80435/CO/124 is the same in all, so it is one agreement; which date is right is not settled. Still open: amendments of arts. 3 and 4 after 2009 were not searched for; the notification procedure itself is left to each company's work rules.","LR5 improvement 2026-12-11: the actor now cites art. 1 of agreement 80435 in the Gazette annex of the royal decree of 18 May 2008, not only the posting sheet. The open point 'amendments of arts. 3 and 4 after 2009 were not searched for' (text updates of 8 and 9 December) is closed as far as the archive goes: the 2026 amending agreement 199091 names 96323 as the only earlier amendment and changes art. 11 only (timing entry). That agreement is deposited text without an archived binding decree, and no FOD WASO search for later agreements is archived.","LR5 improvement 2026-12-15: the record stated the full 8-hour day of art. 3 § 2 without its derogation. Art. 4bis § 4 (inserted by agreement 96323) allows, above a 24-hour pot recovered as full days, schedules shorter than the art. 3 § 2 duration with a minimum of 6 uninterrupted hours a day and no negative balance, subject to the agreement required by art. 7 § 5 (added by art. 5 of 96323). This exception was added from the Gazette annex of the royal decree of 13 June 2010 (Dutch quotes; the French column reads the same), and the title and action now name it. Whether a given company has introduced that regime with the required agreement and joint-committee approval is a company fact, unknown here. A negative scenario: a worker starting at 9 a.m. in a company without the art. 4bis § 4 regime who is sent home after 6 hours is outside the exception, so the full 8-hour day applies.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: wording about the record's editing history was shortened; no legal content changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-10-01","evidenceIds":["e26","e24","e29","e30"],"note":"Arts. 3, 4bis § 4 and 7 § 5 in the wording of agreement 96323 apply from 1 October 2009 (its art. 6). Its royal decree was published on 20 August 2010, less than one year later, so under art. 32 of the Act of 5 December 1968 it binds generally from the same day. Art. 16 on existing company agreements is older (agreement 80435, generally binding from 3 July 2007). An earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d

- inputSha256: `98880ebd1db29874251004c3cfe295b25d8c3eba33bafd06d14d6c899991f56c`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-927f346d78496cc2a107dc6d (context), fps-employment-posting-sheet-pc124-en/p-e88ca8b9108ecb41a68007ab (cited), fps-employment-posting-sheet-pc124-en/p-d8d80f6cf587bdce99268966 (context), fps-employment-posting-sheet-pc124-en/p-662cacc9c5b5b38d3436fcdb (cited), fps-employment-posting-sheet-pc124-en/p-826a3ddff4badd39074a973e (cited), fps-employment-posting-sheet-pc124-en/p-b0e705ea26b68bb4922309fc (context), fps-employment-posting-sheet-pc124-fr/p-ad89dc7cf6123530493c5567 (context), fps-employment-posting-sheet-pc124-fr/p-51bf59dda4d2799b79e95c31 (cited), fps-employment-posting-sheet-pc124-fr/p-82bec81c5947adebbe0506d3 (context), fps-employment-posting-sheet-pc124-en/p-67c76f2de85f22a2a95fbd7d (cited), fps-employment-posting-sheet-pc124-en/p-5888d9675434a7b370962362 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-4b770df28f2cecafbb0ed788 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-c4c4a49c2fcce1687a6241e7 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-2370a287d063c54bcc66f9da (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-5a701f8e812e1ea890d1b5ef (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-0e937fb4b3b1387dc9f25c84 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-b5c57316e61ae87e00f7eaf6 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-5acc2e6829642847142b06f8 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-9ff901e9d70df7ccfee1d7a4 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-67d96507cd12dc7b40c24541 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-7f3cfc57f909cb76c372e81e (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-b5ce04b79083f3ce32b9bb53 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-66010546c6e6480ad1d6cd0b (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-502f72b2177cc902cc147674 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-207049a491c4d0ee30d27243 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-3b9debf016b10b94e07b14fe (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-e6ec5df21883f33f8b677d52 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-7e4aa98d8a98db856e7a15cd (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-1e3abba3a25342132e80ac79 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-1704ad5484a9f18c80b6c444 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-7106f84ffa33bb2975393248 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-fe7a0fca80c7dcf63e80acee (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-32af23e4046d664e29b8d8b3 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-4d5c8eba83559f29ccd78abc (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-af79276fca6ec5c6abe54c5a (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-6a5a2f9f8b0ea80540768c2e (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-e20d759a4ea58abe5f765a46 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-bfed1ca2fe44426c717d0937 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-78732f57abcfe695be19e42f (context), pc124-cao-2026-03-19-ready-mixed-amendment/p-68f439d28bc7cbd10352b8cb (context), pc124-cao-2026-03-19-ready-mixed-amendment/p-fd76cd7cb0360c900aedb733 (cited), pc124-cao-2026-03-19-ready-mixed-amendment/p-a8b019ec8bb31274bada1a60 (cited), pc124-cao-2026-03-19-ready-mixed-amendment/p-aa493a0d36f8041619027106 (context), labour-act-1971/p-e680b244339027f674172ea0 (context), labour-act-1971/p-121770d601780853e9c32a7a (cited), labour-act-1971/p-b1b2620b0375fa0dd3c87764 (cited), labour-act-1971/p-46e096d631cc5f1c5a58fbb5 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-901c244c7e09e0ba09998904 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-d5e1d28f638854e61cbfb27a (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-28031d8c22c31a45f70a32f1 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-78c6857f57648896d8929002 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-7608da496ba98b97c7b804da (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-a42767c09b4b557c1de0f678 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-a1516090cb1ffaaf7fba0390 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-be2b5e70fb41320fd14fb64a (context), pc124-drivers-working-time-royal-decree-2009-07-12/p-828d324ceb43c91736ea514e (context), pc124-drivers-working-time-royal-decree-2009-07-12/p-0a169506cffeeaf48dd9c3c5 (cited), pc124-drivers-working-time-royal-decree-2009-07-12/p-61c1ead270085e8ff747f2e7 (cited), pc124-drivers-working-time-royal-decree-2009-07-12/p-58498185e52e5058354349be (cited), pc124-drivers-working-time-royal-decree-2009-07-12/p-9900133db53b0fd50d9e2787 (context), pc124-drivers-working-time-royal-decree-2009-07-12/p-1146530bd3a73ce732273b7b (context), pc124-drivers-working-time-royal-decree-2009-07-12/p-aa353895127b5b22263e92bc (cited), pc124-drivers-working-time-royal-decree-2009-07-12/p-3c7f0fccacf6a5071dfa11bb (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-1871a46469b2d5845039bf58 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-e912e9fa29063c71aaeaa0eb (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-97ba58746f2ae32abe6948fd (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-e0cfae2024fe9528ccc4df48 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-b6a8003232284f9638d4c1f6 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-a93bbef6228a10cf6903ad8f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d","kind":"threshold","title":"PC 124 ready-mixed concrete: up to 10 hours a day, average 40 hours a week over 1 April to 31 March, kept as a rule by rest days; above a 24-hour pot, also by shorter days of at least 6 uninterrupted hours with the agreement of art. 7 § 5; no negative balance; schedules introduced after the information procedure of arts. 7 and 8","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e88ca8b9108ecb41a68007ab","quote":"Art. 4. § 1. Pursuant to the provisions of Article 2, the working time may be set at 10 working hours per"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e88ca8b9108ecb41a68007ab","quote":"day. § 2. The average weekly working time calculated on an annual basis from 1 April to 31 March of"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-e88ca8b9108ecb41a68007ab","quote":"As far as the conditions laid down by art.4bis are respected, the working week is observed by granting"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-826a3ddff4badd39074a973e","quote":"the art.3 § 2 of this agreement. In this case, the minimum daily working hours may not be less than 6"},{"id":"e5","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-826a3ddff4badd39074a973e","quote":"hours. The working day cannot be interrupted. A negative balance shall not be tolerated."},{"id":"e6","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-51bf59dda4d2799b79e95c31","quote":"inférieure à la durée fixée à l'article 3, § 2 de cette convention. Dans ce cas, la durée minimale de"},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-51bf59dda4d2799b79e95c31","quote":"est interdit d'avoir des soldes négatifs."},{"id":"e8","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-67c76f2de85f22a2a95fbd7d","quote":"Art. 5. The overtime allowance is due when working hours exceed 10 hours per day or 1,752 hours"},{"id":"e9","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-662cacc9c5b5b38d3436fcdb","quote":"§ 4. On top of a pot of 24 hours to be recuperated in the form of full days, the weekly duration set in"},{"id":"e10","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-4b770df28f2cecafbb0ed788","quote":"13 JUNI 2010. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e11","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-4b770df28f2cecafbb0ed788","quote":"van 22 juni 2006 betreffende de uitwerking van nieuwe arbeids-"},{"id":"e12","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-4b770df28f2cecafbb0ed788","quote":"BELGISCH STAATSBLAD — 20.08.2010 − Ed. 3 — MONITEUR BELGE"},{"id":"e13","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-5a701f8e812e1ea890d1b5ef","quote":"ber 2009 onder het nummer 96323/CO/124)"},{"id":"e14","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-5acc2e6829642847142b06f8","quote":"Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 6. Cette convention collective de travail entre en vigueur le\n1 oktober 2009."},{"id":"e15","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-7f3cfc57f909cb76c372e81e","quote":"arbeidsduur vastgesteld worden op 10 uren per dag."},{"id":"e16","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5ce04b79083f3ce32b9bb53","quote":"gaande van 1 april tot 31 maart van het daaropvolgend jaar kan de 40"},{"id":"e17","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-207049a491c4d0ee30d27243","quote":"dagelijkse arbeidsuur niet korter zijn dan 6 uur. De werkdag kan niet"},{"id":"e18","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-207049a491c4d0ee30d27243","quote":"onderbroken worden. Het is verboden om negatieve saldi te hebben."},{"id":"e19","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7e4aa98d8a98db856e7a15cd","quote":"18 MEI 2008. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e22","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"§ 5. De door paragraaf 4 van artikel 4bis bepaalde arbeidsregeling"},{"id":"e23","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"akkoord van de syndicale afvaardiging."},{"id":"e24","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"Bij ontstentenis van een syndicale afvaardiging, kan deze arbeidsre-"},{"id":"e25","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"akkoord wordt via een werkgeversorganisatie aan het paritair comité"},{"id":"e26","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-b5c57316e61ae87e00f7eaf6","quote":"ter goedkeuring voorgelegd."},{"id":"e27","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7106f84ffa33bb2975393248","quote":"die stortklaar beton produceren en/of leveren;"},{"id":"e28","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7106f84ffa33bb2975393248","quote":"2° de werkgevers die de arbeiders en arbeidsters bedoeld onder 1°"},{"id":"e29","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-66010546c6e6480ad1d6cd0b","quote":"Art. 4bis. § 1. In de regel wordt de door artikel 4, § 2, vastgestelde"},{"id":"e30","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-66010546c6e6480ad1d6cd0b","quote":"wekelijkse arbeidsduur door de toekenning van rustdagen nageleegd."},{"id":"e31","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-32af23e4046d664e29b8d8b3","quote":"§ 2. De compensatie gebeurt naar rato van één rustdag per 8"},{"id":"e32","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-502f72b2177cc902cc147674","quote":"de interne limiet van 65 uren, bedoeld in artikel 26bis van de"},{"id":"e33","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-7f3cfc57f909cb76c372e81e","quote":"is de rusttijd tussen twee prestaties ten minste 11 uren."},{"id":"e34","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-af79276fca6ec5c6abe54c5a","quote":"§ 2. De werkgever overhandigt aan de syndicale afvaardiging de"},{"id":"e35","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-af79276fca6ec5c6abe54c5a","quote":"diging tekenen een ontvangstbewijs en overhandigen dit aan de"},{"id":"e36","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-6a5a2f9f8b0ea80540768c2e","quote":"§ 3. Bij ontstentenis van een syndicale afvaardiging in de onderne-"},{"id":"e37","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-6a5a2f9f8b0ea80540768c2e","quote":"king van een bericht in de lokalen van de onderneming met de tekst"},{"id":"e38","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-e20d759a4ea58abe5f765a46","quote":"§ 4. Na de voorafgaandelijke informatie, informeren de ondernemin-"},{"id":"e39","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-e20d759a4ea58abe5f765a46","quote":"komst. Een kopie van het ontvangstbewijs wordt bij deze informatie"},{"id":"e40","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-bfed1ca2fe44426c717d0937","quote":"worden aangeplakt in de onderneming en maken integrerend deel uit"},{"id":"e41","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-bfed1ca2fe44426c717d0937","quote":"van het arbeidsreglement vanaf de verzending aan de voorzitter van"},{"id":"e42","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-fd76cd7cb0360c900aedb733","quote":"déjà modifiée par la convention collective de"},{"id":"e43","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-fd76cd7cb0360c900aedb733","quote":"travail du 8 octobre 2009 (n"},{"id":"e44","sourceId":"pc124-cao-2026-03-19-ready-mixed-amendment","passageId":"p-a8b019ec8bb31274bada1a60","quote":"remplacé par la disposition suivante:"},{"id":"e45","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"In de loop van de in paragraaf 1 bedoelde referteperiode mag op geen enkel ogenblik de totale duur van de verrichte arbeid de toegelaten gemiddelde arbeidsduur over dezelfde referteperiode, vermenigvuldigd met het aantal weken of delen van een week die reeds in deze referteperiode verlopen zijn, overschrijden met meer dan 143 uren."},{"id":"e46","sourceId":"labour-act-1971","passageId":"p-b1b2620b0375fa0dd3c87764","quote":"(2)<W 2017-03-05/03, art. 5, 038; Inwerkingtreding : 01-02-2017>"},{"id":"e47","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-3b9debf016b10b94e07b14fe","quote":"regel van de interne grens van 130 uren, vastgesteld bij artikel 3 van de"},{"id":"e48","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-d5e1d28f638854e61cbfb27a","quote":"§ 3. De collectieve arbeidsovereenkomst van 29 september 2005 tot uitvoering van artikel 26bis van de arbeidswet van 16 maart 1971 (geregistreerd onder het nr. 77062/CO/124) wordt opgeheven op de datum waarop deze collectieve arbeidsovereenkomst van kracht wordt."},{"id":"e49","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-7608da496ba98b97c7b804da","quote":"Ze treedt in werking op 1 januari 2014."},{"id":"e50","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-7f3cfc57f909cb76c372e81e","quote":"De regel, zoals vastgesteld in de 1ste alinea, doet geen afbreuk aan de"},{"id":"e51","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-7f3cfc57f909cb76c372e81e","quote":"toepassing van de beschikbaarheidstrijd zoals vastgesteld door het"},{"id":"e52","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-a1516090cb1ffaaf7fba0390","quote":"De regel, zoals vastgesteld in de 1e alinea, doet geen afbreuk aan de"},{"id":"e53","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-a1516090cb1ffaaf7fba0390","quote":"toepassing van de beschikbaarheidtijd."},{"id":"e54","sourceId":"pc124-drivers-working-time-royal-decree-2009-07-12","passageId":"p-0a169506cffeeaf48dd9c3c5","quote":"3° als chauffeur of als aangestelde tewerkgesteld zijn aan werken van vervoer in de ondernemingen die gebruiksklaar beton produceren en/of leveren."},{"id":"e55","sourceId":"pc124-drivers-working-time-royal-decree-2009-07-12","passageId":"p-61c1ead270085e8ff747f2e7","quote":"Voor de vaststelling van de arbeidsduur worden de wachttijden bij het laden of lossen, en de wachttijden tengevolge van rijverboden niet als arbeidstijd beschouwd."},{"id":"e56","sourceId":"pc124-drivers-working-time-royal-decree-2009-07-12","passageId":"p-61c1ead270085e8ff747f2e7","quote":"Voor de arbeiders tewerkgesteld als chauffeur, bedoeld in artikel 1, 3°, zijn deze voorziene beschikbaarheidstijden beperkt tot één uur per dag, met een maximum van vijf uren per week."},{"id":"e57","sourceId":"pc124-drivers-working-time-royal-decree-2009-07-12","passageId":"p-58498185e52e5058354349be","quote":"Voor de aangestelde bedoeld in artikel 1, 3° zijn deze voorziene beschikbaarheidstijden beperkt tot één uur per dag, met een maximum van vijf uren per week."},{"id":"e58","sourceId":"pc124-drivers-working-time-royal-decree-2009-07-12","passageId":"p-aa353895127b5b22263e92bc","quote":"Inwerkingtreding : 14 augustus 2009"},{"id":"e59","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-e912e9fa29063c71aaeaa0eb","quote":"vastgesteld tussen 6 uur en maximum 9 uur ’s morgens. Het"},{"id":"e60","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-e912e9fa29063c71aaeaa0eb","quote":"aanvangsuur kan individueel en dagelijks wijzigen op voorwaarde dat"},{"id":"e61","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-97ba58746f2ae32abe6948fd","quote":"een volledige arbeidsdag van acht arbeidsuren."},{"id":"e62","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-67d96507cd12dc7b40c24541","quote":"§ 3. De arbeidsprestaties worden verdeeld over de eerste vijf dagen"},{"id":"e63","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-32af23e4046d664e29b8d8b3","quote":"Zij moet aan de arbeiders worden toegekend tijdens de ononderbro-"},{"id":"e64","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-32af23e4046d664e29b8d8b3","quote":"— één of meerdere dagen slecht weer voorkomen die, indien er geen"},{"id":"e65","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-32af23e4046d664e29b8d8b3","quote":"— zich een periode van gebrek aan werk aandient die, indien er geen"},{"id":"e66","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-b6a8003232284f9638d4c1f6","quote":"Art. 16. Bestaande akkoorden gesloten op het niveau van de Art. 16. Les accords d’entreprise existants qui comportent au moins\nondernemingen die globaal ten minste gelijkwaardige bepalingen globalement des dispositions équivalentes à celles de la présente\nbevatten als deze geregeld door deze overeenkomst, worden door deze convention collective de travail ne sont pas modifiés par la présente\novereenkomst niet gewijzigd. De geldigheidsduur van deze overeen- convention. La durée de validité de ces accords d’entreprise peut être\nkomsten kan verlengd worden tijdens de geldigheidsduur zoals prolongée pendant la période de validité définie à l’article 17.\nbepaald in artikel 17."}],"actor":{"text":"Employer of manual workers in a ready-mixed concrete company.","evidenceIds":["e1","e27","e28"]},"action":{"text":"May set working time at 10 hours per day, provided the average weekly working time over 1 April to 31 March does not exceed 40 hours, kept by paid full rest days and/or shorter schedules.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Normal start between 6:00 and at most 9:00; it may change individually and from day to day if the notice procedure of the work rules is respected (art. 3 § 1). Whatever the start, the worker is entitled to a full working day of eight hours (§ 2), except under the shorter schedules of art. 4bis § 4. Work is spread over the first five days of the week (§ 3). See lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c.","evidenceIds":["e59","e60","e61","e62","e4"]},{"text":"As a rule the 40-hour average is kept by granting rest days (art. 4bis § 1), at one rest day per 8 additional hours worked, to be granted within the 12-month period as soon as there are one or more bad-weather days, or a period of lack of work, that would otherwise have justified temporary unemployment (§ 2); the compensatory rest must fall on a day the worker would normally have worked. Rest must also be granted in full days when the internal limit of art. 26bis of the Labour Act of 16 March 1971 is reached (65 hours in the text of the 2009 agreement; art. 26bis, § 1bis of the Act itself has set 143 hours since 1 February 2017, and whether the 65 hours of the agreement still trigger the rest is not settled), or when the days of §§ 1 and 2 do not suffice before the end of the 12-month period (§ 3).","evidenceIds":["e29","e30","e31","e32","e45","e46","e63","e64","e65"]},{"text":"Art. 4ter says that art. 4bis leaves untouched the internal limit of 130 hours set by art. 3 of the agreement of 29 September 2005 (77062/CO/124). That agreement was repealed from 1 January 2014 by art. 14 § 3 of agreement 123050/CO/124 of 12 June 2014, so the 130-hour limit no longer rests on it; the Labour Act now sets 143 hours (art. 26bis, § 1bis).","evidenceIds":["e47","e48","e49","e45"]},{"text":"Beyond a pot of 24 hours recovered as full days, shorter schedules are allowed with a minimum of 6 hours a day, without interruption, and no negative balance.","evidenceIds":["e4","e5","e6","e7","e9"]},{"text":"The shorter-schedule regime of art. 4bis § 4 may be introduced only with the agreement of the union delegation or, where there is none, of the workers; that agreement is submitted through an employers' organisation to the joint committee for approval (art. 7 § 5 of agreement 80435 as completed by agreement 96323).","evidenceIds":["e22","e23","e24","e25","e26"]},{"text":"Where the starting time is changed under art. 3 § 1, the rest between two shifts is at least 11 hours (art. 4 § 1, third paragraph, as replaced).","evidenceIds":["e33"]},{"text":"Introduction of the new schedules (art. 7 of agreement 80435): the employer hands the agreement's text to the union delegation and informs its members beforehand, who sign a receipt (§ 2); without a union delegation, the workers are informed beforehand by posting a notice with the agreement's text in the company premises, and they sign a receipt, which may be a list of names and signatures (§ 3); after that prior information the company informs the chair of the joint committee, attaching a copy of the receipt (§ 4). The schedules are posted and form part of the work rules from the sending of that information to the chair (art. 8).","evidenceIds":["e34","e35","e36","e37","e38","e39","e40","e41"]}],"exceptions":[{"text":"Availability time: the 10-hour day (art. 4 § 1, second paragraph) and the overtime thresholds of 10 hours a day and 1,752 hours (art. 5, second paragraph) leave the rules on availability time unaffected. Under the royal decree of 12 July 2009 (in force 14 August 2009, implementing art. 19, third paragraph, 2° of the Labour Act), foreseen availability time of drivers and of non-driving loading and unloading staff in ready-mixed concrete undertakings, such as a driver's waiting time when loading or unloading or because of driving bans, is not working time, up to one hour a day and five hours a week.","evidenceIds":["e50","e51","e52","e53","e54","e55","e56","e57","e58"]},{"text":"Existing company agreements that, taken as a whole, contain provisions at least equivalent to those of agreement 80435 are not changed by it, and their validity can be extended while agreement 80435 is in force (art. 16 of the generally binding text). For such a company the working-time arrangement follows from the company agreement. The equivalence is judged on the whole agreement, not on the working-time rules alone; whether a company has such an agreement is a company fact. Agreement 96323, which replaced arts. 3 and 4 from 1 October 2009, does not say how art. 16 works with the replaced articles. Art. 4bis was inserted by the same agreement.","evidenceIds":["e66"]}],"timing":[{"text":"The rules summarised here are art. 4 of agreement 80435/CO/124 as replaced, and art. 4bis as inserted, by art. 3 of agreement 96323/CO/124 of 8 October 2009, in force from 1 October 2009. Agreement 96323 was made generally binding by the royal decree of 13 June 2010 (Gazette of 20 August 2010, third edition); agreement 80435 by the royal decree of 18 May 2008. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; 1 October 2009 is less than a year before 20 August 2010, so the replaced art. 4 and the new art. 4bis bind generally from 1 October 2009.","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21"]},{"text":"No later amendment of arts. 4 and 4bis is recorded: the PC 124 agreement of 19 March 2026 (199091/CO/124, deposited text) describes agreement 80435 as already amended by agreement 96323 of 8 October 2009 only, and itself replaces art. 11 (meal allowance) only.","evidenceIds":["e42","e43","e44"]}],"quantities":[{"text":"Overtime allowance due above 10 hours a day or 1,752 hours in the reference period; for availability time, see the exceptions.","evidenceIds":["e8","e52","e53"]}],"limitations":["Research packages rq-0853f8fa53cce28e580ed95798aeb8c8, rq-45a441b61022837d9bd4a1968a2d0d57, rq-835b074f5a2367847f413d16aacefef8 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-662cacc9c5b5b38d3436fcdb, p-67c76f2de85f22a2a95fbd7d.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Ready-mixed concrete CLA of 26 June 2006 (80435), amended by CLA of 8 October 2009 (96323), as summarised on the sheet; applies to manual workers of companies producing and/or supplying ready-mixed concrete and their employers.","EN p-b0e705ea26b68bb4922309fc and p-67c76f2de85f22a2a95fbd7d (art. 4ter, art. 5) are context; the sheet still gives art. 4ter with the inner limit of 130 hours under the CLA of 29 September 2005 (77062/CO/124), which was repealed from 1 January 2014 (see the conditions).","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Update 2026-12-09: the royal decree of 13 June 2010 binding agreement 96323 is now archived as pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 (Gazette of 20 August 2010, annex in Dutch and French), with the royal decree of 18 May 2008 binding 80435 (pc124-ready-mixed-work-regimes-cao-binding-2008-05-18). They settle what the sheet only asserted: art. 4 § 1 (10 hours a day), art. 4 § 2 (weekly average of 40 hours over 1 April to 31 March, kept by paid full rest days and/or shorter schedules, subject to art. 4bis) and art. 4bis § 4 (above a pot of 24 hours recovered in full days, shorter schedules of at least 6 hours a day, without interruption, no negative balance) read as summarised here and are generally binding from 1 October 2009. The effective dates follow from applying art. 32 to the dates in the decrees; the decrees do not state them. Also in the annex, and stated in the conditions: art. 4 § 1 keeps 11 hours of rest between two shifts when the start time is changed under art. 3 § 1; art. 4bis §§ 1 to 3 make rest days the rule (one rest day per 8 additional hours, to be granted on bad-weather days or in periods of lack of work, and in full days when the internal limit, 65 hours in that text, is reached); under the new art. 7 § 5 the art. 4bis § 4 regime needs the agreement of the union delegation or, without one, of the workers with approval by the joint committee. Date of 80435: the royal decree of 18 May 2008 dates the agreement 26 June 2006 (title, art. 1 and annex heading, both languages), as the posting sheet does; the deposited text, the amending agreement 96323 and the royal decree of 13 June 2010 say 22 June 2006. Registration number 80435/CO/124 is the same in all, so it is one agreement; which date is right is not settled. The overtime thresholds are art. 5 of 80435 in the 2008 Gazette annex (supplement due when working time exceeds 10 hours a day or 1,752 hours over the period of art. 4 § 2), which 96323 does not change.","LR5 improvement 2026-12-11: the title now states rest days as the rule (art. 4bis § 1) and shorter days only above the 24-hour pot with the art. 7 § 5 agreement; conditions were added for art. 4bis §§ 1 to 3 (rest days, full days at the internal limit, 65 hours in the 2009 text), the 11-hour rest of art. 4 § 1 and the introduction procedure of arts. 7 §§ 2-4 and 8 (Gazette annex of 2008, which 96323 completes only with § 5); the actor now cites art. 1 of 80435. Amendments after 2009, as far as the archive goes: agreement 199091 names 96323 as the only earlier amendment and changes art. 11 only; it is deposited text without an archived binding decree, and no FOD WASO search for later agreements is archived.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-01","evidenceIds":["e46","e14"],"note":"Latest start among the parts the record uses: the 143-hour limit in art. 26bis, § 1bis, of the Labour Act (Act of 5 March 2017, art. 5), in force 1 February 2017. The ready-mixed concrete rules of agreement 80435, as amended by agreement 96323, bind generally from 1 October 2009, the royal decree on availability time is from 14 August 2009 and the repeal of agreement 77062 from 1 January 2014, so most of the record applied earlier. The Act of 18 May 2026 repealed the third paragraph of § 1bis from 1 April 2026; the quoted sentence did not change."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63

- inputSha256: `5e75c7477ed9491656674acf09da1376b679adeabad35193a0079d35575a4ae7`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-fr/p-2d49c0ced609616351d8ab96 (context), fps-employment-posting-sheet-pc124-fr/p-dc807e46c9af2adbd467f22a (cited), fps-employment-posting-sheet-pc124-fr/p-e72561bcb6bb98560d00da61 (context), fps-employment-posting-sheet-pc124-en/p-5de34b6f9f8ab9ab550d87ac (context), fps-employment-posting-sheet-pc124-en/p-28515294c67895ae608f94b3 (cited), fps-employment-posting-sheet-pc124-en/p-da8e1e632877f43541dca2b3 (context), pc124-stamps-cao-binding-2014-04-28/p-f9b1e9865fdddb8948c9df9f (context), pc124-stamps-cao-binding-2014-04-28/p-31707deff862c801a993673a (cited), pc124-stamps-cao-binding-2014-04-28/p-cbbfd004b1bb9fd6d0c72915 (context), pc124-stamps-cao-binding-2014-04-28/p-2adc7c8aee3ca2770448b434 (cited), pc124-stamps-cao-binding-2014-04-28/p-3225c4af9b6ef6a930554311 (cited), pc124-stamps-cao-binding-2014-04-28/p-e95e3a7d1f0bdd36b33230ed (context), pc124-stamps-cao-binding-2014-04-28/p-4a2c0a2ca99ff4acae8d7bf9 (context), pc124-stamps-cao-binding-2014-04-28/p-d10d46e958a471bce2ddb2db (cited), pc124-stamps-cao-binding-2014-04-28/p-f5040f5c90ba411d942d3ec3 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-2026-10-15-flexi-jobs/p-7fba6b603f381e55e7e74f7c (context), pc124-cao-2026-10-15-flexi-jobs/p-aa28c3572e19e38f7dad0588 (cited), pc124-cao-2026-10-15-flexi-jobs/p-81adee40570179287ab541c3 (cited), pc124-cao-2026-10-15-flexi-jobs/p-b8fbfff853629a0e54116226 (context), pc124-cao-2026-10-15-flexi-jobs/p-43803c41e23c3814476710f5 (cited), pc124-cao-2026-10-15-flexi-jobs/p-f1240f4a203a0decb3b246ad (context), pc124-cao-2026-10-15-flexi-jobs/p-e94e3231a2fd2049aec1685c (cited), rsz-fbz-table-2027-1/p-e5faa90d231c9c411bc0b653 (context), rsz-fbz-table-2027-1/p-e193ee9a801d2969ed8c7dda (cited), rsz-fbz-table-2027-1/p-b23d576641723cb8ce5c2895 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), pc124-cao-2026-10-15-flexi-jobs/p-634b20584378e56a2efb9a54 (context), pc124-cao-2026-10-15-flexi-jobs/p-e14c380063eee24b2bc23893 (cited), pc124-cao-2026-10-15-flexi-jobs/p-2e2a59ea9e9e8f7313ec3eae (context), pc124-stamps-cao-binding-2019-06-23/p-2ecbccdeb1170620c0bd7927 (context), pc124-stamps-cao-binding-2019-06-23/p-ab1a72d8fbd8ce333f618f10 (cited), pc124-stamps-cao-binding-2019-06-23/p-257c643c8b6e1dc4a214595e (context), pc124-stamps-cao-binding-2019-06-23/p-817354f82bc777940b4e16b2 (cited), pc124-stamps-cao-binding-2019-06-23/p-0471cc1b388e8664578b6ceb (context)

```json
{"schemaVersion":"1.2.0","id":"lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63","kind":"definition","title":"PC 124 fidelity stamps CLA also covers temporary agency workers and their agencies, but not student contracts; flexi-job workers excluded by a sector agreement from 1 July 2026 (binding effect partly open)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-dc807e46c9af2adbd467f22a","quote":"Article 1er. § 1. La présente convention s'applique également aux intérimaires occupés chez une"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-dc807e46c9af2adbd467f22a","quote":"La présente convention collective de travail ne s'applique pas aux occupations des personnes avec un"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-28515294c67895ae608f94b3","quote":"Article 1. § 1. This CLA also applies to temporary workers employed by a company referred to in"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-28515294c67895ae608f94b3","quote":"This CLA is not applicable to people employed with a student employment contract."},{"id":"e5","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-31707deff862c801a993673a","quote":"is deze overeenkomst eveneens van toepassing op de uitzendkrachten tewerkgesteld bij een onderneming bedoeld in het 1e lid, en op het uitzendkantoor dat hen ter beschikking stelt."},{"id":"e6","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-31707deff862c801a993673a","quote":"Deze collectieve arbeidsovereenkomst is niet van toepassing op de tewerkstellingen van personen met een arbeidsovereenkomst voor studenten, bedoeld in titel VII van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten."},{"id":"e7","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-3225c4af9b6ef6a930554311","quote":"28 APRIL 2014. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 september 2013"},{"id":"e8","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-2adc7c8aee3ca2770448b434","quote":"Inhoudstafel van 19 augustus 2014"},{"id":"e9","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-d10d46e958a471bce2ddb2db","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2013."},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e12","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-aa28c3572e19e38f7dad0588","quote":"Artikel 6. Voor de arbeiders tewerkgesteld met Article 6. Pour les ouvriers occupés sous\neen flexi-job overeenkomst door een contrat flexi-job par une entreprise visée à\nonderneming bedoeld in artikel 1 zijn de l'article 1er, les cotisations sectorielles de\nsectorale bestaanszekerheidsbijdragen, sécurité d'existence, y compris les cotisations\ninclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres\nen weerverletzegels, niet verschuldigd. intempéries, ne sont pas dues."},{"id":"e13","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-81adee40570179287ab541c3","quote":"artikel 1 zijn bijgevolg uitgesloten van alle conséquent exclus de tous les avantages\nsectorale bestaanszekerheidsvoordelen. sectoriels de sécurité d'existence."},{"id":"e14","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-43803c41e23c3814476710f5","quote":"Ze treedt in werking op 1juli 2026 en verstrijkt op entre en vigueur le 1er juillet 2026 et expire le 30\n30juni 2027. juin 2027."},{"id":"e15","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-e94e3231a2fd2049aec1685c","quote":"komst van 16juli 2026 betreffende de flexi-jobs travail du 16 juillet 2026 relative aux flexi-jobs"},{"id":"e16","sourceId":"rsz-fbz-table-2027-1","passageId":"p-e193ee9a801d2969ed8c7dda","quote":"De forfaitaire en procentuele bestaanszekerheidsbijdragen worden niet geïnd voor de flexi werknemers. (CAO van 16 juli 2026)"},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e18","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-e14c380063eee24b2bc23893","quote":"eveneens van toepassing op de uitzendkrachten également aux intérimaires occupés chez une"},{"id":"e19","sourceId":"pc124-cao-2026-10-15-flexi-jobs","passageId":"p-e14c380063eee24b2bc23893","quote":"het 1e lid, en op het uitzendkantoor dat hen ter d'intérim qui les mettent à disposition."},{"id":"e20","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-ab1a72d8fbd8ce333f618f10","quote":"De bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de valorisatie van de getrouwheidszegels zijn evenwel niet van toepassing op de buitenlandse werkgever gevestigd in één van de Lidstaten van de Europese Unie en op de arbeiders die zij tijdelijk in België tewerkstellen, wanneer deze arbeiders, voor de periode van tewerkstelling in België, reeds voordelen genieten, die vergelijkbaar zijn met de getrouwheidszegels."},{"id":"e21","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-ab1a72d8fbd8ce333f618f10","quote":"De bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de valorisatie van de weerverletzegels zijn niet van toepassing op buitenlandse werkgevers en op de arbeiders die zij tijdelijk in België tewerkstellen."},{"id":"e22","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-817354f82bc777940b4e16b2","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2019."}],"actor":{"text":"Temporary work agencies supplying temporary workers to a PC 124 company.","evidenceIds":["e1","e3","e5"]},"action":{"text":"The fidelity stamps CLA applies to these temporary workers and agencies (with reference to article 12 of the Act of 24 July 1987 on temporary work), subject to the exceptions below.","evidenceIds":["e1","e3","e5"]},"exceptions":[{"text":"Not applicable to persons employed under a student employment contract (Title VII of the Act of 3 July 1978).","evidenceIds":["e2","e4","e6"]},{"text":"Flexi-job workers, from 1 July 2026 to 30 June 2027: under arts. 6 and 8 of the PC 124 agreement of 15 October 2026 on flexi-jobs (202768/CO/124, replacing the agreement of 16 July 2026) the sectoral subsistence-security contributions, including those for fidelity and bad-weather stamps, are not due for workers employed under a flexi-job contract by an undertaking referred to in its art. 1, and these workers are excluded from all sectoral subsistence-security benefits. Its art. 1 makes the agreement applicable to temporary agency workers at a PC 124 undertaking and to the agencies that supply them. No royal decree making that agreement generally binding is archived: it binds the signatory organisations and their member employers (art. 19 of the Act of 5 December 1968); whether it also binds other employers and agencies is open. The RSZ table for the first quarter of 2027 (instruction, not law) says, without distinction between employers, that the flat-rate and percentage subsistence-security contributions are not collected for flexi-job workers; it does not name the stamp contributions. See lk-d3319921-0c1f-48c2-86fe-a0f882072aff.","evidenceIds":["e18","e19","e12","e13","e14","e15","e16","e17"]},{"text":"Foreign employers and the workers they employ temporarily in Belgium, since 1 January 2019 (art. 1, § 2, as replaced by agreement 151099/CO/124): the provisions on contributions and on the issue and valuation of bad-weather stamps do not apply to them; those for fidelity stamps do not apply to an employer established in an EU Member State whose workers already receive comparable benefits for the period of work in Belgium (see lk-9dfdd19f-4997-4ef3-bb3c-a36c482b7cda).","evidenceIds":["e20","e21","e22"]}],"timing":[{"text":"The stamps agreement of 12 September 2013 (117345/CO/124) is in force from 1 September 2013 and was made generally binding by the royal decree of 28 April 2014 (Belgian Official Gazette of 19 August 2014). Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication, so here from 1 September 2013.","evidenceIds":["e7","e8","e9","e10","e11"]}],"limitations":["Research package rq-7ced6afe4056f7cb5631b0145eae8fc5 (batch P1-034). Passages cited as surrounding context or as the parallel language version, outside these packages: p-28515294c67895ae608f94b3.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. The agreement text and the royal decrees that make it generally binding are archived separately (see the next limitation); amendments after 2019 were not checked.","Fidelity stamps CLA of 12 September 2013 (117345), amended by CLA of 14 February 2019 (151099), as summarised on the sheet. Both royal decrees that make these agreements generally binding are archived with the agreement text annexed: pc124-stamps-cao-binding-2014-04-28 (royal decree of 28 April 2014, Belgian Official Gazette of 19 August 2014) and pc124-stamps-cao-binding-2019-06-23 (royal decree of 23 June 2019, Belgian Official Gazette of 11 July 2019). The 2019 agreement replaces art. 1 § 2 and adds § 3; it leaves art. 1 § 1 unchanged. The collecting body of article 6 is OPOC/PDOK (Employers' Office for the Organisation and Control of Welfare Schemes).","EN passage p-28515294c67895ae608f94b3 is context outside the packages.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","The cited article 1 § 1 only sets the personal scope of the fidelity stamps CLA (agency workers and their agencies in, student contracts out); § 2 and the flexi-job agreement limit it further, see the exceptions; the duties themselves are in other articles (contributions in arts. 2 to 4, guidelines in art. 24).","Art. 6 of the flexi-job agreement speaks of workers employed \"by an undertaking referred to in art. 1\", while an agency worker is employed by the agency, which art. 1 names in a separate paragraph. The text does not say expressly that art. 6 covers agency workers with a flexi-job contract.","Whether § 2 on foreign employers also covers a foreign temporary work agency is not stated expressly."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-01","evidenceIds":["e14","e9","e22"],"note":"Latest start among the parts the record uses: the flexi-job exclusion (PC 124 agreement of 15 October 2026, art. 8), from 1 July 2026; its binding effect on employers that are not members of a signatory organisation is open, as the record says. The main rule is older: the stamps agreement of 12 September 2013 applies from 1 September 2013 and the exceptions for foreign employers from 1 January 2019. An earlier version of the rule without the flexi-job exclusion applied before 1 July 2026."},"applicationUntil":{"status":"UNKNOWN","note":"The stamps agreement has no end date in the archived text, but the flexi-job exclusion expires on 30 June 2027 (e14). Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9b544207-a699-4a65-aef1-e76b97525ff7

- inputSha256: `68852d1f5141b08a288811a84cef776323f8f941c48c8c070bd546c060306857`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-fr/p-cf0392686f3f69cf4a84a08d (context), fps-employment-posting-sheet-pc124-fr/p-32a0d5a30f5087becd450d16 (cited), fps-employment-posting-sheet-pc124-fr/p-35fa68168764e509ddb298c8 (context), fps-employment-posting-sheet-pc124-en/p-67c76f2de85f22a2a95fbd7d (context), fps-employment-posting-sheet-pc124-en/p-5888d9675434a7b370962362 (cited), fps-employment-posting-sheet-pc124-en/p-fa9b2c03d4f202f9baf36b5f (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-144d8c996ebbe9f4c1eb2ab5 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-cccc1acf11550cebf4167fb7 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-6780e0cfdd15b51e9c38671c (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-df281f6ba77501ca2b2c453b (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-7dc921eff98d1273d6002fc6 (cited), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-4b47f5b037d39ffd79706ea4 (context), fps-employment-posting-sheet-pc124-en/p-e2eec1abb943ba98d0b5dc51 (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-5fcc4da260a6cd6853dee24f (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-74bd948084b565bc505d5fc7 (cited), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-62b69b07b8d14c2f459bd7fd (context), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-acd2d8cfc34886f554f16d85 (cited), pc124-cao-2006-06-22-ready-mixed-work-regimes/p-b86bbe7b0ce133f95547b41a (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-e6ec5df21883f33f8b677d52 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-7e4aa98d8a98db856e7a15cd (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-1e3abba3a25342132e80ac79 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-666ea0bd8932b84f56b5ad24 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-1704ad5484a9f18c80b6c444 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-7106f84ffa33bb2975393248 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-b6a8003232284f9638d4c1f6 (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-a93bbef6228a10cf6903ad8f (cited), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-d7cddc7fb9cd4e9e696565c1 (context), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-4b770df28f2cecafbb0ed788 (cited), pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13/p-c4c4a49c2fcce1687a6241e7 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-ready-mixed-work-regimes-cao-binding-2008-05-18/p-e0cfae2024fe9528ccc4df48 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9b544207-a699-4a65-aef1-e76b97525ff7","kind":"financial","title":"PC 124 ready-mixed concrete (agreement 80435, art. 10): wage supplement of 10% of the scale hourly wage before 7 a.m. and after 7 p.m., or 25% after 10 p.m. and before 6 a.m., not cumulative","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-32a0d5a30f5087becd450d16","quote":"Art. 10. Un supplément de salaire égal à 10% du taux horaire barémique est accordé pour les"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-5888d9675434a7b370962362","quote":"Art. 10. A wage supplement of 10% calculated on the scaled hourly wage is awarded for work"},{"id":"e3","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-cccc1acf11550cebf4167fb7","quote":"Art. 10. Een loontoeslag van 10 pct. berekend op het baremieke"},{"id":"e4","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-cccc1acf11550cebf4167fb7","quote":"Een loontoeslag van 25 pct. wordt toegekend voor de prestaties"},{"id":"e5","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-7dc921eff98d1273d6002fc6","quote":"Artikel 10. Een loontoeslag van 10 % berekend op"},{"id":"e6","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-7dc921eff98d1273d6002fc6","quote":"Een loontoeslag van 25 % wordt toegekend voor"},{"id":"e7","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-32a0d5a30f5087becd450d16","quote":"Un supplément de salaire égal à 25% est accordé pour les prestations effectuées après 22 heures le"},{"id":"e8","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-cccc1acf11550cebf4167fb7","quote":"niet cumuleerbaar met de loonstoeslag zoals voorzien in de vorige lid."},{"id":"e9","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-fa9b2c03d4f202f9baf36b5f","quote":"Art.17. This CLA comes into effect on 1 July 2006 and is concluded for an indefinite period"},{"id":"e10","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-74bd948084b565bc505d5fc7","quote":"in werking op 1 juli 2006."},{"id":"e11","sourceId":"pc124-cao-2006-06-22-ready-mixed-work-regimes","passageId":"p-acd2d8cfc34886f554f16d85","quote":"CAO van 22juni2006 CCT du 22 juin 2006"},{"id":"e12","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7e4aa98d8a98db856e7a15cd","quote":"18 MEI 2008. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e13","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-7e4aa98d8a98db856e7a15cd","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2006,"},{"id":"e14","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-e6ec5df21883f33f8b677d52","quote":"BELGISCH STAATSBLAD — 03.07.2008 − Ed. 4 — MONITEUR BELGE"},{"id":"e15","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-1704ad5484a9f18c80b6c444","quote":"mer 80435/CO/124)"},{"id":"e16","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-a93bbef6228a10cf6903ad8f","quote":"een onbepaalde tijd. Zij treedt in werking op 1 juli 2006."},{"id":"e17","sourceId":"pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13","passageId":"p-4b770df28f2cecafbb0ed788","quote":"van 22 juni 2006 betreffende de uitwerking van nieuwe arbeids-"},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e20","sourceId":"pc124-ready-mixed-work-regimes-cao-binding-2008-05-18","passageId":"p-b6a8003232284f9638d4c1f6","quote":"Art. 16. Bestaande akkoorden gesloten op het niveau van de Art. 16. Les accords d’entreprise existants qui comportent au moins\nondernemingen die globaal ten minste gelijkwaardige bepalingen globalement des dispositions équivalentes à celles de la présente\nbevatten als deze geregeld door deze overeenkomst, worden door deze convention collective de travail ne sont pas modifiés par la présente\novereenkomst niet gewijzigd. De geldigheidsduur van deze overeen- convention. La durée de validité de ces accords d’entreprise peut être\nkomsten kan verlengd worden tijdens de geldigheidsduur zoals prolongée pendant la période de validité définie à l’article 17.\nbepaald in artikel 17."}],"actor":{"text":"Employer of manual workers in an undertaking producing and/or supplying ready-mixed concrete (joint committee 124).","evidenceIds":["e1","e2"]},"action":{"text":"Pays a supplement of 10% of the scale hourly wage for work before 7 a.m. and after 7 p.m., and of 25% for work after 10 p.m. and before 6 a.m.","evidenceIds":["e3","e4","e5","e6","e1","e7","e2"]},"conditions":[{"text":"The 25% supplement cannot be combined with the 10% supplement.","evidenceIds":["e8"]}],"exceptions":[{"text":"Existing company agreements that, taken as a whole, contain provisions at least equivalent to those of agreement 80435 are not changed by it, and their validity can be extended while agreement 80435 is in force (art. 16 of the generally binding text). For such a company the wage supplements follow from the company agreement. The equivalence is judged on the whole agreement, not on the wage supplements alone; whether a company has such an agreement is a company fact.","evidenceIds":["e20"]}],"timing":[{"text":"Agreement 80435 (dated 22 June 2006 in its own text) is in force from 1 July 2006 for an indefinite period.","evidenceIds":["e9","e10","e11"]},{"text":"Binding force: agreement 80435/CO/124 was made generally binding by the royal decree of 18 May 2008 (Gazette of 3 July 2008, fourth edition), which dates the agreement 26 June 2006 and reproduces it as annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2006, more than a year before 3 July 2008, so it binds generally from 3 July 2007 at the earliest. The royal decree of 13 June 2010 that binds the amending agreement 96323 dates the same agreement 22 June 2006.","evidenceIds":["e12","e13","e14","e15","e16","e17","e18","e19"]}],"quantities":[{"text":"10% of the scale hourly wage before 7 a.m. and after 7 p.m.; 25% after 10 p.m. and before 6 a.m.","evidenceIds":["e3","e4"]}],"limitations":["Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026) and FPS Employment (SPF ETCS) posting information sheet for joint committee 124, French version (dernière adaptation 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","Ready-mixed concrete CLA 80435, amended by CLA of 8 October 2009 (96323), as summarised on the sheet, which dates 80435 '26 June 2006' in both languages; the agreement itself and the 2026 amendment say 22 June 2006; applies to manual workers of companies producing and/or supplying ready-mixed concrete and their employers.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","The text gives the 10% rate 'berekend op het baremieke uurloon' and does not repeat that basis for the 25% rate; that the 25% is calculated on the same basis is a reading. Agreement 199091 of 19 March 2026 changes only the meal allowance of art. 11.","Split on 23 December 2026 from lk-c04b75c5-817c-4236-9627-4ad593b13db5; this record states only the wage supplements of art. 10.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"CAO","relationships":[{"type":"SPLIT_FROM","target":"lk-c04b75c5-817c-4236-9627-4ad593b13db5","evidenceIds":["e3"],"note":"Atomic successor: the wage supplements of art. 10."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-07-03","evidenceIds":["e16","e14","e18","e19"],"note":"Arts. 10 and 16 of agreement 80435 are in force from 1 July 2006, but the royal decree making the agreement generally binding was published on 3 July 2008 and, under art. 32 of the Act of 5 December 1968, reaches back at most one year. The amending agreements of 8 October 2009 and 19 March 2026 do not change art. 10. The organisations that signed the agreement and their members were bound from 1 July 2006."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-55db2d4e-9368-4791-8cbd-e0f22d61e444

- inputSha256: `43a7f785155e02bf24360fb2b2e182b692d6c17c0bbf60e60ac5bb50adb5c3b3`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-e680b244339027f674172ea0 (context), labour-act-1971/p-121770d601780853e9c32a7a (cited), labour-act-1971/p-b1b2620b0375fa0dd3c87764 (cited), labour-act-1971/p-30572a674f52503287340477 (context), labour-act-1971/p-486dd6ab912ed2a5e57e6811 (cited), labour-act-1971/p-cc64248a0e5facaae025e8a0 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context), fod-waso-working-time-and-reduction/p-45faf50505d414e8c0bd5190 (context), fod-waso-working-time-and-reduction/p-e0d25d476532a1335b17f056 (cited), fod-waso-working-time-and-reduction/p-bb3104041cc8664ac2316d94 (context), labour-act-1971/p-02f08231cffd1fe35e64f302 (context), labour-act-1971/p-0eee8e198ce7f5e34d6a54a9 (cited), labour-act-1971/p-1457fc4996abf1e76d9c1b92 (context), labour-act-1971/p-46e096d631cc5f1c5a58fbb5 (context), pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06/p-b8b08e0a30b6416ccc171901 (cited), pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06/p-00afad57bd0d2751b223ed30 (cited), pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06/p-34a058fb3bd2964a419154f7 (context), pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06/p-ba5e042e084085cb3b25d937 (cited), pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06/p-bb4a46d57ffa38260883c5c8 (cited), pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06/p-6b552064db50ca3d1cee19ac (cited), pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06/p-264521b4f463d9654b38b068 (context), pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06/p-21d5653731b15e4cadecc643 (cited), pc124-cao-2014-06-12-working-time-organisation/p-7d5aaa3f1ac2f5173032ec19 (context), pc124-cao-2014-06-12-working-time-organisation/p-4b41ac51315f844bc06b6c5e (cited), pc124-cao-2014-06-12-working-time-organisation/p-5bedb022b48629b69219fe68 (context), pc124-cao-2014-06-12-working-time-organisation/p-2688698f0d5fae4f0416e78b (context), pc124-cao-2014-06-12-working-time-organisation/p-9a5624df4e32b292b0ce1e56 (cited), pc124-cao-2014-06-12-working-time-organisation/p-e5922c1906aef793097309e4 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-fdecc95ae80dc6e03d970048 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-ad8134cffde1053909ca2b1b (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-c5fa099f2a7970b464f2ce6b (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-cf7e33d11324c9a35fd44088 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-5149cec3fcd17412981dd2ce (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-3550dab3ca1ccd0acbd60be7 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-f193eaf0f2bf28465df842aa (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-591fc85f3c2105a6185b3e34 (cited), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-fdb0b025ce4eb15762f41169 (context), labour-act-1971/p-5159e3ed5a47f964ed97d39d (cited), labour-act-1971/p-267d9e455235e379c9137f5f (cited), labour-act-1971/p-d4ab5a3e7943bd6840216d67 (cited), labour-act-1971/p-eb6a6fa9842a591b0eed81f4 (context), voluntary-overtime-social-penal-code-act-2026-05-18/p-25f9b0ff362a185c4190da2a (context), voluntary-overtime-social-penal-code-act-2026-05-18/p-c9752298e6496306b6c58778 (cited), voluntary-overtime-social-penal-code-act-2026-05-18/p-c1a57754649aa12425fd8167 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-55db2d4e-9368-4791-8cbd-e0f22d61e444","kind":"threshold","title":"Labour Act art. 26bis §§ 1bis and 2bis: internal limit of 143 hours above the average (280 for certain PC 124 road works), and 91 hours a year the worker may ask not to count (raisable to 130 or 143); voluntary overtime is left out of the average","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"mag op geen enkel ogenblik de totale duur van de verrichte arbeid de toegelaten gemiddelde arbeidsduur over dezelfde referteperiode, vermenigvuldigd met het aantal weken of delen van een week die reeds in deze referteperiode verlopen zijn, overschrijden met meer dan 143 uren."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Een collectieve arbeidsovereenkomst die door de Koning algemeen verbindend verklaard is, kan die grens van 143 uren verhogen."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Op vraag van de werknemer worden 91 uren per kalenderjaar, gepresteerd overeenkomstig artikel 25 of artikel 26"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"niet aangerekend bij de berekening van het gemiddelde bedoeld in paragraaf 1 en niet in aanmerking genomen voor de naleving van de grens bedoeld bij paragraaf 1bis."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"De werknemer moet deze vraag gesteld hebben nog voor de betaalperiode gedurende welke de prestaties werden verricht, verlopen is."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Deze 91 uren kunnen worden verhoogd tot 130 uren of tot 143 uren volgens de procedures vastgesteld door de Koning."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-486dd6ab912ed2a5e57e6811","quote":"Afdeling 2. - Arbeidsduur."},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Om dit gemiddelde te berekenen, wordt geen rekening gehouden met de overschrijdingen van de in de artikelen 19 en 20 vastgestelde grenzen die voortvloeien uit de toepassing [2 van de artikelen 25bis en]2 26, § 1, 1° en 2°."},{"id":"e21","sourceId":"fod-waso-working-time-and-reduction","passageId":"p-e0d25d476532a1335b17f056","quote":"De in de betrokken referteperiode gepresteerde overuren die geen recht doen ontstaan op inhaalrust (bv. vrijwillige overuren) worden niet meegerekend in de interne grens."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-0eee8e198ce7f5e34d6a54a9","quote":"Voor de toepassing van de artikelen 26bis en 29 wordt rekening gehouden met de arbeidsduur zoals vastgesteld bij de collectieve arbeidsovereenkomst"},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-0eee8e198ce7f5e34d6a54a9","quote":"die in de onderneming van toepassing is zelfs indien deze niet bij koninklijk besluit algemeen verbindend werd verklaard."},{"id":"e24","sourceId":"fod-waso-working-time-and-reduction","passageId":"p-e0d25d476532a1335b17f056","quote":"(Wekelijkse arbeidsduur (40u of CAO) X Aantal weken verstreken in de referteperiode) + 143 uren"},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"zijn enkel toegelaten op voorwaarde dat gedurende een periode van een trimester, gemiddeld niet langer dan 40 uren per week wordt gewerkt."},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen, alsmede door of krachtens een collectieve arbeidsovereenkomst, de periodes van schorsing van de uitvoering van de arbeidsovereenkomst bepaald in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten"},{"id":"e27","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"gelden als arbeidsduur voor de berekening van de gemiddelde arbeidsduur, bedoeld in het eerste lid."},{"id":"e28","sourceId":"labour-act-1971","passageId":"p-b1b2620b0375fa0dd3c87764","quote":"Ingeval een hoger maximum dan 65 uren werd vastgesteld op grond van het vorige lid, kan de Koning de grens vastgesteld in paragraaf 1bis verhogen."},{"id":"e29","sourceId":"pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06","passageId":"p-00afad57bd0d2751b223ed30","quote":"1° de arbeiders en arbeidsters tewerkgesteld door de ondernemingen die hoofdzakelijk wegenwerken uitvoeren (met uitsluiting van het aanleggen van ondergrondse leidingen en -kabels) en voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken;"},{"id":"e30","sourceId":"pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06","passageId":"p-ba5e042e084085cb3b25d937","quote":"In uitvoering van artikel 26bis, § 1bis van de arbeidswet van 16 maart 1971 wordt de interne grens opgetrokken tot 280 uren tijdens de referteperiode voor arbeiders tewerkgesteld aan de in artikel 1 geviseerde werken."},{"id":"e31","sourceId":"pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06","passageId":"p-bb4a46d57ffa38260883c5c8","quote":"Zij treedt in werking op 1 juli 2019."},{"id":"e32","sourceId":"pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06","passageId":"p-21d5653731b15e4cadecc643","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 30 september 2019"},{"id":"e33","sourceId":"pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06","passageId":"p-b8b08e0a30b6416ccc171901","quote":"Gegeven te Brussel, 6 maart 2020."},{"id":"e34","sourceId":"pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06","passageId":"p-6b552064db50ca3d1cee19ac","quote":"van 1 april 2020"},{"id":"e35","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-4b41ac51315f844bc06b6c5e","quote":"arbeider kan kiezen om niet te recupereren bij"},{"id":"e36","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-9a5624df4e32b292b0ce1e56","quote":"maximaal 143 uur per jaar gebracht."},{"id":"e37","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-ad8134cffde1053909ca2b1b","quote":"§ 2. Zijn niet begrepen in dit maximum van 91 uur (143 uur in geval van toetreding) per jaar waarvoor de arbeider kan kiezen om af te zien van inhaalrust, de uren gebaseerd op artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983."},{"id":"e38","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-ad8134cffde1053909ca2b1b","quote":"bedraagt het aantal uren waarvoor de arbeider kan kiezen om af te zien van inhaalrust maximaal 180 uur per jaar."},{"id":"e39","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-5149cec3fcd17412981dd2ce","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e40","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-3550dab3ca1ccd0acbd60be7","quote":"Gegeven te Brussel, 10 april 2015."},{"id":"e41","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-591fc85f3c2105a6185b3e34","quote":"Inhoudstafel van 6 mei 2015"},{"id":"e42","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e43","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar."},{"id":"e44","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De arbeidsduur voor jeugdige werknemers mag niet meer bedragen dan acht uren per dag en veertig uren per week."},{"id":"e45","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De Koning kan op eensluidend advies van het paritair orgaan bedoeld in artikel 47, een hogere dagelijkse en wekelijkse grens vaststellen tot een maximum van tien uren per dag en vijftig uren per week bij toepassing van artikel 26."},{"id":"e46","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26."},{"id":"e47","sourceId":"labour-act-1971","passageId":"p-d4ab5a3e7943bd6840216d67","quote":"Behoudens afwijking toegestaan door de in artikel 32, § 1, tweede lid, bedoelde ambtenaar wordt de inhaalrust ineens genomen vóór het einde van de week welke volgt op die waarin het overwerk is verricht."},{"id":"e48","sourceId":"labour-act-1971","passageId":"p-b1b2620b0375fa0dd3c87764","quote":"(3)<W 2026-05-18/09, art. 3, 051; Inwerkingtreding : 01-04-2026>"},{"id":"e49","sourceId":"voluntary-overtime-social-penal-code-act-2026-05-18","passageId":"p-c9752298e6496306b6c58778","quote":"Dit hoofdstuk heeft uitwerking met ingang van 1 april 2026"}],"actor":{"text":"Employer and employee tracking overtime within the art. 26bis reference period, within the scope of chapter III, section 2 of the Labour Act (see exceptions).","evidenceIds":["e1","e3","e7"]},"action":{"text":"At no point in the reference period may total hours worked exceed the permitted average times the weeks elapsed by more than 143 hours (280 hours for certain road works, see exceptions). At the worker's request 91 hours per calendar year of overtime under art. 25 or art. 26, § 1, 3° are not counted for the average or the internal limit. Voluntary overtime (art. 25bis) and overtime under art. 26, § 1, 1° and 2° are left out of the average without any request (art. 26bis, § 1); according to the FPS Employment (guidance, not law), overtime that gives no right to catch-up rest, such as voluntary overtime, does not count for the internal limit either.","evidenceIds":["e1","e3","e4","e20","e21"]},"conditions":[{"text":"The worker asks before the end of the pay period in which the hours were worked.","evidenceIds":["e5"]},{"text":"The permitted average is 40 hours a week or the working time fixed by the collective agreement that applies in the company, even if that agreement is not generally binding (arts. 26bis, § 1, and 28, § 4; the FPS Employment uses the same formula). Public holidays, rest days under a collective agreement and periods of suspension of the employment contract count as working time for the average (art. 26bis, § 1; see lk-cac3c222-329a-44f3-9796-ba332ae18595).","evidenceIds":["e22","e23","e24","e25","e26","e27"]}],"exceptions":[{"text":"A generally binding collective agreement may raise the 143-hour limit (§ 1bis), and so may the King where he has set a maximum higher than 65 hours under § 3. The 91 hours can be raised to 130 or 143 by procedures set by the King (§ 2bis).","evidenceIds":["e2","e6","e28"]},{"text":"Construction, road works: the limit is 280 hours for manual workers of companies that mainly carry out road works (not the laying of underground pipes and cables) and whom the authorities require to work at weekends, on public holidays or at night (arts. 1 and 3 of agreement 155213/CO/124 of 30 September 2019, in force from 1 July 2019, made generally binding by the royal decree of 6 March 2020, Gazette of 1 April 2020; see lk-2b2dca7a-afa3-4341-a868-e4bc8458612b).","evidenceIds":["e29","e30","e31","e32","e33","e34"]},{"text":"Construction, hours not to be recovered: a PC 124 employer can raise the 91 hours to at most 143 a year through the accession procedure of agreement 123050/CO/124 of 12 June 2014 (made generally binding by the royal decree of 10 April 2015, Gazette of 6 May 2015; art. 5, § 1; see lk-ee8be655-010c-4ce4-8927-636e8c204e33). Hours worked under art. 7 of royal decree no. 213 are not part of that quota; combined with overtime under art. 25 or art. 26, § 1, 3° the hours for which the worker may give up catch-up rest are at most 180 a year (art. 5, § 2; see lk-3f3ffb6b-3b3c-438b-8b3e-bdb5634ec455).","evidenceIds":["e35","e36","e37","e38","e39","e40","e41"]},{"text":"Young workers (art. 2: minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; the King may make the youth provisions applicable to workers aged 18 to 21) have a fixed limit of eight hours a day and forty hours a week, which the King may raise only where art. 26 applies (art. 31; see lk-70c8b821-a27d-49c7-8788-86fe44aad10c). They may do overtime only in the cases of art. 26 (art. 32, § 1) and take equal catch-up rest before the end of the following week, unless the official designated by the King allows a deviation (art. 33, § 1; see lk-9159858f-fae9-474e-9543-e38d9e618a83). The 143 hours give no room above those limits, and art. 33 has no choice to give up the rest.","evidenceIds":["e42","e43","e44","e45","e46","e47"]},{"text":"Chapter III, sections 1, 2 and 4 to 7 (art. 26bis is in section 2) do not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14"]},{"text":"Sections 2 and 4 to 7 of chapter III also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3).","evidenceIds":["e7","e15","e16"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e17","e18","e19"]}],"timing":[{"text":"Request before the pay period of the hours expires.","evidenceIds":["e5"]}],"quantities":[{"text":"Internal limit 143 hours (280 hours for the PC 124 road works in the exceptions); 91 hours per calendar year (130 or 143 by procedure).","evidenceIds":["e1","e3","e6","e30"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","Quotes are exact extracted text of the archived HTML; some were cut.","The accession procedure of the PC 124 agreement of 12 June 2014 also names the internal limit, but the Act itself has set that limit at 143 hours since 1 February 2017 (see lk-980fb672-e4d9-44be-a863-e2d8476f7a6a). The Act counts the 91 hours per calendar year; the agreement says \"per year\" without defining it.","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; apart from the texts cited in the exceptions they are not covered here and must be checked separately. No executable rule; empty collections do not imply absence.","The royal decrees that designate managerial posts and positions of trust, or that extend or limit the exclusions, were not read for this record.","That voluntary overtime does not count for the 143-hour limit rests on FPS Employment guidance: § 1bis itself speaks of the total duration of the work performed and does not exclude it. The archived texts do not settle whether hours worked under art. 7 of royal decree no. 213 count for the average and the internal limit.","That art. 26bis, § 2bis, gives young workers no choice to give up catch-up rest is read from art. 33, which grants the rest without such a choice; the Act does not say so expressly."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e48","e49"],"note":"Start of the current wording of art. 26bis of the Labour Act: art. 3 of the Act of 18 May 2026 repealed the third paragraph of § 1bis from 1 April 2026. The other parts are older: the 143 hours since 1 February 2017, the 91 hours since 1 October 2013, the 280 hours for road works since 1 July 2019. An earlier wording applied before 1 April 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-bc90678a-e18c-43b6-a186-198a98bc976c

- inputSha256: `69c54859f4827695d275f8c0b3d75421e7b7b6c6e9608bc402f1c42caf2c441c`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-18982cf9c145b3edc33bfa04 (context), labour-act-1971/p-9bdf5f20376c001a03a4afce (cited), labour-act-1971/p-5da024104fd972fcea367939 (context), labour-act-1971/p-334bcb8a1bdca3ad7ce53505 (context), labour-act-1971/p-556855eba5bccfe33a59db75 (cited), nar-cao-46-night-work-coordinated/p-0494df8b4ae7df3ae3b57a1a (context), nar-cao-46-night-work-coordinated/p-967bf46da6cf1b46c60887bb (cited), nar-cao-46-night-work-coordinated/p-ebd6f9095b684debfaa82af2 (context), nar-cao-46-night-work-coordinated/p-afce2d25b0373867f42ec9c5 (context), nar-cao-46-night-work-coordinated/p-25dc738a43515346388e426e (cited), nar-cao-46-night-work-coordinated/p-112edc7e45708a296184ed5a (context), nar-cao-46-binding-gazette-1990-06-13/p-45c7bb2e14017d85d9c2c3cb (context), nar-cao-46-binding-gazette-1990-06-13/p-0c3f07968c0b5ee1276d8fed (cited), nar-cao-46-binding-gazette-1990-06-13/p-32419ed72e7c3cce6e57effa (context), nar-cao-46-binding-gazette-1990-06-13/p-ff814f8a8d022ec41fd940c4 (context), nar-cao-46-binding-gazette-1990-06-13/p-a6d0a7ac5bdbd7ed95cbfdb7 (cited), nar-cao-46-binding-gazette-1990-06-13/p-3f7b8c2b32044577d68fe2d6 (context), nar-cao-46-night-work-coordinated/p-63ffc5210c930603f8e609e1 (context), nar-cao-46-night-work-coordinated/p-af7705916f3cc0cb56cd1fb0 (cited), nar-cao-table-2026-04/p-7a4c9d7d206dc7c627b4995b (context), nar-cao-table-2026-04/p-e30e7ab4a5ced4b41e54800e (cited), nar-cao-table-2026-04/p-0caf1ad1c3938dd28dd4c6d6 (context), wellbeing-at-work-code-2017/p-e53b2216b60bd7b29b66a89a (context), wellbeing-at-work-code-2017/p-bd4276514c0e53ab906bef52 (cited), wellbeing-at-work-code-2017/p-9280169f87544978bea6bd0a (cited), wellbeing-at-work-code-2017/p-93b29b1ac408c019e32cf90d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-bc90678a-e18c-43b6-a186-198a98bc976c","kind":"prohibition","title":"Labour Act art. 43: pregnant employees may not be required to do night work in the eight weeks before the expected birth, or at other times on medical certificate; transfer to day work or suspension; usual night workers may ask for other work from three months before until three months after the birth (national agreement no. 46, art. 10)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-9bdf5f20376c001a03a4afce","quote":"De werkneemsters mogen niet verplicht worden nachtarbeid te verrichten :"},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-9bdf5f20376c001a03a4afce","quote":"gedurende een periode van acht weken v"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-9bdf5f20376c001a03a4afce","quote":"op voorlegging van een geneeskundig getuigschrift waarin de noodzaak daarvan in verband met de veiligheid of de gezondheid van de werkneemster of de gezondheid van het kind wordt bevestigd :"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-9bdf5f20376c001a03a4afce","quote":"gedurende een periode van maximum vier werken die onmiddellijk volgt na de be"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-9bdf5f20376c001a03a4afce","quote":"overplaatsing naar werk overdag;"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-9bdf5f20376c001a03a4afce","quote":"wordt de uitvoering van de arbeidsovereenkomst van de betrokken werkneemster geschorst"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-9bdf5f20376c001a03a4afce","quote":"Voor de toepassing van deze paragraaf wordt onder nachtarbeid verstaan, de arbeid die hoofdzakelijk wordt verricht tussen 20 en 6 uur."},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-9bdf5f20376c001a03a4afce","quote":"wordt aan de werkneemster evenwel het verlof bedoeld in artikel 39, eerste lid, toegekend vanaf de zevende week,"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-556855eba5bccfe33a59db75","quote":"zijn van toepassing op de zwangere werkneemsters, van zodra zij hun werkgever op de hoogte hebben gebracht van hun toestand."},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-556855eba5bccfe33a59db75","quote":"De bepalingen van de artikelen 42, 43, 43bis en 44 zijn van toepassing op de werkneemsters tijdens de lactatie, van zodra zij hun werkgever op de hoogte hebben gebracht van hun toestand."},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-9bdf5f20376c001a03a4afce","quote":"onder dezelfde voorwaarden als tevoren worden tewerkgesteld."},{"id":"e12","sourceId":"nar-cao-46-night-work-coordinated","passageId":"p-967bf46da6cf1b46c60887bb","quote":"a) vanaf ten minste drie maanden voor de vermoedelijke bevallingsdatum tot ten minste drie maanden na de\ngeboorte;"},{"id":"e13","sourceId":"nar-cao-46-night-work-coordinated","passageId":"p-967bf46da6cf1b46c60887bb","quote":"b) wanneer dit op grond van een medisch attest voor de gezondheid van de moeder of van het kind noodzakelijk\nis :\n* gedurende nog andere perioden tijdens de zwangerschap;\n* gedurende een door een geneesheer te bepalen periode vanaf drie maanden na de bevalling."},{"id":"e14","sourceId":"nar-cao-46-night-work-coordinated","passageId":"p-967bf46da6cf1b46c60887bb","quote":"heeft het recht een schriftelijk ver-\nzoek in te dienen om in een niet in dat artikel bedoelde arbeidsregeling te worden tewerkgesteld :"},{"id":"e15","sourceId":"nar-cao-46-night-work-coordinated","passageId":"p-25dc738a43515346388e426e","quote":"[Deze overeenkomst is van toepassing op de werkgevers en de werknemers die zij gewoonlijk tewerkstellen in ar-\nbeidsregelingen met prestaties tussen 20 uur en 6 uur, met uitsluiting van :\n- de werknemers die uitsluitend prestaties verrichten tussen 6 uur en 24 uur;\n- de werknemers die gewoonlijk beginnen te werken vanaf 5 uur."},{"id":"e16","sourceId":"nar-cao-46-binding-gazette-1990-06-13","passageId":"p-0c3f07968c0b5ee1276d8fed","quote":"Artikel 1. Algemeen verbindend wordt verklaard de, als bijlage"},{"id":"e17","sourceId":"nar-cao-46-binding-gazette-1990-06-13","passageId":"p-a6d0a7ac5bdbd7ed95cbfdb7","quote":"a) vanaf ten. minste drie maanden voor de vermoedelijke beval-\nlingsdatum tot ten minste drie maanden na de geboorte;"},{"id":"e18","sourceId":"nar-cao-46-night-work-coordinated","passageId":"p-af7705916f3cc0cb56cd1fb0","quote":"Deze overeenkomst is gesloten voor onbepaalde tijd."},{"id":"e19","sourceId":"nar-cao-table-2026-04","passageId":"p-e30e7ab4a5ced4b41e54800e","quote":"46 sexies 09.01.1995 Cao tot wijziging van de cao nr. 46 van 23 maart 1990 betreffende 24.01.1995 Algemeen verbindend verklaard bij KB van 8\nde begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties maart 1995 (BS van 24 maart 1995)"},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-9bdf5f20376c001a03a4afce","quote":"doen geen afbreuk aan de toepassing van gelijkwaardige of strengere waarborgen, bepaald bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst."},{"id":"e21","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bd4276514c0e53ab906bef52","quote":"verzoekt geen nachtarbeid te verrichten, wordt onverwijld onderzocht door de"},{"id":"e22","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bd4276514c0e53ab906bef52","quote":"verklaart dat zij ongeschikt is om nachtarbeid te verrichten voor een door hem te bepalen duur, of dat zij geschikt is om werk overdag te verrichten, of dat zij ongeschikt is om werk overdag te verrichten en met ziekteverlof moet worden gezonden."},{"id":"e23","sourceId":"wellbeing-at-work-code-2017","passageId":"p-9280169f87544978bea6bd0a","quote":"vormt de rechtvaardiging voor de schorsing van de uitvoering van de arbeidsovereenkomst"},{"id":"e24","sourceId":"wellbeing-at-work-code-2017","passageId":"p-bd4276514c0e53ab906bef52","quote":"(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>"}],"actor":{"text":"Employer of a pregnant or recently delivered employee.","evidenceIds":["e1"]},"action":{"text":"May not require night work during eight weeks before the expected birth, or, on a medical certificate, during other periods of pregnancy or up to four weeks (text reads \"werken\") after the maternity leave; instead transfers her to day work or, if not possible, suspends the contract. A wider right for usual night workers is given in the exceptions.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"Night work here means work mainly performed between 20:00 and 06:00.","evidenceIds":["e7"]},{"text":"Art. 41bis: art. 43 applies to a pregnant employee once she has informed the employer of her condition, and to an employee during breastfeeding once she has informed the employer of her condition.","evidenceIds":["e9","e10"]},{"text":"Under § 1, first paragraph, 2° (the periods for which a medical certificate is needed), the employee who asks not to do night work is examined without delay by the prevention adviser-occupational physician. The physician states on the health-assessment form that she is unfit for night work for a period that the physician sets, that she is fit for day work, or that she is unfit for day work and must be put on sick leave (Code on well-being at work, art. X.5-9). That form is the justification for a suspension of the contract (art. X.5-10).","evidenceIds":["e21","e22","e23"]}],"exceptions":[{"text":"By way of derogation from the suspension (second paragraph, 2°), the employee is granted the leave of art. 39, first paragraph (prenatal maternity leave) from the seventh week before the expected date of birth; from then on the absence is that leave, not a suspension under art. 43.","evidenceIds":["e8"]},{"text":"Stronger guarantee for usual night workers (national collective agreement no. 46 of 23 March 1990, arts. 1 and 10; art. 43, § 2, leaves it intact). A pregnant employee usually employed in a schedule with work between 20:00 and 06:00 has the right to ask in writing for work outside such a schedule from at least three months before the expected birth until at least three months after the birth, without a medical certificate. With a medical certificate she may ask for it in other periods of the pregnancy, and from three months after the birth for a period set by a physician. The agreement does not cover employees who work only between 06:00 and 24:00 or who usually start from 05:00, nor occasional night work. It gives the right to make the request and does not say how the employer must answer it. It was made generally binding by the royal decree of 10 May 1990 (Gazette of 13 June 1990) and is concluded for an indefinite period.","evidenceIds":["e12","e13","e14","e15","e16","e17","e18","e19","e20"]}],"timing":[{"text":"Once the period for which a measure applies has ended, the employee must be employed again under the same conditions as before, without prejudice to art. 43bis (§ 1, fourth paragraph).","evidenceIds":["e11"]}],"quantities":[{"text":"Eight weeks before birth; up to four weeks after leave; request by a usual night worker under agreement no. 46: from three months before until three months after the birth.","evidenceIds":["e2","e4","e12"]}],"limitations":["Research package rq-6c131cd231e8e49d1aa64435be367f3c. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The archived HTML contains legacy-encoded characters rendered as U+FFFD (for §, °, é and similar); quotes were chosen or cut so that they are exact extracted text.","Generally binding collective agreements may give equal or stronger guarantees (§ 2); agreement no. 46 does so (see the exceptions). It is quoted from the National Labour Council's coordinated text of 30 May 2023. Agreement no. 46 sexies of 9 January 1995 amended the scope article and the reference to it in art. 10; the National Labour Council's table lists a royal decree of 8 March 1995 (Gazette of 24 March 1995) that made it generally binding, but that decree is not in the archive. The binding text of 1990 already gave the same periods in art. 10. No PC 124 agreement on night work by pregnant employees was found in the archive.","No executable rule; empty collections do not imply absence. Not legal advice.","LR5 improvement 2026-12-11: added the § 1, third-paragraph derogation (art. 39 leave from the seventh week before the expected birth instead of suspension, e8) and the art. 41bis condition that the employee has informed the employer (pregnancy or breastfeeding, e9 and e10). Not resolved here: whether the post-leave period of § 1, 2°, b) covers an employee who is not breastfeeding, since art. 41bis names only pregnant and breastfeeding employees. Added the return to work under the same conditions when the measure ends (§ 1, fourth paragraph, e11) as timing. Of the rules that implement § 1 (sixth paragraph) only arts. X.5-9 and X.5-10 of the Code on well-being at work were read. Negative scenario: a pregnant employee who has not informed the employer is not yet covered; work mainly done between 06:00 and 20:00 is not night work under this paragraph."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-06-21","evidenceIds":["e24"],"note":"Latest start among the parts the record uses: art. X.5-9 of the Code on well-being at work, whose present wording (prevention adviser-occupational physician) comes from the royal decree of 14 May 2019 (art. 1), in force 21 June 2019. Arts. 41bis and 43 of the Labour Act have applied in this wording since 15 May 1995 and the quoted right in national agreement no. 46 since 1 January 1995 at the latest, so the main rule applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### annual-holidays-royal-decree-1967 p-b7ee548cc312a08296f8ac7e (context by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b)

```text
Art. 45. Behalve in de gevallen bedoeld bij de artikelen 46 en 47, betaalt de werkgever aan zijn bediende (of aan zijn leerling-bediende) : <KB 1995-05-15/48, art. 7, 019; Inwerkingtreding : 10-12-1995>
op de gewone datum het deel van het vakantiegeld beoogd bij artikel 38, 1°, en/of met de andere commissiegelden der maand waarin de hoofdvakantie ingaat, het deel bedoeld bij artikel 39, eerste lid;
wanneer de hoofdvakantie wordt verleend, het deel van het vakantiegeld bedoeld bij artikel 38, 2°, (en/of artikel 39, derde lid.) <KB 1993-12-23/46, art. 2, 017; Inwerkingtreding : 20-05-1990>
```

### annual-holidays-royal-decree-1967 p-774c94e04414badb26e18144 (cited by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b, lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13)

```text
Art. 46.<W 2006-12-27/30, art. 179, 043; Inwerkingtreding : 01-01-2007, voor wat het vertrekvakantiegeld uitbetaald na 31 december 2006 betreft, zie W 2006-12-27/30, art. 187> § 1. Wanneer een bediende of de leerling-bediende onder de wapens geroepen wordt of wanneer de beroepsloopbaanonderbreking zoals bepaald bij artikel 100 van de herstelwet van 22 januari 1985 houdende sociale bepalingen een aanvang neemt, of wanneer een periode van tijdskrediet zoals bepaald in artikel 3, § 1, 1°, van de collectieve arbeidsovereenkomst nr. 77bis van 19 december 2001 in vervanging van de collectieve arbeidsovereenkomst nr 77 van 14 februari 2001 tot invoering van een stelsel van tijdskrediet, loopbaanvermindering en vermindering van de arbeidsprestaties tot een halftijdse betrekking, zoals beoogd in artikel 103bis van de herstelwet van 22 januari 1985 houdende sociale bepalingen een aanvang neemt of wanneer zijn contract een einde neemt, betaalt zijn werkgever hem, bij zijn vertrek, 15,34 pct. der bij hem tijdens het lopend vakantiedienstjaar verdiende brutowedde, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen van arbeidsonderbreking.
Heeft de bediende of de leerling-bediende de op vorig dienstjaar betrekking hebbende vakantie nog niet genoten, dan betaalt de werkgever hem bovendien 15,34 pct. der bij hem tijdens dat vakantiedienstjaar verdiende brutowedden, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen van arbeidsonderbreking.
De vorige leden zijn ook van toepassing op de bedienden tewerkgesteld in het kader van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers.
[6 § 1/1. Voor de betaalde voetbalspelers die gebonden zijn door een arbeidsovereenkomst volgens de wet van 24 februari 1978 betreffende de arbeidsovereenkomst voor betaalde sportbeoefenaars wordt het enkel vertrekvakantiegeld en het dubbel vertrekvakantiegeld als volgt berekend:
1° Het enkel vertrekvakantiegeld is gelijk aan de helft van:
- Voor het vast gedeelte van de wedde: per werkelijk gepresteerde of ermee gelijkgestelde maand in de loop van het vakantiejaar bij de huidige werkgever een toeslag gelijk aan 1/12 van 100 pct. van de normaal verdiende vaste brutowedde van de maand van vertrek;
- Voor het veranderlijk gedeelte van de wedde: per gepresteerde of daarmee gelijkgestelde maand tijdens het vakantiejaar bij de huidige werkgever een toeslag van 1/12 van de volledige contractuele of overeengekomen bruto winstpremie van de eerste ploeg in de Belgische nationale competitie van toepassing op de eerste competitiewedstrijd van het nieuwe seizoen in het vakantiedienstjaar, ongeacht het feit of de speler effectief aan deze wedstrijd heeft deelgenomen. In geval de betaalde voetbalspeler op dat ogenblik niet in dienst was van de huidige werkgever dient de berekening te gebeuren op de eerste normale verschuldigde winstpremie.
Het enkel vertrekvakantiegeld bedraagt echter minimum 1/12 van het minimumloon voor betaalde voetbalspelers.
In geval van onvolledige prestaties tijdens een maand gebeurt de berekening pro rata de werkelijke gepresteerde of gelijkgestelde dagen in de loop van die maand.
2° Het bedrag van het dubbel vertrekvakantiegeld is gelijk aan het bedrag van het enkel vertrekvakantiegeld.]6
§ 2. In de in § 1 bedoelde gevallen overhandigt de werkgever aan de bediende of aan de leerling-bediende voor elk dezer vakantiedienstjaren een attest, met vermelding van :
1° de periode gedurende welke de bediende of de leerling-bediende bij hem in dienst was en eventueel de gelijkgestelde periode;
2° de overeengekomen arbeidsduur en, in voorkomend geval zowel de wijziging(en), zoals bedoeld in § 3;
3° de brutobedragen van het uitgekeerde enkel en dubbel vakantiegeld en, in voorkomend geval de periodes waarop deze bedragen betrekking hebben;
4° de bijdragen betaald door de werkgever op de aangegeven bedragen in toepassing van artikel 23bis van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers;
5° in voorkomend geval het aantal vakantiedagen die door de bediende reeds werden opgenomen en het regime waarin hij deze vakantiedagen heeft opgenomen.
[3 6° de brutobedragen van het uitbetaald aanvullend vakantiegeld;
7° het aantal dagen aanvullende vakantie reeds opgenomen door de bediende en het arbeidsstelsel waarin deze vakantiedagen werden opgenomen;]3
[7 8° het aantal overgedragen vakantiedagen krachtens artikel 64, 1°/1;]7
[8 9° het gedeelte van het vakantiegeld dat overeenkomt met het normale loon van de vakantiedagen is een voorafbetaling voor bij een andere werkgever op te nemen vakantie. De op basis van het vakantieattest bij de nieuwe werkgever opgenomen vakantiedagen zullen bij hem worden betaald, met aftrek van een forfaitair bedrag van 90 % van het bruto dagloon voor de maand waarin hij zijn vakantiedagen zal opnemen. In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst zal de werkgever eventuele correcties aanbrengen die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij de vorige werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door de vorige werkgever betaalde enkel vakantiegeld werd afgetrokken. De werkgever brengt de werknemer als gevolg van de aangebrachte correcties. door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag.]8
```

### annual-holidays-royal-decree-1967 p-bd9b0845db93614fff882821 (cited by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b, lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13)

```text
Wat de bediende interimaris betreft bedoeld bij artikel 3, 3°, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, dient het attest met betrekking tot de jaarlijkse vakantie slechts afgeleverd bij het einde van het vakantiedienstjaar; indien zijn laatste tewerkstelling in hoedanigheid van interimaris echter voorkomt voor het einde van het vakantiedienstjaar, dient het attest hem afgeleverd bij het einde van deze tewerkstelling.
§ 3. [5 Wanneer een bediende, die tewerkgesteld is bij een zelfde werkgever, zijn gemiddeld aantal te presteren uren per week verlaagt, behandelt deze werkgever, met de uitbetaling van de maand december van het vakantiejaar, de betaling van het vakantiegeld zoals vermeld in de volgende leden.
De werkgever betaalt de bediende het enkel vakantiegeld met betrekking tot de niet opgenomen vakantiedagen. Dit enkel vakantiegeld is gelijk aan 7,67 pct. van de bij deze werkgever gedurende het vakantiedienstjaar verdiende brutowedden, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen van arbeidsonderbreking, verminderd met het enkel vakantiegeld dat de bediende reeds ontvangen heeft en dat berekend werd op basis van het arbeidsregime waarin de bediende is tewerkgesteld op het ogenblik dat hij zijn vakantie opneemt.
De werkgever betaalt eveneens met de uitbetaling van de maand december van het vakantiejaar, het dubbel vakantiegeld. Dit dubbel vakantiegeld is gelijk aan 7,67 pct. van de bij deze werkgever gedurende het vakantiedienstjaar verdiende brutowedden, eventueel verhoogd met een fictieve wedde voor met dagen normale werkelijke arbeid gelijkgestelde dagen, verminderd met het dubbel vakantiegeld dat de bediende reeds ontvangen heeft en dat berekend werd op basis van het arbeidsregime waarin de bediende is tewerkgesteld op het ogenblik dat hij zijn vakantie opneemt.]5
De vaste eindejaarpremies worden niet in aanmerking genomen, dit wil zeggen de premies waarvan de toekenning niet gekoppeld is aan een beoordeling van de prestaties van de bediende, aan zijn productiviteit, aan het resultaat van de onderneming of van een afdeling ervan of aan ieder criterium dat de betaling ervan onzeker en wisselend maakt.
[1 De vorige leden zijn niet van toepassing op de maatregelen voor arbeidsduurverkorting vermeld in de wet van 19 juni 2009 houdende diverse bepalingen over tewerkstelling in tijden van crisis [2 en op de maatregelen inzake arbeidsduurvermindering zoals [4 bedoeld in hoofdstuk II/1 van Titel III van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten]4.]2]1
----------
(1)<KB 2009-12-30/06, art. 9, 044; Inwerkingtreding : 01-07-2009>
(2)<KB 2012-03-04/15, art. 3, 047; Inwerkingtreding : 01-02-2011>
(3)<KB 2012-06-19/03, art. 3, 048; Inwerkingtreding : 01-04-2012>
(4)<KB 2013-08-30/31, art. 7, 051; Inwerkingtreding : 01-01-2012>
(5)<KB 2013-11-07/26, art. 1, 052; Inwerkingtreding : 01-01-2014>
(6)<KB 2022-11-23/02, art. 1, 062; Inwerkingtreding : 01-01-2022; Opheffing : 01-01-2023>
(7)<KB 2023-02-08/08, art. 3, 063; Inwerkingtreding : 01-01-2023>
(8)<KB 2023-09-28/06, art. 1, 064; Inwerkingtreding : 01-01-2023>
```

### social-security-principles-act-1981 p-d48fdc9b893a024b32ece90c (context by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b)

```text
Art. 23.De sociale zekerheidsbijdragen worden berekend op basis van het loon van de werknemer.
Het begrip loon wordt bepaald bij artikel 2 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers. Evenwel kan de Koning het aldus bepaalde begrip, bij een in Ministerraad overlegd besluit, verruimen of beperken. (De voordelen zoals bedoeld in hoofdstuk II van de wet van 21 december 2007 betreffende de uitvoering van het interprofessioneel akkoord 2007-2008, en in Titel XIII, Enig Hoofdstuk " Invoering van een stelsel van niet-recurrente resultaatsgebonden voordelen voor de autonome overheidsbedrijven " van de wet van 24 juli 2008 houdende diverse bepalingen (I) zijn uitgesloten uit het loonbegrip ten belope van het in artikel 38, § 3novies, bepaalde bedrag.) <W 2008-07-24/35, art. 165, 080; Inwerkingtreding : 01-01-2008>
[3 Het flexiloon als bedoeld in artikel 3, 2°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, het flexivakantiegeld als bedoeld in artikel 3, 6°, van dezelfde wet en de netto-vergoedingen voor de overuren in de horecasector, zoals omschreven in artikel 3, 5°, van dezelfde wet, zijn uitgesloten uit het loonbegrip.]3
[4 De bedragen die toegekend worden als mobiliteitsvergoeding overeenkomstig de bepalingen van de wet van 30 maart 2018 betreffende de invoering van een mobiliteitsvergoeding zijn uitgesloten uit het loonbegrip.]4
[5 Het saldo van het mobiliteitsbudget dat overeenkomstig artikel 8, § 3, van de wet van 17 maart 2019 betreffende de invoering van een mobiliteitsbudget ter beschikking wordt gesteld van de werknemer, wordt uitgesloten uit het loonbegrip.]5
[1 Bij betwisting van de realiteit van de kosten ten laste van de werkgever, dient de werkgever de realiteit van deze kosten aan te tonen door middel van bewijsstukken of, ingeval zulks niet mogelijk is, door alle andere door het gemeen recht toegelaten bewijsmiddelen, met uitzondering van de eed.
Bij gebreke aan bewijskrachtige gegevens aangeleverd door de werkgever, kan de Rijksdienst voor sociale zekerheid, op voorstel van de bevoegde inspectiediensten die de werkgever gehoord hebben, ambtshalve een bijkomende aangifte uitvoeren, rekening houdende met alle nuttige inlichtingen waarover hij beschikt.]1
Bij wet kan het loon echter voor het geheel van de sociale zekerheid of voor één of meer regelingen ervan of voor bepaalde categorieën van werknemers worden aangepast door toepassing van een coëfficiënt, die rekening houdt met het belang van de factor arbeid in het geheel van de produktiekosten. Het loon kan ook geheel of gedeeltelijk worden vervangen door een andere basis van berekening op grond van de aangewende produktiefaktoren in de onderneming of de resultaten ervan.
(De bijdragen bedoeld in artikel 38, § 2, 1° tot 4° en [2 § 3, 1° of 2° of 3°]2 worden met het oog op de verdeling onder de regelingen en takken bedoeld in artikel 21, § 2 samengevoegd tot een globale bijdrage, met uitzondering van de patronale sociale zekerheidsbijdragen [6 , met uitzondering van de patronale sociale zekerheidsbijdragen, berekend op het tweede deel van de vergoeding bedoeld in artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.]6. (...).) <KB 1997-08-08/42, art. 7, 037; Inwerkingtreding : 01-07-1997> <W 2002-12-24/31, art. 217, 059; Inwerkingtreding : 01-01-2005>
----------
(1)<W 2009-12-23/04, art. 65, 087; Inwerkingtreding : 01-01-2010>
(2)<W 2014-04-25/77, art. 50, 106; Inwerkingtreding : 01-01-2015>
(3)<W 2015-11-16/05, art. 15, 113; Inwerkingtreding : 01-12-2015>
(4)<W 2018-03-30/32, art. 21, 128; Inwerkingtreding : 01-01-2018>
(5)<W 2019-03-17/05, art. 21, 132; Inwerkingtreding : 01-03-2019>
(6)<W 2022-10-03/06, art. 25, 144; Inwerkingtreding : 01-01-2023>
```

### social-security-principles-act-1981 p-98d4334e48577c8559e3f01d (cited by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b)

```text
Art. 23bis.<Ingevoegd bij W 2006-12-27/30, art. 176; Inwerkingtreding : 01-01-2007, voor wat het vertrekvakantiegeld uitbetaald na 31 december 2006 betreft, zie W 2006-12-27/30, art. 187> § 1. Voor de toepassing van dit artikel dient te worden verstaan onder :
1° bediende : de hoofdarbeider bedoeld in artikel 9 van de wetten betreffende de jaarlijkse vakantie van de werknemers, gecoördineerd op 28 juni 1971;
2° vertrekvakantiegeld : het vakantiegeld betaald aan een bediende in uitvoering van artikel 46 van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers;
3° enkel vertrekvakantiegeld : het gedeelte van het vertrekvakantiegeld dat overeenstemt met 7,67 pct. van de bedragen en voordelen die de wedden vormen bedoeld bij artikel 46 van het voornoemd koninklijk besluit van 30 maart 1967;
4° dubbel vertrekvakantiegeld : het deel van het vertrekvakantiegeld dat overeenstemt met 7,67 pct. van de bedragen en voordelen die wedden zijn bedoeld bij artikel 46 van voormeld koninklijk besluit van 30 maart 1967.
§ 2. In afwijking van artikel 2 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, is het enkel vertrekvakantiegeld betaald aan een bediende loon in de zin van artikel 23 van deze wet op het moment dat het wordt uitbetaald, met uitzondering van het enkel vertrekvakantiegeld uitbetaald aan [1 1° de bedienden tewerkgesteld in het kader van een overeenkomst bedoeld bij de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers;
2° de bedienden tewerkgesteld als gesubsidieerde contractuele onder de voorwaarden van hoofdstuk 2 van titel III van de programmawet van 30 december 1988;
3° de bedienden tewerkgesteld ter vervanging van de ambtenaren die de loopbaanonderbreking genieten, ingevoerd door de artikelen 99 tot 107 van de herstelwet van 22 januari 1985 houdende sociale bepalingen;
4° de bedienden bedoeld in artikel 9, § 1, artikel 10quater, § 1, en artikel 12, § 1, van de wet van 10 april 1995 betreffende de herverdeling van de arbeid in de openbare sector;
5° de bedienden tewerkgesteld ter vervanging van de personeelsleden bedoeld in artikel 4 van de wet van 19 juli 2012 betreffende de vierdagenweek en het halftijds werken vanaf 50 of 55 jaar in de openbare sector;
6° de gesubsidieerde contractuelen tewerkgesteld onder de voorwaarden van het koninklijk besluit nr. 474 van 28 oktober 1986 tot opzetting van een stelsel van door de Staat gesubsidieerde contractuelen bij sommige plaatselijke besturen;
7° de werknemers tewerkgesteld met toepassing van artikel 60, § 7, van de organieke wet van 8 juli 1976 betreffende de openbare centra voor maatschappelijk welzijn onder de voorwaarden van het koninklijk besluit van 2 april 1998 tot uitvoering van artikel 33 van de wet van 22 december 1995 houdende maatregelen tot uitvoering van het meerjarenplan voor werkgelegenheid.]1
[1 Wanneer de bediende die valt onder de uitzonderingen bedoeld in het eerste lid, vakantie neemt, wordt het normale loon betreffende de vakantiedagen dat door het enkel vertrekvakantiegeld is gedekt, evenwel beschouwd als loon.]1
§ 3. Het enkel vertrekvakantiegeld betaald aan de bediende moet aangegeven worden zowel door de werkgever die het betaalt alsook door de werkgever die de bediende tewerkstelt op het ogenblik van de opname van alle of een gedeelte van de vakantiedagen gedekt door het vertrekvakantiegeld, onder de voorwaarden bedoeld in artikel 21 van wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
§ 4. Zonder afbreuk te doen aan de toepassing van artikel 2, eerste lid, van de wetten betreffende de jaarlijkse vakantie van de werknemers gecoördineerd op 28 juni 1971, wat de bedienden betreft voor wie de aftrek werd verricht bedoeld bij de artikelen 48 of 49 van het voornoemd koninklijk besluit van 30 maart 1967, zijn de bijdragen verschuldigd op het bedrag van het normaal loon voor de vakantiedagen, verminderd met :
1° het bedrag van het enkel vertrekvakantiegeld dat hierop in mindering werd gebracht;
2° het bedrag waarop reeds bijdragen zijn betaald bij toepassing van artikel 19, § 1, tweede lid, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
De bepalingen van het vorig lid zijn niet van toepassing op werknemers [1 die vallen onder de uitzonderingen vermeld in paragraaf 2]1.
§ 5. De in artikel 39 bedoelde inhouding is eveneens van toepassing op het in § 1, 4°, bedoelde deel van het vakantiegeld, met uitzondering van het deel dat overeenstemt met het dubbel vertrekvakantiegeld vanaf de derde dag van de vierde week.
§ 6. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad en na advies van de Nationale Arbeidsraad, de bepalingen van dit artikel wijzigen, aanvullen en opheffen.
```

### social-security-principles-act-1981 p-60fb0cad2dc58da9692e1136 (context by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b)

```text
----------
(1)<W 2015-07-20/13, art. 12, 112; Inwerkingtreding : 01-01-2014>
```

### annual-holidays-royal-decree-1967 p-4be42df2de7fbf5dae671720 (context by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b, lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13)

```text
Art. 38. De werkgever betaalt aan de bediende (en aan de leerling-bediende) die vakantie neemt : <KB 1995-05-15/48, art. 4, 019; Inwerkingtreding : 10-12-1995>
1° de normale bezoldiging in overeenkomst met de vakantiedagen;
2° per maand in de loop van het vakantiedienstjaar gepresteerde of daarmede gelijkgestelde dienst, een toeslag die gelijk is aan (1/12 van 92 pct.) van de brutowedde der maand waarin de vakantie ingaat. <KB 2001-06-13/32, art. 4, 032; Inwerkingtreding : 01-01-2001>
```

### annual-holidays-royal-decree-1967 p-b91f1a86835650338c6caeba (cited by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b, lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13)

```text
Art. 38bis.<ingevoegd bij KB 2003-02-18/35, art. 1 ; Inwerkingtreding : 16-03-2003> Voor de toepassing van deze afdeling wordt het deel van de bezoldiging dat niet als basis dient voor de berekening van de sociale zekerheidsbijdragen bedoeld in artikel 38, § 2 of § 3, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers niet in aanmerking genomen voor het berekenen van het bedrag van het vakantiegeld [1 evenals de loontoeslag voorzien bij de collectieve arbeidsovereenkomst gesloten krachtens artikel 353bis /4 van de programmawet van 24 december 2002 gedurende de periodes van tijdelijke aanpassing van de crisisarbeidsduur]1.
----------
(1)<KB 2009-12-30/06, art. 6, 044; Inwerkingtreding : 01-07-2009>
```

### annual-holidays-royal-decree-1967 p-03cfc7f53187f9f1dea30a03 (context by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b, lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13)

```text
Art. 39.De bedienden wier wedde geheel veranderlijk is (provisies, premiën, percenten, kortingen, enz.) hebben per vakantiedag, recht op een vakantiegeld dat gelijk is aan het dagelijks gemiddelde der brutobezoldigingen die verdiend werden gedurende elk der twaalf maanden die de maand waarin de vakantie genomen wordt voorafgaan of in voorkomend geval gedurende het gedeelte van die twaalf maanden dat zij in dienst geweest zijn, eventueel verhoogd met een fictieve wedde voor met effectief gewerkte dagen gelijkgestelde dagen van arbeidsonderbreking.
(Het maximum aantal (dagen) per maand, de met effectieve arbeid gelijkgestelde dagen inbegrepen, wordt vastgesteld op vijfentwintig voor de bedienden die tewerkgesteld zijn in het arbeidsstelsel van zes dagen per week, en op een breuk van vijfentwintig, in verhouding tot het arbeidsstelsel voor de bedienden die tewerkgesteld zijn in een arbeidsstelsel van minder dan zes dagen per week. Voor elke tewerkstelling gedurende een maandgedeelte, wordt rekening gehouden met het aantal (dagen normale werkelijke arbeid) alsook met de dagen van arbeidsonderbreking die met (dagen normale werkelijke arbeid) zijn gelijkgesteld, zonder dat het vastgestelde maximum aantal arbeidsdagen per maand kan worden overschreden.) <KB 1990-03-14/34, art. 1, 012; Inwerkingtreding : 20-05-1990>
De in artikel 38, 2°, bedoelde toeslag, waarop de bedienden bovendien recht hebben, wordt berekend op basis van de gemiddelde maandwedde van dezelfde bezoldigingen.
Ingeval de vakantie gespreid wordt, is de in aanmerking te nemen periode van twaalf maanden die welke de maand voorafgaat waarin de bediende zijn hoofdvakantie neemt.
[1 Voor de bedienden wier wedde slechts voor een gedeelte veranderlijk is, worden voor het vast gedeelte de bepalingen van artikel 38 toegepast en voor het veranderlijk gedeelte de bepalingen van de vorige alinea's van dit artikel onder voorbehoud van andere beschikkingen die bij sectorale collectieve overeenkomst worden getroffen.]1
(Worden eveneens in aanmerking genomen als een veranderlijke wedde in de zin van het eerste lid, de veranderlijke premies waarvan de toekenning gekoppeld is aan een beoordeling van de prestaties van de bediende, aan zijn productiviteit, aan het resultaat van de onderneming of van een afdeling ervan of aan ieder criterium dat de betaling ervan onzeker en wisselend maakt, ongeacht de periodiciteit of het ogenblik van de betaling van deze premies.) <KB 1999-04-28/33, art. 1, 030; Inwerkingtreding : 01-12-1998>
----------
(1)<KB 2022-04-24/04, art. 1, 059; Inwerkingtreding : 19-05-2022>
```

### annual-holidays-royal-decree-1967 p-4eb1c4824bccd0468c942afe (context by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b, lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13)

```text
Art. 47. Het dagelijks bedrag der fictieve wedde voor met (dagen normale werkelijke arbeid) gelijkgestelde dagen van arbeidsonderbreking is gelijk aan de aan de bediende (of aan de leerling-bediende) verschuldigde dagelijkse wedde op het ogenblik dat de tot gelijkstelling aanleiding gevende gebeurtenis zich voordoet. <KB 1995-05-15/48, art. 9, 019; Inwerkingtreding : 10-12-1995> <KB 2001-06-10/60, art. 27, 034; Inwerkingtreding : 01-01-2003>
Voor de bedienden wier wedde evenwel volledig veranderlijk is (provisies, premiën, percenten, kortingen, enz.), is de fictieve dagelijkse wedde gelijk aan de gemiddelde dagelijkse wedde die effectief verdiend werd in de loop der twaalf maanden die voorafgaan aan de maand waarin de gebeurtenis die tot gelijkstelling aanleiding geeft, zich voordoet. <KB 1995-05-15/48, art. 9, 019; Inwerkingtreding : 10-12-1995>
Is de bediende minder dan twaalf maanden werkzaam geweest bij de werkgever die hem op het ogenblik van de tot gelijkstelling aanleiding gevende gebeurtenis in dienst heeft, dan is de fictieve dagelijkse wedde gelijk aan de gemiddelde dagelijkse wedde bij deze werkgever verdiend gedurende de maanden die de maand voorafgaan waarin de tot gelijkstelling aanleiding gevende gebeurtenis zich voorgedaan heeft.
Voor de bedienden wier wedde slechts voor een gedeelte veranderlijk is, worden voor het vast gedeelte de bepalingen van het eerste lid van dit artikel toegepast en voor het veranderlijk gedeelte de bepalingen van het tweede en het derde lid, onder voorbehoud van andere bepalingen die bij collectieve overeenkomst worden getroffen.
```

### annual-holidays-royal-decree-1967 p-e1c8a0f79c94a6128df858a2 (context by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b, lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13)

```text
Art. 62. (Opgeheven) <KB 2001-06-13/32, art. 10, 032; Inwerkingtreding : 01-01-2001>
HOOFDSTUK III. - [1 Aanvullende vakantie.]1
----------
(1)<Ingevoegd bij KB 2012-06-19/03, art. 7, 048; Inwerkingtreding : 01-04-2012>
Afdeling 1. [1 Aanvullend vakantiegeld.]1
----------
(1)<Ingevoegd bij KB 2012-06-19/03, art. 8, 048; Inwerkingtreding : 01-04-2012>
```

### annual-holidays-royal-decree-1967 p-7d6747837059091324eb5b5f (cited by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b, lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13)

```text
Art. 62bis. [1 Overeenkomstig de bepalingen van artikel 38, 1° betaalt de werkgever aan de werknemer op de gewone datum voor uitbetaling van het loon een bedrag gelijk aan zijn normaal loon voor de dagen aanvullende vakantie.]1
----------
(1)<Ingevoegd bij KB 2012-06-19/03, art. 8, 048; Inwerkingtreding : 01-04-2012>
```

### annual-holidays-royal-decree-1967 p-ac12092e720cf7628d87a75d (cited by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b, lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13)

```text
Art. 62ter. [1 Het vakantiegeld bedoeld in artikel 62bis komt in mindering van latere uitbetalingen van vakantiegeld bedoeld in artikel 38, 2°.
De aftrek moet gebeuren op het vakantiegeld van het jaar die volgt op de opname van de aanvullende vakantie of in voorkomend geval, de vakantiegelden zoals voorzien in artikel 46.]1
----------
(1)<Ingevoegd bij KB 2012-06-19/03, art. 8, 048; Inwerkingtreding : 01-04-2012>
```

### annual-holidays-royal-decree-1967 p-d8a3df87a90e91d87bb53f14 (context by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b, lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13)

```text
Art. 62quater. [1 Voor de berekening van het bedrag van het aanvullend vakantiegeld, worden beschouwd als arbeidsdagen :
1° de dagen arbeidsonderbreking bedoeld in artikel 41 volgens de modaliteiten, bedoeld in artikelen 42 tot en met 44;
2° de jaarlijkse vakantiedagen bedoeld in artikel 3 alsook de aanvullende vakantie.]1
----------
(1)<Ingevoegd bij KB 2012-06-19/03, art. 8, 048; Inwerkingtreding : 01-04-2012>
Afdeling 2. [1 Duur van de aanvullende vakantie.]1
----------
(1)<Ingevoegd bij KB 2012-06-19/03, art. 9, 048; Inwerkingtreding : 01-04-2012>
```

### annual-holidays-laws-1971 p-79149387101701d4544feb11 (context by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b, lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13)

```text
Art. 2bis. <ingevoegd bij KB 2001-06-10/58, art. 11; Inwerkingtreding : 01-01-2003> Voor de toepassing van deze gecoördineerde wetten en de uitvoeringsbesluiten ervan gelden de definities van de arbeidstijdgegevens zoals vastgesteld bij koninklijk besluit van 10 juni 2001 tot eenvormige definiëring van begrippen met betrekking tot arbeidstijdgegevens ten behoeve van de sociale zekerheid, met toepassing van artikel 39 van de wet 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels.
```

### annual-holidays-laws-1971 p-f1fa640e9528b2542b5f049e (cited by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b, lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13)

```text
Art. 2ter. [1 Voor de toepassing van deze wet wordt de flexi-jobwerknemer als bedoeld in artikel 3, 3°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken beschouwd als hoofdarbeider.]1
----------
(1)<Ingevoegd bij W 2015-11-16/05, art. 21, 034; Inwerkingtreding : 01-12-2015>
HOOFDSTUK II_ Duur en tijdstip van de vakantie.
```

### annual-holidays-laws-1971 p-cb49f6570902d07fba1f17bf (context by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b, lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13)

```text
Art. 3. De duur van de vakantie wordt bepaald per vakantiedienstjaar op basis van de duur van de in de loop van dit dienstjaar verrichte prestaties. De Koning mag nochtans voor sommige bedrijfstakken of voor sommige categorieën werknemers waarop deze berekeningsbasis van de duur van de vakantie niet toepasselijk is, de berekening toelaten volgens het tijdens het vakantiedienstjaar verdiende loon.
De vakantieduur moet ten minste (vierentwintig) dagen bedragen voor twaalf maanden arbeid, met inbegrip van de inactiviteitsdagen die bij koninklijk besluit met (de dagen normale werkelijke arbeid) zijn gelijkgesteld. Wordt als dienstjaar beschouwd voor de berekening van deze duur het kalenderjaar dat het jaar voorafgaat waarin de vakantie dient toegekend. <W. 28-3-1975, art. 1> <KB 2001-06-10/58, art. 12, 020; Inwerkingtreding : 01-01-2003>
(Ten aanzien van de werknemers die zijn overgegaan van het stelsel van deeltijdse arbeid naar dat van voltijdse of omgekeerd, kan de Koning, in de gevallen en voorwaarden die Hij bepaalt, vaststellen in welke mate deze overgang een weerslag heeft op de berekeningswijze van de duurtijd van de vakantie.)<KB4 1982-02-15/02,art. 2, 003> (Nota : artikel 3 van KB4 1982-02-15/02 bepaalt : "Dit besluit is van toepassing op de vakanties die moeten genomen worden vanaf 1983")
```

### annual-holidays-laws-1971 p-936e0c5bb5e3dd7f9fde7d2c (context by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b, lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13)

```text
Art. 8. De algemene toepassingsmodaliteiten van bovenstaande bepalingen worden bij koninklijk besluit bepaald.
De Koning kan de beslissingen algemeen verbindend verklaren die door een paritair orgaan getroffen zijn en waarbij worden aangenomen hetzij modaliteiten voor de verdeling van de vakantie hetzij een periode of data van de vakantie die afwijken van deze, op grond van voorgaand lid, vastgesteld.
HOOFDSTUK III- Vakantiegeld.
```

### annual-holidays-laws-1971 p-567b0b5bb6ff7c0d176ee65a (cited by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b, lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13)

```text
Art. 9.[1 § 1.]1 (Het bedrag van het vakantiegeld wordt door de Koning vastgelegd, na advies van de Nationale Arbeidsraad en van het bevoegde Beheerscomité, onder de vorm van een percentage van de bezoldigingen van het vakantiedienstjaar, die als basis gediend hebben voor de berekening van de verschuldigde bijdrage voor de samenstelling van bedoeld vakantiegeld, eventueel vermeerderd door een fictieve bezoldiging voor de inactiviteitsdagen die met (dagen normale werkelijke arbeid) gelijkgesteld zijn.) <W 2001-05-22/36, art. 5, 019; Inwerkingtreding : 01-01-2001> <KB 2002-11-05/43, art. 12, 022; Inwerkingtreding : 01-01-2003>
Voor de hoofdarbeiders, (met uitzondering van de personen onderworpen aan de sociale zekerheidsregeling voor werknemers ingevolge de door hen geleverde artistieke prestaties en/of de door hen geproduceerde artistieke werken,) de zeevarende officieren en daarmede gelijkgestelde personen (...), mag de Koning in de door Hem bepaalde gevallen en onder de door Hem vastgestelde voorwaarden een andere basis of wijze van berekening voorschrijven dan deze welke bepaald zijn bij het vorig lid. <W 2001-05-22/36, art. 5, 019; Inwerkingtreding : 01-01-2001> <W 2002-12-24/31, art. 176, 023; Inwerkingtreding : 01-07-2003>
De rechthebbenden van een overleden (hoofdarbeider) (,behalve wanneer het gaat om een persoon onderworpen aan de sociale zekerheidsregeling voor werknemers ingevolge de door hem geleverde artistieke prestaties en/of de door hem geproduceerde artistieke werken,) kunnen onmiddellijk betaling vragen van elk vakantiegeld verworven gedurende het lopend dienstjaar en van dat verworven gedurende het verlopen dienstjaar, indien ze hem nog niet werden uitbetaald. <W 1998-02-22/43, art. 187, 013; Inwerkingtreding : 13-03-1998> <W 2002-12-24/31, art. 176, 023; Inwerkingtreding : 01-07-2003>
[1 § 2. In afwijking van § 1, wordt het vakantiegeld van de gelegenheidsarbeiders, in de zin van artikel 31ter, tweede lid, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot her-ziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, van de werkgevers die onder het paritair comité voor het hotelbedrijf ressorteren of die onder het paritair comité voor de uitzendarbeid ressorteren, wanneer de gebruiker ressorteert onder het paritair comité voor het hotelbedrijf, berekend overeenkomstig artikel 41bis van het voornoemd koninklijk besluit van 28 november 1969 [2 en wordt het flexivakantiegeld als bedoeld in artikel 3, 6°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, bepaald overeenkomstig artikel 5, § 3, van dezelfde wet]2.]1
----------
(1)<W 2014-04-25/77, art. 33, 032; Inwerkingtreding : 01-10-2013>
(2)<W 2015-11-16/05, art. 22, 034; Inwerkingtreding : 01-12-2015>
```

### annual-holidays-laws-1971 p-6d0d6f6dd9798d7c19cdc3a6 (context by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b, lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13)

```text
Art. 9bis. <W 2002-12-24/31, art. 169, 023; Inwerkingtreding : 10-01-2003> De Koning bepaalt de personen aan wie het vakantiegeld van een overleden arbeider of leerling-arbeider wordt uitbetaald, de volgorde waarin die personen dat voordeel kunnen genieten, alsmede de na te leven vormvereisten voor het verkrijgen van kwestieuze betaling en de termijn waarin de eventuele aanvraag moet worden ingediend.
```

### flexi-job-act-2015-11-16 p-f6d788e72396472b37b7e3fc (context by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b, lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13)

```text
(2)<W 2022-04-01/09, art. 2, 009; Inwerkingtreding : 07-05-2022>
(3)<W 2023-12-22/06, art. 183, 014; Inwerkingtreding : 01-01-2024>
(4)<W 2026-06-28/03, art. 6, 019; Inwerkingtreding : 01-07-2026>
```

### flexi-job-act-2015-11-16 p-f8eae5c28d960c8654cbb1c3 (cited by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b, lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13)

```text
Art. 5.§ 1. [6 Het flexiloon als bedoeld in artikel 3, 2°, met uitsluiting van de vergoedingen, premies en voordelen toegekend bij wettelijke of reglementaire bepalingen of collectieve arbeidsovereenkomsten, mag niet meer bedragen dan 150 % van het minimale basisloon zoals bepaald in paragraaf 2.
In afwijking van het eerste lid mag, voor activiteiten uitgevoerd binnen het paritair comité voor het hotelbedrijf (PC 302), het flexiloon niet meer bedragen dan 21 euro per uur. Dit bedrag wordt aangepast aan het indexcijfer der consumptieprijzen, overeenkomstig de bepalingen van de wet van 2 augustus 1971 houdende inrichting van een stelsel waarbij de wedden, lonen, pensioenen, toelagen en tegemoetkomingen ten laste van de Openbare Schatkist, sommige sociale uitkeringen, de bezoldigingsgrenzen waarmede rekening dient gehouden bij de berekening van sommige bijdragen van de sociale zekerheid der arbeiders, alsmede de verplichtingen op sociaal gebied opgelegd aan de zelfstandigen, aan het indexcijfer van de consumptieprijzen worden gekoppeld. Het aanvangsindexcijfer is dat van de maand van inwerkingtreding van deze bepaling]6.
§ 2. [4 Het basisloon als bedoeld in artikel 3, 2°, is minimaal gelijk aan het uurloon bepaald op basis van het baremieke loon dat geldt voor de door de flexi-jobwerknemer uitgeoefende functie en dat is bepaald door een collectieve arbeidsovereenkomst.
Voor de flexi-jobwerknemers die niet onderworpen zijn aan de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités is het basisloon minimaal gelijk aan het uurloon bepaald op basis van het baremieke loon dat geldt voor de door de werknemer uitgeoefende functie overeenkomstig de rechtspositieregeling die op hem van toepassing is.
Voor de flexi-jobwerknemers waarvoor geen baremiek loon is vastgesteld, is het basisloon minimaal gelijk aan het uurloon bepaald op basis van het gewaarborgd gemiddeld minimum maandinkomen zoals bepaald in de collectieve arbeidsovereenkomst nr. 43 van 2 mei 1988 betreffende de waarborg van een gemiddeld minimum maandinkomen.
In afwijking van het eerste lid bedraagt het basisloon als bedoeld in artikel 3, 2°, minimaal [5 11,19]5 euro per uur voor activiteiten uitgevoerd binnen het paritair comité voor het hotelbedrijf (PC 302). [6 Dit minimaal bedrag wordt aangepast aan het indexcijfer der consumptieprijzen, overeenkomstig de bepalingen van de voormelde wet van 2 augustus 1971. Het aanvangsindexcijfer is dat van de maand januari 2024]6.]4
§ 3. Het flexivakantiegeld als bedoeld in artikel 3, 6°, bedraagt 7,67 % van het flexiloon als bedoeld in artikel 3, 2°, en dient samen met het flexiloon te worden uitbetaald aan de werknemer.
----------
(1)<W 2015-12-26/03, art. 91, 002; Inwerkingtreding : 01-12-2015>
(2)<W 2022-12-26/01, art. 147, 011; Inwerkingtreding : 01-01-2023>
(3)<W 2023-10-16/03, art. 17, 013; Inwerkingtreding : 01-01-2023>
(4)<W 2023-12-22/06, art. 184, 014; Inwerkingtreding : 01-01-2024>
(5)<W 2024-03-21/22, art. 31, 015; Inwerkingtreding : 01-01-2024>
(6)<W 2026-06-28/03, art. 7, 019; Inwerkingtreding : 01-07-2026>
Afdeling 2/1. [1 - Toezicht van het toepassingsgebied]1
----------
(1)<Ingevoegd bij W 2022-12-26/01, art. 148, 011; Inwerkingtreding : 01-01-2023>
```

### flexi-job-act-2015-11-16 p-e120ea10299a8aedf7039e1f (context by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b, lk-ba7a5c93-76ad-4980-aecd-ff3509a56d13)

```text
Art. 5/1. [1 De Rijksdienst voor Sociale Zekerheid controleert of de werknemer, aangeworven in het kader van een flexi-job, niet wordt aangeworven bij een werkgever of voor functies die vallen buiten het toepassingsgebied zoals bepaald in artikel 2.
Daartoe kan de Rijksdienst voor Sociale Zekerheid de databanken raadplegen van de werknemers die een artistieke, artistiek-technische of artistiek-ondersteunende functie uitoefenen of een activiteit die onder het materiële toepassingsgebied van de gecoördineerde wet van 10 mei 2015 betreffende de uitoefening van de gezondheidszorgberoepen valt.
De Rijksdienst voor Sociale Zekerheid verwerkt de volgende persoonsgegevens en categorieën van persoonsgegevens van de werknemer:
- de naam;
- de voornaam;
- het geslacht;
- de geboortedatum;
- de taal;
- het identificatienummer van de sociale zekerheid INSZ (rijksregisternummer of nummer in het BIS-register);
- het adres;
- het e-mailadres;
- het telefoonnummer;
- de categorieën van gegevens betreffende de uitgevoerde activiteit binnen het paritair comité voor het vermakelijkheidsbedrijf (PC 304) of het paritair comité voor gezondheidsinrichtingen en diensten (PC 330) en van de publieke zorgsector.
De verwerking van deze gegevens is noodzakelijk voor de adequate uitoefening van de wettelijke opdrachten van de Rijksdienst van Sociale Zekerheid.
Deze persoonsgegevens evenals de categorieën van persoonsgegevens worden bewaard gedurende een periode die niet langer is dan de verjaringstermijn voor de erkenning van de rechten van de flexi-jobwerknemer of voor de vorderingen tot terugvordering van onverschuldigde betalingen.
De in het derde lid vermelde persoonsgegevens en categorieën van persoonsgegevens worden geschrapt na het verstrijken van de verjaringstermijn, bedoeld in het vijfde lid.
De Rijksdienst voor Sociale Zekerheid is verantwoordelijk voor de naleving van het in artikel 2 bepaalde materiële toepassingsgebied.]1
----------
(1)<Ingevoegd bij W 2022-12-26/01, art. 149, 011; Inwerkingtreding : 01-01-2023>
Afdeling 3. - Wijzigingen inzake het arbeidsrecht [1 betreffende de uitoefening van een flexi-job]1
```

### rsz-dmfa-working-time-codification p-86134ec69646b0ed06219fce (context by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b)

```text
CODE 11
arbeidsongeschiktheid met aanvulling of voorschot overeenkomstig de C.A.O. 12bis/13bis
Hier gaat het:
om de dagen na de tweede week ziekte of ongeval van gemeen recht, waarvoor de werkgever een supplement betaalt bovenop de uitkering van de ziekteverzekering;
om de dagen na de eerste week in geval van arbeidsongeval of beroepsziekte, waarvoor de werkgever een supplement betaalt bovenop de uitkering in het kader van de arbeidsongevallen- of beroepsziekteverzekering.
De 7 dagen die volgen op de eerste zeven dagen arbeidsongeschiktheid ingevolge ziekte of ongeval van gemeen recht worden niet vermeld onder deze code, maar zoals gezegd onder code 10. Het gaat dan namelijk over dagen " arbeidsongeschiktheid met gewaarborgd loon tweede week".
CODE 12
vakantie krachtens algemeen verbindend verklaarde C.A.O.;
inhaalrust bouwbedrijf
Deze code bevat uitsluitend:
de niet door de werkgever betaalde vakantiedagen toegekend bij algemeen verbindend verklaarde CAO (=in de textielsector, de landbouwsector waarvan de hoofdactiviteit bestaat uit de teelt en eerste verwerking van vlas en/of hennep, de diamantsector en de binnenscheepvaart);
de dagen van inhaalrust die in de bouwsector worden toegekend in het kader van de arbeidsduurvermindering;
de door het fonds voor bestaanszekerheid betaalde inhaalrust in de sector van de handel in brandstoffen en in de diamantsector.
U mag deze code dan ook enkel gebruiken indien u actief bent in één van deze sectoren. Het gaat hier enkel om de dagen die de werknemer in het kwartaal effectief opnam.
In de "bijkomende informatie" onderaan, vindt u de datums waarop de inhaalrustdagen in de bouwsector vallen.
CODE 13
sociale promotie
Het gaat hier om een schorsing van de arbeidsovereenkomst wegens het volgen van cursussen sociale promotie.
CODE 14
aanvullende vakantiedagen bij activiteitsaanvang of -hervatting
```

### rsz-dmfa-working-time-codification p-65da66fa58cbab6683f4e04a (cited by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b)

```text
De prestatiecode 14 geldt voor arbeiders en bedienden. Bedienden krijgen voor deze dagen een vakantiegeld bij activiteitsaanvang of -hervatting van hun werkgever. Arbeiders ontvangen dit vakantiegeld van de RJV of van een vakantiefonds.
CODE 15
flexivakantiedagen
Gezien het eigen specifieke systeem van vakantiegeld is de gewone prestatiecode die met vakantie te maken heeft (2) niet toepasselijk voor de flexi-jobwerknemers. Evenmin is bij vertrek vertrekvakantiegeld verschuldigd (looncodes 7 en 11). De flexivakantiedagen moeten dan ook aangegeven worden met deze aparte prestatiecode.
CODE 16 (vanaf 1 januari 2025)
Binnen de 12 maanden opgenomen overgedragen vakantiedagen
Het gaat om vakantiedagen opgenomen gedurende de eerste 12 maanden na het vakantiejaar, gedekt door enkel vakantiegeld uitbetaald op het einde van het vakantiejaar of door de vakantiecheque, in het geval de vakantie bijvoorbeeld wegens ziekte of arbeidsongeschiktheid niet opgenomen kan worden tijdens het vakantiejaar zelf (enkel vakantieregeling privé-sector). De prestatiecode 16 mag dus enkel gebruikt worden voor de opname van dagen gedekt door dit specifieke enkel vakantiegeld (looncode 15 of 16 voor bedienden).
CODE 17 (vanaf 1 januari 2026)
Tijdens de periode van 13 tot 24 maanden opgenomen overgedragen vakantiedagen
Deze prestatiecode staat voor de opname van de eventueel resterende overgedragen vakantiedagen vanaf de 13de maand tot en met de 24ste maand na het vakantiejaar; de prestatiecode 17 kan dus enkel vanaf het 1ste kwartaal 2026 worden toegepast (enkel vakantieregeling privé-sector). De prestatiecode 17 mag dus enkel gebruikt worden voor de opname van dagen gedekt door dit specifieke enkel vakantiegeld (looncode 15 of 16 voor bedienden).
CODE 20
inhaalrust in het kader van arbeidsduurvermindering
Onder deze code plaatst u de opgenomen inhaalrustdagen die kaderen in een systeem waarbij een vermindering van de arbeidstijd verwezenlijkt wordt door de toekenning van compensatiedagen die niet betaald worden op het moment dat deze dagen effectief genomen worden, maar indirect door de techniek van het verhoogde uurloon. Deze techniek houdt in dat het uurloon dat aangegeven wordt, eigenlijk een langere periode dekt dan louter dat uur. De werknemer creëert immers een aan de arbeidsduurvermindering overeenkomstige periode van niet-betaalde recuperatie.
Samengevat kan men dus twee verschillende systemen gebruiken om via recuperatiedagen een arbeidsduurvermindering in te voeren:
enerzijds het systeem waarbij de recuperatiedag betaald wordt op het moment dat de werknemer zijn recuperatie neemt: deze dagen moeten aangegeven worden met prestatiecode 1;
anderzijds het systeem waarbij de recuperatiedag niet betaald wordt op het moment dat de werknemer zijn recuperatie neemt: deze dagen moeten aangegeven worden met prestatiecode 20; de code 20 moet dus ook gebruikt worden indien de arbeidsduurvermindering gepaard gaat met gedeeltelijk of volledig loonverlies.
Het is voor dit systeem van recuperatie in het kader van een arbeidsduurvermindering waarbij de recuperatiedag niet betaald wordt op het moment dat hij wordt opgenomen, dat tevens het percentage bezoldiging op jaarbasis moet worden vermeld.
Let op: enkel de dagen die werkelijk werden opgenomen in de loop van het kwartaal mogen onder deze code worden aangegeven.
De inhaalrust die wel degelijk betaald wordt op het moment dat de inhaalrust genomen wordt, geeft u aan onder code 1 (met uitzondering van de inhaalrust in de sector bouwbedrijf, waarvoor een aparte code (code 12) voorzien is.
CODE 21
```

### rsz-dmfa-working-time-codification p-a43dfaf5965ebda9f0d42810 (context by lk-3d5b81a2-d57b-4f18-bb1f-5579f5402d0b)

```text
de dagen staking/lock-out
Onder deze code plaatst u de dagen van staking waaraan de werknemer heeft deelgenomen en de dagen waarop de werknemer van het werk afwezig was ingevolge een lock-out. Indien er sprake is van tijdelijke werkloosheid voor volledige dagen ingevolge een staking waaraan de werknemers niet hebben deelgenomen, worden die dagen aangegeven onder de indicatieve code voor tijdelijke werkloosheid.
CODE 22
syndicale opdracht
Onder deze code plaatst u de dagen van syndicale opdracht, waarvoor u geen loon heeft uitbetaald. Heeft u voor deze periode wel een loon betaald, dan plaatst u ze onder code 1.
CODE 24
verlof om dwingende redenen zonder behoud van loon
Het gaat hier om afwezigheid op het werk ingevolge de schorsing van de uitvoering van de arbeidsovereenkomst in toepassing van artikel 30bis van de arbeidsovereenkomstenwet van 3 juli 1978, wegens een niet voorziene gebeurtenis die losstaat van het werk. Dit omvat onder andere het zorgverlof.
Voor de contractuelen in het federaal openbaar ambt gaat het om 5 dagen onbetaald zorgverlof en maximum 10 dagen verlof om dwingende redenen.
De werkgevers van onthaalouders moeten deze code gebruiken voor de maximum 20 onbezoldigde vakantiedagen en de wettelijke feestdagen zonder opvang van kinderen.
CODE 25
schorsing van de arbeidsovereenkomst voor het vervullen van burgerplichten zonder behoud van loon voor de afwezigheden bovenop de door de werkgever te betalen afwezigheden (zoals oproeping als getuige voor de rechtbank, uitoefening van het ambt van bijzitter in een stembureau, …)
afwezigheden op het werk van werknemers in de openbare sector voor het bekleden van een openbare functie, uitgeoefend krachtens een benoeming door de overheid of krachtens verkiezing
afwezigheden op het werk van werknemers van het vrij gesubsidieerd onderwijs voor het bekleden van een openbare functie, uitgeoefend krachtens een benoeming door de overheid of krachtens verkiezing.
Ook hier gaat het uitsluitend om de dagen waarvoor u geen loon uitbetaalt.
CODE 26
militieverplichtingen
Het gaat hier om een schorsing van de arbeidsovereenkomst wegens militieverplichtingen.
CODE 30
verlof zonder wedde;
```

### circular-2024-c-88 p-d27fdf22af37700d64270665 (context by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
Kosten van aangetekende zendingen
Alle kosten van de aangetekende zendingen vermeld in het WMGI worden ten laste gelegd van de schuldenaar of medeschuldenaar, partij tegen wie de tenuitvoerlegging wordt gevorderd (toepassing van artikel 1024, Ger.W) (61).
(61) Art. 20, WMGI.
Voorbeelden: kosten van de aangetekende zendingen in het kader van de procedure van het vereenvoudigd derdenbeslag, naar aanleiding van een verjaringstuitende aanmaning tot betaling, enz.
```

### circular-2024-c-88 p-6dec674ddf54dd15530b4453 (cited by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
Vereenvoudigd derdenbeslag
De procedure van het vereenvoudigd derdenbeslag, zoals zij tot op heden bestaat inzake IB, btw en niet-fiscale schuldvorderingen is overgebracht naar het WMGI (62).
(62) Art. 21, WMGI.
Ongeacht de aard van de fiscale en niet-fiscale schuldvorderingen, kan de ontvanger (de beslaglegger) bij aangetekende zending, uitvoerend beslag onder derden (de derde-beslagene) leggen op de aan de schuldenaar of de medeschuldenaar (de beslagene) verschuldigde of toebehorende sommen en zaken, tot beloop van het geheel of een deel van het bedrag van de fiscale en niet-fiscale schuldvorderingen dat door de schuldenaar verschuldigd is of tot betaling van hetgeen waartoe de medeschuldenaar gehouden is.
Dit beslag kan eveneens op elektronische wijze worden gelegd in handen van een derde, middels het sluiten van een voorafgaand akkoord tussen de FOD Financiën en deze derde (63).
(63) Dit akkoord mag slechts worden gesloten met derden die gemachtigd zijn gebruik te maken van het identificatienummer van het Rijksregister, het identificatienummer van de Kruispuntbank van de Sociale Zekerheid en het identificatienummer van de Kruispuntbank van Ondernemingen.
Het beslag heeft uitwerking vanaf de overhandiging van het stuk aan de geadresseerde. Dit is de datum van de ontvangstmelding verzonden op elektronische wijze door de derde-beslagene wanneer het beslag op deze wijze werd gelegd.
Vanaf dat ogenblik zijn de sommen en zaken die in beslag zijn genomen in handen van de derde-beslagene onbeschikbaar en mag hij ze niet meer uit handen geven.
Voor het overige blijft de procedure van het vereenvoudigd derdenbeslag ongewijzigd:
- het beslag wordt bij aangetekende zending aangezegd aan de schuldenaar/medeschuldenaar of aan de procureur des Konings te Brussel bij gebrek aan gekende woonplaats;
- de ontvanger verzendt een beslagbericht zoals voorzien in artikel 1390, Ger.W;
- de schuldenaar/medeschuldenaar kan tegen het beslag bij aangetekende zending verzet aantekenen bij de ontvanger binnen de 15 dagen vanaf de afgifte bij bpost (huidige aanbieder van de universele postdienst) van de aanzegging van het beslag en licht binnen dezelfde termijn bij aangetekende zending de derde-beslagene in;
- de derde-beslagene moet zijn verklaring van derde-beslagene in principe bij aangetekende zending (of afgifte tegen ontvangstbewijs) doen aan de beslagleggende ontvanger en aan de beslagen schuldenaar/medeschuldenaar binnen 15 dagen vanaf het beslag. Zij kan eveneens worden verzonden op elektronische wijze wanneer het beslag op dezelfde wijze werd gelegd, maar enkel aan de beslagleggende ontvanger. In dat geval is de datum van de verklaring van derde-beslagene de datum van de ontvangstmelding die door het systeem van de FOD Financiën wordt verzonden;
- de derde-beslagene is ertoe gehouden – ten vroegste 2 dagen na het verstrijken van de termijn van 15 dagen voor het verzet van de beslagen schuldenaar/medeschuldenaar – afgifte te doen in handen van de ontvanger op overlegging van een afschrift van de aanzegging van het beslag aan de beslagen schuldenaar/medeschuldenaar (= tegenaanzegging). Wanneer het beslag is gelegd op elektronische wijze, gebeurt de tegenaanzegging door de mededeling aan de derde-beslagene, op dezelfde wijze, van de datum van afgifte van de aanzegging van het beslag bij bpost;
- indien de derde-beslagene omwille van bepaalde redenen (verzet van de schuldenaar/medeschuldenaar tegen het vereenvoudigd derdenbeslag, betwisting door de derde-beslagene van zijn schuld tegenover de schuldenaar/medeschuldenaar, eerder verzet of beslag onder derden door een andere schuldeiser op de sommen en zaken, zaken die moeten te gelde worden gemaakt) geen afgifte kan doen, moet de ontvanger doen overgaan tot een gemeenrechtelijk uitvoerend beslag onder derden bij gerechtsdeurwaardersexploot, binnen de termijn van een maand te rekenen vanaf de afgifte bij bpost van het verzet van de schuldenaar/medeschuldenaar of van de verklaring van derde-beslagene (of van de datum van de ontvangstmelding ervan in geval van elektronische verzending). In dat geval behoudt het vereenvoudigd derdenbeslag van de ontvanger zijn bewarend effect en blijft de onbeschikbaarheid van de beslagen sommen en zaken voortduren.
```

### circular-2024-c-88 p-de8450766563a41f3df0231a (context by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
Schorsing van de tenuitvoerlegging van de rechterlijke beslissingen inzake invordering
In afwijking van het gemeen recht, en zoals dit reeds het geval was inzake de IB, de btw of de niet-fiscale schuldvorderingen, schorsen de termijnen van verzet, hoger beroep en cassatie, alsmede het verzet, het hoger beroep en de voorziening in cassatie, ongeacht de aard van de schuldvorderingen, de tenuitvoerlegging van de desbetreffende rechterlijke beslissing die, zelfs gedeeltelijk, maatregelen betreffen die ertoe strekken de invordering van de fiscale en niet-fiscale schuldvorderingen te verwezenlijken of te waarborgen (64).
(64) Art. 22, WMGI.
Zo zullen bijvoorbeeld inzake bewarend beslag, wanneer de beslagrechter de handlichting van het beslag en de teruggave van een bedrag door de Belgische Staat beveelt, de termijn van hoger beroep en het hoger beroep de tenuitvoerlegging van de beslissing schorsen. Dit maakt het mogelijk om te vermijden dat de Belgische Staat gedwongen wordt om soms aanzienlijke bedragen vrij te geven indien in eerste aanleg een handlichting werd uitgesproken.
Om de door de beslagrechter toegestane bewarende maatregelen niet zinloos te maken, worden de termijn en de procedure van derdenverzet evenwel niet bedoeld.
```

### judicial-code-part-5-seizure-1967 p-4a1cfe32fbc709e52ef3c59d (context by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
Art. 1675/6.<Ingevoegd bij W 1998-07-05/57, art. 2, Inwerkingtreding : 01-01-1999> § 1. [2 De rechter onderzoekt de vordering. Hij kan te dien einde de verzoeker in raadkamer oproepen.
Binnen de acht dagen na de neerlegging van het verzoekschrift, na de zitting in raadkamer, of na neerlegging van het vervolledigde verzoekschrift overeenkomstig artikel 1675/4, § 3, doet de rechter uitspraak over de toelaatbaarheid van de vordering.]2
§ 2 Als de rechter het verzoek toelaatbaar acht, stelt hij in zijn beschikking, met diens akkoord, een schuldbemiddelaar aan en, in voorkomend geval, een gerechtsdeurwaarder en/of een notaris.
§ 3. In zijn beschikking doet de rechter ambtshalve uitspraak over de eventuele toekenning van volledige of gedeeltelijke rechtsbijstand.
§ 4. [1 [2 De griffie voert de beschikking van toelaatbaarheid in het register bedoeld in artikel 1675/20 in, en deelt deze beschikking mee aan de griffies [3 van de rechtbanken en van de hoven]3 waarbij de in artikel 1675/5 bedoelde procedures aanhangig zijn gemaakt.]2]1
----------
(1)<W 2010-04-06/20, art. 3, 070; Inwerkingtreding : 03-05-2010>
(2)<W 2019-05-05/19, art. 36, 117; Inwerkingtreding : 01-01-2023>
(3)<W 2023-12-19/05, art. 65, 134; Inwerkingtreding : 06-01-2024>
```

### judicial-code-part-5-seizure-1967 p-a6f2804a015898004e0124fe (cited by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
Art. 1675/7.<Ingevoegd bij W 1998-07-05/57, art. 2, Inwerkingtreding : 01-01-1999> § 1. Onverminderd de toepassing van § 3, doet de beschikking van toelaatbaarheid een toestand van samenloop ontstaan tussen de schuldeisers en heeft de opschorting van de loop van de interesten en de onbeschikbaarheid van het vermogen van de verzoeker tot gevolg.
Tot de boedel behoren alle goederen van de verzoeker op het ogenblik van de beschikking, alsmede de goederen die hij tijdens de uitvoering van de collectieve aanzuiveringsregeling verkrijgt.
(De gevolgen van de overdrachten van schuldvordering worden geschorst tot het einde, de verwerping of de herroeping van de aanzuiveringsregeling. Op dezelfde wijze, behalve in geval van tegeldemaking van het vermogen, worden de gevolgen van de zakelijke zekerheden en van de voorrechten geschorst tot het einde, de verwerping of de herroeping van de aanzuiveringsregeling.) <W 2005-12-13/35, art. 7, 051; Inwerkingtreding : 31-12-2005>
§ 2. [2 Alle middelen van tenuitvoerlegging die strekken tot de betaling van een geldsom worden geschorst. Hetzelfde geldt voor de beslagen die vóór de beschikking van toelaatbaarheid gelegd werden. Deze laatste behouden evenwel hun bewarend karakter.
Echter, indien de dag van de gedwongen verkoop van de in beslag genomen roerende goederen reeds vóór de beschikking van toelaatbaarheid was bepaald en door aanplakking bekendgemaakt, geschiedt deze verkoop voor rekening van de boedel. Indien het belang van de boedel zulks vereist, kan de arbeidsrechtbank, op verzoek van de schuldenaar of de schuldbemiddelaar die handelt in het kader van een gerechtelijke aanzuiveringsregeling, uitstel of afstel van de verkoop toestaan.
Indien voorafgaand aan deze beschikking van toelaatbaarheid, de beschikking gewezen overeenkomstig de artikelen 1580, 1580bis en 1580ter, niet langer vatbaar is voor het verzet bedoeld in de artikelen 1033 en 1034, kunnen de verkoopverrichtingen na uitvoerend onroerend beslag eveneens voor rekening van de boedel worden voortgezet. Indien het belang van de boedel zulks vereist, kan de arbeidsrechtbank, op verzoek van de schuldenaar of de schuldbemiddelaar die handelt in het kader van een gerechtelijke aanzuiveringsregeling en na oproeping van de ingeschreven hypothecaire [4 schuldeisers, de ingeschreven bevoorrechte schuldeisers, desgevallend de in het Pandregister geregistreerde schuldeisers, de beslagleggende schuldeiser en de schuldeisers die een vordering ingesteld krachtens artikel 5.243 van het Burgerlijk Wetboek hebben laten kantmelden]4, ten minste acht dagen voor de zitting bij gerechtsbrief, uitstel of afstel van de verkoop toestaan. De schuldenaar of de schuldbemiddelaar dient de notaris belast met de verkoop van het goed schriftelijk te informeren van zijn verzoek tot uitstel of afstel. Dit verzoek tot uitstel of afstel van de verkoop is niet langer ontvankelijk na aanmaning aan de schuldenaar die plaatsvindt overeenkomstig artikel 1582.
In geval van beslag gevoerd tegen meerdere schuldenaars waarvan slechts één tot de collectieve schuldenregeling werd toegelaten, wordt de gedwongen verkoop van de roerende of onroerende goederen voortgezet overeenkomstig de regels van het roerend of onroerend beslag. Na betaling van de hypothecaire en bijzonder bevoorrechte schuldeisers, stort de notaris desgevallend het saldo van het gedeelte van de verkoopprijs dat aan de schuldenaar toekomt, aan de schuldbemiddelaar. Deze storting is bevrijdend net zoals de storting gedaan door de koper overeenkomstig artikel 1641.
Ten aanzien van personen die zich persoonlijk [4 zeker]4 hebben gesteld voor een schuld van de schuldenaar, worden de middelen van tenuitvoerlegging geschorst tot de homologatie van de minnelijke aanzuiveringsregeling, tot de neerlegging van het in artikel 1675/11, § 1, bedoelde proces-verbaal of tot de verwerping van de aanzuiveringsregeling. Ten aanzien van personen die de in artikel 1675/16bis, § 2, bedoelde verklaring hebben neergelegd, worden de uitvoeringsmaatregelen geschorst tot de rechter uitspraak heeft gedaan over de bevrijding.]2
[3 § 2bis. De beschikking van toelaatbaarheid brengt van rechtswege de schrapping [4 mee]4 van de vorderingen ingediend op basis van de procedure bedoeld in artikel 1675/5.]3
§ 3. De beschikking van toelaatbaarheid houdt voor de verzoeker het verbod in om, behoudens toestemming van de rechter :
- enige daad te stellen die een normaal vermogensbeheer te buiten gaat;
- enige daad te stellen die een schuldeiser zou bevoordelen, behoudens de betaling van een onderhoudsschuld voor zover deze geen achterstallen betreft;
- zijn onvermogen te vergroten.
§ 4. De gevolgen van de beschikking van toelaatbaarheid lopen verder, onder voorbehoud van de bepalingen van de aanzuiveringsregeling, tot de verwerping, het einde of de herroeping van de aanzuiveringsregeling.
§ 5. Onverminderd de toepassing van artikel 1675/15 is iedere daad gesteld door de schuldenaar in weerwil van de gevolgen verbonden aan de beschikking van toelaatbaarheid niet tegenwerpbaar aan de schuldeisers.
§ 6. De gevolgen van de beschikking van toelaatbaarheid vangen aan de eerste dag die volgt op het opmaken van het bericht van collectieve schuldenregeling bedoeld in [3 1390quater]3.
(NOTA : op een datum vastgesteld door de Koning zal § 6 zo zijn :
§ 6. (De gevolgen van de beschikking van toelaatbaarheid vangen aan de eerste dag die volgt op de ontvangst in het bestand van berichten van het bericht van collectieve schuldenregeling als bedoeld in artikel 1390quater.) <W 2000-05-29/36, art. 24, 035; Inwerkingtreding : 29-01-2011>)
----------
(1)<W 2017-08-11/14, art. 50, 102; Inwerkingtreding : 01-05-2018>
```

### judicial-code-part-5-seizure-1967 p-714c3087d9d05bc27e035e78 (context by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
(2)<W 2018-04-15/14, art. 3, 103; Inwerkingtreding : 01-05-2018>
(3)<W 2019-05-05/19, art. 37, 117; Inwerkingtreding : 01-01-2023>
(4)<W 2023-12-19/05, art. 66, 134; Inwerkingtreding : 06-01-2024>
```

### judicial-code-part-5-seizure-1967 p-ea3a503e609f19841ab32620 (context by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
Art. 1675/8bis.[1 In geval van niet-toelaatbaarheid, geeft de griffier binnen de drie dagen [2 na de uitspraak]2 kennis van de beschikking aan de verzoeker en aan zijn echtgenoot of wettelijk samenwonende, onder toevoeging van de tekst van artikel 1675/16ter en, in voorkomend geval, aan zijn raadsman.]1
----------
(1)<Ingevoegd bij W 2019-05-05/19, art. 39, 117; Inwerkingtreding : 01-01-2023>
(2)<W 2023-12-19/05, art. 67, 134; Inwerkingtreding : 06-01-2024>
```

### judicial-code-part-5-seizure-1967 p-968afc9bcc06a47fb3e40ceb (cited by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
Art. 1675/9.<Ingevoegd bij W 1998-07-05/57, art. 2, Inwerkingtreding : 01-01-1999> § 1. [7 Uiterlijk vijf dagen na de uitspraak van de beschikking van toelaatbaarheid moet de griffier deze ter kennis brengen van:
1° de verzoeker en zijn echtgenoot of de wettelijk samenwonende, onder toevoeging van de tekst van artikel 1675/7 en, in voorkomend geval, aan zijn raadsman;
2° de schuldeisers en de personen die een persoonlijke zekerheid hebben gesteld onder toevoeging van de tekst van paragraaf 2 van dit artikel, alsook van de tekst van artikel 1675/7 en, in voorkomend geval, van een formulier van aangifte van schuldvordering;
3° de schuldbemiddelaar;
4° de betrokken schuldenaars onder toevoeging van de tekst van artikel 1675/7. Zij worden ervan op de hoogte gebracht dat iedere betaling, vanaf ontvangst van de beschikking, op een door de schuldbemiddelaar daartoe geopende rekening moet worden gestort, waarop alle betalingen aan de verzoeker worden gestort. De schuldbemiddelaar stelt de verzoeker in staat doorlopend te worden geïnformeerd over de rekening, de verrichtingen erop en het saldo ervan.
De griffie deelt zowel de nadere regels van inschrijving in het register bedoeld in artikel 1675/20 als de tekst van artikel 1675/15bis, § 1, mee.]7
[4 § 1bis. [7 ...]7]4
§ 2. [4 De aangifte van schuldvordering moet uiterlijk een maand na kennisgeving van de beschikking van toelaatbaarheid aan de schuldbemiddelaar worden meegedeeld [8 ...]8.]4 [5 Indien de schuldenaar en de schuldeiser in twee verschillende Staten binnen de Europese Unie verblijven is deze termijn drie maanden; verblijven zij in twee verschillende Staten buiten de Europese Unie, dan is de termijn vijf maanden.]5
Die aangifte omschrijft de aard van de schuldvordering alsmede de verantwoording ervan, het bedrag ervan in hoofdsom, interesten en kosten, de eventuele redenen van voorrang, alsook de procedures waartoe ze aanleiding kan geven.
(§ 3. [4 Wanneer een schuldeiser geen aangifte van schuldvordering doet binnen de termijn bedoeld in paragraaf 2, eerste lid, deelt de schuldbemiddelaar hem mee dat hij over een laatste termijn van vijftien dagen beschikt, te rekenen vanaf ontvangst van deze mededeling, om alsnog aangifte te doen. [5 Indien de schuldenaar en de schuldeiser in twee verschillende Staten binnen de Europese Unie verblijven, is deze termijn dertig dagen; verblijven zij in twee verschillende Staten buiten de Europese Unie, dan is deze termijn vijfenvijftig dagen.]5 Wanneer de aangifte niet wordt meegedeeld binnen deze termijn, wordt de betreffende schuldeiser geacht afstand te doen van zijn schuldvordering. In dat geval verliest de schuldeiser zijn recht om zich te verhalen op de schuldenaar en de personen die voor hem een persoonlijke zekerheid hebben gesteld. Hij herwint dit recht in geval van afwijzing of herroeping van de aanzuiveringsregeling.
De tekst van dit artikel en van de [9 kennisgeving bedoeld in paragraaf 1]9 wordt gevoegd bij de mededeling bedoeld in het eerste lid.]4) <W 2005-12-13/35, art. 9, 051; Inwerkingtreding : 31-12-2005>
§ 4. [2 De schuldbemiddelaar stelt, uit de bedragen die hij met toepassing van § 1, 4°, ontvangt, een leefgeld ter beschikking van de verzoeker dat [6 tenminste]6 gelijk is aan het bedrag dat met toepassing van de artikelen [7 1409 tot 1412]7 wordt beschermd. Met de uitdrukkelijke schriftelijke instemming van de verzoeker mag dit leefgeld tijdelijk worden verminderd, maar moet het altijd hoger zijn, zowel in de minnelijke als in de gerechtelijke aanzuiveringsregeling, dan de in artikel 14 van de wet van 26 mei 2002 betreffende het recht op maatschappelijke integratie bedoelde bedragen, vermeerderd met de som van de in artikel 1410, § 2, 1°, bedoelde bedragen.]2
----------
(1)<W 2010-04-06/20, art. 5, 070; Inwerkingtreding : 03-05-2010>
(2)<W 2012-03-26/01, art. 2, 074; Inwerkingtreding : 23-04-2012>
(3)<W 2013-01-14/16, art. 80, 076; Inwerkingtreding : 01-09-2013>
(4)<W 2019-05-05/19, art. 40, 117; Inwerkingtreding : 01-01-2023>
(5)<W 2022-12-26/05, art. 15, 131; Inwerkingtreding : 09-01-2023>
(6)<W 2023-12-19/05, art. 68, 134; Inwerkingtreding : 06-01-2024>
(7)<W 2019-05-05/19, art. 117, 131; Inwerkingtreding : 08-11-2023>
```

### judicial-code-part-5-seizure-1967 p-0fadd5916d96008c3ec0dd8d (context by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
(8)<W 2024-05-15/03, art. 77, 138; Inwerkingtreding : 07-06-2024>
(9)<W 2026-02-08/04, art. 56, 147; Inwerkingtreding : 26-02-2026>
Afdeling 3. - Minnelijke aanzuiveringsregeling. <Ingevoegd bij W 1998-07-05/57, art. 2, Inwerkingtreding : 01-01-1999>
```

### judicial-code-part-5-seizure-1967 p-a382efc5f2bbe466a19fedac (context by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
Art. 1408.<W 1993-01-14/34, art. 6, 011; Inwerkingtreding : 1993-03-02>
§ 1. Behalve op zaken, niet vatbaar voor beslag verklaard door bijzondere wetten, mag ook geen beslag worden gelegd :
1° op het nodige bed en beddegoed van de beslagene en van zijn gezin, de kleren en het linnengoed volstrekt noodzakelijk voor hun persoonlijk gebruik alsmede de meubelen nodig om deze op te bergen, [1 een wasmachine, een strijkijzer en een strijkplank]1 voor het onderhoud van het linnen, de toestellen die noodzakelijk zijn voor de verwarming van de gezinswoning, de tafel en de stoelen die voor de familie een gemeenschappelijke maaltijd mogelijk maken, alsook het vaatwerk en het huishoudgerei dat volstrekt noodzakelijk is voor het gezin, een meubel om het vaatwerk en het huishoudgerei op te bergen, een toestel om warme maaltijden te bereiden, een toestel om voedingsmiddelen te bewaren, één verlichtingstoestel per bewoonde kamer, de voorwerpen die noodzakelijk zijn voor de mindervalide gezinsleden, de voorwerpen die bestemd zijn om te worden gebruikt door de kinderen ten laste die onder hetzelfde dak wonen, de gezelschapsdieren, de voorwerpen en produkten die noodzakelijk zijn voor de lichaamsverzorging en voor het onderhoud van de vertrekken, het gereedschap dat nodig is voor het onderhoud van de tuin, een en ander met uitsluiting van de luxemeubelen en luxeartikelen;
2° [1 op de boeken en overige voorwerpen nodig voor de voortzetting van studies of voor de beroepsopleiding van de beslagene, zijn echtgenoot of wettelijk samenwonende en de kinderen ten laste van de beslagene die onder hetzelfde dak wonen; in zoverre het om toestellen en benodigdheden voor toegang tot het internet gaat, geldt de onbeslagbaarheid niet voor de betaling van de prijs van die goederen;]1
3° [1 op de goederen die de beslagene, zijn echtgenoot of wettelijk samenwonende volstrekt nodig heeft voor zijn beroep, daarin begrepen de toestellen en de benodigdheden voor toegang tot het internet, tot een totale waarde van 2500 euro, geraamd op het tijdstip van het beslag en naar keuze van de beslagene, behalve voor de betaling van de prijs van die goederen;]1
4° op de voorwerpen die dienen voor de uitoefening van de eredienst;
5° op de levensmiddelen en brandstof die de beslagene en zijn gezin voor een maand nodig hebben;
6° [1 een computer met internetverbinding en een printer in zoverre er geen enkele computer en/of printer geviseerd wordt door de bepalingen onder 2° of 3°, behalve voor de betaling van de prijs van die goederen;]1
[1 7° op de mobiele telefoon van de beslagene, zijn echtgenoot of wettelijk samenwonende en de kinderen ten laste van de beslagene die onder hetzelfde dak wonen, tot een waarde van 500 euro per telefoon, geraamd op het tijdstip van het beslag, behalve voor de betaling van de prijs van die goederen, en, indien voormeld bedrag wordt overschreden, wordt er in ieder geval ten minste één mobiele telefoon van inbeslagname vrijgesteld.]1
§ 2. De in § 1 bedoelde voorwerpen blijven voor beslag vatbaar indien zij zich op een andere plaats bevinden dan daar waar de beslagene gewoonlijk woont of werkt.
§ 3. De moeilijkheden inzake de toepassing van dit artikel worden beslecht door de beslagrechter op grond van het proces-verbaal van beslaglegging, waarin de opmerkingen van de beslagene, op straffe van verval aan de gerechtsdeurwaarder mee te delen, hetzij op het tijdstip van het beslag, hetzij binnen [1 vijftien]1 dagen na de betekening van de eerste akte van beslag, worden aangetekend.
Bij de neerlegging ter griffie van een afschrift van het proces-verbaal van beslaglegging door de gerechtsdeurwaarder of door de meest gerede partij, binnen [1 vijfentwintig]1 dagen na de overhandiging van het afschrift van dat proces-verbaal of, indien daartoe grond bestaat, van de betekening van het beslag aan de schuldenaar, bepaalt de beslagrechter dag en uur van het onderzoek en de regeling van de moeilijkheden, de schuldeiser en de schuldenaar vooraf gehoord of opgeroepen. De griffier roept de partijen op en verwittigt de instrumenterende gerechtsdeurwaarder.
De procedure kan niet worden voortgezet indien de in het vorige lid bedoelde neerlegging van het afschrift van het proces-verbaal niet heeft plaatsgehad.
De vordering schorst de [1 verdere procedure over de betwiste goederen]1, doch de goederen blijven onder beslag totdat uitspraak is gedaan.
De beslagrechter doet uitspraak bij voorrang boven alle andere zaken, zowel in aanwezigheid als bij ontstentenis van de partijen; zijn beschikking is niet vatbaar voor verzet of hoger beroep; de rechtspleging kan onmiddellijk worden hervat.
----------
(1)<W 2023-04-07/45, art. 3, 132; Inwerkingtreding : 25-06-2023>
```

### judicial-code-part-5-seizure-1967 p-909881aa5c4c86e7ca8eabb9 (cited by lk-1bfd87fe-7b67-436b-8c60-d93733da988d; excerpt; retrieve the complete passage with source.passages)

```text
Art. 1409.< KB 2000-12-06/32, art. 1-3, 036; Inwerkingtreding : 01-01-2001> (Zie NOTA'S onder ARTIKEL) § 1. Bedragen uitgekeerd ter uitvoering van een arbeidsovereenkomst, een leerovereenkomst, een statuut, een abonnement, alsmede die welke worden uitgekeerd aan personen die tegen loon onder het gezag van een ander persoon arbeid verrichten buiten een arbeidsovereenkomst, [en het vakantiegeld betaald krachtens de wetgeving op de jaarlijkse vakantie] kunnen onbeperkt overgedragen of in beslag genomen worden voor het gedeelte van hun totaal bedrag boven [2 1.706 euro]2 per kalendermaand. <W 2005-12-27/31, art. 2, 054; Inwerkingtreding : 09-01-2006>
Het gedeelte van die bedragen boven [2 1.414 euro]2 en tot ten hoogste [2 1.560 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan 30 % in totaal, het gedeelte boven [2 1.560 euro]2 en tot ten hoogste [2 1.706 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan 40 % in totaal; het gedeelte boven [2 1.316 euro]2 en tot ten hoogste [2 1.414 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan een vijfde in totaal.
Het gedeelte van genoemde bedragen dat [2 1.316 euro]2 per kalendermaand niet te boven gaat, is niet vatbaar voor overdracht of beslag.
[Wanneer personen die inkomsten genieten bedoeld in het eerste lid één of meer kinderen ten laste hebben, wordt het voor beslag of overdracht vatbare bedrag, binnen de grenzen ervan, verminderd met [2 81 euro]2 per kind ten laste.] De Koning bepaalt [bij een besluit vastgesteld na overleg in de Ministerraad] wat moet verstaan worden onder kind ten laste. <W 2003-12-22/42, art. 377, 044; Inwerkingtreding : 10-01-2004> <W 2006-07-20/39, art. 15, 1°, 056; Inwerkingtreding : 30-01-2007; zie ook W 2006-07-20/39, art. 29>
[Hij bepaalt bij een besluit vastgesteld na overleg in de Ministerraad eveneens de regels voor de bewijsvoering, erin begrepen de bewijskracht en de geldigheidsduur van de bewijzen alsook de regels van rechtspleging. Daartoe kan Hij, tot 31 december 2004, wettelijke bepalingen uitvaardigen en wijzigen, zelfs inzake aangelegenheden die de Grondwet uitdrukkelijk aan de wet voorbehoudt, met uitsluiting van de aangelegenheden waarvoor de meerderheid voorgeschreven in artikel 4, derde lid, van de Grondwet wordt vereist. Vóór 1 januari 2005 dient de Koning bij de Kamer van volksvertegenwoordigers een wetsontwerp in ter bekrachtiging van de besluiten uitgevaardigd krachtens dit lid en die wettelijke bepalingen uitvaardigen of wijzigen. De besluiten die vóór 1 januari 2006 niet worden bekrachtigd hebben geen uitwerking.] <W 2003-12-22/42, art. 377, 044; Inwerkingtreding : 10-01-2004>
§ 1bis. Inkomsten uit andere activiteiten dan deze bedoeld in § 1, kunnen onbeperkt over
[... 4508 characters after]
```

### judicial-code-part-5-seizure-1967 p-26e1b88d6bcb31a794dc8db1 (context by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
[2 De nieuwe bedragen treden in werking vanaf de eerste dag van de maand na die waarin ze zijn bekendgemaakt in het Belgisch Staatsblad. Ze treden uit werking op de door de Koning bepaalde datum of, bij gebreke daarvan, op 31 december van het jaar van hun inwerkingtreding en uiterlijk één jaar na hun inwerkingtreding.
Tijdens de laatste maand waarin zij van kracht zijn, verricht de Koning de in paragraaf 2 of in deze paragraaf bedoelde aanpassing. Indien de aanpassing geschiedt op basis van paragraaf 2, houdt hij rekening met het indexcijfer van de maand die aan de aanpassing voorafgaat. De nieuwe bedragen treden in werking op de eerste dag van de maand die volgt op hun aanpassing.]2
(NOTA 1 : Aanpassing der bedragen.
Voor de aanpassingen van de bedragen 27 000 F, 29 000 F en 35 000 F vóór 01-01-2001, zie gearchiveerde versie 035. Het bedrag 32.000 F werd niet vóór 01-01-2001 aangepast ; zie B.S. 20-10-2000, p. 35374.
De bedragen 27.000 F, 29.000 F, 32.000 F, 35.000 F en 2.000 F worden respetievelijk
vanaf 01-01-2001 : 33.400 F = 827,96 EUR, 35.800 F = 887,46 EUR, 39.500 F = 979,18 EUR, 43.200 F = 1070,90 EUR en 2.100 F = 52,06 EUR; KB 2000-12-06/32, art. 1-3; Inwerkingtreding : 01-01-2001; VARIA 2000-12-16/31, art. M.
Andere aanpassingen van bedragen vermeld in artikel 1409 :
<2001-12-07/31, art. 1 tot 3; Inwerkingtreding : 01-01-2002>
<2002-12-10/33, art. 1 tot 3; Inwerkingtreding : 01-01-2003>
<2003-12-04/30, art. 1 tot 3; Inwerkingtreding : 01-01-2004>
<2004-12-09/30, art. 1 tot 3; Inwerkingtreding : 01-01-2005>
<2005-12-07/32, art. 1 tot 3; Inwerkingtreding : 01-01-2006>
<2006-12-05/31, art. 1 tot 3; Inwerkingtreding : 01-01-2007>
<KB 2007-12-11/30, art. 1 tot 3; Inwerkingtreding : 01-01-2008>
<KB 2008-12-08/30, art. 1 tot 3, Inwerkingtreding : 01-01-2009>
<KB 2009-12-03/14, art. 1 tot 3, 067; Inwerkingtreding : 01-01-2010>
<KB 2010-12-08/02, art. 1 et 2; Inwerkingtreding : 01-01-2011>
<KB 2011-12-12/07, art. 1, 2 en 3, 073; Inwerkingtreding : 01-01-2012>
<KB 2012-12-13/01, art. 1, 2 en 3, 075; Inwerkingtreding : 01-01-2013>
<KB 2013-12-15/28, art. 1 en 2, 078; Inwerkingtreding : 01-01-2014> )
```

### judicial-code-part-5-seizure-1967 p-360138e10449a51d10bfe325 (context by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
Art. 1542. Indien hij zijn verklaring niet doet binnen vijftien dagen na het derden-beslag of ze niet met nauwkeurigheid heeft gedaan en zoals gezegd wordt in artikel 1452, kan de derde-beslagene die daartoe voor de beslagrechter wordt gedagvaard, schuldenaar verklaard worden, voor het geheel of voor een gedeelte van de oorzaken van het beslag, alsmede voor de kosten daarvan, onverminderd de kosten van de tegen hem ingestelde rechtspleging, die in die gevallen te zijnen laste zijn.
Betwist de derde-beslagene de schuld waarvan de beslaglegger voor zichzelf betaling wil bekomen, dan wordt de zaak gebracht voor de bevoegde rechter of wordt zij hem, in voorkomend geval, door de beslagrechter teruggezonden.
Wordt de verklaring niet betwist, dan moet er geen andere rechtspleging gevolgd worden, noch door de derde-beslagene, noch tegen hem.
```

### judicial-code-part-5-seizure-1967 p-74941d99224006d7d4dc1895 (cited by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
Art. 1543. Ten vroegste twee dagen na het verstrijken van die termijn van vijftien dagen te rekenen van de aanzegging van het beslag aan de persoon of aan de werkelijke of gekozen woonplaats van de beslagen schuldenaar, is de derde beslagene wiens schuld vaststaande en eisbaar is, ertoe gehouden, overeenkomstig zijn verklaring, op overlegging van het exploot van aanzegging, afgifte te doen in handen van de gerechtsdeurwaarder, van het bedrag van het beslag, bij gebreke waarvan hij daartoe zal veroordeeld worden op dagvaarding door de beslaglegger, voor de beslagrechter. Slaat het derden-beslag op zaken dan worden deze te gelde gemaakt zoals in zake uitvoerend beslag op roerend goed.
In geval van verzet door de beslagen schuldenaar, neemt de verplichting van de derde beslagene een aanvang, in voorkomend geval, op de dag waarop de beslissing op het verzet hem is betekend, onverminderd de werking van de voorzieningen tegen die beslissing.
```

### judicial-code-part-5-seizure-1967 p-e7aab21dcedf02984885f3e1 (context by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
Art. 1543bis. <Ingevoegd bij W 2000-05-29/36, art. 12; Inwerkingtreding : 29-01-2011> De verzetdoende schuldeiser die over een uitvoerbare titel beschikt, kan, na aanmaning aan de beslaglegger en zonder enige vordering tot indeplaatsstelling, doen overgaan door de instrumenterende gerechtsdeurwaarder tot de afgifte door de derde-beslagene overeenkomstig artikel 1543.
```

### recovery-code-art-21 p-ea76e0925be59c83d5e82771 (context by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
§ 4. Het in paragrafen 1 en 2 bedoelde beslag onder derden ([Toekomstig recht: Het in paragraaf 1 bedoelde beslag onder derden] geeft aanleiding tot het opmaken en het verzenden, door de ontvanger, van een bericht van beslag zoals voorzien in artikel 1390 van het Gerechtelijk Wetboek.
```

### recovery-code-art-21 p-867cfde659a837b390bcbae5 (cited by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
§ 5. Onder voorbehoud van het bepaalde in paragrafen 1, 2 en 3, zijn op dit beslag onder derden de bepalingen toepasselijk van de artikelen 1539, 1540, 1542, eerste en tweede lid en 1543 van het Gerechtelijk Wetboek, met dien verstande dat:
1° de derde-beslagene zijn verklaring van de sommen of zaken die het voorwerp zijn van het beslag eveneens op elektronische wijze aan de ontvanger kan doen wanneer het beslag onder derden volgens de procedure voorzien in paragraaf 2, eerste lid, werd gelegd; in dit geval is de datum van de verklaring van de sommen of zaken die het voorwerp zijn van het beslag de datum van ontvangstmelding die door de bevoegde dienst van de Federale Overheidsdienst Financiën wordt meegedeeld;
[Toekomstig recht vervangen door: 1° de derde-beslagene zijn verklaring van de sommen of zaken die het voorwerp zijn van het beslag eveneens op elektronische wijze aan de ontvanger kan doen wanneer het beslag onder derden volgens de procedure voorzien in paragraaf 1, door middel van een beveiligd elektronisch platform, werd gelegd;]
2° de derde-beslagene er overeenkomstig artikel 1543 van het Gerechtelijk Wetboek toe gehouden is op overlegging van een afschrift van de aanzegging van het beslag, afgifte te doen van het in § 3, eerste lid bedoelde beslag. Wanneer het beslag onder derden wordt gelegd volgens de in § 2, eerste lid, bepaalde procedure, wordt de overlegging van een afschrift van de aanzegging van het beslag geacht vervuld te zijn door de mededeling aan de derde-beslagene, op elektronische wijze, van de datum van afgifte bij de aanbieder van de universele postdienst van de aanzegging van het beslag [Toekomstig recht vervangen door: 2° de derde-beslagene er overeenkomstig artikel 1543 van het Gerechtelijk Wetboek toe gehouden is op overlegging van een afschrift van de aanzegging van het beslag, afgifte te doen van het in § 3, eerste lid bedoelde beslag. Wanneer het beslag onder derden wordt gelegd volgens de in § 1, derde lid, bepaalde procedure, wordt de overlegging van een afschrift van de aanzegging van het beslag geacht vervuld te zijn door de mededeling aan de derde-beslagene, op elektronische wijze, van de datum van de verzending van de aanzegging van het beslag;];
3° de afgifte van het bedrag van het beslag geschiedt in handen van de ontvanger.
Met als enig doel de in deze paragraaf vermelde bepalingen uit te voeren, wordt de beslagen schuldenaar of de beslagen medeschuldenaar geïdentificeerd ofwel door het identificatienummer van het Rijksregister [Toekom​stig recht: wanneer de derde-beslagene gemachtigd is om er gebruik van te maken​] of, bij gebrek daaraan, het identificatienummer van de Kruispuntbank van de Sociale Zekerheid, wanneer het een natuurlijke persoon betreft, ofwel door het identificatienummer van de Kruispuntbank van Ondernemingen wanneer het een rechtspersoon betreft.
```

### recovery-code-art-21 p-bdb381f59f30ae3dec986e7e (context by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
§ 6. De schuldenaar of medeschuldenaar wordt op de hoogte gebracht van de bestemming van de betalingen en van het saldo na de betalingen.
```

### economic-law-code-2013 p-ac5052ec792e7bd776aec4c0 (context by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
� 3. Op elk ogenblik tijdens de opschorting kan de rechtbank, die op dezelfde wijze wordt aangezocht en uitspraak doet, op verslag van de voorlopige bewindvoerder, de met toepassing van de paragrafen 1 en 2 genomen beslissing intrekken of de bevoegdheden van de voorlopige bewindvoerder wijzigen.]1
----------
(1)<Ingevoegd bij W 2023-06-07/07, art. 68, 122; Inwerkingtreding : 01-09-2023>
Art. XX.49/2. [1 Op verzoek van elke belanghebbende en voor zover de reorganisatie een collectief akkoord beoogt, kan de rechtbank, op tegensprekelijk verzoekschrift dat in het register wordt neergelegd, indien nodig om de belangen van de betrokken partijen te vrijwaren, de aanstelling bevelen van een herstructureringsdeskundige om de schuldenaar en de schuldeisers bij te staan bij de onderhandelingen over en het opstellen van het plan.
Het verzoek wordt toegewezen als het is ingediend door de schuldenaar zelf of gesteund wordt door de meerderheid van alle op dat tijdstip in het register opgenomen schuldeisers die aanbieden de kosten van de herstructureringsdeskundige te dragen.]1
----------
(1)<Ingevoegd bij W 2023-06-07/07, art. 69, 122; Inwerkingtreding : 01-09-2023>
Art. XX.49/3. [1 De beslissingen bedoeld in de artikelen XX.49/1 en XX.49/2 worden opgenomen in het register en worden door toedoen van de griffier bekendgemaakt in het Belgisch Staatsblad.
De Koning kan de inhoud van de bekendmaking bepalen.]1
----------
(1)<Ingevoegd bij W 2023-06-07/07, art. 70, 122; Inwerkingtreding : 01-09-2023>
Art. XX.49/4. [1 Verzet tegen de beslissingen gewezen met toepassing van de artikelen XX.49/1 en XX.49/2 is niet toegelaten.]1
----------
(1)<Ingevoegd bij W 2023-06-07/07, art. 71, 122; Inwerkingtreding : 01-09-2023>
Art. XX.49/5. [1 Onverminderd artikel XX.2, 2�, wordt hoger beroep tegen de beslissingen bedoeld in de artikelen XX.49/1 en XX.49/2 ingesteld bij verzoekschrift dat ter griffie van het hof van beroep wordt neergelegd binnen een termijn van acht dagen na bekendmaking van het vonnis of bevelschrift. De griffier van het hof van beroep geeft kennis van het verzoekschrift per gerechtsbrief aan de gebeurlijke ge�ntimeerde en, in voorkomend geval, bij gewone brief of elektronische mededeling aan zijn advocaat, uiterlijk op de eerste werkdag die volgt op de neerlegging van het verzoekschrift.]1
----------
(1)<Ingevoegd bij W 2023-06-07/07, art. 72, 122; Inwerkingtreding : 01-09-2023>
Afdeling 5. [1 - Gevolgen van de beslissing tot reorganisatie of overdracht onder gerechtelijk gezag]1
----------
(1)<W 2023-06-07/07, art. 73, 122; Inwerkingtreding : 01-09-2023>
```

### economic-law-code-2013 p-2bac61191c9b3cdb73c6e6fd (cited by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
Art. XX.50. [1 Tijdens de duur van de opschorting kan voor schuldvorderingen in de opschorting geen enkel middel van tenuitvoerlegging op de roerende of onroerende goederen van de schuldenaar worden voortgezet of aangewend.
Tijdens dezelfde periode kan de schuldenaar niet worden failliet verklaard behoudens op aangifte van de schuldenaar zelf en, indien de schuldenaar een rechtspersoon is, kan deze niet gerechtelijk worden ontbonden.]1
----------
(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>
```

### economic-law-code-2013 p-10aac9517e60cb5170fa8019 (cited by lk-1bfd87fe-7b67-436b-8c60-d93733da988d; excerpt; retrieve the complete passage with source.passages)

```text
Art. XX.51.[1 � 1. Tijdens de opschorting kan voor schuldvorderingen in de opschorting geen enkel beslag worden gelegd, onverminderd het recht van de schuldeiser om een wettelijke of conventionele zekerheid te vestigen. Op dergelijke zekerheden is artikel XX.111, 3�, niet van toepassing.
[3 De reeds eerder gelegde beslagen behouden hun bewarend karakter, maar de rechtbank kan, naar gelang van de omstandigheden en in zoverre de handlichting geen beduidend nadeel veroorzaakt aan de schuldeiser, er handlichting van geven op verslag van de gedelegeerd rechter na de schuldeiser en de schuldenaar gehoord te hebben. Het verzoek tot handlichting wordt ingeleid bij verzoekschrift dat in het register wordt neergelegd.]3
� 2. Indien de dag die vastgesteld is om over te gaan tot de gedwongen verkoop van roerende goederen afloopt binnen een termijn van twee maanden na het neerleggen van het verzoekschrift tot gerechtelijke reorganisatie, en indien de schuldenaar, in voorkomend geval, geen gebruik gemaakt heeft van het recht tot schorsing in toepassing van artikel XX.44, � 2, of indien zijn verzoek werd verworpen, kunnen de werkzaamheden van verkoop op beslag worden verdergezet, ondanks het vonnis tot opening [3 van de procedure]3. De schuldenaar die geen gebruik gemaakt heeft van het recht tot schorsing in toepassing van artikel XX.44, � 2, kan alsnog aan de rechtbank vragen de schorsing uit te spreken na de gedelegeerd rechter te hebben gehoord in zijn verslag, en de schuldenaar. Het verzoek tot schorsing van de verkoop heeft geen schorsende werking. Indien de schorsing van de verkoop is uitgesproken, zullen de kosten voortgebracht uit deze schorsing ten laste zijn van de verzoeker. De termijnen worden berekend overeenkomstig de artikelen 52 en volgende van het Gerechtelijk Wetboek.
� 3. Indien de dag die vastgesteld werd om over te ga
[... 4171 characters after]
```

### economic-law-code-2013 p-33d2d43eccade4864c63f061 (context by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
Art. XX.52. [1 De opschorting heeft geen weerslag op het pand dat specifiek betrekking heeft op schuldvorderingen. Een pand op een handelsfonds, op een landbouwexploitatie of op een algemeenheid van goederen dat schuldvorderingen omvat, is geen pand dat specifiek betrekking heeft op schuldvorderingen.]1
----------
(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>
```

### economic-law-code-2013 p-a6a2e37d83de1d98a0e2d32b (context by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
Art. XX.119.[1 Alle gedingen met betrekking tot de boedel, aanhangig op datum van het faillissement, waarin de gefailleerde betrokken is, worden van rechtswege geschorst tot aangifte van de schuldvordering is gedaan. Zij blijven geschorst tot na het registreren van het eerste proces-verbaal van verificatie, tenzij de curator de gedingen hervat in het belang van de boedel.
Indien de aldus ingediende schuldvordering in het eerste proces-verbaal van verificatie wordt aanvaard, worden de voormelde hangende gedingen zonder voorwerp ten aanzien van de boedel.
Indien de aldus ingediende schuldvordering in het [2 tweede]2 proces-verbaal van verificatie wordt betwist of aangehouden ten aanzien van de boedel, dan wordt de curator verondersteld de hangende gedingen te hervatten, minstens voor de beslechting van het betwiste of aangehouden gedeelte.]1
----------
(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>
(2)<W 2023-06-07/07, art. 212, 122; Inwerkingtreding : 01-09-2023>
```

### economic-law-code-2013 p-e6b58a772c6c2b3517057ca2 (cited by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
Art. XX.120.[1 � 1. Alle beslagen gelegd v��r het vonnis van faillietverklaring worden geschorst.
Indien evenwel de dag van de gedwongen verkoop van de in beslag genomen roerende goederen voor dat vonnis was bepaald en door aanplakking bekendgemaakt, geschiedt die verkoop voor rekening van de boedel. Wanneer het belang van de boedel het vereist, kan de [3 rechtbank]3 op verzoek van de curatoren, en na de oproeping van [2 de ingeschreven of geregistreerde hypothecaire en bevoorrechte schuldeisers, de beslagleggende schuldeiser]2 bij gerechtsbrief ten minste acht dagen voor de zitting, uitstel of afstel van de verkoop toestaan.
Indien voorafgaand aan dit vonnis, de beschikking gewezen overeenkomstig de artikelen 1580, 1580bis en 1580ter van het Gerechtelijk Wetboek, niet langer vatbaar is voor het verzet bedoeld in de artikelen 1033 en 1034 van hetzelfde Wetboek, kunnen de verkoopverrichtingen na uitvoerend onroerend beslag eveneens voor rekening van de boedel worden voortgezet.
Wanneer het belang van de boedel het vereist, kan de rechter-commissaris op verzoek van de curator, en na de oproeping van [2 de ingeschreven [4 hypothecaire schuldeisers, de ingeschreven bevoorrechte schuldeisers, desgevallend de in het Pandregister geregistreerde schuldeisers, de beslagleggende schuldeiser en de schuldeisers die een vordering ingesteld krachtens artikel 5.243 van het Burgerlijk Wetboek hebben laten kantmelden]4]2 bij gerechtsbrief ten minste acht dagen voor de zitting, uitstel of afstel van de verkoop toestaan. De curator dient de notaris belast met de verkoop van het goed schriftelijk te informeren van zijn verzoek tot uitstel of afstel. Dit verzoek tot uitstel of afstel van de verkoop is niet langer ontvankelijk na de aanmaning gedaan aan de beslagene overeenkomstig artikel 1582 van het Gerechtelijk Wetboek.
De werkelijke kosten waaraan de notaris werd blootgesteld in het kader van de gedwongen verkoop, tussen zijn aanstelling en het neerleggen van het verzoekschrift tot uitstel of afstel, zijn [3 bevoorrecht als gerechtskosten, indien de rechtbank het]3 uitstel of het afstel van de verkoop toelaat. [3 ...]3
[3 ...]3
� 2. In geval van beslag gevoerd tegen meerdere schuldenaren waarvan slechts ��n failliet werd verklaard, wordt de gedwongen verkoop van de roerende of onroerende goederen voortgezet overeenkomstig de regels van het roerend of onroerend beslag naargelang het geval. Na betaling van de hypothecaire en bijzonder bevoorrechte schuldeisers, stort [3 de gerechtsdeurwaarder of]3 de notaris het saldo van het gedeelte van de verkoopprijs dat aan de gefailleerde toekomt, aan de curator. Deze storting is bevrijdend net zoals de storting gedaan door de koper overeenkomstig artikel 1641 van het Gerechtelijk Wetboek.]1
----------
(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>
(2)<W 2018-04-15/14, art. 234, 059; Inwerkingtreding : 01-05-2018>
(3)<W 2023-06-07/07, art. 213, 122; Inwerkingtreding : 01-09-2023>
(4)<W 2023-12-19/05, art. 80, 125; Inwerkingtreding : 06-01-2024>
```

### economic-law-code-2013 p-9cf52b22f2baeb0d509639bd (context by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
Art. XX.121. [1 Alle middelen van tenuitvoerlegging strekkende tot betaling van de schuldvorderingen gewaarborgd door een roerende zekerheid of bijzonder voorrecht op de roerende goederen die tot de failliete boedel behoren, worden geschorst tot aan de neerlegging van het eerste proces-verbaal van verificatie van de schuldvorderingen, behoudens alle maatregelen tot bewaring van recht en het door de eigenaar verkregen recht om verhuurde onroerende goederen weer in bezit te nemen. In dit laatste geval houdt de bij dit artikel bepaalde schorsing van de middelen van tenuitvoerlegging van rechtswege op ten voordele van de eigenaar.
Wanneer evenwel het belang van de boedel het vereist en op voorwaarde dat een tegeldemaking van de roerende goederen kan worden verwacht die de bevoorrechte schuldeisers niet benadeelt, kan de rechtbank op verzoekschrift van de curatoren, na de betrokken bijzonder bevoorrechte schuldeiser bij gerechtsbrief te hebben opgeroepen, de schorsing van de tenuitvoerlegging bevelen en dit voor een maximumtermijn van een jaar te rekenen van de faillietverklaring.]1
----------
(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>
HOOFDSTUK 3. [1 - Beheer en vereffening van de boedel]1
----------
(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>
Afdeling 1. [1 - Aanstelling en wettelijke taken van curatoren en van rechters-commissarissen]1
----------
(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>
```

### economic-law-code-2013 p-19ee32343bde835dead3952d (context by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
Art. XX.117. [1 De rente van schuldvorderingen die niet gewaarborgd zijn door een bijzonder voorrecht, pand of hypotheek, houdt op te lopen vanaf het vonnis van faillietverklaring, doch alleen ten aanzien van de boedel.
De rente van de gewaarborgde schuldvorderingen kan niet worden gevorderd dan van de opbrengst van de goederen die verbonden zijn voor het voorrecht, het pand of de hypotheek.]1
----------
(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>
```

### economic-law-code-2013 p-e66f3c187208becbf03be632 (cited by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
Art. XX.118. [1 Na hetzelfde vonnis kan een roerende of onroerende rechtsvordering of een middel van tenuitvoerlegging op de roerende of onroerende goederen niet voortgezet, ingesteld of aangewend worden dan tegen de curatoren. De rechtbank kan de gefailleerde niettemin als tussenkomende partij toelaten.
De beslissingen die worden gewezen omtrent de rechtsvorderingen voortgezet of ingesteld tegen de gefailleerde persoonlijk, kunnen niet aan de boedel worden tegengeworpen.]1
----------
(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>
```

### economic-law-code-2013 p-68485e6c6d3f4455c667a417 (context by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
Art. XX.109. [1 Hoger beroep, verzet of derdenverzet tegen het vonnis van faillietverklaring of tegen het vonnis dat de faillietverklaring afwijst, worden zonder verwijl in staat gesteld.
De curator dient in de zaak te worden betrokken voor het sluiten van de debatten.
Op verzoek van de meest gerede partij wordt de zaak vastgesteld om gepleit te worden binnen een maand volgend op het verzoek tot bepaling van de rechtsdag.]1
----------
(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>
Art. XX.109/1. [1 In afwijking van de artikelen XX.108 en XX.109 kan tegen de beslissing bedoeld in artikel XX.100, vierde lid, beroep worden ingesteld zoals bepaald in de artikelen 2:75, 2:113, � 3/1, en 2:114, � 3/1, van het Wetboek van vennootschappen en verenigingen.
De schuldeiser die niet tussenkomt in het geding, kan binnen een termijn van vijf jaar vanaf de bekendmaking van de beslissing bedoeld in artikel XX.100, vierde lid, derden verzet aantekenen, zelfs indien hij zich niet beroept op fraude van de schuldenaar of geen gewag kan maken van een hypotheek, een voorrecht of enig ander recht los van zijn vorderingsrecht.]1
----------
(1)<Ingevoegd bij W 2023-06-07/07, art. 209, 122; Inwerkingtreding : 01-09-2023>
HOOFDSTUK 2. [1 - Gevolgen van de faillietverklaring]1
----------
(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>
```

### economic-law-code-2013 p-3483944cf247ce5853127409 (cited by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
Art. XX.110. [1 � 1. Te rekenen van de dag van het vonnis van faillietverklaring verliest de gefailleerde van rechtswege het beheer over al zijn goederen evenals over de goederen die hij tijdens de procedure verkrijgt op grond van een oorzaak die het faillissement voorafgaat.
� 2. Alle betalingen, verrichtingen en handelingen van de gefailleerde en alle betalingen aan de gefailleerde gedaan vanaf de dag van het vonnis van faillietverklaring, kunnen niet aan de boedel worden tegengeworpen.
� 3. De goederen bedoeld in artikel 1408 van het Gerechtelijk Wetboek, met uitzondering van de goederen die de beslagene volstrekt nodig heeft voor zijn beroep, bedoeld in het 3� van dit artikel, worden uit het actief van het faillissement gesloten en blijven onder het beheer en ter beschikking van de gefailleerde.
Uit het actief van het faillissement worden eveneens uitgesloten de goederen, de bedragen, sommen en uitkeringen die de gefailleerde ontvangt sinds de faillietverklaring op grond van een oorzaak die dateert van na het faillissement.
Uit het actief van het faillissement wordt eveneens uitgesloten, de vergoeding voor schade die aan de persoon is verbonden en die aan de gefailleerde toekomt uit onrechtmatige daad.
De gefailleerde beheert eveneens de in het tweede en derde lid bedoelde goederen en bedragen en beschikt erover.]1
----------
(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>
```

### economic-law-code-2013 p-cda55cbe9b1d4f85d02fca9f (context by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
Art. XX.111.[1 Aan de boedel kunnen niet worden tegengeworpen, wanneer zij door de schuldenaar zijn verricht sinds het door de rechtbank bepaalde tijdstip van staking van betaling, onverminderd de artikelen XX.37, XX.53, XX.65 [2 , XX.82, XX.83/20 en XX.83/40]2:
1� alle handelingen waarbij om niet wordt beschikt over roerende of onroerende goederen, alsmede handelingen, verrichtingen of overeenkomsten, vergeldend of onder bezwarende titel, indien de waarde van hetgeen de gefailleerde heeft gegeven, de waarde van hetgeen hij daarvoor heeft ontvangen, aanmerkelijk overtreft;
2� alle betalingen, hetzij in geld, hetzij bij overdracht, verkoop, of anderszins, wegens niet vervallen schulden, en alle betalingen anders dan in geld of in handelspapier, wegens vervallen schulden;
3� alle bedongen hypotheken en alle rechten van gebruikspand of van pand, op de goederen van de schuldenaar gevestigd wegens voordien aangegane schulden.]1
----------
(1)<Ingevoegd bij W 2017-08-11/14, art. 3, 058; Inwerkingtreding : 01-05-2018>
(2)<W 2023-06-07/07, art. 210, 122; Inwerkingtreding : 01-09-2023>
```

### recovery-code-art-21 p-1d2064d24eeaeb24b82ae0e8 (context by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
Artikel 21, Wetboek Invordering
```

### recovery-code-art-21 p-f20f9d75b088bcf538055aa0 (cited by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
Art. 21 treedt in werking op 01.01.2020 (art. 2 en 139, 1ste lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)
[De Koning kan voor iedere categorie van schuldvordering een vroegere datum van inwerkingtreding bepalen (art. 139, 2de lid, W 13.04.2019 - B.S. 30.04.2019; Numac: 2019041000)]
Toekomstig recht: Art. 21 gewijzigd door de wet dd 26.01.2021 (B.S. 10.02.2021; Numac:2021040269 ). Inwertreding op 01.01.2025.
Toekomstig recht: Art. 21 gewijzigd door de wet dd. 12.05.2024 (B.S. 30.06.2024; Numac: 2024003880). Inwerktreding op 01.01.2028.
```

### recovery-code-art-21 p-7bf625a65f7affbf6103eb11 (context by lk-1bfd87fe-7b67-436b-8c60-d93733da988d)

```text
§ 1. De ontvanger kan, bij aangetekende zending, uitvoerend beslag onder derden leggen op de aan de schuldenaar of de medeschuldenaar verschuldigde of toebehorende sommen en zaken, tot beloop van het geheel of een deel van het bedrag van de fiscale en niet-fiscale schuldvorderingen dat door de schuldenaar verschuldigd is of tot betaling van hetgeen waartoe de medeschuldenaar gehouden is.
Dit beslag heeft uitwerking vanaf de overhandiging van het stuk aan de geadresseerde.
[Toekomstig recht: vervangen door:
```

### employment-contracts-act-1978 p-01e2236eda6aa43a6844a5cb (context by lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Art. 11. <W 1985-07-17/41, art. 2, 010> Zo na het verstrijken van de termijn de partijen voortgaan met de uitvoering van de overeenkomst, dan gelden voor deze overeenkomst dezelfde voorwaarden als voor de overeenkomst voor onbepaalde tijd.
```

### employment-contracts-act-1978 p-f77167a08001748b66b18ced (cited by lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Art. 11bis.<W 1981-06-23/04, art. 1, 003> De arbeidsovereenkomst gesloten voor deeltijdse arbeid moet voor iedere werknemer afzonderlijk schriftelijk worden vastgesteld, uiterlijk op het tijdstip waarop de werknemer de uitvoering van zijn overeenkomst aanvangt.
Dit geschrift moet de overeengekomen deeltijdse arbeidsregeling en werkrooster vermelden.
Het werkrooster van deeltijdse arbeid kan variabel zijn. [2 In dat geval wordt het vastgesteld volgens de regels bepaald in het arbeidsreglement. Dit moet blijken uit de in het eerste lid bedoelde overeenkomst, die daarnaast, in afwijking van het tweede lid, slechts de overeengekomen deeltijdse arbeidsregeling moet vermelden.]2 (De wekelijkse arbeidsduur, berekend overeenkomstig de bepalingen vastgesteld door artikel 26bis, � 1, [1 zevende lid]1, van de arbeidswet van 16 maart 1971, moet echter gemiddeld worden gerespecteerd over een periode van maximum ��n trimester. Een collectieve arbeidsovereenkomst, gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s (of, bij ontstentenis, het arbeidsreglement) kan de periode verlengen tot maximum ��n jaar. Ze kan verlengd worden door de Koning voor de werknemers en de werkgevers die niet onderworpen zijn aan de wet van 5 december 1968.) <W 1989-12-22/31, art. 182, 019; Inwerkingtreding : 30-03-1990> <W 1996-07-26/32, art. 40, 038; Inwerkingtreding : onbepaald > <W 1998-12-04/31, art. 10, 041; Inwerkingtreding : 27-12-1998>
[2 Zo er geen overeenkomstig de voorgaande leden gesteld geschrift is, kan de werknemer de deeltijdse arbeidsregeling en werkrooster kiezen die hem het meest gunstig zijn onder dewelke die worden toegepast in de onderneming.]2
(De wekelijkse arbeidsduur van de deeltijds tewerkgestelde werknemer die in de bij het eerste lid bedoelde overeenkomst is overeengekomen, mag niet lager liggen dan een [3 tiende]3 van de wekelijkse arbeidsduur van de voltijds tewerkgestelde werknemers die in de onderneming tot dezelfde categorie behoren. Bij ontstentenis van voltijds tewerkgestelde werknemers die in de onderneming tot dezelfde categorie behoren moet men zich houden aan de arbeidsduur die in dezelfde bedrijfssector van toepassing is.
De Koning kan, bij in Ministerraad overlegd besluit, en onder de voorwaarden die Hij vaststelt, toestaan dat afgeweken wordt van de grens van een [3 tiende]3 in de bedrijfstakken, de bedrijfscategorie�n of de ondernemingstakken of voor de categorie�n van werknemers of werken waarop deze grens niet kan toegepast worden.
(Een zelfde afwijking kan eveneens worden vastgesteld in een collectieve arbeidsovereenkomst, gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comit�s.
Indien deze collectieve arbeidsovereenkomst wordt afgesloten buiten het bevoegd paritair orgaan, dient zij te worden goedgekeurd door dit paritair orgaan.) <W 2005-07-20/41, art. 96, 060; Inwerkingtreding : 08-08-2005>
Wanneer de overeenkomst prestaties vastlegt die lager liggen dan de grenzen die door of krachtens deze wet zijn vastgesteld, is het loon nochtans verschuldigd op basis van deze minimumgrenzen.) <W 1989-12-22/31, art. 182, 019; Inwerkingtreding : 30-03-1990>
----------
(1)<W 2013-08-17/26, art. 5, 079; Inwerkingtreding : 01-10-2013 (zie KB 2013-09-11/02, art. 8 >
(2)<W 2017-03-05/03, art. 57, 085; Inwerkingtreding : 01-10-2017>
(3)<W 2026-05-18/10, art. 5, 119; Inwerkingtreding : 01-06-2026>
```

### employment-contracts-act-1978 p-b909ef42984111f801179c22 (context by lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Art. 11ter.(� 1.) <W 1985-01-22/30,art. 58, 009> Hij die een werknemer vervangt wiens arbeidsovereenkomst is geschorst om een andere reden dan gebrek aan werk wegens economische oorzaken, slecht weer, staking of lock-out, kan in dienst worden genomen onder voorwaarden die afwijken van deze wet, wat de duur van de overeenkomst en de opzeggingstermijn betreft.
De reden, de identiteit van de vervangen werknemer(s) en de voorwaarden van die indienstneming moeten schriftelijk voor elke werknemer afzonderlijk worden vastgesteld uiterlijk op het tijdstip waarop deze werknemer in dienst treedt.
De duur van de overeenkomstig de bepalingen van dit artikel gesloten vervangingsovereenkomst mag niet langer zijn dan twee jaar.
Wanneer de partijen verschillende opeenvolgende vervangingsovereenkomsten hebben gesloten, zonder dat er een onderbreking is, toe te schrijven aan de werknemer, mag de totale duur van die opeenvolgende overeenkomsten niet langer zijn dan twee jaar.
Is er geen geschrift of werd de door het derde en het vierde lid bepaalde termijn van twee jaar overschreden, dan gelden voor die overeenkomst dezelfde voorwaarden als voor de overeenkomst voor onbepaalde tijd.
(� 2. De bepalingen van � 1 kunnen eveneens toegepast worden wanneer een werknemer wordt in dienst genomen ter vervanging van een persoon wiens rechtspositie eenzijdig door de overheid is geregeld en die zijn ambt niet of slechts deeltijds uitoefent.) <W 1991-07-20/31, art. 114, 025; Inwerkingtreding : 1991-08-11>
[1 � 3. De bepalingen van paragraaf 1 kunnen eveneens worden toegepast wanneer een werknemer wordt in dienst genomen om een arbeidsongeschikte werknemer, die met toepassing van artikel 31/1 van deze wet tijdelijk met akkoord van de werkgever een aangepast of ander werk uitvoert, te vervangen voor de arbeidsuren uit zijn normale arbeidsregeling waarop die arbeidsongeschikte werknemer geen arbeidsprestaties levert.]1
----------
(1)<W 2018-01-15/02, art. 25, 086; Inwerkingtreding : 15-02-2018>
```

### flexi-job-act-2015-11-16 p-769088125754519f89086873 (cited by lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Art. 7.Wanneer de werknemer een uitzendkracht is, moet de in artikel 6 bedoelde raamovereenkomst niet worden opgemaakt. In dat geval worden de in artikel 6 opgesomde vermeldingen opgenomen in de overeenkomst als bedoeld [1 in artikel 7, 2°, van de wet]1 van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers.
Bij ontstentenis van de in artikel 6 opgesomde vermeldingen in de betrokken overeenkomst, kunnen de arbeidsovereenkomsten die in dat kader worden gesloten niet worden beschouwd als een flexi-jobarbeidsovereenkomst.
----------
(1)<W 2018-12-21/49, art. 44, 008; Inwerkingtreding : 27-01-2019>
Onderafdeling 2. - De arbeidsovereenkomst
```

### flexi-job-act-2015-11-16 p-eb26e03cd475b85bf7f22b56 (cited by lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Art. 8. De flexi-jobarbeidsovereenkomst wordt gesloten voor een bepaalde tijd of voor een duidelijk omschreven werk.
```

### flexi-job-act-2015-11-16 p-484f8869d57f52545d8fc443 (cited by lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Art. 9. De flexi-jobarbeidsovereenkomst wordt geregeld door de bepalingen van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten behalve voor wat de bijzondere bepalingen in deze afdeling betreft.
```

### flexi-job-act-2015-11-16 p-38a6af6c8693b61a41b3aedb (cited by lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Art. 10. De flexi-jobarbeidsovereenkomst kan schriftelijk of mondeling worden gesloten.
```

### flexi-job-act-2015-11-16 p-aed1b12aafaf41b8b5c4a8df (context by lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Art. 11.In geval van een variabel werkrooster, zijn [1 ...]1 onderafdeling 2 van afdeling 2 van hoofdstuk 4 van titel II van de programmawet van 22 december 1989 en artikel 38bis van de arbeidswet van 16 maart 1971 niet van toepassing.
----------
(1)<W 2022-10-07/09, art. 29, 010; Inwerkingtreding : 10-11-2022>
Onderafdeling 3. - Gemeenschappelijke bepalingen
```

### flexi-job-act-2015-11-16 p-7a078f2e8fc904fcd4368fb3 (context by lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
----------
(1)<W 2017-12-25/01, art. 37, 005; Inwerkingtreding : 01-01-2018>
Onderafdeling 1. - De raamovereenkomst.
```

### flexi-job-act-2015-11-16 p-303ced4ca7b4752238fddeef (cited by lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Art. 6.De werknemer en de werkgever sluiten voorafgaandelijk aan de aanvang van de eerste tewerkstelling een raamovereenkomst die ten minste de volgende vermeldingen bevat :
a) de identiteit van de partijen;
b) de wijze waarop en de voorafgaande termijn waarbinnen de flexi-jobarbeidsovereenkomst door de werkgever aan de werknemer moet worden voorgesteld;
c) een beknopte beschrijving van de uit te oefenen functie(s);
d)[1 het basisloon als bedoeld in artikel 3, 2° met inachtneming van het minimum zoals bepaald bij artikel 5;]1
e) de tekst van artikel 4, § 1.
Bij ontstentenis van een raamovereenkomst die voldoet aan de bepalingen van het eerste lid, kan de arbeidsovereenkomst die in dat kader wordt gesloten niet worden beschouwd als een flexi-jobarbeidsovereenkomst.
----------
(1)<W 2015-12-26/03, art. 3, 002; Inwerkingtreding : 01-12-2015>
```

### fod-waso-flexi-job-contract p-fc929c8e20320e1c90ae2658 (context by lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Welke afwijkende bepalingen zijn van toepassing in het arbeidsrecht?
In het kader van een flexi-job moeten twee overeenkomsten gesloten worden: een voorafgaandelijke raamovereenkomst en een flexi-jobarbeidsovereenkomst. Na het sluiten van de raamovereenkomst wordt een flexi-jobarbeidsovereenkomst gesloten voor elke tewerkstelling van de werknemer.
```

### fod-waso-flexi-job-contract p-86dc2c61b0175bf32a27557a (cited by lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Raamovereenkomst
Een raamovereenkomst moet gesloten worden tussen de werkgever en de werknemer voor de aanvang van de eerste tewerkstelling.
Deze overeenkomst moet schriftelijk worden vastgesteld en bepaalde vermeldingen bevatten:
de identiteit van de partijen;
de wijze waarop en de termijn waarbinnen de flexi-jobovereenkomst door de werkgever aan de werknemer moet worden voorgesteld;
een beknopte beschrijving van de uit te oefenen functie(s);
het basisloon;
de tekst van artikel 4, § 1, van de voormelde wet 16 november 2015, namelijk het artikel gewijd aan de voorwaarde van een tewerkstelling van 4/5 gedurende het referentiekwartaal, tenzij de flexi-jobwerknemer gepensioneerd is.
Wanneer de werknemer een uitzendkracht is, moet deze raamovereenkomst niet worden opgemaakt. In dat geval worden de hierboven opgesomde vermeldingen opgenomen in de arbeidsovereenkomst voor uitzendarbeid.
Bij ontstentenis van een raamovereenkomst die voldoet aan voormelde bepalingen, kan de arbeidsovereenkomst die wordt gesloten niet worden beschouwd als een flexi-jobarbeidsovereenkomst.
```

### fod-waso-flexi-job-contract p-744127048429e5d3882dfe63 (cited by lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Flexi-jobarbeidsovereenkomst
Een flexi-jobarbeidsovereenkomst wordt tussen de werkgever en de flexi-jobwerknemer gesloten voor een bepaalde tijd of voor een duidelijk omschreven werk.
Deze arbeidsovereenkomst valt onder de toepassing van het algemeen arbeidsrecht, behalve voor wat betreft de hieronder toegelichte wettelijke afwijkingen.
Zo kan de flexi-jobarbeidsovereenkomst niet enkel schriftelijk gesloten worden maar ook mondeling.
Daarnaast gelden bepaalde uitzonderingen wanneer de flexi-jobwerknemer met een variabel deeltijds werkrooster werkt. In dit geval:
is het toezicht op de afwijkingen op het normale werkrooster van de deeltijdse werknemers niet van toepassing (art. 160 tot 169 van de programmawet van 22 december 1989);
is het verbod arbeid te doen of te laten verrichten buiten de arbeidstijd zoals bedoeld in artikel 38bis van de arbeidswet van 16 maart 1971, niet van toepassing.
De raamovereenkomst en de flexi-jobarbeidsovereenkomst moeten worden bijgehouden door de werkgever op de plaats van de tewerkstelling van de flexi-jobwerknemer.
```

### flexi-job-act-2015-11-16 p-aceca4e3bcc3b0310979d3a3 (context by lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Nieuw beleid [1 ...]1
----------
(1)<W 2017-12-25/01, art. 32, 005; Inwerkingtreding : 01-01-2018>
Afdeling 1. - Toepassingsgebied en definities
```

### flexi-job-act-2015-11-16 p-c1e140d997c865da3fc9c4f9 (cited by lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d; excerpt; retrieve the complete passage with source.passages)

```text
Art. 2.[1 § 1. Dit hoofdstuk is van toepassing op werknemers en werkgevers die onderworpen zijn aan de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, met uitzondering van artikel 1ter, behoudens gehele of gedeeltelijke uitsluiting zoals bepaald in dit artikel.
§ 2. Voor wat de in paragraaf 1 bedoelde werknemers en werkgevers betreft die ressorteren onder de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, kunnen de sociale partners overeenkomen om flexi-job tewerkstelling geheel of gedeeltelijk uit te sluiten of geheel of gedeeltelijk opnieuw toe te laten.
De gehele of gedeeltelijke uitsluiting of toelating gebeurt bij in Ministerraad overlegd koninklijk besluit op unanieme vraag van het bevoegde paritair comité of subcomité en op voorwaarde dat de sociale partners hierover een collectieve arbeidsovereenkomst hebben afgesloten op het niveau van het paritair comité of subcomité.
§ 3. Voor wat de in paragraaf 1 bedoelde werknemers en werkgevers betreft die opgenomen zijn in artikel 1, § 1 en § 3, 1°, van de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel of in de wet van 21 maart 1991 betreffende de hervorming van sommige economische overheidsbedrijven, kunnen de bevoegde ministers van de federale of gefedereerde entiteiten vragen om flexi-job tewerkstelling geheel of gedeeltelijk uit te sluiten of geheel of gedeeltelijk opnieuw toe te laten.
De gehele of gedeeltelijke uitsluiting of toelating gebeurt bi
[... 2902 characters]
en van een gehele bedrijfstak, van een deel van een bedrijfstak of van een proportioneel deel van het totale arbeidsvolume bij een werkgever binnen de bedrijfstak.
§ 7. In alle gevallen worden de artistieke, artistiek-technische en artistiek-ondersteunende functies die activiteiten omvatten zoals bepaald bij de wet van 16 december 2022 tot oprichting van de Kunstwerkcommissie en tot verbetering van de sociale bescherming van kunstwerkers uitgesloten van de flexi-jobs.
§ 8. Het geheel of gedeeltelijk uitsluiten of het geheel of gedeeltelijke opnieuw toelaten van bedrijfstakken voldoet steeds aan de volgende voorwaarden:
1° de afbakening gebeurt op basis van door de Rijksdienst voor sociale zekerheid controleerbare gegevens, zoals:
a) het paritair comité of subcomité;
b) de hoofdactiviteiten die beantwoorden aan de omschrijving van NACE-codes;
c) de ondernemingen van een bedrijfstak waarvoor een Fonds voor Bestaanszekerheid bevoegd is en waarvoor de Rijksdienst voor sociale zekerheid een bijdrage int op basis van artikel 7 van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid;
d) andere criteria die in onderling akkoord afgesproken worden met de Rijksdienst voor sociale zekerheid;
2° een koninklijk besluit bepaalt de datum van inwerkingtreding van de toelating of uitsluiting telkens op 1 januari van het volgende kalenderjaar;
3° het koninklijk besluit groepeert alle toelatingen en uitsluitingen die het volgende kalenderjaar in werking treden.]1
----------
(1)<W 2026-06-28/03, art. 5, 019; Inwerkingtreding : 01-07-2026>
```

### flexi-job-act-2015-11-16 p-c900990aa62751af051ab281 (context by lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Art. 3.Voor de toepassing van dit hoofdstuk en zijn uitvoeringsbesluiten wordt verstaan onder:
1° flexi-job: de tewerkstelling in het kader van een raamovereenkomst als bedoeld in artikel 6 of een overeenkomst als bedoeld in artikel 7;
2° [1 flexiloon : het basisloon, zijnde een nettoloon ter vergoeding van een prestatie geleverd in het kader van een flexi-job als bedoeld in de bepaling onder 1°, aangevuld met alle vergoedingen, premies en voordelen van welke aard ook die door de werkgever toegekend worden ter vergoeding van diezelfde prestatie, en waarop overeenkomstig artikel 14, § 2, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en artikel 23, tweede lid, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers en hun uitvoeringsbepalingen, sociale bijdragen verschuldigd zijn.]1
3° flexi-jobwerknemer: een werknemer tewerkgesteld met een flexi-jobarbeidsovereenkomst in het kader van een raamovereenkomst als bedoeld in artikel 6 of een overeenkomst als bedoeld in artikel 7;
4° flexi-jobarbeidsovereenkomst: de arbeidsovereenkomst, onderworpen aan de regels van afdeling 3, en die wordt gesloten tussen een werkgever en een werknemer die voldoet aan de voorwaarden bepaald bij artikel 4.
Wordt gelijkgesteld met een flexi-jobarbeidsovereenkomst, de overeenkomst gesloten, onder dezelfde voorwaarden, tussen een uitzendkantoor en een uitzendkracht, op voorwaarde dat de activiteit van de gebruiker ressorteert [2 onder een van de paritaire comités bedoeld in artikel 2, eerste lid, of onder het Waarborg- en Sociaal Fonds als bedoeld in artikel 2, tweede lid]2;
5° [3 overuur in de horecasector: ieder overuur bedoeld in artikel 25bis van de arbeidswet van 16 maart 1971 gepresteerd bij de werkgever of, in geval van uitzendarbeid, bij de gebruiker van wie de activiteit ressorteert onder het Paritair Comité voor het hotelbedrijf (PC 302), die in elke plaats van uitbating gebruik maakt van het geregistreerd kassasysteem als bedoeld in het koninklijk besluit van 30 december 2009 tot het bepalen van de definitie en de voorwaarden waaraan een geregistreerd kassasysteem in de horecasector moet voldoen, en die dit kassasysteem overeenkomstig dat besluit heeft aangegeven bij de belastingadministratie en ieder overuur bedoeld in artikel 26bis, § 2bis, van de arbeidswet van 16 maart 1971 gepresteerd bij een werkgever die ressorteert onder het Paritair Comité voor het hotelbedrijf of onder het Paritair Comité voor de uitzendarbeid indien de gebruiker ressorteert onder het Paritair Comité voor het hotelbedrijf, voor een totaal van 360 uren die met toepassing van deze of een van deze artikelen worden gepresteerd en voor zover er sprake is van een voltijdse tewerkstelling;]3
6° flexivakantiegeld: het vakantiegeld verschuldigd voor een prestatie geleverd in het kader van een flexi-job als bedoeld in de bepaling onder 1°.
[2 7° : gepensioneerde : de persoon die een pensioen geniet, als bedoeld in artikel 68, § 1, eerste lid, a) [4 ...]4, van de wet van 30 maart 1994 houdende sociale bepalingen, met uitzondering van de overgangsuitkering.]2
----------
(1)<W 2015-12-26/03, art. 90, 002; Inwerkingtreding : 01-12-2015>
(2)<W 2017-12-25/01, art. 34, 005; Inwerkingtreding : 01-01-2018>
(3)<W 2018-01-15/02, art. 48, 007; Inwerkingtreding : 15-02-2018>
(4)<W 2023-12-22/06, art. 157, 014; Inwerkingtreding : 01-01-2023>
Afdeling 2. - Voorwaarden [1 voor de uitoefening van een flexi-job]1
----------
(1)<W 2017-12-25/01, art. 35, 005; Inwerkingtreding : 01-01-2018>
```

### flexi-job-amendment-act-2026-06-28 p-e8c2c4c81462d74c4d919076 (context by lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Art. 16. De bezoldigingen betaald of toegekend voor prestaties die vóór 1 juli 2026 worden geleverd in uitvoering van een flexi-jobarbeidsovereenkomst, blijven onderworpen aan artikel 38, § 1, eerste lid, 29°, en § 5/1, van het Wetboek van de inkomstenbelastingen 1992, zoals van toepassing vóór 1 juli 2026.
HOOFDSTUK 8. - Inwerkingtreding
```

### flexi-job-amendment-act-2026-06-28 p-0b37c0551110c6976e84df86 (cited by lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Art. 17. Deze wet treedt in werking op 1 juli 2026.
```

### flexi-job-amendment-act-2026-06-28 p-333f981a6e34e58d16610be5 (context by lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken. - 56K1526/009 Integraal Verslag : 17 juni 2026
```

### pc124-cao-2026-10-15-flexi-jobs p-6f96d149865dec9f0607a729 (context by lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Artikel 3. Een flexi-job tewerkstelling als Article 3. L'occupation dans le cadre d'un flexi-
arbeider door een onderneming bedoeld in job en tant qu'ouvrier par une entreprise visée à
```

### pc124-cao-2026-10-15-flexi-jobs p-7298866a6eadbe7abb337dc1 (cited by lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
artikel 1 is uitgesloten voor het uitvoeren op een l'article 1er est exclue pour effectuer, sur un
tijdelijke of mobiele bouwplaats van chantier temporaire ou mobile, des travaux liés
werkzaamheden met betrekking tot het à la réalisation de l'ouvrage, tels que visés à
realiseren van het bouwwerk, zoals bedoeld in l'article 50bis de l'arrêté royal du 25 janvier 2001
```

### pc124-cao-2026-10-15-flexi-jobs p-fd31282f00801ccb013ac038 (cited by lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
artikel 50bis van het koninklijk besluit van 25 concernant les chantiers temporaires ou
januari 2001 betreffende de tijdelijke of mobiele mobiles, et pour lesquels l'employeur est tenu
bouwplaatsen, en waarvoor de werkgever de fournir une formation de base en sécurité.
gehouden is een basisveiligheidsopleiding te
verstrekken.
De uitsluiting bedoeld in het vorig lid impliceert L'exclusion visée à l'alinéa précédent implique
dat voor alle andere activiteiten de que, pour toutes les autres activités, les
ondernemingen bedoeld in artikel 1 flexi-job entreprises visées à l'article 1er peuvent
overeenkomsten kunnen afsluiten in conclure des contrats flexi-job conformément à
overeenstemming met de voormelde wet van 16 la loi précitée du 16 novembre 2015.
november 2015.
```

### pc124-cao-2026-10-15-flexi-jobs p-3b75581616381826aee85d26 (context by lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Artikel 4. In afwijking op de uitsluiting bepaald in Article 4. Par dérogation à l'exclusion prévue à
```

### pc124-cao-2026-10-15-flexi-jobs p-8b0f6ed37977fcfbed76c1f2 (cited by lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
artikel 3, 1e lid mogen gepensioneerden onder l'article 3, alinéa 1er, les pensionnés peuvent,
bepaalde voorwaarden wel met een flexi-job sous certaines conditions, être engagés sous
overeenkomst worden aangeworven door een contrat flexi-job par une entreprise visée à
onderneming bedoeld in artikel 1 voor de in l'article 1er pour les travaux visés à l'article 3,
```

### pc124-cao-2026-10-15-flexi-jobs p-d4e3db47c08c1d863046aa36 (cited by lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
artikel 3, 1 e lid bedoelde werkzaamheden: alinéa 1er:
Om een flexi-job overeenkomst te kunnen Pour pouvoir conclure un contrat flexi-job pour
aangaan voor de in artikel 3, 1e lid bedoelde les travaux visés à l'article 3, alinéa 1er, le
werkzaamheden moet de gepensioneerde pensionné doit satisfaire aux conditions
voldoen aan de voorwaarden betreffende de relatives à la formation de base en sécurité
basisveiligheidsopleiding zoals bepaald in prévues à l'article 50bis de l'arrêté royal du 25
```

### pc124-cao-2026-10-15-flexi-jobs p-9e5fd1d257cf07c94ef1355c (context by lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
artikel 50bis van het koninklijk besluit van 25 janvier 2001 concernant les chantiers
januari 2001 betreffende de tijdelijke of mobiele temporaires ou mobiles.
bouwplaatsen.
Onder gepensioneerden worden zowel diegene Par pensionnés, il y a lieu d'entendre tant les
die het wettelijk pensioen als diegene die een personnes bénéficiant de la pension légale que
vervroegd pensioen genieten bedoeld. celles bénéficiant d'une pension anticipée.
CAO flexi-jobs -15/10/2026 — CCT flexi-jobs - 2
Verantwoording van de uitsluitingscriteria en het Justification des critères d'exclusion et de la
onderscheid distinction
De ondertekenende partijen wensen de Les parties signataires souhaitent motiver
gedeeltelijke uitsluiting en het onderscheid dat l'exclusion partielle et la distinction opérée à cet
daarbij gemaakt wordt als volgt te motiveren: égard comme suit :
De ondertekenende partijen wensen flexi-jobs Les parties signataires souhaitent exclure en
voor het uitvoeren van werkzaamheden op premier lieu les flexi-jobs pour effectuer des
tijdelijke of mobiele bouwplaatsen in de eerste travaux sur des chantiers temporaires ou
plaats uit te sluiten om redenen die te maken mobiles pour des raisons liées à la sécurité et au
hebben met de veiligheid en het welzijn van de bien-être des travailleurs. Travailler en sécurité
werknemers. Veilig werken op bouwplaatsen en sur les chantiers et éviter les accidents du travail
het vermijden van arbeidsongevallen is de constitue la priorité absolue des parties
absolute topprioriteit voor de ondertekenende signataires. Le caractère temporaire et
```

### pc124-cao-2026-10-15-flexi-jobs p-b8fbfff853629a0e54116226 (context by lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d, lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Artikel 7. In de ondernemingen met een Article 7. Dans les entreprises disposant d'une
syndicale afvaardiging, wordt deze afvaardiging délégation syndicale, cette délégation est
geïnformeerd over het inzetten van flexi-jobs in informée du recours aux flexi-jobs dans
de onderneming. l'entreprise.
Hoofdstuk 4 - Geldigheidsduur Chapitre 4- Durée de validité
```

### pc124-cao-2026-10-15-flexi-jobs p-43803c41e23c3814476710f5 (cited by lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d, lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Artikel 8. Deze collectieve arbeidsovereen­ Article 8. Cette convention collective de travail
komst wordt gesloten voor een bepaalde duur. est conclue pour une durée déterminée. Elle
Ze treedt in werking op 1juli 2026 en verstrijkt op entre en vigueur le 1er juillet 2026 et expire le 30
30juni 2027. juin 2027.
Zij kan voor het verstrijken van de Elle peut toutefois être dénoncée par l'une des
geldigheidsduur evenwel door één der partijen parties avant l'expiration de sa durée de validité,
worden opgezegd met in achtneming van een moyennant le respect d'un délai de préavis d'un
opzeggingstermijn van één maand. De opzegging mois. La dénonciation est notifiée par lettre
wordt betekend bij aangetekend schrijven, recommandée adressée au Président de la
gericht aan de Voorzitter van het Paritair Comité Commission paritaire de la Construction.
voor het Bouwbedrijf.
De ondertekenende partijen evalueren uiterlijk Les parties signataires évaluent au plus tard au
in de maand mei 2027 de toepassing van deze cours du mois de mai 2027 l'application de cette
collectieve arbeidsovereenkomst met het oog convention collective de travail en vue de
op het sluiten van een nieuwe collectieve conclure une nouvelle convention collective de
arbeidsovereenkomst ten einde de in deze travail afin de confirmer, d'adapter ou de
overeenkomst bepaalde uitsluitingen te supprimer les exclusions prévues par la
bevestigen, aan te passen of op te heffen. présente convention.
Bij gebrek aan een nieuwe collectieve À défaut d'une nouvelle convention collective de
arbeidsovereenkomst komen de in deze travail, les exclusions prévues par la présente
```

### pc124-cao-2026-10-15-flexi-jobs p-f1240f4a203a0decb3b246ad (context by lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d, lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
overeenkomst bepaalde uitsluitingen in elk convention cessent en tout état de cause de
gevalte vervallen. produire leurs effets.
```

### pc124-cao-2026-10-15-flexi-jobs p-e94e3231a2fd2049aec1685c (cited by lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d, lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Artikel 9. Deze collectieve arbeidsovereen­ Article 9. La présente convention collective de
komst vervangt de collectieve arbeidsovereen­ travail remplace la convention collective de
komst van 16juli 2026 betreffende de flexi-jobs travail du 16 juillet 2026 relative aux flexi-jobs
(registratienummer: 201194/CO/1240000). (numéro d'enregistrement : 201194/CO/
1240000).
CAO flexi-jobs -15/10/2026 — CCT flexi-jobs - 5
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d, lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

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

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d, lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d, lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### fod-waso-flexi-job-contract p-1d76f262cc08fadc971732e4 (context by lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Op welke verloning heeft de flexi-jobwerknemer recht?
De werknemer heeft recht op een flexiloon en een flexivakantiegeld (ten belope van 7,67% van het flexiloon) dat samen met het flexiloon wordt uitbetaald.
Het flexiloon bestaat uit een basisloon (uurloon) ter vergoeding van de prestatie geleverd in het kader van de flexi-job, aangevuld met alle vergoedingen, premies en voordelen van welke aard ook die door de werkgever toegekend worden ter vergoeding van diezelfde prestatie en waarop overeenkomstig de regelgeving inzake sociale zekerheid normale sociale bijdragen verschuldigd zijn.
Flexi-jobwerknemers hebben, behoudens andersluidende bepalingen, op dezelfde wijze als andere werknemers recht op vergoedingen, premies en voordelen, ten minste voor zover zij voldoen aan de voorwaarden gesteld door de rechtsbron die deze vergoedingen, premies en voordelen toekent.
Het flexiloon is onderworpen aan de volgende loongrenzen.
```

### labour-act-2026-05-18 p-c1973d30ccdf5090c9c3b93a (context by lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Art. 7. In artikel 7octies van de wet van 20 juli 2001 tot bevordering van buurtdiensten en -banen, ingevoegd bij de wet van 22 december 2003 en vervangen bij de wet van 22 december 2008, worden de volgende wijzigingen aangebracht:
1° in het tweede lid wordt de zin "Er kan worden afgeweken van de verplichting om een arbeidsovereenkomst voor deeltijdse arbeid te sluiten met een wekelijkse arbeidsduur van ten minste een derde van de wekelijkse arbeidsduur van de voltijds tewerkgestelde werknemer zoals bepaald in artikel 11bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten." opgeheven;
2° in het derde lid worden de woorden "zoals bepaald in artikel 11bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten" opgeheven.
```

### labour-act-2026-05-18 p-d8ee8cb71926dcacf922c9ab (cited by lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Art. 8. In artikel 1, eerste lid van het koninklijk besluit van 21 december 1992 betreffende de afwijkingen van de minimale wekelijkse arbeidsduur van de deeltijds tewerkgestelde werknemers vastgesteld bij artikel 11bis van 3 juli 1978 betreffende de arbeidsovereenkomsten, gewijzigd bij het koninklijk besluit van 23 september 2022, worden in de inleidende zin de woorden "op een derde van de wekelijkse arbeidsduur van de voltijds tewerkgestelde werknemers" opgeheven.
```

### labour-act-2026-05-18 p-1716dd217ba265e7c67b0859 (context by lk-ba3844cf-21ed-4b5c-a91a-1e3f9d1da61d)

```text
Art. 9. Bij besluit vastgesteld na overleg in de Ministerraad kan de Koning de bij artikel 8 gewijzigde bepaling opheffen, aanvullen, wijzigen of vervangen.
Afdeling 3. - Bevordering van de inzetbaarheid van de ontslagen werknemer bedoeld in artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten
```

### fps-employment-posting-sheet-pc124-en p-5888d9675434a7b370962362 (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d, lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Art. 10. A wage supplement of 10% calculated on the scaled hourly wage is awarded for work
performed before 7 a.m. and after 7 p.m.
A wage supplement of 25% is granted for the performances rendered after 10 p.m. and before 6 a.m..
This supplement cannot be combined with a wage supplement as provided in the preceding
paragraph.
2.2.8.4 Meal allowance
Amended by the CLA of 19 March 2026 (199091) (The binding force has been requested.)
```

### fps-employment-posting-sheet-pc124-en p-fa9b2c03d4f202f9baf36b5f (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Art. 11. A meal allowance of EUROS 6,00 is paid each time the working time combined with the
availability time exceeds 9 hours, rest periods not included.
An additional meal allowance of EUROS 3,25 shall be paid, if the working time combined with the
availability time exceeds 11 hours.
2.2.8.5 Final dispositions
Art.17. This CLA comes into effect on 1 July 2006 and is concluded for an indefinite period
JC 124 22
Latest modification: 13/10/2026
2.2.9 Supplement for work within the confines of petrochemical companies in
operation
CLA of 10 May 1990 (25432) (R.D.04/12/1990 – B.OG.29/01/1991)
amended by the CLA of 25 October 2001 (59961) (R.D.22/03/2006 - B.O.G.25/04/2006)
```

### fps-employment-posting-sheet-pc124-en p-e2eec1abb943ba98d0b5dc51 (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Art. 2. Is amended by CLA 59961
indexed wage supplement 0.8060 EUR ( 10/ 2026)
2.2.9.1 Working conditions
```

### cao-deposit-notice-2026-04-23 p-c4ed2da57cb0153f1f146da6 (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287)

```text
- registratienummer : 199087/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- niet van toepassing op :
- Studenten en arbeiders tewerkgesteld in het kader van een flexi-jobarbeidsovereenkomst
- onderwerp : Toekenning van maaltijdcheques en opheffing van de sectorale ecocheques
- opheffing van overeenkomst nummer 181687 van 26/06/2023
- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur
- registratienummer : 199088/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Wijziging van de cao van 12 juni 2014 betreffende de sectorale loonschalen
- wijziging van overeenkomst nummer 123027 van 12/06/2014
- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur
- registratienummer : 199089/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Wijziging van de cao van 12 mei 2022 over de basisveiligheidsopleidingen
- wijziging van overeenkomst nummer 174204 van 12/05/2022
- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur
```

### cao-deposit-notice-2026-04-23 p-6d2c84fc3e7501fffe8a074b (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287)

```text
- registratienummer : 199090/CO/1240000.
PARITAIR COMITE VOOR HET BOUWBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 19/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- toepassingsgebied :
- Ondernemingen die stortklaar beton produceren en/of leveren
- onderwerp : Wijziging van de cao van 22 juni 2006 tot uitwerking van nieuwe arbeidsregelingen voor bepaalde ondernemingen die ressorteren onder het PC voor het bouwbedrijf
- wijziging van overeenkomst nummer 080435 van 22/06/2006
- geldigheidsduur : m.i.v. 01/04/2026, voor onbepaalde duur, behoudens andersluidende bepalingen
- registratienummer : 199091/CO/1240000.
PARITAIR COMITE VOOR HET DRUKKERIJ-, GRAFISCHE KUNST- EN DAGBLADBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 26/02/2026, neergelegd op 24/03/2026 en geregistreerd op 07/04/2026.
- toepassingsgebied :
- ondernemingen die onder de toepassing vallen van de cao van 18/10/2007 (ondernemingen van de dagbladpers)
- onderwerp : Tijdskrediet voor zorgmotieven
- uitvoering van overeenkomst nummer 110211 van 27/06/2012
- geldigheidsduur : van 01/01/2026 tot 31/12/2026, met opzeggingsbeding
- registratienummer : 199092/CO/1300000.
PARITAIR COMITE VOOR TOERISTISCHE ATTRACTIES
Collectieve arbeidsovereenkomst gesloten op 10/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : anciënniteitsverlof
```

### cao-deposit-notice-2026-04-23 p-304f2149250b39257009546a (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287)

```text
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur
- registratienummer : 199093/CO/3330000.
PARITAIR COMITE VOOR TOERISTISCHE ATTRACTIES
Collectieve arbeidsovereenkomst gesloten op 10/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Vorming van de syndicale mandatarissen
- geldigheidsduur : m.i.v. 01/01/2026, voor onbepaalde duur
- registratienummer : 199094/CO/3330000.
PARITAIR COMITE VOOR TOERISTISCHE ATTRACTIES
Collectieve arbeidsovereenkomst gesloten op 10/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Arbeidsduur en arbeidsregelingen
- wijziging van overeenkomst nummer 094391 van 15/06/2009
- geldigheidsduur : m.i.v. 01/03/2026, voor onbepaalde duur
- registratienummer : 199095/CO/3330000.
PARITAIR COMITE VOOR TOERISTISCHE ATTRACTIES
Collectieve arbeidsovereenkomst gesloten op 10/03/2026, neergelegd op 25/03/2026 en geregistreerd op 07/04/2026.
- onderwerp : Vervoer tussen woonplaats en werkplaats
- wijziging van overeenkomst nummer 186595 van 13/02/2024
- geldigheidsduur : m.i.v. 01/03/2026, voor onbepaalde duur
- registratienummer : 199096/CO/3330000.
PARITAIR COMITE VOOR DE BEDIENDEN VAN HET KLEDING- EN CONFECTIEBEDRIJF
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-7dc921eff98d1273d6002fc6 (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Artikel 10. Een loontoeslag van 10 % berekend op Article 10. Un supplément de salaire égal à 10 %
het baremieke uurloon wordt toegekend voor de du taux horaire barémique est accordé pour les
arbeidsprestaties verricht voor 7 uur 's morgens en prestations effectuées avant 7 heures le matin et
na 19 uur's avonds. après 19 heures le soir.
Een loontoeslag van 25 % wordt toegekend voor Un supplément de salaire égal à 25 % est accordé
de prestaties verricht na 22 uur 's avonds en voor pour les prestations effectuées après 22 heures le
6 uur 's morgens. Deze toeslag is niet soir et avant 6 heures le matin. Ce supplément ne
cumuleerbaar met de loonstoeslag zoals voorzien peut être cumulé avec le supplément de salaire
in de vorige lid. visé à l'alinéa précédant.
Hoofdstuk 6 - Maaltijdvergoeding Chapitre 6 - Indemnité de repas
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-4b47f5b037d39ffd79706ea4 (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Artikel 11. Een maaltijdvergoeding van Eur 5,5 Article 11. Une indemnité de repas d'un montant
wordt uitbetaald telkens de arbeidstijd de Eur 5,5 est accordée lorsque le temps de travail
gecumuleerd met de beschikbaarheidtijd de 9 uur cumulé au temps de disponibilité dépasse 9
overschrijdt, rusttijden niet inbegrepen. heures par jour, non compris les temps de repos.
Een bijkomende maaltijdvergoeding van Eur 2,75 Une indemnité complémentaire de repas d'un
wordt uitbetaald, indien de arbeidstijd gecumuleerd montant de Eur 2,75 est accordée lorsque le temps
met de beschikbaarheidtijd de 11 uren overschrijdt. de travail cumulé au temps de disponibilité
CAO 22.06.2006 CCT 22.06.2006
Betoncentrales Centrales à béton
dépasse 11 heures par jour.
Hoofdstuk 7 - Maatregelen inzake Chapitre 7 - Mesures en matière de
opleiding en veiligheid formation et sécurité
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-4d730d0e1f06e8184c319173 (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287)

```text
Artikel 12. In het Fonds voor Vakopleiding wordt in Article 12. Un groupe de travail est institué au sein
de schoot van de sectie "algemene aanneming" du Fonds de Formation professionnelle de la
een werkgroep opgericht. Construction au sein de la section "entreprise
générale".
Deze werkgroep, waarvan de samenstelling en de
Ce groupe de travail, dont la composition et les
werkingsmodaliteiten vastgesteld worden door de
modalités de fonctionnement sont définies par le
Raad van Bestuur van het Fonds voor
Conseil d'administration du Fonds de Formation
vakopleiding, heeft in het bijzonder volgende
professionnelle de la Construction, a notamment
opdrachten:
pour tâches :
opstelling van een opleidingsprogramma;
l'établissement d'un programme de formation ;
opstelling van een specifieke
l'établissement d'une formation spécifique à la
veiligheidsopleiding (NAVB);
sécurité (avec le concours du CNAC) ;
```

### pc124-cao-2026-03-19-ready-mixed-amendment p-fd76cd7cb0360c900aedb733 (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
2° de werkgevers die de arbeiders en 2° aux employeurs qui occupent des ouvriers et
arbeidsters bedoeld onder 1° tewerkstellen. ouvrières visés au 1°.
Artil<el 2. Deze collectieve arbeidsovereen- Article 2. Cette convention collective de travail
komst heeft tot doel de collectieve arbeids- a pour objet de modifier la convention
overeenkomst van 22 juni 2006 tot uitwerking collective de travail du 22 juin 2006 relative à la
van nieuwe arbeidsregelingen in de onder- mise en œuvre de nouveaux régimes de travail
nemingen bedoeld in artikel 1 (registratie- dans les entreprises visées à l'article 1er (n°
nummer 80435/CO/124) zoals reeds gewijzigd d'enregistrement 80435/CO/124), telle que
door de collectieve arbeidsovereenl<omst van déjà modifiée par la convention collective de
s oktober 2009 (registratienummer 96323/ travail du 8 octobre 2009 (n" d'enregistrement
CO/124) te wijzigen. 96323/CO/124).
Zij is gesloten in uitvoering van de bepalingen Elle est conclue en exécution des dispositions
van de wet van 17 maart 1987 en de collectieve de la loi du 17 mars 1987 et de la convention
arbeidsovereenkomst nr. 42 van 2 juni 1987 collective de travail n° 42 du 2 juin 1987
betreffende de invoering van nieuwe relatives à l'instauration de nouveaux régimes
arbeidsregelingen in de ondernemingen. de travail dans les entreprises.
Nieuwe arbeidsregelingen betoncentrales - CAO - 19/03/2026 - CCT - Nouveaux régimes de travail centrales à béton - 1
Hoofdstul< 2 - Wijzigende bepalingen Chapitre 2 - Dispositions modificatives
Artlkel 3. Vanaf 1 april 2026 worden de Article3.Apartirdu 1eravril2026, les montants
bedragen bepaald in artil<el 11 van de définis à l'article 11 de la convention collective
```

### pc124-cao-2026-03-19-ready-mixed-amendment p-a8b019ec8bb31274bada1a60 (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
bovengenoemde collectieve arbeidsovereen- de travail du 22 juin 2006 précitée sont
I<omst van 22 juni 2006 verhoogd met € 0,50. augmentés de 0,50 €. A cette fin, l'article 11 est
Daartoe wordt artil<el 11 vervangen door de remplacé par la disposition suivante:
volgende bepaling:
"Artikel11. Een maaltijdvergoeding van € 6,00 "Article 11. Une indemnité de repas d'un
wordt uitbetaald tell<ens de arbeidstijd montant de 6,00 € est accordée lorsque le
gecumuleerd met de beschil<baarheidstijd de 9 temps de travail cumulé au temps de
uur overschrijdt, rusttijden niet inbegrepen. disponibilité dépasse 9 heures par jour, non
compris les temps de repos.
Een bijl<omende maaltijdvergoeding van € 3,25 Une indemnité complémentaire de repas d'un
wordt uitbetaald, indien de arbeidstijd montant de 3,25 € est accordée lorsque le
gecumuleerd met de beschil<baarheidstijd de temps de travail cumulé au temps de
11 uur overschrijdt." disponibilité dépasse 11 heures par jour."
```

### pc124-cao-2026-03-19-ready-mixed-amendment p-aa493a0d36f8041619027106 (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Artikel 4. Vanaf 1 april 2027 worden de Article 4. A partir du 1er avril 2027, les montants
bedragen bepaald in artil<el 11 van de définis à l'article 11 de la CCT du 22 juin 2006
bovengenoemde cao van 22 juni 2006 verhoogd précitée sont augmentés de 0,50 €. A cette fin,
met € 0,50. Daartoe wordt artil<el 11 vervangen l'article 11 est remplacé par la disposition
door de volgende bepaling: suivante:
"Artikel11. Een maaltijdvergoeding van € 6,50 "Article 11. Une indemnité de repas d'un
wordt uitbetaald tell<ens de arbeidstijd montant de 6,50 € est accordée lorsque le
gecumuleerd met de beschil<baarheidstijd de 9 temps de travail cumulé au temps de
uur overschrijdt, rusttijden niet inbegrepen. disponibilité dépasse 9 heures par jour, non
compris les temps de repos.
Een bijl<omende maaltijdvergoeding van € 3,75 Une indemnité complémentaire de repas d'un
wordt uitbetaald, indien de arbeidstijd montant de 3,75 € est accordée lorsque le
gecumuleerd met de beschil<baarheidstijd de temps de travail cumulé au temps de
11 uur overschrijdt." disponibilité dépasse 11 heures par jour."
Hootdstuk 3 - Slotbepalingen Chapitre 3 - Dispositions finales
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-cccc1acf11550cebf4167fb7 (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Art. 10. Een loontoeslag van 10 pct. berekend op het baremieke Art. 10. Un supplément de salaire égal à 10 p.c. du taux horaire
uurloon wordt toegekend voor de arbeidsprestaties verricht voor 7 uur barémique est accordé pour les prestations effectuées avant 7 heures le
’s morgens en na 19 uur ’s avonds. matin et après 19 heures le soir.
Een loontoeslag van 25 pct. wordt toegekend voor de prestaties Un supplément de salaire égal à 25 p.c. est accordé pour les
verricht na 22 uur ’s avonds en voor 6 uur ’s morgens. Deze toeslag is prestations effectuées après 22 heures le soir et avant 6 heures le matin.
niet cumuleerbaar met de loonstoeslag zoals voorzien in de vorige lid. Ce supplément ne peut être cumulé avec le supplément de salaire visé
à l’alinéa précédant.
HOOFDSTUK VI. — Maaltijdvergoeding CHAPITRE VI. — Indemnité de repas
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-6780e0cfdd15b51e9c38671c (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Art. 11. Een maaltijdvergoeding van 5,5 EUR wordt uitbetaald Art. 11. Une indemnité de repas d’un montant de 5,5 EUR est
telkens de arbeidstijd gecumuleerd met de beschikbaarheidstijd de 9 accordée lorsque le temps de travail cumulé au temps de disponibilité
uur overschrijdt, rusttijden niet inbegrepen. dépasse 9 heures par jour, non compris les temps de repos.
Een bijkomende maaltijdvergoeding van 2,75 EUR wordt uitbetaald, Une indemnité complémentaire de repas d’un montant de 2,75 EUR
indien de arbeidstijd gecumuleerd met de beschikbaarheidtijd de est accordée lorsque le temps de travail cumulé au temps de
11 uren overschrijdt. disponibilité dépasse 11 heures par jour.
HOOFDSTUK VII. — Maatregelen inzake opleiding en veiligheid CHAPITRE VII. — Mesures en matière de formation et sécurité
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-6b426d513abefead95579bc7 (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287)

```text
Art. 12. In het ″Fonds voor vakopleiding″ wordt in de schoot van de Art. 12. Un groupe de travail est institué au sein du ″Fonds de
sectie ″algemene aanneming″ een werkgroep opgericht. formation professionnelle de la construction″ au sein de la section
″entreprise générale″.
Deze werkgroep, waarvan de samenstelling en de werkingsmodali- Ce groupe de travail, dont la composition et les modalités de
teiten vastgesteld worden door de raad van bestuur van het ″Fonds fonctionnement sont définies par le conseil d’administration du ″Fonds
voor vakopleiding″, heeft in het bijzonder volgende opdrachten : de formation professionnelle de la construction″, a notamment pour
tâches :
- opstelling van een opleidingsprogramma; - l’établissement d’un programme de formation;
- opstelling van een specifieke veiligheidsopleiding (NAVB); - l’établissement d’une formation spécifique à la sécurité (avec le
concours du CNAC);
- instelling van een bekwaamheidsattest. - l’instauration d’une attestation de compétence.
BELGISCH STAATSBLAD — 03.07.2008 − Ed. 4 — MONITEUR BELGE 35499
```

### collective-agreements-act-1968 p-7e368a41bca44b22b1a24544 (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287)

```text
Art. 25. Van een in een paritair orgaan gesloten overeenkomst wordt het onderwerp, de datum, de duur, de werkingssfeer en de plaats van neerlegging bekendgemaakt door een bericht in het Belgisch Staatsblad.
Wordt eveneens door een bericht in het Belgisch Staatsblad bekendgemaakt, de opzegging van een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding.
```

### collective-agreements-act-1968 p-a697d61c3b1144682431b98f (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287)

```text
Art. 26. Van een in een paritair orgaan gesloten overeenkomst zijn de bedingen die verband houden met de individuele betrekkingen tussen werkgever en werknemer, bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde die behoren tot het ressort van het paritair orgaan en voor zover zijvallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald, tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen.
Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid.
(De in het paritair orgaan gesloten overeenkomst is niet vatbaar voor vernietiging door de Raad van State, afdeling administratie, als bedoeld in artikel 14, eerste lid, van de op 12 januari 1973 gecoördineerde wetten op de Raad van State.) <W 1991-07-20/31, art. 107, 004; Inwerkingtreding : 1991-08-11>
```

### collective-agreements-act-1968 p-37886b99f618efb80ac3e3f7 (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287)

```text
Art. 27.[1 Bij overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37 blijven de daarin gesloten overeenkomsten bindend voor de werkgevers en werknemers die vóór die overgang eronder vielen, totdat het paritair comité of subcomité waaronder zij na die overgang ressorteren, de toepassing van de in zijn schoot geldende overeenkomsten op die werkgevers en werknemers heeft geregeld.
Voor de toepassing van het eerste lid wordt bedoeld met:
"overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37": de overgang naar een ander paritair comité of subcomité ingevolge de wijziging van de werkingssfeer van een paritair comité of subcomité of ingevolge de oprichting of de opheffing van een paritair comité of subcomité.
Het eerste lid is eveneens van toepassing op de werkgevers en de werknemers waarvan de overgang van een paritair comité of van een paritair subcomité naar een ander paritair comité of paritair subcomité heeft plaatsgevonden tussen 15 februari 2018 en 31 december 2022.]1
----------
(1)<W 2022-12-26/27, art. 4, 034; Inwerkingtreding : 01-01-2023>
AFDELING V. _ ALGEMEEN VERBINDEND VERKLARING.
```

### collective-agreements-act-1968 p-3c6444b488166fbcc6140a58 (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287)

```text
Art. 50/2.
<Opgeheven bij W 2013-07-12/05, art. 3, 027; Inwerkingtreding : 01-07-2013>
HOOFDSTUK IV. _ BRONNEN VAN DE VERBINTENISSEN IN DE ARBEIDSBETREKKINGEN TUSSEN WERKGEVERS EN WERKNEMERS.
```

### collective-agreements-act-1968 p-920f95048c6992602c4a3b16 (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287)

```text
Art. 51. De hiërarchie van de bronnen der verbintenissen in de arbeidsbetrekkingen tussen werkgevers en werknemers is als volgt vastgesteld :
1. de dwingende bepalingen van de wet;
2. de algemeen verbindend verklaarde collectieve arbeidsovereenkomsten in volgende orde :
a) de overeenkomsten gesloten in de Nationale Arbeidsraad;
b) de overeenkomsten gesloten in een paritair comité;
c) de overeenkomsten gesloten in een paritair subcomité;
3. de niet algemeen verbindend verklaarde collectieve arbeidsovereenkomsten, wanneer de werkgever de overeenkomst ondertekend heeft of aangesloten is bij een organisatie die deze overeenkomsten heeft ondertekend, in volgende orde :
a) de overeenkomsten gesloten in de Nationale Arbeidsraad;
b) de overeenkomsten gesloten in een paritair comité;
c) de overeenkomsten gesloten in een paritair subcomité;
d) de overeenkomsten gesloten buiten een paritair orgaan;
4. de geschreven individuele overeenkomst;
5. de niet algemeen verbindend verklaarde collectieve arbeidsovereenkomst, gesloten in een paritair orgaan, wanneer de werkgever, hoewel hij de overeenkomst niet ondertekend heeft of niet aangesloten is bij een organisatie die deze heeft ondertekend, behoort tot het ressort van het paritair orgaan waarin de overeenkomst is gesloten;
6. het arbeidsreglement;
7. de aanvullende bepalingen van de wet;
8. de mondelinge individuele overeenkomst;
9. het gebruik.
```

### collective-agreements-act-1968 p-2f84901b25f47bcff4ec264d (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287)

```text
Art. 51/1. [1 § 1. Voor de toepassing van dit artikel wordt verstaan onder:
1° Paritair comité: paritair comité of paritair subcomité:
2° Het oude paritair comité: het paritair comité of paritair subcomité waartoe de werkgevers en werknemers behoren voor deze wijzigingen;
3° Het nieuwe paritair comité: het paritair comité of paritair subcomité waartoe de werkgevers en werknemers behoren na deze wijzigingen;
§ 2. Wanneer de Koning de werkingssfeer van een paritair comité wijzigt of opheft of een paritair comité opricht op basis van de artikelen 35 tot 37, bepaalt hij, op eenparig advies van het oude paritair comité, de koninklijke besluiten inzake de loon- of arbeidsvoorwaarden in de schoot van het oude paritair comité, die van toepassing blijven na deze wijzigingen, alsook de werkgevers en werknemers die aan deze besluiten zijn onderworpen;
§ 3. Bij gebreke aan een eenparig advies van het oude paritair comité, uitgebracht vóór de inwerkingtreding van het op basis van de artikelen 35 tot 37 aangenomen koninklijk besluit, blijven de van het oude naar het nieuwe paritair comité overgegane werkgevers en werknemers onderworpen aan de op basis van de arbeidswetgeving aangenomen koninklijke besluiten tot vaststelling van loon- en arbeidsvoorwaarden binnen het oude paritair comité die op het ogenblik van de overgang op hen van toepassing zijn, totdat deze besluiten worden opgeheven of gewijzigd.]1
----------
(1)<Ingevoegd bij W 2022-12-26/27, art. 5, 034; Inwerkingtreding : 01-01-2023>
HOOFDSTUK V. _ TOEZICHT EN STRAFBEPALINGEN.
AFDELING I. _ TOEZICHT.
```

### fps-employment-posting-sheet-pc124-en p-67c76f2de85f22a2a95fbd7d (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d, lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Art. 5. The overtime allowance is due when working hours exceed 10 hours per day or 1,752 hours
during the period fixed art.4 § 2.
2.2.8.3 Wage Supplement
```

### fps-employment-posting-sheet-pc124-fr p-cf0392686f3f69cf4a84a08d (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Art. 5. Le supplément de salaire pour heures supplémentaires est dû lorsque le temps de travail
dépasse soit 10 heures par jour soit 1 752 heures sur la période définie à l'article 4, § 2.
2.2.8.3 Supplément de salaire
```

### fps-employment-posting-sheet-pc124-fr p-32a0d5a30f5087becd450d16 (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Art. 10. Un supplément de salaire égal à 10% du taux horaire barémique est accordé pour les
prestations effectuées avant 7 heures le matin et après 19 heures le soir.
Un supplément de salaire égal à 25% est accordé pour les prestations effectuées après 22 heures le
soir et avant 6 heures le matin. Ce supplément ne peut être cumulé avec le supplément de salaire visé
à l'alinéa précédent.
2.2.8.4 Indemnité de repas
Modifié par la CCT du 19/03/2026 (199091) (La force obligatoire est demandée.)
```

### fps-employment-posting-sheet-pc124-fr p-35fa68168764e509ddb298c8 (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Art. 11. Une indemnité de repas d'un montant de 6,00 EUR est accordée lorsque le temps de travail
cumulé au temps de disponibilité dépasse 9 heures par jour, non compris les temps de repos.
Une indemnité complémentaire de repas d'un montant de 3,25 EUR est accordée lorsque le temps de
travail cumulé au temps de disponibilité dépasse 11 heures par jour
2.2.8.4.1 Dispositions finales
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-5fcc4da260a6cd6853dee24f (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Artikel 16. Bestaande akkoorden gesloten op net Article 16. Les accords d'entreprise existants qui
niveau van de ondernemingen die globaal ten comportent au moins globalement des dispositions
minste gelijkwaardige bepalingen bevatten als équivalentes à celles de la présente convention
deze geregeld door deze overeenkomst, worden collective de travail ne sont pas modifiés par la
door deze overeenkomst niet gewijzigd. De présente convention. La durée de validité de ces
geldigheidsduur van deze overeenkomsten kan accords d'entreprise peut être prolongée pendant
verlengd worden tijdens de geldigheidsduur zoals la période de validité définie à l'article 17.
bepaald in artikel 17.
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-74bd948084b565bc505d5fc7 (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Artikel 17. Deze collectieve arbeidsovereenkomst Article 17. La présente convention est conclue
wordt gesloten voor een onbepaalde tijd. Zij treedt pour une durée indéterminée. Elle entre en vigueur
in werking op 1 juli 2006. Zij kan worden opgezegd le 1 e r juillet 2006. Elle peut être dénoncée par
door één der partijen met een opzegtermijn van chacune des parties moyennant un préavis de six
zes maanden betekend bij een ter post mois notifié par lettre recommandée à la poste
aangetekende brief gericht aan de Voorzitter van adressée au Président de la Commission paritaire
het Paritair Comité voor het Bouwbedrijf. de la construction.
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-62b69b07b8d14c2f459bd7fd (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Artikel 18. Het Paritair comité voor het bouwbedrijf Article. 18. La Commission paritaire de la
zal de toepassing van deze collectieve construction effectuera une évaluation de
arbeidsovereenkomst evalueren op aanvraag van l'application de cette convention collective de
de meeste gerede partij. travail à la demande de la partie la plus diligente.
CAO 22.06.2006 CCT 22.06.2006
Betoncentrales Centrales à béton
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-acd2d8cfc34886f554f16d85 (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
CAO van 22juni2006 CCT du 22 juin 2006
uitwerking van nieuwe mise en œuvre de nouveaux
arbeidsregelingen voor bepaalde régimes de travail dans certaines
ondernemingen die ressorteren entreprises ressortissant à la
onder het paritair comité voor het commission paritaire de la
bouwbedrijf construction
Hoofdstuk 1 - Toepassingsgebied Chapitre 1 e r - Champ d'application
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-b86bbe7b0ce133f95547b41a (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst, Article 1 e r . La présente convention collective de
is van toepassing op: travail est applicable :
1° de arbeiders en arbeidsters tewerkgesteld door 1° aux ouvriers et ouvrières occupés dans les
de ondernemingen die stortklaar béton produceren entreprises qui produisent et/ou fournissent du
en/of leveren; béton prêt à l'emploi;
2° de werkgevers die de arbeiders en arbeidsters 2° aux employeurs qui occupent des ouvriers et
bedoeld onder 1° tewerkstellen. ouvrières visés au 1°.
```

### pc124-cao-2026-03-19-ready-mixed-amendment p-68f439d28bc7cbd10352b8cb (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Neerlegging-Dépôt: 25/03/2026
Regist.-Enregistr.: 07/04/2026
W: 199091/(0/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
Collectieve arbeidsovereenkomst Convention collective de travail
van 19 maart 2026 du 19 mars 2026
Wijziging van de coUectieve Modification de la convention
arbeidsovereenkomst van 22 juni collective de travail du 22 juin 2006
2006 tot uitwerking van nieuwe relative à la mise en œuvre de
arbeidsregetingen voor bepaaLde nouveaux régimes de travail dans
ondernemingen die ressorteren certaines entreprises
onder het Paritair Comité voor het ressortissant à la Commission
Bouwbedrijf paritaire de la Construction
Hoofdstul< 1 - Toepassingsgebied Chapitre 1er - Champ d'application
Artil<el 1. Deze collectieve arbeidsovereen- Article 1er. Cette convention collective de
komst, is van toepassing op: travail est applicable:
1° de arbeiders en arbeidsters tewerkgesteld 1° aux ouvriers et ouvrières occupés dans les
door de ondernemingen die stortklaar beton entreprises qui produisent et/ou fournissent du
produceren en/of leveren; béton prêt à l'emploi;
```

### pc124-cao-2026-03-19-ready-mixed-amendment p-7992372b030b85a5940e165f (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287)

```text
Artikel 5. Deze collectieve arbeidsovereen- Article 5. Cette convention collective de travail
I<omsttreedt in werl<ing op 1 april2026. Zij heeft entre en vigueur le 1er avril 2026. Elle a une
dezelfde geldigheidsduur en dezelfde durée identique et des modalités de préavis
opzeggingsmodaliteiten als de collectieve identiques à la convention collective de travail
arbeidsovereenl<omst die zij wijzigt. qu'elle modifie.
ln afwijl<ing op het vorige lid treedt artil<el4 van Par dérogation à l'alinéa précédent, l'article 4
deze collectieve arbeidsovereenl<omst in de cette convention collective de travail entre
werl<ing op 1 april2027. en vigueur le 1er avril 2027.
Nieuwe arbeidsregelingen betoncentrales - CAO - 19/03/2026 CCT - Nouveaux régimes de travail centrales à béton - 2
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-e6ec5df21883f33f8b677d52 (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d, lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
35496 BELGISCH STAATSBLAD — 03.07.2008 − Ed. 4 — MONITEUR BELGE
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-7e4aa98d8a98db856e7a15cd (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d, lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Art. 3. Deze collectieve arbeidsovereenkomst wordt gesloten voor Art. 3. La présente convention collective de travail est conclue pour
een bepaalde duur. Ze treedt in werking op 1 juni 2007 en houdt op van une durée déterminée. Elle entre en vigueur le 1er juin 2007 et expire le
kracht te zijn op 31 december 2008. 31 décembre 2008.
De ondertekenende partijen gaan de verbintenis aan om tegen Les parties signataires s’engagent à transformer ce barème en un
uiterlijk 1 januari 2009 dit barema te wijzigen in een anciënniteitbarema. barème d’ancienneté pour le 1er janvier 2009 au plus tard. Ils souhaitent
De motivering berust bij het feit dat zij een ander regime voor de en effet instaurer un autre régime pour le travail à temps partiel des
deeltijdse arbeid voor leerplichtigen wensen in te voeren. jeunes en obligation scolaire.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 19 mars 2008.
19 maart 2008.
De Minister van Werk, Le Ministre de l’Emploi,
J. PIETTE J. PIETTE
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2008 — 2200 [C − 2008/12612] F. 2008 — 2200 [C − 2008/12612]
18 MEI 2008. — Koninklijk besluit waarbij algemeen verbindend 18 MAI 2008. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2006, collective de travail du 26 juin 2006, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, tot uitwer- Commission paritaire de la construction, concernant la mise en
king van nieuwe arbeidsregelingen voor bepaalde ondernemingen œuvre de nouveaux régimes de travail dans certaines entreprises
die ressorteren onder het Paritair Comité voor het bouwbedrijf (1) ressortissant à la Commission paritaire de la construction (1)
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-1e3abba3a25342132e80ac79 (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d, lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-666ea0bd8932b84f56b5ad24 (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 26 juni 2006, geslo- du 26 juin 2006, reprise en annexe, conclue au sein de la Commission
ten in het Paritair Comité voor het bouwbedrijf, tot uitwerking van paritaire de la construction, concernant la mise en œuvre de nouveaux
nieuwe arbeidsregelingen voor bepaalde ondernemingen die ressorte- régimes de travail dans certaines entreprises ressortissant à la Commis-
ren onder het Paritair Comité voor het bouwbedrijf. sion paritaire de la construction.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-1704ad5484a9f18c80b6c444 (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d, lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Art. 2. Onze Minister van Werk is belast met de uitvoering van dit Art. 2. Notre Ministre de l’Emploi est chargée de l’exécution du
besluit. présent arrêté.
Gegeven te Brussel, 18 mei 2008. Donné à Bruxelles, le 18 mai 2008.
ALBERT ALBERT
Van Koningswege : Par le Roi :
De Vice-Eerste Minister La Vice-Première Ministre
en Minister van Werk en Gelijke Kansen, et Ministre de l’Emploi et de l’Egalité des Chances,
Mevr. J. MILQUET Mme J. MILQUET
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 26 juni 2006 Convention collective de travail du 26 juin 2006
Uitwerking van nieuwe arbeidsregelingen voor bepaalde ondernemin- Mise en œuvre de nouveaux régimes de travail dans certaines
gen die ressorteren onder het Paritair Comité voor het bouwbedrijf entreprises ressortissant à la Commission paritaire de la construc-
(Overeenkomst geregistreerd op 19 juli 2007 onder het num- tion (Convention enregistrée le 19 juillet 2007 sous le
mer 80435/CO/124) numéro 80435/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-7106f84ffa33bb2975393248 (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d, lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst, is van toepassing Article 1er. La présente convention collective de travail est applica-
op : ble :
1° de arbeiders en arbeidsters tewerkgesteld door de ondernemingen 1° aux ouvriers et ouvrières occupés dans les entreprises qui
die stortklaar beton produceren en/of leveren; produisent et/ou fournissent du béton prêt à l’emploi;
2° de werkgevers die de arbeiders en arbeidsters bedoeld onder 1° 2° aux employeurs qui occupent des ouvriers et ouvrières visés au 1°.
tewerkstellen.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-b6a8003232284f9638d4c1f6 (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d, lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Art. 16. Bestaande akkoorden gesloten op het niveau van de Art. 16. Les accords d’entreprise existants qui comportent au moins
ondernemingen die globaal ten minste gelijkwaardige bepalingen globalement des dispositions équivalentes à celles de la présente
bevatten als deze geregeld door deze overeenkomst, worden door deze convention collective de travail ne sont pas modifiés par la présente
overeenkomst niet gewijzigd. De geldigheidsduur van deze overeen- convention. La durée de validité de ces accords d’entreprise peut être
komsten kan verlengd worden tijdens de geldigheidsduur zoals prolongée pendant la période de validité définie à l’article 17.
bepaald in artikel 17.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-a93bbef6228a10cf6903ad8f (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d, lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Art. 17. Deze collectieve arbeidsovereenkomst wordt gesloten voor Art. 17. La présente convention est conclue pour une durée
een onbepaalde tijd. Zij treedt in werking op 1 juli 2006. Zij kan worden indéterminée. Elle entre en vigueur le 1er juillet 2006. Elle peut être
opgezegd door één der partijen met een opzegtermijn van zes maanden dénoncée par chacune des parties moyennant un préavis de six mois
betekend bij een ter post aangetekende brief gericht aan de voorzitter notifié par lettre recommandée à la poste adressée au président de la
van het Paritair Comité voor het bouwbedrijf. Commission paritaire de la construction.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-d7cddc7fb9cd4e9e696565c1 (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Art. 18. Het Paritair Comité voor het bouwbedrijf zal de toepassing Art. 18. La Commission paritaire de la construction effectuera une
van deze collectieve arbeidsovereenkomst evalueren op aanvraag van évaluation de l’application de cette convention collective de travail à la
de meeste gerede partij. demande de la partie la plus diligente.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 18 mai 2008.
18 mei 2008.
ALBERT ALBERT
Van Koningswege : Par le Roi :
De Vice-Eerste Minister La Vice-Première Ministre
en Minister van Werk en Gelijke Kansen, et Ministre de l’Emploi et de l’Egalité des Chances,
Mevr. J. MILQUET Mme J. MILQUET
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2008 — 2201 [C − 2008/12543] F. 2008 — 2201 [C − 2008/12543]
18 MEI 2008. — Koninklijk besluit waarbij algemeen verbindend 18 MAI 2008. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 13 sep- collective de travail du 13 septembre 2007, conclue au sein de la
tember 2007, gesloten in het Paritair Comité voor het bouwbedrijf, Commission paritaire de la construction, modifiant la convention
tot wijziging van de collectieve arbeidsovereenkomst van 16 novem- collective de travail du 16 novembre 2006 instaurant un ″Fonds de
ber 2006 tot oprichting van een ″Fonds voor bestaanszekerheid sécurité d’existence pour les pensions complémentaires des ouvriers
voor de aanvullende pensioenen van de werklieden uit het de la construction″ (1)
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-4b770df28f2cecafbb0ed788 (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d, lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
54222 BELGISCH STAATSBLAD — 20.08.2010 − Ed. 3 — MONITEUR BELGE
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2010 — 2883 [2010/202919] F. 2010 — 2883 [2010/202919]
13 JUNI 2010. — Koninklijk besluit waarbij algemeen verbindend 13 JUIN 2010. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 8 okto- collective de travail du 8 octobre 2009, conclue au sein de la
ber 2009, gesloten in het Paritair Comité voor het bouwbedrijf, Commission paritaire de la construction, relative à la modification
betreffende de wijziging van de collectieve arbeidsovereenkomst de la convention collective de travail du 22 juin 2006 relative à la
van 22 juni 2006 betreffende de uitwerking van nieuwe arbeids- mise en œuvre de nouveaux régimes de travail dans certaines
regelingen voor bepaalde ondernemingen die ressorteren onder entreprises ressortissant à la Commission paritaire de la construc-
het Paritair Comité voor het bouwbedrijf (1) tion (1)
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-c4c4a49c2fcce1687a6241e7 (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d, lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition de la Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d, lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63, lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d, lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63, lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d, lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63, lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### collective-agreements-act-1968 p-a7c2d9a5af38a3a91bca6f70 (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287)

```text
Art. 24.[1 Onverminderd het bepaalde in artikel 5bis, derde lid, van de wet van 29 mei 1952 tot inrichting van de Nationale Arbeidsraad, moet in een paritair orgaan een overeenkomst worden aangegaan door alle organisaties die in het orgaan vertegenwoordigd zijn.]1
----------
(1)<W 2009-12-30/01, art. 95, 022; Inwerkingtreding : 01-01-2010>
```

### cao-deposit-notice-2026-04-23 p-4bb5229775520e720cd4d5be (cited by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287)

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
Inhoudstafel van 23 april 2026
Numac : 2026201144
2026201144
```

### cao-deposit-notice-2026-04-23 p-aba2670475c88fdb75e3ad84 (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
Neerlegging van collectieve arbeidsovereenkomsten
De hierna vermelde collectieve arbeidsovereenkomsten werden geregistreerd door de Algemene Directie Collectieve arbeidsbetrekkingen van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg.
Deze collectieve arbeidsovereenkomsten zijn te raadplegen en te downloaden op de volgende website: http://www.werk.belgie.be via de module 'CAO zoeken'.
PARITAIR COMITE VOOR DE TEXTIELVERZORGING
Collectieve arbeidsovereenkomst gesloten op 18/02/2026, neergelegd op 02/03/2026 en geregistreerd op 19/03/2026.
- onderwerp : Akkoord van sociale vrede 2025-2026
- verlenging van overeenkomst nummer 193068 van 12/03/2025
- geldigheidsduur : van 01/01/2025 tot 31/12/2026, behoudens andersluidende bepalingen
- registratienummer : 198672/CO/1100000.
PARITAIR COMITE VOOR DE BANKEN
Collectieve arbeidsovereenkomst gesloten op 02/02/2026, neergelegd op 11/02/2026 en geregistreerd op 19/03/2026.
- onderwerp : cao voor de periode 2025-2026
- wijziging van overeenkomst nummer 028280 van 21/06/1991
- wijziging van overeenkomst nummer 144655 van 05/02/2018
- geldigheidsduur : van 01/01/2025 tot 31/12/2026, behoudens andersluidende bepalingen
- registratienummer : 198673/CO/3100000.
PARITAIR COMITE VOOR HET TABAKSBEDRIJF
Collectieve arbeidsovereenkomst gesloten op 21/01/2026, neergelegd op 04/02/2026 en geregistreerd op 19/03/2026.
- toepassingsgebied :
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-e0cfae2024fe9528ccc4df48 (context by lk-1102bd6e-9b3d-4fcd-9d6b-dbdc1f0e9287, lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d, lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Art. 15. De collectieve arbeidsovereenkomst nr. 53 van 23 februari 1993 Art. 15. La convention collective de travail n° 53 du 23 février 1993
betreffende de tijdelijke werkloosheid van de Nationale Arbeidsraad is relative au chômage temporaire du Conseil national du travail est
onverminderd van toepassing. intégralement d’application.
HOOFDSTUK IX. — Slotbepalingen CHAPITRE IX. — Dispositions finales
```

### fps-employment-posting-sheet-pc124-en p-d2868f06c25eb3f900be961d (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Art. 11. The degree of professionalism of the blue collar workers who perform certain tasks or
functions specific to the work with ready-mixed concrete.
The activities and functions of the blue collar workers engaged in preparing or transporting the ready-
mixed concrete and in maintenance shall be paid at the rate that suits their qualification.
JC 124 10
Latest modification: 13/10/2026
Art.11bis. The provisions concerning the division into categories for workers engaged in the
demolition and/or removal of asbestos or materials containing asbestos also apply to workers
engaged in the processing and removal of weakly-bound asbestos waste.
2.1.3 Assessment of professional competence
```

### fps-employment-posting-sheet-pc124-en p-f713545b5b1871805a26fa26 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Art. 12. Only the employer shall assess the degree of professionalism of each worker he employs. The
employer shall also determine the corresponding wages on the basis of the scale of the control
wages.
2.1.4 Lower managerial staff
2.1.4.1 The foremen.
```

### fps-employment-posting-sheet-pc124-en p-f7e1aa2f4aacb1961feeb337 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Art. 13. The blue collar worker demonstrating his competence and executing his function as a
foreman.
This competence will be assessed in the light of the qualities that may normally be expected of a
worker who has been designated as a "foreman", in particular:
• technical and practical knowledge necessary for organizing, conducting and co-ordinating the
activities of various working teams;
• taking into account the guidelines received from his superior and being capable to solve
personally the thereof resulting implementation difficulties;
• taking the responsibility for the appropriate execution of the work carried out by the personnel
under his authority.
2.1.4.2 The team-leaders
```

### pc124-cao-2014-06-12-worker-categories p-3e7cdf1ddc1ea52ae0cf3913 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
mecanicien, mecanicien elektricien, mecanicien mécanicien électricien, mécanicien diéséliste;
dieselist;
leidinggevend personeel: zie artikel 13. - personnel de maîtrise: voir article 13.
c) schippermotoristen: categorie IV (cf. aanvullende c) motoristes bateliers: catégories IV (cf. avenant
overeenkomst baggerwerken). dragage).
Hoofdstuk 3- Beoordeling van de Chapitre 3- Appréciation du degré de
beroepsbekwaamheid qualification
```

### pc124-cao-2014-06-12-worker-categories p-f7c24ccf32523a0794b6c081 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Artikel 12. Alleen de werkgever oordeelt de graad Article 12. Il appartient au seul employeur d'appré-
van beroepsbekwaamheid van ieder bij hem in dienst cier le degré de qualification professionnelle de cha-
zijnde arbeider. De werkgever bepaalt ook het hier- que ouvrier qu'il occupe. C'est également l'employeur
mee overeenstemmende loon op grond van de qui fixe la rémunération correspondante d'après les
schaal der regelingslonen. taux du barème conventionnel.
Hoofdstuk 4- Lager leidinggevend Chapitre 4- Personnel subalterne de
personeel maîtrise
```

### pc124-cao-2014-06-12-worker-categories p-0b3f3f55c4cf977d0fece055 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-b99871078c21f47b7dc24b1d (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
d’obtenir l’attestation visée, passent automatiquement dans la catégo- automatisch over naar categorie IV;
rie IV;
- catégorie IV : chauffeur de bulldozer, grutier, doseur, dispatcher, - categorie IV : chauffeur bulldozer, kraanmachinist, doseerder,
laborantin qualifié avec un certificat reconnu en connaissance de base dispatcher, geschoolde laborant met een erkend certificaat in de
de la technologie du béton; basiskennis in de betontechnologie;
- personnel de maîtrise : voir l’article 13; - leidinggevend personeel: zie artikel 13;
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23733
b) ouvriers occupés à l’entretien : b) arbeiders voor het onderhoud :
- catégorie III au moins (à déterminer par l’entreprise, selon les - minstens categorie III (te bepalen door de onderneming naar gelang
capacités) : mécanicien débutant, graisseur; de bekwaamheid) : beginnend mecanicien, invetter;
- catégorie IV : mécanicien, mécanicien général; - categorie IV : mecanicien, algemeen mecanicien;
- catégorie IV au moins (à déterminer par l’entreprise, selon les - minstens categorie IV (te bepalen door de onderneming naar gelang
capacités) : mécanicien bivalent, mécanicien électricien, mécanicien de bekwaamheid) : bivalent mecanicien, mecanicien elektricien, meca-
diéséliste; nicien dieselist;
- personnel de maîtrise : voir article 13; - leidinggevend personeel: zie artikel 13;
c) motoristes bateliers : catégorie IV (cf. avenant dragage). c) schippermotoristen : categorie IV (cf. aanvullende overeenkomst
baggerwerken).
CHAPITRE III. — Appréciation du degré de qualification HOOFDSTUK III. — Beoordeling van de beroepsbekwaamheid
```

### pc124-worker-categories-cao-binding-2015-04-10 p-0fc211e347dba439be36ab2a (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 12. Il appartient au seul employeur d’apprécier le degré de Art. 12. Alleen de werkgever oordeelt de graad van beroepsbekwaam-
qualification professionnelle de chaque ouvrier qu’il occupe. C’est éga- heid van ieder bij hem in dienst zijnde arbeider. De werkgever bepaalt
lement l’employeur qui fixe la rémunération correspondante d’après les ook het hier- mee overeenstemmende loon op grond van de schaal der
taux du barème conventionnel. regelingslonen.
CHAPITRE IV. — Personnel subalterne de maîtrise HOOFDSTUK IV. — Lager leidinggevend personeel
```

### pc124-worker-categories-cao-binding-2015-04-10 p-4962b864d41cbe12267d8ccc (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Art. 13. Les contremaîtres. Art. 13. De meestergasten.
L’ouvrier qui justifie de sa capacité professionnelle et exerce la De arbeider die blijk geeft van zijn vakbekwaamheid en de functie
fonction de contremaître a droit à un salaire horaire dépassant d’au van meestergast uitoefent, heeft recht op een uurloon dat ten minste
moins 20 p.c. le salaire de l’ouvrier de la catégorie IV. 20 pct. hoger ligt dan het loon van de arbeider van de categorie IV.
Cette capacité professionnelle est appréciée par référence aux Deze vakbekwaamheid wordt beoordeeld in het licht van de
qualités pouvant être normalement attendues de l’ouvrier dénommé kwaliteiten die normaliter van een als ″meestergast″ aangeduide
″contremaître″, et notamment : arbeider mogen verwacht worden, inzonderheid :
- connaissances techniques et pratiques nécessaires pour organiser, - technische en praktische kennis nodig voor het organiseren, het
diriger et coordonner le travail de plusieurs équipes d’ouvriers; leiden en coördineren van het werk van verschillende arbeiders-
ploegen;
- compte tenu des directives reçues de son supérieur, être en mesure - rekening houdend met de vanwege zijn chef ontvangen richtlijnen
de résoudre personnellement les difficultés d’exécution qui en résultent; in staat zijn om persoonlijk de daaruit voortvloeiende uitvoeringsmoei-
lijkheden op te lossen;
- assumer la responsabilité de la bonne exécution des ouvrages - de verantwoordelijkheid op zich nemen voor de goede uitvoering
réalisés par le personnel placé sous son autorité. van de werken die door het onder zijn gezag gestelde personeel worden
verricht.
```

### fps-employment-posting-sheet-pc124-en p-0f121f79560c13055d43ef34 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Art. 14.. Under “team-leader” is to be understood: the blue-collar worker who is assisted by various
workers and who supervises the activities, which normally shall be pursued manually.
2.1.5 Validity
Art.15. This CLA comes into effect on 1 July 2014 and is concluded for an indefinite period.
2.2 Bonuses/Allocations
2.2.1 Fidelity stamps
CLA of 12 September 2013 (117345), (R.D.28/04/2014 - B.O.G.19/08/2014)
amended by the CLA of 14 February 2019 (151099) (R.D.23/06/2019 – B.O.G.11/07/2019)
Art.1§2 is amended by CLA 151099
```

### fps-employment-posting-sheet-pc124-en p-5de34b6f9f8ab9ab550d87ac (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
art 1§3 is added by CLA 151099
2.2.1.1 Scope of application
```

### pc124-cao-2014-06-12-worker-categories p-4450e199c96195c8fbfb7918 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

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

### pc124-cao-2014-06-12-worker-categories p-217e707b42c30b48cca0c5cc (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-56365ba80b77603adfd856eb (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-643781e84eff6d4a22698310 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-11b8609f9cb61900f1cfb7d0 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-worker-categories-cao-binding-2015-04-10 p-f027bc07e4321f64ce4aee15 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
23728 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
```

### pc124-worker-categories-cao-binding-2015-04-10 p-d2909e4e07183525c5114f89 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 7. L’employeur prend à sa charge les frais liés à la carte Art. 7. De werkgever neemt de kosten op zich die verbonden zijn
personnelle pour l’utilisation du tachygraphe. Si l’ouvrier concerné aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de
quitte volontairement l’entreprise ou est licencié pour motif grave dans betrokken arbeider binnen de 5 jaar de onderneming verlaat of
les 5 ans, il doit alors rembourser une partie de ces frais à l’employeur ontslagen wordt om dringende redenen, dan dient hij een deel van deze
(proportionnellement au temps écoulé). kost (pro rata temporis) terug te betalen.
CHAPITRE VI. — Durée de validité HOOFDSTUK VI. — Geldigheidsduur
```

### pc124-worker-categories-cao-binding-2015-04-10 p-efaeb3e59ae2406a53feeb19 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative aux catégories d’ouvriers. ten in het Paritair Comité voor het bouwbedrijf, betreffende de
arbeiderscategorieën.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-e0e0d220b057ce1e1d426af6 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-d5a322884fb004722f7e3360 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-84506925f001df52996d2eb0 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-24e406a644ff851ff24c1896 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-58984f4370748d1aac169c9d (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 3. Une convention complémentaire régit certaines des condi- Art. 3. Een aanvullende overeenkomst regelt bepaalde arbeidsvoor-
tions de travail des ouvriers occupés à bord du matériel de dragage, waarden van de aan boord van het baggermaterieel tewerkgestelde
ainsi que des ouvriers occupés à la déverse après confection des digues, arbeiders, alsmede van de arbeiders die na het aanleggen van de dijken
à l’exclusion de ceux occupés à la préparation de la déverse et au op het stort zijn tewerkgesteld, met uitzondering van diegenen die
surhaussement des digues. tewerkgesteld zijn aan de voorbereiding van het stort en aan het
ophogen van de dijken.
Une autre convention complémentaire régit certaines des conditions Een andere aanvullende overeenkomst regelt bepaalde arbeidsvoor-
de travail des ouvriers occupés dans les centrales à béton qui waarden van de arbeiders tewerkgesteld in de betoncentrales die
produisent et fournissent du béton préparé à des tiers. stortklaar beton produceren en leveren aan derden.
Les cas non visés par ces conventions complémentaires tombent sous Voor de bij deze aanvullende overeenkomsten niet beoogde gevallen,
l’application de la présente convention collective de travail. geldt de huidige collectieve arbeidsovereenkomst.
CHAPITRE II. — Catégories d’ouvriers : définitions HOOFDSTUK II. — Categorieën van arbeiders : definities
```

### pc124-worker-categories-cao-binding-2015-04-10 p-3dfae0d117c38193d269bd3f (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 4. Catégorie I. Art. 4. Categorie I.
Appartiennent à la catégorie I : Tot de categorie I behoren :
- les ouvriers qui sont chargés de l’exécution de travaux très simples, - de arbeiders die instaan voor de uitvoering van zeer eenvoudige
tels que le déblai du chantier, le nettoyage des bâtiments et des werken, zoals de opruiming van de bouwplaats, het reinigen van de
baraques, ainsi que de l’exécution de travaux ne nécessitant aucune gebouwen en van de keet, alsmede de uitvoering van werken waarvoor
spécialisation, tels que la manutention du matériel et des matériaux; geen enkele specialisatie vereist is, zoals voor het verplaatsen van
materieel en materialen;
- les ouvriers qui entament leur carrière professionnelle et qui ne - de arbeiders die hun beroepsloopbaan beginnen en die geen
disposent pas d’un diplôme construction après avoir suivi l’enseigne- bouwdiploma na voltijds onderwijs hebben behaald, alsook diegenen
ment à temps plein, ainsi que ceux qui ont suivi avec fruit une die een opleiding gevolgd hebben met vrucht in het kader van het
formation dans le cadre de l’apprentissage industriel et l’apprentissage industrieel leerlingenwezen en de alternerende bouwopleiding. Voor
construction. Après 9 mois tout au plus, l’employeur évalue le degré de deze arbeiders evalueert de werkgever uiterlijk na 9 maanden de graad
compétence professionnelle qu’ont atteint ces ouvriers et augmente leur van beroepsbekwaamheid en verhoogt, in geval van gunstige evaluatie,
salaire dans le cas d’une évaluation positive, jusqu’au moins celui de la het loon tot minimaal dat van categorie I A.
catégorie I A.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-bcf32a6264ab20ddcd18d31a (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 5. Catégorie I A. Art. 5. Categorie I A.
Appartiennent à la catégorie I A : Tot de categorie I A behoren :
- les ouvriers visés à l’article 4 qui selon l’appréciation de l’employeur - de arbeiders bedoeld in artikel 4 die naar het oordeel van de
ont une aptitude supérieure à la moyenne; werkgever blijk geven van een meer dan gemiddelde bekwaamheid;
- les ouvriers qui entament leur carrière professionnelle et qui ont - de arbeiders die hun beroepsloopbaan beginnen en die een
décroché un diplôme construction après avoir suivi l’enseignement à bouwdiploma na voltijds onderwijs hebben behaald. Na 6 maanden
temps plein. Après 6 mois, leur salaire s’élève à au moins celui de la bedraagt hun loon minimaal dat van categorie II. Binnen een periode
catégorie II. Dans une période de maximum 24 mois à compter de van maximum 24 maanden vanaf de aanwerving, gaan zij over naar
l’embauche, ils passent à la catégorie II A (même employeur). Cette categorie II A (zelfde werkgever). Naar het oordeel van de werkgever
période de 24 mois peut être réduite à l’appréciation de l’employeur. kan de periode van 24 maanden verminderd worden.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-7947a0d752725f55200be318 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 6. Catégorie II. Art. 6. Categorie II.
Appartiennent à la catégorie II, les ouvriers qui ne possèdent pas la Tot de categorie II behoren de arbeiders die niet volledig vertrouwd
connaissance complète d’un des métiers énumérés aux articles 8 et 9. zijn met één der in de artikelen 8 en 9 opgesomde beroepen.
Appartiennent également à la présente catégorie : les ouvriers qui, Behoren verder tot deze categorie : de arbeiders die bij de uitvoering
dans l’exécution de leur travail coutumier, font preuve d’une certaine van hun gewoon werk enige vaardigheid aan de dag leggen.
habileté.
23730 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
Sont notamment exercées par des ouvriers de la catégorie II les Onder meer worden volgende taken door de arbeiders van
fonctions suivantes : categorie II uitgeoefend :
- Travaux généraux de construction : aide-fumistes; aide-maçons; - Algemene bouwwerken : aanstampers van kasseiwerken; bestuur-
aide-mineurs; aide-plafonneurs; bétonneurs ordinaires; dameurs de ders van betonmengmachines; dekapeerders met zandstraal; gasfitters;
pavage; décapeurs au jet de sable; démolisseurs; dresseurs de joints gewone betonwerkers; gewone polijsters van beton; grondwerkers;
derrière la dameuse (travaux routiers); gaziers; goudronneurs; nive- helpermetselaars; helpers-mijnleggers; helpers-ovenmetsers; helpers-
leurs et préparateurs du coffre (travaux routiers); polisseurs de béton plafonneerders; marmerpolijsters; nivelleerders-voorbereiders der bekis-
ordinaires; préparateurs d’asphalte coulé; préposés à la conduite de la ting (wegenwerken); slopers; spoorleggers; teerders; voegleggers bij
bétonnière; polisseurs de marbre; poseurs de rails; terrassiers; stampmachines (wegenwerken); voorbereiders van gegoten asfalt;
- Travaux dans l’air comprimé : fixeurs de boulons; mateurs de - Werken in samengeperste lucht : boutenklinkers; cementspuiters;
plomb; projecteurs de ciment; loodmateerders;
- Démolition et/ou retrait d’asbeste ou de matériaux contenant de - Afbraak en/of verwijdering van asbest of van asbesthoudende
l’asbeste : les ouvriers qui utilisent des moyens de protection spécifi- materialen : arbeiders die specifieke beschermingsmiddelen gebruiken
```

### pc124-worker-categories-amendment-cao-binding-2020-06-22 p-b80b0175dcfeb138466ecbfc (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de Art. 2. Cette convention collective de travail a pour but de modifier
collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de la convention collective de travail du 12 juin 2014 relative aux
arbeiderscategorieën (registratienummer : 123570/CO/124) te wijzi- catégories d’ouvriers (numéro d’enregistrement : 123570/CO/124). Elle
gen. Zij vult de wijzigende bepaling aan, ingevoegd bij de collectieve complète la disposition modificative, insérée par la convention collec-
arbeidsovereenkomst van 30 september 2019 (registratienum- tive de travail du 30 septembre 2019 (numéro d’enregistre-
mer : 155214/CO/124), met de regeling van individuele beroepsoplei- ment : 155214/CO/124), par le régime de formation professionnelle
ding van toepassing voor de Duitstalige Gemeenschap. individuelle applicable pour la Communauté germanophone.
HOOFDSTUK II. — Wijzigende bepaling CHAPITRE II. — Disposition modificative
```

### pc124-worker-categories-amendment-cao-binding-2020-06-22 p-7f56deffafe90406ae35edb6 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 3. In artikel 5 (categorie IA) van de voormelde collectieve Art. 3. Dans l’article 5 (catégorie IA) de la convention collective de
arbeidsovereenkomst van 12 juni 2014, zoals aangevuld door de travail précitée du 12 juin 2014, complétée par la convention collective
voormelde collectieve arbeidsovereenkomst van 30 september 2019, de travail précitée du 30 septembre 2019, le dernier tiret est remplacé
wordt het laatste streepje vervangen door de volgende bepaling : par la disposition suivante :
″- de arbeiders die aangeworven worden na het voltooien van een ″- les ouvriers engagés après avoir terminé un ″individuele beroep-
″individuele beroepsopleiding″ (IBO via VDAB), een ″formation pro- sopleiding″ (IBO via VDAB), une ″formation professionnelle indivi-
fessionnelle individuelle en entreprise″ (FPIe via Bruxelles Formation), duelle en entreprise″ (FPIe via Bruxelles Formation), un ″Plan Formation-
een ″Plan Formation-Insertion″ (PFI via FOREM) en een ″Individuelle Insertion″ (PFI via le FOREM) et un ″Individuelle Berufsausbilding im
Berufsausbilding im Unternehmen″ (IBU via ADG). Na 6 maanden Unternehmen″ (IBU via le ADG). Après 6 mois, leur salaire s’élève à au
bedraagt hun loon minimaal dat van categorie II. Binnen een periode moins celui de la catégorie II. Dans une période de maximum 24 mois
van maximum 24 maanden vanaf de aanwerving, gaan zij over naar à compter de l’embauche, ils passent à la catégorie IIA (même
categorie IIA (zelfde werkgever). Naar het oordeel van de werkgever employeur). Cette période de 24 mois peut être réduite à l’appréciation
kan de periode van 24 maanden verminderd worden.″. de l’employeur.″.
HOOFDSTUK III. — Geldigheidsduur CHAPITRE III. — Durée de validité
```

### pc124-worker-categories-amendment-cao-binding-2020-06-22 p-f966896ab3450af27f52254d (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 4. Cette convention collective de travail entre en vigueur le
1 september 2019. 1er septembre 2019.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de Sa durée de validité et ses modalités de dénonciation sont identiques
voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref- à celles de la convention collective de travail précitée du 12 juin 2014
fende de arbeiderscategorieën die zij wijzigt. relative aux catégories d’ouvriers qu’elle modifie.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 22 juin 2020.
22 juni 2020.
De Minister van Werk, La Ministre de l’Emploi,
N. MUYLLE N. MUYLLE
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2020/202322] [2020/202322]
22 JUNI 2020. — Koninklijk besluit waarbij algemeen verbindend 22 JUIN 2020. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 12 decem- collective de travail du 12 décembre 2019, conclue au sein de la
ber 2019, gesloten in het Paritair Comité voor de zeevisserij, Commission paritaire de la pêche maritime, relative à la concréti-
betreffende de invulling van de loonnorm 2019-2020 voor de sation de la norme salariale 2019-2020 pour les marins pêcheurs (1)
zeevissers (1)
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-1422bea9150c247e10453058 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de Art. 2. Cette convention collective de travail a pour but de modifier
collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de la convention collective de travail du 12 juin 2014 relative aux
arbeiderscategorieën (registratienummer : 123570/CO/124) te wijzi- catégories d’ouvriers (numéro d’enregistrement : 123570/CO/124).
gen.
BELGISCH STAATSBLAD — 22.12.2022 — MONITEUR BELGE 98919
HOOFDSTUK II. — Wijzigende bepalingen CHAPITRE II. — Dispositions modificatives
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-d5274df2ba7ffa17e903f607 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 3. In artikel 6 (categorie II) van de voormelde collectieve Art. 3. Dans l’article 6 (catégorie II) de la convention collective de
arbeidsovereenkomst van 12 juni 2014, wordt de bepalingen van het travail précitée du 12 juin 2014, les dispositions de l’alinéa 3, 3ème tiret,
3de lid, 3de streepje, vervangen door de volgende bepaling : sont remplacées par la disposition suivante :
″- Afbraak en/of verwijdering van asbest of van asbesthoudende ″- Démolition et/ou retrait d’amiante ou de matériaux contenant de
materialen : arbeiders die specifieke beschermingsmiddelen gebruiken l’amiante : les ouvriers qui utilisent des moyens de protection spécifi-
en die blootgesteld zijn aan het asbestrisico. Hun loon wordt verhoogd ques et qui sont exposés à l’amiante. Leur salaire est augmenté jusqu’au
tot minimaal dat van categorie II A voor zover zij het persoonscertifi- moins celui de la catégorie II A pour autant qu’ils ont obtenu le certificat
caat hebben behaald na 32 uur basisopleiding en na twee positieve de personne après une formation de base de 32 heures et après deux
evaluaties bij dezelfde werkgever (een eerste evaluatie 6 maanden na évaluations positives auprès du même employeur (une première
de opleiding, een tweede evaluatie 1 jaar na de opleiding). Na positieve évaluation 6 mois après la formation, une deuxième 1 an après la
evaluatie gaan ze na 2 jaar over naar categorie III. De evaluatie dient te formation). Après une évaluation positive ils passent après 2 ans en
gebeuren aan de hand van de criteria om tot een positieve evaluatie te catégorie III. L’évaluation doit se faire selon les critères pour arriver à
komen opgenomen in het standaard evaluatieformulier opgemaakt une évaluation positive définis dans le formulaire standard d’évalua-
door Constructiv, het fonds voor bestaanszekerheid opgericht voor de tion élaboré par Constructiv, le fonds de sécurité d’existence institué
sector van het bouwbedrijf. pour le secteur de la construction.
De nieuwkomers die binnen het jaar na aanwerving niet werden Les nouveaux entrants qui dans l’année suivant l’engagement n’ont
ingeschreven in een opleiding om het bedoelde persoonscertificaat te pas été inscrits à une formation afin d’obtenir le certificat de personne
halen, gaan na 1 jaar automatisch over naar categorie II A.″. visé, passent automatiquement après 1 an dans la catégorie II A.″.
Commentaar : Commentaire :
In uitvoering van het sectoraal akkoord 2021-2022 geven de onder- En exécution de l’accord sectoriel 2021-2022, les partenaires sociaux
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-aa3f24ea4fc3ae1b631f8777 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
tekende sociale partners de opdracht aan Constructiv een standaard signataires chargent Constructiv de l’élaboration d’un formulaire
evaluatieformulier op te maken, te bekrachtigen door de werkgroep standard d’évaluation, à valider par le groupe de travail amiante pour
asbest tegen uiterlijk 31 maart 2022. le 31 mars 2022 au plus tard.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-b9e32635c48d9dbfaa44adcd (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
ques et qui sont exposés à l’asbeste; en die blootgesteld zijn aan het asbestrisico;
- Divers : charretiers; chauffeurs de machines à va- peur fixes ou - Allerlei : bedieners van eenvoudige hijstoestellen; stokers van vaste
mobiles; préposés aux appareils simples de levage. of beweegbare stoommachines; voerlui.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-7f1d17a2c7c0ae515dcf59c8 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 7. Catégorie II A. Art. 7. Categorie II A.
Appartiennent à la catégorie II A, les ouvriers visés à l’article 6 qui Tot de categorie II A behoren de arbeiders bedoeld in artikel 6 die
selon l’appréciation de l’employeur ont une aptitude supérieure à la naar het oordeel van de werkgever blijk geven van een meer dan
moyenne. gemiddelde bekwaamheid.
Dans les entreprises de marbrerie et de taille de pierre bleue et In de ondernemingen van marmerbewerking en in de ondernemin-
blanche, les ouvriers tels que visés à l’article 6 sont considérés comme gen waar witte en blauwe steen wordt gehouwen, worden de arbeiders
des ouvriers de la catégorie Il A. zoals bedoeld in artikel 6 beschouwd als arbeiders van de catego-
rie II A.
Les chauffeurs de véhicules automobiles utilitaires de moins de De chauffeurs van bedrijfsvoertuigen met een laad- vermogen van
18 tonnes de charge utile sont considérés comme des ouvriers de la minder dan 18 ton worden beschouwd als arbeiders van de catego-
catégorie II A. rie II A.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-f0d4151a0fc2f7ae704f606d (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 8. Catégorie III. Art. 8. Categorie III.
Appartiennent à la catégorie III, les ouvriers qui possèdent la Tot de categorie III behoren de arbeiders die hun vak grondig
connaissance approfondie d’un métier qui ne s’acquiert qu’à la faveur kennen, welke kennis slechts verworven wordt dankzij een ernstige
d’un apprentissage sérieux, soit à l’atelier ou sur un chantier, soit dans leertijd in de werkplaats, op de bouwplaats of in een vakschool, en dit
une école professionnelle et exercent celui-ci depuis trois ans au moins vak sedert ten minste drie jaar met een normale vaardigheid en een
avec une habileté et un rendement normal. normaal rendement uitoefenen.
Cette période de trois ans peut être réduite, selon l’appréciation de Dit driejarig tijdvak kan naar het oordeel van de werkgever worden
l’employeur : verminderd :
- pour les ouvriers porteurs d’un diplôme de fin d’études d’une école - voor de arbeiders die in het bezit zijn van een einddiploma,
professionnelle; uitgereikt door een vakschool;
- pour les ouvriers affectés à la démolition et au retrait de l’asbeste ou - voor de afbrekers en verwijderaars van asbest of van asbest-
de matériaux contenant de l’asbeste. houdende materialen.
Sont notamment exercés par des ouvriers de la catégorie III, Voor zover aan bovenvermelde eisen is voldaan, worden onder meer
pour autant que soient remplies les conditions formulées ci-dessus, volgende taken en beroepen door arbeiders van de categorie III
les fonctions et métiers suivants : uitgeoefend :
- Travaux généraux de construction : asphalteurs; bétonneurs- - Algemene bouwwerken : asfaltwerkers; asfalthakkers en asfalt-
spécialistes; boiseurs de galeries; boute-feux; carreleurs; charpentiers; profielmeters van koolwaterstofbeton; bestuurders van mixer-wagen;
charpentierscoffreurs; conducteurs de camion-mixer; conducteurs de bestuurders van een voertuig met grindzuiger; betonpolijstersspecialis-
véhicule avec aspirateur de grenailles; couvreurs en ardoises ou en ten; betonwerkerspecialisten; bevloerders; bouwslopers-specialisten;
tuiles; cimentiers; débiteurs-appareilleurs de pierres opérant de manière bestuurders van stamp- en trilmachines voor wegenwerken; bouw-
```

### pc124-worker-categories-cao-binding-2015-04-10 p-b256d3d1dc83811d2733949d (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-e66567acab60cdc8a8565a3b (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-ae9af0b546140dc8994fe9d5 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-66cde40cb009c8bfec8c7e1c (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
- excavateurs à godets sur chenilles, diesel ou électriques; - emmergraafmachines op rupsbanden, diesel of elektrisch;
- grues-portique; - portaalkranen;
- grues-tour d’une capacité minimum de 50 tonnes/mètre; - torenkranen met een minimumcapaciteit van 50 ton/meter;
- machines racleuses pour revêtement hydrocarboné; - wegenschaafmachines voor koolwaterstofverhardingen;
- motor-scrapers diesel à 2 ou 3 essieux, autochargeurs, diesel- - dieselmotorscrapers met 2 of 3 assen, zelfladers, diesel of elektrisch;
électriques;
- niveleuses automotrices diesel; - nivelleermachines met dieselmotor;
- pelles mécaniques, excavateurs à grappin ou draglines, sur - lepelexcavatoren, grijpers of draglines, op rupsbanden, elektrisch,
chenilles, électriques, diesel ou die- sel-électrique; diesel of dieselelektrisch;
- pelles mécaniques, excavateurs à grappin ou draglines sur châssis- - lepelexcavatoren, grijpers of draglines op vrachtwagen gemonteerd;
camion;
- pelles mécaniques et excavateurs à commande hydraulique sur - hydraulische bediende lepelexcavatoren en graaf- machines, op
chenilles ou sur châssis-camion; rupsbanden of op vrachtwagen ge- monteerd;
- pelleteuses et chargeurs diesel, sur chenilles ou sur pneus; - grondverplaatsers en dieselladers, op rupsbanden of luchtbanden;
- pushers dozers sur pneus; - duwtractoren op luchtbanden;
- rouleaux compresseurs diesel tricycles ou tandem à bandages lisses, - dieselwalsrollen (type ″driewieler″ of ″tandem″) met gladde
vibrants à bandages lisses automoteurs; loopvlakken, motorisch aangedreven trilwalsen met gladde loop-
vlakken;
- tracteurs sur chenilles équipés avec angledozer ou bulldozer à - trekkers op rupsbanden uitgerust met hydraulisch bediende
commande hydraulique, diesel, à transmission mécanique ou power angledozer of bulldozer, diesel, met handbediende of automatische
```

### pc124-worker-categories-cao-binding-2015-04-10 p-0f1e3e103e7956f293c9072e (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
shift; overbrenging;
- vibro-finisseuses avec correcteur pour routes en béton; - trilafwerkmachines met effenaar voor betonwegen;
- vibro-finisseuses pour revêtements hydrocarbonés, avec et sans - trilafwerkmachines voor koolwatersofverhardingen, met of zonder
tapis d’alimentation, avec et sans trémie; toevoerband, met of zonder laadtrechter;
- vibro-finisseuses pour routes en béton de ciment. - trilafwerkmachines voor cementbetonwegen.
Sont également considérés comme des ouvriers de la catégorie IV : Worden eveneens beschouwd als arbeiders van de categorie IV :
- ouvriers polyvalents; - polyvalente arbeiders;
- fumistes; - ovenmetsers;
- les conducteurs de grue sur pneus dont les pneus sont indispen- - de bestuurders van kranen op luchtbanden waarvan de lucht-
sables pour l’exécution de travaux sur chantier; banden noodzakelijk zijn voor de uitvoering van de werken op de
bouwplaats;
- les mécaniciens d’atelier travaillant soit en atelier, soit au dépannage - de werkhuismecaniciens werkzaam in het werkhuis of die herstel-
sur chantier; lingen uitvoeren op de bouwplaats;
- les mécaniciens capables d’entretenir et de réparer les véhicules, les - de mecaniciens die voertuigen kunnen onderhouden en herstellen,
soudeurs, les électriciens occupés dans les ateliers de réparation et de lassers, de elektriciens die tewerkgesteld zijn in de reparatie- en
d’entretien des entreprises ainsi que les électriciens-installateurs occu- onderhoudswerkplaatsen van de ondernemingen evenals de elektriciens-
pés par les entreprises du gros œuvre, qui participent à l’installation des installateurs die tewerkgesteld worden door de ruwbouwondernemin-
chantiers et à leur entretien, pour autant qu’ils répondent aux gen die meewerken aan de inrichting en het onderhoud van bouw-
conditions prescrites aux articles 9 et 10; plaatsen, voorzover zij voldoen aan de in de artikelen 9 en 10 gestelde
voorwaarden;
```

### pc124-worker-categories-cao-binding-2015-04-10 p-6707a7a4d48794e1501d1322 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
- les opérateurs de goudronneuse sur camion avec rampe de - de bedienaars van teersproeimachines op vrachtwagen voor
répartition pour enduisage; bestrijking;
23732 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
b) dans les entreprises s’occupant de la couverture des constructions, b) in de dakbedekkingsondernemingen kan het aantal arbeiders van
le nombre d’ouvriers de la catégorie IV peut excéder la proportion d’un de categorie IV de verhouding van één op drie tewerkgestelde
ouvrier par tranche de trois ouvriers occupés, quelle que soit la arbeiders overtreffen, ongeacht de beroepsbekwaamheid van deze
qualification professionnelle de ceux-ci; laatsten;
c) dans les entreprises s’occupant d’installations sanitaires, d’instal- c) in de ondernemingen voor het plaatsen van sanitaire installaties,
lations de chauffage au gaz, de plomberie et de zinguerie, le nombre gasverwarmingsinstallaties, de ondernemingen van lood- en zink-
d’ouvriers de la catégorie IV peut excéder la proportion d’un ouvrier bewerking, kan het aantal arbeiders van de categorie IV de verhouding
par tranche de quatre ouvriers occupés, quelle que soit la qualification van één op vier tewerkgestelde arbeiders overschrijden, ongeacht de
professionnelle de ceux-ci; beroepsbekwaamheid van deze laatsten;
d) dans les entreprises de carrelage : tous les ouvriers dénommés d) in de tegelzettersondernemingen, al de zogenaamde ″tegelplaatsers-
″carreleurs-poseurs de faïence″; plaatsers van gleiswerk″;
e) dans les entreprises s’occupant d’installations de chauffage central, e) in de ondernemingen voor het plaatsen van centrale verwarmingsin-
ventilation et tuyauterie industrielles : tous les monteurs-soudeurs; stallaties, nijverheidsventilatie en -leidingen : al de monteerders-lassers;
f) dans les entreprises s’occupant de plafonnage, cimentage, rejoin- f) in de ondernemingen voor stukadoors-, cement- en voegwerk en in
toyage et dans celles occupant des ornemanistes et staffeurs : les die waar ornemanisten en stafwerkers tewerkgesteld zijn : de geschoolde
ouvriers qualifiés dénommés ″plafonneurs-traceurs de moulures″ et arbeiders ″stukadoorsafschrijvers van lijstwerk″ en ″similistukadoors″
″plafonneurs de simili″. genaamd.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-3026227a0bdd2e02567efd58 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
deze loonbijslag.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-940480ddfdeba0f123422c75 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 11. Degré de qualification professionnelle pour les ouvriers Art. 11. Graad van beroepsbekwaamheid van de arbeiders die
exerçant certaines tâches ou fonctions inhérentes au travail du béton zekere taken of functies eigen aan het werk van stortklaar beton
préparé uitvoeren
Les tâches et fonctions des ouvriers qui s’occupent de la fabrication De taken en functies van de arbeiders die zich bezig houden met de
et/ou du transport du béton préparé ainsi que de l’entretien sont bereiding of het vervoer van stortklaar beton en met het onderhoud
rémunérées au niveau de la qualification figurant en regard de chacune worden beloond aan het niveau dat tegenover hun kwalificatie staat :
d’elles :
a) ouvriers occupés à la fabrication et/ou au transport du béton a) arbeiders die zich bezighouden met de bereiding en/of vervoer
préparé : van stortklaar beton :
- catégorie I : préposés au nettoyage des cours, locaux, réfectoires, - categorie I : werklui belast met het schoonmaken van binnenplaat-
sanitaires, passerelles et garages; sen, lokalen, eetzalen, sanitair, transportbanden en garages;
- catégorie II : chargeurs, déchargeurs; - categorie II : laders, lossers;
- catégorie III : aide à la production, aide aux pompes, aide - categorie III : hulp bij de productie, hulp bij de pomp, hulplaborant,
laborantin, nouveaux entrants dans le métier de chauffeur camion- nieuwkomers in het beroep van betonmixerchauffeur en pomp-
mixer et de préposé aux pompes; bedienaar;
- catégorie IV : chauffeur camions-mixer et préposé aux pompes, - categorie IV : betonmixerchauffeur en pompbedienaar, na 1 jaar
après 1 an d’expérience dans ce métier, à condition d’avoir obtenu ervaring in dit beroep op voorwaarde dat het attest van betonmixer-
l’attestation de chauffeur camion-mixer et/ou préposé aux pompes. chauffeur en/of pompbedienaar werd behaald. De nieuwkomers die
Les nouveaux entrants qui, au cours de leur première année d’expé- gedurende hun eerste jaar ervaring in deze functie niet werden
rience dans cette fonction, n’ont pas été inscrits à cette formation afin ingeschreven in de opleiding om het bedoelde attest te halen, gaan
```

### pc124-worker-categories-cao-binding-2015-04-10 p-2064c8990f5f888ef1f485aa (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 2. Sans préjudice de la compétence des autres commissions Art. 2. Onverminderd de bevoegdheid van de andere paritaire
paritaires, les conditions de travail stipulées dans la présente conven- comités, zijn de arbeidsvoorwaarden bepaald in deze collectieve
tion collective de travail s’appliquent également à la main-d’œuvre arbeidsovereenkomst ook van toepassing op de arbeiders in dienst van
occupée dans les sections des entreprises visées à l’article 1er pour gedeelten van ondernemingen, zoals bedoeld in artikel 1, die werken
l’exécution de travaux qui ne relèvent pas de l’industrie de la uitvoeren die niet gerekend worden tot het bouwbedrijf, maar die in
construction, mais qui servent essentiellement à la réalisation de l’objet wezen bijdragen tot de verwezenlijking van de hoofdbedrijvigheid van
principal de l’activité de ces entreprises. die ondernemingen.
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-1ec3a6c108d4c166b9866019 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 3. Dit hoofdstuk genomen in uitvoering van artikel 3 van de collectieve arbeidsovereenkomst gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden, hieronder genoemd "collectieve overeenkomst", regelt de arbeidsvoorwaarden van de arbeiders die tewerkgesteld zijn aan boord van het baggermaterieel, voor welke doeleinden dit ook wordt gebruikt. Dit hoofdstuk regelt eveneens de arbeidsvoorwaarden van de arbeiders die na het aanleggen van de dijken op het stort zijn tewerkgesteld, met uitzondering van de arbeiders die tewerkgesteld zijn aan de voorbereiding van het stort en aan het ophogen van de dijken.
Voor de bij deze aanvullende collectieve arbeidsovereenkomst niet beoogde gevallen geldt de collectieve overeenkomst.
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-c7221b6ba3eed084566aa24e (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 4. Het loon van de arbeiders wordt als volgt vastgesteld :
Scheepstypes :
- Hopperzuigers :
Functies - Fonctions
Categorieën - Catégories
Eerste stuurman - Premier officier IV + 15 pct./p.c.
Eerste WTK - Premier mécanicien IV + 10 pct./p.c.
Tweede stuurman, tweede WTK - Officier en second, mécanicien en second IV
Pijpman - Piperman III + 5 pct./p.c.
Derde WTK - Troisième mécanicien III + 3 pct./p.c.
Bootsman - Maître d'équipage III
Matroos, smeerder - Matelot, graisseur II + 5 pct./p.c.
Bij een tewerkstelling in een ploegensysteem waarbij de functies van kapitein of HWTK uitgeoefend worden door werknemers met een arbeidersstatuut, hebben deze werknemers gedurende deze periode recht op het uurloon van eerste stuurman + 10 pct. (voor de functie van kapitein) of eerste WTK + 10 pct. (voor de functie van HWTK).
- Cutterzuigers van 1 500 PK en meer en baggermolens van 600 liter en meer emmerinhoud :
Functies - Fonctions
Categorieën - Catégories
Eerste cutter- of eerste molenbaas - Chef de drague IV + 10 pct./p.c.
Eerste WTK - Premier mécanicien IV + 10 pct./p.c.
Tweede cutter- of tweede molenbaas - Chef de drague adjoint IV
Tweede WTK - Mécanicien en second III
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-e1bce366edea9824e1ae2bd4 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Derde WTK - Troisième mécanicien III + 3 pct./p.c.
Bootsman of achterman - Maître d'équipage ou chef de treuil arrière III
Matroos, smeerder - Matelot, graisseur II + 5 pct./p.c.
- Cutterzuigers van minder dan 1 500 PK en baggermolens van minder dan 600 liter emmerinhoud :
Functies - Fonctions
Categorieën - Catégories
Eerste cutter- of eerste molenbaas - Chef de drague IV + 5 pct./p.c.
Eerste WTK - Premier mécanicien IV + 5 pct./p.c.
Tweede cutter- of tweede molenbaas - Chef de drague adjoint III + 5 pct./p.c.
Tweede WTK - Mécanicien en second III + 5 pct./p.c.
Derde WTK - Troisième mécanicien III + 3 pct./p.c.
Bootsman of achterman - Maître d'équipage ou chef de treuil arrière III
Matroos, smeerder - Matelot, graisseur II + 5 pct./p.c.
- Zelfvarende bakken en sleepboten :
Functies - Fonctions
Categorieën - Catégories
Schipper, motorist - Batelier, motoriste IV
Matroos, smeerder - Matelot, graisseur II + 5 pct./p.c.
Matroos - Matelot II
- Bakkenzuigers :
```

### pc124-cao-2009-05-14-part-time-compulsory-education-pay p-cf9c0910472b7c63962a01a3 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Artikel 1. Deze CAO is van toepassing op de werk- Article 1 e r . La présente convention collective de
gevers van de ondernemingen die ressorteren on- travail s'applique aux employeurs des entreprises
der het Paritair Comité voor het Bouwbedrijf en op ressortissant à la Commission Paritaire de la Cons-
de arbeiders die zij tewerkstellen. truction et aux ouvriers qu'ils occupent.
Onder "arbeiders" verstaat men, de arbeiders en ar- On entend par "ouvriers", les ouvriers et les ouvriè-
beidsters tewerkgesteld krachtens een arbeidsover- res occupés en vertu d'un contrat de travail d'ou-
eenkomst voor werklieden, bedoeld in artikel 2 van vrier, visé à l'article 2 de la loi du 3 juillet 1978 rela-
de wet van 3 juli 1978 betreffende de arbeidsover- tive aux contrats de travail.
eenkomsten.
```

### pc124-cao-2009-05-14-part-time-compulsory-education-pay p-1ca7cbf361873acda07795a8 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Artikel 2. Gelet op de opleidingsperiode van Article 2. Vu que les jeunes ouvriers ont besoin
toepassing op jonge arbeiders en het d'une période de formation, et en vue de faciliter
vergemakkelijken van de integratie van jongeren op l'intégration des jeunes sur le marché du travail, le
de arbeidsmarkt wordt het minimumloon van de salaire minimum des ouvriers soumis à l'obligation
arbeiders onderworpen aan de deeltijdse leerplicht scolaire partielle est fixé comme suit:
als volgt vastgelegd:
Leeftijd % loon arbeider Age % du salaire de
van de catégorie I l'ouvrier de la catégorie I
15jaar 54% 15 ans 54%
15 jaaren 6 maanden 59% 15 ans et 6 mois 59%
16jaar 64% 16 ans 64%
16 jaar en 6 maanden 74% 16 ans et 6 mois 74%
17 jaar 84% 17 ans 84%
17 jaar en 6 maanden 94% 17 ans et 6 mois 94%
18 jaar 100% 18 ans 100%
```

### pc124-cao-2009-05-14-part-time-compulsory-education-pay p-c4611eb99ff4ddd8378cf1d2 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Artikel 3. Deze collectieve arbeidsovereenkomst Article 3. La présente convention collective de
treedt in werking op 1 januari 2009. travail entre en vigueur le 1 e r janvier 2009.
Zij wordt gesloten voor een onbepaalde tijd met Elle est conclue pour une durée indéterminée, étant
dien verstande dat ze te allen tijde kan worden aan- entendu qu'elle peut, en tout temps, être mise en
gepast aan bepalingen van andere in het Paritair concordance avec les dispositions d'autres conven-
Comité voor het Bouwbedrijf gesloten collectieve tions collectives de travail conclues au sein de la
arbeidsovereenkomsten. Commission Paritaire de la Construction.
Zij kan door één der partijen worden opgezegd met Elle peut être dénoncée par l'une des parties,
in achtneming van een opzeggingstermijn van zes moyennant un préavis de six mois, signifié par lettre
maanden. De opzegging wordt betekend bij aange- recommandée au Président de la Commission
tekend schrijven, gericht aan de Voorzitter van het Paritaire de la construction.
Paritair Comité voor het Bouwbedrijf.
Barema arbeiders in deeltijdse leerplicht - CAO - 14/05/2009 - CCT - Barème ouvriers à l'obligation scolaire partielle - 1
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-3c723680a539f7f1bf3f34d1 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
21 FEBRUARI 2014. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 juni 2013, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de vaststelling van specifieke bepalingen met betrekking tot de tewerkstelling van arbeiders in de ondernemingen waarvan de gewone activiteit bestaat in het uitvoeren van baggerwerken (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-2109e81955699d9c951b60e1 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 13 juni 2013, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de vaststelling van specifieke bepalingen met betrekking tot de tewerkstelling van arbeiders in de ondernemingen waarvan de gewone activiteit bestaat in het uitvoeren van baggerwerken.
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-51baf6717d5dbd4c165b16f4 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 21 februari 2014.
FILIP
Van Koningswege :
De Minister van Werk,
Mevr. M. DE CONINCK
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 13 juni 2013
Vaststelling van specifieke bepalingen met betrekking tot de tewerkstelling van arbeiders in de ondernemingen waarvan de gewone activiteit bestaat in het uitvoeren van baggerwerken (Overeenkomst geregistreerd op 10 juli 2013 onder het nummer 116029/CO/124)
```

### pc124-cao-2009-05-14-part-time-compulsory-education-pay-binding-royal-decree-2010-04-28 p-8eab2e664b6b56aec7798a34 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
BELGISCH STAATSBLAD — 16.06.2010 — MONITEUR BELGE 37531
Op de voordracht van de Minister van Werk, Sur la proposition de la Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2009-05-14-part-time-compulsory-education-pay-binding-royal-decree-2010-04-28 p-7a49de0b1dddad44fb83095d (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 14 mei 2009, geslo- du 14 mai 2009, reprise en annexe, conclue au sein de la Commission
ten in het Paritair Comité voor het bouwbedrijf, betreffende de beloning paritaire de la construction, relative à la rémunération des ouvriers
van arbeiders onderworpen aan deeltijdse leerplicht. soumis à l’obligation scolaire partielle.
```

### pc124-cao-2009-05-14-part-time-compulsory-education-pay-binding-royal-decree-2010-04-28 p-aa0c34b9c52d03e3019b71be (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Art. 2. De Minister bevoegd voor Werk is belast met de uitvoering Art. 2. La Ministre qui a l’Emploi dans ses attributions est chargée
van dit besluit. de l’exécution du présent arrêté.
Gegeven te Brussel, 28 april 2010. Donné à Bruxelles, le 28 avril 2010.
ALBERT ALBERT
Van Koningswege : Par le Roi :
De Vice-Eerste Minister La Vice-Première Ministre
en Minister van Werk en Gelijke Kansen, et Ministre de l’Emploi et de l’Egalité des chances,
belast met het Migratie- en asielbeleid, chargée de la Politique de migration et d’asile,
Mevr. J. MILQUET Mme J. MILQUET
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 14 mei 2009 Convention collective de travail du 14 mai 2009
Beloning van arbeiders onderworpen aan deeltijdse leerplicht Rémunération des ouvriers soumis à l’obligation scolaire partielle
(Overeenkomst geregistreerd op 3 augustus 2009 (Convention enregistrée le 3 août 2009
onder het nummer 93292/CO/124) sous le numéro 93292/CO/124)
```

### pc124-cao-2009-05-14-part-time-compulsory-education-pay-binding-royal-decree-2010-04-28 p-a87b3bd30f86edebb8543d79 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op Article 1er. La présente convention collective de travail s’applique
de werkgevers van de ondernemingen die ressorteren onder het aux employeurs des entreprises ressortissant à la Commission paritaire
Paritair Comité voor het bouwbedrijf en op de arbeiders die zij de la construction et aux ouvriers qu’ils occupent.
tewerkstellen.
Onder « arbeiders » verstaat men : de arbeiders en arbeidsters On entend par « ouvriers » : les ouvriers et les ouvrières occupés en
tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du
bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de 3 juillet 1978 relative aux contrats de travail.
arbeidsovereenkomsten.
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-529eb1e5026491ad1fa4269b (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers en de arbeiders van de ondernemingen, behorend tot het Paritair Comité voor het bouwbedrijf, waarvan de gewone activiteit bestaat in het uitvoeren van baggerwerken.
HOOFDSTUK I. - Minimumleeftijd
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-7ed1494b280638212ee21ad5 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 4. Hoofdstuk II van de voormelde collectieve arbeidsovereen- Art. 4. Le chapitre II de la convention collective de travail du
komst van 12 juni 2014 wordt aangevuld met een artikel 11bis luidende 12 juin 2014 précitée est complété avec un article 11bis rédigé comme
als volgt : suit :
″Art. 11bis. De bepalingen over de indeling in categorieën wat betreft ″Art. 11bis. Les dispositions concernant la répartition en catégories en
de arbeiders tewerkgesteld aan de afbraak en/of verwijdering van ce qui concerne les ouvriers occupés à la démolition et/ou retrait
asbest of van asbesthoudende materialen, zijn eveneens van toepassing d’amiante ou de matériaux contenant de l’amiante, sont également
op de arbeiders actief in de verwerking en het afvoeren van zwak d’application aux ouvriers actifs dans le traitement et le retrait des
gebonden asbestafval.″. déchets d’amiante faiblement lié.″.
HOOFDSTUK III. — Geldigheidsduur CHAPITRE III. — Durée de validité
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-4f2e07555a145042635f2497 (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 5. Cette convention collective de travail entre en vigueur le 1er
1 december 2021. décembre 2021.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de Sa durée de validité et ses modalités de dénonciation sont identiques
voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref- à celles de la convention collective de travail précitée du 12 juin 2014
fende de arbeiderscategorieën die zij wijzigt. relative aux catégories d’ouvriers qu’elle modifie.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-edac956af605e33e22b2572b (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 6. De arbeiders bedoeld in artikel 3 van deze collectieve Art. 6. Les ouvriers visés à l’article 3 de la présente convention
arbeidsovereenkomst die in dienst zijn op de datum van inwerkingtre- collective de travail qui sont en service à la date de l’entrée en vigueur
ding van deze collectieve arbeidsovereenkomst, en die het bedoelde de cette convention collective de travail, et qui n’ont pas encore obtenu
persoonscertificaat nog niet behaald hebben, dienen vóór 1 april 2023 le certificat de personne visé, doivent être inscrits avant le 1er avril 2023
ingeschreven te worden in een opleiding om dit persoonscertificaat te dans une formation afin d’obtenir ce certificat de personne, sinon ils
halen, zo niet gaan zij op dat ogenblik automatisch over naar passent automatiquement à ce moment à la catégorie II A.
categorie II A.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 14 octobre 2022.
14 oktober 2022.
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2022/205865] [2022/205865]
14 OKTOBER 2022. — Koninklijk besluit waarbij algemeen verbin- 14 OCTOBRE 2022. — Arrêté royal rendant obligatoire la convention
dend wordt verklaard de collectieve arbeidsovereenkomst van collective de travail du 26 janvier 2022, conclue au sein de la
26 januari 2022, gesloten in het Paritair Comité voor het bont en Commission paritaire de la fourrure et de la peau en poil, relative
kleinvel, betreffende het stelsel van werkloosheid met bedrijfstoe- au régime de chômage avec complément d’entreprise pour les
slag voor de werknemers met een lange loopbaan (1) travailleurs ayant une carrière longue (1)
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-db02e47b4ea6e71e7522cf8d (cited by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
98918 BELGISCH STAATSBLAD — 22.12.2022 — MONITEUR BELGE
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2022/205886] [2022/205886]
14 OKTOBER 2022. — Koninklijk besluit waarbij algemeen verbin- 14 OCTOBRE 2022. — Arrêté royal rendant obligatoire la convention
dend wordt verklaard de collectieve arbeidsovereenkomst van collective de travail du 20 janvier 2022, conclue au sein de la
20 januari 2022, gesloten in het Paritair Comité voor het bouwbe- Commission paritaire de la construction, modifiant la convention
drijf, tot wijziging van de collectieve arbeidsovereenkomst van collective de travail du 12 juin 2014 relative aux catégories
12 juni 2014 betreffende de arbeiderscategorieën (1) d’ouvriers (1)
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-e179d7d73ca70c0243586f34 (context by lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d, lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre du Travail,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### fps-employment-posting-sheet-pc124-en p-22b95f25081e7fc30208f2da (cited by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e)

```text
Art. 8. This CLA comes into effect on 1 July 2014 and is concluded for an indefinite period
2.2.5 Overtime and work on Saturday
R.D.213 on working in companies governed by the JBC 124 (R.D. 26/09/1983 – B.O.G. 07/10/1983)
amended by the Law of 28 April 2010 containing various provisions (B..OG. 10/05/2010)
amended by the Law of 23 April 2015 on the promotion of employment (B.O.G. 27/04/2015)
amended by the Law of 12 December 2021 amending R.D.213( B.O.G. 10/01/2022
Art.7 §1 is amended by the Law of 28 April 2010 and by Law of 12 December 2021
Art7 §2 is amended by the Law of23 April 2015.
2.2.5.1 Measures to reduce short-time unemployment
```

### fps-employment-posting-sheet-pc124-en p-6f195a710def9d1c0ab605dd (cited by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e)

```text
Art. 7. § 1. In companies, the working time limits laid down by art.19 of the Labour Act of 16/03/1971,
may be exceeded by 180 hours per calendar year during the summer period or a period of intense
activity, to the extent of up to 1 hour and 30 minutes per day, paid at the normal wage.
For each additional hour compensatory rest days may be allocated or a wage supplement of 20% may
be awarded, at the discretion of the blue-collar worker, before the end of the payment period in which
these hours are performed.
JC 124 15
Latest modification: 13/10/2026
In the absence of choice referred to in the preceding paragraph before the end of the payment period,
compensatory days of rest shall be allocated.
The allocation of compensatory days of rest is done by mutual agreement within the twelve months
following the period in which the limits were exceeded, in proportion to one day of rest per 8 additional
hours worked. If compensatory days of rest are granted, the additional hours worked, notwithstanding
the provisions of art. 9 of the Act of 12/04/1965 on the protection of the wages of blue collar workers,
are paid at the time that compensatory rest is granted.
```

### fps-employment-posting-sheet-pc124-en p-3c1444c69cc4a3119acd70e8 (cited by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e)

```text
§ 2. Notwithstanding the prohibition of Saturday work referred to in art. 4, 2 °, of the Act of 06/04/1960
concerning the execution of building activities and without prejudice to other provisions adopted
under national law, allowing Saturday work, work may be performed on Saturday in the companies for
96 hours per calendar year and per blue collar worker.
At the discretion of the worker before the end of the payment period in which these hours on Saturday
were performed, may be granted compensatory days of rest. A wage supplement of 50% is allocated
per hour performed on a Saturday, regardless of whether was chosen for the allocation of
compensatory days of rest or not. If the worker chooses the allocation of compensatory days of rest,
the wage allowance is paid at the time of the performance of the work and the normal wage,
notwithstanding the provisions of art. 9 of the Act of 12/04/1965, at the moment of taking the
compensatory rest. The number of hours worked on Saturday shall be deducted of the number of
hours specified in § 1, 1st paragraph.
The cases in which may be worked on Saturday are :
1. work that cannot be carried at any other time;
2. work for which the simultaneous execution of construction activities and other activities in the
same place may constitute a risk to the safety and / or health of the workers or third parties;
3. work which for technical reasons cannot be combined with other activities.
Working on Saturdays is always done on a voluntary basis.
2.2.5.2 Final provisions
Art.15. This order comes into effect on 1 January 1983.
```

### fps-employment-posting-sheet-pc124-fr p-564f3c452a33c68f9761aa2c (context by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e)

```text
Art. 8. La présente convention collective de travail entre en vigueur le 1er juillet 2014. Elle est conclue
pour une durée indéterminée.
2.2.5 Heures supplémentaires et travail du samedi
AR n° 213 relatif à la durée du temps de travail dans les entreprises ressortissant à la compétence de la CP de
la construction (A.R .26/09/1983 – M.B. 07/10/1983)
modifié par la loi du 28 avril 2010 portant des dispositions diverses – (M.B. 10/05/2010)
et par la loi du 23 avril 2015 concernant la promotion de l'emploi (M.B. 27/04/2015)
par la loi du 12 décembre 2021 modifiant l'arrêté royal n° 213. (M.B. 10/01/2022)
Art.7§1 est modifié par la loi du 28 avril 2010 et par la loi du 12 decembre 2021
Art.7§2 est modifié par la loi du 23 avril 2015
2.2.5.1 Mesures tendant à la diminution du chômage partiel
```

### fps-employment-posting-sheet-pc124-fr p-b2d961c6fef18176a4f06daa (cited by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e)

```text
Art 7 § 1er. Dans les entreprises les limites à la durée du temps de travail fixée par l'article 19 de la loi
du 16/03/1971 sur le travail peuvent être dépassées à concurrence de 180 heures par année civile
pendant la période d'été ou pendant une période d'intense activité à raison de maximum une heure
trente minutes par jour, rémunérée au salaire normal.
Au choix du travailleur avant la fin de la période de paie dans laquelle ces heures sont prestées, des
jours de repos compensatoires peuvent être accordés ou un complément de salaire de 20% par heure
complémentaire peut être accordé.
A défaut du choix visé dans l'alinéa précédent avant la fin de la période de paie, des jours de repos
compensatoires sont octroyés.
L'octroi des jours de repos compensatoires se fait en concertation dans les douze mois qui suivent la
période pendant laquelle les limites ont été dépassées, à raison de 1 jour de repos par 8 heures de
prestation complémentaire. Au cas où des jours de repos compensatoires sont accordés, les heures
prestées en complément, sont payées au moment où le repos compensatoire est accordé, par
dérogation aux dispositions de l'article 9 de la loi du 12/04/1965 relative à la protection de la
rémunération des travailleurs.
CP 124 16
Dernière adaptation: 13/10/2026
```

### fps-employment-posting-sheet-pc124-fr p-2e11a8c0aefc76448c6aa7ae (context by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e)

```text
§ 2. Par dérogation à l'interdiction de travailler le samedi visée à l'article 4, 2°, de la loi du 06/04/1960
concernant l'exécution de travaux de construction et sans préjudice des autres dispositions prises en
vertu d'une loi qui permettent de travailler le samedi, dans les entreprises visées à l'article 1er, il est
permis au travailleur de travailler le samedi à concurrence de 96 heures par année civile
Au choix du travailleur, avant la fin de la période de paie pendant laquelle ces heures ont été prestées
le samedi, les jours de repos compensatoires peuvent être accordés. Un sursalaire de 50% est
accordé par heure prestée le samedi, qu'il ait opté pour des jours de repos compensatoires ou non. Si
le travailleur opte pour l'octroi de jours de repos compensatoires, ce sursalaire est payé au moment où
les prestations sont effectuées et le salaire normal, en dérogation aux dispositions de l'article 9 de la
loi du 12/04/1965 relative à la protection de la rémunération des travailleurs, au moment de prendre le
repos compensatoire. Le nombre d'heures prestées le samedi vient en déduction du nombre d'heures
mentionnées au § 1er, alinéa 1er.
Les situations qui permettent de travailler le samedi sont :
1. les travaux qui ne peuvent être exécutés à aucun autre moment ;
2. les travaux pour lesquels l'exécution simultanée d'activités de construction et d'autres
activités au même endroit comporte un risque important pour la sécurité et/ou la santé des
travailleurs ou des tiers;
3. les travaux qui ne sont pas compatibles avec d'autres activités pour des raisons techniques.
Le travail du samedi se fait toujours sur base volontaire.
2.2.5.2 Dispositions finales.
```

### fps-employment-posting-sheet-pc124-en p-9a5c92581bc185db0efa7d86 (context by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e)

```text
Art. 7. Hours worked at night, between 10 pm and 6 a.m., are paid at 125% of the wages. In this case,
there is also a half-hour lunch break granted without loss of pay.
For work undergoing the influence of the tides (such as work on dikes and breakwaters), the hours
worked in the morning between 6 a.m. and 7 a.m. and in the evening between 6 p.m. and 10 p.m. are
paid at 115% of the wages.
2.2.4.1 Validity
```

### royal-decree-213-1983 p-14076ff1293f4eedae72d238 (context by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e; excerpt; retrieve the complete passage with source.passages)

```text
Art. 6. Het loon van de inhaalverlofdagen wordt gefinancierd door een bijdrage aan het Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf, waarvan de inning en invordering geschieden door de Rijksdienst voor sociale zekerheid.
Voor het jaar 1983 is de bijdrage gelijk aan 2,5 pct. van het op 108 pct. gebrachte bedrag van alle lonen over het jaar 1982, zoals dat bedrag blijkt uit de aangiften welke met betrekking tot de in artikel 1 bedoelde werklieden aan de Rijksdienst zijn gedaan door de werkgevers die gedurende één van de eerste drie kwartalen van 1983 werklieden in dienst zullen hebben gehad.
Het bedrag van de bijdrage maakt het voorwerp uit van een debetbericht, verzonden aan de werkgevers door de Rijksdienst in de loop van de maand september 1983 en opgesteld door voornoemde Dienst op basis van de loongegevens in zijn bezit op dat ogenblik. De bijdrage is verschuldigd op 30 september 1983 en dient te worden betaald aan de Rijksdienst ten laatste op 31 oktober 1983.
Voor het jaar 1984 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebracht bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden respectievelijk voor het vierde kwartaal van 1983, het eerste, het tweede en het derde kwartaal van 1984. De bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen geind.
(Voor het jaar 1985 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1984, en voor het eerste, tweede en derde kwartaal van 1985. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geind.
Voor het jaar 1986 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1985, en voor het eerste, tweede en derde kwartaal van 1986. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geind.
Deze bepalingen zullen niet van toepassing zijn indien het paritair comité voor het bouwbedrijf de overeenkomst sluit, bedoeld in artikel 23, § 3.) <W 1985-01-22/30, art. 40, 002>
(Voor het jaar 1987 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct, gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1987. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.
Voor het jaar 1988 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1987 en voor het eerste, tweede en derde kwartaal van 1988. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.) <KB492 1986-12-31/39, art. 2, § 1, 003>
(Voor het jaar 1989 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1988 en voor het eerste, tweede en derde kwartaal van 1989. Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, geïnd.
Voor het jaar 1990 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1989, en voor het eerste, tweede en derde kwartaal van 1990. Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, geïnd.) <W 1988-12-30/31, art. 107, 004; Inwerkingtreding : 1989-01-01>
(Voor het jaar 1991 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1990 en voor het eerste, tweede en derde kwartaal van 1991. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.
Voor het jaar 1992 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1991 en voor het eerste, tweede en derde kwartaal van 1992. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.) <W 1991-07-20/31, art. 97, 007; Inwerkingtreding : 1991-08-11>
(Wanneer de Koning, op grond van artikel 2, derde lid, het recht op een aantal rustdagen vaststelt voor de jaren na 1992, (tot 2000) bepaalt Hij eveneens, bij in een Ministerraad overlegd besluit, de bijdrage alsmede de berekeningsbasis ervan. De bijdrage wordt per kwartaal samen met de sociale-zekerheidsbijdragen geïnd.) <W 1990-12-29/30, art. 167, 006; Inwerkingtreding : 1991-01-01> <W 2000-08-12/62, art. 170, 1°, 008; Inwerkingtreding : 10-09-2000>
(Voor de jaren na 2000 is de bijdrage gelijk aan 2,6 % van het op 108 % gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en respectievelijk voor het vierde kwartaal van het voorafgaande jaar, en voor het eerste, tweede en derde kwartaal van het betrokken jaar. Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, geïnd.) <W 2000-08-12/62, art. 170, 2°, 008; Inwerkingtreding : 10-09-2000>
De opbrengst van de bij dit besluit vastgestelde bijdrage, verminderd met de inningskosten, wordt door de Rijksdienst aan het Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid overge
[... 412 more characters]
```

### royal-decree-213-1983 p-20dca576856104e5d0c74265 (cited by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e)

```text
Art. 7.<W 2008-06-08/31, art. 63, 011; Inwerkingtreding : 26-06-2008> § 1. In de ondernemingen bedoeld in artikel 1, kunnen de grenzen van de arbeidsduur, vastgesteld bij artikel 19 van de arbeidswet van 16 maart 1971, overschreden worden [1 met 180 uren]1 per kalenderjaar gedurende de zomerperiode of een periode van intense activiteit, [3 naar rato van maximum één uur en dertig minuten per dag]3, bezoldigd tegen het normale loon.
Naar keuze van de arbeider voor het einde van de betaalperiode waarin deze uren worden gepresteerd, kunnen inhaalrustdagen toegekend worden of kan een loontoeslag van 20 % per bijkomend uur toegekend worden.
Bij ontstentenis van de in het vorige lid bedoelde keuze vóór het einde van de betaalperiode, worden inhaalrustdagen toegekend.
De toekenning van inhaalrustdagen gebeurt in onderling overleg [3 binnen de twaalf maanden]3 volgend op de periode waarin deze grenzen werden overschreden, naar rato van één rustdag per acht bijkomend gepresteerde uren. In geval er inhaalrustdagen worden toegekend, worden de bijkomend gepresteerde uren, in afwijking van de bepalingen van artikel 9 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, betaald op het ogenblik dat de inhaalrust wordt toegekend.
[1 Voor de eerste 130 uren van de in het eerste lid bedoelde overschrijding van de grenzen van de arbeidsduur dient de werkgever vooraf het akkoord van de meerderheid van de vakbondsafvaardiging te verkrijgen. Bij ontstentenis van een vakbondsafvaardiging wordt de voorzitter van het paritair comité geïnformeerd.]1
[1 Voor de 50 uren die bovenop de eerste 130 uren bedoeld in het vorig lid gepresteerd worden, dienen de bepalingen van paragraaf 2, vierde tot zesde lid, te worden nageleefd.]1
§ 2. In afwijking van het verbod op zaterdagwerk bedoeld in artikel 4, 2°, van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken en onverminderd andere bepalingen genomen krachtens een wet, die zaterdagwerk mogelijk maken, kan er in de ondernemingen bedoeld in artikel 1, op zaterdag gewerkt worden [2 gedurende 96 uren]2 per kalenderjaar per arbeider.
Naar keuze van de arbeider voor het einde van de betaalperiode waarin deze uren op zaterdag werden gepresteerd, kunnen inhaalrustdagen toegekend worden. Er wordt een loontoeslag van 50 % toegekend per uur gepresteerd op zaterdag, ongeacht of er gekozen wordt voor de toekenning van inhaalrustdagen of niet. Indien de arbeider voor de toekenning van inhaalrustdagen kiest wordt deze loontoeslag betaald op het ogenblik van het verrichten der prestaties en het normale loon, in afwijking van de bepalingen van artikel 9 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, op het ogenblik van het nemen van de inhaalrust. Het aantal uren gepresteerd op zaterdag komt in mindering van het aantal uren bepaald in § 1, eerste lid.
De gevallen waarin op zaterdag kan gewerkt worden, zijn :
1° de werken die op geen enkel ander ogenblik kunnen uitgevoerd worden;
2° de werken waarbij de gelijktijdige uitvoering van bouwactiviteiten en andere activiteiten op dezelfde plaats risico's inhoudt voor de veiligheid en/of gezondheid van de werknemers of derden;
3° de werken die om technische redenen niet combineerbaar zijn met andere activiteiten.
Voor het werken op zaterdag is het akkoord vereist van de meerderheid van de vakbondsafvaardiging. Bij ontstentenis van een vakbondsafvaardiging, kan er op zaterdag gewerkt worden mits de werkgever een protocol van toetreding tot de regeling ondertekent samen met minstens één arbeider. Dit protocol moet medeondertekend worden door de gewestelijke vakbondssecretarissen indien aanwezig in het gewest, van wie de handtekening rechtstreeks of na tussenkomst van de lokale beroepsorganisatie wordt bekomen. De gewestelijke vakbondssecretarissen beschikken over een termijn van veertien dagen om het protocol te ondertekenen dan wel hun weigering kenbaar te maken.
In geval van weigering wordt via plaatselijk overleg getracht een verzoening te bereiken. Bij het uitblijven van een oplossing na uitputting van het plaatselijk overleg, maakt de meest gerede partij het geschil aanhangig bij het verzoeningsbureau van het paritair comité.
Het protocol van toetreding tot de regeling is geldig voor de duur van één jaar en wordt behoudens protest stilzwijgend hernieuwd.
Het werken op zaterdag gebeurt steeds op vrijwillige basis. De vrijwilligheid van de arbeider moet vastgesteld worden in een schriftelijk akkoord uiterlijk op het tijdstip van de aanvang der werkzaamheden, ondertekend door de arbeider en de werkgever. Dit schriftelijk akkoord wordt bewaard op de bouwplaats.
----------
(1)<W 2010-04-28/01, art. 113, 012; Inwerkingtreding : 20-05-2010>
(2)<W 2015-04-23/01, art. 18, 014; Inwerkingtreding : 27-04-2015>
(3)<W 2021-12-12/11, art. 2, 015; Inwerkingtreding : 20-01-2022>
```

### royal-decree-213-1983 p-e9fbc1d0454f447ff2b0bcef (context by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e)

```text
Art. 8.
<Opgeheven bij W 2010-04-28/01, art. 114, 012; Inwerkingtreding : 20-05-2010>
HOOFDSTUK 5. _ Bijzondere bepalingen.
```

### fps-employment-posting-sheet-pc124-en p-64807aaa6661ed3ad0e1451c (context by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e)

```text
2.2.6 Bad weather
R.D. of 16 December 1981 (R.D. 16/12/1981 – B.O.G. 16/01/1982)
amended by R.D. of 3 May 1999 (R.D. 03/05/1999 – B.O.G. 23/06/1999)
Art.1bis is added by R.D. of 3 May 1999
Art.1. Companies with the following normal activity:
• Construction of buildings by companies and individuals for their own account or for the sale
of these buildings;
• Renting equipment to building companies;
• Sea and river work, including re-floating of boats and ships, as well as the removal of wrecks;
• Dredging;
• Earthworks, including drilling, deep drilling, digging of wells, drainage and lowering of the
water table;
• Foundation work, including piles, pile planks and land improvement by whatever system;
• Work on roads, work on landing strips, bicycle paths, jointing, paving and road signalling;
JC 124 16
Latest modification: 13/10/2026
• Masonry and concrete work, laying of sewers and building factory chimneys;
• Manufacture and also assembling pre- cast elements, provided these activities are carried out
mainly by the company;
• Assembling pre-cast elements;
```

### labour-act-1971 p-e91eee8a8c761096426c99ac (context by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Artikel 1.Deze wet is van toepassing op de werknemers en op de werkgevers.
Voor de toepassing van deze wet worden gelijkgesteld met:
1° werknemers: de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon [1 , behoudens de personen die prestaties verrichten in de zin van hoofdstuk 1 en 2 van titel 2 van de wet van 18 juli 2018 betreffende de economische relance en de versterking van de sociale cohesie, voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1° bis, van het Wetboek van de inkomstenbelastingen 1992]1 [2 , behoudens de personen die prestaties verrichten in de zin van de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet]2;
2° werkgevers: de personen die de onder 1°, genoemde personen tewerkstellen;
3° een bedrijfstak: de groepen van werkgevers en met werkgevers gelijkgestelde personen, die buiten het bedrijfsleven een gelijke of verwante activiteit uitoefenen;
4° een bedrijf: de inrichtingen van de werkgevers en met werkgevers gelijkgestelde personen, die een activiteit buiten het bedrijfsleven uitoefenen.
----------
(1)<W 2018-07-18/03, art. 33, 040; Inwerkingtreding : 20-02-2018>
(2)<W 2020-12-24/08, art. 49, 044; Inwerkingtreding : 01-01-2021>
```

### labour-act-1971 p-d0b525ae0915dfbbda2ec0e4 (cited by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Art. 2. <W 1992-08-05/42, art. 6, 008; Inwerkingtreding : 01-02-1993> Voor de toepassing van deze wet wordt verstaan onder " jeugdige werknemers " : minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht.
De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar.
```

### labour-act-1971 p-a4d828ee38eeebc38b66f114 (cited by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Art. 3. § 1. De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op: <W 1998-12-04/31, art. 2, 1°, 019; Inwerkingtreding : 27-12-1998>
1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;
2° (Opgeheven) <W 1996-12-06/30, art. 5, 016; Inwerkingtreding : 03-01-1997>;
3° de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;
4° (...); <W 2005-07-20/41, art. 93, 025; Inwerkingtreding : 01-10-2005>
5° het varend personeel van de visserijbedrijven (...); <W 2006-07-20/39, art. 249, 026; Inwerkingtreding : 07-08-2006>
6° (...) <W 2002-08-02/45, art. 92, 022 Inwerkingtreding : 29-08-2002>
§ 2. De bepalingen van hoofdstuk III, afdeling 1, die de zondagsrust betreffen, zijn bovendien niet van toepassing op:
1° het varend personeel tewerkgesteld aan werken van vervoer te water, met uitzondering van de werknemers die verbonden zijn door een arbeidsovereenkomst voor binnenschippers;
2° de werknemers tewerkgesteld in onderwijsinstellingen.
§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op: <W 1998-12-04/31, art. 2, 2°, 019; Inwerkingtreding : 27-12-1998>
1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;
2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;
3° de handelsvertegenwoordigers.
```

### labour-act-1971 p-fdb0b025ce4eb15762f41169 (cited by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Art. 30. Voor de toepassing van deze afdeling wordt verstaan onder :
1° feestdagen : de feestdagen vastgesteld met toepassing van de wetgeving op de betaalde feestdagen;
2° overwerk : arbeid verricht boven het aantal arbeidsuren bepaald door of krachtens artikel 31, alsmede de arbeid die als overwerk wordt aangemerkt overeenkomstig artikel 29, § 2, ongeacht of de jeugdige werknemer al dan niet onder de toepassing van afdeling II valt.
(3° Arbeidsduur : de tijd gedurende welke de jeugdige werknemer ter beschikking is van één of meer werkgevers.) <W 1995-03-21/32, art. 6, 012; Inwerkingtreding : 01-05-1995>
```

### labour-act-1971 p-5159e3ed5a47f964ed97d39d (cited by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Art. 31. <W 1995-03-21/32, art. 7, 012; Inwerkingtreding : 01-05-1995> De arbeidsduur voor jeugdige werknemers mag niet meer bedragen dan acht uren per dag en veertig uren per week. De Koning kan op eensluidend advies van het paritair orgaan bedoeld in artikel 47, een hogere dagelijkse en wekelijkse grens vaststellen tot een maximum van tien uren per dag en vijftig uren per week bij toepassing van artikel 26.
```

### labour-act-1971 p-267d9e455235e379c9137f5f (cited by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Art. 32. § 1. (Buiten de zondagsrust moet aan jeugdige werknemers een bijkomende rustdag worden toegekend, onmiddellijk volgend op of voorafgaand aan de zondag.
Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26.) <W 1995-03-21/32, art. 8, 012; Inwerkingtreding : 01-05-1995>
De werkgever die arbeid met toepassing van deze paragraaf doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar.
§ 2. Bovendien kan de Koning, binnen de grenzen bepaald door of krachtens afdeling I en de wetgeving op de betaalde feestdagen, toestaan dat arbeid op zon- en feestdag, zo nodig onder door Hem te stellen voorwaarden, wordt verricht in bepaalde bedrijfstakken, bedrijven of beroepen, voor het uitvoeren van bepaalde werken of voor bepaalde categorieën van jeugdige werknemers.
§ 3. In geen geval mogen jeugdige werknemers meer dan één zondag op twee arbeid verrichten, behalve met voorafgaande toelating van de in § 1, tweede lid, bedoelde ambtenaar.
```

### labour-act-1971 p-d4ab5a3e7943bd6840216d67 (cited by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Art. 33. § 1. Jeugdige werknemers die overwerk verrichten, hebben recht op inhaalrust, waarvan de duur gelijk is aan die van het verrichte overwerk. De inhaalrust wordt op de arbeidsduur aangerekend.
Behoudens afwijking toegestaan door de in artikel 32, § 1, tweede lid, bedoelde ambtenaar wordt de inhaalrust ineens genomen vóór het einde van de week welke volgt op die waarin het overwerk is verricht.
§ 2. (Wanneer jeugdige werknemers op zondagen of op bijkomende rustdagen tewerkgesteld worden, mag de inhaalrust niet minder bedragen dan zesendertig opeenvolgende uren.
Jeugdige werknemers die arbeid op zondagen, bijkomende rustdagen of feestdagen verrichten, hebben recht op inhaalrust overeenkomstig het bepaalde respectievelijk in artikel 16 van deze wet wat betreft de zondagsrust en in de artikelen 11 en 12 van de wet van 4 januari 1974 betreffende de feestdagen.) <W 1995-03-21/32, art. 9, 012; Inwerkingtreding : 01-05-1995>
```

### royal-decree-213-1983 p-260db1982738258eb4f75030 (context by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e)

```text
Tekst
HOOFDSTUK 1. _ Toepassingsgebied.
```

### royal-decree-213-1983 p-5ba80df940dd8236e42b830c (cited by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers die onder het paritair comité voor het bouwbedrijf ressorteren en op de werklieden door hen tewerkgesteld.
HOOFDSTUK 2. _ Vermindering van de arbeidsduur.
```

### royal-decree-213-1983 p-6db6d9cfe8a30502780155aa (context by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e)

```text
Art. 2. <L 1990-12-29/30, art. 166, 006; Inwerkingtreding : 1991-01-01> De in artikel 1 bedoelde werklieden hebben voor 1983 recht op vier rustdagen en voor de jaren 1984 tot 1992 op zes rustdagen.
De Koning bepaalt, na advies van het paritair comité, de data waarop deze rustdagen in 1987, 1988, 1989, 1990, 1991 en 1992 genomen moeten worden.
De Koning kan, na advies van het paritair comité, bij een in Ministerraad overlegd besluit en onder de voorwaarden en volgens de nadere regelen die Hij bepaalt, het recht op een aantal rustdagen vaststellen voor ieder jaar na 1992 (tot 2000). <W 2000-08-12/62, art. 169, 1°, 008; Inwerkingtreding : 10-09-2000>
Hij bepaalt in voorkomend geval, na advies van het paritair comité, de data waarop deze rustdagen genomen moeten worden in het betrokken jaar.
(Voor ieder jaar na 2000, hebben de in artikel 1 bedoelde werklieden recht op zes rustdagen.
De Koning bepaalt, na advies van het paritair comité, de data waarop deze rustdagen in ieder jaar na 2000 genomen moeten worden.) <W 2000-08-12/62, art. 169, 2°, 008; Inwerkingtreding : 10-09-2000>
De in dit artikel bedoelde rustdagen zijn, wat de sociale zekerheid betreft, gelijkgesteld met arbeidsdagen.
```

### labour-act-1971 p-5da024104fd972fcea367939 (context by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
Art. 43bis. <ingevoegd bij W 1995-04-03/44, art. 7, 014; Inwerkingtreding : 15-05-1995> De werkneemsters voor wie één van de in de artikelen 42 of 43 bedoelde maatregelen genomen werden en die bevallen zijn moeten zo vlug mogelijk en uiterlijk acht dagen na het hervatten van het werk, een geneeskundig onderzoek ondergaan.
Naar aanleiding van dit geneeskundig onderzoek kan de geneesheer voorstellen dat één van de in de artikelen 42 of 43 bedoelde maatregelen wordt toegepast, wanneer hij vaststelt dat er nog steeds een risico is voor de veiligheid of de gezondheid van de betrokken werkneemster.
De Koning bepaalt de voorwaarden en de nadere regels, voor de toepassing van dit artikel.
```

### labour-act-1971 p-cfefbe4c84cc587e828a584e (cited by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e)

```text
Art. 44. Zwangere werkneemsters mogen geen overwerk in de zin van artikel 29, § 2, verrichten.
De Koning kan de bepalingen van hoofdstuk III, afdeling 2, die de arbeidsduur betreffen, toepasselijk verklaren op de zwangere werkneemsters die niet onder die bepalingen vallen.
```

### labour-act-1971 p-203d21970c6b22301ebedd20 (context by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e)

```text
Art. 45. (opgeheven) <W 1995-04-03/44, art. 8, 014; Inwerkingtreding : 15-05-1995>
HOOFDSTUK IVbis. [1 - Bescherming van de werkneemster en de werknemer die een vruchtbaarheidsbehandeling of een programma van medisch begeleide voortplanting volgt.]1
----------
(1)<Ingevoegd bij W 2024-03-24/09, art. 2, 048; Inwerkingtreding : 28-04-2024>
```

### labour-act-1971 p-0eee8e198ce7f5e34d6a54a9 (cited by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Art. 28. § 1. De maximumgrenzen van de arbeidsduur bepaald door of krachtens de bepalingen van deze afdeling, mogen worden ingekort ingevolge een algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
§ 2. In de bedrijven of bedrijfstakken waar ongezonde, gevaarlijke of lastige arbeid wordt verricht, kan de Koning de arbeidsduur, zo nodig geleidelijk, onder bepaalde voorwaarden of voor bepaalde categorieën van werknemers, tot (minder dan 40 uren) per week verminderen. <W 20-07-1978, art. 1>
§ 3. De verkortingen van de arbeidsduur die uit de toepassing van deze wet voortvloeien, mogen in geen geval loonsverlaging tot gevolg hebben.
(§ 4. Voor de toepassing van de artikelen 26bis en 29 wordt rekening gehouden met de arbeidsduur zoals vastgesteld bij de collectieve arbeidsovereenkomst (gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités) die in de onderneming van toepassing is zelfs indien deze niet bij koninklijk besluit algemeen verbindend werd verklaard.) <KBN225 7-12-1983, art. 8> <W 1985-01-22/30, art. 82, 002>
```

### labour-act-1971 p-1457fc4996abf1e76d9c1b92 (cited by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Art. 29.<KBN225 07-12-1983, art. 9> § 1. Overwerk wordt betaald tegen een bedrag dat ten minste 50 pct. hoger is dan het gewone loon. Deze vermeerdering bedraagt 100 pct. voor overwerk op zondag of op de rustdagen toegekend krachtens de wetgeving op de betaalde feestdagen.
§ 2. (Voor de toepassing van dit artikel wordt als overwerk aangemerkt, arbeid verricht boven 9 uren per dag of 40 uren per week of boven de lagere grenzen vastgesteld overeenkomstig artikel 28.
In afwijking van het eerste lid wordt de arbeid verricht met naleving van de voorwaarden en de grenzen die van toepassing zijn op een arbeidsregeling bedoeld bij de artikelen 20, [2 20bis, 20bis/1, 20ter, 20quater,]2 22, 1° en 2°, en 23, niet als overwerk aangemerkt.) <W 1985-01-22/30,art. 83, 002>
(§ 3. De Koning kan sommige prestaties van deeltijds tewerkgestelde werknemers, die de bij de vorige paragraaf vastgestelde grenzen niet bereiken, met overwerk gelijkstellen.) <W 1989-12-22/31, art. 183, 006; Inwerkingtreding : 09-01-1990>
(§ 4. Een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités kan toelaten dat de krachtens § 1 verschuldigde toeslag in bijkomende inhaalrust wordt omgezet.
In het kader van dergelijke overeenkomst geeft elk uur overwerk, dat met een toeslag van 50 % moet worden betaald, recht op ten minste een half uur inhaalrust, terwijl elk uur overwerk, dat met een toeslag van 100 % wordt betaald, recht geeft op ten minste één uur inhaalrust.) <W 1993-06-10/32, art. 12, 009; Inwerkingtreding : 10-07-1993>
----------
(1)<W 2017-03-05/03, art. 69, 038; Inwerkingtreding : 01-02-2017>
(2)<W 2022-10-03/06, art. 9, 047; Inwerkingtreding : 20-11-2022>
Afdeling 3. - Arbeidstijdregeling voor jeugdige werknemers.
```

### labour-act-1971 p-334bcb8a1bdca3ad7ce53505 (context by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
Art. 41. <W 1995-04-03/44, art. 3, 014; Inwerkingtreding : 15-05-1995> Voor alle werkzaamheden waarbij zich een specifiek risico kan voordoen van blootstelling aan agentia, procédés of arbeidsomstandigheden, inzonderheid deze waarvan de lijst is vastgesteld door de Koning, evalueert de werkgever de aard, de mate en de duur van deze blootstelling ten einde ieder risico voor de veiligheid of de gezondheid, alsmede iedere terugslag op de zwangerschap of de lactatie van de werkneemster alsmede de gezondheid van het kind te beoordelen en teneinde vast te stellen welke algemene maatregelen moeten worden genomen.
De diensten waaraan met toepassing van de wet van 10 juni 1952 betreffende de gezondheid en de veiligheid van de werknemers, alsmede de salubriteit van het werk en van de werkplaatsen opdrachten inzake arbeidsveiligheid en -gezondheid zijn toevertrouwd worden betrokken bij de in het eerste lid bedoelde evaluatie.
De Koning bepaalt de voorwaarden en de nadere regels volgens welke de in dit artikel bedoelde evaluatie gebeurt.
```

### labour-act-1971 p-556855eba5bccfe33a59db75 (cited by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
Art. 41bis. <ingevoegd bij W 1995-04-03/44, art. 4, 014; Inwerkingtreding : 15-05-1995> De bepalingen van de artikelen 42, 43 en 44 zijn van toepassing op de zwangere werkneemsters, van zodra zij hun werkgever op de hoogte hebben gebracht van hun toestand.
De bepalingen van de artikelen 42, 43, 43bis en 44 zijn van toepassing op de werkneemsters tijdens de lactatie, van zodra zij hun werkgever op de hoogte hebben gebracht van hun toestand.
```

### labour-act-1971 p-18982cf9c145b3edc33bfa04 (context by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
Art. 42. <W 1995-04-03/44, art. 5, 014; Inwerkingtreding : 15-05-1995> § 1. Wanneer er met toepassing van artikel 41 een risico is vastgesteld, neemt de werkgever, rekening houdend met het resultaat van de evaluatie één van de volgende maatregelen aangepast aan het geval van de betrokken werkneemster zodat de blootstelling van de werkneemster aan dit risico wordt vermeden :
1° een tijdelijke aanpassing van de arbeidsomstandigheden of van de risicogebonden werktijden van de betrokken werkneemster;
2° indien een aanpassing van de arbeidsomstandigheden of van de risicogebonden werktijden technisch of objectief niet mogelijk is of om gegronde redenen redelijkerwijze niet kan worden verlangd, zorgt de werkgever ervoor dat de betrokken werkneemster andere in haar toestand toelaatbare arbeid kan verrichten;
3° indien overplaatsing technisch of objectief niet mogelijk is of om gegronde redenen redelijkerwijs niet kan worden verlangd, wordt de uitvoering van de arbeidsovereenkomst van de betrokken werkneemster geschorst of wordt de persoon wiens rechtspositie eenvoudig door de overheid is geregeld vrijgesteld van arbeid.
Voor risico's waaraan elke blootstelling moet worden verboden en waarvan de lijst is vastgesteld door de Koning, moet de werkgever één van de in het eerste lid bedoelde maatregelen onmiddellijk toepassen.
Eén van de in het eerste lid bedoelde maatregelen wordt eveneens toegepast wanneer de werkneemster een gevaar of aandoening aanvoert die met haar toestand verband houdt en aan het verrichten van arbeid kan te wijten zijn, op voorwaarde dat de arbeidsgeneesheer tot wie zij zich richt een risico bedoeld in dit artikel vaststelt.
Onverminderd de bepalingen van artikel 43bis, moet de werkneemster zodra de periode waarvoor één van de in het eerste lid bedoelde maatregelen van toepassing is verstreken is, onder dezelfde voorwaarden als tevoren worden te werk gesteld.
§ 2. De in § 1 bedoelde maatregelen worden voorgesteld door de arbeidsgeneesheer of door een andere geneesheer in de ondernemingen waarin geen beroep op een arbeidsgeneesheer moet worden gedaan. De kosten zijn ten laste van de werkgever.
§ 3. De Koning bepaalt de voorwaarden en de nadere regels betreffende de toepassing van de in dit artikel bedoelde maatregelen.
Hij bepaalt tevens de voorwaarden en de nadere regels volgens welke de werkneemster de verklaring tot ongeschiktheid van de geneesheer kan betwisten.
```

### labour-act-1971 p-cc64248a0e5facaae025e8a0 (context by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Art. 19. De arbeidsduur van de werknemers mag niet meer belopen dan acht uren per dag of 40 uren per week.
Onder arbeidsduur wordt verstaan : de tijd gedurende welke het personeel ter beschikking is van de werkgever.
Op verzoek van het bevoegde Paritair Comité, kan de Koning de tijd bepalen gedurende welke het personeel ter beschikking van de werkgever is, ten aanzien van :
1° de vervoerondernemingen;
2° de werknemers tewerkgesteld aan vervoerwerken;
3° de werknemers tewerkgesteld aan werken die hoofdzakelijk bij tussenpozen worden verricht.
Ten aanzien van de werknemers van de zeevaartondernemingen en van de ondernemingen van vervoer langs de binnenwateren, kan de Koning, op voorstel van het bevoegde Paritair Comité, de modaliteiten van toepassing in het bepaalde in het eerste lid bepalen.
De arbeidsduur van de werknemers tewerkgesteld in de mijnen, groeven en graverijen, bevat de tijd die normaal nodig is om af te dalen naar de plaats van het werk en om ervan terug naar boven te komen of om ervan terug af te dalen.
```

### labour-act-1971 p-9489352f5707f2246a382bf7 (cited by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e)

```text
Art. 19bis. <W 1985-01-22/30, art. 145, 002> De tijd, door een jeugdige werknemer die nog onderworpen is aan de deeltijdse leerplicht zoals bedoeld bij artikel 1, § 1, van de wet van 29 juni 1983 betreffende de leerplicht besteed aan het volgen van onderwijs met beperkt leerplan of aan een voor de vervulling van de leerplicht erkende vorming, wordt als arbeidsduur beschouwd.
```

### labour-act-1971 p-ad623f544f59068205dde56b (context by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e)

```text
Art. 20. § 1. De dagelijkse grens van de arbeidsduur kan op negen uren worden gebracht wanneer de arbeidstijdregeling per week een halve, een hele of meer dan een rustdag behalve de zondag, omvat.
§ 2. Ze kan op tien uren worden gebracht voor de werknemers die wegens de afstand van de werkplaats niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren.
Onder werknemers die niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren, wordt verstaan degenen die gedurende meer dan veertien uren moeten van huis zijn.
De berekening van de uren afwezigheid geschiedt vanaf de woon- of verblijfplaats op basis van de dienstregelingen der gemeenschappelijke vervoermiddelen die de werknemer ter beschikking staan.
De Koning kan de dagelijkse grens waarvan sprake in het eerste lid van deze paragraaf wijzigen. Hij kan eveneens de erin bepaalde regeling uitbreiden tot alle werknemers van een werf of van een werkplaats wanneer de meerderheid van de aldaar tewerkgestelde werknemers niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren.
```

### labour-act-1971 p-46e096d631cc5f1c5a58fbb5 (context by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d, lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Art. 26ter. (opgeheven) <W 1996-07-26/32, art. 39, 015; Inwerkingtreding : onbepaald >
```

### labour-act-1971 p-02f08231cffd1fe35e64f302 (cited by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e, lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Art. 27.<W 1998-12-04/31, art. 6, 019; Inwerkingtreding : 27-12-1998> § 1. Behoudens in de bij de artikelen 22, 2°, en 26, § 1, 1° en 2°, en § 2 bedoelde gevallen mag de arbeidsduur nooit meer dan elf uren per dag noch vijftig uren per week overschrijden, zelfs niet bij de gelijktijdige toepassing van verschillende bepalingen.
§ 2. Wanneer arbeid wordt verricht in toepassing van artikel 22, 2°, is de arbeidsduur evenwel steeds begrensd tot twaalf uren per dag en tot vijftig uren per week. De wekelijkse arbeidsduur kan op zesenvijftig uren worden gebracht wanneer de dagelijkse arbeidsduur acht uren niet overschrijdt. Deze dagelijkse en wekelijkse grenzen kunnen worden overschreden in geval van toepassing van artikel 26, § 1, 1° en 2°, en § 2.
§ 3. De Koning kan de overschrijving van de in §§ 1 en 2 voorziene grens van vijftig uren toestaan in de bedrijfstakken, de categorieën van ondernemingen of de takken van ondernemingen waarin deze grens niet kan worden toegepast, behoudens wanneer de werknemer tewerkgesteld wordt in het kader van een arbeidsregeling bedoeld in artikel 38, § 4.
§ 4. De afwijkingen bedoeld in de artikelen 22, 1° en 2°, 23 en 24 zijn niet van toepassing op de nachtarbeiders wanneer hun werk bijzondere risico's met zich meebrengt of belangrijke lichamelijke of geestelijke spanningen. Voor de toepassing van dit lid dient onder nachtarbeider te worden verstaan, diegene die gewoonlijk tewerkgesteld wordt in een arbeidsregeling bedoeld in artikel 38, § 4.
Deze bijzondere risico's of belangrijke lichamelijke of geestelijke spanningen worden gedefinieerd door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst of bij ontstentenis van een dergelijke collectieve arbeidsovereenkomst, door de Koning. Deze collectieve arbeidsovereenkomst of, bij ontstentenis ervan, de Koning, kan bepaalde van deze afwijkingen geheel of gedeeltelijk toepasselijk verklaren op de nachtarbeiders, bedoeld in het eerste lid.
[1 § 5. De toepassing van de toegestane afwijkingen door deze wet doet geen afbreuk aan de bepalingen van de richtlijn 2003/88/EG van het Europees Parlement en de Raad van 4 november 2003 betreffende een aantal aspecten van de organisatie van de arbeidstijd.]1
----------
(1)<W 2017-03-05/03, art. 6, 038; Inwerkingtreding : 01-02-2017>
```

### pc124-cao-2011-07-01-working-time-organisation p-914bbe914c8d0e05377b1a87 (context by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e)

```text
Artikel 2. Deze CAO heeft tot doel de volgende Article 2. Cette CCT a pour objet de modifier les
CAO's te wijzigen: CCT suivantes :
De CAO van 22 december 2005 betreffende de La CCT du 22 décembre 2005 relative à
arbeidstijdorganisatie; l'organisation du temps de travail;
De CAO van 29 september 2005 tot uitvoering La CCT du 29 septembre 2005 portant exécution
van artikel 26bis van de Arbeidswet van 16 de l'article 26bis de la loi du 16 mars 1971 sur le
maart 1971. travail.
```

### pc124-cao-2011-07-01-working-time-organisation p-919eccf3fff6dcfeb8e4deb9 (cited by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e)

```text
Artikel 3. Artikel 10, § 2 van de voormelde CAO van Article 3. L'article 10, § 2 de la CCT du 22
22 december 2005 wordt aangevuld met het décembre 2005 précitée, est complété avec l'alinéa
volgende lid: suivant:
"De invoering van deze arbeidsregeling is afhankelijk "L'introduction de ce régime de travail dépend de
van het naleven van de toepassingsmodaliteiten l'observation des modalités d'application telles que
zoals de vrijwilligheid voor de werknemer, de l'accord de l'ouvrier, l'application correcte des CCT
correcte toepassing van aile CAO's in het bedrijf, de dans l'entreprise, le règlement de la récupération ou
regeling inzake recuperatie of uitbetaling, de du paiement, l'information sur le suivi de l'AR 213 à
informatie over de opvolging KB 213 aan de la délégation syndicale."
syndicale afvaardig in g ."
```

### pc124-cao-2011-07-01-working-time-organisation p-09e1be44690f30373df69aa8 (context by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e)

```text
Artikel 4. Artikel 4, 2 e lid van de voormelde CAO van Article 4. L'article 4, 2 ème alinéa de la CCT du 29
29 september 2005 wordt vervangen door de septembre 2005 est remplacé par les dispositions
volgende bepalingen: suivantes:
"Zijn niet begrepen in dit maximum van 130 uur per' "Ne sont pas comprises dans ce maximum de 130
jaar waarvoor de arbeider kan kiezen om af te zien heures par année que l'ouvrier peut choisir de ne
van inhaalrust, de uren gebaseerd op artikel 7 van pas récupérer, les heures fondées sur l'article 7 de
het KB nr. 213 van 26 september 1983. l'arrêté royal n° 213 du 26 septembre 1983.
Niettemin, wanneer de onderneming gebruik maakt Néanmoins, lorsque l'entreprise utilise l'article 7 de
van artikel 7 van het voormelde KB nr. 213, en de l'AR n° 213 précité et que l'ouvrier, outre l'application
arbeider, naast de toepassing van deze de ce régime de travail, dépasse également les
arbeidsregeling, ook overschrijdingen kent van de limites normales du temps de travail en application
normale arbeidsduurgrenzen in toepassing van de des articles 25 et/ou 26, §1 er, 3° de la loi du 16 mars
artikelen 25 en/of 26, §1, 3° van de Arbeidswet van 197.1 sur le travail, le nombre d'heures que l'ouvrier
Arbeidstijdorganisatie — CAO — 01/07/2011 — CCT — Organisation du temps de travail —1
r.ee.(Ze_effeeMeaVEÉZEMEUMMME:C;MBMEMZfrÉMNEZEMZEÉEMZMeZZ' .../AME.M.MŒOPZ, AMeng:
16 maart 1971, bedraagt het aantal uren waarvoor peut choisir de ne pas récupérer est égal à 180
de arbeider kan kiezen om af te zien van inhaalrust heures maximum par année.
maximaal 180 uur per jaar.
Flet blijft de vrije keuze van de arbeider om al dan L'ouvrier garde la liberté du choix pour la
niet af te zien van inhaalrust voor deze uren." récupération ou non de ces heures".
```

### pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10 p-b2ac88b994944e972242086f (context by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
67684 BELGISCH STAATSBLAD — 13.11.2012 — MONITEUR BELGE
Op de voordracht van de Minister van Werk, Sur la proposition de la Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10 p-1ca1c7aaf755574267429a59 (cited by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 1 juli 2011, gesloten du 1er juillet 2011, reprise en annexe, conclue au sein de la Commission
in het Paritair Comité voor het bouwbedrijf, tot wijziging van de paritaire de la construction, modifiant les conventions collectives de
collectieve arbeidsovereenkomsten betreffende de arbeidstijdorganisa- travail relatives à l’organisation du temps de travail.
tie.
```

### pc124-cao-2011-07-01-working-time-organisation-binding-royal-decree-2012-10-10 p-5daf6a29bdcac9f6052b4145 (context by lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé
van dit besluit. de l’exécution du présent arrêté.
Gegeven te Brussel, 10 oktober 2012. Donné à Bruxelles, le 10 octobre 2012.
ALBERT ALBERT
Van Koningswege : Par le Roi :
De Minister van Werk, La Ministre de l’Emploi,
Mevr. M. DE CONINCK Mme M. DE CONINCK
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 1 juli 2011 Convention collective de travail du 1er juillet 2011
Wijziging van de collectieve arbeidsovereenkomsten betreffende de Modification des conventions collectives de travail relatives à l’organi-
arbeidstijdorganisatie (Overeenkomst geregistreerd op 27 juli 2011 sation du temps de travail (Convention enregistrée le 27 juillet 2011
onder het nummer 104948/CO/124) sous le numéro 104948/CO/124)
```

### fps-employment-posting-sheet-pc124-en p-e2e1a4df97b6e1e79fd13dcd (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
obtain the relevant person's certificate, automatically move to category II A after one year.
- Various: carter; driver of stationary or mobile steam engines; operator of simple lifting equipment.
2.1.2.5 Category II A
```

### fps-employment-posting-sheet-pc124-en p-37a6eca33d8a2caebf6c1505 (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 7. The blue collar workers belonging to the category II A are, as is laid down in Article 6, those
workers who demonstrate in the opinion of the employer a more than average ability.
In the marble processing companies and in companies where white and blue stone is cut, the blue
collar workers referred to in Article 6 shall be considered as workers belonging to the category II A.
The drivers of company vehicles with a loading capacity of less than 18 tonnes are regarded as blue
collar workers of the category II A.
2.1.2.6 Category III
```

### fps-employment-posting-sheet-pc124-en p-f73262305b26d2200fdbdbfb (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 8. The category III includes the blue collar workers who know their job thoroughly and whose
knowledge is acquired only through a serious apprenticeship in the workshop, on a construction site
JC 124 9
Latest modification: 13/10/2026
or in a vocational training school, exercising their profession efficiently and skilfully for at least three
years.
This three-year period may be reduced:
• for the workers who are in possession of a final diploma awarded by a vocational training
school;
• for the degraders and removers of asbestos or materials containing asbestos.
The operators of motor vehicles with a loading capacity of 18 tonnes and more are assimilated to blue
collar workers of the category III. The operators of the other trucks are also assimilated to blue collar
workers of the category III provided they have at least 3 years of experience.
2.1.2.7 Category IV
```

### fps-employment-posting-sheet-pc124-en p-eb52ed739533b96a3b4e5b74 (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 9. Under the category IV come the blue collar workers whose professional skills are obviously
higher than those of the blue collar workers of the category III.
Their number, in comparison to the total number of the blue collar workers, may vary depending on the
considered professions, inter alia:
a) in the enterprises engaged in shell construction, the number of blue collar workers of the
category IV may exceed the ratio of one in five employed workers, regardless the professional
qualifications of the latter. The blue collar workers who operate the following machines
should, however, when the machines develop a power of 50 HP, receive the pay of a blue
collar worker of the category IV, provided they practice at least two years (the practice period
is reduced to one year for blue collar workers having successful taken vocational courses or
courses for accelerated training in centres for operators of civil engineering machines
recognized by the Fund for Vocational Training for the Construction Industry,)
b) in the roofing enterprises, the number of blue collar workers of the category IV exceeds the
ratio of one in three employed blue collar workers, regardless the professional qualifications
of the latter;
c) in the companies installing sanitary installations, gas installations, the companies processing
lead and zinc, the number of blue collar workers in the category IV may exceed the ratio of one
in four employed blue collar workers, regardless the professional qualifications of the latter;
• in the tiler companies, all the so-called "tile installers-setters of ceramics";
d) in the companies installing central heating, ventilation and pipes in industry: all the mounters
```

### fps-employment-posting-sheet-pc124-fr p-d97cf598863e8beab37bc425 (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
d'évaluation élaboré par Constructiv, le fonds de sécurité d'existence institué pour le secteur de (a
construction.
Les nouveaux entrants qui dans l'année suivant l'engagement n'ont pas été inscrits à une formation
afin d'obtenir le certificat de personne visé, passent automatiquement après 1 ans dans la catégorie
IIA.
Divers: charretiers; chauffeurs de machines à vapeur fixes ou mobiles; préposés aux appareils simples
de levage.
CP 124 9
Dernière adaptation: 13/10/2026
2.1.2.5 Catégorie II A
```

### fps-employment-posting-sheet-pc124-fr p-854acaa8eb7e66ad09e29083 (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 7. Appartiennent à la catégorie II A, les ouvriers visés à l'article 6 qui selon l'appréciation de
l'employeur ont une aptitude supérieure à la moyenne.
Dans les entreprises de marbrerie et de taille de pierre bleue et blanche, les ouvriers tels que visés à
l'article 6 sont considérés comme des ouvriers de la catégorie Il A.
Les chauffeurs de véhicules automobiles utilitaires de moins de 18 tonnes de charge utile sont
considérés comme des ouvriers de la catégorie II A.
2.1.2.6 Catégorie III
```

### fps-employment-posting-sheet-pc124-fr p-7afe4c5e8938c34a84e75191 (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 8. Appartiennent à la catégorie III, les ouvriers qui possèdent la connaissance approfondie d'un
métier qui ne s'acquiert qu'à la faveur d'un apprentissage sérieux, soit à l'atelier ou sur un chantier, soit
dans une école professionnelle et exercent celui-ci depuis trois ans au moins avec une habileté et un
rendement normal.
Cette période de trois ans peut être réduite, selon l'appréciation de l'employeur :
• pour les ouvriers porteurs d'un diplôme de fin d'études d'une école professionnelle ;
• pour les ouvriers affectés à la démolition et au retrait de l'asbeste ou de matériaux contenant
de l'asbeste.
Les chauffeurs de véhicules automobiles de 18 tonnes et plus de charge utile sont assimilés à des
ouvriers de la catégorie III. Les chauffeurs des autres camions sont également assimilés à des
ouvriers de la catégorie III s'ils possèdent une expérience de 3 ans au moins
2.1.2.7 Catégorie IV
Appartiennent à la catégorie IV, les ouvriers possédant des aptitudes nettement supérieures à celles
des ouvriers de la catégorie III.
```

### fps-employment-posting-sheet-pc124-fr p-2fe3b97ca0dd7a2b28417be9 (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 9. Leur nombre par rapport à l'effectif total peut varier suivant les métiers en cause, entre autres :
a. dans les entreprises de gros œuvre, le nombre d'ouvriers de la catégorie IV peut excéder la
pro- portion d'un ouvrier par tranche de cinq ouvriers occupés, quelle que soit la qualification
professionnelle de ceux-ci. Toutefois, les ouvriers qui conduisent les engins mentionnés ci-
après, dès lors que ces engins développent une puissance de 50 CV au moins, ont à recevoir
le salaire de l'ouvrier de la catégorie IV s'ils ont une expérience pratique de deux années au
moins (cette période de pratique est réduite à un an pour les ouvriers ayant terminé avec
succès les cours d'un cycle de formation ou de formation accélérée dans les centres pour
conducteurs d'engins de génie civil agréés par le "Fonds de formation professionnelle de la
construction") :
b. dans les entreprises s'occupant de la couverture des constructions, le nombre d'ouvriers de la
catégorie IV peut excéder la proportion d'un ouvrier par tranche de trois ouvriers occupés,
quelle que soit la qualification professionnelle de ceux-ci ;
c. dans les entreprises s'occupant d'installations sanitaires, d'installations de chauffage au gaz,
de plomberie et de zinguerie, le nombre d'ouvriers de la catégorie IV peut excéder la
proportion d'un ouvrier par tranche de quatre ouvriers occupés, quelle que soit la qualification
professionnelle de ceux-ci ;
d. dans les entreprises de carrelage : tous les ouvriers dénommés "carreleurs-poseurs de
faïence";
e. dans les entreprises s'occupant d'installations de chauffage central, ventilation et tuyauterie
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-6ea26f519e1685aa3a5966e0 (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 20 januari 2022, du 20 janvier 2022, reprise en annexe, conclue au sein de la Commission
gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van paritaire de la construction, modifiant la convention collective de
de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de travail du 12 juin 2014 relative aux catégories d’ouvriers.
arbeiderscategorieën.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-24216094460bde8cffb9b40e (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a le Travail dans ses attributions est chargé
van dit besluit. de l’exécution du présent arrêté.
Gegeven te Brussel, 14 oktober 2022. Donné à Bruxelles, le 14 octobre 2022.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 20 januari 2022 Convention collective de travail du 20 janvier 2022
Wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 Modification de la convention collective de travail du 12 juin 2014
betreffende de arbeiderscategorieën (Overeenkomst geregistreerd op relative aux catégories d’ouvriers (Convention enregistrée le 9 mai 2022
9 mei 2022 onder het nummer 172483/CO/124) sous le numéro 172483/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-f55e6a8b622e2d2ada6db90b (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing Article 1er. Cette convention collective de travail s’applique aux
op de werkgevers van de ondernemingen die ressorteren onder het employeurs des entreprises ressortissant à la Commission paritaire de
Paritair Comité voor het bouwbedrijf en op de arbeiders die zij la construction et aux ouvriers qu’ils occupent.
tewerkstellen.
Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk- On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en
gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du
in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen- 3 juillet 1978 relative aux contrats de travail.
komsten.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-a8bfbbfc7c06081c7f3e16f7 (cited by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Par ″traceur de moulures″ on entend : l’ouvrier capable de prendre Onder ″afschrijver van lijstwerk″ wordt verstaan : de arbeider die de
toutes les dispositions nécessaires pour tracer et exécuter lui-même des nodige bekwaamheid bezit om zelf het lijstwerk af te schrijven en uit te
moulures; voeren en hiertoe al het nodige te doen;
g) dans les entreprises de démolition et/ou de retrait d’asbeste ou de g) in de ondernemingen voor afbraak en/of verwijdering van asbest
matériaux contenant de l’asbeste : les ouvriers qui peuvent préparer le of van asbesthoudende materialen : de arbeiders die zelfstandig de
chantier d’une manière indépendante. werkplaats kunnen klaarmaken.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-120a449c2c9f4e735430be90 (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 10. Degré de qualification professionnelle pour les ouvriers Art. 10. Graad van beroepsbekwaamheid van geschoolde arbeiders
qualifiés occupés par les entreprises de menuiserie et charpentes, de die tewerkgesteld zijn in de ondernemingen van schrijn- en timmer-
taille de pierre, de marbrerie, de peinture et décor werk, steenhouwerij, marmerbewerking, schilder- en decorwerk
Dans les entreprises de menuiserie et de charpentes en bois, les In de ondernemingen van schrijn- en timmerwerk kunnen de
ouvriers qualifiés peuvent, selon l’appréciation de l’employeur, obtenir geschoolde arbeiders, volgens de beoordeling van de werkgever,
un supplément de salaire. Ce supplément est calculé sur la base du een loonbijslag bekomen. Deze bijslag wordt berekend op basis van het
salaire de l’ouvrier de la catégorie III et le montant est laissé à loon van de arbeider van de categorie III en de werkgever bepaalt het
l’appréciation de l’employeur. bedrag van deze loonbijslag.
Toutefois, les ouvriers dénommés ″premiers toupieurs″ peuvent De zogenaamde ″eerste frezers″ kunnen evenwel recht hebben op een
avoir droit à un supplément de salaire d’au moins 10 p.c. calculé sur la loonbijslag van ten minste 10 pct. berekend op basis van het loon van
base du salaire de l’ouvrier de la catégorie III. de arbeider van de categorie III.
Dans les entreprises de marbrerie et de taille de pierre bleue et In de ondernemingen van marmerbewerking en in diegene waar
blanche, les ouvriers qualifiés ont droit à un supplément de salaire. witte en blauwe steen wordt gehouwen, hebben de geschoolde
Ce supplément est calculé sur la base du salaire de l’ouvrier de la arbeiders recht op een loonbijslag. Deze bijslag wordt berekend op
catégorie III et le montant est laissé à l’appréciation de l’employeur. basis van het loon van de arbeider van de categorie III en de werkgever
bepaalt het bedrag van deze loonbijslag.
Dans les entreprises de peinture et décor, les ouvriers qualifiés In de ondernemingen van schilder- en decorwerk kunnen de
peuvent obtenir, selon l’appréciation de l’employeur, un supplément de geschoolde arbeiders naar de beoordeling van de werkgever een
salaire. Ce supplément est calculé sur la base du salaire de l’ouvrier de loonbijslag ontvangen. Deze bijslag wordt berekend op het loon van
la catégorie III et le montant est laissé à l’appréciation de l’employeur. arbeider van de categorie III en de werkgever bepaalt het bedrag van
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-b906e9b405fd296b0b473222 (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

```text
Art. 2. Jeugdige arbeiders beneden 16 jaar mogen niet aan boord van baggermaterieel tewerkgesteld worden.
HOOFDSTUK II. - Loon- en arbeidsvoorwaarden
```

### pc124-dredging-binding-royal-decree-2014-02-21 p-4f766f064a00ed0a02fd4ad1 (context by lk-b6b5e930-5159-4f3b-b24f-323ef0a41a30)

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
Inhoudstafel van 5 augustus 2014
Numac : 2014012000
2014012000
```

### fps-employment-posting-sheet-pc124-en p-73c63ccbbc4ca3b9710e677c (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Art. 3. § 1. The normal starting time of the working day may be established between 6 a.m. and
maximum 9 a.m.. The starting time may change daily and individually provided that the notification
procedure laid down in the Labour Act is respected.
```

### fps-employment-posting-sheet-pc124-en p-41b446d05349fe404d59b5d4 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
§ 2. Regardless of the starting time of work, the blue collar worker shall be entitled to a full working
day of 8 working hours.
In order to guarantee a daily task of the 8 working hours the workers may be deployed to other tasks
or assignments than those they normally carry out, inherent to the operation of the concrete mills. In
such a case, the wages of their normal function are guaranteed.
```

### fps-employment-posting-sheet-pc124-en p-927f346d78496cc2a107dc6d (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 3. The working hours are spread over the first five days of the week.
```

### fps-employment-posting-sheet-pc124-en p-ebd8c5efc7ba1245654f3f0d (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Art. 1.This CLA applies to:
1. the blue collar workers employed by companies producing and / or supply ready-mixed
concrete;
2. the employers who employ blue collar workers referred to under 1 °.
JC 124 21
Latest modification: 13/10/2026
2.2.8.2 Organisation and
```

### fps-employment-posting-sheet-pc124-en p-e88ca8b9108ecb41a68007ab (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 4. § 1. Pursuant to the provisions of Article 2, the working time may be set at 10 working hours per
day. § 2. The average weekly working time calculated on an annual basis from 1 April to 31 March of
the following year may not exceed 40 hours.
As far as the conditions laid down by art.4bis are respected, the working week is observed by granting
paid full rest days and / or by entering schedules with a duration that is shorter than the weekly
working time set out in paragraph 1 of this section.
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-e5aea19b5570f74d9e619730 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 2. Deze collectieve arbeidsovereenkomst Article 2. La présente convention collective de
heeft tôt doel nieuwe arbeidsregelingen in te travail a pour objet la mise en œuvre de nouveaux
voeren in de ondernemingen bedoeld in artikel 1. régimes de travail dans les entreprises visées à
l'article 1 e r .
Zij is gesloten in uitvoering van de bepalingen van
Elle est conclue en exécution des dispositions de
de wet van 17 maart 1987 en de collectieve
la loi du 17 mars 1987 et de la convention
arbeidsovereenkomst nr. 42 van 2 juni 1987
collective de travail n° 42 du 2 juin 1987 relatives à
betreffende de invoering van nieuwe
l'instauration de nouveaux régimes de travail dans
arbeidsregelingen in de ondernemingen
les entreprises.
Hoofdstuk 2 - Organisatie en arbeidsduur Chapitre 2 - Organisation et durée du
travail
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-e9314f53589aeb32f3931dde (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 3. §1 Het normale aanvangsuur van de Article 3. § 1 e r . L'heure normale de début de la
arbeidsdag kan worden vastgesteld tussen 6 uur journée de travail peut être fixée entre 6 et 9
en maximum 9 uur 's morgens. Het aanvangsuur heures du matin au plus tard. L'heure de début
kan individueel en dagelijks wijzigen op peut être modifiée individuellement et de jour en
voorwaarde dat de procédure van verwittiging jour, à la condition que la procédure de notification
zoals vastgesteld in het arbeidsreglement wordt telle que fixée par le règlement de travail soit
gerespecteerd. respectée.
NEERLEGGING-DÉPÔT REGISTR.-ENREGISTR.
CAO 22.06.2006 CCT 22.06.2006
Betoncentrales Centrales à béton
1 9 -07- 2006
1 1 -07- 2006
NR.
Nc
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-fba98551d6ff4b4a6abe13e4 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
§ 2. Ongeacht het beginuur van het werk, heeft de § 2. Quelle que soit l'heure de début des activités,
arbeider recht op een volledige arbeidsdag van l'ouvrier se voit garantir une journée complète de
acht arbeidsuren. huit heures de travail.
Ten einde een dagtaak van acht uren te kunnen Afin de garantir la journée complète de huit heures
waarborgen, kunnen de arbeiders ingezet worden de travail, les ouvriers peuvent être affectés à
om andere taken of opdrachten inhérent aan de d'autres tâches ou missions inhérentes à
exploitatie van de betoncentrales uit te voeren dan l'exploitation des centrales à béton que celles qu'ils
deze die zij normaal uitoefenen. In dergelijk geval effectuent habituellement. Dans ce cas, le salaire
is het loon van hun normale functie gewaarborgd. de leur fonction normale est garanti.
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-510eeb102fe6545ae73a5de3 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 4. § 1. In uitvoering van de bepalingen van Article 4. § 1 e r . En exécution des dispositions
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-8e621a5018fba82c21b5d594 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
§ 2. De gemiddelde wekelijkse arbeidsduur § 2. La durée hebdomadaire moyenne du travail,
berekend op jaarbasis gaande van 1 april tôt 31 calculée sur une période d'un an débutant le 1 e r
maart van het daaropvolgend jaar kan de 40 uren avril et se terminant le 31 mars de l'année
ni et overschrijden. suivante, ne peut excéder 40 heures.
De inhaalrust wordt toegekend in voile dagen. Le repos compensatoire est attribué sous forme de
journées complètes.
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-541d74391833e1f1e27a5fac (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
§ 3. De arbeidsprestaties worden verdeeld over de § 3. Les prestations de travail sont réparties sur les
eerste vijf dagen van de week. cinq premiers jours de la semaine.
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-e82fb505221191bf9f81339f (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 5. De toeslag voor overuren is verschuldigd Article 5. Le supplément de salaire pour heures
wanneer de arbeidstijd ofwel 10 uren per dag ofwel supplémentaires est dû lorsque le temps de travail
1752 uren tijdens de période zoals vastgesteld in dépasse soit 10 heures par jour soit 1752 heures
```

### pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment p-2daf2afadd7924b219a2c77c (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 2. Deze collectieve arbeidsovereenkomst Article 2. Cette convention collective de travail a
heeft tôt doel de CAO van 22 juni 2006 tôt uitwerking pour objet de modifier la CCT du 22 juin 2006
van nieuwe arbeidsregelingen in de ondernemingen relative à la mise en œuvre de nouveaux régimes de
bedoeld in artikel 1 te wijzigen. travail dans les entreprises visées à l'article 1 er .
Zij is gesloten in uitvoering van de bepalingen van Elle est conclue en exécution des dispositions de la
de wet van 17 maart 1987 en de collectieve arbeids- loi du 17 mars 1987 et de la convention collective de
overeenkomst nr. 42 van 2 juni 1987 betreffende de travail n° 42 du 2 juin 1987 relatives à l'instauration
invoering van nieuwe arbeidsregelingen in de de nouveaux régimes de travail dans les entreprises.
ondernemingen.
Hoofdstuk 2 - Organisatie en arbeidsduur Chapitre 2 - Organisation et durée du travail
```

### pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment p-bd9b4d8616997908cff4aecb (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 3. De artikelen 3 en 4 van de voormelde Article 3. Les articles 3 et 4 de la CCT du 22 juin
CAO van 22 juni 2006 worden vervangen door de 2006 précitée sont remplacés par les dispositions
volgende bepalingen: suivantes:
"Artikel 3. § 1. Het normale aanvangsuur van de "Article 3. § 1er. L'heure normale de début de la
arbeidsdag kan worden vastgesteld tussen 6 uur en journée de travail peut être fixée entre 6 et 9 heures
maximum 9 uur 's morgens. Het aanvangsuur kan du matin au plus tard. L'heure de début peut être
individueel en dagelijks wijzigen op voorwaarde dat modifiée individuellement et de jour en jour, à la
de procédure van verwittiging zoals vastgesteld in condition que la procédure de notification telle que
het arbeidsreglement wordt gerespecteerd. fixée par le règlement de travail soit respectée.
```

### pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment p-4d92c63a1e92b15b9297791e (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
§ 2. Ongeacht het beginuur van het werk, heeft de § 2. Quelle que soit l'heure de début des activités,
arbeider recht op een volledige arbeidsdag van acht l'ouvrier se voit garantir une journée complète de
arbeidsuren. huit heures de travail.
Nieuwe arbeidsregelingen betoncentrales - CAO - 08/10/2009 - CCT - Nouveaux régimes de travail centrales à béton - 1
Ten einde een dagtaak van acht uren te kunnen Afin de garantir la journée complète de huit heures
waarborgen, kunnen de arbeiders ingezet worden de travail, les ouvriers peuvent être affectés à
om andere taken of opdrachten inhérent aan de d'autres tâches ou missions inhérentes à
exploitatie van de betoncentrales uit te voeren dan l'exploitation des centrales à béton que celles qu'ils
deze die zij normaal uitoefenen. In dergelijk geval is effectuent habituellement. Dans ce cas, le salaire de
het loon van hun normale functie gewaarborgd. leur fonction normale est garanti.
```

### pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment p-687f69158c9553dc25e22d3b (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
§ 3. De arbeidsprestaties worden verdeeld over de § 3. Les prestations de travail sont réparties sur les
eerste vijf dagen van de week. cinq premiers jours de la semaine.
```

### pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment p-6c32c084910966b48b099de7 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 4. § 1. In uitvoering van de bepalingen van Article 4. § 1 er . En exécution des dispositions visées
```

### pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment p-676c6abd1bf6909b1f5b5326 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 4. Artikel 7 van de voormelde CAO van 22 Article 4. L'article 7 de la CCT du 22 juin 2006
juni 2006 wordt aangevuld met volgende bepaling: précitée est complété par la disposition suivante:
"§ 5. De door paragraaf 4 van artikel 4bis bepaalde "§ 5. Le régime de travail visé au paragraphe 4 de
arbeidsregeling kan in de in artikel 1 bedoelde l'article 4bis peut être instauré dans les entreprises
ondernemingen worden ingevoerd mits akkoord van visées à l'article 1 er moyennant l'accord de la
de syndicale afvaardiging. délégation syndicale.
Bij ontstentenis van een syndicale afvaardiging, kan A défaut de délégation syndicale, ce régime peut
deze arbeidsregeling mits akkoord van de werk- être instauré moyennant l'accord des travailleurs.
nemers worden ingevoerd. Dit akkoord wordt via een Cet accord est soumis par une organisation
werkgeversorganisatie aan het Paritair Comité ter patronale à la Commission paritaire pour
goedkeuring voorgelegd. approbation.
De organisaties die deze collectieve arbeidsovereen- Les organisations signataires de cette convention
komst hebben ondertekend, verbinden zich uitdruk- collective de travail s'engagent expressément à ne
kelijk niet te onderhandelen over bijkomende voor- pas négocier d'avantages supplémentaires lors de
delen bij de invoering van deze arbeidsregeling." l'introduction de ce régime de travail. "
Nieuwe arbeidsregelingen betoncentrales - CAO - 08/10/2009 - CCT - Nouveaux régimes de travail centrales à béton - 3
Hoofdstuk 3 - Slotbepalingen Chapitre 3 - Dispositions finales
```

### pc124-cao-2009-10-08-ready-mixed-work-regimes-amendment p-cf6bacf9d2b81d5c8cbabc7a (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c)

```text
Artikel 5. Deze collectieve arbeidsovereenkomst Article 5. Cette convention entre en vigueur le 1 er
treedt in werking op 1 oktober 2009. Zij heeft octobre 2009. Elle a une durée identique et des
dezelfde geldigheidsduur en dezelfde opzeggings- modalités de préavis identiques à la convention
modaliteiten als de collectieve arbeidsovereenkomst collective de travail qu'elle modifie,
die zij wijzigt.
Nieuwe arbeidsregelingen betoncentrales - CAO - 08/10/2009 - CCT - Nouveaux régimes de travail centrales à béton - 4
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-2370a287d063c54bcc66f9da (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 8 oktober 2009, du 8 octobre 2009, reprise en annexe, conclue au sein de la Commission
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de paritaire de la construction, relative à la modification de la convention
wijziging van de collectieve arbeidsovereenkomst van 22 juni 2006 collective de travail du 22 juin 2006 relative à la mise en œuvre de
betreffende de uitwerking van nieuwe arbeidsregelingen voor bepaalde nouveaux régimes de travail dans certaines entreprises ressortissant à
ondernemingen die ressorteren onder het Paritair Comité voor het la Commission paritaire de la construction.
bouwbedrijf.
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-5a701f8e812e1ea890d1b5ef (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 2. De Minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le Ministre qui a l’Emploi dans ses attributions est chargé
van dit besluit. de l’exécution du présent arrêté.
Gegeven te Brussel, 13 juni 2010. Donné à Bruxelles, le 13 juin 2010.
ALBERT ALBERT
Van Koningswege : Par le Roi :
De Vice-Eerste Minister La Vice-Première Ministre
en Minister van Werk en Gelijke Kansen, et Ministre de l’Emploi et de l’Egalité des chances,
belast met het Migratie- en asielbeleid, chargée de la Politique de migration et d’asile,
Mevr. J. MILQUET Mme J. MILQUET
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 8 oktober 2009 Convention collective de travail du 8 octobre 2009
Wijziging van de collectieve arbeidsovereenkomst van 22 juni 2006 Modification de la convention collective de travail du 22 juin 2006
betreffende de uitwerking van nieuwe arbeidsregelingen voor relative à la mise en œuvre de nouveaux régimes de travail dans
bepaalde ondernemingen die ressorteren onder het Paritair Comité certaines entreprises ressortissant à la Commission paritaire de la
voor het bouwbedrijf (Overeenkomst geregistreerd op 10 decem- construction (Convention enregistrée le 10 décembre 2009 sous le
ber 2009 onder het nummer 96323/CO/124) numéro 96323/CO/124)
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-0e937fb4b3b1387dc9f25c84 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-b5c57316e61ae87e00f7eaf6 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 5. Artikel 7 van de voormelde collectieve arbeidsovereenkomst Art. 5. L’article 7 de la convention collective de travail du 22 juin 2006
van 22 juni 2006 wordt aangevuld met volgende bepaling : précitée est complété par la dispositions suivante :
″ § 5. De door paragraaf 4 van artikel 4bis bepaalde arbeidsregeling ″ § 5. Le régime de travail visé au paragraphe 4 de l’article 4bis peut
kan in de in artikel 1 bedoelde ondernemingen worden ingevoerd mits être instauré dans les entreprises visées à l’article 1er moyennant
akkoord van de syndicale afvaardiging. l’accord de la délégation syndicale.
Bij ontstentenis van een syndicale afvaardiging, kan deze arbeidsre- A défaut de délégation syndicale, ce régime peut être instauré
geling mits akkoord van de werknemers worden ingevoerd. Dit moyennant l’accord des travailleurs. Cet accord est soumis par une
akkoord wordt via een werkgeversorganisatie aan het paritair comité organisation patronale à la commission paritaire pour approbation.
ter goedkeuring voorgelegd.
De organisaties die deze collectieve arbeidsovereenkomst hebben Les organisations signataires de cette convention collective de travail
ondertekend, verbinden zich uitdrukkelijk niet te onderhandelen over s’engagent expressément à ne pas négocier d’avantages supplémentai-
bijkomende voordelen bij de invoering van deze arbeidsregeling.″. res lors de l’introduction de ce régime de travail.″.
HOOFDSTUK III. — Slotbepalingen CHAPITRE III. — Dispositions finales
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-5acc2e6829642847142b06f8 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 6. Cette convention collective de travail entre en vigueur le
1 oktober 2009. Zij heeft dezelfde geldigheidsduur en dezelfde 1er octobre 2009. Elle a une durée identique et des modalités de préavis
opzeggingsmodaliteiten als de collectieve arbeidsovereenkomst die zij identiques à la convention collective de travail qu’elle modifie.
wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 13 juin 2010.
13 juni 2010.
De Vice-Eerste Minister La Vice-Première Ministre
en Minister van Werk en Gelijke Kansen, et Ministre de l’Emploi et de l’Egalité des chances,
belast met het Migratie- en asielbeleid, chargée de la Politique de migration et d’asile,
Mevr. J. MILQUET Mme J. MILQUET
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2010 — 2884 [2010/203216] F. 2010 — 2884 [2010/203216]
15 JUNI 2010. — Koninklijk besluit waarbij algemeen verbindend 15 JUIN 2010. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 6 okto- collective de travail du 6 octobre 2009, conclue au sein de la
ber 2009, gesloten in het Paritair Comité voor de maatschappijen Commission paritaire pour les sociétés de prêts hypothécaires,
voor hypothecaire leningen, sparen en kapitalisatie, tot wijziging d’épargne et de capitalisation, modifiant la convention collective de
van de collectieve arbeidsovereenkomst van 19 september 2001 tot travail du 19 septembre 2001 déterminant l’intervention de
vaststelling van de tussenkomst van de werkgever in de vervoers- l’employeur dans les frais de transport des travailleurs (1)
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-9ff901e9d70df7ccfee1d7a4 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
kosten van de werknemers (1)
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-1871a46469b2d5845039bf58 (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de Art. 2. Cette convention collective de travail a pour objet de
collectieve arbeidsovereenkomst van 22 juni 2006 tot uitwerking van modifier la convention collective de travail du 22 juin 2006 relative à la
nieuwe arbeidsregelingen in de ondernemingen bedoeld in artikel 1 te mise en œuvre de nouveaux régimes de travail dans les entreprises
wijzigen. visées à l’article 1er.
Zij is gesloten in uitvoering van de bepalingen van de wet van Elle est conclue en exécution des dispositions de la loi du 17 mars 1987
17 maart 1987 en de collectieve arbeidsovereenkomst nr. 42 van et de la convention collective de travail no 42 du 2 juin 1987 relatives à
2 juni 1987 betreffende de invoering van nieuwe arbeidsregelingen in l’instauration de nouveaux régimes de travail dans les entreprises.
de ondernemingen.
BELGISCH STAATSBLAD — 20.08.2010 − Ed. 3 — MONITEUR BELGE 54223
HOOFDSTUK II. — Organisatie en arbeidsduur CHAPITRE II. — Organisation et durée du travail
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-e912e9fa29063c71aaeaa0eb (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 3. De artikelen 3 en 4 van de voormelde collectieve arbeidsover- Art. 3. Les articles 3 et 4 de la convention collective de travail du
eenkomst van 22 juni 2006 worden vervangen door de volgende 22 juin 2006 précitée sont remplacés par les dispositions suivantes :
bepalingen :
″Art. 3. § 1. Het normale aanvangsuur van de arbeidsdag kan worden ″Art. 3. § 1er. L’heure normale de début de la journée de travail peut
vastgesteld tussen 6 uur en maximum 9 uur ’s morgens. Het être fixée entre 6 et 9 heures du matin au plus tard. L’heure de début
aanvangsuur kan individueel en dagelijks wijzigen op voorwaarde dat peut être modifiée individuellement et de jour en jour, à la condition
de procedure van verwittiging zoals vastgesteld in het arbeidsregle- que la procédure de notification telle que fixée par le règlement de
ment wordt gerespecteerd. travail soit respectée.
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-97ba58746f2ae32abe6948fd (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 2. Ongeacht het beginuur van het werk, heeft de arbeider recht op § 2. Quelle que soit l’heure de début des activités, l’ouvrier se voit
een volledige arbeidsdag van acht arbeidsuren. garantir une journée complète de huit heures de travail.
Teneinde een dagtaak van acht uren te kunnen waarborgen, kunnen Afin de garantir la journée complète de huit heures de travail, les
de arbeiders ingezet worden om andere taken of opdrachten inherent ouvriers peuvent être affectés à d’autres tâches ou missions inhérentes
aan de exploitatie van de betoncentrales uit te voeren dan deze die zij à l’exploitation des centrales à béton que celles qu’ils effectuent
normaal uitoefenen. In dergelijk geval is het loon van hun normale habituellement. Dans ce cas, le salaire de leur fonction normale est
functie gewaarborgd. garanti.
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-67d96507cd12dc7b40c24541 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 3. De arbeidsprestaties worden verdeeld over de eerste vijf dagen § 3. Les prestations de travail sont réparties sur les cinq premiers
van de week. jours de la semaine.
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-7f3cfc57f909cb76c372e81e (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 4. § 1. In uitvoering van de bepalingen van artikel 2, kan de Art. 4. § 1er. En exécution des dispositions visées à l’article 2, la
arbeidsduur vastgesteld worden op 10 uren per dag. durée du travail par jour peut être fixée à 10 heures.
De regel, zoals vastgesteld in de 1ste alinea, doet geen afbreuk aan de La règle fixée à l’alinéa 1er ne porte pas préjudice au temps de
toepassing van de beschikbaarheidstrijd zoals vastgesteld door het disponibilité tel que défini par l’arrêté royal portant exécution de
koninklijk besluit ter uitvoering van artikel 19, lid 3, 2o van de l’article 19, alinéa 3, 2o de la loi sur le travail du 16 mars 1971 dans les
arbeidswet van 16 maart 1971 in de ondernemingen bedoeld in artikel entreprises visées à l’article 1er de cette convention collective de travail.
1 van deze collectieve arbeidsovereenkomst.
Wanneer een beroep gedaan wordt op de bepaling van artikel 3, § 1, Lorsqu’il est fait application de l’article 3, § 1er, l’intervalle de repos
is de rusttijd tussen twee prestaties ten minste 11 uren. entre deux présentations est de minimum 11 heures.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-fe7a0fca80c7dcf63e80acee (context by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel nieuwe Art. 2. La présente convention collective de travail a pour objet la
arbeidsregelingen in te voeren in de ondernemingen bedoeld in mise en œuvre de nouveaux régimes de travail dans les entreprises
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-502f72b2177cc902cc147674 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 3. De rust moet ook in volledige dagen op andere ogenblikken dan § 3. Le repos doit aussi être octroyé sous forme de journées complètes
bedoeld in paragraaf 2 worden toegekend wanneer : à d’autres moments que ceux visés au paragraphe 2 dans les cas où :
— de interne limiet van 65 uren, bedoeld in artikel 26bis van de — la limite interne de 65 heures visée à l’article 26bis de la loi sur le
arbeidswet van 16 maart 1971, werd bereikt; travail du 16 mars 1971 est atteinte;
— de dagen of periodes die in paragrafen 1 en 2 worden bepaald, — les journées ou périodes déterminées par les paragraphes 1er et 2
onvoldoende zijn om het saldo van bijkomende uren weg te werken sont insuffisantes pour résorber le solde d’heures complémentaires
vóór het einde van de ononderbroken periode van 12 maanden, avant la fin de la période ininterrompue de 12 mois visée à
bedoeld in artikel 4, § 2. l’article 4, § 2.
54224 BELGISCH STAATSBLAD — 20.08.2010 − Ed. 3 — MONITEUR BELGE
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-207049a491c4d0ee30d27243 (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 4. Boven een pot van 24 uren die onder de vorm van volledige § 4. Au-delà d’un pot de 24 heures à récupérer sous forme de journées
dagen moeten gerecupereerd worden, kan de in artikel 4, § 2 complètes, le respect de la durée hebdomadaire fixée à l’article 4, § 2
vastgestelde wekelijkse duur worden nageleefd door het invoeren van peut être réalisé par l’introduction d’horaires d’une durée inférieure à
uurrelingen van kortere duur dan in de artikel 3, § 2 van deze la durée fixée à l’article 3, § 2 de cette convention. Dans ce cas, la durée
overeenkomst voorgeschreven duur. In dat geval mag de minimale minimale de travail par jour ne peut être inférieure à 6 heures. La
dagelijkse arbeidsuur niet korter zijn dan 6 uur. De werkdag kan niet journée de travail ne peut pas être entrecoupée. Il est interdit d’avoir
onderbroken worden. Het is verboden om negatieve saldi te hebben. des soldes négatifs.
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-3b9debf016b10b94e07b14fe (cited by lk-ec04a31e-7bfc-435a-895a-9afa1c95cc1c, lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 4ter. Artikel 4bis doet geen afbreuk aan de toepassing van de Art. 4ter. L’article 4bis ne porte pas préjudice à l’application de la
regel van de interne grens van 130 uren, vastgesteld bij artikel 3 van de règle de la limite interne des 130 heures, déterminée par l’article 3 de la
collectieve arbeidsovereenkomst van 29 september 2005 ter uitvoering convention collective de travail du 29 septembre 2005 portant exécution
van artikel 26bis van de arbeidswet van 16 maart 1971.″. de l’article 26bis de la loi sur le travail du 16 mars 1971.″.
```

### fps-employment-posting-sheet-pc124-en p-d8d80f6cf587bdce99268966 (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 4bis. § 1. As a rule, the weekly working hours set by art. 4, §2, are observed by granting rest days.
```

### fps-employment-posting-sheet-pc124-en p-662cacc9c5b5b38d3436fcdb (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 4. On top of a pot of 24 hours to be recuperated in the form of full days, the weekly duration set in
```

### fps-employment-posting-sheet-pc124-en p-826a3ddff4badd39074a973e (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
art. 4 § 2, may be observed by entering schedules of shorter duration than the duration prescribed in
the art.3 § 2 of this agreement. In this case, the minimum daily working hours may not be less than 6
hours. The working day cannot be interrupted. A negative balance shall not be tolerated.
```

### fps-employment-posting-sheet-pc124-en p-b0e705ea26b68bb4922309fc (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 4ter. Art.4bis does not affect the application of the rule of the inner limit of 130 hours established
by art. 3 of the CLA of 29 September 2005 implementing art.26bis of the Labour Act of 16 March
1971.
```

### fps-employment-posting-sheet-pc124-fr p-ad89dc7cf6123530493c5567 (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 4bis. § 1er. En règle, le respect de la durée hebdomadaire fixée à l'article 4, § 2 est réalisé par
l'octroi de jours de repos.
```

### fps-employment-posting-sheet-pc124-fr p-51bf59dda4d2799b79e95c31 (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 4. Au-delà d'un pot de 24 heures à récupérer sous forme de journées complètes, le respect de la
durée hebdomadaire fixée à l'article 4, § 2 peut être réalisé par l'introduction d'horaires d'une durée
inférieure à la durée fixée à l'article 3, § 2 de cette convention. Dans ce cas, la durée minimale de
travail par jour ne peut être inférieure à 6 heures. La journée de travail ne peut pas être entrecoupée. Il
est interdit d'avoir des soldes négatifs.
```

### fps-employment-posting-sheet-pc124-fr p-82bec81c5947adebbe0506d3 (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 4ter. L'article 4bis ne porte pas préjudice à l'application de la règle de la limite interne des 130
heures, déterminée par l'article 3 de la CCT du 29 septembre 2005 portant exécution de l'article 26bis
de la loi sur le travail du 16 mars 1971."
CP 124 23
Dernière adaptation: 13/10/2026
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-b5ce04b79083f3ce32b9bb53 (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 2. De gemiddelde wekelijkse arbeidsduur berekend op jaarbasis § 2. La durée hebdomadaire moyenne du travail, calculée sur une
gaande van 1 april tot 31 maart van het daaropvolgend jaar kan de 40 période d’un an débutant le 1er avril et se terminant le 31 mars de
uren niet overschrijden. l’année suivante, ne peut excéder 40 heures.
Voor zover de door artikel 4bis vastgelegde voorwaarden worden Pour autant que les conditions fixées par l’article 4bis soient
gerespecteerd, geschiedt het naleven van de wekelijkse arbeidsduur respectées, le respect de la durée hebdomadaire s’opère par l’octroi de
door de toekenning van betaalde volledige rustdagen en/of door het jours complets de repos rémunérés et/ou par l’introduction d’horaires
invoeren van uurregelingen met een duur die korter is dan de in alinea de travail d’une durée inférieure à la durée hebdomadaire fixée à
1 van deze paragraaf vastgestelde wekelijkse duur. l’alinéa 1er de ce paragraphe.
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-66010546c6e6480ad1d6cd0b (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 4bis. § 1. In de regel wordt de door artikel 4, § 2, vastgestelde Art. 4bis. § 1er. En règle, le respect de la durée hebdomadaire fixée à
wekelijkse arbeidsduur door de toekenning van rustdagen nageleegd. l’article 4, § 2 est réalisé par l’octroi de jours de repos. Ce repos
De inhaalrust moet samenvallen met een dag waarop de arbeider compensatoire doit coïncider avec un jour durant lequel l’ouvrier aurait
normaal zou hebben gewerkt indien deze arbeider geen inhaalrust had normalement travaillé si cet ouvrier n’avait pas bénéficié du repos
genomen. compensatoire.
```

### pc124-ready-mixed-work-regimes-amendment-cao-binding-2010-06-13 p-32af23e4046d664e29b8d8b3 (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 2. De compensatie gebeurt naar rato van één rustdag per 8 § 2. La compensation s’opère à raison d’un jour de repos par tranche
gepresteerde bijkomende uren. de 8 heures complémentaires prestées.
Zij moet aan de arbeiders worden toegekend tijdens de ononderbro- Elle doit être octroyée aux ouvriers durant la période ininterrompue
ken periode van 12 maanden, bedoeld in artikel 4, § 2 zodra : de 12 mois visée à l’article 4, § 2 dès que survient :
— één of meerdere dagen slecht weer voorkomen die, indien er geen — une ou plusieurs journées d’intempéries qui, à défaut de repos,
rustdagen waren geweest, de tijdelijke werkloosheid van deze arbei- auraient justifié la mise en chômage temporaire de ces ouvriers;
ders zouden gerechtvaardigd hebben;
— zich een periode van gebrek aan werk aandient die, indien er geen — une période de manque de travail pour causes économiques qui,
rustdagen waren geweest, de tijdelijke werkloosheid van deze arbei- à défaut de repos, aurait justifié la mise en chômage temporaire de ces
ders zou gerechtvaardigd hebben. ouvriers.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-4d5c8eba83559f29ccd78abc (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 7. § 1. Deze collectieve arbeidsovereenkomst heeft een directe Art. 7. § 1er. La présente convention collective de travail a un effet
uitwerking in de ondernemingen bedoeld in artikel 1. direct dans les entreprises visées à l’article 1er.
35498 BELGISCH STAATSBLAD — 03.07.2008 − Ed. 4 — MONITEUR BELGE
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-af79276fca6ec5c6abe54c5a (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 2. De werkgever overhandigt aan de syndicale afvaardiging de § 2. Lorsqu’il y a une délégation syndicale dans l’entreprise,
tekst van deze collectieve arbeidsovereenkomst en informeert vooraf- l’employeur remet le texte de la présente convention collective de
gaandelijk de leden van de syndicale afvaardiging over de invoering travail et informe les membres de la délégation syndicale préalablement
van de nieuwe arbeidsuurroosters. De leden van de syndicale afvaar- à l’introduction des nouveaux horaires de travail. Les membres de la
diging tekenen een ontvangstbewijs en overhandigen dit aan de délégation syndicale signent un accusé de réception et le remettent à
werkgever. l’employeur.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-6a5a2f9f8b0ea80540768c2e (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 3. Bij ontstentenis van een syndicale afvaardiging in de onderne- § 3. Lorsqu’il n’y a pas de délégation syndicale dans l’entreprise,
ming, informeert de werkgever de arbeiders. Deze informatie gaat de l’employeur procède à une information de ses travailleurs. Cette
invoering van de nieuwe arbeidsuurroosters vooraf, via een aanplak- information a lieu préalablement à l’introduction des nouveaux
king van een bericht in de lokalen van de onderneming met de tekst horaires de travail par affichage d’un avis et du texte de la présente
van deze collectieve arbeidsovereenkomst. De arbeiders van de onder- convention collective de travail dans les locaux de l’entreprise. Les
neming tekenen een ontvangstbewijs. Dit ontvangstbewijs kan de vorm travailleurs de l’entreprise signent un accusé de réception. Cet accusé
aannemen van een lijst met de naam van de arbeider, gevolgd door zijn de réception peut prendre la forme d’une liste reprenant le nom du
handtekening. travailleur et sa signature.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-e20d759a4ea58abe5f765a46 (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 4. Na de voorafgaandelijke informatie, informeren de ondernemin- § 4. Au terme de la période d’information préalable, les entreprises
gen bedoeld in artikel 1 de voorzitter van het Paritair Comité voor het visées à l’article 1er informent par courrier le président de la Commis-
bouwbedrijf over de toepassing van deze collectieve arbeidsovereen- sion paritaire de la construction de l’application de la présente
komst. Een kopie van het ontvangstbewijs wordt bij deze informatie convention collective de travail dans l’entreprise. Une copie de l’accusé
gevoegd. de réception est jointe en annexe au courrier.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-bfed1ca2fe44426c717d0937 (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 8. De arbeidsuurroosters opgesteld overeenkomstig de bepalin- Art. 8. Les horaires de travail établis en application des dispositions
gen van hoofdstuk II van deze collectieve arbeidsovereenkomst, du chapitre II de la présente convention collective de travail sont
worden aangeplakt in de onderneming en maken integrerend deel uit affichés dans l’entreprise et font partie intégrante du règlement de
van het arbeidsreglement vanaf de verzending aan de voorzitter van travail dès l’envoi du courrier visé à l’article 7, § 4, au président de la
het Paritair Comité voor het bouwbedrijf van de informatie bedoeld in Commission paritaire de la construction.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-78732f57abcfe695be19e42f (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
artikel 7, § 4.
```

### labour-act-1971 p-e680b244339027f674172ea0 (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d, lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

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

### labour-act-1971 p-121770d601780853e9c32a7a (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d, lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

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

### labour-act-1971 p-b1b2620b0375fa0dd3c87764 (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d, lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
[1 Ingeval een hoger maximum dan 65 uren werd vastgesteld op grond van het vorige lid, kan de Koning de grens vastgesteld in paragraaf 1bis verhogen.]1
De inhaalrust moet worden toegekend naar rata van een volledige rustdag per overschrijding die de bij artikel 19 vastgestelde dagelijkse arbeidsduur bereikt. Zij moet samenvallen met een dag waarop de werknemer normaal zou hebben gewerkt indien hij in toepassing van dit artikel geen inhaalrust had genoten en telt als arbeidstijd voor de berekening van het bij § 1 bedoelde gemiddelde.
In de gevallen waarin zij niet binnen de bij het eerste lid bedoelde periode kan worden toegekend (wegens het bepaalde in het derde lid), wordt de inhaalrust toegekend binnen drie maanden die volgen op het einde van de periode waarin de inhaalrust niet kon worden toegekend. Indien de duur van deze laatste periode evenwel zes maanden overschrijdt, wordt de inhaalrust niet meer toegekend. <W 2005-07-03/46, art. 16, 024; Inwerkingtreding : 19-07-2005>
----------
(1)<W 2013-08-17/26, art. 3, 035; Inwerkingtreding : 01-10-2013 (zie KB 2013-09-11/02, art. 8). Overgangsbepalingen: art. 4>
(2)<W 2017-03-05/03, art. 5, 038; Inwerkingtreding : 01-02-2017>
(3)<W 2026-05-18/09, art. 3, 051; Inwerkingtreding : 01-04-2026>
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-901c244c7e09e0ba09998904 (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 2. Artikel 12 van deze collectieve arbeidsovereenkomst treedt in werking op hetzelfde ogenblik als de collectieve arbeidsovereenkomst over de procedureregels en de bijzondere voorwaarden voor de tewerkstelling op zaterdag van studenten die bouwonderwijs volgen.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-d5e1d28f638854e61cbfb27a (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 3. De collectieve arbeidsovereenkomst van 29 september 2005 tot uitvoering van artikel 26bis van de arbeidswet van 16 maart 1971 (geregistreerd onder het nr. 77062/CO/124) wordt opgeheven op de datum waarop deze collectieve arbeidsovereenkomst van kracht wordt.
Gezien om te worden gevoegd bij het koninklijk besluit van 10 april 2015.
De Minister van Werk,
K. PEETERS
Bijlage 1 aan de collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf
Paritair Comité voor het bouwbedrijf
Toetredingsakte van . . . . . (1) van de onderneming . . . . .
Deze behoorlijk ingevulde, gedateerde en ondertekende toetredingsakte moet in tweevoud (origineel en door de werkgever eensluidend verklaarde kopie) worden verzonden, ter goedkeuring, naar het Beperkt Comité van het Paritair Comité voor het bouwbedrijf, ter attentie van
De voorzitter van het Paritair Comité voor het bouwbedrijf
Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf
Koningsstraat 132 bus 1
1000 BRUSSEL
1. Identificatie van de werkgever
Naam en voornaam of handelsnaam : . . . . .
. . . . .
Woonplaats of maatschappelijke zetel : Straat . . . . .
. . . . . . . . . . n° . . . . .
Postcode : . . . . . Gemeente : . . . . . . . . . .
Telefoon : . . . . .
Identiteit van de werkgever(2) : . . . . .
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-28031d8c22c31a45f70a32f1 (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Functie : . . . . .
Inschrijvingsnummer bij de R.S.Z. : . . . . .
Aantal bij de R.S.Z. aangegeven werknemers (arbeiders en bedienden) (op 30 juni van het jaar voorafgaand aan het jaar van toetreding : . . . . .
2. Tenuitvoerlegging van artikel 26bis, § 1bis van de arbeidswet van 16 maart 1971 (verhoging van de interne grens)
In uitvoering van artikel 26bis, § 1bis van de arbeidswet van 16 maart 1971 wordt de interne grens verhoogd van 91 uur tot maximaal 143 uur op jaarbasis.
3. Tenuitvoerlegging van artikel 26bis, § 2bis van de arbeidswet van 16 maart 1971 (verhoging van het quotum overuren)
In uitvoering van artikel 26bis, § 2bis van de arbeidswet van 16 maart 1971 wordt de interne grens verhoogd van 91 uur tot 143 uur op voorwaarde dat de overuren gebaseerd zijn op artikel 25 (buitengewone vermeerdering van werk) of op artikel 26, § 1, 30 (arbeid die door een onvoorziene noodzakelijkheid wordt vereist) van de arbeidswet van 16 maart 1971.
Het aantal overuren op basis van artikel 25 (buitengewone vermeerdering van werk) of van artikel 26, § 1, 30 (arbeid die door een onvoorziene noodzakelijkheid wordt vereist) van de arbeidswet van 16 maart 1971 dat de arbeider mag kiezen om niet te recupereren bij toepassing van artikel 26bis, § 2bis, van dezelfde wet, wordt op maximaal 143 uur per jaar gebracht.
4. Geldigheidsduur van de toetredingsakte(3)
Deze toetredingsakte is geldig
O( voor onbepaalde duur. De akte kan worden opgezegd per aangetekend van één jaar, zoals bepaald door artikel 6 van de collectieve arbeidsovereenkomst van 12 juni 2014, naar de werkgever wordt verzonden.
O( voor een bepaalde duur van 2 jaar. De akte wordt stilzwijgend verlengd, behoudens verzet per aangetekend schrijven dat ten laatste 6 maanden vóór het einde van elke referentieperiode van één jaar, zoals bepaald door artikel 6 van de collectieve arbeidsovereenkomst van 12 juni 2014, naar de werkgever wordt verzonden.
O( voor een duur beperkt tot 2 jaar zonder stilzwijgende verlenging. In dit geval is een nieuwe toetredingsakte vereist om artikel 26bis van de wet van 16 maart 1971 opnieuw te doen uitvoeren binnen de onderneming.
Deze akte wordt opgemaakt onder voorbehoud van zijn goedkeuring door het beperkt comité van het Paritair Comité voor het bouwbedrijf. De akte treedt in werking op
5. Verklaringen van de werkgever
Ondergetekende bevestigt dat er geen vakbondsdelegatie is in de onderneming en dat de procedure van raadpleging van de arbeiders van de onderneming werd toegepast overeenkomstig de bepalingen van artikel 7 van de collectieve arbeidsovereenkomst van 12 juni 2014.
Ondergetekende verbindt zich ertoe om de toetredingsakte, goedgekeurd door het Beperkt Comité van het Paritair Comité voor het bouwbedrijf, bij het arbeidsreglement te voegen.
6. Bijlagen
Ondergetekende voegt hierbij het register van opmerkingen dat ter beschikking van de arbeiders werd gesteld tijdens de raadplegingsprocedure die werd georganiseerd bij toepassing van artikel 8 van de collectieve arbeidsovereenkomst van 12 juni 2014.
Ik verklaar op mijn erewoord dat deze verklaring oprecht en volledig is.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-78c6857f57648896d8929002 (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 13. In het 2de lid van artikel 4 van de collectieve arbeidsovereenkomst van 27 november 2008 worden de termen "koninklijk besluit van 12 augustus 2008" vervangen door "koninklijk besluit van 12 juli 2009". Deze wijziging treedt in werking op de datum waarop het koninklijk besluit van 12 juli 2009 van kracht wordt.
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-7608da496ba98b97c7b804da (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 14. § 1. Deze collectieve arbeidsovereenkomst is gesloten voor een onbepaalde duur. Ze treedt in werking op 1 januari 2014. Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-a42767c09b4b557c1de0f678 (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
§ 3. De arbeidsprestaties worden verdeeld over de eerste vijf dagen § 3. Les prestations de travail sont réparties sur les cinq premiers
van de week. jours de la semaine.
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-a1516090cb1ffaaf7fba0390 (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 5. De toeslag voor overuren is verschuldigd wanneer de Art. 5. Le supplément de salaire pour heures supplémentaires est
arbeidstijd ofwel 10 uren per dag ofwel 1 752 uren tijdens de periode dû lorsque le temps de travail dépasse soit 10 heures par jour soit
zoals vastgesteld in artikel 4, § 2, overschrijdt. 1 752 heures sur la période définie à l’article 4, § 2.
De regel, zoals vastgesteld in de 1e alinea, doet geen afbreuk aan de La règle fixée à l’alinéa 1er du présent paragraphe ne porte pas
toepassing van de beschikbaarheidtijd. préjudice au temps de disponibilité.
HOOFDSTUK III. — Toepassingsmodaliteiten CHAPITRE III. — Modalités d’application
er
```

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-be2b5e70fb41320fd14fb64a (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 6. § 1. Bij schorsing van de uitvoering van de arbeidsovereen- Art. 6. § 1 . En cas de suspension de l’exécution du contrat de travail
komst wegens werkonbekwaamheid, is het gewaarborgd loon gelijk pour cause d’incapacité de travail, la rémunération garantie due à
aan één vijfde van de bezoldiging met betrekking tot de gemiddelde charge de l’employeur est égale à un cinquième de la rémunération
arbeidsduur zoals bepaald in artikel 4, § 2. afférente à la durée moyenne de travail visé à l’article 4, § 2.
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-828d324ceb43c91736ea514e (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Tekst
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-0a169506cffeeaf48dd9c3c5 (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Artikel 1. Dit besluit is van toepassing op de werklieden die, in de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren :
1° als chauffeur belast zijn met het vervoer van materialen en gereedschap naar de werven van de onderneming;
2° als chauffeur of als aangestelde tewerkgesteld zijn aan werken van vervoer in de ondernemingen voor handel in bouwmaterialen;
3° als chauffeur of als aangestelde tewerkgesteld zijn aan werken van vervoer in de ondernemingen die gebruiksklaar beton produceren en/of leveren.
Onder aangestelde wordt verstaan het niet-rijdend personeel belast met het laden en lossen van de vrachtwagens.
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-61c1ead270085e8ff747f2e7 (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 2. Voor de vaststelling van de arbeidsduur worden de wachttijden bij het laden of lossen, en de wachttijden tengevolge van rijverboden niet als arbeidstijd beschouwd.
Voor de arbeiders tewerkgesteld als chauffeur, bedoeld in artikel 1, 1° en 2°, zijn deze voorziene beschikbaarheidstijden beperkt tot twee uren per dag, met een maximum van tien uren per week.
Voor de arbeiders tewerkgesteld als chauffeur, bedoeld in artikel 1, 3°, zijn deze voorziene beschikbaarheidstijden beperkt tot één uur per dag, met een maximum van vijf uren per week.
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-58498185e52e5058354349be (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 3. Voor de vaststelling van de arbeidsduur van het niet-rijdend personeel aangesteld tot laden en lossen wordt de voorziene beschikbaarheidstijd gedurende dewelke de arbeider ter beschikking staat van de werkgever, alhoewel hij geen prestatie kan leveren noch een andere bijkomende activiteit kan uitoefenen wegens de afwezigheid van voertuigen en/of van goederen waarmede hij zich zou moeten bezighouden, niet als arbeidstijd beschouwd.
Voor de aangestelde bedoeld in artikel 1, 2° zijn deze voorziene beschikbaarheidstijden beperkt tot twee uren per dag, met een maximum van tien uren per week.
Voor de aangestelde bedoeld in artikel 1, 3° zijn deze voorziene beschikbaarheidstijden beperkt tot één uur per dag, met een maximum van vijf uren per week.
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-9900133db53b0fd50d9e2787 (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Art. 4. De werkgever die een mobiele werknemer tewerkstelt, verzoekt hem schriftelijk een overzicht te geven van de bij een andere werkgever gepresteerde arbeidstijd als mobiele werknemer. De mobiele werknemer verstrekt deze gegevens eveneens schriftelijk.
Voor de toepassing van dit artikel wordt onder mobiele werknemer verstaan de werknemer die vervoersactiviteiten uitvoert.
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-1146530bd3a73ce732273b7b (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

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
Dossiernummer : 2009071216
Naar boven
Naar boven
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-aa353895127b5b22263e92bc (cited by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Titel
2009202306
12 JULI 2009. - Koninklijk besluit betreffende de arbeidsduur van het personeel tewerkgesteld in sommige ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf (PC 124)
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 14 augustus 2009
Nummer: 2009202306
bladzijde: 54282
Dossiernummer: 2009-07-12/16
Inwerkingtreding : 14 augustus 2009
Deze tekst wijzigt de volgende tekst:
2008013103
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-3c7f0fccacf6a5071dfa11bb (context by lk-fe4d8919-8ee5-46cf-829b-7e29a02ff86d)

```text
Inhoudstafel
```

### fps-employment-posting-sheet-pc124-fr p-2d49c0ced609616351d8ab96 (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Art. 15. La présente convention collective de travail entre en vigueur le 1 er juillet 2014. Elle est conclue
pour une durée indéterminée
CP 124 11
Dernière adaptation: 13/10/2026
2.2 Primes/Indemnités
2.2.1 Timbres fidélité
CCT du 12 septembre 2013 (117345) (A.R. 28/04/2014 - M.B. 19/08/2014)
modifiée par la CCT du 14 février 2019 (151099) (A.R. 23/06/2019 –M.B. 11/07/2019)
Art.1§2 est modifié par la CCT 151099
Art.1§3 est ajouté par la CCT 151099
2.2.1.1 Champ d'application
```

### fps-employment-posting-sheet-pc124-fr p-dc807e46c9af2adbd467f22a (cited by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Article 1er. § 1. La présente convention s'applique également aux intérimaires occupés chez une
entreprise visée à l'alinéa1er, et aux agences d'intérim qui les mettent à disposition.
Conformément à la disposition de l'article 12 de la loi du 24 juillet 1987 sur le travail temporaire, le
travail intérimaire et la mise de travailleurs à la disposition d'utilisateurs, cette convention s'applique
également aux intérimaires occupés chez une entreprise visée à l'alinéa 1, et aux agences d'intérim
qui les mettent à disposition.
La présente convention collective de travail ne s'applique pas aux occupations des personnes avec un
contrat d'occupation d'étudiants, visé au Titre VII de la loi du 3 juillet 1978 relative aux contrats de
travail.
```

### fps-employment-posting-sheet-pc124-fr p-e72561bcb6bb98560d00da61 (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
§ 2. Conformément à l'article 5 de la loi du 5 mars 2002 transposant la directive 96/71/CE du
Parlement européen et du Conseil du 16 décembre 1996 concernant le détachement de travailleurs
effectué dans le cadre d'une prestation de services et instaurant un régime simplifié pour la tenue de
documents sociaux par les entreprises qui détachent des travailleurs en Belgique, les timbres fidélité
et les timbres intempéries visés par la présente convention appartiennent aux conditions de travail et
de salaire que doit respecter un employeur étranger qui occupe des travailleurs étrangers en Belgique
et dont l'activité relève de la compétence de la Commission paritaire de la construction.
Les dispositions de la présente convention concernant le paiement des cotisations et l'émission et la
valorisation des timbres fidélité ne s'appliquent toutefois pas à l'employeur étranger établi dans l'un
des Etats membres de l'Union européenne et aux ouvriers qu'il occupe temporairement en Belgique,
lorsque ces ouvriers bénéficient déjà, pour la période de leur occupation, d'avantages comparables
aux timbres fidélité.
Un régime comparable aux timbres fidélité implique que l'employeur est tenu, en application des
régimes en vigueur dans son pays, de payer en plus du salaire normal, une prime (prime de fin
d'année, prime de Noël ou 13ème mois). En général, il s'agit d'une prime qui est octroyée chaque
année et dont le montant correspond environ à un mois de salaire. Les indemnités relatives aux
vacances annuelles des travailleurs et les indemnités de détachement ne sont pas visées.
Les dispositions de la présente convention concernant le paiement des cotisations et l'émission et la
valorisation des timbres intempéries ne s'appliquent pas aux employeurs étrangers et aux ouvriers
qu'ils occupent temporairement en Belgique. L'employeur étranger reste tenu de respecter les
```

### fps-employment-posting-sheet-pc124-en p-28515294c67895ae608f94b3 (cited by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Article 1. § 1. This CLA also applies to temporary workers employed by a company referred to in
paragraph 1 and to the temporary work agencies supplying them.
In accordance with the provision of Article12 of the Act of 24 July 1987 on temporary employment and
the supply of workers for a user, this agreement also applies to temporary workers employed by a
company referred to in paragraph 1 and to the temporary work agencies supplying them.
This CLA is not applicable to people employed with a student employment contract.
```

### fps-employment-posting-sheet-pc124-en p-da8e1e632877f43541dca2b3 (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
§ 2. In accordance with Article 5 of the Act of 5 March 2002 implementing Directive 96/71/EC of the
European Parliament and of the Council of 16 December 1996 concerning the posting of workers in
JC 124 11
Latest modification: 13/10/2026
the framework of the provision of services and establishing a simplified system of social
documentation for undertakings posting workers to Belgium, the fidelity stamps and bad-weather
stamps referred to in this agreement are part of the salary and working conditions to be complied with
by any foreign employer posting workers to Belgium and whose activity falls within the competence of
the Joint Committee for the construction sector
The provisions of this agreement concerning the payment of the contributions and the allocation and
valuation of the fidelity stamps, however, do not apply to foreign employers located in one of the
Member States of the European Union, nor to the workers they temporarily post to Belgium if these
workers are already receiving benefits for their period of employment in Belgium, which are
comparable to the fidelity stamps.
A similar arrangement to the fidelity stamps implies that the employer, pursuant to the rules he is
subject to in his/her country, is obliged to pay a bonus on top of the normal wage (end-of-year bonus,
Christmas bonus or 13th month). Usually this bonus is granted every year and the amount
corresponds approximately to one month's salary. This does not concern allowances with regard to
the workers' annual holidays, nor secondment allowances. The provisions of this agreement
concerning the payment of the contributions and the allocation and valuation of the bad-weather
```

### pc124-stamps-cao-binding-2014-04-28 p-f9b1e9865fdddb8948c9df9f (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 28 april 2014.
FILIP
Van Koningswege :
De Minister van Werk,
Mevr. M. DE CONINCK
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 12 september 2013
Toekenning van getrouwheidszegels en weerverletzegels (Overeenkomst geregistreerd op 11 oktober 2013 onder het nummer 117345/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-stamps-cao-binding-2014-04-28 p-31707deff862c801a993673a (cited by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Artikel 1. § 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers en de arbeiders van de ondernemingen die onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteren.
Onder "arbeiders" wordt verstaan : de arbeiders en de arbeidsters.
Deze overeenkomst is eveneens van toepassing op de uitzendkrachten tewerkgesteld bij een onderneming bedoeld in het 1e lid, en op het uitzendkantoor dat hen ter beschikking stelt.
In overeenstemming met de bepaling van artikel 12 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, is deze overeenkomst eveneens van toepassing op de uitzendkrachten tewerkgesteld bij een onderneming bedoeld in het 1e lid, en op het uitzendkantoor dat hen ter beschikking stelt.
Deze collectieve arbeidsovereenkomst is niet van toepassing op de tewerkstellingen van personen met een arbeidsovereenkomst voor studenten, bedoeld in titel VII van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### pc124-stamps-cao-binding-2014-04-28 p-cbbfd004b1bb9fd6d0c72915 (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
§ 2. In overeenstemming met artikel 5 van de wet van 5 maart 2002 tot omzetting van een Richtlijn 96/71/EG van het Europees Parlement en de Raad van 16 december 1996 betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten, en tot invoering van een vereenvoudigd stelsel betreffende het bijhouden van sociale documenten door ondernemingen die in België werknemers ter beschikking stellen, maken de getrouwheidszegels en weerverletzegels bedoeld bij deze overeenkomst deel uit van de arbeids- en loonvoorwaarden na te leven door een buitenlandse werkgever die in België gedetacheerde werknemers tewerkstelt en wiens activiteit onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteert.
De bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de valorisatie van de zegels zijn evenwel niet van toepassing op de buitenlandse werkgever gevestigd in één van de lidstaten van de Europese Unie, en op de arbeiders die zij tijdelijk in de periode van tewerkstelling in België reeds voordelen genieten, die vergelijkbaar zijn met de weerverlet- en de getrouwheidszegels in toepassing van de regelingen waaraan hun werkgever in zijn land van vestiging is onderworpen.
De buitenlandse werkgever is gehouden zich in te schrijven bij het in artikel 6 bepaalde inningsorganisme via het aanmeldingsformulier beschikbaar op de Limosa-website (rubriek "andere verplichtingen waaraan moet voldaan worden") of te verkrijgen bij het voormelde inningsorganisme. De werkgever duidt in het formulier aan of een vergelijkbare regeling al dan niet van toepassing is. Hij bezorgt, in voorkomend geval, alle nodige inlichtingen aan het voormelde inningsorganisme.
Wanneer de buitenlandse werkgevers een vergelijkbare regeling inroept, beoordeelt het voormelde inningsorganisme of die regeling aan niet vergelijkbaar is. Het deelt zijn bevindingen mee aan de buitenlandse werkgever die slechts gelden onder voorbehoud dat de Inspectie Toezicht Sociale Wetten geen vaststelling doet waaruit zou blijken dat zijn arbeiders niet het voordeel ontvangen waarop zij recht hebben.
HOOFDSTUK II. - Bijdragen bestemd voor de toekenning van zegels
```

### pc124-stamps-cao-binding-2014-04-28 p-2adc7c8aee3ca2770448b434 (cited by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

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
Inhoudstafel van 19 augustus 2014
Numac : 2014201989
2014201989
```

### pc124-stamps-cao-binding-2014-04-28 p-3225c4af9b6ef6a930554311 (cited by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
28 APRIL 2014. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 september 2013, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning van getrouwheidszegels en weerverletzegels (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-stamps-cao-binding-2014-04-28 p-e95e3a7d1f0bdd36b33230ed (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 september 2013, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning van getrouwheidszegels en weerverletzegels.
```

### pc124-stamps-cao-binding-2014-04-28 p-4a2c0a2ca99ff4acae8d7bf9 (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Art. 25. De Patronale Dienst voor Organisatie en Kontrole van de Bestaanszekerheidsstelsels, vereniging zonder winstbejag, is onder de bij artikel 23 van de statuten van het "Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf" gestelde voorwaarden, belast met de administratieve, boekhoudkundige en financiële organisatie van de verrichtingen die voortvloeien uit de toepassing van deze collectieve arbeidsovereenkomst.
Inzonderheid eist het van de in artikel 21 bedoelde betalingsinstellingen, de nodige rechtvaardigingsstaten met het oog op de toekenning van de bedragen die deze instellingen nodig hebben om hun verplichtingen na te komen.
HOOFDSTUK VIII. - Geldigheidsduur
```

### pc124-stamps-cao-binding-2014-04-28 p-d10d46e958a471bce2ddb2db (cited by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Art. 26. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2013. De nieuwe bepalingen over het opmaken en verzenden van de documenten van de zegels zijn van toepassing voor elke uitgifte van zegels vanaf die datum, ook met betrekking tot voorbije dienstjaren.
Deze overeenkomst vervangt de collectieve arbeidsovereenkomst van 13 september 2007 betreffende de toekenning van getrouwheidszegels en weerverletzegels (registratienummer : 87528/CO/124).
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door één der partijen worden opgezegd met inachtneming van een opzeggingstermijn van twee jaar. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 28 april 2014.
De Minister van Werk,
Mevr. M. DE CONINCK
```

### pc124-stamps-cao-binding-2014-04-28 p-f5040f5c90ba411d942d3ec3 (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2014-08-19&lg_txt=n&numac_search=2014201989 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 19 augustus 2014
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

### pc124-cao-2026-10-15-flexi-jobs p-7fba6b603f381e55e7e74f7c (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Artikel 5. De arbeiders tewerkgesteld met een Article 5. Les ouvriers occupés sous contrat
flexi-job overeenkomst door een onderneming flexi-job par une entreprise visée à l'article 1er
bedoeld in artikel 1 zijn uitgesloten van de sont exclus de l'octroi de chèques-repas tel que
toekenning van maaltijdcheques zoals bepaald prévu dans la convention collective de travail du
in de collectieve arbeidsovereenkomst van 19 19 mars 2026 relative à l'octroi de chèques-
maart 2026 betreffende de toekenning van repas et à la suppression des écochèques
maaltijdcheques en de opheffing van sectorale sectoriels (numéro d'enregistrement : 199088/
ecocheques (registratienummer: 199088/00/ CO/1240000).
1240000).
```

### pc124-cao-2026-10-15-flexi-jobs p-aa28c3572e19e38f7dad0588 (cited by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Artikel 6. Voor de arbeiders tewerkgesteld met Article 6. Pour les ouvriers occupés sous
een flexi-job overeenkomst door een contrat flexi-job par une entreprise visée à
onderneming bedoeld in artikel 1 zijn de l'article 1er, les cotisations sectorielles de
sectorale bestaanszekerheidsbijdragen, sécurité d'existence, y compris les cotisations
inclusief de bijdragen voor getrouwheidszegels pour les timbres fidélité et les timbres
en weerverletzegels, niet verschuldigd. intempéries, ne sont pas dues.
De arbeiders tewerkgesteld met een flexi-job Les ouvriers occupés sous contrat flexi-job par
overeenkomst door een onderneming bedoeld in une entreprise visée à l'article 1er sont par
```

### pc124-cao-2026-10-15-flexi-jobs p-81adee40570179287ab541c3 (cited by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
artikel 1 zijn bijgevolg uitgesloten van alle conséquent exclus de tous les avantages
sectorale bestaanszekerheidsvoordelen. sectoriels de sécurité d'existence.
CAO flexi-jobs -15/10/2026 — CCT flexi-jobs - 4
```

### rsz-fbz-table-2027-1 p-e5faa90d231c9c411bc0b653 (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
423 | Audiovisuele sector | Secteur audiovisuel | F.V./F.F. | 0.14000000000000001
430 | Dentaaltechniek | Technique dentaire | 0.5 | 0.5
Notariaat | Notaires | F.V. / F.F. | 2.48
434 - 435 | +
Sectoraal aanvullend pensioen | Pension sectorielle complémentaire | - | 6.5
530 | Makelarij en verzekeringsagentschappen | Entreprises de courtage et agences d'assurances | 0.62 | 0.62
561 | Sociaal Fonds podiumkunsten | Fonds social des arts scéniques | 0.2 | 0.2
Vlaamse Gemeenschap - commerciële werkgevers | Communauté flamande - employeurs commerciaux | + | +
Sectoraal aanvullend pensioen volledige bijdrage | Pension sectorielle complémentaire cotisation complète | 1, 50 | 1, 50
562 | Sociaal Fonds podiumkunsten | Fonds social des arts scéniques | 0.1 | 0.1
Vlaamse Gemeenschap | Communauté flamande | + | +
Sectoraal aanvullend pensioen volledige bijdrage | Pension sectorielle complémentaire cotisation complète | 1, 50 | 1, 50
597 | Ondernemingen voor buurtwerken of -diensten | Services ou travaux de proximité | 6.99 | 6.99
632 | Vlaamse huisvestingsmaatschappijen | Sociétés de logement social agréées de la Région Flamande | 0.16 | 0.16
662 | Podiumkunsten Franse Gemeenschap | Arts scéniques Communauté française | 0.1 | 0.1
NIEUW DIT KWARTAAL | TERUG | NOUVEAU CE TRIMESTRE | RETOUR
VOLGENDE | SUIVANT
FORFAITAIRE BIJDRAGE – BOUW | COTISATION FORFAITAIRE – CONSTRUCTION
WERKGEVERSCATEGORIEËN 024-026-044-054 | CATÉGORIE EMPLOYEURS 024-026-044-054
Het Paritair Comité voor de bouwsector (PC 124) voert vanaf het eerste kwartaal 2027 een nieuwe verlaagde forfaitaire bijdrage in. | La commission paritaire du secteur de la construction (CP 124) instaure une nouvelle cotisation forfaitaire réduite à partir du premier trimestre 2027.
```

### rsz-fbz-table-2027-1 p-e193ee9a801d2969ed8c7dda (cited by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63; excerpt; retrieve the complete passage with source.passages)

```text
[... 2254 characters before]
1 januari van het jaar waarin ze 19 worden, aangegeven worden onder het werknemerskengetal 015 (met vermelding van type leerling). Deze forfaitaire bijdrage wordt niet geïnd voor de flexi werknemers. | À partir du 1er trimestre 2027, un type 3 sera prévu en DmfA sous le code cotisation 826. La nouvelle cotisation forfaitaire réduite n’est pas perçue pour les apprentis déclarés avec l’indice travailleur 035 ni pour les apprentis qui sont déclarés sous l’indice travailleur 015 à partir du 1er janvier de l’année au cours de laquelle ils atteignent 19 ans (avec indication du type d'apprenti). Cette cotisation forfaitaire n'est pas perçue pour les flexi-travailleurs.
De bestaande verlaagde forfaitaire bijdrage voor arbeiders -25 jaar die na 30 juni 2007 in dienst zijn getreden, wordt in alle werkgeverscategorieën (024/224/026/226/044/054/244/254) geleidelijk uitgefaseerd. Deze bijdrage geldt uitsluitend nog voor indiensttredingen tot uiterlijk 31 december 2026 en dit voor het kwartaal van indiensttreding bij de betrokken werkgever en de 7 daaropvolgende kwartalen. | La cotisation forfaitaire réduite existante pour les ouvriers de moins de 25 ans entrés en service après le 30/06/2007 est progressivement supprimée dans toutes les catégories d'employeurs (024/224/026/226/044/054/244/254). Cette cotisation ne reste valable que pour les entrées en service jusqu'au 31/12/2026, ce pour le trimestre d'entrée en service auprès de l'employeur concerné et au cours des 7 trimestres suivants.
De forfaitaire en procentuele bestaanszekerheidsbijdragen worden niet geïnd voor de flexi werknemers. (CAO van 16 juli 2026) | Les cotisations de sécurité d'existence forfaitaires et exprimées en pourcentage ne sont pas perçues pour les flexi-travailleurs (CCT du 16 juillet 2026).
BIJDRAGE BESTAANSZEKERHEID – COMMERCIËLE NEDERLANDSTALIGE WERKGEVERS PODIUMKUNSTEN | COTISATION DE SÉCURITÉ D'EXISTENCE – EMPLOYEURS COMMERCIAUX NEÉRLANDOPHONE
WERKGEVERSCATEGORIE 561 | CATÉGORIE EMPLOYEUR 561
Vanaf het eerste kwartaal 2027 wordt de RSZ belast met een extra inning voor de Nederlandstalige commerciële werkgevers van de podiumkunsten (PC 304). Deze bijdrage komt bovenop de reeds bestaande bijdragen binnen de sector. | À partir du premier trimestre 2027, l'ONSS sera chargé d'assurer une perception supplémentaire à l'encontre des employeurs commerciaux néerlandophones des arts de la scène (CP 304). Cette cotisation s'ajoute aux cotisations existantes dans le secteur.
Om de commerciële werkgevers van de podiumkunsten te kunnen onderscheiden van de andere werkgevers binnen de sector is een nieuwe werkgeverscategorie “561” gecreëerd. Het sociaal Fonds voor de Podiumkunsten van de Vlaamse Gemeenschap is de authentieke bron om de lijst van werkgevers samen te stellen. | Une nouvelle catégorie d'employeurs « 561 » a été créée afin de distinguer les employeurs commerciaux des arts de la scène des autres employeurs du secteur. Le sociaal Fonds voor de Podiumkunsten van de Vlaamse Gemeenschap fait office de source authentique en vue de constituer la liste des employeurs.
In de DmfA worden vanaf het eerste kwartaal 20
[... 2333 characters after]
```

### rsz-fbz-table-2027-1 p-b23d576641723cb8ce5c2895 (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Vanaf 1 juli 2026 is het systeem van flexi-jobs uitgebreid naar de gehele private en publieke sector, rekening houdend met de regels voor de toegang tot beschermde beroepen (Wet van 28 juni 2026 houdende diverse bepalingen inzake flexi-jobs BS 2 juli 2026). | À partir du premier juillet 2026, le système des flexi-jobs sera étendu à l'ensemble des secteurs privé et public, en tenant compte des règles pour l'accès aux professions protégées (loi du 28 juin 2026 portant dispositions diverses concernant les flexi-jobs MB 2 juillet 2026).
De RSZ zal op vraag van de sector papier- en kartonbewerking (PC 136 en PC 222) vanaf het eerste kwartaal 2027 de bestaanszekerheidsbijdrage innen voor de flexi werknemers. | À la demande du secteur de la transformation du papier et du carton (CP 136 et CP 222), l'ONSS percevra, à partir du premier trimestre 2027, la cotisation de sécurité d'existence pour les travailleurs flexi.
Op de DmfA zal voor het werknemerskengetal 050 (arbeiders) de bestaanszekerheidsbijdrage onder bijdragecode “820” en voor het werknemerskengetal 450 (bedienden) de bestaanszekerheidsbijdrage onder de bijdragecode “830” verschuldigd zijn. | Dans le DmfA, la cotisation de sécurité d'existence sera due sous le code de cotisation « 820 » pour le code de travailleur 050 (ouvriers) et sous le code de cotisation « 830 » pour le code de travailleur 450 (employés).
De bijdrage voor de flexi werknemers zal berekend worden op alle brutolonen aan 100% aangegeven onder de looncodes 22 en 23. | La cotisation pour les travailleurs flexi sera calculée sur tous les salaires brut déclarés à 100% sous les codes de rémunération 22 et 23.
GEWIJZIGDE BIJDRAGEN | TERUG | COTISATIONS MODIFIEES | RETOUR
Met onderstaande tabel worden enkel de werkgeverscategorieën weergegeven waarvoor wijzigingen optreden. Onder de werkgeverscategorie bevindt zich een cijfer dat aangeeft of de bijdragen van toepassing zijn op handarbeiders (1), bedienden (2) of beiden (3). | Le tableau ci-dessous reprend uniquement les catégories d'employeurs pour lesquelles des modifications ont été apportées. Sous la catégorie employeur se trouve un chiffre qui indique si les cotisations sont d'application pour: les ouvriers (1), les employés (2) ou les deux (3).
S.F. = Sociaal Fonds van het Aanvullend Nationaal Paritair Comité voor de bedienden (PC 200) | F.S. = Fonds Social de la Commission paritaire nationale auxilliaire pour les employés (CP 200)
S.F. 201 = Sociaal Fonds voor de Zelfstandige Kleinhandel (PC 201) | F.S. 201 = Fonds Social pour le Commerce de détail indépendant (CP 201)
F.V. ARB. = Fonds voor de vorming van de arbeiders in het aanvullend paritair comité van de werklieden (PC 100) | F.F. OUV = Fonds pour la formation des ouvriers dans la commission paritaire auxilliaire des ouvriers (CP 100)
Werkgeverscategorie | 024 | Catégorie employeur | 024
Arbeiders/Bedienden | Ouvriers/Employés
ff x µ (c) | Basis 20+ | Basis 20- | ff x µ (c) nw intreder | ff x µ (c) [-25] | ff x µ (c) | Base 20+ | Base 20- | ff x µ (c) nouv entrée | ff x µ (c) [-25]
S.F. / S.F. 201 | F.S. / F.S. 201
F.V. | F.F.
vierde kwartaal 2026 | 644 | 0.13270000000000001 | 0.1477 | - | 444 | 4° trimestre 2026 | 644 | 0.13270000000000001 | 0.1477 | - | 444
eerste kwartaal 2027 | 644 | 0.13270000000000001 | 0.1477 | 384 | 444 | 1° trimestre 2027 | 644 | 0.13270000000000001 | 0.1477 | 384 | 444
Werkgeverscategorie | 026 | Catégorie employeur | 026
Arbeiders/Bedienden | Ouvriers/Employés
ff x µ (c) | Basis 20+ | Basis 20- | ff x µ (c) nw intreder | ff x µ (c) [-25] | ff x µ (c) | Base 20+ | Base 20- | ff x µ (c) nouv entrée | ff x µ (c) [-25]
S.F. / S.F. 201 | F.S. / F.S. 201
```

### pc124-cao-2026-10-15-flexi-jobs p-634b20584378e56a2efb9a54 (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Neerlegging-Dépôt: 15/10/2026
Regist.-Enregistr.: 05/11/2026
N°: 202768/CO/124
PARITAIR COMITE VOOR HET COMMISSION PARITAIRE DE LA
BOUWBEDRIJF CONSTRUCTION
Collectieve arbeidsovereenkomst Convention collective de travail du
van 15 oktober 2026 15 octobre 2026
Flexi-jobs Flexi-jobs
Hoofdstuk 1 -Toepassingsgebied Chapitre 1er- Champ d'application
```

### pc124-cao-2026-10-15-flexi-jobs p-e14c380063eee24b2bc23893 (cited by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Artikel 1. Deze collectieve arbeidsovereen­ Article 1er. La présente convention collective de
komst is van toepassing op de werkgevers van de travail s'applique aux employeurs des
ondernemingen die onder het Paritair Comité entreprises ressortissant à la Commission
voor het Bouwbedrijf ressorteren en op de paritaire de la Construction et aux ouvriers qu'ils
arbeiders die zij tewerkstellen. occupent.
In deze collectieve arbeidsovereenkomst Dans cette convention collective de travail, on
verstaat men onder arbeiders: de arbeiders en entend par ouvrier : les ouvriers et les ouvrières.
arbeidsters.
Deze collectieve arbeidsovereenkomst is Cette convention collective de travail s'applique
eveneens van toepassing op de uitzendkrachten également aux intérimaires occupés chez une
tewerkgesteld bij een onderneming bedoeld in entreprise visée à l'alinéa 1er, et aux agences
het 1e lid, en op het uitzendkantoor dat hen ter d'intérim qui les mettent à disposition.
beschikking stelt.
```

### pc124-cao-2026-10-15-flexi-jobs p-2e2a59ea9e9e8f7313ec3eae (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Artikel 2. Deze collectieve arbeidsovereen­ Article 2. La présente convention collective de
komst heeft tot doel om de flexi-job travail a pour objectif de limiter l'occupation
tewerkstelling te beperken voor de dans le cadre de flexi-jobs pour les entreprises
ondernemingen die ressorteren onder het ressortissant à la Commission paritaire de la
Paritair Comité voor het Bouwbedrijf en stelt Construction et fixe à cet effet des critères
daartoe criteria van gedeeltelijke uitsluiting vast. d'exclusion partielle.
In overeenstemming met artikel2 van de wet van Conformément à l'article 2 de la loi du 16
16 november 2015 houdende diverse novembre 2015 portant des dispositions
bepalingen inzake sociale zaken, zoals gewijzigd diverses en matière sociale, telle que modifiée
door de wet van 28juni 2026 houdende diverse par la loi du 28 juin 2026 portant des dispositions
bepalingen inzake flexi-jobs, wordt een diverses en matière de flexi-jobs, une exclusion
(gedeeltelijke) uitsluiting in principe opgenomen (partielle) est en principe reprise dans un arrêté
in een koninklijk besluit. royal.
Indien, om welke reden ook, de in deze Si, pour quelque raison que ce soit, les critères
overeenkomst bepaalde criteria niet zouden prévus par la présente convention ne
voldoen om de gedeeltelijke uitsluiting op te permettaient pas de prévoir l'exclusion partielle
nemen in een in het vorig lid bedoeld koninklijk dans un arrêté royal visé à l'alinéa précédent,
besluit, belet dit niet dat de beperkingen cela n'empêcherait pas que les limitations
bepaald in deze overeenkomst van toepassing prévues par la présente convention soient
zijn en kunnen afgedwongen worden door de applicables et puissent être imposées par la
```

### pc124-stamps-cao-binding-2019-06-23 p-2ecbccdeb1170620c0bd7927 (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers en de arbeiders van de ondernemingen die behoren tot het Paritair Comité voor het bouwbedrijf.
Onder "arbeiders" wordt verstaan : de arbeiders en de arbeidsters.
Deze collectieve arbeidsovereenkomst heeft tot doel de collectieve arbeidsovereenkomst van 12 september 2013 betreffende de toekenning van getrouwheidszegels en weerverletzegels (registratienummer : 117345/CO/124) te wijzigen ten einde te bepalen dat buitenlandse werkgevers door het verrichten van de Limosa-aangifte automatisch voldoen aan hun inschrijvingsplicht bij PDOK.
HOOFDSTUK II. - Wijzigende bepaling
```

### pc124-stamps-cao-binding-2019-06-23 p-ab1a72d8fbd8ce333f618f10 (cited by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Art. 2. Artikel 1, § 2 van de voormelde collectieve arbeidsovereenkomst van 12 september 2013 wordt vervangen door de volgende bepalingen :
" § 2. In overeenstemming met artikel 5 van de wet van 5 maart 2002 tot omzetting van de richtlijn 96/71/EG van het Europees Parlement en de Raad van 16 december 1996 betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten en tot invoering van een vereenvoudigd stelsel betreffende het bijhouden van sociale documenten door ondernemingen die in België werknemers ter beschikking stellen, maken de getrouwheidszegels en weerverletzegels bedoeld bij deze overeenkomst deel uit van de arbeids- en loonvoorwaarden na te leven door een buitenlandse werkgever die in België gedetacheerde werknemers tewerkstelt en wiens activiteit onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteert.
De bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de valorisatie van de getrouwheidszegels zijn evenwel niet van toepassing op de buitenlandse werkgever gevestigd in één van de Lidstaten van de Europese Unie en op de arbeiders die zij tijdelijk in België tewerkstellen, wanneer deze arbeiders, voor de periode van tewerkstelling in België, reeds voordelen genieten, die vergelijkbaar zijn met de getrouwheidszegels.
Een vergelijkbare regeling aan de getrouwheidszegels houdt in dat de werkgever, in toepassing van de regelingen van kracht in zijn land, verplicht is om bovenop het normale loon een premie te betalen (eindejaarspremie, kerstpremie of 13de maand). Gewoonlijk gaat het om een premie die jaarlijks wordt toegekend en waarvan het bedrag ongeveer overeenstemt met een maandwedde. Niet bedoeld zijn vergoedingen met betrekking tot de jaarlijkse vakantie van de werknemer en detacheringsvergoedingen.
De bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de valorisatie van de weerverletzegels zijn niet van toepassing op buitenlandse werkgevers en op de arbeiders die zij tijdelijk in België tewerkstellen. De buitenlandse werkgever blijft wel gehouden de algemene Belgische wettelijke bepalingen die de toekenning van een volledig gewaarborgd dagloon garanderen bij onderbreking van de arbeidsdag wegens weerverlet te respecteren.".
```

### pc124-stamps-cao-binding-2019-06-23 p-257c643c8b6e1dc4a214595e (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Art. 3. Artikel 1 van de voormelde collectieve arbeidsovereenkomst van 12 september 2013 wordt aangevuld met een § 3 die als volgt luidt :
"Een buitenlandse werkgever is gehouden zich in te schrijven bij het in artikel 6 bedoelde inningsorganisme.
Een buitenlandse werkgever voldoet automatisch aan voormelde verplichting door het verrichten van de Limosa-aangifte, in toepassing van hoofdstuk 8 van titel IV van de programmawet (I) van 27 december 2006, waarin "bouw" is aangeduid als aard van de diensten verricht in het kader van de detachering in België en de vraag beantwoord is of aan de arbeider een premie betaald wordt die vergelijkbaar is met het in deze collectieve arbeidsovereenkomst bedoelde voordeel van de getrouwheidszegel.
Wanneer een buitenlandse werkgever een vergelijkbare regeling inroept, beoordeelt het voormelde inningsorganisme of die regeling al dan niet vergelijkbaar is overeenkomstig het voorgaande lid en deelt zijn bevindingen mee aan de buitenlandse werkgever. In voorkomend geval bezorgt de buitenlandse werkgever aan het voormelde inningsorganisme, op verzoek van deze laatste, de nodige bijkomende inlichtingen.
De bevinding van het voormelde inningsorganisme dat de bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de valorisatie van de getrouwheidszegels niet van toepassing zijn op een buitenlandse werkgever, geldt slechts onder voorbehoud dat de Inspectie Toezicht Sociale Wetten geen vaststellingen doet waaruit zou blijken dat die buitenlandse werkgever toch geen vergelijkbare premie betaalt.".
HOOFDSTUK III. - Geldigheidsduur
```

### pc124-stamps-cao-binding-2019-06-23 p-817354f82bc777940b4e16b2 (cited by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2019.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de voormelde collectieve arbeidsovereenkomst van 12 september 2013 die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 23 juni 2019.
De Minister van Werk,
K. PEETERS
```

### pc124-stamps-cao-binding-2019-06-23 p-0471cc1b388e8664578b6ceb (context by lk-43ec42ea-fc19-493d-87ed-fc4bd86b0e63)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2019-07-11&lg_txt=n&numac_search=2019202458 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 11 juli 2019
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

### pc124-ready-mixed-work-regimes-cao-binding-2008-05-18 p-144d8c996ebbe9f4c1eb2ab5 (context by lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Art. 9. De werkgever moet, elke maand, een prestatiestaat aan elke Art. 9. L’employeur est, chaque mois, tenu de délivrer un état des
werknemer afleveren die, voor elke dag van deze maand en in totaal prestations à chaque travailleur reprenant, pour chaque jour de ce mois
voor alle dagen van deze maand, de volgende elementen bevat : et au total pour l’ensemble des jours de ce mois, les éléments suivants :
- het aantal effectieve gepresteerde uren; - le nombre d’heures effectivement prestées;
- het aantal uren beschikbaarheidstijd; - le nombre d’heures de disponibilité;
- het aantal uren die recht geven op een toeslag; - le nombre d’heures donnant droit à sursalaire;
- het aantal uren in te halen. - le nombre d’heures à récupérer.
HOOFDSTUK V. — Loontoeslag CHAPITRE V. — Supplément de salaire
```

### pc124-cao-2006-06-22-ready-mixed-work-regimes p-df281f6ba77501ca2b2c453b (context by lk-9b544207-a699-4a65-aef1-e76b97525ff7)

```text
Artikel 9. De werkgever moet, elke maand, een Article 9. L'employeur est, chaque mois, tenu de
prestatiestaat aan elke werknemer afleveren die, délivrer un état des prestations à chaque travailleur
voor elke dag van deze maand en in totaal voor reprenant, pour chaque jour de ce mois et au total
aile dagen van deze maand, de volgende pour l'ensemble des jours de ce mois, les éléments
elementen bevat: suivants:
het aantal effectieve gepresteerde uren; le nombre d'heures effectivement prestées;
het aantal uren beschikbaarheidtijd; le nombre d'heures de disponibilité;
het aantal uren die recht geven op een toeslag; le nombre d'heures donnant droit à sursalaire;
het aantal uren in te halen. le nombre d'heures à récupérer.
Hoofdstuk 5 - Loontoeslag Chapitre 5 - Supplément de salaire
```

### labour-act-1971 p-30572a674f52503287340477 (context by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Art. 17. <W 1987-03-17/33, art. 19, 002; Inwerkingtreding : 01-07-1987> De werknemers die (arbeid verrichten in opeenvolgende ploegen) kunnen op zondag worden tewerkgesteld op voorwaarde dat hun arbeid een keer per week wordt onderbroken gedurende een periode van vierentwintig opeenvolgende uren waarvan er ten minste achttien op de zondag vallen. <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1998>
```

### labour-act-1971 p-486dd6ab912ed2a5e57e6811 (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Art. 18. De rusttijdregeling wordt bij verordening vastgesteld :
1° voor de door het Rijk beheerde bedrijven;
2° voor de spoor- en buurtspoorwegbedrijven; deze verordeningen behoeven goedkeuring van de Minister tot wiens bevoegdheid het Verkeerswezen behoort.
Afdeling 2. - Arbeidsduur.
```

### labour-act-1971 p-652c3ddbd48a1e971a078a4a (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Art. 3bis. <Ingevoegd bij W 1996-12-06/30, art. 6; Inwerkingtreding : 03-01-1997> De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders. <W 1998-12-04/31, art. 3, 019; Inwerkingtreding : 27-12-1998>
De Koning kan, op voorstel van het bevoegd paritair orgaan, en onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
Bij ontstentenis van het in het tweede lid bedoeld voorstel en na advies van de Nationale Arbeidsraad, kan de Koning, onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
```

### labour-act-1971 p-f7e82da32a5c0b51abd959f6 (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Art. 3ter.<W 2002-08-02/45, art. 93, 022 Inwerkingtreding : 29-08-2002> De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts.
[1 ...]1
----------
(1)<W 2010-12-12/05, art. 12, 031; Inwerkingtreding : 01-02-2011>
```

### labour-act-1971 p-f1b8c62efd02123abf4c32cf (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Art. 3quater. <Ingevoegd bij W 2006-07-20/39, art. 250; Inwerkingtreding : 07-08-2006> De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, en volgens de voorwaarden en nadere regelen die Hij bepaalt, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht. De Koning kan eveneens specifieke bepalingen voor deze categorie van werknemers invoeren.
```

### labour-act-1971 p-0a57ed0212a3f3bb5ba3e222 (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Art. 4. De Koning kan op voorstel van de bevoegde paritaire comités en na advies van de Nationale Arbeidsraad, de in artikel 3 genoemde bepalingen zo nodig onder door Hem te stellen voorwaarden, geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen.
Wanneer de Nationale Arbeidsraad de functie vervult die door het eerste lid aan de paritaire comités is opgedragen, beraadslaagt en beslist hij alleen dan geldig wanneer ten minste de helft van de leden die de werkgevers vertegenwoordigen en de helft van de leden die de werknemers vertegenwoordigen aanwezig zijn. Alleen de vertegenwoordigers van de werkgevers en de vertegenwoordigers van de werknemers hebben beslissende stem. Het voorstel moet bovendien worden genomen met eenparigheid van stemmen.
```

### labour-act-1971 p-dc7862084523992b76d447dc (context by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Art. 5.De nietigheid van de dienstbetrekking kan niet worden ingeroepen:
1° tegen jeugdige werknemers;
2° tegen andere dan jeugdige werknemers, wanneer arbeid wordt verricht:
a) ingevolge een dienstbetrekking nietig wegens inbreuk op de bepalingen die de regelen van de arbeidsverhoudingen tot voorwerp hebben;
b) in speelzalen;
[1 3° tegen werknemers die zich prostitueren.]1
----------
(1)<W 2022-02-21/06, art. 6, 045; Inwerkingtreding : 31-03-2022>
HOOFDSTUK II. - Verbod om arbeid te verrichten.
Afdeling 1. <L 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> _ Kinderarbeid.
Onderafdeling 1. - Definities.
```

### fod-waso-working-time-and-reduction p-45faf50505d414e8c0bd5190 (context by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
De wekelijkse arbeidsduur is de effectieve wekelijkse arbeidsduur en niet deze die gemiddeld wordt toegepast (in een onderneming, waar de wekelijkse arbeidsduur op jaarbasis werd verminderd tot 38 uren door het toekennen van 12 bijkomende rustdagen blijft de effectieve wekelijkse arbeidsduur vastgesteld op 40 uren).
De referteperiode is in principe een trimester, maar zij kan op ten hoogste één jaar (annualisering van de arbeidsduur) worden gebracht bij koninklijk besluit (art. 26bis) (PDF, 424.6 KB) of bij collectieve arbeidsovereenkomst, evenals bij eenvoudige wijziging van het arbeidsreglement in de ondernemingen die niet genieten van de bepalingen van een koninklijk besluit of een collectieve arbeidsovereenkomst.
Gaat het om een arbeidsregeling met nachtprestaties, dan kan de referteperiode enkel verlengd worden via een koninklijk besluit of een bij koninklijk besluit algemeen verbindend verklaarde collectieve arbeidsovereenkomst (en dus per definitie gesloten in een paritair orgaan).
De overuren gepresteerd ten gevolge van een geval van overmacht, moeten niet worden ingehaald. Hetzelfde geldt voor de vrijwillige overuren.
```

### fod-waso-working-time-and-reduction p-e0d25d476532a1335b17f056 (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Het naleven van een interne grens
De mogelijkheid die wordt geboden om de arbeidsduur te spreiden over een referteperiode is niet onbeperkt.
De wetgever heeft willen vermijden dat de werknemers worden verplicht tot het leveren van veel prestaties gedurende lange periodes.
Om het regelmatig toekennen van inhaalrust te waarborgen, werd bepaald dat het aantal gepresteerde uren boven de gemiddelde arbeidsduur, op geen enkel ogenblik van de referteperiode een interne grens mag overschrijden. Deze grens werd vastgelegd op 143 uren.
Met andere woorden de arbeidsduur mag, op welk ogenblik ook, nooit meer bedragen dan:
(Wekelijkse arbeidsduur (40u of CAO) X Aantal weken verstreken in de referteperiode) + 143 uren
In een onderneming waar de arbeidsduur 40 uren bedraagt, mag de arbeidsduur op het einde van de van de 6de week 383 uren niet overschrijden ((40 X 6) + 143).
Deze interne grens mag tijdens eenzelfde referteperiode meermaals worden bereikt. Zij heeft dus niet voor gevolg het aantal uren waarmee de grens van de normale wekelijkse arbeidsduur wordt overschreden te beperken tot 78 uren per referteperiode.
Indien gedurende de referteperiode de grens bereikt is, zullen nieuwe overschrijdingen maar kunnen plaatsvinden nadat inhaalrust zal toegekend zijn.
Een collectieve arbeidsovereenkomst die door de Koning algemeen verbindend verklaard is, kan die grens van 143 uren verhogen.
De in de betrokken referteperiode gepresteerde overuren die geen recht doen ontstaan op inhaalrust (bv. vrijwillige overuren) worden niet meegerekend in de interne grens.
```

### fod-waso-working-time-and-reduction p-bb3104041cc8664ac2316d94 (context by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Het in te halen krediet
De inhaling van de overschrijdingen van de normale arbeidsduurgrenzen moet worden toegekend vóór het einde van de referteperiode.
In sommige gevallen kunnen de overschrijdingen volledig onvoorzien zijn en is het niet mogelijk de inhaalrust toe te kennen vóór het einde van de referteperiode.
Vandaar dat in geval van een buitengewone vermeerdering van werk en van arbeid die vereist is ingevolge een ongeval of een dringende herstelling aan machines en materieel de gemiddelde arbeidsduur over de referteperiode mag worden overschreden ten belope van maximum 65 uren.
Die 65 uren moeten worden ingehaald binnen 3 maanden volgend op het einde van de referteperiode.
Een koninklijk besluit kan, na raadpleging van het paritair comité :
het krediet van 65 uren opvoeren;
de periode waarin het krediet moet worden ingehaald, verlengen.
Wanneer inhaalrust wordt toegekend na het einde van de referteperiode maar binnen de grenzen van het krediet van 65 uren, moet dit gebeuren volgens onderstaande modaliteiten :
per volledige dag : een krediet van 24 uren wordt ingehaald in de vorm van 3 dagen van 8 uren;
op een normale arbeidsdag : de inhaalrust moet effectief zijn en moet dus samenvallen met een dag waarop de werknemer normaal zou zijn tewerkgesteld.
Ingeval de inhaalrust niet kan worden toegekend binnen de periode van 3 maanden (of een langere periode bepaald bij K.B.), wegens schorsing van de uitvoering van de arbeidsovereenkomst, moet hij worden toegekend binnen 3 maanden volgend op het einde van die schorsingsperiode. Wanneer de duur van die schorsingsperiode 6 maanden overschrijdt, wordt de rust niet meer toegekend en moet het loon dat daarop betrekking heeft, worden uitbetaald.
```

### pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06 p-b8b08e0a30b6416ccc171901 (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 6 maart 2020.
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
Uitvoering van artikel 26bis van de arbeidswet van 16 maart 1971 voor bepaalde ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf (Overeenkomst geregistreerd op 14 november 2019 onder het nummer 155213/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06 p-00afad57bd0d2751b223ed30 (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op :
1° de arbeiders en arbeidsters tewerkgesteld door de ondernemingen die hoofdzakelijk wegenwerken uitvoeren (met uitsluiting van het aanleggen van ondergrondse leidingen en -kabels) en voor wie de overheid oplegt om in het weekend, op feestdagen of 's nachts te werken;
2° de werkgevers die de arbeiders en arbeidsters bedoeld onder 1° tewerkstellen.
```

### pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06 p-34a058fb3bd2964a419154f7 (context by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel artikel 26bis van de arbeidswet van 16 maart 1971 uit te voeren in de ondernemingen bedoeld in artikel 1.
HOOFDSTUK II. - Uitvoering van artikel 26bis van de arbeidswet van 16 maart 1971
```

### pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06 p-ba5e042e084085cb3b25d937 (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Art. 3. In uitvoering van artikel 26bis, § 1bis van de arbeidswet van 16 maart 1971 wordt de interne grens opgetrokken tot 280 uren tijdens de referteperiode voor arbeiders tewerkgesteld aan de in artikel 1 geviseerde werken.
De referteperiode wordt bepaald conform artikel 5 van de collectieve arbeidsovereenkomst van 29 september 2005 - uitvoering van artikel 26bis van de arbeidswet van 16 maart 1971 (registratienummer 77062/CO/124).
HOOFDSTUK III. - Slotbepalingen
```

### pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06 p-bb4a46d57ffa38260883c5c8 (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Art. 4. Deze collectieve arbeidsovereenkomst wordt gesloten voor een onbepaalde tijd. Zij treedt in werking op 1 juli 2019. Zij kan worden opgezegd door één der partijen met een opzegtermijn van zes maanden betekend bij een ter post aangetekende brief gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 6 maart 2020.
De Minister van Werk,
N. MUYLLE
```

### pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06 p-6b552064db50ca3d1cee19ac (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2020-04-01&lg_txt=n&numac_search=2020200819 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 1 april 2020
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

### pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06 p-264521b4f463d9654b38b068 (context by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
6 MAART 2020. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 30 september 2019, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de uitvoering van artikel 26bis van de arbeidswet van 16 maart 1971 voor bepaalde ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06 p-21d5653731b15e4cadecc643 (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 30 september 2019, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de uitvoering van artikel 26bis van de arbeidswet van 16 maart 1971 voor bepaalde ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf.
```

### pc124-cao-2014-06-12-working-time-organisation p-7d5aaa3f1ac2f5173032ec19 (context by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Artikel 5. §1. Zijn de overuren gebaseerd op artikel Article 5. §ler. Lorsque les heures supplémen-
25 (buitengewone vermeerdering van werk) of taires sont fondées sur l'article 25 (surcroît
```

### pc124-cao-2014-06-12-working-time-organisation p-4b41ac51315f844bc06b6c5e (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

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

### pc124-cao-2014-06-12-working-time-organisation p-5bedb022b48629b69219fe68 (context by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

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

### pc124-cao-2014-06-12-working-time-organisation p-2688698f0d5fae4f0416e78b (context by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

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

### pc124-cao-2014-06-12-working-time-organisation p-9a5624df4e32b292b0ce1e56 (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
§1, 3° (arbeid die door een onvoorziene noodzakelijkheid wordt vereist) van de
arbeidswet van 16 maart 1971.
Het aantal overuren op basis van artikel 25 (buitengewone vermeerdering van werk)
of van artikel 26, §1, 3° (arbeid die door een onvoorziene noodzakelijkheid wordt
vereist) van de arbeidswet van 16 maart 1971 dat de arbeider mag kiezen om niet te
recupereren bij toepassing van artikel 26bis, §2bis, van dezelfde wet, wordt op
maximaal 143 uur per jaar gebracht.
```

### pc124-cao-2014-06-12-working-time-organisation p-e5922c1906aef793097309e4 (context by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Artikel 4. Deze toetredingsovereenkomst, goedgekeurd door het Beperkt Comité van
het Paritair Comité voor het Bouwbedrijf, wordt bij het arbeidsreglement van de
onderneming gevoegd.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-fdecc95ae80dc6e03d970048 (context by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Art. 5. § 1. Zijn de overuren gebaseerd op artikel 25 (buitengewone vermeerdering van werk) of artikel 26, § 1, 3° (arbeid die door een onvoorziene noodzakelijkheid wordt vereist) van de arbeidswet van 16 maart 1971, dan moet de procedure van de toetredingsakte of van de toetredingsovereenkomsten die door de artikelen 7 en volgende van deze collectieve arbeidsovereenkomst wordt bepaald nageleefd worden om de interne grens en/of het aantal uren waarvoor de arbeider kan kiezen om niet te recupereren bij toepassing van artikel 26bis, § 2bis van dezelfde wet van 91 uur tot 143 uur maximum per jaar te verhogen.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-ad8134cffde1053909ca2b1b (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
§ 2. Zijn niet begrepen in dit maximum van 91 uur (143 uur in geval van toetreding) per jaar waarvoor de arbeider kan kiezen om af te zien van inhaalrust, de uren gebaseerd op artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983.
Niettemin, wanneer de onderneming gebruik maakt van artikel 7 van het voormelde koninklijk besluit nr. 213, en de arbeider, naast de toepassing van deze arbeidsregeling, ook overschrijdingen kent van de normale arbeidsduurgrenzen in toepassing van de artikelen 25 en/of 26, § 1, 3° van de Arbeidswet van 16 maart 1971, bedraagt het aantal uren waarvoor de arbeider kan kiezen om af te zien van inhaalrust maximaal 180 uur per jaar.
Het blijft de vrije keuze van de arbeider om al dan niet af te zien van inhaalrust voor deze uren.
De syndicale delegatie heeft de bevoegdheid om wanneer de vrije keuze van de arbeider niet wordt gerespecteerd, bij de werkgever tussen te komen.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-c5fa099f2a7970b464f2ce6b (context by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Art. 6. § 1. In uitvoering van artikel 26bis van de arbeidswet van 16 maart 1971, wordt de inhaalperiode voor de overschrijdingen van de arbeidsduur op één jaar gebracht.
De inhaalperiode van één jaar wordt vastgesteld van 1 april tot 31 maart.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-cf7e33d11324c9a35fd44088 (context by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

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

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-5149cec3fcd17412981dd2ce (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-3550dab3ca1ccd0acbd60be7 (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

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

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-f193eaf0f2bf28465df842aa (context by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" wordt verstaan : de arbeiders en de arbeidsters.
HOOFDSTUK II. - Doel van de collectieve arbeidsovereenkomst
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-591fc85f3c2105a6185b3e34 (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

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

### labour-act-1971 p-eb6a6fa9842a591b0eed81f4 (context by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Art. 34. Jeugdige werknemers mogen niet meer dan vier en een half uur ononderbroken arbeid verrichten.
Wanneer de arbeidstijd op een dag meer dan vier en een half uur bedraagt, wordt een half uur rust gegeven. Bedraagt hij meer dan zes uur, dan duurt de rusttijd een uur, waarvan een half uur ineens moet worden genomen.
De Koning kan bijzondere regelingen ten aanzien van de voorgeschreven rust treffen, zonder de duur ervan te verminderen. Hij kan niettemin, met instemming van het bevoegde paritair comité, de rusttijd van een uur tot een half uur verminderen, wanneer zulks om technische redenen noodzakelijk is, inzonderheid wanneer ploegenarbeid wordt verricht.
```

### voluntary-overtime-social-penal-code-act-2026-05-18 p-25f9b0ff362a185c4190da2a (context by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Art. 7. De Rijksdienst voor Sociale Zekerheid bezorgt jaarlijks, uiterlijk op 1 juni, aan de ministers van Werk, Sociale Zaken en Financiën een verslag met betrekking tot het gebruik van de vrijwillige overuren, zoals bedoeld in artikel 25bis van de Arbeidswet van 16 maart 1971, in het voorafgaande kalenderjaar.
```

### voluntary-overtime-social-penal-code-act-2026-05-18 p-c9752298e6496306b6c58778 (cited by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Art. 8. Dit hoofdstuk heeft uitwerking met ingang van 1 april 2026, met uitzondering van artikel 7 dat in werking treedt op 1 januari 2027.
Het akkoord van de werknemer dat vóór 1 april 2026 werd gegeven om vrijwillige overuren te presteren voor een periode die afloopt na die datum, blijft geldig als akkoord om vrijwillige overuren te presteren onder de toepassing van de regels die gelden vanaf die datum, tot het verstrijken van de geldigheidsduur ervan.
Het akkoord van de werknemer om vrijwillige overuren te presteren dat voor een duur van zes maanden werd gegeven in de periode van 1 april 2026 tot en met de dag voorafgaand aan de bekendmaking van deze wet in het Belgisch Staatsblad, is geldig als akkoord om vrijwillige overuren te presteren onder de toepassing van de regels die gelden vanaf 1 april 2026, tot het verstrijken van de geldigheidsduur ervan.
HOOFDSTUK 3. - Wijzigingen van het Sociaal Strafwetboek
```

### voluntary-overtime-social-penal-code-act-2026-05-18 p-c1a57754649aa12425fd8167 (context by lk-55db2d4e-9368-4791-8cbd-e0f22d61e444)

```text
Art. 9. In artikel 153, eerste lid, 1°, van het Sociaal Strafwetboek, worden de woorden "een werknemer of" opgeheven.
```

### labour-act-1971 p-9bdf5f20376c001a03a4afce (cited by lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
Art. 43. <W 1995-04-03/44, art. 6, 014; Inwerkingtreding : 15-05-1995> § 1. De werkneemsters mogen niet verplicht worden nachtarbeid te verrichten :
1° gedurende een periode van acht weken vóór de vermoedelijke datum van de bevalling;
2° op voorlegging van een geneeskundig getuigschrift waarin de noodzaak daarvan in verband met de veiligheid of de gezondheid van de werkneemster of de gezondheid van het kind wordt bevestigd :
a) gedurende andere periodes tijdens de zwangerschap;
b) gedurende een periode van maximum vier werken die onmiddellijk volgt na de beëindiging van het verlof bedoeld in artikel 39, tweede lid.
In de gevallen bedoeld in het eerste lid neemt de werkgever één van de volgende maatregelen :
1° overplaatsing naar werk overdag;
2° wanneer overplaatsing naar werk overdag technisch of objectief niet mogelijk is of om gegronde redenen redelijkerwijs niet kan worden verlangd, wordt de uitvoering van de arbeidsovereenkomst van de betrokken werkneemster geschorst of wordt de persoon wiens rechtspositie eenzijdig door de overheid is geregeld vrijgesteld van arbeid.
In afwijking van het tweede lid, 2°, wordt aan de werkneemster evenwel het verlof bedoeld in artikel 39, eerste lid, toegekend vanaf de zevende week, vóór de vermoedelijke datum van de bevalling.
Onverminderd de bepalingen van artikel 43bis moet de werkneemster zodra de periode waarvoor één van de in deze paragraaf bedoelde maatregelen van toepassing is verstreken is, onder dezelfde voorwaarden als tevoren worden tewerkgesteld.
Voor de toepassing van deze paragraaf wordt onder nachtarbeid verstaan, de arbeid die hoofdzakelijk wordt verricht tussen 20 en 6 uur.
De Koning bepaalt de voorwaarden en de nadere regels betreffende de toepassing van deze paragraaf.
§ 2. De bepalingen van § 1 doen geen afbreuk aan de toepassing van gelijkwaardige of strengere waarborgen, bepaald bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
```

### nar-cao-46-night-work-coordinated p-0494df8b4ae7df3ae3b57a1a (context by lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
§ 4. Deze bepaling is slechts van toepassing bij ontstentenis van een collectieve arbeidsovereenkomst die het
vraagstuk regelt en die voorziet :
- hetzij in gelijkwaardige overstapmogelijkheden als die waarin deze overeenkomst voorziet;
- hetzij in een ten minste gelijkwaardige vergoeding ter aanvulling van de werkloosheidsuitkeringen als
die waarin deze bepaling voorziet.
Commentaar
Wat de aanpassing van de vergoeding ter aanvulling van de werkloosheidsuitkeringen in het licht van de schom-
melingen van het indexcijfer van de consumptieprijzen betreft, moet erop worden gewezen dat het indexcijfer
van de consumptieprijzen dat op 1 mei 1990 van kracht is, het cijfer is dat op 30 april 1990 van kracht is, d.w.z.
[143,14]12 (basis 1981=100). Er moet evenwel rekening worden gehouden met het gemiddelde van de index-
cijfers van de laatste vier maanden (koninklijk besluit nr. 156 van 30 december 1982 tot wijziging van de wet
van 2 augustus 1971 en koninklijk besluit nr. 180 van 30 december 1982 houdende bepaalde maatregelen inzake
loonmatiging). Daardoor bedraagt het in aanmerking te nemen indexcijfer [143,14] (1) (1981=100).
12 Het op 30 april 1990 van kracht zijnde indexcijfer, zoals het in het Belgisch Staatsblad is gepubliceerd, moet in aanmerking
worden genomen.
cao 46/7. 30.05.2023
Het bedrag van de vergoeding ter aanvulling van de werkloosheidsuitkeringen is gebonden aan het op 1 mei
1990 van kracht zijnde spilindexcijfer.
```

### nar-cao-46-night-work-coordinated p-967bf46da6cf1b46c60887bb (cited by lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
Artikel 10
De zwangere werkneemster [bedoeld in artikel 1 van deze overeenkomst]13, heeft het recht een schriftelijk ver-
zoek in te dienen om in een niet in dat artikel bedoelde arbeidsregeling te worden tewerkgesteld :
a) vanaf ten minste drie maanden voor de vermoedelijke bevallingsdatum tot ten minste drie maanden na de
geboorte;
b) wanneer dit op grond van een medisch attest voor de gezondheid van de moeder of van het kind noodzakelijk
is :
* gedurende nog andere perioden tijdens de zwangerschap;
* gedurende een door een geneesheer te bepalen periode vanaf drie maanden na de bevalling.
```

### nar-cao-46-night-work-coordinated p-ebd6f9095b684debfaa82af2 (context by lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
Artikel 11
De werknemer [bedoeld in artikel 1 van deze overeenkomst]14 bedoelde arbeidsregelingen is tewerkgesteld, heeft
het recht om op grond van dwingende redenen te vragen tijdelijk in een niet in dat artikel bedoelde arbeidsregeling
te worden tewerkgesteld.
De werkgever zal trachten bij voorkeur dat verzoek in te willigen voor zover dit gelet op het beschikbare werk en
de kwalificatie van de werknemer mogelijk is.
[Artikel 11 bis
§1- Artikel 146 bis, § 2 van het A.R.A.B. is van toepassing op de in artikel 1 van deze overeenkomst bedoelde
werknemer, wanneer de arbeidsgeneesheer na afloop van een medisch onderzoek, hetzij op eigen initia-
tief, hetzij op verzoek van de werknemer, constateert dat deze laatste gezondheidsproblemen heeft die
verband houden met het feit dat hij een in dat artikel bedoeld werk verricht.
§2- Indien de arbeidsgeneesheer na toepassing van artikel 146 bis, § 2 van het A.R.A.B. een maatregel tot
mutatie of verwijdering voorstelt, wordt de werknemer hiervan op de hoogte gebracht.
De werkgever tracht de werknemer zo vlug mogelijk een ander dan het in artikel 1 van deze overeenkomst
bedoeld werk te geven, rekening houdend met de aanbevelingen van de arbeidsgeneesheer.
§3- In het in de tweede paragraaf bedoelde geval tracht de werkgever de werknemer een met zijn kwalificatie
overeenstemmend en niet in artikel 1 van deze overeenkomst bedoeld werk aan te bieden, hetzij in zijn
onderneming, hetzij in een andere onderneming van dezelfde sociaal-economische regio. Dat aanbod
wordt schriftelijk gedaan.
13 Aldus gewijzigd bij collectieve arbeidsovereenkomst nr. 46 sexies van 9 januari 1995 (artikel 9).
```

### nar-cao-46-night-work-coordinated p-afce2d25b0373867f42ec9c5 (context by lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
toepassing van de coëfficiënt 1,0016 op het bedrag van de in artikel 9, § 1 van de collectieve arbeidsovereen-
komst nr. 46 bepaalde aanvullende vergoedingen.
cao 46/2. 30.05.2023
20° De collectieve arbeidsovereenkomst nr. 46/23 van 19 december 2017 voorziet vanaf 1 januari 2018 in de toe-
passing van de coëfficiënt 1,0036 op het bedrag van de in artikel 9, § 1 van de collectieve arbeidsovereenkomst
nr. 46 bepaalde aanvullende vergoedingen.
21° De collectieve arbeidsovereenkomst nr. 46/24 van 17 december 2019 voorziet vanaf 1 januari 2020 in de toe-
passing van de coëfficiënt 1,0128 op het bedrag van de in artikel 9, § 1 van de collectieve arbeidsovereenkomst
nr. 46 bepaalde aanvullende vergoedingen.
22° De collectieve arbeidsovereenkomst nr. 46/25 van 15 december 2020 voorziet vanaf 1 januari 2021 in de toe-
passing van de coëfficiënt 1,0032 op het bedrag van de in artikel 9, § 1 van de collectieve arbeidsovereenkomst
nr. 46 bepaalde aanvullende vergoedingen.
23° De collectieve arbeidsovereenkomst nr. 46/26 van 7 december 2021 voorziet vanaf 1 januari 2022 in de toepas-
sing van de coëfficiënt 1,0026 op het bedrag van de in artikel 9, § 1 van de collectieve arbeidsovereenkomst
nr. 46 bepaalde aanvullende vergoedingen.
24° De collectieve arbeidsovereenkomst nr. 46/27 van 30 mei 2023 waarin is bepaald dat vanaf 1 juli 2023 de
coëfficiënt 1,0078 toegepast moet worden op het bedrag van de aanvullende vergoeding alsook op de grens
van het bruto-maandloon.
***
HOOFDSTUK I - TOEPASSINGSGEBIED
```

### nar-cao-46-night-work-coordinated p-25dc738a43515346388e426e (cited by lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
Artikel 1
[Deze overeenkomst is van toepassing op de werkgevers en de werknemers die zij gewoonlijk tewerkstellen in ar-
beidsregelingen met prestaties tussen 20 uur en 6 uur, met uitsluiting van :
- de werknemers die uitsluitend prestaties verrichten tussen 6 uur en 24 uur;
- de werknemers die gewoonlijk beginnen te werken vanaf 5 uur.
Van het toepassingsgebied van deze overeenkomst zijn eveneens uitgesloten :
- de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten
of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;
- het varend personeel van de visserijbedrijven en van de koopvaardij alsmede het varend personeel tewerkgesteld
aan werken van vervoer in de lucht.
Commentaar
Opgemerkt dient te worden, dat met de term "gewoonlijk" de occasionele tewerkstelling wordt uitgesloten van het
toepassingsgebied van deze overeenkomst]1.
1 Aldus gewijzigd bij collectieve arbeidsovereenkomst nr. 46 sexies van 9 januari 1995 (artikel 1).
cao 46/3. 30.05.2023
HOOFDSTUK II - UITVOERINGSBEPALINGEN
[A. Arbeidsovereenkomst voor onbepaalde tijd en tewerkstellingsvoorwaarden]2
```

### nar-cao-46-night-work-coordinated p-112edc7e45708a296184ed5a (context by lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
Artikel 2
De in deze collectieve arbeidsovereenkomst bedoelde werknemers moeten zijn tewerkgesteld op grond van een
arbeidsovereenkomst voor onbepaalde tijd.
Zij mogen evenwel worden tewerkgesteld binnen het raam van een arbeidsovereenkomst voor bepaalde tijd of
voor een duidelijk omschreven werk :
- in de bedrijfstakken, de ondernemingen en voor de categorieën van werknemers waarvoor deze vorm van
arbeidsovereenkomst strookt met het gebruik ;
- voor de uitvoering van een tijdelijk werk.
De uitvoering van dat tijdelijk werk mag niet meer dan zes maanden in beslag nemen. Die termijn kan echter
door een collectieve arbeidsovereenkomst worden verlengd.
Indien er in de onderneming een vakbondsafvaardiging bestaat, moet die collectieve arbeidsovereenkomst ten
minste met alle in de vakbondsafvaardiging vertegenwoordigde organisaties worden gesloten.
[Artikel 2 bis
§1- Het dagelijkse werkrooster van de in artikel 1 van deze overeenkomst bedoelde werknemers moet even-
veel werkuren bevatten als een volledig dagelijks werkrooster in de onderneming, met een minimum van
6 uur.
§2- De toepassing van paragraaf 1 van deze bepaling is beperkt tot de dagen waarop de werknemer de in
```

### nar-cao-46-binding-gazette-1990-06-13 p-45c7bb2e14017d85d9c2c3cb (context by lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
dé syndicale afvaardigingen van het personeel der ondernemingen,
meer bepaald artikel 8, 2° en 6° en artikel 11;
Gelet op de collectieve arbeidsovereenkomst nr. 19 van
26 raaart 1975 betreffende de financiële bijdrage van de werkgevers
in de prijs van het vervoer van de werknemers, zoals gewijzigd bij
de collectieve arbeidsovereenkomst nr. 19bis van-7 juni 1988, over-
eenkomsten gesloten in de Nationale Arbeidsraad en algemeen
verbindend verklaard bij koninklijk besluit van respectievelijk
7 met 1975 en 29 juli 1988; .
Gelet op de collectieve arbeidsovereenkomst nr, 42 van 2 juni 1987
betreffende de invoering van nieuwe arbeidsregelingen in de onder-
nemingen, zoals gewijzigd bij de collectieve arbeidsovereen komst
nr. 42bis van 10 november 1987, overeenkomsten gesloten in de
Nationale Arbeidsraad en algemeen verbindend verklaard bij
koninklijk besluit van respectievelijk 18 juni 1987 en 14 janua-
ri ÿ d
Gelet op het verzoek van de Nationale Arbeidsraad;
Asp voordracht van Onze Minister van Tewerkstelling en
14,
. Hebben Wij besloten en besluiten Wij :
```

### nar-cao-46-binding-gazette-1990-06-13 p-0c3f07968c0b5ee1276d8fed (cited by lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
Artikel 1. Algemeen verbindend wordt verklaard de, als bijlage
overgenomen, collectieve arbeidsovereenkomst nr. van
23 maart 1990, gesloten in de Nationale Arbeidsraad, betreffende de
begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties
alsook voor andere vormen van arbeid met nachtprestaties,
```

### nar-cao-46-binding-gazette-1990-06-13 p-32419ed72e7c3cce6e57effa (context by lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
Art. 2. Onze Minister van Tewerkstelling en Arbeid is belast met
“de uitvoering van dit besluit.
Gegeven te Brussel, 10 mei 1990.
BOUDEWIJN
- Van Koningswege :
De Minister van Tewerkstelling en Arbeid,
L. VAN DEN BRANDE
Bijlage
Nationale Arbeidsraad
Collectieve arbeidsovereenkomst nr. 46 van 23 maart 1990 betref-
fende de begeleidingsmaatregelen voor ploegenarbeid met nacht-
prestaties alsook voor andere vormen van erbeid met nachtpres-
es
HOOFDSTUK L — Toepassingsgebied
Artikel {. Deze collectieve arbeidsovereenkomst is van toepas-
sing :
— op de werkgevers die werknemers tewerkstellen in arbeidsre-
gelingen met prestaties tussen 23 en 6 uur binnen het raam
van : ‘
— continuarbeid;
```

### nar-cao-46-binding-gazette-1990-06-13 p-ff814f8a8d022ec41fd940c4 (context by lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
voorziet,
Commentaar.
Wat de aanpassing van de vergoeding ter aanvulling van de werk-
loosheidsuitkeringen in het licht van de schommelingen van. het
indexcijfer van de consumptieprijzen betreft, moet erop worden
gewezen dat het indexcijfer van de consumptieprijzen dat op
1 mei 1990 van kracht is, het cijfer is dat op 30 april 1990 van kracht
is, d:w.z. (143,14) (1) (basis 1981 = 100), Er moet evenwel rekening
worden gehouden met het gemiddelde van de indexcijfers van de
laatste vier maanden (koninklijk besluit nr. 156 van 30 decem-
ber 1982 tot wijziging van de wet van 2 augustus 1971 en koninklijk
besluit nr. 180 van 30 december 1982 houdende bepaalde maatre-
gelen inzake loonmätiging). Daardoor bedraagt het in aanmerking
te nemen indexcijfer (142,39) (1981 « 100).
Het bedrag van de vergoeding ter aanvulling van de werkloos-
heidsuitkeringen is gebonden aan het op 1 mei 1990 van kracht
zijnde spilindexcijfer. -
```

### nar-cao-46-binding-gazette-1990-06-13 p-a6d0a7ac5bdbd7ed95cbfdb7 (cited by lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
Art. 10. De zwangere werkneemster die in één van de in artikel 1
van deze overeenkomst bedoelde arbeidsregelingen is tewerkge-
steld, heeft het recht een schriftelijk verzoek in te dienen om in een
niet in dat artikel bedoelde arbeidsregeling te worden tewerkge-
steld :
a) vanaf ten. minste drie maanden voor de vermoedelijke beval-
lingsdatum tot ten minste drie maanden na de geboorte;
b) wanneer dit op grond van een medisch attest voor de gezond-
heid van de moeder of van het kind noodzakelijk is:
— gedurende nog andere perioden tijdens de zwangerschap;
— gedurende een door een geneesheer te bepalen periode vanaf
drie maanden na de bevalling.
```

### nar-cao-46-binding-gazette-1990-06-13 p-3f7b8c2b32044577d68fe2d6 (context by lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
Art. 11. De werknemer die in één van de in artikel 1 van deze
overeenkomst bedoelde arbeidsregelingen is tewerkgesteld, heeft
het recht-om op grond van dwingende redenen te vragen tijdelijk in
een niet in dat artikel bedoelde arbeidsregeling te worden tewerkge-
steld.
De werkgever zal trachten bij voorkeur dat verzoek in te willigen
voor zover dit gelet op het beschikbare werk en de kwalificatie van
de werknemer mogelijk is.
Le travailleur dont le contrat a pris fin à l'initiative de l'employeur
pendant le délai de six mois visé au $ 2 de l'article 8, bénéficie égale-
ment d'une indemnité complémentaire aux allocations de chômage
selon des modalités identiques à celles prévues à l'alinéa précédent.
8 2, Le montant de cette indemnité complémentaire varie suivant
les fluctuations de l'indice des prix à la consommation.
En outre, le montant de cette indemnité est révisé par le Conseil
national du Travail au ter jAnvier de chaque année compte tenu de
l'évolution conventionnelle des salaires.
$ 3. Le montant de l'indémnité complémentaire est diminué du
montant de la ourdes indemnités octroyées en complément aux allo-
cations de chômage dans le cadre des possibilités de retour à un
```

### nar-cao-46-night-work-coordinated p-63ffc5210c930603f8e609e1 (context by lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
Artikel 19
De werknemers die in regelingen met ploegenarbeid zijn tewerkgesteld, met inbegrip van degenen die andere dan de
in artikel 1 van deze overeenkomst bedoelde werkzaamheden verrichten, hebben gelijkwaardige rechten als de werk-
nemers die niet in dergelijke regelingen zijn tewerkgesteld, op het stuk van :
- vakbondsvertegenwoordiging en deelneming aan het vakbondsleven ;
- algemene en beroepsopleiding ;
- hygiëne, veiligheid en geneeskundige verzorging ;
- sociale infrastructuur.
cao 46/11. 30.05.2023
Indien er een vakbondsafvaardiging bestaat, moet de vakbondsvertegenwoordiging worden gewaarborgd rekening
houdend met de arbeidsregeling, overeenkomstig artikel 8, 2 en 6 van de collectieve arbeidsovereenkomst nr. 5
betreffende het statuut van de syndicale afvaardigingen van het personeel der ondernemingen.
HOOFDSTUK V - DUUR, INWERKINGTREDING, HERZIENING EN OPZEGGING
```

### nar-cao-46-night-work-coordinated p-af7705916f3cc0cb56cd1fb0 (cited by lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
Artikel 20
Deze overeenkomst is gesloten voor onbepaalde tijd.
Zij treedt in werking op 1 mei 1990, met uitzondering van artikel 5, § 1 dat in werking treedt op de datum van inwer-
kingtreding van de wijzigingsbepalingen betreffende de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Zij kan op verzoek van de meest gerede ondertekenende partij geheel of gedeeltelijk worden herzien of opgezegd, met
inachtneming van een opzeggingstermijn van zes maanden.
De organisatie die het initiatief tot herziening of opzegging neemt, moet de redenen ervan aangeven en amendements-
voorstellen indienen. De andere organisaties verbinden er zich toe deze binnen een maand na ontvangst ervan in de
Nationale Arbeidsraad te bespreken.
Commentaar
Opgemerkt dient te worden, dat de wettelijke wijzigingsbepalingen waarvan de inwerkingtreding van artikel 5, § 1 van
deze overeenkomst afhangt, betrekking hebben op de automatische vervanging van de in de wet van 8 april 1965
aangegeven procedure voor het opstellen of wijzigen van het arbeidsreglement, door de procedure waarin artikel 5, §
1 voorziet.
Gedaan te Brussel, op drieëntwintig maart negentienhonderd negentig.
***
Inwerkingtreding van de collectieve arbeidsovereenkomsten tot wijziging van de CAO nr. 46 :
- CAO nr. 46 sexies : 1 januari 1995;
- CAO nr. 46 septies : 1 januari 1995.
cao 46/12. 30.05.2023
```

### nar-cao-table-2026-04 p-7a4c9d7d206dc7c627b4995b (context by lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
Nr. Datum van ONDERWERP Datum van Eventuele algemeenverbindendverklaring
de cao registratie bij koninklijk besluit
46 23.03.1990 Cao betreffende de begeleidingsmaatregelen voor ploegenarbeid met 04.04.1990 Algemeen verbindend verklaard bij KB van 10
nachtprestaties alsook voor andere vormen van arbeid met mei 1990 (BS van 13 juni 1990)
nachtprestaties
46 bis 29.01.1991 Cao houdende uitvoering van de cao nr. 46 van 23 maart 1990 08.02.1991 Algemeen verbindend verklaard bij KB van 4
betreffende de begeleidingsmaatregelen voor ploegenarbeid met april 1991 (BS van 29 mei 1991)
nachtprestaties alsook voor andere vormen van arbeid met
nachtprestaties
46 ter 17.12.1991 Cao houdende uitvoering van de cao nr. 46 van 23 maart 1990 07.01.1992 Algemeen verbindend verklaard bij KB van 15
betreffende de begeleidingsmaatregelen voor ploegenarbeid met april 1992 (BS van 1 mei 1992)
nachtprestaties alsook voor andere vormen van arbeid met
nachtprestaties
46 quater 22.12.1992 Cao houdende uitvoering van de cao nr. 46 van 23 maart 1990 06.01.1993 Algemeen verbindend verklaard bij KB van 11
betreffende de begeleidingsmaatregelen voor ploegenarbeid met februari 1993 (BS van 19 maart 1993)
nachtprestaties alsook voor andere vormen van arbeid met
nachtprestaties
46 quinquies 21.12.1993 Cao houdende uitvoering van de cao nr. 46 van 23 maart 1990 11.01.1994 Algemeen verbindend verklaard bij KB van 28
betreffende de begeleidingsmaatregelen voor ploegenarbeid met februari 1994 (BS van 15 maart 1994)
nachtprestaties alsook voor andere vormen van arbeid met
```

### nar-cao-table-2026-04 p-e30e7ab4a5ced4b41e54800e (cited by lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
nachtprestaties
46 sexies 09.01.1995 Cao tot wijziging van de cao nr. 46 van 23 maart 1990 betreffende 24.01.1995 Algemeen verbindend verklaard bij KB van 8
de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties maart 1995 (BS van 24 maart 1995)
alsook voor andere vormen van arbeid met nachtprestaties
30.
Nr. Datum van ONDERWERP Datum van Eventuele algemeenverbindendverklaring
de cao registratie bij koninklijk besluit
46 septies 25.04.1995 Cao tot wijziging van de cao nr. 46 van 23 maart 1990 betreffende 09.05.1995 Algemeen verbindend verklaard bij KB van 7
de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties juni 1995 (BS van 27 juni 1995)
alsook voor andere vormen van arbeid met nachtprestaties
46 octies 17.12.1997
46 octies Cao tot uitvoering van de cao nr. 46 van 23 maart 1990 betreffende 08.01.1998 Algemeen verbindend verklaard bij KB van 9
de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties februari 1998 (BS van 11 maart 1998)
alsook voor andere vormen van arbeid met nachtprestaties
46 nonies 15.12.1998 Cao tot uitvoering van de cao nr. 46 van 23 maart 1990 betreffende 26.01.1999 Algemeen verbindend verklaard bij KB van 8
de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties maart 1999 (BS van 24 maart 1999)
alsook voor andere vormen van arbeid met nachtprestaties
46 decies 20.12.1999 Cao tot uitvoering van de cao nr. 46 van 23 maart 1990 betreffende 28.01.2000 Algemeen verbindend verklaard bij koninklijk
de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties besluit van 1 maart 2000 (BS van 15 maart
alsook voor andere vormen van arbeid met nachtprestaties 2000)
```

### nar-cao-table-2026-04 p-0caf1ad1c3938dd28dd4c6d6 (context by lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
46 undecies 19.12.2000 Cao tot uitvoering van de cao nr. 46 van 23 maart 1990 betreffende 22.01.2001 Algemeen verbindend verklaard bij KB van 15
de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties maart 2001 (BS van 3 april 2001)
alsook voor andere vormen van arbeid met nachtprestaties.
46 duodecies 19.12.2001 Cao tot uitvoering van de cao nr. 46 van 23 maart 1990 betreffende 11.01.2002 Algemeen verbindend verklaard bij KB van 4
de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties februari 2002 (BS van 12 maart 2002)
alsook voor andere vormen van arbeid met nachtprestaties
46 terdecies 18.12.2002 Cao tot uitvoering van de cao nr. 46 van 23 maart 1990 betreffende 09.01.2003 Algemeen verbindend verklaard bij KB van 10
de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties februari 2003 (BS van 28 februari 2003)
alsook voor andere vormen van arbeid met nachtprestaties
31.
Nr. Datum van ONDERWERP Datum van Eventuele algemeenverbindendverklaring
de cao registratie bij koninklijk besluit
46 17.12.2003 Cao tot uitvoering van de cao nr. 46 van 23 maart 1990 betreffende 16.01.2004 Algemeen verbindend verklaard bij KB van 2
quaterdecies de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties maart 2004 (BS van 16 maart 2004)
alsook voor andere vormen van arbeid met nachtprestaties
46 quindecies 21.12.2004 Cao tot uitvoering van de cao nr. 46 van 23 maart 1990 betreffende 17.01.2005 Algemeen verbindend verklaard bij KB van 13
de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties april 2005 (BS van 11 mei 2005)
alsook voor andere vormen van arbeid met nachtprestaties
46 sedecies 21.12.2005 Cao tot uitvoering van de cao nr. 46 van 23 maart 1990 betreffende 24.01.2006 Algemeen verbindend verklaard bij KB van 22
de begeleidingsmaatreg2elen voor ploegenarbeid met nachtprestaties maart 2006 (BS van 12 april 2006)
```

### wellbeing-at-work-code-2017 p-e53b2216b60bd7b29b66a89a (context by lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
Art. X.5-8.De werkgever brengt de [1 preventieadviseur-arbeidsarts]1 onverwijld op de hoogte van de toestand van de werkneemster, zodra hij ervan in kennis is gesteld.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-bd4276514c0e53ab906bef52 (cited by lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
Art. X.5-9.De werkneemster op wie ��n van de bepalingen van de artikelen 42 tot 43bis van de arbeidswet van 16 maart 1971 wordt toegepast, wordt onderworpen aan het gezondheidstoezicht zoals geregeld in boek I, titel 4.
De werkneemster die met toepassing van artikel 43, � 1, eerste lid, 2� van de arbeidswet van 16 maart 1971 verzoekt geen nachtarbeid te verrichten, wordt onverwijld onderzocht door de [1 preventieadviseur-arbeidsarts]1 die in het formulier voor de gezondheidsbeoordeling bedoeld in de artikelen I.4-46 tot I.4-52, verklaart dat zij ongeschikt is om nachtarbeid te verrichten voor een door hem te bepalen duur, of dat zij geschikt is om werk overdag te verrichten, of dat zij ongeschikt is om werk overdag te verrichten en met ziekteverlof moet worden gezonden.
----------
(1)<KB 2019-05-14/07, art. 1, 008; Inwerkingtreding : 21-06-2019>
```

### wellbeing-at-work-code-2017 p-9280169f87544978bea6bd0a (cited by lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
Art. X.5-10. Het formulier voor de gezondheidsbeoordeling bedoeld in de artikelen I.4-46 tot I.4-52, vormt de rechtvaardiging voor de schorsing van de uitvoering van de arbeidsovereenkomst of de vrijstelling van arbeid bedoeld in de artikelen 42, � 1, eerste lid, 3� en 43, � 1, tweede lid, 2� van de arbeidswet van 16 maart 1971.
TITEL 6. [1 - Dienstboden en huispersoneel]1
----------
(1)<Ingevoegd bij KB 2023-05-07/01, art. 1, 022; Inwerkingtreding : 15-05-2023>
HOOFDSTUK I [1 - Toepassingsgebied en definities]1
----------
(1)<Ingevoegd bij KB 2023-05-07/01, art. 1, 022; Inwerkingtreding : 15-05-2023>
```

### wellbeing-at-work-code-2017 p-93b29b1ac408c019e32cf90d (context by lk-bc90678a-e18c-43b6-a186-198a98bc976c)

```text
Art. X.6-1. [1 Deze titel is van toepassing op de werkgevers die dienstboden of huispersoneel tewerkstellen en op de dienstboden en dit huispersoneel.]1
----------
(1)<Ingevoegd bij KB 2023-05-07/01, art. 1, 022; Inwerkingtreding : 15-05-2023>
```

